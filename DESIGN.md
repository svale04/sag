# DESIGN — Svale Against Humanity

Design system preso pari pari da **Mr. Svale** (`svale04/mrsvale`, `index.html`), che a sua volta viene dalla tombola. Neo-brutalismo pop: colori pieni, bordi neri spessi, ombre nette senza sfocatura, adesivi leggermente ruotati, sfondo a puntini.

## Token colore (`:root`, tema Pop)
| token | valore | uso |
|---|---|---|
| `--felt` | `#fff4e0` | sfondo pagina |
| `--dot` | `rgba(20,20,20,.13)` | puntini dello sfondo |
| `--red` | `#ff4d2e` | bottone principale, titoletti pannelli |
| `--gold` | `#ffd23f` | evidenziati, chip attive, barra aggiornamento |
| `--paper` / `--paper2` | `#ffffff` / `#f3efe6` | superfici |
| `--ink` / `--on` | `#141414` | testo su carta / su sfondo |
| `--mute` | `#5d564a` | testo secondario |
| `--k` | `#141414` | bordi e ombre |
| `--c1…--c5` | `#ff4d2e #ffd23f #3d7bff #22d391 #ff6fd8` | lettere ritagliate, coriandoli |

**Notte** (`[data-skin=notte]`, predefinito qui): felt `#121214`, dot `rgba(255,255,255,.08)`, paper `#1f1f25`, paper2 `#2a2a32`, ink/on/k `#f6f4ef`, mute `#a7a3b3`, `color-scheme:dark`; ombre del titolo e del kicker in `--c5`.
**Natale**: felt `#d4142f`, dot `rgba(255,255,255,.16)`, red/c1/c3 `#0f8a4f`, paper `#fff`, paper2 `#fbf1e6`, on `#fff`, mute `rgba(255,255,255,.88)`.
`theme-color`: Pop `#fff4e0`, Notte `#121214`, Natale `#d4142f`.

## Font
- Titoli e numeri: **Unbounded** 600/800/900 (`--disp`), `letter-spacing:-.02em`.
- Testo: **Space Grotesk** 500/700 (`--sans`), `1rem/1.45`.
- Lettere ritagliate: alternano Unbounded 900, Georgia 900, Times New Roman italic 700, Space Grotesk 700.

## Forme
- Bordi: 2.5px (bottoni, chip), 3px (pannelli, input, carte), 4px (carte grandi, svelamento).
- Raggi: 14px bottoni/input, 20px bottone grande, 22px pannelli, 24px fogli, 26–28px carte grandi, 99px chip.
- Ombre nette: `4px 4px 0 var(--k)` bottoni, `6px 6px 0` pannelli e bottone grande, `8px 8px 0` carte grandi. Premuto: `translate(3px,3px)` + ombra `1px 1px`.
- Rotazioni da adesivo: righe alternate ±0.5–0.6°, contatori +3°, kicker −2°, carte ±1.5–3°.
- Sfondo: `radial-gradient(var(--dot) 1.2px, transparent 1.6px) 0 0/22px 22px`.

## Componenti
- **Titolo a lettere ritagliate** (`.ransom>span`): ogni lettera è un ritaglio con bordo 3px, ombra `5px 5px 0`, rotazioni da −8° a +6°, sfondi a rotazione su c1–c5, nero, carta di giornale a righe (`#f4ecda` + righe 7px).
- **Kicker** (`.kicker`): nero su bianco, Unbounded 800 maiuscolo, ruotato −2°, ombra `4px 4px 0 var(--c5)`.
- **Volti a 2 scatti** (`.duo .face`): `@keyframes hop` destra/sinistra con `steps(1,end)` 0.9s, il secondo sfasato di −0.45s; `drop-shadow(6px 6px 0 var(--k))`. Fumetto `.bubble` che ondeggia (`bob` 2.6s).
- **Carta "tieni premuto"** (`.hold`): nera a righe diagonali, bordo 4px, ruotata −1.2°, si apre gialla solo mentre il dito è giù (pointer capture).
- **Timer ad anello** (`.center`): SVG `circle r=46`, `stroke-dasharray = 2πr`, tratto `--red` 7px, rosso acceso sotto i 5 s, numero che lampeggia a zero.
- **Timbro** (`.stamp`): rosso `#e3122f`, doppio bordo 6px, −14°, entra da `scale(3.2)` in 0.28s.
- **Overlay** (`.ov`): felt all'86% + blur 6px; scritta `.cele .k` oro con contorno nero e ombra piena.
- **Coriandoli**: canvas a tutto schermo, rettangolini nei colori c1–c5 con gravità.
- **Toast**: in alto, carta con bordo e ombra 5px, entra ruotando −3°. Ne resta uno alla volta.
- **Foglio impostazioni** (`.modal`/`.sheet`): dal basso, raggio 24px, ombra 8px; segmenti `.seg`, interruttori `.tog`, chip `.chip`.
- **Barra aggiornamento** (`#updBar`): oro in basso, "✨ Aggiornamento disponibile · tocca".

## Comportamenti
- **Suoni Web Audio** generati al volo (nessun file): oscillatori + rumore. Qui: carta che si gira, campana a morto, risata diabolica, organo da chiesa, tic del timer.
- **Vibrazioni** con `navigator.vibrate`, disattivabili.
- **PWA**: `manifest.webmanifest`, service worker con cache "prima la copia salvata".
- **Wake Lock** durante la partita.
- **VERSION**: la pagina scarica `index.html?check=…`, legge `VERSION = "…"` e se è più nuova mostra la barra aggiornamento.

## File
- `design.css` — i pezzi CSS copiati da Mr. Svale.
- `ui.js` — memoria, caso, suoni, vibrazione, toast, coriandoli, overlay, fogli, temi, Wake Lock, avviso versione, carta tieni-premuto, emoji.
