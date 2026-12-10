# ByggKalk webb – STATUS

Senast uppdaterad: 2026-12-10

## Projekt och avgränsning
- Webbplats: https://byggkalk.se
- GitHub-repo: mhnsti-coder/Byggkalk-webb
- Produktionsgren: `byggkalk-hemsida-v1`
- Cloudflare Pages-projekt: `byggkalk-webb`
- Detta projekt gäller ENDAST ByggKalks webbplats.
- ByggKalk-appen ska lämnas helt ifred: inget arbete i appens repo, Supabase, Vercel eller appens kod.
- Användarens arbetssätt från och med 2026-12-08: arbeta direkt mot ByggKalk.se. Preview är inte ett separat godkännandesteg när användaren redan har sagt att Preview är färdig och att vi ska köra direkt mot produktionen. Gör inte användaren till testare av onödiga mellanversioner.

## Senaste produktionsstatus – desktop-layout
- Användaren uppmärksammade att startsidan såg för kompakt ut på datorskärm.
- Beslut: förbättra desktop-layouten utan att försämra mobilversionen.
- Ändringar i `style.css`:
  - större desktop-header och navigering
  - större hero/huvudgrafik och logotyp
  - större rubrik och ingress
  - bredare och tydligare lanseringsruta
  - bredare navigeringsrutor med större text och höjd
  - luftigare sektion för produktinformation och större innehållsytor
  - särskilda desktopregler från 1000 px och uppåt, mellanläge för surfplatta och extra breda skärmar
  - befintliga mobilregler under 700/760 px lämnade kvar
- `index.html`: cacheversion för CSS ändrad till `style.css?v=desktop-layout-1`.
- Ändringen gjordes på arbetsgrenen `desktop-layout-2026-12-08`, PR #3 skapades och slogs sedan ihop till produktionsgrenen efter användarens tydliga instruktion att arbeta direkt mot ByggKalk.se.
- PR #3: https://github.com/mhnsti-coder/Byggkalk-webb/pull/3
- Merge-/produktionscommit: `a34bf4e660b96c509beafe04385b8edd21bde3d6`
- Cloudflare Pages check för produktionscommit: **completed / success**, deployed successfully kl. 13:54 UTC den 8 december 2026.
- Cloudflare angav deployment-ID `65a8a6e8-0748-46b1-8944-72a97be00a2e`.
- Produktionsdeployen är alltså bekräftad som lyckad. Visuell slutkontroll efter hård omladdning på användarens dator är ännu inte rapporterad.
- Användaren ska inte hänvisas till Preview-länkar. Kontrollera direkt på https://byggkalk.se efter omladdning.

## Kontaktformulär – klart och verifierat av användaren
- Kontaktformuläret har publicerats på ByggKalk.se.
- Användaren har skickat ett testmeddelande från formuläret och bekräftat att ett mejl kom fram.
- Formulär och e-postleverans fungerar i användarens test.
- Formuläret använder befintlig `/api/contact`-funktion och Resend. Användaren hade redan konfigurerat Resend och bad uttryckligen att vi inte skulle börja kontrollera den inställningen om och om igen.
- Kontaktformuläret ska vara kvar. Rör inte fungerande Resend-/e-postkonfiguration utan uttryckligt behov och godkännande.

## Webbplatsens innehåll och design
- Varumärkesprofil: svart/mörk bas, rött och metalliskt guld.
- Startsidan har ByggKalk-logotyp, budskapet ”Räkna rätt. Beställ rätt.”, introduktion, lanseringsinformation och fyra navigeringsrutor:
  1. Om ByggKalk
  2. Så fungerar det
  3. Utforska funktionerna
  4. Kontakt
- Webbplatsen har separata undersidor för information, funktioner och kontakt.
- Behåll den etablerade visuella identiteten. Ändra inte mobilens layout när desktop justeras, om det inte uttryckligen efterfrågas.
- Kontaktformuläret är nu en fungerande del av kontaktsidan.

## Viktiga arbetsregler
1. Arbeta med ByggKalk.se och dess repo/Cloudflare Pages-projekt – inte appen.
2. Användaren har uttryckligen valt direkt arbete mot produktion när Preview är färdig. Fråga inte om Preview-godkännande igen i detta normala arbetssätt.
3. Var tydlig med vad som är genomfört och verifierat. Kontrollera Cloudflare/GitHub deploymentstatus innan du säger att publicering är klar.
4. Ändra inte DNS, MX, SPF, DKIM eller DMARC.
5. Ändra inte appens repo, kod, Supabase eller Vercel.
6. Uppdatera STATUS.md och HANDOVER-NEXT-CHAT.md när större beslut eller implementationer ändras.
7. Undvik att skicka användaren runt i Cloudflare-menyer eller be om kontroller som redan gjorts.

