# HANDOVER – ByggKalk webb

Senast uppdaterad: 2026-12-10

## Läsordning
Läs först `STATUS.md`, därefter denna fil.

## Det här projektet
Vi arbetar med den publicerade webbplatsen **https://byggkalk.se**.
- GitHub: `mhnsti-coder/Byggkalk-webb`
- Produktionsgren: `byggkalk-hemsida-v1`
- Cloudflare Pages-projekt: `byggkalk-webb`

**VIKTIGT: appen är helt utanför uppdraget.** Rör inte appens repository, kod, Supabase eller Vercel. Allt arbete här gäller webbplatsen.

## Användarens fastslagna arbetssätt
Användaren har uttryckligen förtydligat:
- Vi använder ByggKalk.se – det är den riktiga webbplatsen där arbetet ska synas.
- Preview är färdig och slut. Från och med nu arbetar vi direkt mot ByggKalk.se när användaren ber om ändringar.
- Skapa inte onödiga Preview-rundor och be inte användaren testa mellanversioner när hen redan sagt att vi ska köra direkt mot produktionen.
- Användaren vill inte skickas runt i Cloudflare-menyer eller behöva upprepa sådant som redan kontrollerats.
- Dokumentera alltid större ändringar i både STATUS.md och denna handover.

## Senast genomförda arbete – desktop-layout 2026-12-08
Användaren tyckte startsidan såg kompakt ut på datorskärm. Vi gjorde en desktopanpassning, med mobilens befintliga regler bevarade.
- Ändrade `style.css`: större header/nav, hero/logotyp, rubrik, lanseringsruta, navigeringskort och produktsektion på desktop. Lade till separata regler för desktop, mellanbred skärm och extra bred skärm.
- Ändrade `index.html`: CSS-cacheversion till `style.css?v=desktop-layout-1`.
- Arbetsgren: `desktop-layout-2026-12-08`.
- PR #3: https://github.com/mhnsti-coder/Byggkalk-webb/pull/3
- PR #3 slogs ihop till `byggkalk-hemsida-v1` efter användarens instruktion att köra direkt mot ByggKalk.se.
- Produktionscommit: `a34bf4e660b96c509beafe04385b8edd21bde3d6`.
- Cloudflare Pages rapporterade **Deployed successfully** för denna commit. Check-run slutförd med conclusion `success` den 8 december 2026 kl. 13:54 UTC.
- Deployment-ID: `65a8a6e8-0748-46b1-8944-72a97be00a2e`.
- Nästa praktiska kontroll är att användaren uppdaterar ByggKalk.se med Ctrl+F5 och visar hur desktop-layouten ser ut efter den bekräftade produktionsdeployen. Hänvisa INTE till Preview.

## Kontaktformuläret – publicerat och testat
- Formuläret ligger på ByggKalk.se.
- Användaren har testat att skicka ett meddelande och bekräftat att ett mejl kom fram.
- Formulärsändning och e-postleverans är därmed bekräftade i användarens test.
- Befintlig Resend-konfiguration och `/api/contact` används.
- Användaren har sagt att Resend redan var upplagt och kontrollerat många gånger. Be inte användaren kontrollera eller konfigurera Resend igen.

## Övrigt om webbplatsen
- Visuell identitet: mörk/svart bas med rött och metalliskt guld.
- Startsida med budskapet ”Räkna rätt. Beställ rätt.” och fyra boxar: Om ByggKalk, Så fungerar det, Utforska funktionerna och Kontakt.
- Behåll befintlig designriktning och mobilens fungerande layout.
- Kontaktformuläret ska finnas kvar och fungera.

## Säkerhets- och arbetsregler
- Ändra bara webbplatsens repo och dess Cloudflare Pages-deployment.
- Ändra inte appen, dess repo, Supabase eller Vercel.
- Rör inte DNS, MX, SPF, DKIM eller DMARC.
- Vid publicering: kontrollera produktionsgrenens commit och Cloudflare-checken. Påstå inte att något är live innan checken är klar och lyckad.
- Utgå från användarens beslut att köra direkt mot ByggKalk.se; lägg inte in Preview som extra krav.
- Håll svaren konkreta, arbeta klart och undvik att be användaren göra onödiga kontroller.

## Senaste ändring – textläsbarhet 2026-12-08
Användaren upplevde att mindre text var tunn och gråvit och svår att läsa. Vi har därför gjort en global läsbarhetsjustering direkt på produktionsgrenen:
- Ljusare textfärger/högre kontrast för brödtext, beskrivningar, navigering, sidfot och hjälpinformation.
- Större textstorlekar för små texter på desktop och mobil.
- Guldtonen behålls för accenter, men mindre löptext ska vara tydligt ljusgrå/vit.
- Ändringen ligger i `style.css`, commit `a72dcddb6608cfa2a2545d8a1fcd3d8ae2db3996`.
- Cloudflare Pages-build var fortfarande `in_progress` vid senaste kontrollen. Kontrollera produktionsdeployens check-run innan du säger att ändringen är live.
- Fortsätt arbeta direkt mot ByggKalk.se enligt användarens uttryckliga instruktion. Appen ska inte röras.

