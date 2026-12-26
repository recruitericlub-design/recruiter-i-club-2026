import React from 'react';
import { hreflangAlternates } from '@/lib/languagePairs';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2, Clock, DollarSign, FileText, ShieldCheck } from 'lucide-react';
import LeadCta from '@/components/LeadCta';
import { COUNTRY_PROFESSION_PAGES, getCountryProfessionPage } from '@/lib/countryProfessionPages';
import { SALARY_BASIS_NOTE_UK } from '@/lib/siteFacts';
import { normalizeMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return COUNTRY_PROFESSION_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const page = getCountryProfessionPage(params.slug);
  if (!page) return {};
  return normalizeMetadata({
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: `https://www.recruiter-i.club/napryamky/${page.slug}`, languages: hreflangAlternates(`/napryamky/${page.slug}`) },
    openGraph: {
      title: `${page.title} | Recruiter I Club`,
      description: page.description,
      url: `https://www.recruiter-i.club/napryamky/${page.slug}`,
      siteName: 'Recruiter I Club',
      locale: 'uk_UA',
      type: 'website',
      images: [{ url: 'https://www.recruiter-i.club/images/logo/og_share_preview.png', width: 1200, height: 630, alt: page.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${page.title} | Recruiter I Club`,
      description: page.description,
      images: ['https://www.recruiter-i.club/images/logo/og_share_preview.png'],
    },
  });
}

export default function CountryProfessionPage({ params }: { params: { slug: string } }) {
  const page = getCountryProfessionPage(params.slug);
  if (!page) notFound();

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Головна', item: 'https://www.recruiter-i.club/' },
      { '@type': 'ListItem', position: 2, name: 'Країни', item: 'https://www.recruiter-i.club/countries' },
      { '@type': 'ListItem', position: 3, name: page.title, item: `https://www.recruiter-i.club/napryamky/${page.slug}` },
    ],
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <nav className="text-xs font-semibold text-slate-500 flex flex-wrap gap-2">
        <Link href="/" className="hover:text-emerald-700">Головна</Link>
        <span>/</span>
        <Link href={`/countries/${page.countrySlug}`} className="hover:text-emerald-700">{page.country}</Link>
        <span>/</span>
        <Link href={`/professions/${page.professionSlug}`} className="hover:text-emerald-700">{page.profession}</Link>
      </nav>

      <section className="rounded-3xl bg-slate-900 text-white p-7 sm:p-10 shadow-xl space-y-6">
        <div className="inline-flex rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold px-3 py-1.5">
          Рекрутингове агентство для підприємств України
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">{page.h1}</h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">{page.intro}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <DollarSign className="w-5 h-5 text-emerald-400 mb-2" />
            <div className="text-slate-400 text-xs font-bold uppercase">Зарплата</div>
            <div className="font-bold mt-1">{page.salary}</div>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <Clock className="w-5 h-5 text-emerald-400 mb-2" />
            <div className="text-slate-400 text-xs font-bold uppercase">Строк</div>
            <div className="font-bold mt-1">{page.timing}</div>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <ShieldCheck className="w-5 h-5 text-emerald-400 mb-2" />
            <div className="text-slate-400 text-xs font-bold uppercase">Пакет під ключ з усіма документами</div>
            <div className="font-bold mt-1">від $500 під ключ з усіма документами, фінальний розрахунок після приїзду і виходу на роботу</div>
          </div>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">{SALARY_BASIS_NOTE_UK}</p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {[
          { title: 'Чому цей напрям працює', items: page.why },
          { title: 'Що перевіряємо до оформлення', items: page.checks },
          { title: 'Ризики, які треба закласти одразу', items: page.risks },
        ].map((block) => (
          <div key={block.title} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-black text-slate-900 mb-4">{block.title}</h2>
            <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
              {block.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <h2 className="text-2xl font-black text-slate-900">Документи і повна вартість</h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          До договору показуємо окремі рядки: пакет під ключ з усіма документами, де державний збір за дозвіл і віза D-04, якщо вона потрібна, уже всередині, а не зверху, а також
          посвідку на тимчасове проживання, переклади, медичні огляди, страхування, дорогу, житло, харчування, зарплату і податки.
          Так HR може передати керівнику не обіцянку, а кошторис.
        </p>
        <div className="flex flex-wrap gap-3 text-sm font-bold">
          <Link href="/calculator" className="inline-flex items-center gap-2 text-emerald-700 hover:underline">
            Калькулятор повної вартості <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/documents/work-permit" className="inline-flex items-center gap-2 text-emerald-700 hover:underline">
            <FileText className="w-4 h-4" /> Дозвіл на роботу іноземцю
          </Link>
          <Link href="/documents/visa-d" className="inline-flex items-center gap-2 text-emerald-700 hover:underline">
            Віза D-04
          </Link>
          <Link href="/documents/vnzh" className="inline-flex items-center gap-2 text-emerald-700 hover:underline">
            Посвідка на тимчасове проживання
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-black text-slate-900">Часті запитання</h2>
        {page.faq.map((item) => (
          <details key={item.q} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <summary className="font-bold text-slate-900 cursor-pointer">{item.q}</summary>
            <p className="text-sm text-slate-700 leading-relaxed mt-3">{item.a}</p>
          </details>
        ))}
      </section>

      <LeadCta
        profession={page.profession}
        country={page.country}
        source={`country_profession_${page.slug}`}
        title={`Потрібні ${page.profession.toLowerCase()}?`}
        text="Залиште заявку з кількістю людей і містом підприємства. Менеджер підтвердить поточний маршрут, зарплату, строк і точний кошторис."
      />
    </div>
  );
}
