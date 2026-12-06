# ByggKalk webb – STATUS
Senast avstämd: 2026-12-06

## Repo och arbetsyta
- Repo: mhnsti-coder/Byggkalk-webb
- Aktiv utvecklingsgren: byggkalk-hemsida-fortsatt-utveckling
- Cloudflare Pages: byggkalk-webb
- Produktion: https://byggkalk.se
- Preview: använd den exakta URL som visas på Preview-raden i Cloudflare → Workers & Pages → byggkalk-webb → Deployments.
- Endast utvecklingsgrenen får ändras. Ingen ändring av main, byggkalk-hemsida-v1, Cloudflare Production eller DNS.

## Produktion – godkänd och ska lämnas orörd
Användaren har visat att https://byggkalk.se visar den godkända helskärmsbilden med stökig byggarbetsplats, sliten ByggKalk-skylt och texten ”ARBETE PÅGÅR – UNDER CONSTRUCTION – Här bygger vi något nytt!”.
**Rör inte** produktionssidans kod, deployment, domän, DNS, MX, SPF, DKIM, DMARC eller www. Ingen produktionssättning utan uttryckligt godkännande.

## Målbild för presentationshemsidan i Preview
- Ljus, varm, inbjudande, välkomnande och säljande. Inte en mörk app-dashboard.
- Positionering: **ByggKalk – en kalkylator för material till bygget.**
- Förklara nyttan för byggvardagen med tydlig, luftig layout och responsiv design.
- Användarens valda logotyp finns i /icon.svg.
- Använd riktiga appbilder från användaren. Hitta inte på appvyer eller skärmbilder.
- Förklara de tio områdena: Materialåtgång; Fönster & dörrar; Reglar, stomme & panel; Takberäkning; Staket; Fasad & panel; Trall; Smyg & foder; Projektarkiv; Sparade beräkningar.
- Fönster & dörrar: fotografera fasader och markera varje fönster/dörr på bilden.

## Appbilder
Fyra uppladdade mobilbilder granskades 2026-12-06. De är i praktiken samma startsida i appen, inte fyra olika vyer. En optimerad version av den riktiga skärmbilden har lagts till som /assets/byggkalk-app-start.webp och visas i heron. Den visar appens verkliga startvy med de tio verktygskorten. De andra kopiorna ska inte visas som om de vore separata skärmbilder.

## Senaste kodändring
- index.html omarbetad till en ljus, varm och responsiv presentationshemsida.
- Startsidan har huvudbudskap, riktig appskärmbild, tre nyttopunkter, en enkel trestegsbeskrivning, tio verktygsområden, om-sektion och kontakt.
- Användarens ikon återanvänds i sidhuvud, om-sektion och sidfot.
- Kontaktformuläret postar till /api/contact. functions/api/contact.js och script.js är inte ändrade.
- Formulärets e-postleverans är inte end-to-end-verifierad. Pages secret RESEND_API_KEY krävs; avsändare kontakt@byggkalk.se och mottagare micke@byggkalk.se. Be aldrig om nyckeln i chatten.
- Kodad är inte samma sak som deployad eller manuellt godkänd. Den här versionen måste fortfarande kontrolleras i Cloudflare Preview på mobil och desktop.
- Produktion byggkalk.se är inte ändrad.

## Senaste commit
- Commit: `21e5f40a6fbe6d23147bcbc7490ba0d8d0047d7a` – Rebuild ByggKalk presentation with real app screenshot and handover docs.
- Ändrade filer: `index.html`, `STATUS.md`, `HANDOVER-NEXT-CHAT.md`; ny asset `assets/byggkalk-app-start.webp`.
- GitHub branch HEAD är verifierad på ovanstående commit. GitHub rapporterar inga status checks. Cloudflare Preview har ännu inte verifierats för den här committen.

## Arbetsregler
1. Endast byggkalk-hemsida-fortsatt-utveckling.
2. Ingen ändring av main, byggkalk-hemsida-v1, Cloudflare Production, byggkalk.se eller DNS.
3. Ingen merge eller produktionssättning utan uttryckligt godkännande.
4. Använd Preview-URL från Cloudflare; gissa aldrig URL.
5. Testa mobil och desktop och skilj tydligt på kodad, deployad och manuellt testad.
