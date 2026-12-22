'use client';

import React from 'react';

// Compact trust strip placed directly under the hero: key B2B proof points
// visible without scrolling. Figures come from the company's own materials
// (donor countries, delivery terms, Art. 23 protection, replacement warranty).
const STATS_UK = [
  { value: '3', label: 'активні маршрути: Узбекистан, Індія, Бангладеш. Непал і Філіппіни перевіряємо під запит' },
  { value: '20–45 дн.', label: 'планово по Узбекистану (Індія 8–13 тижнів, Бангладеш 8–14 тижнів від договору до першої зміни)' },
  { value: 'ст. 23', label: 'іноземні громадяни не є військовозобов’язаними за законом' },
  { value: 'від $500', label: 'пакет під ключ за працівника з усіма документами — не комісія і не % від зарплати, фінальний розрахунок після виходу' },
];

const STATS_RU = [
  { value: '3', label: 'активных маршрута: Узбекистан, Индия, Бангладеш. Непал и Филиппины проверяем под запрос' },
  { value: '20–45 дн.', label: 'планово по Узбекистану (Индия 8–13 недель, Бангладеш 8–14 недель от договора до первой смены)' },
  { value: 'ст. 23', label: 'иностранные граждане не являются военнообязанными по закону' },
  { value: 'от $500', label: 'пакет под ключ за работника со всеми документами — не комиссия и не % от зарплаты, финальный расчет после выхода' },
];

export default function TrustStatsStrip({ locale = 'uk' }: { locale?: 'uk' | 'ru' }) {
  const stats = locale === 'ru' ? STATS_RU : STATS_UK;
  return (
    <div className="relative z-10 bg-white border-b border-slate-200/80">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {stats.map((s, i) => (
          <div
            key={i}
            className="flex flex-col justify-start gap-1 rounded-2xl bg-slate-50/70 sm:bg-transparent border border-slate-200/70 sm:border-0 sm:border-l sm:first:border-l-0 sm:border-slate-200 px-4 py-3 sm:py-0.5 sm:pl-5 sm:first:pl-0"
          >
            <span className="text-2xl sm:text-[26px] font-extrabold text-emerald-700 font-mono leading-tight tracking-tight">
              {s.value}
            </span>
            <span className="text-xs sm:text-[13px] text-slate-600 leading-snug">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
