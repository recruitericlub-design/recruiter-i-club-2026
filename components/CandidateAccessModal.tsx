'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, ShieldCheck, CheckCircle2, Send } from 'lucide-react';
import { CONTACTS } from '@/lib/siteFacts';

interface CandidateAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidateName?: string;
  profession?: string;
}

const inputClass =
  'w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500';
const labelClass = 'block text-xs font-bold text-slate-200 mb-1.5';

export default function CandidateAccessModal({ isOpen, onClose, candidateName, profession }: CandidateAccessModalProps) {
  const pathname = usePathname();
  const isRu = pathname?.startsWith('/ru');
  const [form, setForm] = useState({
    company: '',
    name: '',
    phone: '',
    email: '',
    city: '',
    desiredStart: '',
    preferredContact: 'whatsapp',
    consent: false,
    website: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;
  const set = (patch: Partial<typeof form>) => setForm((p) => ({ ...p, ...patch }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consent) {
      setError(isRu ? 'Подтвердите согласие на обработку данных.' : 'Підтвердьте згоду на обробку даних.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          company: form.company,
          city: form.city,
          desiredStart: form.desiredStart,
          preferredContact: form.preferredContact,
          messenger: form.preferredContact,
          workersNeeded: '',
          industry: profession || '',
          specialization: profession || '',
          profession: profession || '',
          candidateName: candidateName || '',
          consent: form.consent,
          source: isRu ? 'candidate_access_modal_ru' : 'candidate_access_modal_ua',
          page: pathname || '',
          website: form.website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error('lead failed');
      setSubmitted(true);
    } catch {
      setError(
        isRu
          ? `Не удалось отправить запрос. Позвоните нам: ${CONTACTS.phoneDisplay}.`
          : `Не вдалося надіслати запит. Зателефонуйте нам: ${CONTACTS.phoneDisplay}.`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-amber-500/30 p-6 sm:p-8 shadow-2xl text-white my-auto">
        <button
          onClick={handleReset}
          aria-label={isRu ? 'Закрыть' : 'Закрити'}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div className="space-y-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                {isRu ? 'Запросить досье и видео кандидата' : 'Запросити досьє та відео кандидата'}
              </h3>
              {candidateName && (
                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-amber-300 font-semibold">
                  <span>{isRu ? 'Кандидат:' : 'Кандидат:'}</span>
                  <strong className="text-white">{candidateName}</strong>
                  {profession && <span className="text-slate-400">({profession})</span>}
                </div>
              )}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isRu
                ? 'Полные досье и видео Trade-Test передаем работодателям после уточнения запроса. Оставьте контакты предприятия, менеджер свяжется выбранным способом и объяснит следующие шаги.'
                : 'Повні досьє та відео Trade-Test передаємо роботодавцям після уточнення запиту. Залиште контакти підприємства, менеджер зв’яжеться обраним способом і пояснить наступні кроки.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={(e) => set({ website: e.target.value })}
                autoComplete="off"
                tabIndex={-1}
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>{isRu ? 'Название предприятия *' : 'Назва підприємства *'}</label>
                  <input required type="text" value={form.company} onChange={(e) => set({ company: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Ваше имя *' : 'Ваше ім’я *'}</label>
                  <input required type="text" value={form.name} onChange={(e) => set({ name: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Телефон *' : 'Телефон *'}</label>
                  <input required type="tel" placeholder="+380 ..." value={form.phone} onChange={(e) => set({ phone: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Город предприятия' : 'Місто підприємства'}</label>
                  <input type="text" value={form.city} onChange={(e) => set({ city: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Желаемая дата выхода' : 'Бажана дата виходу'}</label>
                  <input type="date" value={form.desiredStart} onChange={(e) => set({ desiredStart: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Удобный способ связи' : 'Зручний спосіб зв’язку'}</label>
                  <select value={form.preferredContact} onChange={(e) => set({ preferredContact: e.target.value })} className={inputClass}>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="telegram">Telegram</option>
                    <option value="phone">{isRu ? 'Звонок' : 'Дзвінок'}</option>
                    <option value="email">Email</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>{isRu ? 'Email (необязательно)' : 'Email (необов’язково)'}</label>
                  <input type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} className={inputClass} />
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={form.consent}
                  onChange={(e) => set({ consent: e.target.checked })}
                  className="mt-0.5 w-4 h-4 accent-amber-500"
                />
                <span>
                  {isRu ? 'Соглашаюсь с обработкой моих данных для ответа на запрос согласно ' : 'Погоджуюся з обробкою моїх даних для відповіді на запит згідно з '}
                  <Link href="/privacy" target="_blank" className="underline font-semibold text-amber-300">
                    {isRu ? 'политике конфиденциальности' : 'політикою конфіденційності'}
                  </Link>
                  .
                </span>
              </label>

              {error && <p className="text-xs font-semibold text-red-300">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{loading ? (isRu ? 'Отправка...' : 'Надсилання...') : isRu ? 'Отправить запрос' : 'Надіслати запит'}</span>
              </button>
              <p className="flex items-start gap-2 text-[11px] text-slate-400 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                {isRu
                  ? 'Персональные данные кандидатов передаем только в объеме, нужном для оценки запроса работодателя.'
                  : 'Персональні дані кандидатів передаємо лише в обсязі, потрібному для оцінки запиту роботодавця.'}
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black">{isRu ? 'Запрос принят' : 'Запит прийнято'}</h3>
            <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
              {isRu
                ? 'Менеджер свяжется с вами выбранным способом, уточнит запрос и передаст доступные материалы по кандидату.'
                : 'Менеджер зв’яжеться з вами обраним способом, уточнить запит і передасть доступні матеріали щодо кандидата.'}
            </p>
            <button onClick={handleReset} className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all">
              {isRu ? 'Закрыть' : 'Закрити'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
