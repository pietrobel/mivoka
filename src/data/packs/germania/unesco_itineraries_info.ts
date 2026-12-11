import {
  CulturalEssay,
  Itinerary,
  OfficialResource,
  PracticalSection,
  UnescoSite,
} from '../../../types/guide';

export const GERMAN_UNESCO_SITES: UnescoSite[] = [
  {
    id: 'isola-dei-musei-berlino',
    officialNameIt: 'Museumsinsel (Isola dei Musei) a Berlino',
    officialNamePl: 'Museumsinsel Berlin',
    officialNameEn: 'Museumsinsel (Museum Island), Berlin',
    year: 1999,
    kind: 'culturale',
    voivodeshipIds: ['berlino'],
    linkedPlaceIds: ['berlino-isola-dei-musei', 'berlino-pergamon-neues'],
    reason: 'Sintesi architettonica ed evoluzione dell’idea moderna di museo pubblico tra il 1824 e il 1930.',
    description:
      'Sulla punta settentrionale dell’isola sulla Sprea cinque straordinari musei (Altes Museum, Neues Museum, Alte Nationalgalerie, Bode-Museum e Pergamonmuseum) custodiscono collezioni archeologiche e pittoriche dall’antico Egitto e Babilonia al XIX secolo.',
  },
  {
    id: 'complessi-residenziali-modernisti-berlino',
    officialNameIt: 'Complessi residenziali modernisti di Berlino',
    officialNamePl: 'Siedlungen der Berliner Moderne',
    officialNameEn: 'Berlin Modernism Housing Estates',
    year: 2008,
    kind: 'culturale',
    voivodeshipIds: ['berlino'],
    linkedPlaceIds: ['berlino-alexanderplatz-tv'],
    reason: 'Sei quartieri modello di edilizia sociale e luce naturale progettati da Bruno Taut, Martin Wagner e Walter Gropius.',
    description:
      'Sorti fra il 1913 e il 1934 (tra cui la Hufeisensiedlung a ferro di cavallo di Britz e la Weiße Stadt), questi complessi rivoluzionarono l’abitare operaio della Repubblica di Weimar con giardini interni, colori vivaci e igiene domestica.',
  },
  {
    id: 'palazzi-parchi-potsdam-berlino',
    officialNameIt: 'Palazzi e parchi di Potsdam e Berlino',
    officialNamePl: 'Schlösser und Parks von Potsdam und Berlin',
    officialNameEn: 'Palaces and Parks of Potsdam and Berlin',
    year: 1990,
    kind: 'culturale',
    voivodeshipIds: ['brandeburgo', 'berlino'],
    linkedPlaceIds: [
      'potsdam-sanssouci',
      'potsdam-neues-palais',
      'potsdam-cecilienhof',
      'potsdam-babelsberg',
      'potsdam-isola-pavoni',
    ],
    reason: 'Insieme monumentale e paesaggistico di oltre 500 ettari creato dai sovrani prussiani e da grandi architetti e giardinieri come Knobelsdorff, Schinkel e Lenné.',
    description:
      'Dalle vigne terrazzate rococò di Sanssouci al Neues Palais, al Parco di Babelsberg e all’Isola dei Pavoni lungo la Havel fino a Cecilienhof, dove si tenne la Conferenza di Potsdam del 1945.',
  },
  {
    id: 'residenza-wurzburg',
    officialNameIt: 'Residenza di Würzburg con i Giardini di Corte e la Piazza',
    officialNamePl: 'Würzburger Residenz mit Hofgarten und Residenzplatz',
    officialNameEn: 'Würzburg Residence with the Court Gardens and Residence Square',
    year: 1981,
    kind: 'culturale',
    voivodeshipIds: ['baviera'],
    linkedPlaceIds: ['wurzburg-residenza'],
    reason: 'Capolavoro unitario del barocco europeo opera di Balthasar Neumann e di Giambattista Tiepolo.',
    description:
      'Costruita tra il 1720 e il 1744 per i principi-vescovi di Schönborn, custodisce sullo scalone monumentale il più vasto affresco su volta al mondo realizzato da Giambattista Tiepolo insieme alla Sala Imperiale.',
  },
  {
    id: 'santuario-wieskirche',
    officialNameIt: 'Santuario di pellegrinaggio della Wieskirche',
    officialNamePl: 'Wallfahrtskirche auf der Wies',
    officialNameEn: 'Pilgrimage Church of Wies',
    year: 1983,
    kind: 'culturale',
    voivodeshipIds: ['baviera'],
    linkedPlaceIds: ['alpi-wieskirche'],
    reason: 'Vertice assoluto dell’architettura sacra rococò bavarese progettato dai fratelli Zimmermann.',
    description:
      'Incastonata in una radura alpina ai piedi delle Alpi dell’Ammergau, questa chiesa ovale di straordinaria leggerezza spaziale e luminosità fu completata nel 1754 intorno alla venerata statua del Cristo Flagellato.',
  },
  {
    id: 'centro-storico-bamberga',
    officialNameIt: 'Centro storico di Bamberga',
    officialNamePl: 'Altstadt von Bamberg',
    officialNameEn: 'Town of Bamberg',
    year: 1993,
    kind: 'culturale',
    voivodeshipIds: ['baviera'],
    linkedPlaceIds: [
      'bamberga-centro-unesco',
      'bamberga-duomo',
      'bamberga-altes-rathaus',
      'bamberga-nuova-residenza',
    ],
    reason: 'Impianto urbano alto-medievale eccezionalmente conservato su sette colli e isole fluviali.',
    description:
      'Unisce la città vescovile dei colli attorno al Duomo imperiale, la città degli ortolani medievale e la città insulare sul Regnitz con l’iconico Municipio antico sospeso su un ponte.',
  },
  {
    id: 'centro-storico-ratisbona',
    officialNameIt: 'Centro storico di Ratisbona con Stadtamhof',
    officialNamePl: 'Altstadt von Regensburg mit Stadtamhof',
    officialNameEn: 'Old town of Regensburg with Stadtamhof',
    year: 2006,
    kind: 'culturale',
    voivodeshipIds: ['baviera'],
    linkedPlaceIds: [
      'ratisbona-centro-unesco',
      'ratisbona-ponte-pietra',
      'ratisbona-duomo',
      'ratisbona-thurn-taxis',
    ],
    reason: 'Oltre duemila anni di continuità urbana dall’accampamento romano di Castra Regina alle torri patrizie medievali.',
    description:
      'Sede della Dieta Perpetua dell’Impero sul Danubio, conserva intatto il Ponte di Pietra del XII secolo, la cattedrale gotica di San Pietro e centinaia di case medievali a torre.',
  },
  {
    id: 'sistema-idrico-augusta',
    officialNameIt: 'Sistema di gestione delle acque di Augusta',
    officialNamePl: 'Augsburger Wassermanagement-System',
    officialNameEn: 'Water Management System of Augsburg',
    year: 2019,
    kind: 'culturale',
    voivodeshipIds: ['baviera'],
    linkedPlaceIds: ['augusta-fuggerei-idrico'],
    reason: 'Ventidue monumenti idraulici dal XIV secolo che testimoniano sette secoli di ingegneria idrica sostenibile.',
    description:
      'Comprende torri idriche rinascimentali ancora leggibili, fontane monumentali lungo la Maximilianstraße, canali storici del Lech e antiche centrali idroelettriche.',
  },
  {
    id: 'abbazia-maulbronn',
    officialNameIt: 'Complesso monastico di Maulbronn',
    officialNamePl: 'Kloster Maulbronn',
    officialNameEn: 'Maulbronn Monastery Complex',
    year: 1993,
    kind: 'culturale',
    voivodeshipIds: ['baden-wurttemberg'],
    linkedPlaceIds: ['maulbronn-abbazia'],
    reason: 'Il monastero cistercense medievale più integro e leggibile a nord delle Alpi.',
    description:
      'Fondata nel 1147, l’abbazia cinge ancora dietro le sue mura la chiesa romanico-gotica, il chiostro con la celebre fontana a tre ordini, il refettorio, le officine e i bacini idrici monastici.',
  },
  {
    id: 'isola-reichenau',
    officialNameIt: 'Isola monastica di Reichenau sul Lago di Costanza',
    officialNamePl: 'Klosterinsel Reichenau',
    officialNameEn: 'Monastic Island of Reichenau',
    year: 2000,
    kind: 'culturale',
    voivodeshipIds: ['baden-wurttemberg'],
    linkedPlaceIds: ['costanza-tubinga-reichenau'],
    reason: 'Testimonianza eccezionale del ruolo spirituale, artistico e miniaturistico dei monasteri benedettini tra IX e XI secolo.',
    description:
      'Le tre chiese romaniche dell’isola sul Bodensee — in particolare San Giorgio a Oberzell con gli affreschi ottoniani del X secolo — conservano la memoria di uno dei massimi centri culturali carolingi.',
  },
  {
    id: 'weissenhof-stoccarda',
    officialNameIt: 'L’opera architettonica di Le Corbusier — Weissenhof di Stoccarda',
    officialNamePl: 'Weißenhofsiedlung (Le Corbusier)',
    officialNameEn: 'The Architectural Work of Le Corbusier (Weissenhof)',
    year: 2016,
    kind: 'culturale',
    transnational: 'Sito seriale transnazionale presente in 7 Paesi tra cui Germania e Francia',
    voivodeshipIds: ['baden-wurttemberg'],
    linkedPlaceIds: ['stoccarda-porsche-weissenhof'],
    reason: 'Le due case sperimentali realizzate da Le Corbusier e Pierre Jeanneret per l’esposizione del Werkbund del 1927.',
    description:
      'Sulla collina del Killesberg a Stoccarda dimostrarono i «cinque punti dell’architettura moderna» con pilotis, finestre a nastro e terrazze-giardino.',
  },
  {
    id: 'terme-baden-baden',
    officialNameIt: 'Grandi Città Termali d’Europa — Baden-Baden',
    officialNamePl: 'Baden-Baden (Bedeutende Kurstädte Europas)',
    officialNameEn: 'The Great Spa Towns of Europe (Baden-Baden)',
    year: 2021,
    kind: 'culturale',
    transnational: 'Sito seriale transnazionale di 11 storiche stazioni termali in 7 Paesi europei',
    voivodeshipIds: ['baden-wurttemberg'],
    linkedPlaceIds: ['baden-terme-caracalla-friedrichsbad', 'baden-kurhaus-lichtentaler'],
    reason: 'Modello ottocentesco di città termale internazionale incentrata sulle sorgenti calde, il Kurhaus, la Trinkhalle e i viali verdi.',
    description:
      'Lungo il torrente Oos e la Lichtentaler Allee si dispiega l’urbanistica termale che accolse l’aristocrazia e gli artisti europei tra Ottocento e primo Novecento.',
  },
  {
    id: 'parco-muskau-germania',
    officialNameIt: 'Parco di Muskau / Park Mużakowski',
    officialNamePl: 'Fürst-Pückler-Park Bad Muskau',
    officialNameEn: 'Muskauer Park / Park Mużakowski',
    year: 2004,
    kind: 'culturale',
    transnational: 'Sito transfrontaliero Germania–Polonia attraversato dal fiume Neisse',
    voivodeshipIds: ['sassonia'],
    linkedPlaceIds: ['sassonia-moritzburg-muskau'],
    reason: 'Capolavoro del giardino paesaggistico ottocentesco ideato dal principe Hermann von Pückler-Muskau su entrambe le rive del fiume.',
    description:
      'Settecento ettari continui tra castello nuovo di Bad Muskau in Sassonia e vaste radure panoramiche in territorio polacco collegate da ponti pedonali.',
  },
  {
    id: 'monti-metalliferi-erzgebirge',
    officialNameIt: 'Regione mineraria Erzgebirge / Krušnohoří',
    officialNamePl: 'Montanregion Erzgebirge/Krušnohoří',
    officialNameEn: 'Erzgebirge/Krušnohoří Mining Region',
    year: 2019,
    kind: 'culturale',
    transnational: 'Sito transfrontaliero Germania–Repubblica Ceca',
    voivodeshipIds: ['sassonia'],
    linkedPlaceIds: ['sassonia-erzgebirge-unesco'],
    reason: 'Oltre ottocento anni di innovazione mineraria e metallurgica dell’argento, cobalto, stagno e uranio tra Sassonia e Boemia.',
    description:
      'Include la storica città universitaria mineraria di Freiberg, gallerie, ruote idrauliche e paesi di tradizione artigianale lignea lungo il crinale boemo-sassone.',
  },
  {
    id: 'duomo-colonia',
    officialNameIt: 'Duomo di Colonia',
    officialNamePl: 'Kölner Dom',
    officialNameEn: 'Cologne Cathedral',
    year: 1996,
    kind: 'culturale',
    voivodeshipIds: ['renania-settentrionale-vestfalia'],
    linkedPlaceIds: ['colonia-duomo'],
    reason: 'Somma testimonianza del gotico europeo e della volontà costruttiva continuata dal 1248 al 1880.',
    description:
      'Le sue due guglie alte 157 metri dominano la valle del Reno sopra il reliquiario aureo dei Re Magi e le vetrate medievali e contemporanee.',
  },
  {
    id: 'cattedrale-aquisgrana',
    officialNameIt: 'Cattedrale di Aquisgrana',
    officialNamePl: 'Aachener Dom',
    officialNameEn: 'Aachen Cathedral',
    year: 1978,
    kind: 'culturale',
    voivodeshipIds: ['renania-settentrionale-vestfalia'],
    linkedPlaceIds: ['aquisgrana-cattedrale'],
    reason: 'Primo monumento tedesco iscritto nella lista UNESCO: la Cappella Palatina ottagonale voluta da Carlo Magno attorno al 790.',
    description:
      'Coniuga l’architettura classico-bizantina della cupola musiva e le colonne di spoglio romane con il coro gotico della «Casa di Vetro» e le incoronazioni imperiali per seicento anni.',
  },
  {
    id: 'castelli-bruhl',
    officialNameIt: 'Castelli di Augustusburg e Falkenlust a Brühl',
    officialNamePl: 'Schlösser Augustusburg und Falkenlust in Brühl',
    officialNameEn: 'Castles of Augustusburg and Falkenlust at Brühl',
    year: 1984,
    kind: 'culturale',
    voivodeshipIds: ['renania-settentrionale-vestfalia'],
    linkedPlaceIds: ['bruhl-corvey-unesco'],
    reason: 'Prime espressioni mature del rococò in Germania intorno allo scalone trionfale di Balthasar Neumann.',
    description:
      'Situati a sud di Colonia lungo un vasto parco alla francese, uniscono la residenza fastosa di Augustusburg al raccolto casino di caccia al falcone Falkenlust.',
  },
  {
    id: 'miniera-zollverein-essen',
    officialNameIt: 'Complesso industriale della Miniera di carbone Zollverein a Essen',
    officialNamePl: 'Zeche Zollverein in Essen',
    officialNameEn: 'Zollverein Coal Mine Industrial Complex in Essen',
    year: 2001,
    kind: 'culturale',
    voivodeshipIds: ['renania-settentrionale-vestfalia'],
    linkedPlaceIds: ['zollverein-essen'],
    reason: '«La miniera più bella del mondo», capolavoro funzionalista in acciaio e mattoni di Fritz Schupp e Martin Kremmer.',
    description:
      'Con l’iconico castello di estrazione del Pozzo XII e la grande cokeria convertita in centro museale e culturale della Ruhr (Ruhr Museum e Red Dot Design Museum).',
  },
  {
    id: 'abbazia-corvey',
    officialNameIt: 'Westwerk carolingio e Civitas Corvey',
    officialNamePl: 'Karolingisches Westwerk und Civitas Corvey',
    officialNameEn: 'Carolingian Westwork and Civitas Corvey',
    year: 2014,
    kind: 'culturale',
    voivodeshipIds: ['renania-settentrionale-vestfalia'],
    linkedPlaceIds: ['bruhl-corvey-unesco'],
    reason: 'Unico avancorpo occidentale carolingio (873–885) conservato sostanzialmente integro nella struttura originale.',
    description:
      'Fondata lungo il fiume Weser presso Höxter, custodisce la loggia imperiale e preziosi affreschi mitologici dell’età di Carlo Magno e Ludovico il Pio.',
  },
  {
    id: 'monumenti-romani-treviri',
    officialNameIt: 'Monumenti romani, Duomo e Liebfrauenkirche a Treviri',
    officialNamePl: 'Römische Baudenkmäler, Dom und Liebfrauenkirche in Trier',
    officialNameEn: 'Roman Monuments, Cathedral of St Peter and Church of Our Lady in Trier',
    year: 1986,
    kind: 'culturale',
    voivodeshipIds: ['renania-palatinato'],
    linkedPlaceIds: ['treviri-porta-nigra', 'treviri-duomo-liebfrauen', 'treviri-terme-basilica'],
    reason: 'Straordinaria concentrazione di architetture imperiali tardoantiche della capitale romana Augusta Treverorum.',
    description:
      'Riunisce la Porta Nigra, l’Aula Palatina di Costantino, le Terme Imperiali, l’Anfiteatro, il Ponte Romano, le Terme di Santa Barbara, il Duomo e la gotica Liebfrauenkirche.',
  },
  {
    id: 'valle-superiore-medio-reno',
    officialNameIt: 'Valle superiore del Medio Reno',
    officialNamePl: 'Oberes Mittelrheintal',
    officialNameEn: 'Upper Middle Rhine Valley',
    year: 2002,
    kind: 'culturale',
    voivodeshipIds: ['renania-palatinato', 'assia'],
    linkedPlaceIds: [
      'valle-reno-loreley',
      'coblenza-ehrenbreitstein',
      'braubach-marksburg',
      'rudesheim-vigneti',
    ],
    reason: 'Paesaggio culturale di 65 km tra Bingen e Coblenza con oltre quaranta castelli, vigneti terrazzati e borghi medievali.',
    description:
      'Cuore geografico del Romanticismo europeo lungo la gola fluviale della Loreley, dominata dal castello intatto di Marksburg e dalla confluenza della Mosella a Coblenza.',
  },
  {
    id: 'cattedrale-spira',
    officialNameIt: 'Cattedrale imperiale di Spira',
    officialNamePl: 'Dom zu Speyer',
    officialNameEn: 'Speyer Cathedral',
    year: 1981,
    kind: 'culturale',
    voivodeshipIds: ['renania-palatinato'],
    linkedPlaceIds: ['spira-cattedrale'],
    reason: 'La più grande chiesa romanica superstite al mondo e luogo di sepoltura degli imperatori salici.',
    description:
      'Avviata dall’imperatore Corrado II nel 1030, rivoluzionò l’architettura romanica europea con le altissime volte a crociera della navata centrale e l’immensa cripta a colonne.',
  },
  {
    id: 'siti-shum-spira-worms-magonza',
    officialNameIt: 'Siti ShUM di Spira, Worms e Magonza',
    officialNamePl: 'SchUM-Stätten Speyer, Worms und Mainz',
    officialNameEn: 'ShUM Sites of Speyer, Worms and Mainz',
    year: 2021,
    kind: 'culturale',
    voivodeshipIds: ['renania-palatinato'],
    linkedPlaceIds: ['worms-duomo-shum', 'magonza-duomo-gutenberg', 'spira-cattedrale'],
    reason: 'Culla della cultura, giurisprudenza e architettura ashkenazita medievale europea tra XI e XIV secolo.',
    description:
      'Include il Judenhof di Spira, la sinagoga medievale e lo Heiliger Sand di Worms (più antico cimitero ebraico conservato d’Europa) e il cimitero ebraico di Magonza.',
  },
  {
    id: 'bergpark-wilhelmshohe-kassel',
    officialNameIt: 'Bergpark Wilhelmshöhe a Kassel',
    officialNamePl: 'Bergpark Wilhelmshöhe',
    year: 2013,
    kind: 'culturale',
    officialNameEn: 'Bergpark Wilhelmshöhe',
    voivodeshipIds: ['assia'],
    linkedPlaceIds: ['kassel-bergpark'],
    reason: 'Il più vasto parco collinare barocco d’Europa con ingegneria idraulica a gravità naturale guidata dalla statua di Ercole.',
    description:
      'Spettacolari giochi d’acqua che scendono per oltre due chilometri dalle cascate in tufo fino al grande zampillo davanti al castello ottocentesco.',
  },
  {
    id: 'abbazia-lorsch',
    officialNameIt: 'Abbazia e Altenmünster di Lorsch',
    officialNamePl: 'Kloster Lorsch',
    officialNameEn: 'Abbey and Altenmünster of Lorsch',
    year: 1991,
    kind: 'culturale',
    voivodeshipIds: ['assia'],
    linkedPlaceIds: ['assia-messel-lorsch'],
    reason: 'La porta trionfale Torhalle del IX secolo costituisce l’unica architettura carolingia integrale sopravvissuta fuori terra in Germania.',
    description:
      'Decorata con mosaici di pietra rossa e bianca e capitelli classici, testimonia la rinascita culturale dell’Impero di Carlo Magno lungo la Bergstraße.',
  },
  {
    id: 'sito-fossile-messel',
    officialNameIt: 'Sito fossile della Fossa di Messel',
    officialNamePl: 'Grube Messel',
    officialNameEn: 'Messel Pit Fossil Site',
    year: 1995,
    kind: 'naturale',
    voivodeshipIds: ['assia'],
    linkedPlaceIds: ['assia-messel-lorsch'],
    reason: 'Archivio paleontologico eccezionale dell’Eocene (47 milioni di anni fa) con scheletri completi e piume/contenuti stomacali conservati.',
    description:
      'Situata a sud di Francoforte, l’antica cava di scisto bituminoso racconta la radiazione dei primi mammiferi dopo l’estinzione dei dinosauri.',
  },
  {
    id: 'mathildenhohe-darmstadt',
    officialNameIt: 'Colonia di artisti sulla Mathildenhöhe di Darmstadt',
    officialNamePl: 'Mathildenhöhe Darmstadt',
    officialNameEn: 'Mathildenhöhe Darmstadt',
    year: 2021,
    kind: 'culturale',
    voivodeshipIds: ['assia'],
    linkedPlaceIds: ['assia-messel-lorsch'],
    reason: 'Laboratorio d’avanguardia dello Jugendstil tedesco progettato dal 1899 da Joseph Maria Olbrich e Peter Behrens.',
    description:
      'Comprende le case d’artista sperimentali, la celebre Torre Nuziale a cinque dita e l’edificio espositivo con giardini a mosaico sulla collina di Darmstadt.',
  },
  {
    id: 'speicherstadt-kontorhaus-amburgo',
    officialNameIt: 'Speicherstadt e Kontorhausviertel con la Chilehaus ad Amburgo',
    officialNamePl: 'Speicherstadt und Kontorhausviertel mit Chilehaus',
    officialNameEn: 'Speicherstadt and Kontorhaus District with Chilehaus',
    year: 2015,
    kind: 'culturale',
    voivodeshipIds: ['amburgo'],
    linkedPlaceIds: ['amburgo-speicherstadt'],
    reason: 'Il maggiore complesso unitario di magazzini portuali storici su pali d’Europa insieme ai palazzi espressionisti degli anni Venti.',
    description:
      'I canali tra i magazzini neogotici di mattoni rossi dialogano con le facciate in clinker scuro della Chilehaus disegnata da Fritz Höger.',
  },
  {
    id: 'municipio-rolando-brema',
    officialNameIt: 'Municipio e Statua di Rolando sul Marktplatz di Brema',
    officialNamePl: 'Bremer Rathaus und Roland',
    officialNameEn: 'Town Hall and Roland on the Marketplace of Bremen',
    year: 2004,
    kind: 'culturale',
    voivodeshipIds: ['brema'],
    linkedPlaceIds: ['brema-municipio-rolando'],
    reason: 'Espressione intatta dell’autonomia civica anseatica e del Rinascimento del Weser nel Nord Germania.',
    description:
      'Il Municipio gotico rivestito dall’elegante facciata seicentesca fronteggia la statua di Rolando del 1404 simbolo dei privilegi commerciali e legali della città.',
  },
  {
    id: 'centro-anseatico-lubecca',
    officialNameIt: 'Città anseatica di Lubecca',
    officialNamePl: 'Hansestadt Lübeck',
    officialNameEn: 'Hanseatic City of Lübeck',
    year: 1987,
    kind: 'culturale',
    voivodeshipIds: ['schleswig-holstein'],
    linkedPlaceIds: ['lubecca-holstentor-isola', 'lubecca-marienkirche'],
    reason: 'Prototipo urbanistico e architettonico delle città portuali baltiche della Lega Anseatica in mattoni rossi.',
    description:
      'L’isola circondata dalla Trave custodisce le torri della Holstentor, le cinque grandi chiese del Backsteingotik guidate dalla Marienkirche, l’Ospedale dello Spirito Santo e i magazzini del sale.',
  },
  {
    id: 'mare-dei-wadden',
    officialNameIt: 'Mare dei Wadden (Wattenmeer)',
    officialNamePl: 'Wattenmeer',
    officialNameEn: 'Wadden Sea',
    year: 2009,
    kind: 'naturale',
    transnational: 'Sito naturale condiviso fra Germania, Paesi Bassi e Danimarca',
    voivodeshipIds: ['schleswig-holstein', 'bassa-sassonia'],
    linkedPlaceIds: ['wadden-parco-schleswig', 'bassa-sassonia-wadden-parco'],
    reason: 'Il più vasto sistema intertidale ininterrotto di distese di sabbia e fango al mondo, essenziale per la biodiversità marina e aviaria.',
    description:
      'Ogni sei ore le maree del Mare del Nord scoprono migliaia di chilometri quadrati di fondali ricchi di vita fra isole Frisone, Halligen, dune e foche.',
  },
  {
    id: 'haithabu-danewerk',
    officialNameIt: 'Complesso archeologico di Haithabu e Danewerk',
    officialNamePl: 'Haithabu und Danewerk',
    officialNameEn: 'Archaeological Border complex of Hedeby and the Danevirke',
    year: 2018,
    kind: 'culturale',
    voivodeshipIds: ['schleswig-holstein'],
    linkedPlaceIds: ['schleswig-gottorf-haithabu'],
    reason: 'Testimonianza fondamentale dei commerci marittimi vichinghi e delle difese di frontiera tra Europa scandinava e continentale.',
    description:
      'Presso Schleswig sul fiordo di Schlei, i bastioni del grande vallo difensivo danese e i reperti navali del porto vichingo raccontano l’anno Mille nel Nord.',
  },
  {
    id: 'stralsund-wismar',
    officialNameIt: 'Centri storici di Stralsund e Wismar',
    officialNamePl: 'Altstädte von Stralsund und Wismar',
    officialNameEn: 'Historic Centres of Stralsund and Wismar',
    year: 2002,
    kind: 'culturale',
    voivodeshipIds: ['meclemburgo-pomerania-anteriore'],
    linkedPlaceIds: ['wismar-stralsund-unesco'],
    reason: 'Due capitali marittime medievali della Hansa wendica sul Mar Baltico con chiese gotiche colossali e impronta svedese.',
    description:
      'Conservano la pianta portuale medievale, grandi basiliche in laterizio rosso, case mercantili e testimonianze barocche della dominazione svedese seicentesca.',
  },
  {
    id: 'castello-schwerin',
    officialNameIt: 'Complesso residenziale e Castello di Schwerin',
    officialNamePl: 'Residenzensemble Schwerin',
    officialNameEn: 'Schwerin Residence Ensemble',
    year: 2024,
    kind: 'culturale',
    voivodeshipIds: ['meclemburgo-pomerania-anteriore'],
    linkedPlaceIds: ['schwerin-castello'],
    reason: 'Insieme ducale romantico e storicista centrato sul fiabesco castello isolano nel Lago di Schwerin.',
    description:
      'Esempio eccezionale di città residenziale ottocentesca tedesca con il palazzo dalle cupole dorate, i giardini paesaggistici, il teatro e gli edifici governativi intorno al lago.',
  },
  {
    id: 'faggete-jasmund-serrahn',
    officialNameIt: 'Faggete primordiali e antiche — Jasmund e Serrahn',
    officialNamePl: 'Alte Buchenwälder (Jasmund / Serrahn)',
    officialNameEn: 'Ancient and Primeval Beech Forests of the Carpathians and Other Regions of Europe',
    year: 2011,
    kind: 'naturale',
    transnational: 'Sito naturale seriale transnazionale in 18 Paesi europei',
    voivodeshipIds: ['meclemburgo-pomerania-anteriore'],
    linkedPlaceIds: ['rugen-jasmund-scogliere', 'muritz-parco-faggete'],
    reason: 'Esempi intatti dell’espansione post-glaciale del faggio europeo dalle coste baltiche alle piane lacustri interne.',
    description:
      'Include le scenografiche foreste di faggi secolari sulle bianche scogliere di creta di Jasmund sull’isola di Rügen e l’area naturale indisturbata di Serrahn nella Müritz.',
  },
  {
    id: 'goslar-rammelsberg',
    officialNameIt: 'Miniere di Rammelsberg, Centro storico di Goslar e Sistema idrico dell’Alto Harz',
    officialNamePl: 'Rammelsberg, Altstadt von Goslar und Oberharzer Wasserwirtschaft',
    officialNameEn: 'Mines of Rammelsberg, Historic Town of Goslar and Upper Harz Water Management System',
    year: 1992,
    kind: 'culturale',
    voivodeshipIds: ['bassa-sassonia'],
    linkedPlaceIds: ['goslar-rammelsberg'],
    reason: 'Oltre un millennio ininterrotto di estrazione metallifera che sostenne l’Impero medievale e creò un monumentale paesaggio idraulico preindustriale.',
    description:
      'Comprende le gallerie minerarie con ruote ad acqua storiche nel monte Rammelsberg, l’intatta città imperiale di Goslar e il Kaiserpfalz dell’XI secolo.',
  },
  {
    id: 'cattedrale-san-michele-hildesheim',
    officialNameIt: 'Duomo di Santa Maria e Chiesa di San Michele a Hildesheim',
    officialNamePl: 'Dom und Michaeliskirche Hildesheim',
    officialNameEn: 'St Mary’s Cathedral and St Michael’s Church at Hildesheim',
    year: 1985,
    kind: 'culturale',
    voivodeshipIds: ['bassa-sassonia'],
    linkedPlaceIds: ['hildesheim-san-michele-duomo'],
    reason: 'Capolavori fondativi dell’arte romanica ottoniana dell’anno Mille e della scultura bronzea medievale.',
    description:
      'Conservano l’armonia geometrica di San Michele con il soffitto dipinto del XIII secolo e i capolavori fusi da Bernward nel Duomo insieme al celebre rosaio millenario.',
  },
  {
    id: 'fabbrica-fagus-alfeld',
    officialNameIt: 'Fabbrica Fagus ad Alfeld',
    officialNamePl: 'Fagus-Werk in Alfeld',
    officialNameEn: 'Fagus Factory in Alfeld',
    year: 2011,
    kind: 'culturale',
    voivodeshipIds: ['bassa-sassonia'],
    linkedPlaceIds: ['alfeld-fabbrica-fagus'],
    reason: 'Pietra miliare dell’architettura industriale moderna progettata nel 1911 da Walter Gropius e Adolf Meyer.',
    description:
      'Prima grande facciata continua in vetro priva di pilastri portanti agli angoli, concepita per dare luce naturale agli operai di uno stabilimento tuttora attivo.',
  },
  {
    id: 'bauhaus-dessau-weimar',
    officialNameIt: 'Bauhaus e i suoi siti a Weimar, Dessau e Bernau',
    officialNamePl: 'Bauhaus und seine Stätten in Weimar, Dessau und Bernau',
    officialNameEn: 'Bauhaus and its Sites in Weimar, Dessau and Bernau',
    year: 1996,
    kind: 'culturale',
    voivodeshipIds: ['sassonia-anhalt', 'turingia'],
    linkedPlaceIds: ['dessau-bauhaus', 'weimar-buchenwald-bauhaus'],
    reason: 'La scuola di architettura, arte e design più influente del XX secolo, simbolo della modernità razionalista.',
    description:
      'Riunisce la prima sede di Weimar disegnata da van de Velde e la Haus am Horn con l’edificio iconico di Gropius, le Case dei Maestri a Dessau e gli edifici del Törten.',
  },
  {
    id: 'giardini-dessau-worlitz',
    officialNameIt: 'Regno dei Giardini di Dessau-Wörlitz',
    officialNamePl: 'Gartenreich Dessau-Wörlitz',
    officialNameEn: 'Garden Kingdom of Dessau-Wörlitz',
    year: 2000,
    kind: 'culturale',
    voivodeshipIds: ['sassonia-anhalt'],
    linkedPlaceIds: ['dessau-giardini-worlitz'],
    reason: 'Primo grande giardino paesaggistico all’inglese dell’Europa continentale, espressione pedagogica e armoniosa dell’Illuminismo.',
    description:
      'Vasto paesaggio lungo l’Elba integrato fra laghi navigabili, canali, ponti sperimentali, palazzi neoclassici, statue e coltivazioni aperte al pubblico sin dal Settecento.',
  },
  {
    id: 'siti-lutero-wittenberg-eisleben',
    officialNameIt: 'Monumenti commemorativi di Lutero a Eisleben e Wittenberg',
    officialNamePl: 'Luthergedenkstätten in Eisleben und Wittenberg',
    officialNameEn: 'Luther Memorials in Eisleben and Wittenberg',
    year: 1996,
    kind: 'culturale',
    voivodeshipIds: ['sassonia-anhalt'],
    linkedPlaceIds: ['wittenberg-luoghi-lutero'],
    reason: 'I luoghi originali legati alla nascita, predicazione, insegnamento e morte di Martin Lutero e di Filippo Melantone.',
    description:
      'A Wittenberg abbracciano la Schlosskirche delle 95 Tesi, la Stadtkirche con gli altari di Cranach, la casa di Melantone e il convento della Lutherhaus.',
  },
  {
    id: 'quedlinburg-citta-vecchia',
    officialNameIt: 'Collegiata, Castello e Città Vecchia di Quedlinburg',
    officialNamePl: 'Stiftskirche, Schloss und Altstadt von Quedlinburg',
    officialNameEn: 'Collegiate Church, Castle and Old Town of Quedlinburg',
    year: 1994,
    kind: 'culturale',
    voivodeshipIds: ['sassonia-anhalt'],
    linkedPlaceIds: ['quedlinburg-citta-vecchia', 'quedlinburg-collegiata-castello'],
    reason: 'Esempio straordinario di città medievale europea ai piedi di una basilica ottoniana con oltre duemila case a graticcio.',
    description:
      'Custodisce la rocca imperiale dei primi re sassoni, uno dei più ricchi tesori sacri dell’Alto Medioevo e otto secoli di architettura lignea urbana intatta.',
  },
  {
    id: 'duomo-naumburg',
    officialNameIt: 'Duomo di Naumburg',
    officialNamePl: 'Naumburger Dom',
    officialNameEn: 'Naumburg Cathedral',
    year: 2018,
    kind: 'culturale',
    voivodeshipIds: ['sassonia-anhalt'],
    linkedPlaceIds: ['naumburg-duomo'],
    reason: 'Testimonianza insuperata dell’architettura di transizione dal romanico al gotico e della grande scultura figurativa duecentesca.',
    description:
      'Il coro occidentale ospita le dodici celebri statue dei fondatori realizzate dal Maestro di Naumburg, fra cui il celebre ritratto di Uta di Ballenstedt.',
  },
  {
    id: 'weimar-classica',
    officialNameIt: 'Weimar Classica',
    officialNamePl: 'Klassisches Weimar',
    officialNameEn: 'Classical Weimar',
    year: 1998,
    kind: 'culturale',
    voivodeshipIds: ['turingia'],
    linkedPlaceIds: [
      'weimar-case-goethe-schiller',
      'weimar-castello-parco-ilm',
      'weimar-biblioteca-anna-amalia',
    ],
    reason: 'Insieme di dimore, castelli, biblioteche e parchi che resero un piccolo ducato il centro culturale dell’umanesimo tedesco.',
    description:
      'Comprende le case di Goethe, Schiller ed Herder, il Castello Ducale, la Biblioteca rococò della Duchessa Anna Amalia, il Park an der Ilm e le residenze di Belvedere e Tiefurt.',
  },
  {
    id: 'castello-wartburg',
    officialNameIt: 'Castello della Wartburg',
    officialNamePl: 'Wartburg',
    officialNameEn: 'Wartburg Castle',
    year: 1999,
    kind: 'culturale',
    voivodeshipIds: ['turingia'],
    linkedPlaceIds: ['eisenach-wartburg'],
    reason: 'Fortezza simbolo del feudalesimo centroeuropeo e luogo in cui Martin Lutero tradusse il Nuovo Testamento in tedesco.',
    description:
      'Sorge sopra Eisenach custodendo il Palas romanico del XII secolo, la memoria di santa Elisabetta e la modesta stanza lignea dello «Junker Jörg».',
  },
  {
    id: 'faggete-hainich',
    officialNameIt: 'Faggete primordiali e antiche — Parco Nazionale di Hainich',
    officialNamePl: 'Nationalpark Hainich (Alte Buchenwälder)',
    officialNameEn: 'Ancient and Primeval Beech Forests (Hainich)',
    year: 2011,
    kind: 'naturale',
    transnational: 'Sito naturale transnazionale europeo delle faggete vetuste',
    voivodeshipIds: ['turingia'],
    linkedPlaceIds: ['turingia-hainich-parco'],
    reason: 'La maggiore foresta continua di latifoglie spontanee decidue di tutta la Germania centrale.',
    description:
      'Protetta come riserva naturale integra nel cuore della Turingia ed esplorabile anche in quota lungo la passerella sospesa tra le chiome del Baumkronenpfad.',
  },
  {
    id: 'ferriera-volklingen',
    officialNameIt: 'Ferriera storica di Völklingen',
    officialNamePl: 'Völklinger Hütte',
    officialNameEn: 'Völklingen Ironworks',
    year: 1994,
    kind: 'culturale',
    voivodeshipIds: ['saarland'],
    linkedPlaceIds: ['volklingen-ferriera'],
    reason: 'Primo sito dell’età industriale al mondo iscritto all’UNESCO: un’acciaieria integrata del XIX–XX secolo conservata per intero.',
    description:
      'Sei colossali altiforni, la cattedrale delle soffianti a gas e i nastri sopraelevati lungo la Saar raccontano un secolo di siderurgia europea e ospitano grandi mostre d’arte.',
  },
];

