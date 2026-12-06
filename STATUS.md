# ByggKalk webb – STATUS

Senast avstämd: 2026-12-06

## Verifierat repo- och deploymentläge
- Repository: `mhnsti-coder/Byggkalk-webb`
- Aktiv arbetsgren: `byggkalk-aterstallning-varm`
- Senaste branch head vid avstämning: `538f2e5c8c5447e72483af5c185dbb21fbd40514`
- Senaste ändring av startsidans budskap: `5c9713bbac419c4389680125f1373d811f1a90fa`
- Cloudflare Pages-projekt: `byggkalk-webb`
- Cloudflare GitHub check för branch head: ID `146010206084`, `completed` / `success`
- Specifik deployment-preview: https://79fa6fcb.byggkalk-webb.pages.dev
- Stabil branch preview (använd denna): https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Produktion: https://byggkalk.se – orörd.
- `main`, DNS och Cloudflare production settings har inte ändrats.

## Godkänd riktning för startsidan
Användaren har granskat mobilvyn och sagt att startsidan nu ser bra ut: enkel, snygg och tydlig med vad ByggKalk gör. Behåll den kompakta logotypcentrerade förstasidan. Gör den inte till en lång scrollande landningssida igen.

### Nuvarande startsida
- Grafisk logotypyta med ByggKalk-symbol, ordmärke och svart/röd/guld-identitet.
- Huvudbudskap: ”Räkna rätt. Beställ rätt.”
- Kort förklaring: ”Beräkna materialåtgång, skapa materiallistor och ta fram tydliga PDF-underlag till bygghandeln.”
- Grafisk rad: ”RÄKNA / SAMMANSTÄLL / BYGG”.
- Tydliga menyval: Om ByggKalk, Så fungerar det, Utforska funktionerna, Kontakt.
- Mobil- och desktopanpassad meny.
- Startsidan är en entré till webbplatsen, inte hela produktpresentationen.

## Produktens korrekta positionering
ByggKalk är en materialkalkylator och ett hjälpmedel för byggvardagen – inte ett planeringsverktyg.
Kärnnyttan:
1. Beräkna materialåtgång för byggmoment.
2. Förenkla vardagen och minska manuellt räknande.
3. Ta fram materiallistor och tydliga sammanställningar.
4. Skapa underlag som gör att användaren kan komma förberedd till bygghandeln.
5. Särskiljande exempel: fönster-/dörrbeställning med en PDF som visar husets fasad, fönster och dörrar uppmärkta på bilden samt mått och en tillhörande lista.

Ovanstående produktbeskrivning bygger på användarens beskrivning. Innan detaljerade undersidor publiceras ska varje funktion verifieras mot den faktiska appen. Använd riktiga appskärmbilder, inte påhittade mockups som framställs som skärmbilder.

## Undersidor – ännu inte byggda
Startsidan länkar till:
- `/om-byggkalk.html`
- `/sa-fungerar-det.html`
- `/funktioner.html`
- `/kontakt.html`

Dessa undersidor finns ännu inte och länkarna är därför inte färdigimplementerade. Nästa arbetsfas är att kartlägga appen och därefter bygga sidorna separat, en i taget. Användaren har godkänt startsidans nuvarande grunddesign; ändra den inte utan konkret behov.

## Kontakt
Startsidan använder e-postlänk `mailto:micke@byggkalk.se`. Äldre kontaktformulärkod/Pages Function kan finnas kvar i repot, men nytt kontaktflöde är inte end-to-end-verifierat. Ingen DNS- eller e-postkonfiguration har ändrats.

## Nästa steg
1. Behåll startsidan som godkänd grund.
2. Gå igenom den faktiska ByggKalk-appen och verifiera funktionerna och användarflödena.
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