## Läsbarhet – uppföljning och cachefix 2026-12-08
Första färg-/storleksjusteringen syntes inte för användaren. Vi hittade att HTML-sidorna fortfarande refererade till äldre CSS-cacheversioner. Därför uppdaterades cacheparametern till `/style.css?v=readability-2` på alla fem sidor: `index.html`, `om-byggkalk.html`, `sa-fungerar-det.html`, `funktioner.html` och `kontakt.html`. Detta tvingar webbläsaren att hämta den nya CSS-filen. CSS innehåller tydligare kontrast och större text. Senaste HTML-commit `2a5e76f4ca1bda8f23590efa5b9010ee2d60028f`; kontrollera Cloudflare-checken för senaste commit innan publicering sägs vara klar. Arbeta fortsatt direkt mot ByggKalk.se; appen ska inte röras.

## Ytterligare läsbarhetsförbättring 2026-12-08
Användaren tyckte föregående förbättring hjälpte men ville ha ännu tydligare text. Därför höjdes brödtext till nästan vit (`#f2f3f3`), font-weight 500 och större radavstånd. Löptext är nu 16 px desktop / 15 px mobil, kortbeskrivningar 15 px desktop / 14 px mobil. Små hjälprader och etiketter har också förstärkts. Cacheversionen är `readability-3` på samtliga fem sidor. CSS-commit `5911f3ea0e5db49e7cbdd1fb7b4caaaf9d0f6406`, senaste HTML-commit `f726c0cc76dc4b51c3ef1ec4cfc648832ee21d27`. Kontrollera Cloudflare-checken för senaste commit. Arbeta fortsatt direkt mot ByggKalk.se, appen ska inte röras.

## Startsida – appen testas inför lansering 2026-12-08
Informationsrutan på startsidan är förtydligad. Den ska inte ge intrycket att webbplatsen är i testläge; det är ByggKalk-appen som testas. Rubriken är ”Vi testar ByggKalk-appen” och brödtexten säger att appen testas och finslipas inför lansering. Ändringen gjordes i `index.html` på `byggkalk-hemsida-v1`, commit `62c4f28bee2231ca138fefcc1eac84ea29987abe`. Kontrollera Cloudflare-checken för senaste produktionscommit innan publiceringen sägs vara klar. Appens kod/repo får inte röras.

## Funktionsbild – justerade klickytor 2026-12-08
På sidan `funktioner.html` var de tio absoluta klickytorna ovanpå appens skärmbild felplacerade. De hade ungefärliga procentpositioner som inte följde de faktiska kortens position och höjd i den beskurna bilden. Samtliga tio hotspots har därför justerats i både vänster- och högerkolumnen. Ändringen görs i samma samlade commit som dokumentationsuppdateringen för att minimera antal publiceringar. Kontrollera Cloudflare Pages-checken för den nya produktionscommitten innan publiceringsstatus anges. Ändra endast webbplatsen; appens repo/kod ska inte röras.

## Bildsekvens på Så fungerar det – cachefelsökning 2026-12-08
- Användaren bekräftar att bildsekvensen fungerade på Preview men inte på ByggKalk.se efter övergången till produktionsgrenen.
- Verifierat att MP4-filen finns i båda grenarna med samma Git-blob SHA och storlek 17 749 085 byte; HTML har samma videospelare och sökväg.
- För att kringgå eventuell gammal cache för videofilen har källadressen fått en versionsparameter `?v=20261208-2` och videon använder `preload="auto"`.
- Ändringen är samlad med dokumentationen i samma commit. Kontrollera Cloudflare Pages-checken innan den anges som publicerad. Om spelaren fortfarande visar 0:00 behöver nästa steg vara att kontrollera HTTP-svar/Range och MIME-typ på produktionsdomänen.

## Aktuell felsökning – bildsekvensen fungerar på mobil men inte dator (2026-12-08)
**Detta är den viktigaste öppna punkten inför nästa chatt.**

- Användaren har nu bekräftat att bildsekvensen fungerar på mobil men inte på dator. Datorns webbläsare är Chrome.
- Kravet är att bildsekvensen ska fungera för besökare oavsett vanlig modern webbläsare, inte bara på användarens mobil eller Chrome.
- Användaren säger att bildsekvensen fungerade tidigare i Preview. Efter övergången till direkt arbete mot ByggKalk.se visas videon inte på dator.
- Samma MP4 finns i båda Git-grenarna (byggkalk-hemsida-v1 och byggkalk-aterstallning-varm), med samma Git-blob SHA och storlek 17 749 085 byte. HTML-referensen till videon är också i stort sett densamma.
- En tidigare felsökningsändring lade till ?v=20261208-2 på videokällan och ändrade till preload=auto. Detta är publicerat men användaren rapporterar att det inte löste problemet.
- Videons codec har inte verifierats. HEVC/H.265 har nämnts som en möjlig orsak men är bara en hypotes. Börja inte konvertera eller byta videofil innan metadata har lästs.