export const GERMAN_ITINERARIES: Itinerary[] = [
  {
    id: 'asse-berlino-potsdam-sassonia',
    title: 'Da Berlino a Potsdam e alla Sassonia Barocca sull’Elba',
    theme: 'Capitali storiche, regge prussiane, barocco e natura sull’Elba',
    durationDays: 8,
    summary:
      'L’itinerario classico dell’est tedesco: cinque giorni fra i musei e le memorie novecentesche di Berlino e i parchi reali di Potsdam, per poi scendere tra le porcellane di Meißen, i palazzi ricostruiti di Dresda, i torrioni della Svizzera Sassone e le piazze musicali di Lipsia.',
    bestSeason: 'Maggio–ottobre e dicembre (mercatini storici di Dresda e Lipsia)',
    transportNotes:
      'Interamente percorribile in treno rapido ed regionale (ICE/EC/RE/S-Bahn): Berlino–Potsdam in 30 min, Berlino–Dresda in 1h55, Dresda–Bastei in S1 (40 min), Dresda–Lipsia in 1h.',
    alternatives:
      'Aggiungere un’escursione in giornata da Berlino o Cottbus tra i canali silenziosi della Riserva dello Spreewald oppure verso la badia cistercense in mattoni di Chorin.',
    stops: [
      {
        order: 1,
        cityId: 'berlino',
        placeIds: [
          'berlino-porta-brandeburgo',
          'berlino-isola-dei-musei',
          'berlino-pergamon-neues',
          'berlino-reichstag',
          'berlino-memoriale-olocausto',
          'berlino-east-side-gallery',
        ],
        title: 'Berlino: l’Isola dei Musei e le cicatrici del Novecento',
        visitTime: '3 – 4 giorni',
        description:
          'Passeggiata lungo Unter den Linden fino alla Porta di Brandeburgo e al Reichstag, immersione nel Neues Museum e nelle gallerie dell’Isola, seguita dal percorso storico fra Memoriale dell’Olocausto, Topografia del Terrore e East Side Gallery.',
        geographicNote: 'Valle della Sprea, pianura nord-tedesca.',
      },
      {
        order: 2,
        cityId: 'potsdam',
        placeIds: ['potsdam-sanssouci', 'potsdam-neues-palais', 'potsdam-cecilienhof', 'potsdam-quartiere-olandese'],
        title: 'Potsdam: il sogno illuminista di Sanssouci e Cecilienhof',
        visitTime: '1 giorno pieno',
        description:
          'Vigne terrazzate e palazzi UNESCO di Federico il Grande nel vasto parco di Sanssouci, pranzo nel Quartiere Olandese e pomeriggio sulle sponde lacustri di Cecilienhof, luogo della Conferenza del 1945.',
        geographicNote: 'A 25 km a sud-ovest di Berlino fra i laghi della Havel.',
      },
      {
        order: 3,
        cityId: 'meissen-sassonia',
        placeIds: ['meissen-albrechtsburg-duomo', 'meissen-manifattura-porcellane'],
        title: 'Meißen: culla della porcellana e rocca sull’Elba',
        visitTime: 'Mezza giornata',
        description:
          'Visita alla storica Manifattura di Porcellana delle spade blu incrociate e salita al colle dell’Albrechtsburg, prima residenza tardo-gotica tedesca affacciata sui vigneti dell’Elba.',
        geographicNote: '25 km a nord-ovest di Dresda sulla valle viticola dell’Elba.',
      },
      {
        order: 4,
        cityId: 'dresda',
        placeIds: ['dresda-frauenkirche', 'dresda-zwinger', 'dresda-semperoper', 'dresda-castello-grunes', 'dresda-bastei'],
        title: 'Dresda barocca e le rocce del Ponte Bastei',
        visitTime: '2 giorni',
        description:
          'Un giorno nel cuore barocco ricostruito tra Frauenkirche, Zwinger, Semperoper e la Volta Verde nel Castello, e un giorno di escursione nella Svizzera Sassone tra i canyon di arenaria del Ponte Bastei.',
        geographicNote: 'Ansa dell’Elba ai piedi dell’Elbsandsteingebirge.',
      },
      {
        order: 5,
        cityId: 'lipsia',
        placeIds: ['lipsia-thomaskirche', 'lipsia-nikolaikirche', 'lipsia-museo-bach-rathaus', 'lipsia-passaggi-madler'],
        title: 'Lipsia: sulle orme di Bach e del 1989',
        visitTime: '1 – 1,5 giorni',
        description:
          'Dalla chiesa di San Tommaso dove diresse Bach alla Nikolaikirche delle manifestazioni pacifiche del 1989, attraverso le eleganti gallerie mercantili del Mädler-Passage.',
        geographicNote: 'Pianura sassone occidentale, comoda base ICE verso Berlino o la Turingia.',
      },
    ],
  },
  {
    id: 'germania-novecento-storia',
    title: 'La Germania del Novecento: Memoria, Industria e Bauhaus',
    theme: 'Storia contemporanea, campi commemorativi, avanguardie moderniste e Ruhr',
    durationDays: 7,
    summary:
      'Un grande percorso tematico attraverso il secolo più drammatico e innovatore della storia tedesca: dalla Berlino della Guerra Fredda e della Shoah fino alle architetture visionarie del Bauhaus a Dessau, al monito di Buchenwald presso Weimar, ai processi storici di Norimberga e alla metamorfosi culturale della Ruhr.',
    bestSeason: 'Tutto l’anno (ottimo in primavera e autunno)',
    transportNotes:
      'Collegamenti ferroviari rapidi ICE sull’asse Berlino–Dessau–Erfurt/Weimar–Norimberga–Essen.',
    alternatives:
      'Includere il Memoriale di Dachau poco a nord di Monaco di Baviera o la Ferriera UNESCO di Völklingen nel Saarland.',
    stops: [
      {
        order: 1,
        cityId: 'berlino',
        placeIds: ['berlino-memoriale-olocausto', 'berlino-topografia-checkpoint', 'berlino-east-side-gallery'],
        title: 'Berlino divisa e i luoghi della memoria',
        visitTime: '2 giorni',
        description:
          'Approfondimento storiografico tra il Museo Ebraico di Daniel Libeskind, Topografia del Terrore, il Memoriale del Muro sulla Bernauer Straße e le sponde della Sprea.',
        geographicNote: 'Cuore di Berlino tra Mitte e Kreuzberg.',
      },
      {
        order: 2,
        cityId: 'dessau-wittenberg',
        placeIds: ['dessau-bauhaus'],
        title: 'Dessau: la rivoluzione estetica del Bauhaus',
        visitTime: '1 giorno',
        description:
          'Visita all’edificio manifesto di Walter Gropius, alle luminose Case dei Maestri di Kandinsky e Klee e al Bauhaus Museum dedicato al design moderno.',
        geographicNote: 'Sull’Elba centrale fra Berlino e Lipsia.',
      },
      {
        order: 3,
        cityId: 'weimar',
        placeIds: ['weimar-buchenwald-bauhaus'],
        title: 'Weimar e il Memoriale di Buchenwald',
        visitTime: '1 giorno',
        description:
          'Contrasto incisivo tra le origini del Bauhaus 1919 e della Repubblica di Weimar nel centro cittadino e il percorso commemorativo sulla collina dell’Ettersberg.',
        geographicNote: 'Turingia centrale, a 20 min di bus dalla città classica.',
      },
      {
        order: 4,
        cityId: 'norimberga',
        placeIds: ['norimberga-centro-documentazione'],
        title: 'Norimberga: Dokumentationszentrum e Aula del Processo',
        visitTime: '1 giorno',
        description:
          'L’ex area dei raduni nazisti e l’Aula 600 del Palazzo di Giustizia dove si tenne il Processo internazionale del 1945–1946.',
        geographicNote: 'Media Franconia, Baviera settentrionale.',
      },
      {
        order: 5,
        cityId: 'dusseldorf-ruhr',
        placeIds: ['zollverein-essen', 'essen-villa-hugel-folkwang'],
        title: 'Essen e la Ruhr: da capitale del carbone a parco culturale',
        visitTime: '1 – 2 giorni',
        description:
          'Esplorazione della miniera e cokeria UNESCO Zollverein, del Ruhr Museum e del vicino Museo Folkwang fino ai moli rinnovati del MedienHafen di Düsseldorf.',
        geographicNote: 'Bacino della Ruhr, Renania Settentrionale-Vestfalia.',
      },
    ],
  },
  {
    id: 'baviera-imperiale-alpi',
    title: 'Monaco, Ratisbona e la Corona delle Alpi Bavaresi',
    theme: 'Arte reale Wittelsbach, città danubiane e grandi scenari alpini',
    durationDays: 7,
    summary:
      'Da nord a sud attraverso la Baviera storica e montana: l’intatta città imperiale di Ratisbona sul Danubio, la vitale capitale Monaco di Baviera fra musei ed Englischer Garten, fino ai castelli di Ludovico II, alla Wieskirche, allo Zugspitze e alle acque color giada del Königssee.',
    bestSeason: 'Giugno–ottobre (funivie e laghi alpini limpidi) o inverno per mercatini e vette innevate',
    transportNotes:
      'Rete efficiente di treni regionali (Bayern-Ticket molto conveniente per gruppi fino a 5 persone) da Ratisbona a Monaco, Füssen, Garmisch-Partenkirchen e Berchtesgaden.',
    alternatives:
      'Estendere di un giorno da Monaco verso Salisburgo oltre il confine austriaco (appena 1h30 di treno) o al lago Chiemsee (Herrenchiemsee).',
    stops: [
      {
        order: 1,
        cityId: 'ratisbona',
        placeIds: ['ratisbona-centro-unesco', 'ratisbona-ponte-pietra', 'ratisbona-duomo'],
        title: 'Ratisbona: torri medievali e Ponte sul Danubio',
        visitTime: '1 – 1,5 giorni',
        description:
          'Passeggiata nell’intatto nucleo UNESCO sul Danubio fra torri patrizie, osteria storica Wurstkuchl accanto allo Steinerne Brücke e cattedrale gotica.',
        geographicNote: 'Anello più settentrionale del Danubio bavarese.',
      },
      {
        order: 2,
        cityId: 'monaco',
        placeIds: [
          'monaco-marienplatz',
          'monaco-residenza',
          'monaco-alte-pinakothek',
          'monaco-englischer-garten',
          'monaco-nymphenburg',
        ],
        title: 'Monaco di Baviera fra Residenza, Pinacoteche e Biergärten',
        visitTime: '2,5 – 3 giorni',
        description:
          'Dal carillon di Marienplatz agli splendori reali della Residenza e di Nymphenburg, con pomeriggi all’Alte Pinakothek, al Deutsches Museum e sotto gli alberi dell’Englischer Garten.',
        geographicNote: 'Altopiano prealpino lungo il fiume Isar.',
      },
      {
        order: 3,
        cityId: 'alpi-bavaresi',
        placeIds: [
          'alpi-neuschwanstein',
          'alpi-wieskirche',
          'alpi-zugspitze',
          'alpi-berchtesgaden',
        ],
        title: 'Castelli di Ludovico II, Wieskirche, Zugspitze e Berchtesgaden',
        visitTime: '2,5 – 3 giorni',
        description:
          'Dai sogni medievali di Neuschwanstein e dall’ovale rococò della Wieskirche fino alla salita sulla vetta più alta di Germania (Zugspitze) e alla navigazione elettrica sul silenzioso Königssee.',
        geographicNote: 'Arco alpino tra Algovia, Wetterstein e Alpi di Berchtesgaden.',
      },
    ],
  },
  {
    id: 'castelli-strada-romantica',
    title: 'Franconia e Strada Romantica: da Würzburg ad Augusta',
    theme: 'Borghi murati, cattedrali franconi, barocco e Strada Romantica',
    durationDays: 6,
    summary:
      'Lungo il celebre itinerario culturale dal Meno fino al Lech: gli affreschi di Tiepolo nella Residenza di Würzburg, i sette colli e le birrerie di Bamberga, la fortezza e le opere di Dürer a Norimberga e i gioielli medievali murati di Rothenburg, Dinkelsbühl e Augusta.',
    bestSeason: 'Aprile–ottobre e stagione dell’Avvento (mercatini tradizionali storici)',
    transportNotes:
      'Ottimo collegamento ferroviario regionale lungo il Meno tra Würzburg, Bamberga e Norimberga; per i tratti centrali della Strada Romantica (Rothenburg/Dinkelsbühl) bus dedicati o auto.',
    alternatives:
      'Aggiungere Ulma sul Danubio a breve distanza ad ovest di Augusta per ammirare il campanile gotico più alto al mondo.',
    stops: [
      {
        order: 1,
        cityId: 'wurzburg',
        placeIds: ['wurzburg-residenza', 'wurzburg-marienberg', 'wurzburg-alte-mainbrucke'],
        title: 'Würzburg: il Tiepolo e i vigneti sul Meno',
        visitTime: '1 giorno',
        description:
          'Lo scalone affrescato della Residenza UNESCO, sosta con un calice di vino francone sul Ponte Vecchio e salita panoramica alla fortezza di Marienberg.',
        geographicNote: 'Franconia viticola sulle rive del Meno.',
      },
      {
        order: 2,
        cityId: 'bamberga',
        placeIds: ['bamberga-centro-unesco', 'bamberga-duomo', 'bamberga-altes-rathaus'],
        title: 'Bamberga: il Municipio sul fiume e il Cavaliere del Duomo',
        visitTime: '1 giorno',
        description:
          'Esplorazione della città vescovile sui colli, della «Piccola Venezia» e delle birrerie storiche della Rauchbier affumicata.',
        geographicNote: 'Confluenza dei due rami del fiume Regnitz.',
      },
      {
        order: 3,
        cityId: 'norimberga',
        placeIds: ['norimberga-kaiserburg', 'norimberga-casa-durer', 'norimberga-san-lorenzo'],
        title: 'Norimberga: fortezza imperiale e bottega di Dürer',
        visitTime: '1 – 1,5 giorni',
        description:
          'Salita alla Kaiserburg, passeggiata sulle rive del Pegnitz, casa di Albrecht Dürer al Tiergärtnertor e capolavori lignei nelle grandi chiese gotiche.',
        geographicNote: 'Cuore della Franconia centrale.',
      },
      {
        order: 4,
        cityId: 'rothenburg-baviera',
        placeIds: ['rothenburg-centro-murato', 'rothenburg-dinkelsbuhl', 'augusta-fuggerei-idrico'],
        title: 'Rothenburg ob der Tauber, Dinkelsbühl e Augusta',
        visitTime: '2 giorni',
        description:
          'Cammino di ronda sulle mura di Rothenburg, case colorate a graticcio di Dinkelsbühl e arrivo ad Augusta tra la Fuggerei del 1521 e i canali UNESCO.',
        geographicNote: 'Corridoio storico della Romantische Straße.',
      },
    ],
  },
  {
    id: 'reno-foresta-nera-heidelberg',
    title: 'Dal Neckar alla Foresta Nera e al Lago di Costanza',
    theme: 'Romanticismo universitario, termalismo elegante, abeti e grandi laghi alpini',
    durationDays: 6,
    summary:
      'Il meglio della Germania sud-occidentale tra il Baden e la Svevia: le rovine di Heidelberg sopra il Neckar, l’abbazia cistercense di Maulbronn, i viali termali di Baden-Baden, le foreste e fattorie dello Schwarzwald attorno a Friburgo e l’isola fiorita e monastica del Bodensee.',
    bestSeason: 'Maggio–ottobre (primavera fiorita sul Lago di Costanza e fresco estivo in Foresta Nera)',
    transportNotes:
      'Asse ferroviario velocissimo lungo la valle del Reno (Heidelberg–Baden-Baden–Friburgo) con rete di bus e treni gratuiti locali tramite tessera ospiti KONUS nella Foresta Nera.',
    alternatives:
      'Inserire una tappa di mezza giornata a Stoccarda (musei Mercedes-Benz/Porsche e Weissenhof) prima di scendere verso il Bodensee o Ulma.',
    stops: [
      {
        order: 1,
        cityId: 'heidelberg',
        placeIds: ['heidelberg-castello', 'heidelberg-ponte-vecchio', 'heidelberg-sentiero-filosofi'],
        title: 'Heidelberg romantica sul Neckar',
        visitTime: '1,5 giorni',
        description:
          'Salita in funicolare al Castello in arenaria rossa, università storica del 1386 e tramonto dal Sentiero dei Filosofi oltre il Ponte Vecchio.',
        geographicNote: 'Sbocco del Neckar verso la pianura renana.',
      },
      {
        order: 2,
        cityId: 'baden-baden',
        placeIds: ['maulbronn-abbazia', 'baden-terme-caracalla-friedrichsbad', 'baden-kurhaus-lichtentaler'],
        title: 'Abbazia di Maulbronn e Belle Époque termale a Baden-Baden',
        visitTime: '1,5 giorni',
        description:
          'Chiostro cistercense intatto di Maulbronn e relax nelle acque termali romane del Friedrichsbad o lungo i giardini di Baden-Baden.',
        geographicNote: 'Margini settentrionali dello Schwarzwald.',
      },
      {
        order: 3,
        cityId: 'foresta-nera',
        placeIds: ['friburgo-duomo', 'friburgo-bachle-altstadt', 'foresta-nera-parco-nazionale', 'foresta-nera-vogtsbauernhof'],
        title: 'Friburgo e i sentieri della Foresta Nera',
        visitTime: '2 giorni',
        description:
          'Guglia traforata del Duomo di Friburgo, ruscelli Bächle, grandi abeti del Parco Nazionale lungo la Schwarzwaldhochstraße e fattorie antiche dal tetto di scandole.',
        geographicNote: 'Valle del Reno superiore e creste boscate del Feldberg.',
      },
      {
        order: 4,
        cityId: 'ulma',
        placeIds: ['costanza-mainau-lago', 'ulma-cattedrale'],
        title: 'Lago di Costanza (Mainau e Reichenau) o Ulma sul Danubio',
        visitTime: '1 – 1,5 giorni',
        description:
          'Affreschi ottoniani dell’isola di Reichenau, parchi fioriti dell’Isola di Mainau sul Bodensee e chiusura sulla guglia record dell’Ulmer Münster.',
        geographicNote: 'Confine svevo fra Alpi svizzere e alto Danubio.',
      },
    ],
  },
  {
    id: 'reno-romanico-carolingio',
    title: 'Lungo il Reno, la Mosella e la Saar: Roma, Carlo Magno e Vigneti',
    theme: 'Antichità romana, cattedrali imperiali, castelli sul Reno e cultura enologica',
    durationDays: 7,
    summary:
      'L’asse fondativo più antico d’Europa a ovest: la Cappella Palatina di Carlo Magno ad Aquisgrana, il Duomo di Colonia, i castelli romantici nella gola del Medio Reno, i vigneti terrazzati della Mosella fino ai monumenti romani di Treviri, all’acciaieria UNESCO di Völklingen e alle cattedrali imperiali di Magonza, Worms e Spira.',
    bestSeason: 'Maggio–ottobre (spettacolare a settembre–ottobre durante la vendemmia del Riesling)',
    transportNotes:
      'Scenografiche linee ferroviarie lungo entrambe le rive del Reno e lungo le curve della Mosella tra Coblenza e Treviri, facilmente abbinabili ai battelli della Köln-Düsseldorfer.',
    alternatives:
      'Proseguire da Aquisgrana o Treviri verso Francoforte sul Meno e l’Assia per visitare la Casa di Goethe e i musei del Museumsufer.',
    stops: [
      {
        order: 1,
        cityId: 'aquisgrana',
        placeIds: ['aquisgrana-cattedrale', 'aquisgrana-municipio-katschhof'],
        title: 'Aquisgrana: la capitale di Carlo Magno',
        visitTime: '1 giorno',
        description:
          'Mosaici e trono imperiale nella Cappella Palatina dell’VIII secolo, Tesoro della Cattedrale e sale delle incoronazioni nel Municipio.',
        geographicNote: 'Tri-confine con Belgio e Paesi Bassi.',
      },
      {
        order: 2,
        cityId: 'colonia',
        placeIds: ['colonia-duomo', 'colonia-chiese-romaniche', 'colonia-museo-ludwig-romano'],
        title: 'Colonia: Duomo gotico e dodici basiliche romaniche',
        visitTime: '1,5 giorni',
        description:
          'Salita sul colosso gotico sul Reno, percorso tra i tesori romanici e sosta nelle birrerie della Kölsch sul lungofiume.',
        geographicNote: 'Pianura renana settentrionale.',
      },
      {
        order: 3,
        cityId: 'valle-del-reno',
        placeIds: ['coblenza-ehrenbreitstein', 'braubach-marksburg', 'valle-reno-loreley'],
        title: 'Gola del Medio Reno: Marksburg, Loreley e Coblenza',
        visitTime: '1 giorno pieno',
        description:
          'Funivia sul Deutsches Eck a Coblenza, visita dell’unico castello medievale intatto di Marksburg e navigazione fluviale sotto la rupe della Loreley.',
        geographicNote: '65 km UNESCO nella gola scistosa del Medio Reno.',
      },
      {
        order: 4,
        cityId: 'treviri',
        placeIds: ['mosella-burg-eltz', 'treviri-porta-nigra', 'treviri-duomo-liebfrauen', 'treviri-terme-basilica'],
        title: 'Mosella, Burg Eltz e la Roma tardoantica di Treviri',
        visitTime: '2 giorni',
        description:
          'Escursione nel bosco al fiabesco Burg Eltz seguito da due giornate fra Porta Nigra, Aula Palatina di Costantino, Terme Imperiali e degustazioni di Riesling sulla Mosella.',
        geographicNote: 'Valle della Mosella al confine con il Lussemburgo.',
      },
      {
        order: 5,
        cityId: 'saarbrucken',
        placeIds: ['volklingen-ferriera', 'mettlach-saarschleife'],
        title: 'Saarland: Ferriera di Völklingen e Ansa della Saarschleife',
        visitTime: '1 giorno',
        description:
          'Cammino fra gli altiforni dell’acciaieria UNESCO di Völklingen e belvedere dall’alto sulla curva forestale della Saar a Mettlach.',
        geographicNote: 'Lungo la Saar verso la Lorena.',
      },
      {
        order: 6,
        cityId: 'magonza-spira',
        placeIds: ['magonza-duomo-gutenberg', 'worms-duomo-shum', 'spira-cattedrale'],
        title: 'Cattedrali Imperiali, Gutenberg e Siti ShUM',
        visitTime: '1,5 giorni',
        description:
          'Bibbia originale di Gutenberg a Magonza, antico cimitero ebraico di Worms e immensa navata romanica salica della Cattedrale di Spira.',
        geographicNote: 'Fossato dell’Alto Reno.',
      },
    ],
  },
  {
    id: 'cultura-grimm-weimar',
    title: 'Cuore Centrale: Strada delle Fiabe, Lutero, Goethe e Monti Harz',
    theme: 'Graticcio medievale, Riforma, Classicismo di Weimar e montagne leggendarie',
    durationDays: 7,
    summary:
      'Un itinerario raffinato nel cuore spesso meno battuto della Germania fra Assia, Bassa Sassonia, Turingia e Sassonia-Anhalt: dai giochi d’acqua barocchi di Kassel ai vicoli universitari di Marburgo e Gottinga, alle case a graticcio di Quedlinburg e Goslar fino a Wittenberg, Erfurt, Weimar e la Wartburg.',
    bestSeason: 'Maggio–ottobre (escursioni in Turingia e sull’Harz) o dicembre',
    transportNotes:
      'Ottimo nodo ICE ad Erfurt, Kassel-Wilhelmshöhe e Gottinga, integrato dai treni regionali tra Quedlinburg, Wernigerode, Goslar e Weimar.',
    alternatives:
      'Inserire una visita al Duomo UNESCO di Naumburg sulla Saale o alla Fabbrica Fagus di Alfeld poco a sud di Hannover.',
    stops: [
      {
        order: 1,
        cityId: 'kassel-assia',
        placeIds: ['marburgo-elisabetta', 'kassel-bergpark'],
        title: 'Marburgo e i giochi d’acqua del Bergpark di Kassel',
        visitTime: '1,5 giorni',
        description:
          'Sulle tracce giovanili dei fratelli Grimm fra il gotico di Marburgo e le monumentali cascate dall’Ercole al castello di Wilhelmshöhe.',
        geographicNote: 'Assia settentrionale.',
      },
      {
        order: 2,
        cityId: 'goslar-harz',
        placeIds: ['goslar-rammelsberg', 'harz-parco-brocken', 'hildesheim-san-michele-duomo'],
        title: 'Goslar imperiale, Hildesheim e le vette dell’Harz',
        visitTime: '2 giorni',
        description:
          'Bronzi dell’anno Mille a Hildesheim, discesa nelle miniere d’argento di Rammelsberg a Goslar e trenino a vapore verso il Monte Brocken.',
        geographicNote: 'Massiccio montuoso dell’Harz e colline basso-sassoni.',
      },
      {
        order: 3,
        cityId: 'quedlinburg',
        placeIds: ['quedlinburg-citta-vecchia', 'quedlinburg-collegiata-castello', 'sassonia-anhalt-wernigerode'],
        title: 'Quedlinburg a graticcio e Wernigerode sull’Harz',
        visitTime: '1 giorno',
        description:
          'Oltre duemila case a graticcio medievali, la Collegiata ottoniana sullo Schlossberg e i trenini a vapore nella vicina Wernigerode.',
        geographicNote: 'Ai piedi orientali dei monti Harz.',
      },
      {
        order: 4,
        cityId: 'naumburg',
        placeIds: ['naumburg-duomo', 'naumburg-marktplatz-san-venceslao', 'naumburg-casa-nietzsche'],
        title: 'Naumburg: Duomo UNESCO, San Venceslao e vigneti sulla Saale',
        visitTime: '1 giorno',
        description:
          'Incontro con la statua di Uta nel coro occidentale del Duomo di Naumburg, organo di Bach a San Venceslao, Casa di Nietzsche e valle viticola Saale-Unstrut.',
        geographicNote: 'Valle vinicola Saale-Unstrut.',
      },
      {
        order: 5,
        cityId: 'weimar',
        placeIds: ['weimar-case-goethe-schiller', 'weimar-biblioteca-anna-amalia', 'weimar-castello-parco-ilm'],
        title: 'Weimar Classica fra Goethe, Schiller e i giardini sull’Ilm',
        visitTime: '1,5 giorni',
        description:
          'Dimore storiche dei due massimi poeti tedeschi, Biblioteca rococò Anna Amalia e quiete del parco disegnato da Goethe.',
        geographicNote: 'Turingia centrale.',
      },
      {
        order: 6,
        cityId: 'erfurt-eisenach',
        placeIds: ['erfurt-kramerbrucke-duomo', 'eisenach-wartburg', 'turingia-hainich-parco'],
        title: 'Erfurt, Castello della Wartburg e Parco Nazionale di Hainich',
        visitTime: '1,5 giorni',
        description:
          'Ponte abitato del Krämerbrücke ad Erfurt, passeggiata fra le chiome dei faggi secolari di Hainich e salita alla rocca della Wartburg dove Lutero tradusse la Bibbia.',
        geographicNote: 'Selva di Turingia e Via Regia.',
      },
    ],
  },
  {
    id: 'anseatico-nord-mare-baltico',
    title: 'Anseatica del Nord: da Brema ad Amburgo fino a Rügen',
    theme: 'Città mercantili in mattoni rossi, grandi porti, scogliere di gesso e maree',
    durationDays: 8,
    summary:
      'L’ampio arco costiero della Germania settentrionale dal Mare del Nord al Mar Baltico: le piazze civiche e la Böttcherstraße di Brema, il grande porto e l’Elbphilharmonie di Amburgo, le maree del Mare dei Wadden e le dune di Sylt, la regina anseatica Lubecca, il castello isolano di Schwerin e le falesie bianche di Rügen.',
    bestSeason: 'Maggio–settembre (giornate lunghe nordiche, battelli e spiagge baltiche/frisone)',
    transportNotes:
      'Eccellente direttrice ferroviaria costiera Brema–Amburgo–Lubecca–Schwerin–Wismar–Stralsund–Binz (Rügen), più collegamenti diretti verso Sylt.',
    alternatives:
      'Includere le saline storiche di Lüneburg poco a sud di Amburgo o una sosta marittima a Bremerhaven o sull’isola pedonale di Hiddensee.',
    stops: [
      {
        order: 1,
        cityId: 'brema',
        placeIds: ['brema-municipio-rolando', 'brema-schnoor-bottcherstrasse', 'brema-duomo-musicanti'],
        title: 'Brema: Marktplatz UNESCO, Schnoor e Musicanti',
        visitTime: '1 giorno pieno',
        description:
          'Il Municipio sul Marktplatz con Rolando, i minuscoli vicoli medievali dello Schnoor e il carillon in porcellana di Meißen nella Böttcherstraße.',
        geographicNote: 'Sul basso corso del Weser.',
      },
      {
        order: 2,
        cityId: 'amburgo',
        placeIds: ['amburgo-speicherstadt', 'amburgo-elbphilharmonie', 'amburgo-landungsbrucken', 'amburgo-michel'],
        title: 'Amburgo: Speicherstadt, Elbphilharmonie e Porto',
        visitTime: '2 giorni',
        description:
          'Canali tra i magazzini di spezie in mattoni rossi, piazza sospesa dell’Elbphilharmonie, passaggio sotto l’Elba nell’Alter Elbtunnel e panorama dal campanile del Michel.',
        geographicNote: 'Estuario dell’Elba a un centinaio di km dal Mare del Nord.',
      },
      {
        order: 3,
        cityId: 'kiel-mare-wadden',
        placeIds: ['wadden-parco-schleswig', 'sylt-dune-listland'],
        title: 'Mare dei Wadden e Isola di Sylt',
        visitTime: '1 – 1,5 giorni',
        description:
          'Camminata guidata sul fondale sabbioso di marea a St. Peter-Ording o traversata della diga ferroviaria verso le dune mobili e la scogliera rossa di Sylt.',
        geographicNote: 'Costa frisona sul Mare del Nord.',
      },
      {
        order: 4,
        cityId: 'lubecca',
        placeIds: ['lubecca-holstentor-isola', 'lubecca-marienkirche', 'lubecca-buddenbrook-cortili', 'lubecca-travemunde'],
        title: 'Lubecca: Gotico baltico, Buddenbrook e Travemünde',
        visitTime: '1,5 giorni',
        description:
          'Ingresso attraverso le torri inclinate della Holstentor, volte vertiginose in mattoni della Marienkirche, cortili nascosti e banchine sul Baltico a Travemünde.',
        geographicNote: 'Istmo baltico lungo la Trave.',
      },
      {
        order: 5,
        cityId: 'schwerin-rostock',
        placeIds: ['schwerin-castello', 'wismar-stralsund-unesco', 'rostock-warnemunde'],
        title: 'Schwerin, Wismar e Stralsund sul Mar Baltico',
        visitTime: '1,5 giorni',
        description:
          'Il Castello sull’acqua di Schwerin (UNESCO 2024) e le architetture portuali anseatiche gemelle di Wismar e Stralsund.',
        geographicNote: 'Meclemburgo-Pomerania Anteriore.',
      },
      {
        order: 6,
        cityId: 'rugen',
        placeIds: ['rugen-jasmund-scogliere', 'rugen-sellin-binz'],
        title: 'Isola di Rügen: le scogliere bianche di Jasmund e il molo di Sellin',
        visitTime: '1,5 giorni',
        description:
          'Escursione lungo l’Hochuferweg tra le faggete primordiali sopra i precipizi di creta del Königsstuhl e tramonto sul lungo pontile Belle Époque di Sellin.',
        geographicNote: 'Mar Baltico nord-orientale.',
      },
    ],
  },
];

