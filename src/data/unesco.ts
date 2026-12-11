import { UnescoSite } from '../types/guide';

export const UNESCO_SITES: UnescoSite[] = [
  {
    id: 'unesco-cracovia',
    officialNameIt: 'Centro storico di Cracovia',
    officialNamePl: 'Historyczne centrum Krakowa',
    officialNameEn: 'Historic Centre of Kraków',
    year: 1978,
    kind: 'culturale',
    voivodeshipIds: ['piccola-polonia'],
    linkedPlaceIds: [
      'krk-rynek-glowny',
      'krk-basilica-santa-maria',
      'krk-sukiennice-galleria',
      'krk-collegium-maius',
      'krk-wawel',
      'krk-cattedrale-wawel',
      'krk-francescani-wyspianski',
      'krk-domenicani-trinita',
      'krk-bernardini-wawel',
      'krk-barbakan-florianska',
      'krk-pietro-paolo-kanonicza',
      'krk-kazimierz-sinagoga',
      'krk-remuh',
    ],
    reason:
      'Iscritto nella prima lista UNESCO assoluta del 1978 per l’eccezionale integrità urbanistica e architettonica dal XIII al XX secolo tra la Collina del Wawel, la città regia dello Stare Miasto e l’antico centro autonomo ebraico-cristiano di Kazimierz.',
    description:
      'Testimonianza senza pari dell’antica capitale reale della Polonia, dove l’impianto medievale a scacchiera del 1257 attorno al Rynek Główny e ai viali dei Planty dialoga con la cittadella gotico-rinascimentale del Wawel, le grandi basiliche mendicanti dei Francescani e dei Domenicani, il collegio universitario quattrocentesco e le sinagoghe storiche dell’antico quartiere di Kazimierz, custodendo intatti secoli di stratificazione artistica dal romanico alla Giovane Polonia.',
  },
  {
    id: 'unesco-wieliczka',
    officialNameIt: 'Miniere reali di sale di Wieliczka e Bochnia',
    officialNamePl: 'Królewskie Kopalnie Soli w Wieliczce i Bochni',
    officialNameEn: 'Wieliczka and Bochnia Royal Salt Mines',
    year: 1978,
    kind: 'culturale',
    voivodeshipIds: ['piccola-polonia'],
    linkedPlaceIds: [
      'wieliczka-miniera',
      'wielic-cappella-di-santa-kinga',
      'wielic-miniera-di-sale-di-bochnia',
      'wielic-castello-di-wieliczka',
    ],
    reason:
      'Sfruttate ininterrottamente dal XIII secolo fino alla fine del Novecento, rappresentano una delle imprese industriali più antiche al mondo e custodiscono un patrimonio unico di scultura e architettura sacra scavata nel salgemma.',
    description:
      'Iscritte nel 1978 e ampliate nel 2013 con la più antica miniera di Bochnia (1248) e il Castello delle Saline di Wieliczka, documentano sette secoli di tecniche estrattive, ruote idrauliche lignee e devozione mineraria. I livelli sotterranei fino a oltre trecento metri di profondità svelano centinaia di chilometri di gallerie, laghi ipogei salati e la celebre Cappella di Santa Kinga interamente intagliata nel salgemma dai minatori.',
  },
  {
    id: 'unesco-auschwitz',
    officialNameIt: 'Auschwitz Birkenau — Campo di concentramento e di sterminio nazista tedesco (1940–1945)',
    officialNamePl: 'Auschwitz-Birkenau — Niemiecki nazistowski obóz koncentracyjny i zagłady (1940–1945)',
    officialNameEn: 'Auschwitz Birkenau German Nazi Concentration and Extermination Camp (1940–1945)',
    year: 1979,
    kind: 'culturale',
    voivodeshipIds: ['piccola-polonia'],
    linkedPlaceIds: ['auschwitz-memoriale'],
    reason:
      'Criterio (vi): luogo universale di memoria della Shoah, della persecuzione sistematica e dei crimini contro l’umanità perpetrati dal regime nazionalsocialista.',
    description:
      'Il complesso memoriale preserva le caserme in mattoni di Auschwitz I e l’immensa distesa pianeggiante di Auschwitz II-Birkenau con la Porta della Morte, la rampa ferroviaria di selezione, le baracche in legno e le rovine dei crematori fatti saltare prima della liberazione nel gennaio 1945. Qui furono assassinati oltre 1,1 milioni di esseri umani, in stragrande maggioranza ebrei europei insieme a prigionieri politici polacchi, rom, sinti e prigionieri sovietici.',
  },
  {
    id: 'unesco-bialowieza',
    officialNameIt: 'Foresta di Białowieża',
    officialNamePl: 'Puszcza Białowieska',
    officialNameEn: 'Białowieża Forest',
    year: 1979,
    kind: 'naturale',
    transnational: 'Sito transnazionale condiviso tra Polonia e Bielorussia.',
    voivodeshipIds: ['podlachia'],
    linkedPlaceIds: ['bialowieza-foresta', 'bialow-bialowieza-parco-nazionale'],
    reason:
      'Ultimo grande complesso di foresta vergine mista di pianura d’Europa, caratterizzato da processi ecologici primari ininterrotti e habitat del bisonte europeo.',
    description:
      'Iscritta sul versante polacco nel 1979 e unificata con il settore bielorusso fino all’estensione del 2014 su oltre 140.000 ettari, tutela un ecosistema di latifoglie e conifere rimasto pressoché privo di intervento umano nella Riserva Integrale. Querce secolari, legno morto ricoperto di muschi, migliaia di specie di funghi e insetti rari convivono qui con la popolazione selvatica più celebre del bisonte europeo (żubr), salvato dall’estinzione nel Novecento.',
  },
  {
    id: 'unesco-varsavia',
    officialNameIt: 'Centro storico di Varsavia',
    officialNamePl: 'Historyczne centrum Warszawy',
    officialNameEn: 'Historic Centre of Warsaw',
    year: 1980,
    kind: 'culturale',
    voivodeshipIds: ['masovia'],
    linkedPlaceIds: [
      'waw-stare-miasto',
      'waw-castello-reale',
      'waw-cattedrale-san-giovanni',
      'waw-chiesa-sant-anna',
    ],
    reason:
      'Riconoscimento eccezionale a un caso unico di ricostruzione pressoché totale (1945–1966) di una città storica distrutta oltre l’85% durante la Seconda guerra mondiale.',
    description:
      'La ricostruzione della Città Vecchia e del Castello Reale dalle macerie lasciate dalla repressione dell’Insurrezione di Varsavia del 1944 costituisce uno dei momenti fondativi della teoria moderna del restauro. Grazie ai rilievi architettonici d’anteguerra degli studenti del Politecnico, ai frammenti lapidei recuperati e alle fedeli vedute settecentesche di Bernardo Bellotto (Canaletto), piazze, chiese e case mercantili risorsero come simbolo della continuità civica della nazione.',
  },
  {
    id: 'unesco-zamosc',
    officialNameIt: 'Città vecchia di Zamość',
    officialNamePl: 'Stare Miasto w Zamościu',
    officialNameEn: 'Old City of Zamość',
    year: 1992,
    kind: 'culturale',
    voivodeshipIds: ['lublino'],
    linkedPlaceIds: [
      'zamosc-citta-ideale',
      'zamosc-zamosc-municipio',
      'zamosc-zamosc-sinagoga',
      'zamosc-zamosc-fortezza',
      'zamosc-chiesa-francescani',
    ],
    reason:
      'Modello esemplare di "città ideale" del tardo Rinascimento concepito nel 1580 dall’architetto padovano Bernardo Morando su committenza di Jan Zamoyski.',
    description:
      'Progettata unitariamente in pochi decenni tra la fine del Cinquecento e l’inizio del Seicento come cittadella fortificata e centro mercantile lungo la rotta tra il Mar Nero e il Baltico, Zamość fonde l’urbanistica rinascimentale italiana con le forme del Rinascimento lublinese e armeno. Conserva intatti il grande Rynek Wielki porticato con la scalinata del Municipio, le case policrome degli Armeni, la Cattedrale, la Sinagoga e la ricostruita cupola della Chiesa dei Francescani.',
  },
  {
    id: 'unesco-malbork',
    officialNameIt: 'Castello dell’Ordine Teutonico a Malbork',
    officialNamePl: 'Zamek krzyżacki w Malborku',
    officialNameEn: 'Castle of the Teutonic Order in Malbork',
    year: 1997,
    kind: 'culturale',
    voivodeshipIds: ['pomerania'],
    linkedPlaceIds: ['malbork-castello', 'malbork-museo-del-castello', 'malbork-riva-del-nogat'],
    reason:
      'Il più vasto complesso fortificato gotico in mattoni al mondo e massima espressione delle tecniche costruttive medievali nell’area baltica.',
    description:
      'Eretto fra la fine del Duecento e la metà del Quattrocento sul braccio navigabile del Nogat come capitale dello Stato monastico dei Cavalieri Teutonici, l’immenso castello riunisce tre recinti concentrici — Basso, Medio e Alto — per oltre venti ettari d’estensione. Dalle ardite volte a palma del Grande Refettorio estivo ai sistemi medievali di riscaldamento ipocausto e alla ricostruzione postbellica della Chiesa della Vergine, Malbork rappresenta il vertice dell’ingegneria laterizia anseatica.',
  },
  {
    id: 'unesco-torun',
    officialNameIt: 'Città medievale di Toruń',
    officialNamePl: 'Zespół staromiejski Torunia',
    officialNameEn: 'Medieval Town of Toruń',
    year: 1997,
    kind: 'culturale',
    voivodeshipIds: ['cuiavia-pomerania'],
    linkedPlaceIds: [
      'torun-citta-medievale',
      'torun-ratusz-museo',
      'torun-torun-casa-di-copernico',
      'torun-torun-cattedrale-di-san-giovanni',
      'torun-chiesa-vergine-maria-francescani',
    ],
    reason:
      'Insieme urbano anseatico dei secoli XIII-XV risparmiato dalle distruzioni belliche del Novecento, con tessuto originale in gotico baltico in mattoni.',
    description:
      'Estesa lungo la riva destra della Vistola, Toruń preserva in forma autentica la duplice fondazione trecentesca della Città Vecchia e della Città Nuova con le rovine del primo castello teutonico della Terra di Chełmno. Le mura fluviali con le porte medievali e la Torre Pendente, l’imponente Municipio Vecchio, gli antichi granai mercantili, la casa natale di Niccolò Copernico e le tre colossali basiliche gotiche formano un panorama laterizio tra i più intatti d’Europa.',
  },
  {
    id: 'unesco-kalwaria',
    officialNameIt: 'Kalwaria Zebrzydowska: complesso architettonico manierista e parco di pellegrinaggio',
    officialNamePl: 'Kalwaria Zebrzydowska: manierystyczny zespół architektoniczny i krajobrazowy oraz park pielgrzymkowy',
    officialNameEn: 'Kalwaria Zebrzydowska: the Mannerist Architectural and Park Landscape Complex and Pilgrimage Park',
    year: 1999,
    kind: 'culturale',
    voivodeshipIds: ['piccola-polonia'],
    linkedPlaceIds: [
      'kalwaria-zebrzydowska',
      'wielic-kalwaria-zebrzydowska-monastero-dei-berna',
    ],
    reason:
      'Paesaggio culturale sacro del XVII secolo conservato nella sua fisionomia originaria sul modello dei Sacri Monti e della topografia gerosolimitana.',
    description:
      'Fondato dal voivoda Mikołaj Zebrzydowski nel 1602 tra le colline boscose di Maków, il complesso trascrive simbolicamente l’orografia dei luoghi santi di Gerusalemme lungo le valli del torrente Skawinka (ribattezzato Cedron). Oltre al santuario e al convento dei Bernardini, quarantadue cappelle manieriste e barocche di Paul Baudarth sono immerse da quattro secoli in un parco sacro vivo, teatro delle celebri processioni della Settimana Santa.',
  },
  {
    id: 'unesco-chiese-pace',
    officialNameIt: 'Chiese della Pace a Jawor e Świdnica',
    officialNamePl: 'Kościoły Pokoju w Jaworze i Świdnicy',
    officialNameEn: 'Churches of Peace in Jawor and Świdnica',
    year: 2001,
    kind: 'culturale',
    voivodeshipIds: ['bassa-slesia'],
    linkedPlaceIds: ['swidnica-chiesa-pace', 'jawor-chiesa-della-pace'],
    reason:
      'I più grandi edifici religiosi a graticcio (legno, paglia e argilla) d’Europa, eretti nel XVII secolo dopo la Pace di Vestfalia come monumenti alla tolleranza.',
    description:
      'Autorizzate dall’imperatore Ferdinando III dopo il 1648 a condizione di impiegare esclusivamente legno, paglia e argilla al di fuori delle mura civiche e senza campanili, le due Chiese della Pace luterane di Świdnica e Jawor trasformarono tali restrizioni in trionfi ingegneristici. All’esterno austero in graticcio risponde un interno barocco vertiginoso a tre e quattro ordini di gallerie lignee dipinte, capaci di accogliere migliaia di fedeli sotto soffitti interamente decorati.',
  },
  {
    id: 'unesco-chiese-legno-malopolska',
    officialNameIt: 'Chiese in legno della Piccola Polonia meridionale',
    officialNamePl: 'Drewniane kościoły południowej Małopolski',
    officialNameEn: 'Wooden Churches of Southern Małopolska',
    year: 2003,
    kind: 'culturale',
    voivodeshipIds: ['piccola-polonia', 'precarpazia'],
    linkedPlaceIds: ['malopolska-chiese-legno', 'tarnow-biecz-citta-regia'],
    reason:
      'Sei chiese cattoliche rurali dei secoli XV-XVI (Binarowa, Blizne, Dębno, Haczów, Lipnica Murowana e Sękowa) costruite interamente con tronchi a incastro.',
    description:
      'Costruite con tecnica a tronchi incastrati ("zrębowa") senza l’uso di chiodi metallici portanti, queste sei antiche chiese parrocchiali traducono il gotico internazionale in un raffinato linguaggio di carpenteria carpatica in abete e larice. I tetti ripidi rivestiti di scandole lignee con porticati esterni (soboty) proteggono interni che custodiscono celebri cicli di policromie gotiche e rinascimentali a tempera su tavola, fra cui le celebri pitture quattrocentesche di Dębno Podhalańskie.',
  },
  {
    id: 'unesco-muzakow',
    officialNameIt: 'Parco di Mużaków / Muskauer Park',
    officialNamePl: 'Park Mużakowski',
    officialNameEn: 'Muskauer Park / Park Mużakowski',
    year: 2004,
    kind: 'culturale',
    transnational: 'Sito transnazionale condiviso tra Polonia (Łęknica) e Germania (Bad Muskau).',
    voivodeshipIds: ['lubusz'],
    linkedPlaceIds: ['muzakow-parco-unesco', 'muzakow-castello-nuovo-ponte'],
    reason:
      'Creato tra il 1815 e il 1844 dal principe Hermann von Pückler-Muskau lungo la valle del Neisse, ha inaugurato la moderna architettura paesaggistica integrata nel territorio.',
    description:
      'Esteso su oltre 700 ettari a cavallo del fiume Nysa Łużycka tra la città polacca di Łęknica e quella tedesca di Bad Muskau, il parco abolisce il confine tra giardino aristocratico e paesaggio agricolo circostante. Ponti pedonali sul fiume di confine (il Ponte Inglese e il Doppio Ponte), quinte arboree calibrate, grandi prati fluviali e scorci studiati sul Castello Nuovo testimoniano l’ideale estetico di Hermann von Pückler-Muskau, modello per i grandi parchi urbani ottocenteschi in Europa e America.',
  },
  {
    id: 'unesco-hala-stulecia',
    officialNameIt: 'Sala del Centenario a Breslavia',
    officialNamePl: 'Hala Stulecia we Wrocławiu',
    officialNameEn: 'Centennial Hall in Wrocław',
    year: 2006,
    kind: 'culturale',
    voivodeshipIds: ['bassa-slesia'],
    linkedPlaceIds: ['wro-hala-stulecia', 'wro-museo-arte-contemporanea'],
    reason:
      'Capolavoro pionieristico di Max Berg (1911–1913) fondamentale per la storia mondiale dell’ingegneria e dell’architettura moderna in cemento armato.',
    description:
      'Inaugurata nel 1913 per commemorare il centenario delle guerre antinapoleoniche entro il parco fieristico di Szczytniki, la cupola centrale a trentadue costoloni in cemento armato di Max Berg raggiunse i 65 metri di luce libera, superando la cupola del Pantheon romano. Completata dal vicino Padiglione delle Quattro Cupole di Hans Poelzig, dal Pergolato semicircolare e dal Giardino Giapponese, segnò l’ingresso definitivo del calcestruzzo armato nella grande architettura monumentale.',
  },
  {
    id: 'unesco-tserkvas',
    officialNameIt: 'Tserkvas in legno della regione dei Carpazi in Polonia e Ucraina',
    officialNamePl: 'Drewniane cerkwie w polskim i ukraińskim regionie Karpat',
    officialNameEn: 'Wooden Tserkvas of the Carpathian Region in Poland and Ukraine',
    year: 2013,
    kind: 'culturale',
    transnational: 'Sito transnazionale condiviso tra Polonia (8 siti in Precarpazia e Piccola Polonia) e Ucraina (8 siti).',
    voivodeshipIds: ['precarpazia', 'piccola-polonia'],
    linkedPlaceIds: ['carpazi-tserkvas'],
    reason:
      'Architettura sacra lignea orientale (greco-cattolica e ortodossa) dei secoli XVI-XIX espressione delle tradizioni carpatiche dei Bojki, Łemki e delle terre di frontiera.',
    description:
      'Sedici chiese lignee di rito orientale distribuite lungo i versanti carpatici tra Polonia e Ucraina — otto sul lato polacco tra cui Radruż, Chotyniec, Smolnik, Turzańsk, Powroźnik, Owczary, Kwiatoń e Brunary — mostrano l’incontro tra l’impianto tripartito ortodosso sormontato da cupole a bulbo o piramidi a gradoni e le tecniche costruttive montane locali, custodendo preziose iconostasi barocche intagliate e dipinti popolari su tavola.',
  },
  {
    id: 'unesco-tarnowskie-gory',
    officialNameIt: 'Miniera di piombo, argento e zinco di Tarnowskie Góry e sistema di gestione idrica',
    officialNamePl: 'Kopalnia rud ołowiu, srebra i cynku wraz z systemem gospodarowania wodami podziemnymi w Tarnowskich Górach',
    officialNameEn: 'Tarnowskie Góry Lead-Silver-Zinc Mine and its Underground Water Management System',
    year: 2017,
    kind: 'culturale',
    voivodeshipIds: ['slesia'],
    linkedPlaceIds: [
      'tarnowskie-gory-miniere',
      'pszczyna-tarnowskie-tarnowskie-gory-sztolnia-czarnego-pstraga',
      'pszczyna-tarnowskie-tarnowskie-gory-centro-storico',
    ],
    reason:
      'Esempio straordinario dal XVI al XX secolo di integrazione tra drenaggio minerario sotterraneo e approvvigionamento idrico potabile urbano.',
    description:
      'Ventotto componenti tra gallerie di drenaggio, pozzi storici, cumuli minerari e stazioni di pompaggio a vapore compongono il più vasto sistema idraulico minerario d’epoca preindustriale e ottocentesca dell’Alta Slesia. La rete fu capace di trasformare l’acqua d’infiltrazione che minacciava le vene d’argento e piombo in risorsa idrica potabile per tutta l’area urbana circostante, visitabile oggi tra il percorso della Miniera d’Argento e la navigazione nella Galleria della Trota Nera.',
  },
  {
    id: 'unesco-krzemionki',
    officialNameIt: 'Regione mineraria preistorica di selce rigata di Krzemionki',
    officialNamePl: 'Krzemionkowski region prahistorycznego górnictwa krzemienia pasiastego',
    officialNameEn: 'Krzemionki Prehistoric Striped Flint Mining Region',
    year: 2019,
    kind: 'culturale',
    voivodeshipIds: ['santacroce'],
    linkedPlaceIds: ['krzemionki-miniere', 'krzemi-krzemionki-museo-archeologico'],
    reason:
      'Il più vasto e integro sistema minerario preistorico del Neolitico ed Età del Bronzo (3900–1600 a.C.) conservato in Europa.',
    description:
      'Nascosto tra i boschi calcarei presso Ostrowiec Świętokrzyski, il comprensorio raccoglie oltre 4.000 pozzi estrattivi profondi fino a nove metri e gallerie sotterranee a pilastri conservate esattamente con le impronte degli utensili in corno di cervo neolitici. La selce rigata dalle venature concentriche grigio-perla estratta a Krzemionki veniva scambiata su rotte lunghe centinaia di chilometri nell’Europa centrale per realizzare asce cerimoniali di altissimo prestigio.',
  },
  {
    id: 'unesco-faggete-carpazi',
    officialNameIt: 'Antiche faggete primordiali dei Carpazi e di altre regioni d’Europa (Bieszczady)',
    officialNamePl: 'Pradawne i pierwotne lasy bukowe Karpat i innych regionów Europy (Bieszczady)',
    officialNameEn: 'Ancient and Primeval Beech Forests of the Carpathians and Other Regions of Europe',
    year: 2021,
    kind: 'naturale',
    transnational: 'Sito seriale transnazionale distribuito in 18 Paesi europei (esteso al Parco Nazionale dei Bieszczady nel 2021).',
    voivodeshipIds: ['precarpazia'],
    linkedPlaceIds: ['bieszczady-parco', 'bieszc-bieszczady-tarnica'],
    reason:
      'Documenta l’espansione ecologica post-glaciale del faggio europeo (Fagus sylvatica) attraverso foreste montane intatte.',
    description:
      'L’inserimento nel 2021 dei nuclei primordiali del Parco Nazionale dei Bieszczady — fra i crinali di Połonina Wetlińska, Smerek, la valle di Terebowiec e l’alta valle del Wołosatka verso il massiccio di Tarnica — riconosce la straordinaria integrità ecologica di queste faggete montane di frontiera. Insieme ai parchi contigui di Slovacchia e Ucraina, le foreste ospitano grandi carnivori come l’orso bruno, la lince e il lupo sotto le praterie aperte delle połoniny.',
  },
];
