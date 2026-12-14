'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, Info, ShieldCheck } from 'lucide-react';
import QuotaBookingModal from '@/components/QuotaBookingModal';
import { PROFESSIONS_DATA } from '@/lib/professionsData';
import {
  TURNKEY_PACKAGE_FROM_USD,
  COUNTRY_FACTS,
  MINIMUM_NOTE_UK,
  SALARY_BASIS_NOTE_UK,
  WORK_PERMIT_FEES,
} from '@/lib/siteFacts';

const WHO_PAYS = [
  ['Пакет під ключ з усіма документами', 'Роботодавець', 'Від $500 за працівника. Невеликий вхід запускає замовлення, далі етапи за процесом, фінальний розрахунок після приїзду і виходу на роботу. Точний пакет після анкети'],
  ['Державний збір, віза D-04, посвідка, переклади', 'Всередині пакета', 'Уже включено в пакет під ключ, зверху не додаємо'],
  ['Дорога і трансфер', 'Фіксуємо до договору', 'Хто платить, показуємо окремим рядком'],
  ['Житло, харчування, транспорт', 'За умовами підприємства', 'Введіть свої місячні суми нижче'],
  ['Зарплата і податки', 'Роботодавець', 'Gross, net і ЄСВ рахуємо окремо'],
];

function moneyUsd(value: number) {
  return `$${Math.round(value).toLocaleString('uk-UA')}`;
}

