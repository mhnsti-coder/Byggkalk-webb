# HANDOVER – ByggKalk webb

Läs denna fil och `STATUS.md` i början av nästa chatt. Verifiera aktuell branch head, filinnehåll och Cloudflare-status innan du gör ändringar.

## 1. Repo och verifierat nuläge
- Repo: `mhnsti-coder/Byggkalk-webb`
- Arbetsgren: `byggkalk-aterstallning-varm`
- Branch head vid senaste avstämning: `538f2e5c8c5447e72483af5c185dbb21fbd40514`
- Cloudflare Pages-projekt: `byggkalk-webb`
- Senaste Cloudflare-check: ID `146010206084`, completed / success.
- Specifik deployment-preview: https://79fa6fcb.byggkalk-webb.pages.dev
- Stabil branch preview: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Produktion `https://byggkalk.se` är orörd. `main` och DNS är orörda.

## 2. Startsidan är godkänd som grund
Användaren har granskat mobilvyn och sagt: den ser bättre ut, är enkel, snygg och talar om vad ByggKalk gör. Senare bekräftade användaren att den nuvarande startsidan ser bra ut. Behåll denna riktning. Återgå inte till en lång, scrollande startsida.

Nuvarande uttryck:
- Logotypbilden som huvudmotiv.
- Svart grund med röda och guldfärgade detaljer.
- Kort och tydligt huvudbudskap: ”Räkna rätt. Beställ rätt.”
- Kort förklaring om materialåtgång, materiallistor och PDF-underlag till bygghandeln.
- Fyra tydliga navigeringsval: Om ByggKalk, Så fungerar det, Utforska funktionerna, Kontakt.

## 3. Vad ByggKalk faktiskt är
ByggKalk är en materialkalkylator och hjälp för byggvardagen – inte ett planeringsverktyg. Användarens beskrivning av nyttan:
- Beräkna materialåtgång.
- Förenkla vardagen.
- Få ut listor med hur mycket material som går åt.
- Ta fram ett beställningsunderlag till bygghandeln.
- För fönsterbeställning: en snygg PDF med husets fasad, fönster och dörrar uppmärkta på bilden, tillsammans med mått och en lista.

Denna beskrivning är användarens produktdefinition. Verifiera appens exakta funktioner och detaljer innan du skriver fördjupade funktionsbeskrivningar eller lovar specifika egenskaper.

## 4. Undersidor återstår
Startsidan länkar till `om-byggkalk.html`, `sa-fungerar-det.html`, `funktioner.html` och `kontakt.html`. Dessa sidor är ännu inte skapade. Länkarna är alltså avsedda navigeringsmål, inte färdiga sidor.

Nästa arbetsordning:
1. Gå igenom den faktiska appen och dokumentera vad som finns.
2. Skapa sidan ”Om ByggKalk”.
3. Skapa ”Så fungerar det” med verkliga appbilder.
4. Skapa ”Funktioner” med verifierade beräkningsverktyg, materiallistor och fönster-/dörr-PDF.
5. Skapa kontaktsidan.

Använd riktiga skärmbilder från appen. Presentera inte CSS-mockups eller genererade illustrationer som riktiga skärmbilder.

## 5. Arbetsregler och säkerhet
- Arbeta bara på `byggkalk-aterstallning-varm`.
- Ändra inte `main`, `byggkalk.se`, DNS, MX/SPF/DKIM/DMARC eller Cloudflare production settings utan uttryckligt godkännande.
- Skilj mellan implementerad kod, lyckad deployment och manuellt testad funktion.
- Uppdatera alltid `STATUS.md` och `HANDOVER-NEXT-CHAT.md` efter arbetspass och före överlämning.
- Nästa chatt börjar med att läsa dessa filer och kontrollera aktuell GitHub-branch och Cloudflare-deployment.
