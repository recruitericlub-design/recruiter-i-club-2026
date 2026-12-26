import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { ruArticlesData } from '@/lib/ruArticlesData';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Блог о найме иностранных работников в Украину',
  description: 'Экспертные статьи Романа Яновского о найме иностранных работников: критичность и бронирование, разрешение на работу, полная стоимость, зарплата по странам и ошибки работодателей.',
  keywords: 'иностранные работники украина блог, разрешение на работу иностранцу, сколько стоит привезти работника, потеря критичности',
  alternates: {
    canonical: 'https://www.recruiter-i.club/ru/blog',
    languages: {
      'uk-UA': 'https://www.recruiter-i.club/blog',
      'ru-UA': 'https://www.recruiter-i.club/ru/blog',
      'x-default': 'https://www.recruiter-i.club/blog',
    },
  },
  openGraph: {
    title: 'Блог о найме иностранных работников в Украину',
    description: 'Экспертные статьи о документах, стоимости, сроках и ошибках работодателей при найме иностранных работников.',
    url: 'https://www.recruiter-i.club/ru/blog',
    siteName: 'Recruiter I Club',
    locale: 'ru_UA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Блог о найме иностранных работников в Украину | Recruiter I Club',
    description: 'Экспертные статьи о документах, стоимости, сроках и ошибках работодателей при найме иностранных работников.',
  },
});

export default function RuBlogPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <header className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">База знаний работодателя</p>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
          Документы, стоимость, сроки и ошибки при найме иностранных работников
        </h1>
        <p className="text-base text-slate-700 leading-relaxed">
          Статьи Романа Яновского из практики международного рекрутинга с 2018 года. Ключевые коммерческие темы также собраны на русском: стоимость, разрешение на работу, страны и профессии.
        </p>
        <nav className="flex flex-wrap gap-3">
          <Link href="/ru/stoimost" className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:border-emerald-500 hover:text-emerald-700">
            Сколько стоит привезти работника
          </Link>
          <Link href="/ru/razreshenie-na-rabotu-inostrantsu" className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:border-emerald-500 hover:text-emerald-700">
            Разрешение на работу иностранцу
          </Link>
          <Link href="/blog" className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:border-emerald-500 hover:text-emerald-700">
            Статьи на украинском
          </Link>
        </nav>
      </header>

      <section className="grid gap-5">
        {ruArticlesData.map((article) => (
          <Link
            key={article.slug}
            href={`/ru/blog/${article.slug}`}
            className="block rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:border-emerald-400 hover:shadow-md transition-all group"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500">
              <span className="px-3 py-1 rounded-md font-bold font-sans border bg-emerald-50 text-emerald-800 border-emerald-100">
                {article.category}
              </span>
              <span>{article.date}</span>
              <span>{article.readTime}</span>
            </div>
            <h2 className="mt-4 text-xl sm:text-2xl font-black text-slate-900 leading-tight group-hover:text-emerald-800">
              {article.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{article.summary}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
              Читать статью
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
