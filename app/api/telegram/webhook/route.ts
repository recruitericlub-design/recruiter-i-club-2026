import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { dbQuery } from '@/lib/db';
import {
  buildStatsReport,
  ensureBotAndAnalyticsTables,
  formatStatsReportHtml,
  getRecentLeadsSummary,
} from '@/lib/siteAnalytics';
import { isChatAllowedByEnv, sendTelegramMessage } from '@/lib/telegram';

export const dynamic = 'force-dynamic';

function isValidSecret(headerValue: string | null): boolean {
  const expected = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!expected || !headerValue) return false;
  const a = Buffer.from(headerValue);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

async function isChatApproved(chatId: string | number): Promise<boolean> {
  if (isChatAllowedByEnv(chatId)) return true;
  try {
    await ensureBotAndAnalyticsTables();
    const res = await dbQuery(
      `SELECT is_approved FROM site_telegram_subscribers WHERE chat_id = $1 LIMIT 1`,
      [String(chatId)]
    );
    return res.rows[0]?.is_approved === true;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!isValidSecret(request.headers.get('x-telegram-bot-api-secret-token'))) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const update = await request.json();
    const msg = update?.message || update?.channel_post;
    if (!msg?.chat?.id) {
      return NextResponse.json({ ok: true });
    }

    const chatId = msg.chat.id;
    const chatType = String(msg.chat.type || '');
    const title = String(msg.chat.title || '').slice(0, 180);
    const username = String(msg.chat.username || msg.from?.username || '').slice(0, 120);
    const firstName = String(msg.chat.first_name || msg.from?.first_name || '').slice(0, 120);
    const text = String(msg.text || '').trim();
    const command = text.split(/\s+/)[0]?.split('@')[0]?.toLowerCase() || '';

    try {
      await ensureBotAndAnalyticsTables();
      await dbQuery(
        `INSERT INTO site_telegram_subscribers (chat_id, chat_type, title, username, first_name, last_message_at)
         VALUES ($1, $2, $3, $4, $5, NOW())
         ON CONFLICT (chat_id) DO UPDATE SET
           chat_type = EXCLUDED.chat_type,
           title = EXCLUDED.title,
           username = EXCLUDED.username,
           first_name = EXCLUDED.first_name,
           last_message_at = NOW()`,
        [String(chatId), chatType, title, username, firstName]
      );
    } catch (err) {
      console.warn('[Telegram Webhook] subscriber upsert failed:', (err as Error)?.message);
    }

    const approved = await isChatApproved(chatId);

    if (command === '/id') {
      await sendTelegramMessage({
        chatId,
        text: `Ваш Chat ID: <code>${chatId}</code>`,
      });
      return NextResponse.json({ ok: true });
    }

    if (!approved) {
      if (command === '/start' || command === '/stats' || command === '/today' || command === '/yesterday' || command === '/week' || command === '/leads') {
        await sendTelegramMessage({
          chatId,
          text:
            `Бот сайта <b>Recruiter I Club</b> активен.\n\n` +
            `Чтобы включить уведомления о заявках и отчётах для этого чата, добавьте его ID в настройки доступа:\n` +
            `<code>${chatId}</code>`,
        });
      }
      return NextResponse.json({ ok: true });
    }

    if (command === '/start' || command === '/help') {
      await sendTelegramMessage({
        chatId,
        text:
          `✅ <b>Бот Recruiter I Club подключён.</b>\n\n` +
          `Сюда мгновенно приходят:\n` +
          `• Заявки работодателей (Шаг 1 и дополнение Шаг 2)\n` +
          `• Заявки партнёрских агентств (Шаг 1 и Шаг 2)\n` +
          `• Контакты из AI-чата\n` +
          `• Ежедневный отчёт по посещениям сайта (09:00 по Киеву)\n\n` +
          `<b>Команды:</b>\n` +
          `/today — сводка за сегодня\n` +
          `/yesterday — сводка за вчера\n` +
          `/week — сводка за 7 дней\n` +
          `/leads — последние 5 заявок\n` +
          `/test — проверить связь`,
      });
      return NextResponse.json({ ok: true });
    }

    if (command === '/today' || command === '/stats') {
      const report = await buildStatsReport('today');
      await sendTelegramMessage({ chatId, text: formatStatsReportHtml(report) });
      return NextResponse.json({ ok: true });
    }

    if (command === '/yesterday') {
      const report = await buildStatsReport('yesterday');
      await sendTelegramMessage({ chatId, text: formatStatsReportHtml(report) });
      return NextResponse.json({ ok: true });
    }

    if (command === '/week') {
      const report = await buildStatsReport('7d');
      await sendTelegramMessage({ chatId, text: formatStatsReportHtml(report) });
      return NextResponse.json({ ok: true });
    }

    if (command === '/leads') {
      const summary = await getRecentLeadsSummary(5);
      await sendTelegramMessage({ chatId, text: summary });
      return NextResponse.json({ ok: true });
    }

    if (command === '/test') {
      await sendTelegramMessage({
        chatId,
        text: `✅ Связь работает. Уведомления о заявках и отчётах включены для этого чата (<code>${chatId}</code>).`,
      });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[Telegram Webhook Error]:', (err as Error)?.message);
    return NextResponse.json({ ok: true });
  }
}
