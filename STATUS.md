# ByggKalk webb – STATUS

Senast uppdaterad: 2026-12-06

## Repo och arbetsyta
- Repository: mhnsti-coder/Byggkalk-webb
- Arbetsgren: byggkalk-hemsida-v1
- Cloudflare Pages-projekt: byggkalk-webb
- Aktuell arbets-/förhandsvisningsadress som användaren uppgett: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev/
- Registrerad domän: byggkalk.se
- Arbetet ska fortsätta på arbetsgrenen. Ändra inte main eller produktionsinställningar utan uttryckligt godkännande.
- Senast verifierade branch-HEAD i tidigare avstämning: 49833808cd9e290dbb0d959ba06954724215ad9c. Kontrollera HEAD igen före kodändring.

## Syfte och produkt
ByggKalk är klar som produkt enligt användarens besked. Fortsatt arbete i denna uppgift gäller enbart ByggKalks hemsida, inte apputveckling.

## Aktuellt startsidelayout – bekräftat av användarens skärmbild
- Toppmeny med ByggKalk-logotyp.
- Stor huvudbild med byggarbetsplatsmotiv.
- Huvudbudskap: ”Räkna rätt. Beställ rätt.”
- Kort introduktionstext om ByggKalk.
- Fyra boxar direkt under huvudbilden:
  01 Om ByggKalk
  02 Så fungerar det
  03 Utforska funktionerna
  04 Kontakt

## Fastställd navigationsprincip
När besökaren klickar på respektive box ska en separat undersida öppnas med fördjupad information för den rubriken. Arbetet nu är att färdigställa innehållet på dessa fyra undersidor. Det är inte en uppgift att bygga om huvudbilden eller startsidans grundlayout.

## Nästa arbetsuppgift
Arbeta med de fyra separata undersidorna:
1. Om ByggKalk – information om ByggKalk.
2. Så fungerar det – förklaring av hur ByggKalk används.
3. Utforska funktionerna – information om funktionerna.
4. Kontakt – kontaktinformation.

Utgå från befintlig design och webbplatsens faktiska innehåll. Stäm av rätt kodkälla och aktuell preview innan implementation. Ta en undersida i taget och bevara startsidans nuvarande upplägg.

## Kontakt – fast produktbeslut
- Kontaktformuläret är nedlagt eftersom det inte fungerade.
- Formuläret ska inte återinföras.
- Ingen Resend-integration, kontakt-API eller formulärtest ingår i aktuell uppgift.
- Kontaktboxens undersida ska erbjuda kontaktväg utan formulär. Tidigare angiven e-postadress: micke@byggkalk.se.
- Äldre formulärkod kan fortfarande finnas i äldre källkod i repot. Att sådan kod finns innebär inte att funktionen ingår eller ska aktiveras.

## Skillnad mellan aktuell preview och GitHub-filer
Vid avstämningen 2026-12-06 visade användarens aktuella preview/skärmbild startsidan med de fyra boxarna ovan.
De avlästa filerna på grenen byggkalk-hemsida-v1 visar däremot:
- index.html: helskärmsbild-hållsida.
- index-launch.html: äldre presentationssida med innehållssektioner på samma sida, tio verktygskort och äldre kontaktformulär/dialog.
- style.css och script.js hör till den äldre presentationssidan.
De avlästa GitHub-filerna matchar alltså inte fullt ut det upplägg med fyra separata box-undersidor som användaren visade och beskrev. Den angivna preview-adressen är https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev/. Rätt branch/commit/deployment bakom denna preview är ännu inte verifierad. Innan kodändringar måste rätt källa identifieras. Skriv inte över eller bygg vidare på fel version.

## Cloudflare och domän
- Cloudflare Pages-projektet har tidigare identifierats som byggkalk-webb.
- Användaren har tidigare lagt till byggkalk.se via Custom domains och tryckt Activate domain.
- En tidigare skärmbild visade statusen Initializing. Det är historisk status och får inte beskrivas som aktuell.
- Aktuell status för byggkalk.se, produktionsdeployment och kopplingen mellan den aktuella preview-adressen och GitHub-grenen är inte verifierad i denna avstämning.
- Ändra inte DNS, MX, SPF, DKIM eller DMARC. Användaren har fungerande e-post på domänen och sådana poster får inte röras utan uttryckligt godkännande.

## GitHub-avstämning 2026-12-06
Lästa filer på grenen byggkalk-hemsida-v1: STATUS.md, HANDOVER-NEXT-CHAT.md, index.html, index-launch.html, style.css, script.js och README.md.
Ingen kodändring har gjorts i samband med denna dokumentationsuppdatering. Ingen ny deployment eller Cloudflare-inställning har ändrats.

## Arbetsregler
- Hemsidan är uppdraget här – inte appen.
- ByggKalk är klar enligt användaren; ifrågasätt inte det eller be användaren bekräfta det igen.
- Fyra boxar på startsidan ska leda till fyra separata undersidor.
- Arbeta metodiskt och verifiera faktisk fil/deployment innan ändring.
- Uppdatera både STATUS.md och HANDOVER-NEXT-CHAT.md när beslut eller implementation ändras.
- Kontaktformuläret är nedlagt och får inte återinföras.
