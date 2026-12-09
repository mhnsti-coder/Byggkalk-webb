# ByggKalk webb – STATUS

Senast avstämd: 2026-12-06

## Projekt och skyddad miljö
- Repo: `mhnsti-coder/Byggkalk-webb`
- Arbetsgren: `byggkalk-aterstallning-varm`
- Cloudflare Pages-projekt: `byggkalk-webb`
- Stabil branch preview: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Produktion: https://byggkalk.se – orörd.
- `main`, DNS, e-postposter och Cloudflare production settings får inte ändras utan uttryckligt godkännande.
- Senaste verifierade kodcommit för Om ByggKalk-sidan: `201ba924bd4fcfd5d5049eb4ac75eab310c7f28f` (CSS) och `367fecd1a4df4b47afafbf1519c04632c43cc5f7` (ny HTML-sida). Kontrollera aktuell branch head och Cloudflare-check efter dokumentationsuppdatering.

## Startsidan – godkänd grund
Användaren har granskat mobilvyn och bekräftat att startsidan är enkel, snygg och tydlig med vad ByggKalk gör. Behåll den kompakta logotypcentrerade förstasidan. Gör den inte till en lång scrollande landningssida igen.
- Svart bas med röda och guldfärgade detaljer.
- Logotypbilden som huvudmotiv.
- Huvudbudskap: ”Räkna rätt. Beställ rätt.”
- Förklaring om materialåtgång, materiallistor och PDF-underlag till bygghandeln.
- Fyra menyval: Om ByggKalk, Så fungerar det, Funktioner, Kontakt.

## Produktens korrekta positionering
ByggKalk är en materialkalkylator och ett hjälpmedel för byggvardagen – inte ett planeringsverktyg.
Kärnnyttan enligt användaren:
1. Beräkna materialåtgång.
2. Förenkla vardagen.
3. Ta fram listor med materialmängder.
4. Skapa tydliga beställningsunderlag till bygghandeln.
5. Vid fönster-/dörrbeställning: PDF med husets fasad, fönster och dörrar uppmärkta på bilden, mått och lista.
Verifiera appens exakta funktioner innan detaljerade funktionspåståenden publiceras. Använd riktiga appskärmbilder.

## Om ByggKalk – första version kodad
- Ny sida: `om-byggkalk.html`.
- Samma header, navigering, färger, typsnitt, logotyp, footer och responsiva uttryck som startsidan.
- Innehåll: ByggKalks idé, vad verktyget ska hjälpa användaren med, ambitionen att förenkla beräkningar och skapa tydliga materialunderlag.
- Tonen undviker obekräftade påståenden om bolagets historia, storlek eller grundarteam.
- Sidan innehåller länkar vidare till Så fungerar det och Funktioner.
- CSS för sidan ligger i slutet av `style.css` under kommentaren About ByggKalk page.
- Mobilmenyn återanvänder befintligt `script.js`.
- Användaren reagerade på ett extra avslutande kampanj-/CTA-block (”Räkna rätt. Beställ rätt.” med knapp till Funktioner) som inte hörde hemma på Om-sidan. Blocket och dess CSS har tagits bort i commits `3b1abcce6a75817089a2e8bde4efa0fb292c2928` och `b2d5fcf0c566ed08b3d197c3b10436f92dc31a59`.
- Sidan ska avslutas efter avsnittet ”Vår ambition” och därefter gå direkt till den gemensamma sidfoten. Användaren har ännu inte granskat den korrigerade versionen. Kontrollera deployment för aktuell branch head.

## Övriga undersidor
- `sa-fungerar-det.html` – ännu inte skapad.
- `funktioner.html` – ännu inte skapad.
- `kontakt.html` – ännu inte skapad.
Startsidan länkar till dessa avsedda sökvägar. De blir färdiga först när respektive sida skapats.

## Nästa steg
1. Kontrollera deployment för den nya Om ByggKalk-sidan och låt användaren granska den på mobil och desktop.
2. Justera sidan utifrån feedback.
3. Gå igenom den faktiska appen och verifiera funktionerna.
4. Bygg Så fungerar det, Funktioner och Kontakt – en sida i taget.
5. Uppdatera STATUS och HANDOVER efter varje arbetspass.

## Obligatoriska arbetsregler
- Arbeta endast på `byggkalk-aterstallning-varm`.
- Ändra inte `main`, produktion, DNS, MX/SPF/DKIM/DMARC eller Cloudflare production settings utan uttryckligt godkännande.
- Skilj på kodad, deployad och manuellt testad.
- Nästa chatt ska läsa dessa filer och verifiera GitHub branch head och Cloudflare-status innan kodändringar.


## Mobiljustering – Om ByggKalk
Efter användarens skärmbild identifierades för stort vertikalt mellanrum mellan ”Vad vi vill” och ”Vår ambition”. Orsak: mobilens 72 px bottom-padding i about-purpose staplades med 72 px top-padding i about-principle, plus stor dekorativ BK-markör. CSS justerad i commit `3b78f06aaed6dca4d10c78df7b0c801418df0608`: purpose bottom-padding 34 px, principle top-padding 32 px, BK-markör mindre (68 px) och med mindre marginal. Kontrollera ny deployment och be användaren granska mobilflödet.


## Senaste användarstyrda ändring – Om ByggKalk
Användaren bad uttryckligen att ta bort hela avsnittet ”Vår ambition” (dekorativ BK-markör, rubriken ”Praktisk hjälp. Utan krångel.”, brödtext och länken ”Se hur ByggKalk fungerar”). Endast denna `<section class="about-principle">` togs bort ur `om-byggkalk.html` i commit `d40422aaec20e7f51d6f844f311393517e01e09c`. Inget annat innehåll eller CSS ändrades i denna ändring. Övriga delar ska lämnas orörda tills användaren ger ny feedback. Kontrollera Cloudflare-deployment för aktuell branch head innan du anger att ändringen är live.


## Avslut och godkännande – Om ByggKalk
Användaren har godkänt sidan ”Om ByggKalk” som klar: enkel, snygg och utan onödiga dekorationer eller utfyllnad. Den uttryckliga ändringen var att ta bort hela avsnittet ”Vår ambition” inklusive BK-dekoration, rubrik, brödtext och länk. Övrigt innehåll lämnades orört.
- Slutlig sida: `om-byggkalk.html`, blob `ffea0f7221d558c24bac439d55aefbe6d0ebf4c0`.
- Slutlig kodcommit för borttagningen: `d40422aaec20e7f51d6f844f311393517e01e09c`.
- Cloudflare-check för den publicerade branch previewn: ID `146013893773`, completed / success.
- Preview: https://878f4732.byggkalk-webb.pages.dev/om-byggkalk.html
- Stabil branch preview: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev/om-byggkalk.html
- Användaren har visuellt granskat den färdiga versionen och godkänt den. Sidan är klar; gör inga fler ändringar utan ny instruktion.


