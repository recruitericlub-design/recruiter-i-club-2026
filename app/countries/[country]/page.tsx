import React from 'react';
import { hreflangAlternates } from '@/lib/languagePairs';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, CheckCircle2, FileText, Plane, ShieldCheck } from 'lucide-react';
import LeadCta from '@/components/LeadCta';
import { COUNTRY_PROFESSION_PAGES } from '@/lib/countryProfessionPages';
import { COUNTRY_FACTS, SALARY_BASIS_NOTE_UK } from '@/lib/siteFacts';
import { normalizeMetadata } from '@/lib/seo';

interface CountryCopy {
  genitive: string;
  badge: string;
  description: string;
  roles: string[];
  route: string;
  documents: string[];
  risks: string[];
  faq: { q: string; a: string }[];
}

const COPY: Record<string, CountryCopy> = {
  india: {
    genitive: 'Індії',
    badge: 'Технічні професії і виробництво',
    description: 'Індію беруть під планову потребу мінімум на рік: зварювання, ЧПК, виробництво, склади і пакування. Маршрут довший через візу D-04, зате кандидата перевіряємо практично до оформлення, дозвіл робиться на ваше підприємство, а першу групу можна взяти тестом від 3 людей.',
    roles: ['Зварювальники MIG, MAG і TIG', 'Оператори верстатів з ЧПК', 'Виробничі робітники і слюсарі-складальники', 'Складські робітники, комплектувальники і пакувальники', 'Електромонтажники та техніки'],
    route: 'Дозвіл на роботу в Україні, потім робоча віза D-04, дорога через третю країну, зустріч, посвідка на тимчасове проживання і вихід на зміну. Планово 8–13 тижнів від договору.',
    documents: ['Паспорт і переклади документів', 'Дозвіл на застосування праці іноземця', 'Робоча віза D-04', 'Медичні документи і страхування за маршрутом', 'Посвідка на тимчасове проживання після приїзду'],
    risks: ['Консульський строк не контролює агенція', 'Житло нижче стандарту (потрібно максимум 4 людини в кімнаті, кухня, душ, туалет) швидко знижує утримання', 'Зарплату треба фіксувати з графіком, переробками і житлом'],
    faq: [
      { q: 'Яка зарплата приводить робітника з Індії?', a: 'Для загальних робіт практичний поріг очікуваного доходу від $550 мінімум і близько $600 реалістично. Для технічних професій суму підтверджуємо під рівень, графік і житло.' },
      { q: 'Скільки чекати групу з Індії?', a: 'Планово 8–13 тижнів від договору до першої зміни. Дозвіл на роботу розглядають до 7 робочих днів при повному пакеті, але віза D-04 і дорога додають час.' },
      { q: 'Що входить у повну вартість?', a: 'Пакет під ключ від $500 за працівника з усіма документами: державний збір, віза, посвідка, переклади і супровід всередині пакета, зверху їх не додаємо. Невеликий вхід запускає замовлення, фінальний розрахунок після приїзду і виходу на роботу. Окремо рахуємо зарплату з податками, житло, харчування, транспорт і дорогу за умовами замовлення.' },
    ],
  },
  uzbekistan: {
    genitive: 'Узбекистану',
    badge: 'Швидкість, мова і бригада',
    description: 'Узбекистан потрібен, коли підприємству треба надійно закрити зміну мінімум на рік і мати спільну робочу мову. Очікуваний дохід від $900 порівнюйте не з оголошенням вакансії, а з постійним пошуком, текучкою, простоєм, бронюванням українських працівників і зривом графіка. Перший тест від 3 людей, далі масштабуєте.',
    roles: ['Арматурники і монолітники бригадами', 'Зварювальники і слюсарі', 'Складські робітники і комплектувальники', 'Водії навантажувачів і штабелерів', 'Виробничі робітники і оператори ліній'],
    route: 'Безвізовий в’їзд до 90 днів не дає права працювати. Спочатку дозвіл на роботу, потім дорога, зустріч, посвідка на тимчасове проживання і вихід на зміну. Планово 20–45 днів від договору.',
    documents: ['Паспорт і нотаріальний переклад', 'Дозвіл на застосування праці іноземця', 'Трудовий договір з вашим підприємством', 'Медичні документи за маршрутом', 'Посвідка на тимчасове проживання після приїзду'],
    risks: ['Очікуваний дохід нижче $900 рідко приводить сильного кандидата', 'Житло (стандарт: максимум 4 людини в кімнаті, кухня, душ, туалет) і транспорт до об’єкта мають бути готові до приїзду', 'Безвізовий в’їзд не замінює дозвіл на роботу'],
    faq: [
      { q: 'Чому працівник з Узбекистану не поїде дешевше $900?', a: 'У нього є інші варіанти, а роботодавець часто не має російськомовної альтернативи. Ви платите за мову, бригаду, стабільність зміни і менший ризик простою.' },
      { q: 'Чи потрібна віза D-04?', a: 'Для в’їзду громадянам Узбекистану віза не потрібна. Для роботи потрібні дозвіл на застосування праці і посвідка на тимчасове проживання.' },
      { q: 'Який строк виходу на зміну?', a: 'Планово 20–45 днів від договору до першої зміни, якщо документи підприємства, житло і графік готові.' },
    ],
  },
  bangladesh: {
    genitive: 'Бангладеш',
    badge: 'Конвеєр, фасування і виробництво',
    description: 'Бангладеш підходить для планових груп на конвеєр, фасування, швейні і харчові операції. Маршрут візовий і довший, тому його не беруть під термінову дірку цього тижня.',
    roles: ['Оператори пакувальних ліній', 'Сортувальники і фасувальники', 'Швачки промислових машин', 'Працівники харчового виробництва', 'Складські робітники'],
    route: 'Дозвіл на роботу, робоча віза D-04, транзит, зустріч, посвідка на тимчасове проживання і вихід на зміну. Планово 8–14 тижнів від договору.',
    documents: ['Паспорт і переклади документів', 'Дозвіл на застосування праці іноземця', 'Робоча віза D-04', 'Медичні документи і страхування за маршрутом', 'Посвідка на тимчасове проживання після приїзду'],
    risks: ['Транзит і консульський етап додають час', 'Зарплату не можна обіцяти без професії, графіка і житла', 'Групу треба планувати заздалегідь'],
    faq: [
      { q: 'Який строк групи з Бангладеш?', a: 'Планово 8–14 тижнів від договору до першої зміни через дозвіл, візу D-04 і транзит.' },
      { q: 'Яку зарплату закладати?', a: 'Точний очікуваний дохід підтверджуємо під професію, графік, житло і маршрут. У кошторисі окремо показуємо gross, net і повну вартість для підприємства.' },
      { q: 'Для яких робіт підходить Бангладеш?', a: 'Конвеєр, фасування, пакування, швейні операції, харчове виробництво і складські процеси з чітким темпом.' },
    ],
  },
  nepal: {
    genitive: 'Непалу',
    badge: 'Маршрут перевіряємо під запит',
    description: 'Ми не завозили працівників з Непалу як активний маршрут і не обіцяємо зарплату або дату приїзду до перевірки легального виїзду саме на роботу в Україну. Залиште заявку, і менеджер запропонує доступну альтернативу з реальним строком і кошторисом.',
    roles: ['Складські робітники', 'Виробничі робітники', 'Аграрні і тепличні робітники', 'Допоміжні робітники будівництва'],
    route: 'Спочатку перевіряємо поточний легальний маршрут. Якщо він закритий або нестабільний, пропонуємо Узбекистан, Індію або Бангладеш під вашу професію і дату.',
    documents: ['Перевірка легального виїзду на роботу в Україну', 'Дозвіл на роботу, якщо маршрут підтвердиться', 'Віза D-04, якщо вона потрібна за маршрутом', 'Посвідка на тимчасове проживання після приїзду'],
    risks: ['Не можна обіцяти строк до перевірки маршруту', 'Не можна обіцяти зарплату до підтвердження умов виїзду', 'Альтернативна країна може бути швидшою і безпечнішою'],
    faq: [
      { q: 'Чи можна замовити працівників з Непалу?', a: 'Залиште заявку. Ми перевіримо поточний легальний маршрут і запропонуємо найближчу доступну країну, строк і кошторис. До перевірки не обіцяємо дату приїзду.' },
      { q: 'Чому на сайті немає зарплати і строку по Непалу?', a: 'Бо ми не продаємо маршрут, який не підтвердили. Чесна відповідь до договору краще, ніж красива цифра, яка потім зриває виробничий план.' },
      { q: 'Яку альтернативу запропонуєте?', a: 'Залежно від професії і дати: Узбекистан для швидкості і мови, Індію для технічних і виробничих робіт, Бангладеш для планових конвеєрних груп.' },
    ],
  },
  philippines: {
    genitive: 'Філіппін',
    badge: 'Маршрут перевіряємо під запит',
    description: 'Ми не завозили працівників з Філіппін як активний маршрут і не обіцяємо зарплату або дату приїзду до юридичної перевірки легального виїзду саме на роботу в Україну. Залиште заявку, і менеджер запропонує доступну альтернативу.',
    roles: ['Оператори автоматизованих ліній', 'Контроль якості', 'Техніки обслуговування', 'Складський облік і точна збірка'],
    route: 'Спочатку юридична перевірка маршруту. Якщо він закритий або нестабільний, пропонуємо Узбекистан, Індію або Бангладеш під вашу професію і дату.',
    documents: ['Юридична перевірка легального виїзду', 'Дозвіл на роботу, якщо маршрут підтвердиться', 'Віза D-04, якщо вона потрібна за маршрутом', 'Посвідка на тимчасове проживання після приїзду'],
    risks: ['Не можна обіцяти строк до перевірки маршруту', 'Не можна обіцяти зарплату до підтвердження умов виїзду', 'Англійська мова не замінює легальний маршрут'],
    faq: [
      { q: 'Чи можна замовити працівників з Філіппін?', a: 'Залиште заявку. Ми перевіримо поточний легальний маршрут і запропонуємо найближчу доступну країну, строк і кошторис. До перевірки не обіцяємо дату приїзду.' },
      { q: 'Чому немає зарплати і строку?', a: 'Бо маршрут треба підтвердити юридично. До цього будь-яка цифра була б рекламою без відповідального графіка.' },
      { q: 'Яку альтернативу запропонуєте?', a: 'Для швидкості Узбекистан, для технічних професій Індію, для планових виробничих груп Бангладеш. Вибір залежить від професії, дати і житла.' },
    ],
  },
};

