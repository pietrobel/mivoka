import { Place } from '../../types/guide';

export const PLACES_V04: Place[] = [
  // ============================================================================
  // PODKARPACKIE (PRECARPAZIA) — 20 LUOGHI (idx 192..211)
  // ============================================================================
  {
    id: 'rzeszo-rzeszow-castello-lubomirski',
    cityId: 'rzeszow',
    voivodeshipId: 'precarpazia',
    nameIt: 'Rzeszów: Castello Lubomirski',
    namePl: 'Zamek Lubomirskich',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.0329,
    lon: 22.0001,
    description: {
      presentation:
        'Adagiato all’estremità meridionale del centro storico di Rzeszów tra viali alberati e il corso del fiume Wisłok, il Castello Lubomirski (Zamek Lubomirskich w Rzeszowie) presenta l’inconfondibile profilo di una poderosa fortezza bastionata stellare ("palazzo in fortezza") che custodisce al centro l’imponente palazzo quadrilatero neobarocco e la suggestiva Palazzina Estiva (Letni Pałacyk) al margine dei fossati. Sebbene i terrapieni bastionati in pietra e mattoni risalgano all’ingegneria militare seicentesca del grande architetto olandese Tylman van Gameren, l’attuale edificio interno è frutto di una ricostruzione totale avviata all’inizio del Novecento per ospitare il Tribunale Distrettuale della città. Proprio la funzione giudiziaria limita oggi l’accesso libero alle sale interne del palazzo, ma i bastioni perimetrali, il ponte monumentale sul fossato, la torre d’ingresso ottagonale e l’elegante palazzina rococò esterna di Aleja Pod Kasztanami restano fra i luoghi più fotografati ed evocativi del capoluogo della Precarpazia.',
      historicalContext:
        'Il primo castello fortificato sorse alla fine del Cinquecento su iniziativa di Mikołaj Spytek Ligęza e fu trasformato dopo il 1637 dalla potente famiglia dei principi Lubomirski in una moderna fortezza bastionata di stampo olandese progettata intorno al 1695 da Tylman van Gameren e Carlo Henryk Wiedemann. Acquisito dal fisco austriaco nel 1820, il complesso fu adibito a sede giudiziaria e penitenziario fino alla totale demolizione e ricostruzione del palazzo interno tra il 1902 e il 1906 su disegno di Franz Skowron. Negli anni bui dell’occupazione tedesca (1939–1944) e dello stalinismo fino al 1981 l’ala carceraria retrostante vide l’esecuzione di numerosi combattenti della resistenza antinazista e anticomunista.',
      artAndArchitecture:
        'Fortezza bastionata poligonale del XVII secolo su impianto olandese in mattoni e terrapieni, contenente un palazzo quadrilatero storicista di inizio Novecento e un adiacente padiglione rococò.',
      visitExperience:
        'Passeggiata esterna scenografica lungo i bastioni, i fossati fioriti e il viale storico dei castagni fino al vicino Letni Pałacyk.'
    },
    highlights: [
      {
        title: 'Bastioni fortificati e torre d’ingresso sul fossato',
        detail:
          'I grandi terrapieni angolari a punta di freccia rivestiti in laterizio rosso conservano la sagoma militare progettata da Tylman van Gameren, offrendo scorci suggestivi dalla passeggiata alberata lungo il lato esterno del fosso.'
      },
      {
        title: 'Palazzina Estiva dei Lubomirski (Letni Pałacyk)',
        detail:
          'Proprio di fronte al castello lungo Aleja Pod Kasztanami sorge il raffinato padiglione barocco-rococò progettato nel Settecento da Karol Henryk Wiedemann come dimora di svago estiva della corte principesca.'
      },
      {
        title: 'Memoriale delle vittime del carcere del Castello',
        detail:
          'All’esterno presso i bastioni sorgono monumenti e lapidi dedicati ai prigionieri politici dell’Armia Krajowa e della resistenza postbellica uccisi nelle celle del castello tra il 1939 e i primi anni Cinquanta.'
      }
    ],
    practical: {
      recommendedTime: '40–50 minuti per il giro esterno dei bastioni e la zona di Aleja Pod Kasztanami',
      locationAndAccess: 'In Plac Śreniawitów 3 a sud del centro di Rzeszów, a 10 minuti a piedi dal Rynek percorrendo ul. 3 Maja e Aleja Lubomirskich.',
      publicTransport: 'Fermata autobus urbani Szopena / Plac Śreniawitów oppure 20 minuti a piedi dalla stazione ferroviaria Rzeszów Główny.',
      openingHoursNote: 'I bastioni esterni, i giardini del fossato e il viale dei castagni sono accessibili sempre; l’edificio interno ospita uffici del Tribunale Distrettuale visitabili solo occasionalmente su iniziative culturali o guidate. Verificare sul sito ufficiale.',
      ticketsNote: 'L’area esterna attorno ai bastioni e ai giardini è gratuita.',
      officialSite: 'https://erzeszow.pl',
      accessibility: 'Viali asfaltati e lastricati intorno al perimetro del fossato privi di barriere significative.',
      tips: 'Proseguire subito lungo la pittoresca Aleja Pod Kasztanami costellata da ville liberty e neoclassiche fino al Parco Culturale dei Lubomirski.',
      practicalSummary:
        'Il Castello Lubomirski di Rzeszów ospita oggi il Tribunale Distrettuale: pertanto l’esterno con i bastioni seicenteschi, il ponte d’accesso e l’adiacente viale storico sono visitabili liberamente e gratuitamente a qualsiasi ora, mentre l’ingresso al cortile interno segue le norme di sicurezza giudiziarie. Orari di eventuali aperture straordinarie sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'A differenza dei palazzi-museo vicini come Łańcut, il Castello di Rzeszów servì continuativamente come tribunale e prigione per quasi centosessant’anni tra il 1820 e il 1981.',
      'Proprio accanto al fossato sfila la fontana multimediale di Rzeszów, molto animata nelle sere estive da spettacoli di musica e luci.'
    ]
  },
  {
    id: 'rzeszo-rzeszow-museo-della-citta',
    cityId: 'rzeszow',
    voivodeshipId: 'precarpazia',
    nameIt: 'Rzeszów: Museo della Città',
    namePl: 'Muzeum Miasta Rzeszowa',
    zone: 'Territorio regionale',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 50.037,
    lon: 22.0046,
    description: {
      presentation:
        'Integrato nel circuito storico-museale civico e regionale del centro di Rzeszów (attorno al Museo Storico della Città e alle sedi espositive di ul. 3 Maja e ul. Bożnicza), il polo dedicato alla storia urbana racconta con ricchezza documentaria l’evoluzione di questa antica cittadina mercantile sulla riva del Wisłok da modesto centro artigianale medievale a dinamica metropoli aeronautica e universitaria della Polonia sud-orientale. Le esposizioni illustrano il ruolo chiave della famiglia Ligęza e dei principi Lubomirski nel XVII secolo, l’epoca delle fiere di panni e cavalli sul Rynek, lo sviluppo ottocentesco nella Galizia asburgica con la presenza di un’importante comunità ebraica e il grande slancio industriale degli anni Trenta legato al Distretto Industriale Centrale (COP) con la nascita degli stabilimenti aeronautici PZL. Una sezione di forte impatto conserva cimeli fotografici, divise, stampe clandestine della resistenza e memorie cittadine del Novecento.',
      historicalContext:
        'La tradizione museale rzeszoviana ebbe inizio nel 1935 grazie agli studiosi e collezionisti della Società degli Amici delle Scienze e delle Arti, radicandosi nel dopoguerra nell’ex convento dei Padri Scolopi del Seicento in via 3 Maja e aprendo successivamente specifiche sezioni dedicate alla storia urbana, alla fotografia d’epoca e al percorso sotterraneo cittadino. La sezione civica storica raccoglie archivi fotografici di grande pregio firmati da maestri fotografi locali come Edward Janusz, offrendo una finestra eccezionale sulla vita quotidiana galiziana a cavallo tra Otto e Novecento.',
      artAndArchitecture:
        'Palazzi storici sei-ottocenteschi del centro urbano adattati a sale espositive cronologiche e archivio fotografico cittadino.',
      visitExperience:
        'Visita ordinata e istruttiva ideale per contestualizzare i monumenti visti lungo via 3 Maja e attorno al Rynek.'
    },
    highlights: [
      {
        title: 'Archivio fotografico storico di Edward Janusz',
        detail:
          'Una pregevole selezione di lastre su vetro e ritratti di studio di fine Ottocento e inizio Novecento ritrae la società elegante, militare e artigiana della Rzeszów austro-ungarica prima dei sconvolgimenti bellici.'
      },
      {
        title: 'Sezione del Distretto Industriale Centrale (COP)',
        detail:
          'Documenti tecnici, manifesti e modelli illustrano la nascita negli anni Trenta dell’industria aeronautica e metalmeccanica che trasformò Rzeszów nella futura "Valle dell’Aviazione" polacca.'
      },
      {
        title: 'Memoria della Rzeszów multiculturale e della resistenza',
        detail:
          'Reperti e testimonianze ricordano la comunità ebraica rzeszoviana prima del 1939 e l’attività delle formazioni clandestine locali durante l’occupazione nazista.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Nel centro storico di Rzeszów tra ul. 3 Maja 19 (sede del Museo Regionale) e la zona del Rynek / ul. Bożnicza.',
      publicTransport: 'A 10 minuti a piedi dalla stazione ferroviaria Rzeszów Główny lungo via Piłsudskiego e via Grunwaldzka.',
      openingHoursNote: 'Aperto generalmente da martedì a domenica (chiuso il lunedì e nei principali giorni festivi). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto singolo o combinato con le diverse sedi museali cittadine; giorno settimanale gratuito stabilito da calendario regionale. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.rzeszow.pl',
      accessibility: 'Le sedi storiche centrali dispongono di ingresso facilitato al piano terra ma alcune sale ai piani superiori richiedono l’uso delle scale.',
      tips: 'Chiedere alla cassa informazioni sulle mostre temporanee nella vicina Galleria di Fotografia della Città di Rzeszów in via 3 Maja.',
      practicalSummary:
        'Le collezioni storiche cittadine a Rzeszów osservano gli orari ordinari dei musei polacchi da martedì a domenica con chiusura settimanale il lunedì. L’offerta culturale può distribuirsi tra sede centrale di via 3 Maja, centro civico del Rynek e archivi fotografici. Orari delle diverse sedi e prezzi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Proprio l’ex convento dei Padri Scolopi in via 3 Maja custodisce un pregevole chiostro seicentesco legato al più antico liceo cittadino fondato nel 1658.',
      'Grazie al progetto COP avviato dal ministro Eugeniusz Kwiatkowski nel 1937, Rzeszów è oggi sede del principale distretto aerospaziale dell’Europa centro-orientale.'
    ]
  },
  {
    id: 'rzeszo-rzeszow-piazza-del-mercato',
    cityId: 'rzeszow',
    voivodeshipId: 'precarpazia',
    nameIt: 'Rzeszów: piazza del mercato',
    namePl: 'Rynek',
    zone: 'Territorio regionale',
    type: 'piazza',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 50.0372,
    lon: 22.0042,
    description: {
      presentation:
        'Cuore vitale e luminoso del centro pedonale di Rzeszów, la piazza del mercato (Rynek Główny) unisce una geometria medievale ancora ben leggibile all’eleganza eclettica e neorinascimentale del suo scenografico Municipio. Situato presso il margine occidentale dello spiazzo lastricato invece che esattamente al centro geometrico, il Ratusz colpisce con la facciata riccamente articolata, i frontoni a volute e la slanciata torre dell’orologio risalente alla fine dell’Ottocento, frutto del radicale rifacimento storicista guidato da Maciej Moraczewski. Tutto attorno al perimetro rettangolare della piazza si susseguono eleganti palazzine mercantili ricostruite tra Sette e Novecento con toni ocra, salmone, celeste e bianco, i cui piani terra ospitano ristoranti regionali, birrerie artigianali e caffè all’aperto estivi. Al centro del lastricato sorge lo storico pozzo civico sormontato da una copertura in ferro battuto accanto al monumento ottocentesco a Tadeusz Kościuszko e al modernissimo ingresso delle Rzeszowskie Piwnice sotterranee.',
      historicalContext:
        'Istituita nel 1354 con privilegio di re Casimiro III il Grande concesso al cavaliere Jan Pakosławic, Rzeszów strutturò il proprio Rynek come mercato franco sulla rotta commerciale tra Cracovia, Sandomierz e Leopoli. Per secoli le case lignee con portici furono più volte devastate da incendi (in particolare nel 1621 e nel 1842), venendo sostituite gradualmente da solide dimore in muratura su cantine profonde tre piani. Nel 1898 il Municipio cinquecentesco ottenne l’attuale fisionomia eclettica con decorazioni neorinascimentali e neogotiche; risparmiato dai bombardamenti del 1944, il Rynek è stato poi interamente pedonalizzato e restaurato negli ultimi decenni.',
      artAndArchitecture:
        'Piazza rettangolare di origine trecentesca fiancheggiata da case borghesi ottocentesche e dominata dal Municipio eclettico di fine Ottocento con torre orologiaia e tetto mansardato.',
      visitExperience:
        'Salotto cittadino pianeggiante e vivace a ogni ora del giorno, perfetto per iniziare la scoperta di Rzeszów tra architettura storicista, caffè e ingresso ai sotterranei.'
    },
    highlights: [
      {
        title: 'Municipio Neorinascimentale (Ratusz)',
        detail:
          'Eretto sui resti del palazzo civico cinquecentesco e ridisegnato nel 1898, sfoggia ricchi timpani neorinascimentali, finestre ogivali e un carillon che suona il motivo popolare cittadino a orari stabiliti.'
      },
      {
        title: 'Pozzo Storico e Statua di Tadeusz Kościuszko',
        detail:
          'Al centro della piazza si conservano l’antico pozzo pubblico ottocentesco riportato alla luce nei restauri e la celebre statua dell’eroe nazionale Tadeusz Kościuszko, luogo tradizionale di ritrovo per cittadini e studenti.'
      },
      {
        title: 'Via 3 Maja e Chiesa di San Stanislao e Adalberto',
        detail:
          'Dall’angolo sud-occidentale del Rynek si imbocca direttamente la storica via pedonale 3 Maja — l’antica "Panska" — con eleganti palazzi liberty, il teatro e la maestosa chiesa parrocchiale gotico-barocca di Rzeszów.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti per la piazza e i vicoli circostanti',
      locationAndAccess: 'Centro pedonale di Rzeszów, raggiungibile percorrendo ul. Słowackiego o ul. Kościuszki.',
      publicTransport: 'A 10–12 minuti a piedi dalla stazione ferroviaria Rzeszów Główny; numerose linee di autobus urbani fermano su Plac Wolności o ul. Lisa-Kuli.',
      openingHoursNote: 'Spazio pubblico aperto sempre 24 ore su 24 tutto l’anno.',
      ticketsNote: 'Accesso gratuito alla piazza.',
      officialSite: 'https://erzeszow.pl',
      accessibility: 'Piazza lastricata interamente piana e priva di barriere architettoniche.',
      tips: 'Provare nei locali attorno al Rynek le tradizionali "proziaki", focaccine calde tipiche della Precarpazia cotte su piastra con bicarbonato e servite con burro alle erbe.',
      practicalSummary:
        'Il Rynek di Rzeszów è completamente pedonale, accessibile gratuitamente tutto l’anno e punto di convergenza di ristoranti, uffici turistici e percorsi culturali del centro storico. Eventuali eventi stagionali, mercatini o concerti sulla piazza sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Proprio dal centro del Rynek di Rzeszów, il 24 marzo 1794 giunse in città uno dei primi richiami all’Insurrezione di Kościuszko celebrato poi dallo storico monumento ottocentesco.',
      'La piazza cela letteralmente sotto il proprio selciato un secondo "piano inferiore" quasi altrettanto esteso composto dalle celebri cantine mercantili medievali e moderne.'
    ]
  },
  {
    id: 'rzeszow-sotterranei',
    cityId: 'rzeszow',
    voivodeshipId: 'precarpazia',
    nameIt: 'Rzeszów: Rzeszowskie Piwnice (sotterranei)',
    namePl: 'Rzeszów: Rzeszowskie Piwnice (sotterranei)',
    zone: 'Territorio regionale',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 50.0372,
    lon: 22.004,
    description: {
      presentation:
        'Sotto le case borghesi e la lastricatura del Rynek di Rzeszów si estende un dedalo affascinante di quarantacinque cantine storiche e corridoi ipogei risalenti tra il XIV e il XVIII secolo, uniti oggi nel moderno percorso interattivo delle Rzeszowskie Piwnice (Sotterranei di Rzeszów). Lungo un tracciato lungo quasi quattrocento metri che scende fino a dieci metri di profondità sotto la piazza, le antiche volte in mattoni e arenaria costruite dai mercanti per conservare vini, panni, cereali e spezie — nonché per rifugiarsi durante le frequenti incursioni tatare e le guerre — sono state trasformate nel 2021 in un museo multimediale immersivo all’avanguardia. Il percorso narra la storia di sette secoli della città attraverso due formule esperienziali: l’itinerario interattivo con installazioni audiovisive, ologrammi, giochi di luce ed enigmi storici, oppure la visita guidata classica incentrata sull’architettura delle cantine e sui ritrovamenti archeologici originali.',
      historicalContext:
        'Scavate a più livelli nello strato di loess compatto sotto il centro cittadino tra il tardo Medioevo e la prima età moderna, le cantine mercantili di Rzeszów persero la funzione commerciale nell’Ottocento e finirono spesso murate o invase dalle acque. A partire dal 1978 un’équipe di ricercatori e ingegneri minerari dell’AGH di Cracovia avviò un complesso cantiere di recupero e collegamento statico che permise di aprire la prima tratta turistica nel 2001. Nel 2019–2021 un nuovo progetto cofinanziato dall’Unione Europea ha completamente rinnovato gli ingressi con un moderno padiglione sul Rynek e contenuti digitali premiati a livello nazionale.',
      artAndArchitecture:
        'Rete di cantine mercantili su tre piani ipogei voltati in laterizio e pietra calcarea (XIV–XVIII sec.), restaurata e collegata da strutture tecnologiche multimediali.',
      visitExperience:
        'Discesa guidata della durata di circa 60 minuti con effetti scenici, proiezioni e passaggi autentici tra le fondamenta delle case del Rynek.'
    },
    highlights: [
      {
        title: 'Padiglione moderno d’ingresso sul Rynek e scavi',
        detail:
          'La discesa inizia proprio dal centro della piazza attraverso un elegante accesso contemporaneo vetrato che conduce subito alle cantine quattrocentesche e ai profili stratigrafici della Rzeszów medievale.'
      },
      {
        title: 'Itinerario multimediale "Obrazy Historii" ed enigmi',
        detail:
          'Durante la visita, sensori luminosi, proiezioni sulle volte di mattoni e installazioni sonore rievocano i mercati della seta, gli assedi tatari e la fondazione civica concessa da Casimiro III il Grande.'
      },
      {
        title: 'Cantine profonde a dieci metri e "Fossato sotterraneo"',
        detail:
          'Nelle sale più profonde e fresche si osservano le murature originali dei pozzi, resti di ceramiche storiche rinvenute sul posto e gli ambienti che un tempo collegavano in segreto diverse case del mercato.'
      }
    ],
    practical: {
      recommendedTime: '1 ora per il turno guidato completo',
      locationAndAccess: 'Ingresso al centro del Rynek di Rzeszów (Rynek 26, di fronte al Municipio).',
      publicTransport: 'A 10–12 minuti a piedi dalla stazione ferroviaria Rzeszów Główny.',
      openingHoursNote: 'Aperto da martedì a domenica (chiuso il lunedì); gli ingressi avvengono a turni prenotati per gruppi di capienza limitata. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto differenziato tra il percorso multimediale classico ("Obrazy Historii") e il gioco interattivo a squadre; si raccomanda prenotazione online. Verificare sul sito ufficiale.',
      officialSite: 'https://rzeszowskiepiwnice.pl',
      accessibility: 'Il percorso include numerose scale tra i diversi piani sotterranei e corridoi stretti non adatti a sedie a rotelle; presente un punto introduttivo al livello base su richiesta.',
      tips: 'Portare una giacca leggera anche in estate poiché nei livelli più profondi sotto il Rynek la temperatura rimane intorno ai 12–14 °C, e verificare la disponibilità di audioguide o tour in inglese/italiano.',
      practicalSummary:
        'Le Rzeszowskie Piwnice ammettono visitatori soltanto in turni guidati a orari prestabiliti e chiudono settimanalmente il lunedì. A causa del numero limitato di posti per ogni ingresso conviene acquistare il biglietto in anticipo online sul portale ufficiale. Orari delle partenze, lingue disponibili e costi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Prima del rinnovamento moderno, durante i lavori di collegamento tra due cantine gli archeologi ritrovarono antiche condotte idriche lignee medievali sorprendentemente intatte nell’argilla umida.',
      'Il nuovo ingresso sul Rynek funge anche da spazio culturale cittadino per piccoli concerti acustici e laboratori per bambini.'
    ]
  },
  {
    id: 'lancut-castello',
    cityId: 'lancut',
    voivodeshipId: 'precarpazia',
    nameIt: 'Łańcut: Castello e museo delle carrozze',
    namePl: 'Zamek i Muzeum',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.0686,
    lon: 22.2336,
    description: {
      presentation:
        'A soli venti chilometri a est di Rzeszów, il Castello dei Lubomirski e dei Potocki a Łańcut (Muzeum-Zamek w Łańcucie) è universalmente riconosciuto come una delle residenze aristocratiche più sfarzose, integre ed eleganti di tutta la Polonia e dell’Europa centrale. Racchiuso entro antichi bastioni stellari trasformati nell’Ottocento in un grandioso parco paesaggistico all’inglese, il monumentale palazzo a quattro ali con torri angolari conserva quasi intatti i propri arredi originali di corte tra il XVIII e i primi del XX secolo, risparmiati miracolosamente dalle distruzioni della Seconda guerra mondiale. Varcata la soglia, si attraversano saloni di rappresentanza di abbagliante raffinatezza: la celebre Sala da Ballo classicista, la Galleria delle Sculture, l’appartamento cinese, il raffinato teatrino privato di corte voluto da Izabela Lubomirska e la fastosa Biblioteca con oltre ventimila volumi antichi. Altrettanto straordinaria e unica in Europa è la Scuderia (Stajnia) neobarocca ospitata negli annessi del parco, custode del celebre Museo delle Carrozze con oltre cinquanta carrozze storiche autentiche dell’aristocrazia Potocki.',
      historicalContext:
        'Costruito originariamente come fortezza bastionata in "palazzo in fortezza" tra il 1629 e il 1641 per il magnate Stanisław Lubomirski dall’architetto italiano Matteo Trapola e dallo stuccatore Giovanni Battista Falconi, il castello resistette con successo agli svedesi nel 1656 e fu trasformato tra il Sette e l’Ottocento in raffinata reggia rococò-classicista dalla principessa Izabela Lubomirska (che impiegò Christian Piotr Aigner e Vincenzo Brenna). Nel 1816 passò per eredità alla potente dinastia dei conti Potocki, che tra il 1889 e il 1911 dotò il palazzo dei più moderni impianti idraulici ed elettrici dell’epoca. Nel luglio 1944 l’ultimo proprietario, Alfred Antoni Potocki, riuscì a evacuare parte dei tesori mobili su un treno autorizzato verso l’Austria, mentre il palazzo passò indenne al Museo statale aperto già nell’autunno 1944.',
      artAndArchitecture:
        'Palazzo nobiliare quadrilatero barocco-neoclassico dentro bastioni stellari seicenteschi con interni rococò-impero di Aigner, stucchi di Falconi, scuderie e rimessa carrozze neobarocche.',
      visitExperience:
        'Visita guidata o autonoma di almeno mezza giornata suddivisa tra gli Appartamenti del Castello, le Scuderie/Museo delle Carrozze, l’Orangerie e gli antichi Bagni Romani.'
    },
    highlights: [
      {
        title: 'Appartamenti Storici, Sala da Ballo e Teatrino di Corte',
        detail:
          'Al piano nobile sfilano decine di ambienti conservati al massimo splendore: la Sala da Ballo bianco e oro di Christian Piotr Aigner, il Salone Rosso, l’Appartamento Turco e il piccolo teatro privato del 1784 con i meccanismi di scena settecenteschi originali.'
      },
      {
        title: 'Museo delle Carrozze e Scuderie dei Potocki',
        detail:
          'Nelle grandiose scuderie neobarocche di fine Ottocento è esposta una delle collezioni equestri e carrozzistiche più importanti al mondo, comprendente oltre cinquanta landau, vis-à-vis, slitte da parata, berline da viaggio viennesi e parigine e trofei di caccia.'
      },
      {
        title: 'Biblioteca Monumentale e Salone delle Sculture',
        detail:
          'La Galleria delle Sculture affrescata con motivi pompeiani e l’immensa Biblioteca di legno di mogano di Roman Potocki restituiscono l’atmosfera colta e cosmopolita delle grandi residenze magnatizie della Galizia.'
      }
    ],
    practical: {
      recommendedTime: '3–4 ore per Castello, Museo delle Carrozze, Scuderie e Storici Bagni/Orangerie',
      locationAndAccess: 'In ul. Zamkowa 1 nel centro di Łańcut, a 20 km a est di Rzeszów lungo la strada statale 94 o l’autostrada A4.',
      publicTransport: 'Treni regionali frequentissimi da Rzeszów Główny fino alla stazione di Łańcut (circa 15 minuti di viaggio, poi 15 minuti a piedi attraverso la città fino al parco del castello).',
      openingHoursNote: 'Aperto quasi tutto l’anno (con giorno di chiusura settimanale variabile tra lunedì e martedì secondo la stagione e orari più brevi nei mesi invernali; possibili pause di manutenzione annuale tra dicembre e gennaio). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti singoli per ciascun settore oppure pass combinati (Castello + Carrozze + Orangerie + Arte Sacra); l’ingresso al Castello è regolato da fasce orarie con capienza contingentata. Verificare sul sito ufficiale.',
      officialSite: 'https://www.zamek-lancut.pl',
      accessibility: 'Il pianterreno, il Museo delle Carrozze e gli spazi del parco sono ben accessibili; per visitare gli Appartamenti del primo piano al Castello è presente un servizio d’assistenza e ascensore interno su preavviso.',
      tips: 'Prenotare i biglietti orari con anticipo online nei mesi primaverili ed estivi e indossare scarpe comode per attraversare le lunghe ali storiche del palazzo con le soprascarpe protettive.',
      practicalSummary:
        'Il Castello di Łańcut controlla attentamente gli accessi alle sale storiche attraverso turni orari con capienza limitata e differenzia il calendario tra alta stagione estiva e stagione invernale (quando chiude spesso per lavori conservativi a fine anno o osserva chiusura settimanale del lunedì). Biglietti combinati, audioguide e orari esatti delle singole sezioni sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'A differenza di quasi tutte le altre grandi dimore polacche razziate durante la guerra, la salvezza fisica del castello nel 1944 si dovette anche allo stemma dei Potocki esposto sul portale e al rispetto formale mantenuto durante la ritirata tedesca prima dell’arrivo sovietico.',
      'Ogni maggio i saloni da ballo del Castello ospitano il celebre Festival Musicale di Łańcut con orchestre sinfoniche internazionali.'
    ]
  },
  {
    id: 'lancut-lancut-sinagoga',
    cityId: 'lancut',
    voivodeshipId: 'precarpazia',
    nameIt: 'Łańcut: Sinagoga',
    namePl: 'Synagoga',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico'],
    lat: 50.068,
    lon: 22.2292,
    description: {
      presentation:
        'A pochissimi passi dall’ingresso del parco del Castello, in un raccolto slargo al n. 16 di Plac Sobieskiego, la Sinagoga barocca di Łańcut è una delle rarissime sinagoghe settecentesche della Polonia sud-orientale sopravvissute quasi intatte alla Shoah grazie alla sua collocazione contigua alla tenuta aristocratica dei Potocki. Dietro l’esterno sobrio in muratura intonacata con alto tetto mansardato si schiude un’aula di preghiera quadrata di straordinaria suggestione artistica, dominata al centro dai quattro massicci pilastri della Bima che sorreggono nove eleganti volte a vela. Tutte le pareti, i pennacchi e le volte della sala sono interamente ricoperti da ricchissime decorazioni policrome a tempera risalenti al Settecento e al primo Novecento: motivi floreali, animali simbolici dell’iconografia biblica — leoni, cervi, aquile, il Leviatano e i segni zodiacali — iscrizioni ebraiche calligrafiche e cartigli dedicati alle dodici tribù di Israele, oltre al prezioso Aron ha-Kodesh in stucco dipinto sulla parete orientale.',
      historicalContext:
        'Costruita tra il 1733 e il 1761 sul sito di una precedente sinagoga lignea grazie al sostegno dei principi Lubomirski (che tolleravano e proteggevano l’attiva comunità ebraica artigianale di Łańcut), la sinagoga seguì la classica tipologia polacco-rutena a "bima-supporto". Nell’autunno 1939 i soldati tedeschi appiccarono il fuoco all’edificio, ma il conte Alfred Potocki intervenne personalmente presso il comando militare ottenendo di far spegnere l’incendio per evitare che le fiamme si propagassero alle vicine scuderie e al castello. Utilizzata poi come deposito di grano e restaurata accuratamente negli anni Ottanta e Duemila dal Museo-Castello di Łańcut, funge oggi da museo di cultura ebraica galiziana.',
      artAndArchitecture:
        'Sinagoga tardobarocca in muratura con aula centrale quadripartita da bima a quattro colonne e ricchissimo apparato decorativo policromo a tempera sulle volte e sull’Aron ha-Kodesh.',
      visitExperience:
        'Tappa breve ma emotivamente e artisticamente imperdibile subito fuori dal parco del Castello, aperta per visite guidate e percorsi museali.'
    },
    highlights: [
      {
        title: 'Bima monumentale a quattro pilastri e volte affrescate',
        detail:
          'Al centro dell’aula maschile quattro potenti pilastri con capitelli stuccati incorniciano la pedana della lettura e dividono il soffitto in nove campate voltate, decorate da volute barocche, rosette e medaglioni zodiacali.'
      },
      {
        title: 'Aron ha-Kodesh e simbolismo biblico policromo',
        detail:
          'Sulla parete est l’armadio sacro in stucco policromo mostra le Tavole della Legge sorrette da leoni araldici e strumenti musicali del Tempio di Gerusalemme, circondati da splendidi cicli dedicati alle città sante.'
      },
      {
        title: 'Matroneo e museo della comunità chassidica di Łańcut',
        detail:
          'Nell’atrio e lungo la galleria delle donne al piano superiore sono esposti oggetti rituali sopravvissuti, rotoli della Torah, fotografie prebelliche e documenti sulla tradizione chassidica guidata dallo Tzadik Naftali Zvi Horowitz.'
      }
    ],
    practical: {
      recommendedTime: '30–45 minuti in abbinamento alla visita del Castello',
      locationAndAccess: 'In Plac Sobieskiego 16 a Łańcut, a soli 250 metri a ovest dell’ingresso principale del Castello.',
      publicTransport: 'A 15 minuti a piedi dalla stazione ferroviaria di Łańcut.',
      openingHoursNote: 'Aperta stagionalmente principalmente da maggio a settembre oppure tutto l’anno su prenotazione / orari ridotti gestiti dal Museo del Castello o dalla Fondazione Chassidica. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto autonomo modesto oppure inclusa nei pacchetti tematici del Muzeum-Zamek w Łańcucie. Verificare sul sito ufficiale.',
      officialSite: 'https://www.zamek-lancut.pl',
      accessibility: 'L’aula principale di preghiera al pianterreno è accessibile tramite l’ingresso ovest; il matroneo superiore presenta scale ripide.',
      tips: 'Chiedere alla biglietteria centrale del Castello di Łańcut l’esatta apertura quotidiana della Sinagoga prima di incamminarsi, poiché in bassa stagione l’apertura può essere legata a fasce orarie o accompagnamento del custode.',
      practicalSummary:
        'La Sinagoga storica di Łańcut dipende amministrativamente dall’area museale locale e osserva spesso aperture stagionali più ampie nei mesi estivi (da primavera a inizio autunno), mentre in inverno può aprire solo su prenotazione o in orari ridotti. Orari aggiornati, modalità di accesso e biglietto sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il fatto che la Sinagoga sorgesse a meno di duecento metri dai cancelli del parco salvò letteralmente i suoi affreschi dal rogo nel 1939 grazie al tempestivo intervento dei proprietari del Castello.',
      'Łańcut è ancora oggi meta di pellegrinaggi internazionali di ebrei chassidici provenienti da Israele e dagli Stati Uniti verso la tomba ricostruita dello Tzadik Elimelech / Horowitz nel cimitero ebraico cittadino.'
    ]
  },
  {
    id: 'lancut-lancut-parco-del-castello',
    cityId: 'lancut',
    voivodeshipId: 'precarpazia',
    nameIt: 'Łańcut: parco del castello',
    namePl: 'Park Zamkowy',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.0685,
    lon: 22.2355,
    description: {
      presentation:
        'Abbracciando per oltre trentasei ettari il Castello dei Lubomirski e dei Potocki, il Parco del Castello di Łańcut (Park Zamkowy) è uno dei più belli e curati giardini storici di stile paesaggistico inglese dell’intera Polonia. Suddiviso naturalmente dall’antico fossato stellare in un "Parco Interno" che avvolge la reggia tra platani secolari, faggi purpurei, ginkgo biloba e un elegante Giardino all’Italiana geometrico sotto la facciata meridionale, e un più ampio "Parco Esterno" attraversato da viali ombreggiati, prati aperti e laghetti pittoreschi, il complesso verde fonde natura monumentale e architetture di delizia aristocratiche. Passeggiando lungo i sentieri si incontrano l’Orangerie neobarocca (Storczykarnia) costruita per coltivare piante esotiche e oggi celebre per la sua serra di orchidee rare, il grazioso Castellettino Romantico (Zameczek Romantyczny), l’ottocentesco Maneggio coperto, il Campo da Tennis storico e i ponticelli sulle acque specchianti delle antiche fosse fortificate.',
      historicalContext:
        'Fino alla seconda metà del Settecento intorno alla fortezza bastionata dei Lubomirski si estendevano rigidi parterres formali barocchi all’italiana e alla francese, affiancati da serre e frutteti. Tra il 1790 e il 1810 la principessa Izabela Lubomirska trasformò radicalmente la tenuta demolendo parte delle mura esterne e incaricando giardinieri paesaggisti di creare un grande parco romantico all’inglese lungo i vecchi fossati difensivi. Alla fine dell’Ottocento il conte Roman Potocki e la moglie Elżbieta Radziwiłł chiamarono celebri architetti paesaggisti per ampliare i giardini floreali ("Giardino delle Rose", "Giardino Inglese") e costruire la magnifica Storczykarnia e le nuove scuderie.',
      artAndArchitecture:
        'Parco paesaggistico all’inglese di 36 ettari su tracciato di fortificazioni stellari del XVII secolo, con giardini geometrici di parterre, padiglioni neogotici romantici e serra di orchidee.',
      visitExperience:
        'Lunga e piacevole passeggiata ombreggiata tra alberi monumentali e padiglioni storici intorno al castello, perfetta in ogni stagione.'
    },
    highlights: [
      {
        title: 'Storczykarnia (Serra delle Orchidee)',
        detail:
          'Ricostruita sul modello dell’antica serra nobiliare dei Potocki nel settore nord-est del parco, custodisce oggi centinaia di specie e ibridi rari di orchidee tropicali coltivate con metodi storici in eleganti ambientazioni botaniche.'
      },
      {
        title: 'Giardino all’Italiana, Roseto e Castellettino Romantico',
        detail:
          'Sul lato sud del castello si dispiegano aiuole geometriche di bosso, rose e fontane ornamentali, mentre lungo i viali del Parco Esterno spicca il pittoresco Zameczek Romantyczny neogotico del 1800 affacciato sulle praterie.'
      },
      {
        title: 'Antichi fossati, viali di querce e Monumenti naturali',
        detail:
          'Oltre quattromila alberi ed arbusti popolano l’arboreto storico, inclusi platani e querce farnie plurisecolari, tulipiferi della Virginia e ponticelli in muratura che scavalcano l’antico fossato della fortezza.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore per passeggiare nell’intero parco e visitare la Storczykarnia',
      locationAndAccess: 'Attorno al Castello di Łańcut, accessibile dai cancelli storici in ul. Zamkowa e ul. 3 Maja.',
      publicTransport: 'A 15 minuti a piedi dalla stazione ferroviaria di Łańcut.',
      openingHoursNote: 'Il Parco del Castello è aperto tutti i giorni dell’anno dall’alba fino al crepuscolo; la serra delle orchidee Storczykarnia osserva orari museali ridotti con chiusura il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso ai giardini e ai viali del Parco è solitamente gratuito o incluso nei biglietti del complesso (un biglietto separato modesto è richiesto per accedere all’interno della Serra delle Orchidee Storczykarnia e dell’Orangerie). Verificare sul sito ufficiale.',
      officialSite: 'https://www.zamek-lancut.pl',
      accessibility: 'Viali larghi pianeggianti in ghiaia compatta o lastricato attraversano comodamente quasi tutto il Parco Interno ed Esterno e l’ingresso della Storczykarnia.',
      tips: 'Visitare il parco tra fine maggio e giugno durante la fioritura dei rododendri e delle rose, oppure in ottobre per i colori caldi dei faggi e dei ginkgo intorno al fossato.',
      practicalSummary:
        'Il Parco Zamkowy di Łańcut accoglie i visitatori tutti i giorni dall’alba al tramonto ed è percorribile gratuitamente lungo gran parte dei suoi viali panoramici. Solo gli edifici botanici e storici interni come la celebre Serra delle Orchidee Storczykarnia o l’Orangerie richiedono biglietto dedicato e chiusura settimanale. Orari d’apertura delle serre ed eventuali tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La collezione originaria di orchidee dei conti Potocki alla fine dell’Ottocento era così celebre negli ambienti botanici viennesi che il capo giardiniere riceveva regolarmente nuove specie direttamente dalle spedizioni sudamericane e asiatiche.',
      'Nel parco si conserva anche uno dei campi da tennis su prato più antichi dell’Europa centrale, frequentato già all’inizio del Novecento dagli ospiti aristocratici della famiglia.'
    ]
  },
  {
    id: 'rzeszo-przemysl-cattedrale-di-san-giovanni-batti',
    cityId: 'rzeszow',
    voivodeshipId: 'precarpazia',
    nameIt: 'Przemyśl: Cattedrale di San Giovanni Battista',
    namePl: 'Katedra św. Jana',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso'],
    lat: 49.7801,
    lon: 22.7681,
    description: {
      presentation:
        'Adagiata sul pendio del centro storico di Przemyśl poco al di sotto della collina del Castello, la Basilica Arcicattedrale dell’Assunzione di Maria e di San Giovanni Battista è l’antichissimo cuore spirituale cattolico della Rutenia Rossa e uno dei monumenti religiosi più ricchi di stratificazioni storiche dell’intera Precarpazia. Sebbene l’aspetto esteriore attuale rifletta una solenne fusione tra il grandioso presbiterio gotico in laterizio e pietra del Quattrocento, la facciata tardo-barocca e la possente torre campanaria ottocentesca alta settantuno metri isolata sul sagrato, il sottosuolo della basilica serba perfino le fondazioni della rara rotonda romanica di San Nicola del XII secolo. All’interno le tre alte navate sfarzosamente decorate nel Settecento in stile tardo-barocco e rococò custodiscono stalli intagliati, cappelle gentilizie cinquecentesche come la splendida Cappella dei Fredro con volta rinascimentale e l’alabastrina immagine venerata della Madonna "Jackowa", portata secondo tradizione da San Giacinto da Kiev nel Duecento.',
      historicalContext:
        'Sede della diocesi cattolica istituita nel 1340–1375 dopo l’annessione della Rutenia Galiziana alla Corona polacca da parte di Casimiro III il Grande, la chiesa fu edificata sul sito dell’antica rotonda in pietra dell’XI–XII secolo tra il 1460 e il 1571 per impulso dei vescovi Mikołaj Błażejowski e Maciej Drzewicki, riutilizzando pietre della vicina chiesa rutena di Volodar. Tra il 1724 e il 1744 fu trasformata internamente in grandioso santuario barocco dopo il crollo parziale della volta, venendo poi restaurata tra il 1885 e il 1907 in forme gotiche sul presbiterio. Nel giugno 1991 accolse la visita di san Giovanni Paolo II e nel 1992 divenne arcicattedrale metropolitana.',
      artAndArchitecture:
        'Basilica a tre navate con presbiterio gotico tardomedievale in pietra arenaria (XV sec.), facciata barocca settecentesca, torre campanaria neobarocca isolata e rotonda romanica ipogea visitabile.',
      visitExperience:
        'Visita densa e affascinante che unisce il fasto delle navate barocche e la discesa nei sotterranei archeologici della rotonda romanica.'
    },
    highlights: [
      {
        title: 'Cripte e Rotonda romanica di San Nicola',
        detail:
          'Sotto il pavimento del presbiterio sono stati riportati alla luce i resti autentici dell’abside e dei muri semicircolari di una chiesa romanica in pietra risalente alla seconda metà del XII secolo, insieme alle tombe secolari dei vescovi di Przemyśl.'
      },
      {
        title: 'Cappella dei Fredro e statua della Madonna "Jackowa"',
        detail:
          'Nella luminosa cappella rinascimentale cinquecentesca fondata dalla famiglia del commediografo Aleksander Fredro e nella navata centrale si ammirano preziosi monumenti funebri e la celebre piccola scultura in alabastro della Madonna con Bambino.'
      },
      {
        title: 'Campanile monumentale e Museo Arcidiocesano adiacente',
        detail:
          'Sul piazzale davanti alla facciata domina l’alta torre delle campane sette-ottocentesca (sede di belvedere stagionale), mentre a pochi passi il Museo Arcidiocesano custodisce splendidi paramenti gotici, ritratti di sarmati e collezioni di icone carpatiche.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti inclusa la discesa nei sotterranei archeologici',
      locationAndAccess: 'In Plac Katedralny 1 nella parte alta del centro storico di Przemyśl, a 250 metri a sud-ovest del Rynek.',
      publicTransport: 'A 15 minuti a piedi in salita dalla stazione ferroviaria storica Przemyśl Główny attraverso il centro.',
      openingHoursNote: 'La basilica apre tutti i giorni dall’alba alla sera per culto e visite; la discesa alle cripte della rotonda romanica ha orari di apertura diurni o su richiesta in sacrestia. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla navata della Cattedrale; piccolo contributo richiesto per accedere ai sotterranei con la rotonda romanica e per l’adiacente Museo Arcidiocesano. Verificare sul sito ufficiale.',
      officialSite: 'https://katedra-przemysl.pl',
      accessibility: 'La navata superiore è accessibile tramite l’ingresso laterale con leggeri raccordi; i sotterranei archeologici presentano scale ripide in pietra non accessibili.',
      tips: 'Non fermarsi solo alla navata ma chiedere in sacrestia o al punto accoglienza di poter scendere a vedere la rotonda romanica sotterranea e poi salire a piedi per soli 300 metri fino al Castello di Casimiro.',
      practicalSummary:
        'L’Arcicattedrale di Przemyśl accoglie gratuitamente fedeli e visitatori tutti i giorni al di fuori delle celebrazioni liturgiche, mentre le cripte storiche e la salita panoramica al campanile seguono orari stagionali o accessi su biglietto simbolico. Orari delle messe e disponibilità delle visite ai sotterranei sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Le mura gotiche della cattedrale furono parzialmente innalzate utilizzando i grandi blocchi di pietra squadrata recuperati dall’antica cattedrale ortodossa di pietra del XII secolo del principe ruteno Volodar.',
      'La statua in alabastro della "Madonna Jackowa" è ritenuta una delle sculture portatili più antiche venerate nella Polonia sud-orientale, legata al passaggio missionario di San Giacinto.'
    ]
  },
  {
    id: 'rzeszo-przemysl-castello-di-casimiro-il-grande',
    cityId: 'rzeszow',
    voivodeshipId: 'precarpazia',
    nameIt: 'Przemyśl: Castello di Casimiro il Grande',
    namePl: 'Zamek Kazimierzowski',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 49.7793,
    lon: 22.7634,
    description: {
      presentation:
        'Incoronando la sommità della verde collina di Zamkowa Góra a ovest del centro storico di Przemyśl e abbracciato dalle ombre secolari del Parco Miejski, il Castello Reale di Casimiro il Grande (Zamek Kazimierzowski) domina con le sue torri angolari cilindriche la valle del fiume San e la pianura verso l’Ucraina. Riedificato in forme rinascimentali nel Cinquecento sul sito della rocca medievale piast e restaurato ampiamente nel dopoguerra, il complesso conserva l’ala sud-occidentale cinquecentesca con la porta d’ingresso, due imponenti torrioni angolari e le fondamenta scoperte di un’antichissima rotonda e di un palazzo principesco di pietra ("palatium") risalenti ai primi anni dell’XI secolo sotto Boleslao I il Chiodo. Oggi il castello è il vivace centro culturale di Przemyśl e ospita sale storiche visitabili, la sede di uno dei teatri amatoriali più antichi d’Europa ("Fredreum", fondato nel 1869) e un’imperdibile terrazza panoramica dalla torre orientale da cui lo sguardo spazia dai campanili della città vecchia fino alle colline boscose dei Carpazi.',
      historicalContext:
        'Le prime strutture in muratura sulla collina risalgono attorno al 1018–1030, quando Boleslao il Chiodo o i principi ruteni eressero un palatium e una cappella rotonda in pietra. Dopo il 1340 re Casimiro III il Grande ricostruì la fortezza gotica in muratura a guardia della frontiera sud-orientale del regno. Tra il 1514 e il 1553 l’architetto reale Piotr Kmita e poi lo starosta Marcin Krasicki trasformarono il castello in splendido palazzo rinascimentale quadrilatero con quattro torri d’angolo e attico merlato disegnato dall’italiano Galeazzo Appiani. Devastato prima dalle guerre seicentesche e poi smantellato in parte nel Settecento quando le due ali meridionali crollarono o vennero demolite, fu consolidato a partire dal 1920 e restaurato negli anni Ottanta e Duemila.',
      artAndArchitecture:
        'Palazzo rinascimentale di XVI secolo su rocca gotica del XIV secolo e vestigia palatine preromaniche in pietra dell’XI secolo, con cortile aperto e due torri cilindriche merlate.',
      visitExperience:
        'Visita piacevole che combina storia millenaria, affaccio panoramico dalle torri sui tetti di Przemyśl e passeggiate nel contiguo parco ottocentesco.'
    },
    highlights: [
      {
        title: 'Vestigia del Palatium e Rotonda dell’XI secolo',
        detail:
          'Nel cortile interno erboso affiorano e sono segnalate le fondazioni autentiche di un palazzo di pietra e della rotonda preromanica databili intorno all’anno Mille, tra le testimonianze architettoniche più antiche della Polonia sud-orientale.'
      },
      {
        title: 'Torri rinascimentali e terrazza panoramica',
        detail:
          'Salendo nelle sale della torre e sui camminamenti restaurati si gode una delle viste migliori su tutta Przemyśl: le cupole delle cattedrali, il corso argenteo del San e i rilievi precarpatici.'
      },
      {
        title: 'Sala del Teatro storico "Fredreum" e sotterranei',
        detail:
          'L’ala cinquecentesca ospita gli ambienti storici del leggendario circolo drammatico intitolato ad Aleksander Fredro insieme a esposizioni sulle armi, sulla storia della rocca e sulle cantine medievali.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa inclusa la salita in torre e la sosta nel parco',
      locationAndAccess: 'In Aleja 25-lecia PRL / Zamkowa Góra a Przemyśl, 5 minuti a piedi in salita oltre la Cattedrale cattolica.',
      publicTransport: 'A 20 minuti a piedi dalla stazione ferroviaria di Przemyśl Główny oppure bus urbano fino alle vie ai piedi del colle.',
      openingHoursNote: 'Il cortile del castello e il parco circostante sono aperti quotidianamente; le sale interne, la torre e la mostra del palatium osservano orari variabili da martedì a domenica (chiusura settimanale il lunedì o in bassa stagione ridotta). Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso al parco e al cortile esterno è gratuito; biglietto d’ingresso modesto per visitare la torre panoramica, le prigioni e le sale interne del Teatro/Museo. Verificare sul sito ufficiale.',
      officialSite: 'https://kultura.przemysl.pl',
      accessibility: 'Il cortile erboso e l’ingresso principale sono raggiungibili su viali in lieve salita asfaltati; le torri e i sotterranei prevedono scale storiche strette.',
      tips: 'Proseguire dopo il castello verso la parte alta del Parco Miejski lungo le antiche piste da slittino fino al tumulo preistorico del Kopiec Tatarski, punto di vista straordinario sui dintorni.',
      practicalSummary:
        'Il cortile del Castello di Casimiro a Przemyśl è accessibile liberamente tutti i giorni, mentre le esposizioni interne e la salita panoramica nella torre rinascimentale osservano gli orari gestiti dal Centro Culturale e Teatrale cittadino con possibili variazioni stagionali. Orari esatti delle sale interne, spettacoli e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il castello fu la sede della società teatrale amatoriale "Fredreum" fin dal 1869, riconosciuta come la più antica associazione teatrale continuativa in attività in Polonia.',
      'Secondo la tradizione popolare locale, uno dei bastioni fu costruito in parte riutilizzando pietre e materiali provenienti dai vecchi edifici medievali della città.'
    ]
  },
  {
    id: 'rzeszo-przemysl-fortezza',
    cityId: 'rzeszow',
    voivodeshipId: 'precarpazia',
    nameIt: 'Przemyśl: Fortezza',
    namePl: 'Twierdza Przemyśl',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 49.7822,
    lon: 22.7744,
    description: {
      presentation:
        'Estesa per un perimetro di quarantacinque chilometri intorno alla città e lungo il confine ucraino, la Fortezza di Przemyśl (Twierdza Przemyśl) è il terzo sistema difensivo più grande costruito in Europa tra Ottocento e Prima guerra mondiale, dopo Anversa e Verdun. Realizzata dall’Impero austro-ungarico per proteggere i passi strategici dei Carpazi contro l’Impero russo, era composta da una cinta interna di diciotto forti e da una gigantesca cintura esterna di quarantaquattro forti corazzati in calcestruzzo armato e mattoni collegati da trincee, batterie d’artiglieria, caserme e ferrovie militari. Teatro di uno degli assedi più drammatici e lunghi della Grande Guerra (1914–1915), che coinvolse centinaia di migliaia di soldati multietnici asburgici — tra cui moltissimi polacchi, ungheresi, cecoslovacchi e trentini — e armate russe, la fortezza conserva oggi suggestivi forti visitabili immersi nei boschi collinari (come il celeberrimo Forte I "Salis Soglio" a Siedliska, il Forte VIII "Łętownia" e il Forte XV "Borek") oltre al Museo della Fortezza di Przemyśl in città.',
      historicalContext:
        'I lavori di fortificazione iniziarono nel 1854 durante la crisi della Guerra di Crimea e proseguirono massicciamente tra il 1878 e il 1914 su progettazione dell’architetto militare svizzero-austriaco Daniel Salis-Soglio, con l’impiego di moderne cupole girevoli in acciaio e calcestruzzo. Allo scoppio della Prima guerra mondiale nell’autunno 1914 la fortezza respinse un primo furioso assalto russo, ma rimase accerchiata nel secondo lunghissimo assedio invernale fino alla resa del 22 marzo 1915, quando la guarnigione distrusse deliberatamente quasi tutti i cannoni, ponti e casematte prima di consegnarsi. Riconquistata dagli Imperi Centrali nel giugno 1915 e ormai militarmente obsoleta, rimase il simbolo indelebile della Grande Guerra sui Carpazi.',
      artAndArchitecture:
        'Ingegneria militare ottocentesca e primo-novecentesca di scuola asburgica in calcestruzzo armato, mattoni refrattari e torrette corazzate d’acciaio distribuite su anello collinare boscoso.',
      visitExperience:
        'Itinerario storico-naturalistico modulabile: visita al Museo della Fortezza in centro abbinata all’esplorazione di uno o più forti monumentali dell’anello esterno in auto, bici o a piedi lungo il "Czarny Szlak".'
    },
    highlights: [
      {
        title: 'Forte I "Salis Soglio" a Siedliska',
        detail:
          'Collocato sul confine orientale a pochi chilometri dalla città, è il forte corazzato meglio conservato e più spettacolare dell’anello esterno: conserva la possente caserma a due piani, gallerie in mattoni, postazioni per cannoni e le tracce autentiche delle esplosioni del 1915.'
      },
      {
        title: 'Museo della Fortezza di Przemyśl e Forte VIII "Łętownia"',
        detail:
          'In centro al n. 20 di ul. Katedralna il Museo espone mappe militari d’epoca, frammenti di obici, fotografie d’assedio e reperti della guarnigione multinazionale; poco fuori città il Forte VIII ospita un centro visite con gallerie illuminate e allestimenti bellici.'
      },
      {
        title: 'Forte XV "Borek" e Sentiero Nero ciclabile della Fortezza',
        detail:
          'Oltre quaranta chilometri di sentiero segnalato in nero (Szlak Forteczny) collegano le rovine coperte di muschio e faggi dei diversi forti dell’anello nord e sud, offrendo splendide vedute sulle valli del San.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore per il Museo in centro e la visita a 2–3 forti principali (mezza giornata in auto o bici)',
      locationAndAccess: 'Museo cittadino in ul. Katedralna 20 a Przemyśl; i forti dell’anello esterno sorgono in collina a 5–12 km dal centro (Siedliska, Łętownia, Żurawica, Kuńkowce).',
      publicTransport: 'Il Museo cittadino è a piedi dal centro; per i forti dell’anello esterno (es. Siedliska / Łętownia) occorrono bus suburbani, bicicletta o mezzo privato.',
      openingHoursNote: 'Gran parte delle rovine dei forti nei boschi è accessibile gratuitamente tutto l’anno (con cautela e torcia!); Forte VIII, Forte XI Duńkowiczki e il Museo della Fortezza hanno orari d’apertura regolari o stagionali. Verificare sul sito ufficiale.',
      ticketsNote: 'L’esplorazione esterna dei forti lungo il sentiero boschivo è gratuita; ingresso a pagamento per il Museo della Fortezza in centro e le aree allestite dei singoli forti gestiti da associazioni o comuni. Verificare sul sito ufficiale.',
      officialSite: 'https://visit.przemysl.pl',
      accessibility: 'I forti sono complessi militari ottocenteschi con scale ripide, terrapieni erbosi e passaggi sotterranei bui e sconnessi non adatti a sedie a rotelle; accessibile invece il museo cittadino al piano base.',
      tips: 'Portare sempre una torcia potente e scarpe robuste da trekking se ci si addentra autonomamente nelle gallerie dei forti non illuminati come Forte I, evitando le zone transennate per pericolo crolli.',
      practicalSummary:
        'La Fortezza di Przemyśl comprende sia un’area espositiva museale urbana sia decine di forti collinari accessibili liberamente tutto l’anno nei boschi. Alcuni forti restaurati come Łętownia o Duńkowiczki applicano orari turistici stagionali da primavera ad autunno o visite guidate su prenotazione. Orari dei musei e condizioni di accesso ai singoli forti vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Durante il lungo assedio invernale del 1914–1915, la guarnigione circondata di Przemyśl inventò il primo servizio di posta aerea militare regolare della storia: speciali cartoline gialle venivano spedite fuori dall’accerchiamento tramite palloni aerostatici senza pilota e piccoli aerei da ricognizione.',
      'Tra le rovine di alcuni forti dell’anello esterno di Przemyśl riposano o combatterono anche migliaia di soldati di lingua italiana arruolati dal Trentino e dal Litorale nell’esercito austro-ungarico.'
    ]
  },
  {
    id: 'rzeszo-przemysl-cattedrale-greco-cattolica',
    cityId: 'rzeszow',
    voivodeshipId: 'precarpazia',
    nameIt: 'Przemyśl: Cattedrale greco-cattolica',
    namePl: 'Przemyśl: Cattedrale greco-cattolica',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico'],
    lat: 49.7797,
    lon: 22.7675,
    description: {
      presentation:
        'Sorgendo a pochissimi metri dall’Arcicattedrale cattolica lungo ul. Katedralna, la Cattedrale Greco-Cattolica di San Giovanni Battista (Sobór św. Jana Chrzciciela) testimonia la millenaria identità pluriculturale e biconfessionale di Przemyśl come ponte tra cristianità latina e orientale. Eretta originariamente nel Seicento come chiesa barocca dei Gesuiti e assegnata nel 1991 da papa Giovanni Paolo II alla comunità greco-cattolica ucraina di rito bizantino in Polonia — che vi ha trasferito la propria sede arcieparchiale — l’edificio colpisce fin dall’esterno per il felice innesto dell’alta cupola bizantina dorata aggiunta sopra l’incrocio del transetto sul corpo barocco gesuitico a due torri. All’interno l’aula luminosa e profumata d’incenso è divisa dal presbiterio da una grandiosa iconostasi contemporanea riccamente scolpita e dorata secondo i canoni orientali, mentre le campate conservano l’austera spazialità settecentesca e splendide icone storiche provenienti dalle antiche chiese lignee dei Carpazi.',
      historicalContext:
        'L’edificio fu costruito tra il 1626 e il 1678 come chiesa del Sacro Cuore di Gesù e di Sant’Ignazio di Loyola annessa al collegio dei Gesuiti di Przemyśl. Dopo la soppressione dell’ordine nel 1773 servì da magazzino militare asburgico e poi da chiesa guarnigionale cattolica fino al secondo dopoguerra. Nel 1991, durante lo storico pellegrinaggio a Przemyśl, papa Giovanni Paolo II donò l’antico tempio gesuitico alla ricostituita Chiesa greco-cattolica ucraina in sostituzione dell’antica cattedrale del Carmelo tornata ai Carmelitani, elevandola nel 1996 ad Arcieparchia metropolitana di Przemyśl-Varsavia. Tra il 1995 e il 2000 fu dotata dell’iconostasi monumentale e della cupola bizantina.',
      artAndArchitecture:
        'Chiesa gesuitica barocca del XVII secolo riadattata alla liturgia bizantino-ucraina con cupola centrale su tamburo ottagonale e imponente iconostasi lignea intagliata contemporanea.',
      visitExperience:
        'Tappa suggestiva a pochi passi dal castello e dalla cattedrale latina, particolarmente toccante durante i canti corali della Divina Liturgia domenicale.'
    },
    highlights: [
      {
        title: 'Grande Iconostasi bizantino-ucraina',
        detail:
          'Realizzata negli anni Novanta da maestri intagliatori e iconografi secondo la tradizione galiziana, separa il santuario dalla navata con cinque registri di icone sacre dorate e le Porte Regali finemente traforate.'
      },
      {
        title: 'Cupola centrale e sintesi barocco-orientale',
        detail:
          'L’innesto della cupola coronata da croce bizantina a tre bracci sul frontone barocco gesuitico crea una delle silhouette architettoniche più originali della frontiera orientale polacca.'
      },
      {
        title: 'Cappella della Madonna e crocifissi storici dei Carpazi',
        detail:
          'Lungo le navate trovano posto venerate icone trasferite da comunità parrocchiali scomparse dei Beschidi e iscrizioni bilingui in memoria della secolare storia eparchiale di Przemyśl risalente all’epoca medievale.'
      }
    ],
    practical: {
      recommendedTime: '30 minuti circa',
      locationAndAccess: 'In ul. Katedralna 12 / Plac Biskupa J. Pelczara nel centro storico di Przemyśl, 100 metri a est della Cattedrale cattolica.',
      publicTransport: 'A 12 minuti a piedi dalla stazione ferroviaria Przemyśl Główny.',
      openingHoursNote: 'Aperta quotidianamente per le preghiere e le visite negli orari liturgici e diurni (verificare gli orari pomeridiani di chiusura tra le funzioni). Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito per tutti i visitatori.',
      officialSite: 'https://cerkiew.org',
      accessibility: 'Accesso quasi pianeggiante dal sagrato tramite ingresso principale privo di barriere elevate.',
      tips: 'Chi visita Przemyśl la domenica mattina può assistere per qualche minuto ai celebri canti polifonici a cappella della Divina Liturgia greco-cattolica (spesso in lingua ucraina ed ecclesiastica slava).',
      practicalSummary:
        'La Cattedrale Greco-Cattolica di Przemyśl è liberamente visitabile tutti i giorni gratuitamente al di fuori o ai margini delle celebrazioni liturgiche (durante le quali si richiede massimo silenzio nelle zone posteriori). Gli orari delle messe bizantine e le aperture diurne della chiesa vanno verificati sul sito ufficiale dell’Arcieparchia.'
    },
    curiosities: [
      'A poche centinaia di metri, nel vicino edificio dell’ex collegio e al Castello, si sente spesso ancora l’eco delle tradizioni bilingui di Przemyśl, una delle città più importanti della comunità ucraina in Polonia.',
      'Le grandi campane storiche del campanile risalgono in parte alle antiche fonderie di campane famose a Przemyśl fin dal Cinquecento (la celebre dinastia dei fonditori Felczyński).'
    ]
  },
  {
    id: 'rzeszo-przemysl-sinagoga-e-cimitero-ebraico',
    cityId: 'rzeszow',
    voivodeshipId: 'precarpazia',
    nameIt: 'Przemyśl: Sinagoga e cimitero ebraico',
    namePl: 'Przemyśl: Sinagoga e cimitero ebraico',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'storico'],
    lat: 49.7845,
    lon: 22.7715,
    description: {
      presentation:
        'Testimonianza toccante di una comunità che fino al 1939 costituiva circa un terzo dell’intera popolazione di Przemyśl con quasi ventiquattromila abitanti, il patrimonio ebraico cittadino si raccoglie attorno alla superstite Sinagoga Nuova (Nowa Synagoga) al margine dell’antico quartiere di Podzamcze e al vasto e suggestivo Cimitero Ebraico storico sulle pendici verdi lungo via Słowackiego. Eretta all’inizio del Novecento sul lato settentrionale delle vecchie mura vicino al fiume San — l’unico fra i numerosi templi cittadini scampato alla distruzione fisica completa perché adibito a scuderia e deposito dai tedeschi e poi a biblioteca pubblica per molti decenni — la Sinagoga Nuova conserva l’elegante impianto neoclassico-eclettico e la memoria architettonica del quartiere distrutto. Pochi minuti a sud del centro, oltre cinquecento anni di storia si leggono invece tra gli alberi secolari e i sentieri collinari del grande Kirkut di Przemyśl (Cimitero Ebraico Nuovo del 1822), dove sopravvivono oltre quattromila lapidi scolpite ("matzevot") in arenaria con leoni, candelabri e mani benedicenti.',
      historicalContext:
        'Insediata a Przemyśl fin dal XI–XVI secolo con una propria città ebraica autonoma sotto la collina del castello attorno all’antica sinagoga rinascimentale del 1594 (demolita dai nazisti nel 1941), la comunità crebbe fiorente nell’Ottocento austro-ungarico con scuole, ospedali e tipografie yiddish ed ebraiche. Nel 1910–1918 fu inaugurata la monumentale Sinagoga Nuova su progetto di Stanisław Majerski in ul. Słowackiego 15. Durante la Seconda guerra mondiale il ghetto istituito a Podzamcze fu liquidato nel 1942–1943 verso Bełżec e Auschwitz. Dal 2014 la Sinagoga Nuova è stata restituita alla Fondazione per la Conservazione del Patrimonio Ebraico (FODŻ) mentre il vasto cimitero di ul. Słowackiego continua a essere curato come monumento storico.',
      artAndArchitecture:
        'Sinagoga eclettico-neoclassica di inizio Novecento (ul. Słowackiego 15) affiancata da un monumentale cimitero ottocentesco a matzevot scolpite con epigrafi in ebraico, polacco e tedesco.',
      visitExperience:
        'Itinerario commemorativo tra il palazzo della Sinagoga Nuova (visibile esternamente e occasionalmente aperto per iniziative culturali) e il silenzioso parco alberato del Cimitero Ebraico.'
    },
    highlights: [
      {
        title: 'Cimitero Ebraico Storico di via Słowackiego',
        detail:
          'Esteso lungo un ripido pendio erboso a sud del centro, custodisce migliaia di stele ottocentesche e primo-novecentesche decorate da bassorilievi simbolici dei Cohanim e dei Leviti oltre alle tombe comuni delle vittime del ghetto.'
      },
      {
        title: 'Sinagoga Nuova (Nowa Synagoga) in ul. Słowackiego 15',
        detail:
          'Progettata in elegante stile storicista da Stanisław Majerski e completata durante la Prima guerra mondiale, resta l’imponente edificio superstite dell’ebraismo cittadino dopo il lungo utilizzo novecentesco come biblioteca municipale.'
      },
      {
        title: 'Memoria dell’Antica Città Ebraica ("Podzamcze")',
        detail:
          'Nella zona bassa tra il Rynek e il fiume San lungo ul. Mnisza e ul. Jagiellońska alcune targhe bilingui ricordano il sito della distrutta Grande Sinagoga cinquecentesca e della vecchia sinagoga Tempel.'
      }
    ],
    practical: {
      recommendedTime: '1 ora complessiva (30–40 minuti nel cimitero e sosta alla sinagoga)',
      locationAndAccess: 'La Sinagoga Nuova sorge in ul. Słowackiego 15 a breve distanza dal centro; il Cimitero Ebraico di via Słowackiego 91 si trova circa 1,2 km più a sud.',
      publicTransport: 'Autobus urbani lungo ul. Słowackiego dal centro o dalla stazione ferroviaria fino alla fermata Cmentarz Żydowski.',
      openingHoursNote: 'La facciata della Sinagoga Nuova è sempre visibile ma gli interni aprono soltanto su iniziative o accordi con la fondazione FODŻ; il Cimitero Ebraico ha cancelli aperti generalmente nei giorni feriali diurni o con chiave reperibile presso gli uffici di tutela (chiuso di sabato/Shabbat). Verificare sul sito ufficiale.',
      ticketsNote: 'Nessun biglietto fisso; eventuali visite guidate al cimitero su appuntamento con le associazioni locali possono prevedere una donazione di conservazione.',
      officialSite: 'https://fodz.pl',
      accessibility: 'Il terreno del cimitero è collinare, erboso e privo di vialetti asfaltati continui tra le lapidi; la Sinagoga su strada è invece pianeggiante dall’esterno.',
      tips: 'Verificare in anticipo al Centro Informazioni Turistiche di Przemyśl (Rynek) se il cancello del Cimitero Ebraico di ul. Słowackiego è aperto al momento della visita o chi custodisce la chiave nel turno del giorno.',
      practicalSummary:
        'La Sinagoga Nuova di Przemyśl (restituita alla gestione patrimoniale ebraica dopo la chiusura della biblioteca pubblica) è osservabile esternamente in ogni momento ma apre gli interni solo in occasioni speciali; il vasto Cimitero Ebraico di via Słowackiego chiude per lo Shabbat e può richiedere verifica preventiva d’accesso presso il punto informativo cittadino o la FODŻ. Dettagli e orari aggiornati sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'A Przemyśl visse per oltre vent’anni prima del 1939 anche la celebre giornalista e scrittrice ebraico-polacca Rachela Auerbach, poi sopravvissuta al ghetto di Varsavia e collaboratrice fondamentale dell’archivio segreto Ringelblum.',
      'Proprio la Sinagoga Nuova ospitò fino al 2014 la Biblioteca Pubblica Provinciale di Przemyśl, circostanza che contribuì a proteggere e riscaldare l’edificio per settant’anni.'
    ]
  },
  {
    id: 'bieszc-sanok-museo-all-aperto',
    cityId: 'bieszczady-sanok',
    voivodeshipId: 'precarpazia',
    nameIt: 'Sanok: Museo all\'aperto',
    namePl: 'Muzeum Budownictwa Ludowego',
    zone: 'Territorio regionale',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 49.5747,
    lon: 22.2089,
    description: {
      presentation:
        'Esteso su trentotto ettari di verdi pendii lungo la riva destra del fiume San alle porte di Sanok, il Museo dell’Architettura Popolare (Muzeum Budownictwa Ludowego w Sanoku) è il più grande e ricco museo etnografico all’aperto della Polonia e un capolavoro assoluto di tutela del patrimonio carpatico. Oltre centocinquanta edifici autentici in legno — tra fattorie, chiese, tserkve greco-cattoliche a cupole bulbose, fucine, un mulino e un maniero nobiliare seicentesco — ricostruiscono fedelmente la vita quotidiana dei quattro principali gruppi etnoculturali che abitarono i Monti Bieszczady e le valli del San fino al 1945: i contadini polacchi dei piedi dei Carpazi (Pogórzanie), i montanari Dolinianie, gli antichi pastori ruteni Boiko dalle lunghe case-stalla unite sotto un unico tetto e i pastori Lemko. Il fiore all’occhiello dell’intero parco è però la straordinaria Piazza del Mercato della Cittadina Galiziana ("Rynek Galicyjski"), inaugurata nel 2011: un intero villaggio urbano ricreato con ventinove botteghe in legno originali — osteria ebraica, ufficio postale asburgico, farmacia, caserma dei pompieri, orologiaio e pasticceria — che riporta intatta la Galizia del 1900.',
      historicalContext:
        'Fondato nel 1958 dal celebre etnografo Aleksander Rybicki per salvare le magnifiche chiese lignee rutene ("tserkve") e le fattorie carpatiche abbandonate dopo i drammatici spostamenti forzati della popolazione Boiko e Lemko nel 1945–1947 (Operazione Vistola), lo skansen di Sanok aprì al pubblico nel 1966 con le prime fattorie trasferite dai Bieszczady minacciati anche dalla diga di Solina. Nel corso di oltre cinquant’anni il parco ha raggiunto un numero record di edifici storici arredati, completandosi nel 2011 con il progetto pionieristico del Rynek Galicyjski e con il vicino settore dedicato alle origini dell’industria petrolifera carpatica.',
      artAndArchitecture:
        'Architettura popolare lignea dei Carpazi orientali e occidentali (chiese boiko a tre corpi scalari, chiese lemko con alte torri campanarie, case a incastro "zrąb") più urbanistica storica galiziana di inizio Novecento.',
      visitExperience:
        'Lunga e affascinante camminata pianeggiante-ondulata di almeno mezza giornata attraverso cinque settori rurali, tre chiese lignee straordinarie e il Rynek Galicyjski animato.'
    },
    highlights: [
      {
        title: 'Rynek Galicyjski (Piazza della Cittadina Galiziana)',
        detail:
          'Vero villaggio-museo intorno a un ampio selciato centrale dove si visitano gli interni autentici della farmacia ottocentesca, della bottega del sarto, dello studio fotografico d’epoca, della scuola e della taverna storica dove gustare piatti regionali.'
      },
      {
        title: 'Chiese lignee e Tserkve dei Boiko e Lemko',
        detail:
          'Tra i tesori più rari spiccano la chiesa cattolica gotico-lignea di Bączal Dolny del 1667 con policromie barocche, l’incantevole tserkva greco-cattolica boiko di Rosolin (1750) e quella di Ropki con splendide iconostasi intatte.'
      },
      {
        title: 'Settore petrolifero carpatico e fattorie Boiko',
        detail:
          'Un percorso dedicato espone autentiche torri lignee di perforazione petrolifera dell’Ottocento — ricordando che proprio la Galizia carpatica vide nascere l’industria del petrolio mondiale — accanto alle lunghe "chyże" dei montanari Boiko.'
      }
    ],
    practical: {
      recommendedTime: '3–4 ore per percorrere con calma i settori principali e il Rynek Galicyjski',
      locationAndAccess: 'In ul. Rybickiego 3 a Sanok (quartiere Biała Góra sulla sponda destra del San), raggiungibile attraversando il ponte subito a est del centro storico.',
      publicTransport: 'Autobus urbani MKS Sanok dal centro o dalla stazione ferroviaria fino alla fermata Skansen / Biała Góra (oppure circa 25 minuti a piedi attraverso il ponte pedonale sul San).',
      openingHoursNote: 'Aperto tutto l’anno: da maggio a settembre con orario estivo lungo e tutti gli interni visitabili (salvo il lunedì limitato spesso al solo Rynek Galicyjski); da ottobre ad aprile orario invernale con interni aperti solo su guida prenotata. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso per lo skansen (tariffa ridotta in bassa stagione quando gli interni delle case contadine sono visitabili solo esternamente); la passeggiata nella sola Piazza Galiziana può avere regole o biglietti dedicati. Verificare sul sito ufficiale.',
      officialSite: 'https://skansen.mblsanok.pl',
      accessibility: 'Il Rynek Galicyjski e i viali di fondovalle tra il ponte e i primi settori sono ampi e abbastanza scorrevoli; i sentieri verso le chiese sui pendii hanno pendenze ghiaiose e soglie in legno negli edifici storici.',
      tips: 'Organizzare la visita tra maggio e settembre da martedì a domenica per trovare aperti gli interni arredati delle fattorie e delle chiese lignee (il lunedì spesso chiudono gli interni dei settori rurali) e dedicare almeno tre ore.',
      practicalSummary:
        'Il Museo dell’Architettura Popolare di Sanok è aperto tutto l’anno ma l’accesso agli interni delle cascine e delle chiese storiche richiede la visita tra primavera e inizio autunno (da martedì a domenica); il lunedì o nei mesi freddi l’accesso agli interni può essere chiuso o limitato alle visite guidate concordate. Orari stagionali e tariffe aggiornate sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Con oltre centocinquanta edifici originali distribuiti su trentotto ettari, lo Skansen di Sanok è considerato il più vasto museo all’aperto di architettura popolare dell’intera Polonia per numero di manufatti.',
      'Proprio ai margini dei Bieszczady e della valle di Sanok sorsero tra il 1853 e il 1854 i primi pozzi petroliferi industriali del mondo grazie a Ignacy Łukasiewicz.'
    ]
  },
  {
    id: 'bieszc-sanok-castello-reale',
    cityId: 'bieszczady-sanok',
    voivodeshipId: 'precarpazia',
    nameIt: 'Sanok: Castello reale',
    namePl: 'Zamek Królewski',
    zone: 'Galleria Beksiński',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 49.5632,
    lon: 22.2093,
    description: {
      presentation:
        'Affacciato dall’alto della ripida scarpata sopra le rive del fiume San nel pieno centro di Sanok, il Castello Reale (Zamek Królewski w Sanoku) ospita il Museo Storico della città e custodisce due collezioni d’arte uniche e sorprendentemente complementari in Europa. Dopo l’importante ricostruzione dell’ala meridionale completata nel 2012, il sobrio edificio rinascimentale cinquecentesco ospita da un lato la più vasta e straordinaria raccolta di icone religiose carpatiche della Polonia (oltre milleduecento opere dal XV al XX secolo provenienti dalle chiese in legno ortodosse e greco-cattoliche distrutte o abbandonate dei monti Bieszczady), e dall’altro lato l’acclamata Galleria permanente dedicata a Zdzisław Beksiński — nativo di Sanok e considerato uno dei massimi pittori visionari e surrealisti distopici del Novecento. Nell’ala dedicata al maestro si ammirano oltre seicento tra quadri apocalittici a olio, disegni, sculture, fotografie d’avanguardia ed esattamente ricostruito lo studio privato dell’artista varsaviense come si presentava prima della sua tragica morte nel 2005.',
      historicalContext:
        'Eretto come rocca fortificata in pietra da re Casimiro III il Grande verso metà Trecento sul luogo di un’antica fortezza rutena, il castello di Sanok ospitò nel 1417 il solenne matrimonio di re Ladislao II Jagellone con Elżbieta Granowska. Trasformato tra il 1523 e il 1548 su impulso della regina italiana Bona Sforza in palazzo rinascimentale, perse nel Settecento e nell’Ottocento le due ali laterali e i bastioni sotto l’amministrazione asburgica, che lo ridusse a uffici distrettuali. Trasformato nel Museo Storico nel 1945 e arricchito negli anni Cinquanta dalla straordinaria raccolta di icone salvate nei Bieszczady e dal lascito testamentario totale di Zdzisław Beksiński nel 2005, il castello ha ritrovato la propria ala sud nel 2012.',
      artAndArchitecture:
        'Palazzo rinascimentale cinquecentesco su basamento medievale affacciato sulla scarpata del fiume San, ampliato nel 2012 con ala meridionale e torre poligonale d’ingresso ricostruita.',
      visitExperience:
        'Percorso culturale intensissimo che porta in pochi minuti dalle mistiche icone dorate dei Carpazi del Quattrocento alle visioni surreali e inquietanti del XX secolo.'
    },
    highlights: [
      {
        title: 'Galleria Zdzisław Beksiński e ricostruzione dello Studio',
        detail:
          'Oltre due piani dell’edificio espongono in ordine cronologico la parabola creativa del maestro nativo di Sanok: dalle fotografie sperimentali anni Cinquanta ai grandi oli onirici del "periodo fantastico" anni Settanta-Ottanta fino all’atelier originale di Varsavia trasferito integralmente con i suoi computer, lettori musicali e cavalletti.'
      },
      {
        title: 'Collezione delle Icone Carpatiche (XV–XIX secolo)',
        detail:
          'Una delle raccolte più prestigiose d’Europa di pittura sacra orientale dei Beschidi: rare tavole quattrocentesche con Madonne Odigitrie, Giudizi Universali popolari dipinti dai villaggi Boiko e Lemko e grandi porte regali d’iconostasi.'
      },
      {
        title: 'Armeria storica e sezione dedicata al "Buon Soldato Švejk"',
        detail:
          'Al pianterreno e nei sotterranei trovano spazio spade medievali, ceramiche antiche della cultura di Przeworsk e ricordi legati al passaggio di Sanok nel celebre romanzo satirico di Jaroslav Hašek.'
      }
    ],
    practical: {
      recommendedTime: '2 ore per visitare con attenzione sia le Icone sia la Galleria Beksiński',
      locationAndAccess: 'In ul. Zamkowa 2 nel centro storico di Sanok, a meno di 100 metri a nord-est del Rynek.',
      publicTransport: 'A 12 minuti a piedi dalla stazione ferroviaria e degli autobus di Sanok.',
      openingHoursNote: 'Aperto da martedì a domenica (e spesso il lunedì con orario ridotto nei soli mesi estivi per la Galleria Beksiński — verificare sempre sul sito ufficiale).',
      ticketsNote: 'Biglietto unico del Muzeum Historyczne valido per tutte le collezioni del Castello oppure con eventuale giornata d’ingresso gratuito settimanale secondo regolamento museale. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.sanok.pl',
      accessibility: 'Il Castello dispone di ascensore interno installato con il restauro del 2012 che collega i piani principali della Galleria Beksiński e della collezione delle Icone.',
      tips: 'Non perdersi la stanza finale con la ricostruzione autentica dell’appartamento-studio di Beksiński al suono della musica classica che l’artista ascoltava sempre mentre dipingeva.',
      practicalSummary:
        'Il Castello Reale di Sanok (Muzeum Historyczne) apre generalmente dal martedì alla domenica, talvolta con aperture limitate il lunedì durante la piena estate e chiusura nei festivi religiosi maggiori. Data la grandissima fama della Galleria Beksiński, conviene programmare almeno due ore per non affrettare la sezione delle icone carpatiche. Orari stagionali e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Zdzisław Beksiński non diede quasi mai un titolo ai suoi quadri, preferendo lasciarli alla libera interpretazione emotiva dello spettatore e ascoltando durante il lavoro sinfonie di Mahler, Šostakovič e Schnittke.',
      'Grazie al salvataggio tempestivo operato nel dopoguerra dal fondatore del museo Aleksander Rybicki, decine di capolavori iconografici altrimenti destinati a marcire nelle chiese abbandonate dei Bieszczady sopravvivono oggi a Sanok.'
    ]
  },
  {
    id: 'bieszc-sanok-cattedrale',
    cityId: 'bieszczady-sanok',
    voivodeshipId: 'precarpazia',
    nameIt: 'Sanok: Cattedrale',
    namePl: 'Sanok: Cattedrale',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso'],
    lat: 49.5612,
    lon: 22.2072,
    description: {
      presentation:
        'Nel tessuto raccolto del centro storico di Sanok, a breve distanza dal Castello Reale e dal Rynek, sorge la Cattedrale ortodossa della Santissima Trinità (Sobór Świętej Trójcy) — sede della diocesi ortodossa di Przemyśl-Gorlice — accanto alla vicina Chiesa parrocchiale cattolica della Trasfigurazione ("Fara") sul lato occidentale della piazza. Costruita nel 1784 sulle rovine di una chiesa precedente in legno come tempio neoclassico-tardobarocco in muratura per la comunità rutena di rito orientale della valle del San, la cattedrale ortodossa colpisce per l’armonia della propria facciata bianca a lesene, per la caratteristica torre-campanile coronata da lanterna bulbosa e per l’intimo ambiente interno raccolto attorno all’alta iconostasi ottocentesca dorata, arricchita da pregevoli icone della scuola galiziana. Dal 1983, quando la chiesa è stata elevata al rango di cattedrale diocesana, il santuario costituisce un importante punto di riferimento spirituale e architettonico della tradizione cristiana orientale nei Carpazi polacchi, affiancato dalle memorie cattoliche e francescane della vicina Fara del Rynek.',
      historicalContext:
        'L’esistenza di una parrocchia rutena sul sito di via Zamkowa è attestata almeno dal XVI secolo, quando il borgo sotto il castello reale ospitava fianco a fianco fedeli polacchi latini ed esponenti della comunità rutena orientale. Edificata in solida muratura di pietra e mattoni tra il 1784 e il 1789 dopo l’incendio della vecchia chiesa in legno, servì per oltre un secolo e mezzo come chiesa parrocchiale greco-cattolica della città. Dopo il 1947 passò alla Chiesa ortodossa autocefala polacca, ricevendo negli anni Settanta e Ottanta un accurato restauro delle policromie e dell’iconostasi fino all’elevazione ufficiale a cattedrale dell’eparchia di Przemyśl-Nowy Sącz (oggi Przemyśl-Gorlice) nel 1983.',
      artAndArchitecture:
        'Edificio di rito orientale tardo-settecentesco in muratura intonacata di gusto barocco-classicista galiziano con piccola cupola sopra il coro e iconostasi ottocentesca intagliata.',
      visitExperience:
        'Sosta raccolta e poco turistica tra la passeggiata del Castello e il Rynek, dove cogliere la convivenza secolare tra rito orientale e occidentale a Sanok.'
    },
    highlights: [
      {
        title: 'Iconostasi ottocentesca e Porte Regali dorate',
        detail:
          'Nell’aula a navata unica spicca l’elegante iconostasi lignea dell’Ottocento dalle tonalità calde azzurre e oro, completa di icone di Cristo Pantocratore, della Madre di Dio e dei Santi Cirillo e Metodio.'
      },
      {
        title: 'Policromie liturgiche e campanile in facciata',
        detail:
          'La facciata sulla tranquilla ul. Zamkowa mostra un portale semplice sormontato dal campanile a torre coronato da bulbosa copertura metallica tradizionale dei Carpazi.'
      },
      {
        title: 'Collegamento al Rynek e alla Chiesa della Trasfigurazione',
        detail:
          'A soli centocinquanta metri sul Rynek si visita inoltre la grande chiesa cattolica della Trasfigurazione del 1874 e il vicino chiostro francescano dove si sposò nel 1417 re Ladislao Jagellone.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti (45 minuti includendo la Fara sul Rynek)',
      locationAndAccess: 'In ul. Zamkowa 16 nel centro di Sanok, a pochi passi tra il Castello Reale e la piazza del mercato.',
      publicTransport: 'A 10 minuti a piedi dalla stazione ferroviaria di Sanok.',
      openingHoursNote: 'Aperta soprattutto negli orari delle celebrazioni liturgiche (domenica mattina e festività ortodosse); durante i giorni feriali il cancello o portone interno può rimanere chiuso salvo richiesta al custode o parrocchia. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito (eventuali offerte libere in chiesa).',
      officialSite: 'https://cerkiewsanok.pl',
      accessibility: 'Ingresso al livello stradale da ul. Zamkowa con uno o due bassi gradini al portale.',
      tips: 'Chi trova chiusa la porta in un pomeriggio feriale può fotografare l’esterno elegante lungo la discesa dal Castello e verificare l’orario del vespro o della liturgia festiva affisso al cancello.',
      practicalSummary:
        'La Cattedrale ortodossa di Sanok è una chiesa attiva di dimensioni raccolte e non dispone sempre di apertura turistica continuativa durante le ore feriali; l’ingresso è gratuito principalmente in concomitanza delle funzioni domenicali e festive o su accordo con l’ufficio parrocchiale adiacente. Orari esatti delle liturgie vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La Cattedrale della Santissima Trinità è una delle pochissime cattedrali ortodosse in muratura dell’intera Polonia meridionale a conservare origini settecentesche in pieno centro storico.',
      'Proprio la comunità ortodossa di Sanok contribuì alla cura di numerose icone e arredi religiosi salvati nei villaggi spopolati dei monti circostanti.'
    ]
  },
  {
    id: 'bieszczady-parco',
    cityId: 'bieszczady-sanok',
    voivodeshipId: 'precarpazia',
    nameIt: 'Parco nazionale dei Bieszczady',
    namePl: 'Bieszczadzki Park Narodowy',
    zone: 'Territorio regionale',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    lat: 49.1125,
    lon: 22.6647,
    description: {
      presentation:
        'Incastonato nell’estremo angolo sud-orientale della Polonia al confine triplice con Slovacchia e Ucraina, il Parco Nazionale dei Bieszczady (Bieszczadzki Park Narodowy) tutela i rilievi più selvaggi, remoti e poetici dei Carpazi Orientali polacchi. Ciò che rende unico questo parco rispetto a tutte le altre montagne nazionali sono le celebri "połoniny": vastissime praterie subalpine ondulate che si aprono oltre il limite naturale della faggeta intorno ai milleduecento metri di quota — come Połonina Wetlińska, Połonina Caryńska, Bukowe Berdo e Rawki — regalando camminate di cresta immense e orizzonti infiniti privi di impianti di risalita o stazioni sciistiche di massa. Sotto le creste erbose si stendono dense foreste primordiali di faggi e abeti bianchi (in parte iscritte nella rete seriale UNESCO delle Foreste Primordiali dei Carpazi), popolate da orsi bruni, lupi, linci, aquile anatraie minori e dalla maggiore mandria selvatica di bisonti europei di montagna al mondo, oltre a uno dei cieli notturni più bui e incontaminati d’Europa.',
      historicalContext:
        'Dopo i tragici conflitti e gli spopolamenti forzati del 1944–1947 che lasciarono disabitati decine di antichi villaggi lemko e boiko lungo le valli di Wołosate e Caryńskie, la natura riconquistò rapidamente le radure e i vecchi frutteti abbandonati, trasformando i Bieszczady in un santuario naturale straordinario e in un mito di libertà per escursionisti e poeti polacchi fin dagli anni Sessanta. Istituito ufficialmente nel 1973 e ampliato più volte fino a superare i duecentonovanta chilometri quadrati (divenendo il terzo parco nazionale più grande del Paese), costituisce oggi il nucleo centrale della Riserva Transfrontaliera della Biosfera UNESCO "Carpazi Orientali".',
      artAndArchitecture:
        'Paesaggio naturale montano di creste erbose subalpine ("połoniny"), faggete primarie secolari e tracce commoventi di antichi cimiteri, fondazioni di tserkve e frutteti selvatici dei villaggi scomparsi.',
      visitExperience:
        'Escursioni panoramiche di cresta di media durata su sentieri ben segnati da Ustrzyki Górne, Wetlina, Brzegi Górne e Wołosate.'
    },
    highlights: [
      {
        title: 'Połonina Wetlińska e Chatka Puchatka II',
        detail:
          'Una delle escursioni più iconiche della Polonia sale in circa un’ora e mezza da Przełęcz Wyżna lungo prati fioriti di gigli e mirtilli fino al nuovo rifugio panoramico in legno e pietra a 1228 metri di quota con vista sconfinata su tutta la catena.'
      },
      {
        title: 'Połonina Caryńska e Bukowe Berdo',
        detail:
          'Queste lunghe creste panoramiche corrono parallele verso est offrendo traversate solari sopra l’oceano verde delle faggete primordiali e panorami spettacolari verso il gruppo di Tarnica.'
      },
      {
        title: 'Riserva di Muczne e Valli Storiche di Beniowa / Wołosate',
        detail:
          'A Muczne si trova un recinto dimostrativo dei bisonti europei di linea montana liberati in zona dal 1963, mentre le vallate solitarie di Wołosate e Beniowa conservano le antiche croci in pietra arenaria dei cimiteri distrutti nel dopoguerra.'
      }
    ],
    practical: {
      recommendedTime: '1–3 giorni di escursioni (almeno 4–5 ore per la traversata di una połonina)',
      locationAndAccess: 'I principali centri d’ingresso del parco sono Ustrzyki Górne, Wetlina, Brzegi Górne e Wołosate lungo la Strada dei Bieszczady (DW896 / DW897).',
      publicTransport: 'Autobus regionali da Sanok, Lesko e Ustrzyki Dolne collegano Wetlina e Ustrzyki Górne (frequenze maggiori nei mesi estivi; servizio ridotto fuori stagione).',
      openingHoursNote: 'I sentieri del Parco Nazionale sono aperti tutto l’anno (con raccomandazione di rientro entro il tramonto e cautela invernale su eventuali chiusure per valanghe o vento forte sulle creste). Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso sui sentieri del Parco Nazionale richiede un biglietto giornaliero modesto acquistabile ai caselli lungo i sentieri o online sul portale BdPN (spesso insieme al ticket parcheggio nelle aree comunali). Verificare sul sito ufficiale.',
      officialSite: 'https://www.bdpn.pl',
      accessibility: 'I sentieri montani sulle połoniny sono rocciosi, esposti e ripidi; esistono tuttavia brevi percorsi didattici di fondovalle più dolci intorno a Muczne e al Centro Educativo di Ustrzyki Dolne.',
      tips: 'Portare sempre uno strato antivento e impermeabile anche nelle giornate calde estive poiché le creste aperte delle połoniny sono molto ventose e il meteo cambia rapidamente.',
      practicalSummary:
        'Il Parco Nazionale dei Bieszczady richiede l’acquisto del biglietto d’ingresso ai varchi dei sentieri (o online) e impone di rimanere esclusivamente sui tracciati segnalati a tutela di orsi, linci e bisonti; i cani non sono generalmente ammessi sui sentieri principali del parco nazionale salvo limitate eccezioni regolamentate. Tariffe, trasporti interni e condizioni meteo-sentieri vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Qui si trova il celebre Parco del Cielo Stellato dei Bieszczady (Park Gwiezdnego Nieba), una delle aree con il minore inquinamento luminoso dell’Europa centrale dove la Via Lattea è nitidissima a occhio nudo.',
      'L’espressione polacca "Rzucić wszystko i wyjechać w Bieszczady" ("Mollare tutto e partire per i Bieszczady") è diventata il proverbio nazionale per chi sogna una fuga romantica dalla frenesia delle città.'
    ]
  },
  {
    id: 'bieszc-bieszczady-tarnica',
    cityId: 'bieszczady-sanok',
    voivodeshipId: 'precarpazia',
    nameIt: 'Bieszczady: Tarnica',
    namePl: 'Bieszczady: Tarnica',
    zone: 'Territorio regionale',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 49.0748,
    lon: 22.7267,
    description: {
      presentation:
        'Con i suoi 1346 metri sul livello del mare, il monte Tarnica è la vetta più alta della parte polacca dei Monti Bieszczady — nonché una delle cime più amate della "Corona delle Montagne Polacche" — e offre lo scenario escursionistico più spettacolare dei Carpazi sud-orientali. Il nome della montagna deriva probabilmente dalla parola valacca-rumena "tarnița", ovvero "sella", in riferimento alla profonda insellatura caratteristica (Przełęcz pod Tarnicą, 1276 m) che separa la cresta principale dalla piramide sommitale erbosa e rocciosa. La salita classica parte dal pittoresco villaggio di Wołosate — il punto abitato più meridionale dell’intera Polonia — salendo dapprima attraverso pascoli di cavalli huculi e poi nella fresca faggeta fino a sbucare sul crinale aperto dove lo sguardo abbraccia per chilometri le onde verdi delle połoniny, il profilo del confinante Pikuj (1408 m, già in Ucraina) e la catena dell’Halicz. Sulla sommità troneggia una celebre croce metallica alta otto metri e mezzo.',
      historicalContext:
        'Frequentata dai pastori di pecore valacchi fin dal Medioevo e resa celebre nel secondo dopoguerra dagli alpinisti e dagli scout polacchi che tracciarono l’Anello Rosso dei Bieszczady (Główny Szlak Beskidzki), Tarnica è legata profondamente anche alla memoria di san Giovanni Paolo II. Il giovane Karol Wojtyła salì più volte su queste creste tra gli anni Cinquanta e Settanta insieme a studenti e amici durante i suoi viaggi nei Beschidi orientali (compresa una celebre ascensione nell’agosto 1953). Per commemorare l’elezione papale e le soste in questi monti, nell’estate 1987 gli scout eressero sulla vetta l’attuale croce metallica, divenuta meta della celebre Via Crucis del Venerdì Santo.',
      artAndArchitecture:
        'Rilievo montano di flysch carpatico con praterie subalpine sommitali, passerelle lignee di protezione contro l’erosione e croce commemorativa di vetta del 1987.',
      visitExperience:
        'Escursione di media difficoltà ben segnalata (circa 2 ore e mezza di salita da Wołosate e 1 ora e mezza di discesa), ampliabile nel grandioso anello panoramico attraverso Krzemień, Halicz e Rozsypaniec.'
    },
    highlights: [
      {
        title: 'Vetta di Tarnica (1346 m) e Croce Papale',
        detail:
          'Dall’affilato cono terminale erboso, attrezzato con scale in legno antierosione nei tratti più ripidi, la vista domina l’intera corona carpatica dalla Połonina Caryńska fino ai monti ucraini oltre la valle del San.'
      },
      {
        title: 'Anello attraverso Halicz e Rozsypaniec',
        detail:
          'Gli escursionisti allenati possono proseguire dalla sella sotto Tarnica lungo il sentiero rosso sulla cresta spettacolare di Szeroki Wierch o verso i monti Krzemień (1335 m), Halicz (1333 m) e Rozsypaniec compiendo l’anello più celebrato dei Bieszczady in 6–7 ore.'
      },
      {
        title: 'Wołosate e scuderie di cavalli Huculi',
        detail:
          'Alla partenza del sentiero blu nel piccolo villaggio di Wołosate sopravvivono gli antichi pascoli dell’allevamento conservativo dei piccoli e robusti cavalli montani huculi, razza storica dei Carpazi Orientali.'
      }
    ],
    practical: {
      recommendedTime: '3,5–4 ore per andata/ritorno da Wołosate (6–7 ore per il grande anello via Halicz o Szeroki Wierch fino a Ustrzyki Górne)',
      locationAndAccess: 'Partenza da Wołosate (parcheggio a pagamento presso il centro di accoglienza BPN) oppure da Ustrzyki Górne tramite il sentiero rosso di Szeroki Wierch.',
      publicTransport: 'In stagione estiva minibus turistici ("busy") collegano Ustrzyki Górne e Wetlina con Wołosate; in bassa stagione il servizio verso Wołosate è molto scarso.',
      openingHoursNote: 'Accessibile tutto l’anno durante le ore diurne; in inverno richiede attrezzatura da neve (ciaspole/ramponcini) e attenzione al bollettino valanghe e vento forte. Verificare sul sito ufficiale.',
      ticketsNote: 'Occorre il biglietto giornaliero d’ingresso al Parco Nazionale dei Bieszczady acquistabile al varco di Wołosate o di Ustrzyki Górne o online. Verificare sul sito ufficiale.',
      officialSite: 'https://www.bdpn.pl',
      accessibility: 'Sentiero escursionistico di montagna con dislivello di circa 615 metri da Wołosate, scalini lignei irregolari e fango dopo le piogge; non adatto a persone con difficoltà motorie.',
      tips: 'Partire da Wołosate prima delle 8:00 nei mesi di luglio, agosto e ottobre per evitare i grandi affollamenti sui gradini stretti dell’ultimo tratto di vetta e portare almeno due litri d’acqua perché lungo la cresta non ci sono rifugi né sorgenti.',
      practicalSummary:
        'La salita a Tarnica si svolge interamente entro il Parco Nazionale dei Bieszczady ed è subordinata al pagamento del biglietto d’ingresso presso i caselli di Wołosate o Ustrzyki Górne. L’intero percorso è ben segnato e privo di difficoltà alpinistiche estreme, ma l’assenza di punti ristoro in quota richiede acqua e abbigliamento antivento propri. Tariffe, divieti per cani e condizioni invernali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il giorno del Venerdì Santo migliaia di fedeli partecipano tradizionalmente alla "Bieszczadzka Droga Krzyżowa", salendo a piedi da Wołosate fino alla croce di Tarnica spesso ancora tra la neve profonda d’aprile.',
      'La caratteristica croce di ferro sulla vetta fu trasportata in pezzi a spalla dagli escursionisti nel 1987 dopo essere stata benedetta per ricordare le escursioni giovanili di papa Wojtyła.'
    ]
  },
  {
    id: 'bieszc-bieszczady-lago-di-solina',
    cityId: 'bieszczady-sanok',
    voivodeshipId: 'precarpazia',
    nameIt: 'Bieszczady: Lago di Solina',
    namePl: 'Jezioro Solińskie',
    zone: 'Territorio regionale',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 49.3881,
    lon: 22.4494,
    description: {
      presentation:
        'Soprannominato affettuosamente il "Mare dei Bieszczady", il Lago di Solina (Jezioro Solińskie) è il più grande bacino idrico artificiale della Polonia per volume d’acqua e uno dei luoghi naturalistici e ricreativi più amati di tutto il Paese. Disteso tra le colline boscose delle valli del fiume San e del Solinka su oltre ventidue chilometri quadrati con una costa lunghissima e frastagliatissima a fiordi lunga più di centocinquanta chilometri, il lago affascina per il contrasto fra le acque verde-smeraldo e i profili verdi dei primi contrafforti dei Bieszczady. Punto focale del bacino è l’imponente diga di Solina — la più grande diga in calcestruzzo della Polonia, alta ottantadue metri e lunga oltre seicento — sopra il cui camminamento si passeggia godendo di vedute grandiose sul lago e sulla sottostante centrale idroelettrica. Dal 2022 una modernissima cabinovia panoramica PKL sorvola inoltre direttamente la diga collegando Plasza al monte Jawor e offrendo una torre panoramica vetrata di cinquanta metri.',
      historicalContext:
        'Progettata per domare le devastanti piene storiche del fiume San e produrre energia idroelettrica nella regione carpatica, la colossale diga a gravità fu costruita tra il 1960 e il 1968 con oltre settecentocinquantamila metri cubi di calcestruzzo. L’invaso delle acque nell’estate del 1968 sommerse per sempre i vecchi villaggi agricoli di Solina, Teleśnica Sanna, Horodek e części di Wołkowyja, costringendo al trasferimento circa tremila abitanti nelle nuove borgate costiere. Nel corso dei decenni Polańczyk (sulla penisola occidentale termale) e Solina sono diventate grandi centri per la vela ecologica senza motori a scoppio, il kayak e la pesca.',
      artAndArchitecture:
        'Ingegneria idroelettrica novecentesca (diga a gravità alta 82 m) inserita tra fiordi verdi montani, oggi affiancata dalla cabinovia panoramica PKL e dalla torre panoramica sul monte Jawor.',
      visitExperience:
        'Passeggiata panoramica sulla cresta della diga, traversata in cabinovia sopra le acque o gita in battello elettrico e barca a vela lungo le baie più solitarie.'
    },
    highlights: [
      {
        title: 'Diga monumentale e visita interna alle turbine',
        detail:
          'Oltre alla passeggiata gratuita lungo i seicentosessanta metri della sommità della diga, visite guidate organizzate conducono eccezionalmente all’interno dei cunicoli di calcestruzzo della diga stessa fino a ottanta metri sotto il livello del lago e nella sala delle grandi turbine.'
      },
      {
        title: 'Cabinovia PKL Solina e Torre panoramica sul Monte Jawor',
        detail:
          'Inaugurata nel 2022, la cabinovia panoramica di oltre un chilometro e mezzo attraversa in aria l’imboccatura del lago sopra la diga e sbarca sulla cima boscosa di Góra Jawor, dove una torre d’osservazione alta cinquanta metri offre passerelle vetrate vertiginose.'
      },
      {
        title: 'Penisola di Polańczyk e baie tranquille di Teleśnica e Zawóz',
        detail:
          'Sulla riva opposta alla diga si protende la località termale e velica di Polańczyk con spiagge balneabili, pontili di imbarco per crociere estive e accessi a baie calme per canoe lontane dalle folle.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore per diga e cabinovia (mezza giornata o giornata intera con crociera o vela)',
      locationAndAccess: 'Località Solina e Polańczyk a circa 35 km a sud-est di Sanok lungo la strada 895 e la DW894.',
      publicTransport: 'Autobus regionali e estivi da Sanok, Lesko e Rzeszów collegano regolarmente sia la zona di Solina (Zapora) sia la stazione termale di Polańczyk.',
      openingHoursNote: 'Il camminamento sulla diga è aperto tutto l’anno (di norma dalle ore mattutine fino alla sera); la cabinovia PKL, le visite interne nella diga e i battelli estivi operano secondo calendari stagionali con pause tecniche primaverili/autunnali. Verificare sul sito ufficiale.',
      ticketsNote: 'La passeggiata sopra la diga è gratuita; biglietti a pagamento richiesti per la cabinovia PKL + torre di Góra Jawor, per la visita guidata all’interno della centrale PGE e per le escursioni in battello. Verificare sul sito ufficiale.',
      officialSite: 'https://www.pkl.pl',
      accessibility: 'Il coronamento della diga è ampio, asfaltato e completamente accessibile; anche la cabinovia PKL e le principali aree della torre di Góra Jawor sono attrezzate per sedie a rotelle.',
      tips: 'Noleggiare una canoa o un kayak elettrico verso le baie meno urbanizzate di Olchowiec e Chrewt sul ramo orientale per scoprire il lato più silenzioso e selvaggio del lago.',
      practicalSummary:
        'Il camminamento sulla diga di Solina è accessibile gratuitamente tutto l’anno, mentre i tour all’interno dei corridoi della centrale idroelettrica richiedono prenotazione anticipata su turno fisso con documento d’identità. La cabinovia PKL opera quasi tutto l’anno salvo settimane di revisione tecnica in bassa stagione. Orari esatti, costi della cabinovia e disponibilità delle visite in diga sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Per proteggere la purezza ecologica delle acque di questo enorme bacino potabile e naturale, sul Lago di Solina vige la "zona del silenzio": sono rigorosamente vietati i motoscafi privati con motore a combustione, lasciando il lago alle vele, ai remi e ai motori elettrici.',
      'Durante i grandi abbassamenti stagionali del livello idrico, in alcune baie affiorano ancora vecchi resti murari e tratti di strade selciate dei villaggi sommersi nel 1968.'
    ]
  },
  {
    id: 'lancut-lezajsk-basilica-dell-annunciazione',
    cityId: 'lancut',
    voivodeshipId: 'precarpazia',
    nameIt: 'Leżajsk: Basilica dell\'Annunciazione',
    namePl: 'Bazylika Zwiastowania NMP',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 50.2673,
    lon: 22.4114,
    description: {
      presentation:
        'Situata nella pianura del fiume San circa trenta chilometri a nord-est di Łańcut, la grandiosa Basilica Minore dell’Annunciazione della Beata Vergine Maria annessa al santuario dei Padri Bernardini di Leżajsk è uno dei monumenti più splendidi del barocco polacco e gode di fama mondiale per il suo prodigioso organo storico del XVII secolo. Già da lontano la chiesa cattura lo sguardo con le sue maestose proporzioni manieriste-barocche, l’alta torre campanaria e le mura fortificate a feritoie che la proteggono come un vero santuario-fortezza. Varcando il portale, l’occhio rimane abbagliato dalla fastosità dell’interno a tre navate coperto da alte volte affrescate: l’altare maggiore barocco, gli splendidi stalli lignei intarsiati da fratelli laici bernardini con intarsi in ebano e avorio, le cappelle riccamente decorate e l’altare della venerata icona miracolosa di Nostra Signora della Consolazione di Leżajsk. Ma il vero re incontrastato della basilica è il monumentale complesso organistico seicentesco di Stanisław Studziński e Jan Głowiński, la cui cassa scultorea alta quindici metri si estende sull’intera parete d’ingresso e sulle arcate laterali con quasi seimila canne, angeli musicanti e timbri ineguagliati.',
      historicalContext:
        'La devozione mariana a Leżajsk nacque nel 1590 in seguito alle apparizioni della Vergine raccontate da un devoto bottaio locale, Tomasz Michałek, nel bosco fuori città. Nel 1608 i Bernardini presero in custodia il luogo santo costruendo tra il 1618 e il 1628 l’attuale maestosa basilica progettata dall’architetto Antonio Pellaccini (conosciuto in Polonia come Italus), difesa poco dopo da una poderosa cinta muraria a bastioni contro le incursioni cosacche e svedesi. Tra il 1680 e il 1693 i maestri organari Stanisław Studziński di Przeworsk e Jan Głowiński di Cracovia realizzarono lo spettacolare organo barocco a tre tastiere indipendenti. Nel 1928 papa Pio XI elevò la chiesa al rango di basilica minore e nel 2005 il complesso entrò tra i Monumenti Storici Nazionali della Polonia.',
      artAndArchitecture:
        'Basilica manierista-barocca di inizio Seicento progettata dall’italiano Antonio Pellaccini con imponenti stalli tarziati, volte dipinte e celebre prospetto organistico intagliato di 15 metri.',
      visitExperience:
        'Visita emozionante tra capolavori di ebanisteria e scultura barocca, coronata idealmente dall’ascolto delle brevi dimostrazioni musicali o dei concerti all’organo monumentale.'
    },
    highlights: [
      {
        title: 'Organo monumentale barocco del XVII secolo',
        detail:
          'Composto in realtà da tre organi collegati nella navata principale e nelle navatelle con cinquemilanovecentottanta canne, statue di re Davide, cherubini mobili e trombe orizzontali, vanta la più spettacolare cassa d’organo intagliata e dorata del Barocco centroeuropeo.'
      },
      {
        title: 'Stalli intarsiati del coro e altare della Madonna di Leżajsk',
        detail:
          'Lungo il presbiterio si ammirano stalli seicenteschi decorati con centinaia di scene bibliche e simboli in tarsie policrome di legni pregiati, mentre nella navata laterale sorge l’altare d’argento con l’icona mariana incoronata nel 1752.'
      },
      {
        title: 'Presentazioni organistiche e Festival Internazionale estivo',
        detail:
          'Da primavera ad autunno il santuario organizza brevi presentazioni dimostrative giornaliere su prenotazione o ad orari fissi oltre ai celebri concerti serali estivi di musica organistica e cameristica.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa per la basilica (più 30 minuti in caso di presentazione d’organo)',
      locationAndAccess: 'In Plac Mariacki 8 a Leżajsk, circa 50 km a nord-est di Rzeszów lungo la strada statale 77.',
      publicTransport: 'Treni regionali (es. linea Rzeszów–Stalowa Wola / Przeworsk) fino a Leżajsk e autobus da Rzeszów e Łańcut (circa 20 minuti a piedi dalla stazione al santuario).',
      openingHoursNote: 'Aperta tutti i giorni dall’alba alla sera per culto e visite fuori dalle funzioni liturgiche; le presentazioni sonore dell’organo avvengono in orari turistici estivi o per gruppi su prenotazione. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso alla Basilica è gratuito; un contributo modesto può essere richiesto per le dimostrazioni dedicate all’organo o per il contiguo Museo Provinciale dei Bernardini. Verificare sul sito ufficiale.',
      officialSite: 'https://bernardynilezajsk.pl',
      accessibility: 'Accesso diretto al piano della navata basilicale tramite ingresso laterale pianeggiante o rampa dal cortile murato.',
      tips: 'Verificare prima della partenza gli orari delle brevi audizioni organistiche pomeridiane o del Festival Estivo (giugno–agosto): ascoltare dal vivo le canne barocche di Leżajsk trasforma completamente la visita.',
      practicalSummary:
        'La Basilica dell’Annunciazione di Leżajsk accoglie gratuitamente pellegrini e visitatori tutti i giorni rispettando le pause durante le numerose messe parrocchiali. Le brevi esecuzioni dimostrative sullo storico organo seicentesco non sono garantite a tutte le ore per i singoli viaggiatori fuori stagione ma seguono calendari dedicati o richieste di gruppo. Orari delle celebrazioni e programma organistico vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il prospetto centrale e le due casse laterali dell’organo possono suonare sia indipendentemente come tre strumenti separati sia all’unisono dalla grande consolle superiore.',
      'Le mura fortificate a feritoie intorno alla basilica fecero di questo luogo nel 1656 e 1672 una fortezza rifugio capace di respingere gli eserciti tartari e svedesi.'
    ]
  },
  {
    id: 'lancut-lezajsk-monastero-dei-bernardini',
    cityId: 'lancut',
    voivodeshipId: 'precarpazia',
    nameIt: 'Leżajsk: Monastero dei Bernardini',
    namePl: 'Leżajsk: Monastero dei Bernardini',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso'],
    lat: 50.2675,
    lon: 22.412,
    description: {
      presentation:
        'Incorniciato entro una solida cinta muraria seicentesca dotata di bastioni d’angolo, porte fortificate e feritoie d’artiglieria che gli conferiscono l’aspetto di una cittadella sacra nella piana del fiume San, il Monastero dei Padri Bernardini di Leżajsk forma insieme alla contigua Basilica dell’Annunciazione un complesso conventuale monumentale e unitario dichiarato Monumento Storico Nazionale della Polonia. Attorno a un ampio chiostro quadrilatero voltato a crociera si dispongono l’antica ala residenziale dei frati, i vasti refettori conventuali, la biblioteca storica e il ricco Museo della Provincia dei Padri Bernardini (Muzeum Prowincji Ojców Bernardynów), allestito nelle sale storiche del convento. Oltre a custodire paramenti liturgici ricamati in filo d’oro dal Seicento all’Ottocento, ritratti di mecenati nobiliari e preziosi oggetti votivi legati al culto della Madonna di Leżajsk, il complesso conserva nel chiostro e nel giardino interno un’atmosfera francescana raccolta e di straordinaria serenità.',
      historicalContext:
        'Insediati nel 1608 su invito del vescovo di Przemyśl Maciej Pstrokoński e del re Sigismondo III Vasa per sostituire l’antica cappellania del luogo delle apparizioni, i Bernardini eressero tra il 1618 e il 1637 i bracci principali del convento e costruirono tra il 1650 e il 1670 l’imponente sistema di mura difensive bastionate con la collaborazione dello starosta reale Łukasz Opaliński. La fortezza conventuale resistette alle incursioni svedesi del 1656 e a quelle tartare del 1672, divenendo al tempo stesso un attivissimo centro scolastico, filosofico e artistico con un proprio laboratorio permanente di intaglio e tarsia lignei che lavorò per decenni agli arredi del complesso.',
      artAndArchitecture:
        'Complesso monastico barocco fortificato a quadrilatero con bastioni angolari in laterizio, torre dell’orologio, chiostro voltato, giardini recintati e sale museali conventuali.',
      visitExperience:
        'Passeggiata tranquilla attraverso i cortili cintati, il chiostro e il Museo Provinciale dei Bernardini subito a lato della basilica dell’Annunciazione.'
    },
    highlights: [
      {
        title: 'Mura difensive bastionate e Cortile delle Torri',
        detail:
          'Tutt’attorno al convento e alla basilica corre la spettacolare cintura muraria seicentesca con quattro torri e bastioni poligonali percorribile all’esterno attraverso i giardini e le cappelle della Via Crucis.'
      },
      {
        title: 'Museo della Provincia dei Padri Bernardini',
        detail:
          'Ospitato negli spazi storici conventuali, espone rari codici miniati, calici barocchi sbalzati, pianete ricamate e un’importante sezione dedicata ai missionari francescani e alla storia delle apparizioni di Leżajsk.'
      },
      {
        title: 'Chiostro monastico e Galleria Storica',
        detail:
          'I corridoi adiacenti alla navata settentrionale della chiesa conservano grandi tele storiche settecentesche, lapidi votive dei benefattori Opaliński e Potocki e affacci suggestivi sul giardino interno claustrale.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti in abbinamento alla Basilica dell’Annunciazione',
      locationAndAccess: 'Annesso alla Basilica in Plac Mariacki 8 a Leżajsk.',
      publicTransport: 'Collegato dalla stazione di Leżajsk tramite una passeggiata di 20 minuti o corse urbane locali.',
      openingHoursNote: 'I cortili esterni tra le mura e l’accesso al chiostro pubblico seguono gli orari del santuario; il Museo dei Bernardini osserva orari specifici (generalmente su richiesta o fasce ridotte nei giorni feriali e domenicali). Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso ai cortili e alle mura esterne è gratuito; il Museo conventuale dei Bernardini prevede un modesto biglietto o offerta concordata. Verificare sul sito ufficiale.',
      officialSite: 'https://bernardynilezajsk.pl',
      accessibility: 'Il piazzale tra le porte fortificate e gran parte del pianterreno del chiostro sono percorribili agevolmente su fondo lastricato.',
      tips: 'Chiedere alla portineria o all’ufficio pellegrini accanto alla chiesa per concordare la visita al Museo dei Bernardini se si arriva in un giorno feriale fuori dall’orario di punta.',
      practicalSummary:
        'Il Monastero dei Bernardini di Leżajsk è una comunità religiosa tuttora attiva: gli spazi aperti entro le mura bastionate e il parco devozionale si visitano gratuitamente tutti i giorni, mentre il Museo della Provincia dei Padri Bernardini e le aree storiche interne del chiostro aprono in fasce orarie stabilite o su accordo previo con la custodia. Orari precisi sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'A differenza di molti altri grandi conventi polacchi chiusi o confiscati sotto gli zar o sotto l’Impero asburgico, quello di Leżajsk continuò quasi ininterrottamente la propria vita monastica dal 1608 a oggi.',
      'La stessa cittadina di Leżajsk è inoltre meta veneratissima dagli ebrei chassidici di tutto il mondo per la tomba (Ohel) del celebre maestro Elimelech Weisblum di Lizhensk nel cimitero ebraico locale.'
    ]
  }
];
