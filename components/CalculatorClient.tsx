'use client';
import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, Info, ShieldCheck } from 'lucide-react';
import QuotaBookingModal from '@/components/QuotaBookingModal';
import CountryFlag, { countryCodeFromSlug } from '@/components/CountryFlag';
import { PROFESSIONS_DATA } from '@/lib/professionsData';
import { TURNKEY_PACKAGE_FROM_USD, COUNTRY_FACTS, WORK_PERMIT_FEES } from '@/lib/siteFacts';

// Expected income orientir by country + profession. General-work figures
// (India $550-600, Uzbekistan from $900) must not be pasted onto skilled
// trades: a welder is not a general labourer.
const SALARY_DEFAULTS: Record<string, Record<string, number>> = {
  uzbekistan: { 'zvaryuvalnyky-mig-mag': 1000, 'armaturnyky-monolitnyky': 900, 'vodiiv-navantazhuvacha': 900, 'operatory-verstativ-chpk': 1000, 'skladski-robitnyky-fasuvalnyky': 900, 'robitnyky-v-teplytsi-ahro': 900 },
  india: { 'zvaryuvalnyky-mig-mag': 900, 'armaturnyky-monolitnyky': 750, 'vodiiv-navantazhuvacha': 750, 'operatory-verstativ-chpk': 900, 'skladski-robitnyky-fasuvalnyky': 600, 'robitnyky-v-teplytsi-ahro': 600 },
  bangladesh: { 'zvaryuvalnyky-mig-mag': 850, 'armaturnyky-monolitnyky': 700, 'vodiiv-navantazhuvacha': 700, 'operatory-verstativ-chpk': 850, 'skladski-robitnyky-fasuvalnyky': 600, 'robitnyky-v-teplytsi-ahro': 600 },
};
function salaryDefault(country: string, profession: string) {
  return SALARY_DEFAULTS[country]?.[profession] ?? (country === 'uzbekistan' ? 900 : 600);
}
function money(value: number) { return `$${Math.round(value).toLocaleString('uk-UA')}`; }

