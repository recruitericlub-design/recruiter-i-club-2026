// Shared public facts for conversion surfaces. Keep repeated claims here so
// pages do not drift apart. Anything not confirmed here must be worded as
// confirmed during consultation, in the estimate or in the contract.
export const CONTACTS = {
  phoneDisplay: '+380 (73) 947-53-24',
  phoneHref: 'tel:+380739475324',
  whatsappHref: 'https://wa.me/380739475324',
  email: 'b2b@recruiter-i.club',
  emailHref: 'mailto:b2b@recruiter-i.club',
};

// Public price is a turnkey package per worker with all documents.
// It is not agency commission: the company's own margin is only what
// remains after expenses and is never labelled publicly. State fees
// and document costs are inside the package, never added on top.
export const TURNKEY_PACKAGE_FROM_USD = 500;
export const TURNKEY_NOTE_UK =
  'Пакет під ключ від $500 за працівника з усіма документами — це не комісія і не відсоток від зарплати. Невеликий вхід запускає замовлення і пошук, далі етапи за процесом, фінальний розрахунок після приїзду і виходу людини на роботу. Точний пакет після анкети і консультації.';
export const TURNKEY_NOTE_RU =
  'Пакет под ключ от $500 за работника со всеми документами — это не комиссия и не процент от зарплаты. Небольшой вход запускает заказ и поиск, дальше этапы по процессу, финальный расчет после приезда и выхода человека на работу. Точный пакет после анкеты и консультации.';
export const SITE_UPDATED_ISO = '2026-12-21';

// Work-permit state fee by permit term. The exact amount depends on the
// subsistence minimum on the filing date and is confirmed before signing.
export const WORK_PERMIT_FEES = [
  { id: 'up-to-6-months', label: 'Дозвіл до 6 місяців', labelRu: 'Разрешение до 6 месяцев', feeUah: 9984 },
  { id: '6-to-12-months', label: 'Дозвіл від 6 місяців до 1 року', labelRu: 'Разрешение 6 мес. до 1 года', feeUah: 16640 },
  { id: '1-to-2-years', label: 'Дозвіл від 1 до 2 років', labelRu: 'Разрешение от 1 до 2 лет', feeUah: 26624 },
] as const;

export type CountryRouteStatus = 'active' | 'check';

export interface CountryFact {
  slug: string;
  name: string;
  flag: string;
  status: CountryRouteStatus;
  statusLabel: string;
  timing: string;
  salaryRange: string;
  salaryNote: string;
  routeNote: string;
  nameRu: string;
  statusLabelRu: string;
  timingRu: string;
  salaryRangeRu: string;
}

