# ByggKalk webb – STATUS

Senast avstämd: 2026-12-06

## Projekt och skyddad miljö
- Repo: `mhnsti-coder/Byggkalk-webb`
- Arbetsgren: `byggkalk-aterstallning-varm`
- Cloudflare Pages-projekt: `byggkalk-webb`
- Stabil branch preview: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Produktion: https://byggkalk.se – orörd.
- `main`, DNS, e-postposter och Cloudflare production settings får inte ändras utan uttryckligt godkännande.
- Senaste verifierade kodcommit för Om ByggKalk-sidan: `201ba924bd4fcfd5d5049eb4ac75eab310c7f28f` (CSS) och `367fecd1a4df4b47afafbf1519c04632c43cc5f7` (ny HTML-sida). Kontrollera aktuell branch head och Cloudflare-check efter dokumentationsuppdatering.

## Startsidan – godkänd grund
Användaren har granskat mobilvyn och bekräftat att startsidan är enkel, snygg och tydlig med vad ByggKalk gör. Behåll den kompakta logotypcentrerade förstasidan. Gör den inte till en lång scrollande landningssida igen.
- Svart bas med röda och guldfärgade detaljer.
- Logotypbilden som huvudmotiv.
- Huvudbudskap: ”Räkna rätt. Beställ rätt.”
- Förklaring om materialåtgång, materiallistor och PDF-underlag till bygghandeln.
- Fyra menyval: Om ByggKalk, Så fungerar det, Funktioner, Kontakt.

## Produktens korrekta positionering
ByggKalk är en materialkalkylator och ett hjälpmedel för byggvardagen – inte ett planeringsverktyg.
Kärnnyttan enligt användaren:
1. Beräkna materialåtgång.
2. Förenkla vardagen.
3. Ta fram listor med materialmängder.
4. Skapa tydliga beställningsunderlag till bygghandeln.
5. Vid fönster-/dörrbeställning: PDF med husets fasad, fönster och dörrar uppmärkta på bilden, mått och lista.
Verifiera appens exakta funktioner innan detaljerade funktionspåståenden publiceras. Använd riktiga appskärmbilder.

## Om ByggKalk – första version kodad
- Ny sida: `om-byggkalk.html`.
- Samma header, navigering, färger, typsnitt, logotyp, footer och responsiva uttryck som startsidan.
- Innehåll: ByggKalks idé, vad verktyget ska hjälpa användaren med, ambitionen att förenkla beräkningar och skapa tydliga materialunderlag.
- Tonen undviker obekräftade påståenden om bolagets historia, storlek eller grundarteam.
- Sidan innehåller länkar vidare till Så fungerar det och Funktioner.
- CSS för sidan ligger i slutet av `style.css` under kommentaren About ByggKalk page.
- Mobilmenyn återanvänder befintligt `script.js`.
- Sidan är kodad men ännu inte manuellt granskad av användaren. Deploymentstatus ska kontrolleras via Cloudflare-check för aktuell branch head.

## Övriga undersidor
- `sa-fungerar-det.html` – ännu inte skapad.
- `funktioner.html` – ännu inte skapad.
- `kontakt.html` – ännu inte skapad.
Startsidan länkar till dessa avsedda sökvägar. De blir färdiga först när respektive sida skapats.

## Nästa steg
1. Kontrollera deployment för den nya Om ByggKalk-sidan och låt användaren granska den på mobil och desktop.
2. Justera sidan utifrån feedback.
3. Gå igenom den faktiska appen och verifiera funktionerna.
4. Bygg Så fungerar det, Funktioner och Kontakt – en sida i taget.
5. Uppdatera STATUS och HANDOVER efter varje arbetspass.

## Obligatoriska arbetsregler
- Arbeta endast på `byggkalk-aterstallning-varm`.
- Ändra inte `main`, produktion, DNS, MX/SPF/DKIM/DMARC eller Cloudflare production settings utan uttryckligt godkännande.
- Skilj på kodad, deployad och manuellt testad.
- Nästa chatt ska läsa dessa filer och verifiera GitHub branch head och Cloudflare-status innan kodändringar.
