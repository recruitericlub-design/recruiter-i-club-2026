'use client';

import React, { useState } from 'react';
import type { PartnerLocale } from '@/lib/partnerPages';

const TEXT = {
  en: {
    title: 'Apply as a partner agency',
    intro: 'Tell us who you are and how many candidates are really ready. We check the licence first, then talk about a test order.',
    country: 'Agency country', agency: 'Agency name', licence: 'Licence type and number',
    website: 'Agency website', professions: 'Professions you can supply',
    ready: 'How many candidates are really ready', timelines: 'Your realistic timelines',
    payment: 'Who pays and at what stage', contact: 'Contact person',
    whatsapp: 'WhatsApp number', email: 'Email',
    consent: 'I agree that Recruiter I Club may contact our agency about partnership.',
    submit: 'Send partner application', sending: 'Sending...',
    error: 'Please fill the required fields marked with *. Licence, professions, ready candidates, WhatsApp and email help us answer faster.',
    failed: 'Could not send. Write to b2b@recruiter-i.club or WhatsApp +380 (73) 947-53-24.',
    successTitle: 'Application received.',
    success: 'Thank you. We will check the licence and reply on WhatsApp or email. If candidates are ready for a test order from three people, say so in your first message.',
    countries: ['Uzbekistan', 'India', 'Azerbaijan', 'Other'],
  },
  ru: {
    title: 'Заявка партнерского агентства',
    intro: 'Расскажите, кто вы и сколько кандидатов реально готово. Сначала проверяем лицензию, потом говорим о тестовом заказе.',
    country: 'Страна агентства', agency: 'Название агентства', licence: 'Тип лицензии и номер',
    website: 'Сайт агентства', professions: 'Профессии, которые можете поставлять',
    ready: 'Сколько кандидатов реально готово', timelines: 'Ваши реальные сроки',
    payment: 'Кто платит и на каком этапе', contact: 'Контактное лицо',
    whatsapp: 'Номер WhatsApp', email: 'Email',
    consent: 'Согласен, что Recruiter I Club свяжется с нашим агентством по партнерству.',
    submit: 'Отправить заявку агентства', sending: 'Отправляем...',
    error: 'Заполните обязательные поля со звездочкой. Лицензия, профессии, готовые кандидаты, WhatsApp и email помогают ответить быстрее.',
    failed: 'Не удалось отправить. Напишите на b2b@recruiter-i.club или в WhatsApp +380 (73) 947-53-24.',
    successTitle: 'Заявка получена.',
    success: 'Спасибо. Проверим лицензию и ответим в WhatsApp или по email. Если кандидаты готовы к тестовому заказу от трех человек, напишите это в первом сообщении.',
    countries: ['Узбекистан', 'Индия', 'Азербайджан', 'Другая страна'],
  },
} as const;

