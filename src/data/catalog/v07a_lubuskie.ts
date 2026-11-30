import { Place } from '../../types/guide';

export const PLACES_V07A: Place[] = [
  // ============================================================================
  // LUBUSKIE (LUBUSZ) — PARTE 1: ZIELONA GÓRA, ŁAGÓW, GORZÓW WIELKOPOLSKI (idx 255..265)
  // ============================================================================
  {
    id: 'zielon-zielona-gora-centro-storico-e-municipio',
    cityId: 'zielona-gora',
    voivodeshipId: 'lubusz',
    nameIt: 'Zielona Góra: Centro storico e Municipio',
    namePl: 'Zielona Góra: Centro storico e Municipio',
    zone: 'Territorio regionale',
    type: 'quartiere',
    stars: 1,
    categories: ['storico'],
    lat: 51.9392,
    lon: 15.5039,
    description: {
      presentation:
        'Adagiata tra dolci colline moreniche coperte di boschi e vigneti nella Polonia occidentale, Zielona Góra ("Verde Montagna", in tedesco Grünberg) conserva un vivace e armonioso centro storico pedonale raccolto attorno allo Stary Rynek, risparmiato miracolosamente dalle distruzioni della Seconda guerra mondiale. Cuore elegante della piazza lastricata è lo storico Municipio quattrocentesco e barocco-classicheggiante (Ratusz), riconoscibile per le candide facciate a timpani sagomati e per la caratteristica torre campanaria leggermente inclinata sormontata da un lanternino barocco. Tutt’attorno si aprono vie commerciali eleganti e palazzine borghesi otto-novecentesche in stile storicista e liberty lungo il grande corso pedonale Deptak (ul. Bohaterów Westerplatte e ul. Żeromskiego), popolate da caffè, cantine vinicole storiche e dalle decine di graziose statuette bronzee dei piccoli "Bacchus" ("Bachusiki") — folletti del vino disseminati sugli angoli e sulle fontane della città a ricordo della secolare vocazione vitivinicola locale.',
      historicalContext:
        'Fondata nel XIII secolo dai duchi piast della Bassa Slesia di Głogów (ottenne il diritto civico intorno al 1323), la città dovette la propria prosperità fin dal XIV secolo a due pilastri economici eccezionali: l’artigianato tessile dei panni di lana e soprattutto la viticoltura settentrionale sui pendii assolati circostanti, che la rese nel Seicento e Ottocento la capitale tedesca-slesiana del vino e dello spumante ("Sekt" di Grünberg, esportato fino a Berlino e Vienna). Rimasta intatta nel febbraio 1945 quando l’Armata Rossa vi entrò quasi senza combattimenti, divenne uno dei due capoluoghi del Voivodato di Lubusz, celebrando ogni settembre la celebre "Winobranie" (Festa della Vendemmia).',
      artAndArchitecture:
        'Impianto urbano medievale basso-slesiano attorno al Municipio quattro-settecentesco a torre inclinata, affiancato dalla torre difensiva medievale Wieża Łaziebna e da eleganti edifici secessione.',
      visitExperience:
        'Passeggiata rilassante senza auto lungo il Deptak e lo Stary Rynek, perfetta per andare a caccia delle simpatiche statuette bronzee dei "Bachusiki" e visitare le storiche cantine vinicole.'
    },
    highlights: [
      {
        title: 'Municipio storico (Ratusz) sullo Stary Rynek',
        detail:
          'Costruito originariamente nel XV secolo e trasformato tra Sei e Ottocento in forme barocco-classiciste, domina lo Stary Rynek con la sua torre sbilenca di cinquantaquattro metri e ospita la sala consiliare e l’ufficio informazioni turistiche ai piedi del palazzo.'
      },
      {
        title: 'Concattedrale di Santa Edvige e Torre Głodowa',
        detail:
          'Pochi passi a sud del Municipio sorgono la trecentesca Concattedrale gotica di Santa Edvige della Slesia in mattoni rossi e l’imponente Torre dei Bagni o della Fame (Wieża Łaziebna, 1487), unico baluardo superstite delle antiche porte urbiche medievali.'
      },
      {
        title: 'Percorso dei "Bachusiki" lungo il Deptak',
        detail:
          'Oltre sessanta piccole sculture in bronzo raffiguranti il dio Bacco in pose divertenti (fotografo, ciclista, vignaiolo, musicista) guidano curiosamente i visitatori lungo tutto il centro storico fino alla Palmiarnia.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore per Stary Rynek, Concattedrale, Torre Łaziebna e passeggiata sul Deptak',
      locationAndAccess: 'Cuore pedonale di Zielona Góra attorno a Stary Rynek e Aleja Niepodległości, facilmente raggiungibile dalla superstrada S3.',
      publicTransport: 'A 10 minuti a piedi lungo ul. Bohaterów Westerplatte dalla stazione ferroviaria principale Zielona Góra Główna.',
      openingHoursNote: 'Piazze e vie del centro storico sempre accessibili 24 ore su 24; la Torre Łaziebna e il Centro Informazioni Turistiche sul Municipio osservano orari diurni feriali o stagionali. Verificare sul sito ufficiale.',
      ticketsNote: 'La passeggiata nel centro è completamente gratuita.',
      officialSite: 'https://visitzielonagora.pl',
      accessibility: 'Il Rynek e il lungo viale pedonale Deptak sono quasi interamente piani e ben pavimentati con lastre larghe di granito adatte alle sedie a rotelle.',
      tips: 'Richiedere all’Ufficio Informazioni ai piedi del Municipio la mappa tascabile gratuita dei "Bachusiki" e della Strada del Vino e del Miele di Lubusz prima di esplorare i vicoli.',
      practicalSummary:
        'Il centro storico di Zielona Góra e lo Stary Rynek sono interamente pedonali e visitabili gratuitamente a ogni ora del giorno. L’accesso all’interno dell’Ufficio Turistico cittadino, alla storica Concattedrale e agli eventi della famosa festa della vendemmia "Winobranie" di settembre vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La leggera pendenza della torre del Municipio di Zielona Góra si notò già nei secoli passati a causa della falda freatica sabbiosa sottostante e venne stabilizzata durante i restauri senza raddrizzarla.',
      'La città è la capitale della tradizione vinicola polacca settentrionale: già nel 1826 a Zielona Góra nacque la celebre casa spumantistica Grempler & Co., prima produttrice di spumante metodo classico di tutta l’area tedesca-polacca.'
    ]
  },
  {
    id: 'zielon-zielona-gora-museo-del-vino',
    cityId: 'zielona-gora',
    voivodeshipId: 'lubusz',
    nameIt: 'Zielona Góra: Museo del Vino',
    namePl: 'Muzeum Wina',
    zone: 'Territorio regionale',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 51.9378,
    lon: 15.5072,
    description: {
      presentation:
        'Allestito nei suggestivi sotterranei voltati dell’ala storica del Museo della Terra di Lubusz in Aleja Niepodległości 15 nel centro cittadino, il Museo del Vino di Zielona Góra (Muzeum Wina) è l’unica istituzione museale pubblica in Polonia interamente consacrata alla storia millenaria della viticoltura e dell’arte enologica locale e centroeuropea. Tra grandi botti di rovere intagliate dell’Ottocento, antichi torchi lignei a vite di fattura slesiana, vetri soffiati, calici da degustazione e bottiglie storiche con le etichette delle famose cantine di Grünberg, il percorso espositivo guida il visitatore dal Medioevo — quando i primi filari di vite furono impiantati attorno alle chiese e alle colline cittadine intorno al XII–XIV secolo — fino al boom industriale ottocentesco dello spumante e alla spettacolare rinascita enologica degli ultimi decenni nella regione di Lubusz. Una particolare attenzione è dedicata agli attrezzi tradizionali dei vignaioli ("winnicy"), all’antica "Casa del Vignaiolo", alle vecchie mappe dei vigneti urbani scomparsi e ai riti folcloristici della grande festa annuale della Winobranie.',
      historicalContext:
        'Le prime raccolte museali sulla viticoltura della Slesia settentrionale cominciarono già nel 1922 nell’allora Heimatmuseum di Grünberg e trovarono una prima esposizione autonoma polacca nel 1966 all’interno del Museo Regionale. Ristrutturato e ampliato profondamente negli anni Duemila nelle antiche cantine dell’edificio di inizio Novecento in Aleja Niepodległości, il Museo del Vino è oggi uno dei quattro poli espositivi integrati del Museo della Terra di Lubusz insieme al Museo della Tortura e al Museo della Città, raccontando come Zielona Góra fu per secoli una delle zone vitivinicole più settentrionali di successo commerciale in Europa.',
      artAndArchitecture:
        'Sale museografiche sotterranee con grandi volte in mattoni intonacati e allestimenti tradizionali in rovere, ferro battuto e vetro espositivo.',
      visitExperience:
        'Visita compatta e affascinante sotto le volte del palazzo museale centrale, facilmente abbinabile nella stessa sede alle sale d’arte e alla cantina storica.'
    },
    highlights: [
      {
        title: 'Antichi torchi, botti intagliate e etichette di Grünberg',
        detail:
          'Tra i pezzi più scenografici figurano grandi torchi a trave del XVIII–XIX secolo, botti monumentali con stemmi gilde dei bottai e rarissime bottiglie originali dell’antica spumantistica Grempler & Co. del XIX secolo.'
      },
      {
        title: 'Collezione di calici, boccali e mappe dei vigneti storici',
        detail:
          'Vetrine illuminate custodiscono bicchieri in vetro di Slesia incisi con grappoli d’uva, boccali d’argento delle confraternite e antiche carte catastali che mostrano dove si estendevano oltre settanta ettari di viti dentro l’attuale città.'
      },
      {
        title: 'Sezione sulla Winobranie contemporanea',
        detail:
          'Fotografie storiche, costumi e trofei raccontano la celebre Festa della Vendemmia ("Dni Zielonej Góry – Winobranie") e la rinascita dei vitigni resistenti e delle piccole cantine artigianali lungo l’Oder.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti (in abbinamento alle altre gallerie del Museo della Terra di Lubusz)',
      locationAndAccess: 'All’interno del Muzeum Ziemi Lubuskiej in Aleja Niepodległości 15 a Zielona Góra (a soli 300 metri dal Municipio).',
      publicTransport: 'A 10 minuti a piedi dalla stazione ferroviaria centrale di Zielona Góra lungo Aleja Niepodległości.',
      openingHoursNote: 'Aperto da martedì a domenica (mercoledì–domenica nei mesi invernali o con chiusura del lunedì tutto l’anno). Verificare sul sito ufficiale.',
      ticketsNote: 'Compreso nel biglietto unico d’ingresso del Muzeum Ziemi Lubuskiej (talvolta previsto giorno gratuito settimanale secondo regolamento museale). Verificare sul sito ufficiale.',
      officialSite: 'https://mzl.zgora.pl',
      accessibility: 'L’edificio centrale del Museo della Terra di Lubusz è dotato di accesso agevolato tramite ascensore fino ai livelli espositivi principali.',
      tips: 'Visitare in abbinamento le cantine storiche ancora attive in città (come la Piwnica Winiarska al n. 20 di ul. Sowińskiego o la celebre tenuta a Stary Kisielin) per accompagnare la storia museale a una vera degustazione locale.',
      practicalSummary:
        'Il Museo del Vino è una sezione permanente del Muzeum Ziemi Lubuskiej e si visita con il biglietto generale del museo cittadino (chiuso il lunedì e nei principali festivi). L’allestimento è compatto e richiede circa quarantacinque minuti in aggiunta alle altre sale della stessa sede. Orari aggiornati e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Nell’Ottocento il vino leggero e un po’ aspro di Zielona Góra era famoso in tutta Europa con i nomignoli umoristici di "Dreimännerwein" (vino da tre uomini: uno che beve, due che lo reggono per non farlo scappare) oppure veniva convertito con successo in spumanti e cognac medicinali.',
      'Proprio la storica casa Grempler fu premiata già all’Esposizione Universale di Parigi del 1855 per i suoi spumanti prodotti sui pendii del fiume Oder.'
    ]
  },
  {
    id: 'zielon-zielona-gora-palmiarnia',
    cityId: 'zielona-gora',
    voivodeshipId: 'lubusz',
    nameIt: 'Zielona Góra: Palmiarnia',
    namePl: 'Palma House',
    zone: 'Territorio regionale',
    type: 'museo',
    stars: 1,
    categories: ['ambientale'],
    lat: 51.9347,
    lon: 15.5122,
    description: {
      presentation:
        'Sorgendo sulla cima panoramica della Collina del Vino (Wzgórze Winne) a poche centinaia di metri a sud-est del centro storico, la Palmiarnia di Zielona Góra unisce in maniera originale ed elegante la suggestione esotica di un grande giardino botanico tropicale coperto con la storia e il panorama dei vigneti cittadini. Il moderno edificio vetrato a grandi vetrate inclinate è sorto direttamente attorno e sopra la storica Casa del Vignaiolo del 1818 ("Dom Winiarza" o Villa Grempler), un’autentica casetta a graticcio neoclassica circondata da terrazzamenti vitati fin dall’Ottocento e oggi inglobata internamente tra palme alte diciotto metri, banani, ficus secolari, piante succulente e vasche con carpe koi. Salendo fino ai livelli superiori e alla terrazza panoramica vetrata che funge anche da ristorante panoramico, lo sguardo domina le geometrie verdi dei filari di vite sul versante della collina sottostante e il profilo intero della città di Zielona Góra.',
      historicalContext:
        'Nel 1818 l’imprenditore e mercante di panni August Grempler fece edificare sulla cima di questa collina la propria casa estiva di legno e muratura in mezzo ai vigneti della zona. Nel 1961 il Comune trasformò la vecchia casa di campagna costruendole attorno un primo padiglione vetrato esotico per esporre piante tropicali e una sala da ballo-ristorante. Ampliata radicalmente tra il 2006 e il 2009 fino a diventare una delle più alte strutture vetrate del genere in Polonia occidentale, integra nella hall stessa i vecchi muri bianchi della storica Casa del Vignaiolo ottocentesca.',
      artAndArchitecture:
        'Padiglione botanico contemporaneo in vetro e acciaio alto oltre venti metri costruito attorno alla casa vinicola storica del 1818 sul pendio terrazzato di Park Winny.',
      visitExperience:
        'Tappa piacevole e colorata in tutte le stagioni tra giardini tropicali indoor, acquari esotici e caffè panoramico affacciato sui vigneti della Collina del Vino.'
    },
    highlights: [
      {
        title: 'Padiglione Tropicale e Palma delle Canarie',
        detail:
          'Sotto l’altissima copertura vetrata crescono circa centocinquanta specie di piante esotiche — tra cui palme delle Canarie e da dattero alte fino a venti metri, orchidee, agrumi e giganteschi cactus — accanto a grandi acquari di pesci amazzonici.'
      },
      {
        title: 'Casa del Vignaiolo del 1818 (Dom Winiarza)',
        detail:
          'Incredibilmente conservata esattamente al centro del grande giardino d’inverno, la casetta di pietra e legno costruita da August Grempler oltre duecento anni fa funge oggi da affascinante sala storica per il ristorante.'
      },
      {
        title: 'Terrazza Panoramica su Park Winny e Labirinto Verde',
        detail:
          'Dai piani superiori della Palmiarnia si ammira la vista dall’alto sulle geometrie del Parco del Vino sottostante, con le pergole di vite storiche e il piccolo monumento a Bacco.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti (inclusa la passeggiata esterna tra i filari del Park Winny)',
      locationAndAccess: 'In ul. Wrocławska 12a su Wzgórze Winne, a circa 600 metri a sud-est dello Stary Rynek.',
      publicTransport: 'Fermate autobus MZK Palmiarnia / Wrocławska oppure 10 minuti a piedi lungo il Deptak e ul. Wrocławska.',
      openingHoursNote: 'Aperta tutto l’anno dal martedì alla domenica (lunedì solitamente chiusa per la parte botanica mentre il ristorante/terrazza può osservare orari propri). Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso al Park Winny esterno è gratuito; biglietto modesto o consumazione richiesta per la parte delle serre botaniche (in alcuni periodi l’ingresso alla serra esotica è stato libero o regolato da piccolo ticket d’ingresso). Verificare sul sito ufficiale.',
      officialSite: 'https://palmiarnia.zgora.pl',
      accessibility: 'Il complesso dispone di ascensore interno fino ai livelli panoramici superiori e vialetti interni piani senza gradini.',
      tips: 'Visitare nelle giornate invernali o uggiose per godersi il contrasto caldo e verde delle palme e delle orchidee mentre fuori nevica sui vigneti di Park Winny.',
      practicalSummary:
        'La Palmiarnia di Zielona Góra è aperta quasi tutto l’anno con chiusura settimanale del lunedì per la sezione botanica e orari più estesi in estate fino a sera. Anche la politica di accesso (biglietto simbolico per la serra tropicale e terrazza oppure libero accesso ristorativo) può variare per stagione o eventi privati. Orari aggiornati e modalità d’ingresso vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La grande palma delle Canarie al centro della serra è cresciuta così tanto negli ultimi decenni che il tetto del padiglione è dovuto essere rialzato nei restauri del 2006–2009 per evitarne il contatto con i vetri.',
      'La Palmiarnia ospita anche un percorso didattico su alcune piante storiche citate nella storia dei viaggi botanici polacchi e una collezione di rettili in terrari dedicati.'
    ]
  },
  {
    id: 'zielon-zielona-gora-torre-di-branibor',
    cityId: 'zielona-gora',
    voivodeshipId: 'lubusz',
    nameIt: 'Zielona Góra: Torre di Branibor',
    namePl: 'Wieża Braniborska',
    zone: 'Territorio regionale',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 51.9317,
    lon: 15.5247,
    description: {
      presentation:
        'Eretta sulla sommità boscosa di Braniborska Góra (202 m s.l.m., storicamente nota come Bismarckhöhe) nel settore sud-orientale di Zielona Góra, la Torre di Branibor (Wieża Braniborska) è un imponente belvedere ottocentesco in mattoni rossi e pietra che unisce memoria storica slesiana, osservatorio astronomico e vista panoramica sull’arco delle foreste lubusiane. Costruita nel 1859–1860 su iniziativa del medico cittadino Karl Friedrich Albert — e poi ampliata nel 1904–1908 — la torre alta oltre venti metri nacque originariamente come casa vinicola estiva con torretta d’osservazione ("Winzerhaus auf dem Rosenberg") e punto geodetico della città, prima di trasformarsi nel Novecento in sede storica di studi astronomici universitari. La sagoma caratteristica in mattoni scuri a pianta quadrata e ottagonale, sormontata da merlature neogotiche e dalla cupola astronomica aggiunta dall’Università di Zielona Góra negli anni Sessanta, domina oggi il parco boscoso delle alture di Zielona Góra e regala, nei giorni di apertura, ampi scorci sopra i boschi fino alla valle dell’Oder.',
      historicalContext:
        'Innalzata nel 1860 dal consigliere sanitario Karl Albert sul sito più panoramico a sud-est dell’abitato circondato allora da vigneti e frutteti, la costruzione fu presto acquistata dalla municipalità di Grünberg che nel 1904 vi aggiunse i corpi laterali trasformandola in celebre caffè escursionistico panoramico molto frequentato nei fine settimana. Dopo il 1945 ribattezzata Wieża Braniborska (in memoria dell’antica rotta verso il Brandeburgo o dell’antico castro), divenne sede nel 1967 del circolo astronomico e poi dal 1989 dell’Istituto di Astronomia dell’Università di Zielona Góra, dotato di cupola girevole per telescopi.',
      artAndArchitecture:
        'Torre belvedere storicista in mattoni rossi del 1860 in stile neomedievale romantico ("Burgenromantik"), integrata da padiglione e cupola osservativa novecentesca.',
      visitExperience:
        'Sosta escursionistica verde sui sentieri del Parco delle Alture Braniborskie a piedi o in bicicletta dal centro cittadino, con osservazione esterna sempre libera e possibili serate astronomiche pubbliche.'
    },
    highlights: [
      {
        title: 'Architettura neogotica in mattoni sulla collina (202 m)',
        detail:
          'La torre rossa immersa fra querce e pini conserva ancora i dettagli neogotici delle finestre ogivali, la base massiccia in pietra erratica e il profilo romantico dell’originaria torretta del 1860.'
      },
      {
        title: 'Osservatorio Astronomico e Planetario di ricerca',
        detail:
          'Gestita dall’Istituto di Astronomia universitario, la sommità ospita una cupola astronomica attiva per osservazioni didattiche e serate dedicate al cielo notturno ("Noce z Astronomią").'
      },
      {
        title: 'Passeggiata boschiva fino a Wzgórza Piastowskie e Park Winny',
        detail:
          'Dalla collina di Branibor si dipartono piacevoli percorsi forestali verso i vecchi terrazzamenti vitati abbandonati e il vicino centro scientifico Planetario Wenus nel centro di Zielona Góra.'
      }
    ],
    practical: {
      recommendedTime: '40 minuti inclusa la passeggiata collinare',
      locationAndAccess: 'In ul. Lubuska 2 / ul. Braniborska 71, circa 2 km a sud-est del centro di Zielona Góra.',
      publicTransport: 'Autobus urbani MZK dal centro fino alle fermate lungo ul. Wrocławska o ul. Lwowska, poi 10 minuti a piedi in salita attraverso il boschetto.',
      openingHoursNote: 'L’esterno della torre e il parco boschivo sono accessibili 24 ore su 24 tutto l’anno; l’accesso interno alla terrazza e alla cupola astronomica è gestito dall’Università di Zielona Góra esclusivamente durante serate astronomiche programmate, giornate aperte o su prenotazione di gruppi. Verificare sul sito ufficiale.',
      ticketsNote: 'La visita esterna e il parco sono gratuiti; eventuali aperture astronomiche serali o eventi universitari vengono comunicati sul sito dell’Istituto o del Planetario Wenus.',
      officialSite: 'https://astro.uz.zgora.pl',
      accessibility: 'Il sentiero fino al colle è sterrato in salita moderata; la torre ottocentesca interna ha scale a chiocciola non accessibili in sedia a rotelle.',
      tips: 'Chi è appassionato di astronomia dovrebbe informarsi preventivamente sul calendario delle osservazioni serali aperte al pubblico dell’Università di Zielona Góra oppure visitare il modernissimo Centrum Nauki Keplera – Planetarium Wenus nel centro cittadino.',
      practicalSummary:
        'La Torre di Branibor si ammira liberamente dall’esterno tutti i giorni immersa nel parco collinare di Zielona Góra; tuttavia, trattandosi di una sede universitaria dell’Istituto di Astronomia, la salita all’interno della torre e l’accesso alla cupola non sono aperti al turismo quotidiano ordinario bensì in occasione di eventi speciali e visite prenotate. Orari delle aperture pubbliche vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Dall’Osservatorio di Zielona Góra ospitato in questa torre e dai ricercatori locali sono partiti negli ultimi decenni importanti studi internazionali sulle pulsar e sui buchi neri.',
      'Il nome popolare ottocentesco del colle su cui sorge la torre era "Rosenberg" (Monte delle Rose) per via dei roseti e delle vigne che ricoprivano i fianchi esposti al sole fino al Novecento.'
    ]
  },
  {
    id: 'zielon-zielona-gora-museo-della-terra-di-lubusz',
    cityId: 'zielona-gora',
    voivodeshipId: 'lubusz',
    nameIt: 'Zielona Góra: Museo della Terra di Lubusz',
    namePl: 'Zielona Góra: Museo della Terra di Lubusz',
    zone: 'Territorio regionale',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 51.9378,
    lon: 15.5072,
    description: {
      presentation:
        'Situato lungo il viale alberato di Aleja Niepodległości al n. 15 dentro un solenne palazzo neobarocco e modernista del 1912 già sede del tribunale e degli uffici distrettuali, il Museo della Terra di Lubusz (Muzeum Ziemi Lubuskiej w Zielonej Górze) è la principale istituzione museale storica e artistica della parte meridionale del voivodato. Oltre al già celebre Museo del Vino ospitato nei sotterranei, l’edificio principale racchiude al suo interno un ventaglio ricchissimo e inatteso di collezioni permanenti e temporanee che spaziano dall’archeologia locale al Novecento polacco. Tra le gallerie più originali e visitate spiccano il singolare Museo dell’Antica Tortura e delle Pene Giudiziarie — allestito in atmosfere scenografiche sulle consuetudini penali medievali in Slesia — il Museo Storico della Città di Zielona Góra con antichi sigilli, mobili borghesi e storia delle fabbriche di tessuti, e la pregevole Galleria di Arte Moderna e Contemporanea Polacca, ricca di opere del gruppo "Złote Grono" e di artisti legati alla celebre Biennale di Zielona Góra degli anni Sessanta e Settanta.',
      historicalContext:
        'Fondato nel 1922 come museo civico della città tedesca di Grünberg, l’ente rinacque nel 1945 come Museo Comunale Polacco nell’ex casa della cultura, trasferendosi nel 1957 nell’ampio palazzo giudiziario del 1912 in Aleja Niepodległości, dotato successivamente di un nuovo padiglione espositivo moderno inaugurato nel 2020. Grazie alla sinergia con la celebre rassegna nazionale d’arte contemporanea "Wystawa i Sympozjum Złotego Grona" lanciata negli anni Sessanta, il museo accumulò una delle raccolte d’arte polacca postbellica più interessanti della Polonia occidentale.',
      artAndArchitecture:
        'Palazzo giudiziario primo-novecentesco in muratura intonacata ampliato nel 2018–2020 da un’ala moderna vetrata multifunzionale dotata di sale per mostre temporanee.',
      visitExperience:
        'Visita completa e variegata di circa un’ora e mezza capace di soddisfare appassionati di storia urbana, arte moderna e curiosità giuridiche medievali sotto lo stesso tetto.'
    },
    highlights: [
      {
        title: 'Museo della Città di Zielona Góra',
        detail:
          'Documenta settecento anni di storia urbana dai primi telai tessili slesiani del XIV secolo all’epoca della manifattura tessile Polska Wełna e ai cambiamenti demografici del secondo dopoguerra.'
      },
      {
        title: 'Museo delle Antiche Torture e Pene',
        detail:
          'Una sezione insolita e storicamente rigorosa illustra con gogne, ceppi, sedie d’interrogatorio e stampe d’epoca l’amministrazione della giustizia penale tra Medioevo ed età moderna in Slesia.'
      },
      {
        title: 'Galleria "Złote Grono" e Arte Polacca Contemporanea',
        detail:
          'Nella nuova ala e al piano superiore sono esposti dipinti e sculture di avanguardia polacca dagli anni Sessanta a oggi, con opere di Marian Szpakowski, Jerzy Nowosielski e Tadeusz Kantor, oltre alla pregevole sezione d’arte sacra gotico-barocca.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore per le gallerie principali (2 ore includendo il Museo del Vino nello stesso palazzo)',
      locationAndAccess: 'In Aleja Niepodległości 15 nel centro di Zielona Góra.',
      publicTransport: 'A 10 minuti a piedi dalla stazione ferroviaria Zielona Góra Główna lungo la principale arteria del centro.',
      openingHoursNote: 'Aperto da martedì a domenica in stagione calda (da mercoledì a domenica in mesi invernali) con chiusura settimanale del lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto unico d’ingresso valido per tutte le sezioni permanenti interne dello stabile (incluso Museo del Vino, Museo della Città e Galleria d’Arte). Verificare sul sito ufficiale.',
      officialSite: 'https://mzl.zgora.pl',
      accessibility: 'Dopo l’ampliamento moderno del 2020 il museo dispone di ingresso privo di barriere, ascensore tra tutti i piani principali e servizi igienici attrezzati.',
      tips: 'Controllare sul sito del museo il programma delle frequenti mostre temporanee nella nuova ala e ricordare che il biglietto include l’accesso a tutte le collezioni tematiche dell’edificio.',
      practicalSummary:
        'Il Museo della Terra di Lubusz è il polo museale centrale di Zielona Góra e raggruppa con un unico biglietto d’accesso le sezioni di storia cittadina, arte sacra, arte contemporanea, diritto penale antico e Museo del Vino. Chiude regolarmente il lunedì e varia leggermente l’orario di apertura fra inverno ed estate; orari e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il museo possiede anche una delle più vaste collezioni di tele ed esperimenti visivi di Marian Szpakowski e dell’avanguardia geometrica polacca degli anni Sessanta.',
      'Proprio la grande festa culturale di "Złote Grono" fece di Zielona Góra negli anni della Polonia popolare una delle sedi più libere e innovative per le arti visive nazionali.'
    ]
  },
  {
    id: 'zielona-gora-vigne',
    cityId: 'zielona-gora',
    voivodeshipId: 'lubusz',
    nameIt: 'Zielona Góra: vigneti',
    namePl: 'Winnice',
    zone: 'Territorio regionale',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 51.9347,
    lon: 15.5122,
    description: {
      presentation:
        'Adagiati sulle assolate pendici sabbioso-ghiaiose intorno a Zielona Góra e lungo le rive terrazzate dell’Oder, i vigneti della Terra di Lubusz (Winnice Zielonej Góry e Strada Lubusiana del Vino e del Miele) offrono un paesaggio collinare sorprendente a oltre cinquantadue gradi di latitudine nord — una delle regioni vitivinicole storiche più settentrionali d’Europa. Qui, dove già nel 1314 i cronisti ricordavano le vigne cittadine e nell’Ottocento oltre settecento ettari rivestivano le colline intorno all’abitato, la tradizione millenaria è rifiorita impetuosamente negli ultimi vent’anni: oltre quaranta aziende vinicole familiari e sperimentali coltivano varietà pregiate di Pinot Noir, Riesling, Johanniter, Solaris e Regent sulle dolci alture moreniche di Górzykowo, Zabór, Stary Kisielin e proprio sul versante di Park Winny sotto la Palmiarnia. Visitare questi filari significa passeggiare tra pergolati con vista sulla valle dell’Oder, scoprire l’avveniristico vigneto didattico pubblico di Zabór (il maggiore parco enologico sperimentale della Polonia) e degustare vini bianchi aromatici direttamente dai produttori.',
      historicalContext:
        'Portata probabilmente dai coloni franconi e fiamminghi nel XII–XIII secolo con l’espansione della viticoltura monastica cistercense, la vite attecchì straordinariamente intorno a Zielona Góra e Krosno Odrzańskie grazie al microclima mite creato dai venti occidentali e dai fianchi esposti a sud. Dopo aver raggiunto l’apice nel XIX secolo con millequattrocento ettari coltivati e grandi spumantifici a Grünberg, le gelate terribili degli anni Venti, la Seconda guerra mondiale e la nazionalizzazione comunista ne causarono l’estinzione quasi completa entro il 1977. Dal 2002, grazie a pionieri locali guidati da viticoltori come Mirosław Kuleba e i membri della Fondazione Gloria Monte, la Terra di Lubusz è tornata leader dell’enoturismo polacco moderno.',
      artAndArchitecture:
        'Paesaggio rurale a filari terrazzati su colline moreniche esposte a sud, arricchito dalle moderne cantine di degustazione, dall’Orto Storico delle Viti nel Park Winny e dal grande Vigneto Municipale di Zabór.',
      visitExperience:
        'Percorso enoturistico e naturalistico lungo la "Lubuski Szlak Wina i Miodu", perfetto tra primavera e settembre per camminate fra i filari e visite su prenotazione alle cantine.'
    },
    highlights: [
      {
        title: 'Vigneto Storico di Park Winny (Wzgórze Winne)',
        detail:
          'Proprio ai piedi della Palmiarnia nel centro di Zielona Góra sono stati reimpiantati i filari storici urbani su terrazze di mattoni e pietra, liberamente percorribili tutto l’anno con pannelli che illustrano gli antichi vitigni della regione.'
      },
      {
        title: 'Lubuski Centrum Winiarstwa e Vigneto di Zabór',
        detail:
          'A soli quindici chilometri a est lungo l’Oder, su trentacinque ettari di pendio meridionale vicino al castello di Zabór, si estende il più grande vigneto dimostrativo pubblico della Polonia gestito da vari produttori locali intorno a un moderno centro di degustazione.'
      },
      {
        title: 'Cantine storiche di Górzykowo e Festa di Winobranie',
        detail:
          'Tra i piccoli borghi sul fiume Oder come Górzykowo e Łaz (circa 12 km da Zielona Góra) sfilano cantine familiari come Winnica Miłosz e Stara Winna Góra, mentre a settembre l’intero centro cittadino ospita per nove giorni gli stand di tutte le cantine lubusiane durante Winobranie.'
      }
    ],
    practical: {
      recommendedTime: '1 ora per i filari di Park Winny (mezza giornata in auto o bici per Zabór e Górzykowo)',
      locationAndAccess: 'I filari urbani sorgono sul fianco di Park Winny (ul. Wrocławska 12a); i vigneti principali della Lubuski Szlak Wina i Miodu (Zabór, Górzykowo, Stary Kisielin) distano 8–18 km attorno a Zielona Góra.',
      publicTransport: 'Park Winny è a piedi dal centro; per Zabór e Górzykowo servono autobus regionali MZK/PKS, bicicletta lungo le piste ciclabili verso l’Oder o mezzo privato.',
      openingHoursNote: 'Le passeggiate esterne tra i filari di Park Winny e attorno a Zabór sono aperte tutto l’anno; le sale di degustazione e le cantine private aprono nei fine settimana estivi o su appuntamento telefonico preventivo. Verificare sul sito ufficiale.',
      ticketsNote: 'Camminare nei vigneti pubblici (Park Winny e zona esterna di Zabór) è gratuito; degustazioni e tour guidati in cantina presso i viticoltori privati sono a pagamento su prenotazione. Verificare sul sito ufficiale.',
      officialSite: 'https://szlakwinaimiodu.pl',
      accessibility: 'I sentieri attorno alla Palmiarnia e al Centro del Vino di Zabór hanno tratti pavimentati e accessibili; le file agricole sterrate tra le viti sono invece in pendenza erbosa.',
      tips: 'Se si viaggia fuori dal periodo della grande Festa di Winobranie (seconda settimana di settembre), contattare sempre un paio di giorni prima le cantine private lungo la Lubuski Szlak Wina i Miodu per concordare l’orario di degustazione.',
      practicalSummary:
        'I vigneti cittadini sul fianco del Park Winny di Zielona Góra sono sempre accessibili gratuitamente per passeggiate panoramiche. Per visitare le cantine produttive e le sale degustazione attorno a Zabór e Górzykowo lungo la Strada del Vino e del Miele è necessaria quasi sempre la prenotazione diretta presso i produttori o la visita durante i weekend aperti e la Festa della Vendemmia di settembre; elenco produttori e orari sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il vitigno "Pinot Noir" era noto storicamente a Zielona Góra con il vecchio nome slesiano di "Grünberger", mentre oggi prosperano soprattutto vitigni resistenti al freddo e aromatici come Solaris e Johanniter.',
      'Durante i nove giorni settembrini di "Winobranie" il sindaco della città consegna simbolicamente le chiavi di Zielona Góra a Bacco in persona mentre un trenino turistico ("Winobus") porta i visitatori direttamente tra i filari delle cantine rurali.'
    ]
  },
  {
    id: 'lagow-lagow-castello-dei-cavalieri',
    cityId: 'lagow-zagan',
    voivodeshipId: 'lubusz',
    nameIt: 'Łagów: Castello dei Cavalieri',
    namePl: 'Zamek Joannitów',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 1,
    categories: ['storico'],
    lat: 52.3347,
    lon: 15.2928,
    description: {
      presentation:
        'Adagiato sull’istmo verdissimo e sottile che separa le acque cristalline del Lago Łagowskie e del Lago Trześniowskie nella regione dei laghi di Lubusz, il Castello dei Cavalieri Ospitalieri di San Giovanni (Zamek Joannitów w Łagowie) è una delle più pittoresche roccaforti medievali della Polonia occidentale. Innalzato nella seconda metà del Trecento dai Cavalieri Giovanniti su un colle strategico a difesa della frontiera tra il Brandeburgo, la Grande Polonia e la Slesia, il complesso quadrilatero in mattoni rossi e pietra conserva l’aspetto severo ed evocativo delle commende cavalleresche medievali. Il simbolo inconfondibile del castello — e dell’intera cittadina nota come la "Perla della Terra di Lubusz" — è la massiccia torre di guardia alta trentacinque metri che svetta sopra i tetti a tegole rosse e le chiome dei faggi secolari: salendo lungo la scala interna si raggiunge una terrazza panoramica straordinaria sospesa esattamente tra i due grandi laghi glaciali. Oggi l’edificio ospita uno storico hotel-ristorante e sale gotiche visitabili con volte a stella e caminetti d’epoca.',
      historicalContext:
        'Il borgo di Łagów fu acquisito nel 1347–1350 dall’Ordine dei Cavalieri di San Giovanni (Baliato di Brandeburgo dei Giovanniti), che attorno al 1350 avviarono la costruzione del castello fortificato in muratura a dominio del passaggio sull’istmo lacustre. Sede stabile della commenda fino alla secolarizzazione prussiana dei beni dell’ordine nel 1810, il castello subì ampliamenti barocchi e ottocenteschi nelle ali residenziali e nella sommità della torre. Risparmiato dai combattimenti della Seconda guerra mondiale nel 1945 e adibito dal dopoguerra a casa creativa degli storici dell’arte e poi a struttura ricettiva storica visitabile, custodisce ancora la bella Sala dei Cavalieri e l’antica cucina gotica.',
      artAndArchitecture:
        'Castello di commenda cavalleresca gotico trecentesco a corte chiusa in laterizio rosso, sormontato da alta torre quadrata-ottagonale belvedere e circondato da due porte urbiche storiche sull’istmo (Porta Polacca e Porta Marchijska).',
      visitExperience:
        'Visita breve ma scenograficamente indimenticabile: salita sulla torre panoramica per ammirare i due laghi affiancati e passeggiata tra le vecchie porte cittadine del borgo di Łagów.'
    },
    highlights: [
      {
        title: 'Torre panoramica di 35 metri tra i due laghi',
        detail:
          'Salendo le scale storiche interne della torre si arriva al ballatoio merlato sommitale da cui si abbraccia la stretta lingua di terra di Łagów sospesa fra le acque smeraldine dei laghi Trześniowskie e Łagowskie e la foresta di faggi del Parco Paesaggistico.'
      },
      {
        title: 'Cortile dei Giovanniti e Sala dei Cavalieri',
        detail:
          'Il cortile interno lastricato mantiene la severa volumetria medievale e introduce alle antiche sale del pianterreno con possenti volte gotiche a costoloni e una singolare cappa piramidale nell’antica cucina cavalleresca.'
      },
      {
        title: 'Porta Polacca e Porta Marchijska sull’istmo',
        detail:
          'A soli duecento metri a est e ovest del castello, le due porte cittadine tardo-medievali e cinquecentesche (in mattoni e graticcio) chiudevano l’accesso militare allo stretto istmo lacustre.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti per il castello e la torre (1,5 ore includendo il borgo tra le porte storiche)',
      locationAndAccess: 'In ul. Kościuszki 3 al centro di Łagów, a circa 45 km a nord-ovest di Zielona Góra nei pressi dell’autostrada A2 (uscita Łagów / Torzym).',
      publicTransport: 'Autobus regionali da Świebodzin (stazione ferroviaria sulla linea Varsavia–Poznań–Berlino) fino al centro di Łagów in circa 25 minuti.',
      openingHoursNote: 'Il cortile del Castello e la salita panoramica alla torre sono aperti tutti i giorni durante le ore diurne (orari più estesi in estate, ridotti o condizionati dal meteo invernale). Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso al cortile libero o consumazione al caffè; piccolo biglietto d’ingresso richiesto presso la reception/torre per salire sulla terrazza panoramica. Verificare sul sito ufficiale.',
      officialSite: 'https://www.zamek-lagow.pl',
      accessibility: 'Il cortile inferiore del castello è accessibile dal parco adiacente, mentre la torre di trentacinque metri possiede esclusivamente scale storiche strette e ripide.',
      tips: 'Salire sulla torre nel pomeriggio tardo quando il sole illumina la superficie del Lago Trześniowskie e fare poi una passeggiata nel fresco dei faggi lungo la riva nord.',
      practicalSummary:
        'Il Castello dei Cavalieri Giovanniti di Łagów funziona oggi come struttura storico-ricettiva aperta quotidianamente ai visitatori esterni per il cortile, la sala caffetteria e soprattutto la salita alla torre panoramica con modesto biglietto. Gli orari di accesso alla torre durante la stagione fredda o in caso di vento forte vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Fin dal 1969 il borgo e il cortile del castello di Łagów ospitano ogni giugno il celebre "Lubuskie Lato Filmowe", il più antico festival cinematografico polacco attualmente attivo.',
      'Proprio la collocazione strategica tra due profondi laghi di origine glaciale rendeva l’accesso all’istmo di Łagów difendibile da un manipolo ristretto di cavalieri attraverso le sole due porte alle estremità.'
    ]
  },
  {
    id: 'lagow-lagow-lago-lagowskie',
    cityId: 'lagow-zagan',
    voivodeshipId: 'lubusz',
    nameIt: 'Łagów: Lago Łagowskie',
    namePl: 'Jezioro Łagowskie',
    zone: 'Territorio regionale',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 52.3244,
    lon: 15.2878,
    description: {
      presentation:
        'Disteso direttamente a sud dell’istmo storico del Castello dei Giovanniti, il Lago Łagowskie (Jezioro Łagowskie) forma insieme al contiguo e più profondo Lago Trześniowskie il celeberrimo specchio d’acqua gemello che ha valso a Łagów l’appellativo di "Perla della Terra di Lubusz". Lungo oltre tre chilometri in un solco glaciale allungato e stretto, orlato da colline verdi ricoperte di antichi faggi e da canneti intatti, il lago colpisce per l’eccezionale trasparenza e purezza turchese-smeraldo delle sue acque, tutelate rigorosamente come "zona del silenzio" priva di motoscafi a motore termico. Collegato al vicino Lago Trześniowskie tramite uno stretto canale navigabile sotto un pittoresco ponticello pedonale proprio nel cuore della cittadina, il Lago Łagowskie invita tanto a nuotare nelle calette sabbiose e sulle spiagge comunali quanto a pagaiare in kayak, pedalò o SUP all’ombra dei boschi, oppure a passeggiare lungo il sentiero panoramico costiero che regala scorci romantici sulle mura e sulla torre del castello riflesse sull’acqua.',
      historicalContext:
        'Scavato circa dodicimila anni fa dalle acque subglaciali dell’ultima glaciazione baltica lungo la medesima faglia che prosegue a nord nel Lago Trześniowskie (profondo quasi sessanta metri, tra i più profondi del Paese), il Lago Łagowskie raggiunge una profondità più dolce intorno ai tredici metri e si riscalda più rapidamente in estate. Divenuto località climatica e di villeggiatura già nell’Ottocento prussiano con stabilimenti balneari in legno e barche a remi, dal 1985 costituisce il perno acquatico centrale del Parco Paesaggistico di Łagów (Łagowski Park Krajobrazowy).',
      artAndArchitecture:
        'Lago glaciale a canale in zona protetta acustica, orlato da piccole spiagge sabbiose, moli in legno, ponticello di collegamento con il Lago Trześniowskie e sentieri boscosi costieri.',
      visitExperience:
        'Relax estivo in riva all’acqua, noleggio kayak o barche elettriche silenziose passando sotto il ponte tra i due laghi e passeggiata lungolago al tramonto.'
    },
    highlights: [
      {
        title: 'Canale di collegamento fra i due Laghi Gemelli',
        detail:
          'A pochi passi dal Castello un breve canale fiancheggiato da canneti e attraversato da un ponticello pedonale unisce il Lago Łagowskie al gemello Lago Trześniowskie, permettendo ai kayakisti e ai pedalò di passare comodamente da uno specchio d’acqua all’altro.'
      },
      {
        title: 'Spiagge lacustri, Pontili in legno e Zona del Silenzio',
        detail:
          'Sulle sponde settentrionali e orientali si trovano spiagge sabbiose curate e pontili balneari immersi nel profumo dei boschi, dove vige il divieto totale di navigazione a motore a scoppio garantendo acque calme e limpide.'
      },
      {
        title: 'Anello pedonale intorno alla sponda orientale e Viadotto ferroviario',
        detail:
          'Costeggiando la riva orientale su comodi sentieri nel bosco si osserva l’imponente viadotto ad archi in mattoni del 1909 alto ventiquattro metri sospeso sulla valle all’ingresso di Łagów.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore per una gita in kayak/barca tra i due laghi e passeggiata costiera (o intera giornata estiva)',
      locationAndAccess: 'Immediatamente a sud del centro e del Castello di Łagów lungo ul. Zamkowa e ul. 1 Lutego.',
      publicTransport: 'A 5 minuti a piedi dalla fermata degli autobus centrali di Łagów.',
      openingHoursNote: 'Sponde, sentieri intorno al lago e spiagge pubbliche sono aperti sempre 24 ore su 24; i noleggi nautici e il servizio di salvataggio balneare operano da metà giugno a fine agosto o settembre. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso alle rive e alle spiagge comunali è gratuito (a pagamento solo il noleggio di kayak, pedalò o barche a remi/elettriche).',
      officialSite: 'https://lagow.pl',
      accessibility: 'Il tratto di passeggiata lungolago accanto all’istmo e presso le spiagge principali ha accessi piani in legno o lastricato; il sentiero forestale completo attorno al lago presenta tratti su radici e terriccio.',
      tips: 'Noleggiare un kayak per un paio d’ore ed esplorare sia le calme insenature meridionali del Lago Łagowskie sia la spettacolare riva selvaggia e profonda del Lago Trześniowskie oltre il canale di collegamento.',
      practicalSummary:
        'Il Lago Łagowskie è liberamente accessibile tutto l’anno gratuitamente lungo i suoi sentieri e moli. Le attività balneari attrezzate e i punti di noleggio canoe e pedalò sono attivi nei mesi estivi (giugno–agosto e weekend di settembre) nel pieno rispetto della zona ecologica del silenzio. Eventi nautici e servizi stagionali sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Mentre il Lago Łagowskie è lungo e relativamente basso (max circa 13 metri), il suo gemello subito a nord — il Lago Trześniowskie (o Ciecz) — sprofonda fino a 58,8 metri, risultando il lago più profondo dell’intera Regione di Lubusz.',
      'Proprio la pendenza scoscesa delle rive del vicino viadotto ferroviario del 1909 e i due laghi azzurri creano l’unico scorcio quasi alpino di tutta la pianura lubusiana occidentale.'
    ]
  },
  {
    id: 'lagow-lagow-parco-paesaggistico',
    cityId: 'lagow-zagan',
    voivodeshipId: 'lubusz',
    nameIt: 'Łagów: Parco paesaggistico',
    namePl: 'Łagowski Park Krajobrazowy',
    zone: 'Territorio regionale',
    type: 'parco-paesaggistico',
    stars: 1,
    categories: ['ambientale'],
    lat: 52.3083,
    lon: 15.275,
    description: {
      presentation:
        'Esteso per oltre quattromilanovecento ettari intorno all’abitato di Łagów — con un’ampia fascia cuscinetto boscosa che avvolge la parte più suggestiva della regione dei laghi di Lubusz — il Parco Paesaggistico di Łagów (Łagowski Park Krajobrazowy) tutela un paesaggio morenico post-glaciale di rara bellezza collinare, insolitamente mosso rispetto alle vaste pianure della Polonia occidentale. Oltre il sessanta per cento della superficie del parco è ricoperto da dense e luminose faggete atlantiche e boschi misti di querce e pini ("Buczyna Łagowska" e "Nad Jeziorem Trześniowskim"), incisi da valli glaciali profonde, piccoli laghi limpidi senza emissari ("oczka wodne") e alte colline di spinta glaciale che culminano nei duecentoventisette metri del monte Bukowiec, la vetta più alta del parco. Una rete ben segnalata di sentieri escursionistici e ciclabili invita a scoprire riserve naturali protette popolatissime da tassi, cervi, falchi pescatori, castori e rarissime orchidee di bosco, oltre a piccole torri panoramiche e sorgenti fredde sotto i faggi.',
      historicalContext:
        'Istituito ufficialmente nel maggio 1985 per salvaguardare la purezza dei laghi di Łagów e gli straordinari boschi di faggio di origine naturale attorno al Lago Trześniowskie dall’espansione incontrollata del turismo balneare e dall’agricoltura intensiva, il Parco ingloba al proprio interno diverse riserve naturali integrali istituite già negli anni Settanta e Ottanta — in particolare "Nad Jeziorem Trześniowskim" (la più ampia riserva di faggeta della zona) e "Pawski Ług", preziosa torbiera relitta con piante carnivore come la drosera. Fa parte dell’ente regionale Zespół Parków Krajobrazowych Województwa Lubuskiego.',
      artAndArchitecture:
        'Riserva paesaggistica glaciale a colline moreniche ripide e valli lacustri, attrezzata con sentieri naturalistici didattici, belvederi forestali e punti d’osservazione attorno alle torbiere.',
      visitExperience:
        'Escursioni fresche e silenziose a piedi o in mountain bike attraverso le faggete monumentali sopra il Lago Trześniowskie e la riserva torbosa di Pawski Ług.'
    },
    highlights: [
      {
        title: 'Riserva di Faggeta "Nad Jeziorem Trześniowskim"',
        detail:
          'Costeggiando i versanti scoscesi del lago settentrionale lungo il sentiero escursionistico rosso, si cammina sotto volte verdissime di faggi ultracentenari alti oltre trenta metri che scendono fino a sfiorare le acque limpide.'
      },
      {
        title: 'Riserva Torbiera di "Pawski Ług" e Monte Bukowiec',
        detail:
          'Nel settore occidentale del parco una passerella lignea conduce sopra l’ecosistema delicato della torbiera alta di Pawski Ług tra muschi sfagni, pini nani di torbiera e pini silvestri, non lontano dai sentieri che salgono al monte Bukowiec (227 m).'
      },
      {
        title: 'Anelli ciclabili e Falconeria naturale del Parco',
        detail:
          'Numerosi tracciati segnalati uniscono Łagów ai villaggi boschivi di Gronów, Jemiołów e Żelechów passando fra piccoli laghi isolati frequentati da gru cenerine e nibbi reali.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore per il sentiero attorno al Lago Trześniowskie o il percorso fino a Pawski Ług',
      locationAndAccess: 'I sentieri partono direttamente dal centro di Łagów (zona Parco e riva nord del Castello) estendendosi verso Gronów, Jemiołów e Sieniawa.',
      publicTransport: 'Punto d’accesso principale facilmente raggiungibile a piedi dalla fermata autobus di Łagów.',
      openingHoursNote: 'L’intero parco paesaggistico e i sentieri segnalati sono aperti 24 ore su 24 tutto l’anno (rispettando il divieto di uscire dai sentieri segnati all’interno delle riserve naturali strette).',
      ticketsNote: 'L’ingresso nel Parco Paesaggistico di Łagów e nei relativi sentieri è interamente gratuito.',
      officialSite: 'https://www.zpkwl.gorzow.pl',
      accessibility: 'Trattandosi di area collinare forestale con forti pendenze glaciali e fondi su terra e radici, gran parte dei sentieri richiede scarpe da escursionismo e buona mobilità; tratti facili esistono subito lungo il bordo meridionale vicino a Łagów.',
      tips: 'Visitare le faggete di Łagów tra fine ottobre e inizio novembre per uno degli spettacoli di foliage autunnale ramato e dorato più intensi dell’intera Polonia occidentale.',
      practicalSummary:
        'Il Parco Paesaggistico di Łagów è accessibile gratuitamente e senza limiti d’orario tutto l’anno lungo i sentieri segnati attorno ai laghi e nelle riserve naturali di faggeta e torbiera. All’interno delle riserve integrali vige l’obbligo rigoroso di non abbandonare i percorsi segnalati né accendere fuochi. Cartine aggiornate ed eventuali chiusure forestali vanno verificate sul sito ufficiale.'
    },
    curiosities: [
      'Sul versante occidentale del Lago Trześniowskie sorge lungo la passeggiata un angolo pittoresco noto come "Sokolnik", dove secondo la tradizione si addestravano anticamente i falchi per i cavalieri di Łagów.',
      'La torbiera protetta di Pawski Ług conserva rari relitti botanici risalenti all’epoca fredda post-glaciale di oltre diecimila anni fa.'
    ]
  },
  {
    id: 'gorzow-gorzow-wielkopolski-cattedrale',
    cityId: 'gorzow-wielkopolski',
    voivodeshipId: 'lubusz',
    nameIt: 'Gorzów Wielkopolski: Cattedrale',
    namePl: 'Katedra',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'storico'],
    lat: 52.7308,
    lon: 15.2383,
    description: {
      presentation:
        'Eretta esattamente al centro della piazza storica del centro cittadino pochi passi a nord delle rive del fiume Warta, la Cattedrale dell’Assunzione della Beata Vergine Maria (Katedra Wniebowzięcia Najświętszej Maryi Panny) è l’edificio più antico e l’emblema architettonico indiscusso di Gorzów Wielkopolski. Costruita alla fine del Duecento e nella prima metà del Trecento in severo e maestoso gotico in mattoni rossi ("Backsteingotik") al tempo dell’antica Landsberg an der Warthe, la basilica a sala a tre navate colpisce per l’imponente torre occidentale alta quasi sessanta metri, caratterizzata da arcate cieche gotiche, contrafforti massicci e da un elegante coronamento barocco-rinascimentale a lanterna ottagonale aggiunto nel Seicento. Varcando l’ingresso si scopre un interno solenne e luminoso dalle alte volte a stella e a crociera sostenute da snelli pilastri ottagonali, arricchito da preziose opere storiche: l’altare rinascimentale-manierista intagliato del XVII secolo, i frammenti di affreschi tardomedievali riemersi durante i restauri e l’importante belvedere sommitale sulla torre cattedrale recentemente restaurata.',
      historicalContext:
        'Iniziata poco dopo la fondazione civica della città nel 1257 per volontà dei margravi ascanidi del Brandeburgo come chiesa parrocchiale di Santa Maria (Marienkirche), fu consacrata attorno al 1290–1300 e completata con la grande torre occidentale nei primi decenni del Trecento, diventando dal 1537 tempio luterano cittadino fino alla fine della Seconda guerra mondiale. Risparmiata dal tragico incendio del febbraio 1945 che distrusse gran parte del centro storico circostante, divenne subito il fulcro della ricostituita Chiesa cattolica nelle Terre Occidentali (dal 1992 Cattedrale della Diocesi di Zielona Góra-Gorzów) accogliendo san Giovanni Paolo II nel giugno 1997. Dopo un grave incendio elettrico che colpì proprio la torre campanaria il 1° luglio 2017, la Cattedrale è stata magistralmente restaurata e dotata di nuovo percorso turistico nella torre.',
      artAndArchitecture:
        'Chiesa a sala tardoromanica-gotica baltica in mattoni rossi (XIII–XIV sec.) con presbiterio poligonale cinquecentesco, portali ogivali strombati e torre di 57 m sormontata da copertura barocco-rinascimentale.',
      visitExperience:
        'Visita raccolta e ricca di storia medievale nel cuore del centro cittadino, coronabile con la salita al livello panoramico della torre dopo il recente restauro post-2017.'
    },
    highlights: [
      {
        title: 'Navata gotica a sala e Altare Rinascimentale-Manierista',
        detail:
          'All’interno l’aula a tre navate di pari altezza sorprende per i possenti pilastri ottagonali e custodisce il grande retablo cinquecentesco-seicentesco intagliato insieme a rari epitaffi storici e al crocifisso gotico.'
      },
      {
        title: 'Torre della Cattedrale e piattaforma panoramica',
        detail:
          'Dopo il meticoloso restauro seguito all’incendio del 2017, la torre monumentale ha riaperto al pubblico un percorso espositivo e un punto panoramico verso la valle del Warta e il ponte storico.'
      },
      {
        title: 'Piazza del Mercato Antico e Fontana di Pauckscha',
        detail:
          'Subito davanti all’abside della Cattedrale si apre lo Stary Rynek dominato dalla celebre fontana ottocentesca di Pauckscha con figure allegoriche del lavoro e del fiume Warta.'
      }
    ],
    practical: {
      recommendedTime: '30–45 minuti (1 ora con eventuale salita alla torre panoramica)',
      locationAndAccess: 'In ul. Obotrycka 10 / Stary Rynek nel centro di Gorzów Wielkopolski.',
      publicTransport: 'Fermate tram (linee 1, 2, 3) e bus Katedra proprio sul fianco dello Stary Rynek (a 12 minuti a piedi dalla stazione ferroviaria di Gorzów Wielkopolski).',
      openingHoursNote: 'La Cattedrale è aperta tutti i giorni per culto e visite compatibilmente con gli orari delle messe; l’accesso turistico alla torre campanaria segue orari specifici stagionali o tramite guida concordata. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso in Cattedrale è gratuito; l’eventuale percorso panoramico ed espositivo nella torre prevede un modesto biglietto o contributo. Verificare sul sito ufficiale.',
      officialSite: 'https://katedragorzow.pl',
      accessibility: 'Accesso piano dal sagrato fino all’aula della Cattedrale tramite rampa laterale; la salita nella torre campanaria utilizza scale storiche.',
      tips: 'Passeggiare subito dopo la visita per cinque minuti verso sud fino al nuovo viale Bulwar Nadwarciański sulla riva del fiume Warta per ammirare il profilo della Cattedrale dal lungofiume.',
      practicalSummary:
        'La Cattedrale di Gorzów Wielkopolski accoglie gratuitamente i visitatori ogni giorno fuori dagli orari delle sante messe parrocchiali. Le nuove modalità di accesso turistico alla torre campanaria restaurata dopo il 2017 variano in base alla stagione e alla disponibilità dei custodi: orari delle messe e aperture della torre vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Quando l’incendio scoppiato nel luglio 2017 danneggiò gravemente le travature lignee della torre della Cattedrale, la mobilitazione civica in tutta la Polonia e anche in Germania permise di ricostruire l’orologio e la lanterna in tempi record.',
      'Proprio la piccola statua settecentesca in ghisa e bronzo della Fontana di Pauckscha davanti alla cattedrale fu scelta come simbolo storico della riconciliazione e rinascita della città nel dopoguerra.'
    ]
  },
  {
    id: 'gorzow-gorzow-wielkopolski-museo-lubuskie',
    cityId: 'gorzow-wielkopolski',
    voivodeshipId: 'lubusz',
    nameIt: 'Gorzów Wielkopolski: Museo Lubuskie',
    namePl: 'Gorzów Wielkopolski: Museo Lubuskie',
    zone: 'Territorio regionale',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 52.7336,
    lon: 15.2286,
    description: {
      presentation:
        'Con sede rappresentativa centrale nell’incantevole Villa di Gustav Schroeder (Willa Schroedera) al n. 35 di via Warszawska, immersa in un quieto giardino romantico a breve distanza dal centro di Gorzów Wielkopolski, il Museo Lubuskie intitolato a Jan Dekert (Muzeum Lubuskie im. Jana Dekerta) è il principale polo museale storico-artistico della parte settentrionale del voivodato. Costruita nel 1903 come elegante dimora neobarocca-liberty per il ricco industriale locale di reti e cavi Gustav Schroeder, la villa conserva intatte le splendide boiserie in legno scuro, gli stucchi sui soffitti, le vetrate colorate sullo scalone padronale e le grandi stufe in maiolica, offrendo una cornice straordinariamente suggestiva alle sue collezioni. Oltre alle sale storiche dell’appartamento borghese dell’Ottocento-Novecento e alla ricca pinacoteca d’arte polacca contemporanea (inclusi il gabinetto numismatico e tesori d’arte sarmata e sacrale medievale), l’istituzione coordina in città anche lo storico Granaio sul Warta (Spichlerz), la Fattoria Museo (Zagroda Młyńska) di Bogdaniec e il Museo Fortificato di Santok.',
      historicalContext:
        'La villa fu edificata tra il 1902 e il 1903 su disegno dell’architetto berlino-stettinese o locale per la famiglia dell’imprenditore tessile e industriale Gustav Schroeder. Nel 1945 vi sorse il primo museo civico polacco nella nuova Gorzów grazie al lavoro pionieristico degli studiosi locali, diventando poi dal 1975 Museo Regionale intitolato all’illuminista Jan Dekert (celebre sindaco di Varsavia legato alla Costituzione del 3 Maggio). Negli ultimi decenni il complesso ha sviluppato un’intensa attività di valorizzazione tanto della storia di Landsberg an der Warthe quanto della memoria culturale dei nuovi abitanti giunti nel 1945 dalle regioni orientali polacche (Kresy).',
      artAndArchitecture:
        'Villa padronale borghese neobarocca-jugendstil del 1903 con scalone ligneo, veranda giardino, vetrate liberty e sale storiche arredate accanto alle sezioni museali dello Spichlerz e di Santok.',
      visitExperience:
        'Visita raffinata e varia in due passi: gli eleganti interni d’epoca e la galleria artistica di Villa Schroeder più il vecchio Granaio barocco sulla riva opposta del Warta.'
    },
    highlights: [
      {
        title: 'Interni Liberty-Neobarocchi di Villa Schroeder',
        detail:
          'Salendo lo scalone scolpito illuminato da vetrate floreali si attraversano la sala da pranzo nobiliare con mobili ebanizzati, il salone della musica e gli ambienti borghesi autentici della prima metà del Novecento.'
      },
      {
        title: 'Galleria d’Arte Contemporanea e Gabinetto Numismatico',
        detail:
          'Al piano superiore e nelle sale attigue sono esposte importanti collezioni d’arte sacra medievale, ritratti di corte polacchi e dipinti novecenteschi, oltre a uno dei più ricchi tesoretti numismatici della Polonia occidentale.'
      },
      {
        title: 'Granaio Storico sul Warta (Spichlerz, filiale)',
        detail:
          'In ul. Fabryczna 1–3, esattamente sull’altra riva del fiume Warta dentro un autentico granaio a graticcio del 1765, un’altra filiale dello stesso Museo custodisce splendide collezioni sulla storia della città, sui vecchi mestieri e sull’identità della Gorzów multiculturale.'
      }
    ],
    practical: {
      recommendedTime: '1 ora per Villa Schroeder (altri 45 minuti visitando anche lo Spichlerz oltre il ponte)',
      locationAndAccess: 'Sede centrale (Zespół Willowo-Ogrodowy) in ul. Warszawska 35 a Gorzów Wielkopolski, a circa 1 km a est del centro.',
      publicTransport: 'Fermata tram (linee 1 e 3) Muzeum / Warszawska esattamente davanti al cancello della villa (5 minuti dal centro).',
      openingHoursNote: 'Aperto da martedì a domenica; chiuso il lunedì e nelle festività nazionali principali. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto economico per singola sede o cumulativo valido per Villa Schroeder e lo Spichlerz sul Warta (previsto generalmente un giorno feriale gratuito alla settimana secondo regolamento). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumlubuskie.pl',
      accessibility: 'Il parco e il pianterreno della Villa Schroeder sono agevoli; il piano superiore presenta scale storiche originali in legno.',
      tips: 'Acquistare il biglietto combinato per visitare nella stessa giornata anche l’antico Granaio a graticcio (Spichlerz) in ul. Fabryczna sulla sponda sinistra del Warta.',
      practicalSummary:
        'Il Museo Lubuskie a Villa Schroeder apre da martedì a domenica con chiusura settimanale del lunedì e orari variabili in base alla stagione. Le esposizioni temporanee si alternano tra la Villa e il vicino Spichlerz sul fiume. Orari esatti di ciascuna filiale e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La proprietà Schroeder prima della guerra comprendeva anche le fabbriche di reti da pesca e cavi in canapa più grandi della Germania orientale, i cui vecchi edifici industriali si scorgono tuttora lungo il quartiere.',
      'Proprio nella filiale di Santok gestita dallo stesso museo (12 km a est) sorgeva una delle più importanti roccaforti di confine medievali polacche chiamate dal cronista Gallo Anonimo "la chiave e la guardia del Regno".'
    ]
  }
];
