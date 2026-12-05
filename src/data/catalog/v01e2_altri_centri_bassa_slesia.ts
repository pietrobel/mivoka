import { Place } from '../../types/guide';

export const PLACES_V01E2: Place[] = [
  // ============================================================================
  // ALTRI CENTRI BASSA SLESIA — PARTE 2 (idx 129..142) — 14 LUOGHI
  // ============================================================================
  {
    id: 'zgorze-swieradow-zdroj-parco-termale-e-casa-term',
    cityId: 'zgorzelec-lusazia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Świeradów-Zdrój: Parco termale e Casa termale',
    namePl: 'Park Zdrojowy / Dom Zdrojowy',
    zone: 'Altri centri e abbazie',
    type: 'natura',
    stars: 2,
    categories: ['ambientale', 'storico'],
    lat: 50.91,
    lon: 15.3317,
    description: {
      presentation:
        'Adagiato nella verde vallata del fiume Kwisa alle pendici dei Monti Iser (Góry Izerskie), nell’estremità sud-occidentale della Bassa Slesia presso il triplice confine con Germania e Repubblica Ceca, il complesso del Parco Termale e della Casa Termale di Świeradów-Zdrój (Park Zdrojowy e Dom Zdrojowy) rappresenta uno degli insiemi termali più eleganti dei Sudeti. Cuore monumentale della località è la grande Casa Termale di fine Ottocento con la sua alta torre dell’orologio e la straordinaria Galleria Coperta di Passeggio (Hala Spacerowa) lunga ottanta metri: costruita interamente in legno di larice decorato con motivi floreali, intagli slesiani e stemma della famiglia Schaffgotsch, è la più lunga sala di passeggio termale in legno della Bassa Slesia. Sotto le capriate lignee sgorga l’acqua minerale radonico-ferruginosa dalla fonte storica della Pijalnia, mentre tutt’intorno si dispiega il grande Parco Termale a terrazze con viali di rododendri, abeti rossi, giardini fioriti e una celebre "Grotta artificiale" panoramica affacciata sullo Stóg Izerski.',
      historicalContext:
        'Le proprietà terapeutiche delle fonti di Świeradów (allora Bad Flinsberg) furono descritte dal medico legnicense Leonard Thurneysser già nel 1572, attirando i primi ospiti presso la sorgente "Sauerbrunn". La fondazione della stazione termale moderna si deve nel Settecento ai conti Schaffgotsch (1768), con la costruzione dei primi padiglioni idroterapici sul colle. Dopo l’incendio del vecchio stabilimento nel dicembre 1895, l’architetto breslaviano Karl Grosser eresse tra il 1897 e il 1899 l’attuale monumentale Dom Zdrojowy e la lunga galleria coperta in larice di stile svizzero-neobarocco, unendo alla salute delle acque radoniche e dei fanghi di torba il fascino dell’aria balsamica delle abetaie dei Monti Iser.',
      artAndArchitecture:
        'Stabilimento termale di fine Ottocento (1899) con torre panoramica di 46 metri e maestosa Hala Spacerowa lunga 80 metri in carpenteria lignea policroma intagliata, immersa in un parco collinare terrazzato.',
      visitExperience:
        'Passeggiata rilassante sotto la spettacolare navata in legno della Galleria di Passeggio sorseggiando acqua minerale, prima di salire sulle terrazze verdi del Park Zdrojowy.'
    },
    highlights: [
      {
        title: 'Hala Spacerowa in legno di larice (80 metri)',
        detail:
          'La lunghissima sala di passeggio sorretta da eleganti pilastri e travature intagliate in larice accoglie concerti pomeridiani, la Pijalnia Wód Mineralnych, botteghe artigiane e caffè storici.'
      },
      {
        title: 'Terrazze fiorite del Park Zdrojowy e Torre dell’Orologio',
        detail:
          'Davanti al fronte del Dom Zdrojowy si estendono ampie terrazze panoramiche fiorite sostenute da murature in pietra e scalinate simmetriche, sovrastate dalla torre con orologio della Casa Termale.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Via Zdrojowa 2 nel centro alto di Świeradów-Zdrój, circa 35 km a ovest di Jelenia Góra.',
      publicTransport: 'Collegamenti ferroviari ripristinati Koleje Dolnośląskie fino a Świeradów-Zdrój e autobus regionali da Jelenia Góra e Lubań.',
      openingHoursNote: 'Il parco termale è aperto 24 ore su 24 tutto l’anno; la Galleria Coperta (Hala Spacerowa) e la Pijalnia aprono quotidianamente in orario diurno continuato. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso al parco e passeggiata nella Hala Spacerowa gratuiti; piccolo contributo solo per la degustazione guidata delle acque o eventi concertistici. Verificare sul sito ufficiale.',
      officialSite: 'https://swieradowzdroj.pl',
      accessibility: 'L’interno pianeggiante della Hala Spacerowa e i viali principali lungo le terrazze basse risultano agevoli per carrozzine; i raccordi fra terrazze hanno rampe o scale.',
      tips: 'Abbinare la sosta nel centro termale alla salita in cabinovia sul vicino Monte Stóg Izerski o al percorso sopraelevato dello Sky Walk.',
      practicalSummary:
        'Il Parco Termale e la Galleria Coperta della Casa Termale di Świeradów-Zdrój sono visitabili gratuitamente tutti i giorni tutto l’anno. Gli orari di mescita delle acque minerali nella Pijalnia e il calendario dei concerti nella Hala Spacerowa vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Proprio nei pressi della Casa Termale sgorga una fontanella in pietra da cui scorre acqua minerale con una celebre scultura di rana: i locali raccontano che un tempo le rane del ruscello guarissero miracolosamente grazie alle acque radoniche.',
      'La Hala Spacerowa di Świeradów-Zdrój detiene il primato di galleria coperta termale in legno più lunga di tutta la Slesia.'
    ],
    nearbyPlaceIds: ['zgorze-swieradow-zdroj-sky-walk', 'zgorze-lesna-castello-di-czocha', 'szklar-museo-della-terra']
  },
  {
    id: 'zgorze-swieradow-zdroj-sky-walk',
    cityId: 'zgorzelec-lusazia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Świeradów-Zdrój: Sky Walk',
    namePl: 'Świeradów-Zdrój: Sky Walk',
    zone: 'Altri centri e abbazie',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.9138,
    lon: 15.3245,
    description: {
      presentation:
        'Inaugurata nel giugno 2021 sul versante del monte Świeradowiec alle porte di Świeradów-Zdrój, la spettacolare torre panoramica tra le chiome degli alberi chiamata Sky Walk (Świeradów-Zdrój) è la più alta passerella aerea di questo genere in Polonia. Sviluppata come un’imponente spirale elicoidale in legno di larice e acciaio lunga quasi ottocentocinquanta metri, la struttura sale con dolce pendenza costante fino a sessantadue metri di altezza sopra il suolo boscoso dei Monti Iser. L’ascesa interamente priva di scale consente a chiunque — comprese famiglie con passeggini e persone in carrozzina — di camminare letteralmente fra le cime degli abeti rossi, leggendo pannelli dedicati alla storia dei Sudeti e alla natura montana fino a raggiungere la terrazza vetrata superiore ("Kropla" / "Pajęcza sieć"), affacciata a 360 gradi sull’intera vallata di Świeradów, sullo Stóg Izerski e sulle creste dei Karkonosze. I visitatori più avventurosi possono inoltre concludere la discesa scivolando dentro un lungo scivolo tubolare metallico di oltre cento metri.',
      historicalContext:
        'Realizzata tra il 2019 e il 2021 su progetto ingegneristico ispirato alle celebri passerelle naturalistiche sopraelevate dell’Europa centrale (come quelle nella Foresta Bavarese e sui Monti Tatra), la torre di Świeradów-Zdrój fu eretta rispettando l’ambiente boschivo senza abbattimenti estesi attorno al fusto centrale in acciaio rivestito di legno locale. Fin dalla sua apertura nel 2021 è divenuta uno dei simboli turistici più visitati della Bassa Slesia occidentale, contribuendo insieme alla cabinovia sullo Stóg Izerski e al recupero della ferrovia regionale a rilanciare tutto il comprensorio dei Monti Iser.',
      artAndArchitecture:
        'Torre belvedere contemporanea alta 62 metri con percorso a rampa elicoidale lunga 850 metri in acciaio e legno di larice, passerella a pavimento di vetro, rete sospesa e scivolo rapido coperto.',
      visitExperience:
        'Salita comoda, panoramica e adatta a ogni età con spettacolare prospettiva verticale sulle chiome dei boschi e discesa opzionale a scelta a piedi o con scivolo.'
    },
    highlights: [
      {
        title: 'Rampa elicoidale senza gradini fino a 62 metri',
        detail:
          'La pendenza dolce e continua permette di raggiungere senza affanno la piattaforma sommitale circondati dalle chiome degli abeti e dalla vista aperta sulle montagne circostanti.'
      },
      {
        title: 'Piattaforma in vetro e scivolo da 105 metri',
        detail:
          'In cima una terrazza sporgente trasparente sospende il visitatore sul vuoto dei Monti Iser; per tornare a terra è possibile utilizzare un lungo scivolo chiuso in acciaio su appositi tappetini.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa (comprendendo l’avvicinamento a piedi dalla zona bassa o dal parcheggio)',
      locationAndAccess: 'Via Dąbrowskiego / pendici dello Świeradowiec a nord-ovest del centro di Świeradów-Zdrój (non è consentito arrivare in auto fino alla base stessa; si parcheggia nelle aree dedicate in paese risalendo a piedi per circa 15–20 minuti o usando navette).',
      publicTransport: 'Collegamenti bus e treno fino a Świeradów-Zdrój e passeggiata segnalata di circa 20 minuti dal centro cittadino.',
      openingHoursNote: 'Aperto tutto l’anno (con chiusura anticipata in autunno/inverno o sospensioni temporanee in caso di forte ghiaccio o temporali). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso con tariffe ridotte per bambini e famiglie; piccolo supplemento separato per l’uso dello scivolo di discesa. Verificare sul sito ufficiale.',
      officialSite: 'https://visitskywalk.today',
      accessibility: 'La struttura della torre stessa è interamente priva di gradini e studiata per carrozzine e passeggini; occorre però considerare il tratto di avvicinamento urbano/collinare in salita fino ai piedi dell’ingresso.',
      tips: 'Verificare le condizioni di visibilità prima di salire ed evitare le ore centrali dei weekend festivi estivi, preferendo la mattina presto o il tardo pomeriggio verso il tramonto.',
      practicalSummary:
        'Lo Sky Walk di Świeradów-Zdrój è aperto tutto l’anno salvo condizioni meteo avverse di vento forte o ghiaccio. La rampa interna è completamente priva di scale fino alla cima a 62 metri, mentre l’accesso al sito dai parcheggi cittadini comporta una salita pedonale. Orari aggiornati, tariffe e disponibilità dello scivolo vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Per la costruzione della struttura sono stati utilizzati quasi mille metri cubi di legno di larice e centinaia di tonnellate di acciaio strutturale ancorati in profondità nella roccia.',
      'I pannelli interattivi lungo la salita illustrano le leggende della "Gola del Diavolo" e le curiosità sugli alberi giganti dei Monti Iser.'
    ],
    nearbyPlaceIds: ['zgorze-swieradow-zdroj-parco-termale-e-casa-term', 'zgorze-lesna-castello-di-czocha', 'szklar-szrenica']
  },
  {
    id: 'klodzk-miedzygorze-architettura-alpina-del-villa',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Międzygórze: architettura alpina del villaggio',
    namePl: 'Międzygórze: architettura alpina del villaggio',
    zone: 'Altri centri e abbazie',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.2286,
    lon: 16.765,
    description: {
      presentation:
        'Incastonato a quasi seicento metri di altitudine dentro una stretta e verdissima gola ai piedi del Massiccio dello Śnieżnik nella parte meridionale della Terra di Kłodzko, Międzygórze è un vero gioiello di urbanistica montana ottocentesca dall’atmosfera sorprendentemente alpina e tirolese. Diversamente da ogni altro villaggio della Polonia, l’intero centro abitato si snoda lungo due torrenti impetuosi (Wilczka e Bogoryja) con decine di grandi pensioni, ville storiche e sanatori costruiti in legno scuro con ricchi balconi intagliati, verande traforate, torrette angolari e grandi tetti spioventi di gusto svizzero-tirolese e norvegese. Fra i capolavori più celebri spicca l’imponente sanatorio "Gigant" insieme alle ville storiche "Słowik", "Mimoza" e "Krokus" lungo le vie Wojska Polskiego e Sanatoryjna, oltre alla graziosa chiesetta lignea settecentesca di San Giuseppe e all’imbocco spettacolare della Riserva della Cascata di Wilczka alta ventidue metri a pochi passi dalle case.',
      historicalContext:
        'Originariamente piccolo insediamento di boscaioli e carbonai fondato nel XVI secolo, Międzygórze conobbe una metamorfosi straordinaria a metà dell’Ottocento quando la principessa olandese-prussiana Marianna d’Orange-Nassau acquistò queste terre montane nel 1840. Incantata dal clima puro e dalle cascate della gola, Marianna decise di trasformare il villaggio in una raffinata stazione climatica d’alta montagna: chiamò carpentieri dalle valli alpine tirolesi e svizzere per edificare pensioni, locande e ville di villeggiatura su modello elvetico, tracciò strade panoramice verso lo Śnieżnik e fece sistemare passerelle attorno alla Cascata di Wilczka. Rimasta completamente intatta durante la Seconda guerra mondiale, gran parte delle ville storiche in legno continua oggi ad accogliere escursionisti e villeggianti.',
      artAndArchitecture:
        'Complesso omogeneo di architettura turistica alpina di fine Ottocento ("stile svizzero-tirolese" / Szwajcarski) caratterizzato da zoccoli in pietra locale, piani superiori in legno scuro riccamente traforato e verande panoramiche.',
      visitExperience:
        'Passeggiata suggestiva di circa un’ora fra ponticelli in legno, cascate fragorose e facciate scolpite, ottima base prima di salire sul vicino Śnieżnik.'
    },
    highlights: [
      {
        title: 'Ville in stile svizzero lungo Via Wojska Polskiego e Sanatoryjna',
        detail:
          'Passeggiando nel fondovalle si incontrano edifici storici in legno traforato come il grande albergo-sanatorio "Gigant" (1882) e decine di ville ottocentesche che sembrano trasportate dal Tirolo o dall’Oberland bernese.'
      },
      {
        title: 'Cascata di Wilczka (Wodospad Wilczki) nella riserva naturale',
        detail:
          'Proprio al margine del villaggio il torrente Wilczka precipita per ventidue metri dentro un’ombrosa forra rocciosa con ponticello ad arco superiore, sentieri attrezzati accessibili e illuminazione serale.'
      },
      {
        title: 'Chiesetta lignea di San Giuseppe e Giardino delle Fiabe',
        detail:
          'Accanto alle pensioni alpine sorgono la chiesa parrocchiale in legno del 1742 con tetto a scandole e, poco sopra su una radura boschiva, il grazioso Giardino delle Fiabe con sculture lignee popolari.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (compresa la sosta alla Cascata di Wilczka)',
      locationAndAccess: 'Località Międzygórze (comune di Bystrzyca Kłodzka), circa 30 km a sud di Kłodzko verso il confine ceco.',
      publicTransport: 'Collegamenti autobus extraurbani limitati da Kłodzko e Bystrzyca Kłodzka; l’auto è molto comoda.',
      openingHoursNote: 'Il villaggio e la Riserva della Cascata di Wilczka sono accessibili tutti i giorni tutto l’anno (orari variabili per il piccolo Giardino delle Fiabe e i caffè locali). Verificare sul sito ufficiale.',
      ticketsNote: 'Passeggiata nel borgo e visita ai belvedere della Cascata di Wilczka gratuite (piccolo ingresso solo per il Giardino delle Fiabe sul colle).',
      officialSite: 'https://bystrzycaklodzka.pl',
      accessibility: 'La passeggiata lungo la strada centrale asfaltata del paese e fino alla piattaforma superiore rinnovata della Cascata di Wilczka risulta agevole e adatta a passeggini.',
      tips: 'Fermarsi a vedere anche l’antica diga in pietra di Międzygórze costruita nel 1908 appena a valle del paese lungo la strada di arrivo.',
      practicalSummary:
        'Międzygórze e la spettacolare Cascata di Wilczka sono accessibili gratuitamente 24 ore su 24 tutto l’anno con facile accesso pedonale ai principali belvedere. Per la visita agli interni delle ville storiche convertite in pensioni, per la chiesetta lignea o per gli orari del Giardino delle Fiabe sul colle verificare sul sito ufficiale.'
    },
    curiosities: [
      'Prima delle grandi opere idrauliche dell’Ottocento la Cascata di Wilczka superava i ventisette metri; durante la storica alluvione del 1997 l’acqua distrusse i vecchi ponti ma l’intera riserva fu subito riqualificata con passerelle moderne.',
      'Proprio la principessa Marianna d’Orange volle vietare costruzioni industriali nella valle per preservare intatta la purezza dell’aria alpina intorno al sanatorio.'
    ],
    nearbyPlaceIds: ['klodzk-miedzygorze-massiccio-dello-snieznik', 'klodzk-kletno-grotta-dell-orso', 'klodzk-kamieniec-zabkowicki-palazzo-di-marianna']
  },
  {
    id: 'klodzk-miedzygorze-massiccio-dello-snieznik',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Międzygórze: Massiccio dello Śnieżnik',
    namePl: 'Masyw Śnieżnika',
    zone: 'Altri centri e abbazie',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.2286,
    lon: 16.765,
    description: {
      presentation:
        'Con i suoi 1.425 metri di altitudine sulla vetta principale di Śnieżnik Kłodzki, il Massiccio dello Śnieżnik (Masyw Śnieżnika) costituisce la cima più alta dei Sudeti Orientali sul versante polacco e uno dei territori escursionistici più integri e solitari della Bassa Slesia. Diversamente dalle rocce tabulari dei Monti Stołowe, lo Śnieżnik è un grande nodo orografico arrotondato di gneiss e scisti cristallini ricoperto da ampie faggete e abetaie subalpine fino a una vasta calotta erbosa spoglia sommitale attraversata dal confine con la Repubblica Ceca (Králický Sněžník). Dal 2022 sulla vetta svetta la nuova spettacolare torre panoramica contemporanea alta trentaquattro metri in acciaio e vetro che riprende l’antica forma cilindrica della torre ottocentesca crollata nel Novecento: salendovi si domina un panorama sterminato sui Monti Bialskie, sulle Jeseníky ceche e fino ai Monti dei Giganti. Sotto la cima accoglie gli escursionisti lo storico Rifugio "Na Śnieżniku" (Schronisko im. Zbigniewa Fastnachta) eretto nella seconda metà dell’Ottocento su un balcone erboso rivolto verso Międzygórze.',
      historicalContext:
        'L’esplorazione del massiccio si intreccia sin dal Medioevo con le miniere di ferro e piombo-argento di Kletno e Bolesławów e con lo splendido interesse della principessa Marianna d’Orange-Nassau, che nel 1871 donò il terreno per la costruzione dell’ampio rifugio montano "Schweizerei" (oggi Rifugio Na Śnieżniku) sul prato sommitale di Hala pod Śnieżnikiem. Tra il 1895 e il 1899 sul versante moravo-slesiano della vetta fu costruita la monumentale torre in pietra dedicata all’imperatore Guglielmo I ("Kaiser-Wilhelm-Turm"), rimasta celebre fino alla demolizione per degrado strutturale nel 1973. Nel 2022 una collaborazione transfrontaliera ha inaugurato l’attuale avveniristica torre panoramica in legno, vetro e acciaio alta 34 metri, restituendo alla cima la sua storica vedetta.',
      artAndArchitecture:
        'Massiccio montuoso cristallino dei Sudeti Orientali (Parco Paesaggistico dello Śnieżnik) coronato dalla torre panoramica contemporanea del 2022 e dal rifugio storico ottocentesco a 1.218 metri.',
      visitExperience:
        'Escursione di grande respiro alpino tra boschi silenziosi e prati d’alta quota, partendo direttamente a piedi dal borgo alpino di Międzygórze o dalla valle di Kletno.'
    },
    highlights: [
      {
        title: 'Nuova Torre Panoramica sullo Śnieżnik (1.425 m)',
        detail:
          'Inaugurata nell’autunno 2022, la struttura alta 34 metri offre una visuale circolare ineguagliabile sopra il manto di tundra alpina verso l’intero arco dei Sudeti polacchi e moravi.'
      },
      {
        title: 'Rifugio Storico Na Śnieżniku (1.218 m)',
        detail:
          'Posto circa quaranta minuti sotto la cima vera e propria su una splendida radura panoramica, è uno dei più vecchi e accoglienti rifugi di montagna della Slesia, costruito nel 1871 per volontà di Marianna d’Orange.'
      },
      {
        title: 'Sorgenti della Morava e Santuario Maria Śnieżna su Igliczna',
        detail:
          'Poco sotto il versante ceco nasce il fiume Morava vicino alla famosa statuetta dell’Elefantino bianco di pietra, mentre sul contrafforte di Igliczna sopra Międzygórze sorge il venerato santuario alpino di Maria della Neve.'
      }
    ],
    practical: {
      recommendedTime: '4,5–6 ore andata e ritorno a piedi da Międzygórze (sentiero rosso) o da Kletno (sentiero giallo)',
      locationAndAccess: 'Partenze principali da Międzygórze (Parco Paesaggistico dello Śnieżnik) o da Kletno / Kamienica sul versante nord-orientale.',
      publicTransport: 'Collegamenti bus limitati fino a Międzygórze o Stronie Śląskie; l’auto facilita l’arrivo ai parcheggi alla base dei sentieri.',
      openingHoursNote: 'Sentieri montani e torre panoramica sommitale accessibili tutto l’anno (in inverno l’ascesa richiede attrezzatura nevosa, ramponcini e attenzione alla forte galaverna e vento sulla vetta). Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso ai sentieri del parco paesaggistico e alla torre panoramica dello Śnieżnik completamente gratuito.',
      officialSite: 'https://stronie.pl',
      accessibility: 'Salita escursionistica prolungata con oltre settecento metri di dislivello su fondo sassoso e forestale, non accessibile a passeggini o carrozzine.',
      tips: 'Prevedere abbigliamento antivento caldo anche in piena estate perché la calotta sommitale oltre i 1.350 metri è esposta e spesso battuta da forti correnti.',
      practicalSummary:
        'Il Massiccio dello Śnieżnik e la sua nuova torre panoramica in vetta sono accessibili gratuitamente tutto l’anno lungo i sentieri escursionistici da Międzygórze e Kletno. L’ascesa richiede buona preparazione fisica e abbigliamento da montagna per il vento in quota; eventuali chiusure invernali di sicurezza o orari del rifugio vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La cima dello Śnieżnik funge da spartiacque naturale europeo di tre grandi bacini fluviali: l’Oder (verso il Mar Baltico), il Danubio tramite la Morava (verso il Mar Nero) e l’Elba tramite l’Orlice (verso il Mare del Nord).',
      'Sulla spianata ceca appena sotto la cima sorge fin dal 1932 la celebre piccola statua in pietra del "Słonik" (Elefantino), simbolo storico degli escursionisti praghese-tedeschi del massiccio.'
    ],
    nearbyPlaceIds: ['klodzk-miedzygorze-architettura-alpina-del-villa', 'klodzk-kletno-grotta-dell-orso', 'terme-ladek-parco-termale']
  },
  {
    id: 'klodzk-kletno-grotta-dell-orso',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Kletno: Grotta dell’Orso',
    namePl: 'Jaskinia Niedźwiedzia',
    zone: 'Altri centri e abbazie',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.2342,
    lon: 16.8342,
    description: {
      presentation:
        'Scoperta fortunosamente nel cuore calcareo del Massiccio dello Śnieżnik sopra il villaggio di Kletno nel comune di Stronie Śląskie, la Grotta dell’Orso (Jaskinia Niedźwiedzia) è considerata la più lunga e spettacolare grotta carsica dei Sudeti nonché una delle più ricche di concrezioni calcaree dell’intera Polonia. Sviluppata su tre livelli naturali di gallerie per quasi cinque chilometri totali, offre ai visitatori un tratto turistico attrezzato di oltre settecento metri di straordinaria bellezza sotterranea: stalattiti candide e traslucide, imponenti stalagmiti a colonna, drappeggi calcarei ("tendine") e rare concrezioni eccentriche (helictiti) si susseguono lungo ampie sale percorribili senza difficoltà su passerelle illuminate. Oltre alle meraviglie geologiche, la grotta custodisce un eccezionale giacimento paleontologico pleistocenico con migliaia di ossa fossili di orsi delle caverne (Ursus spelaeus), leoni delle caverne, iene e lupi preistorici rimaste sigillate per decine di migliaia di anni.',
      historicalContext:
        'La cavità rimase totalmente sigillata dall’esterno fino al 14 ottobre 1966, quando i minatori della vicina cava di marmo "Kletno III" sul fianco della valle della Kleśnica aprirono con una carica di dinamite una piccola fessura nella parete rocciosa, trovandosi dinanzi a un vasto cimitero fossile intatto di animali glaciali e a sale incrostate di calcite bianca mai toccate dall’uomo. Immediatamente fermati i lavori estrattivi e istituita la riserva naturale protetta nel 1977, gli speleologi dell’Università di Breslavia esplorarono progressivamente i tre ordini di gallerie, inaugurando nel 1983 il percorso turistico attuale nella fascia mediana (mentre nel 2012 nuove esplorazioni hanno svelato l’enorme "Sala del Mastodonte" nelle sezioni inferiori non ancora aperte al pubblico comune).',
      artAndArchitecture:
        'Sistema carsico naturale in marmo cristallino devoniano su tre livelli sotterranei, dotato di moderno padiglione d’accoglienza e percorso turistico su passerelle con illuminazione fredda a tutela delle concrezioni.',
      visitExperience:
        'Visita guidata di altissimo livello scientifico e visivo a temperatura costante di 6 °C, abbinabile nello stesso giorno a un’escursione nella valle di Kletno o verso la vicina ex miniera d’uranio.'
    },
    highlights: [
      {
        title: 'Concrezioni calcaree della Sala del Palazzo e dei Corridoi Rossi',
        detail:
          'Le volte e le pareti esibiscono cascate di travertino bianco, rosa e ocraceo, colonne stalagmitiche alte diversi metri e fragili cannucce di calcite formate goccia a goccia nel corso di millenni.'
      },
      {
        title: 'Scheletri fossili dell’Orso delle Caverne (Ursus spelaeus)',
        detail:
          'Nel padiglione introduttivo e direttamente lungo le pareti di fango consolidato della grotta sono visibili crani e ossa autentiche di giganteschi orsi pleistocenici vissuti prima dell’ultima glaciazione.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore (45 minuti di visita guidata in grotta più 20 minuti a piedi per salire dal parcheggio principale di Kletno)',
      locationAndAccess: 'Località Kletno 18 (comune di Stronie Śląskie), circa 35 km a sud-est di Kłodzko; dal parcheggio obbligatorio di fondovalle a Kletno si sale per circa 1,5 km a piedi lungo un comodo viale boscoso.',
      publicTransport: 'Collegamenti autobus limitati da Kłodzko e Lądek-Zdrój fino a Stronie Śląskie e Kletno; l’auto è molto consigliata.',
      openingHoursNote: 'Aperta tutto l’anno (generalmente da martedì a domenica con chiusura settimanale il lunedì e possibili brevi pause manutentive autunnali); l’ingresso è rigorosamente regolato a gruppi piccoli e richiede prenotazione obbligatoria in anticipo. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso con fascia oraria prenotata online obbligatoria con largo anticipo in primavera-estate; tariffa ridotta per studenti e bambini, supplemento per la fotografia in grotta. Verificare sul sito ufficiale.',
      officialSite: 'https://jaskinianiedzwiedzia.pl',
      accessibility: 'Il percorso turistico mediano della grotta è studiato appositamente senza scale interne ripide ed è accessibile su prenotazione specifica anche a persone in carrozzina.',
      tips: 'Prenotare i biglietti online settimane prima nei mesi estivi e nei ponti festivi perché i posti giornalieri sono contingentati per non alterare il microclima interno; portare giacca calda (6 °C dentro).',
      practicalSummary:
        'La Grotta dell’Orso è aperta quasi tutto l’anno (chiusa normalmente il lunedì) esclusivamente su ingresso guidato a numero chiuso con prenotazione anticipata quasi indispensabile in alta stagione. Le passerelle interne della fascia turistica consentono l’accesso agevolato anche in sedia a rotelle previa segnalazione. Prenotazioni, orari esatti e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A tutela dell’ecosistema ipogeo e dei pipistrelli che vi svernano, l’accesso giornaliero è limitato a gruppi ridotti e un sistema di porte ermetiche evita sbalzi termici superiori al grado all’interno delle sale.',
      'Nel 2012 gli speleologi hanno scoperto una nuova immensa caverna sottostante — la "Sala Mastodonta" — grande quasi quanto un campo di calcio e alta trenta metri.'
    ],
    nearbyPlaceIds: ['klodzk-miedzygorze-massiccio-dello-snieznik', 'klodzk-miedzygorze-architettura-alpina-del-villa', 'terme-ladek-parco-termale']
  },
  {
    id: 'klodzk-srebrna-gora-fortezza',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Srebrna Góra: Fortezza',
    namePl: 'Twierdza Srebrna Góra',
    zone: 'Altri centri e abbazie',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 50.5749,
    lon: 16.6429,
    description: {
      presentation:
        'Arroccata a quasi settecento metri di quota direttamente sopra la sella strategica del Passo di Srebrna Góra tra i Monti Sowie e i Monti Bardzkie, la Fortezza di Srebrna Góra (Twierdza Srebrna Góra) è la più grande fortezza militare di montagna dell’intera Europa. Edificata con dimensioni gigantesche nella roccia e in milioni di mattoni rossi per dominare il confine slesiano-boemo, l’opera difensiva si articola in sei forti principali collegati fra loro lungo due vette contigue — Warowna Góra e Ostróg — facendo perno sul colossale Donjon centrale: un mastio stellato con quattro imponenti bastioni cilindrici alti oltre trenta metri dalle mura spesse fino a dodici metri e casematte su tre piani capaci di ospitare quasi quattromila soldati in completa autonomia grazie a pozzi profondi, forni, polveriere e ospedali sotterranei. La visita guidata — spesso condotta da animatori in uniforme storica del reggimento prussiano settecentesco fra dimostrazioni di moschetteria, ponti levatoi ricostruiti e vedute vertiginose dalla corona del Donjon — è una delle esperienze storiche più spettacolari della Bassa Slesia.',
      historicalContext:
        'Dopo aver annesso la Slesia sottraendola agli Asburgo d’Austria, re Federico II il Grande di Prussia decise tra il 1765 e il 1777 di blindare il passo montano strategico di Silberberg (Srebrna Góra) affidando il progetto a Ludwig Wilhelm Regeler secondo le più moderne teorie della fortificazione prussiana. L’immensa fortezza di montagna, costata cifre astronomiche all’erario di Berlino, dimostrò la propria inespugnabilità nell’unico vero assedio della sua storia nel giugno–luglio 1807, quando resistette tenacemente alle truppe napoleoniche bavaresi e francesi fino alla firma della pace di Tilsit. Disarmata come fortezza militare negli anni Sessanta dell’Ottocento, fu usata brevemente durante la Seconda guerra mondiale come campo di prigionia per ufficiali polacchi (Oflag VIII B) prima di essere riconosciuta nel 2004 come Monumento Storico nazionale della Polonia.',
      artAndArchitecture:
        'Fortezza montana settecentesca (1765–1777) articolata attorno al colossale Donjon circolare a quattro torri angolari da 60 metri di diametro, fossati scavati nella viva roccia, ponti levatoi e bastioni satelliti (Spitzberg, Wysoka Skała).',
      visitExperience:
        'Tour avventuroso e coinvolgente guidato in uniforme d’epoca attraverso le casematte buie, i corridoi d’artiglieria e la terrazza superiore del Donjon con vista sconfinata su tutta la Slesia.'
    },
    highlights: [
      {
        title: 'Donjon centrale e casematte settecentesche',
        detail:
          'Il cuore mastodontico della fortezza ospitava cucine, birreria, armeria e camerate per migliaia di soldati su più ordini di volte in mattoni spesse diversi metri contro i colpi dei mortai.'
      },
      {
        title: 'Terrazza panoramica sommitale del Donjon',
        detail:
          'Dall’immensa spianata erbosa sopra le volte del Donjon la vista abbraccia i Monti Sowie, i Monti Bardzkie, Ząbkowice Śląskie e l’intera pianura della Bassa Slesia.'
      },
      {
        title: 'Rievocazioni in uniforme prussiana e Oflag VIII B',
        detail:
          'Le guide in abito storico mostrano il caricamento di antichi fucili ad avancarica e ricordano la storia di prigionia degli ufficiali polacchi nel 1939–1941.'
      }
    ],
    practical: {
      recommendedTime: '2 ore (compresi i 20 minuti di salita a piedi dal parcheggio al Passo Srebrna al Donjon)',
      locationAndAccess: 'Via Kręta 4 a Srebrna Góra (comune di Stoszowice), circa 14 km a ovest di Ząbkowice Śląskie lungo la provinciale 385.',
      publicTransport: 'Collegamenti bus limitati da Ząbkowice Śląskie o Kłodzko; l’auto è molto comoda fino ai parcheggi sottostanti al passo (Przełęcz Srebrna).',
      openingHoursNote: 'Aperta tutti i giorni tutto l’anno con visite guidate a orari cadenzati (turni più frequenti nella stagione estiva, più radi in inverno). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso per la visita guidata al Donjon e alle casematte; tariffe speciali per tour notturni e feste militari storiche. Verificare sul sito ufficiale.',
      officialSite: 'https://www.forty.pl',
      accessibility: 'La salita al colle, i ponti d’accesso, i selciati storici e le scale dentro i bastioni limitano fortemente l’accesso autonomo in carrozzina.',
      tips: 'Indossare scarpe da trekking o comode per salire il sentiero lastricato dal parcheggio al forte e portare una giacca anche d’estate per l’umidità nelle casematte interne.',
      practicalSummary:
        'La Fortezza di Srebrna Góra è visitabile tutto l’anno con guide in costume a partenze programmate ogni giorno. Raggiungibile a piedi in salita dal parcheggio del passo montano, presenta tratti sconnessi e scale nei bastioni non adatti alle sedie a rotelle. Orari precisi dei tour, tariffe e grandi rievocazioni di giugno vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il nome della cittadina sottostante — Srebrna Góra ("Monte d’Argento") — deriva dalle antiche miniere d’argento attive nella zona dal XIV secolo e proprio vicino al colle sorge ancora l’ardito percorso dell’ex ferrovia a cremagliera dei Monti Sowie.',
      'Nel gennaio 1940 alcuni ufficiali polacchi imprigionati nell’Oflag VIII B a Srebrna Góra riuscirono in una rocambolesca fuga notturna calandosi dalle mura gelate del fossato e raggiungendo l’esercito polacco in Francia.'
    ],
    nearbyPlaceIds: ['klodzk-zabkowice-slaskie-torre-inclinata', 'klodzk-fortezza-di-klodzko', 'monti-pieszyce-sowie-monti-sowie']
  },
  {
    id: 'monti-sokolowsko-sanatorio-grunwald',
    cityId: 'monti-sowie-sobota',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Sokołowsko: Sanatorio Grunwald',
    namePl: 'Sanatorium Grunwald',
    zone: 'Altri centri e abbazie',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.6869,
    lon: 16.2364,
    description: {
      presentation:
        'Immerso nella conca boscosa e incontaminata dei Monti Kamienne a quasi seicento metri di altitudine, poco a sud di Wałbrzych verso il confine ceco, il celebre Sanatorio Grunwald (già Sanatorio Brehmer) domina il piccolo e poetico villaggio di Sokołowsko con la sua imponente mole neogotica-eclettica in mattoni rossi a vista e torrette slanciate. Considerato il prototipo mondiale del moderno sanatorio climatico per la cura della tubercolosi — modello diretto su cui fu progettata in seguito la celeberrima stazione alpina di Davos in Svizzera —, l’edificio colpisce per l’architettura scenografica di fine Ottocento caratterizzata da ampie logge per l’elioterapia, frontoni a gradoni, eleganti verande vetrate e un maestoso parco paesaggistico attraversato da ruscelli montani. Sebbene segnato da un grave incendio nel 2005 e da lunghi anni di attesa, l’edificio principale è oggi cuore pulsante di un tenace progetto culturale guidato dalla Fondazione In Situ, che ha già recuperato parte delle sale storiche per mostre d’arte contemporanea, rassegne cinematografiche in onore di Krzysztof Kieślowski (cresciuto proprio qui) e visite guidate alla scoperta della "Davos della Slesia".',
      historicalContext:
        'Nel 1854–1855 il medico slesiano Hermann Brehmer fondò proprio a Sokołowsko (allora Görbersdorf) il primo sanatorio al mondo basato sulla teoria rivoluzionaria che la tubercolosi potesse guarire attraverso l’aria pura di montagna, la dieta ricca e le passeggiate graduate nei boschi di conifere. L’edificio principale neogotico in mattoni ("Dom Zdrojowy" poi "Grunwald") fu inaugurato nel 1859–1862 e ampliato nei decenni successivi dall’architetto Edwin Oppler per ospitare l’alta società di tutta Europa e della Russia (tra cui il poeta Antoni Słonimski e familiari di Čechov). Negli anni Cinquanta qui visse da ragazzo il grande regista polacco Krzysztof Kieślowski insieme al padre malato. Dopo la chiusura ospedaliera di fine Novecento e il rogo del 2005, dal 2007 la Fondazione In Situ lavora al restauro dell’edificio come centro internazionale di arte contemporanea e memoria.',
      artAndArchitecture:
        'Complesso sanatoriale storico di gusto neogotico-eclettico in laterizio rosso (1859–1880) di Edwin Oppler, dotato di logge terapeutiche all’aperto, torre con orologio e grande parco forestale.',
      visitExperience:
        'Visita dall’atmosfera malinconica, artistica e fuori dal tempo, abbinabile a passeggiate nel piccolo borgo di Sokołowsko (con l’antica chiesetta ortodossa e il caffè-cinema Zdrowie) e sui sentieri dei Monti Kamienne.'
    },
    highlights: [
      {
        title: 'Facciata neogotica e torre del Sanatorio Brehmer',
        detail:
          'L’imponente blocco in mattoni rossi con bovindi e gallerie restaurate dall’esterno testimonia la grandezza architettonica della pionieristica clinica alpina ottocentesca.'
      },
      {
        title: 'Progetto culturale In Situ e memoria di Kieślowski',
        detail:
          'Gli spazi recuperati al pianterreno e nell’ex ala delle feste accolgono ogni anno festival d’arte contemporanea ("Konteksty", "Sanatorium Dźwięku") e il celebre festival cinematografico "Hommage à Kieślowski".'
      },
      {
        title: 'Parco termale storico e Chiesetta ortodossa di San Michele',
        detail:
          'Proprio nel bosco sopra il sanatorio sorge una piccola e graziosa chiesetta ortodossa in legno e pietra costruita nel 1901 per i numerosi pazienti provenienti dall’Impero Russo.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti – 1 ora (abbinando il villaggio di Sokołowsko e la chiesetta ortodossa)',
      locationAndAccess: 'Via Główna 33 a Sokołowsko (comune di Mieroszów), circa 15 km a sud di Wałbrzych in una valle laterale verso il confine ceco.',
      publicTransport: 'Collegamenti bus regionali da Wałbrzych fino a Sokołowsko (linea 15 o vettori locali).',
      openingHoursNote: 'Il parco esterno e le facciate sono sempre visibili; l’accesso interno alle sale espositive recuperate e alle visite guidate dell’edificio avviene durante gli orari della galleria In Situ, nei weekend estivi o durante i festival culturali. Verificare sul sito ufficiale.',
      ticketsNote: 'Parco gratuito; eventuale biglietto o donazione per le visite guidate interne e gli eventi della Fondazione In Situ. Verificare sul sito ufficiale.',
      officialSite: 'https://sokolowsko.org',
      accessibility: 'I viali esterni attorno al parco e l’ingresso al piano terra espositivo sono accessibili; gran parte dell’edificio storico in restauro è interdetta per sicurezza o priva di ascensori.',
      tips: 'Fermarsi nello storico cinema locale Kino Zdrowie e percorrere il sentiero boschivo verso le rovine panoramiche di Radosno sopra il paese.',
      practicalSummary:
        'Il Sanatorio Grunwald di Sokołowsko è sempre ammirabile dall’esterno nel suo parco aperto, mentre l’ingresso negli spazi recuperati della galleria e le visite guidate storiche seguono il calendario stagionale della Fondazione In Situ. Orari d’apertura delle mostre ed eventi estivi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il medico svizzero Alexander Spengler studiò attentamente i metodi e gli edifici progettati dal dottor Hermann Brehmer a Sokołowsko prima di fondare i celebri sanatori alpini di Davos, che ispirarono poi Thomas Mann per "La montagna incantata".',
      'Proprio durante il soggiorno giovanile del padre in cura a Sokołowsko, il giovane Krzysztof Kieślowski sviluppò la sensibilità poetica e lo sguardo visivo presenti in tutta la sua futura filmografia.'
    ],
    nearbyPlaceIds: ['monti-gluszyca-complesso-sotterraneo-osowka', 'walbrz-vecchia-miniera-di-carbone', 'monti-chelmsko-slaskie-case-dei-tessitori']
  },
  {
    id: 'monti-szczawno-zdroj-parco-termale',
    cityId: 'monti-sowie-sobota',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Szczawno-Zdrój: parco termale',
    namePl: 'Park Zdrojowy',
    zone: 'Altri centri e abbazie',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.8008,
    lon: 16.2514,
    description: {
      presentation:
        'Esteso immediatamente alle porte occidentali di Wałbrzych lungo le dolci colline verdi ai piedi del massiccio di Chełmiec, il Parco Termale di Szczawno-Zdrój (Park Zdrojowy im. Henryka Wieniawskiego) è uno dei giardini paesaggistici ottocenteschi più vasti ed eleganti dell’intera Bassa Slesia. Disposto attorno alle storiche sorgenti alcalino-minerali di "Dąbrówka", "Mieszko" e "Marta", il parco si snoda fra ampie radure, viali di tigli e faggi secolari, rari alberi esotici come i cedri, i ginkgo e le magnolie fiorite e un’architettura termale di altissimo profilo Belle Époque. Fulcro monumentale della passeggiata è la maestosa Galleria Coperta e Sala di Mescita delle Acque (Hala Spacerowa e Pijalnia Wód Mineralnych) ricostruita alla fine dell’Ottocento in elegante legno e vetro dopo l’incendio precedente, affiancata dal grazioso Teatro Termale in stile rococò-eclettico e dallo storico complesso del Grand Hotel (Dom Zdrojowy), testimone dei grandi soggiorni artistici europei.',
      historicalContext:
        'Le fonti curative di Szczawno (Salzbrunn) erano conosciute sin dal XVI secolo, ma fu il medico August Zemplin tra il 1815 e il 1850 — con il sostegno dei principi Hochberg di Książ — a trasformare la località in una delle stazioni termali più raffinate dell’Europa centrale. Nell’Ottocento il Parco Termale accolse ospiti celeberrimi: lo zar Nicola I, il poeta polacco Zygmunt Krasiński, lo scrittore Gerhart Hauptmann (nato proprio a Szczawno nel 1862 e futuro premio Nobel per la letteratura), il generale Józef Bem e soprattutto il grande violinista e compositore Henryk Wieniawski, in onore del quale il parco porta oggi il nome e ospita ogni anno dal 1966 un prestigioso festival musicale. Rimasto completamente intatto nel 1945, conserva in pieno l’armonia paisaggistica del XIX secolo.',
      artAndArchitecture:
        'Grande parco romantico-paesaggistico di stampo inglese (oltre 16 ettari) connesso all’adiacente Parco Svedese, scandito da padiglioni termali neo-barocchi ed eclettici e dalla monumentale Pijalnia lignea del 1896.',
      visitExperience:
        'Passeggiata tranquilla e di grande fascino letterario tra alberi monumentali, assaggio delle acque minerali sotto il porticato di legno e concerti nel Teatro Termale.'
    },
    highlights: [
      {
        title: 'Hala Spacerowa e Pijalnia Wód Mineralnych (1896)',
        detail:
          'La spaziosa galleria in legno scuro e vetrate colorate ospita i rubinetti delle celebri acque bicarbonato-sodiche di Szczawno, accanto a un raffinato caffè storico e alla torre panoramica dell’edificio.'
      },
      {
        title: 'Teatro Termale e Festival di Henryk Wieniawski',
        detail:
          'Costruito nel 1890 in forme neobarocche, l’elegante Teatro Termale conserva gli stucchi e la sala dorata dove ogni giugno risuonano i concerti del celebre Festival Internazionale di Wieniawski.'
      },
      {
        title: 'Giardino dei Rododendri e viale verso Wzgórze Gedymina',
        detail:
          'Proseguendo verso i prati settentrionali del Parco Svedese il verde naturale sale dolcemente verso i boschi e le alture panoramiche sopra Wałbrzych e Książ.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Via Ratuszowa / Kościuszki nel centro termale di Szczawno-Zdrój, contiguo alla periferia nord-ovest di Wałbrzych.',
      publicTransport: 'Frequentissimi autobus urbani di Wałbrzych (linee 5, 8 e altre) con fermata direttamente presso il centro termale di Szczawno-Zdrój.',
      openingHoursNote: 'Il parco all’aperto è accessibile 24 ore su 24 tutto l’anno; la Pijalnia delle Acque segue orari diurni regolari. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso al parco e alla passeggiata esterna è completamente gratuito; biglietto simbolico per assaggiare le acque nella Pijalnia o per i concerti teatrali. Verificare sul sito ufficiale.',
      officialSite: 'https://szczawno-zdroj.pl',
      accessibility: 'I viali principali del parco attorno alla Pijalnia e alla passeggiata pedonale di Kościuszki sono larghi e praticamente pianeggianti.',
      tips: 'Abbinare la passeggiata a Szczawno-Zdrój con la visita al Castello di Książ e alla Palmiarnia, distanti appena dieci minuti di strada.',
      practicalSummary:
        'Il Parco Termale di Szczawno-Zdrój è accessibile gratuitamente tutto l’anno in qualsiasi momento su viali curati e comodi anche per le famiglie. Gli orari della sala di mescita delle acque minerali (Pijalnia) e il programma musicale del Teatro Termale vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A Szczawno-Zdrój soggiornò a lungo nell’estate 1855 il grande violinista e compositore polacco Henryk Wieniawski, suonando più volte per gli ospiti delle terme e lasciando un ricordo celebrato da oltre cinquant’anni con l’omonimo festival.',
      'Proprio al numero 1 della piazza davanti al parco (l’antico hotel "Pod Koroną") nacque nel 1862 il grande drammaturgo tedesco e Premio Nobel Gerhart Hauptmann.'
    ],
    nearbyPlaceIds: ['monti-szczawno-zdroj-wieza-panoramica', 'ksiaz-castello', 'walbrz-palmiarnia']
  },
  {
    id: 'monti-szczawno-zdroj-wieza-panoramica',
    cityId: 'monti-sowie-sobota',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Szczawno-Zdrój: Wieża panoramica',
    namePl: 'Wieża widokowa',
    zone: 'Altri centri e abbazie',
    type: 'monumento',
    stars: 2,
    categories: ['ambientale', 'storico'],
    verificationNote: 'Nome esatto, fruibilità e accesso alla torre panoramica di Szczawno-Zdrój segnalati come "da verificare" nell’elenco base.',
    lat: 50.8008,
    lon: 16.2514,
    description: {
      presentation:
        'Sulle alture verdi che incorniciano Szczawno-Zdrój e il suo grande complesso termale si ergono celebri punti d’osservazione sopraelevati — tra cui soprattutto la moderna torre panoramica in acciaio e legno inaugurata nel 2022 sul colle Wzgórze Gedymina (a ridosso del Parco Svedese) e la storica Torre di Anna (Wieża Anny) sul margine nord del Parco Termale — segnalati complessivamente nell’elenco base con una nota di verifica su denominazione esatta e accessibilità. La più spettacolare vedetta contemporanea sorge proprio sulla cima dello Wzgórze Gedymina a oltre cinquecento metri di altitudine: alta circa trentatré metri con rampa elicoidale dolce e priva di gradini, consente di salire comodamente fin sopra le chiome di querce e faggi abbracciando a perdita d’occhio il bacino di Wałbrzych, il profilo del Monte Chełmiec e il massiccio dei Monti Wałbrzyskie e dei Monti Sowie. Sulla sponda storica del parco permane invece la memoria dell’ottocentesca Torre di Anna del 1818, oggi da verificare per effettiva visitabilità interna.',
      historicalContext:
        'Fin dall’inizio dell’Ottocento la moda delle passeggiate termali a Bad Salzbrunn promosse l’erezione di belvedere sulle colline panoramiche attorno alla conca: già nel 1818 il conte Hans Heinrich VI von Hochberg fece costruire la Torre di Anna (Annenhöhe) sopra i viali del parco in onore della consorte principessa Anna di Anhalt-Köthen, seguita nel secolo successivo da altre architetture d’osservazione sul vicino Chełmiec (1888). Nel 2022 il comune di Szczawno-Zdrój ha recuperato questa vocazione inaugurando la nuova e grandiosa Torre Panoramica di Wzgórze Gedymina sull’antico parco storico di caccia, collegata a comodi percorsi pedonali dal Park Zdrojowy e dal Parco Svedese.',
      artAndArchitecture:
        'A fianco della memoria storica ottocentesca della Torre di Anna (in pietra ed ex padiglione termale), la nuova torre panoramica sul colle Wzgórze Gedymina è una struttura contemporanea a doppia elica di 33 metri con rampa continua.',
      visitExperience:
        'Breve salita nel bosco termale fino al belvedere sopraelevato sul parco e sulla corona montuosa che cinge Wałbrzych; verificare sempre sul posto quale delle strutture panoramiche sia attualmente aperta.'
    },
    highlights: [
      {
        title: 'Torre panoramica contemporanea di Wzgórze Gedymina',
        detail:
          'Dotata di doppia rampa accessibile senza scale, raggiunge i 33 metri d’altezza regalando un’ampia vista circolare su Szczawno-Zdrój, sul Castello di Książ in lontananza e sul Monte Chełmiec.'
      },
      {
        title: 'Storica Torre di Anna (Wieża Anny) al margine del parco',
        detail:
          'Testimone ottocentesco del culto termale romantico eretto nel 1818, domina uno dei vecchi tracciati boschivi del Park Zdrojowy; l’accesso interno o lo stato d’apertura vanno verificati localmente.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti – 1 ora (con la passeggiata nel parco verso il colle)',
      locationAndAccess: 'Alture immediatamente a est e nord-est del Park Zdrojowy di Szczawno-Zdrój (Wzgórze Gedymina / Parco Svedese).',
      publicTransport: 'Autobus urbani di Wałbrzych fino a Szczawno-Zdrój e salita a piedi attraverso il Park Zdrojowy e il Parco Svedese.',
      openingHoursNote: 'La torre panoramica sullo Wzgórze Gedymina è generalmente accessibile gratuitamente tutto l’anno (salvo vento fortissimo o ghiaccio); per la storica Wieża Anny e l’esatta denominazione e agibilità dei diversi belvedere locali è necessario verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso esterno e alla torre moderna di Wzgórze Gedymina risulta gratuito (verificare eventuali variazioni stagionali o per la torre storica sul sito ufficiale).',
      officialSite: 'https://szczawno-zdroj.pl',
      accessibility: 'La torre di Wzgórze Gedymina è progettata con rampa a pendenza dolce accessibile, pur richiedendo una passeggiata boschiva in salita per raggiungere la base.',
      tips: 'Chiedere conferma presso l’ufficio informazioni turistiche davanti alla Pijalnia di Szczawno-Zdrój circa la segnaletica e la fruibilità aggiornata sia di Wzgórze Gedymina sia della storica Wieża Anny.',
      practicalSummary:
        'A causa della presenza di più punti panoramici a Szczawno-Zdrój (la nuova torre su Wzgórze Gedymina e la storica Torre di Anna), nome specifico, stato di apertura effettiva ed eventuali costi o restrizioni meteo vanno verificati prima della salita. Consultare sempre gli aggiornamenti sul sito ufficiale comunale o presso il punto informativo termale.'
    },
    curiosities: [
      'Il colle Wzgórze Gedymina deve il proprio nome storico novecentesco al famoso percorso escursionistico e commemorativo tracciato dopo la Seconda guerra mondiale alle porte di Wałbrzych.',
      'Nelle giornate invernali serene con inversione termica, dalla piattaforma panoramica si scorge l’intero profilo bianco della cresta dei Monti dei Giganti fino allo Śnieżka.'
    ],
    nearbyPlaceIds: ['monti-szczawno-zdroj-parco-termale', 'ksiaz-castello', 'walbrz-vecchia-miniera-di-carbone']
  },
  {
    id: 'klodzk-radkow-monti-stolowe-e-lago',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Radków: Monti Stołowe e lago',
    namePl: 'Radków: Monti Stołowe e lago',
    zone: 'Altri centri e abbazie',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.5042,
    lon: 16.4017,
    description: {
      presentation:
        'Adagiata ai piedi settentrionali delle alte falesie tabulari dei Monti Stołowe a soli cinque chilometri da Wambierzyce e dal confine ceco, la piccola città storica di Radków funge da porta nord-orientale del Parco nazionale dei Monti Stołowe e vanta uno scenario ricreativo e paesaggistico particolarmente riuscito intorno al proprio Lago (Zalew Radkowski). Circondato da prati alberati, sentieri ciclabili e boschi che salgono direttamente verso la parete di Szczeliniec Wielki, lo specchio d’acqua artificiale offre un colpo d’occhio spettacolare sulle caratteristiche scarpate di arenaria orizzontale che si stagliano a picco proprio sopra l’orizzonte meridionale. Oltre alle attività balneari estive, ai noleggi di barche e pedalò e alle piste verso il passo di Karłów, Radków conserva un centro storico raccolto con un grazioso Municipio rinascimentale-barocco sul Rynek e fa da punto d’appoggio perfetto verso le panoramiche Radkowskie Skały e la spettacolare guglia rocciosa di Guzowata sul versante di confine.',
      historicalContext:
        'Città fortificata medievale documentata fin dal XIII secolo ai piedi della frontiera boema, Radków crebbe come stazione di sosta commerciale sulla via tra la Slesia e Broumov e fu dotata di mura cittadine e di un municipio cinquecentesco tuttora visibile. Nel Novecento, accanto alla tradizionale estrazione della pregiata arenaria bionda delle cave di Radków — esportata in tutta Europa per grandi monumenti — la cittadina sviluppò la propria vocazione turistica legata al versante nord dei Monti Stołowe. Negli anni Settanta fu realizzato lo sbarramento sul torrente Czerwonka dando origine al Zalew Radkowski, completamente riqualificato negli ultimi anni con spiagge, moli panoramici e strutture escursionistiche.',
      artAndArchitecture:
        'Complesso paesaggistico lacustre-montano ai piedi delle pareti di arenaria cretacea dei Monti Stołowe, affiancato dal nucleo storico cinquecentesco-barocco di Radków e dalle storiche cave di pietra.',
      visitExperience:
        'Sosta estiva rigenerante tra bagni nel lago con sfondo sulle montagne, facili passeggiate attorno all’invaso e partenza per le escursioni verso Szczeliniec Wielki e Radkowskie Skały.'
    },
    highlights: [
      {
        title: 'Zalew Radkowski e veduta sulle falesie di Szczeliniec',
        detail:
          'Le rive del bacino lacustre ospitano pontili in legno, spiagge sabbiose attrezzate in estate e una passeggiata circumlacuale con viste ininterrotte sulle pareti tabulari di Guzowata e Szczeliniec.'
      },
      {
        title: 'Sentiero verso Radkowskie Skały e Guzowata',
        detail:
          'Appena a sud del lago si inerpicano sentieri panoramici tra boschi di abeti e spettacolari bastioni di arenaria bianca sul margine del parco nazionale.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore (o mezza giornata di relax al lago e breve cammino sulle rocce vicine)',
      locationAndAccess: 'Zalew Radkowski lungo la strada da Radków verso Karłów (Szosa Stu Zakrętów), appena a sud del centro cittadino.',
      publicTransport: 'Collegamenti autobus limitati da Kłodzko e Nowa Ruda fino a Radków; l’auto facilita l’esplorazione di lago e sentieri.',
      openingHoursNote: 'Il lago e le rive sono accessibili liberamente tutto l’anno; i servizi balneari, noleggi pedalò e punti ristoro estivi operano da giugno ad agosto/settembre. Verificare sul sito ufficiale.',
      ticketsNote: 'Passeggiata intorno al lago e ai sentieri gratuita; eventuali tariffe estive solo per noleggio imbarcazioni o parcheggio dedicato in alta stagione. Verificare sul sito ufficiale.',
      officialSite: 'https://radkowklodzki.pl',
      accessibility: 'Il percorso lungo la diga e parte della passeggiata in riva al Zalew Radkowski sono piani e agevoli anche per carrozzine.',
      tips: 'Proseguire in auto o bicicletta da Radków risalendo la spettacolare "Strada delle Cento Curve" verso Karłów per ammirare da vicino i funghi e le porte di pietra di Radkowskie Skały.',
      practicalSummary:
        'L’area lacustre di Radków e i sentieri di accesso ai Monti Stołowe sono aperti gratuitamente tutto l’anno con facile accessibilità lungo le sponde principali del lago. L’apertura stagionale delle spiagge sorvegliate e dei servizi estivi va verificata sul sito ufficiale.'
    },
    curiosities: [
      'La pregiata "arenaria di Radków" estratta dalle cave del comune è stata usata tra l’altro per restaurare molti monumenti storici polacchi ed edifici rappresentativi fino a Varsavia e Berlino.',
      'A soli cinque minuti dal lago si trova la celebre piattaforma panoramica sul margine boscoso di Guzowata, raggiungibile con una passeggiata breve ma altamente scenografica.'
    ],
    nearbyPlaceIds: ['klodzk-szczeliniec-wielki', 'klodzk-wambierzyce-santuario', 'klodzk-monti-stolowe']
  },
  {
    id: 'monti-pieszyce-sowie-monti-sowie',
    cityId: 'monti-sowie-sobota',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Pieszyce / Sowie: Monti Sowie',
    namePl: 'Góry Sowie',
    zone: 'Altri centri e abbazie',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.7122,
    lon: 16.5808,
    description: {
      presentation:
        'Antica dorsale boscosa e misteriosa innalzata bruscamente lungo la grande faglia marginale sudetica tra Pieszyce, Bielawa, Nowa Ruda e Walim, i Monti Sowie ("Monti dei Gufi", Góry Sowie) costituiscono la parte geologicamente più arcaica di tutti i Sudeti, modellata in rocce di gneiss precambriano risalenti a oltre seicento milioni di anni fa. Ammantati da fitte e silenziose foreste di faggi e abeti solcate da valli profonde, i monti culminano nella vetta di Wielka Sowa ("Grande Civetta", 1.015 metri), coronata dalla celebre torre panoramica ottocentesca in pietra e cemento alta venticinque metri appena restaurata e riaperta alle visite. Attorno ai principali passi montani — come Przełęcz Jugowska, Przełęcz Sokola e Przełęcz Walimska — si snoda una fitta rete di sentieri escursionistici, piste ciclabili forestali e tracciati da sci di fondo invernale che collegano il Parco Paesaggistico dei Monti Sowie con i vicini siti storici di Riese, offrendo inoltre la singolare scoperta del centro cittadino e del Castello barocco di Pieszyce.',
      historicalContext:
        'Un tempo coperti da una foresta quasi impenetrabile battuta soltanto da boscaioli, vetrai e cercatori di minerali d’argento e barite, i Monti Sowie conobbero uno sviluppo escursionistico straordinario nella seconda metà dell’Ottocento quando le associazioni turistiche slesiane aprirono rifugi e tracciarono i grandi sentieri cresta-cresta. Nel 1906 fu inaugurata sulla vetta della Wielka Sowa l’iconica torre panoramica monumentale alta 25 metri in granito e cemento armato in stile bismarckiano-romantico (Eulenturm), divenuta emblema dell’intera catena montuosa. Nel 1991 l’area più pregevole della catena è stata tutelata con la creazione del Parco Paesaggistico dei Monti Sowie (Park Krajobrazowy Gór Sowich).',
      artAndArchitecture:
        'Catena montuosa cristallina precambriana di profilo arrotondato protetta da parco paesaggistico, coronata sulla cima di Wielka Sowa dalla storica torre belvedere in pietra del 1906.',
      visitExperience:
        'Meta ideale tutto l’anno per escursioni tra faggete ombrose e salita panoramica alla torre sulla Wielka Sowa partendo comodamente dal Passo Sokola o da Pieszyce-Kamionki.'
    },
    highlights: [
      {
        title: 'Vetta di Wielka Sowa (1.015 m) e Torre Panoramica del 1906',
        detail:
          'Raggiungibile con circa 45–60 minuti di cammino dal Passo Sokola o dal Passo Jugowska, la vetta ospita l’antica torre alta 25 metri restaurata che regala viste libere su mezza Bassa Slesia fino a Breslavia e ai Monti dei Giganti.'
      },
      {
        title: 'Passo Jugowska, Kalenica e Riserva Bukowa Kalenica',
        detail:
          'Lungo il sentiero rosso (Główny Szlak Sudecki) a sud-est di Wielka Sowa si snodano le faggete monumentali della riserva naturale fino alla seconda cima, Kalenica (964 m), con la sua caratteristica torre metallica aperta tutto l’anno.'
      }
    ],
    practical: {
      recommendedTime: '3–4 ore per la salita alla Wielka Sowa da Przełęcz Sokola o da Pieszyce/Potoczek',
      locationAndAccess: 'Versante nord-orientale da Pieszyce e Bielawa (statale 383/384) oppure direttamente dai valichi di Przełęcz Sokola e Przełęcz Jugowska.',
      publicTransport: 'Autobus regionali da Dzierżoniów e Świdnica fino a Pieszyce e Rościszów; in inverno bus sciistici weekend occasionali per i passi montani.',
      openingHoursNote: 'I sentieri nel Parco Paesaggistico sono aperti tutto l’anno; la torre panoramica in vetta alla Wielka Sowa osserva orari d’apertura stagionali (tutti i giorni in estate e principalmente nei weekend in inverno/autunno). Verificare sul sito ufficiale.',
      ticketsNote: 'Sentieri gratuiti; modico biglietto per salire all’interno della torre panoramica di Wielka Sowa quando presidiata. Verificare sul sito ufficiale.',
      officialSite: 'https://pieszyce.pl',
      accessibility: 'I sentieri forestali in quota presentano pendenze, radici e pietre, mentre la torre di Wielka Sowa richiede scale a chiocciola fino al ballatoio.',
      tips: 'Salire sulla Wielka Sowa in ottobre per ammirare il foliage dorato delle antichissime faggete dei Monti Sowie, tra le più belle della Slesia.',
      practicalSummary:
        'I Monti Sowie sono liberamente percorribili tutto l’anno lungo i sentieri segnalati da Pieszyce e dai passi montani, mentre l’ingresso interno alla torre panoramica di Wielka Sowa segue aperture stagionali e un piccolo biglietto. Orari esatti di apertura della torre e stato delle piste di fondo invernali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Le rocce di gneiss dei Monti Sowie sono fra le formazioni geologiche affioranti più antiche dell’Europa centrale, formatesi ben prima della comparsa dei dinosauri e delle grandi catene alpine.',
      'Proprio a Pieszyce sorge uno dei palazzi barocchi slesiani più monumentali del Settecento ("Zamek w Pieszycach"), oggi noto per eventi culturali e concerti ai piedi della montagna.'
    ],
    nearbyPlaceIds: ['monti-walim-tunnel', 'klodzk-srebrna-gora-fortezza', 'monti-zagorze-slaskie-castello-di-grodno']
  },
  {
    id: 'zgorze-zgorzelec-ponte-sulla-neisse',
    cityId: 'zgorzelec-lusazia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Zgorzelec: ponte sulla Neisse',
    namePl: 'Most granitowy',
    zone: 'Altri centri e abbazie',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 51.1497,
    lon: 15.0067,
    description: {
      presentation:
        'Sospeso sopra le acque del fiume Neiße Lusaziana (Nysa Łużycka) al limite occidentale di Zgorzelec e della Polonia stessa, il Ponte pedonale storico della Città Vecchia (Most Staromiejski — ricostruito sul sedime dello storico ponte sulla via mercantile medievale accanto ai resti dei ponti granitici cittadini) simboleggia in modo potente la riunificazione europea delle due metà della "Città Europea Zgorzelec–Görlitz". Dopo il 1945, quando il fiume divenne il confine di Stato tra Polonia e Germania separando il sobborgo orientale (divenuto Zgorzelec) dal nucleo storico medievale rimasto in Sassonia (Görlitz), i vecchi attraversamenti fatti saltare alla fine della guerra lasciarono un vuoto per quasi sessant’anni. Inaugurato nuovamente nel 2004 come ponte pedonale ad arco snello ed elegante rivestito di legno e acciaio ai piedi del celebre Palazzo della Gloria (Dom Kultury / Ruhmeshalle) e davanti ai mulini storici a quattro ruote della sponda tedesca, il ponte consente oggi di passare a piedi liberamente in trenta secondi da un Paese all’altro ammirando la più bella veduta d’insieme sulle guglie della chiesa di San Pietro e Paolo.',
      historicalContext:
        'Proprio in questo punto dell’ansa del fiume sorgeva sin dall’XI–XII secolo il ponte più antico e importante della Via Regia che collegava la Germania orientale, la Lusazia e la Slesia verso Cracovia e Kiev. Distrutto più volte dalle piene e ricostruito nel corso dell’Ottocento insieme al vicino e monumentale viadotto ferroviario in pietra arenaria e granito del 1847 ("Most Granitowy / Neißeviadukt", lungo quasi cinquecento metri poco più a sud), il ponte della Città Vecchia fu fatto esplodere il 7 maggio 1945 dall’esercito tedesco in ritirata. Nel quadro dell’ingresso della Polonia nell’Unione Europea, tra il 2003 e il 2004 le due città gemelle di Zgorzelec e Görlitz edificarono il nuovo Ponte della Città Vecchia esattamente sulle pile storiche, accolto da una celebre cerimonia d’apertura internazionale.',
      artAndArchitecture:
        'Passerella pedonale internazionale contemporanea (2004) a unica arcata metallica con impalcato ligneo inserita fra gli storici edifici molitori sul fiume e coordinata con il vicino grande Viadotto ferroviario granitico del 1847.',
      visitExperience:
        'Passeggiata simbolica ed emozionante senza controlli di frontiera Schengen: sul versante di Zgorzelec si visitano il quartiere di Przedmieście Nyskie e i locali sul lungofiume, per poi entrare direttamente nella città vecchia di Görlitz.'
    },
    highlights: [
      {
        title: 'Passaggio pedonale transfrontaliero Zgorzelec–Görlitz',
        detail:
          'Attraversando a piedi l’elegante arco ligneo-metallico si passa istantaneamente dalla Bassa Slesia polacca alla Sassonia tedesca tra bar storici e terrazze affacciate sull’acqua.'
      },
      {
        title: 'Quartiere Przedmieście Nyskie e Casa di Jakob Böhme',
        detail:
          'Proprio sulla testa di ponte polacca di Ulica Daszyńskiego sorgono eleganti case rinascimentali e barocche restaurate tra cui la casa del celebre filosofo e mistico Jacob Böhme (1575–1624).'
      },
      {
        title: 'Monumentale Viadotto ferroviario granitico (1847)',
        detail:
          'Poco più a sud rispetto al ponte pedonale si ammira il colossale ponte ferroviario a trenta arcate in blocchi di granito alto trentacinque metri, capolavoro ingegneristico ottocentesco ancora percorso dai treni tra Breslavia e Dresda.'
      }
    ],
    practical: {
      recommendedTime: '30 minuti (abbinandolo alla passeggiata nel quartiere sul lungofiume e verso Görlitz)',
      locationAndAccess: 'Tra Ulica Daszyńskiego a Zgorzelec e Uferstraße/Altstadtbrücke a Görlitz, in corrispondenza del lungofiume polacco Przedmieście Nyskie.',
      publicTransport: 'Stazione ferroviaria Zgorzelec Miasto a circa 15–20 minuti a piedi attraverso il centro cittadino; autobus urbani lungo Ulica Daszyńskiego.',
      openingHoursNote: 'Ponte pedonale internazionale aperto liberamente 24 ore su 24 tutto l’anno (ricordare sempre di portare con sé un documento d’identità valido per l’attraversamento dello spazio Schengen verso la Germania).',
      ticketsNote: 'Transito completamente gratuito.',
      officialSite: 'https://zgorzelec.eu',
      accessibility: 'Il ponte pedonale è ampio, pavimentato con rampe dolci e completamente privo di barriere architettoniche.',
      tips: 'Fermarsi sulla sponda di Zgorzelec a mezzogiorno o nel tardo pomeriggio per avere la luce migliore sulla spettacolare facciata a due torri della chiesa di San Pietro a Görlitz oltre il fiume.',
      practicalSummary:
        'Il ponte pedonale sulla Neisse tra Zgorzelec e Görlitz è aperto 24 ore su 24 gratuitamente e senza barriere architettoniche. Pur mancando controlli fissi nell’area Schengen, è obbligatorio avere sempre con sé carta d’identità o passaporto validi entrando in territorio tedesco. Informazioni locali vanno verificate sul sito ufficiale.'
    },
    curiosities: [
      'Il grande Viadotto ferroviario granitico poco più a monte è lungo 475 metri su 30 arcate ed è un fratello ingegneristico diretto del grande viadotto di Bolesławiec.',
      'Proprio sul lato polacco subito a ridosso del Ponte della Città Vecchia visse e meditò il calzolaio-filosofo rinascimentale Jakob Böhme, ammirato da Hegel, Schelling e Adam Mickiewicz.'
    ],
    nearbyPlaceIds: ['zgorze-zgorzelec-gorlitz-oltre-il-confine-german', 'muzakow-parco-unesco', 'zgorze-lesna-castello-di-czocha']
  },
  {
    id: 'muzakow-parco-unesco',
    cityId: 'lagow-muzakow',
    voivodeshipId: 'lubusz',
    nameIt: 'Łęknica / Bad Muskau: Parco di Mużaków (Park Mużakowski)',
    namePl: 'Park Mużakowski',
    zone: 'Parco di Mużaków UNESCO e Geoparco',
    type: 'natura',
    stars: 2,
    categories: ['ambientale', 'storico'],
    unesco: {
      officialName: 'Parco di Mużaków / Muskauer Park',
      year: 2004,
      criterion: 'Criterio (i)(iv) — parco paesaggistico ottocentesco concepito dal principe Hermann von Pückler-Muskau lungo la valle del Neisse.',
      transnational: 'Sito transnazionale condiviso tra Polonia e Germania.'
    },
    lat: 51.5472,
    lon: 14.7236,
    description: {
      presentation:
        'Esteso su oltre settecento ettari lungo le due sponde del fiume Neisse Lusaziana tra la città polacca di Łęknica e la località termale tedesca di Bad Muskau — circa settanta chilometri a nord di Zgorzelec —, il Parco Mużakowski (Park Mużakowski / Muskauer Park) è il più grande e celebre parco paesaggistico all’inglese dell’Europa centrale e sito transnazionale Patrimonio Mondiale UNESCO dal 2004. Concepito come una monumentale "pittura viva fatta con alberi, acqua e prati", il parco fonde armoniosamente le rive naturali del fiume con radure sconfinate, querce monumentali, corsi d’acqua deviati ad arte, ponti romantici in pietra e legno e affacci teatrali sulle architetture storiche del lato tedesco (il Castello Nuovo rinascimentale-eclettico e le serre). Circa due terzi dell’area protetta si distendono proprio sul lato polacco di Łęknica, dove si possono percorrere decine di chilometri di viali alberati, ammirare la celebre Pietra di Pückler sul terrazzo panoramico, la Casa Inglese e il suggestivo viadotto ad archi, passando poi liberamente a piedi oltre il fiume sul Ponte Inglese.',
      historicalContext:
        'L’intera creazione si deve al genio eccentrico e visionario del principe Hermann von Pückler-Muskau (1785–1871), scrittore, viaggiatore ed esteta, il quale tra il 1815 e il 1845 trasformò l’arida valle attorno alla propria residenza di Muskau in un’opera d’arte paesaggistica totale pubblicandone poi i principi nel celebre trattato "Andeutungen über Landschaftsgärtnerei" (1834), testo fondante per l’architettura dei parchi in Europa e in America (influenzando tra gli altri il Central Park di New York). Alla fine della Seconda guerra mondiale il nuovo confine lungo la Neisse divise fisicamente in due l’opera unitaria: la parte orientale con i grandi parchi e gli alberi monumentali divenne polacca (Łęknica), mentre i castelli rimasero nella Germania Orientale. Dal 1990 Polonia e Germania collaborano esemplarmente al restauro comune e alla ricostruzione dei ponti storici, coronati nel 2004 dall’iscrizione UNESCO.',
      artAndArchitecture:
        'Parco paesaggistico romantico ottocentesco (1815–1845) esteso su 560–700 ettari lungo una valle fluviale modellata secondo i principi pittorici di Hermann von Pückler-Muskau e Eduard Petzold.',
      visitExperience:
        'Passeggiata o gita in bicicletta di mezza giornata o intera giornata attraversando liberamente i due ponti internazionali fra la natura solenne della parte polacca (Łęknica) e il castello di Bad Muskau.'
    },
    highlights: [
      {
        title: 'Versante polacco di Łęknica e Terrazze Panoramiche',
        detail:
          'Sul lato orientale più selvaggio e monumentale si ammirano viali di querce secolari, il belvedere della "Pietra di Pückler" affacciato sulle anse del fiume e i resti restaurati del Viadotto ad archi (Wiadukt) e dell’arboreto.'
      },
      {
        title: 'Ponti Inglese e Doppio sul confine della Neisse',
        detail:
          'Due scenografici ponti ricostruiti senza barriere — il Ponte Doppio (Most Podwójny) e il Ponte Inglese (Most Angielski) — riconnettono la rete dei viali polacchi direttamente ai giardini del Castello Nuovo di Bad Muskau.'
      },
      {
        title: 'Castello Nuovo (Neues Schloss) e Casa Inglese',
        detail:
          'Oltre il fiume sul lato tedesco troneggia il palazzo rosso-ocra restaurato di Pückler-Muskau con torre panoramica e mostre bilingui sulla storia del parco.'
      }
    ],
    practical: {
      recommendedTime: '3–4 ore a piedi (o mezza giornata in bicicletta con visita anche al castello sul lato tedesco)',
      locationAndAccess: 'Ingresso principale polacco a Łęknica lungo la strada statale DK12/DK27 presso il grande parcheggio turistico sul margine occidentale del centro.',
      publicTransport: 'Collegamenti bus regionali da Żary, Zielona Góra e Zgorzelec fino a Łęknica; la bicicletta o l’auto sono i mezzi migliori.',
      openingHoursNote: 'Il parco paesaggistico all’aperto è accessibile 24 ore su 24 tutto l’anno (il centro espositivo nel Castello Nuovo di Bad Muskau osserva propri orari diurni). Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso all’intero Parco Mużakowski (sia sul lato polacco che sui giardini tedeschi) è completamente gratuito; biglietto modico solo per salire sulla torre o entrare nel museo dentro il Castello di Bad Muskau. Verificare sul sito ufficiale.',
      officialSite: 'https://park-muzakowski.pl',
      accessibility: 'Decine di chilometri di viali in terra battuta fine e ghiaia compatta lungo il parco risultano sostanzialmente pianeggianti (salvo le brevi rampe verso la sponda alta polacca).',
      tips: 'Portare sempre carta d’identità o passaporto perché si attraversa il confine tra Polonia e Germania sui ponti del parco; in alternativa si può noleggiare una bici all’ingresso di Łęknica per godere dell’immensa estensione dei viali.',
      practicalSummary:
        'Il Parco Mużakowski è aperto gratuitamente 24 ore su 24 tutto l’anno in entrambi i settori polacco e tedesco, collegati da ponti pedonali senza controlli fissi (necessario però un documento d’identità per entrare in Germania). I viali sono vasti ma comodi anche per famiglie e ciclisti; orari del castello-museo di Bad Muskau e noleggi bici vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il grande paesaggista statunitense Frederick Law Olmsted visitò e studiò i parchi europei tra cui le opere di Pückler-Muskau, e lo stesso principe Pückler inventò o rese celebre nell’Ottocento il gelato stratificato a tre gusti noto in Germania come "Fürst-Pückler-Eis".',
      'Sul lato polacco di Łęknica, appena oltre il Parco Mużakowski, si trova inoltre l’incredibile sentiero geoturistico dell’ex miniera di lignite del "Geoparco dell’Arco di Mużaków", punteggiato da decine di laghetti dai colori turchesi, smeraldi e rossi intensi.'
    ],
    nearbyPlaceIds: ['zgorze-zgorzelec-ponte-sulla-neisse', 'zgorze-zgorzelec-gorlitz-oltre-il-confine-german', 'lagow-lagow-parco-paesaggistico']
  },
  {
    id: 'zgorze-zgorzelec-gorlitz-oltre-il-confine-german',
    cityId: 'zgorzelec-lusazia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Zgorzelec: Görlitz oltre il confine (Germania)',
    namePl: 'Zgorzelec: Görlitz oltre il confine (Germania)',
    zone: 'Altri centri e abbazie',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.1497,
    lon: 15.0067,
    description: {
      presentation:
        'A soli cinque minuti a piedi oltre il Ponte della Città Vecchia dal centro storico di Zgorzelec si apre un autentico miracolo architettonico europeo: la città tedesca di Görlitz, parte occidentale originaria dell’antico centro lusaziano-slesiano rimasta miracolosamente illesa durante la Seconda guerra mondiale. Con oltre quattromila edifici storici tutelati distribuiti tra tardo gotico, Rinascimento, Barocco e lussuoso Jugendstil guglielmino, Görlitz è considerata la città storica meglio conservata di tutta la Germania ed è diventata celebre nel mondo come set naturale del cinema internazionale (tanto da essere ribattezzata "Görliwood" dopo aver accolto film come *The Grand Budapest Hotel* e *Bastardi senza gloria*). Partendo dall’altro capo del ponte di Zgorzelec ci si ritrova subito ai piedi dell’imponente chiesa tardogotica a sala dei Santi Pietro e Paolo affacciata sulla Neisse, proseguendo poi verso l’Untermarkt porticato dominato dal Municipio con il doppio orologio lunare del Cinquecento, il grandioso palazzo rinascimentale Schönhof e l’elegante Postplatz novecentesca.',
      historicalContext:
        'Fondata nel Medioevo lungo la Via Regia, Görlitz divenne una delle città mercantili più ricche della Lega delle Sei Città dell’Alta Lusazia grazie al commercio del guado tintorio e dei panni. Dopo aver resistito all’assedio hussita nel Quattrocento e accumulato immense fortune borghesi nel Cinquecento — testimoniate dalle splendide "Hallenhäuser" con vasti atri voltati e cortili interni rinascimentali disegnate da Wendel Roskopf —, la città visse una seconda grande stagione monumentale attorno al 1900. Nel maggio 1945 soltanto i ponti sul fiume furono distrutti, salvando tutto il patrimonio edilizio del centro storico dall’incendio e dai bombardamenti. Dal 1998 Görlitz e Zgorzelec cooperano strettamente come un’unica Città Europea binazionale.',
      artAndArchitecture:
        'Città-museo unitaria dal gotico maturo e Rinascimento sassone-slesiano (chiesa di S. Pietro e Paolo, Municipio con scala esterna del 1538, Schönhof del 1526) fino al grande Liberty-Art Nouveau del primo Novecento (Kaufhaus Görlitz).',
      visitExperience:
        'Passeggiata transfrontaliera imperdibile partendo a piedi da Zgorzelec: in mezza giornata si percorrono Untermarkt, Obermarkt, la chiesa di San Pietro e i maestosi viali liberty ottocenteschi.'
    },
    highlights: [
      {
        title: 'Untermarkt, Municipio rinascimentale e Schönhof',
        detail:
          'La piazza mercantile inferiore racchiude la splendida scala esterna cinquecentesca del Municipio con il Pulpito della Giustizia, la farmacia storica con la meridiana e lo Schönhof (1526), la più antica casa rinascimentale civile della città oggi Museo della Slesia.'
      },
      {
        title: 'Chiesa di San Pietro e Paolo (Peterskirche) e Organo del Sole',
        detail:
          'Sospesa sull’altura proprio sopra il ponte verso Zgorzelec, la colossale chiesa a cinque navate del Quattrocento conserva il celebre "Sonnenorgel" settecentesco decorato da diciassette soli dorati.'
      },
      {
        title: 'Grandi Magazzini Jugendstil (Kaufhaus) e set di "Grand Budapest Hotel"',
        detail:
          'Sul limite moderno del centro sorge l’edificio liberty del 1913 il cui magnifico atrio vetrato a scaloni fornì la celebre ambientazione interna del film premiato agli Oscar di Wes Anderson.'
      }
    ],
    practical: {
      recommendedTime: 'Mezza giornata (3–4 ore a piedi partendo da Zgorzelec)',
      locationAndAccess: 'Oltre la riva occidentale della Neisse direttamente di fronte al centro di Zgorzelec, attraversando a piedi il ponte pedonale Altstadtbrücke (Most Staromiejski).',
      publicTransport: 'Treni regionali diretti da Breslavia e Jelenia Góra arrivano direttamente fino alla stazione di Zgorzelec o Görlitz Bahnhof.',
      openingHoursNote: 'Le piazze e il centro storico sono accessibili 24 ore su 24; il Museo Slesiano nello Schönhof, la Peterskirche e le torri civiche osservano orari diurni con chiusura settimanale generalmente il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Passeggiata cittadina gratuita; biglietti solo per musei interni (Schönhof / Kulturhistorisches Museum), salita alle torri o tour guidati "Görliwood". Verificare sul sito ufficiale.',
      officialSite: 'https://visit-goerlitz.com',
      accessibility: 'Gran parte di Untermarkt, Obermarkt e delle vie centrali è pedonale, larga e sostanzialmente piana nonostante alcuni tratti in porfido storico.',
      tips: 'Ricordare di avere con sé carta d’identità o passaporto validi entrando in Germania e una piccola somma in Euro per musei o caffè su quel lato del fiume.',
      practicalSummary:
        'Görlitz si raggiunge comodamente a piedi dal lato polacco di Zgorzelec attraversando liberamente il ponte pedonale sulla Neisse (portando sempre con sé un documento d’identità valido per l’area Schengen e valuta Euro per gli esercizi tedeschi). Orari di musei, chiese e visite tematiche cinematografiche vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il grande regista Wes Anderson scelse Görlitz e i suoi Grandi Magazzini liberty dopo aver cercato invano in mezza Europa una città storica intatta capace di incarnare la Mitteleuropa tra le due guerre per "The Grand Budapest Hotel".',
      'La scala esterna rinascimentale del Municipio di Görlitz (1538) fu opera dello stesso architetto Wendel Roskopf autore dei municipi slesiani di Bolesławiec e Lwówek Śląski.'
    ],
    nearbyPlaceIds: ['zgorze-zgorzelec-ponte-sulla-neisse', 'muzakow-parco-unesco', 'zgorze-lesna-castello-di-czocha']
  }
];
