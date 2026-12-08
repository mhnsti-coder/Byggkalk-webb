# Cloudflare D1 – ByggKalk-omröstningen

Den publika omröstningen på hemsidan använder en separat Cloudflare D1-databas. Den är fristående från ByggKalk-appens Supabase.

## Funktion
- API: `/api/votes` via Cloudflare Pages Function i `functions/api/votes.js`.
- D1-bindingens variabelnamn måste vara exakt `VOTES_DB`.
- En slumpmässig, HttpOnly/Secure/SameSite=Lax-cookie används för att begränsa en röst per webbläsare. Databasen sparar endast SHA-256-hash av cookie-värdet, svarsalternativ och tidpunkt. Ingen IP-adress, namn eller e-post sparas.
- Besökaren kan se totalsumma, antal och procent för Ja, Kanske och Nej i samma produktförklaringsruta.
- En webbläsare kan i praktiken rösta igen om cookies rensas eller en annan webbläsare/enhet används. Det är en enkel intresseundersökning, inte en manipulationssäker opinionsmätning.

## Setup i Cloudflare – endast Preview först
Gör inte dessa steg för Production innan Micke uttryckligen godkänt produktionssättning.

1. Öppna Cloudflare Dashboard → Workers & Pages → D1 SQL Database och skapa en separat databas, exempelvis `byggkalk-poll-preview`.
2. Öppna databasens Console/SQL Console och kör hela innehållet i `migrations/0001_create_poll_votes.sql`.
3. Öppna Workers & Pages → Pages → ByggKalk-webb → Settings → Bindings.
4. Välj Preview environment och lägg till en D1 database binding:
   - Variable name: `VOTES_DB`
   - D1 database: `byggkalk-poll-preview` (eller det faktiska databasnamnet).
5. Spara och starta om/deploya Preview för arbetsgrenen `byggkalk-aterstallning-varm` så bindningen blir tillgänglig för Pages Function.
6. Testa på Preview: hämta omröstningen, rösta en gång, kontrollera att resultat uppdateras och ladda om sidan för att verifiera att samma webbläsare inte kan rösta igen.
7. Testa även i en annan webbläsare/privat enhet och kontrollera att totalsiffrorna delas mellan besökarna.

Cloudflare kräver att D1-databasen finns innan den kan väljas som Pages-binding. Pages Functions läser bindningen via `context.env.VOTES_DB`. Se Cloudflares officiella guide: https://developers.cloudflare.com/pages/functions/bindings/

## Viktiga skyddsräcken
- Skapa och koppla endast Preview-resursen först.
- Lägg inte till D1-binding i Production och rör inte `byggkalk.se`.
- Rör inte appens Supabase eller appens data.
- Resultat visas offentligt på startsidan; inga personuppgifter visas.
