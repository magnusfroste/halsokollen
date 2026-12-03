# Hälsokollen – koncept

**Mål (en sak):** eleven ska kunna koppla levnadsvanor till psykisk och fysisk hälsa och veta hur
hälsoproblem begränsas – på individnivå och samhällsnivå.

**Målgrupp:** biologi åk 7–9. **Kärnmekanik:** en fråga med en ritad bild och tre stora brickor;
ett tryck svarar. Fel kostar ingen stjärna: första felet ger en riktad ledtråd, andra felet visar
rätt bricka med puls.

**5-minuterssession:** 3 nivåer × 5 frågor = 15 frågor, 15 stjärnor.

**Belöning barnet kan berätta om:** "Jag fick 14 av 15 stjärnor och vet varför man inte ska ha
mobilen i sängen."

**Vad barnet lär:**
- Nivå 1 – vad kroppen behöver: sömn 8–10 h för tonåringar, frukost och koncentration, minst
  60 minuters rörelse om dagen, vatten, skärm före sänggåendet.
- Nivå 2 – vad som händer i kroppen: sömn och minne, träning och hjärtat, adrenalin/kortisol vid
  stress, nikotin och blodkärl/beroende, alkohol och levern samt hjärnans utveckling till ~25 år.
- Nivå 3 – begränsa hälsoproblem: fasta tider och stöd, rökfria skolgårdar och åldersgräns,
  elevhälsa vid psykisk ohälsa, stöd från vården för att sluta, idrottsplatser för alla.

**Lgr22:** BI.7-9.2.3 – "Hur den psykiska och fysiska hälsan påverkas av levnadsförhållanden,
kost, sömn, motion, stress och beroendeframkallande medel samt hur hälsoproblem kan begränsas på
individ- och samhällsnivå." (ordagrant ur Skolverket via get_curriculum)

**Källor:** Folkhälsomyndigheten, Livsmedelsverket, 1177 Vårdguiden, WHO (60 min/dag för 5–17 år),
American Academy of Sleep Medicine (8–10 h för 13–18 år). Anges på startskärmen.

**Varför det funkar på iPad:** allt ritas i kod (canvas + SVG), inga bildfiler, inga CDN. Frågan
läses upp med förinspelad röst (sv-SE-Sofie) och står också skriven, så appen fungerar med ljudet
avstängt. Tre tryckytor i rad (staplade på telefon), 0 px scroll i alla testade storlekar.

## Testplan (mätbara krav)

1. `node verify.cjs` 0 fel: 15 frågor mot handskrivet facit, exakt ett rätt svar per fråga, svaret
   står aldrig i frågan, varje replik har en mp3-fil, ingen `speechSynthesis`.
2. Hela rundan spelad i webbläsare: 15/15 frågor, tre nivåövergångar, slutruta; felvägen prövad
   (ledtråd, sedan puls, ingen stjärna förlorad).
3. 0 px scroll (`scrollHeight-innerHeight`, `scrollWidth-innerWidth`) i 1024×768, 768×1024,
   390×844 och 1440×900, mätt efter att startskärmen stängts.
4. Alla synliga knappar ≥ 44 px.
5. Kottens hörn (80×80 px uppe till vänster) tomt i start, spel och slut.
6. Kortbild 1200×900 från ett spelmoment, utan pålagd text.
