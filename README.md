# 😈 Svale Against Humanity

Il gioco di carte per adulti a frasi da completare, **humor nero al 95%**. Ognuno gioca dal proprio telefono, senza server: i telefoni si parlano attraverso broker MQTT pubblici.

**Gioca:** https://svale04.github.io/sag/

## Come funziona
- Chi apre **Crea stanza** è il padrone di casa: arbitra la partita e gioca anche lui. Gli altri inquadrano il QR.
- 3–12 giocatori, 10 carte bianche a testa, un Giudice a turno che legge la carta nera.
- Le frasi arrivano al Giudice **anonime e mescolate**; chi vince prende un'anima dannata 💀 e il timbro BUFFONE 🤡.
- Extra: 3 jolly per cambiare una carta, 1 jolly oro 🌟 a caso dove scrivi quello che vuoi, un cambio mano a partita, il Diavolo 😈 che gioca a caso, reazioni, schermo grande (TV).

## File
| file | cosa fa |
|---|---|
| `index.html` | schermate e logica dell'interfaccia. **Ad ogni modifica aggiornare `VERSION`.** |
| `design.css`, `ui.js` | il design system preso da Mr. Svale (vedi `DESIGN.md`) |
| `sync.js` | sincronizzazione MQTT (3 broker, retained QoS1, Last Will, stanza segreta) + cifratura WebCrypto |
| `engine.js` | le regole, separate dalla grafica |
| `cards.js` | **le carte**: una per riga, facili da modificare (546 domande, 2191 risposte) |
| `tools/check_cards.js` | `node tools/check_cards.js` controlla numeri, doppioni e lunghezze |
| `sw.js`, `manifest.webmanifest` | app installabile e apertura offline |

## Privacy dei messaggi
I messaggi MQTT sono pubblici, quindi tutto ciò che è segreto è cifrato end-to-end (ECDH P-256 + AES-GCM) tra ogni telefono e il padrone di casa: la mano di ciascuno viaggia solo verso il suo telefono, le carte giocate e i jolly restano anonimi fino alla lettura, e nessun messaggio dice mai chi ha giocato quale frase.

## Crediti
Il pacchetto "🇺🇸 Ispirate all'originale" adatta in italiano carte di [Cards Against Humanity](https://www.cardsagainsthumanity.com/), distribuite con licenza [CC BY-NC-SA 2.0](https://creativecommons.org/licenses/by-nc-sa/2.0/). Quella parte resta gratuita e con la stessa licenza.
