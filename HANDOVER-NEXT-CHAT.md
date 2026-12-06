# HANDOVER – ByggKalk webb

Den här filen är överlämningen till nästa ChatGPT-chatt. Läs först STATUS.md och därefter denna fil.

## Projekt
- GitHub: mhnsti-coder/Byggkalk-webb
- Aktiv utvecklingsgren: byggkalk-hemsida-fortsatt-utveckling
- Cloudflare Pages-projekt: byggkalk-webb
- Produktion: https://byggkalk.se
- Preview: öppna den deployment som är märkt **Preview** i Cloudflare → Workers & Pages → byggkalk-webb → Deployments. Använd den deploymentens egen URL.

## ABSOLUT VIKTIGT – produktion och Preview är två olika saker

### Produktion: byggkalk.se
Användaren har visat att https://byggkalk.se nu visar den godkända tillfälliga helskärmsbilden med en stökig byggarbetsplats och ByggKalk-skylten:
”ARBETE PÅGÅR – UNDER CONSTRUCTION – Här bygger vi något nytt!”

**Den här sidan är rätt och ska lämnas helt orörd.**
Ändra inte produktionssidans kod, Cloudflare Production, domänkoppling eller DNS. Rör inte MX, SPF, DKIM eller DMARC. Ändra inte www-domänen. Ingen produktionssättning, merge eller ändring av Production utan uttryckligt godkännande.

### Preview: presentationshemsidan
Användaren öppnade Preview-raden i Cloudflare Deployments och visade en skärmbild från mobilen. Den visade den ordinarie ByggKalk-presentationshemsidan med logotyp, huvudbudskapet ”Du kan byggjobbet. Vi hjälper dig att räkna.”, texten ”ByggKalk – en kalkylator för material till bygget.”, knappar och hero-illustration.

**Det är den här presentationshemsidan vi ska fortsätta utveckla.** Alla ändringar ska göras på utvecklingsgrenen och kontrolleras i Preview. Den får inte publiceras över byggkalk.se.

## Logotyp – användarens fastställda val 2026-12-06
- Den uppladdade kvadratiska ByggKalk-ikonen (svart bakgrund, guldram, guldfärgat hustak, vit/guldfärgad ByggKalk-text, röd accent samt miniräknare/ritning) ska användas som webbplatsens logotyp.
- Använd den här ikonen konsekvent i presentationshemsidans sidhuvud och där varumärkeslogotyp behövs. Skapa inte en ny textbaserad logotyp eller ersätt den med en annan symbol.
- Kontrollera befintliga bild-/ikonfiler i repot innan implementation. Om den uppladdade originalbilden inte redan finns där behöver den läggas in som en repoasset med bibehållen kvalitet och proportioner. Hitta inte på en filväg.
- Detta gäller presentationshemsidan i Preview. Produktionssidan byggkalk.se ska lämnas helt orörd.

## Visuell designriktning – viktigt att följa
Användaren har förtydligat att presentationshemsidan ska ha **ljus bakgrund** och kännas **inbjudande och välkomnande**. Den ska vara snygg, enkel och professionell, med luftig layout, tydlig typografi, god läsbarhet och ByggKalks röda accenter/logotyp. Gör inte en genomgående mörk design eller en kall teknisk dashboard. Skapa en varm och välkomnande första upplevelse. Detta gäller endast presentationshemsidan i Preview; byggkalk.se ska lämnas helt orörd.

## Arbetsregler
1. Arbeta endast på grenen byggkalk-hemsida-fortsatt-utveckling.
2. Ändra inte main eller byggkalk-hemsida-v1.
3. Ändra inte Cloudflare Production, byggkalk.se eller DNS.
4. Slå inte ihop PR och gör ingen produktionssättning utan uttryckligt godkännande.
5. Kontrollera att Cloudflare-raden är märkt **Preview** innan du öppnar eller testar en deployment.
6. Efter kodändringar: invänta Preview-deployment och testa den via dess egen URL på mobil och desktop.
7. Dokumentera tydligt vad som är kodat, deployat och faktiskt manuellt testat.
8. Om branch-/deploymentkopplingen är oklar, kontrollera den innan du ändrar kod eller inställningar.

## Produktens positionering
ByggKalk ska beskrivas som **en kalkylator för material till bygget**. Enkelhet, praktisk nytta och förståelse för byggvardagen är kärnan. Beskriv inte produkten som ett komplett affärs- eller projektsystem.

