import { City } from '../../../types/guide';

export const GERMAN_CITIES: City[] = [
  {
    id: 'berlino',
    nameIt: 'Berlino',
    namePl: 'Berlin',
    voivodeshipId: 'berlino',
    lat: 52.5200,
    lon: 13.4050,
    isMajorHub: true,
    featured: true,
    overview:
      'Capitale federale di straordinaria densità museale e storica, Berlino racconta il Novecento europeo meglio di qualsiasi altra metropoli, tra l’eleganza neoclassica di Unter den Linden e Gendarmenmarkt, i cinque templi dell’arte dell’Isola dei Musei, i cortili creativi delle Hackesche Höfe e le cicatrici preservate del Muro.',
    geography:
      'Adagiata nella valle glaciale della Sprea alla confluenza con la Havel, pianeggiante e solcata da canali, grandi parchi urbani come il Tiergarten e laghi occidentali immersi nei boschi.',
    historyIntro: [
      'Sorta nel XIII secolo attorno ai due nuclei mercantili medievali di Berlin e Cölln (ancora leggibili nel raccolto Nikolaiviertel), fu trasformata dagli Hohenzollern in grande capitale prussiana barocca e neoclassica tra Seicento e Ottocento grazie alle architetture di Andreas Schlüter, Knobelsdorff e Karl Friedrich Schinkel.',
      'Divenuta metropoli industriale e laboratorio culturale d’avanguardia nella Repubblica di Weimar, fu poi capitale del regime nazionalsocialista, devastata nel 1945 e divisa in due settori contrapposti dalla Guerra Fredda fino alla notte del 9 novembre 1989.',
      'Dopo la riunificazione del 1990 e il ritorno del Parlamento nel rinnovato Reichstag di Norman Foster, Berlino ha ricucito le proprie ferite urbane affiancando alla memoria storica una delle scene artistiche, musicali e museali più vitali del pianeta.',
    ],
    distinctiveTraits: [
      'Isola dei Musei Patrimonio UNESCO con raccolte archeologiche ed europee di valore mondiale dal Pergamonmuseum al Neues Museum.',
      'Salotto neoclassico di Gendarmenmarkt con il Konzerthaus di Schinkel e le cupole gemelle dei Duomi Francese e Tedesco.',
      'Stratificazione continua tra memorie prussiane, memoriali del XX secolo (Olocausto, Topografia del Terrore, Bernauer Straße) e cortili operosi come le Hackesche Höfe.',
      'Doppio volto storico tra Berlino Est (Alexanderplatz, Nikolaiviertel, Rotes Rathaus) e l’antica Berlino Ovest attorno a Kurfürstendamm e alla Gedächtniskirche.',
      'Rete di parchi, fiumi e infrastrutture ciclistiche e ferroviarie urbane tra le più vaste d’Europa.',
    ],
    recommendedDuration: '4–5 giorni',
    zones: [
      {
        id: 'berlino-mitte-musei',
        title: 'Mitte Storico, Unter den Linden e Isola dei Musei',
        subtitle: 'Il cuore prussiano e imperiale',
        description:
          'Dalla Porta di Brandeburgo e dalla cupola del Reichstag ai grandi musei UNESCO della Sprea, fino a Gendarmenmarkt, Nikolaiviertel e Alexanderplatz.',
        placeIds: [
          'berlino-porta-brandeburgo',
          'berlino-isola-dei-musei',
          'berlino-pergamon-neues',
          'berlino-duomo',
          'berlino-reichstag',
          'berlino-gendarmenmarkt',
          'berlino-nikolaiviertel-rotes-rathaus',
          'berlino-alexanderplatz-tv',
        ],
      },
      {
        id: 'berlino-muro-novecento',
        title: 'Memorie del Muro, Quartieri e Berlino Ovest',
        subtitle: 'Novecento, cortili creativi e regge',
        description:
          'I luoghi simbolici dell’Olocausto, della Guerra Fredda e di Bernauer Straße affiancati alle Hackesche Höfe, alla Gedächtniskirche su Kurfürstendamm e a Charlottenburg.',
        placeIds: [
          'berlino-memoriale-olocausto',
          'berlino-east-side-gallery',
          'berlino-topografia-checkpoint',
          'berlino-hackesche-hofe-prenzlauer',
          'berlino-gedachtniskirche-kudamm',
          'berlino-charlottenburg',
        ],
      },
    ],
    nearbyIds: ['potsdam', 'brandeburgo-havel', 'spreewald-cottbus'],
    practicalCity: {
      gettingThere:
        'Aeroporto Berlino-Brandeburgo (BER) collegato in 30 min al centro con FEX/RE8 o S9; stazioni ferroviarie ICE principali: Berlin Hauptbahnhof, Ostbahnhof e Südkreuz.',
      localTransport:
        'Rete integrata BVG/VBB con U-Bahn, S-Bahn, tram (soprattutto est) e autobus nelle zone tariffarie AB (città) o ABC (include Potsdam e aeroporto BER).',
      neighborhoods:
        'Mitte per i musei e la storia, Kreuzberg e Neukölln per vita serale e canali, Prenzlauer Berg per viali ottocenteschi, Charlottenburg per eleganza e shopping.',
      gastronomy:
        'Currywurst, Döner Kebab nato proprio a Berlino, Eisbein, Kartoffelsuppe, birra Berliner Weisse e cucine internazionali in ogni quartiere.',
      cityCardOrTips:
        'Museumspass Berlin (3 giorni su oltre 30 musei statali) o WelcomeCard AB/ABC; prenotare gratuitamente con settimane di anticipo la salita alla cupola del Reichstag.',
    },
  },
  {
    id: 'potsdam',
    nameIt: 'Potsdam',
    namePl: 'Potsdam',
    voivodeshipId: 'brandeburgo',
    lat: 52.3906,
    lon: 13.0645,
    isMajorHub: true,
    overview:
      'Capitale del Brandeburgo adagiata fra i laghi della Havel alle porte di Berlino, Potsdam incanta con l’immenso paesaggio UNESCO di Sanssouci voluto da Federico il Grande, il barocco rinnovato di Alter Markt, il Quartiere Olandese, la colonia russa Alexandrowka e il Palazzo di Cecilienhof sede della Conferenza del 1945.',
    geography:
      'Distesa tra ampi specchi d’acqua e bracci boscosi del fiume Havel, collegata a Berlino da ponti storici come la Glienicker Brücke — il celebre «ponte delle spie».',
    historyIntro: [
      'Scelta nel Seicento dal Grande Elettore e poi dal Re Soldato Federico Guglielmo I come guarnigione e residenza reale, venne trasformata da Federico II il Grande nel XVIII secolo in uno dei massimi giardini paesaggistici rococò d’Europa attorno alla vigna terrazzata di Sanssouci.',
      'Nei secoli successivi re e imperatori aggiunsero l’Orangerie rinascimentale, il belvedere sul Pfingstberg, la colonia lignea russa di Alexandrowka, il quartiere in mattoni olandesi e il nuovo centro monumentale di Alter Markt con la Nikolaikirche di Schinkel.',
      'Nel luglio-agosto 1945 il palazzo in stile cottage di Cecilienhof ospitò Churchill, Truman e Stalin per definire i confini europei del dopoguerra, mentre gli studi di Babelsberg segnarono la storia del cinema espressionista e moderno.',
    ],
    distinctiveTraits: [
      'Vasto paesaggio culturale UNESCO tra le vigne di Sanssouci, il Neues Palais, l’Orangerieschloss e il Padiglione Cinese.',
      'Architetture internazionali uniche: dal Quartiere Olandese in mattoni rossi alla colonia russa di isbe lignee di Alexandrowka.',
      'Alter Markt rinato con la cupola neoclassica della Nikolaikirche e i capolavori impressionisti del Museo Barberini.',
      'Luoghi chiave del Novecento: Conferenza del 1945 a Cecilienhof e studi cinematografici storici di Babelsberg.',
    ],
    recommendedDuration: '1–2 giorni',
    zones: [
      {
        id: 'potsdam-parco-sanssouci',
        title: 'Parco di Sanssouci e Regge Occidentali',
        subtitle: 'Rococò federiciano e giardini reali',
        description:
          'Le terrazze vitate di Sanssouci, il maestoso Neues Palais, l’Orangerieschloss con il Padiglione Cinese e il mulino storico olandese.',
        placeIds: [
          'potsdam-sanssouci',
          'potsdam-neues-palais',
          'potsdam-orangerie-drachenhaus',
          'potsdam-quartiere-olandese',
        ],
      },
      {
        id: 'potsdam-laghi-novecento',
        title: 'Centro Storico, Neuer Garten, Babelsberg e Havel',
        subtitle: 'Piazze neoclassiche, colonie e isole',
        description:
          'Dal salotto urbano di Alter Markt con Nikolaikirche e Barberini fino ad Alexandrowka, al Belvedere sul Pfingstberg, a Cecilienhof, Babelsberg e all’Isola dei Pavoni.',
        placeIds: [
          'potsdam-alter-markt-nikolaikirche',
          'potsdam-alexandrowka-pfingstberg',
          'potsdam-cecilienhof',
          'potsdam-babelsberg',
          'potsdam-isola-pavoni',
        ],
      },
    ],
    nearbyIds: ['berlino', 'brandeburgo-havel'],
    practicalCity: {
      gettingThere:
        'In soli 25–35 minuti dal centro di Berlino con i treni regionali RE1 fino a Potsdam Hauptbahnhof oppure S-Bahn S7.',
      localTransport:
        'Tram e autobus frequenti dalla stazione centrale agli ingressi del Parco di Sanssouci e a Cecilienhof; ottima rete ciclabile pianeggiante.',
      neighborhoods:
        'Holländisches Viertel con caffè e librerie, zona intorno a Brandenburger Straße e Alter Markt, Neuer Garten lungo il lago Jungfernsee.',
      gastronomy:
        'Torte tradizionali nelle pasticcerie del Quartiere Olandese, piatti di pesce di lago (Luccioperca della Havel) e birre prussiane.',
      cityCardOrTips:
        'Il biglietto Sanssouci+ consente l’accesso cumulativo ai castelli visitabili in giornata; prenotare online il Museo Barberini per evitare code alle mostre.',
    },
  },
  {
    id: 'spreewald-cottbus',
    nameIt: 'Spreewald e Cottbus',
    namePl: 'Spreewald / Cottbus',
    voivodeshipId: 'brandeburgo',
    lat: 51.8490,
    lon: 14.0180,
    overview:
      'Labirinto d’acqua protetto come Riserva della Biosfera UNESCO a sud-est di Berlino — con il villaggio senza auto di Lehde attraversato da trecento canali — affiancato dalla città lusaziana di Cottbus, dalle sue torri medievali, dal Museo Sorabo e dallo scenografico Parco di Branitz con le piramidi erbose del principe Pückler.',
    geography:
      'Pianura alluvionale glaciale in cui il fiume Sprea si dirama in centinaia di canali navigabili (Fließe) fra prati umidi e boschi di ontani, fino alle colline modellate di Cottbus in Bassa Lusazia.',
    historyIntro: [
      'Abitata fin dall’Alto Medioevo dalla minoranza slava occidentale dei Sorbi/Vendi, la regione ha preservato una cultura bilingue inconfondibile fatta di architetture rurali in tronchi di legno, costumi cerimoniali e orticoltura su isole alluvionali.',
      'A Cottbus, antico centro tessile marchionale lungo la Sprea, l’eccentrico paesaggista e scrittore principe Hermann von Pückler-Muskau creò a metà Ottocento il Parco di Branitz trasformando un terreno sabbioso in un giardino romantico di specchi d’acqua e tumuli piramidali.',
    ],
    distinctiveTraits: [
      'Navigazione silenziosa sui tradizionali barconi spinti a pertica (Kähne) o in kayak tra i canali della Biosfera UNESCO.',
      'Il borgo-isola pedonale di Lehde e il museo etnografico delle fattorie in tronchi della Lusazia.',
      'Le iconiche piramidi verdi sull’acqua e il castello rococò nel Parco paesaggistico di Branitz.',
      'Segnaletica bilingue tedesco-soraba, Torre di Spremberg, Teatro Liberty e Museo Wendisches a Cottbus.',
    ],
    recommendedDuration: '1–2 giorni',
    zones: [
      {
        id: 'spreewald-canali',
        title: 'Canali dello Spreewald e Villaggio di Lehde',
        subtitle: 'Biosfera UNESCO e vita sull’acqua',
        description:
          'Partenze in barca o kayak dai porti di Lübbenau verso la riserva naturale dei canali e le case rurali in tronchi del villaggio-isola di Lehde.',
        placeIds: ['spreewald-riserva', 'spreewald-lehde-museo'],
      },
      {
        id: 'cottbus-branitz-centro',
        title: 'Cottbus Storica e Parco di Branitz',
        subtitle: 'Piramidi romantiche e cultura soraba',
        description:
          'Le piazze dell’Altmarkt, la torre di Spremberg, il teatro Jugendstil, il Museo Sorabo e il grandioso parco paesaggistico del principe Pückler.',
        placeIds: ['cottbus-branitz', 'cottbus-altmarkt', 'cottbus-spremberger-wendisches'],
      },
    ],
    nearbyIds: ['berlino', 'dresda'],
    practicalCity: {
      gettingThere:
        'Collegata ogni ora da Berlino Ostkreuz/Hauptbahnhof con i regionali RE2 (Lübbenau in circa 65 minuti, Cottbus in 85 minuti).',
      localTransport:
        'A piedi dalla stazione di Lübbenau al porto fluviale (15 min) o lungo gli argini in bicicletta fino a Lehde; a Cottbus rete urbana di tram verso Branitz.',
      neighborhoods:
        'Il porto storico di Lübbenau, il villaggio-isola rurale di Lehde (privo di traffico auto) e l’Altmarkt barocco di Cottbus.',
      gastronomy:
        'Cetrioli sottaceto dello Spreewald (Spreewälder Gurken IGP in molte varianti), olio di lino con quark e patate lesse (Leinöl mit Quark), pesce d’acqua dolce.',
      cityCardOrTips:
        'Prenotare le escursioni in barca a pertica (Kahnfahrt) al mattino per attraversare i canali secondari prima dei gruppi pomeridiani.',
    },
  },
  {
    id: 'brandeburgo-havel',
    nameIt: 'Brandenburg an der Havel e Chorin',
    namePl: 'Brandenburg an der Havel / Chorin',
    voivodeshipId: 'brandeburgo',
    lat: 52.4125,
    lon: 12.5316,
    overview:
      '«Culla della Marca»: tra le tre isole fluviali di Brandenburg an der Havel — con la Cattedrale romanico-gotica sulla Dominsel, la straordinaria facciata traforata di Santa Caterina, il Municipio medievale con la statua di Rolando e l’ex Convento di San Paolo — insieme allo splendido monastero cistercense in mattoni di Chorin.',
    geography:
      'Terre d’acqua tra i meandri e i laghi naturali del fiume Havel a ovest di Potsdam e i boschi glaciali della Schorfheide verso il confine polacco.',
    historyIntro: [
      'Sorta attorno al X secolo sull’antica roccaforte slava di Brennaburg su un’isola della Havel, la città diede nome all’intero Margraviato di Brandeburgo e rimase sede episcopale e centro mercantile di tre nuclei civici autonomi fino all’epoca moderna.',
      'A testimoniare la forza artistica del Medioevo marchionale restano monumentali chiese a sala del Gotico baltico in mattoni rossi e verdi invetriati — su tutte St. Katharinen — nonché l’Abbazia cistercense di Chorin, celebre capolavoro architettonico protetto immerso nei boschi.',
    ],
    distinctiveTraits: [
      'Cattedrale di San Pietro e Paolo sull’isola silenziosa della Dominsel con cripta e museo diocesano.',
      'Chiesa di Santa Caterina (St. Katharinen), vertice assoluto del Gotico baltico in laterizio invetriato.',
      'Municipio Storico dell’Altstadt con la statua di Rolando e l’ex Monastero di San Paolo convertito in Museo Archeologico del Land.',
      'Abbazia cistercense di Chorin immersa nelle foreste glaciali della Schorfheide.',
    ],
    recommendedDuration: '1–1,5 giorni',
    zones: [
      {
        id: 'brandeburgo-gotico',
        title: 'Dominsel, Altstadt e Neustadt sull’Havel',
        subtitle: 'Tre isole storiche in mattoni',
        description:
          'Il Duomo vescovile sull’isola, il Municipio medievale con Rolando, la chiesa gotica di Santa Caterina con le antiche porte e il Pauli-Kloster.',
        placeIds: [
          'brandenburg-duomo',
          'brandenburg-municipio',
          'brandenburg-st-katharinen',
          'brandenburg-pauli-monastero',
        ],
      },
      {
        id: 'chorin-schorfheide',
        title: 'Abbazia Cistercense di Chorin',
        subtitle: 'Capolavoro monastico nei boschi',
        description:
          'Escursione nella Marca settentrionale fino all’abbazia in laterizio di Chorin sul lago Amtssee.',
        placeIds: ['chorin-abbazia'],
      },
    ],
    nearbyIds: ['potsdam', 'berlino'],
    practicalCity: {
      gettingThere:
        'Da Berlino Zoologischer Garten o Hauptbahnhof in 45 minuti con il treno regionale RE1; Chorin è raggiungibile in 40 minuti da Berlin Gesundbrunnen (RE3).',
      localTransport:
        'Tram e autobus urbani collegano la stazione di Brandenburg an der Havel alle tre isole storiche (Dominsel, Altstadt, Neustadt), facilmente percorribili anche a piedi.',
      neighborhoods:
        'Dominsel silenziosa attorno alla cattedrale in mattoni, la raccolta Altstadt e i vicoli di Neustadt attorno a St. Katharinen.',
      gastronomy:
        'Zuppa di pesce d’acqua dolce della Havel, luccioperca arrosto, patate con salsa alla senape e pasticceria marchionale.',
      cityCardOrTips:
        'Cercare lungo le vie della città i piccoli «carlini» in bronzo dell’umorista Loriot (Vicco von Bülow), nativo proprio di Brandenburg an der Havel.',
    },
  },
  {
    id: 'monaco',
    nameIt: 'Monaco di Baviera',
    namePl: 'München',
    voivodeshipId: 'baviera',
    lat: 48.1351,
    lon: 11.5820,
    isMajorHub: true,
    featured: true,
    overview:
      'Capitale bavarese dove l’eleganza rinascimentale e barocca dei Wittelsbach convive con la vivacità dei Biergärten sotto i castagni, grandi musei europei d’arte nel Kunstareal, il Deutsches Museum, la scenografia tensostrutturata dell’Olympiapark e la memoria severa di Dachau.',
    geography:
      'Distesa sull’altopiano prealpino lungo le acque verde-azzurre del fiume Isar, a meno di un’ora di treno dai laghi e dalle cime delle Alpi Bavaresi.',
    historyIntro: [
      'Fondata nel 1158 da Enrico il Leone come mercato sul ponte del sale sull’Isar, divenne per oltre sette secoli capitale del Ducato, dell’Elettorato e infine del Regno di Baviera sotto la dinastia dei Wittelsbach, che la dotò di regge, teatri, viali italiani e pinacoteche.',
      'Segnata nell’Ottocento dall’impronta neoclassica di re Ludovico I (Leo von Klenze, Gärtner) e nel primo Novecento dal movimento espressionista del Blaue Reiter, fu tragicamente anche teatro dell’ascesa del nazismo e sede del primo campo di concentramento a Dachau.',
      'Ricostruita con fedeltà storica dopo il 1945 e rilanciata dai Giochi Olimpici del 1972 con le avveniristiche tensostrutture di Frei Otto, unisce oggi un centro storico pedonale vivace a istituzioni culturali di prima grandezza.',
    ],
    distinctiveTraits: [
      'Atmosfera mitteleuropea definita «la città più settentrionale d’Italia» dalla Theatinerkirche e dall’Hofgarten alla Feldherrnhalle.',
      'Quartiere museale del Kunstareal: Alte Pinakothek, Pinakothek der Moderne e Glyptothek antica.',
      'Centro storico vivace attorno a Marienplatz, al campanile di San Pietro («Alter Peter») e ai banchi gourmet del Viktualienmarkt.',
      'Englischer Garten più esteso di Central Park con i surfisti sull’Eisbach e complesso olimpico di Frei Otto con il museo BMW Welt.',
      'Memoriale del Campo di Concentramento di Dachau alle porte settentrionali della metropoli.',
    ],
    recommendedDuration: '3–4 giorni',
    zones: [
      {
        id: 'monaco-centro-residenza',
        title: 'Altstadt, Residenza, Hofgarten e Englischer Garten',
        subtitle: 'Cuore medievale e palazzi dei Wittelsbach',
        description:
          'Da Marienplatz, Frauenkirche, torre di San Pietro e Viktualienmarkt alla fastosa Residenza reale, alla Theatinerkirche gialla, all’Hofgarten e al grande parco sull’Isar.',
        placeIds: [
          'monaco-marienplatz',
          'monaco-san-pietro-viktualienmarkt',
          'monaco-frauenkirche',
          'monaco-residenza',
          'monaco-theatinerkirche-hofgarten',
          'monaco-englischer-garten',
        ],
      },
      {
        id: 'monaco-musei-regge-memoria',
        title: 'Kunstareal, Nymphenburg, Olympiapark e Dachau',
        subtitle: 'Pinacoteche, regge e memoria',
        description:
          'I grandi musei del Kunstareal, il Deutsches Museum della scienza, la reggia estiva di Nymphenburg, le vele dell’Olympiapark con BMW Welt e il Memoriale di Dachau.',
        placeIds: [
          'monaco-alte-pinakothek',
          'monaco-pinakothek-kunstareal',
          'monaco-deutsches-museum',
          'monaco-nymphenburg',
          'monaco-olympiapark-bmw',
          'monaco-dachau-memoriale',
        ],
      },
    ],
    nearbyIds: ['alpi-bavaresi', 'norimberga', 'ratisbona'],
    practicalCity: {
      gettingThere:
        'Aeroporto Franz Josef Strauß (MUC) collegato da S1 e S8 (40 min); München Hauptbahnhof crocevia ICE verso Italia (Brennero), Austria e tutta la Germania.',
      localTransport:
        'Rete MVV eccellente di U-Bahn, S-Bahn, tram storici e autobus; biglietti giornalieri singoli o di gruppo molto convenienti.',
      neighborhoods:
        'Altstadt-Lehel attorno a Marienplatz, Maxvorstadt per i musei e l’università, Schwabing per viali liberty e caffè, Haidhausen per atmosfere di quartiere.',
      gastronomy:
        'Weißwurst al mattino (tradizionalmente prima di mezzogiorno) al Viktualienmarkt, stinco croccante Schweinshaxe, Brezel e birrerie storiche Hofbräuhaus, Augustiner e Paulaner.',
      cityCardOrTips:
        'La domenica i musei statali bavaresi (Alte Pinakothek, Pinakothek der Moderne, Glyptothek) costano solo 1 €. Per Dachau prendere la S2 fino a Dachau Bahnhof e poi il bus 726.',
    },
  },
  {
    id: 'norimberga',
    nameIt: 'Norimberga',
    namePl: 'Nürnberg',
    voivodeshipId: 'baviera',
    lat: 49.4521,
    lon: 11.0767,
    isMajorHub: true,
    overview:
      'Seconda città della Baviera e antica città libera del Sacro Romano Impero, Norimberga affascina con il possente Castello Imperiale Kaiserburg, la casa di Albrecht Dürer, la Weißgerbergasse a graticcio, grandi chiese gotiche come San Sebaldo e San Lorenzo e l’imprescindibile percorso storico sul nazismo e sul Processo del 1945-46.',
    geography:
      'Attraversata dal fiume Pegnitz nella media Franconia su un colle arenaceo fortificato da cinque chilometri di mura medievali ancora quasi intere.',
    historyIntro: [
      'Elevata a fulcro politico dell’Impero dalla Bolla d’Oro del 1356, tra Quattro e Cinquecento Norimberga visse un’età aurea di arti, oreficeria, cartografia e stampa con Albrecht Dürer, Adam Kraft e Veit Stoß.',
      'Nel XX secolo subì la strumentalizzazione propagandistica dei grandi raduni nazisti sull’area del Reichsparteitagsgelände e le «Leggi di Norimberga» del 1935, divenendo poi nel 1945–46 la sede del Tribunale Militare Internazionale e oggi «Città della Pace e dei Diritti Umani».',
    ],
    distinctiveTraits: [
      'Cerchia muraria con ottanta torri, fossato e il cortile artigiano Handwerkerhof ai margini del centro.',
      'Doppio quartiere gotico attorno alle chiese di San Sebaldo e San Lorenzo, alla Frauenkirche e allo Schöner Brunnen sull’Hauptmarkt.',
      'Casa di Albrecht Dürer, l’Ospedale dello Spirito Santo sospeso sul Pegnitz e i vicoli a graticcio della Weißgerbergasse.',
      'Germanisches Nationalmuseum con la Via dei Diritti Umani e rigoroso Centro di Documentazione sul passato nazista.',
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'norimberga-imperiale-durer',
        title: 'Kaiserburg, Sebalder Altstadt e Hauptmarkt',
        subtitle: 'Castello, Dürer e piazze imperiali',
        description:
          'Dalla fortezza imperiale Kaiserburg e dalla casa di Albrecht Dürer lungo la Weißgerbergasse fino a San Sebaldo, Frauenkirche, Fontana Bella e Ospedale dello Spirito Santo.',
        placeIds: [
          'norimberga-kaiserburg',
          'norimberga-casa-durer',
          'norimberga-weissgerbergasse-handwerkerhof',
          'norimberga-sebaldus-heilig-geist',
          'norimberga-hauptmarkt',
          'norimberga-frauenkirche-fontana',
        ],
      },
      {
        id: 'norimberga-lorenzo-musei-novecento',
        title: 'Lorenzer Altstadt, Musei e Novecento',
        subtitle: 'Gotico, Diritti Umani e memoria',
        description:
          'Oltre il Pegnitz tra la chiesa di San Lorenzo, il grande Germanisches Nationalmuseum e il Centro di Documentazione nell’area ex-nazista.',
        placeIds: [
          'norimberga-san-lorenzo',
          'norimberga-germanisches-museum',
          'norimberga-centro-documentazione',
        ],
      },
    ],
    nearbyIds: ['bamberga', 'rothenburg-baviera', 'wurzburg', 'ratisbona'],
    practicalCity: {
      gettingThere:
        'A soli 60–70 minuti di treno ICE da Monaco Hauptbahnhof e ben collegata a Francoforte, Berlino e Würzburg.',
      localTransport:
        'Centro storico integralmente pedonale; per il Dokumentationszentrum prendere il tram 6 o 8 o la S-Bahn S2/S3 fino a Frankenstadion/Dutzendteich.',
      neighborhoods:
        'Sebalder Altstadt sotto il castello con vicoli e birrerie; Lorenzer Altstadt con grandi assi commerciali e musei.',
      gastronomy:
        'Nürnberger Rostbratwurst (tre salsicce piccole IGP su panino «Drei im Weggla»), pan speziato Nürnberger Lebkuchen e Rotbier rossa locale.',
      cityCardOrTips:
        'La Nürnberg Card copre tutti i musei civici e il trasporto pubblico per 48 ore; vedere il carillon Männleinlaufen della Frauenkirche alle 12:00 in punto.',
    },
  },
  {
    id: 'bamberga',
    nameIt: 'Bamberga',
    namePl: 'Bamberg',
    voivodeshipId: 'baviera',
    lat: 49.8988,
    lon: 10.9028,
    overview:
      '«Città sui sette colli» e «Piccola Venezia» della Franconia lungo il fiume Regnitz, Bamberga conserva intatto il proprio centro Patrimonio UNESCO: il Duomo imperiale, il celebre Altes Rathaus costruito su un isolotto artificiale, l’Abbazia di San Michele, i quartieri storici degli ortolani e le leggendarie birrerie della Rauchbier affumicata.',
    geography:
      'Alla confluenza dei due rami del fiume Regnitz poco prima della foce nel Meno nella Franconia settentrionale.',
    historyIntro: [
      'Elevata a vescovado imperiale nel 1007 da Enrico II il Santo come «nuova Roma» a nord delle Alpi, Bamberga fu per secoli crocevia fra impero, arte ottoniana e cultura barocca francone.',
      'Miracolosamente risparmiata dai bombardamenti della Seconda guerra mondiale, conserva la rara tripartizione urbanistica medievale fra Bergstadt (città vescovile dei colli), Inselstadt (città mercantile sull’isola) e Gärtnerstadt (città agricola degli ortolani).',
    ],
    distinctiveTraits: [
      'Centro storico Patrimonio UNESCO straordinariamente conservato tra Colli, Isola e Ortolani.',
      'Duomo dei quattro campanili con il misterioso Cavaliere di Bamberga e tombe papali e imperiali.',
      'Altes Rathaus costruito su un ponte in mezzo al fiume e schiera di case dei pescatori della «Piccola Venezia».',
      'Abbazia di San Michele con la volta dipinta «giardino celeste» delle erbe e Palazzo Geyerswörth.',
      'Tradizione centenaria unica della birra affumicata su legno di faggio (Rauchbier).',
    ],
    recommendedDuration: '1–1,5 giorni',
    zones: [
      {
        id: 'bamberga-unesco',
        title: 'Domberg: Duomo, Residenza e San Michele',
        subtitle: 'La città alta dei principi-vescovi',
        description:
          'Il percorso collinare tra l’impianto UNESCO cittadino, il Duomo con il Cavaliere di Bamberga, la Nuova Residenza con il Roseto e l’Abbazia di San Michele con le storiche birrerie.',
        placeIds: [
          'bamberga-centro-unesco',
          'bamberga-duomo',
          'bamberga-nuova-residenza',
          'bamberga-san-michele-birrerie',
        ],
      },
      {
        id: 'bamberga-isola-ortolani',
        title: 'Inselstadt, Piccola Venezia e Gärtnerstadt',
        subtitle: 'Ponti sull’acqua e orti UNESCO',
        description:
          'Il celebre Municipio antico sospeso tra i due rami del Regnitz, le case sull’acqua di Klein Venedig, i mulini storici, il Palazzo Geyerswörth e il quartiere degli ortolani.',
        placeIds: [
          'bamberga-altes-rathaus',
          'bamberga-piccola-venezia-regnitz',
          'bamberga-quartiere-ortolani-gayerworth',
        ],
      },
    ],
    nearbyIds: ['norimberga', 'wurzburg'],
    practicalCity: {
      gettingThere:
        'In treno ICE o regionale RE da Norimberga (40–50 minuti) e da Würzburg (55 minuti) lungo la valle del Meno e del Regnitz.',
      localTransport:
        'Il centro storico UNESCO su isole e colli è compatto e si esplora interamente a piedi in un raggio di 1,5 km.',
      neighborhoods:
        'Domberg monumentale sui colli, Inselstadt attorno al Municipio sull’acqua, rione sull’acqua di Klein Venedig e il quartiere orticolo Gärtnerstadt.',
      gastronomy:
        'Birra affumicata Rauchbier nei birrifici storici (Schlenkerla, Spezial), cipolla ripiena di Bamberga (Bamberger Zwiebel) e Schäufele croccante.',
      cityCardOrTips:
        'La BAMBERGcard (3 giorni) include trasporti urbani e ingresso ai principali musei diocesani e storici; salire al Roseto della Residenza poco prima del tramonto.',
    },
  },
  {
    id: 'wurzburg',
    nameIt: 'Würzburg',
    namePl: 'Würzburg',
    voivodeshipId: 'baviera',
    lat: 49.7913,
    lon: 9.9534,
    overview:
      'Capitale del vino di Franconia sul fiume Meno, dominata dalla Fortezza di Marienberg e dal santuario rococò del Käppele, Würzburg è celebre nel mondo per la fastosa Residenza di Balthasar Neumann affrescata da Tiepolo, per il Romanico del Kiliansdom e per le eleganti piazze del Marktplatz e della Alte Mainbrücke.',
    geography:
      'Raccolta in una conca vitata lungo le anse del fiume Meno, attraversato dal ponte medievale ad arcate di pietra tra le colline dello Stein.',
    historyIntro: [
      'Sede vescovile fin dall’VIII secolo con San Chiliano e poi potente principato ecclesiastico dell’Impero, conobbe nel Settecento una straordinaria fioritura artistica guidata dall’architetto Balthasar Neumann e dal pittore veneziano Giambattista Tiepolo.',
      'Colpita duramente dal raid aereo del 16 marzo 1945 che distrusse gran parte della città vecchia pur risparmiando lo scalone della Residenza, è stata ricostruita con equilibrio tra monumenti romanici, chiese barocche e vigneti urbani.',
    ],
    distinctiveTraits: [
      'Residenza barocca UNESCO con il più vasto affresco continuo al mondo firmato da Giambattista Tiepolo.',
      'Duomo romanico di San Chiliano (Kiliansdom), collegiata di Neumünster e Cappella Schönborn di Neumann.',
      'Salotto civico del Marktplatz con la gotica Marienkapelle e la celebre facciata rococò della Falkenhaus.',
      'Fortezza di Marienberg e chiesa collinare del Käppele immersi nei vigneti storici dello Würzburger Stein.',
      'Tradizione conviviale del Brückenschoppen sul Ponte Vecchio con calici di Silvaner.',
    ],
    recommendedDuration: '1–1,5 giorni',
    zones: [
      {
        id: 'wurzburg-residenza-meno',
        title: 'Residenza UNESCO, Kiliansdom e Marktplatz',
        subtitle: 'Barocco europeo e centro vescovile',
        description:
          'Dalla reggia capolavoro di Neumann e Tiepolo al Duomo romanico di San Chiliano con la Cappella Schönborn fino alle piazze di Marktplatz, Marienkapelle e Falkenhaus.',
        placeIds: [
          'wurzburg-residenza',
          'wurzburg-kiliansdom-schonborn',
          'wurzburg-marktplatz-falkenhaus',
        ],
      },
      {
        id: 'wurzburg-collina-fiume',
        title: 'Alte Mainbrücke, Marienberg, Käppele e Vigneti',
        subtitle: 'Oltre il Meno fra fortezze e Stein',
        description:
          'Attraversando il Ponte Vecchio verso l’imponente Fortezza di Marienberg, la Via Crucis fino al santuario del Käppele e i sentieri nei vigneti dello Stein.',
        placeIds: [
          'wurzburg-alte-mainbrucke',
          'wurzburg-marienberg',
          'wurzburg-kappele-vigneti',
        ],
      },
    ],
    nearbyIds: ['bamberga', 'rothenburg-baviera', 'francoforte'],
    practicalCity: {
      gettingThere:
        'Würzburg Hauptbahnhof è nodo ICE diretto a 1 ora da Francoforte Aeroporto/Centrale e a 55 minuti da Norimberga.',
      localTransport:
        'Tram urbani molto frequenti dal centro alla periferia; tutta la città vecchia dalla Residenza all’Alte Mainbrücke si percorre a piedi.',
      neighborhoods:
        'Altstadt barocca attorno al Duomo e al Marktplatz; riva sinistra del Mainviertel ai piedi di Marienberg e del colle di Nikolausberg.',
      gastronomy:
        'Vini bianchi di Franconia (Silvaner, Bacchus) nella tipica bottiglia panciuta Bocksbeutel, sorseggiati all’aperto sul Ponte Vecchio, oltre a Blaue Zipfel.',
      cityCardOrTips:
        'Iniziare la visita dalla Residenza al mattino (aperta alle 9:00) e salire verso Marienberg o i vigneti dello Stein nel tardo pomeriggio con la luce dorata sul Meno.',
    },
  },
  {
    id: 'ratisbona',
    nameIt: 'Ratisbona',
    namePl: 'Regensburg',
    voivodeshipId: 'baviera',
    lat: 49.0134,
    lon: 12.1016,
    overview:
      'Antica Castra Regina romana e sede della Dieta Perpetua del Sacro Romano Impero, Ratisbona vanta un centro medievale Patrimonio UNESCO con oltre mille edifici storici, torri gentilizie, il Ponte di Pietra con la Wurstkuchl, la Porta Praetoria, il Duomo gotico, il Palazzo Thurn und Taxis e la vicina rotta danubiana verso il Walhalla.',
    geography:
      'Nel punto più settentrionale del corso del Danubio in Germania, alla confluenza con i fiumi Regen e Naab ai margini della Foresta Bavarese.',
    historyIntro: [
      'Fondata da Marco Aurelio nel 179 d.C. come fortezza legionaria sul limes danubiano — di cui resta visibile l’imponente Porta Praetoria — Ratisbona divenne nel Medioevo una delle metropoli mercantili più ricche della Germania meridionale, punteggiata da torri patrizie modellate su quelle italiane.',
      'Rimasta pressoché illesa durante la Seconda guerra mondiale, dal 2006 il suo nucleo medievale insieme a Stadtamhof è Patrimonio Mondiale UNESCO, completato appena a est dal tempio neoclassico del Walhalla voluto da re Ludovico I sopra il Danubio e dalle gole di Weltenburg a ovest.',
    ],
    distinctiveTraits: [
      'Steinerne Brücke del XII secolo con la vicina Historische Wurstkuchl e le tracce romane della Porta Praetoria.',
      'Duomo di San Pietro, unico grande esempio di gotico francese classico in Baviera, celebre per le vetrate e i Domspatzen.',
      'Oltre mille edifici UNESCO tra torri gentilizie, piazza Haidplatz, Altes Rathaus (Dieta Perpetua) e il portale romanico della Schottenkirche.',
      'Sfarzoso Palazzo di San Emerano dei principi Thurn und Taxis e gite sul Danubio verso il tempio del Walhalla e le gole di Weltenburg.',
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'ratisbona-danubio',
        title: 'Duomo, Ponte di Pietra, Porta Praetoria e Haidplatz',
        subtitle: 'Cuore UNESCO romano e medievale',
        description:
          'L’itinerario pedonale tra i vicoli delle torri patrizie, il Duomo gotico, il Ponte di Pietra, la storica Wurstkuchl, i resti romani della Porta Praetoria, Haidplatz e la Schottenkirche.',
        placeIds: [
          'ratisbona-centro-unesco',
          'ratisbona-duomo',
          'ratisbona-ponte-pietra',
          'ratisbona-wurstkuchl-porta-praetoria',
          'ratisbona-haidplatz-st-jakob',
        ],
      },
      {
        id: 'ratisbona-palazzi-danubio',
        title: 'Palazzo Thurn und Taxis, Walhalla e Gole del Danubio',
        subtitle: 'Regge principesche e crociere fluviali',
        description:
          'I chiostri medievali e gli appartamenti reali di San Emerano insieme alle escursioni sul Danubio verso il Walhalla a Donaustauf e il monastero di Weltenburg.',
        placeIds: ['ratisbona-thurn-taxis', 'ratisbona-walhalla-donaudurchbruch'],
      },
    ],
    nearbyIds: ['monaco', 'norimberga'],
    practicalCity: {
      gettingThere:
        'In 1 ora e 25 min di treno diretto RE/ALX da Monaco Hauptbahnhof e in 1 ora da Norimberga lungo l’asse ferroviario danubiano.',
      localTransport:
        'Centro UNESCO compatto e quasi interamente pedonale; autobus RVV per il Walhalla e battelli estivi lungo il Danubio verso Donaustauf e Kelheim/Weltenburg.',
      neighborhoods:
        'Altstadt medievale tra Duomo, Haidplatz e Kohlenmarkt; rione Stadtamhof subito oltre il Ponte di Pietra sul Danubio.',
      gastronomy:
        'La storica Wurstkuchl accanto al Ponte di Pietra (salsicce alla brace di faggio dal XII secolo), crauti fermentati fatti in casa e birre di Weltenburg e Kneitinger.',
      cityCardOrTips:
        'Al vecchio Municipio (Altes Rathaus) visitare le prigioni medievali e la sala imperiale dove sedette la Dieta Perpetua (Immerwährender Reichstag) dal 1663 al 1806.',
    },
  },
  {
    id: 'rothenburg-baviera',
    nameIt: 'Rothenburg ob der Tauber e Augusta',
    namePl: 'Rothenburg / Augsburg',
    voivodeshipId: 'baviera',
    lat: 49.3770,
    lon: 10.1786,
    overview:
      'L’anima storica della Strada Romantica bavarese: dalle mura percorribili, il Municipio, il celebre incrocio del Plönlein, il Burggarten e le sale di San Giacomo a Rothenburg (affiancate da Dinkelsbühl) fino alla Sala d’Oro del Municipio, alla torre Perlachturm, alla Fuggerei e al sistema idrico UNESCO di Augusta.',
    geography:
      'Lungo l’asse storico della Romantische Straße dalla valle francone del Tauber fino alle acque alpine del fiume Lech nella Svevia bavarese ad Augusta.',
    historyIntro: [
      'Libere città imperiali fiorite tra Medioevo e Rinascimento lungo i grandi valichi commerciali europei: Rothenburg e Dinkelsbühl fissarono nell’arenaria e nel graticcio l’immagine fiabesca della Germania medievale murata.',
      'Augusta, fondata dai Romani nel 15 a.C. (Augusta Vindelicorum), divenne nel Quattro-Cinquecento la capitale finanziaria d’Europa con le dinastie dei Fugger e dei Welser, lasciando monumenti rinascimentali come la Fuggerei del 1521 e una rete idraulica UNESCO attiva da cinque secoli.',
    ],
    distinctiveTraits: [
      'Plönlein, cammino di ronda coperto sulle mura, Municipio panoramico e altare di Tilman Riemenschneider a Rothenburg.',
      'Giardini del Burggarten affacciati sul Tauber e singolare Museo Criminale Medievale (Kriminalmuseum).',
      'Borgo colorato e murato di Dinkelsbühl lungo la valle del Wörnitz.',
      'Augusta: Fuggerei (case popolari del 1521), sistema idrico UNESCO e grandiosa Sala d’Oro rinascimentale del Municipio con Perlachturm e Duomo.',
    ],
    recommendedDuration: '2–3 giorni',
    zones: [
      {
        id: 'rothenburg-romantica',
        title: 'Rothenburg ob der Tauber e Dinkelsbühl',
        subtitle: 'Mura medievali e Strada Romantica',
        description:
          'Il centro fortificato con il Municipio e il Plönlein, l’altare ligneo di Riemenschneider in San Giacomo, i giardini panoramici del Burggarten, il Kriminalmuseum e la tappa a Dinkelsbühl.',
        placeIds: [
          'rothenburg-centro-murato',
          'rothenburg-rathaus-plonlein',
          'rothenburg-san-giacomo',
          'rothenburg-burggarten-kriminalmuseum',
          'rothenburg-dinkelsbuhl',
        ],
      },
      {
        id: 'augusta-rinascimento-idrico',
        title: 'Augusta (Augsburg): Fugger, Sala d’Oro e Acque UNESCO',
        subtitle: 'Città imperiale rinascimentale',
        description:
          'La storica città dei Fugger e il sistema idraulico Patrimonio Mondiale insieme alla magnifica Goldener Saal del Rathaus di Elias Holl, alla torre Perlachturm e al Duomo.',
        placeIds: ['augusta-fuggerei-idrico', 'augusta-duomo-rathaus-salah'],
      },
    ],
    nearbyIds: ['norimberga', 'wurzburg', 'monaco', 'ulma'],
    practicalCity: {
      gettingThere:
        'Rothenburg si raggiunge da Norimberga o Würzburg con coincidenza regionale a Steinach; Augusta è a soli 30–40 min di ICE/RE da Monaco.',
      localTransport:
        'Rothenburg e Dinkelsbühl si girano esclusivamente a piedi dentro le mura; ad Augusta ottima rete di tram storici fino alla Fuggerei.',
      neighborhoods:
        'Il Plönlein e lo Spitalviertel a Rothenburg; ad Augusta la Maximilianstraße rinascimentale e il quartiere popolare murato della Fuggerei.',
      gastronomy:
        'Schneeballen (dolce di pasta frolla arrotolata tipico di Rothenburg), piatti svevo-bavaresi ad Augusta e prugne Zwetschgendatschi.',
      cityCardOrTips:
        'A Rothenburg percorrere il cammino di ronda sulle mura e seguire la ronda serale del Guardiano Notturno alle 20:00 o 21:00; ad Augusta controllare l’apertura della Sala d’Oro.',
    },
  },
  {
    id: 'alpi-bavaresi',
    nameIt: 'Alpi Bavaresi e Castelli Reali',
    namePl: 'Bayerische Alpen / Neuschwanstein',
    voivodeshipId: 'baviera',
    lat: 47.5576,
    lon: 10.7498,
    overview:
      'Dalle guglie neoromaniche di Neuschwanstein, Hohenschwangau e Linderhof al sontuoso palazzo di Herrenchiemsee sul lago Chiemsee, passando per l’Abbazia di Ettal, le case affrescate di Oberammergau, la gola Partnachklamm, il santuario rococò della Wieskirche, lo Zugspitze e il Königssee nel Parco Nazionale di Berchtesgaden.',
    geography:
      'Arco calcareo delle Alpi Bavaresi dall’Algovia all’Alta Baviera lungo il confine austriaco, punteggiato da laghi prealpini (Chiemsee, Alpsee, Königssee), gole scavate e alte pareti glaciali.',
    historyIntro: [
      'Modellate dall’immaginazione romantica e wagneriana di re Ludovico II di Baviera nell’Ottocento — costruttore dei tre celebri castelli di Neuschwanstein, Linderhof e Herrenchiemsee — le vallate alpine custodiscono anche abbazie benedettine medievali come Ettal e Frauenchiemsee e antiche tradizioni artigiane di pittura su facciata (Lüftlmalerei).',
      'Protette dal Parco Nazionale di Berchtesgaden e dagli ecosistemi alpini di Garmisch-Partenkirchen, queste montagne ospitano la vetta più alta del paese (Zugspitze, 2.962 m) e la pietra miliare del rococò bavarese alla Wieskirche UNESCO.',
    ],
    distinctiveTraits: [
      'I castelli reali di re Ludovico II: Neuschwanstein nell’Algovia, Linderhof nelle Alpi dell’Ammer e la «piccola Versailles» di Herrenchiemsee.',
      'Santuario rococò UNESCO della Wieskirche e millenaria Abbazia benedettina di Ettal con le facciate affrescate di Oberammergau.',
      'Vetta dello Zugspitze (2.962 m) con funivia panoramica e spettacolare gola fluviale della Partnachklamm.',
      'Parco Nazionale di Berchtesgaden con le navigazioni elettriche silenziose sul lago glaciale Königssee.',
    ],
    recommendedDuration: '3–4 giorni',
    zones: [
      {
        id: 'alpi-castelli-algovia',
        title: 'Algovia e Alpi dell’Ammer: Castelli Reali, Wieskirche e Zugspitze',
        subtitle: 'Neuschwanstein, Linderhof, Ettal e Garmisch',
        description:
          'Da Neuschwanstein, Hohenschwangau e Linderhof al santuario UNESCO della Wieskirche, l’abbazia di Ettal, Oberammergau, la gola Partnachklamm e la vetta dello Zugspitze.',
        placeIds: [
          'alpi-neuschwanstein',
          'alpi-linderhof-hohenschwangau',
          'alpi-wieskirche',
          'alpi-ettal-oberammergau-partnach',
          'alpi-zugspitze',
        ],
      },
      {
        id: 'alpi-orientali-laghi',
        title: 'Chiemsee e Parco Nazionale di Berchtesgaden',
        subtitle: 'Herrenchiemsee e Königssee',
        description:
          'Verso l’Alta Baviera orientale per navigare sulle isole del «Mare Bavarese» (Herrenchiemsee e Fraueninsel) e raggiungere lo smeraldo fiordiforme del Königssee.',
        placeIds: ['alpi-herrenchiemsee-chiemsee', 'alpi-berchtesgaden'],
      },
    ],
    nearbyIds: ['monaco', 'rothenburg-baviera'],
    practicalCity: {
      gettingThere:
        'Füssen (per Neuschwanstein), Garmisch-Partenkirchen (Zugspitze), Prien am Chiemsee e Berchtesgaden sono collegate da treni regionali BRB/DB da Monaco Hauptbahnhof.',
      localTransport:
        'Autobus RVO sincronizzati con i treni collegano le stazioni ai castelli di Hohenschwangau, a Ettal/Linderhof, alle funivie alpine e ai porti del Chiemsee e Königssee.',
      neighborhoods:
        'I borghi dipinti (Lüftlmalerei) di Oberammergau e Mittenwald, il centro alpino di Garmisch e il lungolago di Berchtesgaden.',
      gastronomy:
        'Kaiserschmarrn nei rifugi d’alta quota, trote e coregoni affumicati del Königssee o Chiemsee, formaggi d’alpeggio dell’Algovia e Kässpatzen.',
      cityCardOrTips:
        'Per Neuschwanstein acquistare obbligatoriamente i biglietti a fascia oraria sul sito ufficiale con grande anticipo; evitare giornate coperte per salire in funivia allo Zugspitze.',
    },
  },
  {
    id: 'stoccarda',
    nameIt: 'Stoccarda',
    namePl: 'Stuttgart',
    voivodeshipId: 'baden-wurttemberg',
    lat: 48.7758,
    lon: 9.1829,
    isMajorHub: true,
    overview:
      'Capitale del Baden-Württemberg adagiata in una conca verde di vigneti e parchi, Stoccarda unisce la grandiosità barocca della Schlossplatz, del Vecchio Castello e della Reggia di Ludwigsburg ai templi mondiali dell’automobile (Mercedes-Benz e Porsche), alle architetture UNESCO del Weissenhof e all’iconica Biblioteca Civica bianca.',
    geography:
      'Distesa nella caratteristica conca verde del «Kessel» attorno ai pendii vitati del Neckar, circondata da un anello continuo di giardini reali e boschi collinari.',
    historyIntro: [
      'Nata nel X secolo come scuderia ducale (Stutengarten) e capitale del Ducato e poi Regno di Württemberg, visse nel Settecento un grande slancio residenziale tra il Neues Schloss centrale e la spettacolare Reggia di Ludwigsburg alle porte della città.',
      'A fine Ottocento divenne la culla dell’industria automobilistica mondiale con Gottlieb Daimler e Wilhelm Maybach, prima di ospitare nel 1927 la storica esposizione del Weissenhof — manifesto vivente del razionalismo di Mies van der Rohe e Le Corbusier — e innovazioni ingegneristiche come la prima torre televisiva in cemento al mondo.',
    ],
    distinctiveTraits: [
      'Due tra i più avveniristici musei industriali d’Europa (Mercedes-Benz di UNStudio e Museo Porsche) insieme alla prima torre TV al mondo (Fernsehturm).',
      'Case moderniste UNESCO del 1927 sulla collina del Weissenhof progettate da Le Corbusier e maestri del Bauhaus.',
      'Cuore civico tra Schlossplatz, chiesa collegiata Stiftskirche, Vecchio Castello (Landesmuseum) e il raffinato mercato coperto liberty Markthalle.',
      'Biblioteca Civica cubica (Stadtbibliothek) e Reggia Barocca di Ludwigsburg con il «Giardino delle Favole».',
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'stoccarda-centro-motori',
        title: 'Centro Storico, Arte e Architettura Contemporanea',
        subtitle: 'Schlossplatz, Markthalle e Stadtbibliothek',
        description:
          'Dalla Schlossplatz e dal Vecchio Castello con la Stiftskirche e la Markthalle liberty fino alla Staatsgalerie di James Stirling, alla cubica Stadtbibliothek e alla torre panoramica Fernsehturm.',
        placeIds: [
          'stoccarda-schlossplatz',
          'stoccarda-stiftskirche-markthalle',
          'stoccarda-arte-staatsgalerie',
          'stoccarda-bibliothek-fernsehturm',
        ],
      },
      {
        id: 'stoccarda-motori-ludwigsburg',
        title: 'Musei dell’Auto, Weissenhof UNESCO e Ludwigsburg',
        subtitle: 'Ingegneria moderna e barocco svevo',
        description:
          'I grandi musei Mercedes-Benz e Porsche insieme alle case razionaliste UNESCO del Weissenhof e all’imponente Residenza Barocca di Ludwigsburg appena a nord.',
        placeIds: [
          'stoccarda-mercedes-benz',
          'stoccarda-porsche-weissenhof',
          'ludwigsburg-castello-fiorito',
        ],
      },
    ],
    nearbyIds: ['heidelberg', 'baden-baden', 'ulma'],
    practicalCity: {
      gettingThere:
        'Stuttgart Hauptbahnhof sull’asse ICE Francoforte–Monaco e Parigi–Monaco; aeroporto internazionale collegato da S2 e S3; Ludwigsburg dista appena 12 minuti di S-Bahn (S4/S5).',
      localTransport:
        'Rete SSB di tram sotterranei (Stadtbahn), S-Bahn e la celebre cremagliera urbana (Zacke) per salire alle terrazze panoramiche.',
      neighborhoods:
        'Centro attorno a Königstraße e Schlossplatz; Bohnenviertel per enoteche e gallerie; collina Killesberg per panorami e Weissenhof.',
      gastronomy:
        'Maultaschen (ravioli svevi ripieni), Zwiebelrostbraten con Spätzle fatti a mano e vini rossi (Trollinger, Lemberger) e bianchi nelle tipiche Besenwirtschaften.',
      cityCardOrTips:
        'Con la StuttCard si combinano ingressi a Mercedes-Benz, Porsche, Staatsgalerie, Torre TV e tutta la rete trasporti VVS.',
    },
  },
  {
    id: 'heidelberg',
    nameIt: 'Heidelberg',
    namePl: 'Heidelberg',
    voivodeshipId: 'baden-wurttemberg',
    lat: 49.3988,
    lon: 8.6724,
    isMajorHub: true,
    overview:
      'Icona del Romanticismo tedesco adagiata sul Neckar, Heidelberg fonde le rovine in arenaria rossa del castello rinascimentale e il Ponte Vecchio con i vicoli della più antica università della Germania (1386), la Chiesa dello Spirito Santo, il Sentiero dei Filosofi e l’incantevole Castello e Giardino di Schwetzingen.',
    geography:
      'Stretta fra la profonda gola verde del fiume Neckar e i pendii boscati dell’Odenwald subito allo sbocco verso la pianura renana e la cittadina di Schwetzingen.',
    historyIntro: [
      'Capitale degli Elettori del Palatinato dal Medioevo e sede dell’Università Ruprecht-Karls fondata nel 1386, subì gravi distruzioni nel 1689–1693 durante le guerre di Luigi XIV lasciando il Castello in quella forma di rovina poetica che incantò Turner, Goethe, Hölderlin e tutto il Romanticismo europeo.',
      'Grazie al fatto che la città stessa restò intatta nel secondo conflitto mondiale, l’asse pedonale della Hauptstraße conserva intatti palazzi rinascimentali come la Haus zum Ritter, piazze barocche e la residenza estiva dei principi elettori a Schwetzingen con il suo parco anglo-francese e la celebre moschea ornamentale rococò.',
    ],
    distinctiveTraits: [
      'Scenografia romantica delle rovine del Castello in arenaria rossa sospese sopra il Ponte Vecchio sul Neckar.',
      'Storiche aule dell’Università del 1386, il curioso Carcere degli Studenti (Studentenkarzer) e la Chiesa gotica dello Spirito Santo sul Marktplatz.',
      'Passeggiata panoramica del Sentiero dei Filosofi (Philosophenweg) sul versante nord esposto al sole.',
      'Complesso estivo di Schwetzingen a venti minuti dal centro, celebre per i viali geometrici, i ciliegi in fiore e la singolare Moschea settecentesca.',
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'heidelberg-castello-neckar',
        title: 'Castello, Ponte Vecchio, Centro Storico e Università',
        subtitle: 'Cuore romantico e accademico',
        description:
          'La salita in funicolare alle rovine del Castello e alla grande botte, il Ponte Vecchio sul Neckar, Piazza Marktplatz con la Heiliggeistkirche e l’Antica Università con lo Studentenkarzer.',
        placeIds: [
          'heidelberg-castello',
          'heidelberg-ponte-vecchio',
          'heidelberg-heiliggeistkirche-kornmarkt',
          'heidelberg-universita-karzer',
        ],
      },
      {
        id: 'heidelberg-filosofi-schwetzingen',
        title: 'Sentiero dei Filosofi e Reggia di Schwetzingen',
        subtitle: 'Panorami sul Neckar e giardini elettorali',
        description:
          'Oltre il fiume lungo il panoramico Philosophenweg fino alla vicina residenza estiva dei principi elettori a Schwetzingen con il suo spettacolare giardino settecentesco.',
        placeIds: ['heidelberg-sentiero-filosofi', 'schwetzingen-castello-giardino'],
      },
    ],
    nearbyIds: ['stoccarda', 'baden-baden', 'francoforte', 'magonza-spira'],
    practicalCity: {
      gettingThere:
        'A soli 15–20 min di treno da Mannheim e 45–55 min da Francoforte; dalla stazione centrale i bus o tram portano in 10 min a Bismarckplatz; Schwetzingen è a 15 min di treno o bus.',
      localTransport:
        'Centro completamente pedonale lungo la Hauptstraße; funicolare storica (Bergbahn) per salire al Castello e fino al Königstuhl.',
      neighborhoods:
        'Altstadt lungo la riva sud del Neckar e Neuenheim sulle pendici soleggiate sotto il Sentiero dei Filosofi.',
      gastronomy:
        'Taverne studentesche storiche (Zum Roten Ochsen, Zum Seppl), vini bianchi del Baden-Palatinato, asparagi bianchi di Schwetzingen in primavera e brezel caldi.',
      cityCardOrTips:
        'La HeidelbergCARD comprende l’andata e ritorno in funicolare fino al Castello, l’ingresso al cortile e alla botte grande oltre ai mezzi urbani.',
    },
  },
  {
    id: 'foresta-nera',
    nameIt: 'Friburgo e Foresta Nera',
    namePl: 'Freiburg / Schwarzwald',
    voivodeshipId: 'baden-wurttemberg',
    lat: 47.9990,
    lon: 7.8421,
    overview:
      'Tra i vicoli soleggiati percorsi dai ruscelli Bächle di Friburgo in Brisgovia e gli abeti secolari della Foresta Nera: dalla cattedrale gotica in arenaria rossa alle cascate più alte della Germania a Triberg, gli orologi a cucù, il borgo a graticcio di Gengenbach, la grande cupola classica di St. Blasien, il Titisee e i masi del Vogtsbauernhof.',
    geography:
      'Estremo sud-ovest tedesco tra i vigneti vulcanici del Reno Superiore e le creste fittamente boscate dello Schwarzwald culminanti sul Feldberg (1.493 m).',
    historyIntro: [
      'Friburgo, fondata dagli Zähringen nel 1120 e poi città austriaca degli Asburgo e polo universitario dal 1457, conserva ancora oggi i tradizionali canaletti medievali d’acqua corrente lungo le strade e un vivace spirito ecologico e studentesco.',
      'All’interno delle valli dello Schwarzwald — attraversate dalla spettacolare ferrovia panoramica Schwarzwaldbahn — sopravvive un patrimonio rurale unico fatto di grandi fattorie dal tetto di paglia spiovente (Vogtsbauernhof), laboratori di orologi a cucù, borghi imperiali come Gengenbach e grandi abbazie ricostruite come St. Blasien.',
    ],
    distinctiveTraits: [
      'Cattedrale di Friburgo in arenaria rossa dal campanile traforato e i caratteristici canaletti medievali (Freiburger Bächle) lungo le vie.',
      'Fattorie storiche dal tetto spiovente al museo all’aperto Vogtsbauernhof e sentieri nel Parco Nazionale della Foresta Nera.',
      'Cascate di Triberg (163 metri di salto), tradizione degli orologi a cucù e linea ferroviaria panoramica Schwarzwaldbahn.',
      'Pittoresco centro murato di Gengenbach e l’imponente cupola bianca neoclassica dell’Abbazia di St. Blasien.',
    ],
    recommendedDuration: '2–3 giorni',
    zones: [
      {
        id: 'friburgo-citta-verde',
        title: 'Friburgo in Brisgovia: Duomo, Bächle e Schlossberg',
        subtitle: 'Porta solare della Foresta Nera',
        description:
          'Il maestoso Freiburger Münster sul mercato quotidiano, i vicoli con i ruscelli d’acqua corrente Bächle, le antiche porte medievali e la salita panoramica dello Schlossberg.',
        placeIds: ['friburgo-duomo', 'friburgo-bachle-altstadt'],
      },
      {
        id: 'schwarzwald-valli-abbazie',
        title: 'Foresta Nera: Parco Nazionale, Triberg, Titisee e Borghi',
        subtitle: 'Abeti, cascate e masi storici',
        description:
          'Tra i sentieri d’alta quota del Parco Nazionale, il lago Titisee e il Feldberg, i masi antichi di Gutach-Vogtsbauernhof, le cascate e cucù di Triberg e l’asse Gengenbach–St. Blasien.',
        placeIds: [
          'foresta-nera-parco-nazionale',
          'foresta-nera-titisee-feldberg',
          'foresta-nera-vogtsbauernhof',
          'foresta-nera-triberg-orologi',
          'foresta-nera-gengenbach-st-blasien',
        ],
      },
    ],
    nearbyIds: ['baden-baden', 'stoccarda', 'ulma'],
    practicalCity: {
      gettingThere:
        'Freiburg (Breisgau) Hauptbahnhof è sull’asse veloce ICE della Valle del Reno (Francoforte–Basilea); treni regionali S1/Schwarzwaldbahn salgono a Titisee, Gutach, Gengenbach e Triberg.',
      localTransport:
        'Rete tranviaria VAG esemplare a Friburgo; la tessera ospiti KONUS consegnata negli alberghi della Foresta Nera garantisce trasporti ferroviari e bus gratuiti in tutto lo Schwarzwald.',
      neighborhoods:
        'Altstadt con i ruscelli Bächle e le antiche porte (Martinstor, Schwabentor), collina dello Schlossberg e quartiere sostenibile di Vauban.',
      gastronomy:
        'Torta della Foresta Nera (Schwarzwälder Kirschtorte), prosciutto affumicato Schwarzwaldschinken, Flammkuchen alsaziano-badese e vini del Kaiserstuhl.',
      cityCardOrTips:
        'Chiedere sempre all’arrivo in hotel la KONUS-Gästekarte: permette viaggi gratuiti illimitati sulla panoramica ferrovia Schwarzwaldbahn e sugli autobus delle valli.',
    },
  },
  {
    id: 'baden-baden',
    nameIt: 'Baden-Baden, Maulbronn e Tubinga',
    namePl: 'Baden-Baden / Maulbronn / Tübingen / Reichenau',
    voivodeshipId: 'baden-wurttemberg',
    lat: 48.7606,
    lon: 8.2398,
    overview:
      'Itinerario tra termalismo imperiale, chiostri medievali e città universitarie nel Baden-Württemberg: dall’eleganza UNESCO di Baden-Baden (Friedrichsbad, Terme di Caracalla, Museo Frieder Burda, rovine romane e Castello Hohenbaden) all’intatta Abbazia cistercense di Maulbronn, la romantica Tubinga sul Neckar e l’Isola di Reichenau sul Bodensee.',
    geography:
      'Dai colli termali alle porte settentrionali della Foresta Nera fino alle dolci sponde del Neckar a Tubinga e alle isole monastiche del Lago di Costanza.',
    historyIntro: [
      'Conosciuta dai Romani come Aurelia Aquensis per le sorgenti calde ricche di minerali e trasformata nell’Ottocento nella «capitale estiva d’Europa» attorno al Kurhaus e al Teatro dell’Opera, Baden-Baden è dal 2021 Patrimonio UNESCO tra le Grandi Città Termali d’Europa.',
      'A poche decine di chilometri si conservano capolavori religiosi e intellettuali di valore assoluto: il monastero cistercense di Maulbronn (intatto dall’epoca romanico-gotica), l’antica università fluviale di Tubinga amata da Hölderlin, Hegel e Hesse, e le cappelle carolingie e ottoniane affrescate di Reichenau.',
    ],
    distinctiveTraits: [
      'Tre grandi siti UNESCO in dialogo: le Terme di Baden-Baden, l’Abbazia cistercense di Maulbronn e l’Isola Monastica di Reichenau.',
      'Museo d’arte moderna Frieder Burda firmato Richard Meier, rovine delle Terme Imperiali Romane e rocca di Hohenbaden nella Lichtentaler Allee.',
      'Tubinga sul Neckar: iconico lungofiume colorato (Neckarfront), Torre di Hölderlin, barche Stocherkahn e Castello Hohentübingen.',
      'Sorgenti millenarie tra il percorso storico romano-irlandese del Friedrichsbad e le vasche contemporanee di Caracalla.',
    ],
    recommendedDuration: '2–3 giorni',
    zones: [
      {
        id: 'baden-terme-musei',
        title: 'Baden-Baden UNESCO: Terme, Kurhaus, Musei e Hohenbaden',
        subtitle: 'Capitale termale e culturale',
        description:
          'Le Terme di Caracalla e il Friedrichsbad neorinascimentale, la passeggiata tra Kurhaus e Lichtentaler Allee, il Museo Frieder Burda, le terme romane e il Castello Vecchio di Hohenbaden.',
        placeIds: [
          'baden-terme-caracalla-friedrichsbad',
          'baden-kurhaus-lichtentaler',
          'baden-frieder-burda-roemische-ruinen',
        ],
      },
      {
        id: 'baden-maulbronn-tubinga-bodensee',
        title: 'Maulbronn UNESCO, Tubinga e Isola di Reichenau',
        subtitle: 'Abbazie medievali e atenei sul fiume',
        description:
          'Il chiostro cistercense perfettamente intatto di Maulbronn, i vicoli e il Neckarfront di Tubinga e le chiese carolingie affrescate dell’Isola di Reichenau.',
        placeIds: [
          'maulbronn-abbazia',
          'tubinga-hohentubingen-neckar',
          'costanza-tubinga-reichenau',
        ],
      },
    ],
    nearbyIds: ['foresta-nera', 'stoccarda', 'heidelberg', 'ulma'],
    practicalCity: {
      gettingThere:
        'Baden-Baden (stazione Oos) è sulla linea ICE Basilea–Francoforte; Maulbronn si raggiunge via Mühlacker, Tubinga in 45 min di treno da Stoccarda e Reichenau via Costanza.',
      localTransport:
        'Autobus frequenti tra la stazione Baden-Baden Oos e il Kurhaus (15 min) e funicolare storica del Merkurberg; a Tubinga tutto il centro medievale dal Neckar al Castello è pedonale.',
      neighborhoods:
        'Quartiere termale lungo la Lichtentaler Allee a Baden-Baden; Altstadt collinare e riva sul Neckar a Tubinga; villaggi orticoli di Reichenau.',
      gastronomy:
        'Vini Riesling delle pendici di Varnhalt, selvaggina locale, pesce coregone del Lago di Costanza (Bodensee-Felchen) e piatti studenteschi svevi a Tubinga.',
      cityCardOrTips:
        'Al Friedrichsbad di Baden-Baden verificare i giorni del percorso tradizionale romano-irlandese (solo alcune giornate prevedono costume da bagno).',
    },
  },
  {
    id: 'ulma',
    nameIt: 'Ulma, Giura Svevo e Bodensee',
    namePl: 'Ulm / Blaubeuren / Bodensee',
    voivodeshipId: 'baden-wurttemberg',
    lat: 48.4011,
    lon: 9.9876,
    overview:
      'Città natale di Albert Einstein sul Danubio, Ulma sorprende per il campanile gotico più alto al mondo (161,5 m), il Municipio affrescato con l’orologio astronomico, la torre pendente Metzgerturm e le case sulle palafitte del Fischerviertel — insieme alla biblioteca barocca di Wiblingen, alle sorgenti turchesi del Blautopf nel Giura Svevo e alle isole fiorite del Bodensee.',
    geography:
      'Lungo l’alto corso del Danubio fra Svevia e Baviera, a breve distanza dalle grotte carsiche preistoriche UNESCO del Giura Svevo e dalle rive del Lago di Costanza.',
    historyIntro: [
      'Potente città libera imperiale del commercio di lino e fustagno tra Tre e Cinquecento, Ulma espresse la propria fierezza civica nella grandiosa cattedrale luterana Ulmer Münster e nell’elegante Municipio affrescato affacciato sul quartiere medievale dei conciatori e pescatori.',
      'A poche miglia lungo il vicino fiume Blau sgorga la sorgente carsica di Blaubeuren (Blautopf) accanto alle valli delle grotte dell’Era Glaciale UNESCO (Ach e Lone), dove furono scolpiti quarantamila anni fa i più antichi manufatti d’arte figurativa umana conosciuti.',
    ],
    distinctiveTraits: [
      'La guglia dell’Ulmer Münster alta 161,5 metri con vista panoramica fino alle Alpi Svizzere e Bavaresi nelle giornate terse.',
      'Case pendenti a graticcio sulle rogge del Fischerviertel, Municipio affrescato del Rinascimento e torre pendente Metzgerturm lungo le mura.',
      'La vertiginosa Biblioteca Barocca dell’Abbazia di Wiblingen e l’arte moderna della Kunsthalle Weishaupt.',
      'Sorgente color cobalto del Blautopf a Blaubeuren e grotte preistoriche UNESCO dell’Uomo Leone nel Giura Svevo, fino a Costanza e all’isola di Mainau.',
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'ulma-citta-danubio',
        title: 'Ulma: Cattedrale, Fischerviertel, Municipio e Wiblingen',
        subtitle: 'Gotico record, canali e barocco',
        description:
          'Dalla torre da primato dell’Ulmer Münster al vicino Municipio affrescato, alla torre pendente Metzgerturm, al pittoresco quartiere dei pescatori sulle rogge del Blau e fino alla Biblioteca di Wiblingen e alla Kunsthalle Weishaupt.',
        placeIds: [
          'ulma-cattedrale',
          'ulma-rathaus-metzgerturm',
          'ulma-fischerviertel',
          'ulma-wiblingen-kunsthalle',
        ],
      },
      {
        id: 'ulma-giura-bodensee',
        title: 'Blaubeuren, Giura Svevo UNESCO e Lago di Costanza',
        subtitle: 'Sorgenti carsiche e giardini lacustri',
        description:
          'Escursione alla sorgente turchese del Blautopf e alle grotte paleolitiche UNESCO del Giura Svevo, e discesa lungo il Bodensee verso Costanza e l’Isola di Mainau.',
        placeIds: ['ulma-blautopf-giura-svevo', 'costanza-mainau-lago'],
      },
    ],
    nearbyIds: ['stoccarda', 'rothenburg-baviera', 'baden-baden'],
    practicalCity: {
      gettingThere:
        'Ulm Hauptbahnhof è collegata in 45–50 minuti via alta velocità a Stoccarda e in 1h15 a Monaco; Blaubeuren dista 15 minuti di treno regionale, Costanza circa 2 ore.',
      localTransport:
        'Ulma ha un centro compatto e tram moderni SWU lungo il Danubio e verso Wiblingen (bus 3); sul Bodensee traghetti regolari uniscono Costanza a Mainau e Meersburg.',
      neighborhoods:
        'Il Fischerviertel sulle rogge del Blau, l’asse attorno a Münsterplatz e l’area moderna attorno alla Kunsthalle Weishaupt.',
      gastronomy:
        'Käsespätzle gratinati con cipolle croccanti, Ulmer Spatz (dolcetti tradizionali), pesce fresco del lago e birre locali della sveva Gold Ochsen.',
      cityCardOrTips:
        'Al Museo di Ulma (o nelle sedi espositive cittadine collegate) ammirare l’originale statuetta paleolitica in avorio dell’Uomo Leone (Löwenmensch, circa 40.000 anni fa).',
    },
  },
  {
    id: 'dresda',
    nameIt: 'Dresda',
    namePl: 'Dresden',
    voivodeshipId: 'sassonia',
    lat: 51.0504,
    lon: 13.7373,
    isMajorHub: true,
    featured: true,
    overview:
      'Celebre come la «Firenze sull’Elba», Dresda incarna lo splendore barocco della corte sassone e la rinascita dalle rovine del 1945: tra la cupola della Frauenkirche, lo Zwinger, la Hofkirche, la Semperoper, il tesoro della Grünes Gewölbe, i cortili creativi di Neustadt, il ponte Blaues Wunder e le rupi della Svizzera Sassone.',
    geography:
      'Distesa in un’ampia ansa verde del fiume Elba fra quartieri storici, ville ottocentesche e vigneti collinari di Loschwitz, poco a nord delle gole dell’Elbsandsteingebirge.',
    historyIntro: [
      'Trasformata tra fine Seicento e metà Settecento dai principi elettori Augusto il Forte e Federico Augusto II — affiancati da architetti come Pöppelmann, Bähr e Gaetano Chiaveri — in una delle più raffinate capitali artistiche, operistiche e museali d’Europa.',
      'Devastata dai bombardamenti alleati del 13–15 febbraio 1945 e rimasta con le sue macerie simbolo della memoria bellica durante gli anni della DDR, è rinata dopo il 1990 grazie alla straordinaria ricostruzione filologica della Frauenkirche (riaperta nel 2005) e di tutto il Neumarkt.',
      'Sulla riva settentrionale, scampata alle distruzioni belliche, l’eclettica Neustadt (con la latteria maiolicata Pfunds Molkerei e i cortili Kunsthofpassage) e i colli di Loschwitz mostrano il volto borghese, liberty e bohémien della capitale sassone.',
    ],
    distinctiveTraits: [
      'Complesso monumentale pedonale sull’Altstadt: Frauenkirche, Zwinger (con la Madonna Sistina di Raffaello), Semperoper, Hofkirche cattolica e Grünes Gewölbe.',
      'Mosaico lungo 101 metri in porcellana di Meißen del Corteo dei Principi (Fürstenzug) affacciato verso la Terrazza di Brühl.',
      'Riva nord di Neustadt tra i cortili d’arte della Kunsthofpassage e la «latteria più bella del mondo», Pfunds Molkerei.',
      'Quartiere panoramico di Loschwitz con il ponte ottocentesco in ferro «Meraviglia Blu» (Blaues Wunder), la funicolare e i castelli lungo l’Elba.',
      'Escursioni spettacolari alle rocce arenacee e al ponte ad archi della Bastei nella Svizzera Sassone.',
    ],
    recommendedDuration: '2,5–3 giorni',
    zones: [
      {
        id: 'dresda-barocca-elba',
        title: 'Altstadt Barocca: Neumarkt, Zwinger, Hofkirche e Castello',
        subtitle: 'La Firenze sull’Elba',
        description:
          'Dalla ricostruita Frauenkirche e dallo Zwinger con la Semperoper alla cattedrale cattolica di Chiaveri (Hofkirche) con l’organo Silbermann, al Castello con la Volta Verde e alla Terrazza di Brühl.',
        placeIds: [
          'dresda-frauenkirche',
          'dresda-zwinger',
          'dresda-semperoper',
          'dresda-hofkirche-katholische',
          'dresda-castello-grunes',
          'dresda-terrazza-principi',
        ],
      },
      {
        id: 'dresda-neustadt-svizzera',
        title: 'Neustadt, Loschwitz «Blaues Wunder» e Svizzera Sassone',
        subtitle: 'Quartieri creativi, colline e rocce sull’Elba',
        description:
          'Oltre l’Augustusbrücke nei passaggi colorati di Neustadt e da Pfunds Molkerei, poi verso est al ponte Blaues Wunder e alla funicolare di Loschwitz, fino al Parco Nazionale della Bastei.',
        placeIds: [
          'dresda-neustadt-pfunds-molkerei',
          'dresda-blaues-wunder-loschwitz',
          'dresda-bastei',
        ],
      },
    ],
    nearbyIds: ['lipsia', 'meissen-sassonia', 'berlino'],
    practicalCity: {
      gettingThere:
        'Dresden Hauptbahnhof a 2 ore circa di treno EC/ICE da Berlino e da Praga; stazione Neustadt comodissima per i quartieri nord e per i treni S1 verso la Svizzera Sassone.',
      localTransport:
        'Rete capillare di tram DVB (linea 6 o 12 verso Blaues Wunder/Loschwitz), funicolari storiche Standseilbahn/Schwebebahn e battelli a vapore a pale lungo l’Elba.',
      neighborhoods:
        'Altstadt per i monumenti barocchi; Äußere Neustadt per gallerie, bistrot e Kunsthofpassage; Blasewitz/Loschwitz tra le ville sull’Elba.',
      gastronomy:
        'Sauerbraten alla sassone, torta Eierschecke a tre strati, piatto di formaggi della Pfunds Molkerei e il celebre Dresdner Christstollen natalizio.',
      cityCardOrTips:
        'Per la Historisches Grünes Gewölbe (Volta Verde storica) è indispensabile prenotare il biglietto orario online settimane prima.',
    },
  },
  {
    id: 'lipsia',
    nameIt: 'Lipsia',
    namePl: 'Leipzig',
    voivodeshipId: 'sassonia',
    lat: 51.3397,
    lon: 12.3731,
    overview:
      'Storica metropoli fieristica, editoriale e musicale dove Johann Sebastian Bach e Felix Mendelssohn plasmarono la musica europea e dove nel 1989 partì la Rivoluzione Pacifica, oggi Lipsia affianca alle chiese di San Tommaso e San Nicola il sistema di gallerie coperte Passagen, il Museo MdbK, l’ex filanda d’arte Spinnerei lungo i canali di Plagwitz, il Panometer di Asisi e lo storico Zoo con Gondwanaland.',
    geography:
      'Adagiata nella pianura sassone alla confluenza dei fiumi Elster e Pleiße e di una fitta rete di canali navigabili industriali riqualificati a verde.',
    historyIntro: [
      'Città universitaria dal 1409 e crocevia delle grandi fiere mercantili medievali fra est e ovest, costruì un sistema unico di cortili e gallerie passanti (Passagen) tra le quali spicca il celebre Mädler-Passage con l’Auerbachs Keller reso immortale dal Faust di Goethe.',
      'Patria musicale d’eccellenza grazie a Bach (Thomaskantor per 27 anni), Mendelssohn (che qui fondò il primo Conservatorio tedesco e guidò il Gewandhaus), Schumann e Wagner, fu anche teatro nel 1813 della colossale Battaglia delle Nazioni contro Napoleone e nell’autunno 1989 delle storiche «Manifestazioni del Lunedì» presso la Nikolaikirche.',
    ],
    distinctiveTraits: [
      'Rete unica di gallerie mercantili storiche coperte (Mädler-Passage, Specks Hof) nel cuore compatto della città.',
      'Itinerario musicale senza pari tra Thomaskirche, Museo Bach, Casa Mendelssohn e Sala Concerti del Gewandhaus.',
      'Nikolaikirche culla della Rivoluzione Pacifica del 1989 e grandioso Monumento alla Battaglia delle Nazioni (1813).',
      'Fucina creativa contemporanea dell’ex filanda Spinnerei e dei canali navigabili nel quartiere riqualificato di Plagwitz.',
      'Museo delle Arti Figurative (MdbK), grandiosi panorami a 360° al Panometer di Yadegar Asisi e serra tropicale Gondwanaland nello Zoo storico.',
    ],
    recommendedDuration: '2–2,5 giorni',
    zones: [
      {
        id: 'lipsia-musica-storia',
        title: 'Centro Musicale, Passaggi e Arte (MdbK & Mendelssohn)',
        subtitle: 'Bach, gallerie storiche e rivoluzione pacifica',
        description:
          'Da San Tommaso e il Museo Bach al Municipio Rinascimentale, alle gallerie Mädler-Passage, alla Nikolaikirche, al Museo delle Arti Figurative (MdbK) e alla Casa Mendelssohn.',
        placeIds: [
          'lipsia-thomaskirche',
          'lipsia-museo-bach-rathaus',
          'lipsia-passaggi-madler',
          'lipsia-nikolaikirche',
          'lipsia-mdbk-mendelssohn',
        ],
      },
      {
        id: 'lipsia-plagwitz-monumenti',
        title: 'Spinnerei Plagwitz, Monumento 1813, Panometer e Zoo',
        subtitle: 'Archeologia creativa e grandi icone',
        description:
          'I canali e gli atelier d’arte della ex filanda Spinnerei a ovest, il monumentale Völkerschlachtdenkmal a sud con il vicino Panometer di Asisi e lo storico Zoo con Gondwanaland.',
        placeIds: [
          'lipsia-spinnerei-canali',
          'lipsia-battaglia-nazioni',
          'lipsia-asisi-panometer-zoo',
        ],
      },
    ],
    nearbyIds: ['dresda', 'dessau-wittenberg', 'weimar'],
    practicalCity: {
      gettingThere:
        'Leipzig Hauptbahnhof, celebre per il suo gigantesco atrio di testa storico, è a 1h15 di ICE da Berlino e 1h05 da Dresda.',
      localTransport:
        'Rete efficiente di tram LVB (linea 14 per Plagwitz/Spinnerei, linea 15 per Völkerschlachtdenkmal) e passante ferroviario sotterraneo City-Tunnel S-Bahn.',
      neighborhoods:
        'Zentrum entro l’anello del Promenadenring con i Passagen; Südvorstadt lungo la Karli e i canali e fabbriche d’arte di Plagwitz.',
      gastronomy:
        'Birra acido-salina Gose nella storica Gosenschenke senza banchi turistici, dolcetti Leipziger Lerche al marzapane e piatti di verdure Leipziger Allerlei.',
      cityCardOrTips:
        'Ascoltare le cantate o i mottetti del Thomanerchor nella Thomaskirche (venerdì alle 18:00 e sabato alle 15:00) oppure consultare la programmazione della Gewandhaus.',
    },
  },
  {
    id: 'meissen-sassonia',
    nameIt: 'Meißen, Görlitz, Erzgebirge e Bad Muskau',
    namePl: 'Meißen / Görlitz / Erzgebirge / Bad Muskau',
    voivodeshipId: 'sassonia',
    lat: 51.1636,
    lon: 13.4776,
    overview:
      'La Sassonia storica oltre Dresda e Lipsia: il colle dell’Albrechtsburg, la prima manifattura di porcellana europea, l’Altstadt con il carillon della Frauenkirche a Meißen, la straordinaria città rinascimentale intatta di Görlitz sul fiume Neisse, i monti minerari UNESCO dell’Erzgebirge, il castello di Moritzburg e il parco di Bad Muskau.',
    geography:
      'Dalle colline vitate sull’Elba a Meißen fino ai confini orientali con la Polonia lungo il fiume Neisse (Görlitz e Bad Muskau) e ai monti boemo-sassoni dell’Erzgebirge a sud.',
    historyIntro: [
      'A Meißen, antica culla dinastica dei Wettin con il primo vero castello-palazzo tardo-gotico di Germania (Albrechtsburg), nel 1710 Augusto il Forte istituì la prima manifattura europea di porcellana dura, il cui marchio con le due spade blu incrociate divenne simbolo di eccellenza.',
      'All’estremo oriente sassone Görlitz sopravvisse miracolosamente indenne a tutte le guerre moderne offrendo oltre quattromila monumenti gotici, rinascimentali e liberty sul fiume Neisse, mentre a sud l’antica regione mineraria d’argento e stagno dell’Erzgebirge conserva tradizioni lignee e siti UNESCO di estrazione secolare.',
    ],
    distinctiveTraits: [
      'Albrechtsburg e Duomo di Meißen sopra i vicoli a gradini del centro medievale con la Frauenkirche dalle campane in porcellana.',
      'Görlitz sull’estremo confine polacco: «città-museo» e set cinematografico con oltre 4.000 edifici storici intatti dal Gotico allo Jugendstil.',
      'Manifattura Reale delle Porcellane di Meißen con dimostrazioni dal vivo di modellatura e pittura a mano.',
      'Regione mineraria UNESCO dei Monti Metalliferi (Freiberg, Schneeberg, Annaberg-Buchholz), castello lacustre di Moritzburg e Parco UNESCO di Bad Muskau.',
    ],
    recommendedDuration: '2–3 giorni',
    zones: [
      {
        id: 'meissen-porcellana-centro',
        title: 'Meißen: Albrechtsburg, Centro Storico e Porcellana',
        subtitle: 'La culla della Sassonia sull’Elba',
        description:
          'Il castello tardo-gotico e il Duomo sullo sperone roccioso, la piazza del Markt con la Frauenkirche dal carillon di porcellana e i vigneti sassoni, fino alla celebre Manifattura.',
        placeIds: [
          'meissen-albrechtsburg-duomo',
          'meissen-altstadt-frauenkirche',
          'meissen-manifattura-porcellane',
        ],
      },
      {
        id: 'sassonia-est-monti',
        title: 'Görlitz Rinascimentale, Monti Metalliferi, Moritzburg e Bad Muskau',
        subtitle: 'Confine sul Neisse, miniere e parchi UNESCO',
        description:
          'Il meraviglioso centro integro di Görlitz all’estremo est, i borghi argentiferi UNESCO dell’Erzgebirge, il castello sull’acqua di Moritzburg e il parco transfrontaliero di Bad Muskau.',
        placeIds: [
          'gorlitz-centro-rinascimentale',
          'sassonia-erzgebirge-unesco',
          'sassonia-moritzburg-muskau',
        ],
      },
    ],
    nearbyIds: ['dresda', 'spreewald-cottbus'],
    practicalCity: {
      gettingThere:
        'Meißen si raggiunge ogni 30 min con la S-Bahn S1 da Dresda (35 min); Görlitz dista circa 1h20 di regionale RE da Dresda; Freiberg 35 min verso l’Erzgebirge.',
      localTransport:
        'A Meißen un ascensore panoramico porta dal centro storico al colle dell’Albrechtsburg; Görlitz ha tram storici e un ponte pedonale verso la parte polacca di Zgorzelec.',
      neighborhoods:
        'Altstadt medievale e colle dell’Albrechtsburg a Meißen; l’Altstadt, l’Obermarkt e l’Untermarkt a Görlitz; il centro minerario di Freiberg.',
      gastronomy:
        'Vini bianchi sassoni della valle dell’Elba (Müller-Thurgau, Goldriesling), cucina slesiano-sassone a Görlitz (Schlesisches Himmelreich) e piatti tradizionali dei monti Erzgebirge.',
      cityCardOrTips:
        'A Görlitz dedicare qualche ora al quartiere di Untermarkt e alla Chiesa di San Pietro e Paolo affacciata direttamente sul ponte pedonale verso la Polonia.',
    },
  },
  {
    id: 'colonia',
    nameIt: 'Colonia',
    namePl: 'Köln',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    lat: 50.9375,
    lon: 6.9603,
    isMajorHub: true,
    overview:
      'Antica Colonia Claudia Ara Agrippinensium romana e metropoli renana celebre nel mondo per le guglie del Duomo UNESCO, le dodici grandi basiliche romaniche (tra cui San Gereone e Groß St. Martin), il Museo Ludwig e il Museo Romano-Germanico, i resti romani del Praetorium, la Casa 4711 dell’Acqua di Colonia e la rinascita architettonica del Rheinauhafen.',
    geography:
      'Attraversata dall’ampio corso navigabile del Basso Reno collegato da grandi ponti ferroviari e pedonali come lo Hohenzollernbrücke e dalla funivia panoramica sul fiume.',
    historyIntro: [
      'Fondata dall’imperatore Claudio nel 50 d.C. come capitale della Germania Inferiore, Colonia conserva sotto l’attuale tessuto cittadino un imponente palazzo del governatore romano (Praetorium), fogne antiche e la torre d’angolo Römerturm, ereditando poi un ruolo centrale come potente arcidiocesi elettorale e meta del pellegrinaggio alle reliquie dei Re Magi.',
      'Nel Medioevo la città costruì una cintura eccezionale di dodici grandi basiliche romaniche a pianta complessa; devastata dai bombardamenti aerei nel 1942–1945 con l’eccezione miracolosa del Duomo gotico rimasto in piedi tra le macerie, ha saputo coniugare ricostruzione, grandi musei d’arte contemporanea e nuove icone fluviali come le torri-gru del Rheinauhafen.',
    ],
    distinctiveTraits: [
      'Duomo gotico Patrimonio UNESCO alto 157 metri con il reliquiario aureo dei Re Magi davanti alla stazione centrale.',
      'Corona unica in Europa di dodici basiliche romaniche: dall’ardita cupola decagonale di San Gereone alla torre quadrata di Groß St. Martin sul Reno.',
      'Testimonianze romane del Praetorium e Römerturm insieme alla storica Casa 4711 dell’originale Eau de Cologne.',
      'Grandi musei d’arte (Museo Ludwig con Picasso e Pop Art, Museo Romano-Germanico) e museo del Cioccolato.',
      'Rheinauhafen lungo il Reno con gli iconici edifici a sbalzo «Kranhäuser» e traversata in funivia verso il Parco del Reno.',
    ],
    recommendedDuration: '2,5–3 giorni',
    zones: [
      {
        id: 'colonia-reno-romanico',
        title: 'Duomo UNESCO, Romanico, Musei e Centro Storico',
        subtitle: 'Dal cuore gotico alle origini romane',
        description:
          'Dal sagrato del Duomo e dal vicino Museo Ludwig / Romano-Germanico alle basiliche romaniche di San Gereone e Groß St. Martin, fino al Praetorium romano, alla Römerturm e alla Casa 4711.',
        placeIds: [
          'colonia-duomo',
          'colonia-museo-ludwig-romano',
          'colonia-chiese-romaniche',
          'colonia-san-gereone-gross-st-martin',
          'colonia-casa-4711-praetorium',
        ],
      },
      {
        id: 'colonia-fiume-quartieri',
        title: 'Lungoreno, Rheinauhafen, Cioccolato e Quartiere Belga',
        subtitle: 'Ponti, architettura moderna e vita urbana',
        description:
          'Passeggiata dallo Hohenzollernbrücke e dalle banchine dell’Altstadt al Museo del Cioccolato, agli avveniristici Kranhäuser del Rheinauhafen, alla funivia sul Reno e al Quartiere Belga.',
        placeIds: [
          'colonia-ponte-lungoreno',
          'colonia-rheinauhafen-funivia',
          'colonia-cioccolato-quartiere-belga',
        ],
      },
    ],
    nearbyIds: ['aquisgrana', 'dusseldorf-ruhr', 'valle-del-reno'],
    practicalCity: {
      gettingThere:
        'Köln Hauptbahnhof è uno dei principali nodi ICE europei (collegamenti diretti da Francoforte Aeroporto in 50 min, Bruxelles, Parigi e Amsterdam).',
      localTransport:
        'Rete KVB di metropolitane leggere (Stadtbahn) e S-Bahn; tutto il centro storico dal Duomo al Rheinauhafen si esplora agevolmente a piedi.',
      neighborhoods:
        'Altstadt lungo il Reno, Belgisches Viertel per gallerie e bistrot, Rheinauhafen moderno e il vivace Ehrenfeld per street art.',
      gastronomy:
        'Birra Kölsch servita al tavolo in bicchieri sottili da 0,2 l nei tradizionali Brauhaus (Früh, Päffgen), Halve Hahn (panino con Gouda vecchio) e Sauerbraten renano.',
      cityCardOrTips:
        'La salita alla torre sud del Duomo (533 gradini) e la traversata sulla funivia Rheinseilbahn da aprile a ottobre offrono le due migliori viste panoramiche sulla città.',
    },
  },
  {
    id: 'aquisgrana',
    nameIt: 'Aquisgrana e Monschau',
    namePl: 'Aachen / Monschau',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    lat: 50.7753,
    lon: 6.0839,
    overview:
      'Capitale dell’Impero di Carlo Magno al crocevia di Germania, Belgio e Paesi Bassi: la Cattedrale UNESCO con la Cappella Palatina ottagonale, il Municipio sul Katschhof, il Centre Charlemagne, il Tesoro Imperiale, l’Elisenbrunnen neoclassico di Schinkel con le Terme Carolus e, verso le foreste dell’Eifel, l’incantevole borgo a graticcio di Monschau.',
    geography:
      'Adagiata in una conca ricca di sorgenti termali sulfuree alle porte settentrionali dell’altopiano boschivo e torboso dell’Eifel e delle Alte Fagne.',
    historyIntro: [
      'Scelta da Carlo Magno intorno al 790 proprio per le acque calde già note ai Romani (Aquae Granni), divenne il centro politico e spirituale dell’Europa carolingia e il luogo d’incoronazione di oltre trenta re e imperatori tedeschi dal 936 al 1531.',
      'Riconosciuta come il primo sito tedesco nella Lista del Patrimonio Mondiale UNESCO nel 1978, Aquisgrana è anche importante città di pace e integrazione europea (Premio Carlo Magno assegnato nel Municipio storico) oltre che base ideale verso il Parco Nazionale dell’Eifel e il borgo tessile medievale di Monschau nella gola del fiume Rur.',
    ],
    distinctiveTraits: [
      'Cappella Palatina ottagonale carolingia (792–805) con mosaici dorati, Trono marmoreo di Carlo Magno e reliquiario imperiale.',
      'Tesoro della Cattedrale (Domschatzkammer) e nuovo percorso espositivo del Centre Charlemagne insieme al Museo Suermondt-Ludwig.',
      'Colonnato neoclassico dell’Elisenbrunnen di Karl Friedrich Schinkel con sorgenti solforose e moderne Terme Carolus.',
      'Municipio gotico sul Katschhof, sorto sulle fondazioni della sala imperiale carolingia.',
      'Escursione al Parco Nazionale dell’Eifel e all’intatto borgo fluviale a graticcio di Monschau con la storica Rotes Haus.',
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'aquisgrana-carolingia-centro',
        title: 'Aquisgrana Imperiale: Cattedrale UNESCO, Katschhof e Musei',
        subtitle: 'Cuore di Carlo Magno e fonti termali',
        description:
          'Dalla Cattedrale ottagonale con il Tesoro Imperiale al Municipio gotico e al Centre Charlemagne, fino al Museo Suermondt-Ludwig, all’Elisenbrunnen neoclassico e alle Terme Carolus.',
        placeIds: [
          'aquisgrana-cattedrale',
          'aquisgrana-municipio-katschhof',
          'aquisgrana-suermondt-centre-charlemagne',
          'aquisgrana-elisenbrunnen-terme',
        ],
      },
      {
        id: 'aquisgrana-eifel-monschau',
        title: 'Parco Nazionale dell’Eifel e Borgo di Monschau',
        subtitle: 'Foreste di faggi e case a graticcio',
        description:
          'Verso sud lungo i sentieri boscati e le dighe dell’Eifel fino alle viuzze acciottolate sul torrente Rur del borgo di Monschau, tra antiche fabbriche di senape e la Rotes Haus.',
        placeIds: ['aquisgrana-parco-eifel', 'monschau-borgo-graticcio'],
      },
    ],
    nearbyIds: ['colonia', 'dusseldorf-ruhr', 'treviri'],
    practicalCity: {
      gettingThere:
        'Aachen Hauptbahnhof si raggiunge in 50 minuti di treno da Colonia e si trova sulla linea internazionale ICE/Eurostar tra Bruxelles, Liegi e Francoforte.',
      localTransport:
        'Centro compatto percorribile a piedi tra Cattedrale, Elisenbrunnen e Musei; autobus regionali AVV (es. linea SB63/66) diretti da Aquisgrana a Monschau e nell’Eifel.',
      neighborhoods:
        'Altstadt attorno al Katschhof, vivace Pontviertel universitario per ristoranti e la storica zona termale di Burtscheid.',
      gastronomy:
        'Aachener Printen (celebre biscotto speziato al miele e zenzero in molte varianti), senape artigianale di Monschau e piatti renani condivisi con la vicina Vallonia.',
      cityCardOrTips:
        'Assaggiare con moderazione l’acqua solforosa tiepida dalle fontanelle dell’Elisenbrunnen (52 °C alla fonte!) prima di entrare al Tesoro della Cattedrale.',
    },
  },
  {
    id: 'dusseldorf-ruhr',
    nameIt: 'Düsseldorf, Ruhr e Castelli UNESCO',
    namePl: 'Düsseldorf / Essen / Bochum / Brühl / Corvey',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    lat: 51.2277,
    lon: 6.7735,
    overview:
      'L’anima culturale, barocca e post-industriale del Nordreno-Vestfalia: dall’Altstadt e dai grattacieli di Gehry a Düsseldorf al Castello rococò di Benrath e ai musei K20/K21, dalla miniera UNESCO Zollverein a Essen al Museo delle Miniere di Bochum e alla città-giardino Margarethenhöhe, fino alle regge di Brühl e all’abbazia carolingia di Corvey.',
    geography:
      'Asse policentrico tra il Basso Reno (Düsseldorf e Brühl), i grandi parchi industriali riconvertiti della Ruhr (Essen e Bochum) e le colline del Weser a est.',
    historyIntro: [
      'Mentre Düsseldorf e Brühl conservano il raffinato patrimonio delle corti elettorali del Palatinato e di Colonia tra Hofgarten, il rococò di Benrath e i castelli UNESCO di Augustusburg e Falkenlust, la Ruhr divenne tra Otto e Novecento il motore siderurgico e carbonifero d’Europa.',
      'Chiusi gli ultimi pozzi minerari, la Regione della Ruhr ha reinventato colossi architettonici come la Miniera Zollverein («la miniera più bella del mondo», progetto Bauhaus-razionalista di Schupp e Kremmer) trasformandoli insieme al Museo Folkwang, alla Kunstsammlung K20/K21 e al Museo Minerario di Bochum in un gigantesco distretto d’arte e memoria industriale.',
    ],
    distinctiveTraits: [
      'Tre siti UNESCO di epoche lontanissime: il complesso industriale Zollverein (Essen), le regge rococò di Brühl e il Westwerk carolingio dell’Abbazia di Corvey.',
      'Düsseldorf tra Altstadt («il bancone più lungo del mondo»), viali della Königsallee, torri di Frank Gehry al MedienHafen e Castello rosa di Benrath.',
      'Grandi musei d’arte della regione: Kunstsammlung K20/K21 a Düsseldorf, Museo Folkwang e Villa Hügel dei Krupp a Essen.',
      'Archeologia e storia mineraria nella Ruhr: Museo Tedesco delle Miniere di Bochum e quartiere-giardino di Margarethenhöhe.',
    ],
    recommendedDuration: '2,5–3 giorni',
    zones: [
      {
        id: 'dusseldorf-reno-arte',
        title: 'Düsseldorf: Altstadt, MedienHafen, K20/K21 e Castello Benrath',
        subtitle: 'Moda, birrerie storiche e regge sul Reno',
        description:
          'Dai viali dell’Altstadt e della Königsallee ai volumi contorti di Gehry al MedienHafen, passando per i musei d’arte contemporanea K20/K21, l’Hofgarten e il raffinato castello rococò di Benrath.',
        placeIds: [
          'dusseldorf-altstadt-ko',
          'dusseldorf-medienhafen',
          'dusseldorf-schloss-benrath-schauspielhaus',
        ],
      },
      {
        id: 'ruhr-bruehl-corvey',
        title: 'Bacino della Ruhr, Castelli di Brühl e Abbazia di Corvey UNESCO',
        subtitle: 'Miniere Bauhaus e regge patrimonio mondiale',
        description:
          'Dal pozzo XII di Zollverein, Villa Hügel e Folkwang a Essen alle gallerie sotterranee di Bochum e Margarethenhöhe, fino alle scale barocche di Brühl e all’abbazia carolingia di Corvey.',
        placeIds: [
          'zollverein-essen',
          'essen-villa-hugel-folkwang',
          'bochum-bergbau-essen-grugapark',
          'bruhl-corvey-unesco',
        ],
      },
    ],
    nearbyIds: ['colonia', 'munster', 'aquisgrana'],
    practicalCity: {
      gettingThere:
        'Düsseldorf Hbf ed Essen Hbf sono servite da frequentissimi ICE e regionali RE (a 25 minuti l’una dall’altra); Bochum è a 12 min da Essen, Brühl a 15 min da Colonia.',
      localTransport:
        'La rete integrata VRR unisce metropolitane, tram e S-Bahn in tutto il bacino della Ruhr; U71/U72 portano al Castello Benrath e il tram 107 di Essen arriva direttamente a Zollverein.',
      neighborhoods:
        'Altstadt, Königsallee e MedienHafen a Düsseldorf; quartiere giardino Margarethenhöhe e i parchi culturali ex-minerari di Essen e Bochum.',
      gastronomy:
        'Altbier scura servita direttamente dalle botti nelle birrerie storiche di Düsseldorf (Uerige, Schumacher), senape forte Düsseldorfer Senf e Currywurst della Ruhr.',
      cityCardOrTips:
        'La Ruhr.Topcard è ideale per chi dedica 3–4 giorni al percorso nella Ruhr; al Museo delle Miniere di Bochum partecipare alla discesa nella miniera didattica sotterranea.',
    },
  },
  {
    id: 'munster',
    nameIt: 'Münster',
    namePl: 'Münster',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    lat: 51.9607,
    lon: 7.6261,
    overview:
      'Capitale ciclabile della Germania e città della Pace di Westfalia del 1648, Münster affianca i portici gotici del Prinzipalmarkt e l’imponente Castello barocco alla Chiesa di San Lamberto con le celebri gabbie storiche, all’anello alberato della Promenade sul lago Aasee, al Museo LWL, all’Erbdrostenhof di Schlaun e al Museo Pablo Picasso.',
    geography:
      'Nel cuore pianeggiante e verde del Münsterland vestfaliano, abbracciato dalla cintura pedonale e ciclabile della Promenade che sostituisce le antiche mura fino alle acque dell’Aasee.',
    historyIntro: [
      'Sorta come sede episcopale fondata nell’VIII secolo da Carlo Magno e San Ludgero e poi fiorita nella Lega Anseatica, Münster visse nel 1534–1535 l’episodio drammatico e radicale del «Regno Anabattista», le cui tracce restano appese in ferro sul campanile di San Lamberto.',
      'Cento anni più tardi, nel 1648, nella Sala della Pace (Friedenssaal) del Municipio storico venne negoziata e firmata la Pace di Westfalia che pose fine alla Guerra dei Trent’anni; nel Settecento l’architetto barocco Johann Conrad Schlaun donò alla città capolavori in mattoni e arenaria chiara come il Castello e l’Erbdrostenhof, mentre dal 1977 la città è laboratorio internazionale d’arte pubblica con gli Skulptur Projekte.',
    ],
    distinctiveTraits: [
      'Prinzipalmarkt con case mercantili porticate e Sala della Pace del 1648 nello storico Municipio gotico.',
      'Chiesa di San Lamberto (Lambertikirche) con le celebri tre gabbie di ferro degli anabattisti e la tradizionale figura notturna del Türmer.',
      'Anello alberato della Promenade senza incroci per ciclisti, lago Aasee e ricche collezioni del Museo LWL d’Arte e Cultura.',
      'Capolavori barocchi di Johann Conrad Schlaun (Castello principesco, Erbdrostenhof) e unico Museo Pablo Picasso in Germania.',
    ],
    recommendedDuration: '1,5 giorni',
    zones: [
      {
        id: 'munster-pace-castello',
        title: 'Prinzipalmarkt, San Lamberto e Duomo',
        subtitle: 'Cuore medievale e Pace del 1648',
        description:
          'I portici ricostruiti del Prinzipalmarkt con la Sala della Pace, la chiesa di San Lamberto con le tre gabbie sul campanile e la monumentale cattedrale di San Paolo con l’orologio astronomico.',
        placeIds: [
          'munster-prinzipalmarkt-pace',
          'munster-lambertikirche-gabbie',
          'munster-duomo',
        ],
      },
      {
        id: 'munster-barocco-parchi',
        title: 'Castello Barocco, Erbdrostenhof, Picasso e Promenade Aasee',
        subtitle: 'Architetture di Schlaun e anello verde',
        description:
          'Dal palazzo principesco con l’Orto Botanico al gioiello barocco dell’Erbdrostenhof e al Museo Picasso, fino al percorso circolare della Promenade, alle sponde dell’Aasee e al Museo LWL.',
        placeIds: [
          'munster-castello',
          'munster-erbdrostenhof-picasso',
          'munster-promenade-aasee',
        ],
      },
    ],
    nearbyIds: ['dusseldorf-ruhr', 'brema', 'hannover'],
    practicalCity: {
      gettingThere:
        'Münster Hauptbahnhof dista 35–40 minuti di treno da Dortmund ed è collegata da linee IC/ICE dirette da Colonia, Amburgo e Brema.',
      localTransport:
        'La città è la patria tedesca della bicicletta (noleggio immediato alla Radstation della stazione), con pista anulare verde sulla Promenade; bus frequenti coprono tutto il centro.',
      neighborhoods:
        'Prinzipalmarkt sotto i portici medievali, il vivace Kuhviertel delle taverne storiche, l’asse barocco della Salzstraße e il porto creativo (Kreativkai).',
      gastronomy:
        'Töttchen westfaliano, prosciutto crudo affumicato Westfälischer Knochenschinken con pane nero Pumpernickel e birra biologica storica Pinkus.',
      cityCardOrTips:
        'La sera verso le 21:00–24:00 (tranne il martedì) ascoltare il richiamo del guardiano Türmer che suona il corno di rame dalla torre di San Lamberto.',
    },
  },
  {
    id: 'treviri',
    nameIt: 'Treviri e Mosella',
    namePl: 'Trier / Mosel',
    voivodeshipId: 'renania-palatinato',
    lat: 49.7499,
    lon: 6.6371,
    isMajorHub: true,
    overview:
      'La più antica città della Germania (Augusta Treverorum, fondata sotto Augusto nel 16 a.C.), Treviri è un museo a cielo aperto della tarda antichità romana e del medioevo imperiale UNESCO: dalla Porta Nigra alla Basilica di Costantino, all’Anfiteatro e al Ponte Romano, dal Duomo più antico del paese al Hauptmarkt, la chiesa barocca di San Paolino, la Casa di Karl Marx e il vicino Castello Eltz sulla Mosella.',
    geography:
      'Adagiata in un’ampia valle fluviale della Mosella stretta fra le colline vitate rosse dell’Eifel e dello Hunsrück, a breve distanza dal confine del Lussemburgo.',
    historyIntro: [
      'Elevata nel III e IV secolo a capitale dell’Impero Romano d’Occidente e residenza di Costantino il Grande — la cosiddetta «Roma del Nord» — conserva in scala monumentale l’intera ossatura di una metropoli imperiale romana (Porta Nigra, Basilica Palatina, Terme Imperiali, Terme di Santa Barbara, Anfiteatro e Ponte Römerbrücke), iscritta in blocco all’UNESCO insieme al Duomo e alla Liebfrauenkirche.',
      'Divenuta nel Medioevo sede di uno dei più potenti Principi Elettori ecclesiastici dell’Impero e nel 1818 luogo natale del filosofo ed economista Karl Marx, unisce oggi vestigia millenarie, il rococò di Balthasar Neumann a San Paolino e la vicina vallata dei vigneti della Mosella fino al fiabesco Burg Eltz.',
    ],
    distinctiveTraits: [
      'Nove monumenti Patrimonio UNESCO a poca distanza a piedi tra antichità romana (Porta Nigra, Basilica, Terme, Anfiteatro, Ponte) e medioevo cristiano.',
      'Duomo più antico della Germania affiancato dalla precoce architettura centrica gotica della Liebfrauenkirche.',
      'Salotto medievale dell’Hauptmarkt con Croce del Mercato e Dreikönigenhaus, affiancato dalla chiesa di San Paolino (Neumann) e dalla Casa Natale di Karl Marx.',
      'Vicina Valle della Mosella fino al castello medievale mai espugnato di Burg Eltz nascosto nella valle boscata dell’Elzbach.',
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'treviri-roma-duomo',
        title: 'Treviri Romana UNESCO, Duomo e Liebfrauenkirche',
        subtitle: 'Augusta Treverorum, «la Roma del Nord»',
        description:
          'Dalla celebre Porta Nigra, dal Duomo con la Liebfrauenkirche e dalla Basilica di Costantino alle Terme Imperiali, all’Anfiteatro romano, alle Terme di Santa Barbara e al Ponte Romano.',
        placeIds: [
          'treviri-porta-nigra',
          'treviri-duomo-liebfrauen',
          'treviri-terme-basilica',
          'treviri-anfiteatro-ponte-romano',
        ],
      },
      {
        id: 'treviri-centro-mosella',
        title: 'Hauptmarkt, San Paolino, Casa Karl Marx e Burg Eltz',
        subtitle: 'Piazze medievali, barocco e Mosella',
        description:
          'Dalla piazza del mercato medievale con la Fontana di San Pietro e la Dreikönigenhaus alla chiesa di San Paolino, alla Casa Museo di Karl Marx e all’escursione sul castello intatto di Burg Eltz.',
        placeIds: [
          'treviri-hauptmarkt-dreikonigenhaus',
          'treviri-st-paul-karl-marx',
          'mosella-burg-eltz',
        ],
      },
    ],
    nearbyIds: ['valle-del-reno', 'saarbrucken', 'aquisgrana'],
    practicalCity: {
      gettingThere:
        'Collegata tramite treni regionali RE da Coblenza lungo la panoramica ferrovia della Mosella (80 min, scendendo a Moselkern o Hatzenport per Burg Eltz) e da Lussemburgo (45 min).',
      localTransport:
        'Tutto il centro storico romano, medievale e la Casa di Karl Marx si percorrono interamente a piedi in un raggio di 1,5 km.',
      neighborhoods:
        'Centro attorno a Hauptmarkt, Domfreihof e Simeonstraße; rione di Zurlauben sulle rive della Mosella per ristoranti di pesce e cantine.',
      gastronomy:
        'Vini bianchi Riesling della Mosella dai pendii scistosi, Viez (sidro locale servito nella brocca di ceramica Viezporz) e piatti renano-lorenesi.',
      cityCardOrTips:
        'La AntikenCard consente ingressi cumulativi scontati ai monumenti romani (Porta Nigra, Terme Imperiali, Anfiteatro, Terme di Santa Barbara) e ai musei civici.',
    },
  },
  {
    id: 'valle-del-reno',
    nameIt: 'Coblenza e Valle del Medio Reno',
    namePl: 'Koblenz / Mittelrheintal',
    voivodeshipId: 'renania-palatinato',
    lat: 50.3569,
    lon: 7.5890,
    overview:
      'Il tratto più celebre e romantico del Reno — 65 chilometri Patrimonio UNESCO fra Bingen e Coblenza — costellato da quaranta castelli medievali arroccati, dalla fortezza di Ehrenbreitstein al Castello intatto di Marksburg, dai borghi vinicoli di Rüdesheim e Bacharach fino alla leggendaria rupe della Loreley, all’ansa di Boppard e all’Abbazia di Eberbach.',
    geography:
      'Profonda gola scavata dal grande fiume Reno nel massiccio scistoso renano, dove alla punta monumentale del Deutsches Eck a Coblenza confluisce la Mosella tra ripidi vigneti terrazzati.',
    historyIntro: [
      'Via daziaria strategica tra i principati ecclesiastici di Magonza, Treviri e Colonia dal Medioevo — testimoniata da torri doganali fluviali come il Pfalzgrafenstein in mezzo al fiume e da fortezze mai distrutte come la Marksburg sopra Braubach.',
      'Nell’Ottocento la gola del Medio Reno divenne il paesaggio simbolo del Romanticismo europeo celebrato da Heinrich Heine (il mito della ninfa Loreley sulla roccia acustica), Lord Byron e William Turner; nel vicino Rheingau i monaci cistercensi dell’Abbazia di Eberbach perfezionarono fin dal XII secolo la grande viticoltura del Riesling.',
    ],
    distinctiveTraits: [
      'Navigazione tra quaranta roccaforti medievali sullo sfondo di scogliere vitate fra Bingen, St. Goar e Coblenza.',
      'Castello di Marksburg a Braubach, unica rocca d’altura sul Medio Reno mai espugnata né distrutta.',
      'Funivia panoramica sopra il Reno dal Deutsches Eck di Coblenza alla possente Fortezza di Ehrenbreitstein.',
      'Borgo murato e a graticcio di Bacharach sotto il Castello Stahleck, ansa panoramica di Boppard, vigneti di Rüdesheim e chiostri cistercensi di Eberbach.',
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'medio-reno-coblenza-nord',
        title: 'Coblenza, Marksburg e Ansa di Boppard / Rheingau',
        subtitle: 'Deutsches Eck, fortezze e monasteri vinicoli',
        description:
          'Dalla confluenza di Mosella e Reno con la funivia per Ehrenbreitstein alla fortezza medievale intatta di Marksburg a Braubach, fino alla grande ansa di Boppard e all’Abbazia cistercense di Eberbach.',
        placeIds: [
          'coblenza-ehrenbreitstein',
          'braubach-marksburg',
          'boppard-eltville-ebersbach',
        ],
      },
      {
        id: 'medio-reno-loreley-sud',
        title: 'Gola della Loreley, Bacharach e Vigneti di Rüdesheim',
        subtitle: 'Il cuore romantico Patrimonio UNESCO',
        description:
          'Crociere lungo la rupe della Loreley, sosta tra le torri medievali e le case a graticcio di Bacharach sotto il Castello Stahleck fino ai vigneti del Niederwald sopra Rüdesheim.',
        placeIds: [
          'valle-reno-loreley',
          'bacharach-borgo-stahleck',
          'rudesheim-vigneti',
        ],
      },
    ],
    nearbyIds: ['treviri', 'magonza-spira', 'colonia', 'francoforte'],
    practicalCity: {
      gettingThere:
        'Coblenza (Koblenz Hbf) è sulla grande direttrice ferroviaria del Reno da Colonia e Magonza; le stazioni panoramiche di Boppard, St. Goar, Bacharach e Rüdesheim hanno treni ogni ora.',
      localTransport:
        'Funivia (Seilbahn Koblenz) sopra il fiume dal Deutsches Eck alla Fortezza di Ehrenbreitstein; battelli Köln-Düsseldorfer (KD) tra Bingen/Rüdesheim, Loreley e Coblenza.',
      neighborhoods:
        'Altstadt di Coblenza tra Mosella e Reno, e gli incantevoli borghi vinicoli a graticcio lungo entrambe le sponde come Bacharach, Oberwesel, Braubach ed Eltville.',
      gastronomy:
        'Vini bianchi Riesling secchi e fruttati del Medio Reno e del Rheingau degustati nelle Straußwirtschaften, oltre al caffè caldo fiammeggiante Rüdesheimer Kaffee.',
      cityCardOrTips:
        'Combinare un’andata in battello nel senso più veloce della corrente (da Rüdesheim/Bingen o Bacharach verso St. Goar/Coblenza) con il rientro lungo la ferrovia panoramica sulla sponda.',
    },
  },
  {
    id: 'magonza-spira',
    nameIt: 'Magonza, Spira, Worms e Palatinato',
    namePl: 'Mainz / Speyer / Worms / Pfalz',
    voivodeshipId: 'renania-palatinato',
    lat: 49.9929,
    lon: 8.2473,
    overview:
      'Le tre grandi «Cattedrali Imperiali» romaniche sull’Alto Reno (Magonza, Spira e Worms) unite al Museo Gutenberg della stampa, alle vetrate blu di Marc Chagall in Santo Stefano, ai siti ebraici medievali ShUM UNESCO, al Museo Tecnico di Spira e alla Strada del Vino fino al Castello di Hambach.',
    geography:
      'Lungo la pianura fertile e soleggiata dell’Alto Reno fra la confluenza del Meno a Magonza, le vigne del Rheinhessen e del Palatinato (Pfalz) fino alle foreste del Pfälzerwald.',
    historyIntro: [
      'Cuore politico e spirituale del Sacro Romano Impero sotto le dinastie salica e sveva: nel 1030 l’imperatore Corrado II avviò a Spira la più monumentale chiesa romanica mai costruita nella cristianità occidentale, affiancata dalle imponenti cattedrali imperiali di Magonza e Worms.',
      'Proprio fra Spira, Worms e Magonza fiorirono dal X–XI secolo le tre comunità ebraiche «ShUM», culla della tradizione askenazita e oggi riconosciute dall’UNESCO; a Magonza intorno al 1450 Johannes Gutenberg rivoluzionò la storia umana con la stampa a caratteri mobili, mentre nel 1832 al Castello di Hambach nel Palatinato si tenne la festa fondativa della democrazia tedesca.',
    ],
    distinctiveTraits: [
      'Cattedrale di Spira UNESCO (la più grande chiesa romanica superstite al mondo) insieme ai grandi duomi imperiali di Magonza e Worms.',
      'Chiesa di Santo Stefano a Magonza con il celebre ciclo di vetrate blu ultramarino dipinte da Marc Chagall negli anni Settanta.',
      'Museo Gutenberg di Magonza sull’invenzione della stampa e siti ebraici medievali ShUM UNESCO a Spira (Judenhof) e Worms.',
      'Museo Tecnico di Spira (con Concorde, navetta spaziale Buran e sommergibili) e il percorso del Palatinato tra il Castello di Hambach, il Limes e la Strada del Vino.',
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'magonza-chagall-gutenberg',
        title: 'Magonza: Duomo Imperiale, Gutenberg e Vetrate di Chagall',
        subtitle: 'Capitale della stampa e del Reno',
        description:
          'Il millenario Duomo in arenaria rossa, il Museo Gutenberg con le prime Bibbie stampate e la salita nell’Altstadt alla Chiesa di Santo Stefano illuminata dal blu di Marc Chagall.',
        placeIds: ['magonza-duomo-gutenberg', 'magonza-santo-stefano-chagall'],
      },
      {
        id: 'spira-worms-palatinato',
        title: 'Spira UNESCO, Worms ShUM e Castello di Hambach nel Palatinato',
        subtitle: 'Cattedrali imperiali, scienza e democrazia',
        description:
          'Dalla grandiosa Cattedrale Imperiale di Spira al quartiere ebraico Judenhof e al Museo Tecnico, fino a Worms, alle colline viticole della Strada del Vino e alla culla democratica di Hambach.',
        placeIds: [
          'spira-cattedrale',
          'spira-tecnico-altportal',
          'worms-duomo-shum',
          'palatinato-hambach-strada-vino',
          'palatinato-limes-ahr',
        ],
      },
    ],
    nearbyIds: ['francoforte', 'heidelberg', 'valle-del-reno'],
    practicalCity: {
      gettingThere:
        'Magonza (Mainz Hbf) è a 25 minuti di S-Bahn S8 dall’Aeroporto di Francoforte e 40 minuti dal centro; Spira e Worms distano circa 45–60 minuti lungo il Reno.',
      localTransport:
        'I centri storici di Magonza, Worms e Spira con i rispettivi duomi e quartieri ShUM si visitano facilmente a piedi dalle stazioni ferroviarie; a Spira brevi bus collegano il Museo Tecnico.',
      neighborhoods:
        'L’Altstadt a graticcio attorno ad Augustinerstraße a Magonza, Maximilianstraße fino al Duomo a Spira e i villaggi vinicoli come Deidesheim o Neustadt nel Palatinato.',
      gastronomy:
        'Spundekäs (crema di formaggio fresca con paprika e brezel), Pfälzer Saumagen (specialità di carne e patate del Palatinato) e vini bianchi secchi del Rheinhessen e del Palatinato.',
      cityCardOrTips:
        'In Santo Stefano a Magonza andare preferibilmente nelle ore di sole di metà mattina o pomeriggio per godere al meglio della luminosità cobalto delle vetrate di Chagall.',
    },
  },
  {
    id: 'francoforte',
    nameIt: 'Francoforte sul Meno',
    namePl: 'Frankfurt am Main',
    voivodeshipId: 'assia',
    lat: 50.1109,
    lon: 8.6821,
    isMajorHub: true,
    overview:
      'L’unico vero skyline di grattacieli della Germania («Mainhattan») avvolge con forte contrasto il salotto ricostruito del Römerberg e del Nuovo Quartiere Dom-Römer, la Paulskirche culla della democrazia del 1848, la Casa di Goethe, l’Alte Oper, la Kleinmarkthalle, i musei del Museumsufer e le antiche osterie di Apfelwein di Sachsenhausen.',
    geography:
      'Adagiata sulle due rive del basso Meno fra le colline boscate del Taunus e il principale hub aeroportuale e ferroviario del continente.',
    historyIntro: [
      'Città libera imperiale delle fiere e luogo d’elezione e poi d’incoronazione degli imperatori del Sacro Romano Impero dentro il Kaiserdom di San Bartolomeo; nella vicina Paulskirche nel 1848 si riunì il primo parlamento liberamente eletto di tutta la Germania.',
      'Dopo le devastazioni della Seconda guerra mondiale Francoforte divenne la capitale economica della Repubblica Federale e sede della Banca Centrale Europea, avviando però negli ultimi anni una spettacolare opera di ricucitura storica nel quartiere Dom-Römer fra la cattedrale e il municipio medievale.',
    ],
    distinctiveTraits: [
      'Skyline panoramico osservabile dalla terrazza a cielo aperto della Main Tower a 200 metri d’altezza.',
      'Nuovo Quartiere Dom-Römer ricostruito con precisione storica tra il Municipio Römer, il Kaiserdom e la Paulskirche del 1848.',
      'Casa natale e museo di Johann Wolfgang von Goethe nel cuore del centro storico.',
      'Oltre quindici grandi musei allineati nel parco fluviale del Museumsufer capeggiati dallo Städel Museum.',
      'Elegante Alte Oper ottocentesca, Borsa Storica, mercato gastronomico Kleinmarkthalle, Palmengarten e osterie tradizionali a Sachsenhausen.',
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'francoforte-centro-imperiale',
        title: 'Römerberg, Dom-Römer, Paulskirche e Casa di Goethe',
        subtitle: 'Dall’Impero al Parlamento del 1848',
        description:
          'Dalla piazza ricostruita del Römerberg e dal Kaiserdom ai nuovi vicoli storici del quartiere Dom-Römer, alla simbolica Chiesa di San Paolo (Paulskirche) e alla casa natale di Goethe.',
        placeIds: [
          'francoforte-romerberg-duomo',
          'francoforte-paulskirche-dom-romer',
          'francoforte-casa-goethe',
        ],
      },
      {
        id: 'francoforte-skyline-musei-rive',
        title: 'Museumsufer, Main Tower, Alte Oper e Sachsenhausen',
        subtitle: 'Grattacieli, arte e osterie di sidro',
        description:
          'Lo Städel e i musei sul fiume, le salite alla Main Tower e la zona finanziaria con l’Alte Oper e il mercato Kleinmarkthalle, fino a Sachsenhausen e al Palmengarten.',
        placeIds: [
          'francoforte-museumsufer-stadel',
          'francoforte-main-tower',
          'francoforte-alte-oper-kleinmarkthalle',
          'francoforte-sachsenhausen-palmengarten',
        ],
      },
    ],
    nearbyIds: ['magonza-spira', 'heidelberg', 'kassel-assia', 'valle-del-reno'],
    practicalCity: {
      gettingThere:
        'Aeroporto di Francoforte (FRA) collegato in 12 minuti al centro con S8/S9; Frankfurt Hauptbahnhof nodo ICE centrale di tutta la Germania.',
      localTransport:
        'Rete RMV di U-Bahn, S-Bahn e tram; quasi tutte le attrazioni dal Römerberg allo Städel e alla Kleinmarkthalle si raggiungono a piedi attraverso i ponti sul Meno.',
      neighborhoods:
        'Altstadt fra Römerberg e Duomo; Sachsenhausen sulla riva sud per taverne tradizionali di Apfelwein; Nordend e Westend per caffè e Palmengarten.',
      gastronomy:
        'Sidro di mele secco (Apfelwein / Ebbelwoi) nelle taverne di Sachsenhausen, salsa verde alle sette erbe (Frankfurter Grüne Soße), Frankfurter Würstchen e pasticciati alla Kleinmarkthalle.',
      cityCardOrTips:
        'Il MuseumsuferTicket dà accesso per 2 giorni consecutivi a oltre 35 musei cittadini; alla Kleinmarkthalle provare i banchi di cucina tradizionale al primo piano.',
    },
  },
  {
    id: 'kassel-assia',
    nameIt: 'Kassel, Marburgo, Darmstadt e Fulda',
    namePl: 'Kassel / Marburg / Darmstadt / Wiesbaden',
    voivodeshipId: 'assia',
    lat: 51.3127,
    lon: 9.4797,
    overview:
      'L’Assia delle corti, delle fiabe e delle avanguardie: gli spettacolari giochi d’acqua UNESCO del Bergpark Wilhelmshöhe, il Fridericianum sede di Documenta e il museo GRIMMWELT a Kassel, i vicoli gotici di Marburgo, le terme di Wiesbaden, la colonia liberty UNESCO di Darmstadt e il barocco di Fulda con Messel e Lorsch.',
    geography:
      'Dalle colline boscate della valle del Fulda nel nord dell’Assia fino alla media valle del Lahn (Marburgo), all’Odenwald (Lorsch e Messel) e alle sponde del Reno.',
    historyIntro: [
      'Terra di antiche signorie landgraviali — dove i fratelli Jacob e Wilhelm Grimm raccolsero tra Kassel e Marburgo le loro celebri fiabe popolari — l’Assia unisce monumenti altomedievali come l’Abbazia carolingia di Lorsch al barocco principesco del Bergpark Wilhelmshöhe e di Fulda.',
      'Tra Otto e Novecento è divenuta inoltre capitale tedesca del rinnovamento artistico, prima con la colonia Jugendstil di artisti della Mathildenhöhe a Darmstadt (Patrimonio UNESCO) e dal 1955 con Documenta a Kassel, rassegna quinquennale tra le più influenti al mondo per l’arte contemporanea.',
    ],
    distinctiveTraits: [
      'Cascate d’acqua monumentali attivate esclusivamente per gravità naturale nel Bergpark Wilhelmshöhe UNESCO a Kassel.',
      'Museum Fridericianum (primo museo pubblico d’Europa continentale e fulcro di Documenta), Orangerie sull’Au e museo interattivo GRIMMWELT sulle fiabe dei Grimm.',
      'Colonia Jugendstil della Mathildenhöhe a Darmstadt (UNESCO) con la celebre Hochzeitsturm e centro barocco vescovile di Fulda.',
      'Marburgo universitaria sulla collina con la prima chiesa gotica pura di Germania (Elisabethkirche), terme neoclassiche di Wiesbaden e siti UNESCO di Messel e Lorsch.',
    ],
    recommendedDuration: '2–3 giorni',
    zones: [
      {
        id: 'assia-kassel-documenta',
        title: 'Kassel: Bergpark Wilhelmshöhe UNESCO, Documenta e GRIMMWELT',
        subtitle: 'Giochi d’acqua, arte contemporanea e fiabe',
        description:
          'Le cascate dall’Ercole nel parco reale, le collezioni d’arte del Castello Wilhelmshöhe, il Museum Fridericianum e la Kunsthalle di Documenta fino al museo dedicato ai fratelli Grimm.',
        placeIds: ['kassel-bergpark', 'kassel-documenta-fridericianum'],
      },
      {
        id: 'assia-storica-darmstadt-grimm',
        title: 'Marburgo, Darmstadt UNESCO, Fulda, Wiesbaden e Messel/Lorsch',
        subtitle: 'Gotico, Jugendstil e tesori carolingi',
        description:
          'I vicoli universitari di Marburgo, i saloni liberty di Wiesbaden e della Mathildenhöhe di Darmstadt, il Duomo barocco di Fulda, il giacimento fossile di Messel e il portale carolingio di Lorsch.',
        placeIds: [
          'marburgo-elisabetta',
          'darmstadt-mathildenhohe-fulda',
          'wiesbaden-kurhaus',
          'assia-messel-lorsch',
        ],
      },
    ],
    nearbyIds: ['francoforte', 'erfurt-eisenach', 'gottinga-wadden'],
    practicalCity: {
      gettingThere:
        'Kassel-Wilhelmshöhe è uno snodo ICE veloce sulla linea Francoforte–Amburgo (1h25 da Francoforte); Marburgo, Darmstadt, Fulda e Wiesbaden hanno treni diretti frequenti da Francoforte.',
      localTransport:
        'A Kassel il tram 1 arriva direttamente ai piedi del Bergpark Wilhelmshöhe; a Darmstadt tram e bus dalla stazione raggiungono la collina Mathildenhöhe in 15 min.',
      neighborhoods:
        'Oberstadt medievale collinare a Marburgo, colonia Jugendstil sulla collina Mathildenhöhe a Darmstadt, quartiere barocco attorno al Duomo di Fulda e centro neoclassico di Wiesbaden.',
      gastronomy:
        'Ahle Wurscht dell’Assia settentrionale (salame stagionato ad aria), Handkäse mit Musik, zuppe locali e Riesling del vicino Rheingau.',
      cityCardOrTips:
        'I giochi d’acqua barocchi (Wasserspiele) del Bergpark Wilhelmshöhe a Kassel si tengono da maggio a inizio ottobre mercoledì, domenica e festivi alle 14:30.',
    },
  },
  {
    id: 'amburgo',
    nameIt: 'Amburgo',
    namePl: 'Hamburg',
    voivodeshipId: 'amburgo',
    lat: 53.5511,
    lon: 9.9937,
    isMajorHub: true,
    featured: true,
    overview:
      'Grande metropoli marittima sul basso corso dell’Elba dove i canali della Speicherstadt e i palazzi espressionisti in laterizio del Kontorhausviertel UNESCO dialogano con le onde di vetro dell’Elbphilharmonie, il vecchio Tunnel sotto l’Elba, le banchine e il Fischmarkt di St. Pauli, i grandi musei della Kunsthalle e le scalinate marinare di Blankenese.',
    geography:
      'Attraversata dall’ampio estuario portuale dell’Elba a cento chilometri dal Mare del Nord e modellata attorno ai due bacini centrali del Binnenalster e dell’Außenalster con più ponti di Venezia.',
    historyIntro: [
      'Città libera imperiale e colonna della Lega Anseatica fin dal XIII secolo, Amburgo conobbe un’espansione vertiginosa nell’Ottocento come porta commerciale atlantica dell’Impero tedesco: ne nacquero i chilometri di magazzini su palafitte della Speicherstadt e, negli anni Venti del Novecento, il primo quartiere europeo di grattacieli per uffici (Kontorhausviertel con la celebre punta a nave del Chilehaus).',
      'Duramente colpita nel 1943 dall’Operazione Gomorra ma ricostruita attorno al Municipio neorinascimentale e ai laghi dell’Alster, ha guidato nel XXI secolo una delle più ambiziose trasformazioni urbane d’Europa riconvertendo le banchine di HafenCity e coronandole con l’Elbphilharmonie firmata Herzog & de Meuron.',
    ],
    distinctiveTraits: [
      'Speicherstadt (città dei magazzini su canali) e Kontorhausviertel con l’espressionista Chilehaus Patrimonio UNESCO.',
      'Elbphilharmonie con la piazza panoramica sospesa a 37 metri sopra le acque del porto.',
      'Vecchio Tunnel pedonale e ciclabile sotto l’Elba (Alter Elbtunnel, 1911), banchine di Landungsbrücken e storico Fischmarkt domenicale.',
      'Hamburger Kunsthalle (da Caspar David Friedrich all’arte contemporanea), torre barocca del Michel e intatti vicoli storici seicenteschi delle Krameramtsstuben.',
      'Specchi d’acqua del Binnenalster con il Municipio, St. Pauli e il villaggio collinare di Blankenese.',
    ],
    recommendedDuration: '3 giorni',
    zones: [
      {
        id: 'amburgo-porto-speicherstadt',
        title: 'HafenCity, Speicherstadt, Kontorhaus UNESCO ed Elbphilharmonie',
        subtitle: 'Mattoni, acqua e architettura portuale',
        description:
          'Dai canali neogotici della Speicherstadt e dall’iconico Chilehaus nel Kontorhausviertel fino all’avveniristica Elbphilharmonie, alle banchine di Landungsbrücken e all’Alter Elbtunnel.',
        placeIds: [
          'amburgo-speicherstadt',
          'amburgo-kontorhaus-chilehaus',
          'amburgo-elbphilharmonie',
          'amburgo-landungsbrucken',
          'amburgo-alter-elbtunnel-st-pauli',
        ],
      },
      {
        id: 'amburgo-alster-quartieri',
        title: 'Alster, Municipio, Michel, Kunsthalle e Blankenese',
        subtitle: 'Centro civico, grandi pittori e quartieri sull’Elba',
        description:
          'Dal salotto sull’acqua del Binnenalster con il Municipio alla Hamburger Kunsthalle, alla chiesa barocca di San Michele con le vicine Krameramtsstuben fino a St. Pauli e Blankenese.',
        placeIds: [
          'amburgo-alster-municipio',
          'amburgo-kunsthalle-krameramtsstuben',
          'amburgo-michel',
          'amburgo-reeperbahn-blankenese',
        ],
      },
    ],
    nearbyIds: ['lubecca', 'brema', 'kiel-mare-wadden'],
    practicalCity: {
      gettingThere:
        'Hamburg Hauptbahnhof e Altona sono servite da ICE diretti da Berlino (1h45), Francoforte, Monaco e Copenaghen; aeroporto collegato da S1 (25 min).',
      localTransport:
        'Rete HVV integrata che include anche i traghetti portuali HADAG sull’Elba (la linea 62 da Landungsbrücken a Finkenwerder è una crociera spettacolare al prezzo di un biglietto urbano).',
      neighborhoods:
        'HafenCity e Speicherstadt per architettura; Altstadt sull’Alster; St. Pauli e Sternschanze per musica e locali; Blankenese e Ottensen sul versante occidentale.',
      gastronomy:
        'Fischbrötchen freschi lungo il porto, Labskaus tradizionale marinaro, zuppa d’anguilla (Aalsuppe) e i celebri sfogliati alla cannella Franzbrötchen.',
      cityCardOrTips:
        'La visita alla Plaza panoramica dell’Elbphilharmonie è gratuita prenotando la fascia oraria; per l’Alter Elbtunnel l’accesso pedonale/bici tramite ascensori storici è gratuito 24h/24.',
    },
  },
  {
    id: 'brema',
    nameIt: 'Brema e Bremerhaven',
    namePl: 'Bremen / Bremerhaven',
    voivodeshipId: 'brema',
    lat: 53.0793,
    lon: 8.8017,
    overview:
      'Due anime anseatiche lungo il fiume Weser: il salotto civico UNESCO di Brema con Municipio, statua di Rolando, vicoli del Quattrocento nello Schnoor, espressionismo della Böttcherstraße, passeggiata sullo Schlachte, Kunsthalle e i Musicanti dei fratelli Grimm — insieme ai musei marittimi di Bremerhaven e al borgo degli artisti di Worpswede nella brughiera.',
    geography:
      'Città-Stato bi-polare distesa lungo il basso corso del Weser dalla pianura torbosa interna (Teufelsmoor) fino alle banchine oceaniche affacciate sul Mare del Nord.',
    historyIntro: [
      'Elevata a vescovado nell’VIII secolo da Carlo Magno e poi a città libera imperiale e potenza della Lega Anseatica, Brema espresse per secoli la propria autonomia davanti alla grande statua medievale di Rolando e alla sontuosa facciata rinascimentale del Municipio sul Weser.',
      'A inizio Novecento, mentre il caffè-magnate Ludwig Roselius trasformava la Böttcherstraße in un manifesto architettonico espressionista e i musei cittadini (Kunsthalle Bremen) raccoglievano arte europea d’avanguardia, a nord nella vicina brughiera Teufelsmoor fioriva la celeberrima colonia pittorica di Worpswede guidata da Paula Modersohn-Becker e Rainer Maria Rilke; sull’estuario, Bremerhaven conserva invece la memoria di oltre sette milioni di emigranti europei salpati verso l’America.',
    ],
    distinctiveTraits: [
      'Marktplatz Patrimonio UNESCO fra il Municipio gotico-rinascimentale (con l’antichissimo Ratskeller), il Rolando e la statua dei Musicanti di Brema.',
      'Contrasto straordinario fra i vicoli minuscoli del Quattrocento nello Schnoor e l’espressionismo in mattoni e campane di porcellana della Böttcherstraße.',
      'Lungofiume vivace dello Schlachte sul Weser, storico mulino a vento am Wall e ricca collezione pittorica della Kunsthalle Bremen.',
      'Colonia storica degli artisti espressionisti di Worpswede nella brughiera Teufelsmoor e grandi musei Havenwelten a Bremerhaven (Emigrazione e Klimahaus).',
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'brema-centro-storico',
        title: 'Brema: Marktplatz UNESCO, Schnoor, Schlachte e Kunsthalle',
        subtitle: 'Cuore civico e anseatico sul Weser',
        description:
          'Dal Municipio UNESCO con Rolando, dal Duomo di San Pietro e dai Musicanti ai vicoli dello Schnoor, alla Böttcherstraße, al lungofiume Schlachte, al mulino am Wall e alla Kunsthalle.',
        placeIds: [
          'brema-municipio-rolando',
          'brema-duomo-musicanti',
          'brema-schnoor-bottcherstrasse',
          'brema-schlachte-kunsthalle',
        ],
      },
      {
        id: 'brema-worpswede-bremerhaven',
        title: 'Colonia di Worpswede e Bremerhaven sul Mare del Nord',
        subtitle: 'Pittori nella brughiera ed estuario atlantico',
        description:
          'Escursione a nord verso le architetture e i musei della colonia artistica di Worpswede nel Teufelsmoor e discesa fino alle grandi navi e musei di Bremerhaven.',
        placeIds: ['brema-worpswede-colonia', 'bremerhaven-emigrazione-klimahaus'],
      },
    ],
    nearbyIds: ['amburgo', 'hannover'],
    practicalCity: {
      gettingThere:
        'Bremen Hauptbahnhof dista 55 minuti di treno da Amburgo e 1h05 da Hannover; Bremerhaven si raggiunge in 40 minuti di regionale, Worpswede in bus dalla stazione (45 min).',
      localTransport:
        'A Brema i tram BSAG portano in 6 minuti dalla stazione a Marktplatz e allo Schnoor; tutto il centro tra le mura a verde (Wallanlagen), Duomo e Weser è pedonale.',
      neighborhoods:
        'Marktplatz civica, vicoli stretti dello Schnoor, la via artistica Böttcherstraße, il lungofiume Schlachte sul Weser e l’eclettico quartiere Viertel.',
      gastronomy:
        'Kohl und Pinkel (piatto invernale anseatico), Knipp con cetrioli e mele, aringhe del Mare del Nord e pasticceria storica della tradizione del caffè di Brema.',
      cityCardOrTips:
        'Al Ratskeller sotto il Municipio di Brema si custodisce la più grande raccolta storica al mondo di vini tedeschi d’annata (visite guidate o cena sotto le botti secolari).',
    },
  },
  {
    id: 'lubecca',
    nameIt: 'Lubecca',
    namePl: 'Lübeck',
    voivodeshipId: 'schleswig-holstein',
    lat: 53.8655,
    lon: 10.6866,
    isMajorHub: true,
    overview:
      '«Regina della Lega Anseatica», l’isola ovale di Lubecca circondata dalla Trave custodisce le celebri torri inclinate della Holstentor, il Municipio, i sette campanili (dal Gotico baltico della Marienkirche al Duomo e a San Pietro), il medievale Ospedale dello Spirito Santo, i cortili nascosti, i magazzini del sale, l’Hansemuseum, le dimore dei Mann e la spiaggia baltica di Travemünde.',
    geography:
      'Città-isola circondata dalle acque del fiume Trave e dal canale Elba-Lubecca, collegata a nord-est al Mar Baltico tramite la foce portuale di Travemünde.',
    historyIntro: [
      'Fondata nel 1143 e divenuta dal Duecento al Cinquecento la capitale politica ed economica della potente Lega Anseatica («Caput et principium omnium»), Lubecca esportò in tutto il bacino baltico il modello architettonico del Gotico in mattoni (Backsteingotik) di cui la monumentale Marienkirche costituì il prototipo.',
      'Città di mercanti di sale, birra e spezie che si dotò di istituzioni assistenziali d’avanguardia come l’Ospedale dello Spirito Santo del 1286, divenne poi in età moderna patria di tre Premi Nobel — Thomas Mann (che la immortalò nei Buddenbrook), Willy Brandt e Günter Grass — prima di iscrivere l’intero nucleo insulare nel Patrimonio UNESCO.',
    ],
    distinctiveTraits: [
      'Centro storico insulare interamente Patrimonio UNESCO annunciato dalle celebri torri inclinate della Holstentor e dai Magazzini del Sale (Salzspeicher).',
      '«Città dei Sette Campanili»: capolavoro della Marienkirche insieme al Duomo medievale e alla veduta panoramica dalla torre di San Pietro.',
      'Ospedale dello Spirito Santo (1286) con i piccoli cubicoli lignei nella corsia gotica e i vicoli-cortili nascosti (Gänge e Höfe).',
      'Museo Europeo della Lega Anseatica (Hansemuseum), casa letteraria dei Buddenbrook e località balneare storica di Travemünde.',
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'lubecca-isola-chiese',
        title: 'Isola Storica UNESCO: Holstentor, Chiese e Spirito Santo',
        subtitle: 'I sette campanili e il Gotico baltico',
        description:
          'Dalla porta fortificata Holstentor e dagli adiacenti Salzspeicher alla piazza del Municipio, alla maestosa Marienkirche, al Duomo di Lubecca con San Pietro e all’Ospedale dello Spirito Santo con San Giacomo.',
        placeIds: [
          'lubecca-holstentor-isola',
          'lubecca-marienkirche',
          'lubecca-duomo-san-pietro',
          'lubecca-ospedale-santo-spirito',
        ],
      },
      {
        id: 'lubecca-hansa-mare',
        title: 'Cortili Nascosti, Buddenbrook, Hansemuseum e Travemünde',
        subtitle: 'Letteratura Nobel e Mar Baltico',
        description:
          'I passaggi segreti (Gänge) e le case letterarie dei premi Nobel Mann e Grass, l’immersivo Museo Europeo della Lega Anseatica a nord dell’isola e l’affaccio marino a Travemünde.',
        placeIds: [
          'lubecca-buddenbrook-cortili',
          'lubecca-hansemuseum-saline',
          'lubecca-travemunde',
        ],
      },
    ],
    nearbyIds: ['amburgo', 'kiel-mare-wadden', 'schwerin-rostock'],
    practicalCity: {
      gettingThere:
        'A soli 45 minuti di treno regionale RE da Amburgo Hauptbahnhof (partenze ogni 30 minuti); Travemünde dista ulteriori 20 min di treno locale.',
      localTransport:
        'L’intera isola del centro storico è compatta e si esplora interamente a piedi tra vicoli, ponti e cortili; bus frequenti verso il porto di Travemünde.',
      neighborhoods:
        'Altstadt attorno al Rathaus, Hüxstraße per botteghe indipendenti e caffetterie, quartiere dei marinai attorno a Engelsgrube e Glockengießerstraße.',
      gastronomy:
        'Marzapane artigianale di Lubecca al caffè storico Niederegger, vino rosso speziato Rotspon invecchiato nelle cantine anseatiche e pesce affumicato a Travemünde.',
      cityCardOrTips:
        'Salire in ascensore sulla torre di San Pietro (St. Petri) al tramonto: offre la migliore vista sui sette campanili e sull’intera isola ovale abbracciata dalla Trave.',
    },
  },
  {
    id: 'kiel-mare-wadden',
    nameIt: 'Kiel, Flensburg, Sylt e Mare dei Wadden',
    namePl: 'Kiel / Flensburg / Sylt / Wattenmeer',
    voivodeshipId: 'schleswig-holstein',
    lat: 54.3233,
    lon: 10.1228,
    overview:
      'Il respiro marittimo fra due mari dello Schleswig-Holstein: dalle piattaforme di marea del Mare dei Wadden UNESCO e dalle dune candide dell’isola di Sylt ai fiordi baltici tra il porto di Kiel con il Canale di Kiel e il Memoriale di Laboe, l’antico porto del rum di Flensburg con il Castello di Glücksburg e i siti vichinghi di Haithabu e Schleswig.',
    geography:
      'Istmo settentrionale tra i bassifondi di marea della costa frisona sul Mare del Nord (con le isole di Sylt, Amrum, Föhr e Halligen) e i riparati fiordi baltici di Kiel, Schlei e Flensburg.',
    historyIntro: [
      'Terra di frontiera storica tra mondo germanico e scandinavo — dove sull’antico muro di difesa del Danewerk sorse l’emporio vichingo di Haithabu (Patrimonio UNESCO) — il territorio visse secoli di traffici navali con la Danimarca e le Indie Occidentali visibili ancora nei cortili mercantili di Flensburg e nel Castello rinascimentale bianco di Glücksburg.',
      'A fine Ottocento l’apertura del Canale Nord-Ostsee (il canale artificiale più trafficato al mondo) consacrò Kiel come grande porto marittimo e capitale della vela, mentre la tutela integrale delle distese fangose di marea ha portato all’iscrizione del Mare dei Wadden tra i massimi patrimoni naturalistici mondiali.',
    ],
    distinctiveTraits: [
      'Escursioni guidate a piedi sul fondo marino durante la bassa marea (Wattwanderung) nel Parco Nazionale del Mare dei Wadden UNESCO.',
      'Scogliere rosse, alte dune mobili e case frisoni con tetto di paglia sull’isola di Sylt collegata dalla diga ferroviaria Hindenburgdamm.',
      'Fiordo di Kiel con la passeggiata Kiellinie, le grandi chiuse del Canale Nord-Ostsee e il Memoriale Navale di Laboe con il sommergibile U-995.',
      'Flensburg con i cortili storici del commercio del rum, Castello sull’acqua di Glücksburg e siti vichinghi UNESCO di Haithabu e Gottorf sullo Schlei.',
    ],
    recommendedDuration: '2,5–3 giorni',
    zones: [
      {
        id: 'schleswig-baltico-vichinghi',
        title: 'Costa Baltica: Kiel, Flensburg, Glücksburg e Haithabu',
        subtitle: 'Fiordi, navi, vichinghi e castelli sul mare',
        description:
          'Dal porto di Kiel, il Canale e la torre di Laboe verso nord tra il fiordo e il Castello di Glücksburg a Flensburg fino all’antico emporio vichingo di Haithabu sullo Schlei.',
        placeIds: ['kiel-porto-laboe', 'flensburg-glucksburg', 'schleswig-gottorf-haithabu'],
      },
      {
        id: 'schleswig-mare-nord-wadden',
        title: 'Mare del Nord: Parco del Wadden UNESCO e Isola di Sylt',
        subtitle: 'Maree atlantiche e dune frisoni',
        description:
          'L’ecosistema unico delle grandi maree tra Husum e St. Peter-Ording fino ai sentieri tra scogliere, fari e tetti di paglia dell’isola di Sylt.',
        placeIds: ['wadden-parco-schleswig', 'sylt-dune-listland'],
      },
    ],
    nearbyIds: ['lubecca', 'amburgo'],
    practicalCity: {
      gettingThere:
        'Kiel è a 1h10 di treno da Amburgo; Flensburg 1h50; per l’isola di Sylt treni diretti RE/IC da Amburgo Altona attraverso la diga marina Hindenburgdamm (circa 3 ore).',
      localTransport:
        'Traghetti sul fiordo di Kiel fino a Laboe e autobus verso Glücksburg da Flensburg; su Sylt rete di bus capillare e piste ciclabili lungo tutta l’isola.',
      neighborhoods:
        'Lungofiordo Kiellinie a Kiel, i vecchi cortili dei mercanti lungo Rote Straße a Flensburg e i villaggi con tetti di paglia frisoni di Keitum su Sylt.',
      gastronomy:
        'Gamberetti grigi sgusciati del Mare del Nord (Krabbenbrötchen), agnello dei prati salati (Salzwiesenlamm), pesce affumicato e caffè caldo con rum e panna Pharisäer.',
      cityCardOrTips:
        'Per camminare sul fondo marino del Mare dei Wadden durante la bassa marea partecipare esclusivamente a escursioni condotte da guide certificate Nationalpark-Wattführer.',
    },
  },
  {
    id: 'schwerin-rostock',
    nameIt: 'Schwerin, Wismar, Stralsund e Rostock',
    namePl: 'Schwerin / Wismar / Rostock / Müritz',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    lat: 53.6355,
    lon: 11.4012,
    overview:
      'Tra il fiabesco Castello di Schwerin (UNESCO 2024) con il suo Duomo e il Teatro Statale, le città anseatiche in mattoni di Wismar e Stralsund con lo spettacolare Ozeaneum, la Marienkirche di Rostock con l’orologio astronomico e il litorale di Warnemünde, fino alle foreste di faggi nella piana dei mille laghi della Müritz.',
    geography:
      'Dai grandi laghi glaciali interni del Meclemburgo (Schweriner See e lago Müritz) fino alla frastagliata costa baltica delle lagune Bodden e ai porti anseatici storici.',
    historyIntro: [
      'Terra di grandi contrasti tra il potere dinastico dei duchi del Meclemburgo — che nel cuore lacustre di Schwerin innalzarono nell’Ottocento una reggia storicista ispirata a Chambord iscritta all’UNESCO nel 2024 — e le fiorenti repubbliche mercantili costiere della Hansa a Wismar, Rostock e Stralsund.',
      'Proprio la costa conserva testimonianze eccezionali del Gotico baltico in mattoni, come l’orologio astronomico medievale del 1472 ancora funzionante nella Marienkirche di Rostock, i frontoni scalettati di Stralsund e il porto svedese di Wismar.',
    ],
    distinctiveTraits: [
      'Castello di Schwerin Patrimonio UNESCO su isola lacustre insieme al Duomo gotico in laterizio e al Teatro Statale.',
      'Città anseatiche UNESCO di Wismar e Stralsund coronate sul porto dal grande acquario oceanico Ozeaneum.',
      'Rostock con l’orologio astronomico del Quattrocento nella Marienkirche, antica Università (1419) e spiaggia e faro di Warnemünde.',
      'Parco Nazionale della Müritz con le faggete primarie UNESCO di Serrahn tra oltre mille laghi glaciali.',
    ],
    recommendedDuration: '2,5–3 giorni',
    zones: [
      {
        id: 'meclemburgo-schwerin-laghi',
        title: 'Schwerin Residenziale e Parco Nazionale della Müritz',
        subtitle: 'Reggia UNESCO sull’acqua e laghi',
        description:
          'Il complesso reale del Castello di Schwerin, il vicino Duomo in mattoni, la piazza del Markt e il Teatro Statale, abbinati alle faggete primarie UNESCO e ai laghi della Müritz.',
        placeIds: ['schwerin-castello', 'schwerin-duomo-markt', 'muritz-parco-faggete'],
      },
      {
        id: 'meclemburgo-costa-anseatica',
        title: 'Costa Baltica: Wismar, Stralsund, Ozeaneum e Rostock',
        subtitle: 'Gotico laterizio, porti e mare',
        description:
          'Le città Patrimonio UNESCO di Wismar e Stralsund insieme al moderno Ozeaneum sul porto, fino alla Marienkirche di Rostock e ai moli di Warnemünde.',
        placeIds: [
          'wismar-stralsund-unesco',
          'rostock-marienkirche-stralsund-ozeaneum',
          'rostock-warnemunde',
        ],
      },
    ],
    nearbyIds: ['rugen', 'lubecca'],
    practicalCity: {
      gettingThere:
        'Schwerin, Wismar e Rostock si raggiungono in treno regionale RE da Amburgo (1h–1h45) e da Berlino lungo le linee verso il Mar Baltico.',
      localTransport:
        'A Schwerin centro e isola del castello sono pedonali a 15 min dalla stazione; a Rostock treno urbano S-Bahn fino alle spiagge e al faro di Warnemünde; linee ferroviarie frequenti tra Rostock, Wismar e Stralsund.',
      neighborhoods:
        'Schelfstadt a graticcio attorno al Castello di Schwerin, l’antica darsena anseatica Alter Hafen a Wismar, centro storico di Stralsund e lungomare di Warnemünde.',
      gastronomy:
        'Aringhe marinate (Bismarckhering), baccalà del Baltico, patate al forno con pesce affumicato e bevande e torte all’olivello spinoso baltico (Sanddorn).',
      cityCardOrTips:
        'All’Ozeaneum di Stralsund verificare gli orari dei grandi banchi di pesci e della sala dei giganti marini a scala reale.',
    },
  },
  {
    id: 'rugen',
    nameIt: 'Isola di Rügen',
    namePl: 'Insel Rügen',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    lat: 54.4550,
    lon: 13.4850,
    overview:
      'La più grande isola della Germania incanta con le falesie candide di gesso del Parco Nazionale di Jasmund immortalate da Caspar David Friedrich, i pontili in legno della Bäderarchitektur di Sellin e Binz, il Castello di Granitz con il treno a vapore «Rasender Roland», la città classica bianca di Putbus, il colosso di Prora, Capo Arkona e l’isola car-free di Hiddensee.',
    geography:
      'Collegata alla terraferma di Stralsund dal ponte stradale-ferroviario sullo Strelasund, è un dedalo verdissimo di penisole, lagune interne (Bodden), baie sabbiose e alte scogliere calcaree.',
    historyIntro: [
      'Scoperta all’inizio dell’Ottocento dai pittori del Romanticismo tedesco e in particolare da Caspar David Friedrich, Rügen divenne tra 1810 e 1914 prima la residenza bianca neoclassica di Putbus e poi la perla della raffinata architettura balneare in legno bianco (Bäderarchitektur) tra Binz, Sellin e Göhren.',
      'Nel XX secolo le sue coste ospitarono anche l’imponente complesso balneare incompiuto del 1936 a Prora (oggi in parte museo documentario e residenze recuperate) e dal 1990 la tutela severa delle faggete primarie sospese sulle scogliere di Jasmund, entrate nel Patrimonio UNESCO.',
    ],
    distinctiveTraits: [
      'Faggete primarie UNESCO e scogliere bianche di gesso fino a 118 metri sul mare a Königsstuhl con lo spettacolare Skywalk.',
      'Pontili balneari storici (Seebrücken) e ville bianche traforate a Binz e Sellin.',
      'Storico trenino a vapore a scartamento ridotto «Rasender Roland» fino ai piedi del Castello di Caccia di Granitz firmato Schinkel.',
      'Contrasto architettonico fra il neoclassico circo bianco di Putbus e l’imponente fronte lungo 4,5 km di Prora, fino a Capo Arkona e all’isola pedonale di Hiddensee.',
    ],
    recommendedDuration: '2–2,5 giorni',
    zones: [
      {
        id: 'rugen-jasmund-mare',
        title: 'Nord e Falesie: Jasmund UNESCO, Capo Arkona e Hiddensee',
        subtitle: 'Scogliere di gesso e isole senza auto',
        description:
          'I sentieri nella faggeta primaria sopra le crete bianche del Königsstuhl, i fari e l’antico insediamento slavo di Capo Arkona e la traversata verso la quiete di Hiddensee.',
        placeIds: ['rugen-jasmund-scogliere', 'rugen-arkona-hiddensee'],
      },
      {
        id: 'rugen-sud-stazioni',
        title: 'Costa Termale: Binz, Sellin, Granitz, Putbus e Prora',
        subtitle: 'Bäderarchitektur, vapore e storia del Novecento',
        description:
          'Dal celebre pontile di Sellin e dai viali di Binz alla salita a spirale sul Castello di Granitz con il treno a vapore Rasender Roland, fino alla bianca Putbus e alle spiagge e memorie di Prora.',
        placeIds: ['rugen-sellin-binz', 'rugen-castello-granitz', 'rugen-putbus-prora'],
      },
    ],
    nearbyIds: ['schwerin-rostock', 'lubecca'],
    practicalCity: {
      gettingThere:
        'Treni regionali diretti da Stralsund e Rostock attraversano il ponte sullo Strelasund fino a Bergen auf Rügen, Ostseebad Binz o Sassnitz.',
      localTransport:
        'Lo storico trenino a vapore «Rasender Roland» collega tutto l’anno Putbus, Binz, Granitz, Sellin e Göhren; autobus locali raggiungono il Centro Visitatori Königsstuhl e Capo Arkona.',
      neighborhoods:
        'I viali di ville bianche di Binz e Sellin, il circo circolare neoclassico di Putbus, il porto peschereccio di Sassnitz e i villaggi sull’isola senza auto di Hiddensee.',
      gastronomy:
        'Pesce appena sbarcato e panini di aringa sui pontili dei pescatori, piatti con bacche asprigne di olivello spinoso (Sanddorn) e birre della Pomerania.',
      cityCardOrTips:
        'Salire sul treno a vapore «Rasender Roland» almeno per la tratta Binz–Jagdschloss–Sellin e percorrere a piedi il sentiero nella faggeta tra Sassnitz e il Königsstuhl.',
    },
  },
  {
    id: 'hannover',
    nameIt: 'Hannover, Celle e Braunschweig',
    namePl: 'Hannover / Celle / Braunschweig',
    voivodeshipId: 'bassa-sassonia',
    lat: 52.3759,
    lon: 9.7320,
    overview:
      'Tra i grandiosi Giardini Barocchi Reali di Herrenhausen, il Municipio Nuovo con l’unico ascensore obliquo al mondo, la Marktkirche in mattoni e il lago Maschsee ad Hannover, passando per le oltre quattrocento case a graticcio di Celle, la Burgplatz con il Leone romanico e il Duomo a Braunschweig e la proto-modernista Fabbrica Fagus UNESCO ad Alfeld.',
    geography:
      'Nella fertile pianura tra i fiumi Leine, Aller e Oker alle soglie meridionali della brughiera di Lüneburg.',
    historyIntro: [
      'Capitale dei duchi e poi re di Hannover — uniti dal 1714 per oltre un secolo in unione personale alla Corona britannica dando il nome all’età georgiana — la città espresse l’ambizione dinastica nei magnifici giardini geometrici di Herrenhausen e nell’eclettico Municipio Nuovo di inizio Novecento.',
      'Intorno ad Hannover la regione custodisce poli storici complementari di straordinaria ricchezza: l’antica capitale guelfa di Braunschweig attorno al leone bronzeo di Enrico il Leone, il centro intatto di oltre quattrocento case a graticcio di Celle e ad Alfeld la fabbrica di forme per calzature Fagus (1911), opera pionieristica di Walter Gropius iscritta all’UNESCO.',
    ],
    distinctiveTraits: [
      'Linea rossa di 4,2 km dipinta sul selciato (Roter Faden) di Hannover attraverso 36 tappe tra Marktkirche, Altes e Neues Rathaus.',
      'Giardini Reali barocchi di Herrenhausen con il Großer Garten e la grotta policroma di Niki de Saint Phalle, fino alle rive ricreative del Maschsee.',
      'Braunschweig storica: Burgplatz con il Leone originale di Enrico XII, il Duomo di San Biagio e le case dell’Altstadtmarkt.',
      'Centro rinascimentale a graticcio di Celle e la proto-modernista Fabbrica Fagus UNESCO di Walter Gropius ad Alfeld.',
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'hannover-citta-giardini',
        title: 'Hannover: Herrenhausen, Municipio, Marktkirche e Maschsee',
        subtitle: 'Giardini reali e percorsi urbani',
        description:
          'Dalla simmetria barocca di Herrenhausen alla Marktkirche gotica in mattoni rossi, all’ascensore curvo del Neues Rathaus e alle rive del lago Maschsee lungo il Roter Faden.',
        placeIds: [
          'hannover-herrenhausen',
          'hannover-municipio-centro',
          'hannover-marktkirche-maschsee',
        ],
      },
      {
        id: 'hannover-celle-braunschweig-alfeld',
        title: 'Celle, Braunschweig e Fabbrica Fagus UNESCO',
        subtitle: 'Graticcio, medioevo guelfo e Bauhaus',
        description:
          'Il castello e le oltre 400 case colorate di Celle, la Burgplatz medievale con il Leone bronzeo a Braunschweig e la rivoluzionaria facciata in vetro della Fabbrica Fagus ad Alfeld.',
        placeIds: [
          'celle-graticcio',
          'braunschweig-leone-duomo',
          'alfeld-fabbrica-fagus',
        ],
      },
    ],
    nearbyIds: ['goslar-harz', 'gottinga-wadden', 'brema'],
    practicalCity: {
      gettingThere:
        'Hannover Hauptbahnhof è uno dei massimi nodi ICE tra nord-sud ed est-ovest (1h40 da Berlino, 1h15 da Amburgo); Celle è a 25 min, Alfeld a 30 min e Braunschweig a 35 min di treno.',
      localTransport:
        'Tram ÜSTRA dalle stazioni ai Giardini di Herrenhausen (linee 4 e 5) e al Maschsee; ad Alfeld la Fabbrica Fagus dista appena 5 minuti a piedi dalla stazione.',
      neighborhoods:
        'Altstadt con le vecchie case attorno alla Marktkirche, il vivace quartiere di Linden e le piazze storiche di Celle e Braunschweig (Magniviertel).',
      gastronomy:
        'Asparagi bianchi della Bassa Sassonia in primavera, Calenberger Pfannenschlag, birra scura Braunschweiger Mumme e la tradizione conviviale della Lüttje Lage.',
      cityCardOrTips:
        'Ritirare all’ufficio turistico di Hannover l’opuscolo del «Roter Faden» oppure seguire direttamente la striscia rossa sul marciapiede fino al Municipio Nuovo.',
    },
  },
  {
    id: 'goslar-harz',
    nameIt: 'Goslar, Hildesheim, Harz e Lüneburg',
    namePl: 'Goslar / Hildesheim / Halberstadt / Harz / Lüneburg',
    voivodeshipId: 'bassa-sassonia',
    lat: 51.9060,
    lon: 10.4292,
    overview:
      'Massima concentrazione medievale attorno ai monti dell’Harz e alla Landa: le chiese romaniche ottoniane di Hildesheim UNESCO, la città imperiale di Goslar (con il Marktplatz, la Kaiserpfalz e le miniere del Rammelsberg), il Tesoro del Duomo di Halberstadt, le vette del Brocken e l’intatto porto del sale di Lüneburg.',
    geography:
      'Dai rilievi granitici e foreste nebbiose dei monti Harz (fino a 1.141 m sul Brocken) al margine settentrionale delle colline di Hildesheim fino alle piane saline di Lüneburg.',
    historyIntro: [
      'Tra X e XII secolo le ricche miniere d’argento del monte Rammelsberg finanziarono direttamente la potenza degli imperatori sassoni e salici, che resero Goslar con la sua immensa Kaiserpfalz la capitale itinerante del Sacro Romano Impero; nella vicina Hildesheim il vescovo Bernoardo promosse la più straordinaria fioritura scultorea e architettonica ottoniana dell’anno Mille.',
      'A oriente e nord di questa cintura imperiale, la collegiata e il Tesoro di Halberstadt custodiscono arazzi romanici tra i più antichi d’Europa, mentre Lüneburg — costruita letteralmente sopra enormi giacimenti di sale — conserva un centro intatto dai tetti a gradoni in mattoni rossi di forte ricchezza mercantile.',
    ],
    distinctiveTraits: [
      'Due siti UNESCO di rango mondiale: Goslar-Altstadt con le miniere del Rammelsberg e le chiese ottoniane di San Michele e Duomo di Hildesheim.',
      'Palazzo Imperiale (Kaiserpfalz) di Goslar, fontana Marktbrunnen e case ricoperte d’ardesia nell’Altstadt.',
      'Duomo gotico e celeberrimo Tesoro ottoniano di Halberstadt insieme ai caratteristici frontoni laterizi e all’antico porto del sale di Lüneburg.',
      'Parco Nazionale dell’Harz con la storica ferrovia a vapore fino alla vetta leggendaria del Brocken (1.141 m).',
    ],
    recommendedDuration: '2,5–3 giorni',
    zones: [
      {
        id: 'harz-goslar-hildesheim',
        title: 'Goslar UNESCO, Kaiserpfalz e Hildesheim Ottoniana',
        subtitle: 'Miniere d’argento e bronzi dell’anno Mille',
        description:
          'Dalla chiesa imperiale e dai giacimenti millenari del Rammelsberg ai vicoli d’ardesia, al Marktplatz e alla Kaiserpfalz di Goslar, fino alle porte bronzee di San Michele e del Duomo a Hildesheim.',
        placeIds: [
          'goslar-rammelsberg',
          'goslar-kaiserpfalz-altstadt',
          'hildesheim-san-michele-duomo',
        ],
      },
      {
        id: 'harz-natura-halberstadt-luneburg',
        title: 'Parco dell’Harz (Brocken), Halberstadt e Lüneburg',
        subtitle: 'Vette granitiche, tesori e città del sale',
        description:
          'Salite tra i boschi del Parco Nazionale dell’Harz verso il Monte Brocken insieme al Duomo gotico e al Tesoro di Halberstadt e al meraviglioso centro di mattoni di Lüneburg (con sosta a Wolfsburg).',
        placeIds: [
          'harz-parco-brocken',
          'halberstadt-duomo-luneburg',
          'luneburg-wolfsburg',
        ],
      },
    ],
    nearbyIds: ['hannover', 'quedlinburg', 'gottinga-wadden'],
    practicalCity: {
      gettingThere:
        'Goslar e Hildesheim si raggiungono in 40–60 minuti di regionale da Hannover o Braunschweig; Lüneburg è a 30 min da Amburgo; Halberstadt è a 20 min da Quedlinburg.',
      localTransport:
        'Centri storici pedonali a Goslar, Hildesheim, Halberstadt e Lüneburg; autobus verso le miniere del Rammelsberg e treni a vapore Harzer Schmalspurbahnen verso il Brocken.',
      neighborhoods:
        'Quartiere dei minatori Frankenberger Viertel a Goslar, piazze attorno al Domhof di Hildesheim e lo Stintmarkt sull’acqua a Lüneburg.',
      gastronomy:
        'Birra storica Gose originaria di Goslar, selvaggina dell’Harz, patate della brughiera (Lüneburger Heidekartoffeln) e liquore alle erbe Schierker Feuerstein.',
      cityCardOrTips:
        'Alle miniere del Rammelsberg scegliere almeno una delle visite guidate sotterranee con il trenino dei minatori (temperatura costante 9 °C).',
    },
  },
  {
    id: 'gottinga-wadden',
    nameIt: 'Gottinga, Hann. Münden e Costa Frisona',
    namePl: 'Göttingen / Hann. Münden / Ostfriesland',
    voivodeshipId: 'bassa-sassonia',
    lat: 51.5413,
    lon: 9.9158,
    overview:
      'La dotta città universitaria di Gottinga — con il Municipio, la Gänseliesel, la Paulinerkirche e lo storico Orto Botanico — affiancata dalla fiabesca città a graticcio di Hann. Münden alla confluenza dei tre fiumi e dalla costa frisona nord-occidentale tra i canali di Emden, i mulini storici e il Mare dei Wadden della Bassa Sassonia.',
    geography:
      'Due polarità della Bassa Sassonia: le valli verdi del Leine, Werra e Fulda nel sud boscato e i bassifondi di marea con le isole Frisone Orientali sull’estuario dell’Ems e il Mare del Nord.',
    historyIntro: [
      'Fondata nel 1734 da re Giorgio II, l’Università Georg-August di Gottinga divenne fulcro dell’Illuminismo e delle scienze moderne (oltre quaranta Premi Nobel e la celebre cattedra dei fratelli Grimm); a pochi chilometri di treno, Hann. Münden custodisce oltre settecento case a graticcio rinascimentali nel punto esatto in cui Werra e Fulda si uniscono a formare il Weser.',
      'All’estremo nord-ovest lungo il Mare del Nord, la Frisia Orientale con l’antico porto di Emden, i mulini a vento da polder e la collana delle Isole Frisone senza automobili conserva un paesaggio anfibio di maree e dighe riconosciuto Patrimonio UNESCO.',
    ],
    distinctiveTraits: [
      'Fontana della Gänseliesel davanti all’Altes Rathaus, «la fanciulla più baciata al mondo» dai neolaureati di Gottinga.',
      'Paulinerkirche (antica biblioteca storica dei Grimm), Antico Orto Botanico del 1736 e mura alberate di Gottinga.',
      'Hann. Münden: «Città dei Tre Fiumi» (Weserstein) con un centro intatto di oltre 700 case a graticcio rinascimentali.',
      'Emden, mulini della Frisia Orientale e Isole Frisone Orientali senza automobili nella Riserva UNESCO del Mare dei Wadden.',
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'gottinga-sud-graticcio',
        title: 'Gottinga Universitaria e Hann. Münden dei Tre Fiumi',
        subtitle: 'Illuminismo, botanica e 700 case a graticcio',
        description:
          'Dal salotto attorno alla Gänseliesel, alle taverne studentesche, alla Paulinerkirche e all’Orto Botanico di Gottinga fino alla spettacolare cittadina a graticcio di Hann. Münden.',
        placeIds: [
          'gottinga-centro-universitario',
          'gottinga-botanico-bismarck',
          'gottinga-hann-munden',
        ],
      },
      {
        id: 'bassa-sassonia-frisia-wadden',
        title: 'Frisia Orientale: Emden, Mulini e Mare dei Wadden UNESCO',
        subtitle: 'Isole senza auto, tè e maree',
        description:
          'I porti canali e la Kunsthalle di Emden, i mulini a vento tra i polder della Frisia Orientale e le escursioni tra dune e fango di marea alle Isole Frisone.',
        placeIds: ['bassa-sassonia-emden-frisone', 'bassa-sassonia-wadden-parco'],
      },
    ],
    nearbyIds: ['hannover', 'goslar-harz', 'kassel-assia'],
    practicalCity: {
      gettingThere:
        'Göttingen è fermata ICE veloce sulla linea Francoforte–Hannover; Hann. Münden dista 20 min di treno regionale; Emden e i porti traghetti per le Isole Frisone (Norddeich Mole) si raggiungono sulla linea da Brema/Münster.',
      localTransport:
        'Centri storici di Gottinga e Hann. Münden comodamente pedonali; sulle isole Frisone (Langeoog, Juist, Spiekeroog) circolano solo biciclette e carrozze a cavalli.',
      neighborhoods:
        'Quartiere attorno a Markt e Paulinerkirche a Gottinga; le sponde dell’Altstadt a Hann. Münden; i canali di Ratsdelft a Emden e i villaggi insulari frisoni.',
      gastronomy:
        'Tè nero della Frisia Orientale con panna e zucchero cristallizzato Kluntje (Ostfriesentee), pane di segale, gamberetti freschi e specialità delle taverne storiche di Gottinga.',
      cityCardOrTips:
        'A Hann. Münden cercare la pietra d’iscrizione del Weserstein dove si fondono i fiumi Werra e Fulda e verificare le tabelle maree prima delle tratte alle isole.',
    },
  },
  {
    id: 'dessau-wittenberg',
    nameIt: 'Dessau, Wittenberg, Halle e Magdeburgo',
    namePl: 'Dessau / Wittenberg / Halle / Magdeburg',
    voivodeshipId: 'sassonia-anhalt',
    lat: 51.8386,
    lon: 12.2456,
    overview:
      'Quattro grandi svolte della civiltà europea nell’arco di pochi chilometri sull’Elba e sulla Saale: le 95 tesi di Martin Lutero a Wittenberg, i giardini illuministi UNESCO di Wörlitz, l’intero campus razionalista del Bauhaus a Dessau (con le Meisterhäuser e Törten), Halle città natale di Händel e Magdeburgo con il Duomo e la Cittadella di Hundertwasser.',
    geography:
      'Lungo le ampie valli alluvionali dell’Elba centrale e della bassa Saale fra riserve golenali (Biosfera della Mittlere Elbe) e parchi illuministi.',
    historyIntro: [
      'A Lutherstadt Wittenberg il 31 ottobre 1517 Martin Lutero innescò la Riforma Protestante, lasciando un centro rinascimentale preservato con la Chiesa del Castello, la Stadtkirche decorata da Lucas Cranach e la Lutherhaus UNESCO.',
      'Nel tardo Settecento il principe riformatore Leopoldo III creò tra Dessau e Wörlitz il primo grande giardino all’inglese d’Europa continentale («Gartenreich»), antesignano di quell’educazione illuminista e modernista che portò Walter Gropius nel 1925 a costruire qui il Bauhaus, le Case dei Maestri (Meisterhäuser) e il quartiere sperimentale di Törten; poco a sud, Halle conserva la memoria barocca di Georg Friedrich Händel e i grandiosi complessi scolastici delle Franckesche Stiftungen.',
    ],
    distinctiveTraits: [
      'Tre distinti siti Patrimonio UNESCO concentrati tra Dessau, Wörlitz e Wittenberg a meno di mezz’ora l’uno dall’altro.',
      'Complesso integrale del Bauhaus di Walter Gropius a Dessau con le Meisterhäuser abitate da Kandinskij, Klee e Feininger e il quartiere Törten.',
      'Halle sulla Saale: Casa Natale di Händel, fortezza della Moritzburg e cittadella storica pedagogica delle Franckesche Stiftungen.',
      'Magdeburgo con il primo Duomo gotico di Germania e la colorata Cittadella Verde di Friedensreich Hundertwasser.',
    ],
    recommendedDuration: '2–2,5 giorni',
    zones: [
      {
        id: 'dessau-bauhaus-worlitz',
        title: 'Dessau Bauhaus UNESCO, Meisterhäuser e Giardini di Wörlitz',
        subtitle: 'Avanguardia modernista e Illuminismo sul fiume',
        description:
          'L’edificio vetrato di Walter Gropius, il nuovo Bauhaus Museum, le Case dei Maestri nel boschetto di pini e le case popolari sperimentali Törten insieme ai canali e alle gondole di Wörlitz.',
        placeIds: [
          'dessau-bauhaus',
          'dessau-meisterhauser-torten',
          'dessau-giardini-worlitz',
        ],
      },
      {
        id: 'wittenberg-halle-magdeburgo',
        title: 'Wittenberg di Lutero, Halle di Händel e Magdeburgo',
        subtitle: 'Riforma protestante, musica barocca e gotico sull’Elba',
        description:
          'I luoghi UNESCO di Lutero e Cranach a Wittenberg, i capolavori di Halle (Händel-Haus, Moritzburg, Franckesche Stiftungen) e il percorso tra Duomo e Cittadella Verde a Magdeburgo.',
        placeIds: [
          'wittenberg-luoghi-lutero',
          'halle-handelhous-moritzburg',
          'magdeburgo-duomo-hundertwasser',
        ],
      },
    ],
    nearbyIds: ['quedlinburg', 'naumburg', 'lipsia', 'berlino'],
    practicalCity: {
      gettingThere:
        'Dessau, Wittenberg e Halle si trovano a 35–75 minuti di treno da Berlino e Lipsia (S-Bahn o RE); Magdeburgo è nodo IC sull’Elba.',
      localTransport:
        'A Dessau i bus collegano la stazione al Bauhaus (10 min a piedi), alle Meisterhäuser e a Törten; per Wörlitz opera la storica ferrovia Dessau-Wörlitzer Eisenbahn (o bici lungo l’Elba).',
      neighborhoods:
        'Il triangolo modernista tra Bauhaus, Meisterhäuser e Törten a Dessau; l’asse rinascimentale della Collegienstraße a Wittenberg; il centro antico di Halle attorno al Marktplatz.',
      gastronomy:
        'Cioccolatini storici Halloren-Kugeln di Halle (i più antichi di Germania), zuppe dell’Elba e vini bianchi della vicina Saale-Unstrut.',
      cityCardOrTips:
        'La WelterbeCard Sassonia-Anhalt è molto conveniente per visitare in modo coordinato Bauhaus, Meisterhäuser, Wörlitz e i musei di Lutero.',
    },
  },
  {
    id: 'quedlinburg',
    nameIt: 'Quedlinburg e Wernigerode',
    namePl: 'Quedlinburg / Wernigerode',
    voivodeshipId: 'sassonia-anhalt',
    lat: 51.7895,
    lon: 11.1422,
    overview:
      'Capitale ottoniana del X secolo e uno dei complessi medievali meglio conservati d’Europa: oltre duemila edifici a graticcio di otto secoli attorno al Marktplatz, dominati dallo sperone roccioso dello Schlossberg con la Collegiata di San Servazio, dal colle monastico del Münzenberg e, a venti chilometri lungo i monti Harz, dal borgo fiabesco di Wernigerode.',
    geography:
      'Adagiata lungo le due rive del fiume Bode ai piedi orientali del massiccio granitico dell’Harz, collegata verso ovest alle foreste e alle locomotive a vapore di Wernigerode.',
    historyIntro: [
      'Menționata per la prima volta nel 922, Quedlinburg fu la residenza prediletta di re Enrico I l’Uccellatore — primo sovrano della dinastia sassone — e della regina Matilde, che nel 936 vi fondò sull’altura dello Schlossberg il celebre capitolo femminile imperiale delle nobili badesse-principesse, rimasto autonomo per quasi novecento anni sotto la protezione diretta dell’imperatore.',
      'Grazie al proprio rango sacro e ai diritti di mercato concessi nel 994, la città bassa sviluppò fin dal Medioevo un’intensa prosperità mercantile visibile nella sequenza ininterrotta di duemila case a graticcio (dal rarissimo Ständerbau del XIV secolo ai palazzi rinascimentali e barocchi attorno al Marktplatz).',
      'Sopravvissuta quasi indenne alle guerre moderne — tanto da diventare dal 1994 Patrimonio Mondiale UNESCO insieme a Schlossberg e Münzenberg — Quedlinburg si abbina naturalmente alla vicina Wernigerode, celebre per il Municipio dalle torrette aguzze, il castello romantico sull’Harz e i treni a vapore diretti al Monte Brocken.',
    ],
    distinctiveTraits: [
      'Oltre 2.000 case a graticcio storiche disposte su otto secoli costruttivi, inclusa la celebre Ständerbau trecentesca.',
      'Collegiata romanica di San Servazio sullo Schlossberg con la cripta di Enrico I e uno dei tesori ottoniani più preziosi d’Europa.',
      'Collina del Münzenberg con le abitazioni degli antichi artigiani ricavate direttamente dentro le rovine di un’abbazia benedettina.',
      'Casa natale del poeta Friedrich Gottlieb Klopstock e straordinaria collezione espressionista della Lyonel-Feininger-Galerie.',
      'Collegamento diretto con Wernigerode e con le locomotive a vapore storiche a scartamento ridotto dell’Harzer Schmalspurbahn.',
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'quedlinburg-schlossberg-centro',
        title: 'Schlossberg, Collegiata e Centro a Graticcio UNESCO',
        subtitle: 'Il cuore ottoniano e mercantile',
        description:
          'Dalla rocca imperiale della Collegiata di San Servazio e dal suo tesoro sacro alle piazze medievali, al Municipio rinascimentale e alle case lignee della Ständerbau e del Finkenherd.',
        placeIds: [
          'quedlinburg-citta-vecchia',
          'quedlinburg-collegiata-castello',
          'quedlinburg-standerbau-finkenherd',
          'quedlinburg-chiese-benedetto-biagio',
        ],
      },
      {
        id: 'quedlinburg-munzenberg-wernigerode',
        title: 'Münzenberg, Cultura e Wernigerode sull’Harz',
        subtitle: 'Colline storiche, arte e ferrovia a vapore',
        description:
          'L’abbazia abitata del Münzenberg, le memorie letterarie e pittoriche di Klopstock e Lyonel Feininger nel parco del Brühl e l’escursione nella colorata Wernigerode.',
        placeIds: [
          'quedlinburg-munzenberg-san-nicola',
          'quedlinburg-klopstock-feininger-bruhl',
          'sassonia-anhalt-wernigerode',
          'wernigerode-castello-treno-harz',
        ],
      },
    ],
    nearbyIds: ['naumburg', 'goslar-harz', 'dessau-wittenberg'],
    practicalCity: {
      gettingThere:
        'Treni regionali diretti da Magdeburgo (1h) o Halle via Halberstadt fino a Quedlinburg Bahnhof (10 minuti a piedi dal Marktplatz); Wernigerode si trova a 25 minuti di treno verso ovest.',
      localTransport:
        'Tutto il centro storico di Quedlinburg, lo Schlossberg e il Münzenberg si visitano a piedi tra vicoli acciottolati; dalla stazione partono i treni storici a vapore Selketalbahn e i bus per Wernigerode e Thale.',
      neighborhoods:
        'Altstadt attorno a Marktplatz, Breite Straße e Steinbrücke; la rocca dello Schlossberg con il quartiere Finkenherd; il borgo elevato del Münzenberg e l’elegante parco alberato del Brühl.',
      gastronomy:
        'Oltre cento varianti di Käsekuchen (torta al formaggio fresco) al celebre Café am Finkenherd, piatti di selvaggina dell’Harz, trote del Bode e liquore alle erbe Schierker Feuerstein.',
      cityCardOrTips:
        'Acquistare il biglietto combinato per il Castello-Museo, il Tesoro della Collegiata e la Casa di Klopstock; evitare tacchi sottili sull’acciottolato antico del centro e salire al tramonto sia sullo Schlossberg sia sul Münzenberg.',
    },
  },
  {
    id: 'naumburg',
    nameIt: 'Naumburg (Saale)',
    namePl: 'Naumburg (Saale)',
    voivodeshipId: 'sassonia-anhalt',
    lat: 51.1522,
    lon: 11.8098,
    overview:
      'Elegante città vescovile e vinicola nella valle della Saale, celebre nel mondo per il Duomo Patrimonio UNESCO dei Santi Pietro e Paolo e la statua gotica di Uta, ma ricca anche di tesori cittadini: il grandioso Marktplatz con la chiesa di San Venceslao e l’organo amato da Bach, la casa di Friedrich Nietzsche, le porte medievali e i vigneti terrazzati di Freyburg.',
    geography:
      'Sorge su un terrazzo naturale sopra la confluenza dei fiumi Saale e Unstrut, circondata dai pendii viticoli più settentrionali d’Europa di qualità e da fitte vallate boscose.',
    historyIntro: [
      'Trasferita qui nel 1028 la sede episcopale da Zeitz per volere dei margravi di Meißen, Naumburg crebbe attorno a due nuclei urbani distinti e complementari: la città clericale chiusa del Domviertel (quartiere del Duomo) e la fiorente città mercantile della Bürgerstadt raccolta attorno al Marktplatz e alla chiesa civica di San Venceslao.',
      'Attorno al 1250 l’officina del misterioso «Maestro di Naumburg» rivoluzionò la storia dell’arte europea scolpendo nel coro occidentale del Duomo le dodici figure dei fondatori laici e i rilievi drammatici del tramezzo, trasformando la pietra calcarea in ritratti di stupefacente verità psicologica.',
      'Nel XVIII secolo Naumburg divenne importante città fieristica e musicale legata a Johann Sebastian Bach, mentre nell’Ottocento vi trascorse l’infanzia e gli anni di malattia Friedrich Nietzsche; oggi il territorio circostante, da Schulpforta fino al Castello di Neuenburg sopra Freyburg, costituisce il cuore viticolo della regione Saale-Unstrut.',
    ],
    distinctiveTraits: [
      'Duomo UNESCO dei Santi Pietro e Paolo con doppio coro, il tramezzo gotico (Lettner) e le celebri dodici statue del Maestro di Naumburg tra cui Uta di Ballenstedt.',
      'Chiesa di San Venceslao sul Marktplatz con il celebre organo monumentale di Zacharias Hildebrandt (1746) collaudato da Johann Sebastian Bach e torre panoramica.',
      'Casa-Museo e Centro di Documentazione dedicati a Friedrich Nietzsche, vissuto a Naumburg negli anni giovanili e nel periodo tardo.',
      'Mura medievali intatte attorno alla porta fortificata Marientor e pittoresco tram d’epoca «Wilde Zicke» ancora in esercizio.',
      'Vigneti terrazzati Saale-Unstrut attorno a Freyburg, al millenario Castello di Neuenburg e all’antica abbazia cistercense di Schulpforta.',
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'naumburg-domviertel-duomo',
        title: 'Domviertel, Duomo UNESCO e Mura Antiche',
        subtitle: 'La città dei vescovi e del Maestro di Naumburg',
        description:
          'Il complesso cattedrale Patrimonio Mondiale, il chiostro e le cripte romaniche insieme alle antiche curie dei canonici, alla chiesa di San Maurizio e alla porta difensiva Marientor.',
        placeIds: [
          'naumburg-duomo',
          'naumburg-domviertel-chiesa-maurizio',
          'naumburg-marientor-tram-storico',
        ],
      },
      {
        id: 'naumburg-centro-nietzsche-vigneti',
        title: 'Marktplatz, Nietzsche e Vigneti Saale-Unstrut',
        subtitle: 'La città borghese, la musica e i dintorni vinicoli',
        description:
          'La piazza rinascimentale del Municipio e la Chiesa di San Venceslao con l’organo di Bach, il museo civico nella «Hohe Lilie», la casa di Friedrich Nietzsche e la valle dei vini verso Freyburg.',
        placeIds: [
          'naumburg-marktplatz-san-venceslao',
          'naumburg-casa-nietzsche',
          'naumburg-museo-hohe-lilie',
          'naumburg-freyburg-neuenburg-vigneti',
        ],
      },
    ],
    nearbyIds: ['quedlinburg', 'weimar', 'lipsia', 'dessau-wittenberg'],
    practicalCity: {
      gettingThere:
        'Naumburg (Saale) Hbf è servita da frequenti treni regionali e IC lungo la valle della Saale: appena 35 minuti da Weimar, 40 minuti da Erfurt o Lipsia e 2 ore da Berlino.',
      localTransport:
        'Dalla stazione il centro dista 15–18 minuti a piedi oppure 6 minuti con lo storico tram «Wilde Zicke» (linea 4, una delle tranvie più corte e caratteristiche di Germania). Tra Domviertel e Marktplatz si cammina comodamente in 5 minuti.',
      neighborhoods:
        'Il raccolto quartiere vescovile del Domviertel intorno a Domplatz e Steinweg; il centro mercantile tra Markt, Holzmarkt e Salztorstraße; i viali lungo la cinta muraria presso il Marientor.',
      gastronomy:
        'Vini bianchi secchi e minerali (Müller-Thurgau, Silvaner, Weißburgunder, Riesling) e spumanti tradizionali Rotkäppchen nella vicina Freyburg, abbinati a piatti di pesce d’acqua dolce, selvaggina della valle e dolci alle prugne della Saale.',
      cityCardOrTips:
        'Verificare gli orari dei brevi concerti d’organo di mezzogiorno nella chiesa di San Venceslao per ascoltare il grande strumento di Hildebrandt suonato da Bach; la WelterbeCard include l’ingresso al Duomo e ai musei civici.',
    },
  },
  {
    id: 'weimar',
    nameIt: 'Weimar',
    namePl: 'Weimar',
    voivodeshipId: 'turingia',
    lat: 50.9795,
    lon: 11.3235,
    isMajorHub: true,
    overview:
      'Capitale morale della cultura tedesca: nelle strade raccolte di Weimar vissero Goethe, Schiller, Herder, Cranach, Liszt e Nietzsche; qui nacquero sia il primo Bauhaus del 1919 (con la Haus am Horn e il nuovo Bauhaus-Museum) sia la Costituzione della prima Repubblica tedesca — mentre sulle colline dell’Ettersberg resta l’ammonimento storico di Buchenwald.',
    geography:
      'Raccolta nella dolce vallata verde del fiume Ilm fra boschi di faggi, il Park an der Ilm e le pendici dell’Ettersberg.',
    historyIntro: [
      'Trasformata tra Sette e Ottocento dalla reggente Anna Amalia e dal duca Carlo Augusto nella «Atene sull’Ilm», accolse in poche centinaia di metri Johann Wolfgang von Goethe, Friedrich Schiller, Johann Gottfried Herder e Christoph Martin Wieland, facendo nascere il Classicismo di Weimar (Patrimonio UNESCO) cui seguì nel XIX secolo la scuola musicale di Franz Liszt.',
      'Nel 1919 — mentre l’Assemblea Nazionale al Teatro Nazionale redigeva la Costituzione repubblicana — Walter Gropius fondò proprio qui il Bauhaus, lasciando la prototipica Haus am Horn; vent’anni dopo la stessa città visse l’ombra tragica del regime nazista con la costruzione sulle colline boscose di Buchenwald.',
    ],
    distinctiveTraits: [
      'Doppio riconoscimento UNESCO per «Weimar Classica» (Case di Goethe e Schiller, Castello, Park an der Ilm, Anna Amalia, Herderkirche) e i primi luoghi del Bauhaus (1919–1925).',
      'Straordinaria Sala Rococò della Biblioteca Duchessa Anna Amalia salvata dall’incendio del 2004.',
      'Herderkirche con l’ultima pala d’altare dipinta da Lucas Cranach il Vecchio e i palazzi colorati del Marktplatz.',
      'Itinerario del Bauhaus tra il nuovo Bauhaus-Museum, la Scuola di Van de Velde e la casa sperimentale Haus am Horn del 1923.',
      'Casa di Franz Liszt, Archivio Friedrich Nietzsche e il Memoriale di Buchenwald sull’Ettersberg.',
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'weimar-classica-centro',
        title: 'Weimar Classica UNESCO: Poeti, Biblioteca, Castello e Herderkirche',
        subtitle: 'L’età d’oro tra Goethe e Anna Amalia',
        description:
          'Dalle case abitate da Goethe e Schiller, dal Castello residenziale e dai sentieri lungo il Park an der Ilm fino alla sala rococò della Biblioteca Anna Amalia, alla Herderkirche di Cranach e al Markt.',
        placeIds: [
          'weimar-case-goethe-schiller',
          'weimar-castello-parco-ilm',
          'weimar-biblioteca-anna-amalia',
          'weimar-herderkirche-cranach',
        ],
      },
      {
        id: 'weimar-bauhaus-novecento',
        title: 'Bauhaus UNESCO, Musica di Liszt, Nietzsche e Buchenwald',
        subtitle: 'Modernismo, filosofia e memoria storica',
        description:
          'Il percorso dell’avanguardia (Bauhaus-Museum e Haus am Horn UNESCO), il Teatro Nazionale con la Casa di Franz Liszt e l’Archivio Nietzsche, fino all’ascesa al Memoriale di Buchenwald.',
        placeIds: [
          'weimar-haus-am-horn-bauhaus',
          'weimar-liszt-nietzsche-teatro',
          'weimar-buchenwald-bauhaus',
        ],
      },
    ],
    nearbyIds: ['erfurt-eisenach', 'lipsia', 'naumburg'],
    practicalCity: {
      gettingThere:
        'A soli 15 minuti di treno regionale da Erfurt (nodo ICE diretto da Francoforte, Berlino e Monaco).',
      localTransport:
        'Il centro storico e tutti i luoghi della Weimar Classica e del Bauhaus si visitano a piedi in 10–15 minuti; per il Memoriale di Buchenwald bus n. 6 dalla stazione e da Goetheplatz.',
      neighborhoods:
        'Centro raccolto attorno a Frauenplan, Theaterplatz, Platz der Demokratie e Markt; i viali tranquilli lungo il Park an der Ilm.',
      gastronomy:
        'Thüringer Rostbratwurst arrostita sulle braci in piazza del mercato, zuppe della Turingia, Zwiebelkuchen (torta di cipolle celebrata da Goethe) e birre locali.',
      cityCardOrTips:
        'Per la Sala Rococò della Biblioteca Anna Amalia è obbligatorio prenotare online la fascia oraria di accesso con largo anticipo.',
    },
  },
  {
    id: 'erfurt-eisenach',
    nameIt: 'Erfurt, Eisenach e Selva di Turingia',
    namePl: 'Erfurt / Eisenach / Thüringer Wald',
    voivodeshipId: 'turingia',
    lat: 50.9787,
    lon: 10.3292,
    overview:
      'Il grande ponte abitato medievale Krämerbrücke, la collina del Duomo, la Vecchia Sinagoga UNESCO con il Tesoro di Erfurt, il Convento agostiniano di Lutero e la Cittadella di Petersberg a Erfurt — uniti ad Eisenach alla rocca UNESCO della Wartburg, alla Casa di Johann Sebastian Bach e alle foreste di Hainich e del Rennsteig.',
    geography:
      'Lungo l’antica Via Regia tra il bacino della Turingia a Erfurt, le alture boscose attorno a Eisenach, le faggete primarie di Hainich e la cresta verde del Rennsteig.',
    historyIntro: [
      'Erfurt, potente metropoli del guado tintorio nel Medioevo e sede universitaria dal 1392 dove studiò Martin Lutero (che qui entrò nel Convento degli Agostiniani nel 1505), conserva uno dei nuclei medievali più intatti della Germania, coronato dall’eccezionale patrimonio ebraico askenazita del XI–XIV secolo iscritto all’UNESCO nel 2023.',
      'Trenta chilometri a ovest, Eisenach domina il confine della Selva di Turingia con due luoghi fondativi della cultura tedesca: la leggendaria rocca medievale della Wartburg — dove Lutero tradusse il Nuovo Testamento in undici settimane nel 1521 — e la città bassa dove nel 1685 nacque Johann Sebastian Bach.',
    ],
    distinctiveTraits: [
      'Krämerbrücke a Erfurt, il più lungo ponte europeo interamente coperto da botteghe e case a graticcio abitate.',
      'Patrimonio ebraico medievale UNESCO di Erfurt (Vecchia Sinagoga del 1094, Mikveh rituale e il prezioso Tesoro d’Argento) oltre al Convento degli Agostiniani e al Petersberg.',
      'Eisenach: Castello della Wartburg UNESCO insieme alla Casa Natale di Bach (Bachhaus), alla Lutherhaus e alla chiesa di San Giorgio.',
      'Faggete primarie UNESCO del Parco Nazionale di Hainich con la passerella sulle cime (Baumkronenpfad) e il sentiero in cresta del Rennsteig.',
    ],
    recommendedDuration: '2,5–3 giorni',
    zones: [
      {
        id: 'erfurt-medievale-unesco',
        title: 'Erfurt: Krämerbrücke, Duomo, Sinagoga UNESCO e Agostiniani',
        subtitle: 'La città dalle cento chiese e il ponte abitato',
        description:
          'Dalla scenografica gradinata del Duomo al ponte coperto Krämerbrücke, fino alla millenaria Vecchia Sinagoga con il Mikveh, al Convento agostiniano di Lutero e alla fortezza a stella di Petersberg.',
        placeIds: [
          'erfurt-kramerbrucke-duomo',
          'erfurt-vecchia-sinagoga-mikveh',
          'erfurt-augustinerkloster-petersberg',
        ],
      },
      {
        id: 'eisenach-wartburg-foreste',
        title: 'Eisenach (Wartburg e Bachhaus), Hainich UNESCO e Selva di Turingia',
        subtitle: 'Lutero, Bach e grandi foreste primarie',
        description:
          'La salita alla rocca della Wartburg, il centro musicale della Bachhaus con la Lutherhaus a Eisenach e le grandi escursioni naturalistiche nel Parco di Hainich e lungo il Rennsteig.',
        placeIds: [
          'eisenach-wartburg',
          'eisenach-bachhaus-georgentor',
          'turingia-hainich-parco',
          'turingia-selva-rennsteig',
        ],
      },
    ],
    nearbyIds: ['weimar', 'kassel-assia'],
    practicalCity: {
      gettingThere:
        'Erfurt Hauptbahnhof è uno dei grandi crocevia ICE della Germania centrale (1h45 da Berlino, 2h da Francoforte, 2h15 da Monaco); Eisenach si trova a 35 minuti verso ovest.',
      localTransport:
        'A Erfurt la fitta rete tranviaria EVAG collega tutta la città e la stazione è a 10 min a piedi dal centro; a Eisenach autobus frequenti salgono dal centro ai parcheggi sotto la Wartburg.',
      neighborhoods:
        'Altstadt tra Domplatz, Fischmarkt, Krämerbrücke e Waagegasse (Sinagoga) a Erfurt; viale alberato Mariental verso la Wartburg a Eisenach.',
      gastronomy:
        'Salsiccia Thüringer Rostbratwurst sulle braci, gnocchi di patate Thüringer Klöße, dolci al cioccolato artigianali sul Krämerbrücke e birre tradizionali.',
      cityCardOrTips:
        'Al Bachhaus di Eisenach assistere alle dimostrazioni dal vivo su clavicembali, organi e strumenti barocchi incluse nel biglietto d’ingresso.',
    },
  },
  {
    id: 'saarbrucken',
    nameIt: 'Saarbrücken, Völklingen e Valle della Saar',
    namePl: 'Saarbrücken / Völklingen / Saarburg',
    voivodeshipId: 'saarland',
    lat: 49.2401,
    lon: 6.9969,
    overview:
      'Al confine franco-tedesco lungo il fiume Saar: l’elegante architettura barocca della Ludwigskirche, il St. Johanner Markt, la Basilica di San Giovanni e il Museo della Saarland a Saarbrücken, i colossali altiforni Patrimonio UNESCO della Ferriera di Völklingen, la curva fluviale a ferro di cavallo della Saarschleife, la Villa Romana di Borg e la cascata di Saarburg.',
    geography:
      'Valle del fiume Saar fra rilievi boscati di faggi, antichi siti industriali riconvertiti e vigneti ripidi al confine con Lorena e Lussemburgo.',
    historyIntro: [
      'Terra cerniera fra cultura tedesca e francese, passata nel Settecento attraverso il raffinato barocco dell’architetto principe Friedrich Joachim Stengel alla corte di Nassau-Saarbrücken e divenuta nell’Ottocento potenza siderurgica con gli impianti monumentali di Völklingen.',
      'Reintegrata nella Repubblica Federale nel 1957 dopo i referendum popolari del dopoguerra, la Saarland custodisce anche preziose radici romane (la grande Villa ricostruita di Perl-Borg) e il sito industriale UNESCO più spettacolare d’Europa accanto all’ansa naturale di Mettlach e al pittoresco mulino a cascata di Saarburg.',
    ],
    distinctiveTraits: [
      'Ferriera di Völklingen Patrimonio UNESCO: unica acciaieria integrata al mondo dell’età d’oro siderurgica conservata per intero e oggi sede di grandi mostre.',
      'Saarbrücken barocca di Stengel attorno alla Ludwigskirche e al Castello, affiancata al vivace St. Johanner Markt e al Museo della Saarland.',
      'Belvedere sopraelevato a spirale Baumwipfelpfad sopra l’ansa boscosa a ferro di cavallo della Saarschleife a Mettlach.',
      'Villa Romana di Perl-Borg ricostruita fedelmente a scala reale e scenografica cascata cittadina nel cuore di Saarburg.',
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'saarland-saarbrucken-volklingen',
        title: 'Saarbrücken Barocca e Ferriera di Völklingen UNESCO',
        subtitle: 'Corti del Settecento e cattedrali dell’acciaio',
        description:
          'Dalla piazza barocca della Ludwigskirche e del Castello al vivace St. Johanner Markt, alla Basilica e al Museo della Saarland, fino ai colossali altiforni della Ferriera di Völklingen.',
        placeIds: [
          'saarbrucken-ludwigskirche-castello',
          'saarbrucken-st-johann-basilica',
          'volklingen-ferriera',
        ],
      },
      {
        id: 'saarland-valle-saarburg',
        title: 'Saarschleife, Villa Romana di Borg e Cascata di Saarburg',
        subtitle: 'Ansa fluviale, antichità e borghi sulla Saar',
        description:
          'Il celebre ferro di cavallo boscoso della Saarschleife a Mettlach con l’abbazia della ceramica Villeroy & Boch, la Villa Romana di Perl-Borg e l’incantevole cittadina con cascata di Saarburg.',
        placeIds: ['mettlach-saarschleife', 'saarburg-villa-borg'],
      },
    ],
    nearbyIds: ['treviri', 'magonza-spira'],
    practicalCity: {
      gettingThere:
        'Saarbrücken Hauptbahnhof è collegata con treni ICE/TGV diretti a Francoforte (2h) e Parigi (1h50); Völklingen dista 10 minuti, Mettlach 40 minuti e Saarburg 55 minuti lungo la ferrovia della Saar.',
      localTransport:
        'Tram-treno Saarbahn e bus urbani a Saarbrücken; dalla stazione di Völklingen il portale storico delle acciaierie UNESCO dista appena 5 minuti a piedi.',
      neighborhoods:
        'Il quartiere barocco attorno alla Ludwigskirche (Alt-Saarbrücken) e le piazze pedonali attorno a St. Johanner Markt sulla riva nord.',
      gastronomy:
        'Dibbelabbes (sformato di patate grattugiate croccante in ghisa), Schwenker alla brace di faggio, pasticceria di tradizione franco-tedesca e bianchi della Saar.',
      cityCardOrTips:
        'Dedicare almeno mezza giornata alla Ferriera di Völklingen (caschetto protettivo fornito all’ingresso) salendo fino alle piattaforme panoramiche sugli altiforni.',
    },
  },
];