## Läsbarhet – textkontrast 2026-12-08
- Användaren påpekade att mindre text upplevdes som tunn och gråvit och svår att läsa.
- Uppdatering gjord direkt på produktionsgrenen `byggkalk-hemsida-v1` i `style.css`.
- Brödtexter, beskrivningar, hjälpinformation, navigering och sidfotsinformation har fått ljusare färger med högre kontrast mot mörk bakgrund.
- Flera små textstorlekar har höjts, både desktop och mobil. Guld används fortsatt för accent/etiketter men texten är tydligare.
- Commit: `a72dcddb6608cfa2a2545d8a1fcd3d8ae2db3996`.
- Cloudflare Pages build startade och var `in_progress` vid senaste kontrollen. Kontrollera att check-run slutförs med `success` innan ändringen beskrivs som publicerad.

## Uppföljning läsbarhet – cachefix 2026-12-08
- Första läsbarhetsändringen syntes inte för användaren. Orsak som identifierats: HTML-sidorna behöll sina tidigare CSS-query-versioner, vilket kunde göra att webbläsaren fortsatte använda cachad CSS.
- Cacheversionen har därför ändrats till `style.css?v=readability-2` på samtliga fem sidor: index, om ByggKalk, så fungerar det, funktioner och kontakt.
- CSS-ändringen från commit `a72dcddb6608cfa2a2545d8a1fcd3d8ae2db3996` höjer kontrast och textstorlekar. Cachebustingen säkerställer att webbläsaren hämtar den uppdaterade filen.
- Senaste HTML-commit: `2a5e76f4ca1bda8f23590efa5b9010ee2d60028f`.
- Cloudflare Pages-build för senaste commit var `in_progress` vid senaste kontroll. Kontrollera slutstatus innan du säger att ändringen är live.

## Läsbarhet – ytterligare kontraststeg 2026-12-08
- Efter användarens återkoppling att texten blivit bättre men fortfarande kunde bli tydligare har ytterligare förstärkning gjorts direkt på produktionsgrenen.
- Brödtexter och beskrivningar har nu nästan vit färg (`#f2f3f3`), font-weight 500, tydligare radavstånd och svag textskugga för separation från mörk bakgrund.
- Textstorlekar för löptext har höjts ytterligare till 16 px desktop och 15 px mobil; mindre korttexter 15 px desktop/14 px mobil.
- Små hjälprader och valtexter har också höjts. Gula etiketter har ljusats upp.
- Cacheversionen ändrad till `style.css?v=readability-3` på samtliga fem HTML-sidor.
- CSS-commit: `5911f3ea0e5db49e7cbdd1fb7b4caaaf9d0f6406`; senaste HTML-commit: `f726c0cc76dc4b51c3ef1ec4cfc648832ee21d27`.
- Vänta in och verifiera Cloudflare Pages-checken för senaste commit innan publicering sägs vara klar.

## Startsida – tydligare information om app-testning 2026-12-08
- Användaren påpekade att den gula informationsrutan kunde tolkas som att webbplatsen är i testläge.
- Texten är ändrad för att uttryckligen säga att det är **ByggKalk-appen** som testas inför lansering.
- Rubrik: ”Vi testar ByggKalk-appen”. Brödtexten förklarar att appens funktioner finslipas inför lanseringen.
- Ändrat i `index.html` på produktionsgrenen `byggkalk-hemsida-v1`.
- Commit: `62c4f28bee2231ca138fefcc1eac84ea29987abe`.
- Cloudflare-publicering för denna commit ska verifieras innan ändringen beskrivs som live.

## Funktionsbild – korrigerad placering av klickytor 2026-12-08
- Användaren visade att den röda hover-/fokusmarkeringen på funktionsbilden låg förskjuten i förhållande till appens funktionskort.
- Orsaken finns i `funktioner.html`: tio absoluta `.feature-hotspot`-knappar låg med ungefärliga koordinater ovanpå en beskuren och uppskalad skärmbild.
- Samtliga tio klickytor har nu fått justerade x-/y-positioner och höjder för att följa respektive kort i den faktiska bilden. Både vänster- och högerkolumnen är justerade.
- Ändringen är samlad med dokumentationen i en gemensam Git-commit för att undvika onödiga separata publiceringar.
- Cloudflare-status ska verifieras för den nya produktionscommitten innan ändringen sägs vara publicerad.

## Bildsekvens på Så fungerar det – cachefelsökning 2026-12-08
- Användaren bekräftar att bildsekvensen fungerade på Preview men inte på ByggKalk.se efter övergången till produktionsgrenen.
- Verifierat att MP4-filen finns i båda grenarna med samma Git-blob SHA och storlek 17 749 085 byte; HTML har samma videospelare och sökväg.
- För att kringgå eventuell gammal cache för videofilen har källadressen fått en versionsparameter `?v=20261208-2` och videon använder `preload="auto"`.
- Ändringen är samlad med dokumentationen i samma commit. Kontrollera Cloudflare Pages-checken innan den anges som publicerad. Om spelaren fortfarande visar 0:00 behöver nästa steg vara att kontrollera HTTP-svar/Range och MIME-typ på produktionsdomänen.

