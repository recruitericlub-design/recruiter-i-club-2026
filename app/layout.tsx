import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingLeadBar from '@/components/FloatingLeadBar';
import HtmlLangSync from '@/components/HtmlLangSync';
import SiteAnalytics from '@/components/SiteAnalytics';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.recruiter-i.club'),
  title: {
    default: 'Підбір іноземних працівників в Україну під ключ | Recruiter I Club',
    template: '%s | Recruiter I Club',
  },
  description: 'Підбір працівників з Узбекистану, Індії та Бангладеш для підприємств України. Пакет під ключ від $500 з усіма документами, розрахунок після виходу на роботу.',
  keywords: [
    'підбір іноземців на роботу в україну',
    'завіз іноземців',
    'завезення іноземців в україну',
    'завоз иностранцев',
    'завоз трудовых мигрантов',
    'завезення трудових мігрантів',
    'подбор иностранцев на работу в украину',
    'підбір іноземного персоналу',
    'рекрутингові компанії',
    'рекрутингові агенції',
    'рекрутингове агентство',
    'центр рекрутингу іноземців',
    'імпорт робочої сили в україну',
    'трудоустройство иностранцев в украине',
    'робітники з азії',
    'працівники з узбекистану',
    'зварювальники з індії',
    'дозвіл на роботу держпраці',
    'стаття 23 мобілізація іноземці',
    'recruiter i club'
  ],
  authors: [{ name: 'Recruiter I Club' }],
  creator: 'Recruiter I Club',
  publisher: 'Recruiter I Club',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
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
    alternateLocale: ['ru_UA'],
    type: 'website',
    images: [
      {
        url: 'https://www.recruiter-i.club/images/logo/og_share_preview.png?v=20261012',
        width: 1200,
        height: 630,
        alt: 'Recruiter I Club — Підбір та завіз персоналу з Азії під ключ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@RecruiterIClub',
    creator: '@RecruiterIClub',
    title: 'Підбір та завіз персоналу з Азії в Україну — Recruiter I Club',
    description: 'Підбір працівників з Узбекистану, Індії та Бангладеш для виробництв, складів і будівництва. Непал і Філіппіни перевіряємо під запит. Пакет під ключ від $500 з усіма документами, фінальний розрахунок після приїзду і виходу працівника на роботу.',
    images: [{ url: 'https://www.recruiter-i.club/images/logo/og_share_preview.png?v=20261012', alt: 'Recruiter I Club, підбір та завіз персоналу з Азії під ключ' }],
  },
  verification: {
    google: 'googledf1a957fbdbc5b1c',
    other: {
      'ahrefs-site-verification': '081a2627bf05ab153941305d6c16921f2159930c6c64ea1ffcdf1295cfe86de9',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){var p=location.pathname;document.documentElement.lang=(p==='/partners'||p.indexOf('/partners/')===0)?'en':(p==='/ru'||p.indexOf('/ru/')===0)?'ru':'uk';})();` }} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preload" href="/fonts/manrope-cyrillic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <Script id="google-tag-manager" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-KNC9R8VH');` }} />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased selection:bg-amber-500 selection:text-slate-950 font-sans">
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KNC9R8VH" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} /></noscript>
        <HtmlLangSync />
        <SiteAnalytics />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingLeadBar />
      </body>
    </html>
  );
}
