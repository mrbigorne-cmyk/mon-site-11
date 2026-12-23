const ADMIN_PASSWORD = "1109";

const P = "https://";
const H = "www." + "bigelec" + ".fr";
const S = "http://" + "www." + "sitemaps" + ".org" + "/schemas/" + "sitemap/" + "0.9";

const SITEMAP_XML =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="' + S + '">\n' +
  '  <url><loc>' + P + H + '/</loc></url>\n' +
  '  <url><loc>' + P + H + '/services</loc></url>\n' +
  '</urlset>';

const ROBOTS_TXT =
  'User-agent: *\n' +
  'Allow: /\n' +
  'Disallow: /admin1109\n\n' +
  'Sitemap: ' + P + H + '/sitemap.xml';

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

    if (url.pathname === "/api/realisations") {
      if (request.method === "GET") {
        const raw = await env.BIGELEC_KV.get("realisations_list");
        const list = raw ? JSON.parse(raw) : [];
        return new Response(JSON.stringify(list), {
          headers: { "Content-Type": "application/json" },
        });
      }

      if (request.method === "POST") {
        const auth = request.headers.get("Authorization");
        if (auth !== `Bearer ${ADMIN_PASSWORD}`) {
          return new Response(JSON.stringify({ error: "Mot de passe incorrect" }), { status: 401 });
        }
        const body = await request.json();
        const raw = await env.BIGELEC_KV.get("realisations_list");
        const list = raw ? JSON.parse(raw) : [];
        const newItem = {
          id: Date.now().toString(),
          title: String(body.title || "Réalisation BIGELEC"),
          location: String(body.location || "Velaux"),
          description: String(body.description || ""),
          image: String(body.image || ""),
          date: new Date().toLocaleDateString("fr-FR"),
        };
        list.unshift(newItem);
        await env.BIGELEC_KV.put("realisations_list", JSON.stringify(list));
        return new Response(JSON.stringify(list), {
          headers: { "Content-Type": "application/json" },
        });
      }

      if (request.method === "DELETE") {
        const auth = request.headers.get("Authorization");
        if (auth !== `Bearer ${ADMIN_PASSWORD}`) {
          return new Response(JSON.stringify({ error: "Mot de passe incorrect" }), { status: 401 });
        }
        const id = url.searchParams.get("id");
        const raw = await env.BIGELEC_KV.get("realisations_list");
        const list = raw ? JSON.parse(raw) : [];
        const updated = list.filter((item) => item.id !== id);
        await env.BIGELEC_KV.put("realisations_list", JSON.stringify(updated));
        return new Response(JSON.stringify(updated), {
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
