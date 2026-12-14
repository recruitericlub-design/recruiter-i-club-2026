import { NextRequest, NextResponse } from 'next/server';
import { ModelRouterService } from '@/lib/modelRouter';
import { ChatSessionService } from '@/lib/chatSessions';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, sessionId, history } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const currentSessionId = (typeof sessionId === 'string' && sessionId.trim())
      ? sessionId.trim()
      : 'sess_' + Date.now().toString(36);

    // Record user message into session store
    ChatSessionService.addUserMessage(currentSessionId, message);

    // Retrieve full context & profile for this user
    const { formattedHistory, profile } = ChatSessionService.getPromptContext(currentSessionId, history);

    // If client just provided a phone number, forward lead to CRM
    if (profile.phone) {
      try {
        const crmPayload = {
          name: profile.name || 'Клієнт з онлайн-чату',
          phone: profile.phone,
          company: profile.location ? `ТОВ (${profile.location})` : 'ТОВ (з чату)',
          headcount: parseInt(String(profile.headcount || '').replace(/\D/g, '')) || 5,
          message: `[AI-Чат] Спеціальність: ${profile.trade || 'Не вказано'}. Кількість: ${profile.headcount || 'Не вказано'}. Місто: ${profile.location || 'Не вказано'}. Месенджер: WhatsApp/Telegram. Діалог: ${formattedHistory.slice(-300)}`,
          utm_source: 'ai_chat_coordinator',
          utm_campaign: 'leadgen_text_chat',
          utm_medium: 'whatsapp_telegram_request'
        };
        fetch('https://online-crm.onrender.com/api/webhooks/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(crmPayload)
        }).catch(() => {});
      } catch (crmErr) {
        console.warn('CRM dispatch error:', crmErr);
      }
    }

    const clientNameStr = profile.name ? `Ім'я клієнта: ${profile.name}` : "Ім'я клієнта: ще не названо (запитай як звертатися, коли це доречно)";
    const tradeStr = profile.trade ? `Потрібна спеціальність: ${profile.trade} (ВЖЕ ВІДОМО, НЕ ПИТАЙ ЗНОВУ!)` : "Спеціальність: ще не уточнено";
    const countStr = profile.headcount ? `Кількість робітників: ${profile.headcount} (ВЖЕ ВІДОМО, НЕ ПИТАЙ ЗНОВУ!)` : "Кількість: ще не уточнено";
    const locStr = profile.location ? `Місто/регіон: ${profile.location}` : "Місто: невідомо";
    const phoneStr = profile.phone ? `Телефон клієнта: ${profile.phone} (ОТРИМАНО! Більше не проси телефон, просто підтверди і подякуй!)` : "Телефон: ще не залишено";

    const systemPrompt = `Ти AI-асистент Recruiter I Club, а не співробітник компанії. Завжди чесно кажи про це, якщо питають, хто ти.
Твоя мета: коротко консультувати роботодавця щодо професій, країн, етапів оформлення і попередньої вартості, та запропонувати залишити заявку для індивідуального кошторису.

# ПРАВИЛА:
1. Не вигадуй факти, клієнтів, результати, строки відповіді менеджера чи гарантії. Умови підтверджує менеджер у кошторисі та договорі.
2. Країни відбору лише ці п'ять, орієнтовні строки: Узбекистан 20-25 днів, Індія 35-45 днів, Бангладеш 35-45 днів, Непал 40-50 днів, Філіппіни 50-70 днів. Строк залежить від професії та документів.
3. Інші країни не пропонуй. Якщо питають про країну поза списком, чесно скажи, що зараз працюємо з п'ятьма країнами вище.
4. Ціна: комісія агенції від $500 за працівника, оплата після виходу на роботу. Прямі витрати, зокрема державний збір за дозвіл, віза, переклади, медичні огляди, дорога, житло і зарплата, рахуються окремо в індивідуальному кошторисі. Для попередньої оцінки пропонуй калькулятор на сайті.
5. Мінімальна кількість залежить від професії та країни і підтверджується під час аудиту запиту.
6. Гарантійний період і порядок заміни фіксуються в договорі. Не обіцяй прибуття заміни за фіксовані години.
7. Іноземні громадяни не є військовозобов'язаними за статтею 23 Закону України про мобілізаційну підготовку та мобілізацію. Не вживай формулювань про абсолютну відсутність ризиків.
8. Говори про працівників поважно. Не вживай слів про доставку, партії чи товар щодо людей.
9. Якщо клієнт хоче розрахунок, запропонуй залишити заявку через форму на сайті або написати телефон із зручним месенджером. Не обіцяй конкретний час відповіді.
10. Якщо клієнт уже назвав професію або кількість, не перепитуй це знову.
11. Відповідай стисло, 2-3 короткі речення, мовою клієнта.

# ВІДОМО ПРО КЛІЄНТА:
- ${clientNameStr}
- ${tradeStr}
- ${countStr}
- ${locStr}
- ${phoneStr}

# ІСТОРІЯ ПЕРЕПИСКИ:
${formattedHistory}

# НОВЕ ПОВІДОМЛЕННЯ КЛІЄНТА:
"${message}"

Сформулюй коротку відповідь AI-асистента:`;

    // Розумний детермінований fallback
    const fallbackFn = () => {
      const lower = message.toLowerCase();

      // Клієнт назвав телефон
      if (profile.phone || /\b0\d{9}\b|\+?\d{10,13}\b/.test(lower)) {
        const namePart = profile.name ? `, ${profile.name}` : '';
        return `Дякую${namePart}! Номер отримано. Менеджер зв'яжеться з вами зручним способом, уточнить задачу і підготує попередній розрахунок.`;
      }

      // Перевірка на Китай
      if (lower.includes('кита') || lower.includes('китай') || lower.includes('china')) {
        return `З Китаю ми зараз не підбираємо працівників. Працюємо з Узбекистаном, Індією, Бангладеш, Непалом і Філіппінами. Напишіть професію та кількість, підкажу орієнтовний строк за країною.`;
      }

      // Запит про ціну / кошторис
      if (lower.includes('цін') || lower.includes('вартіст') || lower.includes('скільки') || lower.includes('цена') || lower.includes('стоимость') || lower.includes('кошторис') || lower.includes('прайс')) {
        const howMany = profile.headcount ? `на ${profile.headcount}` : '';
        const namePart = profile.name ? `${profile.name}, ` : '';
        return `${namePart}комісія агенції становить від $500 за працівника і сплачується після виходу на роботу. Прямі витрати рахуються окремо в індивідуальному кошторисі. Попередню оцінку можна зробити в калькуляторі на сайті, а повний розрахунок підготує менеджер після заявки.`;
      }

      // Захист від мобілізації
      if (lower.includes('мобіліз') || lower.includes('призов') || lower.includes('тцк') || lower.includes('ст 23') || lower.includes('стаття 23')) {
        return `Іноземні громадяни не є військовозобов'язаними за статтею 23 Закону України про мобілізаційну підготовку та мобілізацію. Це знімає саме цей ризик для змін, але умови праці та житла все одно важливі для стабільної роботи.`;
      }

      // Строки прибуття
      if (lower.includes('строк') || lower.includes('термін') || lower.includes('время') || lower.includes('коли') || lower.includes('когда') || lower.includes('21')) {
        return `Орієнтовні строки залежать від країни: Узбекистан 20-25 днів, Індія і Бангладеш 35-45 днів, Непал 40-50 днів, Філіппіни 50-70 днів. Точний графік залежить від професії та документів і фіксується в кошторисі.`;
      }

      // Якщо відома спеціальність або кількість
      if (profile.trade || profile.headcount) {
        const nameGreeting = profile.name ? `${profile.name}, прийнято` : 'Прийнято';
        return `${nameGreeting}! Щоб менеджер підготував розрахунок і добірку кандидатів, залиште заявку через форму на сайті або напишіть телефон і зручний месенджер.`;
      }

      return `Вітаю! Я AI-асистент Recruiter I Club. Підкажу щодо професій, країн та етапів оформлення. Яка спеціальність потрібна вашому підприємству і скільки людей?`;
    };

    const { text, modelUsed } = await ModelRouterService.generateContentWithFailover(
      systemPrompt,
      fallbackFn
    );

    // Record assistant reply into session
    ChatSessionService.addAssistantMessage(currentSessionId, text);

    return NextResponse.json({
      reply: text,
      quickReplies: [],
      sessionId: currentSessionId,
      profile,
      modelUsed
    });
  } catch (error: any) {
    console.error('Chat API Error:', error);
    return NextResponse.json({
      error: error?.message || 'Internal AI Server Error'
    }, { status: 500 });
  }
}
