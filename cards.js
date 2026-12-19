/* SVALE AGAINST HUMANITY — cards.js
   Tutte le carte del gioco. Una carta per riga: facile da modificare.
   Il pacchetto "originale" adatta in italiano carte di Cards Against Humanity (CC BY-NC-SA 2.0,
   cardsagainsthumanity.com): gratis, non commerciale, stessa licenza per quella parte.
   DOMANDE (nere): "____" è lo spazio vuoto, una o due volte. Massimo 20 parole.
   RISPOSTE (bianche): massimo 8 parole, minuscola iniziale (la maiuscola la mette il gioco),
   senza punto finale. Controllo: node tools/check_cards.js */
(function(){
const L = s => s.split("\n").map(x => x.trim()).filter(Boolean);
window.SAH_CARDS = {
packs: [{id: "compagnia", e: "👥", n: "La compagnia"}, {id: "originale", e: "🇺🇸", n: "Ispirate all'originale"}, {id: "classico", e: "💀", n: "Classico nero"}, {id: "piccante", e: "🔞", n: "Senza vergogna"}, {id: "hard", e: "🍆", n: "Hard, vietato ai preti"}, {id: "storia", e: "🪖", n: "Storia nera"}, {id: "meme", e: "📱", n: "Brainrot e OnlyFans"}, {id: "funerale", e: "⚰️", n: "Funerale di famiglia"}, {id: "natale", e: "🎄", n: "Natale maledetto"}, {id: "sud", e: "🌊", n: "Sud senza pietà"}, {id: "assurdo", e: "🤯", n: "Assurdo"}],
q: {
compagnia: L(`
Al funerale di Alceste, Svale ha letto ad alta voce ____.
Il testamento di Raffaella lascia tutto a ____.
Il segreto che Gaia si porterà nella tomba: ____.
Gabriele ha perso la serata per colpa di ____.
La prossima app che Svale costruirà con Claude servirà a ____.
Cosa c'è davvero nella borsa di Giulia? ____.
Christian alle tre di notte manda vocali su ____.
Il gruppo WhatsApp della compagnia è esploso per colpa di ____.
Luna ha un piano per l'apocalisse: ____.
Sara ha annullato la cena dell'ultimo minuto per ____.
Il motivo per cui Elena non risponde ai messaggi: ____.
Angela ha confessato al prete ____. Il prete si è dimesso.
Andrea ha una nuova passione: ____.
Nel 2050 la compagnia si ritroverà in un ospizio a parlare di ____.
Il film sulla vita di Alceste si intitolerà "____".
Il soprannome segreto che la compagnia ha dato a Svale: ____.
Durante l'ultima vacanza insieme è successo ____. Non se ne parla più.
L'epitaffio di Christian: "Qui giace uno che amava ____."
Giulia e Sara non si parlano più per colpa di ____.
Il regalo di compleanno peggiore che Gabriele abbia mai fatto: ____.
Elena sostiene di avere un talento nascosto: ____.
Luna dice sempre "mai più", poi arriva ____.
Raffaella ha una lista nera. Al primo posto: ____.
Il curriculum di Andrea, alla voce "competenze": ____.
La cosa che Angela non perdonerà mai a nessuno: ____.
Al matrimonio di Gaia i testimoni saranno ____ e ____.
Svale ha creato ____ per vendicarsi di ____.
Se la compagnia fosse un film horror, il primo a morire sarebbe ____, per colpa di ____.
Alceste e Christian aprono un'attività insieme: ____ con ____.
Sara porta ____, Luna porta ____. La serata finisce in Questura.
Il necrologio di Gabriele: "Ci ha lasciati per colpa di ____."
Alla veglia funebre di Svale, la compagnia ha giocato a ____.
Le ultime parole di Raffaella: "____".
Il medico ha dato a Christian sei mesi. Li passerà con ____.
All'inferno, Angela ha già prenotato un tavolo vicino a ____.
La causa di morte di Andrea, secondo la compagnia: ____.
Al funerale di Giulia, Sara indossava ____.
Elena ha scritto nel testamento: "A Luna lascio ____."
Il fantasma di Alceste perseguita ancora ____.
Gaia ha venduto l'anima al diavolo in cambio di ____.
Sabato sera al Calmo, Gabriele ha incontrato ____.
Al Ianus la compagnia è stata cacciata per colpa di ____.
L'unico motivo per cui qualcuno va ancora da Redaca: ____.
Il nuovo cocktail del Calmo si chiama ____.
Prima il Calmo, poi il Ianus, poi ____: la serata perfetta secondo Christian.
La serata al Ianus è finita con ____.
`),
originale: L(`
____ + ____ = hipster.
____: un segno inequivocabile del declino dell'umanità.
____ succederebbe solo nei miei peggiori incubi.
____? Ah sì, c'è un porno anche su quello.
____? C'è un'app per quello.
____: fantastico in teoria, un disastro nella pratica.
____: è così che voglio morire.
____: il modo migliore per ravvivare la vita sessuale.
Recensione a una stella: "Mai più! Nel mio piatto ho trovato ____."
Il 50% dei matrimoni finisce con ____.
Una cena romantica a lume di candela non è completa senza ____.
Un colloquio di lavoro inizia con una stretta di mano e finisce con ____.
Dopo mesi di allenamento con ____, credo di essere pronto per ____.
La compagnia aerea ha vietato ____ a bordo.
La medicina alternativa ora sfrutta i poteri curativi di ____.
E l'Oscar per ____ va a ____.
Gli antropologi hanno scoperto una tribù primitiva che adora ____.
Come buon proposito per l'anno nuovo, rinuncio a ____.
Prima di ucciderla, signor Bond, devo mostrarle ____.
Papà, perché la mamma piange? ____.
Cara posta del cuore, ho problemi con ____ e mi serve un consiglio.
Dottore, ha esagerato! Il corpo umano non regge così tanto ____!
Non entrare in quel bagno. C'è ____ là dentro.
Mentre facciamo sesso, mi piace pensare a ____.
Finalmente! Un servizio che consegna ____ direttamente a casa tua.
Consiglio sexy: quando lui ti chiede quella cosa, sorprendilo con ____.
Hai problemi con ____? Prova ____!
Benvenuti! Volete iniziare la serata con ____?
Ciao Reddit! Sono ____. Chiedetemi qualsiasi cosa.
Come ho perso la verginità? ____.
Non so con che armi faremo la Terza guerra mondiale, ma la Quarta la faremo con ____.
Bevo per dimenticare ____.
Ho imparato a mie spese che non si consola un amico in lutto con ____.
Non avevo mai capito davvero ____ finché non ho incontrato ____.
Faccio una dieta detox: solo centrifugati di cavolo e ____.
Non sono un medico, ma credo che lei soffra di ____.
Scusi, prof, non ho fatto i compiti per colpa di ____.
In un mondo devastato da ____, il nostro unico conforto è ____.
In carcere, con 200 sigarette ti compri ____.
A Roma si sussurra che il Vaticano abbia una stanza segreta dedicata a ____.
Nel settimo girone dell'inferno, i dannati devono sopportare ____ per l'eternità.
Invece del carbone, la Befana ora porta ai bambini cattivi ____.
Non è ____ a rovinare una coppia, è ____.
Una volta sola vorrei sentirti dire: "Grazie, mamma. Grazie per ____."
Ragazzi, non mi serve la droga per sballarmi. Mi sballo con ____.
La vita dei cavernicoli era dura prima di ____.
Forse ci è nata così. Forse è ____.
I soldi non comprano l'amore, ma comprano ____.
Il mio piano per conquistare il mondo comincia con ____.
Prossimamente in libreria: Harry Potter e la camera di ____.
Nessuno si aspetta l'Inquisizione spagnola! Le nostre armi sono paura, sorpresa e ____.
Si dice che il piatto preferito del dittatore sia ____ ripieno di ____.
La scienza non spiegherà mai ____.
Passo 1: ____. Passo 2: ____. Passo 3: profitto.
Sì, ho ucciso ____. Come, chiedi? ____.
L'appuntamento al buio andava malissimo, poi abbiamo scoperto la passione comune per ____.
La gita scolastica è stata rovinata da ____.
I quattro cavalieri dell'Apocalisse: Pestilenza, Guerra, Carestia e ____.
Il segreto di un matrimonio duraturo: comunicazione, comunicazione e ____.
Trenitalia si scusa per il ritardo dovuto a ____.
Il tema del prossimo Eurovision: "Noi siamo ____".
Dicevano che eravamo pazzi, che non si poteva mettere ____ dentro ____. Si sbagliavano.
Il mondo non finirà con un botto, ma con ____.
Vi parla il comandante. Prepararsi per ____.
Stasera in TV: "Aiuto! Mio figlio è ____!"
Ultim'ora: quello che non sapete su ____ potrebbe uccidervi.
Ragazzi, l'idea è stata mia, ma ho seri dubbi su ____.
Scusate, signori, ho un appuntamento con ____.
A cosa rinuncio per la Quaresima? ____.
Cosa mi nascondono i miei genitori? ____.
Cosa ha fatto finire l'orgia di colpo? ____.
Cosa ho riportato da Amsterdam? ____.
Di cosa sanno i vecchi? ____.
Cosa ha fatto finire la mia ultima relazione? ____.
Cosa migliora con l'età? ____.
Cosa mi fa scoreggiare senza controllo? ____.
Cosa ha reso la vita difficile nel campo nudisti? ____.
Cosa ha lasciato questa macchia sul divano? ____.
Cosa ha reso così imbarazzante il mio primo bacio? ____.
Cosa rende la vita degna di essere vissuta? ____.
Cosa non manca mai di animare una festa? ____.
Cosa ti fa rimorchiare sempre? ____.
Cosa troverebbe la nonna inquietante, ma stranamente adorabile? ____.
Qual è il mio superpotere segreto? ____.
Cos'è questo odore? ____.
Cos'è questo rumore? ____.
Qual è la nuova dieta di moda? ____.
Qual è la nuova sorpresa dell'Happy Meal? ____.
Di cosa c'è un sacco in paradiso? ____.
Quando sarò miliardario, erigerò una statua di venti metri a ____.
Quando sarò Presidente del Consiglio, creerò il Ministero di ____.
Quando ero sotto acido, ____ si è trasformato in ____.
Quando sono in bagno, mi piace pensare a ____.
Il faraone non cedeva, così Mosè invocò la piaga di ____.
In fondo, ____ è solo ____.
Perché sono appiccicoso? ____.
Perché non riesco a dormire la notte? ____.
Perché mi fa male dappertutto? ____.
Con abbastanza tempo e pressione, ____ diventa ____.
Il tuo nulla osta di sicurezza è sospeso per il tuo passato vergognoso con ____.
Nella vecchia fattoria, ia ia o, c'era ____.
Solo tu puoi prevenire ____.
I topi da laboratorio escono dal labirinto il 50% più veloci dopo ____.
Grazie a Dio esistono l'alcol e ____.
Questa è la chiesa, questo è il campanile, apri le porte e c'è ____.
`),
classico: L(`
Al mio funerale voglio solo ____.
Il medico mi ha dato sei mesi di vita. Li passerò con ____.
Ultime parole famose: "____".
Il segreto per vivere fino a cent'anni? ____.
Hanno trovato il corpo. Accanto c'era solo ____.
Il mio psicologo dice che il problema non sono io, ma ____.
All'inferno, la colazione è ____.
Cosa c'è scritto sulla mia lapide? "Qui giace uno che amava ____."
Il nuovo corso di formazione aziendale si intitola "Gestire ____".
Il capo mi ha licenziato via WhatsApp per colpa di ____.
Il mio ex mi ha lasciato un biglietto: "È finita. Colpa di ____."
Cosa mi ha detto la cartomante? "Nel tuo futuro vedo ____."
La mia autobiografia si intitolerà "Io, ____ e altri disastri".
Nel mio curriculum, alla voce "hobby", ho scritto ____.
Il motivo per cui non mi invitano più alle feste: ____.
Il peggior regalo di compleanno della mia vita: ____.
Quando arriva l'apocalisse, la prima cosa che salvo è ____.
L'unica cosa che mi fa alzare dal letto la mattina: ____.
Il mio superpotere inutile: ____.
Cosa trovi in fondo alla borsa di una persona disperata? ____.
Il santo protettore dei casi persi, delle bollette e di ____.
Su Tripadvisor l'inferno ha una stella. Motivo: ____.
La nuova app per incontri ti abbina in base a ____.
Il tema del mio prossimo podcast: ____.
Sono andato a confessarmi e il prete è svenuto sentendo ____.
Cosa c'è nella scatola che mio padre tiene chiusa in garage? ____.
Il medico legale ha scritto: "Causa del decesso: ____."
Ho cercato su Google i sintomi e mi è uscito ____.
La mia dieta funziona. Mangio solo ____.
Mia madre è delusa da me. Ultimo motivo: ____.
Il dentista mi ha guardato in bocca e ha trovato ____.
Il motivo per cui il mio cane mi evita: ____.
Il mio terapeuta si è licenziato dopo che gli ho parlato di ____.
Alla riunione di condominio si è discusso a lungo di ____.
Il nuovo profumo di lusso sa di ____.
Nel bugiardino del mio farmaco c'è scritto: "Può causare ____."
Cosa sussurra il diavolo quando non riesci a dormire? "____."
Ho perso il lavoro, la casa e ____. Però sto bene.
La crisi di mezza età mi ha portato a ____.
Il segreto del mio matrimonio felice è ____.
Il motivo per cui il mio gruppo WhatsApp di famiglia è esploso: ____.
Cosa mi faceva più paura da bambino? ____.
Il pensiero intrusivo delle tre di notte: ____.
Il premio come dipendente del mese va a chi ha inventato ____.
In paradiso c'è la fila per ____.
Il mio ultimo desiderio: ____.
La cosa più triste che ho visto oggi: ____.
Il rimedio della nonna contro ogni malattia: ____.
L'ultima cosa che vedi prima di morire: ____.
La mia ex mi ha lasciato per ____. E ha fatto bene.
Il titolo del film sulla mia vita: "Tutto per ____".
Cosa ho trovato nella cronologia di mio padre? ____.
Il colloquio è andato bene finché non ho nominato ____.
Il motivo ufficiale della chiusura della palestra: ____.
Il nuovo Ministero della Felicità promette ____.
La settima piaga d'Egitto, quella che hanno tagliato: ____.
Il mio corpo è un tempio. Un tempio dedicato a ____.
Prossimamente in TV: "Sopravvivere a ____".
Cosa c'è dietro la porta che il prete non apre mai? ____.
Il fantasma di casa mia si lamenta di ____.
La mia ansia ha un nome. Si chiama ____.
L'ottavo vizio capitale: ____.
Durante il terremoto ho salvato solo ____.
Mi hanno sospeso dal lavoro per ____ in sala riunioni.
Nella sua ultima lettera il nonno ha confessato ____.
Il prossimo tatuaggio di mio zio rappresenterà ____.
Il centro benessere offre un nuovo trattamento: ____.
Ho chiesto un segno al cielo. È arrivato ____.
Il vero motivo per cui i dinosauri si sono estinti: ____.
La prima regola del club dei disperati: non parlare mai di ____.
Il manuale di sopravvivenza ha un solo capitolo: ____.
La nuova religione si basa interamente su ____.
Cos'hanno trovato gli archeologi nella tomba del faraone? ____.
Il vicino mi ha denunciato per ____.
Il motivo per cui ho cambiato città: ____.
Il dolce tipico dell'inferno: ____.
Nel mio armadio ci sono due scheletri e ____.
La crociera della terza età prevede ____ alle dieci di sera.
Il portafortuna più sfortunato del mondo: ____.
La nuova serie true crime parla di ____.
Cosa non dire mai al primo appuntamento? "____."
Il nuovo integratore promette di curare ____.
L'ultima volta che ho pregato è stato per ____.
Mi hanno cacciato dal coro della chiesa per ____.
Prima ____, poi ____. Così è finito il mio matrimonio.
Ho lasciato tutto in eredità a ____, tranne ____.
Il prete ha detto che ____ è peccato, ma ____ no.
____ è la seconda causa di morte in Italia, dopo ____.
Il mio capo mi ha promosso per ____, poi licenziato per ____.
Cara Posta del Cuore, il mio partner ama ____. Io preferisco ____.
Il mio oroscopo dice: oggi evita ____ e cerca ____.
Per il mio funerale ho chiesto ____ e una banda che suona ____.
Al pronto soccorso mi hanno chiesto: "____ o ____?"
La mia vita in due parole: ____ e ____.
Il nuovo reality: dieci concorrenti, un'isola, ____ e ____.
Non è ____ se c'è di mezzo ____.
Se rinasco, voglio tornare come ____ per vendicarmi di ____.
La ricetta della felicità: un cucchiaio di ____ e un pizzico di ____.
Il menù del cenone in purgatorio: ____ con contorno di ____.
Il diavolo ha accettato la mia anima in cambio di ____ e ____.
`),
piccante: L(`
La mia safe word è ____.
Cosa ho trovato nel comodino dei miei genitori? ____.
Il segreto di una notte di passione: ____.
Su OnlyFans il contenuto più richiesto è ____.
Il mio ex a letto era come ____.
La nuova posizione del Kamasutra si chiama ____.
Cosa urlava la vicina alle tre di notte? "____!"
Al primo appuntamento ho capito che era finita quando ha tirato fuori ____.
Il sexy shop del paese vende solo ____.
Il mio feticcio segreto: ____.
La luna di miele è finita al pronto soccorso per colpa di ____.
Cosa c'è nella cronologia in incognito del parroco? ____.
Il nuovo gusto di preservativo: ____.
L'addio al celibato è degenerato quando è arrivato ____.
Tinder mi ha abbinato con ____.
Il messaggio piccante più imbarazzante della mia vita: "____".
La suocera ha trovato nel bucato ____.
Cosa si dice dopo una notte deludente? "____."
Il motivo per cui non facciamo più l'amore: ____.
Il manuale del perfetto amante, capitolo uno: ____.
La mia fantasia più inconfessabile coinvolge ____.
Lo spogliarellista alla festa della zia era vestito da ____.
Il film a luci rosse girato in Puglia si intitola "____".
Il ginecologo ha detto: "Signora, questo non è ____."
Dieci sedute dal sessuologo sono servite solo a scoprire ____.
La notte di San Valentino è finita con ____.
Il segreto della vita sessuale del nonno a novant'anni: ____.
Il cuscino del motel ha visto ____.
Cosa sussurra un marito dopo quarant'anni di matrimonio? "____."
Gioco di ruolo a letto: io facevo ____, lui il carabiniere.
L'app per le coppie mi ha suggerito ____.
Il nuovo giocattolo erotico della Coop si chiama ____.
Il vibratore della nonna funziona a ____.
Il parroco ha scomunicato mezzo paese per ____.
Preliminari: ____. Gran finale: ____.
Lei voleva ____, lui ha portato ____.
Nel mio letto non entreranno mai due cose: ____ e ____.
Mi eccito pensando a ____, ma mi spengo davanti a ____.
Il film a luci rosse italiano: trama di ____, finale con ____.
Ho perso la verginità tra ____ e ____.
`),
hard: L(`
Il mio partner mi ha chiesto di provare ____. Abbiamo chiamato un idraulico.
La mia categoria preferita su un sito porno: ____.
Il segreto per un rapporto orale da dieci e lode: ____.
Il mio vicino ha la stanza dei giochi piena di ____.
Durante l'orgia del condominio qualcuno ha portato ____.
Il nuovo giocattolo anale più venduto si chiama ____.
La cosa più strana che ho infilato in camera da letto: ____.
Il mio ex aveva un feticcio per ____.
Il motivo per cui mi hanno cacciato dal club privé: ____.
Il porno più cercato in Puglia: "____ alla barese".
Il preliminare definitivo: ____.
La mia prima volta è durata quanto ____.
Il sexy shop ha esaurito ____. Grazie, zio.
La cosa che urlo durante l'orgasmo: "____!"
Il nome d'arte del mio cugino attore porno: ____.
Nel cassetto della mamma ho trovato ____. Non dormo più.
Il manuale del sesso tantrico consiglia ____.
Scambismo, regola numero uno: mai portare ____.
La posizione più pericolosa del Kamasutra: ____.
Mi hanno chiesto di fare sesso a tre. Il terzo era ____.
Cosa c'è sul set di un film porno a basso costo? ____.
Il mio safeword è saltato quando è arrivato ____.
La recensione a una stella del mio partner: "____".
Ho finito il lubrificante e ho usato ____.
Il nuovo servizio del motel: camera, colazione e ____.
Prima ____, poi ____: la sveltina perfetta.
Nel mio porno preferito c'è sempre ____ con ____.
Lui portava ____, lei portava ____. Nessuno ha portato i preservativi.
A letto sono come ____: veloce, rumoroso e ____.
Il dildo della zia ha tre velocità: ____, ____ e il Giudizio Universale.
`),
storia: L(`
Mussolini faceva arrivare i treni in orario grazie a ____.
La vera causa della caduta dell'Impero Romano: ____.
Hitler fu bocciato all'Accademia di Belle Arti per colpa di ____.
Nel bunker, l'ultima richiesta del Führer è stata ____.
Napoleone era basso, ma compensava con ____.
Nella lettera mai spedita a Beatrice, Dante scriveva: "____."
La Gioconda sorride perché pensa a ____.
Nerone ha bruciato Roma per colpa di ____.
Dal balcone di Piazza Venezia, il Duce annunciò ____.
Caravaggio fu bandito da Roma per aver dipinto ____.
La Divina Commedia ha un girone segreto per chi ama ____.
Machiavelli ha scritto Il Principe ispirandosi a ____.
Stalin aveva un solo hobby: ____.
Il vero motivo dello sbarco in Normandia: ____.
Il Titanic è affondato per colpa di ____.
Le ultime parole di Giulio Cesare: "Anche tu, ____?"
Freud ha concluso che in fondo tutto si riduce a ____.
Il Rinascimento è nato perché i Medici avevano bisogno di ____.
Nel suo diario segreto, il Duce confessa ____.
La Guerra Fredda è finita grazie a ____.
Gregor Samsa si è svegliato trasformato in ____.
Leonardo aveva progettato anche ____, ma l'ha tenuto nascosto.
Lo sbarco sulla Luna fu girato a Cinecittà con ____.
La Repubblica di Salò era famosa soprattutto per ____.
Nietzsche è impazzito dopo aver visto ____.
L'ultima lettera di Van Gogh diceva: "Mi manca solo ____."
Garibaldi ha unito l'Italia, ma si è dimenticato ____.
L'Inquisizione mandava al rogo chi praticava ____.
Il Muro di Berlino è crollato perché qualcuno ci ha appoggiato ____.
Il nuovo libro di storia dedica un capitolo intero a ____.
Cleopatra conquistò Cesare e Marco Antonio con ____.
I Borboni hanno perso il Regno per colpa di ____.
Il complotto più credibile della storia: ____.
Hitler e Mussolini a cena: antipasto di ____, dolce di ____.
Nel 1492 Colombo cercava ____ e ha trovato ____.
____: la vera arma segreta di Hitler. Peccato per ____.
Prima di Waterloo, Napoleone ha mangiato ____ e bevuto ____.
Roma non fu fondata da Romolo e Remo, ma da ____ e ____.
Il Duce ha bonificato l'Agro Pontino e ____, ma non ____.
Marx aveva ragione su ____ e torto su ____.
`),
meme: L(`
Il mio OnlyFans ha un solo abbonato: ____.
Il contenuto esclusivo più pagato del mio OnlyFans: ____.
Nel 2026 per diventare virale basta ____.
Il nuovo trend di TikTok: filmarsi mentre ____.
Il mio algoritmo di TikTok è convinto che io ami ____.
Ho chiesto a ChatGPT come salvare il mio matrimonio. Risposta: "____."
Il nuovo personaggio dell'Italian Brainrot è ____.
La mia aura è scesa a zero quando ____.
Il mio psicologo dice che sono delulu per colpa di ____.
La red flag che ignoro sempre: ____.
Il mio ex mi ha ghostato. L'ultimo messaggio era: "____".
Nella foto profilo di Tinder ho messo ____.
Il nonno ha scoperto i social e ora pubblica ____.
La storia Instagram che ho cancellato dopo tre secondi: ____.
L'influencer ha chiesto scusa piangendo per ____.
Il "Get Ready With Me" di un becchino: ____.
La nuova sfida virale: mangiare ____ in diretta.
Il codice sconto più triste del mondo: "____".
"Il 2026 è il nuovo 2016": ho ripubblicato una mia foto con ____.
Il mio vocale da sette minuti parlava di ____.
L'intelligenza artificiale ha generato una foto di me con ____.
Su Vinted ho venduto ____ a un tizio molto inquietante.
La mia situationship è finita per colpa di ____.
Ho perso tutti i follower dopo aver pubblicato ____.
Il palinsesto del podcast di mio cugino: ____.
L'abbonamento premium all'aldilà include ____.
Il contenuto che OnlyFans ha rifiutato: ____.
Il mio sponsor su Instagram è ____.
Dopo la palestra ho fatto il fit check con ____.
La bio di Instagram della nonna: "____".
OnlyFans: ____ in vendita a 9,99 al mese, ____ come extra.
Il mio feed: metà ____, metà ____.
Prima era ____, ora fa contenuti su ____.
L'algoritmo mi propone solo ____ e ____.
L'influencer di provincia sponsorizza ____ e ____.
`),
funerale: L(`
Il necrologio diceva: "Ci ha lasciati serenamente, circondato da ____."
Il prete ha sbagliato nome durante l'omelia e ha parlato di ____.
Lo zio al funerale non piangeva. Pensava a ____.
Nella bara, insieme al nonno, abbiamo messo ____.
La zia ha portato al funerale una teglia di ____ e un vassoio di ____.
Il testamento si apre con: "A mia moglie lascio ____."
Al cimitero c'è un nuovo servizio a pagamento: ____.
L'agenzia funebre offre il pacchetto premium con ____.
Il defunto amava due cose: ____ e ____.
Le ultime volontà del nonno: "Spargete le mie ceneri su ____."
Al rinfresco dopo il funerale è finito tutto tranne ____.
Durante la veglia funebre è partita la suoneria con ____.
Il cugino è arrivato al funerale con ____. Nessuno ha detto niente.
La lapide più bella del cimitero ha scolpito sopra ____.
Il notaio ha letto il testamento e tutti hanno scoperto ____.
Il becchino del paese ha un hobby: ____.
Mia nonna prepara già il suo funerale. Per ora ha scelto ____.
Il primo pensiero della vedova: ____.
Cosa si dice alle condoglianze quando non sai cosa dire? "____."
La foto sulla lapide è stata scelta male: c'è ____.
La messa di trigesimo è stata interrotta da ____.
Il carro funebre si è fermato per ____.
La parente lontana che compare solo ai funerali porta sempre ____.
Il motivo per cui la nonna va al cimitero tutti i giorni: ____.
Lo zio ha lasciato in eredità ____, un debito e ____.
Al funerale del capo l'ufficio ha mandato ____.
La lite per l'eredità è nata per colpa di ____.
Il discorso funebre più breve della storia: "____."
Cosa nasconde ogni famiglia nella cappella di famiglia? ____.
La compagnia di assicurazioni non paga se la morte è causata da ____.
Il nonno è morto felice. Stava guardando ____.
Il defunto si è presentato in sogno alla zia per dire: "____."
Al cimitero, sulla tomba accanto, c'è sempre ____.
Il necrologio sul giornale era sbagliato: diceva ____.
La vicina ha pianto più di tutti. Si è scoperto che ____.
La bara era troppo piccola per ____.
Abbiamo messo nel loculo del nonno il suo bene più prezioso: ____.
La parrocchia ha alzato il prezzo della messa per ____.
Le pompe funebri fanno lo sconto se porti ____.
L'epitaffio che ho scelto per me: "Finalmente libero da ____."
Il nonno ha lasciato a me ____ e a mio fratello ____.
Al funerale la zia urlava ____, mentre lo zio cercava ____.
Il defunto voleva essere ricordato per ____, non per ____.
La cremazione è stata rimandata per colpa di ____ e ____.
Due cose che non mancano mai a un funerale: ____ e ____.
Mia madre al cimitero porta i fiori al nonno e ____ alla nonna.
Al funerale ho pianto per ____. Il morto non c'entrava niente.
Il notaio ha detto: "Ereditate tutto, ma prima dovete ____."
Il prete ha chiuso la messa ricordando a tutti ____.
Le ceneri del nonno sono finite per sbaglio in ____.
`),
natale: L(`
A Natale, al posto del presepe, mia madre ha messo ____.
Babbo Natale quest'anno porta solo ____.
La letterina a Babbo Natale di un adulto disperato: "Vorrei solo ____."
Il cenone della Vigilia è stato rovinato da ____.
La tombola di famiglia è finita in tribunale per colpa di ____.
Al posto della stella cometa, i Re Magi hanno seguito ____.
Il regalo riciclato che gira in famiglia da dieci anni: ____.
Cosa c'è davvero nel panettone della zia? ____.
Durante la messa di mezzanotte il nonno si è svegliato urlando ____.
Il nuovo personaggio del presepe di quest'anno: ____.
Il discorso di Natale del capofamiglia parla sempre di ____.
Lo zio a Natale si siede sempre accanto a ____.
A Santo Stefano si mangia ciò che resta, cioè ____.
La Befana mi ha portato carbone e ____.
L'albero di Natale è caduto addosso a ____.
Il canto di Natale che fa piangere tutti parla di ____.
A tavola è vietato parlare di politica, religione e ____.
La parente che chiede sempre "e la fidanzata?" ha portato ____.
L'unico motivo per cui vado al pranzo di Natale: ____.
A Capodanno ho promesso di smettere con ____.
Il botto di Capodanno più pericoloso del quartiere: ____.
La renna preferita di Babbo Natale è morta di ____.
Gli elfi di Babbo Natale hanno scioperato per ____.
Sotto l'albero c'era un pacco. Dentro: ____.
Il cenone è saltato. Al suo posto abbiamo mangiato ____.
Il mio buon proposito per l'anno nuovo: ____.
Il vero spirito del Natale è ____.
Nella calza della Befana per gli adulti c'è ____.
Il bambinello nel presepe è stato sostituito da ____.
La cugina ha annunciato a tavola ____.
Il nuovo film di Natale: una famiglia, un cenone e ____.
Il calendario dell'Avvento dei disperati: dietro ogni finestrella c'è ____.
Il pastore del presepe che nessuno vuole: quello con ____.
Natale con i tuoi, Pasqua con ____.
Babbo Natale è stato arrestato per ____.
La mamma ha cucinato ____ per ventidue persone e ____ per il gatto.
Quest'anno al presepe abbiamo aggiunto ____ al posto di ____.
A Natale si gioca a ____ finché qualcuno non tira fuori ____.
Lo zio ha regalato a tutti ____. A me ha regalato ____.
Il cenone ideale: ____ come antipasto e ____ come dolce.
Babbo Natale ha due liste: chi ha fatto ____ e chi ha fatto ____.
Il bigliettino nel regalo della nonna: "Per ____. Non dirlo a ____."
`),
sud: L(`
Al matrimonio in paese, la busta minima è ____.
La processione del santo patrono si è fermata davanti a ____.
In paese tutti sanno di ____, ma nessuno ne parla.
La nonna ha un rimedio per il malocchio: ____.
Il bar della piazza è l'unico posto dove si parla di ____.
Alla cresima di mio cugino il regalo era ____.
Il vicino di casa ha costruito abusivamente ____.
In estate al paese tornano tutti per ____.
La nonna cucina il ragù da sei ore e intanto pensa a ____.
Il padre di famiglia alla domenica guarda solo ____.
Il primo comandamento di ogni mamma del Sud: ____.
La signora del piano di sopra vede tutto, anche ____.
Al pranzo della domenica il secondo piatto è sempre ____.
In paese chi non va a messa finisce con ____.
Il motivo per cui il paese ha tolto il saluto a mia zia: ____.
La sagra di quest'anno è dedicata a ____.
Alla festa patronale, i fuochi d'artificio hanno colpito ____.
Il santo del paese fa miracoli solo per ____.
Il matrimonio di mio cugino è durato tre giorni a causa di ____.
Alla cresima il padrino deve regalare almeno ____.
La nonna mi ha messo in valigia ____.
La bomboniera più brutta mai vista conteneva ____.
Cosa si urla dal balcone a mezzogiorno? "____!"
Il cornetto rosso protegge da tutto tranne ____.
Lo zio emigrato al Nord torna in paese con ____.
Al mercato il pescivendolo urla: "Signò, guarda ____!"
La ricetta segreta della nonna contiene ____.
Il ragazzo del paese che ce l'ha fatta: ora vende ____.
In spiaggia, la famiglia accanto ha portato ____.
La mamma chiede sempre: "Hai mangiato? Hai preso ____?"
Il vicino ha appeso fuori dal balcone ____.
Il motivo per cui la processione dura sei ore: ____.
Al bar del paese ti fanno credito solo se ____.
La suocera ha portato al battesimo ____.
L'unica legge rispettata in paese: ____.
La zia ha due passioni: i santi e ____.
In paese ____ vale più di ____.
Il matrimonio perfetto al Sud: tre giorni di ____ e una vita di ____.
La nonna dice: "Prima ____, poi ____, e poi tutto il resto."
Al paese il ____ è sacro, ma ____ di più.
Per la festa del santo hanno portato in processione ____ al posto di ____.
Al pranzo della domenica si parla solo di ____ e ____.
La mamma ha detto: "Non uscire senza ____ e torna prima di ____."
Mio padre ha ristrutturato casa e ha trovato ____ nel muro.
Mia zia ha fatto un voto al santo: niente ____ per un anno.
`),
assurdo: L(`
Un pinguino in giacca e cravatta mi ha chiesto ____.
Il nuovo gusto di gelato: ____ variegato a ____.
Nel 2087 l'umanità comunica solo tramite ____.
La lavatrice ha smesso di funzionare e ora parla di ____.
Gli alieni sono atterrati e hanno chiesto subito ____.
Il mio frigorifero ha aperto un profilo social dedicato a ____.
Il piccione del balcone mi ricatta con ____.
La luna si è licenziata per ____.
Sono stato rapito dagli gnomi. In cambio chiedono ____.
La nuova moneta ufficiale dell'Unione Europea: ____.
Il mio sosia di un universo parallelo vive di ____.
Il polpo, il fisarmonicista e ____ entrano in un bar.
Il rettiliano mi ha offerto ____ in cambio di ____.
`),
},
a: {
compagnia: L(`
Svale che inventa un gioco alle due
il telefono di Svale con trecento schede aperte
Svale che chiede a Claude anche cosa mangiare
la tombola di Svale con regole a sorpresa
Sara in ritardo di quaranta minuti
Sara che dice "arrivo" ancora in pigiama
il vocale di Sara di undici minuti
Luna che prende tutto troppo sul serio
la fase lunare di Luna
Luna che sparisce senza salutare
Gabriele che giura di non bere più
Gabriele al terzo spritz
le teorie di Gabriele alle quattro di notte
Gaia che organizza tutto con il foglio Excel
il gruppo WhatsApp fondato da Gaia
Gaia che racconta lo stesso aneddoto, ancora
Alceste, nome da tragedia greca
Alceste che parla come un filosofo dell'Ottocento
il dramma esistenziale di Alceste al bar
il nonno immaginario di Alceste
Christian che conosce sempre uno che conosce uno
la playlist di Christian alle feste
Christian che arriva con un amico mai visto
Giulia che fa le storie Instagram a tutto
la borsa di Giulia, buco nero tascabile
Giulia che prenota e poi disdice
Elena che risponde dopo tre giorni
le spunte blu di Elena
Elena che giudica in silenzio
Raffaella che non perdona e non dimentica
la lista nera di Raffaella
la vendetta lenta e paziente di Raffaella
Angela e la sua faccia da santa
Angela che sa tutto di tutti
il rosario di Angela usato come arma
Andrea che ha sempre una scusa pronta
Andrea che sparisce quando arriva il conto
la macchina di Andrea, una discarica su ruote
la cena da Svale coi piatti di plastica
la vacanza della compagnia finita in pronto soccorso
il conto diviso in dodici con la calcolatrice
il fantacalcio della compagnia e le sue faide
la foto di gruppo in cui nessuno sorride
il compleanno a sorpresa scoperto da tutti
il karaoke della compagnia, crimine contro l'umanità
la discussione su chi guida al ritorno
il pranzo della domenica a casa di Raffaella
la grigliata di Gabriele con la carne bruciata
il segreto di Sara che sanno tutti
la cotta segreta di Luna, nota a tutti
la crisi di mezza età anticipata di Christian
Giulia che si perde nel bagno del Ianus
il tatuaggio di Elena di cui si pente
la suocera di Angela
il cugino di Andrea, sempre lui
Svale e Alceste che litigano sulle regole
Gaia e Giulia che parlano insieme senza ascoltarsi
Sara e Luna alla quarta bottiglia
la vacanza di gruppo raccontata cento volte
la chat della compagnia silenziata da tutti
il messaggio "chi c'è stasera?" senza risposte
la sedia vuota di chi ha dato buca
le dodici opinioni diverse sul ristorante
il ristorante scelto da Svale, sempre lo stesso
il Secret Santa della compagnia
il Secret Santa da cinque euro di Andrea
il regalo riciclato di Christian
il pigiama party di Gaia a trent'anni
la serata giochi da tavolo finita in rissa
il Monopoly di Svale con le regole sue
il sonnambulismo di Alceste in campeggio
la paura del buio di Gabriele
le scarpe nuove di Giulia, già sporche
la dieta di Elena che inizia sempre lunedì
il lunedì di Elena che non arriva mai
le lacrime di Raffaella al film dei cartoni
la messa domenicale di Angela con l'ansia
lo stand-up comedy di Andrea senza risate
la terapia di gruppo della compagnia
il funerale di Svale organizzato con un'app
le ceneri di Alceste sparse al Calmo
l'eredità di Gabriele: tre bollette e un cactus
la lapide di Sara con scritto "arrivo"
l'oroscopo di Luna preso come legge
Christian geloso del proprio gatto
Giulia che piange al matrimonio di sconosciuti
Elena che fa spoiler su tutto
le note vocali di Raffaella come podcast
Angela che prega per la compagnia, inutilmente
Andrea che si dimentica il portafoglio dal 2019
lo screenshot di Gaia pronto per ogni occasione
il passato oscuro di Svale prima dei giochi
le storie Instagram di Gabriele che nessuno guarda
il cane di Luna, più simpatico di Luna
Sara al volante, pericolo pubblico
la cucina di Christian, arma batteriologica
il compleanno di Alceste dimenticato da tutti
il bagno di Giulia con trecento creme
la pazienza di Elena finita nel 2021
la pizza da dividere in dodici
il funerale di Svale col QR
la bara di Alceste con il Wi-Fi
la lapide di Gabriele con scritto "ultimo spritz"
le ceneri di Christian nella moka
Raffaella che risorge solo per avere ragione
il necrologio di Andrea scritto da ChatGPT
Angela all'inferno che fa la rappresentante
il fantasma di Gaia che riordina la chat
la veglia funebre di Luna con l'oroscopo
Sara in ritardo anche al proprio funerale
Elena che risponde ai messaggi dall'aldilà
Giulia che fa la storia Instagram dalla bara
l'eredità di Svale: diciassette giochi incompiuti
la tomba di Andrea pagata da Christian
il loculo condiviso di Sara e Luna
il diavolo che chiede ad Alceste di tacere
il patto col diavolo firmato da Gaia
la seduta spiritica per richiamare Gabriele
il prete che sbaglia il nome di Raffaella
la vedova allegra di Christian
il testamento di Angela, quaranta pagine di rancore
il cimitero dove riposa la dignità di Andrea
il corteo funebre organizzato da Gaia su Excel
la cremazione di Elena con lo spoiler finale
il santino di Svale con la foto brutta
la messa per Luna col karaoke
la bara di Giulia con lo specchio
il discorso funebre di Alceste di due ore
l'anima di Sara venduta su Vinted
l'aldilà di Gabriele, uno spritz infinito
un tramonto al Calmo pagato quanto un mutuo
la fila all'ingresso del Ianus
il buttafuori del Ianus che ci odia
una serata da Redaca, per penitenza
Redaca come punizione per chi perde
la prenotazione da Redaca fatta per sbaglio
Andrea che propone Redaca, di nuovo
lo spritz del Calmo diviso in dodici
il ritorno da Giovinazzo alle cinque
Svale che fa le storie al Calmo
Sara che arriva al Ianus a chiusura
il tavolo al Calmo prenotato da Gaia
il dopo Ianus con il panzerotto
il funerale di Alceste celebrato da Redaca
l'aperitivo al Calmo che diventa colazione
il parcheggio impossibile del Calmo
la fila per entrare al Ianus
il buttafuori del Ianus che ci ricorda tutti
Redaca, sempre lui, purtroppo
la serata da Redaca che nessuno ricorda
il cocktail da Redaca che sa di rimpianto
il dopo-Ianus col panzerotto
il tavolo prenotato da Redaca per pietà
`),
originale: L(`
postare su X
(sto facendo gli esercizi di Kegel adesso)
50 mg di Zoloft al giorno
50.000 volt dritti sui capezzoli
un etto di eroina nera
un sacchetto di fagioli magici
una colazione equilibrata
una palla di cerume, sperma e unghie
un gran polverone per niente
un uccello che caga stronzi umani
uno schiaffo a mano aperta
un buco del culo sbiancato
un tumore al cervello
un secchio di teste di pesce
una carezza sull'interno coscia
un cammello dei cartoni che fuma beato
un gatto... con le mani
una panca da sculacciate in ciliegio
un frigo portatile pieno di organi
una crocifissione
un koala tenerissimo, ma con la clamidia
un raggio della morte
una connessione internet decente, cazzo
un preservativo difettoso
una festa di compleanno deludente
un falco con il cappuccio in testa
una scorreggia vaginale
una scorreggia che sveglia i giganti
un pelato grasso di internet
una Fleshlight
una boccaccia
una tonnellata di mandorle, cazzo
un'antilope piena d'aria
una bella annusata
un gorilla bello forte
un filo di sperma che brilla al sole
un macchiato di soia senza zucchero, grande
un'orda di vichinghi
un disastro ambulante
un'intera vita di tristezza
un tornado di fuoco, letteralmente
un bambino fissato con i dinosauri
il pubblico in studio
un tenore di vita bassissimo
una mucca pazza
un uomo sull'orlo dell'orgasmo
una danza di corteggiamento
un micropene
un maialino con impermeabile e stivaletti
un uomo di mezza età sui pattini
un minuto di silenzio
una scimmia che fuma il sigaro
una donna molto più giovane
un omicidio efferato
un Tamagotchi trascurato
una bella tazza di tè
un ananas con la clamidia
una sega triste
un'insalata per uomini fatta di metallo
una sorpresa salata
una festa della salsiccia
un assolo di sassofono
uno squalo!
un dio triste con i capezzoli sporchi
una piramide di teste mozzate
un cappello molto figo
un pelo pubico vagante
un fucile ad acqua pieno di piscio
un'esplosione termonucleare
mille scozzesi che alzano il kilt insieme
un paradosso temporale
un cavallino minuscolo
una tribù di guerriere
una rete di bugie
un mulino a vento pieno di cadaveri
una tartaruga che morde la punta del pene
un assorbente appena usato
un intero panetto di burro
un burrito piccante a colazione
l'astinenza
accettare le cose come stanno
drogarsi il drink da solo per sbaglio
l'ascolto attivo
rubare davvero le caramelle a un bambino
fregarsene, una volta tanto
le perle anali
annunciare che sto per venire
l'ennesimo film di vampiri
l'autocannibalismo
il deodorante che sa di adolescente
palle, palle grosse, palle enormi
essere un adulto pieno di impegni importanti
essere stronzo con i bambini
essere un dinosauro
essere una bestia che nessuno può amare
essere un fottuto stregone
saper parlare con gli elefanti
andare a fuoco
essere ricco
essere favoloso
tartarughe d'assalto con l'alito acido
sangue, fatica, lacrime e sudore
le caccole
riempire la casa di trappole contro i ladri
tre peni intrecciati come una liquirizia
mettersi a cantare e ballare all'improvviso
la Brexit
il portaspazzolino adatto al mio stile
tonno in scatola con extra delfino
proporre una cosa a tre con nonchalance
le catapulte
i centauri
le motoseghe al posto delle mani
il carisma
sesso anale sbarazzino
le armi chimiche
i bambini al guinzaglio
la cavalleria
pezzi di autostoppista morto
la faccia tosta
bastonare i cuccioli di foca
il Cazzosauro, il dinosauro più arrapato
i combattimenti tra galli
l'università
una sicurezza di sé del tutto ingiustificata
nascondere un'erezione
il sesso consensuale
i consulenti aziendali
il Cookie Monster che divora le ostie
la riabilitazione ordinata dal giudice
coprirmi di parmigiano perché sono una pizza
debiti paralizzanti
la metanfetamina
le coccole
gli operatori del servizio clienti
potenziamenti cibernetici
i problemi con papà
la carta di credito di papà
forze oscure fuori dal nostro controllo
Darth Vader
uccelli morti dappertutto
genitori morti
le dighe dentali
negare il sesso per giocare ai videogiochi
distruggere le prove
le foto del pisello
cenare con le sagome del cast di Friends
pannolini sporchi
fare sesso nei parcheggi mentre altri guardano
farlo nel culo
fare la cosa giusta
la pizza dolce agli Oreo
i doppi arcobaleni
coglioni con l'iPhone
bere da solo
bere dal water e mangiare spazzatura
far cadere un lampadario sui nemici
i druidi
i cerchi di tamburi
i conati a vuoto
morire e risorgere miracolosamente
morire di dissenteria
morire
mangiare un po' troppa lampada
l'ecstasy
le mutande commestibili
l'elettricità
le cellule staminali embrionali
emergere dal mare e devastare Tokyo
le emozioni
la disfunzione erettile
stabilire la propria dominanza
l'eterna figaggine
esattamente quello che ti aspetti
Excalibur
scambiarsi convenevoli
gli esistenzialisti
aspettare un rutto e vomitare per terra
spiegare come funziona la vagina
le esplosioni
jeans attillatissimi
svanire nel nulla
le guarigioni per fede
le tette finte
la carestia
scoreggiare e andarsene
la paura stessa
la cacca infuocata
il ditalino
riempire mio figlio di spaghetti
un'alluvione improvvisa
i preservativi aromatizzati
i batteri mangiacarne
gli uccelli che non volano
i serpenti volanti del sesso
il prepuzio
la mascolinità fragile
i campioni omaggio
l'attrito
il fuoco amico
gli amici che si mangiano tutti gli snack
amici con benefici
il nudo integrale
rime da paura
Gandalf
Gengis Khan
i piercing ai genitali
una vera connessione umana
il porno tedesco nelle segrete
farsi schiacciare da un distributore automatico
farsi venire addosso
ubriacarsi di collutorio
un brutto incidente d'auto
sposarsi, fare figli, andare in pensione, morire
rimanere incinta di nuovo
sballarsi forte
arrabbiarsi così tanto da farselo venire duro
i fantasmi
dare il 110%
partorire l'Anticristo
i combattimenti tra gladiatori
le docce dorate
le capre che mangiano lattine
i goblin
Dio
un giorno intero senza masturbarsi
annusare le ascelle della gente
il riscaldamento globale
la nonna
la pelata del nonno
profanare le tombe
tirare fuori le palle
gli uomini che non richiamano
mezzo chilo di eroina purissima
preliminari fatti a metà
fanfiction erotica su Harry Potter
avere un pene
avere due ani al posto degli occhi
sogni grandi e nessun modo per realizzarli
fare sesso per la prima volta
fare sesso mentre il cane guarda
orfani commoventi
l'eroina
le iniezioni di ormoni
gli incidenti con la depilazione laser
la carne di cavallo
le cure palliative
il formaggio fuso
la gente figa
quanto è bello stare sotto funghi
quanta erba ci compri con venti euro
sniffare vernice spray
bicipiti enormi
"incidenti" di caccia
inseguire una forma di formaggio giù dalla collina
ferire chi mi è più vicino
sono amico di tuo padre su Facebook
l'impotenza
jodel inappropriati
il disegno intelligente
sogni insopportabilmente vividi
invadere la Polonia
la sindrome dell'intestino irritabile
gli italiani
giudicare tutti
i piloti kamikaze
le palline di Kegel
le crocchette per cani
baciare la nonna e staccarle la spina
le mine antiuomo
deporre un uovo
un messaggio in segreteria imbarazzante
la lebbra
lasciarsi andare
salire di livello
leccare le cose per dire che sono tue
ascoltare i suoi problemi senza risolverli
mangiare merda, letteralmente
vivere in un bidone della spazzatura
fantasie sui boscaioli
la carne d'uomo
il mansplaining
un sacco di pipistrelli
una siccità devastante
la masturbazione
il tempo per me
i meme
uomini che parlano dei loro sentimenti
la rabbia mestruale
la mamma
l'ambiguità morale
più cazzo di elefante del previsto
l'herpes
Mastro Lindo, proprio dietro di te
ferite multiple da taglio
uccidere i nostri genitori
la distruzione mutua assicurata
le mie palle sulla tua faccia
mio marito, quel traditore figlio di puttana
la mia collezione di sex toy giapponesi
la mia ex moglie
mio padre, morto quando avevo sette anni
il mio primo bacio
i miei genitali
il mio reggiseno buono
i miei demoni interiori
la mia piccola erezione
il mio machete
il mio amico Ciccio
la mia anima
il mio autista Uber, Pavel
la mia faccia brutta e il caratteraccio
nachos per tutto il tavolo
il telegiornale nudo
l'allungamento naturale del pene
la selezione naturale
i nazisti
la necrofilia
la musica new age
le polluzioni notturne
starnutire senza coprirsi la bocca
non ricambiare il sesso orale
non vaccinare i figli perché sono stupido
girare senza pantaloni
nient'altro che sabbia
niente, assolutamente niente
i nunchaku
la permanenza dell'oggetto
puzza di vecchio
musica di sottofondo minacciosa
una tetta di fuori
mille miliardi di dollari
gli Umpa Lumpa
i pollici opponibili
un robot che si fa una lavastoviglie
il nostro primo Presidente scimpanzé
la sovracompensazione
lecca-lecca giganti
sesso tra panda
aprire le acque del Mar Rosso
i guastafeste
espellere un calcolo renale
la passivo-aggressività
post-it passivo-aggressivi
farsela un po' addosso
l'alito che sa di pene
l'invidia del pene
gente che si annusa i calzini
preliminari svogliati
la faccia da orgasmo permanente
foto di tette
la brutalità della polizia
cagare avanti e indietro, per sempre
cagare in un portatile e chiuderlo
cagare nella zuppa
scelte di vita sbagliate
una pessima igiene personale
i colletti alzati
le pornostar
la povertà
allergie potentissime
cosce possenti
saltellare felici
antidolorifici da ricetta
fingere che mi importi
uova di pterodattilo
la pubertà
il pubblico ludibrio
preservativi alla zucca speziata
prendere a pugni un deputato
cuccioli!
mettere le cose al loro posto
fare la fila
riciclare i regali
i rettangoli
la repressione
i ricchi
cavalcare verso il tramonto
strappare un cuore che batte ancora
rapinare una banca del seme
RoboCop
correre nudi tra gli irrigatori
finire lo sperma
Babbo Natale
dire "ti amo"
lo scalpo
la scienza
Scientology
il solletico allo scroto
lavare sotto le pieghe
la seduzione
vedere la nonna nuda
vedere mio padre piangere
chiudere gente in una stanza coi gabbiani
un rancore silenzioso e ribollente
il disprezzo di sé
il seppuku
la servitù della gleba
sette morti e tre in gravi condizioni
l'umiliazione sessuale
la tensione sessuale
battaglie di cuscini sexy
i mutaforma
gli oggetti luccicanti
cagare una salsiccia perfetta
andare a un'orgia solo per il buffet
stare zitti per guardare la partita
il seno laterale
il silenzio
sedersi sulla mia faccia e insultarmi
Skeletor
strappare un biscotto di bocca a un orfano
lo smegma
annusare e baciare i miei piedi
sniffare colla
piangere su una cena surgelata
missionario tenero e coccoloso
farsela addosso
risolvere i problemi con la violenza
un po' di pace e silenzio, cazzo
fondotinta, mascara e un tocco di blush
un tizio qualunque
una specie di uomo uccello
una zuppa troppo calda
spaghetti? Ancora?
addominali spettacolari
spendere i soldi sudati dei miei
i capodogli
l'autocombustione umana
fissare un quadro facendo "mmmh"
essere ancora vergine
la sindrome di Stoccolma
gli assaltatori imperiali
i supplenti
la malattia dell'esplosione improvvisa di cacca
sole e arcobaleni
sesso a sorpresa!
dolce, dolce vendetta
togliersi la maglietta
insegnare l'amore a un robot
le attività di team building
una storia di merda senza finale
il porno coi tentacoli
la torsione testicolare
quell'aggeggio che ti fulmina gli addominali
il sogno americano
l'arrivo della pizza
l'arte della seduzione
il parto che mi ha rovinato la vagina
il Big Bang
il fottuto buco nell'ozono
la peste nera
il sangue di Cristo
il clitoride
il sesso sfrenato dei tuoi, adesso
il club di teatro
l'economia
la fine dei giorni
l'orgasmo femminile
il flauto dolce
la follia dell'uomo
il frutto proibito
la Forza
il soffitto di cristallo
la Grande Depressione
la Grande Guerra degli Emù
il singhiozzo
la Sacra Bibbia
il millepiedi umano
l'illusione della scelta nel tardo capitalismo
la mano invisibile del mercato
il paese della cioccolata
la luce di un miliardo di soli
la magia del teatro dal vivo
il lattaio
il miracolo del parto
il passato
il patriarcato
i piccoli drammi della nobiltà
la vita da pirata
la placenta
la trama di un film con troppe esplosioni
il Papa
le prugne che ti tengo sotto le ascelle
l'Apocalisse
le urla... le terribili urla
il perineo
il vero significato del Natale
l'Übermensch
la password del Wi-Fi
la terapia
la terza base
questa risposta è postmoderna
tre cazzi contemporaneamente
gettare una vergine nel vulcano
tirare uva a un uomo finché impazzisce
il piede da trincea
lo sballo totale
venti tonnellate di guano
una stupidità insondabile
mutandine usate
il Viagra
la giustizia fai da te
le mani da jazz
i vichinghi
vomitare frutti di mare e sanguinare dal culo
aspettare il matrimonio
svegliarsi mezzo nudi nel parcheggio dell'Autogrill
il waterboarding
il lucidalabbra sull'ano
le mutande al rovescio per non lavarle
i sogni bagnati
quello che sa fare quella bocca
quel che resta della Grande Barriera Corallina
quando scoreggi ed esce qualcosa
frignare finché non ottieni ciò che vuoi
tirarlo fuori
i doveri coniugali
fare l'occhiolino ai vecchi
pulirle il sedere
la musica da maghi
la pace nel mondo
le parole
venerare quella figa
devi costruire altri piloni
tua madre
tuo fratello, quello strano
il Presidente del Consiglio di turno
`),
classico: L(`
una lenta e dolorosa presa di coscienza
il mutuo trentennale
un'ernia del disco
il gruppo WhatsApp del condominio
la carta fedeltà del supermercato
una colonscopia a sorpresa
piangere sotto la doccia
il silenzio dopo una battuta sbagliata
la delusione negli occhi di mio padre
un cactus morto di sete
le bollette scadute
un esorcista low cost
il mio commercialista in lacrime
un debito con le persone sbagliate
la crisi di mezza età
un tatuaggio con il nome dell'ex
la depressione del lunedì
morire da soli
un lampadario che cade
la morte termica dell'universo
un divorzio molto costoso
l'ultima fetta di pizza
il tumulto interiore
la sedia vuota a tavola
i compiti delle vacanze
una vita di rimpianti
un'autopsia
una raccolta di unghie tagliate
il conto in rosso
un attacco di panico al supermercato
la mia carriera fallimentare
un bonifico sbagliato
lo smalto sui denti di un morto
un mazzo di fiori rubato al cimitero
l'agenzia delle entrate
un ritardo di Trenitalia
un'eruzione cutanea misteriosa
il karma che finalmente si sveglia
dormire per quattordici ore
un esaurimento nervoso in diretta
i parenti che chiedono soldi
la paura del buio a quarant'anni
dimenticare il gas acceso
cinque gatti e nessun amico
la solitudine con il Wi-Fi veloce
la dichiarazione dei redditi
un mal di testa che dura da marzo
un incidente con la tosaerba
la mia faccia alle sette del mattino
le scale senza ascensore
un ex che ti scrive a Natale
la lettera dell'avvocato
una relazione tossica con il frigorifero
un colpo della strega
la prova costume
un cadavere nell'armadio
la noia esistenziale
un vicino che suona la batteria
fingere entusiasmo per un regalo orribile
una cartella esattoriale
le ceneri dello zio in una scatola
l'odore di naftalina
il terzo divorzio
un neo che cambia forma
un sacchetto di zucchero a velo sospetto
la fila del CUP alle sette
il mio ultimo neurone
una cena con l'ex e la nuova fiamma
una visita dal proctologo
un clown in fondo al corridoio
la mia gastrite cronica
un lavoro da stagista a cinquant'anni
la perdita dei capelli
un sacco della spazzatura che si muove
i soldi del funerale spesi in vacanza
l'ansia da prestazione
un incendio controllato male
il fantasma della nonna che giudica
le chiavi di casa nel tombino
un'altra riunione che poteva essere una mail
dormire sul divano per sempre
un preventivo del meccanico
uno scheletro con il cappello da festa
il dentista che dice "ops"
una mail del capo alle 23:47
un caffè con sale invece di zucchero
il mio piano pensionistico: morire prima
un ascensore bloccato con il capo
le ultime parole del pilota
una diagnosi su Google
dieci minuti di pianto in macchina
un vecchio che urla alle nuvole
mia suocera
un raffreddore da uomo
una festa a sorpresa per un morto
il mio conto Netflix condiviso con l'ex
le patatine in fondo al sacchetto
un trapianto di capelli in Turchia
un sacrificio umano piccolo piccolo
il mio estratto conto
la ludopatia del nonno
l'ultimo grammo di dignità
un selfie con il defunto
un'eredità fatta solo di debiti
un pianto a dirotto nel bagno dell'ufficio
le lacrime del commercialista
uno scantinato pieno di bambole
una seduta spiritica finita male
un corto circuito delle lucine di Natale
un tradimento con il personal trainer
la crisi dei trenta, quaranta e cinquant'anni
il mio talento sprecato
un amore non corrisposto con la vicina
il bancomat che si mangia la carta
il pranzo di lavoro più lungo della storia
le mie scelte di vita
un parcheggio in doppia fila eterno
un insulto in dialetto
il colesterolo alto
fare finta di essere morto
una suocera che vive con noi
un messaggio vocale di sette minuti
lo spazio nell'armadio del partner
il buco nell'ozono
la fine di tutto
una fetta di torta avvelenata
un'imboscata del parroco
un lumino rosso
un abbonamento in palestra mai usato
un gatto nero sul cofano
lasciare il lavoro urlando
il corpo che invecchia senza chiedere
il silenzio stampa della mamma
il tuo nome urlato da tua madre
un'infezione alle vie urinarie
le scuse del capo, mai arrivate
una tomba con vista mare
la fame nervosa delle tre di notte
il ronzio di una zanzara alle quattro
un crollo psicologico al casello
un altro anno buttato via
la mia vita sentimentale in rovina
le lacrime di un uomo adulto
il primo capello bianco
il pugno di un vecchietto
una carriera nel crimine organizzato
un'otturazione saltata
la fine del mondo vista dal divano
lo zio che fa battute alle cresime
il disprezzo della commessa
l'algoritmo che sa tutto di me
un panino con la mortadella scaduta
il tentativo di sembrare felici su Instagram
una relazione a distanza con il proprio ego
un pentimento tardivo
un conto aperto con Satana
le piaghe da decubito
un vecchio rancore
un maglione fatto con i capelli della nonna
una bara a noleggio
la cartella clinica di mio zio
mangiare da solo al ristorante
un messaggio letto e non risposto
una diarrea fulminante
il prete in bermuda
uno stalker molto organizzato
un oroscopo troppo preciso
il medico di base in ferie
la puzza di piedi in ufficio
un aereo che non decolla
una dentiera nel bicchiere
il cervello in pappa
un tamponamento con un carro funebre
mia madre che legge le mie chat
lo sguardo vuoto del cassiere
le preghiere della nonna, per sicurezza
un pezzo di Lego sotto il piede nudo
la puntura di una medusa
il sospetto che nessuno mi ami
una ferita mai rimarginata
un elettroshock a basso costo
il cassonetto dietro il ristorante cinese
un contratto a tempo determinato
il desiderio di sparire
una gita in montagna senza ritorno
la noia di vivere
un pranzo che diventa cena
fumare in un ospedale
il cadavere di un criceto in freezer
un pacco di Amazon mai arrivato
l'apocalisse zombie, finalmente
un poker di sfighe
la mia cartella dei rimpianti
una lettera d'amore mai spedita
l'odore di ospedale
il mio prossimo errore
un brindisi al nulla
la morte di un tamagotchi
una casa infestata a prezzo stracciato
cinque minuti di gloria su TikTok
la pensione a ottantasette anni
un cucchiaio di olio di ricino
il dolore che non passa
il vuoto cosmico
le bugie al primo appuntamento
il riscaldamento globale nel tinello
un girone dantesco tutto per me
una coperta di Linus bucata
un esorcismo fatto da un dilettante
un lutto elaborato in tre minuti
la colpa che ricade sempre su di me
un crollo davanti ai suoceri
un conto alla rovescia per la fine
la mia anima in svendita
un'eredità contesa da dodici cugini
un uomo di mezza età in monopattino
la scomunica
un patto con il diavolo firmato male
una cicatrice con una storia imbarazzante
dimenticare il compleanno della mamma
un pianto a scoppio ritardato
un intervento chirurgico in diretta streaming
una scatola di cioccolatini con la sorpresa
l'insonnia
le ultime notizie sul mio fegato
la mia reputazione rovinata
la caduta dei capelli e della dignità
un livido di origine ignota
un capo che dice "siamo una famiglia"
la stanchezza cronica
un ex in carcere
le ossa che scricchiolano
il cimitero di notte
un fiume di lacrime
un cappello di stagnola
un brivido lungo la schiena
il naso rotto per un selfie
un sacchetto di pillole colorate
la vita che ti passa davanti
le zanzare tigre
il canone RAI
un'altra notte insonne
un carrello della spesa in discesa
il buio oltre la siepe
uno scherzo finito in ospedale
la mia tessera della biblioteca scaduta dal 1998
un incidente diplomatico al pranzo di famiglia
il tasso di interesse variabile
le pulizie di primavera in una casa infestata
un prete che fa stand-up comedy
il wi-fi del purgatorio
un abbraccio troppo lungo
un pacco di fazzoletti finito
un cuore spezzato in tre punti
l'ufficio delle anime perse
un cane che abbaia ai fantasmi
morire senza aver finito Netflix
una crisi di pianto in fila alla posta
il sangue freddo
un orecchio staccato
il mal di denti
un barattolo di sottaceti esploso
l'umiliazione pubblica
le spalle di un tradito
una vendetta servita fredda
il tagliando della macchina
una carie gigantesca
mia cugina influencer
la caduta dell'impero romano
un pacco bomba a forma di cuore
un gatto che fissa il vuoto
l'oblio eterno
un cucchiaino di veleno per topi
un incubo ricorrente con il prete
le mie ultime volontà scritte su uno scontrino
un vicino troppo gentile
un pianoforte che cade dal terzo piano
l'eredità del nonno: un debito e una capra
un cesto di frutta sospetto
la mia vita in una scatola
la mia anima, usata ma in buono stato
la tristezza della domenica sera
un trasloco senza fine
la mia autostima in frantumi
un'ambulanza che sbaglia indirizzo
l'acqua che sale
un buco nero nel portafoglio
un esame di maturità ogni notte in sogno
uno sciame di locuste
un ritorno di fiamma con l'ex sbagliato
una dentiera rubata
le corna
una pacca sulla spalla di Satana
un cimitero di animali domestici
una vita al minimo sindacale
una lunga coda all'ufficio anagrafe
la puzza del frigorifero rotto
i rimorsi
il mio ultimo stipendio
un pianto liberatorio in autostrada
un forte dolore al petto
la vergogna eterna
un brindisi con l'acqua santa
le lenticchie della speranza
una partita a scacchi con la Morte
il prosciutto della vicina
una camera ardente con le luci stroboscopiche
la sindrome dell'impostore
uno sconto per i defunti
le occhiaie da panda
una tisana miracolosa della televendita
il cassetto delle cose rotte
un cuscino che ha visto troppo
un calcolo renale grande come un'oliva
le figurine dei santi
una tazza con scritto "il miglior papà"
un frigorifero vuoto
la consapevolezza di essere mediocre
la luce in fondo al tunnel
un treno perso per pochi secondi
la mia faccia nelle foto di gruppo
una telefonata dall'ospedale
la nonna che sa tutto
un tradimento con il commercialista
un divano pieno di briciole e dolore
una caduta dalle scale in diretta Instagram
il diavolo in persona
le mie amicizie immaginarie
un piatto di cozze crude a Ferragosto
la sveglia alle cinque
una vita passata a fare la fila
la crisi energetica in casa mia
il cappellano dell'ospedale
un preservativo nel portafoglio dal 2009
mia zia che guida
un litigio per il telecomando
il buco dell'ozono sopra casa mia
una scommessa persa sul proprio funerale
l'affitto in nero
gli occhi del vicino dietro le tende
la sciatica
il mio ego ferito
il mal di mare in pedalò
una vacanza con i suoceri
le formiche in cucina
un mutuo a tasso fisso con Lucifero
un tumore immaginario
la mia salma imbalsamata
una mail che inizia con "Gentilissimo"
un post-it con scritto "addio"
un ricordo rimosso
la mia ultima occasione
un dente del giudizio infetto
l'amico che ti chiede aiuto per traslocare
la fine della giovinezza
una lettera anonima
un mostro sotto il letto che paga l'affitto
la colpa dei genitori
il peso del mondo
il ragù bruciato
la promozione del collega più scarso
un respiro profondo prima della fine
il silenzio della tomba
una pernacchia al funerale
le mutande della fortuna
un gatto che vomita sul tappeto
l'equilibrio precario della mia esistenza
il manuale di istruzioni dell'aldilà
la paura di essere dimenticati
la benedizione delle case alle sette di mattina
la dentiera del nonno nel brodo
il passato che ritorna
una parcella dell'avvocato
le ultime dieci ore di una lumaca
la mia playlist del funerale
il malocchio
un ex con un nuovo cane
la nausea
un fantasma che fa i dispetti
un cassetto pieno di bollette
le preghiere a vuoto
l'urlo di Munch dal vivo
la scomparsa dei calzini
la morte del romanticismo
un brindisi alla salute del defunto
gli scheletri nell'armadio, letteralmente
una noiosissima vita eterna
un errore giudiziario
mio cugino che fa il prestito
l'Ikea il sabato pomeriggio
le minacce della compagnia telefonica
il catetere
l'apocalisse, ma con lo sconto
un buco nel calzino
un'infanzia difficile
l'eco dei miei fallimenti
la mia ultima dignità persa al karaoke
la valigia smarrita in aeroporto
la tristezza dei pagliacci
la confessione di un omicidio di zanzare
`),
piccante: L(`
la posizione del missionario stanco
un vibratore con il Bluetooth rotto
un preservativo scaduto nel 2011
le manette pelose della zia
un'erezione inopportuna al funerale
la vicina che urla il nome sbagliato
un massaggio con il lieto fine
le mutande commestibili alla 'nduja
il Kamasutra in versione per lombalgici
un preliminare di quaranta secondi
il cassetto dei giocattoli della nonna
una sveltina in sacrestia
il ginecologo con le mani gelate
la frusta da cavallo del nonno
un video intimo finito nel gruppo di famiglia
il correttore automatico durante il sexting
una notte di fuoco a sessant'anni
il letto che cigola in La minore
uno spogliarellista con l'ernia del disco
un vibratore acceso nel bagaglio a mano
il Viagra del nonno nella caffettiera
la camicia da notte della bisnonna
un triangolo amoroso con l'ex
l'amante del parroco
il motel a ore sulla statale
l'olio da massaggio che sa di aglio
la tuta di latex in agosto
gli occhiali appannati dalla passione
un succhiotto sul collo alla cresima
la sveglia del vicino nel momento clou
un giocattolo erotico a energia solare
il sadomaso con le mollette dei panni
un costume da infermiera taglia sbagliata
le mutande leopardate del commercialista
lo spogliarello del nonno a Natale
la parola di sicurezza "Padre Pio"
un orgasmo finto e una risata vera
il preservativo al gusto di parmigiana
la mamma che entra senza bussare
le lenzuola di raso che fanno scivolare
il seno rifatto della cugina
un "ti amo" urlato nel momento sbagliato
il film a luci rosse in dialetto barese
l'autoerotismo come disciplina olimpica
i desideri repressi dello zio prete
una prestazione da record, ma al contrario
le bambole gonfiabili in saldo
un'avventura con il postino
la ciambella gonfiabile del motel
il pigiamone di pile antisesso
la libido di un bradipo
il mal di testa strategico
un video su OnlyFans con la nonna dietro
la paura di restare incastrati
il latex che si strappa
un bacio alla francese con la dentiera
il servizio in camera, in tutti i sensi
il perizoma della zia sullo stendino
il cassetto segreto del parroco
la voce sensuale del navigatore
un appuntamento al buio con un ex
le flessioni prima della performance
una prestazione deludente, ma con impegno
una gravidanza a sorpresa a cinquant'anni
il sesso tantrico di sette ore
la danza del ventre del marito
un preservativo usato come gavettone
un pacco ben confezionato
l'idromassaggio con le bolle sospette
il letto ad acqua che perde
il viaggio di nozze in camper con suocera
la pornostar in pensione del paese
il calendario sexy dei vigili urbani
una notte bollente in un igloo
le corna, ma con amore
il talento sprecato della lingua
il corso di burlesque per vedove
uno scambio di coppia andato malissimo
una scommessa persa a strip poker
la verginità persa in una Seicento
il primo bacio con l'apparecchio
il desiderio di essere legato alla sedia
una bambola gonfiabile permalosa
il sesso al telefono con la segreteria
la clinica per disfunzioni erettili
il preservativo trovato dalla mamma
il ginocchio che fa crac sul più bello
il peperoncino nel posto sbagliato
la vasca idromassaggio del vicino
il pacchetto "notte romantica" del motel
le mutande della fortuna mai lavate
la passione travolgente per i piedi
un debole per le divise del Comune
la lingerie comprata al mercato
il reggiseno che non si slaccia
le complicazioni del letto a castello
l'eccitazione da dichiarazione dei redditi
un ex che manda ancora foto
la foto sbagliata nella chat sbagliata
il sexy shop dietro il centro commerciale
il calo del desiderio dopo la carbonara
un lento abbracciati che dura troppo
lo sguardo languido della cassiera
il marito che si addormenta a metà
la lap dance sul trattore
il frustino del maneggio
le calze a rete con la smagliatura
l'orgia dei pensionati in crociera
la pomiciata in ascensore con il condomino
un amante per ogni giorno della settimana
la dentiera sul comodino che guarda
la pillola del giorno dopo e prima
il video piccante girato in verticale
il copriletto della nonna, testimone di tutto
i movimenti pelvici dello zio a Capodanno
un toyboy di settantadue anni
il film a luci rosse con troppa trama
un sussurro sporco in latino
la ceretta fatta male prima del grande giorno
il morso sbagliato nel momento sbagliato
un'esplorazione prostatica dal medico di base
il letto regolabile dell'ospedale, finalmente sfruttato
un appuntamento galante a Lourdes
le dimensioni che contano, purtroppo
lo specchio sul soffitto della camera
lo spogliarellista vestito da carabiniere
la luna di miele a Medjugorje
l'amore libero dei nonni figli dei fiori
le confessioni piccanti della vedova
i vibratori in ordine di grandezza
la pelliccia sintetica e niente sotto
le mani ovunque tranne dove servono
il bagnoschiuma usato come lubrificante
un sospiro di troppo in chiesa
la doccia in due finita in ortopedia
il "sono stanca" più lungo della storia
una passione segreta per i culturisti
la tenda canadese che crolla sul più bello
un mutuo cointestato con l'amante
il sesso di riconciliazione dopo il divorzio
la prima volta in auto, freno tirato
un preservativo regalato dalla nonna
il calendario sexy della parrocchia
le mutande al contrario per la fretta
il sesso programmato su Google Calendar
un ottantenne con il Viagra a Capodanno
le fantasie proibite sul commissario Montalbano
il vicino nudo sul balcone
un fidanzato gonfiabile
il bacio appassionato alla statua del santo
il calo di pressione sul più bello
un tatuaggio intimo con il nome sbagliato
la vaselina del nonno
la tutina da supereroe a letto
l'addio al nubilato con il prete
la camera degli ospiti con i muri sottili
lo spogliatoio della palestra trasformato in motel
un amante che si chiama come tuo padre
il sesso dopo la pizza con la cipolla
il ricordo sfocato della notte prima
il messaggio "sei sveglia?" alle quattro
una notte selvaggia nella cuccetta del treno
le lenzuola macchiate di sugo
la muta da sub in camera da letto
la bambola gonfiabile del vicino scoppiata
`),
hard: L(`
un dildo a doppia punta
un plug anale con il campanellino
un pompino in autostrada
un trio col prete e la perpetua
un'orgia di condominio con il verbale
il sesso anale senza preavviso
un vibratore in modalità terremoto
le manette e la chiave persa
un frustino da fantino in camera
un succhiotto sull'interno coscia
le palle cinesi della nonna
il sesso orale con la dentiera
un'eiaculazione precoce da record mondiale
una sega in tangenziale
un cunnilingus con la barba di tre giorni
la posizione della carriola con la sciatica
il sessantanove in campeggio
un dito nel posto inaspettato
una sveltina nel bagno dell'Autogrill
lo strap-on della vicina
il porno amatoriale girato col Nokia
la crema alla vaselina del nonno
un preservativo gigante e una delusione
la lingerie commestibile alla mortadella
lo scambio di coppia al circolo bocce
un'erezione di quattro ore e un'ambulanza
il punto G mai trovato
il gemito finto da Oscar
la dominatrice in pensione del paese
le corde da bondage comprate in ferramenta
un massaggio prostatico improvvisato
il sesso telefonico con il call center
i film porno della videoteca del 1997
un pornoattore con il mal di schiena
la frusta di cuoio e il gatto spaventato
la ball gag con il sapore di menta
un dildo dimenticato al controllo aeroporto
un bukkake di crema pasticcera
il sesso in ascensore che si blocca
un rapporto orale durante la partita
il kit sadomaso di Temu
le mollette per capezzoli in legno
un fisting di cui nessuno parla più
la gola profonda, ma col singhiozzo
il pacco gonfiato con un calzino
le palline anali in fila indiana
un'orgia vichinga in sauna
un ménage à trois con la cuoca
la pecorina al freddo
le mutande senza cavallo della zia
il preservativo alla fragola scaduto
una notte da porca nel camper
il porno con i nani da giardino
il dildo a forma di peperoncino
un orgasmo durante il TG
il cazzo di gomma sul cruscotto
il sesso all'aperto con le zanzare
una bambola gonfiabile con la bocca a O
lo sperma sul divano della suocera
una seduta di squirting andata malissimo
il latex che fa le bolle
la lingua instancabile del sommelier
il sesso con la luce accesa, purtroppo
un'eiaculazione che ha colpito il lampadario
il pene piegato a sinistra
le tette rifatte che non si muovono
il culo d'acciaio del personal trainer
la sborrata in faccia al momento sbagliato
il cassetto dei dildo in ordine alfabetico
il preservativo infilato al contrario
le mestruazioni sul lenzuolo buono
il cuckold del piano terra
la masturbazione reciproca in videochiamata
il pompino con il gelato
il ditalino sotto il tavolo del pranzo
il porno in 4K che non volevi vedere
il glory hole del bagno della stazione
il sexy shop aperto ventiquattro ore
la doppia penetrazione da manuale di ingegneria
un succhiotto sul culo
il latte condensato usato come lubrificante
le orecchie da coniglietta di Playboy
il vibratore che suona l'inno nazionale
l'orgasmo multiplo della vicina
il tanga infilato fino all'anima
il sesso di gruppo in crociera
la passera depilata male
lo spogliarello finito in ortopedia
il pisello che si ritira al freddo
il film porno doppiato in napoletano
la scopata nel confessionale
il sesso sul cofano ancora caldo
il dildo sciolto in lavastoviglie
un'eiaculazione nell'acqua santa
i peli del culo nel lavandino
il viagra mescolato al caffè della moka
il bondage con il nastro americano
il pene da sette centimetri e tanto amore
il cunnilingus a lume di candela
la pecorina sul tapis roulant
il ciuccio per adulti
un porno con il prete e la sacrestana
la masturbazione compulsiva sotto la doccia
il sesso con la maschera di Carnevale
le tette che escono dal vestito da sposa
il preservativo riciclato
la palla di pelo dopo il cunnilingus
le dita che sanno di aglio
la sveltina prima della messa
il corso di pompini per principianti
il pene incastrato nella cerniera
il plug a forma di cuore
le cosce che stritolano
un video hard finito sul gruppo del calcetto
le mutande appese al lampadario
lo squirting sulla tovaglia buona
l'amplesso con le calze di lana
l'orgia degli scambisti con il buffet
il dildo col telecomando perso nel divano
il Kamasutra in versione CrossFit
`),
storia: L(`
i baffi di Hitler
la pelata lucida del Duce
il balcone di Piazza Venezia
un'Accademia di Belle Arti molto pentita
l'olio di ricino come aperitivo
la marcia su Roma fatta in Vespa
il bunker con il bagno in comune
la Gioconda senza sopracciglia
le orge di Caligola
il cavallo senatore di Caligola
i baffi di Stalin
il gulag con la piscina
la ghigliottina in offerta
Maria Antonietta che offre brioche
il cappello storto di Napoleone
Dante all'inferno senza biglietto
Beatrice che non risponde ai messaggi
il buco della serratura di Freud
il complesso di Edipo
le lettere d'amore del Duce
Claretta Petacci
il Ventennio in versione karaoke
un plastico del Colosseo
i gladiatori in sciopero
la peste nera con l'autocertificazione
un pettegolezzo alla corte dei Medici
il veleno dei Borgia
un vino dei Borgia molto corposo
il dito medio di Michelangelo
il David con il freddo
Caravaggio ubriaco in rissa
l'orecchio di Van Gogh
la Notte stellata vista dopo tre grappe
Nerone con la cetra davanti all'incendio
Giulio Cesare con un pugnale nella schiena
Bruto, quel traditore
le Idi di marzo
la lupa di Romolo e Remo
il passo dell'oca in salumeria
una divisa da gerarca in saldo
il busto del Duce nel salotto della zia
il calendario del Duce del 1939
il Sabato fascista con il fantacalcio
i cinegiornali Luce
Stalin che fa il gelataio
Lenin imbalsamato che fa l'occhiolino
il Muro di Berlino in mattoncini
la Cortina di Ferro
una Trabant con il navigatore
Fidel Castro in pigiama
il sigaro di Churchill
la Guerra dei Cent'anni, durata centosedici
Garibaldi in camicia rossa e infradito
la spedizione dei Mille, che erano ottocento
Cavour che parla solo francese
i Savoia in fuga verso Brindisi
le Due Sicilie che rivogliono i soldi
il Concilio di Trento in videochiamata
un rogo dell'Inquisizione con la grigliata
Giordano Bruno che chiede un estintore
Galileo che abiura incrociando le dita
la Terra piatta di zio Tonino
Colombo con il navigatore guasto
l'America scoperta per sbaglio
Machiavelli alla riunione di condominio
il fine che giustifica i mezzi
Nietzsche che abbraccia un cavallo
lo scarafaggio di Kafka in cucina
Schopenhauer a una festa di compleanno
Freud che analizza la nonna
il Super-io dello zio
l'Es represso del parroco
Marx con la carta di credito
un manifesto futurista sulla carbonara
Marinetti che vieta la pastasciutta
D'Annunzio che vola su Vienna coi volantini
l'impresa di Fiume in pedalò
le leggende sulle costole di D'Annunzio
Petrarca eternamente nella friendzone di Laura
Boccaccio in quarantena
il Decameron come chat di gruppo
il naso aquilino di Dante
il Papa con dodici figli nel Rinascimento
la Controriforma
il Medioevo, ma con il Wi-Fi
la ruota della tortura al luna park
la Vergine di Norimberga
un trono di spade fatto con sedie Ikea
la Sindone stirata male
il Sacro Romano Impero, né sacro né romano
Carlo Magno che non sapeva scrivere
i Longobardi in gita scolastica
Attila che chiede indicazioni per Roma
le invasioni barbariche dei parenti
Annibale e gli elefanti sulle Alpi
un elefante di Annibale con le vertigini
la caduta di Costantinopoli vista dal divano
il tesoro dei Templari in cantina
la Bastiglia presa all'ora di pranzo
Robespierre con la ghigliottina portatile
un dittatore sudamericano in pensione a Rimini
il discorso del Duce sottotitolato in barese
la Repubblica di Salò in multiproprietà
la Wehrmacht in infradito
un U-Boot nel lago di Garda
la Linea Gotica sul tavolo da pranzo
il Piano Marshall per il condominio
l'armistizio dell'8 settembre, firmato in ritardo
il re che scappa all'alba
il Patto d'Acciaio arrugginito
Hitler vegetariano che rifiuta la parmigiana
il Maggiolino del Führer arrugginito
Mussolini a torso nudo che miete il grano
la battaglia del grano persa col colesterolo
l'Asse Roma-Berlino-Molfetta
il Gran Consiglio del Fascismo su Zoom
la Corazzata Potëmkin
la Peste di Atene
Socrate che beve la cicuta come spritz
Platone e il suo amore platonico, purtroppo
Aristotele che spiega tutto alla suocera
Diogene nella botte del vino
Archimede nudo per strada
il teorema di Pitagora applicato al ragù
la maledizione di Tutankhamon
le piramidi costruite dai cugini
la Sfinge senza naso
il naso di Cleopatra
Cleopatra arrotolata nel tappeto
l'aspide di Cleopatra nella borsetta
Marco Antonio ubriaco ad Alessandria
la Torre di Babele con il traduttore
il Diluvio Universale e l'ombrello rotto
l'Arca di Noè piena di zanzare
Mosè che divide il traffico di Bari
Giuda e i trenta denari in Bitcoin
Pilato che si lava le mani col gel
l'Ultima Cena con il conto alla romana
la Gioconda ritoccata su Instagram
la Primavera di Botticelli con l'allergia
l'Urlo di Munch davanti alla bolletta
Picasso con gli occhi dove capita
Dalì con i baffi sciolti
la Merda d'artista di Manzoni
la banana attaccata col nastro adesivo
la Cappella Sistina con le infiltrazioni
Michelangelo con il torcicollo
Raffaello morto per eccesso di passione
le teorie di Darwin applicate allo zio
Einstein con la lingua di fuori
la relatività dei ritardi di Trenitalia
il gatto di Schrödinger nella casa della suocera
Newton e la mela marcia
Tesla contro Edison al bar sport
Gutenberg che stampa i volantini della sagra
il Codice da Vinci letto in bagno
il terzo segreto di Fatima rivelato a tombola
gli Illuminati del bar sport
la massoneria del circolo bocce
Napoleone in esilio all'Elba col traghetto
il Congresso di Vienna che balla il valzer
Hitler con il riporto spettinato
il Führer che sbaglia l'indirizzo della Russia
la campagna di Russia in mutande
il Duce che pesta un piede alla regina
il Mein Kampf usato come fermaporta
Mussolini che fa la dieta del fascio littorio
il bunker del Führer su Airbnb
la tessera del Partito con i punti fedeltà
Stalin che cancella lo zio dalle foto
il Grande Fratello di Orwell
il Grande Timoniere in pedalò
Mao in costume da bagno nello Yangtze
la Rivoluzione d'Ottobre a novembre
Lenin in un barattolo di formaldeide
`),
meme: L(`
l'OnlyFans pagato con la carta di papà
un OnlyFans di piedi con i calli
lo zio che si abbona per sbaglio
la nonna su OnlyFans che lavora a maglia
i contenuti esclusivi del mio gatto
un OnlyFans di sole ascelle
le foto dei piedi pagate in Bitcoin
un video "spicy" che era una ricetta piccante
il fidanzato che fa da cameraman
il codice sconto per i vedovi
un abbonato fedele dal carcere
il commercialista che chiede le fatture di OnlyFans
il partita IVA dell'amore
Tralalero Tralala con le scarpe da ginnastica
Bombardiro Crocodilo sopra casa mia
Tung Tung Tung Sahur con la mazza
un nuovo personaggio brainrot generato da mia zia
lo Skibidiboppi dello zio ubriaco
la mia aura sotto zero
un'aura da mille punti persa in un secondo
il rizz di un sacerdote anziano
essere delulu ma con convinzione
un NPC che si crede protagonista
la mascella da sigma dopo l'anestesia
il mewing durante il funerale
il trend del balletto in terapia intensiva
la red flag rossa come il pomodoro
un ghosting durato sette anni
una situationship con la collega del piano sopra
il love bombing della suocera
un vocale di sette minuti senza punti
la spunta blu a pagamento
il like messo per sbaglio alle tre
la storia Instagram vista dall'ex
il profilo finto per spiare il cugino
la foto del 2016 con il filtro cane
il ritorno dei leggings fluo
le labbra a papera nel 2026
il filtro bellezza che ti trasforma in patata
il GRWM per andare al commissariato
un fit check all'obitorio
la routine mattutina delle cinque di mattina
un unboxing di una bara
la diretta TikTok dal pronto soccorso
un podcast su tutto e niente
il podcast di mio cugino con tre ascoltatori
un corso online per diventare ricchi
il guru delle criptovalute in Lamborghini a noleggio
la truffa del trading online
il codice sconto "LUTTO10"
il pacco di Shein con le formiche
il cioccolato di Dubai alla mortadella
un Labubu tarocco che ti guarda storto
il padel come religione
il monopattino elettrico in tangenziale
il latte d'avena nel caffè della nonna
la challenge del peperoncino più forte del mondo
una diretta di cucina con incendio
l'intelligenza artificiale che sbaglia le dita
ChatGPT come consulente matrimoniale
lo zio senza pancia generato dall'IA
il deepfake del parroco che balla
un messaggio scritto da ChatGPT per lasciare qualcuno
il mio clone digitale più simpatico di me
lo smartwatch che chiama l'ambulanza da solo
il gruppo WhatsApp "Mamme scatenate"
lo sticker WhatsApp con la faccia del nonno
il buongiornissimo con il caffè glitterato
la catena di Sant'Antonio su Facebook
il commento della zia sotto ogni post
i boomer contro la generazione Z
un tutorial di trucco per la cresima
la foto del piatto prima di mangiare
lo story time sull'ex tossico
l'ennesimo rinvio di GTA 6
i regali di Amazon pagati a rate
le recensioni a una stella del cimitero
un influencer che sponsorizza un'agenzia funebre
lo spritz come gruppo sanguigno
il bar fallito per colpa di Glovo
il rider che si mangia le patatine
un ordine di Glovo alle quattro di notte
il Wi-Fi gratuito del cimitero
il "festino" del vicino alle due di notte
un balletto virale in sala parto
la fidanzata virtuale con l'abbonamento mensile
il tizio di Tinder col pesce in mano
il bio di Tinder "cerco solo cose serie"
il match con l'ex del migliore amico
l'appuntamento al buio con un profilo finto
l'algoritmo che sa che sono triste
la notifica del tempo di schermo
otto ore di reel al giorno
il pollice infiammato dallo scroll
la dopamina del lunedì mattina
il detox digitale durato quaranta minuti
il telefono caduto nel water durante la diretta
la diretta Instagram dal funerale
il like ai post del defunto
un RIP con tre emoji che ridono
il profilo Facebook del nonno ancora attivo
la memoria di Facebook di dieci anni fa
il compleanno ricordato da LinkedIn
il post motivazionale su LinkedIn dopo il licenziamento
il personal brand del nulla
il coach di vita disoccupato
la manifestazione dell'universo via TikTok
la legge dell'attrazione che attira solo bollette
il cristallo energetico comprato su Temu
il segno zodiacale come giustificazione
Mercurio retrogrado come scusa universale
lo psicologo trovato su Instagram
la terapia fatta nei commenti
il gaslighting della lavatrice
il cringe di rivedere le proprie storie
la cartella "nascosti" della galleria
lo screenshot mandato alla persona sbagliata
il vocale mandato al gruppo sbagliato
il gruppo della classe dopo vent'anni
la challenge del ghiaccio, versione 2026
il lievito madre adottato in lockdown
la tazza di Starbucks con il nome sbagliato
la bolletta della luce del server di OnlyFans
il fotografo di matrimonio che fa reel
il reel della sposa che piange col filtro
il prete con il profilo TikTok
la suora streamer su Twitch
il santino in formato meme
la processione in diretta Instagram
un ritardo di Trenitalia diventato meme
l'emoji che piange dal ridere, da boomer
la generazione Alpha che non conosce i CD
il nonno che usa i vocali come walkie-talkie
la mamma che risponde "ok" con il punto
il gruppo famiglia che manda video di gattini
il cuginetto che ti batte a Fortnite
la crisi esistenziale su Reddit alle quattro
il fit check della nonna alla messa
la sigaretta elettronica al gusto anguria
il like dell'ex sulla foto del 2016
il tradimento scoperto dalla posizione condivisa
la posizione condivisa con la suocera
la password del Wi-Fi come prova d'amore
il "visualizzato alle 3:47"
la chiamata persa del capo alle 23
lo smart working dal letto in mutande
la telecamera accesa per sbaglio su Teams
il microfono acceso durante la lite
il filtro "patata" attivo durante la call
la carriera da influencer del criceto
`),
funerale: L(`
la vedova che controlla il telefono del morto
un necrologio con un errore di battitura
le prefiche a pagamento
la zia che sviene a comando
una corona di fiori con scritto "finalmente"
il loculo al quarto piano senza ascensore
il parroco che sbaglia nome tre volte
la cassa da morto in offerta
il nonno che si muove nella bara
un rinfresco più ricco del matrimonio
la lettura del testamento in diretta Facebook
i parenti che si dividono l'argenteria
il cugino che chiede chi paga
le condoglianze copiate da Internet
il defunto che russa
un carro funebre con le casse a palla
l'organista ubriaco
il lumino elettrico con le luci da discoteca
la vedova allegra
una bara foderata di leopardato
il gatto del nonno, ora erede universale
un mazzo di crisantemi del discount
la foto del morto mentre fa le corna
la cappella di famiglia con il Wi-Fi
il becchino che fischietta
dodici cugini mai visti prima
le offerte per la messa in contanti
una lite per il posto in prima fila
la zia che piange per un altro morto
un epitaffio scritto con il correttore
un testamento scritto su un tovagliolo
le ceneri scambiate per caffè solubile
il notaio con il ghigno
un fantasma che contesta il testamento
la bara che non entra nella porta
un'orazione funebre di quaranta minuti
la cassa con le maniglie dorate
il nonno sepolto con il telecomando
la fila per il bagno al cimitero
la vedova che chiede il numero del becchino
un debito di gioco del defunto
un'urna cineraria a forma di gufo
il prete che sbadiglia durante l'omelia
le condoglianze via messaggio vocale
un carro funebre in doppia fila
la messa in suffragio con gli applausi
un cugino che vende i santini del morto
l'amante segreta del nonno in terza fila
la cassa che si apre da sola
il marmista che scrive la data sbagliata
il loculo prenotato da trent'anni
l'urna del nonno usata come fermaporta
il morto che non era morto
un selfie davanti alla bara
lo zio che chiede se c'è il buffet
la tomba di famiglia con i posti contati
il prete che si dimentica del defunto
un brindisi con il vino del morto
il cane che ulula al cimitero
la vedova vestita di rosso
una bara biodegradabile in ritardo
il cuscino di raso nella bara
le monete per Caronte
un necrologio in rima baciata
la dentiera del nonno nella bara
un pellegrinaggio di vecchiette in lacrime
il catafalco noleggiato per una sera
i parenti che litigano davanti alla tomba
il funerale anticipato per evitare il traffico
la messa celebrata dal viceparroco stagista
la lapide con la foto del matrimonio
il morto con le scarpe nuove
il pianto della vedova in Re minore
l'eredità divisa con la calcolatrice
un'assicurazione sulla vita scaduta ieri
i fiori finti sulla tomba da dieci anni
una salma che pesa più del previsto
il becchino in sciopero
lo zio che racconta barzellette sul morto
la ditta di pompe funebri "Riposa e Paga"
l'incenso che fa scattare l'allarme
la cassa da morto con il portabicchieri
un cimitero monumentale con biglietto d'ingresso
la messa trasmessa su Radio Maria
l'elogio funebre letto dal cellulare
i santini con la foto sgranata
il morto vestito da tifoso
il lutto stretto per sei mesi
il loculo in affitto
una tomba senza nome
il parente che si porta via i fiori
la cassa portata a spalla dai cugini ubriachi
il fondo cassa delle condoglianze
le pompe funebri con la tessera punti
le ceneri divise tra tre figli
la cara salma
una corona di fiori dell'ex moglie
la vicina che fotografa tutto
la telefonata al prete in ferie
un funerale vichingo in giardino
il cadavere eccellente
la sepoltura in terra benedetta per sbaglio
la tomba del nonno trasformata in orto
l'epitaffio "Ve l'avevo detto che stavo male"
un'eredità di sedici gatti
la casa al mare contesa da tutti
il necrologio pagato a rate
i ceri che si spengono da soli
la messa dei trenta giorni dimenticata
il morto che lascia tutto alla badante
una banda di paese che suona male
il funerale con le pizzette
la bara a due piazze
i parenti che chiedono la password del morto
l'urna smarrita in aeroporto
un cadavere da riconoscere
il prete che benedice con la pistola d'acqua
l'abito buono del nonno
la camera ardente in salotto
il lenzuolo bianco sugli specchi
la zia che porta sempre una sedia pieghevole
la croce di legno storta
un cimitero di notte senza luci
l'ultimo saluto dalla finestra
la fossa scavata troppo stretta
la vedova che si risposa al trigesimo
un discorso funebre con slide
il nonno imbalsamato in soggiorno
un'agenzia funebre con il drive-in
il morto che lascia un video messaggio
un testamento con la caccia al tesoro
le condoglianze ripetute quaranta volte
la stretta di mano molliccia del becchino
un carro funebre trainato da cavalli stanchi
la nipote che cerca i gioielli
il funerale in streaming con la diretta chat
il libro delle firme pieno di nomi falsi
il caffè della veglia, nero come la morte
il prete che chiede l'offerta due volte
l'ultimo respiro
la tumulazione rimandata per pioggia
la cassa troppo lunga per la macchina
un morto con le scarpe slacciate
il lutto annunciato con le campane sbagliate
il nonno che si alza al funerale
una corona di alloro con il prezzo attaccato
un cugino che fa il discorso sulla politica
la scatola di cioccolatini del morto
le chiavi della cassaforte nella bara
i soldi nascosti nel materasso del morto
la nipote che legge una poesia orrenda
il funerale del criceto in giardino
la ricevuta fiscale del funerale
il vestito nero che non entra più
le ultime volontà scritte a matita
il parroco che fa pubblicità al catechismo
il morto con l'abbonamento a Sky ancora attivo
l'amico del bar che piange più di tutti
la porta del cimitero chiusa alle sei
la bara che rotola giù per la scalinata
la vecchietta che conosce tutti i morti
il morto che pagava tutto in contanti
le pompe funebri che mandano la newsletter
la messa in latino, per farla durare
l'urna nella vetrinetta con i bicchieri buoni
la processione silenziosa interrotta da un clacson
il nonno che aveva un'altra famiglia
la lapide con il QR code
il funerale anticipato per sbaglio
il suocero che controlla le offerte
`),
natale: L(`
il cenone che dura undici ore
lo zio che parla di politica alle due
la nonna: "e tu quando ti sposi?"
il pandoro senza zucchero a velo
la tombola con le fagiolate
il regalo riciclato della zia Lina
un presepe con i dinosauri
le lucine che fanno saltare la corrente
un panettone del 2019
il capitone che scappa dalla vasca
la cugina con le foto del neonato
il maglione con la renna che sputa fuoco
il discorso del Presidente in sottofondo
il baccalà che puzza per tre giorni
lo zio che si addormenta sul divano
il cotechino del giorno dopo
la bambinella cotta a puntino
Babbo Natale con l'alito alcolico
un abete di plastica che perde aghi
il calendario dell'Avvento svuotato il 2 dicembre
i botti illegali del vicino
un cappone ripieno di rancore
il pranzo di Santo Stefano con gli avanzi
la Befana in tuta da ginnastica
la letterina scritta con il sangue
una renna investita sull'autostrada
la neve finta che non va più via
il carbone vero, quello del barbecue
gli auguri inoltrati a tutta la rubrica
il cugino che vince sempre a tombola
la tredicesima già spesa
un regalo con ancora il prezzo sopra
la cena aziendale con il karaoke
la zia che porta sempre gli struffoli secchi
un pacchetto di calzini
un buono regalo da cinque euro
la messa di mezzanotte alle dieci
il bambinello rubato dal presepe
il mutuo per i regali
il pranzo in piedi per mancanza di sedie
il veglione di Capodanno in casa
la mezzanotte passata in bagno
le lenticchie per diventare ricchi
il trenino di Capodanno con i parenti
la renna di plastica sul balcone
la classifica dei regali peggiori
lo zio vestito da Babbo Natale che inciampa
l'albero addobbato con le pillole
la stella cometa al neon
i dolci della nonna che spaccano i denti
il nonno che bara a carte
il caminetto che fa fumo in tutta casa
la neve a Natale in Puglia
i parenti in collegamento video
il sette e mezzo con i centesimi
il panettone artigianale da quaranta euro
il canto di Natale stonato del coro
l'ennesimo pigiama di flanella
la tradizione di litigare dopo il dolce
un elfo licenziato
la slitta pignorata
il presepe vivente con gli attori stanchi
il bue e l'asinello in sciopero
il cappello di Babbo Natale usato da tutti
la carta da regalo riciclata
il pacco dei sette pesci
il torrone che rimane fino a Pasqua
la nonna che sbaglia tutti i nomi
un frigorifero pieno fino a febbraio
i fuochi d'artificio del paese accanto
la letterina a Babbo Natale scritta dal commercialista
il dolore di stomaco del 26 dicembre
la sorpresa nell'uovo di cioccolato a Natale
le cartoline di auguri dello studio dentistico
la solita canzone di Natale, centesima volta
l'ultimo aereo per scappare dai parenti
il cenone vegano imposto dalla cugina
il regalo del gatto, più caro del mio
i Re Magi con il navigatore rotto
il presepe con la statuina del commercialista
la stalla con l'aria condizionata
la cometa che cade sul tetto
il pandoro ripieno di rimorsi
il torrone di mia nonna, arma impropria
il discorso del nonno sui tempi della guerra
la sedia del parente che non c'è più
il bambino Gesù di plastica con il prezzo
la neve sporca della città
i soldi nella busta del nonno
lo spumante caldo
il brindisi con i bicchieri di plastica
le stelle filanti nella minestra
gli occhi della nonna quando rifiuti il secondo
la quarta portata di pesce
la calza della Befana piena di bollette
un Natale senza Wi-Fi
il cenone di lavoro con il capo
l'albero di Natale caduto sul gatto
le palline di vetro della bisnonna, rotte
il pesce vivo nella vasca da bagno
il tacchino che sembra ancora vivo
le mance per il postino
l'addobbo che nessuno ha il coraggio di buttare
la messa di Natale in piedi in fondo
il Natale in ospedale con le lucine
l'ennesimo profumo dell'Ikea
la cassa di spumante per il veglione
il botto che fa scappare il cane
lo zio che conta le lenticchie
un regalo per sbaglio indirizzato all'ex
la renna Rudolph con il raffreddore
la nonna che rimpiange il Natale del 1952
la lettera della banca sotto l'albero
la Befana che si è persa nel traffico
l'indigestione di capitone
le cinque ore di tombola con la nonna
la novena delle sei di mattina
la tredicesima che non arriva
il pranzo di Natale con la suocera nuova
la lista dei buoni propositi del 2015
un abete vero morto a gennaio
lo spirito natalizio sotto i piedi
gli zampognari sotto casa alle sette
il calendario dei pompieri
il cenone servito alle undici e mezza
la busta con le banconote da cinque
il fuoco di Sant'Antonio, quello vero
la luminaria che lampeggia di notte
la telefonata dei parenti australiani
il cesto natalizio dell'azienda pieno di sottaceti
`),
sud: L(`
la benedizione col cucchiaio di legno
il santo portato in spalla sotto il sole
il ragù della domenica alle sette di mattina
la vicina che sa tutto prima di te
il caffè sospeso del bar centrale
il matrimonio con seicento invitati
la busta da trecento euro
la bomboniera con il cigno di ceramica
il cornetto rosso sullo specchietto
il malocchio tolto con l'olio
la processione con i fuochi a mezzogiorno
il cugino emigrato in Germania
le friselle con il pomodoro
il nonno con la coppola sulla panchina
la piazza alle sette di sera
la spesa al mercato del sabato
le cozze crude con il limone
la Vespa del 1976
la parmigiana con quattro chili di formaggio
la zia che sa la vita di tutti
la mamma che urla dal balcone
la messa della domenica alle undici
il pranzo che finisce all'ora di cena
il tavolo apparecchiato per venti
la nonna con il vestito nero dal 1980
il compare d'anello
la cresima con il servizio fotografico in Ferrari
il neomelodico al matrimonio
l'abusivismo edilizio con vista mare
il terzo piano mai finito della casa
le orecchiette fatte a mano dalla nonna
la processione del Venerdì Santo
il santo patrono coperto di banconote
la banda del paese che suona Volare
il pescivendolo che canta
la caciotta portata dalla zia
i taralli nella busta di plastica
il segno della croce della nonna
il cugino che lavora "al Comune"
il parcheggiatore abusivo
le luminarie della festa patronale
il prete che benedice anche il motorino
le sedie di plastica davanti casa
la granita alle undici di sera
il bagno dopo la pasta al forno
la frittata di maccheroni in spiaggia
il cocomero in fresco nel mare
lo zio che fa il vino in garage
il fuoco della festa di San Giuseppe
la nonna che non butta mai niente
la vicina con i bigodini in piazza
le lenzuola stese tra i balconi
il motorino senza casco
il centro scommesse sotto casa
il caffè in moka da dodici
l'amico che conosce uno che conosce uno
la raccomandazione dello zio consigliere
il pacco della mamma per il Nord
il pacco da giù con le melanzane sott'olio
il pomodoro fatto in casa in agosto
le bottiglie di salsa in cantina
lo zio che fa il barbecue sul balcone
il ragazzo che fa il palo al bar
la nonna che legge i fondi del caffè
il santino nel portafoglio
la Madonna nella teca in giardino
il prete che fa da arbitro al torneo
la partita a carte al circolo
il bar dello sport con le vecchie glorie
la scopa d'assi al tavolino
la festa dell'Unità e del santo insieme
lo struscio sul corso
il motorino truccato
la mamma che chiama ogni ora
il pranzo nuziale con dodici portate
il sorbetto al limone tra le portate
la torta nuziale a sette piani
la sposa che arriva con un'ora di ritardo
il fotografo del matrimonio che vuole tutto
il ballo del qua qua al matrimonio
la tarantella con la zia novantenne
la cassata della pasticceria del centro
il nonno che non vuole andare in ospedale
il medico condotto che cura anche le mucche
l'ospedale più vicino a quaranta chilometri
le strade con le buche storiche
il treno regionale che si ferma ovunque
la statale con le capre
il pullman per il Nord la domenica sera
la lettera della nonna con cinquanta euro
il signore che vende l'acqua in spiaggia
la nonna che conta le persone a tavola
le lasagne del pranzo di Pasqua
la pastiera fatta il Giovedì Santo
la sagra della salsiccia
il concorso per un posto al Comune
il cugino che fa il carabiniere
lo zio prete
la sorella della nonna che fa le iniezioni
il vino della casa in brocca
il frantoio del nonno
l'olio nuovo sul pane caldo
la casa al mare dei nonni
la villetta abusiva condonata tre volte
il garage trasformato in tavernetta
la processione del santo sotto la pioggia
il voto alla Madonna per passare l'esame
le bancarelle della fiera
il fuochista del paese senza dita
il santo che piange sangue
il miracolo del sangue che non si scioglie
la spiaggia libera alle sei di mattina
l'ombrellone piantato per tenere il posto
il pranzo al sacco sugli scogli
il pomeriggio in silenzio per la controra
la signora che spazza il marciapiede
la chiesa madre piena di vecchiette
le campane della domenica alle sette
il campanile pendente
il paese con duemila abitanti e dieci bar
la rotonda con il monumento ai caduti
il sindaco che va al bar con tutti
la piazza intitolata a un santo
la messa del sabato sera, per furbizia
il pellegrinaggio a piedi a San Giovanni Rotondo
il santuario in cima al monte
l'acqua santa portata in bottiglia
le mani della nonna che sanno di aglio
la ricotta calda alle sei
la mozzarella fresca a colazione
il cugino che porta le cozze di contrabbando
i fichi d'India rubati dal campo
la nonna che stende i pomodori al sole
la sedia della nonna fuori dalla porta
i gerani sul balcone che giudicano
la suocera che vive al piano di sopra
la casa costruita per tutti i figli
l'appartamento vuoto per il figlio al Nord
la festa di San Nicola
il panzerotto fritto alle due di notte
la focaccia barese ancora calda
il fidanzato del Nord che non capisce niente
lo zio che parla solo in dialetto stretto
la nonna che non sa usare il telefono
il gruppo WhatsApp delle comari
il bar che apre alle cinque
il polpo sbattuto sugli scogli
la sposa che piange al ricevimento
lo sposo sotto il tavolo alle tre
il conto del ristorante pagato a nero
il fidanzamento ufficiale con le due famiglie
il corredo della nonna mai usato
le lenzuola ricamate per la dote
la vicina con dodici gatti e un segreto
il paese che si svuota a settembre
`),
assurdo: L(`
un fenicottero con il mutuo
un tostapane innamorato
la sedia che sapeva troppo
una giraffa in crisi d'identità
un criceto con una laurea in filosofia
un calzino spaiato in cerca di vendetta
il pinguino del ragioniere
una patata che sussurra segreti
un lampione depresso
tre lumache a cavallo
un fagiolo con ambizioni politiche
la vendetta dei cotton fioc
un frigorifero che fa yoga
un cammello in monopattino
il Wi-Fi dei piccioni
un orso polare che vende assicurazioni
la ribellione delle mollette
un ombrello senza fissa dimora
un cactus che fa le coccole
la carriera musicale di un aspirapolvere
un formicaio con le scale mobili
un cetriolo in giacca e cravatta
la luna in ferie
uno gnomo da giardino con la Ferrari
un'aragosta che fa il notaio
una banana con il passaporto
il sindacato dei fantasmi da salotto
un polpo che suona otto fisarmoniche
una mucca astronauta
il diario segreto di un comodino
un riccio che fa l'idraulico
la bilancia che dice sempre la verità
la scala a chiocciola senza fine
il cucchiaino da caffè ribelle
un dromedario con la gastrite
una pozzanghera con il conto in Svizzera
un tram di gelatina
lo spazzolino del vicino
una carota che vuole diventare un'altra cosa
il triangolo delle Bermuda in tinello
il cappello parlante del vicino
una tartaruga ninja in pensione
la zebra che non sa i colori
un'anatra di gomma con il porto d'armi
un piccione con la partita IVA
`),
},
};
})();
