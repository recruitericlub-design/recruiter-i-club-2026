'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const IGNORE_STORAGE_KEY = 'ric_analytics_ignore';

function isAnalyticsIgnored(): boolean {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(IGNORE_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function sendSiteEvent(eventType: string, path: string, extra?: Record<string, string>) {
  try {
    if (isAnalyticsIgnored()) return;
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
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const ignoreParam = params.get('ric_ignore');
    if (ignoreParam === '1' || ignoreParam === '0') {
      try {
        if (ignoreParam === '1') {
          window.localStorage.setItem(IGNORE_STORAGE_KEY, '1');
        } else {
          window.localStorage.removeItem(IGNORE_STORAGE_KEY);
        }
      } catch {
        // Ignore storage errors in restricted browsing modes.
      }
      params.delete('ric_ignore');
      const nextSearch = params.toString();
      const cleanUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState(null, '', cleanUrl);
    }

    if (!pathname || pathname.startsWith('/portal')) return;
    if (isAnalyticsIgnored()) return;
    if (lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;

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
