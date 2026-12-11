import { CityZone } from '../types/guide';

export interface CityEnrichment {
  overviewExtra?: string;
  geography?: string;
  historyIntroExtra?: string[];
  distinctiveTraitsExtra?: string[];
  zones?: CityZone[];
}

export const CITY_ENRICHMENTS: Record<string, CityEnrichment> = {
  cracovia: {
    zones: [
      {
        id: 'krk-stare-miasto',
        title: 'Centro Storico (Stare Miasto), Strada Reale e Musei',
        subtitle: 'Il cuore medievale cinto dai giardini dei Planty e le collezioni storiche',
        description:
          'Dal Barbacane e Porta di San Floriano al Rynek Główny lungo Ulica Floriańska e Grodzka, toccando Santa Maria, il Palazzo dei Tessuti, il Collegium Maius, le grandi chiese mendicanti e il Museo dei Principi Czartoryski.',
        placeIds: [
          'krk-rynek-glowny',
          'krk-basilica-santa-maria',
          'krk-sukiennice-galleria',
          'krk-collegium-maius',
          'krk-francescani-wyspianski',
          'krk-domenicani-trinita',
          'krk-pietro-paolo-kanonicza',
          'krk-barbakan-florianska',
          'krk-czartoryski',
          'cracov-museo-nazionale',
        ]
      },
      {
        id: 'krk-wawel',
        title: 'Collina del Wawel e Stradom',
        subtitle: 'Sede della monarchia e pantheon nazionale sulla Vistola',
        description:
          'Lo sperone calcareo che domina la Vistola racchiude il Castello Reale, la Cattedrale delle incoronazioni e ai suoi piedi il complesso bernardino di Stradom.',
        placeIds: ['krk-wawel', 'krk-cattedrale-wawel', 'krk-bernardini-wawel']
      },
      {
        id: 'krk-kazimierz',
        title: 'Kazimierz — Quartiere Ebraico e Città Antica',
        subtitle: 'Antica città autonoma fondata nel 1335 e cuore della memoria ebraica',
        description:
          'Fondata da Casimiro il Grande su un’isola della Vistola, Kazimierz accolse dal 1495 la comunità ebraica di Cracovia, conservando la Sinagoga Vecchia, la Sinagoga e il Cimitero Remuh e le vie storiche intorno a Ulica Szeroka.',
        placeIds: ['krk-kazimierz-sinagoga', 'krk-remuh']
      },
      {
        id: 'krk-podgorze-nowahuta',
        title: 'Podgórze, Nowa Huta e Tumulo di Kościuszko',
        subtitle: 'La riva destra della Vistola, il Novecento e i belvederi occidentali',
        description:
          'Oltre la Vistola si toccano le pagine più intense del XX secolo nella Fabbrica di Oskar Schindler e nella città pianificata di Nowa Huta, mentre a ovest il Tumulo di Kościuszko domina l’ansa del fiume.',
        placeIds: ['krk-fabbrica-schindler', 'krk-nowa-huta', 'krk-kopiec-kosciuszki']
      },
      {
        id: 'krk-dintorni',
        title: 'Dintorni immediati: Tyniec, Ojców e Wieliczka',
        subtitle: 'Abbazia benedettina sulla Vistola, carso giurassico e miniere di sale',
        description:
          'A meno di 25 km dal centro sorgono la millenaria abbazia di Tyniec sulla falesia della Vistola, le gole calcaree del Parco Nazionale di Ojców e le celebrazioni sotterranee di Wieliczka.',
        placeIds: ['krk-tyniec', 'ojcow-parco-nazionale', 'wieliczka-miniera']
      }
    ]
  },

  breslavia: {
    zones: [
      {
        id: 'wro-rynek',
        title: 'Centro Storico, Rynek e Chiese Gotiche',
        subtitle: 'La piazza mercantile tardomedievale, i grandi templi e il Museo dell’Architettura',
        description:
          'Attorno all’isolato monumentale del Municipio Vecchio sorgono le case patrizie policrome, le alte chiese gotiche di Sant’Elisabetta e Santa Maria Maddalena (Ponte dei Penitenti), l’ex convento bernardino e la stazione ottocentesca.',
        placeIds: [
          'wro-rynek',
          'wro-ratusz',
          'wro-gnomi-di-breslavia',
          'bresla-chiesa-di-sant-elisabetta',
          'bresla-chiesa-di-santa-maria-maddalena',
          'wro-chiesa-san-bernardino-museo-architettura',
          'wro-sky-tower-stazione',
        ]
      },
      {
        id: 'wro-ostrow-tumski',
        title: 'Ostrów Tumski e le Isole dell’Oder',
        subtitle: 'L’antico arcipelago della cattedrale illuminato dai lampioni a gas',
        description:
          'Nucleo primigenio della città tra i ponti e i boulevard fluviali sull’Oder: Cattedrale di San Giovanni Battista, Collegiata della Santa Croce a due piani e chiesa dei Santi Giacomo e Vincenzo.',
        placeIds: [
          'wro-ostrow-tumski',
          'bresla-cattedrale-di-san-giovanni-battista',
          'wro-chiesa-santa-croce',
          'wro-chiesa-santi-giacomo-vincenzo',
          'bresla-isole-dell-oder-e-bulwary',
          'bresla-ponte-grunwaldzki',
        ]
      },
      {
        id: 'wro-universita-cultura',
        title: 'Università Barocca, Ossolineum e Musei Storici',
        subtitle: 'I grandi palazzi gesuitici, il Panorama di Racławice e la memoria ebraica',
        description:
          'Lungo la riva meridionale dell’Oder si allineano l’Università con l’Aula Leopoldina, l’Ossolineum, il Museo Nazionale, la rotonda del Panorama di Racławice, il Quartiere dei Quattro Templi, l’Antico Cimitero Ebraico e Hydropolis.',
        placeIds: [
          'bresla-universita-di-breslavia',
          'wro-aula-leopoldina',
          'bresla-ossolineum',
          'wro-panorama-raclawice',
          'bresla-museo-nazionale',
          'wro-quattro-templi',
          'bresla-antico-cimitero-ebraico',
          'bresla-hydropolis',
        ]
      },
      {
        id: 'wro-centenario',
        title: 'Complesso del Centenario, Parco Szczytnicki e Zoo',
        subtitle: 'Architettura protomodernista UNESCO, arte contemporanea e spazi naturali',
        description:
          'Sulla grande isola verde a est del centro si incontrano il capolavoro in cemento armato di Max Berg (1913), il Padiglione delle Quattro Cupole, la Fontana Multimediale, il Giardino Giapponese e lo Zoo con l’Afrykarium.',
        placeIds: [
          'wro-hala-stulecia',
          'wro-museo-arte-contemporanea',
          'bresla-fontana-multimediale',
          'wro-parco-szczytnicki',
          'bresla-giardino-giapponese',
          'bresla-zoo-di-breslavia',
          'bresla-afrykarium',
        ]
      }
    ]
  },

  wieliczka: {
    geography:
      'Ai piedi dei contrafforti carpatici tra la valle della Vistola e le colline precarpatiche, da 13 km a sud-est di Cracovia fino ai boschi di Kalwaria Zebrzydowska e alle saline di Bochnia.',
    distinctiveTraitsExtra: [
      'Cappella sotterranea di Santa Kinga a 101 metri di profondità con lampadari di cristalli di sale e sculture bibliche.',
      'Integrazione UNESCO con l’antichissima miniera gemella di Bochnia, Kalwaria Zebrzydowska e il borgo ligneo di Lanckorona.'
    ],
    zones: [
      {
        id: 'wie-saline',
        title: 'Saline Reali di Wieliczka e Bochnia',
        subtitle: 'Miniere sotterranee UNESCO, castello e basilica storica',
        description: 'I due storici poli estrattivi del salgemma reale insieme al Castello delle Saline e ai monumenti cittadini.',
        placeIds: [
          'wieliczka-miniera',
          'wielic-cappella-di-santa-kinga',
          'wielic-castello-di-wieliczka',
          'wielic-miniera-di-sale-di-bochnia',
          'wielic-basilica-di-san-nicola-bochnia',
        ]
      },
      {
        id: 'wie-kalwaria-lanckorona',
        title: 'Kalwaria Zebrzydowska e Lanckorona',
        subtitle: 'Il Sacro Monte UNESCO e il borgo ottocentesco in legno',
        description: 'I sentieri delle quarantadue cappelle manieriste dei Bernardini e il vicino villaggio montano di Lanckorona.',
        placeIds: [
          'kalwaria-zebrzydowska',
          'wielic-kalwaria-zebrzydowska-monastero-dei-berna',
          'cracovia-lanckorona-borgo',
        ]
      }
    ]
  },

  oswiecim: {
    geography:
      'Nell’estremo lembo occidentale della Piccola Polonia tra i fiumi Soła e Vistola, circa 60 km a ovest di Cracovia e a ridosso dell’Alta Slesia e delle colline di Wadowice.',
    distinctiveTraitsExtra: [
      'Conservazione integrale dei blocchi in mattoni di Auschwitz I e dell’immensa spianata ferroviaria di Auschwitz II-Birkenau.',
      'Vicinanza alla cittadina di Wadowice sulle colline dei Piccoli Beschidi, luogo natale di Papa Giovanni Paolo II.'
    ],
    zones: [
      {
        id: 'osw-memoriale',
        title: 'Memoriale di Auschwitz-Birkenau e Centro Ebraico di Oświęcim',
        subtitle: 'I luoghi della memoria del XX secolo e della comunità prebellica',
        description: 'Il Museo Statale di Auschwitz-Birkenau insieme alla sinagoga superstite e al Museo Ebraico di Oświęcim.',
        placeIds: ['auschwitz-memoriale', 'oswiec-oswiecim-museo-ebraico']
      },
      {
        id: 'osw-wadowice',
        title: 'Wadowice e Valle della Skawa',
        subtitle: 'Piazza storica e memorie di Karol Wojtyła',
        description: 'La Basilica della Presentazione e il percorso biografico nella casa natale su Piazza Giovanni Paolo II.',
        placeIds: ['oswiec-wadowice-basilica-della-presentazione', 'oswiec-wadowice-casa-natale-di-karol-wojtyla']
      }
    ]
  },

  zakopane: {
    geography:
      'Nella conca montana del Podhale ai piedi del versante settentrionale degli Alti Tatra (830–1.000 m s.l.m.), circa 110 km a sud di Cracovia lungo il torrente Zakopianka.',
    distinctiveTraitsExtra: [
      'Cimitero storico di Pęksowy Brzyzek con monumenti funebri intagliati nel legno e nel ferro battuto dai principali artisti polacchi.',
      'Cultura vivente dei montanari Górale tra musica d’archi podhalana, pastorizia d’alpeggio e produzione dell’oscypek.'
    ],
    zones: [
      {
        id: 'zak-citta',
        title: 'Zakopane: Architettura Lignea, Krupówki e Santuario',
        subtitle: 'Lo Stile di Zakopane, i musei montani e la cresta di Gubałówka',
        description: 'Il centro pedonale, le storiche ville lignee, il Museo dei Tatra, il Santuario di Krzeptówki e il belvedere della funicolare.',
        placeIds: [
          'zakopane-stile-legno',
          'zakopa-zakopane-krupowki',
          'zakopa-zakopane-museo-dei-tatra',
          'zakopa-zakopane-gubalowka',
          'zakopa-zakopane-santuario-di-fatima',
        ]
      },
      {
        id: 'zak-tatra',
        title: 'Parco Nazionale dei Tatra: Morskie Oko e Valli Alpine',
        subtitle: 'I laghi glaciali e le gole calcaree del massiccio',
        description: 'Il celebre specchio glaciale di Morskie Oko ai piedi del Rysy e la spettacolare gola carsica di Dolina Kościeliska.',
        placeIds: ['tatra-morskie-oko', 'zakopa-zakopane-dolina-koscieliska']
      }
    ]
  },

  tarnow: {
    geography:
      'Nell’avampaese carpatico lungo il fiume Biała e i primi rilievi del Pogórze Ciężkowickie, circa 80 km a est di Cracovia sulla rotta storica verso i Beschidi e Sandomierz.',
    historyIntroExtra: [
      'Dopo le spartizioni austriache del 1772, Tarnów visse una forte espansione ferroviaria e commerciale, diventando prima del 1939 uno dei centri ebraici più vivaci della Galizia (come testimonia la sopravvissuta Bima della Vecchia Sinagoga).',
      'La posizione strategica consente di abbracciare sia il patrimonio rurale del Powiśle — dal villaggio dipinto di Zalipie alle chiese gotiche lignee UNESCO — sia città storiche reali come Biecz ("Piccola Cracovia") e Nowy Sącz.'
    ],
    distinctiveTraitsExtra: [
      'La Bima isolata della Sinagoga Vecchia a Tarnów, suggestivo monumento commemorativo sotto un baldacchino in ferro battuto.',
      'Unica concentrazione d’arte popolare vivente tra le case dipinte a fiori di Zalipie e il grande Skansen di Nowy Sącz.'
    ],
    zones: [
      {
        id: 'tar-centro',
        title: 'Tarnów: Rynek Rinascimentale e Memoria Storica',
        subtitle: 'Il municipio con attico, la Cattedrale, la Bima e la cultura rom',
        description: 'Il nucleo storico di Tarnów tra palazzi rinascimentali, memorie ebraiche e Museo Etnografico.',
        placeIds: [
          'tarnow-tarnow-centro-storico-e-rynek',
          'tarnow-tarnow-cattedrale',
          'tarnow-tarnow-sinagoga-bima',
          'tarnow-tarnow-museo-etnografico',
        ]
      },
      {
        id: 'tar-patrimonio',
        title: 'Zalipie, Biecz, Nowy Sącz e Chiese in Legno UNESCO',
        subtitle: 'I borghi dipinti, le cittadelle regie carpatiche e l’architettura sacra lignea',
        description: 'Itinerario tra il villaggio dipinto di Zalipie, Biecz, Nowy Sącz con il suo Skansen e le chiese lignee tardogotiche della Piccola Polonia.',
        placeIds: [
          'tarnow-zalipie-villaggio-dipinto',
          'tarnow-biecz-citta-regia',
          'malopolska-chiese-legno',
          'tarnow-nowy-sacz-piazza-del-mercato',
          'tarnow-nowy-sacz-museo-della-terra-di-sacz',
          'tarnow-nowy-sacz-sadecki-park-etnograficzny',
        ]
      }
    ]
  },

  swidnica: {
    geography:
      'Nella fertile pianura pre-sudetica della Bassa Slesia centrale lungo il fiume Bystrzyca, 55 km a sud-ovest di Breslavia con sullo sfondo le cime dei Monti Sowie.',
    distinctiveTraitsExtra: [
      'Il Rynek circondato da palazzetti barocchi e dall’antica Torre Civica restaurata al centro dell’isolato mercantile.',
      'Il Museo delle Antiche Mercanzie (Dawne Kupiectwo) che ricostruisce botteghe e farmacie storiche della Slesia.'
    ],
    zones: [
      {
        id: 'swi-pace',
        title: 'Chiesa della Pace UNESCO e Complesso Luterano',
        subtitle: 'Il più grande tempio religioso a graticcio d’Europa (1657)',
        description: 'La monumentale chiesa in legno, paglia e argilla sul Plac Pokoju con i cimiteri storici e le sale barocche.',
        placeIds: ['swidnica-chiesa-pace']
      },
      {
        id: 'swi-centro',
        title: 'Cattedrale Gotica, Rynek e Città Murata',
        subtitle: 'Dal campanile più alto della Slesia alle antiche botteghe sul Rynek',
        description: 'La Piazza del Mercato, il Museo delle Antiche Mercanzie, la Torre del Municipio, la Cattedrale e i parchi sulle antiche mura.',
        placeIds: [
          'swidni-cattedrale-dei-santi-stanislao-e-vencesla',
          'swidni-piazza-del-mercato',
          'swidni-torre-del-municipio',
          'swidni-museo-delle-antiche-mercanzie',
          'swidni-mura-e-vestigia-urbane',
          'swidni-parco-centrale',
        ]
      }
    ]
  },

  walbrzych: {
    geography:
      'Incastonata in una verde conca mineraria dei Sudeti centrali lungo i Monti Wałbrzyskie, a 70 km a sud-ovest di Breslavia.',
    historyIntroExtra: [
      'Oltre all’epopea del carbone che trasformò il borgo ottocentesco di Waldenburg e portò alla fioritura industriale delle celebri manifatture di porcellana slesiana, i principi Hochberg von Pless lasciarono tra Książ e Lubiechów uno dei patrimoni residenziali e botanici più notevoli d’Europa.'
    ],
    distinctiveTraitsExtra: [
      'Stara Kopalnia: ex miniera di carbone Julia riconvertita in centro museale e culturale d’archeologia industriale.',
      'Museo della Porcellana ospitato nello storico Palazzo Albertich nel cuore della città.'
    ],
    zones: [
      {
        id: 'wal-ksiaz',
        title: 'Complesso di Książ e Palmiarnia di Lubiechów',
        subtitle: 'La residenza principesca sul canyon e le serre storiche',
        description: 'Il Castello monumentale con le terrazze e i sotterranei della Seconda guerra mondiale insieme alla serra esotica storica.',
        placeIds: ['ksiaz-castello', 'walbrz-palmiarnia']
      },
      {
        id: 'wal-citta',
        title: 'Wałbrzych: Vecchia Miniera e Porcellana Slesiana',
        subtitle: 'Archeologia industriale, palazzi borghesi e santuario mariano',
        description: 'Il polo industriale della Stara Kopalnia, il Museo della Porcellana e la chiesa parrocchiale neogotica.',
        placeIds: ['walbrz-vecchia-miniera-di-carbone', 'walbrz-museo-della-porcellana', 'walbrz-chiesa-di-nostra-signora-addolorata']
      }
    ]
  },

  'jelenia-gora': {
    geography:
      'Al centro dell’ampia conca omonima attraversata dal fiume Bóbr e cinta dai massicci dei Monti dei Giganti (Karkonosze), Monti Iser, Rudawy Janowickie e Monti Kaczawskie.',
    historyIntroExtra: [
      'Nel XIX secolo il re di Prussia Federico Guglielmo III e la grande aristocrazia berlinese scelsero la conca di Jelenia Góra come residenza estiva privilegiata, dando impulso a una rete unitaria di parchi paesaggistici progettati da Peter Joseph Lenné attorno a oltre trenta castelli e palazzi.'
    ],
    distinctiveTraitsExtra: [
      'Stazione termale di Cieplice Śląskie-Zdrój, la più antica della Polonia, attiva fin dal XIII secolo con sorgenti calde.',
      'Piazza del Mercato (Plac Ratuszowy) circondata da caratteristiche case porticate barocche e classicheggianti.'
    ],
    zones: [
      {
        id: 'jel-centro',
        title: 'Centro Storico di Jelenia Góra e Cieplice Termale',
        subtitle: 'La piazza porticata, le terme storiche e il Parco Norvegese',
        description: 'Il Municipio e le case mercantili, la Basilica dei Santi Erasmo e Pancrazio, il quartiere termale di Cieplice con Palazzo Schaffgotsch e i musei naturali.',
        placeIds: [
          'jeleni-piazza-del-mercato',
          'jeleni-municipio',
          'jeleni-basilica-dei-santi-erasmo-e-pancrazio',
          'jeleni-cieplice-quartiere-termale',
          'jeleni-palazzo-schaffgotsch',
          'jeleni-parco-norvegese',
          'jeleni-museo-di-storia-naturale',
          'jeleni-torre-del-castello',
        ]
      },
      {
        id: 'jel-valle',
        title: 'Valle dei Palazzi e dei Giardini e Karkonosze',
        subtitle: 'L’anello aristocratico ai piedi dei Monti dei Giganti',
        description: 'L’itinerario panoramico tra castelli e parchi romantici verso le dorsali alpine dei Monti dei Giganti.',
        placeIds: ['jeleni-valle-dei-palazzi-e-dei-giardini', 'karkonosze-parco']
      }
    ]
  },

  varsavia: {
    zones: [
      {
        id: 'waw-stare-miasto',
        title: 'Città Vecchia (Stare Miasto), Città Nuova e Castello Reale',
        subtitle: 'Il cuore ricostruito UNESCO sul crinale della Vistola',
        description:
          'Piazza del Castello, Colonna di Sigismondo, Cattedrale di San Giovanni, piazza del Mercato, fortificazioni del Barbacane e chiesa francescana della Città Nuova.',
        placeIds: [
          'waw-stare-miasto',
          'waw-castello-reale',
          'waw-cattedrale-san-giovanni',
          'waw-chiesa-francescani',
        ]
      },
      {
        id: 'waw-strada-reale',
        title: 'Strada Reale, Łazienki, Wilanów e Musei Centrali',
        subtitle: 'I grandi viali reali, le residenze dei sovrani e le pinacoteche nazionali',
        description:
          'Da Krakowskie Przedmieście con la Chiesa di Sant’Anna e il Museo Chopin fino alla Tomba del Milite Ignoto, Zachęta, Museo Nazionale, Parco Łazienki e Palazzo di Wilanów.',
        placeIds: [
          'waw-krakowskie-przedmiescie',
          'waw-chiesa-sant-anna',
          'waw-tomba-milite-giardino-sassone',
          'waw-museo-chopin',
          'waw-zacheta',
          'varsav-varsavia-museo-nazionale',
          'waw-lazienki',
          'waw-wilanow',
        ]
      },
      {
        id: 'waw-contemporanea',
        title: 'Memoria del Novecento, Vistola e Quartiere Praga',
        subtitle: 'Eredità ebraica, Insurrezione del 1944, grattacieli e riva destra',
        description:
          'Il Museo POLIN e lo storico Cimitero Ebraico di Okopowa, il Museo dell’Insurrezione, il Palazzo della Cultura, i Giardini Pensili BUW e il Centro Copernico di fronte al quartiere Praga.',
        placeIds: [
          'waw-polin',
          'varsav-varsavia-cimitero-ebraico-di-okopowa',
          'waw-insurrezione',
          'waw-palazzo-cultura',
          'waw-copernico-buw',
          'waw-praga',
        ]
      }
    ]
  },

  'zelazowa-wola': {
    geography:
      'Circa 50 km a ovest di Varsavia tra la pianura della Bzura, l’ampia foresta di Kampinos sull’antico alveo della Vistola e la confluenza fortificata con il fiume Narew a Modlin.',
    historyIntroExtra: [
      'A pochi chilometri a nord-est di Kampinos sorge la monumentale Fortezza di Modlin alla confluenza tra Vistola e Narew: concepita da Napoleone nel 1806 e ampliata dall’Impero russo nel XIX secolo, racchiude una delle caserme difensive continue più lunghe del mondo.'
    ],
    distinctiveTraitsExtra: [
      'Fortezza di Modlin con oltre 2 km di fronte bastionata e i celebri granai militari alla punta della confluenza fluviale.',
      'Chiesa fortificata rinascimentale di Brochów (a pochi km da Żelazowa Wola), dove Fryderyk Chopin fu battezzato nel 1810.'
    ],
    zones: [
      {
        id: 'zel-chopin',
        title: 'Żelazowa Wola: Casa Natale e Parco Botanico di Chopin',
        subtitle: 'Luoghi chopiniani sull’Utrata',
        description: 'La dépendance padronale dove nacque il compositore nel 1810, il museo moderno e il grande giardino.',
        placeIds: ['zelazo-zelazowa-wola-casa-natale-di-chopin', 'zelazo-zelazowa-wola-parco-e-giardino']
      },
      {
        id: 'zel-kampinos-modlin',
        title: 'Parco Nazionale di Kampinos e Fortezza di Modlin',
        subtitle: 'Dune continentali boscose e grande fortezza sulla Vistola',
        description: 'Le foreste e le zone umide di Kampinos insieme alla monumentale cittadella napoleonica e zarista di Modlin.',
        placeIds: ['kampinos-parco', 'zelazo-kampinos-sentieri-e-paludi', 'zelazo-modlin-fortezza', 'zelazo-modlin-fiumi-narew-e-bug']
      }
    ]
  },

  plock: {
    geography:
      'Sul ciglio dell’alta scarpata destra della Vistola (110 km a nord-ovest di Varsavia), estendendosi nell’itinerario regionale verso l’antica Masovia di Pułtusk, Czersk, Sierpc e i centri meridionali di Radom e Szydłowiec.',
    historyIntroExtra: [
      'Sede ducale dei Piast e prima diocesi della Masovia storica (1075), la regione conserva preziose vestigia romaniche a Czerwińsk sul fiume, rovine fortificate dei duchi a Czersk e vivaci piazze rinascimentali come Pułtusk e Szydłowiec, oltre al Museo dell’Arte Secessionista di Płock.'
    ],
    distinctiveTraitsExtra: [
      'Il più ricco Museo della Secessione (Art Nouveau) della Polonia nel palazzo cittadino del Museo Mazoviano a Płock.',
      'Complesso etnografico del Museo della Campagna Masoviana di Sierpc e santuario romanico di Czerwińsk sulla Vistola.'
    ],
    zones: [
      {
        id: 'plo-tumskie',
        title: 'Płock: Collina di Tumskie, Cattedrale e Lungofiume',
        subtitle: 'La cattedrale dei Piast e la collezione Art Nouveau sulla scarpata',
        description: 'Il nucleo monumentale sopra la Vistola con la Cattedrale, il Museo Mazoviano e il molo panoramico.',
        placeIds: ['plock-tumskie', 'plock-plock-cattedrale', 'plock-plock-museo-mazoviano', 'plock-plock-lungofiume']
      },
      {
        id: 'plo-masovia',
        title: 'Borghi e Fortezze della Masovia Storica',
        subtitle: 'Pułtusk, Czerwińsk, Czersk, Sierpc, Radom e Szydłowiec',
        description: 'Un percorso completo attraverso i borghi storici masoviani tra il Narew, la media Vistola e l’altopiano di Radom.',
        placeIds: [
          'plock-pultusk-piazza-castello',
          'plock-czerwinsk-basilica-dell-annunciazione',
          'plock-czersk-castello-dei-duchi-di-masovia',
          'plock-sierpc-museo-della-vita-rurale',
          'plock-szydlowiec-castello-municipio',
          'plock-radom-centro-storico',
          'plock-radom-museo-malczewski',
        ]
      }
    ]
  },

  danzica: {
    zones: [
      {
        id: 'gdn-principale',
        title: 'Città Principale (Główne Miasto), Musei e Conventi Gotici',
        subtitle: 'La Via Reale anseatica, i conventi mendicanti, l’ambra e Memling',
        description:
          'Da Ulica Długa e Fontana di Nettuno al Municipio e Corte di Artù, Via Mariacka, Basilica di Santa Maria, Gru sulla Motława, Museo dell’Ambra, Museo Nazionale (Giudizio di Memling), Domenicani e Francescani.',
        placeIds: [
          'gdn-dlugi-targ',
          'gdn-fontana-di-nettuno',
          'gdn-municipio-corte-artu',
          'gdn-mariacka-armeria',
          'gdn-santa-maria',
          'gdn-zuraw',
          'gdn-museo-ambra',
          'gdn-museo-nazionale-memling',
          'gdn-chiesa-san-nicola-domenicani',
          'gdn-chiesa-ss-trinita-francescani',
        ]
      },
      {
        id: 'gdn-cantieri',
        title: 'Città Vecchia, Cantieri Navali e Memoria del Novecento',
        subtitle: 'Da Santa Brigida e Westerplatte al Museo della Seconda Guerra Mondiale',
        description:
          'La Basilica di Santa Brigida con l’Altare d’Ambra, il Centro Europeo Solidarność davanti ai Cantieri Storici, il Museo della Seconda Guerra Mondiale e la penisola di Westerplatte.',
        placeIds: [
          'gdn-santa-brigida',
          'gdn-solidarnosc',
          'gdn-museo-seconda-guerra-mondiale',
          'gdn-westerplatte',
        ]
      },
      {
        id: 'gdn-oliwa-dintorni',
        title: 'Oliwa, Casciubia (Kartuzy) e Pelplin',
        subtitle: 'L’organo abbaziale di Oliwa, i laghi casciubi e la Bibbia di Gutenberg',
        description:
          'Il quartiere alberato della Cattedrale di Oliwa, le escursioni nella "Svizzera Casciuba" attorno alla certosa di Kartuzy e la monumentale abbazia cistercense di Pelplin.',
        placeIds: [
          'gdn-oliwa',
          'danzica-kartuzy-monastero-certosino',
          'danzica-kartuzy-laghi-di-kashubia',
          'danzica-pelplin-cattedrale-bibbia',
        ]
      }
    ]
  },

  malbork: {
    geography:
      'Sulla riva destra del fiume Nogat (braccio orientale del delta della Vistola) nella fertile pianura di Żuławy, circa 55 km a sud-est di Danzica e 35 km a nord-est di Gniew.',
    distinctiveTraitsExtra: [
      'Collezione museale ricchissima di sculture gotiche, armature medievali e manufatti storici in ambra baltica all’interno del Castello.',
      'Possibilità di abbinare la rocca capitale al castello fratello dell’Ordine Teutonico a Gniew lungo la Vistola.'
    ],
    zones: [
      {
        id: 'mal-castello',
        title: 'Complesso del Castello Teutonico e Riva del Nogat',
        subtitle: 'La fortezza capitale UNESCO, il museo e i panorami fluviali',
        description: 'Il Castello Alto, il Palazzo del Gran Maestro, le sale museali e la passeggiata panoramica lungo il fiume Nogat.',
        placeIds: ['malbork-castello', 'malbork-museo-del-castello', 'malbork-riva-del-nogat']
      },
      {
        id: 'mal-gniew',
        title: 'Gniew sulla Bassa Vistola',
        subtitle: 'Il castello quadrilatero teutonico e la piazza con portici',
        description: 'Escursione a sud-ovest fino alla poderosa fortezza medievale di Gniew su uno sperone sopra la Vistola.',
        placeIds: ['danzica-gniew-castello-teutonico']
      }
    ]
  },

  'sopot-gdynia': {
    geography:
      'Lungo il golfo occidentale di Danzica dalle spiagge termali di Sopot alla falesia di Orłowo e al porto di Gdynia, proseguendo lungo i 35 km della sottile Penisola di Hel fino al Baltico aperto.',
    historyIntroExtra: [
      'A partire dal 2026 Gdynia ha celebrato il centenario dei diritti cittadini (1926): i suoi viali bianchi dagli angoli arrotondati ("stile nave") costituiscono uno degli insiemi meglio preservati del modernismo d’anteguerra in Europa.'
    ],
    distinctiveTraitsExtra: [
      'Falesia argillosa di Klif Orłowski tra Sopot e Gdynia e le navi storiche ormeggiate sul molo di Gdynia (Dar Pomorza e ORP Błyskawica).',
      'Penisola sabbiosa di Hel, lingua di terra di appena 150–300 metri nel tratto iniziale con pinete, fari e antiche batterie costiere.'
    ],
    zones: [
      {
        id: 'sop-costa',
        title: 'Sopot e Gdynia: Litorale e Modernismo Baltico',
        subtitle: 'Molo in legno, ville storiche, porto e Museo dell’Emigrazione',
        description: 'Il molo, la Casa Storta e la memoria storica a Sopot insieme alla scogliera di Orłowo, la nave Dar Pomorza e il porto razionalista di Gdynia.',
        placeIds: [
          'sopot-molo-gdynia',
          'sopot-casa-storta',
          'sopot-casa-di-lech-walesa',
          'gdynia-orlowo-e-scogliera',
          'gdynia-nave-dar-pomorza',
          'gdynia-museo-dellemigrazione',
        ]
      },
      {
        id: 'sop-hel',
        title: 'Penisola e Faro di Hel',
        subtitle: 'La striscia di sabbia di 35 chilometri tra Baia di Puck e Mar Baltico',
        description: 'Escursione fino al borgo di pescatori, alle riserve costiere e allo storico faro all’estremità della penisola.',
        placeIds: ['sopot-gdynia-penisola-di-hel', 'sopot-gdynia-hel-faro']
      }
    ]
  },

  'leba-slowinski': {
    geography:
      'Sulla costa baltica centrale tra i cordoni dunali e i grandi laghi salmastri costieri di Łebsko e Gardno, circa 110 km a nord-ovest di Danzica.',
    historyIntroExtra: [
      'Tra le dune sopravvivono le testimonianze culturali dei pescatori protestanti Słowińcy, un antico gruppo slavo-pomerano la cui architettura a graticcio bicolore bianca e nera è oggi custodita nel museo etnografico all’aperto di Kluki.'
    ],
    distinctiveTraitsExtra: [
      'Faro storico di Czołpino in mattoni rossi nel settore occidentale meno battuto del Parco.',
      'Torri di osservazione ornitologica lungo le rive calme e ricche di canneti del Lago Łebsko.'
    ],
    zones: [
      {
        id: 'leb-dune',
        title: 'Dune mobili di Słowiński e Laghi Costieri',
        subtitle: 'La Duna Łącka, le foreste sommerse e il villaggio di Kluki',
        description: 'Il settore delle dune mobili accessibile da Rąbka presso Łeba e i percorsi naturalistici ed etnografici tra mare e laghi.',
        placeIds: ['slowinski-parco']
      }
    ]
  },

  poznan: {
    zones: [
      {
        id: 'poz-ostrow',
        title: 'Ostrów Tumski e Lago Malta',
        subtitle: 'La culla dello Stato polacco e gli spazi verdi orientali',
        description: 'L’isola della Cattedrale dei primi Piast con il centro Brama Poznania fino all’area naturalistica e ricreativa del Lago Malta.',
        placeIds: ['poznan-ostrow-tumski', 'poznan-poznan-lago-malta']
      },
      {
        id: 'poz-centro',
        title: 'Centro Storico: Rynek, Chiese, Castello e Musei',
        subtitle: 'Rinascimento, barocco, architettura imperiale e arte polacca ed europea',
        description:
          'Lo Stary Rynek con i capretti meccanici, la Fara barocca, i Francescani, il Castello Reale sulla Collina di Przemysł, il Museo del Croissant, il Castello Imperiale e il Museo Nazionale.',
        placeIds: [
          'poznan-stary-rynek',
          'poznan-fara',
          'poznan-chiesa-francescani',
          'poznan-castello-reale-przemysl',
          'poznan-poznan-museo-del-croissant',
          'poznan-poznan-castello-imperiale',
          'poznan-poznan-museo-nazionale',
          'poznan-museo-arti-applicate',
        ]
      },
      {
        id: 'poz-dintorni',
        title: 'Residenze Storiche, Parco Nazionale e Wolsztyn',
        subtitle: 'Kórnik, Rogalin, Puszczykowo e le locomotive a vapore',
        description:
          'Le dimore aristocratiche di Kórnik (con l’arboreto) e Rogalin (con le querce millenarie), il Parco Nazionale della Grande Polonia, il Museo Fiedler e il leggendario deposito ferroviario a vapore di Wolsztyn.',
        placeIds: [
          'poznan-kornik-castello',
          'poznan-kornik-arboretum',
          'poznan-kornik-lago-kornickie',
          'poznan-rogalin-palazzo-raczynski',
          'poznan-rogalin-galleria-e-querce',
          'poznan-parco-nazionale-wielkopolski',
          'poznan-puszczykowo-museo-arkady-fiedler',
          'poznan-wolsztyn-deposito-vapore',
        ]
      }
    ]
  },

  gniezno: {
    geography:
      'Nell’altopiano lacustre della Grande Polonia 50 km a est di Poznań, estendendosi nell’itinerario verso l’isola di Ostrów Lednicki e la storica città di Kalisz lungo la Prosna.',
    historyIntroExtra: [
      'Nel X secolo la regione costituì il triangolo di potere dei primi duchi Polani tra Poznań, Gniezno e l’isola fortificata di Ostrów Lednicki, dove i resti di un battistero palaziale testimoniano con ogni probabilità il luogo del Battesimo della Polonia nel 966.'
    ],
    distinctiveTraitsExtra: [
      'Museo delle Origini dello Stato Polacco a Gniezno sul Lago Jelonek e Riserva di Ostrów Lednicki.',
      'L’antica città di Kalisz a sud, con il centro storico sulla Prosna e una delle più belle collezioni di arte sacra della Grande Polonia.'
    ],
    zones: [
      {
        id: 'gni-collina',
        title: 'Gniezno e Ostrów Lednicki: Origini della Polonia',
        subtitle: 'La Cattedrale, le Porte Romaniche e l’Isola dei Piast',
        description: 'La Collina di Lech con la Cattedrale Primaziale, le Porte di bronzo del XII secolo, il Museo Storico e l’isola di Ostrów Lednicki.',
        placeIds: [
          'gniezno-cattedrale',
          'gniezn-gniezno-porta-di-gniezno',
          'gniezn-gniezno-museo-delle-origini-dello-stato-p',
          'gniezno-lednica-isola-piast',
        ]
      },
      {
        id: 'gni-kalisz',
        title: 'Kalisz: La Città più Antica sul Fiume Prosna',
        subtitle: 'Rynek storico e Basilica di San Nicola',
        description: 'Il centro storico della storica città meridionale della Grande Polonia legata alle più antiche rotte dell’ambra.',
        placeIds: ['gniezn-kalisz-centro-storico-e-rynek', 'gniezn-kalisz-chiesa-di-san-nicola']
      }
    ]
  },

  torun: {
    distinctiveTraitsExtra: [
      'Il profilo monumentale sulla Vistola osservabile dal belvedere sulla riva sinistra presso Kępa Bazarowa.',
      'Ricca corona storica della Terra di Chełmno attorno alla città: Chełmno, i granai di Grudziądz, Golub-Dobrzyń e le tężnie di Ciechocinek.'
    ],
    zones: [
      {
        id: 'tor-medievale',
        title: 'Complesso Medievale UNESCO e Memorie Copernicane',
        subtitle: 'Municipio, Cattedrale, Casa di Copernico e lungofiume sulla Vistola',
        description:
          'La Città Vecchia e Città Nuova gotiche, il Municipio Vecchio, la Cattedrale dei Santi Giovanni, la chiesa francescana della Vergine Maria, la Casa di Copernico, i musei del pan di zenzero e i bastioni sulla Vistola.',
        placeIds: [
          'torun-citta-medievale',
          'torun-ratusz-museo',
          'torun-torun-casa-di-copernico',
          'torun-torun-cattedrale-di-san-giovanni',
          'torun-chiesa-vergine-maria-francescani',
          'torun-torun-museo-del-pan-di-zenzero',
          'torun-torun-fiume-vistola',
        ]
      },
      {
        id: 'tor-chelmno-grudziadz',
        title: 'Terra di Chełmno, Golub-Dobrzyń e Terme di Ciechocinek',
        subtitle: 'Cittadelle sulla Vistola, castelli teutonici e torri saline in legno',
        description:
          'Le mura trecentesche di Chełmno, i celebri granai fortificati di Grudziądz, il castello di Golub-Dobrzyń e le monumentali tężnie termali di Ciechocinek.',
        placeIds: [
          'torun-chelmno-centro-medievale-e-mura',
          'torun-chelmno-chiesa-dellassunzione',
          'torun-chelmno-parco',
          'torun-grudziadz-granai-e-fortificazioni',
          'torun-golub-dobrzyn-castello',
          'torun-ciechocinek-torri-graduate',
          'torun-ciechocinek-parco-termale',
          'torun-ciechocinek-fontana-grzybek',
        ]
      }
    ]
  },

  bydgoszcz: {
    distinctiveTraitsExtra: [
      'Scultura in equilibrio "Attraversando il fiume" sospesa sopra le acque della Brda dal 2004.',
      'Vicinanza alle storiche terme saline di Inowrocław con il Parco Solankowy e le torri di evaporazione in legno.'
    ],
    zones: [
      {
        id: 'byd-centro',
        title: 'Bydgoszcz: Isola dei Mulini, Canale e Granai sulla Brda',
        subtitle: 'Il cuore fluviale ottocentesco e i musei cittadini',
        description: 'Wyspa Młyńska, il sistema di chiuse e canali, gli storici granai a graticcio, la Cattedrale sul fiume e il Museo del Sapone.',
        placeIds: [
          'bydgoszcz-isola-mulini',
          'bydgos-bydgoszcz-canale-della-brda',
          'bydgos-bydgoszcz-granai-sul-fiume',
          'bydgos-bydgoszcz-cattedrale',
          'bydgos-bydgoszcz-museo-della-soap-e-della-storia',
        ]
      },
      {
        id: 'byd-inowroclaw',
        title: 'Terme della Cuiavia a Inowrocław',
        subtitle: 'Le tężnie saline nel Parco Termale',
        description: 'Storica località curativa a sud di Bydgoszcz nota per i grandi impianti in legno di aerosol marino naturale.',
        placeIds: ['bydgoszcz-inowroclaw-terme']
      }
    ]
  },

  biskupin: {
    geography:
      'Nella regione lacustre storica di Pałuki sulle rive del Lago Biskupińskie, lungo la direttrice che da Żnin e Wenecja prosegue fino ai laghi di Chodzież nella Grande Polonia settentrionale.',
    historyIntroExtra: [
      'L’eccezionale stato di conservazione dei pali di quercia permise agli archeologi dell’Università di Poznań di ricostruire fedelmente un insediamento protostorico del VIII–VII secolo a.C., reso ancora più vivo dal collegamento ferroviario ottocentesco a scartamento ridotto di Żnin.'
    ],
    distinctiveTraitsExtra: [
      'Castello in rovina del XIV secolo e Museo della Ferrovia a Scartamento Ridotto nella vicina Wenecja.',
      'Parco di archeologia sperimentale con abitazioni dell’Età della Pietra e dell’Alto Medioevo.'
    ],
    zones: [
      {
        id: 'bis-riserva',
        title: 'Riserva Archeologica di Biskupin, Żnin e Pałuki',
        subtitle: 'Il villaggio dell’Età del Ferro, il trenino storico e i laghi',
        description: 'Il sito palafitticolo-fortificato lusaziano, il Museo Archeologico, lo storico scartamento ridotto di Żnin e l’area lacustre di Chodzież.',
        placeIds: [
          'biskupin-riserva',
          'biskup-biskupin-museo-archeologico',
          'biskup-znin-ferrovia-a-scartamento-ridotto',
          'biskup-chodziez-lago-chodzieskie',
        ]
      }
    ]
  },

  olsztyn: {
    distinctiveTraitsExtra: [
      'Il grandioso Castello Vescovile di Lidzbark Warmiński a nord, capolavoro assoluto del gotico baltico dove visse anche Copernico.',
      'Lo storico Canale di Elbląg a ovest, celebre per il sistema unico al mondo di piani inclinati su rotaia che trainano le imbarcazioni sull’erba.'
    ],
    zones: [
      {
        id: 'ols-centro',
        title: 'Olsztyn: Castello del Capitolo, Cattedrale e Lago Ukiel',
        subtitle: 'Le memorie copernicane e le passeggiate lacustri urbane',
        description: 'Il castello gotico sul fiume Łyna con la tavola astronomica, la Cattedrale gotica di San Giacomo e il lungolago attrezzato di Ukiel.',
        placeIds: ['olsztyn-castello', 'olsztyn-cattedrale-di-san-giacomo', 'olsztyn-lago-ukiel']
      },
      {
        id: 'ols-varmia',
        title: 'Varmia Storica: Lidzbark Warmiński, Elbląg e il Canale',
        subtitle: 'La corte vescovile gotica e l’ingegneria idraulica storica',
        description: 'Il maestoso Castello dei Vescovi di Varmia a Lidzbark e l’antico centro anseatico di Elbląg con il celebre canale navigabile su piani inclinati.',
        placeIds: ['olsztyn-lidzbark-warminski-castello', 'olsztyn-elblag-centro-storico', 'olsztyn-elblag-canale-di-elblag']
      }
    ]
  },

  'masuria-laghi': {
    geography:
      'Tra i grandi bacini glaciali dei laghi Mamry, Niegocin, Czos e Śniardwy nella Masuria centro-orientale, fino ai borghi medievali vescovili sul confine con la Varmia.',
    historyIntroExtra: [
      'Accanto alle memorie ottocentesche della Fortezza prussiana di Boyen a Giżycko e alla rete di chiuse e ponti girevoli ottocenteschi, la Masuria custodisce i resti imponenti del quartier generale militare di Hitler (Wilczy Szaniec) nella foresta di Gierłoż e i castelli gotici di Kętrzyn e Reszel.'
    ],
    distinctiveTraitsExtra: [
      'Ponte girevole manuale del XIX secolo sul Canale Łuczański a Giżycko, azionato da un solo operatore.',
      'Il borgo medievale di Reszel, membro di Cittaslow con ponte gotico e castello dei Vescovi di Varmia.'
    ],
    zones: [
      {
        id: 'mas-laghi',
        title: 'Circuito dei Grandi Laghi: Mikołajki, Giżycko e Mrągowo',
        subtitle: 'Vela, Fortezza Boyen, ponte girevole e laghi glaciali',
        description: 'Le grandi vie d’acqua tra Śniardwy, Mikołajskie, Niegocin e Czos con i monumenti ottocenteschi.',
        placeIds: [
          'masuria-grandi-laghi',
          'masuria-mikolajki-lago-mikolajskie',
          'masuria-gizycko-lago-niegocin',
          'masuria-gizycko-fortezza-di-boyen',
          'masuria-gizycko-ponte-rotante',
          'masuria-mragowo-lago-czos',
          'masuria-mragowo-anfiteatro',
        ]
      },
      {
        id: 'mas-storia',
        title: 'Boschi di Gierłoż, Kętrzyn e Borgo Gotico di Reszel',
        subtitle: 'I castelli della frontiera storica e la Tana del Lupo',
        description: 'Dal complesso bunker di Wilczy Szaniec nella foresta al castello teutonico di Kętrzyn e all’antico borgo vescovile di Reszel.',
        placeIds: ['masuria-ketrzyn-wilczy-szaniec', 'masuria-ketrzyn-castello', 'olsztyn-reszel-borgo-castello']
      }
    ]
  },

  frombork: {
    geography:
      'Sulla riva della Laguna della Vistola nell’estremo nord-ovest della Varmia, protetta dal mare aperto dal cordone della Penisola della Vistola.',
    historyIntroExtra: [
      'Oltre alla Cattedrale gotica e alla Torre canonica sulla Collina fortificata, Frombork conserva ai piedi delle mura il raro complesso tre-quattrocentesco dell’Ospedale di Santo Spirito, oggi museo di storia della medicina con giardino delle erbe officinali.'
    ],
    distinctiveTraitsExtra: [
      'Antico Ospedale di Santo Spirito con la cappella di Sant’Anna affrescata e il Giardino delle Erbe Mediche.',
      'Torre dell’Acqua cinquecentesca con pendolo di Foucault e vista sulle acque calme della Laguna della Vistola.'
    ],
    zones: [
      {
        id: 'fro-collina',
        title: 'Collina della Cattedrale e Città di Copernico',
        subtitle: 'Cattedrale dell’Assunta, Torre di Copernico, Planetario e Ospedale Storico',
        description: 'Tutto il complesso monumentale di Frombork dedicato al grande astronomo e all’antico Capitolo di Varmia.',
        placeIds: ['frombork-cattedrale', 'frombork-museo-di-copernico', 'frombork-torre-copernico-ospedale']
      }
    ]
  },

  bialystok: {
    distinctiveTraitsExtra: [
      'Monastero ortodosso dell’Annunciazione e Museo delle Icone nella vicina Supraśl, immersa nella Foresta di Knyszyn.',
      'Antico villaggio tataro di Kruszyniany lungo il confine orientale, con moschea lignea del XVIII secolo e cimitero mizar.'
    ],
    zones: [
      {
        id: 'bia-centro',
        title: 'Białystok: Palazzo e Giardini Branicki e Centro Storico',
        subtitle: 'La "Versailles della Podlachia", la Cattedrale e i musei regionali',
        description: 'Il grandioso complesso barocco del Palazzo Branicki con i parterres alla francese, il Museo Storico-Podlasie e il centro cittadino.',
        placeIds: [
          'bialystok-palazzo-branicki',
          'bialys-bialystok-giardini-branicki',
          'bialys-bialystok-cattedrale',
          'bialys-bialystok-museo-podlaskie',
        ]
      },
      {
        id: 'bia-dintorni',
        title: 'Supraśl, Foresta di Knyszyn e Moschea di Kruszyniany',
        subtitle: 'Spiritualità ortodossa e patrimonio islamico tataro di confine',
        description: 'La lavra di Supraśl con il Museo delle Icone e la storica moschea lignea tatara di Kruszyniany al confine bielorusso.',
        placeIds: [
          'bialys-suprasl-monastero-dell-annunciazione',
          'bialys-suprasl-museo-delle-icone',
          'bialys-suprasl-foresta-di-knyszyn',
          'bialystok-kruszyniany-moschea-tatara',
        ]
      }
    ]
  },

  bialowieza: {
    geography:
      'Al confine orientale polacco-bielorusso nel cuore della Foresta di Białowieża tra Hajnówka e il fiume Narewka, circa 90 km a sud-est di Białystok.',
    historyIntroExtra: [
      'Nel XIX secolo gli zar russi vi edificarono una residenza imperiale di caccia circondata dal grande parco all’inglese sulla Narewka; dopo il 1945 il sito divenne centro mondiale di biologia forestale e conservazione del bisonte europeo.'
    ],
    distinctiveTraitsExtra: [
      'Cattedrale ortodossa della Santissima Trinità a Hajnówka ("Porta della Foresta") con architettura contemporanea a volte paraboliche.',
      'Passerella didattica "Żebra Żubra" attraverso boschi umidi di ontani e querce fino alla Riserva Dimostrativa.'
    ],
    zones: [
      {
        id: 'blw-parco',
        title: 'Parco Nazionale di Białowieża, Bisonti e Hajnówka',
        subtitle: 'Foresta vergine UNESCO, Parco del Palazzo dello Zar e Porta della Puszcza',
        description: 'Tutti i settori naturalistici e storici del complesso forestale di Białowieża e della vicina Hajnówka.',
        placeIds: [
          'bialowieza-foresta',
          'bialow-bialowieza-parco-nazionale',
          'bialow-bialowieza-riserva-dei-bisonti',
          'bialow-bialowieza-palazzo-dello-zar',
          'bialow-hajnowka-brama-puszczy',
        ]
      }
    ]
  },

  biebrza: {
    geography:
      'Nella vasta conca alluvionale del fiume Biebrza a nord-ovest di Białystok, tra le fortificazioni ottocentesche di Osowiec, Goniądz e il bacino della Palude Rossa.',
    historyIntroExtra: [
      'Tra il 1882 e il 1914 l’Impero russo eresse allo stretto di Osowiec una possente fortezza a guardia del passaggio sulla Biebrza, rimasta celebre nella Prima guerra mondiale per la disperata difesa del 1915 prima di essere integrata nel parco nazionale.'
    ],
    distinctiveTraitsExtra: [
      'Passerelle panoramiche in legno sopra le torbiere dell’imponente riserva Czerwone Bagno presso Osowiec.',
      'Carska Droga (Strada degli Zar), leggendario asse boschivo dove al tramonto si osservano alci allo stato libero.'
    ],
    zones: [
      {
        id: 'bie-valle',
        title: 'Valle della Biebrza e Fortezza di Osowiec',
        subtitle: 'Torbiere, torri ornitologiche e bastioni zaristi fra le paludi',
        description: 'Il cuore naturalistico del più grande parco nazionale polacco insieme alle rovine storiche della Fortezza di Osowiec.',
        placeIds: ['biebrza-parco', 'biebrza-osowiec-fortezza-paludi']
      }
    ]
  },

  tykocin: {
    geography:
      'Lungo il medio corso del fiume Narew 30 km a ovest di Białystok, estendendo il percorso verso sud fino all’antica capitale storica della Podlachia a Drohiczyn sull’alta ansa del fiume Bug.',
    historyIntroExtra: [
      'Sul lato opposto del Narew sorge il ricostruito Castello di Tykocin (residenza di Sigismondo II Augusto), mentre più a sud lungo il Bug l’antica Drohiczyn custodisce cattedrali barocche, conventi e panorami mozzafiato dalla Collina del Castello.'
    ],
    distinctiveTraitsExtra: [
      'Piazza Czarnieckiego barocca con le due chiese-torri e il monumento settecentesco all’etmano Stefan Czarniecki.',
      'Drohiczyn sull’alta scarpata del Bug, già luogo dell’incoronazione del principe ruteno Daniele di Galizia nel 1253.'
    ],
    zones: [
      {
        id: 'tyk-centro',
        title: 'Tykocin: Grande Sinagoga, Chiesa Barocca e Castello',
        subtitle: 'L’antico shtetl sul Narew e la rocca reale',
        description: 'La Sinagoga del 1642 nel quartiere Kaczorowo, la Chiesa della Trinità sulla piazza barocca e il Castello ricostruito.',
        placeIds: ['tykocin-sinagoga', 'tykoci-tykocin-chiesa-della-trinita', 'tykoci-tykocin-castello']
      },
      {
        id: 'tyk-drohiczyn',
        title: 'Drohiczyn sul Fiume Bug',
        subtitle: 'Antica capitale della Podlachia tra storia e paesaggio fluviale',
        description: 'La Cattedrale della Santissima Trinità e la panoramica Collina del Castello (Góra Zamkowa) sopra le anse del Bug.',
        placeIds: ['tykoci-drohiczyn-cattedrale-della-trinita', 'tykoci-drohiczyn-collina-del-castello']
      }
    ]
  },

  'augustow-suwalszczyzna': {
    geography:
      'Nell’estremo nord-est della Polonia tra i laghi di Augustów, il canale ottocentesco fino alla frontiera bielorussa e le colline moreniche glaciali attorno al Lago Wigry al confine con la Lituania.',
    historyIntroExtra: [
      'Nella seconda metà del Seicento re Giovanni II Casimiro donò la penisola sul Lago Wigry ai monaci eremiti camaldolesi, che trasformarono l’isola naturale in uno degli scenari monastici barocchi più suggestivi dell’intera Europa nord-orientale.'
    ],
    distinctiveTraitsExtra: [
      'Chiuse storiche manuali dell’Ottocento lungo il Canale di Augustów ancora in esercizio per canoe e battelli.',
      'Santuario mariano di Studzieniczna su una piccola isola collegata da una diga nella foresta di pini.'
    ],
    zones: [
      {
        id: 'aug-canale',
        title: 'Augustów: Il Canale Ottocentesco, i Laghi e la Foresta',
        subtitle: 'Vie d’acqua storiche, conche di navigazione e foreste di pini',
        description: 'Il celebre Canale di Augustów (1824–1839), le rive del Lago Necko e i sentieri nella Foresta di Augustów.',
        placeIds: ['august-augustow-canale-di-augustow', 'august-augustow-lago-necko', 'august-augustow-foresta-di-augustow']
      },
      {
        id: 'aug-wigry',
        title: 'Wigry: Eremo Camaldolese e Parco Nazionale',
        subtitle: 'Monastero barocco su penisola lacustre nella Suwalszczyzna',
        description: 'Il grande complesso conventuale con le celle dei monaci eremiti e la torre panoramica sopra i laghi glaciali.',
        placeIds: ['augustow-wigry-monastero-camaldolese']
      }
    ]
  },

  lublino: {
    distinctiveTraitsExtra: [
      'Rete di cantine mercantili e passaggi sotterranei storici che attraversano il sottosuolo dello Stare Miasto.',
      'Centro "Porta Grodzka — Teatro NN" impegnato nella conservazione della memoria ebraica dell’antica Città Ebraica di Podzamcze.'
    ],
    zones: [
      {
        id: 'lub-centro',
        title: 'Castello Reale, Città Vecchia e Conventi Mendicanti',
        subtitle: 'Affreschi del 1418, Rynek rinascimentale, Domenicani e Bernardini',
        description:
          'Il Castello con la Cappella della Santissima Trinità e il dipinto dell’Unione di Lublino di Matejko, la Porta di Cracovia, la Cattedrale di San Giovanni, la Basilica dei Domenicani e la chiesa dei Bernardini.',
        placeIds: [
          'lublino-castello-trinita',
          'lublin-lublino-cappella-della-santissima-trinita',
          'lublino-museo-nazionale-unione',
          'lublin-lublino-centro-storico-e-porta-di-cracovi',
          'lublin-lublino-cattedrale-di-san-giovanni',
          'lublino-basilica-domenicani',
          'lublino-chiesa-bernardini',
        ]
      },
      {
        id: 'lub-memoria-skansen',
        title: 'Majdanek e Museo della Vita Rurale del Lubelskie',
        subtitle: 'Memoria della Shoah alle porte della città e architettura rurale',
        description: 'L’ex campo di concentramento e sterminio di Majdanek a sud-est e il grande skansen tradizionale nella valle della Czechówka.',
        placeIds: ['lublino-majdanek', 'lublin-lublino-museo-della-vita-rurale']
      }
    ]
  },

  zamosc: {
    geography:
      'Nella pianura del Roztocze settentrionale 90 km a sud-est di Lublino, allargandosi ai borghi storici vicini di Szczebrzeszyn e Krasnystaw lungo la valle del Wieprz.',
    historyIntroExtra: [
      'Resistendo vittoriosamente agli assedi dei cosacchi di Chmel’nyc’kyj (1648) e degli svedesi (1656), la fortezza di Zamość divenne nell’Ottocento baluardo dell’Insurrezione di Novembre (1830) e oggi tutela uno dei complessi urbanistici cinquecenteschi più integri d’Europa.'
    ],
    distinctiveTraitsExtra: [
      'Sinagoga tardorinascimentale del 1610–1620 restaurata con eccezionali stucchi alle volte e centro museale multiculturale.',
      'Vicino borgo di Szczebrzeszyn sulle porte del Parco Nazionale del Roztocze, celebre anche in tutta la Polonia per il monumento allo scarabeo dello scioglilingua.'
    ],
    zones: [
      {
        id: 'zam-citta',
        title: 'Zamość: Città Ideale UNESCO, Municipio e Fortezza',
        subtitle: 'Il capolavoro di Bernardo Morando con bastioni, chiese e Sinagoga',
        description:
          'Il Rynek Wielki con le Case Armene e il Municipio a grande scala esterna, la Chiesa dei Francescani, la Sinagoga e le mura pentagonali.',
        placeIds: [
          'zamosc-citta-ideale',
          'zamosc-zamosc-municipio',
          'zamosc-chiesa-francescani',
          'zamosc-zamosc-sinagoga',
          'zamosc-zamosc-fortezza',
        ]
      },
      {
        id: 'zam-roztocze',
        title: 'Roztocze e Dintorni: Szczebrzeszyn, Krasnystaw e Krasne',
        subtitle: 'Borghi storici di frontiera e riserve naturali del Wieprz',
        description: 'La storica cittadina di Szczebrzeszyn alle porte del Roztocze insieme al centro storico di Krasnystaw e alla riserva di Krasne.',
        placeIds: [
          'zamosc-szczebrzeszyn-roztocze',
          'zamosc-krasnystaw-rynek-e-centro-storico',
          'zamosc-krasnystaw-chiesa-di-san-francesco',
          'zamosc-riserva-di-krasne',
        ]
      }
    ]
  },

  'kazimierz-dolny': {
    geography:
      'Sulla riva destra della Vistola nella spettacolare gola del fiume tra falesie calcaree e profondi burroni di loess, abbracciando i vicini centri di Puławy (palazzo Czartoryski) e Nałęczów (storica stazione termale).',
    historyIntroExtra: [
      'Tra Settecento e Ottocento questo angolo di Lubelskie divenne uno dei centri dell’aristocrazia illuminata e della letteratura polacca: i principi Czartoryski crearono a Puławy il primo museo storico nazionale (Tempio della Sibilla, 1801), mentre Nałęczów divenne meta di riposo di Prus e Żeromski.'
    ],
    distinctiveTraitsExtra: [
      'Il "Triangolo Turistico" della Valle della Vistola che unisce in 25 km Kazimierz Dolny, la tenuta Czartoryski di Puławy e i giardini termali di Nałęczów.',
      'Rovine del castello reale e torre circolare medievale con belvedere sull’ampio letto non arginato della Vistola.'
    ],
    zones: [
      {
        id: 'kaz-centro',
        title: 'Kazimierz Dolny: Rynek, Castello e Gole di Loess',
        subtitle: 'I granai sul fiume, la torre medievale e i canyon alberati',
        description: 'Il centro rinascimentale con le case Przybyła, la salita al Castello e i celebri burroni naturali di Korzeniowy Dół.',
        placeIds: [
          'kazimierz-dolny-borgo',
          'kazimi-kazimierz-dolny-castello-e-torre',
          'kazimi-kazimierz-dolny-gola-di-korzeniowy',
          'kazimi-kazimierz-dolny-gole-di-loess',
        ]
      },
      {
        id: 'kaz-pulawy-naleczow',
        title: 'Puławy (Czartoryski) e Terme di Nałęczów',
        subtitle: 'Il primo museo polacco nel parco romantico e la città degli scrittori',
        description: 'La grande residenza principesca di Puławy con il Tempio della Sibilla e il parco termale ottocentesco di Nałęczów con il Museo Żeromski.',
        placeIds: [
          'kazimi-pulawy-palazzo-czartoryski',
          'kazimi-pulawy-parco-romantico',
          'kazimi-pulawy-tempio-della-sibilla',
          'kazimi-naleczow-parco-termale',
          'kazimi-naleczow-palazzo-malachowski',
          'kazimi-naleczow-museo-stefan-zeromski',
        ]
      }
    ]
  },

  rzeszow: {
    distinctiveTraitsExtra: [
      'Przemyśl a est lungo il fiume San: una delle città storiche più scenografiche della Precarpazia con cattedrali cattoliche e greco-cattoliche e grandi forti austro-ungarici.',
      'Castello dei Lubomirski e Palazzo d’Estate a Rzeszów lungo gli assi monumentali del viale Pod Kasztanami.'
    ],
    zones: [
      {
        id: 'rze-centro',
        title: 'Rzeszów: Piazza del Mercato, Sotterranei e Castello',
        subtitle: 'Cantine mercantili sotterranee e palazzi dei Lubomirski',
        description: 'Il percorso ipogeo sotto il Rynek, il Municipio neogotico, il Museo della Città e il Castello bastionato.',
        placeIds: [
          'rzeszow-sotterranei',
          'rzeszo-rzeszow-piazza-del-mercato',
          'rzeszo-rzeszow-museo-della-citta',
          'rzeszo-rzeszow-castello-lubomirski',
        ]
      },
      {
        id: 'rze-przemysl',
        title: 'Przemyśl: Città di Frontiera e Fortezza Austro-Ungarica',
        subtitle: 'Castello di Casimiro il Grande, chiese barocche, cattedrale orientale e forti',
        description: 'La storica città sui colli sopra il fiume San, porta millenaria verso la Rutenia con fortificazioni imperiali e memoria ebraica.',
        placeIds: [
          'rzeszo-przemysl-castello-di-casimiro-il-grande',
          'rzeszo-przemysl-cattedrale-di-san-giovanni-batti',
          'rzeszo-przemysl-cattedrale-greco-cattolica',
          'rzeszo-przemysl-sinagoga-e-cimitero-ebraico',
          'rzeszo-przemysl-fortezza',
        ]
      }
    ]
  },

  lancut: {
    geography:
      'A 17 km a est di Rzeszów nella depressione subcarpatica, collegandosi naturalmente lungo il San e i boschi settentrionali ai celebri complessi di Leżajsk e Jarosław.',
    historyIntroExtra: [
      'Nel XVII–XVIII secolo l’intera fascia subcarpatica lungo il fiume San ospitò un’eccezionale fioritura artistica sostenuta da magnati e ordini religiosi, testimoniata dalla grande Sinagoga barocca di Łańcut, dallo straordinario organo dei Bernardini a Leżajsk e dalle cantine mercantili rinascimentali di Jarosław.'
    ],
    distinctiveTraitsExtra: [
      'Grande Organo Barocco del XVII secolo nella Basilica dei Bernardini di Leżajsk, uno dei più celebri d’Europa.',
      'Antiche cantine mercantili e palazzi rinascimentali della città fieristica di Jarosław.'
    ],
    zones: [
      {
        id: 'lan-castello',
        title: 'Łańcut: Castello dei Potocki, Parco e Sinagoga',
        subtitle: 'La grande residenza magnatizia e la memoria ebraica cittadina',
        description: 'Il Castello con gli appartamenti autentici e le carrozze, il grande parco all’inglese e la Sinagoga barocca del 1761.',
        placeIds: ['lancut-castello', 'lancut-lancut-parco-del-castello', 'lancut-lancut-sinagoga']
      },
      {
        id: 'lan-lezajsk-jaroslaw',
        title: 'Leżajsk (Organo Barocco) e Jarosław Mercantile',
        subtitle: 'Santuari bernardini e città rinascimentali della Precarpazia',
        description: 'La basilica e il convento fortificato di Leżajsk insieme al complesso mercantile e sotterraneo di Jarosław.',
        placeIds: [
          'lancut-lezajsk-basilica-dell-annunciazione',
          'lancut-lezajsk-monastero-dei-bernardini',
          'lancut-jaroslaw-mercanti-sotterranei',
        ]
      }
    ]
  },

  'bieszczady-sanok': {
    geography:
      'Tra l’alta valle del fiume San e i crinali erbosi dei Carpazi Orientali al confine ucraino-slovacco, comprendendo le valli di Sanok, Krosno, il lago artificiale di Solina e le cime oltre i 1.300 metri.',
    historyIntroExtra: [
      'Prima dei grandi sconvolgimenti bellici e delle deportazioni del 1947, queste valli costituivano uno degli ecosistemi culturali più ricchi dell’Europa centrale: le decine di chiese lignee orientali (Tserkvas UNESCO), il grandioso Skansen di Sanok e la tradizione vetraria di Krosno ne custodiscono la memoria.'
    ],
    distinctiveTraitsExtra: [
      'Museo dell’Architettura Popolare (Skansen) di Sanok: oltre 180 edifici in legno di polacchi, pogórzani, lemki e bojki e una ricostruzione di piazza galiziana.',
      'Centro del Patrimonio del Vetro a Krosno ("Città del Vetro"), città rinascimentale ai piedi dei Bassi Beschidi.'
    ],
    zones: [
      {
        id: 'bie-parco',
        title: 'Monti Bieszczady: Połoniny, Tarnica, Solina e Tserkvas UNESCO',
        subtitle: 'Alte praterie panoramiche, faggete primarie e chiese lignee orientali',
        description: 'Il Parco Nazionale con le creste e il picco Tarnica, il grande Lago di Solina e le chiese lignee orientali dei Carpazi.',
        placeIds: ['bieszczady-parco', 'bieszc-bieszczady-tarnica', 'bieszc-bieszczady-lago-di-solina', 'carpazi-tserkvas']
      },
      {
        id: 'bie-sanok-krosno',
        title: 'Sanok e Krosno: Etnografia, Beksiński e Arte Vetraria',
        subtitle: 'Lo Skansen più vasto della Polonia e il centro rinascimentale del vetro',
        description: 'Il Castello Reale di Sanok, la Cattedrale, il Museo all’aperto sul San e il Centro del Patrimonio del Vetro a Krosno.',
        placeIds: ['bieszc-sanok-museo-all-aperto', 'bieszc-sanok-castello-reale', 'bieszc-sanok-cattedrale', 'bieszczady-krosno-citta-vetro']
      }
    ]
  },

  katowice: {
    distinctiveTraitsExtra: [
      'Cieszyn sul confine ceco lungo il fiume Olza, con la celebre Rotonda romanica dell’XI secolo raffigurata sulla banconota da 20 złoty.',
      'Bielsko-Biała ("Piccola Vienna") e Żywiec ai piedi dei Beschidi Slesiani, ricche di architettura austro-ungarica e tradizioni birrarie.'
    ],
    zones: [
      {
        id: 'kat-cultura',
        title: 'Katowice: Zona della Cultura, Nikiszowiec e Parco di Slesia',
        subtitle: 'Archeologia industriale riconvertita, architettura contemporanea e verde metropolitano',
        description:
          'Il Museo della Slesia sottoterra nell’ex miniera, lo Spodek e NOSPR, la Cattedrale di Cristo Re, l’insediamento operaio in mattoni di Nikiszowiec e il vastissimo Parco di Slesia.',
        placeIds: [
          'katowice-strefa-kultury',
          'katowice-spodek-e-zona-culturale',
          'katowice-nikiszowiec',
          'katowice-cattedrale-di-cristo-re',
          'katowice-parco-di-silesia',
        ]
      },
      {
        id: 'kat-beschidi-cieszyn',
        title: 'Cieszyn, Bielsko-Biała e Żywiec',
        subtitle: 'Rotonda romanica sull’Olza e città storiche ai piedi dei Beschidi',
        description: 'L’antico nucleo di Cieszyn sul confine ceco insieme ai castelli e alle montagne di Bielsko-Biała e Żywiec.',
        placeIds: [
          'katowice-cieszyn-rotonda-castello',
          'katowice-bielsko-biala-castello-dei-sulkowski',
          'katowice-bielsko-biala-szyndzielnia',
          'katowice-zywiec-castello',
          'katowice-zywiec-parco-del-castello',
          'katowice-zywiec-museo-della-birra',
        ]
      }
    ]
  },

  czestochowa: {
    geography:
      'Sull’alto corso del fiume Warta lungo il margine nord-occidentale dell’altopiano calcareo del Giura di Cracovia-Częstochowa.',
    historyIntroExtra: [
      'Nell’Ottocento lo sviluppo della ferrovia Varsavia–Vienna trasformò Częstochowa anche in un importante centro tessile e industriale, legato lungo la strada dei Nidi d’Aquila alle spettacolari rovine trecentesche del Castello di Ogrodzieniec sulle rocce carsiche del Giura.'
    ],
    distinctiveTraitsExtra: [
      'Aleja Najświętszej Maryi Panny, viale monumentale alberato lungo 1,5 km che congiunge la stazione al santuario di Jasna Góra.',
      'Le imponenti rovine del Castello di Ogrodzieniec a Podzamcze, capolavoro difensivo del Sentiero dei Nidi d’Aquila.'
    ],
    zones: [
      {
        id: 'cze-jasnagora',
        title: 'Santuario di Jasna Góra e Centro di Częstochowa',
        subtitle: 'Basilica, Cappella della Madonna Nera, Tesoro e Museo della Città',
        description: 'Il complesso paolino fortificato con l’Icona Miracolosa e i musei cittadini lungo l’Aleja NMP.',
        placeIds: [
          'czestochowa-jasna-gora',
          'czestochowa-basilica-e-cappella-della-madonna',
          'czestochowa-museo-del-santuario',
          'czestochowa-museo-della-citta',
        ]
      },
      {
        id: 'cze-giura',
        title: 'Sentiero dei Nidi d’Aquila: Castello di Ogrodzieniec',
        subtitle: 'Rocca trecentesca tra falesie calcaree del Giura',
        description: 'Le spettacolari rovine della più grande fortezza medievale del Giura di Cracovia-Częstochowa.',
        placeIds: ['czestochowa-ogrodzieniec-castello']
      }
    ]
  },

  'pszczyna-tarnowskie': {
    geography:
      'Ai due margini dell’area metropolitana dell’Alta Slesia: Pszczyna tra laghi e foreste a sud e la città mineraria storica di Tarnowskie Góry a nord.',
    historyIntroExtra: [
      'Mentre Tarnowskie Góry sviluppava dall’inizio del XVI secolo le tecniche di estrazione e drenaggio sotterraneo delle miniere d’argento, Pszczyna divenne residenza venatoria dell’aristocrazia slesiana degli Anhalt-Köthen e degli Hochberg von Pless, preservando interi saloni d’epoca intatti dal 1945.'
    ],
    distinctiveTraitsExtra: [
      'Centro storico di Tarnowskie Góry attorno alla Casa di Sedlaczek e alle antiche vie dei minatori argentiferi.',
      'Parco Storico di Pszczyna con il museo dell’architettura rurale all’aperto della Slesia e la Riserva dei Bisonti Europei.'
    ],
    zones: [
      {
        id: 'psz-tar',
        title: 'Tarnowskie Góry (Miniere UNESCO) e Castello di Pszczyna',
        subtitle: 'Gallerie sotterranee navigabili e residenze nobiliari slesiane',
        description: 'Il sito UNESCO delle miniere e della Galleria della Trota Nera a nord insieme al Castello, al Parco e allo Skansen di Pszczyna a sud.',
        placeIds: [
          'tarnowskie-gory-miniere',
          'pszczyna-tarnowskie-tarnowskie-gory-sztolnia-czarnego-pstraga',
          'pszczyna-tarnowskie-tarnowskie-gory-centro-storico',
          'pszczyna-castello',
          'pszczyna-tarnowskie-pszczyna-parco-del-castello',
          'pszczyna-tarnowskie-pszczyna-museo-allaperto',
        ]
      }
    ]
  },

  kielce: {
    distinctiveTraitsExtra: [
      'Castello reale di Chęciny arroccato su cresta calcarea e la spettacolare Grotta Raj (Grotta del Paradiso) ricca di stalattiti.',
      'Abbazia benedettina di Święty Krzyż su Łysa Góra, custode delle reliquie che danno nome all’intera regione.'
    ],
    zones: [
      {
        id: 'kie-citta',
        title: 'Kielce: Palazzo dei Vescovi, Cattedrale e Kadzielnia',
        subtitle: 'Arte manierista Vasa e riserve geologiche devoniane in città',
        description: 'Il Palazzo barocco-manierista dei Vescovi di Cracovia (Museo Nazionale), la Cattedrale e la spettacolare cava geologica di Kadzielnia.',
        placeIds: [
          'kielce-palazzo-vescovi',
          'kielce-kielce-museo-nazionale',
          'kielce-kielce-cattedrale',
          'kielce-kielce-riserva-kadzielnia',
        ]
      },
      {
        id: 'kie-monti',
        title: 'Monti Świętokrzyskie, Święty Krzyż, Chęciny e Grotta Raj',
        subtitle: 'Pietraie di quarzite, abbazia millenaria, castello reale e grotte carsiche',
        description: 'Il Parco Nazionale con Łysa Góra e il Monastero della Santa Croce insieme al castello di Chęciny e alle formazioni della Grotta Raj.',
        placeIds: [
          'swietokrzyski-parco',
          'kielce-swiety-krzyz-monastero-e-santuario',
          'kielce-checiny-castello-reale',
          'kielce-checiny-grotta-raj',
        ]
      }
    ]
  },

  sandomierz: {
    geography:
      'Arroccata su sette colli di loess sulla riva sinistra della Vistola al confine tra Santacroce, Precarpazia e Lubelskie, collegata verso ovest ai borghi medievali di Opatów e Szydłów.',
    historyIntroExtra: [
      'Scavato sotto i mercati cinquecenteschi per conservare merci, tessuti e vino ungherese lungo la rotta della Vistola, il labirinto delle cantine di Sandomierz raggiunge i quindici metri di profondità; poco a ovest Opatów e la murata Szydłów completano la triade medievale della regione.'
    ],
    distinctiveTraitsExtra: [
      'Collegiata romanica di San Martino a Opatów celebre per il bassorilievo rinascimentale bronzeo noto come "Lamento di Opatów".',
      'Mura trecentesche di Szydłów ("Carcassonne polacca") costruite interamente in calcare locale su uno sperone roccioso.'
    ],
    zones: [
      {
        id: 'san-citta',
        title: 'Sandomierz: Centro Storico, Cattedrale, Castello e Sotterranei',
        subtitle: 'Sette colli di loess sopra la Vistola e memorie domenicano-regie',
        description: 'La Città Vecchia con la Porta di Opatów, il Rynek rinascimentale, la Cattedrale, il Castello e le cantine mercantili.',
        placeIds: [
          'sandomierz-centro',
          'sandom-sandomierz-cattedrale-della-nativita',
          'sandom-sandomierz-castello-reale',
          'sandom-sandomierz-castello',
          'sandom-sandomierz-sotterranei-e-cantine',
        ]
      },
      {
        id: 'san-opatow-szydlow',
        title: 'Opatów e Szydłów: Mura Medievali e Romanico',
        subtitle: 'Le città storiche dell’entroterra di Santacroce',
        description: 'La Collegiata e Porta di Varsavia a Opatów insieme all’intatta cinta muraria medievale in pietra di Szydłów.',
        placeIds: ['sandom-opatow-collegiata-di-san-martino', 'sandom-opatow-porta-di-varsavia', 'sandomierz-szydlow-mura-medievali']
      }
    ]
  },

  krzemionki: {
    geography:
      'Nella valle del fiume Kamienna 8 km a nord-est di Ostrowiec Świętokrzyski (60 km a est di Kielce), in sinergia tematica con le abbazie cistercensi e il parco etnografico regionale.',
    historyIntroExtra: [
      'La selce rigata estratta a Krzemionki nel Neolitico veniva esportata fino a 600 chilometri di distanza come oggetto di prestigio e rito; a sud della regione sorgono invece la prima abbazia cistercense della Polonia (Jędrzejów, 1140) e lo Skansen di Tokarnia.'
    ],
    distinctiveTraitsExtra: [
      'Percorso sotterraneo lungo circa 500 metri direttamente dentro gallerie preistoriche di età neolitica.',
      'Abbazia di Jędrzejów del 1140 e villaggio etnografico ricostruito del Parco di Tokarnia.'
    ],
    zones: [
      {
        id: 'krz-miniere',
        title: 'Krzemionki UNESCO, Abbazia di Jędrzejów e Tokarnia',
        subtitle: 'Archeologia preistorica della selce rigata e patrimonio della regione',
        description: 'La riserva delle miniere neolitiche e il museo archeologico di Krzemionki insieme all’abbazia di Jędrzejów e allo skansen di Tokarnia.',
        placeIds: ['krzemionki-miniere', 'krzemi-krzemionki-museo-archeologico', 'krzemi-jedrzejow-abbazia-cistercense', 'krzemi-tokarnia-museo-all-aperto']
      }
    ]
  },

  lodz: {
    distinctiveTraitsExtra: [
      'Scuola Nazionale di Cinema e numerosi murales monumentali contemporanei che trasformano i palazzi storici in una galleria urbana a cielo aperto.',
      'Quartiere-fabbrica ottocentesco di Księży Młyn con gli antichi opifici Scheibler, case operaie in mattoni rossi e parco-villa Herbst.'
    ],
    zones: [
      {
        id: 'lod-piotrkowska',
        title: 'Ulica Piotrkowska, Manufaktura, Księży Młyn ed EC1',
        subtitle: 'I monumenti industriali dell’Ottocento, l’Arcicattedrale e i musei d’avanguardia',
        description:
          'L’asse di Ulica Piotrkowska con l’Arcicattedrale neogotica, il Palazzo Poznański e il complesso Manufaktura, l’ex centrale EC1, il villaggio operaio di Księży Młyn, i musei ms2 e il grande Parco forestale di Łagiewniki.',
        placeIds: [
          'lodz-manufaktura-piotrkowska',
          'lodz-lodz-via-piotrkowska',
          'lodz-cattedrale-stanislao',
          'lodz-palazzo-poznanski',
          'lodz-lodz-museo-della-fabbrica',
          'lodz-lodz-museo-dell-arte',
          'lodz-ec1-scienza-cultura',
          'lodz-lodz-ksiezy-mlyn',
          'lodz-lodz-parco-di-lagiewniki',
        ]
      }
    ]
  },

  'lowicz-nieborow': {
    geography:
      'Nella pianura della Bzura tra Łódź e Varsavia (circa 75 km a ovest della capitale), tra l’antica città primaziale di Łowicz e il complesso barocco-romantico di Nieborów e Arkadia.',
    historyIntroExtra: [
      'Nel tardo Settecento la principessa Helena Radziwiłłowa fece sorgere ad Arkadia uno dei più celebri giardini paesaggistici sentimentali d’Europa, disseminandolo di finte rovine greco-romane, del Tempio di Diana e della Casa Gotica tra ruscelli e alberi monumentali.'
    ],
    distinctiveTraitsExtra: [
      'Manifattura di maioliche artistiche di Nieborów, tuttora ospitata negli annessi della residenza barocca.',
      'Museo della Terra di Łowicz nell’antico collegio missionario seicentesco, ricco di costumi pasiaki e ritagli di carta.'
    ],
    zones: [
      {
        id: 'low-nieborow',
        title: 'Palazzo di Nieborów e Giardino Romantico di Arkadia',
        subtitle: 'Architettura barocca di Tylman van Gameren e parco simbolico settecentesco',
        description: 'La dimora dei Radziwiłł con i giardini alla francese e il percorso romantico tra il Tempio e la Casa Gotica ad Arkadia.',
        placeIds: [
          'nieborow-palazzo',
          'lowicz-nieborow-giardino-di-nieborow',
          'lowicz-arkadia-parco-romantico',
          'lowicz-arkadia-tempio-della-sibilla',
          'lowicz-arkadia-casa-gotica',
        ]
      },
      {
        id: 'low-citta',
        title: 'Łowicz: Basilica Primaziale e Museo del Folclore',
        subtitle: 'Capitale delle tradizioni popolari a righe vivaci della Polonia centrale',
        description: 'La piazza storica di Łowicz con l’ex collegiata barocca e la grande raccolta etnografica.',
        placeIds: ['lowicz-lowicz-basilica-cattedrale', 'lowicz-lowicz-museo-della-terra']
      }
    ]
  },

  'piotrkow-uniejow': {
    geography:
      'Nella pianura centrale della Polonia a sud, nord e ovest di Łódź, toccando la valle della Pilica (Sulejów), la Warta (Sieradz, Uniejów) e le terre pianeggianti di Łęczyca e Tum.',
    historyIntroExtra: [
      'Mentre Piotrków Trybunalski fu teatro delle elezioni e delle sessioni giudiziarie della Repubblica nobiliare polacco-lituana, i dintorni custodiscono due monumenti cardinali del XII secolo polacco: la grandiosa Collegiata romanica in granito di Tum presso Łęczyca (1161) e l’abbazia fortificata cistercense di Sulejów.'
    ],
    distinctiveTraitsExtra: [
      'Collegiata romanica di Tum (XII secolo), uno dei maggiori edifici romanici conservati nell’Europa centrale.',
      'Abbazia Cistercense fortificata di Sulejów-Podklasztorze sul fiume Pilica e acque termali geotermiche di Uniejów.'
    ],
    zones: [
      {
        id: 'pio-piotrkow',
        title: 'Piotrków Trybunalski e Sieradz',
        subtitle: 'Castello reale di Sigismondo il Vecchio, Sinagoga e centro dei Tribunali',
        description: 'Il nucleo storico conservato di Piotrków insieme al Museo Regionale di Sieradz.',
        placeIds: [
          'piotrk-piotrkow-trybunalski-centro-storico',
          'piotrk-piotrkow-trybunalski-castello-reale',
          'piotrk-piotrkow-trybunalski-grande-sinagoga',
          'piotrk-sieradz-museo-della-terra-di-sieradz',
        ]
      },
      {
        id: 'pio-romanico-terme',
        title: 'Tum, Sulejów e Terme di Uniejów',
        subtitle: 'Romanico del XII secolo, abbazie cistercensi e complesso termale sulla Warta',
        description: 'I grandi monumenti medievali di Tum/Łęczyca e Sulejów insieme al castello e alle acque geotermiche di Uniejów.',
        placeIds: [
          'lodz-tum-leczyca-collegiata-castello',
          'piotrkow-sulejow-abbazia-cistercense',
          'piotrk-uniejow-castello',
          'piotrk-uniejow-terme',
        ]
      }
    ]
  },

  opole: {
    distinctiveTraitsExtra: [
      'Castello dei Piast Slesiani a Brzeg ("Wawel Slesiano"), celebre per la monumentale facciata d’ingresso rinascimentale decorata con ritratti scolpiti di sovrani e duchi.',
      'Santuario di Góra Świętej Anny sul rilievo basaltico vulcanico estinto sopra l’Oder, santuario franciscano e luogo storico delle insurrezioni slesiane.'
    ],
    zones: [
      {
        id: 'opo-centro',
        title: 'Opole: Isola Pasieka, Torre Piasta e Centro Storico',
        subtitle: 'La "Piccola Venezia" sul Młynówka, Cattedrale e Musica Polacca',
        description:
          'La trecentesca Torre Piasta, il Rynek, la Cattedrale della Santa Croce, l’Isola Pasieka e i musei cittadini.',
        placeIds: [
          'opole-torre-piasta',
          'opole-centro-storico-e-rynek',
          'opole-cattedrale-della-santa-croce',
          'opole-isola-pasieka',
          'opole-museo-della-slesia-di-opole',
          'opole-museo-della-canzone-polacca',
        ]
      },
      {
        id: 'opo-brzeg-anna',
        title: 'Brzeg ("Wawel Slesiano") e Monte Sant’Anna',
        subtitle: 'Rinascimento piasto sull’Oder e antico vulcano santuario',
        description: 'Il Castello dei Piast con la Porta di Breslavia e la cappella di Sant’Edvige a Brzeg insieme al santuario francescano di Góra Świętej Anny.',
        placeIds: ['opole-brzeg-castello-dei-piast', 'opole-brzeg-porta-di-breslavia', 'opole-brzeg-cappella-di-santedvige', 'opole-gora-swietej-anny']
      }
    ]
  },

  'moszna-paczkow': {
    geography:
      'Nella fascia meridionale del Voivodato di Opole tra i parchi della piana slesiana (Moszna, Krapkowice, Głogówek) e i contrafforti dei Monti Opawskie attorno a Nysa e Paczków.',
    historyIntroExtra: [
      'Mentre Nysa fu per secoli la fastosa capitale del principato vescovile di Breslavia ("Roma Slesiana") con chiese gotiche gigantesche e fortezze bastionate, la vicina Paczków preservò integralmente il proprio anello difensivo medievale e un singolare Museo dell’Officina del Gas.'
    ],
    distinctiveTraitsExtra: [
      'Nysa: Basilica gotica di San Giacomo e Sant’Agnese con tetto ripido monumentale e fortezza prussiana settecentesca sul lago.',
      'Castelli storici della regione a Głogówek (dove soggiornò Ludwig van Beethoven nel 1806) e Krapkowice.'
    ],
    zones: [
      {
        id: 'mos-castello',
        title: 'Castello e Parco Botanico di Moszna',
        subtitle: 'Residenza delle 99 torri e giardino dei rododendri',
        description: 'Il castello eclettico della famiglia Tiele-Winckler con le serre storiche e gli antichi viali di querce e azalee.',
        placeIds: ['moszna-castello', 'moszna-parco-e-orangerie']
      },
      {
        id: 'mos-paczkow-nysa',
        title: 'Paczków, Nysa, Głogówek e Krapkowice',
        subtitle: 'Mura medievali trecentesche, fortezze vescovili e castelli sull’Oder',
        description: 'La cinta muraria medievale di Paczków insieme alle chiese e forti di Nysa, al lago e ai castelli di Krapkowice e Głogówek.',
        placeIds: [
          'moszna-paczkow-cinta-medievale',
          'moszna-paczkow-nysa-cattedrale-di-san-giacomo-e-agata',
          'moszna-paczkow-nysa-basilica-di-san-giacomo',
          'moszna-paczkow-nysa-fortezza',
          'moszna-paczkow-nysa-lago-nyskie',
          'moszna-paczkow-glogowek-castello',
          'moszna-paczkow-krapkowice-castello',
        ]
      }
    ]
  },

  'zielona-gora': {
    distinctiveTraitsExtra: [
      'Museo della Terra di Lubusz a Zielona Góra con l’unica sezione museale stabile in Polonia dedicata alla storia della viticoltura e dei torchi storici.',
      'Parco e serra panoramica della Palmiarnia direttamente sulla sommità delle terrazze vitate urbane.'
    ],
    zones: [
      {
        id: 'zie-vigne',
        title: 'Zielona Góra: Centro Storico, Vigne e Musei',
        subtitle: 'Piazza pedonale, Palmiarnia tra i filari e Torre di Branibór',
        description: 'Il centro storico attorno al Municipio, la Collina delle Vigne con la Palmiarnia, il Museo del Vino e la Torre panoramica di Branibór.',
        placeIds: [
          'zielona-gora-vigne',
          'zielon-zielona-gora-centro-storico-e-municipio',
          'zielon-zielona-gora-palmiarnia',
          'zielon-zielona-gora-museo-del-vino',
          'zielon-zielona-gora-museo-della-terra-di-lubusz',
          'zielon-zielona-gora-torre-di-branibor',
        ]
      }
    ]
  },

  'gorzow-wielkopolski': {
    geography:
      'Nel settore settentrionale del voivodato di Lubusz tra la valle inferiore della Warta, la confluenza protetta con l’Oder a Ujście Warty e i vasti boschi attorno a Międzyrzecz e Słubice.',
    historyIntroExtra: [
      'A sud di Gorzów si estende la Regione Fortificata di Międzyrzecz (MRU), un impressionante sistema di fortificazioni e gallerie ferroviarie sotterranee scavato dalla Germania negli anni Trenta e divenuto oggi una delle principali riserve invernali europee di pipistrelli.'
    ],
    distinctiveTraitsExtra: [
      'Oltre 30 chilometri di gallerie militari sotterranee del complesso MRU presso Międzyrzecz e il castello medievale di Casimiro il Grande.',
      'Il viale di Słubice sull’Oder collegato dal ponte storico con Francoforte sull’Oder in Germania.'
    ],
    zones: [
      {
        id: 'gor-centro',
        title: 'Gorzów Wielkopolski e Parco Nazionale di Ujście Warty',
        subtitle: 'Cattedrale sulla Warta, musei regionali e paradiso ornitologico',
        description: 'Il cuore storico di Gorzów lungo la Warta e le vaste aree umide alluvionali di Ujście Warty presso Słońsk.',
        placeIds: [
          'gorzow-gorzow-wielkopolski-cattedrale',
          'gorzow-gorzow-wielkopolski-museo-lubuskie',
          'gorzow-gorzow-wielkopolski-parco-wiosny-ludow',
          'ujscie-warty-parco',
        ]
      },
      {
        id: 'gor-mru-slubice',
        title: 'Międzyrzecz (Castello e Bunker MRU) e Słubice sull’Oder',
        subtitle: 'Fortificazioni del Novecento, castelli piasti e frontiera sull’Oder',
        description: 'La cittadella medievale di Międzyrzecz, i tunnel sotterranei MRU e i collegamenti storici sull’Oder a Słubice.',
        placeIds: [
          'gorzow-miedzyrzecz-castello',
          'gorzow-miedzyrzecz-fortificazioni-mru',
          'gorzow-slubice-fiume-oder-e-ponte',
          'gorzow-chiesa-della-santa-croce-slubice',
        ]
      }
    ]
  },

  'lagow-muzakow': {
    geography:
      'All’estremo confine sud-occidentale tra Polonia e Germania sulle due sponde boscose del fiume Nysa Łużycka, in corrispondenza dell’Arco Morenico di Mużaków formato dai ghiacciai pleistocenici.',
    historyIntroExtra: [
      'Dal 2004 il Parco di Mużaków è iscritto come sito UNESCO transnazionale condiviso da Polonia e Germania; il recupero cooperativo dei viali, delle serre e dei ponti pedonali sul Nysa costituisce uno dei progetti di tutela paesaggistica binazionale meglio riusciti d’Europa.'
    ],
    distinctiveTraitsExtra: [
      'Il Geoparco UNESCO dell’Arco di Mużaków a Łęknica, dove le ex miniere a cielo aperto di lignite hanno formato laghetti dai colori turchese, smeraldo e ocra.',
      'Il Castello Nuovo e il Ponte Inglese collegati da itinerari ciclabili continui sulle due sponde del fiume.'
    ],
    zones: [
      {
        id: 'lag-parco',
        title: 'Parco Paesaggistico di Mużaków UNESCO e Geoparco',
        subtitle: 'I viali romantici di Pückler-Muskau, i ponti sul Nysa e i laghi minerari',
        description: 'Il settore polacco terrazzato e i collegamenti transfrontalieri con il Castello Nuovo, il Ponte Inglese e il Geoparco.',
        placeIds: ['muzakow-parco-unesco', 'muzakow-castello-nuovo-ponte']
      }
    ]
  },

  stettino: {
    distinctiveTraitsExtra: [
      'Stargard a soli 35 km a est: antica città anseatica cinta da torri medievali in mattoni, famosa per l’imponente Collegiata di Santa Maria e la Porta del Mulino sul fiume Ina.',
      'Cattedrale di San Giacomo a Stettino con terrazza panoramica sul campanile alto 110 metri affacciato sul delta dell’Oder.'
    ],
    zones: [
      {
        id: 'ste-centro',
        title: 'Stettino: Castello dei Greifen, Filarmonica e Wały Chrobrego',
        subtitle: 'Monumenti anseatico-ducali e architettura contemporanea sull’Oder',
        description: 'Il Castello dei Duchi di Pomerania, la Filarmonica Barozzi Veiga, la Cattedrale di San Giacomo, il Museo Nazionale e i Terrazzi di Chrobry.',
        placeIds: [
          'stettino-castello-filarmonica',
          'stettino-filarmonica',
          'stettino-waly-chrobrego',
          'stettino-cattedrale-di-san-giacomo',
          'stettino-museo-nazionale',
        ]
      },
      {
        id: 'ste-stargard',
        title: 'Stargard: Gotico Baltico sull’Ina',
        subtitle: 'Collegiata di Santa Maria e mura medievali',
        description: 'Escursione verso una delle più monumentali città fortificate medievali della Pomerania Occidentale.',
        placeIds: ['stettino-stargard-collegiata-mura']
      }
    ]
  },

  'wolin-swinoujscie': {
    geography:
      'Tra le isole di Wolin e Uznam (Usedom) alla foce del braccio Świna nel Mar Baltico, comprendendo i 44 isolotti del delta interno, le alte falesie moreniche e le larghe spiagge di sabbia bianca.',
    historyIntroExtra: [
      'Dal 1996 il Parco Nazionale di Wolin include anche una fascia marina baltica davanti alle falesie, tutelando l’aquila di mare — emblema del parco — e il celebre Centro degli Slavi e Vichinghi sorto sull’isolotto di Ostrów presso Wolin a memoria dell’emporio altomedievale di Jomsborg.'
    ],
    distinctiveTraitsExtra: [
      'Forte di Gerhard a Świnoujście (Prussian Coastal Fortress), uno dei forti costieri prussiani meglio conservati d’Europa.',
      'Centro Slavo e Vichingo di Wolin con villaggio ricostruito in legno dell’IX–XI secolo e festival estivo internazionale.'
    ],
    zones: [
      {
        id: 'wol-parco',
        title: 'Parco Nazionale di Wolin, Lago Turchese e Villaggio Vichingo',
        subtitle: 'Falesie di 90 metri, bisonti, molo di Międzyzdroje e storia vichinga',
        description: 'Le alte coste moreniche di Wolin, il molo balneare di Międzyzdroje, il Lago Turchese a Wapnica e il Museo Vichingo di Wolin.',
        placeIds: ['wolin-parco-nazionale', 'wolin-miedzyzdroje-molo', 'wolin-miedzyzdroje-lago-turkusowe', 'wolin-museo-vichingo']
      },
      {
        id: 'wol-swinoujscie',
        title: 'Świnoujście: Faro, Forte Gerharda e Spiagge sull’Uznam',
        subtitle: 'Il faro più alto della costa baltica polacca e la fortezza sul canale',
        description: 'Le spiagge e dune occidentali, il Faro storico del 1857 e i forti ottocenteschi alla foce della Świna.',
        placeIds: ['wolin-swinoujscie-faro', 'wolin-swinoujscie-fort-gerharda', 'wolin-swinoujscie-spiagge-e-dune']
      }
    ]
  },

  kolobrzeg: {
    geography:
      'Alla foce del fiume Parsęta nel Mar Baltico lungo la costa centrale della Pomerania Occidentale, collegandosi lungo il litorale ai borghi storici di Trzęsacz, Kamień Pomorski, Trzebiatów e Darłowo.',
    historyIntroExtra: [
      'Lungo questa fascia costiera il Mar Baltico modella continuamente la terraferma: a Trzęsacz l’erosione della falesia nell’Ottocento e nel Novecento inghiottì quasi interamente una chiesa gotica costruita a due chilometri dal mare nel XIII secolo, lasciando solo l’iconica parete meridionale sospesa a picco sull’acqua.'
    ],
    distinctiveTraitsExtra: [
      'Rovine della chiesa gotica sulla falesia di Trzęsacz, uno dei luoghi più singolari e fotografati dell’intero litorale baltico.',
      'Cattedrale romanico-gotica con chiostro di Kamień Pomorski e il Castello trecentesco dei Duchi di Pomerania a Darłowo.'
    ],
    zones: [
      {
        id: 'kol-porto',
        title: 'Kołobrzeg: Concattedrale Gotica, Faro e Parco Termale',
        subtitle: 'La città balneare e le saline storiche alla foce del Parsęta',
        description: 'La grande basilica a cinque navate, il Faro sul molo portuale e la fascia termale alberata lungo la spiaggia.',
        placeIds: ['kolobrzeg-faro-cattedrale', 'kolobrzeg-cattedrale', 'kolobrzeg-parco-termale-e-spiaggia']
      },
      {
        id: 'kol-costa',
        title: 'Trzęsacz, Kamień Pomorski, Trzebiatów e Darłowo',
        subtitle: 'Chiese sospese sulla falesia, chiostri vescovili e castelli sul mare',
        description: 'I centri storici costieri della Pomerania Occidentale tra la Laguna di Kamień, la falesia di Trzęsacz e il castello di Eric di Pomerania a Darłowo.',
        placeIds: [
          'kolobrzeg-trzesacz-chiesa-falesia',
          'kolobrzeg-kamien-pomorski-cattedrale',
          'kolobrzeg-kamien-pomorski-chiostro-e-laguna',
          'kolobrzeg-trzebiatow-centro-medievale',
          'kolobrzeg-darlowo-castello-dei-pomerani',
        ]
      }
    ]
  },

  karpacz: {
    geography:
      'Sul versante settentrionale dei Monti dei Giganti (Karkonosze) tra 480 e 885 m di altitudine, 18 km a sud di Jelenia Góra ai piedi della vetta dello Śnieżka (1.603 m).',
    historyIntroExtra: [
      'Il trasferimento nel 1842 della chiesa medievale in legno di Vang dalla Norvegia meridionale — acquistata dal re prussiano Federico Guglielmo IV — trasformò Karpacz in una delle mete più singolari del romanticismo europeo; poco sopra si aprono il circo glaciale di Mały Staw e lo storico rifugio Samotnia.'
    ],
    distinctiveTraitsExtra: [
      'Rifugio montano Samotnia (1195 m) specchiato nel lago glaciale Mały Staw sotto pareti granitiche verticali.',
      'Museo dello Sport e del Turismo e la Diga sul fiume Łomnica con cascata storica di contenimento.'
    ],
    zones: [
      {
        id: 'kar-wang-sniezka',
        title: 'Karpacz, Chiesa Wang e Monti dei Giganti',
        subtitle: 'Architettura nordica in legno, laghi glaciali e vetta dello Śnieżka',
        description: 'La chiesa norvegese Wang, l’ascesa allo Śnieżka, il circo di Mały Staw con Samotnia, la Cascata Wild, la diga sulla Łomnica e il museo montano.',
        placeIds: [
          'karpac-chiesa-wang',
          'karpac-monte-sniezka',
          'karpac-rifugio-samotnia-e-lago',
          'karpac-cascata-wild',
          'karpac-diga-sul-fiume-lomnica',
          'karpac-museo-dello-sport-e-del-turismo',
          'karkonosze-parco',
        ]
      }
    ]
  },

  'szklarska-poreba': {
    geography:
      'Nell’ampia vallata boschiva del fiume Kamienna all’incrocio fra Monti dei Giganti (Karkonosze) e Monti Iser (Góry Izerskie), circa 20 km a ovest di Jelenia Góra verso il confine ceco.',
    historyIntroExtra: [
      'Nota per secoli per la tradizione della soffiatura del vetro artistico fin dal XIV secolo e per le pietre semipreziose raccolte dai cercatori medievali ("Valoni"), conobbe tra fine Ottocento e primo Novecento una vivace colonia di pittori e scrittori slesiani tra cui Carl e Gerhart Hauptmann.'
    ],
    distinctiveTraitsExtra: [
      'Spettacolari cascate di Kamieńczyk (la più alta dei Sudeti polacchi con 27 m in gola rocciosa) e di Szklarka.',
      'Circhi glaciali di Śnieżne Kotły scavati nel granito sotto lo Szrenica e Museo Mineralogico con geodi e cristalli rari.'
    ],
    zones: [
      {
        id: 'szk-monti',
        title: 'Cascate, Szrenica, Circhi Glaciali e Musei',
        subtitle: 'Escursioni nel settore occidentale dei Karkonosze e tradizione mineralogica',
        description: 'Le cascate di Kamieńczyk e Szklarka, la vetta dello Szrenica, gli Śnieżne Kotły, le rocce granitiche e i musei delle pietre.',
        placeIds: [
          'szklar-cascata-di-kamienczyk',
          'szklar-cascata-di-szklarka',
          'szklar-szrenica',
          'szklar-circhi-glaciali',
          'szklar-rocce-dei-pellegrini',
          'szklar-museo-mineralogico',
          'szklar-museo-della-terra',
        ]
      }
    ]
  },

  jawor: {
    geography:
      'Nella fertile pianura pre-sudetica della Bassa Slesia centrale lungo il fiume Nysa Szalona, tra Legnica, Bolków e Świdnica a circa 65 km a ovest di Breslavia.',
    historyIntroExtra: [
      'Capitale dell’antico Ducato di Świdnica-Jawor sotto i Piast e ricco centro mercantile del lino e del pane in epoca asburgica, Jawor vide sorgere nel 1654–1655 fuori dalle mura la celebre Chiesa della Pace progettata da Albrecht von Saebisch, uno dei tre grandi templi luterani nati dalla Pace di Vestfalia.'
    ],
    distinctiveTraitsExtra: [
      'Chiesa della Pace (UNESCO, 1654–1655) con straordinarie balconate lignee dipinte con oltre 140 scene dell’Antico e Nuovo Testamento.',
      'Castello dei Piast, Chiesa gotica di San Martino e Rynek con i portici e il Teatro ottocentesco.'
    ],
    zones: [
      {
        id: 'jaw-centro',
        title: 'Jawor: Chiesa della Pace UNESCO e Città Ducale',
        subtitle: 'Architettura lignea sacra del Seicento e monumenti piasti',
        description: 'La Chiesa della Pace luterana, il Castello dei Piast, il Rynek porticato e la chiesa parrocchiale di San Martino.',
        placeIds: ['jawor-chiesa-della-pace', 'jawor-piazza-del-mercato', 'jawor-castello-di-jawor', 'jawor-chiesa-di-san-martino']
      }
    ]
  },

  'klodzko-stolowe': {
    geography:
      'Nella conca montana storica della Terra di Kłodzko attraversata dalla Nysa Kłodzka al confine con la Boemia, cinta dai Monti Tavola (Góry Stołowe), Monti Bardzkie, Monti d’Oro e dal massiccio dello Śnieżnik.',
    historyIntroExtra: [
      'Baluardo di frontiera fra Regno di Boemia e Slesia sin dall’XI secolo e annessa alla Prussia nel 1742 da Federico il Grande che ne potenziò le grandiose fortezze bastionate di Kłodzko e Srebrna Góra, la conca conserva santuari barocchi (Wambierzyce e Bardo), il ponte gotico in pietra sul canale Młynówka e le miniere d’oro storiche di Złoty Stok.'
    ],
    distinctiveTraitsExtra: [
      'Ponte gotico di San Giovanni del XIV secolo a Kłodzko, adornato da sei statue barocche in pietra simili al Ponte Carlo di Praga.',
      'Labirinti di arenaria cretacica di Szczeliniec Wielki e Błędne Skały nel Parco Nazionale dei Monti Stołowe, oltre alla Grotta dell’Orso di Kletno.'
    ],
    zones: [
      {
        id: 'klo-citta',
        title: 'Kłodzko: Fortezza, Ponte Gotico e Sotterranei',
        subtitle: 'La storica cittadella di frontiera sulla Nysa Kłodzka',
        description: 'La poderosa fortezza settecentesca con i cunicoli di contromina, il trecentesco Ponte di San Giovanni, il Rynek, la Chiesa dell’Assunzione e il Museo della Terra di Kłodzko.',
        placeIds: [
          'klodzk-fortezza-di-klodzko',
          'klodzk-ponte-di-san-giovanni',
          'klodzk-piazza-del-mercato',
          'klodzk-chiesa-dell-assunzione',
          'klodzk-percorso-sotterraneo',
          'klodzk-museo-della-terra-di-klodzko',
        ]
      },
      {
        id: 'klo-monti-stolowe',
        title: 'Parco Nazionale dei Monti Stołowe e Radków',
        subtitle: 'I labirinti e le tavole di arenaria sopra Karłów',
        description: 'La cima di Szczeliniec Wielki, le formazioni rocciose del Parco Nazionale dei Monti Stołowe e la cittadina panoramica di Radków.',
        placeIds: ['klodzk-parco-nazionale-dei-monti-stolowe', 'klodzk-monti-stolowe', 'klodzk-szczeliniec-wielki', 'klodzk-radkow-monti-stolowe-e-lago']
      },
      {
        id: 'klo-castelli-santuari',
        title: 'Fortezze, Santuari e Meraviglie Naturali della Terra di Kłodzko',
        subtitle: 'Da Srebrna Góra e Wambierzyce fino a Złoty Stok, Kletno e Międzygórze',
        description:
          'La fortezza alpina di Srebrna Góra, i castelli e la torre inclinata di Ząbkowice Śląskie, il palazzo di Kamieniec Ząbkowicki, i santuari di Wambierzyce e Bardo, l’oro di Złoty Stok, il borgo alpino di Międzygórze, lo Śnieżnik e la Grotta dell’Orso.',
        placeIds: [
          'klodzk-srebrna-gora-fortezza',
          'klodzk-kamieniec-zabkowicki-palazzo-di-marianna',
          'klodzk-zabkowice-slaskie-torre-inclinata',
          'klodzk-zabkowice-slaskie-castello',
          'klodzk-wambierzyce-santuario',
          'klodzk-bardo-santuario-della-madonna-di-bardo',
          'klodzk-zloty-stok-miniera-d-oro',
          'klodzk-miedzygorze-architettura-alpina-del-villa',
          'klodzk-miedzygorze-massiccio-dello-snieznik',
          'klodzk-kletno-grotta-dell-orso',
        ]
      }
    ]
  },

  'terme-klodzkie': {
    geography:
      'Nelle valli boscose sudetiche attorno ai Monti Stołowe, Orlickie e Złote tra 380 e 550 metri di altitudine al confine con la Repubblica Ceca.',
    historyIntroExtra: [
      'Scoperte per le acque ferruginose e minerali già nel XV–XVII secolo (a Lądek-Zdrój si recò in cura anche il re prussiano Federico II e l’imperatrice Caterina II), queste quattro località conservarono parchi ottocenteschi, passeggiate coperte e teatri termali accanto a monumenti singolari come la Cartiera di Duszniki (1605) e la Cappella delle Ossa di Czermna.'
    ],
    distinctiveTraitsExtra: [
      'Stabilimento barocco cupolato "Wojciech" a Lądek-Zdrój (1678), uno degli impianti termali storici più scenografici dell’Europa centrale.',
      'Cartiera storica di Duszniki-Zdrój del 1605 dove ancora oggi si fabbrica a mano la carta stracciata tradizionale.'
    ],
    zones: [
      {
        id: 'ter-kudowa-duszniki',
        title: 'Kudowa-Zdrój e Duszniki-Zdrój',
        subtitle: 'Cappella delle Ossa di Czermna, Museo della Carta e memorie di Chopin',
        description: 'Le architetture termali di Kudowa con la macabra Cappella delle Ossa e i musei storici di Duszniki legati alla cartiera e a Chopin.',
        placeIds: [
          'terme-kudowa-cappella-delle-ossa',
          'terme-kudowa-teatro-termale',
          'terme-kudowa-museo-dei-giocattoli',
          'terme-duszniki-museo-della-carta',
          'terme-duszniki-casa-chopin',
          'terme-duszniki-parco-termale',
        ]
      },
      {
        id: 'ter-polanica-ladek',
        title: 'Polanica-Zdrój e Lądek-Zdrój',
        subtitle: 'Cupole barocche delle sorgenti di Wojciech e passeggiate floreali',
        description: 'Lo storico stabilimento Wojciech e il parco di Lądek insieme alla Wielka Pieniawa e alle passeggiate di Polanica-Zdrój.',
        placeIds: [
          'terme-ladek-stabilimento-wojciech',
          'terme-ladek-parco-termale',
          'terme-polanica-wielka-pieniawa',
          'terme-polanica-passeggiata-termale',
          'terme-polanica-parco-delle-sculture',
        ]
      }
    ]
  },

  'boleslawiec-legnica': {
    geography:
      'Nella pianura occidentale della Bassa Slesia attraversata dai fiumi Kaczawa e Bóbr lungo il grande asse di collegamento tra Breslavia e la Germania.',
    historyIntroExtra: [
      'A Legnica sorse una delle più importanti sedi principesche dei Piast di Slesia (che nel 1675 vide estinguersi con Giorgio Guglielmo l’ultimo sovrano della dinastia polacca originaria); Bolesławiec si sviluppò invece come centro murato mercantile sulla strada verso la Lusazia e patria indiscussa del gres ceramico bianco-blu.'
    ],
    distinctiveTraitsExtra: [
      'Mausoleo dei Piast nella chiesa di San Giovanni a Legnica (1677–1679), capolavoro scultoreo barocco in memoria dell’ultima stirpe Piast.',
      'Spettacolare viadotto ferroviario ottocentesco a 35 archi in pietra arenaria sul fiume Bóbr a Bolesławiec.'
    ],
    zones: [
      {
        id: 'bol-boleslawiec',
        title: 'Bolesławiec: Capitale della Ceramica e Città Murata',
        subtitle: 'Museo della Ceramica, Piazza del Mercato e Basilica',
        description: 'La storia della ceramica decorata a timbro, l’elegante piazza del mercato, il castello e la Basilica dell’Assunzione.',
        placeIds: [
          'bolesl-boleslawiec-museo-della-ceramica',
          'bolesl-boleslawiec-piazza-del-mercato',
          'bolesl-boleslawiec-basilica-dell-assunzione',
          'bolesl-boleslawiec-castello',
        ]
      },
      {
        id: 'bol-legnica',
        title: 'Legnica: Castello dei Piast, Mausoleo e Rynek',
        subtitle: 'La città dei duchi slesiani e del Museo del Rame',
        description: 'Il grande Castello Piast, il Mausoleo dinastico, la Cattedrale, la Chiesa di Santa Maria, il Rynek e il Museo del Rame.',
        placeIds: [
          'bolesl-legnica-castello-dei-piast',
          'bolesl-legnica-mausoleo-dei-piast',
          'bolesl-legnica-cattedrale-dei-santi-pietro-e-pao',
          'bolesl-legnica-chiesa-di-santa-maria',
          'bolesl-legnica-piazza-del-mercato',
          'bolesl-legnica-museo-del-rame',
        ]
      }
    ]
  },

  'barycz-castelli-slesiani': {
    geography:
      'Tra i bacini alluvionali e le oasi di stagni del fiume Barycz a nord di Breslavia e la corona di antiche città fortificate dei Piast nella Bassa Slesia centrale tra Głogów, Oleśnica, Środa Śląska, Strzegom, Bolków e Lwówek Śląski.',
    historyIntroExtra: [
      'Nel 1985–1988 a Środa Śląska durante lavori edili venne alla luce uno dei ritrovamenti medievali più clamorosi d’Europa ("Tesoro di Środa"): migliaia di fiorini d’oro e una splendida corona regale trecentesca probabilmente appartenuta a Carlo IV di Boemia e impegnata a banchieri ebrei slesiani.'
    ],
    distinctiveTraitsExtra: [
      'Il trecentesco Tesoro di Środa Śląska custodito nel Museo Regionale, tra le più preziose oreficerie medievali dell’Europa centrale.',
      'Monumentale Castello Ducale di Oleśnica con cortile rinascimentale e l’imponente Basilica granitica dei Santi Pietro e Paolo a Strzegom.'
    ],
    zones: [
      {
        id: 'bar-valle',
        title: 'Valle del Barycz e Stagni di Milicz',
        subtitle: 'Riserve ornitologiche millenarie di origine cistercense',
        description: 'Gli antichi bacini di acquacoltura della carpa e il Parco Paesaggistico della Valle del Barycz, paradiso per gli uccelli acquatici.',
        placeIds: ['barycz-milicz-stagni-di-milicz', 'barycz-milicz-parco-paesaggistico-valle-di-baryc']
      },
      {
        id: 'bar-castelli',
        title: 'Città Storiche e Castelli Piasti della Bassa Slesia',
        subtitle: 'Środa Śląska, Oleśnica, Głogów, Strzegom, Bolków e Lwówek Śląski',
        description:
          'I grandi castelli ducali (Oleśnica, Bolków, Głogów), il celebre Tesoro di Środa Śląska e le imponenti chiese gotiche della pianura slesiana.',
        placeIds: [
          'barycz-sroda-slaska-tesoro-di-sroda',
          'barycz-sroda-slaska-chiesa-di-sant-andrea',
          'barycz-olesnica-castello',
          'barycz-olesnica-basilica-di-san-giovanni',
          'barycz-bolkow-castello',
          'barycz-strzegom-basilica-dei-santi-pietro-e-paol',
          'barycz-glogow-castello-dei-duchi',
          'barycz-glogow-collegiata-dell-assunzione',
          'barycz-lwowek-slaski-piazza-del-mercato-e-munici',
        ]
      }
    ]
  },

  'abbazie-cistercensi': {
    geography:
      'Quattro grandi poli monastici della Bassa Slesia distribuiti lungo la valle dell’Oder (Lubiąż), le colline di Trzebnica a nord di Breslavia, i contrafforti sudetici (Krzeszów) e la pianura meridionale verso Kłodzko (Henryków).',
    historyIntroExtra: [
      'A Trzebnica riposa nella grandiosa basilica Santa Edvige di Slesia (1174–1243), duchessa patrona della riconciliazione polacco-tedesca; a Henryków il celebre «Libro di Henryków» (Liber fundationis claustri Sanctae Mariae Virginis in Heinrichow, ca. 1270) tramanda la prima frase scritta intera in lingua polacca mai attestata.'
    ],
    distinctiveTraitsExtra: [
      'Facciata barocca di Lubiąż lunga 223 metri, più estesa di quella dello stesso Escorial vicino a Madrid.',
      'Il "Libro di Henryków" del XIII secolo (Patrimonio Memoria del Mondo UNESCO) con la prima frase in lingua polacca.'
    ],
    zones: [
      {
        id: 'abb-complessi',
        title: 'Lubiąż, Krzeszów, Henryków e Trzebnica',
        subtitle: 'Le quattro perle del monachesimo cistercense e del barocco slesiano',
        description:
          'L’immensa Abbazia di Lubiąż con la Sala dei Principi, la basilica e il Mausoleo Piast di Krzeszów, l’Abbazia e il Libro di Henryków, e il santuario di Santa Edvige a Trzebnica.',
        placeIds: [
          'abbazi-lubiaz-abbazia-cistercense',
          'abbazi-lubiaz-sala-dei-principi',
          'abbazi-krzeszow-abbazia',
          'abbazi-krzeszow-mausoleo-dei-piast',
          'abbazi-henrykow-abbazia-cistercense',
          'abbazi-henrykow-libro-di-henrykow',
          'abbazi-trzebnica-santuario-di-santa-edvige',
          'abbazi-trzebnica-abbazia',
          'abbazi-trzebnica-tomba-di-santa-edvige',
        ]
      }
    ]
  },

  'monti-sowie-sobota': {
    geography:
      'Tra l’isolato massiccio sacro dello Ślęża (718 m) che domina la pianura a sud di Breslavia e la dorsale gneissica dei Monti dei Gufi (Góry Sowie, 1.015 m) nei Sudeti centrali tra Walim, Głuszyca e Zagórze Śląskie.',
    historyIntroExtra: [
      'Nei Monti Sowie la presenza di estesi giacimenti minerari e valli riparate spinse il regime nazista ad avviare dal 1943 l’enigmatico progetto sotterraneo "Riese" ("Gigante"), scavando col lavoro forzato immensi sistemi di bunker e gallerie oggi esplorabili a Osówka e Walim; a pochi chilometri si incontrano il villaggio dei tessitori di Chełmsko Śląskie e il borgo climatico ottocentesco di Sokołowsko.'
    ],
    distinctiveTraitsExtra: [
      'I "Dodici Apostoli" di Chełmsko Śląskie (1707): undici superstiti case lignee seicentesche dei tessitori di lino con porticato.',
      'Sokołowsko, storico sanatorio fondato dal dottor Hermann Brehmer nel 1855, modello del celebre sanatorio di Davos di Thomas Mann.'
    ],
    zones: [
      {
        id: 'mon-riese-sowie',
        title: 'Monti Sowie, Progetto Riese e Castello di Grodno',
        subtitle: 'Complesso sotterraneo di Osówka e Walim e fortezza sul lago Bystrzyckie',
        description: 'Le gallerie militari del progetto Riese a Walim e Osówka, la dorsale boscosa dei Monti Sowie e il trecentesco Castello di Grodno.',
        placeIds: [
          'monti-walim-complesso-riese',
          'monti-walim-tunnel',
          'monti-gluszyca-complesso-sotterraneo-osowka',
          'monti-zagorze-slaskie-castello-di-grodno',
          'monti-pieszyce-sowie-monti-sowie',
        ]
      },
      {
        id: 'mon-sleza-borghi',
        title: 'Monte Ślęża, Chełmsko Śląskie, Sokołowsko e Szczawno-Zdrój',
        subtitle: 'Santuario celtico-slavo, case dei tessitori e parchi termali',
        description: 'La montagna sacra precristiana dello Ślęża presso Sobótka, le case lignee dei tessitori e i centri termali-climatici storici.',
        placeIds: [
          'monti-sobotka-monte-sleza',
          'monti-chelmsko-slaskie-case-dei-tessitori',
          'monti-sokolowsko-sanatorio-grunwald',
          'monti-szczawno-zdroj-parco-termale',
          'monti-szczawno-zdroj-wieza-panoramica',
        ]
      }
    ]
  },

  'zgorzelec-lusazia': {
    geography:
      'Nell’estremo lembo occidentale della Bassa Slesia tra le città gemelle di Zgorzelec e Görlitz sul fiume Nysa Łużycka, fino alle alte falesie granitiche delle Rudawy Janowickie, ai castelli di Czocha e Grodziec e alle creste dei Monti Iser sopra Świeradów-Zdrój.',
    historyIntroExtra: [
      'A est di Görlitz/Zgorzelec l’itinerario unisce alcune delle più spettacolari architetture castellane della Polonia meridionale — il maniero fiabesco di Czocha sospeso sopra le acque del lago di Leśna e il castello vulcanico di Grodziec — ai palazzi restaurati di Łomnica e Wojanów nella Valle di Jelenia Góra.'
    ],
    distinctiveTraitsExtra: [
      'Torre panoramica in legno "Sky Walk" a Świeradów-Zdrój e lo storico edificio termale in legno di Dom Zdrojowy (1899).',
      'Passaggi segreti, biblioteche nascoste e sale cavalieri all’interno del trecentesco Castello di Czocha sul lago di Leśna.'
    ],
    zones: [
      {
        id: 'zgo-confine-castelli',
        title: 'Zgorzelec / Görlitz e Castelli di Czocha e Grodziec',
        subtitle: 'Ponte di frontiera sull’Europa, rocche basaltiche e torri medievali',
        description: 'Il ponte pedonale tra Zgorzelec e la città storica di Görlitz insieme ai celebri castelli di Czocha a Leśna e di Grodziec.',
        placeIds: ['zgorze-zgorzelec-ponte-sulla-neisse', 'zgorze-zgorzelec-gorlitz-oltre-il-confine-german', 'zgorze-lesna-castello-di-czocha', 'zgorze-grodziec-castello-di-grodziec']
      },
      {
        id: 'zgo-palazzi-monti',
        title: 'Rudawy Janowickie, Palazzi di Łomnica/Wojanów e Świeradów-Zdrój',
        subtitle: 'Rocce granitiche di Sokoliki, residenze storiche e passeggiate nei Monti Iser',
        description:
          'Le rovine di Bolczów e le torri granitiche delle Rudawy Janowickie, i palazzi della Valle di Jelenia Góra e le terme con Sky Walk a Świeradów-Zdrój.',
        placeIds: [
          'zgorze-rudawy-janowickie-castello-di-bolczow',
          'zgorze-rudawy-janowickie-skaly-rudawskie-sokolik',
          'zgorze-myslakowice-lomnica-palazzo-di-lomnica',
          'zgorze-myslakowice-wojanow-palazzo-di-wojanow',
          'zgorze-swieradow-zdroj-parco-termale-e-casa-term',
          'zgorze-swieradow-zdroj-sky-walk',
        ]
      }
    ]
  },

  'lagow-zagan': {
    geography:
      'Nella parte centro-meridionale del Voivodato di Lubusz tra i due laghi glaciali gemelli collegati dallo stretto istmo di Łagów a nord e le città storiche ducali di Żagań e Żary lungo il bacino del fiume Bóbr a sud.',
    historyIntroExtra: [
      'A Żagań (Sagan), il geniale astronomo Giovanni Keplero trascorse gli ultimi anni della propria vita tra il 1628 e il 1630 al servizio di Albrecht von Wallenstein, mentre nel marzo 1944 dal vicino campo di prigionia tedesco Stalag Luft III scattò la celebre "Grande Fuga" dei piloti alleati attraverso il tunnel "Harry".'
    ],
    distinctiveTraitsExtra: [
      'Complesso dell’Abbazia Agostiniana di Żagań con la storica sala della Biblioteca dalla volta acustica "parlante".',
      'Museo dei Prigionieri di Guerra (Stalag Luft III) nella pineta a sud di Żagań dedicato alla leggendaria fuga del 1944.'
    ],
    zones: [
      {
        id: 'laz-lagow',
        title: 'Łagów: Castello dei Giovanniti e Laghi Glaciali',
        subtitle: 'La "Perla della Terra di Lubusz" fra acque e foreste',
        description: 'Il trecentesco castello dell’Ordine di San Giovanni sull’istmo tra Lago Łagowskie e Lago Trześniowskie e il parco paesaggistico.',
        placeIds: ['lagow-lagow-castello-dei-cavalieri', 'lagow-lagow-lago-lagowskie', 'lagow-lagow-parco-paesaggistico']
      },
      {
        id: 'laz-zagan-zary',
        title: 'Żagań e Żary: Principati Barocchi, Biblioteca e Memoria',
        subtitle: 'Palazzi ducali, abbazia agostiniana e Museo della Grande Fuga',
        description: 'Il Palazzo dei Principi, l’abbazia e la biblioteca di Żagań con lo Stalag Luft III insieme al castello e parco Promnitz di Żary.',
        placeIds: [
          'lagow-zagan-palazzo-dei-principi',
          'lagow-zagan-abbazia-agostiniana',
          'lagow-zagan-biblioteca-abbaziale',
          'lagow-zagan-museo-della-prigionia-di-guerra',
          'lagow-zary-castello-dei-ballestrem',
          'lagow-zary-promnitz-park',
        ]
      }
    ]
  }
};

