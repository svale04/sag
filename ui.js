/* SVALE AGAINST HUMANITY — ui.js
   Pezzi di interfaccia copiati da Mr. Svale: memoria, caso, suoni, vibrazione, toast,
   coriandoli, overlay, fogli, temi, Wake Lock, avviso aggiornamenti, carta "tieni premuto", emoji. */
(function(){
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* memoria: localStorage con copia in RAM (il gioco funziona anche se lo storage è bloccato) */
const MEM = {};
const LS = {
  get(k, d){ if (k in MEM) return MEM[k]; try { const v = localStorage.getItem('sah.' + k); return MEM[k] = (v == null ? d : JSON.parse(v)) } catch (e) { return d } },
  set(k, v){ MEM[k] = v; try { localStorage.setItem('sah.' + k, JSON.stringify(v)) } catch (e) {} },
  del(k){ delete MEM[k]; try { localStorage.removeItem('sah.' + k) } catch (e) {} }
};
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* caso: sempre crypto.getRandomValues */
function rint(n){ const a = new Uint32Array(1), lim = Math.floor(0x100000000 / n) * n; do { crypto.getRandomValues(a) } while (a[0] >= lim); return a[0] % n }
function shuffle(arr){ for (let i = arr.length - 1; i > 0; i--) { const j = rint(i + 1); [arr[i], arr[j]] = [arr[j], arr[i]] } return arr }
const pick = a => a[rint(a.length)];
const uid = () => { const a = new Uint32Array(2); crypto.getRandomValues(a); return a[0].toString(36) + a[1].toString(36) };

/* impostazioni del telefono: tema, audio, vibrazione */
const SKINS = ['notte', 'pop', 'natale'];
const S = Object.assign({skin: 'notte', sound: true, vib: true}, LS.get('opt', {}));
if (!SKINS.includes(S.skin)) S.skin = 'notte';
const saveS = () => LS.set('opt', S);
function applySkin(){ document.body.dataset.skin = S.skin; const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = S.skin === 'notte' ? '#121214' : S.skin === 'natale' ? '#d4142f' : '#fff4e0' }

/* ---------- suoni Web Audio ---------- */
let AC = null;
function ac(){ try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC } catch (e) { return null } }
function tone(f, d, o = {}){ if (!S.sound) return; const a = ac(); if (!a) return; try { const t = a.currentTime + (o.at || 0), os = a.createOscillator(), g = a.createGain(); os.type = o.type || 'sine'; os.frequency.setValueAtTime(f, t); if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.v || .16, t + (o.att || .01)); g.gain.exponentialRampToValueAtTime(.0001, t + d); let out = os; if (o.lp) { const fl = a.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = o.lp; os.connect(fl); out = fl } out.connect(g).connect(a.destination); os.start(t); os.stop(t + d + .05) } catch (e) {} }
function noise(d, o = {}){ if (!S.sound) return; const a = ac(); if (!a) return; try { const n = Math.floor(a.sampleRate * d), buf = a.createBuffer(1, n, a.sampleRate), ch = buf.getChannelData(0); for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = a.createBufferSource(), g = a.createGain(); s.buffer = buf; g.gain.value = o.v || .2; let out = s; if (o.hp) { const fl = a.createBiquadFilter(); fl.type = 'highpass'; fl.frequency.value = o.hp; s.connect(fl); out = fl } out.connect(g).connect(a.destination); s.start(a.currentTime + (o.at || 0)) } catch (e) {} }
/* campana: parziali inarmoniche che si spengono piano */
function bell(f, at = 0, v = .18){ [[.5, 1], [1, .8], [1.19, .5], [1.56, .35], [2, .3], [2.51, .2], [3.01, .12]].forEach(([r, g], i) => tone(f * r, 3.4 - i * .3, {type: 'sine', v: v * g, at, att: .004})) }
/* organo: registri 8', 4', 2 2/3', 2' con attacco morbido */
function organ(fs, at, d){ for (const f of fs) [[1, .07], [2, .045], [3, .025], [4, .02]].forEach(([r, g]) => tone(f * r, d, {type: 'sine', v: g, at, att: .08})) }
const SFX = {
  tick(){ tone(1400, .03, {type: 'square', v: .04}) },
  pop(){ tone(880, .08, {type: 'sine', v: .08}) },
  sel(){ tone(660, .06, {type: 'triangle', v: .09}); tone(990, .08, {type: 'triangle', v: .07, at: .05}) },
  turn(){ tone(520, .1, {type: 'triangle'}); tone(780, .16, {type: 'triangle', at: .08}) },
  flip(){ noise(.09, {v: .22, hp: 1800}); tone(900, .07, {type: 'triangle', v: .06, to: 500, at: .03}) },
  play(){ noise(.12, {v: .25, hp: 900}); tone(240, .14, {type: 'square', v: .06, to: 120, at: .05}) },
  stamp(){ tone(140, .25, {type: 'square', v: .22, to: 50}); noise(.18, {v: .35}) },
  buzz(){ tone(150, .55, {type: 'sawtooth', v: .18, to: 80}) },
  knell(){ bell(196, 0); bell(196, 1.25, .14); bell(196, 2.5, .1) },             // campana a morto
  laugh(){ [0, 1, 2, 3, 4, 5].forEach(i => { const f = 250 - i * 16; tone(f, .13, {type: 'sawtooth', v: .14, at: i * .15, lp: 1100, to: f * .8}); tone(f * 2.02, .1, {type: 'sawtooth', v: .05, at: i * .15 + .01, lp: 1600}) }); tone(95, .9, {type: 'sawtooth', v: .1, at: .9, lp: 600}) },
  organ(){ organ([261.6, 329.6, 392, 523.3], 0, 1.1); organ([349.2, 440, 523.3, 698.5], 1, 1.1); organ([261.6, 329.6, 392, 523.3], 2, 2.2) },   // cadenza "Amen"
  fanfare(){ [523, 659, 784, 1047].forEach((f, i) => tone(f, .28, {type: 'triangle', at: i * .12})); tone(1047, .7, {type: 'triangle', v: .14, at: .5}) },
  sad(){ [392, 370, 349, 330].forEach((f, i) => tone(f, i < 3 ? .3 : .8, {type: 'triangle', v: .13, at: i * .3})) }
};
function vibrate(p){ if (!S.vib || (navigator.userActivation && !navigator.userActivation.hasBeenActive)) return; try { navigator.vibrate && navigator.vibrate(p) } catch (e) {} }
function toast(msg){ const box = $('#toasts'); box.querySelectorAll('.toast').forEach((o, i, l) => { if (i < l.length - 1) o.remove() }); const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; box.append(t); setTimeout(() => t.remove(), 3600) }

