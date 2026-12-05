# HANDOVER – ByggKalk webb

Den här filen är överlämningen till nästa ChatGPT-chatt. Läs först STATUS.md och därefter denna fil.

## Projekt
Vi arbetar med ByggKalks publika webbplats.

- GitHub: mhnsti-coder/Byggkalk-webb
- Arbetsgren: byggkalk-hemsida-v1
- Cloudflare Pages: byggkalk-webb
- Preview: https://byggkalk-webb.pages.dev
- Tänkt produktionsdomän: https://byggkalk.se

## Viktig arbetsregel
Arbeta vidare på byggkalk-hemsida-v1. Ändra inte main, slå inte ihop PR, gör ingen DNS-ändring och ändra inte Cloudflare-produktion utöver uttryckligen godkända steg. Användaren vill ha noggrann verifiering och tydlig skillnad mellan kodad, deployad och manuellt testad funktion.

## Användarens senaste beslut
Till dess ByggKalk lanseras på riktigt ska produktionssidan byggkalk.se visa en enda stor helskärmsbild: en realistisk, stökig och smutsig byggarbetsplats med bräder huller om buller, damm och en sliten ByggKalk-skylt mitt i röran. Bilden ska täcka hela hemsidan/viewporten. Bilden som användaren visade och godkände innehåller ByggKalk-loggan samt texten ”ARBETE PÅGÅR – UNDER CONSTRUCTION – Här bygger vi något nytt!”.
Användaren sa uttryckligen att detta ska gälla tills ni kör igång webbplatsen på allvar.

## Nuvarande källkod
Den senast avlästa index.html på arbetsgrenen är en full presentationshemsida, inte en helskärms-hållsida. Den har en CSS-byggillustration i hero. Implementationen av den godkända fotografiska byggarbetsplatsbilden som helsidesbakgrund saknas i den avlästa filen.
Ordinarie presentationshemsida ska inte kastas bort. Den ska bevaras för framtida lansering, exempelvis bakom separat fil/sektion eller genom tydlig och reversibel växling.

## Befintligt innehåll
Webbplatsen beskriver ByggKalk som ”en kalkylator för material till bygget”. Den har introduktion, steg-för-steg-sektion, tio verktygsbeskrivningar, om-sektion och kontakt.
Verktygsrutorna öppnar förklarande texter med länken/uppmaningen ”Läs om verktyget”. Tonen är praktisk och beskriver nyttan, inte en teknisk manual. Popupen Fönster & dörrar nämner fasadfoton och att markera varje öppning direkt på bilden.
Kontaktformulär finns i index.html/script.js och skickar till /api/contact.

## Cloudflare-domän
Användaren har själv lagt till byggkalk.se via Cloudflare Pages → Custom domains och tryckt Activate domain.
Senaste skärmbilden efter aktivering visade:
- meddelande: ”byggkalk.se is being set up. It may take up to 48 hours for DNS records to update and for your site to become viewable by visitors.”
- status: Initializing.
Det betyder att aktiveringen är påbörjad, inte att domänen är färdig eller verifierad. Kontrollera statusen igen innan ytterligare DNS-åtgärder. Rör inte e-postrelaterade DNS-poster.

## Kontaktformulär – kvar att verifiera
Cloudflare Pages Function finns i functions/api/contact.js. Den kräver secret RESEND_API_KEY.
Koden anger avsändare kontakt@byggkalk.se och mottagare micke@byggkalk.se. Det är inte bekräftat att secret finns i Cloudflare eller att kontakt@byggkalk.se är verifierad som avsändare i Resend. Testa inte genom att exponera nyckeln i chatten. Först när secret och avsändare är bekräftade ska ett test skickas och mottagandet verifieras.

## Startinstruktion till nästa chatt
Börja med att läsa STATUS.md och HANDOVER-NEXT-CHAT.md från GitHub på grenen byggkalk-hemsida-v1. Kontrollera därefter verkligt nuläge mot GitHub och Cloudflare-status som användaren kan visa. Börja inte med att ändra kod direkt.
Prioriterad uppgift: implementera den godkända helskärms-hållsidan med den befintliga godkända byggarbetsplatsbilden, responsivt på mobil och dator, och bevara ordinarie hemsida för senare lansering.
