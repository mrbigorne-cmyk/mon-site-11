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
  'Disallow: /admin\n\n' +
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

    if (url.pathname === "/api/messages") {
      if (request.method === "GET") {
        const auth = request.headers.get("Authorization");
        if (auth !== `Bearer ${ADMIN_PASSWORD}`) {
          return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });
        }
        const raw = await env.BIGELEC_KV.get("contact_messages");
        const list = raw ? JSON.parse(raw) : [];
        return new Response(JSON.stringify(list), {
          headers: { "Content-Type": "application/json" },
        });
      }

      if (request.method === "POST") {
        const body = await request.json();
        const raw = await env.BIGELEC_KV.get("contact_messages");
        const list = raw ? JSON.parse(raw) : [];
        const newMsg = {
          id: Date.now().toString(),
          name: String(body.name || ""),
          email: String(body._replyto || body.email || ""),
          phone: String(body.phone || ""),
          message: String(body.message || ""),
          date: new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" }),
          status: "Nouveau",
        };
        list.unshift(newMsg);
        await env.BIGELEC_KV.put("contact_messages", JSON.stringify(list));
        return new Response(JSON.stringify({ ok: true }), {
          headers: { "Content-Type": "application/json" },
        });
      }

      if (request.method === "PATCH") {
        const auth = request.headers.get("Authorization");
        if (auth !== `Bearer ${ADMIN_PASSWORD}`) {
          return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });
        }
        const body = await request.json();
        const raw = await env.BIGELEC_KV.get("contact_messages");
        const list = raw ? JSON.parse(raw) : [];
        const updated = list.map((m) =>
          m.id === body.id ? { ...m, status: body.status } : m
        );
        await env.BIGELEC_KV.put("contact_messages", JSON.stringify(updated));
        return new Response(JSON.stringify(updated), {
          headers: { "Content-Type": "application/json" },
        });
      }

      if (request.method === "DELETE") {
        const auth = request.headers.get("Authorization");
        if (auth !== `Bearer ${ADMIN_PASSWORD}`) {
          return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });
        }
        const id = url.searchParams.get("id");
        const raw = await env.BIGELEC_KV.get("contact_messages");
        const list = raw ? JSON.parse(raw) : [];
        const updated = list.filter((m) => m.id !== id);
        await env.BIGELEC_KV.put("contact_messages", JSON.stringify(updated));
        return new Response(JSON.stringify(updated), {
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    if (url.pathname === "/api/stats") {
      const defaultStats = {
        visits: 0,
        devisClicks: 0,
        sources: { Google: 0, "Bing / IA": 0, Réseaux: 0, Direct: 0 },
      };

      if (request.method === "GET") {
        const auth = request.headers.get("Authorization");
        if (auth !== `Bearer ${ADMIN_PASSWORD}`) {
          return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });
        }
        const raw = await env.BIGELEC_KV.get("site_stats");
        const stats = raw ? JSON.parse(raw) : defaultStats;
        return new Response(JSON.stringify(stats), {
          headers: { "Content-Type": "application/json" },
        });
      }

      if (request.method === "POST") {
        const body = await request.json();
        const raw = await env.BIGELEC_KV.get("site_stats");
        const stats = raw ? JSON.parse(raw) : defaultStats;

        if (body.type === "visit") {
          stats.visits = (stats.visits || 0) + 1;
          const ref = String(body.referrer || "").toLowerCase();
          let source = "Direct";
          if (ref.includes("google.")) source = "Google";
          else if (ref.includes("bing.") || ref.includes("chatgpt") || ref.includes("perplexity") || ref.includes("copilot")) source = "Bing / IA";
          else if (ref.includes("facebook") || ref.includes("instagram") || ref.includes("linkedin") || ref.includes("t.co")) source = "Réseaux";
          stats.sources = stats.sources || { Google: 0, "Bing / IA": 0, Réseaux: 0, Direct: 0 };
          stats.sources[source] = (stats.sources[source] || 0) + 1;
        } else if (body.type === "devis") {
          stats.devisClicks = (stats.devisClicks || 0) + 1;
        } else if (body.type === "reset") {
          const auth = request.headers.get("Authorization");
          if (auth !== `Bearer ${ADMIN_PASSWORD}`) {
            return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });
          }
          await env.BIGELEC_KV.put("site_stats", JSON.stringify(defaultStats));
          return new Response(JSON.stringify(defaultStats), {
            headers: { "Content-Type": "application/json" },
          });
        }

        await env.BIGELEC_KV.put("site_stats", JSON.stringify(stats));
        return new Response(JSON.stringify({ ok: true }), {
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
