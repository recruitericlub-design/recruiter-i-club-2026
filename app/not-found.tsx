'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, Search, PhoneCall, Users } from 'lucide-react';

export default function NotFound() {
  const pathname = usePathname();
  const isRu = pathname?.startsWith('/ru');
  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-slate-50 px-4 py-16">
      <div className="max-w-xl w-full text-center bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 font-mono font-black text-3xl mb-6">404</div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">{isRu ? 'Страница не найдена' : 'Сторінку не знайдено'}</h1>
        <h2 className="text-sm sm:text-base font-normal text-slate-600 mb-8 leading-relaxed">{isRu ? 'Возможно, материал переместили или ссылка устарела. Выберите нужное направление или свяжитесь с нами:' : 'Можливо, матеріал було переміщено або посилання застаріло. Виберіть потрібний напрямок або зв\'яжіться з нами:'}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-left">
          <Link href={isRu ? '/ru#catalog' : '/#catalog'} className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-amber-500/50 hover:bg-amber-50/30 transition-all text-slate-800 group">
            <Users className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform" />
            <div><div className="text-xs font-bold text-slate-900">{isRu ? 'Каталог кандидатов' : 'Каталог кандидатів'}</div><div className="text-[11px] text-slate-500">{isRu ? 'Профессии и навыки кандидатов' : 'Професії та навички кандидатів'}</div></div>
          </Link>
          <Link href={isRu ? '/ru/blog' : '/blog'} className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-amber-500/50 hover:bg-amber-50/30 transition-all text-slate-800 group">
            <Search className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
            <div><div className="text-xs font-bold text-slate-900">{isRu ? 'База знаний и блог' : 'База знань і блог'}</div><div className="text-[11px] text-slate-500">{isRu ? 'Документы, стоимость и сроки' : 'Документи, вартість і строки'}</div></div>
          </Link>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href={isRu ? '/ru' : '/'} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors min-h-[44px]"><ArrowLeft className="w-4 h-4" />{isRu ? 'На главную' : 'На головну'}</Link>
          <Link href={isRu ? '/ru/kontakty' : '/contacts'} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 font-semibold text-sm transition-colors min-h-[44px]">{isRu ? 'Контакты' : 'Контакти'}</Link>
          <a href="tel:+380739475324" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors shadow-sm min-h-[44px]"><PhoneCall className="w-4 h-4" /><span>+380 (73) 947-53-24</span></a>
        </div>
      </div>
    </div>
  );
}
