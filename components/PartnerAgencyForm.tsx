'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Send } from 'lucide-react';
import type { PartnerLocale } from '@/lib/partnerPages';

const TEXT = {
  en: {
    step1Badge: 'Step 1 of 2',
    step2Badge: 'Step 2 of 2',
    title: 'Apply as a partner agency',
    introStep1: 'Share a few basic details so we can get acquainted and discuss current employer requests in Ukraine.',
    introStep2: 'Tell us a little more about the candidates you can supply — this helps us match your agency with active employer orders faster.',
    country: 'Agency country',
    chooseCountry: 'Choose country',
    agency: 'Agency name',
    contactPerson: 'Contact person',
    contactChannel: 'WhatsApp or Email',
    contactPlaceholder: '+998... or agency@example.com',
    consent: 'I agree that Recruiter I Club may contact our agency about partnership according to the ',
    privacyLabel: 'privacy policy',
    next: 'Next',
    loadingNext: 'Continuing...',
    professions: 'Professions you can supply',
    professionsPlaceholder: 'Welders, builders, warehouse workers, factory staff...',
    ready: 'How many candidates are really ready (optional)',
    readyPlaceholder: '3, 10, 30...',
    timelines: 'Your realistic timelines (optional)',
    timelinesPlaceholder: 'Ready in 2–3 weeks',
    website: 'Agency website (optional)',
    comment: 'Comment (optional)',
    commentPlaceholder: 'Languages spoken, current regions, or any questions for our team',
    submit: 'Send partner application',
    sending: 'Sending...',
    skipStep2: 'Finish without extra details',
    step1Error: 'Please fill in country, agency name, contact person, WhatsApp or email, and confirm consent.',
    step2Error: 'Please enter the professions you can supply (or finish without extra details below).',
    failed: 'Could not send right now. Write to b2b@recruiter-i.club or WhatsApp +380 (73) 947-53-24.',
    successTitle: 'Application received.',
    success: 'Thank you. We will review your details and reply on WhatsApp or email to discuss cooperation terms individually.',
    countries: ['Uzbekistan', 'India', 'Azerbaijan', 'Other'],
  },
  ru: {
    step1Badge: 'Шаг 1 из 2',
    step2Badge: 'Шаг 2 из 2',
    title: 'Заявка партнерского агентства',
    introStep1: 'Оставьте базовые контакты агентства — познакомимся и обсудим актуальные запросы предприятий Украины индивидуально.',
    introStep2: 'Уточните детали по вашим кандидатам — это поможет быстрее подобрать подходящие заказы от работодателей.',
    country: 'Страна агентства',
    chooseCountry: 'Выберите страну',
    agency: 'Название агентства',
    contactPerson: 'Контактное лицо',
    contactChannel: 'WhatsApp или Email',
    contactPlaceholder: '+998... или agency@example.com',
    consent: 'Согласен на связь с нашим агентством по вопросам партнерства согласно ',
    privacyLabel: 'политике конфиденциальности',
    next: 'Далее',
    loadingNext: 'Переход...',
    professions: 'Профессии, которые можете поставлять',
    professionsPlaceholder: 'Сварщики, строители, складские и производственные работники...',
    ready: 'Сколько кандидатов реально готово (необязательно)',
    readyPlaceholder: '3, 10, 30...',
    timelines: 'Ваши реальные сроки (необязательно)',
    timelinesPlaceholder: 'Готовы за 2–3 недели',
    website: 'Сайт агентства (необязательно)',
    comment: 'Комментарий (необязательно)',
    commentPlaceholder: 'Язык кандидатов, регионы отбора или любые вопросы к нашей команде',
    submit: 'Отправить заявку',
    sending: 'Отправляем...',
    skipStep2: 'Завершить без дополнительных деталей',
    step1Error: 'Заполните страну, название агентства, контактное лицо, WhatsApp или email и подтвердите согласие.',
    step2Error: 'Укажите профессии, которые можете поставлять (или завершите без дополнительных деталей ниже).',
    failed: 'Не удалось отправить. Напишите на b2b@recruiter-i.club или в WhatsApp +380 (73) 947-53-24.',
    successTitle: 'Заявка получена.',
    success: 'Спасибо. Мы свяжемся с вами в WhatsApp или по email, чтобы познакомиться и индивидуально обсудить условия сотрудничества.',
    countries: ['Узбекистан', 'Индия', 'Азербайджан', 'Другая страна'],
  },
} as const;

