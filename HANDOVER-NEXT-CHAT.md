# HANDOVER – ByggKalk webb

Läs först STATUS.md och därefter denna fil. Dokumentationen uppdaterades 2026-12-06 efter avstämning med användaren.

## Projekt
- GitHub: mhnsti-coder/Byggkalk-webb
- Arbetsgren: byggkalk-hemsida-v1
- Cloudflare Pages-projekt: byggkalk-webb
- Aktuell preview som användaren arbetar med: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev/
- Produktionsdomän: https://byggkalk.se (aktuell status ej verifierad)

## Uppdraget nu
ByggKalk är klar som produkt. Uppdraget gäller enbart hemsidan.
Startsidan som användaren visat har huvudbilden med budskapet ”Räkna rätt. Beställ rätt.” och fyra boxar under bilden:
1. Om ByggKalk
2. Så fungerar det
3. Utforska funktionerna
4. Kontakt

Användaren har uttryckligen förklarat att när man klickar på respektive box ska en separat sida öppnas med information som hör till boxens rubrik. Det är dessa fyra undersidor och deras innehåll vi ska arbeta med nu. Fråga inte igen om boxarna ska leda till separata sidor. Behåll startsidans nuvarande upplägg.

## Kontakt – fast beslut
Kontaktformuläret är nedlagt eftersom det inte fungerade. Det ska inte återinföras.
Ingen Resend-konfiguration, kontakt-API eller formulärtest ska ingå i arbetet. Kontaktundersidan ska ge besökaren en kontaktväg utan formulär. Tidigare angiven e-postadress: micke@byggkalk.se.
Äldre formulärkod finns fortfarande i äldre källkod i repot. Den är inte ett krav och får inte aktiveras.

## Teknisk avvikelse att reda ut före kodändring
Användarens skärmbild av den aktuella previewn visar startsidan med de fyra boxarna ovan.
Men GitHub-grenen byggkalk-hemsida-v1 som lästes 2026-12-06 innehåller:
- index.html: helskärmsbild-hållsida.
- index-launch.html: äldre presentationshemsida med sektioner på samma sida, tio verktygskort och kontaktformulär/dialog.
- style.css och script.js: resurser för den äldre presentationssidan.

De avlästa GitHub-filerna matchar alltså inte fullt ut startsidan/boxnavigeringen som användaren visade. Den preview-URL användaren uppgav är https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev/. Kontrollera vilken branch/commit och vilka filer som faktiskt ligger bakom denna preview innan implementation. Gissa inte och skriv inte över fel version.

## Säker arbetsordning
1. Kontrollera branchens aktuella HEAD och identifiera vilken deployment/commit som driver den angivna previewn.
2. Inspektera koden som producerar startsidan med de fyra boxarna och kontrollera om undersidor redan finns eller är påbörjade.
3. Arbeta därefter med innehållet på de fyra separata undersidorna, en i taget.
4. Behåll startsidans befintliga layout och huvudbild. Ändra inte sådant som användaren inte bett om.
5. Uppdatera både STATUS.md och denna överlämning när verkliga projektbeslut eller implementation ändras.

## Säkerhetsregler
- Arbeta på byggkalk-hemsida-v1 om inte användaren uttryckligen säger annat.
- Ändra inte main, slå inte ihop PR och ändra inte Cloudflare-produktion eller DNS utan uttryckligt godkännande.
- Rör inte MX, SPF, DKIM eller DMARC.
- Gör inga ändringar i appen; detta uppdrag gäller hemsidan.
- Var tydlig med vad som är verifierat respektive inte verifierat.
- Påstå inte att något är ändrat eller deployat innan det faktiskt har skett.


## Senaste arbete – kontaktformulär 2026-12-08
- Användaren bad att återuppta kontaktformuläret efter att nya hemsidan publicerats.
- Resend finns redan upplagt enligt användaren; användaren betonade att detta kontrollerades många gånger i söndags. Upprepa inte den kontrollen och be inte om API-nyckeln.
- Utvecklingsgren: `kontaktformular-2026-12-08`, baserad på `byggkalk-hemsida-v1`.
- `kontakt.html`: formulär med namn, e-post, ämne och meddelande samt direkt mejladress som alternativ.
- `contact-form.js`: skickar JSON till `/api/contact`, visar lyckat/felmeddelande och låser knappen medan meddelandet skickas.
- `style.css`: styling för formuläret, responsiv layout och statusmeddelanden.
- Befintlig `functions/api/contact.js` har lämnats oförändrad. Den använder `RESEND_API_KEY` och Resend API, skickar till `micke@byggkalk.se` och sätter besökarens e-post som reply-to.
- Verifierat: samtliga fyra filer finns på utvecklingsgrenen och innehåller förväntat innehåll.
- Inte verifierat: Cloudflare Preview-deployment, faktisk formulärsändning och leverans till inkorgen. Ingen ändring har gjorts i produktionsgrenen efter att formuläret byggdes.
- Nästa steg: öppna PR från `kontaktformular-2026-12-08` till `byggkalk-hemsida-v1`, kontrollera Preview och skicka ett riktigt testmeddelande därifrån. Publicera inte utan separat godkännande.