## Kontaktformulär – första implementationen
- Ny kontaktsida: `kontakt.html`, med samma svart/röd/guld-profil, gemensam header/footer och responsiv layout.
- Fält: namn, e-post, ämne, meddelande samt dolt honeypot-fält för spam.
- `script.js` skickar formuläret som JSON till `/api/contact`, visar skickar-/lyckades-/felstatus och låser skicka-knappen under sändning.
- Befintlig Cloudflare Pages Function `functions/api/contact.js` validerar innehåll och skickar via Resend till `micke@byggkalk.se` från `kontakt@byggkalk.se` med svar till avsändarens e-postadress.
- Koden är incheckad på arbetsgrenen. Cloudflare-check för kodcommit `0a45c34158045a9c90863923d1201c6302efd912` var `in_progress` vid senaste kontroll.
- Viktigt: Cloudflare Pages secret `RESEND_API_KEY` och Resend-domän/sändaradress är inte verifierade från denna arbetsmiljö. Om nyckeln saknas svarar API:t med 503 och formuläret visar ett fel. E-postleverans får inte beskrivas som testad förrän ett verkligt provmeddelande kommit fram.
- Nästa steg: invänta deployment, öppna kontaktsidan på branch preview, kontrollera formulärvalidering och API-svar. Därefter verifiera att `RESEND_API_KEY` finns i Cloudflare Pages Environment Variables/Secrets för rätt miljö och genomför ett testmeddelande. Be aldrig användaren klistra in nyckeln i chatten.


## Felsökningsavstämning – Resend / kontaktformulär (6 dec 2026)
- Användaren visade Resend Email Logs med flera tidigare meddelanden i status Delivered. Det bekräftar att Resend-kontot har skickat mejl tidigare, men loggvyn ensam visar inte vilken applikation eller Cloudflare-miljö som skickade dem.
- GitHub-historiken visar att `functions/api/contact.js` skapades i commit `c5aefde3e83b699574d425c4eaf6098e527115cf` den 5 dec 2026. Funktionen använder `env.RESEND_API_KEY` och returnerar exakt feltexten ”Kontaktformuläret är inte aktiverat ännu. Mejla micke@byggkalk.se.” med HTTP 503 om binding saknas.
- Den nya kontaktsidans submit-handler postar till `/api/contact`. Ingen annan Resend-sändningskod eller `RESEND_API_KEY`-konfiguration hittades i nuvarande repo-träd. `wrangler.jsonc` innehåller ingen secret-binding (hemliga värden ska inte ligga i Git).
- Slutsats: felet är att Pages Function inte får `RESEND_API_KEY` i den deployment/environment som testas. Det bevisar inte att Resend-kontot saknar nyckel. Trolig skillnad att kontrollera är Cloudflare Pages Preview kontra Production, eller om befintlig nyckel är konfigurerad på annan Cloudflare-app/projekt.
- Assistenten gav felaktigt användaren instruktion att leta efter/ev. skapa en ny Resend-nyckel innan denna kontroll. Gör inte om det. Be inte användaren skapa eller rotera nyckel och skicka inte användaren till Resend igen i onödan.
- Nästa tekniska kontroll: i Cloudflare Pages-projektet `byggkalk-webb`, Settings > Variables and Secrets, kontrollera om `RESEND_API_KEY` finns under Preview och/eller Production. Ändra inget befintligt värde. Om den redan finns i Production men saknas i Preview, förklara skillnaden och be om uttryckligt godkännande innan eventuell kopiering/konfiguration. Om den saknas helt, först ta reda på var den fungerande tidigare Resend-integrationen har sin nyckel innan användaren ombeds agera.
- Ingen DNS, Resend-domän, API-nyckel eller production setting har ändrats under denna felsökning.

## Kontaktformulär – separat databasinkorg (6 dec 2026)
- Användaren godkände alternativet att spara kontaktmeddelanden i en separat inkorg i databasen i stället för att skicka mejl via Resend.
- Ny, fristående tabell: `public.website_contact_messages` i Supabase-projektet `More-maskiner` (`gjjtavsxpznxcuzfoqfq`). Tabellen innehåller namn, e-post, ämne, meddelande, status och tidsstämpel.
- RLS är aktiverat. `anon` och `authenticated` har inga tabellrättigheter; endast `service_role` har åtkomst. Inga befintliga app-tabeller eller data ändrades.
- Ny Edge Function: `website-contact-inbox`, aktiv version 1, `verify_jwt=false`. Funktionen validerar fälten, använder Supabases automatiskt tillgängliga servernyckel och sparar meddelanden. Tillåtna webborigins är byggkalk.se, www.byggkalk.se och den stabila arbetsgrenens Cloudflare-preview.
- Cloudflare Pages Function `functions/api/contact.js` är ändrad till en server-till-server-proxy till Edge Function. Ingen Resend-nyckel krävs längre för formulärets lagring.
- GitHub-commit för proxyändringen: `b36da4254b24b4bc9ffcfc39fdd6a6c18fe1b9cd`. Kontrollera Cloudflare-deployment/check-run innan du säger att den är deployad.
- Viktigt: formulärets databasflöde är ännu inte end-to-end-testat från den publika previewn. Markera inte som helt verifierat förrän ett testmeddelande har skickats och lästs tillbaka. Meddelanden kan hämtas via Supabase SQL/connector; bygg ingen publik läsväg eller adminvy utan separat godkännande.
- Produktionens webbplatskod/domän och DNS har inte ändrats. Databasschemat har fått en enda additiv tabell och en ny separat Edge Function.


## Kritisk avstämning – kontaktformulär återställt till e-post som primär kanal (6 dec 2026)
- Användaren har uttryckligen klargjort att kontaktformuläret ska leverera meddelanden till `mhnsti@gmail.com`. En databasinkorg utan e-postavisering uppfyller INTE kravet.
- Misstaget i föregående arbete: `functions/api/contact.js` byttes från Resend-utskick till enbart proxy mot Supabase Edge Function. Formuläret visade därför tackmeddelande utan att skicka e-post.
- Senaste ändringen på ENDAST arbetsgrenen `byggkalk-aterstallning-varm`: commit `5824cb18a3495a6931a0464228fc50feb4e222be`. `functions/api/contact.js` skickar nu via Resend till `mhnsti@gmail.com` från `kontakt@byggkalk.se`, med `reply_to` satt till formulärets avsändare. Den privata Supabase-inkorgen behålls endast som sekundär kopia efter lyckat e-postutskick.
- Koden kräver Cloudflare Pages secret `RESEND_API_KEY`. Hemligheten kan inte läsas ut via GitHub-verktyget. Tidigare test visade 503 när funktionen inte fick nyckeln; det är INTE verifierat att rätt secret finns i Preview-miljön.
- Därför får e-postleverans INTE beskrivas som återställd/fungerande förrän Cloudflare deployment är klar OCH ett nytt testmeddelande faktiskt kommit fram till `mhnsti@gmail.com`.
- Nästa chatt ska först kontrollera Cloudflare check-run för commit `5824cb18a3495a6931a0464228fc50feb4e222be`. Därefter verifiera att `RESEND_API_KEY` är tillgänglig för Preview i Cloudflare Pages-projektet `byggkalk-webb`. Ändra/rotera inte befintlig nyckel och be inte användaren skapa en ny i onödan. Om nyckeln saknas i Preview, förklara exakt detta och be om godkännande innan någon konfigurationsändring.
- Testa sedan via stabil branch preview `https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev/kontakt.html`. Kontrollera att meddelandet kommer till `mhnsti@gmail.com`. Användaren ska inte behöva testa förrän deployment och secret-kontroll är klara.
- Testmeddelandet från användaren (ämne `Testar formulär`, text `Formulärets.`) sparades i `public.website_contact_messages` vid 2026-12-06 09:16:46 UTC. Det skickades INTE via e-post av den dåvarande versionen.
- Skyddsregel från användaren: arbeta ENBART med hemsidan. Rör inte appens kod, tabeller, Edge Functions, Auth, behörigheter eller data. Ändra inte Supabase-projektet för appens skull. Tidigare skapades en separat kontaktmeddelandetabell och Edge Function i samma Supabase-projekt; de är bara en sekundär backup för webbformuläret och ska inte utökas eller kopplas till appen.
- Produktion, `main`, DNS och e-postposter får inte ändras. Arbeta bara på arbetsgrenen.


