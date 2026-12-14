'use client';

import React from 'react';

// Compact trust strip placed directly under the hero: key B2B proof points
// visible without scrolling. Figures come from the company's own materials
// (donor countries, delivery terms, Art. 23 protection, replacement warranty).
const STATS_UK = [
  { value: '3', label: 'активні маршрути: Узбекистан, Індія, Бангладеш. Непал і Філіппіни перевіряємо під запит' },
  { value: '4–14', label: 'тижнів планово від договору до першої зміни за активним маршрутом' },
  { value: 'ст. 23', label: 'іноземні громадяни не є військовозобов’язаними за законом' },
  { value: 'від $500', label: 'пакет під ключ за працівника з усіма документами, фінальний розрахунок після виходу на роботу' },
];

const STATS_RU = [
  { value: '3', label: 'активных маршрута: Узбекистан, Индия, Бангладеш. Непал и Филиппины проверяем под запрос' },
  { value: '4–14', label: 'недель планово от договора до первой смены по активному маршруту' },
  { value: 'ст. 23', label: 'иностранные граждане не являются военнообязанными по закону' },
  { value: 'от $500', label: 'пакет под ключ за работника со всеми документами, финальный расчет после выхода на работу' },
];

export default function TrustStatsStrip({ locale = 'uk' }: { locale?: 'uk' | 'ru' }) {
  const stats = locale === 'ru' ? STATS_RU : STATS_UK;
  return (
    <div className="relative z-10 bg-white/90 backdrop-blur border-b border-slate-200/70">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono whitespace-nowrap">
              {s.value}
            </span>
            <span className="text-xs sm:text-sm text-slate-600 leading-snug">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
