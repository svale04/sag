/* Due broker MQTT locali su WebSocket (aedes) per il collaudo.
   Registra in un file ogni messaggio pubblicato, per controllare che nulla di segreto viaggi in chiaro.
   Uso: node tests/brokers.js 9101 9102 log.jsonl   — SIGUSR2 <porta> non serve: si spegne con un file "kill-<porta>" */
const aedesMod = require('aedes'), http = require('http'), ws = require('websocket-stream'), fs = require('fs');
const [p1, p2, logf] = process.argv.slice(2);
const out = fs.createWriteStream(logf, {flags: 'a'});
const servers = {};
async function start(port){
  const Aedes = aedesMod.Aedes || aedesMod;
  const a = Aedes.createBroker ? await Aedes.createBroker() : Aedes();
  a.on('publish', (pk, client) => { if (!client) return; out.write(JSON.stringify({port, t: Date.now(), topic: pk.topic, payload: pk.payload.toString()}) + '\n') });
  const srv = http.createServer(), socks = new Set(); srv.on('connection', s => { socks.add(s); s.on('close', () => socks.delete(s)) }); ws.createServer({server: srv}, a.handle); srv.socks = socks;
  await new Promise(r => srv.listen(port, '127.0.0.1', r));
  servers[port] = {a, srv}; console.log('broker su', port);
}
(async () => { await start(+p1); await start(+p2);
  setInterval(() => { for (const p of Object.keys(servers)) if (fs.existsSync('kill-' + p)) { fs.unlinkSync('kill-' + p); const s = servers[p]; delete servers[p]; s.srv.close(); for (const k of s.srv.socks) k.destroy(); s.a.close(); console.log('broker', p, 'spento'); process.emit('killed', p) } }, 300);
})();
