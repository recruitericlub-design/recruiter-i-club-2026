import crypto from 'crypto';
import { dbQuery } from '@/lib/db';

export type AnalyticsEventType =
  | 'pageview'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'chat_open';

export const ALLOWED_EVENT_TYPES = new Set<AnalyticsEventType>([
  'pageview',
  'whatsapp_click',
  'phone_click',
  'email_click',
  'chat_open',
]);

const BOT_UA_RE =
  /bot|crawler|spider|slurp|ahrefs|semrush|mj12bot|dotbot|petalbot|bytespider|gptbot|claudebot|headlesschrome|lighthouse|pagespeed|pingdom|uptimerobot|curl|wget|python-requests|go-http-client|httpclient|node-fetch|axios/i;

let tablesInitPromise: Promise<void> | null = null;

export async function ensureBotAndAnalyticsTables(): Promise<void> {
  if (!tablesInitPromise) {
    tablesInitPromise = (async () => {
      await dbQuery(`
        CREATE TABLE IF NOT EXISTS site_analytics_events (
          id BIGSERIAL PRIMARY KEY,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          event_type VARCHAR(32) NOT NULL,
          path VARCHAR(255) NOT NULL,
          locale VARCHAR(8) NOT NULL DEFAULT 'uk',
          visitor_hash VARCHAR(32) NOT NULL,
          device VARCHAR(16) NOT NULL DEFAULT 'desktop',
          referrer_host VARCHAR(120) NOT NULL DEFAULT '',
          utm_source VARCHAR(80) NOT NULL DEFAULT '',
          utm_campaign VARCHAR(100) NOT NULL DEFAULT ''
        );
      `);
      await dbQuery(`
        CREATE INDEX IF NOT EXISTS idx_site_analytics_created
          ON site_analytics_events (created_at DESC);
      `);
      await dbQuery(`
        CREATE INDEX IF NOT EXISTS idx_site_analytics_type_created
          ON site_analytics_events (event_type, created_at DESC);
      `);
      await dbQuery(`
        CREATE TABLE IF NOT EXISTS site_telegram_subscribers (
          chat_id BIGINT PRIMARY KEY,
          chat_type VARCHAR(24) NOT NULL DEFAULT '',
          title VARCHAR(180) NOT NULL DEFAULT '',
          username VARCHAR(120) NOT NULL DEFAULT '',
          first_name VARCHAR(120) NOT NULL DEFAULT '',
          last_message_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          is_approved BOOLEAN NOT NULL DEFAULT FALSE
        );
      `);
      await dbQuery(`
        CREATE TABLE IF NOT EXISTS site_telegram_reports_log (
          report_key VARCHAR(120) PRIMARY KEY,
          sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          payload_summary TEXT NOT NULL DEFAULT ''
        );
      `);
    })().catch((err) => {
      tablesInitPromise = null;
      throw err;
    });
  }
  await tablesInitPromise;
}

export function isBotUserAgent(ua: string): boolean {
  if (!ua) return true;
  return BOT_UA_RE.test(ua);
}

export function detectDevice(ua: string): 'mobile' | 'tablet' | 'desktop' {
  if (/ipad|tablet|playbook|silk/i.test(ua)) return 'tablet';
  if (/mobi|android|iphone|ipod|blackberry|iemobile|opera mini/i.test(ua)) return 'mobile';
  return 'desktop';
}

export function detectLocaleFromPath(path: string): 'uk' | 'ru' | 'en' {
  if (path === '/partners' || path.startsWith('/partners/')) return 'en';
  if (path === '/ru' || path.startsWith('/ru/')) return 'ru';
  return 'uk';
}

export function getKyivDateKey(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Kyiv',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

export function shiftDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

function getTzOffsetMs(timeZone: string, date: Date): number {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });
  const parts = Object.fromEntries(dtf.formatToParts(date).map((p) => [p.type, p.value]));
  const asUtc = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour),
    Number(parts.minute),
    Number(parts.second)
  );
  return asUtc - date.getTime();
}

export function kyivMidnightToUtc(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  const naiveUtc = Date.UTC(y, m - 1, d, 0, 0, 0);
  const offset = getTzOffsetMs('Europe/Kyiv', new Date(naiveUtc));
  return new Date(naiveUtc - offset);
}

export function sanitizePath(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  let p = raw.trim().split('?')[0].split('#')[0];
  if (!p.startsWith('/')) return null;
  if (p.length > 1) p = p.replace(/\/+$/, '');
  if (p.startsWith('/portal') || p.startsWith('/api') || p.startsWith('/_next')) return null;
  return p.slice(0, 255);
}

