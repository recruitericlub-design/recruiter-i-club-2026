import { dbQuery } from '@/lib/db';
import { ensureBotAndAnalyticsTables } from '@/lib/siteAnalytics';

export function escapeTgHtml(input: unknown): string {
  return String(input ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getEnvChatIds(): string[] {
  const raw = process.env.TELEGRAM_CHAT_ID || '';
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter((s) => /^-?\d+$/.test(s));
}

export function isChatAllowedByEnv(chatId: string | number): boolean {
  const id = String(chatId).trim();
  const envIds = getEnvChatIds();
  return envIds.includes(id);
}

export async function getApprovedChatIds(): Promise<string[]> {
  const ids = new Set<string>(getEnvChatIds());
  try {
    await ensureBotAndAnalyticsTables();
    const res = await dbQuery(
      `SELECT chat_id::text AS id FROM site_telegram_subscribers WHERE is_approved = TRUE`
    );
    for (const r of res.rows) {
      if (/^-?\d+$/.test(r.id)) ids.add(r.id);
    }
  } catch (err) {
    console.warn('[Telegram] could not read subscribers:', (err as Error)?.message);
  }
  return Array.from(ids);
}

export async function sendTelegramMessage(options: {
  chatId: string | number;
  text: string;
  replyMarkup?: Record<string, unknown>;
  disablePreview?: boolean;
}): Promise<{ ok: boolean; messageId?: number }> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return { ok: false };

  const threadIdRaw = process.env.TELEGRAM_THREAD_ID;
  const body: Record<string, unknown> = {
    chat_id: options.chatId,
    text: options.text.slice(0, 4050),
    parse_mode: 'HTML',
    disable_web_page_preview: options.disablePreview ?? true,
  };
  if (threadIdRaw && /^\d+$/.test(threadIdRaw.trim()) && String(options.chatId).startsWith('-100')) {
    body.message_thread_id = Number(threadIdRaw.trim());
  }
  if (options.replyMarkup) {
    body.reply_markup = options.replyMarkup;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.ok) {
      console.warn('[Telegram] sendMessage failed:', data?.description || res.status);
      return { ok: false };
    }
    return { ok: true, messageId: data.result?.message_id };
  } catch (err) {
    console.warn('[Telegram] sendMessage error:', (err as Error)?.message);
    return { ok: false };
  } finally {
    clearTimeout(timer);
  }
}

export async function broadcastToApprovedChats(
  text: string,
  replyMarkup?: Record<string, unknown>
): Promise<number> {
  const chatIds = await getApprovedChatIds();
  if (chatIds.length === 0) return 0;
  let sent = 0;
  for (const chatId of chatIds) {
    const r = await sendTelegramMessage({ chatId, text, replyMarkup });
    if (r.ok) sent += 1;
  }
  return sent;
}

export interface LeadTelegramPayload {
  kind: 'employer' | 'partner' | 'ai_chat';
  stage: 1 | 2;
  leadId?: string;
  dealId?: string;
  company?: string;
  name?: string;
  phone?: string;
  email?: string;
  profession?: string;
  workersNeeded?: string | number;
  country?: string;
  city?: string;
  desiredStart?: string;
  preferredContact?: string;
  page?: string;
  source?: string;
  calculatorSummary?: string;
  candidateName?: string;
  // Stage 2 employer
  salaryOffer?: string;
  housing?: string;
  peoplePerRoom?: string;
  schedule?: string;
  // Stage 2 partner
  timelines?: string;
  agencyWebsite?: string;
  comment?: string;
  // AI chat
  chatSnippet?: string;
}

function buildQuickButtons(phone?: string, email?: string): Record<string, unknown> | undefined {
  const digits = String(phone || '').replace(/\D/g, '');
  const row: Record<string, string>[] = [];
  if (digits.length >= 9) {
    row.push({ text: '💬 Написать в WhatsApp', url: `https://wa.me/${digits}` });
  }
  if (email && email.includes('@')) {
    row.push({ text: '✉️ Email', url: `https://www.recruiter-i.club/portal` });
  } else {
    row.push({ text: '🗂 Открыть CRM', url: 'https://www.recruiter-i.club/portal' });
  }
  return row.length > 0 ? { inline_keyboard: [row] } : undefined;
}

