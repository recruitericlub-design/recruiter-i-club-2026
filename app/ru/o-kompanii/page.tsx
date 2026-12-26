import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Building2, CheckCircle2, FileCheck2, ArrowRight } from 'lucide-react';
import TeamSection from '@/components/TeamSection';
import LeadCta from '@/components/LeadCta';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'О компании Recruiter I Club и команде',
  description: 'Роман Яновский, Станислав Лухменко и команда Recruiter I Club: в рекрутинге с 2018 года. Подбор иностранных работников для предприятий Украины с документами и сметой до договора.',
  keywords: 'рекрутинговое агентство украина, recruiter i club, роман яновский, станислав лухменко, команда рекрутинга',
  alternates: {
    canonical: 'https://www.recruiter-i.club/ru/o-kompanii',
    languages: {
      'uk-UA': 'https://www.recruiter-i.club/about',
      'ru-UA': 'https://www.recruiter-i.club/ru/o-kompanii',
      'x-default': 'https://www.recruiter-i.club/about',
    },
  },
  openGraph: {
    title: 'О компании Recruiter I Club и команде',
    description: 'Личная ответственность руководства, команда юристов и логистов, собственные хабы в Азии и прозрачные условия договора.',
    url: 'https://www.recruiter-i.club/ru/o-kompanii',
    siteName: 'Recruiter I Club',
    locale: 'ru_UA',
    type: 'website',
  },
});

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  mainEntity: {
    '@type': 'Organization',
    name: 'Recruiter I Club',
    url: 'https://www.recruiter-i.club/ru',
    logo: 'https://www.recruiter-i.club/images/logo/riclub_gold_seal_3d.png',
    founder: [
      { '@type': 'Person', name: 'Роман Яновский', jobTitle: 'CEO и управляющий партнер' },
      { '@type': 'Person', name: 'Станислав Лухменко', jobTitle: 'Директор по логистике' },
    ],
  },
};

export default function RuAboutCompanyPage() {
  return (
    <main className="w-full">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />

      <section className="bg-white border-b border-slate-200 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav className="text-xs text-slate-500">
            <Link href="/ru" className="hover:text-emerald-700">Главная</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-700 font-semibold">О компании и команде</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-4 h-4 text-emerald-700" />
            В международном рекрутинге с 2018 года
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Recruiter I Club: рекрутинговое агентство иностранных работников
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            Recruiter I Club возглавляет Роман Яновский, в рекрутинге с 2018 года: сначала украинцы в Европу,
            затем граждане Центральной Азии в Европу и Молдову, сегодня — работники из Узбекистана, Индии и
            Бангладеш для производств, строек, складов и агропредприятий Украины. Мы ведем весь цикл: подбор,
            практическую проверку навыков, документы, встречу через Кишинев и адаптацию на объекте.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Активные маршруты</div>
              <div className="mt-1 text-sm font-bold text-slate-900">Узбекистан 20–45 дней, Индия 8–13 недель, Бангладеш 8–14 недель</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Пакет под ключ</div>
              <div className="mt-1 text-sm font-bold text-slate-900">От $500 за работника со всеми документами (не комиссия и не % от зарплаты)</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Стандарт жилья</div>
              <div className="mt-1 text-sm font-bold text-slate-900">Максимум 4 человека в комнате, кухня, душ, туалет</div>
            </div>
          </div>
        </div>
      </section>

      {/* Full real team + Asian hubs with photos and SVG flags */}
      <TeamSection locale="ru" />

      {/* Legal transparency & Lead CTA */}
      <section className="bg-white py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="text-emerald-700 font-bold text-xs uppercase tracking-wider block">Юридическая прозрачность</span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">Документы и договор до подписания</h2>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Реквизиты предоставляем до подписания
              </span>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              До подписания договора передаем реквизиты стороны, проект договора с порядком бесплатной замены и
              индивидуальную смету, где пакет под ключ со всеми документами (госсбор внутри) и месячные расходы
              показаны отдельными строками.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-bold">
              <Link href="/ru/dokumenty-kompanii" className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline">
                <FileCheck2 className="w-4 h-4" />
                <span>Документы компании и договор</span>
              </Link>
              <Link href="/ru/trade-testy" className="inline-flex items-center gap-1.5 text-slate-800 hover:text-emerald-700">
                <span>Видео Trade Tests</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/ru/kalkulyator" className="inline-flex items-center gap-1.5 text-slate-800 hover:text-emerald-700">
                <span>Калькулятор стоимости</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <LeadCta
            locale="ru"
            source="ru_o_kompanii"
            title="Обсудить подбор с руководителем направления"
            text="Напишите профессию, количество людей и город предприятия. Проверим наличие кандидатов и подготовим полную смету до договора."
          />
        </div>
      </section>
    </main>
  );
}