export function generateStaticParams() {
  return COUNTRY_FACTS.map((country) => ({ country: country.slug }));
}

export async function generateMetadata({ params }: { params: { country: string } }): Promise<Metadata> {
  const fact = COUNTRY_FACTS.find((country) => country.slug === params.country);
  const copy = COPY[params.country];
  if (!fact || !copy) return {};
  const title = fact.status === 'active'
    ? `Працівники з ${copy.genitive} в Україну: зарплата, строк, документи`
    : `Працівники з ${copy.genitive} в Україну: перевірка маршруту і альтернатива`;
  const description = fact.status === 'active'
    ? `Підбір працівників з ${copy.genitive} для підприємств України. ${fact.timing}, ${fact.salaryRange}. Дозвіл на роботу, документи, повний кошторис і пакет під ключ з усіма документами, фінальний розрахунок після приїзду і виходу на роботу.`
    : `Запит на працівників з ${copy.genitive}: перевіряємо поточний легальний маршрут і пропонуємо доступну альтернативу, строк і кошторис. Без обіцянок зарплати і дати до перевірки.`;
  return normalizeMetadata({
    title,
    description,
    keywords: `працівники з ${copy.genitive}, робітники з ${copy.genitive} в україну, підбір персоналу ${copy.genitive}, рекрутингове агентство, дозвіл на роботу іноземцю`,
    alternates: { canonical: `https://www.recruiter-i.club/countries/${params.country}`, languages: hreflangAlternates(`/countries/${params.country}`) },
    openGraph: {
      title: `${title} | Recruiter I Club`,
      description,
      url: `https://www.recruiter-i.club/countries/${params.country}`,
      siteName: 'Recruiter I Club',
      locale: 'uk_UA',
      type: 'website',
      images: [{ url: 'https://www.recruiter-i.club/images/logo/og_share_preview.png', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title: `${title} | Recruiter I Club`, description, images: ['https://www.recruiter-i.club/images/logo/og_share_preview.png'] },
  });
}

export default function CountryDetailPage({ params }: { params: { country: string } }) {
  const fact = COUNTRY_FACTS.find((country) => country.slug === params.country);
  const copy = COPY[params.country];
  if (!fact || !copy) notFound();

  const related = COUNTRY_PROFESSION_PAGES.filter((page) => page.countrySlug === params.country);
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faq.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Link href="/countries" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-emerald-700 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Повернутися до країн і маршрутів</span>
      </Link>

      <section className="rounded-3xl bg-slate-900 text-white p-7 sm:p-10 shadow-xl space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-5xl leading-none">{fact.flag}</span>
              <span className={fact.status === 'active' ? 'rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold px-3 py-1.5' : 'rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold px-3 py-1.5'}>
                {fact.statusLabel}
              </span>
              <span className="rounded-full bg-white/10 border border-white/15 text-slate-200 text-xs font-bold px-3 py-1.5">{copy.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">Працівники з {copy.genitive} в Україну</h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{copy.description}</p>
          </div>
          <div className="grid grid-cols-1 gap-3 min-w-[240px] text-sm">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
              <div className="text-xs font-bold uppercase text-slate-400">Строк</div>
              <div className="font-black mt-1">{fact.timing}</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
              <div className="text-xs font-bold uppercase text-slate-400">Очікуваний дохід</div>
              <div className="font-black mt-1 text-emerald-300">{fact.salaryRange}</div>
              <p className="text-xs text-slate-400 leading-relaxed mt-2">{fact.salaryNote}</p>
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">{SALARY_BASIS_NOTE_UK}</p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-xl font-black text-slate-900">Професії під цей напрям</h2>
            <ul className="divide-y divide-slate-100">
              {copy.roles.map((role) => (
                <li key={role} className="py-3 flex items-center justify-between gap-4 text-sm text-slate-700">
                  <span>{role}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2"><Plane className="w-5 h-5 text-emerald-700" /> Маршрут і строки</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{copy.route}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{fact.routeNote}</p>
          </div>

          <div className="bg-amber-50 rounded-3xl border border-amber-200 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-black text-slate-900">Ризики, які закладаємо до договору</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
              {copy.risks.map((risk) => (
                <li key={risk} className="flex gap-2.5"><ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" /><span>{risk}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:col-span-5 space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2"><FileText className="w-5 h-5 text-emerald-700" /> Документи</h2>
            <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
              {copy.documents.map((doc) => (
                <li key={doc} className="flex gap-2.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-2" /><span>{doc}</span></li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2 text-sm font-bold">
              <Link href="/documents/work-permit" className="text-emerald-700 hover:underline">Дозвіл на роботу</Link>
              <Link href="/documents/visa-d" className="text-emerald-700 hover:underline">Віза D-04</Link>
              <Link href="/documents/vnzh" className="text-emerald-700 hover:underline">Посвідка</Link>
              <Link href="/calculator" className="text-emerald-700 hover:underline">Калькулятор вартості</Link>
            </div>
          </div>

          {related.length > 0 && (
            <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-black text-slate-900">Сторінки під професію</h2>
              <div className="space-y-3">
                {related.map((page) => (
                  <Link key={page.slug} href={`/napryamky/${page.slug}`} className="block rounded-2xl bg-white border border-slate-200 p-4 hover:border-emerald-300 transition">
                    <div className="font-black text-slate-900 leading-snug">{page.title}</div>
                    <p className="text-xs text-slate-600 mt-1">{page.salary}. {page.timing}.</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-black text-slate-900">Часті запитання</h2>
        {copy.faq.map((item) => (
          <details key={item.q} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <summary className="font-bold text-slate-900 cursor-pointer">{item.q}</summary>
            <p className="text-sm text-slate-700 leading-relaxed mt-3">{item.a}</p>
          </details>
        ))}
      </section>

      <LeadCta
        hideCalculator={fact.status !== 'active'}
        country={fact.name}
        source={`country_${fact.slug}`}
        title={fact.status === 'active' ? `Потрібні працівники з ${copy.genitive}?` : `Шукаєте працівників з ${copy.genitive}?`}
        text={fact.status === 'active'
          ? 'Залиште заявку з професією, кількістю людей і містом. Менеджер підтвердить поточний маршрут, зарплату, строк і точний кошторис.'
          : 'Залиште заявку. Перевіримо поточний легальний маршрут і запропонуємо найближчу доступну країну, строк і кошторис.'}
      />
    </div>
  );
}
