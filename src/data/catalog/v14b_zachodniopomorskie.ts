import { Place } from '../../types/guide';

export const PLACES_V14B: Place[] = [
  // ============================================================================
  // ZACHODNIOPOMORSKIE (POMERANIA OCCIDENTALE) — PARTE 2: WOLIN, KOŁOBRZEG, KAMIEŃ POMORSKI, DARŁOWO, TRZEBIATÓW (9 luoghi)
  // ============================================================================
  {
    id: 'wolin-miedzyzdroje-lago-turkusowe',
    cityId: 'wolin-swinoujscie',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Międzyzdroje: Lago Turkusowe',
    namePl: 'Jezioro Turkusowe',
    zone: 'Międzyzdroje e Parco Nazionale di Wolin',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 53.9142,
    lon: 14.4558,
    description: {
      presentation:
        'Nascosto tra le ripide colline boscose di Wapnica entro i confini meridionali del Parco Nazionale di Wolin, a soli cinque chilometri da Międzyzdroje, il Lago Turkusowe ("Lago Turchese") incanta i visitatori per un colore dell’acqua irreale che nelle giornate di sole spazia dallo smeraldo intenso al turchese caraibico brillante. A differenza dei laghi glaciali della regione, questo specchio profondo oltre venti metri nacque nel cuore di un’antica cava di gesso e calcare dismessa nel dopoguerra, riempita dalle limpide acque di falda: è proprio la rifrazione della luce solare sulle particelle di carbonato di calcio bianchissimo che tappezzano il fondo a generare lo spettacolare effetto ottico turchese circondato dalle fitte faggete. Dal belvedere di Piaskowa Góra sull’orlo del cratere naturale l’intera conca appare come un gioiello incastonato sopra i prati verso la Laguna di Stettino.',
      historicalContext:
        'Dalla fine dell’Ottocento fino al 1954 una grande cava a cielo aperto estraeva qui marna calcarea e gesso bianco per i cementifici della vicina Lubin, utilizzando pompe per mantenere asciutto il fondo situato sotto il livello del mare. Con la chiusura dell’attività estrattiva nel 1954 le sorgenti sotterranee riempirono rapidamente lo scavo fino a stabilizzarsi attorno ai ventuno metri di profondità, trasformando l’ex cava nel cuore panoramico di Wapnica incluso poi nel Parco Nazionale di Wolin.',
      artAndArchitecture:
        'Lago artificiale naturalizzato di ex cava calcarea profondo fino a 21 metri, circondato da ripidi versanti gessosi boscosi, pontile d’osservazione sul lato occidentale e punto belvedere panoramico sommitale di Piaskowa Góra.',
      visitExperience:
        'Tappa breve ma fotogenica nel silenzio del parco, seguendo il sentiero blu che sale in pochi minuti da Wapnica fin sopra l’orlo bianco-verde di Piaskowa Góra.'
    },
    highlights: [
      {
        title: 'Terrazza di Piaskowa Góra sull’Acqua Turchese',
        detail:
          'Dalla collina alta sopra la riva meridionale si abbraccia l’intero specchio turchese incorniciato dai boschi fino alle prime acque lucenti della Laguna di Stettino.'
      },
      {
        title: 'Fenomeno Ottico della Rifrazione sul Fondo di Gesso Bianco',
        detail:
          'Il contrasto cromatico raggiunge la massima intensità nelle ore centrali di giornate serene primaverili ed estive quando il sole colpisce perpendicolarmente l’acqua purissima.'
      },
      {
        title: 'Passeggiata fino a Lubin e al Belvedere Zielonka',
        detail:
          'A soli due chilometri più a ovest, sempre sul medesimo sentiero del parco, si incontra la straordinaria terrazza naturale sopra il labirinto di isole del delta dello Świna.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Villaggio di Wapnica (circa 6 km a sud di Międzyzdroje lungo la strada per Lubin).',
      publicTransport: 'In stagione estiva autobus locali da Międzyzdroje a Wapnica/Lubin; tutto l’anno si raggiunge comodamente in bicicletta o con circa 1 ora e 15 min di cammino su sentieri boschivi da Międzyzdroje.',
      openingHoursNote: 'Sentieri e punto panoramico di Piaskowa Góra sempre accessibili tutto l’anno dall’alba al tramonto.',
      ticketsNote: 'Accesso gratuito (parcheggio a pagamento nei pressi di Wapnica nella stagione estiva).',
      officialSite: 'https://wolinpn.pl',
      accessibility: 'Il breve tratto iniziale lungo la riva inferiore dalla strada di Wapnica è quasi pianeggiante; la salita fino al belvedere alto di Piaskowa Góra presenta gradini in legno e pendenza pronunciata.',
      tips: 'La balneazione nel Lago Turkusowe è severamente vietata per motivi ambientali e di sicurezza (pareti subacquee ripide e sbalzi termici): si visita solo dai sentieri e dalle piattaforme panoramiche, preferibilmente tra le 11:00 e le 15:00 con luce piena.',
      practicalSummary:
        'Il Lago Turkusowe si trova a Wapnica, a dieci minuti d’auto o mezz’ora di bici a sud di Międzyzdroje dentro il Parco Nazionale di Wolin, ed è accessibile gratuitamente tutto l’anno.'
    },
    curiosities: [
      'Il fondo dell’antico scavo si trova quasi tre metri al di sotto del livello medio del vicino Mar Baltico e della Laguna di Stettino, pur restando alimentato solo da acque dolci di falda.'
    ],
    nearbyPlaceIds: ['wolin-parco-nazionale', 'wolin-museo-vichingo', 'wolin-miedzyzdroje-molo']
  },
  {
    id: 'wolin-museo-vichingo',
    cityId: 'wolin-swinoujscie',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Wolin: Museo vichingo',
    namePl: 'Centrum Słowian i Wikingów',
    zone: 'Isola e Cittadina Storica di Wolin',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 53.8384,
    lon: 14.6238,
    description: {
      presentation:
        'Adagiato sull’isoletta fluviale di Ostrów Recławski lungo lo stretto della Dziwna proprio di fronte al centro di Wolin, il Centro degli Slavi e dei Vichinghi (Centrum Słowian i Wikingów Wolin–Jomsborg–Vineta) è un coinvolgente parco archeologico all’aperto dedicato alla grande stagione alto-medievale in cui la città di Wolin — identificata dagli storici con la leggendaria emporia di Vineta e la roccaforte vichinga di Jomsborg — era uno dei porti più ricchi e cosmopoliti del Baltico. Circondato da palizzate difensive e torri lignee ricostruite fedelmente sui risultati degli scavi archeologici locali, il villaggio ospita quasi trenta capanne a graticcio e tronchi con tetti in paglia, un porto fluviale per le lunghe navi vichinghe ricostruite, fucine di fabbri, forni per il pane, botteghe di tessitura, intaglio dell’osso e lavorazione dell’ambra dove gli artigiani mostrano dal vivo le tecniche del IX–XI secolo.',
      historicalContext:
        'Tra il IX e l’XI secolo Wolin fu un enorme emporio slavo-scandinavo frequentato da mercanti slavi, vichinghi danesi e svedesi, sassoni ed ebrei, descritto dal cronista Adamo di Brema come "la più grande città d’Europa" dopo Costantinopoli e noto nelle saghe nordiche come Jomsborg. Sulla base delle ricerche archeologiche sistematiche avviate sull’isola nel XX secolo, nel 2008 è stato inaugurato questo villaggio sperimentale vivo sede ogni agosto del più grande Festival Slavo e Vichingo d’Europa.',
      artAndArchitecture:
        'Villaggio-museo archeologico sperimentale a cielo aperto su isola fluviale con palizzata altomedievale, porto ligneo ricostruito sulla Dziwna, capanne storiche del IX–XI secolo e sala templare ("kącina") slava.',
      visitExperience:
        'Esperienza tattile e immersiva ideale per adulti curiosi e famiglie: si entra dentro le abitazioni fumose, si ascoltano i fabbri e i vasai al lavoro e, in estate, si può persino provare il tiro con l’arco storico o un giro sulla replica di nave vichinga.'
    },
    highlights: [
      {
        title: 'Le Capanne Altomedievali e le Botteghe Artigiane Vive',
        detail:
          'Oltre venticinque edifici fedeli ai ritrovamenti degli scavi di Wolin mostrano la vita quotidiana di mille anni fa con focolari accesi, telai verticali, lavorazione del cuoio e gioielli in argento e ambra.'
      },
      {
        title: 'Il Porto Storico e le Repliche di Navi Slave e Vichinghe',
        detail:
          'Sulle sponde della Dziwna sono ormeggiate imbarcazioni storiche a fasciame sovrapposto costruite con tecniche tradizionali di carpentiere navale del X secolo.'
      },
      {
        title: 'Festival Internazionale degli Slavi e dei Vichinghi (agosto)',
        detail:
          'Ogni primo fine settimana di agosto l’isola si popola di oltre duemila rievocatori storici da venti Paesi con battaglie navali e terrestri, mercati medievali e banchetti.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Wolińska / Wyspa Ostrów a Recław, subito oltre il ponte stradale all’ingresso sud-orientale di Wolin.',
      publicTransport: 'Collegamenti ferroviari regionali da Stettino, Świnoujście e Międzyzdroje fino alla stazione di Wolin Pomorski, poi 20 minuti a piedi attraverso il centro storico e oltre il ponte sulla Dziwna.',
      openingHoursNote: 'Aperto di norma quotidianamente da aprile a ottobre (con aperture molto più ridotte o solo su prenotazione per gruppi nei mesi invernali da novembre a marzo). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto (prezzi speciali in occasione dei giorni del grande Festival di agosto). Verificare sul sito ufficiale.',
      officialSite: 'https://jomsborg-vineta.com',
      accessibility: 'I sentieri fra le capanne sono pianeggianti ma con fondo naturale in terra battuta ed erba; soglie basse nelle porte delle abitazioni storiche.',
      tips: 'Proseguire a piedi anche nel vicino piccolo Museo Regionale di Wolin (Muzeum Regionalne im. Andrzeja Kaubego, 10 minuti nel centro cittadino) per vedere gli autentici reperti archeologici originali del X secolo trovati negli scavi.',
      practicalSummary:
        'Il Museo Vichingo (Centrum Słowian i Wikingów) sorge sull’isola di fronte a Wolin a venti minuti a piedi dalla stazione ferroviaria ed è aperto stabilmente dalla primavera all’autunno. Consultare orari esatti, tariffe ed eventi estivi sul sito ufficiale.'
    },
    curiosities: [
      'A differenza dei vichinghi nordici, molte delle navi usate nell’emporio di Wolin erano imbarcazioni slave ("łódź słowiańska") dal pescaggio bassissimo, legate con muschio e radici invece di chiodi in ferro, capaci di risalire facilmente i fiumi fino all’entroterra polacco.'
    ],
    nearbyPlaceIds: ['wolin-parco-nazionale', 'wolin-miedzyzdroje-lago-turkusowe', 'kolobrzeg-kamien-pomorski-cattedrale']
  },
  {
    id: 'kolobrzeg-cattedrale',
    cityId: 'kolobrzeg',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Kołobrzeg: Cattedrale',
    namePl: 'Bazylika konkatedralna',
    zone: 'Centro Storico e Porto di Kołobrzeg',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'storico'],
    lat: 54.1759,
    lon: 15.5762,
    description: {
      presentation:
        'Innalzata nel cuore di Kołobrzeg come l’unica grande testimonianza gotica superstite della città medievale distrutta nei combattimenti del marzo 1945, la Basilica Concattedrale dell’Assunzione della Beata Vergine Maria colpisce al primo sguardo per la straordinaria ampiezza insolita del suo impianto a cinque navate in mattoni rossi e per la possente facciata occidentale turrita alta oltre settanta metri. Varcando l’ingresso nell’antica chiesa anseatica — rimasta per lunghi anni a cielo aperto dopo la guerra e poi sapientemente restituita al culto — si rimane colpiti dai pilastri ottagonali massicci che reggono alte volte a stella e da una collezione eccezionale di capolavori liturgici in bronzo, legno dorato e ferro battuto salvati dalle fiamme: spiccano in particolare il celebre candelabro a sette braccia alto quasi quattro metri del 1327, l’imponente lampadario ligneo gotico a doppia corona mariana e l’antichissimo fonte battesimale bronzeo trecentesco.',
      historicalContext:
        'Avviata tra il 1280 e il 1321 sul sito di una precedente parrocchia (ereditando simbolicamente la tradizione del primo vescovado pomerano fondato a Kołobrzeg già nell’anno Mille da Boleslao il Coraggioso), fu ampliata fino al XV secolo a cinque navate per soddisfare l’orgoglio dei mercanti anseatici del sale e del pesce. Gravemente colpita dall’artiglieria durante la feroce battaglia di Kołobrzeg del marzo 1945 con il crollo della copertura, fu restaurata tra il 1957 e il 1974 e proclamata basilica minore nel 1986.',
      artAndArchitecture:
        'Rarissima chiesa gotica baltica a sala a cinque navate (Hallenkirche) in laterizio rosso, sormontata da un massiccio blocco occidentale a tre torri unite e ricca di bronzi liturgici anseatici del Trecento e Cinquecento.',
      visitExperience:
        'Contrasto suggestivo fra la monumentalità sobria della navata in mattoni chiari ricostruiti e la qualità stupefacente dei tesori medievali esposti intorno al presbiterio, completabile con la salita alla terrazza sulla torre.'
    },
    highlights: [
      {
        title: 'Candelabro Bronzeo a Sette Braccia del 1327 e Lampadario "Korona"',
        detail:
          'Capolavoro di fusione bronzea medievale poggiato su leoni scolpiti alto quasi quattro metri eseguito da Jan Apengeter, affiancato dal grandioso lampadario tardo-gotico in legno dorato a figura della Vergine del 1523.'
      },
      {
        title: 'Fonte Battesimale Bronzeo del 1355 e Stalli Gotic-Rinascimentali',
        detail:
          'Sostenuto da quattro figure di diaconi e decorato da rilievi evangelici a sbalzo, questo rarissimo bacino battesimale in bronzo testimonia il mecenatismo dei salinai e dei naviganti di Kołobrzeg.'
      },
      {
        title: 'Impianto a Cinque Navate e Terrazza sulla Torre Ovest',
        detail:
          'All’esterno e nella sala stessa si nota l’anomala larghezza della chiesa rispetto alla sua lunghezza; salendo nella stagione turistica sulla torre occidentale si domina la città e la costa del Baltico.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Ulica Mariacka 5 nel centro storico di Kołobrzeg, circa 300 metri a est del Municipio neogotico di Schinkel.',
      publicTransport: '10–12 minuti a piedi dalla stazione ferroviaria centrale di Kołobrzeg lungo ul. Armii Krajowej.',
      openingHoursNote: 'Aperta di norma quotidianamente per visite silenziose al di fuori delle celebrazioni liturgiche; la piattaforma panoramica sulla torre segue orari stagionali più ampi da maggio a settembre. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla basilica; eventuale piccolo contributo per salire alla terrazza sulla torre panoramica. Verificare sul sito ufficiale.',
      officialSite: 'https://bazylika.kolobrzeg.pl',
      accessibility: 'La navata principale al piano terreno è ampia e facilmente accessibile senza grandi ostacoli; la salita sulla torre avviene tramite scale storiche.',
      tips: 'Fermarsi a osservare i pilastri centrali all’ingresso: molti presentano una leggera ma reale pendenza laterale dovuta ai cedimenti delle fondazioni medievali su terreno umido e alle vibrazioni delle esplosioni belliche.',
      practicalSummary:
        'La Basilica Concattedrale di Kołobrzeg sorge nel centro cittadino a dieci minuti a piedi dalla stazione ed è visitabile gratuitamente tutto l’anno fuori dalle messe; verificare l’apertura stagionale della torre panoramica sul sito parrocchiale.'
    },
    curiosities: [
      'A causa delle fondazioni su suolo paludoso e delle guerre, nessuno dei massicci pilastri ottagonali interni risulta perfettamente perpendicolare al suolo: una deviazione percepibile a occhio nudo guardando lungo la navata principale.'
    ],
    nearbyPlaceIds: ['kolobrzeg-faro-cattedrale', 'kolobrzeg-parco-termale-e-spiaggia', 'kolobrzeg-kamien-pomorski-cattedrale']
  },
  {
    id: 'kolobrzeg-faro-cattedrale',
    cityId: 'kolobrzeg',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Kołobrzeg: Faro',
    namePl: 'Latarnia morska',
    zone: 'Centro Storico e Porto di Kołobrzeg',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 54.1864,
    lon: 15.5542,
    description: {
      presentation:
        'Innalzato direttamente sopra gli spalti massicci dell’ottocentesco Fort Ujście ("Forte della Foce") proprio dove il fiume Parsęta si getta nel Mar Baltico, il Faro di Kołobrzeg (Latarnia Morska w Kołobrzegu) è l’emblema marinaro più fotografato della costa centro-occidentale della Pomerania. Caratterizzato da una solida torre cilindrica in mattoni rossi alta ventisei metri poggiata sull’ampia piattaforma fortificata di pietre e laterizi e coronata da una doppia galleria metallica panoramica attorno alla lanterna verde-vetrata, offre dal proprio belvedere sommitale una splendida visuale sul traffico dei pescherecci e dei traghetti nel canale portuale, sul lunghissimo molo balneare che si estende verso est e sul profilo verde del parco costiero. Nelle casematte sotterranee del forte sottostante trovano inoltre posto un piccolo museo minerario e locali storici affacciati sul porto.',
      historicalContext:
        'Segnali luminosi marini esistono alla foce della Parsęta sin dal XVII secolo, mentre il primo vero edificio stabile fu eretto all’inizio del Novecento sul bastione del forte. Minato dai genieri tedeschi nel marzo 1945 affinché non servisse da punto di riferimento per l’artiglieria sovietica, l’attuale fusto fu ricostruito interamente già nel 1945–1947 leggermente più arretrato rispetto alla batteria costiera storica, incorporando al proprio interno un memoriale della vittoria e fungendo da faro marittimo attivo.',
      artAndArchitecture:
        'Faro marittimo postbellico cilindrico alto 26 metri in mattoni rossi poggiato direttamente sul bastione ottocentesco Fort Ujście, completo di doppia balconata esterna circolare e casematte storiche alla base.',
      visitExperience:
        'Salita breve ma panoramica sopra il porto peschereccio e la foce del fiume, da combinare con la passeggiata sul molo marittimo e lungo i banchi di pesce affumicato delle banchine vicine.'
    },
    highlights: [
      {
        title: 'Balconata Panoramica sull’Imboccatura del Porto e sul Baltico',
        detail:
          'Posta a 36,5 metri sul livello del mare sopra il bastione, regala uno splendido colpo d’occhio sui frangiflutti del porto peschereccio, sulla spiaggia e sul Molo di Kołobrzeg.'
      },
      {
        title: 'Il Bastione Ottocentesco Fort Ujście e le Casematte',
        detail:
          'La torre poggia sulle volte spesse dell’antica fortificazione costiera del 1770–1836 che controllava l’ingresso al porto; nei locali alla base si visitano mostre tematiche e cunicoli.'
      },
      {
        title: 'Lungofiume Portuale e Molo Turistico di Kołobrzeg',
        detail:
          'Ai piedi del faro parte il vivace lungomare occidentale costeggiato da pescherecci storici, bancarelle di prodotti marini baltici e navi turistiche per brevi uscite in mare aperto.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti',
      locationAndAccess: 'Ulica Morska 1, direttamente all’imboccatura del porto sulla sponda destra della Parsęta, circa 1 km a nord-ovest della stazione ferroviaria.',
      publicTransport: '15–20 minuti a piedi lungo il parco costiero e il lungomare dalla stazione ferroviaria di Kołobrzeg (oppure autobus urbani diretti fino alla zona del porto).',
      openingHoursNote: 'Aperto al pubblico di norma tutti i giorni dalla primavera a metà autunno e nei fine settimana/festività durante l’inverno (salvo condizioni meteo avverse). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto gestito presso la biglietteria sul bastione. Verificare sul sito ufficiale.',
      officialSite: 'https://www.kolobrzeg.pl',
      accessibility: 'Il piazzale d’ingresso sul lato urbano ha rampe/scale verso il bastione; la salita dentro il faro fino alla lanterna avviene tramite scala a chiocciola.',
      tips: 'Visitare il faro nel tardo pomeriggio e poi fermarsi sul lungomare fino al tramonto, osservando i battelli rientrare in porto mentre la luce verde-bianca del faro si accende sul Baltico.',
      practicalSummary:
        'Il Faro di Kołobrzeg sovrasta l’ingresso del porto peschereccio a venti minuti a piedi dalla stazione ferroviaria. Controllare gli orari stagionali di apertura della torre sul sito turistico cittadino.'
    },
    curiosities: [
      'A differenza dei fari isolati sulle scogliere, quello di Kołobrzeg sorge proprio nel mezzo di un forte settecentesco-ottocentesco integrando nella sua base le vecchie fortificazioni portuali.'
    ],
    nearbyPlaceIds: ['kolobrzeg-parco-termale-e-spiaggia', 'kolobrzeg-cattedrale', 'kolobrzeg-kamien-pomorski-cattedrale']
  },
  {
    id: 'kolobrzeg-parco-termale-e-spiaggia',
    cityId: 'kolobrzeg',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Kołobrzeg: Parco termale e spiaggia',
    namePl: 'Park Zdrojowy i plaża',
    zone: 'Centro Storico e Porto di Kołobrzeg',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 54.1846,
    lon: 15.5734,
    description: {
      presentation:
        'Separata dal centro urbano da una rigogliosa fascia verde lunga quasi tre chilometri parallela alla costa del Mar Baltico, la zona termale di Kołobrzeg unisce l’ombrosa quiete ottocentesca del Park Zdrojowy — intitolato a Stefan Żeromski — alla vasta spiaggia dorata bagnata da acque ricche di brezza iodata. Famosa fin dall’Alto Medioevo per le proprie sorgenti saline, la città si trasformò nell’Ottocento in una delle stazioni climatiche più celebri della costa, i cui viali alberati di faggi, platani e carpini conducono ancora oggi al lungo Molo turistico in cemento lungo oltre duecento metri, alle fontane storiche termali e ai sentieri che costeggiano le dune protette. Tra il verde umido del parco e la sabbia ampia del litorale si respira una salutare combinazione di microclima forestale e marino che rende Kołobrzeg la più grande città termale della Polonia baltica.',
      historicalContext:
        'Già prima dell’Ottocento le saline di Kołobrzeg rifornivano gran parte della Pomerania; dal 1830 vennero aperti i primi bagni termali salmastri sfruttando le polle minerali del sottosuolo e nel 1899 fu edificato lo storico Palazzo delle Terme affacciato sul mare. Dopo la Seconda guerra mondiale il fronte costiero venne ricostruito come ampio parco continuo con viali pedonali (Bulwar Jana Szymańskiego), stabilimenti curativi moderni e il nuovo molo balneare inaugurato nel 1971.',
      artAndArchitecture:
        'Parco litoraneo paesaggistico ottocentesco esteso su decine di ettari lungo le dune costiere, percorso da piste ciclabili internazionali (EuroVelo 10), dal Bulwar Jana Szymańskiego, dal Molo di 220 metri e da piccoli chioschi termali storici.',
      visitExperience:
        'Passeggiata distesa e rigenerante dal Faro lungo l’intera spiaggia fino al Molo e dentro il fresco del Park Zdrojowy, toccando verso est la celebre "Sorgente Salina" sulla banchina della Parsęta o lungo la promenade.'
    },
    highlights: [
      {
        title: 'Viale Stefan Żeromski e Parco Termale Ottocentesco',
        detail:
          'Sentieri ombreggiati da alberi monumentali e ortensie fiorite corrono esattamente alle spalle del cordone dunale proteggendo la passeggiata dal vento diretto del mare.'
      },
      {
        title: 'Molo Turistico di Kołobrzeg e Bulwar Szymańskiego',
        detail:
          'Lungo 220 metri, il ponte sul mare consente di affacciarsi sulla baia con un caffè o di osservare i tramonti baltici accanto al Monumento dello Sposalizio della Polonia col Mare.'
      },
      {
        title: 'Spiaggia Centrale e Sentiero Ecologico Verso Podczele',
        detail:
          'Oltre l’area termale principale verso est, la spiaggia e la pista ciclabile costiera entrano nel bosco costiero e nelle zone umide dell’Ekospark Wschodni, santuario di uccelli migratori affacciato sul mare.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2,5 ore',
      locationAndAccess: 'Tra il Porto (ul. Morska) e il Quartiere Termale orientale lungo Aleja Nadmorska e ul. Sikorskiego.',
      publicTransport: 'Appena 10 minuti a piedi in direzione nord verso il mare dalla stazione ferroviaria di Kołobrzeg.',
      openingHoursNote: 'Il parco termale, i viali pedonali e la spiaggia sono accessibili gratuitamente tutto l’anno 24 ore su 24 (eventuale piccolo biglietto diurno estivo solo per l’accesso al Molo nella stagione alta). Verificare sul sito ufficiale.',
      ticketsNote: 'Parco e spiagge interamente gratuiti; modesto pedaggio stagionale (aprile–ottobre) per accedere al Molo di Kołobrzeg.',
      officialSite: 'https://www.kolobrzeg.pl',
      accessibility: 'Il Bulwar Szymańskiego, i viali asfaltati del Park Zdrojowy e lo stesso Molo sono completamente pianeggianti e dotati di accessi facilitati.',
      tips: 'Se si ama la natura più selvaggia oltre alle zone termali, proseguire lungo la pista ciclabile o a piedi verso est per tre chilometri dentro l’Ekospark Wschodni, dove paludi costiere d’acqua dolce lambiscono direttamente la spiaggia sabbiosa.',
      practicalSummary:
        'Il Parco Termale e la spiaggia di Kołobrzeg distano dieci minuti a piedi dalla stazione ferroviaria e offrono viali alberati e arenili aperti gratuitamente tutto l’anno (solo il Molo applica un modesto biglietto estivo).'
    },
    curiosities: [
      'Vicino all’isola del Sale (Wyspa Solna) lungo il fiume Parsęta sgorga una fontana termale pubblica gratuita dove chiunque può raccogliere acqua salina naturale molto concentrata, utilizzata tradizionalmente dai residenti persino per preparare i cetrioli in salamoia.'
    ],
    nearbyPlaceIds: ['kolobrzeg-faro-cattedrale', 'kolobrzeg-cattedrale', 'kolobrzeg-darlowo-castello-dei-pomerani']
  },
  {
    id: 'kolobrzeg-kamien-pomorski-cattedrale',
    cityId: 'kolobrzeg',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Kamień Pomorski: Cattedrale di San Giovanni Battista',
    namePl: 'Katedra św. Jana',
    zone: 'Kamień Pomorski e Baia di Kamień',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso'],
    lat: 53.9721,
    lon: 14.7731,
    description: {
      presentation:
        'Affacciata su una placida laguna collegata al Mar Baltico appena a est dell’isola di Wolin, la Concattedrale dei Santi Giovanni Battista e Fausto di Kamień Pomorski è uno dei monumenti medievali più antichi e preziosi dell’intera Pomerania Occidentale, scampata miracolosamente quasi indenne alle devastazioni della Seconda guerra mondiale. Sorta tra il XII e il XIV secolo come sede dell’antico vescovado pomerano, testimonia nell’alternanza di pietra granitica squadrata e mattoni rossi l’esatto passaggio dal romanico tardivo al gotico baltico. Varcando il portale romanico ad archi scaglionati si scoprono un coro con preziose volte medievali a costoloni e rare pitture murali duecentesche, il grande trittico gotico cinquecentesco sull’altar maggiore, ma soprattutto il celeberrimo Organo Barocco del 1669–1672 donato dal duca Ernesto Bogislao von Croy: uno strumento monumentale dorato dalla cassa sfarzosa e dal suono prodigioso, protagonista dal 1964 di uno dei più longevi festival organistici internazionali d’Europa.',
      historicalContext:
        'Dopo il trasferimento della sede vescovile pomerana da Wolin a Kamień intorno al 1176 sotto il duca Casimiro I, la costruzione della grande cattedrale iniziò nel 1175–1180 in stile romanico in granito nel coro e nel transetto, venendo poi proseguita nel Trecento e Quattrocento con le navate gotiche in mattoni. Trasformata in tempio luterano nel 1544 e poi restaurata alla dignità di concattedrale cattolica nel 1945 (elevata a monumento nazionale Pomnik Historii nel 2005), è stata insignita dell’appellativo onorifico di "cattedrale della musica".',
      artAndArchitecture:
        'Basilica di transizione romanico-gotica in granito e laterizio con transetto sporgente, affreschi duecenteschi nel coro, pulpito barocco seicentesco e monumentale organo barocco dorato del 1672 (opera di Michael Beriegel) con tribuna dipinta.',
      visitExperience:
        'Visita di enorme raffinatezza culturale e serenità: particolarmente emozionante se fatta coincidere con un concerto estivo del venerdì del Festival Internazionale d’Organo e Musica da Camera o con le dimostrazioni acustiche diurne.'
    },
    highlights: [
      {
        title: 'Lo Storico Organo Barocco (1672) e la Tribuna Dipinta',
        detail:
          'Con i suoi ricchissimi intagli lignei policromi, angeli musicanti e circa tremila canne storiche (ristrutturate ma fedeli al carattere seicentesco), domina la navata occidentale in una scenografia barocca abbagliante.'
      },
      {
        title: 'Coro Romanico, Affreschi Medievali e Trittico Gotico',
        detail:
          'Nel presbiterio e nel transetto si leggono chiaramente le murature romaniche in granito insieme a rari resti di affreschi vegetali duecenteschi sulle volte e all’altare gotico alato dell’Incoronazione della Vergine.'
      },
      {
        title: 'Tesoro della Cattedrale e Fonte Battesimale Romanico',
        detail:
          'La chiesa conserva antichi paramenti sacri, reliquiari medievali e il monumentale fonte battesimale granitico risalente ai primi decenni della fondazione del vescovado.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Plac Katedralny 8 a Kamień Pomorski, affacciata sulla laguna Zalew Kamieński a ca. 20 km a est di Wolin.',
      publicTransport: 'Collegamento ferroviario regionale da Stettino (via Wysoka Kamieńska) o da Kołobrzeg/Świnoujście (con cambio) fino alla stazione Kamień Pomorski, poi 15 minuti a piedi fino al quartiere cattedrale.',
      openingHoursNote: 'Aperta al pubblico per visite turistiche nella stagione primaverile ed estiva tutti i giorni fuori dalle funzioni liturgiche; in autunno e inverno apertura più ristretta alle fasce attorno alle messe o su prenotazione parrocchiale. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito (gradita offerta per la manutenzione o piccolo biglietto per visite guidate e concerti del venerdì estivo del festival organistico). Verificare sul sito ufficiale.',
      officialSite: 'https://katedra.kamienpomorski.pl',
      accessibility: 'Accesso principale pianeggiante alle navate centrali; qualche basso gradino presso le cappelle del coro.',
      tips: 'Se ci si trova sulla costa pomerana un venerdì pomeriggio tra metà giugno e fine agosto, programmare assolutamente l’arrivo a Kamień Pomorski per le 19:00 per ascoltare un concerto dal vivo sul celebre organo seicentesco.',
      practicalSummary:
        'La Cattedrale di San Giovanni Battista a Kamień Pomorski è visitabile tutto l’anno (con ampie fasce turistiche estive) e ospita d’estate il celebre festival organistico del venerdì sera. Controllare orari delle visite guidate e dei concerti sul sito parrocchiale.'
    },
    curiosities: [
      'A differenza di quasi tutte le grandi chiese della Pomerania Occidentale, la Cattedrale di Kamień uscì pressoché intatta dal 1945 preservando i suoi autentici arredi barocchi seicenteschi e medievali senza ricostruzioni ex novo.'
    ],
    nearbyPlaceIds: ['kolobrzeg-kamien-pomorski-chiostro-e-laguna', 'wolin-museo-vichingo', 'kolobrzeg-cattedrale']
  },
  {
    id: 'kolobrzeg-kamien-pomorski-chiostro-e-laguna',
    cityId: 'kolobrzeg',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Kamień Pomorski: Chiostro e laguna',
    namePl: 'Zalew Kamieński',
    zone: 'Kamień Pomorski e Baia di Kamień',
    type: 'monumento',
    stars: 1,
    categories: ['artistico', 'ambientale'],
    lat: 53.9728,
    lon: 14.7722,
    description: {
      presentation:
        'Unito direttamente al fianco settentrionale della Cattedrale di San Giovanni Battista a Kamień Pomorski, il suggestivo Chiostro Gotico (Wirydarz) rappresenta l’unico chiostro cattedrale medievale integralmente conservato in tutta la Polonia: tre ali porticate ad archi ogivali in mattoni rossi racchiudono uno spazio giardino raccolta e silenzioso dove un tempo passeggiavano e venivano sepolti i canonici del capitolo vescovile. Appena oltre le basse mura dell’antico quartiere ecclesiastico e i giardini alberati della canonica si apre subito la distesa tranquilla della Laguna di Kamień (Zalew Kamieński), una baia lagunare orlata di canneti, piccole barche a vela nella marina moderna e vedute distese verso l’Isola di Chrząszczewska. Il dialogo immediato fra la pietra medievale silenziosa del chiostro e la luce argentea della laguna regala uno degli angoli più poetici della costa.',
      historicalContext:
        'Costruito tra la fine del XIII secolo e il Trecento sul lato nord della cattedrale come giardino claustrale di meditazione e passaggio verso gli edifici del capitolo, il chiostro accolse nei secoli le tombe di canonici e notabili (alcune lapidi storiche e frammenti lapidei sono ancora visibili lungo le pareti porticate). L’adiacente Laguna di Kamień, ramo orientale del sistema deltizio del fiume Dziwna verso il Baltico, fu storica via commerciale di collegamento marino e dal 2012 accoglie un’apprezzata marina turistica lungo la passeggiata verde del lungolago.',
      artAndArchitecture:
        'Chiostro cattedrale gotico in laterizio a volte costolonate su tre bracci attorno al giardino centrale ("wirydarz") con finestre ogivali traforate e adiacente lungolaguna pedonale con porticciolo velico sul Zalew Kamieński.',
      visitExperience:
        'Passaggio naturale dalla solennità della cattedrale dentro il piccolo giardino silenzioso del chiostro, proseguendo subito dopo per venti minuti sulla riva verde della laguna fino alla marina.'
    },
    highlights: [
      {
        title: 'L’Unico Chiostro Cattedrale Medievale Conservato in Polonia (Wirydarz)',
        detail:
          'Le arcate gotiche in mattoni con alte trifore rivolte sul prato verde e le lapidi storiche dei canonici creano una sospensione temporale fuori dal rumore urbano.'
      },
      {
        title: 'La Terrazza sul Zalew Kamieński e la Marina Turistica',
        detail:
          'Appena usciti dal quartiere della cattedrale, il lungofiume erboso e i pontili bianchi offrono scorci distesi sull’acqua calma verso l’isola verde di Chrząszczewska.'
      },
      {
        title: 'Quartiere Storico dei Canonici e Torre dei Piast (Brama Wolińska)',
        detail:
          'Sulle vie attorno al chiostro sopravvivono antichi edifici del capitolo e, verso il centro cittadino ricostruito dopo il 1945, la trecentesca Porta di Wolin in mattoni rossi.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti',
      locationAndAccess: 'Sul fianco nord della Cattedrale (Plac Katedralny) affacciato verso ul. Rybacka e la riva dello Zalew Kamieński a Kamień Pomorski.',
      publicTransport: '15 minuti a piedi dalla stazione ferroviaria di Kamień Pomorski attraversando il centro fino alla piazza della cattedrale.',
      openingHoursNote: 'Il lungolaguna è accessibile tutto l’anno; il chiostro segue di norma gli orari di apertura diurna della Cattedrale (da primavera ad autunno accesso giornaliero continuo, in inverno più ridotto). Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso gratuito alla laguna e generalmente libero o incluso nelle visite alla cattedrale per il chiostro.',
      officialSite: 'https://katedra.kamienpomorski.pl',
      accessibility: 'Sia il lungolaguna asfaltato della marina sia il camminamento coperto attorno al giardino del chiostro sono piani e comodi.',
      tips: 'Se ci si sposta in auto o bici, fare una deviazione di dieci minuti sul ponte verso l’Isola di Chrząszczewska per ammirare dall’acqua opposta la sagoma intera della cattedrale di Kamień e il celebre masso erratico glaciale chiamato "Pietra Reale" ("Kamień Królewski") lambito dalla laguna.',
      practicalSummary:
        'Il Chiostro Gotico è direttamente accessibile accanto alla Cattedrale di Kamień Pomorski e confina con la passeggiata gratuita lungo la Laguna di Kamień.'
    },
    curiosities: [
      'Il masso erratico sommerso davanti all’isola di Chrząszczewska sullo Zalew Kamieński è così grande da aver probabilmente ispirato nel Medioevo il nome stesso della città: "Kamień", cioè "la Pietra".'
    ],
    nearbyPlaceIds: ['kolobrzeg-kamien-pomorski-cattedrale', 'wolin-museo-vichingo', 'kolobrzeg-trzebiatow-centro-medievale']
  },
  {
    id: 'kolobrzeg-darlowo-castello-dei-pomerani',
    cityId: 'kolobrzeg',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Darłowo: Castello dei Pomerani',
    namePl: 'Zamek Książąt Pomorskich w Darłowie',
    zone: 'Darłowo e Trzebiatów',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 54.4193,
    lon: 16.4105,
    description: {
      presentation:
        'Circondato dalle acque tranquille del fiume Wieprza e del suo canale di mulino nel cuore di Darłowo, il Castello dei Duchi di Pomerania (Zamek Książąt Pomorskich w Darłowie) è l’unica fortezza gotica costiera della Polonia costruita su pianta quadrangolare su un’isola fluviale e conservata autenticamente fino ai giorni nostri senza distruzioni postbelliche. Dominato dall’alta torre quadrata di ventiquattro metri con tetto barocco a cuspide, l’edificio racchiude il più romanzesco dei capitoli dinastici del Baltico: qui nacque nel 1382 e trascorse i suoi ultimi dieci anni d’esilio il celebre re Enrico di Pomerania (Erik di Pomerania), sovrano dell’Unione di Kalmar che governò contemporaneamente Danimarca, Norvegia e Svezia prima di ritirarsi sulla costa natia con il leggendario tesoro reale e dedicarsi alla guerra di corsa baltica. Nelle sale gotiche a volte stellate dell’attuale museo si ammirano arredi pomerani d’epoca, argenterie, la camera della principessa Edvige e una preziosa raccolta d’arte sacra medievale salvata dalle chiese vicine.',
      historicalContext:
        'Iniziato nel 1352 per volontà del duca Bogislao V su un’isola strategica tra due bracci del fiume Wieprza al posto di un’antica rocca lignea e completato attorno al 1372, fu ampliato nel Cinquecento dai duchi della linea di Darłowo e ristrutturato in stile barocco nel Seicento prima di essere convertito nell’Ottocento in magazzino e tribunale. Divenuto museo regionale già nel 1930 e risparmiato dalle distruzioni del 1945, conserva una delle collezioni storiche più genuine della costa baltica.',
      artAndArchitecture:
        'Castello gotico quadrangolare di pianura in mattoni rossi difeso da corsi d’acqua, torre portaia alta 24 metri con coronamento barocco settecentesco, ali conventuali-residenziali attorno al cortile e cappella castellana con altare barocco d’argento.',
      visitExperience:
        'Visita affascinante tra le antiche stanze dei cavalieri e delle duchesse, la Sala degli Scudi con gli alberi genealogici nordici di re Erik e l’affaccio dalla torre sulle vie acciottolate di Darłowo.'
    },
    highlights: [
      {
        title: 'La Storia e le Sale di Re Erik di Pomerania',
        detail:
          'Una sezione illustra l’incredibile parabola di Bogislao-Erik (1382–1459), nato a Darłowo, adottato dalla regina Margherita di Danimarca per regnare sull’intera Scandinavia e infine rientrato nella rocca avita dove morì.'
      },
      {
        title: 'Cappella Castellana e Collezioni di Arte Sacra e Artigianato',
        detail:
          'Oltre alle ricche sale nobiliari con stufe rinascimentali e mobili intarsiati, il museo espone raffinate sculture gotiche in legno e il rarissimo paliotto argenteo della Chiesa di Santa Maria.'
      },
      {
        title: 'La Torre del Castello e il Ponte sul Fiume Wieprza',
        detail:
          'Dal belvedere superiore si osserva il profilo completo del centro medievale di Darłowo con le porte urbane superstiti e il vicino porto fluviale di Darłówko a tre chilometri sul Baltico.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Ulica Zamkowa 4 sul lato sud-occidentale del centro storico di Darłowo (ca. 40 km a est di Koszalin e ca. 70 km a est di Kołobrzeg).',
      publicTransport: 'Collegamenti ferroviari regionali da Sławno o Koszalin (in estate frequenti) e autobus regolari da Koszalin e Słupsk fino al centro di Darłowo, a 5 minuti a piedi dal castello.',
      openingHoursNote: 'Aperto tutto l’anno (con chiusura settimanale di norma il lunedì nella bassa stagione ottobre–aprile e apertura quotidiana estesa nei mesi estivi). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso al museo del castello contenuto (audioguida/visite disponibili in più lingue su richiesta). Verificare sul sito ufficiale.',
      officialSite: 'https://zamekdarlowo.pl',
      accessibility: 'Il cortile interno è piano e accessibile; i piani museali superiori delle ali storiche e della torre presentano scale ripide in legno e muratura.',
      tips: 'Completare la visita di Darłowo raggiungendo in 5 minuti a piedi la vicina chiesa gotica di Santa Maria sul Rynek (dove nella cappella funeraria riposa davvero il sarcofago reale di re Erik di Pomerania) e, se si ha tempo, spingersi fino al porticciolo marino di Darłówko con il suo ponte scorrevole e il faro.',
      practicalSummary:
        'Il Castello dei Duchi di Pomerania a Darłowo sorge su un’isola del fiume Wieprza a pochi minuti dal Rynek ed è aperto tutto l’anno con orari stagionali (chiuso il lunedì in bassa stagione). Controllare tariffe e orari sul sito ufficiale del museo.'
    },
    curiosities: [
      'Quando nel 1439 fu deposto dai regni di Danimarca, Svezia e Norvegia, re Erik lasciò il potere portando con sé in esilio a Gotland e poi a Darłowo il leggendario tesoro reale nordico — compresa la celebre statua d’argento di Gesù — la cui reale fine alimenta da secoli cacce al tesoro tra le leggende locali.',
      'Il castello fu uno dei pochissimi manieri costieri della Pomerania a non subire incendi né saccheggi nell’inverno 1945.'
    ],
    nearbyPlaceIds: ['kolobrzeg-trzebiatow-centro-medievale', 'kolobrzeg-cattedrale', 'kolobrzeg-faro-cattedrale']
  },
  {
    id: 'kolobrzeg-trzebiatow-centro-medievale',
    cityId: 'kolobrzeg',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Trzebiatów: Centro medievale',
    namePl: 'Stare Miasto w Trzebiatowie',
    zone: 'Darłowo e Trzebiatów',
    type: 'quartiere',
    stars: 1,
    categories: ['storico'],
    lat: 54.0612,
    lon: 15.2654,
    description: {
      presentation:
        'Adagiata in un’ansa del fiume Rega a circa quindici chilometri dall’estuario sul Mar Baltico e a mezz’ora d’auto tra Kamień Pomorski e Kołobrzeg, Trzebiatów custodisce con sorprendente integrità uno dei centri storici medievali più intatti della Pomerania Occidentale, risparmiato quasi del tutto dai bombardamenti della Seconda guerra mondiale. Racchiuso dall’ovale regolare delle sue antiche vie lastricate e da ampi tratti superstiti delle trecentesche mura difensive in mattoni con l’elegante Torre della Polvere (Baszta Prochowa), l’abitato si raccoglie attorno al grande Rynek con il settecentesco Municipio ad ali colorate e soprattutto attorno alla gigantesca massa gotica della Chiesa della Maternità della Beata Vergine Maria: la sua imponente torre alta novanta metri servì per secoli addirittura come punto di riferimento ottico ("faro terrestre") per i navigatori in rotta lungo la costa baltica.',
      historicalContext:
        'Sorta su un antico castelliere slavo al guado del fiume Rega e rifondata secondo il diritto di Lubecca nel 1277, Trzebiatów conobbe una vivace fioritura commerciale nei secoli XIV–XV grazie al proprio porto esterno di Mrzeżyno e all’adesione alla Lega Anseatica. Qui nel dicembre 1534 la Dieta di Pomerania approvò ufficialmente la Riforma luterana come religione del ducato. Scampata alle distruzioni del 1945, la cittadina conserva gran parte delle facciate borghesi sette-ottocentesche e dei monumenti storici autentici.',
      artAndArchitecture:
        'Impianto urbano medievale ovale del XIII secolo con tratti di mura difensive in mattoni, torre difensiva Baszta Kaszana/Prochowa, monumentale chiesa gotica a sala con torre alta 90 m, palazzo ducale barocco-classico e curiosa tecnica sgraffito di facciata.',
      visitExperience:
        'Passeggiata tranquilla e fuori dalle grandi rotte turistiche di massa alla scoperta del Rynek fiorito, del celebre sgraffito seicentesco dell’Elefante e dell’antica torre polveriera sopra il fiume Rega.'
    },
    highlights: [
      {
        title: 'La Basilica della Maternità di Maria e la Torre Alta 90 Metri',
        detail:
          'Imponente chiesa gotica a sala in mattoni del XIV secolo dominata da una delle torri più alte di tutta la Pomerania, storicamente segnalata sulle carte nautiche marittime baltiche come punto di triangolazione per i marinai.'
      },
      {
        title: 'Lo Sgraffito Seicentesco dell’Elefante su Ulica Wojska Polskiego',
        detail:
          'Sulla parete di una casa storica vicino al centro sopravvive un raro e bizzarro graffito murale del 1639 che raffigura un elefante guidato da un conduttore, testimone dell’esibizione di un animale esotico esibito in fiera in città.'
      },
      {
        title: 'La Torre della Polvere ("Baszta Kaszana") e il Palazzo Ducale sul Rega',
        detail:
          'Lungo i giardini a sud delle mura medievali sorge la slanciata torre difensiva cilindrica di mattoni rossi — legata a una celebre leggenda locale sul "miglio bollente" — accanto all’ex convento premostratense trasformato in elegante palazzo.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore',
      locationAndAccess: 'Centro storico di Trzebiatów lungo il Rynek, ul. Kościelna e ul. Wojska Polskiego (ca. 30 km a sud-ovest di Kołobrzeg).',
      publicTransport: 'Collegamenti ferroviari regionali regolari lungo la linea Szczecin–Kołobrzeg fino alla stazione di Trzebiatów, distante appena dieci minuti a piedi dal Rynek.',
      openingHoursNote: 'Centro storico, mura e Baszta Kaszana esterni sono accessibili 24 ore su 24; la parrocchiale e gli interni del centro culturale nel Palazzo ospitano orari ordinari diurni (di norma lunedì–sabato). Verificare sul sito ufficiale.',
      ticketsNote: 'Passeggiata urbana e chiese gratuite.',
      officialSite: 'https://www.trzebiatow.pl',
      accessibility: 'Il Rynek e le strade lastricate attorno alla chiesa sono quasi interamente pianeggianti.',
      tips: 'Non perdersi assolutamente l’angolo di ul. Wojska Polskiego per ammirare l’autentico graffito rinascimentale-barocco dell’elefante Hansken sulla facciata (uno dei rari graffiti murali di quel genere nel nord della Polonia) e assaggiare una "kasha" o specialità locale legata alla celebre leggenda della città.',
      practicalSummary:
        'Il Centro Medievale di Trzebiatów si trova a dieci minuti a piedi dalla stazione ferroviaria lungo la tratta per Kołobrzeg ed è visitabile gratuitamente tutto l’anno.'
    },
    curiosities: [
      'Secondo la leggenda più famosa della cittadina — celebrata ogni anno durante la Festa della Kasha — nel Quattrocento una sentinella fece cadere accidentalmente dalla Torre della Polvere una ciotola di pappa bollente ("kasza") proprio sopra gli assedianti di Gryfice intenti a scalare di notte le mura: scottati e credutisi scoperti, fuggirono salvando Trzebiatów.'
    ],
    nearbyPlaceIds: ['kolobrzeg-kamien-pomorski-cattedrale', 'kolobrzeg-cattedrale', 'kolobrzeg-darlowo-castello-dei-pomerani']
  }
];