export function formatLeadHtml(lead: LeadTelegramPayload): string {
  const lines: string[] = [];
  const ref = lead.dealId ? lead.dealId.slice(0, 8) : lead.leadId || '';

  if (lead.kind === 'partner') {
    if (lead.stage === 1) {
      lines.push('🤝 <b>Новое партнёрское агентство (Шаг 1/2)</b>');
    } else {
      lines.push('✅ <b>Партнёр дополнил заявку (Шаг 2/2)</b>');
    }
    if (ref) lines.push(`<code>ID: ${escapeTgHtml(ref)}</code>`);
    lines.push('');
    if (lead.country) lines.push(`• Страна: <b>${escapeTgHtml(lead.country)}</b>`);
    if (lead.company) lines.push(`• Агентство: <b>${escapeTgHtml(lead.company)}</b>`);
    if (lead.name) lines.push(`• Контакт: ${escapeTgHtml(lead.name)}`);
    if (lead.phone) lines.push(`• WhatsApp/тел: <code>${escapeTgHtml(lead.phone)}</code>`);
    if (lead.email) lines.push(`• Email: <code>${escapeTgHtml(lead.email)}</code>`);
    if (lead.stage === 2) {
      lines.push('');
      if (lead.profession) lines.push(`• Профессии: <b>${escapeTgHtml(lead.profession)}</b>`);
      if (lead.workersNeeded) lines.push(`• Готово кандидатов: ${escapeTgHtml(lead.workersNeeded)}`);
      if (lead.timelines) lines.push(`• Сроки: ${escapeTgHtml(lead.timelines)}`);
      if (lead.agencyWebsite) lines.push(`• Сайт: ${escapeTgHtml(lead.agencyWebsite)}`);
      if (lead.comment) lines.push(`• Комментарий: ${escapeTgHtml(lead.comment)}`);
    }
    if (lead.page) lines.push('', `<i>Страница: ${escapeTgHtml(lead.page)}</i>`);
    return lines.join('\n');
  }

  if (lead.kind === 'ai_chat') {
    lines.push('💬 <b>Новый контакт из AI-чата</b>');
    lines.push('');
    if (lead.name) lines.push(`• Имя: <b>${escapeTgHtml(lead.name)}</b>`);
    if (lead.phone) lines.push(`• Телефон: <code>${escapeTgHtml(lead.phone)}</code>`);
    if (lead.profession) lines.push(`• Профессия: ${escapeTgHtml(lead.profession)}`);
    if (lead.workersNeeded) lines.push(`• Кол-во: ${escapeTgHtml(lead.workersNeeded)}`);
    if (lead.city) lines.push(`• Город: ${escapeTgHtml(lead.city)}`);
    if (lead.chatSnippet) lines.push('', `<i>Диалог:</i> ${escapeTgHtml(lead.chatSnippet.slice(0, 350))}`);
    if (lead.page) lines.push('', `<i>Страница: ${escapeTgHtml(lead.page)}</i>`);
    return lines.join('\n');
  }

  // Employer lead
  if (lead.stage === 1) {
    lines.push('🟡 <b>Новая заявка работодателя (Шаг 1/2)</b>');
  } else {
    lines.push('🟢 <b>Детали заявки работодателя (Шаг 2/2)</b>');
  }
  if (ref) lines.push(`<code>ID: ${escapeTgHtml(ref)}</code>`);
  lines.push('');
  if (lead.company) lines.push(`• Предприятие: <b>${escapeTgHtml(lead.company)}</b>`);
  if (lead.profession) lines.push(`• Профессия: <b>${escapeTgHtml(lead.profession)}</b>`);
  if (lead.workersNeeded) lines.push(`• Кол-во: <b>${escapeTgHtml(lead.workersNeeded)}</b>`);
  if (lead.name) lines.push(`• Контакт: ${escapeTgHtml(lead.name)}`);
  if (lead.phone) lines.push(`• Телефон: <code>${escapeTgHtml(lead.phone)}</code>`);
  if (lead.preferredContact) lines.push(`• Связь: ${escapeTgHtml(lead.preferredContact)}`);
  if (lead.city) lines.push(`• Город: ${escapeTgHtml(lead.city)}`);
  if (lead.country) lines.push(`• Страна интереса: ${escapeTgHtml(lead.country)}`);
  if (lead.email) lines.push(`• Email: <code>${escapeTgHtml(lead.email)}</code>`);
  if (lead.candidateName) lines.push(`• Кандидат: ${escapeTgHtml(lead.candidateName)}`);

  if (lead.stage === 2) {
    lines.push('');
    if (lead.salaryOffer) lines.push(`• Зарплата: <b>${escapeTgHtml(lead.salaryOffer)}</b>`);
    if (lead.housing) lines.push(`• Жильё: ${escapeTgHtml(lead.housing)}`);
    if (lead.peoplePerRoom) lines.push(`• Людей в комнате: ${escapeTgHtml(lead.peoplePerRoom)}`);
    if (lead.desiredStart) lines.push(`• Желаемая дата: ${escapeTgHtml(lead.desiredStart)}`);
    if (lead.schedule) lines.push(`• График: ${escapeTgHtml(lead.schedule)}`);
  }

  if (lead.calculatorSummary && lead.stage === 1) {
    lines.push('', `<b>Из калькулятора:</b> ${escapeTgHtml(lead.calculatorSummary.slice(0, 500))}`);
  }
  const metaParts = [lead.source, lead.page].filter(Boolean);
  if (metaParts.length > 0) lines.push('', `<i>${escapeTgHtml(metaParts.join(' · '))}</i>`);

  return lines.join('\n');
}

export async function notifyLeadToTelegram(lead: LeadTelegramPayload): Promise<number> {
  const html = formatLeadHtml(lead);
  const markup = buildQuickButtons(lead.phone, lead.email);
  return broadcastToApprovedChats(html, markup);
}
