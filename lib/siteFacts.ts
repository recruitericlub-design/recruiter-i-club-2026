// Shared public facts for conversion surfaces. Keep repeated claims here so
// pages do not drift apart. Figures already published on the site; anything
// not confirmed here must be worded as confirmed in the contract or estimate.
export const CONTACTS = {
  phoneDisplay: '+380 (73) 947-53-24',
  phoneHref: 'tel:+380739475324',
  whatsappHref: 'https://wa.me/380739475324',
  email: 'b2b@recruiter-i.club',
  emailHref: 'mailto:b2b@recruiter-i.club',
};

export const AGENCY_COMMISSION_FROM_USD = 500;

// Work-permit state fee already published in site articles, by permit term.
// The exact amount depends on the subsistence minimum on the filing date and
// is confirmed in the individual estimate before signing.
export const WORK_PERMIT_FEES = [
  { id: 'up-to-6-months', label: 'Дозвіл до 6 місяців', feeUah: 9984 },
  { id: '6-to-12-months', label: 'Дозвіл від 6 місяців до 1 року', feeUah: 16640 },
  { id: '1-to-2-years', label: 'Дозвіл від 1 до 2 років', feeUah: 26624 },
] as const;

export interface CountryFact {
  slug: string;
  name: string;
  flag: string;
  timing: string;
  salaryRange: string;
}

// Timings and salary ranges as published on /countries.
export const COUNTRY_FACTS: CountryFact[] = [
  { slug: 'uzbekistan', name: 'Узбекистан', flag: '🇺🇿', timing: '20–25 днів', salaryRange: '$600–$850' },
  { slug: 'india', name: 'Індія', flag: '🇮🇳', timing: '35–45 днів', salaryRange: '$650–$900' },
  { slug: 'bangladesh', name: 'Бангладеш', flag: '🇧🇩', timing: '35–45 днів', salaryRange: '$500–$700' },
  { slug: 'nepal', name: 'Непал', flag: '🇳🇵', timing: '40–50 днів', salaryRange: '$550–$750' },
  { slug: 'philippines', name: 'Філіппіни', flag: '🇵🇭', timing: '50–70 днів', salaryRange: '$800–$1,100' },
];

export const TIMELINE_NOTE_UK =
  'Строк залежить від країни, професії та документів: орієнтовно від 20 днів для Узбекистану до 50–70 днів для Філіппін. Точний графік фіксуємо в кошторисі.';

export const GUARANTEE_NOTE_UK =
  'Гарантійний період і порядок заміни працівника фіксуються в договорі до підписання. Строк приїзду заміни залежить від країни та документів, тому ми не обіцяємо прибуття за фіксовані години.';

export const MINIMUM_NOTE_UK =
  'Мінімальна кількість залежить від професії та країни і підтверджується під час аудиту запиту.';
