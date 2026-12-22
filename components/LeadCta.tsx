'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, MessageSquare } from 'lucide-react';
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
      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center justify-center min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 shadow-md transition cursor-pointer"
        >
          {isRu ? 'Оставить заявку' : 'Залишити заявку'}
        </button>
        {!hideCalculator && <Link
          href={isRu ? '/ru/stoimost' : '/calculator'}
          className={dark ? 'inline-flex items-center justify-center min-h-[44px] rounded-xl bg-white/10 border border-white/25 text-white font-bold text-sm px-5 py-3 hover:bg-white/20 transition' : 'inline-flex items-center justify-center min-h-[44px] rounded-xl bg-white border border-slate-300 text-slate-900 font-bold text-sm px-5 py-3 hover:border-emerald-600 hover:text-emerald-800 transition'}
        >
          {isRu ? 'Рассчитать стоимость' : 'Розрахувати вартість'}
        </Link>}
        <a
          href={CONTACTS.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className={dark ? 'inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/25 font-bold text-sm px-5 py-3 transition' : 'inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl bg-white border border-emerald-600 text-emerald-800 hover:bg-emerald-50 font-bold text-sm px-5 py-3 transition'}
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
        <a href={CONTACTS.phoneHref} className={dark ? 'inline-flex items-center justify-center gap-1.5 min-h-[44px] font-bold text-sm px-2 py-2.5 text-white hover:text-emerald-300 transition' : 'inline-flex items-center justify-center gap-1.5 min-h-[44px] font-bold text-sm px-2 py-2.5 text-slate-900 hover:text-emerald-700 transition'}>
          <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{CONTACTS.phoneDisplay}</span>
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
