import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PartnerPage from '@/components/PartnerPage';
import { PARTNER_COUNTRIES, partnerCountryBySlug, partnerCountryPath } from '@/lib/partnerPages';
import { normalizeMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return PARTNER_COUNTRIES.map((c) => ({ country: c.ruSlug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country: slug } = await params;
  const country = partnerCountryBySlug(slug, 'ru');
  if (!country) return {};
  const url = `https://www.recruiter-i.club${partnerCountryPath(country, 'ru')}`;
  const enUrl = `https://www.recruiter-i.club${partnerCountryPath(country, 'en')}`;
  return normalizeMetadata({
    title: `Партнерство кадровое агентство Украина: ${country.name.ru} | Работники в Украину`,
    description: `Агентствам ${country.name.ru}: условия обсуждаются индивидуально, срок ${country.timing.ru}. Прямое оформление в Украине, разрешение на шесть месяцев, жилье максимум четверо в комнате, тестовый заказ от трех.`,
    alternates: { canonical: url, languages: { en: enUrl, 'ru-UA': url, 'x-default': enUrl } },
    twitter: { card: 'summary_large_image', title: `Партнерство для агентств: ${country.name.ru}`, description: 'Условия обсуждаются индивидуально после знакомства.' },
    openGraph: { title: `Партнерство для агентств: ${country.name.ru}`, description: `Условия обсуждаются индивидуально. Срок ${country.timing.ru}.`, url, siteName: 'Recruiter I Club', locale: 'ru_UA', type: 'website' },
  });
}

export default async function RuPartnerCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country: slug } = await params;
  const country = partnerCountryBySlug(slug, 'ru');
  if (!country) notFound();
  return <PartnerPage locale="ru" country={country} />;
}
