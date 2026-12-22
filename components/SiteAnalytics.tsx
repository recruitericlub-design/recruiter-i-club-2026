'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export function sendSiteEvent(eventType: string, path: string, extra?: Record<string, string>) {
  try {
    const payload = JSON.stringify({
      eventType,
      path,
      ...extra,
    });
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/track', blob);
      return;
    }
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Analytics must never interrupt UX.
  }
}

export default function SiteAnalytics() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string>('');

  useEffect(() => {
    if (!pathname || pathname.startsWith('/portal')) return;
    if (lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;

    const params = new URLSearchParams(window.location.search);
    sendSiteEvent('pageview', pathname, {
      referrer: document.referrer || '',
      utmSource: params.get('utm_source') || '',
      utmCampaign: params.get('utm_campaign') || '',
    });
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      const currentPath = window.location.pathname || '/';
      if (currentPath.startsWith('/portal')) return;

      if (href.includes('wa.me/') || href.includes('whatsapp')) {
        sendSiteEvent('whatsapp_click', currentPath);
      } else if (href.startsWith('tel:')) {
        sendSiteEvent('phone_click', currentPath);
      } else if (href.startsWith('mailto:')) {
        sendSiteEvent('email_click', currentPath);
      }
    };
    document.addEventListener('click', onClick, { passive: true });
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
