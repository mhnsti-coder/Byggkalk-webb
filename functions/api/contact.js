const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  }
});

export async function onRequestGet({ env }) {
  return json({
    configured: Boolean(env?.RESEND_API_KEY),
    resendBindingNames: Object.keys(env || {}).filter((key) => key.toUpperCase().includes("RESEND")),
    branch: env?.CF_PAGES_BRANCH || "unknown"
  });
}

export async function onRequestPost({ request, env }) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return json({ error: "Ogiltig förfrågan." }, 415);
  }

  let data;
  try {
    const raw = await request.text();
    if (raw.length > 12000) return json({ error: "Meddelandet är för stort." }, 413);
    data = JSON.parse(raw);
  } catch {
    return json({ error: "Formuläret innehöll ogiltiga uppgifter." }, 400);
  }

  if (typeof data.company === "string" && data.company.trim()) {
    return json({ ok: true });
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const subject = typeof data.subject === "string" ? data.subject.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (!name || name.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      !subject || subject.length > 150 || !message || message.length > 5000) {
    return json({ error: "Kontrollera att alla fält är ifyllda korrekt." }, 400);
  }

  if (!env.RESEND_API_KEY) {
    return json({ error: "E-postutskicket är inte konfigurerat. Försök igen senare." }, 503);
  }

  const safeSubject = subject.replace(/[\r\n]+/g, " ");
  const mailText = [
    "Nytt meddelande via byggkalk.se",
    "",
    "Namn: " + name,
    "E-post: " + email,
    "Ämne: " + safeSubject,
    "",
    "Meddelande:",
    message
  ].join("\n");

  let mailResponse;
  try {
    mailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + env.RESEND_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "ByggKalk <kontakt@byggkalk.se>",
        to: ["mhnsti@gmail.com"],
        reply_to: email,
        subject: "Kontaktformulär: " + safeSubject,
        text: mailText
      })
    });
  } catch {
    return json({ error: "Kunde inte nå mejltjänsten. Försök igen senare." }, 502);
  }

  if (!mailResponse.ok) {
    return json({ error: "Meddelandet kunde inte skickas via e-post. Försök igen senare." }, 502);
  }

  // Keep the private database copy as a secondary record; email delivery is primary.
  try {
    await fetch("https://gjjtavsxpznxcuzfoqfq.supabase.co/functions/v1/website-contact-inbox", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Origin": request.headers.get("Origin") || ""
      },
      body: JSON.stringify({ name, email, subject: safeSubject, message })
    });
  } catch {
    // Email delivery remains successful if the backup copy is temporarily unavailable.
  }

  return json({ ok: true });
}
