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
import SeoLeadSection from '@/components/SeoLeadSection';
import ReliabilitySection from '@/components/ReliabilitySection';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Рекрутингове агентство іноземних працівників в Україні | Recruiter I Club',
  description: 'Центр рекрутингу іноземців для підприємств України: працівники з Узбекистану, Індії та Бангладеш, дозвіл на роботу, віза D-04, повний кошторис і пакет під ключ з усіма документами, фінальний розрахунок після приїзду і виходу на роботу.',
  keywords: 'рекрутингові компанії, рекрутингові агенції, рекрутингове агентство, центр рекрутингу іноземців, підбір іноземців на роботу в україну, завіз іноземців, завоз иностранцев, завоз трудовых мигрантов, завезення трудових мігрантів, подбор иностранцев на работу в украину, імпорт робочої сили в україну, дозвіл на працевлаштування іноземців, працевлаштування іноземців в україні, підбір персоналу, робітники з азії, працівники з узбекистану, стаття 23 зу мобілізація, recruiter i club',
  alternates: {
    canonical: 'https://www.recruiter-i.club/',
    languages: {
      'uk-UA': 'https://www.recruiter-i.club/',
      'ru-UA': 'https://www.recruiter-i.club/ru',
      'x-default': 'https://www.recruiter-i.club/',
    },
  },
  openGraph: {
    title: 'Підбір та завіз персоналу з Азії в Україну | Recruiter I Club',
    description: 'Підбір працівників з Узбекистану, Індії та Бангладеш для виробництв, складів і будівництва. Непал і Філіппіни перевіряємо під запит. Пакет під ключ від $500 з усіма документами, фінальний розрахунок після приїзду і виходу працівника на роботу.',
    url: 'https://www.recruiter-i.club/',
    siteName: 'Recruiter I Club',
    locale: 'uk_UA',
    type: 'website',
    images: [
      {
        url: 'https://www.recruiter-i.club/images/logo/og_share_preview.png?v=20261012',
        width: 1200,
        height: 630,
        alt: 'Recruiter I Club: Підбір та завіз персоналу з Азії під ключ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Підбір та завіз персоналу з Азії в Україну: Recruiter I Club',
    description: 'Підбір працівників з Узбекистану, Індії та Бангладеш для виробництв, складів і будівництва. Непал і Філіппіни перевіряємо під запит. Пакет під ключ від $500 з усіма документами, фінальний розрахунок після приїзду і виходу працівника на роботу.',
    images: ['https://www.recruiter-i.club/images/logo/og_share_preview.png?v=20261012'],
  },
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EmploymentAgency',
      '@id': 'https://www.recruiter-i.club/#agency',
      'name': 'Recruiter I Club',
      'alternateName': ['Рекрутер Ай Клаб', 'HireX Portal Ukraine', 'I Club Recruiter'],
      'url': 'https://www.recruiter-i.club/',
      'logo': 'https://www.recruiter-i.club/images/logo/riclub_gold_seal_3d.png',
      'image': 'https://www.recruiter-i.club/images/logo/og_share_preview.png',
      'description': 'Рекрутингове агентство і центр рекрутингу іноземців для підприємств України. Підбір працівників, супровід документів і приїзду. Документи компанії надаємо до підписання договору.',
      'priceRange': '$$',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'вул. Узбекистанська, 1, кв. 11',
        'addressLocality': 'Запоріжжя',
        'addressRegion': 'Запорізька область',
        'postalCode': '69000',
        'addressCountry': 'UA',
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': 50.4326,
        'longitude': 30.5164,
      },
      'openingHoursSpecification': [
        {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          'opens': '09:00',
          'closes': '19:00',
        },
      ],
      'areaServed': {
        '@type': 'Country',
        'name': 'Ukraine',
      },
      'hasOfferCatalog': {
        '@type': 'OfferCatalog',
        'name': 'Послуги міжнародного рекрутингу',
        'itemListElement': [
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': 'Підбір робітничого персоналу з Узбекистану та Азії',
              'description': 'Повний цикл рекрутингу: тестування професійних навичок у Ташкенті та Делі, верифікація кандидатів, укладання контрактів.',
            },
          },
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': 'Оформлення дозволу на застосування праці іноземців у ДЦЗ',
              'description': 'Юридичний супровід подачі документів до Державної служби зайнятості та супровід подачі документів на дозвіл.',
            },
          },
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': 'Консульська віза D-04 та логістика під ключ',
              'description': 'Відкриття робочих віз, переліт до Кишинева та організований наземний трансфер до підприємства замовника.',
            },
          },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.recruiter-i.club/#website',
      'url': 'https://www.recruiter-i.club/',
      'name': 'Recruiter I Club: Платформа підбору робітничої сили з Азії',
      'inLanguage': 'uk-UA',
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.recruiter-i.club/#faq',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Як оплачується пакет під ключ за працівника?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Пакет під ключ від $500 за працівника з усіма документами: невеликий вхід запускає замовлення, далі етапи за процесом, фінальний розрахунок після приїзду і виходу людини на роботу. Точну ціну замовлення називаємо після анкети і консультації, бо вона залежить від країни, професії, кількості людей і логістики.',
          },
        },
        {
          '@type': 'Question',
          'name': 'Хто оплачує авіаквитки працівникам (туди і назад)?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Хто оплачує дорогу, фіксуємо в кошторисі до договору. У розрахунку окремо показуємо квитки, трансфер, житло, харчування, документи, зарплату і податки, щоб роботодавець бачив повну вартість.',
          },
        },
        {
          '@type': 'Question',
          'name': 'Чи підлягають іноземні працівники з Узбекистану та Азії мобілізації в Україні?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Ні, не підлягають. Відповідно до статті 23 Закону України «Про мобілізаційну підготовку та мобілізацію», іноземні громадяни не є суб’єктами військового обов’язку в Україні та не можуть бути мобілізовані до ЗСУ.',
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      {/* Schema.org Structured Data specifically on Homepage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex flex-col w-full">
        {/* 1. Hero Pitch & Profession Cluster */}
        <HeroSection />

        {/* 1.5. Trust stats strip: key proof points above the fold */}
        <TrustStatsStrip />

        <ReliabilitySection />

        {/* Case first: 21-day example beside the ordinary range */}
        <ChronicleSection />

        {/* 2. Candidate Catalog & Live Trade Tests */}
        <WorkerCatalogSection />

        {/* 2.5. Professions & Specializations Programmatic Showcase */}
        <ProfessionsShowcaseSection />

        {/* Guarantees and free replacement before the lead block */}
        <GuaranteesSection />

        <SeoLeadSection />

        {/* 3. CRM Employer Portal Simulator */}
        <PortalPreviewSection />

        {/* 6. Executive Founders & International Testing Hubs */}
        <TeamSection />

        {/* 7. Comprehensive B2B FAQ */}
        <FaqSection />

        {/* 8. Free Audit & Calculation Form */}
        <AuditSection />

        {/* 9. Knowledge Base & Indexed Analytics Hub */}
        <KnowledgeBaseSection />
      </div>
    </>
  );
}
