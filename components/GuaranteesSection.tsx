import React from 'react';

export default function GuaranteesSection({ locale = 'uk' }: { locale?: 'uk' | 'ru' }) {
  const isRu = locale === 'ru';

  return (
    <section id="guarantees" className="scroll-mt-28 bg-corporate-navy py-24 text-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        
        <div className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 rounded-full uppercase tracking-wide bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-4 py-1.5 mb-5">
            {isRu ? '🛡️ ГАРАНТИИ БЕЗОПАСНОСТИ И СПОКОЙСТВИЯ' : '🛡️ ГАРАНТІЇ БЕЗПЕКИ ТА СПОКОЮ'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] mb-5">
            {isRu ? 'Условия фиксируем в договоре' : 'Умови фіксуємо в договорі'}
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            {isRu 
              ? 'Пакет под ключ от $500 со всеми документами оплачиваете этапами: небольшой вход запускает заказ, финальный расчет после приезда и выхода работника на работу. Зарплату, месячные расходы и порядок замены показываем в смете и договоре до подписания.'
              : 'Пакет під ключ від $500 з усіма документами сплачуєте етапами: невеликий вхід запускає замовлення, фінальний розрахунок після приїзду і виходу працівника на роботу. Зарплату, місячні витрати і порядок заміни показуємо в кошторисі та договорі до підписання.'
            }
          </p>
        </div>

        {/* 4 High-Craft Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          
          <div className="glass-navy-card rounded-2xl p-8 lg:p-10">
            <div className="text-3xl lg:text-4xl font-black font-bold text-emerald-400 mb-3">01</div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3">
              {isRu ? 'Если кандидат не приехал' : 'Якщо кандидат не приїхав'}
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {isRu
                ? 'Порядок действий при отказе, задержке или отказе в визе прописываем в договоре. Срок замены зависит от страны и документов.'
                : 'Порядок дій у разі відмови, затримки або відмови у візі прописуємо в договорі. Строк заміни залежить від країни та документів.'
              }
            </p>
          </div>

          <div className="glass-navy-card rounded-2xl p-8 lg:p-10 border-emerald-500/40">
            <div className="text-3xl lg:text-4xl font-black font-bold text-amber-400 mb-3">02</div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3">
              {isRu ? 'Финальный расчет после выхода на работу' : 'Фінальний розрахунок після виходу на роботу'}
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {isRu
                ? 'Минимальный вход запускает заказ и поиск. Пакет под ключ от $500 за работника со всеми документами. Небольшой вход запускает заказ, дальше этапы по процессу, финальный расчет после приезда и выхода человека на работу. Точные этапы фиксируем на консультации и в договоре.'
                : 'Мінімальний вхід запускає замовлення і пошук. Пакет під ключ від $500 за працівника з усіма документами. Невеликий вхід запускає замовлення, далі етапи за процесом, фінальний розрахунок після приїзду і виходу людини на роботу. Точні етапи фіксуємо на консультації та в договорі.'
              }
            </p>
          </div>

          <div className="glass-navy-card rounded-2xl p-8 lg:p-10">
            <div className="text-3xl lg:text-4xl font-black font-bold text-sky-400 mb-3">03</div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3">
              {isRu ? 'Статус по статье 23 закона' : 'Статус за статтею 23 закону'}
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {isRu
                ? 'Иностранные граждане не являются военнообязанными по статье 23 Закона Украины о мобилизационной подготовке и мобилизации. Это снижает риск внезапной потери работника по этой причине, но не отменяет другие кадровые риски.'
                : 'Іноземні громадяни не є військовозобов’язаними за статтею 23 Закону України про мобілізаційну підготовку та мобілізацію. Це знижує ризик раптової втрати працівника з цієї причини, але не скасовує інші кадрові ризики.'
              }
            </p>
          </div>

          <div className="glass-navy-card rounded-2xl p-8 lg:p-10">
            <div className="text-3xl lg:text-4xl font-black font-bold text-emerald-400 mb-3">04</div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3">
              {isRu ? 'Отбор и проверка навыков' : 'Відбір і перевірка навичок'}
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {isRu
                ? 'Кандидатов проверяем по специальности и показываем работодателю материалы отбора до утверждения. Наличие людей по конкретной профессии подтверждаем под ваш запрос.'
                : 'Кандидатів перевіряємо за спеціальністю і показуємо роботодавцю матеріали відбору до затвердження. Наявність людей за конкретною професією підтверджуємо під ваш запит.'
              }
            </p>
          </div>

        </div>

        {/* Legal Immunity Banner */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg">⚖</span>
            <div className="text-xs sm:text-sm">
              <strong className="text-white">
                {isRu ? 'Договор и документы компании:' : 'Договір і документи компанії:'}
              </strong>{' '}
              <span className="text-slate-300">
                {isRu 
                  ? 'Реквизиты стороны договора, документы компании и проект договора предоставляем до подписания, чтобы ваш юрист мог их проверить.'
                  : 'Реквізити сторони договору, документи компанії та проєкт договору надаємо до підписання, щоб ваш юрист міг їх перевірити.'
                }
              </span>
            </div>
          </div>
          <a
            href="/company-documents"
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition"
          >
            {isRu ? 'Запросить проект договора' : 'Запросити проєкт договору'}
          </a>
        </div>

      </div>
    </section>
  );
}
