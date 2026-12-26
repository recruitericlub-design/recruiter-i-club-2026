import type { Metadata } from 'next';
import React from 'react';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Скільки коштує привезти іноземного працівника в Україну: калькулятор',
  description: 'Калькулятор повної вартості іноземного працівника: пакет під ключ від $500 з усіма документами, державний збір всередині пакета, зарплата gross і net, ЄСВ, житло, дорога і середня вартість при утриманні 6, 12 і 24 місяці.',
  keywords: [
    'калькулятор найму робітників',
    'вартість робітників з азії',
    'розрахунок рекрутингу україна',
    'зарплата зварювальника з узбекистану',
    'державний збір дозвіл на роботу',
    'скільки коштує привезти іноземного працівника',
    'повна вартість працівника для роботодавця',
    'зарплата працівників з узбекистану',
    'зарплата працівників з індії'
  ],
  alternates: {
    canonical: 'https://www.recruiter-i.club/calculator',
    languages: { 'uk-UA': 'https://www.recruiter-i.club/calculator', 'ru-UA': 'https://www.recruiter-i.club/ru/kalkulyator', 'x-default': 'https://www.recruiter-i.club/calculator' },
  },
  openGraph: {
    title: 'Калькулятор попередньої вартості найму | Recruiter I Club',
    description: 'Пакет під ключ з усіма документами, gross і net, ЄСВ, житло і дорога окремими рядками. Державний збір всередині пакета. Точний кошторис після заявки.',
    url: 'https://www.recruiter-i.club/calculator',
    siteName: 'Recruiter I Club',
    locale: 'uk_UA',
    type: 'website',
    images: [
      {
        url: 'https://www.recruiter-i.club/images/logo/og_share_preview.png',
        width: 1200,
        height: 630,
        alt: 'Калькулятор рекрутингу іноземних спеціалістів',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Калькулятор вартості найму іноземного персоналу — Recruiter I Club',
    description: 'Повна вартість працівника для роботодавця з утриманням 6, 12 і 24 місяці.',
    images: ['https://www.recruiter-i.club/images/logo/og_share_preview.png'],
  },
});

export default function CalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Schema.org BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Головна",
                "item": "https://www.recruiter-i.club/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Калькулятор вартості",
                "item": "https://www.recruiter-i.club/calculator"
              }
            ]
          }),
        }}
      />
      {children}
    </>
  );
}
