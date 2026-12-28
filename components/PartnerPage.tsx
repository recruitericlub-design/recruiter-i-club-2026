import Link from 'next/link';
import { Mail, MessageSquare, ArrowRight } from 'lucide-react';
import PartnerAgencyForm from './PartnerAgencyForm';
import CountryFlag, { countryCodeFromSlug } from './CountryFlag';
import {
  PARTNER_COUNTRIES,
  partnerCountryPath,
  partnerHubPath,
  type PartnerCountry,
  type PartnerLocale,
} from '@/lib/partnerPages';
import { CONTACTS } from '@/lib/siteFacts';

const TEXT = {
  en: {
    eyebrow: 'For recruitment agencies',
    hubTitle: 'Partner with us: send workers to Ukraine legally',
    hubIntro: 'Recruiter I Club brings foreign workers to Ukrainian employers in production, warehouses, logistics, construction and agro. We need honest partner agencies in Uzbekistan, India and Azerbaijan who test candidates, check documents and tell people the real job before travel. This is Ukraine, direct employment with a specific employer, not Europe instead of Ukraine.',
    offerTitle: 'What your candidates get in Ukraine',
    offer: [
      ['Direct employment', 'The worker is employed by a specific Ukrainian employer. The work permit is tied to that employer, so the shift is stable and the rules are clear.'],
      ['Work permit first for six months', 'A practical start, then extension. For India this also protects the visa appointment from a short permit expiring too early.'],
      ['Meeting via Moldova', 'Our own person in Chisinau meets the group and helps with the onward route. A worker without an employer representative can be stopped at the border.'],
      ['Housing and test order', 'Housing standard is maximum four people per room with kitchen, shower and toilet. We start with a test order from three people.'],
      ['Candidate agrees first', 'Job, region, housing and conditions are agreed with the candidate before we propose the person to the employer. No surprises after arrival.'],
      ['Safe regions only', 'We refuse dangerous and frontline orders. The candidate hears honestly where the job is.'],
    ],
    countriesTitle: 'Partner countries',
    conditions: 'Conditions', timing: 'Timing', read: 'Partner page',
    howTitle: 'How partnership starts',
    steps: [
      'You fill in the short partner form or message us on WhatsApp / email.',
      'We get acquainted and discuss professions, timelines and cooperation terms individually for current employer requests.',
      'You test candidates and interview them in their native language. We propose only people who agreed to the specific job.',
      'Employer approves candidates. Documents and work permit go through our lawyer with the employer.',
      'Group travels, our person meets them in Chisinau, workers start at the employer.',
    ],
    termsTitle: 'Individual terms after introduction',
    termsText: 'We discuss all cooperation details individually once we know your agency, country and candidate profiles. Every order is legal direct employment in Ukraine in safe regions. Agencies selling a Europe promise instead of Ukraine are not our partners.',
    contact: 'Prefer WhatsApp or email first?',
  },
  ru: {
    eyebrow: 'Для кадровых агентств',
    hubTitle: 'Партнерство для агентств: работники в Украину легально',
    hubIntro: 'Recruiter I Club привозит иностранных работников украинским работодателям на производство, склады, логистику, строительство и агро. Нужны честные партнерские агентства в Узбекистане, Индии и Азербайджане, которые тестируют кандидатов, проверяют документы и говорят человеку реальную работу до выезда. Это Украина и прямое трудоустройство к конкретному работодателю, а не Европа вместо Украины.',
    offerTitle: 'Что получают ваши кандидаты в Украине',
    offer: [
      ['Прямое трудоустройство', 'Работник оформлен к конкретному украинскому работодателю. Разрешение на работу привязано к этому работодателю, поэтому смена стабильная и правила понятные.'],
      ['Разрешение сначала на шесть месяцев', 'Практичный старт, дальше продление. Для Индии это еще защищает визовую запись от короткого разрешения, которое истечет слишком рано.'],
      ['Встреча через Молдову', 'Свой человек в Кишиневе встречает группу и помогает с дальнейшим маршрутом. Работника без представителя работодателя могут остановить на границе.'],
      ['Жилье и тестовый заказ', 'Стандарт жилья максимум четверо в комнате, кухня, душ и туалет. Начинаем с тестового заказа от трех человек.'],
      ['Кандидат соглашается первым', 'Работа, регион, жилье и условия согласованы с кандидатом до предложения работодателю. Никаких сюрпризов после приезда.'],
      ['Только безопасные регионы', 'Опасные и прифронтовые заказы отказываем. Кандидат честно слышит, где находится работа.'],
    ],
    countriesTitle: 'Страны партнеров',
    conditions: 'Условия', timing: 'Срок', read: 'Страница партнера',
    howTitle: 'Как начинается партнерство',
    steps: [
      'Вы заполняете короткую форму агентства или пишете нам в WhatsApp / на почту.',
      'Знакомимся и обсуждаем профессии, сроки и условия сотрудничества индивидуально под актуальные запросы предприятий.',
      'Вы тестируете кандидатов и ведете собеседование на родном языке. Предлагаем только людей, согласившихся на конкретную работу.',
      'Работодатель одобряет кандидатов. Документы и разрешение ведет наш юрист с работодателем.',
      'Группа выезжает, свой человек встречает в Кишиневе, работники выходят к работодателю.',
    ],
    termsTitle: 'Условия обсуждаем индивидуально',
    termsText: 'Все детали партнерства согласуем индивидуально после знакомства с вашим агентством, страной и профилями кандидатов. Работаем только по прямому легальному трудоустройству в безопасных регионах Украины. Агентства, продающие обещание Европы вместо Украины, не наши партнеры.',
    contact: 'Сначала удобнее WhatsApp или email?',
  },
} as const;

