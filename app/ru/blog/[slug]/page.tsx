import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowRight, ChevronRight, Clock, ShieldCheck } from 'lucide-react';
import { ruArticlesData } from '@/lib/ruArticlesData';
import { parseUkDate, toIsoDateOnly } from '@/lib/ukDate';
import LeadCta from '@/components/LeadCta';
import { LANGUAGE_PAIRS } from '@/lib/languagePairs';
import { normalizeMetadata } from '@/lib/seo';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return ruArticlesData.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = ruArticlesData.find((a) => a.slug === params.slug);
  if (!article) return { title: 'Статья не найдена' };
  const url = `https://www.recruiter-i.club/ru/blog/${article.slug}`;
  const ukPath = LANGUAGE_PAIRS.find((pair) => pair[1] === `/ru/blog/${article.slug}`)?.[0] || '/blog';
  return normalizeMetadata({
    title: article.title,
    description: article.summary,
    keywords: [article.targetKeywordsRu, article.category, 'Recruiter I Club'].filter(Boolean).join(', '),
    alternates: {
      canonical: url,
      languages: {
        'uk-UA': `https://www.recruiter-i.club${ukPath}`,
        'ru-UA': url,
        'x-default': `https://www.recruiter-i.club${ukPath}`,
      },
    },
    openGraph: {
      title: article.title,
      description: article.summary,
      url,
      type: 'article',
      publishedTime: toIsoDateOnly(parseUkDate(article.date)),
      modifiedTime: toIsoDateOnly(parseUkDate(article.updated || article.date)),
      authors: [article.author.name],
      locale: 'ru_UA',
      siteName: 'Recruiter I Club',
      images: [
        {
          url: 'https://www.recruiter-i.club/images/logo/og_share_preview.png',
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.summary,
      images: ['https://www.recruiter-i.club/images/logo/og_share_preview.png'],
    },
  });
}

export default function RuArticlePage({ params }: Props) {
  const article = ruArticlesData.find((a) => a.slug === params.slug);
  if (!article) notFound();

  const publishedDate = toIsoDateOnly(parseUkDate(article.date));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.summary,
        datePublished: publishedDate,
        dateModified: toIsoDateOnly(parseUkDate(article.updated || article.date)),
        author: { '@type': 'Person', name: article.author.name, jobTitle: article.author.role },
        publisher: { '@type': 'Organization', name: 'Recruiter I Club', url: 'https://www.recruiter-i.club' },
        inLanguage: 'ru-UA',
        mainEntityOfPage: `https://www.recruiter-i.club/ru/blog/${article.slug}`,
      },
      ...(article.faq && article.faq.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: article.faq.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="flex items-center gap-2 text-xs text-slate-500 font-mono overflow-x-auto">
        <Link href="/ru" className="hover:text-emerald-700">Главная</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <Link href="/ru/blog" className="hover:text-emerald-700">База знаний</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-sans font-semibold shrink-0">
          {article.category}
        </span>
      </nav>

      <header className="space-y-6 border-b border-slate-200 pb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500">
          <span className="px-3 py-1 rounded-md font-bold font-sans border bg-emerald-50 text-emerald-800 border-emerald-100">
            {article.category}
          </span>
          <span className="text-slate-400">·</span>
          <span>{article.date}</span>
          <span className="text-slate-400">·</span>
          <span className="flex items-center gap-1 text-slate-600">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
          <span className="text-slate-400">·</span>
          <span className="text-emerald-700 font-bold flex items-center gap-1 font-sans">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Проверено экспертом
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">{article.title}</h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
          {article.summary}
        </p>

        <div className="flex items-center gap-3 pt-2 text-xs text-slate-600">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-700 to-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-sm">
            {article.author.name[0]}
          </div>
          <div>
            <span className="font-bold text-slate-900 block text-sm">{article.author.name}</span>
            <span className="text-[11px] text-slate-500">{article.author.role}</span>
          </div>
        </div>
      </header>

      <div className="prose prose-slate max-w-none text-slate-800 leading-relaxed">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            img: ({ node, ...props }) => {
              const isSvg = typeof props.src === 'string' && props.src.toLowerCase().split('?')[0].endsWith('.svg');
              return (
                <img
                  className={
                    isSvg
                      ? 'w-full max-h-[420px] object-contain bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 my-6'
                      : 'w-full max-h-[460px] object-cover rounded-2xl border border-slate-200 my-6'
                  }
                  loading="lazy"
                  {...props}
                />
              );
            },
            a: ({ node, ...props }) => <a className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-900" {...props} />,
            h1: ({ node, ...props }) => <h2 className="text-2xl font-black text-slate-900 mt-8 mb-4" {...props} />,
            h2: ({ node, ...props }) => <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-10 mb-4 pb-2 border-b border-slate-200" {...props} />,
            h3: ({ node, ...props }) => /^##\s/m.test(article.content) ? <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-6 mb-3" {...props} /> : <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-6 mb-3" {...props} />,
            p: ({ node, ...props }) => <p className="text-sm sm:text-base text-slate-700 leading-relaxed my-3" {...props} />,
            ul: ({ node, ...props }) => <ul className="list-disc pl-6 space-y-2 my-4 text-sm sm:text-base text-slate-700" {...props} />,
            ol: ({ node, ...props }) => <ol className="list-decimal pl-6 space-y-2 my-4 text-sm sm:text-base text-slate-700" {...props} />,
            li: ({ node, ...props }) => <li className="leading-relaxed" {...props} />,
            blockquote: ({ node, ...props }) => (
              <blockquote className="border-l-4 border-emerald-600 bg-emerald-50/50 p-4 rounded-r-2xl my-4 text-slate-700 italic text-sm" {...props} />
            ),
          }}
        >
          {article.content}
        </ReactMarkdown>
      </div>

      {article.faq && article.faq.length > 0 && (
        <section className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-6 mt-10">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            Частые вопросы руководителей предприятий
          </h2>
          <div className="space-y-4">
            {article.faq.map((f) => (
              <div key={f.q} className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5 shadow-sm">
                <strong className="text-sm font-bold text-slate-900 block">{f.q}</strong>
                <p className="text-xs text-slate-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <nav className="flex flex-wrap gap-3">
        <Link href="/ru/kalkulyator" className="inline-flex items-center gap-2 min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-emerald-600 hover:text-emerald-700 transition-colors">
          Калькулятор полной стоимости
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link href="/ru/uslugi" className="inline-flex items-center gap-2 min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-emerald-600 hover:text-emerald-700 transition-colors">
          Услуга под ключ
          <ArrowRight className="w-4 h-4" />
        </Link>
      </nav>

      <LeadCta
        locale="ru"
        source={`ru_blog_${article.slug}`}
        title="Получить бесплатную консультацию"
        text="Оставьте заявку с профессией, количеством людей и городом предприятия. Менеджер подтвердит маршрут, зарплату, срок и точную смету."
      />
    </article>
  );
}
