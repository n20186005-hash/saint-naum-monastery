'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const id = 'G-HXM22WWPKP';
const key = 'saint-naum-analytics-v1';
const change = 'saint-naum-analytics-choice';
const disable = 'ga-disable-G-HXM22WWPKP';
type GaWindow = Window & { [disable]?: boolean; dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
let choiceInPage: 'allow' | 'deny' | null = null;
let tag: HTMLScriptElement | undefined;

export function readAnalyticsChoice() {
  if (choiceInPage) return choiceInPage;
  try {
    const value = localStorage.getItem(key);
    return value === 'allow' || value === 'deny' ? value : null;
  } catch { return null; }
}

function stop() {
  (window as GaWindow)[disable] = true;
  for (const name of ['_ga', '_ga_HXM22WWPKP']) {
    const expired = name + '=; Max-Age=0; Path=/; SameSite=Lax';
    document.cookie = expired;
    for (const domain of [location.hostname, 'saintnaummonastery.com']) {
      document.cookie = expired + '; Domain=' + domain;
    }
  }
  if (tag) {
    tag.remove();
    location.reload();
  }
}

export function saveAnalyticsChoice(allow: boolean) {
  choiceInPage = allow ? 'allow' : 'deny';
  try { localStorage.setItem(key, choiceInPage); } catch {}
  if (!allow) stop();
  window.dispatchEvent(new Event(change));
}

function subscribe(notify: () => void) {
  function stored(e: StorageEvent) {
    if (e.key !== key && e.key !== null) return;
    choiceInPage = null;
    if (readAnalyticsChoice() !== 'allow') stop();
    notify();
  }
  window.addEventListener(change, notify);
  window.addEventListener('storage', stored);
  return () => {
    window.removeEventListener(change, notify);
    window.removeEventListener('storage', stored);
  };
}
const initial = () => null;

export default function SaintNaumAnalytics({ locale }: { locale: string }) {
  const choice = useSyncExternalStore(subscribe, readAnalyticsChoice, initial);
  const pathname = usePathname();
  const en = locale === 'en';
  const settings = en ? '/en/cookie-settings' : '/cookie-settings';
  const outsideScope = pathname?.split('/').includes('petrovaradin-fortress-clock');
  useEffect(() => {
    if (!pathname || outsideScope || choice !== 'allow' || tag) return;
    const ga = window as GaWindow;
    ga[disable] = false;
    ga.dataLayer ??= [];
    ga.gtag = function () { ga.dataLayer?.push(arguments); };
    ga.gtag('js', new Date());
    ga.gtag('config', id, { page_location: location.origin + pathname, allow_google_signals: false, allow_ad_personalization_signals: false });
    tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }, [choice, pathname, outsideScope]);

  if (!pathname || outsideScope || pathname.split('/').includes('cookie-settings')) return null;
  if (choice) return null; // The existing localized footer keeps Cookie Settings available.
  return (
    <aside aria-label={en ? 'Optional analytics' : '可选访问统计'} className="fixed bottom-2 right-2 z-50 max-w-sm rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 shadow-lg">
      <p>{en ? 'With your permission, Google Analytics helps us count visits and understand which pages people use.' : '经你同意后，本站才使用 Google Analytics 统计访问并了解哪些页面有人浏览。'}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" className="rounded border border-slate-500 px-2 py-1" onClick={() => saveAnalyticsChoice(true)}>{en ? 'Allow analytics' : '允许访问统计'}</button>
        <button type="button" className="rounded border border-slate-500 px-2 py-1" onClick={() => saveAnalyticsChoice(false)}>{en ? 'Decline analytics' : '拒绝访问统计'}</button>
        <Link className="underline" href={settings}>{en ? 'Cookie settings' : 'Cookie 设置'}</Link>
      </div>
    </aside>
  );
}
