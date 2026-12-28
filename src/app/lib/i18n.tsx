'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

// Site language (Bosnian / English). Bosnian is the default.
// The choice is remembered in the browser; ?lang=en or ?lang=bs in a link overrides it.
// Each component keeps its own copy as `{ bs: …, en: … }` and picks it with useLang() / pick().

export type Lang = 'bs' | 'en';
export type Bi<T = string> = { bs: T; en: T };

const STORAGE_KEY = 'kpsdelta-lang';
const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({ lang: 'bs', setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('bs');

  useEffect(() => {
    let initial: Lang = 'bs';
    try {
      const fromUrl = new URLSearchParams(window.location.search).get('lang');
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (fromUrl === 'en' || fromUrl === 'bs') initial = fromUrl;
      else if (stored === 'en' || stored === 'bs') initial = stored;
    } catch { /* storage can be unavailable (private mode) — stay on Bosnian */ }
    // The saved preference is browser-only and becomes available after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLangState(initial);
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** Pick the current-language value from a `{ bs, en }` pair. */
export function useCopy<T>(copy: Bi<T>): T {
  return copy[useLang().lang];
}

/** Small flags for the language switch (drawn inline so they stay sharp at any size). */
export function FlagBA() {
  // Bosnia and Herzegovina: blue field, yellow triangle, white stars along the hypotenuse.
  const stars = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <svg viewBox="0 0 32 16" width="26" height="13" aria-hidden="true" focusable="false">
      <rect width="32" height="16" fill="#002395" />
      <path d="M9 0h16v16z" fill="#FECB00" />
      {stars.map((i) => <circle key={i} cx={7.2 + i * 2} cy={-0.6 + i * 2} r="0.7" fill="#fff" />)}
    </svg>
  );
}

export function FlagGB() {
  // United Kingdom (Union Jack), simplified geometry.
  return (
    <svg viewBox="0 0 60 30" width="26" height="13" aria-hidden="true" focusable="false">
      <clipPath id="gb-clip"><rect width="60" height="30" /></clipPath>
      <g clipPath="url(#gb-clip)">
        <rect width="60" height="30" fill="#012169" />
        <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" strokeWidth="2.4" />
        <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

/** BS | EN switch shown in the header, with flags. */
export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className={className} role="group" aria-label={lang === 'bs' ? 'Jezik' : 'Language'}>
      {(['bs', 'en'] as const).map((l) => (
        <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l} lang={l}
          aria-label={l === 'bs' ? 'Bosanski' : 'English'}>
          {l === 'bs' ? <FlagBA /> : <FlagGB />}
          <span>{l.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}

/** "Skip to content" link for keyboard users (first focusable element on every page). */
export function SkipLink() {
  const { lang } = useLang();
  return <a href="#main-content" className="skip-link">{lang === 'bs' ? 'Preskoči na sadržaj' : 'Skip to content'}</a>;
}
