# ByggKalk webb – STATUS

Senast avstämd: 2026-12-06

## Repo och arbetsyta
- Repository: mhnsti-coder/Byggkalk-webb
- Aktiv utvecklingsgren: byggkalk-hemsida-fortsatt-utveckling
- Äldre/annan arbetsgren: byggkalk-hemsida-v1
- Cloudflare Pages-projekt: byggkalk-webb
- Preview: använd Preview-deploymentens egen URL från Cloudflare → Workers & Pages → byggkalk-webb → Deployments. Den öppnade Preview-versionen visade presentationshemsidan.
- Produktionsdomän: https://byggkalk.se
- Projektets pages.dev-domän är kopplad till Cloudflare Pages. Använd den specifika Preview-länken från deploymentlistan när en förhandsvisning ska testas.
- Fortsätt utvecklingen endast på byggkalk-hemsida-fortsatt-utveckling. Ändra inte main eller byggkalk-hemsida-v1 och gör inga ändringar i Cloudflare Production eller DNS utan uttryckligt godkännande.

## VIKTIGT – två separata webbversioner

### 1. Produktion: https://byggkalk.se
**SKA LÄMNAS HELT ORÖRD**

Användaren har bekräftat med en aktuell mobilskärmbild att byggkalk.se visar den godkända tillfälliga helskärmsbilden:
- realistisk, stökig byggarbetsplats
- sliten ByggKalk-skylt med logotyp
- texten ”ARBETE PÅGÅR – UNDER CONSTRUCTION – Här bygger vi något nytt!”

Den här produktionssidan är korrekt och ska ligga kvar exakt som den är tills användaren uttryckligen beslutar om lansering eller ändring.

**Rör inte** produktionssidans kod, Cloudflare Production-deployment, domänkoppling eller DNS. Ändra inte MX, SPF, DKIM eller DMARC. Lägg inte till eller ändra www-domän.

### 2. Utveckling/förhandsvisning: Cloudflare Preview
Användaren öppnade Preview-raden i Cloudflare Deployments och visade en mobilskärmbild av den ordinarie presentationshemsidan. Följande syntes visuellt:
- ByggKalk-logotyp och sidhuvud
- huvudbudskapet ”Du kan byggjobbet. Vi hjälper dig att räkna.”
- beskrivningen ”ByggKalk – en kalkylator för material till bygget.”
- introduktionstext och knappar
- den ordinarie hero-illustrationen

Detta är den version vi ska fortsätta utveckla och testa. Den ska inte ersätta produktionssidan på byggkalk.se.

Använd alltid Preview-deploymentens länk från Cloudflare när den ska kontrolleras. Skilj på Preview och Production i Cloudflare; välj aldrig Production för utveckling.

## Logotyp – användarens fastställda val 2026-12-06
- Den uppladdade kvadratiska ByggKalk-ikonen (svart bakgrund, guldram, guldfärgat hustak, vit/guldfärgad ByggKalk-text, röd accent samt miniräknare/ritning) ska användas som webbplatsens logotyp.
- Använd den här ikonen konsekvent i presentationshemsidans sidhuvud och där varumärkeslogotyp behövs. Skapa inte en ny textbaserad logotyp eller ersätt den med en annan symbol.
- Kontrollera befintliga bild-/ikonfiler i repot innan implementation. Om den uppladdade originalbilden inte redan finns där behöver den läggas in som en repoasset med bibehållen kvalitet och proportioner. Hitta inte på en filväg.
- Detta gäller presentationshemsidan i Preview. Produktionssidan byggkalk.se ska lämnas helt orörd.

## Visuell designriktning – användarens förtydligande 2026-12-06
- Presentationshemsidan ska ha **ljus bakgrund**. Gör inte hela webbplatsen mörk.
- Helhetskänslan ska vara **inbjudande, välkomnande, varm och professionell** – besökaren ska känna sig välkommen och snabbt förstå nyttan.
- Designen ska vara snygg, enkel och proffsig, med tydlig typografi, god läsbarhet och luftig men genomtänkt layout.
- ByggKalks visuella identitet och röda accenter/logotyp ska användas konsekvent. Undvik att förvandla sidan till en hård, mörk eller kall teknisk dashboard.
- Mobil och desktop ska båda få en genomarbetad, responsiv upplevelse.
- Detta gäller utvecklings-/presentationshemsidan i Preview. Produktionssidan byggkalk.se ska fortfarande lämnas helt orörd.

