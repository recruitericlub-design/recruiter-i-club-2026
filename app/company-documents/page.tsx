import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACTS } from '@/lib/siteFacts';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Документи компанії та договір',
  description: 'Що Recruiter I Club надає роботодавцю для перевірки до підписання договору: реквізити, проєкт договору, кошторис і умови заміни.',
  alternates: { canonical: 'https://www.recruiter-i.club/company-documents', languages: { 'uk-UA': 'https://www.recruiter-i.club/company-documents', 'ru-UA': 'https://www.recruiter-i.club/ru/dokumenty-kompanii', 'x-default': 'https://www.recruiter-i.club/company-documents' } },
});

const DOCUMENTS = [
  'реквізити сторони договору для перевірки вашим юристом і бухгалтерією',
  'проєкт договору з умовами оплати, гарантійним періодом і порядком заміни працівника',
  'індивідуальний кошторис, де пакет під ключ з усіма документами та місячні витрати показані окремими рядками',
  'перелік документів, які потрібні від вашого підприємства для дозволу на роботу',
  'графік етапів за обраною країною: відбір, дозвіл, віза, приїзд і вихід на роботу',
];

export default function CompanyDocumentsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 space-y-8 text-slate-700 leading-relaxed">
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Документи компанії та договір</h1>
        <p>
          Ми не публікуємо скани документів на сайті. Повний пакет для перевірки надаємо роботодавцю
          до підписання договору, щоб ваш юрист міг спокійно його переглянути.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Що ви отримаєте до підписання</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          {DOCUMENTS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Як влаштована оплата</h2>
        <p>
          Пакет під ключ становить від $500 за працівника з усіма документами: невеликий вхід запускає замовлення, далі етапи за процесом, фінальний розрахунок після приїзду і виходу людини на роботу.
          Державний збір і документи вже всередині пакета під ключ, зверху їх не додаємо. Окремо в кошторисі зарплата з податками, житло і місячні витрати.
          Попередню оцінку двох відомих складових можна порахувати в{' '}
          <Link href="/calculator" className="underline font-semibold text-blue-700">калькуляторі</Link>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Гарантія і заміна</h2>
        <p>
          Гарантійний період і порядок заміни працівника фіксуються в договорі до підписання.
          Строк приїзду заміни залежить від країни, документів і наявності кандидатів,
          тому ми не обіцяємо прибуття за фіксовані години.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Запитати документи</h2>
        <p>
          Напишіть на{' '}
          <a href={CONTACTS.emailHref} className="underline font-semibold text-blue-700">{CONTACTS.email}</a>,
          зателефонуйте за номером{' '}
          <a href={CONTACTS.phoneHref} className="underline font-semibold text-blue-700">{CONTACTS.phoneDisplay}</a>{' '}
          або напишіть у{' '}
          <a href={CONTACTS.whatsappHref} target="_blank" rel="noreferrer" className="underline font-semibold text-emerald-700">WhatsApp</a>.
          Вкажіть назву підприємства і професію, яка потрібна, так менеджер одразу підготує релевантний пакет.
        </p>
      </section>
    </div>
  );
}