export default function PartnerAgencyForm({ locale, defaultCountry }: { locale: PartnerLocale; defaultCountry?: string }) {
  const t = TEXT[locale];
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error' | 'invalid'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setStatus('invalid');
      form.reportValidity();
      return;
    }
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) || '').trim();
    setStatus('sending');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'partner-agency',
          subject: '[partner-agency] Partner agency application',
          page: window.location.pathname,
          locale,
          country: get('country'),
          company: get('agency'),
          licence: get('licence'),
          agencyWebsite: get('agencyWebsite'),
          profession: get('professions'),
          headcount: get('readyCandidates'),
          timelines: get('timelines'),
          paymentTerms: get('paymentTerms'),
          name: get('contactPerson') || get('agency'),
          phone: get('whatsapp'),
          email: get('email'),
          consent: fd.get('consent') === 'on',
          website: get('website'),
          message: [
            '[partner-agency]',
            `Country: ${get('country')}`,
            `Agency: ${get('agency')}`,
            `Licence: ${get('licence')}`,
            get('agencyWebsite') ? `Website: ${get('agencyWebsite')}` : '',
            `Professions: ${get('professions')}`,
            `Ready candidates: ${get('readyCandidates')}`,
            `Timelines: ${get('timelines')}`,
            `Who pays and stage: ${get('paymentTerms')}`,
            `WhatsApp: ${get('whatsapp')}`,
            `Email: ${get('email')}`,
          ].filter(Boolean).join('. '),
        }),
      });
      if (!res.ok) throw new Error('send failed');
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: 'partner_agency_lead', source: 'partner-agency', locale, country: get('country') });
      setStatus('done');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  const input = 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100';
  const label = 'block text-sm font-bold text-slate-800 mb-1.5';

  if (status === 'done') {
    return (
      <section id="partner-form" className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
        <h2 className="text-2xl font-black text-slate-900">{t.successTitle}</h2>
        <p className="mt-3 text-slate-700 leading-relaxed">{t.success}</p>
      </section>
    );
  }

  return (
    <section id="partner-form" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{t.title}</h2>
      <p className="mt-3 text-slate-700 leading-relaxed">{t.intro}</p>
      <form onSubmit={onSubmit} noValidate className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={label} htmlFor="partner-country">{t.country} *</label>
          <select id="partner-country" name="country" required defaultValue={defaultCountry || ''} className={input}>
            <option value="" disabled>{locale === 'en' ? 'Choose country' : 'Выберите страну'}</option>
            {t.countries.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="partner-agency">{t.agency} *</label>
          <input id="partner-agency" name="agency" required className={input} autoComplete="organization" />
        </div>
        <div>
          <label className={label} htmlFor="partner-licence">{t.licence} *</label>
          <input id="partner-licence" name="licence" required className={input} placeholder={locale === 'en' ? 'MEA B-... / Uzbekistan licence No.' : 'Лицензия № ...'} />
        </div>
        <div>
          <label className={label} htmlFor="partner-website">{t.website}</label>
          <input id="partner-website" name="agencyWebsite" type="url" className={input} placeholder="https://" />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="partner-professions">{t.professions} *</label>
          <input id="partner-professions" name="professions" required className={input} placeholder={locale === 'en' ? 'Welders, builders, warehouse workers...' : 'Сварщики, строители, складские работники...'} />
        </div>
        <div>
          <label className={label} htmlFor="partner-ready">{t.ready} *</label>
          <input id="partner-ready" name="readyCandidates" required inputMode="numeric" className={input} placeholder="3, 10, 30..." />
        </div>
        <div>
          <label className={label} htmlFor="partner-timelines">{t.timelines} *</label>
          <input id="partner-timelines" name="timelines" required className={input} placeholder={locale === 'en' ? 'Ready in 2-3 weeks' : 'Готовы за 2-3 недели'} />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="partner-payment">{t.payment} *</label>
          <input id="partner-payment" name="paymentTerms" required className={input} placeholder={locale === 'en' ? 'Employer pays after permit, candidate pays travel...' : 'Работодатель платит после разрешения, кандидат платит дорогу...'} />
        </div>
        <div>
          <label className={label} htmlFor="partner-contact">{t.contact}</label>
          <input id="partner-contact" name="contactPerson" className={input} autoComplete="name" />
        </div>
        <div>
          <label className={label} htmlFor="partner-whatsapp">{t.whatsapp} *</label>
          <input id="partner-whatsapp" name="whatsapp" required type="tel" className={input} placeholder="+998..." autoComplete="tel" />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="partner-email">{t.email} *</label>
          <input id="partner-email" name="email" required type="email" className={input} placeholder="agency@example.com" autoComplete="email" />
        </div>
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <label className="sm:col-span-2 flex items-start gap-3 text-sm text-slate-700">
          <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 accent-emerald-600" />
          <span>{t.consent} *</span>
        </label>
        {status === 'invalid' && <p role="alert" className="sm:col-span-2 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm font-semibold text-amber-900">{t.error}</p>}
        {status === 'error' && <p role="alert" className="sm:col-span-2 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-semibold text-red-900">{t.failed}</p>}
        <button type="submit" disabled={status === 'sending'} className="sm:col-span-2 rounded-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-black text-sm px-6 py-4 transition cursor-pointer">
          {status === 'sending' ? t.sending : t.submit}
        </button>
      </form>
    </section>
  );
}
