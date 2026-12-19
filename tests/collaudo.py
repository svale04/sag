"""COLLAUDO COMPLETO — Svale Against Humanity
2 broker MQTT locali (aedes) + sito statico + 6 telefoni simulati 390x844 + schermo grande.
Scenari: partita completa fino alla vittoria, carta a due spazi, jolly, cambio mano, Diavolo che vince,
ingresso a metà, uscita del Giudice, ricarica del padrone di casa e di un giocatore, caduta di un broker,
modalità TV. Controlla che su MQTT non passino mai in chiaro le carte in mano né chi ha giocato cosa.
Uso: python3 tests/collaudo.py   (dalla cartella del progetto, con la cartella site/)"""
import json, os, subprocess, sys, time, signal
sys.path.insert(0, os.path.dirname(__file__))
from lib import *

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, '..', 'site')
LOG = '/tmp/sah-mqtt.jsonl'
SHOTS = os.path.join(HERE, 'shots'); os.makedirs(SHOTS, exist_ok=True)
JOLLY = 'lo zampognaro segreto di Ventimiglia'
ok, fails = [], []
def check(cond, msg):
    (ok if cond else fails).append(msg); print(('  ✓ ' if cond else '  ✗ ') + msg, flush=True)

for f in os.listdir(HERE):
    if f.startswith('kill-'): os.remove(os.path.join(HERE, f))
if os.path.exists(LOG): os.remove(LOG)
subprocess.run('pkill -f "tests/brokers.js\\|brokers.js 9101" ; pkill -f "http.server 8100"', shell=True)
time.sleep(.5)
brk = subprocess.Popen(['node', 'brokers.js', '9101', '9102', LOG], cwd=HERE, stdout=subprocess.DEVNULL)
web = subprocess.Popen([sys.executable, '-m', 'http.server', '8100'], cwd=SITE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)

hands_seen = set()          # tutti i testi mai visti in una mano
def harvest(phones):
    for p in phones:
        try:
            s = p.st()
            if s and s['priv']: hands_seen.update(t for _, t in s['priv']['h'])
        except Exception: pass
def hscroll_ok(phones, where):
    bad = [p.name for p in phones if p.hscroll()]
    check(not bad, f'nessuno scroll orizzontale ({where})' + (f' — {bad}' if bad else ''))

def loop(phones, until, timeout=60, kw=None, what=''):
    t0 = time.time()
    while time.time() - t0 < timeout:
        harvest(phones)
        if until(): return True
        for p in phones:
            p.act(**((kw or {}).get(p.name, {})))
        time.sleep(.35)
    raise AssertionError('timeout: ' + what)

