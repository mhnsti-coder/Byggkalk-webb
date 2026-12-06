# ByggKalk webb – STATUS

Senast avstämd: 2026-12-06

## Verifierat nuläge
- Repo: `mhnsti-coder/Byggkalk-webb`
- Arbetsgren: `byggkalk-aterstallning-varm`
- Senaste verifierade startsides-/innehållscommit: `538f2e5c8c5447e72483af5c185dbb21fbd40514`
- Cloudflare Pages-projekt: `byggkalk-webb`
- Senaste verifierade Cloudflare-deployment för startsidans kod: check `146010206084`, completed / success.
- Status- och överlämningsfilerna uppdaterades därefter i separata dokumentationscommits; kontrollera aktuell branch head i GitHub vid nästa arbetspass.
- Deployment-preview: https://79fa6fcb.byggkalk-webb.pages.dev
- Stabil branch preview: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Produktion `https://byggkalk.se` är orörd. `main`, DNS och produktionsinställningar är orörda.
- Senaste dokumentationscommitten kan trigga en ny dokumentationsdeployment; kontrollera Cloudflare-check för branch head innan nästa kodpass.

## Startsidan – godkänd grund
Användaren har granskat mobilvyn och bekräftat att startsidan nu ser bra ut: enkel, snygg och tydlig med vad ByggKalk gör. Behåll den kompakta logotypcentrerade förstasidan. Gör den inte till en lång scrollande landningssida igen.

Nuvarande uttryck och budskap:
- Logotypbilden är huvudmotiv.
- Svart grund med röda och guldfärgade detaljer.
- Huvudbudskap: ”Räkna rätt. Beställ rätt.”
- Förklaring: ”Beräkna materialåtgång, skapa materiallistor och ta fram tydliga PDF-underlag till bygghandeln.”
- Grafisk rad: ”RÄKNA / SAMMANSTÄLL / BYGG”.
- Tydliga menyval: Om ByggKalk, Så fungerar det, Utforska funktionerna, Kontakt.
- Mobil- och desktopanpassad meny.
- Startsidan är en entré till webbplatsen, inte hela produktpresentationen.

## Produktens korrekta positionering
ByggKalk är en materialkalkylator och ett hjälpmedel för byggvardagen – inte ett planeringsverktyg.
Kärnnyttan enligt användaren:
1. Beräkna materialåtgång.
2. Förenkla vardagen.
3. Ta fram listor med hur mycket material som går åt.
4. Skapa tydliga beställningsunderlag så kunden kan komma förberedd till bygghandeln.
5. Vid fönster-/dörrbeställning: skapa en snygg PDF med husets fasad, fönster och dörrar uppmärkta på bilden, tillsammans med mått och en lista.

Produktbeskrivningen ovan är baserad på användarens beskrivning. Verifiera appens exakta funktioner och detaljer innan fördjupade funktionssidor publiceras. Använd riktiga appskärmbilder; framställ inte mockups som verkliga skärmbilder.

## Undersidor – ännu inte byggda
Startsidan länkar till `/om-byggkalk.html`, `/sa-fungerar-det.html`, `/funktioner.html` och `/kontakt.html`. Dessa sidor är ännu inte skapade. Länkarna är avsedda navigeringsmål, inte färdigimplementerade sidor.

## Nästa steg
1. Behåll startsidan som godkänd grund.
2. Gå igenom den faktiska appen och verifiera funktioner och användarflöden.
3. Bygg undersidan ”Om ByggKalk”.
4. Bygg ”Så fungerar det” med steg-för-steg-förklaring och verkliga skärmbilder.
5. Bygg ”Funktioner” med verifierade beräkningsverktyg, materiallistor och fönster-/dörrunderlag.
6. Bygg kontaktsidan.
7. Efter varje arbetspass: uppdatera STATUS och HANDOVER, kontrollera branch head och Cloudflare-check.

## Obligatoriska skyddsregler
- Arbeta endast på `byggkalk-aterstallning-varm` tills användaren uttryckligen godkänner annat.
- Ändra inte `main`, produktion, DNS, MX/SPF/DKIM/DMARC eller Cloudflare production settings utan uttryckligt godkännande.
- Skilj alltid på kodad, deployad och manuellt testad.
- Nästa chatt ska läsa dessa filer och verifiera GitHub/Cloudflare innan kodändringar.
