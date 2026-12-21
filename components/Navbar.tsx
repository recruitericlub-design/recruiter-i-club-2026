'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Menu, X, UserCheck, Phone, MessageSquare, Mail } from 'lucide-react';
import QuotaBookingModal from './QuotaBookingModal';
import BrandLogo from './BrandLogo';
import { CONTACTS } from '@/lib/siteFacts';
import { equivalentPath } from '@/lib/languagePairs';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();
  const isRu = pathname?.startsWith('/ru');
  const isEn = pathname === '/partners' || pathname?.startsWith('/partners/');
  const isPartner = isEn || pathname?.startsWith('/ru/partneram');

  const navLinks = isEn
    ? [
        { name: 'Partners', href: '/partners' },
        { name: 'Uzbekistan', href: '/partners/uzbekistan' },
        { name: 'India', href: '/partners/india' },
        { name: 'Azerbaijan', href: '/partners/azerbaijan' },
      ]
    : pathname?.startsWith('/ru/partneram')
    ? [
        { name: 'Партнерам', href: '/ru/partneram' },
        { name: 'Узбекистан', href: '/ru/partneram/uzbekistan' },
        { name: 'Индия', href: '/ru/partneram/indiya' },
        { name: 'Азербайджан', href: '/ru/partneram/azerbaydzhan' },
        { name: 'Контакты', href: '/ru/kontakty' },
      ]
    : isRu
    ? [
        { name: 'Профессии', href: '/ru/professii' },
        { name: 'Страны', href: '/ru/strany' },
        { name: 'Стоимость', href: '/ru/stoimost' },
        { name: 'Процесс и документы', href: '/ru/razreshenie-na-rabotu-inostrantsu' },
        { name: 'Команда', href: '/ru/o-kompanii' },
        { name: 'Контакты', href: '/ru/kontakty' },
      ]
    : [
        { name: 'Професії', href: '/professions' },
        { name: 'Країни', href: '/countries' },
        { name: 'Вартість', href: '/calculator' },
        { name: 'Процес і документи', href: '/documents/work-permit' },
        { name: 'Команда', href: '/about' },
        { name: 'Контакти', href: '/contacts' },
      ];

  if (pathname?.startsWith('/portal')) return null;

  return (
    <>
      <div className="bg-slate-900 border-b border-slate-800 text-[11px] text-slate-300 py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <span className="hidden md:inline text-slate-300">
            {isEn
              ? 'For licensed partner agencies: workers to Ukraine legally, direct employment, test order from three.'
              : isRu
              ? 'Подбор иностранных работников для предприятий Украины. Документы компании предоставляем до подписания договора.'
              : 'Підбір іноземних працівників для підприємств України. Документи компанії надаємо до підписання договору.'}
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href={CONTACTS.phoneHref} className="inline-flex items-center gap-1.5 text-slate-100 hover:text-white font-semibold">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              {CONTACTS.phoneDisplay}
            </a>
            <a href={CONTACTS.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 font-semibold">
              <MessageSquare className="w-3.5 h-3.5" />
              WhatsApp
            </a>
            <a href={CONTACTS.emailHref} className="hidden sm:inline-flex items-center gap-1.5 text-slate-200 hover:text-white font-semibold">
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              {CONTACTS.email}
            </a>
            <Link href="/portal" className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-semibold">
              <UserCheck className="w-3.5 h-3.5" />
              {isRu ? 'Кабинет работодателя' : 'Кабінет роботодавця'}
            </Link>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-3">
            <BrandLogo variant="dark" />

            <nav className="hidden lg:flex items-center gap-1" aria-label={isRu ? 'Основная навигация' : 'Основна навігація'}>
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                      isActive ? 'text-blue-700 bg-blue-50' : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <Link
                href={isPartner ? '#partner-form' : isRu ? '/ru/kalkulyator' : '/calculator'}
                className="px-4 py-2.5 rounded-xl border border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold text-xs whitespace-nowrap transition"
              >
                {isEn ? 'Apply as partner' : pathname?.startsWith('/ru/partneram') ? 'Заявка агентства' : isRu ? 'Рассчитать стоимость' : 'Розрахувати вартість'}
              </Link>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>{isEn ? 'WhatsApp us' : isRu ? 'Отправить заявку' : 'Надіслати заявку'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold">
                <Link href={isPartner ? '/partners' : equivalentPath(pathname, 'uk')} hrefLang={isPartner ? 'en' : 'uk-UA'} className={`px-2.5 py-1 rounded-lg transition ${isEn || (!isPartner && !isRu) ? 'bg-white shadow-xs text-blue-700 font-black' : 'text-slate-500 hover:text-slate-900'}`}>
                  {isPartner ? 'EN' : 'UA'}
                </Link>
                <Link href={isPartner ? '/ru/partneram' : equivalentPath(pathname, 'ru')} hrefLang="ru-UA" className={`px-2.5 py-1 rounded-lg transition ${isRu ? 'bg-white shadow-xs text-blue-700 font-black' : 'text-slate-500 hover:text-slate-900'}`}>
                  RU
                </Link>
              </div>
            </div>

            <div className="flex lg:hidden items-center gap-2">
              {isPartner ? (
                <a href="#partner-form" className="px-3.5 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs">{isEn ? 'Apply' : 'Заявка'}</a>
              ) : (
                <button onClick={() => setIsModalOpen(true)} className="px-3.5 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs">
                  {isRu ? 'Заявка' : 'Заявка'}
                </button>
              )}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isRu ? 'Меню' : 'Меню'}
                aria-expanded={isMobileMenuOpen}
                className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-1 shadow-xl">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <div className="flex flex-wrap gap-x-4 gap-y-2 px-4 py-1 text-sm font-semibold">
                <a href={CONTACTS.phoneHref} className="text-slate-800">{CONTACTS.phoneDisplay}</a>
                <a href={CONTACTS.whatsappHref} target="_blank" rel="noreferrer" className="text-emerald-700">WhatsApp</a>
                <a href={CONTACTS.emailHref} className="text-slate-800">{CONTACTS.email}</a>
              </div>
              <div className="flex items-center justify-between px-4 py-1">
                <span className="text-xs font-bold text-slate-600">{isRu ? 'Язык:' : 'Мова:'}</span>
                <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold">
                  <Link href={equivalentPath(pathname, 'uk')} hrefLang="uk-UA" onClick={() => setIsMobileMenuOpen(false)} className={`px-3 py-1 rounded-md ${!isRu ? 'bg-white text-blue-700 font-black' : 'text-slate-500'}`}>UA</Link>
                  <Link href={equivalentPath(pathname, 'ru')} hrefLang="ru-UA" onClick={() => setIsMobileMenuOpen(false)} className={`px-3 py-1 rounded-md ${isRu ? 'bg-white text-blue-700 font-black' : 'text-slate-500'}`}>RU</Link>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsModalOpen(true);
                }}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md cursor-pointer"
              >
                {isRu ? 'Отправить заявку' : 'Надіслати заявку'}
              </button>
            </div>
          </div>
        )}
      </header>

      <QuotaBookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} source="header" />
    </>
  );
}
