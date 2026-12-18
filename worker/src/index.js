// Contact form backend for alimostaghimi.ir, running on Cloudflare Workers.
//
// The site's form POSTs JSON to https://api.alimostaghimi.ir/contact.
// This Worker checks the message and forwards it to Ali on Telegram.
//
// Secrets (set with `npx wrangler secret put NAME`, never in this file):
//   TELEGRAM_BOT_TOKEN  token from @BotFather
//   TELEGRAM_CHAT_ID    Ali's chat id with the bot
// Variable (in wrangler.toml):
//   ALLOWED_ORIGINS     comma-separated origins allowed to send messages

const LIMITS = { name: 100, email: 200, company: 150, topic: 100, message: 5000, budget: 200, lang: 5, page: 200 };
const MIN_FILL_MS = 3000;          // faster than this is almost always a bot
const MAX_PER_IP_PER_HOUR = 5;     // best effort: counted per Worker instance
const recent = new Map();          // ip -> [timestamps]

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
    const cors = allowed.includes(origin)
      ? { "Access-Control-Allow-Origin": origin, "Vary": "Origin" }
      : {};

    if (url.pathname !== "/contact") return json({ ok: false, error: "not_found" }, 404, cors);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: { ...cors, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" },
      });
    }
    if (request.method !== "POST") return json({ ok: false, error: "method_not_allowed" }, 405, cors);
    if (!cors["Access-Control-Allow-Origin"]) return json({ ok: false, error: "origin_not_allowed" }, 403, cors);

    let data;
    try {
      data = await request.json();
    } catch {
      return json({ ok: false, error: "bad_json" }, 400, cors);
    }
    if (!data || typeof data !== "object") return json({ ok: false, error: "bad_json" }, 400, cors);

    // Bots: a filled hidden field, or a form sent too fast. Pretend it worked.
    if (data.website) return json({ ok: true }, 200, cors);
    const elapsed = Date.now() - Number(data.startedAt || 0);
    if (!(elapsed >= MIN_FILL_MS)) return json({ ok: true }, 200, cors);

    const f = {};
    for (const [key, max] of Object.entries(LIMITS)) {
      const v = typeof data[key] === "string" ? data[key].trim() : "";
      if (v.length > max) return json({ ok: false, error: "too_long", field: key }, 400, cors);
      f[key] = v;
    }
    if (!f.name || !f.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
      return json({ ok: false, error: "missing_fields" }, 400, cors);
    }

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const now = Date.now();
    const hits = (recent.get(ip) || []).filter(t => now - t < 3600_000);
    if (hits.length >= MAX_PER_IP_PER_HOUR) return json({ ok: false, error: "rate_limited" }, 429, cors);
    hits.push(now);
    recent.set(ip, hits);

    if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
      return json({ ok: false, error: "not_configured" }, 500, cors);
    }

    const country = request.cf && request.cf.country ? request.cf.country : "?";
    const lines = ["<b>📩 New message from alimostaghimi.ir</b>", "", `<b>Name:</b> ${esc(f.name)}`, `<b>Email:</b> ${esc(f.email)}`];
    if (f.company) lines.push(`<b>Company:</b> ${esc(f.company)}`);
    if (f.topic) lines.push(`<b>Topic:</b> ${esc(f.topic)}`);
    if (f.budget) lines.push(`<b>Budget &amp; timeline:</b> ${esc(f.budget)}`);
    lines.push("", esc(f.message), "", `<i>Page: ${esc(f.page || "?")} · Language: ${esc(f.lang || "?")} · Country: ${esc(country)}</i>`);

    const tg = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: lines.join("\n"), parse_mode: "HTML", disable_web_page_preview: true }),
    });
    if (!tg.ok) {
      console.log("Telegram error", tg.status, await tg.text());
      return json({ ok: false, error: "send_failed" }, 502, cors);
    }
    return json({ ok: true }, 200, cors);
  },
};

function json(body, status, headers) {
  return new Response(JSON.stringify(body), { status, headers: { ...headers, "Content-Type": "application/json" } });
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
