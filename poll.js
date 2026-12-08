(() => {
  const poll = document.querySelector(".home-poll");
  if (!poll) return;

  const buttons = [...poll.querySelectorAll("[data-poll-choice]")];
  const status = poll.querySelector(".poll-status");
  const results = poll.querySelector(".poll-results");
  const labels = { yes: "Ja", maybe: "Kanske", no: "Nej" };
  let busy = false;

  function setStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle("is-error", isError);
  }

  function render(data) {
    const total = Number(data.total || 0);
    for (const choice of ["yes", "maybe", "no"]) {
      const count = Number(data.counts?.[choice] || 0);
      const percent = total ? Math.round((count / total) * 100) : 0;
      const row = results.querySelector(`[data-result="${choice}"]`);
      row.querySelector(".poll-result-count").textContent = count;
      row.querySelector(".poll-result-percent").textContent = percent + "%";
      row.querySelector(".poll-result-fill").style.width = percent + "%";
    }
    results.querySelector(".poll-total").textContent = total;
    results.hidden = false;
    if (data.hasVoted) {
      buttons.forEach((button) => { button.disabled = true; button.classList.add("is-locked"); });
      setStatus("Tack! Din röst är registrerad. Resultatet visas här ovan.");
    }
  }

  async function load() {
    try {
      const response = await fetch("/api/votes", { headers: { Accept: "application/json" }, credentials: "same-origin" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Omröstningen kunde inte laddas.");
      render(data);
      if (!data.hasVoted) setStatus("En röst per webbläsare. Ingen namn- eller e-postadress sparas.");
    } catch (error) {
      setStatus(error.message || "Omröstningen är tillfälligt otillgänglig.", true);
      buttons.forEach((button) => { button.disabled = true; });
    }
  }

  buttons.forEach((button) => button.addEventListener("click", async () => {
    if (busy || button.disabled) return;
    busy = true;
    buttons.forEach((item) => { item.disabled = true; });
    setStatus("Registrerar din röst …");
    try {
      const response = await fetch("/api/votes", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ choice: button.dataset.pollChoice }),
      });
      const data = await response.json();
      if (!response.ok && response.status !== 409) throw new Error(data.error || "Kunde inte registrera rösten.");
      render({ ...data, hasVoted: true });
      if (data.message) setStatus(data.message);
    } catch (error) {
      setStatus(error.message || "Något gick fel. Försök igen.", true);
      buttons.forEach((item) => { item.disabled = false; });
    } finally {
      busy = false;
    }
  }));

  load();
  window.setInterval(load, 60000);
})();
