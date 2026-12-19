#!/usr/bin/env node
/* Controlla cards.js: numeri, doppioni, lunghezze, spazi vuoti.
   Uso: node tools/check_cards.js   (esce con errore se qualcosa non va) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'cards.js'), 'utf8');
const ctx = {window: {}}; vm.runInNewContext(src, ctx);
const C = ctx.window.SAH_CARDS, err = [], words = s => s.trim().split(/\s+/).length, norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
const WANT = {q: 441, q2: 68, a: 1663};
let nq = 0, nq2 = 0, na = 0; const seen = new Map();
for (const p of C.packs) {
  const q = C.q[p.id] || [], a = C.a[p.id] || [];
  nq += q.length; na += a.length;
  for (const t of q) {
    const b = (t.match(/_{3,}/g) || []).length;
    if (b < 1 || b > 2) err.push(`[${p.id}] domanda con ${b} spazi: ${t}`);
    if (b === 2) nq2++;
    if (words(t.replace(/_{3,}/g, 'X')) > 20) err.push(`[${p.id}] domanda oltre 20 parole: ${t}`);
    if (/_{3,}/.test(t) && /____[^\s.,?!:;"»')]/.test(t)) err.push(`[${p.id}] spazio attaccato a una lettera: ${t}`);
  }
  for (const t of a) {
    if (words(t) > 8) err.push(`[${p.id}] risposta oltre 8 parole: ${t}`);
    if (/[.]$/.test(t)) err.push(`[${p.id}] risposta con il punto finale: ${t}`);
    if (/_{3,}/.test(t)) err.push(`[${p.id}] risposta con uno spazio vuoto: ${t}`);
  }
  for (const [k, list] of [['q', q], ['a', a]]) for (const t of list) { const n = k + norm(t); if (seen.has(n)) err.push(`doppione: "${t}" (${seen.get(n)} e ${p.id})`); else seen.set(n, p.id) }
  console.log(`${p.e} ${p.n.padEnd(22)} domande ${String(q.length).padStart(3)} (doppie ${q.filter(t => (t.match(/_{3,}/g) || []).length === 2).length})   risposte ${a.length}`);
}
console.log(`TOTALE: domande ${nq} (di cui ${nq2} con due spazi), risposte ${na}`);
if (nq !== WANT.q) err.push(`servono ${WANT.q} domande, ce ne sono ${nq}`);
if (nq2 !== WANT.q2) err.push(`servono ${WANT.q2} domande a due spazi, ce ne sono ${nq2}`);
if (na !== WANT.a) err.push(`servono ${WANT.a} risposte, ce ne sono ${na}`);
if (err.length) { console.error('\n✗ ' + err.length + ' problemi:\n' + err.join('\n')); process.exit(1) }
console.log('✓ tutto a posto: numeri giusti, nessun doppione, lunghezze rispettate');