## Syfte och positionering
ByggKalk ska beskrivas som **en kalkylator för material till bygget**. Enkelhet, praktisk nytta och förståelse för byggvardagen är kärnan. Webbplatsen ska inte beskriva produkten som ett komplett affärs- eller projektsystem.

## Vad som finns i presentationshemsidan enligt tidigare kodgranskning
- Svenskspråkig responsiv presentationshemsida.
- Startsida med budskapet ”Du kan byggjobbet. Vi hjälper dig att räkna.”
- Sektioner för introduktion, hur appen fungerar, verktyg, om ByggKalk och kontakt.
- Tio verktygskort med förklarande popuptexter: Materialåtgång; Fönster & dörrar; Reglar, stomme & panel; Takberäkning; Staket; Fasad & panel; Trall; Smyg & foder; Projektarkiv; Sparade beräkningar.
- Fönster & dörrar-texten beskriver fotografering av fasader och markering av varje fönster/dörr på bilden.
- Kontaktformulär i dialogruta med namn, e-post, ämne och meddelande.
- Cloudflare Pages Function i functions/api/contact.js som skickar via Resend.
- Avsändare i funktionen: ByggKalk <kontakt@byggkalk.se>; mottagare: micke@byggkalk.se; svar går till besökarens e-post.
- Ikon finns i icon.svg.

## Kontaktformulär – ej end-to-end-verifierat
Koden kräver Cloudflare Pages secret med namnet RESEND_API_KEY. Det är inte bekräftat att secret finns i Cloudflare eller att kontakt@byggkalk.se är verifierad som avsändare i Resend.
- Fråga inte efter API-nyckeln i chatten.
- Användaren ska själv lägga in secret i Cloudflare om den saknas.
- Kontrollera avsändarbehörighet i Resend innan test.
- Formuläret får inte beskrivas som fungerande förrän ett test skickats från den publicerade Preview-versionen och mejlet har kommit fram.

## Senaste utvecklingsarbete – första visuella omarbetningen 2026-12-06
- index.html och style.css har byggts om på utvecklingsgrenen för en mer välkomnande och professionell presentationshemsida.
- Ny struktur: tydligare hero, praktisk introduktion, trestegsbeskrivning, verktygslåda med tio verktyg, varumärkes-/löftessektion och kontakt.
- Designen använder ljus varm grund, vit yta, grafittext, röda accenter och diskreta gulddetaljer. Den är responsiv och har mobilmeny.
- Befintligt script.js är bevarat för mobilmeny, verktygspopups och kontaktformulär. Kontakt-endpointen och functions/api/contact.js har inte ändrats.
- Den befintliga icon.svg (hus-/kalkylator-symbol i svart, guld och rött) används i sidhuvud, hero, varumärkesyta och sidfot tillsammans med ordmärket ByggKalk.
- Statisk kontroll: 10 verktygskort har matchande popupnycklar; inga duplicerade HTML-id:n hittades; kontaktformulärets endpoint är oförändrad.
- Kodändringarna är committade på byggkalk-hemsida-fortsatt-utveckling. Cloudflare Preview-deployment och visuell kontroll av den nya versionen väntar fortfarande.
- byggkalk.se och Cloudflare Production har inte ändrats.

## Korrigering efter Preview-granskning 2026-12-06
- Användarens skärmbild från Preview visade att nya HTML-innehållet syntes men att sidans layout inte renderades korrekt: sektioner och kort föll ihop till löpande text och logotyp/slogan fick fel radbrytning.
- En sannolik orsak är att Preview-adressen pekade på en äldre deployment mellan HTML- och CSS-commits och/eller att den gamla CSS-resursen återanvändes från cache. Detta är en hypotes, inte en bekräftad rotorsak.
- Åtgärd i kod: CSS-länkens cacheversion har ändrats till `20261206-layout-fix-2` och logotyp/ordmärke/slogan har fått separat, responsiv struktur och CSS.
- Senaste kodändringar: index.html commit 9904cf511861f4a8e13b207c699f95e90a260d93; style.css commit 54b070fe75dd95fdbd80cdaf2f5950b8ace7c74c.
- Senaste kända branch-HEAD efter dessa ändringar ska läsas direkt från GitHub före nästa steg.
- Viktigt: den korrigerade versionen är ännu inte manuellt verifierad i Cloudflare Preview. Ge inte användaren en ny URL förrän den aktuella deploymentens URL har lästs från Cloudflare Deployments och rätt commit/branch har verifierats.
- Produktionsdomänen byggkalk.se har inte ändrats.

