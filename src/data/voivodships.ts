import { Voivodeship } from '../types/guide';

export const VOIVODESHIPS: Voivodeship[] = [
  {
    id: 'bassa-slesia',
    nameIt: 'Bassa Slesia',
    namePl: 'Dolnośląskie',
    capital: 'Breslavia (Wrocław)',
    areaKm2: 19947,
    summary:
      'Terra di confine tra Polonia, Boemia e Germania, ricca di castelli, palazzi nobiliari, chiese protestanti in legno UNESCO e architetture moderniste lungo il bacino dell’Oder e i Monti Sudeti.',
    geographyAndHistory: [
      'La Bassa Slesia occupa la parte sud-occidentale della Polonia, estendendosi dalla fertile pianura attraversata dal fiume Oder (Odra) fino alle dorsali granitiche e arenacee dei Monti Sudeti, al confine con la Repubblica Ceca e la Germania.',
      'Crocevia storico dell’Europa centrale, appartenne nel Medioevo ai duchi della dinastia polacca dei Piast, passò poi sotto la Corona di Boemia, gli Asburgo d’Austria e infine la Prussia dal 1742. Nel 1945 tornò a far parte della Polonia, vivendo un profondo ricambio demografico e culturale.',
      'Questa stratificazione secolare è visibile nell’eccezionale densità di castelli medievali e residenze aristocratiche della Valle di Jelenia Góra, nelle architetture gotiche in mattoni di Breslavia e nelle singolari Chiese della Pace luterane costruite nel Seicento con legno, argilla e paglia.'
    ],
    territoryFeatures: [
      'Pianura Slesiana solcata dal fiume Oder e dai suoi numerosi affluenti.',
      'Catena dei Sudeti occidentali e centrali, con il massiccio dei Monti dei Giganti (Karkonosze) che culmina nello Śnieżka (1.603 m).',
      'Labirinti rocciosi di arenaria dei Monti Tavola (Góry Stołowe) e conche termali storiche (Kłodzko, Cieplice, Polanica-Zdrój).'
    ],
    mainCities: ['breslavia', 'swidnica', 'walbrzych', 'jelenia-gora'],
    historicTowns: [
      { nameIt: 'Bolesławiec', namePl: 'Bolesławiec', note: 'Celebre centro storico della ceramica decorata a timbro e antiche mura medievali.' },
      { nameIt: 'Kłodzko', namePl: 'Kłodzko', note: 'Cittadina storica dominata dalla grande fortezza prussiana e dal ponte gotico su pietra.' },
      { nameIt: 'Legnica', namePl: 'Legnica', note: 'Città dei Piast slesiani, teatro della battaglia contro i Mongoli del 1241.' },
      { nameIt: 'Lubiąż', namePl: 'Lubiąż', note: 'Sede di uno dei più vasti complessi abbaziali cistercensi barocchi d’Europa.' }
    ],
    castlesAndPalaces: [
      'Castello di Książ presso Wałbrzych, terzo castello più grande della Polonia.',
      'Castello di Czocha su sperone granitico sopra il lago di Leśna.',
      'Palazzi e giardini storici della Valle di Jelenia Góra (Wojanów, Łomnica, Karpniki).'
    ],
    churchesAndSanctuaries: [
      'Cattedrale di San Giovanni Battista su Ostrów Tumski a Breslavia.',
      'Chiese della Pace di Świdnica e di Jawor (Patrimonio UNESCO).',
      'Basilica dell’Abbazia Cistercense di Krzeszów, capolavoro del barocco slesiano.'
    ],
    museumsAndCulture: [
      'Panorama della Battaglia di Racławice e Museo Nazionale di Breslavia.',
      'Aula Leopoldina dell’Università di Breslavia.',
      'Vecchia Miniera (Stara Kopalnia) — Centro di Scienza e Arte a Wałbrzych.'
    ],
    unescoIds: ['unesco-chiese-pace', 'unesco-hala-stulecia'],
    naturalParksAndReserves: [
      'Parco Nazionale dei Monti dei Giganti (Karkonoski Park Narodowy).',
      'Parco Nazionale dei Monti Tavola (Park Narodowy Gór Stołowych).',
      'Parco Paesaggistico della Valle del Barycz, fondamentale area ornitologica degli stagni di Milicz.'
    ],
    landscapes: 'Dai grandi parchi fluviali dell’Oder e le zone umide del Barycz alle creste alpine dei Karkonosze e alle formazioni rocciose di Szczeliniec Wielki.',
    traditionsGastronomy: [
      'Tradizione della ceramica smaltata bianco-blu di Bolesławiec.',
      'Cucina di incontro tra eredità slesiana, galiziana e dei territori orientali (Kresy), portata dai coloni del dopoguerra: kluski śląskie, zuppa żurek e dolci di pasticceria viennese-boema.',
      'Vigneti storici delle colline attorno a Trzebnica e Środa Śląska.'
    ],
    recommendedItineraryIds: ['it-citta-storiche', 'it-unesco', 'it-montagne']
  },
  {
    id: 'piccola-polonia',
    nameIt: 'Piccola Polonia',
    namePl: 'Małopolskie',
    capital: 'Cracovia (Kraków)',
    areaKm2: 15183,
    summary:
      'Cuore storico, intellettuale e spirituale della Polonia: custodisce l’antica capitale reale di Cracovia, le miniere di sale di Wieliczka e Bochnia, i Monti Tatra e i luoghi della memoria del Novecento.',
    geographyAndHistory: [
      'La Piccola Polonia si estende nella fascia meridionale del Paese, dall’altopiano calcareo di Cracovia-Częstochowa, attraversato dall’alta valle della Vistola, fino alle vette granitiche dei Monti Tatra al confine slovacco.',
      'Dalla metà dell’XI secolo alla fine del XVI secolo fu il baricentro politico del Regno di Polonia, con Cracovia capitale dei Piast e degli Jagelloni e sede dell’Università Jagellonica fondata nel 1364. Anche dopo il trasferimento della corte a Varsavia, il Wawel rimase il luogo delle incoronazioni e delle sepolture reali.',
      'Nel XIX secolo, durante le spartizioni, la regione entrò nella Galizia austriaca, godendo di una maggiore autonomia linguistica e culturale rispetto alle zone russa e prussiana, che favorì la fioritura artistica della Giovane Polonia.'
    ],
    territoryFeatures: [
      'Alta valle della Vistola e Giura di Cracovia-Częstochowa con falesie calcaree e grotte.',
      'Colline dei Beschidi occidentali e massicci calcarei dei Pieniny solcati dalla gola del Dunajec.',
      'Alta montagna alpina nei Monti Tatra, con il picco Rysy (2.499 m, vetta più alta della Polonia).'
    ],
    mainCities: ['cracovia', 'zakopane', 'wieliczka', 'oswiecim', 'tarnow'],
    historicTowns: [
      { nameIt: 'Biecz', namePl: 'Biecz', note: 'Antica città regia medievale soprannominata per le sue mura e il municipio la "piccola Cracovia".' },
      { nameIt: 'Lanckorona', namePl: 'Lanckorona', note: 'Borgo ottocentesco con case lignee tradizionali arroccate sotto le rovine del castello.' },
      { nameIt: 'Zalipie', namePl: 'Zalipie', note: 'Villaggio celebre per le case contadine interamente decorate a mano con motivi floreali.' },
      { nameIt: 'Nowy Sącz', namePl: 'Nowy Sącz', note: 'Storica città ai piedi dei Beschidi con il grande museo etnografico all’aperto Sądecki Park Etnograficzny.' }
    ],
    castlesAndPalaces: [
      'Castello Reale del Wawel a Cracovia.',
      'Castelli del Sentiero dei Nidi d’Aquila (Pieskowa Skała, Rabsztyn, Tenczyn).',
      'Castello di Niedzica sul lago di Czorsztyn e rovine di Czorsztyn nei Pieniny.'
    ],
    churchesAndSanctuaries: [
      'Cattedrale del Wawel e Basilica di Santa Maria a Cracovia.',
      'Santuario e complesso paesaggistico manierista di Kalwaria Zebrzydowska (UNESCO).',
      'Chiese gotiche in legno di Dębno Podhalańskie, Binarowa, Lipnica Murowana e Sękowa (UNESCO).'
    ],
    museumsAndCulture: [
      'Museo Nazionale di Cracovia e Collezione dei Principi Czartoryski.',
      'Museo Statale di Auschwitz-Birkenau a Oświęcim.',
      'Collegium Maius dell’Università Jagellonica.'
    ],
    unescoIds: [
      'unesco-cracovia',
      'unesco-wieliczka',
      'unesco-auschwitz',
      'unesco-kalwaria',
      'unesco-chiese-legno-malopolska',
      'unesco-tserkvas'
    ],
    naturalParksAndReserves: [
      'Parco Nazionale dei Tatra (Tatrzański Park Narodowy).',
      'Parco Nazionale di Ojców (Ojcowski Park Narodowy).',
      'Parco Nazionale dei Pieniny e Parco Nazionale di Babia Góra.'
    ],
    landscapes: 'Straordinaria varietà verticale: valli carsiche con torrioni calcarei, gole fluviali come quella del Dunajec e ambiente d’alta quota glaciale nei Tatra.',
    traditionsGastronomy: [
      'Cultura pastorale dei montanari Górale nella regione di Podhale, con musica d’archi tradizionale e architettura in legno dello stile di Zakopane.',
      'Formaggio affumicato di pecora Oscypek (DOP), obwarzanek krakowski (IGP), zuppa kwaśnica dei monti e maczanka po krakowsku.'
    ],
    recommendedItineraryIds: ['it-citta-storiche', 'it-unesco', 'it-montagne', 'it-memoria']
  },
  {
    id: 'masovia',
    nameIt: 'Masovia',
    namePl: 'Mazowieckie',
    capital: 'Varsavia (Warszawa)',
    areaKm2: 35558,
    summary:
      'Il più esteso voivodato della Polonia, centrato attorno a Varsavia e al corso medio della Vistola, dove la storia della capitale ricostruita convive con grandi foreste planiziali, palazzi barocchi e la memoria di Fryderyk Chopin.',
    geographyAndHistory: [
      'Situata nella pianura centrale polacca, la Masovia è attraversata da sud a nord dalla Vistola, che qui riceve il Narew e il Bug formando vaste aree golenali e boschi planiziali.',
      'Ducato autonomo fino al 1526, la Masovia divenne il centro dello Stato polacco-lituano quando tra il 1596 e il 1611 re Sigismondo III Vasa trasferì la corte reale da Cracovia a Varsavia, posizione più baricentrica rispetto a Vilnius e al Baltico.',
      'Teatro di snodi drammatici nel Novecento — dalla battaglia della Vistola del 1920 alle due insurrezioni di Varsavia del 1943 (Ghetto) e del 1944 — la regione custodisce oggi la ricostruzione esemplare della Città Vecchia della capitale accanto a residenze signorili e piccoli borghi rurali.'
    ],
    territoryFeatures: [
      'Ampia pianura glaciale con terrazzi alluvionali lungo la Vistola.',
      'Dune continentali boscose e zone paludose del Parco Nazionale di Kampinos, alle porte di Varsavia.',
      'Valli fluviali meandriformi del Bug e del Narew nella Masovia orientale.'
    ],
    mainCities: ['varsavia', 'plock', 'zelazowa-wola'],
    historicTowns: [
      { nameIt: 'Pułtusk', namePl: 'Pułtusk', note: 'Nota per la piazza del mercato più lunga d’Europa e il castello vescovile su un’isola del Narew.' },
      { nameIt: 'Czersk', namePl: 'Czersk', note: 'Suggestive rovine del castello gotico dei Duchi di Masovia sulla scarpata della Vistola.' },
      { nameIt: 'Szydłowiec', namePl: 'Szydłowiec', note: 'Cittadina rinascimentale con castello su isola e municipio tardogotico-rinascimentale.' }
    ],
    castlesAndPalaces: [
      'Castello Reale di Varsavia e Palazzo sull’Acqua nel Parco Łazienki.',
      'Palazzo barocco di Wilanów, residenza estiva di re Giovanni III Sobieski.',
      'Castello di Liw e palazzo neoclassico di Opinogóra.'
    ],
    churchesAndSanctuaries: [
      'Cattedrale di San Giovanni Battista a Varsavia e Chiesa di Santa Croce (che custodisce l’urna con il cuore di Chopin).',
      'Cattedrale romanico-rinascimentale di Płock sulla collina di Tumskie.',
      'Santuario di Niepokalanów.'
    ],
    museumsAndCulture: [
      'Museo POLIN di Storia degli Ebrei Polacchi.',
      'Museo dell’Insurrezione di Varsavia e Museo Nazionale.',
      'Casa natale di Fryderyk Chopin a Żelazowa Wola e Museo Fryderyk Chopin a Varsavia.'
    ],
    unescoIds: ['unesco-varsavia'],
    naturalParksAndReserves: [
      'Parco Nazionale di Kampinos (Kampinoski Park Narodowy), Riserva della Biosfera UNESCO.',
      'Parco Paesaggistico del Bug e Parco Paesaggistico della Valle del Narew.'
    ],
    landscapes: 'Orizzonti ampi della pianura centrale, boschi di pini e ontani su antiche dune sabbiose, argini naturali di una delle ultime grandi vie fluviali non canalizzate d’Europa.',
    traditionsGastronomy: [
      'Cultura popolare del Kurpie nella Masovia settentrionale, celebre per i ritagli di carta (wycinanki) e le palme pasquali.',
      'Cucina varsaviana tradizionale: zuppa flaki po warszawsku, pyzy con carne, anatra arrosto alle mele e ciambelle pączki ripiene di confettura di rose.'
    ],
    recommendedItineraryIds: ['it-citta-storiche', 'it-ebraica', 'it-memoria']
  },
  {
    id: 'pomerania',
    nameIt: 'Pomerania',
    namePl: 'Pomorskie',
    capital: 'Danzica (Gdańsk)',
    areaKm2: 18310,
    summary:
      'Affacciata sul Mar Baltico, unisce l’epopea anseatica e novecentesca della Tripla Città (Danzica-Sopot-Gdynia), la maestosa fortezza teutonica di Malbork e le spettacolari dune mobili della costa.',
    geographyAndHistory: [
      'La Pomerania occupa la parte centro-settentrionale della costa baltica polacca, comprendendo il Golfo di Danzica, la Penisola di Hel, il delta della Vistola (Żuławy) e il territorio collinare morenico della Casciubia.',
      'Danzica fu per secoli il principale porto del grano polacco e membro influente della Lega Anseatica, sviluppando un’architettura mercantile raffinata. Nel 1939 a Westerplatte e alla Posta Polacca di Danzica risuonarono i primi colpi della Seconda guerra mondiale; nel 1980 ai Cantieri Navali nacque il movimento Solidarność.',
      'All’interno, lungo il Nogat, i Cavalieri Teutonici eressero tra XIII e XIV secolo a Malbork il più vasto complesso fortificato in mattoni del mondo medievale.'
    ],
    territoryFeatures: [
      'Coste sabbiose con cordoni litoranei e lagune costiere (Łebsko, Gardno).',
      'Altopiano morenico della Casciubia costellato di oltre 500 laghi glaciali ("Svizzera Casciuba").',
      'Delta fertile di Żuławy Wiślane con argini e tipiche case a graticcio con porticato.'
    ],
    mainCities: ['danzica', 'malbork', 'sopot-gdynia', 'leba-slowinski'],
    historicTowns: [
      { nameIt: 'Pelplin', namePl: 'Pelplin', note: 'Sede di una monumentale cattedrale cistercense gotica e di un esemplare originale della Bibbia di Gutenberg nel Museo Diocesano.' },
      { nameIt: 'Gniew', namePl: 'Gniew', note: 'Borgo sulla Vistola dominato dal castello quadrilatero teutonico.' },
      { nameIt: 'Hel', namePl: 'Hel', note: 'Estremità dell’omonima penisola sabbiosa lunga 35 km, con antico villaggio di pescatori e focaio.' }
    ],
    castlesAndPalaces: [
      'Castello dell’Ordine Teutonico di Malbork (Patrimonio UNESCO).',
      'Castelli teutonici di Bytów, Gniew e Kwidzyn (con il celebre dansker su arcate).',
      'Palazzo degli Abati a Oliwa.'
    ],
    churchesAndSanctuaries: [
      'Basilica di Santa Maria a Danzica, una delle maggiori chiese in mattoni d’Europa.',
      'Cattedrale di Oliwa, celebre per l’organo monumentale rococò con figure mobili.',
      'Santuario mariano di Sianowo nel cuore della Casciubia.'
    ],
    museumsAndCulture: [
      'Centro Europeo Solidarność e Museo della Seconda Guerra Mondiale a Danzica.',
      'Museo dell’Ambra nel Grande Mulino di Danzica.',
      'Museo dell’Emigrazione nell’ex Stazione Marittima di Gdynia.'
    ],
    unescoIds: ['unesco-malbork'],
    naturalParksAndReserves: [
      'Parco Nazionale di Słowiński (Słowiński Park Narodowy), noto per le dune mobili alte oltre 30 metri.',
      'Parco Nazionale dei Boschi di Tuchola (Bory Tucholskie), tra i più vasti complessi forestali del Nord.',
      'Parco Paesaggistico Costiero e Penisola di Hel.'
    ],
    landscapes: 'Spiagge baltiche ventose, falesie di argilla a Orłowo, deserti di sabbia bianca in movimento tra mare e laghi, e foreste di pini punteggiate di laghi blu in Casciubia.',
    traditionsGastronomy: [
      'Identità linguistica e culturale dei Casciubi (lingua regionale riconosciuta in Polonia, ricami policromi e ceramica di Chmielno).',
      'Lavorazione artistica dell’ambra baltica (oro del Nord).',
      'Pesce baltico affumicato e marinato (aringa śledź, passera, merluzzo), oca alla pomeranica e zuppe di frutta o pesce.'
    ],
    recommendedItineraryIds: ['it-costa-baltica', 'it-medievale', 'it-memoria', 'it-unesco']
  },
  {
    id: 'grande-polonia',
    nameIt: 'Grande Polonia',
    namePl: 'Wielkopolskie',
    capital: 'Poznań',
    areaKm2: 29826,
    summary:
      'Culla dello Stato polacco e della dinastia dei Piast tra Poznań, Gniezno e il lago di Lednica, oggi regione di fiorenti città commerciali, antichi insediamenti protostorici e palazzi residenziali.',
    geographyAndHistory: [
      'La Grande Polonia occupa il settore centro-occidentale della Polonia lungo i fiumi Warta e Noteć. Il paesaggio è caratterizzato da pianure dolcemente ondulate modellate dall’ultima glaciazione e solcate da valli glaciali ricche di laghi.',
      'Qui, nel X secolo, sotto i duchi Mieszko I e Boleslao I il Coraggioso, nacque il nucleo del futuro Regno di Polonia: nel 966 ebbe luogo il Battesimo della Polonia e nel 1000 a Gniezno fu istituito il primo arcivescovado polacco.',
      'Nel XIX secolo, inclusa nel Regno di Prussia, la regione divenne simbolo del cosiddetto "lavoro organico" polacco e fu protagonista dell’Insurrezione della Grande Polonia del 1918-1919, unica sollevazione armata coronata da pieno successo.'
    ],
    territoryFeatures: [
      'Valli fluviali della Warta e del Noteć con prati alluvionali.',
      'Altopiani lacustri di Gniezno e Leszno.',
      'Querce monumentali secolari lungo il parco di Rogalin.'
    ],
    mainCities: ['poznan', 'gniezno'],
    historicTowns: [
      { nameIt: 'Kórnik', namePl: 'Kórnik', note: 'Cittadina celebre per il castello neogotico circondato da fossato e per l’antico arboreto botanico.' },
      { nameIt: 'Kalisz', namePl: 'Kalisz', note: 'Considerata una delle città più antiche della Polonia, citata forse già da Tolomeo come Calisia.' },
      { nameIt: 'Wolsztyn', namePl: 'Wolsztyn', note: 'Custodisce uno degli ultimi depositi ferroviari al mondo con locomotive a vapore in servizio regolare.' }
    ],
    castlesAndPalaces: [
      'Palazzo barocco-rococò di Rogalin e parco delle querce millenarie.',
      'Castello di Kórnik con la storica biblioteca della Fondazione Zakłady Kórnickie.',
      'Castello di Gołuchów in stile rinascimentale francese.'
    ],
    churchesAndSanctuaries: [
      'Cattedrale di San Pietro e Paolo su Ostrów Tumski a Poznań.',
      'Cattedrale primaziale dell’Assunta a Gniezno, con le Porte bronzee romaniche del XII secolo.',
      'Santuario di Licheń Stary, una delle chiese contemporanee più vaste d’Europa.'
    ],
    museumsAndCulture: [
      'Museo Storico delle Origini dello Stato Polacco a Gniezno e Porta di Poznań (Brama Poznania).',
      'Riserva Archeologica di Ostrów Lednicki.',
      'Museo Nazionale di Poznań con la galleria di pittura polacca.'
    ],
    unescoIds: [],
    naturalParksAndReserves: [
      'Parco Nazionale della Grande Polonia (Wielkopolski Park Narodowy).',
      'Parco Paesaggistico di Rogalin e Parco Paesaggistico di Lednica.'
    ],
    landscapes: 'Campagne ordinate, filari di salici, boschi misti di querce e pini attorno a laghi allungati di origine glaciale.',
    traditionsGastronomy: [
      'Il "Rogal świętomarciński" (cornetto di San Martino IGP) ripieno di papavero bianco, noci e mandorle, preparato l’11 novembre.',
      'Pyry z gzikiem (patate con crema di formaggio fresco ed erba cipollina) e anatra arrosto alla polacca con gnocchi drożdżowe.'
    ],
    recommendedItineraryIds: ['it-citta-storiche', 'it-medievale']
  },
  {
    id: 'cuiavia-pomerania',
    nameIt: 'Cuiavia-Pomerania',
    namePl: 'Kujawsko-Pomorskie',
    capital: 'Bydgoszcz e Toruń',
    areaKm2: 17972,
    summary:
      'Regione divisa da antiche terre e grandi fiumi, celebre per la città medievale gotica di Toruń patria di Copernico, la rete fluviale e dei canali di Bydgoszcz, i villaggi preistorici di Biskupin e le storiche terme di Ciechocinek.',
    geographyAndHistory: [
      'Situata nella Polonia centro-settentrionale lungo la grande ansa della Vistola che qui svolta verso nord in direzione del Baltico, la regione unisce le terre storiche della Cuiavia, della Terra di Chełmno e del margine meridionale della Pomerania.',
      'Toruń, fondata dall’Ordine Teutonico nel 1233, fu una delle più ricche città della Lega Anseatica e nel 1473 vi nacque l’astronomo Niccolò Copernico. Nel 1466 vi fu firmata la Seconda Pace di Toruń che restituì la Pomerania di Danzica alla Corona polacca.',
      'Il voivodato condivide il ruolo di capoluogo tra Bydgoszcz (sede del voivoda) e Toruń (sede del maresciallo regionale).'
    ],
    territoryFeatures: [
      'Grande valle glaciale Toruń-Eberswalde percorsa dalla Vistola e dal fiume Brda.',
      'Paesaggi lacustri del distretto di Brodnica e dei Boschi di Tuchola.',
      'Giacimenti salini naturali utilizzati fin dall’Ottocento nelle terme di Ciechocinek e Inowrocław.'
    ],
    mainCities: ['torun', 'bydgoszcz', 'biskupin'],
    historicTowns: [
      { nameIt: 'Chełmno', namePl: 'Chełmno', note: 'Cittadina medievale perfettamente conservata su un’altura sopra la Vistola, con mura pressoché intatte e municipio rinascimentale.' },
      { nameIt: 'Ciechocinek', namePl: 'Ciechocinek', note: 'Celebre località termale ottocentesca nota per le imponenti torri di graduazione saline in legno (tężnie).' },
      { nameIt: 'Golub-Dobrzyń', namePl: 'Golub-Dobrzyń', note: 'Sede di un importante castello teutonico-rinascimentale con attico cinquecentesco e sede di tornei cavallereschi.' },
      { nameIt: 'Grudziądz', namePl: 'Grudziądz', note: 'Inconfondibile frontone lungo la Vistola formato da ventisei imponenti granai fortificati in mattoni rossi.' }
    ],
    castlesAndPalaces: [
      'Rovine del Castello Teutonico di Toruń e castelli di Golub, Radzyń Chełmiński e Świecie.',
      'Palazzo di Ostromecko affacciato sulla valle della Vistola.'
    ],
    churchesAndSanctuaries: [
      'Cattedrale dei Santi Giovanni e Chiesa di San Giacomo a Toruń.',
      'Chiesa romanica di San Procopio a Strzelno, con rare colonne scolpite medievali.'
    ],
    museumsAndCulture: [
      'Casa di Niccolò Copernico e Museo Vivente del Pan di Zenzero a Toruń.',
      'Museo Archeologico di Biskupin, ricostruzione di un abitato fortificato dell’età del ferro (cultura lusaziana).',
      'Isola dei Mulini (Wyspa Młyńska) e Museo del Sapone e della Storia dello Sporco a Bydgoszcz.'
    ],
    unescoIds: ['unesco-torun'],
    naturalParksAndReserves: [
      'Parco Paesaggistico della Bassa Vistola.',
      'Parco Paesaggistico di Brodnica e Boschi di Tuchola.'
    ],
    landscapes: 'Rive sabbiose e boschive della Vistola, canali navigabili storici tra Brda e Noteć, colline lacustri di Pałuki.',
    traditionsGastronomy: [
      'Toruńskie pierniki: il tradizionale pan di zenzero speziato prodotto fin dal XIV secolo con stampi lignei intagliati.',
      'Oca della Cuiavia (gęsina), particolarmente celebrata a novembre, e specialità da forno locali.'
    ],
    recommendedItineraryIds: ['it-medievale', 'it-unesco', 'it-arte-architettura']
  },
  {
    id: 'varmia-masuria',
    nameIt: 'Varmia-Masuria',
    namePl: 'Warmińsko-Mazurskie',
    capital: 'Olsztyn',
    areaKm2: 24173,
    summary:
      'La "Terra dei Mille Laghi": un paesaggio anfibio di oltre duemila specchi d’acqua glaciali, canali navigabili, castelli vescovili in mattoni rossi e memorie copernicane tra la Varmia cattolica e la Masuria storica.',
    geographyAndHistory: [
      'Estesa nel nord-est della Polonia al confine con l’enclave russa di Kaliningrad e la Lituania, la regione comprende la storica Varmia (principato vescovile autonomo legato alla Corona polacca fino al 1772) e la Masuria (ex Prussia orientale).',
      'Qui Niccolò Copernico visse e lavorò per quasi quarant’anni come amministratore capitolare e astronomo tra Lidzbark Warmiński, Olsztyn e Frombork, elaborando la teoria eliocentrica.',
      'Nel Novecento le foreste della Masuria ospitarono il complesso bunker della "Tana del Lupo" (Wilczy Szaniec) presso Kętrzyn, quartier generale di Hitler tra il 1941 e il 1944.'
    ],
    territoryFeatures: [
      'Oltre 2.600 laghi post-glaciali collegati da fiumi e canali navigabili (Tra cui Śniardwy, il più grande lago della Polonia, e Mamry).',
      'Vaste foreste boreali e miste (Foresta di Pisz, Foresta di Borecka con bisonti europei).',
      'Ingegneria idraulica storica unica del Canale di Elbląg, con scivoli su rotaia per superare i dislivelli.'
    ],
    mainCities: ['olsztyn', 'masuria-laghi', 'frombork'],
    historicTowns: [
      { nameIt: 'Lidzbark Warmiński', namePl: 'Lidzbark Warmiński', note: 'Antica sede dei vescovi di Varmia con magnifico castello gotico in mattoni.' },
      { nameIt: 'Reszel', namePl: 'Reszel', note: 'Borgo medievale intatto con ponte gotico, chiesa e castello vescovile.' },
      { nameIt: 'Mikołajki', namePl: 'Mikołajki', note: 'Principale centro della vela e della navigazione interna sul circuito dei Grandi Laghi.' }
    ],
    castlesAndPalaces: [
      'Castello del Capitolo di Varmia a Olsztyn (dove è conservata la tavola astronomica originale di Copernico).',
      'Castello dei Vescovi di Varmia a Lidzbark Warmiński e castello di Nidzica.'
    ],
    churchesAndSanctuaries: [
      'Collina della Cattedrale di Frombork, dove è sepolto Niccolò Copernico.',
      'Santuario barocco di Święta Lipka, celebre per il grandioso organo seicentesco con sculture mobili.'
    ],
    museumsAndCulture: [
      'Museo della Varmia e Masuria a Olsztyn e Museo di Niccolò Copernico a Frombork.',
      'Museo della Battaglia di Grunwald (1410) a Stębark.',
      'Sito storico di Wilczy Szaniec (Tana del Lupo) a Gierłoż.'
    ],
    unescoIds: [],
    naturalParksAndReserves: [
      'Parco Paesaggistico della Masuria (Mazurski Park Krajobrazowy).',
      'Riserva del Lago Łuknajno (Riserva della Biosfera UNESCO per i cigni reali).',
      'Riserva delle cicogne bianche di Żywkowo lungo il confine settentrionale.'
    ],
    landscapes: 'Specchi d’acqua limpidi bordati di canneti, canali ombrosi sotto volte di querce e ontani, boschi silenziosi popolati da aquile di mare, gru e castori.',
    traditionsGastronomy: [
      'Pesce d’acqua dolce (lavarello sieja, lucioperca sandacz, anguilla affumicata).',
      'Kartacze (grossi gnocchi di patate ripieni di carne), babka ziemniaczana (sformato di patate al forno) e sękacz (torta allo spiedo a forma di tronco).'
    ],
    recommendedItineraryIds: ['it-masuria', 'it-natura-parchi', 'it-medievale']
  },
  {
    id: 'podlachia',
    nameIt: 'Podlachia',
    namePl: 'Podlaskie',
    capital: 'Białystok',
    areaKm2: 20187,
    summary:
      'Mosaico unico di natura primordiale e convivenza multiconfessionale lungo la frontiera orientale: ospita l’ultima foresta vergine di pianura d’Europa a Białowieża, le paludi della Biebrza, comunità ortodosse, cattoliche, tatare ed eredità ebraiche.',
    geographyAndHistory: [
      'La Podlachia occupa il nord-est della Polonia al confine con la Lituania e la Bielorussia. Terra di foreste secolari e ampie valli paludose, ha sempre avuto una spiccata identità di frontiera tra il mondo polacco-lituano e le terre rutene.',
      'Per secoli vi hanno convissuto polacchi cattolici, bielorussi ortodossi, comunità ebraiche di shtetl (come a Tykocin), Vecchi Credenti russi e persino Tatari di Lipka insediati nel XVII secolo da re Giovanni III Sobieski.',
      'A Białystok nacque nel 1859 Ludwik Zamenhof, ideatore della lingua ausiliaria Esperanto, proprio dall’osservazione della pluralità linguistica della città.'
    ],
    territoryFeatures: [
      'Foresta primordiale di Białowieża (Puszcza Białowieska), Patrimonio UNESCO transnazionale.',
      'Vasto bacino torboso della valle della Biebrza e del corso anastomosato del Narew ("Amazzonia polacca").',
      'Laghi glaciali profondi della regione di Suwałki (Hańcza, il lago più profondo della Polonia con 108,5 m).'
    ],
    mainCities: ['bialystok', 'bialowieza', 'biebrza', 'tykocin'],
    historicTowns: [
      { nameIt: 'Supraśl', namePl: 'Supraśl', note: 'Cittadina termale nel bosco di Knyszyn, celebre per il monastero ortodosso e il Museo delle Icone.' },
      { nameIt: 'Kruszyniany', namePl: 'Kruszyniany', note: 'Villaggio tataro storico con moschea in legno del XVIII secolo e cimitero musulmano mizar.' },
      { nameIt: 'Drohiczyn', namePl: 'Drohiczyn', note: 'Antica capitale storica della Podlachia su un’alta ansa del fiume Bug.' }
    ],
    castlesAndPalaces: [
      'Palazzo Branicki a Białystok ("Versailles della Podlachia"), con grandi giardini barocchi.',
      'Castello ricostruito di Tykocin lungo il fiume Narew.'
    ],
    churchesAndSanctuaries: [
      'Monastero ortodosso dell’Annunciazione a Supraśl.',
      'Monte Santo di Grabarka (Święta Góra Grabarka), principale santuario ortodosso della Polonia circondato da migliaia di croci votive.',
      'Grande Sinagoga barocca di Tykocin (1642).'
    ],
    museumsAndCulture: [
      'Museo delle Icone a Supraśl e Museo Storico di Białystok.',
      'Centro Ludwik Zamenhof a Białystok.',
      'Museo Ebraico nella Sinagoga di Tykocin.'
    ],
    unescoIds: ['unesco-bialowieza'],
    naturalParksAndReserves: [
      'Parco Nazionale di Białowieża (Białowieski Park Narodowy), regno del bisonte europeo (żubr).',
      'Parco Nazionale della Biebrza (il più grande parco nazionale della Polonia).',
      'Parco Nazionale del Narew e Parco Nazionale di Wigry.'
    ],
    landscapes: 'Foreste primarie con alberi monumentali e legno morto naturale, immense praterie umide di carici e canneti, laghi collinari di Suwałki e villaggi con case in legno dipinte di azzurro e ocra ("Terra delle Persiane Aperte").',
    traditionsGastronomy: [
      'Cucina di confine polacco-lituano-bielorussa-tatara: pierekaczewnik (ricca sfoglia arrotolata tatara IGP), kiszka ziemniaczana e babka di patate cotte al forno.',
      'Tradizione dolce del sękacz (torta a forma di tronco cotta lentamente sullo spiedo rotante) e marcinek hajnowski a decine di sottili strati di sfoglia e panna.',
      'Mieli boschivi della Foresta di Białowieża e di Knyszyn, formaggi contadini koryciński alle erbe e distillati di erbe della zona di Hajnówka.'
    ],
    recommendedItineraryIds: ['it-natura-parchi', 'it-ebraica', 'it-unesco']
  },
  {
    id: 'lublino',
    nameIt: 'Lublino',
    namePl: 'Lubelskie',
    capital: 'Lublino (Lublin)',
    areaKm2: 25122,
    summary:
      'Terra di grandi altopiani calcarei (Roztocze), architettura rinascimentale autoctona, città ideali come Zamość, memorie dell’Unione di Lublino del 1569 e testimonianze della Polonia ebraica e della Shoah.',
    geographyAndHistory: [
      'Il voivodato di Lublino si estende nella Polonia orientale tra la media Vistola a ovest e il fiume Bug al confine con Bielorussia e Ucraina a est.',
      'Nel 1569 a Lublino fu stipulata l’Unione che fuse il Regno di Polonia e il Granducato di Lituania nella Confederazione delle Due Nazioni. La posizione lungo le rotte commerciali tra Cracovia, Vilnius e Leopoli favorì la nascita di un singolare stile noto come "Rinascimento di Lublino" e la fondazione nel 1580 di Zamość, città ideale rinascimentale progettata dall’architetto padovano Bernardo Morando.',
      'La regione ospitava una vivacissima cultura ebraica prima della Seconda guerra mondiale, tragicamente distrutta nei campi di Majdanek, Bełżec e Sobibór.'
    ],
    territoryFeatures: [
      'Altopiano di Lublino solcato da profondi burroni di loess (wądwozy), particolarmente spettacolari attorno a Kazimierz Dolny.',
      'Dorsale boscosa del Roztocze verso sud-est.',
      'Polesie di Lublino a nord-est, con laghi e torbiere planiziali.'
    ],
    mainCities: ['lublino', 'zamosc', 'kazimierz-dolny'],
    historicTowns: [
      { nameIt: 'Nałęczów', namePl: 'Nałęczów', note: 'Elegante stazione termale ottocentesca cara agli scrittori polacchi Bolesław Prus e Stefan Żeromski.' },
      { nameIt: 'Chełm', namePl: 'Chełm', note: 'Nota per le straordinarie gallerie sotterranee scavate nella creta bianca sotto la città.' },
      { nameIt: 'Szczebrzeszyn', namePl: 'Szczebrzeszyn', note: 'Antica cittadina del Roztocze di tradizioni multietniche.' }
    ],
    castlesAndPalaces: [
      'Castello Reale di Lublino con la Cappella della Santissima Trinità affrescata in stile bizantino-ruteno.',
      'Palazzo dei Principi Czartoryski a Puławy con giardino romantico all’inglese e Tempio della Sibilla.',
      'Palazzo Zamoyski a Kozłówka (uno dei complessi aristocratici meglio conservati del Paese).'
    ],
    churchesAndSanctuaries: [
      'Chiesa parrocchiale rinascimentale di Kazimierz Dolny con organo del XVII secolo.',
      'Cattedrale di Zamość e Santuario della Santissima Trinità a Kodeń lungo il Bug.'
    ],
    museumsAndCulture: [
      'Museo Statale di Majdanek (ex campo di concentramento alle porte di Lublino).',
      'Centro "Porta Grodzka — Teatro NN" dedicato alla memoria ebraica di Lublino.',
      'Museo del Palazzo di Kozłówka.'
    ],
    unescoIds: ['unesco-zamosc'],
    naturalParksAndReserves: [
      'Parco Nazionale del Roztocze (Roztoczański Park Narodowy), noto per i cavalli konik polski e le foreste di faggi e abeti.',
      'Parco Nazionale del Polesie (Poleski Park Narodowy) con passerelle in legno su torbiere e habitat della testuggine palustre.'
    ],
    landscapes: 'Colline gessose e valli incise nel loess, fitti boschi di faggi nel Roztocze, acque lente del Bug e torbiere pianeggianti del Polesie.',
    traditionsGastronomy: [
      'Cebularz lubelski (IGP): focaccia di grano con cipolla brasata e semi di papavero di origine ebraica.',
      'Forszmak lubelski, pierogi con grano saraceno e formaggio bianco (pierogi z kaszą gryczaną), birre locali e sidri delle mele di Sandomierz-Lublino.'
    ],
    recommendedItineraryIds: ['it-arte-architettura', 'it-unesco', 'it-ebraica']
  },
  {
    id: 'precarpazia',
    nameIt: 'Precarpazia',
    namePl: 'Podkarpackie',
    capital: 'Rzeszów',
    areaKm2: 17846,
    summary:
      'Regione dell’estremo sud-est tra le valli del San e i selvaggi Monti Bieszczady, celebre per i grandi palazzi nobiliari come Łańcut, l’industria petrolifera ottocentesca di Bóbrka e le chiese lignee dei Carpazi (Tserkvas UNESCO).',
    geographyAndHistory: [
      'La Precarpazia occupa l’angolo sud-orientale della Polonia ai confini con Slovacchia e Ucraina, passando dalla depressione subcarpatica alle alte praterie montane (połoniny) dei Monti Bieszczady nei Carpazi Orientali.',
      'Terra storica di contatto tra comunità polacche, ucraine (lemki e bojki) ed ebraiche fino agli spostamenti forzati del 1945-1947 (Azione Vistola). Nel XIX secolo vi nacque l’industria petrolifera moderna grazie a Ignacy Łukasiewicz, inventore della lampada a cherosene.',
      'Le valli conservano un patrimonio straordinario di architettura sacra lignea cattolica e greco-cattolica/ortodossa.'
    ],
    territoryFeatures: [
      'Monti Bieszczady con crinali erbosi panoramici (Połonina Wetlińska, Połonina Caryńska) e il passo Tarnica (1.346 m).',
      'Foreste primarie di faggi dei Carpazi nei Bieszczady (patrimonio naturale UNESCO).',
      'Corsi meandriformi del fiume San e del Wisłok.'
    ],
    mainCities: ['rzeszow', 'lancut', 'bieszczady-sanok'],
    historicTowns: [
      { nameIt: 'Przemyśl', namePl: 'Przemyśl', note: 'Antichissima città di confine sopra il San, nota per il castello, le grandi chiese barocche e l’imponente sistema di forti austro-ungarici.' },
      { nameIt: 'Krosno', namePl: 'Krosno', note: 'Storico centro della lavorazione artistica del vetro con elegante piazza porticata.' },
      { nameIt: 'Jarosław', namePl: 'Jarosław', note: 'Città mercantile rinascimentale con grandi cantine sotterranee dei mercanti.' }
    ],
    castlesAndPalaces: [
      'Castello-Palazzo dei Lubomirski e Potocki a Łańcut, con interni originali e celebre collezione di carrozze.',
      'Castello rinascimentale di Krasiczyn presso Przemyśl, con quattro torri angolari simboliche.',
      'Castello di Baranów Sandomierski, gioiello del manierismo polacco.'
    ],
    churchesAndSanctuaries: [
      'Chiese lignee dei Carpazi (Tserkvas) di Radruż, Chotyniec, Smolnik e Turzańsk (UNESCO).',
      'Chiesa lignea tardogotica di Haczów e Blizne (UNESCO).',
      'Complesso bernardino di Leżajsk con celebre organo barocco.'
    ],
    museumsAndCulture: [
      'Museo dell’Architettura Popolare (Skansen) di Sanok e Galleria di Zdzisław Beksiński nel Castello di Sanok.',
      'Museo dell’Industria Petrolifera e del Gas a Bóbrka.',
      'Percorso sotterraneo di Rzeszów.'
    ],
    unescoIds: ['unesco-tserkvas', 'unesco-chiese-legno-malopolska', 'unesco-faggete-carpazi'],
    naturalParksAndReserves: [
      'Parco Nazionale dei Bieszczady (Bieszczadzki Park Narodowy), uno dei cieli notturni più bui d’Europa.',
      'Parco Nazionale di Magura (Magurski Park Narodowy) nei Bassi Beschidi.'
    ],
    landscapes: 'Pascoli d’alta quota senza alberi sopra i 1.100 m (połoniny), fitte faggete con orsi bruni, lupi e linci, valli remote punteggiate da cappelle in legno.',
    traditionsGastronomy: [
      'Fuczki (frittelle croccanti di crauti fermentati e pastella tipiche dei Bieszczady) e stolniki.',
      'Proziaki (focaccine salate cotte su piastra con farina di grano e bicarbonato di sodio, diffuse in tutta la Precarpazia) e hreczanyki di grano saraceno.',
      'Vini delle colline subcarpatiche attorno a Jasło e Krosno (uno dei nuovi poli della viticoltura polacca) insieme ai formaggi caprini montani e ai mieli di abete.'
    ],
    recommendedItineraryIds: ['it-montagne', 'it-natura-parchi', 'it-unesco']
  },
  {
    id: 'slesia',
    nameIt: 'Slesia',
    namePl: 'Śląskie',
    capital: 'Katowice',
    areaKm2: 12333,
    summary:
      'Regione di straordinari contrasti: dall’antico bacino industriale carbonifero trasformato in parco culturale e architettonico all’architettura religiosa di Jasna Góra a Częstochowa, dalle falesie calcaree del Giura ai palazzi aristocratici di Pszczyna.',
    geographyAndHistory: [
      'La Slesia (corrispondente in gran parte all’Alta Slesia storica e ai margini occidentali della Piccola Polonia) si estende tra il Giura di Cracovia-Częstochowa, il bacino della Vistola e i Beschidi Slesiani al confine ceco-slovacco.',
      'Nel XIX e XX secolo l’estrazione di carbone, ferro e argento rese l’area uno dei maggiori poli industriali d’Europa. Oggi Katowice e le città vicine guidano una rigenerazione esemplare che trasforma miniere e fonderie in musei, sale da concerto e quartieri culturali.',
      'Allo stesso tempo, il voivodato custodisce a Częstochowa il massimo santuario cattolico della Polonia e nelle antiche miniere di Tarnowskie Góry un sito UNESCO di ingegneria idraulica.'
    ],
    territoryFeatures: [
      'Altopiano della Slesia altamente urbanizzato ma circondato da ampie foreste e laghi artificiali.',
      'Falesie calcaree e rovine di castelli nel Giura di Częstochowa.',
      'Massicci dei Beschidi Slesiani e di Żywiec a sud (Barania Góra, sorgenti della Vistola).'
    ],
    mainCities: ['katowice', 'czestochowa', 'pszczyna-tarnowskie'],
    historicTowns: [
      { nameIt: 'Bielsko-Biała', namePl: 'Bielsko-Biała', note: 'Città tessile storica dall’eleganza austro-ungarica ai piedi dei Beschidi ("Piccola Vienna").' },
      { nameIt: 'Cieszyn', namePl: 'Cieszyn', note: 'Città di confine divisa dal fiume Olza con la Repubblica Ceca, con la rotonda romanica dell’XI secolo raffigurata sulla banconota da 20 złoty.' },
      { nameIt: 'Ogrodzieniec', namePl: 'Ogrodzieniec', note: 'Imponenti rovine di castello trecentesco incastonate tra le rocce calcaree del Giura.' }
    ],
    castlesAndPalaces: [
      'Castello-Palazzo dei Principi Hochberg a Pszczyna, con arredi originali di epoca imperiale.',
      'Castelli in rovina del Sentiero dei Nidi d’Aquila (Ogrodzieniec, Bobolice, Olsztyn).'
    ],
    churchesAndSanctuaries: [
      'Santuario Paolino di Jasna Góra a Częstochowa con l’icona della Madonna Nera.',
      'Itinerario delle chiese in legno dell’Alta Slesia.'
    ],
    museumsAndCulture: [
      'Zona della Cultura (Strefa Kultury) di Katowice con il Museo della Slesia sottoterra nell’ex miniera e la sede NOSPR dell’Orchestra Sinfonica.',
      'Quartiere operaio in mattoni di Nikiszowiec a Katowice.',
      'Miniera storica d’argento di Tarnowskie Góry (UNESCO) e Miniera di Carbone Guido a Zabrze.'
    ],
    unescoIds: ['unesco-tarnowskie-gory'],
    naturalParksAndReserves: [
      'Parco Paesaggistico dei Nidi d’Aquila.',
      'Parco Paesaggistico dei Beschidi Slesiani e Riserva dei bisonti di Pszczyna.'
    ],
    landscapes: 'Torri estrattive in acciaio in dialogo con musei contemporanei, canyon e torri calcaree nel Giura, dorsali boschive ai confini meridionali.',
    traditionsGastronomy: [
      'Forte identità linguistica e culturale slesiana, celebrata lungo l’Itinerario Culinario «Śląskie Smaki»; pranzo domenicale classico con rolada śląska (involtino di manzo), kluski śląskie (gnocchi con caratteristico incavo per il sugo) e modra kapusta.',
      'Zuppa żurek śląski, wodzionka (zuppa contadina di pane, aglio e lardo) e krupniok tradizionali dell’Alta Slesia.',
      'Kołocz śląski (dolce lievitato rettangolare a strati di semi di papavero, ricotta o mele ricoperto di briciole croccanti, tutelato IGP) e birrifici storici di Żywiec e Tychy.'
    ],
    recommendedItineraryIds: ['it-religiosa', 'it-unesco', 'it-arte-architettura']
  },
  {
    id: 'santacroce',
    nameIt: 'Santacroce',
    namePl: 'Świętokrzyskie',
    capital: 'Kielce',
    areaKm2: 11711,
    summary:
      'Regione dei Monti Świętokrzyskie — le montagne più antiche della Polonia con le caratteristiche pietraie di quarzite — che custodisce la perla storica di Sandomierz sulla Vistola, antiche abbazie e le miniere neolitiche di Krzemionki.',
    geographyAndHistory: [
      'Situato nella Polonia centro-meridionale tra la Vistola e la Pilica, il voivodato di Santacroce prende nome dalla reliquia della Santa Croce conservata nell’abbazia benedettina di Łysa Góra.',
      'I Monti Świętokrzyskie sono un’antichissima catena paleozoica erosa nel corso di centinaia di milioni di anni, celebre per le formazioni di quarzite dette gołoborza e per i fenomeni carsici come la grotta Raj.',
      'Lungo la Vistola, Sandomierz fu una delle città regie più importanti del Medioevo e del Rinascimento polacco.'
    ],
    territoryFeatures: [
      'Dorsale dei Monti Świętokrzyskie (Łysica, 614 m) con pendii di boschi di abeti e campi di massi (gołoborza).',
      'Terrazze fertili e burroni di loess lungo il corso della Vistola presso Sandomierz.',
      'Giacimenti calcarei e grotte carsiche nei dintorni di Kielce e Chęciny.'
    ],
    mainCities: ['kielce', 'sandomierz', 'krzemionki'],
    historicTowns: [
      { nameIt: 'Chęciny', namePl: 'Chęciny', note: 'Cittadina storica dominata dalle rovine spettacolari del castello reale trecentesco.' },
      { nameIt: 'Opatów', namePl: 'Opatów', note: 'Antica città con collegiata romanica di San Martino e percorsi sotterranei mercantili.' },
      { nameIt: 'Szydłów', namePl: 'Szydłów', note: 'Soprannominata la "Carcassonne polacca" per le mura medievali in pietra calcarea quasi intatte.' }
    ],
    castlesAndPalaces: [
      'Palazzo dei Vescovi di Cracovia a Kielce (oggi Museo Nazionale).',
      'Rovine monumentali del castello-fortezza seicentesco di Krzyżtopór a Ujazd, progettato sul calendario solare.',
      'Castello reale di Chęciny e Castello di Sandomierz.'
    ],
    churchesAndSanctuaries: [
      'Abbazia benedettina di Święty Krzyż (Santa Croce) su Łysa Góra, fondata nell’XI-XII secolo.',
      'Cattedrale di Sandomierz e chiesa romanica di San Giacomo.'
    ],
    museumsAndCulture: [
      'Museo Archeologico e Riserva delle Miniere Preistoriche di Selce Rigata a Krzemionki (UNESCO).',
      'Museo Storico dell’Antica Metallurgia a Starachowice.',
      'Parco Etnografico di Tokarnia.'
    ],
    unescoIds: ['unesco-krzemionki'],
    naturalParksAndReserves: [
      'Parco Nazionale di Santacroce (Świętokrzyski Park Narodowy).',
      'Riserva geologica di Kadzielnia a Kielce e Grotta Raj.'
    ],
    landscapes: 'Vette dolci e boschi ombrosi d’abete bianco, pietraie nude di quarzite grigia, meleti e vigneti collinari attorno a Sandomierz.',
    traditionsGastronomy: [
      'Meleti secolari e viticoltura rinascimentale della valle di Sandomierz, oggi valorizzata lungo la Strada dei Vini di Sandomierz.',
      'Formaggio vaccino stagionato ser sandomierski, miele millefiori dei pendii di loess e zuppa contadina zalewajka świętokrzyska con farina fermentata e patate.',
      'Artigianato ceramico tradizionale di Ćmielów (storica fabbrica reale di porcellana dal 1790) e pietra ornamentale locale della regione di Kielce.'
    ],
    recommendedItineraryIds: ['it-medievale', 'it-unesco']
  },
  {
    id: 'lodz',
    nameIt: 'Łódź',
    namePl: 'Łódzkie',
    capital: 'Łódź',
    areaKm2: 18219,
    summary:
      'Regione geograficamente al centro della Polonia, in cui il patrimonio industriale tessile ottocentesco di Łódź si affianca al folclore tradizionale di Łowicz, alle abbazie romaniche e ai palazzi neoclassici di Nieborów.',
    geographyAndHistory: [
      'Il voivodato di Łódź coincide con il cuore geografico della Polonia, caratterizzato da pianure ondulate che fungono da spartiacque tra i bacini della Vistola e dell’Oder.',
      'Fino al 1820 Łódź era un modesto villaggio rurale; nel giro di ottant’anni divenne la "Manchester polacca", una metropoli multietnica di imprenditori e operai polacchi, ebrei, tedeschi e russi dedicata all’industria tessile.',
      'Nei dintorni sopravvivono borghi rurali dal folclore vivacissimo (Łowicz), castelli dei vescovi e celebri abbazie medievali (Tum, Sulejów).'
    ],
    territoryFeatures: [
      'Altopiano di Łódź e pianure centrali agricole attraversate dalla Pilica e dalla Bzura.',
      'Boschi misti della Foresta di Spała e aree fluviali attorno al bacino di Sulejów.'
    ],
    mainCities: ['lodz', 'lowicz-nieborow'],
    historicTowns: [
      { nameIt: 'Łęczyca e Tum', namePl: 'Łęczyca / Tum', note: 'Sede della monumentale collegiata romanica del XII secolo a Tum e del castello reale di Łęczyca.' },
      { nameIt: 'Sulejów', namePl: 'Sulejów', note: 'Complesso abbaziale cistercense fortificato del XII-XIII secolo perfettamente leggibile.' },
      { nameIt: 'Piotrków Trybunalski', namePl: 'Piotrków Trybunalski', note: 'Storica sede dei tribunali della Corona polacca e delle diete nobiliari.' }
    ],
    castlesAndPalaces: [
      'Palazzo Radziwiłł di Nieborów con manifattura di maioliche e giardino romantico di Arkadia.',
      'Palazzi dei grandi industriali di Łódź (Palazzo Poznański, Palazzo Herbst).'
    ],
    churchesAndSanctuaries: [
      'Collegiata romanica di Santa Maria e Sant’Alessio a Tum.',
      'Cattedrale di Łowicz e Santuario di Jasna Góra di Wieluń/Studzianna.'
    ],
    museumsAndCulture: [
      'Complesso post-industriale Manufaktura e Museo della Fabbrica a Łódź.',
      'Museo d’Arte Moderna ms1 / ms2 a Łódź (una delle collezioni d’avanguardia più antiche al mondo, nata nel 1931).',
      'Museo della Cinematografia a Łódź.'
    ],
    unescoIds: [],
    naturalParksAndReserves: [
      'Parco Paesaggistico di Bolimów e Foresta di Spała.',
      'Parco Paesaggistico di Sulejów lungo la Pilica.'
    ],
    landscapes: 'Campagne centrali punteggiate di betulle, fiumi tranquilli come la Pilica e paesaggio urbano ottocentesco in mattoni rossi a Łódź.',
    traditionsGastronomy: [
      'Folclore di Łowicz: costumi tradizionali a righe vivaci (pasiaki łowickie), ritagli di carta e processioni del Corpus Domini riconosciute come patrimonio immateriale.',
      'Zuppa zalewajka di Łódź e knedle con prugne o fragole.'
    ],
    recommendedItineraryIds: ['it-arte-architettura', 'it-ebraica']
  },
  {
    id: 'opole',
    nameIt: 'Opole',
    namePl: 'Opolskie',
    capital: 'Opole',
    areaKm2: 9412,
    summary:
      'Il più piccolo voivodato della Polonia, ma ricco di storia medievale piasta, cittadine murate lungo i Sudeti orientali, il fiabesco Castello di Moszna e un radicato bilinguismo polacco-tedesco nei villaggi rurali.',
    geographyAndHistory: [
      'Incastonata tra Bassa Slesia e Slesia lungo il medio corso dell’Oder, la regione di Opole vanta città medievali di grande coerenza urbanistica come Opole, Brzeg e Nysa.',
      'Nel Medioevo fu sede di un importante ducato dei Piast slesiani. Nella parte meridionale e orientale del voivodato vive tuttora la maggiore minoranza tedesca della Polonia, con segnaletica bilingue riconosciuta in molti comuni.',
      'Sul piano musicale nazionale, Opole è celebre dal 1963 come capitale del Festival Nazionale della Canzone Polacca.'
    ],
    territoryFeatures: [
      'Ampia valle fertile dell’Oder tra Kędzierzyn-Koźle e Brzeg.',
      'Contrafforti orientali dei Monti Opawskie lungo il confine ceco (Biskupia Kopa).'
    ],
    mainCities: ['opole', 'moszna-paczkow'],
    historicTowns: [
      { nameIt: 'Paczków', namePl: 'Paczków', note: 'Nota come la "Carcassonne polacca" per la cinta muraria trecentesca con 19 torri e porte medievali.' },
      { nameIt: 'Brzeg', namePl: 'Brzeg', note: 'Castello dei Piast Slesiani soprannominato il "Wawel Slesiano" per il portale e il cortile rinascimentale a logge.' },
      { nameIt: 'Nysa', namePl: 'Nysa', note: 'Antica capitale del principato vescovile di Breslavia con chiesa di San Giacomo e fortificazioni.' }
    ],
    castlesAndPalaces: [
      'Castello-Palazzo di Moszna con 99 torri e guglie e grande parco di rododendri.',
      'Castello dei Piast Slesiani a Brzeg e Torre Piasta di Opole.'
    ],
    churchesAndSanctuaries: [
      'Santuario di Góra Świętej Anny (Monte Sant’Anna) sul rilievo di un antico vulcano spento.',
      'Cattedrale della Santa Croce a Opole.'
    ],
    museumsAndCulture: [
      'Museo della Canzone Polacca e Anfiteatro del Millennio a Opole.',
      'Museo della Campagna di Opole (Skansen) a Bierkowice.',
      'JuraPark Krasiejów, sito paleontologico con fossili triassici reali.'
    ],
    unescoIds: [],
    naturalParksAndReserves: [
      'Parco Paesaggistico dei Monti Opawskie.',
      'Parco Paesaggistico di Góra Świętej Anny e Laghi di Turawa.'
    ],
    landscapes: 'Campi ben coltivati lungo l’Oder, viali alberati tra borghi ordinati e dolci rilievi boscosi al confine con la Moravia.',
    traditionsGastronomy: [
      'Porcellana di Opole decorata a mano con motivi floreali tradizionali (wzór opolski).',
      'Cucina slesiana di tradizione familiare: krupniok, wodzionka (zuppa di pane all’aglio), kołocz śląski (dolce lievitato alle briciole IGP).'
    ],
    recommendedItineraryIds: ['it-medievale']
  },
  {
    id: 'lubusz',
    nameIt: 'Lubusz',
    namePl: 'Lubuskie',
    capital: 'Gorzów Wielkopolski e Zielona Góra',
    areaKm2: 13988,
    summary:
      'Regione occidentale di grandi foreste di pini, oltre cinquecento laghi, vigne attorno a Zielona Góra, imponenti fortificazioni novecentesche e lo straordinario parco paesaggistico transnazionale di Mużaków (UNESCO).',
    geographyAndHistory: [
      'Situato lungo i fiumi Oder e Lusatian Neisse al confine con la Germania (Brandeburgo e Sassonia), il voivodato di Lubusz è la regione più boscosa della Polonia (quasi metà del territorio è coperta da foreste).',
      'Come la Cuiavia-Pomerania, divide le funzioni istituzionali tra due capoluoghi: Gorzów Wielkopolski a nord e Zielona Góra a sud.',
      'Zielona Góra vanta una tradizione vitivinicola documentata fin dal XIII secolo, rilanciata con vigore negli ultimi decenni.'
    ],
    territoryFeatures: [
      'Vaste foreste di conifere (Bory Dolnośląskie e Puszcza Notecka).',
      'Catene di laghi glaciali attorno a Łagów, Lubniewice e Sława.',
      'Meandri del fiume Warta e aree alluvionali protette vicino alla confluenza con l’Oder.'
    ],
    mainCities: ['zielona-gora', 'gorzow-wielkopolski', 'lagow-muzakow'],
    historicTowns: [
      { nameIt: 'Łagów', namePl: 'Łagów', note: 'Borgo pittoresco su un istmo stretto tra due laghi, dominato dal castello dei Cavalieri di San Giovanni.' },
      { nameIt: 'Żagań', namePl: 'Żagań', note: 'Complesso abbaziale agostiniano con biblioteca storica e palazzo ducale barocco.' }
    ],
    castlesAndPalaces: [
      'Castello dei Giovanniti di Łagów.',
      'Palazzo Ducale di Żagań e rovine del castello di Kostrzyn.'
    ],
    churchesAndSanctuaries: [
      'Santuario di Rokitno e Basilica di Paradyż (Gościkowo), grande complesso cistercense.',
      'Statua monumentale di Cristo Re a Świebodzin.'
    ],
    museumsAndCulture: [
      'Museo della Terra di Lubusz e Museo del Vino a Zielona Góra.',
      'Regione Fortificata di Międzyrzecz (MRU), monumentale sistema di bunker sotterranei degli anni Trenta, oggi anche grande riserva europea di pipistrelli.'
    ],
    unescoIds: ['unesco-muzakow'],
    naturalParksAndReserves: [
      'Parco Nazionale di Ujście Warty (Foce della Warta), paradiso europeo per la sosta degli uccelli migratori.',
      'Parco di Mużaków / Muskauer Park a Łęknica (UNESCO transnazionale Polonia-Germania).'
    ],
    landscapes: 'Silenziose distese di laghi boscosi, viali storici sul fiume Nysa Łużycka nel parco di Mużaków e vaste piane alluvionali alla foce della Warta.',
    traditionsGastronomy: [
      'Festa della Vendemmia (Winobranie) a Zielona Góra ogni settembre e degustazioni lungo la Strada del Vino e del Miele della Terra di Lubusz.',
      'Cotture e affumicati di pesce d’acqua dolce (carpa, luccio e tinca) provenienti dai numerosi laghi glaciali e dalle valli alluvionali dell’Oder e della Warta.',
      'Selvaggina alle erbe delle vaste foreste occidentali, pani di segale tradizionali e confetture di frutti di bosco dei Bory Dolnośląskie.'
    ],
    recommendedItineraryIds: ['it-unesco', 'it-natura-parchi']
  },
  {
    id: 'pomerania-occidentale',
    nameIt: 'Pomerania Occidentale',
    namePl: 'Zachodniopomorskie',
    capital: 'Stettino (Szczecin)',
    areaKm2: 22892,
    summary:
      'Frontiera marittima nord-occidentale tra la foce dell’Oder, la Laguna di Stettino, le isole baltiche di Wolin e Uznam e storiche località balneari come Kołobrzeg e Świnoujście.',
    geographyAndHistory: [
      'Affacciata sul Mar Baltico occidentale al confine con il Meclemburgo-Pomerania Anteriore tedesco, la regione gravita attorno al grande porto fluviale-marittimo di Stettino e alle lunghe spiagge sabbiose della costa.',
      'Per secoli sede dell’autonomo Ducato di Pomerania governato dalla dinastia dei Greifen (Grifoni), poi svedese e prussiana, fu integrata nella Polonia nel 1945.',
      'Oggi Stettino unisce l’impianto urbano ottocentesco a stella ("Parigi del Nord") a celebri architetture contemporanee come la Filarmonica premiata col Premio Mies van der Rohe.'
    ],
    territoryFeatures: [
      'Delta dell’Oder (Międzyodrze) e grande Laguna di Stettino (Zalew Szczeciński).',
      'Falesie moreniche dell’isola di Wolin e ampie spiagge sabbiose di Świnoujście, Międzyzdroje e Kołobrzeg.',
      'Distretto lacustre di Drawsko nell’entroterra.'
    ],
    mainCities: ['stettino', 'wolin-swinoujscie', 'kolobrzeg'],
    historicTowns: [
      { nameIt: 'Kamień Pomorski', namePl: 'Kamień Pomorski', note: 'Antica sede vescovile sulla laguna con cattedrale romanico-gotica e celebre organo barocco.' },
      { nameIt: 'Stargard', namePl: 'Stargard', note: 'Importante esempio di Gotico baltico in mattoni con collegiata monumentale di Santa Maria e Porta del Mulino sul fiume Ina.' },
      { nameIt: 'Trzęsacz', namePl: 'Trzęsacz', note: 'Noto per la spettacolare parete superstite della chiesa gotica in bilico sulla falesia erosa dal Mar Baltico.' }
    ],
    castlesAndPalaces: [
      'Castello dei Duchi di Pomerania a Stettino.',
      'Castello dei Giovanniti a Swobnica e castello di Darłowo (città natale del re scandinavo Eric di Pomerania).'
    ],
    churchesAndSanctuaries: [
      'Cattedrale di San Giacomo a Stettino e Collegiata di Santa Maria a Stargard.',
      'Concattedrale gotica di Kołobrzeg.'
    ],
    museumsAndCulture: [
      'Filarmonica di Stettino e Centro di Dialogo Przełomy (museo ipogeo sulla storia contemporanea).',
      'Centro Slavo e Vichingo sull’Isola di Wolin (ricostruzione di un emporio altomedievale).',
      'Faro storico e Museo delle Armi Polacche a Kołobrzeg.'
    ],
    unescoIds: [],
    naturalParksAndReserves: [
      'Parco Nazionale di Wolin (Woliński Park Narodowy) con falesie fino a 90 metri, aquila di mare e riserva di bisonti.',
      'Parco Nazionale di Drawa (Drawieński Park Narodowy), celebre per le discese in kayak tra foreste vergini.',
      'Bosco Storto (Krzywy Las) presso Gryfino.'
    ],
    landscapes: 'Canali tra isole ricoperte di canneti nell’estuario dell’Oder, falesie di creta e sabbia a picco sul Baltico, spiagge ampie e fari storici.',
    traditionsGastronomy: [
      'Paprykarz szczeciński (celebre preparazione spalmabile di pesce, riso e spezie nata a Stettino negli anni Sessanta).',
      'Pasztecik szczeciński (sfogliatina fritta ripiena tradizionalmente servita con barszcz rosso), pesci affumicati baltici.'
    ],
    recommendedItineraryIds: ['it-costa-baltica', 'it-natura-parchi']
  }
];

export const VOIVODESHIP_BY_ID: Record<string, Voivodeship> = Object.fromEntries(
  VOIVODESHIPS.map((v) => [v.id, v])
);
