import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACTS } from '@/lib/siteFacts';
import { normalizeMetadata } from '@/lib/seo';

export const metadata: Metadata = normalizeMetadata({
  title: 'Политика конфиденциальности Recruiter I Club',
  description: 'Как Recruiter I Club обрабатывает данные из форм сайта: состав данных, цель обработки, хранение, защита и права пользователя.',
  alternates: {
    canonical: 'https://www.recruiter-i.club/ru/konfidencialnost',
    languages: {
      'uk-UA': 'https://www.recruiter-i.club/privacy',
      'ru-UA': 'https://www.recruiter-i.club/ru/konfidencialnost',
      'x-default': 'https://www.recruiter-i.club/privacy',
    },
  },
  openGraph: {
    title: 'Политика конфиденциальности Recruiter I Club',
    description: 'Как мы обрабатываем, храним и защищаем данные из форм заявок на сайте Recruiter I Club.',
    url: 'https://www.recruiter-i.club/ru/konfidencialnost',
    siteName: 'Recruiter I Club',
    locale: 'ru_UA',
    type: 'website',
  },
});

export default function RuPrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-14 space-y-8 text-slate-700 leading-relaxed">
      <nav className="text-xs text-slate-500">
        <Link href="/ru" className="hover:text-emerald-700">Главная</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-700 font-semibold">Политика конфиденциальности</span>
      </nav>

      <header className="space-y-3 border-b border-slate-200 pb-6">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Политика конфиденциальности
        </h1>
        <p className="text-sm text-slate-500">
          Эта страница объясняет, какие данные мы получаем через формы сайта Recruiter I Club, как их используем и как вы можете управлять ими.
        </p>
      </header>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-slate-900">1. Какие данные мы получаем</h2>
        <p>
          Когда вы отправляете заявку работодателя, мы получаем сведения, которые вы указали самостоятельно:
          название предприятия, требуемую профессию и количество работников, имя контактного лица, телефон,
          город предприятия, желаемую дату выхода, удобный способ связи и email (если вы его оставили),
          а также дополнительные детали о графике, зарплате или жилье, если вы заполнили второй шаг формы.
        </p>
        <p>
          Если заявка отправлена из калькулятора или карточки кандидата, к ней добавляется этот контекст,
          чтобы менеджер не переспрашивал параметры, которые вы уже выбрали. При обращении через партнерскую
          форму мы получаем данные агентства: страну, название, контактное лицо, WhatsApp или email,
          специализации и комментарий.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-slate-900">2. Зачем мы используем эти данные</h2>
        <p>
          Данные используются исключительно для обработки вашего обращения: связи с вами удобным способом,
          уточнения задачи, проверки доступности маршрута и кандидатов, подготовки индивидуальной сметы
          и, при вашем решении о сотрудничестве, подготовки проекта договора.
        </p>
        <p>
          Мы не продаем контактные данные, не передаем их сторонним брокерам и не используем их для чужих
          рекламных рассылок.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-slate-900">3. Согласие на обработку</h2>
        <p>
          Заявка отправляется только после того, как вы подтвердили согласие на обработку данных в форме.
          Если вы не хотите передавать данные через форму на сайте, вы можете напрямую позвонить нам или
          написать в WhatsApp либо на электронную почту.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-slate-900">4. Данные кандидатов</h2>
        <p>
          Материалы кандидатов, включая резюме и видео практических тестов (Trade Test), передаются
          работодателю только в объеме, необходимом для оценки квалификации под конкретный запрос.
          Публичные карточки на сайте не содержат паспортных и иных чувствительных персональных данных.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-slate-900">5. Хранение и защита данных</h2>
        <p>
          Переданные данные хранятся в защищенной CRM-системе с ограниченным доступом только для уполномоченных
          сотрудников Recruiter I Club в течение срока, необходимого для обработки заявки, ведения проекта или
          выполнения требований законодательства.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-bold text-slate-900">6. Ваши права</h2>
        <p>
          Вы вправе в любой момент запросить сведения о хранящихся у нас данных, попросить уточнить,
          исправить или удалить их, а также отозвать согласие на обработку. Для этого напишите на{' '}
          <a href={CONTACTS.emailHref} className="underline font-semibold text-emerald-700 hover:text-emerald-800">{CONTACTS.email}</a>{' '}
          или позвоните по номеру{' '}
          <a href={CONTACTS.phoneHref} className="underline font-semibold text-emerald-700 hover:text-emerald-800">{CONTACTS.phoneDisplay}</a>.
        </p>
      </section>

      <section className="space-y-2.5 pt-2 border-t border-slate-200">
        <h2 className="text-xl font-bold text-slate-900">7. Документы компании</h2>
        <p>
          Реквизиты стороны договора, документы компании и проект договора предоставляем до подписания.
          Подробнее об этом — на странице{' '}
          <Link href="/ru/dokumenty-kompanii" className="underline font-semibold text-emerald-700 hover:text-emerald-800">
            документов компании и договора
          </Link>
          . Также доступна{' '}
          <Link href="/privacy" className="underline font-semibold text-emerald-700 hover:text-emerald-800">
            украинская версия политики
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
