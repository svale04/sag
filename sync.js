/* SVALE AGAINST HUMANITY — sync.js
   Sincronizzazione senza server, ripresa dalla tombola di Svale:
   - 3 broker MQTT pubblici su WebSocket sicuro, in parallelo per il padrone di casa,
     con cambio automatico per i telefoni se quello in uso cade;
   - ogni partecipante pubblica il proprio stato "retained" QoS1 su <base>/<id>
     e ascolta <base>/+ ; Last Will che svuota il proprio stato se il telefono sparisce;
   - re-invio periodico ogni 20 s;
   - stanza segreta di 16 caratteri che viaggia solo nel QR (#gioca-<codice>).
   In più qui: Box, cifratura WebCrypto (ECDH P-256 + HKDF + AES-GCM) di tutto ciò
   che non deve vedere nessun altro, perché i messaggi MQTT sono pubblici. */
(function(){
const PREFIX = 'sag-v1';
/* 5 broker pubblici gratuiti: il padrone di casa li usa tutti insieme, i telefoni uno alla volta con cambio automatico */
let BROKERS = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://test.mosquitto.org:8081/mqtt', 'wss://mqtt.eclipseprojects.io:443/mqtt', 'wss://broker-cn.emqx.io:8084/mqtt'];
/* collaudo: ?brokers=ws://127.0.0.1:9101,ws://127.0.0.1:9102 */
try { const q = new URLSearchParams(location.search).get('brokers'); if (q) BROKERS = q.split(',').filter(u => /^wss?:\/\//.test(u)) } catch (e) {}
const MAXLEN = 240000;

const rid = n => { const a = 'abcdefghijkmnpqrstuvwxyz23456789', r = new Uint32Array(n); crypto.getRandomValues(r); return [...r].map(x => a[x % a.length]).join('') };
const secret = () => rid(16);
const isRoom = c => /^[a-z0-9]{16}$/.test(c || '');

function link(url, base, myTopic, will, getMine, onMsg, onState){
  const c = window.mqtt.connect(url, {clientId: 'sah_' + rid(10), clean: true, keepalive: 30, reconnectPeriod: 3000, connectTimeout: 8000,
    will: will ? {topic: myTopic, payload: '', retain: true, qos: 1} : undefined});
  const send = () => { const m = getMine(); if (c.connected && m) c.publish(myTopic, m, {retain: true, qos: 1}) };
  c.on('connect', () => { c.subscribe(base + '+', {qos: 1}); send(); onState() });
  ['reconnect', 'offline', 'close', 'error'].forEach(ev => c.on(ev, onState));
  const L = {c, send, url, rtt: null, pend: null, seen: 0};
  /* controllo connessione: un messaggio di prova che torna indietro dal broker misura il tempo di risposta */
  L.ping = () => { if (!c.connected) return; const id = '~p' + rid(8); L.pend = {id, t: performance.now()}; try { c.publish(base + id, '1', {qos: 0}) } catch (e) {} };
  c.on('message', (t, buf) => { L.seen = Date.now(); const id = t.slice(base.length);
    if (id[0] === '~') { if (L.pend && id === L.pend.id) { L.rtt = Math.round(performance.now() - L.pend.t); L.pend = null } return }
    if (t !== myTopic) onMsg(url, t, buf.toString()) });
  c.on('connect', () => setTimeout(L.ping, 300));
  return L;
}
/* open({room|base, id, host, listenOnly, onMsg(id, obj|null), onNet(state)})
   host: si collega a tutti i broker insieme. Gli altri: al primo che risponde, poi al successivo se cade. */
/* Dentro claude.ai (artifact) i WebSocket verso altri siti sono bloccati: si usa la "room" della pagina,
   come faceva la tombola. Ognuno mette il proprio stato nella presence; tutti ricevono quelle degli altri. */
function openRoom(o){
  const name = 'sah-' + (o.base || PREFIX + '/' + o.room.toLowerCase()).replace(/[^a-z0-9]/gi, '-').slice(-60);
  let r = null, mine = null, closed = false, up = false; const known = new Map();
  const push = () => { if (r && !closed && !o.listenOnly) r.presence({sah: mine == null ? null : Object.assign({_id: o.id}, mine)}).catch(() => {}) };
  (async () => { try {
    const room = window.claude && window.claude.use ? await window.claude.use('room') : null;
    if (!room || closed) { o.onNet && o.onNet('off'); return }
    r = await room.join(name); up = true; o.onNet && o.onNet('on');
    r.onPeers(ev => { const now = new Map();
      for (const p of (ev && ev.peers) || []) { const pr = p.presence && p.presence.sah; if (pr && pr._id && pr._id !== o.id) now.set(pr._id, pr) }
      for (const [id, pr] of now) { const s = JSON.stringify(pr); if (known.get(id) !== s) { known.set(id, s); const c = Object.assign({}, pr); delete c._id; o.onMsg(id, c) } }
      for (const id of [...known.keys()]) if (!now.has(id)) { known.delete(id); o.onMsg(id, null) } }, () => { up = false; o.onNet && o.onNet('off') });
    if (r.onConnection) r.onConnection(c => { up = !!c; o.onNet && o.onNet(c ? 'on' : 'wait') }, () => {});
    push();
  } catch (e) { o.onNet && o.onNet('off') } })();
  const keep = setInterval(push, 20000);
  return {publish(obj){ mine = obj; push() }, connected: () => up, brokers: () => ['room'], status: () => [{url: 'room', name: 'claude.ai', used: true, on: up, rtt: null}], ping(){}, reconnect(){},
    leave(clear){ closed = true; clearInterval(keep); try { if (r) { if (clear) r.presence({sah: null}).catch(() => {}); r.leave && r.leave() } } catch (e) {} }};
}
function open(o){
  if (!window.mqtt || window.claude) return openRoom(o);
  const base = (o.base || PREFIX + '/' + o.room.toLowerCase()) + '/', myTopic = base + o.id, last = new Map(), seen = new Map();
  let mine = '', links = [], closed = false, nextBroker = null;
  const getMine = () => mine;
  const idOf = t => t.slice(base.length);
  const onMsg = (url, t, txt) => {
    const id = idOf(t);
    if (!txt || txt.length > MAXLEN) { last.delete(url + '|' + id); if (![...last.keys()].some(k => k.endsWith('|' + id))) { seen.delete(id); o.onMsg(id, null) } return }
    let ob; try { ob = JSON.parse(txt) } catch (e) { return }
    if (!ob || typeof ob !== 'object' || Array.isArray(ob)) return;
    last.set(url + '|' + id, 1);
    const s = +ob.s || 0, prev = seen.get(id);
    if (prev != null && s < prev && !(ob.r && ob.r !== seen.get(id + '#r'))) return;   // copia vecchia da un altro broker
    seen.set(id, s); if (ob.r) seen.set(id + '#r', ob.r);
    o.onMsg(id, ob);
  };
  const up = () => links.some(l => l.c.connected);
  const onState = () => !closed && o.onNet && o.onNet(up() ? 'on' : 'wait');
  const mk = u => link(u, base, myTopic, !o.host && !o.listenOnly, getMine, onMsg, onState);
  if (o.host) links = BROKERS.map(mk);
  else { let i = 0, gotAny = false; const origMsg = onMsg;
    const tryNext = () => { if (closed) return; links.forEach(l => { try { l.c.end(true) } catch (e) {} }); last.clear();
      const l = mk(BROKERS[i % BROKERS.length]); i++; links = [l]; gotAny = false;
      l.c.on('message', t => { if (!t.includes('/~')) gotAny = true });
      let okT = setTimeout(() => { if (!l.c.connected && links[0] === l) tryNext() }, 9000);
      l.c.on('connect', () => { clearTimeout(okT); setTimeout(() => { if (!gotAny && links[0] === l && !closed) tryNext() }, 7000) });
      l.c.on('offline', () => { clearTimeout(okT); okT = setTimeout(() => { if (!l.c.connected && links[0] === l) tryNext() }, 8000) }) };
    void origMsg; nextBroker = tryNext; tryNext() }
  const keep = setInterval(() => links.forEach(l => l.send()), 20000);
  const pinger = setInterval(() => links.forEach(l => l.ping()), 15000);
  return {
    publish(obj){ mine = obj == null ? '' : JSON.stringify(obj); links.forEach(l => l.send()) },
    status: () => BROKERS.map(u => { const l = links.find(x => x.url === u); return {url: u, name: u.replace(/^wss?:\/\//, '').replace(/[:/].*$/, ''), used: !!l, on: !!(l && l.c.connected), rtt: l && l.c.connected ? l.rtt : null} }),
    ping(){ links.forEach(l => l.ping()) },
    reconnect(){ if (o.host) links.forEach(l => { if (!l.c.connected) try { l.c.reconnect() } catch (e) {} }); else if (nextBroker) nextBroker() },
    connected: up,
    brokers: () => links.filter(l => l.c.connected).map(l => l.url),
    leave(clear){ closed = true; clearInterval(keep); clearInterval(pinger); links.forEach(l => { try { if (clear && l.c.connected) l.c.publish(myTopic, '', {retain: true, qos: 1}); l.c.end() } catch (e) {} }); links = [] }
  };
}

/* ---------- Box: cifratura end-to-end tra un telefono e il padrone di casa ---------- */
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = buf => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s) };
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const EC = {name: 'ECDH', namedCurve: 'P-256'};
const Box = {
  /* chiave del telefono: generata all'ingresso, salvata per poter ricaricare */
  async keypair(){ const k = await crypto.subtle.generateKey(EC, true, ['deriveBits']);
    return {pub: b64(await crypto.subtle.exportKey('raw', k.publicKey)), priv: await crypto.subtle.exportKey('jwk', k.privateKey)} },
  _c: new Map(),
  /* chiave AES condivisa con l'altro telefono (stessa da entrambi i lati) */
  async shared(me, theirPub, salt){ const ck = me.pub + '|' + theirPub + '|' + salt; if (this._c.has(ck)) return this._c.get(ck);
    const p = (async () => {
      const priv = await crypto.subtle.importKey('jwk', me.priv, EC, false, ['deriveBits']);
      const pub = await crypto.subtle.importKey('raw', unb64(theirPub), EC, false, []);
      const bits = await crypto.subtle.deriveBits({name: 'ECDH', public: pub}, priv, 256);
      const hk = await crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
      return crypto.subtle.deriveKey({name: 'HKDF', hash: 'SHA-256', salt: enc.encode('sah|' + salt), info: enc.encode('sag')}, hk, {name: 'AES-GCM', length: 256}, false, ['encrypt', 'decrypt']) })();
    this._c.set(ck, p); p.catch(() => this._c.delete(ck)); return p },
  async seal(key, obj){ const iv = crypto.getRandomValues(new Uint8Array(12)); const c = await crypto.subtle.encrypt({name: 'AES-GCM', iv}, key, enc.encode(JSON.stringify(obj))); return b64(iv) + '.' + b64(c) },
  async open(key, box){ const [iv, c] = String(box).split('.'); const p = await crypto.subtle.decrypt({name: 'AES-GCM', iv: unb64(iv)}, key, unb64(c)); return JSON.parse(dec.decode(p)) }
};

window.Sync = {PREFIX, get BROKERS(){ return BROKERS.slice() }, open, secret, isRoom, rid, Box};
})();