## Presentationshemsidans innehåll
Enligt tidigare kodgranskning finns:
- Introduktion, steg-för-steg-sektion, verktyg, om ByggKalk och kontakt.
- Tio verktygsbeskrivningar: Materialåtgång; Fönster & dörrar; Reglar, stomme & panel; Takberäkning; Staket; Fasad & panel; Trall; Smyg & foder; Projektarkiv; Sparade beräkningar.
- Fönster & dörrar beskriver fotografering av fasader och markering av varje fönster/dörr direkt på bilden.
- Verktygsrutorna öppnar förklarande texter med uppmaningen ”Läs om verktyget”.
- Kontaktformulär finns i index.html/script.js och skickar till /api/contact.

## Kontaktformulär – ännu inte verifierat end-to-end
Cloudflare Pages Function finns i functions/api/contact.js och kräver secret RESEND_API_KEY. Koden använder avsändaren kontakt@byggkalk.se och mottagaren micke@byggkalk.se.
- Be aldrig användaren klistra in API-nyckeln i chatten.
- Kontrollera att secret finns i Cloudflare och att avsändaren är godkänd i Resend.
- Beskriv inte formuläret som fungerande förrän ett riktigt test från Preview har skickats och mejlet har kommit fram.

## Senaste kodändring 2026-12-06
En första större omarbetning av presentationshemsidan har committats på byggkalk-hemsida-fortsatt-utveckling. Den ger sidan en ljus, varm och välkomnande visuell riktning, ny hero, tre steg som förklarar flödet, tio verktygskort, varumärkes-/löftessektion och kontaktsektion. Den befintliga JS-funktionen för meny, verktygspopups och kontaktformulär har behållits. Kontrollera den nya versionen i Cloudflare Preview innan ytterligare designjusteringar. Inget har ändrats på byggkalk.se eller i Cloudflare Production.

## Aktuell Preview-adress
Cloudflare-exporten visar att commit 16dcdfb publicerats på https://b140d77a.byggkalk-webb.pages.dev/. Den gamla ef2ca18f-adressen hör till äldre commit 1de50e8. Extern visuell verifiering av den nya URL:en är ännu inte möjlig i webbläsarverktyget.

## Senaste robusthetsåtgärd 2026-12-06
Efter att Preview visat en kollapsad layout har hela CSS:en bäddats in direkt i index.html så att hemsidans layout inte längre är beroende av att Cloudflare levererar style.css separat. Separat style.css behålls i repot. Detta är committat atomärt i 826297ebe6ef92d4ea8c7a3cedf3abefeff43522. Kontrollera i Cloudflare Deployments att Preview har byggt just denna commit och hämta deploymentens exakta URL. Den nya renderingen är ännu inte manuellt verifierad. Produktion byggkalk.se är orörd.

## Preview-problem och åtgärd 2026-12-06
Användarens skärmbild av Preview visade att layouten kollapsat till löpande text trots att nya HTML-innehållet syntes. Trolig men ännu obekräftad förklaring: en äldre Preview-deployment och/eller cachad gammal CSS användes medan HTML redan var uppdaterad. CSS-länkens cacheversion har därför bytts till `20261206-layout-fix-2`, och logotyp/slogan har fått en separat responsiv uppställning. Den här korrigeringen måste verifieras i en ny Cloudflare Preview-deployment innan användaren ombeds kontrollera sidan. Använd inte den gamla Preview-URL:en och gissa inte en ny; läs aktuell Preview-URL och branch/commit från Cloudflare Deployments. Produktion byggkalk.se är orörd.

## Senast verifierat 2026-12-06
- Cloudflare Workers & Pages visar projektet byggkalk-webb och både Preview- och Production-deployments.
- Preview-länken öppnades av användaren och visade presentationshemsidan i mobilvy.
- https://byggkalk.se öppnades av användaren och visade den avsedda helskärmsbilden. Produktionssidan är alltså visuellt korrekt och ska lämnas orörd.
- Skärmbilderna visar inte hela Preview-URL:en; hämta den vid behov från Preview-raden i Cloudflare.
- Fullständig funktionstestning, desktoptest och end-to-end-test av kontaktformuläret är inte bekräftade.
- Branch/commit-kopplingen för respektive Cloudflare deployment behöver kontrolleras innan ytterligare deployantaganden görs.

## Startinstruktion till nästa chatt
1. Läs STATUS.md och denna HANDOVER-NEXT-CHAT.md på grenen byggkalk-hemsida-fortsatt-utveckling.
2. Gör en avstämning av GitHub branch HEAD och Cloudflare Preview/Production deployment utan att ändra några inställningar.
3. Bekräfta att byggkalk.se fortfarande visar den godkända hållsidan, men gör inga ändringar där.
4. Fortsätt därefter endast med presentationshemsidan i Preview på byggkalk-hemsida-fortsatt-utveckling.
