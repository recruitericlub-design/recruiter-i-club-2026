import { NextRequest, NextResponse } from 'next/server';
import {
  ALLOWED_EVENT_TYPES,
  type AnalyticsEventType,
  isBotUserAgent,
  recordSiteEvent,
  sanitizePath,
} from '@/lib/siteAnalytics';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const ua = request.headers.get('user-agent') || '';
    if (isBotUserAgent(ua)) {
      return new NextResponse(null, { status: 204 });
    }

    const rawBody = await request.text();
    if (!rawBody || rawBody.length > 2048) {
      return new NextResponse(null, { status: 204 });
    }
    const data = JSON.parse(rawBody);
    const eventType = String(data?.eventType || '') as AnalyticsEventType;
    if (!ALLOWED_EVENT_TYPES.has(eventType)) {
      return new NextResponse(null, { status: 204 });
    }

    const cleanPath = sanitizePath(data?.path);
    if (!cleanPath) {
      return new NextResponse(null, { status: 204 });
    }

    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      '0.0.0.0';

    await recordSiteEvent({
      eventType,
      path: cleanPath,
      ip,
      userAgent: ua,
      referrer: data?.referrer,
      utmSource: data?.utmSource,
      utmCampaign: data?.utmCampaign,
    });
  } catch (err) {
    console.warn('[Track Warning]:', (err as Error)?.message);
  }
  return new NextResponse(null, { status: 204 });
}
