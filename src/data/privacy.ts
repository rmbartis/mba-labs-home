// In its own file because Astro runs getStaticPaths() apart from the rest of a page's script: a function
// defined beside it there doesn't exist when it runs, but an import does.
// Extracts the substantive markup from the standalone privacy.html doc
// (the single source of truth, maintained in the GeoNap app repo) and
// reshapes it to match the tag/class conventions the dark-themed
// .privacy-body styles on this site expect.
export function extractPrivacyHtml(raw: string): string | null {
	const containerMatch = raw.match(/<div class="container">([\s\S]*?)<\/div>\s*<\/body>/);
	let html = containerMatch ? containerMatch[1] : null;
	if (!html) return null;

	const updatedMatch = html.match(/<p class="updated">(Last updated:.*?)<\/p>/);
	const updatedLine = updatedMatch ? `<p class="privacy-updated">${updatedMatch[1]}</p>` : '';
	const noteMatch = html.match(/<p class="updated web-note">([\s\S]*?)<\/p>/);
	// The standalone doc links out with a full URL (it's viewed off-site); on
	// the site itself that should be an in-page hash link so our JS-measured
	// scroll offset (see scrollToId below) handles it instead of the browser's
	// native, imprecise fragment jump.
	const noteInner = noteMatch ? noteMatch[1].replace(/href="https:\/\/mba-labs\.com\/products\/geonap\/#pv-sec-privacy"/, 'href="#pv-sec-privacy"') : '';
	const noteLine = noteInner ? `<p class="privacy-note">${noteInner}</p>` : '';
	html = html.replace(/<header>[\s\S]*?<\/header>/, updatedLine + noteLine);

	html = html.replace('<p class="intro">', '<p>');
	html = html.replace(/<section(?:\s+id="[^"]*")?>/g, '').replace(/<\/section>/g, '');
	html = html.replace(/<h2>/g, '<h3>').replace(/<\/h2>/g, '</h3>');
	html = html.replace(/<footer>\s*([\s\S]*?)\s*<\/footer>/, (_m, inner) => `<p class="privacy-footer">${inner.trim()}</p>`);

	return html.trim();
}
