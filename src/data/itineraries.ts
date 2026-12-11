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
        placeIds: [
          'krk-rynek-glowny',
          'krk-wawel',
          'krk-cattedrale-wawel',
          'krk-czartoryski',
          'krk-kazimierz-sinagoga',
        ],
        title: 'Cracovia — Capitale reale e Kazimierz',
        visitTime: '3 giorni',
        description:
          'Cuore monumentale della Polonia storica: dalla scacchiera del Rynek Główny con il polittico di Veit Stoss in Santa Maria fino al loggiato rinascimentale del Wawel, alle cripte reali della Cattedrale e alle sinagoghe di Kazimierz, completando la sosta con la Miniera di Wieliczka.',
        geographicNote: 'Piccola Polonia — punto di partenza meridionale.',
      },
      {
        order: 2,
        cityId: 'breslavia',
        placeIds: ['wro-rynek', 'wro-ratusz', 'wro-gnomi-di-breslavia', 'wro-ostrow-tumski', 'wro-hala-stulecia'],
        title: 'Breslavia — La città delle dodici isole',
        visitTime: '2 giorni',
        description:
          'Incontro tra eredità piasta, boema, barocca asburgica e modernismo lungo i rami dell’Oder: dalle facciate scolpite del Ratusz sul Rynek alla caccia agli gnomi in bronzo lungo Ulica Świdnicka, ai ponti e alle chiese in mattoni di Ostrów Tumski illuminati la sera dai fanali a gas, fino all’Aula Leopoldina e alla cupola di Max Berg.',
        geographicNote: 'Bassa Slesia — collegamento ferroviario diretto da Cracovia verso ovest.',
      },
      {
        order: 3,
        cityId: 'poznan',
        placeIds: [
          'poznan-stary-rynek',
          'poznan-ostrow-tumski',
          'poznan-fara',
          'poznan-castello-reale-przemysl',
        ],
        title: 'Poznań — Le origini dei Piast e il Rinascimento',
        visitTime: '1 giorno',
        description:
          'Sosta di grande densità storica tra la Cattedrale di Ostrów Tumski con le sepolture dei primi sovrani Mieszko I e Boleslao il Coraggioso, la triplice loggia rinascimentale del Municipio sul Rynek, lo sfarzo barocco romano della Fara e il belvedere del Castello Reale.',
        geographicNote: 'Grande Polonia — sosta intermedia lungo la direttrice verso nord.',
      },
      {
        order: 4,
        cityId: 'varsavia',
        placeIds: [
          'waw-stare-miasto',
          'waw-castello-reale',
          'waw-chiesa-sant-anna',
          'waw-tomba-milite-giardino-sassone',
          'waw-lazienki',
          'waw-polin',
        ],
        title: 'Varsavia — La capitale ricostruita',
        visitTime: '2 giorni',
        description:
          'Racconto della distruzione e rinascita della capitale lungo la Strada Reale: la Città Vecchia UNESCO e il Castello Reale con i quadri del Canaletto, la terrazza di Sant’Anna, la Tomba del Milite Ignoto, il parco neoclassico Łazienki Królewskie e la grande narrazione del Museo POLIN.',
        geographicNote: 'Masovia — cuore centrale del Paese.',
      },
      {
        order: 5,
        cityId: 'danzica',
        placeIds: [
          'gdn-dlugi-targ',
          'gdn-zuraw',
          'gdn-chiesa-san-nicola-domenicani',
          'gdn-santa-brigida',
          'gdn-solidarnosc',
        ],
        title: 'Danzica — La porta sul Mar Baltico',
        visitTime: '2 giorni',
        description:
          'Splendore mercantile anseatico e storia del Novecento sul delta della Vistola: dall’asse monumentale di Ulica Długa e la Gru sulla Motława fino alla Basilica di Santa Maria, alla Chiesa barocca intatta di San Nicola, all’Altare d’Ambra di Santa Brigida e ai cantieri del Centro Europeo Solidarność.',
        geographicNote: 'Pomerania — capolinea marittimo settentrionale.',
      },
    ],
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
        placeIds: ['malbork-castello', 'malbork-museo-del-castello'],
        title: 'Castello dell’Ordine Teutonico di Malbork',
        visitTime: '1 giorno',
        description:
          'Visita approfondita alla più vasta fortezza medievale in mattoni d’Europa sull’ansa del Nogat, attraversando i tre recinti concentrici fino alle volte a palma del Palazzo del Gran Maestro, al refettorio estivo e alle raccolte d’arte teutonica e ambra baltica.',
        geographicNote: 'Pomerania — delta della Vistola.',
      },
      {
        order: 2,
        cityId: 'olsztyn',
        placeIds: ['olsztyn-castello', 'olsztyn-lidzbark-warminski-castello'],
        title: 'Castelli della Varmia: Olsztyn e Lidzbark Warmiński',
        visitTime: '1 giorno',
        description:
          'Due capolavori del gotico baltico vescovile legati indissolubilmente a Niccolò Copernico: dal Castello del Capitolo di Olsztyn con la tavola astronomica originale del 1517 alla splendida corte porticata a due ordini dei Principi-Vescovi di Lidzbark Warmiński.',
        geographicNote: 'Varmia-Masuria.',
      },
      {
        order: 3,
        cityId: 'torun',
        placeIds: ['torun-citta-medievale', 'torun-golub-dobrzyn-castello'],
        title: 'Toruń — Città anseatica fortificata e Golub-Dobrzyń',
        visitTime: '1,5 giorni',
        description:
          'Cinta muraria trecentesca affacciata sulla Vistola con la Torre Pendente, rovine del primo castello teutonico sulla riva del fiume, grandi granai laterizi e sosta nella vicina rocca quadrangolare di Golub-Dobrzyń rimodellata nel Rinascimento.',
        geographicNote: 'Cuiavia-Pomerania sulla Vistola.',
      },
      {
        order: 4,
        cityId: 'gniezno',
        placeIds: ['gniezno-cattedrale', 'gniezn-gniezno-porta-di-gniezno', 'gniezno-lednica-isola-piast'],
        title: 'Gniezno e Ostrów Lednicki — Origini dei Piast',
        visitTime: '0,5 giorni',
        description:
          'Viaggio alle radici del X–XII secolo: dalle Porte bronzee romaniche della Cattedrale di Gniezno con la vita di Sant’Adalberto fino all’isola lacustre di Ostrów Lednicki con i resti del palatium ducale e dei battisteri del 966.',
        geographicNote: 'Grande Polonia.',
      },
      {
        order: 5,
        cityId: 'cracovia',
        placeIds: ['krk-wawel', 'ojcow-parco-nazionale'],
        title: 'Wawel e Castelli del Giura (Pieskowa Skała)',
        visitTime: '2 giorni',
        description:
          'La residenza regia di Casimiro il Grande sul Wawel e il celebre Sentiero dei Nidi d’Aquila tra le falesie calcaree del Giura di Cracovia-Częstochowa, toccando il castello rinascimentale-gotico di Pieskowa Skała nella verde Valle del Prądnik.',
        geographicNote: 'Piccola Polonia.',
      },
      {
        order: 6,
        cityId: 'walbrzych',
        placeIds: ['ksiaz-castello', 'moszna-paczkow-cinta-medievale'],
        title: 'Castello di Książ e roccaforti della Slesia',
        visitTime: '1 giorno',
        description:
          'Il monumentale castello dei conti von Hochberg sospeso sullo sperone boscoso della gola del Pełcznica, idealmente abbinabile sulla rotta di ritorno verso sud-est alle mura intatte a diciannove torri della vicina Paczków.',
        geographicNote: 'Bassa Slesia e Opole.',
      },
    ],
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
        placeIds: ['czestochowa-jasna-gora', 'czestochowa-basilica-e-cappella-della-madonna'],
        title: 'Santuario di Jasna Góra a Częstochowa',
        visitTime: '1 giorno',
        description:
          'Massimo santuario mariano e luogo simbolo dell’identità polacca: bastioni fortificati seicenteschi del monastero paolino, la Cappella della Madonna Nera con lo svelamento dell’Icona, la Sala dei Cavalieri e la collezione storica degli ex voto.',
        geographicNote: 'Slesia settentrionale.',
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
        description:
          'Sintesi dell’arte sacra cracoviana: dalle tombe reali nella Cattedrale del Wawel e dall’altare gotico di Veit Stoss fino alle vetrate floreali di Wyspiański nei Francescani, ai chiostri dei Domenicani e alla «Danza Macabra» dei Bernardini.',
        geographicNote: 'Piccola Polonia.',
      },
      {
        order: 3,
        cityId: 'tarnow',
        placeIds: [
          'kalwaria-zebrzydowska',
          'malopolska-chiese-legno',
          'tarnow-biecz-citta-regia',
        ],
        title: 'Kalwaria Zebrzydowska e Chiese gotiche in legno',
        visitTime: '1,5 giorni',
        description:
          'Il grande complesso manierista e parco di pellegrinaggio dei Bernardini tra le colline di Kalwaria seguito dalle chiese rurali medievali in legno di larice e abete di Dębno, Sękowa, Binarowa e Lipnica Murowana con preziose policromie a tempera.',
        geographicNote: 'Piccola Polonia meridionale.',
      },
      {
        order: 4,
        cityId: 'swidnica',
        placeIds: ['swidnica-chiesa-pace', 'jawor-chiesa-della-pace'],
        title: 'Chiese della Pace di Świdnica e Jawor',
        visitTime: '1 giorno',
        description:
          'I monumentali templi evangelici luterani del Seicento eretti in solo legno, paglia e argilla dopo la Pace di Vestfalia, dove sotto l’esterno a graticcio si svelano spettacolari gallerie barocche dipinte su tre e quattro ordini.',
        geographicNote: 'Bassa Slesia.',
      },
      {
        order: 5,
        cityId: 'tykocin',
        placeIds: ['tykocin-sinagoga'],
        title: 'Grande Sinagoga di Tykocin e Podlachia multiconfessionale',
        visitTime: '1 giorno',
        description:
          'La Grande Sinagoga barocca del 1642 affrescata con preghiere in aramaico ed ebraico nell’antico shtetl sul Narew, punto d’accesso alle moschee tatare di Kruszyniany e ai monasteri ortodossi e cattolici della frontiera orientale.',
        geographicNote: 'Podlachia.',
      },
    ],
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
    alternatives: 'Focus est-sud (5 giorni): Varsavia – Lublino – Zamość – Cracovia.',
    stops: [
      {
        order: 1,
        cityId: 'varsavia',
        placeIds: ['waw-castello-reale', 'waw-wilanow', 'waw-chiesa-sant-anna'],
        title: 'Varsavia: Neoclassicismo e Barocco di Wilanów',
        visitTime: '1,5 giorni',
        description:
          'Confronto fra la regia sfarzosa e simbolica barocca di re Giovanni III Sobieski a Palazzo Wilanów e la raffinatezza illuminista degli appartamenti di Stanislao Augusto al Castello Reale con la Sala di Canaletto e la facciata palladiana di Sant’Anna.',
        geographicNote: 'Masovia.',
      },
      {
        order: 2,
        cityId: 'lublino',
        placeIds: ['lublino-castello-trinita', 'lublino-basilica-domenicani'],
        title: 'Lublino: Rinascimento autoctono e affreschi del 1418',
        visitTime: '1 giorno',
        description:
          'Straordinaria fusione di mondo latino e bizantino negli affreschi ruteni del 1418 della Cappella della Santissima Trinità al Castello, seguita dalle volte a reticoli di stucco bianco del Rinascimento lublinese nella Basilica dei Domenicani.',
        geographicNote: 'Voivodato di Lublino.',
      },
      {
        order: 3,
        cityId: 'zamosc',
        placeIds: ['zamosc-citta-ideale', 'zamosc-chiesa-francescani'],
        title: 'Zamość: la città ideale di Bernardo Morando',
        visitTime: '1 giorno',
        description:
          'Unico esempio integro di urbanistica rinascimentale italiana applicata a un’intera nuova città dell’Europa orientale: dalla geometrica piazza del Rynek Wielki con le case armene e il Municipio alla cupola barocca ricostruita dei Francescani.',
        geographicNote: 'Voivodato di Lublino.',
      },
      {
        order: 4,
        cityId: 'lancut',
        placeIds: ['lancut-castello'],
        title: 'Castello di Łańcut: residenza principesca sette-ottocentesca',
        visitTime: '0,5 giorni',
        description:
          'Una delle residenze aristocratiche meglio conservate della Polonia: saloni neoclassici e rococò dei principi Lubomirski e Potocki arredati con opere d’arte originali, teatro di corte, biblioteca storica e celebre scuderia di carrozze d’epoca.',
        geographicNote: 'Precarpazia.',
      },
      {
        order: 5,
        cityId: 'lodz',
        placeIds: [
          'lodz-manufaktura-piotrkowska',
          'lodz-palazzo-poznanski',
          'lodz-ec1-scienza-cultura',
        ],
        title: 'Łódź: Archeologia industriale, Palazzo Poznański ed EC1',
        visitTime: '1,5 giorni',
        description:
          'La "Manchester polacca" tra grandi cattedrali industriali in mattoni rossi convertite in poli culturali (Manufaktura ed ex centrale elettrica EC1), gli sfarzosi saloni eclettici di Palazzo Poznański e la storica collezione d’avanguardia di ms2.',
        geographicNote: 'Voivodato di Łódź.',
      },
      {
        order: 6,
        cityId: 'breslavia',
        placeIds: [
          'wro-aula-leopoldina',
          'wro-hala-stulecia',
          'wro-chiesa-san-bernardino-museo-architettura',
        ],
        title: 'Breslavia: Barocco gesuitico e cemento armato di Max Berg',
        visitTime: '2 giorni',
        description:
          'Dalla meraviglia illusionistica dell’Aula Leopoldina nell’Università e dal Museo dell’Architettura nei chiostri di San Bernardino fino al salto rivoluzionario del XX secolo rappresentato dalla cupola a nervature in cemento della Sala del Centenario.',
        geographicNote: 'Bassa Slesia.',
      },
    ],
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
        description:
          'Tra i primi dodici siti iscritti nella Lista del Patrimonio Mondiale: tre poli complementari — il cuore mercantile del Rynek, la cittadella regia del Wawel e il quartiere ebraico di Kazimierz — conservati senza ferite belliche moderne.',
        geographicNote: 'Piccola Polonia.',
      },
      {
        order: 2,
        cityId: 'wieliczka',
        placeIds: ['wieliczka-miniera', 'wielic-cappella-di-santa-kinga', 'wielic-miniera-di-sale-di-bochnia'],
        title: 'Miniere di Sale di Wieliczka e Bochnia (1978 / 2013)',
        visitTime: '0,5 giorni',
        description:
          'Un mondo ipogeo lavorato dal Medioevo fino a oltre trecento metri di profondità, culminante nella monumentale Cappella di Santa Kinga, nei laghi sotterranei salati e nelle gallerie storiche della vicina miniera sorella di Bochnia.',
        geographicNote: 'Piccola Polonia.',
      },
      {
        order: 3,
        cityId: 'oswiecim',
        placeIds: ['auschwitz-memoriale'],
        title: 'Auschwitz-Birkenau (1979)',
        visitTime: '0,5 giorni',
        description:
          'Luogo commemorativo universale della Shoah e dei crimini nazionalsocialisti, con percorso guidato tra i blocchi in mattoni di Auschwitz I e l’estesa area ferroviaria e delle baracche di Auschwitz II-Birkenau.',
        geographicNote: 'Piccola Polonia.',
      },
      {
        order: 4,
        cityId: 'krzemionki',
        placeIds: ['krzemionki-miniere', 'krzemi-krzemionki-museo-archeologico'],
        title: 'Miniere preistoriche di Krzemionki (2019)',
        visitTime: '0,5 giorni',
        description:
          'Eccezionale percorso archeologico sotterraneo e villaggio sperimentale tra migliaia di pozzi neolitici ed eneolitici risalenti al IV–II millennio a.C., dove si estraeva la pregiata selce rigata di Santacroce.',
        geographicNote: 'Santacroce.',
      },
      {
        order: 5,
        cityId: 'zamosc',
        placeIds: ['zamosc-citta-ideale', 'zamosc-chiesa-francescani'],
        title: 'Città Vecchia di Zamość (1992)',
        visitTime: '1 giorno',
        description:
          'La città ideale rinascimentale progettata nel 1580 dall’architetto padovano Bernardo Morando: disegno pentagonale bastionato, Rynek porticato con le case armene e grande chiesa conventuale dei Francescani dalla cupola ricostruita.',
        geographicNote: 'Voivodato di Lublino.',
      },
      {
        order: 6,
        cityId: 'bialowieza',
        placeIds: ['bialowieza-foresta', 'bialow-bialowieza-parco-nazionale'],
        title: 'Foresta di Białowieża (1979)',
        visitTime: '2 giorni',
        description:
          'L’ultima grande foresta vergine mista delle pianure europee, accessibile con guida nella Riserva Integrale tra alberi plurisecolari e habitat naturale del bisonte europeo.',
        geographicNote: 'Podlachia.',
      },
      {
        order: 7,
        cityId: 'varsavia',
        placeIds: ['waw-stare-miasto', 'waw-castello-reale'],
        title: 'Centro Storico di Varsavia (1980)',
        visitTime: '1,5 giorni',
        description:
          'Il celebre esempio mondiale di ricostruzione filologica postbellica, capace di ridare vita alla Città Vecchia, alle mura del Barbacane e agli interni del Castello Reale polverizzati nel 1944.',
        geographicNote: 'Masovia.',
      },
      {
        order: 8,
        cityId: 'torun',
        placeIds: ['torun-citta-medievale', 'torun-torun-casa-di-copernico'],
        title: 'Città Medievale di Toruń (1997)',
        visitTime: '1 giorno',
        description:
          'Gioiello intatto del gotico baltico in mattoni sulla riva destra della Vistola: cinta muraria medievale, grandioso Municipio Vecchio, chiese mendicanti e cattedrale e memorie natali di Niccolò Copernico.',
        geographicNote: 'Cuiavia-Pomerania.',
      },
      {
        order: 9,
        cityId: 'malbork',
        placeIds: ['malbork-castello'],
        title: 'Castello Teutonico di Malbork (1997)',
        visitTime: '1 giorno',
        description:
          'L’imponente cittadella in laterizio rosso sul fiume Nogat, già capitale dello Stato monastico dell’Ordine Teutonico e massima espressione della fortificazione medievale dell’Europa nord-orientale.',
        geographicNote: 'Pomerania.',
      },
      {
        order: 10,
        cityId: 'swidnica',
        placeIds: ['swidnica-chiesa-pace', 'jawor-chiesa-della-pace', 'wro-hala-stulecia'],
        title: 'Chiese della Pace (2001) e Sala del Centenario (2006)',
        visitTime: '2 giorni',
        description:
          'Doppio volo tra ingegneria storica e moderna in Bassa Slesia: gli audaci edifici sacri seicenteschi in legno e argilla di Świdnica e Jawor seguiti dalla cupola monumentale novecentesca di Max Berg a Breslavia.',
        geographicNote: 'Bassa Slesia.',
      },
    ],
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
    alternatives: 'Circuito nord-orientale di 5 giorni: Varsavia/Kampinos – Biebrza – Białowieża.',
    stops: [
      {
        order: 1,
        cityId: 'zelazowa-wola',
        placeIds: ['kampinos-parco'],
        title: 'Parco Nazionale di Kampinos',
        visitTime: '1 giorno',
        description:
          'Riserva della Biosfera UNESCO subito a nord-ovest di Varsavia, caratterizzata da lunghe fasce di dune sabbiose continentali ricoperte da pinete alternate a torbiere abitate da alci, castori e linci.',
        geographicNote: 'Masovia.',
      },
      {
        order: 2,
        cityId: 'biebrza',
        placeIds: ['biebrza-parco'],
        title: 'Parco Nazionale della Biebrza',
        visitTime: '2 giorni',
        description:
          'Il più grande parco nazionale della Polonia, con chilometri di passerelle in legno sospese sopra le torbiere naturali del fiume Biebrza, santuario europeo delle alci selvatiche e di oltre 270 specie di uccelli.',
        geographicNote: 'Podlachia settentrionale.',
      },
      {
        order: 3,
        cityId: 'bialowieza',
        placeIds: ['bialowieza-foresta', 'bialow-bialowieza-parco-nazionale'],
        title: 'Parco Nazionale di Białowieża',
        visitTime: '2 giorni',
        description:
          'Ingresso guidato nella Riserva Integrale della foresta vergine di pianura tra querce, tigli e frassini secolari, integrato da uscite all’alba nei prati attorno al villaggio per avvistare il bisonte europeo in libertà.',
        geographicNote: 'Podlachia orientale.',
      },
      {
        order: 4,
        cityId: 'leba-slowinski',
        placeIds: ['slowinski-parco'],
        title: 'Parco Nazionale di Słowiński',
        visitTime: '1,5 giorni',
        description:
          'Paesaggio anfibio unico sul Mar Baltico dove colline di sabbia bianchissima sospinte dai venti occidentali avanzano fino a dieci metri l’anno sommergendo le antiche pinete costiere tra il mare e il grande lago Łebsko.',
        geographicNote: 'Pomerania.',
      },
      {
        order: 5,
        cityId: 'wolin-swinoujscie',
        placeIds: ['wolin-parco-nazionale', 'wolin-miedzyzdroje-lago-turkusowe'],
        title: 'Parco Nazionale di Wolin',
        visitTime: '1,5 giorni',
        description:
          'Falesie moreniche e cretacee fino a 95 metri a picco sul Mar Baltico, riserva dei bisonti nei boschi litoranei, il celebre Lago Turchese dalle acque smeraldine e il singolare delta inverso dello Świna.',
        geographicNote: 'Pomerania Occidentale.',
      },
    ],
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
    alternatives: 'Base fissa tra Olsztyn e Mikołajki per escursioni giornaliere.',
    stops: [
      {
        order: 1,
        cityId: 'frombork',
        placeIds: ['frombork-cattedrale', 'frombork-torre-copernico-ospedale'],
        title: 'Frombork — Collina della Cattedrale',
        visitTime: '1 giorno',
        description:
          'Cittadella capitolare gotica fortificata affacciata sulla Laguna della Vistola, dove Niccolò Copernico visse trent’anni scrivendo il «De revolutionibus» e dove oggi riposa nella cattedrale accanto al Museo, alla Torre astronomica e all’antico Ospedale di Santo Spirito.',
        geographicNote: 'Varmia settentrionale.',
      },
      {
        order: 2,
        cityId: 'olsztyn',
        placeIds: ['olsztyn-castello', 'olsztyn-lidzbark-warminski-castello', 'olsztyn-reszel-borgo-castello'],
        title: 'Olsztyn — Castello del Capitolo, Lidzbark e Reszel',
        visitTime: '1 giorno',
        description:
          'Percorso nel cuore della Varmia storica tra il Castello di Olsztyn (con la tavola astronomica tracciata da Copernico nel 1517), la solenne corte vescovile di Lidzbark Warmiński e il borgo medievale murato di Reszel.',
        geographicNote: 'Varmia centrale.',
      },
      {
        order: 3,
        cityId: 'masuria-laghi',
        placeIds: [
          'masuria-grandi-laghi',
          'masuria-gizycko-ponte-rotante',
          'masuria-ketrzyn-castello',
        ],
        title: 'Mikołajki, Riserva Łuknajno, Giżycko e Wilczy Szaniec',
        visitTime: '3 giorni',
        description:
          'Immersione nei Grandi Laghi Masuri tra uscite in barca a vela su Śniardwy e Niegocin, discese in kayak lungo il fiume Krutynia, osservazione dei cigni reali a Łuknajno, il ponte girevole manuale di Giżycko e i bunker storici di Gierłoż.',
        geographicNote: 'Masuria orientale.',
      },
    ],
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
    alternatives: 'Scegliere un singolo settore montano (es. 4 giorni tra Zakopane/Tatra e Parco di Ojców).',
    stops: [
      {
        order: 1,
        cityId: 'jelenia-gora',
        placeIds: ['karkonosze-parco', 'zgorze-rudawy-janowickie-castello-di-bolczow'],
        title: 'Monti dei Giganti (Karkonosze) e Chiesa Wang',
        visitTime: '2,5 giorni',
        description:
          'Escursioni lungo i grandi circhi glaciali granitici di Śnieżne Kotły e Mały Staw fino alla piramide sommitale dello Śnieżka (1.603 m), abbinate alla visita alla stavkirke norvegese Wang di Karpacz e ai torrioni delle Rudawy Janowickie.',
        geographicNote: 'Bassa Slesia — Sudeti occidentali.',
      },
      {
        order: 2,
        cityId: 'zakopane',
        placeIds: ['tatra-morskie-oko', 'zakopane-stile-legno'],
        title: 'Monti Tatra e Zakopane',
        visitTime: '3 giorni',
        description:
          'Le pareti dolomitiche e granitiche più elevate della Polonia attorno al celebre lago glaciale Morskie Oko e alla Valle dei Cinque Laghi, completate dalla scoperta dell’architettura montana di Stanisław Witkiewicz tra Villa Koliba e la cappella di Jaszczurówka.',
        geographicNote: 'Piccola Polonia — Alti Carpazi.',
      },
      {
        order: 3,
        cityId: 'bieszczady-sanok',
        placeIds: ['bieszczady-parco', 'bieszc-bieszczady-tarnica', 'carpazi-tserkvas'],
        title: 'Monti Bieszczady e Chiese dei Carpazi',
        visitTime: '3 giorni',
        description:
          'Traversate aperte e silenziose lungo i pascoli d’alta quota di Połonina Wetlińska fino alla vetta del Tarnica (1.346 m) attraverso faggete primordiali UNESCO e isolate chiese lignee orientali delle valli dei Carpazi.',
        geographicNote: 'Precarpazia — Carpazi Orientali.',
      },
    ],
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
        placeIds: ['stettino-castello-filarmonica', 'stettino-filarmonica'],
        title: 'Stettino — Porto sull’Oder e Filarmonica',
        visitTime: '1,5 giorni',
        description:
          'Grande porto fluviale-marittimo d’apertura lungo il delta dell’Oder: dalle sale rinascimentali del Castello dei Duchi di Pomerania e dalle monumentali terrazze di Wały Chrobrego fino all’architettura glaciale contemporanea della Filarmonica.',
        geographicNote: 'Pomerania Occidentale.',
      },
      {
        order: 2,
        cityId: 'wolin-swinoujscie',
        placeIds: ['wolin-parco-nazionale', 'wolin-museo-vichingo'],
        title: 'Isola di Wolin e Świnoujście',
        visitTime: '1,5 giorni',
        description:
          'Incontro tra natura marina e memorie vichinghe e slave alle bocche dell’Oder: dalle falesie boscose del Parco Nazionale di Wolin al villaggio storico altomedievale di Jomsborg e al faro ottocentesco più alto del Mar Baltico polacco.',
        geographicNote: 'Pomerania Occidentale.',
      },
      {
        order: 3,
        cityId: 'kolobrzeg',
        placeIds: ['kolobrzeg-faro-cattedrale', 'kolobrzeg-cattedrale'],
        title: 'Kołobrzeg — Concattedrale e Faro',
        visitTime: '1 giorno',
        description:
          'Antica città anseatica del sale e stazione climatica marittima: la mole laterizia a cinque navate della Concattedrale gotica con lo storico lampadario bronzeo cinquecentesco, il faro ottagonale sul forte portuale e il parco litoraneo.',
        geographicNote: 'Pomerania Occidentale.',
      },
      {
        order: 4,
        cityId: 'leba-slowinski',
        placeIds: ['slowinski-parco'],
        title: 'Parco Nazionale di Słowiński (Łeba)',
        visitTime: '1 giorno',
        description:
          'Camminata spettacolare sulle creste di sabbia dorata e candida della Wydma Łącka tra la riva battuta dal Baltico e le acque calme del lago costiero Łebsko, con salita sui belvederi lungo i cordoni dunali.',
        geographicNote: 'Pomerania.',
      },
      {
        order: 5,
        cityId: 'danzica',
        placeIds: [
          'gdn-dlugi-targ',
          'gdn-zuraw',
          'gdn-chiesa-ss-trinita-francescani',
          'sopot-molo-gdynia',
        ],
        title: 'Tripla Città: Gdynia, Sopot e Danzica',
        visitTime: '2 giorni',
        description:
          'Conclusione sul Golfo di Danzica unendo tre anime urbane complementari: l’architettura bianca razionalista del porto di Gdynia, il molo ligneo Belle Époque di Sopot e lo splendore anseatico di Danzica fino alla Cattedrale d’Oliwa.',
        geographicNote: 'Pomerania — Golfo di Danzica.',
      },
    ],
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
    alternatives: 'Asse classico in 4 giorni: Varsavia (POLIN) – Cracovia (Kazimierz) – Oświęcim.',
    stops: [
      {
        order: 1,
        cityId: 'varsavia',
        placeIds: ['waw-polin'],
        title: 'Varsavia — Museo POLIN e area del Ghetto',
        visitTime: '1,5 giorni',
        description:
          'Partenza dal pluripremiato Museo POLIN di Storia degli Ebrei Polacchi nel cuore di Muranów, proseguendo a piedi tra il Monumento agli Eroi del Ghetto, i resti del muro di via Sienna, il Memoriale di Umschlagplatz e lo storico Cimitero Ebraico di ul. Okopowa.',
        geographicNote: 'Masovia.',
      },
      {
        order: 2,
        cityId: 'tykocin',
        placeIds: ['tykocin-sinagoga'],
        title: 'Tykocin — Grande Sinagoga dello Shtetl',
        visitTime: '1 giorno',
        description:
          'Visita all’antica cittadina sul Narew che conserva il volto originario dello shtetl polacco attorno alla Grande Sinagoga barocca del 1642 con bima centrale a quattro pilastri, volte affrescate e il museo annesso della Casa Talmudica.',
        geographicNote: 'Podlachia.',
      },
      {
        order: 3,
        cityId: 'lublino',
        placeIds: ['lublino-castello-trinita', 'lublino-majdanek', 'zamosc-zamosc-sinagoga'],
        title: 'Lublino e Zamość',
        visitTime: '1,5 giorni',
        description:
          'La storica «Gerusalemme del Regno di Polonia» tra il Centro Porta Grodzka – Teatro NN sulla soglia del quartiere ebraico scomparso, la Yeshiva dei Saggi di Lublino, il memoriale di Majdanek e la Sinagoga tardorinascimentale di Zamość.',
        geographicNote: 'Voivodato di Lublino.',
      },
      {
        order: 4,
        cityId: 'cracovia',
        placeIds: ['krk-kazimierz-sinagoga', 'krk-remuh', 'krk-fabbrica-schindler'],
        title: 'Cracovia — Kazimierz e Podgórze',
        visitTime: '2 giorni',
        description:
          'L’insieme sinagogale più intatto dell’Europa centrale tra la Sinagoga Vecchia, la Sinagoga e l’antico cimitero cinquecentesco Remuh e la Sinagoga Tempel, seguito al di là della Vistola da Piazza degli Eroi del Ghetto e dalla Fabbrica di Oskar Schindler.',
        geographicNote: 'Piccola Polonia.',
      },
      {
        order: 5,
        cityId: 'breslavia',
        placeIds: ['wro-quattro-templi'],
        title: 'Breslavia — Sinagoga della Cicogna Bianca',
        visitTime: '1 giorno',
        description:
          'Passeggiata nel singolare Quartiere dei Quattro Templi dove sinagoga neoclassica della Cicogna Bianca (1829), chiesa cattolica, tempio evangelico e cattedrale ortodossa coesistono a poche decine di metri l’uno dall’altro.',
        geographicNote: 'Bassa Slesia.',
      },
    ],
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
        placeIds: ['gdn-westerplatte', 'gdn-solidarnosc', 'gdn-santa-brigida'],
        title: 'Danzica — Westerplatte, ECS e Basilica di Santa Brigida',
        visitTime: '2 giorni',
        description:
          'Dal promontorio di Westerplatte dove risuonarono i primi colpi del 1° settembre 1939 al potente racconto del Museo della Seconda Guerra Mondiale fino allo storico Cancello n. 2 dei Cantieri Navali, al Centro Europeo Solidarność e alla Basilica di Santa Brigida.',
        geographicNote: 'Pomerania.',
      },
      {
        order: 2,
        cityId: 'varsavia',
        placeIds: [
          'waw-insurrezione',
          'waw-polin',
          'waw-stare-miasto',
          'waw-tomba-milite-giardino-sassone',
        ],
        title: 'Varsavia — Insurrezione 1944 e Ricostruzione',
        visitTime: '2 giorni',
        description:
          'L’immersione emotiva nell’estate del 1944 al Museo dell’Insurrezione di Varsavia, l’area del Ghetto 1943, la miracolosa rinascita dello Stare Miasto e il raccoglimento civico ai tre archi superstiti della Tomba del Milite Ignoto.',
        geographicNote: 'Masovia.',
      },
      {
        order: 3,
        cityId: 'lublino',
        placeIds: ['lublino-majdanek'],
        title: 'Majdanek presso Lublino',
        visitTime: '1 giorno',
        description:
          'Visita al Memoriale dell’ex campo di concentramento e sterminio di Majdanek conservato alle porte orientali di Lublino, testimonianza diretta e silenziosa degli eventi dell’Operazione Reinhardt tra baracche originali e il grande mausoleo.',
        geographicNote: 'Voivodato di Lublino.',
      },
      {
        order: 4,
        cityId: 'oswiecim',
        placeIds: ['auschwitz-memoriale', 'krk-fabbrica-schindler', 'krk-nowa-huta'],
        title: 'Auschwitz-Birkenau, Podgórze e Nowa Huta',
        visitTime: '2 giorni',
        description:
          'Conclusione tra il luogo simbolo universale della Shoah ad Auschwitz-Birkenau, i luoghi dell’occupazione di Podgórze a Cracovia (Fabbrica di Schindler e Farmacia sotto l’Aquila) e il laboratorio urbano socialista e poi operaio di Nowa Huta.',
        geographicNote: 'Piccola Polonia.',
      },
    ],
  },
];
