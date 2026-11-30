import { Place } from '../../types/guide';

export const PLACES_V01D2: Place[] = [
  // ============================================================================
  // VALLE DI BARYCZ, CITTÀ STORICHE, KRZESZÓW E HENRYKÓW (idx 96..113) — 18 LUOGHI
  // ============================================================================
  {
    id: 'barycz-milicz-stagni-di-milicz',
    cityId: 'barycz-castelli-slesiani',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Milicz: Stagni di Milicz',
    namePl: 'Stawy Milickie',
    zone: 'Altri centri e abbazie',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 51.535,
    lon: 17.272,
    description: {
      presentation:
        'Disseminati nella vasta pianura alluvionale del fiume Barycz attorno a Milicz, a circa cinquanta chilometri a nord-est di Breslavia, gli Stagni di Milicz (Stawy Milickie) costituiscono il più esteso complesso europeo di vasche ittiche storiche d’origine medievale e uno dei santuari ornitologici più importanti dell’intera Europa centrale. Su oltre settemilacinquecento ettari di specchi d’acqua — suddivisi in circa duecentottanta bacini collegati da dighe alberate, argini erbosi e canneti fitti — convivono armoniosamente la millenaria acquacoltura della carpa di Milicz e una straordinaria ricchezza faunistica. Qui trovano rifugio e sito di nidificazione quasi trecento specie di uccelli, tra cui l’aquila di mare, la gru cenerina, la cicogna nera, il tarabuso e migliaia di oche e anatre selvatiche durante le migrazioni autunnali. Percorsi ciclabili su vecchi tracciati ferroviari a scartamento ridotto, torrette in legno per il birdwatching e passerelle fra le acque consentono di esplorare in silenzio questo paesaggio piatto e luminoso.',
      historicalContext:
        'La creazione degli stagni iniziò nel XII e XIII secolo su iniziativa dei monaci cistercensi provenienti da Trzebnica e da Lubiąż, che scavarono e arginarono le zone paludose lungo le calme anse del fiume Barycz per allevare pesce destinato ai lunghi periodi di digiuno liturgico. Nel corso del Settecento e dell’Ottocento la famiglia aristocratica dei Maltzan perfezionò il sistema di chiuse e canali idraulici mantenendo però intatto il carattere naturale delle sponde ricche di giunchi. Nel 1963 la parte più preziosa divenne riserva naturale ornitologica (poi ampliata nel 1996 nel Parco Paesaggistico), entrando infine nella rete internazionale delle zone umide Ramsar e nei siti protetti Natura 2000.',
      artAndArchitecture:
        'Paesaggio anfibio storico disegnato da argini medievali alberati di querce secolari, chiuse idrauliche tradizionali in legno e torri d’osservazione ornitologica.',
      visitExperience:
        'Meta ideale per ciclisti, fotografi naturalisti e appassionati di birdwatching, particolarmente suggestiva all’alba in primavera e durante i grandi raduni migratori d’ottobre e novembre.'
    },
    highlights: [
      {
        title: 'Torrette ornitologiche di Grabownica e Ruda Sułowska',
        detail:
          'Lungo gli argini dei bacini maggiori sorgono punti d’avvistamento schermati in legno da cui osservare con il binocolo cigni, svassi, aironi bianchi e il maestoso volo dell’aquila di mare.'
      },
      {
        title: 'Centro Naturale ed Educativo di Ruda Sułowska',
        detail:
          'Moderno polo didattico immerso tra gli stagni occidentali, con percorso fotografico faunistico, noleggio bici e ristoranti dove gustare la celebre carpa tradizionale di Milicz.'
      },
      {
        title: 'Piste ciclabili sulle vecchie ferrovie a scartamento ridotto',
        detail:
          'L’antico tracciato della ferrovia locale di Milicz-Żmigród è stato trasformato in una pista asfaltata pianeggiante che attraversa boschi, prati e argini fra gli stagni.'
      }
    ],
    practical: {
      recommendedTime: 'Mezza giornata o intera giornata in bicicletta',
      locationAndAccess: 'Area compresa tra Żmigród, Ruda Sułowska, Milicz e Krośnice (circa 50 km a nord-est di Breslavia lungo la statale 15).',
      publicTransport: 'Treni regionali diretti da Breslavia Główny a Milicz e Żmigród in circa un’ora; molti treni consentono il trasporto di biciclette.',
      openingHoursNote: 'Gli argini pubblici e le piste ciclabili autorizzate sono accessibili dall’alba al tramonto tutto l’anno; per entrare nelle aree interne di riserva stretta occorre attenersi ai soli sentieri segnalati e alle stagioni consentite. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso ai sentieri pubblici e alle torrette lungo le strade autorizzate è gratuito; eventuali centri visita o safari in carrozza a Ruda Sułowska prevedono biglietto. Verificare sul sito ufficiale.',
      officialSite: 'https://stawymilickie.pl',
      accessibility: 'Le piste ciclabili asfaltate e gran parte degli argini principali in ghiaia compatta sono completamente piani.',
      tips: 'Portare binocolo e repellente antizanzare in tarda primavera; in ottobre non perdere la Festa della Carpa e delle Migrazioni attorno a Milicz.',
      practicalSummary:
        'Gli Stagni di Milicz sono accessibili gratuitamente lungo le piste ciclabili e i sentieri pubblici autorizzati tutto l’anno, evitando però le zone di riserva integrale durante la riproduzione primaverile degli uccelli. Terreno pianeggiante ottimo per biciclette; programmi dei centri didattici ed escursioni guidate vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Molti grandi stagni hanno nomi popolari antichi risalenti ai tempi dei cistercensi e dei conti Maltzan, come "Słoneczny Górny" o "Staw Grabownica" (il maggiore, esteso per oltre duecentottanta ettari).',
      'La carpa di Milicz (Karp Milicki) possiede dal 2012 l’indicazione geografica protetta polacca e viene pescata con la tradizionale pesca a rete d’autunno (odłowy) dopo il prosciugamento graduale delle vasche.'
    ],
    nearbyPlaceIds: ['barycz-milicz-parco-paesaggistico-valle-di-baryc', 'abbazi-trzebnica-santuario-di-santa-edvige', 'barycz-olesnica-castello']
  },
  {
    id: 'barycz-milicz-parco-paesaggistico-valle-di-baryc',
    cityId: 'barycz-castelli-slesiani',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Milicz: Parco Paesaggistico Valle di Barycz',
    namePl: 'Dolina Baryczy',
    zone: 'Altri centri e abbazie',
    type: 'parco-paesaggistico',
    stars: 2,
    categories: ['ambientale'],
    lat: 51.518,
    lon: 17.285,
    description: {
      presentation:
        'Esteso per oltre ottantasettemila ettari a cavallo tra i voivodati della Bassa Slesia e della Grande Polonia, il Parco Paesaggistico della Valle di Barycz (Park Krajobrazowy Dolina Baryczy) abbraccia l’intero bacino del fiume più pigro e meandriforme della Polonia — il Barycz, noto per avere la pendenza idraulica più dolce fra i grandi fiumi del Paese. Il parco tutela un mosaico ecologico straordinariamente integro in cui si alternano gli specchi d’acqua storici degli stagni di Milicz e Żmigród, antichi querceti paludosi, ontaneti sommersi, prati umidi da sfalcio ricchi di farfalle rare e foreste miste di pini su lievi dune sabbiose. Caratteristica culturale distintiva della regione è l’identità della "Valle delle Carpe Colorate" (Kolorowy Szlak Karpia), costellata di grandi statue artistiche dipinte a mano di carpe collocate nei villaggi tra Milicz, Krośnice e Przygodzice, affiancate da castelli romantici nel verde come il Palazzo dei Maltzan a Milicz e le rovine di Żmigród.',
      historicalContext:
        'Istituito ufficialmente nel 1996 per armonizzare la conservazione naturale con le attività agricole, forestali e itticole tradizionali della conca, il parco rappresenta oggi un modello europeo di turismo lento ed ecoturismo sostenibile promosso sotto il marchio locale "Dolina Baryczy Poleca". L’area attorno a Milicz e Żmigród ospitò nel corso dei secoli vasti latifondi nobiliari — tra cui quelli dei principi von Hatzfeldt a Żmigród e dei conti von Maltzan a Milicz — che alternarono alla caccia nei boschi di latifoglie la cura dei canali fluviali e dei parchi paesaggistici inglesi lungo le sponde del Barycz.',
      artAndArchitecture:
        'Corridoio naturale fluviolacustre caratterizzato da itinerari ciclabili tematici, torri panoramiche lignee, edifici storici in mattoni rossi di ex ferrovie e residenze padronali immerse nei boschi.',
      visitExperience:
        'Territorio ideale per gite lente in bicicletta o in canoa lungo i meandri tranquilli del fiume Barycz tra primavera e autunno.'
    },
    highlights: [
      {
        title: 'Discesa in kayak sui meandri del fiume Barycz',
        detail:
          'La corrente lentissima e l’assenza di rapide rendono i tratti fluviali tra Odolanów, Milicz e Żmigród perfetti per tranquille escursioni in canoa attraverso tunnel verdi di salici e ontani.'
      },
      {
        title: 'Parco del Palazzo Maltzan a Milicz e Torre di Żmigród',
        detail:
          'A Milicz il parco inglese circonda l’elegante palazzo classicista dei conti Maltzan; poco più a ovest le rovine del castello di Żmigród conservano una suggestiva torre cinquecentesca immersa nei giardini fluviali.'
      }
    ],
    practical: {
      recommendedTime: 'Intera giornata o fine settimana all’aria aperta',
      locationAndAccess: 'Territorio attorno a Milicz, Żmigród, Krośnice e Sułów nella Bassa Slesia settentrionale.',
      publicTransport: 'Treni da Breslavia Główny per Żmigród e Milicz; collegamenti autobus regionali locali.',
      openingHoursNote: 'Territorio aperto liberamente tutto l’anno; i noleggi kayak e i piccoli trenini turistici di Krośnice seguono stagionalità primaverile-estiva. Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso al parco paesaggistico interamente gratuito.',
      officialSite: 'https://www.barycz.pl',
      accessibility: 'Pianura quasi assoluta con piste ciclabili asfaltate e strade forestali battute molto scorrevoli.',
      tips: 'Provare i percorsi del Kolorowy Szlak Karpia e prenotare una discesa guidata in kayak tra Milicz e Sułów in estate.',
      practicalSummary:
        'Il Parco Paesaggistico della Valle di Barycz è aperto gratuitamente tutto l’anno lungo tutte le strade e piste ciclabili segnalate. Il paesaggio completamente pianeggiante facilita qualsiasi attività dolce all’aperto; calendario delle pesche tradizionali d’autunno, servizi kayak e trenini di Krośnice vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il Barycz scorre con una pendenza media inferiore allo 0,3 per mille, formando così tante anse e ristagni naturali da aver favorito nei secoli lo sviluppo degli allevamenti ittici.',
      'A Krośnice è stata ricostruita una piccola ferrovia a vapore/scartamento ridotto immersa nel parco che attira moltissime famiglie lungo le rive degli stagni.'
    ],
    nearbyPlaceIds: ['barycz-milicz-stagni-di-milicz', 'abbazi-trzebnica-santuario-di-santa-edvige', 'barycz-olesnica-castello']
  },
  {
    id: 'klodzk-zloty-stok-miniera-d-oro',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Złoty Stok: miniera d’oro',
    namePl: 'Kopalnia Złota',
    zone: 'Altri centri e abbazie',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 50.4431,
    lon: 16.8736,
    description: {
      presentation:
        'Nascosta nella valle boscosa dei Monti Dorati (Góry Złote) alle porte orientali della Contea di Kłodzko, la Miniera d’Oro di Złoty Stok (Kopalnia Złota) è la più celebre e divertente miniera storica visitabile della Polonia. Con oltre mille anni di storia estrattiva alle spalle — dapprima d’oro alluvionale e sotterraneo e successivamente di arsenico — il complesso conserva trecento chilometri di gallerie scavate su più livelli nella montagna rocciosa. Il percorso guidato percorre la storica galleria "Gertruda" e la spettacolare galleria "Czarna" ("Nera"), svelando tra strumenti d’epoca e luci scenografiche l’unica cascata sotterranea visitabile della Polonia, alta oltre otto metri e scrosciante nelle viscere della roccia. L’itinerario si conclude in grande allegria con un viaggio su un piccolo trenino minerario arancione attraverso le viscere buie del monte e con una sosta nell’adiacente borgo medievale ricostruito e nella vecchia zecca ducale.',
      historicalContext:
        'Le prime tracce dell’estrazione aurifera intorno a Złoty Stok (in tedesco Reichenstein) risalgono almeno al XIII secolo, con la prima menzione documentaria delle attività minerarie intorno al 1273. Tra il Quattrocento e il Cinquecento il giacimento conobbe il suo apogeo europeo sotto i duchi di Ziębice-Oleśnica (dinastia dei Poděbrady), che batterono qui preziosi ducati d’oro e aprirono una propria zecca. Quando nel XVII secolo le vene aurifere divennero meno redditizie, la miniera divenne la principale fonte mondiale di arsenico estratto dai minerali locali di löllingite fino alla chiusura definitiva nel 1961. Nel 1996 le gallerie superiori sono state messe in sicurezza e trasformate in un vivace parco-museo minerario.',
      artAndArchitecture:
        'Complesso minerario storico scavato nella roccia metamorfica con gallerie cinquecentesche a sezione ogivale lavorate a mano, sala del tesoro d’oro simulato, cascata interna e trenino su binario stretto.',
      visitExperience:
        'Visita guidata briosa e ricchissima di aneddoti storici e leggende (perfetta anche per famiglie con bambini), completata dal museo della zecca e dalla fusione di lingotti ricordo.'
    },
    highlights: [
      {
        title: 'Galleria Gertruda e unica cascata sotterranea polacca',
        detail:
          'Nella Galleria Nera (Sztolnia Czarna) un flusso d’acqua sotterraneo precipita con fragore per otto metri nella roccia illuminata a colori, creando un effetto spettacolare a decine di metri sotto i boschi.'
      },
      {
        title: 'Trenino minerario sotterraneo e Museo dei Minerali',
        detail:
          'Al termine della visita a piedi un convoglio elettrico conduce i visitatori lungo un tunnel rettilineo di trecento metri verso l’uscita esterna. Nel vicino padiglione sono esposti campioni naturali d’oro e arsenico.'
      },
      {
        title: 'Scivolo sotterraneo e Villaggio Storico (Średniowieczna Osada Górnicza)',
        detail:
          'All’interno della miniera i più coraggiosi possono percorrere uno scivolo in legno lungo diversi metri fra due livelli, mentre all’esterno una ricostruzione didattica mostra mulini e ruote idrauliche medievali funzionanti.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (3 ore includendo l’Osada Górnicza o la galleria Ochrowa)',
      locationAndAccess: 'Via Złota 7 a Złoty Stok, circa 20 km a est di Kłodzko lungo la strada nazionale 46 verso Paczków e Nysa.',
      publicTransport: 'Collegamenti autobus extraurbani da Kłodzko verso Paczków/Nysa con fermata a Złoty Stok.',
      openingHoursNote: 'Aperta quasi tutti i giorni dell’anno con partenze frequenti dei gruppi guidati; orari ridotti in inverno. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso per la miniera o combinato con la Galleria dell’Ocra e il villaggio medievale. Verificare sul sito ufficiale.',
      officialSite: 'https://kopalniazlota.pl',
      accessibility: 'Il percorso sotterraneo presenta tratti irregolari, bassa volta in alcuni punti e scale verso la cascata; solo alcune sezioni esterne o iniziali della galleria Gertruda possono essere valutate su richiesta per disabilità lievi.',
      tips: 'Portare sempre una giacca calda perché nelle gallerie la temperatura costante tutto l’anno è di circa 7 °C.',
      practicalSummary:
        'La Miniera d’Oro di Złoty Stok è aperta tutto l’anno con visite guidate a orari cadenzati e temperatura sotterranea intorno ai 7 gradi. Il percorso interno comporta gradini e umidità non adatti a carrozzine; tariffe dei vari pacchetti d’ingresso e orari stagionali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Nell’Ottocento la miniera di Złoty Stok produceva oltre la metà di tutto l’arsenico del mondo; parte del composto veniva lavorato nello stabilimento locale e venduto in tutta Europa.',
      'Secondo la tradizione locale, le famose gocce curative "Elisir di Złoty Stok" nate nella vecchia farmacia cittadina contenevano microscopiche dosi controllate di arsenico e decine di erbe dei Sudeti.'
    ],
    nearbyPlaceIds: ['klodzk-kamieniec-zabkowicki-palazzo-di-marianna', 'klodzk-bardo-santuario-della-madonna-di-bardo', 'klodzk-fortezza-di-klodzko']
  },
  {
    id: 'klodzk-zabkowice-slaskie-torre-inclinata',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Ząbkowice Śląskie: Torre inclinata',
    namePl: 'Krzywa Wieża',
    zone: 'Altri centri e abbazie',
    type: 'monumento',
    stars: 2,
    categories: ['storico'],
    lat: 50.5889,
    lon: 16.8128,
    description: {
      presentation:
        'Nel cuore della storica città di Ząbkowice Śląskie (l’antica Frankenstein slesiana), a breve distanza dalla Piazza del Mercato e dalle rovine del castello rinascimentale, svetta uno dei monumenti più insoliti dell’intera Polonia: la celebre Torre Inclinata (Krzywa Wieża). Alta trentaquattro metri e costruita in robusta pietra di cava e mattoni a vista, la massiccia torre civica mostra un vistoso scostamento dalla verticale superiore a due metri e quattordici centimetri, guadagnandosi il soprannome popolare di "Torre di Pisa della Slesia". Salendo i cento trentanove scalini lignei all’interno — lungo pareti che fanno percepire fisicamente la pendenza dell’edificio — si raggiunge il ballatoio panoramico sommitale da cui lo sguardo abbraccia i tetti rossi della città vecchia, le cime dei Monti Sowie e i profili della Terra di Kłodzko. Accanto alla torre, la tradizione locale unisce alla storia architettonica anche le suggestive vicende seicentesche del nome Frankenstein e il vicino laboratorio di curiosità storiche.',
      historicalContext:
        'Le origini precise dell’inclinazione e della data di fondazione della torre sono oggetto di dibattito tra gli storici dell’architettura: eretta probabilmente tra la fine del XIII e il XIV secolo come parte del sistema difensivo o come torre d’osservazione civica accanto alla porta urbica e poi trasformata in campanile della vicina chiesa di Sant’Anna nel Quattrocento, subì un cedimento del terreno sotto le fondamenta argillose (forse aggravato dal terremoto del 1590). Dopo il grande incendio cittadino del 1858, quando i cittadini pensarono di demolirla per timore di crolli, l’amministrazione prussiana ne promosse invece il consolidamento statico aggiungendo il curioso coronamento neogotico merlato superiore nel 1860 per farla diventare simbolo e belvedere cittadino.',
      artAndArchitecture:
        'Torre medievale in pietra e mattoni alta 34 metri con inclinazione di 2,14 metri rispetto all’asse verticale, coronata nel 1860 da terrazza panoramica merlata neogotica.',
      visitExperience:
        'Salita breve ma divertente sui gradini interni obliqui per provare il singolare disorientamento dell’equilibrio e godere dell’ampio panorama dai merli.'
    },
    highlights: [
      {
        title: 'Salita alla terrazza merlata dei 139 gradini',
        detail:
          'Durante l’ascesa dentro il fusto murario inclinato la percezione del pavimento leggermente obliquo accompagna fino all’aperto sul terrazzo panoramico a 34 metri d’altezza.'
      },
      {
        title: 'Chiesa gotica di Sant’Anna e vicina Piazza del Mercato',
        detail:
          'Ai piedi della torre si trova l’antica chiesa gotica in mattoni del XIV secolo e il Rynek cittadino dominato dal Municipio neogotico e dalle mura medievali.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti (abbinabile al Castello e al centro di Ząbkowice Śląskie)',
      locationAndAccess: 'Via Świętego Wojciecha 7 a Ząbkowice Śląskie, due minuti a piedi a sud-est del Rynek e cinque minuti dal Castello.',
      publicTransport: 'Stazione ferroviaria Ząbkowice Śląskie a circa 12 minuti a piedi in piano dal centro.',
      openingHoursNote: 'Aperta tutto l’anno con orari diurni più ampi in primavera ed estate; può chiudere in giornate di temporali o forte ghiaccio sulla terrazza. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto economico singolo o cumulativo con il Castello di Ząbkowice Śląskie e il percorso di Frankenstein. Verificare sul sito ufficiale.',
      officialSite: 'https://krzywawieza.eu',
      accessibility: 'Accesso ai piani superiori tramite 139 scalini stretti e ripidi su torre storica, non accessibile a carrozzine.',
      tips: 'Acquistare il biglietto combinato presso il punto informativo della Torre Inclinata per visitare anche le rovine del vicino Castello e la sala storica dedicata allo scandalo seicentesco di Frankenstein.',
      practicalSummary:
        'La Torre Inclinata di Ząbkowice Śląskie è visitabile tutto l’anno durante gli orari di apertura diurna, con possibile biglietto combinato insieme al castello vicino. La salita richiede di affrontare oltre cento trenta gradini stretti non compatibili con carrozzine. Orari esatti, tariffe e aperture festive vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il nome storico tedesco di Ząbkowice era proprio "Frankenstein": nel 1606 un celebre processo ai becchini locali accusati di profanare le tombe e preparare unguenti velenosi durante la peste suscitò scalpore in tutta Europa e secondo molti studiosi potrebbe aver ispirato l’autrice Mary Shelley.',
      'Con i suoi 2,14 metri di pendenza su 34 metri d’altezza, la torre di Ząbkowice supera percentualmente molte altre celebri torri pendenti europee.'
    ],
    nearbyPlaceIds: ['klodzk-zabkowice-slaskie-castello', 'klodzk-kamieniec-zabkowicki-palazzo-di-marianna', 'abbazi-henrykow-abbazia-cistercense']
  },
  {
    id: 'klodzk-zabkowice-slaskie-castello',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Ząbkowice Śląskie: Castello',
    namePl: 'Zamek',
    zone: 'Altri centri e abbazie',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 50.5889,
    lon: 16.8128,
    description: {
      presentation:
        'Situato sull’orlo occidentale del nucleo urbano di Ząbkowice Śląskie, circondato da alberi secolari e dall’antico fossato erboso, il Castello di Ząbkowice (Zamek w Ząbkowicach Śląskich) offre una delle testimonianze più monumentali e suggestive dell’architettura fortificata del primo Rinascimento in Bassa Slesia. Pur presentandosi oggi in stato di solenne rovina consolidata e messa in sicurezza, l’imponente quadrilatero di mura in pietra grigia conserva integralmente le sue quattro ali perimetrali attorno al grande cortile d’armi, la slanciata torre d’ingresso anteriore con portale bugnato, i caratteristici bastioni angolari rotondi (rondele) e le ampie cornici lapidee delle finestre rinascimentali. I recenti restauri hanno permesso di aprire al pubblico i sotterranei voltati, gli spazi dell’avancorpo e alcuni camminamenti di ronda, consentendo di leggere con estrema chiarezza l’ingegnoso passaggio architettonico dai castelli gotici alle residenze-fortezze moderne del Cinquecento.',
      historicalContext:
        'La prima fortezza difensiva gotica sul posto risale all’inizio del XIV secolo sotto i duchi Piast di Świdnica-Ziębice (Bolko I e Bolko II) a presidio della strada verso Praga. Dopo aver subito gravi distruzioni durante gli assedi delle truppe di Mattia Corvino nel 1468, l’antico castello fu acquisito dalla dinastia boema dei Poděbrady. Tra il 1522 e il 1532 il duca Carlo I di Ziębice-Oleśnica (Karol I Podiebrad) fece costruire quasi ex novo — su progetto dell’architetto Benedikt Ried o di maestri della sua cerchia praghese — un grandioso castello-palazzo rinascimentale quadrangolare munito di basteie per l’artiglieria. Saccheggiato nella Guerra dei Trent’anni e rovinato definitivamente da un incendio nel 1784 dopo essere stato adibito a granaio e caserma prussiana, è stato protetto come rovina monumentale ed è oggi oggetto di valorizzazione museale.',
      artAndArchitecture:
        'Fortezza-residenza protorinascimentale a pianta quadrata regolare (1522–1532) con quattro ali, torre portaia centrale, torri angolari poligonali-circolari per cannoni e portali in arenaria scolpita.',
      visitExperience:
        'Passeggiata suggestiva dentro il grande cortile cielo aperto e fra le murature secolari messe in sicurezza, ottima in abbinamento alla vicina Torre Inclinata.'
    },
    highlights: [
      {
        title: 'Cortile quadrangolare e bastioni per l’artiglieria',
        detail:
          'Entrando dall’imponente avancorpo fortificato si coglie l’armonia geometrica rinascimentale delle quattro facciate interne, oggi animate d’estate da tornei storici e concerti all’aperto.'
      },
      {
        title: 'Sotterranei voltati ed esposizione storica',
        detail:
          'Le grandi cantine in pietra conservate sotto le ali del castello ospitano mostre sugli scavi archeologici, sulle armi bianche rinascimentali e sulla dinastia dei duchi di Ziębice.'
      }
    ],
    practical: {
      recommendedTime: '40–50 minuti',
      locationAndAccess: 'Via Krzywa 1, a circa 5 minuti a piedi a ovest della Piazza del Mercato e della Torre Inclinata di Ząbkowice Śląskie.',
      publicTransport: 'Stazione ferroviaria Ząbkowice Śląskie a circa 15 minuti a piedi.',
      openingHoursNote: 'Aperto al pubblico in genere da maggio a ottobre e su orari stagionali o con visite guidate prenotate presso l’ufficio turistico in bassa stagione. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto (o cumulativo con la Torre Inclinata presso il punto informativo turistico). Verificare sul sito ufficiale.',
      officialSite: 'https://zabkowiceslaskie.pl',
      accessibility: 'Il cortile principale in erba e ghiaia battuta è abbastanza piano, mentre le rampe ai bastioni e le scale ai sotterranei presentano ostacoli.',
      tips: 'Passare prima dal punto informativo vicino alla Torre Inclinata (Krzywa Wieża) per verificare gli orari d’ingresso guidato e acquistare il biglietto combinato.',
      practicalSummary:
        'Il Castello di Ząbkowice Śląskie è visitabile stagionalmente soprattutto nella bella stagione e nei fine settimana, spesso tramite biglietto combinato con la Torre Inclinata. Le superfici interne di rovina consolidata hanno tratti erbosi e scale nei sotterranei. Giorni d’apertura, visite guidate ed eventi medievali estivi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il duca Carlo I Podiebrad, costruttore del castello rinascimentale, era nipote del grande re ussita di Boemia Giorgio di Poděbrady e trasferì qui la zecca e l’amministrazione del ducato di Ziębice.',
      'Le mura perimetrali del complesso raggiungono in alcuni punti basamentali uno spessore superiore ai tre metri per resistere ai tiri dei cannoni del XVI secolo.'
    ],
    nearbyPlaceIds: ['klodzk-zabkowice-slaskie-torre-inclinata', 'klodzk-kamieniec-zabkowicki-palazzo-di-marianna', 'abbazi-henrykow-abbazia-cistercense']
  },
  {
    id: 'barycz-bolkow-castello',
    cityId: 'barycz-castelli-slesiani',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Bolków: Castello',
    namePl: 'Zamek Bolków',
    zone: 'Altri centri e abbazie',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 50.9217,
    lon: 16.0978,
    description: {
      presentation:
        'Arroccato su un’aspra collina scistosa a picco sulla valle del fiume Nysa Szalona all’imbocco della Strada dei Castelli dei Piast, il Castello di Bolków (Zamek Bolków) è una delle più imponenti e caratteristiche fortezze medievali della Bassa Slesia. La sua silhouette inconfondibile è dominata dall’eccezionale torre principale a pianta "a goccia" (wieża dziobowa), alta circa venticinque metri e provvista di un affilato sperone triangolare rivolto verso il lato di possibile attacco per deviare i proiettili delle macchine d’assedio medievali — soluzione ingegneristica rarissima in tutta la Polonia. Salendo lungo le rampe fino ai bastioni merlati e ai grandi cortili superiori si ammira il vasto complesso che unisce l’antica roccaforte gotica in pietra scura alle ali rinascimentali edificate dal celebre architetto italiano Jakub Parr, oggi sede di un curato museo storico dedicato all’architettura fortificata slesiana e alle rievocazioni medievali.',
      historicalContext:
        'Menzionato per la prima volta negli anni settanta del Duecento sotto Boleslao II Rogatka, il castello fu trasformato in fortezza strategica chiave dal duca Bolko I il Severo di Świdnica-Jawor e ampliato dal nipote Bolko II nel Trecento per custodire il tesoro ducale e sorvegliare i passi verso la Boemia. Reso quasi inespugnabile per oltre due secoli — resistendo perfino agli assalti hussiti —, fu profondamente ristrutturato tra il 1539 e il 1550 dal maestro lombardo Jakub Parr (Pahr) per conto della corte reale, che vi aggiunse mura bastionate per l’artiglieria e nuovi appartamenti residenziali. Nel 1703 entrò tra i possessi dei monaci cistercensi dell’abbazia di Krzeszów fino alla secolarizzazione del 1810, andando poi in rovina romantica prima dei restauri conservativi del Novecento.',
      artAndArchitecture:
        'Fortezza gotico-rinascimentale d’altura in scisto locale celebre per la singolare torre a sperone cuneiforme ("a goccia") del XIII–XIV secolo e il sistema difensivo cinquecentesco di Jakub Parr.',
      visitExperience:
        'Visita molto coinvolgente grazie ai camminamenti panoramici sui monti Kaczawskie, alla salita sulla torre a goccia e alla bella veduta sottostante sul Rynek porticato di Bolków.'
    },
    highlights: [
      {
        title: 'Torre a sperone cuneiforme ("a goccia")',
        detail:
          'Lo sperone triangolare lungo lo spigolo sud-occidentale rendeva la torre invulnerabile ai colpi diretti di catapulte e artiglieria; dalla sua cima si domina l’intero orizzonte dei Monti Kaczawskie e dei Monti dei Giganti.'
      },
      {
        title: 'Cortili rinascimentali di Jakub Parr e Museo del Castello',
        detail:
          'Nell’ex ala residenziale conosciuta come "Dom Niewiast" sono esposte armi medievali, armature, ceramiche, mappe e modelli dell’intero sistema dei Castelli dei Piast della Bassa Slesia.'
      },
      {
        title: 'Vista sul vicino Castello di Świny e sul Rynek di Bolków',
        detail:
          'Dai bastioni nord si scorgono chiaramente a meno di tre chilometri le rovine del vicino Castello di Świny, mentre ai piedi della rocca si stendono i tetti del centro storico di Bolków con le caratteristiche case porticate.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Via Zamkowa 1 a Bolków, subito sopra il Rynek cittadino lungo la strada nazionale 3/5 verso Jelenia Góra.',
      publicTransport: 'Collegamenti autobus extraurbani tra Legnica, Świdnica, Wałbrzych e Jelenia Góra con fermata nel centro di Bolków ai piedi della salita.',
      openingHoursNote: 'Aperto tutto l’anno (con chiusura settimanale generalmente il lunedì e orari più brevi nei mesi invernali). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso con tariffa intera e ridotta; possibile tariffa speciale in giorni festivi e rievocazioni. Verificare sul sito ufficiale.',
      officialSite: 'https://zamek-bolkow.info.pl',
      accessibility: 'La rampa acciottolata di accesso in salita e le numerose scale interne verso i bastioni e la torre escludono l’accessibilità per carrozzine.',
      tips: 'Evitare il fine settimana di metà luglio durante il celebre "Castle Party" (il maggiore festival europeo di musica gothic-rock ospitato nei cortili) se si cerca silenzio storico, oppure sceglierlo apposta se si ama l’atmosfera musicale alternativa.',
      practicalSummary:
        'Il Castello di Bolków è aperto tutto l’anno (solitamente chiuso il lunedì, eccetto stagione eventi) con biglietto d’ingresso a tariffa moderata. Il complesso d’altura su roccia e selciato richiede salite e scale non adatte alla mobilità ridotta. Orari stagionali e calendario di feste medievali e festival vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A soli dieci minuti d’auto da Bolków, nel castello rinascimentale-gotico di Świny visibile direttamente dai bastioni, sorge il più antico castello privato documentato della Slesia, citato già nel 1108.',
      'Dal 1997 i cortili medievali del Castello di Bolków ospitano ogni estate uno dei maggiori festival internazionali di musica darkwave e gothic rock d’Europa ("Castle Party").'
    ],
    nearbyPlaceIds: ['bolesl-boleslawiec-castello', 'jawor-chiesa-della-pace', 'barycz-strzegom-basilica-dei-santi-pietro-e-paol']
  },
  {
    id: 'barycz-lwowek-slaski-piazza-del-mercato-e-munici',
    cityId: 'barycz-castelli-slesiani',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Lwówek Śląski: piazza del mercato e municipio',
    namePl: 'Lwówek Śląski: Rynek e Ratusz',
    zone: 'Altri centri e abbazie',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.1106,
    lon: 15.5861,
    description: {
      presentation:
        'Adagiata nella verde valle del fiume Bóbr alle porte dei Monti Kaczawskie, Lwówek Śląski è una delle città storiche più antiche della Polonia e conserva attorno alla propria ampia Piazza del Mercato (Plac Wolności) uno straordinario palazzo municipale cinquecentesco di rara eleganza gotico-rinascimentale. Al centro dell’allungata spianata sorge il Municipio (Ratusz), riconoscibile dal ripido tetto a padiglione, dai caratteristici abbaini e dalla slanciata torre civica medievale con quadrante astronomico e balaustra sommitale. Progettato nei primi decenni del Cinquecento dal grande maestro Wendel Roskopf di Görlitz, il Ratusz custodisce al suo interno saloni d’epoca di immenso prestigio — fra cui la celebre Sala del Tribunale e l’atrio voltato con nervature intrecciate e sculture policrome tardogotiche, nonché curiose memorie storiche tra cui le tracce della leggendaria "Banda dell’Orso". Attorno alla piazza si distinguono inoltre le suggestive fontane storiche del Leone, della Lavandaia e di San Francesco e i tratti ben conservati della doppia cinta muraria medievale poco distante.',
      historicalContext:
        'Fondata nel 1217 dal duca Enrico I il Barbuto — prima città della Bassa Slesia a ricevere per iscritto un proprio diritto municipale modello ("diritto di Lwówek", ispiratore di decine di centri vicini) —, la cittadina prosperò nel Medioevo grazie alle miniere d’oro alluvionale lungo il Bóbr, al commercio dei panni e alla celebre birra prodotta fin dal 1209. Tra il 1522 e il 1524 il consiglio incaricò Wendel Roskopf di riedificare il Municipio in stile tardogotico-rinascimentale, mentre nell’Ottocento Hans Poelzig e restauratori berlinesi ne curarono l’ampliamento storico. Nonostante le gravi distruzioni patite dai quartieri periferici nel 1945, il Ratusz salvò miracolosamente le sue splendide sale interne ed è stato completamente restaurato.',
      artAndArchitecture:
        'Municipio gotico-rinascimentale del 1522–1524 opera di Wendel Roskopf con torre trecentesca, portali lapidei istoriati, volte a rete e ricche decorazioni scultoree borghesi.',
      visitExperience:
        'Centro autentico e poco affollato dal turismo di massa, perfetto per ammirare i capolavori di Wendel Roskopf, passeggiare lungo le mura medievali e visitare i vicini affioramenti naturali di Szwajcaria Lwówecka.'
    },
    highlights: [
      {
        title: 'Sale storiche di Wendel Roskopf nel Municipio',
        detail:
          'L’atrio d’onore, l’antico tribunale e la sala del matrimonio conservano rarissime volte rinascimentali a nervature curvilinee e lapidi satiriche d’epoca cinquecentesca sulle abitudini dei giudici e dei cittadini.'
      },
      {
        title: 'Fontane del Leone e delle Lavandaie sul Rynek',
        detail:
          'Due fontane storiche restaurate ritmano l’asse pedonale della piazza davanti alla facciata ovest e est del Ratusz, circondate da tigli e edifici storici ricostruiti.'
      },
      {
        title: 'Doppia cinta muraria medievale e Birrificio storico',
        detail:
          'A soli due minuti dal Rynek corrono lunghi tratti delle mura cittadine trecentesche con le Torri di Bolesławiec e Lubań e l’edificio storico del Browar Lwówek, tra i birrifici più antichi della Polonia.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa (includendo il giro lungo le mura cittadine)',
      locationAndAccess: 'Plac Wolności 1 nel centro di Lwówek Śląski, circa 35 km a nord di Jelenia Góra e 22 km a sud di Bolesławiec.',
      publicTransport: 'Collegamenti bus regionali da Jelenia Góra e Bolesławiec; servizio ferroviario stagionale o bus sostitutivi sulla valle del Bóbr.',
      openingHoursNote: 'La piazza è sempre aperta; gli interni del Municipio e il piccolo museo storico (Placówka Historyczno-Muzealna) seguono gli orari d’ufficio municipali e dell’ufficio turistico dal lunedì al venerdì/sabato. Verificare sul sito ufficiale.',
      ticketsNote: 'Esterno gratuito; ingresso alle sale storiche del Ratusz gratuito o simbolico presso il punto informativo interno. Verificare sul sito ufficiale.',
      officialSite: 'https://lwowekslaski.pl',
      accessibility: 'La piazza pedonale è piana e regolare; l’accesso ai saloni superiori del Ratusz avviene per scale storiche.',
      tips: 'Chiedere all’ufficio turistico nel Municipio la chiave o l’accompagnamento per vedere l’interno della Sala delle Nozze e la curiosa lastra del "Cavaliere con la testa d’orso".',
      practicalSummary:
        'Il Rynek di Lwówek Śląski è accessibile liberamente tutto l’anno a qualsiasi ora, mentre l’ingresso alle sale storiche cinquecentesche all’interno del Municipio segue gli orari di apertura dell’amministrazione comunale e del punto informativo turistico. Orari esatti e aperture nel fine settimana vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il diritto cittadino di Lwówek concesso nel 1217 da Enrico il Barbuto divenne un modello giuridico fondamentale per molte nuove città della Polonia medievale.',
      'Sul muro storico della città sorge la celebre birreria cittadina le cui origini documentate risalgono al privilegio brassicolo del 1209, celebrata ogni estate con l’"Agata di Lwówek", festival di minerali e storia locale.'
    ],
    nearbyPlaceIds: ['bolesl-boleslawiec-piazza-del-mercato', 'jeleni-piazza-del-mercato', 'zgorze-grodziec-castello-di-grodziec']
  },
  {
    id: 'barycz-olesnica-castello',
    cityId: 'barycz-castelli-slesiani',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Oleśnica: Castello',
    namePl: 'Zamek Oleśnica',
    zone: 'Altri centri e abbazie',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.2089,
    lon: 17.3856,
    description: {
      presentation:
        'A soli trenta chilometri a nord-est di Breslavia, su una leggera altura ai margini del centro storico di Oleśnica e direttamente collegato tramite un caratteristico corridoio coperto alla vicina Basilica di San Giovanni, il Castello dei Duchi di Oleśnica (Zamek Książęcy w Oleśnicy) è uno dei più affascinanti palazzi-castelli rinascimentali della Bassa Slesia. Il vasto complesso a quattro ali intorno a un grande cortile interno sorprende per la ricchezza dei ballatoi lignee a più ordini sostenuti da eleganti loggiati ad arco e decorati dai ritratti scolpiti in rilievo dei principi costruttori lungo il portico del cortile d’onore. Sull’angolo sud-orientale si innalza ancora la poderosa torre cilindrica trecentesca in mattoni rossi alta cinquanta metri con coronamento barocco, vestigia del castello gotico originario. Benché gran parte dell’edificio ospiti oggi un centro educativo per i giovani, l’intero cortile rinascimentale, l’ingresso bugnato con le figure di Carlo II Poděbrady e di sua moglie e diverse sale storiche sono visitabili con percorso dedicato.',
      historicalContext:
        'Un primo castrum ducale dei Piast slesiani a Oleśnica risale già al XIII secolo, venendo poi trasformato nel Trecento in solida roccaforte gotica in mattoni da Corrado I di Oleśnica. Alla morte dell’ultimo Piast locale nel 1492, il ducato passò alla dinastia boema dei Poděbrady (nipoti di re Giorgio di Boemia), che tra il 1542 e il 1616 — sotto il mecenatismo dei duchi Giovanni e soprattutto di Carlo II Poděbrady — chiamarono maestri italiani tra cui Francesco Parr per trasformare il castello medievale in una splendida residenza rinascimentale di corte. Nel 1647 passò ai principi del Württemberg e nel 1884 divenne residenza ereditaria della casa imperiale degli Hohenzollern fino al 1945. Miracolosamente sopravvissuto integro all’ultimo conflitto mondiale, è stato restaurato tra gli anni Sessanta e Ottanta.',
      artAndArchitecture:
        'Residenza ducale rinascimentale slesiana a quattro ali (1542–1616) attorno a cortile con portici in pietra arenaria e ballatoi lignei intagliati, innestata su torre mastio cilindrica gotica del XIV secolo.',
      visitExperience:
        'Visita dal sapore aristocratico centrata sul suggestivo cortile interno rinascimentale, sulle logge scolpite, sulle cantine storiche e sull’abbinamento immediato con la contigua Basilica ducale.'
    },
    highlights: [
      {
        title: 'Cortile rinascimentale e loggia di Carlo II Poděbrady',
        detail:
          'Le pareti del cortile esibiscono splendide gallerie a tre ordini sovrapposti in arenaria e legno scolpito, con il celebre ingresso nord-orientale che mostra le statue a grandezza naturale dei duchi costruttori.'
      },
      {
        title: 'Torre gotica cilindrica e corridoio pensile verso la Basilica',
        detail:
          'La massiccia torre rotonda trecentesca sovrasta il profilo cittadino, mentre sul fianco orientale si osserva l’antico passaggio coperto pensile del Seicento che consentiva ai duchi di raggiungere direttamente la propria tribuna privata in chiesa.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti – 1 ora',
      locationAndAccess: 'Via Zamkowa 4 nel centro storico di Oleśnica, a circa 3 minuti a piedi dal Rynek cittadino.',
      publicTransport: 'Frequentissimi treni regionali da Wrocław Główny alla stazione di Oleśnica (25–30 minuti di viaggio), seguiti da circa 12 minuti a piedi.',
      openingHoursNote: 'Il cortile monumentale è accessibile in genere tutti i giorni in orario diurno o secondo il calendario del centro scolastico ospite (OHP); visite guidate alle sale storiche e alla torre su fascia programmata soprattutto nei fine settimana o previa prenotazione. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso al cortile ha talvolta tariffa simbolica o gratuita mentre il percorso guidato con la torre e le sale richiede un biglietto contenuto. Verificare sul sito ufficiale.',
      officialSite: 'https://zamek-olesnica.pl',
      accessibility: 'Il cortile d’onore in ciottoli e lastre è accessibile al piano terra; l’accesso ai ballatoi e alle sale storiche avviene esclusivamente per scale.',
      tips: 'Proseguire subito oltre il passaggio laterale verso la Basilica di San Giovanni Battista, visitabile spesso assieme grazie alla vicinanza immediata.',
      practicalSummary:
        'Il Castello di Oleśnica apre regolarmente il cortile rinascimentale al pubblico, mentre le visite interne guidate alle sale storiche e alla torre si concentrano soprattutto su prenotazione o in fasce orarie definite nei fine settimana e durante la stagione turistica. Orari esatti e modalità di prenotazione vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il complesso di Oleśnica conserva uno dei pochi esempi in Polonia di loggiati lignei rinascimentali ancora leggibili lungo le facciate interne di un grande palazzo ducale.',
      'Grazie al passaggio pensile coperto costruito sopra la strada, i principi di Oleśnica potevano partecipare alle funzioni liturgiche nella basilica adiacente restando completamente al riparo da sguardi e pioggia.'
    ],
    nearbyPlaceIds: ['barycz-olesnica-basilica-di-san-giovanni', 'abbazi-trzebnica-santuario-di-santa-edvige', 'wro-rynek']
  },
  {
    id: 'barycz-olesnica-basilica-di-san-giovanni',
    cityId: 'barycz-castelli-slesiani',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Oleśnica: Basilica di San Giovanni',
    namePl: 'Bazylika św. Jana',
    zone: 'Altri centri e abbazie',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 51.2089,
    lon: 17.3856,
    description: {
      presentation:
        'Addossata immediatamente al fianco orientale del Castello dei Duchi, a cui è collegata mediante uno spettacolare passaggio pensile seicentesco, la Basilica Minore di San Giovanni Apostolo ed Evangelista di Oleśnica custodisce uno dei patrimoni artistici e librari più straordinari dell’intera Bassa Slesia. L’esterno rivela una solenne basilica gotica in mattoni rossi a tre navate scandita da possenti contrafforti, alta copertura e cappelle laterali aggiunte nei secoli (tra cui la preziosa cappella funeraria rinascimentale-manierista dei Poděbrady e quella neobarocca del Württemberg). Ma la sorpresa maggiore attende all’interno: sotto le volte ogivali quattrocentesche si conservano il fastoso altare maggiore e il pulpito manieristi di scuola slesiana, l’imponente monumento sepolcrale in marmo ed alabastro dei duchi Giovanni e Carlo II, i grandi stalli rinascimentali lignei scolpiti e soprattutto la leggendaria Biblioteca Incatenata (Biblioteka Łańcuchowa) del 1594 — unica biblioteca storica di questo tipo sopravvissuta in Polonia, in cui gli antichi volumi del Cinquecento sono ancora legati con catene di ferro ai leggii originali.',
      historicalContext:
        'Sorta sul luogo di un’antica chiesa parrocchiale del XII secolo legata alla nascita della città, l’attuale edificio in mattoni fu eretto fra il 1380 e il 1460 sotto i principi Piast di Oleśnica, venendo dotato nel 1505 della maestosa volta a rete della navata centrale dopo il crollo della precedente copertura. Nel 1538 la chiesa abbracciò la Riforma protestante divenendo chiesa di corte luterana dei Poděbrady e successivamente dei principi del Württemberg, che vi aggiunsero la tribuna principesca e — nel 1594 — la preziosa Biblioteca Incatenata allestita nel locale sopra il vestibolo meridionale. Tornata al culto cattolico dopo il 1945 senza subire saccheggi bellici degli arredi cinquecenteschi, ha ricevuto nel 1998 il titolo di Basilica Minore.',
      artAndArchitecture:
        'Basilica gotica slesiana in laterizio rosso del XIV–XV secolo con volta reticolare del 1505, ricchissimo arredo manierista e barocco luterano-principesco e biblioteca cinquecentesca incatenata.',
      visitExperience:
        'Un vero scrigno nascosto poco fuori Breslavia: la visione del pulpito manierista scolpito, delle tombe principesche e dell’antica biblioteca a catene lascia senza parole gli amanti d’arte.'
    },
    highlights: [
      {
        title: 'Biblioteca Incatenata (Biblioteka Łańcuchowa) del 1594',
        detail:
          'Ospitata sopra il vestibolo sud, conserva oltre duecento preziose edizioni cinquecentesche di teologia, medicina, diritto e classici ancora fissate con catene di ferro ai banchi storici di lettura come avveniva solo a Hereford o Zutphen.'
      },
      {
        title: 'Monumento funebre dei Poděbrady e tribuna ducale',
        detail:
          'Nel presbiterio sorge lo splendido cenotafio manierista del 1612–1618 in marmo policromo e alabastro scolpito per Carlo II Poděbrady e la consorte, davanti agli splendidi scranni intarsiati.'
      },
      {
        title: 'Pulpito manierista del 1605 e grande organo storico',
        detail:
          'Il pulpito in arenaria scolpita da Friedrich Gross e Gerhard Hendrik raffigura con finissima miniatura le scene della Redenzione sopra una figura di Mosè con le Tavole della Legge.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti (60 minuti includendo la visita su richiesta alla Biblioteca Incatenata)',
      locationAndAccess: 'Plac Książęcy 2 nel centro storico di Oleśnica, proprio accanto al Castello ducale.',
      publicTransport: 'Treni frequenti da Wrocław Główny fino a Oleśnica (25 min) più 12 minuti a piedi.',
      openingHoursNote: 'La basilica è aperta quotidianamente per la visita e il culto; l’accesso alla sala superiore della Biblioteca Incatenata è possibile solo in orari guidati specifici o su prenotazione presso la canonica/ufficio turistico. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla basilica; eventuale offerta o piccolo biglietto guidato per salire alla Biblioteca Incatenata. Verificare sul sito ufficiale.',
      officialSite: 'https://bazylika.olesnica.pl',
      accessibility: 'Le navate principali al pianterreno sono agevoli con rampa o ingresso laterale piano; la Biblioteca Incatenata al piano superiore ha una stretta scala a chiocciola.',
      tips: 'Contattare con qualche giorno di anticipo la parrocchia o il centro turistico cittadino se si desidera visitare personalmente la piccola sala della Biblioteca Incatenata.',
      practicalSummary:
        'La Basilica di San Giovanni a Oleśnica apre tutti i giorni gratuitamente per la visita delle navate al di fuori delle messe. L’accesso alla celebre Biblioteca Incatenata al piano superiore avviene soltanto con guida o su appuntamento tramite la parrocchia. Orari esatti e visite guidate vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A Oleśnica sopravvivono due degli ultimi esemplari completi al mondo di biblioteche parrocchiali cinquecentesche "a catena" (libri catenati), incatenati non per sfiducia ma per consentirne la consultazione pubblica gratuita senza rischio di furto dei rarissimi volumi a stampa.',
      'Il passaggio pensile coperto che unisce la basilica al castello è il più lungo ponte privato ducale di questo tipo conservato in Bassa Slesia.'
    ],
    nearbyPlaceIds: ['barycz-olesnica-castello', 'abbazi-trzebnica-santuario-di-santa-edvige', 'wro-rynek']
  },
  {
    id: 'barycz-sroda-slaska-chiesa-di-sant-andrea',
    cityId: 'barycz-castelli-slesiani',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Środa Śląska: Chiesa di Sant’Andrea',
    namePl: 'Kościół św. Andrzeja',
    zone: 'Altri centri e abbazie',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 51.1642,
    lon: 16.5925,
    description: {
      presentation:
        'Posta poco a sud della piazza allungata di Środa Śląska, a circa trentacinque chilometri a ovest di Breslavia lungo la storica via mercantile verso Legnica, la Chiesa di Sant’Andrea Apostolo è uno degli edifici sacri medievali più importanti e suggestivi della Bassa Slesia occidentale. Costruita interamente in mattoni rossi secondo le forme sobrie e potenti del primo gotico slesiano di passaggio dal romanico, la basilica colpisce per l’armonia delle sue proporzioni allungate, per il portale occidentale profondamente strombato in laterizio modanato e soprattutto per la sua insolita torre campanaria completamente staccata dal corpo della chiesa, che si innalza solitaria accanto al sagrato con una bella galleria sommitale rinascimentale. All’interno le tre navate coperte da alte volte e archi acuti accolgono un ricco arredo barocco settecentesco dominato dall’altare maggiore con pala di scuola slesiana, da preziosi quadri di Michael Willmann o della sua bottega e da antiche lastre sepolcrali in pietra arenaria dei patrizi della città.',
      historicalContext:
        'Le origini della parrocchia risalgono al primo XIII secolo, contemporaneamente alla fondazione della città da parte del duca Enrico I il Barbuto secondo il celebre "diritto di Środa" (1223–1235), versione slesiana del diritto di Magdeburgo poi estesa a oltre cento città polacche. La chiesa in mattoni — tra le primissime grandi basiliche laterizie parrocchiali della regione — sorse fra il 1220 e il 1270 su impianto tardo-romanico-protogotico, venendo poi allungata e voltata nel XIV secolo e modificata con la facciata barocca dopo i danneggiamenti delle guerre seicentesche. L’adiacente campanile indipendente fu eretto alla fine del Quattrocento e coronato nel XVI secolo; rimasto indenne nella Seconda guerra mondiale, il complesso costituisce il cuore storico più intatto della città.',
      artAndArchitecture:
        'Basilica protogotica a tre navate in mattoni cotti del XIII secolo con preziosi elementi romanici nel presbiterio e nei portali, completata dal campanile isolato tardogotico-rinascimentale.',
      visitExperience:
        'Visita raccolta e autentica fuori dai grandi circuiti turistici, abbinabile in cinque minuti a piedi al Municipio tardogotico e al Museo Regionale sul Tesoro di Środa.'
    },
    highlights: [
      {
        title: 'Campanile isolato tardogotico e portale laterizio',
        detail:
          'La massiccia torre in mattoni rossi sorgente a poca distanza dalla facciata funge da caratteristico simbolo urbano di Środa Śląska e riprende il modello raro delle torri campanarie autonome della Slesia medievale.'
      },
      {
        title: 'Interno a tre navate e arredo barocco slesiano',
        detail:
          'I grandi pilastri rettangolari e le arcate ogivali duecentesche incorniciano gli altari barocchi intagliati del Settecento e antichi epitaffi cittadini.'
      }
    ],
    practical: {
      recommendedTime: '30 minuti',
      locationAndAccess: 'Via Kościelna / Plac Księdza Prałata Jana Żukowskiego nel centro di Środa Śląska, subito dietro il lato meridionale del Rynek.',
      publicTransport: 'Treni frequenti da Wrocław Główny alla stazione Środa Śląska (25 minuti), quindi autobus urbano o passeggiata di circa 3 km verso il centro storico.',
      openingHoursNote: 'Aperta quotidianamente per il culto e la visita; l’interno potrebbe essere chiuso nel pomeriggio al di fuori dell’orario delle messe. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito.',
      officialSite: 'https://srodaslaska.pl',
      accessibility: 'Accesso piano dal sagrato cittadino attraverso il portale principale con navate laterali agibili.',
      tips: 'Proseguire dalla chiesa lungo l’ampia piazza rettangolare (Plac Wolności) fino al Municipio medievale dove ha sede il Museo Regionale dedicato al celebre Tesoro di Środa.',
      practicalSummary:
        'La Chiesa di Sant’Andrea a Środa Śląska è visitabile gratuitamente ogni giorno, tenendo presente che al di fuori delle fasce delle celebrazioni liturgiche l’accesso può essere regolato tramite la sacrestia o limitato al vestibolo. Orari delle messe e disponibilità delle visite vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il "diritto di Środa" (Prawo średzkie), codificato proprio in questa cittadina nel XIII secolo, divenne uno dei principali modelli giuridici municipali utilizzati per fondare centinaia di città nella Polonia centrale e orientale.',
      'Il campanile staccato dal corpo della basilica doveva ospitare campane così pesanti da sconsigliarne l’innalzamento sopra le volte duecentesche della facciata.'
    ],
    nearbyPlaceIds: ['barycz-sroda-slaska-tesoro-di-sroda', 'abbazi-lubiaz-abbazia-cistercense', 'wro-rynek']
  },
  {
    id: 'barycz-sroda-slaska-tesoro-di-sroda',
    cityId: 'barycz-castelli-slesiani',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Środa Śląska: Tesoro di Środa',
    namePl: 'Skarb Średzki',
    zone: 'Altri centri e abbazie',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.1642,
    lon: 16.5925,
    description: {
      presentation:
        'Celebre in tutta Europa come uno dei ritrovamenti archeologici e orafi più sensazionali del Novecento, il Tesoro di Środa (Skarb Średzki) lega il proprio nome alla tranquilla cittadina di Środa Śląska dove venne fortunosamente dissotterrato tra il 1985 e il 1988 durante i lavori di demolizione di vecchi edifici su Ulica Daszyńskiego. Il nucleo originario del tesoro comprende quasi quattromila monete d’argento e d’oro trecentesche (fiorini e grossi praghesi) e soprattutto un eccezionale complesso di gioielli regali medievali di manifattura gotica imperiale: una straordinaria corona d’oro nuziale femminile tempestata di aquile gotiche, zaffiri, rubini e perle, due preziosi fermagli in oro smaltato a cammeo, anelli principeschi con pietre incise e pendenti lavorati a filigrana. Oggi gli originali aurei di maggior valore sono custoditi ed esposti permanentemente presso il Museo Nazionale di Breslavia, mentre lo storico Museo Regionale allestito proprio nel Municipio medievale di Środa Śląska conserva un’ampia sezione documentaria sulla rocambolesca scoperta, parte del fondo numismatico originale e fedeli ricostruzioni orafo-didattiche.',
      historicalContext:
        'La scoperta avvenne in due tempi: nel giugno 1985 una scavatrice portò alla luce un primo vaso di terracotta colmo di oltre tremila settecento monete d’argento del XIV secolo; tre anni più tardi, nel maggio 1988, un altro sbancamento nel cantiere vicino fece emergere monete d’oro e gli inestimabili gioielli reali dispersi tra le macerie prima che polizia, archeologi e residenti riuscissero a recuperarli quasi integralmente. Gli studi storici hanno identificato la proprietà con l’imperatore Carlo IV di Lussemburgo, che intorno al 1348 impegnò i gioielli della sua prima moglie Bianca di Valois presso banchieri ebrei di Środa Śląska (forse Muscho e la sua famiglia) per finanziare l’ascesa al trono imperiale, nascondendoli poi probabilmente in fretta durante i pogrom scoppiati con la peste nera del 1349.',
      artAndArchitecture:
        'Complesso di oreficeria gotica di corte del XIII–XIV secolo (tra cui la Corona Nuziale d’oro con aquile a tutto tondo, cammei in calcedonio e fiorini d’oro boemi e ungheresi), celebrato sia nella sede cittadina del ritrovamento sia a Breslavia.',
      visitExperience:
        'A Środa Śląska il Museo Regionale nel Municipio racconta con viva tensione narrativa la storia del ritrovamento e mostra reperti cittadini; per ammirare la corona originale in oro e gemme si abbina la visita al Museo Nazionale di Breslavia.'
    },
    highlights: [
      {
        title: 'Museo Regionale nel Municipio di Środa Śląska',
        detail:
          'Ospitato nell’antico Ratusz gotico-rinascimentale al centro di Plac Wolności, il museo locale dedica la sala principale alle circostanze della scoperta del 1985–1988, esponendo monete originali recuperate, documenti e calchi precisi della corona.'
      },
      {
        title: 'Luogo del ritrovamento in Ulica Daszyńskiego',
        detail:
          'A soli due minuti a piedi dalla piazza centrale una targa e l’assetto urbano ricordano l’isolato in cui sorgeva l’antica casa medievale del prestatore dove i gioielli rimasero sepolti per seicento quarant’anni.'
      },
      {
        title: 'Corona d’oro e gioielli imperiali al Museo Nazionale di Breslavia',
        detail:
          'Gli originali in oro massiccio della corona di Bianca di Valois, dei fermagli con cammeo e degli anelli reali sono esposti permanentemente nella sala dedicata del Muzeum Narodowe di Breslavia.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti circa per il Museo Regionale di Środa Śląska',
      locationAndAccess: 'Plac Wolności 3 (nel Municipio storico di Środa Śląska) a circa 35 km a ovest di Breslavia lungo la statale 94.',
      publicTransport: 'Treni da Wrocław Główny a Środa Śląska e breve collegamento locale verso il centro città.',
      openingHoursNote: 'Il Museo Regionale nel Municipio di Środa Śląska apre in genere dal martedì al sabato/domenica con chiusura il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto economico per il museo regionale di Środa Śląska (e biglietto separato per vedere gli ori originali al Museo Nazionale di Breslavia). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.srodaslaska.pl',
      accessibility: 'L’edificio municipale storico presenta scale interne per accedere ai piani espositivi del museo.',
      tips: 'Organizzare una visita abbinata: vedere prima le sale storiche sul luogo della scoperta a Środa Śląska oppure ammirare gli originali aurei nella sezione "Tesoro di Środa" del Museo Nazionale a Breslavia.',
      practicalSummary:
        'Il racconto museale e parte dei reperti originali del Tesoro di Środa sono visitabili nel Municipio di Środa Śląska (chiuso di norma il lunedì), mentre i gioielli e la corona d’oro originali sono custoditi al Museo Nazionale di Breslavia. Orari stagionali e tariffe di ingresso vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Subito dopo lo scavo del 1988, prima dell’intervento delle autorità, diverse monete d’oro finirono nelle tasche di curiosi e operai nella discarica cittadina; un’ampia campagna statale di riscatto e restituzione permise di recuperare quasi tutto il tesoro.',
      'La splendida corona d’oro era stata fabbricata probabilmente all’inizio del Trecento come corona nuziale per una principessa reale prima di giungere nelle mani di Carlo IV di Lussemburgo.'
    ],
    nearbyPlaceIds: ['barycz-sroda-slaska-chiesa-di-sant-andrea', 'bresla-museo-nazionale', 'abbazi-lubiaz-abbazia-cistercense']
  },
  {
    id: 'barycz-glogow-castello-dei-duchi',
    cityId: 'barycz-castelli-slesiani',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Głogów: Castello dei duchi',
    namePl: 'Zamek Książąt Głogowskich',
    zone: 'Altri centri e abbazie',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.6672,
    lon: 16.0906,
    description: {
      presentation:
        'Adagiato sulla riva sinistra dell’Oder proprio a guardia dello storico attraversamento fluviale verso la Grande Polonia, il Castello dei Duchi di Głogów (Zamek Książąt Głogowskich) rappresenta la memoria viva della stirpe piast e della travagliata storia di frontiera della Bassa Slesia settentrionale. L’edificio attuale, imponente complesso quadrangolare in mattoni intonacati di caldo color ocra-rosso sovrastato dall’antica torre cilindrica difensiva sul lato dell’Oder, nasce dall’accorta ricostruzione postbellica della residenza barocco-classicista sorta sul nucleo dell’antico castello gotico. Oggi il complesso ospita il prestigioso Museo Archeologico e Storico di Głogów (Muzeum Archeologiczno-Historyczne): attraverso sale moderne e reperti autentici si ripercorre la celebre difesa della città nel 1109 contro l’imperatore Enrico V, la vita delle corti ducali dei Piast e dei Jagelloni (qui governò per alcuni anni anche il giovane Sigismondo I il Vecchio prima di salire sul trono polacco), la storia della zecca cittadina e la drammatica distruzione della fortezza nel 1945.',
      historicalContext:
        'La prima fortezza in muratura sul posto sorse attorno alla metà del XIII secolo sotto il duca Corrado I di Głogów, sostituendo il precedente castello ligneo difeso eroicamente nel 1109. Divenuto residenza principesca del potente ducato di Głogów e governato tra il 1499 e il 1506 dal futuro re polacco Sigismondo I Jagellone, il castello medievale fu trasformato tra il XVII e il XVIII secolo in un vasto palazzo governativo barocco di stile asburgico. Durante i violentissimi combattimenti del febbraio–aprile 1945 — quando Głogów fu dichiarata fortezza dal comando tedesco subendo un assedio di sei settimane — oltre il novanta per cento della città vecchia e del castello fu ridotto in macerie; ricostruito fedelmente tra il 1971 e il 1983, ospita oggi il museo regionale.',
      artAndArchitecture:
        'Residenza ducale ricostruita nelle proporzioni barocco-settecentesche con inglobata l’originaria torre cilindrica medievale trecentesca in mattoni rossi e cortile interno porticato.',
      visitExperience:
        'Museo ricco e molto chiaro nella narrazione storica, completato dal panorama sul fiume e dalla vicina passeggiata lungo il restaurato centro cittadino verso la Collegiata.'
    },
    highlights: [
      {
        title: 'Torre trecentesca dei Piast e mura sul fiume',
        detail:
          'L’alta torre cilindrica in laterizio sul fianco settentrionale è una delle poche parti medievali autentiche scampate ai bombardamenti del 1945 e domina il ponte rosato sull’Oder.'
      },
      {
        title: 'Museo Archeologico-Storico e Tesoro Monetario',
        detail:
          'Le collezioni espongono migliaia di monete medievali e moderne della zecca di Głogów, reperti della cultura lusaziana, armi d’assedio e toccanti fotografie del centro storico prima e dopo la guerra.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Via Brama Brzostowska 1, subito a nord-ovest della città vecchia di Głogów davanti al ponte sul fiume Oder.',
      publicTransport: 'Stazione ferroviaria Głogów a circa 15–20 minuti a piedi attraverso il centro o con autobus urbani.',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica; chiuso il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso economico con tariffe ridotte e ingresso libero alla mostra permanente generalmente una volta a settimana. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.glogow.pl',
      accessibility: 'Il museo ristrutturato offre buoni accessi ai piani espositivi principali tramite rampe e ascensore interno.',
      tips: 'Abbinare sempre la visita del Castello all’attraversamento del ponte sull’Oder verso l’Ostrów Tumski dove sorge l’antica Collegiata dell’Assunzione.',
      practicalSummary:
        'Il Castello dei Duchi di Głogów (Museo Archeologico-Storico) apre di norma dal martedì alla domenica con chiusura settimanale il lunedì. Tariffe aggiornate, giorni gratuiti ed eventuali mostre temporanee vanno verificati sul sito ufficiale. Buona accessibilità interna e parcheggio proprio vicino alle mura.'
    },
    curiosities: [
      'Dal 1499 al 1506 fu proprio duca di Głogów il principe polacco Sigismondo Jagellone — futuro re Sigismondo I il Vecchio —, che proprio qui introdusse riforme monetarie moderne battendo i primi grossi d’argento rinnovati.',
      'Durante la ricostruzione di Głogów negli anni Novanta e Duemila il centro storico è stato riedificato su antichi lotti medievali con architetture moderne a timpano che recuperano le proporzioni della città prebellica.'
    ],
    nearbyPlaceIds: ['barycz-glogow-collegiata-dell-assunzione', 'bolesl-legnica-castello-dei-piast', 'abbazi-lubiaz-abbazia-cistercense']
  },
  {
    id: 'barycz-glogow-collegiata-dell-assunzione',
    cityId: 'barycz-castelli-slesiani',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Głogów: Collegiata dell’Assunzione',
    namePl: 'Kolegiata NMP',
    zone: 'Altri centri e abbazie',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 51.665,
    lon: 16.0814,
    description: {
      presentation:
        'Sull’isola fluviale di Ostrów Tumski oltre il braccio principale dell’Oder — proprio nel nucleo più antico dove nacque la città medievale di Głogów — si innalza l’imponente massa in mattoni rossi della Collegiata dell’Assunzione della Beata Vergine Maria (Kolegiata Wniebowzięcia NMP). Considerata una delle più antiche chiese collegiate della Slesia, l’edificio colpisce subito per la solenne torre neogotica alta settantacinque metri (costruita all’inizio dell’Ottocento in sostituzione della precedente crollata) e per la suggestiva testimonianza visiva della guerra: distrutta e scoperchiata dall’assedio del 1945, la basilica è stata infatti pazientemente recuperata negli ultimi decenni lasciando intenzionalmente a vista all’interno e all’esterno alcune cicatrici della distruzione accanto alle volte ricostruite. Di valore archeologico eccezionale sono gli scavi conservati sotto il pavimento della navata — dove un percorso vetrato mostra i resti autentici dell’antica chiesa romanica in pietra di fondazione piast risalente all’XI–XII secolo —, il quadro della Madonna di Głogów copiato da Lucas Cranach e la serie di lapidi ducali recuperate.',
      historicalContext:
        'Una prima chiesa romanica sul luogo fu fondata già attorno al 1120 da Boleslao Boccatorta e dal voivoda Wojsław in ringraziamento per la celebre difesa vittoriosa del 1109 contro l’imperatore Enrico V, quando secondo le cronache di Gallus Anonymus gli assedianti bombardarono le difese lasciando intatta la resistenza cittadina. Ricostruita in forma di chiesa romanica a tre navate intorno al 1262 (a cui risalgono le murature sotterranee tuttora visibili) e poi riedificata nel XV secolo come monumentale chiesa gotica a sala in mattoni, la collegiata fu ridotta a uno scheletro fumante durante la battaglia di Festung Glogau nel 1945. Rimasta in rovina per oltre quarant’anni come simbolo muto della guerra, dal 1988 è al centro di una rinascita straordinaria che l’ha riaperta al culto e alla ricerca archeologica.',
      artAndArchitecture:
        'Basilica gotica tardomedievale in laterizio rosso a tre navate su antiche fondazioni romaniche dell’XI–XIII secolo visitabili in cripta archeologica, con torre campanaria ottocentesca di 75 metri.',
      visitExperience:
        'Luogo di grande potenza emotiva: la visita unisce la sobrietà dei mattoni scoperchiati e ricostruiti all’emozione di camminare sopra i resti romanici dei primi Piast polacchi.'
    },
    highlights: [
      {
        title: 'Scavi romanici dell’XI–XII secolo sotto la navata',
        detail:
          'Una moderna passerella sotto la pavimentazione conduce fra le autentiche basi in pietra di fiume dell’originaria collegiata romanica di Boleslao Boccatorta e del cantiere duecentesco.'
      },
      {
        title: 'Monumento di Głogów 1109 e campane della rinascita',
        detail:
          'All’esterno sul prato dell’Ostrów Tumski e nella cappella restaurata si celebrano la memoria della difesa medievale del 1109 e il celebre capolavoro rinascimentale della Madonna di Głogów di Lucas Cranach il Vecchio (copia sul posto, originale a Poznań).'
      }
    ],
    practical: {
      recommendedTime: '40 minuti',
      locationAndAccess: 'Plac Kolegiacki 10 su Ostrów Tumski a Głogów, subito oltre il ponte rosa sulla sponda destra rispetto al Castello.',
      publicTransport: 'Stazione Głogów a circa 20 minuti a piedi attraverso il centro e il ponte sull’Oder.',
      openingHoursNote: 'Aperta quotidianamente per le funzioni religiose e le visite individuali in fascia diurna; per accedere agli scavi archeologici sotterranei è talvolta necessario chiedere al custode o alla parrocchia. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito (eventuale offerta per gli scavi e il restauro).',
      officialSite: 'https://kolegiata.glogow.pl',
      accessibility: 'Accesso piano dal sagrato alla navata principale; la discesa negli scavi sotterranei presenta scale.',
      tips: 'Attraversare a piedi il ponte metallico rosa sull’Oder ("Most Tolerancji") dal Castello verso la Collegiata al tramonto per una splendida vista sul complesso.',
      practicalSummary:
        'La Collegiata di Głogów è aperta tutti i giorni con ingresso gratuito al di fuori delle celebrazioni liturgiche, offrendo anche un suggestivo sagrato panoramico sull’isola dell’Ostrów Tumski. L’accesso alla cripta archeologica romanica può seguire fasce orarie specifiche da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Proprio per la Collegiata di Głogów, Lucas Cranach il Vecchio dipinse nel 1518 la celebre "Madonna di Głogów"; messa in salvo nel 1945 e poi portata in Unione Sovietica, è oggi esposta in deposito al Museo Nazionale di Poznań mentre in chiesa è venerata una copia fedele.',
      'Nel 1945 le truppe tedesche trasformarono Ostrów Tumski in caposaldo difensivo causando lo scoppio del deposito di munizioni e il crollo di gran parte delle volte gotiche della basilica.'
    ],
    nearbyPlaceIds: ['barycz-glogow-castello-dei-duchi', 'bolesl-legnica-castello-dei-piast', 'abbazi-lubiaz-abbazia-cistercense']
  },
  {
    id: 'barycz-strzegom-basilica-dei-santi-pietro-e-paol',
    cityId: 'barycz-castelli-slesiani',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Strzegom: Basilica dei Santi Pietro e Paolo',
    namePl: 'Bazylika św. Piotra i Pawła',
    zone: 'Altri centri e abbazie',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 50.9593,
    lon: 16.3498,
    description: {
      presentation:
        'Celebrata universalmente dagli storici dell’arte come una delle più pure e grandiosamente monumentali cattedrali gotiche di pietra dell’Europa centrale, la Basilica dei Santi Pietro e Paolo domina la città granitica di Strzegom — a metà strada tra Świdnica e Jawor — con una mole che rivaleggia con le maggiori chiese di Breslavia e Praga. A differenza della maggioranza delle chiese slesiane costruite in mattoni cotti, questo straordinario tempio lungo quasi ottanta metri e alto fino a ventisei metri alla volta fu interamente innalzato in pietra locale di granito e basalto tagliati a regola d’arte con contrafforti slanciati, alti archi rampanti esterni e un’imponente torre meridionale. Capolavoro dell’architettura gotica promossa dall’Ordine dei Cavalieri di San Giovanni (Giovanniti), la basilica stupisce per la bellezza scultorea dei suoi tre grandi portali medievali figurati (tra cui il celeberrimo timpano occidentale dell’Incoronazione della Vergine), per lo slancio verticale dell’aula interna a tre navate con triforio cieco e per la presenza della più antica campana datata tuttora funzionante della Polonia (1318), oltre al prezioso tabernacolo gotico di Wolfgang.',
      historicalContext:
        'I Cavalieri dell’Ordine di San Giovanni di Gerusalemme (Ospitalieri) ricevettero la parrocchia di Strzegom già all’inizio del Duecento (1203). Intorno al 1310–1320 l’ordine avviò la costruzione di una gigantesca nuova basilica monumentale degna di un grande centro di pellegrinaggio lungo la via tra Praga e Breslavia, lavorandovi per quasi duecento anni fino ai primi del Cinquecento sotto maestri lapicidi influenzati dalle grandi cattedrali di Praga e Vienna (tra cui lo scultore Jakub da Strzegom). Rimasta pressoché immune dalle guerre e dagli incendi che devastarono le città vicine, conservò intatta l’ossatura gotica pura e fu riconosciuta nel 2002 come Basilica Minore e successivamente inserita nella lista dei Monumenti Storici nazionali della Polonia.',
      artAndArchitecture:
        'Basilica gotica tre-quattrocentesca a tre navate con transetto sporgente, costruita interamente in conci di granito locale e basalto scuro con straordinari portali scolpiti del 1360–1390.',
      visitExperience:
        'Visita indimenticabile sia per la maestosità lapidea esterna e dei tre portali figurati sia per la purezza spaziale delle altissime volte gotiche interne.'
    },
    highlights: [
      {
        title: 'I tre portali gotici scolpiti (XIV secolo)',
        detail:
          'Il portale occidentale esibisce la raffinata scena dell’Incoronazione di Maria e della Dormitio; i portali laterali sud e nord narrano le storie di San Paolo e del battesimo di Cristo con straordinario naturalismo trecentesco.'
      },
      {
        title: 'Tabernacolo a guglia (Sakrametarium) e pulpito in pietra',
        detail:
          'Nel presbiterio sorge uno splendido ciborio gotico a pinnacoli scolpito in arenaria intorno al 1480 da Wolfgang da Breslavia, alto oltre otto metri.'
      },
      {
        title: 'Campana trecentesca e croce pettorale in legno',
        detail:
          'Nella torre suona dal 1318 una delle campane medievali più antiche dell’Europa centrale; all’interno brillano inoltre i resti di affreschi trecenteschi e vetrate ottocentesche.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti – 1 ora',
      locationAndAccess: 'Plac Kościelny 1 nel centro di Strzegom, a due minuti a piedi a sud-ovest del Rynek.',
      publicTransport: 'Collegamenti ferroviari da Jaworzyna Śląska / Świdnica / Legnica o autobus locali fino al centro di Strzegom.',
      openingHoursNote: 'Aperta quotidianamente; in molte giornate feriali l’ingresso principale è chiuso al pubblico fuori orario messe per sicurezza, ma è spesso visitabile chiedendo presso la vicina canonica o nei giorni di apertura turistica estiva. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito (eventuale contributo o piccola tariffa solo per salite guidate su prenotazione alle parti alte).',
      officialSite: 'https://bazylika-strzegom.pl',
      accessibility: 'Accesso quasi piano dal lato del sagrato principale e pavimentazione ampia tra le navate.',
      tips: 'Dedicare almeno dieci minuti all’osservazione esterna dei tre portali scolpiti sui lati ovest, sud e nord, protetti da graziose tettoie gotiche.',
      practicalSummary:
        'La Basilica di Strzegom è accessibile tutti i giorni in occasione delle funzioni e negli orari di apertura turistica, soprattutto nei mesi miti. Qualora le navate risultino chiuse nei pomeriggi feriali è consigliabile verificare gli orari o chiedere informazioni alla canonica tramite il sito ufficiale.'
    },
    curiosities: [
      'Strzegom è universalmente nota come la "Capitale polacca del Granito" grazie alle enormi cave aperte tutt’intorno alla città, la cui pietra ha lastricato mezza Europa e sorregge le colonne stesse della basilica.',
      'Dal 2012 l’intero complesso della Basilica è protetto come Pomnik Historii (Monumento Storico nazionale), il massimo riconoscimento storico-architettonico della Polonia.'
    ],
    nearbyPlaceIds: ['swidnica-chiesa-pace', 'jawor-chiesa-della-pace', 'barycz-bolkow-castello']
  },
  {
    id: 'abbazi-krzeszow-abbazia',
    cityId: 'abbazie-cistercensi',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Krzeszów: Abbazia',
    namePl: 'Opactwo Krzeszów',
    zone: 'Abbazie cistercensi della Bassa Slesia',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 50.7344,
    lon: 16.0722,
    description: {
      presentation:
        'Adagiata nella verde valle ai piedi dei Monti Krucze non lontano da Kamienna Góra, l’Abbazia cistercense di Krzeszów (Opactwo w Krzeszowie) è giustamente definita la "Perla del Barocco Europeo" e costituisce uno dei vertici assoluti dell’arte sacra settecentesca a nord delle Alpi. Il cuore maestoso del santuario è la grandiosa Basilica dell’Assunzione di Maria, riconoscibile dalla spettacolare facciata barocca dinamica in arenaria dorata alta settanta metri e popolata dalle statue di Ferdinand Maximilian Brokoff, cui fa riscontro un interno di accecante splendore unitario: vaste volte interamente affrescate da Petr Brandl e Georg Wilhelm Neunhertz, altare maggiore monumentale con la venerata icona medievale della Madonna delle Grazie di Krzeszów (la più antica tavola mariana della Polonia), stalli intagliati, organo storico monumentale di Michael Engler e il celebre Mausoleo dei Piast alle spalle dell’abside. Accanto alla basilica sorge inoltre la chiesetta di San Giuseppe interamente rivestita dal grandioso ciclo ad affresco di Michael Willmann, rendendo l’intero complesso monastico una tappa culturale imperdibile.',
      historicalContext:
        'Fondata inizialmente come priorato benedettino nel 1242 dalla duchessa Anna di Boemia, nel 1289 fu donata dal duca Bolko I il Severo di Świdnica-Jawor ai monaci cistercensi provenienti da Henryków, divenendo il centro spirituale e dinastico del ducato. Dopo le devastazioni ussite del Quattrocento e della Guerra dei Trent’anni, sotto l’abate riformatore Bernardo Rosa (1660–1696) e i suoi successori Dominik Geyer e Innocenty Fritsch, l’abbazia visse un cantiere straordinario tra il 1690 e il 1735 coinvolgendo i maggiori artisti di Praga, Vienna e della Slesia: Ferdinand Maximilian Brokoff per le sculture, Petr Brandl e Georg Wilhelm Neunhertz per gli affreschi, Michael Willmann per San Giuseppe e Michael Engler per il grande organo. Secolarizzata nel 1810, dal 1919 al 1945 accolse benedettini tedeschi di Emaus e dal dopoguerra è custodita dalle suore benedettine polacche e dalla diocesi di Legnica.',
      artAndArchitecture:
        'Complesso barocco asburgico unitario (1692–1735) comprendente la monumentale Basilica dell’Assunzione di scuola dienzenhoferiana-praghese, la Chiesa di San Giuseppe affrescata da Michael Willmann ("Cappella Sistina della Slesia") e il Mausoleo dei Piast.',
      visitExperience:
        'Visita tra le più appaganti della Polonia: l’armonia perfetta fra architettura, luce, affreschi illusionistici e musica dell’organo Engler stupisce ogni visitatore.'
    },
    highlights: [
      {
        title: 'Facciata di Brokoff e volta affrescata da Neunhertz',
        detail:
          'La facciata curvilinea a due torri troneggia con colonne colossali e statue barocche di Brokoff; all’interno l’immenso ciclo della volta dipinto tra il 1733 e il 1735 narra l’Incarnazione di Cristo con vivacità spettacolare.'
      },
      {
        title: 'Chiesa di San Giuseppe ("Sistina della Slesia") di Willmann',
        detail:
          'Pochi metri a nord della basilica, la chiesa confraternale ospita oltre cinquanta grandi scene affrescate da Michael Willmann e collaboratori dedicate alla genealogia e alla vita quotidiana della Sacra Famiglia.'
      },
      {
        title: 'Organo monumentale di Michael Engler e Madonna delle Grazie',
        detail:
          'La gigantesca cassa dell’organo del 1732–1736 con tremila seicento canne sovrasta la controfacciata, mentre l’altare maggiore custodisce l’icona bizantineggiante duecentesca di Santa Maria di Krzeszów.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (comprendendo Basilica, Mausoleo dei Piast e Chiesa di San Giuseppe)',
      locationAndAccess: 'Plac Jana Pawła II 1 a Krzeszów (comune di Kamienna Góra), circa 30 km a sud-ovest di Wałbrzych.',
      publicTransport: 'Collegamenti bus regionali da Kamienna Góra o Wałbrzych; l’auto facilita molto l’abbinamento con Chełmsko Śląskie e i monti vicini.',
      openingHoursNote: 'Aperta tutto l’anno con visite turistiche con audioguida o guida nei settori del complesso (Basilica, Mausoleo, San Giuseppe, sottotetti/museo). Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso alla Basilica per la preghiera gratuito, mentre il percorso turistico completo (con Mausoleo dei Piast, Chiesa di San Giuseppe, audioguida e torre/sottotetti) prevede biglietto. Verificare sul sito ufficiale.',
      officialSite: 'https://opactwo.eu',
      accessibility: 'Il sagrato e il pavimento della Basilica e di San Giuseppe sono quasi interamente pianeggianti e ben accessibili; alcuni scalini separano l’abside dal Mausoleo dei Piast.',
      tips: 'Dedicare tempo sufficiente sia alla Basilica sia alla contigua Chiesa di San Giuseppe, scegliendo il percorso con audioguida italiana/inglese per decifrare il ricchissimo simbolismo degli affreschi.',
      practicalSummary:
        'L’Abbazia di Krzeszów è aperta tutto l’anno con orari turistici dedicati per il percorso completo che unisce Basilica, Mausoleo dei Piast e Chiesa di San Giuseppe. L’accesso alla preghiera resta sempre distinto dal biglietto di visita guidata o audioguida dei tesori artistici. Orari esatti, tariffe e concerti d’organo vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Durante i lavori segreti bellici del 1944, nel sottotetto altissimo della basilica di Krzeszów furono nascosti centinaia di preziosi manoscritti autografi di Mozart, Beethoven, Bach e Haydn provenienti dalla Biblioteca di Stato di Berlino ("Berlinka"), recuperati poi a Cracovia.',
      'Il complesso di Krzeszów è protetto come Pomnik Historii nazionale ed è inserito nella lista propositiva ufficiale polacca per il Patrimonio Mondiale UNESCO.'
    ],
    nearbyPlaceIds: ['abbazi-krzeszow-mausoleo-dei-piast', 'monti-chelmsko-slaskie-case-dei-tessitori', 'abbazi-lubiaz-abbazia-cistercense']
  },
  {
    id: 'abbazi-krzeszow-mausoleo-dei-piast',
    cityId: 'abbazie-cistercensi',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Krzeszów: Mausoleo dei Piast',
    namePl: 'Mauzoleum Piastów',
    zone: 'Abbazie cistercensi della Bassa Slesia',
    type: 'chiesa',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.7344,
    lon: 16.0722,
    description: {
      presentation:
        'Posto direttamente alle spalle del presbiterio della Basilica dell’Assunzione di Krzeszów — quasi a formare una corona monumentale absidale dedicata ai fondatori del ducato di Świdnica-Jawor —, il Mausoleo dei Piast Slesiani (Mauzoleum Piastów Świdnicko-Jaworskich) è il più sontuoso sacrario dinastico tardo-barocco di tutta la Polonia. Progettato negli stessi anni della chiesa abbaziale come cappella sepolcrale autonoma coperta da due eleganti cupole ovali, il mausoleo si apre al visitatore con una luminosità spettacolare creata dal gioco tra i marmi scuri e rossi slesiani delle pareti, gli stucchi dorati e i vivaci affreschi delle cupole dipinti da Georg Wilhelm Neunhertz sul tema della storia della dinastia e del martirio di Sant’Edvige e dei cavalieri slesiani. Al centro delle due campate sorgono, sotto grandi baldacchini in pietra e stucco, gli antichissimi sarcofagi gotici trecenteschi di Bolko I il Severo e di Bolko II il Piccolo — gli ultimi sovrani indipendenti del ramo slesiano di Świdnica-Jawor prima dell’unione con la corona di Boemia.',
      historicalContext:
        'L’abbazia cistercense di Krzeszów fu fin dal 1292 la necropoli ufficiale dei duchi di Świdnica-Jawor: qui fu sepolto il fondatore Bolko I (morto nel 1301) e in seguito nel 1368 suo nipote Bolko II il Piccolo, ultimo principe polacco sovrano rimasto indipendente dalle pressioni lussemburghesi in Slesia. Durante la grande ricostruzione barocca settecentesca della basilica, l’abate Innocenty Fritsch decise tra il 1735 e il 1747 di innalzare un mausoleo degno di questa gloriosa dinastia protettrice, collegando due cappelle a cupola dietro l’altare maggiore e trasferendo al centro i due autentici sarcofagi gotici in arenaria dipinta del Trecento, insieme alle sepolture dei cavalieri legati alla corte ducale.',
      artAndArchitecture:
        'Doppio sacello barocco del 1735–1747 a due campate cupolate ovali rivestite di marmi slesiani e stucchi rococò, contenente autentiche arche tombali gotiche trecentesche a figure giacenti.',
      visitExperience:
        'Ambiente intimo, luminoso e solenne alle spalle dell’altare maggiore che fonde la grazia rococò delle cupole con l’austerità cavalleresca delle tombe medievali dei Piast.'
    },
    highlights: [
      {
        title: 'Sarcofagi gotici di Bolko I e Bolko II (XIV secolo)',
        detail:
          'Al centro delle due campate si ammirano le grandi arche trecentesche in arenaria sormontate dalle statue giacenti armate dei due duchi Piast di Świdnica-Jawor, splendidi esempi della scultura funeraria gotica polacca.'
      },
      {
        title: 'Cupole affrescate da Georg Wilhelm Neunhertz',
        detail:
          'Le volte ellittiche sopra i sarcofagi raccontano la donazione dell’abbazia ai cistercensi, l’epopea della battaglia di Legnica del 1241 e la gloria celeste della famiglia ducale.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti all’interno della visita all’Abbazia di Krzeszów',
      locationAndAccess: 'Direttamente dietro il coro e il presbiterio all’estremità orientale della Basilica dell’Assunzione a Krzeszów.',
      publicTransport: 'Medesimi collegamenti dell’Abbazia di Krzeszów (autobus da Kamienna Góra o auto privata).',
      openingHoursNote: 'Visitabile negli orari d’apertura del circuito museale dell’Abbazia di Krzeszów. Verificare sul sito ufficiale.',
      ticketsNote: 'Compreso nel biglietto turistico completo dell’Abbazia di Krzeszów. Verificare sul sito ufficiale.',
      officialSite: 'https://opactwo.eu',
      accessibility: 'Il passaggio dall’altare maggiore al mausoleo prevede alcuni gradini in pietra.',
      tips: 'Soffermarsi sulle sculture dei cavalieri lungo i fianchi dei sarcofagi medievali: conservano dettagli fedeli delle armature e degli stemmi trecenteschi di Slesia.',
      practicalSummary:
        'Il Mausoleo dei Piast è accessibile tutto l’anno nell’ambito del biglietto turistico di visita all’Abbazia di Krzeszów, tramite passaggio laterale alle spalle dell’altare maggiore con alcuni scalini. Orari precisi di visita e tariffe combinate vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Bolko II il Piccolo fu l’unico principe piast di tutta la Slesia a non prestare mai giuramento di vassallaggio alla Corona di Boemia durante la propria vita, mantenendo la propria indipendenza fino al 1368.',
      'Le due cupole del mausoleo custodiscono anche il celebre ciclo barocco dedicato al dramma di Enrico II il Pio caduto contro i Mongoli nel 1241, zia e avo della linea locale.'
    ],
    nearbyPlaceIds: ['abbazi-krzeszow-abbazia', 'barycz-bolkow-castello', 'swidnica-chiesa-pace']
  },
  {
    id: 'abbazi-henrykow-abbazia-cistercense',
    cityId: 'abbazie-cistercensi',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Henryków: Abbazia cistercense',
    namePl: 'Opactwo Cystersów',
    zone: 'Abbazie cistercensi della Bassa Slesia',
    type: 'chiesa',
    stars: 2,
    categories: ['storico', 'religioso', 'artistico'],
    lat: 50.6542,
    lon: 17.0114,
    description: {
      presentation:
        'Immersa tra dolci colline agricole e alberi secolari lungo il fiume Oława, a circa sessanta chilometri a sud di Breslavia sulla via per Kłodzko, l’Abbazia cistercense di Henryków (Opactwo w Henrykowie) è uno dei santuari storici e culturali più cari a tutta la Polonia. Proprio tra le mura del suo antico chiostro fu infatti redatto nel Duecento il celeberrimo Libro di Henryków, documento che custodisce la prima frase scritta conosciuta in lingua polacca. L’imponente complesso attuale affianca all’antica chiesa abbaziale gotica in mattoni e pietra arenaria — rivestita all’interno di grandiosi arredi barocchi tra cui i famosissimi stalli corali lignei in quercia e tiglio tra i più belli d’Europa, l’altare maggiore con grandi tele di Michael Willmann e la tomba di Bolko I di Ziębice — il vasto palazzo barocco dei monaci cistercensi con il suo maestoso cortile a tre ali, la sala purpurea degli abati, gli antichi giardini e i padiglioni storici del parco.',
      historicalContext:
        'Fondata nel 1227 per volontà del canonico di Breslavia Mikołaj (notaio del duca Enrico I il Barbuto) chiamando un primo gruppo di monaci cistercensi dall’abbazia madre di Lubiąż, l’abbazia divenne in breve uno dei centri intellettuali ed economici più attivi della Slesia medievale. Dopo le devastazioni mongole del 1241 e gli incendi hussiti del Quattrocento, l’intero monastero conobbe una grandiosa stagione di rinascita barocca tra il 1681 e il 1702 su impulso degli abati Heinrich Kahlert e Tobias Ackermann: furono allora realizzati la facciata barocca occidentale della chiesa, il monumentale complesso conventuale a corte aperta e il miracolo intagliato degli stalli corali. Secolarizzata nel 1810 e passata poi ai principi di Sassonia-Weimar fino al 1945, nel dopoguerra l’abbazia è tornata alla guida dei monaci cistercensi (e ospita oggi anche il seminario diocesano e l’istituto cattolico di Breslavia).',
      artAndArchitecture:
        'Chiesa abbaziale basilicale gotica del XIII–XIV secolo con facciata e involucro barocco asburgico tardo-seicentesco, affiancata da maestoso palazzo conventuale barocco a corte aperta di stile viennese.',
      visitExperience:
        'Luogo di straordinaria quiete rurale e solennità artistica: imperdibili gli intagli barocchi degli stalli del coro e una passeggiata nel parco monastico lungo le mura storiche.'
    },
    highlights: [
      {
        title: 'Stalli corali intagliati in legno di tiglio e quercia',
        detail:
          'Realizzati tra il 1567 e il 1698 nel coro dei monaci, i cinquantadue seggi sono coronati da bassorilievi straordinari di scene evangeliche e festoni vegetali scolpiti tra i vertici assoluti dell’intaglio barocco slesiano.'
      },
      {
        title: 'Tele di Michael Willmann e Cenotafio di Bolko di Ziębice',
        detail:
          'Oltre alle grandi pale d’altare firmate da Michael Willmann, il presbiterio custodisce il notevole monumento sepolcrale trecentesco in arenaria policroma di Bolko II di Ziębice e della consorte Jutta.'
      },
      {
        title: 'Cortile barocco del Palazzo Abbaziale e Sala Purpurea',
        detail:
          'Il grande fronte con torrette angolari, portali a volute e sale d’epoca barocca (visitabili in gruppi o negli orari consentiti dalla comunità cistercense-seminario) completa la grandezza del sito.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa',
      locationAndAccess: 'Plac Cystersów 1 a Henryków (comune di Ziębice), circa 55–60 km a sud di Breslavia lungo la strada regionale 395.',
      publicTransport: 'Collegamento comodissimo in treno regionale Koleje Dolnośląskie diretto da Wrocław Główny alla stazione di Henryków in circa 50 minuti, seguito da 15 minuti a piedi.',
      openingHoursNote: 'La Basilica è aperta quotidianamente al culto e alla visita individuale (fuori orario messe); la visita guidata agli stalli del coro e alle sale interne del palazzo abbaziale richiede prenotazione o avviene secondo disponibilità dei custodi monastici. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla chiesa; eventuale offerta o modesto contributo guidato per visitare le sale storiche interne e il museo. Verificare sul sito ufficiale.',
      officialSite: 'https://henrykow.cystersi.pl',
      accessibility: 'Il grande cortile e la navata principale della basilica sono pressoché piani; gradini presenti all’accesso al presbiterio e alle sale storiche del palazzo.',
      tips: 'Prenotare per telefono o email presso il centro visite cistercense se si desidera ammirare da vicino la Sala Purpurea, il refettorio e gli stalli del coro con accompagnatore.',
      practicalSummary:
        'L’Abbazia di Henryków è aperta ogni giorno per l’accesso alla Basilica mentre gli spazi storici conventuali, i cori lignei da vicino e le sale interne del palazzo si visitano principalmente in orari stabiliti o su prenotazione con la comunità cistercense. Orari delle visite, messe e contatti vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Negli ultimi decenni il monumentale complesso ha mantenuto la propria secolare vocazione educativa accogliendo sia l’ordine cistercense sia l’anno propedeutico del Seminario Arcidiocesano di Breslavia.',
      'Nel parco alle spalle del monastero crescono ancora alcuni dei tassi e dei faggi monumentali più antichi dell’intera Bassa Slesia, oltre a un giardino botanico-monastico curato.'
    ],
    nearbyPlaceIds: ['abbazi-henrykow-libro-di-henrykow', 'klodzk-zabkowice-slaskie-castello', 'klodzk-kamieniec-zabkowicki-palazzo-di-marianna']
  },
  {
    id: 'abbazi-henrykow-libro-di-henrykow',
    cityId: 'abbazie-cistercensi',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Henryków: Libro di Henryków',
    namePl: 'Księga Henrykowska',
    zone: 'Abbazie cistercensi della Bassa Slesia',
    type: 'monumento',
    stars: 2,
    categories: ['storico'],
    lat: 50.6542,
    lon: 17.0114,
    description: {
      presentation:
        'Celebre in tutta la Polonia quanto un vero monumento nazionale immateriale e letterario, il Libro di Henryków (Księga Henrykowska, in latino *Liber fundationis claustri Sanctae Mariae Virginis in Heinrichow*) è la cronaca duecentesca redatta proprio nell’Abbazia cistercense di Henryków che custodisce la prima frase intera conosciuta scritta in lingua polacca. Sebbene l’inestimabile manoscritto originale su pergamena sia oggi conservato e tutelato per ragioni climatiche presso il Museo e Archivio Arcidiocesano di Breslavia (Ostrów Tumski), il suo legame inseparabile con questo monastero è celebrato a Henryków stessa attraverso spazi commemorativi dedicati, pannelli espositivi sulle vicende medievali dei contadini locali, un fedele facsimile sfogliabile o esposto nell’abbazia e il grande monumento commemorativo all’ingresso del complesso. Nella cronaca latina dell’abate Pietro compaiono esattamente le parole pronunciate intorno al 1270 dal contadino Boguchwał alla moglie ceca stanca di macinare il grano: "Day, ut ia pobrusa, a ti poziwai" ("Lascia, ora macinerò io, e tu riposa").',
      historicalContext:
        'La prima parte della cronaca fu scritta in elegante latino tra il 1268 e il 1273 da Pietro, terzo abate di Henryków, per registrare accuratamente i titoli giuridici di proprietà dei terreni ricevuti dal monastero dopo l’invasione mongola del 1241; la seconda parte fu aggiunta fino al 1310 da un monaco anonimo. Nel raccontare le origini del villaggio di Brukalice, l’abate riferì l’aneddoto familiare di un colono boemo che si commosse vedendo la moglie affaticata alla mola manuale, trascrivendone foneticamente le parole slave: nacque così la testimonianza linguistica fondante della lingua polacca scritta, inserita dal 2015 nel Registro Internazionale UNESCO "Memoria del Mondo" (Memory of the World).',
      artAndArchitecture:
        'Codice membranaceo gotico del XIII–XIV secolo conservato oggi a Breslavia (Museo Arcidiocesano), celebrato a Henryków tramite memorie storiche, esposizione facsimilare nel complesso monastico e targa celebrativa.',
      visitExperience:
        'Tappa di grandissimo valore simbolico e letterario durante la visita a Henryków: permette di vedere i luoghi reali dove nacque il testo prima o dopo aver osservato il codice originale a Breslavia.'
    },
    highlights: [
      {
        title: 'La prima frase scritta in polacco (1270)',
        detail:
          'Le nove parole annotate sul foglio 24 della cronaca ("Day, ut ia pobrusa, a ti poziwai") costituiscono il certificato di nascita scritto della lingua polacca quotidiana nel cuore della Slesia medievale.'
      },
      {
        title: 'Memorie a Henryków e Codice originale a Breslavia',
        detail:
          'Presso l’abbazia di Henryków un allestimento storico e copie facsimilari illustrano lo scriptorium e i villaggi citati nella cronaca; il manoscritto autentico su pergamena è invece esposto a Breslavia nel Museo Arcidiocesano.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti all’interno della visita all’Abbazia di Henryków',
      locationAndAccess: 'All’interno del complesso dell’Abbazia Cistercense di Henryków (Plac Cystersów 1); il codice originale fisico è invece esposto nel Museo Arcidiocesano di Breslavia.',
      publicTransport: 'Treno diretto da Wrocław Główny fino alla stazione Henryków (50 min) più 15 minuti a piedi.',
      openingHoursNote: 'Lo spazio memoriale e i chiostri sono accessibili negli orari delle visite all’Abbazia di Henryków; per vedere il manoscritto originale su pergamena verificare gli orari del Museo Arcidiocesano di Breslavia. Verificare sul sito ufficiale.',
      ticketsNote: 'Visita nell’area esterna e nella basilica di Henryków gratuita; eventuale biglietto del Museo Arcidiocesano di Breslavia per l’originale. Verificare sul sito ufficiale.',
      officialSite: 'https://henrykow.cystersi.pl',
      accessibility: 'Il monumento esterno nel parco e l’aula basilicale a Henryków sono facilmente accessibili.',
      tips: 'Ricordare sempre che a Henryków si visita il luogo dove la cronaca fu redatta (con facsimili e memorie storiche), mentre per osservare dal vivo le pergamene originali del 1270 bisogna recarsi a Ostrów Tumski a Breslavia.',
      practicalSummary:
        'A Henryków è possibile visitare gratuitamente il sito storico e l’area memoriale legata al Libro di Henryków negli orari di apertura del complesso abbaziale, mentre per accedere alle sale conventuali o per vedere il codice originale conservato al Museo Arcidiocesano di Breslavia occorre consultare i rispettivi orari sul sito ufficiale.'
    },
    curiosities: [
      'La frase famosa scritta dal monaco fu un affettuoso gesto domestico di un marito verso la moglie stanca alla macina: i vicini trovarono così insolito che un uomo facesse quel lavoro femminile da soprannominarlo "Brukał" (da cui prese nome il villaggio di Brukalice).',
      'Dal 2015 il Libro di Henryków fa parte ufficialmente del prestigioso elenco UNESCO "Memoria del Mondo" accanto ad altri capolavori documentali dell’umanità.'
    ],
    nearbyPlaceIds: ['abbazi-henrykow-abbazia-cistercense', 'wro-ostrow-tumski', 'klodzk-zabkowice-slaskie-torre-inclinata']
  }
];