### Nästa steg
1. Hämta exakt MP4 från produktionsgrenen/repo och kör ffprobe eller MediaInfo.
2. Kontrollera codec/profile, pixel format, resolution, frame rate, audio codec och om MP4 har moov atom i slutet eller faststart.
3. Kontrollera HTTP-svar på produktionsdomänen: statuskod, Content-Type: video/mp4, Accept-Ranges: bytes, Content-Range vid Range-begäran, samt eventuell Cloudflare-cache/status.
4. Om codec är problemet, skapa en webbläsarvänlig MP4: H.264/AVC (bred kompatibilitet), yuv420p, AAC-ljud om ljud behövs, +faststart. Behåll originalfilen tills ersättaren är verifierad.
5. Testa resultatet i Chrome, Edge, Safari och Firefox innan EN samlad publicering direkt mot ByggKalk.se.
6. Uppdatera STATUS.md och denna fil i samma commit som eventuell slutlig kod-/videofix. Undvik flera småpubliceringar.

### Viktiga arbetsregler gäller fortfarande
- Arbeta direkt mot ByggKalk.se och produktionsgrenen byggkalk-hemsida-v1; använd inte Preview som nytt godkännandesteg.
- Appens repo, kod, Supabase och Vercel ska lämnas helt ifred.
- Ingen ytterligare gissningsbaserad publicering. Verifiera rotorsaken först.
- Håll användaren uppdaterad med konkreta resultat, inte med upprepade frågor eller Cloudflare-menysteg.


## Avstämning vid överlämning – 2026-12-08 kl. 17:48
- Båda överlämningsfilerna har nu uppdaterats på `byggkalk-hemsida-v1`.
- Vi har ännu inte kunnat köra ffprobe/MediaInfo: MP4-filens binärdata kunde inte hämtas genom GitHub-anslutningen till analysmiljön.
- Användaren har ombetts bifoga `ByggKalk_Fonster_Dorrar_stillbildssekvens_v9.mp4` i chatten så att vi kan analysera den exakta filen.
- Inga kodändringar eller publiceringar har gjorts i den här felsökningsrundan. Ingen orsak är fastställd; H.265/HEVC är fortsatt endast en hypotes.
- När filen laddats upp: analysera codec/profile, pixel format, resolution, frame rate, audio codec och MP4 faststart. Kontrollera därefter HTTP headers/Range från produktionen om filformatet inte förklarar felet.
- Fortsätt enligt arbetsreglerna ovan: endast webbplatsen, direkt mot produktionsgrenen när en verifierad samlad ändring är redo, och minimera antalet publiceringar.


## Viktigt för nästa chatt – driftstatus för ByggKalk.se (2026-12-08 kl. 17:52)
**ByggKalk.se är i full drift.** Det är den skarpa, live produktionswebbplatsen – inte en testwebbplats, inte en webbplats under utveckling och inte en pilot.

- Arbetet i detta repo avser den befintliga live-webbplatsen på https://byggkalk.se.
- Arbeta direkt mot produktionsgrenen `byggkalk-hemsida-v1` enligt användarens uttryckliga arbetssätt. Preview ska inte införas som ett separat godkännandesteg.
- Var extra noggrann med att inte störa befintlig drift. Felsök grundorsaken före ändringar, samla relaterade ändringar och verifiera produktionsdeploy innan något sägs vara publicerat.
- ByggKalk-appen är ett separat projekt. Blanda inte ihop appens test/lanseringsstatus med webbplatsens driftstatus.


## Korrigerad nulägesbild – 2026-12-08 kl. 22:01
**Viktigt: användarens senaste bekräftelse är att hela ByggKalk.se fungerar som den ska, med ett enda undantag: videosekvensen på ”Så fungerar det”.**

