import { renderSitemapXml } from '@/lib/sitemapEntries';

export const dynamic = 'force-static';

export function GET() {
  return new Response(renderSitemapXml('ru'), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