## Senaste robusthetsåtgärd 2026-12-06
- För att eliminera beroendet av att Cloudflare Preview levererar en separat CSS-fil korrekt har hela sidans CSS bäddats in direkt i index.html i ett style-element. style.css finns kvar i repot som separat källfil, men startsidan behöver inte längre hämta den för att få layout.
- Åtgärden är committad atomärt på utvecklingsgrenen i commit 826297ebe6ef92d4ea8c7a3cedf3abefeff43522.
- Kontrollerat i GitHub: index.html innehåller inline-CSS, korrekt logotypstruktur och samma befintliga kontaktformulär/verktyg.
- Detta är en kodmässig robusthetsåtgärd. Cloudflare Preview har ännu inte bekräftats byggd för committen och den renderade sidan är inte manuellt godkänd.
- Nästa tekniska grind: kontrollera Cloudflare Pages → byggkalk-webb → Deployments och verifiera att Preview visar commit 826297e. Hämta den exakta deployment-URL:en därifrån. Gissa inte URL.

## Senaste Cloudflare Preview-URL avläst från användarens Cloudflare-export 2026-12-06
- Preview-raden med commit 16dcdfb visar exakt URL: https://b140d77a.byggkalk-webb.pages.dev/
- Detta är den deployment som innehåller den atomära inline-CSS-ändringen. Den tidigare URL https://ef2ca18f.byggkalk-webb.pages.dev/ hör till den äldre commit 1de50e8 och ska inte användas för den senaste versionen.
- Production pekar fortsatt på commit 4983380 och domänerna byggkalk.se samt byggkalk-webb.pages.dev. Rör inte production.
- URL:en har lästs ur PDF:ens klickbara länkannotationer; extern rendering kunde inte öppnas i webbläsarverktyget, så visuell QA av den nya deploymenten är fortfarande ej bekräftad.

## Verifieringsstatus per 2026-12-06
- Cloudflare Workers & Pages visar projektet byggkalk-webb.
- Cloudflare Deployments visar både en rad märkt Preview och en rad märkt Production.
- Användaren öppnade Preview-radens länk. Den visade presentationshemsidan i mobilvy. Detta är manuell visuell verifiering av den öppnade Preview-versionen, inte en fullständig funktionstestning.
- Användaren öppnade https://byggkalk.se. Den visade den godkända helskärmsbilden för ”ARBETE PÅGÅR / UNDER CONSTRUCTION”. Detta är manuell visuell verifiering av produktionssidans aktuella utseende.
- Produktionssidan är därmed bekräftad som korrekt visuellt och ska inte ändras.
- Den exakta Preview-URL:en är inte fullt läsbar i skärmbilderna; hämta den från Preview-raden i Cloudflare vid behov.
- Den exakta kopplingen mellan Cloudflare-deploymentens branch och senaste GitHub-HEAD ska kontrolleras innan kodändringar eller antaganden om deployflödet.
- Ingen end-to-end-testning av kontaktformuläret är bekräftad.
- Ingen fullständig desktopkontroll eller automatiserad testsvit är bekräftad.

## Arbetsregler
1. Arbeta endast på byggkalk-hemsida-fortsatt-utveckling.
2. Gör ändringar och verifiera dem i Preview.
3. Lämna byggkalk.se och Cloudflare Production helt orörda.
4. Ändra inte main, byggkalk-hemsida-v1, DNS eller e-postrelaterade DNS-poster utan uttryckligt godkännande.
5. Slå inte ihop PR eller gör produktionssättning utan uttryckligt godkännande.
6. Var tydlig med skillnaden mellan kodad, deployad och manuellt testad funktion.
7. Om Cloudflare visar flera deploymenttyper, kontrollera noga att vald rad är märkt Preview innan du öppnar eller testar den.

## Nästa steg
1. Kontrollera vilken GitHub-gren och commit som Cloudflare använder för Preview, och vilken som används för Production. Gör inga inställningsändringar.
2. Fortsätt utvecklingen av presentationshemsidan på byggkalk-hemsida-fortsatt-utveckling.
3. Efter varje ändring: invänta Preview-deployment och testa via dess Preview-länk på mobil och desktop.
4. Lämna byggkalk.se exakt som den är.
5. Separat, när användaren vill: verifiera kontaktformulärets secret, Resend-avsändare och mottagande end-to-end.