- Kontaktsidan fungerar och är färdig. Kontaktformuläret/e-postflödet ska behållas; tidigare test har bekräftat att mejl kommer fram. Ta inte bort eller bygg om kontaktsidan.
- Startsida, övriga undersidor, navigering, layout och övriga funktioner betraktas som fungerande och klara.
- Den enda återstående uppgiften är att felsöka videosekvensen för Fönster & Dörrar. Den fungerar på mobil men inte på dator enligt tidigare test.
- Behandla inte andra delar av webbplatsen som öppna fel. Gör inga andra ändringar om inte användaren rapporterar ett nytt problem.
- Nästa steg: analysera exakt fil `ByggKalk_Fonster_Dorrar_stillbildssekvens_v9.mp4` med ffprobe/MediaInfo (codec/profile, pixel format, upplösning, bildfrekvens, ljudcodec och faststart). Kontrollera därefter HTTP Range och MIME-typ på ByggKalk.se vid behov.
- Ingen gissningsbaserad videokonvertering eller kodändring. Fastställ först orsaken, föreslå sedan en lösning och samla eventuell korrigering i så få publiceringar som möjligt.
- Arbeta enbart i webbplatsens repo och grenen `byggkalk-hemsida-v1`. Rör inte appen, Supabase, Vercel, DNS eller e-postinställningar.
- ByggKalk.se är skarp och i full drift. Ingen Preview-runda ska införas som separat godkännandesteg.


## Kvällsöverlämning – 2026-12-08 kl. 22:24

### Uppdrag
Felsök endast bildsekvensen för Fönster & Dörrar på sidan ”Så fungerar det”. Den fungerar på mobilen i Chrome men inte på användarens cirka 15 år gamla dator. Målet är så bred webbläsar- och dator­kompatibilitet som möjligt.

### Vad som är känt
- Filnamn: `ByggKalk_Fonster_Dorrar_stillbildssekvens_v9.mp4`.
- Tidigare verifierad Git-blobstorlek: 17 749 085 byte.
- Videon refereras i `sa-fungerar-det.html`.
- Tidigare cacheparameter `?v=20261208-2` och `preload="auto"` har inte löst problemet.
- Ingen codec eller annan mediadata är verifierad. HEVC/H.265 är endast en tidigare hypotes.
- Användaren har inte originalfilen lokalt, så börja med GitHub-inventering och hämta filen därifrån om möjligt.

### Starta nästa arbetspass så här
1. Kontrollera att du arbetar i repo `mhnsti-coder/Byggkalk-webb`, gren `byggkalk-hemsida-v1`.
2. Hitta videofilen i repot och kontrollera aktuell sökväg, blob-SHA och storlek. Läs samtidigt den exakta videomarkupen i `sa-fungerar-det.html` samt eventuell CSS/JS som påverkar uppspelningen.
3. Hämta videons binärdata från GitHub på ett sätt som går att analysera lokalt. Kör ffprobe/MediaInfo och kontrollera container, video codec/profile, pixel format, upplösning, bildfrekvens, ljudcodec och MP4 faststart/moov atom.
4. Kontrollera därefter vid behov HTTP-svar från ByggKalk.se: statuskod, `Content-Type`, `Accept-Ranges`, `Content-Range` vid byte-range-begäran och cachebeteende.
5. Väg resultatet mot användarens äldre dator. H.264/AVC i MP4 med `yuv420p` är ett sannolikt kompatibilitetsmål, AAC endast om ljud behövs, samt `+faststart`; men rekommendera inte konvertering förrän faktisk analys pekar på att det behövs.
6. Presentera teknisk slutsats och föreslagen lösning för användaren innan någon fil eller kod ändras. Behåll originalfilen om en konverterad ersättare senare godkänns.

### Viktiga begränsningar
- Användaren har uttryckligen bett om teknisk undersökning och förslag först. Gör inga ändringar innan användaren godkänt lösningen.
- Ändra ingenting annat på webbplatsen.
- Arbeta endast i `byggkalk-hemsida-v1`.
- Rör inte appen, Supabase eller Vercel.
- Ändra inte produktionen utan uttryckligt godkännande. Undvik onödiga publiceringar.
- ByggKalk.se är i full drift. Allt på webbplatsen fungerar i övrigt; videosekvensen är det enda kvarvarande felet.
- Kontaktsidan och kontaktformuläret är klara och ska lämnas orörda.

Ingen videokonvertering, kodändring eller publicering har gjorts i kvällens avstämning. Codec och rotorsak återstår att fastställa.


## Sociala länkar i sidfoten – 2026-12-09 kl. 01:05
- Användaren bad om att lägga in ByggKalks Facebook och Instagram på webbplatsen och godkände genomförande direkt.
- Länkarna har lagts in i den gemensamma sidfoten på samtliga fem sidor: `index.html`, `om-byggkalk.html`, `sa-fungerar-det.html`, `funktioner.html` och `kontakt.html`.
- Facebook: https://www.facebook.com/share/1aPF6zpAv2/?mibextid=wwXIfr
- Instagram: https://www.instagram.com/bygg_kalk?avpt=MWF0bDdobzhwZTQ5NA%3D%3D&utm_source=qr
- Nya länkar öppnas i ny flik och har tillgängliga namn. `style.css` innehåller layout/stil för sociala länkar samt mobilanpassning.
- Ändringen är avgränsad till sidfoten och dess CSS. Videon har inte ändrats; dess codec och kompatibilitet ska fortfarande undersökas enligt tidigare överlämning. Appen, Supabase och Vercel är utanför uppdraget.
- Kontrollera Cloudflare Pages-status efter commit innan du säger att ändringen är live.