## Bildsekvens på Så fungerar det – överlämning/felsökning 2026-12-08 kl. 14:55
- Användaren bekräftar att bildsekvensen fungerar på mobil men inte på dator. På datorn används Google Chrome. Webbplatsen ska fungera i vanliga moderna webbläsare, inte bara i användarens egen webbläsare.
- Preview-versionen fungerade tidigare; problemet uppstod efter övergången till arbetssättet där ändringar publiceras direkt på ByggKalk.se.
- MP4-filen finns i både byggkalk-hemsida-v1 och byggkalk-aterstallning-varm, med samma Git-blob SHA och storlek 17 749 085 byte.
- Videokällan i sa-fungerar-det.html har fått query-version ?v=20261208-2 och preload="auto". Den ändringen publicerades, men användaren rapporterar att det fortfarande inte fungerar på dator. Den är alltså inte en lösning.
- Exakt codec/container/metadata har ännu INTE verifierats. HEVC/H.265 är endast en hypotes och får inte dokumenteras som fastställd orsak.
- Nästa steg i ny chatt: hämta/inspektera den exakta MP4-filen och kontrollera ffprobe/MediaInfo: video codec, profile, pixel format, resolution, frame rate, audio codec, moov atom/faststart. Kontrollera även HTTP headers och byte-range response på produktionsdomänen.
- Om filen inte är brett kompatibel: skapa en H.264/AVC + AAC MP4 med yuv420p och faststart, testa i Chrome/Edge/Safari/Firefox innan en enda samlad produktionspublicering. Bevara originalfilen tills ersättaren är verifierad.
- Ingen ytterligare ändring eller publicering ska göras innan orsaken har verifierats. Samla kod och dokumentation i en commit för att minimera antalet uppdateringar.


## Statusavstämning – 2026-12-08 kl. 17:48
- STATUS.md och HANDOVER-NEXT-CHAT.md har uppdaterats för att dokumentera var felsökningen faktiskt står.
- Ingen videofil har ännu analyserats med ffprobe/MediaInfo. GitHub-referensen till MP4:an har identifierats, men videons binärdata har inte kunnat hämtas till analysmiljön via den tillgängliga anslutningen.
- Användaren har därför ombetts ladda upp exakt fil `ByggKalk_Fonster_Dorrar_stillbildssekvens_v9.mp4` i chatten.
- Ingen kodändring, videokonvertering eller ny publicering har gjorts i denna felsökningsrunda. Tidigare cacheparameter `?v=20261208-2` är redan dokumenterad ovan och har enligt användaren inte löst desktopproblemet.
- Nästa steg när filen finns tillgänglig: kör ffprobe/MediaInfo och kontrollera codec/profile, pixel format, upplösning, bildfrekvens, ljudcodec och faststart. Därefter kontrollera HTTP Range/MIME på produktionen vid behov.


## Förtydligande – webbplatsens driftstatus 2026-12-08 kl. 17:52
- **ByggKalk.se är i full drift och är den skarpa produktionswebbplatsen.** Den ska inte beskrivas som en webbplats under utveckling, test eller pilot.
- Allt arbete i detta repo gäller den befintliga live-webbplatsen på https://byggkalk.se.
- Ändringar görs direkt mot produktionsgrenen `byggkalk-hemsida-v1`, enligt användarens instruktion. Preview är inte ett separat godkännandesteg.
- Felsökning och förbättringar ska planeras varsamt så att den fungerande webbplatsen inte störs. Verifiera ändringar och produktionsdeploy innan de rapporteras som klara.
- Detta gäller webbplatsen. ByggKalk-appen är ett separat projekt och ska inte blandas ihop med webbplatsen.


## Korrigerad nulägesbild – 2026-12-08 kl. 22:01
Denna avstämning ersätter eventuella äldre formuleringar ovan som ger intryck av att fler webbplatsdelar än videosekvensen återstår.

- Användarens aktuella bekräftelse: **ByggKalk.se fungerar som den ska i övrigt.**
- Startsidan, undersidorna, navigeringen, layouten och kontaktfunktionen/kontaktsidan fungerar. Kontaktsidan är alltså **klar** och ska inte byggas om eller tas bort.
- Kontaktformuläret/e-postflödet ska lämnas orört. Tidigare test har bekräftat att meddelande kommer fram.
- **Den enda kvarvarande öppna punkten är bildsekvensen/videon på sidan ”Så fungerar det”.** Den fungerar på mobil men inte på dator enligt tidigare test.
- Ingen annan funktion eller sida ska behandlas som ett pågående fel eller föreslås ändras utan att användaren först rapporterar ett nytt problem.
- Nästa tekniska arbete är enbart att fastställa varför videon inte spelas på dator. Analysera den exakta MP4-filen och därefter vid behov HTTP Range/MIME på produktionsdomänen. Ingen gissningsbaserad kod- eller videoförändring.
- Håll ändringen avgränsad till webbplatsen och minimera antalet publiceringar. Appen, Supabase och Vercel är fortsatt helt utanför uppdraget.


