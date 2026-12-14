import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Калькулятор попередньої вартості найму іноземних працівників',
  description: 'Попередній розрахунок: комісія агенції від $500 за працівника і державний збір за дозвіл на роботу окремими сумами, плюс перелік витрат для індивідуального кошторису.',
  keywords: [
    'калькулятор найму робітників',
    'вартість робітників з азії',
    'розрахунок рекрутингу україна',
    'зарплата зварювальника з узбекистану',
    'державний збір дозвіл на роботу'
  ],
  alternates: {
    canonical: 'https://www.recruiter-i.club/calculator',
  },
  openGraph: {
    title: 'Калькулятор попередньої вартості найму | Recruiter I Club',
    description: 'Комісія агенції та державний збір окремими сумами, строки за країною і чесний перелік витрат, які підтверджуються в кошторисі.',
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
    description: 'Попередня оцінка комісії та державного збору, строки за країною відбору.',
    images: ['https://www.recruiter-i.club/images/logo/og_share_preview.png'],
  },
};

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
