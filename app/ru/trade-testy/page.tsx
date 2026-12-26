import type { Metadata } from 'next';
import TradeTestsClient from '@/components/TradeTestsClient';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Trade Tests: практическая проверка иностранных работников',
  description: 'Trade Tests под профессию: реальные видео сварки образца, сборочных операций, сопровождения групп и прибытия работников на объекты в Украине.',
  keywords: 'проверка сварщиков, trade test, видео аттестации работников, подбор сварщиков из индии и узбекистана',
  alternates: {
    canonical: 'https://www.recruiter-i.club/ru/trade-testy',
    languages: {
      'uk-UA': 'https://www.recruiter-i.club/trade-tests',
      'ru-UA': 'https://www.recruiter-i.club/ru/trade-testy',
      'x-default': 'https://www.recruiter-i.club/trade-tests',
    },
  },
  openGraph: {
    title: 'Trade Tests: практическая проверка иностранных работников | Recruiter I Club',
    description: 'Видеозаписи практических испытаний Trade Test, сопровождения через Кишинев и прибытия работников в Украину.',
    url: 'https://www.recruiter-i.club/ru/trade-testy',
    siteName: 'Recruiter I Club',
    locale: 'ru_UA',
    type: 'website',
  },
});

export default function RuTradeTestsPage() {
  return <TradeTestsClient locale="ru" />;
}
