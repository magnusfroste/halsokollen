/* app.js – Hälsokollen. Psykisk och fysisk hälsa: levnadsvanor, sömn, kost,
   motion, stress och beroendeframkallande medel (Lgr22 BI.7-9.2.3).
   Allt ritas i kod, ingen bildfil, ingen talsyntes – bara förinspelade mp3-filer. */
(function () {
'use strict';
const D = window.NV;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0,
  klar: false, ljud: true, samling: 0
};
let ACC = [];
let duckTimer = null;

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen;

function layout() {
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

/* ---------- bilderna: ett enkelt tecken per fråga ---------- */
const BLÅ = '#2F6F8F', LJUS = '#E4EFF4', GULD = '#E8B94A', RÖD = '#B4552D',
  GRÖN = '#4E7A33', MÖRK = '#2C2A26', HUD = '#F0D3B8';

function ritaBild(w, h, nyckel) {
  ctx.fillStyle = LJUS;
  ctx.fillRect(0, 0, w, h);
  const s = Math.min(w, h) * 0.30;
  const cx = w / 2, cy = h * 0.5;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';

  if (nyckel === 'somn') {
    /* måne och säng */
    ctx.fillStyle = GULD;
    ctx.beginPath(); ctx.arc(-s * 0.75, -s * 0.55, s * 0.42, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = LJUS;
    ctx.beginPath(); ctx.arc(-s * 0.55, -s * 0.68, s * 0.40, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = BLÅ;
    ctx.beginPath();
    ctx.roundRect(-s * 1.05, s * 0.15, s * 2.1, s * 0.55, s * 0.08); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.roundRect(-s * 0.85, -s * 0.05, s * 0.7, s * 0.28, s * 0.1); ctx.fill();
    ctx.beginPath(); ctx.arc(-s * 0.35, -s * 0.08, s * 0.18, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = MÖRK; ctx.lineWidth = s * 0.05;
    ctx.beginPath(); ctx.moveTo(s * 0.05, -s * 0.02); ctx.lineTo(s * 0.9, -s * 0.02);
    ctx.lineTo(s * 0.9, s * 0.15); ctx.stroke();
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath(); ctx.arc(s * (0.15 + i * 0.28), s * 0.06, s * 0.12, 0, Math.PI); ctx.stroke();
    }
  } else if (nyckel === 'mat') {
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(0, s * 0.12, s * 0.95, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#CFDDE4'; ctx.lineWidth = s * 0.06;
    ctx.beginPath(); ctx.arc(0, s * 0.12, s * 0.95, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = GULD;
    ctx.beginPath(); ctx.ellipse(-s * 0.3, s * 0.02, s * 0.3, s * 0.22, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = GRÖN;
    ctx.beginPath(); ctx.ellipse(s * 0.2, s * 0.12, s * 0.32, s * 0.24, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = RÖD;
    ctx.beginPath(); ctx.arc(s * 0.45, -s * 0.22, s * 0.18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-s * 0.62, -s * 0.4, s * 0.16, 0, Math.PI * 2); ctx.fill();
  } else if (nyckel === 'rorelse') {
    /* springande figur */
    ctx.fillStyle = BLÅ;
    ctx.beginPath(); ctx.arc(0, -s * 0.75, s * 0.22, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = BLÅ; ctx.lineWidth = s * 0.2;
    ctx.beginPath(); ctx.moveTo(0, -s * 0.5); ctx.lineTo(-s * 0.05, s * 0.15); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -s * 0.4); ctx.lineTo(-s * 0.55, -s * 0.1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -s * 0.4); ctx.lineTo(s * 0.5, -s * 0.55); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s * 0.05, s * 0.15); ctx.lineTo(-s * 0.55, s * 0.85); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s * 0.05, s * 0.15); ctx.lineTo(s * 0.45, s * 0.7); ctx.stroke();
    ctx.strokeStyle = GULD; ctx.lineWidth = s * 0.09;
    ctx.beginPath(); ctx.moveTo(-s * 0.95, s * 0.9); ctx.lineTo(-s * 0.55, s * 0.9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s * 0.8, s * 0.75); ctx.lineTo(-s * 0.8, s * 1.05); ctx.stroke();
  } else if (nyckel === 'vatten') {
    ctx.fillStyle = '#D7EAF2';
    ctx.beginPath();
    ctx.moveTo(-s * 0.55, -s * 0.9); ctx.lineTo(s * 0.55, -s * 0.9);
    ctx.lineTo(s * 0.38, s * 0.95); ctx.lineTo(-s * 0.38, s * 0.95); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = BLÅ; ctx.lineWidth = s * 0.07; ctx.stroke();
    ctx.fillStyle = '#9CC9DC';
    ctx.beginPath();
    ctx.moveTo(-s * 0.48, -s * 0.15); ctx.lineTo(s * 0.48, -s * 0.15);
    ctx.lineTo(s * 0.33, s * 0.87); ctx.lineTo(-s * 0.33, s * 0.87); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(-s * 0.2, -s * 0.5, s * 0.08, s * 0.3, 0.15, 0, Math.PI * 2); ctx.fill();
  } else if (nyckel === 'mobil') {
    ctx.fillStyle = '#33414A';
    ctx.beginPath(); ctx.roundRect(-s * 0.5, -s * 0.95, s * 1.0, s * 1.9, s * 0.18); ctx.fill();
    ctx.fillStyle = '#BFE0EE';
    ctx.beginPath(); ctx.roundRect(-s * 0.4, -s * 0.78, s * 0.8, s * 1.5, s * 0.08); ctx.fill();
    ctx.fillStyle = GULD;
    ctx.beginPath(); ctx.arc(-s * 0.1, -s * 0.3, s * 0.24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#BFE0EE';
    ctx.beginPath(); ctx.arc(s * 0.06, -s * 0.42, s * 0.22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath(); ctx.arc(-s * 0.18 + i * s * 0.18, s * 0.42, s * 0.05, 0, Math.PI * 2); ctx.fill();
    }
  } else if (nyckel === 'hjarna') {
    ctx.fillStyle = '#E7A98F';
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.95, s * 0.78, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#B9745C'; ctx.lineWidth = s * 0.09;
    ctx.beginPath(); ctx.moveTo(0, -s * 0.72); ctx.lineTo(0, s * 0.72); ctx.stroke();
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath(); ctx.arc(-s * 0.45, -s * 0.35 + i * s * 0.35, s * 0.22, -0.9, 0.9); ctx.stroke();
      ctx.beginPath(); ctx.arc(s * 0.45, -s * 0.35 + i * s * 0.35, s * 0.22, Math.PI - 0.9, Math.PI + 0.9); ctx.stroke();
    }
  } else if (nyckel === 'hjarta') {
    ctx.fillStyle = RÖD;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.8);
    ctx.bezierCurveTo(-s * 1.3, -s * 0.15, -s * 0.55, -s * 1.0, 0, -s * 0.35);
    ctx.bezierCurveTo(s * 0.55, -s * 1.0, s * 1.3, -s * 0.15, 0, s * 0.8);
    ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = s * 0.1;
    ctx.beginPath();
    ctx.moveTo(-s * 0.7, s * 0.02); ctx.lineTo(-s * 0.25, s * 0.02);
    ctx.lineTo(-s * 0.05, -s * 0.3); ctx.lineTo(s * 0.15, s * 0.3);
    ctx.lineTo(s * 0.3, s * 0.02); ctx.lineTo(s * 0.7, s * 0.02); ctx.stroke();
  } else if (nyckel === 'stress') {
    ctx.fillStyle = HUD;
    ctx.beginPath(); ctx.arc(0, -s * 0.45, s * 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = BLÅ;
    ctx.beginPath(); ctx.roundRect(-s * 0.45, -s * 0.1, s * 0.9, s * 0.95, s * 0.25); ctx.fill();
    ctx.strokeStyle = MÖRK; ctx.lineWidth = s * 0.06;
    ctx.beginPath(); ctx.moveTo(-s * 0.15, -s * 0.55); ctx.lineTo(-s * 0.05, -s * 0.45); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s * 0.15, -s * 0.55); ctx.lineTo(s * 0.05, -s * 0.45); ctx.stroke();
    ctx.fillStyle = GULD;
    ctx.beginPath();
    ctx.moveTo(s * 0.7, -s * 0.85); ctx.lineTo(s * 0.95, -s * 0.25);
    ctx.lineTo(s * 0.78, -s * 0.25); ctx.lineTo(s * 1.0, s * 0.3);
    ctx.lineTo(s * 0.55, -s * 0.15); ctx.lineTo(s * 0.75, -s * 0.15); ctx.closePath(); ctx.fill();
  } else if (nyckel === 'lungor') {
    ctx.fillStyle = '#E7A98F';
    ctx.beginPath(); ctx.roundRect(-s * 0.1, -s * 0.9, s * 0.2, s * 0.7, s * 0.08); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-s * 0.48, s * 0.1, s * 0.42, s * 0.68, 0.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(s * 0.48, s * 0.1, s * 0.42, s * 0.68, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#B9745C'; ctx.lineWidth = s * 0.05;
    ctx.beginPath(); ctx.moveTo(-s * 0.1, -s * 0.3); ctx.lineTo(-s * 0.45, -s * 0.05); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s * 0.1, -s * 0.3); ctx.lineTo(s * 0.45, -s * 0.05); ctx.stroke();
    ctx.fillStyle = '#7A5B4A';
    ctx.beginPath(); ctx.roundRect(-s * 0.04, s * 0.35, s * 0.08, s * 0.55, s * 0.03); ctx.fill();
  } else if (nyckel === 'lever') {
    ctx.fillStyle = '#8C5A44';
    ctx.beginPath();
    ctx.moveTo(-s * 0.9, -s * 0.25);
    ctx.quadraticCurveTo(0, -s * 0.75, s * 0.95, -s * 0.2);
    ctx.quadraticCurveTo(s * 0.55, s * 0.55, 0, s * 0.45);
    ctx.quadraticCurveTo(-s * 0.7, s * 0.35, -s * 0.9, -s * 0.25);
    ctx.fill();
    ctx.strokeStyle = '#6A4232'; ctx.lineWidth = s * 0.05;
    ctx.beginPath(); ctx.moveTo(-s * 0.1, -s * 0.4); ctx.lineTo(-s * 0.05, s * 0.35); ctx.stroke();
  } else if (nyckel === 'samtal') {
    ctx.fillStyle = BLÅ;
    ctx.beginPath(); ctx.roundRect(-s * 1.0, -s * 0.8, s * 1.1, s * 0.8, s * 0.18); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-s * 0.75, 0); ctx.lineTo(-s * 0.9, s * 0.35); ctx.lineTo(-s * 0.45, 0); ctx.fill();
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath(); ctx.arc(-s * 0.72 + i * s * 0.26, -s * 0.4, s * 0.06, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = GULD;
    ctx.beginPath(); ctx.roundRect(-s * 0.1, -s * 0.15, s * 1.1, s * 0.8, s * 0.18); ctx.fill();
    ctx.beginPath(); ctx.moveTo(s * 0.75, s * 0.65); ctx.lineTo(s * 0.9, s * 1.0); ctx.lineTo(s * 0.45, s * 0.65); ctx.fill();
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath(); ctx.arc(s * 0.2 + i * s * 0.26, s * 0.25, s * 0.06, 0, Math.PI * 2); ctx.fill();
    }
  } else if (nyckel === 'stod') {
    ctx.fillStyle = HUD;
    ctx.beginPath(); ctx.roundRect(-s * 0.85, s * 0.1, s * 1.7, s * 0.55, s * 0.2); ctx.fill();
    ctx.fillStyle = RÖD;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.05);
    ctx.bezierCurveTo(-s * 0.85, -s * 0.45, -s * 0.35, -s * 0.95, 0, -s * 0.5);
    ctx.bezierCurveTo(s * 0.35, -s * 0.95, s * 0.85, -s * 0.45, 0, s * 0.05);
    ctx.fill();
    ctx.fillStyle = GULD;
    ctx.beginPath(); ctx.arc(0, -s * 0.95, s * 0.16, 0, Math.PI * 2); ctx.fill();
  } else {
    /* samhälle: tre hus */
    ctx.fillStyle = BLÅ;
    ctx.beginPath(); ctx.roundRect(-s * 0.95, -s * 0.2, s * 0.6, s * 0.9, s * 0.05); ctx.fill();
    ctx.beginPath(); ctx.roundRect(s * 0.35, -s * 0.2, s * 0.6, s * 0.9, s * 0.05); ctx.fill();
    ctx.fillStyle = GULD;
    ctx.beginPath();
    ctx.moveTo(-s * 1.1, -s * 0.2); ctx.lineTo(-s * 0.65, -s * 0.8); ctx.lineTo(-s * 0.2, -s * 0.2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#C9A24A';
    ctx.beginPath();
    ctx.moveTo(s * 0.2, -s * 0.2); ctx.lineTo(s * 0.65, -s * 0.8); ctx.lineTo(s * 1.1, -s * 0.2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 2; i += 1) {
      ctx.fillRect(-s * 0.78 + i * s * 0.3, s * 0.05, s * 0.16, s * 0.18);
      ctx.fillRect(s * 0.5 + i * s * 0.3, s * 0.05, s * 0.16, s * 0.18);
    }
  }
  ctx.restore();
}

function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function rita(w, h) {
  const u = uppgift();
  ritaBild(w, h, u ? u.bild : 'samhalle');
}

/* ---------- uppgiftsflöde ---------- */
function blanda(alts) {
  const a = alts.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  const first = alts.findIndex(function (x) { return x.ratt; });
  if (a[0] && a[0].ratt && first === 0 && a[1] && !a[1].ratt) a.push(a.shift());
  return a;
}

function visaPrickar() {
  const p = $('#prickar');
  p.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i) i.className = 'gjord';
    if (k === S.i) i.className = 'nu';
    p.appendChild(i);
  });
}

function byggSvar() {
  const wrap = $('#svar');
  wrap.innerHTML = '';
  ACC = blanda(D.alternativ(uppgift()));
  ACC.forEach(function (alt, idx) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svarKnapp';
    b.style.borderTopColor = alt.farg;
    b.textContent = alt.t;
    b.setAttribute('aria-label', 'Svar ' + alt.t);
    b.dataset.idx = String(idx);
    b.addEventListener('click', function () { svara(idx); });
    wrap.appendChild(b);
  });
}

