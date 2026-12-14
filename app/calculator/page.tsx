'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Calculator, ArrowRight, ShieldCheck, Info } from 'lucide-react';
import QuotaBookingModal from '@/components/QuotaBookingModal';
import { PROFESSIONS_DATA } from '@/lib/professionsData';
import {
  AGENCY_COMMISSION_FROM_USD,
  COUNTRY_FACTS,
  MINIMUM_NOTE_UK,
  WORK_PERMIT_FEES,
} from '@/lib/siteFacts';

const NOT_INCLUDED = [
  'консульський збір за візу D-04, якщо вона потрібна для обраної країни',
  'посвідка на тимчасове проживання та пов’язані платежі',
  'нотаріальні переклади й апостилі',
  'медичні огляди та страхування',
  'дорога працівника і трансфер до підприємства',
  'житло, харчування та адаптація на місці',
  'зарплата працівника і податки роботодавця',
];

export default function CalculatorPage() {
  const professions = Object.values(PROFESSIONS_DATA);
  const [workersCount, setWorkersCount] = useState(10);
  const [professionSlug, setProfessionSlug] = useState(professions[0].slug);
  const [countrySlug, setCountrySlug] = useState(COUNTRY_FACTS[0].slug);
  const [permitFeeId, setPermitFeeId] = useState<string>(WORK_PERMIT_FEES[1].id);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const profession = PROFESSIONS_DATA[professionSlug] || professions[0];
  const country = COUNTRY_FACTS.find((c) => c.slug === countrySlug) || COUNTRY_FACTS[0];
  const permit = WORK_PERMIT_FEES.find((f) => f.id === permitFeeId) || WORK_PERMIT_FEES[1];

  const commissionFromUsd = workersCount * AGENCY_COMMISSION_FROM_USD;
  const permitTotalUah = workersCount * permit.feeUah;

  const summary = useMemo(
    () =>
      `Попередній розрахунок: ${workersCount} працівників, ${profession.title}, країна: ${country.name}. ` +
      `Комісія агенції від $${commissionFromUsd.toLocaleString('uk-UA')}, державний збір за дозвіл ${permitTotalUah.toLocaleString('uk-UA')} грн (${permit.label.toLowerCase()}). ` +
      `Орієнтовний строк за країною: ${country.timing}. Інші витрати підтверджуються в кошторисі.`,
    [workersCount, profession, country, commissionFromUsd, permitTotalUah, permit]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider">
          <Calculator className="w-3.5 h-3.5 text-blue-600" />
          Попередній розрахунок
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Калькулятор попередньої вартості найму
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Тут видно лише дві відомі складові: комісію агенції від ${AGENCY_COMMISSION_FROM_USD} за працівника
          і державний збір за дозвіл на роботу. Суми у доларах і гривнях показані окремо, без курсу перерахунку.
          Решту витрат чесно перелічено нижче, їх підтверджуємо в індивідуальному кошторисі.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="workers-count" className="text-sm font-bold text-slate-900">
                Потрібна кількість працівників:
              </label>
              <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 font-black text-base font-mono">
                {workersCount} осіб
              </span>
            </div>
            <input
              id="workers-count"
              type="range"
              min={3}
              max={100}
              step={1}
              value={workersCount}
              onChange={(e) => setWorkersCount(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[11px] text-slate-500 font-mono">
              <span>3</span>
              <span>25</span>
              <span>50</span>
              <span>100</span>
            </div>
            <p className="text-xs text-slate-500">{MINIMUM_NOTE_UK}</p>
          </div>

          <div className="space-y-3">
            <label htmlFor="profession" className="text-sm font-bold text-slate-900 block">
              Професія:
            </label>
            <select
              id="profession"
              value={professionSlug}
              onChange={(e) => setProfessionSlug(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {professions.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.title}
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-500">
              Орієнтовний оклад за цією професією на сайті: <strong className="text-slate-800">{profession.salaryRange}</strong>.
              Це зарплата працівника, вона не входить у розрахунок нижче. Графік, податки та умови житла уточнюються в кошторисі.
            </p>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-900 block">Країна відбору:</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COUNTRY_FACTS.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setCountrySlug(c.slug)}
                  aria-pressed={countrySlug === c.slug}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    countrySlug === c.slug
                      ? 'bg-blue-50 border-blue-500 shadow-sm'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="font-bold text-sm text-slate-900">
                    {c.flag} {c.name}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Орієнтовний строк: <strong>{c.timing}</strong>
                  </div>
                  <div className="text-xs text-slate-600">
                    Орієнтовний оклад: <strong>{c.salaryRange} / міс</strong>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label htmlFor="permit-term" className="text-sm font-bold text-slate-900 block">
              Строк дозволу на роботу:
            </label>
            <select
              id="permit-term"
              value={permitFeeId}
              onChange={(e) => setPermitFeeId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {WORK_PERMIT_FEES.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}: {f.feeUah.toLocaleString('uk-UA')} грн за працівника
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-500">
              Державний збір залежить від строку дозволу та прожиткового мінімуму на дату подання.
              Точну суму підтверджуємо перед підписанням договору. Деталі є на сторінці{' '}
              <Link href="/documents/work-permit" className="underline font-semibold text-blue-700">
                дозволу на роботу
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-6">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block">
              Попередній розрахунок для {workersCount} працівників
            </span>
            <div className="space-y-3 text-sm">
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
                <span className="text-slate-300">
                  Комісія агенції
                  <span className="block text-xs text-slate-400">від ${AGENCY_COMMISSION_FROM_USD} за працівника, оплата після виходу на роботу</span>
                </span>
                <strong className="font-mono text-emerald-400 whitespace-nowrap">
                  від ${commissionFromUsd.toLocaleString('uk-UA')}
                </strong>
              </div>
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
                <span className="text-slate-300">
                  Державний збір за дозвіл
                  <span className="block text-xs text-slate-400">
                    {permit.feeUah.toLocaleString('uk-UA')} грн × {workersCount}, {permit.label.toLowerCase()}
                  </span>
                </span>
                <strong className="font-mono text-emerald-400 whitespace-nowrap">
                  {permitTotalUah.toLocaleString('uk-UA')} грн
                </strong>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="text-slate-300">
                  Орієнтовний строк
                  <span className="block text-xs text-slate-400">{country.name}, залежить від документів і професії</span>
                </span>
                <strong className="whitespace-nowrap">{country.timing}</strong>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <p className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <Info className="w-4 h-4" />
              Не входить у цей розрахунок
            </p>
            <ul className="text-xs text-slate-300 space-y-1 list-disc pl-5">
              {NOT_INCLUDED.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="text-xs text-slate-400">
              Ці витрати залежать від країни, маршруту, житла та графіка. Ми показуємо їх окремими рядками
              в індивідуальному кошторисі до підписання договору, без прихованих доплат.
            </p>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              Іноземні громадяни не є військовозобов’язаними за ст. 23 Закону України
              «Про мобілізаційну підготовку та мобілізацію». Гарантійний період і порядок заміни
              фіксуються в договорі.
            </span>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
          >
            <span>Отримати повний кошторис</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <QuotaBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        profession={profession.title}
        country={country.name}
        workersCount={workersCount}
        calculatorSummary={summary}
        source="calculator"
      />
    </div>
  );
}
