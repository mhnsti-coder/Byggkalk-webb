# HANDOVER – ByggKalk webb

Läs denna fil och `STATUS.md` i början av nästa chatt. Verifiera aktuell branch head, filinnehåll och Cloudflare-status innan du gör ändringar.

## Repo och miljö
- Repo: `mhnsti-coder/Byggkalk-webb`
- Arbetsgren: `byggkalk-aterstallning-varm`
- Senaste verifierade startsides-/innehållscommit: `538f2e5c8c5447e72483af5c185dbb21fbd40514`
- Cloudflare Pages-projekt: `byggkalk-webb`
- Senaste verifierade Cloudflare-check för startsidans kod: `146010206084`, completed / success.
- Status- och överlämningsfilerna uppdaterades därefter i separata dokumentationscommits. Kontrollera alltid aktuell branch head i GitHub vid nästa arbetspass.
- Deployment-preview: https://79fa6fcb.byggkalk-webb.pages.dev
- Stabil branch preview: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Produktion `https://byggkalk.se` är orörd; `main` och DNS är orörda.

## Startsidan är godkänd
Användaren har granskat mobilvyn och bekräftat: sidan ser bra ut, är enkel, snygg och talar om vad ByggKalk gör. Behåll den kompakta, logotypcentrerade förstasidan. Återgå inte till en lång scrollande startsida.

- Logotypbilden är huvudmotiv.
- Svart bas med röda och guldfärgade detaljer.
- Huvudbudskap: ”Räkna rätt. Beställ rätt.”
- Kort förklaring om materialåtgång, materiallistor och PDF-underlag till bygghandeln.
- Menyval: Om ByggKalk, Så fungerar det, Utforska funktionerna, Kontakt.

## Produktdefinition
ByggKalk är en materialkalkylator och ett hjälpmedel för byggvardagen – inte ett planeringsverktyg. Enligt användaren ska den hjälpa till att:
- Beräkna materialåtgång.
- Förenkla vardagen.
- Ta fram listor över materialmängder.
- Ge användaren ett färdigt och tydligt underlag till bygghandeln.
- För fönster-/dörrbeställning skapa en snygg PDF med husets fasadbild, fönster och dörrar uppmärkta på bilden samt mått och en lista.

Detta är användarens beskrivning av produkten. Verifiera exakt appfunktionalitet innan detaljerade påståenden publiceras.

## Undersidor återstår
Startsidan länkar till `om-byggkalk.html`, `sa-fungerar-det.html`, `funktioner.html` och `kontakt.html`. Dessa undersidor är ännu inte skapade. Nästa arbetsfas är att gå igenom den faktiska appen och bygga separata sidor, en i taget:
1. Om ByggKalk.
2. Så fungerar det.
3. Funktioner (beräkningsverktyg, materiallistor, fönster-/dörr-PDF).
4. Kontakt.

Använd riktiga skärmbilder från appen, inte påhittade skärmbilder.

## Säkerhets- och arbetsregler
- Arbeta endast på `byggkalk-aterstallning-varm`.
- Ändra inte `main`, `byggkalk.se`, DNS, MX/SPF/DKIM/DMARC eller Cloudflare production settings utan uttryckligt godkännande.
- Skilj mellan kodad, deployad och manuellt testad.
- Uppdatera alltid `STATUS.md` och `HANDOVER-NEXT-CHAT.md` efter arbetspass och före överlämning.
- Nästa chatt börjar med att läsa filerna och kontrollera aktuell GitHub-branch och Cloudflare-deployment.
