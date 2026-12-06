# HANDOVER – ByggKalks webbplats

Läs både denna fil och `STATUS.md` i början av varje ny chatt. Kontrollera aktuell branch head, filinnehåll och Cloudflare-checks innan du ändrar kod.

## 1. Projekt och säker utgångspunkt
- Repo: `mhnsti-coder/Byggkalk-webb`
- Arbetsgren: `byggkalk-aterstallning-varm`
- Senaste designkod: `9158c794ea02f4e7c200813acb35078753f9347c`
- HTML-commit för nya startsidan: `918adab97e91357673d9d9e8b9abb4605c685b46`
- Cloudflare Pages-projekt: `byggkalk-webb`
- Stabil preview: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Cloudflare-check `146007580272` var `in_progress` när dokumentationen skrevs. Kontrollera senaste status och ta fram preview URL från Cloudflare-checken innan du säger att sidan är deployad.
- Produktion `https://byggkalk.se` och `main` är orörda.

## 2. Användarens beslut
Den tidigare sidan upplevdes som för spretig. Användaren vill ha:
- En riktigt snygg, professionell första sida som väcker nyfikenhet.
- Startsidan ska förklara vad ByggKalk är och sedan lotsa besökaren vidare.
- Separata fördjupningar ska förklara hur appen är uppbyggd och vad funktionerna gör.
- Färgerna ska vara svart, rött och guld – samma identitet som appen och logotypen.
- Premiumkänsla, tydlig hierarki, ren design och få välvalda budskap. Inte plottrigt.

## 3. Vad som är gjort
I commits `918adab` och `9158c79` har `index.html` och `style.css` skrivits om till en ny fokuserad startsida:
- Hero: ”Bygg smartare. Räkna rätt.”
- Övergripande introduktion av ByggKalk.
- Tre korta ingångar: beräkna material, få överblick, ta resultat vidare.
- Kort introduktion till appen.
- Avslutande kontakt-CTA via e-post.
- Svart/röd/guld färgsystem.
- Befintlig `icon.svg` används i en grafisk logotypyta.
- Inga falska appskärmbilder.

Den nya sidan är ett första utkast till startsidan. Den är inte ännu visuellt godkänd av användaren. Låt användaren granska preview och samla feedback innan nästa större ändring.

## 4. Viktig begränsning i nuvarande startsida
Korten och navigationen länkar till avsnitt på samma sida. Separata undersidor för appens uppbyggnad och enskilda funktioner är ännu inte byggda. Bygg dem senare efter att appens faktiska funktioner har verifierats. Gör inte länkar som leder till obefintliga sidor.

Tidigare webbplatskod beskrev flera verktyg, men kontrollera dem mot den aktuella appen innan marknadsföring. Använd riktiga skärmbilder från appen när de finns. CSS-illustrationer får aldrig presenteras som faktiska skärmbilder.

## 5. Kontakt
Nya startsidan använder `mailto:micke@byggkalk.se`. Äldre kontaktformulärkod och `functions/api/contact.js` finns kvar men är inte kopplade till den nya startsidans UI. Resend-flödet har inte end-to-end-verifierats. Ändra inte DNS eller e-postposter.

## 6. Nästa arbetssteg
1. Kontrollera Cloudflare-checken för designcommitten och senaste dokumentationscommitten. Deployment måste vara `completed/success`.
2. Ge användaren den stabila branch preview-länken och låt honom granska mobil och desktop.
3. Gör bara avgränsade ändringar utifrån konkret feedback.
4. Gå igenom appen och dokumentera vilka funktioner som faktiskt finns.
5. Skapa separata undersidor för appens uppbyggnad och funktionerna med riktiga appskärmbilder.
6. Bevara svart/rött/guld och den rena premiumkänslan.
7. Ingen publicering till produktion utan uttryckligt godkännande.

## 7. Hårda arbetsregler
- Arbeta bara på `byggkalk-aterstallning-varm`.
- Ändra aldrig `main`, `byggkalk.se`, DNS eller Cloudflare production settings utan uttryckligt godkännande.
- Rör inte MX-, SPF-, DKIM- eller DMARC-poster.
- Skilj mellan kodad, deployad och manuellt testad.
- Uppdatera `STATUS.md` och `HANDOVER-NEXT-CHAT.md` efter arbetspass och före överlämning.
- Nästa chatt måste läsa dokumenten och kontrollera aktuell branch head/deploy innan ändringar.
