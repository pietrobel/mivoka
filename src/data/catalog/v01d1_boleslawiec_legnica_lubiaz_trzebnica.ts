import { Place } from '../../types/guide';

export const PLACES_V01D1: Place[] = [
  // ============================================================================
  // BOLESŁAWIEC E LEGNICA (idx 81..90) + LUBIĄŻ E TRZEBNICA (idx 91..95) — 15 LUOGHI
  // ============================================================================
  {
    id: 'bolesl-boleslawiec-museo-della-ceramica',
    cityId: 'boleslawiec-legnica',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Bolesławiec: Museo della Ceramica',
    namePl: 'Muzeum Ceramiki',
    zone: 'Bolesławiec e Legnica',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 51.2631,
    lon: 15.5658,
    description: {
      presentation:
        'Capitale storica del grès decorato a stampigliatura blu cobalto celebre in tutto il mondo, Bolesławiec dedica alla propria arte manifatturiera il prestigioso Museo della Ceramica (Muzeum Ceramiki), recentemente ampliato e allestito all’interno del restaurato Palazzo Pückler ottocentesco su Ulica Zgorzelecka oltre che nella sede storica di Ulica Kutuzowa. Le collezioni ripercorrono oltre settecento anni di lavorazione delle argille fini della valle del fiume Bóbr: dalle prime brocche medievali a smalto bruno-ferruginoso ("Bunzlauer") alle grandi giare settecentesche, fino all’invenzione dell’iconico decoro a timbri di spugna ("metoda stempelkowa") con occhi di pavone, pois e motivi floreali blu e crema fiorito tra Ottocento e primo Novecento nella Regia Scuola Professionale di Ceramica. Le ampie sale mostrano anche servizi Art Nouveau creati da artisti d’avanguardia come Artur Hennig, prototipi contemporanei e la storia locale di Bolesławiec dal Medioevo all’epoca napoleonica.',
      historicalContext:
        'I primi laboratori di vasai presso i ricchi giacimenti di argilla caolinitica lungo il Bóbr e il Kwisa sono attestati almeno dal XIV secolo. Nel Settecento la bottega di Johann Gottlieb Joppe realizzò la leggendaria "Grande Brocca di Bolesławiec" da oltre duemila litri di capienza, simbolo dell’orgoglio civico. Il Museo civico nacque nel 1908 e dopo la Seconda guerra mondiale fu riorganizzato nel 1953 concentrando le raccolte storiche di ceramica slesiana e sostenendo la rinascita artistica della cooperativa polacca Cepelia e delle attuali manifatture. Nel 2023–2024 l’istituzione ha inaugurato i nuovi spazi espositivi multimediali nel Palazzo Pückler circondato dal parco cittadino.',
      artAndArchitecture:
        'Sede principale nel neoclassico-eclettico Palazzo Pückler (inizio XIX secolo) ristrutturato con percorsi didattici interattivi, laboratori di decorazione ceramica e teche dedicate al grès smaltato.',
      visitExperience:
        'Tappa fondamentale per comprendere l’identità della città prima di visitare gli spacci e i laboratori artigianali delle manifatture locali.'
    },
    highlights: [
      {
        title: 'Collezione storica di grès slesiano e tecnica a stampini',
        detail:
          'Oltre duemila oggetti mostrano l’evoluzione dallo smalto bruno seicentesco fino alle celebrate decorazioni blu cobalto realizzate a mano con piccoli timbri di gomma o spugna.'
      },
      {
        title: 'Ceramica artistica della Scuola di Bunzlau (1897–1945)',
        detail:
          'Una sezione preziosa raccoglie i vasi dalle forme essenziali e dagli smalti iridescenti sperimentali creati tra fine Ottocento e anni Trenta sotto influsso del Bauhaus e del Werkbund.'
      },
      {
        title: 'Sezione storica di Bolesławiec e di Kutuzov',
        detail:
          'Accanto alle ceramiche, il museo documenta le campagne napoleoniche del 1813 che toccarono la città e i reperti archeologici della valle del Bóbr.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Nuova sede principale in Via Zgorzelecka 28/29 (Palazzo Pückler) e sezione storica in centro (ul. Kutuzowa 14) a pochi minuti dal Rynek.',
      publicTransport: 'Stazione ferroviaria Bolesławiec a circa 10–15 minuti a piedi.',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica con chiusura settimanale il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso con riduzioni; possibili attività di pittura su biscotto ceramico su prenotazione. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.boleslawiec.pl',
      accessibility: 'Il rinnovato Palazzo Pückler è dotato di ascensori e percorsi espositivi privi di barriere architettoniche.',
      tips: 'Visitare la città a metà agosto durante la celebre Festa della Ceramica di Bolesławiec, quando l’intera piazza del mercato si trasforma in una grande mostra-mercato all’aperto.',
      practicalSummary:
        'Il Museo della Ceramica apre generalmente dal martedì alla domenica con chiusura il lunedì. La nuova sede principale nel Palazzo Pückler offre buona accessibilità alle persone con mobilità ridotta; orari stagionali, giorni a ingresso gratuito ed eventuali laboratori creativi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il grès di Bolesławiec viene cotto a temperature attorno ai 1.250 °C risultando privo di pori, resistente al forno e alla lavastoviglie pur mantenendo ogni pezzo dipinto a mano con piccoli timbri.',
      'Durante la ritirata del 1813 morì proprio a Bolesławiec il maresciallo russo Michail Kutuzov, il celebre avversario di Napoleone nella campagna di Russia.'
    ],
    nearbyPlaceIds: ['bolesl-boleslawiec-piazza-del-mercato', 'bolesl-boleslawiec-basilica-dell-assunzione', 'bolesl-boleslawiec-castello']
  },
  {
    id: 'bolesl-boleslawiec-piazza-del-mercato',
    cityId: 'boleslawiec-legnica',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Bolesławiec: piazza del mercato',
    namePl: 'Rynek',
    zone: 'Bolesławiec e Legnica',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.2631,
    lon: 15.5658,
    description: {
      presentation:
        'Raccolta e vivace attorno all’imponente blocco del Municipio storico, la Piazza del Mercato (Rynek) di Bolesławiec è un elegante salotto urbano che combina proporzioni medievali e facciate barocche, rococò e neoclassiche accuratamente restaurate. Al centro svetta il Ratusz con la sua alta torre ottagonale dal coronamento a bulbo e la preziosa Sala dei Matrimoni tardogotica coperta da splendide volte a costoloni staccate dall’architetto Wendel Roskopf nel Cinquecento. Tutt’intorno si dispongono le schiere di case mercantili con frontoni sagomati color pastello, portali scolpiti in arenaria locale e caffè all’aperto punteggiati da fioriere decorative dipinte nei motivi tradizionali della ceramica cittadina. A pochi passi dal perimetro si incontrano inoltre le tracce dell’antica cinta fortificata e i negozi delle celebri manifatture ceramiche che attirano collezionisti da ogni continente.',
      historicalContext:
        'Tracciata nella seconda metà del XIII secolo con la fondazione della città ducale di Bunzlau / Bolesławiec attribuita ai duchi Piast slesiani (in particolare Boleslao il Lungo o Enrico il Barbuto), la piazza divenne subito fulcro del commercio di ceramiche, tele e legname lungo la Via Regia fra Lipsia, Görlitz e Breslavia. Ricostruito in forme rinascimentali da Wendel Roskopf tra il 1525 e il 1535 dopo i gravi incendi tardomedievali, l’isolato centrale fu poi ingentilito nel XVIII secolo in chiave barocca. Gravemente danneggiata negli scontri dell’inverno 1945, la cortina di case attorno al Rynek è stata fedelmente riedificata e riqualificata negli anni Cinquanta e Novecento recuperando l’identità storica.',
      artAndArchitecture:
        'Quadrilatero mercantile medievale dominato dal Municipio rinascimentale-barocco di Wendel Roskopf, circondato da frontoni barocchi ricostruiti con portali storici autentici.',
      visitExperience:
        'Passeggiata gradevole e pianeggiante fra negozi di ceramiche dipinte a mano, fontane e pasticcerie, a cinque minuti a piedi dal viadotto ferroviario storico sul Bóbr.'
    },
    highlights: [
      {
        title: 'Municipio storico e Sala di Wendel Roskopf',
        detail:
          'L’edificio comunale centrale conserva al piano nobile le celebri volte rinascimentali a nervature intrecciate (1525–1535) opera del grande maestro di Görlitz Wendel Roskopf, affiancate dall’alta torre campanaria.'
      },
      {
        title: 'Casa sotto l’Aquila e portali barocchi',
        detail:
          'Le facciate lungo i quattro fronti alternano timpani curvilinei settecenteschi e portali in arenaria salvati dalle distruzioni belliche. Molte panchine e vasi urbani riprendono il motivo blu cobalto di Bolesławiec.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti',
      locationAndAccess: 'Cuore pedonale di Bolesławiec, circa 10 minuti a piedi dalla stazione ferroviaria.',
      publicTransport: 'Fermate autobus urbani ed extraurbani sul vicino anello dei Planty a 200 metri.',
      openingHoursNote: 'Spazio pubblico accessibile 24 ore su 24; negozi di ceramica e uffici turistici seguono normali orari commerciali.',
      ticketsNote: 'Visita alla piazza completamente gratuita.',
      officialSite: 'https://boleslawiec.eu',
      accessibility: 'Superficie pedonale pianeggiante in lastre regolari priva di barriere principali.',
      tips: 'Proseguire per poche centinaia di metri verso ovest fino al monumentale Viadotto ferroviario in pietra arenaria sul fiume Bóbr (1846), lungo 490 metri e illuminato la sera.',
      practicalSummary:
        'Il Rynek di Bolesławiec è aperto liberamente tutto l’anno senza biglietti né barriere architettoniche principali. L’ingresso interno alle sale storiche del Municipio segue gli orari degli uffici comunali e delle cerimonie civili; programmi della Festa della Ceramica ed eventi estivi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A Bolesławiec nacque nel 1597 Martin Opitz, celebre poeta e teorico della letteratura tedesca barocca, ricordato da targhe nel centro cittadino.',
      'Il grande Viadotto ferroviario in pietra sopra il Bóbr ai margini del centro è lungo quasi mezzo chilometro ed è uno dei ponti ferroviari in muratura più lunghi d’Europa ancora in servizio.'
    ],
    nearbyPlaceIds: ['bolesl-boleslawiec-basilica-dell-assunzione', 'bolesl-boleslawiec-museo-della-ceramica', 'bolesl-boleslawiec-castello']
  },
  {
    id: 'bolesl-boleslawiec-basilica-dell-assunzione',
    cityId: 'boleslawiec-legnica',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Bolesławiec: Basilica dell’Assunzione',
    namePl: 'Bazylika Wniebowzięcia NMP',
    zone: 'Bolesławiec e Legnica',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 51.2636,
    lon: 15.5682,
    description: {
      presentation:
        'A pochi passi dall’angolo nord-orientale del Rynek, la Basilica dell’Assunzione della Beata Vergine Maria e San Nicola domina il profilo storico di Bolesławiec con la massa austera delle pareti gotiche in arenaria e la robusta torre occidentale coronata da lanterna barocca. L’esterno rivela le forme medievali tre-quattrocentesche con grandi finestre ogivali e contrafforti, mentre all’interno si apre un fastoso apparato decorativo barocco di scuola boemo-slesiana realizzato tra la fine del Seicento e la metà del Settecento. Di straordinaria qualità sono l’imponente altare maggiore costruito attorno al 1725 su progetto del celebre scultore legnicense Georg Leonard Weber, affollato da statue dinamiche di santi e angeli attorno all’immagine dell’Assunta, le ricche cappelle laterali dei Rosari e della Croce, il pulpito scolpito e i grandi stalli lignei. Dal 2012 la chiesa è elevata al rango di Basilica Minore e santuario mariano cittadino.',
      historicalContext:
        'La prima chiesa parrocchiale in pietra di Bolesławiec sorse già nel XIII secolo, ma l’attuale grande edificio gotico a sala fu edificato tra il XIV secolo e la fine del Quattrocento dopo le devastazioni delle guerre hussite del 1429. Divenuta tempio luterano nel 1524 durante la Riforma, tornò al culto cattolico nel 1650 in seguito alla Guerra dei Trent’anni: seguì allora un profondo rinnovamento barocco affidato ai maestri dell’ordine cistercense di Krzeszów e alla bottega di Georg Leonard Weber di Świdnica. Risparmiata dalle distruzioni più gravi nel 1945 rispetto ad altri quartieri, conserva intatti gli arredi settecenteschi ed è santuario della venerata Madonna di Bolesławiec.',
      artAndArchitecture:
        'Chiesa gotica tardomedievale in conci d’arenaria a tre navate con volte a stella e crociere, trasformata internamente nel Settecento in un luminoso santuario barocco.',
      visitExperience:
        'Spazio sacro silenzioso e di forte impatto artistico nel cuore cittadino, facilmente visitabile in abbinamento al Municipio e ai viali sulle mura.'
    },
    highlights: [
      {
        title: 'Altare maggiore barocco di Georg Leonard Weber',
        detail:
          'L’imponente macchina lignea settecentesca unisce colonne scanalate dorate, grandi sculture dei santi patroni di Slesia e Boemia e la tela dell’Assunzione della Vergine al culmine del presbiterio.'
      },
      {
        title: 'Cappella della Madonna di Bolesławiec e volte gotiche',
        detail:
          'Nelle navate laterali si ammirano pale seicentesche, il fonte battesimale storico e le volte costolonate in pietra rimaste dal cantiere quattrocentesco.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti',
      locationAndAccess: 'Plac Zamkowy / Ulica Kościelna 3, due minuti a piedi a est del Rynek di Bolesławiec.',
      publicTransport: 'Stazione ferroviaria Bolesławiec a 12 minuti a piedi.',
      openingHoursNote: 'Aperta quotidianamente; evitare la visita turistica degli interni durante le messe e le confessioni. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito.',
      officialSite: 'https://bazylika.boleslawiec.pl',
      accessibility: 'Accesso quasi a livello dal sagrato e navate interne ampie e regolari.',
      tips: 'Osservare sul fianco meridionale esterno gli antichi epitaffi barocchi e rinascimentali in pietra arenaria scolpita.',
      practicalSummary:
        'La Basilica dell’Assunzione di Bolesławiec è aperta tutti i giorni con ingresso gratuito al di fuori delle celebrazioni liturgiche. Situata a due minuti dalla piazza principale, risulta agevole anche per chi ha mobilità ridotta. Gli orari delle messe ed eventuali concerti sacri vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il grande scultore Georg Leonard Weber, autore dell’altare maggiore di Bolesławiec, era un artista di primissimo piano attivo nei principali santuari della Slesia e nella stessa abbazia di Krzeszów.',
      'Proprio nei pressi del sagrato si trovano i resti meglio conservati della cinta muraria medievale cittadina in blocchi di arenaria e basalto.'
    ],
    nearbyPlaceIds: ['bolesl-boleslawiec-piazza-del-mercato', 'bolesl-boleslawiec-castello', 'bolesl-boleslawiec-museo-della-ceramica']
  },
  {
    id: 'bolesl-boleslawiec-castello',
    cityId: 'boleslawiec-legnica',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Bolesławiec: Castello',
    namePl: 'Zamek',
    zone: 'Bolesławiec e Legnica',
    type: 'castello',
    stars: 1,
    categories: ['storico'],
    lat: 51.2633,
    lon: 15.5612,
    description: {
      presentation:
        'Situato sull’orlo occidentale dell’antica città murata lungo il terrazzo che domina la valle del fiume Bóbr (zona di Plac Zamkowy e dei giardini presso Ulica Podgórna), il sito dello storico Castello di Bolesławiec (Zamek w Bolesławcu) richiama le origini ducali medievali del centro urbano, pur non conservando oggi l’imponente fortezza medievale in elevato. Distrutto infatti durante le guerre napoleoniche nel 1813 dopo secoli di trasformazioni, dell’antico complesso restano leggibili l’impianto topografico della collina fortificata, brevi tratti basamentali delle mura urbane contigue ai bastioni e l’edificio ottocentesco poi sorto sull’area del maniero, mentre l’itinerario storico cittadino collega questo punto alle vicinissime fortificazioni medievali lungo i viali dei Planty. La memoria castellana di Bolesławiec prosegue inoltre nei dintorni immediati della contea con lo scenografico Castello di Kliczków (a circa dodici chilometri nella foresta Bory Dolnośląskie), tappa classica abbinata alla visita della città.',
      historicalContext:
        'La prima roccaforte dei Piast sulla riva alta del Bóbr risale già alla fine del XII secolo e funse da residenza temporanea dei duchi di Slesia e poi di Świdnica-Jawor, conferendo alla città il nome stesso di Bolesławiec ("città di Boleslao"). Gravemente danneggiato durante le guerre hussite (1429) e la Guerra dei Trent’anni, il castello perse progressivamente funzione militare e nel maggio–agosto 1813, quando l’area divenne teatro di aspri scontri tra l’esercito di Napoleone e le forze russo-prussiane, le rovine furono fatte saltare o demolite dalle truppe francesi in ritirata. Sul sedime storico fu costruito nell’Ottocento un edificio scolastico e ginnasiale, lasciando ai giardini circostanti il ricordo toponomastico di Plac Zamkowy.',
      artAndArchitecture:
        'Area storico-archeologica dell’antico castrum ducale sul margine occidentale della cinta muraria medievale in arenaria e ciottoli fluviali.',
      visitExperience:
        'Passeggiata tranquilla lungo il bastione occidentale dei Planty fino al viadotto sul Bóbr, ideale per contestualizzare l’urbanistica difensiva medievale della città.'
    },
    highlights: [
      {
        title: 'Terrazza di Plac Zamkowy e cinta muraria medievale',
        detail:
          'Lungo il bordo occidentale del centro antico corrono ancora tratti restaurati delle mura trecentesche con torrette semicircolari (basteje) e giardini panoramici affacciati verso il fiume.'
      },
      {
        title: 'Connessione storica con il Castello di Kliczków nella foresta',
        detail:
          'A soli quindici minuti d’auto nel territorio di Bolesławiec sorge il grandioso Castello neorinascimentale di Kliczków sul fiume Kwisa, ottimamente conservato e visitabile.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti per il sito storico e le mura cittadine',
      locationAndAccess: 'Area di Plac Zamkowy e Ulica Kubika sul margine ovest del centro storico di Bolesławiec, cinque minuti dal Rynek.',
      publicTransport: 'Stazione ferroviaria Bolesławiec a circa 15 minuti a piedi.',
      openingHoursNote: 'L’area pubblica attorno a Plac Zamkowy e ai viali delle mura è sempre accessibile; verificare sul sito ufficiale eventuali visite guidate tematiche o l’accesso al vicino Castello di Kliczków.',
      ticketsNote: 'Visita all’area urbana delle mura gratuita.',
      officialSite: 'https://boleslawiec.eu',
      accessibility: 'I viali dei Planty e la piazza circostante presentano marciapiedi regolari con pendenza moderata.',
      tips: 'Proseguire da Plac Zamkowy verso il belvedere sul Viadotto ferroviario sul Bóbr e, avendo un mezzo proprio, aggiungere una deviazione al Castello di Kliczków.',
      practicalSummary:
        'L’area dell’antico Castello di Bolesławiec presso Plac Zamkowy è un quartiere storico all’aperto liberamente accessibile 24 ore su 24 senza biglietto. Poiché la fortezza medievale originaria non esiste più in elevato dal 1813, si consiglia di verificare sul sito ufficiale i percorsi guidati sulle fortificazioni cittadine o gli orari del vicino Castello di Kliczków.'
    },
    curiosities: [
      'Durante la ritirata del 1813 lo stesso Napoleone Bonaparte attraversò ripetutamente Bolesławiec e osservò i combattimenti sulle sponde del fiume Bóbr.',
      'In città si usa talvolta indicare il grande Castello di Kliczków nei boschi di Osiecznica come il "castello" turistico più visitato dell’intero comprensorio di Bolesławiec.'
    ],
    nearbyPlaceIds: ['bolesl-boleslawiec-piazza-del-mercato', 'bolesl-boleslawiec-basilica-dell-assunzione', 'bolesl-boleslawiec-museo-della-ceramica']
  },
  {
    id: 'bolesl-legnica-castello-dei-piast',
    cityId: 'boleslawiec-legnica',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Legnica: Castello dei Piast',
    namePl: 'Zamek Piastowski',
    zone: 'Bolesławiec e Legnica',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.2058,
    lon: 16.1628,
    description: {
      presentation:
        'Nel cuore storico di Legnica sorge una delle più antiche fortezze in muratura di tutta la Polonia: il monumentale Castello dei Piast (Zamek Piastowski), residenza principale per secoli della più longeva branca della prima dinastia regnante polacca. Il vasto complesso circondato dai resti delle mura e dal verde dei viali cittadini si distingue subito per le due altissime torri in mattoni rossi di epoca tardomedievale — la Torre di San Pietro a pianta ottagonale e la robusta Torre di Santa Edvige —, unite da lunghe ali ricostruite e dal prezioso portale rinascimentale cinquecentesco in arenaria decorato con i ritratti in medaglione dei duchi Federico II e della moglie Sofia Hohenzollern. All’interno del cortile d’onore, un elegante padiglione vetrato protegge i resti archeologici originali della rarissima cappella romanica a pianta dodecagonale del XII secolo dedicata ai Santi Benedetto e Lorenzo, mentre le sale ristrutturate accolgono oggi istituzioni scolastiche e il museo castellano accessibile con percorso guidato sulle torri.',
      historicalContext:
        'Già sede di un castello ligneo nel X–XI secolo presso l’isola della Kaczawa, Legnica vide attorno al 1170–1200 il duca Boleslao I l’Alto e poi il figlio Enrico I il Barbuto innalzare il primo vero castello principesco in mattoni dell’odierna Polonia — tra i primissimi esempi di architettura romanica laterizia a nord delle Alpi. Nel 1241 da qui partì Enrico II il Pio per affrontare l’invasione mongola nella storica battaglia di Legnickie Pole. Trasformato in lussuosa corte rinascimentale nel Cinquecento sotto Federico II (che vi accolse anche la cappella riformata) e rimasto sede dei Piast slesiani fino alla morte dell’ultimo rampollo Giorgio Guglielmo nel 1675, fu poi residenza amministrativa prussiana. Danneggiato da un incendio nel 1945, fu ricostruito negli anni Sessanta restituendo leggibilità alle due torri e alla cappella romanica.',
      artAndArchitecture:
        'Complesso castellano stratificato: nucleo romanico laterizio di fine XII secolo (Palatium e cappella centrale), torri gotiche trecentesche, ingresso rinascimentale del 1533 di Georg di Amberg e ricostruzione neogotica ottocentesca.',
      visitExperience:
        'La visita guidata combina l’esposizione nella cappella romanica sotterranea e la salita panoramica sulle torri di San Pietro o di Santa Edvige con vista su tutto il centro di Legnica.'
    },
    highlights: [
      {
        title: 'Padiglione della Cappella Romanica dei SS. Benedetto e Lorenzo',
        detail:
          'Sotto una copertura protettiva moderna nel cortile sono visibili le autentiche murature in mattoni e arenaria della cappella ducale del 1220 circa, fondata da Santa Edvige ed Enrico il Barbuto.'
      },
      {
        title: 'Portale rinascimentale e Torri di S. Pietro e S. Edvige',
        detail:
          'Il portale d’ingresso principale del 1533 è tra i primi monumenti rinascimentali slesiani fuori da Breslavia, mentre le due alte torri laterizie offrono ampie vedute sulla cattedrale e sui tetti della città.'
      },
      {
        title: 'Leggenda della stanza verde nella Torre di Santa Edvige',
        detail:
          'Secondo la tradizione storica, al piano superiore della torre di Santa Edvige la duchessa si ritirava in preghiera; la sala conserva ancora tracce pittoriche tre-quattrocentesche restaurate.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa (con visita al cortile, padiglione romanico e torre)',
      locationAndAccess: 'Plac Zamkowy 1 nel centro di Legnica, a cinque minuti a piedi a nord della Piazza del Mercato.',
      publicTransport: 'Stazione ferroviaria Legnica a soli 5–7 minuti a piedi lungo Ulica Dworcowa e Zamkowa.',
      openingHoursNote: 'Il cortile d’onore esterno è visitabile quotidianamente in orario diurno; la cappella romanica e le torri si visitano tramite il Museo del Rame con turni programmati. Verificare sul sito ufficiale.',
      ticketsNote: 'Cortile gratuito; biglietto museale per accedere al padiglione della cappella romanica e salire sulle torri. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum-miedzi.art.pl',
      accessibility: 'Il cortile pavimentato è accessibile, ma la salita alle torri storiche e i resti archeologici presentano scale ripide e strette.',
      tips: 'Organizzare la visita alle torri e alla cappella direttamente alla biglietteria del vicino Museo del Rame o nell’info-point del cortile del castello.',
      practicalSummary:
        'Il cortile del Castello dei Piast di Legnica è aperto al pubblico tutti i giorni con ingresso gratuito, mentre l’accesso al padiglione della cappella romanica e alle torri panoramiche avviene con biglietto e turni gestiti dal Museo del Rame. La salita sulle torri presenta numerose scale non adatte a persone con mobilità ridotta. Orari e prenotazioni vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il Palatium romanico del Castello di Legnica, risalente alla fine del XII secolo, è considerato dagli archeologi la più antica residenza principesca in mattoni cotti conservata sul territorio dell’odierna Polonia.',
      'Con la morte a soli quindici anni del duca Giorgio Guglielmo di Legnica-Brzeg nel 1675 si estinse ufficialmente la linea dinastica maschile dei Piast, che aveva guidato la storia polacca sin dal X secolo.'
    ],
    nearbyPlaceIds: ['bolesl-legnica-museo-del-rame', 'bolesl-legnica-cattedrale-dei-santi-pietro-e-pao', 'bolesl-legnica-piazza-del-mercato']
  },
  {
    id: 'bolesl-legnica-cattedrale-dei-santi-pietro-e-pao',
    cityId: 'boleslawiec-legnica',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Legnica: Cattedrale dei Santi Pietro e Paolo',
    namePl: 'Katedra św. Piotra i Pawła',
    zone: 'Bolesławiec e Legnica',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 51.2058,
    lon: 16.1628,
    description: {
      presentation:
        'Affacciata sull’estremità meridionale del centro antico su Plac Katedralny, la Cattedrale dei Santi Pietro e Paolo è la chiesa cattolica principale di Legnica e uno dei monumenti gotici più imponenti della Bassa Slesia. Costruita interamente in mattoni rossi secondo il modello delle grandi chiese a sala slesiane con alte coperture spioventi e rivestita all’esterno alla fine dell’Ottocento di ricchi dettagli neogotici in laterizio, svetta con la sua torre meridionale alta settantacinque metri ben visibile da tutta la pianura del fiume Kaczawa. Oltre alla solennità dell’ampio spazio interno a tre navate scandite da alti pilastri ottagonali e volte a stella, l’edificio custodisce tesori d’arte medievali e barocchi di prim’ordine: fra tutti il celebre fonte battesimale trecentesco in bronzo fuso sorretto dai simboli dei quattro Evangelisti, il grandioso pulpito rinascimentale in arenaria policroma del 1588 scolpito da Caspar Berger, la preziosa pala della "Morte della Vergine" del Quattrocento e numerosi altari laterali e vetrate storiche.',
      historicalContext:
        'La prima chiesa in pietra sul luogo sorse attorno al 1208, ma nel 1333 — sotto impulso della ricca borghesia cittadina — fu avviato il cantiere della grandiosa basilica gotica a tre navate protrattosi fino al 1386 sotto maestri muratori di alta scuola slesiana, fra cui Klaus Parlirer. Divenuta chiesa evangelica con la Riforma nel 1524 e riappropriatasi della guida cittadina per oltre quattro secoli, fu sottoposta tra il 1892 e il 1894 a un vasto restauro storicista da parte di Johannes Otzen, che aggiunse l’alta torre cuspidata di sud-ovest e le facciate neogotiche mantenendo intatto il cuore gotico delle navate e i portali trecenteschi in pietra. Dal 1992, con la creazione della nuova diocesi, l’antica chiesa parrocchiale è stata elevata al rango di Cattedrale di Legnica.',
      artAndArchitecture:
        'Chiesa gotica a sala del XIV secolo in mattoni rossi (con portale occidentale figurato del 1370 circa e portale nord con l’Epifania), rivestita esternamente in forme neogotiche ottoniane nel 1894.',
      visitExperience:
        'Visita di grande respiro artistico nel centro di Legnica; imperdibili i portali gotici scolpiti esterni sul lato nord e ovest e il grande pulpito rinascimentale interno.'
    },
    highlights: [
      {
        title: 'Portali gotici scolpiti (XIV secolo)',
        detail:
          'Il portale settentrionale e quello occidentale mostrano straordinari rilievi gotici in arenaria con l’Adorazione dei Magi e le Vergini sagge e stolte, tra le più pregevoli sculture medievali della Bassa Slesia.'
      },
      {
        title: 'Pulpito rinascimentale di Caspar Berger e fonte battesimale in bronzo',
        detail:
          'Scolpito nel 1586–1588 dallo scultore legnicense Caspar Berger, il pulpito raffigura scene bibliche in vivido rilievo policromo; poco distante il rarissimo fonte in bronzo fuso risale alla metà del Duecento o Trecento.'
      },
      {
        title: 'Cappella della Maddalena e trittico tardogotico',
        detail:
          'Le cappelle lungo le navate laterali conservano pale gotiche della cerchia slesiana, epitaffi patrizi e il grande altare maggiore neogotico in armonia con l’organo monumentale.'
      }
    ],
    practical: {
      recommendedTime: '35–45 minuti',
      locationAndAccess: 'Plac Katedralny 6 nel cuore di Legnica, a due minuti a piedi a sud del Rynek storico.',
      publicTransport: 'Stazione ferroviaria Legnica a circa dieci minuti a piedi attraverso il centro.',
      openingHoursNote: 'Aperta tutti i giorni durante le ore diurne; la visita artistica si sospende durante le funzioni liturgiche. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito (eventuale tariffa separata solo per accessi guidati organizzati al campanile panoramico quando attivo).',
      officialSite: 'https://katedra.legnica.pl',
      accessibility: 'Accesso quasi pianeggiante dal sagrato principale e pavimentazione piana tra le navate.',
      tips: 'Fare prima il giro completo esterno dell’edificio per ammirare da vicino i due portali trecenteschi in pietra incorniciati dal mattonato rosso.',
      practicalSummary:
        'La Cattedrale di Legnica è aperta quotidianamente con ingresso gratuito al di fuori degli orari delle messe. Il sagrato centrale si raggiunge in pochi passi dal Rynek e consente una visita agevole anche a chi ha difficoltà motorie. Orari liturgici e disponibilità delle salite alla torre vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il grande fonte battesimale in bronzo è poggiato su quattro figure in abiti medievali che, secondo la tradizione locale, rappresenterebbero i quattro continenti o i fiumi del Paradiso terrestre.',
      'Nel 1997 Papa Giovanni Paolo II celebrò solennemente davanti alla comunità diocesana di Legnica incoronando in questa cattedrale la venerata immagine della Madonna delle Grazie di Krzeszów.'
    ],
    nearbyPlaceIds: ['bolesl-legnica-piazza-del-mercato', 'bolesl-legnica-chiesa-di-santa-maria', 'bolesl-legnica-castello-dei-piast']
  },
  {
    id: 'bolesl-legnica-chiesa-di-santa-maria',
    cityId: 'boleslawiec-legnica',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Legnica: Chiesa di Santa Maria',
    namePl: 'Kościół Mariacki',
    zone: 'Bolesławiec e Legnica',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 51.2058,
    lon: 16.1628,
    description: {
      presentation:
        'Situata sul margine orientale del centro antico su Plac Mariacki, la Chiesa evangelico-augustana della Beata Vergine Maria (Kościół Mariacki) custodisce uno dei più affascinanti interni storici dell’intera Bassa Slesia. Edificata in mattoni rossi su impianto basilicale gotico a tre navate con slanciate torri gemelle sulla facciata occidentale, l’aula sorprende per l’armonia luminosa delle vaste tribune lignee a due ordini — le celebri "empore" protestanti settecentesche affrescate con medaglioni biblici — e per la straordinaria serie di oltre venti grandi vetrate istoriate d’inizio Novecento che illuminano le navate di colori smeraldini e rubino. Di grandissimo valore sono anche l’altare maggiore barocco con pala della Crocifissione, il monumentale organo a canne con cassa dorata e le antiche lapidi nobiliari e borghesi dei secoli XVI e XVII, che documentano la lunga tradizione della comunità riformata legnicense fin dal Cinquecento.',
      historicalContext:
        'La fondazione della prima chiesa mariana sull’area risale tradizionalmente al 1192 per iniziativa di Boleslao I l’Alto, legandosi poi al ricordo dell’ultima sosta in preghiera di Enrico II il Pio prima di marciare contro i Mongoli nel 1241. L’edificio gotico trecentesco in muratura fu ampliato a metà del XV secolo e divenne nel 1524 il primo tempio riformato (evangelico-luterano) della città. Dopo il devastante incendio provocato da un fulmine nel 1822, la chiesa fu ristrutturata internamente tra il 1824 e il 1829 secondo un armonioso gusto neogotico-classicista con grandi tribune per i fedeli e fu poi completata all’inizio del Novecento con l’inserimento delle famose vetrate narrative realizzate dai migliori laboratori di Breslavia e Berlino. Oggi è una delle chiese protestanti attive più importanti della regione e sede di apprezzati concerti d’organo.',
      artAndArchitecture:
        'Basilica gotica in laterizio rosso a tre navate con doppio ordine interno di gallerie lignee ottocentesche (empory), soffitto a cassettoni dipinto e ciclo completo di vetrate storiche Jugendstil-storiciste.',
      visitExperience:
        'Ambiente silenzioso, accogliente e sorprendentemente intimo grazie al calore del legno delle gallerie e ai riflessi colorati delle grandi vetrate.'
    },
    highlights: [
      {
        title: 'Ciclo delle vetrate artistiche d’inizio Novecento',
        detail:
          'Diciannove grandi finestre policrome narrano l’Antico e il Nuovo Testamento, la storia della Riforma in Slesia e la battaglia di Legnica del 1241 con straordinaria finezza di disegno.'
      },
      {
        title: 'Tribune lignee (empory) e grande organo storico',
        detail:
          'Le caratteristiche balconate su due piani in legno dipinto accrescevano la capienza della chiesa evangelica, creando un colpo d’occhio unico verso la maestosa cassa dell’organo Schlag & Söhne del 1914.'
      }
    ],
    practical: {
      recommendedTime: '30 minuti',
      locationAndAccess: 'Plac Mariacki 1, sul lato orientale del centro storico di Legnica a pochi minuti dal Castello e dal Rynek.',
      publicTransport: 'Stazione ferroviaria Legnica a circa 8 minuti a piedi.',
      openingHoursNote: 'In quanto chiesa parrocchiale evangelica con comunità numericamente raccolta, gli orari di apertura turistica al di fuori del culto domenicale possono essere limitati a specifiche fasce stagionali o su richiesta in ufficio parrocchiale. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito (eventuale contributo libero per la manutenzione).',
      officialSite: 'https://legnica.luteranie.pl',
      accessibility: 'Ingresso al pianterreno con accesso piano alla navata centrale; le tribune superiori sono raggiungibili solo per scale.',
      tips: 'Verificare in anticipo sul sito parrocchiale gli orari di apertura al pubblico durante i giorni feriali o in occasione dei concerti estivi d’organo.',
      practicalSummary:
        'La Chiesa di Santa Maria di Legnica è visitabile durante le funzioni domenicali e negli orari di apertura estiva o concordati presso l’ufficio parrocchiale adiacente. Non è previsto alcun biglietto d’ingresso e la navata al piano terra è ben accessibile. Orari esatti e calendario dei concerti vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Tra le vetrate figurate compaiono ritratti insoliti per una chiesa slesiana: accanto agli episodi biblici appaiono Lutero, Melantone e il duca Enrico II il Pio caduto nel 1241.',
      'Il grande organo della ditta slesiana Schlag & Söhne di Świdnica conta oltre tremila canne e conserva ancora la sua timbrica romantica originaria.'
    ],
    nearbyPlaceIds: ['bolesl-legnica-castello-dei-piast', 'bolesl-legnica-piazza-del-mercato', 'bolesl-legnica-mausoleo-dei-piast']
  },
  {
    id: 'bolesl-legnica-mausoleo-dei-piast',
    cityId: 'boleslawiec-legnica',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Legnica: Mausoleo dei Piast',
    namePl: 'Mauzoleum Piastów',
    zone: 'Bolesławiec e Legnica',
    type: 'chiesa',
    stars: 2,
    categories: ['storico', 'religioso'],
    lat: 51.2092,
    lon: 16.159,
    description: {
      presentation:
        'Annesso al fianco meridionale della Chiesa di San Giovanni Battista nel centro storico di Legnica, poco a ovest della Piazza del Mercato, il Mausoleo dei Piast (Mauzoleum Piastów Śląskich) è la prima grande tomba dinastica di stile barocco sorta in Slesia e l’estremo sacrario degli ultimi principi della prima dinastia regnante della Polonia. L’edificio, progettato all’esterno con sobrio nitore barocco a cupola ottagonale e lanterna rivestita in rame, racchiude al suo interno un sacrario principesco di rara solennità artistica. Nelle nicchie e sotto la maestosa cupola affrescata con l’apoteosi della stirpe dei Piast riposano in preziosi sarcofagi di rame e stagno cesellato gli ultimi sovrani del ducato di Legnica e Brzeg — il duca Cristiano, la moglie Luisa di Anhalt e il quindicenne Giorgio Guglielmo — circondati da sculture marmoree in alabastro bianco raffiguranti la famiglia ducale in preghiera.',
      historicalContext:
        'Nel 1675 la morte improvvisa del giovanissimo duca Giorgio Guglielmo segnò la fine della linea maschile dei Piast slesiani dopo settecento anni di storia. La madre vedova, la principessa Luisa di Anhalt-Dessau, decise allora di trasformare l’antico presbiterio gotico dell’ex chiesa francescana (poi affidata ai gesuiti) nel grandioso mausoleo dinastico eretto tra il 1677 e il 1679 dall’architetto ticinese-italiano Carlo Rossi. Gli affreschi della cupola furono eseguiti da Matthias Rauchmiller e collaboratori con un programma iconografico che celebrava l’antica origine polacca dei Piast dai tempi di Piast il Carradore fino al Seicento. Nel 1714 la chiesa contigua fu ricostruita dai Gesuiti nell’attuale grandiosa forma barocca mantenendo intatto il mausoleo adiacente.',
      artAndArchitecture:
        'Cappella sepolcrale barocca a pianta centrale ottagonale (1679) con rivestimenti in marmo scuro e rosso, cupola affrescata e cinque monumentali sarcofagi metallici sormontati da statue principesche in alabastro.',
      visitExperience:
        'Uno degli spazi più raccolti e artisticamente elevati di Legnica, visitabile accedendo attraverso la contigua Chiesa barocca di San Giovanni Battista.'
    },
    highlights: [
      {
        title: 'Sarcofagi in rame e statue in alabastro di Rauchmiller',
        detail:
          'Al centro e lungo le nicchie marmoree sorgono le casse metalliche finemente sbalzate e le quattro statue a grandezza naturale di Cristiano, Luisa, Carlotta e Giorgio Guglielmo scolpite nel candido alabastro.'
      },
      {
        title: 'Affresco della cupola con i duchi Piast',
        detail:
          'Sul tamburo e nella calotta della cupola sono dipinti gli avi leggendari e storici della stirpe polacca — da Ziemomysł e Mieszko I fino a Boleslao il Coraggioso — che accolgono in gloria gli ultimi discendenti.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti',
      locationAndAccess: 'Via Ojców Zbigniewa i Michała 1 (già Plac Katedralny / św. Jana), a due minuti a ovest della Piazza del Mercato di Legnica.',
      publicTransport: 'Stazione ferroviaria Legnica a circa 12 minuti a piedi attraversando il centro.',
      openingHoursNote: 'Aperto solitamente da martedì a sabato (e spesso la domenica pomeriggio con accesso dal santuario o tramite il Museo del Rame). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto gestito dal Museo del Rame di Legnica o tramite la parrocchia custode. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum-miedzi.art.pl',
      accessibility: 'Il passaggio tra la chiesa di San Giovanni e la cappella mausoleo presenta alcuni gradini storici in pietra.',
      tips: 'Controllare sempre gli orari di apertura del Mausoleo presso l’adiacente Museo del Rame (distante appena cinquanta metri) perché l’ingresso è spesso coordinato dal personale museale.',
      practicalSummary:
        'Il Mausoleo dei Piast è visitabile nella maggior parte dei giorni della settimana con accesso coordinato insieme alla Chiesa di San Giovanni Battista e al Museo del Rame di Legnica. Il piccolo ingresso storico presenta alcuni gradini. Orari esatti di apertura, giorni di chiusura e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A dispetto delle forti pressioni imperiali asburgiche durante la Controriforma, la principessa Luisa riuscì a ottenere il consenso per realizzare l’imponente mausoleo protestante-dinastico proprio prima che i gesuiti prendessero possesso della chiesa adiacente.',
      'Le analisi storico-artistiche attribuiscono il raffinatissimo ciclo plastico in alabastro a Matthias Rauchmiller, considerato uno dei grandi maestri barocchi tra Vienna e la Slesia.'
    ],
    nearbyPlaceIds: ['bolesl-legnica-museo-del-rame', 'bolesl-legnica-piazza-del-mercato', 'bolesl-legnica-cattedrale-dei-santi-pietro-e-pao']
  },
  {
    id: 'bolesl-legnica-piazza-del-mercato',
    cityId: 'boleslawiec-legnica',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Legnica: piazza del mercato',
    namePl: 'Rynek',
    zone: 'Bolesławiec e Legnica',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.2058,
    lon: 16.1628,
    description: {
      presentation:
        'Spaziosa, animata e ricca di contrasti architettonici tra Rinascimento, Barocco e ricostruzioni contemporanee, la Piazza del Mercato (Rynek) di Legnica conserva nell’isolato centrale uno dei complessi storici più originali della Bassa Slesia. Al centro si erge il Vecchio Municipio (Stary Ratusz) costruito a metà Settecento in eleganti linee tardo-barocche (oggi sede storica del Teatro Helena Modrzejewska), affiancato direttamente dalla celebre schiera policroma delle cosiddette "Case delle Aringhe" (Kamieniczki Śledziowe): otto strette casette cinquecentesche di mercanti e pescivendoli caratterizzate da preziosi graffiti rinascimentali bianchi e neri sulle facciate, timpani a gradoni e portici ad arco al pianterreno. Sul lato meridionale della piazza sorge il grandioso Nuovo Municipio (Nowy Ratusz) neorinascimentale del 1905, mentre fontane con statue mitologiche di Nettuno e della Sirena punteggiano lo spazio pedonale collegando rapidamente la Cattedrale al Castello dei Piast.',
      historicalContext:
        'Il Rynek fu tracciato intorno al 1252 con la fondazione urbana di Legnica secondo il diritto di Magdeburgo, raccogliendo al centro le botteghe dei drappieri, i banchi del pane e il primo municipio gotico. Nel XVI secolo l’espansione mercantile portò al rifacimento rinascimentale delle strette "Case delle Aringhe" addossate ai banchi del mercato (sulle quali fu dipinta nel 1570 la celebre decorazione a sgraffito con scene di caccia e araldica, poi riscoperta nel Novecento), mentre tra il 1737 e il 1741 fu innalzato l’odierno Stary Ratusz barocco. I combattimenti e gli incendi della primavera 1945 distrussero quasi metà del fronte occidentale e settentrionale della piazza, lasciando però miracolosamente in piedi il complesso centrale del Vecchio Municipio e delle Case delle Aringhe.',
      artAndArchitecture:
        'Cuore urbano rettangolare con l’isolato centrale del Stary Ratusz barocco (1741), il blocco rinascimentale delle Kamieniczki Śledziowe decorate a sgraffito e il Nuovo Municipio neorinascimentale guglielmino.',
      visitExperience:
        'Sosta piacevole e centrale tra caffè, fontane storiche e sguardi ravvicinati alle facciate a sgraffito delle Case delle Aringhe.'
    },
    highlights: [
      {
        title: 'Case delle Aringhe (Kamieniczki Śledziowe)',
        detail:
          'Le otto strette case cinquecentesche prendono il nome dai banchi di pesci salati un tempo venduti sotto i loro portici; le facciate esibiscono straordinari sgraffiti rinascimentali del 1570 perfettamente leggibili.'
      },
      {
        title: 'Vecchio Municipio barocco e Nuovo Municipio (1905)',
        detail:
          'Lo Stary Ratusz settecentesco con torre laterale e tetto a mansarda dialoga a pochi metri con l’imponente palazzo municipale primo-novecentesco ornato da bovindi, torrette e stemmi cittadini.'
      },
      {
        title: 'Fontane storiche di Nettuno e della Sirena',
        detail:
          'Due eleganti fontane barocche in pietra arenaria (1731) animano la spianata pedonale su entrambi i lati dell’isolato centrale.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti',
      locationAndAccess: 'Cuore pedonale di Legnica tra Plac Katedralny e Plac Zamkowy.',
      publicTransport: 'Stazione ferroviaria Legnica a circa otto minuti a piedi.',
      openingHoursNote: 'Spazio pubblico accessibile 24 ore su 24 tutto l’anno.',
      ticketsNote: 'Visita alla piazza completamente gratuita.',
      officialSite: 'https://legnica.eu',
      accessibility: 'Superficie pedonale larga e pianeggiante con pavimentazione regolare.',
      tips: 'Osservare attentamente i motivi mitologici e animali incisi nell’intonaco bicolore (sgraffito) sulla facciata delle Case delle Aringhe con luce obliqua pomeridiana.',
      practicalSummary:
        'Il Rynek di Legnica è aperto gratuitamente a qualsiasi ora tutto l’anno ed è completamente pianeggiante e accessibile. Eventuali visite guidate teatrali presso lo Stary Ratusz (Teatro Modrzejewska) o mercatini stagionali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il nome curioso di "Case delle Aringhe" ricorda che nel Medioevo il pesce essiccato e salato trasportato dal Mar Baltico lungo l’Oder costituiva un alimento fondamentale durante i numerosi giorni di digiuno religioso.',
      'Il Vecchio Municipio dal 1966 ospita l’apprezzato Teatro drammatico cittadino intitolato alla grande attrice Helena Modrzejewska.'
    ],
    nearbyPlaceIds: ['bolesl-legnica-cattedrale-dei-santi-pietro-e-pao', 'bolesl-legnica-mausoleo-dei-piast', 'bolesl-legnica-museo-del-rame']
  },
  {
    id: 'bolesl-legnica-museo-del-rame',
    cityId: 'boleslawiec-legnica',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Legnica: Museo del Rame',
    namePl: 'Muzeum Miedzi',
    zone: 'Bolesławiec e Legnica',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 51.2058,
    lon: 16.1628,
    description: {
      presentation:
        'Ospitato nello splendido edificio barocco dell’antica Curia degli Abati di Lubiąż su Ulica Partyzantów, subito dietro il Mausoleo dei Piast, il Museo del Rame (Muzeum Miedzi) di Legnica è una delle istituzioni museali più originali della Polonia, unica nel suo genere in Europa per essere interamente dedicata al rame e alla sua lavorazione artistica e industriale. L’allestimento valorizza sia le radici geologiche ed estrattive del grande bacino cuprifero di Legnica-Głogów (uno dei maggiori al mondo), esibendo cristalli naturali di rame nativo, malachiti, azurriti e minerali estratti a oltre mille metri di profondità, sia la raffinata storia dell’oreficeria, degli smalti su rame, delle incisioni a bulino su lastra e del design contemporaneo in bronzo e rame. Di straordinaria qualità sono inoltre la galleria permanente delle argenterie artistiche polacche e le mostre legate al celebre Festival Internazionale dell’Argento ospitato ogni primavera a Legnica.',
      historicalContext:
        'Il museo fu fondato nel 1962 in stretta correlazione con la scoperta nel 1957 degli immensi giacimenti di rame profondo tra Lubin e Polkowice ad opera del geologo Jan Wyżykowski, evento che trasformò Legnica nella capitale amministrativa ed economica dell’industria cuprifera polacca (KGHM). Come sede principale venne scelto uno dei palazzi barocchi più preziosi della città, l’ex curia cittadina dei monaci cistercensi dell’abbazia di Lubiąż edificata nel 1728 e risparmiata dalle distruzioni del 1945. Oggi l’ente gestisce anche l’adiacente Mausoleo dei Piast, la cappella romanica nel Castello dei Piast e il vicino Museo della Battaglia di Legnica del 1241 a Legnickie Pole.',
      artAndArchitecture:
        'Palazzo barocco settecentesco (Curia degli Abati di Lubiąż, 1728) con elegante portale in arenaria sormontato dall’aquila imperiale, scalone voltato e cortile porticato.',
      visitExperience:
        'Museo elegante, luminoso e sorprendente per la bellezza dei minerali e della gioielleria d’arte contemporanea; funge anche da biglietteria per i monumenti storici cittadini.'
    },
    highlights: [
      {
        title: 'Minerali del bacino cuprifero e storia dell’estrazione',
        detail:
          'Le teche illustrano campioni rari di bornite, calcocite e rame nativo estratti nelle grandi miniere sotterranee tra Lubin e Głogów insieme alle tecniche di fusione dall’età del bronzo a oggi.'
      },
      {
        title: 'Arte dell’oreficeria contemporanea e smalti su rame',
        detail:
          'Una sezione d’avanguardia raccoglie gioielli sperimentali, vasi in rame sbalzato e medaglie d’artista provenienti da tutto il mondo.'
      },
      {
        title: 'Curia barocca degli Abati di Lubiąż e gestione monumenti',
        detail:
          'Oltre alle sale espositive, l’edificio conserva la splendida facciata settecentesca in arenaria ed è punto di partenza per il vicino Mausoleo dei Piast.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa',
      locationAndAccess: 'Via Partyzantów 3 / Świętego Jana 1 nel centro storico di Legnica, a 3 minuti a piedi dal Rynek.',
      publicTransport: 'Stazione ferroviaria Legnica a circa dieci minuti a piedi.',
      openingHoursNote: 'Aperto solitamente da mercoledì a domenica (chiuso lunedì e martedì nella stagione ordinaria, o martedì-domenica secondo periodo). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso economico; disponibile biglietto cumulativo con Mausoleo dei Piast e Castello. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum-miedzi.art.pl',
      accessibility: 'Il piano terra e alcune esposizioni temporanee sono accessibili; le sale superiori barocche dell’ex curia presentano scale storiche.',
      tips: 'Chiedere alla cassa il biglietto integrato che permette di visitare in sequenza Museo del Rame, Mausoleo dei Piast e Padiglione romanico nel Castello.',
      practicalSummary:
        'Il Museo del Rame apre di regola dal mercoledì alla domenica con possibili variazioni infrasettimanali stagionali. Presso la biglietteria è possibile acquistare l’ingresso combinato per i vicini siti storici di Legnica. Orari aggiornati, giorni gratuiti e accessibilità interna vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il distretto di Legnica-Głogów estrae ogni anno centinaia di migliaia di tonnellate di rame e oltre mille tonnellate di argento, rendendo la Polonia uno dei maggiori produttori mondiali di argento.',
      'Il portale barocco d’ingresso dell’ex curia abbaziale conserva ancora l’aquila asburgica scolpita in arenaria a ricordo della protezione imperiale sull’abbazia madre di Lubiąż.'
    ],
    nearbyPlaceIds: ['bolesl-legnica-mausoleo-dei-piast', 'bolesl-legnica-castello-dei-piast', 'bolesl-legnica-piazza-del-mercato']
  },
  // ============================================================================
  // ABBAZIE CISTERCENSI (LUBIĄŻ & TRZEBNICA — idx 91..95)
  // ============================================================================
  {
    id: 'abbazi-lubiaz-abbazia-cistercense',
    cityId: 'abbazie-cistercensi',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Lubiąż: Abbazia cistercense',
    namePl: 'Opactwo Cystersów',
    zone: 'Abbazie cistercensi della Bassa Slesia',
    type: 'chiesa',
    stars: 2,
    categories: ['storico', 'religioso', 'artistico'],
    lat: 51.2629,
    lon: 16.4681,
    description: {
      presentation:
        'Sulle rive boscose dell’Oder a circa cinquanta chilometri a nord-ovest di Breslavia sorge un colosso barocco che toglie il fiato per dimensioni e solennità: l’Abbazia cistercense di Lubiąż (Opactwo Cystersów w Lubiążu), il più vasto complesso monastico cistercense del mondo e uno dei maggiori monumenti barocchi dell’intera Europa centrale. La sua facciata principale — lunga oltre duecentoventitré metri e scandita da più di seicento finestre — supera per estensione persino il Palazzo Reale di Madrid o il Castello Reale di Varsavia, abbracciando la monumentale Basilica gotica dell’Assunzione di Maria, il grande palazzo abbaziale, le vaste ali conventuali e la chiesa ausiliaria di San Giacomo. Sebbene le devastazioni della Seconda guerra mondiale e decenni d’abbandono abbiano privato le navate della basilica di gran parte degli arredi settecenteschi originari, la grandiosa scala architettonica delle volte gotiche in mattoni e il contrasto spettacolare con i saloni barocchi restaurati del palazzo abbaziale — primo fra tutti la celeberrima Sala dei Principi — rendono la visita un’esperienza indimenticabile.',
      historicalContext:
        'Fondata nel 1175 dal duca slesiano Boleslao I l’Alto — qui sepolto — chiamando i monaci bianchi cistercensi da Pforta in Sassonia, l’abbazia divenne subito la casa madre di tutte le grandi fondazioni cistercensi della Bassa Slesia (tra cui Henryków e Krzeszów) e faro di civiltà agricola e culturale nella regione. Dopo la costruzione della chiesa gotica nel XIII–XIV secolo, tra il 1681 e il 1739 gli abati promossero un titanico rinnovamento barocco affidato ai migliori artisti dell’Impero asburgico, compreso il pittore slesiano Michael Willmann ("il Raffaello della Slesia") che visse e lavorò qui per quarantasei anni. Secolarizzata nel 1810 dal regno prussiano e spogliata durante i conflitti del Novecento (con il trasferimento a Varsavia di molte tele di Willmann), l’abbazia è oggetto dal 1989 di un titanico programma di restauro condotto dalla Fondazione Lubiąż.',
      artAndArchitecture:
        'Monumento barocco asburgico di scala imperiale lungo 223 metri in mattoni intonacati con copertura monumentale in ardesia, incastonante la basilica gotica trecentesca e l’ex fabbrica-palazzo monastico.',
      visitExperience:
        'Visita guidata straordinaria attraverso cortili, refettori affrescati, navate gotiche spoglie dalla maestosità quasi metafisica e fastose sale barocche restaurate.'
    },
    highlights: [
      {
        title: 'Facciata di 223 metri e Basilica gotica dell’Assunzione',
        detail:
          'Il fronte unitario rivolto verso i prati dell’Oder è tra i più lunghi edifici barocchi d’Europa. All’interno della basilica gotica si percepiscono le proporzioni vertiginose delle navate in mattoni e le antiche cappelle funerarie dei Piast slesiani.'
      },
      {
        title: 'Refettorio Estivo affrescato da Michael Willmann',
        detail:
          'Una delle gemme meglio conservate del complesso presenta la splendida volta affrescata da Michael Willmann e gli stucchi di Matthias Steinl sul tema della gloria dell’ordine cistercense.'
      },
      {
        title: 'Biblioteca Monastica e memoria di Willmann',
        detail:
          'Le due grandi ali dell’ex palazzo degli abati ospitano mostre sulla titanica opera di recupero dopo il 1989 e sulla bottega seicentesca del pittore Michael Willmann, sepolto proprio nella cripta dell’abbazia.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Plac Klasztorny 1 a Lubiąż (comune di Wołów), circa 50 km a nord-ovest di Breslavia lungo la sponda destra dell’Oder.',
      publicTransport: 'Collegamenti bus locali limitati da Wołów o Środa Śląska; la soluzione di gran lunga più pratica per raggiungere Lubiąż è l’auto privata.',
      openingHoursNote: 'Aperta tutto l’anno con visite guidate a orari prestabiliti (in genere ingresso ogni ora nella stagione calda e gruppi più ridotti in inverno). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso con visita guidata inclusa (il costo sostiene direttamente i restauri della Fondazione Lubiąż). Verificare sul sito ufficiale.',
      officialSite: 'https://fundacjalubiaz.org.pl',
      accessibility: 'Il piano terra e i cortili esterni sono parzialmente agibili; l’accesso ai piani superiori monumentali come la Sala dei Principi avviene attraverso scaloni storici.',
      tips: 'Non fermarsi alla sola vista esterna: il biglietto d’ingresso dà accesso a tutte le grandi sale storiche del palazzo e al refettorio, sostenendo i lunghi lavori di restauro.',
      practicalSummary:
        'L’Abbazia di Lubiąż è aperta tutto l’anno con turni di visita orari più frequenti da aprile a ottobre e orari ridotti nei mesi invernali. Il biglietto finanzia la fondazione di tutela; l’accesso ai saloni del primo piano comporta scale monumentali. Orari esatti delle visite e calendario eventi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La copertura complessiva dei tetti dell’abbazia supera i due ettari e mezzo di superficie, equivalente a oltre tre campi da calcio coperti di tegole e rame.',
      'Secondo documenti archivistici e ricerche storiche locali, nei sotterranei e negli edifici dell’abbazia durante gli ultimi anni della Seconda guerra mondiale fu installata una fabbrica militare segreta di componentistica elettronica per radar e missili.'
    ],
    nearbyPlaceIds: ['abbazi-lubiaz-sala-dei-principi', 'abbazi-trzebnica-santuario-di-santa-edvige', 'barycz-sroda-slaska-tesoro-di-sroda']
  },
  {
    id: 'abbazi-lubiaz-sala-dei-principi',
    cityId: 'abbazie-cistercensi',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Lubiąż: Sala dei Principi',
    namePl: 'Sala Książęca',
    zone: 'Abbazie cistercensi della Bassa Slesia',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 51.2675,
    lon: 16.4675,
    description: {
      presentation:
        'Vero e proprio cuore spettacolare dell’intero complesso abbaziale di Lubiąż, la Sala dei Principi (Sala Książęca) occupa oltre quattrocento metri quadrati su due piani di altezza nell’ala di rappresentanza del Palazzo degli Abati, rappresentando uno dei massimi capolavori del barocco trionfale asburgico in Europa centrale. Varcata la soglia, il visitatore resta abbagliato dal contrasto tra l’austera nudità esterna dei corridoi conventuali e l’esplosione dorata e policroma della sala: dodici giganteschi gruppi scultorei di statue marmoree e stucchi bianchi di imperatori asburgici e sovrani protettori dell’ordine cistercense sostengono un’alta galleria per i musicisti di corte. Tutto è sovrastato da un’immensa volta a specchio di quasi trecento metri quadrati interamente affrescata a trompe-l’œil da Christian Philipp Bentum con il Trionfo della Fede Cattolica sulla Riforma e le allegorie della casa d’Austria, in una perfetta fusione di architettura, scultura e pittura illusionistica.',
      historicalContext:
        'Commissionata dal potente abate Ludwig Bauch (1696–1729) e portata a compimento sotto il successore Konstanty Beyer tra il 1734 e il 1738, la sala nacque come salone delle udienze ufficiali per accogliere re, imperatori e delegati degli stati slesiani in visita all’abbazia. Le grandi sculture in stucco e marmo furono modellate dal celebre scultore di Praga e Breslavia Franz Joseph Mangoldt (autore anche dell’Aula Leopoldina di Breslavia), mentre il ciclo monumentale della volta e dei portali fu eseguito dall’olandese Christian Philipp Bentum. Miracolosamente risparmiata dalle fiamme del 1945 nonostante i saccheggi postbellici, è stata sottoposta a un lungo restauro che le ha restituito la brillantezza originaria.',
      artAndArchitecture:
        'Salone barocco a doppia altezza di proporzioni regali (circa 28x15 metri), concepito come "opera d’arte totale" con stucchi figurativi di Mangoldt, marmi finti policromi e quadraturismo illusionistico sulla volta.',
      visitExperience:
        'Culmine emotivo della visita a Lubiąż, spesso animata da concerti di musica classica e barocca grazie all’acustica eccezionale.'
    },
    highlights: [
      {
        title: 'Affresco monumentale della volta di Bentum',
        detail:
          'Con i suoi oltre trecento metri quadrati di pittura continua senza nervature, la volta fonde prospettive architettoniche dipinte e nuvole barocche attorno all’apoteosi degli Asburgo e alla vittoria della Fede.'
      },
      {
        title: 'Galleria scultorea di Franz Joseph Mangoldt',
        detail:
          'Lungo il perimetro inferiore troneggiano le figure a dimensione maggiore del naturale di sei imperatori asburgici — da Carlo V a Carlo VI — scolpite da Mangoldt con straordinaria vitalità plastica.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti all’interno del percorso guidato generale di Lubiąż',
      locationAndAccess: 'Al primo piano dell’ala ovest (Palazzo degli Abati) all’interno dell’Abbazia Cistercense di Lubiąż.',
      publicTransport: 'Medesimi accessi dell’Abbazia di Lubiąż (auto consigliata).',
      openingHoursNote: 'Visitabile esclusivamente all’interno delle visite orarie dell’Abbazia di Lubiąż. Verificare sul sito ufficiale.',
      ticketsNote: 'Inclusa nel normale biglietto d’ingresso del complesso abbaziale di Lubiąż. Verificare sul sito ufficiale.',
      officialSite: 'https://fundacjalubiaz.org.pl',
      accessibility: 'Situata al primo piano nobile, raggiungibile tramite scalone monumentale barocco con ampi gradini.',
      tips: 'Prendere posto per un istante verso il centro esatto del pavimento intarsiato per osservare come la prospettiva dipinta della volta sembri aprirsi direttamente verso il cielo.',
      practicalSummary:
        'La Sala dei Principi è visitabile tutto l’anno nell’ambito del biglietto ordinario dell’Abbazia di Lubiąż, salvo rare chiusure temporanee per registrazioni musicali o cerimonie speciali. L’accesso avviene per lo scalone storico del primo piano. Orari esatti dei turni e concerti serali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La Sala dei Principi di Lubiąż fu progettata negli stessi identici anni dell’Aula Leopoldina dell’Università di Breslavia, condividendo non solo l’impostazione estetica asburgica ma anche lo stesso geniale scultore Franz Joseph Mangoldt.',
      'Grazie alla sua acustica naturale impeccabile, la sala viene scelta frequentemente da orchestre europee per incisioni discografiche e concerti del Festival Wratislavia Cantans.'
    ],
    nearbyPlaceIds: ['abbazi-lubiaz-abbazia-cistercense', 'abbazi-trzebnica-santuario-di-santa-edvige', 'wro-aula-leopoldina']
  },
  {
    id: 'abbazi-trzebnica-santuario-di-santa-edvige',
    cityId: 'abbazie-cistercensi',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Trzebnica: Santuario di Santa Edvige',
    namePl: 'Sanktuarium św. Jadwigi',
    zone: 'Abbazie cistercensi della Bassa Slesia',
    type: 'santuario',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 51.3092,
    lon: 17.0667,
    description: {
      presentation:
        'Posto a venticinque chilometri a nord di Breslavia tra le dolci colline moreniche delle Wzgórza Trzebnickie, il Santuario internazionale di Santa Edvige di Slesia (Sanktuarium św. Jadwigi Śląskiej) è il centro spirituale cattolico più venerato dell’intera regione fin dal XIII secolo. La monumentale basilica abbaziale si presenta con una splendida facciata settecentesca barocca sormontata da torre campanaria e fiancheggiata dai lunghi corpi dell’antico monastero femminile, ma dietro l’abito esterno moderno conserva intatta la potente ossatura romanico-tardogotica dell’originaria chiesa duecentesca in mattoni e pietra. Varcando l’ingresso attraverso i due rari portali romanici scolpiti risalenti al 1230–1240 (uno raffigurante Re Davide che suona l’arpa davanti a Betsabea, raro capolavoro romanico polacco), si entra in una vasta aula barocchizzata luminosa di stucchi bianchi, grandi pale di Michael Willmann e splendidi altari dedicati alla duchessa fondatrice.',
      historicalContext:
        'Il santuario e il monastero furono fondati nel 1202–1203 dal duca slesiano Enrico I il Barbuto su pressante desiderio della consorte, la principessa bavarese Edvige di Andechs (Santa Edvige), per accogliere le prime monache cistercensi della Slesia. Qui la stessa Edvige trascorse gli ultimi anni di vita fino alla morte nel 1243, venendo canonizzata nel 1267 e trasformando subito Trzebnica in uno dei maggiori centri di pellegrinaggio dell’Europa centro-orientale. Nel 1696–1726 l’interno e la facciata furono aggiornati in forme barocche asburgiche dalle badesse locali senza distruggere le volte medievali né i preziosi portali romanici. Dal 1945 il santuario è custodito dai Padri Salvatoriani ed è meta annuale di decine di migliaia di pellegrini soprattutto attorno al 16 ottobre.',
      artAndArchitecture:
        'Basilica romanico-gotica in mattoni e pietra arenaria (1203–1240) fusa con un grandioso involucro barocco asburgico del XVIII secolo, impreziosita da portali scolpiti romanici e tele di Michael Willmann.',
      visitExperience:
        'Visita di intensa spiritualità e grande valore storico-artistico, facilmente abbinabile a una passeggiata sulle colline panoramiche intorno a Trzebnica.'
    },
    highlights: [
      {
        title: 'Portali romanici scolpiti (1230 circa)',
        detail:
          'Nel vestibolo d’ingresso occidentale e sul fianco settentrionale si ammirano i rarissimi portali in pietra arenaria scolpiti con scene di Davide, Betsabea e motivi fogliacei, fra i vertici della scultura romanica in Polonia.'
      },
      {
        title: 'Ciclo pittorico di Michael Willmann e Altare Maggiore',
        detail:
          'Le grandi tele sulle pareti e gli altari laterali — fra cui i quadri dedicati alla vita e alle opere di carità di Santa Edvige — sono opera del maestro barocco Michael Willmann e della sua bottega.'
      },
      {
        title: 'Cappella della Tomba di Santa Edvige',
        detail:
          'Sul fianco meridionale del presbiterio si apre il prezioso sacello gotico-barocco edificato nel XIII secolo per custodire le reliquie e il monumento sepolcrale della patrona della Slesia.'
      }
    ],
    practical: {
      recommendedTime: '1 ora (abbinando la chiesa al percorso esterno del monastero)',
      locationAndAccess: 'Plac Jana Pawła II 3 nel centro di Trzebnica, 25 km a nord di Breslavia lungo la statale 5 / superstrada S5.',
      publicTransport: 'Comodi treni regionali diretti Koleje Dolnośląskie da Wrocław Główny fino a Trzebnica in circa 40 minuti più breve passeggiata di 10 minuti.',
      openingHoursNote: 'Aperta quotidianamente tutto l’anno per fedeli e visitatori; visite guidate per gruppi e accesso al museo parrocchiale su richiesta presso la sacrestia o il centro pellegrini. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito al santuario; eventuale contributo libero per il museo conventuale e le cripte. Verificare sul sito ufficiale.',
      officialSite: 'https://www.trzebnica.sds.pl',
      accessibility: 'Accesso quasi pianeggiante alle navate dal sagrato principale; alcuni gradini presenti nelle cappelle laterali.',
      tips: 'Raggiungere Trzebnica in treno da Breslavia in meno di un’ora e abbinare il santuario a una sosta presso la vicina collina panoramica della via crucis (Las Bukowy).',
      practicalSummary:
        'Il Santuario di Santa Edvige a Trzebnica è aperto ogni giorno con ingresso libero, evitando l’esplorazione artistica del presbiterio durante le celebrazioni liturgiche. Ottimamente collegato in treno diretto da Breslavia e accessibile lungo le navate principali. Orari delle messe e visite guidate al museo del santuario vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Santa Edvige è venerata come santa tutelare della riconciliazione e patrona sia dei polacchi che dei tedeschi della Slesia; il giorno del suo grande pellegrinaggio autunnale richiama migliaia di fedeli a piedi da Breslavia.',
      'Secondo la cronaca medievale, durante i lavori della basilica nel Duecento i primi mattoni erano prodotti in fornaci locali proprio sul sito per la scarsità di grandi cave di pietra vicine.'
    ],
    nearbyPlaceIds: ['abbazi-trzebnica-abbazia', 'abbazi-trzebnica-tomba-di-santa-edvige', 'abbazi-lubiaz-abbazia-cistercense']
  },
  {
    id: 'abbazi-trzebnica-abbazia',
    cityId: 'abbazie-cistercensi',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Trzebnica: Abbazia',
    namePl: 'Klasztor Cystersów',
    zone: 'Abbazie cistercensi della Bassa Slesia',
    type: 'chiesa',
    stars: 2,
    categories: ['storico', 'religioso'],
    lat: 51.3092,
    lon: 17.0667,
    description: {
      presentation:
        'Adiacente al fianco settentrionale della Basilica di Santa Edvige, l’imponente edificio quadrangolare dell’Abbazia Cistercense di Trzebnica (Klasztor Cysterki / Pocysterski) compone insieme alla chiesa uno dei più vasti complessi conventuali barocchi della Bassa Slesia. Disposto attorno a due ampi chiostri interni con corte d’onore rettangolare affacciata sul parco, il palazzo monastico si sviluppa su tre piani scanditi da lunghe teorie di finestre, lesene barocche, portali in pietra arenaria e un’ampia copertura a padiglione. Fondato per ospitare fino a cento monache cistercensi di nobile origine polacca e slesiana — spesso figlie dei principi Piast —, l’edificio conserva lunghi corridoi voltati a botte e a vela, antichi refettori settecenteschi e tracce delle sale conventuali dove si copiavano codici miniati e si preparavano rimedi erboristici. Dopo la secolarizzazione ottocentesca una parte del complesso è oggi affidata alla Congregazione delle Suore della Carità di San Carlo Borromeo, mentre gli spazi storici accolgono il Museo dell’Abbazia e il centro dei pellegrini.',
      historicalContext:
        'Eretto contemporaneamente alla chiesa a partire dal 1203 per volere di Enrico I il Barbuto e Santa Edvige, il primo cenobio femminile di Trzebnica accolse fin dal principio principesse reali polacche tra cui Gertrude, figlia della stessa santa e prima badessa. L’attuale grandiosa veste barocca fu realizzata tra il 1697 e il 1726 sotto la badessa Krystyna Katarzyna Pawłowska su progetto dell’architetto legnicense Johann Georg Knoll, conferendo al complesso l’aspetto di un vero palazzo abbaziale capace di gareggiare con Lubiąż e Krzeszów. Nel 1810 le autorità prussiane soppressero il convento cistercense trasformandolo temporaneamente in filanda e poi in ospedale dei Cavalieri Ospitalieri e delle suore borromee dal 1870.',
      artAndArchitecture:
        'Grandioso edificio monastico barocco a pianta quadrangolare doppia (fine XVII – inizio XVIII secolo) articolato attorno a chiostri porticati interni e lungo fronte verso i giardini.',
      visitExperience:
        'Passeggiata suggestiva attorno alle grandi mura conventuali, ai giardini della pace e al piccolo museo ospitato in un’ala del monastero.'
    },
    highlights: [
      {
        title: 'Chiostro barocco e Museo del Santuario e dell’Abbazia',
        detail:
          'All’interno di una sezione del monastero si conservano preziosi reperti medievali degli scavi sul sito, paramenti sacri seicenteschi ricamati dalle monache, reliquiari e documenti ducali.'
      },
      {
        title: 'Giardini monastici e mura storiche del complesso',
        detail:
          'Lungo il lato occidentale e settentrionale l’abbazia è circondata da vecchie mura di cinta con portoni settecenteschi in pietra e prati quieti da cui si osserva l’intera mole dell’edificio.'
      }
    ],
    practical: {
      recommendedTime: '40 minuti (in abbinamento alla Basilica e alla Tomba di Santa Edvige)',
      locationAndAccess: 'Via Plac Jana Pawła II / Kościelna 3, direttamente comunicante con la Basilica di Trzebnica.',
      publicTransport: 'Stazione ferroviaria Trzebnica a 10 minuti a piedi.',
      openingHoursNote: 'I cortili esterni e le mura sono visibili in orario diurno; la visita interna del museo abbaziale e dei chiostri storici avviene in orari programmati o su accordo presso la Casa del Pellegrino. Verificare sul sito ufficiale.',
      ticketsNote: 'Cortili liberi; ingresso al piccolo museo conventuale con offerta libera o biglietto contenuto. Verificare sul sito ufficiale.',
      officialSite: 'https://www.trzebnica.sds.pl',
      accessibility: 'Il sagrato e i cortili esterni sono piani; alcuni corridoi storici interni presentano scalini.',
      tips: 'Chiedere alla portineria o all’ufficio informativo del santuario (Dom Pielgrzyma) la disponibilità per accedere alla sala museale dei reperti cistercensi.',
      practicalSummary:
        'Il complesso dell’Abbazia di Trzebnica è ammirabile esternamente tutto l’anno nei cortili aperti di giorno, mentre l’accesso interno alle ali conventuali e al museo storico richiede di verificare orari e disponibilità di guida presso la Casa del Pellegrino sul sito ufficiale.'
    },
    curiosities: [
      'Trzebnica fu per tutto il Medioevo il principale centro di educazione femminile per le figlie della nobiltà polacca e boema, dotate di una ricca biblioteca e di laboratori di ricamo in oro.',
      'Nel XIX secolo, prima di tornare in mani religiose, le vaste sale del convento furono convertite per alcuni decenni in una manifattura tessile industriale.'
    ],
    nearbyPlaceIds: ['abbazi-trzebnica-santuario-di-santa-edvige', 'abbazi-trzebnica-tomba-di-santa-edvige', 'abbazi-lubiaz-abbazia-cistercense']
  },
  {
    id: 'abbazi-trzebnica-tomba-di-santa-edvige',
    cityId: 'abbazie-cistercensi',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Trzebnica: tomba di Santa Edvige',
    namePl: 'Grobowiec św. Jadwigi',
    zone: 'Abbazie cistercensi della Bassa Slesia',
    type: 'monumento',
    stars: 2,
    categories: ['religioso', 'storico'],
    lat: 51.3092,
    lon: 17.0667,
    description: {
      presentation:
        'Cuore devozionale e storico dell’intera Basilica di Trzebnica, la Cappella e Tomba di Santa Edvige (Kaplica i Grobowiec św. Jadwigi Śląskiej) si apre sul fianco meridionale del presbiterio costituendo la più antica cappella gotica ancora integra della Slesia. Edificata appositamente subito dopo la canonizzazione della duchessa per accoglierne le spoglie venerate, la cappella custodisce al centro il solenne sarcofago barocco in marmo nero e alabastro eretto nel 1680 per sostituire l’antico monumento medievale, sormontato dalla figura giacente della santa in abito principesco-monastico scolpita con straordinaria espressività. L’architettura dell’ambiente mantiene visibili le slanciate nervature gotiche della volta ogivale duecentesca sopra pareti arricchite da altari barocchi, tele votive e un raffinato cancello in ferro battuto settecentesco, mentre la presenza adiacente della tomba originale di Enrico I il Barbuto — il consorte sepolto davanti all’altare maggiore della basilica — suggella il legame profondo tra la santità della duchessa e la storia dinastica della Polonia medievale.',
      historicalContext:
        'Alla morte di Edvige di Andechs nell’ottobre 1243, la sua sepoltura nella chiesa abbaziale attirò immediatamente pellegrinaggi da tutta l’Europa centrale. Nel 1267 Papa Clemente IV la proclamò santa e il nipote — l’arcivescovo Ladislao di Salisburgo — insieme al vescovo di Breslavia promossero l’erezione tra il 1268 e il 1269 di questa celebre cappella gotica gotico-francese (uno dei primi esempi puri del gotico maturo in Polonia) per custodire le reliquie elevate agli onori degli altari. Tra il 1679 e il 1680 le badesse cistercensi commissionarono l’attuale sontuoso mausoleo barocco in marmo nero di Dębnik e bianco alabastro attribuito alla bottega di Franz Zeller e artisti praghesi.',
      artAndArchitecture:
        'Sacello gotico primitivo del 1269 con volte costolonate in pietra su peducci scolpiti, ospitante il monumento funebre barocco in marmi policromi e alabastro del 1680.',
      visitExperience:
        'Momento di silenzio e raccoglimento davanti al sarcofago marmoreo, spesso ornato di fiori freschi portati dai pellegrini di tutta la Slesia.'
    },
    highlights: [
      {
        title: 'Sarcofago in marmo e alabastro del 1680',
        detail:
          'Sopra il basamento in marmo nero giace l’effigie bianca di Santa Edvige con la corona ducale ai piedi e un modellino della basilica tra le mani, circondata da angeli piangenti e cartigli latini.'
      },
      {
        title: 'Architettura gotica originaria del 1269',
        detail:
          'A differenza del resto della basilica rivestita in stucco settecentesco, la cappella mostra la purezza strutturale delle arcate ogivali e delle chiavi di volta duecentesche.'
      }
    ],
    practical: {
      recommendedTime: '20 minuti all’interno della visita alla Basilica di Trzebnica',
      locationAndAccess: 'Sul lato destro (meridionale) del presbiterio all’interno della Basilica di Santa Edvige a Trzebnica.',
      publicTransport: 'Stazione ferroviaria Trzebnica a 10 minuti a piedi.',
      openingHoursNote: 'Accessibile negli stessi orari di apertura quotidiana della Basilica di Trzebnica; durante le messe la circolazione ravvicinata attorno al presbiterio può essere sospesa. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito.',
      officialSite: 'https://www.trzebnica.sds.pl',
      accessibility: 'Visibile e raggiungibile dalla navata laterale sud con un lieve dislivello alla soglia della cappella.',
      tips: 'Osservare la piccola statuetta in avorio o le copie storiche della cosiddetta "Madonna di Santa Edvige" che la tradizione vuole fosse portata sempre con sé dalla duchessa nei suoi atti di carità.',
      practicalSummary:
        'La Tomba di Santa Edvige è accessibile gratuitamente ogni giorno dentro la Basilica di Trzebnica, rispettando i momenti delle celebrazioni religiose. L’accesso dalla navata destra presenta solo un modesto scalino. Gli orari di apertura quotidiana della chiesa vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Le ricerche storiche e antropologiche condotte sulle spoglie reali di Enrico I il Barbuto nella basilica e su Santa Edvige hanno confermato la statura insolitamente alta per l’epoca della coppia ducale.',
      'Secondo un’antica tradizione popolare, Santa Edvige camminava scalza anche in inverno per condividere le sofferenze dei poveri della Slesia, tenendo legate le scarpe alla cintura solo per entrare in chiesa.'
    ],
    nearbyPlaceIds: ['abbazi-trzebnica-santuario-di-santa-edvige', 'abbazi-trzebnica-abbazia', 'abbazi-lubiaz-abbazia-cistercense']
  }
];
