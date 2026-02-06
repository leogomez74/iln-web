"use client";

import * as React from "react";

type Locale = "es" | "en";

type Dictionary = Record<string, unknown>;

type I18nContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: (key: string) => string;
};

const I18nContext = React.createContext<I18nContextValue | null>(null);

function getFromDict(dict: Dictionary, key: string): unknown {
  return key.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, dict);
}

async function fetchDictionary(locale: Locale): Promise<Dictionary> {
  const res = await fetch(`/api/lang/${locale}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to load dictionary: ${locale}`);
  return (await res.json()) as Dictionary;
}

function detectInitialLocale(): Locale {
  if (typeof window === "undefined") return "es";

  const stored = window.localStorage.getItem("locale");
  if (stored === "es" || stored === "en") return stored;

  const nav = window.navigator.language?.toLowerCase() ?? "";
  if (nav.startsWith("en")) return "en";
  return "es";
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>(detectInitialLocale);
  const [dict, setDict] = React.useState<Dictionary>({});

  React.useEffect(() => {
    let cancelled = false;

    fetchDictionary(locale)
      .then((next) => {
        if (!cancelled) setDict(next);
      })
      .catch(() => {
        if (!cancelled) setDict({});
      });

    return () => {
      cancelled = true;
    };
  }, [locale]);

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem("locale", next);
    } catch {
      // ignore
    }
  }, []);

  const t = React.useCallback(
    (key: string) => {
      const value = getFromDict(dict, key);
      return typeof value === "string" ? value : key;
    },
    [dict]
  );

  const value = React.useMemo<I18nContextValue>(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = React.useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
