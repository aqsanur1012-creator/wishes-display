// Read-only API for the wishes display page.
// Reads the same Cloudflare D1 table (wishes) that the form worker writes to.
const MAX_WISHES = 200;

const CORS = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Methods": "GET, OPTIONS",
	"Access-Control-Allow-Headers": "Content-Type",
};

function json(body, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			"Content-Type": "application/json; charset=utf-8",
			"Cache-Control": "no-store",
			...CORS,
		},
	});
}

export default {
	async fetch(request, env) {
		if (request.method === "OPTIONS") {
			return new Response(null, {
				status: 204,
				headers: { ...CORS, "Access-Control-Max-Age": "86400" },
			});
		}

		if (request.method !== "GET") {
			return json({ ok: false, error: "Method not allowed" }, 405);
		}

		const { pathname } = new URL(request.url);
		if (pathname !== "/" && pathname !== "/wishes") {
			return json({ ok: false, error: "Not found" }, 404);
		}

		if (!env.DB) {
			console.error("Missing D1 binding DB");
			return json({ ok: false, error: "Server not configured" }, 500);
		}

		try {
			const { results } = await env.DB.prepare(
				"SELECT id, name, message, created_at FROM wishes ORDER BY id DESC LIMIT ?",
			)
				.bind(MAX_WISHES)
				.all();
			return json({ ok: true, wishes: results || [] });
		} catch (err) {
			console.error("D1 read failed", err);
			return json({ ok: false, error: "Failed to load wishes" }, 500);
		}
	},
};
