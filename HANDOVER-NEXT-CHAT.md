# HANDOVER – ByggKalk webb

Läs denna fil och `STATUS.md` innan du fortsätter. Kontrollera branch head och Cloudflare-check innan kodändringar eller påståenden om deployment.

## Repo och miljö
- Repo: `mhnsti-coder/Byggkalk-webb`
- Arbetsgren: `byggkalk-aterstallning-varm`
- Senaste startsidescommit: `5c9713bbac419c4389680125f1373d811f1a90fa`
- Stabil preview: https://byggkalk-aterstallning-varm.byggkalk-webb.pages.dev
- Cloudflare Pages project: `byggkalk-webb`
- Senaste Cloudflare-check var `in_progress` när detta skrevs.
- Produktion `https://byggkalk.se` är orörd.

## Viktigaste användarbeslutet
Förra startsidan var för lång. Användaren vill INTE ha en lång scrollande landningssida. Första sidan ska vara själva entrén till ByggKalk: logotypbilden i centrum, kort slogan och tydliga menyer som besökaren klickar vidare från.
Användaren gillade den grafiska logotypbilden med svart/röd/guld uttryck. Behåll den känslan.

## Kodad förstasida
- Kompakt logotyp-/varumärkesyta i centrum.
- Huvudbudskap: ”Räkna rätt. Beställ rätt.”
- Kort förklaring: beräkna materialåtgång, skapa materiallistor och ta fram tydliga PDF-underlag till bygghandeln.
- Logotypens rad använder ”RÄKNA / SAMMANSTÄLL” – inte ”PLANERA”.
- Menyval: Om ByggKalk, Så fungerar det, Utforska funktionerna, Kontakt.
- Svart bakgrund, rött och guld som accenter.
- Anpassad för mobil och desktop; mobilmenyn öppnas med menyknappen.
- Inga långa innehållssektioner.

## Nästa steg
1. Kontrollera Cloudflare-check för senaste committen och bekräfta lyckad deployment innan du skickar användaren previewlänken.
2. Låt användaren granska endast första sidan. Justera den utifrån feedback.
3. När startsidan är godkänd: skapa separata undersidor för de fyra menyvalen. Menylänkarna pekar just nu på de avsedda filnamnen men undersidorna är ännu inte skapade.
4. Verifiera appens faktiska funktioner innan innehåll eller skärmbilder läggs på undersidor.
5. Ingen publicering till produktion utan uttryckligt godkännande.

## Skyddsregler
- Arbeta bara på `byggkalk-aterstallning-varm`.
- Rör inte `main`, produktion, DNS, e-postposter eller Cloudflare production settings utan uttryckligt godkännande.
- Var tydlig med vad som är kodat, deployat och manuellt testat.

## Produktens korrekta positionering
ByggKalk är en materialkalkylator/hjälp i byggvardagen, inte ett planeringsverktyg. Huvudnytta: räkna materialåtgång, förenkla vardagen och skapa listor/underlag så kunden kommer förberedd till bygghandeln. En viktig funktion är fönster-/dörrunderlag som PDF med fasadbild, markerade öppningar, mått och en sammanställande lista. Kontrollera exakt funktionalitet mot appen innan detaljerade påståenden och undersidor publiceras.
