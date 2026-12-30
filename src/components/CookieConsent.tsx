'use client';

import { useEffect, useState } from 'react';
import { COMPLIANCE_PREVIEW } from '@/lib/compliance-preview';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';

const GA_ID = 'G-58E9WQ01JX';
const STORAGE_KEY = 'proterm-cookie-consent-v2';
const DISABLE_KEY = 'ga-disable-' + GA_ID;
type GaWindow = Window & { [key: string]: unknown; gtag?: (...args: unknown[]) => void };

function disableAnalytics() {
  const w = window as unknown as GaWindow;
  w[DISABLE_KEY] = true;
  w.gtag?.('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  for (const raw of document.cookie.split(';')) {
    const name = raw.split('=')[0].trim();
    if (name === '_ga' || name.startsWith('_ga_')) {
      for (const domain of ['', ';domain=.pro-term.ro', ';domain=pro-term.ro']) {
        document.cookie = `${name}=;Max-Age=0;path=/${domain}`;
      }
    }
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [gaEnabled, setGaEnabled] = useState(false);
  const pathname = usePathname();
  const privatePath = /^\/(checkout|comanda-confirmata|cont|admin|formular-retragere)(\/|$)/.test(pathname ?? '');

  useEffect(() => {
    const sync = () => {
      let choice: string | null = null;
      try { choice = localStorage.getItem(STORAGE_KEY); } catch { /* no storage: no tracking */ }
      if (choice !== 'accepted') disableAnalytics();
      setGaEnabled(choice === 'accepted');
      setVisible(!choice || !['accepted', 'declined'].includes(choice));
    };
    const open = () => setVisible(true);
    sync();
    window.addEventListener('proterm:cookie-preferences', open);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('proterm:cookie-preferences', open);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => {
    const w = window as unknown as GaWindow;
    w[DISABLE_KEY] = !gaEnabled || privatePath;
    if (gaEnabled && !privatePath && w.gtag) w.gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  }, [gaEnabled, privatePath]);

  function choose(choice: 'accepted' | 'declined') {
    try { localStorage.setItem(STORAGE_KEY, choice); } catch { /* keep no analytics if persistence unavailable */
      choice = 'declined';
    }
    if (choice === 'declined') disableAnalytics();
    setGaEnabled(choice === 'accepted');
    setVisible(false);
  }

  return (
    <>
      {gaEnabled && !privatePath && !COMPLIANCE_PREVIEW && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">{`
            if (localStorage.getItem('${STORAGE_KEY}') === 'accepted' && !/^\\/(checkout|comanda-confirmata|cont|admin|formular-retragere)(\\/|$)/.test(location.pathname)) {
              window['${DISABLE_KEY}'] = false;
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { allow_google_signals: false, allow_ad_personalization_signals: false });
            }
          `}</Script>
        </>
      )}

      {visible && (
        <div role="dialog" aria-label="Preferințe cookie-uri" className="fixed inset-x-0 bottom-0 z-[100] border-t border-white/10 bg-dark/95 backdrop-blur-md">
          <div className="container mx-auto flex flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-white">Alege preferințele de confidențialitate</p>
              <p className="mt-1 text-xs leading-relaxed text-white/80">Cookie-urile necesare permit funcționarea magazinului. Analiza Google Analytics este opțională; o poți refuza sau retrage oricând.{' '}
                <Link href="/politica-cookies" className="text-accent underline underline-offset-2">Politica cookies</Link>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => choose('declined')} className="rounded-xl border border-white/70 px-4 py-2.5 text-sm font-semibold text-white">Doar necesare</button>
              <button type="button" onClick={() => choose('accepted')} className="rounded-xl border border-white/70 px-4 py-2.5 text-sm font-semibold text-white">Accept analiza</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
