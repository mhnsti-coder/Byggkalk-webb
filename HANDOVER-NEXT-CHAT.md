# HANDOVER – ByggKalk webb
Läs STATUS.md först. Fortsätt från dokumenterade beslut; be inte användaren upprepa dem.

## Produktion – rör inte
https://byggkalk.se visar den av användaren godkända helskärmsbilden med stökig byggarbetsplats och ByggKalk-skylten ”ARBETE PÅGÅR – UNDER CONSTRUCTION – Här bygger vi något nytt!”.
**Lämna byggkalk.se, Cloudflare Production och DNS helt orörda.** Ändra inte MX, SPF, DKIM, DMARC eller www. Ingen merge eller produktionssättning utan uttryckligt godkännande.

## Utveckling
- Repo: mhnsti-coder/Byggkalk-webb
- Enda tillåtna gren: byggkalk-hemsida-fortsatt-utveckling
- Cloudflare Pages: byggkalk-webb
- Preview: öppna den deployment som är märkt Preview i Cloudflare → Workers & Pages → byggkalk-webb → Deployments. Använd dess exakta URL.

## Design och produkt
Presentationshemsidan ska vara ljus, varm, välkomnande, inbjudande och säljande. Den ska förklara vad appen gör och nyttan för byggvardagen. Den ska inte likna appens mörka dashboard eller en teknisk demo.
Fast positionering: **ByggKalk – en kalkylator för material till bygget.**
Användarens logotyp är /icon.svg. Byt inte ut den.

## Appbilder från användaren
Fyra uppladdade bilder granskades. De visar samma faktiska app-startvy i mörkt tema, med ”Vad vill du göra?” och tio verktygskort – inte fyra olika appvyer. En optimerad verklig skärmbild finns i repot som /assets/byggkalk-app-start.webp och används i hero. Använd inte dubbletterna som separata skärmbilder och hitta inte på fler appvyer.

## Innehåll
- Hero: ”Du kan byggjobbet. Vi hjälper dig att räkna.”
- Förklara materialåtgång, inköpsplanering och sparade beräkningar.
- Tre steg: välj byggmoment, fyll i uppgifter, ta med resultatet.
- Tio verktyg: Materialåtgång; Fönster & dörrar; Reglar, stomme & panel; Takberäkning; Staket; Fasad & panel; Trall; Smyg & foder; Projektarkiv; Sparade beräkningar.
- Fönster & dörrar: fotografera fasader och markera varje öppning direkt på bilden.
- Om ByggKalk och kontakt.

## Kontakt
Formuläret postar till /api/contact. Pages Function functions/api/contact.js kräver secret RESEND_API_KEY. Avsändare kontakt@byggkalk.se, mottagare micke@byggkalk.se. Be aldrig om nyckeln i chatten. Faktisk mejlleverans är inte testad; kalla inte formuläret verifierat innan testmejl har kommit fram.

## Aktuell kodstatus
index.html är omarbetad till en ljus, responsiv och säljande sida med en verklig appbild. /icon.svg används som logotyp. script.js och functions/api/contact.js har bevarats. Ny version behöver deployas och testas i Preview på mobil och desktop. Kodad är inte samma sak som deployad eller godkänd. Produktion byggkalk.se är orörd.

## Senaste commit
- `21e5f40a6fbe6d23147bcbc7490ba0d8d0047d7a` – Rebuild ByggKalk presentation with real app screenshot and handover docs.
- Uppdaterade `index.html`, båda överlämningsdokumenten och lade till `assets/byggkalk-app-start.webp`.
- GitHub-grenens HEAD är verifierad. Cloudflare Preview för den nya committen och manuell visuell QA återstår.

## Arbetsregler
1. Arbeta endast på byggkalk-hemsida-fortsatt-utveckling.
2. Rör inte main, byggkalk-hemsida-v1, byggkalk.se, Cloudflare Production eller DNS.
3. Ingen merge eller produktionssättning utan uttryckligt godkännande.
4. Gör klart kodarbetet och testa så långt verktygen tillåter innan användaren ombeds göra något.
5. Hämta Preview-URL från Cloudflare, gissa aldrig.
