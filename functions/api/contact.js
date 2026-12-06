const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  }
});

export async function onRequestPost({ request }) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return json({ error: "Ogiltig förfrågan." }, 415);
  }

  let body;
  try {
    body = await request.text();
    if (body.length > 12000) return json({ error: "Meddelandet är för stort." }, 413);
    JSON.parse(body);
  } catch {
    return json({ error: "Formuläret innehöll ogiltiga uppgifter." }, 400);
  }

  try {
    const origin = request.headers.get("Origin") || "";
    const response = await fetch(
      "https://gjjtavsxpznxcuzfoqfq.supabase.co/functions/v1/website-contact-inbox",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Origin": origin
        },
        body
      }
    );

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      return json(
        { error: result.error || "Meddelandet kunde inte sparas just nu. Försök igen senare." },
        response.status >= 400 && response.status < 500 ? response.status : 502
      );
    }

    return json({ ok: true });
  } catch {
    return json({ error: "Kunde inte nå kontaktinkorgen. Försök igen senare." }, 502);
  }
}
