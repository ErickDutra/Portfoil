import { createContext, useContext } from "react";
import ptBR from "./locales/pt-BR.json";
import enJson from "./locales/en.json";
import itJson from "./locales/it.json";

/** pt-BR is the source of truth: the other locales must have the same keys. */
export type Messages = typeof ptBR;

// Typed assignments: the build (tsc -b) fails if en/it are missing a key.
const en: Messages = enJson;
const it: Messages = itJson;

export const messages = { "pt-BR": ptBR, en, it } satisfies Record<string, Messages>;

export type Locale = keyof typeof messages;

export const locales: { code: Locale; label: string; name: string }[] = [
  { code: "pt-BR", label: "PT", name: "Português" },
  { code: "en", label: "EN", name: "English" },
  { code: "it", label: "IT", name: "Italiano" },
];

export const DEFAULT_LOCALE: Locale = "pt-BR";
export const STORAGE_KEY = "locale";

const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && value in messages;

/** The visitor's saved choice, otherwise pt-BR (browser language is ignored). */
export function detectLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // localStorage unavailable (private mode, blocked storage).
  }
  return DEFAULT_LOCALE;
}

/** Replaces `{name}` placeholders: format("de {title}", { title: "X" }). */
export function format(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match
  );
}

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Messages;
}

export const I18nContext = createContext<I18nContextValue | null>(null);

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
