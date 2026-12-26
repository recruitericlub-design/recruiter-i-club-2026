import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2, Globe } from 'lucide-react';
import LeadCta from '@/components/LeadCta';
import { COUNTRY_PROFESSION_PAGES } from '@/lib/countryProfessionPages';
import { COUNTRY_FACTS, SALARY_BASIS_NOTE_UK, TIMELINE_NOTE_UK } from '@/lib/siteFacts';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Країни відбору іноземних працівників в Україну',
  description: 'Порівняння маршрутів найму іноземців в Україну: Узбекистан 20–45 днів і дохід від $900, Індія 8–13 тижнів і від $550–$600, Бангладеш 8–14 тижнів. Непал і Філіппіни перевіряємо під запит.',
  keywords: ['працівники з узбекистану', 'працівники з індії', 'робітники з бангладеш', 'робітники з непалу', 'працівники з філіппін', 'центр рекрутингу іноземців'],
  alternates: { canonical: 'https://www.recruiter-i.club/countries', languages: { 'uk-UA': 'https://www.recruiter-i.club/countries', 'ru-UA': 'https://www.recruiter-i.club/ru/strany', 'x-default': 'https://www.recruiter-i.club/countries' } },
  openGraph: {
    title: 'Країни відбору іноземних працівників | Recruiter I Club',
    description: 'Активні маршрути і напрями під перевірку: строки, очікуваний дохід, документи і повний кошторис до договору.',
    url: 'https://www.recruiter-i.club/countries',
    siteName: 'Recruiter I Club',
    locale: 'uk_UA',
    type: 'website',
    images: [{ url: 'https://www.recruiter-i.club/images/logo/og_share_preview.png', width: 1200, height: 630, alt: 'Країни відбору іноземних працівників' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Країни відбору іноземних працівників | Recruiter I Club',
    description: 'Узбекистан, Індія, Бангладеш і напрями під перевірку для підприємств України.',
    images: ['https://www.recruiter-i.club/images/logo/og_share_preview.png'],
  },
});

const countryCopy: Record<string, { badge: string; description: string; strengths: string[] }> = {
  uzbekistan: {
    badge: 'Швидкість і мова',
    description: 'Для підприємств, яким потрібна бригада зі спільною робочою мовою і передбачуваною зміною. Порівнюйте дохід від $900 із простоєм, бронюванням, переробками і текучкою.',
    strengths: ['Спільна робоча мова з майстрами', 'Бригадний формат', 'Безвізовий в’їзд із дозволом на роботу'],
  },
  india: {
    badge: 'Технічні професії',
    description: 'Для виробництва, зварювання, ЧПК, складів і пакування, якщо підприємство може планувати на 8–13 тижнів. Маршрут іде через дозвіл на роботу і візу D-04.',
    strengths: ['Технічні спеціальності', 'Практична перевірка навичок', 'Поріг доходу від $550–$600 для загальних робіт'],
  },
  bangladesh: {
    badge: 'Конвеєр і фасування',
    description: 'Для конвеєрних, швейних, харчових і пакувальних операцій. Маршрут довший, тому групу треба планувати заздалегідь.',
    strengths: ['Монотонні операції і фасування', 'Плановий набір групами', 'Умови підтверджуємо до договору'],
  },
  nepal: {
    badge: 'Перевірка маршруту',
    description: 'Сторінка збирає попит роботодавців, які шукають працівників з Непалу. Ми не обіцяємо активний маршрут, зарплату і строк до перевірки легального виїзду.',
    strengths: ['Перевіримо поточний маршрут', 'Запропонуємо доступну альтернативу', 'Заявка зберігає контекст країни'],
  },
  philippines: {
    badge: 'Перевірка маршруту',
    description: 'Сторінка збирає попит на англомовний персонал з Філіппін. Ми не обіцяємо активний маршрут, зарплату і строк до юридичної перевірки виїзду.',
    strengths: ['Перевіримо поточний маршрут', 'Запропонуємо доступну альтернативу', 'Заявка зберігає контекст країни'],
  },
};

