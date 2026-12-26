import type { Metadata } from 'next';
import { LANGUAGE_PAIRS } from './languagePairs';

export const SITE_URL = 'https://www.recruiter-i.club';
export const OG_IMAGE_URL = `${SITE_URL}/images/logo/og_share_preview.png`;
const BRAND_SUFFIX = ' | Recruiter I Club';
const TITLE_LIMIT = 70;
const DESCRIPTION_LIMIT = 160;

function clean(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

// Shorten a title at a natural break (colon, comma, dash) instead of
// cutting a word in half. The full headline stays in the page H1.
export function clampTitle(text: string, limit = TITLE_LIMIT): string {
  const value = clean(text);
  if (value.length <= limit) return value;
  const head = value.slice(0, limit + 1);
  const breaks = [': ', ', ', ' - ', ' – ', ' — ']
    .map((sep) => head.lastIndexOf(sep))
    .filter((idx) => idx >= 32);
  if (breaks.length) {
    return value.slice(0, Math.max(...breaks)).replace(/[\s:,;-]+$/, '');
  }
  const wordCut = head.lastIndexOf(' ');
  return (wordCut >= 32 ? value.slice(0, wordCut) : value.slice(0, limit)).replace(/[\s:,;-]+$/, '');
}

// Shorten a meta description to a complete sentence or clause where
// possible, so the search snippet does not end mid-thought.
export function clampDescription(text: string, limit = DESCRIPTION_LIMIT): string {
  const value = clean(text);
  if (value.length <= limit) return value;
  const head = value.slice(0, limit + 1);
  const sentenceEnd = Math.max(head.lastIndexOf('. '), head.lastIndexOf('! '), head.lastIndexOf('? '));
  if (sentenceEnd >= 90) return value.slice(0, sentenceEnd + 1);
  const clause = Math.max(head.lastIndexOf(', '), head.lastIndexOf('; '), head.lastIndexOf(': '));
  if (clause >= 110) return `${value.slice(0, clause).replace(/\s+(та|і|й|и|в|у|на|для|з|с|до|по)$/i, '')}.`;
  const wordCut = head.lastIndexOf(' ');
  return `${(wordCut >= 90 ? value.slice(0, wordCut) : value.slice(0, limit - 1)).replace(/[\s:,;-]+$/, '').replace(/\s+(та|і|й|и|в|у|на|для|з|с|до|по)$/i, '')}.`;
}

function pathOf(url: string | undefined): string {
  if (!url) return '/';
  try {
    return new URL(url).pathname.replace(/\/$/, '') || '/';
  } catch {
    return url.startsWith('/') ? url : '/';
  }
}

function langOf(path: string): 'uk' | 'ru' | 'en' {
  if (path === '/partners' || path.startsWith('/partners/')) return 'en';
  if (path === '/ru' || path.startsWith('/ru/')) return 'ru';
  return 'uk';
}

function languagesFor(path: string, canonical: string): Record<string, string> {
  const pair = LANGUAGE_PAIRS.find(([uk, ru]) => uk === path || ru === path);
  if (pair) {
    return {
      'uk-UA': `${SITE_URL}${pair[0] === '/' ? '/' : pair[0]}`,
      'ru-UA': `${SITE_URL}${pair[1]}`,
      'x-default': `${SITE_URL}${pair[0] === '/' ? '/' : pair[0]}`,
    };
  }
  const lang = langOf(path);
  const key = lang === 'en' ? 'en' : lang === 'ru' ? 'ru-UA' : 'uk-UA';
  return { [key]: canonical, 'x-default': canonical };
}

// One place that guarantees every page ships a complete, consistent
// metadata set: title within snippet length, description within
// snippet length, reciprocal hreflang with x-default, full Open Graph
// and Twitter cards whose URL matches the canonical.
export function normalizeMetadata(input: Metadata): Metadata {
  const out: Metadata = { ...input };
  const canonical =
    typeof input.alternates?.canonical === 'string' ? input.alternates.canonical : undefined;
  const path = pathOf(canonical);
  const lang = langOf(path);
  const locale = lang === 'en' ? 'en_US' : lang === 'ru' ? 'ru_UA' : 'uk_UA';
  const alternateLocale = lang === 'en' ? ['ru_UA'] : lang === 'ru' ? ['uk_UA'] : ['ru_UA'];

  if (typeof input.title === 'string') {
    const raw = clean(input.title);
    const withoutBrand = raw.endsWith(BRAND_SUFFIX) ? raw.slice(0, -BRAND_SUFFIX.length) : raw;
    if (withoutBrand.length + BRAND_SUFFIX.length <= TITLE_LIMIT && !raw.endsWith(BRAND_SUFFIX)) {
      // Short enough: let the layout template append the brand.
      out.title = withoutBrand;
    } else {
      out.title = { absolute: clampTitle(withoutBrand) };
    }
  }

  const description =
    typeof input.description === 'string' ? clampDescription(input.description) : input.description;
  out.description = description;

  if (canonical) {
    const existing = (input.alternates?.languages || {}) as Record<string, string>;
    const languages = { ...languagesFor(path, canonical), ...existing };
    if (!languages['x-default']) {
      languages['x-default'] = languages['uk-UA'] || languages.en || canonical;
    }
    out.alternates = { ...input.alternates, canonical, languages };
  }

  const titleText =
    typeof out.title === 'string'
      ? `${out.title}${BRAND_SUFFIX}`
      : typeof (out.title as { absolute?: string })?.absolute === 'string'
        ? (out.title as { absolute: string }).absolute
        : 'Recruiter I Club';
  const ogTitle = clampTitle(
    typeof input.openGraph?.title === 'string' ? input.openGraph.title : titleText,
  );
  const ogDescription = clampDescription(
    typeof input.openGraph?.description === 'string'
      ? input.openGraph.description
      : typeof description === 'string'
        ? description
        : '',
  );
  const ogImages =
    input.openGraph?.images && (input.openGraph.images as unknown[]).length
      ? input.openGraph.images
      : [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: ogTitle }];

  out.openGraph = {
    ...input.openGraph,
    title: ogTitle,
    description: ogDescription,
    url: canonical || input.openGraph?.url,
    siteName: input.openGraph?.siteName || 'Recruiter I Club',
    locale: (input.openGraph?.locale as string) || locale,
    alternateLocale,
    type: ((input.openGraph as { type?: string } | undefined)?.type as string) || 'website',
    images: ogImages,
  } as Metadata['openGraph'];

  const twitterImages =
    input.twitter?.images && (input.twitter.images as unknown[]).length
      ? (input.twitter.images as unknown[]).map((img) =>
          typeof img === 'string' ? { url: img, alt: ogTitle } : img,
        )
      : [{ url: OG_IMAGE_URL, alt: ogTitle }];

  out.twitter = {
    ...input.twitter,
    card: 'summary_large_image',
    site: '@RecruiterIClub',
    creator: '@RecruiterIClub',
    title: clampTitle(
      typeof input.twitter?.title === 'string' ? input.twitter.title : ogTitle,
    ),
    description: clampDescription(
      typeof input.twitter?.description === 'string' ? input.twitter.description : ogDescription,
    ),
    images: twitterImages,
  } as Metadata['twitter'];

  return out;
}
