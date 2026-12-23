// Ukrainian is primary at root, Russian lives under /ru.
// One source of truth for the language switcher, hreflang and sitemap alternates.
export const LANGUAGE_PAIRS: [string, string][] = [
  ['/', '/ru'],
  ['/countries', '/ru/strany'],
  ['/countries/uzbekistan', '/ru/rabotniki-iz-uzbekistana'],
  ['/countries/india', '/ru/rabotniki-iz-indii'],
  ['/countries/bangladesh', '/ru/rabotniki-iz-bangladesh'],
  ['/countries/nepal', '/ru/rabotniki-iz-nepala'],
  ['/countries/philippines', '/ru/rabotniki-iz-filippin'],
  ['/professions', '/ru/professii'],
  ['/professions/zvaryuvalnyky-mig-mag', '/ru/svarshchiki'],
  ['/professions/armaturnyky-monolitnyky', '/ru/armaturniki-monolitshchiki'],
  ['/professions/vodiiv-navantazhuvacha', '/ru/voditeli-pogruzchikov'],
  ['/professions/operatory-verstativ-chpk', '/ru/operatory-chpu'],
  ['/professions/skladski-robitnyky-fasuvalnyky', '/ru/skladskie-rabotniki'],
  ['/professions/robitnyky-v-teplytsi-ahro', '/ru/rabochie-teplic-i-agro'],
  ['/napryamky/zvaryuvalnyky-z-uzbekystanu', '/ru/svarshchiki-iz-uzbekistana'],
  ['/napryamky/zvaryuvalnyky-z-indiyi', '/ru/svarshchiki-iz-indii'],
  ['/napryamky/armaturnyky-monolitnyky-z-uzbekystanu', '/ru/armaturniki-iz-uzbekistana'],
  ['/napryamky/robitnyky-z-indiyi-na-vyrobnytstvo', '/ru/rabochie-iz-indii'],
  ['/napryamky/operatory-chpk-z-indiyi', '/ru/operatory-chpu-iz-indii'],
  ['/napryamky/skladski-robitnyky-z-uzbekystanu', '/ru/skladskie-rabotniki-iz-uzbekistana'],
  ['/calculator', '/ru/kalkulyator'],
  ['/documents/work-permit', '/ru/razreshenie-na-rabotu-inostrantsu'],
  ['/documents/visa-d', '/ru/viza-d04'],
  ['/documents/vnzh', '/ru/vid-na-zhitelstvo'],
  ['/about', '/ru/o-kompanii'],
  ['/company-documents', '/ru/dokumenty-kompanii'],
  ['/privacy', '/ru/konfidencialnost'],
  ['/blog', '/ru/blog'],
  ['/contacts', '/ru/kontakty'],
  ['/blog/movnyi-barier-uzbekystan-chy-indiia-zarplata', '/ru/blog/yazykovoy-barer-uzbekistan-ili-indiya-zarplata'],
  ['/blog/dozvil-na-robotu-inozemtsiu-piv-roku-vartist-2026', '/ru/blog/razreshenie-na-rabotu-inostrantsu-polgoda-stoimost-2026'],
  ['/blog/krytychnist-20-hrudnia-plan-b-personal-vyrobnytstvo-sklady', '/ru/blog/kritichnost-20-dekabrya-plan-b-personal-proizvodstvo-sklady'],
  ['/blog/budivelnyky-z-uzbekystanu-hotovi-bryhady-20-45-dniv', '/ru/blog/stroiteli-iz-uzbekistana-gotovye-brigady-20-45-dney'],
  ['/blog/pershi-troie-inozemnykh-pratsivnykiv-test-i-vidmovy', '/ru/blog/pervye-troe-inostrannyh-rabotnikov-test-i-otkazy'],
  ['/trade-tests', '/ru/trade-testy'],
  ['/industries/vyrobnytstvo', '/ru/proizvodstvo'],
  ['/industries/lohistyka', '/ru/logistika'],
  ['/industries/budivnytstvo', '/ru/stroitelstvo'],
];

const UK_TO_RU = new Map(LANGUAGE_PAIRS);
const RU_TO_UK = new Map(LANGUAGE_PAIRS.map(([uk, ru]) => [ru, uk]));

export function equivalentPath(pathname: string | null, target: 'uk' | 'ru'): string {
  const path = (pathname || '/').replace(/\/$/, '') || '/';
  const isRu = path === '/ru' || path.startsWith('/ru/');
  // Already in the target language: stay on the same page instead of
  // falling back to the home page (the switcher bug on /calculator).
  if (target === 'ru') return isRu ? path : UK_TO_RU.get(path) || '/ru';
  return isRu ? RU_TO_UK.get(path) || '/' : path;
}

export function hreflangAlternates(ukPath: string) {
  const ru = UK_TO_RU.get(ukPath);
  if (!ru) return undefined;
  return {
    'uk-UA': `https://www.recruiter-i.club${ukPath}`,
    'ru-UA': `https://www.recruiter-i.club${ru}`,
    'x-default': `https://www.recruiter-i.club${ukPath}`,
  };
}
