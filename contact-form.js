(() => {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#contact-form-status");
  if (!form || !status) return;

  const params = new URLSearchParams(window.location.search);
  if (params.get("arende") === "demo") {
    const subject = form.querySelector('[name="subject"]');
    const message = form.querySelector('[name="message"]');
    if (subject) subject.value = "Bokning av personlig demo";
    if (message) message.value = "Hej! Jag är intresserad av en personlig demonstration av ByggKalk. Kontakta mig gärna så kommer vi överens om en tid.";
  }

  const submit = form.querySelector('button[type="submit"]');
  const setStatus = (message, isError = false) => {
    status.textContent = message;
    status.classList.toggle("is-error", isError);
    status.classList.toggle("is-success", !isError && Boolean(message));
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form).entries());
    submit.disabled = true;
    submit.classList.add("is-sending");
    submit.querySelector("span").textContent = "SKICKAR…";
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Meddelandet kunde inte skickas just nu. Försök igen senare.");
      }

      form.reset();
      setStatus("Tack! Ditt meddelande har skickats. Vi återkommer så snart vi kan.");
    } catch (error) {
      setStatus(error.message || "Något gick fel. Försök igen senare eller mejla micke@byggkalk.se.", true);
    } finally {
      submit.disabled = false;
      submit.classList.remove("is-sending");
      submit.querySelector("span").textContent = "SKICKA MEDDELANDE";
    }
  });
})();