## Korrigering av sociala länkar – 2026-12-09
- Användarens skärmbild visade enorma svarta SVG-ikoner och trasig mobil-footer.
- Trolig orsak: HTML-uppdateringen levererades medan klienten fortfarande använde cachad `style.css` eftersom stylesheetens versionsparameter inte hade ändrats.
- Korrigering gjord: uppdatera `/style.css?v=footer-social-2` på samtliga fem HTML-sidor och sätt explicita `width="18" height="18"` på sociala SVG-ikoner.
- Efter Cloudflare Pages deployment: kontrollera sidfoten på mobil och desktop. Om cache fortfarande visar gammalt, prova privat flik/omladdning. Ingen annan webbplatsfunktion har ändrats.


## Senaste ändring – personlig demo på startsidan (2026-12-09)
Användaren bad att besökare enkelt ska kunna boka en personlig demonstration av ByggKalk.
- Startsidan har fått en ny sektion ”Vill du se vad ByggKalk kan göra för ditt företag?” med erbjudande om att Micke kommer ut till företaget och visar verktygen i praktiken.
- Knappen ”BOKA EN DEMO” leder till det befintliga kontaktformuläret med `?arende=demo` och ankare till formuläret.
- På kontaktsidan förifylls ämnet ”Bokning av personlig demo” och ett förslag på meddelande. Besökaren kan redigera uppgifterna innan inskick.
- Befintlig formulärhantering, `/api/contact` och Resend-flöde har lämnats orörda.
- Berörda filer: `index.html`, `style.css`, `kontakt.html`, `contact-form.js`. Cacheversioner är uppdaterade.
- Kontrollera Cloudflare Pages deployment för produktionsgrenen innan ändringen rapporteras som live.
- Arbetet är avgränsat till ByggKalk-webbplatsen. Appen, Supabase och Vercel är inte berörda.


### Aktuell publiceringsstatus för demo-rutan
- Produktionsgrenens commit: `884cbf5fa488d69ddee3c7da2fe258e1af68f785`.
- Cloudflare Pages deployment/check: `a9e9b21b-4a55-4af9-941b-683b219942bc`.
- Senaste avstämning: bygget var fortfarande `in_progress`. Kontrollera check-run för committen innan ändringen anges som publicerad/live.
- Själva kodändringen och denna dokumentation finns redan i produktionsgrenen. Ingen extra ändring av Cloudflare-inställningar har gjorts.


## Senaste ändring – mobilnummer i kontaktformuläret (2026-12-09)
- Användaren bekräftade att bokningslänken för personlig demo och det befintliga mejlflödet fungerar.
- På önskemål har kontaktsidan fått fältet **MOBILNUMMER (FRIVILLIGT)** efter namn/e-post.
- Backend i `functions/api/contact.js` läser `phone`, begränsar fältet till 30 tecken och lägger till ”Mobilnummer: …” i mejlet. Saknas nummer anges ”Ej angivet”.
- Fältet är frivilligt. Övrig formulärlogik, demo-förifyllning, Resend och befintliga inställningar är lämnade orörda.
- Endast webbplatsens repo/produktionsgren berörs. Appen, Supabase, Vercel och DNS/e-postinställningar får inte ändras.
- Kontrollera Cloudflare Pages-checken för committen innan ändringen rapporteras som live.


## Kontaktformulär – mobilnummer obligatoriskt 2026-12-09
- Användaren har förtydligat att mobilnummer ska vara ett krav eftersom han vill kunna ringa och komma överens om tid för personlig demo.
- Fältetiketten är nu endast **MOBILNUMMER** (ingen text om frivillighet).
- HTML-fältet har attributet `required`, och serverfunktionen kräver också ett ifyllt mobilnummer. Valideringen finns alltså både i formuläret och på serversidan.
- Mobilnumret skickas med i mejlet till Micke. Övriga fält och befintligt Resend-flöde är oförändrade.
- Denna ändring ersätter föregående notering om frivilligt mobilnummer.


## Senaste ändring – demo-rutan flyttad upp på startsidan (2026-12-09)
- Användaren godkände att demo-rutan skulle bli lättare att upptäcka.
- Hela `.demo-cta`-sektionen har flyttats från insidan av `.home-product` till direkt efter den första startsidessektionen (`.home-hero`), före den längre produktinformationen.
- Innehåll, designklasser, knapptext och länk `/kontakt.html?arende=demo#contact-form` är oförändrade. Detta är en ren positionsändring.
- STATUS.md och HANDOVER-NEXT-CHAT.md uppdaterades i samma commit som index.html. Fortsätt rutinen: uppdatera båda filerna efter varje genomförd ändring, i samma commit när det är möjligt.
- Kontrollera Cloudflare Pages-check för den nya committen innan ändringen sägs vara live.
- Endast webbplatsens repo/gren `byggkalk-hemsida-v1` berörs. Rör inte appen, Supabase, Vercel eller DNS/e-postinställningar.


