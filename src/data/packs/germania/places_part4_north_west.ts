import { Place } from '../../../types/guide';

export const GERMAN_PLACES_PART4_NORTH_WEST: Place[] = [
  // ==================== BERLINO (+4 -> 14) ====================
  {
    id: 'berlino-gendarmenmarkt',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Gendarmenmarkt (Konzerthaus e Duomi Gemelli)',
    namePl: 'Gendarmenmarkt',
    zone: 'Mitte, Unter den Linden e Isola dei Musei',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.5138,
    lon: 13.3926,
    highlights: [
      { title: 'Konzerthaus di Schinkel', detail: 'Facciata neoclassica con scalinata solenne, timpano di Apollo e acustica celebre della sala maggiore.' },
      { title: 'Französischer Dom e Deutscher Dom', detail: 'Due chiese gemelle sormontate da identiche cupole a tamburo aggiunte da Carl von Gontard su modello romano.' },
      { title: 'Monumento a Friedrich Schiller', detail: 'Statua marmorea ottocentesca di Reinhold Begas al centro della piazza simmetrica.' },
    ],
    curiosities: [
      'Il nome della piazza ricorda le scuderie del reggimento di cavalleria dei Gens d’armes prussiani qui acquartierate fino al 1773.',
      'Dalla piattaforma panoramica del Französischer Dom si abbraccia uno dei profili più armoniosi di Berlino tra l’Isola dei Musei e Potsdamer Platz.',
    ],
    galleryNotes: [
      { title: 'Simmetria scenografica', detail: 'Le due torri gemelle incorniciano esattamente il portico esastilo della sala da concerto.' },
      { title: 'Atmosfera serale', detail: 'Le facciate in arenaria chiara riflesse sul selciato diventano il salotto più elegante di Mitte al crepuscolo.' },
    ],
    description: {
      presentation:
        'Considerata unanimemente la piazza più armoniosa di Berlino, il Gendarmenmarkt concentra in uno spazio perfettamente geometrico tre capolavori del neoclassicismo e del barocco prussiano: il Teatro dei Concerti al centro e le due chiese speculari a nord e a sud.',
      historicalContext:
        'Tracciata alla fine del Seicento dall’architetto Johann Arnold Nering per il nuovo quartiere residenziale di Friedrichstadt, dove si stabilirono migliaia di ugonotti francesi fuggiti dopo l’editto di Fontainebleau, la piazza ospitò prima modeste cappelle ugonotte e luterane. Fu Federico il Grande nel 1780 ad affidare a Carl von Gontard le maestose torri gemelle a cupola, mentre dopo l’incendio del Teatro Nazionale Karl Friedrich Schinkel eresse nel 1821 la sua Schauspielhaus, oggi Konzerthaus. Gravemente colpito nel 1945, l’intero insieme è stato fedelmente ricostruito tra il 1976 e il 1993.',
      artAndArchitecture:
        'La Konzerthaus sfoggia un pronao ionico sollevato su alto basamento con gruppi scultorei di Christian Friedrich Tieck e una grande sala da concerto ricostruita nello splendore tardo-imperiale di stucchi dorati e organi monumentali. Sui lati opposti, il Französischer Dom e il Deutscher Dom ripetono i ritmi delle basiliche gemelle di Piazza del Popolo a Roma con colonnati corinzi, nicchie con statue bibliche e slanciate lanterne coronate da figure allegoriche dorate.',
      visitExperience:
        'La visita al Gendarmenmarkt si assapora passeggiando con calma lungo i tre lati pedonali, salendo sulla torre panoramica del Französischer Dom (sede anche dell’Ugonottenmuseum) e consultando il calendario concertistico della Konzerthaus. Nei mesi invernali la piazza ospita inoltre il più celebrato mercatino di Natale artistico della capitale, mentre d’estate accoglie i concerti sinfonici all’aperto del Classic Open Air.',
    },
    practical: {
      recommendedTime: '45–75 min',
      locationAndAccess: 'Tra Charlottenstraße, Markgrafenstraße e Mohrenstraße nel quartiere Mitte, cinque minuti a sud di Unter den Linden.',
      publicTransport: 'U-Bahn U2/U6 Stadtmitte oppure U5/U6 Unter den Linden.',
      openingHoursNote: 'Piazza sempre accessibile; torri e mostre interne generalmente 10:00–18:00.',
      ticketsNote: 'Accesso alla piazza gratuito; ingresso alla torre panoramica circa 6–8 euro.',
      officialSite: 'https://www.konzerthaus.de',
      accessibility: 'Piazza completamente pianeggiante e accessibile; ascensori presenti all’interno della Konzerthaus.',
      tips: 'Proseguire verso la vicina Bebelplatz per osservare il contrasto tra l’Opera di Stato e il memoriale sotterraneo dei roghi dei libri.',
    },
  },
  {
    id: 'berlino-gedachtniskirche-kudamm',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Gedächtniskirche, Kurfürstendamm e Berlino Ovest',
    namePl: 'Kaiser-Wilhelm-Gedächtniskirche',
    zone: 'Memorie del Novecento, East Side e Charlottenburg',
    type: 'chiesa',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.5048,
    lon: 13.3350,
    highlights: [
      { title: 'Il «Dente Cavo» neoromanico', detail: 'Campanile spezzato dai bombardamenti del 1943 lasciato intatto come monito contro la guerra.' },
      { title: 'Cappella blu di Egon Eiermann', detail: 'Oltre ventimila pannelli di vetro blu di Chartres incastonati in celle esagonali di cemento.' },
      { title: 'Kurfürstendamm e KaDeWe', detail: 'Il boulevard storico della Berlino borghese degli anni Venti e della ricostruzione occidentale.' },
    ],
    curiosities: [
      'I berlinesi soprannominarono affettuosamente la torre mozzata «der hohle Zahn» (il dente cavo) e i due volumi moderni di Eiermann «il rossetto e la cipria».',
      'Sulla cima del nuovo campanile sono appese diciotto campane fuse con il bronzo dei cannoni francesi catturati nel 1871 e rifuse per la pace nel 1961.',
    ],
    galleryNotes: [
      { title: 'Contrasto tra rovina e modernismo', detail: 'La pietra nerastra spezzata della guglia guglielmina dialoga con la griglia cristallina del 1961.' },
      { title: 'Vetrata blu dall’interno', detail: 'Appena varcata la soglia moderna la luce urbana si trasforma in un azzurro profondo e silenzioso.' },
    ],
    description: {
      presentation:
        'Affacciata su Breitscheidplatz all’imbocco del Kurfürstendamm, la Kaiser-Wilhelm-Gedächtniskirche è il simbolo più potente della Berlino Ovest postbellica, capace di unire in un solo sagrato le ferite della Seconda guerra mondiale e l’audacia sacrale del modernismo tedesco.',
      historicalContext:
        'Voluta dall’imperatore Guglielmo II in memoria del nonno Guglielmo I e inaugurata nel 1895 su progetto neoromanico di Franz Schwechten, la chiesa originale dominava con la sua torre di 113 metri il nuovo quartiere commerciale di Charlottenburg. Distrutta in gran parte dal raid aereo del 23 novembre 1943, negli anni Cinquanta suscitò un acceso dibattito pubblico finché la popolazione salvò la rovina della torre occidentale dall’abbattimento totale, affidando a Egon Eiermann la costruzione del nuovo complesso inaugurato nel 1961.',
      artAndArchitecture:
        'Nella torre superstite è visitabile la Gedenkhalle con mosaici bizantineggianti superstiti dedicati alla dinastia Hohenzollern e la celebre Croce di Chiodi di Coventry. Accanto si elevano l’ottagono della nuova chiesa e il campanile esagonale progettati da Eiermann: una doppia parete in cemento alveolare accoglie migliaia di blocchi vitrei realizzati a Chartres da Gabriel Loire che filtrano il rumore del traffico e tingono la navata di cobalto, smeraldo e rubino.',
      visitExperience:
        'Dopo la sosta silenziosa all’interno della navata blu e nella hall commemorativa della rovina, l’itinerario naturale prosegue lungo il vicino viale alberato del Kurfürstendamm tra teatri storici, librerie e facciate Belle Époque, oppure verso i reparti gastronomici all’ultimo piano del grande magazzino KaDeWe su Wittenbergplatz.',
    },
    practical: {
      recommendedTime: '45–60 min (2 ore con Kurfürstendamm)',
      locationAndAccess: 'Breitscheidplatz, all’incrocio tra Kurfürstendamm, Tauentzienstraße e Budapester Straße.',
      publicTransport: 'U-Bahn U1/U2/U9 e S-Bahn S3/S5/S7/S9 fermata Zoologischer Garten o Kurfürstendamm.',
      openingHoursNote: 'Nuova chiesa aperta tutti i giorni 9:00–19:00; torre commemorativa antica 10:00–18:00.',
      ticketsNote: 'Ingresso gratuito (offerte gradite per la manutenzione).',
      officialSite: 'https://www.gedaechtniskirche-berlin.de',
      accessibility: 'Nuova chiesa accessibile con rampa; piano terra della torre commemorativa accessibile.',
      tips: 'Entrare verso il tramonto, quando l’illuminazione interna accende dall’esterno gli alveari di vetro blu.',
    },
  },
  {
    id: 'berlino-nikolaiviertel-rotes-rathaus',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Nikolaiviertel, Rotes Rathaus e Fontana del Nettuno',
    namePl: 'Nikolaiviertel & Rotes Rathaus',
    zone: 'Mitte, Unter den Linden e Isola dei Musei',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.5174,
    lon: 13.4080,
    highlights: [
      { title: 'Nikolaikirche medievale', detail: 'La chiesa più antica di Berlino (1230), oggi museo della nascita urbana tra Berlin e Cölln.' },
      { title: 'Rotes Rathaus in mattoni rossi', detail: 'Monumentale municipio ottocentesco con torre alta 74 metri e fregio storico in terracotta.' },
      { title: 'Ephraim-Palais rococò', detail: 'Elegante facciata curva del banchiere di Federico il Grande ricostruita fedelmente sul canale.' },
    ],
    curiosities: [
      'Il Nikolaiviertel così come lo vediamo oggi fu ricostruito nella Germania Est tra il 1981 e il 1987 per il 750° anniversario di Berlino, mescolando edifici barocchi salvati con case a pannelli prefabbricati decorate in stile storico.',
      'La Fontana del Nettuno di Reinhold Begas rappresentava originariamente i quattro grandi fiumi prussiani dell’epoca: Reno, Elba, Oder e Vistola.',
    ],
    galleryNotes: [
      { title: 'Guglie neogotiche sulla Sprea', detail: 'Le due punte aguzze della Nikolaikirche emergono sopra tetti spioventi e taverne storiche.' },
      { title: 'Torre del Municipio Rosso', detail: 'L’orologio quadrato e i mattoni clinker dominano il prato tra Alexanderplatz e il fiume.' },
    ],
    description: {
      presentation:
        'A pochi passi dall’imponenza moderna di Alexanderplatz, il Nikolaiviertel custodisce il luogo esatto in cui Berlino nacque nel Duecento come borgo mercantile alla traversata sulla Sprea, incorniciato dal solenne profilo rosso del Rotes Rathaus.',
      historicalContext:
        'Intorno al 1200 i due insediamenti gemelli di Berlin e Cölln sorsero sulle rive opposte del fiume attorno alla basilica dedicata a San Nicola, patrono dei mercanti e dei navigatori. Quasi completamente raso al suolo dai bombardamenti del 1944-1945, il quartiere rimase un vuoto urbano per decenni finché l’architetto Günter Stahn guidò negli anni Ottanta una singolare operazione di ripristino filologico e creativo per restituire alla città un angolo pedonale di vicoli medievali.',
      artAndArchitecture:
        'La Nikolaikirche unisce il basamento romanico in blocchi di granito erratico alle slanciate navate gotiche in mattoni e alle due guglie ottocentesche. Poco lontano l’Ephraim-Palais sfoggia il più bel balcone rococò della città vecchia, mentre davanti alle antiche osterie Zur Gerichtslaube e Zum Nußbaum si leva l’imponente Rotes Rathaus progettato da Hermann Friedrich Waesemann nel 1869 con archi rinascimentali norditaliani e un fregio in terracotta lungo oltre novanta metri.',
      visitExperience:
        'Il quartiere offre una passeggiata raccolta tra botteghe artigiane, piccole piazzette acciottolate, musei di storia locale e antiche birrerie lungo la passeggiata fluviale della Sprea, costituendo il ponte ideale tra Alexanderplatz, il Forum Humboldt e l’Isola dei Musei.',
    },
    practical: {
      recommendedTime: '60–90 min',
      locationAndAccess: 'Tra Rathausstraße, Spandauer Straße e la riva orientale della Sprea, a cinque minuti dall’Isola dei Musei.',
      publicTransport: 'U-Bahn U5 Rotes Rathaus oppure S-Bahn/U-Bahn Alexanderplatz.',
      openingHoursNote: 'Quartiere sempre aperto; Nikolaikirche ed Ephraim-Palais 10:00–18:00.',
      ticketsNote: 'Passeggiata gratuita; ingresso alla Nikolaikirche circa 7 euro.',
      officialSite: 'https://www.stadtmuseum.de',
      accessibility: 'Vicoli prevalentemente pianeggianti con leggera pavimentazione in ciottoli storici.',
      tips: 'Proseguire fino alla vicina Marienkirche ai piedi della Torre della Televisione per ammirare l’affresco tardomedievale della Danza Macabra.',
    },
  },
  {
    id: 'berlino-hackesche-hofe-prenzlauer',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Hackesche Höfe, Nuova Sinagoga e Muro di Bernauer Straße',
    namePl: 'Hackesche Höfe & Gedenkstätte Berliner Mauer',
    zone: 'Memorie del Novecento, East Side e Charlottenburg',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.5245,
    lon: 13.4021,
    highlights: [
      { title: 'Cortili Jugendstil degli Hackesche Höfe', detail: 'Otto corti intercomunicanti del 1906 rivestite da piastrelle smaltate policrome di August Endell.' },
      { title: 'Cupola dorata della Neue Synagoge', detail: 'Capolavoro neomoresco di Oranienburger Straße dedicato alla memoria ebraica berlinese.' },
      { title: 'Memoriale di Bernauer Straße', detail: 'L’unico tratto che conserva intatta l’intera profondità della «striscia della morte» con torretta e doppio muro.' },
    ],
    curiosities: [
      'Nel cortile Haus Schwarzenberg sopravvive un autentico pezzo della Berlino alternativa anni Novanta tra murales, cinema d’essai e il Museo Otto Weidt dedicato al fabbricante di spazzole che salvò operai ebrei ciechi.',
      'Lungo Bernauer Straße nel 1961 i residenti delle case di confine si calarono direttamente dalle finestre nel settore francese prima che i varchi fossero murati.',
    ],
    galleryNotes: [
      { title: 'Maioliche del primo cortile', detail: 'Motivi geometrici blu, bianchi e ocra creano un’oasi silenziosa nel cuore di Spandauer Vorstadt.' },
      { title: 'Pali metallici arrugginiti a Bernauer Straße', detail: 'Una fila continua di aste d’acciaio corten ricostruisce il tracciato del Muro rispettando il vuoto urbano.' },
    ],
    description: {
      presentation:
        'A nord della Sprea, tra lo Scheunenviertel storico e i viali alberati di Wedding e Prenzlauer Berg, si snoda uno degli itinerari più intensi della capitale, che unisce l’eleganza artigianale dei cortili interni berlinesi, le memorie della comunità ebraica e il memoriale centrale del Muro.',
      historicalContext:
        'Inaugurati nel 1906 come progetto avanguardistico che integrava laboratori, teatri, abitazioni e cortili verdi nell’antico quartiere dei granai, gli Hackesche Höfe divennero insieme a Oranienburger Straße il cuore pulsante della cultura ebraico-tedesca fino alle persecuzioni naziste. Poco più a nord, la linea di Bernauer Straße marcò dall’agosto 1961 uno dei confini più drammatici d’Europa, con le facciate degli edifici situate a Est e i marciapiedi sottostanti già in territorio occidentale.',
      artAndArchitecture:
        'Il primo cortile degli Hackesche Höfe stupisce per il rivestimento in ceramica invetriata Jugendstil disegnato da August Endell, mentre a poche centinaia di metri la Neue Synagoge innalza la sua cupola costolonata e dorata in stile moresco-bizantino su progetto di Eduard Knoblauch (1866). Al Memoriale della Berliner Mauer su Bernauer Straße, invece, l’architettura paesaggistica lascia parlare la nuda traccia archeologica del confine: blocchi originali di cemento, basamenti della chiesa della Riconciliazione demolita nel 1985 e la nuova Kapelle der Versöhnung in terra battuta e legno.',
      visitExperience:
        'Partendo dalla S-Bahn Hackescher Markt si attraversano i cortili interni fra gallerie, caffè e botteghe di design fino alla Nuova Sinagoga e all’antico cimitero ebraico su Große Hamburger Straße; poi si sale con il tram M10 o a piedi verso Bernauer Straße per visitare il centro documentazione gratuito e salire sulla piattaforma panoramica di fronte alla striscia di confine conservata.',
    },
    practical: {
      recommendedTime: '2–3 ore',
      locationAndAccess: 'Spandauer Vorstadt tra Rosenthaler Straße 40 e Bernauer Straße 111.',
      publicTransport: 'S-Bahn Hackescher Markt; U-Bahn U8 Bernauer Straße o S-Bahn Nordbahnhof.',
      openingHoursNote: 'Cortili e memoriale esterno di Bernauer Straße aperti tutto il giorno; centro visite martedì–domenica 10:00–18:00.',
      ticketsNote: 'Hackesche Höfe e Memoriale di Bernauer Straße gratuiti; Nuova Sinagoga circa 7 euro.',
      officialSite: 'https://www.stiftung-berliner-mauer.de',
      accessibility: 'Cortili pianeggianti e memoriale completamente accessibile su passerelle senza barriere.',
      tips: 'Non perdere l’ingresso nascosto del vicolo Haus Schwarzenberg al civico 39 di Rosenthaler Straße, accanto agli Hackesche Höfe.',
    },
  },

  // ==================== POTSDAM (+3 -> 9) ====================
  {
    id: 'potsdam-alter-markt-nikolaikirche',
    cityId: 'potsdam',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Alter Markt, Nikolaikirche e Museo Barberini',
    namePl: 'Alter Markt & Nikolaikirche',
    zone: 'Parco di Sanssouci e Centro Storico',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.3956,
    lon: 13.0604,
    highlights: [
      { title: 'Cupola di St. Nikolaikirche', detail: 'Tempio neoclassico firmato da Karl Friedrich Schinkel con portico corinzio e terrazza panoramica a 42 metri.' },
      { title: 'Museo Barberini (Palazzo Barberini)', detail: 'Prestigiosa pinacoteca di fama internazionale celebre per le collezioni impressioniste di Monet.' },
      { title: 'Stadtschloss e Landtag del Brandeburgo', detail: 'Ricostruzione delle facciate barocche dello Stadtschloss come parlamento regionale sulla Havel.' },
    ],
    curiosities: [
      'Federico il Grande fece modellare diversi palazzi attorno all’Alter Markt copiando esattamente celebri facciate italiane e romane conosciute solo attraverso incisioni.',
      'La ricostruzione contemporanea dell’Alter Markt ha rimosso le arterie stradali dell’epoca socialista per ricomporre l’antico spazio civico davanti all’obelisco settecentesco.',
    ],
    galleryNotes: [
      { title: 'Profilo di cupola verde rame', detail: 'La grande cupola della Nikolaikirche richiama il Pantheon e Santa Genoveffa di Parigi.' },
      { title: 'Riflessi sulla Alte Fahrt', detail: 'La facciata ricostruita del Palazzo Barberini si specchia direttamente sulle acque tranquille della Havel.' },
    ],
    description: {
      presentation:
        'A soli dieci minuti a piedi dalla stazione centrale e prima di entrare nei parchi reali, l’Alter Markt riunisce il cuore civico, sacro e culturale della Potsdam sette-ottocentesca in una piazza dominata dalla monumentale cupola di Schinkel.',
      historicalContext:
        'Centro storico della guarnigione e della residenza cittadina fin dall’epoca del Grande Elettore, la piazza ricevette nel Settecento l’impronta di Georg Wenzeslaus von Knobelsdorff e dell’architettura italianeggiante voluta da Federico II. Distrutta gravemente dal bombardamento britannico del 14 aprile 1945 e modificata nei decenni della RDT, l’intera area è protagonista dal 2010 di una delle più ambiziose rinascite urbanistiche tedesche, culminata nella riapertura del Palazzo Barberini nel 2017.',
      artAndArchitecture:
        'Al centro svetta l’obelisco di Knobelsdorff con i ritratti dei sovrani prussiani, affiancato dal colonnato corinzio e dalla vasta cupola tamburata della Nikolaikirche completata da Stüler e Persius nel 1850 su progetto di Schinkel. Sul lato settentrionale si stagliano il Municipio Vecchio con l’Atlante dorato e lo Stadtschloss ricostruito nelle forme barocche originarie; sul fronte meridionale verso l’acqua sorge il Palazzo Barberini, ispirato al celebre palazzo romano e dotato di ampie gallerie luminose.',
      visitExperience:
        'È il punto ideale per iniziare o concludere la giornata a Potsdam: si sale alla galleria panoramica della cupola della Nikolaikirche per orientarsi fra le guglie e i parchi fino a Berlino, si visita la collezione permanente di Monet, Renoir e Kandinsky al Museo Barberini e ci si ferma nei caffè lungo il lungofiume.',
    },
    practical: {
      recommendedTime: '1,5–2,5 ore',
      locationAndAccess: 'Am Alten Markt, subito oltre il ponte Lange Brücke dalla stazione Potsdam Hbf.',
      publicTransport: 'Tutte le linee di tram da Potsdam Hbf (fermata Alter Markt / Landtag).',
      openingHoursNote: 'Piazza sempre accessibile; Nikolaikirche 10:00–18:00; Museo Barberini 10:00–19:00 (chiuso martedì).',
      ticketsNote: 'Piazza gratuita; salita cupola Nikolaikirche circa 5 euro; Museo Barberini 18 euro (audioguida gratuita).',
      officialSite: 'https://www.museum-barberini.de',
      accessibility: 'Piazza accessibile; Museo Barberini dotato di ascensori e servizi completi.',
      tips: 'Prenotare in anticipo la fascia oraria per il Museo Barberini durante le grandi mostre temporanee sull’Impressionismo.',
    },
  },
  {
    id: 'potsdam-alexandrowka-pfingstberg',
    cityId: 'potsdam',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Colonia Russa Alexandrowka e Belvedere sul Pfingstberg',
    namePl: 'Russische Kolonie Alexandrowka & Belvedere',
    zone: 'Neuer Garten, Babelsberg e Havel',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Palaces and Parks of Potsdam and Berlin',
      year: 1990,
      criterion: '(i)(ii)(iv)',
    },
    lat: 52.4114,
    lon: 13.0575,
    highlights: [
      { title: 'Isbe in tronchi di Alexandrowka', detail: 'Dodici case agricole russe in legno intagliato disposte attorno a un grande frutteto a croce di Sant’Andrea.' },
      { title: 'Belvedere sul Pfingstberg', detail: 'Castello italiano a doppia torre belvedere di Federico Guglielmo IV ispirato a Villa d’Este e al Rinascimento.' },
      { title: 'Cappella ortodossa di Alexander Nevskij', detail: 'Chiesetta con cupole a cipolla sul vicino Kapellenberg consacrata nel 1829.' },
    ],
    curiosities: [
      'La colonia fu costruita nel 1826 per gli ultimi dodici cantori superstiti di un coro militare russo donato dallo zar Alessandro I alla Prussia dopo le guerre napoleoniche.',
      'In ciascun giardino di Alexandrowka vengono ancora coltivate centinaia di varietà storiche di meli e peri secondo i piani ottocenteschi di Peter Joseph Lenné.',
    ],
    galleryNotes: [
      { title: 'Intagli lignei policromi', detail: 'Verande verdi, tetti a capanna e decori geometrici trasformano un angolo prussiano in un villaggio russo.' },
      { title: 'Colonnati sul laghetto del Pfingstberg', detail: 'I due portici ad arco e le torri gemelle incorniciano i boschi di Potsdam dall’alto della collina.' },
    ],
    description: {
      presentation:
        'Appena a nord del centro cittadino e del Neuer Garten, questo angolo del Patrimonio UNESCO di Potsdam svela il volto cosmopolita ed eclettico della Prussia ottocentesca: un villaggio russo in legno intagliato seguito dall’elegante villa panoramica rinascimentale sul colle Pfingstberg.',
      historicalContext:
        'Dopo la morte dello zar Alessandro I nel 1825, re Federico Guglielmo III volle onorare l’alleanza russo-prussiana fondando la colonia Alexandrowka per i cantori russi divenuti ormai cittadini prussiani. Vent’anni dopo, il figlio Federico Guglielmo IV — appassionato di architettura italiana — coronò il vicino colle Pfingstberg (76 metri, punto più elevato di Potsdam) con il grandioso Belvedere disegnato da Ludwig Persius e Friedrich August Stüler tra il 1847 e il 1863.',
      artAndArchitecture:
        'Le case di Alexandrowka combinano l’ossatura prussiana a graticcio con un rivestimento esterno in tronchi mezzotondi, ballatoi coperti e motivi tradizionali slavi attorno al giardino di Lenné e alla vicina cappella di Alexander Nevskij di Vasily Stasov. Sul Pfingstberg, il Belvedere presenta due torri gemelle con logge aperte, portici semicircolari e una corte d’acqua centrale concepita esclusivamente come scenografia panoramica senza appartamenti privati.',
      visitExperience:
        'Una passeggiata tranquilla di venti minuti collega il museo nella casa n. 2 di Alexandrowka (con giardino frutteto aperto al caffè storico) fino al bosco del Pfingstberg, salendo poi sulle torri del Belvedere da cui, nelle giornate terse, si scorgono Sanssouci, i laghi della Havel e persino la torre televisiva di Berlino.',
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Russische Kolonie Alexandrowka e Puschkinallee 10, a nord del quartiere Nauener Vorstadt.',
      publicTransport: 'Tram 92 o 96 da Potsdam Hbf fino a Puschkinallee o Reiterweg/Alleestraße.',
      openingHoursNote: 'Colonia sempre visibile dall’esterno; museo n. 2 e Belvedere generalmente 10:00–18:00 (Belvedere chiuso in pieno inverno nei feriali).',
      ticketsNote: 'Passeggiata ad Alexandrowka gratuita; Museo Alexandrowka circa 5 euro; Belvedere circa 8 euro.',
      officialSite: 'https://www.pfingstberg.de',
      accessibility: 'Strade di Alexandrowka pianeggianti; il Belvedere presenta scale per salire alle torri panoramiche.',
      tips: 'Proseguire in 10 minuti a piedi verso est per entrare direttamente nei giardini del Neuer Garten e raggiungere Cecilienhof.',
    },
  },
  {
    id: 'potsdam-orangerie-drachenhaus',
    cityId: 'potsdam',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Orangerieschloss, Padiglione Cinese e Mulino Storico',
    namePl: 'Orangerieschloss & Chinesisches Haus',
    zone: 'Parco di Sanssouci e Centro Storico',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Palaces and Parks of Potsdam and Berlin',
      year: 1990,
      criterion: '(i)(ii)(iv)',
    },
    lat: 52.4048,
    lon: 13.0297,
    highlights: [
      { title: 'Sala Raffaello dell’Orangerie', detail: 'Galleria monumentale con copie storiche dei maggiori capolavori di Raffaello Sanzio volute da Federico Guglielmo IV.' },
      { title: 'Padiglione Cinese dorato', detail: 'Gioiello rococò del 1764 decorato con colonne a palma e figure dorate in stile chinoiserie.' },
      { title: 'Historische Mühle', detail: 'Grande mulino a vento olandese accanto a Sanssouci protagonista della celebre leggenda giudiziaria del mugnaio.' },
    ],
    curiosities: [
      'Secondo una celebre tradizione prussiana (più letteraria che storica), il mugnaio di Sanssouci avrebbe resistito al re minacciando di appellarsi al tribunale supremo di Berlino — simbolo dello Stato di diritto.',
      'Le facciate dell’Orangerieschloss si ispirano direttamente a Villa Medici a Roma e agli Uffizi di Firenze, con trecento metri di terrazze fiorite.',
    ],
    galleryNotes: [
      { title: 'Terrazze dell’Orangerie', detail: 'Fontane a gradoni, alberi di agrumi in vaso e logge italiane dominano il fianco nord del parco.' },
      { title: 'Oro e arenaria nel bosco', detail: 'Il Padiglione Cinese risplende improvvisamente tra le radure verdi di Sanssouci.' },
    ],
    description: {
      presentation:
        'Oltre al celebre palazzo principale di Federico il Grande, il Parco di Sanssouci custodisce capolavori architettonici che trasformano la passeggiata tra i viali in un grandioso viaggio tra Cina immaginaria, Rinascimento italiano e vita rurale prussiana.',
      historicalContext:
        'Negli anni Cinquanta e Sessanta del Settecento Federico II fece edificare il Padiglione Cinese per i piccoli pranzi estivi della corte, accogliendo al contempo il preesistente mulino olandese a poche decine di metri dalle stanze reali. Un secolo più tardi, il pronipote Federico Guglielmo IV aggiunse sulla cresta del Klausberg la lunga Orangerieschloss (1851–1864) per ospitare le piante mediterranee durante l’inverno e accogliere gli ospiti reali europei.',
      artAndArchitecture:
        'Il Chinesisches Haus di Johann Gottfried Büring disegna un trifoglio rococò attorno a una cupola dorata sorretta da colonne scolpite come tronchi di palma, con statue a grandezza naturale di musicisti e bevitori di tè in arenaria dorata. L’Orangerieschloss, lunga oltre 300 metri, innalza al centro due torri panoramiche affiancate da sterminate serre ad arco e racchiude nella Sala Raffaello oltre cinquanta copie fedeli dei dipinti rinascimentali romani. Ai piedi della collina, il mulino ligneo olandese conserva oggi un museo interattivo sulla molitura.',
      visitExperience:
        'Perfetto da inserire lungo l’asse di due chilometri fra il Castello di Sanssouci e il Neues Palais: la salita al terrazzo dell’Orangerie premia con la miglior vista d’insieme sull’asse barocco del parco, mentre l’interno luccicante del Padiglione Cinese e gli ingranaggi del Mulino Storico completano il quadro della vita di corte.',
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Parte centro-occidentale del Parco di Sanssouci, lungo la Maulbeerallee.',
      publicTransport: 'Autobus X5 o 695 da Potsdam Hbf (fermate Historische Mühle o Orangerie).',
      openingHoursNote: 'Esterni e giardini sempre aperti dall’alba al tramonto; interni visitabili da maggio a ottobre 10:00–17:30.',
      ticketsNote: 'Inclusi nel biglietto Sanssouci+ oppure acquistabili singolarmente sul posto (circa 6–8 euro ciascuno).',
      officialSite: 'https://www.spsg.de',
      accessibility: 'Viali del parco pianeggianti e ben percorribili; piano terra del Padiglione e della Sala Raffaello accessibili.',
      tips: 'Verificare l’apertura stagionale degli interni tra novembre e marzo, quando gli agrumi sono ricoverati nelle serre chiuse.',
    },
  },

  // ==================== SPREEWALD & COTTBUS (+2 -> 5) ====================
  {
    id: 'spreewald-lehde-museo',
    cityId: 'spreewald-cottbus',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Villaggio-Isola di Lehde e Museo all’Aperto della Lusazia',
    namePl: 'Freilandmuseum Lehde',
    zone: 'Canali dello Spreewald e Parco di Branitz',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'ambientale'],
    lat: 51.8602,
    lon: 13.9936,
    highlights: [
      { title: 'Fattorie storiche senza strade', detail: 'Case in tronchi del Sette-Ottocento raggiunte unicamente attraverso ponticelli in legno e corsi d’acqua.' },
      { title: 'La posta in barca a pertica', detail: 'Ancora oggi nei mesi caldi la consegna postale giornaliera a Lehde avviene a bordo del classico Kahn giallo.' },
      { title: 'Costumi e vita rurale sorabo-lusaziana', detail: 'Esposizione di abiti festivi ricamati, barche tradizionali e orti di rafano e cetrioli.' },
    ],
    curiosities: [
      'A Lehde le antiche famiglie disponevano di imbarcazioni diverse per ogni uso: una chiatta da fieno, una per il bestiame, una barca dei pompieri e persino barche funebri.',
      'Lo scrittore Theodor Fontane definì Lehde una «Venezia in miniatura tra gli ontani», consacrandola già nell’Ottocento come meta letteraria.',
    ],
    galleryNotes: [
      { title: 'Tetti in paglia e ponticelli curvi', detail: 'I casolari in legno scuro con stalle per mucche si riflettono nei canali stretti quanto un sentiero.' },
      { title: 'Orticoltura sugli argini', detail: 'Aiuole rialzate strappate alle paludi producono ancora l’autentico cetriolo dello Spreewald.' },
    ],
    description: {
      presentation:
        'Adagiato su decine di isolette collegate da oltre duecento ponticelli pedonali in legno, il villaggio di Lehde presso Lübbenau custodisce l’anima più autentica dello Spreewald e ospita il più antico museo all’aperto del Brandeburgo.',
      historicalContext:
        'Fondato nel tardo Medioevo da contadini e pescatori sorabi lungo i meandri ramificati della Sprea, Lehde non conobbe strade carrozzabili fino al Novecento: ogni spostamento agricolo, scolastico o religioso avveniva sui canali d’estate o sui pattini d’inverno. Nel 1957, per salvare dall’oblio le architetture tradizionali della Bassa Lusazia, venne istituito qui il Freilandmuseum salvando e riassemblando antiche fattorie autentiche della regione.',
      artAndArchitecture:
        'Le abitazioni presentano la tipica tecnica a Blockbau in robusti tronchi di pino e quercia sigillati con argilla e sormontati da alti tetti in canna palustre o scandole. Gli interni ripropongono le stube riscaldate con stufe in maiolica, gli armadi dipinti delle spose sorabe e le antiche cantine per la conservazione dei cetrioli, affiancati dai recinti per le pecore e dalle rimesse fluviali.',
      visitExperience:
        'Si raggiunge Lehde con una splendida camminata di trenta minuti da Lübbenau lungo i pontili di legno sopra i canali oppure sbarcando direttamente dalle escursioni in barca (Kahnfahrt). Dopo la visita al museo all’aperto, vale la pena sedersi nelle osterie sull’acqua per assaggiare cetrioli marinati freschi alla senape o all’aneto e frittelle di grano saraceno.',
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'An der Dulze 100, frazione insulare di Lübbenau/Spreewald.',
      publicTransport: 'Treno RE2 da Berlino a Lübbenau (Spreewald), poi 25 min a piedi su sentiero segnalato oppure in barca dal Kleiner/Großer Hafen.',
      openingHoursNote: 'Museo all’aperto visitabile da aprile a ottobre, tutti i giorni 10:00–18:00.',
      ticketsNote: 'Villaggio accessibile gratuitamente; museo all’aperto circa 8 euro.',
      officialSite: 'https://www.museumsverbund-lkosl.de',
      accessibility: 'Sentieri rurali su ghiaia fine e prato; alcuni ponticelli in legno presentano gradini.',
      tips: 'Visitare tra le 9:30 e le 11:00 prima dell’arrivo delle grandi chiatte turistiche del mezzogiorno.',
    },
  },
  {
    id: 'cottbus-spremberger-wendisches',
    cityId: 'spreewald-cottbus',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Torre di Spremberg, Teatro Liberty e Museo Sorabo',
    namePl: 'Spremberger Turm & Wendisches Museum',
    zone: 'Canali dello Spreewald e Parco di Branitz',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 51.7586,
    lon: 14.3324,
    highlights: [
      { title: 'Spremberger Turm medievale', detail: 'Torre di guardia duecentesca alta 31 metri sormontata da bastione panoramico sui tetti della Bassa Lusazia.' },
      { title: 'Staatstheater in stile Jugendstil', detail: 'Capolavoro teatrale del 1908 progettato da Bernhard Sehring tra cupole ramate e saloni Liberty.' },
      { title: 'Wendisches Museum', detail: 'Principale museo dedicato alla lingua, musica, scrittura e costumi della minoranza soraba del Brandeburgo.' },
    ],
    curiosities: [
      'A Cottbus (Chóśebuz in sorabo inferiore) tutte le targhe stradali ed edifici pubblici sono rigorosamente bilingui in tedesco e basso-sorabo.',
      'La lanterna rinascimentale sulla cima della Spremberger Turm fu sostituita nel 1823 da Karl Friedrich Schinkel con l’attuale corona merlata neoclassica.',
    ],
    galleryNotes: [
      { title: 'Facciata organica dello Staatstheater', detail: 'Rilievi floreali, timpani ricurvi e tetti verdi di rame formano il più bel monumento Jugendstil della regione.' },
      { title: 'Ricami dorati e copricapi tradizionali', detail: 'Le vetrine del Museo Sorabo mostrano la complessa architettura tessile delle gonne festive delle contadine.' },
    ],
    description: {
      presentation:
        'Oltre al celebissimo Parco di Branitz, il centro storico di Cottbus offre un itinerario compatto di grande interesse culturale tra fortificazioni medievali in laterizio, uno dei più raffinati teatri Jugendstil di Germania e la casa della memoria identitaria soraba.',
      historicalContext:
        'Sorta lungo la grande via commerciale tra Lipsia e Francoforte sull’Oder, Cottbus prosperò per secoli grazie alla manifattura tessile dei panni e divenne dalla metà dell’Ottocento il principale centro politico e culturale dei Sorbi della Bassa Lusazia. Miracolosamente risparmiata in larga parte dai centri industriali moderni nel suo nucleo interno intorno all’Altmarkt e a Schillerplatz, conserva l’eleganza di una vivace città universitaria e teatrale.',
      artAndArchitecture:
        'La Spremberger Turm sorge lungo l’antica cinta muraria con un robusto cilindro in mattoni coronato dal camminamento neoclassico progettato da Schinkel. Poco a sud, su Schillerplatz, il Teatro Statale inaugurato nel 1908 rappresenta una perla del Liberty tedesco con stucchi fluenti, foyer in marmo e acustica integra. Nel vicino Wendisches Museum su Mühlenstraße quaranta sale tematiche illustrano le tradizioni linguistiche, la letteratura e le celebri feste primaverili della comunità slava autoctona.',
      visitExperience:
        'Unendo questa passeggiata cittadina al trasferimento verso Branitz si ottiene una giornata completa e varia: salita mattutina sulla Spremberger Turm per una visuale a 360 gradi, visita di un’ora al Museo Sorabo e sosta caffè nei bistrot attorno alla torre e allo Staatstheater.',
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Centro storico di Cottbus tra Spremberger Straße, Mühlenstraße e Schillerplatz.',
      publicTransport: 'Dalla stazione Cottbus Hbf tram 2/3 o 10 minuti a piedi lungo Bahnhofstraße.',
      openingHoursNote: 'Spremberger Turm 10:00–17:00 (estate fino alle 18:00); Wendisches Museum mar–ven 10:00–17:00, sab–dom 11:00–17:00.',
      ticketsNote: 'Torre 3 euro; Museo Sorabo 5 euro.',
      officialSite: 'https://www.wendisches-museum.de',
      accessibility: 'Museo accessibile tramite ascensore; Spremberger Turm accessibile solo tramite scala a chiocciola.',
      tips: 'Verificare l’eventuale programma pomeridiano o serale allo Staatstheater Cottbus, spesso aperto anche per visite guidate del foyer.',
    },
  },

  // ==================== BRANDEBURGO SULL'HAVEL (+2 -> 5) ====================
  {
    id: 'brandenburg-st-katharinen',
    cityId: 'brandeburgo-havel',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Chiesa di Santa Caterina (St. Katharinen) e Antiche Porte',
    namePl: 'St. Katharinenkirche & Stadttore',
    zone: 'Città Storica sull’Havel e Abbazia di Chorin',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 52.4090,
    lon: 12.5612,
    highlights: [
      { title: 'Gable traforato in mattoni smaltati', detail: 'Uno dei frontoni tardogotici più ricchi dell’intera Germania settentrionale, capolavoro di Hinrich Brunsberg.' },
      { title: 'Altare della Vergine e Fonte Battesimale', detail: 'Pregevoli arredi lignei e bronzei tardomedievali risparmiati dalle guerre.' },
      { title: 'Torre Steintorturm e Rathenower Torturm', detail: 'Possenti porte difensive in laterizio che vigilano ancora gli accessi della Città Nuova e Vecchia.' },
    ],
    curiosities: [
      'Le formelle in terracotta invetriata nera e verde che ornano le facciate esterne della chiesa vengono prodotte ancora oggi in laboratori specializzati per i restauri fedeli.',
      'In tutta la città sono disseminati piccoli bronzi dei «Waldmöpse» (carlini dei boschi), omaggio allo scrittore e umorista Loriot, nativo di Brandenburg an der Havel.',
    ],
    galleryNotes: [
      { title: 'Merletto in terracotta rossa', detail: 'Le nicchie cuspidate del coro di Santa Caterina creano un effetto quasi orefice sotto il sole pomeridiano.' },
      { title: 'Riflessi sui canali della Neustadt', detail: 'Le antiche porte murarie si specchiano ancora nei fossati navigabili collegati alla Havel.' },
    ],
    description: {
      presentation:
        'Cuore monumentale della Città Nuova di Brandenburg an der Havel, la Chiesa di Santa Caterina è considerata dai critici uno dei vertici assoluti del gotico in laterizio (Backsteingotik) in tutta l’Europa settentrionale.',
      historicalContext:
        'Mentre la vicina Dominsel ospitava il vescovado e la Altstadt conservava le prerogative più antiche, la ricca borghesia mercantile della Neustadt di Brandenburg decise nel 1395 di innalzare una nuova parrocchiale che superasse in grandezza ogni altro tempio della Marca. L’impresa fu affidata a Hinrich Brunsberg, il più geniale maestro costruttore del tardo Medioevo tra Pomerania e Brandeburgo, che completò le navate attorno al 1434.',
      artAndArchitecture:
        'L’esterno incanta per le tre monumentali facciate-schermo con pilastri poligonali rivestiti di terracotta invetriata a rilievo, finestroni ogivali altissimi e cappelle laterali coronate da timpani traforati a guglie. L’interno a sala (Hallenkirche) si apre in una luminosità ampia e solenne sotto volte stellari su pilastri slanciati, custodendo il fonte battesimale in bronzo fuso del 1440, vetrate gotiche, l’altare di Hedwig del 1474 e grandi organi ottocenteschi.',
      visitExperience:
        'Da St. Katharinen conviene seguire l’anello delle antiche mura medievali verso le torri Steintorturm e Plauer Torturm, costeggiando i bracci tranquilli della Havel e cercando lungo i ponticelli i divertenti piccoli carlini in bronzo dedicati a Loriot, fino a raggiungere l’Altstadt.',
    },
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Katharinenkirchplatz 2, nel cuore pedonale della Neustadt.',
      publicTransport: 'Tram 1, 2 o 6 dalla stazione Brandenburg Hbf fino a Neustädtischer Markt (6 min).',
      openingHoursNote: 'Aprile–ottobre 10:00–17:00; inverno orario ridotto 11:00–15:00.',
      ticketsNote: 'Ingresso chiesa gratuito o piccola offerta; salita panoramica sui camminamenti quando aperta 3 euro.',
      officialSite: 'https://www.katharinenkirche.de',
      accessibility: 'Navata interna interamente accessibile senza gradini.',
      tips: 'Proseguire a piedi lungo Steinstraße e Hauptstraße fino alla vecchia torre della Steintor e al centro della Altstadt.',
    },
  },
  {
    id: 'brandenburg-pauli-monastero',
    cityId: 'brandeburgo-havel',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Monastero di San Paolo (Pauli-Kloster) e Museo Archeologico',
    namePl: 'Archäologisches Landesmuseum im Paulikloster',
    zone: 'Città Storica sull’Havel e Abbazia di Chorin',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 52.4063,
    lon: 12.5646,
    highlights: [
      { title: 'Chiostro domenicano medievale', detail: 'Complesso conventuale in mattoni del XIII-XIV secolo mirabilmente restaurato dopo i danni bellici.' },
      { title: 'Spade di ferro e corredi slavi e germanici', detail: 'Oltre diecimila reperti dalla preistoria all’età moderna provenienti da tutto il Brandeburgo.' },
      { title: 'Coro senza tetto come sala civica', detail: 'Spazio suggestivo dove volte gotiche e passerelle museali moderne convivono in equilibrio.' },
    ],
    curiosities: [
      'Prima della chiusura del 1945 l’antico convento domenicano ospitava una guarnigione, mentre oggi custodisce anche i resti della celebre nave slava recuperata nei fondali lacustri regionali.',
      'Il restauro premiato architettonicamente ha conservato volutamente le pareti bruciate del 1945 integrate con sottili strutture d’acciaio e vetro.',
    ],
    galleryNotes: [
      { title: 'Arcate del chiostro sul prato', detail: 'Il cortile interno del convento unisce i mattoni rossi medievali alle coperture contemporanee trasparenti.' },
      { title: 'Tesori aurei preistorici', detail: 'Oreficerie dell’età del bronzo esposte con illuminazione scenografica negli ambienti ipogei.' },
    ],
    description: {
      presentation:
        'A due passi da Santa Caterina, il medievale Convento Domenicano di San Paolo ospita oggi il Museo Archeologico Statale del Brandeburgo, offrendo in un solo monumento un’architettura monastica gotica suggestiva e un viaggio di 130.000 anni nella storia dell’Europa centrale.',
      historicalContext:
        'Fondato nel 1286 per volontà dei margravi ascanii e dei frati predicatori sull’area del palazzo principesco della Neustadt, il Paulikloster fu soppresso con la Riforma nel 1560 e adibito nei secoli successivi a scuola superiore e quartiere militare. Gravemente incendiato negli ultimi giorni della Seconda guerra mondiale nell’aprile 1945, rimase per sessant’anni un guscio spettacolare fino al completo recupero museale inaugurato nel 2008.',
      artAndArchitecture:
        'La struttura mantiene le alte pareti perimetrali dell’aula gotica a tre navate, il coro poligonale e il luminoso chiostro conventuale in mattoni rossi a vista. Al suo interno, l’allestimento museale inserisce passerelle sospese e teche trasparenti che guidano il visitatore dalle punte di selce paleolitiche ai tesori principeschi germanici, dagli insediamenti slavi degli Evoli sulla Havel fino ai manufatti della Marca di Brandeburgo.',
      visitExperience:
        'Ideale complemento dopo aver visitato la Cattedrale sulla Dominsel e St. Katharinen: in novanta minuti si attraversano comodamente le epoche più remote della regione godendo anche del silenzio del chiostro e delle terrazze sul canale.',
    },
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Neustädtische Heidestraße 28, al margine sud della Neustadt.',
      publicTransport: 'Tram 2/6 o 8 minuti a piedi verso nord-ovest da Brandenburg Hauptbahnhof.',
      openingHoursNote: 'Martedì–domenica 10:00–17:00 (lunedì chiuso).',
      ticketsNote: 'Ingresso circa 7 euro; gratuito per ragazzi sotto i 18 anni.',
      officialSite: 'https://www.landesmuseum-brandenburg.de',
      accessibility: 'Edificio completamente accessibile tramite ascensori e rampe museali moderne.',
      tips: 'Fermarsi prima al vicino Mühlendamm per ammirare l’intera silhouette della Dominsel riflessa sull’acqua.',
    },
  },

  // ==================== AMBURGO (+3 -> 9) ====================
  {
    id: 'amburgo-kontorhaus-chilehaus',
    cityId: 'amburgo',
    voivodeshipId: 'amburgo',
    nameIt: 'Kontorhausviertel e Chilehaus UNESCO',
    namePl: 'Kontorhausviertel & Chilehaus',
    zone: 'Speicherstadt, Porto e Centro Anseatico',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Speicherstadt and Kontorhaus District with Chilehaus',
      year: 2015,
      criterion: '(iv)',
    },
    lat: 53.5485,
    lon: 10.0029,
    highlights: [
      { title: 'Prua espressionista della Chilehaus', detail: 'Celebre angolo acuto a 10 piani disegnato da Fritz Höger nel 1924 come la prua di un transatlantico in mattoni.' },
      { title: 'Sprinkenhof e Meßberg-Hof', detail: 'Cortili monumentali geometrici ornati da terrecotte dorate e portali dell’Espressionismo in mattoni.' },
      { title: 'Vanity scultoree di Richard Kuöhl', detail: 'Balaustre, condori delle Ande e mascheroni in terracotta invetriata lungo le facciate commerciali.' },
    ],
    curiosities: [
      'L’armatore Henry B. Sloman fece fortuna esportando salnitro dal Cile e per celebrare la propria storia impose che l’edificio portasse il nome dello Stato sudamericano e il condor sullo scalone.',
      'Per la sola Chilehaus furono murati a mano circa 4,8 milioni di mattoni scuri clinker cotti ad alte temperature nell’Oldenburg.',
    ],
    galleryNotes: [
      { title: 'Angolo orientale a coltello', detail: 'Posizionandosi davanti all’incrocio di Pumpen l’edificio sembra avanzare sopra il marciapiede come una nave.' },
      { title: 'Gabbie delle scale curve', detail: 'All’interno gli scaloni a spirale in clinker mostrano giochi cromatici e ritmi espressionisti impeccabili.' },
    ],
    description: {
      presentation:
        'Immediatamente a nord dei canali della Speicherstadt e iscritto insieme a essa nel Patrimonio Mondiale UNESCO, il Kontorhausviertel è il primo quartiere europeo concepito interamente come centro direzionale moderno per uffici marittimi, e trova nella celebre Chilehaus il capolavoro supremo dell’Espressionismo in laterizio.',
      historicalContext:
        'Tra il 1920 e il 1938 Amburgo demolì un vecchio quartiere operaio insalubre e affollato alle spalle del porto per sostituirlo con isolati compatti di uffici destinati alle compagnie di navigazione e ai commercianti d’oltremare. Nel 1922-1924, in pieno periodo di iperinflazione, l’architetto Fritz Höger costruì per il magnate Henry B. Sloman la straordinaria Chilehaus su un lotto irregolare attraversato da una strada.',
      artAndArchitecture:
        'Il linguaggio del Backsteinexpressionismus fonde rigore funzionalista e slancio scultoreo: la Chilehaus arretra progressivamente gli ultimi piani a terrazze e proietta verso est la celeberrima punta a prua navale, ritmata da pilastri verticali slanciatissimi che creano ombre nette. Nei complessi gemelli dello Sprinkenhof e del Mohlenhof si ammirano cortili interni rivestiti di ceramica invetriata, archi parabolici, rilievi d’oro e statue dedicate al lavoro marittimo.',
      visitExperience:
        'La visita è libera, suggestiva a ogni ora e ideale da percorrere a piedi entrando negli androni e nei grandi cortili aperti al pubblico durante gli orari d’ufficio feriali per osservare le straordinarie scale elicoidali dell’epoca Weimar prima di attraversare il ponte verso la Speicherstadt.',
    },
    practical: {
      recommendedTime: '45–75 min',
      locationAndAccess: 'Fischertwiete 2 / Meßberg, tra la stazione centrale e il canale della Speicherstadt.',
      publicTransport: 'U-Bahn U1 fermata Meßberg (uscita diretta sulla Chilehaus) o U4/S-Bahn Hauptbahnhof.',
      openingHoursNote: 'Esterni e cortili principali sempre visibili; androni interni aperti nei giorni feriali 8:00–18:00.',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://www.chilehaus.de',
      accessibility: 'Marciapiedi e cortili pianeggianti; piani storici delle scale interne non accessibili senza permesso d’ufficio.',
      tips: 'Entrare almeno nello scalone B della Chilehaus e nei tre grandi cortili dello Sprinkenhof per cogliere la monumentalità verticale del mattone.',
    },
  },
  {
    id: 'amburgo-alter-elbtunnel-st-pauli',
    cityId: 'amburgo',
    voivodeshipId: 'amburgo',
    nameIt: 'Vecchio Tunnel sotto l’Elba (Alter Elbtunnel) e Fischmarkt',
    namePl: 'St. Pauli-Elbtunnel & Altonaer Fischmarkt',
    zone: 'Speicherstadt, Porto e Centro Anseatico',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 53.5458,
    lon: 9.9665,
    highlights: [
      { title: 'Due gallerie subfluviali del 1911', detail: '426 metri di passaggio pedonale e ciclabile a 24 metri sotto il letto navigabile dell’Elba.' },
      { title: 'Ascensori industriali d’epoca', detail: 'Quattro grandi montacarichi storici in acciaio e cupola verde rame sui pontili di Landungsbrücken.' },
      { title: 'Mercato domenicale del Fischmarkt', detail: 'Storico mercato mattutino dal 1703 con banditori d’asta rumorosi nella pescheria ottocentesca di Altona.' },
    ],
    curiosities: [
      'Le pareti interne in maiolica delle due canne del tunnel recano decine di rilievi ceramici con granchi, pesci, rane e figure legate al lavoro portuale per rompere la monotonia del sottosuolo.',
      'La domenica mattina al Fischmarkt le aste cominciano alle 5:00 in estate e si fondono con concerti rock dal vivo dentro la Fischauktionshalle del 1896.',
    ],
    galleryNotes: [
      { title: 'Prospettiva infinita sotto l’Elba', detail: 'Il tubo perfettamente cilindrico rivestito di mattonelle smaltate crea una fuga ottica suggestiva.' },
      { title: 'Vista skyline dal lato Steinwerder', detail: 'Uscendo all’estremità sud del tunnel si abbraccia l’intero panorama della Elbphilharmonie e del porto storico.' },
    ],
    description: {
      presentation:
        'Inaugurato nel 1911 come miracolo dell’ingegneria europea, il Vecchio Tunnel sotto l’Elba (St. Pauli-Elbtunnel) permette di attraversare a piedi o in bicicletta il grande fiume commerciale a ventiquattro metri di profondità fino ai cantieri navali della riva sud.',
      historicalContext:
        'Alla fine dell’Ottocento le decine di migliaia di operai dei cantieri Blohm+Voss sulla riva meridionale dell’Elba dovevano affidarsi a traghetti lenti e spesso bloccati dalla nebbia o dalle maree, causando gravi ritardi industriali. L’ingegnere Otto Stockhausen progettò così il primo tunnel fluviale europeo con grandi pozzi verticali a pressione d’aria, inaugurato dall’imperatore nel settembre 1911.',
      artAndArchitecture:
        'L’ingresso settentrionale accanto ai pontili di Landungsbrücken si annuncia con un elegante edificio ottagonale a cupola verde rame e dettagli tardo-Liberty. Scesi tramite le scale circolari o i grandi ascensori elettrici storici, si percorre una delle due gallerie parallele lunghe 426 metri, interamente rivestite in piastrelle lucide e adornate ogni pochi metri da formelle in terracotta raffiguranti la fauna dell’Elba e attrezzi portuali.',
      visitExperience:
        'L’attraversamento andata e ritorno richiede circa mezz’ora ed è imperdibile per raggiungere il belvedere di Steinwerder da cui fotografare l’intero waterfront di Amburgo con la sagoma del Michel e della Elbphilharmonie sullo sfondo. La domenica mattina presto si combina magnificamente con i banchi festosi dell’Altonaer Fischmarkt poco più a ovest.',
    },
    practical: {
      recommendedTime: '45 min (2 ore con Fischmarkt)',
      locationAndAccess: 'Bei den St. Pauli-Landungsbrücken, adiacente all’edificio degli orologi del porto.',
      publicTransport: 'U-Bahn U3, S-Bahn S1/S3 o traghetto HVV fermata Landungsbrücken.',
      openingHoursNote: 'Aperto a pedoni e ciclisti 24 ore su 24 tutti i giorni; Fischmarkt solo la domenica 5:00–9:30 (inverno 7:00–9:30).',
      ticketsNote: 'Completamente gratuito per pedoni e ciclisti.',
      officialSite: 'https://www.hamburg-port-authority.de',
      accessibility: 'Completamente accessibile mediante i grandi ascensori storici agli ingressi nord e sud.',
      tips: 'Uscire sempre sul piazzale del lato sud (Steinwerder): la vista verso la città e il traffico delle grandi portacontainer è impagabile.',
    },
  },
  {
    id: 'amburgo-kunsthalle-krameramtsstuben',
    cityId: 'amburgo',
    voivodeshipId: 'amburgo',
    nameIt: 'Hamburger Kunsthalle e Vicoli Storici Krameramtsstuben',
    namePl: 'Hamburger Kunsthalle & Krameramtsstuben',
    zone: 'Alster, Municipio e Quartieri di St. Pauli',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 53.5551,
    lon: 10.0029,
    highlights: [
      { title: '«Viandante sul mare di nebbia» di Friedrich', detail: 'La più ricca collezione mondiale del Romanticismo tedesco di Caspar David Friedrich e Philipp Otto Runge.' },
      { title: 'Galleria del Contemporaneo di Ungers', detail: 'Cubo bianco minimalista collegato all’edificio storico ottocentesco con installazioni del XX-XXI secolo.' },
      { title: 'Krameramtsstuben del XVII secolo', detail: 'Ultimo cortile superstite delle antiche case a graticcio di Amburgo ai piedi del Michel.' },
    ],
    curiosities: [
      'Le piccole case a schiera delle Krameramtsstuben furono edificate tra il 1620 e il 1700 dalla corporazione dei merciai per offrire alloggi dignitosi e legna alle vedove dei soci defunti.',
      'La Kunsthalle nacque interamente dall’iniziativa civica dei mercanti e collezionisti borghesi amburghesi senza alcuna origine principesca o reale.',
    ],
    galleryNotes: [
      { title: 'Sale dedicate a Caspar David Friedrich', detail: 'Accanto al Viandante figurano capolavori come il Mare di ghiaccio, esposti in sale raccolte e ben illuminate.' },
      { title: 'Stradine a graticcio tra mattoni scuri', detail: 'Le Krameramtsstuben mostrano come appariva Amburgo prima del Grande Incendio del 1842 e dei bombardamenti.' },
    ],
    description: {
      presentation:
        'Adagiata tra il bacino dell’Außenalster e la stazione centrale, la Hamburger Kunsthalle custodisce uno dei patrimoni pittorici più completi della Germania, dal gotico di Meister Francke ai grandi simboli del Romanticismo di Caspar David Friedrich fino all’arte contemporanea internazionale.',
      historicalContext:
        'Fondata nel 1850 da un’associazione di cittadini mecenati e trasferita nel 1869 nel palazzo neorinascimentale affacciato sull’Alster, la pinacoteca fu guidata da storici dell’arte visionari come Alfred Lichtwark, promotore entusiasta degli impressionisti tedeschi Liebermann e Corinth. Nel 1997 si è aggiunta la luminosa Galerie der Gegenwart progettata da Oswald Mathias Ungers. Sul versante opposto del centro, vicino al Michel, le Krameramtsstuben sopravvivono invece come prezioso testimone del Seicento mercantile scampato al fuoco del 1842.',
      artAndArchitecture:
        'Il percorso museale si articola su tre corpi collegati da gallerie sotterranee: l’edificio principale in mattoni giallastri di stile neoclassico-rinascimentale, l’ala del 1919 e il rigoroso cubo geometrico di calcare con corte vetrata della sezione contemporanea. Le collezioni toccano la pittura olandese del Seicento, il celebre ciclo romantico tedesco di Friedrich e Runge, i ponti verso Munch, Klee, Beckmann e la Pop Art americana. Nelle Krameramtsstuben, invece, strette facciate a graticcio in mattoni e legno incorniciano un vicolo cieco acciottolato.',
      visitExperience:
        'Alla Kunsthalle è bene dedicare almeno due ore iniziando dall’ala degli Antichi Maestri e del Romanticismo tedesco per evitare la stanchezza museale; nel pomeriggio una sosta nelle Krameramtsstuben offre un contrasto delizioso tra piccole botteghe di stampe antiche e caffè in legno scuro.',
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Kunsthalle presso Glockengießerwall 5 (lato stazione); Krameramtsstuben in Krayenkamp 10 vicino al Michel.',
      publicTransport: 'Tutte le linee S-Bahn/U-Bahn a Hauptbahnhof (Kunsthalle) e U3 Rödingsmarkt/Baumwall (Krameramtsstuben).',
      openingHoursNote: 'Kunsthalle martedì–domenica 10:00–18:00 (giovedì fino alle 21:00); cortile Krameramtsstuben sempre accessibile.',
      ticketsNote: 'Kunsthalle circa 16 euro (gratis fino ai 18 anni); vicoli Krameramtsstuben gratuiti.',
      officialSite: 'https://www.hamburger-kunsthalle.de',
      accessibility: 'Kunsthalle completamente accessibile con ascensori; Krameramtsstuben pianeggiante all’esterno, antiche soglie strette.',
      tips: 'Sfruttare l’apertura serale del giovedì alla Kunsthalle fino alle 21:00 per ammirare i dipinti di Friedrich in un silenzio quasi assoluto.',
    },
  },

  // ==================== BREMA (+2 -> 6) ====================
  {
    id: 'brema-worpswede-colonia',
    cityId: 'brema',
    voivodeshipId: 'brema',
    nameIt: 'Colonia degli Artisti di Worpswede e Brughiera Teufelsmoor',
    namePl: 'Künstlerkolonie Worpswede',
    zone: 'Piazza del Mercato, Schnoor e Dintorni sul Weser',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'ambientale', 'storico'],
    lat: 53.2217,
    lon: 8.9286,
    highlights: [
      { title: 'Barkenhoff di Heinrich Vogeler', detail: 'Villa bianco-verde in stile Jugendstil che accolse Rainer Maria Rilke, Paula Modersohn-Becker e gli artisti della brughiera.' },
      { title: 'Große Kunstschau di Bernhard Hoetger', detail: 'Architettura espressionista in laterizio a gradoni esposta al sole delle torbiere.' },
      { title: 'Gite in Torfkahn sul fiume Hamme', detail: 'Navigazione lenta a bordo delle tradizionali barche nere a vela bruna usate un tempo per trasportare la torba.' },
    ],
    curiosities: [
      'A Worpswede visse e dipinse Paula Modersohn-Becker, oggi riconosciuta fra le pioniere mondiali del primo espressionismo femminile.',
      'Le barche della torba erano dotate di vele scure tinte con corteccia di quercia per resistere all’umidità costante delle paludi del Teufelsmoor.',
    ],
    galleryNotes: [
      { title: 'Betulle d’argento e canali scuri', detail: 'La luce bassa del Mare del Nord conferisce ai cieli della brughiera tonalità madreperlacee molto amate dai pittori.' },
      { title: 'Tetti di paglia e laterizio espressionista', detail: 'In pochi ettari convivono ville da favola ottocentesche e architetture in cotto di Bernhard Hoetger.' },
    ],
    description: {
      presentation:
        'A soli venti chilometri a nord-est di Brema, tra le betulle e i canali torbosi del Teufelsmoor, il villaggio di Worpswede ospita una delle colonie artistiche più famose d’Europa, fondata nel 1889 da giovani pittori ribelli alle accademie urbane.',
      historicalContext:
        'Alla ricerca di una natura intatta e di luce pura en plein air, Fritz Mackensen, Otto Modersohn e Hans am Ende si stabilirono in questo villaggio rurale poverissimo, subito raggiunti da Paula Modersohn-Becker, Heinrich Vogeler e dal poeta Rainer Maria Rilke. Da allora Worpswede divenne il laboratorio dell’arte moderna nord-tedesca, intrecciando Jugendstil, Espressionismo e utopie sociali comunitarie fino agli anni Trenta.',
      artAndArchitecture:
        'Il paesaggio costruito porta la firma visionaria di Heinrich Vogeler, che trasformò la cascina rurale del Barkenhoff nel centro della sua opera d’arte totale tra vetrate, giardini di rose e saloni bianchi, e di Bernhard Hoetger, autore delle stravaganti architetture in mattoni a forme organiche della Große Kunstschau e del Kaffee Worpswede (detto «Café Verrückt», il caffè pazzo). La Haus im Schluh e la Kunsthalle completano l’offerta museale con centinaia di tele en plein air.',
      visitExperience:
        'La giornata a Worpswede scorre lenta tra i quattro musei del circuito artistico, le botteghe di ceramica lungo Bergstraße, la salita tra le querce del Weyerberg e una navigazione pomeridiana lungo i canali del fiume Hamme a bordo delle storiche barche nere per la torba.',
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Worpswede, 22 km a nord-est di Brema lungo la strada per Bremervörde.',
      publicTransport: 'Autobus diretto BSAG/EVB linea 670 da Bremen Hauptbahnhof (35–40 min) fino al centro di Worpswede; d’estate treno storico Moorexpress nel weekend.',
      openingHoursNote: 'Musei di Worpswede generalmente martedì–domenica 10:00–17:00/18:00.',
      ticketsNote: 'Biglietto cumulativo «Vier Museen» circa 18–20 euro per visitare tutte le collezioni principali.',
      officialSite: 'https://www.worpswede-museen.de',
      accessibility: 'Il Barkenhoff e la Große Kunstschau sono dotati di accessi moderni; sentieri rurali pianeggianti.',
      tips: 'Provare la torta tradizionale di mele o grano saraceno nella veranda del Café Worpswede progettato da Hoetger.',
    },
  },
  {
    id: 'brema-schlachte-kunsthalle',
    cityId: 'brema',
    voivodeshipId: 'brema',
    nameIt: 'Lungofiume Schlachte, Mulino am Wall e Kunsthalle Bremen',
    namePl: 'Schlachte, Wallanlagen & Kunsthalle Bremen',
    zone: 'Piazza del Mercato, Schnoor e Dintorni sul Weser',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 53.0736,
    lon: 8.8087,
    highlights: [
      { title: 'Kunsthalle Bremen', detail: 'Pinacoteca d’eccellenza con capolavori di Dürer, Delacroix, Monet, Van Gogh, Munch e gli artisti di Worpswede.' },
      { title: 'Promenade fluviale della Schlachte', detail: 'Antica banchina commerciale anseatica sul Weser fiancheggiata da velieri storici e Biergarten all’aperto.' },
      { title: 'Mühle am Wall nei giardini murari', detail: 'Mulino a vento del 1898 circondato dalle antiche aiuole dei bastioni seicenteschi trasformati in parco.' },
    ],
    curiosities: [
      'Il nome Schlachte deriva dall’antico termine basso-tedesco «Slachte», che indicava i pali di legno conficcati nel fango per rafforzare gli argini contro le piene del Weser.',
      'Il parco lineare dei Wallanlagen fu il primo parco pubblico di Germania realizzato sui vecchi terrapieni di una fortezza (1802) su progetto di Isaak Altmann.',
    ],
    galleryNotes: [
      { title: 'Alberi dei velieri alla Schlachte', detail: 'Al tramonto le luci delle imbarcazioni storiche come la nave Alexander von Humboldt illuminano il lungofiume.' },
      { title: 'Cupola e luce zenitale alla Kunsthalle', detail: 'Le grandi sale ottocentesche e le ali moderne espongono insieme i classici francesi e la secessione di Brema.' },
    ],
    description: {
      presentation:
        'A corona della città vecchia tra la stazione e il grande fiume Weser, questa triade unisce il massimo tempio artistico bremense alla verde cintura dei bastioni storici e alla vivace passeggiata portuaria della Schlachte.',
      historicalContext:
        'Sorta nel XIII secolo come porto interno della città libera anseatica, la Schlachte vide per secoli lo sbarco di tessuti, vino renano e grano prima dello spostamento dei grandi traffici marittimi verso Bremerhaven nell’Ottocento. Negli stessi decenni la borghesia mercantile liberale bremense smantellò le mura per creare il parco dei Wallanlagen e fondò nel 1849 la Kunsthalle, uno dei primi musei privati aperti alla collettività.',
      artAndArchitecture:
        'La Kunsthalle Bremen combina la solida facciata neorinascimentale del 1902 con i nuovi padiglioni minimalisti laterali aggiunti nel 2011; dentro custodisce una delle collezioni tedesche più ricche dell’arte dell’Ottocento francese e tedesco, inclusa la celebre serie di Paula Modersohn-Becker. Seguendo poi il fossato ad arco dei Wallanlagen s’incontra il romantico Mulino am Wall a cinque piani, prima di sbucare lungo il Weser presso le arcate e i pontili della Schlachte dove attracca il celebre veliero verde Alexander von Humboldt.',
      visitExperience:
        'L’itinerario disegna una passeggiata a ferro di cavallo di rara qualità urbana: mattina tra le opere di Monet, Liebermann e Beckmann alla Kunsthalle, pranzo rilassato al caffè dentro lo storico mulino sul fossato e tardo pomeriggio lungo la Schlachte per una birra Becks sul pontile galleggiante o l’imbarco sul battello fluviale.',
    },
    practical: {
      recommendedTime: '2–3 ore',
      locationAndAccess: 'Am Wall 207 (Kunsthalle e Parco) e banchina Schlachte lungo il Weser tra Bürgermeister-Smidt-Brücke e Wilhelm-Kaisen-Brücke.',
      publicTransport: 'Tram 2/3 fermata Theater am Goetheplatz (Kunsthalle) oppure Am Brill (Schlachte); 10 min a piedi da Hauptbahnhof.',
      openingHoursNote: 'Kunsthalle martedì 10:00–21:00, mer–dom 10:00–17:00 (lunedì chiuso); parco e lungofiume sempre accessibili.',
      ticketsNote: 'Kunsthalle circa 14 euro (ridotto studenti); passeggiate su Schlachte e Wallanlagen gratuite.',
      officialSite: 'https://www.kunsthalle-bremen.de',
      accessibility: 'Kunsthalle e passerella fluviale della Schlachte interamente accessibili.',
      tips: 'Dalla Schlachte nei weekend estivi salpano i battelli verso Vegesack o il grande porto marittimo di Bremerhaven.',
    },
  },

  // ==================== LUBECCA (+3 -> 7) ====================
  {
    id: 'lubecca-ospedale-santo-spirito',
    cityId: 'lubecca',
    voivodeshipId: 'schleswig-holstein',
    nameIt: 'Ospedale dello Spirito Santo (Heiligen-Geist-Hospital) e San Giacomo',
    namePl: 'Heiligen-Geist-Hospital & St. Jakobi',
    zone: 'Isola Storica UNESCO e Marienkirche',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico', 'religioso'],
    unesco: {
      officialName: 'Hanseatic City of Lübeck',
      year: 1987,
      criterion: '(iv)',
    },
    lat: 53.8707,
    lon: 10.6889,
    highlights: [
      { title: 'Corsia dei poveri con cabine lignee', detail: 'La più antica istituzione assistenziale medievale conservata d’Europa, con 140 piccole cellette ottocentesche nella grande navata gotica.' },
      { title: 'Facciata a quattro guglie su Koberg', detail: 'Slanciato prospetto triangolare del 1286 sormontato da torrette in cotto verde e rosso.' },
      { title: 'Chiesa dei Marinai St. Jakobi', detail: 'Ospita due organi storici originali suonati da Dietrich Buxtehude e la scialuppa commemorativa del veliero Pamir.' },
    ],
    curiosities: [
      'L’Ospedale dello Spirito Santo fu talmente ben finanziato da mercanti e armatori anseatici da restare attivo come casa di riposo per anziani fino agli anni Settanta del Novecento.',
      'Nella chiesa dirimpettaia di San Giacomo si trova ancora intatta una lancia di salvataggio contorta del celebre veliero scuola Pamir, affondato in un uragano atlantico nel 1957.',
    ],
    galleryNotes: [
      { title: 'Prospettiva delle cabine di legno', detail: 'Quattro file lunghe oltre ottanta metri di minuscole stanzette ordinate sotto il soffitto ligneo altissimo creano un colpo d’occhio unico.' },
      { title: 'Affreschi nella cappella d’ingresso', detail: 'Prima della corsia ospedaliera, una luminosa chiesa a due navate custodisce dipinti murali gotici intatti.' },
    ],
    description: {
      presentation:
        'Affacciato sulla storica piazza di Koberg, nella metà settentrionale dell’isola UNESCO di Lubecca, l’Ospedale dello Spirito Santo costituisce un monumento eccezionale della solidarietà civica medievale anseatica, completato proprio davanti dalla chiesa dei navigatori di San Giacomo.',
      historicalContext:
        'Costruito nel 1286 con le grandi donazioni dei mercanti anseatici di Lubecca, l’ospizio garantiva vitto, alloggio e cure gratuite a oltre cento anziani e indigenti della città libera imperiale. Poiché anche quest’area rimase immune dai bombardamenti del marzo 1942 che devastarono la parte meridionale dell’isola, il complesso conserva quasi intatte le strutture trecentesche, gli affreschi e gli arredi lignei.',
      artAndArchitecture:
        'All’esterno il prospetto occidentale mostra tre grandi timpani ogivali coronati da quattro esili torricelle di coronamento. Superata la chiesa d’ingresso a volte gotiche decorata da affreschi trecenteschi e vetrate, si entra nella monumentale Langes Haus: una navata lunga 88 metri illuminata da alte bifore dove intorno al 1820 furono allestite quattro file simmetriche di minuscole cellette in legno chiaro (Kabäuschen) che permettevano privacy e calore agli ospiti.',
      visitExperience:
        'L’ingresso è immediato e sorprendente: si possono visitare le cellette lasciate aperte con arredi originali dell’Ottocento prima di attraversare Koberg per entrare nella St. Jakobikirche, ascoltare se possibile una prova sui grandi organi barocchi e sostare nella cappella dei marinai.',
    },
    practical: {
      recommendedTime: '45–60 min',
      locationAndAccess: 'Am Koberg 11, sull’asse settentrionale dell’isola storica di Lubecca.',
      publicTransport: 'Autobus urbani da Lübeck Hbf fermata Koberg oppure 15 min a piedi attraverso la Breite Straße.',
      openingHoursNote: 'Ospedale e San Giacomo generalmente mar–dom 10:00–17:00 (inverno 10:00–16:00, lunedì chiuso).',
      ticketsNote: 'Ingresso libero o piccola donazione volontaria (circa 2–3 euro durante mostre temporanee).',
      officialSite: 'https://www.luebeck.de',
      accessibility: 'Piani terra dell’ospedale e navata di San Giacomo perfettamente accessibili.',
      tips: 'A fine novembre-inizio dicembre il Langes Haus dell’Ospedale ospita uno dei mercatini artigianali di Natale più affascinanti della Germania.',
    },
  },
  {
    id: 'lubecca-duomo-san-pietro',
    cityId: 'lubecca',
    voivodeshipId: 'schleswig-holstein',
    nameIt: 'Duomo di Lubecca (Lübecker Dom) e Chiesa di San Pietro',
    namePl: 'Lübecker Dom & St. Petri',
    zone: 'Isola Storica UNESCO e Marienkirche',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    unesco: {
      officialName: 'Hanseatic City of Lübeck',
      year: 1987,
      criterion: '(iv)',
    },
    lat: 53.8608,
    lon: 10.6856,
    highlights: [
      { title: 'Croce Trionfale di Bernt Notke (1477)', detail: 'Scultura lignea policroma alta ben diciassette metri sospesa sotto l’arco trionfale gotico.' },
      { title: 'Fonte romanico e Altare di Memling', detail: 'Insigni opere sacre del Medioevo nordico tra il fondatore Enrico il Leone e i maestri fiamminghi.' },
      { title: 'Torre panoramica di St. Petri', detail: 'Ascensore rapido fino a 50 metri d’altezza sulla terrazza che abbraccia tutte le «Sette Torri» anseatiche.' },
    ],
    curiosities: [
      'Quando Enrico il Leone posò la prima pietra del Duomo nel 1173 fu la prima grande chiesa in mattoni eretta lungo l’intera fascia costiera del Mar Baltico.',
      'Le grandi statue degli angeli e dei santi sulla Croce Trionfale di Notke furono calate in tempo in un rifugio sotterraneo nel 1942, salvandosi miracolosamente dal rogo del Duomo.',
    ],
    galleryNotes: [
      { title: 'Colosso intagliato di Notke', detail: 'Dalla navata centrale l’immensa croce lignea pende dall’alto quasi come una quinta teatrale gotica.' },
      { title: 'Dalla terrazza di San Pietro', detail: 'Il panorama restituisce a colpo d’occhio la forma a mandorla dell’isola storica stretta fra i canali del Trave.' },
    ],
    description: {
      presentation:
        'Fondato da Enrico il Leone nel 1173 all’estremità meridionale dell’isola, il Duomo di Lubecca (Lübecker Dom) è la cattedrale più antica dell’intera città anseatica e custodisce insieme alla vicina San Pietro due fra le meraviglie sacre e panoramiche del Baltico.',
      historicalContext:
        'Consacrata originariamente come basilica romanica in mattoni di stampo sassone e ampliata tra il XIII e il XIV secolo in un vasto coro gotico a sala voluto dai vescovi principi, la cattedrale rivaleggiava di continuo in potere civico con la borghese Marienkirche. Gravemente danneggiato dalle bombe incendiarie della Domenica delle Palme del 1942, il Duomo fu ricostruito con tenacia fino al 1982 conservando i suoi tesori mobili messi al sicuro.',
      artAndArchitecture:
        'Le due torri gemelle alte 115 metri svettano sopra i prati verdi dei bastioni meridionali. Dentro, l’austera navata romanica si fonde con l’ariosa abside gotica dove domina il colossale Gruppo della Croce Trionfale intagliato da Bernt Notke nel 1477: un’opera lunga diciassette metri gremita di profeti, evangelisti e figure realistiche attorno al Crocifisso. Di notevole valore sono anche il pulpito rinascimentale in alabastro e il coro della cappella nord.',
      visitExperience:
        'La visita al Duomo prosegue con una passeggiata tranquilla lungo il laghetto degli argini (Mühlenteich) verso i vicoli meridionali e raggiunge in dieci minuti la chiesa sconsacrata di St. Petri, oggi spazio espositivo celebre per l’ascensore che sale alla piattaforma di 50 metri con vista indimenticabile sui cinque grandi campanili dell’isola.',
    },
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Mühlendamm 2-6 (Duomo) e Petrikirchhof 4 (St. Petri) nel settore sud-ovest dell’isola.',
      publicTransport: 'Autobus da Lübeck Hbf fermata Dom/Museum oppure Kohlmarkt; 12 min a piedi da Holstentor.',
      openingHoursNote: 'Duomo tutti i giorni 10:00–17:00/18:00; torre panoramica di St. Petri tutti i giorni 9:00–19:00 (estate fino alle 20:00).',
      ticketsNote: 'Duomo ingresso gratuito (offerta gradita); torre di St. Petri circa 5 euro.',
      officialSite: 'https://www.domzuluebeck.de',
      accessibility: 'Navata del Duomo accessibile; torre di St. Petri dotata di ascensore fino quasi alla terrazza (ultimi pochi gradini).',
      tips: 'Salire sulla torre di St. Petri mezz’ora prima del tramonto per vedere il sole calare dietro la porta Holstentor.',
    },
  },
  {
    id: 'lubecca-hansemuseum-saline',
    cityId: 'lubecca',
    voivodeshipId: 'schleswig-holstein',
    nameIt: 'Museo Europeo della Lega Anseatica (Hansemuseum) e Magazzini del Sale',
    namePl: 'Europäisches Hansemuseum & Salzspeicher',
    zone: 'Cultura, Quartieri e Costa sul Baltico',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Hanseatic City of Lübeck',
      year: 1987,
      criterion: '(iv)',
    },
    lat: 53.8739,
    lon: 10.6894,
    highlights: [
      { title: 'Scenografie immersivo-storiche della Hansa', detail: 'Ricostruzioni fedeli dei fondaci mercantili di Novgorod, Bruges, Bergen e Londra attraverso quattro secoli.' },
      { title: 'Burgkloster medievale integrato', detail: 'Antico convento domenicano del 1229 incorporato nel percorso museale moderno firmato da Andreas Heller.' },
      { title: 'Salzspeicher sul Trave', detail: 'Sei iconici magazzini rinascimentali in mattoni accanto al Holstentor che stoccavano l’«oro bianco» di Lüneburg.' },
    ],
    curiosities: [
      'Il monopolio del sale estratto a Lüneburg e conservato nei magazzini di Lubecca rese possibile salare le aringhe baltiche, creando la base economica dell’intero impero mercantile anseatico.',
      'I tetti a timpano scosceso dei sei Salzspeicher furono usati come scenografia gotica nel capolavoro espressionista muto «Nosferatu» di Murnau del 1922.',
    ],
    galleryNotes: [
      { title: 'Cortine rosse sulla riva occidentale', detail: 'Le sei facciate a gradoni dei Magazzini del Sale affiancano perfettamente le torri rotonde del Holstentor.' },
      { title: 'Camminamenti panoramici del Burgkloster', detail: 'Dal tetto del museo la vista abbraccia la curva intera del fiume Trave e il porto vecchio.' },
    ],
    description: {
      presentation:
        'All’estremità settentrionale dell’isola presso l’antico convento del Burgkloster sorge il più vasto museo al mondo dedicato alla storia della Lega Anseatica, idealmente collegato ai celebri Magazzini del Sale che costeggiano il ponte della porta Holstentor.',
      historicalContext:
        'Tra il XIII e il XVI secolo Lubecca guidò come «Regina della Hansa» una rete di quasi duecento città mercantili dal Mare del Nord alla Russia, governando commerci marittimi senza possedere quasi un esercito proprio ma tramite privilegi, flotte di cocche e un diritto marittimo condiviso. Per comprenderne l’economia basta osservare gli imponenti Salzspeicher (1579–1745) lungo l’Obertrave, dove giungeva via canale il prezioso sale di Lüneburg diretto alle peschiere della Scandinavia.',
      artAndArchitecture:
        'Inaugurato nel 2015, l’Europäisches Hansemuseum si incastona nel fianco scosceso dell’antico monastero domenicano del 1229 con volumi rigorosi in cemento architettonico e mattoni cotti a mano su progetto di Andreas Heller. All’interno le ricostruzioni a grandezza naturale delle stazioni commerciali di Novgorod, Londra (Steelyard), Bruges e Bergen dialogano con pergamene originali, monete, bilance e reperti archeologici emersi dagli scavi in loco.',
      visitExperience:
        'Un itinerario completo comincia all’ingresso del Hansemuseum per circa due ore di percorso storico guidato o interattivo (anche in più lingue tramite card personale), prosegue lungo la banchina del Trave passando davanti ai velieri museali d’epoca e termina all’ombra dei sei storici Magazzini del Sale ai piedi del Holstentor.',
    },
    practical: {
      recommendedTime: '2–2,5 ore',
      locationAndAccess: 'An der Untertrave 1 (Hansemuseum) e An der Obertrave presso il ponte Holstentor (Salzspeicher).',
      publicTransport: 'Autobus da Lübeck Hbf fermata Burgtor o Gustav-Radbruch-Platz.',
      openingHoursNote: 'Hansemuseum tutti i giorni 10:00–18:00; Salzspeicher visibili sempre esternamente lungo la riva.',
      ticketsNote: 'Hansemuseum circa 15 euro (incluso Burgkloster e biglietto guida interattiva).',
      officialSite: 'https://www.hansemuseum.eu',
      accessibility: 'Museo interamente accessibile con ampi ascensori.',
      tips: 'All’ingresso del museo è possibile scegliere gratuitamente il tema narrativo personale (es. sale, pellicce o merluzzo) sulla tessera interattiva.',
    },
  },

  // ==================== KIEL & MARE DEI WADDEN (+2 -> 5) ====================
  {
    id: 'kiel-porto-laboe',
    cityId: 'kiel-mare-wadden',
    voivodeshipId: 'schleswig-holstein',
    nameIt: 'Fiordo di Kiel, Canale Nord-Ostsee e Memoriale di Laboe',
    namePl: 'Kieler Förde, Nord-Ostsee-Kanal & Marine-Ehrenmal Laboe',
    zone: 'Mare dei Wadden e Storia Marittima dello Schleswig',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'ambientale'],
    lat: 54.4122,
    lon: 10.2307,
    highlights: [
      { title: 'Memoriale Navale di Laboe e Sommergibile U-995', detail: 'Torre espressionista di 72 metri sulla spiaggia con sottomarino originale visitabile della Seconda guerra mondiale.' },
      { title: 'Chiuse di Kiel-Holtenau', detail: 'Ingresso orientale del canale artificiale più trafficato al mondo tra il Mare del Nord e il Mar Baltico.' },
      { title: 'Lungomare Kiellinie e Museo Marittimo', detail: 'Passeggiata sul fiordo animata ogni giugno dalla Kieler Woche, massima regata velica mondiale.' },
    ],
    curiosities: [
      'Il Nord-Ostsee-Kanal (Canale di Kiel), inaugurato nel 1895 e lungo 98 chilometri, fa risparmiare alle navi oltre 460 chilometri di circumnavigazione della Danimarca.',
      'Il sommergibile U-995 arenato sulla spiaggia davanti al Memoriale di Laboe è l’ultimo U-Boot di tipo VIIC rimasto al mondo.',
    ],
    galleryNotes: [
      { title: 'Torre curva di Laboe sul mare', detail: 'La torre in mattoni a forma di prua e timone si staglia solitaria fra dune e sabbia bianca.' },
      { title: 'Giganti mercantili alle chiuse', detail: 'Dalle passerelle panoramiche di Holtenau si osservano a pochi metri le navi portacontainer entrare nelle conche.' },
    ],
    description: {
      presentation:
        'Affacciata su un profondo fiordo naturale lungo diciassette chilometri, la capitale dello Schleswig-Holstein è la capitale velica e navale della Germania baltica, dove la storia marittima si osserva dal vivo tra chiuse monumentali, traghetti per la Scandinavia e le spiagge panoramiche di Laboe.',
      historicalContext:
        'Da borgo mercantile fondato nel Duecento dal conte Adolfo IV di Holstein, Kiel conobbe una metamorfosi radicale nel 1865 diventando principale base della marina militare prussiana e poi imperiale. Proprio l’ammutinamento dei marinai di Kiel nel novembre 1918 accese la scintilla della rivoluzione tedesca che pose fine all’Impero e alla Prima guerra mondiale; oggi la città guarda con spirito civile e sportivo al Mare Baltico.',
      artAndArchitecture:
        'Sulla sponda orientale del fiordo svetta il Marine-Ehrenmal di Laboe, progettato in mattoni scuri da Gustav August Munzer (1927–1936) in stile espressionista con profilo dinamico di torre d’avvistamento alta 72 metri, dedicata dal 1954 alla memoria di tutti i caduti di ogni nazione sul mare. Sulla spiaggia sottostante riposa lo scafo grigio lungo 67 metri dell’U-Boot U-995. Sul lato occidentale del fiordo, a Holtenau, due coppie di gigantesche chiuse in cemento e acciaio regolano l’ingresso delle grandi navi nel Canale di Kiel.',
      visitExperience:
        'Il modo migliore per scoprire Kiel è utilizzare i traghetti pubblici SFK lungo il fiordo come un autobus sull’acqua: partendo dalla banchina centrale si risale fino alle chiuse di Holtenau o si sbarca direttamente a Laboe per salire sulla torre panoramica, visitare l’angusto interno del sommergibile U-995 e passeggiare sulla spiaggia sabbiosa fino all’imbrunire.',
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Lungomare Kiellinie, chiuse a Kiel-Holtenau e Strandstraße 92 a Laboe (sponda est).',
      publicTransport: 'Traghetti pubblici F1 da Bahnhofskai (Kiel Hbf) direttamente a Laboe in 45 minuti; autobus 100/102 per il ritorno.',
      openingHoursNote: 'Memoriale di Laboe e U-995 aperti tutto l’anno 9:30–17:00/18:00; piattaforma chiuse Holtenau aperta tutti i giorni.',
      ticketsNote: 'Torre di Laboe circa 7 euro; ingresso U-995 circa 6 euro (biglietto cumulativo conveniente).',
      officialSite: 'https://www.deutscher-marinebund.de',
      accessibility: 'Ascensore presente nella torre di Laboe; l’interno dell’U-995 richiede agilità attraverso i portelli originali.',
      tips: 'Prendere il battello della linea F1 da Kiel Hbf anziché il bus per godere dell’attraversamento panoramico del fiordo fra i velieri.',
    },
  },
  {
    id: 'flensburg-glucksburg',
    cityId: 'kiel-mare-wadden',
    voivodeshipId: 'schleswig-holstein',
    nameIt: 'Porto Storico di Flensburg e Castello di Glücksburg',
    namePl: 'Historischer Hafen Flensburg & Schloss Glücksburg',
    zone: 'Mare dei Wadden e Storia Marittima dello Schleswig',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 54.7924,
    lon: 9.4352,
    highlights: [
      { title: 'Schloss Glücksburg sull’acqua', detail: 'Residenza rinascimentale bianca su isolotto artificiale, culla dinastica di numerose case reali europee.' },
      { title: 'Rote Straße e Cortili dei Mercanti', detail: 'Vicoli colorati tra botteghe storiche, torrefazioni di rum e case a schiera del Settecento.' },
      { title: 'Porto Museo e Velieri Tradizionali', detail: 'Banchina ottocentesca animata da golette in legno d’epoca e dal cantiere navale tradizionale.' },
    ],
    curiosities: [
      'Nel Settecento Flensburg era uno dei porti più ricchi della Corona danese grazie al commercio dello zucchero e del rum dalle Indie Occidentali (ancora oggi esistono botteghe storiche di «Flensburger Rum»).',
      'La dinastia di Schleswig-Holstein-Sonderburg-Glücksburg ha dato origine ai regnanti attuali di Danimarca e Norvegia e a vari monarchi europei.',
    ],
    galleryNotes: [
      { title: 'Castello bianco riflesso nello stagno', detail: 'Le quattro torri ottagonali angolari di Glücksburg sembrano galleggiare immobili sul fossato circolare.' },
      { title: 'Vicoli della Città Vecchia di Flensburg', detail: 'Piccoli portoni ad arco conducono in corti interne fiorite e pavimentate a ciottoli.' },
    ],
    description: {
      presentation:
        'Adagiata all’estremità più settentrionale della Germania sul confine con la Danimarca, Flensburg stupisce per il proprio centro storico bilingue danese-tedesco risparmiato dalle distruzioni belliche e affiancato dallo scenografico Castello rinascimentale sull’acqua di Glücksburg.',
      historicalContext:
        'Città portuaria fiorente sin dal XIII secolo nell’orbita della Corona di Danimarca e poi entrata nella Prussia nel 1864 (confermata tedesca nel plebiscito del 1920), Flensburg conservò nella Rote Straße, lungo il porto occidentale e sulla Holm le antiche case dei mercanti marittimi e degli importatori di rum dei Caraibi. A dieci chilometri a est lungo il fiordo, il duca Giovanni il Giovane eresse tra il 1582 e il 1587 il magnifico castello sull’acqua di Glücksburg sui resti di un’abbazia cistercense.',
      artAndArchitecture:
        'Il Castello di Glücksburg rappresenta uno dei massimi capolavori del Rinascimento nordico: tre corpi paralleli sormontati da frontoni triangolari e quattro torri angolari ottagonali rivestiti di candida calce sopra un grande basamento granitico immerso in un laghetto artificiale; all’interno spiccano la Sala Rossa, gli arazzi di Bruxelles e la cappella. A Flensburg invece, il Museo Navale ospitato nell’antica dogana ottocentesca dialoga con il Museo del Rum e le strette corti chiamate Kaufmannshöfe lungo la Norderstraße.',
      visitExperience:
        'Unendo il centro di Flensburg al trasferimento lungo il fiordo fino a Glücksburg si scopre una Germania intima e scandinava nei ritmi: passeggiata mattutina al porto storico tra vecchie vele spiegate e degustazione di rum artigianale nella Rote Straße, poi visita pomeridiana ai saloni reali e ai giardini del castello sull’acqua.',
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Schiffbrücke e Rote Straße nel centro di Flensburg; Schlossstraße a Glücksburg (10 km a est).',
      publicTransport: 'Treni RE7/RE72 fino a Flensburg Bahnhof; autobus urbano 21 da ZOB Flensburg diretto a Schloss Glücksburg (25 min).',
      openingHoursNote: 'Porto e vicoli sempre aperti; Castello di Glücksburg mag–ott tutti i giorni 10:00–17:00 (inverno weekend e festivi).',
      ticketsNote: 'Centro storico di Flensburg gratuito; ingresso Castello di Glücksburg circa 10 euro.',
      officialSite: 'https://www.schloss-gluecksburg.de',
      accessibility: 'Centro di Flensburg pianeggiante; accesso tramite ponte al cortile di Glücksburg (piani superiori senza ascensore).',
      tips: 'D’estate è possibile raggiungere Glücksburg direttamente dal porto di Flensburg a bordo dello storico piroscafo MS Viking lungo il fiordo.',
    },
  },

  // ==================== SCHWERIN & ROSTOCK (+2 -> 6) ====================
  {
    id: 'schwerin-duomo-markt',
    cityId: 'schwerin-rostock',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    nameIt: 'Duomo di Schwerin, Piazza del Mercato e Teatro Statale',
    namePl: 'Schweriner Dom & Marktplatz',
    zone: 'Residenza Ducale e Centri Anseatici UNESCO',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    unesco: {
      officialName: 'Schwerin Residence Ensemble',
      year: 2024,
      criterion: '(iv)',
    },
    lat: 53.6294,
    lon: 11.4143,
    highlights: [
      { title: 'Campanile di 117 metri del Duomo', detail: 'La torre più alta del Meclemburgo, slanciata guglia neogotica sopra l’antica basilica in mattoni del XIV secolo.' },
      { title: 'Altar maggiore gotico e bronzi fiammighi', detail: 'Lastre sepolcrali incise in ottone di maestri di Lubecca uniche per finezza figurativa.' },
      { title: 'Alter Garten e Staatstheater', detail: 'Grandiosa piazza neoclassica tra l’acqua del Burgsee e il Castello fiabesco, iscritta nel 2024 nell’UNESCO.' },
    ],
    curiosities: [
      'L’attuale campanile di 117,5 metri del Duomo fu costruito soltanto tra il 1889 e il 1893 su progetto di Georg Daniel dopo secoli in cui la chiesa era rimasta senza torre.',
      'Nel 2024 l’intero complesso della Residenza di Schwerin, che comprende Castello, Duomo, Alter Garten e quartieri ducali, è stato proclamato Patrimonio Mondiale UNESCO.',
    ],
    galleryNotes: [
      { title: 'Guglia rossa sui vicoli bianchi', detail: 'Dall’alto dei 220 gradini del campanile la città appare letteralmente galleggiante tra sette laghi.' },
      { title: 'Piazza dell’Alter Garten', detail: 'Le facciate solenni del Staatstheater e del Museo Statale creano la cornice imperiale davanti al ponte del castello.' },
    ],
    description: {
      presentation:
        'A soli dieci minuti a piedi dall’isola del Castello, il centro storico di Schwerin conserva attorno alla Marktplatz e al solenne Duomo gotico in mattoni una delle cittadine ducali più integre del nord-est tedesco, insignita nel 2024 del titolo UNESCO insieme all’intero Schwerin Residence Ensemble.',
      historicalContext:
        'Fondata nel 1160 da Enrico il Leone sul sito di un’antica fortezza slava degli Obotriti, Schwerin crebbe lungo gli istmi tra i laghi come sede vescovile e capitale dei duchi di Meclemburgo. La costruzione del grande Duomo iniziò nel 1270 per custodire una celebre reliquia del Santo Sangue donata da Enrico di Schwerin, determinando nei secoli l’afflusso di pellegrini da tutta la Germania settentrionale.',
      artAndArchitecture:
        'Il Duomo di Santa Maria e Giovanni rappresenta il modello tipico della cattedrale baltica in mattoni rossi a tre navate con deambulatorio a raggiera e alti archi rampanti. Oltre al celebre altare tardogotico e alle grandissime lastre tombali bronzee incise a Bruges e Lubecca, l’organo ottocentesco di Friedrich Ladegast domina la controfacciata. A pochi passi, la piazza triangolare del Markt con il municipio a timpano neogotico e il quartiere di Schelfstadt conducono poi all’armonia neoclassica dell’Alter Garten tra Staatstheater e Staatliches Museum.',
      visitExperience:
        'Salire sulla galleria del campanile del Duomo permette di comprendere immediatamente la straordinaria geografia lacustre di Schwerin, per poi passeggiare tra le stradine a graticcio della Schelfstadt, entrare al Museo Statale (ricco di pittura olandese del Seicento) e rientrare verso il Castello attraversando l’Alter Garten.',
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Am Markt e Alter Garten, nel cuore pedonale di Schwerin a nord del Castello.',
      publicTransport: '10 minuti a piedi dalla stazione Schwerin Hauptbahnhof oppure tram 1/2 fermata Schloss/Alter Garten.',
      openingHoursNote: 'Duomo lun–sab 10:00–17:00 (dom 12:00–17:00); Staatliches Museum mar–dom 10:00–18:00.',
      ticketsNote: 'Duomo ingresso gratuito; salita torre circa 4 euro; Museo Statale circa 6–8 euro.',
      officialSite: 'https://www.dom-schwerin.de',
      accessibility: 'Navata del Duomo accessibile; salita al campanile solo a piedi tramite scale storiche.',
      tips: 'Nel vicino ex quartiere ducale di Schelfstadt fermarsi ad ammirare la chiesetta barocca di San Nicola (Schelfkirche) in mattoni e legno.',
    },
  },
  {
    id: 'rostock-marienkirche-stralsund-ozeaneum',
    cityId: 'schwerin-rostock',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    nameIt: 'Marienkirche di Rostock e Ozeaneum di Stralsund',
    namePl: 'Marienkirche Rostock & Ozeaneum Stralsund',
    zone: 'Residenza Ducale e Centri Anseatici UNESCO',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'ambientale'],
    unesco: {
      officialName: 'Historic Centres of Stralsund and Wismar',
      year: 2002,
      criterion: '(ii)(iv)',
    },
    lat: 54.0894,
    lon: 12.1387,
    highlights: [
      { title: 'Orologio Astronomico di Rostock (1472)', detail: 'Unico orologio medievale ancora funzionante con ingranaggi originali completi che scocca ogni ora davanti ai dodici apostoli.' },
      { title: 'Ozeaneum di Stralsund sul porto UNESCO', detail: 'Capolavoro di architettura marina contemporanea con giganteschi acquari dei mari del Nord e scheletri di balene a grandezza naturale.' },
      { title: 'Neuer Markt di Rostock', detail: 'Municipio settecentesco rosa affiancato dai timpani gotici medievali e dalle mura lungo il fiume Warnow.' },
    ],
    curiosities: [
      'Il calendario circolare alla base dell’Orologio Astronomico di Rostock dovette essere aggiornato una sola volta nel 2018 dopo aver calcolato correttamente pasque, eclissi e mesi dal 1472.',
      'Nel 1942 gli operai e i restauratori murarono interamente il prezioso Orologio Astronomico dietro una spessa parete protettiva di mattoni, salvandolo dai bombardamenti.',
    ],
    galleryNotes: [
      { title: 'Pietra rossa e navate a crociera', detail: 'I transetti alti oltre trenta metri della Marienkirche custodiscono uno degli interni gotici più solenni della costa.' },
      { title: 'Vele d’acciaio bianco sull’acqua', detail: 'I quattro corpi sinuosi dell’Ozeaneum dialogano con i magazzini storici e la nave scuola Gorch Fock I a Stralsund.' },
    ],
    description: {
      presentation:
        'Lungo la fascia costiera del Meclemburgo-Pomerania Anteriore, due attrazioni complementari svelano il genio tecnico e marittimo delle città anseatiche tra Medioevo e XXI secolo: lo straordinario Orologio Astronomico della Marienkirche di Rostock e lo spettacolare Ozeaneum nel porto storico UNESCO di Stralsund.',
      historicalContext:
        'Rostock, sede dal 1419 della più antica università di tutta l’area baltica, innalzò tra il XIII e il XV secolo la monumentale Marienkirche quale emblema di potenza mercantile della Lega Anseatica. A settanta chilometri lungo la costa, la sorella Stralsund — oggi riconosciuta Patrimonio UNESCO insieme a Wismar — trasformò nel 2008 la propria banchina portuale storica costruendo uno dei musei marini più importanti e premiati d’Europa.',
      artAndArchitecture:
        'La Marienkirche di Rostock esibisce una grandiosa pianta a croce latina in mattoni rossi a tre navate e raccoglie dietro l’altare maggiore il gioiello meccanico progettato nel 1472 da Hans Düringer: un orologio astronomico alto undici metri con quadrante zodiacale, sfilata meccanica degli apostoli a mezzogiorno e tavola calendario valida fino al 2150. A Stralsund invece, lo studio Behnisch Architekten ha disegnato per l’Ozeaneum quattro gusci bianchi sinuosi ispirati alle pietre levigate dal mare, culminanti nella sala dei Giganti del Mare con modelli a scala reale di balenottere azzurre e capodogli.',
      visitExperience:
        'A Rostock è d’obbligo arrivare alla Marienkirche poco prima delle 12:00 per assistere al carosello meccanico degli apostoli e completare la visita tra il Neuer Markt e l’Università; a Stralsund l’Ozeaneum impegna con entusiasmo almeno due ore e mezza abbinandosi perfettamente alla visita della piazza Alter Markt e delle chiese gotiche.',
    },
    practical: {
      recommendedTime: '1 ora a Rostock / 2,5 ore a Stralsund',
      locationAndAccess: 'Bei der Marienkirche 1 a Rostock; Hafenstraße 11 sulla Hafeninsel di Stralsund.',
      publicTransport: 'Collegamenti ferroviari frequenti RE9/ICE tra Rostock Hbf e Stralsund Hbf (circa 50 min).',
      openingHoursNote: 'Marienkirche 10:00–17:00/18:00; Ozeaneum tutti i giorni 9:30–18:00/19:00.',
      ticketsNote: 'Marienkirche circa 4 euro; Ozeaneum circa 18 euro.',
      officialSite: 'https://www.ozeaneum.de',
      accessibility: 'Ozeaneum completamente accessibile con grandi ascensori; Marienkirche piana al piano navata.',
      tips: 'A Stralsund conviene acquistare i biglietti dell’Ozeaneum online in estate per saltare la coda alle casse.',
    },
  },

  // ==================== RÜGEN (+2 -> 5) ====================
  {
    id: 'rugen-castello-granitz',
    cityId: 'rugen',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    nameIt: 'Castello di Caccia di Granitz e Treno a Vapore Rasender Roland',
    namePl: 'Jagdschloss Granitz & Rasender Roland',
    zone: 'Scogliere di Gesso, Ville Bianche e Capo Arkona',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico', 'ambientale'],
    lat: 54.3806,
    lon: 13.6272,
    highlights: [
      { title: 'Scala a chiocciola in ghisa di Schinkel', detail: 'Ardito capolavoro ingegneristico sospeso senza pilastro centrale nella torre alta 38 metri.' },
      { title: 'Faggete secolari della Granitz', detail: 'Riserva forestale costiera sulla collina del Tempelberg a 145 metri sopra il livello del Baltico.' },
      { title: 'Ferrovia a vapore Rasender Roland', detail: 'Treno storico a scartamento ridotto attivo dal 1895 che sbuffa a 30 km/h collegando tutte le stazioni balneari.' },
    ],
    curiosities: [
      'La scala interna della torre centrale fu fusa in ghisa nella stessa epoca della prima industrializzazione prussiana e poggia interamente sull’incastro delle mensole alla parete esterna.',
      'Otto von Bismarck fu ospite abituale del principe Wilhelm Malte I zu Putbus durante le battute di caccia nei boschi circostanti.',
    ],
    galleryNotes: [
      { title: 'Torre bianca emergente dai faggi', detail: 'Da sopra i tetti delle quattro torri angolari il Mar Baltico circonda l’orizzonte da tre lati.' },
      { title: 'Locomotiva a vapore tra le pinete', detail: 'Nuvole di vapore bianco accompagnano le vecchie carrozze verdi in legno lungo i binari di Rügen.' },
    ],
    description: {
      presentation:
        'Nascosto tra le fitte faggete sopra Binz e Sellin, il Castello di Caccia di Granitz è il monumento storico più visitato dell’isola di Rügen, celebre per la vertiginosa scala elicoidale firmata da Karl Friedrich Schinkel e per l’accesso suggestivo tramite lo storico trenino a vapore Rasender Roland.',
      historicalContext:
        'Fatto costruire tra il 1837 e il 1846 dal principe Wilhelm Malte I zu Putbus su progetto iniziale di Johann Gottfried Steinmeyer come residenza venatoria estiva per la nobiltà europea, il castello fu completato proprio con l’intervento decisivo di Karl Friedrich Schinkel, che sostituì il cortile aperto con la straordinaria torre cilindrica centrale di trentotto metri.',
      artAndArchitecture:
        'L’edificio ripropone in chiave neorinascimentale un solido palazzo rettangolare in mattoni giallastri con quattro torri angolari cilindriche merlate. Il cuore architettonico è però la spettacolare torre centrale di Schinkel: una scala a chiocciola di 154 gradini in ghisa traforata aderisce unicamente al muro perimetrale lasciando vuoto il pozzo centrale fino alla piattaforma belvedere posta a 145 metri sul livello del mare.',
      visitExperience:
        'L’esperienza migliore consiste nel prendere il treno a vapore Rasender Roland da Binz o Sellin fino alla piccola stazione nei boschi «Jagdschloss», percorrere a piedi dieci minuti sotto le volte verdi dei faggi, salire fino in cima alla torre per abbracciare tutta l’isola dall’alto e visitare infine le sale di caccia e la mostra sui principi di Putbus.',
    },
    practical: {
      recommendedTime: '2 ore (con corsa sul Rasender Roland)',
      locationAndAccess: 'Parco forestale della Granitz tra Binz e Sellin.',
      publicTransport: 'Ferrovia storica a scartamento ridotto Rasender Roland (fermata Jagdschloss) oppure trenino turistico su ruote da Binz.',
      openingHoursNote: 'Maggio–ottobre tutti i giorni 9:00–18:00; novembre–aprile martedì–domenica 10:00–16:00.',
      ticketsNote: 'Ingresso al castello e alla torre circa 8 euro; biglietto trenino a vapore a tratte da circa 5–12 euro.',
      officialSite: 'https://www.jagdschloss-granitz.de',
      accessibility: 'Pianterreno e cortile accessibili tramite rampa; salita alla torre solo lungo i 154 gradini della scala a chiocciola.',
      tips: 'In estate sedersi nella carrozza scoperta finale del Rasender Roland per fotografare le curve del convoglio tra i boschi.',
    },
  },
  {
    id: 'rugen-putbus-prora',
    cityId: 'rugen',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    nameIt: 'Putbus «la Città Bianca» e Complesso Storico di Prora',
    namePl: 'Putbus & Seebad Prora',
    zone: 'Scogliere di Gesso, Ville Bianche e Capo Arkona',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 54.3536,
    lon: 13.4706,
    highlights: [
      { title: 'Circus di Putbus', detail: 'Piazza circolare neoclassica di ville immacolate attorno all’obelisco centrale e al Teatro principesco.' },
      { title: 'Parco all’inglese di Putbus', detail: 'Alberi secolari di sequoie, orangerie bianca e daini in libertà attorno al lago.' },
      { title: 'Colosso di Prora (1936–1939)', detail: 'Quattro chilometri e mezzo di architettura propagandistica KdF sulla baia di Binz trasformati in museo critico.' },
    ],
    curiosities: [
      'Il principe di Putbus impose per editto che tutte le case affacciate sulle strade principali fossero rigorosamente dipinte di bianco e ornate davanti alle facciate da cespugli di rose.',
      'Il complesso di Prora fu progettato per ospitare ventimila villeggianti nazionalsocialisti simultaneamente e rimase incompiuto allo scoppio della guerra nel 1939.',
    ],
    galleryNotes: [
      { title: 'Simmetria candida del Circus', detail: 'Tutte le strade convergono a stella verso l’obelisco circondato da roseti bianchi e rossi.' },
      { title: 'Sequenza infinita sul Mar Baltico', detail: 'La lunga stecca grigia di Prora lungo la spiaggia sabbiosa documenta come pochi altri siti l’architettura totalitaria.' },
    ],
    description: {
      presentation:
        'A soli quindici minuti d’auto l’una dall’altra, Putbus e Prora incarnano due pagine opposte della storia architettonica di Rügen: da un lato la raffinata capitale neoclassica bianca voluta dal principe illuminato all’inizio dell’Ottocento, dall’altro il gigantesco e inquietante progetto balneare nazista lungo la baia di Prorer Wiek.',
      historicalContext:
        'Nel 1810 Wilhelm Malte I zu Putbus fondò la propria città-residenza come gioiello urbanistico neoclassico ispirato a Bath e alle stazioni termali inglesi, inaugurando poco dopo a Lauterbach il primo bagno marino dell’isola. Oltre un secolo dopo, nel 1936, il regime nazionalsocialista avviò sulla spiaggia sabbiosa a nord di Binz la costruzione dello stabilimento «Kraft durch Freude» di Prora: otto blocchi identici estesi per 4,5 chilometri lungo il mare, mai entrati in funzione come colonia estiva ma usati poi come caserme nella RDT.',
      artAndArchitecture:
        'Il cuore di Putbus è il Circus, un cerchio perfetto di eleganti palazzi bianchi porticati collegati al teatro del 1821 e all’Orangerie immersa in un vasto giardino paesaggistico all’inglese. A Prora, invece, l’architetto Clemens Klotz disegnò enormi stecche lineari in cemento armato a sei piani affacciate sulle dune: mentre diversi blocchi sono stati oggi riconvertiti in residenze e ostelli, il Centro Documentazione di Prora conserva una sezione originale grezza raccontando senza filtri l’ideologia del tempo libero sotto la dittatura.',
      visitExperience:
        'Una giornata ben calibrata abbina la mattina lenta tra gli alberi monumentali e i roseti di Putbus (raggiungibile anche col trenino da Binz) al pomeriggio a Prora, visitando la mostra documentaria storica e percorrendo la passerella panoramica fra le chiome del vicino Naturerbe Zentrum.',
    },
    practical: {
      recommendedTime: '2–3 ore complessive',
      locationAndAccess: 'Circus e Schlosspark a Putbus (sud di Rügen); Dokumentationszentrum Prora in Mukraner Straße a nord di Binz.',
      publicTransport: 'Ferrovia regionale RE9/RB26 collega direttamente Bergen, Putbus e Prora (fermata Prora Ost).',
      openingHoursNote: 'Circus e parco di Putbus sempre aperti; Dokumentationszentrum Prora mar–dom 10:00–17:00.',
      ticketsNote: 'Putbus gratuito; Dokumentationszentrum Prora circa 8 euro.',
      officialSite: 'https://www.prora.eu',
      accessibility: 'Putbus e gli spazi museali di Prora sono accessibili senza barriere.',
      tips: 'A Prora è imperdibile il contrasto tra il blocco storico nudo visitabile nel Centro Documentazione e la spiaggia immensa subito oltre la pineta.',
    },
  },

  // ==================== HANNOVER (+2 -> 6) ====================
  {
    id: 'hannover-marktkirche-maschsee',
    cityId: 'hannover',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Marktkirche in Laterizio, Rive della Leine e Lago Maschsee',
    namePl: 'Marktkirche & Maschsee',
    zone: 'Giardini di Herrenhausen e Centro Storico',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'ambientale'],
    lat: 52.3718,
    lon: 9.7347,
    highlights: [
      { title: 'Marktkirche e Antico Municipio', detail: 'Coppia simbolica in laterizio gotico rosso del XIV secolo con torre alta 97 metri e timpani traforati.' },
      { title: 'Nana-Figure di Niki de Saint Phalle', detail: 'Tre celebri sculture coloratissime lungo l’argine della Leine donate al pubblico cittadino nel 1974.' },
      { title: 'Parco lacustre del Maschsee', detail: 'Bacino artificiale urbano lungo 2,4 km a cinque minuti dal Municipio Nuovo tra velieri, viali e musei.' },
    ],
    curiosities: [
      'Il timpano occidentale e la torre della Marktkirche dovettero essere interrotti nel Trecento per mancanza di fondi e coronati con un tetto basso, diventando il modello architettonico di molte chiese dell’area hannoverana.',
      'Quando nel 1974 Niki de Saint Phalle espose le sue rotonde «Nanas» colorate sulle rive della Leine scoppiò un feroce scandalo cittadino che spinse la stessa artista a donare centinaia di opere al vicino Museo Sprengel.',
    ],
    galleryNotes: [
      { title: 'Contrasto di mattoni sul selciato', detail: 'L’antico municipio quattrocentesco e la Marktkirche formano l’unico isolato gotico superstite attorno alla piazza.' },
      { title: 'Colori pop lungo l’acqua', detail: 'Le grandi figure gialla, blu e rossa di Caroline, Charlotte e Sophie animano la passeggiata dello Hohes Ufer.' },
    ],
    description: {
      presentation:
        'A pochi passi dai viali eleganti ricostruiti nel dopoguerra, il centro medievale attorno alla Marktkirche si raccoglie tra antiche case a graticcio ricostruite e sculture moderne a colori sgargianti, aprendosi poi a sud sull’immenso specchio d’acqua del Maschsee e sui musei d’arte contemporanea.',
      historicalContext:
        'Eretta attorno al 1349 su una chiesa romanica precedente insieme al dirimpettaio Altes Rathaus, la Marktkirche rappresentò l’orgoglio civico della borghesia mercantile di Hannover nel tardo Medioevo. Dopo i pesantissimi raid del 1943, l’Altstadt venne ridisegnata salvando la coppia di edifici in mattoni e raggruppando attorno alla Ballhofplatz le case a graticcio rimaste intatte in altri isolati, mentre già negli anni Trenta la creazione del Maschsee aveva risolto le piene della Leine regalando alla città un lago sportivo.',
      artAndArchitecture:
        'La Marktkirche stupisce per il severo laterizio rosso nord-tedesco, l’imponente campanile quadrato coronato da alti timpani triangolari e l’interno a sala sorretto da pilastri cilindrici con l’altare intagliato del 1480 di scuola hannoverana e le vetrate moderne di Markus Lüpertz. A duecento metri, sulle rive della Leine lungo la Leibnizufer, le tre enormi Nanas in poliestere dipinto dialogano con la torre medievale Beginenturm; più a sud, attorno al Maschsee, sorge il celebre Sprengel Museum di arte moderna.',
      visitExperience:
        'Seguendo la linea rossa dipinta sul marciapiede («Roter Faden») si collega facilmente la Marktkirche alla Krämerstraße e alla piazza con le Nanas di Niki de Saint Phalle, per poi scendere costeggiando il Municipio Nuovo fino alle banchine del Maschsee e concludere allo Sprengel Museum.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Am Markte e lungo il Leibnizufer; il lago Maschsee inizia al Rudolf-von-Bennigsen-Ufer dietro il Municipio Nuovo.',
      publicTransport: 'U-Bahn linee 3/7/9 fermata Markthalle/Landtag oppure 8 minuti a piedi da Hannover Hbf.',
      openingHoursNote: 'Marktkirche lun–sab 10:00–17:00, dom 11:30–17:00; lungofiume e Maschsee sempre accessibili.',
      ticketsNote: 'Chiesa, lungofiume e lago gratuiti; vicino Sprengel Museum circa 10–14 euro.',
      officialSite: 'https://www.marktkirche-hannover.de',
      accessibility: 'Centro storico, argine della Leine e sentieri circumlacuali del Maschsee interamente piani e accessibili.',
      tips: 'Ogni sabato lungo il Leibnizufer attorno alle Nanas si tiene il più antico mercato delle pulci di Germania (Flohmarkt), molto vivace al mattino.',
    },
  },
  {
    id: 'braunschweig-leone-duomo',
    cityId: 'hannover',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Braunschweig: Burgplatz, Leone di Enrico XII e Duomo di San Biagio',
    namePl: 'Braunschweiger Burgplatz, Burglöwe & Dom',
    zone: 'Città Storiche nei Dintorni: Celle e Alfeld',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.2643,
    lon: 10.5240,
    highlights: [
      { title: 'Burglöwe bronzeo (1166)', detail: 'Prima grande scultura bronzea a tutto tondo eretta a nord delle Alpi dall’epoca romana, simbolo di Enrico il Leone.' },
      { title: 'Duomo di San Biagio (Dom St. Blasii)', detail: 'Basilica romanica dei Guelfi con cicli di affreschi duecenteschi, Croce di Imervard e tombe reali.' },
      { title: 'Happy Rizzi House', detail: 'Esplosivo palazzo pop-art firmato da James Rizzi tra le antiche case a graticcio del Magniviertel.' },
    ],
    curiosities: [
      'Il leone bronzeo sulla Burgplatz oggi è una copia esatta fusa nel 1989 per proteggere l’originale medievale del 1166, esposto dentro la vicina Burg Dankwarderode insieme ai tesori dei Guelfi.',
      'Durante i lavori della chiesa romanica, Enrico il Leone portò da Gerusalemme preziose reliquie custodite nell’altare della Vergine.',
    ],
    galleryNotes: [
      { title: 'Armonia sulla Burgplatz', detail: 'La pietra calda della Burg Dankwarderode, il palazzo a graticcio Huneborstelsches Haus e il Duomo abbracciano il leone.' },
      { title: 'Affreschi blu lapislazzuli nel coro', detail: 'Le volte della navata trasversale conservano integralmente la pittura murale romanica del Duecento.' },
    ],
    description: {
      presentation:
        'A trenta minuti di treno ad est di Hannover, Braunschweig è la città storica di Enrico il Leone, il potente duca di Sassonia e Baviera rivale di Federico Barbarossa: la sua Burgplatz intatta racconta con potenza rara il XII secolo imperiale e l’orgoglio delle città anseatiche dell’entroterra.',
      historicalContext:
        'Scelta nel XII secolo da Enrico il Leone come propria capitale dinastica, Braunschweig unì attorno a cinque quartieri fortificati un attivo commercio anseatico e una corte culturale tra le più raffinate dell’Impero. Nel cuore dell’insula storica (Traditionsinsel) attorno a Burgplatz sopravvissero al 1944 la cattedrale collegiata, la rocca ducale di Dankwarderode e splendide case borghesi a graticcio.',
      artAndArchitecture:
        'Al centro della piazza veglia l’orgoglioso Burglöwe in bronzo dorato in origine (1166), manifesto di sovranità giuridica e dinastica. Alle spalle sorge il Duomo di San Biagio (1173–1195), imponente basilica voltata in pietra chiara con il celebre Crocifisso romanico di Imervard, il candelabro bronzeo a sette braccia alto quasi cinque metri e le tombe marmoree dello stesso Enrico e della consorte Matilde d’Inghilterra. Nella vicina Burg Dankwarderode il Museo Herzog Anton Ulrich espone inoltre gioielli medievali dei Guelfi, tra cui il mantello imperiale di Ottone IV.',
      visitExperience:
        'Dopo la Burgplatz e il Duomo basta attraversare il centro verso l’Altstadtmarkt (con il Municipio tardogotico a gallerie traforate e la fontana di piombo) e spingersi nel colorato quartiere medievale di Magniviertel, dove le antiche case storte a graticcio si confrontano all’improvviso con l’eccentrica facciata fumettistica della Happy Rizzi House.',
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Burgplatz 1 e quartiere Magniviertel nel centro di Braunschweig.',
      publicTransport: 'Treno diretto da Hannover Hbf a Braunschweig Hbf (32 min), poi tram 1/2/10 fino a Rathaus (8 min).',
      openingHoursNote: 'Duomo lun–sab 10:00–17:00, dom 11:30–17:00; Burg Dankwarderode mar–dom 11:00–17:00.',
      ticketsNote: 'Duomo e centro storico gratuiti; ingresso Burg Dankwarderode circa 6 euro.',
      officialSite: 'https://www.braunschweigerdom.de',
      accessibility: 'Piazza e navata del Duomo accessibili con rampa.',
      tips: 'Non fermarsi alla sola Burgplatz: il Herzog Anton Ulrich-Museum a 400 metri custodisce anche capolavori di Vermeer, Rembrandt e Cranach.',
    },
  },

  // ==================== GOSLAR & HARZ (+2 -> 6) ====================
  {
    id: 'goslar-kaiserpfalz-altstadt',
    cityId: 'goslar-harz',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Kaiserpfalz Imperiale di Goslar, Marktplatz e Altstadt UNESCO',
    namePl: 'Kaiserpfalz Goslar & Altstadt',
    zone: 'Goslar e Miniere UNESCO del Rammelsberg',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Mines of Rammelsberg, Historic Town of Goslar and Upper Harz Water Management System',
      year: 1992,
      criterion: '(i)(ii)(iii)(iv)',
    },
    lat: 51.9032,
    lon: 10.4254,
    highlights: [
      { title: 'Palazzo Imperiale (Kaiserpfalz)', detail: 'Il più vasto palazzo laico dell’XI secolo conservato in Germania, sede delle diete degli imperatori salii e svevi.' },
      { title: 'Cappella di Sant’Ulrico e Tomba di Enrico III', detail: 'Il cuore dell’imperatore Enrico III riposa sotto la lapide della cappella a croce greca.' },
      { title: 'Marktplatz con il Carillon e Brusttuch', detail: 'Piazza medievale intatta ornata da oltre 1.500 case a graticcio ricoperte da ardesia nera dell’Harz.' },
    ],
    curiosities: [
      'A Goslar venne istituita la celebre lega urbana dei boschi e delle miniere dell’Harz: la ricchezza d’argento del vicino Rammelsberg finanziò per secoli le campagne militari imperiali in Italia.',
      'Ogni giorno alle 9, 12, 15 e 18 il carillon sulla facciata dell’edificio del mercato mette in moto piccole figure meccaniche dei minatori del Rammelsberg.',
    ],
    galleryNotes: [
      { title: 'Portico imperiale sui giardini', detail: 'Le grandi bifore romaniche della Sala del Trono dominano con solennità il prato sopra il centro storico.' },
      { title: 'Tetti e facciate di ardesia scura', detail: 'Le scaglie blu-ardesia che rivestono i piani superiori delle case di Goslar proteggono dal vento gelido dell’Harz.' },
    ],
    description: {
      presentation:
        'Mentre il vicino Rammelsberg racconta la storia sotterranea dell’argento, la Città Vecchia di Goslar e il suo solenne Palazzo Imperiale (Kaiserpfalz) rappresentano la vetrina politica ed estetica di quel potere medievale, conservando oltre millecinquecento case a graticcio risparmiate da ogni guerra moderna.',
      historicalContext:
        'Trasformata attorno al 1005 dall’imperatore Enrico II nella residenza prediletta dei sovrani salii e svevi — Enrico III la definì «la dimora più illustre del Regno» —, Goslar ospitò per due secoli assemblee imperiali, incoronazioni e concilii europei. Divenuta poi ricca città libera dell’Impero e membro della Lega Anseatica, congelò nei secoli tra Quattro e Seicento il proprio tessuto urbano rinascimentale in legno e ardesia.',
      artAndArchitecture:
        'La Kaiserpfalz disegna una massiccia aula rettangolare lunga oltre cinquanta metri a due piani in pietra arenaria chiara con portico centrale e loggia imperiale affacciata sulla piazza, collegata tramite corridoio alla cappella ottagonale di Sant’Ulrico. Nella grande Kaisersaal superiore gli affreschi monumentali ottocenteschi di Hermann Wislicenus narrano la leggenda del Barbarossa e della continuità imperiale. Scendendo poi verso la Marktplatz s’incontrano il gotico Municipio porticato con la magnifica Huldigungssaal interamente dipinta, la fontana bronzea trecentesca e l’eccentrica casa patrizia Brusttuch decorata da sculture satiriche intagliate.',
      visitExperience:
        'A Goslar conviene perdersi senza fretta tra i vicoli dell’Abzucht lungo il torrente (Klapperhagen e Schreiberstraße), ascoltare il carillon sulla Marktplatz a mezzogiorno, visitare la sala consiliare dipinta del Rathaus e dedicare almeno un’ora alla solenne Kaiserpfalz sul poggio meridionale.',
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Kaiserbleek 6 (Kaiserpfalz) e Markt 1 nel centro storico UNESCO di Goslar.',
      publicTransport: '12 minuti a piedi in salita leggera da Goslar Bahnhof attraverso Rosentorstraße e Marktplatz.',
      openingHoursNote: 'Kaiserpfalz apr–ott 10:00–17:00, nov–mar 10:00–16:00; centro storico sempre aperto.',
      ticketsNote: 'Centro storico gratuito; Kaiserpfalz circa 9 euro (ridotto per famiglie).',
      officialSite: 'https://www.goslar.de',
      accessibility: 'Marktplatz e centro pianeggianti con ciottoli; Kaiserpfalz presenta scaloni interni per la sala superiore.',
      tips: 'Cercare sull’angolo della casa del Brusttuch la scultura lignea rinascimentale umoristica della «Butterhanne» e assaggiare la storica birra ambrata Gose nata lungo il torrente locale.',
    },
  },
  {
    id: 'halberstadt-duomo-luneburg',
    cityId: 'goslar-harz',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Duomo Ottoniano di Halberstadt e Antico Porto di Lüneburg',
    namePl: 'Dom zu Halberstadt & Alter Kran Lüneburg',
    zone: 'Città Storiche nei Dintorni: Hildesheim e Lüneburg',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    lat: 51.8959,
    lon: 11.0493,
    highlights: [
      { title: 'Tesoro della Cattedrale di Halberstadt', detail: 'Uno dei tesori sacri più ricchi d’Europa con arazzi romanici intatti del XII secolo e reliquiari bizantini.' },
      { title: 'Organo John Cage «As Slow As Possible»', detail: 'Nella vicina Burchardikirche un concerto d’organo avviato nel 2001 durerà esattamente 639 anni fino al 2640.' },
      { title: 'Alter Kran e Piazza Am Sande a Lüneburg', detail: 'Storica gru di carico trecentesca e facciate anseatiche sghembe per lo sprofondamento delle saline sotterranee.' },
    ],
    curiosities: [
      'Durante il concerto di 639 anni di John Cage ad Halberstadt il cambio di accordo avviene talvolta una sola volta ogni diversi anni, richiamando appassionati da ogni continente.',
      'A Lüneburg molte splendide case medievali in mattoni sono visibilmente inclinate di lato perché il terreno sottostante poggia sulle antiche cavità salifere scavate per mille anni.',
    ],
    galleryNotes: [
      { title: 'Arazzo di Abramo del XII secolo', detail: 'Conservato in luce soffusa ad Halberstadt, è il più antico tappeto tessuto romanico rimasto integro al mondo.' },
      { title: 'Timpani ondulati dell’Am Sande', detail: 'Le facciate a gradoni di Lüneburg brillano nel tardo pomeriggio accanto al fiume Ilmenau.' },
    ],
    description: {
      presentation:
        'A est e a nord della cornice dell’Harz due perle storiche completano il grande itinerario sassone-basso sassone: Halberstadt custodisce uno dei tesori cattedrali romanico-gotici più preziosi del continente e la celebre installazione sonora secolare di John Cage, mentre Lüneburg regala un centro anseatico risparmiato dalla guerra costruito interamente sul «oro bianco» del sale.',
      historicalContext:
        'Sede di un potente vescovado fondato da Carlo Magno, Halberstadt vide erigere fra il 1236 e il 1491 l’attuale Duomo gotico ispirato alle cattedrali francesi, riuscendo a mettere in salvo prima del terribile bombardamento del 1945 tutto lo straordinario Domschatz medievale. Molto più a nord, nella brughiera tra Hannover e Amburgo, Lüneburg controllò per quasi un millennio la salina più produttiva dell’Europa centrale, finanziando quartieri borghesi e una grande piazza lunga duecento metri.',
      artAndArchitecture:
        'Il Duomo di San Stefano e San Sisto ad Halberstadt si slancia su altissime volte gotiche sostenute da un elegante jubé tardo-gotico e custodisce nelle gallerie del chiostro il Tesoro Cattedrale: tre celebri arazzi del XII secolo, paramenti ricamati in oro, dittici eburnei consolari romani e il gruppo scolpito della Crocifissione del 1220. Nella piazza dell’Am Sande a Lüneburg, invece, i frontoni scalettati e ritorti in terracotta smaltata guardano verso l’Ilmenau dove gira ancora la grande ruota lignea della gru trecentesca Alter Kran.',
      visitExperience:
        'Ad Halberstadt è emozionante abbinare la visita guidata al Tesoro della Cattedrale con una sosta silenziosa alla Burchardikirche poco fuori centro per ascoltare l’accordo sostenuto dell’organo John Cage; a Lüneburg basta scendere dalla stazione per percorrere in un paio d’ore l’Am Sande, il vecchio porto Wasserviertel e lo spettacolare Museo delle Saline.',
    },
    practical: {
      recommendedTime: '2 ore per ciascuna tappa',
      locationAndAccess: 'Domplatz ad Halberstadt (Sassonia-Anhalt est dell’Harz); Piazza Am Sande e Stintmarkt a Lüneburg (sud di Amburgo).',
      publicTransport: 'Halberstadt raggiungibile in 35 min da Goslar o 25 min da Quedlinburg in treno; Lüneburg a 30 min di treno ICE/Metronom da Amburgo.',
      openingHoursNote: 'Domschatz Halberstadt mar–dom 10:00–17:00; Museo Saline e Alter Kran Lüneburg 10:00–17:00.',
      ticketsNote: 'Domschatz Halberstadt circa 10 euro; visite nei centri storici gratuite.',
      officialSite: 'https://www.dom-und-domschatz.de',
      accessibility: 'Sia il centro di Halberstadt sia la zona Wasserviertel di Lüneburg sono pianeggianti e ben percorribili.',
      tips: 'Ad Halberstadt controllare online le rare date future di cambio nota di John Cage; a Lüneburg salire sulla torre dell’acqua Wasserturm per il miglior panorama sui tetti sghembi.',
    },
  },

  // ==================== GOTTINGA & COSTA BASSO-SASSONE (+3 -> 5) ====================
  {
    id: 'gottinga-botanico-bismarck',
    cityId: 'gottinga-wadden',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Paulinerkirche, Antico Orto Botanico e Quartiere a Graticcio',
    namePl: 'Paulinerkirche, Alter Botanischer Garten & Fachwerkviertel',
    zone: 'Gottinga Universitaria e Costa del Mare dei Wadden',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'ambientale', 'artistico'],
    lat: 51.5356,
    lon: 9.9325,
    highlights: [
      { title: 'Paulinerkirche e Biblioteca Storica', detail: 'Chiesa gotica domenicana del Trecento trasformata nel 1812 in celebre sala storica della Biblioteca Universitaria.' },
      { title: 'Alter Botanischer Garten del 1736', detail: 'Tra i giardini scientifici più antichi di Germania lungo gli antichi bastioni alberati (Stadtwall).' },
      { title: 'Rote Straße e Junkernschänke', detail: 'Vivaci vie universitarie fiancheggiate da case a graticcio dipinte con travi intagliate del Cinquecento.' },
    ],
    curiosities: [
      'A differenza dei tipici musei, a Gottinga oltre quaranta targhe in marmo bianco sulle facciate delle case ricordano i soggiorni reali di Gauss, dei Fratelli Grimm, di Heine, Bismarck e Oppenheimer durante i loro studi.',
      'Ogni sera lungo l’anello verde dello Stadtwall studenti e docenti corrono o passeggiano esattamente sopra le fortificazioni settecentesche che circondano ancora l’intera città vecchia.',
    ],
    galleryNotes: [
      { title: 'Ballatoi lignei dell’antica biblioteca', detail: 'Le volte ogivali medievali della Paulinerkirche incorniciano scaffali di testi rari fino al soffitto.' },
      { title: 'Facciata scolpita della Junkernschänke', detail: 'Figure bibliche e mitologiche policrome animano la celebre osteria cinquecentesca di Barfüßerstraße.' },
    ],
    description: {
      presentation:
        'Oltre alla celebre fontana della Gänseliesel e al Vecchio Municipio, la vera anima colta di Gottinga vive nelle architetture universitarie settecentesche risparmiate dalla guerra e lungo la cinta verde dei bastioni che abbracciano il centro.',
      historicalContext:
        'Quando re Giorgio II di Gran Bretagna ed Elettore di Hannover fondò nel 1734 l’Università Georgia Augusta, Gottinga si dotò in pochi decenni di strutture scientifiche all’avanguardia in Europa: l’osservatorio di Carl Friedrich Gauss, il giardino delle piante medicinali di Albrecht von Haller nel 1736 e la più moderna biblioteca di ricerca del continente sistemata proprio dentro la navata sconsacrata della chiesa domenicana di San Paolo.',
      artAndArchitecture:
        'La Paulinerkirche (1304) combina la severa navata gotica in arenaria con le eleganti gallerie lignee classicheggianti inserite all’inizio dell’Ottocento per ospitare migliaia di volumi storici e il Gabinetto di Storia della Scienza. Poco oltre il bastione nord-ovest si dispiega l’Alter Botanischer Garten con sette serre storiche ottocentesche dedicate a ninfee giganti, felci arboree e flora montana, mentre all’interno della cerchia muraria brillano le travi intagliate rinascimentali della Junkernschänke (1548) e la facciata dell’Aula sul Wilhelmsplatz.',
      visitExperience:
        'Passeggiando a piedi lungo i cinque chilometri dello Stadtwall all’ombra di tigli secolari si abbracciano dall’alto i tetti rossi delle case a graticcio e si scende poi nell’Alter Botanischer Garten, fermandosi nelle piccole librerie antiquarie attorno alla Paulinerkirche e nei caffè studenteschi della Rote Straße.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Papendiek 14 (Paulinerkirche) e Untere Karspüle 2 (Orto Botanico) sul margine nord-ovest del centro storico.',
      publicTransport: '8 minuti a piedi dal piazzale est di Göttingen Bahnhof lungo Goethe-Allee.',
      openingHoursNote: 'Orto Botanico aperto tutti i giorni (giardini 8:00–18:00/19:00, serre 10:00–16:00); Paulinerkirche aperta durante mostre ed eventi.',
      ticketsNote: 'Giardini botanici all’aperto gratuiti (serre offerta libera); passeggiate sul Wall gratuite.',
      officialSite: 'https://www.uni-goettingen.de',
      accessibility: 'Viali principali del parco botanico, Paulinerkirche e gran parte dello Stadtwall sono pianeggianti e accessibili.',
      tips: 'Seguire le targhe marmoree bianche (Göttinger Gedenktafeln) lungo Prinzenstraße e Gotmarstraße per scoprire dove abitavano Max Planck e i Fratelli Grimm.',
    },
  },
  {
    id: 'gottinga-hann-munden',
    cityId: 'gottinga-wadden',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Hann. Münden: Città dei Tre Fiumi e delle 700 Case a Graticcio',
    namePl: 'Hann. Münden (Drei-Flüsse-Stadt)',
    zone: 'Gottinga Universitaria e Costa del Mare dei Wadden',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.4167,
    lon: 9.6508,
    highlights: [
      { title: 'Pietra del Weser (Weserstein)', detail: 'Il punto esatto sulla punta della penisola dove i fiumi Werra e Fulda si baciano dando vita al grande Weser.' },
      { title: 'Municipio del Rinascimento del Weser', detail: 'Facciata fiabesca di Georg Crossmann del 1605 sormontata da tre imponenti timpani curvi decorati.' },
      { title: '700 Case a Graticcio di sei secoli', detail: 'Uno dei tessuti medievali e rinascimentali meglio conservati di tutta la Germania centrale.' },
    ],
    curiosities: [
      'Il celebre naturalista Alexander von Humboldt inserì Hann. Münden nella sua personale lista delle «sette città situate nel paesaggio più bello del mondo».',
      'In città si conserva la memoria del medico viaggiatore settecentesco Johann Andreas Eisenbarth («Doktor Eisenbarth»), immortalato in un divertente carillon sulla facciata del Rathaus.',
    ],
    galleryNotes: [
      { title: 'Timpani a volute sul Municipio', detail: 'I grandi frontoni in pietra arenaria bianca del Rinascimento del Weser dominano tutta la Marktplatz.' },
      { title: 'Ponte medievale della Werra', detail: 'Uno dei ponti in pietra più antichi della Bassa Sassonia (1329) incornicia i riflessi dei vicoli sull’acqua.' },
    ],
    description: {
      presentation:
        'A soli venti minuti di treno a sud-ovest di Gottinga, circondata dai boschi del Reinhardswald e del Kaufunger Wald, Hannoversch Münden è una gemma medievale sospesa tra tre fiumi che custodisce oltre settecento case a graticcio intatte e uno dei più grandiosi municipi rinascimentali del paese.',
      historicalContext:
        'Fondata attorno al 1180 sul promontorio strategico in cui la Werra e la Fulda si fondono nel fiume Weser navigabile fino al Mare del Nord, la città godette del lucroso «diritto di scalo» (Stapelrecht): ogni barca di passaggio doveva scaricare e offrire le proprie merci per tre giorni sul mercato locale. Questa ricchezza costante, unita all’assenza di incendi o bombardamenti moderni, preservò interi isolati costruiti tra il XIV e il XVII secolo.',
      artAndArchitecture:
        'Il cuore scenografico è il Rathaus, trasformato tra il 1603 e il 1618 dall’architetto Georg Crossmann nel capolavoro della «Weserrenaissance» con scala esterna monumentale, portale scolpito e tre alti timpani riccamente traforati a volute e obelischi. Accanto svetta la gotica Chiesa di San Biagio, mentre le vie pedonali della Lange Straße e della Ziegelstraße allineano dimore di mercanti in quercia scura, l’antico castello guelfo (Welfenschloss), la torre difensiva Tillyschanze e l’antico ponte in pietra sulla Werra.',
      visitExperience:
        'La visita perfetta dura mezza giornata: si raggiunge a piedi dalla stazione il centro storico attraversando le mura, si assiste allo spettacolo del carillon del Dottor Eisenbarth al Municipio, si attraversa il parco sull’isola Tanzwerder fino al masso poetico del Weserstein e ci si siede nei caffè lungo i canali delle vecchie chiuse fluviali.',
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Centro storico peninsulare di Hann. Münden, 25 km a sud-ovest di Gottinga.',
      publicTransport: 'Treno regionale diretto RB85/RE2 da Göttingen a Hann. Münden in soli 19–22 minuti, poi 8 min a piedi nel centro.',
      openingHoursNote: 'Centro storico sempre accessibile; ufficio turistico nel Municipio e Chiesa di San Biagio 10:00–17:00.',
      ticketsNote: 'Centro storico gratuito; salita sulla torre storica della Tillyschanze circa 2 euro.',
      officialSite: 'https://www.hann.muenden.de',
      accessibility: 'Vie principali del centro e parco sul Weserstein pressoché pianeggianti su pavé.',
      tips: 'Dalla cima del colle Tillyschanze appena oltre il ponte della Fulda si gode la fotografia perfetta sull’abbraccio dei tre fiumi.',
    },
  },
  {
    id: 'bassa-sassonia-emden-frisone',
    cityId: 'gottinga-wadden',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Emden, Mulini della Frisia Orientale e Isole Frisone',
    namePl: 'Emden, Ostfriesland & Ostfriesische Inseln',
    zone: 'Gottinga Universitaria e Costa del Mare dei Wadden',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'ambientale', 'artistico'],
    lat: 53.3676,
    lon: 7.2056,
    highlights: [
      { title: 'Kunsthalle Emden', detail: 'Celebre pinacoteca dell’Espressionismo tedesco fondata da Henri Nannen circondata dai canali del porto vecchio.' },
      { title: 'Borgo pescatori di Greetsiel e Mulini Gemelli', detail: 'Villaggio frisone da cartolina con pescherecci di gamberi rossi e i celebri mulini a vento rosso e verde.' },
      { title: 'Norderney e Spiekeroog senza auto', detail: 'Lunghe isole sabbiose tra le maree del Mare dei Wadden raggiungibili in traghetto dalla costa.' },
    ],
    curiosities: [
      'In Frisia Orientale vige una vera cultura cerimoniale del tè nero (Ostfriesentee) dichiarato Patrimonio Immateriale UNESCO: si versa sopra un cristallo di zucchero candito («Kluntje») completato da una goccia di panna non mescolata.',
      'Il piccolo faro giallo e rosso di Pilsum a pochi chilometri da Emden è diventato celebre in tutta la Germania grazie ai film comici dell’umorista locale Otto Waalkes.',
    ],
    galleryNotes: [
      { title: 'Pescherecci variopinti a Greetsiel', detail: 'Le reti arancioni dei battelli per i gamberetti si allineano davanti alle case settecentesche in mattoni.' },
      { title: 'Dune bianche di Spiekeroog', detail: 'Sulle isole frisone orientali il silenzio della natura è totale grazie al divieto di traffico automobilistico privato.' },
    ],
    description: {
      presentation:
        'Affacciata sull’estuario del fiume Ems al confine con i Paesi Bassi, la Frisia Orientale (Ostfriesland) rappresenta un volto appartato e profondamente suggestivo della Germania del Nord: canali portuali animati, musei d’arte moderna, borghi di pescatori con i mulini a vento e la collana delle sette isole sabbiose lungo il Mare dei Wadden.',
      historicalContext:
        'Porto mercantile marittimo indipendente nei secoli delle guerre religiose cinquecentesche, Emden accolse migliaia di profughi protestanti olandesi assorbendo un’impronta linguistica e architettonica vicina ai Paesi Bassi. Nel 1986 il giornalista e fondatore della rivista «Stern» Henri Nannen donò alla città nativa la sua straordinaria raccolta d’arte espressionista per dare vita alla Kunsthalle Emden.',
      artAndArchitecture:
        'A Emden il nucleo storico intorno al Ratsdelft allinea navi-faro gialle, il Municipio ricostruito con il museo cittadino e il moderno complesso in mattoni della Kunsthalle che custodisce tele di Kirchner, Nolde, Beckmann e Pechstein. Percorrendo poi la diga verso nord si incontrano il borgo intatto di Greetsiel con i due mulini a galleria ottocenteschi (Zwillingsmühlen), le chiesette in mattoni isolate sui monticelli artificiali («Warften») costruiti contro le maree e i porti d’imbarco di Norddeich e Neuharlingersiel per le isole di Norderney e Spiekeroog.',
      visitExperience:
        'Il soggiorno ideale alterna cultura urbana a Emden (Kunsthalle e Museo Otto Waalkes al porto) con un’escursione in bicicletta o auto tra gli argini costieri di Greetsiel e del faro di Pilsum, concludendo sempre il pomeriggio in una «Teestube» locale con la cerimonia delle tre tazze di Ostfriesentee e torta alla panna e uvetta.',
    },
    practical: {
      recommendedTime: '1 giorno intero (o base di 2 giorni per le isole)',
      locationAndAccess: 'Emden Zentrum (Am Delft / Hinter dem Rahmen 13) e fascia costiera della Krummhörn fino a Norddeich Mole.',
      publicTransport: 'Treni IC/RE diretti da Hannover, Brema e Colonia fino a Emden Hbf e Norddeich Mole (coincidenze sincronizzate coi traghetti per Norderney e Juist).',
      openingHoursNote: 'Kunsthalle Emden mar–ven 10:00–17:00, sab–dom 11:00–17:00; porto e dighe sempre aperti.',
      ticketsNote: 'Kunsthalle Emden circa 11 euro; traghetto a/r per le isole circa 22–35 euro.',
      officialSite: 'https://www.kunsthalle-emden.de',
      accessibility: 'Kunsthalle, porti di Emden e Greetsiel e traghetti moderni interamente accessibili.',
      tips: 'Provare il panino caldo con gamberetti freschi del Mare del Nord («Krabbenbrötchen») direttamente sui pescherecci di Greetsiel.',
    },
  },
];
