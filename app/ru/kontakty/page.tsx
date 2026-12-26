import type { Metadata } from 'next';
import LeadCta from '@/components/LeadCta';
import { CONTACTS } from '@/lib/siteFacts';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Контакты Recruiter I Club',
  description: 'Контакты Recruiter I Club для работодателей: телефон +380 (73) 947-53-24, WhatsApp, почта b2b@recruiter-i.club и форма заявки на подбор иностранных работников.',
  alternates: {
    canonical: 'https://www.recruiter-i.club/ru/kontakty',
    languages: {
      'uk-UA': 'https://www.recruiter-i.club/contacts',
      'ru-UA': 'https://www.recruiter-i.club/ru/kontakty',
      'x-default': 'https://www.recruiter-i.club/contacts',
    },
  },
  openGraph: { title: 'Контакты Recruiter I Club', description: 'Телефон, WhatsApp, почта и форма заявки для работодателей.', url: 'https://www.recruiter-i.club/ru/kontakty', siteName: 'Recruiter I Club', locale: 'ru_UA', type: 'website' },
});

export default function RuContactsPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <header className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">Для работодателей</p>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-tight">Контакты Recruiter I Club</h1>
        <p className="text-base text-slate-700 leading-relaxed">Напишите профессию, количество людей и город предприятия. Менеджер подтвердит маршрут, зарплату, срок и точную смету после анкеты и консультации.</p>
      </header>
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a href={CONTACTS.phoneHref} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-emerald-400 transition"><span className="block text-xs font-bold uppercase text-slate-500">Телефон</span><span className="block mt-2 text-xl font-black text-slate-900">{CONTACTS.phoneDisplay}</span></a>
        <a href={CONTACTS.whatsappHref} target="_blank" rel="noreferrer" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-emerald-400 transition"><span className="block text-xs font-bold uppercase text-slate-500">Мессенджер</span><span className="block mt-2 text-xl font-black text-emerald-700">WhatsApp</span></a>
        <a href={CONTACTS.emailHref} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:border-emerald-400 transition"><span className="block text-xs font-bold uppercase text-slate-500">Почта</span><span className="block mt-2 text-xl font-black text-slate-900 break-all">{CONTACTS.email}</span></a>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"><span className="block text-xs font-bold uppercase text-slate-500">Офис и юридический адрес</span><span className="block mt-2 text-lg font-black text-slate-900">Запорожье, ул. Узбекистанская, 1, кв. 11</span></div>
      </section>
      <LeadCta locale="ru" source="contacts_ru" title="Оставить заявку на подбор" text="Предприятие, профессия, количество, город и контакт. Заявка сохраняется сразу, детали зарплаты и жилья можно добавить вторым необязательным шагом." />
    </main>
  );
}
