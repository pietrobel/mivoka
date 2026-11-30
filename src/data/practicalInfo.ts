export interface PracticalSection {
  id: string;
  title: string;
  summary: string;
  details: string[];
  table?: { col1: string; col2: string; col3?: string }[];
  note?: string;
}

export const PRACTICAL_SECTIONS: PracticalSection[] = [
  {
    id: 'valuta-pagamenti',
    title: 'Valuta, Pagamenti e Costi di Viaggio',
    summary:
      'La Polonia fa parte dell’Unione Europea e dell’area Schengen ma non adotta l’euro: la moneta ufficiale è lo Złoty polacco (PLN, 1 złoty = 100 groszy).',
    details: [
      'I pagamenti con carte di debito e credito internazionali (Visa, Mastercard) e smartphone contactless sono accettati quasi ovunque, anche per piccoli importi, sui mezzi pubblici, nei rifugi di montagna e nei mercati cittadini.',
      'È comunque prudente avere con sé una piccola riserva di contanti in złoty per parcheggi rurali, offerte nelle chiese di legno, chioschi nei parchi nazionali o piccoli bar tradizionali (bar mleczny).',
      'Per prelevare contanti preferire gli sportelli bancomat (bankomat) delle banche polacche riconosciute (es. PKO BP, Pekao, Santander, ING, mBank) evitando la conversione dinamica di valuta (DCC) proposta dallo schermo: scegliere sempre l’addebito in PLN locale. Nei cambiavalute (kantor) evitare quelli negli aeroporti e nelle vie turistiche principali se applicano tassi sfavorevoli.'
    ],
    note: 'Tassi di cambio, commissioni bancarie e tariffe museali sono soggetti a variazioni: verificare sempre prima della partenza.'
  },
  {
    id: 'lingua-frasi',
    title: 'Lingua Polacca e Frasi Utili per il Viaggiatore Italiano',
    summary:
      'Il polacco è una lingua slava occidentale scritta in alfabeto latino con alcuni segni diacritici. Nei centri turistici e tra i giovani l’inglese è molto diffuso; poche parole di cortesia in polacco aprono sempre un sorriso.',
    details: [
      'Regola rapida di pronuncia: l’accento cade quasi sempre sulla penultima sillaba. "sz" si legge come "sc" di scena; "cz" come "c" di cena; "rz" e "ż" come la "j" francese di jour; "w" come "v"; "ł" come la "u" semivocalica di "uomo"; "c" sempre come "zz" di pizza; "ch" / "h" aspirata come "h" inglese.'
    ],
    table: [
      { col1: 'Buongiorno (di giorno)', col2: 'Dzień dobry', col3: '[gien dò-bri]' },
      { col1: 'Buonasera', col2: 'Dobry wieczór', col3: '[dò-bri viè-ciur]' },
      { col1: 'Arrivederci', col2: 'Do widzenia', col3: '[do vi-dzè-nia]' },
      { col1: 'Per favore / Prego', col2: 'Proszę', col3: '[prò-sce]' },
      { col1: 'Grazie (mille)', col2: 'Dziękuję (bardzo)', col3: '[gièn-ku-ie bàr-dzo]' },
      { col1: 'Mi scusi / Permesso', col2: 'Przepraszam', col3: '[psce-prà-sciam]' },
      { col1: 'Sì / No', col2: 'Tak / Nie', col3: '[tak / nie]' },
      { col1: 'Il conto, per favore', col2: 'Rachunek, proszę', col3: '[ra-khù-nek prò-sce]' },
      { col1: 'Stazione ferroviaria', col2: 'Dworzec kolejowy', col3: '[dvò-rjets ko-le-iò-vi]' },
      { col1: 'Biglietto / Uscita', col2: 'Bilet / Wyjście', col3: '[bì-let / vìi-scie]' }
    ]
  },
  {
    id: 'trasporti-ferroviari',
    title: 'Treni (PKP Intercity e Ferrovie Regionali)',
    summary:
      'La rete ferroviaria è il modo più pratico, comodo ed ecologico per spostarsi tra le grandi città della Polonia senza guidare sulle lunghe tratte.',
    details: [
      'I collegamenti a lunga percorrenza sono operati da PKP Intercity con diverse categorie: EIP (Express InterCity Premium — convogli rapidi Pendolino con prenotazione posto obbligatoria sulle tratte Varsavia–Cracovia, Varsavia–Danzica, Varsavia–Breslavia/Katowice), EIC, IC e TLK (più economici ma più lenti).',
      'Sulle tratte regionali e attorno alle grandi aree urbane operano compagnie regionali molto efficienti come Polregio, Koleje Mazowieckie (Masovia), Koleje Dolnośląskie (Bassa Slesia), Koleje Małopolskie (Cracovia–Wieliczka–Zakopane) e SKM Trójmiasto (Danzica–Sopot–Gdynia).',
      'I biglietti a lunga percorrenza (soprattutto EIP/IC) convengono se acquistati con anticipo tramite i portali ufficiali intercity.pl o koleo.pl; sui treni EIP Pendolino è spesso obbligatorio acquistare il biglietto prima di salire a bordo.'
    ],
    note: 'Orari, categorie dei convogli e condizioni tariffarie sono soggetti a variazioni stagionali: verificare sempre su intercity.pl o portalpasazera.pl.'
  },
  {
    id: 'autobus-urbani-taxi',
    title: 'Autobus Interurbani, Trasporti Urbani e Taxi',
    summary:
      'Per raggiungere i parchi nazionali, i borghi minori e le zone montane o rurali occorre combinare treno e autobus; nelle città tram e autobus sono puntuali e capillari.',
    details: [
      'Autobus interurbani: sulle dorsali principali e verso località come Zakopane o Białystok operano operatori nazionali (es. FlixBus, Sindbad) accanto alle compagnie regionali locali PKS e minibus privati (busiki), spesso essenziali nei Carpazi o in Podlachia.',
      'Trasporti urbani: Varsavia dispone di due linee di metropolitana (M1 e M2) integrate con tram e autobus; Cracovia, Breslavia, Danzica, Poznań, Łódź e Stettino vantano reti tranviarie estese. L’app Jakdojade (che richiede connessione) consente di calcolare i percorsi e acquistare i biglietti urbani in gran parte delle città polacche. Ricordare sempre di convalidare i biglietti cartacei nelle obliteratrici a bordo non appena saliti.',
      'Taxi e mobilità: utilizzare esclusivamente taxi ufficiali con tassametro e tariffe esposte sul finestrino (evitando taxi non segnalati fuori dalle stazioni) oppure le piattaforme regolari con prezzo visibile prima della corsa (es. Bolt, Uber, FreeNow).'
    ],
    note: 'Tariffe e validità dei titoli di viaggio urbani cambiano periodicamente: verificare sui portali delle aziende municipali di trasporto.'
  },
  {
    id: 'emergenze-festivita-orari',
    title: 'Emergenze, Norme Locali, Festività Nazionali e Orari',
    summary:
      'La Polonia è un Paese generalmente molto sicuro, ordinato e accogliente; è utile conoscere alcune norme civili e i giorni festivi in cui negozi e musei osservano chiusura.',
    details: [
      'Numeri di emergenza (attivi 24/7): 112 (numero unico europeo di emergenza), 999 (emergenza medica), 998 (vigili del fuoco), 997 (polizia). Soccorso alpino in montagna: 985 o 601 100 300 (GOPR e TOPR nei Monti Tatra).',
      'Norme e consuetudini: in Polonia è vietato consumare bevande alcoliche nei luoghi pubblici all’aperto (strade, piazze, parchi, salvo aree autorizzate dei locali) e attraversare fuori dalle strisce pedonali; il limite alcolemico alla guida è rigorosissimo (0,2 g/l — tolleranza quasi zero) e i fari anabbaglianti sono obbligatori tutto l’anno anche di giorno.',
      'Orari abituali: molti musei statali chiudono il lunedì o il martedì (offrendo spesso un giorno settimanale a ingresso gratuito, verificabile caso per caso). La legge sul commercio prevede che quasi tutti i supermercati e i centri commerciali siano chiusi la domenica (salvo poche domeniche di apertura stabilite dal calendario annuale), mentre restano aperti piccoli negozi di vicinato (es. Żabka), farmacie di turno e ristoranti.',
      'Principali festività nazionali con chiusura di uffici e negozi: 1° gennaio, 6 gennaio (Epifania), Domenica e Lunedì di Pasqua, 1° maggio, 3 maggio (Festa della Costituzione), Pentecoste, Corpus Domini (giovedì mobile), 15 agosto (Assunzione), 1° novembre (Ognissanti — suggestiva tradizione delle migliaia di lumini nei cimiteri), 11 novembre (Indipendenza), 25 e 26 dicembre.'
    ],
    note: 'Il calendario delle domeniche commerciali e gli orari museali cambiano annualmente: verificare sempre prima del viaggio.'
  },
  {
    id: 'gastronomia-stagioni-montagna',
    title: 'Gastronomia, Ristoranti, Stagionalità, Inverno e Montagna',
    summary:
      'Consigli pratici su dove mangiare, quando partire secondo la regione scelta e come prepararsi al clima polacco.',
    details: [
      'Dove mangiare: accanto ai ristoranti regionali (karczma, restauracja), vale la pena provare un "Bar Mleczny" (latteria popolare), tavola calda storica nata nel Novecento che serve piatti casalinghi freschi (zuppe, pierogi, cotolette, frittelle di patate) a prezzi popolari con servizio veloce al banco. Nelle grandi città l’offerta vegetariana e vegana è tra le più avanzate d’Europa.',
      'Periodi migliori: da maggio a giugno e da settembre a inizio ottobre il clima è mite, le giornate sono lunghe (soprattutto al nord sul Baltico a giugno) e i monumenti meno affollati. Luglio-agosto è ideale per i Tatra e i laghi della Masuria ma è alta stagione; l’autunno ("Złota Polska Jesień", ottobre) regala colori straordinari nei parchi e nei Bieszczady.',
      'Viaggiare in inverno (dicembre–marzo): le temperature scendono frequentemente sotto lo zero, le giornate sono corte (buio già attorno alle 15:30–16:00 a dicembre) e le strade interne possono avere ghiaccio o neve; i mercatini di Natale (Cracovia, Breslavia, Danzica) creano però un’atmosfera suggestiva, e musei e interni cittadini restano caldi e accoglienti.',
      'Parchi nazionali e montagna: nei Tatra, Karkonosze e Bieszczady il meteo cambia rapidamente. Indossare scarponcini con suola scolpita, strati antivento e impermeabili, tenere sempre un documento, acqua e luce frontale nello zaino, e verificare gli avvisi di chiusura sentieri o rischio valanghe sui siti ufficiali dei singoli Parchi Nazionali.'
    ],
    note: 'Le condizioni dei sentieri montani e l’apertura delle attività stagionali (battelli in Masuria, grotte, chiese lignee) variano in base al meteo e alla stagione.'
  }
];

export const OFFICIAL_RESOURCES = [
  {
    label: 'Ente Nazionale Polacco per il Turismo (italiano)',
    url: 'https://www.polonia.travel/it',
  },
  {
    label: 'PKP Intercity — Orari e biglietti ferroviari nazionali',
    url: 'https://www.intercity.pl',
  },
  {
    label: 'Portal Pasażera — Orario ferroviario completo e regionale',
    url: 'https://portalpasazera.pl',
  },
  {
    label: 'Parchi Nazionali della Polonia (portale informativo istituzionale)',
    url: 'https://www.gov.pl/web/klimat/parki-narodowe',
  },
  {
    label: 'Ministero degli Affari Esteri (Viaggiare Sicuri — Polonia)',
    url: 'https://www.viaggiaresicuri.it',
  },
];
