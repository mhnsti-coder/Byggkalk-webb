# ByggKalk webb – STATUS

Senast avstämd: 2026-12-06

## Projektläge
- Repo: `mhnsti-coder/Byggkalk-webb`
- Arbetsgren: `byggkalk-aterstallning-varm`
- Cloudflare Pages: `byggkalk-webb`
- Stabil branch preview: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Produktion: https://byggkalk.se (orörd)
- Senaste kodcommit: `2ffa0db441feeed2d927097a86d4c7f5a03a9b69`
- Cloudflare-check för senaste committen var fortfarande `in_progress` vid avstämningen. Kontrollera innan du säger att den är deployad.
- `main`, DNS och produktionsinställningar är orörda.

## Användarens tydliga beslut om startsidan
Användaren reagerade på att den förra startsidan blev en lång sida med mycket scroll. Det var fel upplägg.
Startsidan ska vara en ren entré/förstasida där besökaren sedan klickar sig vidare via tydliga menyer till separata sidor. Användaren gillade den grafiska logotypbilden och vill att den ska vara själva huvudmotivet på första sidan.

## Ny startsida kodad
I senaste versionen:
- En kompakt, centrerad logotypyta med den befintliga ByggKalk-symbolen, ordmärket BYGGKALK och den grafiska ramen.
- Kort slogan: ”Byggkunskap på kundens sida.”
- En kort rad som förklarar att det är digitala verktyg för byggbranschen.
- Tydliga menyval: Om ByggKalk, Så fungerar det, Utforska funktionerna, Kontakt.
- Ingen lång introduktion, inga långa informationssektioner och ingen scrollbaserad landningssida.
- Svart bas med röda och guldfärgade detaljer.
- Responsiv layout: desktopmeny och mobilmeny med tydliga val.

Viktigt: de fyra menylänkarna pekar för närvarande på separata HTML-sökvägar (`om-byggkalk.html`, `sa-fungerar-det.html`, `funktioner.html`, `kontakt.html`). Dessa undersidor har ännu inte skapats. Skapa dem som nästa separata steg innan länkarna betraktas som färdiga. Användaren bad i detta steg uttryckligen om första sidan; håll fokus på att få den godkänd innan undersidorna byggs.

## Säkerhetsregler
- Arbeta bara på `byggkalk-aterstallning-varm`.
- Ändra inte `main`, produktion, DNS, MX/SPF/DKIM/DMARC eller Cloudflare production settings utan uttryckligt godkännande.
- Skilj på kodad, deployad och manuellt testad.
- Uppdatera STATUS och HANDOVER efter varje arbetspass.
- Nästa chatt ska läsa dessa dokument och kontrollera aktuell branch head samt Cloudflare deployment.
