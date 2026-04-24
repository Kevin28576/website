import en from "./locales/en.json";
import zh from "./locales/zh.json";

export const SUPPORTED_LANGUAGES = ["en", "zh"] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = "en";
export const NON_DEFAULT_LANGUAGES: Language[] = SUPPORTED_LANGUAGES.filter(
  (language): language is Language => language !== DEFAULT_LANGUAGE
);

export const languageMeta = {
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    label: "EN",
  },
  zh: {
    htmlLang: "zh-Hant",
    ogLocale: "zh_TW",
    label: "中文",
  },
} as const;

export type Translations = typeof en;

export const translations: Record<Language, Translations> = {
  en,
  zh,
};

function normalizePathname(pathname: string): string {
  if (!pathname) return "/";
  const prefixed = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (prefixed.length > 1 && prefixed.endsWith("/")) {
    return prefixed.slice(0, -1);
  }
  return prefixed;
}

export function getLanguageFromPathname(pathname: string): Language {
  const normalizedPathname = normalizePathname(pathname);

  for (const language of NON_DEFAULT_LANGUAGES) {
    const prefix = `/${language}`;
    if (normalizedPathname === prefix || normalizedPathname.startsWith(`${prefix}/`)) {
      return language;
    }
  }

  return DEFAULT_LANGUAGE;
}

function stripLanguagePrefix(pathname: string): string {
  const normalizedPathname = normalizePathname(pathname);

  for (const language of NON_DEFAULT_LANGUAGES) {
    const prefix = `/${language}`;
    if (normalizedPathname === prefix) {
      return "/";
    }
    if (normalizedPathname.startsWith(`${prefix}/`)) {
      return normalizedPathname.slice(prefix.length);
    }
  }

  return normalizedPathname;
}

export function getLocalizedPath(pathname: string, language: Language): string {
  const basePath = stripLanguagePrefix(pathname);
  if (language === DEFAULT_LANGUAGE) {
    return basePath;
  }

  const prefix = `/${language}`;
  return basePath === "/" ? prefix : `${prefix}${basePath}`;
}

export function localizeHref(href: string, currentPathname: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) {
    return href;
  }

  const hashIndex = href.indexOf("#");
  const queryIndex = href.indexOf("?");
  const splitIndex = [hashIndex, queryIndex]
    .filter((index) => index >= 0)
    .sort((a, b) => a - b)[0];

  const path = splitIndex === undefined ? href : href.slice(0, splitIndex);
  const suffix = splitIndex === undefined ? "" : href.slice(splitIndex);

  const language = getLanguageFromPathname(currentPathname);
  const localizedPath = getLocalizedPath(path, language);
  return `${localizedPath}${suffix}`;
}

export function getTranslations(language: Language): Translations {
  return translations[language];
}
