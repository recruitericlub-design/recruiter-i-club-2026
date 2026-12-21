import type { Metadata } from 'next';
import PartnerPage from '@/components/PartnerPage';

export const metadata: Metadata = {
  title: 'Партнерство для агентств | Работники в Украину для агентств',
  description: 'Партнерство кадровых агентств с Recruiter I Club: Узбекистан от $900 и 20-45 дней, Индия $550-600 и 8-13 недель, Азербайджан тестовое направление. Прямое оформление, разрешение на шесть месяцев, тестовый заказ от трех.',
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
};

export default function RuPartnersPage() {
  return <PartnerPage locale="ru" />;
}
