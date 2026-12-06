# HANDOVER – ByggKalks webbplats

Läs både denna fil och `STATUS.md` i början av varje ny chatt. Kontrollera alltid GitHub-branchens aktuella head och Cloudflare-checks innan du ändrar kod. Dokumenten är senast avstämda 2026-12-06.

## 1. Projekt och verifierad version
- Repo: `mhnsti-coder/Byggkalk-webb`
- Arbetsgren: `byggkalk-aterstallning-varm`
- Senaste kodcommit före dokumentationsavstämningen: `8331909e15052a8e7d0988872ce11d06e5cbaeff`
- Cloudflare Pages-projekt: `byggkalk-webb`
- Stabil preview för granskning: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Specifik deployment för kodcommitten: https://95e71523.byggkalk-webb.pages.dev
- Cloudflare-check ID `145894361857`: completed / success.
- Produktion `https://byggkalk.se` och `main` är orörda.

Branch preview är den fasta adressen som ska användas i fortsatt arbete. Hashad URL är bara en specifik deployment.

## 2. Användarens beslut och förväntningar
Användaren har sagt att den återställda sidan är ”hyfsad” och att vi äntligen har en grund att bygga vidare på. Riv inte upp sidan och börja inte om. Fortsätt med små, kontrollerade förbättringar.

Den abstrakta hero-illustrationen var obegriplig för användaren. Beslutad riktning var att använda ByggKalks logotyp. Detta är genomfört i kodcommit `8331909...`: `/icon.svg` visas i en ljus logotypyta med BYGGKALK som text och kort produktbeskrivning. Användaren har ännu inte bekräftat att den nya kompositionen ser bra ut; invänta granskning av previewn.

## 3. Design som ska bevaras
- Ljus, varm, ren och välkomnande marknads-/presentationssida.
- Inte mörk app-design.
- Huvudbudskap: ”Du kan byggjobbet. Vi hjälper dig att räkna.”
- Tydligt att ByggKalk är en kalkylator för material till bygget.
- Praktiskt och jordnära språk; enkelheten är central.
- Behåll befintlig typografi, layout och röd accent som grund.
- Överdriv inte stora appbilder på mobil och hitta inte på produktfunktioner.

## 4. Nästa arbetssteg
1. Kontrollera branchens head och läs båda dokumenten från GitHub; anta inte att detta dokument fortfarande beskriver senaste läget.
2. Be användaren granska den stabila branch previewn: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
3. Finputsa hero-logotypytan efter användarens feedback.
4. Kontrollera mobilens fasta header/meny och säkerställ att hero-rubriken inte hamnar bakom navigeringen (tidigare observerad risk).
5. Kontrollera mobil och desktop, sektionernas flöde och CTA.
6. Efter varje kodändring: invänta/verifiera Cloudflare-checken och dokumentera exakt commit, status och preview.
7. Testa kontaktformuläret end-to-end separat när Resend-konfigurationen är redo.

## 5. Kontaktformulär – viktigt
Formuläret finns i `index.html`/ `script.js` och skickas till Cloudflare Pages Function `functions/api/contact.js`, som använder Resend. Mottagare `micke@byggkalk.se`, avsändare `ByggKalk <kontakt@byggkalk.se>`. Kräver `RESEND_API_KEY` som Cloudflare Pages secret och verifierad avsändare i Resend. Inget mottaget testmeddelande är ännu bekräftat. Säg inte att formuläret fungerar end-to-end innan ett riktigt test kommit fram. Be aldrig om att API-nyckeln klistras in i chatten.

## 6. Hårda säkerhetsregler
- Arbeta endast på `byggkalk-aterstallning-varm` utan uttryckligt nytt beslut.
- Ändra aldrig `main` eller publicera till `byggkalk.se` utan uttryckligt godkännande.
- Gör inga DNS- eller Cloudflare-produktionsändringar utan godkännande.
- Rör inte MX-, SPF-, DKIM- eller DMARC-poster.
- Skilj tydligt mellan implementerad kod, lyckad Cloudflare-deploy och manuellt testad funktion.
- Uppdatera `STATUS.md` och `HANDOVER-NEXT-CHAT.md` vid varje arbetspass och innan överlämning. Verifiera sedan att båda ligger på arbetsgrenen och att innehållet stämmer mot branch head och deployment.
- Nästa chatt ska inte börja med kodändringar innan nuläget är kontrollerat.

