import { Place } from '../../types/guide';

export const PLACES_V01E1: Place[] = [
  // ============================================================================
  // ALTRI CENTRI BASSA SLESIA — PARTE 1 (idx 114..128) — 15 LUOGHI
  // ============================================================================
  {
    id: 'klodzk-kamieniec-zabkowicki-palazzo-di-marianna',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Kamieniec Ząbkowicki: Palazzo di Marianna d’Orange',
    namePl: 'Pałac Marianny Orańskiej',
    zone: 'Altri centri e abbazie',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.525,
    lon: 16.8781,
    description: {
      presentation:
        'Adagiato sopra la collina boscosa del parco paesaggistico di Kamieniec Ząbkowicki, a circa dieci chilometri da Ząbkowice Śląskie, il grandioso Palazzo neogotico di Marianna d’Orange è uno dei castelli ottocenteschi più teatrali e imponenti di tutta la Polonia. Concepito come una monumentale fortezza romantica di ispirazione inglese e prussiana, l’edificio colpisce a prima vista per le sue quattro poderose torri angolari cilindriche merlate alte oltre trentatré metri, per le grandi terrazze scalinate sostenute da archi gotici in pietra e per gli altissimi muraglioni di arenaria e mattoni che dominano la valle del fiume Nysa Kłodzka con sullo sfondo i Monti Złote. All’interno, un ampio intervento di recupero museale sta restituendo splendore ai vasti saloni di rappresentanza, allo scalone d’onore in marmo e ghisa artistica, alla sala da ballo e alle gallerie affacciate sul cortile interno, mentre il parco circostante conserva fontane ricostruite, mausoleo dinastico e sentieri romantici.',
      historicalContext:
        'Nel 1838 la principessa olandese Marianna d’Orange-Nassau, sposa del principe Alberto di Prussia e donna di straordinaria cultura e intraprendenza imprenditoriale, ereditò le terre dell’ex abbazia cistercense di Kamieniec. Desiderando una residenza estiva degna della casa reale d’Olanda, affidò il progetto al sommo architetto berlinese Karl Friedrich Schinkel e poi all’allievo Ferdinand Martius: i lavori durarono dal 1838 al 1872 tra imponenti opere terrazzate e giardini disegnati dal celebre paesaggista Peter Joseph Lenné. Dopo la morte della principessa nel 1883 il castello passò agli Hohenzollern fino al 1945, quando subì devastanti saccheggi e un incendio doloso nel gennaio 1946. Dopo decenni di abbandono e lunghi restauri privati e pubblici, dal 2013 il comune di Kamieniec Ząbkowicki ne cura la rinascita aprendolo alle visite.',
      artAndArchitecture:
        'Palazzo neogotico romantico di scuola schinkeliana (1838–1872) a impianto quadrangolare con quattro torri angolari merlate, vasto apparato di terrazze panoramiche su arcate e giardini paesaggistici di Lenné.',
      visitExperience:
        'Visita guidata affascinante attraverso l’immenso cantiere storico recuperato, le terrazze fiorite panoramiche e la biografia straordinaria della principessa Marianna.'
    },
    highlights: [
      {
        title: 'Terrazze monumentali e quattro torri schinkeliane',
        detail:
          'Le grandi rampe e terrazze esterne sorrette da archi ogivali e fontane offrono una vista grandiosa sulle pianure verso Kłodzko e sui Monti Dorati.'
      },
      {
        title: 'Saloni restaurati ed eredità di Marianna d’Orange',
        detail:
          'Durante il tour guidato si attraversano gli ambienti principali in corso di ripristino decorativo, la Sala delle Feste e la mostra biografica sull’intraprendente principessa olandese.'
      },
      {
        title: 'Ex Abbazia Cistercense e Chiesa dell’Assunzione nel borgo',
        detail:
          'Proprio ai piedi del colle del palazzo sorgono gli edifici dell’antica abbazia cistercense di Kamieniec con la grandiosa chiesa gotica a sala trecentesca.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (compreso il parco e i giardini terrazzati)',
      locationAndAccess: 'Via Zamkowa 9 a Kamieniec Ząbkowicki, circa 10 km a sud-est di Ząbkowice Śląskie e 18 km a nord di Złoty Stok.',
      publicTransport: 'Importante nodo ferroviario regionale Kamieniec Ząbkowicki (treni diretti da Breslavia Główny e Kłodzko) seguito da circa 25 minuti a piedi attraverso il paese e il parco.',
      openingHoursNote: 'Aperto tutto l’anno con visite guidate a orari cadenzati ogni ora circa (orari più brevi da novembre a marzo). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso per la visita guidata al palazzo e alle terrazze; accesso al parco esterno generalmente libero. Verificare sul sito ufficiale.',
      officialSite: 'https://palacmarianny.com.pl',
      accessibility: 'Il parco e le terrazze basse sono raggiungibili su sentieri in salita moderata; le visite all’interno del palazzo storico prevedono ampie scalinate senza ascensore continuo.',
      tips: 'Prenotare la fascia oraria di visita nei weekend estivi e dedicare una sosta anche alla grande chiesa gotica ex-cistercense ai piedi della collina.',
      practicalSummary:
        'Il Palazzo di Marianna d’Orange è visitabile tutto l’anno tramite tour guidati a partenza oraria, con programmazione estesa nei mesi estivi e ridotta in inverno. Le rampe e le scalinate monumentali interne comportano barriere architettoniche. Orari precisi e biglietteria vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Marianna d’Orange-Nassau fu una pioniera dell’emancipazione femminile e dell’economia moderna in Slesia: fondò fabbriche di marmo, vetrerie, segherie, fattorie modello e finanziò strade asfaltate tra le montagne a sue spese.',
      'Le colonne e le fontane delle terrazze furono alimentate da un ingegnoso sistema idraulico ottocentesco a pressione naturale che spingeva l’acqua fin sulle terrazze alte della collina.'
    ],
    nearbyPlaceIds: ['klodzk-zabkowice-slaskie-castello', 'klodzk-zloty-stok-miniera-d-oro', 'abbazi-henrykow-abbazia-cistercense']
  },
  {
    id: 'klodzk-wambierzyce-santuario',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Wambierzyce: Santuario',
    namePl: 'Sanktuarium Wambierzyckie',
    zone: 'Altri centri e abbazie',
    type: 'santuario',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 50.4894,
    lon: 16.4564,
    description: {
      presentation:
        'Adagiato nella verde conca ai piedi orientali dei Monti Stołowe a soli cinque chilometri da Radków, il borgo di Wambierzyce — soprannominato da secoli la "Gerusalemme della Slesia" — ospita uno dei complessi devozionali barocchi più scenografici dell’Europa centrale. Su una collina modellata a grande proscenio teatrale si innalza l’imponente facciata della Basilica della Visitazione della Beata Vergine Maria, preceduta da una monumentale scalinata composta da cinquantasette gradini in pietra arenaria (simbolicamente suddivisi secondo gli anni di Maria, dei patriarchi e della vita di Cristo). All’interno l’ovale ellittico del presbiterio ospita sotto un prezioso baldacchino barocco la minuscola statuetta trecentesca in legno di tiglio della Madonna di Wambierzyce, Regina delle Famiglie, meta di pellegrinaggi ininterrotti dal Medioevo. Tutto intorno al santuario il paesaggio stesso è trasformato in un grandioso sacro monte barocco: quasi ottanta cappelle e stazioni della Passione disseminate sui colli circostanti (con porte di Gerusalemme e il torrente chiamato Cedron) e lo straordinario Presepe Meccanico ottocentesco con ottocento statuine animate.',
      historicalContext:
        'Secondo la tradizione medievale, nel 1218 un cieco di nome Jan di Raszów riacquistò miracolosamente la vista pregando davanti a una statuina mariana posta su un tiglio sul colle, dando avvio ai pellegrinaggi locali nel XIII secolo. Dopo la Guerra dei Trent’anni, il signore locale Daniel Paschasius von Osterberg ideò tra il 1679 e il 1709 il progetto grandioso di trasformare l’intero villaggio in una fedele topografia simbolica della Terra Santa. Tra il 1715 e il 1723 fu edificata l’attuale grande basilica ellittica barocca sormontata dal fastoso fronte a galleria; nel 1936 Papa Pio XI la elevò a Basilica Minore e nel 1980 il cardinale Stefan Wyszyński incoronò solennemente la statuetta mariana.',
      artAndArchitecture:
        'Complesso sacro barocco asburgico (1715–1723) caratterizzato da basilica a pianta ovale centrale preceduta da grandiosa scalinata scenografica e circondata da un vasto Calvario topografico di cappelle settecentesche.',
      visitExperience:
        'Visita indimenticabile tra architettura sacra teatrale, silenzio spirituale nel santuario, passeggiata nel Calvario e scoperta dell’antico presepe mobile meccanico.'
    },
    highlights: [
      {
        title: 'Scalinata monumentale e Facciata scenografica',
        detail:
          'I trentatré più quindici gradini centrali conducono dalla piazza del paese al grande fronte barocco largo oltre cinquanta metri, illuminato la sera da centinaia di lampadine lungo le cornici.'
      },
      {
        title: 'Basilica ellittica e Madonna di Wambierzyce',
        detail:
          'L’interno a pianta centrale con gallerie superiori a logge avvolge l’altare maggiore barocco di Karl Sebastian Flacker dove si venera la piccola statua trecentesca alta ventotto centimetri.'
      },
      {
        title: 'Presepe Meccanico di Longin Wittig e Sacro Monte',
        detail:
          'In una casa di fronte alla basilica si aziona da oltre centosessant’anni il celebre presepe ligneo mobile (Szopka) scolpito da Longin Wittig con circa ottocento figure di cui oltre trecento in movimento.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore (con la Basilica, il Calvario e il Presepe Meccanico)',
      locationAndAccess: 'Plac Najświętszej Marii Panny 1 a Wambierzyce (comune di Radków), circa 20 km a nord-ovest di Kłodzko e 5 km da Radków.',
      publicTransport: 'Collegamenti autobus extraurbani limitati da Kłodzko e Nowa Ruda; l’auto facilita molto il collegamento con i Monti Stołowe.',
      openingHoursNote: 'La Basilica è aperta ogni giorno per visite e funzioni; il Presepe Meccanico (Szopka) segue orari diurni specifici con possibile pausa o chiusura in bassa stagione. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla Basilica; modesto biglietto per accedere al Presepe Meccanico e al museo parrocchiale. Verificare sul sito ufficiale.',
      officialSite: 'https://wambierzyce.pl',
      accessibility: 'La maestosa scalinata principale presenta 57 gradini ripidi, ma sul retro o lateralmente è possibile avvicinarsi in piano fino all’ingresso laterale della basilica.',
      tips: 'Non perdere la breve visita al Presepe Meccanico di fronte alla scalinata e salire almeno fino alle prime cappelle del Calvario per fotografare la facciata monumentale dall’altura opposta.',
      practicalSummary:
        'Il Santuario di Wambierzyce è aperto gratuitamente tutto l’anno (evitando visite turistiche durante le messe), mentre il celebre Presepe Meccanico storico segue orari di apertura diurni con piccolo biglietto. La grande scalinata frontale è aggirabile tramite accesso laterale più agevole. Orari delle messe e del presepe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La facciata della Basilica viene ancora oggi illuminata la sera durante le festività estive e mariane secondo un’antica tradizione di grande effetto visivo su tutta la valle.',
      'L’artigiano Longin Wittig iniziò a scolpire e costruire gli ingranaggi a orologeria del Presepe Meccanico nel 1850 impiegando quasi trent’anni per completare le scene della Natività e dei mestieri slesiani.'
    ],
    nearbyPlaceIds: ['klodzk-radkow-monti-stolowe-e-lago', 'klodzk-monti-stolowe', 'klodzk-bardo-santuario-della-madonna-di-bardo']
  },
  {
    id: 'klodzk-bardo-santuario-della-madonna-di-bardo',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Bardo: Santuario della Madonna di Bardo',
    namePl: 'Sanktuarium Matki Bożej Bardzkiej',
    zone: 'Altri centri e abbazie',
    type: 'santuario',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 50.5064,
    lon: 16.7406,
    description: {
      presentation:
        'Incastonata nella spettacolare gola fluviale in cui la Nysa Kłodzka taglia i Monti Bardzkie aprendo l’ingresso settentrionale alla Terra di Kłodzko, la cittadina di Bardo custodisce uno dei più antichi e venerati luoghi di pellegrinaggio mariano della Slesia: il Santuario della Visitazione della Beata Vergine Maria (Sanktuarium Matki Bożej Bardzkiej Strażniczki Wiary Świętej). L’imponente chiesa barocca a due torri costruita dai monaci cistercensi di Kamieniec domina con il suo caldo tono ocra il ponte gotico in pietra sul fiume e il centro storico raccolto. All’interno le vaste volte affrescate e i preziosi altari settecenteschi fanno da cornice al tesoro più sacro del santuario: la minuscola e rarissima statua romanica in legno di tiglio della Madonna in Trono con il Bambino risalente al XII secolo — la più antica scultura lignea romanica conservata in Polonia — venerata da oltre ottocento anni. Dietro il santuario, sui pendii boscosi del Monte Kalwaria, si inerpicano le cappelle del Calvario settecentesco fino alla famosa Roccia Bianca panoramica.',
      historicalContext:
        'Già intorno al 1200 esisteva a Bardo una prima chiesetta castellana con un’effigie mariana romanica divenuta meta di pellegrinaggi dopo la costruzione di una nuova chiesa da parte degli Ospitalieri e poi, dal 1299, dei monaci cistercensi dell’abbazia di Kamieniec Ząbkowicki. Dopo le devastazioni ussite e il crollo delle strutture precedenti, tra il 1686 e il 1704 l’architetto Michele Klein realizzò l’attuale maestosa basilica barocca a sala con cappelle interne tra i pilastri. Nel 1400 circa sarebbe inoltre apparsa secondo la leggenda sulla vicina cima del Kalwaria la Madonna piangente sulle sorti della regione, lasciando un’impronta sulla roccia che rese il sentiero del monte meta di continui pellegrinaggi fino al 2008, anno del riconoscimento a Basilica Minore.',
      artAndArchitecture:
        'Chiesa barocca slesiana a due torri (1686–1704) con aula spaziosa a cappelle laterali, ricca decorazione pittorica e organo monumentale di Franz Joseph Eberhardt, custode della statuetta romanica del XII secolo.',
      visitExperience:
        'Tappa di grande charme lungo la via tra Breslavia e Kłodzko: unisce spiritualità secolare, arte barocca, ponte gotico sul fiume e passeggiate panoramiche sulla gola fluviale.'
    },
    highlights: [
      {
        title: 'Statua romanica della Madonna di Bardo (XII secolo)',
        detail:
          'Posta al centro dell’altare maggiore barocco, la scultura lignea alta circa quarantatré centimetri risale intorno al 1170–1200 ed è considerata la più antica scultura mariana lignea sopravvissuta in Polonia.'
      },
      {
        title: 'Grande Organo di Eberhardt e tele di Willmann',
        detail:
          'Sopra la navata campeggia la scenografica cassa dell’organo del 1759 riccamente dorata, mentre nella chiesa e nel piccolo Museo del Santuario si ammirano tele e ex-voto seicenteschi.'
      },
      {
        title: 'Ponte gotico di pietra e Kalwaria sull’Obryw Skalny',
        detail:
          'A pochi passi dal santuario attraversa il fiume lo storico ponte ad arco in arenaria, punto di partenza per salire tra le cappelle del bosco fino al celebre belvedere sulla frana di Obryw Skalny.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti per il santuario e il ponte (2 ore salendo a piedi fino al belvedere Obryw Skalny)',
      locationAndAccess: 'Plac Wolności 5 a Bardo, direttamente lungo la strada statale DK8 tra Ząbkowice Śląskie e Kłodzko.',
      publicTransport: 'Ottimi collegamenti ferroviari diretti sulla linea Breslavia – Kłodzko – Kudowa fino alla stazione di Bardo Śląskie (10 minuti a piedi).',
      openingHoursNote: 'Aperta quotidianamente tutto l’anno per fedeli e visitatori al di fuori delle celebrazioni liturgiche principali; il museo conventuale dei Redentoristi segue orari dedicati. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla Basilica; eventuale offerta o modico contributo per il Museo del Santuario o il Presepe mobile nei sotterranei. Verificare sul sito ufficiale.',
      officialSite: 'https://bazylika.bardo.pl',
      accessibility: 'Accesso piano alla piazza e alla navata della basilica con lieve gradino d’ingresso; i sentieri sul Monte Kalwaria sono invece ripidi e sterrati.',
      tips: 'Non lasciare Bardo senza aver assaggiato i tradizionali "pierniki bardzkie" (panpepati speziati decorati) preparati secondo antiche ricette storiche del luogo di pellegrinaggio.',
      practicalSummary:
        'La Basilica della Madonna di Bardo è aperta tutti i giorni con ingresso gratuito al di fuori delle funzioni liturgiche ed è facilmente raggiungibile sia in auto lungo la DK8 sia in treno da Breslavia. Orari del museo parrocchiale, visite guidate e festività mariane vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Nel 1598 una gigantesca frana naturale ("Obryw Skalny") staccò il fianco della montagna sopra la gola sbarrando temporaneamente il fiume Nysa Kłodzka e creando un belvedere panoramico oggi celebrato.',
      'I "pierniki" (dolci speziati al miele) di Bardo venivano venduti fin dal XV secolo ai pellegrini come ricordo dolce e energetico del cammino.'
    ],
    nearbyPlaceIds: ['klodzk-zabkowice-slaskie-torre-inclinata', 'klodzk-zloty-stok-miniera-d-oro', 'klodzk-fortezza-di-klodzko']
  },
  {
    id: 'monti-sobotka-monte-sleza',
    cityId: 'monti-sowie-sobota',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Sobótka: Monte Ślęża',
    namePl: 'Ślęża',
    zone: 'Altri centri e abbazie',
    type: 'natura',
    stars: 2,
    categories: ['ambientale', 'storico'],
    lat: 50.865,
    lon: 16.7086,
    description: {
      presentation:
        'Emergendo solitario con i suoi 718 metri di altitudine dalla pianura perfettamente piatta a soli trentacinque chilometri a sud-ovest di Breslavia, il Monte Ślęża è stato definito fin dall’antichità l’"Olimpo Slesiano" e rappresenta una delle montagne più cariche di storia, mistero e leggende di tutta la Polonia. Composto da rocce ignee resistenti di gabbro e granito circondate da faggete, querceti e radure granitiche, lo Ślęża fu per quasi tremila anni un importante santuario pagano naturale delle culture dell’Età del Bronzo e dei Celti prima di divenire simbolo identitario degli Slavi Ślężanie — da cui deriva probabilmente il nome stesso della Slesia (Śląsk). Lungo i sentieri boscosi che salgono da Sobótka e dal Passo Tąpadła si incontrano tuttora enigmi archeologici scolpiti in granito — come le famose statue dell’"Orso", della "Fanciulla con il pesce" e del "Monaco" segnate da misteriose croci oblique a X — fino a raggiungere la vetta coronata dalla chiesetta storica della Visitazione, da un rifugio turistico d’epoca e dalla torre panoramica con visuale sui Sudeti.',
      historicalContext:
        'Già attorno al 1000–500 a.C. le popolazioni della cultura lusaziana e successivamente tribù celtiche cinsero le sommità del massiccio con lunghi argini cultuali in pietre a secco e vi scolpirono enigmi litici solari. Il cronista tedesco Tietmaro di Merseburgo citò nel 1017 il monte come luogo di venerazione sacra immemorabile per le genti slave della regione ("ob exsecrandam gentilitatem"). Nel XII secolo il nobile Piotr Włostowic fondò sulla cima un’abbazia di Canonici Regolari Agostiniani poi trasferita a Breslavia a causa del clima troppo rigido in vetta, lasciando sul monte un castelletto poi distrutto nelle guerre ussite. L’odierna chiesetta in pietra sulla sommità risale al 1698–1702 (ricostruita nel 1852 dopo un incendio da fulmine) accanto al celebre rifugio in stile sudetico inaugurato nel 1908.',
      artAndArchitecture:
        'Massiccio montuoso isolato protetto da parco paesaggistico e riserva naturale, punteggiato da misteriose sculture megalitiche preromane-altomedievali in granito locale, chiesetta sette-ottocentesca e rifugio storico del 1908.',
      visitExperience:
        'Escursione classica e molto accessibile di mezza giornata da Breslavia: salendo da Sobótka lungo il sentiero rosso o dal comodo Passo Tąpadła lungo il sentiero giallo si incontrano tutte le statue misteriose prima della vetta.'
    },
    highlights: [
      {
        title: 'Sculture cultuali megalitiche ("Orso", "Fanciulla" e "Cinghiale")',
        detail:
          'Lungo i sentieri nord e sulla cima si ergono grandi statue enigmatiche scolpite in blocchi di granito e recanti il celebre segno solare a croce obliqua, la cui esatta datazione oscilla tra l’epoca celtica e l’alto Medioevo slavo.'
      },
      {
        title: 'Vetta di 718 metri, Chiesa della Visitazione e Torre panoramica',
        detail:
          'Sulla spianata rocciosa sommitale convivono la chiesetta storica con cripte medievali visibili da grate interne, la croce del millennio, il rifugio turistico (Dom Turysty) e la torre metallica di osservazione da cui nelle mattine limpide si vede la Sky Tower di Breslavia.'
      },
      {
        title: 'Museo Ślężańskie di Sobótka',
        detail:
          'Ai piedi della montagna nel centro cittadino di Sobótka un curato museo archeologico illustra la preistoria del massiccio, i culti celtici e i reperti degli scavi sulla vetta.'
      }
    ],
    practical: {
      recommendedTime: '3–4 ore per l’ascesa e discesa a piedi (1,5–2 ore salendo dal comodo Passo Przełęcz Tąpadła)',
      locationAndAccess: 'A 35 km a sud-ovest di Breslavia; partenze principali da Sobótka (sentiero rosso o blu) oppure dal parcheggio in quota al Passo Przełęcz Tąpadła (sentiero giallo più dolce).',
      publicTransport: 'Comodi treni regionali diretti riattivati da Wrocław Główny fino a Sobótka e Sobótka Zachodnia in circa 40 minuti.',
      openingHoursNote: 'I sentieri del massiccio e la torre panoramica esterna sono accessibili tutto l’anno; il rifugio e la chiesetta sommitale aprono soprattutto nei fine settimana e nella stagione calda. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso completamente gratuito ai sentieri e al monte.',
      officialSite: 'https://sobotka.pl',
      accessibility: 'I sentieri boschivi sono sassosi e presentano radici e pendenze montane (la pista gialla da Przełęcz Tąpadła è la più ampia ma resta sterrata e ripida in vari tratti).',
      tips: 'Salire con il treno da Breslavia fino a Sobótka Zachodnia al mattino e rientrare dopo una sosta al rifugio sommitale o al Museo Ślężańskie.',
      practicalSummary:
        'Il Monte Ślęża è accessibile gratuitamente tutto l’anno lungo una rete ben segnalata di sentieri escursionistici da Sobótka e dal Passo Tąpadła. Chiesetta in vetta e punti ristoro osservano aperture concentrate nei fine settimana e nella bella stagione. Informazioni sui sentieri e sul Museo di Sobótka vanno verificate sul sito ufficiale.'
    },
    curiosities: [
      'Secondo la maggior parte dei linguisti e storici polacchi, il nome stesso della regione storica della Slesia (Śląsk) deriva proprio dalla tribù degli Ślężanie insediata attorno a questo monte sacro, forse a sua volta legato a una radice antica indicante umidità e nebbia.',
      'Durante i solstizi d’estate e d’inverno molti appassionati di storia antica si radunano ancora all’alba sulla vetta per osservare il sorgere del sole allineato con gli antichi argini in pietra.'
    ],
    nearbyPlaceIds: ['swidnica-chiesa-pace', 'wro-rynek', 'monti-zagorze-slaskie-castello-di-grodno']
  },
  {
    id: 'monti-chelmsko-slaskie-case-dei-tessitori',
    cityId: 'monti-sowie-sobota',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Chełmsko Śląskie: Case dei Tessitori',
    namePl: 'Domy Tkaczy',
    zone: 'Altri centri e abbazie',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.6661,
    lon: 16.0697,
    description: {
      presentation:
        'A soli sei chilometri a sud dell’Abbazia di Krzeszów, lungo l’orlo meridionale del tranquillo borgo di Chełmsko Śląskie quasi al confine ceco, si allinea una fila fiabesca e rarissima di casette settecentesche interamente in legno conosciuta in tutta la Polonia come "I Dodici Apostoli" (Dwunastu Apostołów) — le celebri Case dei Tessitori (Domy Tkaczy Śląskich). Costruite in blocco unico su progetto unitario dei monaci cistercensi per ospitare abili tessitori boemi del lino, queste minuscole abitazioni affiancate mostrano facciate identiche in tronchi scuri a incrocio d’angolo, frontoni triangolari slanciati scanditi da porticati lignei anteriori coperti (podcienia) e tetti in scandole di legno, formando una delle più intatte testimonianze di architettura popolare preindustriale dell’Europa centrale. Su dodici casette originarie ne sopravvivono oggi undici perfettamente conservate: una di esse ospita un affascinante piccolo laboratorio-museo del lino dove è ancora possibile vedere antichi telai funzionanti e acquistare autentiche tele slesiane tessute a mano.',
      historicalContext:
        'L’origine delle case risale al 1707, quando l’abate cistercense Dominik Geyer dell’abbazia madre di Krzeszów chiamò famiglie esperte di tessitori protestanti e cattolici dalla vicina Boemia per promuovere a Chełmsko Śląskie (Schömberg) la fiorente manifattura tessile del lino slesiano, prodotto esportato in tutta Europa e in America. Su un’unica lottizzazione pianificata lungo la strada di uscita verso la Boemia vennero edificate dodici case identiche in legno di abete dotate di grandi solai ventilati per asciugare i filati e locali riscaldati per i telai al piano terra. Un secolo dopo, nel 1763, sorse in paese anche un altro gruppo analogo detto dei "Sette Fratelli", purtroppo scomparso; l’ultima casetta degli Apostoli bruciò nel XX secolo lasciandone undici tutelate oggi come monumento nazionale.',
      artAndArchitecture:
        'Insieme abitativo-manifatturiero barocco popolare del 1707 composto da undici case contigue a pianta uniforme in tronchi incastrati (konstrukcja zrębowa) con portici anteriori lignei ad arco ribassato e copertura a scandole.',
      visitExperience:
        'Angolo di straordinaria armonia architettonica: passeggiando sotto il lungo portico continuo sembra di entrare in un villaggio slesiano di trecento anni fa.'
    },
    highlights: [
      {
        title: 'Schiera dei "Dodici Apostoli" e portici continui',
        detail:
          'Le undici case superstiti affiancate lungo Ulica Sądecka formano una sequenza ritmata di timpani triangolari scuri e portici antistanti in legno che ospitavano un tempo i banchi di vendita delle tele bianche.'
      },
      {
        title: 'Casa Museo del Lino ("Sotto il Leone" / Izba Tkacka)',
        detail:
          'Al numero 21 (una delle casette aperte al pubblico come laboratorio artigianale) si osservano vecchi arcolai, pettini per il lino, telai tradizionali in legno e tessuti artigianali locali.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti (in abbinamento immediato all’Abbazia di Krzeszów)',
      locationAndAccess: 'Via Sądecka 13–23 a Chełmsko Śląskie, appena 6 km a sud di Krzeszów lungo la strada verso Lubawka e il confine ceco.',
      publicTransport: 'Collegamenti autobus limitati da Kamienna Góra; l’auto privata o la bicicletta sono decisamente preferibili.',
      openingHoursNote: 'La via e i portici esterni delle Case dei Tessitori sono sempre visibili; la bottega-museo Izba Tkacka apre di norma in fascia diurna soprattutto nella bella stagione e nei weekend. Verificare sul sito ufficiale.',
      ticketsNote: 'Vista esterna lungo la strada gratuita; eventuale contributo o acquisto artigianale nella casetta museo Izba Tkacka. Verificare sul sito ufficiale.',
      officialSite: 'https://www.lubawka.eu',
      accessibility: 'Il marciapiede lungo Ulica Sądecka è piano; le soglie interne delle vecchie case in legno settecentesche sono basse e strette.',
      tips: 'Proseguire per qualche chilometro dopo Chełmsko Śląskie lungo la stradina verso i suggestivi pilastri di arenaria di Głazy Krasnoludków ("Rocce dei Nani").',
      practicalSummary:
        'Le Case dei Tessitori ("I Dodici Apostoli") di Chełmsko Śląskie sono ammirabili dall’esterno lungo la via pubblica tutto l’anno gratuitamente. L’accesso interno al laboratorio-bottega del lino varia per stagione e giorni della settimana e va verificato sul sito ufficiale del comune o presso l’ufficio turistico locale.'
    },
    curiosities: [
      'Una celebre ricetta storica della bottega Izba Tkacka di Chełmsko Śląskie sono le "bombe dei tessitori" (Bomba Apostoła), un dolce tipico speziato con ripieno al marzapane e cioccolato preparato secondo la tradizione locale.',
      'Le undici case rimaste portano tuttora popolarmente i nomi di undici Apostoli, mentre la dodicesima andata distrutta da tempo viene scherzosamente soprannominata la casa di Giuda.'
    ],
    nearbyPlaceIds: ['abbazi-krzeszow-abbazia', 'abbazi-krzeszow-mausoleo-dei-piast', 'monti-sokolowsko-sanatorio-grunwald']
  },
  {
    id: 'monti-walim-complesso-riese',
    cityId: 'monti-sowie-sobota',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Walim: Complesso Riese',
    namePl: 'Kompleks Riese',
    zone: 'Altri centri e abbazie',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 50.6978,
    lon: 16.4422,
    description: {
      presentation:
        'Disteso nel cuore boscoso e appartato dei Monti dei Gufi (Góry Sowie) intorno a Walim, Głuszyca e Jugowice, il Complesso Riese ("Gigante") costituisce una delle più colossali ed enigmatiche opere sotterranee militari realizzate dalla Germania nazista durante gli ultimi due anni della Seconda guerra mondiale. Abbracciando sette distinti cantieri principali nella roccia — tra cui Rzeczka presso Walim, Osówka, Włodarz, Soboń, Jugowice Górne, Gontowa e i tunnel sotto il Castello di Książ —, il progetto prevedeva la creazione di un’immensa città sotterranea corazzata composta da chilometri di gallerie carrabili, enormi sale in cemento armato alte oltre dieci metri, condotte idriche e pozzi verticali destinati a resistere a qualsiasi bombardamento alleato. Oggi il nome di "Complesso Riese" presso Walim identifica tanto la memoria storica complessiva di questa immane tragedia del lavoro forzato quanto l’itinerario diffuso tra i vari siti sotterranei dei Monti Sowie visitabili tutto l’anno.',
      historicalContext:
        'Avviato nell’autunno 1943 su ordine diretto di Adolf Hitler e affidato dapprima alla società industriale Slezja e dal marzo 1944 all’Organizzazione Todt diretta dall’architetto Albert Speer, il progetto Riese aveva probabilmente il duplice scopo di allestire uno dei quartieri generali supremi del Führer (collegato a Książ) e di trasferire sottoterra fabbriche strategiche di armamenti al riparo dalle incursioni aeree anglo-americane. Per scavare le dure rocce di gneiss dei Monti Sowie furono deportati oltre tredicimila prigionieri del campo di concentramento di Gross-Rosen (soprattutto ebrei ungheresi e polacchi, oltre a lavoratori coatti e prigionieri di guerra italiani e sovietici) ridotti in condizioni disumane nei sottocampi di Arbeitslager Riese. Con l’avanzata dell’Armata Rossa nella primavera 1945 i tedeschi abbandonarono i cantieri incompiuti dopo aver distrutto molti documenti e fatto saltare alcuni ingressi, alimentando decenni di ricerche storiche.',
      artAndArchitecture:
        'Sistema di ingegneria militare sotterranea del 1943–1945 articolato in gallerie scavate nella roccia viva (gneiss), grandi sale voltate rivestite in calcestruzzo armato e bunker di guardia esterni.',
      visitExperience:
        'Esperienza storica profonda e cruda che richiede di abbinare più siti attorno a Walim (come le Gallerie di Rzeczka/Walim e Osówka) per cogliere la scala gigantesca del progetto.'
    },
    highlights: [
      {
        title: 'Sottocampi del KL Gross-Rosen e memoria delle vittime',
        detail:
          'Presso gli ingressi e lungo i sentieri dei Monti Sowie sono posti monumenti commemorativi che ricordano le migliaia di prigionieri morti di fatica, freddo, crolli e fame durante gli scavi del 1944–1945.'
      },
      {
        title: 'Sale incompiute in cemento armato e misteri del progetto',
        detail:
          'All’interno delle montagne si osservano tratti ancora grezzi con fori da mina e traversine ferroviarie accanto a colossali sale già gettate in cemento, oggetto di continui studi storici e speleologici.'
      }
    ],
    practical: {
      recommendedTime: 'Mezza giornata o intera giornata collegando più complessi (Walim, Osówka e Włodarz)',
      locationAndAccess: 'Area montana tra Walim, Rzeczka, Sierpnica e Głuszyca nei Monti Sowie, circa 20 km a sud-est di Wałbrzych.',
      publicTransport: 'Collegamenti autobus limitati da Wałbrzych e Dzierżoniów fino a Walim o Głuszyca; l’auto è fortemente raccomandata per muoversi fra i vari siti di Riese.',
      openingHoursNote: 'I singoli poli visitabili (Sztolnie Walimskie, Osówka, Włodarz) aprono tutto l’anno con visite guidate a orari cadenzati. Verificare sul sito ufficiale.',
      ticketsNote: 'Ogni sezione sotterranea visitabile gestisce una propria biglietteria distinta; alcune strutture offrono sconti o convenzioni locali. Verificare sul sito ufficiale.',
      officialSite: 'https://riese.pl',
      accessibility: 'I percorsi nei cunicoli bellici presentano fondi sconnessi, umidità elevata e gradini non adatti a carrozzine.',
      tips: 'Portare sempre scarpe robuste impermeabili e abbigliamento caldo tutto l’anno (circa 5–8 °C sottoterra) e dedicare rispetto alla memoria delle vittime nei campi di lavoro.',
      practicalSummary:
        'Il Complesso Riese è esplorabile tutto l’anno attraverso i diversi poli museali dei Monti Sowie (tra cui Walim/Rzeczka, Osówka e Włodarz), ciascuno dotato di proprie biglietterie e turni guidati. Condizioni sotterranee fredde e umide sconsigliano l’accesso con passeggini o difficoltà motorie. Orari dei turni e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il consumo di cemento del solo progetto Riese nel 1944 fu così enorme da assorbire una quota considerevole di tutte le risorse edilizie destinate ai rifugi civili del Terzo Reich.',
      'Solo una parte delle gallerie ipotizzate negli archivi è stata completamente svuotata dalle frane postbelliche, mantenendo viva l’indagine archeologica militare nei boschi dei Monti Sowie.'
    ],
    nearbyPlaceIds: ['monti-walim-tunnel', 'monti-gluszyca-complesso-sotterraneo-osowka', 'ksiaz-castello']
  },
  {
    id: 'monti-walim-tunnel',
    cityId: 'monti-sowie-sobota',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Walim: Tunnel',
    namePl: 'Sztolnie Walimskie',
    zone: 'Altri centri e abbazie',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 50.6978,
    lon: 16.4422,
    description: {
      presentation:
        'Situate alle porte del villaggio montano di Rzeczka, appena due chilometri oltre Walim lungo la strada verso il Passo Sokola, le Gallerie di Walim (Sztolnie Walimskie — nome in codice bellico "Kompleks Rzeczka") rappresentano la sezione del progetto Riese storicamente aperta per prima al pubblico e più facilmente accessibile. Scavate sul fianco boscoso del Monte Ostra, comprendono tre ingressi indipendenti collegati all’interno da un ampio sistema di gallerie rettilinee e grandi sale sotterranee alte fino a dieci metri rivestite di spesse gettate in calcestruzzo o lasciate nella viva roccia gneissica tagliata a colpi di mine e martelli pneumatici. Il percorso museale guidato dura circa quarantacinque minuti e conduce il visitatore attraverso passaggi suggestivi animati da proiezioni luminose, plastici interattivi, reperti bellici originali e toccanti installazioni audiovisive che rievocano la vita quotidiana dei prigionieri e gli ultimi giorni della guerra nei Monti dei Gufi.',
      historicalContext:
        'Gli scavi presso Rzeczka ebbero inizio nella primavera del 1944 sotto la direzione dell’Organizzazione Todt sfruttando il lavoro forzato di centinaia di deportati provenienti dal vicino sottocampo di Wüstewaltersdorf / Rzeczka del KL Gross-Rosen. Rispetto agli altri cantieri di Riese, i tre tunnel di Walim raggiunsero uno stadio avanzato di costruzione interna — con un grande salone centrale rivestito di cemento armato lungo quasi ottanta metri — prima di essere evacuati nel maggio 1945. Dopo decenni di abbandono in cui i cunicoli erano meta soltanto di speleologi locali, nel 1995 il comune di Walim mise in sicurezza circa cinquecento metri di tracciato aprendo il primo Museo delle Sztolnie Walimskie, ampliato nel 2001 e modernizzato negli allestimenti multimediali recenti.',
      artAndArchitecture:
        'Complesso ipogeo bellico del 1944 articolato in tre gallerie parallele d’ingresso, grande sala centrale corazzata in cemento armato (Hala) e condotti trasversali nella roccia viva.',
      visitExperience:
        'Visita guidata molto curata, compatta ed emotivamente intensa, ideale come prima introduzione al sistema sotterraneo Riese prima di proseguire verso Osówka o il Castello di Grodno.'
    },
    highlights: [
      {
        title: 'I tre imbocchi nella roccia e la Grande Sala di cemento',
        detail:
          'Si entra dalla galleria numero 1 per uscire dalla numero 3 attraversando l’imponente sala sotterranea rivestita di calcestruzzo, dove proiezioni illustrano la funzione progettata dei locali.'
      },
      {
        title: 'Mostra di reperti bellici e plastico dei Monti Sowie',
        detail:
          'All’esterno e in galleria sono esposti carrelli minerari, attrezzature originali lasciate dall’Organizzazione Todt nel 1945 e un chiaro plastico topografico che situa Walim rispetto agli altri cantieri di Riese.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa (45–50 minuti di tour guidato interno)',
      locationAndAccess: 'Via 3 Maja 26 a Walim / Rzeczka, lungo la provinciale 383 verso Pieszyce e il Passo Sokola.',
      publicTransport: 'Autobus locali da Wałbrzych fino a Walim e proseguimento a piedi per circa 2 km verso Rzeczka.',
      openingHoursNote: 'Aperto tutto l’anno (con aperture ridotte nel tardo pomeriggio in bassa stagione invernale); partenze delle visite guidate a intervalli regolari. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso con tariffa intera e ridotta; caschetto protettivo fornito all’entrata. Verificare sul sito ufficiale.',
      officialSite: 'https://sztolnie.pl',
      accessibility: 'Il tracciato interno è in gran parte pianeggiante rispetto ad altri siti Riese, ma presenta pavimentazione umida in ghiaia/cemento e strettoie d’ingresso non ottimali per tutte le carrozzine.',
      tips: 'Vestirsi pesantemente anche in agosto perché la temperatura nei tunnel di Walim resta fissa intorno ai 6 °C con elevata umidità.',
      practicalSummary:
        'Le Gallerie di Walim (Sztolnie Walimskie) sono visitabili tutto l’anno con visite guidate accompagnate e fornitura di casco protettivo. Date le basse temperature interne (circa 6 gradi) è indispensabile una giacca calda anche d’estate. Orari esatti dei turni, lingua delle audioguide e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A differenza delle altre gallerie del complesso Riese, quelle di Walim conservano ancora tracce originali delle grandi condotte metalliche di ventilazione e dei supporti per le linee elettriche installati nel 1944.',
      'Proprio ai piedi delle gallerie si trova la celebre strada di montagna del Passo Sokola, nota agli appassionati di rally automobilistici e ciclismo polacchi.'
    ],
    nearbyPlaceIds: ['monti-walim-complesso-riese', 'monti-gluszyca-complesso-sotterraneo-osowka', 'monti-pieszyce-sowie-monti-sowie']
  },
  {
    id: 'monti-gluszyca-complesso-sotterraneo-osowka',
    cityId: 'monti-sowie-sobota',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Głuszyca: complesso sotterraneo Osówka',
    namePl: 'Podziemne Miasto Osówka',
    zone: 'Altri centri e abbazie',
    type: 'monumento',
    stars: 2,
    categories: ['storico'],
    lat: 50.6872,
    lon: 16.3711,
    description: {
      presentation:
        'Nascosto tra i fitti boschi sul versante settentrionale del Monte Osówka nei pressi di Głuszyca e Sierpnica, il Complesso Sotterraneo Osówka — noto come la "Città Sotterranea" (Podziemne Miasto Osówka) — rappresenta il cantiere più grande, più lungo e più avanzato fra quelli aperti al pubblico dell’intero progetto nazista Riese. Oltre un chilometro e settecento metri di ampie gallerie scavate nella dura roccia a quaranta metri di profondità disegnano una vera rete stradale sotterranea completata da gigantesche sale rettangolari incompiute, pozzi di ventilazione profondi quasi cinquanta metri, ponticelli in legno su canali sotterranei invasi dall’acqua e misteriose strutture esterne in cemento armato chiamate "Siłownia" (centrale elettrica) e "Kasyno" mimetizzate nella foresta. L’esplorazione guidata permette di scegliere tra il percorso storico tradizionale e itinerari più avventurosi ("Ekstremalna") in cui si attraversano tratti allagati su zattere trainate a mano indossando elmetto e lampada frontale.',
      historicalContext:
        'I lavori sul Monte Osówka iniziarono nella seconda metà del 1944 con il nome in codice "Säule" e assorbirono migliaia di prigionieri deportati dal KL Gross-Rosen e lavoratori forzati di molte nazionalità europee, alloggiati nei vicini campi di Kolce e Sierpnica. Rispetto ad altre zone di Riese, qui gli ingegneri tedeschi riuscirono a realizzare quasi due chilometri di scavi su più livelli collegati da un vasto sistema ferroviario a scartamento ridotto esterno i cui terrapieni e vasche di decantazione si vedono tuttora nel bosco sopra gli ingressi. Abbandonato precipitosamente nei primi giorni del maggio 1945 senza completare la copertura cementizia delle sale maggiori, Osówka è stato aperto al pubblico nel 1996 diventando la sede più spettacolare della memoria di Riese.',
      artAndArchitecture:
        'Complesso militare sotterraneo del 1944–1945 lungo 1.750 metri con gallerie ad arco nella roccia, condotti allagati navigabili su zattera, grandi sale cave e bunker esterni nel bosco.',
      visitExperience:
        'Esperienza più intensa e articolata rispetto a Walim, grazie alla vastità impressionante degli ambienti scavati e all’abbinamento fra percorso sotterraneo ed escursione alle strutture esterne nel bosco.'
    },
    highlights: [
      {
        title: 'Gallerie allagate, passaggi su zattera e grandi sale cave',
        detail:
          'L’itinerario "Ekstremalna" consente ai visitatori equipaggiati di navigare in silenzio con una chiatta su uno dei canali sotterranei parzialmente sommersi e superare passerelle sospese sopra l’acqua nera.'
      },
      {
        title: 'Il "Kasyno" e la "Siłownia" nella foresta esterna',
        detail:
          'Salendo sul versante esterno boscoso (percorso "Wyprawa Riese" o in autonomia lungo i sentieri segnati) si incontrano enormi piattaforme e muri di cemento armato a giorno dall’uso tuttora dibattuto dagli storici.'
      },
      {
        title: 'Pozzo di collegamento e impianti di ventilazione',
        detail:
          'Lungo il corridoio principale si apre l’imponente pozzo verticale di servizio profondo 48 metri e dotato di resti di tubazioni e basamenti meccanici del 1944.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (scegliendo tra il percorso storico di 1 ora e l’itinerario estremo di 1,5 ore)',
      locationAndAccess: 'Via Świętej Kingi / località Sierpnica (comune di Głuszyca), circa 18 km a sud-est di Wałbrzych.',
      publicTransport: 'Stazione ferroviaria Głuszyca a circa 5 km di distanza (treni da Wałbrzych e Kłodzko), quindi taxi locale o salita a piedi attraverso i boschi di Kolce.',
      openingHoursNote: 'Aperto quasi tutti i giorni dell’anno con partenze dei gruppi guidati a orari fissati; i percorsi speciali ("Ekstremalna") richiedono numero minimo o prenotazione anticipata. Verificare sul sito ufficiale.',
      ticketsNote: 'Tariffe distinte per il percorso storico classico, il percorso avventura sulle zattere e il circuito storico esterno. Verificare sul sito ufficiale.',
      officialSite: 'https://www.osowka.pl',
      accessibility: 'Il fondo roccioso irregolare, l’umidità costante, le passerelle strette e le scale escludono l’accessibilità per carrozzine e persone con mobilità fortemente ridotta.',
      tips: 'Portare giacca impermeabile calda, calzature chiuse con buona aderenza e prenotare online nei fine settimana estivi il percorso più lungo.',
      practicalSummary:
        'La Città Sotterranea Osówka è aperta tutto l’anno con visite guidate programmate su più livelli di difficoltà, a temperatura interna costante attorno ai 6–7 gradi. Non è accessibile a passeggini o carrozzine a causa del terreno accidentato e delle passerelle. Orari aggiornati, disponibilità del tour con zattera e prezzi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A causa delle sue dimensioni enormi e della presenza delle strutture esterne misteriose chiamate convenzionalmente "Casinò" e "Centrale", Osówka è al centro delle più celebri ricerche sulle armi segrete e sulle fabbriche sotterranee della fine della Seconda guerra mondiale.',
      'La costruzione sotterranea di Osówka fu interrotta così bruscamente nel 1945 che gli speleologi ritrovarono ancora nelle gallerie sacchi di cemento pietrificati dall’umidità e attrezzi abbandonati sul fronte di scavo.'
    ],
    nearbyPlaceIds: ['monti-walim-complesso-riese', 'monti-walim-tunnel', 'monti-sokolowsko-sanatorio-grunwald']
  },
  {
    id: 'monti-zagorze-slaskie-castello-di-grodno',
    cityId: 'monti-sowie-sobota',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Zagórze Śląskie: Castello di Grodno',
    namePl: 'Zamek Grodno',
    zone: 'Altri centri e abbazie',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 50.7575,
    lon: 16.4028,
    description: {
      presentation:
        'Arroccato a oltre quattrocento cinquanta metri di quota sulla cima boscosa della collina Choina, a strapiombo sulla pittoresca gola del fiume Bystrzyca e sul bacino del Lago Bystrzyckie, il Castello di Grodno (Zamek Grodno) a Zagórze Śląskie è una delle roccaforti medievali più romantiche e panoramiche di tutta la Bassa Slesia. Affacciato tra i rami dei grandi faggi della riserva naturale "Góra Choina", il castello mostra un affascinante intreccio di murature gotiche in pietra scura e cortili rinascimentali: varcato il suggestivo corpo d’ingresso fortificato e il lungo cortile inferiore fiancheggiato da bastioni cinquecenteschi, si accede al nucleo superiore del Castello Alto. Qui si visitano le sale espositive ricche di affreschi storici, antiche armature, la famosa camera della "Principessa Małgorzata", i sotterranei con gli strumenti medievali di giustizia e soprattutto l’alta torre quadrata panoramica che regala un colpo d’occhio spettacolare sul lago artificiale e sui Monti Sowie.',
      historicalContext:
        'Le prime fortificazioni in pietra sulla rupe di Choina furono costruite all’inizio del XIV secolo (o fine XIII secolo) dal duca Bolko I il Severo di Świdnica-Jawor per sorvegliare la valle della Bystrzyca verso la Boemia. Nel Cinquecento la potente famiglia von Logau (in particolare Mattia e poi Georg von Logau) trasformò la fortezza medievale in una splendida residenza rinascimentale arricchita da portali scolpiti, decorazioni a sgraffito bicolore e una cinta bastionata esterna contro l’artiglieria. Devastato e saccheggiato durante la Guerra dei Trent’anni dagli svedesi e poi abbandonato alla fine del Settecento dopo un crollo parziale del tetto, fu salvato dalla demolizione e trasformato già a metà Ottocento in uno dei primissimi castelli-rovina aperti al turismo romantico in Slesia.',
      artAndArchitecture:
        'Castello medievale-rinascimentale d’altura articolato in Castello Basso bastionato cinquecentesco e Castello Alto trecentesco attorno a cortile con decorazioni a sgraffito e alta torre panoramica in pietra.',
      visitExperience:
        'Salita piacevole di quindici minuti nel bosco protetto dal lago fino al ponte d’ingresso, seguita dalla visita alle sale storiche e alla vista aerea dalla torre.'
    },
    highlights: [
      {
        title: 'Cortili rinascimentali e decorazioni a sgraffito',
        detail:
          'Lungo il portale del Corpo di Guardia e le facciate del Castello Alto affiorano ancora pregevoli ornamenti cinquecenteschi a sgraffito bicolore insieme ai busti scolpiti della famiglia von Logau.'
      },
      {
        title: 'Torre panoramica sul Lago Bystrzyckie e Riserva Góra Choina',
        detail:
          'Dalla sommità della torre principale lo sguardo abbraccia le acque scure del Lago Bystrzyckie e la celebre diga in pietra di Lubachów costruita nel 1917.'
      },
      {
        title: 'Sala della Principessa Bianca e sotterranei',
        detail:
          'Le stanze interne mostrano una collezione di antichi mobili e armi oltre allo scheletro ricostruito della leggendaria castellana Małgorzata, legata a una celebre storia popolare slesiana.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore (includendo la breve salita boscosa a piedi dal parcheggio al lago)',
      locationAndAccess: 'Località Zagórze Śląskie, circa 12 km a sud di Świdnica e 14 km a est di Wałbrzych.',
      publicTransport: 'Autobus regionali da Świdnica o Wałbrzych (e treni stagionali turistici lungo la valle della Bystrzyca fino a Zagórze Śląskie).',
      openingHoursNote: 'Aperto tutto l’anno (orario diurno estivo più lungo e chiusura anticipata nel pomeriggio in inverno). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso al castello con tariffe ridotte per bambini e famiglie; disponibile spesso biglietto combinato con il vicino Acquario/Museo di Zagórze. Verificare sul sito ufficiale.',
      officialSite: 'https://zamekgrodno.pl',
      accessibility: 'Il sentiero in salita nel bosco da Zagórze e le ripide scale verso la torre escludono l’accesso in carrozzina.',
      tips: 'Dopo il castello scendere lungo il versante sud fino al ponte pedonale sospeso sul Lago Bystrzyckie e alla monumentale diga in pietra di Lubachów.',
      practicalSummary:
        'Il Castello di Grodno è visitabile tutto l’anno con orari stagionali e chiusura anticipata nei mesi invernali. La salita pedonale nel bosco e le scale interne storiche rendono il sito inadatto alla mobilità in carrozzina. Orari esatti, tariffe combinate con i siti vicini ed eventuali eventi notturni vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Secondo la leggenda di Grodno, la giovane castellana Małgorzata fu murata viva nei sotterranei dal padre spietato dopo che ella aveva spinto nel burrone un pretendente sgradito, e il suo spirito continuerebbe a vagare sui bastioni.',
      'Proprio ai piedi del castello si attraversa il Lago Bystrzyckie su un fotogenico ponte pedonale sospeso che conduce al moderno Centro Didattico Faunistico-Acquario.'
    ],
    nearbyPlaceIds: ['monti-walim-complesso-riese', 'swidnica-chiesa-pace', 'monti-pieszyce-sowie-monti-sowie']
  },
  {
    id: 'zgorze-rudawy-janowickie-castello-di-bolczow',
    cityId: 'zgorzelec-lusazia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Rudawy Janowickie: Castello di Bolczów',
    namePl: 'Zamek Bolczów',
    zone: 'Altri centri e abbazie',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'ambientale'],
    lat: 50.8614,
    lon: 15.9125,
    description: {
      presentation:
        'Nascosto a cinquecento sessantuno metri di altitudine in mezzo ai boschi spettacolari del Parco Paesaggistico delle Rudawy Janowickie, sopra il villaggio di Janowice Wielkie a est di Jelenia Góra, il Castello di Bolczów (Zamek Bolczów) è uno dei castelli su roccia (zamki skalne) più suggestivi e originali della Polonia. Qui l’uomo e la natura geologica si fondono letteralmente in un tutt’uno: anziché spianare la cima, i costruttori medievali e rinascimentali integrarono direttamente nella cinta difensiva enormi torrioni naturali e pareti verticali di granito alte fino a quindici metri, collegando gli affioramenti rocciosi con murature in pietra grezza, bastioni semicircolari e archi rampanti. Pur essendo in stato di romantica rovina da quasi quattro secoli, il complesso conserva mirabilmente intatti l’arco d’ingresso, le torrette angolari merlate, le finestre rinascimentali del corpo abitativo, la cisterna nella roccia e una terrazza panoramica con vista sulle formazioni rocciose circostanti.',
      historicalContext:
        'Fondato attorno al 1375 da un cavaliere di corte di Bolko II di Świdnica della stirpe dei Bolcze (Clericus Bolcze), il castello divenne nei primi decenni del Quattrocento un nido dei celebri cavalieri briganti hussiti e slesiani, venendo assediato e distrutto dalle truppe delle città di Breslavia e Świdnica nel 1433. Nel 1517–1550 fu ricostruito e notevolmente ampliato dalla famiglia Dzirżanowski e da Hans Dippold von Burghaus, che aggiunse l’ampio cortile per l’artiglieria e trasformò le rupi in un raffinato maniero rinascimentale. Incendiato dalle truppe svedesi nel dicembre 1645 durante la Guerra dei Trent’anni, non fu più abitato, trasformandosi nell’Ottocento in celebre meta delle escursioni romantiche prussiane con l’aggiunta di una piccola locanda ai piedi delle mura, scomparsa nel dopoguerra.',
      artAndArchitecture:
        'Rovina monumentale gotico-rinascimentale di "castello integrato nella roccia" costruita fra e sopra naturali speroni granitici del batolite delle Rudawy Janowickie.',
      visitExperience:
        'Escursione facilissima e gratificante di quaranta minuti nel bosco da Janowice Wielkie lungo il sentiero verde, ideale per abbinare rovine romantiche e geologia granitica.'
    },
    highlights: [
      {
        title: 'Mura incastonate nei torrioni naturali di granito',
        detail:
          'Osservando il bastione meridionale e il corpo abitativo si resta incantati nel vedere come le pareti in muratura continuino senza soluzione di continuità le grandi rocce verticali naturali della montagna.'
      },
      {
        title: 'Terrazza panoramica tra le rovine e Ponte del Diavolo',
        detail:
          'Salendo le scale interne consolidate fra le mura si domina la foresta di abeti e faggi delle Rudawy Janowickie, con i vicini affioramenti rocciosi di Skalny Most e Piec.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore andata e ritorno a piedi da Janowice Wielkie',
      locationAndAccess: 'Sul sentiero verde escursionistico circa 3 km a sud della stazione di Janowice Wielkie (15 km a est di Jelenia Góra).',
      publicTransport: 'Comodissimi treni regionali Koleje Dolnośląskie sulla tratta Breslavia – Wałbrzych – Jelenia Góra con fermata diretta a Janowice Wielkie, da cui parte il sentiero segnalato.',
      openingHoursNote: 'Rovine all’aperto liberamente accessibili 24 ore su 24 tutto l’anno (prestare cautela con neve e ghiaccio sulle scale di pietra).',
      ticketsNote: 'Ingresso completamente gratuito.',
      officialSite: 'https://rudawypark.pl',
      accessibility: 'Il sentiero nel bosco in salita (circa 180 metri di dislivello) e le scale irregolari interne delle rovine non sono accessibili a carrozzine o passeggini.',
      tips: 'Proseguire dal castello lungo i sentieri segnati nella foresta per toccare anche le vicine rocce panoramiche di Skalny Most e Starościńskie Skały.',
      practicalSummary:
        'Il Castello di Bolczów è una rovina storica immersa nel parco paesaggistico, sempre accessibile gratuitamente tutto l’anno senza biglietti né cancelli di chiusura. Raggiungibile solo a piedi su sentiero forestale in salita da Janowice Wielkie, presenta scale e tratti pietrosi sconsigliati con ghiaccio invernale. Ulteriori informazioni sui sentieri del parco vanno verificate sul sito ufficiale.'
    },
    curiosities: [
      'Sotto una delle rocce integrate nel cortile del castello fu scavata nel Medioevo una grande cisterna sotterranea capace di raccogliere l’acqua piovana e di sorgente per resistere a lunghi assedi senza pozzi profondi.',
      'Grazie alla facilità del collegamento ferroviario da Breslavia fino a Janowice Wielkie, il sentiero per Bolczów è una delle gite domenicali preferite dagli escursionisti della Bassa Slesia.'
    ],
    nearbyPlaceIds: ['zgorze-rudawy-janowickie-skaly-rudawskie-sokolik', 'jeleni-valle-dei-palazzi-e-dei-giardini', 'zgorze-myslakowice-wojanow-palazzo-di-wojanow']
  },
  {
    id: 'zgorze-rudawy-janowickie-skaly-rudawskie-sokolik',
    cityId: 'zgorzelec-lusazia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Rudawy Janowickie: Skały Rudawskie / Sokoliki',
    namePl: 'Rudawy Janowickie: Skały Rudawskie / Sokoliki',
    zone: 'Altri centri e abbazie',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.8794,
    lon: 15.9233,
    description: {
      presentation:
        'Nella parte nord-occidentale del Parco Paesaggistico delle Rudawy Janowickie — proprio di fronte ai Monti dei Giganti oltre la Valle di Jelenia Góra — sorgono i celebri picchi granitici dei Sokoliki ("Monti del Falco") insieme alle spettacolari torri rocciose delle Skały Rudawskie (tra cui Krzyżna Góra e Starościńskie Skały). Con i suoi seicento quarantadue metri d’altezza, il picco gemello di Sokolik Duży regala uno dei belvedere a 360 gradi più memorabili della Polonia: risalendo le scale in ferro bullonate direttamente sul granitico monolite sommitale si raggiunge una piccola piattaforma sospesa nel vuoto sopra la verde foresta, da cui lo sguardo abbraccia i meandri del fiume Bóbr a valle, i palazzi della Valle di Jelenia Góra e l’intero profilo dei Monti dei Giganti dallo Śnieżka allo Szrenica. Poco distante sorge la gemella Krzyżna Góra (654 metri), coronata fin dall’Ottocento da una croce monumentale in ghisa e palestra storica d’arrampicata su granito fin dal XIX secolo per i maggiori alpinisti polacchi.',
      historicalContext:
        'Il nome medievale di questa zona era legato alle rovine del piccolo castello rupestre boemo-slesiano di Sokolec appoggiato sulla Krzyżna Góra e distrutto già nel XV secolo. All’inizio dell’Ottocento la principessa Marianna di Prussia (sorella del re e signora della vicina tenuta di Karpniki) fece aprire sentieri romantici tra i massi e issare nel 1830 sulla cima della Krzyżna Góra l’imponente croce in ferro fuso alta sette metri in onore del consorte Guglielmo, trasformando i Monti del Falco in una celebre meta paesaggistica. Nel 1885 furono infine fissate le scale metalliche sulla parete del Sokolik. Dopo il 1945 i picchi divennero la principale scuola naturale dell’alpinismo polacco in roccia: qui si allenarono pionieri leggendari dell’Himalaya tra cui Wanda Rutkiewicz, Jerzy Kukuczka e Wojciech Kurtyka.',
      artAndArchitecture:
        'Torri granitiche monumentali (Sokolik, Krzyżna Góra, Starościńskie Skały) di origine varisica attrezzate con antica scalinata metallica sommitale di sicurezza e storici rifugi alpini come la "Szwajcarka".',
      visitExperience:
        'Escursione di media difficoltà ricca di fascino alpino in miniatura: in poco più di un’ora dal Passo Karpnicka si tocca il vecchio rifugio in legno "Szwajcarka", la cima di Krzyżna Góra e la piattaforma aerea di Sokolik.'
    },
    highlights: [
      {
        title: 'Piattaforma panoramica aerea di Sokolik (642 m)',
        detail:
          'Due massicci bastioni di granito collegati da ripide scale in metallo conducono a una stretta balconata naturale affacciata senza ostacoli sui meandri del fiume Bóbr e sui Monti dei Giganti.'
      },
      {
        title: 'Krzyżna Góra e storico rifugio "Szwajcarka"',
        detail:
          'Ai piedi dei due picchi sorge il pittoresco rifugio montano in legno costruito nel 1823 in stile alpino svizzero (uno dei più antichi edifici montani non alpini della Polonia), punto d’appoggio perfetto per gli escursionisti.'
      },
      {
        title: 'Starościńskie Skały e parete d’arrampicata storica',
        detail:
          'Sulle pareti verticali di granito rugoso arrampicatori di tutta Europa ripetono vie storiche aperte fin dall’Ottocento e dagli himalaysti polacchi del Novecento.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3,5 ore ad anello dal Passo Przełęcz Karpnicka (o 4–5 ore partendo dalla stazione ferroviaria di Trzcińsko o Janowice Wielkie)',
      locationAndAccess: 'A ovest di Janowice Wielkie lungo la strada per Karpniki; imbocco più veloce dal parcheggio di Przełęcz Karpnicka (15 min dal rifugio Szwajcarka).',
      publicTransport: 'Treni regionali diretti Breslavia – Jelenia Góra fino alle stazioni di Trzcińsko o Janowice Wielkie, da cui salgono comodi sentieri segnalati nel bosco.',
      openingHoursNote: 'Sentieri e cime accessibili tutto l’anno (in pieno inverno le scale metalliche di Sokolik possono essere ghiacciate e pericolose senza ramponcini).',
      ticketsNote: 'Accesso ai sentieri e ai belvedere completamente gratuito (parcheggio a pagamento presso Przełęcz Karpnicka).',
      officialSite: 'https://rudawypark.pl',
      accessibility: 'Sentieri montani ripidi, radici e la salita finale su ripide scale metalliche su roccia verticale non sono compatibili con passeggini o mobilità ridotta.',
      tips: 'Salire su Sokolik un’ora prima del tramonto in una serata serena: la luce dorata sulla Valle dei Palazzi e dei Giardini e sulle creste dei Karkonosze è tra gli spettacoli naturali migliori di tutta la Bassa Slesia.',
      practicalSummary:
        'Le torri rocciose dei Sokoliki e le Skały Rudawskie sono accessibili gratuitamente tutto l’anno lungo i sentieri del parco paesaggistico e il rifugio Szwajcarka alla base. In inverno o dopo forti piogge occorre estrema prudenza sulle scale metalliche ripide di Sokolik. Condizioni dei sentieri e orari del rifugio Szwajcarka vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il rifugio Szwajcarka ("La Svizzera") al Passo Karpnicka fu costruito nel 1823 come chalet di caccia tirolese-svizzero per il principe Guglielmo di Prussia usando legname alpino e conserva ancora la sua silhouette originale.',
      'Proprio sulle pareti granitiche del Sokolik mosse i primi passi su roccia Wanda Rutkiewicz, leggendaria alpinista di Breslavia prima donna a salire il K2.'
    ],
    nearbyPlaceIds: ['zgorze-rudawy-janowickie-castello-di-bolczow', 'jeleni-valle-dei-palazzi-e-dei-giardini', 'zgorze-myslakowice-wojanow-palazzo-di-wojanow']
  },
  {
    id: 'zgorze-grodziec-castello-di-grodziec',
    cityId: 'zgorzelec-lusazia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Grodziec: Castello di Grodziec',
    namePl: 'Zamek Grodziec',
    zone: 'Altri centri e abbazie',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.1769,
    lon: 15.7592,
    description: {
      presentation:
        'Eretto sulla cima di uno spettacolare cono vulcanico estinto di basalto nero alto quasi quattrocento metri nella cosiddetta "Terra dei Vulcani Estinti" (Kraina Wygasłych Wulkanów) tra Bolesławiec e Złotoryja, il Castello di Grodziec (Zamek Grodziec) offre una delle silhouette più fiabesche e cinematografiche di tutta la Polonia. Raggiungibile salendo un viale alberato circondato da prati che svela progressivamente la mole scura del maniero gotico-rinascimentale, l’edificio conserva la straordinaria compattezza di un palazzo principesco di caccia e rappresentanza: attraverso il possente bastione portaio e il cortile d’armi si accede al Palas principale tardogotico-rinascimentale in pietra basaltica e arenaria lavorata, alle sale dei cavalieri con splendidi camini scolpiti e soffitti a travi dipinte, alla torre principale panoramica e ai lunghi camminamenti coperti in legno lungo le mura perimetrali, da cui lo sguardo abbraccia i Monti Kaczawskie e fino ai Monti dei Giganti.',
      historicalContext:
        'Un primo castrum slavo dei Bobrzanie sul colle basaltico esisteva già nell’XI secolo; dal 1155 figura nei documenti papali come fortezza di confine del ducato di Slesia. Nel 1470–1524 i potenti duchi Piast di Legnica — in particolare Federico I e poi il celebre Federico II — trasformarono la rocca in una delle residenze rinascimentali più sontuose della regione affidando i lavori al celebre architetto di Görlitz Wendel Roskopf. Gravemente devastato dagli incendi nella Guerra dei Trent’anni (1633) e lasciato in rovina romantica fino al Novecento, il castello fu acquistato nel 1899 dal mecenate e barone Willibald von Dirksen, che tra il 1906 e il 1908 ne finanziò il grandioso restauro storico-romantico affidandolo all’illustre architetto berlinese Bodo Ebhardt (già restauratore di Haut-Koenigsbourg).',
      artAndArchitecture:
        'Castello-palazzo gotico-rinascimentale d’altura su cono basaltico terziario (1470–1524, opera di Wendel Roskopf) integrato dal restauro storico filologico-romantico di Bodo Ebhardt (1906–1908).',
      visitExperience:
        'Visita tra le più suggestive della Bassa Slesia occidentale, animata da rievocazioni cavalleresche, taverne storiche nel cortile, sale arredate e straordinaria vista panoramica dal mastio.'
    },
    highlights: [
      {
        title: 'Palas rinascimentale e Grande Sala dei Cavalieri',
        detail:
          'Le grandi sale superiori del Palazzo principale conservano imponenti volte tardogotiche, stemmi principeschi dei Piast di Legnica, armature storiche e antichi camini in pietra arenaria scolpita.'
      },
      {
        title: 'Torre del Donjon e camminamenti coperti sulle mura',
        detail:
          'Percorrendo il ballatoio ligneo protetto lungo le cortine difensive e salendo sulla torre principale si osserva il profilo ondulato dei tanti coni vulcanici estinti del Geoparco UNESCO dei Monti Kaczawskie.'
      },
      {
        title: 'Rievocazioni storiche e location cinematografica',
        detail:
          'Grazie alla sua perfetta integrità di castello medievale isolato su un colle vulcanico, Grodziec ha ospitato numerosi set cinematografici internazionali e celebri tornei medievali.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore',
      locationAndAccess: 'Località Grodziec 111 (comune di Zagrodno), circa 18 km a est di Bolesławiec e 12 km a ovest di Złotoryja, appena a nord dell’autostrada A4.',
      publicTransport: 'Collegamenti pubblici molto scarsi fino ai piedi del colle vulcanico; l’auto o la bicicletta sono indispensabili per raggiungere comodamente Grodziec.',
      openingHoursNote: 'Aperto solitamente tutto l’anno tutti i giorni (orario ridotto in inverno; possibile chiusura o accesso modificato durante grandi riprese cinematografiche). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso con tariffe ridotte; biglietti speciali durante i grandi eventi e festival storici estivi. Verificare sul sito ufficiale.',
      officialSite: 'https://grodziec.com',
      accessibility: 'Il tratto in salita al castello e le scale interne in pietra verso il Palas e la torre limitano l’accessibilità alle persone in carrozzina.',
      tips: 'Prolungare la gita nei dintorni verso i vicini coni basaltici della Kraina Wygasłych Wulkanów (come Ostrzyca Proboszczowicka, "il Fujiyama della Slesia") e il centro didattico Sudecka Zagroda Edukacyjna a Dobków.',
      practicalSummary:
        'Il Castello di Grodziec apre normalmente ogni giorno dell’anno con orari più ampi in primavera ed estate. L’accesso alla sommità del colle vulcanico e ai piani storici superiori avviene tramite strade acciottolate e scale in pietra non idonee alle carrozzine. Orari esatti, tariffe e calendario dei tornei vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il colle stesso sotto il castello è il camino di basalto di un vero vulcano spento attivo circa 15–20 milioni di anni fa nel Miocene, i cui prismi rocciosi affiorano sotto le fondamenta.',
      'Il castello fu utilizzato come scenografia naturale per produzioni fantasy e storiche tra cui "The Witcher" (Wiedźmin) e diverse pellicole storiche europee.'
    ],
    nearbyPlaceIds: ['bolesl-boleslawiec-castello', 'bolesl-legnica-castello-dei-piast', 'barycz-lwowek-slaski-piazza-del-mercato-e-munici']
  },
  {
    id: 'zgorze-myslakowice-lomnica-palazzo-di-lomnica',
    cityId: 'zgorzelec-lusazia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Mysłakowice/Łomnica: Palazzo di Łomnica',
    namePl: 'Pałac Łomnica',
    zone: 'Altri centri e abbazie',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.8653,
    lon: 15.7972,
    description: {
      presentation:
        'Situato sulle rive tranquille del fiume Bóbr a circa cinque chilometri dal centro di Jelenia Góra, lungo il cuore della Valle dei Palazzi e dei Giardini, il Palazzo di Łomnica (Pałac Łomnica) è uno dei modelli meglio riusciti in Polonia di recupero vitale e culturale di una dimora nobiliare storica. Il complesso riunisce armoniosamente il grande Palazzo Barocco principale (Duży Pałac), riconoscibile dal portale scolpito con terrazza sovrastante e dagli eleganti tetti a mansarda, e il contiguo palazzetto ottocentesco "Dom Wdowy" ("Casa della Vedova"), affacciato sull’ampia corte delle antiche fattorie agricole (Folwark). Nei saloni restaurati del Palazzo grande è allestito il museo multimediale permanente "Tre Secoli di Vita a Palazzo" che ricostruisce in modo toccante e raffinato le vicende delle famiglie slesiane, le stanze d’epoca e gli arredi storici fino al 1945, mentre l’ex fattoria accoglie laboratori artigianali del lino slesiano, forni storici del pane, caffè e giardini fioriti verso la catena dei Karkonosze.',
      historicalContext:
        'Le origini della tenuta signorile di Łomnica (Lomnitz) risalgono al XV secolo; tra il 1650 e il 1720 l’antico maniero fu ricostruito in eleganza barocca per la famiglia Tomagnini su possibile progetto di Martin Frantz di Reval. Dal 1835 al 1945 divenne dimora amatissima della famiglia von Küster, che chiamò architetti e paesaggisti di scuola berlinese per rinnovare gli interni neoclassici-biedermeier e il parco romantico affacciato sullo Śnieżka. Nazionalizzato nel 1945 e lasciato progressivamente degradare fino al crollo parziale dei tetti negli anni Ottanta, nel 1992 il complesso è stato acquisito da Ulrich e Elisabeth von Küster — discendente diretto dell’antica famiglia proprietaria — insieme ad altri investitori, avviando un esemplare restauro di livello internazionale.',
      artAndArchitecture:
        'Residenza barocca tardo-seicentesca e settecentesca (1720) a tetto mansardato con interni biedermeier restaurati, unita a dépendance ottocentesca classicista e corte agricola storica (Folwark).',
      visitExperience:
        'Tappa incantevole di mezza giornata tra museo storico, passeggiate nel parco lungo il fiume, shopping di lino di qualità e pausa gastronomica con dolci slesiani fatti in casa.'
    },
    highlights: [
      {
        title: 'Museo "Tre Secoli di Vita nel Palazzo di Łomnica"',
        detail:
          'Diciannove sale restaurate con dipinti, abiti d’epoca, porcellane e un coinvolgente percorso sulla storia condivisa polacco-tedesca della Valle di Jelenia Góra dal Seicento al XXI secolo.'
      },
      {
        title: 'Dom Wdowy e Cortile della Fattoria Storica (Folwark)',
        detail:
          'Gli ex granai e stalle ospitano oggi botteghe di artigianato locale, una celebre vendita di tessuti tradizionali in lino, una panetteria d’epoca e il ristorante della tenuta.'
      },
      {
        title: 'Parco paesaggistico verso il fiume Bóbr e lo Śnieżka',
        detail:
          'I prati fioriti e gli alberi monumentali lungo il fiume offrono una delle vedute più serene sull’anfiteatro dei Monti dei Giganti.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (compreso museo, fattoria e passeggiata nel parco)',
      locationAndAccess: 'Via Karpnicka 3 a Łomnica (comune di Mysłakowice), circa 5 km a sud-est di Jelenia Góra lungo la direttrice per Karpniki.',
      publicTransport: 'Autobus locali da Jelenia Góra con fermata a Łomnica o breve percorso ciclabile pianeggiante lungo la valle.',
      openingHoursNote: 'Il parco e la fattoria commerciale sono aperti quotidianamente; il Museo nel Duży Pałac segue orari diurni regolari tutto l’anno (verificare eventuali giorni invernali ridotti). Verificare sul sito ufficiale.',
      ticketsNote: 'Parco gratuito; biglietto d’ingresso a pagamento per il museo nel Duży Pałac con audioguida inclusa in più lingue. Verificare sul sito ufficiale.',
      officialSite: 'https://palac-lomnica.pl',
      accessibility: 'Il parco, la corte del Folwark e il pianterreno di Dom Wdowy sono pianeggianti e ben agibili; le sale museali ai piani superiori del Palazzo hanno scale storiche.',
      tips: 'Proseguire direttamente a piedi oltre il ponticello pedonale o lungo i prati per meno di un chilometro fino al gemello Palazzo di Wojanów.',
      practicalSummary:
        'Il Palazzo di Łomnica è aperto tutto l’anno con libero accesso al parco e alla corte della fattoria storica, mentre la mostra museale nel Palazzo Grande richiede biglietto d’ingresso. Audioguide multilingua disponibili in biglietteria; orari stagionali ed eventi culturali o mercatini nella tenuta vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il recupero di Łomnica dal 1992 rappresenta un caso raro e simbolico di riconciliazione storica europea: i discendenti degli antichi proprietari del XIX secolo lavorano oggi fianco a fianco con storici e artigiani polacchi per valorizzare l’intera Valle dei Palazzi.',
      'La vicinissima tenuta di Wojanów forma insieme a Łomnica una passeggiata romantica unificata lungo le sponde del fiume Bóbr.'
    ],
    nearbyPlaceIds: ['zgorze-myslakowice-wojanow-palazzo-di-wojanow', 'jeleni-valle-dei-palazzi-e-dei-giardini', 'zgorze-rudawy-janowickie-skaly-rudawskie-sokolik']
  },
  {
    id: 'zgorze-myslakowice-wojanow-palazzo-di-wojanow',
    cityId: 'zgorzelec-lusazia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Mysłakowice/Wojanów: Palazzo di Wojanów',
    namePl: 'Pałac Wojanów',
    zone: 'Altri centri e abbazie',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.8703,
    lon: 15.8228,
    description: {
      presentation:
        'Affacciato sulla sponda destra del fiume Bóbr esattamente di fronte a Łomnica, nel cuore scenografico della Valle dei Palazzi e dei Giardini, il Palazzo di Wojanów (Pałac Wojanów) è una delle residenze aristocratiche neogotico-eclettiche più eleganti e fotografate dell’intera Bassa Slesia. Con la sua facciata chiara color crema scandita da torrette angolari merlate, bovindi poligonali, timpani a gradoni e lunghi prospetti specchiati nelle vasche del giardino formale, l’edificio ricorda i castelli romantici della corte prussiana del primo Ottocento. Il grande parco paesaggistico all’inglese che lo circonda per oltre sedici ettari custodisce querce secolari, faggi purpurei, stagni, ponticelli e prospettive libere verso la cima dello Śnieżka. Oggi trasformato in raffinato albergo storico e centro congressi e benessere di alto livello, permette ai visitatori esterni di passeggiare liberamente nei grandi giardini storici, ammirare le architetture della corte e fermarsi nel caffè delle ex scuderie.',
      historicalContext:
        'Un castello-maniero circondato da fossati a Wojanów (Schildau) appartenne fin dal Medioevo alla famiglia von Zedlitz; ricostruito dopo le distruzioni della Guerra dei Trent’anni da Christoph von Zedlitz nel 1667 in forme barocche, fu acquistato nel 1831 dal consigliere di corte prussiano Ike e soprattutto nel 1839 dal re Federico Guglielmo III di Prussia come dono di nozze per la figlia principessa Luisa e il marito principe Federico d’Olanda. Proprio su impulso della coppia reale, i celebri allievi di Karl Friedrich Schinkel e il paesaggista Peter Joseph Lenné trasformarono l’edificio tra il 1832 e il 1840 nell’attuale residenza neogotica romantica collegata visivamente alla vicina villa reale di Mysłakowice. Dopo un grave incendio nel 2002, un vasto restauro privato completato nel 2007 ha salvato e restituito splendore all’intero complesso.',
      artAndArchitecture:
        'Palazzo-castello romantico neogotico prussiano (1832–1840) su nucleo barocco seicentesco con torrette merlate angolari, giardino formale geometrico e ampio parco inglese progettato da Peter Joseph Lenné.',
      visitExperience:
        'Sosta molto piacevole e raffinata nei grandi giardini e nel parco sul fiume, abbinabile con una breve passeggiata oltre il ponte direttamente dal vicino Palazzo di Łomnica.'
    },
    highlights: [
      {
        title: 'Architettura neogotica delle torrette e corte d’onore',
        detail:
          'I grandi corpi dell’antica fattoria (scuderie e fienili con ampi tetti a capanna) racchiudono l’asse d’ingresso con aiuole simmetriche che conducono direttamente alla scalinata del palazzo centrale.'
      },
      {
        title: 'Parco romantico di Lenné e veduta sulle Rudawy Janowickie',
        detail:
          'Dalle rive verdi lungo il fiume Bóbr alle spalle del palazzo si godono viste magnifiche verso i picchi rocciosi gemelli dei Sokoliki e verso la catena dei Monti dei Giganti.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti – 1 ora per i giardini, la corte e il caffè storico',
      locationAndAccess: 'Località Wojanów 9 (comune di Mysłakowice), circa 7 km a est di Jelenia Góra direttamente oltre il fiume rispetto a Łomnica.',
      publicTransport: 'Stazione ferroviaria regionale Wojanów (sulla linea Jelenia Góra – Wałbrzych) a circa 15 minuti a piedi attraverso il borgo.',
      openingHoursNote: 'Il parco paesaggistico e le corti esterne sono accessibili quotidianamente durante il giorno ai visitatori esterni (salvo eventuali eventi privati esclusivi); i saloni alberghieri interni sono riservati principalmente agli ospiti o agli avventori del ristorante. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito al parco e ai cortili esterni.',
      officialSite: 'https://palac-wojanow.pl',
      accessibility: 'I viali principali del parco e la corte attorno al palazzo sono piani e comodi.',
      tips: 'Attraversare a piedi il vicino ponte sul Bóbr per combinare nella stessa mattinata la visita museale di Łomnica e la passeggiata nei giardini romantici di Wojanów.',
      practicalSummary:
        'Il Palazzo di Wojanów è visitabile gratuitamente all’esterno attraverso i viali del parco paesaggistico e l’elegante corte delle ex scuderie, mentre le ali interne alberghiere e la spa sono destinate agli ospiti della struttura e del ristorante. Eventuali chiusure per eventi privati o prenotazioni al caffè/ristorante vanno verificate sul sito ufficiale.'
    },
    curiosities: [
      'A differenza del vicino Palazzo di Łomnica che è soprattutto un museo aperto al pubblico, Wojanów fu scelto nell’Ottocento come residenza reale di nozze per la figlia del re di Prussia creando un celebre triangolo reale con Mysłakowice e Karpniki.',
      'Proprio accanto al parco di Wojanów sorge l’edificio del confinante Palazzo di Bobrów, tuttora in attesa di restauro completo, formando una concentrazione di manieri quasi unica in Europa.'
    ],
    nearbyPlaceIds: ['zgorze-myslakowice-lomnica-palazzo-di-lomnica', 'jeleni-valle-dei-palazzi-e-dei-giardini', 'zgorze-rudawy-janowickie-skaly-rudawskie-sokolik']
  },
  {
    id: 'zgorze-lesna-castello-di-czocha',
    cityId: 'zgorzelec-lusazia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Leśna: Castello di Czocha',
    namePl: 'Zamek Czocha',
    zone: 'Altri centri e abbazie',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.0311,
    lon: 15.3036,
    description: {
      presentation:
        'Arroccato su un alto sperone roccioso di gneiss a strapiombo sulle acque verde smeraldo del Lago Leśniańskie, tra le gole del fiume Kwisa a pochi chilometri da Leśna nell’Alta Lusazia slesiana, il Castello di Czocha (Zamek Czocha) è il castello romantico e misterioso per eccellenza della Bassa Slesia. Avvicinandosi lungo il ponte in pietra sopra il fossato e attraversando l’imponente ingresso con torre maestra merlata, si entra in un mondo da romanzo cavalleresco popolato da leggende di passaggi segreti nascosti dietro librerie girevoli, stanze degli alchimisti, caminetti intagliati e un suggestivo cortile medievale-rinascimentale. Al suo interno le grandi sale arredate — tra cui la solenne Sala dei Cavalieri (Sala Rycerska), la Sala Marmorea, la Biblioteca con boiserie in legno intagliato, l’Armeria e la celebre Camera dei Principi — conservano gran parte dell’atmosfera eclettica e misteriosa impressa all’inizio del Novecento, affiancata oggi da un albergo storico e da apprezzate visite guidate diurne e notturne.',
      historicalContext:
        'Costruito tra il 1241 e il 1247 come fortezza di confine boemo-lusaziana lungo il fiume Kwisa per volontà del re Venceslao I di Boemia, il castello passò poi sotto i duchi Piast di Jawor prima di tornare nel Trecento alla nobiltà lusaziana (famiglia von Nostitz, poi von Uechtritz). Rimasto pressoché inespugnabile durante le guerre hussite e trasformato nel Cinquecento in residenza rinascimentale, subì un devastante incendio nel 1793. La svolta che lo rese celebre avvenne nel 1909 quando il magnate del tabacco di Dresda Ernst Gütschow lo acquistò incaricando il noto architetto Bodo Ebhardt di un restauro imponente: basandosi su incisioni del 1703, Ebhardt ricreò un maniero da sogno dotato di ingegnosi passaggi segreti nascosti negli armadi e nei muri e vi radunò tesori d’arte e archivi reali. Dopo il 1945 divenne casa di riposo militare per poi aprirsi al turismo dagli anni Novanta.',
      artAndArchitecture:
        'Castello difensivo medievale su promontorio granitico-gneissico trasformato nel XVI secolo e restaurato tra il 1909 e il 1914 da Bodo Ebhardt in forme storiciste eclettico-rinascimentali ricche di legni intagliati e passaggi segreti.',
      visitExperience:
        'Tour guidato amatissimo e ricco di atmosfera, arricchito dalla salita alla torre panoramica sul Lago Leśniańskie, dalla scoperta delle porte nascoste e dalle suggestive visite serali con lanterne.'
    },
    highlights: [
      {
        title: 'Passaggi segreti, Biblioteca e Camera dei Principi',
        detail:
          'Durante la visita guidata si scoprono le porte nascoste nei pannelli lignei della biblioteca e i cunicoli interni ricavati da Bodo Ebhardt tra la Camera dei Principi e la torre del castello.'
      },
      {
        title: 'Pozzo delle Infedeli nel cortile e Sala dei Cavalieri',
        detail:
          'Nel cortile d’onore si apre l’antico pozzo coperto ("Studnia Niewiernych Żon") legato a oscure leggende medievali, mentre all’interno domina il grande camino rinascimentale della Sala dei Cavalieri.'
      },
      {
        title: 'Veduta sulla penisola del Lago Leśniańskie e Camera delle Torture',
        detail:
          'Dai giardini e dall’alto della torre cilindrica si ammira il bacino sinuoso formato dalla diga sul fiume Kwisa, mentre i sotterranei ospitano una mostra storica sulla giustizia medievale e gli scavi.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (comprendendo cortili, interni guidati e torre)',
      locationAndAccess: 'Località Sucha (comune di Leśna), circa 4 km a nord-est di Leśna e 25 km a sud-est di Lubań nella Bassa Slesia occidentale.',
      publicTransport: 'Collegamenti bus regionali da Jelenia Góra o Lubań fino a Leśna, seguiti da breve taxi o 35 minuti a piedi; l’auto privata è molto consigliata.',
      openingHoursNote: 'Aperto tutti i giorni dell’anno con visite guidate a turni regolari (oltre a speciali tour notturni su prenotazione). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti distinti per il solo ingresso al cortile o per la visita guidata completa degli interni storici e del museo; tariffa separata per le visite notturne. Verificare sul sito ufficiale.',
      officialSite: 'https://zamekczocha.com',
      accessibility: 'Il cortile inferiore e alcune sale al piano terra sono accessibili con attenzione sul ciottolato; i passaggi segreti, le scale strette e le torri non sono praticabili in carrozzina.',
      tips: 'Acquistare il biglietto guidato completo (non il solo cortile) per entrare nelle sale segrete di Bodo Ebhardt, e abbinare poi la visita alle terme di Świeradów-Zdrój distanti appena 20 minuti d’auto.',
      practicalSummary:
        'Il Castello di Czocha è visitabile tutto l’anno con visite guidate a orari cadenzati e tour tematici notturni. Il pavimento storico in ciottoli e le strette scale dei passaggi segreti limitano l’accesso completo in carrozzina. Orari esatti dei turni, prezzi dei pacchetti ed eventi estivi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A causa dei suoi interni gotici ricchi di scale segrete e atmosfera incantata, Czocha ospita spesso eventi internazionali ispirati al mondo della magia (il famoso "College of Wizardry") oltre a set di numerosi film storici polacchi.',
      'Ernst Gütschow possedeva legami con la corte imperiale russa in esilio dopo il 1917 e accolse al castello diverse personalità aristocratiche e collezioni di icone russe fino al 1945.'
    ],
    nearbyPlaceIds: ['zgorze-swieradow-zdroj-parco-termale-e-casa-term', 'zgorze-swieradow-zdroj-sky-walk', 'zgorze-zgorzelec-gorlitz-oltre-il-confine-german']
  }
];
