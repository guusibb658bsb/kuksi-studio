import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import ru from '../locales/ru.json';
import kk from '../locales/kk.json';
import en from '../locales/en.json';
import type { Locale } from '../types/content';

export type Translation = typeof ru;

export interface LocaleOption {
  code: Locale;
  label: string;
  name: string;
  htmlLang: string;
  ogLocale: string;
}

export const LOCALE_OPTIONS: LocaleOption[] = [
  { code: 'ru', label: 'RU', name: 'Русский', htmlLang: 'ru', ogLocale: 'ru_RU' },
  { code: 'kk', label: 'KZ', name: 'Қазақша', htmlLang: 'kk', ogLocale: 'kk_KZ' },
  { code: 'en', label: 'EN', name: 'English', htmlLang: 'en', ogLocale: 'en_US' },
];

const dictionaries: Record<Locale, Translation> = { ru, kk, en };
const STORAGE_KEY = 'kuksi-studio-locale';

function isLocale(value: unknown): value is Locale {
  return value === 'ru' || value === 'kk' || value === 'en';
}

function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'ru';

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // Storage can be blocked in private mode. Fall back to the browser language.
  }

  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const language of languages) {
    const code = language.toLowerCase().split('-')[0];
    if (isLocale(code)) return code;
  }

  return 'ru';
}

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translation;
  htmlLang: string;
  ogLocale: string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectInitialLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  useEffect(() => {
    const option = LOCALE_OPTIONS.find((item) => item.code === locale) ?? LOCALE_OPTIONS[0];
    document.documentElement.lang = option.htmlLang;

    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage errors: the language still works for this session.
    }
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => {
    const option = LOCALE_OPTIONS.find((item) => item.code === locale) ?? LOCALE_OPTIONS[0];
    return {
      locale,
      setLocale,
      t: dictionaries[locale],
      htmlLang: option.htmlLang,
      ogLocale: option.ogLocale,
    };
  }, [locale, setLocale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return context;
}
