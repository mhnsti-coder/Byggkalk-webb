# ByggKalk webb – STATUS

Senast avstämd: 2026-12-06

## Verifierat repo- och deployläge
- Repository: `mhnsti-coder/Byggkalk-webb`
- Arbetsgren: `byggkalk-aterstallning-varm`
- Senaste designkod: `9158c794ea02f4e7c200813acb35078753f9347c` (startsida med svart/rött/guld)
- Föregående HTML-commit: `918adab97e91357673d9d9e8b9abb4605c685b46`
- Cloudflare Pages-projekt: `byggkalk-webb`
- Cloudflare-check för designcommitten: `146007580272` – vid dokumentationstillfället byggde deployment fortfarande (`in_progress`). Kontrollera status igen innan previewn lämnas som färdig.
- Stabil branch preview: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Produktionsdomän: https://byggkalk.se – orörd.
- `main`, DNS och Cloudflare production settings är inte ändrade.

## Ny beslutad webbstrategi
Användaren har bedömt tidigare sida som för spretig. Ny riktning är en tydlig, professionell startsida som väcker nyfikenhet och presenterar vad ByggKalk är. Besökaren ska sedan kunna klicka vidare till separata fördjupningar om appen och dess funktioner. Undvik att lägga all produktinformation på en enda lång sida.

Visuell identitet enligt användarens uttryckliga önskemål:
- Svart som bas.
- Rött för primära knappar och aktiva accenter.
- Guld för detaljer, linjer och premiumkänsla.
- Professionellt, modernt och byggbranschnära.
- Ren hierarki, luft och få tydliga budskap. Inte plottrigt.

## Första versionen av nya startsidan – kodad
I commits `918adab` och `9158c79`:
- Ersatt tidigare långa och spretiga innehåll med en fokuserad landningssida.
- Ny hero med budskapet ”Bygg smartare. Räkna rätt.”
- Förklarar ByggKalk på en övergripande nivå.
- Tre tydliga ingångar: beräkna material, få överblick och ta resultat vidare.
- Kort förklaring av vad besökaren kan förvänta sig när appen utforskas.
- Navigering och CTA-länkar till sidans relevanta avsnitt.
- Svart/röd/guld palett genom hela sidan.
- Använder befintlig `icon.svg` i en dekorativ varumärkesyta.
- Inga påhittade appskärmbilder används.

Viktigt: detta är första design-/strukturpasset, inte slutlig webbplats. Användaren måste granska preview visuellt innan nästa steg. Fördjupningssidor för appens uppbyggnad och enskilda funktioner är ännu inte skapade. Länkarna på denna första sida leder för närvarande till relevanta avsnitt på startsidan; skapa separata undersidor i kommande steg när innehållet är verifierat.

## Innehåll som behöver verifieras innan fördjupningssidor
Det tidigare innehållet i webbplatskoden beskrev bland annat materialåtgång, fönster/dörrar, reglar/stomme/panel, tak, staket, fasad/panel, trall, smyg/foder, projektarkiv och sparade beräkningar. Kontrollera varje funktion mot den aktuella appen innan den marknadsförs eller beskrivs utförligt. Använd riktiga appskärmbilder när sådana tillhandahålls eller kan hämtas från appen. Visa inte CSS-ritade mockups som riktiga skärmbilder.

## Kontakt
Startsidan länkar till `mailto:micke@byggkalk.se`. Det tidigare kontaktformuläret och Pages Function finns kvar i repo men används inte längre av den nya startsidan. End-to-end-funktionalitet för Resend är inte verifierad. Radera inte funktionen eller ändra e-post/DNS-konfiguration utan beslut.

## Nästa steg
1. Kontrollera att Cloudflare-check `146007580272` och efterföljande dokumentationsdeployment är klara.
2. Låt användaren granska den nya startsidan på mobil och desktop via stabil branch preview.
3. Samla feedback på helhetsintryck, hero, färger, läsbarhet och navigering innan större ändringar.
4. Därefter gå igenom den verkliga appen och verifiera funktionerna.
5. Skapa separata undersidor för ”Så fungerar appen” och funktionerna med korrekt innehåll och riktiga skärmbilder.
6. Ingen produktionssättning utan användarens uttryckliga godkännande.

## Hårda skyddsregler
- Arbeta endast på `byggkalk-aterstallning-varm` tills användaren uttryckligen godkänner annat.
- Ändra inte `main`, `byggkalk.se`, DNS eller Cloudflare production settings utan uttryckligt godkännande.
- Rör inte MX-, SPF-, DKIM- eller DMARC-poster.
- Skilj alltid på kodändring, lyckad deployment och manuellt verifierad funktion.
- Uppdatera `STATUS.md` och `HANDOVER-NEXT-CHAT.md` efter varje arbetspass och före överlämning.
- Nästa chatt ska läsa dokumenten och verifiera aktuell branch head/deployment innan kodändringar.
