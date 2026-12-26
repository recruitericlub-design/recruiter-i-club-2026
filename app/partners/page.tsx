import type { Metadata } from 'next';
import PartnerPage from '@/components/PartnerPage';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Recruitment Partner Ukraine | Manpower Partner, Send Workers to Ukraine Legally',
  description: 'Partner with Recruiter I Club: partner agencies in Uzbekistan, India and Azerbaijan send workers to Ukrainian employers legally. Direct employment, six-month work permit, housing max four per room, test order from three.',
  alternates: {
    canonical: 'https://www.recruiter-i.club/partners',
    languages: {
      en: 'https://www.recruiter-i.club/partners',
      'ru-UA': 'https://www.recruiter-i.club/ru/partneram',
      'x-default': 'https://www.recruiter-i.club/partners',
    },
  },
  openGraph: {
    title: 'Recruitment Partner Ukraine | Recruiter I Club',
    description: 'Partner agencies send workers to Ukraine legally: Uzbekistan, India and Azerbaijan test direction. Cooperation terms discussed individually after introduction.',
    url: 'https://www.recruiter-i.club/partners',
    siteName: 'Recruiter I Club',
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Recruitment Partner Ukraine | Recruiter I Club', description: 'Partner agencies send workers to Ukraine legally. Cooperation terms discussed individually after introduction.' },
});

export default function PartnersPage() {
  return <PartnerPage locale="en" />;
}