export const GERMAN_CULTURAL_ESSAYS: CulturalEssay[] = [
  {
    id: 'storia-germania-impero-novecento',
    title: 'Dal Sacro Romano Impero alla Germania Federale',
    topic: 'Storia politica e geografia culturale dei Länder',
    eraOrTheme: 'Dall’età carolingia al XIX secolo',
    lead:
      'Per oltre un millennio la Germania non fu uno Stato centralizzato bensì un mosaico vitale di ducati, città libere imperiali, vescovadi e principati culturali — ed è proprio questa storia policentrica a spiegare perché ogni città tedesca possieda oggi musei, teatri, cattedrali e università di primo rango.',
    paragraphs: [
      'Quando Carlo Magno stabilì la propria sede prediletta ad Aquisgrana attorno al 790, legò per secoli le sorti dell’Europa centrale all’idea di un Impero cristiano policentrico. Sotto le dinastie degli Ottoni sassoni e dei Salici la regione dell’Harz, Hildesheim, Quedlinburg e le grandi diocesi renane di Colonia, Magonza, Worms, Spira e Treviri eressero le più imponenti architetture romaniche del continente.',
      'Nel Basso Medioevo accanto al potere feudale emerse la forza mercantile di oltre duecento città libere e della Lega Anseatica lungo il Mare del Nord e il Mar Baltico — da Lubecca, Brema e Amburgo fino a Stralsund — mentre a sud Augsburg, Norimberga, Ulma e Ratisbona accumulavano ricchezze che finanziarono il Rinascimento di Albrecht Dürer e delle famiglie patrizie.',
      'La Riforma protestante avviata da Martin Lutero a Wittenberg nel 1517 e la devastante Guerra dei Trent’anni conclusa con la Pace di Westfalia (1648) a Münster e Osnabrück consolidarono un equilibrio confederale unico in Europa: decine di capitali regionali — Monaco, Dresda, Berlino, Potsdam, Stoccarda, Würzburg, Weimar, Kassel, Hannover — gareggiarono nell’edificare regge barocche, pinacoteche reali, orchestre e università.',
      'Solo nel 1871 la Prussia di Otto von Bismarck unificò politicamente l’Impero tedesco dopo le guerre ottocentesche, facendo di Berlino una metropoli industriale e scientifica di prima grandezza senza però mai cancellare la ricchezza autonoma dei sedici Bundesländer che oggi formano la Repubblica Federale.',
    ],
    factsVsLegends: [
      {
        fact: 'Le città imperiali (Reichsstädte) come Norimberga, Augusta, Brema o Lubecca rispondevano direttamente all’imperatore senza obbedire a duchi locali.',
        legend: 'La Germania antica era un unico regno uniforme governato da una sola capitale fissa.',
      },
      {
        fact: 'Aquisgrana, Francoforte e Ratisbona si dividevano ruoli distinti: elezioni, incoronazioni imperiali e Dieta Perpetua.',
        legend: 'Berlino è sempre stata fin dal Medioevo la capitale storica dell’intera Germania.',
      },
    ],
    relatedCityIds: ['aquisgrana', 'norimberga', 'berlino', 'ratisbona'],
    relatedPlaceIds: ['aquisgrana-cattedrale', 'norimberga-kaiserburg', 'francoforte-romerberg-duomo'],
  },
  {
    id: 'germania-divisa-riunificazione',
    title: 'Novecento, Germania Divisa e Riunificazione (1918–1990)',
    topic: 'Storia contemporanea e cultura della memoria',
    eraOrTheme: '1918 – 1990 e memoria pubblica',
    lead:
      'Nessun altro Paese europeo espone con altrettanto rigore civico e trasparenza documentaria le proprie responsabilità storiche accanto alle conquiste di libertà: dai laboratori della Repubblica di Weimar e del Bauhaus all’abisso della dittatura nazista fino alla Rivoluzione Pacifica del 1989.',
    paragraphs: [
      'Dopo il crollo dell’Impero nel 1918, a Weimar vide la luce la prima democrazia costituzionale tedesca e una fioritura straordinaria di cultura e avanguardia nella Berlino degli anni Venti: dal cinema espressionista ai teatri di Brecht fino alla rivoluzione architettonica del Bauhaus a Weimar e Dessau.',
      'La crisi economica e la presa del potere di Adolf Hitler nel 1933 spensero le libertà democratiche precipitando l’Europa nella Seconda guerra mondiale e nella Shoah. Oggi decine di siti autentici — da Topografia del Terrore e il Memoriale dell’Olocausto a Berlino, ai campi commemorativi di Dachau e Buchenwald, fino all’Aula del Processo di Norimberga — mantengono viva un’educazione critica esemplare.',
      'Dal 1945 al 1990 la Germania visse la frattura della Guerra Fredda tra Repubblica Federale (Ovest, con capitale provvisoria a Bonn) e Repubblica Democratica (DDR ad Est, con Berlino Est capitale), divise dal confine fortificato e dal Muro di Berlino eretto nell’agosto 1961.',
      'Furono le grandi veglie di preghiera e marce non violente partite nell’autunno 1989 dalla Nikolaikirche di Lipsia («Wir sind das Volk» — «Noi siamo il popolo») a condurre il 9 novembre 1989 all’apertura del Muro di Berlino e alla Riunificazione pacifica del 3 ottobre 1990.',
    ],
    factsVsLegends: [
      {
        fact: 'Le manifestazioni pacifiche settimanali della Nikolaikirche di Lipsia guidate da cittadini disarmati aprirono la strada alla caduta del Muro il 9 novembre 1989.',
        legend: 'Il Muro di Berlino crollò in una sola notte soltanto per un incidente tecnico senza mesi di mobilitazione popolare.',
      },
      {
        fact: 'La quasi totalità dei memoriali nazionali tedeschi (Buchenwald, Dachau, Topografia del Terrore, Memoriale di Berlino) è a ingresso gratuito.',
        legend: 'I luoghi della memoria della Seconda guerra mondiale sono chiusi o poco segnalati al pubblico.',
      },
    ],
    relatedCityIds: ['berlino', 'lipsia', 'weimar', 'norimberga'],
    relatedPlaceIds: [
      'berlino-memoriale-olocausto',
      'berlino-topografia-checkpoint',
      'lipsia-nikolaikirche',
      'weimar-buchenwald-bauhaus',
    ],
  },
  {
    id: 'weimar-romanticismo-bauhaus',
    title: 'Classicismo, Romanticismo, Musica e Rivoluzione Bauhaus',
    topic: 'Letteratura, arti figurative, filosofia e design',
    eraOrTheme: 'Dal XVIII secolo al Modernismo',
    lead:
      'Tra i salotti di Weimar, i fiordi baltici di Rügen, le gole di Heidelberg e le vetrate trasparenti di Dessau si snoda l’arco creativo che definì l’identità culturale moderna della Germania — e insieme gran parte del linguaggio artistico, musicale e progettuale occidentale.',
    paragraphs: [
      'Fra il 1775 e la morte di Goethe nel 1832 la minuscola Weimar divenne il crocevia dell’umanesimo europeo: Goethe e Schiller elaborarono una visione dell’arte fondata sull’armonia classica, Herder indagò lo spirito delle culture popolari, mentre a pochi chilometri a Lipsia e a Eisenach risuonava l’eredità immortale di Johann Sebastian Bach.',
      'Quasi contemporaneamente l’età romantica riscoprì il Medioevo, il paesaggio selvaggio e il folklore nazionale: Caspar David Friedrich dipinse la vertigine contemplativa sulle scogliere bianche di Rügen e nella Svizzera Sassone, mentre i fratelli Jacob e Wilhelm Grimm raccolsero a Marburgo, Kassel e Gottinga le fiabe popolari tedesche.',
      'All’alba del Novecento la Germania si fece invece culla della modernità visiva e architettonica: prima con la colonia Art Nouveau della Mathildenhöhe a Darmstadt e con la Fabbrica Fagus di Gropius ad Alfeld (1911), poi dal 1919 al 1933 con il Bauhaus fra Weimar e Dessau, dove pittura astratta (Kandinsky, Klee), fotografia, tipografia e architettura razionalista riscrissero per sempre gli oggetti della vita quotidiana.',
    ],
    factsVsLegends: [
      {
        fact: 'I fratelli Grimm erano in realtà rigorosi filologi, giuristi e fondatori del monumentale Dizionario Storico della lingua tedesca, oltre che raccoglitori di fiabe orali.',
        legend: 'Le fiabe dei Grimm furono inventate di sana pianta come libretti per bambini.',
      },
      {
        fact: 'Il Bauhaus non è soltanto uno stile di edifici bianchi: nacque per unire artigianato e industria nella produzione di sedie, lampade, tessuti e quartieri popolari accessibili.',
        legend: 'Il Bauhaus progettava solo ville di lusso per collezionisti.',
      },
    ],
    relatedCityIds: ['weimar', 'dessau-wittenberg', 'heidelberg', 'rugen'],
    relatedPlaceIds: [
      'weimar-case-goethe-schiller',
      'dessau-bauhaus',
      'rugen-jasmund-scogliere',
      'heidelberg-castello',
    ],
  },
  {
    id: 'riforma-luterana-cattedrali',
    title: 'La Riforma Protestante e il Volto Sacro delle Cattedrali',
    topic: 'Storia religiosa, stampa, musica liturgica e architettura',
    eraOrTheme: 'XI – XVII secolo',
    lead:
      'Dalle grandi basiliche imperiali cattoliche del Reno fino alle chiese luterane spoglie e luminose di Wittenberg ed Eisenach, il viaggio in Germania rivela come la Riforma abbia trasformato non soltanto la teologia ma la lingua stessa, la musica corale e la pittura tedesca.',
    paragraphs: [
      'Prima ancora dell’età di Lutero, la valle del Reno aveva visto nascere i colossi romanici delle tre «Cattedrali Imperiali» di Spira, Worms e Magonza — affiancate dalle millenarie comunità ebraiche ashkenazite ShUM — e le grandi fabbriche gotiche dei Duomi di Colonia, Friburgo, Ulma e Ratisbona.',
      'Quando il 31 ottobre 1517 a Wittenberg Martin Lutero rese pubbliche le 95 Tesi contro le indulgenze (diffuse in poche settimane in tutta Europa grazie all’invenzione della stampa a caratteri mobili compiuta da Johannes Gutenberg attorno al 1450 a Magonza), l’Europa cristiana si divise in modo irreversibile.',
      'Ritiratosi poi nel castello della Wartburg sopra Eisenach nel 1521–1522, Lutero tradusse il Nuovo Testamento in un tedesco vivo e comprensibile a tutti, unificando di fatto la lingua letteraria tedesca; con l’enfasi sull’ascolto della Parola e sul canto comunitario dei corali fiorì inoltre una tradizione organistica e polifonica che culminò nel genio di Johann Sebastian Bach alla Thomaskirche di Lipsia.',
    ],
    factsVsLegends: [
      {
        fact: 'Le chiese passate al luteranesimo a Norimberga o Lubecca non distrussero le opere d’arte cattoliche precedenti, salvando capolavori di Veit Stoß e Lucas Cranach.',
        legend: 'Tutte le chiese protestanti tedesche rimossero o distrussero completamente altari e sculture medievali.',
      },
      {
        fact: 'Gutenberg a Magonza integrò lega metallica, inchiostro oleoso e torchio a vite creando un sistema industriale riproducibile.',
        legend: 'La Riforma di Wittenberg si diffuse solo tramite predicazioni orali locali.',
      },
    ],
    relatedCityIds: ['dessau-wittenberg', 'erfurt-eisenach', 'magonza-spira', 'lipsia'],
    relatedPlaceIds: [
      'wittenberg-luoghi-lutero',
      'eisenach-wartburg',
      'magonza-duomo-gutenberg',
      'spira-cattedrale',
    ],
  },
  {
    id: 'graticcio-gotico-baltico-gastronomia',
    title: 'Case a Graticcio, Gotico Baltico e Cultura della Birra e del Vino',
    topic: 'Architettura tradizionale, tradizioni conviviali e paesaggio rurale',
    eraOrTheme: 'Tradizione costruttiva ed enogastronomia regionale',
    lead:
      'Due materiali poveri e locali — la quercia intonacata a graticcio (Fachwerk) nel centro-sud e il mattone cotto (Backstein) lungo le coste prive di pietra del nord — disegnano i due grandi volti architettonici del paesaggio tedesco insieme alla civiltà millenaria del luppolo e del Riesling.',
    paragraphs: [
      'Dove abbondavano i boschi di querce e mancava pietra da taglio facile, i maestri carpentieri tedeschi perfezionarono il Fachwerk: un telaio elastico di travi incastrate con cavicchi lignei senza chiodi di ferro, riempito con argilla e paglia e spesso decorato con intagli e motti morali (capolavori intatti si ammirano a Quedlinburg, Celle, Goslar, Rothenburg, Marburgo ed Erfurt).',
      'Lungo il Mar Baltico invece le grandi città mercantili anseatiche — Lubecca, Wismar, Stralsund, Rostock — tradussero l’audacia verticale del gotico francese nell’argilla cotta delle fornaci locali (Backsteingotik), innalzando volte e campanili rossi che guidavano le navi in arrivo dal mare.',
      'La stessa varietà geografica si riflette a tavola: la celebre legge di purezza bavarese del 1516 (Reinheitsgebot) tutela la grande tradizione brassicola fra Monaco e la Franconia (Rauchbier di Bamberga, Weißbier, Kölsch di Colonia e Altbier di Düsseldorf), mentre lungo i pendii scistosi e soleggiati della Mosella, del Medio Reno, del Palatinato e della Franconia il vitigno Riesling raggiunge vertici riconosciuti in tutto il mondo.',
    ],
    factsVsLegends: [
      {
        fact: 'Le diverse regioni tedesche usano schemi di travatura a graticcio chiaramente distinguibili per epoca e area (stile francone, alemanno o basso-sassone).',
        legend: 'Tutte le case a graticcio in Germania hanno lo stesso disegno ornamentale standard.',
      },
      {
        fact: 'Oltre alla birra, la Germania ospita 13 regioni vinicole ufficiali di altissima qualità soprattutto lungo Reno, Mosella, Meno, Neckar e Saale-Unstrut.',
        legend: 'In Germania si beve tradizionalmente solo birra.',
      },
    ],
    relatedCityIds: ['quedlinburg', 'naumburg', 'lubecca', 'bamberga', 'treviri'],
    relatedPlaceIds: [
      'quedlinburg-citta-vecchia',
      'lubecca-marienkirche',
      'celle-graticcio',
      'rudesheim-vigneti',
    ],
  },
];