## Korrigering – demo-rutan låg i fel layoutcontainer (2026-12-09)
- Användarens mobilskärmbild visade att demo-rutan hamnade i en högerspalt bredvid hero-innehållet. Rotorsak: den hade flyttats inuti .home-main, som använder flexlayout och centrerar sitt innehåll.
- Korrigerad struktur: stäng </main> omedelbart efter .home-hero; placera .demo-cta som ett fristående fullbreddsblock efter main och före .home-product.
- Hero-layout, befintlig CSS, demo-text och bokningslänk är oförändrade. Ändringen enbart korrigerar DOM-strukturen.
- Uppdatera alltid både STATUS.md och HANDOVER-NEXT-CHAT.md i samma commit efter varje ändring.
- Kontrollera Cloudflare Pages-check för committen innan användaren ombeds verifiera live-sidan.


## Senaste ändring – femte navigeringsboxen ”Vad är ByggKalk?” (2026-12-09)
- Användaren godkände att startsidan ska ha fem navigeringsboxar: en ny fullbreddsbox överst med exakt rubrik **Vad är ByggKalk?**, därefter de fyra befintliga boxarna i sin ordning.
- De befintliga fyra boxarna behåller sina destinationer och design; deras visade numrering är nu 02–05. Den nya boxen länkar till `/vad-ar-byggkalk.html`.
- Ny sida skapad från webbplatsens befintliga undersidesstruktur/design. Den innehåller ByggKalk-förklaringen, logotyp/emblem och omröstningen ”Skulle ByggKalk vara intressant för dig?”.
- Förklaring och omröstning har tagits bort från startsidans nedre produktsektion, så att startsidan inte duplicerar innehållet. Omröstningens befintliga `poll.js` och `/api/votes` återanvänds oförändrade och laddas nu endast på den nya sidan.
- CSS-tillägg gör att första boxen spänner över hela navigeringsrutans bredd både desktop och mobil. Ny sida följer befintlig undersidesdesign.
- Filer ändrade: `index.html`, `vad-ar-byggkalk.html` (ny), `style.css`, `STATUS.md`, `HANDOVER-NEXT-CHAT.md`.
- Kontrollera Cloudflare Pages-check för den nya committen innan användaren ombeds verifiera live-sidan.
- Endast ByggKalk-webb på grenen `byggkalk-hemsida-v1` berörs. App, Supabase, Vercel och DNS/e-postinställningar ska lämnas orörda.


## Senaste korrigering – omröstning tillbaka på startsidan (2026-12-09)
- Användaren korrigerade upplägget: rubriken i den fullbredda navigeringsboxen ”Vad är ByggKalk?” ska centreras och omröstningen ska vara kvar på första sidan, inte flyttas till informationssidan.
- Omröstningen har flyttats från `vad-ar-byggkalk.html` till startsidan direkt efter de fem navigeringsboxarna. Därmed ligger den tidigare i besökarens flöde och är inte gömd på en undersida.
- Omröstningsmarkup och livefunktion är oförändrade; samma `poll.js` och `/api/votes` används. poll.js laddas på startsidan, tas bort från informationssidan.
- Den nya informationssidan behåller sin förklarande text men ingen omröstning.
- CSS justerar boxrubrikens centrering och omröstningens presentation på startsidan.
- Uppdatera båda dokumentationsfilerna i samma commit efter varje ändring. Kontrollera Cloudflare-check före live-besked.


## Senaste korrigering – fem boxar direkt under logotypen (2026-12-09)
- Användaren påpekade att de fem navigeringsboxarna hamnat längre ner än ursprungligen. De ska ligga direkt under den stora logotypbilden.
- index.html har återställts till ordningen: .home-brand-art → .home-choices (alla fem boxar) → .home-poll → .home-slogan/.home-intro → .launch-note → övrigt.
- Boxarnas utseende, centrerade rubrik i fullbreddsboxen, länkar och omröstningsfunktion är oförändrade. Omröstningen ligger fortsatt på startsidan direkt under boxarna.
- Endast blockens placering ändrad. STATUS.md och HANDOVER-NEXT-CHAT.md uppdateras i samma commit.
- Verifiera Cloudflare-check före live-besked. Rör inte app, Supabase, Vercel eller DNS/e-postinställningar.