/* ---------- coriandoli ---------- */
let cv, cx, parts = [], raf = 0;
function confetti(n){ if (RM) return; cv = cv || $('#fx'); cx = cx || cv.getContext('2d'); cv.width = innerWidth; cv.height = innerHeight; const cs = getComputedStyle(document.body), cols = ['--c1', '--c2', '--c3', '--c4', '--c5'].map(v => cs.getPropertyValue(v).trim() || '#ffd23f');
  for (let i = 0; i < n; i++) parts.push({x: cv.width * (.2 + Math.random() * .6), y: cv.height * (.25 + Math.random() * .2), vx: (Math.random() - .5) * 16, vy: -Math.random() * 17 - 4, r: Math.random() * 7 + 5, c: cols[i % cols.length], a: Math.random() * 6, va: (Math.random() - .5) * .35, l: 180 + Math.random() * 90});
  if (!raf) raf = requestAnimationFrame(tickFx) }
function tickFx(){ cx.clearRect(0, 0, cv.width, cv.height); parts = parts.filter(p => p.l-- > 0 && p.y < cv.height + 30); for (const p of parts) { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); cx.restore() } raf = parts.length ? requestAnimationFrame(tickFx) : 0 }

/* ---------- overlay e fogli ---------- */
function overlay(html, ms, cls = ''){ return new Promise(res => { const o = $('#ov'); let d = false; o.className = 'ov show ' + cls; o.innerHTML = html; const done = () => { if (d) return; d = true; o.className = 'ov'; o.innerHTML = ''; o.onclick = null; res() }; o.onclick = done; setTimeout(done, RM ? Math.min(ms, 1200) : ms) }) }
let onClose = null;
function openSheet(html, bind, close){ const sh = $('#sheet'); sh.onclick = null; sh.innerHTML = html; $('#modal').hidden = false; onClose = close || null; bind && bind(sh) }
function closeSheet(){ $('#modal').hidden = true; $('#sheet').innerHTML = ''; const f = onClose; onClose = null; f && f() }
const sheetOpen = () => !$('#modal').hidden;
function ask(title, text, ok, no = 'Annulla'){ return new Promise(res => openSheet(`<h3>${esc(title)}</h3><p>${esc(text)}</p><div class="acts"><button class="btn" data-a="0">${esc(no)}</button><button class="btn pri" data-a="1">${esc(ok)}</button></div>`, sh => sh.onclick = e => { const b = e.target.closest('[data-a]'); if (b) { sh.onclick = null; res(b.dataset.a === '1'); closeSheet() } }, () => res(false))) }
function optSheet(){ openSheet(`<h3>Opzioni</h3>
  <div class="fld"><b>Tema</b><div class="seg" id="oSkin">${SKINS.map(k => `<button data-v="${k}" class="${S.skin === k ? 'on' : ''}">${{pop: 'Pop', notte: 'Notte', natale: 'Natale'}[k]}</button>`).join('')}</div></div>
  <label class="fld tog"><b>Audio</b><input type="checkbox" id="oSnd" ${S.sound ? 'checked' : ''}></label>
  <label class="fld tog"><b>Vibrazione</b><input type="checkbox" id="oVib" ${S.vib ? 'checked' : ''}></label>
  <div class="acts"><button class="btn pri" id="oOk">Fatto</button></div>`, sh => {
    sh.querySelector('#oSkin').onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; S.skin = b.dataset.v; saveS(); applySkin(); sh.querySelectorAll('#oSkin button').forEach(x => x.classList.toggle('on', x === b)) };
    sh.querySelector('#oSnd').onchange = e => { S.sound = e.target.checked; saveS(); SFX.pop() };
    sh.querySelector('#oVib').onchange = e => { S.vib = e.target.checked; saveS(); vibrate(40) };
    sh.querySelector('#oOk').onclick = closeSheet }) }

