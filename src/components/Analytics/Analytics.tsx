import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Yandex Metrica counter, enabled only when VITE_YM_COUNTER_ID is set at build time.
 * Without a numeric counter ID the site sends no analytics requests at all.
 * SPA route changes are sent as "hit" events.
 */
const COUNTER_ID = (import.meta.env.VITE_YM_COUNTER_ID ?? '').trim();
const IS_ENABLED = /^\d+$/.test(COUNTER_ID);

type YmFunction = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };

declare global {
  interface Window {
    ym?: YmFunction;
  }
}

let initialized = false;

function initCounter(id: number): void {
  if (initialized) return;
  initialized = true;

  if (!window.ym) {
    const ym = function (...args: unknown[]) {
      (ym.a = ym.a || []).push(args);
    } as YmFunction;
    ym.l = Date.now();
    window.ym = ym;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.appendChild(script);
  }

  window.ym(id, 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
  });
}

export function Analytics() {
  const location = useLocation();

  useEffect(() => {
    if (!IS_ENABLED) return;

    const id = Number(COUNTER_ID);
    initCounter(id);

    // Wait briefly so Seo has updated the page title before the hit is sent.
    const timer = window.setTimeout(() => {
      const url = `${window.location.origin}${location.pathname}${location.search}`;
      window.ym?.(id, 'hit', url, { title: document.title, referer: document.referrer });
    }, 300);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search]);

  return null;
}
