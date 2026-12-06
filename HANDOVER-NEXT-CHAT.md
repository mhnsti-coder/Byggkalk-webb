# HANDOVER – ByggKalks webbplats

Läs först denna fil och därefter `STATUS.md`. Dessa filer är uppdaterade efter återställningen den 6 december 2026.

## 1. Var projektet står
- Repo: `mhnsti-coder/Byggkalk-webb`
- Aktiv arbetsgren: `byggkalk-aterstallning-varm`
- Utgångscommit: `4e3b2fcde5eef7332340d1ad30614baf92ff3d26`
- Cloudflare Pages: `byggkalk-webb`
- Preview: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Deployment för committen är bekräftad som lyckad av Cloudflare.
- Produktionsdomänen `byggkalk.se` och grenen `main` har inte ändrats.

## 2. Vad användaren just har granskat
Användaren öppnade previewn på mobil och sa:
”Ja den är hyfsad men den bilden vet jag inte vad det är. Och det var där vi skulle fortsätta innan saker gick åt helvete.”

Det betyder:
- Den återställda ljusa versionen är en godtagbar grund och vi är ”hyfsat nära en bra sida”.
- Användaren vill fortsätta från den här versionen – inte göra om hela webbplatsen eller gå tillbaka till en gammal version.
- Hero-bilden är otydlig: beige/brun abstrakt bild med korsande brädliknande former, cirkel, röd symbol/platta och ByggKalk-etikett. Användaren förstår inte vad den ska föreställa.
- Nästa konkreta arbete är att göra hero-bilden relevant och begriplig och samtidigt bevara sidans ljusa, varma karaktär.
- På mobilskärmbilden ser hero-rubriken delvis ut att ligga bakom/precis under den fasta headern. Kontrollera och rätta detta innan sidan anses färdig.

## 3. Designprinciper – behåll
- Ljus, varm, ren och välkomnande presentationssida.
- Inte mörk app-design.
- Förklara tydligt att ByggKalk är en kalkylator för material till bygget.
- Huvudbudskap: ”Du kan byggjobbet. Vi hjälper dig att räkna.”
- Praktisk, jordnära och säljande kommunikation.
- Enkelheten är en central styrka.
- Behåll befintlig typografi, layout och röda accent som grund om det inte finns ett konkret skäl att ändra.
- Använd officiell ByggKalk-ikon från `icon.svg`.

## 4. Hero-bilden – vad som ska göras
Byt ut eller omarbeta den abstrakta illustrationen. Den måste hjälpa besökaren att förstå produkten. En verklig skärmbild från ByggKalk-appen kan användas, gärna inramad i en välbalanserad komposition med en kort, konkret förklaring. Undvik att lägga en jättestor appbild som tar över hela mobilens första vy. Visa inte påhittade skärmar eller funktioner. Om rätt appskärmbild saknas, be användaren om den i stället för att hitta på.

Målet är att första vyn ska säga vad ByggKalk gör, kännas professionell och ge besökaren en tydlig väg vidare med CTA-knapparna.

## 5. Funktioner i den här versionen
- Responsiv marknads-/presentationssida.
- Sektioner: introduktion, så fungerar det, verktyg, om ByggKalk och kontakt.
- Tio verktygskort med förklarande popuptexter.
- Kontaktformulär i dialogruta.
- `script.js` hanterar interaktionerna och formuläranropet.
- `functions/api/contact.js` är Cloudflare Pages Function för Resend.
- `icon.svg` innehåller webbplatsens ikon.

Kontaktformuläret är implementerat i koden men inte bekräftat genom ett verkligt skickat och mottaget test. Det kräver `RESEND_API_KEY` i Cloudflare Pages och verifierad avsändare `kontakt@byggkalk.se` i Resend. Mottagare i funktionen är `micke@byggkalk.se`. Exponera aldrig API-nyckeln i chatten.

## 6. Arbetsregler – mycket viktiga
1. Arbeta bara på `byggkalk-aterstallning-varm`.
2. Ändra inte `main` eller byggkalk.se.
3. Gör inga DNS- eller Cloudflare-produktionsändringar utan uttryckligt godkännande.
4. Rör inte e-postens MX/SPF/DKIM/DMARC-poster.
5. Publicera ändringar till preview och verifiera deployment innan du säger att det är klart.
6. Skilj på att koden finns, att previewbygget lyckats och att funktionen faktiskt testats i webbläsare.
7. Gör små, kontrollerade ändringar och bevara den nuvarande godtagbara grunddesignen.

## 7. Starta nästa arbetspass så här
1. Kontrollera att arbetsgrenen fortfarande pekar på den förväntade senaste committen och läs dessa två dokument från GitHub.
2. Läs `index.html`, `style.css` och `script.js` på den aktiva grenen.
3. Inspektera den aktuella hero-bilden och dess CSS för att förstå exakt vad som visas.
4. Lös först hero-bilden och eventuell överlappning mellan mobilheader och rubrik.
5. Deploya till preview, hämta den exakta Preview URL från Cloudflare-checken och låt användaren granska.
6. Gör inga produktionsändringar.

Fortsätt där användaren bad oss fortsätta. Börja inte om från början.
