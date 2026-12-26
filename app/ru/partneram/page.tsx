import type { Metadata } from 'next';
import PartnerPage from '@/components/PartnerPage';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Партнерство для агентств | Работники в Украину для агентств',
  description: 'Партнерство кадровых агентств с Recruiter I Club: Узбекистан 20-45 дней, Индия 8-13 недель, Азербайджан тестовое направление. Условия обсуждаются индивидуально после знакомства.',
  alternates: {
    canonical: 'https://www.recruiter-i.club/ru/partneram',
    languages: {
      en: 'https://www.recruiter-i.club/partners',
      'ru-UA': 'https://www.recruiter-i.club/ru/partneram',
      'x-default': 'https://www.recruiter-i.club/partners',
    },
  },
  openGraph: {
    title: 'Партнерство для агентств | Recruiter I Club',
    description: 'Кадровые агентства Узбекистана, Индии и Азербайджана: работники в Украину легально, прямое оформление и тестовый заказ от трех.',
    url: 'https://www.recruiter-i.club/ru/partneram',
    siteName: 'Recruiter I Club',
    locale: 'ru_UA',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Партнерство для агентств | Recruiter I Club', description: 'Кадровые агентства: работники в Украину легально. Условия обсуждаются индивидуально после знакомства.' },
});

export default function RuPartnersPage() {
  return <PartnerPage locale="ru" />;
}