export default function PartnerPage({ locale, country }: { locale: PartnerLocale; country?: PartnerCountry }) {
  const t = TEXT[locale];
  const title = country
    ? locale === 'en'
      ? `${country.name.en} recruitment partner for Ukraine`
      : `Агентствам: ${country.name.ru}, работники в Украину`
    : t.hubTitle;
  const intro = country ? country.intro[locale] : t.hubIntro;
  const defaultCountry = country ? country.name[locale] : undefined;

  const pageUrl = `https://www.recruiter-i.club${country ? partnerCountryPath(country, locale) : partnerHubPath(locale)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: intro,
    url: pageUrl,
    inLanguage: locale === 'en' ? 'en' : 'ru-UA',
    isPartOf: { '@type': 'WebSite', name: 'Recruiter I Club', url: 'https://www.recruiter-i.club/' },
    about: { '@type': 'EmploymentAgency', name: 'Recruiter I Club', url: 'https://www.recruiter-i.club/' },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="space-y-5">
        <div className="inline-flex items-center gap-2">
          {country && <CountryFlag code={countryCodeFromSlug(country.slug)} className="w-5 h-3.5" />}
          <p className="text-xs font-black uppercase tracking-widest text-emerald-700">{t.eyebrow}</p>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-tight max-w-4xl">{title}</h1>
        <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl">{intro}</p>
        {country && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5">
              <span className="block text-xs font-black uppercase text-emerald-700">{t.conditions}</span>
              <span className="block mt-2 text-lg font-black text-slate-900">{country.conditions[locale]}</span>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <span className="block text-xs font-black uppercase text-slate-500">{t.timing}</span>
              <span className="block mt-2 text-lg font-black text-slate-900">{country.timing[locale]}</span>
            </div>
            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5">
              <span className="block text-xs font-black uppercase text-amber-700">{locale === 'en' ? 'Status' : 'Статус'}</span>
              <span className="block mt-2 text-lg font-black text-slate-900">{country.status[locale]}</span>
            </div>
          </div>
        )}
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <a href="#partner-form" className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 shadow-md transition">
            <span>{locale === 'en' ? 'Apply as partner agency' : 'Заявка агентства'}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a href={CONTACTS.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-white border border-emerald-600 text-emerald-800 hover:bg-emerald-50 font-bold text-sm px-5 py-3 transition">
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
          <a href={CONTACTS.emailHref} className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-white border border-slate-300 text-slate-800 hover:border-slate-500 font-bold text-sm px-5 py-3 transition">
            <Mail className="w-4 h-4 text-slate-500 shrink-0" />
            <span>{CONTACTS.email}</span>
          </a>
        </div>
      </header>

      {country && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-2xl font-black text-slate-900">{locale === 'en' ? `Honest terms for ${country.name.en}` : `Честные условия: ${country.name.ru}`}</h2>
          <ul className="space-y-3">
            {country.points[locale].map((point) => (
              <li key={point} className="flex gap-3 text-slate-700 leading-relaxed"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-600" /><span>{point}</span></li>
            ))}
          </ul>
          <p className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800">{country.partnershipNote[locale]}</p>
        </section>
      )}

      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{t.offerTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.offer.map(([head, body]) => (
            <article key={head} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-black text-slate-900">{head}</h3>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{t.countriesTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PARTNER_COUNTRIES.map((c) => {
            const isCurrent = country?.slug === c.slug;
            return (
              <Link
                key={c.slug}
                href={partnerCountryPath(c, locale)}
                className={`rounded-3xl border bg-white p-6 shadow-sm hover:border-emerald-500 hover:shadow-md transition ${
                  isCurrent ? 'border-emerald-500 ring-1 ring-emerald-500/20' : 'border-slate-200'
                }`}
              >
                <span className="text-xs font-black uppercase tracking-wide text-emerald-700">{c.status[locale]}</span>
                <span className="flex items-center gap-2.5 mt-2 text-xl font-black text-slate-900">
                  <CountryFlag code={countryCodeFromSlug(c.slug)} className="w-6 h-4" />
                  <span>{c.name[locale]}</span>
                </span>
                <span className="block mt-3 text-sm text-slate-700"><strong>{t.conditions}:</strong> {c.conditions[locale]}</span>
                <span className="block mt-1 text-sm text-slate-700"><strong>{t.timing}:</strong> {c.timing[locale]}</span>
                <span className="inline-flex items-center gap-1 mt-4 text-sm font-black text-emerald-700">
                  <span>{t.read}</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            );
          })}
        </div>
        {country && (
          <Link href={partnerHubPath(locale)} className="inline-block text-sm font-black text-emerald-700 hover:text-emerald-800">
            {locale === 'en' ? '← All partner countries' : '← Все страны партнеров'}
          </Link>
        )}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-3xl bg-slate-900 p-6 sm:p-8 text-white">
          <h2 className="text-2xl font-black">{t.howTitle}</h2>
          <ol className="mt-5 space-y-4">
            {t.steps.map((step, i) => (
              <li key={step} className="flex gap-3 leading-relaxed text-slate-200">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-black text-white">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
          <h2 className="text-2xl font-black text-slate-900">{t.termsTitle}</h2>
          <p className="mt-4 text-slate-800 leading-relaxed">{t.termsText}</p>
          <p className="mt-5 text-sm font-bold text-slate-700">{t.contact}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <a href={CONTACTS.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-2.5 shadow-sm transition">
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>WhatsApp {CONTACTS.phoneDisplay}</span>
            </a>
            <a href={CONTACTS.emailHref} className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl bg-white border border-slate-300 hover:border-slate-500 text-slate-900 font-bold text-sm px-5 py-2.5 transition">
              <Mail className="w-4 h-4 text-slate-500 shrink-0" />
              <span>{CONTACTS.email}</span>
            </a>
          </div>
        </div>
      </section>

      <PartnerAgencyForm locale={locale} defaultCountry={defaultCountry} />
      <div className="fixed bottom-0 inset-x-0 z-40 flex gap-2 border-t border-slate-200 bg-white/95 backdrop-blur-md px-3 py-2 shadow-[0_-4px_20px_rgba(15,23,42,0.08)] sm:hidden">
        <a href="#partner-form" className="flex-1 inline-flex items-center justify-center min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3 py-2.5 text-center text-xs font-bold text-white shadow-sm">{locale === 'en' ? 'Partner application' : 'Заявка агентства'}</a>
        <a href={CONTACTS.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-2.5 text-xs font-bold text-emerald-800">
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
      <div className="h-16 sm:hidden" />
    </div>
  );
}
