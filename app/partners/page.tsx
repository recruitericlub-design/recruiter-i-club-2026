import type { Metadata } from 'next';
import PartnerPage from '@/components/PartnerPage';

export const metadata: Metadata = {
  title: 'Recruitment Partner Ukraine | Manpower Partner, Send Workers to Ukraine Legally',
  description: 'Partner with Recruiter I Club: licensed agencies in Uzbekistan, India and Azerbaijan send workers to Ukrainian employers legally. Direct employment, six-month work permit, housing max four per room, test order from three.',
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
    description: 'Licensed partner agencies send workers to Ukraine legally: Uzbekistan, India and Azerbaijan test direction. Conditions discussed individually after licence check.',
    url: 'https://www.recruiter-i.club/partners',
    siteName: 'Recruiter I Club',
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Recruitment Partner Ukraine | Recruiter I Club', description: 'Licensed partner agencies send workers to Ukraine legally. Conditions discussed individually after licence check.' },
};

export default function PartnersPage() {
  return <PartnerPage locale="en" />;
}