## Kvällsavstämning – 2026-12-08 kl. 22:24
- Användarens uppdrag inför fortsatt felsökning är preciserat: undersök bildsekvensen för Fönster & Dörrar på sidan ”Så fungerar det”, eftersom den fungerar i Chrome på mobilen men inte på användarens cirka 15 år gamla dator.
- Målet är bred kompatibilitet. MP4 med H.264/AVC (och normalt yuv420p; AAC om ljud används) är ett tänkbart målformat, men formatval ska bekräftas mot faktisk filanalys och test – inte antas vara rotorsaken.
- Användaren har ingen lokal originalfil tillgänglig. Nästa chatt ska därför börja med att inventera GitHub-repot och den angivna grenen: hitta MP4-filen, kontrollera filstorlek och Git-blob, läsa implementationen i `sa-fungerar-det.html` samt relevanta CSS-/JS-regler. Försök därefter hämta videons binärdata på ett sätt som möjliggör ffprobe/MediaInfo.
- Tidigare dokumenterad filstorlek är 17 749 085 byte. Den tidigare cacheparametern `?v=20261208-2` och `preload="auto"` löste inte problemet.
- I denna kvällsavstämning har ingen videokonvertering, kodändring eller publicering genomförts. Codec/container och HTTP Range/MIME är fortfarande inte verifierade. Ingen rotorsak är fastställd.
- När teknisk undersökning är klar ska lösningsförslaget presenteras för användaren innan någon ändring görs.
- Avgränsning: endast repo `mhnsti-coder/Byggkalk-webb`, gren `byggkalk-hemsida-v1`. Ändra ingenting annat på webbplatsen. Rör inte appen, Supabase eller Vercel. Ändra inte produktionen utan användarens godkännande och undvik onödiga publiceringar.


## Sociala länkar i sidfoten – 2026-12-09 kl. 01:05
- Användaren bad att ByggKalks Facebook- och Instagramkonton skulle länkas från webbplatsen och godkände att det genomförs direkt.
- Länkarna har lagts till i den gemensamma sidfoten på samtliga fem HTML-sidor: startsidan, Om ByggKalk, Så fungerar det, Funktioner och Kontakt.
- Facebook: https://www.facebook.com/share/1aPF6zpAv2/?mibextid=wwXIfr
- Instagram: https://www.instagram.com/bygg_kalk?avpt=MWF0bDdobzhwZTQ5NA%3D%3D&utm_source=qr
- Länkarna öppnas i ny flik med `rel="noopener noreferrer"`; tydliga textetiketter och tillgängliga aria-labels används. Sidfotens layout har justerats för både desktop och mobil i `style.css`.
- Ändringen är avgränsad till sidfot och tillhörande CSS. Ingen annan webbplatsfunktion, videofil, app, Supabase eller Vercel har ändrats.
- Publiceringsstatus ska verifieras via Cloudflare Pages efter commit. Videofelsökningen är fortfarande separat och olöst.


## Korrigering av sociala länkar – 2026-12-09
- Användarens skärmbild visade att sociala SVG-ikoner renderades i mycket stor standardstorlek och att sidfotslayouten bröts på mobil.
- Orsaken bedöms vara cache av äldre `style.css`: HTML hade uppdaterats men stylesheetens URL hade oförändrad versionsparameter. CSS-reglerna för de nya ikonerna/layouten nådde därför inte klienten.
- Åtgärd: versionsparametern för `style.css` bumpad till `footer-social-2` på samtliga fem sidor. SVG-ikonerna har även fått explicita bredd-/höjdattribut som extra skydd.
- Kontrollera mobil och desktop efter att Cloudflare Pages byggt och cache hunnit uppdateras. Ingen produktion har manuellt publicerats.


## Personlig demo på startsidan – 2026-12-09
- Användaren godkände att lägga till en tydlig ruta för att boka en personlig demonstration av ByggKalk.
- En CTA-sektion har lagts till på startsidan efter produktintroduktionen och före den längre produktförklaringen. Den följer befintlig svart/röd/guld-profil och är anpassad för desktop och mobil.
- Texten erbjuder att Micke kommer ut till företaget och visar ByggKalk i praktiken; ingen kostnadsfrihet eller annan prisuppgift utlovas.
- Knappen ”BOKA EN DEMO” länkar till det befintliga kontaktformuläret med ärendeparametern `arende=demo`.
- Kontaktformulärets befintliga klientkod förifyller ämnet ”Bokning av personlig demo” och ett redigerbart meddelande. Den befintliga `/api/contact`- och Resend-leveransen har inte ändrats.
- Ändrade filer: `index.html`, `style.css`, `kontakt.html`, `contact-form.js`. CSS- och JS-cacheversioner har uppdaterats för att undvika gammal cache.
- Publicering sker via ordinarie Cloudflare Pages auto-deployment från `byggkalk-hemsida-v1`. Kontrollera att deployment blir lyckad innan ändringen beskrivs som live.
- Ingen annan sida, appen, Supabase, Vercel, DNS eller e-postkonfiguration har ändrats.


