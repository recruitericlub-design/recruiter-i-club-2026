export type PartnerLocale = 'en' | 'ru';
export type PartnerCountrySlug = 'uzbekistan' | 'india' | 'azerbaijan';

export interface PartnerCountry {
  slug: PartnerCountrySlug;
  ruSlug: string;
  name: Record<PartnerLocale, string>;
  status: Record<PartnerLocale, string>;
  salary: Record<PartnerLocale, string>;
  timing: Record<PartnerLocale, string>;
  intro: Record<PartnerLocale, string>;
  points: Record<PartnerLocale, string[]>;
  licence: Record<PartnerLocale, string>;
}

export const PARTNER_COUNTRIES: PartnerCountry[] = [
  {
    slug: 'uzbekistan',
    ruSlug: 'uzbekistan',
    name: { en: 'Uzbekistan', ru: 'Узбекистан' },
    status: { en: 'Active route, first priority', ru: 'Активный маршрут, первый приоритет' },
    salary: { en: 'from $900 per month', ru: 'от $900 в месяц' },
    timing: { en: '20-45 days for a standard order', ru: '20-45 дней на обычный заказ' },
    intro: {
      en: 'Uzbek builders and general workers are our strongest route into Ukraine. Shared working language with Ukrainian foremen, familiar construction norms and ready brigades make adaptation faster. We are looking for licensed agencies that test skills properly and tell candidates the truth about Ukraine, salary, region and housing before anyone travels.',
      ru: 'Строители и разнорабочие из Узбекистана наш самый сильный маршрут в Украину. Общая рабочая мова с украинскими мастерами, похожие строительные нормы и готовые бригады ускоряют адаптацию. Ищем лицензированные агентства, которые честно тестируют навыки и до выезда говорят кандидату правду про Украину, зарплату, регион и жилье.',
    },
    points: {
      en: [
        'Salary expectation from $900 per month. Below that, a good Uzbek worker will choose another country.',
        'Standard timing is 20-45 days. A 21 day case happened under ideal conditions, it is not a promise for every order.',
        'Skills are tested and interviewed in the candidate native language before the employer sees the person.',
        'Our own person meets the group in Chisinau, Moldova, and helps with the onward route to Ukraine.',
        'Housing standard is maximum four people per room, with kitchen, shower and toilet.',
      ],
      ru: [
        'Ожидаемый доход от $900 в месяц. Дешевле хороший узбекский работник выберет другую страну.',
        'Обычный срок 20-45 дней. Кейс за 21 день был при идеальных условиях, это не обещание на каждый заказ.',
        'Навыки тестируем и собеседование ведем на родном языке кандидата до показа работодателю.',
        'Свой человек встречает группу в Кишиневе и помогает с дальнейшим маршрутом в Украину.',
        'Стандарт жилья максимум четверо в комнате, кухня, душ и туалет.',
      ],
    },
    licence: {
      en: 'We check the agency licence in the Uzbekistan Migration Agency registry: name, address, director and status must match. No licence shown, no money discussion.',
      ru: 'Проверяем лицензию агентства по реестру Миграционного агентства Узбекистана: название, адрес, директор и статус должны совпадать. Без показанной лицензии разговоров о деньгах нет.',
    },
  },
  {
    slug: 'india',
    ruSlug: 'indiya',
    name: { en: 'India', ru: 'Индия' },
    status: { en: 'Active route', ru: 'Активный маршрут' },
    salary: { en: '$550-600 per month for general work', ru: '$550-600 в месяц за общие работы' },
    timing: { en: '8-13 weeks for a standard order', ru: '8-13 недель на обычный заказ' },
    intro: {
      en: 'Indian workers fit Ukrainian production, warehouses and packing lines well when the group has an English-speaking senior who helps the foreman. We work only with properly registered recruiting agents and candidates who agree to a specific job, salary, region and housing before we propose them to an employer.',
      ru: 'Работники из Индии хорошо заходят на украинское производство, склады и упаковку, когда в группе есть англоязычный старший для связи с мастером. Работаем только с правильно зарегистрированными рекрутинговыми агентами и кандидатами, которые согласились на конкретную работу, зарплату, регион и жилье до предложения работодателю.',
    },
    points: {
      en: [
        'General work starts around $550-600 per month. Skilled trades are priced by profession, not by the general rate.',
        'Standard timing is 8-13 weeks, including the work permit and the D-04 work visa stage.',
        'One English-speaking senior in the group is cheaper and calmer than paying a language premium for every worker.',
        'Warning from practice: a three-month work permit can expire before the visa appointment. We normally start with a six-month permit.',
        'No tourist visa instead of a work visa. The candidate knows it is Ukraine, not Europe instead of Ukraine.',
      ],
      ru: [
        'Общие работы от $550-600 в месяц. Квалифицированные профессии считаем по профессии, а не по общей ставке.',
        'Обычный срок 8-13 недель, включая разрешение на работу и этап рабочей визы D-04.',
        'Один англоязычный старший в группе дешевле и спокойнее, чем переплата за язык каждому работнику.',
        'Предупреждение из практики: разрешение на три месяца может истечь раньше записи в визовый центр. Обычно начинаем с разрешения на шесть месяцев.',
        'Никакой туристической визы вместо рабочей. Кандидат знает, что едет в Украину, а не в Европу вместо Украины.',
      ],
    },
    licence: {
      en: 'India partner check is strict: MEA registration certificate, B-number format, Active status on eMigrate. No MEA registration, no partnership, however nice the website looks.',
      ru: 'Проверка партнера из Индии строгая: регистрационный сертификат MEA, номер формата B-..., статус Active на eMigrate. Без регистрации MEA партнерства нет, каким бы красивым ни был сайт.',
    },
  },
  {
    slug: 'azerbaijan',
    ruSlug: 'azerbaydzhan',
    name: { en: 'Azerbaijan', ru: 'Азербайджан' },
    status: { en: 'Test direction, no mass flow promise', ru: 'Тестовое направление, без обещания массового потока' },
    salary: { en: 'builder $900-1000, qualified $1100-1300 per month', ru: 'строитель $900-1000, квалифицированный $1100-1300 в месяц' },
    timing: { en: 'Timing confirmed per test group', ru: 'Срок подтверждаем по тестовой группе' },
    intro: {
      en: 'Azerbaijan is a test direction for us, and we say it plainly. Salaries at home are higher than in India, and workers usually choose Russia or Turkey. Ukraine can work only with a clearly higher salary, legal direct employment, housing and a safe region. We start with a small test group and honest numbers.',
      ru: 'Азербайджан для нас тестовое направление, говорим прямо. Зарплаты дома выше индийских, а работники привыкли выбирать Россию и Турцию. Украина сработает только при заметно большей зарплате, легальном прямом оформлении, жилье и безопасном регионе. Начинаем с небольшой тестовой группы и честных цифр.',
    },
    points: {
      en: [
        'Test salary level: general worker and builder $900-1000, qualified welder, monolith worker, tiler or electrician $1100-1300 per month.',
        'Below $900 we do not sell Azerbaijan as a mass route. That level does not beat the home market plus the war risk.',
        'Strong fits: construction and finishing, welders, electricians, drivers, cooks, logistics and production.',
        'Safe regions only. We refuse dangerous and frontline orders, for every country.',
        'No mass flow promise. First a test order from three people, then we look at real retention and employer feedback.',
      ],
      ru: [
        'Тестовый уровень зарплаты: разнорабочий и строитель $900-1000, квалифицированный сварщик, монолитчик, плиточник или электрик $1100-1300 в месяц.',
        'Ниже $900 Азербайджан как массовый маршрут не продаем. Этот уровень не перекрывает домашний рынок и военный риск.',
        'Сильные профессии: строительство и отделка, сварщики, электрики, водители, повара, логистика и производство.',
        'Только безопасные регионы. Опасные и прифронтовые заказы отказываем по всем странам.',
        'Массовый поток не обещаем. Сначала тестовый заказ от трех человек, потом смотрим реальное удержание и отзыв работодателя.',
      ],
    },
    licence: {
      en: 'We check agency registration, who pays and at what stage, and whether candidates are real. Agencies selling a Europe promise instead of Ukraine are not our partners.',
      ru: 'Проверяем регистрацию агентства, кто платит и на каком этапе, и реальные ли кандидаты. Агентства, продающие обещание Европы вместо Украины, не наши партнеры.',
    },
  },
];

export function partnerCountryBySlug(slug: string, locale: PartnerLocale): PartnerCountry | undefined {
  return PARTNER_COUNTRIES.find((c) => (locale === 'en' ? c.slug === slug : c.ruSlug === slug));
}

export function partnerHubPath(locale: PartnerLocale): string {
  return locale === 'en' ? '/partners' : '/ru/partneram';
}

export function partnerCountryPath(country: PartnerCountry, locale: PartnerLocale): string {
  return locale === 'en' ? `/partners/${country.slug}` : `/ru/partneram/${country.ruSlug}`;
}

export const PARTNER_PAIRS: [string, string][] = [
  ['/partners', '/ru/partneram'],
  ...PARTNER_COUNTRIES.map((c): [string, string] => [`/partners/${c.slug}`, `/ru/partneram/${c.ruSlug}`]),
];
