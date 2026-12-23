const ADMIN_PASSWORD = "1109";

const SITE = ["https:", "", "www.bigelec.fr"].join("/");
const SCHEMA = ["http:", "", "www.sitemaps.org", "schemas", "sitemap", "0.9"].join("/");

const SITEMAP_XML = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  `<urlset xmlns="${SCHEMA}">`,
  '  <url>',
  `    <loc>${SITE}/</loc>`,
  '    <priority>1.0</priority>',
  '  </url>',
  '  <url>',
  `    <loc>${SITE}/services</loc>`,
  '    <priority>0.8</priority>',
  '  </url>',
  '</urlset>'
].join('\n');

const ROBOTS_TXT = [
  'User-agent: *',
  'Allow: /',
  'Disallow: /admin1109',
  '',
  `Sitemap: ${SITE}/sitemap.xml`
].join('\n');

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/sitemap.xml") {
      return new Response(SITEMAP_XML, {
        headers: { "Content-Type": "application/xml; charset=utf-8" },
      });
    }

    if (url.pathname === "/robots.txt") {
      return new Response(ROBOTS_TXT, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    if (url.pathname === "/api/visibility") {
      if (request.method === "GET") {
        const raw = await env.BIGELEC_KV.get("visibility");
        const data = raw ? JSON.parse(raw) : { realisations: false, contact: false };
        return new Response(JSON.stringify(data), {
          headers: { "Content-Type": "application/json" },
        });
      }

      if (request.method === "POST") {
        const auth = request.headers.get("Authorization");
        if (auth !== `Bearer ${ADMIN_PASSWORD}`) {
          return new Response(JSON.stringify({ error: "Mot de passe incorrect" }), { status: 401 });
        }
        const body = await request.json();
        const data = {
          realisations: Boolean(body.realisations),
          contact: Boolean(body.contact),
        };
        await env.BIGELEC_KV.put("visibility", JSON.stringify(data));
        return new Response(JSON.stringify(data), {
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
