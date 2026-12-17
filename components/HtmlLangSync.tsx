'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// The single root layout renders <html lang="uk"> for every route.
// Russian pages live under /ru, so sync the rendered lang attribute
// with the actual page language (screen readers, rendered DOM).
export default function HtmlLangSync() {
  const pathname = usePathname();
  useEffect(() => {
    const isRu = pathname === '/ru' || (pathname || '').startsWith('/ru/');
    document.documentElement.lang = isRu ? 'ru' : 'uk';
  }, [pathname]);
  return null;
}
