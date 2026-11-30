import { Place } from '../../types/guide';

export const PLACES_V15A: Place[] = [
  // ============================================================================
  // OPOLSKIE — PARTE 1: OPOLE, MOSZNA, BRZEG (9 luoghi)
  // ============================================================================
  {
    id: 'opole-centro-storico-e-rynek',
    cityId: 'opole',
    voivodeshipId: 'opole',
    nameIt: 'Opole: Centro storico e Rynek',
    namePl: 'Rynek i Stare Miasto',
    zone: 'Centro Storico di Opole',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.6691,
    lon: 17.9219,
    description: {
      presentation:
        'Adagiato sulla sponda destra del fiume Oder e del pittoresco braccio navigabile del canale Młynówka — ribattezzato affettuosamente dai residenti "la Venezia di Opole" — il Centro Storico di Opole si raccoglie attorno all’elegante Rynek rettangolare dominato dal neorinascimentale Municipio dalla snella torre ispirata a Palazzo Vecchio di Firenze. Distrutta in gran parte negli incendi e nei combattimenti della primavera 1945, la piazza fu riedificata negli anni Cinquanta con sobrie facciate baroccheggianti dai colori pastello — giallo ocra, terracotta, azzurro tenue e crema — sormontate da frontoni ondulati che restituiscono un’atmosfera raccolta e luminosa. Tra il Rynek, le antiche scalinate sulla collina universitaria (Wzgórze Uniwersyteckie) ornate dalle sculture dei grandi cantautori polacchi e le case colorate affacciate direttamente sull’acqua del canale Młynówka, il cuore dell’antica capitale piasta dell’Alta Slesia invita a passeggiate distese e ricche di scorci fluviali.',
      historicalContext:
        'Sviluppatasi attorno al castrum slavo fondato sul finire del X secolo sull’isola di Ostrówek e rifondata secondo il diritto cittadino nella prima metà del Duecento dai duchi Piasti di Opole (Mieszko I e Casimiro I), la città fiorì lungo la "Via Regia" commerciale tra Breslavia e Cracovia. Passata sotto la Corona boema nel 1327, poi agli Asburgo e dal 1742 alla Prussia, Opole subì gravi devastazioni nel 1945 e rinacque nel secondo dopoguerra come capoluogo del nuovo voivodato e capitale nazionale della musica leggera polacca.',
      artAndArchitecture:
        'Tessuto urbano storico ricostruito su tracciato medievale centrato sul Rynek con Municipio neorinascimentale del 1936 (torre fiorentina alta 65 metri), edifici baroccheggianti a portali lapidei e suggestiva quinta lacustre-fluviale lungo il canale Młynówka ("Wenecja Opolska").',
      visitExperience:
        'Camminata rilassata dal Rynek alla Collina Universitaria, proseguendo poi lungo il Ponte dei Verdesi e le banchine della Venezia di Opole illuminate di sera dalle luci riflesso sull’acqua.'
    },
    highlights: [
      {
        title: 'Municipio sul Rynek e Torre Fiorentina',
        detail:
          'Ricostruito negli anni Trenta del Novecento in forme ispirate al Palazzo Vecchio di Firenze dopo il crollo della vecchia torre medievale, custodisce davanti alla facciata il celebre Monumento a Casimiro I di Opole e il Viale delle Stelle del Festival.'
      },
      {
        title: 'La "Venezia di Opole" lungo il Canale Młynówka',
        detail:
          'Appena dietro la facciata occidentale della piazza, le antiche case dei conciatori e dei mercanti si specchiano a filo d’acqua lungo l’antico alveo dell’Oder attraversato dall’elegante ponte verde Groszowy ("Most Groszowy").'
      },
      {
        title: 'Collina Universitaria (Wzgórze Uniwersyteckie) e Chiese Storiche',
        detail:
          'Salendo dietro il Rynek si giunge al sagrato ombroso dell’Università di Opole con la Chiesa gotica di Santa Maria Addolorata e le statue in bronzo di Agnieszka Osiecka, Jeremi Przybora e Czesław Niemen.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Cuore pedonale di Opole tra Plac Wolności, il Rynek, il canale Młynówka e ul. Krakowska.',
      publicTransport: '10 minuti a piedi in direzione nord dalla stazione ferroviaria centrale Opole Główne lungo ul. Krakowska.',
      openingHoursNote: 'Piazze, vie del centro e lungocanale Młynówka sono sempre accessibili 24 ore su 24 tutto l’anno.',
      ticketsNote: 'Passeggiata interamente gratuita.',
      officialSite: 'https://www.opole.pl',
      accessibility: 'Il Rynek e il lungocanale inferiore sono pianeggianti su pavimentazione regolare; la salita sulla Collina Universitaria ha percorsi alternativi privi di scale oltre alla scalinata centrale.',
      tips: 'Traversare il Ponte Groszowy sul canale Młynówka al tramonto o dopo il tramonto: è lo scorcio più fotografato della città quando le facciate policrome della "Venezia di Opole" si illuminano sull’acqua.',
      practicalSummary:
        'Il Centro Storico e il Rynek di Opole distano dieci minuti a piedi dalla stazione ferroviaria e sono interamente pedonali e gratuiti tutto l’anno.'
    },
    curiosities: [
      'Il piccolo Ponte Groszowy sul canale Młynówka porta questo nome ("Ponte da un Soldo") perché all’inizio del Novecento i pedoni dovevano pagare un simbolico pedaggio di un groschen per attraversarlo.'
    ],
    nearbyPlaceIds: ['opole-cattedrale-della-santa-croce', 'opole-museo-della-slesia-di-opole', 'opole-torre-piasta']
  },
  {
    id: 'opole-cattedrale-della-santa-croce',
    cityId: 'opole',
    voivodeshipId: 'opole',
    nameIt: 'Opole: Cattedrale della Santa Croce',
    namePl: 'Katedra Świętego Krzyża',
    zone: 'Centro Storico di Opole',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso'],
    lat: 50.6704,
    lon: 17.9195,
    description: {
      presentation:
        'Innalzata a pochi passi a nord-ovest dal Rynek presso la riva del canale Młynówka, la Basilica Cattedrale dell’Esaltazione della Santa Croce (Bazylika katedralna Podwyższenia Krzyża Świętego) è il principale edificio gotico sacro di Opole e svetta sul panorama urbano con le due altissime torri gemelle neogotiche di settantatré metri completate alla fine dell’Ottocento. All’interno delle tre alte navate a sala in mattoni rossi e intonaco chiaro, sostenute da slanciati pilastri poligonali e coperte da volte ogivali stellate, si conserva un clima raccolto di profonda devozione slesiana: nella cappella settentrionale è venerata infatti la celebre icona della Madonna di Opole (Matka Boska Opolska, detta "Piekarska"), tela tardo-quattrocentesca portata qui nel 1702 da Piekary Śląskie per proteggerla dalle guerre, accanto alle tombe medievali di duchi Piasti locali, a un rarissimo fonte battesimale gotico e ad antichi affreschi trecenteschi.',
      historicalContext:
        'Sorta su una precedente collegiata romanica eretta intorno all’anno Mille–1024 e riconsacrata nel 1295, l’attuale grande chiesa a sala gotica venne costruita tra il XIV e il XV secolo con il contributo dei duchi Piasti di Opole (in particolare Bolko I e Vladislao di Opole). Danneggiata da incendi nel 1615 e nel 1682, fu poi arricchita nel 1899–1902 dalle due spettacolari guglie occidentali alte 73 metri; dal 1972 è chiesa cattedrale della Diocesi di Opole.',
      artAndArchitecture:
        'Chiesa gotica slesiana a sala (Hallenkirche) a tre navate di uguale altezza in laterizio rosso, fiancheggiata da due altissime torri occidentali neogotiche di fine Ottocento con portali scolpiti e ricca cappella mariana laterale.',
      visitExperience:
        'Visita silenziosa tra le altissime volte bianche e i pilastri gotici della navata centrale, soffermandosi nella Cappella della Madonna di Opole e attorno all’altare con la pietra tombale ducale di Bolko I.'
    },
    highlights: [
      {
        title: 'Icona della Madonna di Opole (Matka Boska Opolska)',
        detail:
          'Celebre dipinto devozionale tardogotico della fine del XV secolo posto in un ricco altare barocco d’argento nella navata sinistra, uno dei simboli religiosi dell’Alta Slesia.'
      },
      {
        title: 'Lastra Tombale Gotica di Giovanni II il Buono e Cappella dei Piasti',
        detail:
          'Nella cappella della Santa Trinità e nel presbiterio sopravvivono le testimonianze funerarie e gli epitaffi della linea slesiana dei Piasti di Opole, mecenati storici della cattedrale.'
      },
      {
        title: 'Le Due Guglie Gemelle Alte 73 Metri e il Sito Archeologico',
        detail:
          'Le torri visibili da ogni punto della città incorniciano l’ingresso occidentale, mentre recenti lavori di restauro hanno riportato alla luce le antiche murature romaniche sotterranee dei primi secoli cristiani di Opole.'
      }
    ],
    practical: {
      recommendedTime: '30–45 minuti',
      locationAndAccess: 'Ulica Katedralna 2, a due minuti a piedi a nord-ovest dal Rynek verso il canale Młynówka.',
      publicTransport: '12–15 minuti a piedi da Opole Główne attraversando il centro storico.',
      openingHoursNote: 'Aperta quotidianamente tutto l’anno per visite individuali silenziose al di fuori delle sante messe e celebrazioni. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso libero e gratuito.',
      officialSite: 'https://www.katedra.opole.pl',
      accessibility: 'Ingresso principale dotato di accesso piano senza grandi barriere verso le navate laterali e centrali.',
      tips: 'Proseguire uscendo dal lato occidentale della cattedrale per scendere subito lungo i giardini di Plac Sebastiana e le sponde del canale Młynówka verso la "Venezia di Opole".',
      practicalSummary:
        'La Cattedrale della Santa Croce sorge a due minuti dal Rynek di Opole ed è visitabile gratuitamente tutto l’anno al di fuori delle celebrazioni liturgiche.'
    },
    curiosities: [
      'A causa delle fondazioni sabbiose vicino all’acqua dell’Oder, per secoli le torri della chiesa di Opole rimasero basse e mozze finché l’ingegneria ottocentesca non permise nel 1900 di innalzare le attuali snelle guglie di 73 metri.'
    ],
    nearbyPlaceIds: ['opole-centro-storico-e-rynek', 'opole-museo-della-slesia-di-opole', 'opole-torre-piasta']
  },
  {
    id: 'opole-museo-della-slesia-di-opole',
    cityId: 'opole',
    voivodeshipId: 'opole',
    nameIt: 'Opole: Museo della Slesia di Opole',
    namePl: 'Muzeum Śląska Opolskiego',
    zone: 'Centro Storico di Opole',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 50.6682,
    lon: 17.9245,
    description: {
      presentation:
        'Ospitato nell’elegante complesso barocco dell’antico collegio gesuitico affacciato sulla tranquilla piazza Mały Rynek (a due passi dalla Collina Universitaria e dal Rynek), il Museo della Slesia di Opole (Muzeum Śląska Opolskiego) racconta in modo chiaro e multidisciplinare oltre mille anni di storia, arte e tradizioni popolari della regione dell’Alta Slesia attorno a Opole. Nelle ampie gallerie rinnovate dell’edificio storico si susseguono importanti reperti archeologici degli scavi altomedievali di Ostrówek (inclusi antichi calzari, tessuti e giocattoli in legno del X–XII secolo perfettamente conservati negli strati umidi), la splendida sezione dedicata alle porcellane slesiane e alla celebre ceramica dipinta a mano della terra di Opole ("kroszonki" pasquali e motivi floreali), oltre a una raffinata galleria di pittura polacca dell’Ottocento e del primo Novecento — con opere di Jan Matejko, Stanisław Wyspiański, Jacek Malczewski, Józef Chełmoński e Leon Wyczółkowski.',
      historicalContext:
        'Fondato nel 1900 come museo civico della città di Oppeln e riaperto nel 1945 come Museo della Terra di Opole (dal 1950 Muzeum Śląska Opolskiego), occupa dal secondo dopoguerra l’ex convento settecentesco dei Gesuiti affiancato dall’ottocentesca casa borghese su ul. Św. Wojciecha e dall’originale casa d’epoca di ul. Ozimska.',
      artAndArchitecture:
        'Complesso barocco settecentesco (1728–1752) dell’antico collegio dei Gesuiti con portali in arenaria e cortile interno porticato trasformato in moderna sede espositiva.',
      visitExperience:
        'Visita varia e ben calibrata di un’ora e mezza tra archeologia medievale dell’isola Ostrówek, grande pittura polacca e artigianato folcloristico slesiano, completabile con una salita nella vicina casa storica "Kamienica Czynszowa".'
    },
    highlights: [
      {
        title: 'Reperti Altomedievali di Ostrówek (X–XII secolo)',
        detail:
          'Gli scavi sotto il vecchio castello sull’isola Pasieka hanno restituito intatti oggetti quotidiani lignei, calzature in cuoio e strumenti degli abitanti slavi dei primi secoli dei Piasti.'
      },
      {
        title: 'Galleria di Pittura Polacca (Matejko, Malczewski, Chełmoński)',
        detail:
          'Al piano superiore brillano tele celebri dell’Ottocento e della "Giovane Polonia" — incluse opere significative del maestro simbolista Jacek Malczewski e del grande pittore storico Jan Matejko.'
      },
      {
        title: 'Porcellana Slesiana e Ceramiche Dipinte della Terra di Opole',
        detail:
          'Una sezione coloratissima celebra i fiori tradizionali della ceramica opolana ("wzór opolski", riconosciuta patrimonio immateriale nazionale) insieme ai serviti delle storiche manifatture slesiane di Tułowice e Prószków.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Mały Rynek 7 / ul. Św. Wojciecha 13, cento metri a est del Rynek di Opole.',
      publicTransport: '12 minuti a piedi da Opole Główne.',
      openingHoursNote: 'Aperto di norma da martedì a domenica (chiuso il lunedì, con un giorno settimanale dedicato in genere all’ingresso gratuito per le collezioni permanenti). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto (valido anche con opzioni combinate per la vicina Galleria d’Arte e la Kamienica Czynszowa). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.opole.pl',
      accessibility: 'Il complesso principale dispone di ascensore interno per l’accesso ai piani superiori e servizi dedicati.',
      tips: 'Chiedere alla biglietteria l’accesso incluso o combinato per la vicina "Kamienica Czynszowa" su ul. Św. Wojciecha 9: mostra perfettamente ricostruiti gli appartamenti borghesi e popolari della Opole di fine Ottocento e primo Novecento.',
      practicalSummary:
        'Il Museo della Slesia di Opole occupa l’antico collegio gesuita su Mały Rynek a pochi passi dal centro storico ed è chiuso ordinariamente il lunedì. Verificare orari e giorni gratuiti sul sito ufficiale.'
    },
    curiosities: [
      'Gli strati organici umidi scoperti sotto l’isola Pasieka conservarono per quasi mille anni legno, cuoio e stoffe medievali quasi senza ossigeno, facendo di Opole uno dei siti più preziosi per conoscere la vita quotidiana dei primi Piast.'
    ],
    nearbyPlaceIds: ['opole-centro-storico-e-rynek', 'opole-cattedrale-della-santa-croce', 'opole-torre-piasta']
  },
  {
    id: 'opole-isola-pasieka',
    cityId: 'opole',
    voivodeshipId: 'opole',
    nameIt: 'Opole: Isola Pasieka',
    namePl: 'Wyspa Pasieka',
    zone: 'Isola Pasieka e Fiume Oder a Opole',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 50.6661,
    lon: 17.9175,
    description: {
      presentation:
        'Abbracciata tra il corso principale dell’Oder a ovest e il tranquillo canale Młynówka a est, a due minuti a piedi dal Rynek attraverso il ponte pedonale Groszowy o il ponte Zamkowy, l’Isola Pasieka forma il grande cuore verde e monumentale dell’identità storica e culturale di Opole. Sulla punta settentrionale (Ostrówek) sorgono le vestigia del vecchio castello ducale con la celebre Torre Piasta e il celebre Anfiteatro del Millennio che ospita dal 1963 il Festival Nazionale della Canzone Polacca; proseguendo invece verso il centro e il sud dell’isola, il trafficato tessuto urbano scompare all’improvviso tra eleganti viali alberati di fine Ottocento costeggiati da ville storiche immerse nel verde, dal tranquillo laghetto di Barlicki e dall’ombroso Parco Nadodrzański. È il luogo prediletto dai residenti per passeggiare, pedalare o rilassarsi all’ombra dei grandi platani sul filo dell’acqua.',
      historicalContext:
        'Proprio sulla punta nord dell’isola (Ostrówek) sorse tra il X e l’XI secolo l’antico insediamento fortificato slavo-piasta che diede origine a Opole, trasformato poi in castello principesco nel XIII secolo. A fine Ottocento la zona centro-meridionale dell’isola (allora denominata Pasieka o Wilhelmsthal) fu bonificata e lottizzata con eleganti villette liberty e ampi giardini pubblici lungo le rive fluviali; nel dopoguerra divenne sede dell’Anfiteatro e del Museo della Canzone Polacca.',
      artAndArchitecture:
        'Isola fluviale verde lunga circa due chilometri modellata tra i due rami dell’Oder, comprendente il Parco Nadodrzański, ville residenziali otto-novecentesche ("Pasieka"), il canale Młynówka con ponti pedonali, la Torre Piasta e l’Anfiteatro.',
      visitExperience:
        'Passeggiata circolare immersa negli alberi secolari lungo tutto il perimetro dell’isola, abbinando alla sosta presso la Torre Piasta e l’Anfiteatro un momento di relax sulle panchine del Parco Nadodrzański e presso lo stagno di ul. Barlickiego.'
    },
    highlights: [
      {
        title: 'Parco Nadodrzański e Viali Alberati lungo l’Oder',
        detail:
          'Ampio viale lungofiume ombreggiato da alberi monumentali perfetto per camminate e uscite in bicicletta lontano dal traffico automobilistico.'
      },
      {
        title: 'Lo Stagno di Pasieka (Staw Zamkowy / Barlickiego) con Fontana Musicale',
        detail:
          'Nel cuore dell’isola un piccolo specchio d’acqua circondato da salici ospita nei mesi estivi giochi d’acqua luminosi e serali accompagnati da celebri brani musicali del Festival di Opole.'
      },
      {
        title: 'Quartiere delle Ville Storiche e Passerella sull’Isola Bolko',
        detail:
          'Dal lato sud di Pasieka una passerella pedonale-ciclabile attraversa l’Oder conducendo direttamente sull’isola contigua di Bolko, immenso bosco fluviale con lo Zoo di Opole.'
      }
    ],
    practical: {
      recommendedTime: '45–90 minuti',
      locationAndAccess: 'Tra il Canale Młynówka e l’Oder principale, collegata al Rynek tramite il ponte Most Zamkowy e il ponte Most Groszowy.',
      publicTransport: '10 minuti a piedi dalla stazione ferroviaria Opole Główne attraversando ul. Korfantego o dal Rynek.',
      openingHoursNote: 'L’isola, i parchi e le passeggiate lungo l’acqua sono accessibili gratuitamente 24 ore su 24 tutto l’anno.',
      ticketsNote: 'Accesso interamente gratuito (solo i singoli musei e la Torre Piasta su Ostrówek prevedono biglietto d’ingresso).',
      officialSite: 'https://www.opole.pl',
      accessibility: 'I viali lungo l’isola, i ponti pedonali di collegamento e i sentieri attorno al laghetto sono pianeggianti e pavimentati.',
      tips: 'Proseguire al termine della passeggiata sud di Pasieka attraversando la passerella verde verso Wyspa Bolko, un’isola selvaggia con querce centenarie e sentieri nel verde a pochi minuti dal centro.',
      practicalSummary:
        'L’Isola Pasieka è raggiungibile a piedi in cinque minuti dal Rynek di Opole attraverso i ponti sul canale Młynówka ed è aperta gratuitamente tutto l’anno tra viali fluviali e parchi.'
    },
    curiosities: [
      'Il nome storico dell’isola, "Pasieka", significa letteralmente "apiario": nei secoli scorsi gli abitanti di Opole collocavano proprio sui prati umidi e fioriti di quest’isola le loro arnie al riparo dai predatori terrestri.'
    ],
    nearbyPlaceIds: ['opole-torre-piasta', 'opole-museo-della-canzone-polacca', 'opole-centro-storico-e-rynek']
  },
  {
    id: 'opole-museo-della-canzone-polacca',
    cityId: 'opole',
    voivodeshipId: 'opole',
    nameIt: 'Opole: Museo della Canzone Polacca',
    namePl: 'Muzeum Polskiej Piosenki',
    zone: 'Isola Pasieka e Fiume Oder a Opole',
    type: 'museo',
    stars: 1,
    categories: ['artistico'],
    lat: 50.6683,
    lon: 17.9168,
    description: {
      presentation:
        'Allestito in modo originalissimo proprio dentro le viscere moderne dell’iconico Anfiteatro del Millennio sull’Isola Pasieka — sede storica dal 1963 del celebre Festival Nazionale della Canzone Polacca — il Museo della Canzone Polacca (Muzeum Polskiej Piosenki w Opolu) è una gioia per gli occhi e per le orecchie dedicata a oltre un secolo di musica leggera, cabaret, rock, jazz e canzone d’autore in Polonia. Con un’architettura espositiva interattiva all’avanguardia sviluppata attorno a due grandi "pareti musicali" di decenni dal periodo interbellico ai giorni nostri, ogni visitatore riceve un’audioguida personale sincronizzata con oltre duemila brani, videoclip d’epoca e interviste d’archivio da ascoltare liberamente lungo il percorso. Oltre a rari vinili, partiture originali, strumenti leggendari e abiti di scena stravaganti di star polacche come Maryla Rodowicz, Czesław Niemen, Marek Grechuta o Kora, cabine di registrazione professionali consentono persino di cantare una canzone e spedirsi la registrazione ricordo.',
      historicalContext:
        'Opole conquistò il titolo ufficiale di "Capitale della Canzone Polacca" nel giugno 1963 con la prima edizione del Festival ideato da Jerzy Grygolunas e Mateusz Święcicki nel nuovo Anfiteatro costruito sulle rovine storiche di Ostrówek. Dopo la grande ristrutturazione dell’Anfiteatro tra il 2009 e il 2011, gli spazi sotto il palco e le gradinate hanno accolto nel giugno 2016 questo apprezzatissimo museo interattivo unico nel suo genere nel Paese.',
      artAndArchitecture:
        'Esposizione multimediale contemporanea allestita su oltre mille metri quadrati al piano ipogeo e sotto le strutture dell’Anfiteatro del Millennio (Amfiteatr Tysiąclecia) sulla punta dell’Isola Pasieka.',
      visitExperience:
        'Visita divertente, dinamica e coinvolgente anche per chi non conosce in anticipo il repertorio polacco: basta indossare le cuffie, toccare gli schermi cronologici dal 1920 al 2020 e scoprire il lato sonoro e culturale della Polonia moderna.'
    },
    highlights: [
      {
        title: 'Le Due Pareti Cronologiche Multimediali (1920–Oggi)',
        detail:
          'Oltre cento anni di storia musicale e di costume polacco raccontati attraverso migliaia di clip video d’archivio, dal tango d’anteguerra al rock di Jarocin e al pop contemporaneo.'
      },
      {
        title: 'Costumi di Scena, Strumenti Originali e Sezione del Festival di Opole',
        detail:
          'Vetrine scenografiche espongono gli abiti spettacolari e iconici indossati sul palco dell’Anfiteatro, tastiere storiche, spartiti manoscritti e premi storici del Festival.'
      },
      {
        title: 'Cabine di Registrazione Interattive e Punto di Affaccio sull’Anfiteatro',
        detail:
          'Chi vuole può entrare in vere cabine insonorizzate per cantare su basi originali, mentre da una vetrata dedicata o dal camminamento adiacente si sbircia sull’arena da tremilaseicento posti.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Piastowska 14A sull’Isola Pasieka (ingresso al piano terra dell’Anfiteatro del Millennio, proprio accanto alla Torre Piasta).',
      publicTransport: '15 minuti a piedi da Opole Główne o 5 minuti a piedi dal Rynek attraversando il canale Młynówka.',
      openingHoursNote: 'Aperto di norma da martedì a domenica (chiuso il lunedì, con chiusure temporanee delle visite all’arena in occasione delle giornate del grande Festival annuale di giugno). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso con audioguida e cuffie incluse nel prezzo (esistono opzioni combinate con la vicina Torre Piasta). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumpiosenki.pl',
      accessibility: 'Struttura contemporanea interamente priva di barriere architettoniche con comodi spazi espositivi al piano unico.',
      tips: 'Non aver timore della barriera linguistica: le cuffie permettono di selezionare testi e spiegazioni in inglese e la forza evocativa delle musiche anni Venti, jazz anni Cinquanta e rock di opposizione anni Ottanta parla da sola.',
      practicalSummary:
        'Il Museo della Canzone Polacca si trova dentro l’Anfiteatro sull’Isola Pasieka a cinque minuti dal Rynek ed è chiuso di norma il lunedì. Controllare calendario (soprattutto a giugno durante il Festival) e biglietti sul sito ufficiale.'
    },
    curiosities: [
      'Durante gli anni del regime comunista, il palco dell’Anfiteatro di Opole appena sopra il museo rappresentò una rara valvola di sfogo culturale: diversi brani dal doppio senso ironico e satirico divennero inni generazionali di libertà in tutto il Paese.'
    ],
    nearbyPlaceIds: ['opole-torre-piasta', 'opole-isola-pasieka', 'opole-centro-storico-e-rynek']
  },
  {
    id: 'opole-torre-piasta',
    cityId: 'opole',
    voivodeshipId: 'opole',
    nameIt: 'Opole: Torre Piast',
    namePl: 'Wieża Piastowska',
    zone: 'Isola Pasieka e Fiume Oder a Opole',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 50.6682,
    lon: 17.9163,
    description: {
      presentation:
        'Svettando isolata sull’orlo dell’Anfiteatro sulla punta settentrionale dell’Isola Pasieka con il suo slanciato fusto cilindrico in mattoni rossi alto quarantadue metri, la Torre Piasta (Wieża Piastowska) è il monumento più antico e simbolico di Opole nonché una delle torri difensive medievali più antiche dell’intera Polonia. Unica vestigia superstite dell’imponente Castello Gotico dei Duchi Piasti demolito tra il 1928 e il 1930 per far posto al palazzo dell’amministrazione provinciale tedesca, questa torre di guardia e ultimo rifugio ("bergfried") trecentesca fu risparmiata proprio grazie alle proteste dell’opinione pubblica locale dell’epoca e integrata accanto al grande complesso pubblico. Oggi una visita moderna allestita all’interno sui diversi livelli verticali guida in un percorso multimediale tra ologrammi medievali, storia dei duchi Piasti e leggende di cavalieri, culminando nella terrazza sommitale sotto l’aguzza guglia da cui si abbracciano i bracci dell’Oder, le due torri della cattedrale e la città intera.',
      historicalContext:
        'Costruita intorno al 1300 sotto il regno del duca Bolko I di Opole come mastio difensivo principale del castello di Ostrówek (iniziato attorno al 1228–1260 da Casimiro I sulle fondazioni dell’antico castelliere slavo), la torre resse gli assalti e i cambiamenti di potere fino alla fine dell’Ottocento. Salvata dalla demolizione del castello negli anni 1928–1931 e dotata della nuova cuspide piramidale negli anni Trenta e poi negli anni Sessanta, è stata completamente rinnovata come centro multimediale nel 2014.',
      artAndArchitecture:
        'Mastio cilindrico gotico in laterizio ("bergfried") del XIV secolo alto 42 metri con mura basali spesse fino a tre metri, caratterizzato da leggera pendenza visibile e coronamento sommitale con scala interna di 163 gradini.',
      visitExperience:
        'Salita spettacolare attraverso cinque livelli tematici multimediali sulla storia del Castello di Ostrówek fino alla galleria panoramica sommitale sopra il fiume Oder e il centro di Opole.'
    },
    highlights: [
      {
        title: 'La Terrazza Panoramica a 42 Metri sull’Oder e su Ostrówek',
        detail:
          'Dall’alto del vecchio mastio si osservano direttamente sotto i propri piedi le gradinate dell’Anfiteatro di Opole, i tetti del centro storico e le anse dell’Oder verso la Campagna Slesiana.'
      },
      {
        title: 'Mostra Multimediale sui Duchi Piasti di Opole',
        detail:
          'Lungo i pianerottoli interni della salita, proiezioni, schermi interattivi e modellini illustrano l’aspetto perduto dell’antico Castello Piasto demolito nel Novecento.'
      },
      {
        title: 'La Leggera Pendenza Strutturale della Torre',
        detail:
          'Come molte torri medievali costruite su isole alluvionali sabbiose, anche la Wieża Piastowska è leggermente inclinata di circa un grado e mezzo fuori asse rispetto alla verticale.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti',
      locationAndAccess: 'Ulica Piastowska 14, all’estremità nord dell’Isola Pasieka direttamente accanto all’ingresso dell’Anfiteatro e del Museo della Canzone.',
      publicTransport: '15 minuti a piedi dalla stazione Opole Główne o 5 minuti dal Rynek attraverso il ponte Most Zamkowy.',
      openingHoursNote: 'Aperta di norma quotidianamente da primavera a inizio autunno e con orari ridotti o su turni nei mesi invernali (ingressi a piccoli gruppi cadenzati ogni mezz’ora circa). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto gestito dal punto informativo della torre. Verificare sul sito ufficiale.',
      officialSite: 'https://www.opole.pl',
      accessibility: 'Trattandosi di un mastio medievale cilindrico, la salita avviene esclusivamente su 163 gradini ripidi e stretti senza ascensore.',
      tips: 'Gli ingressi possono essere regolati per piccoli gruppi ogni trenta minuti data la strettezza delle scale: in estate conviene acquistare o prenotare l’orario d’ingresso appena arrivati sull’Isola Pasieka prima di visitare l’adiacente Museo della Canzone.',
      practicalSummary:
        'La Torre Piasta svetta all’estremità nord dell’Isola Pasieka accanto al Museo della Canzone Polacca. Le salite avvengono per piccoli gruppi lungo i 163 gradini medievali: verificare orari stagionali e turni sul sito turistico ufficiale di Opole.'
    },
    curiosities: [
      'La Wieża Piastowska custodisce un primato singolare: è quasi certamente una delle torri difensive medievali più pendenti della Polonia — con un’inclinazione misurata di circa 1,5 gradi visibile guardando da alcuni lati dell’isola.'
    ],
    nearbyPlaceIds: ['opole-museo-della-canzone-polacca', 'opole-isola-pasieka', 'opole-cattedrale-della-santa-croce']
  },
  {
    id: 'moszna-castello',
    cityId: 'moszna-paczkow',
    voivodeshipId: 'opole',
    nameIt: 'Moszna: Castello',
    namePl: 'Zamek w Mosznej',
    zone: 'Moszna e Pianura Meridionale di Opole',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.4404,
    lon: 17.7689,
    description: {
      presentation:
        'Immerso nella campagna verdeggiante circa trentacinque chilometri a sud di Opole, il Castello di Moszna (Zamek w Mosznej) lascia incredulo ogni viaggiatore alla prima apparizione: più che una fortezza difensiva o una severa residenza barocca, appare come un prodigioso castello delle fiabe ottocentesco coronato esattamente da novantanove torri e torrette aguzze di ogni foggia, stile e altezza, riflesso sulle acque tranquille dei laghetti del suo immenso parco. Edificato nella forma fiabesca attuale dalla ricchissima famiglia industriale slesiana dei Tiele-Winckler attorno a un nucleo centrale settecentesco barocco, l’immenso palazzo fonde in un virtuosismo eclettico sfrontato l’ala orientale neogotica di gusto inglese Tudor e un’ala occidentale neorinascimentale fiammingo-tedesca, racchiudendo ben trecentosessantacinque stanze. Le visite guidate e libere conducono attraverso gli scaloni in quercia, la Sala d’Oro, l’Orangerie vetrata, la Galleria d’Onore, le ex biblioteche e l’affascinante salita alle torri sommitali.',
      historicalContext:
        'Dopo un palazzo barocco seicentesco-settecentesco costruito dopo l’acquisto della tenuta da parte del generale Georg Wilhelm von Reisewitz e poi acquisito nel 1866 dall’imprenditore minerario Hubert von Tiele-Winckler, un grave incendio nel 1896 distrusse gran parte del corpo centrale. Suo figlio Franz Hubert intraprese tra il 1896 e il 1914 una ricostruzione monumentale e fastosissima in tre campagne successive, arricchendolo con decine di torri decorative fino al 1913. Abitato dai discendenti fino al 1945 e risparmiato dai combattimenti bellici, ospitò per decenni dal 1972 al 2013 un rinomato centro sanitario di riabilitazione prima di diventare interamente struttura museale, alberghiera e turistica.',
      artAndArchitecture:
        'Grandiosa residenza magnatizia eclettica del tardo Ottocento e primo Novecento articolata in corpo centrale neobarocco, ala est neogotica con chiostro vetrato ("Oranżeria") e ala ovest neorinascimentale, celebre simbolicamente per le "99 torri e 365 stanze".',
      visitExperience:
        'Visita da sogno fra gli interni magnatizi restaurati (in parte con arredi d’epoca e mostre storiche) e l’esplorazione guidata della torre panoramica e dei sotterranei ("Tajemnice Zamku") sotto il parco fiorito.'
    },
    highlights: [
      {
        title: 'La Facciata dalle 99 Torri e l’Ala Centrale Neobarocca',
        detail:
          'Vista dal grande prato meridionale oltre il laghetto con le fontane, la silhouette asimmetrica e scenografica delle quasi cento guglie e torrette ricorda una scenografia cinematografica fantastica.'
      },
      {
        title: 'Le Sale Nobiliari, la Galleria, la Cappella e l’Orangerie',
        detail:
          'Durante il tour interno si attraversano lo scalone monumentale ligneo, l’antica Biblioteca del Conte, l’Orangerie con le piante esotiche e la cappella neogotica sormontata da vetrate policrome.'
      },
      {
        title: 'Salita alle Torri Panoramiche ("Tour Estremo")',
        detail:
          'Oltre al percorso normale nelle sale nobiliari, biglietti dedicati consentono di salire nei sottotetti e su alcune torri esterne per osservare da vicino le coperture a guglia e l’intero parco secolare dall’alto.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2,5 ore (abbinato alla passeggiata nel parco)',
      locationAndAccess: 'Ulica Zamkowa 1 a Moszna (comune di Strzeleczki), ca. 35 km a sud di Opole lungo la strada verso Prudnik.',
      publicTransport: 'Collegamenti autobus regionali sporadici da Opole o Krapkowice (con frequenze molto limitate nei weekend); è decisamente consigliato arrivare in auto o tramite gita organizzata da Opole.',
      openingHoursNote: 'Il parco e il castello sono aperti quotidianamente tutto l’anno (con orari delle sale museali e visite alle torri più estesi dalla primavera all’autunno e spesso ridotti nei mesi invernali). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso separato per il Parco (nella stagione di fioritura primaverile ed estiva) e per le Sale interne del Castello (con audioguida o tour alle torri/sotterranei). Verificare sul sito ufficiale.',
      officialSite: 'https://mosznazamek.pl',
      accessibility: 'Il piazzale d’onore, l’Orangerie e parte del parco pianeggiante sono percorribili agevolmente; le sale interne ai piani superiori e le torri panoramiche non dispongono di ascensore per tutte le tratte storiche.',
      tips: 'Se possibile pianificare la visita tra metà maggio e i primi di giugno durante la fioritura spettacolare dei rododendri e delle azalee secolari nel parco, arrivando però presto la mattina per evitare l’affollamento dei fine settimana.',
      practicalSummary:
        'Il Castello di Moszna sorge nella campagna a 35 km a sud di Opole (raggiungibile idealmente in auto) ed è aperto tutto l’anno. Consultare sul sito ufficiale tariffe d’ingresso per parco, sale interne ed eventuale salita sulle torri.'
    },
    curiosities: [
      'Il numero esatto di 99 torri e 365 stanze risponde a una celebre tradizione aristocratica simbolica: i proprietari avrebbero costruito 99 torri — appena una meno di cento — per evitare secondo le leggi fiscali o la consuetudine dell’epoca gli obblighi di mantenimento di una guarnigione militare reale riservata alle proprietà con cento torri (e 365 stanze per avere una camera diversa ogni giorno dell’anno).',
      'Una leggenda locale racconta che lo scheletro reale o le ceneri dello studioso e mago popolare, oppure il fantasma della governante inglese murata d’amore o caduta nel parco, veglino ancora sulle sale.'
    ],
    nearbyPlaceIds: ['moszna-parco-e-orangerie', 'opole-centro-storico-e-rynek', 'moszna-paczkow-glogowek-castello']
  },
  {
    id: 'moszna-parco-e-orangerie',
    cityId: 'moszna-paczkow',
    voivodeshipId: 'opole',
    nameIt: 'Moszna: Parco e Orangerie',
    namePl: 'Park i Oranżeria',
    zone: 'Moszna e Pianura Meridionale di Opole',
    type: 'natura',
    stars: 1,
    categories: ['ambientale', 'artistico'],
    lat: 50.4391,
    lon: 17.7681,
    description: {
      presentation:
        'Esteso per oltre duecento ettari attorno alle fiabesche novantanove torri del Castello di Moszna, lo storico Parco Paesaggistico e la raffinata Orangerie vetrata (giardino d’inverno) completano la residenza dei Tiele-Winckler con una cornice naturale e botanica di rara bellezza romantica. Progettato sin dal XVIII secolo e ampliato nella grande fioritura ottocentesca senza muri di cinta rigidi in modo da fondersi naturalmente con i prati e i boschi della campagna slesiana, il parco è attraversato da ampi viali di querce e tigli tricentenari, da un antico canale reticolato e da due graziosi laghetti attraversati da ponticelli in legno e ferro. A rendere celebre in tutta la Polonia questo giardino è la straordinaria collezione storica di rododendri e azalee secolari che tra maggio e giugno esplode in cuscini viola, rosa, bianchi e purpurei alti fino a cinque metri, mentre l’elegante Orangerie vetrata addossata all’ala orientale del castello custodisce tutto l’anno palme, agrumi e piante esotiche.',
      historicalContext:
        'I primi assi geometrici barocchi con l’asse del tiglio principale risalgono al XVIII secolo sotto i Reisewitz; nella seconda metà dell’Ottocento i giardinieri dei Tiele-Winckler li integrarono in un vasto giardino paesaggistico romantico all’inglese arricchendolo di essenze esotiche nordamericane ed estremo-orientali, scuderie storiche per cavalli purosangue ("Stadnina Koni") e l’ampia serra calda dell’Orangerie riscaldata d’inverno.',
      artAndArchitecture:
        'Parco paesaggistico storico ottocentesco con assi prospettici su laghetti e ponticelli, querceti monumentali, viale dei rododendri e serra monumentale neogotica-vetrata ("Oranżeria") collegata al castello.',
      visitExperience:
        'Passeggiata distesa lungo il grande viale dei tigli verso l’isolotto romantico nel bosco (con le antiche tombe di famiglia dei Tiele-Winckler nel boschetto appartato), sosta rigenerante al caffè dell’Orangerie tra palme e fiori e osservazione dei cavalli negli storici maneggi vicini.'
    },
    highlights: [
      {
        title: 'L’Orangerie Vetrata (Giardino d’Inverno) sul Lato Est',
        detail:
          'Luminoso padiglione in ferro e vetro inserito tra l’ala neogotica e il giardino, dove si cammina tutto l’anno tra alte palme, banani, felci arboree e zampilli di fontana a due passi dai tavolini della caffetteria.'
      },
      {
        title: 'Viale dei Rododendri e Azalee Centenarie',
        detail:
          'Oltre seimila arbusti e alberelli di rododendro — alcuni con tronchi nodosi risalenti all’Ottocento — formano spettacolari gallerie fiorite durante il celebre Festival dei Rododendri di maggio-giugno.'
      },
      {
        title: 'Canali, Ponticelli e Cimitero Familiare nel Bosco',
        detail:
          'Seguendo i sentieri oltre il ponte principale sul canale del parco ci si addentra tra querce monumentali e piccoli radure fino alle storiche sepolture ottocentesche dei conti proprietari nel boschetto silenzioso.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Direttamente attorno al Castello di Moszna (ul. Zamkowa 1) e sul lato orientale del complesso.',
      publicTransport: 'Medesimo accesso del Castello di Moszna (ideale in auto da Opole, 35 minuti, o autobus regionali sporadici da Krapkowice/Opole).',
      openingHoursNote: 'Il parco è aperto quotidianamente tutto l’anno dall’alba al tramonto; l’Orangerie segue gli orari di apertura del Castello. Verificare sul sito ufficiale.',
      ticketsNote: 'Nella stagione mite (aprile–ottobre, e in particolare durante la fioritura di maggio–giugno) è previsto un biglietto d’ingresso contenuto per il Parco (incluso o combinabile con l’Orangerie nei biglietti del castello; spesso gratuito nei mesi invernali). Verificare sul sito ufficiale.',
      officialSite: 'https://mosznazamek.pl',
      accessibility: 'I viali principali del parco attorno ai laghetti e la serra dell’Orangerie sono pianeggianti e comodi anche per passeggini e sedie a rotelle; i sentieri più remoti nel bosco presentano fondo sterrato.',
      tips: 'Proseguire fin oltre il grande prato oltre il ponte verso i campi posteriori: è lì che le fronde delle querce monumentali incorniciano da lontano tutte insieme le novantanove guglie del castello specchiate nel canale.',
      practicalSummary:
        'Il Parco e l’Orangerie circondano il Castello di Moszna e sono aperti tutti i giorni dell’anno. Verificare tariffe stagionali d’accesso (soprattutto in primavera durante la fioritura dei rododendri) sul sito ufficiale.'
    },
    curiosities: [
      'A poche centinaia di metri dietro i giardini del parco sorge tuttora una celebre scuderia statale di cavalli ("Stadnina Koni Moszna") erede degli allevamenti nobiliari ottocenteschi, visitabile lungo i viali limitrofi.'
    ],
    nearbyPlaceIds: ['moszna-castello', 'moszna-paczkow-glogowek-castello', 'opole-isola-pasieka']
  },
  {
    id: 'opole-brzeg-castello-dei-piast',
    cityId: 'opole',
    voivodeshipId: 'opole',
    nameIt: 'Brzeg: Castello dei Piast',
    namePl: 'Zamek Piastów Śląskich',
    zone: 'Brzeg sulla Rive dell’Oder',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.8617,
    lon: 17.4663,
    description: {
      presentation:
        'Sovrastando la pianura fluviale dell’Oder a metà strada fra Opole e Breslavia, il Castello dei Piasti Slesiani di Brzeg (Zamek Piastów Śląskich w Brzegu) è considerato per la bellezza e la ricchezza scultorea del suo grande portale d’ingresso e dei loggiati interni il "Wawel della Slesia", nonché uno dei monumenti rinascimentali più preziosi di tutta la Polonia. Sorta nel Duecento come roccaforte dei duchi Piasti locali e trasformata grandiosamente a metà Cinquecento da architetti e lapicidi italiani — tra cui Francesco e Jakob Parr — chiamati dal duca Giorgio II di Brzeg, la residenza ruota attorno a uno splendido cortile porticato a tre ordini sovrapposti di archi a tutto sesto di pura ispirazione waweliana. Sull’ala d’ingresso meridionale risplende la celebre Torre della Porta (Brama Wjazdowa), la cui facciata monumentale in arenaria reca scolpiti a figura intera i ventiquattro antenati dei Piasti polacchi e slesiani accanto ai ritratti a busto dei duchi fondatori.',
      historicalContext:
        'Documentata già nel 1235 come sede ducale dei Piasti di Legnica-Brzeg (linea diretta più longeva della prima dinastia reale polacca, estintasi proprio qui con la morte del quindicenne duca Giorgio Guglielmo nel 1675), la rocca medievale fu ricostruita tra il 1544 e il 1582 dal duca Giorgio II e da sua moglie Barbara di Brandeburgo su modello del Castello del Wawel di Cracovia. Colpita pesantemente dall’artiglieria prussiana durante l’assedio del 1741 sotto Federico il Grande — che ridusse il castello a deposito militare — fu salvata dall’oblio con un grandioso restauro storico tra il 1966 e il 1990 che ne ha fatto il Museo dei Piasti Slesiani.',
      artAndArchitecture:
        'Residenza ducale rinascimentale a tre ali attorno a un magnifico cortile porticato italiano a tre piani di colonne e logge, preceduta dall’ala meridionale con portale-arco trionfale scolpito (1554–1560) con galleria dinastica dei Piasti.',
      visitExperience:
        'Visita indimenticabile sia per lo splendore del cortile e dei busti scolpiti sul portale d’onore sia per il ricco museo interno con i sarcofagi principeschi dei Piasti, l’armeria e la galleria d’arte antica slesiana.'
    },
    highlights: [
      {
        title: 'La Torre-Portale con la Galleria Scultorea dei Ventiquattro Piasti',
        detail:
          'Sopra il fornice d’accesso e i busti dei duchi Giorgio II e Barbara si schiera un fregio lapideo monumentale con le figure scolpite dei principi e re Piasti da Piast il Carpentiere ai sovrani trecenteschi.'
      },
      {
        title: 'Il Cortile Porticato "Wawel della Slesia"',
        detail:
          'Tre ordini sovrapposti di logge colonnate rinascimentali restituiscono intatta la grazia delle corti italiane trapiantate in Slesia dai maestri comacini della famiglia Parr.'
      },
      {
        title: 'Museo dei Piasti Slesiani e Sarcofagi Ducali nella Cripta',
        detail:
          'Le sale espositive custodiscono i magnifici sarcofagi in stagno sbalzato e dorato degli ultimi Piasti slesiani, sculture gotiche slesiane, armi e ritratti principeschi.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Plac Zamkowy 1 nel settore nord-occidentale del centro storico di Brzeg (ca. 45 km a nord-ovest di Opole e 45 km a sud-est di Breslavia).',
      publicTransport: 'Collegamento ferroviario frequentissimo lungo la linea principale Breslavia–Opole (ca. 30–35 minuti da entrambe le città) fino alla stazione di Brzeg, poi 15 minuti a piedi dritti attraverso il centro storico.',
      openingHoursNote: 'Aperto di norma da martedì a domenica (chiuso il lunedì, con orari ridotti in inverno). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso al museo del castello contenuto (cortile spesso accessibile anche con biglietto ridotto o libero in fasce dedicate). Verificare sul sito ufficiale.',
      officialSite: 'https://zamek.brzeg.pl',
      accessibility: 'Il cortile lastricato e i livelli inferiori sono facilmente accessibili; i piani superiori museali e i sotterranei con i sarcofagi presentano scale storiche.',
      tips: 'Fermarsi attentamente davanti alla facciata del portale d’ingresso nelle prime ore del pomeriggio, quando la luce solare rade la pietra arenaria dorata mettendo in rilievo i ritratti scolpiti di tutti gli antichi principi polacchi.',
      practicalSummary:
        'Il Castello dei Piast di Brzeg dista soli trenta minuti di treno sia da Opole sia da Breslavia ed è chiuso di norma il lunedì. Controllare orari stagionali e biglietti sul sito del Museo dei Piasti Slesiani.'
    },
    curiosities: [
      'A differenza delle statue di re e principi altrove, gli scultori di Brzeg si ispirarono alle incisioni delle cronache storiche polacche del Cinquecento creando il ciclo dinastico lapideo più completo dell’intera Slesia.',
      'Proprio nella cappella di questo castello è documentato l’estremo commiato della dinastia più antica della Polonia: quando il giovane Giorgio Guglielmo morì nel 1675 a quindici anni di vaiolo dopo una battuta di caccia, con lui si chiuse definitivamente la linea maschile regnante dei Piasti dopo otto secoli.'
    ],
    nearbyPlaceIds: ['opole-brzeg-cappella-di-santedvige', 'opole-brzeg-porta-di-breslavia', 'opole-centro-storico-e-rynek']
  }
];