export default function PartnerAgencyForm({ locale, defaultCountry }: { locale: PartnerLocale; defaultCountry?: string }) {
  const t = TEXT[locale];
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [attemptedStep1, setAttemptedStep1] = useState(false);
  const [attemptedStep2, setAttemptedStep2] = useState(false);
  const [leadId, setLeadId] = useState('');
  const [dealId, setDealId] = useState('');

  const [formData, setFormData] = useState({
    country: defaultCountry || '',
    agency: '',
    contactPerson: '',
    contactChannel: '',
    consent: false,
    professions: '',
    readyCandidates: '',
    timelines: '',
    agencyWebsite: '',
    comment: '',
    website: '',
  });

  const set = (patch: Partial<typeof formData>) => setFormData((prev) => ({ ...prev, ...patch }));

  const splitContact = (raw: string) => {
    const trimmed = raw.trim();
    if (trimmed.includes('@')) {
      return { email: trimmed, phone: '' };
    }
    return { email: '', phone: trimmed };
  };

  async function handleStep1(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAttemptedStep1(true);
    setErrorMsg('');

    if (
      !formData.country.trim() ||
      !formData.agency.trim() ||
      !formData.contactPerson.trim() ||
      !formData.contactChannel.trim() ||
      !formData.consent
    ) {
      setErrorMsg(t.step1Error);
      return;
    }

    const { email, phone } = splitContact(formData.contactChannel);
    setStatus('sending');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'partner-agency',
          subject: '[partner-agency] Partner agency application',
          page: typeof window !== 'undefined' ? window.location.pathname : '',
          locale,
          stage: 1,
          country: formData.country.trim(),
          company: formData.agency.trim(),
          name: formData.contactPerson.trim(),
          phone,
          email,
          preferredContact: email ? 'email' : 'whatsapp',
          consent: formData.consent,
          website: formData.website,
          message: [
            '[partner-agency] Stage 1',
            `Country: ${formData.country.trim()}`,
            `Agency: ${formData.agency.trim()}`,
            `Contact: ${formData.contactPerson.trim()}`,
            email ? `Email: ${email}` : `WhatsApp: ${phone}`,
          ].join('. '),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error('stage1 failed');

      setLeadId(data.leadId || '');
      setDealId(data.dealId || '');
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: 'partner_agency_lead_step1', source: 'partner-agency', locale, country: formData.country });

      // Silently advance to Step 2 without a "Thank you / sent" screen.
      setStatus('idle');
      setStep(2);
    } catch {
      setStatus('error');
      setErrorMsg(t.failed);
    }
  }

  async function handleStep2(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAttemptedStep2(true);
    setErrorMsg('');

    if (!formData.professions.trim()) {
      setErrorMsg(t.step2Error);
      return;
    }

    const { email, phone } = splitContact(formData.contactChannel);
    setStatus('sending');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'partner-agency',
          subject: '[partner-agency] Partner agency application',
          page: typeof window !== 'undefined' ? window.location.pathname : '',
          locale,
          stage: 2,
          leadId,
          dealId,
          country: formData.country.trim(),
          company: formData.agency.trim(),
          name: formData.contactPerson.trim(),
          phone,
          email,
          preferredContact: email ? 'email' : 'whatsapp',
          profession: formData.professions.trim(),
          headcount: formData.readyCandidates.trim(),
          timelines: formData.timelines.trim(),
          agencyWebsite: formData.agencyWebsite.trim(),
          comment: formData.comment.trim(),
          consent: formData.consent,
          website: formData.website,
          message: [
            `[partner-agency] Stage 2 (attach to ${dealId || leadId || 'stage1'})`,
            `Country: ${formData.country.trim()}`,
            `Agency: ${formData.agency.trim()}`,
            `Contact: ${formData.contactPerson.trim()}`,
            email ? `Email: ${email}` : `WhatsApp: ${phone}`,
            `Professions: ${formData.professions.trim()}`,
            formData.readyCandidates.trim() ? `Ready candidates: ${formData.readyCandidates.trim()}` : '',
            formData.timelines.trim() ? `Timelines: ${formData.timelines.trim()}` : '',
            formData.agencyWebsite.trim() ? `Website: ${formData.agencyWebsite.trim()}` : '',
            formData.comment.trim() ? `Comment: ${formData.comment.trim()}` : '',
          ]
            .filter(Boolean)
            .join('. '),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error('stage2 failed');

      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: 'partner_agency_lead', source: 'partner-agency', locale, country: formData.country });
      setStatus('done');
    } catch {
      setStatus('error');
      setErrorMsg(t.failed);
    }
  }

  const input =
    'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100';
  const label = 'block text-sm font-bold text-slate-800 mb-1.5';

  if (status === 'done') {
    return (
      <section id="partner-form" className="scroll-mt-24 rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-2">
          <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
          <h2 className="text-2xl font-black text-slate-900">{t.successTitle}</h2>
        </div>
        <p className="mt-2 text-slate-700 leading-relaxed">{t.success}</p>
      </section>
    );
  }

  return (
    <section id="partner-form" className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{t.title}</h2>
        <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-bold text-slate-700">
          <span>{step === 1 ? t.step1Badge : t.step2Badge}</span>
        </span>
      </div>

      {/* Subtle 2-step progress bar */}
      <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden" aria-hidden="true">
        <div
          className={`h-full rounded-full bg-emerald-600 transition-all duration-300 ${step === 1 ? 'w-1/2' : 'w-full'}`}
        />
      </div>

      <p className="mt-4 text-slate-700 leading-relaxed">{step === 1 ? t.introStep1 : t.introStep2}</p>

      {step === 1 ? (
        <form onSubmit={handleStep1} noValidate className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="website"
            value={formData.website}
            onChange={(e) => set({ website: e.target.value })}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />
          <div>
            <label className={label} htmlFor="partner-country">{t.country} *</label>
            <select
              id="partner-country"
              name="country"
              value={formData.country}
              aria-invalid={attemptedStep1 && !formData.country.trim()}
              onChange={(e) => set({ country: e.target.value })}
              className={input}
            >
              <option value="" disabled>{t.chooseCountry}</option>
              {t.countries.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className={label} htmlFor="partner-agency">{t.agency} *</label>
            <input
              id="partner-agency"
              name="agency"
              value={formData.agency}
              aria-invalid={attemptedStep1 && !formData.agency.trim()}
              onChange={(e) => set({ agency: e.target.value })}
              className={input}
              autoComplete="organization"
            />
          </div>
          <div>
            <label className={label} htmlFor="partner-contact">{t.contactPerson} *</label>
            <input
              id="partner-contact"
              name="contactPerson"
              value={formData.contactPerson}
              aria-invalid={attemptedStep1 && !formData.contactPerson.trim()}
              onChange={(e) => set({ contactPerson: e.target.value })}
              className={input}
              autoComplete="name"
            />
          </div>
          <div>
            <label className={label} htmlFor="partner-channel">{t.contactChannel} *</label>
            <input
              id="partner-channel"
              name="contactChannel"
              value={formData.contactChannel}
              aria-invalid={attemptedStep1 && !formData.contactChannel.trim()}
              onChange={(e) => set({ contactChannel: e.target.value })}
              className={input}
              placeholder={t.contactPlaceholder}
            />
          </div>

          <label className="sm:col-span-2 flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
            <input
              name="consent"
              type="checkbox"
              checked={formData.consent}
              aria-invalid={attemptedStep1 && !formData.consent}
              onChange={(e) => set({ consent: e.target.checked })}
              className="mt-1 h-4 w-4 accent-emerald-600"
            />
            <span>
              {t.consent}
              <Link
                href={locale === 'ru' ? '/ru/konfidencialnost' : '/privacy'}
                target="_blank"
                className="underline font-semibold text-emerald-700 hover:text-emerald-800"
              >
                {t.privacyLabel}
              </Link>
              . *
            </span>
          </label>

          {errorMsg && (
            <p role="alert" className="sm:col-span-2 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm font-semibold text-amber-900">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="sm:col-span-2 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-sm px-6 py-3.5 shadow-md transition inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{status === 'sending' ? t.loadingNext : t.next}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      ) : (
        <form onSubmit={handleStep2} noValidate className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={label} htmlFor="partner-professions">{t.professions} *</label>
            <input
              id="partner-professions"
              name="professions"
              value={formData.professions}
              aria-invalid={attemptedStep2 && !formData.professions.trim()}
              onChange={(e) => set({ professions: e.target.value })}
              className={input}
              placeholder={t.professionsPlaceholder}
            />
          </div>
          <div>
            <label className={label} htmlFor="partner-ready">{t.ready}</label>
            <input
              id="partner-ready"
              name="readyCandidates"
              inputMode="numeric"
              value={formData.readyCandidates}
              onChange={(e) => set({ readyCandidates: e.target.value })}
              className={input}
              placeholder={t.readyPlaceholder}
            />
          </div>
          <div>
            <label className={label} htmlFor="partner-timelines">{t.timelines}</label>
            <input
              id="partner-timelines"
              name="timelines"
              value={formData.timelines}
              onChange={(e) => set({ timelines: e.target.value })}
              className={input}
              placeholder={t.timelinesPlaceholder}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={label} htmlFor="partner-website">{t.website}</label>
            <input
              id="partner-website"
              name="agencyWebsite"
              type="url"
              value={formData.agencyWebsite}
              onChange={(e) => set({ agencyWebsite: e.target.value })}
              className={input}
              placeholder="https://"
            />
          </div>
          <div className="sm:col-span-2">
            <label className={label} htmlFor="partner-comment">{t.comment}</label>
            <textarea
              id="partner-comment"
              name="comment"
              rows={3}
              value={formData.comment}
              onChange={(e) => set({ comment: e.target.value })}
              className={input}
              placeholder={t.commentPlaceholder}
            />
          </div>

          {errorMsg && (
            <p role="alert" className="sm:col-span-2 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm font-semibold text-amber-900">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="sm:col-span-2 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-sm px-6 py-3.5 shadow-md transition inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{status === 'sending' ? t.sending : t.submit}</span>
          </button>
          <button
            type="button"
            onClick={() => setStatus('done')}
            className="sm:col-span-2 min-h-[40px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-4 py-2 transition cursor-pointer"
          >
            {t.skipStep2}
          </button>
        </form>
      )}
    </section>
  );
}
