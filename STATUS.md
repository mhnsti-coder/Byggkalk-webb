# ByggKalk webb – STATUS

Senast avstämd: 2026-12-06

## Repo och arbetsyta
- Repository: mhnsti-coder/Byggkalk-webb
- Arbetsgren: byggkalk-hemsida-v1
- Cloudflare Pages-projekt: byggkalk-webb
- Förhandsvisning: https://byggkalk-webb.pages.dev
- Registrerad domän: byggkalk.se
- Arbetet ska fortsätta på arbetsgrenen. Ändra inte main eller produktionsinställningar utan uttryckligt godkännande.

## Syfte och positionering
ByggKalk ska beskrivas som **en kalkylator för material till bygget**. Enkelhet, praktisk nytta och förståelse för byggvardagen är kärnan. Webbplatsen ska inte beskriva produkten som ett komplett affärs- eller projektsystem.

## Vad som finns i koden
- Svenskspråkig responsiv presentationshemsida.
- Startsida med budskapet ”Du kan byggjobbet. Vi hjälper dig att räkna.”
- Sektioner för introduktion, hur appen fungerar, verktyg, om ByggKalk och kontakt.
- Tio verktygskort med förklarande popuptexter: Materialåtgång; Fönster & dörrar; Reglar, stomme & panel; Takberäkning; Staket; Fasad & panel; Trall; Smyg & foder; Projektarkiv; Sparade beräkningar.
- Fönster & dörrar-texten beskriver fotografering av fasader och markering av varje fönster/dörr på bilden.
- Kontaktformulär i dialogruta med namn, e-post, ämne och meddelande.
- Cloudflare Pages Function i functions/api/contact.js som skickar via Resend.
- Avsändare i funktionen: ByggKalk <kontakt@byggkalk.se>; mottagare: micke@byggkalk.se; svar går till besökarens e-post.
- Ikon finns i icon.svg.

## Viktig skillnad: kod kontra önskat tillfälligt produktionsläge
Den senast avlästa index.html innehåller den vanliga presentationshemsidan. Hero-bilden är för närvarande en CSS-illustration (photo-scene/beam-element), inte användarens valda fotografiska byggarbetsplatsbild.
Den valda bilden visar en smutsig byggarbetsplats med bräder, damm och en sliten ByggKalk-skylt med texten ”ARBETE PÅGÅR / UNDER CONSTRUCTION”. Användaren har uttryckligen bestämt att denna bild tills vidare ska täcka hela webbplatsen på produktionsdomänen, tills ByggKalk lanseras på allvar.
Detta helskärmsläge är **inte verifierat i den avlästa källkoden**. Implementera det på arbetsgrenen och behåll den ordinarie hemsidan intakt för senare återställning/lansering. Bildfilen måste finnas i repot; hitta inte på en sökväg.

## Cloudflare och domän – status enligt användarens skärmbilder
- Cloudflare Pages-projektet heter byggkalk-webb.
- Cloudflare-vyn visade automatiska deployments aktiverade och domänen byggkalk-webb.pages.dev.
- Produktionsraden visade commit-prefix 635d851 med commitmeddelandet avklippt som ”Add light ByggKalk under cons...”; källgrenen visades avklippt som ”byggkalk-hemsi...”. Detta ska kontrolleras mot GitHub innan slutsats dras om exakt deployad commit.
- Användaren lade till byggkalk.se under Custom domains och tryckte Activate domain.
- Senaste skärmbilden visade meddelandet att byggkalk.se håller på att konfigureras och statusen **Initializing**. Cloudflare angav att DNS-uppdatering och tillgänglighet kan ta upp till 48 timmar.
- Domänen är alltså tillagd men ännu inte bekräftad som Active. Besökarnas åtkomst och SSL är inte verifierade.
- Användaren har tidigare fungerande e-post på byggkalk.se. Ändra inte befintliga DNS-poster, MX, SPF, DKIM eller DMARC utan uttryckligt godkännande.
- Lägg inte till/ändra www-domän utan att först stämma av.

## Kontaktformulär – ej end-to-end-verifierat
Koden kräver Cloudflare Pages secret med namnet RESEND_API_KEY. Det är inte bekräftat i denna avstämning att secret är konfigurerad för Pages-projektet eller att formuläret har testats efter deployment. Fråga inte efter API-nyckeln i chatten. Användaren ska själv lägga in den i Cloudflare om det saknas.
Funktionen använder from-adressen kontakt@byggkalk.se. Kontrollera att just denna avsändaradress är godkänd i Resend innan end-to-end-test.
Formuläret får inte beskrivas som fungerande förrän ett test skickats från den publicerade webbplatsen och mejlet har kommit fram.

## Verifieringsstatus
- GitHub-filerna index.html, script.js, style.css, functions/api/contact.js, wrangler.jsonc och icon.svg har lästs på arbetsgrenen.
- Ingen lokal build, automatiserad testsvit eller fullständig webbläsarverifiering har körts i denna avstämning.
- Webbadresserna pages.dev och byggkalk.se kunde inte verifieras via extern sidöppning i denna avstämning.
- Användarens skärmbilder är evidens för Cloudflare-gränssnittets status vid den tidpunkten, inte för att domänen nu är aktiv.

## Nästa steg
1. Kontrollera GitHub branch HEAD och Cloudflare Production deployment så att de matchar.
2. Implementera helskärmsbilden som tillfällig hållsida på arbetsgrenen. Bilden ska täcka hela viewporten på mobil och dator, med lämplig cover/cropping och utan att förlora läsbarheten i skyltens budskap.
3. Bevara ordinarie hemsida och dess verktygspopups som lanseringsversion, lätt att återställa.
4. Kontrollera preview efter deployment i mobil- och desktopvy.
5. Kontrollera byggkalk.se när Custom domain-status är Active; testa HTTPS.
6. Kontrollera RESEND_API_KEY och avsändarbehörighet i Resend, och testa kontaktformuläret end-to-end.