export default function CountriesCatalogPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Яка країна найшвидша для найму іноземних працівників в Україну?',
        acceptedAnswer: { '@type': 'Answer', text: 'Серед активних маршрутів Recruiter I Club найшвидший Узбекистан: планово 20–45 днів від договору до першої зміни. Індія 8–13 тижнів, Бангладеш 8–14 тижнів.' },
      },
      {
        '@type': 'Question',
        name: 'Чи можна замовити працівників з Непалу або Філіппін?',
        acceptedAnswer: { '@type': 'Answer', text: 'Залиште заявку. Ми перевіримо поточний легальний маршрут і запропонуємо найближчу доступну країну, строк і кошторис. До перевірки не обіцяємо зарплату і дату приїзду.' },
      },
      {
        '@type': 'Question',
        name: 'Чому працівник з Узбекистану коштує від $900?',
        acceptedAnswer: { '@type': 'Answer', text: 'Очікуваний дохід від $900 треба порівнювати зі спільною робочою мовою, бригадною стабільністю, простоєм, переробками, текучкою і ціною бронювання українських працівників.' },
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider">
          <Globe className="w-4 h-4 text-blue-600" />
          Країни і маршрути 2026
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">Країни відбору працівників в Україну</h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Активні маршрути: Узбекистан, Індія і Бангладеш. Непал і Філіппіни залишаємо для попиту роботодавців,
          але маршрут перевіряємо під конкретний запит і пропонуємо доступну альтернативу.
        </p>
        <p className="text-xs text-slate-500 leading-relaxed">{TIMELINE_NOTE_UK} {SALARY_BASIS_NOTE_UK}</p>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-[820px] w-full text-sm">
          <caption className="sr-only">Країни відбору працівників: статус маршруту, строк, очікуваний дохід і примітки</caption>
          <thead className="bg-slate-900 text-white text-left">
            <tr>
              <th className="p-4 font-black">Країна</th>
              <th className="p-4 font-black">Статус</th>
              <th className="p-4 font-black">Строк до першої зміни</th>
              <th className="p-4 font-black">Очікуваний дохід</th>
              <th className="p-4 font-black">Що важливо знати</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {COUNTRY_FACTS.map((country) => (
              <tr key={country.slug} className="align-top">
                <td className="p-4 font-black text-slate-900 whitespace-nowrap">{country.flag} {country.name}</td>
                <td className="p-4"><span className={country.status === 'active' ? 'rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 px-2.5 py-1 text-xs font-bold' : 'rounded-full bg-amber-50 border border-amber-200 text-amber-800 px-2.5 py-1 text-xs font-bold'}>{country.statusLabel}</span></td>
                <td className="p-4 text-slate-700">{country.timing}</td>
                <td className="p-4 text-slate-700">{country.salaryRange}</td>
                <td className="p-4 text-slate-600 leading-relaxed">{country.routeNote}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COUNTRY_FACTS.map((country) => {
          const copy = countryCopy[country.slug];
          return (
            <article key={country.slug} className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm hover:shadow-xl transition flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl leading-none">{country.flag}</span>
                    <div>
                      <h2 className="text-xl font-black text-slate-900">{country.name}</h2>
                      <span className="text-[11px] text-slate-500 font-bold">{country.statusLabel}</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold text-center">{copy.badge}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{copy.description}</p>
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  {copy.strengths.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2 pt-3">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-500 block font-bold">Строк</span>
                    <span className="text-sm font-bold text-slate-900">{country.timing}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-500 block font-bold">Очікуваний дохід</span>
                    <span className="text-sm font-bold text-emerald-700">{country.salaryRange}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{country.salaryNote}</p>
              </div>
              <div className="pt-6 mt-4 border-t border-slate-100">
                <Link href={`/countries/${country.slug}`} className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors">
                  <span>{country.status === 'active' ? 'Дивитися маршрут і умови' : 'Перевірити маршрут і альтернативу'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Популярні зв’язки країни і професії</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COUNTRY_PROFESSION_PAGES.map((page) => (
            <Link key={page.slug} href={`/napryamky/${page.slug}`} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-emerald-300 transition">
              <div className="text-xs font-bold uppercase tracking-wide text-emerald-700 mb-2">{page.country}</div>
              <div className="font-black text-slate-900 leading-snug">{page.title}</div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">{page.salary}. {page.timing}.</p>
            </Link>
          ))}
        </div>
      </section>

      <LeadCta
        source="countries_catalog"
        title="Не знаєте, яка країна закриє вашу зміну?"
        text="Залиште заявку з професією, кількістю людей і містом. Менеджер підтвердить поточний маршрут, зарплату, строк і точний кошторис або запропонує доступну альтернативу."
      />
    </div>
  );
}
