import { MetadataRoute } from 'next';
import { getSitemapEntries } from '@/lib/sitemapEntries';

export default function sitemap(): MetadataRoute.Sitemap {
  return getSitemapEntries();
}
