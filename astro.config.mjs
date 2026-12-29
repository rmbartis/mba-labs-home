// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
	site: "https://mba-labs.com",
	integrations: [sitemap()],
	// The styles go inside each page. As a separate file, a visitor who loads a page while a new
	// version is going live can get the page without its styles.
	build: { inlineStylesheets: "always" },
	adapter: cloudflare({
		platformProxy: {
			enabled: true,
		},
	}),
});
