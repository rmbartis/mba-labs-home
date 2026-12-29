// The site in other languages. English is what the pages are written in; every other language is a list of
// {English text: translation} in <code>.json, used at build time: each page is built once per language
// (/ is English, /es/, /fr/, … the others). A text missing from a list shows in English and is named in the build log.
import es from "./es.json";
import fr from "./fr.json";
import zh from "./zh.json";
import vi from "./vi.json";
import tl from "./tl.json";

export const LANGS = [
	{ code: "en", name: "English", html: "en" },
	{ code: "es", name: "Español", html: "es" },
	{ code: "fr", name: "Français (Canada)", html: "fr-CA" },
	{ code: "zh", name: "中文（简体）", html: "zh-Hans" },
	{ code: "vi", name: "Tiếng Việt", html: "vi" },
	{ code: "tl", name: "Tagalog", html: "tl" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];
const TEXT: Record<string, Record<string, string>> = { es, fr, zh, vi, tl };
const told = new Set<string>();

/** t("English text") for one language; {name} in the text is filled from ``vars``. */
export function translator(lang: Lang) {
	return (en: string, vars: Record<string, string | number> = {}): string => {
		const found = lang === "en" ? en : TEXT[lang][en];
		if (found === undefined && !told.has(lang + en)) {
			told.add(lang + en);
			console.warn(`[i18n] ${lang}: no translation for ${JSON.stringify(en)}`);
		}
		return (found ?? en).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
	};
}

/** The address of a page in one language: ("es", "/products/budget") -> "/es/products/budget". */
export const at = (lang: Lang, path: string) => (lang === "en" ? path : `/${lang}${path}`);
export const htmlLang = (lang: Lang) => LANGS.find((l) => l.code === lang)!.html;
/** getStaticPaths for the pages under /[lang]/ */
export const OTHERS = LANGS.filter((l) => l.code !== "en").map((l) => l.code) as Lang[];