### Korrigering av kontaktfunktionens slutliga kod
- Efter kodgranskning korrigerades regex-validering och radbrytningar i e-posttexten. Senaste kodcommit är `66d6d780ec3c332fbf05573cc35f86de6c0d12ac`; denna ersätter tidigare angiven `5824cb18...` som senaste funktionskod.
- E-post till `mhnsti@gmail.com` är avsedd primär leverans. Resend-secret `RESEND_API_KEY` och faktisk e-postleverans är fortfarande inte verifierade. Invanta Cloudflare-check och kontrollera Preview-secret innan användartest.


## Senaste åtgärd – Resend-nyckel och ny Preview-deployment (6 dec 2026)
- Användaren har skapat en ny Resend API-nyckel med namnet `ByggKalk Website`, behörigheten `Sending access` och domänbegränsningen `byggkalk.se`.
- Användaren har lagt in nyckeln i Cloudflare Pages-projektet `byggkalk-webb` som Secret med namnet `RESEND_API_KEY` och sparat den. Själva nyckelvärdet får aldrig skrivas i Git, dokumentation eller chatt.
- Cloudflare meddelar att ändringen träder i kraft vid nästa deployment. En ny commit på arbetsgrenen ska därför trigga en ny branch-preview deployment.
- Viktigt: exakt miljöomfattning (Preview kontra Production) för den sparade variabeln är ännu inte oberoende verifierad. Kontrollera deploymentens environment och funktionens faktiska åtkomst till secret innan e-postflödet bedöms fungera. Ändra inte Production-inställningar.
- Senaste kodversion för e-postfunktionen är commit `66d6d780ec3c332fbf05573cc35f86de6c0d12ac`; den skickar till `mhnsti@gmail.com` från `kontakt@byggkalk.se` och gör därefter en sekundär databasbackup.
- Nästa steg: trigga deployment enbart från `byggkalk-aterstallning-varm`, kontrollera Cloudflare-check-run och testa därefter `/api/contact` på branch-preview. Bekräfta faktisk leverans i Resend och mottagarens inkorg innan formuläret markeras som fungerande.
- Användaren har uttryckligen begränsat arbetet till hemsidan. Rör inte appens kod eller Supabase-appens tabeller, funktioner, Auth, behörigheter eller data. Produktion, `main`, DNS och e-postposter ska lämnas orörda.

## Arbetsnotering – kontaktformulärets runtime-secret (6 dec 2026, senaste avstämning)
- Aktuell GitHub-branch head vid avstämningen: `aec34f963ddb9343681b3c7e4f6719bcc482710f` (commit: `Trigger fresh Preview deployment for Pages runtime secret`).
- Cloudflare Pages-projekt: `byggkalk-webb`. Senaste kontrollerade Preview-deployment: ID `38731729-aa57-4271-93de-40687994c19d`, commit `aec34f9`, status `success`, 8 sekunder. Alias: `byggkalk-aterstallning-varm.byggkalk-webb.pages.dev`.
- Deploymentens Functions-flik visar att både GET och POST för routen `/api/contact` är publicerade och pekar på `functions/api/contact.js`. Funktionen finns alltså i deploymenten.
- Runtime-GET på `https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev/api/contact` returnerade `configured: false`, `resendBindingNames: []` och `branch: byggkalk-aterstallning-varm`. Detta visar att den testade runtime-instansen inte exponerar `RESEND_API_KEY` till funktionen.
- Användarens Cloudflare Settings-skärmbild visar en rad under Variables and secrets med Type `Secret`, Name `RESEND_API_KEY`, Value `Value encrypted`. Värdet är dolt. Skärmbilden visar inte någon separat Preview/Production-väljare eller miljöomfattning; därför är det ännu inte bevisat om secret gäller Preview, Production eller båda.
- Viktig korrigering av tidigare felsökning: dra INTE slutsatsen att secret bara är en build-variabel för att den visas under projektets Settings > Variables and secrets. Den är markerad som `Secret`; Pages Functions ska kunna läsa runtime secrets via `env`. Vi har inte visat att en extra resource binding under Bindings behövs. Lägg INTE till någon binding för Resend där.
- Ingen nyckel har skapats, roterats, raderats eller ändrats under denna avstämning. Be inte användaren göra det. Själva nyckelvärdet får aldrig efterfrågas eller skrivas i Git/chatt.
- Nästa tekniska steg: fortsätt med en riktad kontroll av Cloudflare Pages secretens faktiska environment-scope/runtime injection och varför den saknas i den aktuella Preview-instansen. Om Cloudflare UI inte visar scope, använd deploymentens loggar eller Cloudflare-stöd/dokumentation för att fastställa rätt väg; be inte användaren upprepa redan utförda menyinspektioner. Gör inga spekulativa ändringar.
- När runtime-testet visar `configured: true`, gör ett enda kontrollerat POST-test via kontaktformuläret och bekräfta att mejlet faktiskt kommer till `mhnsti@gmail.com` från `kontakt@byggkalk.se`. Fram tills dess är e-postleverans INTE verifierad.
- Skyddsregler gäller fortsatt: arbeta bara på `byggkalk-aterstallning-varm`; ändra inte `main`, Production, `byggkalk.se`, DNS eller e-postposter. Rör inte appens kod eller Supabase-appens tabeller, Edge Functions, Auth, behörigheter eller data.

## Uppföljning – befintlig Resend-secret återinskriven i Cloudflare UI (6 dec 2026)
- Användaren öppnade det befintliga värdefältet för `RESEND_API_KEY` i Cloudflare Settings > Variables and secrets och klistrade in den redan existerande Resend-nyckeln igen. Ingen ny nyckel skapades och ingen secret raderades.
- Användaren bekräftade att redigeringsfältet stängdes/försvann efter inmatningen (tolkat som att UI:t accepterade ändringen). Cloudflare visade därefter fortsatt `Value encrypted`; själva värdet kan inte verifieras visuellt.
- Nästa steg är en ny Preview-deployment för att få den sparade secret-konfigurationen laddad. Efter deployment ska GET på `/api/contact` testas. Förväntat positivt resultat: `configured: true`. Om fortsatt false, sluta upprepa inskrivningen och utred secret scope/runtime injection med Cloudflare-stöd/loggar.
- Rör inte Production, main, DNS, domänens e-postposter eller app/Supabase. Skapa inte ny Resend-nyckel. Hemlighetsvärdet ska aldrig efterfrågas eller skrivas i Git/chatt.


---

## Beslut 6 december 2026 – kontaktformuläret läggs ned

Användaren har beslutat att lägga ned kontaktformuläret helt efter upprepade misslyckade försök att få Cloudflare Pages Preview att exponera Resend-hemligheten.

