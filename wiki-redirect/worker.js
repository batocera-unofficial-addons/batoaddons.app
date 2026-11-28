// wiki.batoaddons.app -> batoaddons.app/docs: every old Wiki.js page (with or
// without /en/, any case) 301s to its docs page; anything else to /docs/.
import redirects from "./redirects.json";

const SITE = "https://batoaddons.app";

export default {
	fetch(request) {
		const path = new URL(request.url).pathname.replace(/\/+$/, "") || "/";
		const target = redirects[path] ?? redirects[path.toLowerCase()] ?? "/docs/";
		return new Response(null, {
			status: 301,
			headers: { Location: SITE + target, "Cache-Control": "public, max-age=86400" },
		});
	},
};
