'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Cpu,
  Flame,
  HardHat,
  Mail,
  MessageSquare,
  Package,
  Phone,
  RefreshCw,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react';
import QuotaBookingModal from './QuotaBookingModal';
import { CONTACTS } from '@/lib/siteFacts';

export default function HeroSection({ locale = 'uk' }: { locale?: 'uk' | 'ru' }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const isRu = locale === 'ru';
  // Optional full-bleed hero video. Set NEXT_PUBLIC_HERO_VIDEO_URL to an .mp4
  // (e.g. a workshop/factory clip) to enable. Empty = current static design.
  const heroVideoUrl = process.env.NEXT_PUBLIC_HERO_VIDEO_URL || '';

  return (
    <>
      <section className="relative pt-8 pb-12 lg:pt-10 lg:pb-14 overflow-hidden bg-warm-paper border-b border-slate-200/70">
        {heroVideoUrl && (
          <>
            <video
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              src={heroVideoUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
            {/* Readability overlay: keeps text legible over motion */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#fbfaf7] via-[#fbfaf7]/85 to-[#fbfaf7]/40 pointer-events-none" />
          </>
        )}
        {/* Ambient 3D Glowing Orbs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-emerald-500/10 filter blur-[100px] pointer-events-none ambient-orb-1"></div>
        <div className="absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full bg-amber-400/10 filter blur-[120px] pointer-events-none ambient-orb-2"></div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
            
            {/* Left: Pitch, CTAs & Proof */}
            <div className="w-full lg:w-[52%] flex flex-col items-start text-left z-10">
              
              {/* Eyebrow Badge */}
              <span className="inline-flex items-center gap-2 rounded-full uppercase tracking-wide bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold px-3.5 py-1.5 mb-4 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                <span>{isRu ? 'Иностранные работники для предприятий Украины' : 'Іноземні працівники для підприємств України'}</span>
              </span>

              {/* Exact Headline (SEO H1 preserved, heavy highlight box removed) */}
              <h1 className="text-[28px] sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-4">
                {isRu ? (
                  <>
                    Подбор иностранных работников в Украину: специалисты из Азии{' '}
                    <span className="text-emerald-700 whitespace-nowrap">«под ключ»</span>
                  </>
                ) : (
                  <>
                    Підбір іноземних працівників в Україну: фахівці з Азії{' '}
                    <span className="text-emerald-700 whitespace-nowrap">«під ключ»</span>
                  </>
                )}
              </h1>

              {/* Exact Subtitle */}
              <p className="text-sm sm:text-base lg:text-[17px] text-slate-700 leading-relaxed font-medium mb-6">
                {isRu 
                  ? 'Стабильная смена с горизонтом год и дольше, а не до следующего увольнения. Тестовый заказ от 3 работников. Сварщики, операторы ЧПУ, складские и аграрные работники с документами на ваше предприятие. Пакет под ключ от $500 за работника со всеми документами — это не комиссия и не процент от зарплаты; финальный расчет после приезда и выхода человека на работу.'
                  : 'Стабільна зміна з горизонтом рік і довше, а не до наступного звільнення. Тестове замовлення від 3 працівників. Зварювальники, оператори ЧПК, складські та аграрні працівники з документами на ваше підприємство. Пакет під ключ від $500 за працівника з усіма документами — це не комісія і не відсоток від зарплати; фінальний розрахунок після приїзду і виходу людини на роботу.'
                }
              </p>

              {/* CTAs placed immediately above the fold */}
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-4">
                <a 
                  href={isRu ? '/ru/kalkulyator' : '/calculator'} 
                  className="inline-flex items-center justify-center min-h-[48px] rounded-xl font-bold text-sm px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-900/15 transition-all hover:-translate-y-0.5 text-center cursor-pointer"
                >
                  {isRu ? 'Рассчитать предварительную стоимость' : 'Розрахувати попередню вартість'}
                </a>
                <a 
                  href="#catalog" 
                  className="inline-flex items-center justify-center min-h-[48px] rounded-xl font-bold text-sm px-5 py-3 bg-white text-slate-900 border border-slate-300 hover:border-emerald-600 hover:text-emerald-800 transition-all shadow-xs gap-2 text-center"
                >
                  <span>{isRu ? 'Каталог кандидатов' : 'Каталог кандидатів'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Direct Contacts Row */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-6 text-sm font-bold">
                <a href={CONTACTS.phoneHref} className="inline-flex items-center gap-1.5 text-slate-900 hover:text-emerald-700 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{CONTACTS.phoneDisplay}</span>
                </a>
                <a href={CONTACTS.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a href={CONTACTS.emailHref} className="inline-flex items-center gap-1.5 text-slate-700 hover:text-emerald-700 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-slate-500" />
                  <span>{CONTACTS.email}</span>
                </a>
              </div>

              {/* 3 Compact Trust Points (below CTAs, crisp icons instead of emojis) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full">
                <div className="bg-white/90 p-3 rounded-xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <SearchCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <strong className="text-xs text-slate-900 font-bold leading-snug">
                      {isRu ? 'Сначала проверяем запрос' : 'Спочатку перевіряємо запит'}
                    </strong>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {isRu 
                      ? 'Оцениваем вакансию и наличие кандидатов. Если не сможем закрыть запрос, говорим об этом до подписания договора.'
                      : 'Оцінюємо вакансію та наявність кандидатів. Якщо не зможемо закрити запит, кажемо про це до підписання договору.'
                    }
                  </p>
                </div>

                <div className="bg-white/90 p-3 rounded-xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <strong className="text-xs text-slate-900 font-bold leading-snug">
                      {isRu ? 'Прозрачная смета до договора' : 'Прозорий кошторис до договору'}
                    </strong>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {isRu
                      ? 'Показываем пакет под ключ со всеми документами и месячные расходы отдельными строками. Небольшой вход запускает заказ, финальный расчет после приезда и выхода работника на работу.'
                      : 'Показуємо пакет під ключ з усіма документами та місячні витрати окремими рядками. Невеликий вхід запускає замовлення, фінальний розрахунок після приїзду і виходу працівника на роботу.'
                    }
                  </p>
                </div>

                <div className="bg-white/90 p-3 rounded-xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <RefreshCw className="w-4 h-4 text-emerald-700 shrink-0" />
                    <strong className="text-xs text-slate-900 font-bold leading-snug">
                      {isRu ? 'Бесплатная замена' : 'Безкоштовна заміна'}
                    </strong>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {isRu
                      ? 'Если работник не соответствует согласованным профессиональным требованиям, заменяем бесплатно. Условия фиксируем на консультации и в договоре.'
                      : 'Якщо працівник не відповідає узгодженим професійним вимогам, замінюємо безкоштовно. Умови фіксуємо на консультації і в договорі.'
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Right: 4-Profession Mosaic Cluster */}
            <div className="w-full lg:w-[48%]">
              <div className="relative bg-white p-3 sm:p-4 rounded-3xl border border-slate-200 shadow-xl">
                
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                  
                  {/* Profession 1: Welder */}
                  <div className="relative rounded-2xl overflow-hidden h-44 sm:h-56 group border border-slate-200 shadow-xs">
                    <Image 
                      src="/workers/welder_jasur_29.jpg" 
                      alt={isRu ? 'Сварщик за работой' : 'Зварювальник за роботою'} 
                      fill
                      priority
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent"></div>
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <span className="inline-flex items-center gap-1.5 bg-slate-900/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg border border-slate-700 max-w-full truncate">
                        <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{isRu ? 'Сварщики' : 'Зварювальники'}</span>
                      </span>
                      <span className="text-amber-300 font-mono text-[10px] font-bold tracking-wide px-1 sm:px-0">ISO 9606-1</span>
                    </div>
                  </div>

                  {/* Profession 2: Construction */}
                  <div className="relative rounded-2xl overflow-hidden h-44 sm:h-56 group border border-slate-200 shadow-xs">
                    <Image 
                      src="/workers/builder_ilkhom_34.jpg" 
                      alt={isRu ? 'Строители и арматурщики' : 'Будівельники та арматурники'} 
                      fill
                      priority
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent"></div>
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <span className="inline-flex items-center gap-1.5 bg-slate-900/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg border border-slate-700 max-w-full truncate">
                        <HardHat className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{isRu ? 'Строительство' : 'Будівництво'}</span>
                      </span>
                      <span className="text-emerald-300 font-mono text-[10px] font-bold tracking-wide px-1 sm:px-0">
                        {isRu ? '180 кг/час' : '180 кг/год'}
                      </span>
                    </div>
                  </div>

                  {/* Profession 3: Warehouse */}
                  <div className="relative rounded-2xl overflow-hidden h-44 sm:h-56 group border border-slate-200 shadow-xs">
                    <Image 
                      src="/workers/forklift_driver.jpg" 
                      alt={isRu ? 'Складские рабочие и карщики' : 'Складські робітники та карщики'} 
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent"></div>
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <span className="inline-flex items-center gap-1.5 bg-slate-900/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg border border-slate-700 max-w-full truncate">
                        <Package className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">Склад / WMS</span>
                      </span>
                      <span className="text-slate-200 font-mono text-[10px] font-bold tracking-wide px-1 sm:px-0">
                        {isRu ? 'Штабелеры' : 'Штабелери'}
                      </span>
                    </div>
                  </div>

                  {/* Profession 4: CNC Operator */}
                  <div className="relative rounded-2xl overflow-hidden h-44 sm:h-56 group border border-slate-200 shadow-xs">
                    <Image 
                      src="/workers/cnc_hasan.jpg" 
                      alt={isRu ? 'Операторы ЧПУ' : 'Оператори ЧПК'} 
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent"></div>
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <span className="inline-flex items-center gap-1.5 bg-slate-900/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg border border-slate-700 max-w-full truncate">
                        <Cpu className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{isRu ? 'Производство' : 'Виробництво'}</span>
                      </span>
                      <span className="text-amber-300 font-mono text-[10px] font-bold tracking-wide px-1 sm:px-0">
                        {isRu ? 'ЧПУ станки' : 'ЧПК верстати'}
                      </span>
                    </div>
                  </div>

                </div>

                {/* Bottom Timing Summary Bar */}
                <div className="mt-3 p-3 bg-slate-900 rounded-xl flex flex-wrap items-center justify-between gap-2 text-white font-bold text-xs tracking-wide">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    <span>
                      {isRu ? 'Сроки зависят от страны отбора' : 'Строки залежать від країни відбору'}
                    </span>
                  </div>
                  <span className="text-amber-300 font-mono text-[11px]">
                    {isRu ? 'Узбекистан 20–45 дней' : 'Узбекистан 20–45 днів'}
                  </span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      <QuotaBookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </>
  );
}