## Senaste finjustering – slogan ovanför logotypen (2026-12-09)
- Användaren vill minimera ommöblering: enda ytterligare ändringen är att texten ”Räkna rätt. Beställ rätt.” flyttas ovanför stora logotypbilden.
- Ordningen i startsidans hero ska vara slogan → .home-brand-art → .home-choices (5 boxar, första fullbredd) → .home-poll → .home-intro → .launch-note → avslutande notis.
- Boxarnas placering direkt under logotypen, poll på startsidan och allt annat innehåll/styling ska behållas. Ingen CSS ändras.
- STATUS.md och HANDOVER-NEXT-CHAT.md uppdateras i samma commit.
- Kontrollera Cloudflare-check före live-besked. Rör inte app, Supabase, Vercel eller DNS/e-postinställningar.


## Senaste korrigering – slogan OCH beskrivning ovanför logotypen (2026-12-09)
- Användaren förtydligade att både rubriken ”Räkna rätt. Beställ rätt.” och dess tillhörande beskrivning ska ligga ovanför stora ByggKalk-logotypen.
- Beskrivningen ”Beräkna materialåtgång, skapa materiallistor och ta fram tydliga PDF-underlag till bygghandeln.” har flyttats från platsen efter omröstningen till direkt under sloganen och före .home-brand-art.
- Ordning: .home-slogan → .home-intro → .home-brand-art → .home-choices (5 boxar) → .home-poll → .launch-note och övrigt befintligt innehåll.
- Inga andra block, CSS, boxar, länkar eller funktioner ändrade. Uppdatera båda dokumentationsfilerna i samma commit efter varje ändring.
- Kontrollera Cloudflare Pages-check före live-besked. Rör inte app, Supabase, Vercel eller DNS/e-postinställningar.


## Senaste korrigering – snyggare ingress och post-it före omröstningen (2026-12-09)
- Användaren bekräftade att både ”Räkna rätt. Beställ rätt.” och beskrivningen ska ligga ovanför logotypen. Beskrivningen ska inte flyttas ner; endast dess visuella utformning förbättras.
- .home-intro: maxbredd 560px, centrerad, något större text, bättre line-height och marginaler så den fungerar som en snygg ingress ovanför logotypen.
- .launch-note flyttas till direkt före .home-poll.
- Ordning: slogan → intro → logotyp → fem boxar → post-it → omröstning. Boxar, länkar, pollkod och övrigt innehåll lämnas orörda.
- Båda dokumentationsfilerna uppdateras i samma commit efter varje ändring. Kontrollera Cloudflare-check före live-besked.


## Samlad designanpassning – startsidan använder Om ByggKalk som designreferens (2026-12-09)
- Användarens godkända visuella referens är sidan Om ByggKalk: mörk bakgrund med diskret guldradial, liten guldkicker, stor Manrope-rubrik med vit/guldfärgad emfas, luftig ljus ingress och inramad logotypyta.
- Granskning av index.html, om-byggkalk.html, vad-ar-byggkalk.html, sa-fungerar-det.html, funktioner.html, kontakt.html och style.css visade att undersidorna redan använder gemensamma about-kicker/heading/emblem och närliggande stilar. Startsidan var avvikaren.
- Startsidan har byggts om till samma about-hero-struktur och typografiska system. Desktop visar text och emblem i två kolumner; mobil staplar texten ovanför emblemet enligt den gemensamma responsiva layouten.
- Bevara fem boxar och deras länkar (Vad är ByggKalk? fullbredd först), därefter gul post-it, därefter befintlig omröstning, avslutande notis och demoavsnitt.
- Navigeringsboxar får matchande mörk gradient, tunn ram och kort röd toppaccent. Post-it behåller sin gula identitet.
- Omröstningens markup, poll.js och API lämnas helt orörda. Kontaktformulär och övriga undersidor lämnas orörda.
- Senaste webbändring omfattar index.html och style.css. STATUS.md och HANDOVER-NEXT-CHAT.md uppdateras i samma commit. Inga ändringar på app, Supabase, Vercel, DNS eller e-post.
- Kontrollera Cloudflare Pages-check innan ändringen anges som live.


## Mobilkorrigering: logotypstorlek och Vad är ByggKalk? (2026-12-09)
- Skärmbilder från användaren visade att startsidans logotypyta blivit för liten efter att den gamla .home-brand-art bytts mot .about-emblem. Felet var att mobilbredden ändrades från 430 px max till 300 px och desktopytan från 660 px till 360 px.
- Återställ startsidans generösa proportioner: emblemram upp till 660 × 430 px desktop och 430 × 310 px mobil; logotypbild 126 px desktop / 94 px mobil.
- vad-ar-byggkalk.html hade mobil-CSS som satte .what-is-main .about-emblem { display:none; }, plus mindre rubriktypografi än övriga about-sidor. Ta bort den avvikelsen: visa emblemet på mobil och använd samma rubrikstorlek som Om ByggKalk.
- Behåll samma HTML-innehåll och alla befintliga funktioner; ändra endast index.html, vad-ar-byggkalk.html och style.css. Uppdatera CSS-cacheversion på de två sidorna.
- STATUS.md och HANDOVER-NEXT-CHAT.md uppdateras i samma commit. Kontrollera Cloudflare innan ändringen anges som live.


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


