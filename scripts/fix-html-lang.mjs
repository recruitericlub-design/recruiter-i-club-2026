// The single root layout prerenders <html lang="uk"> for every route.
// Russian pages live under /ru and English partner pages under /partners,
// so rewrite the lang attribute in the prerendered HTML to match the
// route. Crawlers that read raw HTML then see the correct language,
// and the inline script in the layout keeps it correct after hydration
// and client-side navigation.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = join(process.cwd(), '.next', 'server', 'app');
let changed = 0;

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full);
    } else if (entry.endsWith('.html')) {
      const rel = relative(root, full).replace(/\\/g, '/');
      const route = `/${rel.replace(/\.html$/, '')}`;
      const lang =
        route === '/partners' || route.startsWith('/partners/')
          ? 'en'
          : route === '/ru' || route.startsWith('/ru/')
            ? 'ru'
            : 'uk';
      if (lang === 'uk') continue;
      const html = readFileSync(full, 'utf8');
      const next = html.replace('<html lang="uk"', `<html lang="${lang}"`);
      if (next !== html) {
        writeFileSync(full, next);
        changed += 1;
      }
    }
  }
}

try {
  walk(root);
  console.log(`fix-html-lang: updated lang on ${changed} prerendered pages`);
} catch (error) {
  console.warn(`fix-html-lang: skipped (${error.message})`);
}
