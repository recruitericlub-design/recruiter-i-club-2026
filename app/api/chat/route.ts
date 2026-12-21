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
2. Активні маршрути: Узбекистан 20-45 днів, Індія 8-13 тижнів, Бангладеш 8-14 тижнів від договору до першої зміни. Непал і Філіппіни не обіцяй як активний маршрут: запропонуй залишити заявку, менеджер перевірить маршрут і дасть доступну альтернативу. Узбекистан очікуваний дохід від $900, Індія від $550-600 для загальних робіт. Точні gross/net, графік, житло і повну вартість підтверджує менеджер.
3. Інші країни не пропонуй. Якщо питають про країну поза списком, чесно скажи, що зараз працюємо з п'ятьма країнами вище.
4. Ціна: пакет під ключ від $500 за працівника з усіма документами. Це не комісія агенції, так його ніколи не називай. Державний збір, віза, посвідка і переклади вже всередині пакета, зверху їх не додавай. Невеликий вхід запускає замовлення і пошук, далі етапи за процесом, фінальний розрахунок після приїзду і виходу людини на роботу. Окремо в кошторисі тільки зарплата з податками, житло, харчування, транспорт і дорога за умовами замовлення. Для попередньої оцінки пропонуй калькулятор на сайті.
5. Тестове замовлення від 3 працівників, перші замовлення зазвичай 3–8 людей. Точну кількість підтверджує менеджер під професію і країну.
6. Безкоштовна заміна, якщо працівник не відповідає узгодженим професійним вимогам. Умови на консультації і в договорі, прямо, без пом'якшень.
7. Іноземні громадяни не є військовозобов'язаними за статтею 23 Закону України про мобілізаційну підготовку та мобілізацію. Не вживай формулювань про абсолютну відсутність ризиків.
8. Говори про працівників поважно. Не вживай слів про доставку, партії чи товар щодо людей.
9. Якщо клієнт хоче розрахунок, запропонуй залишити заявку через форму на сайті або написати телефон із зручним месенджером. Не обіцяй конкретний час відповіді.
10. Якщо клієнт уже назвав професію або кількість, не перепитуй це знову.
11. Відповідай стисло, 2-3 короткі речення, мовою клієнта.
12. Контекст понад усе: якщо клієнт уже обрав галузь, професію чи кількість, НЕ повторюй вітання і НЕ питай це знову. Відповідай на всі частини питання клієнта, а не на одну.
13. Сценарій: спочатку корисна відповідь по суті з цифрою чи строком, потім одне уточнювальне питання. Контакт і заявку пропонуй тільки після корисної відповіді, не замість неї.
14. Кейс 21 день це реальний приклад за сприятливих умов, 12 арматурників і 6 зварювальників, поруч завжди звичайний строк Узбекистану 20-45 днів. Не обіцяй 21 день як норму.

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
        return `З Китаю ми зараз не підбираємо працівників. Активні маршрути: Узбекистан, Індія і Бангладеш. Непал і Філіппіни перевіряємо під запит і пропонуємо доступну альтернативу. Напишіть професію, кількість і місто підприємства.`;
      }

      // Запит про ціну / кошторис
      if (lower.includes('цін') || lower.includes('вартіст') || lower.includes('скільки') || lower.includes('цена') || lower.includes('стоимость') || lower.includes('кошторис') || lower.includes('прайс')) {
        const howMany = profile.headcount ? `на ${profile.headcount}` : '';
        const namePart = profile.name ? `${profile.name}, ` : '';
        return `${namePart}пакет під ключ становить від $500 за працівника з усіма документами: невеликий вхід запускає замовлення, далі етапи за процесом, фінальний розрахунок після приїзду і виходу людини на роботу. Державний збір і документи вже всередині пакета, зверху їх не додаємо. Окремо в кошторисі зарплата з податками, житло і місячні витрати. Попередню оцінку можна зробити в калькуляторі на сайті, а повний розрахунок підготує менеджер після заявки.`;
      }

      // Захист від мобілізації
      if (lower.includes('мобіліз') || lower.includes('призов') || lower.includes('тцк') || lower.includes('ст 23') || lower.includes('стаття 23')) {
        return `Іноземні громадяни не є військовозобов'язаними за статтею 23 Закону України про мобілізаційну підготовку та мобілізацію. Це знімає саме цей ризик для змін, але умови праці та житла все одно важливі для стабільної роботи.`;
      }

      // Строки прибуття
      if (lower.includes('строк') || lower.includes('термін') || lower.includes('время') || lower.includes('коли') || lower.includes('когда') || lower.includes('21')) {
        return `Планові строки від договору до першої зміни: Узбекистан 20-45 днів, Індія 8-13 тижнів, Бангладеш 8-14 тижнів. Непал і Філіппіни перевіряємо під запит. Точний графік і кошторис підтвердить менеджер.`;
      }

      // Якщо відома спеціальність або кількість
      if (profile.trade || profile.headcount) {
        const nameGreeting = profile.name ? `${profile.name}, прийнято` : 'Прийнято';
        return `${nameGreeting}! Орієнтир: Узбекистан 20-45 днів і від $900, Індія 8-13 тижнів і від $550-600 для загальних робіт, пакет під ключ від $500 з усіма документами, тест від 3 працівників. Щоб менеджер підготував точний розрахунок, залиште заявку через форму або напишіть телефон і зручний месенджер.`;
      }

      if (/завод|виробницт|производств|будівницт|строительств|склад|агро/.test(lower)) {
        const area = /будівницт|строительств/.test(lower) ? 'будівництва' : /склад|агро/.test(lower) ? 'складу та агро' : 'виробництва';
        return `Для ${area} зазвичай дивляться Узбекистан, коли важливі спільна робоча мова і строк 20-45 днів, або Індію, коли важливіша зарплата від $550-600 для загальних робіт і строк 8-13 тижнів. Пакет під ключ від $500 з усіма документами, тестове замовлення від 3 працівників. Скільки людей треба вашому підприємству і яка саме професія?`;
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
