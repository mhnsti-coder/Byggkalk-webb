# ByggKalk webb – STATUS

Senast avstämd: 2026-12-06

## Verifierat nuläge i GitHub och Cloudflare
- Repository: `mhnsti-coder/Byggkalk-webb`
- Aktiv arbetsgren: `byggkalk-aterstallning-varm`
- Senaste kodändring före denna dokumentationsavstämning: `8331909e15052a8e7d0988872ce11d06e5cbaeff` – `Replace abstract hero artwork with ByggKalk logo`
- Cloudflare Pages-projekt: `byggkalk-webb`
- Cloudflare-check för kodcommitten: ID `145894361857`, status `completed`, conclusion `success`
- Hashad deployment-preview: https://95e71523.byggkalk-webb.pages.dev
- Stabil branch preview (använd denna för löpande granskning): https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Produktionsdomän: https://byggkalk.se – inte ändrad.
- `main` är inte ändrad i detta arbete. Inga DNS- eller produktionsinställningar har ändrats.

OBS: Den hashade URL:en hör till en specifik deployment. Branch preview-URL:en är den fasta adressen att använda framöver och pekar på senaste deployment för grenen.

## Beslutad grund och designriktning
Användaren har granskat den återställda sidan och bedömer den som ”hyfsad” och nära en bra grund. Fortsätt från nuvarande ljusa, varma version. Börja inte om och återinför inte den äldre mörka/app-liknande designen.

- Ljus, varm och välkomnande presentationssida.
- Tydligt och jordnära språk; enkelheten är ett viktigt säljargument.
- Behåll typografi, layout och röd ByggKalk-accent om det inte finns ett konkret skäl att ändra.
- Huvudbudskap: ”Du kan byggjobbet. Vi hjälper dig att räkna.”
- Positionering: ByggKalk – en kalkylator för material till bygget.

## Senast genomförda kodändring
I commit `8331909e15052a8e7d0988872ce11d06e5cbaeff`:
- Den abstrakta beige/bruna hero-illustrationen togs bort.
- Hero-ytan använder nu `/icon.svg`, ByggKalk-symbolen, med ordmärket BYGGKALK som text och en kort produktbeskrivning.
- `index.html`, `style.css`, `STATUS.md` och `HANDOVER-NEXT-CHAT.md` ändrades i arbetet.
- Cloudflare bekräftade deployment success för kodcommitten.
- Den visuella lösningen är inte ännu manuellt godkänd av användaren efter ändringen. Be användaren granska branch preview.

## Webbplatsens innehåll/funktioner i grunden
- Hero med huvudbudskap och CTA.
- Sektioner för hur det fungerar, verktygen, om ByggKalk och kontakt.
- Tio verktygskort med förklarande popuptexter.
- Kontaktformulär i `index.html`, hantering i `script.js` och Pages Function i `functions/api/contact.js`.
- CSS-baserade produkt-/appillustrationer i vissa sektioner är visuella exempel, inte faktiska skärmbilder från en fungerande app.

## Kontaktformulär – ej end-to-end-verifierat
Koden skickar till `/api/contact` via Cloudflare Pages Function och Resend. Mottagare: `micke@byggkalk.se`. Avsändare: `ByggKalk <kontakt@byggkalk.se>`.
- Kräver `RESEND_API_KEY` som Cloudflare Pages secret och verifierad avsändare i Resend.
- Det finns inget bekräftat test där ett riktigt formulärmeddelande skickats och mottagits.
- Påstå inte att formuläret fungerar hela vägen förrän ett testmeddelande faktiskt kommit fram.
- Be aldrig användaren klistra in API-nyckeln i chatten.

## Nästa steg
1. Användaren granskar den senaste branch previewn på mobil och desktop, särskilt nya hero-logotypytan.
2. Kontrollera mobilheadern och att hero-rubriken inte täcks av fast navigering; detta är en tidigare observerad risk och måste verifieras.
3. Kontrollera mobilresponsivitet, meny och CTA-flöde.
4. Gör små, avgränsade ändringar på arbetsgrenen och kontrollera Cloudflare-checken för varje sammanhållen ändring.
5. Testa kontaktformuläret separat när Resend-konfigurationen är redo.
6. Ingen produktionssättning utan användarens uttryckliga godkännande.

## Obligatoriska skyddsregler
- Arbeta endast på `byggkalk-aterstallning-varm` tills användaren uttryckligen godkänner annat.
- Ändra inte `main`, byggkalk.se, DNS eller Cloudflare production settings utan uttryckligt godkännande.
- Rör inte MX-, SPF-, DKIM- eller DMARC-poster.
- Skilj alltid på kodändring, lyckad deployment och manuellt verifierad funktion.
- Håll dessa två dokument uppdaterade efter varje arbetspass och före överlämning.
