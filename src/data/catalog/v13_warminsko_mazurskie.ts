import { Place } from '../../types/guide';

export const PLACES_V13: Place[] = [
  // ============================================================================
  // WARMIŃSKO-MAZURSKIE (VARMIA-MASURIA) — OLSZTYN, GIŻYCKO, MIKOŁAJKI, KĘTRZYN, ELBLĄG, MRĄGOWO (14 luoghi)
  // ============================================================================
  {
    id: 'olsztyn-castello',
    cityId: 'olsztyn',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Olsztyn: Castello dei capitoli',
    namePl: 'Zamek Kapituły Warmińskiej',
    zone: 'Centro Storico di Olsztyn',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 53.7793,
    lon: 20.4737,
    description: {
      presentation:
        'Adagiato sopra un’ansa verdeggiante del fiume Łyna a ridosso del centro storico di Olsztyn, il Castello del Capitolo di Varmia (Zamek Kapituły Warmińskiej) è il monumento medievale più illustre del capoluogo della Varmia-Masuria e conserva l’unica testimonianza muraria al mondo realizzata direttamente dalle mani di Niccolò Copernico. Edificato nel Trecento come sede fortificata in mattoni rossi degli amministratori ecclesiastici della regione, il castello sfoggia ancora l’alta torre cilindrica su basamento quadrato, l’ala nord con il luminoso chiostro gotico a volte a diamante e cristallo e le mura affacciate sul parco Podzamcze. Nel Museo della Varmia e Masuria ospitato all’interno delle sale gotiche, sulla parete del loggiato davanti alle camere di residenza, si osserva la celeberrima tavola astronomica tracciata a gesso e grafite dallo stesso Copernico nel 1517 per calcolare l’equinozio di primavera e la riforma del calendario.',
      historicalContext:
        'Eretto a partire dal 1346–1353 dal Capitolo della Cattedrale di Varmia sul confine meridionale dei propri territori, fu ampliato nel Quattrocento e rafforzato all’inizio del XVI secolo. Tra il 1516 e il 1521 Niccolò Copernico vi risiedette come amministratore generale dei beni capitolari, organizzando con successo nel 1520–1521 la difesa della città dall’assedio dei Cavalieri Teutonici. Divenuto sede museale nel 1945, ospita il principale museo storico-artistico della regione.',
      artAndArchitecture:
        'Castello gotico baltico in mattoni rossi a due ali racchiudenti un cortile rettangolare con loggiato ad archi ogivali, volte a stella e rare volte a cristallo (kryształowe) di primo Cinquecento nell’ala meridionale, dominato dal mastio alto quaranta metri.',
      visitExperience:
        'Visita affascinante tra le sale gotiche ricche di icone, sculture lignee della Varmia, ritratti storici, l’autentica tavola astronomica copernicana sul muro del chiostro e la salita sul mastio panoramico.'
    },
    highlights: [
      {
        title: 'La Tavola Astronomica Originale di Niccolò Copernico',
        detail:
          'Protetta da vetro sulla parete nord del loggiato al primo piano, questa meridiana sperimentale tracciata attorno al 1517 dall’astronomo serviva a determinare l’esatto momento dell’equinozio mediante il riflesso di un piccolo specchio solare.'
      },
      {
        title: 'Sale Gotiche a Volte a Stella e Collezione del Museo della Varmia e Masuria',
        detail:
          'Oltre alla sezione dedicata a Copernico (che comprende un rarissimo incunabolo medico con sue note autografe), le sale presentano arte sacra gotica della Varmia, maioliche e mobili tradizionali masuriani.'
      },
      {
        title: 'Torre del Castello e Parco Podzamcze sulla Łyna',
        detail:
          'Salendo sulla torre quadrangolare-cilindrica si abbracciano i tetti rossi della Città Vecchia e i ponti ottocenteschi in mattoni sulla gola del fiume Łyna.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Zamkowa 2, all’estremità nord-occidentale del centro storico di Olsztyn.',
      publicTransport: '15–20 minuti a piedi dalla stazione centrale Olsztyn Główny (o brevi autobus urbani / tram fino a Wysoka Brama).',
      openingHoursNote: 'Aperto di norma da martedì a domenica (chiuso il lunedì, con orari ridotti fuori stagione). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso al museo del castello con supplemento opzionale per la salita in torre; ingresso gratuito al solo cortile in alcune fasce o giornate dedicate. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.olsztyn.pl',
      accessibility: 'Il cortile lastricato e parte delle sale al piano terreno sono accessibili; le camere copernicane al primo piano e la torre presentano scale storiche.',
      tips: 'Avvicinarsi con attenzione alla tavola astronomica di Copernico sulla parete del corridoio per notare le linee iperboliche dei giorni attorno all’equinozio incise nell’intonaco cinquecentesco.',
      practicalSummary:
        'Il Castello dei Capitoli di Olsztyn sorge ai margini della Città Vecchia a quindici minuti a piedi dalla stazione centrale ed è chiuso in genere il lunedì. Controllare orari aggiornati, accessibilità alla torre e biglietti sul sito del Museo della Varmia e Masuria.'
    },
    curiosities: [
      'Durante l’assedio teutonico del 1521 Copernico non si limitò ai calcoli astronomici: diresse personalmente l’approvvigionamento alimentare e difese le mura di Olsztyn con successo fino alla tregua.',
      'Nel cortile del castello riposa anche una misteriosa statua in pietra antropomorfa nota come "baba pruska", lasciata dalle antiche popolazioni baltiche dei Prussi prima della cristianizzazione medievale.'
    ],
    nearbyPlaceIds: ['olsztyn-cattedrale-di-san-giacomo', 'olsztyn-lago-ukiel', 'frombork-cattedrale']
  },
  {
    id: 'olsztyn-cattedrale-di-san-giacomo',
    cityId: 'olsztyn',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Olsztyn: Cattedrale di San Giacomo',
    namePl: 'Bazylika św. Jakuba',
    zone: 'Centro Storico di Olsztyn',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso'],
    lat: 53.7764,
    lon: 20.4769,
    description: {
      presentation:
        'Incastonata tra i vicoli della Città Vecchia a pochi minuti a piedi dal Municipio Vecchio e dall’Alta Porta, la Concattedrale Basilica minore di San Giacomo Apostolo (Bazylika konkatedralna św. Jakuba) costituisce il fulcro religioso e architettonico tardomedievale di Olsztyn. Riconoscibile a grande distanza per la possente torre occidentale alta sessantatré metri completata alla fine del Cinquecento con il caratteristico coronamento in mattoni e guglia ramata, questa imponente chiesa gotica a sala colpisce all’interno per la maestosità delle tre navate di identica altezza coperte da splendide volte a rete e a stella. La luce filtrata dalle alte finestre ogivali mette in risalto la calda tessitura laterizia delle arcate, l’antico coro con tabernacolo rinascimentale in pietra arenaria e un organo di grande fama acustica protagonista degli appuntamenti musicali estivi della Varmia.',
      historicalContext:
        'Iniziata nella seconda metà del Trecento poco dopo la fondazione della città (1353) e terminata nel corso del XV secolo, ricevette la massiccia torre campanaria occidentale alla fine del XVI secolo al posto della precedente guglia lignea crollata. Durante le guerre napoleoniche del 1807 l’edificio fu utilizzato dalle truppe francesi come prigione di guerra, perdendo parte degli arredi lignei poi sostituiti nell’Ottocento. Elevata al rango di concattedrale dell’Arcidiocesi di Varmia nel 1972 e visitata da Giovanni Paolo II nel 1991, fu insignita del titolo di basilica minore nel 2004.',
      artAndArchitecture:
        'Chiesa gotica baltica a sala (Hallenkirche) in mattoni rossi a tre navate coperte da volte a rete e a cristallo nel vestibolo settentrionale, torre massiccia tardo-cinquecentesca con nicchie cieche gotiche.',
      visitExperience:
        'Sosta raccolta nel centro storico di Olsztyn tra le alte arcate laterizie e le lapidi storiche, molto suggestiva anche in occasione dei concerti serali estivi di musica organistica.'
    },
    highlights: [
      {
        title: 'Volte a Rete della Navata e Volte a Cristallo dell’Atrio',
        detail:
          'Nel vestibolo d’ingresso e lungo le tre alte navate si possono ammirare le geometrie virtuosistiche delle nervature tardogotiche in laterizio tipiche dell’architettura prussiana del tardo Quattrocento.'
      },
      {
        title: 'Tabernacolo Rinascimentale del 1595 e Trittico Gotico',
        detail:
          'Nel presbiterio spicca il raffinato tabernacolo scultoreo tardo-rinascimentale accanto all’altar maggiore neogotico e alle preziose testimonianze superstiti di pittura e oreficeria sacra.'
      },
      {
        title: 'L’Organo Storico e le Celebrazioni di San Giacomo',
        detail:
          'Inserita lungo il Cammino Polacco di San Giacomo, la basilica ospita ogni estate i Concerti d’Organo di Olsztyn valorizzati dall’acustica eccezionale dell’alta aula in mattoni.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti',
      locationAndAccess: 'Ulica Staszica 5, nel settore sud-orientale dello Stare Miasto di Olsztyn.',
      publicTransport: '15–20 minuti a piedi dalla stazione ferroviaria Olsztyn Główny oppure tram fino a Stare Miasto / Wysoka Brama.',
      openingHoursNote: 'Aperta di norma quotidianamente per la visita silenziosa negli orari di apertura diurna al di fuori delle celebrazioni liturgiche. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso libero e gratuito.',
      officialSite: 'https://katedra.olsztyn.pl',
      accessibility: 'Accesso comodo alla navata dal portale principale praticamente a raso rispetto al lastricato cittadino.',
      tips: 'Proseguire dopo la visita sulla vicina piazza dello Stary Rynek per osservare la statua di Copernico seduto sulla panchina presso il fossato del castello e attraversare la trecentesca Wysoka Brama (Porta Alta).',
      practicalSummary:
        'La Cattedrale di San Giacomo si trova nel cuore dello Stare Miasto di Olsztyn ed è visitabile gratuitamente ogni giorno fuori dagli orari delle messe.'
    },
    curiosities: [
      'Nell’inverno del 1807 i soldati prigionieri rinchiusi dentro la chiesa dall’esercito di Napoleone bruciarono i banchi e molte sculture lignee per scaldarsi dal freddo gelido della Varmia.'
    ],
    nearbyPlaceIds: ['olsztyn-castello', 'olsztyn-lago-ukiel']
  },
  {
    id: 'olsztyn-lago-ukiel',
    cityId: 'olsztyn',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Olsztyn: Lago Ukiel',
    namePl: 'Jezioro Ukiel',
    zone: 'Centro Storico di Olsztyn',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 53.7812,
    lon: 20.4352,
    description: {
      presentation:
        'Olsztyn è una rara città capoluogo interamente abbracciata da foreste e specchi d’acqua — ben quindici laghi entro i confini comunali — e il maggiore tra questi, il grande Lago Ukiel (noto anche come Jezioro Krzywe, "il Lago Storto" per le sue quattro lunghe insenature ramificate), lambisce direttamente la periferia occidentale a dieci minuti dal centro storico. Riqualificato con lungimiranza attraverso un’ampia fascia ricreativa contemporanea (Centrum Rekreacyjno-Sportowe Ukiel), il lungolago alterna lunghe passerelle panoramiche in legno sull’acqua, spiagge cittadine sabbiose, pontili per barche a vela, piste ciclabili ombreggiate dai pini e zone naturalistiche silenziose lungo le baie più riparate. È il luogo ideale per vivere la dimensione più quotidiana e balneare della Varmia senza allontanarsi dalla città.',
      historicalContext:
        'Formato dal ritiro dei ghiacciai baltici in un complesso intreccio di canali morenici, il Lago Ukiel ha conosciuto nell’Ottocento i primi stabilimenti balneari cittadini e, tra il 2014 e il 2015, un vasto intervento di architettura paesaggistica contemporanea insignito di premi nazionali per l’armonia delle sue strutture in legno e cemento con il paesaggio lacustre.',
      artAndArchitecture:
        'Ampio bacino post-glaciale di oltre quattrocento ettari dotato di lungolago moderno in legno naturale, piattaforme di osservazione, passeggiata ciclabile e centro nautico municipale.',
      visitExperience:
        'Passeggiata distesa sui pontili galleggianti della Plaża Miejska al tramonto, noleggio estivo di kayak o pedalò tra le baie boschive e sosta rilassante ai caffè affacciati sull’acqua.'
    },
    highlights: [
      {
        title: 'Plaża Miejska e Passerelle Panoramiche sull’Acqua',
        detail:
          'La spiaggia urbana principale sul braccio orientale del lago sfoggia grandi pontili sinuosi in legno chiaro, altalene sull’acqua e terrazze solarium frequentatissime nei mesi miti.'
      },
      {
        title: 'Sentieri Boschivi attorno alle Baie e Kayak',
        detail:
          'Allontanandosi appena dalla spiaggia principale si entra in sentieri silenziosi tra pini e betulle lungo le rive frastagliate, ideali per uscite in canoa, SUP o bicicletta.'
      },
      {
        title: 'Tratto di Bosco Urbano e Piste Ciclabili verso Gutkowo',
        detail:
          'Una rete continua di piste ciclabili collega il lago ai parchi fluviali del centro di Olsztyn e alle penisole selvagge sul versante settentrionale.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (o mezza giornata di relax estivo)',
      locationAndAccess: 'Ulica Kapitańska 23 (Plaża Miejska) sul versante occidentale di Olsztyn, circa 2,5 km dal centro storico.',
      publicTransport: 'Autobus urbani frequenti dal centro di Olsztyn e dalla stazione ferroviaria fino alla fermata Plaża Miejska / Jezioro Ukiel (ca. 10 min).',
      openingHoursNote: 'Il lungolago e i percorsi attorno al bacino sono sempre aperti 24 ore su 24 tutto l’anno (noleggio attrezzature nautiche e sorveglianza balneare nei mesi estivi). Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso completamente gratuito alle spiagge pubbliche, ai pontili e ai sentieri; a pagamento eventuale noleggio di kayak, barche o sdraio.',
      officialSite: 'https://ukiel.olsztyn.eu',
      accessibility: 'Il complesso della Plaża Miejska dispone di passerelle ampie, viali asfaltati lungo la riva e percorsi privi di gradini verso le piattaforme sul lago.',
      tips: 'Raggiungere le passerelle in legno circa mezz’ora prima del tramonto, quando il vento cala e l’acqua scura delle baie riflette i colori del cielo e le sagome dei pini.',
      practicalSummary:
        'Il Lago Ukiel si trova a pochi minuti di bus dal centro di Olsztyn ed è aperto gratuitamente tutto l’anno con comode passerelle lungolago e spiagge urbane.'
    },
    curiosities: [
      'Il soprannome popolare "Jezioro Krzywe" (Lago Storto) nasce dalla sua sagoma articolatissima a quattro lunghi rami orientati in direzioni diverse che sviluppano oltre ventidue chilometri di litorale.'
    ],
    nearbyPlaceIds: ['olsztyn-castello', 'olsztyn-cattedrale-di-san-giacomo', 'masuria-grandi-laghi']
  },
  {
    id: 'masuria-gizycko-fortezza-di-boyen',
    cityId: 'masuria-laghi',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Giżycko: Fortezza di Boyen',
    namePl: 'Twierdza Boyen',
    zone: 'Giżycko e Laghi Settentrionali della Masuria',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 54.0342,
    lon: 21.7511,
    description: {
      presentation:
        'Incastonata strategicamente sullo stretto istmo di terra che separa i grandi laghi Niegocin e Kisajno a ovest di Giżycko, la Fortezza di Boyen (Twierdza Boyen) è una delle opere fortificate ottocentesche a pianta stellare meglio conservate dell’Europa centrale. Eretta a metà del XIX secolo per sbarrare l’accesso militare attraverso il cuore della Terra dei Laghi Masuri, occupa oltre cento ettari immersi nel bosco dentro una possente cinta muraria esagonale in mattoni rossi lunga più di due chilometri, difesa da sei grandi bastioni, fossati profondi, caponiere di fiancheggiamento, porte monumentali e vaste casematte voltate. Oggi un suggestivo itinerario segnalato guida tra le polveriere, il laboratorio d’armi, la colombaia militare per piccioni viaggiatori e l’anfiteatro ricavato nell’antico cortile, svelando i segreti ingegneristici di una piazzaforte che resistette anche agli assalti russi del 1914.',
      historicalContext:
        'Costruita tra il 1844 e il 1856 per volontà del re Federico Guglielmo IV su impulso del generale prussiano Hermann von Boyen — da cui prese il nome — per controllare l’unico passaggio terrestre tra i grandi laghi masuri orientali e occidentali, la fortezza svolse un ruolo chiave all’inizio della Prima guerra mondiale durante la campagna dei Laghi Masuri nel 1914–1915, bloccando l’avanzata russa verso l’interno della Prussia Orientale. Poco danneggiata nei due conflitti mondiali, è oggi museo civico e parco storico.',
      artAndArchitecture:
        'Grande fortezza poligonale a stella esagonale ottocentesca di scuola neoprussiana con muro alla Carnot in mattoni, bastioni intitolati a simboli militari (Schwert, Recht, Licht, Leopold, Hermann, Ludwig), porte fortificate (Porta di Giżycko, Porta di Kętrzyn, Porta d’Acqua) e caserme interne.',
      visitExperience:
        'Camminata affascinante di un paio d’ore nel silenzio boscoso lungo i bastioni erbosi e dentro le fresche gallerie sotterranee in laterizio, molto gradita anche alle famiglie e agli appassionati di storia militare.'
    },
    highlights: [
      {
        title: 'La Cinta Stellare, il Muro alla Carnot e la Porta di Giżycko',
        detail:
          'Oltrepassato il ponte sull’ampio fossato e il portale monumentale in mattoni con archi a tutto sesto, si segue il cammino completo sopra i sei bastioni e lungo le gallerie perimetrali dotate di feritoie per fucilieri.'
      },
      {
        title: 'Laboratorio d’Armi, Polveriere e Museo della Fortezza',
        detail:
          'Negli edifici interni restaurati sono allestite mostre storiche su armi, uniformi d’epoca, storia militare della Prima guerra mondiale in Masuria e sulla guarnigione della fortezza.'
      },
      {
        title: 'La Stazione dei Piccioni Viaggiatori e le Sale Sotterranee',
        detail:
          'Una curiosa sezione ricorda il celebre allevamento militare ottocentesco e primo-novecentesco di piccioni viaggiatori utilizzati per inviare dispacci durante gli assedi del 1914.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2,5 ore',
      locationAndAccess: 'Ulica Turystyczna 1, a circa 1,5 km a ovest dal centro e dal canale Łuczański di Giżycko.',
      publicTransport: '20 minuti a piedi dalla stazione ferroviaria di Giżycko seguendo la passeggiata lungo il canale fino al ponte rotante e poi lungo Aleja Wojska Polskiego.',
      openingHoursNote: 'Aperta tutto l’anno quotidianamente (con orari prolungati nella stagione estiva maggio–settembre e chiusura anticipata nel pomeriggio in inverno). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto (eventuale guida a pagamento su prenotazione). Verificare sul sito ufficiale.',
      officialSite: 'https://twierdza.gizycko.pl',
      accessibility: 'I sentieri centrali asfaltati o in ghiaia compatta dentro la fortezza sono abbastanza agevoli; la salita sui terrapieni dei bastioni e l’accesso alle caponiere laterali presentano gradini e pendenze naturali.',
      tips: 'Indossare scarpe chiuse comode e portare una felpa leggera anche in estate: dentro le casematte e nelle gallerie in mattoni l’umidità mantiene temperature fresche tutto l’anno.',
      practicalSummary:
        'La Fortezza di Boyen sorge sull’istmo occidentale di Giżycko a venti minuti a piedi dalla stazione ferroviaria ed è aperta tutti i giorni dell’anno. Controllare orari stagionali e tariffe sul sito ufficiale.'
    },
    curiosities: [
      'Durante l’assedio del 1914 i difensori prussiani comunicarono con l’esterno proprio grazie ai piccioni viaggiatori allevati nella fortezza quando le linee telegrafiche vennero interrotte.',
      'La fortezza possedeva persino una grande stalla, un forno capace di cuocere migliaia di pagnotte al giorno e pozzi artesiani autonomi per resistere mesi in isolamento.'
    ],
    nearbyPlaceIds: ['masuria-gizycko-ponte-rotante', 'masuria-gizycko-lago-niegocin', 'masuria-ketrzyn-wilczy-szaniec']
  },
  {
    id: 'masuria-gizycko-lago-niegocin',
    cityId: 'masuria-laghi',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Giżycko: Lago Niegocin',
    namePl: 'Jezioro Niegocin',
    zone: 'Giżycko e Laghi Settentrionali della Masuria',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 54.0068,
    lon: 21.7712,
    description: {
      presentation:
        'Terzo lago più esteso della Terra dei Laghi Masuri con oltre ventisei chilometri quadrati di superficie cristallina, il Lago Niegocin bagna direttamente il lungolago meridionale di Giżycko formando il vero crocevia nautico della "capitale della vela polacca". Da ogni banchina dell’Ekomarina moderna, lungo la passerella panoramica sopra la spiaggia cittadina e dal molo ottocentesco proteso nel bacino, lo sguardo abbraccia decine di vele bianche spiegate al vento che solcano l’orizzonte blu incorniciato da canneti, foreste di pini e piccole isole verdi. Dal molo di Giżycko partono nei mesi caldi i grandi battelli bianchi della navigazione turistica ("Żegluga Mazurska") diretti a sud verso Mikołajki attraversando tutta la collana dei laghi e dei canali interni.',
      historicalContext:
        'Formatosi nell’ultimo periodo glaciale lungo l’antico asse delle vie d’acqua tra l’area di Węgorzewo e quella di Ruciane-Nida, il Niegocin venne collegato stabilmente ai laghi settentrionali (Mamry e Kisajno) tramite il Canale di Giżycko/Łuczański nella seconda metà del XVIII secolo, diventando nell’Ottocento e soprattutto dal Novecento il centro della navigazione a vapore, della vela sportiva e dell’escursionismo acquatico in Masuria.',
      artAndArchitecture:
        'Grande bacino glaciale con porto turistico Ekomarina, spiaggia municipale attrezzata, lunga passerella panoramica sull’acqua (Molo w Giżycku) e imbarcaderi di collegamento al Canale Łuczański.',
      visitExperience:
        'Immersione piena nella vita di mare dolce della Masuria: passeggiata serale lungo il molo sopra il Niegocin, gita in battello fino a Mikołajki oppure uscita in kayak, barca a vela o catamarano.'
    },
    highlights: [
      {
        title: 'Molo e Lungolago di Giżycko (Ekomarina)',
        detail:
          'Una lunga passerella pedonale in cemento e acciaio sopra le onde permette di osservare le regate estive e le manovre delle imbarcazioni in entrata nel canale.'
      },
      {
        title: 'Navigazione sul Circuito dei Grandi Laghi verso Mikołajki',
        detail:
          'Da qui i battelli turistici attraversano il canale e scendono verso i laghi Boczne, Jagodne, Szymoneckie e Tałty fino al cuore di Mikołajki.'
      },
      {
        title: 'Rive Boschive di Wilkasy e Penisole Naturali',
        detail:
          'Sul lato occidentale del bacino e verso Wilkasy si susseguono calette tranquille, canneti ricchi di uccelli acquatici (svassi, cigni, aironi e falchi pescatori) e piccoli approdi immersi nei pini.'
      }
    ],
    practical: {
      recommendedTime: '1,5–3 ore (o intera giornata se combinato con escursione in battello o barca a vela)',
      locationAndAccess: 'Sul lato sud del centro cittadino di Giżycko (zona Aleja Wojska Polskiego, ul. Kolejowa e Ekomarina).',
      publicTransport: 'Appena 5 minuti a piedi attraverso il sottopasso ferroviario dalla stazione di Giżycko.',
      openingHoursNote: 'Il lungolago, il molo e le rive sono sempre accessibili; i battelli della Żegluga Mazurska e i noleggi nautici operano di norma da maggio a settembre/ottobre. Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso libero e gratuito al lungolago, al molo e alla spiaggia pubblica; crociere in battello e noleggi nautici a pagamento.',
      officialSite: 'https://gizycko.pl',
      accessibility: 'Il lungolago, la promenade attorno all’Ekomarina e l’ampio molo principale sono interamente piani e privi di barriere.',
      tips: 'Verificare al porto presso la stazione ferroviaria gli orari dei battelli di linea verso Mikołajki o il giro panoramico attorno al Lago Kisajno (isola dei cormorani) per godere della Masuria direttamente dall’acqua.',
      practicalSummary:
        'Il Lago Niegocin lambisce il centro e la stazione ferroviaria di Giżycko con molo e spiagge gratuite accessibili tutto l’anno; per le crociere estive verso Mikołajki verificare partenze e biglietti presso l’imbarcadero locale o sul sito cittadino.'
    },
    curiosities: [
      'A causa delle grandi dimensioni e della forza dei venti sui bacini aperti, nei periodi estivi sul Lago Niegocin e sui vicini Mamry e Śniardwy può alzarsi un’onda ripida che impegna seriamente anche i velisti esperti.'
    ],
    nearbyPlaceIds: ['masuria-gizycko-ponte-rotante', 'masuria-gizycko-fortezza-di-boyen', 'masuria-grandi-laghi']
  },
  {
    id: 'masuria-gizycko-ponte-rotante',
    cityId: 'masuria-laghi',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Giżycko: Ponte rotante',
    namePl: 'Most obrotowy',
    zone: 'Giżycko e Laghi Settentrionali della Masuria',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 54.0365,
    lon: 21.7634,
    description: {
      presentation:
        'Lungo la strada storica che unisce il centro cittadino di Giżycko alla Fortezza di Boyen scavalcando il Canale Łuczański (che mette in comunicazione il Lago Niegocin con il Lago Kisajno), si incontra un autentico gioiello ottocentesco di ingegneria meccanica tuttora perfettamente funzionante: il Ponte Rotante di Giżycko (Most obrotowy). Costruito alla fine del XIX secolo e lungo oltre venti metri per un peso complessivo di circa cento tonnellate, questo ponte metallico a traliccio non si alza in verticale come i comuni ponti levatoi, bensì ruota orizzontalmente di novanta gradi disponendosi parallelo alla banchina per lasciar passare le grandi barche a vela ad albero alto dirette tra i laghi del nord e del sud. La particolarità più straordinaria? L’intera manovra dell’enorme campata d’acciaio viene azionata a mano da un solo manovratore grazie a un geniale sistema di ingranaggi e contrappesi calibrati.',
      historicalContext:
        'Costruito nel 1898 dalla ditta meccanica Beuchelt & Co. di Zielona Góra per collegare comodamente la città con la vicina Fortezza di Boyen superando il trafficato Canale Łuczański, il ponte fu minato nel 1945 durante la ritirata ma riparato e rimesso in esercizio negli anni Sessanta (e completamente restaurato negli ultimi anni, conservando il meccanismo manuale originario).',
      artAndArchitecture:
        'Ponte mobile storico ottocentesco a travatura reticolare metallica ruotante su perno decentrato dotato di sistema manuale a cremagliera e ruote dentate di demoltiplicazione.',
      visitExperience:
        'Spettacolo affascinante per grandi e piccini quando, negli orari prefissati della stagione estiva, le sbarre si abbassano per il traffico stradale e l’addetto fa ruotare a forza di braccia l’intero ponte davanti alla fila di yacht in attesa sul canale.'
    },
    highlights: [
      {
        title: 'La Rotazione Manuale a Novanta Gradi della Campata da 100 Tonnellate',
        detail:
          'Osservare da vicino i vecchi ingranaggi scoperti e il manovratore che in pochi minuti sposta lateralmente un’intera carreggiata stradale in acciaio è una lezione vivente di meccanica d’epoca.'
      },
      {
        title: 'Il Canale Łuczański e la Sfilata delle Barche a Vela',
        detail:
          'Appena il ponte ruota parallelamente alla sponda, decine di yacht, catamarani e motoscafi sfilano ordinatamente uno dietro l’altro lungo il canale alberato verso il Lago Kisajno o il Niegocin.'
      },
      {
        title: 'Vicinanza al Castello Teutonico (oggi Hotel St. Bruno) sul Canale',
        detail:
          'Proprio a ridosso del ponte sorge l’ala storica superstite dell’antico castello teutonico trecentesco di Lötzen, oggi integrata in una struttura ricettiva lungo la riva.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti (sincronizzati con un orario di apertura del canale)',
      locationAndAccess: 'Ulica Moniuszki sul Canale Łuczański a Giżycko, lungo la strada verso la Fortezza di Boyen.',
      publicTransport: '10–12 minuti a piedi dal centro storico e dalla stazione ferroviaria di Giżycko.',
      openingHoursNote: 'Il ponte è sempre percorribile a piedi nei momenti di chiusura al traffico acqueo; le aperture rotanti per il passaggio delle imbarcazioni seguono precise finestre orarie giornaliere da maggio a settembre/ottobre. Verificare gli orari ufficiali esposti sul posto e sul sito di Giżycko.',
      ticketsNote: 'Osservazione e passaggio pedonale interamente gratuiti.',
      officialSite: 'https://gizycko.pl',
      accessibility: 'Banchina laterale piana e comoda per assistere alle manovre senza alcun impedimento.',
      tips: 'Controllare la tabella degli orari estivi di apertura del ponte (affissa su entrambi i lati e online sul portale turistico di Giżycko) per trovarsi sulla sponda cinque minuti prima del suono della campanella d’avviso.',
      practicalSummary:
        'Il Ponte Rotante sul Canale Łuczański si trova a dieci minuti a piedi dalla stazione di Giżycko. L’osservazione è gratuita e le scenografiche aperture manuali per le barche a vela si svolgono a orari fissi dalla tarda primavera a inizio autunno (tabella sul sito cittadino).'
    },
    curiosities: [
      'Il perno di rotazione si trova decentrato presso una sola sponda grazie a un bilanciamento calcolato al millimetro: è per questo motivo che un singolo uomo riesce a spostare a mano cento tonnellate d’acciaio.'
    ],
    nearbyPlaceIds: ['masuria-gizycko-fortezza-di-boyen', 'masuria-gizycko-lago-niegocin', 'masuria-grandi-laghi']
  },
  {
    id: 'masuria-grandi-laghi',
    cityId: 'masuria-laghi',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Mikołajki: Laghi masuri',
    namePl: 'Jeziora Mazurskie',
    zone: 'Mikołajki e Cuore dei Grandi Laghi',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 53.7995,
    lon: 21.5712,
    description: {
      presentation:
        'Incastonata nello stretto passaggio tra il Lago Mikołajskie e il lungo Lago Tałty e affacciata subito a sud-est sulla sconfinata distesa azzurra dello Śniardwy — il più vasto lago naturale di tutta la Polonia, spesso chiamato "il Mare Masuriano" — Mikołajki è la regina estiva della Terra dei Grandi Laghi Masuri (Kraina Wielkich Jezior Mazurskich). Tutto qui ruota attorno all’acqua: la vivace passeggiata portuaria di Wioska Żeglarska pullula di alberi di barche a vela, pontili in legno, caffè e imbarcaderi bianchi, mentre subito fuori dall’abitato si distendono oltre venti chilometri di canali boscosi, laghi collegati (Bełdany, Łuknajno, Warnołty) e isole silenziose abitate da cigni reali, aironi cenerini, gru e aquile di mare. Esplorare questi laghi in battello, barca elettrica silenziosa o kayak significa immergersi in uno dei maggiori patrimoni naturali lacustri dell’Europa centrale.',
      historicalContext:
        'Modellato durante l’ultima glaciazione baltica oltre dodicimila anni fa, questo immenso reticolo di centinaia di laghi — collegati sin dal XVIII e XIX secolo da brevi canali navigabili per il trasporto del legname e poi valorizzati dal turismo naturalistico — ospita riserve protette di valore mondiale come la Riserva del Lago Łuknajno (Riserva della Biosfera UNESCO e sito Ramsar proprio alle porte di Mikołajki) e il vasto Parco Paesaggistico della Masuria (Mazurski Park Krajobrazowy, 1977).',
      artAndArchitecture:
        'Sistema naturale lacustre di Grandi Laghi glaciali connessi da canali navigabili storici, con la cittadina-porto turistico di Mikołajki, il celebre ponte pedonale sullo stretto fra Tałty e Mikołajskie e il porto di Wioska Żeglarska.',
      visitExperience:
        'Atmosfera vacanziera vitale e marinara lungo le banchine di Mikołajki unita al silenzio assoluto delle acque aperte verso il Lago Śniardwy o alle passeggiate verso le torri di osservazione ornitologica sul Lago Łuknajno.'
    },
    highlights: [
      {
        title: 'Lago Śniardwy ("Il Mare Masuriano") e Crociera in Battello',
        detail:
          'Con oltre 113 chilometri quadrati di superficie e isole boschive come Czarci Ostrów, lo Śniardwy offre orizzonti così vasti da nascondere alla vista la riva opposta, raggiungibile comodamente con i battelli della Żegluga Mazurska in partenza da Mikołajki.'
      },
      {
        title: 'Riserva Ornitologica del Lago Łuknajno (Riserva UNESCO)',
        detail:
          'Appena cinque chilometri a est di Mikołajki (raggiungibile anche in bici), questo lago poco profondo ospita una delle maggiori colonie europee di cigno reale, osservabile da tre torri lignee di birdwatching.'
      },
      {
        title: 'Il Villaggio Velico (Wioska Żeglarska) e la Famosa Scultura del Re Persico',
        detail:
          'Sul ponte pedonale e sul lungolago di Mikołajki si incontrano gli alberi delle barche ormeggiate e il celebre pesce araldico incatenato sotto l’acqua ("Król Sielaw"), protagonista della leggenda locale.'
      }
    ],
    practical: {
      recommendedTime: 'Mezza giornata – 1 giornata intera (idealmente con gita in barca o bici)',
      locationAndAccess: 'Mikołajki e territorio circostante (Lago Śniardwy, Łuknajno, Tałty) nel cuore della Masuria, ca. 85 km a est di Olsztyn.',
      publicTransport: 'Collegamenti in autobus regionali da Olsztyn, Mrągowo e Giżycko; in estate anche collegamenti ferroviari stagionali o tratte turistiche in battello diretto da Giżycko e Ruciane-Nida.',
      openingHoursNote: 'Il lungolago, i sentieri attorno al Lago Łuknajno e i belvederi sono sempre accessibili; i battelli turistici operano principalmente da maggio a settembre. Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso libero e gratuito a Mikołajki e alle torri di avvistamento sul Lago Łuknajno; gite in battello e noleggi barche a pagamento.',
      officialSite: 'https://mikolajki.pl',
      accessibility: 'La promenade del Villaggio Velico di Mikołajki e i pontili centrali sono piani e comodi; i sentieri sterrati verso le torri sul Lago Łuknajno richiedono calzature da passeggio.',
      tips: 'Affittare una bicicletta a Mikołajki per percorrere il facile anello intorno alla riserva del Lago Łuknajno oppure salire sul battello pomeridiano verso l’isola di Czarci Ostrów sul grande Lago Śniardwy.',
      practicalSummary:
        'I Laghi Masuri attorno a Mikołajki offrono banchine e percorsi naturalistici aperti tutto l’anno (inclusa la riserva UNESCO del Lago Łuknajno). Per orari dei battelli e traversate estive sul Lago Śniardwy e verso Giżycko consultare il sito turistico di Mikołajki.'
    },
    curiosities: [
      'Sotto il ponte stradale e pedonale sullo stretto di Mikołajki è fissata nell’acqua la statua di un grosso coregone incoronato e legato a una catena: secondo la leggenda, un pescatore lo catturò e lo incatenò per costringerlo a garantire per sempre pesca abbondante in paese.'
    ],
    nearbyPlaceIds: ['masuria-mikolajki-lago-mikolajskie', 'masuria-gizycko-lago-niegocin', 'masuria-mragowo-lago-czos']
  },
  {
    id: 'masuria-mikolajki-lago-mikolajskie',
    cityId: 'masuria-laghi',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Mikołajki: Lago Mikołajskie',
    namePl: 'Jezioro Mikołajskie',
    zone: 'Mikołajki e Cuore dei Grandi Laghi',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 53.7922,
    lon: 21.5795,
    description: {
      presentation:
        'Incastonato lungo il corridoio acqueo centrale dei Grandi Laghi Masuri fra il Lago Tałty a nord e il vasto bacino di Bełdany e lo Śniardwy a sud, il Lago Mikołajskie è il bacino lungo e stretto che lambisce il centro storico di Mikołajki e ne definisce l’identità paesaggistica. Lungo poco meno di sei chilometri e circondato da fitte pinete della Foresta di Pisz sulla riva meridionale, questo specchio d’acqua si percorre a piede lungo l’elegante lungolago ristrutturato della cittadina oppure si solca con imbarcazioni a remi, kayak e piccole barche a motore silenziose fino allo stretto di Przeczka, dove le acque si aprono improvvisamente sull’orizzonte immenso dello Śniardwy. Sulle sue rive orientali si trova anche la Stazione Idrobiologica storica dell’Accademia Polacca delle Scienze e un caratteristico ponte-traghetto a fune a Wierzba.',
      historicalContext:
        'Tipico lago di tunnel subglaciale lungo e stretto scavato dalle acque di fusione sotto i ghiacci pleistocenici, il Lago Mikołajskie ha rappresentato sin dal Medioevo un passaggio chiave — prima attraversato da ponti lignei a pedaggio nel XVI secolo e dal Settecento inserito nella rete fluviale navigabile della Prussia Orientale.',
      artAndArchitecture:
        'Lago glaciale nastriforme lungo 5,8 km bordato a nord-ovest dal porto e lungolago pedonale di Mikołajki e a sud dalla Foresta di Pisz e dall’attracco di Wierzba.',
      visitExperience:
        'Passeggiata mattutina o crepuscolare sul lungolago di Mikołajki osservando le manovre delle barche sotto i tre ponti dello stretto, abbinabile a un breve giro in barca verso il passaggio di Wierzba.'
    },
    highlights: [
      {
        title: 'Lungolago Urbano e i Tre Ponti sullo Stretto di Mikołajki',
        detail:
          'I ponti pedonali, stradali e ferroviari che scavalcano il punto più stretto del lago creano l’osservatorio perfetto per ammirare il passaggio continuo di yacht tra nord e sud.'
      },
      {
        title: 'Lo Stretto di Przeczka e l’Ingresso allo Śniardwy',
        detail:
          'A soli quattro chilometri a sud-est del porto cittadino, il canale naturale del Lago Mikołajskie sfocia nel bacino aperto dello Śniardwy in una cornice intatta di pinete.'
      },
      {
        title: 'Penisola Popielno e Traghetto Storico a Wierzba',
        detail:
          'Sulla riva opposta al centro di Mikołajki la penisola di Popielno ospita la storica riserva di allevamento semilibero dei cavallini primitivi Konik Polski.'
      }
    ],
    practical: {
      recommendedTime: '45–90 minuti',
      locationAndAccess: 'Direttamente lungo l’abitato di Mikołajki (ul. Kajki e Aleja Spacerowa) e verso la sponda sud di Wierzba.',
      publicTransport: 'Fermata autobus nel centro di Mikołajki a cinque minuti a piedi dal lungolago.',
      openingHoursNote: 'Sponde, ponti e passeggiata sul lago accessibili 24 ore su 24 tutto l’anno (il traghetto su fune di Wierzba opera nella stagione mite). Verificare sul sito ufficiale.',
      ticketsNote: 'Passeggiata lungolago gratuita; tariffa modesta solo per eventuali traversate in traghetto a Wierzba o noleggio kayak.',
      officialSite: 'https://mikolajki.pl',
      accessibility: 'Il lungolago pavimentato di Mikołajki e il ponte pedonale sono completamente piani e privi di barriere.',
      tips: 'Proseguire a piedi lungo il lato nord-est del lungolago oltre il porticciolo principale per raggiungere tratti più tranquilli tra alberi e canneti con bella vista sulle colline boscose di fronte.',
      practicalSummary:
        'Il Lago Mikołajskie bagna il cuore di Mikołajki ed è accessibile gratuitamente tutto l’anno lungo i viali lungolago e il ponte pedonale sullo stretto.'
    },
    curiosities: [
      'Il piccolo traghetto fluviale a fune "Prom Wierzba" che collega le due sponde presso l’uscita verso il lago Bełdany consente ancora oggi ad auto, ciclisti ed escursionisti di accorciare di decine di chilometri il giro verso Ruciane-Nida.'
    ],
    nearbyPlaceIds: ['masuria-grandi-laghi', 'masuria-gizycko-lago-niegocin', 'masuria-mragowo-lago-czos']
  },
  {
    id: 'masuria-ketrzyn-castello',
    cityId: 'masuria-laghi',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Kętrzyn: Castello',
    namePl: 'Zamek w Kętrzynie',
    zone: 'Kętrzyn e Bosco di Gierłoż',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 54.0748,
    lon: 21.3749,
    description: {
      presentation:
        'Nel cuore della cittadina storica di Kętrzyn — a breve distanza dalla vicina fortezza boschiva della Tana del Lupo — sorge il solido Castello Teutonico trecentesco in mattoni rossi e pietra di campo intitolato oggi alla memoria di Wojciech Kętrzyński, storico polacco dell’Ottocento che rivendicò le radici culturali della Masuria. Costruito nel XIV secolo come residenza fortificata del procuratore dell’Ordine Teutonico proprio a ridosso delle mura urbane e della vicina chiesa-fortezza di San Giorgio, il castello conserva una caratteristica forma rettangolare raccolta attorno al cortile interno, sormontata da alti tetti gotici a capanna ricostruiti con rigore storico dopo le distruzioni belliche del 1945. Oggi le sale interne accolgono il Museo Civico di Kętrzyn con una preziosa esposizione di arte sacra e ritrattistica della Prussia Orientale, arredi borghesi e una ricca sezione sulla storia locale dal Medioevo al XX secolo.',
      historicalContext:
        'Eretto tra il 1345 e il 1360 circa al margine sud-orientale dell’abitato medievale di Rastenburg, servì come base amministrativa e avamposto difensivo teutonico contro le incursioni lituane (subendo diversi assedi e rimaneggiamenti nel XV e XVII secolo). Trasformato in uffici ed edifici residenziali nell’Ottocento, fu gravemente incendiato nel gennaio 1945 ma completamente restaurato tra il 1962 e il 1967 riportandolo all’aspetto medievale originario per ospitare il museo e la biblioteca civica.',
      artAndArchitecture:
        'Castello conventuale minore dell’Ordine Teutonico in laterizio gotico baltico su basamento di pietre erratiche, composto da tre ali attorno al cortile, ripidi frontoni gotici a gradoni e copertura a tetti alti.',
      visitExperience:
        'Visita raccolta ma istruttiva che contestualizza la storia plurisecolare della Masuria prima o dopo l’impatto fortissimo del vicino complesso bellico di Wilczy Szaniec.'
    },
    highlights: [
      {
        title: 'Museo "Wojciech Kętrzyński" e Collezione d’Arte della Masuria',
        detail:
          'Al suo interno si ammirano sculture lignee policrome, ritratti seicenteschi della nobiltà prussiana, casse nuziali dipinte dei contadini masuri e documenti legati alla storia della città.'
      },
      {
        title: 'Il Cortile Interno e i Frontoni Gotici in Mattoni',
        detail:
          'Ricostruiti con filologia negli anni Sessanta, gli alti frontoni triangolari con nicchie cieche e le gallerie lignee sul cortile restituiscono l’immagine autentica di una sede distrettuale teutonica del Trecento.'
      },
      {
        title: 'Vicinanza alla Basilica Fortezza di San Giorgio',
        detail:
          'A soli due minuti a piedi dal castello sorge la trecentesca Basilica di San Giorgio (Bazylika św. Jerzego), un raro e impressionante esempio di chiesa gotica difensiva integrata direttamente nelle mura cittadine con feritoie superiori.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Plac Zamkowy 1 nel centro storico di Kętrzyn, circa 30 km a ovest di Giżycko.',
      publicTransport: 'Collegamento ferroviario regionale diretto da Olsztyn e da Giżycko fino alla stazione di Kętrzyn, poi 10–15 minuti a piedi lungo ul. Sikorskiego verso il centro.',
      openingHoursNote: 'Aperto di norma da martedì a domenica (chiuso il lunedì, con orari ridotti in autunno e inverno). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto gestito dal Museo di Kętrzyn. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.ketrzyn.pl',
      accessibility: 'Il cortile lastricato al piano terra è accessibile; le sale espositive interne ai piani superiori dispongono solo di scale storiche.',
      tips: 'Non limitarsi al castello ma affacciarsi assolutamente anche dentro l’adiacente Basilica fortificata di San Giorgio, che conserva splendide volte a stella del tardo Quattrocento e il camminamento difensivo sotto il tetto.',
      practicalSummary:
        'Il Castello di Kętrzyn ospita il museo cittadino nel centro della cittadina a dieci minuti a piedi dalla stazione ferroviaria ed è chiuso generalmente il lunedì. Controllare orari e tariffe sul sito ufficiale del Museo.'
    },
    curiosities: [
      'Dopo la Seconda guerra mondiale l’antica Rastenburg fu ribattezzata Kętrzyn in onore di Wojciech Kętrzyński (1838–1918), storico e direttore dell’Ossolineum che da giovane scoprì le proprie origini polacche pur essendo cresciuto in famiglia germanizzata.'
    ],
    nearbyPlaceIds: ['masuria-ketrzyn-wilczy-szaniec', 'masuria-gizycko-fortezza-di-boyen', 'olsztyn-castello']
  },
  {
    id: 'masuria-ketrzyn-wilczy-szaniec',
    cityId: 'masuria-laghi',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Kętrzyn: Wilczy Szaniec',
    namePl: 'Wilczy Szaniec — Quartiere Wolf',
    zone: 'Kętrzyn e Bosco di Gierłoż',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 54.0794,
    lon: 21.4942,
    description: {
      presentation:
        'Nascosto tra fitti alberi e acquitrini nella foresta di Gierłoż a otto chilometri a est di Kętrzyn, Wilczy Szaniec ("la Tana del Lupo", Wolfsschanze) è stato dal giugno 1941 al novembre 1944 il principale e segretissimo quartier generale militare di Adolf Hitler sul fronte orientale e il teatro del celebre fallito attentato del 20 luglio 1944 organizzato dal colonnello Claus von Stauffenberg. Distribuita su oltre duecentocinquanta ettari mimetizzati sotto reti artificiali e boschi secolari, questa vera città sotterranea e blindata contava circa duecento edifici tra giganteschi bunker antiaerei con solette in cemento armato spesse fino a sette metri, centrali elettriche, stazioni ferroviarie, sale conferenze, alloggi per Göring, Bormann, Keitel e Himmler. Fatta saltare dalle truppe tedesche in ritirata nel gennaio 1945, offre oggi una camminata impressionante e spettrale fra blocchi ciclopici di calcestruzzo spaccato e muschio nel silenzio del bosco masuro.',
      historicalContext:
        'Costruita dall’Organizzazione Todt tra la fine del 1940 e la primavera del 1941 in vista dell’invasione dell’Unione Sovietica (Operazione Barbarossa), la Wolfsschanze ospitò Hitler per oltre ottocento giorni fino al 20 novembre 1944. Qui vennero decise campagne militari decisive e stermini, e qui il 20 luglio 1944 scoppiò la bomba nella baracca delle conferenze che ferì lievemente Hitler portando alla fucilazione di Stauffenberg e di centinaia di congiurati tedeschi. Demolita con tonnellate di tritolo nel gennaio 1945, fu bonificata dalle mine fino agli anni Cinquanta e musealizzata dall’ente forestale statale polacco.',
      artAndArchitecture:
        'Vasto complesso militare mimetizzato novecentesco suddiviso in tre cinture di sicurezza concentriche con massicci bunker pesanti in cemento armato (Bunker n. 13 di Hitler, Bunker di Göring, Bunker delle Trasmissioni), resti della sala conferenze del 20 luglio e pannelli storici multilingue.',
      visitExperience:
        'Itinerario all’aperto lungo sentieri segnalati nel bosco tra rovine ciclopiche ricoperte di muschio ed edera; consigliatissima l’audioguida o la visita guidata ufficiale per orientarsi tra le diverse zone e cogliere la storia di ogni bunker.'
    },
    highlights: [
      {
        title: 'Bunker n. 13 (Rifugio di Hitler) e Bunker di Göring',
        detail:
          'Le moli colossali di calcestruzzo ribaltato e spaccato dalle cariche esplosive del 1945 dimostrano concretamente lo spessore folle delle pareti progettate contro i bombardamenti pesanti.'
      },
      {
        title: 'Luogo dell’Attentato del 20 Luglio 1944 (Baracca di Stauffenberg)',
        detail:
          'Presso le fondazioni della sala conferenze ricostruita in parte e affiancata da una targa commemorativa sono narrati minuto per minuto i drammatici eventi dell’Operazione Walkiria.'
      },
      {
        title: 'Mostra sulla Resistenza di Varsavia e Zona Espositiva',
        detail:
          'Negli ultimi anni il sito forestale ha integrato percorsi didattici sul contesto della guerra e dell’Insurrezione di Varsavia, oltre a mostre di mezzi e attrezzature militari d’epoca nella vecchia centrale termica.'
      }
    ],
    practical: {
      recommendedTime: '2–2,5 ore',
      locationAndAccess: 'Villaggio di Gierłoż, circa 8 km a est di Kętrzyn lungo la strada provinciale DW592 verso Giżycko.',
      publicTransport: 'In alta stagione estiva collegamenti autobus sporadici da Kętrzyn a Gierłoż; tutto l’anno taxi o bicicletta da Kętrzyn (ca. 8 km in gran parte pianeggianti) oppure auto propria.',
      openingHoursNote: 'Aperto tutto l’anno quotidianamente dall’alba al tramonto (generalmente dalle 8:00 fino al tramonto/sera). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso al sito storico (e supplemento parcheggio auto o noleggio audioguida/guida autorizzata). Verificare sul sito ufficiale.',
      officialSite: 'https://www.wilczyszaniec.olsztyn.lasy.gov.pl',
      accessibility: 'Il percorso principale asfaltato e ghiaiato tra le rovine della Zona I è accessibile senza grandi barriere; l’avvicinamento interno a singoli massi o bunker laterali avviene su fondo naturale boschivo.',
      tips: 'Scaricare o noleggiare l’audioguida all’ingresso (oppure unirsi a una guida autorizzata): senza spiegazioni le grandi rovine coperte di muschio sembrano simili tra loro, mentre con la narrazione storica ogni rudere prende un significato preciso.',
      practicalSummary:
        'Wilczy Szaniec sorge nel bosco di Gierłoż a otto chilometri da Kętrzyn ed è aperto tutti i giorni dell’anno dall’alba al tramonto. Per tariffe aggiornate, parcheggio e servizio guide/audioguide consultare il sito ufficiale gestito dalle Foreste Statali.'
    },
    curiosities: [
      'Per far saltare il solo bunker principale di Hitler nel gennaio 1945 i genieri tedeschi impiegarono diverse tonnellate di esplosivo: l’esplosione sollevò l’intera soletta superiore di diversi metri spaccandola ma lasciando comunque intatti enormi muri laterali.',
      'La fitta rete di alberi e la posizione umida fra i laghi masuri erano così sgradevoli per le zanzare estive che gli ufficiali lamentavano continuamente il clima oppressivo del bosco.'
    ],
    nearbyPlaceIds: ['masuria-ketrzyn-castello', 'masuria-gizycko-fortezza-di-boyen', 'masuria-gizycko-ponte-rotante']
  },
  {
    id: 'olsztyn-elblag-centro-storico',
    cityId: 'olsztyn',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Elbląg: Centro storico',
    namePl: 'Stare Miasto',
    zone: 'Elbląg e Canale di Elbląg',
    type: 'quartiere',
    stars: 2,
    categories: ['storico'],
    lat: 54.1583,
    lon: 19.3948,
    description: {
      presentation:
        'Affacciato sul fiume Elbląg alle porte della Laguna della Vistola, il Centro Storico di Elbląg (Stare Miasto) racconta una delle vicende urbanistiche più singolari della Polonia contemporanea. Antico porto anseatico fondato nel Duecento dai Cavalieri Teutonici e quasi completamente raso al suolo nel febbraio 1945, lo Stare Miasto rimase per quarant’anni una distesa erbosa attorno a poche chiese in mattoni superstiti prima di diventare, a partire dagli anni Ottanta, il laboratorio di ciò che gli architetti chiamarono "retroversione": invece di costruire anonimi blocchi prefabbricati, gli isolati furono riedificati esattamente sulla trama viaria medievale ma con facciate strettissime in stile postmoderno liberamente ispirate ai frontoni a gradoni e barocchi d’un tempo. Tra la maestosa Cattedrale gotica di San Nicola con la torre alta novantasette metri, la trecentesca Porta del Mercato (Brama Targowa), la Galleria El nell’ex chiesa domenicana e il Museo Archeologico-Storico nel cortile del vecchio castello teutonico, passeggiare a Elbląg oggi sorprende per pulizia, originalità e autenticità storica ritrovata.',
      historicalContext:
        'Fondata nel 1237 dall’Ordine Teutonico attorno a una roccaforte fluviale vicino all’antico emporio vichingo-prussiano di Truso, Elbląg entrò nella Lega Anseatica rivaleggiando a lungo con Danzica prima di decadere per l’insabbiamento del porto. Nel 1454 i cittadini stessi distrussero il castello teutonico passando alla Polonia. Gravemente devastata nel 1945, la città avviò dagli anni Ottanta il celebre progetto della "retrowersja" sotto la guida di Maria Lubocka-Hoffmann, completato nei decenni successivi.',
      artAndArchitecture:
        'Centro storico pianificato a scacchiera medievale ricostruito secondo i principi della "retroversione" su lotti gotici originali, dominato dalla Cattedrale gotica di San Nicola, dalla Brama Targowa (1319) e dal Sentiero della Chiesa (Ścieżka Kościelna).',
      visitExperience:
        'Passeggiata stimolante tra il lungofiume dell’Elbląg, l’arco strettissimo e suggestivo dello Ścieżka Kościelna che attraversa gli isolati storici e la salita estiva sulla torre della Cattedrale di San Nicola.'
    },
    highlights: [
      {
        title: 'Cattedrale di San Nicola (Katedra św. Mikołaja) e Torre Panoramica',
        detail:
          'Una delle chiese in mattoni più alte della Polonia grazie alla sua slanciata torre gotico-ricostruita alta 97 metri: l’interno conserva altari gotici lignei delle corporazioni anseatiche e un antico fonte battesimale in bronzo del 1387.'
      },
      {
        title: 'Porta del Mercato (Brama Targowa) e Sentiero della Chiesa',
        detail:
          'Sopravvissuta miracolosamente al 1945, la trecentesca torre-porta in mattoni apre l’accesso settentrionale al centro, mentre l’antico passaggio pedonale chiamato Ścieżka Kościelna taglia romanticamente tra gli isolati sul tracciato medievale originario.'
      },
      {
        title: 'Museo Archeologico-Storico e Centro d’Arte Galleria El',
        detail:
          'Il museo cittadino (ex terreni del castello teutonico) custodisce preziosi reperti dell’emporio vichingo-truso, mentre la vicina Galleria El trasforma l’ex chiesa gotica domenicana in un originale spazio per l’arte contemporanea.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore',
      locationAndAccess: 'Centro storico di Elbląg lungo ul. Stary Rynek, ul. Studzienna e il lungofiume Bulwar Zygmunta Augusta (ca. 60 km a est di Danzica).',
      publicTransport: 'Treni frequenti PKP Intercity e regionali da Danzica, Malbork e Olsztyn fino alla stazione di Elbląg, collegata al centro storico da brevi linee tramviarie o 20 minuti a piedi.',
      openingHoursNote: 'Il centro storico e il lungofiume sono sempre accessibili; il Museo Archeologico-Storico, la Galleria El e l’accesso alla torre della cattedrale osservano orari museali e stagionali (chiusura ordinaria il lunedì). Verificare sul sito ufficiale.',
      ticketsNote: 'Passeggiata urbana e visita interna alla navata della cattedrale gratuite; biglietti contenuti per salire sulla torre di San Nicola, sulla Brama Targowa e per accedere ai musei. Verificare sul sito ufficiale.',
      officialSite: 'https://www.elblag.eu',
      accessibility: 'Le vie principali dello Stare Miasto e il lungofiume sono pianeggianti e comodi; la Brama Targowa e la torre della cattedrale presentano scale ripide.',
      tips: 'Accarezzare il naso alla statuetta bronzea del giovane panettiere "Piekarczyk" davanti alla Brama Targowa: secondo la tradizione cittadina del 1521 salvò Elbląg tagliando con la pala da pane la fune della saracinesca davanti agli assalitori teutonici.',
      practicalSummary:
        'Il Centro Storico di Elbląg è raggiungibile comodamente in treno da Danzica e Olsztyn ed è percorribile gratuitamente a tutte le ore. Per accedere alla torre panoramica della Cattedrale e al Museo Archeologico verificare orari e tariffe sul sito comunale.'
    },
    curiosities: [
      'Il "Sentiero della Chiesa" (Ścieżka Kościelna), stretto passaggio pedonale che fora direttamente gli isolati storici fra due file di case attraverso archi coperti, riproduce un rarissimo percorso medievale nato per far arrivare più velocemente i fedeli e i vigili del fuoco alla cattedrale.',
      'Poco a sud della città gli archeologi hanno individuato i resti di Truso, grande emporio commerciale vichingo-scandinavo del IX secolo descritto già nel racconto di Wulfstan al re Alfredo il Grande.'
    ],
    nearbyPlaceIds: ['olsztyn-elblag-canale-di-elblag', 'frombork-cattedrale', 'malbork-castello']
  },
  {
    id: 'olsztyn-elblag-canale-di-elblag',
    cityId: 'olsztyn',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Elbląg: Canale di Elbląg',
    namePl: 'Kanał Elbląski',
    zone: 'Elbląg e Canale di Elbląg',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico', 'ambientale'],
    lat: 54.0175,
    lon: 19.5892,
    description: {
      presentation:
        'Celebre in tutta Europa come il "canale dove le navi navigano sull’erba", il Canale di Elbląg (Kanał Elbląski) rappresenta uno dei capolavori più geniali e sorprendenti dell’ingegneria idraulica mondiale dell’Ottocento ancora perfettamente in esercizio con la meccanica originaria. Progettato per collegare i laghi interni della Varmia occidentale attorno a Ostróda con il fiume Elbląg e il Mar Baltico superando un dislivello naturale di quasi cento metri in pochi chilometri, il canale rinuncia alle tradizionali chiuse sul tratto più ripido sostituendole con cinque ingegnose "rampe inclinate" (pochylnie: Buczyniec, Kąty, Oleśnica, Jelenie, Całuny). Su questi piani inclinati erbosi, le imbarcazioni turistiche entrano direttamente su speciali carrelli ferroviari su rotaie e vengono trainate su e giù per la collina mediante cavi d’acciaio mossi esclusivamente dalla forza idraulica dell’acqua che fa girare grandi ruote a pale sotterranee senza consumare elettricità.',
      historicalContext:
        'Ideato e realizzato tra il 1844 e il 1860 dal brillante ingegnere prussiano Georg Jakob Steenke su incarico dello Stato prussiano per permettere il trasporto economico del legname e dei cereali verso i porti baltici, il canale fu inaugurato nel 1860 e ampliato fino al 1881. Restaurato integralmente con grande cura tra il 2013 e il 2015, è riconosciuto monumento nazionale storico della Polonia ed è candidato di rilievo del patrimonio tecnico europeo.',
      artAndArchitecture:
        'Idrovia storica ottocentesca lunga oltre ottanta chilometri principali con sistema unico di cinque piani inclinati ferroviari a secco azionati da turbine e ruote idrauliche ad acqua, quattro chiuse tradizionali e un museo storico della tecnica a Buczyniec.',
      visitExperience:
        'Una delle escursioni più memorabili di tutta la Polonia: a bordo dei battelli bianchi tra Elbląg e Buczyniec (o Ostróda) si vive la sensazione surrealista di uscire dall’acqua e scivolare fra prati fioriti e meleti su rotaie, affiancati lungo la riva da anatre e boschi.'
    },
    highlights: [
      {
        title: 'Le Cinque Rampe Inclinate (Pochylnie) di Buczyniec e Jelenie',
        detail:
          'Assistere dall’imbarcazione o direttamente dalla banchina di Buczyniec all’aggancio dello scafo sul carrello ferroviario e alla lenta salita sull’erba verde è uno spettacolo ingegneristico senza eguali al mondo.'
      },
      {
        title: 'La Sala Macchine Storica Ottocentesca di Buczyniec',
        detail:
          'Presso la rampa principale di Buczyniec un piccolo museo moderno e la storica sala delle gigantesche ruote a pale e ingranaggi mostrano esattamente come l’acqua del bacino superiore solleva ancora oggi battelli da trenta tonnellate.'
      },
      {
        title: 'Traversata Naturalistica attraverso la Riserva del Lago Druzno',
        detail:
          'All’estremità verso Elbląg la navigazione sfiora le acque basse e i canneti del Lago Druzno, paradiso ornitologico protetto popolato da migliaia di uccelli palustri, ninfee e falchi di palude.'
      }
    ],
    practical: {
      recommendedTime: '3–5 ore (escursione parziale sulle rampe da Elbląg/Buczyniec) fino all’intera giornata per la tratta completa fino a Ostróda',
      locationAndAccess: 'Imbarchi turistici principali a Elbląg (Przystań statków presso ul. Wodna / Bulwar Zygmunta Augusta), alla rampa centrale di Buczyniec e a Ostróda.',
      publicTransport: 'Elbląg e Ostróda sono ben servite dai treni regionali e nazionali PKP; per raggiungere direttamente via terra il sito museale della rampa di Buczyniec (presso Pasłęk/Rychliki) è molto più comoda l’auto privata.',
      openingHoursNote: 'La navigazione passeggeri sulle rampe inclinate è rigorosamente stagionale, attiva di norma da fine aprile/maggio a fine settembre (talora inizio ottobre); l’area esterna della rampa di Buczyniec e il centro storico tecnico hanno aperture stagionali. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto a pagamento per le crociere della Żegluga Ostródzko-Elbląska (la prenotazione anticipata online è fortemente consigliata per la bella stagione); modesto biglietto per il solo museo presso Buczyniec. Verificare sul sito ufficiale.',
      officialSite: 'https://zegluga.com.pl',
      accessibility: 'I battelli principali accettano sedie a rotelle sul ponte inferiore previo avviso alla compagnia; l’area museale di Buczyniec dispone di sentieri accessibili lungo la banchina della rampa.',
      tips: 'Se non si vuole trascorrere un’intera giornata in battello tra Elbląg e Ostróda (circa 11 ore complete), scegliere la mini-crociera più popolare "Sulle erbe tra Buczyniec ed Elbląg" (o tratta parziale delle 5 rampe, circa 4–4,5 ore, spesso servita da navetta bus di rientro organizzata).',
      practicalSummary:
        'Il Canale di Elbląg si vive con le crociere stagionali (maggio–settembre) in partenza da Elbląg, Buczyniec o Ostróda: data l’alta richiesta è indispensabile verificare tratte, navette di rientro e prenotare i biglietti in anticipo sul sito della Żegluga Ostródzko-Elbląska.'
    },
    curiosities: [
      'Il sistema del Canale di Elbląg è l’unico al mondo di epoca ottocentesca ancora funzionante in esercizio commerciale turistico continuo utilizzando solo il peso dell’acqua e i carrelli originali su rotaie a scartamento largo.',
      'Su un tratto di strada poco a sud di Ostróda-Buczyniec un piccolo pannello ricorda che Steenke si ispirò alle antiche rampe americane del Morris Canal nel New Jersey, perfezionandone però la tecnologia fino a renderla immortale.'
    ],
    nearbyPlaceIds: ['olsztyn-elblag-centro-storico', 'frombork-cattedrale', 'malbork-castello']
  },
  {
    id: 'masuria-mragowo-lago-czos',
    cityId: 'masuria-laghi',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Mrągowo: Lago Czos',
    namePl: 'Jezioro Czos',
    zone: 'Mrągowo e Laghi Centrali',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 53.8682,
    lon: 21.3125,
    description: {
      presentation:
        'Abbracciato su tutto il versante occidentale dal centro vivace e colorato di Mrągowo, il lungo Lago Czos si estende a forma di mezzaluna allungata fra dolci colline moreniche, boschi misti e lunghe passeggiate panoramiche lungo le sponde attrezzate. Caratterizzato da una lunga penisola verde centrale ("Góra Czterech Wiatrów" e "Półwysep Czterech Wiatrów") che quasi divide il bacino in due specchi comunicanti e sormontata da splendidi punti belvedere, questo lago di circa tre chilometri quadrati offre un perfetto equilibrio tra tranquillità naturalistica e vita estiva cittadina. Lungo la riva urbana corrono infatti una curatissima pista pedonale e ciclabile di oltre cinque chilometri che conduce fino al celebre Anfiteatro all’aperto, pontili con fontane galleggianti, spiagge sabbiose e noleggi di kayak e pedalò immersi nella brezza dei grandi prati masuri.',
      historicalContext:
        'Originatosi anch’esso come profonda conca nastriforme dell’ultima glaciazione e attestato con l’antico nome prussiano attorno all’abitato di Sensburg (fondato dall’Ordine Teutonico nel 1348), il Lago Czos divenne nel secondo Novecento il palcoscenico naturale attorno al quale crebbe la vocazione turistica e musicale di Mrągowo.',
      artAndArchitecture:
        'Bacino glaciale allungato dotato di lunga passeggiata pedonale-ciclabile continua lungo la sponda occidentale ("Promenada nad Jeziorem Czos"), fontana scenografica lacustre, spiagge e ponte pedonale verso l’anfiteatro.',
      visitExperience:
        'Camminata rilassante lungo il viale lungolago dal centro di Mrągowo fino all’Anfiteatro e al molo, molto piacevole al mattino o nelle serene serate estive con riflessi sull’acqua.'
    },
    highlights: [
      {
        title: 'La Promenada Lungolago e la Fontana sul Lago Czos',
        detail:
          'Una comoda passeggiata alberata fiancheggiata da panchine, sculture e piccoli attracchi per barche a remi unisce il cuore del paese alla zona verde dell’Anfiteatro e del villaggio western estivo di Mrongoville.'
      },
      {
        title: 'Penisola dei Quattro Venti (Góra Czterech Wiatrów)',
        detail:
          'Sulla riva orientale opposta sorge un colle panoramico (usato in inverno anche per lo sci e in estate per il trekking) da cui si ammira dall’alto l’intero profilo del lago e i tetti di Mrągowo.'
      },
      {
        title: 'Ponte di Legno e Collegamento verso il Lago Juno',
        detail:
          'Dall’estremità settentrionale della passeggiata si scoprono le baie più selvagge e canneti fitti verso il vicino Lago Juno, apprezzatissimi dai kayakisti e dagli amanti del silenzio.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Margine orientale del centro di Mrągowo lungo ul. Jaszczurcza Góra e Promenada nad Jeziorem Czos (ca. 60 km a est di Olsztyn).',
      publicTransport: 'Autobus regionali diretti e frequenti da Olsztyn, Mikołajki, Kętrzyn e Giżycko fino alla stazione autobus di Mrągowo, a dieci minuti a piedi dalla riva.',
      openingHoursNote: 'Passeggiata lungolago, spiagge pubbliche e belvederi sempre aperti 24 ore su 24 tutto l’anno.',
      ticketsNote: 'Accesso interamente gratuito (a pagamento solo noleggi estivi di natanti).',
      officialSite: 'https://www.it.mragowo.pl',
      accessibility: 'La Promenada lungo il Lago Czos è larga, pavimentata e quasi interamente pianeggiante.',
      tips: 'Proseguire a piedi lungo tutta la promenade settentrionale fino all’Anfiteatro e al boschetto della penisola di Jaszczurcza Góra per godere della miglior vista frontale sulle luci di Mrągowo specchiate nell’acqua.',
      practicalSummary:
        'Il Lago Czos lambisce il centro di Mrągowo ed è liberamente percorribile tutto l’anno lungo la panoramica Promenada pedonale-ciclabile, raggiungibile facilmente in autobus da Olsztyn o da Mikołajki.'
    },
    curiosities: [
      'Il nome curioso e brevissimo "Czos" deriva con ogni probabilità da un’antica radice linguistica prussiana o slava legata alla chiarezza o alla forma ricurva delle acque del bacino.'
    ],
    nearbyPlaceIds: ['masuria-mragowo-anfiteatro', 'masuria-grandi-laghi', 'masuria-mikolajki-lago-mikolajskie']
  },
  {
    id: 'masuria-mragowo-anfiteatro',
    cityId: 'masuria-laghi',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Mrągowo: Anfiteatro',
    namePl: 'Amfiteatr nad jeziorem Czos',
    zone: 'Mrągowo e Laghi Centrali',
    type: 'monumento',
    stars: 1,
    categories: ['artistico'],
    lat: 53.8768,
    lon: 21.3189,
    description: {
      presentation:
        'Incastonato su un pendio erboso sulla riva nord-occidentale del Lago Czos in modo tale che il palco sembra protendersi direttamente sulle acque scintillanti sullo sfondo della foresta, l’Anfiteatro di Mrągowo è uno dei templi estivi più celebri dello spettacolo e della musica dal vivo in Polonia. Totalmente rinnovato nella moderna architettura contemporanea a grande copertura tesa bianca che rievoca una vela gonfiata dal vento masuriano, l’anfiteatro ospita ogni anno fin dai primi anni Ottanta lo storico "Piknik Country" — il più grande festival europeo dedicato alla musica country e folk americana — insieme al Festival della Cultura dei Confini (Festiwal Kultury Kresowej) e a rassegne di cabaret e musica leggera seguite da migliaia di spettatori. Anche al di fuori delle serate di festival, la collina e i camminamenti circostanti offrono uno scorcio panoramico aperto sul Lago Czos.',
      historicalContext:
        'Nato sul sito di una storica radura panoramica sopra il lago e consacrato nel 1983 con l’arrivo da Jelenia Góra del già popolare "Piknik Country", l’anfiteatro è stato profondamente ricostruito e dotato dell’attuale struttura moderna coperta a oltre cinquemila posti nel 2012, trasformando Mrągowo in una capitale estiva della musica e del turismo familiare masuriano.',
      artAndArchitecture:
        'Grande arena estiva paesaggistica a gradinate in pendenza naturale sul lago, sormontata da tensostruttura contemporanea bianca a forma di grande vela sopra il palcoscenico.',
      visitExperience:
        'Tappa piacevole al termine della passeggiata sulla Promenada del Lago Czos per osservare l’arena affacciata sull’acqua e il vivace parco ricreativo circostante; imperdibile durante le sere di concerto estivo.'
    },
    highlights: [
      {
        title: 'Palcoscenico "sull’Acqua" con Tensostruttura a Vela',
        detail:
          'Il design contemporaneo della grande copertura bianca si integra con i riflessi del Lago Czos alle spalle degli artisti, offrendo oltre cinquemila posti a sedere affacciati sul tramonto.'
      },
      {
        title: 'Tradizione del Piknik Country e Festiwal Kultury Kresowej',
        detail:
          'Da oltre quarant’anni fine luglio trasforma Mrągowo in una cittadina festosa di cappelli da cowboy, raduni motociclistici e musica dal vivo, affiancata ad agosto dal festival dedicato alle tradizioni storiche delle terre orientali.'
      },
      {
        title: 'Promenade Estiva e Vicinanza al Parco Forestale',
        detail:
          'Attorno alle gradinate si snodano sentieri alberati lungo il promontorio di Jaszczurcza Góra con viste privilegiate sulle baie del lago.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti (o intera serata in occasione di concerti ed eventi)',
      locationAndAccess: 'Ulica Jaszczurcza Góra 22, all’estremità nord della Promenada lungolago di Mrągowo.',
      publicTransport: 'Circa 25 minuti a piedi lungo la bella passeggiata sul Lago Czos dal centro di Mrągowo (o breve corsa in bus urbano/taxi).',
      openingHoursNote: 'L’area esterna e i viali attorno all’anfiteatro sono accessibili liberamente; l’interno delle gradinate e il palco aprono in occasione di eventi, festival estivi (soprattutto giugno–agosto) e prove aperte. Verificare il calendario sul sito ufficiale.',
      ticketsNote: 'Vista esterna lungo il lago gratuita; ingressi a pagamento con biglietteria dedicata per concerti e festival estivi. Verificare sul sito ufficiale.',
      officialSite: 'https://www.ckit.mragowo.pl',
      accessibility: 'La promenade esterna di accesso lungo la sponda inferiore e le terrazze basse sono agevoli; le gradinate superiori seguono la pendenza della collina.',
      tips: 'Se si viaggia a fine luglio per il Piknik Country o ad agosto per gli altri grandi eventi, prenotare con largo anticipo sia i biglietti dell’anfiteatro sia l’alloggio a Mrągowo.',
      practicalSummary:
        'L’Anfiteatro sul Lago Czos corona l’estremità nord della passeggiata lungolago di Mrągowo ed è ammirabile dall’esterno tutto l’anno; per date di concerti e festival estivi consultare il sito del Centro Culturale cittadino.'
    },
    curiosities: [
      'Durante il Piknik Country di Mrągowo, persino molti residenti e visitatori partecipano alla grande "Parata dei Cowboy" lungo la via principale cittadina, trasformando per un weekend la Masuria in un angolo festoso di musica country acustica.'
    ],
    nearbyPlaceIds: ['masuria-mragowo-lago-czos', 'masuria-grandi-laghi', 'masuria-ketrzyn-castello']
  }
];