/* ---------- schermo acceso ---------- */
let wl = null, wlWant = false;
async function wake(on){ wlWant = on; try { if (on && !wl && navigator.wakeLock && !document.hidden) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => wl = null) } else if (!on && wl) { const w = wl; wl = null; await w.release() } } catch (e) { wl = null } }
document.addEventListener('visibilitychange', () => { if (!document.hidden && wlWant) wake(true) });

/* ---------- aggiornamenti: VERSION come nella tombola ---------- */
function showUpdate(cache, core){ const b = $('#updBar'); if (!b.hidden) return; b.hidden = false; b.onclick = async () => { b.textContent = 'Aggiorno…'; try { if (window.caches) for (const k of await caches.keys()) if (k.startsWith('sah-')) await caches.delete(k); const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (reg) { await reg.update(); if (reg.waiting) reg.waiting.postMessage('skip') } } catch (e) {} location.reload() } }
async function checkVersion(version, cache, core){ if (!/^https?:/.test(location.protocol) || window.claude || navigator.onLine === false) return; try { const r = await fetch('index.html?check=' + Date.now(), {cache: 'no-store'}); if (!r.ok) return; const m = /VERSION\s=\s"([^"]+)"/.exec(await r.text()); if (m && m[1] !== version && m[1].localeCompare(version, 'en', {numeric: true}) > 0) showUpdate(cache, core) } catch (e) {} }

/* ---------- carta "tieni premuto" ---------- */
function holdCard(el, onShow, onHide){ let down = false;
  const show = () => { if (down) return; down = true; el.classList.add('open'); onShow && onShow() };
  const hide = () => { if (!down) return; down = false; el.classList.remove('open'); onHide && onHide() };
  el.addEventListener('pointerdown', e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId) } catch (x) {} show() });
  ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(ev => el.addEventListener(ev, hide));
  el.addEventListener('contextmenu', e => e.preventDefault());
  return hide }

/* ---------- emoji: un solo simbolo, anche dalla tastiera ---------- */
const EMO = ['😈', '💀', '👻', '🦇', '🕷️', '🧛🏻', '🧟', '🔥', '⚰️', '🪦', '🍷', '🐍', '🦊', '🐸', '🤡', '👹', '🧙🏻', '🐙', '🍕', '🌶️'];
const one = t => { try { return [...new Intl.Segmenter('it', {granularity: 'grapheme'}).segment(t)].map(x => x.segment) } catch (e) { return Array.from(t) } };
const isEmoji = t => typeof t === 'string' && t.length <= 16 && one(t).length === 1 && /\p{Extended_Pictographic}/u.test(t);

window.UI = {$, esc, LS, RM, rint, shuffle, pick, uid, S, saveS, SKINS, applySkin, ac, tone, noise, SFX, vibrate, toast, confetti, overlay, openSheet, closeSheet, sheetOpen, ask, optSheet, wake, showUpdate, checkVersion, holdCard, EMO, one, isEmoji};
})();
