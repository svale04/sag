"""Aiuti per il collaudo: telefoni simulati a 390x844 che giocano da soli."""
import json, time, re
from playwright.sync_api import sync_playwright

BROKERS = 'ws://127.0.0.1:9101,ws://127.0.0.1:9102'
BASE = f'http://127.0.0.1:8100/index.html?brokers={BROKERS}&grace=3'
EMOS = ['😈', '💀', '👻', '🦇', '🧛🏻', '🔥', '⚰️', '🐍', '🦊', '🐸', '🤡', '👹']


class Phone:
    def __init__(self, browser, name, idx, errors, url=BASE, size=(390, 844), mobile=True):
        self.name, self.idx, self.errors = name, idx, errors
        self.ctx = browser.new_context(viewport={'width': size[0], 'height': size[1]}, is_mobile=mobile, has_touch=mobile, device_scale_factor=2 if mobile else 1)
        self.page = self.ctx.new_page()
        self.page.set_default_timeout(5000)
        self.url = url
        self.page.on('pageerror', lambda e: errors.append(f'{name}: {e}'))
        self.page.on('console', lambda m: m.type == 'error' and 'WebSocket connection to' not in m.text and errors.append(f'{name} console: {m.text}'))

    def st(self):
        return self.page.evaluate('() => { const V = window.__SAH && window.__SAH.V; return V ? {view: V.view, room: V.room, host: V.host, pub: V.pub, priv: V.priv, me: V.host ? "h" : (window.__SAH.ME && window.__SAH.ME.pid)} : null }')

    def gate(self):
        b = self.page.locator('#agOk')
        b.wait_for(timeout=5000)
        b.click()

    def ident(self):
        self.page.locator('#idN').wait_for(timeout=5000)
        self.page.fill('#idN', self.name)
        self.page.fill('#idE', EMOS[self.idx % len(EMOS)])
        self.page.locator('#idF button.pri').click()

    def create(self):
        self.page.goto(self.url)
        self.gate()
        self.page.click('#hNew')
        self.ident()
        self.page.wait_for_function('() => window.__SAH.V.pub && window.__SAH.V.pub.ph === "lobby"', timeout=10000)
        return self.st()['room']

    def join(self, room):
        self.page.goto(self.url + '#gioca-' + room)
        self.gate()
        self.page.click('#hJoin')
        self.ident()
        self.page.wait_for_function('() => window.__SAH.V.pub', timeout=20000)

    def hscroll(self):
        return self.page.evaluate('() => document.documentElement.scrollWidth > innerWidth + 1 || document.body.scrollWidth > innerWidth + 1')

    def shot(self, path):
        self.page.screenshot(path=path)

    def act(self, **kw):
        try:
            return self._act(**kw)
        except Exception as e:
            return 'ERR ' + str(e).split('\n')[0][:80]

    def _act(self, jolly=None, two_order=False):
        """Fa la cosa giusta nella fase corrente. Ritorna una descrizione di cosa ha fatto (o None)."""
        s = self.st()
        if not s or not s['pub']:
            return None
        pv, me, pg = s['pub'], s['me'], self.page
        if pv['ph'] == 'play' and pv['j'] != me:
            if pg.locator('#hPlay').count() == 0:
                return None
            need = pv['q']['s']
            if jolly:
                pg.locator('.acard.jolly').first.click()
                pg.fill('#jT', jolly)
                pg.locator('#jF button.pri').click()
                need -= 1
            cards = pg.locator('.fan .acard:not(.jolly)')
            # carta cliccata sul testo, non sul bottone 🔄
            for i in range(need):
                cards.nth(i).click()
            pg.locator('#hPlay').click()
            return 'play'
        if pv['ph'] == 'judge' and pv['j'] == me:
            if pg.locator('#jNext').count():
                pg.locator('#jNext').click(); return 'read'
            if pg.locator('#ch .qcard').count():
                pg.locator('#ch .qcard').first.click()
                pg.locator('#jPick').click(); return 'pick'
        if pv['ph'] == 'reveal' and pg.locator('#rNext').count():
            pg.locator('#rNext').click(); return 'next'
        return None


def wait_all(phones, cond, timeout=30, what=''):
    t0 = time.time()
    while time.time() - t0 < timeout:
        if all(cond(p.st()) for p in phones):
            return True
        time.sleep(.2)
    raise AssertionError('timeout: ' + what + ' ' + json.dumps([ (p.name, (p.st() or {}).get('pub', {}) and p.st()['pub'].get('ph')) for p in phones]))
