# Hälsokollen – kropp och hälsa

Vad behöver kroppen av sömn, mat, rörelse och vatten – och vad händer vid stress, nikotin och alkohol? Välj rätt av tre brickor och lär dig hur hälsoproblem begränsas.

![Hälsokollen – kropp och hälsa](kort.png)

**Spela:** https://halsokollen.skolappar.org · **På Skolappar:** [skolappar.org/app/halsokollen](https://www.skolappar.org/app/halsokollen) · öppen källkod (MIT)

## Om appen

Hälsokollen tränar psykisk och fysisk hälsa i biologi åk 7–9 (Lgr22 BI.7-9.2.3). Varje fråga visas med en bild som ritas i koden och en fråga som både skrivs och läses upp; eleven trycker på ett av tre stora svarskort. Nivå 1 handlar om vad kroppen behöver – sömn, frukost och koncentration, minst 60 minuters rörelse om dagen, vatten och skärmen före sänggåendet. Nivå 2 handlar om vad som händer i kroppen: hur sömnbrist påverkar minnet, hur hjärtat blir starkare av träning, vad adrenalin och kortisol gör vid stress, vad nikotin gör med blodkärlen och hur alkohol påverkar hjärnan och levern. Nivå 3 handlar om hur hälsoproblem begränsas, både för en person (fasta tider och stöd, elevhälsa, stöd från vården för att sluta) och i samhället (rökfria skolgårdar och åldersgräns, idrottsplatser och gratis aktiviteter). Rätt svar ger en stjärna och en förklaring som läses upp. Fel kostar ingen stjärna: första felet ger en riktad ledtråd och andra felet visar rätt bricka med puls. 15 frågor i tre nivåer, 55 förinspelade röstfiler, ingen talsyntes, inga konton, ingen reklam och inga länkar ut.

## Läroplanen

Hälsokollen följer Lgr22 och tränar det här centrala innehållet:

- **Biologi, åk 7–9 – Kropp och hälsa:** Hur den psykiska och fysiska hälsan påverkas av levnadsförhållanden, kost, sömn, motion, stress och beroendeframkallande medel samt hur hälsoproblem kan begränsas på individ- och samhällsnivå. (BI.7-9.2.3)

## Om Skolappar

Hälsokollen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Hälsokollen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
