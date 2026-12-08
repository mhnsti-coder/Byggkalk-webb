const COOKIE_NAME = "byggkalk_poll_id";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const ALLOWED = new Set(["yes", "maybe", "no"]);

function getCookie(request, name) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith(name + "="));
  return match ? match.slice(name.length + 1) : null;
}

function makeCookie(value) {
  return `${COOKIE_NAME}=${value}; Path=/; Max-Age=${COOKIE_MAX_AGE}; HttpOnly; Secure; SameSite=Lax`;
}

async function hash(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}

async function getResults(db) {
  const rows = await db.prepare(
    "SELECT choice, COUNT(*) AS count FROM poll_votes GROUP BY choice"
  ).all();
  const counts = { yes: 0, maybe: 0, no: 0 };
  for (const row of rows.results || []) {
    if (Object.prototype.hasOwnProperty.call(counts, row.choice)) counts[row.choice] = Number(row.count);
  }
  const total = counts.yes + counts.maybe + counts.no;
  return { total, counts };
}

export async function onRequestGet({ request, env }) {
  if (!env.VOTES_DB) return json({ error: "Omröstningen är inte konfigurerad ännu." }, 503);
  try {
    const results = await getResults(env.VOTES_DB);
    const visitorId = getCookie(request, COOKIE_NAME);
    let hasVoted = false;
    if (visitorId) {
      const visitorHash = await hash(visitorId);
      const existing = await env.VOTES_DB.prepare(
        "SELECT 1 AS found FROM poll_votes WHERE visitor_hash = ? LIMIT 1"
      ).bind(visitorHash).first();
      hasVoted = Boolean(existing);
    }
    return json({ ...results, hasVoted });
  } catch {
    return json({ error: "Kunde inte hämta omröstningen just nu." }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.VOTES_DB) return json({ error: "Omröstningen är inte konfigurerad ännu." }, 503);
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) return json({ error: "Ogiltig förfrågan." }, 403);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Ogiltigt svar." }, 400);
  }
  if (!body || !ALLOWED.has(body.choice)) return json({ error: "Välj Ja, Kanske eller Nej." }, 400);

  let visitorId = getCookie(request, COOKIE_NAME);
  const isNewVisitor = !visitorId;
  if (!visitorId) visitorId = crypto.randomUUID();

  try {
    const visitorHash = await hash(visitorId);
    const existing = await env.VOTES_DB.prepare(
      "SELECT 1 AS found FROM poll_votes WHERE visitor_hash = ? LIMIT 1"
    ).bind(visitorHash).first();
    if (existing) {
      const results = await getResults(env.VOTES_DB);
      return json({ ...results, hasVoted: true, message: "Du har redan röstat från den här webbläsaren." });
    }

    await env.VOTES_DB.prepare(
      "INSERT INTO poll_votes (visitor_hash, choice) VALUES (?, ?)"
    ).bind(visitorHash, body.choice).run();

    const results = await getResults(env.VOTES_DB);
    return json({ ...results, hasVoted: true, message: "Tack för din röst!" }, 201, {
      "Set-Cookie": makeCookie(visitorId),
    });
  } catch {
    const existing = await env.VOTES_DB.prepare(
      "SELECT 1 AS found FROM poll_votes WHERE visitor_hash = ? LIMIT 1"
    ).bind(visitorHash).first().catch(() => null);
    if (existing) {
      const results = await getResults(env.VOTES_DB);
      return json({ ...results, hasVoted: true, message: "Du har redan röstat från den här webbläsaren." }, 409);
    }
    return json({ error: "Rösten kunde inte sparas just nu. Försök igen om en liten stund." }, 500);
  }
}