export default function CalculatorClient({ locale = 'uk' }: { locale?: 'uk' | 'ru' }) {
  const isRu = locale === 'ru';
  const professions = Object.values(PROFESSIONS_DATA);
  const [workersCount, setWorkersCount] = useState(3);
  const [professionSlug, setProfessionSlug] = useState(professions[0].slug);
  const [countrySlug, setCountrySlug] = useState('uzbekistan');
  const [permitFeeId, setPermitFeeId] = useState<string>(WORK_PERMIT_FEES[1].id);
  const [salaryBasis, setSalaryBasis] = useState<'net' | 'gross'>('net');
  const [expectedIncomeUsd, setExpectedIncomeUsd] = useState(() => salaryDefault('uzbekistan', professions[0].slug));
  const [housingUsd, setHousingUsd] = useState<number | null>(80);
  const [foodTransportUsd, setFoodTransportUsd] = useState<number | null>(null);
  const [otherOneOffUsd, setOtherOneOffUsd] = useState<number | null>(null);
  const [retentionMonths, setRetentionMonths] = useState(12);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const country = params.get('country'); const profession = params.get('profession');
    const count = Number(params.get('workers'));
    const c = country && COUNTRY_FACTS.some((i) => i.slug === country) ? country : 'uzbekistan';
    const p = profession && PROFESSIONS_DATA[profession] ? profession : professions[0].slug;
    setCountrySlug(c); setProfessionSlug(p); setExpectedIncomeUsd(salaryDefault(c, p));
    if (Number.isFinite(count) && count >= 3 && count <= 100) setWorkersCount(count);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const profession = PROFESSIONS_DATA[professionSlug] || professions[0];
  const country = COUNTRY_FACTS.find((i) => i.slug === countrySlug) || COUNTRY_FACTS[0];
  const permit = WORK_PERMIT_FEES.find((i) => i.id === permitFeeId) || WORK_PERMIT_FEES[1];
  const isCheckRoute = country.status === 'check';

  const grossUsd = salaryBasis === 'net' ? expectedIncomeUsd / 0.77 : expectedIncomeUsd;
  const netUsd = salaryBasis === 'net' ? expectedIncomeUsd : expectedIncomeUsd * 0.77;
  const payrollUsd = grossUsd * 1.22;
  const knownMonthlyExtras = (housingUsd ?? 0) + (foodTransportUsd ?? 0);
  const monthlyPerWorkerUsd = payrollUsd + knownMonthlyExtras;
  const monthlyGroupUsd = monthlyPerWorkerUsd * workersCount;
  const packageFromUsd = workersCount * TURNKEY_PACKAGE_FROM_USD;
  const otherOneOffGroupUsd = workersCount * (otherOneOffUsd ?? 0);
  // Turnkey package counted once; permit fee, visa, residence and translations
  // are inside it and never added on top.
  const oneOffUsd = packageFromUsd + otherOneOffGroupUsd;
  const permitTotalUah = workersCount * permit.feeUah;
  const amortisedMonthlyUsd = monthlyGroupUsd + oneOffUsd / retentionMonths;
  const unknownLabels = [
    housingUsd === null ? (isRu ? 'жилье' : 'житло') : '',
    foodTransportUsd === null ? (isRu ? 'питание и транспорт' : 'харчування і транспорт') : '',
    otherOneOffUsd === null ? (isRu ? 'другие разовые расходы, например дорога' : 'інші разові витрати, наприклад дорога') : '',
  ].filter(Boolean);

  const summary = useMemo(() => {
    if (isCheckRoute) {
      return isRu
        ? `Запрос проверки маршрута: ${workersCount} работников, ${(isRu ? profession.titleRu : profession.title)}, страна интереса: ${(isRu ? country.nameRu : country.name)}. Автоматическую смету по этой стране не считаем: маршрут не является активным, менеджер проверит его и предложит проверенную альтернативу со сроком и сметой.`
        : `Запит перевірки маршруту: ${workersCount} працівників, ${(isRu ? profession.titleRu : profession.title)}, країна інтересу: ${(isRu ? country.nameRu : country.name)}. Автоматичний кошторис по цій країні не рахуємо: маршрут не є активним, менеджер перевірить його і запропонує перевірену альтернативу зі строком і кошторисом.`;
    }
    const unknown = unknownLabels.length
      ? (isRu ? ` Не указано и не посчитано как ноль: ${unknownLabels.join(', ')}. Уточним на консультации.` : ` Не вказано і не пораховано як нуль: ${unknownLabels.join(', ')}. Уточнимо на консультації.`)
      : '';
    return isRu
      ? `Предварительный расчет: ${workersCount} работников, ${(isRu ? profession.titleRu : profession.title)}, страна: ${(isRu ? country.nameRu : country.name)}. Срок: ${(isRu ? country.timingRu : country.timing)}. Ожидаемый доход ${money(expectedIncomeUsd)} (${salaryBasis}), gross около ${money(grossUsd)}, net около ${money(netUsd)}, фонд оплаты с ЕСВ около ${money(payrollUsd)} на работника. Пакет под ключ со всеми документами от ${money(packageFromUsd)} (госсбор ${permitTotalUah.toLocaleString('uk-UA')} грн уже внутри пакета, сверху не добавляется). Средняя месячная стоимость группы при удержании ${retentionMonths} мес.: около ${money(amortisedMonthlyUsd)} по известным расходам.${unknown} Точный маршрут, gross/net, часы, жилье и кто платит дорогу подтверждает менеджер.`
      : `Попередній розрахунок: ${workersCount} працівників, ${(isRu ? profession.titleRu : profession.title)}, країна: ${(isRu ? country.nameRu : country.name)}. Строк: ${(isRu ? country.timingRu : country.timing)}. Очікуваний дохід ${money(expectedIncomeUsd)} (${salaryBasis}), gross близько ${money(grossUsd)}, net близько ${money(netUsd)}, фонд оплати з ЄСВ близько ${money(payrollUsd)} на працівника. Пакет під ключ з усіма документами від ${money(packageFromUsd)} (держзбір ${permitTotalUah.toLocaleString('uk-UA')} грн уже всередині пакета, зверху не додається). Середня місячна вартість групи при утриманні ${retentionMonths} міс.: близько ${money(amortisedMonthlyUsd)} за відомими витратами.${unknown} Точний маршрут, gross/net, години, житло і хто платить дорогу підтверджує менеджер.`;
  }, [isCheckRoute, isRu, workersCount, profession, country, expectedIncomeUsd, salaryBasis, grossUsd, netUsd, payrollUsd, packageFromUsd, permitTotalUah, retentionMonths, amortisedMonthlyUsd, unknownLabels]);

  const pickCountry = (slug: string) => { setCountrySlug(slug); setExpectedIncomeUsd(salaryDefault(slug, professionSlug)); };
  const pickProfession = (slug: string) => { setProfessionSlug(slug); setExpectedIncomeUsd(salaryDefault(countrySlug, slug)); };

  const nullableInput = (label: string, value: number | null, setter: (v: number | null) => void, help: string) => (
    <div className="space-y-2">
      <label className="text-sm font-bold text-slate-900 block">{label}</label>
      <input type="number" min={0} max={10000} value={value ?? ''} placeholder={isRu ? 'Не знаю' : 'Не знаю'}
        onChange={(e) => setter(e.target.value === '' ? null : Math.max(0, Math.min(10000, Number(e.target.value) || 0)))}
        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600" />
      <p className="text-xs text-slate-500 leading-relaxed">{help}</p>
    </div>
  );

  const isIndiaSkilledDefault = countrySlug === 'india' && salaryDefault(countrySlug, professionSlug) > 600;
  const rows: [string, string, string][] = [
    [isRu ? 'Зарплата net' : 'Зарплата net', money(netUsd), isRu ? 'на работника ежемесячно' : 'на працівника щомісяця'],
    [isRu ? 'Зарплата gross' : 'Зарплата gross', money(grossUsd), isRu ? 'начисленная сумма до удержаний' : 'нарахована сума до утримань'],
    [isRu ? 'Фонд оплаты с ЕСВ 22%' : 'Фонд оплати з ЄСВ 22%', money(payrollUsd), isRu ? 'на работника ежемесячно' : 'на працівника щомісяця'],
    [isRu ? 'Жилье, питание, транспорт' : 'Житло, харчування, транспорт', money(knownMonthlyExtras), unknownLabels.length ? (isRu ? 'только указанные вами суммы, неизвестное не ноль' : 'тільки вказані вами суми, невідоме не нуль') : (isRu ? 'указанные вами суммы' : 'вказані вами суми')],
    [isRu ? 'Месячная стоимость работника' : 'Місячна вартість працівника', money(monthlyPerWorkerUsd), isRu ? 'по известным расходам, без разовых' : 'за відомими витратами, без разових'],
    [isRu ? 'Месячная стоимость группы' : 'Місячна вартість групи', money(monthlyGroupUsd), isRu ? 'по известным расходам' : 'за відомими витратами'],
    [
      isRu ? `Пакет под ключ за группу (${workersCount} чел.)` : `Пакет під ключ за групу (${workersCount} ос.)`,
      `${isRu ? 'от' : 'від'} ${money(packageFromUsd)}`,
      isRu
        ? `от $500/чел. — не комиссия и не % от зарплаты; госсбор (${permitTotalUah.toLocaleString('uk-UA')} грн), виза D-04, ВНЖ и переводы уже внутри пакета и сверху не добавляются; финальный расчет после выхода на работу`
        : `від $500/ос. — не комісія і не % від зарплати; держзбір (${permitTotalUah.toLocaleString('uk-UA')} грн), віза D-04, ВНЖ і переклади вже всередині пакета і зверху не додаються; фінальний розрахунок після виходу на роботу`,
    ],
    [isRu ? `Средняя стоимость группы при ${retentionMonths} мес.` : `Середня вартість групи при ${retentionMonths} міс.`, `${isRu ? 'около' : 'близько'} ${money(amortisedMonthlyUsd)}`, isRu ? 'пакет под ключ посчитан один раз (с документами и госсбором внутри), по известным расходам' : 'пакет під ключ пораховано один раз (з документами і держзбором всередині), за відомими витратами'],
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-4xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          <Calculator className="w-3.5 h-3.5 text-emerald-700" />{isRu ? 'Полная стоимость до договора' : 'Повна вартість до договору'}
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">{isRu ? 'Калькулятор стоимости иностранного работника' : 'Калькулятор вартості іноземного працівника'}</h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {isRu
            ? 'Считайте год закрытой вакансии, а не только пакет под ключ от $500 со всеми документами. Тестовый заказ от 3 работников. Зарплата подставляется по стране и профессии: сварщик не считается по цифре общих работ. Неизвестный расход не превращается в ноль, оставьте поле пустым, и мы уточним его на консультации. Структура стоимости отдельно: '
            : 'Рахуйте рік закритої вакансії, а не тільки пакет під ключ від $500 з усіма документами. Тестове замовлення від 3 працівників. Зарплата підставляється за країною і професією: зварювальник не рахується за цифрою загальних робіт. Невідома витрата не перетворюється на нуль, залиште поле порожнім, і ми уточнимо її на консультації.'}
          {isRu && <Link href="/ru/stoimost" className="underline font-semibold text-emerald-700 hover:text-emerald-800">сколько стоит привезти работника</Link>}
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-start">
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="workers-count" className="text-sm font-bold text-slate-900">{isRu ? 'Нужное количество работников' : 'Потрібна кількість працівників'}</label>
              <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-black text-base font-mono">{workersCount}</span>
            </div>
            <input id="workers-count" type="range" min={3} max={100} step={1} value={workersCount} onChange={(e) => setWorkersCount(Number(e.target.value))} className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600" />
            <p className="text-xs text-slate-500">{isRu ? 'Тестовый заказ от 3 работников, первые заказы обычно 3–8 человек.' : 'Тестове замовлення від 3 працівників, перші замовлення зазвичай 3–8 людей.'}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="profession" className="text-sm font-bold text-slate-900 block">{isRu ? 'Профессия' : 'Професія'}</label>
              <select id="profession" value={professionSlug} onChange={(e) => pickProfession(e.target.value)} className="w-full min-w-0 px-3 pr-9 py-3 rounded-xl border border-slate-300 text-[13px] font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600">
                {professions.map((i) => <option key={i.slug} value={i.slug}>{isRu ? i.titleRu : i.title}</option>)}
              </select>
              <p className="text-xs text-slate-500">{isRu ? 'Ориентир на сайте' : 'Орієнтир на сайті'}: <strong className="text-slate-800">{isRu ? profession.salaryRangeRu : profession.salaryRange}</strong>. {isRu ? profession.timelineRu : profession.timelineDays}.</p>
            </div>
            <div className="space-y-2">
              <label htmlFor="permit-term" className="text-sm font-bold text-slate-900 block">{isRu ? 'Срок разрешения (госсбор внутри пакета)' : 'Строк дозволу (держзбір всередині пакета)'}</label>
              <select id="permit-term" value={permitFeeId} onChange={(e) => setPermitFeeId(e.target.value)} className="w-full min-w-0 px-2 pr-7 py-3 rounded-xl border border-slate-300 text-[12px] sm:text-[13px] font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600">
                {WORK_PERMIT_FEES.map((i) => <option key={i.id} value={i.id}>{i.id === 'up-to-6-months' ? (isRu ? 'До 6 мес. (включено в пакет)' : 'До 6 міс. (включено в пакет)') : i.id === '6-to-12-months' ? (isRu ? '6–12 мес. (включено в пакет)' : '6–12 міс. (включено в пакет)') : (isRu ? '1–2 года (включено в пакет)' : '1–2 роки (включено в пакет)')}</option>)}
              </select>
              <p className="text-xs text-slate-500">{isRu ? `Госсбор за выбранный срок (${permit.feeUah.toLocaleString('uk-UA')} грн/чел.) уже включен в пакет под ключ от $500 и сверху отдельно не добавляется.` : `Держзбір за обраний строк (${permit.feeUah.toLocaleString('uk-UA')} грн/ос.) уже включено в пакет під ключ від $500 і зверху окремо не додається.`}</p>
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-900 block">{isRu ? 'Страна отбора' : 'Країна відбору'}</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COUNTRY_FACTS.map((i) => (
                <button key={i.slug} type="button" onClick={() => pickCountry(i.slug)} aria-pressed={countrySlug === i.slug}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${countrySlug === i.slug ? 'bg-emerald-50/80 border-emerald-600 ring-1 ring-emerald-600/25 shadow-sm' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'}`}>
                  <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                    <CountryFlag code={countryCodeFromSlug(i.slug)} className="w-5 h-3.5" />
                    <span>{isRu ? i.nameRu : i.name}</span>
                  </div>
                  <div className="text-xs font-bold mt-1.5 text-emerald-700">{isRu ? i.statusLabelRu : i.statusLabel}</div>
                  <div className="text-xs text-slate-600 mt-1">{isRu ? 'Срок' : 'Строк'}: <strong>{isRu ? i.timingRu : i.timing}</strong></div>
                  <div className="text-xs text-slate-600">{isRu ? 'Ожидаемый доход' : 'Очікуваний дохід'}: <strong>{isRu ? i.salaryRangeRu : i.salaryRange}</strong></div>
                </button>
              ))}
            </div>
            {isCheckRoute && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 leading-relaxed space-y-3">
                <p>{isRu ? 'По этой стране автоматическую смету не считаем и зарплату со сроком не обещаем: это не активный маршрут. Оставьте заявку, менеджер проверит маршрут и предложит проверенную альтернативу. Или посчитайте сразу по активному маршруту:' : 'По цій країні автоматичний кошторис не рахуємо і зарплату зі строком не обіцяємо: це не активний маршрут. Залиште заявку, менеджер перевірить маршрут і запропонує перевірену альтернативу. Або порахуйте одразу за активним маршрутом:'}</p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => pickCountry('uzbekistan')} className="min-h-[40px] px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer transition">{isRu ? 'Посчитать по Узбекистану, 20–45 дней' : 'Порахувати по Узбекистану, 20–45 днів'}</button>
                  <button type="button" onClick={() => pickCountry('india')} className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold cursor-pointer transition">{isRu ? 'Посчитать по Индии, 8–13 недель' : 'Порахувати по Індії, 8–13 тижнів'}</button>
                </div>
              </div>
            )}
          </div>
          {!isCheckRoute && (
            <>
              <div className="space-y-4 rounded-2xl bg-slate-50 border border-slate-200 p-5">
                <h2 className="font-black text-slate-900">{isRu ? 'Зарплата и месячные расходы' : 'Зарплата і місячні витрати'}</h2>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setSalaryBasis('net')} className={`min-h-[44px] rounded-xl px-4 py-2.5 text-sm font-bold border cursor-pointer transition ${salaryBasis === 'net' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-800 border-slate-300 hover:border-emerald-600'}`}>{isRu ? 'Сумма как net' : 'Сума як net'}</button>
                  <button type="button" onClick={() => setSalaryBasis('gross')} className={`min-h-[44px] rounded-xl px-4 py-2.5 text-sm font-bold border cursor-pointer transition ${salaryBasis === 'gross' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-800 border-slate-300 hover:border-emerald-600'}`}>{isRu ? 'Сумма как gross' : 'Сума як gross'}</button>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{isRu ? 'Удержания из зарплаты 18% НДФЛ и 5% военного сбора, на руки 77% gross. ЕСВ работодателя 22% сверху. Подстановка зарплаты по стране и профессии, цифру можно менять.' : 'Утримання із зарплати 18% ПДФО і 5% військового збору, на руки 77% gross. ЄСВ роботодавця 22% зверху. Підстановка зарплати за країною і професією, цифру можна змінювати.'}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-900 block">{isRu ? 'Ожидаемый доход, $ в месяц' : 'Очікуваний дохід, $ на місяць'}</label>
                    <input type="number" min={0} max={5000} value={expectedIncomeUsd} onChange={(e) => setExpectedIncomeUsd(Math.max(0, Math.min(5000, Number(e.target.value) || 0)))} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600" />
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {isIndiaSkilledDefault
                        ? (isRu
                          ? `Подставлено ${money(salaryDefault(countrySlug, professionSlug))} для выбранной квалифицированной профессии («${profession.titleRu}»). Ориентир $550–$600 по Индии относится к общим и линейным работам (склад, упаковка, теплицы).`
                          : `Підставлено ${money(salaryDefault(countrySlug, professionSlug))} для обраної кваліфікованої професії («${profession.title}»). Орієнтир $550–$600 по Індії стосується загальних і лінійних робіт (склад, пакування, теплиці).`)
                        : (isRu
                          ? 'Узбекистан от $900, Индия от $550–$600 для общих работ (квалифицированные профессии, такие как сварщики и операторы ЧПУ, выше).'
                          : 'Узбекистан від $900, Індія від $550–$600 для загальних робіт (кваліфіковані професії, як-от зварювальники та оператори ЧПК, вищі).')}
                    </p>
                  </div>
                  {nullableInput(isRu ? 'Жилье, $ на работника' : 'Житло, $ на працівника', housingUsd, setHousingUsd, isRu ? 'Пусто значит неизвестно, не ноль. Ноль ставьте, только если жилье не добавляет расходов.' : 'Порожньо означає невідомо, не нуль. Нуль ставте, тільки якщо житло не додає витрат.')}
                  {nullableInput(isRu ? 'Питание и транспорт, $' : 'Харчування і транспорт, $', foodTransportUsd, setFoodTransportUsd, isRu ? 'Пусто значит неизвестно, уточним на консультации.' : 'Порожньо означає невідомо, уточнимо на консультації.')}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {nullableInput(isRu ? 'Другие разовые расходы, $ на работника' : 'Інші разові витрати, $ на працівника', otherOneOffUsd, setOtherOneOffUsd, isRu ? 'Только вне пакета под ключ, например дорога, если платит работодатель. Виза, вид на жительство и переводы уже внутри пакета. Пусто значит неизвестно.' : 'Тільки поза пакетом під ключ, наприклад дорога, якщо платить роботодавець. Віза, посвідка і переклади вже всередині пакета. Порожньо означає невідомо.')}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-900 block">{isRu ? 'Удержание для средней стоимости' : 'Утримання для середньої вартості'}</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[6, 12, 24].map((m) => <button key={m} type="button" onClick={() => setRetentionMonths(m)} className={`min-h-[44px] rounded-xl px-3 py-2.5 text-sm font-bold border cursor-pointer transition ${retentionMonths === m ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-800 border-slate-300 hover:border-slate-500'}`}>{m} {isRu ? 'мес.' : 'міс.'}</button>)}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-slate-900 rounded-3xl p-5 sm:p-7 text-white shadow-xl flex flex-col lg:max-h-[calc(100vh-7rem)] border border-slate-800">
          <div className="shrink-0">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block">{isCheckRoute ? (isRu ? 'Проверка маршрута без автоматической сметы' : 'Перевірка маршруту без автоматичного кошторису') : (isRu ? `Предварительный расчет для ${workersCount} работников` : `Попередній розрахунок для ${workersCount} працівників`)}</span>
            <h2 className="text-xl sm:text-2xl font-black mt-1.5 leading-snug">{(isRu ? country.nameRu : country.name)}. {(isRu ? profession.titleRu : profession.title)}</h2>
            <p className="text-xs text-slate-400 mt-1.5">{isRu ? country.statusLabelRu : country.statusLabel}. {isRu ? 'Срок' : 'Строк'}: {(isRu ? country.timingRu : country.timing)}.</p>
            {!isCheckRoute && (
              <div className="mt-4 p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                      {isRu ? `Пакет под ключ (за ${workersCount} чел.)` : `Пакет під ключ (за ${workersCount} ос.)`}
                    </span>
                    <strong className="font-mono text-lg text-emerald-300 block">{isRu ? 'от' : 'від'} {money(packageFromUsd)}</strong>
                    <span className="block text-[10px] text-slate-400">{isRu ? 'от $500/чел., не комиссия' : 'від $500/ос., не комісія'}</span>
                  </div>
                  <div className="border-l border-white/10 pl-3">
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold">{isRu ? `Среднее / мес. (${retentionMonths}м)` : `Середнє / міс. (${retentionMonths}м)`}</span>
                    <strong className="font-mono text-lg text-amber-300 block">{money(amortisedMonthlyUsd)}</strong>
                    <span className="block text-[10px] text-slate-400">{isRu ? 'за всю группу' : 'за всю групу'}</span>
                  </div>
                </div>
                <p className="text-[11px] text-emerald-200/90 leading-snug pt-2 border-t border-white/10">
                  {isRu
                    ? `Госсбор (${permitTotalUah.toLocaleString('uk-UA')} грн), виза D-04, ВНЖ и переводы уже включены в пакет под ключ — сверху не добавляются.`
                    : `Держзбір (${permitTotalUah.toLocaleString('uk-UA')} грн), віза D-04, ВНЖ і переклади вже включено в пакет під ключ — зверху не додаються.`}
                </p>
              </div>
            )}
          </div>
          {isCheckRoute ? (
            <p className="text-sm text-slate-200 leading-relaxed my-5">{isRu ? 'Цифровую смету по этой стране не показываем, чтобы не продавать непроверенный маршрут как готовый. Заявка сохранит ваш интерес, менеджер проверит легальный выезд именно на работу в Украину и предложит ближайшую проверенную альтернативу со сроком и сметой.' : 'Цифровий кошторис по цій країні не показуємо, щоб не продавати неперевірений маршрут як готовий. Заявка збереже ваш інтерес, менеджер перевірить легальний виїзд саме на роботу в Україну і запропонує найближчу перевірену альтернативу зі строком і кошторисом.'}</p>
          ) : (
            <div className="space-y-2.5 text-sm my-4 flex-1 lg:overflow-y-auto lg:pr-1">
              {rows.map(([label, value, note]) => (
                <div key={label} className="flex items-start justify-between gap-4 pb-2.5 border-b border-white/10">
                  <span className="text-slate-300 text-[13px]">{label}<span className="block text-[11px] text-slate-500">{note}</span></span>
                  <strong className="font-mono text-emerald-300 text-right shrink-0">{value}</strong>
                </div>
              ))}
              {unknownLabels.length > 0 && <p className="flex items-start gap-2 text-xs text-amber-300 leading-relaxed pt-1"><Info className="w-4 h-4 shrink-0" />{isRu ? `Не указано и не посчитано как ноль: ${unknownLabels.join(', ')}. Итог выше только по известным расходам.` : `Не вказано і не пораховано як нуль: ${unknownLabels.join(', ')}. Підсумок вище тільки за відомими витратами.`}</p>}
            </div>
          )}
          <div className="shrink-0 pt-3 border-t border-white/10 space-y-3">
            <div className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{isRu ? 'Бесплатная замена, если работник не соответствует согласованным профессиональным требованиям, условия на консультации и в договоре.' : 'Безкоштовна заміна, якщо працівник не відповідає узгодженим професійним вимогам, умови на консультації і в договорі.'}</span>
            </div>
            <button onClick={() => setIsModalOpen(true)} className="w-full min-h-[48px] py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg transition flex items-center justify-center gap-2 cursor-pointer">
              <span>{isCheckRoute ? (isRu ? 'Запросить проверку и альтернативу' : 'Запросити перевірку і альтернативу') : (isRu ? 'Получить точную смету' : 'Отримати точний кошторис')}</span><ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </aside>
      </div>
      <QuotaBookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} profession={(isRu ? profession.titleRu : profession.title)} country={(isRu ? country.nameRu : country.name)} workersCount={workersCount} calculatorSummary={summary} source={isRu ? 'calculator_ru' : 'calculator_full_cost'} />
    </div>
  );
}