### Publiceringsstatus – personlig demo-ruta (2026-12-09)
- Kod- och dokumentationsändringen ligger på produktionsgrenen i commit `884cbf5fa488d69ddee3c7da2fe258e1af68f785`.
- Cloudflare Pages-check/deployment-ID: `a9e9b21b-4a55-4af9-941b-683b219942bc`.
- Senaste kontroll visade att bygget fortfarande pågick (`in_progress`). Ändringen ska därför inte beskrivas som live förrän Cloudflare-checken har avslutats med lyckat resultat.
- Inga manuella ändringar i Cloudflare eller andra delar av webbplatsen har gjorts.


## Kontaktformulär – frivilligt mobilnummer 2026-12-09
- Efter att användaren bekräftat att demoformuläret och mejlleveransen fungerar önskades även mobilnummer.
- Ett nytt fält **MOBILNUMMER (FRIVILLIGT)** har lagts till på kontaktsidan, direkt efter namn/e-post.
- Fältet använder telefonfält/autocomplete för mobilnummer och är inte obligatoriskt.
- Cloudflare Pages-funktionen `functions/api/contact.js` tar emot numret, begränsar längden till 30 tecken och inkluderar det i mejlet. Om inget nummer anges står det ”Ej angivet”.
- Övriga formulärfält, demo-förifyllning, Resend-flöde och e-postinställningar är oförändrade.
- Ändringen är avgränsad till webbplatsen. Appen, Supabase, Vercel och DNS/e-postinställningar är inte berörda.
- Publiceringsstatus ska verifieras via Cloudflare Pages-checken för den nya committen innan ändringen sägs vara live.


## Kontaktformulär – mobilnummer obligatoriskt 2026-12-09
- Användaren har förtydligat att mobilnummer ska vara ett krav eftersom han vill kunna ringa och komma överens om tid för personlig demo.
- Fältetiketten är nu endast **MOBILNUMMER** (ingen text om frivillighet).
- HTML-fältet har attributet `required`, och serverfunktionen kräver också ett ifyllt mobilnummer. Valideringen finns alltså både i formuläret och på serversidan.
- Mobilnumret skickas med i mejlet till Micke. Övriga fält och befintligt Resend-flöde är oförändrade.
- Denna ändring ersätter föregående notering om frivilligt mobilnummer.


## Startsida – demo-rutan flyttad högre upp 2026-12-09
- På användarens uttryckliga godkännande har sektionen för personlig demonstration flyttats från den längre produktinformationsdelen till direkt efter startsidans första presentationssektion.
- Demo-rutan ligger nu före den längre produktinformationen och blir därmed synlig tidigare när besökaren scrollar från startsidans första vy.
- Text, utformning, knapp och länk till det befintliga demoformuläret är oförändrade. Endast placeringen i sidans struktur har ändrats.
- Både STATUS.md och HANDOVER-NEXT-CHAT.md uppdaterades i samma commit som HTML-ändringen.
- Kontrollera Cloudflare Pages-checken för denna commit innan ändringen anges som publicerad/live.
- Arbetet gäller endast webbplatsen. Appen, Supabase, Vercel och DNS/e-postinställningar är inte berörda.


## Korrigering – demo-rutans placering på startsidan 2026-12-09
- Efter användarens skärmbild konstaterades att föregående flytt placerade demo-rutan inuti .home-main, som är en centrerad flexcontainer med begränsad höjd. Det fick demo-rutan att hamna bredvid hero-innehållet och pressa ihop mobilvyn.
- Korrigering: .home-main avslutas nu direkt efter .home-hero. Demo-rutan ligger som ett eget block direkt efter hela hero-sektionen och före .home-product.
- Ingen CSS/layoutregel, text eller CTA-länk har ändrats; endast HTML-strukturen har korrigerats så att hero behåller sin tidigare layout och demo-rutan får full tillgänglig bredd.
- STATUS.md och HANDOVER-NEXT-CHAT.md uppdateras i samma commit.
- Kontrollera Cloudflare Pages-checken innan korrigeringen rapporteras som live.


## Ny navigeringsbox och egen sida: Vad är ByggKalk? (2026-12-09)
- På användarens godkännande har startsidans fyra navigeringsboxar blivit fem.
- En ny box med exakt rubrik **Vad är ByggKalk?** ligger överst och spänner över hela navigeringsrutans bredd. De fyra befintliga boxarna ligger kvar under med samma utseende och länkar; deras numrering har justerats till 02–05.
- Den nya boxen länkar till `/vad-ar-byggkalk.html`, en separat informationssida med samma visuella grund som webbplatsens övriga undersidor.
- Den tidigare förklarande texten och omröstningen har flyttats från startsidan till den nya sidan. Omröstningen använder fortsatt befintlig `poll.js` och `/api/votes`; inga röster, API- eller lagringsfunktioner har ändrats.
- Startsidan har inte längre den långa produktförklaringen/omröstningen under demo-rutan. Den nya sidan laddar omröstningsskriptet, startsidan gör det inte.
- Cacheversionen för startsidans och nya sidans CSS har uppdaterats. Övriga sidor och befintliga navigeringslänkar är oförändrade.
- Både STATUS.md och HANDOVER-NEXT-CHAT.md uppdateras i samma commit.
- Kontrollera Cloudflare Pages-checken innan ändringen anges som live.
- Endast webbplatsens repo/gren berörs. Appen, Supabase, Vercel och DNS/e-postinställningar är inte berörda.


