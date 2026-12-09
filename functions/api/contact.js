const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  }
});

export async function onRequestPost({ request, env }) {
  if (!env.RESEND_API_KEY) {
    return json({ error: "Kontaktformuläret är inte aktiverat ännu. Mejla micke@byggkalk.se." }, 503);
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return json({ error: "Ogiltig förfrågan." }, 415);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ error: "Formuläret innehöll ogiltiga uppgifter." }, 400);
  }

  // Honeypot: silently accept bot submissions without sending email.
  if (typeof data.company === "string" && data.company.trim()) {
    return json({ ok: true });
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const phone = typeof data.phone === "string" ? data.phone.trim() : "";
  const subject = typeof data.subject === "string" ? data.subject.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      !phone || phone.length > 30 || !subject || subject.length > 150 || !message || message.length > 5000) {
    return json({ error: "Kontrollera att alla fält är ifyllda korrekt." }, 400);
  }

  const safeSubject = subject.replace(/[\r\n]+/g, " ");
  const text = [
    "Nytt meddelande via byggkalk.se",
    "",
    "Namn: " + name,
    "E-post: " + email,
    "Mobilnummer: " + (phone || "Ej angivet"),
    "Ämne: " + safeSubject,
    "",
    "Meddelande:",
    message
  ].join("\n");

  let response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + env.RESEND_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "ByggKalk <kontakt@byggkalk.se>",
        to: ["micke@byggkalk.se"],
        reply_to: email,
        subject: "Kontaktformulär: " + safeSubject,
        text
      })
    });
  } catch {
    return json({ error: "Kunde inte nå mejltjänsten. Försök igen senare." }, 502);
  }

  if (!response.ok) {
    return json({ error: "Meddelandet kunde inte skickas just nu. Försök igen senare." }, 502);
  }

  return json({ ok: true });
}