// Active routes use contract-to-first-shift planning ranges. Nepal and
// Philippines stay indexable for search demand, but they are not sold as
// routine active corridors. Their legal route is checked under a request.
export const COUNTRY_FACTS: CountryFact[] = [
  {
    slug: 'uzbekistan',
    name: 'Узбекистан',
    flag: '🇺🇿',
    status: 'active',
    statusLabel: 'Активний маршрут',
    timing: '20–45 днів',
    salaryRange: 'від $900',
    salaryNote: 'Очікуваний дохід працівника. Gross, net, графік і житло підтверджуємо в кошторисі.',
    routeNote: 'Безвізовий в’їзд не дає права працювати. Потрібні дозвіл на роботу і посвідка на тимчасове проживання.',
    nameRu: 'Узбекистан',
    statusLabelRu: 'Активный маршрут',
    timingRu: '20–45 дней',
    salaryRangeRu: 'от $900',
  },
  {
    slug: 'india',
    name: 'Індія',
    flag: '🇮🇳',
    status: 'active',
    statusLabel: 'Активний маршрут',
    timing: '8–13 тижнів',
    salaryRange: 'від $550–$600 (загальні роботи)',
    salaryNote: 'Практичний поріг очікуваного доходу для загальних робіт; кваліфіковані професії (зварювальники, ЧПК) вищі. Точну суму, графік, переробки і житло підтверджуємо під вакансію.',
    routeNote: 'Після дозволу на роботу кандидат подається на робочу візу D-04. Консульський строк не контролює агенція.',
    nameRu: 'Индия',
    statusLabelRu: 'Активный маршрут',
    timingRu: '8–13 недель',
    salaryRangeRu: 'от $550–$600 (общие работы)',
  },
  {
    slug: 'bangladesh',
    name: 'Бангладеш',
    flag: '🇧🇩',
    status: 'active',
    statusLabel: 'Активний маршрут',
    timing: '8–14 тижнів',
    salaryRange: 'підтверджуємо під вакансію',
    salaryNote: 'Очікуваний дохід залежить від професії, графіка, житла і маршруту. Точну цифру даємо в кошторисі.',
    routeNote: 'Візовий маршрут із транзитом. Плануйте групу заздалегідь, а не під дату, яка вже горить.',
    nameRu: 'Бангладеш',
    statusLabelRu: 'Активный маршрут',
    timingRu: '8–14 недель',
    salaryRangeRu: 'подтверждаем под вакансию',
  },
  {
    slug: 'nepal',
    name: 'Непал',
    flag: '🇳🇵',
    status: 'check',
    statusLabel: 'Маршрут перевіряємо під запит',
    timing: 'підтверджуємо після перевірки маршруту',
    salaryRange: 'підтверджуємо після перевірки маршруту',
    salaryNote: 'Не обіцяємо зарплату і строк до перевірки легального виїзду саме на роботу в Україну.',
    routeNote: 'Залиште заявку. Перевіримо поточний маршрут і запропонуємо найближчу доступну країну, строк і кошторис.',
    nameRu: 'Непал',
    statusLabelRu: 'Маршрут проверяем под запрос',
    timingRu: 'подтверждаем после проверки маршрута',
    salaryRangeRu: 'подтверждаем после проверки маршрута',
  },
  {
    slug: 'philippines',
    name: 'Філіппіни',
    flag: '🇵🇭',
    status: 'check',
    statusLabel: 'Маршрут перевіряємо під запит',
    timing: 'підтверджуємо після перевірки маршруту',
    salaryRange: 'підтверджуємо після перевірки маршруту',
    salaryNote: 'Не обіцяємо зарплату і строк до юридичної перевірки легального виїзду саме на роботу в Україну.',
    routeNote: 'Залиште заявку. Перевіримо поточний маршрут і запропонуємо найближчу доступну країну, строк і кошторис.',
    nameRu: 'Филиппины',
    statusLabelRu: 'Маршрут проверяем под запрос',
    timingRu: 'подтверждаем после проверки маршрута',
    salaryRangeRu: 'подтверждаем после проверки маршрута',
  },
];

export const ACTIVE_COUNTRY_FACTS = COUNTRY_FACTS.filter((country) => country.status === 'active');

export const TIMELINE_NOTE_UK =
  'Планові строки від договору до першої зміни: Узбекистан 20–45 днів, Індія 8–13 тижнів, Бангладеш 8–14 тижнів. Непал і Філіппіни перевіряємо під конкретний запит і пропонуємо доступну альтернативу.';

export const GUARANTEE_NOTE_UK =
  'Безкоштовна заміна, якщо працівник не відповідає узгодженим професійним вимогам. Умови заміни фіксуємо на консультації і в договорі до підписання.';

export const MINIMUM_NOTE_UK =
  'Тестове замовлення від 3 працівників, перші замовлення зазвичай 3–8 людей. Точну кількість під професію і країну підтверджуємо під час аудиту запиту.';

export const SALARY_BASIS_NOTE_UK =
  'Суми на сайті показують очікуваний дохід працівника, а не повну вартість для роботодавця. У кошторисі окремо фіксуємо gross, net, години, переробки, житло, харчування, транспорт і податки.';
