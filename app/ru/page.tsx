import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import TrustStatsStrip from '@/components/TrustStatsStrip';
import WorkerCatalogSection from '@/components/WorkerCatalogSection';
import PortalPreviewSection from '@/components/PortalPreviewSection';
import GuaranteesSection from '@/components/GuaranteesSection';
import ChronicleSection from '@/components/ChronicleSection';
import TeamSection from '@/components/TeamSection';
import FaqSection from '@/components/FaqSection';
import AuditSection from '@/components/AuditSection';
import KnowledgeBaseSection from '@/components/KnowledgeBaseSection';
import ProfessionsShowcaseSection from '@/components/ProfessionsShowcaseSection';
import Link from 'next/link';
import { RU_PAGES } from '@/lib/ruPages';
import ReliabilitySection from '@/components/ReliabilitySection';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Подбор и завоз иностранцев на работу в Украину: Трудовые мигранты под ключ',
  description: 'Подбор иностранных работников в Украину из Узбекистана, Индии и Бангладеш для производств, строек и складов. Непал и Филиппины проверяем под запрос. Сроки: Узбекистан 20–45 дней, Индия 8–13 недель, Бангладеш 8–14 недель.',
  keywords: 'подбор иностранцев на работу в украину, завоз иностранцев, завоз трудовых мигрантов, трудоустройство иностранцев в украине, импорт рабочей силы в украину, рабочие из узбекистана, сварщики mig mag из индии, разрешение на работу для иностранцев украина, статья 23 зу мобилизация, recruiter i club',
  alternates: {
    canonical: 'https://www.recruiter-i.club/ru',
    languages: {
      'uk-UA': 'https://www.recruiter-i.club/',
      'ru-UA': 'https://www.recruiter-i.club/ru',
      'x-default': 'https://www.recruiter-i.club/',
    },
  },
  openGraph: {
    title: 'Подбор и завоз персонала из Азии в Украину | Recruiter I Club',
    description: 'Подбор работников из Узбекистана, Индии и Бангладеш для производств, строек и складов. Непал и Филиппины проверяем под запрос. иностранные граждане не являются военнообязанными по ст. 23 закона. Пакет под ключ от $500 со всеми документами, финальный расчет после приезда и выхода работника на работу.',
    url: 'https://www.recruiter-i.club/ru',
    siteName: 'Recruiter I Club',
    locale: 'ru_UA',
    type: 'website',
    images: [
      {
        url: 'https://www.recruiter-i.club/images/logo/og_share_preview.png?v=20261012',
        width: 1200,
        height: 630,
        alt: 'Recruiter I Club: Подбор и завоз персонала из Азии под ключ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Подбор и завоз персонала из Азии в Украину: Recruiter I Club',
    description: 'Подбор работников из Узбекистана, Индии и Бангладеш для производств, строек и складов. Непал и Филиппины проверяем под запрос. иностранные граждане не являются военнообязанными по ст. 23 закона. Пакет под ключ от $500 со всеми документами, финальный расчет после приезда и выхода работника на работу.',
    images: ['https://www.recruiter-i.club/images/logo/og_share_preview.png?v=20261012'],
  },
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EmploymentAgency',
      '@id': 'https://www.recruiter-i.club/ru#agency',
      'name': 'Recruiter I Club',
      'alternateName': ['Рекрутер Ай Клаб', 'HireX Portal Ukraine', 'I Club Recruiter'],
      'url': 'https://www.recruiter-i.club/ru',
      'logo': 'https://www.recruiter-i.club/images/logo/riclub_gold_seal_3d.png',
      'image': 'https://www.recruiter-i.club/images/logo/og_share_preview.png',
      'description': 'Подбор иностранных работников для предприятий Украины, сопровождение документов и приезда. Документы компании предоставляем до подписания договора.',
      'priceRange': '$$',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'ул. Узбекистанская, 1, кв. 11',
        'addressLocality': 'Запорожье',
        'addressRegion': 'Запорожская область',
        'postalCode': '69083',
        'addressCountry': 'UA',
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': 47.8388,
        'longitude': 35.1396,
      },
      'areaServed': 'Ukraine',
    },
  ],
};

export default function RussianHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex flex-col w-full">
        {/* 1. Hero Pitch & Profession Cluster */}
        <HeroSection locale="ru" />
        <TrustStatsStrip locale="ru" />
        <ReliabilitySection locale="ru" />
        <ChronicleSection locale="ru" />

        {/* 2. Candidate Catalog & Live Trade Tests */}
        <WorkerCatalogSection locale="ru" />

        {/* 2.5. Professions & Specializations Programmatic Showcase */}
        <ProfessionsShowcaseSection locale="ru" />

        <GuaranteesSection locale="ru" />

        {/* 3. CRM Employer Portal Simulator */}
        <PortalPreviewSection locale="ru" />

        {/* 6. Executive Founders & International Testing Hubs */}
        <TeamSection locale="ru" />

        {/* 7. Comprehensive B2B FAQ */}
        <FaqSection locale="ru" />

        {/* 8. Free Audit & Calculation Form */}
        <AuditSection locale="ru" />

        <section className="w-full bg-slate-50 border-t border-slate-200 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="text-2xl font-black text-slate-900">Страны, профессии, стоимость и документы</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  label: 'Страны отбора',
                  slugs: ['strany', 'rabotniki-iz-uzbekistana', 'rabotniki-iz-indii', 'rabotniki-iz-bangladesh', 'rabotniki-iz-nepala', 'rabotniki-iz-filippin'],
                },
                {
                  label: 'Профессии и связки',
                  slugs: ['professii', 'svarshchiki', 'armaturniki-monolitshchiki', 'voditeli-pogruzchikov', 'operatory-chpu', 'skladskie-rabotniki', 'rabochie-teplic-i-agro', 'svarshchiki-iz-uzbekistana', 'svarshchiki-iz-indii', 'armaturniki-iz-uzbekistana', 'rabochie-iz-indii', 'operatory-chpu-iz-indii', 'skladskie-rabotniki-iz-uzbekistana'],
                },
                {
                  label: 'Документы и стоимость',
                  slugs: ['stoimost', 'kalkulyator', 'razreshenie-na-rabotu-inostrantsu', 'dokumenty', 'viza-d04', 'vid-na-zhitelstvo', 'dokumenty-kompanii', 'konfidencialnost'],
                },
                {
                  label: 'Отрасли и о компании',
                  slugs: ['uslugi', 'proizvodstvo', 'logistika', 'stroitelstvo', 'o-kompanii', 'trade-testy', 'blog'],
                },
              ].map((group) => {
                const items = group.slugs
                  .map((s) => RU_PAGES.find((p) => p.slug === s))
                  .filter((p): p is (typeof RU_PAGES)[number] => Boolean(p));
                return (
                  <div key={group.label} className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">{group.label}</h3>
                    <ul className="space-y-2 text-sm">
                      {items.map((page) => (
                        <li key={page.slug}>
                          <Link href={`/ru/${page.slug}`} className="text-slate-700 hover:text-emerald-700 font-medium leading-snug block transition-colors">
                            {page.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. Knowledge Base & Indexed Analytics Hub */}
        <KnowledgeBaseSection locale="ru" />
      </div>
    </>
  );
}
