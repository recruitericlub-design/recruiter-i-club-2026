import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  buildStatsReport,
  claimReportLock,
  formatStatsReportHtml,
  getKyivDateKey,
  type ReportPeriod,
} from '@/lib/siteAnalytics';
import { broadcastToApprovedChats } from '@/lib/telegram';

export const dynamic = 'force-dynamic';

function isAuthorized(request: NextRequest): boolean {
  const auth = request.headers.get('authorization');
  if (!auth || !auth.startsWith('Bearer ')) return false;
  const token = auth.slice(7);
  const secrets = [process.env.CRON_SECRET, process.env.CRM_INTERNAL_SECRET].filter(
    (s): s is string => typeof s === 'string' && s.length > 0
  );
  for (const s of secrets) {
    const a = Buffer.from(token);
    const b = Buffer.from(s);
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) return true;
  }
  return false;
}

async function handleReport(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const url = new URL(request.url);
  const periodParam = url.searchParams.get('period');
  const period: ReportPeriod =
    periodParam === 'today' || periodParam === '7d' || periodParam === '30d' || periodParam === 'yesterday'
      ? periodParam
      : 'yesterday';
  const force = url.searchParams.get('force') === '1';

  const todayKey = getKyivDateKey();
  const lockKey = `report:${period}:${todayKey}`;

  if (!force) {
    const acquired = await claimReportLock(lockKey, `Scheduled ${period} report`);
    if (!acquired) {
      return NextResponse.json({ ok: true, skipped: true, reason: 'already_sent', lockKey });
    }
  }

  const report = await buildStatsReport(period);
  const sent = await broadcastToApprovedChats(formatStatsReportHtml(report));

  return NextResponse.json({
    ok: true,
    sent,
    period,
    dateRange: report.dateRangeText,
    pageviews: report.pageviews,
    uniqueVisitors: report.uniqueVisitors,
    leadsTotal: report.leadsTotal,
  });
}

export async function GET(request: NextRequest) {
  return handleReport(request);
}

export async function POST(request: NextRequest) {
  return handleReport(request);
}
