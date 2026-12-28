import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { RU_PAGES, getRuPage } from '@/lib/ruPages';
import LeadCta from '@/components/LeadCta';
import { normalizeMetadata } from '@/lib/seo';
import { LANGUAGE_PAIRS } from '@/lib/languagePairs';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  // Static dedicated RU pages: do not prerender them here or this
  // commercial template shadows the dedicated pages.
  const excluded = new Set(['kalkulyator', 'blog', 'konfidencialnost', 'o-kompanii', 'trade-testy']);
  return RU_PAGES.filter((p) => !excluded.has(p.slug)).map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const page = getRuPage(params.slug);
  if (!page) return { title: 'Страница не найдена' };
  const url = `https://www.recruiter-i.club/ru/${page.slug}`;
  return normalizeMetadata({
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: url,
      // Only claim a uk-UA alternate when that UA page pairs back to this
      // RU page; hub pages (uslugi, stoimost, dokumenty) have no UA twin,
      // and a one-way hreflang is ignored by Google.
      languages: LANGUAGE_PAIRS.some(([uk, ru]) => uk === page.ukPath && ru === `/ru/${page.slug}`)
        ? {
            'uk-UA': `https://www.recruiter-i.club${page.ukPath}`,
            'ru-UA': url,
            'x-default': `https://www.recruiter-i.club${page.ukPath}`,
          }
        : { 'ru-UA': url, 'x-default': url },
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: 'Recruiter I Club',
      locale: 'ru_UA',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${page.title} | Recruiter I Club`,
      description: page.description,
    },
  });
}

export default function RuCommercialPage({ params }: Props) {
  const page = getRuPage(params.slug);
  if (!page) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.h1,
        description: page.description,
        provider: { '@type': 'EmploymentAgency', name: 'Recruiter I Club', url: 'https://www.recruiter-i.club/ru' },
        areaServed: 'Ukraine',
        url: `https://www.recruiter-i.club/ru/${page.slug}`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://www.recruiter-i.club/ru' },
          { '@type': 'ListItem', position: 2, name: page.title, item: `https://www.recruiter-i.club/ru/${page.slug}` },
        ],
      },
    ],
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-slate-500">
        <Link href="/ru" className="hover:text-emerald-700">Главная</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-700 font-semibold">{page.title}</span>
      </nav>

      <header className="space-y-5">
        <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">Рекрутинговое агентство для предприятий Украины</p>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">{page.h1}</h1>
        <p className="text-base text-slate-700 leading-relaxed">{page.intro}</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {page.facts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{f.label}</div>
              <div className="mt-1 text-sm font-bold text-slate-900 leading-snug">{f.value}</div>
            </div>
          ))}
        </div>
      </header>

      {page.sections.map((section) => (
        <section key={section.heading} className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">{section.heading}</h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{section.body}</p>
          {section.bullets && (
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-slate-700">
              {section.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-black text-slate-900">Частые вопросы работодателей</h2>
        {page.faq.map((f) => (
          <div key={f.q} className="rounded-xl bg-white border border-slate-200 p-4">
            <strong className="block text-sm font-bold text-slate-900">{f.q}</strong>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">{f.a}</p>
          </div>
        ))}
      </section>

      <nav className="flex flex-wrap gap-3">
        {page.links.map((l) => (
          <Link key={l.href + l.label} href={l.href} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:border-emerald-500 hover:text-emerald-700">
            {l.label}
          </Link>
        ))}
        <Link href={page.ukPath} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:border-emerald-500 hover:text-emerald-700">
          Українська версія
        </Link>
      </nav>

      <LeadCta
        locale="ru"
        source={`ru_${page.slug}`}
        country={page.country}
        profession={page.profession}
        title="Получить точную смету"
        text="Оставьте заявку с профессией, количеством людей и городом предприятия. Менеджер подтвердит текущий маршрут, зарплату, срок и точную смету."
      />
    </main>
  );
}
