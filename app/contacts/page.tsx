import type { Metadata } from 'next';
import LeadCta from '@/components/LeadCta';
import { CONTACTS } from '@/lib/siteFacts';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Контакти Recruiter I Club',
  description: 'Контакти Recruiter I Club для роботодавців: телефон +380 (73) 947-53-24, WhatsApp, пошта b2b@recruiter-i.club і форма заявки на підбір іноземних працівників.',
  alternates: {
    canonical: 'https://www.recruiter-i.club/contacts',
    languages: {
      'uk-UA': 'https://www.recruiter-i.club/contacts',
      'ru-UA': 'https://www.recruiter-i.club/ru/kontakty',
      'x-default': 'https://www.recruiter-i.club/contacts',
    },
  },
  openGraph: { title: 'Контакти Recruiter I Club', description: 'Телефон, WhatsApp, пошта і форма заявки для роботодавців.', url: 'https://www.recruiter-i.club/contacts', siteName: 'Recruiter I Club', locale: 'uk_UA', type: 'website' },
});

export default function ContactsPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <header className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">Для роботодавців</p>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-tight">Контакти Recruiter I Club</h1>
        <p className="text-base text-slate-700 leading-relaxed">Напишіть професію, кількість людей і місто підприємства. Менеджер підтвердить маршрут, зарплату, строк і точний кошторис після анкети та консультації.</p>
      </header>
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a href={CONTACTS.phoneHref} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-emerald-400 transition"><span className="block text-xs font-bold uppercase text-slate-500">Телефон</span><span className="block mt-2 text-xl font-black text-slate-900">{CONTACTS.phoneDisplay}</span></a>
        <a href={CONTACTS.whatsappHref} target="_blank" rel="noreferrer" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-emerald-400 transition"><span className="block text-xs font-bold uppercase text-slate-500">Месенджер</span><span className="block mt-2 text-xl font-black text-emerald-700">WhatsApp</span></a>
        <a href={CONTACTS.emailHref} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-emerald-400 transition"><span className="block text-xs font-bold uppercase text-slate-500">Пошта</span><span className="block mt-2 text-xl font-black text-slate-900 break-all">{CONTACTS.email}</span></a>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"><span className="block text-xs font-bold uppercase text-slate-500">Офіс та юридична адреса</span><span className="block mt-2 text-lg font-black text-slate-900">Запоріжжя, вул. Узбекистанська, 1, кв. 11</span></div>
      </section>
      <LeadCta source="contacts_ua" title="Залишити заявку на підбір" text="Підприємство, професія, кількість, місто і контакт. Заявка зберігається одразу, деталі зарплати і житла можна додати другим необов’язковим кроком." />
    </main>
  );
}
