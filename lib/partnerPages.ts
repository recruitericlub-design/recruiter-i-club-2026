export type PartnerLocale = 'en' | 'ru';
export type PartnerCountrySlug = 'uzbekistan' | 'india' | 'azerbaijan';

export interface PartnerCountry {
  slug: PartnerCountrySlug;
  ruSlug: string;
  name: Record<PartnerLocale, string>;
  status: Record<PartnerLocale, string>;
  conditions: Record<PartnerLocale, string>;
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
    conditions: { en: 'Discussed individually after licence check', ru: 'Обсуждаются индивидуально после проверки лицензии' },
    timing: { en: '20-45 days for a standard order', ru: '20-45 дней на обычный заказ' },
    intro: {
      en: 'Uzbek builders and general workers are our strongest route into Ukraine. Shared working language with Ukrainian foremen, familiar construction norms and ready brigades make adaptation faster. We are looking for licensed agencies that test skills properly and tell candidates the truth about Ukraine, the specific job, region and housing before anyone travels.',
      ru: 'Строители и разнорабочие из Узбекистана наш самый сильный маршрут в Украину. Общая рабочая мова с украинскими мастерами, похожие строительные нормы и готовые бригады ускоряют адаптацию. Ищем лицензированные агентства, которые честно тестируют навыки и до выезда говорят кандидату правду про Украину, конкретную работу, регион и жилье.',
    },
    points: {
      en: [
        'Conditions are discussed individually after the licence check and a specific employer request.',
        'Standard timing is 20-45 days. A 21 day case happened under ideal conditions, it is not a promise for every order.',
        'Skills are tested and interviewed in the candidate native language before the employer sees the person.',
        'Our own person meets the group in Chisinau, Moldova, and helps with the onward route to Ukraine.',
        'Housing standard is maximum four people per room, with kitchen, shower and toilet.',
      ],
      ru: [
        'Условия обсуждаются индивидуально после проверки лицензии и конкретного запроса работодателя.',
        'Обычный срок 20-45 дней. Кейс за 21 день был при идеальных условиях, это не обещание на каждый заказ.',
        'Навыки тестируем и собеседование ведем на родном языке кандидата до показа работодателю.',
        'Свой человек встречает группу в Кишиневе и помогает с дальнейшим маршрутом в Украину.',
        'Стандарт жилья максимум четверо в комнате, кухня, душ и туалет.',
      ],
    },
    licence: {
      en: 'We check the agency licence in the Uzbekistan Migration Agency registry: name, address, director and status must match. No licence shown, no partnership discussion.',
      ru: 'Проверяем лицензию агентства по реестру Миграционного агентства Узбекистана: название, адрес, директор и статус должны совпадать. Без показанной лицензии разговора о партнерстве нет.',
    },
  },
  {
    slug: 'india',
    ruSlug: 'indiya',
    name: { en: 'India', ru: 'Индия' },
    status: { en: 'Active route', ru: 'Активный маршрут' },
    conditions: { en: 'Discussed individually after licence check', ru: 'Обсуждаются индивидуально после проверки лицензии' },
    timing: { en: '8-13 weeks for a standard order', ru: '8-13 недель на обычный заказ' },
    intro: {
      en: 'Indian workers fit Ukrainian production, warehouses and packing lines well when the group has an English-speaking senior who helps the foreman. We work only with properly registered recruiting agents and candidates who agree to a specific job, region, housing and conditions before we propose them to an employer.',
      ru: 'Работники из Индии хорошо заходят на украинское производство, склады и упаковку, когда в группе есть англоязычный старший для связи с мастером. Работаем только с правильно зарегистрированными рекрутинговыми агентами и кандидатами, которые согласились на конкретную работу, регион, жилье и условия до предложения работодателю.',
    },
    points: {
      en: [
        'Conditions are discussed individually after the licence check and a specific employer request.',
        'Standard timing is 8-13 weeks, including the work permit and the D-04 work visa stage.',
        'One English-speaking senior in the group is calmer for the foreman and the group.',
        'Warning from practice: a three-month work permit can expire before the visa appointment. We normally start with a six-month permit.',
        'No tourist visa instead of a work visa. The candidate knows it is Ukraine, not Europe instead of Ukraine.',
      ],
      ru: [
        'Условия обсуждаются индивидуально после проверки лицензии и конкретного запроса работодателя.',
        'Обычный срок 8-13 недель, включая разрешение на работу и этап рабочей визы D-04.',
        'Один англоязычный старший в группе спокойнее для мастера и группы.',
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
    conditions: { en: 'Discussed individually for a test group', ru: 'Обсуждаются индивидуально по тестовой группе' },
    timing: { en: 'Timing confirmed per test group', ru: 'Срок подтверждаем по тестовой группе' },
    intro: {
      en: 'Azerbaijan is a test direction for us, and we say it plainly. Workers usually choose familiar routes. Ukraine can work only with legal direct employment, housing, a safe region and conditions agreed for a specific employer request. We start with a small test group.',
      ru: 'Азербайджан для нас тестовое направление, говорим прямо. Работники привыкли выбирать знакомые маршруты. Украина сработает только при легальном прямом оформлении, жилье, безопасном регионе и условиях под конкретный запрос работодателя. Начинаем с небольшой тестовой группы.',
    },
    points: {
      en: [
        'Conditions are discussed individually after registration check and a specific employer request.',
        'We do not sell Azerbaijan as a mass route. The test group comes first, then real retention and employer feedback.',
        'Strong fits: construction and finishing, welders, electricians, drivers, cooks, logistics and production.',
        'Safe regions only. We refuse dangerous and frontline orders, for every country.',
        'No mass flow promise. First a test order from three people, then we look at real retention and employer feedback.',
      ],
      ru: [
        'Условия обсуждаются индивидуально после проверки регистрации и конкретного запроса работодателя.',
        'Азербайджан как массовый маршрут не продаем. Сначала тестовая группа, потом реальное удержание и отзыв работодателя.',
        'Сильные профессии: строительство и отделка, сварщики, электрики, водители, повара, логистика и производство.',
        'Только безопасные регионы. Опасные и прифронтовые заказы отказываем по всем странам.',
        'Массовый поток не обещаем. Сначала тестовый заказ от трех человек, потом смотрим реальное удержание и отзыв работодателя.',
      ],
    },
    licence: {
      en: 'We check agency registration and whether candidates are real. Agencies selling a Europe promise instead of Ukraine are not our partners.',
      ru: 'Проверяем регистрацию агентства и реальные ли кандидаты. Агентства, продающие обещание Европы вместо Украины, не наши партнеры.',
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
