'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import QuotaBookingModal from './QuotaBookingModal';
import { CONTACTS } from '@/lib/siteFacts';

interface LeadCtaProps {
  profession?: string;
  country?: string;
  workersCount?: number | string;
  calculatorSummary?: string;
  source: string;
  title?: string;
  text?: string;
  dark?: boolean;
  locale?: 'uk' | 'ru';
  hideCalculator?: boolean;
}

export default function LeadCta({
  profession,
  country,
  workersCount,
  calculatorSummary,
  source,
  title = 'Отримати точний кошторис',
  text = 'Залиште заявку. Менеджер підтвердить поточний маршрут, зарплату, строки, склад витрат і наступні кроки під ваше підприємство.',
  dark = false,
  locale = 'uk',
  hideCalculator = false,
}: LeadCtaProps) {
  const isRu = locale === 'ru';
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={dark ? 'rounded-3xl bg-slate-900 p-6 sm:p-8 text-white shadow-xl' : 'rounded-3xl bg-emerald-50 border border-emerald-200 p-6 sm:p-8 text-slate-900'}>
      <h2 className="text-xl sm:text-2xl font-black mb-2">{title}</h2>
      <p className={dark ? 'text-sm text-slate-300 leading-relaxed mb-5' : 'text-sm text-slate-700 leading-relaxed mb-5'}>{text}</p>
      <div className="flex flex-col sm:flex-row flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center justify-center rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 shadow-md transition cursor-pointer"
        >
          {isRu ? 'Оставить заявку' : 'Залишити заявку'}
        </button>
        {!hideCalculator && <Link
          href={isRu ? '/ru/stoimost' : '/calculator'}
          className={dark ? 'inline-flex items-center justify-center rounded-full bg-white text-slate-900 font-bold text-sm px-6 py-3.5 hover:bg-slate-100 transition' : 'inline-flex items-center justify-center rounded-full bg-white border border-slate-300 text-slate-900 font-bold text-sm px-6 py-3.5 hover:bg-slate-50 transition'}
        >
          {isRu ? 'Рассчитать стоимость' : 'Розрахувати вартість'}
        </Link>}
        <a href={CONTACTS.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#128c4a] hover:bg-[#0f7a3f] text-white font-bold text-sm px-6 py-3.5 transition">
          WhatsApp
        </a>
        <a href={CONTACTS.phoneHref} className={dark ? 'inline-flex items-center justify-center font-bold text-sm px-2 py-3.5 text-white hover:text-emerald-300' : 'inline-flex items-center justify-center font-bold text-sm px-2 py-3.5 text-slate-900 hover:text-emerald-700'}>
          {CONTACTS.phoneDisplay}
        </a>
      </div>
      <QuotaBookingModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        profession={profession}
        country={country}
        workersCount={workersCount}
        calculatorSummary={calculatorSummary}
        source={source}
      />
    </div>
  );
}
