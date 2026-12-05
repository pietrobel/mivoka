import { Itinerary } from '../types/guide';

export const ITINERARIES: Itinerary[] = [
  {
    id: 'it-citta-storiche',
    title: 'Le Grandi Città Storiche della Polonia',
    theme: 'Città storiche e cultura urbana',
    durationDays: 10,
    summary:
      'L’itinerario classico per un primo viaggio completo in Polonia, collegato agevolmente lungo la dorsale ferroviaria ad alta velocità e Intercity tra Cracovia, Breslavia, Varsavia e Danzica (con sosta consigliata a Poznań o Toruń).',
    bestSeason: 'Maggio – Giugno e Settembre – Inizio Ottobre (clima mite e buona luce).',
    transportNotes:
      'Tutte le tappe sono collegate dai treni PKP Intercity (inclusi i convogli rapidi EIP Pendolino su Varsavia–Cracovia e Varsavia–Danzica e collegamenti diretti IC/TLK su Breslavia e Poznań).',
    alternatives:
      'Con soli 6–7 giorni a disposizione, concentrarsi sull’asse Cracovia – Varsavia – Danzica oppure sull’accoppiata meridionale Cracovia – Breslavia.',
    stops: [
      {
        order: 1,
        cityId: 'cracovia',
        placeIds: ['krk-rynek-glowny', 'krk-wawel', 'krk-cattedrale-wawel', 'krk-czartoryski', 'krk-kazimierz-sinagoga'],
        title: 'Cracovia — Capitale reale e Kazimierz',
        visitTime: '3 giorni',
        description:
          'Rynek Główny, Basilica di Santa Maria, Collina del Wawel, quartiere ebraico di Kazimierz e Fabbrica di Schindler (con eventuale mezza giornata a Wieliczka).',
        geographicNote: 'Piccola Polonia — punto di partenza meridionale.'
      },
      {
        order: 2,
        cityId: 'breslavia',
        placeIds: ['wro-rynek', 'wro-ratusz', 'wro-ostrow-tumski', 'wro-hala-stulecia'],
        title: 'Breslavia — La città delle dodici isole',
        visitTime: '2 giorni',
        description:
          'Municipio gotico sul Rynek, Ostrów Tumski con i lampioni a gas, Aula Leopoldina universitaria e Sala del Centenario.',
        geographicNote: 'Bassa Slesia — collegamento ferroviario diretto da Cracovia verso ovest.'
      },
      {
        order: 3,
        cityId: 'poznan',
        placeIds: ['poznan-stary-rynek', 'poznan-ostrow-tumski', 'poznan-fara', 'poznan-castello-reale-przemysl'],
        title: 'Poznań — Le origini dei Piast e il Rinascimento',
        visitTime: '1 giorno',
        description:
          'Ostrów Tumski con le tombe dei primi sovrani, Stary Rynek con il Municipio rinascimentale, Fara barocca e Castello Reale sulla collina di Przemysł.',
        geographicNote: 'Grande Polonia — sosta intermedia lungo la direttrice verso nord.'
      },
      {
        order: 4,
        cityId: 'varsavia',
        placeIds: ['waw-stare-miasto', 'waw-castello-reale', 'waw-chiesa-sant-anna', 'waw-tomba-milite-giardino-sassone', 'waw-lazienki', 'waw-polin'],
        title: 'Varsavia — La capitale ricostruita',
        visitTime: '2 giorni',
        description:
          'Città Vecchia UNESCO, Castello Reale, Chiesa di Sant’Anna, Tomba del Milite Ignoto, Parco Łazienki Królewskie e Museo POLIN.',
        geographicNote: 'Masovia — cuore centrale del Paese.'
      },
      {
        order: 5,
        cityId: 'danzica',
        placeIds: ['gdn-dlugi-targ', 'gdn-zuraw', 'gdn-chiesa-san-nicola-domenicani', 'gdn-santa-brigida', 'gdn-solidarnosc'],
        title: 'Danzica — La porta sul Mar Baltico',
        visitTime: '2 giorni',
        description:
          'Via Reale, lungofiume Motława con la Gru medievale, Basilica di San Nicola, Santa Brigida e Centro Europeo Solidarność.',
        geographicNote: 'Pomerania — capolinea marittimo settentrionale.'
      }
    ]
  },
  {
    id: 'it-medievale',
    title: 'Polonia Medievale, Castelli e Fortezze',
    theme: 'Medioevo e architettura militare',
    durationDays: 8,
    summary:
      'Dalle prime cattedrali piaste di Gniezno alle roccaforti gotiche dei Cavalieri Teutonici in Prussia e Pomerania fino ai grandi castelli reali della Polonia meridionale e della Slesia.',
    bestSeason: 'Maggio – Settembre.',
    transportNotes:
      'Asse nord-sud copribile in treno tra Danzica, Malbork, Toruń, Gniezno e Cracovia; l’automobile agevola le deviazioni verso Olsztyn, Książ e Moszna.',
    alternatives:
      'La sola tratta settentrionale Malbork – Frombork – Olsztyn – Toruń è percorribile comodamente in 4 giorni.',
    stops: [
      {
        order: 1,
        cityId: 'malbork',
        placeIds: ['malbork-castello'],
        title: 'Castello dell’Ordine Teutonico di Malbork',
        visitTime: '1 giorno',
        description: 'La maggiore fortezza in mattoni del Medioevo europeo lungo il fiume Nogat.',
        geographicNote: 'Pomerania — delta della Vistola.'
      },
      {
        order: 2,
        cityId: 'olsztyn',
        placeIds: ['olsztyn-castello'],
        title: 'Castello del Capitolo di Olsztyn',
        visitTime: '1 giorno',
        description: 'Fortezza vescovile gotica in mattoni rossi e memorie difensive di Niccolò Copernico.',
        geographicNote: 'Varmia-Masuria.'
      },
      {
        order: 3,
        cityId: 'torun',
        placeIds: ['torun-citta-medievale'],
        title: 'Toruń — Città anseatica fortificata',
        visitTime: '1,5 giorni',
        description: 'Cinta muraria fluviale, rovine del castello teutonico e Municipio Vecchio trecentesco.',
        geographicNote: 'Cuiavia-Pomerania sulla Vistola.'
      },
      {
        order: 4,
        cityId: 'gniezno',
        placeIds: ['gniezno-cattedrale'],
        title: 'Gniezno — Cattedrale delle incoronazioni',
        visitTime: '0,5 giorni',
        description: 'Porte bronzee romaniche del XII secolo e origini della dinastia Piast.',
        geographicNote: 'Grande Polonia.'
      },
      {
        order: 5,
        cityId: 'cracovia',
        placeIds: ['krk-wawel', 'ojcow-parco-nazionale'],
        title: 'Wawel e Castelli del Giura (Pieskowa Skała)',
        visitTime: '2 giorni',
        description: 'La sede regia di Casimiro il Grande e le rocche lungo il Sentiero dei Nidi d’Aquila.',
        geographicNote: 'Piccola Polonia.'
      },
      {
        order: 6,
        cityId: 'walbrzych',
        placeIds: ['ksiaz-castello'],
        title: 'Castello di Książ',
        visitTime: '1 giorno',
        description: 'Il grande castello dei Sudeti arroccato sulla gola boscosa del Pełcznica.',
        geographicNote: 'Bassa Slesia.'
      }
    ]
  },
  {
    id: 'it-religiosa',
    title: 'Polonia Religiosa, Santuari e Abbazie',
    theme: 'Spiritualità e architettura sacra',
    durationDays: 7,
    summary:
      'Un percorso attraverso la pluralità e la profondità del sacro in Polonia: dai grandi santuari cattolici di Jasna Góra e Kalwaria Zebrzydowska alle chiese protestanti a graticcio della Slesia fino alle Tserkvas carpatiche e alle sinagoghe della Podlachia.',
    bestSeason: 'Tutto l’anno (maggio–ottobre per le chiese lignee rurali).',
    transportNotes:
      'Częstochowa, Cracovia, Świdnica e Tykocin/Białystok possono essere collegate su ferrovia e autobus; le chiese rurali carpatiche richiedono l’automobile.',
    alternatives:
      'Versione meridionale di 4 giorni: Częstochowa – Cracovia – Kalwaria Zebrzydowska – Chiese in legno di Małopolska.',
    stops: [
      {
        order: 1,
        cityId: 'czestochowa',
        placeIds: ['czestochowa-jasna-gora'],
        title: 'Santuario di Jasna Góra a Częstochowa',
        visitTime: '1 giorno',
        description: 'Il monastero paolino fortificato e la cappella della Madonna Nera.',
        geographicNote: 'Slesia settentrionale.'
      },
      {
        order: 2,
        cityId: 'cracovia',
        placeIds: [
          'krk-cattedrale-wawel',
          'krk-wawel',
          'krk-basilica-santa-maria',
          'krk-francescani-wyspianski',
          'krk-domenicani-trinita',
          'krk-bernardini-wawel',
        ],
        title: 'Cattedrale del Wawel, Basilica Mariacka e Chiese Mendicanti di Cracovia',
        visitTime: '1,5 giorni',
        description: 'Le grandi chiese reali e borghesi di Cracovia con l’altare di Veit Stoss e i grandi complessi dei Francescani, Domenicani e Bernardini.',
        geographicNote: 'Piccola Polonia.'
      },
      {
        order: 3,
        cityId: 'tarnow',
        placeIds: ['kalwaria-zebrzydowska', 'malopolska-chiese-legno'],
        title: 'Kalwaria Zebrzydowska e Chiese gotiche in legno',
        visitTime: '1,5 giorni',
        description: 'Il parco sacro manierista e le chiese lignee trecentesche e quattrocentesche UNESCO.',
        geographicNote: 'Piccola Polonia meridionale.'
      },
      {
        order: 4,
        cityId: 'swidnica',
        placeIds: ['swidnica-chiesa-pace'],
        title: 'Chiese della Pace di Świdnica e Jawor',
        visitTime: '1 giorno',
        description: 'I monumentali templi luterani seicenteschi in legno, argilla e paglia.',
        geographicNote: 'Bassa Slesia.'
      },
      {
        order: 5,
        cityId: 'tykocin',
        placeIds: ['tykocin-sinagoga'],
        title: 'Grande Sinagoga di Tykocin e Podlachia multiconfessionale',
        visitTime: '1 giorno',
        description: 'La grande sinagoga seicentesca e il contesto cristiano-ortodosso-tataro orientale.',
        geographicNote: 'Podlachia.'
      }
    ]
  },
  {
    id: 'it-arte-architettura',
    title: 'Arte e Architettura dal Romanico al Modernismo',
    theme: 'Storia dell’arte e urbanistica',
    durationDays: 8,
    summary:
      'Itinerario dedicato ai grandi linguaggi costruttivi e museali: dal Rinascimento toscano del Wawel e padovano di Zamość agli affreschi bizantini di Lublino, dal tessile ottocentesco di Łódź al protomodernismo della Sala del Centenario a Breslavia.',
    bestSeason: 'Tutto l’anno.',
    transportNotes:
      'Ottimi collegamenti ferroviari su tutte le città toccate; Zamość raggiungibile con autobus rapido da Lublino.',
    alternatives:
      'Focus est-sud (5 giorni): Varsavia – Lublino – Zamość – Cracovia.',
    stops: [
      {
        order: 1,
        cityId: 'varsavia',
        placeIds: ['waw-castello-reale', 'waw-wilanow'],
        title: 'Varsavia: Neoclassicismo e Barocco di Wilanów',
        visitTime: '1,5 giorni',
        description: 'Gli appartamenti illuministi del Castello Reale (Sala del Canaletto) e la villa di Sobieski.',
        geographicNote: 'Masovia.'
      },
      {
        order: 2,
        cityId: 'lublino',
        placeIds: ['lublino-castello-trinita'],
        title: 'Lublino: Rinascimento autoctono e affreschi del 1418',
        visitTime: '1 giorno',
        description: 'La fusione gotico-ortodossa nella Cappella della Santissima Trinità.',
        geographicNote: 'Voivodato di Lublino.'
      },
      {
        order: 3,
        cityId: 'zamosc',
        placeIds: ['zamosc-citta-ideale'],
        title: 'Zamość: la città ideale di Bernardo Morando',
        visitTime: '1 giorno',
        description: 'Piazza porticata cinquecentesca, case armene e bastioni.',
        geographicNote: 'Voivodato di Lublino.'
      },
      {
        order: 4,
        cityId: 'lancut',
        placeIds: ['lancut-castello'],
        title: 'Castello di Łańcut: residenza principesca sette-ottocentesca',
        visitTime: '0,5 giorni',
        description: 'Interni neoclassici e teatro di corte dei Lubomirski e Potocki.',
        geographicNote: 'Precarpazia.'
      },
      {
        order: 5,
        cityId: 'lodz',
        placeIds: ['lodz-manufaktura-piotrkowska'],
        title: 'Łódź: Archeologia industriale e avanguardia al Museo ms2',
        visitTime: '1,5 giorni',
        description: 'Fabbriche tessili ottocentesche e storica collezione d’arte moderna.',
        geographicNote: 'Voivodato di Łódź.'
      },
      {
        order: 6,
        cityId: 'breslavia',
        placeIds: ['wro-aula-leopoldina', 'wro-hala-stulecia'],
        title: 'Breslavia: Barocco gesuitico e cemento armato di Max Berg',
        visitTime: '2 giorni',
        description: 'L’Aula Leopoldina e la rivoluzionaria cupola della Sala del Centenario.',
        geographicNote: 'Bassa Slesia.'
      }
    ]
  },
  {
    id: 'it-unesco',
    title: 'Gran Tour del Patrimonio UNESCO in Polonia',
    theme: 'Patrimonio Mondiale UNESCO',
    durationDays: 12,
    summary:
      'Selezione ragionata dei siti UNESCO più rappresentativi del Paese, unendo città storiche, fortezze, miniere millenarie, chiese di legno e foreste primarie.',
    bestSeason: 'Maggio – Settembre.',
    transportNotes:
      'Itinerario esteso da affrontare preferibilmente combinando treno sulle grandi tratte e noleggio auto per i siti rurali (Białowieża, Krzemionki, Mużaków, Chiese in legno).',
    alternatives:
      'Anello UNESCO del Sud in 6 giorni: Cracovia – Wieliczka – Auschwitz – Kalwaria Zebrzydowska – Świdnica – Sala del Centenario (Breslavia).',
    stops: [
      {
        order: 1,
        cityId: 'cracovia',
        placeIds: ['krk-rynek-glowny', 'krk-wawel', 'krk-cattedrale-wawel'],
        title: 'Centro Storico di Cracovia (1978)',
        visitTime: '2 giorni',
        description: 'Tra i primi dodici siti iscritti nella Lista del Patrimonio Mondiale.',
        geographicNote: 'Piccola Polonia.'
      },
      {
        order: 2,
        cityId: 'wieliczka',
        placeIds: ['wieliczka-miniera'],
        title: 'Miniera di Sale di Wieliczka (1978)',
        visitTime: '0,5 giorni',
        description: 'Le gallerie e le cappelle scolpite nel salgemma.',
        geographicNote: 'Piccola Polonia.'
      },
      {
        order: 3,
        cityId: 'oswiecim',
        placeIds: ['auschwitz-memoriale'],
        title: 'Auschwitz-Birkenau (1979)',
        visitTime: '0,5 giorni',
        description: 'Luogo commemorativo universale della Shoah.',
        geographicNote: 'Piccola Polonia.'
      },
      {
        order: 4,
        cityId: 'krzemionki',
        placeIds: ['krzemionki-miniere'],
        title: 'Miniere preistoriche di Krzemionki (2019)',
        visitTime: '0,5 giorni',
        description: 'Pozzi neolitici di selce rigata nel Voivodato di Santacroce.',
        geographicNote: 'Santacroce.'
      },
      {
        order: 5,
        cityId: 'zamosc',
        placeIds: ['zamosc-citta-ideale'],
        title: 'Città Vecchia di Zamość (1992)',
        visitTime: '1 giorno',
        description: 'Città ideale rinascimentale.',
        geographicNote: 'Voivodato di Lublino.'
      },
      {
        order: 6,
        cityId: 'bialowieza',
        placeIds: ['bialowieza-foresta'],
        title: 'Foresta di Białowieża (1979)',
        visitTime: '2 giorni',
        description: 'Foresta vergine di pianura e bisonti europei.',
        geographicNote: 'Podlachia.'
      },
      {
        order: 7,
        cityId: 'varsavia',
        placeIds: ['waw-stare-miasto'],
        title: 'Centro Storico di Varsavia (1980)',
        visitTime: '1,5 giorni',
        description: 'Ricostruzione postbellica della Città Vecchia.',
        geographicNote: 'Masovia.'
      },
      {
        order: 8,
        cityId: 'torun',
        placeIds: ['torun-citta-medievale'],
        title: 'Città Medievale di Toruń (1997)',
        visitTime: '1 giorno',
        description: 'Architettura gotica anseatica in mattoni.',
        geographicNote: 'Cuiavia-Pomerania.'
      },
      {
        order: 9,
        cityId: 'malbork',
        placeIds: ['malbork-castello'],
        title: 'Castello Teutonico di Malbork (1997)',
        visitTime: '1 giorno',
        description: 'La grande fortezza sul Nogat.',
        geographicNote: 'Pomerania.'
      },
      {
        order: 10,
        cityId: 'swidnica',
        placeIds: ['swidnica-chiesa-pace'],
        title: 'Chiese della Pace (2001) e Sala del Centenario (2006)',
        visitTime: '2 giorni',
        description: 'Świdnica e Breslavia in Bassa Slesia.',
        geographicNote: 'Bassa Slesia.'
      }
    ]
  },
  {
    id: 'it-natura-parchi',
    title: 'Natura Selvaggia e Parchi Nazionali',
    theme: 'Turismo naturalistico',
    durationDays: 10,
    summary:
      'Viaggio attraverso la straordinaria diversità ecologica polacca: dalle paludi ornitologiche dell’est e la foresta primordiale di Białowieża alle dune mobili baltiche fino alle vette alpine dei Tatra o ai pascoli dei Bieszczady.',
    bestSeason: 'Maggio – Giugno (migrazioni e fioriture) e Settembre – Ottobre (colori autunnali).',
    transportNotes:
      'Richiede spostamenti combinati o noleggio auto per collegare agevolmente i centri visita dei parchi nazionali.',
    alternatives:
      'Circuito nord-orientale di 5 giorni: Varsavia/Kampinos – Biebrza – Białowieża.',
    stops: [
      {
        order: 1,
        cityId: 'zelazowa-wola',
        placeIds: ['kampinos-parco'],
        title: 'Parco Nazionale di Kampinos',
        visitTime: '1 giorno',
        description: 'Dune sabbiose boscose e habitat delle alci alle porte di Varsavia.',
        geographicNote: 'Masovia.'
      },
      {
        order: 2,
        cityId: 'biebrza',
        placeIds: ['biebrza-parco'],
        title: 'Parco Nazionale della Biebrza',
        visitTime: '2 giorni',
        description: 'Torbiere, passerelle sulle zone umide, osservazione di alci e uccelli migratori.',
        geographicNote: 'Podlachia settentrionale.'
      },
      {
        order: 3,
        cityId: 'bialowieza',
        placeIds: ['bialowieza-foresta'],
        title: 'Parco Nazionale di Białowieża',
        visitTime: '2 giorni',
        description: 'Ingresso guidato nella Riserva Integrale della foresta vergine e bisonti europei.',
        geographicNote: 'Podlachia orientale.'
      },
      {
        order: 4,
        cityId: 'leba-slowinski',
        placeIds: ['slowinski-parco'],
        title: 'Parco Nazionale di Słowiński',
        visitTime: '1,5 giorni',
        description: 'Le spettacolari dune mobili sul Mar Baltico tra Łeba e i laghi costieri.',
        geographicNote: 'Pomerania.'
      },
      {
        order: 5,
        cityId: 'wolin-swinoujscie',
        placeIds: ['wolin-parco-nazionale'],
        title: 'Parco Nazionale di Wolin',
        visitTime: '1,5 giorni',
        description: 'Falesie baltiche di 90 metri e lago turchese sull’isola di Wolin.',
        geographicNote: 'Pomerania Occidentale.'
      }
    ]
  },
  {
    id: 'it-masuria',
    title: 'Laghi della Masuria e Terre di Copernico',
    theme: 'Laghi, foreste e storia prussiano-varmiana',
    durationDays: 6,
    summary:
      'Alla scoperta della Polonia nord-orientale tra le fortificazioni copernicane della Varmia e la navigazione lenta tra i Grandi Laghi e i boschi della Masuria.',
    bestSeason: 'Giugno – Settembre.',
    transportNotes:
      'Automobili o collegamenti ferroviari lungo la linea Olsztyn – Kętrzyn – Giżycko, integrati in estate dai battelli lacustri.',
    alternatives:
      'Base fissa tra Olsztyn e Mikołajki per escursioni giornaliere.',
    stops: [
      {
        order: 1,
        cityId: 'frombork',
        placeIds: ['frombork-cattedrale'],
        title: 'Frombork — Collina della Cattedrale',
        visitTime: '1 giorno',
        description: 'Osservatorio e tomba di Niccolò Copernico affacciati sulla Laguna della Vistola.',
        geographicNote: 'Varmia settentrionale.'
      },
      {
        order: 2,
        cityId: 'olsztyn',
        placeIds: ['olsztyn-castello'],
        title: 'Olsztyn — Castello del Capitolo e laghi urbani',
        visitTime: '1 giorno',
        description: 'La tavola astronomica di Copernico e il centro sul fiume Łyna.',
        geographicNote: 'Varmia centrale.'
      },
      {
        order: 3,
        cityId: 'masuria-laghi',
        placeIds: ['masuria-grandi-laghi'],
        title: 'Mikołajki, Riserva Łuknajno, Giżycko e Wilczy Szaniec',
        visitTime: '3 giorni',
        description: 'Kayak sulla Krutynia, vela su Śniardwy e Niegocin, cigni reali a Łuknajno e bunker nella foresta di Gierłoż.',
        geographicNote: 'Masuria orientale.'
      }
    ]
  },
  {
    id: 'it-montagne',
    title: 'Montagne e Paesaggi: dai Sudeti ai Tatra e ai Bieszczady',
    theme: 'Montagna ed escursionismo',
    durationDays: 9,
    summary:
      'Traversata lungo tutto il margine meridionale montano della Polonia, confrontando tre catene profondamente diverse: le creste granitiche dei Sudeti (Karkonosze), l’alta montagna alpina dei Tatra e le praterie solitarie dei Bieszczady.',
    bestSeason: 'Giugno – Ottobre (per i sentieri in cresta privi di neve).',
    transportNotes:
      'Collegamenti ferroviari tra Jelenia Góra, Breslavia e Cracovia, poi autobus verso Zakopane e verso Sanok/Ustrzyki.',
    alternatives:
      'Scegliere un singolo settore montano (es. 4 giorni tra Zakopane/Tatra e Parco di Ojców).',
    stops: [
      {
        order: 1,
        cityId: 'jelenia-gora',
        placeIds: ['karkonosze-parco'],
        title: 'Monti dei Giganti (Karkonosze) e Chiesa Wang',
        visitTime: '2,5 giorni',
        description: 'Circhi glaciali di Śnieżne Kotły, lago Mały Staw, Śnieżka e stavkirke norvegese.',
        geographicNote: 'Bassa Slesia — Sudeti occidentali.'
      },
      {
        order: 2,
        cityId: 'zakopane',
        placeIds: ['tatra-morskie-oko', 'zakopane-stile-legno'],
        title: 'Monti Tatra e Zakopane',
        visitTime: '3 giorni',
        description: 'Lago Morskie Oko, valli alpine granitiche e architettura lignea montanara.',
        geographicNote: 'Piccola Polonia — Alti Carpazi.'
      },
      {
        order: 3,
        cityId: 'bieszczady-sanok',
        placeIds: ['bieszczady-parco', 'carpazi-tserkvas'],
        title: 'Monti Bieszczady e Chiese dei Carpazi',
        visitTime: '3 giorni',
        description: 'Traversate panoramiche su Połonina Wetlińska, faggete primarie UNESCO e chiese lignee orientali.',
        geographicNote: 'Precarpazia — Carpazi Orientali.'
      }
    ]
  },
  {
    id: 'it-costa-baltica',
    title: 'Costa Baltica, Isole e Città Portuali',
    theme: 'Mare Baltico e città anseatiche',
    durationDays: 7,
    summary:
      'Da Stettino e dalle falesie dell’isola di Wolin lungo tutto il litorale polacco fino a Kołobrzeg, alle grandi dune mobili di Łeba e alla Tripla Città di Gdynia, Sopot e Danzica.',
    bestSeason: 'Maggio – Settembre.',
    transportNotes:
      'Asse costiero ben servito dalla ferrovia lungo la direttrice Stettino – Kołobrzeg – Lębork/Łeba – Danzica.',
    alternatives:
      'Concentrarsi sulla metà orientale (4 giorni tra Danzica, Sopot, Gdynia e Parco di Słowiński).',
    stops: [
      {
        order: 1,
        cityId: 'stettino',
        placeIds: ['stettino-castello-filarmonica'],
        title: 'Stettino — Porto sull’Oder e Filarmonica',
        visitTime: '1,5 giorni',
        description: 'Castello dei Greifen, terrazze di Wały Chrobrego e architettura contemporanea.',
        geographicNote: 'Pomerania Occidentale.'
      },
      {
        order: 2,
        cityId: 'wolin-swinoujscie',
        placeIds: ['wolin-parco-nazionale'],
        title: 'Isola di Wolin e Świnoujście',
        visitTime: '1,5 giorni',
        description: 'Falesie baltiche, Lago Turchese e il più alto faro della costa polacca.',
        geographicNote: 'Pomerania Occidentale.'
      },
      {
        order: 3,
        cityId: 'kolobrzeg',
        placeIds: ['kolobrzeg-faro-cattedrale'],
        title: 'Kołobrzeg — Concattedrale e Faro',
        visitTime: '1 giorno',
        description: 'Sosta storica e termale lungo il litorale.',
        geographicNote: 'Pomerania Occidentale.'
      },
      {
        order: 4,
        cityId: 'leba-slowinski',
        placeIds: ['slowinski-parco'],
        title: 'Parco Nazionale di Słowiński (Łeba)',
        visitTime: '1 giorno',
        description: 'Camminata sulle dune mobili tra il Baltico e il lago Łebsko.',
        geographicNote: 'Pomerania.'
      },
      {
        order: 5,
        cityId: 'danzica',
        placeIds: ['gdn-dlugi-targ', 'gdn-zuraw', 'sopot-molo-gdynia'],
        title: 'Tripla Città: Gdynia, Sopot e Danzica',
        visitTime: '2 giorni',
        description: 'Molo di Sopot, modernismo di Gdynia, città anseatica di Danzica e Cattedrale di Oliwa.',
        geographicNote: 'Pomerania — Golfo di Danzica.'
      }
    ]
  },
  {
    id: 'it-ebraica',
    title: 'Polonia Ebraica: Mille Anni di Storia e Memoria',
    theme: 'Storia ebraica e luoghi della memoria',
    durationDays: 7,
    summary:
      'Itinerario culturale e commemorativo tra i maggiori luoghi della millenaria storia ebraica polacca: dal Museo POLIN a Varsavia agli shtetl conservati della Podlachia, da Lublino e Zamość fino a Kazimierz a Cracovia e al Quartiere dei Quattro Templi di Breslavia.',
    bestSeason: 'Tutto l’anno (ricordando la chiusura delle sinagoghe il sabato / Shabbat).',
    transportNotes:
      'Varsavia, Cracovia, Lublino e Breslavia sono ottimamente collegate in treno; Tykocin richiede autobus regionale o auto da Białystok.',
    alternatives:
      'Asse classico in 4 giorni: Varsavia (POLIN) – Cracovia (Kazimierz) – Oświęcim.',
    stops: [
      {
        order: 1,
        cityId: 'varsavia',
        placeIds: ['waw-polin'],
        title: 'Varsavia — Museo POLIN e area del Ghetto',
        visitTime: '1,5 giorni',
        description: 'Mille anni di storia ebraica polacca, Monumento agli Eroi del Ghetto, Umschlagplatz e Cimitero di Okopowa.',
        geographicNote: 'Masovia.'
      },
      {
        order: 2,
        cityId: 'tykocin',
        placeIds: ['tykocin-sinagoga'],
        title: 'Tykocin — Grande Sinagoga dello Shtetl',
        visitTime: '1 giorno',
        description: 'Sinagoga barocca del 1642 e quartiere storico lungo il fiume Narew.',
        geographicNote: 'Podlachia.'
      },
      {
        order: 3,
        cityId: 'lublino',
        placeIds: ['lublino-castello-trinita', 'lublino-majdanek'],
        title: 'Lublino e Zamość',
        visitTime: '1,5 giorni',
        description: 'Porta Grodzka, memoria della Yeshiva dei Saggi, Majdanek e la Sinagoga rinascimentale di Zamość.',
        geographicNote: 'Voivodato di Lublino.'
      },
      {
        order: 4,
        cityId: 'cracovia',
        placeIds: ['krk-kazimierz-sinagoga', 'krk-fabbrica-schindler'],
        title: 'Cracovia — Kazimierz e Podgórze',
        visitTime: '2 giorni',
        description: 'Sinagoga Vecchia, Sinagoga e Cimitero Rema, Piazza degli Eroi del Ghetto e Fabbrica di Schindler.',
        geographicNote: 'Piccola Polonia.'
      },
      {
        order: 5,
        cityId: 'breslavia',
        placeIds: ['wro-quattro-templi'],
        title: 'Breslavia — Sinagoga della Cicogna Bianca',
        visitTime: '1 giorno',
        description: 'Il Quartiere dei Quattro Templi e il confronto multiconfessionale in Bassa Slesia.',
        geographicNote: 'Bassa Slesia.'
      }
    ]
  },
  {
    id: 'it-memoria',
    title: 'Seconda Guerra Mondiale, Solidarność e Storia Contemporanea',
    theme: 'Storia del XX secolo e memoria',
    durationDays: 7,
    summary:
      'Percorso storico rigoroso lungo le tappe decisive del Novecento polacco: l’inizio del conflitto a Westerplatte, i campi di sterminio di Auschwitz-Birkenau e Majdanek, la Varsavia dell’Insurrezione del 1944, fino alla nascita di Solidarność nei Cantieri Navali di Danzica.',
    bestSeason: 'Tutto l’anno.',
    transportNotes:
      'Collegamento ferroviario ad alta efficienza lungo tutta la dorsale nord-sud Danzica – Varsavia – Lublino – Cracovia/Oświęcim.',
    alternatives:
      'Percorso essenziale in 4 giorni tra Varsavia (Insurrezione/POLIN) e Danzica (Westerplatte/ECS/Museo Seconda Guerra Mondiale).',
    stops: [
      {
        order: 1,
        cityId: 'danzica',
        placeIds: ['gdn-westerplatte', 'gdn-solidarnosc'],
        title: 'Danzica — Westerplatte e Centro Europeo Solidarność',
        visitTime: '2 giorni',
        description: 'Il 1° settembre 1939 a Westerplatte, il Museo della Seconda Guerra Mondiale e la rivoluzione pacifica del 1980.',
        geographicNote: 'Pomerania.'
      },
      {
        order: 2,
        cityId: 'varsavia',
        placeIds: ['waw-insurrezione', 'waw-polin', 'waw-stare-miasto'],
        title: 'Varsavia — Insurrezione 1944 e Ricostruzione',
        visitTime: '2 giorni',
        description: 'Museo dell’Insurrezione di Varsavia, storia del Ghetto 1943 e rinascita della Città Vecchia.',
        geographicNote: 'Masovia.'
      },
      {
        order: 3,
        cityId: 'lublino',
        placeIds: ['lublino-majdanek'],
        title: 'Majdanek presso Lublino',
        visitTime: '1 giorno',
        description: 'Visita all’ex campo di concentramento e sterminio conservato alle porte della città.',
        geographicNote: 'Voivodato di Lublino.'
      },
      {
        order: 4,
        cityId: 'oswiecim',
        placeIds: ['auschwitz-memoriale', 'krk-fabbrica-schindler', 'krk-nowa-huta'],
        title: 'Auschwitz-Birkenau, Podgórze e Nowa Huta',
        visitTime: '2 giorni',
        description: 'Memoriale di Auschwitz-Birkenau, ghetto di Podgórze a Cracovia e città operaia di Nowa Huta.',
        geographicNote: 'Piccola Polonia.'
      }
    ]
  }
];