### Beslut och verifierat nuläge
- Kontaktformuläret ska inte längre vara en funktion som vi försöker få igång.
- E-postleverans via Resend är **inte verifierad**. Preview-testet av `/api/contact` returnerade `configured: false` och `resendBindingNames: []`; den testade Pages Function-instansen fick alltså inte `RESEND_API_KEY`.
- Den befintliga Resend-secret-raden syntes i Cloudflare som krypterad Secret med namnet `RESEND_API_KEY`, men dess faktiska Preview-scope/runtime-injektion kunde inte verifieras.
- Ingen säker, tillräckligt snävt begränsad Cloudflare-åtkomstväg har identifierats för att ändra Pages-projektet via API. Skapa inte en bred Pages Write-token.
- Koden för kontaktformuläret och `functions/api/contact.js` ligger fortfarande i repot vid denna dokumentationsavstämning. **Nedläggningen är beslutad men kodmässigt ännu inte genomförd.**
- Inget har ändrats i Production, `main`, DNS, e-postposter eller appen i samband med detta beslut.

### Nästa arbetssteg
1. Ta bort kontaktformulärets UI från webbplatsen på arbetsgrenen `byggkalk-aterstallning-varm`.
2. Ta bort formulärets submit-kod från `script.js` om den inte längre används av någon annan funktion.
3. Ta bort Pages Function `functions/api/contact.js` och eventuell annan kod som enbart hör till formulärets Resend-/databasflöde. Granska beroenden innan borttagning.
4. Behåll en enkel kontaktväg på kontaktsidan, i första hand en klickbar e-postlänk till `micke@byggkalk.se`. Ändra inte telefonuppgifter eller hitta på kontaktuppgifter.
5. Ta inte bort eller ändra den befintliga Supabase-tabellen `website_contact_messages` eller Edge Function `website-contact-inbox` i detta arbete. De ligger i projektet More-maskiner och användaren har uttryckligen förbjudit ändringar i appens/Supabases befintliga miljö. Låt dem vara orörda.
6. Verifiera ändringen på branch preview. Rör inte Production eller `main`. Behandla inte formuläret som borttaget förrän kodändringen är genomförd och previewn kontrollerad.

### Arbetsregler och kommunikation
- Arbeta endast med webbplatsen på `byggkalk-aterstallning-varm`.
- Ingen mer felsökning av Resend/Cloudflare-secret för kontaktformuläret; beslutet är att avveckla formuläret.
- Be inte användaren upprepa tidigare Cloudflare-kontroller eller skapa/rotera API-nycklar.
- Användaren arbetar från mobil. Gör själv allt som kan göras via GitHub-verktygen och be bara om en konkret nödvändig åtgärd.
- Håll isär beslutad nedläggning, genomförd kodändring och verifierad Preview.


## Kontaktformuläret avvecklat – e-post är enda kontaktvägen (6 december 2026)
- På arbetsgrenen `byggkalk-aterstallning-varm` har formuläret tagits bort från `kontakt.html`. Kontaktsidan visar nu en enkel klickbar e-postlänk till `micke@byggkalk.se`.
- Formulärets submit-hanterare har tagits bort ur `script.js`. Den formulärspecifika CSS:en har ersatts med enklare kontaktlayout i `style.css`.
- Pages Function `functions/api/contact.js` har tagits bort. Därmed finns inte längre någon webbplatsroute för `/api/contact` i källkoden.
- Gemensam mobilmeny, sidhuvud, sidfot och övriga JavaScript-funktioner har behållits.
- Supabase-tabellen `website_contact_messages` och Edge Function `website-contact-inbox` har lämnats helt orörda. Ingen appkod eller appdata har ändrats.
- Ändringarna är committade fil för fil på arbetsgrenen. Preview-deployment och visuell kontroll av den publicerade previewn är ännu inte verifierade; skilj detta från att koden är ändrad i GitHub.
- Senaste kodcommits: HTML `771d4c66b49ec841bae4e116ae81152bcec37d5b`, JavaScript `69d6c06c005fd2f677633da37e4661a3c20bb03f`, CSS `65efadd6749dacd2b1f2c0195c0fc7e6021761b9`, borttagen Pages Function `3fa1891e3e8b96d77bf4d8e22e4be399b29c58d7`.
- Skyddsregler gäller: rör inte `main`, Production, DNS, e-postposter eller appens/Supabases miljö.


## Kontaktformuläret avvecklat – e-postlänk kvar (6 december 2026)
- Användarens beslut: kontaktsidan ska endast visa e-postadressen som kontaktväg. Inget formulär.
- Genomfört enbart i webbplatsrepot på grenen `byggkalk-aterstallning-varm`.
- `kontakt.html`: formuläret borttaget. Sidan har kvar gemensam header, navigation, footer och kontaktadressen `micke@byggkalk.se` som klickbar `mailto:`-länk.
- `script.js`: den separata submit-hanteraren för kontaktformuläret borttagen. Mobilmeny och årtalshantering kvar.
- `style.css`: formulärspecifika stilar borttagna och ersatta med enkel layout för e-postkontakt.
- `functions/api/contact.js`: borttagen från webbplatsens repo; endpointen `/api/contact` ska därmed inte längre finnas i nya Pages-deployments.
- Bekräftat i GitHub på arbetsgrenen: `kontakt.html` saknar formulär, `script.js` saknar contactForm-handler, `style.css` saknar formulärstilar och `functions/api/contact.js` returnerar 404.
- Ändringen är kodad och committad. Cloudflare Preview-deployment och den renderade sidan är ännu inte oberoende verifierade; kontrollera branch-preview innan den beskrivs som live.
- Scope: endast webbplatsrepo och denna arbetsgren. Ingen ändring i ByggKalk-appen, appkod, Supabase, databaser, Auth, behörigheter, `main`, Production, DNS eller e-postposter.
- Lämna eventuell befintlig separat Supabase-tabell och Edge Function orörda.


# AKTUELLT NULÄGE – 6 december 2026 (ersätter äldre motstridiga instruktioner)

## Viktigt om uppdragets resultat
Kontaktformuläret är borttaget i webbplatskoden och ersatt med en klickbar e-postadress. Detta är **inte det ursprungliga önskade slutresultatet** och får inte beskrivas som att kontaktuppdraget lyckades. Användaren ville från början ha en fungerande kontaktfunktion; efter upprepade misslyckade försök valde användaren att tillfälligt gå tillbaka till enbart e-postadress. Användaren har uttryckligen sagt att detta är en dålig reservlösning och är missnöjd med att målet inte uppnåddes. Nästa arbetspass måste börja med att förstå detta och inte gratulera eller framställa avvecklingen som en framgång. Ingen ny teknisk lösning får antas utan att den faktiska uppgiften klargörs med användaren.

## Senast verifierade GitHub-läge
- Repo: `mhnsti-coder/Byggkalk-webb`
- Arbetsgren: `byggkalk-aterstallning-varm`
- Aktuell branch HEAD vid dokumentationsuppdateringen: `c7a635850c6e0190062d0db2688dc94f7841f0d2`
- Senaste commitmeddelande: `Update handover after removing website contact form`
- Kontaktändringar:
  - `kontakt.html`: formulär saknas; klickbar `mailto:micke@byggkalk.se` finns.
  - `script.js`: kontaktformulärets submit-handler är borttagen.
  - `style.css`: formulärspecifika CSS-regler är borttagna; enkel e-postlayout finns.
  - `functions/api/contact.js`: filen är borttagen från webbplatsrepot.