export const GERMAN_PRACTICAL_SECTIONS: PracticalSection[] = [
  {
    id: 'euro-pagamenti',
    title: 'Valuta, Pagamenti e Mance (Trinkgeld)',
    summary:
      'La Germania utilizza l’Euro (EUR). L’accettazione delle carte è molto migliorata negli ultimi anni, ma il contante resta ancora richiesto in alcuni piccoli caffè, panifici e Biergärten.',
    details: [
      'Valuta: Euro (EUR), nessun cambio necessario per i viaggiatori italiani.',
      'Pagamenti elettronici: carte Visa, Mastercard e pagamenti NFC (Apple Pay / Google Pay) sono accettati quasi ovunque nei musei, hotel, grandi ristoranti e treni; tuttavia conviene sempre avere con sé 30–50 € in contanti per piccoli chioschi di Currywurst, gelaterie, mercatini, traghetti locali o osterie storiche («Nur Barzahlung» = solo contanti).',
      'Mance nei ristoranti: è buona norma arrotondare il conto di circa il 5–10% comunicando direttamente l’importo totale al cameriere mentre paga (es. su un conto da 37 € dire «40, bitte» oppure «Stimmt so» se si lascia il resto).',
      'Attenzione alle vecchie carte solo «EC-Karte / Girocard»: alcune botteghe di provincia che mostrano solo il logo Girocard non accettano sempre carte di credito straniere; verificare prima di ordinare se non si ha contante.',
    ],
  },
  {
    id: 'lingua-frasi',
    title: 'Lingua Tedesca e Frasario di Viaggio (con pronuncia)',
    summary:
      'La lingua ufficiale è il tedesco (Deutsch). Nelle grandi città, negli hotel e nelle ferrovie l’inglese è parlato diffusamente, ma alcune parole di cortesia e lettura delle insegne locali rendono il viaggio molto più agevole.',
    details: [
      'Regole rapide di lettura: «ei / ai» si legge «ai» (Heidelberg = Haidelberg); «ie» si legge «i lunga» (Wiesbaden = Visbaden); «eu / äu» si legge «oi» (Neuschwanstein = Noiscvanstain); «sch» come «sc» di scena; «z» come «ts» dura; «v» quasi sempre come «f» (Völklingen = Fölklingen); «w» come «v» italiana (Wartburg = Vartburg).',
      'Le vocali con dieresi (Umlaut): «ä» si legge «e» aperta; «ö» come la «eu» francese; «ü» come la «u» francese/lombarda; «ß» (Eszett) equivale sempre a una «ss» aspra.',
      'Tutte le voci di questa guida Mivoka includono il pulsante di ascolto vocale nella corretta pronuncia tedesca (de-DE).',
    ],
    table: [
      { col1: 'Buongiorno / Ciao (formale)', col2: 'Guten Tag / Hallo', col3: 'GU-ten tag / HA-lo' },
      { col1: 'Grazie / Prego', col2: 'Danke (schön) / Bitte (sehr)', col3: 'DAN-che scion / BI-te zer' },
      { col1: 'Mi scusi / Permesso', col2: 'Entschuldigung', col3: 'ent-SCIUL-di-gung' },
      { col1: 'Sì / No', col2: 'Ja / Nein', col3: 'ia / nain' },
      { col1: 'Il conto, per favore', col2: 'Die Rechnung, bitte', col3: 'di RECH-nung BI-te' },
      { col1: 'Solo contanti / Con carta', col2: 'Nur Barzahlung / Mit Karte', col3: 'nur BAR-tsa-lung / mit KAR-te' },
      { col1: 'Stazione ferroviaria / Binario', col2: 'Bahnhof (Hbf) / Gleis', col3: 'BAN-hof / glais' },
      { col1: 'Biglietteria / Uscita', col2: 'Kasse / Ausgang', col3: 'KA-se / AUS-gang' },
      { col1: 'Aperto / Chiuso', col2: 'Geöffnet / Geschlossen', col3: 'ghe-ÖF-net / ghe-SCLÒS-sen' },
      { col1: 'Ingresso / Centro storico', col2: 'Eingang / Altstadt', col3: 'AIN-gang / ALT-sciat' },
      { col1: 'Acqua naturale / frizzante', col2: 'Wasser ohne / mit Kohlensäure', col3: 'VA-ser O-ne / mit KO-len-zoire' },
      { col1: 'Alla salute! (Brindisi)', col2: 'Prost! / Zum Wohl!', col3: 'prost / tsum vol' },
    ],
  },
  {
    id: 'treni-db-deutschlandticket',
    title: 'Treni Deutsche Bahn, ICE e Deutschlandticket',
    summary:
      'La Germania possiede una delle reti ferroviarie più dense del mondo, ma richiede attenzione nella scelta fra treni rapidi a lunga percorrenza e trasporti regionali.',
    details: [
      'Deutsche Bahn (DB) — lunga percorrenza: i treni ICE e IC collegano tutte le metropoli (Berlino, Monaco, Francoforte, Amburgo, Colonia). Acquistare i biglietti Sparpreis o Super Sparpreis in anticipo sull’app «DB Navigator» permette forti risparmi rispetto alla tariffa flessibile del giorno stesso; prevedere sempre margini di coincidenza prudenti perché la puntualità DB può risentire dei grandi cantieri sulla rete.',
      'Deutschlandticket (abbonamento mensile nazionale): per soggiorni di più giorni con numerosi spostamenti regionali e urbani conviene valutare l’abbonamento mensile digitale sui treni regionali (RE, RB, IRE), S-Bahn, U-Bahn, tram e bus pubblici di tutta la Germania (esclusi ICE, IC, EC e FlixTrain). Attenzione: è un abbonamento con rinnovo automatico che va disdetto prima della scadenza mensile prevista (spesso entro il 10 del mese tramite portale/app dell’operatore scelto, es. HVV Switch o Mo.pla).',
      'Biglietti regionali giornalieri dei Länder: per gruppi da 2 a 5 persone su tratte regionali singole esistono ottimi pass giornalieri locali (es. Bayern-Ticket, Quer-durchs-Land-Ticket, Baden-Württemberg-Ticket, Brandenburg-Berlin-Ticket) validi senza abbonamento.',
      'Validazione: molti biglietti regionali cartacei o urbani comprati in stazione vanno obliterati nelle macchinette (Entwerter) sulla banchina PRIMA di salire sul treno o sul tram (i biglietti digitali e quelli con data/ora pre-stampata non si obliterano).',
    ],
  },
  {
    id: 'mobilita-urbana-auto-autobahn',
    title: 'Trasporti Urbani, Biciclette e Guida su Strada',
    summary:
      'Le città tedesche favoriscono pedoni, trasporti su ferro (U-Bahn, S-Bahn, Straßenbahn) e piste ciclabili; in auto occorre prestare attenzione alle zone ambientali (Umweltzone).',
    details: [
      'Trasporti cittadini: le reti di Berlino (BVG), Monaco (MVV), Amburgo (HVV), Francoforte (RMV) e Colonia (KVB) funzionano su fiducia senza tornelli d’ingresso in metro — ma i controllori in borghese applicano multe elevate immediate a chi viaggia senza titolo valido.',
      'Bollino ambientale (Umweltplakette): se si entra con un’auto propria nei centri di Berlino, Monaco, Stoccarda, Francoforte, Colonia o Heidelberg è obbligatorio esporre sul parabrezza il bollino verde (Umweltplakette Grüne 4), acquistabile prima del viaggio presso TÜV/DEKRA o comuni tedeschi dietro esibizione del libretto.',
      'Autobahn e limiti: su alcuni tratti autostradali privi di cartello vige una velocità consigliata di 130 km/h (Richtgeschwindigkeit), ma molti segmenti hanno oggi limiti obbligatori di 100–130 km/h, cantieri frequenti e severi autovelox fissi anche nei centri abitati (30–50 km/h).',
      'Piste ciclabili (Radwege): non camminare mai sulle corsie dipinte o pavimentate in rosso lungo i marciapiedi: i ciclisti procedono veloci e hanno precedenza assoluta.',
    ],
  },
  {
    id: 'emergenze-orari-pfand',
    title: 'Orari, Domeniche, Vuoto a Rendere (Pfand) ed Emergenze',
    summary:
      'Regole pratiche quotidiane fondamentali in Germania: la chiusura quasi totale dei negozi la domenica, il sistema ecologico del Pfand sulle bottiglie e i numeri di emergenza.',
    details: [
      'Riposo domenicale (Sonntagsruhe): la domenica e nei giorni festivi TUTTI i supermercati, negozi e centri commerciali restano rigorosamente chiusi per legge in quasi tutta la Germania (restano aperti solo panifici al mattino, farmacie di turno, musei, ristoranti e piccoli market nelle stazioni ferroviarie principali o aeroporti).',
      'Musei e lunedì: la stragrande maggioranza dei musei, castelli e siti culturali tedeschi chiude il lunedì (eccezioni frequenti per alcuni siti turistici d’estate o a Berlino/Norimberga — verificare sempre scheda per scheda).',
      'Sistema Pfand (vuoto a rendere): quasi tutte le bottiglie di plastica, vetro e lattine vendute nei negozi includono una cauzione di 0,08–0,25 € già caricata sullo scontrino. Non gettarle nei cestini generici: vanno inserite negli appositi macchinari Pfandautomat all’ingresso dei supermercati (che emettono un buono spesa) oppure lasciate accanto ai cestini urbani dove vengono raccolte.',
      'Emergenze: 112 (Emergenza sanitaria e vigili del fuoco), 110 (Polizia / Polizei). Numero unico europeo gratuito in tutta l’Unione; la tessera sanitaria europea (TEAM) garantisce l’assistenza medica d’urgenza.',
    ],
  },
  {
    id: 'cucina-regionale-birre-vini',
    title: 'Cucina Regionale, Biergärten e Vini Tedeschi',
    summary:
      'Oltre gli stereotipi su crauti e würstel, la Germania offre cucine regionali ricchissime dal pesce baltico e frisone alle paste ripiene sveve fino ai vini bianchi d’eccellenza mondiale.',
    details: [
      'Nord e coste anseatiche (Amburgo, Brema, Lubecca, Rügen): panini freschi con aringa marinata o salmone (Fischbrötchen), gamberetti del Mare del Nord (Krabben), Labskaus, dolci sfogliati Franzbrötchen e marzapane di Lubecca.',
      'Berlino e Germania orientale (Brandeburgo, Sassonia, Turingia): Currywurst, Boulette, cetrioli dello Spreewald, Thüringer Rostbratwurst sulle braci, Kartoffelklöße (gnocchi di patate) e dolci storici come il Dresdner Christstollen e la torta Eierschecke.',
      'Baviera e Svevia (Monaco, Norimberga, Augusta, Stoccarda, Foresta Nera): Weißwurst al mattino prima delle 12 con Brezel e senape dolce, stinco arrosto croccante (Schweinshaxe), ravioli svevi Maultaschen, tagliatelle Käsespätzle e la celebre torta Schwarzwälder Kirschtorte alla ciliegia.',
      'Renania e valli viticole (Colonia, Düsseldorf, Mosella, Francoforte): stufato renano Sauerbraten, Grüne Soße alle sette erbe e sidro di mele Apfelwein a Francoforte; birra Kölsch (Colonia) e Altbier (Düsseldorf); e vini Riesling secchi («Trocken») e dolci tardivi della Mosella, Medio Reno e Palatinato.',
    ],
    note: 'Nei tradizionali Biergärten bavaresi di vecchia tradizione sotto gli alberi di castagno (es. Hirschgarten o Chinesischer Turm a Monaco) è spesso ancora permesso portare da casa il proprio cibo («Brotzeit») purché si acquisti la birra o la bevanda al banco!',
  },
  {
    id: 'clima-stagioni-festivita',
    title: 'Clima, Stagioni e Periodi Migliori per Viaggiare',
    summary:
      'Clima temperato fresco al nord marittimo e più continentale-alpino a est e sud: il periodo migliore va da maggio a ottobre, più dicembre per la straordinaria tradizione dei Mercatini dell’Avvento.',
    details: [
      'Primavera (aprile–maggio): fioriture spettacolari sul Lago di Costanza (Mainau), viali alberati nei parchi reali di Potsdam, Wörlitz e Hannover e apertura delle linee di navigazione fluviale su Reno, Elba e Danubio.',
      'Estate (giugno–agosto): giornate lunghissime soprattutto tra Amburgo, Sylt e Rügen (luce fino alle 22:00); ideale per le coste baltiche, il Mare dei Wadden, le Alpi Bavaresi e i festival musicali.',
      'Autunno (settembre–ottobre): la stagione d’oro per i vigneti di Mosella, Medio Reno, Franconia e Saale-Unstrut, l’Oktoberfest a Monaco (tra fine settembre e primo weekend di ottobre) e i colori delle faggete di Hainich e Jasmund.',
      'Inverno e Avvento (fine novembre – dicembre): freddo e nevoso al sud/est ma reso magico dai celebri Weihnachtsmarkt storici di Norimberga, Dresda (Striezelmarkt dal 1434), Colonia, Erfurt, Rothenburg e Lubecca.',
    ],
  },
];

export const GERMAN_OFFICIAL_RESOURCES: OfficialResource[] = [
  {
    label: 'Ente Nazionale Germanico per il Turismo (DZT)',
    url: 'https://www.germany.travel/it/home.html',
  },
  {
    label: 'Deutsche Bahn (DB) — Orari e biglietti ferroviari',
    url: 'https://www.bahn.de',
  },
  {
    label: 'UNESCO Germania — Elenco ufficiale dei siti Patrimonio Mondiale',
    url: 'https://www.unesco.de/en/culture-and-nature/world-heritage/world-heritage-germany',
  },
  {
    label: 'Parchi Nazionali e Riserve Naturali Tedesche (Nationale Naturlandschaften)',
    url: 'https://nationale-naturlandschaften.de',
  },
  {
    label: 'Klassik Stiftung Weimar & Fondazione Castelli Prussiani (SPSG)',
    url: 'https://www.spsg.de',
  },
  {
    label: 'Visit Berlin — Portale ufficiale della Capitale',
    url: 'https://www.visitberlin.de/it',
  },
];
