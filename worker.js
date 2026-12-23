const ADMIN_PASSWORD = "1109";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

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