function startaBild(tyst) {
  S.klar = false;
  S.fel = 0;
  clearTimeout(duckTimer);
  duckTimer = null;
  const u = uppgift();
  $('#fragText').textContent = D.fraga(u);
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker'); kk.className = 'hopp';
  setTimeout(function () { kk.className = ''; }, 300);
  visaPrickar();
  byggSvar();
  layout();
  if (!tyst) tala(D.fraga(u));
}

function startaNiva(nr, tyst) {
  S.niva = nr;
  S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function svara(idx) {
  if (S.klar) return;
  const alt = ACC[idx];
  const btn = $('#svar').children[idx];
  if (alt.ratt) {
    S.klar = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    S.samling += 1;
    layout();
    const txt = D.bra(uppgift());
    $('#svarText').textContent = txt;
    $('#svarText').className = 'ratt';
    btn.classList.add('ratt');
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(txt);
    skicka('round_done', Math.round((S.samling / (D.nivaer.length * D.FIGURER)) * 100));
    visaPrickar();
    stegaVidare(1600);
    return;
  }
  S.fel += 1;
  if (btn) btn.classList.add('felval');
  if (S.fel === 1) {
    const txt = D.fel1(niva());
    $('#svarText').textContent = txt;
    $('#svarText').className = '';
    tala(txt);
    return;
  }
  S.klar = true;
  const txt = D.fel2(uppgift());
  $('#svarText').textContent = txt;
  $('#svarText').className = '';
  tala(txt);
  skicka('hint');
  ACC.forEach(function (a, i2) {
    const b = $('#svar').children[i2];
    if (!b) return;
    b.disabled = true;
    if (a.ratt) b.classList.add('pulse');
  });
  stegaVidare(1900);
}

function stegaVidare(extra) {
  duckTimer = setTimeout(function () {
    if ($('#spel').hidden || !S.klar) return;
    S.i += 1;
    if (S.i >= niva().uppgifter.length) return klartNiva();
    startaBild();
  }, extra);
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' +
    (D.nivaer.length * D.FIGURER) + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

/* ---------- start ---------- */
function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk');
  ctx = duk.getContext('2d');
  scen = $('#scen');
  $('#kotte').innerHTML = kotten('glad');
  $('#startkotte').innerHTML = kotten('glad');

  $('#spela').addEventListener('click', starta);

  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length, true);
  });

  $('#rutaKnapp').addEventListener('click', function () {
    const n2 = S.niva + 1;
    if (n2 >= D.nivaer.length) {
      S.stjarnor = [0, 0, 0];
      S.samling = 0;
      startaNiva(0, true);
    } else {
      startaNiva(n2, true);
    }
  });

  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', String(S.ljud));
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) {
      if (window.__rostStopp) window.__rostStopp();
      skicka('sound_off');
    }
  });

  document.addEventListener('keydown', function (ev) {
    if ($('#spel').hidden) return;
    if (ev.key >= '1' && ev.key <= '3') {
      const b = $('#svar').children[Number(ev.key) - 1];
      if (b && !b.disabled) b.click();
      ev.preventDefault();
    }
    if (ev.key === 'Enter' && !$('#ruta').hidden) { $('#rutaKnapp').click(); ev.preventDefault(); }
  });

  window.addEventListener('resize', function () { if (!$('#spel').hidden) layout(); });

  window.__game = {
    S: S, starta: starta, startaNiva: startaNiva, niva: niva,
    uppgift: uppgift, svara: svara, ACC: function () { return ACC; },
    kotten: kotten, D: D, rita: rita
  };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
