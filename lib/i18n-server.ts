// The reader's language on the server (pages, layouts, API answers).
import { cookies, headers } from "next/headers";
import { BROWSER_LANGUAGE, LOCALE_COOKIE, interfaceLocale, translate, type Locale } from "./i18n";
import { translateLabel } from "./i18n-labels";
import { currentUser } from "./auth";
import { fixedLanguage } from "./user-locale";
import { ensureCatalog } from "./i18n-catalogs-server";

// A language fixed in the profile wins: the cookie can be stale or doubled
// (flowplan.org shares one with the website and the docs). Its catalogue
// is loaded on return, so translate(locale) and serverT() find it.
export async function requestLocale(): Promise<Locale> {
  return (await requestLanguage()).locale;
}
export async function requestLanguage() {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  const fixed = await profileLanguage();
  const cookie = cookieStore.get(LOCALE_COOKIE)?.value;
  const locale = fixed ?? interfaceLocale(cookie, headerStore.get("accept-language"));
  await ensureCatalog(locale);
  return { locale, automatic: !fixed && cookie === BROWSER_LANGUAGE };
}
async function profileLanguage() {
  try {
    const user = await currentUser();
    return user && !user.demo ? (await fixedLanguage(user.id)) : null;
  } catch {
    return null;
  }
}
// Like useT(): t(de, en), or t(label) for the German tables in lib.
export async function serverT() {
  const locale = await requestLocale();
  const pick = translate(locale);
  return (de: string, en?: string) =>
    en === undefined ? translateLabel(de, locale) : pick(de, en);
}
