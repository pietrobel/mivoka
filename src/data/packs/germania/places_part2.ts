import { Place } from '../../../types/guide';

export const GERMAN_PLACES_PART2: Place[] = [
  // ==================== BADEN-WÜRTTEMBERG ====================
  {
    id: 'stoccarda-schlossplatz',
    cityId: 'stoccarda',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Schlossplatz, Palazzo Nuovo e Altes Schloss',
    namePl: 'Schlossplatz / Neues Schloss',
    zone: 'Schlossplatz, Musei e Weissenhof',
    type: 'piazza',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 48.7785,
    lon: 9.1797,
    description: {
      presentation:
        'Ampia piazza verde nel cuore di Stoccarda incorniciata dal grandioso complesso tardo-barocco del Palazzo Nuovo, dal rinascimentale Altes Schloss e dal cubo vetrato contemporaneo del Kunstmuseum.',
      historicalContext:
        'Residenza dei duchi e poi re del Württemberg dall’età medievale al 1918, la piazza rappresenta l’asse civico principale dove convergono i giardini continui dello Schlossgarten verso il Neckar.',
      artAndArchitecture:
        'Il Neues Schloss (1746-1807) sfoggia tre ali in arenaria chiara con timpani allegorici e fontane simmetriche attorno alla Colonna del Giubileo alta trenta metri; sul fianco sud l’Altes Schloss custodisce un suggestivo cortile porticato rinascimentale su tre ordini.',
      visitExperience:
        'L’ampiezza dei prati davanti al palazzo, animati in ogni stagione dai cittadini, collega direttamente la zona pedonale della Königstraße ai grandi musei e teatri.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Schlossplatz, centro di Stoccarda.',
      publicTransport: 'U-Bahn e S-Bahn fermata Schlossplatz o Hauptbahnhof (5 min a piedi).',
      openingHoursNote: 'Piazza e corte dell’Altes Schloss aperte tutti i giorni.',
      ticketsNote: 'Piazza gratuita; Landesmuseum Württemberg dentro Altes Schloss a pagamento.',
      officialSite: 'https://www.stuttgart-tourist.de',
      accessibility: 'Interamente pianeggiante.',
      tips: 'Proseguire alle spalle lungo i giardini di Oberer Schlossgarten davanti al Teatro dell’Opera neoclassico.',
    },
  },
  {
    id: 'stoccarda-mercedes-benz',
    cityId: 'stoccarda',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Museo Mercedes-Benz',
    namePl: 'Mercedes-Benz Museum',
    zone: 'Schlossplatz, Musei e Weissenhof',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 48.7882,
    lon: 9.2339,
    description: {
      presentation:
        'Capolavoro di architettura contemporanea firmato da Ben van Berkel (UNStudio) a forma di doppia elica di DNA, racconta oltre centotrentacinque anni di storia dell’automobile dall’invenzione del 1886 di Carl Benz fino alle vetture da competizione e sperimentali.',
      historicalContext:
        'Inaugurato nel 2006 accanto allo stabilimento di Untertürkheim, custodisce oltre centosessanta veicoli originali in un percorso discendente dal settimo livello al piano terra.',
      artAndArchitecture:
        'Due rampe a spirale intrecciate avvolgono un grande atrio triangolare illuminato dall’alto: una segue la cronologia storica dal 1886 a oggi in parallelo con la storia del Novecento, l’altra raccoglie modelli per tipologia d’uso e competizioni sportive (Frecce d’Argento).',
      visitExperience:
        'Si sale con avveniristiche capsule-ascensore fino all’ultimo piano per scendere lentamente lungo la storia della mobilità moderna; l’audioguida in italiano è compresa nel biglietto.',
    },
    practical: {
      recommendedTime: '2 ore 30',
      locationAndAccess: 'Mercedesstraße 100, Bad Cannstatt, Stoccarda.',
      publicTransport: 'S-Bahn S1 da Stuttgart Hbf fino a Neckarpark (Mercedes-Benz), poi 10 min a piedi segnalati.',
      openingHoursNote: 'Martedì–domenica 9:00–18:00 (lunedì chiuso).',
      ticketsNote: 'Biglietto a pagamento; incluso nella StuttCard.',
      officialSite: 'https://www.mercedes-benz.com/museum',
      accessibility: 'Completamente accessibile con rampe dolci lungo l’intero percorso a spirale.',
      tips: 'Concedersi tempo sufficiente in cima prima di iniziare la discesa: il museo richiede circa due ore e mezza senza correre.',
    },
  },
  {
    id: 'stoccarda-arte-staatsgalerie',
    cityId: 'stoccarda',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Staatsgalerie e Kunstmuseum Stoccarda',
    namePl: 'Staatsgalerie / Kunstmuseum Stuttgart',
    zone: 'Schlossplatz, Musei e Weissenhof',
    type: 'museo',
    stars: 1,
    categories: ['artistico'],
    lat: 48.7803,
    lon: 9.1869,
    description: {
      presentation:
        'Due architetture museali diversissime — il celebre edificio postmoderno di James Stirling per la Staatsgalerie e il prisma di vetro minimale del Kunstmuseum su Schlossplatz — ospitano raccolte d’arte tra le migliori della Germania meridionale.',
      historicalContext:
        'Fondata nel 1843 come pinacoteca reale, la Staatsgalerie fu ampliata nel 1984 da James Stirling divenendo uno dei manifesti mondiali dell’architettura postmoderna europea; nel 2005 aprì invece il cubo vetrato di Hascher Jehle su Schlossplatz.',
      artAndArchitecture:
        'La Staatsgalerie conserva importanti opere di Rembrandt, Memling, Cranach, Monet, Matisse, Picasso, Beckmann e la raccolta del Bauhaus con Oskar Schlemmer; il Kunstmuseum possiede invece il maggiore nucleo mondiale di dipinti di Otto Dix.',
      visitExperience:
        'I due musei distano meno di dieci minuti a piedi l’uno dall’altro e permettono un percorso continuo dall’arte antica alle avanguardie tedesche del XX secolo.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Konrad-Adenauer-Straße 30–32 e Kleiner Schlossplatz 1.',
      publicTransport: 'U-Bahn Staatsgalerie o Schlossplatz.',
      openingHoursNote: 'Martedì–domenica 10:00–17:00/18:00 (giovedì spesso fino alle 20:00; lunedì chiuso).',
      ticketsNote: 'Ingresso a pagamento (spesso mercoledì gratuito alla Staatsgalerie per le raccolte permanenti).',
      officialSite: 'https://www.staatsgalerie.de',
      accessibility: 'Entrambi totalmente accessibili.',
      tips: 'Salire al ristorante-vetrata all’ultimo piano del Kunstmuseum per una splendida vista dall’alto sulla Schlossplatz.',
    },
  },
  {
    id: 'stoccarda-porsche-weissenhof',
    cityId: 'stoccarda',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Quartiere Weissenhof UNESCO e Museo Porsche',
    namePl: 'Weißenhofsiedlung / Porsche Museum',
    zone: 'Schlossplatz, Musei e Weissenhof',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'The Architectural Work of Le Corbusier (Weissenhof-Siedlung houses)',
      year: 2016,
      criterion: '(i)(ii)(vi)',
    },
    lat: 48.7998,
    lon: 9.1774,
    description: {
      presentation:
        'Due icone del design tedesco del Novecento a nord del centro di Stoccarda: il quartiere modernista del Weissenhof (1927), dove Le Corbusier, Mies van der Rohe e Gropius inventarono l’abitare moderno, e lo spettacolare monolito sospeso del Museo Porsche a Zuffenhausen.',
      historicalContext:
        'Allestito nel 1927 dal Deutscher Werkbund sotto la direzione di Ludwig Mies van der Rohe come esposizione sperimentale dell’abitazione contemporanea, il Weissenhof include due case di Le Corbusier e Pierre Jeanneret iscritte dal 2016 all’UNESCO.',
      artAndArchitecture:
        'La Casa Bifamiliare di Le Corbusier (oggi Weissenhofmuseum) mostra tetti piani a terrazza, finestre a nastro, pianta libera e arredi trasformabili; a poche fermate di S-Bahn verso nord il Museo Porsche firmato da Delugan Meissl poggia su tre soli pilastri a V con oltre ottanta automobili storiche.',
      visitExperience:
        'Un itinerario lineare sui mezzi pubblici permette di abbinare l’architettura modernista sulla collina di Killesberg al museo sportivo di Zuffenhausen.',
    },
    practical: {
      recommendedTime: '2 ore – 2 ore 30 (tra i due luoghi)',
      locationAndAccess: 'Rathenaustraße 1–3 (Weissenhofmuseum) e Porscheplatz 1 (Zuffenhausen).',
      publicTransport: 'U5 fermata Killesberg per Weissenhof; S-Bahn S6 fermata Neuwirtshaus/Porscheplatz.',
      openingHoursNote: 'Weissenhofmuseum martedì–domenica 11:00–18:00; Museo Porsche martedì–domenica 9:00–18:00.',
      ticketsNote: 'Biglietti singoli o inclusi nella StuttCard.',
      officialSite: 'https://www.weissenhofmuseum.de',
      accessibility: 'Museo Porsche totalmente accessibile; piano terra accessibile al Weissenhof.',
      tips: 'Dalla terrazza sul tetto delle case di Le Corbusier si gode una vista luminosa sulla conca verde di Stoccarda.',
    },
  },
  {
    id: 'heidelberg-castello',
    cityId: 'heidelberg',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Castello di Heidelberg e Terrazza Scheffel',
    namePl: 'Schloss Heidelberg',
    zone: 'Castello, Ponte Vecchio e Città Universitaria',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 49.4106,
    lon: 8.7153,
    highlights: [
      { title: 'Facciata dell’Ottheinrichsbau', detail: 'Uno dei più insigni prospetti del Rinascimento tedesco in arenaria rossa del Neckar.' },
      { title: 'Grande Botte (Großes Fass)', detail: 'Botte di rovere del 1751 capace di oltre 220.000 litri di vino nelle cantine reali.' },
    ],
    description: {
      presentation:
        'Le rovine romantiche in arenaria rossa del Castello di Heidelberg, incastonate a metà costa nel verde del Königstuhl sopra il centro e il fiume Neckar, costituiscono una delle immagini più celebrate dell’intera Germania.',
      historicalContext:
        'Residenza dei principi elettori del Palatinato dal XIII al XVII secolo, fu devastato e dato alle fiamme dalle truppe di Luigi XIV durante la Guerra della Lega di Augusta (1689 e 1693), mai più ricostruito per intero e presto amato da Goethe, Turner e Victor Hugo come sublime rovina romantica.',
      artAndArchitecture:
        'Il cortile interno rivela il passaggio dal Gotico tardo al raffinato Rinascimento dell’ala di Ottheinrich (1556) e del Friedrichsbau affacciato sul Neckar; i bastioni laterali ospitavano l’Hortus Palatinus, celebrato nel Seicento come l’ottava meraviglia del mondo.',
      visitExperience:
        'Salendo con la storica funicolare dalla Kornmarkt si raggiungono le grandi terrazze panoramiche su tutta la valle del Neckar, il Museo Farmaceutico Tedesco e le cantine con la colossale botte di corte.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Schlosshof 1, sopra il centro storico di Heidelberg.',
      publicTransport: 'Funicolare Bergbahn dalla stazione Kornmarkt (5 min) oppure salita pedonale lungo i 315 gradini del Burgweg.',
      openingHoursNote: 'Cortile, terrazze e giardini aperti tutti i giorni 8:00–18:00; interni e Museo Farmaceutico 10:00–18:00.',
      ticketsNote: 'Il biglietto del Castello comprende quasi sempre la corsa A/R sulla funicolare fino alla fermata Schloss.',
      officialSite: 'https://www.schloss-heidelberg.de',
      accessibility: 'Funicolare e grande cortile principale accessibili senza barriere.',
      tips: 'Prolungare la corsa della funicolare oltre il Castello fino alla cima del Königstuhl per il panorama completo sulla pianura del Reno.',
    },
  },
  {
    id: 'heidelberg-ponte-vecchio',
    cityId: 'heidelberg',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Ponte Vecchio (Alte Brücke) e Altstadt',
    namePl: 'Alte Brücke / Altstadt Heidelberg',
    zone: 'Castello, Ponte Vecchio e Città Universitaria',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 49.4143,
    lon: 8.7095,
    description: {
      presentation:
        'Collegando le rive del Neckar con le sue arcate in arenaria rossa e le due torri bianche medievali del portale Brückentor, l’Alte Brücke disegna con il Castello sullo sfondo la veduta classica della città.',
      historicalContext:
        'Eretto nella forma attuale in pietra fra il 1786 e il 1788 dall’elettore Carlo Teodoro in sostituzione di otto ponti lignei precedenti travolti dalle piene e dai ghiacci del Neckar.',
      artAndArchitecture:
        'Sul lato meridionale la porta fortificata medievale accoglie i passanti insieme alla celebre scultura bronzea moderna della Scimmia di Heidelberg (Brückenaffe) che regge uno specchio invitando il visitatore all’autocoscienza.',
      visitExperience:
        'Attraversato il ponte verso nord, ci si trova immediatamente al bivio tra i prati lungo il fiume e la salita che porta al Sentiero dei Filosofi.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Am Hackteufel / Brückentor, riva nord dell’Altstadt.',
      publicTransport: 'Bus fino a Alte Brücke o passeggiata lungo la Hauptstraße.',
      openingHoursNote: 'Ponte pedonale sempre accessibile.',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://www.heidelberg-marketing.de',
      accessibility: 'Ponte lastricato con lieve curvatura centrale percorribile.',
      tips: 'Passeggiare su Hauptstraße, Marktplatz con la gotica Heiliggeistkirche e le stradine trasversali fino al Ponte Vecchio al calar della sera.',
    },
  },
  {
    id: 'heidelberg-sentiero-filosofi',
    cityId: 'heidelberg',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Sentiero dei Filosofi (Philosophenweg)',
    namePl: 'Philosophenweg',
    zone: 'Castello, Ponte Vecchio e Città Universitaria',
    type: 'natura',
    stars: 1,
    categories: ['ambientale', 'storico'],
    lat: 49.4167,
    lon: 8.7024,
    description: {
      presentation:
        'Sul versante soleggiato settentrionale dello Heiligenberg, esposto a sud verso il Castello e la città vecchia al di là del Neckar, corre la celebre passeggiata panoramica prediletta per secoli dai docenti e poeti dell’università.',
      historicalContext:
        'Grazie a un microclima sorprendentemente mite riparato dai venti del nord, sulle sue terrazze crescono spontaneamente piante mediterranee come mandorli, cipressi, fichi e limoni accanto a targhe commemorative per Hölderlin ed Eichendorff.',
      artAndArchitecture:
        'Il percorso si snoda fra muretti a secco in arenaria rossa, piccoli giardini esotici come il Philosophengärtchen e belvedere con panchine in pietra esattamente in asse con le rovine rosse del Castello.',
      visitExperience:
        'Salendo per la ripida e caratteristica Schlangenweg («Sentiero dei Serpenti») dall’Alte Brücke, si raggiunge in quindici minuti una delle terrazze naturali più poetiche e luminose di tutta la Germania.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Riva nord del Neckar (Neuenheim), accesso diretto via Schlangenweg subito dopo l’Alte Brücke.',
      publicTransport: 'Da Bismarkplatz bus fino a Brückenstraße o a piedi attraverso l’Alte Brücke.',
      openingHoursNote: 'Sempre aperto.',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://www.heidelberg-marketing.de',
      accessibility: 'Salita ripida dal fiume via Schlangenweg; tratto sommitale asfaltato e piano.',
      tips: 'Ideale nel tardo pomeriggio quando il sole illumina frontalmente l’arenaria rossa del Castello oltre il fiume.',
    },
  },
  {
    id: 'heidelberg-universita-karzer',
    cityId: 'heidelberg',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Università Antica e Carcere degli Studenti',
    namePl: 'Alte Universität und Studentenkarzer',
    zone: 'Castello, Ponte Vecchio e Città Universitaria',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 49.4106,
    lon: 8.7064,
    description: {
      presentation:
        'Fondata nel 1386, l’Università Ruprecht-Karls è la più antica della Germania: la sua piazza interna custodisce la solenne Aula Magna neobarocca e l’irriverente «Carcere degli Studenti» affrescato dai detenuti stessi fra il Settecento e il 1914.',
      historicalContext:
        'Fino alla Prima guerra mondiale gli atenei godevano di giurisdizione autonoma e punivano duelli proibiti, schiamazzi notturni o offese ai vigili cittadini con giorni di reclusione nel Karzer universitario — sanzione presto divenuta un ambito distintivo d’onore goliardico.',
      artAndArchitecture:
        'Le celle di Augustinergasse sono interamente ricoperte fino ai soffitti da profili neri di silhouette, stemmi di corporazioni, versi ironici e graffiti dipinti con il nerofumo delle candele e delle lampade a petrolio.',
      visitExperience:
        'Il biglietto unico comprende il piccolo Museo Universitario, l’elegante Alte Aula lignea e il percorso tra le cinque stanze del Karzer.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Universitätsplatz e Augustinergasse 2, Altstadt.',
      publicTransport: 'Nel cuore pedonale di Heidelberg, a metà di Hauptstraße.',
      openingHoursNote: 'Martedì–sabato o tutti i giorni in alta stagione (verificare giorni di chiusura su uni-heidelberg.de).',
      ticketsNote: 'Biglietto unico modico o incluso nella HeidelbergCARD.',
      officialSite: 'https://www.uni-heidelberg.de',
      accessibility: 'Alte Aula e Museo accessibili; il Karzer storico ha scale strette.',
      tips: 'Proseguire accanto lungo la storica biblioteca universitaria dove sono esposte edizioni preziose.',
    },
  },
  {
    id: 'friburgo-duomo',
    cityId: 'foresta-nera',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Duomo di Friburgo in Brisgovia (Freiburger Münster)',
    namePl: 'Freiburger Münster',
    zone: 'Friburgo e Paesaggi della Foresta Nera',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 47.9956,
    lon: 7.8529,
    description: {
      presentation:
        'Definita da Jacob Burckhardt «la più bella torre della cristianità», la Cattedrale gotica in calda arenaria rossa sfoggia l’unica guglia traforata medievale completata in Germania nel Trecento.',
      historicalContext:
        'Iniziata attorno al 1200 in transizione dal Romanico al Gotico dai cittadini stessi di Friburgo, scampò miracolosamente alle bombe del 1944 conservando originali quasi tutte le sue vetrate medievali offerte dalle corporazioni cittadine.',
      artAndArchitecture:
        'La torre occidentale alta 116 metri sale con una piramide ottagonale di pietra traforata a merletto attraverso cui filtra la luce del cielo; nel coro rifulge l’Altare Maggiore dipinto da Hans Baldung Grien e lungo il portico meridionale i caratteristici doccioni grotteschi medievali.',
      visitExperience:
        'Ogni mattina feriale e il sabato, la grande piazza attorno alla cattedrale (Münsterplatz) ospita il vivacissimo mercato contadino locale di fiori, spezie e Lange Rote arrostite.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Münsterplatz, centro di Friburgo.',
      publicTransport: 'Tram 1/2/3/4/5 fermata Bertoldsbrunnen (3 min a piedi).',
      openingHoursNote: 'Chiesa aperta tutto il giorno; salita alla torre solitamente 9:30–17:00 (domenica dal pomeriggio).',
      ticketsNote: 'Basilica gratuita; salita alla torre a pagamento.',
      officialSite: 'https://www.freiburgermuenster.info',
      accessibility: 'Navata priva di barriere.',
      tips: 'Salire alla piattaforma della torre per ammirare da vicino la trama gotica in pietra traforata e i monti della Foresta Nera e dei Vosgi.',
    },
  },
  {
    id: 'friburgo-bachle-altstadt',
    cityId: 'foresta-nera',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Quartiere dei Bächle, Konviktstraße e Schlossberg',
    namePl: 'Freiburger Bächle / Konviktstraße / Schlossberg',
    zone: 'Friburgo e Paesaggi della Foresta Nera',
    type: 'quartiere',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 47.9942,
    lon: 7.8552,
    description: {
      presentation:
        'Oltre quindici chilometri di canaletti medievali di acqua limpida derivati dal fiume Dreisam scorrono lungo i marciapiedi acciottolati a mosaico del centro di Friburgo, tra porte fortificate come la Schwabentor e la salita verde sullo Schlossberg.',
      historicalContext:
        'Documentati fin dal XIII secolo per l’approvvigionamento idrico e l’antincendio della città, i Bächle restano oggi il marchio affettuoso di una metropoli universitaria solare e attenta all’ecologia.',
      artAndArchitecture:
        'La stretta Konviktstraße, incorniciata da antichi glicini che in maggio formano una galleria viola, conduce alla trecentesca porta fortificata della Martinstor e al grazioso quartiere artigiano dell’Oberlinden con la celebre locanda storica «Zum Roten Bären».',
      visitExperience:
        'I bambini e i viaggiatori amano far navigare nei Bächle le caratteristiche barchette in legno (Bächleboot) vendute alle bancarelle prima di salire sul monte Schlossberg sopra la città.',
    },
    practical: {
      recommendedTime: '1 ora 30',
      locationAndAccess: 'Konviktstraße, Gerberau e Schlossbergbahn.',
      publicTransport: 'Tutto il centro storico è pedonale da Freiburg Hbf (8 min a piedi).',
      openingHoursNote: 'Sempre accessibile (i Bächle scorrono tutto l’anno salvo pulizie periodiche).',
      ticketsNote: 'Gratuito (funicolare dello Schlossberg a pagamento, oppure salita a piedi per il ponte pedonale da Schwabentor).',
      officialSite: 'https://visit.freiburg.de',
      accessibility: 'Attenzione ai canaletti scoperti ai bordi dei marciapiedi nelle strade lastricate.',
      tips: 'Un vecchio detto scherzoso locale assicura che chi mette accidentalmente un piede in un Bächle finirà per sposare una persona di Friburgo.',
    },
  },
  {
    id: 'foresta-nera-parco-nazionale',
    cityId: 'foresta-nera',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Parco Nazionale della Foresta Nera (Schwarzwaldhochstraße)',
    namePl: 'Nationalpark Schwarzwald / Allerheiligen',
    zone: 'Friburgo e Paesaggi della Foresta Nera',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    lat: 48.5567,
    lon: 8.2125,
    description: {
      presentation:
        'Lungo i crinali elevati della Foresta Nera settentrionale tra Baden-Baden e Freudenstadt si estende il primo parco nazionale del Baden-Württemberg, tra fitte foreste di abeti rossi, laghi glaciali circondati da torbiere e le suggestive rovine d’abbazia e cascate di Allerheiligen.',
      historicalContext:
        'Istituito nel 2014 attorno all’asse panoramico storico della Schwarzwaldhochstraße (Strada B500), lascia oggi la natura libera di rigenerarsi autonomamente tra vecchi tronchi caduti e felci.',
      artAndArchitecture:
        'Al centro visitatori Ruhestein la spettacolare passerella aerea tra le chiome del Lotharpfad illustra dal vivo la forza rigeneratrice del bosco dopo la grande tempesta del 1999; poco distante scendono per ottanta metri le cascate a sette salti di Allerheiligen.',
      visitExperience:
        'La strada panoramica offre ad ogni curva vedute spettacolari sulla pianura alsaziana del Reno fino a Strasburgo e al massiccio dei Vosgi.',
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Ruhestein 2, Baiersbronn / Seebach (Schwarzwaldhochstraße B500).',
      publicTransport: 'Linee autobus panoramiche regionali da Baden-Baden, Achern e Baiersbronn fino a Ruhestein e Mummelsee.',
      openingHoursNote: 'Sentieri accessibili tutto l’anno (in inverno innevati con piste da sci di fondo); Centro Visitatori Ruhestein aperto tutto l’anno (lunedì chiuso in bassa stagione).',
      ticketsNote: 'Ingresso gratuito al Parco Nazionale e ai sentieri.',
      officialSite: 'https://www.nationalpark-schwarzwald.de',
      accessibility: 'Il nuovo Centro Visitatori Ruhestein e diversi tratti del Wilder-See-Pfad sono privi di barriere.',
      tips: 'Provare nei pressi del lago glaciale Mummelsee una fetta autentica della torta alle ciliegie e panna Schwarzwälder Kirschtorte.',
    },
  },
  {
    id: 'foresta-nera-titisee-feldberg',
    cityId: 'foresta-nera',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Lago Titisee e Vetta del Feldberg',
    namePl: 'Titisee / Feldberg',
    zone: 'Friburgo e Paesaggi della Foresta Nera',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 47.9016,
    lon: 8.1512,
    description: {
      presentation:
        'L’alta Foresta Nera meridionale culmina nei 1.493 metri del Feldberg — cima maggiore di tutte le montagne medie tedesche — e nelle acque azzurre del vicino lago glaciale Titisee.',
      historicalContext:
        'Scavati dai ghiacciai quaternari e valorizzati fin dall’Ottocento come luoghi di villeggiatura alpina, offrono insieme al vicino lago vulcanico-glaciale Schluchsee e alla gola della Wutachschlucht alcune delle migliori escursioni del sud-ovest.',
      artAndArchitecture:
        'Dalla stazione a monte della funivia del Feldberg un facile sentiero panoramico conduce alla torre belvedere del Feldbergturm con viste fino al Monte Bianco e alle Alpi bernesi nelle giornate terse d’autunno e inverno.',
      visitExperience:
        'Facilmente raggiungibile da Friburgo grazie alla spettacolare ferrovia Höllentalbahn che si arrampica fra gole rocciose e viadotti fino al lago.',
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Titisee-Neustadt e Feldberg im Schwarzwald.',
      publicTransport: 'Treni S1/S10/S11 diretti ogni 30–60 minuti da Freiburg Hbf fino a Titisee (40 min) e Feldberg-Bärental (stazione più alta a scartamento ordinario della Germania).',
      openingHoursNote: 'Lago e sentieri sempre accessibili; funivia Feldbergbahn attiva tutto l’anno salvo revisioni.',
      ticketsNote: 'Sentieri gratuiti; funivia e giro in battello sul lago a pagamento.',
      officialSite: 'https://www.hochschwarzwald.de',
      accessibility: 'Passeggiata pianeggiante lungo il lago Titisee; funivia del Feldberg accessibile.',
      tips: 'Chi soggiorna almeno due notti nelle strutture aderenti dell’Alta Foresta Nera riceve spesso la Hochschwarzwald Card con funivia e bus inclusi.',
    },
  },
  {
    id: 'foresta-nera-vogtsbauernhof',
    cityId: 'foresta-nera',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Museo all’Aperto della Foresta Nera (Vogtsbauernhof) e Triberg',
    namePl: 'Schwarzwälder Freilichtmuseum Vogtsbauernhof',
    zone: 'Friburgo e Paesaggi della Foresta Nera',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 48.2736,
    lon: 8.1984,
    description: {
      presentation:
        'Nella valle della Kinzig a Gutach si conservano sei monumentali fattorie originali del Cinquecento-Ottocento dai grandi tetti spioventi di scandole fino a terra, affiancate dalle cascate più alte di Germania a Triberg e dalla patria degli orologi a cucù.',
      historicalContext:
        'Il Vogtsbauernhof è l’unico maso costruito originariamente proprio su questo prato nel 1612 attorno al quale dal 1964 sono state traslocate altre grandi case rurali tradizionali salvate dalla demolizione.',
      artAndArchitecture:
        'Sotto gli immensi tetti a mezza falda (Eindachhof) convivevano sotto lo stesso tetto l’abitazione in legno con la Stube in maiolica, le stalle al piano terra e gli ampi fienili nel sottotetto.',
      visitExperience:
        'Dimostrazioni dal vivo di tessitura, intaglio del legno, cottura del pane nel forno comune e mulini ad acqua rendono il museo vivacissimo anche per famiglie e appassionati di etnografia alpina.',
    },
    practical: {
      recommendedTime: '2 ore – 2 ore 30',
      locationAndAccess: 'Wählerbrücke 1, Gutach (Schwarzwaldbahn).',
      publicTransport: 'Fermata ferroviaria propria «Gutach Freilichtmuseum» lungo la celebre linea Schwarzwaldbahn tra Offenburg, Triberg e Costanza.',
      openingHoursNote: 'Aperto da fine marzo ai primi di novembre tutti i giorni 9:00–18:00 (chiuso in inverno).',
      ticketsNote: 'Ingresso a pagamento.',
      officialSite: 'https://www.vogtsbauernhof.de',
      accessibility: 'Sentieri interni e pianterreni delle principali fattorie accessibili.',
      tips: 'Proseguire con lo stesso treno Schwarzwaldbahn per 20 minuti verso sud fino alle spettacolari cascate di Triberg nel bosco.',
    },
  },
  {
    id: 'baden-terme-caracalla-friedrichsbad',
    cityId: 'baden-baden',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Baden-Baden: Terme Friedrichsbad e Caracalla UNESCO',
    namePl: 'Friedrichsbad / Caracalla Therme Baden-Baden',
    zone: 'Terme Imperiali e Abbazie UNESCO',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'The Great Spa Towns of Europe (Baden-Baden)',
      year: 2021,
      criterion: '(ii)(iii)',
    },
    lat: 48.7634,
    lon: 8.2430,
    description: {
      presentation:
        'Inserita tra le «Grandi Città Termali d’Europa» Patrimonio UNESCO, Baden-Baden unisce le millenarie sorgenti calde romane alla grandiosa architettura neorinascimentale del Friedrichsbad del 1877 e alle moderne piscine di Caracalla.',
      historicalContext:
        'Fin dalle terme imperiali romane di Aquae sotto Caracalla e poi nell’Ottocento come «capitale estiva d’Europa», ospitò re, musicisti come Brahms e scrittori russi da Dostoevskij a Turgenev.',
      artAndArchitecture:
        'Il Friedrichsbad si ispira esplicitamente alle terme romane classiche culminando in una splendida rotonda centrale affrescata a cupola sopra la vasca circolare d’acqua calda termale; sotto la piazza adiacente restano visitabili i resti delle terme romane originali.',
      visitExperience:
        'Scegliere il percorso storico in diciassette stazioni di vapore e acqua del Friedrichsbad (tradizionalmente senza costume o in giornate dedicate) oppure i bacini interni ed esterni con getti idromassaggio delle vicine Terme di Caracalla.',
    },
    practical: {
      recommendedTime: '2 ore 30 – 3 ore',
      locationAndAccess: 'Römerplatz 1 e 11, quartiere termale di Baden-Baden.',
      publicTransport: 'Dalla stazione Baden-Baden Bf bus frequenti 201 o 205 in 15 min fino a Leopoldsplatz / Bäderviertel.',
      openingHoursNote: 'Terme Caracalla tutti i giorni 8:00–22:00; Friedrichsbad tutti i giorni 9:00–22:00.',
      ticketsNote: 'Ingressi a fasce orarie da 2 o 3 ore.',
      officialSite: 'https://www.carasana.de',
      accessibility: 'Terme Caracalla e scavi romani accessibili.',
      tips: 'Verificare prima della partenza sul calendario Friedrichsbad i giorni con obbligo nudista tradizionale rispetto a quelli con costume.',
    },
  },
  {
    id: 'baden-kurhaus-lichtentaler',
    cityId: 'baden-baden',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Kurhaus, Casinò e Lichtentaler Allee',
    namePl: 'Kurhaus / Lichtentaler Allee',
    zone: 'Terme Imperiali e Abbazie UNESCO',
    type: 'monumento',
    stars: 1,
    categories: ['artistico', 'ambientale'],
    unesco: {
      officialName: 'The Great Spa Towns of Europe (Baden-Baden)',
      year: 2021,
      criterion: '(ii)(iii)',
    },
    lat: 48.7595,
    lon: 8.2371,
    description: {
      presentation:
        'Il portico corinzio bianco del Kurhaus con il fastoso Casinò ottocentesco — definito da Marlene Dietrich «il più bello del mondo» — apre la scenografica passeggiata botanica di oltre due chilometri della Lichtentaler Allee lungo il torrente Oos.',
      historicalContext:
        'Costruito nel 1824 da Friedrich Weinbrenner e poi decorato internamente dagli impresari francesi Bénazet a immagine delle regge parigine, divenne fulcro della vita mondana europea dell’Ottocento.',
      artAndArchitecture:
        'Sotto le volte dorate del Casinò si susseguono la Sala Rossa, la Sala Bianca e la Sala d’Oro illuminata da lampadari in cristallo di Boemia; fuori, la Lichtentaler Allee collega ponticelli in ferro battuto, il Teatro neobarocco e il contemporaneo Museum Frieder Burda di Richard Meier.',
      visitExperience:
        'Al mattino è possibile partecipare alle visite guidate culturali dentro le sale del Casinò (prima dell’apertura al gioco pomeridiano) e poi passeggiare sotto platani e ginkgo secolari lungo l’Oos.',
    },
    practical: {
      recommendedTime: '1 ora 30 – 2 ore',
      locationAndAccess: 'Kaiserallee 1 e Lichtentaler Allee, Baden-Baden.',
      publicTransport: 'Bus 201 da Baden-Baden Bf fermata Kurhaus / Augustaplatz.',
      openingHoursNote: 'Viali della Lichtentaler Allee sempre aperti gratuitamente; visite guidate mattutine al Casinò attorno alle 10:00.',
      ticketsNote: 'Parco gratuito; visita guidata Casinò e Museum Frieder Burda a pagamento.',
      officialSite: 'https://www.baden-baden.com',
      accessibility: 'Viali interamente pianeggianti e asfaltati lungo il fiume.',
      tips: 'Abbinare alla passeggiata la visita al luminoso Museum Frieder Burda dedicato all’arte moderna e contemporanea.',
    },
  },
  {
    id: 'maulbronn-abbazia',
    cityId: 'baden-baden',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Abbazia Cistercense di Maulbronn',
    namePl: 'Kloster Maulbronn',
    zone: 'Terme Imperiali e Abbazie UNESCO',
    type: 'santuario',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    unesco: {
      officialName: 'Maulbronn Monastery Complex',
      year: 1993,
      criterion: '(ii)(iv)',
    },
    lat: 49.0008,
    lon: 8.8130,
    description: {
      presentation:
        'Considerata il complesso monastico medievale meglio conservato a nord delle Alpi, questa cittadella cistercense cinta da mura e stagni pescosi rivela intatti in pietra ogni ambiente della vita conventuale dal XII al XVI secolo.',
      historicalContext:
        'Fondata nel 1147 e trasformata dopo la Riforma in celebre seminario evangelico frequentato fra gli altri da Johannes Kepler, Friedrich Hölderlin e Hermann Hesse (che vi ambientò «Narciso e Boccadoro»), custodisce perfino una rete idraulica medievale di canali intatta.',
      artAndArchitecture:
        'La basilica romanica con il magnifico atrio di transizione gotica («Paradies») e la croce lignea colossale si apre verso il chiostro perfetto dove spicca il raffinatissimo padiglione poligonale della fontana (Brunnenkapelle) scolpito a volte nervate fitte.',
      visitExperience:
        'Entrare dal portone fortificato nell’immenso cortile silenzioso circondato da granaio, cantine, mulino e chiostro fa fare un salto integrale di ottocento anni indietro nella storia.',
    },
    practical: {
      recommendedTime: '1 ora 30 – 2 ore',
      locationAndAccess: 'Klosterhof 5, Maulbronn (fra Karlsruhe e Stoccarda).',
      publicTransport: 'Da Stoccarda o Karlsruhe treno regionale fino a Maulbronn West o Mühlacker, poi bus breve fino a Kloster.',
      openingHoursNote: 'Marzo–ottobre tutti i giorni 9:30–17:30; inverno martedì–domenica 9:30–17:00.',
      ticketsNote: 'Corte esterna gratuita; biglietto d’ingresso per la clausura, chiesa e chiostro.',
      officialSite: 'https://www.kloster-maulbronn.de',
      accessibility: 'Chiostro e chiesa accessibili al pianterreno.',
      tips: 'La leggenda locale colloca proprio nel refettorio di Maulbronn l’invenzione dei celebri ravioli svevi Maultaschen durante la Quaresima.',
    },
  },
  {
    id: 'costanza-tubinga-reichenau',
    cityId: 'baden-baden',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Isola Monastica di Reichenau UNESCO e Tubinga',
    namePl: 'Klosterinsel Reichenau / Tübingen',
    zone: 'Terme Imperiali e Abbazie UNESCO',
    type: 'santuario',
    stars: 2,
    categories: ['religioso', 'artistico', 'ambientale'],
    unesco: {
      officialName: 'Monastic Island of Reichenau',
      year: 2000,
      criterion: '(iii)(iv)(vi)',
    },
    lat: 47.6975,
    lon: 9.0622,
    description: {
      presentation:
        'Collegata alle rive occidentali del Lago di Costanza da un lungo viale alberato su argine, l’Isola di Reichenau conserva tre chiese medievali dei secoli IX–XI tra orti e serre fiorite; lungo la rotta da Stoccarda merita sosta anche la pittoresca città universitaria di Tubinga sul Neckar.',
      historicalContext:
        'Fondata nel 724 da san Pirmino, l’Abbazia benedettina di Reichenau fu tra i massimi centri spirituali e scrittorî dell’Impero carolingio e ottoniano.',
      artAndArchitecture:
        'Nella chiesa di San Giorgio a Oberzell rifulge uno dei cicli di affreschi ottoniani più preziosi ed estesi anteriori all’anno Mille in Europa, raffigurante i miracoli di Cristo, accanto alle chiese di Mittelzell e Niederzell.',
      visitExperience:
        'Visitabile idealmente in bicicletta da Costanza tra campi di ortaggi e sponde silenziose del lago, mentre a Tubinga incanta la fila colorata delle case studentesche lungo il Neckar davanti all’Hölderlinturm.',
    },
    practical: {
      recommendedTime: 'Mezza giornata su Reichenau',
      locationAndAccess: 'Isola di Reichenau sul Lago di Costanza (presso Costanza).',
      publicTransport: 'Treno regionale Seehas da Costanza fino alla stazione «Reichenau (Baden)» e poi bus 204 sull’isola; oppure battello estivo da Costanza.',
      openingHoursNote: 'Chiesa di San Giorgio visitabile solitamente in fasce orarie limitate (o tramite visite guidate locali per proteggere gli affreschi dall’umidità).',
      ticketsNote: 'Piccolo contributo museale per l’isola e le visite guidate agli affreschi.',
      officialSite: 'https://www.reichenau-tourismus.de',
      accessibility: 'Isola completamente pianeggiante.',
      tips: 'Verificare gli orari precisi d’accesso controllato in San Giorgio di Oberzell presso l’ufficio turistico di Mittelzell prima di recarvisi.',
    },
  },
  {
    id: 'ulma-cattedrale',
    cityId: 'ulma',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Cattedrale di Ulma (Ulmer Münster)',
    namePl: 'Ulmer Münster',
    zone: 'Ulma sul Danubio e Isola di Mainau',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 48.3986,
    lon: 9.9923,
    description: {
      presentation:
        'Con la sua immensa torre occidentale alta 161,53 metri visibile a decine di chilometri nella piana svevo-bavarese, l’Ulmer Münster detiene il campanile più alto di qualsiasi chiesa al mondo.',
      historicalContext:
        'Voluta e interamente finanziata dai cittadini di Ulma fin dal 1377 per superare la cattedrale vescovile di Costanza, la chiesa — divenuta protestante nel 1530 — vide completata la sua guglia solo nel 1890 sull’originale progetto medievale di Ulrich Ensinger e Matthäus Böblinger.',
      artAndArchitecture:
        'Nell’ampia aula gotica a cinque navate si ammirano gli stalli lignei del coro intagliati da Jörg Syrlin il Vecchio (1469-1474) con busti di filosofi e sibille dell’antichità accanto ai profeti biblici.',
      visitExperience:
        'La salita a piedi lungo la scala a chiocciola di 768 gradini fino alla terza piattaforma a oltre centoquaranta metri d’altezza svela uno straordinario panorama dal Danubio fino alla cresta alpina.',
    },
    practical: {
      recommendedTime: '1 ora 15',
      locationAndAccess: 'Münsterplatz 21, centro di Ulma.',
      publicTransport: '8 min a piedi lungo la Bahnhofstraße direttamente da Ulm Hbf (sulla linea ICE Stoccarda–Monaco).',
      openingHoursNote: 'Aperta tutti i giorni circa 9:00–17:00/18:00 (verificare eventuali limitazioni per restauri sulle piattaforme alte della torre).',
      ticketsNote: 'Ingresso basilica gratuito; salita sulla torre a pagamento.',
      officialSite: 'https://www.ulmer-muenster.de',
      accessibility: 'Navata priva di barriere; salita alla torre esclusivamente tramite scale a chiocciola.',
      tips: 'Osservare sul colmo del tetto della navata il piccolo «Passero di Ulma» (Ulmer Spatz), simbolo cittadino della tenacia e dell’ingegno costruttivo.',
    },
  },
  {
    id: 'ulma-fischerviertel',
    cityId: 'ulma',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Quartiere dei Pescatori (Fischerviertel) e Mura sul Danubio',
    namePl: 'Fischer- und Gerberviertel Ulm',
    zone: 'Ulma sul Danubio e Isola di Mainau',
    type: 'quartiere',
    stars: 1,
    categories: ['storico'],
    lat: 48.3958,
    lon: 9.9912,
    description: {
      presentation:
        'Dove il torrente Blau si getta nel Danubio tra canali, ruote di vecchi mulini e passerelle in legno, il quartiere dei pescatori e dei conciatori conserva intatto l’aspetto fiabesco della vecchia Ulma scampata ai bombardamenti.',
      historicalContext:
        'Abitato sin dal Medioevo da barcaioli, conciatori e mugnai sul confine tra terraferma e fiume, ospita il pittoresco Schiefes Haus («Casa Storta») del XV secolo inserito nei primati come albergo più inclinato del mondo.',
      artAndArchitecture:
        'Le facciate a graticcio bianco e nero sporgono inclinate sopra i rami d’acqua del Blau, incorniciate subito a sud dal camminamento cinquecentesco sopra le mura della città (Stadtmauer) lungo il Danubio fino alla torre storica Metzgerturm.',
      visitExperience:
        'Dopo aver girovagato tra vicoli e ponticelli del Fischerviertel, la passeggiata sul camminamento sopraelevato lungo la sponda del Danubio regala una vista incantevole sulle due sponde bavarese (Neu-Ulm) e sveva.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Fischergasse e Schwörhausgasse, tra il Duomo e il Danubio.',
      publicTransport: 'A 5 min a piedi a sud dall’Ulmer Münster.',
      openingHoursNote: 'Quartiere e passeggiata sulle mura sempre accessibili.',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://tourismus.ulm.de',
      accessibility: 'In larga parte accessibile nonostante alcuni ponti con leggeri gradini.',
      tips: 'Vedere anche la colorata facciata affrescata del vicino Municipio rinascimentale con orologio astronomico fra il Duomo e il fiume.',
    },
  },
  {
    id: 'costanza-mainau-lago',
    cityId: 'ulma',
    voivodeshipId: 'baden-wurttemberg',
    nameIt: 'Costanza e Isola Fiorita di Mainau sul Bodensee',
    namePl: 'Konstanz / Blumeninsel Mainau',
    zone: 'Ulma sul Danubio e Isola di Mainau',
    type: 'natura',
    stars: 1,
    categories: ['ambientale', 'storico'],
    lat: 47.7052,
    lon: 9.1956,
    description: {
      presentation:
        'Adagiate sull’estremità occidentale del Lago di Costanza (Bodensee) al confine con la Svizzera, la storica città conciliare di Costanza — intatta perché scambiata come città di frontiera illuminata nella notte bellica — si unisce ai giardini esotici dell’Isola di Mainau.',
      historicalContext:
        'Nel 1414-1418 Costanza ospitò il Concilio ecumenico che ricompose lo Scisma d’Occidente ed elesse papa Martino V nel maestoso edificio portuale del Konzil; dal 1932 l’isola di Mainau divenne un parco botanico mondiale grazie alla famiglia svedese dei conti Bernadotte.',
      artAndArchitecture:
        'Lungo quarantacinque ettari di parco insulare fioriscono in successione milioni di tulipani primaverili, rododendri, oltre mille varietà di rose estive e dalie autunnali intorno al castello barocco dell’Ordine Teutonico e alla casa delle farfalle tropicali.',
      visitExperience:
        'Da Costanza si arriva a Mainau con un piacevole battello estivo attraversando le acque scintillanti del lago oppure in bus cittadino fino alla passerella pedonale.',
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Insel Mainau e Hafenstraße / Niederburg a Costanza.',
      publicTransport: 'Treni da Stoccarda, Offenburg (Schwarzwaldbahn) o Ulma per Konstanz Bf; poi bus urbano 4/13 o battello BSB per Mainau.',
      openingHoursNote: 'Mainau aperta tutto l’anno dall’alba al tramonto; centro storico di Costanza sempre aperto.',
      ticketsNote: 'Ingresso a pagamento sull’isola di Mainau (sconti tardo pomeriggio).',
      officialSite: 'https://www.mainau.de',
      accessibility: 'Viali principali e passerelle fiorite comodamente accessibili.',
      tips: 'Nel centro storico di Costanza (Niederburg) ammirare il Münster medievale, l’edificio del Konzil al porto e la rotante statua satirica «Imperia».',
    },
  },

  // ==================== SASSONIA ====================
  {
    id: 'dresda-frauenkirche',
    cityId: 'dresda',
    voivodeshipId: 'sassonia',
    nameIt: 'Frauenkirche e Neumarkt',
    namePl: 'Frauenkirche Dresden',
    zone: 'Neumarkt, Zwinger, Castello e Svizzera Sassone',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 51.0519,
    lon: 13.7416,
    highlights: [
      { title: 'Ricostruzione archeologica e pietre scure', detail: 'I blocchi originali anneriti dal fuoco del 1945 reinseriti esattamente al loro posto d’origine.' },
      { title: 'Piattaforma sulla cupola a 67 metri', detail: 'Veduta indimenticabile sul Neumarkt e sull’ansa barocca dell’Elba.' },
    ],
    description: {
      presentation:
        'Icona della rinascita civile e architettonica d’Europa, la grande chiesa luterana della Frauenkirche domina con la sua cupola in pietra «a campana» il salotto barocco ricostruito del Neumarkt.',
      historicalContext:
        'Progettata da George Bähr fra il 1726 e il 1743 e crollata due giorni dopo i terribili bombardamenti alleati del 13-15 febbraio 1945, rimase per quarantacinque anni un cumulo di macerie come monito contro la guerra fino al miracolo della ricostruzione internazionale (1994-2005).',
      artAndArchitecture:
        'L’edificio a pianta centrale è sormontato da una maestosa cupola interamente in arenaria dell’Elba; dentro sorprende lo spazio luminoso in bianco, oro e azzurro pastello con tre ordini di gallerie lignee rivolte verso l’organo Kern e l’altare barocco.',
      visitExperience:
        'Visitare sia la sala interna gratuita sia la salita alla lanterna della cupola (in parte con ascensore e ultima rampa a piedi) è indispensabile per comprendere la storia e la geografia di Dresda.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Neumarkt, centro storico (Altstadt) di Dresda.',
      publicTransport: 'Tram 1/2/3/4/7/12 fermata Altmarkt o Pirnaischer Platz.',
      openingHoursNote: 'Aperta per visite turistiche dal lunedì al venerdì generalmente 10:00–11:30 e 13:00–17:30 (orari ridotti nei weekend per funzioni religiose).',
      ticketsNote: 'Chiesa gratuita; biglietto a pagamento per la salita panoramica alla cupola.',
      officialSite: 'https://www.frauenkirche-dresden.de',
      accessibility: 'Aula centrale priva di barriere; l’ultimo tratto ripido della cupola ha rampe e scale.',
      tips: 'Alzando gli occhi verso il lato nord-ovest della chiesa, si distinguono chiaramente i blocchi originali scuri catalogati uno ad uno prima della ricostruzione.',
    },
  },
  {
    id: 'dresda-zwinger',
    cityId: 'dresda',
    voivodeshipId: 'sassonia',
    nameIt: 'Zwinger e Pinacoteca degli Antichi Maestri (Raffaello)',
    namePl: 'Dresdner Zwinger / Gemäldegalerie Alte Meister',
    zone: 'Neumarkt, Zwinger, Castello e Svizzera Sassone',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 51.0531,
    lon: 13.7339,
    highlights: [
      { title: 'Madonna Sistina di Raffaello', detail: 'Uno dei dipinti rinascimentali italiani più noti del pianeta con i due celebretti angioletti alla base.' },
      { title: 'Collezione delle Porcellane e Kronentor', detail: 'La porta coronata dorata e la più vasta raccolta di porcellane cinesi e di Meißen al mondo.' },
    ],
    description: {
      presentation:
        'Complesso tardo-barocco di festosa eleganza teatrale ideato da Matthäus Daniel Pöppelmann e dallo scultore Balthasar Permoser, lo Zwinger racchiude un cortile monumentale a portici e fontane insieme a tre grandi musei guidati dalla celebre Gemäldegalerie Alte Meister.',
      historicalContext:
        'Iniziato nel 1710 per volontà di Augusto il Forte come aranceto, spazio per tornei e feste di corte, fu completato nell’Ottocento dall’ala neorinascimentale di Gottfried Semper per ospitare i dipinti raccolti dai principi elettori sassoni.',
      artAndArchitecture:
        'Il palazzo mescola leggerezza decorativa rococò, ninfei d’acqua con sculture (Nymphenbad) e la celebre Porta della Corona sormontata da quattro aquile dorate; nella pinacoteca trionfano Raffaello (Madonna Sistina), Giorgione (Venere dormiente), Canaletto, Vermeer e Rembrandt.',
      visitExperience:
        'Anche nei periodi di lavori di pavimentazione nel cortile centrale, le gallerie e la passeggiata sulle terrazze superiori restano accessibili regalando scorci unici sulle cupole del centro.',
    },
    practical: {
      recommendedTime: '2 ore 30 – 3 ore',
      locationAndAccess: 'Theaterplatz 1 / Sophienstraße, Dresda.',
      publicTransport: 'Tram fermata Postplatz o Theaterplatz.',
      openingHoursNote: 'Cortile aperto ogni giorno 6:00–20:00; Musei (Alte Meister, Porcellane, Salone Matematico-Fisico) martedì–domenica 10:00–17:00/18:00.',
      ticketsNote: 'Cortile e passeggiate sulle gallerie esterne gratuiti; biglietto unico Zwinger per tutti i musei interni.',
      officialSite: 'https://www.skd.museum',
      accessibility: 'Ascensori in tutti i plessi museali della Semperbau.',
      tips: 'Non trascurare il piccolo ma affascinante Mathematisch-Physikalischer Salon con globi terrestri, telescopi e automi rinascimentali inclusi nel biglietto dello Zwinger.',
    },
  },
  {
    id: 'dresda-semperoper',
    cityId: 'dresda',
    voivodeshipId: 'sassonia',
    nameIt: 'Semperoper e Theaterplatz',
    namePl: 'Semperoper Dresden',
    zone: 'Neumarkt, Zwinger, Castello e Svizzera Sassone',
    type: 'monumento',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 51.0545,
    lon: 13.7352,
    description: {
      presentation:
        'Affacciata sull’elegante Theaterplatz tra lo Zwinger e l’Elba, la Semperoper è uno dei teatri d’opera più celebri e acusticamente perfetti del mondo, luogo di prime storiche di Richard Wagner e Richard Strauss.',
      historicalContext:
        'Eretto per la prima volta nel 1841 da Gottfried Semper, ricostruito dopo un incendio nel 1878 dal figlio Manfred Semper e poi risorto fedelmente dalle macerie della Seconda guerra mondiale con la riapertura solenne nel febbraio 1985.',
      artAndArchitecture:
        'L’esedra curvilinea neorinascimentale in pietra arenaria culmina nella quadriga in bronzo di Dioniso e Arianna sopra il timpano; dentro stupiscono il foyer rivestito in finti marmi policromi stuccati (stucco lustro) e la sala in velluto rosso e oro.',
      visitExperience:
        'Chi non riesce ad assistere a una serata della Sächsische Staatskapelle può partecipare alle visite guidate diurne multilingui nei foyer e nella platea.',
    },
    practical: {
      recommendedTime: '45 min (visita guidata)',
      locationAndAccess: 'Theaterplatz 2, Altstadt.',
      publicTransport: 'Tram 4/8/9 fermata Theaterplatz.',
      openingHoursNote: 'Visite guidate giornaliere secondo il calendario delle prove teatrali.',
      ticketsNote: 'Biglietto visita guidata acquistabile online o all’ingresso.',
      officialSite: 'https://www.semperoper.de',
      accessibility: 'Accessibile durante visite e spettacoli.',
      tips: 'Prenotare in anticipo un biglietto d’opera o balletto anche nei palchi laterali a prezzi molto ragionevoli rispetto ad altri grandi teatri europei.',
    },
  },
  {
    id: 'dresda-castello-grunes',
    cityId: 'dresda',
    voivodeshipId: 'sassonia',
    nameIt: 'Castello Reale e Volta Verde (Grünes Gewölbe)',
    namePl: 'Residenzschloss / Grünes Gewölbe',
    zone: 'Neumarkt, Zwinger, Castello e Svizzera Sassone',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.0528,
    lon: 13.7369,
    description: {
      presentation:
        'L’antica dimora rinascimentale dei principi elettori e re di Sassonia ospita oggi i musei più preziosi d’Europa nel campo dell’oreficeria, dell’armeria reale e delle collezioni di tesori: la Volta Verde (Grünes Gewölbe) e la Camera Turca.',
      historicalContext:
        'Voluto da Augusto il Forte fra il 1723 e il 1730 come camera delle meraviglie aperta ai visitatori scelti, il Grünes Gewölbe storico custodisce oltre tremila capolavori di oreficeria, pietre preziose, avorio e smalti — oggi restituiti all’antico splendore nelle sale specchiate di corte.',
      artAndArchitecture:
        'Oltre alla Historisches Grünes Gewölbe (con ingresso rigidamente contingentato tramite camera stagna climatizzata) e alla luminosa Neues Grünes Gewölbe (dove brilla la Corte del Gran Mogol a Delhi di Dinglinger), meritano la sala delle Armi nella Rüstkammer e lo splendido cortile rinascimentale coperto da David Chipperfield.',
      visitExperience:
        'Il palazzo riunisce almeno cinque grandi musei statali sotto un solo tetto e rappresenta la tappa museale imperdibile insieme allo Zwinger.',
    },
    practical: {
      recommendedTime: '2 ore 30 – 3 ore',
      locationAndAccess: 'Taschenberg 2 / Schloßstraße, di fronte alla Hofkirche.',
      publicTransport: 'Tram fermate Altmarkt, Postplatz o Theaterplatz.',
      openingHoursNote: 'Mercoledì–lunedì 10:00–18:00 (chiuso il martedì!).',
      ticketsNote: 'OBBLIGATORIA prenotazione anticipata con fascia oraria specifica sul sito skd.museum per l’Historisches Grünes Gewölbe; il biglietto standard Residenzschloss copre tutto il resto senza fascia fissa.',
      officialSite: 'https://www.skd.museum',
      accessibility: 'Ascensori e rampe coprono tutto il castello.',
      tips: 'Ricordare che — a differenza di molti musei chiusi il lunedì — il Castello Reale di Dresda riposa il MARTEDÌ.',
    },
  },
  {
    id: 'dresda-terrazza-principi',
    cityId: 'dresda',
    voivodeshipId: 'sassonia',
    nameIt: 'Terrazza di Brühl, Hofkirche e Processione dei Principi',
    namePl: 'Brühlsche Terrasse / Fürstenzug',
    zone: 'Neumarkt, Zwinger, Castello e Svizzera Sassone',
    type: 'monumento',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 51.0533,
    lon: 13.7396,
    description: {
      presentation:
        'Due icone immediate dell’Altstadt lungo l’Elba: l’immenso mosaico lungo 102 metri in piastrelle di porcellana di Meißen del Corteo dei Principi (Fürstenzug) e la passeggiata panoramica sopraelevata sugli antichi bastioni di Brühl, detta fin dal Settecento «il balcone d’Europa».',
      historicalContext:
        'Il Fürstenzug, realizzato su 24.000 piastrelle in porcellana di Meißen fra il 1904 e il 1907 per resistere alle intemperie, raffigura ottocento anni di storia dei sovrani sassoni della casa di Wettin e sopravvisse quasi miracolosamente intatto alle tempeste di fuoco del 1945.',
      artAndArchitecture:
        'Dalla scalinata monumentale della Brühlsche Terrasse si abbraccia l’ansa dell’Elba tra i ponti storici, la Cattedrale cattolica di corte (Kathedrale Sanctissimae Trinitatis o Hofkirche) opera dell’architetto italiano Gaetano Chiaveri, l’Albertinum e l’Accademia delle Arti con la cupola a «spremiagrumi» dorato.',
      visitExperience:
        'Passeggiare dalla Chiesa cattolica al ponte Albertbrücke lungo le terrazze verdi sull’Elba prima di attraversare l’Augustusbrücke verso il quartiere creativo della Neustadt.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Augustusstraße (Fürstenzug) e Georg-Treu-Platz (Brühlsche Terrasse).',
      publicTransport: 'Centro storico pedonale.',
      openingHoursNote: 'Accesso continuo 24 ore su 24.',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://www.dresden.de',
      accessibility: 'Accesso pianeggiante sia da Piazza del Castello sia dal lato dell’Albertinum tramite rampe.',
      tips: 'Proseguire al di là dell’Augustusbrücke fino alla dorata statua equestre del «Goldener Reiter» e alle botteghe della Neustadt.',
    },
  },
  {
    id: 'dresda-bastei',
    cityId: 'dresda',
    voivodeshipId: 'sassonia',
    nameIt: 'Parco Nazionale della Svizzera Sassone e Ponte Bastei',
    namePl: 'Nationalpark Sächsische Schweiz / Basteibrücke',
    zone: 'Neumarkt, Zwinger, Castello e Svizzera Sassone',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale', 'artistico'],
    lat: 50.9619,
    lon: 14.0731,
    description: {
      presentation:
        'A soli quaranta chilometri a monte dell’Elba da Dresda, giganteschi torrioni verticali di arenaria chiara scolpiti dall’erosione si ergono a strapiombo sopra il fiume, collegati in quota dal vertiginoso ponte ad archi della Bastei.',
      historicalContext:
        'Scoperti dai pittori romantici come Caspar David Friedrich e Bernardo Bellotto, questi massicci tabulari ospitarono roccaforti rupestri medievali come il Felsenburg Neurathen e dal 1851 sono attraversati dallo spettacolare ponte panoramico in pietra costruito appositamente per gli escursionisti.',
      artAndArchitecture:
        'La passerella della Basteibrücke lunga 76 metri s’insinua a quasi duecento metri sopra il letto azzurro dell’Elba fra guglie calcareo-arenacee modellate da vento e acqua, regalando vedute spettacolari verso la fortezza sommitale del Königstein.',
      visitExperience:
        'In treno S-Bahn S1 da Dresda si scende a Kurort Rathen, si attraversa il fiume su un pittoresco traghetto a fune silenzioso (Gierseilfähre) e si sale in 45 minuti di sentiero ombreggiato fino alle terrazze del Bastei.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno',
      locationAndAccess: 'Basteistraße, Lohmen / Kurort Rathen (Svizzera Sassone).',
      publicTransport: 'Da Dresda Hbf o Neustadt S-Bahn S1 ogni 30 min fino a Kurort Rathen (35 min), poi battello a fune e sentiero pedonale in salita.',
      openingHoursNote: 'Ponte Bastei e Parco Nazionale sempre aperti gratuitamente.',
      ticketsNote: 'Parco e Ponte Bastei gratuiti; piccolo biglietto per la rocca rupestre Neurathen e traghetto sul fiume.',
      officialSite: 'https://www.nationalpark-saechsische-schweiz.de',
      accessibility: 'Il lato stradale verso l’hotel Bastei permette arrivo diretto in auto/bus fino ai belvedere principali con pendenze dolci.',
      tips: 'Arrivare prima delle 9:30 del mattino per ammirare la nebbia che sale dai boschi sopra l’Elba in totale quiete; abbinabile alla maestosa Fortezza di Königstein.',
    },
  },
  {
    id: 'lipsia-thomaskirche',
    cityId: 'lipsia',
    voivodeshipId: 'sassonia',
    nameIt: 'Chiesa di San Tommaso (Thomaskirche)',
    namePl: 'Thomaskirche Leipzig',
    zone: 'Centro Musicale, Passaggi e Monumento 1813',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    lat: 51.3394,
    lon: 12.3724,
    description: {
      presentation:
        'Uno dei luoghi sacri della musica mondiale: nella gotica Thomaskirche Johann Sebastian Bach fu maestro di coro (Thomaskantor) dal 1723 fino alla morte nel 1750, componendo qui le sue più celebri passioni e cantate.',
      historicalContext:
        'Costruita fra il XIII e il XV secolo come chiesa agostiniana tardo-gotica dall’alto tetto spiovente, accolse la predicazione di Martin Lutero nel 1539 e il battesimo di Richard Wagner, prima che le spoglie di Bach vi fossero traslate solennemente nel 1950.',
      artAndArchitecture:
        'L’ampio interno luminoso a tre navate custodisce davanti all’altare la lastra tombale bronzea di Bach sempre ornata di fiori freschi, due grandi organi (tra cui il moderno Bach-Orgel) e la vetrata novecentesca dedicata al compositore; sul sagrato esterno sorge il celebre monumento bronzeo ottocentesco.',
      visitExperience:
        'Ogni venerdì alle 18:00 e sabato alle 15:00 il celebre coro maschile ottocentesco dei Thomanerchor esegue i tradizionali mottetti (Motette) proprio come ai tempi di Bach.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Thomaskirchhof 18, centro pedonale di Lipsia.',
      publicTransport: 'S-Bahn fermata Leipzig Markt o tram fermata Goerdelerring / Thomaskirche.',
      openingHoursNote: 'Aperta tutti i giorni circa 9:00–18:00 (salvo funzioni o prove del coro).',
      ticketsNote: 'Ingresso basilica gratuito; piccolo contributo simbolico per assistere ai mottetti del venerdì e sabato.',
      officialSite: 'https://www.thomaskirche.org',
      accessibility: 'Ingresso privo di barriere a livello stradale.',
      tips: 'Di fronte alla facciata sud della chiesa si entra direttamente nel moderno e interattivo Bach-Museum.',
    },
  },
  {
    id: 'lipsia-nikolaikirche',
    cityId: 'lipsia',
    voivodeshipId: 'sassonia',
    nameIt: 'Nikolaikirche (Chiesa della Rivoluzione Pacifica 1989)',
    namePl: 'Nikolaikirche Leipzig',
    zone: 'Centro Musicale, Passaggi e Monumento 1813',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    lat: 51.3404,
    lon: 12.3785,
    description: {
      presentation:
        'La più grande e antica chiesa di Lipsia unisce un sorprendente interno neoclassico a colonne palmizie in colori pastello al ricordo incancellabile dell’autunno del 1989, quando dalle sue preghiere per la pace partì la Rivoluzione Pacifica che portò al crollo del Muro di Berlino.',
      historicalContext:
        'Fondata nel 1165 attorno alla nascita urbana di Lipsia e trasformata tra il 1784 e il 1797 in luminosa sala classicista da Johann Carl Friedrich Dauthe, divenne dal 1982 il punto di ritrovo delle preghiere del lunedì (Friedensgebete) culminate il 9 ottobre 1989 nella marcia pacifica di 70.000 cittadini senza un solo colpo sparato.',
      artAndArchitecture:
        'L’aula interna stupisce per i pilastri scanalati i cui capitelli si aprono in foglie di palma verdi e rosa pallido sotto volte a cassettoni, mentre all’esterno una colonna isolata riproduce il capitello palmizio come monumento civico al 1989.',
      visitExperience:
        'A pochi passi verso Augustusplatz meritano l’accostamento con il vicino museo Zeitgeschichtliches Forum dedicato alla storia della DDR e alla vita sotto la dittatura e la svolta del 1989.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Nikolaikirchhof 3, Lipsia.',
      publicTransport: 'Tram fermata Augustusplatz o S-Bahn Markt (5 min a piedi).',
      openingHoursNote: 'Aperta lunedì–sabato 10:00–18:00 (domenica dopo le funzioni).',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://www.nikolaikirche.de',
      accessibility: 'Navata priva di barriere.',
      tips: 'Completare la visita entrando al vicino museo gratuito Zeitgeschichtliches Forum in Grimmaische Straße 6.',
    },
  },
  {
    id: 'lipsia-museo-bach-rathaus',
    cityId: 'lipsia',
    voivodeshipId: 'sassonia',
    nameIt: 'Museo Bach e Vecchio Municipio (Altes Rathaus)',
    namePl: 'Bach-Museum / Altes Rathaus Leipzig',
    zone: 'Centro Musicale, Passaggi e Monumento 1813',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 51.3396,
    lon: 12.3746,
    description: {
      presentation:
        'Nell’elegante casa mercantile dei Bose proprio di fronte a San Tommaso, dove la famiglia di amici intimi di Bach abitava al tempo del compositore, si trova il museo più importante al mondo dedicato a Bach, a due passi dalla magnifica facciata rinascimentale dell’Altes Rathaus.',
      historicalContext:
        'Il Vecchio Municipio del 1556, lungo novanta metri su Marktplatz, venne eretto in soli nove mesi da Hieronymus Lotter ed è uno dei palazzi civici rinascimentali più imponenti della Germania.',
      artAndArchitecture:
        'Il Bach-Museum espone spartiti autografi originali, strumenti musicali dell’epoca e postazioni d’ascolto in cui esaminare ogni cantata o concerto; nell’Altes Rathaus si conserva invece il più celebre ritratto autentico di Bach dipinto da Haussmann nel 1748 all’interno dello Stadtgeschichtliches Museum.',
      visitExperience:
        'Tra i due edifici si attraversa la Marktplatz dove un medaglione sul selciato celebra i momenti storici della città fieristica.',
    },
    practical: {
      recommendedTime: '1 ora 30',
      locationAndAccess: 'Thomaskirchhof 15–16 e Markt 1, Lipsia.',
      publicTransport: 'S-Bahn fermata Leipzig Markt.',
      openingHoursNote: 'Martedì–domenica 10:00–18:00 (lunedì chiuso).',
      ticketsNote: 'Biglietti moderati per ciascun museo (gratis ogni primo mercoledì del mese allo Stadtgeschichtliches Museum).',
      officialSite: 'https://www.bachmuseumleipzig.de',
      accessibility: 'Ascensori presenti in entrambi gli edifici.',
      tips: 'Nel Bach-Museum provare la sala del Tesoro (Schatzkammer) e la sala interattiva d’ascolto con gli strumenti barocchi originali.',
    },
  },
  {
    id: 'lipsia-battaglia-nazioni',
    cityId: 'lipsia',
    voivodeshipId: 'sassonia',
    nameIt: 'Monumento alla Battaglia delle Nazioni (Völkerschlachtdenkmal)',
    namePl: 'Völkerschlachtdenkmal',
    zone: 'Centro Musicale, Passaggi e Monumento 1813',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 51.3124,
    lon: 12.4133,
    description: {
      presentation:
        'Colosso in granito e cemento alto novantuno metri alla periferia sud-orientale di Lipsia, celebra il centenario della decisiva Battaglia delle Nazioni dell’ottobre 1813 in cui le armate alleate sconfissero Napoleone.',
      historicalContext:
        'Inaugurato nel 1913 su progetto dell’architetto Bruno Schmitz con l’enorme vasca riflettente frontale, sorge esattamente sul luogo di uno degli scontri terrestri più sanguinosi prima della Prima guerra mondiale con mezzo milione di soldati sul campo.',
      artAndArchitecture:
        'All’interno la cripta solenne (Krypta) e la colossale Sala della Gloria (Ruhmeshalle) sono sorrette da giganti statue arcaiche di guerrieri alti dieci metri sotto una volta scolpita di oltre trecento cavalieri, offrendo un’impressione visiva unica in Germania.',
      visitExperience:
        'Un ascensore e una scala finale conducono alla terrazza panoramica sommitale a 91 metri sopra la piana di Lipsia, mentre il vicino Forum 1813 documenta in chiave storica europea gli eventi militari della campagna.',
    },
    practical: {
      recommendedTime: '1 ora 30',
      locationAndAccess: 'Straße des 18. Oktober 100, Lipsia sud-est.',
      publicTransport: 'Tram 2 o 15 fermata Völkerschlachtdenkmal o S-Bahn S1/S2/S3 fermata Leipzig Völkerschlachtdenkmal (15 min da Hbf).',
      openingHoursNote: 'Aprile–ottobre tutti i giorni 10:00–18:00; inverno fino alle 16:00.',
      ticketsNote: 'Biglietto a pagamento comprensivo di salita alla piattaforma.',
      officialSite: 'https://www.stadtgeschichtliches-museum-leipzig.de',
      accessibility: 'Ascensori fino ai due terzi dell’altezza e al Forum 1813; ultimi gradini fino alla cima.',
      tips: 'Provare l’acustica spettacolare dentro la Ruhmeshalle al piano mediano della rotonda.',
    },
  },
  {
    id: 'lipsia-passaggi-madler',
    cityId: 'lipsia',
    voivodeshipId: 'sassonia',
    nameIt: 'Passaggi Storici, Mädlerpassage e Auerbachs Keller',
    namePl: 'Mädlerpassage / Passagenhof Leipzig',
    zone: 'Centro Musicale, Passaggi e Monumento 1813',
    type: 'quartiere',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 51.3393,
    lon: 12.3752,
    description: {
      presentation:
        'Reinventata fra Ottocento e primo Novecento per trasformare i vecchi cortili mercantili della Fiera di Lipsia in gallerie coperte in ferro e vetro, la rete di Passagen del centro — guidata dall’elegante Mädlerpassage — è unica in Europa.',
      historicalContext:
        'All’ingresso della Mädlerpassage scendono fin dal 1525 le cantine storiche dell’Auerbachs Keller, dove lo studente Johann Wolfgang von Goethe si ispirò per l’ambientazione della celebre scena della taverna di Mefistofele nel «Faust».',
      artAndArchitecture:
        'Mädlerpassage (1912-1914) sfoggia una luminosa rotonda vetrata alta quattro piani circondata da botteghe e dalle statue in bronzo di Faust e Mefistofele; poco oltre si snodano Speck’s Hof (il più antico), Barthels Hof e Königshauspassage collegando l’intero centro storico al coperto.',
      visitExperience:
        'Un percorso urbano coperto ideale con qualsiasi tempo, perfetto per scoprire librerie, caffetterie ottocentesche (come Zum Arabischen Coffe Baum) e scorci architettonici liberty.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Grimmaische Straße 2–4, Mädlerpassage, centro di Lipsia.',
      publicTransport: 'A 2 min a piedi da Leipzig Markt S-Bahn.',
      openingHoursNote: 'Gallerie attraversabili tutto il giorno; negozi in orario diurno.',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://www.leipzig.travel',
      accessibility: 'Completamente pianeggiante.',
      tips: 'Toccare il piede in bronzo della statua di Faust all’ingresso delle scale per Auerbachs Keller (tradizione portafortuna per un ritorno a Lipsia).',
    },
  },
  {
    id: 'meissen-albrechtsburg-duomo',
    cityId: 'meissen-sassonia',
    voivodeshipId: 'sassonia',
    nameIt: 'Castello di Albrechtsburg e Duomo di Meißen',
    namePl: 'Albrechtsburg und Meißner Dom',
    zone: 'Meißen, Erzgebirge, Moritzburg e Bad Muskau',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.1662,
    lon: 13.4714,
    description: {
      presentation:
        'Sospeso su uno sperone roccioso sopra i tetti medievali rossi di Meißen e il nastro largo dell’Elba, il complesso congiunto dell’Albrechtsburg e del Duomo rappresenta il più antico castello-residenza tardo-gotico della Germania e la culla storica della Sassonia.',
      historicalContext:
        'Edificato dal 1471 da Arnold von Westfalen come palazzo signorile luminoso piuttosto che fortezza militare, ospitò dal 1710 al 1863 i primi forni segreti di Johann Friedrich Böttger dove fu scoperta in Europa la formula della porcellana bianca dura.',
      artAndArchitecture:
        'Il palazzo stupisce per la celebre scala a chiocciola esterna interamente traforata («Großer Wendelstein») e per le sorprendenti volte cellulari a cristallo (Zellengewölbe) nelle sale superiori; accanto sorge il Duomo gotico con i monumenti funerari in bronzo della Casa di Wettin.',
      visitExperience:
        'Si sale comodamente dal nucleo medievale di Meißen attraverso scalinate storiche o con l’ascensore panoramico nella roccia (Burgberg-Aufzug), godendo la vista sui vigneti dell’Elba.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Domplatz 1, Meißen (25 km a nord-ovest di Dresda).',
      publicTransport: 'S-Bahn S1 da Dresda Hbf ogni 30 min fino a Meißen Altstadt (35 min) oppure battello a vapore estivo sull’Elba.',
      openingHoursNote: 'Aperto tutti i giorni 10:00–18:00 (inverno fino alle 17:00).',
      ticketsNote: 'Cortile della Domplatz gratuito; biglietti separati o cumulativi per Albrechtsburg e Duomo.',
      officialSite: 'https://www.albrechtsburg-meissen.de',
      accessibility: 'L’ascensore Burgberg-Aufzug facilita la salita dal centro storico fino alla spianata del castello.',
      tips: 'Proseguire a piedi lungo il centro storico fino alla Frauenkirche che ospita al mondo il primo carillon di campane in porcellana di Meißen.',
    },
  },
  {
    id: 'meissen-manifattura-porcellane',
    cityId: 'meissen-sassonia',
    voivodeshipId: 'sassonia',
    nameIt: 'Manifattura Statale delle Porcellane di Meißen',
    namePl: 'Staatliche Porzellan-Manufaktur Meissen',
    zone: 'Meißen, Erzgebirge, Moritzburg e Bad Muskau',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 51.1558,
    lon: 13.4659,
    description: {
      presentation:
        'Fondata da Augusto il Forte nel 1710, è la più antica manifattura di porcellana dura europea, contraddistinta dal celebre marchio dipinto a mano delle due spade blu incrociate.',
      historicalContext:
        'Dopo secoli di costose importazioni dalla Cina e dal Giappone, l’alchimista Böttger e lo scienziato Tschirnhaus svelarono proprio in Sassonia il segreto dell’«oro bianco» a base di caolino, trasferendo i laboratori nei grandi spazi ottocenteschi della valle del Triebisch nel 1865.',
      artAndArchitecture:
        'Il complesso museale dell’Erlebniswelt Haus Meissen espone tremila capolavori di porcellana dal servizio «Cigno» barocco alle sculture zoologiche a grandezza quasi reale, oltre alle officine dimostrative dove gli artigiani modellano petali e dipingono a mano le decorazioni sottosmalto.',
      visitExperience:
        'Il tour guidato con audioguida (inclusa in italiano) conduce fra i banchi dei tornitori e dei pittori ceramisti prima di accedere al grande museo storico.',
    },
    practical: {
      recommendedTime: '1 ora 30',
      locationAndAccess: 'Talstraße 9, Meißen.',
      publicTransport: 'Fermata S-Bahn S1 «Meißen Triebischtal» (8 min a piedi lungo la Talstraße).',
      openingHoursNote: 'Aperto tutti i giorni 9:00–17:00 (estate 18:00).',
      ticketsNote: 'Biglietto visita laboratori dimostrativi + museo.',
      officialSite: 'https://www.meissen.com',
      accessibility: 'Completamente accessibile tramite ascensori.',
      tips: 'Sostare al caffè interno della manifattura dove persino tazzine e piatti sono ovviamente autentica porcellana di Meißen.',
    },
  },
  {
    id: 'sassonia-erzgebirge-unesco',
    cityId: 'meissen-sassonia',
    voivodeshipId: 'sassonia',
    nameIt: 'Monti Metalliferi (Erzgebirge UNESCO) e Freiberg',
    namePl: 'Montanregion Erzgebirge / Freiberg',
    zone: 'Meißen, Erzgebirge, Moritzburg e Bad Muskau',
    type: 'sito-storico',
    stars: 1,
    categories: ['storico', 'ambientale'],
    unesco: {
      officialName: 'Erzgebirge/Krušnohoří Mining Region',
      year: 2019,
      criterion: '(ii)(iii)(iv)',
      transnational: 'Sito transnazionale Germania–Repubblica Ceca',
    },
    lat: 50.9200,
    lon: 13.3435,
    description: {
      presentation:
        'I Monti Metalliferi al confine boemo furono dal XII al XX secolo uno dei maggiori distretti estrattivi d’Europa per argento, stagno, cobalto e uranio, lasciando città minerarie d’arte come Freiberg, Schneeberg e Annaberg-Buchholz e la grande tradizione dell’artigianato ligneo natalizio.',
      historicalContext:
        'Le ricchezze d’argento scoperte a Freiberg nel 1168 finanziarono la corte di Dresda e diedero origine qui alla prima Accademia Mineraria moderna del mondo (TU Bergakademie Freiberg, 1765) dove studiarono Alexander von Humboldt e Novalis.',
      artAndArchitecture:
        'Nel Duomo di Santa Maria a Freiberg brillano il portale romanico della Porta d’Oro (Goldene Pforte, 1230), il celebre pulpito a forma di tulipano e l’organo maggiore barocco di Gottfried Silbermann; poco fuori si visitano le gallerie storiche della miniera Reiche Zeche e il magnifico castello Freudenstein (museo mineralogico Terra Mineralia).',
      visitExperience:
        'Visitare Freiberg a quaranta minuti da Dresda unisce chiese gotiche, minerali fluorescenti da tutto il mondo e artigianato di schiaccianoci e archi luminosi.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno',
      locationAndAccess: 'Untermarkt / Schloss Freudenstein a Freiberg e distretto dell’Erzgebirge.',
      publicTransport: 'Treni RE3/RB30 frequenti da Dresda a Freiberg (35–40 min) e oltre verso Chemnitz.',
      openingHoursNote: 'Duomo e Terra Mineralia aperti tutto l’anno (verificare gli orari delle discese in miniera a Reiche Zeche su silberbergwerk-freiberg.de).',
      ticketsNote: 'Ingresso singolo per Duomo, Terra Mineralia e visite guidate in miniera.',
      officialSite: 'https://www.montanregion-erzgebirge.de',
      accessibility: 'Centro storico di Freiberg, Duomo e museo Terra Mineralia ben accessibili.',
      tips: 'Gli amanti dei minerali non devono perdere l’incredibile esposizione gratuita/ticket di Terra Mineralia dentro il Castello di Freudenstein.',
    },
  },
  {
    id: 'sassonia-moritzburg-muskau',
    cityId: 'meissen-sassonia',
    voivodeshipId: 'sassonia',
    nameIt: 'Castello di Moritzburg e Parco di Bad Muskau UNESCO',
    namePl: 'Schloss Moritzburg / Fürst-Pückler-Park Bad Muskau',
    zone: 'Meißen, Erzgebirge, Moritzburg e Bad Muskau',
    type: 'castello',
    stars: 2,
    categories: ['artistico', 'ambientale', 'storico'],
    unesco: {
      officialName: 'Muskauer Park / Park Mużakowski',
      year: 2004,
      criterion: '(i)(iv)',
      transnational: 'Sito transnazionale Germania–Polonia sul fiume Neisse',
    },
    lat: 51.1674,
    lon: 13.6795,
    description: {
      presentation:
        'Due icone paesaggistiche della Sassonia: a soli quattordici chilometri da Dresda il romantico castello barocco di caccia di Moritzburg adagiato in mezzo a un lago artificiale, e a nord-est sul fiume Neisse il gigantesco parco paesaggistico ottocentesco di Bad Muskau condiviso con la Polonia.',
      historicalContext:
        'Moritzburg venne ampliato da Augusto il Forte fra il 1723 e il 1733 con quattro imponenti torri cilindriche gialle riflesse nell’acqua; Bad Muskau fu invece creato dal 1815 dal principe Hermann von Pückler-Muskau come un’immensa «pittura paesaggistica fatta con piante, colline e fiumi».',
      artAndArchitecture:
        'A Moritzburg stupisce la Sala dei Mostri e delle Piume (Federzimmer) realizzata con milioni di piume d’uccelli esotici per Augusto il Forte, oltre al piccolo Fasanenschlösschen col faro interno sul lago; a Bad Muskau i grandi viali curvilinei superano con ponti leggeri la frontiera della Neisse unendo la parte tedesca (Neues Schloss) con le terrazze polacche di Łęknica.',
      visitExperience:
        'Moritzburg è amatissima tutto l’anno (anche per il celebre film fiabesco natalizio lì girato); Bad Muskau invita invece a lunghe passeggiate o gite in bici transfrontaliere senza passaporti fra due nazioni.',
    },
    practical: {
      recommendedTime: '2 ore per Moritzburg; mezza giornata per Bad Muskau',
      locationAndAccess: 'Schloßallee 1, Moritzburg; per Bad Muskau, Orangerieweg / Neues Schloss al confine polacco.',
      publicTransport: 'Per Moritzburg il suggestivo trenino storico a scartamento ridotto e vapore «Lößnitzgrundbahn» da Radebeul Ost oppure bus 477 da Dresden Neustadt; per Bad Muskau bus da Weißwasser.',
      openingHoursNote: 'Parco di Bad Muskau sempre aperto 24 ore su 24 gratuitamente; Castello di Moritzburg aperto da aprile a ottobre tutti i giorni e inverno per mostra natalizia.',
      ticketsNote: 'Parchi gratuiti; musei interni dei due castelli a pagamento.',
      officialSite: 'https://www.schloss-moritzburg.de',
      accessibility: 'Viali pianeggianti nei parchi; ponti di Bad Muskau privi di barriere.',
      tips: 'Raggiungere Moritzburg con il treno storico a vapore Lößnitzgrundbahn da Radebeul: un viaggio d’epoca fra i boschi e i laghetti della Sassonia.',
    },
  },

  // ==================== RENANIA SETTENTRIONALE-VESTFALIA ====================
  {
    id: 'colonia-duomo',
    cityId: 'colonia',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Duomo di Colonia (Kölner Dom)',
    namePl: 'Kölner Dom (Hohe Domkirche St. Petrus)',
    zone: 'Duomo UNESCO, Lungoreno e Chiese Romaniche',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    unesco: {
      officialName: 'Cologne Cathedral',
      year: 1996,
      criterion: '(i)(ii)(iv)',
    },
    lat: 50.9413,
    lon: 6.9583,
    highlights: [
      { title: 'Arca dei Re Magi', detail: 'Il più grande reliquiario d’oro e gemme del mondo occidentale dietro l’altare maggiore.' },
      { title: 'Crocifisso di Gerone e Vetrate di Richter', detail: 'Dalla scultura lignea monumentale ottoniana del X secolo fino alla celebre vetrata pixelata di Gerhard Richter.' },
    ],
    description: {
      presentation:
        'Con le due colossali torri in trachite scura alte 157,4 metri che si innalzano direttamente di fronte all’uscita della stazione centrale, il Duomo di Colonia è uno dei massimi capolavori del Gotico maturo mondiale e il monumento più visitato della Germania.',
      historicalContext:
        'Iniziata nel 1248 per custodire le reliquie dei Re Magi traslate da Milano da Federico Barbarossa nel 1164, la cattedrale fu interrotta nel XVI secolo per mancanza di fondi lasciando per tre secoli una gru medievale sulla torre incompleta fino al grandioso completamento ottocentesco (1842-1880).',
      artAndArchitecture:
        'La volta della navata centrale raggiunge i quarantatré metri d’altezza in un’ascesa verticale impressionante, illuminata da vetrate trecentesche, dal trittico dei Santi Patroni di Stefan Lochner e dalla celebrata vetrata astratta di Gerhard Richter del 2007 formata da 11.263 quadrati di vetro colorato.',
      visitExperience:
        'Imperdibile anche la discesa nella Camera del Tesoro (Domschatzkammer) e la salita di 533 gradini a spirale fino al belvedere sotto la campana di San Pietro da ventiquattro tonnellate.',
    },
    practical: {
      recommendedTime: '1 ora 30',
      locationAndAccess: 'Domkloster 4, esattamente davanti a Köln Hauptbahnhof.',
      publicTransport: 'Treni ICE, S-Bahn e U-Bahn fermata Köln Hbf / Dom.',
      openingHoursNote: 'Aperto tutti i giorni generalmente 6:00–20:00 (visita turistica sospesa durante le funzioni religiose); torre e tesoro 9:00–17:00/18:00.',
      ticketsNote: 'Navata ad accesso gratuito (offerta apprezzata); biglietto moderato per la salita alla torre sud e per il Tesoro.',
      officialSite: 'https://www.koelner-dom.de',
      accessibility: 'Accesso laterale a livello per navata e Tesoro; salita alla torre solo a piedi.',
      tips: 'Entrare verso le 8:30 del mattino per godere della navata in silenzio prima dell’arrivo dei grandi gruppi.',
    },
  },
  {
    id: 'colonia-museo-ludwig-romano',
    cityId: 'colonia',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Museo Ludwig e Museo Romano-Germanico',
    namePl: 'Museum Ludwig / Römisch-Germanisches Museum',
    zone: 'Duomo UNESCO, Lungoreno e Chiese Romaniche',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 50.9408,
    lon: 6.9602,
    description: {
      presentation:
        'Proprio ai piedi del lato orientale del Duomo si affiancano due grandi templi museali: il Museo Ludwig, detentore di una delle maggiori collezioni di arte del XX e XXI secolo in Europa, e il patrimonio archeologico della Colonia romana.',
      historicalContext:
        'Fondato grazie alla donazione dei collezionisti Peter e Irene Ludwig, il Museo Ludwig possiede la più vasta raccolta di Pop Art americana fuori dagli Stati Uniti, la maggiore collezione di Picasso in Germania e un nucleo straordinario di avanguardia russa ed espressionismo tedesco.',
      artAndArchitecture:
        'Mentre il vicino Museo Romano-Germanico custodisce il colossale mosaico di Dioniso del III secolo d.C. e la tomba di Publicius (in fase di riqualificazione dell’edificio storico sul Roncalliplatz con esposizione temporanea principale presso il Belgisches Haus su Cäcilienstraße 46), l’architettura in mattoni e zinco del Ludwig scende a gradoni verso il Reno.',
      visitExperience:
        'Il Museo Ludwig include spesso anche il biglietto combinato per mostre della Filarmonica adiacente; verificare sul sito museenkoeln.de l’allestimento aggiornato delle sedi del Museo Romano-Germanico.',
    },
    practical: {
      recommendedTime: '2 ore – 2 ore 30',
      locationAndAccess: 'Heinrich-Böll-Platz (Museo Ludwig) e Cäcilienstraße 46 (sede provvisoria RGM).',
      publicTransport: 'Köln Hbf o U-Bahn Rathaus / Neumarkt.',
      openingHoursNote: 'Martedì–domenica 10:00–18:00 (primo giovedì del mese fino alle 22:00; lunedì chiuso).',
      ticketsNote: 'Biglietti singoli o KölnCard / Tageskarte Museen.',
      officialSite: 'https://www.museum-ludwig.de',
      accessibility: 'Totalmente accessibili.',
      tips: 'Non perdere al Museo Ludwig le grandi sale dedicate all’Espressionismo del gruppo «Die Brücke» e alle opere originali di Warhol e Lichtenstein.',
    },
  },
  {
    id: 'colonia-chiese-romaniche',
    cityId: 'colonia',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Le Dodici Chiese Romaniche e Città Vecchia',
    namePl: 'Romanische Kirchen / Altstadt Köln',
    zone: 'Duomo UNESCO, Lungoreno e Chiese Romaniche',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico'],
    lat: 50.9389,
    lon: 6.9628,
    description: {
      presentation:
        'Prima ancora che sorgesse il Duomo gotico, l’antica «Sancta Colonia» medievale era celebrata per una straordinaria corona semicircolare di dodici grandi basiliche romaniche edificate tra il X e il XIII secolo intorno alle mura cittadine.',
      historicalContext:
        'Ricostruite fedelmente dopo le gravi distruzioni del 1945 attorno ai nuclei murari superstiti, costituiscono il gruppo di architettura sacra romanica più importante della Germania.',
      artAndArchitecture:
        'Spiccano Groß St. Martin sull’Isola del Reno dalla possente torre centrale a quattro pinnacoli che domina i vicoli dell’Altstadt, St. Gereon con il suo spettacolare decagono tardoantico a cupola di venti metri e Santa Maria in Campidoglio con il coro a tre absidi a trifoglio e porte lignee romaniche dell’XI secolo.',
      visitExperience:
        'Seguire l’itinerario tra Groß St. Martin, le case strette e colorate del lungoreno al Fischmarkt e la piazza dell’Alter Markt svela l’anima medievale più raccolta di Colonia.',
    },
    practical: {
      recommendedTime: '1 ora 30 – 2 ore',
      locationAndAccess: 'An Groß St. Martin 9 e aree lungo la cinta dell’Altstadt.',
      publicTransport: 'U-Bahn Heumarkt o Rathaus.',
      openingHoursNote: 'Generalmente aperte tutto il giorno 10:00–17:00/18:00 (alcune con pausa pranzo).',
      ticketsNote: 'Accesso gratuito nella quasi totalità delle chiese.',
      officialSite: 'https://romanische-kirchen-koeln.de',
      accessibility: 'In larga parte accessibili a livello.',
      tips: 'Assolutamente da vedere l’interno ardito e unico al mondo del decagono ovale di St. Gereon a dieci minuti a ovest del Duomo.',
    },
  },
  {
    id: 'colonia-ponte-lungoreno',
    cityId: 'colonia',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Ponte Hohenzollern, Lungoreno e Piattaforma KölnTriangle',
    namePl: 'Hohenzollernbrücke / Rheinpromenade / KölnTriangle',
    zone: 'Duomo UNESCO, Lungoreno e Chiese Romaniche',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 50.9414,
    lon: 6.9656,
    description: {
      presentation:
        'Tre archi reticolari d’acciaio scavalcano il grande traffico fluviale del Reno esattamente in asse con le guglie gemelle del Duomo, trasformati oggi in una passerella pedonale tappezzata di decine di migliaia di lucchetti d’amore verso il belvedere sulla riva opposta di Deutz.',
      historicalContext:
        'Costruito tra il 1907 e il 1911 come grande ponte ferroviario imperiale e fatto saltare in ritirata nel 1945, fu riedificato nel dopoguerra divenendo il ponte ferroviario più percorso della Germania.',
      artAndArchitecture:
        'Oltrepassato il fiume sulla riva destra (Schäl Sick) al tramonto, la passeggiata sulla gradinata del Rheinboulevard e la terrazza a centotre metri della torre vetrata KölnTriangle offrono la celebre cartolina classica di Colonia specchiata sul Reno.',
      visitExperience:
        'Salire al KölnTriangle al tramonto mentre le navi da carico illuminano il fiume e il Duomo si tinge d’oro è una delle esperienze gratuite o economiche migliori in città.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Hohenzollernbrücke e Ottoplatz 1 (KölnTriangle, Deutz).',
      publicTransport: 'A piedi sul ponte dal Duomo (10 min) o S-Bahn fermata Köln Messe/Deutz.',
      openingHoursNote: 'Ponte sempre pedonale; piattaforma panoramica KölnTriangle generalmente tutti i giorni 11:00–20:00/22:00.',
      ticketsNote: 'Ponte gratuito; biglietto contenuto per ascensore al KölnTriangle.',
      officialSite: 'https://www.koelntrianglepanorama.de',
      accessibility: 'Ponte pianeggiante; ascensore per la piattaforma fino al 28° piano.',
      tips: 'Proseguire a piedi lungo il Reno da Altstadt fino alla zona moderna dei tre «edifici gru» del Rheinauhafen.',
    },
  },
  {
    id: 'colonia-cioccolato-quartiere-belga',
    cityId: 'colonia',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Museo del Cioccolato, EL-DE-Haus e Quartiere Belga',
    namePl: 'Schokoladenmuseum / NS-Dokumentationszentrum (EL-DE-Haus)',
    zone: 'Duomo UNESCO, Lungoreno e Chiese Romaniche',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 50.9322,
    lon: 6.9642,
    description: {
      presentation:
        'Due istituzioni di profilo opposto completano la conoscenza di Colonia: sull’isola portuale del Reno sorge l’apprezzato Museo del Cioccolato con serra tropicale di cacao, mentre nel centro ottocentesco l’EL-DE-Haus conserva intatte le celle della Gestapo.',
      historicalContext:
        'L’EL-DE-Haus (Appellhofplatz 23) fu sede del comando Gestapo di Colonia dal 1935 al 1945: nei suoi sotterranei restano oltre milleottocento scritte graffite sui muri dai prigionieri politici e lavoratori forzati di tutta Europa; poco più a sud l’isola del Rheinauhafen ospita invece l’eredità dolciaria dei maestri Stollwerck e Lindt.',
      artAndArchitecture:
        'Il Museo del Cioccolato riprende la sagoma bianca e vetrata di una nave protesa sul Reno con una fontana alta tre metri di cioccolato fuso, mentre nei vicoli del Belgisches Viertel intorno a Brüsseler Platz si concentrano atelier indipendenti, caffè e architettura storicista.',
      visitExperience:
        'L’accostamento tra storia civile rigorosa dell’EL-DE-Haus e la vitalità contemporanea dei caffè intorno a Aachener Straße e Rheinauhafen mostra l’identità aperta e critica della città.',
    },
    practical: {
      recommendedTime: '2 ore per museo scelto',
      locationAndAccess: 'Am Schokoladenmuseum 1A e Appellhofplatz 23–25.',
      publicTransport: 'Tram/U-Bahn Heumarkt o Appellhofplatz.',
      openingHoursNote: 'Museo Cioccolato tutti i giorni 10:00–18:00; EL-DE-Haus martedì–domenica 10:00–18:00.',
      ticketsNote: 'Ingressi a pagamento.',
      officialSite: 'https://www.schokoladenmuseum.de',
      accessibility: 'Pienamente accessibili con ascensori.',
      tips: 'Non trascurare il vicino museo d’arte sacra e contemporanea Kolumba firmato magistralmente da Peter Zumthor sulle rovine di St. Kolumba.',
    },
  },
  {
    id: 'aquisgrana-cattedrale',
    cityId: 'aquisgrana',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Cattedrale Palatina di Aquisgrana (Carlo Magno)',
    namePl: 'Aachener Dom',
    zone: 'Cattedrale UNESCO, Municipio ed Eifel',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    unesco: {
      officialName: 'Aachen Cathedral',
      year: 1978,
      criterion: '(i)(ii)(iv)(vi)',
    },
    lat: 50.7747,
    lon: 6.0840,
    highlights: [
      { title: 'Cappella Ottagonale Carolingia', detail: 'Costruita attorno al 796 da Oddone di Metz sul modello imperiale di San Vitale a Ravenna.' },
      { title: 'Trono di Carlo Magno e Coro Gotico', detail: 'Lastre marmoree romane su cui furono incoronati oltre trenta sovrani tedeschi e Reliquiario di Carlo.' },
    ],
    description: {
      presentation:
        'Primo monumento tedesco iscritto nella Lista UNESCO nel 1978, il Duomo di Aquisgrana custodisce nel nucleo ottagonale la Cappella Palatina voluta da Carlo Magno come cuore spirituale e simbolico dell’Impero d’Occidente.',
      historicalContext:
        'Eretta dal 793 al 805 su colonne antiche fatte giungere appositamente da Roma e Ravenna, accolse nel 814 la sepoltura dello stesso Carlo Magno e dal 936 al 1531 fu il teatro solenne delle incoronazioni dei re dei Romani prima che Francoforte assumesse tale ruolo.',
      artAndArchitecture:
        'L’ottagono interno sfolgora di mosaici dorati sotto una cupola sostenuta da arcate bicrome di porfido e granito antico, cui si aggancia la luminosa «Casa di Vetro» del coro gotico trecentesco con vetrate alte ventisette metri che ospita il preziosissimo Karlsschrein e il Barbarossaleuchter.',
      visitExperience:
        'Visitando il contiguo Museo del Tesoro della Cattedrale (Domschatzkammer) si ammirano la Croce di Lotario, il busto reliquiario dorato di Carlo Magno e il sarcofago romano di Proserpina.',
    },
    practical: {
      recommendedTime: '1 ora 30 (incluso Tesoro)',
      locationAndAccess: 'Domhof 1, centro storico di Aquisgrana.',
      publicTransport: '10 min a piedi da Aachen Hauptbahnhof (treni RE/ICE da Colonia in 45 min).',
      openingHoursNote: 'Cattedrale aperta tutti i giorni 7:00–19:00; Domschatzkammer 10:00–17:00/18:00.',
      ticketsNote: 'Cattedrale ad ingresso gratuito (piccola quota foto facoltativa); Tesoro e visita guidata al Trono nella tribuna superiore a pagamento.',
      officialSite: 'https://www.aachenerdom.de',
      accessibility: 'Piano terra accessibile a livello stradale.',
      tips: 'La vista diretta sul marmoreo Trono di Carlo Magno al piano superiore della galleria è riservata esclusivamente alle visite guidate ufficiali prenotabili al Dominformation.',
    },
  },
  {
    id: 'aquisgrana-municipio-katschhof',
    cityId: 'aquisgrana',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Municipio Storico, Katschhof e Fontane Termali',
    namePl: 'Aachener Rathaus / Elisenbrunnen',
    zone: 'Cattedrale UNESCO, Municipio ed Eifel',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 50.7762,
    lon: 6.0836,
    description: {
      presentation:
        'Sulle fondazioni dell’antica sala reale del palazzo di Carlo Magno si alza l’imponente Municipio gotico trecentesco che chiude a nord il sagrato della piazza Katschhof, sede annuale del Premio Internazionale Carlo Magno.',
      historicalContext:
        'Costruito dal 1330 utilizzando le basi dell’Aula Regia carolingia e arricchito dalle torri Granusturm (carolingia originale) e Marktturm, ospitò per secoli il banchetto d’incoronazione imperiale subito dopo la cerimonia nella cattedrale.',
      artAndArchitecture:
        'Nell’immensa Krönungssaal al piano superiore si ammirano le copie delle insegne imperiali tedesche e i grandi affreschi storici ottocenteschi di Alfred Rethel sulle gesta di Carlo Magno; poco distante l’Elisenbrunnen neoclassico di Schinkel sgorga acque sulfuree calde a 52°C fin dal tempo romano.',
      visitExperience:
        'Tra i due edifici si susseguono pasticcerie storiche di Printen (biscotti speziati tipici) e fontane interattive come la Puppenbrunnen.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Markt e Katschhof, Aquisgrana.',
      publicTransport: 'A piedi dalla Cattedrale in 2 minuti.',
      openingHoursNote: 'Municipio aperto tutti i giorni 10:00–18:00.',
      ticketsNote: 'Biglietto moderato per l’interno del Rathaus; piazza e Elisenbrunnen gratuiti.',
      officialSite: 'https://www.rathaus-aachen.de',
      accessibility: 'Piazza Katschhof piana; ascensore interno su richiesta al Municipio.',
      tips: 'Assaggiare gli autentici Aachener Printen speziati in una delle botteghe secolari intorno al Katschhof e alla Krämerstraße.',
    },
  },
  {
    id: 'aquisgrana-parco-eifel',
    cityId: 'aquisgrana',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Parco Nazionale dell’Eifel e Borgo di Monschau',
    namePl: 'Nationalpark Eifel / Monschau',
    zone: 'Cattedrale UNESCO, Municipio ed Eifel',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale', 'storico'],
    lat: 50.5553,
    lon: 6.2419,
    description: {
      presentation:
        'Appena a sud di Aquisgrana le foreste miste di faggi e querce dell’Eifel avvolgono i grandi bacini lacustri della Rurtalsperre e il borgo incantato di Monschau, stretto fra case a graticcio e tetti d’ardesia nera su un’ansa spumeggiante del torrente Rur.',
      historicalContext:
        'Primo Parco Nazionale della Renania Settentrionale-Vestfalia dal 2004, tutela inoltre lo spazio storico dell’ex complesso nazista di Ordensburg Vogelsang trasformato oggi in centro di documentazione educativa internazionale sulle dittature e sulla natura protetta.',
      artAndArchitecture:
        'A Monschau la settecentesca Rotes Haus («Casa Rossa») testimonia la ricchezza dei mercanti tessili lungo le strade acciottolate, mentre i sentieri del parco attorno allo Urftsee conducono fra foreste silenziose dove tornano il gatto selvatico e la cicogna nera.',
      visitExperience:
        'Abbinare la passeggiata a graticcio a Monschau con una camminata lungo l’Urftsee o sulla diga storica di Urfttalsperre costituisce una splendida gita naturalistica di giornata.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno',
      locationAndAccess: 'Monschau e Parco Nazionale dell’Eifel (Vogelsang IP / Rurberg).',
      publicTransport: 'Bus diretto SB66 da Aachen Bushof fino a Monschau in 50 minuti.',
      openingHoursNote: 'Sentieri e centro di Monschau sempre aperti; Vogelsang IP aperto 10:00–17:00.',
      ticketsNote: 'Parco gratuito; mostre di Vogelsang IP e Rotes Haus a pagamento.',
      officialSite: 'https://www.nationalpark-eifel.de',
      accessibility: 'Sentiero Wilde Weg («Via Selvaggia») presso Kermeter espressamente progettato per tutte le abilità.',
      tips: 'Provare a Monschau la celebre senape artigianale macinata a pietra nello storico Senfmühle o i dolcetti locali Printen.',
    },
  },
  {
    id: 'zollverein-essen',
    cityId: 'dusseldorf-ruhr',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Complesso Industriale della Miniera di Zollverein (Essen)',
    namePl: 'UNESCO-Welterbe Zollverein',
    zone: 'Zollverein, Düsseldorf, Folkwang, Brühl e Corvey',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Zollverein Coal Mine Industrial Complex in Essen',
      year: 2001,
      criterion: '(ii)(iii)',
    },
    lat: 51.4864,
    lon: 7.0439,
    description: {
      presentation:
        'Definita «la miniera più bella del mondo», l’immensa acciaieria e miniera di carbone di Zollverein a Essen è il simbolo più spettacolare della trasformazione culturale del bacino della Ruhr da terra siderurgica in parco d’architettura e design.',
      historicalContext:
        'Progettato nel 1928-1932 dagli architetti Fritz Schupp e Martin Kremmer secondo i severi criteri geometrici della Nuova Oggettività e del Bauhaus, il Pozzo XII estrasse milioni di tonnellate di carbone fino al 1986, venendo poi salvato e iscritto all’UNESCO nel 2001.',
      artAndArchitecture:
        'L’iconico castello d’estrazione a doppio traliccio rosso ruggine svetta sopra padiglioni simmetrici a telaio d’acciaio e mattoni rossi; l’antico edificio della lavanderia del carbone ospita oggi il grande Ruhr Museum con la celebre scala mobile luminosa arancione firmata da Rem Koolhaas e il Red Dot Design Museum nella vecchia centrale caldaie rimodellata da Norman Foster.',
      visitExperience:
        'Passeggiare fra gli altissimi forni a coke, le piscine estive fra le cisterne e le terrazze sul tetto regala una prospettiva potente sul patrimonio industriale del Novecento.',
    },
    practical: {
      recommendedTime: '2 ore 30 – mezza giornata',
      locationAndAccess: 'Gelsenkirchener Straße 181, Essen.',
      publicTransport: 'Da Essen Hbf tram 107 («Kulturlinie») direttamente davanti a Zollverein in 15 min, oppure S-Bahn S2.',
      openingHoursNote: 'Area esterna sempre accessibile gratuitamente 24 ore su 24; Ruhr Museum e Red Dot Museum tutti i giorni (Red Dot chiuso lunedì) 10:00–18:00.',
      ticketsNote: 'Area parco gratuita; biglietti separati per Ruhr Museum, Red Dot Design Museum e visite guidate ai macchinari.',
      officialSite: 'https://www.zollverein.de',
      accessibility: 'Ampie aree piane e ascensori nei due grandi musei.',
      tips: 'Salire sulla piattaforma esterna gratuita sul tetto della Kohlenwäsche per vedere tutto il bacino verde e industriale della Ruhr.',
    },
  },
  {
    id: 'dusseldorf-altstadt-ko',
    cityId: 'dusseldorf-ruhr',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Altstadt, Lungoreno e Königsallee (Düsseldorf)',
    namePl: 'Düsseldorfer Altstadt und Königsallee',
    zone: 'Zollverein, Düsseldorf, Folkwang, Brühl e Corvey',
    type: 'quartiere',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 51.2266,
    lon: 6.7740,
    description: {
      presentation:
        'Elegante metropoli renana d’arte e moda, Düsseldorf unisce i vicoli tradizionali delle storiche birrerie artigianali di Altbier sul Reno con i viali alberati lungo il canale della celebre Königsallee («Kö») e i grandi musei K20 e K21.',
      historicalContext:
        'Residenza degli Elettori Palatini nel Seicento-Settecento — cui si deve la prima grande quadreria ora confluita a Monaco — e culla artistica d’avanguardia nel dopoguerra grazie a Joseph Beuys, Gerhard Richter e alla celebre scuola fotografica.',
      artAndArchitecture:
        'Sulla Rheinuferpromenade si susseguono la trecentesca chiesa pendente di San Lamberto, la Schlossturm cilindrica superstite e il Burgplatz; a pochi isolati la Kunstsammlung Nordrhein-Westfalen (K20 su Grabbeplatz e K21 nel neorinascimentale Ständehaus) esibisce opere primarie di Klee, Kandinsky, Mondrian e installazioni contemporanee.',
      visitExperience:
        'Assaporare una Altbier ambrata spillata direttamente dalla botte di legno in una delle cinque storiche Hausbrauerei (come Uerige o Schumacher) al termine di una passeggiata sul Reno.',
    },
    practical: {
      recommendedTime: '2 ore – mezza giornata',
      locationAndAccess: 'Burgplatz, Bolkerstraße e Königsallee, Düsseldorf.',
      publicTransport: 'U-Bahn fermata Heinrich-Heine-Allee (5 min da Düsseldorf Hbf).',
      openingHoursNote: 'Sempre accessibile; K20/K21 martedì–domenica 11:00–18:00.',
      ticketsNote: 'Centro gratuito; musei K20/K21 a pagamento.',
      officialSite: 'https://www.visitduesseldorf.de',
      accessibility: 'Lungoreno e Königsallee completamente pianeggianti.',
      tips: 'Düsseldorf ospita la maggiore comunità giapponese di Germania attorno a Immermannstraße («Little Tokyo») con eccellenti ramen e pasticcerie nipponiche.',
    },
  },
  {
    id: 'dusseldorf-medienhafen',
    cityId: 'dusseldorf-ruhr',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'MedienHafen di Frank Gehry e Torre del Reno',
    namePl: 'MedienHafen / Rheinturm',
    zone: 'Zollverein, Düsseldorf, Folkwang, Brühl e Corvey',
    type: 'quartiere',
    stars: 1,
    categories: ['artistico'],
    lat: 51.2165,
    lon: 6.7570,
    description: {
      presentation:
        'Negli antichi bacini commerciali ottocenteschi del porto di Düsseldorf sorge oggi una galleria a cielo aperto d’architettura contemporanea firmata da Frank O. Gehry, David Chipperfield e Steven Holl, dominata dalla slanciata Torre del Reno.',
      historicalContext:
        'Avviata negli anni Novanta per riconvertire i vecchi magazzini portuali in disuso senza demolire banchine, gru d’acciaio e binari ferroviari storici, la zona è diventata il simbolo moderno della capitale del Land.',
      artAndArchitecture:
        'Il complesso Neuer Zollhof progettato da Frank Gehry (1999) accosta tre edifici dai volumi contorti rivestiti in acciaio specchiante, intonaco bianco candido e mattoni rossi, creando riflessi cangianti sull’acqua del bacino; subito accanto si erge il Rheinturm alto 240 metri con l’orologio luminoso decimale più grande del mondo.',
      visitExperience:
        'Una passeggiata continua collega direttamente il Parlamento del Land (Landtag) e la Rheinuferpromenade fino ai ponticelli pedonali dentro il MedienHafen.',
    },
    practical: {
      recommendedTime: '1 ora 15',
      locationAndAccess: 'Neuer Zollhof e Stromstraße 20, MedienHafen.',
      publicTransport: 'Tram 706/709 fermata Stadttor o Landtag/Kniebrücke.',
      openingHoursNote: 'Porto sempre aperto; piattaforma panoramica del Rheinturm aperta tutti i giorni circa 10:00–24:00.',
      ticketsNote: 'Passeggiata gratuita; ascensore per il Rheinturm a pagamento.',
      officialSite: 'https://www.visitduesseldorf.de',
      accessibility: 'Banchine completamente piane e ponti con rampe.',
      tips: 'Al tramonto gli edifici metallici di Gehry si accendono di riflessi dorati e azzurri sul bacino portuale.',
    },
  },
  {
    id: 'essen-villa-hugel-folkwang',
    cityId: 'dusseldorf-ruhr',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Museo Folkwang e Villa Hügel (Essen)',
    namePl: 'Museum Folkwang / Villa Hügel',
    zone: 'Zollverein, Düsseldorf, Folkwang, Brühl e Corvey',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 51.4426,
    lon: 7.0044,
    description: {
      presentation:
        'A sud del centro di Essen il luminosissimo Museo Folkwang progettato da David Chipperfield custodisce una raccolta straordinaria tra Romanticismo tedesco, Impressionismo francese e Espressionismo — spesso a ingresso gratuito — completata dalla grandiosa Villa Hügel dei magnati Krupp sopra il lago Baldeney.',
      historicalContext:
        'Il Folkwang nacque nel 1902 a Hagen per impulso visionario di Karl Ernst Osthaus e dal 1922 si stabilì a Essen; la Villa Hügel fu invece eretta nel 1873 da Alfred Krupp con 269 stanze come residenza di rappresentanza della maggiore dinastia siderurgica europea.',
      artAndArchitecture:
        'Le gallerie bianche e minimali del Folkwang espongono capolavori di Caspar David Friedrich, Van Gogh, Monet, Cezanne, Gauguin, Marc e Richter; la maestosa Villa Hügel domina ventotto ettari di bosco sul lago Baldeneysee documentando luci e responsabilità storiche dell’industria Krupp.',
      visitExperience:
        'La combinazione fra l’eccellenza pittorica del Folkwang e la storia industriale ottocentesca di Villa Hügel regala una giornata culturale di altissimo profilo nella Ruhr.',
    },
    practical: {
      recommendedTime: '2 ore per Folkwang; 1 ora 30 per Villa Hügel',
      locationAndAccess: 'Museumsplatz 1 (Folkwang) e Hügel 15 (Villa Hügel), Essen.',
      publicTransport: 'Tram/U-Bahn Rüttenscheider Stern o Philharmonie per Folkwang; S-Bahn S6 fermata Essen-Hügel per Villa Hügel.',
      openingHoursNote: 'Entrambi aperti martedì–domenica 10:00–18:00 (Folkwang giovedì e venerdì fino alle 20:00; lunedì chiuso).',
      ticketsNote: 'Collezione permanente del Museo Folkwang a INGRESSO GRATUITO; piccolo biglietto per Villa Hügel e Parco.',
      officialSite: 'https://www.museum-folkwang.de',
      accessibility: 'Museo Folkwang totalmente accessibile.',
      tips: 'Approfittare dell’ingresso libero alla collezione permanente del Folkwang e proseguire in treno S6 fino al lago Baldeneysee.',
    },
  },
  {
    id: 'bruhl-corvey-unesco',
    cityId: 'dusseldorf-ruhr',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Castelli di Brühl (Augustusburg) e Abbazia di Corvey UNESCO',
    namePl: 'Schlösser Augustusburg und Falkenlust / Kloster Corvey',
    zone: 'Zollverein, Düsseldorf, Folkwang, Brühl e Corvey',
    type: 'castello',
    stars: 2,
    categories: ['artistico', 'storico', 'religioso'],
    unesco: {
      officialName: 'Castles of Augustusburg and Falkenlust at Brühl / Carolingian Westwork and Civitas Corvey',
      year: 1984,
      criterion: '(ii)(iv)',
    },
    lat: 50.8280,
    lon: 6.9102,
    description: {
      presentation:
        'Il Nordreno-Vestfalia custodisce due ulteriori siti UNESCO di rango supremo ai poli opposti del Land: a venti minuti da Colonia i raffinati castelli rococò di Augustusburg e Falkenlust a Brühl, e sul fiume Weser a est la celebre Abbazia carolingia di Corvey (UNESCO 2014).',
      historicalContext:
        'Augustusburg fu eretto dal 1725 dal principe-arcivescovo Clemente Augusto di Colonia su disegno di Johann Conrad Schlaun e con l’intervento di François de Cuvilliés e Balthasar Neumann; Corvey nacque invece nell’822 come avamposto benedettino imperiale sassone conservando l’unico Westwerk carolingio autentico superstite in piedi al mondo.',
      artAndArchitecture:
        'Ad Augustusburg stordisce la magnifica scalinata d’onore disegnata da Balthasar Neumann fra cariatidi, marmi finti gialli, piastrelle blu olandesi e la volta celeste di Carlo Carlone, collegata tramite un viale alberato alla palazzina da caccia di Falkenlust; a Corvey incanta la sala quadrata del IX secolo con stucchi mitologici unici dell’epoca di Carlo Magno e Ludovico il Pio.',
      visitExperience:
        'I castelli di Brühl si visitano con estrema facilità da Colonia o Bonn in venti minuti di treno e meritano un’intera mattina tra interni rococò e parterre francesi.',
    },
    practical: {
      recommendedTime: '2 ore per Brühl; 1 ora 30 per Corvey',
      locationAndAccess: 'Schloßstraße 6, Brühl (tra Colonia e Bonn); per Corvey, Höxter an der Weser.',
      publicTransport: 'Da Colonia Hbf treni regionali RE5/RB26/RB48 o linea Stadtbahn 18 fino a Brühl (stazione proprio davanti al parco!); per Corvey treni da Paderborn o Gottinga fino a Höxter.',
      openingHoursNote: 'Brühl martedì–venerdì 9:00–16:00, weekend 10:00–17:00 (chiuso dicembre–gennaio); Corvey aprile–ottobre tutti i giorni 10:00–18:00.',
      ticketsNote: 'Parchi accessibili; visita guidata obbligatoria negli interni di Augustusburg.',
      officialSite: 'https://www.schlossbruehl.de',
      accessibility: 'Giardini e piani terra accessibili; scalinata e piani superiori tramite visite assistite.',
      tips: 'Scendere dal treno regionale a Brühl: la facciata del castello di Augustusburg appare letteralmente a trenta metri dai binari.',
    },
  },
  {
    id: 'munster-prinzipalmarkt-pace',
    cityId: 'munster',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Prinzipalmarkt e Sala della Pace (Pace di Westfalia)',
    namePl: 'Prinzipalmarkt / Friedenssaal im Historischen Rathaus',
    zone: 'Prinzipalmarkt, Duomo e Castello',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.9619,
    lon: 7.6281,
    description: {
      presentation:
        'Una delle piazze porticate più armoniose e scenografiche del nord Europa, coronata dalle quarantotto facciate gotiche a timpano scanalato e dal Vecchio Municipio in cui nel 1648 fu giurata la Pace di Westfalia.',
      historicalContext:
        'Raso quasi totalmente al suolo durante la Seconda guerra mondiale, il Prinzipalmarkt venne fedelmente ricostruito negli anni Cinquanta dai cittadini secondo i volumi originali in pietra calcarea bionda di Baumberg; nella storica Friedenssaal interna si tennero i negoziati decisivi tra Spagna e Paesi Bassi che posero fine alla Guerra dei Trent’anni.',
      artAndArchitecture:
        'L’ampia curva della strada-mercato affiancata da portici continui (Bögen) e illuminata dalla torre della chiesa di San Lamberto — sulla quale ancora pendono le tre gabbie di ferro degli anabattisti del 1536 — culmina nel frontone traforato del Rathaus.',
      visitExperience:
        'La sala originale della Friedenssaal conserva le boiserie cinquecentesche intagliate in rovere, i trentasette ritratti dei plenipotenziari europei del 1648 e il calice d’oro della pace.',
    },
    practical: {
      recommendedTime: '1 ora 15',
      locationAndAccess: 'Prinzipalmarkt 10, centro di Münster.',
      publicTransport: '10 min a piedi da Münster (Westf) Hbf.',
      openingHoursNote: 'Piazza sempre accessibile; Friedenssaal martedì–domenica 10:00–17:00/18:00.',
      ticketsNote: 'Piazza gratuita; ingresso simbolico per la Sala della Pace.',
      officialSite: 'https://www.stadt-muenster.de/friedenssaal',
      accessibility: 'Piazza e Friedenssaal accessibili.',
      tips: 'Proseguire al tramonto con una passeggiata in bicicletta lungo tutto l’anello alberato della Promenade ricavata sulle antiche mura.',
    },
  },
  {
    id: 'munster-duomo',
    cityId: 'munster',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Duomo di San Paolo di Münster (St.-Paulus-Dom)',
    namePl: 'St.-Paulus-Dom Münster',
    zone: 'Prinzipalmarkt, Duomo e Castello',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 51.9631,
    lon: 7.6256,
    description: {
      presentation:
        'Imponente cattedrale duecentesca tra tardo Romanico e Gotico primitivo affacciata sull’ampia Domplatz alberata, celebre per il maestoso orologio astronomico rinascimentale del 1540.',
      historicalContext:
        'Sorta sul luogo dell’oratorio fondato da san Liudgero attorno all’805, diede letteralmente il nome alla città («Monasterium» = Münster) ed è legata alla figura coraggiosa del vescovo von Galen oppositore dell’eutanasia nazista.',
      artAndArchitecture:
        'All’interno sorprende il contrasto tra gli ampi volumi bianchi delle volte romanico-gotiche, il grandioso orologio astronomico nel deambulatorio che mostra movimenti planetari fino al 2071 con carillon a mezzogiorno e l’antica camera del Tesoro della Cattedrale.',
      visitExperience:
        'Ogni mercoledì e sabato mattina la piazza della cattedrale accoglie uno dei mercati più ricchi e colorati della Vestfalia.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Domplatz 28, Münster.',
      publicTransport: 'A 2 minuti a piedi dal Prinzipalmarkt.',
      openingHoursNote: 'Aperto tutti i giorni 6:30–19:00.',
      ticketsNote: 'Chiesa gratuita; biglietto contenuto per il Museo del Tesoro.',
      officialSite: 'https://www.paulusdom.de',
      accessibility: 'Ingresso laterale privo di barriere.',
      tips: 'Essere presenti davanti all’orologio astronomico nel deambulatorio a mezzogiorno (alle 12:30 la domenica) per vedere in azione l’Adorazione dei Magi meccanica.',
    },
  },
  {
    id: 'munster-castello',
    cityId: 'munster',
    voivodeshipId: 'renania-settentrionale-vestfalia',
    nameIt: 'Castello Barocco di Münster e Orto Botanico',
    namePl: 'Fürstbischöfliches Schloss Münster',
    zone: 'Prinzipalmarkt, Duomo e Castello',
    type: 'castello',
    stars: 1,
    categories: ['artistico', 'ambientale'],
    lat: 51.9636,
    lon: 7.6131,
    description: {
      presentation:
        'Sede centrale dell’Università di Münster, questa elegante residenza tardo-barocca di Johann Conrad Schlaun alterna mattoni rossi e pietra chiara arenaria sul fondo di un grande parco botanico.',
      historicalContext:
        'Eretto dal 1767 al 1787 per gli ultimi principi-vescovi sul sito della vecchia cittadella abbattuta e ricostruito nel dopoguerra mantenendo intatte le facciate storiche, ospita oggi gli uffici accademici e l’ampio prato studentesco dello Schlossplatz.',
      artAndArchitecture:
        'La facciata simmetrica leggermente avanzata con timpano scultoreo esemplifica il barocco della Vestfalia tipico di Schlaun; alle spalle si apre l’incantevole Orto Botanico universitario protetto fra gli antichi canali del giardino.',
      visitExperience:
        'Luogo perfetto per una sosta pomeridiana fra le serre dell’Orto Botanico e le migliaia di biciclette universitarie della città.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Schlossplatz 2, limite occidentale del centro.',
      publicTransport: '10 min a piedi dal Duomo lungo Frauenstraße o bus fino a Schlossplatz.',
      openingHoursNote: 'Piazza e Orto Botanico aperti tutti i giorni (Orto 8:00–18:00/20:00).',
      ticketsNote: 'Parco e Orto Botanico gratuiti.',
      officialSite: 'https://www.uni-muenster.de',
      accessibility: 'Piazza e sentieri principali del giardino accessibili.',
      tips: 'Proseguire a piedi lungo l’anello verde della Promenade verso il vicino lago Aasee ornato da sculture delle edizioni di Skulptur Projekte.',
    },
  },

  // ==================== RENANIA-PALATINATO ====================
  {
    id: 'treviri-porta-nigra',
    cityId: 'treviri',
    voivodeshipId: 'renania-palatinato',
    nameIt: 'Porta Nigra e Monumenti Romani di Treviri',
    namePl: 'Porta Nigra Trier',
    zone: 'Monumenti Romani UNESCO, Duomo e Valle della Mosella',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Roman Monuments, Cathedral of St Peter and Church of Our Lady in Trier',
      year: 1986,
      criterion: '(i)(iii)(iv)(vi)',
    },
    lat: 49.7596,
    lon: 6.6440,
    highlights: [
      { title: 'Massi di arenaria senza malta', detail: 'Blocchi fino a sei tonnellate tenuti insieme da grappe di ferro e piombo del II secolo.' },
      { title: 'Chiesa medievale innestata', detail: 'Sopravvissuta grazie al monaco eremita Simeone che vi si fece murare nell’XI secolo.' },
    ],
    description: {
      presentation:
        'La più grande e meglio conservata porta urbica dell’Impero Romano a nord delle Alpi, imponente mole annerita dal tempo che da millenovecento anni apre l’accesso settentrionale alla città più antica della Germania.',
      historicalContext:
        'Eretta attorno al 170 d.C. come ingresso monumentale nord di Augusta Treverorum, scampò alle cave di pietra medievali solo perché nel 1035 fu convertita in santuario dedicato all’eremita bizantino san Simeone prima che Napoleone ordinasse di liberarne le forme romane nel 1804.',
      artAndArchitecture:
        'Lunga trentasei metri e alta trenta nella torre occidentale rimasta di quattro ordini, combina due passaggi carrai a volta con gallerie sovrapposte illuminate da finestre ad arco e decorate da semicolonne tuscaniche mai rifinite.',
      visitExperience:
        'Salendo liberamente fino agli ordini superiori delle gallerie difensive si abbraccia con lo sguardo tutto l’asse della Simeonstraße verso la piazza del mercato e i tetti del Duomo.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Porta-Nigra-Platz, centro di Treviri.',
      publicTransport: '8 min a piedi direttamente da Trier Hauptbahnhof.',
      openingHoursNote: 'Aprile–ottobre tutti i giorni 9:00–18:00; inverno 9:00–16:00/17:00.',
      ticketsNote: 'Biglietto singolo o AntikenCard cumulativa.',
      officialSite: 'https://www.zentrum-der-antike.de',
      accessibility: 'Piazza esterna pianeggiante; l’accesso ai piani superiori interni ha scale antiche in pietra.',
      tips: 'Verificare al centro accoglienza le visite teatrali del «Centurione» apprezzate anche in inglese o tedesco.',
    },
  },
  {
    id: 'treviri-duomo-liebfrauen',
    cityId: 'treviri',
    voivodeshipId: 'renania-palatinato',
    nameIt: 'Duomo di San Pietro e Liebfrauenkirche',
    namePl: 'Trierer Dom / Liebfrauenkirche',
    zone: 'Monumenti Romani UNESCO, Duomo e Valle della Mosella',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    unesco: {
      officialName: 'Roman Monuments, Cathedral of St Peter and Church of Our Lady in Trier',
      year: 1986,
      criterion: '(i)(iii)(iv)(vi)',
    },
    lat: 49.7562,
    lon: 6.6435,
    description: {
      presentation:
        'Due edifici gemelli collegati da un portale raccontano duemila anni ininterrotti di architettura sacra: il Duomo di Treviri, la chiesa episcopale più antica della Germania fondata su un palazzo di Costantino, e la contigua Liebfrauenkirche, primo gioiello puro del Gotico francese sul suolo tedesco.',
      historicalContext:
        'Il nucleo centrale della cattedrale conserva intatte fino a ventisei metri d’altezza le murature in mattoni romani del IV secolo fatte costruire da Costantino il Grande e da sua madre sant’Elena, che secondo la tradizione vi donò la celebre Sacra Tunica di Cristo.',
      artAndArchitecture:
        'Il Duomo affascina per la fusione stratificata di murature tardoantiche, westwerk massiccio ottoniano-salico, volte gotiche e altari barocchi; a fianco la Liebfrauenkirche (1230-1260) adotta una raffinatissima pianta centrale a croce greca con dodici pilastri simboleggianti gli apostoli.',
      visitExperience:
        'Non trascurare il tranquillo chiostro gotico che unisce le due chiese, dove sporge un’antica pietra angolare romana da costruzione di dimensioni colossali.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Domfreihof, cuore di Treviri.',
      publicTransport: '5 min a piedi dalla Porta Nigra lungo la Simeonstraße.',
      openingHoursNote: 'Aperte tutti i giorni 6:30/8:00–17:30/18:00.',
      ticketsNote: 'Chiese gratuite; ingresso a pagamento solo per la Camera del Tesoro del Duomo.',
      officialSite: 'https://www.dominformation.de',
      accessibility: 'Ingressi privi di barriere dal sagrato.',
      tips: 'Proseguire nell’adiacente Museum am Dom dove sono esposti frammenti sorprendenti di affreschi costantiniani recuperati sotto la cattedrale.',
    },
  },
  {
    id: 'treviri-terme-basilica',
    cityId: 'treviri',
    voivodeshipId: 'renania-palatinato',
    nameIt: 'Terme Imperiali, Basilica di Costantino e Anfiteatro',
    namePl: 'Kaiserthermen / Konstantinbasilika / Amphitheater',
    zone: 'Monumenti Romani UNESCO, Duomo e Valle della Mosella',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Roman Monuments, Cathedral of St Peter and Church of Our Lady in Trier',
      year: 1986,
      criterion: '(i)(iii)(iv)(vi)',
    },
    lat: 49.7498,
    lon: 6.6422,
    description: {
      presentation:
        'Un percorso urbano lineare attraverso la capitale imperiale di Costantino: l’immensa Aula Palatina in mattoni rossi (oggi Basilica evangelica del Redentore), le rovine colossali delle Terme Imperiali con i cunicoli di servizio sotterranei e l’Anfiteatro romano tra i vigneti.',
      historicalContext:
        'All’inizio del IV secolo Costantino fece di Treviri la propria residenza settentrionale d’Occidente, costruendo una sala del trono riscaldata a ipocausto lunga sessantasette metri e alta trentatré senza un solo pilastro interno, ancora integra dopo millesettecento anni.',
      artAndArchitecture:
        'La Konstantinbasilika colpisce all’interno per l’enorme aula spoglia e rigorosa in mattoni e legno cassettonato affacciata sul vicino palazzo rococò del Kurfürstliches Palais; poco oltre le Terme Imperiali mostrano absidi alte venti metri e un intricato labirinto di corridoi sotterranei visitabili.',
      visitExperience:
        'Completare la trilogia al vicino Rheinisches Landesmuseum che custodisce la più ricca raccolta di mosaici romani e sculture funerarie mercantili della Mosella (come la celebre Nave del Vino di Neumagen).',
    },
    practical: {
      recommendedTime: '2 ore 30 complessive',
      locationAndAccess: 'Konstantinplatz, Weberbach 41 (Terme) e Olewiger Straße (Anfiteatro).',
      publicTransport: 'Tutto raggiungibile in una piacevole passeggiata attraverso il Palastgarten lungo 1,2 km.',
      openingHoursNote: 'Basilica aperta generalmente 10:00–17:00/18:00; Terme e Anfiteatro 9:00–17:00/18:00.',
      ticketsNote: 'Basilica gratuita; biglietto singolo o AntikenCard per Terme, Anfiteatro, Porta Nigra e Landesmuseum.',
      officialSite: 'https://www.zentrum-der-antike.de',
      accessibility: 'Basilica e percorso alto delle Terme accessibili; sotterranei delle Terme con scale.',
      tips: 'Utilizzare il pass AntikenCard se si intendono visitare almeno tre dei monumenti romani a pagamento.',
    },
  },
  {
    id: 'mosella-burg-eltz',
    cityId: 'treviri',
    voivodeshipId: 'renania-palatinato',
    nameIt: 'Castello di Burg Eltz e Valle della Mosella',
    namePl: 'Burg Eltz / Moseltal',
    zone: 'Monumenti Romani UNESCO, Duomo e Valle della Mosella',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico', 'ambientale'],
    lat: 50.2051,
    lon: 7.3366,
    highlights: [
      { title: 'Mai conquistato né distrutto in 850 anni', detail: 'Conserva intatti mobili originali, armature, arazzi e cucine medievali.' },
      { title: 'Architettura a otto torri nel bosco', detail: 'Sorto su una rupe isolata circondata su tre lati dal torrente Elzbach.' },
    ],
    description: {
      presentation:
        'Nascosto nel profondo di una vallata boscosa laterale della Mosella lontano dalle strade moderne, Burg Eltz appare all’improvviso tra gli alberi come l’archetipo vivente del castello cavalleresco medievale, rimasto intatto e abitato da trentatré generazioni della stessa famiglia.',
      historicalContext:
        'Costruito a partire dal XII secolo come castello condominiale (Ganerbenburg) da tre rami della nobile casata Eltz lungo l’antica rotta mercantile fra l’Eifel e la Mosella, fu l’unica fortezza della regione a evitare grazie alla diplomazia le distruzioni di Luigi XIV nel Seicento.',
      artAndArchitecture:
        'Otto altissime torri in pietra, tetti a punta d’ardesia e bovindi a graticcio si serrano attorno a un pittoresco cortile stretto; nelle sale visitabili si conservano letti a baldacchino quattrocenteschi, opere di Lucas Cranach il Vecchio, affreschi tardo-medievali e la ricca camera del Tesoro nei sotterranei.',
      visitExperience:
        'La discesa a piedi lungo il sentiero panoramico dalla cappella superiore di Antoniuskapelle regala il celeberrimo colpo d’occhio da fiaba sul castello immerso nella foresta.',
    },
    practical: {
      recommendedTime: '2 ore – 2 ore 30',
      locationAndAccess: 'Burg-Eltz-Straße 1, Wierschem (fra Coblenza e Cochem, vicino alla Mosella).',
      publicTransport: 'Treno regionale lungo la Mosella fino a Moselkern (poi incantevole sentiero nel bosco di 50 min seguendo il torrente) oppure bus navetta weekend da Hatzenport.',
      openingHoursNote: 'Aperto tutti i giorni da fine marzo / aprile fino al 1° novembre 9:30–17:00 (chiuso in inverno).',
      ticketsNote: 'Biglietto con visita guidata agli interni e ingresso autonomo alla Camera del Tesoro.',
      officialSite: 'https://www.burg-eltz.de',
      accessibility: 'Navetta dal parcheggio alto fino al portone; l’interno del castello medievale presenta numerose scale.',
      tips: 'Abbinare alla visita una sosta nei borghi vinicoli della Mosella come Beilstein o Cochem per degustare un Riesling di pendio.',
    },
  },
  {
    id: 'valle-reno-loreley',
    cityId: 'valle-del-reno',
    voivodeshipId: 'renania-palatinato',
    nameIt: 'Valle Superiore del Medio Reno UNESCO e Rupe di Loreley',
    namePl: 'Oberes Mittelrheintal / Loreley',
    zone: 'Deutsches Eck, Marksburg, Loreley e Vigneti',
    type: 'natura',
    stars: 2,
    categories: ['ambientale', 'storico'],
    unesco: {
      officialName: 'Upper Middle Rhine Valley',
      year: 2002,
      criterion: '(ii)(iv)(v)',
    },
    lat: 50.1430,
    lon: 7.7280,
    description: {
      presentation:
        'Sessantacinque chilometri leggendari dove il fiume Reno taglia in gole ripide gli scisti renani fra Bingen e Coblenza: vigneti eroici, quaranta rocche medievali sulle creste, borghi murati come Bacharach e la mitica rupe a picco di Loreley.',
      historicalContext:
        'Via d’acqua vitale dai tempi romani fino alle dogane fluviali di Pfalzgrafenstein (su un isolotto a forma di nave bianca nel centro del Reno presso Kaub), questo paesaggio culturale ispirò nell’Ottocento il Romanticismo europeo di Heinrich Heine, Brentano e Turner.',
      artAndArchitecture:
        'La stretta curva del Reno attorno allo sperone roccioso della Loreley alta 132 metri presso Sankt Goarshausen — un tempo pericolosa per gorghi e correnti — è oggi attrezzata con terrazze panoramiche del nuovo parco culturale sommitale rivolte verso i castelli Katz e Rheinfels.',
      visitExperience:
        'Il modo migliore per godere la valle è percorrere in battello KD (Köln-Düsseldorfer) il tratto più scenografico da Rüdesheim/Bingen fino a Sankt Goar o Boppard, utilizzando al ritorno il treno lungo la riva del fiume.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno intero',
      locationAndAccess: 'Tratto Bingen / Rüdesheim – Bacharach – St. Goarshausen – Boppard – Coblenza.',
      publicTransport: 'Ferrovie panoramiche su entrambe le rive del Reno e battelli di linea KD da aprile a ottobre.',
      openingHoursNote: 'Valle e belvedere della Loreley sempre accessibili.',
      ticketsNote: 'Accesso ai sentieri gratuito; battelli fluviali e singoli castelli a pagamento.',
      officialSite: 'https://www.romantischer-rhein.de',
      accessibility: 'I battelli principali KD e le passeggiate rivierasche dei borghi sono accessibili.',
      tips: 'Sul battello scegliere il lato sinistro viaggiando verso nord (direzione Coblenza) oppure spostarsi sul ponte aperto per vedere entrambi gli argini di roccaforti.',
    },
  },
  {
    id: 'coblenza-ehrenbreitstein',
    cityId: 'valle-del-reno',
    voivodeshipId: 'renania-palatinato',
    nameIt: 'Deutsches Eck e Fortezza di Ehrenbreitstein (Coblenza)',
    namePl: 'Deutsches Eck / Festung Ehrenbreitstein',
    zone: 'Deutsches Eck, Marksburg, Loreley e Vigneti',
    type: 'castello',
    stars: 1,
    categories: ['storico', 'ambientale'],
    unesco: {
      officialName: 'Upper Middle Rhine Valley',
      year: 2002,
      criterion: '(ii)(iv)(v)',
    },
    lat: 50.3646,
    lon: 7.6061,
    description: {
      presentation:
        'Nel vertice settentrionale della valle UNESCO del Medio Reno, il Reno accoglie le acque azzurre della Mosella davanti allo sperone monumentale del Deutsches Eck, collegato tramite un’ardita funivia sospesa sull’acqua all’immensa Fortezza di Ehrenbreitstein.',
      historicalContext:
        'La punta triangolare deve il nome all’antico insediamento dell’Ordine Teutonico («Angolo Tedesco», 1216) e reca dal 1897 il gigantesco monumento equestre a Guglielmo I; dall’altra sponda la cittadella prussiana di Ehrenbreitstein (1817-1828) rappresenta la seconda maggiore fortezza conservata in Europa.',
      artAndArchitecture:
        'Attraversando il Reno nelle cabine vetrate della Seilbahn Koblenz si ammira dall’alto la netta linea cromatica di incontro tra i due fiumi sotto le colline vitate.',
      visitExperience:
        'I bastioni dell’Ehrenbreitstein ospitano il Museo Regionale, mostre storiche e un belvedere panoramico ineguagliabile su tutta Coblenza e la valle.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Konrad-Adenauer-Ufer (funivia) e Greiffenklaustraße (Fortezza), Coblenza.',
      publicTransport: 'Dalla stazione Koblenz Hbf bus 1/5 o 20 minuti a piedi fino al Deutsches Eck.',
      openingHoursNote: 'Funivia e Fortezza aperte tutti i giorni generalmente 10:00–18:00 (ridotto o chiuso la funivia in alcuni mesi invernali feriali).',
      ticketsNote: 'Biglietto combinato Funivia + ingresso alla Fortezza.',
      officialSite: 'https://www.tor-zum-welterbe.de',
      accessibility: 'Cabine della funivia con accesso a livello e ascensori interni alla fortezza.',
      tips: 'Proseguire a piedi lungo il parco del Lungoreno dall’imbarcadero fino al Castello Elettorale settecentesco di Coblenza.',
    },
  },
  {
    id: 'braubach-marksburg',
    cityId: 'valle-del-reno',
    voivodeshipId: 'renania-palatinato',
    nameIt: 'Castello di Marksburg sopra Braubach',
    namePl: 'Marksburg Braubach',
    zone: 'Deutsches Eck, Marksburg, Loreley e Vigneti',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Upper Middle Rhine Valley',
      year: 2002,
      criterion: '(ii)(iv)(v)',
    },
    lat: 50.2720,
    lon: 7.6491,
    description: {
      presentation:
        'Fra le decine di castelli del Medio Reno quasi tutti ricostruiti romanticamente nell’Ottocento, la bianca fortezza di Marksburg sopra Braubach è l’unica rocca di altura a non essere mai stata distrutta in otto secoli di storia.',
      historicalContext:
        'Eretto dal 1117 e consolidato dai conti di Katzenelnbogen per controllare il pedaggio fluviale sul Reno, il castello superò indenne guerre e assedi e dal 1900 ospita la sede nazionale dell’Associazione Tedesca per i Castelli (Deutsche Burgenvereinigung).',
      artAndArchitecture:
        'Le spesse mura bianche coronate dal mastio centrale racchiudono batterie di cannoni, scuderie, cucina nera medievale col grande camino, cappella gotica, armeria cronologica di armature originali e un raccolto orto botanico medievale sui bastioni.',
      visitExperience:
        'Dalla terrazza della grande batteria il Reno scorre a centocinquantametri più in basso fra anse vitate e battelli merci.',
    },
    practical: {
      recommendedTime: '1 ora 30',
      locationAndAccess: 'Marksburg, sopra il borgo a graticcio di Braubach (12 km a sud di Coblenza).',
      publicTransport: 'Treno regionale RB10 (Rhein-Erft-Express) da Coblenza o Francoforte/Wiesbaden fino a Braubach Bf, poi ripida salita pedonale panoramica di 25 min fino alla fortezza.',
      openingHoursNote: 'Aperto tutti i giorni 10:00–17:00 in estate, 11:00–16:00 in inverno (visita interna esclusivamente guidata).',
      ticketsNote: 'Biglietto comprensivo di visita guidata in italiano mediante schede testuali scritte o audioguida/guida.',
      officialSite: 'https://www.marksburg.de',
      accessibility: 'Salita ripida e scale in pietra medievali lungo l’itinerario guidato.',
      tips: 'Abbinare la visita a una passeggiata nel piccolo centro medievale intatto di Braubach ai piedi del colle.',
    },
  },
  {
    id: 'rudesheim-vigneti',
    cityId: 'valle-del-reno',
    voivodeshipId: 'renania-palatinato',
    nameIt: 'Rüdesheim am Rhein, Niederwald e Vigneti del Rheingau',
    namePl: 'Rüdesheim / Niederwalddenkmal',
    zone: 'Deutsches Eck, Marksburg, Loreley e Vigneti',
    type: 'natura',
    stars: 1,
    categories: ['ambientale', 'storico'],
    unesco: {
      officialName: 'Upper Middle Rhine Valley',
      year: 2002,
      criterion: '(ii)(iv)(v)',
    },
    lat: 49.9788,
    lon: 7.9219,
    description: {
      presentation:
        'Porta meridionale della gola UNESCO del Medio Reno di fronte a Bingen, il borgo vinicolo di Rüdesheim è celebre per l’animato vicolo Drosselgasse e per i ripidi filari soleggiati di Riesling sormontati dal monumento nazionale del Niederwald.',
      historicalContext:
        'Le pendici ripide esposte a sud del Rheingau producono fin dall’età romana e monastica di Eberbach alcuni tra i vini bianchi più longevi al mondo; in cima alle vigne nel 1883 fu inaugurato il grandioso monumento di Germania dopo l’unificazione del 1871.',
      artAndArchitecture:
        'Una suggestiva ovovia aperta scivola letteralmente a bassa quota sopra i filari di vite collegando il centro di Rüdesheim al colosso bronzeo del Niederwalddenkmal affacciato sulla grande ansa del Reno verso Assmannshausen.',
      visitExperience:
        'L’anello panoramico classico sale in funivia sul Niederwald, percorre il sentiero alto nel bosco fino al punto panoramico del Jagdschloss e scende in seggiovia ad Assmannshausen per rientrare in battello sul Reno.',
    },
    practical: {
      recommendedTime: '2 ore – mezza giornata',
      locationAndAccess: 'Oberstraße / Rheinstraße, Rüdesheim am Rhein (sponda Assia del Medio Reno).',
      publicTransport: 'Treni diretti RB10 ogni ora da Frankfurt Hbf e Wiesbaden fino a Rüdesheim (Rhein).',
      openingHoursNote: 'Ovovia Seilbahn operativa da aprile a ottobre circa 9:30–18:00/19:00; monumento sempre aperto.',
      ticketsNote: 'Biglietto singolo o «Ringticket» completo (ovovia + seggiovia + battello).',
      officialSite: 'https://www.ruedesheim.de',
      accessibility: 'Lungoreno di Rüdesheim e stazione a monte accessibili.',
      tips: 'Non fermarsi solo alle taverne turistiche della stretta Drosselgasse: percorrere a piedi i sentieri alti direttamente dentro le vigne sopra l’Abbazia benedettina di Santa Ildegarda (Eibingen).',
    },
  },
  {
    id: 'magonza-duomo-gutenberg',
    cityId: 'magonza-spira',
    voivodeshipId: 'renania-palatinato',
    nameIt: 'Duomo Imperiale di Magonza e Museo Gutenberg',
    namePl: 'Mainzer Dom / Gutenberg-Museum',
    zone: 'Cattedrali Imperiali, Gutenberg e ShUM',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    lat: 49.9989,
    lon: 8.2740,
    description: {
      presentation:
        'Capitale storica del Reno di origini romane e culla dell’invenzione che cambiò il mondo: attorno al massiccio Duomo romanico in arenaria rossa di Magonza sorgono il Museo Gutenberg della Stampa e la chiesa di Santo Stefano con le indimenticabili vetrate blu di Marc Chagall.',
      historicalContext:
        'Fondato nel 975 dall’arcivescovo Willigis come sede primaziale e luogo d’elezione dei re tedeschi, il Duomo domina la piazza in cui attorno al 1450 Johannes Gutenberg inventò la stampa a caratteri mobili e i suoi torchi rivoluzionarono la cultura mondiale.',
      artAndArchitecture:
        'Mentre il Duomo stupisce per le sei torri in pietra rossa e gli imponenti monumenti funerari vescovili scolpiti dal Medioevo al Rinascimento, la raccolta del Museo Gutenberg custodisce due esemplari originali della celebre Bibbia a 42 linee (mentre l’edificio storico affronta la ristrutturazione verso il nuovo museo con la mostra attiva al Naturhistorisches Museum / sede provvisoria). A dieci minuti di salita brillano invece le nove vetrate blu cobalto disegnate dall’ultranonagenario Marc Chagall in St. Stephan.',
      visitExperience:
        'La luce mistica azzurra che inonda la chiesa gotica di Santo Stefano dalle vetrate di Chagall costituisce uno dei momenti più commoventi dell’intera Renania.',
    },
    practical: {
      recommendedTime: '2 ore 30 complessive',
      locationAndAccess: 'Markt 10 (Duomo), Liebfrauenplatz 5 (Gutenberg) e Kleine Weißgasse 12 (St. Stephan), Magonza.',
      publicTransport: '12 min a piedi da Mainz Hbf oppure S8 da Francoforte Aeroporto in 25 min.',
      openingHoursNote: 'Duomo e St. Stephan aperti tutti i giorni (St. Stephan 10:00–17:00); controllare gutenberg-museum.de per le sale espositive attive durante il progetto di nuova sede.',
      ticketsNote: 'Duomo e St. Stephan ad accesso gratuito (offerta apprezzata); museo Gutenberg a pagamento.',
      officialSite: 'https://www.mainz.de',
      accessibility: 'Duomo pianeggiante e accessibile.',
      tips: 'Visitare St. Stephan nelle ore centrali di sole per vedere i blu profondi di Chagall accendersi con intensità straordinaria.',
    },
  },
  {
    id: 'spira-cattedrale',
    cityId: 'magonza-spira',
    voivodeshipId: 'renania-palatinato',
    nameIt: 'Cattedrale Imperiale di Spira (Speyer)',
    namePl: 'Kaiserdom zu Speyer',
    zone: 'Cattedrali Imperiali, Gutenberg e ShUM',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    unesco: {
      officialName: 'Speyer Cathedral',
      year: 1981,
      criterion: '(ii)',
    },
    lat: 49.3172,
    lon: 8.4426,
    description: {
      presentation:
        'La più grande chiesa romanica ancora in piedi al mondo e il mausoleo imperiale della dinastia salica e sveva: una mole di grandezza solenne e rigorosa in arenaria rossa e gialla affacciata sul parco lungo l’Alto Reno.',
      historicalContext:
        'Voluta dall’imperatore Corrado II nel 1030 e coperta alla fine dell’XI secolo con la più ardita volta a crociera in muratura della sua epoca, custodisce nella cripta intatta le tombe di otto imperatori e re tedeschi tra cui Enrico IV.',
      artAndArchitecture:
        'Lunga centotrentaquattro metri e alta trentatré nella volta della navata maggiore, sfoggia all’esterno la continua loggia a galleria nana (Zwerggalerie) sotto l’intero giro dei tetti e scende nella grandiosa cripta romanica a quarantadue campate.',
      visitExperience:
        'La solennità spoglia e luminosa delle campate interne della basilica, liberata dalle aggiunte superflue nel restauro del Novecento, trasmette la maestà architettonica dell’XI secolo come poche altre chiese in Europa.',
    },
    practical: {
      recommendedTime: '1 ora 15',
      locationAndAccess: 'Domplatz, Spira (Speyer).',
      publicTransport: 'S-Bahn S3/S4 da Heidelberg o Mannheim fino a Speyer Hbf (25 min), poi 15 min a piedi lungo la Maximilianstraße direttamente verso la facciata.',
      openingHoursNote: 'Aperta tutti i giorni circa 9:00–18:00/19:00 (inverno 17:00).',
      ticketsNote: 'Navata principale gratuita; piccolo contributo d’ingresso per Cripta Imperiale, Sala degli Imperatori e Salita alla Torre.',
      officialSite: 'https://www.dom-zu-speyer.de',
      accessibility: 'Navata e acesso laterale privi di barriere.',
      tips: 'Non tralasciare l’ingresso alla Cripta Imperiale del 1041 e al vicino quartiere ShUM dello Judenhof con il bagno rituale (Mikwe) medievale del 1120.',
    },
  },
  {
    id: 'worms-duomo-shum',
    cityId: 'magonza-spira',
    voivodeshipId: 'renania-palatinato',
    nameIt: 'Duomo di Worms, Monumento a Lutero e Siti ShUM UNESCO',
    namePl: 'Wormser Dom / Heiliger Sand (ShUM-Stätten)',
    zone: 'Cattedrali Imperiali, Gutenberg e ShUM',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico'],
    unesco: {
      officialName: 'ShUM Sites of Speyer, Worms and Mainz',
      year: 2021,
      criterion: '(ii)(iii)(vi)',
    },
    lat: 49.6301,
    lon: 8.3597,
    description: {
      presentation:
        'Celebre nella storia per la Dieta di Worms del 1521 in cui Martin Lutero rifiutò di ritrattare le proprie tesi, questa antichissima città renana affianca l’ultima delle tre grandi Cattedrali Imperiali romaniche ai millenari luoghi della cultura ebraica ashkenazita ShUM.',
      historicalContext:
        'Worms, insieme a Spira e Magonza (acronimo ebraico ShUM), diede forma tra l’XI e il XIII secolo alle tradizioni liturgiche, architettoniche e giuridiche del giudaismo ashkenazita europeo; proprio qui sorge il cimitero ebraico in situ più antico d’Europa (Heiliger Sand, XI secolo) accanto all’antica Sinagoga di Rashi.',
      artAndArchitecture:
        'Il Duomo di San Pietro (1130-1181) presenta due cori contrapposti e quattro snelle torri circolari con un opulento altar maggiore barocco di Balthasar Neumann; poco oltre il grande Monumento alla Riforma del 1868 riunisce statue bronzee di Lutero, Hus, Savonarola e altri precursori.',
      visitExperience:
        'L’incontro in poche centinaia di metri tra il romanico imperiale cristiano, il memoriale della Riforma e la struggente pace delle antiche stele ebraiche dell’Heiliger Sand rende Worms una tappa di straordinario spessore storico.',
    },
    practical: {
      recommendedTime: '1 ora 30',
      locationAndAccess: 'Domplatz 1 (Duomo) e Willy-Brandt-Ring (Cimitero Heiliger Sand / Sinagoga), Worms.',
      publicTransport: 'Treni regionali diretti da Magonza, Francoforte o Mannheim fino a Worms Hbf (8 min a piedi dal centro).',
      openingHoursNote: 'Duomo aperto tutti i giorni; Sinagoga e Cimitero Heiliger Sand aperti secondo orari feriali/domenicali (chiuso il sabato/Shabbat e festività ebraiche).',
      ticketsNote: 'Duomo e cimitero gratuiti; piccolo biglietto per la Sinagoga/Museo Raschi.',
      officialSite: 'https://www.worms-erleben.de',
      accessibility: 'Duomo e Monumento a Lutero accessibili.',
      tips: 'Ricordare la chiusura dello Shabbat al sabato per la Sinagoga e per l’antico cimitero ebraico Heiliger Sand.',
    },
  },
  {
    id: 'palatinato-limes-ahr',
    cityId: 'magonza-spira',
    voivodeshipId: 'renania-palatinato',
    nameIt: 'Strada del Vino del Palatinato e Limes Romano',
    namePl: 'Deutsche Weinstraße / Limes (Hambacher Schloss)',
    zone: 'Cattedrali Imperiali, Gutenberg e ShUM',
    type: 'sito-storico',
    stars: 0,
    categories: ['storico', 'ambientale'],
    lat: 49.3136,
    lon: 8.1178,
    description: {
      presentation:
        'Ai piedi delle foreste verdi del Pfälzerwald corre la Strada del Vino Tedesca (Deutsche Weinstraße), vigilata dall’alto dal Castello di Hambach — culla simbolica della democrazia tedesca nel 1832 — e a nord dalle tracce del Limes romano del Taunus e della valle vinicola dell’Ahr.',
      historicalContext:
        'Nel maggio 1832 trentamila cittadini salirono al castello medievale in rovina di Hambach nella Festa di Hambach sventolando per la prima volta la bandiera nero-rosso-oro e chiedendo libertà di stampa, unità nazionale e diritti civili in Europa.',
      artAndArchitecture:
        'Fra Neustadt an der Weinstraße, Deidesheim e Bad Dürkheim si susseguono villaggi in pietra arenaria rosea circondati in primavera dai mandorli in fiore; il Castello di Hambach ospita una vivace mostra permanente sulla storia costituzionale.',
      visitExperience:
        'Perfetto itinerario rilassato tra vigne, castelli collinari e taverne rurali prima di risalire verso la valle del Reno.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Hambacher Schloss, Neustadt an der Weinstraße.',
      publicTransport: 'S-Bahn S1/S2 fino a Neustadt (Weinstraße) Hbf e bus 502 per Hambacher Schloss.',
      openingHoursNote: 'Castello aperto tutto l’anno tutti i giorni 10:00–17:00/18:00.',
      ticketsNote: 'Ingresso a pagamento per il Castello di Hambach; sentieri viticoli gratuiti.',
      officialSite: 'https://hambacher-schloss.de',
      accessibility: 'Mostra moderna al castello accessibile con ascensore.',
      tips: 'In marzo-aprile i mandorli rosa lungo la Deutsche Weinstraße regalano una fioritura quasi mediterranea.',
    },
  },
];
