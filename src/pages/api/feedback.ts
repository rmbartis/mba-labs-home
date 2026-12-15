// The product pages' Feedback & Suggestions form. Each message is kept in R2
// (feedback/<product>/...) and emailed to the product's inbox through Cloudflare
// Email Sending, from feedback@mail.mba-labs.com to admin@mba-labs.com (wrangler.json:
// SEND_EMAIL, which may only send to that verified address). The subject and the
// first line say it came from the website and which product page. The page says
// "sent" only when this answers ok.
import type { APIRoute } from "astro";

export const prerender = false;

const INBOX = "admin@mba-labs.com";
const TO: Record<string, { name: string }> = {
	budget: { name: "Chapters Budget" },
	geonap: { name: "GeoNap" },
};
const FROM = { email: "feedback@mail.mba-labs.com", name: "MBA-Labs website" };
const EMAIL = /^[^\s@<>"]{1,64}@[^\s@<>"]{1,190}\.[A-Za-z]{2,}$/;

const json = (body: object, status = 200) =>
	new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

export const POST: APIRoute = async ({ request, locals }) => {
	const env = locals.runtime.env as Env;
	let d: Record<string, unknown>;
	try {
		d = await request.json();
	} catch {
		return json({ ok: false, error: "Please try again." }, 400);
	}
	const product = String(d.product ?? "");
	const dest = TO[product];
	const message = String(d.message ?? "").replace(/\r\n/g, "\n").trim();
	const from = String(d.email ?? "").trim();
	if (!dest) return json({ ok: false, error: "Unknown product." }, 400);
	if (message.length < 3) return json({ ok: false, error: "Please write a message first." }, 400);
	if (message.length > 5000) return json({ ok: false, error: "Please keep it under 5,000 characters." }, 400);
	if (from && !EMAIL.test(from)) return json({ ok: false, error: "That email address doesn't look right." }, 400);
	// spam traps: a hidden field people never fill in, and a form sent within two seconds of the page opening
	if (String(d.website ?? "") || Number(d.elapsed ?? 99999) < 2000) return json({ ok: true });

	const when = new Date().toISOString();
	const page = String(request.headers.get("referer") ?? "").slice(0, 300);
	const record = { product, when, email: from || null, message, page, country: (request as any).cf?.country ?? null };
	let stored = false;
	try {
		await env.DOWNLOADS.put(`feedback/${product}/${when.replace(/[:.]/g, "-")}-${crypto.randomUUID().slice(0, 8)}.json`,
			JSON.stringify(record, null, 2), { httpMetadata: { contentType: "application/json" } });
		stored = true;
	} catch (e) {
		console.error("feedback: not stored", e);
	}
	try {
		await env.SEND_EMAIL.send({
			from: FROM,
			to: INBOX,
			...(from ? { replyTo: from } : {}),
			subject: `[Website feedback] ${dest.name}${from ? " from " + from : ""}`,
			text: `Source: mba-labs.com website, ${dest.name} page, Feedback & Suggestions form\n` +
				`Sent: ${when}\n${from ? "Reply goes to: " + from : "No reply address given."}${page ? "\nPage: " + page : ""}\n\n--\n\n${message}`,
		});
	} catch (e) {
		console.error("feedback: not emailed", e);
		if (!stored) return json({ ok: false, error: "Sorry, it couldn't be sent. Please email us instead." }, 502);
	}
	return json({ ok: true });
};