export default function CalculatorPage() {
  const professions = Object.values(PROFESSIONS_DATA);
  const [workersCount, setWorkersCount] = useState(10);
  const [professionSlug, setProfessionSlug] = useState(professions[0].slug);
  const [countrySlug, setCountrySlug] = useState('uzbekistan');
  const [permitFeeId, setPermitFeeId] = useState<string>(WORK_PERMIT_FEES[1].id);
  const [salaryBasis, setSalaryBasis] = useState<'net' | 'gross'>('net');
  const [expectedIncomeUsd, setExpectedIncomeUsd] = useState(900);
  const [housingUsd, setHousingUsd] = useState(80);
  const [foodTransportUsd, setFoodTransportUsd] = useState(0);
  const [otherOneOffUsd, setOtherOneOffUsd] = useState(0);
  const [retentionMonths, setRetentionMonths] = useState(12);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const country = params.get('country');
    const profession = params.get('profession');
    const count = Number(params.get('workers'));
    if (country && COUNTRY_FACTS.some((item) => item.slug === country)) setCountrySlug(country);
    if (profession && PROFESSIONS_DATA[profession]) setProfessionSlug(profession);
    if (Number.isFinite(count) && count >= 3 && count <= 100) setWorkersCount(count);
  }, []);

  const profession = PROFESSIONS_DATA[professionSlug] || professions[0];
  const country = COUNTRY_FACTS.find((item) => item.slug === countrySlug) || COUNTRY_FACTS[0];
  const permit = WORK_PERMIT_FEES.find((item) => item.id === permitFeeId) || WORK_PERMIT_FEES[1];

  const grossUsd = salaryBasis === 'net' ? expectedIncomeUsd / 0.77 : expectedIncomeUsd;
  const netUsd = salaryBasis === 'net' ? expectedIncomeUsd : expectedIncomeUsd * 0.77;
  const payrollUsd = grossUsd * 1.22;
  const monthlyPerWorkerUsd = payrollUsd + housingUsd + foodTransportUsd;
  const monthlyGroupUsd = monthlyPerWorkerUsd * workersCount;
  const packageFromUsd = workersCount * TURNKEY_PACKAGE_FROM_USD;
  const otherOneOffGroupUsd = workersCount * otherOneOffUsd;
  // Turnkey package counted once. The permit state fee is inside it,
  // so it is shown for reference only and never added on top.
  const oneOffUsd = packageFromUsd + otherOneOffGroupUsd;
  const permitTotalUah = workersCount * permit.feeUah;
  const amortisedMonthlyUsd = monthlyGroupUsd + oneOffUsd / retentionMonths;

  const summary = useMemo(
    () =>
      `Попередній розрахунок: ${workersCount} працівників, ${profession.title}, країна: ${country.name} (${country.statusLabel}). ` +
      `Строк: ${country.timing}. Очікуваний дохід: ${moneyUsd(expectedIncomeUsd)} як ${salaryBasis === 'net' ? 'net сценарій' : 'gross сценарій'}, ` +
      `gross близько ${moneyUsd(grossUsd)}, net близько ${moneyUsd(netUsd)}, фонд оплати з ЄСВ близько ${moneyUsd(payrollUsd)} на працівника. ` +
      `Житло ${moneyUsd(housingUsd)}, харчування і транспорт ${moneyUsd(foodTransportUsd)} на працівника щомісяця. ` +
      `Пакет під ключ з усіма документами від ${moneyUsd(packageFromUsd)} (державний збір ${permitTotalUah.toLocaleString('uk-UA')} грн за ${permit.label.toLowerCase()} уже всередині пакета, зверху не додається), інші разові витрати введено ${moneyUsd(otherOneOffGroupUsd)}. ` +
      `Середня місячна вартість групи при утриманні ${retentionMonths} міс.: близько ${moneyUsd(amortisedMonthlyUsd)}, пакет під ключ пораховано один раз. ` +
      'Точний маршрут, gross/net, години, житло і хто платить дорогу підтверджує менеджер.',
    [workersCount, profession, country, expectedIncomeUsd, salaryBasis, grossUsd, netUsd, payrollUsd, housingUsd, foodTransportUsd, packageFromUsd, otherOneOffGroupUsd, permitTotalUah, permit, retentionMonths, amortisedMonthlyUsd]
  );

  const numberInput = (
    label: string,
    value: number,
    setter: (value: number) => void,
    help: string,
    min = 0,
    max = 10000
  ) => (
    <div className="space-y-2">
      <label className="text-sm font-bold text-slate-900 block">{label}</label>
      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(event) => setter(Math.max(min, Math.min(max, Number(event.target.value) || 0)))}
        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
      />
      <p className="text-xs text-slate-500 leading-relaxed">{help}</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-4xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider">
          <Calculator className="w-3.5 h-3.5 text-blue-600" />
          Повна вартість до договору
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">Калькулятор вартості іноземного працівника</h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Рахуйте рік закритої вакансії, а не тільки пакет під ключ. Показуємо зарплату gross і net, ЄСВ, житло, харчування, транспорт,
          пакет під ключ з усіма документами, разові витрати і середню вартість при утриманні 6, 12 або 24 місяці. Державний збір уже всередині пакета, зверху його не додаємо.
          Порівнюйте з постійним пошуком, текучкою, навчанням нових людей і простоєм. Суми в доларах і гривні не змішуємо без курсу.
        </p>
        <p className="text-xs text-slate-500 leading-relaxed">{SALARY_BASIS_NOTE_UK}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="workers-count" className="text-sm font-bold text-slate-900">Потрібна кількість працівників</label>
              <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 font-black text-base font-mono">{workersCount} осіб</span>
            </div>
            <input id="workers-count" type="range" min={3} max={100} step={1} value={workersCount} onChange={(event) => setWorkersCount(Number(event.target.value))} className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
            <div className="flex justify-between text-[11px] text-slate-500 font-mono"><span>3</span><span>25</span><span>50</span><span>100</span></div>
            <p className="text-xs text-slate-500">{MINIMUM_NOTE_UK}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="profession" className="text-sm font-bold text-slate-900 block">Професія</label>
              <select id="profession" value={professionSlug} onChange={(event) => setProfessionSlug(event.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600">
                {professions.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
              </select>
              <p className="text-xs text-slate-500">Орієнтир на сайті: <strong className="text-slate-800">{profession.salaryRange}</strong>. {profession.timelineDays}.</p>
            </div>
            <div className="space-y-2">
              <label htmlFor="permit-term" className="text-sm font-bold text-slate-900 block">Строк дозволу на роботу</label>
              <select id="permit-term" value={permitFeeId} onChange={(event) => setPermitFeeId(event.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600">
                {WORK_PERMIT_FEES.map((item) => <option key={item.id} value={item.id}>{item.label}: {item.feeUah.toLocaleString('uk-UA')} грн</option>)}
              </select>
              <p className="text-xs text-slate-500">Державний збір уже всередині пакета під ключ і зверху не додається, сума тут тільки для довідки. Точний пакет підтверджуємо перед договором. Деталі: <Link href="/documents/work-permit" className="underline font-semibold text-blue-700">дозвіл на роботу іноземцю</Link>.</p>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-900 block">Країна відбору</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COUNTRY_FACTS.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => {
                    setCountrySlug(item.slug);
                    if (item.slug === 'uzbekistan') setExpectedIncomeUsd(900);
                    if (item.slug === 'india') setExpectedIncomeUsd(600);
                  }}
                  aria-pressed={countrySlug === item.slug}
                  className={`p-4 rounded-xl border text-left transition-all ${countrySlug === item.slug ? 'bg-blue-50 border-blue-500 shadow-sm' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'}`}
                >
                  <div className="font-bold text-sm text-slate-900">{item.flag} {item.name}</div>
                  <div className="text-xs font-bold mt-1 text-emerald-700">{item.statusLabel}</div>
                  <div className="text-xs text-slate-600 mt-1">Строк: <strong>{item.timing}</strong></div>
                  <div className="text-xs text-slate-600">Очікуваний дохід: <strong>{item.salaryRange}</strong></div>
                </button>
              ))}
            </div>
            {country.status === 'check' && (
              <p className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 leading-relaxed">
                Для цієї країни не обіцяємо зарплату і строк до перевірки маршруту. Заявка збереже країну, а менеджер запропонує доступну альтернативу.
              </p>
            )}
          </div>

          <div className="space-y-4 rounded-2xl bg-slate-50 border border-slate-200 p-5">
            <h2 className="font-black text-slate-900">Зарплата і місячні витрати</h2>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setSalaryBasis('net')} className={`rounded-xl px-4 py-3 text-sm font-bold border ${salaryBasis === 'net' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-800 border-slate-300'}`}>Сума як net сценарій</button>
              <button type="button" onClick={() => setSalaryBasis('gross')} className={`rounded-xl px-4 py-3 text-sm font-bold border ${salaryBasis === 'gross' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-800 border-slate-300'}`}>Сума як gross сценарій</button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Утримання із зарплати: 18% ПДФО і 5% військового збору, на руки залишається 77% gross. ЄСВ роботодавця 22% зверху.
              Це сценарій для кошторису. Точну базу підтверджує менеджер під вакансію.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {numberInput('Очікуваний дохід, $ на місяць', expectedIncomeUsd, setExpectedIncomeUsd, 'Узбекистан від $900. Індія від $550–$600 для загальних робіт.', 0, 5000)}
              {numberInput('Житло, $ на працівника', housingUsd, setHousingUsd, 'Поставте 0, якщо житло вже є і не додає витрат.', 0, 2000)}
              {numberInput('Харчування і транспорт, $', foodTransportUsd, setFoodTransportUsd, 'Якщо підприємство їх оплачує. Якщо ні, залиште 0.', 0, 2000)}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {numberInput('Інші разові витрати, $ на працівника', otherOneOffUsd, setOtherOneOffUsd, 'Тільки те, що поза пакетом під ключ: наприклад дорога, якщо її платить роботодавець. Віза, посвідка і переклади вже всередині пакета.', 0, 10000)}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 block">Утримання для середньої вартості</label>
              <div className="grid grid-cols-3 gap-2">
                {[6, 12, 24].map((months) => (
                  <button key={months} type="button" onClick={() => setRetentionMonths(months)} className={`rounded-xl px-3 py-3 text-sm font-bold border ${retentionMonths === months ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-800 border-slate-300'}`}>{months} міс.</button>
                ))}
              </div>
              <p className="text-xs text-slate-500">Разові витрати ділимо на строк утримання, щоб бачити реальну місячну ціну.</p>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5 bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block">Попередній розрахунок для {workersCount} працівників</span>
            <h2 className="text-2xl font-black mt-2">{country.name}. {profession.title}</h2>
            <p className="text-xs text-slate-400 mt-2">{country.statusLabel}. Строк: {country.timing}.</p>
          </div>

          <div className="space-y-3 text-sm">
            {[
              ['Зарплата net сценарій', moneyUsd(netUsd), 'на працівника щомісяця'],
              ['Зарплата gross', moneyUsd(grossUsd), 'нарахована сума до утримань'],
              ['Фонд оплати з ЄСВ 22%', moneyUsd(payrollUsd), 'на працівника щомісяця'],
              ['Житло, харчування, транспорт', moneyUsd(housingUsd + foodTransportUsd), 'введені вами суми'],
              ['Місячна вартість працівника', moneyUsd(monthlyPerWorkerUsd), 'без разових витрат'],
              ['Місячна вартість групи', moneyUsd(monthlyGroupUsd), 'без разових витрат'],
              ['Пакет під ключ з усіма документами', `від ${moneyUsd(packageFromUsd)}`, 'етапами, фінальний розрахунок після приїзду і виходу на роботу'],
              ['Інші разові витрати', moneyUsd(otherOneOffGroupUsd), 'введена вами сума'],
              ['Державний збір (довідково)', `${permitTotalUah.toLocaleString('uk-UA')} грн`, `${permit.label}, уже всередині пакета, зверху не додається`],
              [`Середня вартість групи при ${retentionMonths} міс.`, `близько ${moneyUsd(amortisedMonthlyUsd)}`, 'пакет під ключ пораховано один раз, без подвійного рахунку збору'],
            ].map(([label, value, note]) => (
              <div key={label} className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
                <span className="text-slate-300">{label}<span className="block text-xs text-slate-500">{note}</span></span>
                <strong className="font-mono text-emerald-300 text-right">{value}</strong>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <p className="flex items-center gap-2 text-xs font-bold text-amber-300"><Info className="w-4 h-4" /> Хто за що платить</p>
            <div className="space-y-2">
              {WHO_PAYS.map(([item, payer, note]) => (
                <div key={item} className="grid grid-cols-[1fr_auto] gap-3 text-xs">
                  <span className="text-slate-300">{item}<span className="block text-slate-500">{note}</span></span>
                  <strong className="text-slate-100 text-right">{payer}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>Іноземні громадяни не є військовозобов’язаними за ст. 23 закону. Гарантійний період, заміна і повторні витрати фіксуються в договорі до підписання.</span>
          </div>

          <button onClick={() => setIsModalOpen(true)} className="w-full py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg transition flex items-center justify-center gap-2 cursor-pointer">
            <span>Отримати точний кошторис</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="text-[11px] text-slate-500 leading-relaxed">Після заявки менеджер підтвердить поточний маршрут, gross і net, години, житло, дорогу і точний склад витрат.</p>
        </aside>
      </div>

      <QuotaBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        profession={profession.title}
        country={country.name}
        workersCount={workersCount}
        calculatorSummary={summary}
        source="calculator_full_cost"
      />
    </div>
  );
}