export function sanitizeReferrerHost(raw: unknown): string {
  if (typeof raw !== 'string' || !raw.trim()) return '';
  try {
    const u = new URL(raw.trim());
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    if (!host || host === 'recruiter-i.club' || host === 'localhost' || host === '127.0.0.1') return '';
    return host.slice(0, 120);
  } catch {
    return '';
  }
}

export function anonymizeVisitorHash(ip: string, ua: string): string {
  const day = getKyivDateKey();
  const salt = process.env.JWT_SECRET || process.env.TELEGRAM_WEBHOOK_SECRET || 'riclub-analytics';
  return crypto
    .createHash('sha256')
    .update(`${day}|${ip}|${ua}|${salt}`)
    .digest('hex')
    .slice(0, 24);
}

export async function recordSiteEvent(input: {
  eventType: AnalyticsEventType;
  path: string;
  ip: string;
  userAgent: string;
  referrer?: unknown;
  utmSource?: unknown;
  utmCampaign?: unknown;
}): Promise<void> {
  await ensureBotAndAnalyticsTables();
  const locale = detectLocaleFromPath(input.path);
  const device = detectDevice(input.userAgent);
  const visitorHash = anonymizeVisitorHash(input.ip, input.userAgent);
  const refHost = sanitizeReferrerHost(input.referrer);
  const utmSource = typeof input.utmSource === 'string' ? input.utmSource.trim().slice(0, 80) : '';
  const utmCampaign = typeof input.utmCampaign === 'string' ? input.utmCampaign.trim().slice(0, 100) : '';

  await dbQuery(
    `INSERT INTO site_analytics_events
       (event_type, path, locale, visitor_hash, device, referrer_host, utm_source, utm_campaign)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [input.eventType, input.path, locale, visitorHash, device, refHost, utmSource, utmCampaign]
  );
}

export type ReportPeriod = 'today' | 'yesterday' | '7d' | '30d';

export interface SiteStatsReport {
  period: ReportPeriod;
  label: string;
  dateRangeText: string;
  pageviews: number;
  uniqueVisitors: number;
  whatsappClicks: number;
  phoneClicks: number;
  emailClicks: number;
  chatOpens: number;
  calculatorViews: number;
  locales: Record<'uk' | 'ru' | 'en', number>;
  devices: Record<'mobile' | 'desktop' | 'tablet', number>;
  topPages: { path: string; views: number }[];
  topSources: { source: string; views: number }[];
  leadsTotal: number;
  leadsEmployer: number;
  leadsEmployerStage2: number;
  leadsPartner: number;
}

function getPeriodWindow(period: ReportPeriod): { start: Date; end: Date; label: string; dateRangeText: string } {
  const todayKey = getKyivDateKey();
  if (period === 'today') {
    const start = kyivMidnightToUtc(todayKey);
    const end = kyivMidnightToUtc(shiftDateKey(todayKey, 1));
    return { start, end, label: 'Сегодня', dateRangeText: `${todayKey} (Киев)` };
  }
  if (period === 'yesterday') {
    const yKey = shiftDateKey(todayKey, -1);
    return {
      start: kyivMidnightToUtc(yKey),
      end: kyivMidnightToUtc(todayKey),
      label: 'За вчера',
      dateRangeText: `${yKey} (Киев)`,
    };
  }
  const days = period === '30d' ? 30 : 7;
  const startKey = shiftDateKey(todayKey, -(days - 1));
  return {
    start: kyivMidnightToUtc(startKey),
    end: kyivMidnightToUtc(shiftDateKey(todayKey, 1)),
    label: period === '30d' ? 'За 30 дней' : 'За 7 дней',
    dateRangeText: `${startKey} — ${todayKey}`,
  };
}

function escapeHtml(input: string): string {
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export async function buildStatsReport(period: ReportPeriod): Promise<SiteStatsReport> {
  await ensureBotAndAnalyticsTables();
  const { start, end, label, dateRangeText } = getPeriodWindow(period);

  const summaryRes = await dbQuery(
    `SELECT
       COUNT(*) FILTER (WHERE event_type = 'pageview')::int AS pageviews,
       COUNT(DISTINCT visitor_hash) FILTER (WHERE event_type = 'pageview')::int AS unique_visitors,
       COUNT(*) FILTER (WHERE event_type = 'whatsapp_click')::int AS whatsapp_clicks,
       COUNT(*) FILTER (WHERE event_type = 'phone_click')::int AS phone_clicks,
       COUNT(*) FILTER (WHERE event_type = 'email_click')::int AS email_clicks,
       COUNT(*) FILTER (WHERE event_type = 'chat_open')::int AS chat_opens,
       COUNT(*) FILTER (WHERE event_type = 'pageview' AND path IN ('/calculator', '/ru/kalkulyator'))::int AS calc_views
     FROM site_analytics_events
     WHERE created_at >= $1 AND created_at < $2`,
    [start, end]
  );
  const s = summaryRes.rows[0] || {};

  const localeRes = await dbQuery(
    `SELECT locale, COUNT(*)::int AS cnt
     FROM site_analytics_events
     WHERE event_type = 'pageview' AND created_at >= $1 AND created_at < $2
     GROUP BY locale`,
    [start, end]
  );
  const locales: Record<'uk' | 'ru' | 'en', number> = { uk: 0, ru: 0, en: 0 };
  for (const r of localeRes.rows) {
    const loc = String(r.locale || '');
    if (loc === 'uk' || loc === 'ru' || loc === 'en') {
      locales[loc] = Number(r.cnt || 0);
    }
  }

  const deviceRes = await dbQuery(
    `SELECT device, COUNT(*)::int AS cnt
     FROM site_analytics_events
     WHERE event_type = 'pageview' AND created_at >= $1 AND created_at < $2
     GROUP BY device`,
    [start, end]
  );
  const devices: Record<'mobile' | 'desktop' | 'tablet', number> = { mobile: 0, desktop: 0, tablet: 0 };
  for (const r of deviceRes.rows) {
    const dev = String(r.device || '');
    if (dev === 'mobile' || dev === 'desktop' || dev === 'tablet') {
      devices[dev] = Number(r.cnt || 0);
    }
  }

  const topPagesRes = await dbQuery(
    `SELECT path, COUNT(*)::int AS views
     FROM site_analytics_events
     WHERE event_type = 'pageview' AND created_at >= $1 AND created_at < $2
     GROUP BY path
     ORDER BY views DESC
     LIMIT 5`,
    [start, end]
  );

  const topSourcesRes = await dbQuery(
    `SELECT
       CASE
         WHEN utm_source <> '' THEN 'utm: ' || utm_source
         WHEN referrer_host <> '' THEN referrer_host
         ELSE 'Прямой заход'
       END AS source,
       COUNT(*)::int AS views
     FROM site_analytics_events
     WHERE event_type = 'pageview' AND created_at >= $1 AND created_at < $2
     GROUP BY source
     ORDER BY views DESC
     LIMIT 5`,
    [start, end]
  );

  let leadsTotal = 0;
  let leadsEmployer = 0;
  let leadsEmployerStage2 = 0;
  let leadsPartner = 0;

  try {
    // "Deal"."createdAt" is timestamp without time zone stored in UTC
    const startUtcStr = start.toISOString().replace('T', ' ').slice(0, 19);
    const endUtcStr = end.toISOString().replace('T', ' ').slice(0, 19);
    const dealsRes = await dbQuery(
      `SELECT title, "customFields"
       FROM "Deal"
       WHERE "isDeleted" = false AND "createdAt" >= $1::timestamp AND "createdAt" < $2::timestamp`,
      [startUtcStr, endUtcStr]
    );
    for (const row of dealsRes.rows) {
      let cf: Record<string, unknown> = {};
      if (typeof row.customFields === 'string' && row.customFields.trim()) {
        try {
          cf = JSON.parse(row.customFields);
        } catch {
          cf = {};
        }
      } else if (row.customFields && typeof row.customFields === 'object') {
        cf = row.customFields;
      }
      const isPartner = cf.source === 'partner-agency' || String(row.title || '').includes('[partner-agency]');
      leadsTotal += 1;
      if (isPartner) {
        leadsPartner += 1;
      } else {
        leadsEmployer += 1;
        if (Number(cf.stage) === 2) leadsEmployerStage2 += 1;
      }
    }
  } catch (err) {
    console.warn('[Analytics Deals Query Warning]:', err);
  }

  return {
    period,
    label,
    dateRangeText,
    pageviews: Number(s.pageviews || 0),
    uniqueVisitors: Number(s.unique_visitors || 0),
    whatsappClicks: Number(s.whatsapp_clicks || 0),
    phoneClicks: Number(s.phone_clicks || 0),
    emailClicks: Number(s.email_clicks || 0),
    chatOpens: Number(s.chat_opens || 0),
    calculatorViews: Number(s.calc_views || 0),
    locales,
    devices,
    topPages: topPagesRes.rows.map((r) => ({ path: String(r.path || ''), views: Number(r.views || 0) })),
    topSources: topSourcesRes.rows.map((r) => ({ source: String(r.source || ''), views: Number(r.views || 0) })),
    leadsTotal,
    leadsEmployer,
    leadsEmployerStage2,
    leadsPartner,
  };
}

export function formatStatsReportHtml(r: SiteStatsReport): string {
  const totalActions = r.whatsappClicks + r.phoneClicks + r.emailClicks;
  const convRate =
    r.uniqueVisitors > 0 ? ((r.leadsTotal / r.uniqueVisitors) * 100).toFixed(1) : '0.0';

  const lines: string[] = [
    `📊 <b>Отчёт по сайту Recruiter I Club</b>`,
    `<i>${escapeHtml(r.label)} · ${escapeHtml(r.dateRangeText)}</i>`,
    '',
    `<b>Посещаемость</b>`,
    `• Просмотров: <b>${r.pageviews}</b>`,
    `• Уникальных посетителей: <b>${r.uniqueVisitors}</b>`,
    `• Языки: UA ${r.locales.uk} · RU ${r.locales.ru} · EN ${r.locales.en}`,
    `• Устройства: 📱 ${r.devices.mobile} · 💻 ${r.devices.desktop}${r.devices.tablet ? ` · 📲 ${r.devices.tablet}` : ''}`,
    '',
    `<b>Вовлечение и контакты</b>`,
    `• Открыли калькулятор: <b>${r.calculatorViews}</b>`,
    `• Открыли AI-чат: <b>${r.chatOpens}</b>`,
    `• Клики WhatsApp / Тел / Email: <b>${r.whatsappClicks} / ${r.phoneClicks} / ${r.emailClicks}</b> (всего ${totalActions})`,
    '',
    `<b>Заявки (из CRM)</b>`,
    `• Всего новых заявок: <b>${r.leadsTotal}</b> (конверсия ${convRate}%)`,
    `• Работодатели: <b>${r.leadsEmployer}</b> (с шагом 2: ${r.leadsEmployerStage2})`,
    `• Партнёрские агентства: <b>${r.leadsPartner}</b>`,
  ];

  if (r.topPages.length > 0) {
    lines.push('', '<b>Топ страниц</b>');
    for (const p of r.topPages) {
      lines.push(`• <code>${escapeHtml(p.path)}</code> — ${p.views}`);
    }
  }

  if (r.topSources.length > 0) {
    lines.push('', '<b>Источники трафика</b>');
    for (const src of r.topSources) {
      lines.push(`• ${escapeHtml(src.source)} — ${src.views}`);
    }
  }

  if (r.pageviews === 0 && r.leadsTotal === 0) {
    lines.push('', '<i>За этот период событий пока нет — счётчик начинает копить данные сразу после выкладки.</i>');
  }

  return lines.join('\n');
}

export async function claimReportLock(reportKey: string, summary: string): Promise<boolean> {
  await ensureBotAndAnalyticsTables();
  const res = await dbQuery(
    `INSERT INTO site_telegram_reports_log (report_key, payload_summary)
     VALUES ($1, $2)
     ON CONFLICT (report_key) DO NOTHING
     RETURNING report_key`,
    [reportKey.slice(0, 120), summary.slice(0, 500)]
  );
  return (res.rowCount || 0) > 0;
}

export async function getRecentLeadsSummary(limit = 5): Promise<string> {
  const res = await dbQuery(
    `SELECT title, "createdAt", "customFields"
     FROM "Deal"
     WHERE "isDeleted" = false
     ORDER BY "createdAt" DESC
     LIMIT $1`,
    [Math.max(1, Math.min(10, limit))]
  );
  if (res.rows.length === 0) {
    return 'Заявок в CRM пока нет.';
  }
  const lines = ['<b>Последние заявки в CRM:</b>', ''];
  for (const row of res.rows) {
    let cf: Record<string, unknown> = {};
    if (typeof row.customFields === 'string' && row.customFields.trim()) {
      try {
        cf = JSON.parse(row.customFields);
      } catch {
        cf = {};
      }
    }
    const isPartner = cf.source === 'partner-agency' || String(row.title || '').includes('[partner-agency]');
    const dt = row.createdAt ? new Date(row.createdAt).toISOString().slice(0, 16).replace('T', ' ') : '';
    const badge = isPartner ? '🤝' : Number(cf.stage) === 2 ? '🟢' : '🟡';
    lines.push(`${badge} <b>${escapeHtml(String(row.title || 'Заявка'))}</b>`);
    const meta: string[] = [];
    if (dt) meta.push(`${dt} UTC`);
    if (cf.industry && cf.industry !== 'Не вказано') meta.push(String(cf.industry));
    if (cf.preferredContact) meta.push(String(cf.preferredContact));
    if (meta.length > 0) lines.push(`   <i>${escapeHtml(meta.join(' · '))}</i>`);
  }
  return lines.join('\n');
}
