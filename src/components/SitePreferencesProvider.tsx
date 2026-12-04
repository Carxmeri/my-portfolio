"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { translate, type Locale, type ThemePreference } from "@/lib/i18n";

type PreferenceValues = {
  locale: Locale;
  theme: ThemePreference;
};

type SitePreferences = PreferenceValues & {
  setLocale: (locale: Locale) => void;
  setTheme: (theme: ThemePreference) => void;
};

const SitePreferencesContext = createContext<SitePreferences | null>(null);
const defaultPreferences: PreferenceValues = { locale: "en", theme: "light" };
let preferences = defaultPreferences;
let initialized = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return preferences;
}

function getServerSnapshot() {
  return defaultPreferences;
}

function notify() {
  for (const listener of listeners) listener();
}

function loadPreferences() {
  if (initialized) return;

  const savedLocale = window.localStorage.getItem("portfolio-locale");
  const savedTheme = window.localStorage.getItem("portfolio-theme");

  preferences = {
    locale: savedLocale === "th" ? "th" : "en",
    theme:
      savedTheme === "dark" || savedTheme === "system"
        ? savedTheme
        : "light",
  };
  initialized = true;
  notify();
}

function updatePreferences(update: Partial<PreferenceValues>) {
  preferences = { ...preferences, ...update };
  if (update.locale) {
    window.localStorage.setItem("portfolio-locale", preferences.locale);
  }
  if (update.theme) {
    window.localStorage.setItem("portfolio-theme", preferences.theme);
  }
  notify();
}

export function SitePreferencesProvider({ children }: { children: ReactNode }) {
  const { locale, theme } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    loadPreferences();
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.locale = locale;
    document.title = `${translate(locale, "Korawit Rinnairak")} — ${translate(locale, "Business Analyst")}`;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      document.documentElement.dataset.theme =
        theme === "system" ? (mediaQuery.matches ? "dark" : "light") : theme;
    };

    applyTheme();
    if (theme === "system") {
      mediaQuery.addEventListener("change", applyTheme);
      return () => mediaQuery.removeEventListener("change", applyTheme);
    }
  }, [locale, theme]);

  return (
    <SitePreferencesContext.Provider
      value={{
        locale,
        setLocale: (nextLocale) => updatePreferences({ locale: nextLocale }),
        theme,
        setTheme: (nextTheme) => updatePreferences({ theme: nextTheme }),
      }}
    >
      {children}
    </SitePreferencesContext.Provider>
  );
}

export function useSitePreferences() {
  const preferences = useContext(SitePreferencesContext);
  if (!preferences) {
    throw new Error("useSitePreferences must be used within SitePreferencesProvider");
  }
  return preferences;
}
