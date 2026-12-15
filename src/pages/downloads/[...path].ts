// Serves desktop-app downloads (e.g. /downloads/budget/Budget-macOS.zip) from
// the R2 bucket bound as DOWNLOADS (wrangler.json). Files are too large for
// Worker static assets (25 MiB limit), so they live in R2 and are uploaded by
// each app's release workflow. Only known product folders and .zip / .exe
// (Windows installer) and .apk (Android tablet app) files are served, plus the
// past versions the release workflow keeps (budget/versions/v<tag>/<file>) and
// their list (budget/versions.json), which the product page reads.
import type { APIRoute } from "astro";

export const prerender = false;

const ALLOWED = /^(budget)\/(versions\/v\d{8}-\d{6}\/)?[A-Za-z0-9._-]+\.(zip|exe|apk)$|^budget\/versions\.json$/;

const CONTENT_TYPES: Record<string, string> = {
	zip: "application/zip",
	exe: "application/vnd.microsoft.portable-executable",
	apk: "application/vnd.android.package-archive",
	json: "application/json; charset=utf-8",
};

async function serve(path: string | undefined, env: Env, head: boolean): Promise<Response> {
	const key = path ?? "";
	if (!ALLOWED.test(key) || !env.DOWNLOADS) {
		return new Response("Not found", { status: 404 });
	}
	const obj = head ? await env.DOWNLOADS.head(key) : await env.DOWNLOADS.get(key);
	if (!obj) {
		return new Response("This download isn't available yet. Please check back soon.", {
			status: 404,
			headers: { "content-type": "text/plain; charset=utf-8" },
		});
	}
	const headers = new Headers();
	obj.writeHttpMetadata(headers);
	headers.set("content-type", CONTENT_TYPES[key.split(".").pop() ?? ""] ?? "application/octet-stream");
	headers.set("content-length", String(obj.size));
	headers.set("etag", obj.httpEtag);
	if (!key.endsWith(".json")) headers.set("content-disposition", `attachment; filename="${key.split("/").pop()}"`);
	// Short cache so a new release shows up quickly.
	headers.set("cache-control", "public, max-age=300");
	const body = head ? null : (obj as R2ObjectBody).body;
	return new Response(body, { headers });
}

export const GET: APIRoute = ({ params, locals }) =>
	serve(params.path, locals.runtime.env as Env, false);

export const HEAD: APIRoute = ({ params, locals }) =>
	serve(params.path, locals.runtime.env as Env, true);
