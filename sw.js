/* SVALE AGAINST HUMANITY — service worker (come Mr. Svale): dopo la prima apertura si apre anche offline.
   Strategia: per i file del gioco prima la rete e la copia salvata solo offline; per i font prima la copia.
   La partita usa comunque internet (MQTT). */
const CACHE = 'sah-v2';
const CORE = ['./', 'index.html', 'design.css', 'ui.js', 'sync.js', 'engine.js', 'cards.js', 'mqtt.min.js', 'qrcode.min.js', 'svale.webp', 'volto2.webp', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Unbounded:wght@600;800;900&display=swap';

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await Promise.all(CORE.map(u => fetch(u, {cache: 'reload'}).then(r => r.ok ? c.put(u, r) : null).catch(() => {})));
  try {
    const r = await fetch(FONT_CSS);
    if (r.ok) {
      const css = await r.clone().text(); await c.put(FONT_CSS, r);
      const urls = [...new Set(css.match(/https:\/\/fonts\.gstatic\.com\/[^)'"\s]+/g) || [])];
      await Promise.all(urls.map(u => fetch(u).then(x => x.ok ? c.put(u, x) : null).catch(() => {})));
    }
  } catch (err) {}
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE && k.startsWith('sah-')) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.search.includes('check=')) return;
  const font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname), mine = u.origin === location.origin;
  if (!mine && !font) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (mine) {
      /* file del gioco: prima la rete (così gli aggiornamenti arrivano subito), la copia salvata solo offline */
      try { const res = await fetch(r, {cache: 'no-cache'}); if (res.ok) c.put(r, res.clone()); return res }
      catch (err) { return (await c.match(r, {ignoreSearch: true})) || (r.mode === 'navigate' ? await c.match('index.html') : null) || Response.error() }
    }
    const hit = await c.match(r);
    if (hit) return hit;
    try { const res = await fetch(r); if (res.ok) c.put(r, res.clone()); return res } catch (err) { return Response.error() }
  })());
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting() });
