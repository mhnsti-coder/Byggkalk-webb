# ByggKalk webb – STATUS

Senast avstämd: 2026-12-06

## Aktuellt repo- och deployläge
- Repository: mhnsti-coder/Byggkalk-webb
- Aktiv arbetsgren: `byggkalk-aterstallning-varm`
- Arbetsgrenens bas/aktuella webbversion: commit `4e3b2fcde5eef7332340d1ad30614baf92ff3d26`
- Cloudflare Pages-projekt: `byggkalk-webb`
- Cloudflare deployment: lyckad (check run 145891886346, conclusion: success)
- Preview: https://2ca23abd.byggkalk-webb.pages.dev
- Grenens preview: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Produktionsdomän: https://byggkalk.se – inte ändrad i detta arbete.
- Produktionsgrenen `main` är inte ändrad. Inga DNS- eller produktionsändringar har gjorts.

## Beslutad arbetsriktning
Den varma, ljusa presentationssidan från commit `4e3b2fc` är den version vi ska fortsätta från. Användaren har granskat previewn på mobil och bedömer att den är ”hyfsad” och att vi nu är nära en bra sida. Återgå inte till den äldre app-liknande mörka startsidan från commit `f9adce5`, och börja inte om från noll.

Grundton och uttryck:
- Ljus, varm och välkomnande webbplats – inte appens mörka gränssnitt.
- Tydlig, lättbegriplig och säljande presentation av vad ByggKalk gör.
- Praktiskt språk med förståelse för byggvardagen.
- Enkelheten är ett viktigt säljargument.
- Behåll den befintliga röda ByggKalk-accenten och den officiella ikonen.

## Viktig visuell anmärkning från användarens senaste granskning
Användaren skickade en mobilskärmbild av den återställda sidan. Hero-bilden visar en abstrakt beige/brun illustration med korsande brädliknande former, en cirkel och en röd symbol/platta samt en liten ByggKalk-etikett. Användaren känner inte igen motivet och undrar vad bilden föreställer. Den upplevs alltså inte som en självklar eller förklarande bild för produkten.

**Användarens beslut: byt ut den abstrakta hero-bilden mot ByggKalks egen logotyp.** Använd den befintliga officiella logotyp-/ikonfilen i repot (kontrollera `icon.svg` och andra befintliga logotypfiler innan implementation). Gör logotypen till en ren och medveten del av hero-kompositionen, med rätt proportioner och luft – inte en stor bild som tar över mobilens första vy. Hitta inte på en ny logotyp eller använd en påhittad appbild. Om `icon.svg` bara är en ikon och inte hela ordmärket, kontrollera om fullständig logotyp finns i projektets filer innan du väljer lösning.

I användarens mobilbild ser även rubrikens överkant ut att hamna nära/under den fasta navigeringen. Kontrollera mobilens allra översta läge och säkerställ att hero-rubriken inte täcks av headern. Kontrollera även att mobilmenyn/headern fungerar och inte tar oproportionerligt mycket plats.

## Innehåll och funktioner som finns i återställd version
Commit `4e3b2fc` innehåller:
- Ljus presentationshemsida med huvudbudskapet: ”Du kan byggjobbet. Vi hjälper dig att räkna.”
- Underrubrik/positionering: ByggKalk – en kalkylator för material till bygget.
- Förklaring av materialåtgång, inköpsplanering och beräkningsunderlag.
- CTA-knappar för att upptäcka ByggKalk och se verktygen.
- Sektioner för hur det fungerar, verktygen, om ByggKalk och kontakt.
- Tio verktygsbeskrivningar med interaktioner/popuptexter.
- Officiell ikon i `icon.svg`.
- Kontaktformulär i `index.html` och hantering i `script.js`.
- Cloudflare Pages Function i `functions/api/contact.js`.

## Kontaktformulär – kod finns, leverans inte verifierad
Formuläret innehåller namn, e-post, ämne och meddelande och skickar till `/api/contact`. Pages-funktionen använder Resend, mottagare `micke@byggkalk.se` och avsändare `ByggKalk <kontakt@byggkalk.se>`.
- `RESEND_API_KEY` måste finnas som secret i Cloudflare Pages.
- Avsändaren `kontakt@byggkalk.se` måste vara godkänd/verifierad hos Resend.
- Det är inte verifierat att ett riktigt formulärmeddelande har skickats och kommit fram.
- Beskriv därför inte formuläret som end-to-end-fungerande ännu.
- Be aldrig användaren klistra in API-nyckeln i chatten.

## Viktiga skyddsregler
- Arbeta endast på `byggkalk-aterstallning-varm` tills användaren uttryckligen säger annat.
- Ändra inte `main`, produktionsdomänen, Cloudflare production settings eller DNS utan uttryckligt godkännande.
- Rör inte MX-, SPF-, DKIM- eller DMARC-poster; användaren har befintlig e-post på domänen.
- Ändra inte domänkopplingar eller aktivera publicering till byggkalk.se av misstag.
- Skilj alltid på kodad funktion, lyckad preview-deploy och manuellt verifierad funktion.

## Nästa steg – i rätt ordning
1. Fortsätt från den återställda ljusa versionen, inte från den tillfälliga helskärmshållsidan eller den äldre mörka appstartsidan.
2. Byt ut den abstrakta hero-bilden mot ByggKalks befintliga logotyp. Kontrollera först vilka officiella logotypvarianter som finns i repot och använd rätt variant med korrekt proportion och luft.
3. Kontrollera och justera mobilens header/hero så att rubriken inte hamnar bakom navigeringen.
4. Kontrollera resten av startsidans mobilresponsivitet och CTA-flöde.
5. Gör ändringarna på arbetsgrenen och verifiera Cloudflare preview efter varje sammanhållen ändring.
6. Be användaren granska preview innan något förs över till produktion.
7. Separat: kontrollera Resend/Cloudflare-konfiguration och gör ett godkänt end-to-end-test av kontaktformuläret.