- Senaste relevanta filblobbar:
  - `kontakt.html`: `2575461b49adb43300c8dd46ffb2b770aa6d7451`
  - `script.js`: `a365408fab040ae8d35696d555fdfbba3c0c7392`
  - `style.css`: `29ce1962055a01f4aa83017a907e3f54a76b8411`
  - `STATUS.md` före denna uppdatering: `49aaa1912e1b5e7a27d2bd1fdf7707d5c31b1f00`
  - `HANDOVER-NEXT-CHAT.md` före denna uppdatering: kontrollera ny blob efter commit.
- Ändringscommits:
  - kontakt-HTML: `771d4c66b49ec841bae4e116ae81152bcec37d5b`
  - JS: `69d6c06c005fd2f677633da37e4661a3c20bb03f`
  - CSS: `65efadd6749dacd2b1f2c0195c0fc7e6021761b9`
  - Pages Function borttagen: `3fa1891e3e8b96d77bf4d8e22e4be399b29c58d7`
  - STATUS-uppdatering före denna: `982d4869fcd20df49df81bcc10834b8f61b5078a`
  - HANDOVER-uppdatering före denna: `c7a635850c6e0190062d0db2688dc94f7841f0d2`

## Deployment – inte verifierad
- Stabil Preview-adress: `https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev`
- Kontaktsida: `https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev/kontakt.html`
- Kodändringarna är verifierade i GitHub, men Cloudflare Pages deployment för aktuell HEAD och renderad kontaktsida är **inte verifierade**. Påstå inte att sidan är live eller publicerad.
- Ingen aktuell Cloudflare-status eller deployment-ID har verifierats för HEAD `c7a6358...`. Kontrollera detta innan användaren får besked om Preview.

## Vad nästa chatt måste göra
1. Läs både `STATUS.md` och `HANDOVER-NEXT-CHAT.md` från aktuell branch innan något ändras.
2. Verifiera aktuell branch HEAD och Cloudflare Preview för samma commit. Håll isär kodad, deployad och visuellt/manuellt testad.
3. Börja med att erkänna att enbart e-postlänk är en otillfredsställande reservlösning – inte ett lyckat genomförande av den ursprungliga kontaktfunktionen.
4. Arbeta endast med webbplatsen i detta repo och denna branch. Rör inte appen eller appens Supabase-projekt.
5. Ingen ändring av `main`, Production, `byggkalk.se`, DNS, MX/SPF/DKIM/DMARC eller Cloudflare production settings utan uttryckligt godkännande.
6. Rör inte den tidigare skapade Supabase-tabellen `website_contact_messages` eller Edge Function `website-contact-inbox`; de finns i samma Supabase-projekt som appen och ska lämnas helt orörda.
7. Om kontaktformuläret ska återupptas måste lösningen först bevisa en fungerande leveransväg till den avsedda mottagaren `mhnsti@gmail.com` innan den presenteras som klar. Ingen nyckel får efterfrågas i chatten, och användaren ska inte skickas genom redan utförda kontroller igen utan en konkret ny teknisk förklaring.
8. Om arbetet pausas med e-postlänken kvar, säg tydligt att detta är ett provisoriskt och otillfredsställande läge.

## Orsak till att formuläret avvecklades – bevara felsökningshistoriken
- Cloudflare Pages Preview körde `/api/contact`, men GET-test returnerade `configured: false` och `resendBindingNames: []`; funktionen fick alltså inte `RESEND_API_KEY` i den testade runtime-instansen.
- Användaren hade redan skapat/sparat en Resend-nyckel och återinskrivit det befintliga värdet i Cloudflare. Be inte om att skapa/rotera en ny nyckel eller upprepa samma UI-steg.
- Den synliga Cloudflare-raden visade Type `Secret`, Name `RESEND_API_KEY`, Value `Value encrypted`; Preview/Production-scope kunde inte bekräftas.
- En tidigare databasbaserad lösning sparade ett testmeddelande men skickade inte e-post. Den uppfyllde inte användarens krav på faktisk e-postleverans.
- E-postleverans till `mhnsti@gmail.com` har aldrig verifierats end-to-end från den nya webbplatsfunktionen.
- Lämna samtliga tidigare app/Supabase-resurser orörda. Ingen mer Resend- eller Supabase-ändring har godkänts genom detta dokumentationsarbete.



---

# Aktuell avstämning – Funktioner på hemsidan (6 december 2026, kväll)

## Arbetsmiljö och skydd
- Repo: `mhnsti-coder/Byggkalk-webb`
- Endast arbetsgren: `byggkalk-aterstallning-varm`
- Preview-adress: `https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev/`
- Uppdragets aktuella omfattning är ENDAST hemsidan. ByggKalk-appen är färdig och får inte ändras eller undersökas inom detta arbete.
- Ändra inte `main`, produktion/`byggkalk.se`, DNS, e-postposter eller Cloudflare production settings. Ingen Supabase-/appändring.

## Funktioner-sidan – nuvarande utförande
- Fil: `funktioner.html`.
- Översiktsbild: `/bilder/byggkalk-app-startvy-funktionsoversikt.png` med klickbara hotspots för de funktioner som hittills lagts in.
- Varje funktion öppnas i en stor responsiv modal med originalskärmbild, förklarande text och Stäng-knapp. Samma öppnings-/stängningsbeteende används för alla.
- Första funktionen Materialåtgång använder `/IMG_2333.jpeg`.
- Andra funktionen Fönster & dörrar använder `/IMG_2339.jpeg` och `/IMG_2340.jpeg`. De visas sida vid sida på större skärm med respektive stegtext direkt under bilden; på mobil staplas de i ordning. Användaren har sagt att denna layout blev bättre och den ska vara mall för funktioner som har flera bilder.
- Tredje funktionen Reglar, stomme & panel använder `/IMG_2342.jpeg`. Beskrivningen tar upp beräkning vägg/gavel för vägg/gavel, längd/höjd, centrumavstånd, val av stomdelar (t.ex. syll, hammarband och bärlina), gavelspets samt möjlighet att lägga till flera väggar/gavlar i samma beräkning.
- Fjärde funktionen Takberäkning använder `/IMG_2343.jpeg`. Beskrivningen tar upp takpannor, nock, läkt och råspont; takpannetyp och underlag; nocklängd och takfot till nock; längder för ströläkt, bärläkt, lös råspont och råspontlucka; Visa resultat.

## Senaste verifierade GitHub-läge
- Branch HEAD: `5c52b7c18d37a295a489e46cebd596206b3c6247` – commitmeddelande: `Lägg till Takberäkning i funktionsöversikten`.
- `funktioner.html` blob: `d40f8ec515e28ce730455ebbfd5490181826ff47`.
- `IMG_2342.jpeg` finns i repo-roten, blob `3ffa6a667d5e444faf6d0a1039885077f0d59112`.
- `IMG_2343.jpeg` finns i repo-roten, blob `e893f09fd3d570ebf905876c310023336688bddf`.
- GitHub-kontroll har bekräftat att `funktioner.html` innehåller panelen `roof-detail`, hotspotten `aria-controls="roof-detail"` och bildvägen `/IMG_2343.jpeg`. Samma kontroll har gjorts för Reglar/stomme/panel med `IMG_2342.jpeg`.
- Cloudflare Pages Preview för HEAD `5c52b7c...` har INTE verifierats i detta arbetspass. Säg inte att senaste ändringarna är live förrän deploymenten kontrollerats.

