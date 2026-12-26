'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, Phone, Mail, MapPin, Lock, CheckCircle2 } from 'lucide-react';
import BrandLogo from './BrandLogo';
import SlavaUkrainiBadge from './SlavaUkrainiBadge';
import { equivalentPath } from '@/lib/languagePairs';
import { equivalentPartnerPath } from '@/lib/partnerPages';

export default function Footer() {
  const pathname = usePathname();
  const isRu = pathname?.startsWith('/ru');
  const isEn = pathname === '/partners' || pathname?.startsWith('/partners/');
  const isPartner = isEn || pathname?.startsWith('/ru/partneram');

  if (pathname?.startsWith('/portal')) {
    return null;
  }
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-8">
          
          {/* Col 1 (2 cols on xl): Brand, Mission, Docs & Language Switcher */}
          <div className="md:col-span-2 lg:col-span-3 xl:col-span-2 space-y-4">
            <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
              <BrandLogo variant="light" decorative />
              <div className="hidden sm:block h-8 w-px bg-slate-800"></div>
              <SlavaUkrainiBadge size="md" withGlow />
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              {isEn
                ? 'Recruitment of foreign workers for Ukrainian production, construction, agro and logistics employers, with documents and arrival support. Partner agencies: Uzbekistan, India, Azerbaijan.'
                : isRu
                ? 'Подбор иностранных работников для промышленных, строительных, аграрных и логистических предприятий Украины с сопровождением документов и приезда.'
                : 'Підбір іноземних працівників для промислових, будівельних, аграрних та логістичних підприємств України із супроводом документів і приїзду.'
              }
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-[11px] font-bold">
              <span className="text-slate-500 uppercase tracking-wider">{isEn ? 'Partners:' : isRu ? 'Партнерам:' : 'Партнерам:'}</span>
              <Link href="/partners" hrefLang="en" className="text-emerald-300 hover:text-emerald-200">Partner agencies EN</Link>
              <Link href="/ru/partneram" hrefLang="ru-UA" className="text-emerald-300 hover:text-emerald-200">Партнерство для агентств</Link>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <Link href={isRu ? '/ru/dokumenty-kompanii' : '/company-documents'} className="px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-[11px] text-slate-200 hover:text-white transition-colors">
                {isEn ? 'Company documents & contract' : isRu ? 'Документы компании и договор' : 'Документи компанії та договір'}
              </Link>
              <Link href={isRu ? '/ru/konfidencialnost' : '/privacy'} className="px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-[11px] text-slate-200 hover:text-white transition-colors">
                {isEn ? 'Privacy policy' : isRu ? 'Политика конфиденциальности' : 'Політика конфіденційності'}
              </Link>
            </div>

            <div className="flex items-center gap-2 pt-1 text-xs font-bold">
              <span className="text-slate-500">{isEn ? 'Language:' : isRu ? 'Язык:' : 'Мова:'}</span>
              {isPartner ? (
                <>
                  <Link href={equivalentPartnerPath(pathname, 'en')} hrefLang="en" className={isEn ? 'text-white' : 'hover:text-white'}>EN</Link>
                  <span className="text-slate-600">|</span>
                  <Link href={equivalentPartnerPath(pathname, 'ru')} hrefLang="ru-UA" className={isRu ? 'text-white' : 'hover:text-white'}>RU</Link>
                </>
              ) : (
                <>
                  <Link href={equivalentPath(pathname, 'uk')} hrefLang="uk-UA" className={!isRu ? 'text-white' : 'hover:text-white'}>UA</Link>
                  <span className="text-slate-600">|</span>
                  <Link href={equivalentPath(pathname, 'ru')} hrefLang="ru-UA" className={isRu ? 'text-white' : 'hover:text-white'}>RU</Link>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-[11px] font-bold">
              <span className="text-slate-500 uppercase tracking-wider">{isEn ? 'Follow:' : isRu ? 'Мы в соцсетях:' : 'Ми в соцмережах:'}</span>
              <a href="https://www.linkedin.com/company/recruiter-i-club/" rel="me noopener" target="_blank" className="text-emerald-300 hover:text-emerald-200">LinkedIn</a>
              <a href="https://x.com/RecruiterIClub" rel="me noopener" target="_blank" className="text-emerald-300 hover:text-emerald-200">X</a>
              <a href="https://www.threads.com/@recruitericlub" rel="me noopener" target="_blank" className="text-emerald-300 hover:text-emerald-200">Threads</a>
              <a href="https://www.tiktok.com/@recruitericlub" rel="me noopener" target="_blank" className="text-emerald-300 hover:text-emerald-200">TikTok</a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-slate-200 font-semibold mb-4 uppercase tracking-wider text-[11px]">
              {isEn ? 'Sections' : isRu ? 'Разделы' : 'Розділи'}
            </h3>
            <ul className="space-y-2.5">
              <li><Link href={isEn ? '/partners' : isRu ? '/ru' : '/'} className="hover:text-white transition-colors">{isEn ? 'Partner hub' : isRu ? 'Главная' : 'Головна'}</Link></li>
              <li><Link href={isRu ? '/ru#catalog' : '/#catalog'} className="hover:text-white transition-colors">{isEn ? 'Candidate catalog' : isRu ? 'Каталог работников' : 'Каталог працівників'}</Link></li>
              <li><Link href={isRu ? '/ru/professii' : '/professions'} className="hover:text-white transition-colors">{isEn ? 'Professions' : isRu ? 'Профессии' : 'Професії'}</Link></li>
              <li><Link href={isRu ? '/ru/strany' : '/countries'} className="hover:text-white transition-colors">{isEn ? 'Source countries' : isRu ? 'Страны отбора' : 'Країни відбору'}</Link></li>
              <li><Link href={isRu ? '/ru/o-kompanii' : '/about'} className="hover:text-white transition-colors">{isEn ? 'Team & Founders' : isRu ? 'Команда и Основатели' : 'Команда та Засновники'}</Link></li>
              <li><Link href={isRu ? '/ru/trade-testy' : '/trade-tests'} className="hover:text-white transition-colors">Trade Tests ({isEn ? 'Video' : isRu ? 'Видео' : 'Відео'})</Link></li>
              <li><Link href={isRu ? '/ru/kontakty' : '/contacts'} className="hover:text-white transition-colors">{isEn ? 'Contacts' : isRu ? 'Контакты' : 'Контакти'}</Link></li>
              <li><Link href={isRu ? '/ru/blog' : '/blog'} className="hover:text-white transition-colors">{isEn ? 'Blog & Knowledge base' : isRu ? 'Блог & База знаний' : 'Блог & База знань'}</Link></li>
              <li><Link href={isRu ? '/ru/svarshchiki' : '/professions/zvaryuvalnyky-mig-mag'} className="hover:text-white transition-colors">{isEn ? 'Welders MIG/MAG' : isRu ? 'Сварщики MIG/MAG' : 'Зварювальники MIG/MAG'}</Link></li>
              <li><Link href={isRu ? '/ru/armaturniki-monolitshchiki' : '/professions/armaturnyky-monolitnyky'} className="hover:text-white transition-colors">{isEn ? 'Rebar and monolith crews' : isRu ? 'Арматурники и монолитчики' : 'Арматурники та монолітники'}</Link></li>
              <li><Link href={isRu ? '/ru/operatory-chpu' : '/professions/operatory-verstativ-chpk'} className="hover:text-white transition-colors">{isEn ? 'CNC operators' : isRu ? 'Операторы ЧПУ' : 'Оператори ЧПК'}</Link></li>
              <li><Link href={isRu ? '/ru/skladskie-rabotniki' : '/professions/skladski-robitnyky-fasuvalnyky'} className="hover:text-white transition-colors">{isEn ? 'Warehouse workers' : isRu ? 'Складские работники' : 'Складські робітники'}</Link></li>
            </ul>
          </div>

          {/* Col 3: Legal Documents & Industries */}
          <div>
            <h3 className="text-slate-200 font-semibold mb-4 uppercase tracking-wider text-[11px]">
              {isEn ? 'Documents & Sectors' : isRu ? 'Документы & Отрасли' : 'Документи & Галузі'}
            </h3>
            <ul className="space-y-2.5">
              <li><Link href={isRu ? '/ru/razreshenie-na-rabotu-inostrantsu' : '/documents/work-permit'} className="transition-colors text-emerald-400/90 hover:text-emerald-300 font-medium">{isEn ? 'Work permit (Ukraine)' : isRu ? 'Разрешение на работу (ГЦЗ)' : 'Дозвіл на роботу (ДЦЗ)'}</Link></li>
              <li><Link href={isRu ? '/ru/viza-d04' : '/documents/visa-d'} className="hover:text-white transition-colors">{isEn ? 'Work visa D-04' : isRu ? 'Рабочая виза D-04' : 'Робоча віза D-04'}</Link></li>
              <li><Link href={isRu ? '/ru/vid-na-zhitelstvo' : '/documents/vnzh'} className="hover:text-white transition-colors">{isEn ? 'Residence permit' : isRu ? 'Вид на жительство (ВНЖ)' : 'Посвідка на проживання (ВНЖ)'}</Link></li>
              <li className="pt-1 border-t border-slate-800"><Link href={isRu ? '/ru/proizvodstvo' : '/industries/vyrobnytstvo'} className="hover:text-white transition-colors">{isEn ? 'Factories & production' : isRu ? 'Заводы и производство' : 'Заводи та виробництво'}</Link></li>
              <li><Link href={isRu ? '/ru/logistika' : '/industries/lohistyka'} className="hover:text-white transition-colors">{isEn ? 'Warehouses & logistics' : isRu ? 'Склады и логистика' : 'Склади та логістика'}</Link></li>
              <li><Link href={isRu ? '/ru/stroitelstvo' : '/industries/budivnytstvo'} className="hover:text-white transition-colors">{isEn ? 'Construction & development' : isRu ? 'Строительство и девелопмент' : 'Будівництво та девелопмент'}</Link></li>
            </ul>
          </div>

          {/* Col 4: Donor Hubs / Partner Countries */}
          <div>
            <h3 className="text-slate-200 font-semibold mb-4 uppercase tracking-wider text-[11px]">
              {isEn ? 'Partner countries' : isRu ? 'Страны отбора' : 'Країни відбору'}
            </h3>
            <ul className="space-y-2.5">
              {isEn ? (
                <>
                  <li><Link href="/partners/uzbekistan" className="hover:text-white transition-colors">Uzbekistan (20–45 days)</Link></li>
                  <li><Link href="/partners/india" className="hover:text-white transition-colors">India (8–13 weeks)</Link></li>
                  <li><Link href="/partners/azerbaijan" className="hover:text-white transition-colors">Azerbaijan (test route)</Link></li>
                  <li><Link href="/countries/bangladesh" className="hover:text-white transition-colors">Bangladesh (Production)</Link></li>
                  <li><Link href="/countries/nepal" className="hover:text-white transition-colors">Nepal (checked on request)</Link></li>
                </>
              ) : (
                <>
                  <li><Link href={isRu ? '/ru/rabotniki-iz-uzbekistana' : '/countries/uzbekistan'} className="hover:text-white transition-colors">{isRu ? 'Узбекистан (20–45 дней)' : 'Узбекистан (20–45 днів)'}</Link></li>
                  <li><Link href={isRu ? '/ru/rabotniki-iz-indii' : '/countries/india'} className="hover:text-white transition-colors">{isRu ? 'Индия (Сварщики 6G, ЧПУ)' : 'Індія (Зварювальники 6G, ЧПК)'}</Link></li>
                  <li><Link href={isRu ? '/ru/rabotniki-iz-nepala' : '/countries/nepal'} className="hover:text-white transition-colors">{isRu ? 'Непал (маршрут проверяем)' : 'Непал (маршрут перевіряємо)'}</Link></li>
                  <li><Link href={isRu ? '/ru/rabotniki-iz-bangladesh' : '/countries/bangladesh'} className="hover:text-white transition-colors">{isRu ? 'Бангладеш (Производство)' : 'Бангладеш (Виробництво)'}</Link></li>
                  <li><Link href={isRu ? '/ru/rabotniki-iz-filippin' : '/countries/philippines'} className="hover:text-white transition-colors">{isRu ? 'Филиппины (маршрут проверяем)' : 'Філіппіни (маршрут перевіряємо)'}</Link></li>
                </>
              )}
            </ul>
          </div>

          {/* Col 5: Contacts */}
          <div>
            <h3 className="text-slate-200 font-semibold mb-4 uppercase tracking-wider text-[11px]">
              {isEn ? 'Contacts' : isRu ? 'Контакты' : 'Контакти'}
            </h3>
            <div className="space-y-3">
              <a 
                href="tel:+380739475324" 
                className="flex items-center gap-2 text-slate-200 hover:text-amber-400 font-bold text-xs transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>+380 (73) 947-53-24</span>
              </a>
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>{isEn ? 'Zaporizhzhia, 1 Uzbekistanska St., apt. 11, Ukraine' : isRu ? 'Запорожье, ул. Узбекистанская, 1, кв. 11' : 'Запоріжжя, вул. Узбекистанська, 1, кв. 11'}</span>
              </div>
              <a href="https://wa.me/380739475324" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-emerald-300 hover:text-emerald-200 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a href="mailto:b2b@recruiter-i.club" className="flex items-center gap-2 text-slate-200 hover:text-amber-300 font-semibold">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>b2b@recruiter-i.club</span>
              </a>
              <Link href={isRu ? '/ru/dokumenty-kompanii' : '/company-documents'} className="flex items-start gap-2 text-slate-300 hover:text-white">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{isEn ? 'Company documents provided before signing' : isRu ? 'Документы предоставляем до подписания договора' : 'Документи надаємо до підписання договору'}</span>
              </Link>
            </div>
          </div>

          {/* Col 6: Security / PIN Access */}
          <div>
            <h3 className="text-slate-200 font-semibold mb-4 uppercase tracking-wider text-[11px]">
              {isEn ? 'Employer account' : isRu ? 'Личный кабинет' : 'Особистий кабінет'}
            </h3>
            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-[11px]">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? 'Employer access' : isRu ? 'Доступ работодателя' : 'Доступ роботодавця'}</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                {isEn ? 'Sign in with your employer PIN code.' : isRu ? 'Вход по индивидуальному PIN-коду заказчика.' : 'Вхід за індивідуальним PIN-кодом замовника.'}
              </p>
              <Link 
                href="/portal" 
                className="block w-full text-center py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] transition-colors"
              >
                {isEn ? 'Open CRM' : isRu ? 'Войти в CRM' : 'Увійти в CRM'}
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div className="flex items-center gap-3 flex-wrap justify-center sm:justify-start">
            <SlavaUkrainiBadge size="sm" decorative />
            <p>© 2026 <strong className="font-bold text-slate-300">Recruiter I Club</strong>.{' '}{isEn ? 'All rights reserved.' : isRu ? 'Все права защищены.' : 'Всі права захищені.'}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href={isRu ? '/ru/konfidencialnost' : '/privacy'} className="hover:text-white">{isEn ? 'Privacy policy' : isRu ? 'Политика конфиденциальности' : 'Політика конфіденційності'}</Link>
            <Link href={isRu ? '/ru/dokumenty-kompanii' : '/company-documents'} className="hover:text-white">{isEn ? 'Company documents' : isRu ? 'Документы компании' : 'Документи компанії'}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
