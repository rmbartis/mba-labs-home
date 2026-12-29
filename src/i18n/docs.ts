// The long pages' translations: src/i18n/docs/<doc>.<lang>.json, {English block: translation}. The English white paper and
// Plaid guide are in src/components/docs; change a paragraph there and its line here, in every language.
import type { Lang } from '.';
const files = import.meta.glob('./docs/*.json', { eager: true, import: 'default' }) as Record<string, Record<string, string>>;
export const docText = (doc: string, lang: Lang): Record<string, string> => files[`./docs/${doc}.${lang}.json`] ?? {};