## Arbetsflöde för kommande funktioner
- Användaren laddar själv upp originalbilderna direkt till GitHub-repot och meddelar när de finns där.
- Kontrollera exakt filnamn och att bilden finns i rätt branch innan den används.
- Lägg sedan till en funktion i taget i `funktioner.html`, med korrekt hotspot, modal, originalbild och kort, saklig text som följer användarens beskrivning.
- Använd endast användarens originalbilder. Skapa, ersätt eller hämta inte påhittade skärmbilder.
- För flera bilder: använd layouten från Fönster & dörrar – bilder sida vid sida med respektive text under, responsivt staplat på mobil.
- Uppdatera STATUS och HANDOVER efter arbetspass. Kontrollera alltid aktuell branch HEAD och fil-SHA före ändring.

## Nästa steg
Fortsätt med nästa funktion när användaren har laddat upp dess bild(er) till GitHub och anger att det är dags. Kontrollera först filnamn och branch. Ingen annan webbplatsdel ska ändras utan uttrycklig instruktion.


## Funktion 05 – Staket (6 december 2026)
- Användarens originalbild `IMG_2344.jpeg` verifierad i repo-roten på `byggkalk-aterstallning-varm`, blob `523e65ac35687dd3aa0c6f0b4d6cd815cbd3c151`.
- `funktioner.html` har fått hotspot `fence-detail` och modal för **Staket & panel med lockläkt**. Bilden används från `/IMG_2344.jpeg`.
- Beskrivningen tar upp val mellan staket och panel med lockläkt, mått för stående staketbrädor (längd, höjd, bredd, mellanrum, inköpslängd och spill), resultat och PDF-underlag.
- Funktionell commit: `d261487d8875e1095c0dec17b9d23ea74f2eb6cd`; `funktioner.html` blob `295f6b2bb7bc6fe3657aebb4cda30cad8b4d60b0`.
- GitHub verifierat. Cloudflare Preview för denna commit ej verifierad.


## Funktion 05 och 06 – Staket respektive Fasad & panel (6 december 2026)
- Användarens förtydligande: Staket och Fasad & panel är två separata boxar/funktioner. Staket ska inte längre beskrivas som ett val mellan staket och panel med lockläkt.
- **Funktion 05 – Staket:** använder den nya originalbilden `/IMG_2347.jpeg`. Texten beskriver enbart stående staketbrädor: staketets längd/höjd, brädans bredd, fritt mellanrum, inköpslängd, spill, antal brädor/täckbredd och PDF-underlag.
- **Funktion 06 – Fasad & panel:** ny egen hotspot och modal med originalbilden `/IMG_2348.jpeg`. Texten beskriver väggens längd/höjd, panelbrädans bredd, fritt mellanrum, lockläktens bredd, spill samt separata inköpslängder för panelbrädor och lockläkt, resultat och PDF-underlag.
- Båda originalbilderna verifierade i repo-roten: `IMG_2347.jpeg` blob `f3e6a6041c3ba39b24ed0ee6d5b8c391e8088eed`; `IMG_2348.jpeg` blob `4bbd20d7ed8248ae0682a567020a5ed40516924c`.
- Ändringen är gjord endast i `funktioner.html`, commit `750c329b652200f4c9a118e9f85406a983d0e569`, blob `d62477e26f3882cb1615bbd776616b9da6a09ce0`. GitHub verifierat: rätt bilder, separata paneler och hotspot för Fasad & panel finns.
- Cloudflare Preview för denna commit är inte verifierad.


## Funktion 07 – Trall (6 december 2026)
- Användarens originalbild `IMG_2349.jpeg` verifierad i repo-roten på aktuell arbetsgren, blob `6c2107b95f0e25e0b8886fa571a43369ac9acbc3`.
- `funktioner.html` har fått hotspot `deck-detail` och modal för **Trall** med originalbilden `/IMG_2349.jpeg`.
- Beskrivningen tar upp val av tralldimension, långsida/kortsida eller valfri area, trallbrädor kant i kant utan mellanrum, automatiskt centrumavstånd för bjälkar och skruvåtgång från vald dimension samt fem separata längdalternativ för brädorna.
- Ändringen är committad i `151303b298d24afcd1196ce07beff560137ca808`; `funktioner.html` blob `b02f9cb556a9386195659fd925a5bec932f3af93`.
- GitHub verifierat för panel, hotspot, bildväg och beskrivning. Cloudflare Preview för denna commit är inte verifierad.


## Funktion 08 – Smyg & foder (6 december 2026)
- Användarens originalbild `IMG_2350.jpeg` verifierad i repo-roten på aktuell arbetsgren, blob `8fd8d2f104fa16eab83dfb75fe3277618739da48`.
- `funktioner.html` har fått hotspot `trim-detail` och modal för **Smyg & foder** med originalbilden `/IMG_2350.jpeg`.
- Beskrivningen tar upp val av typ, bredd, höjd, antal och foderbredd; upp till 25 olika rader; påslag per ifylld rad; inköpsförslagets tillägg per fönster/dörr; PDF och utskrift.
- Kodcommit `a190852a14b05e519fbe9eadb7c38d6c74f7bef8`; `funktioner.html` blob `2393a89260820b693b077f8119bf0f72d8533ccb`.
- GitHub verifierat för modal, hotspot, bildväg och text. Cloudflare Preview för denna commit ej verifierad.


## Funktion 09 och 10 – Projektarkiv och Sparade beräkningar (6 december 2026)
- Användarens originalbilder verifierade i repo-roten på aktuell arbetsgren: `IMG_2351.jpeg` blob `73339e89b4c53570227138fe84161860e80632d7`; `IMG_2352.jpeg` blob `a8a8894b0bec3c66c878c04d3dfaf8f04c1ae3eb`.
- **Funktion 09 – Projektarkiv:** egen hotspot/modal `projects-detail`, originalbild `/IMG_2351.jpeg`. Beskrivning av att skapa projekt med projektnamn, kund, adress och anteckningar samt lista och öppna sparade projekt.
- **Funktion 10 – Sparade beräkningar:** egen hotspot/modal `saved-detail`, originalbild `/IMG_2352.jpeg`. Beskrivning av sök, namn/typ/datum, PDF/utskrift, JSON-export, borttagning och företagets gemensamma arbetsyta för behöriga medlemmar.
- Funktionerna är två separata boxar, inte en gemensam Projektarkiv-funktion.
- HTML-commit `5cab94ee7b17e9c2ce2f572db2fb67d9f468f24e`; `funktioner.html` blob `e79d61d36d96260424b5d2b10ff86f4bb1ca6019`. GitHub verifierat för båda panelerna, bilderna och hotspots.
- Cloudflare Preview för denna commit är inte verifierad.


