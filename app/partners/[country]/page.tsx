import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PartnerPage from '@/components/PartnerPage';
import { PARTNER_COUNTRIES, partnerCountryBySlug, partnerCountryPath } from '@/lib/partnerPages';
import { normalizeMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return PARTNER_COUNTRIES.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country: slug } = await params;
  const country = partnerCountryBySlug(slug, 'en');
  if (!country) return {};
  const url = `https://www.recruiter-i.club${partnerCountryPath(country, 'en')}`;
  const ruUrl = `https://www.recruiter-i.club${partnerCountryPath(country, 'ru')}`;
  return normalizeMetadata({
    title: `${country.name.en} Recruitment Partner Ukraine | Send Workers to Ukraine Legally`,
    description: `${country.name.en} partner agencies: conditions discussed individually, timing ${country.timing.en}. Direct employment in Ukraine, six-month work permit, housing max four per room, test order from three.`,
    alternates: { canonical: url, languages: { en: url, 'ru-UA': ruUrl, 'x-default': url } },
    twitter: { card: 'summary_large_image', title: `${country.name.en} Recruitment Partner Ukraine`, description: 'Cooperation terms discussed individually after introduction.' },
    openGraph: { title: `${country.name.en} Recruitment Partner Ukraine`, description: `Cooperation terms discussed individually. Timing ${country.timing.en}.`, url, siteName: 'Recruiter I Club', locale: 'en_US', type: 'website' },
  });
}

export default async function PartnerCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country: slug } = await params;
  const country = partnerCountryBySlug(slug, 'en');
  if (!country) notFound();
  return <PartnerPage locale="en" country={country} />;
}
