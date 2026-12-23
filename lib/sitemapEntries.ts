import { MetadataRoute } from 'next';
import { PROFESSIONS_DATA } from '@/lib/professionsData';

import { articlesData } from '@/lib/articlesData';
import { COUNTRY_PROFESSION_PAGES } from '@/lib/countryProfessionPages';
import { RU_PAGES } from '@/lib/ruPages';
import { ruArticlesData } from '@/lib/ruArticlesData';
import { parseUkDate } from '@/lib/ukDate';
import { LANGUAGE_PAIRS } from '@/lib/languagePairs';
import { PARTNER_PAIRS } from '@/lib/partnerPages';

// Single source for sitemap.xml, sitemap-ua.xml, sitemap-ru.xml and sitemap-en.xml.
export function getSitemapEntries(locale?: 'uk' | 'ru' | 'en'): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.recruiter-i.club';
  // Honest lastmod: static pages use the last known content refresh
  // (matches the newest article date), articles use their own dates.
  // The old `new Date()` made every page look "updated today", which
  // crawlers learn to ignore.
  const siteUpdated = new Date('2026-12-23T00:00:00+02:00');
  const now = siteUpdated;

  const staticPages = [
    { url: baseUrl + '/', lastModified: now, changeFrequency: 'daily' as const, priority: 1.0 },
    { url: baseUrl + '/ru', lastModified: now, changeFrequency: 'daily' as const, priority: 0.95 },
    { url: baseUrl + '/professions', lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: baseUrl + '/countries', lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: baseUrl + '/calculator', lastModified: now, changeFrequency: 'weekly' as const, priority: 0.85 },
    { url: baseUrl + '/trade-tests', lastModified: now, changeFrequency: 'weekly' as const, priority: 0.85 },
    { url: baseUrl + '/blog', lastModified: now, changeFrequency: 'daily' as const, priority: 0.85 },
    { url: baseUrl + '/ru/blog', lastModified: now, changeFrequency: 'daily' as const, priority: 0.85 },
    { url: baseUrl + '/contacts', lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: baseUrl + '/ru/kontakty', lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: baseUrl + '/about', lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: baseUrl + '/company-documents', lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: baseUrl + '/privacy', lastModified: now, changeFrequency: 'yearly' as const, priority: 0.3 },
  ];

  const countries = ['india', 'uzbekistan', 'nepal', 'bangladesh', 'philippines'];
  const countryPages = countries.map((c) => ({
    url: baseUrl + '/countries/' + c,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const professionPages = Object.keys(PROFESSIONS_DATA).map((slug) => ({
    url: baseUrl + '/professions/' + slug,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const articlePages = articlesData.map((article) => ({
    url: baseUrl + '/blog/' + article.slug,
    lastModified: parseUkDate(article.updated || article.date, siteUpdated),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const documentPages = [
    { url: baseUrl + '/documents/work-permit', lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: baseUrl + '/documents/visa-d', lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: baseUrl + '/documents/vnzh', lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 },
  ];

  const industryPages = [
    { url: baseUrl + '/industries/vyrobnytstvo', lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: baseUrl + '/industries/lohistyka', lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: baseUrl + '/industries/budivnytstvo', lastModified: now, changeFrequency: 'weekly' as const, priority: 0.9 },
  ];

  const countryProfessionPages = COUNTRY_PROFESSION_PAGES.map((page) => ({
    url: baseUrl + '/napryamky/' + page.slug,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.88,
  }));

  const ruArticlePages = ruArticlesData.map((article) => ({
    url: baseUrl + '/ru/blog/' + article.slug,
    lastModified: parseUkDate(article.updated || article.date, siteUpdated),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const ruPages = RU_PAGES.filter((page) => page.slug !== 'blog').map((page) => ({
    url: baseUrl + '/ru/' + page.slug,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.86,
  }));

  const partnerPages = PARTNER_PAIRS.flatMap(([en, ru]) => [
    { url: baseUrl + en, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.82 },
    { url: baseUrl + ru, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.82 },
  ]);
  const all = [...staticPages, ...partnerPages, ...documentPages, ...industryPages, ...countryPages, ...countryProfessionPages, ...professionPages, ...ruPages, ...articlePages, ...ruArticlePages];
  const pairByPath = new Map<string, [string, string]>();
  for (const pair of LANGUAGE_PAIRS) { pairByPath.set(pair[0], pair); pairByPath.set(pair[1], pair); }
  const partnerPairByPath = new Map<string, [string, string]>();
  for (const pair of PARTNER_PAIRS) { partnerPairByPath.set(pair[0], pair); partnerPairByPath.set(pair[1], pair); }
  const entries = all.map((entry) => {
    const path = entry.url.replace(baseUrl, '') || '/';
    const partnerPair = partnerPairByPath.get(path);
    if (partnerPair) {
      return { ...entry, alternates: { languages: { en: baseUrl + partnerPair[0], 'ru-UA': baseUrl + partnerPair[1], 'x-default': baseUrl + partnerPair[0] } } };
    }
    const pair = pairByPath.get(path);
    if (!pair) return entry;
    return { ...entry, alternates: { languages: { 'uk-UA': baseUrl + pair[0], 'ru-UA': baseUrl + pair[1], 'x-default': baseUrl + pair[0] } } };
  });
  if (!locale) return entries;
  return entries.filter((entry) => {
    const path = entry.url.replace(baseUrl, '') || '/';
    const isRu = path === '/ru' || path.startsWith('/ru/');
    const isEnPartner = path === '/partners' || path.startsWith('/partners/');
    if (locale === 'en') return isEnPartner;
    return locale === 'ru' ? isRu : !isRu && !isEnPartner;
  });
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function renderSitemapXml(locale?: 'uk' | 'ru' | 'en'): string {
  const urls = getSitemapEntries(locale).map((entry) => {
    const lastmod = entry.lastModified instanceof Date ? entry.lastModified.toISOString() : entry.lastModified;
    const alternates = entry.alternates?.languages
      ? Object.entries(entry.alternates.languages).map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(String(href))}"/>`).join('\n')
      : '';
    return [
      '  <url>',
      `    <loc>${escapeXml(entry.url)}</loc>`,
      lastmod ? `    <lastmod>${escapeXml(String(lastmod))}</lastmod>` : '',
      entry.changeFrequency ? `    <changefreq>${entry.changeFrequency}</changefreq>` : '',
      entry.priority !== undefined ? `    <priority>${entry.priority}</priority>` : '',
      alternates,
      '  </url>',
    ].filter(Boolean).join('\n');
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}