## Korrigering av logotypstorlek på tre undersidor – 2026-12-10
- Användaren förtydligade att det gäller exakt tre undersidor: **Om ByggKalk**, **Så fungerar det** och **Kontakt**. Startsidan ingår inte i denna korrigering.
- Visuell återkoppling från användarens mobilskärmbilder: originalbilden/logotypen var **för liten på Om ByggKalk**, men **för stor på Så fungerar det och Kontakt**.
- Korrigering gjord direkt på produktionsgrenen `byggkalk-hemsida-v1`:
  - Om ByggKalk: logotypytans maxbredd höjd från 660 till 760 px på större skärmar och från 560 till 660 px på mobil.
  - Så fungerar det och Kontakt: logotypbilden begränsad till max 380 px på större skärmar och 300 px på mobil, centrerad.
  - CSS-cacheversionen uppdaterad separat på de tre berörda HTML-sidorna till `subpage-logo-sizing-20261210-2`.
- Ändrade filer: `style.css`, `om-byggkalk.html`, `sa-fungerar-det.html`, `kontakt.html`. Startsidan och övriga sidor har inte ändrats i denna korrigering.
- Produktionscommits: CSS `b2c5077b449f84707583f35ba62a7bb21d7c5f80`; Om ByggKalk `ab72e3ec845f45197123c0a62d713e6776864451`; Så fungerar det `95e7aa0e5592d8fa1a65aa4d41962b3f297ed795`; Kontakt `0c56e327dc10d0ff8bdb5ebf6a8798bfef84a3d7`. Produktionsgrenens senast kontrollerade HEAD: `0c56e327dc10d0ff8bdb5ebf6a8798bfef84a3d7`.
- **Överlämnings- och avstämningsfilerna uppdateras i efterföljande dokumentationscommit** med denna notering. Cloudflare-publicering och faktisk visning på byggkalk.se är ännu inte verifierad. Säg inte att ändringen är live innan deploymenten är bekräftad.
- Nästa steg: kontrollera Cloudflare Pages-checken för aktuell produktions-HEAD och därefter verifiera de tre sidorna i mobilvy. Bedöm storlekarna utifrån användarens skärmbilder; gör inga ändringar på startsidan.


## Rubrikens två färger på ”Vad är ByggKalk?” – 2026-12-10
- Användaren visade referensbilden för rubrikstilen: första delen vit och den avslutande frasen guldfärgad, samma uttryck som på övriga undersidor.
- Endast rubrikens HTML i `vad-ar-byggkalk.html` ändrades: `Ett praktiskt verktyg från första måttet till` är vit och `färdigt beställningsunderlag.` ligger i ett `<em>`-element.
- Den befintliga CSS-regeln för `.about-heading h1 em` ger redan guldfärgen. Ingen CSS-fil ändrades.
- Endast en kodfil ändrad. Startsidan, övriga undersidor, bilder, layout, formulär och funktioner lämnades orörda.
- Produktionscommit: `05b136eb3835ef33dc7a7c828e816741b4e4dab4`.
- Cloudflare Pages-publicering och livevisning är ännu inte verifierade. Nästa steg är endast att kontrollera att denna commit har publicerats och att rubriken visas med två färger. Gör inga andra ändringar utan nytt uttryckligt önskemål.

## Aktuell avstämning – 2026-12-10, efter användarens bekräftelse
- Den senaste ändringen gäller rubriken på `vad-ar-byggkalk.html`: vit inledning och guldfärgad avslutning.
- Ändringen är gjord genom att endast omsluta texten `färdigt beställningsunderlag.` med befintlig `<em>`-markering i H1. Befintlig CSS-regel används; ingen CSS ändrades.
- Ändringen i webbplatskoden finns i commit `05b136eb3835ef33dc7a7c828e816741b4e4dab4`.
- Användaren har nu bekräftat att det är den avsedda rubriken/visningen. Nuläget betraktas därmed som godkänt av användaren. Ingen ytterligare kontroll eller ändring efterfrågas just nu.
- Viktig precision: användarens visuella bekräftelse är dokumenterad; ingen separat ny kontroll av Cloudflare Pages-check/deployment har utförts i denna avstämning. Påstå därför inte att en ny teknisk deploymentkontroll har gjorts.
- Inga webbplatsfiler har ändrats i denna avstämning. Endast denna handover och `STATUS.md` uppdateras.
- Nästa steg: invänta användarens nästa instruktion. Gör inga egna ändringar eller extra kontroller. När en ny uppgift kommer, ändra endast uttryckligen berörda delar.
- Alla tidigare avgränsningar gäller: endast webbplatsens repo och gren `byggkalk-hemsida-v1`; appen, Supabase, Vercel, DNS och e-postinställningar ska lämnas ifred.
