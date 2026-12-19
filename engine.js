/* SVALE AGAINST HUMANITY — engine.js
   Le regole, separate dalla grafica. Le usa solo il padrone di casa, unico arbitro:
   gli altri telefoni mandano intenzioni, lui le valida qui e pubblica lo stato.
   Niente DOM, niente rete: funzioni pure su un oggetto G salvabile in JSON. */
(function(){
const HAND = 10, MAXP = 12, BLANK = /_{3,}/g;
const REACT = ['💀', '😈', '🤭', '😂', '🙈'];
const rnd = n => { const a = new Uint32Array(1), lim = Math.floor(0x100000000 / n) * n; do { crypto.getRandomValues(a) } while (a[0] >= lim); return a[0] % n };
const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]] } return a };
const sid = () => { const a = new Uint32Array(2); crypto.getRandomValues(a); return a[0].toString(36) + a[1].toString(36) };

const DEFSET = {packs: ['compagnia', 'originale', 'classico', 'piccante', 'hard', 'storia', 'meme', 'funerale', 'natale', 'sud', 'assurdo', 'gruppo'], goal: 7, rounds: 0, devil: true, timer: 0, swap: 1, jolly: true};

/* ---------- frasi: domanda + risposte, con le risposte evidenziate ---------- */
const cap = s => s ? s.charAt(0).toLocaleUpperCase('it') + s.slice(1) : s;
const slots = t => Math.max(1, Math.min(2, (String(t).match(BLANK) || []).length));
function compose(q, ans){
  const seg = String(q).split(BLANK), out = [];
  seg.forEach((s, i) => {
    if (s) out.push({t: s});
    if (i < seg.length - 1) {
      let a = String(ans[i] ?? '____').trim();
      const before = out.map(x => x.t).join(''), after = seg[i + 1] || '';
      if (!before.trim() || /[.!?:»"]\s*$/.test(before)) a = cap(a);
      if (/^\s*[.!?,;:]/.test(after)) a = a.replace(/[.!?]+$/, '');
      out.push({t: a, a: 1});
    }
  });
  return out;
}
const plain = parts => parts.map(p => p.t).join('');

/* ---------- partita ---------- */
function create(set){ return {v: 1, phase: 'lobby', set: Object.assign({}, DEFSET, set || {}), players: [], hands: {}, devil: 0, round: 0, judge: null, q: null, subs: {}, sents: null, ri: 0, win: null, hist: [], rx: [], rxN: 0, usedA: [], usedQ: [], deadline: 0, over: false, game: 1, lastRx: {}} }
const P = (G, id) => G.players.find(p => p.id === id);
const humans = G => G.players.filter(p => !p.left);
const isGone = (G, p, now, grace) => p.left || (!p.on && now - (p.offAt || 0) > grace);
const present = (G, now, grace) => G.players.filter(p => p.from <= G.round && !isGone(G, p, now, grace));

function join(G, L, o, now){
  let p = P(G, o.id);
  if (p) { p.n = o.n; p.e = o.e; if (!p.on || p.left) { p.on = true; p.left = false } return {ok: true, back: true} }
  if (humans(G).length >= MAXP) return {ok: false, err: 'Stanza piena: massimo 12 giocatori'};
  p = {id: o.id, n: o.n, e: o.e, sc: 0, from: G.phase === 'lobby' || G.phase === 'end' ? 1 : G.round + 1, left: false, on: true, offAt: 0, jl: G.set.jolly ? 3 : 0, gold: 0, sw: false, k: o.k || ''};
  G.players.push(p);
  if (G.phase !== 'lobby' && G.phase !== 'end') deal(G, L, p.id);
  return {ok: true, fresh: true};
}
function setOnline(G, id, on, now){ const p = P(G, id); if (!p || p.on === on) return; p.on = on; if (!on) p.offAt = now }

/* mazzo: le carte uscite non tornano finché non è finito */
function draw(G, pool, usedKey, n, busy){
  const out = []; let used = new Set(G[usedKey]), reshuffled = false;
  for (let i = 0; i < n; i++) {
    let free = pool.filter(k => !used.has(k) && !busy.has(k) && !out.includes(k));
    if (!free.length) { used = new Set(); reshuffled = true; free = pool.filter(k => !busy.has(k) && !out.includes(k)) }
    if (!free.length) break;
    const k = free[rnd(free.length)]; out.push(k); used.add(k);
  }
  G[usedKey] = [...used];
  if (reshuffled) G.reshuffled = (G.reshuffled || 0) + 1;
  return out;
}
const inHands = G => { const s = new Set(); for (const id in G.hands) for (const k of G.hands[id]) s.add(k); return s };
function deal(G, L, id){ const h = G.hands[id] || (G.hands[id] = []); h.splice(0, h.length, ...h.filter(k => k in L.A)); if (h.length < HAND) h.push(...draw(G, L.poolA, 'usedA', HAND - h.length, inHands(G))) }

function start(G, L, now){
  const ps = humans(G);
  if (ps.length < 3) return {ok: false, err: 'Servono almeno 3 giocatori'};
  if (!L.poolQ.length || L.poolA.length < 20) return {ok: false, err: 'Scegli almeno un pacchetto con abbastanza carte'};
  G.players = ps; G.players.forEach(p => { p.sc = 0; p.from = 1; p.jl = G.set.jolly ? 3 : 0; p.gold = 0; p.sw = false });
  G.goldRound = G.set.jolly ? 2 + rnd(4) : 0;          // il jolly oro arriva una sola volta, in un round a caso tra il 2 e il 5
  G.hands = {}; G.devil = 0; G.round = 0; G.judge = null; G.hist = []; G.rx = []; G.over = false; G.win = null; G.sents = null; G.subs = {};
  for (const p of G.players) deal(G, L, p.id);
  nextRound(G, L, now, Infinity);
  return {ok: true, fx: ['start']};
}
function nextJudge(G, now, grace, after){
  const n = G.players.length, i0 = Math.max(-1, G.players.findIndex(p => p.id === after));
  for (let s = 1; s <= n; s++) { const p = G.players[(i0 + s + n) % n]; if (p.id !== after && p.from <= G.round && !isGone(G, p, now, grace)) return p.id }
  return null;
}
function nextRound(G, L, now, grace){
  G.round++;
  G.judge = nextJudge(G, now, grace, G.judge) || G.judge;
  const [q] = draw(G, L.poolQ, 'usedQ', 1, new Set());
  G.q = {k: q, t: L.Q[q].t, s: L.Q[q].s};
  G.subs = {}; G.sents = null; G.ri = 0; G.win = null; G.rx = [];
  G.deadline = G.set.timer ? now + G.set.timer * 1000 : 0;
  G.phase = 'play';
  if (G.goldRound && G.round >= G.goldRound) { const c = present(G, now, grace).filter(p => p.id !== G.judge); if (c.length) { c[rnd(c.length)].gold = 1; G.goldRound = 0 } }
}
const pending = (G, now, grace) => present(G, now, grace).filter(p => p.id !== G.judge && !G.subs[p.id]);
function ready(G, now, grace){ const hs = Object.keys(G.subs).length; return !pending(G, now, grace).length && hs >= 1 && hs + (G.set.devil ? 1 : 0) >= 2 }
function toJudge(G, L){
  const list = Object.entries(G.subs).map(([o, s]) => ({id: sid(), o, a: s.a, rx: 0}));
  if (G.set.devil) { const ks = draw(G, L.poolA, 'usedA', G.q.s, inHands(G)); list.push({id: sid(), o: 'devil', a: ks.map(k => L.A[k]), rx: 0}) }
  G.sents = shuf(list); G.ri = 0; G.phase = 'judge'; G.deadline = 0;
}
/* giocata a caso per chi non fa in tempo col timer */
function autoPlay(G, L, id){ const h = G.hands[id] || []; if (h.length < G.q.s) return; const ks = shuf(h.slice()).slice(0, G.q.s); G.subs[id] = {a: ks.map(k => L.A[k]), auto: true}; G.hands[id] = h.filter(k => !ks.includes(k)) }

function reveal(G, L, s, now){
  G.win = s.id; G.phase = 'reveal'; G.revAt = now;
  const p = s.o === 'devil' ? null : P(G, s.o);
  if (p) p.sc++; else G.devil++;
  G.hist.push({r: G.round, q: G.q.t, a: s.a, o: s.o, n: p ? p.n : 'Il Diavolo', e: p ? p.e : '😈', j: G.judge, rx: s.rx});
  for (const x of G.players) if (!x.left) deal(G, L, x.id);
  const top = Math.max(G.devil, ...G.players.map(x => x.sc));
  G.over = top >= G.set.goal || (G.set.rounds > 0 && G.round >= G.set.rounds);
}
function giveBack(G, id){ const s = G.subs[id]; if (!s) return; const p = P(G, id); for (let i = 0; i < s.a.length; i++) { if (s.k && s.k[i]) G.hands[id].push(s.k[i]); else if (p && s.j && s.j[i]) p.gold++ } delete G.subs[id] }

function act(G, L, id, it, now, grace){
  const p = P(G, id), fx = [];
  const no = err => ({ok: false, err});
  if (!p || !it || typeof it !== 'object') return no('?');
  switch (it.t) {
    case 'play': {
      if (G.phase !== 'play') return no('Non è il momento');
      if (id === G.judge) return no('Sei il Giudice');
      if (p.from > G.round) return no('Giochi dal prossimo round');
      if (G.subs[id]) return no('Hai già giocato');
      const c = Array.isArray(it.c) ? it.c : [];
      if (c.length !== G.q.s) return no('Servono ' + G.q.s + ' carte');
      const h = G.hands[id] || [], ks = [], a = [], j = [];
      let nj = 0;
      for (const x of c) {
        if (typeof x === 'string') { if (!h.includes(x) || ks.includes(x)) return no('Carta non tua'); ks.push(x); a.push(L.A[x]); j.push(0) }
        else if (x && typeof x.j === 'string') { const t = x.j.replace(/\s+/g, ' ').trim().slice(0, 60); if (!t) return no('Jolly vuoto'); nj++; ks.push(null); a.push(t); j.push(1) }
        else return no('?');
      }
      if (nj > p.gold) return no('Non hai il jolly oro');
      p.gold -= nj; G.hands[id] = h.filter(k => !ks.includes(k));
      G.subs[id] = {a, k: ks, j};
      fx.push('played');
      if (ready(G, now, grace)) { toJudge(G, L); fx.push('judge') }
      break }
    case 'swap': {
      if (!G.set.swap && G.set.swap !== 0) return no('Cambio mano disattivato');
      if (G.set.swap === 'off') return no('Cambio mano disattivato');
      if (p.sw) return no('Hai già cambiato mano');
      if (G.phase !== 'play' && G.phase !== 'reveal') return no('Non è il momento');
      if (G.phase === 'play' && G.subs[id]) return no('Hai già giocato');
      const cost = +G.set.swap || 0;
      if (p.sc < cost) return no('Ti serve almeno ' + cost + ' 💀');
      p.sc -= cost; p.sw = true; G.hands[id] = []; deal(G, L, id); fx.push('swap');
      break }
    case 'redraw': {
      /* jolly: butti una carta della mano e ne peschi un'altra dal mazzo */
      if (p.jl < 1) return no('Cambi carta finiti');
      if (G.phase !== 'play' && G.phase !== 'reveal') return no('Non è il momento');
      if (G.phase === 'play' && G.subs[id]) return no('Hai già giocato');
      const h = G.hands[id] || [];
      if (!h.includes(it.k)) return no('Carta non tua');
      const [nk] = draw(G, L.poolA, 'usedA', 1, inHands(G)); if (!nk) return no('Mazzo vuoto');
      h[h.indexOf(it.k)] = nk; p.jl--; fx.push('redraw');
      break }
    case 'read': {
      if (G.phase !== 'judge' || id !== G.judge) return no('Solo il Giudice');
      G.ri = Math.max(0, Math.min(G.sents.length, +it.i | 0)); fx.push('read');
      break }
    case 'pick': {
      if (G.phase !== 'judge' || id !== G.judge) return no('Solo il Giudice');
      const s = G.sents.find(x => x.id === it.s); if (!s) return no('?');
      reveal(G, L, s, now); fx.push(s.o === 'devil' ? 'devil' : 'win');
      break }
    case 'next': {
      if (G.phase !== 'reveal') return no('Non è il momento');
      if (id !== G.judge && id !== 'h') return no('Lo decide il Giudice');
      if (G.over) { G.phase = 'end'; fx.push('end') } else { nextRound(G, L, now, grace); fx.push('round') }
      break }
    case 'react': {
      if (!REACT.includes(it.e)) return no('?');
      if (G.phase !== 'judge' && G.phase !== 'reveal') return no('Solo durante la lettura');
      if (now - (G.lastRx[id] || 0) < 300) return no('Piano!');
      G.lastRx[id] = now;
      G.rx.push({i: ++G.rxN, e: it.e, p: id}); if (G.rx.length > 24) G.rx.shift();
      if (G.phase === 'judge' && G.sents[G.ri]) G.sents[G.ri].rx++;
      if (G.phase === 'reveal') { const s = G.sents.find(x => x.id === G.win); if (s) s.rx++; const h = G.hist[G.hist.length - 1]; if (h) h.rx++ }
      fx.push('react');
      break }
    case 'leave': {
      p.left = true; p.on = false; p.offAt = now; fx.push('left');
      break }
    default: return no('?');
  }
  const more = tick(G, L, now, grace); fx.push(...more);
  return {ok: true, fx};
}

/* ogni secondo: timer, Giudice sparito, giocatori spariti */
function tick(G, L, now, grace){
  const fx = [];
  if (G.phase !== 'play' && G.phase !== 'judge') return fx;
  const j = P(G, G.judge);
  if (!j || isGone(G, j, now, grace)) {
    const nj = nextJudge(G, now, grace, G.judge);
    if (nj) {
      giveBack(G, nj);
      if (G.phase === 'judge') { G.sents = G.sents.filter(s => s.o !== nj); G.ri = 0; if (G.sents.length < 2) { G.phase = 'play'; G.sents = null; G.deadline = 0 } }
      G.judge = nj; fx.push('judge-changed');
    }
  }
  if (G.phase === 'play') {
    if (G.deadline && now >= G.deadline) { for (const p of pending(G, now, grace)) autoPlay(G, L, p.id); G.deadline = 0; fx.push('timeout') }
    if (ready(G, now, grace)) { toJudge(G, L); fx.push('judge') }
  }
  return fx;
}

/* ---------- viste: pubblica (in chiaro su MQTT) e privata (cifrata per un solo telefono) ---------- */
function stats(G){
  const ps = G.players.filter(p => !p.left || p.sc);
  const top = Math.max(G.devil, ...ps.map(p => p.sc));
  const best = G.hist.filter(h => h.rx > 0).sort((a, b) => b.rx - a.rx || b.r - a.r)[0] || null;
  return {
    winners: ps.filter(p => p.sc === top && top > 0).map(p => p.id).concat(G.set.devil && G.devil === top && top > 0 ? ['devil'] : []),
    best, saints: ps.filter(p => !p.sc).map(p => p.id),
    damned: top > 0 ? ps.filter(p => p.sc === top).map(p => p.id) : []
  };
}
function publicView(G, now, grace){
  const pv = {ph: G.phase, rd: G.round, j: G.judge, set: G.set, game: G.game, over: G.over,
    ps: G.players.filter(p => !p.left || G.phase !== 'lobby').map(p => ({id: p.id, n: p.n, e: p.e, sc: p.sc, on: !isGone(G, p, now, grace) && p.on, l: p.left ? 1 : 0, w: G.phase !== 'lobby' && p.from > G.round ? 1 : 0, pl: G.subs[p.id] ? 1 : 0})),
    dv: G.set.devil ? G.devil : null,
    hist: G.hist.map(h => ({r: h.r, q: h.q, a: h.a, n: h.n, e: h.e, o: h.o, rx: h.rx})),
    rx: G.rx.slice(-12)};
  if (G.q && G.phase !== 'lobby') pv.q = {t: G.q.t, s: G.q.s};
  if (G.phase === 'play') { pv.left = G.deadline ? Math.max(0, G.deadline - now) : 0; pv.tot = G.set.timer * 1000 }
  if (G.sents && (G.phase === 'judge' || G.phase === 'reveal')) { pv.sents = G.sents.map(s => ({id: s.id, a: s.a})); pv.ri = G.ri }
  if (G.phase === 'reveal') { const s = G.sents.find(x => x.id === G.win), h = G.hist[G.hist.length - 1]; pv.win = {id: s.id, a: s.a, o: s.o, n: h.n, e: h.e, rx: s.rx} }
  if (G.phase === 'end') pv.end = stats(G);
  return pv;
}
function privateView(G, L, id){
  const p = P(G, id); if (!p) return null;
  const s = G.subs[id];
  return {h: (G.hands[id] || []).map(k => [k, L.A[k]]).filter(x => x[1]), jl: p.jl, gold: p.gold, sw: p.sw, my: s ? s.a : null, ms: G.sents ? (G.sents.find(x => x.o === id) || {}).id || null : null};
}
/* fine partita -> di nuovo in sala d'attesa con gli stessi giocatori */
function backToLobby(G){ G.phase = 'lobby'; G.round = 0; G.judge = null; G.q = null; G.subs = {}; G.sents = null; G.win = null; G.hist = []; G.rx = []; G.over = false; G.devil = 0; G.game++; G.players = G.players.filter(p => !p.left); G.players.forEach(p => { p.sc = 0; p.from = 1 }); G.hands = {} }
function kick(G, id){ G.players = G.players.filter(p => p.id !== id); delete G.hands[id]; delete G.subs[id] }

/* libreria delle carte dai pacchetti scelti (+ quelle del gruppo) */
function library(cards, custom, packs){
  const L = {A: {}, Q: {}, poolA: [], poolQ: []};
  for (const pk of cards.packs) { if (!packs.includes(pk.id)) continue;
    (cards.q[pk.id] || []).forEach((t, i) => { const k = 'q.' + pk.id + '.' + i; L.Q[k] = {t, s: slots(t)}; L.poolQ.push(k) });
    (cards.a[pk.id] || []).forEach((t, i) => { const k = 'a.' + pk.id + '.' + i; L.A[k] = t; L.poolA.push(k) }) }
  if (packs.includes('gruppo') && custom) {
    for (const c of custom.q || []) { const k = 'q.g.' + c.id; L.Q[k] = {t: c.t, s: slots(c.t)}; L.poolQ.push(k) }
    for (const c of custom.a || []) { const k = 'a.g.' + c.id; L.A[k] = c.t; L.poolA.push(k) } }
  /* tutte le carte esistenti restano leggibili anche se il pacchetto viene tolto a metà */
  for (const pk of cards.packs) { (cards.a[pk.id] || []).forEach((t, i) => { const k = 'a.' + pk.id + '.' + i; if (!(k in L.A)) L.A[k] = t }) }
  return L;
}

window.Engine = {HAND, MAXP, REACT, DEFSET, cap, slots, compose, plain, create, join, setOnline, start, act, tick, publicView, privateView, backToLobby, kick, library, stats, isGone};
})();