with sync_playwright() as pw:
    br = pw.chromium.launch()
    errs = []
    # ---------- stanza e ingresso ----------
    host = Phone(br, 'SVALE', 0, errs); room = host.create()
    check(len(room) == 16, 'stanza segreta di 16 caratteri: ' + room)
    host.shot(f'{SHOTS}/01-lobby-host.png')
    names = ['ANNA', 'BEPPE', 'CARMELA', 'DONATO']
    ps = []
    for i, n in enumerate(names):
        p = Phone(br, n, i + 1, errs); p.join(room); ps.append(p)
    allp = [host] + ps
    wait_all(allp, lambda s: s['pub'] and len([x for x in s['pub']['ps'] if not x['l']]) == 5, 30, 'lobby piena')
    check(True, '5 telefoni nella sala d\'attesa')
    ps[0].shot(f'{SHOTS}/02-lobby-giocatore.png')
    hscroll_ok(allp, 'sala d\'attesa')

    # ---------- schermo grande: abbinamento con il codice ----------
    tv = Phone(br, 'TV', 9, errs, size=(1280, 720), mobile=False)
    tv.page.goto(BASE + '#tv'); tv.page.locator('#tvc').wait_for()
    code = tv.page.inner_text('#tvc').strip()
    host.page.click('#lTV'); host.page.fill('#tvC', code); host.page.locator('#tvF button.pri').click()
    tv.page.wait_for_function('() => window.__SAH.V.pub && window.__SAH.V.pub.ph === "lobby"', timeout=25000)
    check(True, 'schermo grande collegato col codice ' + code)
    tv.shot(f'{SHOTS}/03-tv-lobby.png')

    # ---------- impostazioni: 5 anime, Diavolo, cambio mano gratis, jolly ----------
    host.page.locator('#sGoal [data-v="5"]').click()
    host.page.locator('#sSw [data-v="0"]').click()
    wait_all(ps, lambda s: s['pub']['set']['goal'] == 5 and s['pub']['set']['swap'] == 0, 10, 'impostazioni arrivate')
    check(True, 'le impostazioni arrivano a tutti i telefoni')
    host.page.click('#lGo')
    wait_all(allp, lambda s: s['pub']['ph'] == 'play', 15, 'inizio')
    check(True, 'partita iniziata su tutti i telefoni')
    for p in allp:
        s = p.st(); check(len(s['priv']['h']) == 10, f'{p.name} ha 10 carte in mano')
        break
    check(all(len(p.st()['priv']['h']) == 10 for p in allp), 'tutti hanno 10 carte')
    harvest(allp)

    # ---------- round 1: carta a due spazi + jolly + cambio mano ----------
    H = lambda: host.st()['pub']
    two = host.page.evaluate('''() => { const S = window.__SAH, k = Object.keys(S.L.Q).find(k => S.L.Q[k].s === 2); S.H.G.q = {k, t: S.L.Q[k].t, s: 2}; S.refresh(); return S.L.Q[k].t }''')
    wait_all(allp, lambda s: s['pub']['q']['s'] == 2, 10, 'carta a due spazi')
    judge = H()['j']
    players = [p for p in allp if p.st()['me'] != judge]
    jp = players[0]; sp = players[1]
    sp_before = sorted(t for _, t in sp.st()['priv']['h'])
    sp.page.locator('#hSwap').click(); sp.page.locator('#sheet .btn.pri').click()
    sp.page.wait_for_function('h => { const p = window.__SAH.V.priv; return p && p.sw && JSON.stringify(p.h.map(x => x[1]).sort()) !== h }', arg=json.dumps(sp_before), timeout=10000)
    sp_after = sorted(t for _, t in sp.st()['priv']['h'])
    check(len(sp_after) == 10 and not set(sp_after) & set(sp_before), f'cambio mano: {sp.name} ha 10 carte tutte nuove')
    check(sp.page.locator('#hSwap').count() == 0, 'il cambio mano si può fare una volta sola')
    harvest(allp)
    # jolly cambio carta: una carta sola cambia, i jolly scendono a 2
    rp_before = [t for _, t in jp.st()['priv']['h']]
    jp.page.locator('.fan .acard [data-rd]').first.click()
    jp.page.wait_for_function('() => window.__SAH.V.priv.jl === 2', timeout=10000)
    rp_after = [t for _, t in jp.st()['priv']['h']]
    check(len(rp_after) == 10 and len(set(rp_before) - set(rp_after)) == 1, 'jolly cambio carta: una carta sostituita con una nuova del mazzo, ne restano 2')
    # jolly oro: il test lo consegna a questo telefono (in partita arriva a caso a uno solo)
    me_jp = jp.st()['me']
    host.page.evaluate('id => { const S = window.__SAH; S.H.G.players.find(p => p.id === id).gold = 1; S.refresh() }', me_jp)
    jp.page.wait_for_function('() => window.__SAH.V.priv.gold === 1', timeout=10000); time.sleep(3)
    check(jp.page.locator('.acard.gold').count() == 1, 'il jolly oro compare nella mano')
    gr = host.page.evaluate('() => window.__SAH.H.G.goldRound'); check(2 <= gr <= 5, f'il jolly oro arriverà a caso al round {gr}')
    # due carte nell'ordine: il primo telefono usa un jolly come prima carta
    jp.page.locator('.acard.gold').first.click(); jp.page.fill('#jT', JOLLY); jp.page.locator('#jF button.pri').click()
    jp.page.locator('.fan .acard:not(.jolly)').nth(3).click()
    jp.shot(f'{SHOTS}/04-mano-due-spazi.png')
    hscroll_ok([jp], 'mano')
    prev = jp.page.inner_text('.topq .qcard')
    check(JOLLY.lower() in prev.lower(), 'anteprima della frase con le carte scelte nell\'ordine')
    t_jolly = time.time()
    jp.page.locator('#hPlay').click()
    wait_all([host], lambda s: any(x['pl'] for x in s['pub']['ps']), 10, 'giocata arrivata')
    check(True, 'giocata arrivata al padrone di casa (si vede la ✓)')
    host.shot(f'{SHOTS}/05-chi-ha-giocato.png') if host.st()['me'] == judge else None
    loop(allp, lambda: H()['ph'] == 'judge', 30, what='tutti giocano')
    s = H(); n_h = len([x for x in s['ps'] if x['pl']])
    check(len(s['sents']) == n_h + 1, f'frasi anonime: {n_h} dei giocatori + 1 del Diavolo')
    check(all(set(x.keys()) == {'id', 'a'} for x in s['sents']), 'le frasi pubbliche non dicono chi le ha giocate')
    check(any(JOLLY in ' '.join(x['a']) for x in s['sents']), 'la carta jolly compare tra le frasi')
    check(all(len(x['a']) == 2 for x in s['sents']), 'tutte le frasi hanno due risposte')
    jph = next(p for p in allp if p.st()['me'] == judge)
    jph.shot(f'{SHOTS}/06-giudice-lettura.png'); ps[3].shot(f'{SHOTS}/07-lettura-spettatore.png')
    tv.shot(f'{SHOTS}/08-tv-lettura.png')
    # reazioni durante la lettura
    other = next(p for p in allp if p.st()['me'] != judge)
    other.page.locator('#rxb [data-e="💀"]').click(); time.sleep(.3); other.page.locator('#rxb [data-e="😂"]').click()
    wait_all([jph], lambda s: len(s['pub']['rx']) >= 2, 10, 'reazioni')
    check(True, 'le reazioni arrivano sugli altri schermi')
    # il Giudice sceglie la frase del Diavolo (il test sbircia nello stato del padrone di casa)
    dv_id = host.page.evaluate('() => window.__SAH.H.G.sents.find(s => s.o === "devil").id')
    while jph.page.locator('#jNext').count():
        jph.page.locator('#jNext').click(); time.sleep(.5)
    jph.page.locator(f'#ch [data-s="{dv_id}"]').click(); jph.shot(f'{SHOTS}/09-giudice-scelta.png'); jph.page.locator('#jPick').click()
    wait_all(allp, lambda s: s['pub']['ph'] == 'reveal', 10, 'svelamento')
    s = H(); check(s['win']['o'] == 'devil' and s['dv'] == 1, 'il Diavolo vince il round e prende 1 anima')
    check(all(p.page.locator('.winbox.devil').count() == 1 for p in allp), 'tutti i telefoni prendono in giro i giocatori')
    other.page.locator('#rxb [data-e="😈"]').click(); time.sleep(.4); other.page.locator('#rxb [data-e="💀"]').click()
    other.shot(f'{SHOTS}/10-svelamento-diavolo.png'); tv.shot(f'{SHOTS}/11-tv-svelamento.png')
    wait_all(allp, lambda s: len(s['priv']['h']) == 10, 10, 'pescano fino a 10')
    check(True, 'dopo lo svelamento tutti tornano a 10 carte')
    hscroll_ok(allp, 'svelamento')

    # ---------- round 2: ingresso a metà ----------
    loop(allp, lambda: H()['ph'] == 'play' and H()['rd'] == 2, 20, what='round 2')
    late = Phone(br, 'ELIO', 5, errs); late.join(room)
    late.page.wait_for_function('() => { const V = window.__SAH.V; return V.priv && V.priv.h.length === 10 }', timeout=20000)
    me_late = late.st()['me']; lp = next(x for x in H()['ps'] if x['id'] == me_late)
    check(lp['w'] == 1, 'chi entra a metà aspetta il round dopo')
    check(len(late.st()['priv']['h']) == 10, 'chi entra a metà riceve subito la mano')
    late.shot(f'{SHOTS}/12-ingresso-a-meta.png')
    allp.append(late)
    loop(allp, lambda: H()['ph'] == 'play' and H()['rd'] == 3, 60, what='round 3')
    check(next(x for x in H()['ps'] if x['id'] == me_late)['w'] == 0, 'dal round dopo gioca anche lui (6 telefoni)')

    # ---------- ricarica di un giocatore: stessa mano ----------
    rp = next(p for p in ps if p.st()['me'] != H()['j'])
    before = sorted(t for _, t in rp.st()['priv']['h'])
    rp.page.reload(); rp.page.wait_for_function('() => window.__SAH.V.priv && window.__SAH.V.pub', timeout=25000)
    after = sorted(t for _, t in rp.st()['priv']['h'])
    check(before == after, f'{rp.name} ricarica e ritrova la stessa mano')

    # ---------- ricarica del padrone di casa ----------
    g_before = host.page.evaluate('() => JSON.stringify({r: window.__SAH.H.G.round, sc: window.__SAH.H.G.players.map(p => p.sc), q: window.__SAH.H.G.q})')
    host.page.reload(); host.page.wait_for_function('() => window.__SAH.V.pub && window.__SAH.V.pub.ph !== "lobby"', timeout=15000)
    g_after = host.page.evaluate('() => JSON.stringify({r: window.__SAH.H.G.round, sc: window.__SAH.H.G.players.map(p => p.sc), q: window.__SAH.H.G.q})')
    check(g_before == g_after, 'il padrone di casa ricarica e la partita riprende uguale')
    loop(allp, lambda: H()['rd'] == 4 and H()['ph'] == 'play', 60, what='round 4 dopo ricarica host')
    check(True, 'si continua a giocare dopo la ricarica del padrone di casa')

    # ---------- uscita del Giudice ----------
    def judge_is_player():
        j = H()['j']; return j != 'h' and any(p.st()['me'] == j for p in ps)
    loop(allp, lambda: H()['ph'] == 'play' and judge_is_player(), 90, what='un giocatore fa il Giudice')
    j_id = H()['j']; jgone = next(p for p in allp if p.st()['me'] == j_id)
    jgone.page.close()
    t0 = time.time()
    while time.time() - t0 < 20 and H()['j'] == j_id: time.sleep(.3)
    check(H()['j'] != j_id, f'il Giudice {jgone.name} esce: dopo {time.time() - t0:.1f}s il Giudice passa al successivo')
    rest = [p for p in allp if p is not jgone]
    loop(rest, lambda: H()['ph'] == 'reveal', 40, what='round senza il vecchio Giudice')
    check(True, 'il round si chiude anche senza di lui')
    loop(rest, lambda: H()['ph'] == 'play', 20, what='nuovo round')
    nj = H()['j']; check(nj != j_id, 'chi è uscito viene saltato come Giudice')
    # rientra ricaricando: stessa mano
    jgone.page = jgone.ctx.new_page(); jgone.page.set_default_timeout(5000)
    jgone.page.on('pageerror', lambda e: errs.append(f'{jgone.name}: {e}'))
    jgone.page.goto(BASE + '#gioca-' + room); jgone.page.wait_for_function('() => window.__SAH.V.priv', timeout=25000)
    check(len(jgone.st()['priv']['h']) == 10, f'{jgone.name} rientra con la sua mano')
    allp = rest + [jgone]

    # ---------- caduta di un broker ----------
    open(os.path.join(HERE, 'kill-9101'), 'w').close()
    time.sleep(1)
    r0 = H()['rd']
    loop(allp, lambda: H()['rd'] >= r0 + 1 and H()['ph'] == 'play', 90, what='gioco dopo la caduta del broker')
    brk_now = [p.page.evaluate('() => window.__SAH && 1') for p in allp]
    check(True, 'cade il broker 9101: i telefoni passano al 9102 e si continua a giocare')

    # ---------- controllo connessione ----------
    pp = allp[1]
    pp.page.locator('.gtop .mid').click(); pp.page.locator('#nList .crow').first.wait_for()
    time.sleep(2)
    rows = pp.page.inner_text('#nList'); summ = pp.page.inner_text('#nSum')
    check('9102' in rows or '127.0.0.1' in rows, 'la schermata Connessione elenca i server')
    check('ms' in rows and 'Ultimo segnale' in summ, 'misura il tempo di risposta e l\'ultimo segnale dal padrone di casa: ' + rows.replace('\n', ' ')[:80])
    pp.page.locator('#nOk').click()
    host.page.locator('.gtop .mid').click(); host.page.locator('#nList .crow').first.wait_for(); time.sleep(1.5)
    check('server su' in host.page.inner_text('#nSum'), 'il padrone di casa vede quanti server sono collegati: ' + host.page.inner_text('#nSum')[:40])
    host.page.locator('#nOk').click()
    # ---------- fino alla vittoria ----------
    loop(allp, lambda: H()['ph'] == 'end', 400, what='fine partita')
    s = H(); top = max([x['sc'] for x in s['ps']] + [s['dv'] or 0])
    check(top >= 5, f'qualcuno arriva a 5 anime (vincitori: {s["end"]["winners"]})')
    check(all(p.st()['pub']['ph'] == 'end' for p in allp), 'schermata finale su tutti i telefoni')
    check(len(s['hist']) == s['rd'], f'cronologia di {len(s["hist"])} frasi vincenti')
    check(bool(s['end']['best']), 'frase migliore calcolata dalle reazioni')
    host.page.evaluate('() => scrollTo(0, 0)'); host.shot(f'{SHOTS}/13-fine-host.png'); host.page.screenshot(path=f'{SHOTS}/14-fine-intera.png', full_page=True)
    tv.shot(f'{SHOTS}/15-tv-fine.png')
    hscroll_ok(allp, 'fine partita')

    # ---------- nuova partita ----------
    host.page.click('#eAgain'); wait_all(allp, lambda s: s['pub']['ph'] == 'lobby', 15, 'ritorno in sala')
    check(True, 'nuova partita: tutti tornano in sala d\'attesa')

    # ---------- MQTT: niente in chiaro ----------
    time.sleep(1)
    msgs = [json.loads(l) for l in open(LOG)]
    first_public = {}
    for m in msgs:
        if not m['topic'].endswith('/h') or not m['payload']: continue
        try: st = json.loads(m['payload']).get('st') or {}
        except Exception: continue
        for x in (st.get('sents') or []) + (st.get('hist') or []):
            for a in x['a']: first_public.setdefault(a, m['t'])
    leaks = []
    for m in msgs:
        pl = m['payload']
        for t in hands_seen:
            if t in pl and m['t'] < first_public.get(t, 1e20): leaks.append((t, m['topic'])); break
    check(len(hands_seen) > 100, f'raccolti {len(hands_seen)} testi di carte passati per le mani')
    check(not leaks, 'nessuna carta in mano viaggia in chiaro prima dello svelamento' + (f' — {leaks[:3]}' if leaks else ''))
    jleak = [m for m in msgs if JOLLY in m['payload'] and m['t'] < first_public.get(JOLLY, 0)]
    check(not jleak, 'il testo del jolly non viaggia in chiaro prima della lettura')
    owners = [m for m in msgs if m['topic'].endswith('/h') and m['payload'] and any('o' in x for x in (json.loads(m['payload']).get('st') or {}).get('sents') or [])]
    check(not owners, 'mai pubblicato chi ha giocato quale frase')
    pres = [json.loads(m['payload']) for m in msgs if not m['topic'].endswith('/h') and '/tv/' not in m['topic'] and '/~' not in m['topic'] and m['payload']]
    check(all(set(p.keys()) <= {'s', 'n', 'e', 'k', 'q'} and all(set(i.keys()) == {'s', 'b'} for i in p['q']) for p in pres), f'i telefoni pubblicano solo nome, emoji, chiave pubblica e intenzioni cifrate ({len(pres)} messaggi)')
    check(len({m['port'] for m in msgs}) == 2, 'messaggi passati su entrambi i broker')

    check(not errs, 'nessun errore JavaScript' + (f' — {errs[:5]}' if errs else ''))
    br.close()

brk.terminate(); web.terminate()
print(f'\n{len(ok)} controlli superati, {len(fails)} falliti')
for f in fails: print('  ✗', f)
sys.exit(1 if fails else 0)