## Justering efter användarens feedback – centrera boxrubrik och behåll omröstningen på startsidan (2026-12-09)
- Användaren förtydligade att rubriken i den fullbredda boxen ”Vad är ByggKalk?” ska vara centrerad.
- Omröstningen ska ligga kvar på startsidan, inte på den nya informationssidan. Den har därför flyttats tillbaka från `vad-ar-byggkalk.html` till startsidan direkt under de fem navigeringsboxarna, så att den syns tidigare och inte göms längre ner på en undersida.
- Omröstningens befintliga markup, val, resultatvisning och `poll.js`/`/api/votes`-funktion återanvänds utan ändring. Skriptet laddas nu på startsidan och inte på informationssidan.
- Nya CSS-regler centrerar rubriken i fullbreddsboxen och ger omröstningen en tydlig egen yta under navigeringen. Undersidans förklarande text och design behålls.
- Både STATUS.md och HANDOVER-NEXT-CHAT.md uppdateras i samma commit.
- Kontrollera Cloudflare Pages-check innan ändringen anges som live.


## Återställning av startsidans ordning – navigeringsboxar direkt under logotypen (2026-12-09)
- Användaren påpekade att de fem navigeringsboxarna hade hamnat för långt ner efter senaste omflyttningen.
- Ordningen är nu återställd till: stor ByggKalk-logotyp → fem navigeringsboxar → omröstning → slogan och introduktion → testinformationen.
- De fem boxarnas innehåll, utseende, bredd, centrering och länkar är oförändrade. Omröstningen ligger kvar på startsidan direkt efter boxarna och använder befintlig röstfunktion.
- Endast ordningen på befintliga block i index.html har ändrats. STATUS.md och HANDOVER-NEXT-CHAT.md uppdateras i samma commit.
- Kontrollera Cloudflare Pages-check innan ändringen anges som live.


## Finjustering av startsidan – slogan ovanför logotypen (2026-12-09)
- Efter användarens feedback har endast sloganen ”Räkna rätt. Beställ rätt.” flyttats från platsen efter omröstningen till precis ovanför den stora ByggKalk-logotypen.
- Önskad ordning: slogan → stor logotyp → fem navigeringsboxar (Vad är ByggKalk? i full bredd först) → omröstning → introduktionstext → testnotis.
- Övrig startsidesstruktur, innehåll, boxdesign/länkar, omröstningsfunktion och CSS har lämnats oförändrade. Ändringen är en ren flytt av ett enda textblock.
- STATUS.md och HANDOVER-NEXT-CHAT.md uppdateras i samma commit.
- Kontrollera Cloudflare Pages-check innan ändringen anges som live.


## Korrigering – hela introduktionstexten flyttad ovanför logotypen (2026-12-09)
- Användaren påpekade att inte bara rubriken utan även den tillhörande texten ska ligga ovanför logotypen.
- Texten ”Beräkna materialåtgång, skapa materiallistor och ta fram tydliga PDF-underlag till bygghandeln.” har flyttats från sin tidigare plats efter omröstningen till direkt under sloganen ”Räkna rätt. Beställ rätt.” och ovanför den stora logotypen.
- Önskad ordning: slogan → beskrivande text → logotyp → fem boxar → omröstning → testinformationen. Inga andra block, CSS-regler, boxar, länkar eller funktioner har ändrats.
- Både STATUS.md och HANDOVER-NEXT-CHAT.md uppdateras i samma commit.
- Kontrollera Cloudflare Pages-check innan ändringen anges som live.


## Finjustering av ingress och post-it-placering (2026-12-09)
- Användarens avsikt bekräftad: både sloganen och beskrivningen ska ligga ovanför logotypen; beskrivningen ska bara få en mer välformad ingressstil. Gula post-it-lappen ska ligga direkt före omröstningsrutan.
- .home-intro har fått bättre läsbar bredd, något större text, mer radavstånd, centrerad text och balanserade marginaler. Texten är fortsatt ovanför logotypen.
- .launch-note har flyttats från efter omröstningen till direkt före .home-poll.
- De fem boxarna, deras länkar, omröstningsfunktion, övriga texter och ordning i övrigt är oförändrade. Inga ändringar på andra sidor.
- STATUS.md och HANDOVER-NEXT-CHAT.md uppdateras i samma commit. Kontrollera Cloudflare Pages-check innan live-besked.