## Så fungerar det – videospelare tillagd (6 december 2026, kväll)
- Användarens önskemål: startsidans befintliga box Så fungerar det ska öppna en egen sida i samma visuella stil som övriga undersidor. Den sidan ska visa videon när besökaren själv väljer att starta den.
- Startsidan index.html innehöll redan länken till /sa-fungerar-det.html; den behövde därför inte ändras.
- Videofilen finns i repo-roten på arbetsgrenen: ByggKalk_Fonster_Dorrar_stillbildssekvens_v9.mp4, blob beae353f880db8c70dcb289fb9efb42f385d09c1, storlek 17 749 085 byte. Den laddades upp i commit cf3b7e350dd4e99e5fcbcc5a5f4ee697d982d9ba.
- Ny sida sa-fungerar-det.html skapad i commit 88da94a3dc6a8a0b9fbf3d017f3de8aefe1e09bb, aktuell blob bd5d27a388831dfaf340a0699c7d54fa8d17df37.
- Sidan återanvänder webbplatsens gemensamma header, navigering, sidfot, typsnitt och färgprofil. Den innehåller en responsiv HTML5-videospelare med kontroller och playsinline. Ingen autoplay och ingen loop – besökaren startar själv videon.
- Sidans egna CSS-regler är tillagda sist i style.css, commit f9d76b45adf36c578bae2fcf38b880f122cf2c85, aktuell blob ead3e7270f73e3a2f09b4900763939e453a6a889.
- Branch HEAD efter kodändringarna: f9d76b45adf36c578bae2fcf38b880f122cf2c85.
- GitHub har verifierats för HTML, CSS och videofilens exakta sökväg. Cloudflare Preview och faktisk videouppspelning i webbläsare är ännu INTE verifierade. Testa först när deployment för denna branch HEAD är klar.
- Skyddsräcken: endast webbplatsen och grenen byggkalk-aterstallning-varm. Ingen ändring av startsidans layout, main, produktion, DNS, Cloudflare production settings eller app/Supabase.


## AVSTÄMNING – Startsidan och samtliga fyra boxar klara (6 december 2026)

### Beslutad omfattning och nuläge
Användaren har bekräftat att alla fyra boxarna på startsidan nu är uppdaterade och att denna del av hemsidearbetet är klar. Detta avsnitt är den aktuella avstämningen och ersätter äldre statusrader i dokumentet som säger att Så fungerar det-sidan eller dess deployment återstår.

De fyra boxarna och respektive undersida är:
1. Om ByggKalk → /om-byggkalk.html
2. Så fungerar det → /sa-fungerar-det.html
3. Utforska funktionerna → /funktioner.html
4. Kontakt → /kontakt.html

### Verifierat i GitHub
- Repo: mhnsti-coder/Byggkalk-webb
- Arbetsgren: byggkalk-aterstallning-varm
- Alla fyra målsidor finns i aktuell arbetsgren och har verifierats via GitHub.
- index.html innehåller redan länken till /sa-fungerar-det.html. Startsidan behövde inte ändras för videouppgiften.
- Så fungerar det-sidan använder videon /ByggKalk_Fonster_Dorrar_stillbildssekvens_v9.mp4 med HTML5-kontroller. Ingen autoplay och ingen loop.
- Videofilen finns i repo-roten, 17 749 085 byte.

### Cloudflare Preview
- Cloudflare Pages-check för aktuell branch HEAD 5b724e40dc907a16a460255bf96cae97a1da113c har status completed och conclusion success (Deployed successfully).
- Detta bekräftar lyckad deployment till Preview för den committen. Det är inte en verifiering eller publicering till produktionsdomänen byggkalk.se.
- Visuell manuell kontroll av videouppspelning på användarens iPhone är inte dokumenterad som genomförd i denna avstämning. Skilj fortsatt på lyckad deployment och faktisk användartestning.

### Startpunkt för nästa arbetspass
- Den här deluppgiften är klar: samtliga fyra startsidesboxar och deras undersidor är på plats.
- Nästa arbetspass ska börja med att läsa STATUS.md och HANDOVER-NEXT-CHAT.md samt kontrollera aktuell branch HEAD innan någon kod ändras.
- Bevara nuvarande godkända startsida och sidstruktur. Gör inga ändringar i dessa fyra sidor utan en ny, uttrycklig instruktion.
- Fortsätt endast på byggkalk-aterstallning-varm. Rör inte main, produktionssajten, DNS, Cloudflare production settings, appen eller Supabase.


## Att-göra inför produktionssättning – besöksstatistik
- [ ] Aktivera Cloudflare Web Analytics för ByggKalk när appens tester är klara och vi närmar oss produktionssättning.
- [ ] Kontrollera att statistik samlas in på den publicerade produktionsdomänen https://byggkalk.se.
- [ ] Gå igenom besökare, sidvisningar, utveckling över tid, trafikkällor, enheter och länder.
- [ ] Undersök vid behov hur vi kan följa vilka funktionssidor som får mest trafik.
- Aktiveringen ska göras som en del av produktionschecklistan – inte nu på Preview, så att testbesök inte blandas ihop med riktiga besökare.
- Föredragen lösning: Cloudflare Web Analytics, eftersom webbplatsen redan driftas via Cloudflare. Kontrollera aktuell Cloudflare-meny och aktiveringsflöde vid lansering.


## Senaste textjusteringar – hemsidans budskap (6 december 2026)
- Sidfotens tidigare text **”Byggkunskap på kundens sida.”** är borttagen från samtliga fem sidor och ersatt med **”Smarta beräkningar. Enklare byggprojekt.”**
- På `om-byggkalk.html` har avsnittet **Vår idé** kompletterats med igenkänningen från byggvardagen: en brädbit får agera anteckningsblock och måtten skrivs ner snabbt innan beräkningarna görs.
- Ändringarna är committade på `byggkalk-aterstallning-varm`. Ingen ändring har gjorts i `main`, produktion eller appen.
- Cloudflare Preview och visuell återkontroll av de uppdaterade sidorna återstår.


## Avstämning 2026-12-08 – Om ByggKalk: budskap och textstil
- Användaren har förtydligat att ByggKalk är ett digitalt hjälpmedel för materialberäkningar, inte en tjänst för allmän byggkunskap.
- På `om-byggkalk.html` är huvudbudskapet ändrat från ”Byggkunskap. På din sida.” till ”Rätt material. Rätt beräknat.”
- Kicker ändrad till ”ETT SMARTARE SÄTT ATT RÄKNA MATERIAL”. Ingressen beskriver nu materialåtgång, överblick och underlag inför beställning.
- Typografin på Om-sidan har jämnats ut: samma tydliga sans-serif-familjer, mer konsekvent brödtextstorlek och radavstånd. Startsidan och de fyra godkända boxarna är inte ändrade.
- Arbetat på `byggkalk-aterstallning-varm`, inte `main` eller produktion. Produktionsdomänen `byggkalk.se` är orörd.
- Ändrade filer: `om-byggkalk.html` och `style.css`. Preview ska kontrolleras visuellt efter Cloudflare-bygg.


## Avstämning 2026-12-08 – målgrupp för ByggKalk
- Användaren har förtydligat att appen även ska kommuniceras som användbar för privatpersoner, inte enbart yrkesverksamma inom bygg.
- På `om-byggkalk.html` är ingressen och beskrivningen av verktyget justerade till att uttryckligen nämna både yrkesverksamma inom bygg och privatpersoner.
- Formuleringen ”hantverkare och hemmafixare” används även i brödtexten för att göra målgruppen lätt att känna igen.
- Startsidan och de fyra godkända boxarna är fortsatt orörda. Endast Om-sidans text och metadata har ändrats i denna omgång.


