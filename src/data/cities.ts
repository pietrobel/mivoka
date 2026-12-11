import { City } from '../types/guide';
import { ALL_CITY_PRACTICAL } from './cityPracticalInfo';
import { CITY_ENRICHMENTS } from './cityEnrichments';

const RAW_CITIES: City[] = [
  // ============================================================================
  // DUE CITTÀ MODELLO: CRACOVIA & BRESLAVIA
  // ============================================================================
  {
    id: 'cracovia',
    nameIt: 'Cracovia',
    namePl: 'Kraków',
    voivodeshipId: 'piccola-polonia',
    lat: 50.0647,
    lon: 19.9450,
    isMajorHub: true,
    featured: true,
    imageKey: 'krakow-wawel',
    imageCaption: 'La collina del Wawel e la Vistola a Cracovia nelle ore serali.',
    overview:
      'Capitale storica e spirituale della Polonia fino alla fine del Cinquecento, Cracovia conserva intatto un tessuto urbano medievale e rinascimentale risparmiato dalle distruzioni della Seconda guerra mondiale, dominato dalla collina reale del Wawel e dalla più grande piazza medievale d’Europa.',
    geography:
      'Adagiata lungo l’alta valle della Vistola (Wisła) a circa 219 metri sul livello del mare, nel punto in cui i rilievi calcarei dell’altopiano di Cracovia-Częstochowa incontrano i primi contrafforti dei Carpazi.',
    historyIntro: [
      'Sorta su una collina calcarea fortificata sopra la Vistola già nell’VIII-IX secolo, Cracovia divenne nel 1038 la capitale del Regno di Polonia sotto Casimiro il Restauratore. Dopo le devastazioni mongole del 1241, la città fu rifondata nel 1257 secondo il diritto di Magdeburgo con l’attuale impianto a scacchiera attorno al Rynek Główny.',
      'Il XIV secolo, sotto Casimiro il Grande, segnò l’apogeo medievale con la ricostruzione in pietra del Wawel e la fondazione nel 1364 dell’Università di Cracovia (poi Università Jagellonica), seconda università dell’Europa centrale dopo Praga. Tra Quattrocento e Cinquecento gli Jagelloni chiamarono architetti e scultori italiani, trasformando il castello reale in uno dei più precoci complessi rinascimentali a nord delle Alpi.',
      'Anche dopo il trasferimento della corte a Varsavia tra il 1596 e il 1609 e le spartizioni settecentesche che la inclusero nella Galizia asburgica, Cracovia rimase il simbolo dell’identità nazionale polacca, fucina artistica della "Giovane Polonia" (Młoda Polska) di fine Ottocento. Durante l’occupazione nazista (1939-1945) fu sede del Governatorato Generale: la popolazione ebraica fu confinata nel ghetto di Podgórze e sterminata, mentre la città fisica uscì intatta dal conflitto.'
    ],
    distinctiveTraits: [
      'Centro storico circondato dall’anello verde dei Planty, nato al posto delle mura medievali demolite nell’Ottocento.',
      'Stratificazione di stili dal romanico e gotico in mattoni al Rinascimento italiano di Bartolomeo Berrecci e al barocco.',
      'Città universitaria vivace, con il Collegium Maius dove studiò Niccolò Copernico.',
      'Sviluppata identità di quartieri autonomi: l’antica città regia, il quartiere ebraico di Kazimierz, il quartiere industriale di Podgórze e la città operaia socialista di Nowa Huta.'
    ],
    recommendedDuration: '3–4 giorni completi (4–5 giorni includendo Wieliczka e Oświęcim)',
    zones: [
      {
        id: 'krk-stare-miasto',
        title: 'Centro Storico (Stare Miasto) e Strada Reale',
        subtitle: 'Il cuore medievale cinto dai giardini dei Planty',
        description:
          'Dalla Porta di San Floriano al Rynek Główny lungo la Ulica Floriańska e la Ulica Grodzka, toccando le grandi basiliche dei Francescani e dei Domenicani.',
        placeIds: [
          'krk-rynek-glowny',
          'krk-basilica-santa-maria',
          'krk-collegium-maius',
          'krk-francescani-wyspianski',
          'krk-domenicani-trinita',
          'krk-pietro-paolo-kanonicza',
          'krk-barbakan-florianska',
          'krk-sukiennice-galleria',
        ]
      },
      {
        id: 'krk-wawel',
        title: 'Collina del Wawel',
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
          'Fondata da Casimiro il Grande su un’isola della Vistola, Kazimierz accolse dal 1495 la comunità ebraica di Cracovia, conservando sette sinagoghe storiche accanto a monumentali chiese gotiche.',
        placeIds: ['krk-kazimierz-sinagoga']
      },
      {
        id: 'krk-podgorze-nowahuta',
        title: 'Podgórze e Nowa Huta',
        subtitle: 'La riva destra della Vistola e la città pianificata del Novecento',
        description:
          'Oltre la Vistola si toccano le pagine più intense del XX secolo: l’area del ghetto nazista a Podgórze con la Fabbrica di Oskar Schindler e, a est, il grandioso esperimento urbanistico socialista di Nowa Huta.',
        placeIds: ['krk-fabbrica-schindler', 'krk-nowa-huta']
      },
      {
        id: 'krk-dintorni',
        title: 'Dintorni immediati e Parco Nazionale di Ojców',
        subtitle: 'Carso, abbazie fluviali e antiche miniere di sale',
        description:
          'A meno di 25 km dal centro si trovano l’abbazia benedettina di Tyniec sulla Vistola, le gole calcaree di Ojców e le celebrazioni sotterranee di Wieliczka.',
        placeIds: ['wieliczka-miniera', 'ojcow-parco-nazionale']
      }
    ],
    nearbyIds: ['wieliczka', 'oswiecim', 'tarnow', 'zakopane']
  },
  {
    id: 'breslavia',
    nameIt: 'Breslavia',
    namePl: 'Wrocław',
    voivodeshipId: 'bassa-slesia',
    lat: 51.1079,
    lon: 17.0385,
    isMajorHub: true,
    featured: true,
    imageKey: 'wroclaw-rynek',
    imageCaption: 'Il Rynek di Breslavia con le case patrizie policrome e la facciata orientale del Municipio gotico.',
    overview:
      'Metropoli fluviale della Bassa Slesia costruita su dodici isole dell’Oder collegate da oltre cento ponti, Breslavia riflette nei suoi monumenti mille anni di intreccio storico tra Polonia, Boemia, Impero asburgico e Prussia, coronato da un’eccezionale ricostruzione postbellica.',
    geography:
      'Estesa nella pianura slesiana a 120 metri d’altitudine attorno al punto in cui l’Oder (Odra) si ramifica in numerosi bracci secondari e canali navigabili (Oława, Ślęza, Bystrzyca, Widawa).',
    historyIntro: [
      'Fondata probabilmente dal duca boemo Vratislao I nel X secolo sull’isola di Ostrów Tumski, Breslavia fu incorporata nello Stato dei Piast intorno al 990; nel 1000 divenne sede di uno dei primi vescovadi polacchi. Dopo l’invasione mongola del 1241 la città sulla riva sinistra fu riprogettata attorno all’immenso Rynek.',
      'Nel XIV secolo il Ducato di Breslavia passò alla Corona di Boemia, poi agli Asburgo (1526) e infine alla Prussia di Federico il Grande nel 1742. Con il nome di Breslau crebbe come grande polo universitario, mercantile e modernista della Germania orientale.',
      'Nel 1945 l’assedio della "Festung Breslau" ridusse in macerie circa il 70% della città. Assegnata alla Polonia, fu ripopolata in larga parte da cittadini polacchi provenienti da Leopoli (Lwów) e dalle regioni centrali, che intrapresero una ricostruzione monumentale e trasferirono qui istituzioni storiche come l’Ossolineum e il Panorama di Racławice.'
    ],
    distinctiveTraits: [
      'Città d’acqua e di ponti costruita su un arcipelago fluviale attorno a Ostrów Tumski e all’Isola della Sabbia.',
      'Uno dei più straordinari municipi gotico-rinascimentali dell’Europa centrale nel cuore del Rynek.',
      'Quartiere dei Quattro Templi dove sinagoga, chiesa cattolica, chiesa evangelica e cattedrale ortodossa distano poche centinaia di metri.',
      'Patrimonio modernista d’avanguardia del primo Novecento, culminante nella Sala del Centenario (UNESCO).'
    ],
    recommendedDuration: '2,5–3 giorni completi',
    zones: [
      {
        id: 'wro-rynek',
        title: 'Centro Storico e Piazza del Mercato (Rynek)',
        subtitle: 'La piazza mercantile tardomedievale, le chiese gotiche e il Convento di San Bernardino',
        description:
          'Attorno al grande isolato centrale occupato dal Municipio Vecchio e dalle case dei mercanti, il Rynek e le vie limitrofe custodiscono le chiese gotiche e l’ex complesso bernardino oggi sede del Museo dell’Architettura.',
        placeIds: [
          'wro-rynek',
          'wro-ratusz',
          'wro-panorama-raclawice',
          'wro-chiesa-san-bernardino-museo-architettura',
        ]
      },
      {
        id: 'wro-ostrow-tumski',
        title: 'Ostrów Tumski e le Isole dell’Oder',
        subtitle: 'L’antica isola della cattedrale illuminata ancora dai lampioni a gas',
        description:
          'Nucleo primigenio della città, raggiungibile attraverso il ponte pedonale Tumski, conserva atmosfere raccolte tra chiese gotiche in mattoni rossi e palazzi vescovili.',
        placeIds: ['wro-ostrow-tumski', 'wro-chiesa-santi-giacomo-vincenzo']
      },
      {
        id: 'wro-universita-templi',
        title: 'Università Barocca e Quartiere dei Quattro Templi',
        subtitle: 'Il complesso gesuitico sull’Oder e il crocevia della tolleranza religiosa',
        description:
          'Lungo la riva meridionale dell’Oder sorge il monumentale palazzo universitario barocco; poco a ovest si apre il distretto storico di Włodkowica, simbolo di dialogo confessionale.',
        placeIds: ['wro-aula-leopoldina', 'wro-quattro-templi']
      },
      {
        id: 'wro-centenario',
        title: 'Complesso del Centenario e Parco Szczytnicki',
        subtitle: 'Architettura protomodernista UNESCO e grandi spazi verdi orientali',
        description:
          'Sulla grande isola verde a est del centro si incontrano il capolavoro in cemento armato di Max Berg (1913), la pergola con fontana multimediale, il giardino giapponese e lo Zoo con l’Afrykarium.',
        placeIds: ['wro-hala-stulecia', 'wro-parco-szczytnicki']
      }
    ],
    nearbyIds: ['swidnica', 'walbrzych', 'opole', 'jelenia-gora']
  },

  // ============================================================================
  // ALTRE CITTÀ DELLA PICCOLA POLONIA E BASSA SLESIA
  // ============================================================================
  {
    id: 'wieliczka',
    nameIt: 'Wieliczka',
    namePl: 'Wieliczka',
    voivodeshipId: 'piccola-polonia',
    lat: 49.9873,
    lon: 20.0648,
    overview:
      'Cittadina alle porte sud-orientali di Cracovia celebre nel mondo per la sua antichissima miniera di salgemma attiva ininterrottamente dal XIII secolo al 1996, con cappelle scolpite interamente nel sale.',
    geography: 'Ai piedi dei contrafforti carpatici di Wieliczka, 13 km a sud-est dal centro di Cracovia.',
    historyIntro: [
      'Già in epoca preistorica le sorgenti salmastre dell’area venivano sfruttate per bollitura; dalla fine del XIII secolo l’estrazione passò allo scavo sotterraneo del salgemma.',
      'Le "Żupy krakowskie" (saline reali di Cracovia e Bochnia) finanziarono per secoli fino a un terzo delle entrate della Corona polacca e la costruzione di molti edifici del Wawel e dell’Università.'
    ],
    distinctiveTraits: [
      'Oltre 245 km di gallerie distribuite su nove livelli fino a 327 metri di profondità.',
      'Microclima sotterraneo ipoallergenico sfruttato anche per cure respiratorie.'
    ],
    recommendedDuration: 'Mezza giornata',
    zones: [
      {
        id: 'wie-miniera',
        title: 'Complesso delle Saline Reali',
        description: 'Pozzi storici (Daniłowicz e Regis), Castello delle Saline e museo geologico.',
        placeIds: ['wieliczka-miniera']
      }
    ],
    nearbyIds: ['cracovia', 'tarnow']
  },
  {
    id: 'oswiecim',
    nameIt: 'Oświęcim (Auschwitz-Birkenau)',
    namePl: 'Oświęcim',
    voivodeshipId: 'piccola-polonia',
    lat: 50.0343,
    lon: 19.2098,
    overview:
      'Antica città ducale alla confluenza della Soła nella Vistola, legata indelebilmente alla storia universale per la presenza alla sua periferia del complesso concentrazionario e di sterminio nazista di Auschwitz-Birkenau.',
    geography: 'Nell’estremo lembo occidentale della Piccola Polonia, circa 60 km a ovest di Cracovia.',
    historyIntro: [
      'Fondata nel XII secolo come centro ducale dei Piast e poi fiorente cittadina con oltre metà della popolazione di religione ebraica prima del 1939.',
      'Nel 1940 la Germania nazista vi istituì il campo di concentramento KL Auschwitz I nelle ex caserme dell’artiglieria polacca, ampliato dal 1941 con il campo di sterminio di Auschwitz II-Birkenau a Brzezinka.'
    ],
    distinctiveTraits: [
      'Luogo commemorativo tutelato dall’UNESCO come monito contro il genocidio.',
      'Centro Ebraico di Oświęcim e unica sinagoga superstite (Chevra Lomdei Mishnayot) nel centro cittadino.'
    ],
    recommendedDuration: 'Mezza giornata – 1 giornata intera',
    zones: [
      {
        id: 'osw-memoriale',
        title: 'Memoriale e Museo di Auschwitz-Birkenau',
        description: 'I due settori principali conservati di Auschwitz I e Birkenau (distanti circa 3 km).',
        placeIds: ['auschwitz-memoriale']
      }
    ],
    nearbyIds: ['cracovia', 'katowice', 'pszczyna-tarnowskie']
  },
  {
    id: 'zakopane',
    nameIt: 'Zakopane e Monti Tatra',
    namePl: 'Zakopane / Tatry',
    voivodeshipId: 'piccola-polonia',
    lat: 49.2992,
    lon: 19.9496,
    overview:
      'Principale stazione alpina della Polonia e capitale culturale dei montanari Górale, porta d’accesso alle guglie granitiche, ai laghi glaciali e alle valli del Parco Nazionale dei Tatra.',
    geography: 'Nella conca del Podhale ai piedi della catena dei Tatra (830–1.000 m s.l.m.), circa 110 km a sud di Cracovia.',
    historyIntro: [
      'Da piccolo villaggio di pastori e fonderie ottocentesche, Zakopane fu scoperta alla fine del XIX secolo da medici, pittori e scrittori polacchi (Tytus Chałubiński, Stanisław Witkiewicz) che la trasformarono in un cenacolo intellettuale e sanitario.',
      'Stanisław Witkiewicz codificò lo "Stile di Zakopane", fondendo la carpenteria tradizionale dei montanari con linee liberty e motivi folclorici.'
    ],
    distinctiveTraits: [
      'Architettura in legno intagliato dello Stile di Zakopane (Villa Koliba, Cappella di Jaszczurówka).',
      'Accesso diretto alle vette più alte della Polonia e a valli iconiche come Dolina Kościeliska e Morskie Oko.'
    ],
    recommendedDuration: '2–3 giorni',
    zones: [
      {
        id: 'zak-citta',
        title: 'Zakopane e Via Krupówki',
        description: 'Il centro pedonale, le storiche ville lignee di Kościeliska e la collina panoramica di Gubałówka.',
        placeIds: ['zakopane-stile-legno']
      },
      {
        id: 'zak-tatra',
        title: 'Parco Nazionale dei Tatra',
        description: 'L’unica catena montuosa di tipo alpino in Polonia, con laghi glaciali e sentieri segnalati.',
        placeIds: ['tatra-morskie-oko']
      }
    ],
    nearbyIds: ['cracovia', 'wieliczka']
  },
  {
    id: 'tarnow',
    nameIt: 'Tarnów e Chiese in legno',
    namePl: 'Tarnów',
    voivodeshipId: 'piccola-polonia',
    lat: 50.0121,
    lon: 20.9858,
    overview:
      'Elegante città rinascimentale della Piccola Polonia orientale, crocevia tra Cracovia e le valli dei Carpazi ricche di chiese lignee gotiche UNESCO e villaggi dipinti come Zalipie.',
    geography: 'Nell’avampaese carpatico lungo il fiume Biała, 80 km a est di Cracovia.',
    historyIntro: [
      'Fondata nel 1330, Tarnów raggiunse il massimo splendore nel XVI secolo sotto i magnati Tarnowski, conservando uno splendido municipio rinascimentale e profonde testimonianze della storia ebraica e della comunità rom.'
    ],
    distinctiveTraits: [
      'Piazza del Mercato rinascimentale con portici e municipio a coronamento attico.',
      'Base ideale per esplorare le chiese lignee della Piccola Polonia e Kalwaria Zebrzydowska a ovest.'
    ],
    recommendedDuration: '1 giornata',
    zones: [
      {
        id: 'tar-patrimonio',
        title: 'Chiese in legno e Santuari della Piccola Polonia',
        description: 'Capolavori di architettura sacra lignea e paesaggi devozionali nei dintorni e lungo l’arco precarpatico.',
        placeIds: ['malopolska-chiese-legno', 'kalwaria-zebrzydowska']
      }
    ],
    nearbyIds: ['cracovia', 'sandomierz', 'rzeszow']
  },
  {
    id: 'swidnica',
    nameIt: 'Świdnica e Jawor',
    namePl: 'Świdnica / Jawor',
    voivodeshipId: 'bassa-slesia',
    lat: 50.8438,
    lon: 16.4886,
    overview:
      'Due antiche città ducali ai piedi dei Sudeti famose in tutta Europa per le monumentali Chiese della Pace (Kościoły Pokoju), i più grandi edifici sacri a graticcio del mondo, iscritti nel Patrimonio UNESCO.',
    geography: 'Nella pianura pre-sudetica della Bassa Slesia centrale, 55 km a sud-ovest di Breslavia.',
    historyIntro: [
      'Dopo la Guerra dei Trent’anni (Pace di Vestfalia, 1648), l’imperatore cattolico Ferdinando III permise ai protestanti della Slesia di erigere tre chiese a condizioni severissime: fuori dalle mura cittadine, senza campanili né campane e utilizzando soltanto materiali deperibili (legno, paglia e argilla).',
      'Le comunità luterane costruirono in tempi rapidissimi edifici di dimensioni cattedralizie, decorati internamente da straordinari apparati barocchi.'
    ],
    distinctiveTraits: [
      'Chiese a graticcio capaci di ospitare fino a 7.500 fedeli (Świdnica).',
      'Cattedrale gotica di Świdnica con uno dei campanili più alti della Polonia (oltre 100 m).'
    ],
    recommendedDuration: '1 giornata',
    zones: [
      {
        id: 'swi-pace',
        title: 'Le Chiese della Pace UNESCO',
        description: 'I due edifici superstiti del XVII secolo a Świdnica e Jawor.',
        placeIds: ['swidnica-chiesa-pace']
      }
    ],
    nearbyIds: ['breslavia', 'walbrzych', 'jelenia-gora']
  },
  {
    id: 'walbrzych',
    nameIt: 'Wałbrzych e Castello di Książ',
    namePl: 'Wałbrzych / Książ',
    voivodeshipId: 'bassa-slesia',
    lat: 50.8422,
    lon: 16.2918,
    overview:
      'Città mineraria storica tra le verdi valli dei Monti Wałbrzyskie, celebre soprattutto per lo spettacolare Castello di Książ arroccato su un promontorio roccioso e per il centro culturale della Vecchia Miniera.',
    geography: 'Nei Sudeti centrali, circa 70 km a sud-ovest di Breslavia.',
    historyIntro: [
      'Sorta attorno ai giacimenti di carbone fossile sfruttati fino agli anni Novanta, Wałbrzych custodisce oggi l’imponente complesso della Stara Kopalnia e, nel parco paesaggistico a nord, il castello dei principi Hochberg von Pless.'
    ],
    distinctiveTraits: [
      'Terzo castello più grande della Polonia (oltre 400 stanze) e gallerie sotterranee scavate durante il progetto nazista "Riese".',
      'Serre storiche di palme (Palmiarnia) volute dai principi Hochberg.'
    ],
    recommendedDuration: '1 giornata',
    zones: [
      {
        id: 'wal-ksiaz',
        title: 'Promontorio di Książ',
        description: 'Il castello monumentale, le terrazze fiorite e i sotterranei della Seconda guerra mondiale.',
        placeIds: ['ksiaz-castello']
      }
    ],
    nearbyIds: ['swidnica', 'jelenia-gora', 'breslavia']
  },
  {
    id: 'jelenia-gora',
    nameIt: 'Jelenia Góra e Monti dei Giganti',
    namePl: 'Jelenia Góra / Karkonosze',
    voivodeshipId: 'bassa-slesia',
    lat: 50.9032,
    lon: 15.7347,
    overview:
      'Porta d’ingresso alla "Valle dei Palazzi e dei Giardini" e alle spettacolari dorsali granitiche del Parco Nazionale dei Monti dei Giganti (Karkonosze), al confine con la Boemia.',
    geography: 'Nella conca di Jelenia Góra circondata da quattro catene montuose dei Sudeti occidentali.',
    historyIntro: [
      'Jelenia Góra si arricchì nel XVII-XVIII secolo grazie al commercio dei lini slesiani. Nell’Ottocento la valle circostante divenne luogo di villeggiatura della nobiltà prussiana, che vi eresse oltre trenta residenze in stile romantico e neogotico.'
    ],
    distinctiveTraits: [
      'Chiesa lignea norvegese (Świątynia Wang) trasferita nel 1842 a Karpacz dalla Norvegia.',
      'Vetta dello Śnieżka (1.603 m) e circhi glaciali di Śnieżne Kotły.'
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'jel-karkonosze',
        title: 'Monti dei Giganti (Karkonosze) e Karpacz',
        description: 'Sentieri alpini sui Sudeti, cascate granitiche e architettura nordica di Wang.',
        placeIds: ['karkonosze-parco']
      }
    ],
    nearbyIds: ['walbrzych', 'swidnica', 'breslavia', 'zielona-gora']
  },

  // ============================================================================
  // MASOVIA
  // ============================================================================
  {
    id: 'varsavia',
    nameIt: 'Varsavia',
    namePl: 'Warszawa',
    voivodeshipId: 'masovia',
    lat: 52.2297,
    lon: 21.0122,
    isMajorHub: true,
    imageKey: 'warsaw-old-town',
    imageCaption: 'La Piazza del Castello Reale e la Colonna di Sigismondo III a Varsavia.',
    overview:
      'Capitale della Polonia dal XVII secolo e metropoli dinamica sulle rive della Vistola, Varsavia è celebre in tutto il mondo per la ricostruzione filologica della sua Città Vecchia dopo la distruzione quasi totale del 1944, affiancata a parchi regali barocchi e musei di rilievo internazionale.',
    geography:
      'Estesa su entrambe le sponde della Vistola nella pianura masoviana, con il centro storico arroccato sull’alta scarpata occidentale del fiume.',
    historyIntro: [
      'Fondata alla fine del XIII secolo come roccaforte dei Duchi di Masovia, Varsavia acquisì un ruolo centrale quando re Sigismondo III Vasa vi spostò la corte reale tra il 1596 e il 1611.',
      'Nel Settecento conobbe un’intensa stagione illuminista sotto l’ultimo re Stanislao Augusto Poniatowski, autore dei giardini di Łazienki e promotore della Costituzione del 3 maggio 1791.',
      'Durante la Seconda guerra mondiale fu devastata prima dalla distruzione del Ghetto (1943) e poi dalla sistematica demolizione seguita all’Insurrezione di Varsavia (1944). Tra il 1945 e gli anni Sessanta i cittadini e gli architetti ricostruirono pietra su pietra la Città Vecchia utilizzando rilievi topografici e dipinti del Canaletto (Bernardo Bellotto).'
    ],
    distinctiveTraits: [
      'Unica capitale europea ricostruita integralmente dopo la guerra e riconosciuta dall’UNESCO proprio per questo sforzo collettivo.',
      'Lunga Strada Reale (Trakt Królewski) che unisce il Castello Reale al parco di Łazienki e al palazzo di Wilanów.',
      'Grandi musei contemporanei di architettura innovativa (POLIN, Museo dell’Insurrezione).'
    ],
    recommendedDuration: '3 giorni completi',
    zones: [
      {
        id: 'waw-stare-miasto',
        title: 'Città Vecchia (Stare Miasto), Città Nuova e Castello Reale',
        subtitle: 'Il cuore ricostruito sul crinale della Vistola con i conventi storici',
        description:
          'Piazza del Castello, Colonna di Sigismondo, piazza del Mercato della Città Vecchia, fortificazioni del Barbacane e chiesa francescana della Città Nuova.',
        placeIds: [
          'waw-stare-miasto',
          'waw-castello-reale',
          'waw-cattedrale-san-giovanni',
          'waw-chiesa-francescani',
        ]
      },
      {
        id: 'waw-strada-reale',
        title: 'Strada Reale, Piazza Piłsudski, Łazienki e Wilanów',
        subtitle: 'I grandi palazzi, le chiese monumentali e i parchi dei sovrani verso sud',
        description:
          'Da Krakowskie Przedmieście con la Chiesa di Sant’Anna fino alla Tomba del Milite Ignoto nel Giardino Sassone, ai giardini classici sul lago di Łazienki e al palazzo barocco di Wilanów.',
        placeIds: [
          'waw-krakowskie-przedmiescie',
          'waw-chiesa-sant-anna',
          'waw-tomba-milite-giardino-sassone',
          'waw-lazienki',
          'waw-wilanow',
        ]
      },
      {
        id: 'waw-memoria',
        title: 'Muranów e Wola: Storia e Memoria del Novecento',
        subtitle: 'Eredità ebraica millenaria e memoria della Resistenza',
        description:
          'Nel quartiere sorto sulle rovine del Ghetto di Varsavia il Museo POLIN racconta mille anni di vita ebraica; a Wola il Museo dell’Insurrezione documenta i 63 giorni del 1944.',
        placeIds: ['waw-polin', 'waw-insurrezione']
      }
    ],
    nearbyIds: ['zelazowa-wola', 'plock', 'lodz', 'kazimierz-dolny']
  },
  {
    id: 'zelazowa-wola',
    nameIt: 'Żelazowa Wola e Parco di Kampinos',
    namePl: 'Żelazowa Wola / Kampinos',
    voivodeshipId: 'masovia',
    lat: 52.2543,
    lon: 20.3119,
    overview:
      'Casa natale del compositore Fryderyk Chopin immersa in un parco botanico sull’Utrata, adiacente alle foreste di pini e alle dune sabbiose del Parco Nazionale di Kampinos.',
    geography: 'Circa 50 km a ovest di Varsavia, lungo la pianura della Bzura.',
    historyIntro: [
      'Qui nacque nel 1810 Fryderyk Chopin nella dépendance di una tenuta nobiliare; oggi la residenza ospita un museo biografico e concerti estivi all’aperto.'
    ],
    distinctiveTraits: [
      'Parco di sette ettari con oltre 10.000 specie botaniche.',
      'Sentieri tra antiche dune continentali e zone umide a ridosso della capitale.'
    ],
    recommendedDuration: 'Mezza giornata – 1 giornata',
    zones: [
      {
        id: 'zel-natura',
        title: 'Natura e Memorie di Chopin',
        description: 'Boschi di Kampinos e luoghi chopiniani della Masovia occidentale.',
        placeIds: ['kampinos-parco']
      }
    ],
    nearbyIds: ['varsavia', 'lowicz-nieborow', 'plock']
  },
  {
    id: 'plock',
    nameIt: 'Płock',
    namePl: 'Płock',
    voivodeshipId: 'masovia',
    lat: 52.5468,
    lon: 19.7064,
    overview:
      'Antichissima città della Masovia arroccata su un’alta scarpata della Vistola, capitale storica dei sovrani Ladislao Ermanno e Boleslao III Boccatorta tra XI e XII secolo.',
    geography: 'Sulla riva destra della Vistola, circa 110 km a nord-ovest di Varsavia.',
    historyIntro: [
      'Sede di uno dei più antichi vescovadi polacchi (1075), conserva sulla Collina di Tumskie la Cattedrale con le tombe dei sovrani Piast e un notevole Museo della Secessione (Art Nouveau).'
    ],
    distinctiveTraits: [
      'Panorama spettacolare dalla scarpata di 50 metri sulla Vistola.',
      'Copia fedele delle celebri Porte di Płock del XII secolo nella Cattedrale.'
    ],
    recommendedDuration: 'Mezza giornata – 1 giornata',
    zones: [
      {
        id: 'plo-tumskie',
        title: 'Collina di Tumskie',
        description: 'Complesso cattedrale e resti del castello dei Duchi di Masovia.',
        placeIds: ['plock-tumskie']
      }
    ],
    nearbyIds: ['varsavia', 'torun', 'zelazowa-wola']
  },

  // ============================================================================
  // POMERANIA
  // ============================================================================
  {
    id: 'danzica',
    nameIt: 'Danzica',
    namePl: 'Gdańsk',
    voivodeshipId: 'pomerania',
    lat: 54.3520,
    lon: 18.6466,
    isMajorHub: true,
    imageKey: 'gdansk-motlawa',
    imageCaption: 'Il lungofiume della Motława a Danzica con l’antica Gru portuale in legno e mattoni.',
    overview:
      'Grande città portuale anseatica affacciata sul Golfo di Danzica, protagonista sia dei commerci baltici del Cinquecento sia della storia contemporanea europea come luogo d’inizio della Seconda guerra mondiale e culla del movimento Solidarność.',
    geography:
      'Alla foce del ramo occidentale della Vistola (Martwa Wisła) e della Motława nel Mar Baltico, cuore della metropoli costiera chiamata Tripla Città (Trójmiasto) insieme a Sopot e Gdynia.',
    historyIntro: [
      'Fondata nel X secolo alla foce della Vistola, Danzica crebbe sotto il dominio dell’Ordine Teutonico (1308–1454) e poi come Città Regia autonoma della Corona polacca, diventando nel XVI-XVII secolo il porto più ricco dell’Europa nord-orientale grazie alle esportazioni di grano e legname e al commercio dell’ambra.',
      'Tra il 1920 e il 1939 ebbe lo status di Città Libera sotto l’egida della Società delle Nazioni. Il 1° settembre 1939 l’attacco alla guarnigione polacca di Westerplatte diede inizio al secondo conflitto mondiale.',
      'Distrutta al 90% nel 1945, la Città Principale (Główne Miasto) fu accuratamente ricostruita negli anni Cinquanta. Nell’agosto 1980 gli scioperi dei Cantieri Navali Lenin guidati da Lech Wałęsa diedero vita al sindacato indipendente Solidarność.'
    ],
    distinctiveTraits: [
      'Facciate alte e strette di influenza fiammingo-olandese lungo la Via Reale (Długa e Długi Targ).',
      'Capitale mondiale dell’artigianato artistico dell’ambra baltica.',
      'Memoria vivida del XX secolo tra Westerplatte, Museo della Seconda Guerra Mondiale e Cantieri Navali.'
    ],
    recommendedDuration: '2,5–3 giorni (3–4 con Sopot, Gdynia e Malbork)',
    zones: [
      {
        id: 'gdn-principale',
        title: 'Città Principale (Główne Miasto), Conventi Gotici e Motława',
        subtitle: 'La Via Reale anseatica, i conventi francescani e domenicani e gli attracchi sul fiume',
        description:
          'Dalla Porta d’Oro alla Porta Verde lungo Ulica Długa e Długi Targ, fino alla Gru portuale sulla Motława, alla Basilica di Santa Maria, ai Domenicani di San Nicola e all’ex convento dei Francescani alla Santissima Trinità.',
        placeIds: [
          'gdn-dlugi-targ',
          'gdn-zuraw',
          'gdn-santa-maria',
          'gdn-chiesa-san-nicola-domenicani',
          'gdn-chiesa-ss-trinita-francescani',
        ]
      },
      {
        id: 'gdn-cantieri',
        title: 'Città Vecchia, Cantieri Navali e Memoria del Novecento',
        subtitle: 'Da Santa Brigida e Westerplatte alle gru storiche di Solidarność',
        description:
          'La Basilica di Santa Brigida con l’Altare d’Ambra, il Monumento ai Caduti del Cantiere 1970, l’edificio del Centro Europeo Solidarność e la penisola di Westerplatte.',
        placeIds: ['gdn-santa-brigida', 'gdn-solidarnosc', 'gdn-westerplatte']
      },
      {
        id: 'gdn-oliwa',
        title: 'Oliwa',
        subtitle: 'L’antico complesso abbaziale cistercense a nord del centro',
        description:
          'Quartiere alberato noto per la Cattedrale con il grande organo rococò e il Parco di Oliwa.',
        placeIds: ['gdn-oliwa']
      }
    ],
    nearbyIds: ['sopot-gdynia', 'malbork', 'leba-slowinski']
  },
  {
    id: 'malbork',
    nameIt: 'Malbork',
    namePl: 'Malbork',
    voivodeshipId: 'pomerania',
    lat: 54.0359,
    lon: 19.0266,
    imageKey: 'malbork-castle',
    imageCaption: 'Il Castello dell’Ordine Teutonico di Malbork riflesso nelle acque del fiume Nogat.',
    overview:
      'Sede dal 1309 al 1457 del Gran Maestro dell’Ordine Teutonico, Malbork custodisce il più vasto castello in mattoni mai costruito dall’uomo, capolavoro dell’architettura gotica difensiva baltica e sito UNESCO.',
    geography: 'Sulla riva destra del fiume Nogat (ramo orientale del delta della Vistola), circa 55 km a sud-est di Danzica.',
    historyIntro: [
      'Iniziato attorno al 1274 come fortezza conventuale dell’Ordine dei Cavalieri Teutonici ("Marienburg"), fu ampliato nel Trecento in tre cinte concentriche (Castello Alto, Castello Medio e Castello Basso) quando divenne capitale dello Stato monastico teutonico.',
      'Nel 1457 passò al Re di Polonia diventando una delle principali residenze regie fino alle spartizioni. Gravemente danneggiato nel 1945, è stato oggetto di un lungo restauro scientifico.'
    ],
    distinctiveTraits: [
      'Superficie complessiva di circa 21 ettari di cinte, torri e palazzi in mattoni rossi.',
      'Grande Refettorio estivo con straordinaria volta stellata a nervature su un’unica colonna centrale.'
    ],
    recommendedDuration: 'Mezza giornata – 1 giornata',
    zones: [
      {
        id: 'mal-castello',
        title: 'Complesso del Castello Teutonico',
        description: 'Il Castello Alto, il Palazzo del Gran Maestro e il Castello Medio.',
        placeIds: ['malbork-castello']
      }
    ],
    nearbyIds: ['danzica', 'frombork', 'torun']
  },
  {
    id: 'sopot-gdynia',
    nameIt: 'Sopot e Gdynia',
    namePl: 'Sopot / Gdynia',
    voivodeshipId: 'pomerania',
    lat: 54.4416,
    lon: 18.5601,
    overview:
      'Le altre due anime della Tripla Città sul Golfo di Danzica: Sopot con il suo lungo molo in legno e l’architettura termale liberty, e Gdynia nata dal nulla negli anni Venti come manifesto del modernismo polacco tra le due guerre.',
    geography: 'Lungo la costa occidentale del Golfo di Danzica tra Danzica e la Penisola di Hel.',
    historyIntro: [
      'Sopot si sviluppò nell’Ottocento come elegante stazione balneare termale; Gdynia fu costruita tra il 1922 e il 1939 per dotare la rinata Seconda Repubblica Polacca di un porto marittimo sovrano sul Baltico.'
    ],
    distinctiveTraits: [
      'Il molo di Sopot (511,5 m; dato sul primato europeo da verificare).',
      'Il centro bianco razionalista di Gdynia con il Museo dell’Emigrazione e la nave museo Dar Pomorza.'
    ],
    recommendedDuration: '1 giornata',
    zones: [
      {
        id: 'sop-costa',
        title: 'Litorale della Tripla Città',
        description: 'Molo e passeggiate di Sopot, falesia di Orłowo e porto modernista di Gdynia.',
        placeIds: ['sopot-molo-gdynia']
      }
    ],
    nearbyIds: ['danzica', 'leba-slowinski', 'malbork']
  },
  {
    id: 'leba-slowinski',
    nameIt: 'Łeba e Parco di Słowiński',
    namePl: 'Łeba / Słowiński Park Narodowy',
    voivodeshipId: 'pomerania',
    lat: 54.7609,
    lon: 17.5553,
    overview:
      'Uno degli ecosistemi costieri più straordinari d’Europa: un deserto di alte dune di sabbia bianca sospinte dal vento tra il Mar Baltico e i grandi laghi costieri di Łebsko e Gardno.',
    geography: 'Sulla costa baltica centrale tra Ustka e Łeba, circa 110 km a nord-ovest di Danzica.',
    historyIntro: [
      'Le dune mobili si formarono negli ultimi millenni per l’azione costante dei venti occidentali e delle correnti marine che accumularono cordoni sabbiosi isolando antiche baie trasformate in laghi salmastri. Il parco nazionale è tutelato come Riserva della Biosfera UNESCO dal 1977.'
    ],
    distinctiveTraits: [
      'Duna Łącka, alta fino a 30–40 metri, che avanza di alcuni metri l’anno ricoprendo le foreste di pini costieri.',
      'Museo dell’abitato rurale degli antichi Słowińcy a Kluki.'
    ],
    recommendedDuration: '1–2 giorni',
    zones: [
      {
        id: 'leb-dune',
        title: 'Dune mobili e Laghi Costieri',
        description: 'Settore orientale accessibile da Rąbka presso Łeba e settore etnografico di Kluki.',
        placeIds: ['slowinski-parco']
      }
    ],
    nearbyIds: ['sopot-gdynia', 'danzica', 'kolobrzeg']
  },

  // ============================================================================
  // GRANDE POLONIA & CUIAVIA-POMERANIA
  // ============================================================================
  {
    id: 'poznan',
    nameIt: 'Poznań',
    namePl: 'Poznań',
    voivodeshipId: 'grande-polonia',
    lat: 52.4064,
    lon: 16.9252,
    isMajorHub: true,
    overview:
      'Metropoli storica sulle rive della Warta e culla del cristianesimo e della monarchia polacca, celebra con fierezza la sua vocazione commerciale, il municipio rinascimentale con i celebri capretti meccanici e il quartiere della Cattedrale su Ostrów Tumski.',
    geography: 'Nella pianura della Grande Polonia lungo il fiume Warta, a metà strada tra Varsavia e Berlino.',
    historyIntro: [
      'Insieme a Gniezno fu il centro di potere dei primi principi Piast nel X secolo: qui nel 968 fu fondato il primo vescovado missionario della Polonia sull’isola fortificata di Ostrów Tumski.',
      'Nel 1253 ottenne il diritto cittadino sulla riva sinistra della Warta, sviluppandosi come uno dei più ricchi crocevia fieristici tra Germania e Lituania; nel XVI secolo conobbe un’età d’oro rinascimentale guidata dall’architetto italiano Giovanni Battista di Quadro, autore dell’attuale loggiato del Municipio sullo Stary Rynek.',
      'Annessa alla Prussia nel 1793, visse una lunga stagione di trasformazione ottocentesca culminata nella costruzione del Castello Imperiale e dei grandi viali, prima dell’insurrezione della Grande Polonia del 1918–1919 e della fioritura fieristica della Seconda Repubblica.'
    ],
    distinctiveTraits: [
      'Stary Rynek con le colorate case dei pescivendoli, il Municipio rinascimentale e i celebri capretti meccanici di mezzogiorno.',
      'Ostrów Tumski con la Cattedrale dove riposano i primi sovrani Mieszko I e Boleslao il Coraggioso.',
      'Santuari barocchi e gotici monumentali tra la Fara Poznańska, la Chiesa dei Francescani e il Castello Reale ricostruito.'
    ],
    recommendedDuration: '2–3 giorni',
    zones: [
      {
        id: 'poz-ostrow',
        title: 'Ostrów Tumski (Isola della Cattedrale)',
        description: 'Sito millenario delle origini dello Stato polacco sul braccio della Warta con il centro Brama Poznania.',
        placeIds: ['poznan-ostrow-tumski']
      },
      {
        id: 'poz-rynek',
        title: 'Città Vecchia, Fara, Francescani e Collina di Przemysł',
        description: 'Lo Stary Rynek con il Municipio di Giovanni Battista di Quadro, la Parrocchiale barocca (Fara), la Chiesa dei Francescani Conventuali e il Castello Reale.',
        placeIds: [
          'poznan-stary-rynek',
          'poznan-fara',
          'poznan-chiesa-francescani',
          'poznan-castello-reale-przemysl',
        ]
      }
    ],
    nearbyIds: ['gniezno', 'biskupin', 'torun', 'breslavia']
  },
  {
    id: 'gniezno',
    nameIt: 'Gniezno',
    namePl: 'Gniezno',
    voivodeshipId: 'grande-polonia',
    lat: 52.5349,
    lon: 17.5826,
    overview:
      'Prima capitale storica dei sovrani polacchi e sede arcivescovile primaziale dal Congresso di Gniezno dell’anno 1000, custode delle straordinarie Porte bronzee romaniche dedicate a Sant’Adalberto.',
    geography: 'Nell’altopiano lacustre della Grande Polonia, 50 km a est di Poznań.',
    historyIntro: [
      'Secondo la tradizione e le ricerche archeologiche, attorno alla collina di Lech sorse tra IX e X secolo la principale roccaforte fortificata dei Polani. Nell’anno 1000 l’imperatore Ottone III vi si recò in pellegrinaggio sulla tomba di Sant’Adalberto.'
    ],
    distinctiveTraits: [
      'Porte di Gniezno del XII secolo in bronzo fuso con 18 formelle narrative.',
      'Luogo delle prime cinque incoronazioni dei re di Polonia.'
    ],
    recommendedDuration: 'Mezza giornata – 1 giornata',
    zones: [
      {
        id: 'gni-collina',
        title: 'Collina di Lech e Cattedrale Primaziale',
        description: 'Cattedrale gotica con le reliquie di Sant’Adalberto e Museo Arcidiocesano.',
        placeIds: ['gniezno-cattedrale']
      }
    ],
    nearbyIds: ['poznan', 'biskupin', 'torun']
  },
  {
    id: 'torun',
    nameIt: 'Toruń',
    namePl: 'Toruń',
    voivodeshipId: 'cuiavia-pomerania',
    lat: 53.0138,
    lon: 18.5984,
    isMajorHub: true,
    overview:
      'Tra le pochissime grandi città polacche uscite pressoché intatte dalla Seconda guerra mondiale, Toruń custodisce un insieme gotico in mattoni rossi straordinariamente autentico affacciato sulla Vistola, iscritto nel Patrimonio UNESCO e legato al nome di Niccolò Copernico.',
    geography: 'Sulla riva destra della Vistola alla confluenza con la Drwęca, nella Cuiavia-Pomerania.',
    historyIntro: [
      'Fondata dai Cavalieri Teutonici nel 1233 lungo il guado strategico della Vistola, Toruń divenne presto uno dei porti più prosperi della Lega Anseatica. Qui nacque nel 1473 Niccolò Copernico, figlio di un mercante di Cracovia stabilitosi in città.',
      'Nel 1454 la borghesia cittadina insorse contro l’Ordine Teutonico aprendo le porte alla Corona polacca e distruggendo il castello dell’Ordine; sotto i re polacchi visse una stagione di tolleranza religiosa tra cattolici, luterani e fratelli boemi, testimoniata dalle vicissitudini della chiesa francescana della Vergine Maria.',
      'Risparmiata dai bombardamenti della Seconda guerra mondiale, conserva pressoché intatto il dualismo medievale fra Città Vecchia mercantile e Città Nuova artigianale.'
    ],
    distinctiveTraits: [
      'Gotico baltico autentico (Municipio Vecchio, Cattedrale dei Santi Giovanni, Chiesa ex francescana della Vergine Maria, porte fluviali e Torre Pendente).',
      'Tradizione secolare del pan di zenzero speziato (Toruńskie pierniki) e grande vita universitaria.'
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'tor-medievale',
        title: 'Complesso Medievale UNESCO, Chiese Gotiche e Casa di Copernico',
        description: 'La Città Vecchia mercantile, il Municipio con torre panoramica, la monumentale Chiesa della Beata Vergine Maria dei Francescani e i bastioni sulla Vistola.',
        placeIds: ['torun-citta-medievale', 'torun-chiesa-vergine-maria-francescani', 'torun-ratusz-museo']
      }
    ],
    nearbyIds: ['bydgoszcz', 'biskupin', 'gniezno', 'malbork']
  },
  {
    id: 'bydgoszcz',
    nameIt: 'Bydgoszcz',
    namePl: 'Bydgoszcz',
    voivodeshipId: 'cuiavia-pomerania',
    lat: 53.1235,
    lon: 18.0084,
    isMajorHub: true,
    overview:
      'Città d’acqua e di architettura ottocentesca tra il fiume Brda e il Canale di Bydgoszcz, caratterizzata dagli antichi granai a graticcio, dall’Isola dei Mulini e dall’originale Museo del Sapone.',
    geography: 'Sull’asse fluviale Brda-Vistola-Noteć, circa 45 km a nord-ovest di Toruń.',
    historyIntro: [
      'Ottenuto lo statuto regio nel 1346 da Casimiro il Grande per presidiare la frontiera con lo Stato Teutonico, Bydgoszcz crebbe come snodo fluviale per il commercio del grano e del sale lungo la Brda verso Danzica.',
      'Dopo la costruzione del Canale di Bydgoszcz nel 1773–1774 che collegò i bacini della Vistola e dell’Oder, l’intera città conobbe nell’Ottocento una straordinaria fioritura industriale e urbanistica in stile Liberty, oggi valorizzata lungo l’Isola dei Mulini e i boulevard sull’acqua.'
    ],
    distinctiveTraits: [
      'Isola dei Mulini (Wyspa Młyńska) nel cuore cittadino e scultura sospesa "Attraversando il fiume".',
      'Quartiere musicale e architettonico della Filarmonica di Pomerania ed Exploseum.'
    ],
    recommendedDuration: '1–1,5 giorni',
    zones: [
      {
        id: 'byd-isola',
        title: 'Isola dei Mulini e Granai sul Brda',
        description: 'Il distretto fluviale restaurato con il lungofiume, la Cattedrale e i musei regionali.',
        placeIds: ['bydgoszcz-isola-mulini']
      }
    ],
    nearbyIds: ['torun', 'biskupin', 'poznan']
  },
  {
    id: 'biskupin',
    nameIt: 'Biskupin',
    namePl: 'Biskupin',
    voivodeshipId: 'cuiavia-pomerania',
    lat: 52.7897,
    lon: 17.7450,
    overview:
      'Il più celebre sito archeologico dell’Europa centrale: una riserva su penisola lacustre dove sono state scavate e ricostruite in scala reale le abitazioni lignee fortificate di un villaggio dell’età del ferro (VIII secolo a.C.).',
    geography: 'Nella regione storica di Pałuki sulle rive del lago Biskupińskie, a sud-ovest di Bydgoszcz.',
    historyIntro: [
      'Scoperto casualmente nel 1933 da un maestro di scuola quando il livello del lago si abbassò, l’abitato della cultura lusaziana si è conservato grazie al terreno torboso privo di ossigeno che impedì la decomposizione dei tronchi di quercia e pino.'
    ],
    distinctiveTraits: [
      'Ricostruzione fedele di palizzate, torri d’ingresso e lunghe case a schiera su strade in legno.',
      'Trenino a scartamento ridotto di Żnin lungo il percorso storico di Pałuki.'
    ],
    recommendedDuration: 'Mezza giornata',
    zones: [
      {
        id: 'bis-riserva',
        title: 'Riserva Archeologica sul Lago',
        description: 'L’insediamento protostorico ricostruito e i padiglioni didattici sull’età della pietra e del ferro.',
        placeIds: ['biskupin-riserva']
      }
    ],
    nearbyIds: ['gniezno', 'bydgoszcz', 'torun']
  },

  // ============================================================================
  // VARMIA-MASURIA & PODLACHIA
  // ============================================================================
  {
    id: 'olsztyn',
    nameIt: 'Olsztyn',
    namePl: 'Olsztyn',
    voivodeshipId: 'varmia-masuria',
    lat: 53.7784,
    lon: 20.4801,
    isMajorHub: true,
    overview:
      'Capoluogo della Varmia-Masuria circondato da undici laghi urbani e foreste, dominato dal trecentesco Castello del Capitolo di Varmia dove Niccolò Copernico visse come amministratore e difensore della fortezza.',
    geography: 'Nella Varmia storica lungo il fiume Łyna, immersa tra boschi e laghi glaciali.',
    historyIntro: [
      'Fondata nel 1353 dal Capitolo della Cattedrale di Varmia (parte autonoma della Prussia Reale polacca dal 1466), Olsztyn fu amministrata tra il 1516 e il 1521 da Niccolò Copernico, che nel 1521 organizzò con successo la difesa della città contro i Cavalieri Teutonici.',
      'Collegata alla rete ferroviaria prussiana nel 1872 e divenuta sede della regione dopo il 1945, combina il tessuto gotico compatto della Città Vecchia con spiagge lacustri attrezzate e grandi boschi urbani.'
    ],
    distinctiveTraits: [
      'Tavola astronomica murale originale disegnata da Copernico nel chiostro del castello.',
      'Centro storico raccolto con l’Alta Porta (Wysoka Brama), Cattedrale di San Giacomo e undici laghi balneabili.'
    ],
    recommendedDuration: '1–1,5 giorni',
    zones: [
      {
        id: 'ols-castello',
        title: 'Castello del Capitolo, Città Vecchia e Lago Ukiel',
        description: 'Il castello gotico sul fiume Łyna, le memorie copernicane e le passeggiate lacustri.',
        placeIds: ['olsztyn-castello']
      }
    ],
    nearbyIds: ['masuria-laghi', 'frombork', 'malbork']
  },
  {
    id: 'masuria-laghi',
    nameIt: 'Grandi Laghi della Masuria (Mikołajki e Giżycko)',
    namePl: 'Wielkie Jeziora Mazurskie',
    voivodeshipId: 'varmia-masuria',
    lat: 53.8016,
    lon: 21.5718,
    overview:
      'Cuore del sistema lacustre più esteso della Polonia, collegato da canali navigabili e punteggiato da porticcioli velici, riserve di cigni e testimonianze storiche nei boschi della Masuria orientale.',
    geography: 'Tra i bacini dei laghi Mamry, Niegocin e Śniardwy nella Masuria centro-orientale.',
    historyIntro: [
      'I laghi glaciali della Masuria furono collegati nell’Ottocento tramite canali progettati per il trasporto del legname e poi divenuti una delle maggiori vie d’acqua da diporto d’Europa. Nei boschi presso Kętrzyn sorgono anche le rovine della "Tana del Lupo" (Wilczy Szaniec).'
    ],
    distinctiveTraits: [
      'Circuito navigabile di oltre 100 km tra foreste e isole disabitate.',
      'Riserva naturale del Lago Łuknajno e santuario barocco di Święta Lipka nelle vicinanze.'
    ],
    recommendedDuration: '2–4 giorni',
    zones: [
      {
        id: 'mas-laghi',
        title: 'Circuito di Śniardwy, Niegocin e Wilczy Szaniec',
        description: 'I grandi laghi navigabili, la riserva ornitologica di Łuknajno e i siti storici della foresta di Gierłoż.',
        placeIds: ['masuria-grandi-laghi']
      }
    ],
    nearbyIds: ['olsztyn', 'bialystok', 'biebrza']
  },
  {
    id: 'frombork',
    nameIt: 'Frombork',
    namePl: 'Frombork',
    voivodeshipId: 'varmia-masuria',
    lat: 54.3578,
    lon: 19.6833,
    overview:
      'Piccola cittadina affacciata sulla Laguna della Vistola, celebre per l’imponente Collina della Cattedrale fortificata dove Niccolò Copernico trascorse gli ultimi trent’anni di vita e scrisse il "De revolutionibus orbium coelestium".',
    geography: 'Sulla riva della Laguna della Vistola, nell’estremo nord-ovest della Varmia.',
    historyIntro: [
      'Sede del Capitolo cattedrale di Varmia dal XIII secolo, Frombork permise a Copernico di svolgere le osservazioni astronomiche dalla propria torre canonica fino alla morte nel 1543.'
    ],
    distinctiveTraits: [
      'Complesso fortificato unitario con Cattedrale gotica, Palazzo Vescovile e Torre di Copernico.',
      'Tomba e ricostruzione forense del volto di Niccolò Copernico nella cattedrale.'
    ],
    recommendedDuration: 'Mezza giornata',
    zones: [
      {
        id: 'fro-collina',
        title: 'Collina della Cattedrale',
        description: 'Cattedrale dell’Assunta, Museo di Copernico e planetario.',
        placeIds: ['frombork-cattedrale']
      }
    ],
    nearbyIds: ['malbork', 'olsztyn', 'danzica']
  },
  {
    id: 'bialystok',
    nameIt: 'Białystok',
    namePl: 'Białystok',
    voivodeshipId: 'podlachia',
    lat: 53.1325,
    lon: 23.1688,
    isMajorHub: true,
    overview:
      'Capoluogo della Podlachia, città di tradizioni multiconfessionali nota per il fastoso Palazzo barocco dei Branicki e per aver dato i natali a Ludwik Zamenhof, creatore dell’Esperanto.',
    geography: 'Lungo il fiume Biała nella Podlachia centrale, a ridosso della Foresta di Knyszyn.',
    historyIntro: [
      'Sviluppata nel XVIII secolo dall’etmano Jan Klemens Branicki come raffinata residenza barocca ("Versailles della Podlachia"), Białystok divenne nell’Ottocento un grande polo tessile dell’Impero russo noto come "Manchester del Nord".',
      'Prima del 1939 oltre metà della popolazione era ebraica e la convivenza fra polacchi, ebrei, bielorussi e tatari ispirò qui il giovane Ludwik Zamenhof alla creazione della lingua internazionale Esperanto nel 1887.'
    ],
    distinctiveTraits: [
      'Palazzo Branicki con giardini all’italiana e alla francese perfettamente restaurati.',
      'Base strategica per raggiungere Białowieża, Tykocin, Supraśl e le paludi della Biebrza.'
    ],
    recommendedDuration: '1–1,5 giorni',
    zones: [
      {
        id: 'bia-branicki',
        title: 'Complesso Branicki e Centro',
        description: 'Il palazzo settecentesco, i giardini e l’itinerario della memoria di Zamenhof.',
        placeIds: ['bialystok-palazzo-branicki']
      }
    ],
    nearbyIds: ['tykocin', 'bialowieza', 'biebrza']
  },
  {
    id: 'bialowieza',
    nameIt: 'Foresta di Białowieża',
    namePl: 'Puszcza Białowieska',
    voivodeshipId: 'podlachia',
    lat: 52.7011,
    lon: 23.8515,
    overview:
      'L’ultimo grande lembo di foresta vergine planiziale temperata d’Europa, patrimonio naturale UNESCO condiviso tra Polonia e Bielorussia e santuario del bisonte europeo (żubr) salvato dall’estinzione negli anni Venti.',
    geography: 'Al confine orientale polacco-bielorusso, circa 90 km a sud-est di Białystok.',
    historyIntro: [
      'Protetta fin dal XV secolo come riserva di caccia esclusiva dei re di Polonia e poi degli zar russi, la foresta ha preservato su una porzione centrale dinamiche ecologiche inalterate da millenni. Nel 1929 vi iniziò la reintroduzione in natura del bisonte europeo partendo da pochi esemplari sopravvissuti negli zoo.'
    ],
    distinctiveTraits: [
      'Zona di protezione integrale (Rezerwat Ścisły) visitabile esclusivamente con guida autorizzata.',
      'Querce, tigli e frassini secolari accanto a legno morto brulicante di biodiversità.'
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'blw-parco',
        title: 'Parco Nazionale di Białowieża e Riserva dei Bisonti',
        description: 'Il Parco del Palazzo, il percorso della Riserva Integrale e la Riserva Dimostrativa dei Bisonti.',
        placeIds: ['bialowieza-foresta']
      }
    ],
    nearbyIds: ['bialystok', 'biebrza', 'tykocin']
  },
  {
    id: 'biebrza',
    nameIt: 'Parco Nazionale della Biebrza',
    namePl: 'Biebrzański Park Narodowy',
    voivodeshipId: 'podlachia',
    lat: 53.4750,
    lon: 22.6330,
    overview:
      'Il più esteso parco nazionale della Polonia: 59.000 ettari di torbiere, canneti e prati alluvionali lungo il fiume Biebrza, celebre in tutta Europa per le migrazioni ornitologiche primaverili, le alci e i bastioni ottocenteschi di Osowiec.',
    geography: 'Nella conca del fiume Biebrza a nord-ovest di Białystok.',
    historyIntro: [
      'La valle della Biebrza non fu mai bonificata su larga scala, conservando uno dei maggiori complessi di torbiere basse dell’Europa centrale, dominato strategicamente dall’imponente fortezza ottocentesca di Osowiec.'
    ],
    distinctiveTraits: [
      'Oltre 270 specie di uccelli censite tra cui il pagliarolo (Acrocephalus paludicola) e la gru.',
      'La maggiore popolazione polacca di alce europea.'
    ],
    recommendedDuration: '1–2 giorni',
    zones: [
      {
        id: 'bie-valle',
        title: 'Bacino della Biebrza e Passerelle di Osowiec',
        description: 'Torri d’osservazione, passerelle in legno tra le torbiere e Strada degli Zar (Carska Droga).',
        placeIds: ['biebrza-parco']
      }
    ],
    nearbyIds: ['tykocin', 'bialystok', 'masuria-laghi']
  },
  {
    id: 'tykocin',
    nameIt: 'Tykocin',
    namePl: 'Tykocin',
    voivodeshipId: 'podlachia',
    lat: 53.2044,
    lon: 22.7717,
    overview:
      'Uno dei borghi più intatti della Polonia nord-orientale sul fiume Narew, preziosa testimonianza dell’antico shtetl polacco con la monumentale Grande Sinagoga del 1642, la piazza barocca e il castello regio.',
    geography: 'Lungo il corso del fiume Narew, 30 km a ovest di Białystok.',
    historyIntro: [
      'Città regia sotto Sigismondo II Augusto, che vi custodì parte del tesoro e della biblioteca, Tykocin ospitò dal XVI secolo una delle comunità ebraiche più autorevoli della Confederazione polacco-lituana, tragicamente annientata nell’agosto 1941.'
    ],
    distinctiveTraits: [
      'Grande Sinagoga seicentesca perfettamente restaurata con bima e iscrizioni ebraico-aramaiche originali.',
      'Cicogne bianche nel vicino "Villaggio europeo della cicogna" di Pentowo.'
    ],
    recommendedDuration: 'Mezza giornata',
    zones: [
      {
        id: 'tyk-shtetl',
        title: 'Centro Storico e Quartiere Kaczorowo',
        description: 'La Grande Sinagoga, le case in legno e la piazza barocca della Santissima Trinità.',
        placeIds: ['tykocin-sinagoga']
      }
    ],
    nearbyIds: ['bialystok', 'biebrza', 'varsavia']
  },

  // ============================================================================
  // LUBLINO, PRECARPAZIA, SLESIA, SANTACROCE
  // ============================================================================
  {
    id: 'lublino',
    nameIt: 'Lublino',
    namePl: 'Lublin',
    voivodeshipId: 'lublino',
    lat: 51.2465,
    lon: 22.5684,
    isMajorHub: true,
    overview:
      'Capitale culturale della Polonia orientale, città universitaria dove nel 1569 fu siglata l’Unione polacco-lituana, celebre per il centro storico intatto e per gli straordinari affreschi bizantino-ruteni della Cappella della Santissima Trinità nel Castello.',
    geography: 'Sull’altopiano omonimo solcato dal fiume Bystrzyca, 170 km a sud-est di Varsavia.',
    historyIntro: [
      'Sorta lungo la rotta tra Cracovia e la Lituania, Lublino visse la propria età d’oro nei secoli XV–XVII quando il re Casimiro III e poi Ladislao Jagellone ne fecero una tappa regia e vi fu siglata nel 1569 la celebre Unione di Lublino che diede vita alla Confederazione polacco-lituana.',
      'Sede del Tribunale della Corona e di antichi conventi mendicanti — tra cui la monumentale Basilica dei Domenicani con la reliquia della Santa Croce e il santuario dei Bernardini — ospitò fino al 1942 anche la celebre Yeshiva dei Saggi di Lublino. Oggi è una vivace città universitaria e crocevia culturale verso l’Ucraina e il Roztocze.'
    ],
    distinctiveTraits: [
      'Unione unica tra gotico polacco e ciclo completo di affreschi ortodossi del 1418 nella Cappella del Castello.',
      'Stare Miasto autentico risparmiato dalle ricostruzioni forzate del dopoguerra, affiancato dalla Basilica dei Domenicani e dal santuario bernardino lungo Krakowskie Przedmieście.'
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'lub-centro',
        title: 'Castello Reale, Città Vecchia e Conventi Mendicanti',
        description: 'La Cappella della Santissima Trinità, la Porta di Cracovia, la Basilica dei Domenicani, la chiesa bernardina di San Paolo e il Rynek rinascimentale.',
        placeIds: [
          'lublino-castello-trinita',
          'lublino-basilica-domenicani',
          'lublino-chiesa-bernardini',
        ]
      },
      {
        id: 'lub-majdanek',
        title: 'Majdanek',
        description: 'L’ex campo di concentramento e sterminio alla periferia sud-orientale.',
        placeIds: ['lublino-majdanek']
      }
    ],
    nearbyIds: ['kazimierz-dolny', 'zamosc', 'sandomierz']
  },
  {
    id: 'zamosc',
    nameIt: 'Zamość',
    namePl: 'Zamość',
    voivodeshipId: 'lublino',
    lat: 50.7172,
    lon: 23.2519,
    overview:
      'Capolavoro assoluto dell’urbanistica rinascimentale nell’Europa centrale (Patrimonio UNESCO): una "città ideale" progettata nel 1580 dall’architetto padovano Bernardo Morando per il grande cancelliere Jan Zamoyski.',
    geography: 'Nella pianura del Roztocze settentrionale, 90 km a sud-est di Lublino.',
    historyIntro: [
      'Concepita ex novo come fortezza mercantile e sede accademica sulla rotta verso il Mar Nero, Zamość fuse la trattatistica urbana italiana (schema antropomorfo con testa-palazzo, piazza-cuore e bastioni pentagonali) con le tradizioni armene, ebraiche, greche e polacche dei suoi mercanti.'
    ],
    distinctiveTraits: [
      'Piazza del Mercato Grande (Rynek Wielki) quadrata di 100x100 metri con portici e scala monumentale del Municipio.',
      'Case armene dai ricchissimi rilievi policromi in stucco e la maestosa Chiesa barocca dell’Annunciazione dei Francescani.'
    ],
    recommendedDuration: '1 giornata',
    zones: [
      {
        id: 'zam-citta',
        title: 'Città Ideale Rinascimentale UNESCO',
        description: 'Rynek Wielki, Cattedrale, Chiesa dei Francescani, Sinagoga rinascimentale e bastioni della fortezza.',
        placeIds: ['zamosc-citta-ideale', 'zamosc-chiesa-francescani']
      }
    ],
    nearbyIds: ['lublino', 'rzeszow', 'lancut']
  },
  {
    id: 'kazimierz-dolny',
    nameIt: 'Kazimierz Dolny',
    namePl: 'Kazimierz Dolny',
    voivodeshipId: 'lublino',
    lat: 51.3183,
    lon: 21.9553,
    overview:
      'Pittoresca cittadina rinascimentale sulla Vistola amata da pittori e scrittori, famosa per i granai fluviali storici, gli attici decorati delle case Przybyła e gli spettacolari burroni di loess circondati da boschi.',
    geography: 'Sulla riva destra della Vistola nella gola del fiume presso Puławy, 50 km a ovest di Lublino.',
    historyIntro: [
      'Arricchitasi tra Cinquecento e Seicento come porto di stoccaggio e imbarco del grano verso Danzica, conserva granai rinascimentali e il carattere raccolto della colonia artistica fondata nel primo Novecento.'
    ],
    distinctiveTraits: [
      'Gole naturali di loess (Wąwóz Korzeniowy Dół) con radici d’albero esposte lungo pareti verticali.',
      'Vista dalla Collina delle Tre Croci sull’ansa della Vistola.'
    ],
    recommendedDuration: '1 giornata',
    zones: [
      {
        id: 'kaz-vistola',
        title: 'Rynek, Granai e Gole di Loess',
        description: 'Il centro rinascimentale sulla piazza del pozzo e i sentieri nei burroni.',
        placeIds: ['kazimierz-dolny-borgo']
      }
    ],
    nearbyIds: ['lublino', 'sandomierz', 'varsavia']
  },
  {
    id: 'rzeszow',
    nameIt: 'Rzeszów',
    namePl: 'Rzeszów',
    voivodeshipId: 'precarpazia',
    lat: 50.0412,
    lon: 21.9991,
    isMajorHub: true,
    overview:
      'Dinamico capoluogo della Precarpazia lungo il fiume Wisłok, noto per la rete di cantine mercantili sotterranee sotto il Rynek e punto di partenza ideale per Łańcut e i Carpazi.',
    geography: 'Nella depressione subcarpatica tra Sandomierz e Przemyśl.',
    historyIntro: [
      'Fondata nel 1354 da re Casimiro il Grande e sviluppata nel Seicento dai magnati Ligęza e Lubomirski, Rzeszów crebbe come cittadella fortificata e centro fieristico della Rutenia Rossa, dotata di cantine ipogee su più piani sotto il Rynek.',
      'Divenuta nel Novecento polo dell’industria aeronautica ("Valle dell’Aviazione") e sede universitaria moderna, conserva chiese conventuali dei Bernardini e Piaristi insieme al castello bastionatato.'
    ],
    distinctiveTraits: [
      'Percorso Turistico Sotterraneo sotto la Piazza del Mercato.',
      'Vicinanza immediata alle grandi residenze magnatizie e ai sentieri precarpatici.'
    ],
    recommendedDuration: '1 giorno',
    zones: [
      {
        id: 'rze-centro',
        title: 'Centro Storico e Sotterranei',
        description: 'Piazza del Mercato, cantine storiche e Castello dei Lubomirski.',
        placeIds: ['rzeszow-sotterranei']
      }
    ],
    nearbyIds: ['lancut', 'bieszczady-sanok', 'tarnow']
  },
  {
    id: 'lancut',
    nameIt: 'Łańcut',
    namePl: 'Łańcut',
    voivodeshipId: 'precarpazia',
    lat: 50.0686,
    lon: 22.2292,
    overview:
      'Sede di uno dei complessi palaziali aristocratici più fastosi e meglio conservati dell’intera Polonia, circondato da bastioni a stella e da un vasto parco all’inglese con serra di orchidee e scuderie storiche.',
    geography: '17 km a est di Rzeszów lungo la storica strada verso Przemyśl e Leopoli.',
    historyIntro: [
      'Eretto tra il 1629 e il 1641 per Stanisław Lubomirski come "palazzo in fortezza", fu trasformato nel tardo Settecento da Izabela Czartoryska Lubomirska in un tempio del neoclassicismo europeo e infine curato fino al 1944 dalla famiglia Potocki.'
    ],
    distinctiveTraits: [
      'Interni originali del XVIII-XIX secolo con Salone da Ballo, Sala Cinese e Teatro di Corte.',
      'Eccezionale Museo delle Carrozze nelle scuderie storiche.'
    ],
    recommendedDuration: 'Mezza giornata',
    zones: [
      {
        id: 'lan-castello',
        title: 'Castello dei Lubomirski e Potocki',
        description: 'Gli appartamenti principeschi, la serra e la rimessa delle carrozze.',
        placeIds: ['lancut-castello']
      }
    ],
    nearbyIds: ['rzeszow', 'zamosc', 'bieszczady-sanok']
  },
  {
    id: 'bieszczady-sanok',
    nameIt: 'Sanok e Monti Bieszczady',
    namePl: 'Sanok / Bieszczady',
    voivodeshipId: 'precarpazia',
    lat: 49.3575,
    lon: 22.4600,
    overview:
      'Estremo sud-est selvaggio e poetico della Polonia: dalla storica Sanok (con il più grande skansen d’architettura popolare e la collezione di Zdzisław Beksiński) fino alle creste erbose delle połoniny e alle chiese lignee dei Carpazi.',
    geography: 'Tra l’alta valle del fiume San e i crinali dei Carpazi Orientali al confine ucraino-slovacco.',
    historyIntro: [
      'Regione abitata storicamente da polacchi e montanari ruteni (Bojki e Łemki) fino al 1947, quando le deportazioni svuotarono decine di valli lasciando spazio al ritorno spontaneo della foresta e alla creazione nel 1973 del Parco Nazionale dei Bieszczady.'
    ],
    distinctiveTraits: [
      'Połonina Wetlińska e Połonina Caryńska: praterie sommitali panoramiche sopra la fascia delle faggete primarie (UNESCO).',
      'Chiese lignee orientali (Tserkvas UNESCO) a Smolnik e Turzańsk.'
    ],
    recommendedDuration: '2–4 giorni',
    zones: [
      {
        id: 'bie-parco',
        title: 'Parco Nazionale dei Bieszczady e Tserkvas',
        description: 'Le grandi creste escursionistiche, le faggete primarie e le chiese lignee dei Carpazi.',
        placeIds: ['bieszczady-parco', 'carpazi-tserkvas']
      }
    ],
    nearbyIds: ['rzeszow', 'lancut', 'tarnow']
  },
  {
    id: 'katowice',
    nameIt: 'Katowice',
    namePl: 'Katowice',
    voivodeshipId: 'slesia',
    lat: 50.2649,
    lon: 19.0238,
    isMajorHub: true,
    overview:
      'Capitale dell’Alta Slesia protagonista di una sorprendente rinascita culturale post-industriale: sopra i pozzi di un’antica miniera di carbone sorgono oggi l’avveniristico Museo della Slesia, la sala filarmonica NOSPR e il celebre complesso di Nikiszowiec.',
    geography: 'Al centro dell’altopiano dell’Alta Slesia, circa 75 km a nord-ovest di Cracovia.',
    historyIntro: [
      'Nata come modesto villaggio rurale slesiano e trasformatasi bruscamente nell’Ottocento per effetto delle miniere di carbone, della metallurgia e dell’arrivo della ferrovia, Katowice ottenne i diritti cittadini nel 1865.',
      'Dal 1922 al 1939 fu capitale del Voivodato autonomo della Slesia nella Seconda Repubblica Polacca, arricchendosi di un eccezionale distretto modernista tra i due conflitti; negli ultimi vent’anni ha riconvertito le grandi aree minerarie dismesse nella Zona della Cultura di fama europea.'
    ],
    distinctiveTraits: [
      'Zona della Cultura (Strefa Kultury) con il Museo della Slesia ipogeo e la sala concerti NOSPR accanto allo Spodek.',
      'Quartiere operaio in mattoni rossi di Nikiszowiec (1908–1918), gioiello urbanistico della Slesia.'
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'kat-cultura',
        title: 'Zona della Cultura e Nikiszowiec',
        description: 'Il Museo della Slesia nei sotterranei minerari, lo Spodek e l’insediamento storico operaio.',
        placeIds: ['katowice-strefa-kultury', 'katowice-nikiszowiec']
      }
    ],
    nearbyIds: ['pszczyna-tarnowskie', 'oswiecim', 'czestochowa', 'cracovia']
  },
  {
    id: 'czestochowa',
    nameIt: 'Częstochowa',
    namePl: 'Częstochowa',
    voivodeshipId: 'slesia',
    lat: 50.8118,
    lon: 19.1203,
    overview:
      'Principale meta di pellegrinaggio della Polonia cattolica: il monastero fortificato dei Padri Paolini su Jasna Góra custodisce la venerata icona della Madonna Nera, legata alla storia religiosa e civile del Paese dal XIV secolo.',
    geography: 'Sull’alto corso del fiume Warta lungo il margine nord-occidentale del Giura di Cracovia-Częstochowa.',
    historyIntro: [
      'Fondato nel 1382 dal duca Ladislao di Opole per i monaci paolini ungheresi, il santuario resistette nel 1655 all’assedio svedese diventando simbolo della riscossa nazionale.'
    ],
    distinctiveTraits: [
      'Icona della Madonna di Częstochowa con il celebre svelamento liturgico accompagnato dalle fanfare.',
      'Bastioni seicenteschi, tesoro storico ed ex voto conservati nella Sala dei Cavalieri.'
    ],
    recommendedDuration: 'Mezza giornata – 1 giornata',
    zones: [
      {
        id: 'cze-jasnagora',
        title: 'Collina di Jasna Góra',
        description: 'Basilica barocca, Cappella dell’Icona Miracolosa, chiostri e bastioni.',
        placeIds: ['czestochowa-jasna-gora']
      }
    ],
    nearbyIds: ['katowice', 'pszczyna-tarnowskie', 'lodz']
  },
  {
    id: 'pszczyna-tarnowskie',
    nameIt: 'Pszczyna e Tarnowskie Góry',
    namePl: 'Pszczyna / Tarnowskie Góry',
    voivodeshipId: 'slesia',
    lat: 50.4437,
    lon: 18.8617,
    overview:
      'Due volti complementari della Slesia storica: a sud l’aristocratico Castello di Pszczyna con arredi originali dell’Ottocento e parco dei bisonti; a nord le storiche miniere d’argento e piombo di Tarnowskie Góry riconosciute dall’UNESCO.',
    geography: 'Ai due margini dell’area metropolitana slesiana, rispettivamente a sud e a nord di Katowice.',
    historyIntro: [
      'Tarnowskie Góry sviluppò dal XVI al XIX secolo uno dei più avanzati sistemi sotterranei al mondo per il drenaggio delle acque nelle miniere di piombo, argento e zinco, riutilizzato per l’approvvigionamento idrico urbano.'
    ],
    distinctiveTraits: [
      'Navigazione in barca sottoterra nella Galleria della Trota Nera a Tarnowskie Góry (UNESCO).',
      'Interni autentici di epoca guglielmina conservati al Castello di Pszczyna.'
    ],
    recommendedDuration: '1 giornata per ciascuna località',
    zones: [
      {
        id: 'psz-tar',
        title: 'Miniere UNESCO e Residenze Slesiane',
        description: 'Il sito minerario ipogeo di Tarnowskie Góry e la residenza dei principi Hochberg a Pszczyna.',
        placeIds: ['tarnowskie-gory-miniere', 'pszczyna-castello']
      }
    ],
    nearbyIds: ['katowice', 'oswiecim', 'czestochowa', 'opole']
  },
  {
    id: 'kielce',
    nameIt: 'Kielce e Monti Świętokrzyskie',
    namePl: 'Kielce / Góry Świętokrzyskie',
    voivodeshipId: 'santacroce',
    lat: 50.8661,
    lon: 20.6286,
    isMajorHub: true,
    overview:
      'Capoluogo della regione di Santacroce incastonato in un’antica area geologica devoniana, con lo splendido Palazzo seicentesco dei Vescovi di Cracovia, riserve paleontologiche urbane e l’abbazia benedettina di Święty Krzyż.',
    geography: 'Nel cuore dei Monti Świętokrzyskie a metà strada tra Cracovia e Varsavia.',
    historyIntro: [
      'Proprietà dei vescovi di Cracovia per sette secoli dall’XI al XVIII secolo, Kielce ospita uno dei palazzi manieristi-barocchi meglio conservati dell’età degli Vasa e un centro raccolto sviluppato attorno al viale pedonale Sienkiewicza.',
      'Nell’Ottocento fu centro minerario ed educativo legato a Stanisław Staszic e tra il 1914 e gli anni della Seconda Repubblica accolse le Legioni di Piłsudski e il turismo geologico verso Kadzielnia e il Parco Nazionale di Santacroce.'
    ],
    distinctiveTraits: [
      'Quattro riserve geologiche direttamente all’interno del perimetro cittadino (Kadzielnia).',
      'Parco Nazionale di Santacroce con i caratteristici campi di pietra quarzitica (gołoborza).'
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'kie-citta',
        title: 'Palazzo dei Vescovi e Parco Nazionale di Santacroce',
        description: 'Il centro storico vescovile e la dorsale forestale fino a Łysa Góra e all’Abbazia della Santa Croce.',
        placeIds: ['kielce-palazzo-vescovi', 'swietokrzyski-parco']
      }
    ],
    nearbyIds: ['sandomierz', 'krzemionki', 'cracovia']
  },
  {
    id: 'sandomierz',
    nameIt: 'Sandomierz',
    namePl: 'Sandomierz',
    voivodeshipId: 'santacroce',
    lat: 50.6826,
    lon: 21.7490,
    overview:
      'Gioiello urbano arroccato su sette colli di loess sopra la Vistola, tra le più antiche e meglio conservate città regie della Polonia, nota per la Porta di Opatów, la chiesa romanica di San Giacomo e il percorso mercantile sotterraneo.',
    geography: 'Sulla riva sinistra della Vistola al confine tra Santacroce, Precarpazia e Lublino.',
    historyIntro: [
      'Sede ducale dei Piast nel XII secolo e fulcro del commercio fluviale del grano nel Cinquecento, conserva una struttura medievale intatta arricchita dal municipio rinascimentale.'
    ],
    distinctiveTraits: [
      'Chiesa domenicana in mattoni di San Giacomo del XIII secolo con portale romanico.',
      'Gola di loess della Regina Edvige (Wąwóz Królowej Jadwigi) a pochi minuti a piedi dal centro.'
    ],
    recommendedDuration: '1 giornata',
    zones: [
      {
        id: 'san-colli',
        title: 'Città Vecchia e Colli sulla Vistola',
        description: 'Rynek, Municipio, Porta di Opatów, Cattedrale e sotterranei.',
        placeIds: ['sandomierz-centro']
      }
    ],
    nearbyIds: ['krzemionki', 'kielce', 'kazimierz-dolny', 'tarnow']
  },
  {
    id: 'krzemionki',
    nameIt: 'Krzemionki',
    namePl: 'Krzemionki Opatowskie',
    voivodeshipId: 'santacroce',
    lat: 50.9714,
    lon: 21.5008,
    overview:
      'Straordinario complesso di miniere preistoriche di selce rigata del Neolitico ed Età del Bronzo (3900–1600 a.C.), riconosciuto Patrimonio Mondiale UNESCO per l’eccezionale stato di conservazione dei pozzi e delle gallerie sotterranee.',
    geography: 'Presso Ostrowiec Świętokrzyski nella valle del fiume Kamienna, 60 km a est di Kielce.',
    historyIntro: [
      'Scoperte dal geologo Jan Samsonowicz nel 1922, le oltre 4.000 buche estrattive formano un paesaggio archeologico unico su una fascia lunga 4,5 chilometri.'
    ],
    distinctiveTraits: [
      'Percorso sotterraneo lungo circa 500 metri direttamente dentro le cavità scavate nel calcare oltre cinquemila anni fa.',
      'Ricostruzione del villaggio neolitico in superficie.'
    ],
    recommendedDuration: 'Mezza giornata',
    zones: [
      {
        id: 'krz-miniere',
        title: 'Riserva Archeologica UNESCO',
        description: 'Gallerie sotterranee neolitiche e museo archeologico.',
        placeIds: ['krzemionki-miniere']
      }
    ],
    nearbyIds: ['sandomierz', 'kielce', 'kazimierz-dolny']
  },

  // ============================================================================
  // ŁÓDŹ, OPOLE, LUBUSZ, POMERANIA OCCIDENTALE
  // ============================================================================
  {
    id: 'lodz',
    nameIt: 'Łódź',
    namePl: 'Łódź',
    voivodeshipId: 'lodz',
    lat: 51.7592,
    lon: 19.4560,
    isMajorHub: true,
    overview:
      'Unica grande città polacca senza origini medievali significative, sorta nell’Ottocento come metropoli tessile multiculturale e oggi trasformata in un laboratorio di rigenerazione post-industriale, arti visive d’avanguardia e scuola cinematografica.',
    geography: 'Nell’altopiano centrale della Polonia, circa 130 km a sud-ovest di Varsavia.',
    historyIntro: [
      'Designata nel 1820 centro tessile del Regno del Congresso, Łódź passò da meno di mille abitanti a oltre mezzo milione nel 1914 grazie al capitale e al lavoro di polacchi, ebrei, tedeschi e russi ("la Terra Promessa" raccontata da Władysław Reymont).',
      'Le grandi famiglie industriali di Izrael Poznański e Karol Scheibler eressero interi quartieri-fabbrica autosufficienti in mattoni rossi a Manufaktura e Księży Młyn, affiancati dall’asse monumentale di Ulica Piotrkowska e dalla neogotica Arcicattedrale di San Stanislao Kostka.',
      'Dopo la crisi tessile degli anni Novanta, l’ex centrale elettrica EC1, le fabbriche storiche e la celebre Scuola di Cinema hanno trasformato Łódź in uno dei laboratori più originali di rigenerazione culturale e arte contemporanea dell’Europa centrale.'
    ],
    distinctiveTraits: [
      'Ulica Piotrkowska, lunga oltre 4 km, costeggiata da palazzi eclettici, cortili d’arte e l’Arcicattedrale neogotica.',
      'Grandi cittadelle post-industriali rigenerate (Manufaktura, Księży Młyn ed EC1 Città della Cultura) oltre al Museo d’Arte Moderna ms2.'
    ],
    recommendedDuration: '2 giorni',
    zones: [
      {
        id: 'lod-piotrkowska',
        title: 'Ulica Piotrkowska, Manufaktura ed EC1',
        description: 'L’asse ottocentesco liberty, l’Arcicattedrale di San Stanislao Kostka, l’ex fabbrica tessile di Poznański con il Museo ms2 e il polo scientifico-culturale EC1.',
        placeIds: [
          'lodz-manufaktura-piotrkowska',
          'lodz-ec1-scienza-cultura',
          'lodz-cattedrale-stanislao',
        ]
      }
    ],
    nearbyIds: ['lowicz-nieborow', 'varsavia', 'czestochowa']
  },
  {
    id: 'lowicz-nieborow',
    nameIt: 'Łowicz e Nieborów',
    namePl: 'Łowicz / Nieborów',
    voivodeshipId: 'lodz',
    lat: 52.0636,
    lon: 20.0715,
    overview:
      'Cuore del folclore polacco centrale e sede di una delle più raffinate residenze barocche del Paese progettate da Tylman van Gameren, affiancata dal giardino romantico di Arkadia.',
    geography: 'Nella pianura tra Łódź e Varsavia lungo il fiume Bzura.',
    historyIntro: [
      'Łowicz fu per secoli residenza degli arcivescovi di Gniezno e primati di Polonia; il vicino palazzo di Nieborów appartenne dal 1774 alla potente famiglia Radziwiłł fino al 1945.'
    ],
    distinctiveTraits: [
      'Palazzo Radziwiłł di Nieborów con collezione di antichità, maioliche locali e biblioteca storica.',
      'Giardino paesaggistico settecentesco di Arkadia ideato da Helena Radziwiłłowa.'
    ],
    recommendedDuration: '1 giornata',
    zones: [
      {
        id: 'low-palazzo',
        title: 'Palazzo di Nieborów e Arkadia',
        description: 'Residenza barocca, manifattura ceramica e parco romantico.',
        placeIds: ['nieborow-palazzo']
      }
    ],
    nearbyIds: ['lodz', 'zelazowa-wola', 'varsavia']
  },
  {
    id: 'opole',
    nameIt: 'Opole',
    namePl: 'Opole',
    voivodeshipId: 'opole',
    lat: 50.6751,
    lon: 17.9213,
    isMajorHub: true,
    overview:
      'Capitale storica dell’Alta Slesia occidentale adagiata sulle rive dell’Oder e attraversata dal canale Młynówka ("Venezia di Opole"), celebre per la trecentesca Torre Piasta e per la tradizione musicale nazionale.',
    geography: 'Lungo il medio corso dell’Oder a metà strada tra Breslavia e Katowice.',
    historyIntro: [
      'Fondata nel X secolo sull’isola fluviale di Pasieka come gród dei Piast e capitale dell’antico Ducato di Opole fino al 1532, la città custodisce nella Cattedrale della Santa Croce e nella vicina chiesa francescana delle sepolture ducali tra le testimonianze medievali più antiche dell’Alta Slesia.',
      'Entrata nell’orbita prussiana nel 1742 e tornata polacca nel 1945, ha affiancato alla memoria ducale il ruolo di capitale della canzone polacca con il celebre Anfiteatro del Millennio sull’isola di Pasieka.'
    ],
    distinctiveTraits: [
      'Torre Piasta del 1300 circa, leggermente inclinata e simbolo della città, accanto alla Młynówka ("Venezia di Opole").',
      'Anfiteatro del Millennio e Museo della Canzone Polacca.'
    ],
    recommendedDuration: '1–1,5 giorni',
    zones: [
      {
        id: 'opo-pasieka',
        title: 'Isola di Pasieka e Centro Storico',
        description: 'Torre Piasta, Cattedrale della Santa Croce e lungofiume Młynówka.',
        placeIds: ['opole-torre-piasta']
      }
    ],
    nearbyIds: ['moszna-paczkow', 'breslavia', 'pszczyna-tarnowskie']
  },
  {
    id: 'moszna-paczkow',
    nameIt: 'Castello di Moszna e Paczków',
    namePl: 'Moszna / Paczków',
    voivodeshipId: 'opole',
    lat: 50.4408,
    lon: 17.7676,
    overview:
      'Itinerario tra l’eclettismo fiabesco del Castello di Moszna con le sue 99 torri e la cinta muraria medievale quasi intatta di Paczków alle pendici dei Monti Opawskie.',
    geography: 'Nella parte meridionale del Voivodato di Opole, circa 35–65 km a sud-ovest del capoluogo.',
    historyIntro: [
      'Moszna fu residenza della famiglia industriale Tiele-Winckler tra Ottocento e primo Novecento; Paczków sorse nel 1254 per volontà del vescovo di Breslavia come città fortificata di frontiera.'
    ],
    distinctiveTraits: [
      'Moszna combina un’ala centrale barocca, una neogotica e una neorinascimentale in un parco centenario di azalee e rododendri.',
      'Paczków conserva 1,2 km di mura trecentesche con torri d’avvistamento.'
    ],
    recommendedDuration: '1 giornata',
    zones: [
      {
        id: 'mos-castello',
        title: 'Residenza di Moszna e Mura di Paczków',
        description: 'Il castello eclettico con il parco botanico e la cittadina fortificata.',
        placeIds: ['moszna-castello']
      }
    ],
    nearbyIds: ['opole', 'swidnica', 'breslavia']
  },
  {
    id: 'zielona-gora',
    nameIt: 'Zielona Góra',
    namePl: 'Zielona Góra',
    voivodeshipId: 'lubusz',
    lat: 51.9356,
    lon: 15.5062,
    isMajorHub: true,
    overview:
      'Capitale della viticoltura polacca immersa nei boschi della regione di Lubusz, nota per la Casa delle Palme sulla collina dei vigneti e per le vie pedonali storiche risparmiate dai conflitti.',
    geography: 'Sui rilievi morenici tra il medio Oder e il fiume Bóbr.',
    historyIntro: [
      'Documentata per la produzione vinicola fin dal 1314 (una delle regioni viticole più settentrionali d’Europa), conobbe nell’Ottocento un’intensa stagione industriale tessile e di spumanti (Sekt) della casa Grempler.',
      'Uscita pressoché intatta dal 1945, ha rilanciato nel XXI secolo i vigneti attorno alla città e l’identità enoturistica culminante nel Winobranie di settembre.'
    ],
    distinctiveTraits: [
      'Collina delle Vigne (Wzgórze Winne) con terrazze vitate nel cuore urbano e Palmiarnia.',
      'Itinerario cittadino delle piccole statue di Bacchus (Bachusiki).'
    ],
    recommendedDuration: '1–1,5 giorni',
    zones: [
      {
        id: 'zie-vigne',
        title: 'Centro Storico e Collina delle Vigne',
        description: 'Piazza pedonale, Concattedrale e Palmiarnia tra i filari.',
        placeIds: ['zielona-gora-vigne']
      }
    ],
    nearbyIds: ['lagow-muzakow', 'gorzow-wielkopolski', 'poznan']
  },
  {
    id: 'gorzow-wielkopolski',
    nameIt: 'Gorzów Wielkopolski e Foce della Warta',
    namePl: 'Gorzów Wielkopolski / Ujście Warty',
    voivodeshipId: 'lubusz',
    lat: 52.7325,
    lon: 15.2369,
    overview:
      'Città sul fiume Warta affiancata dal Parco Nazionale di Ujście Warty, una delle aree umide ornitologiche più spettacolari d’Europa alla confluenza con l’Oder.',
    geography: 'Nel settore settentrionale del voivodato di Lubusz, lungo la valle inferiore della Warta.',
    historyIntro: [
      'Fondata nel 1257 come Landsberg an der Warthe, è oggi centro amministrativo del nord di Lubusz e punto d’accesso al grande parco naturale fluviale istituito nel 2001.'
    ],
    distinctiveTraits: [
      'Oltre 280 specie di uccelli acquatici e migratori nel bacino di Ujście Warty.',
      'Cattedrale gotica di Santa Maria a Gorzów e lungofiume sulla Warta.'
    ],
    recommendedDuration: '1 giornata',
    zones: [
      {
        id: 'gor-warta',
        title: 'Parco Nazionale di Ujście Warty',
        description: 'Torri di avvistamento e sentieri golenali nei pressi di Słońsk.',
        placeIds: ['ujscie-warty-parco']
      }
    ],
    nearbyIds: ['zielona-gora', 'stettino', 'poznan']
  },
  {
    id: 'lagow-muzakow',
    nameIt: 'Łęknica e Parco di Mużaków',
    namePl: 'Łęknica / Park Mużakowski',
    voivodeshipId: 'lubusz',
    lat: 51.5458,
    lon: 14.7311,
    overview:
      'Sede della porzione polacca del monumentale Parco Paesaggistico di Mużaków (Muskauer Park), capolavoro dell’arte dei giardini ottocentesca progettato dal principe Hermann von Pückler-Muskau a cavallo del fiume Neisse.',
    geography: 'All’estremo confine sud-occidentale tra Polonia e Germania lungo il fiume Nysa Łużycka.',
    historyIntro: [
      'Realizzato tra il 1815 e il 1844 su oltre 700 ettari di terreno naturale attorno alla cittadina di Bad Muskau, il parco ha ridefinito la concezione moderna di architettura del paesaggio.'
    ],
    distinctiveTraits: [
      'Circa due terzi del parco storico ricadono in territorio polacco e sono uniti alla parte tedesca da ponti pedonali sul fiume.',
      'Vicino Arco Morenico di Mużaków, geoparco con piccoli laghi minerari dai colori irreali.'
    ],
    recommendedDuration: '1 giornata',
    zones: [
      {
        id: 'lag-parco',
        title: 'Parco di Mużaków UNESCO e Geoparco',
        description: 'I grandi viali alberati, i ponti sul Nysa e le cave lacustri colorate del geoparco.',
        placeIds: ['muzakow-parco-unesco']
      }
    ],
    nearbyIds: ['zielona-gora', 'jelenia-gora', 'breslavia']
  },
  {
    id: 'stettino',
    nameIt: 'Stettino',
    namePl: 'Szczecin',
    voivodeshipId: 'pomerania-occidentale',
    lat: 53.4285,
    lon: 14.5528,
    isMajorHub: true,
    overview:
      'Grande città portuale sul delta dell’Oder dall’impianto ottocentesco a piazze circolari raggiate ("Parigi del Nord"), dominata dal Castello dei Duchi di Pomerania, dai Terrazzi di Chrobry e dall’acclamata Filarmonica contemporanea.',
    geography: 'Allo sbocco dell’Oder nella Laguna di Stettino, a breve distanza dal confine tedesco.',
    historyIntro: [
      'Capitale dell’antico Ducato slavo-tedesco di Pomerania sotto la dinastia dei Greifen dal XII al 1637, Stettino passò poi alla Svezia e alla Prussia, diventando nell’Ottocento il principale sbocco marittimo di Berlino sul Baltico.',
      'Ridisegnata a fine Ottocento secondo viali e piazze stellari su ispirazione parigina ("Parigi del Nord"), entrò in Polonia nel 1945 e fu teatro di storici scioperi operai nel dicembre 1970 e nell’agosto 1980.'
    ],
    distinctiveTraits: [
      'Filarmonica di Stettino (Barozzi Veiga, Premio Mies van der Rohe 2015) con facciata traslucida.',
      'Wały Chrobrego (monumentale terrazza sul porto) e piazze circolari a raggiera.'
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'ste-centro',
        title: 'Castello Ducale, Wały Chrobrego e Filarmonica',
        description: 'Il cuore storico sulla sponda sinistra dell’Oder e l’architettura contemporanea.',
        placeIds: ['stettino-castello-filarmonica']
      }
    ],
    nearbyIds: ['wolin-swinoujscie', 'kolobrzeg', 'gorzow-wielkopolski']
  },
  {
    id: 'wolin-swinoujscie',
    nameIt: 'Isola di Wolin e Świnoujście',
    namePl: 'Wolin / Świnoujście',
    voivodeshipId: 'pomerania-occidentale',
    lat: 53.9105,
    lon: 14.4310,
    overview:
      'Arcipelago baltico all’imbocco della Laguna di Stettino dove le altissime falesie moreniche e le faggete del Parco Nazionale di Wolin incontrano il grande faro storico e le spiagge larghissime di Świnoujście.',
    geography: 'Tra le isole di Wolin e Uznam (Usedom) nell’estremo nord-ovest della Polonia.',
    historyIntro: [
      'Nell’Alto Medioevo Wolin ospitò uno dei più importanti empori commerciali slavo-vichinghi del Baltico ("Jomsborg" delle saghe nordiche). Świnoujście fu fortificata nell’Ottocento a difesa del porto di Stettino.'
    ],
    distinctiveTraits: [
      'Falesie costiere di Gosań (93 m) e lago Turchese (Jezioro Turkusowe) in una ex cava di creta.',
      'Faro di Świnoujście (64,8 m), il più alto della costa polacca.'
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [
      {
        id: 'wol-parco',
        title: 'Parco Nazionale di Wolin e Świnoujście',
        description: 'Falesie, riserva dei bisonti e litorale tra Międzyzdroje e il faro.',
        placeIds: ['wolin-parco-nazionale']
      }
    ],
    nearbyIds: ['stettino', 'kolobrzeg']
  },
  {
    id: 'kolobrzeg',
    nameIt: 'Kołobrzeg',
    namePl: 'Kołobrzeg',
    voivodeshipId: 'pomerania-occidentale',
    lat: 54.1759,
    lon: 15.5833,
    overview:
      'Antica città anseatica delle saline e principale stazione balneare e termale della costa baltica occidentale, caratterizzata dal faro sul porto, dal molo e dalla monumentale concattedrale gotica a cinque navate.',
    geography: 'Alla foce del fiume Parsęta nel Mar Baltico, circa 140 km a nord-est di Stettino.',
    historyIntro: [
      'Sede nell’anno 1000 di uno dei primi vescovadi del Regno di Polonia, Kołobrzeg si arricchì per secoli grazie alle sorgenti saline naturali prima di diventare celebre località climatica dal XIX secolo.'
    ],
    distinctiveTraits: [
      'Concattedrale gotica dell’Assunta (XIV secolo) miracolosamente sopravvissuta nel nucleo interno dopo i combattimenti del marzo 1945.',
      'Sorgenti salmastre termali naturali lungo la zona portuale.'
    ],
    recommendedDuration: '1 giornata',
    zones: [
      {
        id: 'kol-porto',
        title: 'Concattedrale e Faro sul Baltico',
        description: 'Il centro ricostruito attorno alla cattedrale gotica e il lungomare con il faro.',
        placeIds: ['kolobrzeg-faro-cattedrale']
      }
    ],
    nearbyIds: ['wolin-swinoujscie', 'stettino', 'leba-slowinski']
  },
  {
    id: 'karpacz',
    nameIt: 'Karpacz',
    namePl: 'Karpacz',
    voivodeshipId: 'bassa-slesia',
    lat: 50.7736,
    lon: 15.7586,
    overview:
      'Principale stazione alpina dei Monti dei Giganti ai piedi dello Śnieżka, celebre per la chiesa norvegese in legno (Świątynia Wang) trasferita nel XIX secolo dai fiordi nordici.',
    geography: 'Sul versante settentrionale dei Karkonosze, a 18 km a sud di Jelenia Góra.',
    historyIntro: [
      'Antico villaggio minerario e di cercatori d’erbe (laboranzi), divenne dall’Ottocento una delle località montane più frequentate dei Sudeti.'
    ],
    distinctiveTraits: [
      'Chiesa lignea medievale norvegese di Wang (XII–XIII sec.) rimontata nel 1844.',
      'Accesso diretto alla vetta dello Śnieżka (1.603 m).'
    ],
    recommendedDuration: '1–2 giorni',
    zones: [],
    nearbyIds: ['jelenia-gora', 'szklarska-poreba', 'walbrzych']
  },
  {
    id: 'szklarska-poreba',
    nameIt: 'Szklarska Poręba',
    namePl: 'Szklarska Poręba',
    voivodeshipId: 'bassa-slesia',
    lat: 50.8258,
    lon: 15.5228,
    overview:
      'Località montana ed ex colonia d’artisti tra i Monti dei Giganti e i Monti Iser, punto di partenza per le cascate di Kamieńczyk e Szklarka e per la vetta dello Szrenica.',
    geography: 'Nella valle del fiume Kamienna, all’estremità occidentale dei Karkonosze.',
    historyIntro: [
      'Sorta attorno alle antiche vetrerie medievali e ottocentesche (Huta Julia), accolse a fine Ottocento scrittori e pittori espressionisti come Gerhart Hauptmann.'
    ],
    distinctiveTraits: [
      'Cascata di Kamieńczyk nella gola rocciosa omonima.',
      'Museo Mineralogico e sentieri panoramici verso lo Szrenica e gli Śnieżne Kotły.'
    ],
    recommendedDuration: '1–2 giorni',
    zones: [],
    nearbyIds: ['karpacz', 'jelenia-gora', 'zgorzelec-lusazia']
  },
  {
    id: 'jawor',
    nameIt: 'Jawor',
    namePl: 'Jawor',
    voivodeshipId: 'bassa-slesia',
    lat: 51.0519,
    lon: 16.1917,
    overview:
      'Antica città ducale ai piedi dei Monti Kaczawskie, famosa in tutta Europa per la Chiesa della Pace luterana in legno e argilla del XVII secolo (Patrimonio UNESCO).',
    geography: 'Nella Bassa Slesia centrale lungo il fiume Nysa Szalona, tra Legnica e Świdnica.',
    historyIntro: [
      'Dopo la Pace di Vestfalia (1648), Jawor ricevette il permesso di costruire una delle tre Chiese della Pace luterane, decorata da ricche gallerie dipinte.'
    ],
    distinctiveTraits: [
      'Chiesa della Pace (UNESCO, 1654–1655) con struttura a graticcio e apparato pittorico seicentesco.',
      'Castello dei Piast e piazza del mercato con portici.'
    ],
    recommendedDuration: 'Mezza giornata',
    zones: [],
    nearbyIds: ['swidnica', 'boleslawiec-legnica', 'walbrzych']
  },
  {
    id: 'klodzko-stolowe',
    nameIt: 'Kłodzko e Monti Stołowe',
    namePl: 'Kłodzko / Góry Stołowe',
    voivodeshipId: 'bassa-slesia',
    lat: 50.4375,
    lon: 16.6525,
    overview:
      'Conca storica della Terra di Kłodzko dominata dall’imponente fortezza prussiana e dai labirinti di arenaria cretacica del Parco Nazionale dei Monti Tavola (Szczeliniec Wielki e Błędne Skały).',
    geography: 'Nell’estremo sud della Bassa Slesia, al confine con la Boemia.',
    historyIntro: [
      'Contesa per secoli tra Boemia, Asburgo e Prussia, Kłodzko conserva il ponte gotico di San Giovanni del XIV secolo, percorsi sotterranei e il santuario di Wambierzyce.'
    ],
    distinctiveTraits: [
      'Fortezza settecentesca di Kłodzko e cunicoli di contromina sotterranei.',
      'Labirinti rocciosi di arenaria di Szczeliniec Wielki nei Monti Stołowe.'
    ],
    recommendedDuration: '2 giorni',
    zones: [],
    nearbyIds: ['terme-klodzkie', 'swidnica', 'breslavia']
  },
  {
    id: 'terme-klodzkie',
    nameIt: 'Terme di Kłodzko (Kudowa, Duszniki, Polanica, Lądek)',
    namePl: 'Uzdrowiska Ziemi Kłodzkiej',
    voivodeshipId: 'bassa-slesia',
    lat: 50.4008,
    lon: 16.3853,
    overview:
      'Costellazione di storiche città termali otto-novecentesche della Terra di Kłodzko: Duszniki-Zdrój con la Casa di Chopin e il Museo della Carta, Kudowa con la Cappella delle Ossa, Polanica e Lądek-Zdrój.',
    geography: 'Nelle valli boscose attorno al massiccio dello Śnieżnik e ai Monti Stołowe.',
    historyIntro: [
      'Sviluppate attorno a sorgenti minerali note dal Cinquecento e divenute celebri località climatiche prussiane, custodiscono eleganti padiglioni termali e uno dei più antichi mulini da carta d’Europa.'
    ],
    distinctiveTraits: [
      'Museo della Carta di Duszniki-Zdrój del 1605 e Festival Internazionale Chopin.',
      'Cappella delle Ossa barocca di Czermna presso Kudowa-Zdrój.'
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [],
    nearbyIds: ['klodzko-stolowe', 'walbrzych']
  },
  {
    id: 'boleslawiec-legnica',
    nameIt: 'Bolesławiec e Legnica',
    namePl: 'Bolesławiec / Legnica',
    voivodeshipId: 'bassa-slesia',
    lat: 51.2070,
    lon: 16.1553,
    overview:
      'Due poli storici della Bassa Slesia occidentale: Legnica, città dei Piast e della battaglia contro i Mongoli del 1241, e Bolesławiec, capitale mondiale della ceramica blu decorata a timbro.',
    geography: 'Nella pianura della Bassa Slesia lungo il Kaczawa e il Bóbr, a ovest di Breslavia.',
    historyIntro: [
      'Legnica ospita la grandiosa basilica di Legnickie Pole e il Castello Piast; Bolesławiec vanta una tradizione ceramica documentata dal XIV secolo e uno spettacolare viadotto ferroviario in pietra.'
    ],
    distinctiveTraits: [
      'Manifatture e Museo della Ceramica di Bolesławiec.',
      'Castello dei Piast e Cattedrale di Legnica.'
    ],
    recommendedDuration: '1–1,5 giorni',
    zones: [],
    nearbyIds: ['jawor', 'breslavia', 'zgorzelec-lusazia']
  },
  {
    id: 'barycz-castelli-slesiani',
    nameIt: 'Valle del Barycz e Castelli Slesiani',
    namePl: 'Dolina Baryczy i Zamki Śląskie',
    voivodeshipId: 'bassa-slesia',
    lat: 51.5295,
    lon: 17.2720,
    overview:
      'Itinerario tra gli antichi stagni di carpa e le riserve ornitologiche di Milicz nella Valle del Barycz e importanti centri storici come Środa Śląska (con il suo celebre tesoro aureo medievale), Oleśnica, Głogów e Bolków.',
    geography: 'Tra la pianura settentrionale del fiume Barycz e le colline pedemontane della Bassa Slesia.',
    historyIntro: [
      'Gli stagni di Milicz furono scavati dai monaci cistercensi fin dal XII-XIII secolo; lungo l’Oder e il margine sudetico sorgono fortezze ducali dei Piast slesiani.'
    ],
    distinctiveTraits: [
      'Riserva naturale degli Stagni di Milicz (Stawy Milickie).',
      'Tesoro medievale di Środa Śląska e castelli di Oleśnica e Bolków.'
    ],
    recommendedDuration: '1–2 giorni',
    zones: [],
    nearbyIds: ['breslavia', 'abbazie-cistercensi']
  },
  {
    id: 'abbazie-cistercensi',
    nameIt: 'Abbazie Cistercensi della Bassa Slesia (Lubiąż, Krzeszów, Henryków)',
    namePl: 'Opactwa Cysterskie Dolnego Śląska',
    voivodeshipId: 'bassa-slesia',
    lat: 51.2625,
    lon: 16.4694,
    overview:
      'I tre monumentali complessi abbaziali cistercensi della Bassa Slesia — Lubiąż sull’Oder, Krzeszów ai piedi dei Sudeti e Henryków con il celebre Libro di Henryków — capolavori assoluti del barocco mitteleuropeo.',
    geography: 'Distribuiti tra la valle dell’Oder (Lubiąż), i Sudeti (Krzeszów) e la pianura meridionale (Henryków).',
    historyIntro: [
      'Fondate tra il XII e il XIII secolo dai duchi Piast di Slesia, le tre abbazie furono interamente ricostruite in scala grandiosa nel Sei-Settecento con affreschi di Michael Willmann e sculture di Ferdinand Brokoff.'
    ],
    distinctiveTraits: [
      'Abbazia di Lubiąż, uno dei complessi monastici barocchi più vasti d’Europa.',
      'Basilica dell’Assunta di Krzeszów ("perla del barocco slesiano") e Mausoleo dei Piast.'
    ],
    recommendedDuration: '1–2 giorni',
    zones: [],
    nearbyIds: ['breslavia', 'walbrzych', 'swidnica']
  },
  {
    id: 'monti-sowie-sobota',
    nameIt: 'Monti Sowie e Monte Ślęża',
    namePl: 'Góry Sowie i Masyw Ślęży',
    voivodeshipId: 'bassa-slesia',
    lat: 50.6745,
    lon: 16.4650,
    overview:
      'Tra la montagna sacra precristiana dello Ślęża e i boschi dei Monti dei Gufi (Góry Sowie), dove si aprono il castello medievale di Grodno e gli imponenti tunnel sotterranei del progetto nazista "Riese" a Walim e Osówka.',
    geography: 'Nei Sudeti centrali e nella pianura a sud di Breslavia, tra Sobótka, Walim e Głuszyca.',
    historyIntro: [
      'Lo Ślęża fu santuario pagano dell’Età del Ferro e del Bronzo; nei vicini Monti Sowie la Germania nazista avviò tra il 1943 e il 1945 una gigantesca rete di gallerie militari scavate dai prigionieri dei campi di concentramento.'
    ],
    distinctiveTraits: [
      'Complesso sotterraneo "Riese" di Osówka e Walim.',
      'Castello di Grodno a Zagórze Śląskie e Case dei Tessitori di Chełmsko Śląskie.'
    ],
    recommendedDuration: '1–2 giorni',
    zones: [],
    nearbyIds: ['walbrzych', 'swidnica', 'breslavia']
  },
  {
    id: 'zgorzelec-lusazia',
    nameIt: 'Zgorzelec e Lusazia Slesiana',
    namePl: 'Zgorzelec / Łużyce',
    voivodeshipId: 'bassa-slesia',
    lat: 51.1494,
    lon: 15.0083,
    overview:
      'Estremo lembo occidentale della Bassa Slesia tra le città gemelle di Zgorzelec e Görlitz sul fiume Neisse, i castelli di Czocha e Grodziec e i palazzi romantici della Valle di Jelenia Góra.',
    geography: 'Lungo il confine tedesco sul fiume Nysa Łużycka fino ai Monti Iser.',
    historyIntro: [
      'Dal 1945 il fiume Neisse divide l’antica città storica di Görlitz nella porzione tedesca occidentale e in quella polacca di Zgorzelec, oggi unite da ponti pedonali e scambi culturali.'
    ],
    distinctiveTraits: [
      'Castello di Czocha a Leśna su sperone basaltico e Castello vulcanico di Grodziec.',
      'Parco e funivia Sky Walk nella stazione termale di Świeradów-Zdrój.'
    ],
    recommendedDuration: '1,5–2 giorni',
    zones: [],
    nearbyIds: ['jelenia-gora', 'lagow-muzakow', 'boleslawiec-legnica']
  },
  {
    id: 'augustow-suwalszczyzna',
    nameIt: 'Augustów e Suwalszczyzna',
    namePl: 'Augustów / Suwalszczyzna',
    voivodeshipId: 'podlachia',
    lat: 53.8436,
    lon: 22.9797,
    overview:
      'L’estremo nord-est lacustre e glaciale della Polonia tra il Canale di Augustów dell’Ottocento, il monastero dei Camaldolesi sul lago Wigry, le colline moreniche della Suwalszczyzna e i villaggi dei Vecchi Credenti e tatari.',
    geography: 'Al confine con Lituania e Bielorussia nella Podlachia settentrionale.',
    historyIntro: [
      'Scavato negli anni Venti dell’Ottocento su progetto dell’ingegnere Ignacy Prądzyński per aggirare i dazi prussiani, il Canale di Augustów collega bacini naturali e fiumi tra Polonia e Bielorussia.'
    ],
    distinctiveTraits: [
      'Parco Nazionale di Wigry ed eremo barocco dei Camaldolesi.',
      'Parco Paesaggistico di Suwałki e Lago Hańcza, il più profondo della Polonia.'
    ],
    recommendedDuration: '2–3 giorni',
    zones: [],
    nearbyIds: ['biebrza', 'bialystok', 'masuria-laghi']
  },
  {
    id: 'lagow-zagan',
    nameIt: 'Łagów, Żagań e Żary',
    namePl: 'Łagów / Żagań / Żary',
    voivodeshipId: 'lubusz',
    lat: 51.6175,
    lon: 15.3147,
    overview:
      'Itinerario storico e naturalistico nel Voivodato di Lubusz tra il borgo lacustre di Łagów con il castello dei Giovanniti, la grandiosa biblioteca abbaziale e i palazzi di Żagań e Żary.',
    geography: 'Tra i laghi glaciali centrali di Lubusz e la valle del Bóbr a sud.',
    historyIntro: [
      'Łagów fu commenda dell’Ordine di San Giovanni tra due laghi collegati da un istmo; Żagań ospitò il duca Albrecht von Wallenstein, l’astronomo Giovanni Keplero e infine la principessa Dorotea di Curlandia.'
    ],
    distinctiveTraits: [
      'Castello dei Cavalieri di San Giovanni a Łagów tra i laghi Łagowskie e Trześniowskie.',
      'Palazzo ducale di Żagań, Biblioteca agostiniana e Museo dello Stalag Luft III.'
    ],
    recommendedDuration: '1–2 giorni',
    zones: [],
    nearbyIds: ['zielona-gora', 'lagow-muzakow', 'gorzow-wielkopolski']
  },
  {
    id: 'piotrkow-uniejow',
    nameIt: 'Piotrków Trybunalski, Uniejów e Sieradz',
    namePl: 'Piotrków Trybunalski / Uniejów',
    voivodeshipId: 'lodz',
    lat: 51.4055,
    lon: 19.7030,
    overview:
      'Centri storici del Voivodato di Łódź tra la città parlamentare e giudiziaria di Piotrków Trybunalski, la cittadella termale di Uniejów sulla Warta e le memorie storiche di Sieradz.',
    geography: 'Nella pianura centrale della Polonia a sud e a ovest di Łódź.',
    historyIntro: [
      'Piotrków ospitò tra XV e XVIII secolo le assemblee del Sejm e il supremo Tribunale della Corona polacca, conservando un centro storico intatto e la Grande Sinagoga.'
    ],
    distinctiveTraits: [
      'Castello reale tardogotico-rinascimentale di Sigismondo il Vecchio a Piotrków.',
      'Terme geotermiche e castello medievale degli arcivescovi a Uniejów.'
    ],
    recommendedDuration: '1–1,5 giorni',
    zones: [],
    nearbyIds: ['lodz', 'lowicz-nieborow', 'czestochowa']
  }
];

export const CITIES: City[] = RAW_CITIES.map((city) => {
  const enrich = CITY_ENRICHMENTS[city.id];
  const mergedHistory = enrich?.historyIntroExtra
    ? [...city.historyIntro, ...enrich.historyIntroExtra]
    : city.historyIntro;
  const mergedTraits = enrich?.distinctiveTraitsExtra
    ? [...city.distinctiveTraits, ...enrich.distinctiveTraitsExtra]
    : city.distinctiveTraits;
  return {
    ...city,
    geography: enrich?.geography || city.geography,
    historyIntro: mergedHistory,
    distinctiveTraits: mergedTraits,
    zones: enrich?.zones || city.zones,
    practicalCity: city.practicalCity || ALL_CITY_PRACTICAL[city.id],
  };
});

export const CITY_BY_ID: Record<string, City> = Object.fromEntries(
  CITIES.map((c) => [c.id, c])
);