## Samlad designanpassning – startsidan följer nu Om ByggKalk (2026-12-09)
- Genomgång av samtliga publika sidor visade att undersidorna redan i huvudsak delar samma grafiska grund via de gemensamma about-klasserna: mörk bakgrund med diskret guldradial, guldfärgade kicker-etiketter, stora Manrope-rubriker med guldfärgad emfas, ljus brödtext och inramade mörka/guldfärgade ytor.
- Startsidan var avvikaren med ett eget äldre .home-brand-art-system. Den har nu byggts om så att heron återanvänder samma about-hero/about-kicker/about-heading/about-emblem-struktur och typografi som Om ByggKalk.
- Startsidan visar nu sloganen som stor vit/guldfärgad rubrik, den korta beskrivningen under rubriken och den inramade ByggKalk-emblemytan bredvid på desktop/under texten på mobil.
- De fem navigeringsboxarna, fullbreddsboxen ”Vad är ByggKalk?”, deras länkar, omröstningens HTML/JS/API, gula post-it-lappen och demoavsnittet har bevarats. Ordningen på startsidan är: gemensam hero → fem boxar → post-it → omröstning → avslutande notis → demoavsnitt.
- Navigeringsboxarna har fått samma mörka gradient, tunna ramar och röda toppaccent som övriga informationskort. Post-it behåller avsiktligt sin gula färg som separat testnotis.
- Endast index.html och style.css ändrade i webbplatsen. Inga undersidor, formulär, omröstningsfunktioner, API:er, app, Supabase, Vercel, DNS eller e-postinställningar ändrade.
- Båda dokumentationsfilerna uppdateras i samma commit. Kontrollera Cloudflare Pages-check före live-besked.


## Korrigering efter visuell kontroll på mobil (2026-12-09)
- Mobilskärmbilder visade två fel i föregående designändring: startsidans logotypyta hade krympts från den tidigare mobilstorleken 430 × 310 px till max 300 px kvadrat, och hero-emblemet på Vad är ByggKalk? dolde sig helt på mobil.
- Startsidan återställs till den tidigare generösa logotypytan: upp till 660 × 430 px på desktop och 430 × 310 px på mobil. Logotypbildens storlek återställs till 126 px desktop och 94 px mobil.
- Vad är ByggKalk? använder nu samma mobiltypografi som Om ByggKalk och visar hero-emblemet även på mobil i samma responsiva placering. Den tidigare regeln som dolde emblemet tas bort.
- Endast index.html, vad-ar-byggkalk.html och style.css ändras. CSS-cacheversion uppdateras på de två berörda HTML-sidorna. Funktioner, länkar, omröstning, formulär och övriga sidor lämnas orörda.
- Kontrollera Cloudflare Pages-check innan live-besked.


## Återställd huvudlogotyp på startsidan – 2026-12-10
- Användarens korrekta originalbild är `IMG_2663.jpeg`, uppladdad på grenen `byggkalk-aterstallning-varm`.
- Bildens exakta Git-blob har kopierats till produktionsgrenen `byggkalk-hemsida-v1`; ingen annan gren har slagits ihop.
- Startsidan använder nu hela originalbilden i den stora logotypytan i stället för den felaktiga kombinationen av ikon, text och separat slogan.
- Bildens naturliga proportioner bevaras på desktop och mobil. Headerns lilla navigationslogotyp och övriga undersidor ändras inte.
- Cacheversionen för startsidans CSS uppdaterad. Kontrollera Cloudflare Pages-deploy för committen innan ändringen anges som publicerad.


## Mobilfix och originalbild på sidan ”Vad är ByggKalk?” – 2026-12-10
- Användarens skärmbild visade att sidan `vad-ar-byggkalk.html` fortfarande hade den gamla logotypuppbyggnaden (ikon plus separat text). Den är nu ersatt med originalbilden `IMG_2663.jpeg`, samma original som startsidan använder.
- Mobilrubriken var för stor och sidans innehåll kunde skjuta utanför viewporten. Mobilreglerna har nu fått minsta grid-kolumn, `min-width: 0`, begränsad rubrik-/brödtextbredd, mindre rubrikstorlek och säker radbrytning.
- Originalbilden visas med naturliga proportioner och begränsas till sidans innehållsbredd på mobil.
- Endast `vad-ar-byggkalk.html`, gemensam `style.css` och denna dokumentation ändras. Startsida och övriga undersidor får ingen HTML-ändring.
- CSS-cacheversionen på den berörda sidan uppdaterades. Kontrollera Cloudflare Pages-status innan publicering anges som live.


## Produktionsuppdatering – enhetlig design på undersidor, 10 december 2026
- Arbetet är utfört direkt på produktionsgrenen `byggkalk-hemsida-v1` i stället för testgrenen.
- Uppdaterade produktionsfiler: `om-byggkalk.html`, `sa-fungerar-det.html`, `funktioner.html`, `kontakt.html` och `style.css`.
- Undersidorna har nu en gemensam grunddesign: mörk bakgrund med diskret guldfält, gemensam Manrope-rubrikskala, tydligare ljus brödtext, samordnade marginaler och responsiva mobilregler.
- Original-logotypen `/IMG_2663.jpeg` används i stället för att bygga upp logotypen av appikonen och text. Den befintliga sidan `vad-ar-byggkalk.html` har redan original-logotypen och lämnades orörd.
- Startsidan, omröstningen, formulärfunktioner, video och funktionsinnehåll har inte avsiktligt ändrats. Appen och Supabase har inte rörts.
- Produktionsgrenen har uppdaterats; Cloudflare Pages publiceringsstatus och den live-renderade sidan behöver fortfarande verifieras. Inga ändringar har gjorts i testgrenen som del av denna produktionsuppdatering.
- Produktionscommits: Om ByggKalk `619de37cd5803a5f57459d7d51770ea9fc3cfcef`; Så fungerar det `6a2399289fd095c070fdb63a6c99565684391cad`; Funktioner `6aeba90e4fb8bbff075663344ce5c2d67ae912e6`; Kontakt `a55395c45222ee899023a09ccddbb367f108148d`; CSS `11abbfc0380ee96cdc9a885594fb48677f2bc948`.

