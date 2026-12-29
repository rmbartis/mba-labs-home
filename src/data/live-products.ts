import { PRODUCTS } from './products';
import { extractPrivacyHtml } from './privacy';

/** The products, with each privacy statement read from where it is kept (once per build). */
async function load() {
	const products = { ...PRODUCTS };

	for (const slug of Object.keys(products)) {
		const product = products[slug];
		if (!product.privacyUrl) continue;
		try {
			const res = await fetch(product.privacyUrl);
			if (!res.ok) {
				console.warn(`[privacy] fetch failed (${res.status}) for ${product.privacyUrl}, using bundled fallback`);
				continue;
			}
			const raw = await res.text();
			const extracted = extractPrivacyHtml(raw);
			if (extracted) {
				products[slug] = { ...product, privacy: extracted };
			} else {
				console.warn(`[privacy] could not parse ${product.privacyUrl}, using bundled fallback`);
			}
		} catch (err) {
			console.warn(`[privacy] fetch error for ${product.privacyUrl}, using bundled fallback:`, err);
		}
	}

	return products;
}

let loaded: ReturnType<typeof load> | undefined;
export const liveProducts = () => (loaded ??= load());
