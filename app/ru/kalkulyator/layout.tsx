import type { Metadata } from 'next';
import React from 'react';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Калькулятор стоимости иностранного работника в Украину',
  description: 'Интерактивный калькулятор полной стоимости: пакет под ключ от $500 со всеми документами, зарплата по стране и профессии, налоги, жилье и средняя стоимость при удержании 6, 12 и 24 месяца. Узбекистан 20–45 дней, Индия 8–13 недель, тест от 3 работников.',
  keywords: ['калькулятор иностранного работника', 'сколько стоит привезти работника в украину', 'стоимость работников из узбекистана', 'зарплата работников из индии', 'пакет под ключ работник документы'],
  alternates: {
    canonical: 'https://www.recruiter-i.club/ru/kalkulyator',
    languages: { 'uk-UA': 'https://www.recruiter-i.club/calculator', 'ru-UA': 'https://www.recruiter-i.club/ru/kalkulyator', 'x-default': 'https://www.recruiter-i.club/calculator' },
  },
  openGraph: {
    title: 'Калькулятор стоимости иностранного работника | Recruiter I Club',
    description: 'Пакет под ключ со всеми документами, gross и net, ЕСВ, жилье и дорога отдельными строками. Точная смета после заявки.',
    url: 'https://www.recruiter-i.club/ru/kalkulyator', siteName: 'Recruiter I Club', locale: 'ru_UA', type: 'website',
  },
});

export default function RuCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