## Avstämning 2026-12-08 – startsida: testläge och produktpresentation
- Användaren har uttryckligen godkänt att startsidan kompletteras med en post-it-liknande testlägesnotis och en förklarande presentation av ByggKalk inför en omröstning.
- `index.html` har uppdaterats på `byggkalk-aterstallning-varm`: notis om att appen är i testläge och närmar sig lansering, samt ett nytt avsnitt som beskriver materialberäkningar, projekt, sparade beräkningar och PDF-/utskriftsunderlag.
- Den nya presentationen nämner både hantverkare/byggföretag och privatpersoner/hemmafixare. Beskrivningen håller sig till funktioner som redan visas på Funktioner-sidan.
- Startsidan har kompletterats med en visuellt utformad Ja/Kanske/Nej-omröstning. Svarsknapparna är tills vidare inaktiverade eftersom ingen godkänd, separat lagringstjänst för anonyma röster är konfigurerad. Ingen röst samlas in och inga resultat räknas ännu.
- `style.css` har fått nya responsiva stilar för testlägeslappen, produktpresentationen och omröstningspanelen. Startsidan behåller de fyra befintliga boxarnas innehåll och länkar.
- Den uppladdade fullständiga logotypbilden finns i konversationen men har inte lagts in som webbplatsfil. Den nuvarande designen använder befintlig `/icon.svg`-appikon som mindre märke; byt till originalbilden först när den finns i repo på arbetsgrenen.
- Kodcommits: `2aff0640fa852dde056eb411fa00a3fd8dbc4e07` (startsida), `d6d9e87fae642939b28132755b341ed764cde60e` (CSS), `e0e59f4eae2a273ebe9f94da3f4efb7935ca55e5` (cacheversion).
- Cloudflare Preview för dessa commits är inte verifierad. Ingen ändring har gjorts i `main`, `byggkalk.se`, Cloudflare production settings eller app/Supabase.
- Nästa steg: godkänn separat lagring för anonym omröstning innan röstknapparna aktiveras. Befintlig överlämning förbjuder ändringar i appens Supabase; använd därför inte appens databas utan uttryckligt nytt beslut.


## Layoutkorrigering 2026-12-08 – startsidan
- Efter användarens mobilskärmbild upptäcktes att produktsektionen låg inuti .home-main, vars befintliga flex-layout är avsedd för enbart hero-sektionen. Detta gjorde att hero och produktpresentation placerades bredvid varandra och klipptes på mobil.
- Korrigerat genom att flytta hela .home-product-sektionen utanför main.home-main, så den ligger under den ursprungliga startsidans hero och använder full bredd.
- Commit: 773c97cfbe63ce1eb744dac237d9f463475fe966.
- GitHub-HTML kontrollerad efter ändringen. Cloudflare Preview och visuell kontroll på mobil/desktop återstår. Be användaren kontrollera preview innan ytterligare designändringar.


## Justering 2026-12-08 – omröstningen integrerad i produktförklaringen
- Användaren påpekade att omröstningen ska ligga i samma ruta som avsnittet ”Vad är ByggKalk?”, inte som en fristående panel.
- Flyttat omröstningsblocket in i `.product-explainer` och anpassat CSS så frågan och svarsalternativen blir en naturlig fortsättning på produktbeskrivningen, med en diskret avdelare.
- Commits: HTML `0ee784f1c3376b8ab38364f4fcc26f42ab4f16e7`, CSS `9f5ac606aeabdbc1c7cf528deb93bf6d4ab9c0b7`.
- Kontrollera Cloudflare Preview på mobil och desktop innan användaren godkänner. Rösterna är fortfarande inaktiverade i väntan på separat anonym lagring.


## Avstämning 2026-12-08 – fungerande omröstning med Cloudflare D1 (kod förberedd)
- Användaren har godkänt att omröstningen ska använda en separat Cloudflare D1-databas och att resultatet visas i samma ruta som ”Vad är ByggKalk?”.
- Implementerat på arbetsgrenen: Pages Function `functions/api/votes.js` med GET för sammanställning och POST för röst; D1-schema `migrations/0001_create_poll_votes.sql`; klientkod `poll.js`; aktiva Ja/Kanske/Nej-knappar samt live-resultat med antal/procent i samma ruta i `index.html`; CSS för resultatstaplar i `style.css`.
- Röstbegränsning: en slumpmässig HttpOnly/Secure/SameSite=Lax-cookie per webbläsare; lagras i D1 endast som SHA-256-hash tillsammans med val och tidpunkt. Ingen IP, namn eller e-post sparas. Rensning av cookies/annan webbläsare kan ge en ny röst, så detta är en enkel intresseundersökning, inte en manipulationssäker enkät.
- HTML-strukturen för `.product-explainer` och `.home-poll` har skrivits om med korrekt nästling.
- Setupguide: `CLOUDFLARE-POLL-SETUP.md` med instruktioner för D1, SQL och Pages Preview-binding.
- Viktigt: Cloudflare D1-databasen är ännu inte skapad och bindingen `VOTES_DB` är inte konfigurerad. Därför är omröstningen inte live-verifierad. Nästa tekniska steg är att skapa separat D1-databas och konfigurera bindingen endast i Preview-miljön, köra SQL-migrationen och deploya om Preview. Cloudflare Dashboard-åtkomst saknas i den här arbetsmiljön.
- Production binding ska inte skapas; `byggkalk.se`, main, appens Supabase och produktionsinställningar är orörda.


## Samlad enhetlig design för undersidor – 10 december 2026
- Användarens godkända referens är designen från Om ByggKalk: mörk bakgrund med diskret guldton, röd/guldig kicker, Manrope-rubriker, ljus brödtext, tydliga marginaler och samma fullständiga original-logotyp.
- På arbetsgrenen `byggkalk-aterstallning-varm` har samma gemensamma hero-typografi, textkontrast, bakgrund, breddbegränsning och responsiva mobilregler tillämpats på `om-byggkalk.html`, `sa-fungerar-det.html`, `funktioner.html` och `kontakt.html`.
- Originalbilden `/IMG_2663.jpeg` används nu som fullständig logotypbild på alla fyra undersidor. Den är inte återskapad från appikonen.
- Om-sidans hero är enkelkolumn: rubrik och beskrivning först, originalbilden centrerad under. Övriga undersidor följer samma ordning för sidans introduktion och originalbild, utan att ta bort sidornas egna funktioner/innehåll.
- Mobilregler begränsar rubrik- och textbredd, använder min-width:0 och säker radbrytning så innehåll inte skjuter utanför skärmen.
- Gemensam CSS-cacheversion: `interior-unified-20261210-1`.
- Endast de fyra undersidorna och `style.css` ändrades i kod. Startsidan, omröstningen, appen, Supabase, main och produktionsgrenen `byggkalk-hemsida-v1` lämnades orörda.
- Cloudflare Preview och visuell kontroll på faktisk mobil/desktop återstår. Ändringarna ska inte beskrivas som publicerade eller visuellt verifierade förrän Preview är färdigbyggd och kontrollerad.

- Efter den gemensamma CSS-ändringen gjordes även en separat justering i den inbäddade CSS:en i `funktioner.html`, eftersom dess interna regler annars hade företräde framför gemensamma mobil-/rubrikregler. Cacheversionen på sidan är också synkroniserad. Commit: `f16a153ef50fae7dcaeb6b9ff483187d4bc7b89a`.
