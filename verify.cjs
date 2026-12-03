#!/usr/bin/env node
/* verify.cjs – Hälsokollen. Kör: node verify.cjs
   Kontrollerar data mot en handskriven faktatabell, att varje fråga har exakt ett
   rätt svar, att svaret inte står i frågan, att varje replik har en mp3-fil och att
   appen inte använder talsyntes. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rot = __dirname;
const ctx = { window: {}, console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(rot, 'public/data.js'), 'utf8'), ctx);
const D = ctx.window.NV;

let fel = [];
const ok = (c, m) => { if (!c) fel.push(m); };

ok(D && D.nivaer && D.nivaer.length === 3, 'tre nivåer');
ok(D.FIGURER === 5, 'fem uppgifter per nivå');

/* handskrivet facit: frågans rätta svar, oberoende av appens data */
const FACIT = {
  'Hur mycket sömn behöver en trettonåring ungefär varje natt?': 'Åtta till tio timmar',
  'Du hoppar över frukosten och har fyra lektioner före lunch. Vad märker hjärnan av det?': 'Det blir svårare att koncentrera sig',
  'Hur mycket rörelse rekommenderas för barn och unga, ungefär varje dag?': 'Minst sextio minuter',
  'Du har tränat och glömt att dricka. Vad händer först?': 'Du får huvudvärk och blir trött',
  'Du ligger med mobilen i sängen en timme före du somnar. Vad gör det med sömnen?': 'Det blir svårare att somna',
  'Du sover för lite flera nätter i rad. Vad påverkas mest?': 'Minne och koncentration',
  'Du rör dig regelbundet och pulsen går upp. Vad händer med hjärtat?': 'Det blir starkare och får lägre vilopuls',
  'Du blir plötsligt rädd eller stressad. Vad gör kroppen?': 'Den släpper ut adrenalin och pulsen stiger',
  'Vad gör nikotinet i en cigarett med kroppen?': 'Det drar ihop blodkärlen och gör dig beroende',
  'Vad händer i kroppen när man dricker alkohol?': 'Hjärnan påverkas och levern måste bryta ner det',
  'En elev sover dåligt flera veckor. Vad är bäst att göra först?': 'Hålla fasta tider och prata med en vuxen',
  'Vilket är ett förebyggande arbete mot rökning på samhällsnivå?': 'Rökfria skolgårdar och artonårsgräns',
  'En kompis mår psykiskt dåligt och orkar inte med skolan. Vad hjälper?': 'Prata med någon och söka stöd hos elevhälsan',
  'Du vill sluta med nikotin. Vilket ger bäst chans att lyckas?': 'Stöd från vården och en plan',
  'Vad gör samhället för att fler unga ska röra på sig?': 'Bygger idrottsplatser och gratis aktiviteter'
};

const alla = [];
const BILDER = new Set(['somn', 'mat', 'rorelse', 'vatten', 'mobil', 'hjarna', 'hjarta', 'stress', 'lungor', 'lever', 'samtal', 'stod', 'samhalle']);

D.nivaer.forEach((nv, ni) => {
  ok(nv.uppgifter.length === 5, `nivå ${ni + 1} har fem uppgifter`);
  ok(!!nv.intro && !!nv.fel1, `nivå ${ni + 1} har intro och första ledtråd`);
  nv.uppgifter.forEach((u) => {
    alla.push(u);
    ok(BILDER.has(u.bild), `okänd bild: ${u.bild}`);
    ok(FACIT[u.q] !== undefined, `frågan saknas i facit: ${u.q}`);
    ok(FACIT[u.q] === u.svar, `fel svar i data: ${u.q}`);
    ok(u.alt.length === 3, `tre alternativ: ${u.q}`);
    ok(new Set(u.alt).size === 3, `tre olika alternativ: ${u.q}`);
    ok(u.alt.filter((a) => a === u.svar).length === 1, `exakt ett rätt: ${u.q}`);
    ok(!u.q.includes(u.svar), `svaret står i frågan: ${u.q}`);
    ok(!!u.bra && !!u.fel2, `förklaring och ledtråd 2: ${u.q}`);
    ok(u.bra.startsWith('Rätt!'), `förklaringen börjar med Rätt!: ${u.q}`);
    ok(!/näringsåge|en rutan|dom /.test(u.bra + u.fel2 + u.q), `språkfel: ${u.q}`);
  });
});
ok(alla.length === 15, `15 uppgifter, fick ${alla.length}`);
ok(new Set(alla.map((u) => u.q)).size === 15, 'alla frågor är olika');
ok(new Set(alla.map((u) => u.bild)).size >= 8, 'minst åtta olika bilder');

/* varje replik appen säger har en mp3-fil */
const ljud = path.join(rot, 'public/ljud');
const lines = fs.readFileSync(path.join(ljud, 'lines.js'), 'utf8');
const ROST = JSON.parse(lines.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const sagas = Object.values(D.FRASER);
D.nivaer.forEach((nv) => {
  sagas.push(nv.intro, nv.fel1);
  nv.uppgifter.forEach((u) => sagas.push(u.q, u.bra, u.fel2));
});
const unika = [...new Set(sagas)];
unika.forEach((t) => {
  const id = ROST[t];
  ok(!!id, `saknar röstnyckel: ${t}`);
  if (id) {
    const f = path.join(ljud, id + '.mp3');
    ok(fs.existsSync(f) && fs.statSync(f).size > 400, `saknar mp3: ${t}`);
  }
});
ok(Object.keys(ROST).length === unika.length, `lines.js har ${Object.keys(ROST).length} nycklar, appen säger ${unika.length}`);

/* ingen talsyntes, rätt scriptordning, kodsnutten och Lgr22-citatet */
const app = fs.readFileSync(path.join(rot, 'public/app.js'), 'utf8');
const html = fs.readFileSync(path.join(rot, 'public/index.html'), 'utf8');
ok(!/speechSynthesis/.test(app + html), 'ingen speechSynthesis i koden');
ok(html.indexOf('ljud/lines.js') < html.indexOf('ljud/rosten.js'), 'lines.js före rosten.js');
ok(html.includes('https://www.skolappar.org/kotten.js'), 'kodsnutten kotten.js finns');
ok(html.includes('Hur den psykiska och fysiska hälsan påverkas av levnadsförhållanden, kost, sömn, motion, stress och beroendeframkallande medel samt hur hälsoproblem kan begränsas på individ- och samhällsnivå.'),
  'Lgr22-citatet är ordagrant');
ok(html.includes('BI.7-9.2.3'), 'Lgr22-id finns');

if (fel.length) {
  console.log(fel.join('\n'));
  console.log(`\n${fel.length} fel`);
  process.exit(1);
}
console.log(`${alla.length} uppgifter, ${Object.keys(ROST).length} meningar, ${D.nivaer.length} nivåer`);
console.log('0 fel');
