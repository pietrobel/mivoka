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
      'Testimonianza senza pari della capitale storica della Polonia, dove l’impianto medievale a scacchiera del 1257 dialoga con il complesso reale rinascimentale del Wawel e le sette sinagoghe storiche di Kazimierz.',
  },
  {
    id: 'unesco-wieliczka',
    officialNameIt: 'Miniere reali di sale di Wieliczka e Bochnia',
    officialNamePl: 'Królewskie Kopalnie Soli w Wieliczce i Bochni',
    officialNameEn: 'Wieliczka and Bochnia Royal Salt Mines',
    year: 1978,
    kind: 'culturale',
    voivodeshipIds: ['piccola-polonia'],
    linkedPlaceIds: ['wieliczka-miniera'],
    reason:
      'Sfruttate ininterrottamente dal XIII secolo fino alla fine del Novecento, rappresentano una delle imprese industriali più antiche al mondo e custodiscono un patrimonio unico di scultura e architettura sacra scavata nel salgemma.',
    description:
      'Iscritte nel 1978 e ampliate nel 2013 con la miniera di Bochnia e il Castello delle Saline di Wieliczka, documentano sette secoli di tecniche estrattive e devozione mineraria.',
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
      'Conserva le strutture autentiche di Auschwitz I e l’estensione immensa di Auschwitz II-Birkenau, dove oltre 1,1 milioni di uomini, donne e bambini furono assassinati.',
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
    linkedPlaceIds: ['bialowieza-foresta'],
    reason:
      'Ultimo grande complesso di foresta vergine mista di pianura d’Europa, caratterizzato da processi ecologici primari ininterrotti e habitat del bisonte europeo.',
    description:
      'Iscritta sul versante polacco nel 1979 (poi unita al settore bielorusso nel 1992 ed estesa nel 2014), tutela una biodiversità forestale scomparsa altrove nel continente.',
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
      'La fedeltà filologica con cui i cittadini e gli architetti ricostruirono la Città Vecchia e il Castello Reale sulla base dei rilievi storici e dei dipinti del Canaletto ha reso Varsavia riferimento mondiale del restauro.',
  },
  {
    id: 'unesco-zamosc',
    officialNameIt: 'Città vecchia di Zamość',
    officialNamePl: 'Stare Miasto w Zamościu',
    officialNameEn: 'Old City of Zamość',
    year: 1992,
    kind: 'culturale',
    voivodeshipIds: ['lublino'],
    linkedPlaceIds: ['zamosc-citta-ideale', 'zamosc-chiesa-francescani'],
    reason:
      'Modello esemplare di "città ideale" del tardo Rinascimento concepito nel 1580 dall’architetto padovano Bernardo Morando su committenza di Jan Zamoyski.',
    description:
      'Conserva intatti lo schema urbanistico geometrico antropomorfo, la grande piazza porticata, la Cattedrale, la Sinagoga e la cintura bastionata pentagonale.',
  },
  {
    id: 'unesco-malbork',
    officialNameIt: 'Castello dell’Ordine Teutonico a Malbork',
    officialNamePl: 'Zamek krzyżacki w Malborku',
    officialNameEn: 'Castle of the Teutonic Order in Malbork',
    year: 1997,
    kind: 'culturale',
    voivodeshipIds: ['pomerania'],
    linkedPlaceIds: ['malbork-castello'],
    reason:
      'Il più vasto complesso fortificato gotico in mattoni al mondo e massima espressione delle tecniche costruttive medievali nell’area baltica.',
    description:
      'Articolato in Castello Basso, Medio e Alto sul fiume Nogat, fu capitale dello Stato monastico teutonico e modello di restauro conservativo nel secondo dopoguerra.',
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
      'torun-chiesa-vergine-maria-francescani',
    ],
    reason:
      'Insieme urbano anseatico dei secoli XIII-XV risparmiato dalle distruzioni belliche del Novecento, con tessuto originale in gotico baltico in mattoni.',
    description:
      'Riunisce la Città Vecchia, la Città Nuova e le rovine del castello teutonico, celebrando la memoria del cittadino più illustre, Niccolò Copernico.',
  },
  {
    id: 'unesco-kalwaria',
    officialNameIt: 'Kalwaria Zebrzydowska: complesso architettonico manierista e parco di pellegrinaggio',
    officialNamePl: 'Kalwaria Zebrzydowska: manierystyczny zespół architektoniczny i krajobrazowy oraz park pielgrzymkowy',
    officialNameEn: 'Kalwaria Zebrzydowska: the Mannerist Architectural and Park Landscape Complex and Pilgrimage Park',
    year: 1999,
    kind: 'culturale',
    voivodeshipIds: ['piccola-polonia'],
    linkedPlaceIds: ['kalwaria-zebrzydowska'],
    reason:
      'Paesaggio culturale sacro del XVII secolo conservato nella sua fisionomia originaria sul modello dei Sacri Monti e della topografia gerosolimitana.',
    description:
      'Integra la Basilica e il monastero bernardino con quarantadue cappelle immerse nei boschi precarpatici percorse da secoli di pellegrinaggi.',
  },
  {
    id: 'unesco-chiese-pace',
    officialNameIt: 'Chiese della Pace a Jawor e Świdnica',
    officialNamePl: 'Kościoły Pokoju w Jaworze i Świdnicy',
    officialNameEn: 'Churches of Peace in Jawor and Świdnica',
    year: 2001,
    kind: 'culturale',
    voivodeshipIds: ['bassa-slesia'],
    linkedPlaceIds: ['swidnica-chiesa-pace'],
    reason:
      'I più grandi edifici religiosi a graticcio (legno, paglia e argilla) d’Europa, eretti nel XVII secolo dopo la Pace di Vestfalia come monumenti alla tolleranza.',
    description:
      'Uniscono alla modestia obbligatoria dei materiali esterni una straordinaria ricchezza pittorica e scultorea barocca negli interni a gallerie sovrapposte.',
  },
  {
    id: 'unesco-chiese-legno-malopolska',
    officialNameIt: 'Chiese in legno della Piccola Polonia meridionale',
    officialNamePl: 'Drewniane kościoły południowej Małopolski',
    officialNameEn: 'Wooden Churches of Southern Małopolska',
    year: 2003,
    kind: 'culturale',
    voivodeshipIds: ['piccola-polonia', 'precarpazia'],
    linkedPlaceIds: ['malopolska-chiese-legno'],
    reason:
      'Sei chiese cattoliche rurali dei secoli XV-XVI (Binarowa, Blizne, Dębno, Haczów, Lipnica Murowana e Sękowa) costruite interamente con tronchi a incastro.',
    description:
      'Testimoniano la traduzione rurale del gotico in pietra in legno d’abete e larice e custodiscono rarissime policromie medievali a tempera.',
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
    linkedPlaceIds: ['muzakow-parco-unesco'],
    reason:
      'Creato tra il 1815 e il 1844 dal principe Hermann von Pückler-Muskau lungo la valle del Neisse, ha inaugurato la moderna architettura paesaggistica integrata nel territorio.',
    description:
      'Oltre 700 ettari di quinte alberate, prati e ponti pedonali sul fiume di confine gestiti unitariamente dai due Paesi.',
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
      'La grande cupola a nervature da 65 metri di diametro aprì la strada alle grandi strutture civiche contemporanee.',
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
      'Riunisce in Polonia le chiese di Radruż, Chotyniec, Smolnik, Turzańsk, Powroźnik, Owczary, Kwiatoń e Brunary.',
  },
  {
    id: 'unesco-tarnowskie-gory',
    officialNameIt: 'Miniera di piombo, argento e zinco di Tarnowskie Góry e sistema di gestione idrica',
    officialNamePl: 'Kopalnia rud ołowiu, srebra i cynku wraz z systemem gospodarowania wodami podziemnymi w Tarnowskich Górach',
    officialNameEn: 'Tarnowskie Góry Lead-Silver-Zinc Mine and its Underground Water Management System',
    year: 2017,
    kind: 'culturale',
    voivodeshipIds: ['slesia'],
    linkedPlaceIds: ['tarnowskie-gory-miniere'],
    reason:
      'Esempio straordinario dal XVI al XX secolo di integrazione tra drenaggio minerario sotterraneo e approvvigionamento idrico potabile urbano.',
    description:
      'Comprende gallerie navigabili sotterranee, stazioni di pompaggio storiche e il sistema della Galleria della Trota Nera.',
  },
  {
    id: 'unesco-krzemionki',
    officialNameIt: 'Regione mineraria preistorica di selce rigata di Krzemionki',
    officialNamePl: 'Krzemionkowski region prahistorycznego górnictwa krzemienia pasiastego',
    officialNameEn: 'Krzemionki Prehistoric Striped Flint Mining Region',
    year: 2019,
    kind: 'culturale',
    voivodeshipIds: ['santacroce'],
    linkedPlaceIds: ['krzemionki-miniere'],
    reason:
      'Il più vasto e integro sistema minerario preistorico del Neolitico ed Età del Bronzo (3900–1600 a.C.) conservato in Europa.',
    description:
      'Oltre 4.000 pozzi e camere sotterranee scavate nella roccia calcarea per estrarre la pregiata selce rigata impiegata nella fabbricazione di asce rituali e da lavoro.',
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
    linkedPlaceIds: ['bieszczady-parco'],
    reason:
      'Documenta l’espansione ecologica post-glaciale del faggio europeo (Fagus sylvatica) attraverso foreste montane intatte.',
    description:
      'In Polonia tutela i nuclei forestali primari attorno a Połonina Wetlińska, Smerek, Terebowiec e Wołosate nel Parco Nazionale dei Bieszczady.',
  },
];