- Förtydligande: även `vad-ar-byggkalk.html` ingår i den gemensamma undersidedesignen. Dess befintliga original-logotyp behölls; de gemensamma hero-/mobilreglerna omfattar nu även denna sida. CSS-cacheversionen synkroniserades. Commit: `c8e27926f3af13d23c37b1d7063e47dfb0d769da`.


## Avstämning – logotypstorlek på tre undersidor 2026-12-10
- Omfattning: endast **Om ByggKalk**, **Så fungerar det** och **Kontakt**. Startsidan ska lämnas orörd.
- Användarens mobilbilder visade att logotypbilden var för liten på Om ByggKalk och för stor på de två andra sidorna.
- Produktions-CSS korrigerad: Om ByggKalk får större logotypyta (max 760 px desktop / 660 px mobil). Så fungerar det och Kontakt får mindre, centrerad logotyp (max 380 px desktop / 300 px mobil).
- Cacheversionen ändrad på de tre HTML-sidorna till `subpage-logo-sizing-20261210-2`.
- Uppdaterade kodfiler: `style.css`, `om-byggkalk.html`, `sa-fungerar-det.html`, `kontakt.html`.
- Produktionscommits: CSS `b2c5077b449f84707583f35ba62a7bb21d7c5f80`; Om ByggKalk `ab72e3ec845f45197123c0a62d713e6776864451`; Så fungerar det `95e7aa0e5592d8fa1a65aa4d41962b3f297ed795`; Kontakt `0c56e327dc10d0ff8bdb5ebf6a8798bfef84a3d7`.
- Överlämningsfilen och STATUS-filen dokumenterar denna korrigering i denna dokumentationsuppdatering. Cloudflare Pages-deploy och livevisning är ännu inte verifierade.
- Nästa kontroll: Cloudflare-check för produktions-HEAD, sedan mobilkontroll av endast de tre nämnda undersidorna. Startsidan ska inte ändras.


## Avstämning – tvåfärgad rubrik på ”Vad är ByggKalk?” – 2026-12-10
- Användarens önskemål: rubriken på undersidan `vad-ar-byggkalk.html` ska ha samma tvåfärgade utseende som referensbilden – vit inledning och guldfärgad avslutning.
- Genomfört genom att omsluta endast texten `färdigt beställningsunderlag.` med `<em>` i sidans befintliga H1.
- Befintlig CSS-regel `.about-heading h1 em` används; ingen CSS ändrades.
- Endast `vad-ar-byggkalk.html` ändrades. Inga andra filer eller sidor berördes.
- Commit: `05b136eb3835ef33dc7a7c828e816741b4e4dab4`.
- Cloudflare-publicering och livekontroll är inte verifierade ännu. Fortsatt arbete: kontrollera enbart publiceringsstatus och rubrikens utseende. Ändra ingenting annat.

## Aktuell status – 2026-12-10, efter användarens bekräftelse
- Senaste webbplatsändring: rubriken på `vad-ar-byggkalk.html` har vit inledning och guldfärgad avslutning.
- Kodändringen omfattar endast en `<em>`-markering runt texten `färdigt beställningsunderlag.` i sidans befintliga H1. Befintlig CSS-regel används; ingen CSS ändrades.
- Kodcommit: `05b136eb3835ef33dc7a7c828e816741b4e4dab4`.
- Användaren har bekräftat att det är den avsedda rubriken/visningen. Ändringen betraktas som godkänd utifrån användarens visuella bekräftelse.
- Ingen separat ny kontroll av Cloudflare Pages-check/deployment har utförts i denna avstämning. Skilj på användarens bekräftelse av visningen och teknisk verifiering av deploymentstatus.
- Inga webbplatsfiler, CSS, bilder eller funktioner har ändrats efter rubrikändringen. Denna uppdatering gäller endast dokumentationen.
- Aktuellt beslut: inget mer arbete behövs just nu. Invänta nästa uttryckliga instruktion och gör inga oombedda ändringar eller kontroller.
- Projektavgränsningen är oförändrad: endast webbplatsens repo `mhnsti-coder/Byggkalk-webb`, produktionsgren `byggkalk-hemsida-v1`. Appen, Supabase, Vercel, DNS och e-postinställningar ska inte beröras.
