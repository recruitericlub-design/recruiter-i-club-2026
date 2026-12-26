import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACTS } from '@/lib/siteFacts';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Політика конфіденційності',
  description: 'Як Recruiter I Club обробляє дані з форм сайту: склад даних, мета, зберігання та права користувача.',
  alternates: { canonical: 'https://www.recruiter-i.club/privacy', languages: { 'uk-UA': 'https://www.recruiter-i.club/privacy', 'ru-UA': 'https://www.recruiter-i.club/ru/konfidencialnost', 'x-default': 'https://www.recruiter-i.club/privacy' } },
});

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 space-y-8 text-slate-700 leading-relaxed">
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Політика конфіденційності</h1>
        <p className="text-sm text-slate-500">
          Ця сторінка пояснює, які дані ми отримуємо через форми сайту і навіщо вони потрібні.
        </p>
      </div>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Які дані ми отримуємо</h2>
        <p>
          Коли ви надсилаєте заявку, ми отримуємо дані, які ви самі вказали у формі: назву підприємства,
          ім’я, телефон, місто, професію, кількість працівників, бажану дату виходу, зручний спосіб зв’язку
          та email, якщо ви його залишили. Якщо заявка надіслана зі сторінки кандидата або калькулятора,
          до неї додається цей контекст, щоб менеджер не перепитував те, що ви вже обрали.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Навіщо ми їх використовуємо</h2>
        <p>
          Дані потрібні, щоб відповісти на заявку, уточнити задачу, підготувати попередній розрахунок
          і, якщо ви вирішите працювати далі, підготувати договір. Ми не продаємо контактні дані
          і не передаємо їх третім особам для реклами.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Згода</h2>
        <p>
          Форма заявки надсилається лише після того, як ви позначили згоду на обробку даних.
          Якщо ви не згодні, не надсилайте форму, а зателефонуйте нам або напишіть на email.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Дані кандидатів</h2>
        <p>
          Матеріали кандидатів, зокрема досьє та відео практичних тестів, ми передаємо роботодавцям
          лише в обсязі, потрібному для оцінки запиту. Публічні картки кандидатів не містять паспортних даних.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Ваші права</h2>
        <p>
          Ви можете попросити уточнити, виправити або видалити ваші дані, а також відкликати згоду
          на їх обробку. Для цього напишіть на{' '}
          <a href={CONTACTS.emailHref} className="underline font-semibold text-blue-700">{CONTACTS.email}</a>{' '}
          або зателефонуйте за номером{' '}
          <a href={CONTACTS.phoneHref} className="underline font-semibold text-blue-700">{CONTACTS.phoneDisplay}</a>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Документи компанії</h2>
        <p>
          Реквізити сторони договору та документи компанії надаємо до підписання договору.
          Перелік того, що ви отримаєте для перевірки, зібрано на сторінці{' '}
          <Link href="/company-documents" className="underline font-semibold text-blue-700">документів компанії</Link>.
        </p>
      </section>
    </div>
  );
}
