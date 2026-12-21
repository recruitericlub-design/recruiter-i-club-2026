import { renderSitemapXml } from '@/lib/sitemapEntries';

export const dynamic = 'force-static';

// Main sitemap uses the exact same renderer as sitemap-ua.xml and
// sitemap-ru.xml, which Google processed successfully on 2026-12-21.
// The previous Next MetadataRoute output was valid XML and Bing accepted
// it, but Google Search Console reported it not processed.
export function GET() {
  return new Response(renderSitemapXml(), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
