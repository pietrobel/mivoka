import { Place } from '../../types/guide';

export const PLACES_V01B2: Place[] = [
  // ============================================================================
  // KARPACZ — 7 LUOGHI (idx 47..53)
  // ============================================================================
  {
    id: 'karpac-chiesa-wang',
    cityId: 'karpacz',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Chiesa Wang',
    namePl: 'Świątynia Wang',
    zone: 'parte alta',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 50.7773,
    lon: 15.7242,
    description: {
      presentation:
        'A ottocentottantacinque metri di altitudine nella parte alta di Karpacz (Karpacz Górny), proprio sul margine dei boschi che conducono al Parco nazionale dei Karkonosze, sorge una delle architetture religiose più sorprendenti d’Europa: la Chiesa Wang (Świątynia Wang). Costruita interamente in pino silvestre senza usare un solo chiodo metallico secondo la tecnica scandinava delle stavkirke medievali, l’edificio giunse qui nell’Ottocento dalla Norvegia meridionale offrendo uno spettacolo unico nel paesaggio montano dei Sudeti. Il profilo esterno si distingue per le falde spioventi ricoperte di scandole di legno, i piccoli frontoni coronati da teste di drago stilizzate contro gli spiriti maligni e la robusta torre di pietra granitica aggiunta in Slesia per riparare l’antica aula dai forti venti alpini. All’interno le colonne in legno conservano splendidi capitelli scolpiti, portali intagliati con motivi vegetali e figure di leoni nordici, creando un clima di raccolta spiritualità evangelica.',
      historicalContext:
        'La chiesa originaria fu edificata tra la fine del XII e l’inizio del XIII secolo nel villaggio norvegese di Vang, affacciato sul lago Vangsmjøsa. Divenuta troppo piccola e costosa da mantenere per la comunità locale, fu acquistata nel 1841 per iniziativa del pittore norvegese Johan Christian Dahl e per volontà del re Federico Guglielmo IV di Prussia, che intendeva inizialmente esporla al Museo Reale di Berlino. Persuaso però dalla contessa Friederike von Reden di Bukowiec a destinarla ai montanari evangelici dei Karkonosze privi di un luogo di culto, il sovrano ne finanziò il trasporto via Stettino e fiume Oder fino ai monti. Ricostruita tra il 1842 e il 1844 con l’aggiunta del campanile in granito locale, è oggi sede della attiva parrocchia evangelico-augustana della città.',
      artAndArchitecture:
        'Capolavoro di carpenteria medievale norvegese a pali portanti (stavkirke) risalente a oltre ottocento anni fa, integrato dal campanile neoromanico slesiano in granito e legno.',
      visitExperience:
        'Visita indimenticabile sia per la raffinata scultura lignea dei portali sia per il cimitero montano adiacente e la terrazza panoramica sulla valle.'
    },
    highlights: [
      {
        title: 'Portali scolpiti e colonne vichingo-cristiane',
        detail:
          'I stipiti dei portali interni conservano fitti intrecci a rilievo di tralci vegetali, serpenti alati e leoni custodi scolpiti nel Medioevo norvegese, testimoni della transizione dal gusto pagano nordico all’arte cristiana.'
      },
      {
        title: 'Torre in granito slesiano e campanile protettivo',
        detail:
          'Costruita attorno al 1843 lungo il lato esposto ai venti provenienti dallo Śnieżka, la torre quadrata con galleria campanaria riparava le pareti lignee medievali e completa con armonia la silhouette scandinava.'
      },
      {
        title: 'Cimitero montano e tomba di Henryk Tomaszewski',
        detail:
          'Sul pendio adiacente alla chiesa sorge un piccolo cimitero alpino incorniciato da abeti, dove riposa tra gli altri il celebre mimo e regista teatrale polacco Henryk Tomaszewski, insieme alla memoria della contessa von Reden.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti circa (compreso il sagrato panoramico)',
      locationAndAccess: 'Via Na Śnieżkę 8 nella parte alta di Karpacz Górny, all’imbocco del sentiero azzurro verso il rifugio Samotnia e lo Śnieżka.',
      publicTransport: 'Fermata autobus "Karpacz Wang" servita dalle linee locali da Jelenia Góra e dal centro di Karpacz.',
      openingHoursNote: 'Aperta quotidianamente per le visite turistiche eccetto durante le funzioni domenicali e le celebrazioni religiose. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso a pagamento destinato alla conservazione del monumento, più eventuale tariffa fotografica per gli interni. Verificare sul sito ufficiale.',
      officialSite: 'https://wang.com.pl',
      accessibility: 'Il breve tratto pedonale in leggera salita dai parcheggi e l’ingresso al pianterreno sono agibili; il sagrato presenta ghiaia compatta.',
      tips: 'Arrivare prima delle 10:00 per visitare l’interno con calma prima dei grandi gruppi e proseguire direttamente lungo il sentiero escursionistico del parco nazionale.',
      practicalSummary:
        'La Chiesa Wang è visitabile tutti i giorni in fascia diurna con chiusura alle visite durante il culto domenicale del mattino. L’ingresso richiede un biglietto a tariffa contenuta con riduzioni per ragazzi e studenti; l’accesso esterno presenta una moderata pendenza montana. Orari stagionali e tariffe aggiornate vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Durante il lungo trasporto dalla Norvegia nel 1841–1842 ogni singola trave fu numerata con precisione, anche se alcuni elementi lignei deteriorati dovettero essere fedelmente sostituiti dai maestri carpentieri slesiani durante il rimontaggio.',
      'Secondo la tradizione locale, sposarsi nella Chiesa Wang porta particolare fortuna agli sposi grazie all’antica benedizione incisa nei portali scandinavi.'
    ],
    nearbyPlaceIds: ['karpac-rifugio-samotnia-e-lago', 'karpac-monte-sniezka', 'karkonosze-parco']
  },
  {
    id: 'karpac-monte-sniezka',
    cityId: 'karpacz',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Monte Śnieżka',
    namePl: 'Śnieżka',
    zone: 'Karpacz',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.7358,
    lon: 15.7397,
    description: {
      presentation:
        'Con i suoi 1.603 metri di quota, il Monte Śnieżka è la vetta più alta dei Monti dei Giganti (Karkonosze), dell’intera catena dei Sudeti e dell’intera Repubblica Ceca sul cui confine corre esattamente la cresta sommitale. Il suo caratteristico profilo a piramide conica spoglia, modellato dall’erosione glaciale e dall’azione incessante del vento su rocce metamorfiche di corneana e scisti, domina per decine di chilometri tutta la Bassa Slesia. In cima si staglia un trittico architettonico unico e inconfondibile: l’avveniristico Osservatorio Meteorologico d’alta quota disegnato negli anni Settanta con tre grandi dischi metallici sovrapposti simili a dischi volanti, la chiesetta lignea seicentesca dedicata a San Lorenzo — santuario più elevato della Polonia — e sul lato ceco il piccolo ufficio postale montano. Le condizioni climatiche sulla vetta sono severissime e subartiche: la nebbia, il vento oltre cento chilometri orari e la neve tardiva scolpiscono tutto l’anno un’esperienza alpina autentica.',
      historicalContext:
        'Conosciuta fin dal Medioevo come vetta sacra e misteriosa dei cercatori d’oro e di cristalli (i leggendari "Valloni") e regno dello spirito della montagna Liczyrzepa (Rübezahl), la cima vide nel 1665–1681 la costruzione della rotonda di San Lorenzo su iniziativa del conte Krzysztof Leopold Schaffgotsch, consolidando la tradizione dei pellegrinaggi montani estivi il 10 agosto. Nel XIX secolo i primi rifugi aprirono la montagna al turismo di massa e alla ricerca scientifica; dal 1900 furono eseguite osservazioni meteorologiche ininterrotte. L’attuale osservatorio a tre dischi dell’architetto Witold Lipiński fu inaugurato nel 1974 ed è protetto come icona del modernismo polacco d’alta montagna.',
      artAndArchitecture:
        'Capolavoro paesaggistico di alta montagna completato dalla Cappella barocca rotonda di San Lorenzo (1681) e dall’iconico Osservatorio Meteorologico futurista a tre dischi del 1974.',
      visitExperience:
        'Escursione di grande respiro panoramico lungo creste di tundra alpina, raggiungibile a piedi da Karpacz o riducendo il dislivello con la seggiovia fino a Kopa.'
    },
    highlights: [
      {
        title: 'Osservatorio meteorologico "I Dischi Volanti"',
        detail:
          'Progettato dall’architetto Witold Lipiński, il complesso sorge sul ciglio polacco con tre volumi circolari in acciaio e cemento ancorati nella roccia per resistere a raffiche superiori a duecento chilometri orari.'
      },
      {
        title: 'Cappella rotonda di San Lorenzo (1681)',
        detail:
          'Piccolo santuario circolare in legno rivestito di scandole dedicato al patrono delle guide e degli operatori dei Monti dei Giganti. Ogni anno il 10 agosto vi si svolge la tradizionale messa all’aperto dei soccorritori alpini polacchi e cechi.'
      },
      {
        title: 'Cresta di Równia pod Śnieżką e panorama sui Sudeti',
        detail:
          'Nelle giornate serene la visuale supera i cento chilometri spaziando dall’alta torre della Chiesa Wang fino alle vette della Boemia e ai laghetti glaciali sottostanti.'
      }
    ],
    practical: {
      recommendedTime: '5–6 ore andata e ritorno a piedi da Karpacz (3–4 ore sfruttando la seggiovia per Kopa)',
      locationAndAccess: 'Confine meridionale sopra Karpacz; partenza dei sentieri principali dalla Chiesa Wang (sentiero azzurro) o dalla stazione a valle della seggiovia per Kopa (ul. Turystyczna).',
      publicTransport: 'Fermate autobus di Karpacz Górny (Wang o Orlinek/Kopa) raggiunte dai collegamenti da Jelenia Góra.',
      openingHoursNote: 'L’accesso montano è libero tutto l’anno (salvo chiusure di singoli tratti per rischio valanghe invernale); la seggiovia per Kopa segue orari diurni stagionali. Verificare sul sito ufficiale.',
      ticketsNote: 'La salita escursionistica richiede il biglietto giornaliero d’ingresso al Parco nazionale dei Karkonosze; biglietto separato per la seggiovia su Kopa. Verificare sul sito ufficiale.',
      officialSite: 'https://kpnmab.pl',
      accessibility: 'Sentiero d’alta quota ripido su lastricato di pietra sconnessa nel tratto finale (Droga Przyjaźni Polsko-Czeskiej) o sentiero a zig-zag a senso unico; sconsigliato con passeggini e non accessibile a carrozzine.',
      tips: 'Portare sempre giacca antivento impermeabile, guanti leggeri e scarponcini con suola scolpita anche in pieno agosto, poiché in cima la temperatura cala drasticamente rispetto a Karpacz.',
      practicalSummary:
        'Il sentiero per il Monte Śnieżka è aperto tutto l’anno salvo allerte meteorologiche invernali del soccorso alpino GOPR, con biglietto d’ingresso al Parco Nazionale. La salita è impegnativa per fondo roccioso, forte vento e sbalzi termici. Orari della seggiovia di Kopa, tariffe e bollettini di apertura dei sentieri vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il ristorante nell’osservatorio a dischi rimase chiuso per lungo tempo dopo un parziale cedimento strutturale dovuto al ghiaccio nel 2009, venendo poi messo in sicurezza per consentire di nuovo la visita dell’area meteorologica.',
      'Lo Śnieżka registra in media più di duecento giorni l’anno di nebbia o nuvole basse in vetta e vanta alcuni dei venti più forti misalati nell’Europa centrale.'
    ],
    nearbyPlaceIds: ['karkonosze-parco', 'karpac-rifugio-samotnia-e-lago', 'karpac-chiesa-wang']
  },
  {
    id: 'karpac-rifugio-samotnia-e-lago',
    cityId: 'karpacz',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Rifugio Samotnia e lago',
    namePl: 'Schronisko Samotnia',
    zone: 'Karpacz',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.7469,
    lon: 15.7029,
    description: {
      presentation:
        'Incastonato a 1.195 metri di quota sulle rive dell’incantevole lago glaciale Mały Staw ("Piccolo Stagno"), all’interno di un profondo circo roccioso scolpito dai ghiacciai pleistocenici, il Rifugio Samotnia è considerato unanimemente il rifugio alpino più pittoresco di tutta la Polonia. L’edificio in legno scuro con ripido tetto in scandole e caratteristica torretta campanaria sorge quasi a pelo d’acqua sotto pareti di granito alte duecento metri, da cui in primavera scendono decine di sottili cascate nate dallo scioglimento delle nevi. Il Mały Staw — specchio d’acqua glaciale trasparente profondo fino a sette metri — riflette le rupi boscose di pino mugo e crea un quadro di silenziosa bellezza nordica a circa un’ora di cammino agevole dalla Chiesa Wang. Al suo interno Samotnia custodisce l’anima storica dell’alpinismo slesiano, accogliendo gli escursionisti in una calda sala di legno decorata con fotografie d’epoca, sci antichi e grande stufa in maiolica.',
      historicalContext:
        'La presenza di un primo ricovero per pastori, erboristi e pellegrini presso il Mały Staw è documentata almeno dal 1670, rendendolo uno dei rifugi montani con storia più antica dell’Europa centrale. L’edificio attuale risale principalmente alla seconda metà dell’Ottocento (1891) e fu poi ampliato negli anni Venti del Novecento con l’inconfondibile torre lignea dalla campana usata per richiamare gli escursionisti smarriti nella nebbia. Dal 1966 per quasi cinquant’anni fu gestito dal leggendario alpinista e soccorritore Waldemar Siemaszko e dalla sua famiglia, che trasformarono Samotnia in un mito dell’ospitalità montana polacca e luogo d’incontro di poeti, fotografi e arrampicatori.',
      artAndArchitecture:
        'Architettura alpina slesiana in tronchi scuri e rivestimento in scandole lignee con torretta campanaria caratteristica e grandi sale rustiche riscaldate.',
      visitExperience:
        'Tappa escursionistica irrinunciabile da Karpacz su comoda pista forestale lastricata in granito (sentiero blu), accessibile anche in inverno con ramponcini.'
    },
    highlights: [
      {
        title: 'Circo glaciale del Mały Staw',
        detail:
          'Conca naturale mozzafiato incisa dai ghiacciai quaternari con pareti verticali di granito solcate da colatoi nevosi. Sull’orlo superiore opposto corre il percorso panoramico verso la vicina Strzecha Akademicka e lo Śnieżka.'
      },
      {
        title: 'Storica sala in legno e campana della nebbia',
        detail:
          'Il rifugio conserva gli interni in legno patinati dal tempo e la campana sulla torretta usata storicamente durante le bufere. All’esterno la veranda in riva al lago permette una sosta fotografica tra le più amate dei Sudeti.'
      },
      {
        title: 'Sentiero blu tra la Chiesa Wang e Strzecha Akademicka',
        detail:
          'La salita dalla Chiesa Wang attraverso la radura di Polana richiede circa 60–75 minuti e si snoda attraverso boschi di abeti e pini mughi fino all’improvvisa apertura sulla conca del lago.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3,5 ore andata e ritorno dalla Chiesa Wang',
      locationAndAccess: 'Sul sentiero escursionistico azzurro circa 4 km a monte della Chiesa Wang (Karpacz Górny).',
      publicTransport: 'Autobus locali da Jelenia Góra o dal centro di Karpacz fino al capolinea di Karpacz Wang.',
      openingHoursNote: 'Il sentiero e il lago sono sempre accessibili (salvo chiusure invernali per pericolo valanghe nella gola inferiore); il rifugio offre ristorazione in fascia diurna. Verificare sul sito ufficiale.',
      ticketsNote: 'Necessario il biglietto d’ingresso al Parco nazionale dei Karkonosze alle biglietterie all’imbocco dei sentieri. Verificare sul sito ufficiale.',
      officialSite: 'https://samotnia.com.pl',
      accessibility: 'Il tracciato azzurro è largo ma in salita costante su grossi blocchi di granito sbozzato e tratti ciottolati; non adatto a carrozzine standard.',
      tips: 'In inverno fare attenzione alle chiusure stagionali per valanghe lungo il tratto diretto nel circo del Mały Staw e seguire la deviazione di sicurezza segnalata via Strzecha Akademicka.',
      practicalSummary:
        'L’escursione a Samotnia e al lago è percorribile tutto l’anno tramite i sentieri del Parco nazionale dei Karkonosze, previo pagamento del biglietto d’ingresso giornaliero al parco. Nei mesi nevosi occorre verificare le eventuali deviazioni invernali di sicurezza contro le valanghe e gli orari del servizio ristorazione del rifugio sul sito ufficiale.'
    },
    curiosities: [
      'A differenza del vicino e più alto Wielki Staw, le rive del Mały Staw ospitano il rifugio storico perché la sponda orientale risulta naturalmente più riparata dalle grandi valanghe primaverili.',
      'Il rifugio vinse ripetutamente il titolo di miglior rifugio alpino della Polonia nei sondaggi dei viaggiatori di montagna.'
    ],
    nearbyPlaceIds: ['karpac-chiesa-wang', 'karpac-monte-sniezka', 'karkonosze-parco']
  },
  {
    id: 'karkonosze-parco',
    cityId: 'karpacz',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Parco nazionale dei Karkonosze',
    namePl: 'Karkonoski Park Narodowy',
    zone: 'Karpacz',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.7747,
    lon: 15.73,
    description: {
      presentation:
        'Istituito lungo la dorsale più elevata dei Sudeti al confine con la Repubblica Ceca, il Parco nazionale dei Karkonosze (Karkonoski Park Narodowy) tutela oltre cinquemilanovecento ettari di paesaggio montano dall’eccezionale valore naturalistico e geomorfologico. Nonostante le quote modeste rispetto alle Alpi, la catena sviluppa un ambiente autenticamente alpino e subartico a partire già dai mille e duecento metri, caratterizzato da ampie spianate sommitali di tundra erbosa, spettacolari torbiere d’alta quota, bizzarre torri granitiche erose dal gelo (skałki) e grandiosi circhi glaciali come quelli di Śnieżne Kotły e del Mały Staw. Ricco di cascate fragorose come Kamieńczyk e Szklarka, di foreste montane di faggio e abete rosso e di endemismi botanici relitti delle glaciazioni (tra cui la Sassifraga dei Sudeti), il parco costituisce insieme al versante ceco Krkonoše una Riserva della Biosfera transfrontaliera UNESCO ed è percorso da una rete eccellente di oltre cento chilometri di sentieri ben segnalati.',
      historicalContext:
        'La sensibilizzazione alla tutela dei Monti dei Giganti iniziò già negli ultimi decenni dell’Ottocento con le prime restrizioni alla raccolta di piante alpine rare e l’istituzione di piccole riserve da parte delle autorità naturalistiche slesiane e dei conti Schaffgotsch (1910 e 1933). Il Parco nazionale polacco fu formalmente istituito il 16 gennaio 1959 sul versante settentrionale dei monti, mentre nel 1992 la collaborazione ecologica con il vicino parco ceco (KRNAP) portò al riconoscimento congiunto come Riserva della Biosfera UNESCO (programma MaB). Negli ultimi anni numerosi centri didattici moderni a Sobieszów (Pałac Sobieszów) e Szklarska Poręba hanno rinnovato l’informazione sul patrimonio naturale e sul recupero delle foreste dopo la crisi ambientale degli anni Ottanta.',
      artAndArchitecture:
        'Paesaggio geologico di graniti varisici e scisti modellati dai ghiacciai quaternari, integrato da sentieri lastricati in pietra storica e moderni centri visita interattivi.',
      visitExperience:
        'Parco accessibile tanto a brevi passeggiate familiari nel fondovalle verso le cascate quanto a grandi traversate di cresta di più giorni tra rifugi alpini.'
    },
    highlights: [
      {
        title: 'Circhi glaciali e torbiere subartiche di cresta',
        detail:
          'Le grandi conche scavate dal ghiaccio attorno a Wielki Staw, Mały Staw e Śnieżne Kotły offrono le vedute più drammatiche dell’intero parco. Sull’altopiano di Równia pod Śnieżką passerelle in legno proteggono delicate torbiere risalenti a migliaia di anni fa.'
      },
      {
        title: 'Centro Educativo del Parco a Jelenia Góra-Sobieszów',
        detail:
          'Ospitato negli edifici restaurati del palazzo di Sobieszów ai piedi delle rovine del Castello di Chojnik, un centro multimediale d’avanguardia racconta in modo interattivo la geologia, il clima e la flora del massiccio.'
      },
      {
        title: 'Rete dei sentieri storici e formazioni granitiche',
        detail:
          'Lungo i crinali emergono celebri pilastri di granito modellati dal vento come Pielgrzymy, Słonecznik e Końskie Łby, visibili da chilometri di distanza lungo la storica Strada dell’Amicizia Polacco-Ceca.'
      }
    ],
    practical: {
      recommendedTime: 'Da mezza giornata (passeggiata verso cascate o un rifugio) a 2–3 giorni per attraversare l’intero massiccio',
      locationAndAccess: 'Accessi principali da Karpacz (Chiesa Wang, Kopa), Szklarska Poręba (Szrenica, Kamieńczyk), Jagniątków, Przesieka e Sobieszów (Chojnik).',
      publicTransport: 'Rete capillare di treni regionali (Koleje Dolnośląskie) e autobus fino a Karpacz, Szklarska Poręba e Sobieszów.',
      openingHoursNote: 'Sentieri aperti tutto l’anno (con alcune chiusure invernali selettive per valanghe o tutela del gallo forcello in primavera). Verificare sul sito ufficiale.',
      ticketsNote: 'Obbligatorio biglietto d’ingresso al parco (giornaliero o plurigiornaliero, acquistabile anche online o via SMS/app) ai varchi principali. Verificare sul sito ufficiale.',
      officialSite: 'https://kpnmab.pl',
      accessibility: 'Il parco ha allestito alcuni brevi tratti accessibili vicino alle cascate inferiori e ai centri visita (es. verso Cascata Szklarka o il centro di Sobieszów); l’alta montagna è impervia.',
      tips: 'Scaricare l’app o consultare il bollettino meteo del GOPR prima di salire sopra i mille metri e rispettare rigorosamente il divieto di uscire dai sentieri segnalati.',
      practicalSummary:
        'Il Parco nazionale dei Karkonosze è aperto tutto l’anno previo acquisto del biglietto d’ingresso ai varchi principali o online. Alcuni itinerari di gola o cresta vengono chiusi temporaneamente in inverno per valanghe o in primavera per la nidificazione; l’alta quota non è accessibile alle carrozzine. Bollettini dei sentieri e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il massiccio è legato alla figura leggendaria dello spirito della montagna Duch Gór (Liczyrzepa / Rübezahl), presente in centinaia di racconti popolari fin dal Rinascimento.',
      'Negli anni Ottanta le piogge acide provocarono un grave disseccamento delle abetaie in quota, ma un vasto programma di riforestazione ha oggi restituito vitalità e biodiversità alle foreste del parco.'
    ],
    nearbyPlaceIds: ['karpac-monte-sniezka', 'karpac-rifugio-samotnia-e-lago', 'szklar-circhi-glaciali']
  },
  {
    id: 'karpac-museo-dello-sport-e-del-turismo',
    cityId: 'karpacz',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Museo dello Sport e del Turismo',
    namePl: 'Muzeum Sportu i Turystyki',
    zone: 'Karpacz',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 50.7744,
    lon: 15.7547,
    description: {
      presentation:
        'Ospitato in una caratteristica casa tradizionale dei Sudeti a graticcio (konstrukcja przysłupowa) circondata da un giardino alpino nel cuore di Karpacz, il Museo dello Sport e del Turismo racconta la nascita dell’escursionismo, dello sci e degli sport invernali nei Monti dei Giganti. Fondato alla fine degli anni Sessanta e costantemente arricchito, l’allestimento espone oltre cinquemila cimeli tra antichi sci in legno curvato a vapore con attacchi in cuoio, slitte tradizionali da trasporto invernale (rogatki) usate fin dal Settecento dai montanari slesiani, vecchi bastoncini in bambù, attrezzature storiche da alpinismo e fotografie d’epoca dei primi rifugi alpini. Una sezione speciale documenta i successi dei campioni olimpici polacchi legati ai Sudeti e la storia del soccorso alpino locale (GOPR), completata all’esterno da un curioso giardino delle piante medicinali e delle rocce geologiche della regione.',
      historicalContext:
        'L’edificio stesso del museo è un pezzo di storia architettonica regionale: una casa montana rurale a telaio ligneo eretta tra il XVIII e il XIX secolo e adattata a sede espositiva nel 1974 come sezione del museo di Jelenia Góra. Nei Karkonosze il turismo organizzato conobbe uno sviluppo precoce già a metà Ottocento con la creazione della guida alpina e dei portatori in portantina verso lo Śnieżka, seguito nel 1890 dall’introduzione dei primi sci dalla Norvegia e dall’apertura delle piste da bob e dei trampolini di Karpacz. Il museo fu creato proprio per preservare il materiale storico di questa lunga epopea sportiva slesiana e polacca.',
      artAndArchitecture:
        'Casa montana tradizionale in legno e muratura tipica dei Sudeti (architettura vernacolare a traliccio), affiancata da lapidario geologico e giardino alpino didattico.',
      visitExperience:
        'Visita rapida e curiosa nel centro di Karpacz, molto apprezzabile anche in giornate piovose per comprendere la cultura della montagna prima di salire ai rifugi.'
    },
    highlights: [
      {
        title: 'Antiche slitte rogatki e sci in legno storici',
        detail:
          'Le prime sale mostrano gli ingegnosi slittini lunghi usati sia per trasportare legna e turisti lungo i pendii innevati sia nelle prime gare ottocentesche di discesa verso Karpacz.'
      },
      {
        title: 'Storia dei portatori alpini e dei primi rifugi',
        detail:
          'Incisioni, bastoni ferrati, mantelle d’epoca e registri dei visitatori documentano i viaggi romantici al Monte Śnieżka quando i facchini locali trasportavano i borghesi sulle portantine in legno.'
      },
      {
        title: 'Giardino botanico-geologico e memorie olimpiche',
        detail:
          'Oltre alle medaglie e alle divise dei campioni invernali, il cortile all’aperto espone grandi blocchi delle principali rocce sudetiche insieme alle erbe ufficiali dei celebri erboristi di Karpacz.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti circa',
      locationAndAccess: 'Via Mikołaja Kopernika 2, poco a valle della via pedonale principale Konstytucji 3 Maja nel centro di Karpacz.',
      publicTransport: 'Fermata autobus "Karpacz Biały Jar" o "Karpacz Centrum" a circa cinque minuti a piedi.',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica; chiuso il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso economico con tariffe ridotte; giorno a ingresso gratuito solitamente una volta a settimana. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumsportu.org',
      accessibility: 'Il pianterreno è parzialmente accessibile, mentre la distribuzione interna di una casa montana storica comprende scale strette per il piano superiore.',
      tips: 'Abbinare la visita a una sosta presso il vicino centro ricreativo della città o alla vicina diga sul fiume Łomnica distante meno di dieci minuti a piedi.',
      practicalSummary:
        'Il Museo dello Sport e del Turismo apre di regola dal martedì alla domenica con chiusura settimanale il lunedì. La struttura storica su più piani in legno limita l’accesso completo alle persone in carrozzina al solo livello inferiore. Orari aggiornati, giorni gratuiti e tariffe sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Tra i reperti esposti compare una singolare raccolta legata agli antichi "laboratori degli erboristi" (laboranci), guaritori di montagna attivi a Karpacz fin dal XVII secolo che preparavano elisir e unguenti con la flora dei Sudeti.',
      'Il modello delle grandi slitte rogatki è sopravvissuto fino a oggi nelle tradizionali discese folkloristiche di fine inverno a Karpacz.'
    ],
    nearbyPlaceIds: ['karpac-diga-sul-fiume-lomnica', 'karpac-cascata-wild', 'karpac-chiesa-wang']
  },
  {
    id: 'karpac-cascata-wild',
    cityId: 'karpacz',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Cascata Wild',
    namePl: 'Dziki Wodospad',
    zone: 'Karpacz',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 50.7687,
    lon: 15.7276,
    description: {
      presentation:
        'Situata nella parte superiore di Karpacz lungo il corso impetuoso del torrente alpino Łomnica, a pochi metri dalla stazione inferiore della seggiovia diretta verso il Monte Kopa, la Cascata Wild (Dziki Wodospad) costituisce una delle soste naturalistiche più facili e fotogeniche del paese. Non si tratta di una cascata geologica naturale scavata su faglia, bensì di uno sbarramento idraulico in grandi blocchi di granito slesiano eretto sul torrente all’inizio del Novecento per disciplinarne la furia durante il disgelo primaverile. L’acqua limpida scavalca la diga in pietra formando un salto spumeggiante e rumoroso incorniciato dai boschi di abeti rossi e dai ponticelli in legno che collegano le due sponde. Proprio la facilità d’accesso e la cornice verde e fresca in estate — o spettacolarmente ghiacciata con grandi stalattiti trasparenti in pieno inverno — ne fanno una tappa amata da famiglie ed escursionisti di rientro dai sentieri in quota.',
      historicalContext:
        'Nel corso dell’Ottocento e ancora nel terribile luglio 1897 il torrente Łomnica provocò alluvioni devastanti in tutta la valle di Karpacz in seguito a piogge torrenziali eccezionali sui Monti dei Giganti, distruggendo ponti, strade e mulini. Tra il 1910 e il 1915 gli ingegneri idraulici prussiani costruirono lungo il torrente un sistema graduato di briglie di ritenzione e muri in pietra da taglio tra cui lo sbarramento superiore che generò l’odierna cascata artificiale. Il fascino spontaneo assunto nel tempo dalla muratura ormai ricoperta di muschio e lambita dal bosco portò già tra le due guerre all’appellativo turistico di "Cascata Selvaggia" (Wilder Wasserfall / Dziki Wodospad).',
      artAndArchitecture:
        'Opera di ingegneria idraulica montana primo-novecentesca in massi di granito locale integrata nel paesaggio torrentizio del Parco nazionale dei Karkonosze.',
      visitExperience:
        'Sosta breve e rinfrescante raggiungibile in due minuti dal parcheggio o dalla strada della seggiovia, con comode terrazze panoramiche.'
    },
    highlights: [
      {
        title: 'Sbarramento in granito sul torrente Łomnica',
        detail:
          'Le acque scendono con fragore sulla cortina curva di pietra grigia creando spruzzi costanti e pozze trasparenti a valle, particolarmente impetuose durante il disgelo di aprile e maggio.'
      },
      {
        title: 'Ponte pedonale sul margine del parco nazionale',
        detail:
          'Dalla passerella laterale si osserva dall’alto la spuma della cascata e si imboccano in pochi passi i sentieri escursionistici verso la radura di Strzecha Akademicka o la vicina Chiesa Wang.'
      }
    ],
    practical: {
      recommendedTime: '15–25 minuti',
      locationAndAccess: 'Via Olimpijska, nella parte alta di Karpacz vicino alla partenza della seggiovia su Kopa e a circa 15 minuti a piedi a valle della Chiesa Wang.',
      publicTransport: 'Fermata autobus "Karpacz Biały Jar" o "Karpacz Kopa" a poche centinaia di metri.',
      openingHoursNote: 'Area all’aperto liberamente accessibile 24 ore su 24 tutto l’anno.',
      ticketsNote: 'Visita alla cascata dalla passerella esterna gratuita.',
      officialSite: 'https://www.karpacz.pl',
      accessibility: 'Il vialetto d’accesso dalla strada asfaltata presenta una lieve pendenza ma è largo e comodo; fare attenzione a fondo bagnato o ghiacciato in inverno.',
      tips: 'Abbinare la sosta alla salita verso la Chiesa Wang o al rientro dall’escursione in seggiovia da Kopa.',
      practicalSummary:
        'La Cascata Wild è aperta continuamente tutto l’anno senza biglietto d’ingresso. Il percorso di avvicinamento dalla strada è breve, anche se in inverno può risultare scivoloso a causa degli spruzzi gelati; parcheggi a pagamento si trovano proprio presso l’impianto di Kopa. Ulteriori informazioni sui sentieri vicini vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A dispetto del nome "Selvaggia", la cascata è interamente frutto di un’opera idraulica di protezione dalle piene costruita tra il 1910 e il 1915.',
      'Nei mesi più freddi l’intera muratura scompare spesso sotto una spettacolare cortina di colonne di ghiaccio bluastro.'
    ],
    nearbyPlaceIds: ['karpac-chiesa-wang', 'karpac-diga-sul-fiume-lomnica', 'karkonosze-parco']
  },
  {
    id: 'karpac-diga-sul-fiume-lomnica',
    cityId: 'karpacz',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Diga sul fiume Łomnica',
    namePl: 'Zapora na Łomnicy',
    zone: 'Karpacz',
    type: 'natura',
    stars: 1,
    categories: ['ambientale', 'storico'],
    lat: 50.7744,
    lon: 15.7547,
    description: {
      presentation:
        'Situata proprio nel cuore cittadino di Karpacz lungo la strada principale Konstytucji 3 Maja, la Diga sul fiume Łomnica (Zapora na Łomnicy) unisce utilità ingegneristica e gradevole passeggiata panoramica lungo il bacino artificiale. Costruita in massicci blocchi di granito grigio slesiano sormontati da un coronamento pedonale lungo oltre cento metri, la diga trattiene le acque limpide del torrente montano formando un piccolo lago specchiante i fianchi boscosi della valle. Il camminamento sommitale con balaustra in pietra funge oggi da celebre ponte-passeggiata panoramico che collega il centro commerciale alle pendici orientali, animato tutto l’anno da residenti, famiglie e fotografi. Quando il livello dell’acqua è alto, il salto attraverso gli sfioratori genera una larga cascata regolare dal suono costante e rilassante lungo tutto il versante a valle.',
      historicalContext:
        'Come la gemella superiore della Cascata Wild, la grande diga centrale di Karpacz nacque in risposta diretta alla catastrofica inondazione del luglio 1897, quando la piena della Łomnica travolse case e infrastrutture lungo il fondovalle fino a Jelenia Góra. Progettata dagli ingegneri idraulici del governo prussiano ed eretta tra il 1910 e il 1915 con solidissima muratura granitica a gravità, riuscì a domare in modo duraturo le portate di piena primaverili ed estive. Il sistema si rivelò efficace anche durante la storica "Alluvione del Millennio" del luglio 1997, proteggendo i quartieri sottostanti mentre offriva già da decenni un suggestivo affaccio turistico nel centro della località alpina.',
      artAndArchitecture:
        'Diga a gravità di inizio Novecento lunga 105 metri e alta circa 7 metri, costruita in conci squadrati di granito locale e corredata di passeggiata pedonale sommitale.',
      visitExperience:
        'Passeggiata pianeggiante brevissima e piacevole a qualunque ora del giorno, molto bella al tramonto con i riflessi sull’acqua.'
    },
    highlights: [
      {
        title: 'Passeggiata sul coronamento in granito',
        detail:
          'Il largo camminamento rettilineo sopra gli sfioratori permette di attraversare la valle sospesi sopra lo scroscio delle acque, offrendo belle vedute sulle case in stile sudetico e sui pendii dello Śnieżka.'
      },
      {
        title: 'Sfioratore e bacino lacustre cittadino',
        detail:
          'A monte della diga le acque quiete riflettono gli alberi e ospitano anatre selvatiche; a valle il torrente riprende la sua corsa tra grandi massi arrotondati.'
      }
    ],
    practical: {
      recommendedTime: '15–20 minuti',
      locationAndAccess: 'Al centro di Karpacz lungo Ulica Konstytucji 3 Maja, subito accanto al ponte principale e al vicino Parco delle Fiabe.',
      publicTransport: 'Fermata autobus "Karpacz Zapora" o "Karpacz Centrum" a meno di cento metri.',
      openingHoursNote: 'Camminamento pedonale pubblico sempre aperto tutto l’anno.',
      ticketsNote: 'Accesso gratuito.',
      officialSite: 'https://www.karpacz.pl',
      accessibility: 'Il coronamento della diga è perfettamente pianeggiante, pavimentato e accessibile con passeggini o carrozzine.',
      tips: 'Proseguire dalla diga lungo la passeggiata pedonale di Karpacz fino al vicino Museo dello Sport e del Turismo.',
      practicalSummary:
        'La Diga sul fiume Łomnica è liberamente percorribile a piedi 24 ore su 24 tutto l’anno senza biglietto né barriere architettoniche principali lungo la passerella sommitale. Per informazioni sulle piste e sugli eventi cittadini si rimanda al sito ufficiale.'
    },
    curiosities: [
      'A differenza dei moderni sbarramenti in cemento armato, l’intera opera fu assemblata a mano da scalpellini esperti utilizzando blocchi di granito estratti nelle cave della valle.',
      'Il tracciato sopra la diga è così popolare tra gli sposi e i visitatori da essersi meritato nel tempo panchine panoramiche e illuminazione serale scenografica.'
    ],
    nearbyPlaceIds: ['karpac-museo-dello-sport-e-del-turismo', 'karpac-cascata-wild', 'karpac-chiesa-wang']
  },
  // ============================================================================
  // SZKLARSKA PORĘBA — 7 LUOGHI (idx 54..60)
  // ============================================================================
  {
    id: 'szklar-cascata-di-kamienczyk',
    cityId: 'szklarska-poreba',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Cascata di Kamieńczyk',
    namePl: 'Wodospad Kamieńczyka',
    zone: 'Szklarska Poręba',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.814,
    lon: 15.4967,
    description: {
      presentation:
        'Con i suoi ventisette metri di caduta libera suddivisi in tre salti successivi dentro una stretta e spettacolare gola rocciosa, la Cascata di Kamieńczyk (Wodospad Kamieńczyka) è la più alta cascata dei Sudeti polacchi e una delle meraviglie naturali più celebri della Bassa Slesia. Posta a ottocentoquarantasei metri di quota sul versante sud-occidentale di Szklarska Poręba, lungo il tracciato diretto verso il Monte Szrenica, precipita nella profonda Forra di Kamieńczyk (Wąwóz Kamieńczyka), un canyon di granito lungo circa cento metri dalle pareti verticali alte fin oltre venti metri e larghe talvolta appena quattro. Dietro il velo d’acqua centrale si apre inoltre una piccola grotta naturale scavata parzialmente dall’uomo chiamata Złota Jama ("Grotta d’Oro"), mentre una passerella metallica protetta con vista frontale consente di scendere fino al fondo dell’abisso umido e fragoroso indossando il caschetto protettivo fornito all’ingresso.',
      historicalContext:
        'Già nel Medioevo i misteriosi cercatori di minerali e pietre preziose noti come "Valloni" frequentavano questa gola alla ricerca di ametiste e pegmatiti, lasciando nella roccia dietro il salto d’acqua la cavità detta Złota Jama. Nel corso dell’Ottocento, con la nascita del turismo romantico nei Monti dei Giganti, fu sistemato un primo sentiero con passerelle in legno e un vicino rifugio (l’attuale Schronisko Kamieńczyk) per permettere ai viaggiatori di ammirare il salto. Nel 1959 l’area divenne una enclave protetta del Parco nazionale dei Karkonosze, e più recentemente la gola ha acquisito ulteriore fama internazionale comparendo in alcune scene del film fantasy "Le cronache di Narnia: Il principe Caspian".',
      artAndArchitecture:
        'Monumento geologico scavato in granito varisico dotato di moderne scale e terrazze metalliche di sicurezza all’interno del canyon.',
      visitExperience:
        'Passeggiata forestale moderata di 35 minuti dal parcheggio fino alla terrazza alta, completabile con la discesa emozionante sul fondo della forra.'
    },
    highlights: [
      {
        title: 'Discesa nella Forra di Kamieńczyk (Wąwóz)',
        detail:
          'Con caschetto protettivo fornito dal personale, una scalinata in acciaio scende fino al letto umido del canyon per osservare dal basso i tre balzi impetuosi della cascata tra pareti di granito stillanti muschio.'
      },
      {
        title: 'La Grotta d’Oro (Złota Jama) e le leggende dei Valloni',
        detail:
          'Dietro la tenda d’acqua si intravede la piccola cavità scavata nei secoli passati dai cercatori d’oro e di pietre semipreziose, intorno alla quale nacquero numerosi racconti popolari dei Monti dei Giganti.'
      },
      {
        title: 'Terrazza superiore e rifugio montano',
        detail:
          'Anche per chi preferisce non scendere le scale nella gola, un punto panoramico superiore consente una bella vista dall’alto vicino all’accogliente rifugio e caffè alpino.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore andata e ritorno da Szklarska Poręba',
      locationAndAccess: 'Sul sentiero rosso a circa 2,5 km dal bivio di Szklarska Poręba Górna verso il passo di Jakuszyce (Hala Szrenicka).',
      publicTransport: 'Fermata autobus o stazione ferroviaria Szklarska Poręba Górna a circa 2 km dal bivio d’inizio sentiero.',
      openingHoursNote: 'Il sentiero fino al rifugio superiore è sempre percorribile; la discesa attrezzata nel canyon segue orari diurni con eventuale chiusura con ghiaccio forte. Verificare sul sito ufficiale.',
      ticketsNote: 'Necessario il biglietto d’ingresso al Parco nazionale dei Karkonosze più un biglietto aggiuntivo specifico per scendere nella forra con il caschetto. Verificare sul sito ufficiale.',
      officialSite: 'https://kpnmab.pl',
      accessibility: 'La pista forestale fino al margine superiore è ampia ma sassosa e in salita costante; la discesa nella gola avviene su ripide scale metalliche non adatte a persone con difficoltà motorie.',
      tips: 'Calzare scarpe antiscivolo e giacca impermeabile leggera per gli spruzzi d’acqua sul fondo del canyon, visitando preferibilmente al mattino per evitare code alle scale.',
      practicalSummary:
        'La Cascata di Kamieńczyk è visitabile tutto l’anno tramite il sentiero del parco nazionale, previo acquisto del biglietto d’ingresso al parco e del supplemento per accedere con caschetto alle scale nella gola. In inverno o in presenza di ghiaccio pericoloso la discesa può essere sospesa. Orari aggiornati e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Alcune suggestive sequenze invernali e boschive de "Le cronache di Narnia: Il principe Caspian" (2008) furono girate proprio nei dintorni della Forra di Kamieńczyk.',
      'Il caschetto obbligatorio per scendere sul fondo del canyon non è una precauzione simbolica, poiché il ciclo gelo-disgelo stacca talvolta piccoli frammenti di roccia o ghiaccio dalle pareti.'
    ],
    nearbyPlaceIds: ['szklar-szrenica', 'szklar-cascata-di-szklarka', 'karkonosze-parco']
  },
  {
    id: 'szklar-cascata-di-szklarka',
    cityId: 'szklarska-poreba',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Cascata di Szklarka',
    namePl: 'Wodospad Szklarki',
    zone: 'Szklarska Poręba',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.8269,
    lon: 15.5222,
    description: {
      presentation:
        'Nascosta nella fitta foresta di faggi e abeti della spettacolare Gola di Szklarka, appena fuori dalla strada statale tra Jelenia Góra e Szklarska Poręba, la Cascata di Szklarka (Wodospad Szklarki) è la seconda cascata più alta dei Monti dei Giganti polacchi con un salto elegante di oltre tredici metri. Rispetto alla ripida parete di Kamieńczyk, lo spettacolo offerto dallo Szklarka è più sinuoso e armonioso: le acque limpide del torrente scivolano lungo un piano inclinato granitico restringendosi progressivamente a imbuto e ruotando a spirale prima di tuffarsi in una grande marmitta di erosione circondata da blocchi muschiosi. Sul ciglio della cascata sorge fin dall’Ottocento il grazioso rifugio in legno "Kochanówka", mentre un sentiero comodo e completamente attrezzato, con passerella panoramica accessibile anche alle persone con mobilità ridotta, permette a chiunque di godere di questa meraviglia a dieci minuti a piedi dalla strada.',
      historicalContext:
        'Già celebrata dai viaggiatori romantici e dai poeti della prima metà dell’Ottocento (tra cui Carl Theodor Körner e lo stesso John Quincy Adams), la cascata figurava sulle più antiche stampe illustrative dei Monti dei Giganti. Nel 1868 fu costruito sul lato sinistro un piccolo chiosco di ristoro poi trasformato in albergo alpino ("Kochanówka"), dove gli ospiti potevano assistere all’apertura di una chiusa idraulica temporanea che aumentava artificialmente la portata d’acqua su richiesta. Entrata a far parte di un’enclave del Parco nazionale dei Karkonosze, oggi ospita uno dei migliori percorsi naturalistici accessibili dei Sudeti.',
      artAndArchitecture:
        'Soglia granitica arrotondata nella gola boscosa (Wąwóz Szklarki) dotata di moderne piattaforme panoramiche in acciaio e legno lungo un sentiero livellato.',
      visitExperience:
        'Passeggiata facilissima di quindici minuti su fondo battuto lungo il torrente, ideale per famiglie, anziani e visite rapide tra Jelenia Góra e Szklarska Poręba.'
    },
    highlights: [
      {
        title: 'Salto a spirale di 13,3 metri nella roccia',
        detail:
          'L’acqua incanalata nella gola scivola torcendosi tra le pareti levigate del granito, creando giochi di luce argentea molto fotogenici soprattutto nel pomeriggio o fra il fogliame dorato autunnale.'
      },
      {
        title: 'Sentiero forestale senza barriere',
        detail:
          'Il percorso che collega il parcheggio lungo la strada statale al belvedere frontale è stato recentemente riqualificato con fondo compatto, ponticelli ampi e lieve pendenza adatta a passeggini e carrozzine.'
      },
      {
        title: 'Rifugio storico Kochanówka',
        detail:
          'Appoggiato sulla terrazza rocciosa proprio di fianco al salto superiore, il vecchio chalet alpino in legno permette di prendere una bevanda calda ascoltando il fragore continuo del torrente.'
      }
    ],
    practical: {
      recommendedTime: '30–45 minuti dal parcheggio lungo la statale (1,5–2 ore a piedi dal centro di Szklarska Poręba)',
      locationAndAccess: 'Lungo la strada nazionale DK3 tra Piechowice e Szklarska Poręba, nella gola di Wąwóz Szklarki, con appositi parcheggi vicino all’ingresso del sentiero.',
      publicTransport: 'Autobus locali sulla direttrice Jelenia Góra – Szklarska Poręba con fermata "Wodospad Szklarki".',
      openingHoursNote: 'Il sentiero e il belvedere sono sempre accessibili durante le ore di luce di tutto l’anno.',
      ticketsNote: 'Previsto il normale biglietto d’ingresso dell’enclave del Parco nazionale dei Karkonosze al chiosco sul sentiero. Verificare sul sito ufficiale.',
      officialSite: 'https://kpnmab.pl',
      accessibility: 'Uno dei pochi monumenti naturali del parco con sentiero e piattaforma panoramica studiati appositamente per carrozzine e passeggini.',
      tips: 'Fermarsi lungo il percorso per notare le marmitte d’erosione nel letto granitico del torrente a valle del salto.',
      practicalSummary:
        'La Cascata di Szklarka è accessibile quotidianamente tutto l’anno dietro pagamento del modico biglietto d’ingresso al Parco nazionale dei Karkonosze. Il tracciato dal parcheggio lungo la statale è agevole e privo di scale fino al belvedere panoramico. Gli orari della biglietteria e del rifugio Kochanówka vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A differenza di molte alte cascate di montagna, lo Szklarka scende nella fascia forestale di latifoglie, offrendo in ottobre colori autunnali tra i più ricchi della Bassa Slesia.',
      'Nell’Ottocento esisteva davvero una piccola diga di legno a monte che il locandiere sollevava dietro pagamento di una mancia per rendere la cascata più imponente al passaggio dei signori in carrozza.'
    ],
    nearbyPlaceIds: ['szklar-cascata-di-kamienczyk', 'karkonosze-parco', 'szklar-museo-mineralogico']
  },
  {
    id: 'szklar-szrenica',
    cityId: 'szklarska-poreba',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Szrenica',
    namePl: 'Szrenica',
    zone: 'Szklarska Poręba',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.7916,
    lon: 15.5137,
    description: {
      presentation:
        'Con la sua sagoma massiccia e le caratteristiche rocce sommitali di granito simili a rovine fortificate, il Monte Szrenica (1.362 metri) sovrasta l’intero anfiteatro di Szklarska Poręba segnando il pilastro occidentale dei Monti dei Giganti polacchi. Grazie alla comoda seggiovia biposto in due tronchi che sale direttamente dal margine del paese (Ski Arena Szrenica), la sua cresta costituisce l’accesso più rapido alle spettacolari praterie subalpine e ai grandi circhi glaciali della parte ovest del massiccio. Proprio sulla sommità rocciosa sorge il grande Rifugio Szrenica, circondato da ampi affioramenti di blocchi di granito (Końskie Łby e Trzy Świnki) modellati dall’erosione e da rigogliosi tappeti di pino mugo. In inverno la montagna si trasforma nel più noto comprensorio sciistico della Bassa Slesia occidentale, mentre dalla primavera all’autunno regala un orizzonte magnifico sui Monti Iser e sulle creste verso Śnieżne Kotły.',
      historicalContext:
        'Il nome polacco Szrenica, così come il tedesco Reifträger ("Portatore di brina"), nasce dall’abbondante galaverna ghiacciata che avvolge la vetta per lunghi mesi tra l’autunno e la tarda primavera. Le ascensioni documentate iniziarono con i cercatori di minerali seicenteschi e proseguirono nell’Ottocento con l’apertura del primo sentiero turistico; nel 1922 fu edificato l’ampio rifugio sommitale in stile montano slesiano, ricostruito dopo un grave incendio nel 1968. Nel 1962 venne inaugurata la celebre seggiovia da Szklarska Poręba, prima grande funivia turistica del versante polacco occidentale, permettendo un rapido collegamento diretto con l’alta cresta di confine polacco-ceca.',
      artAndArchitecture:
        'Massiccio granitico caratterizzato da spettacolari torri di disgregazione rocciosa (skałki), dotato del grande rifugio sommitale storico e degli impianti di risalita della valle.',
      visitExperience:
        'Salita comoda con la seggiovia per poi passeggiare in piano sull’altopiano verso Trzy Świnki, Twarożnik e i grandiosi Śnieżne Kotły.'
    },
    highlights: [
      {
        title: 'Affioramenti granitici di Końskie Łby e Trzy Świnki',
        detail:
          'Appena sotto la cima e lungo il vicino altopiano di Hala Szrenicka emergono pile monumentali di blocchi granitici arrotondati, modellate per milioni di anni dal gelo e dal vento in profili fantastici.'
      },
      {
        title: 'Seggiovia Szklarska Poręba – Szrenica',
        detail:
          'Divisa in due tronchi con stazione intermedia a Hala Szrenicka, la seggiovia supera oltre seicento metri di dislivello in circa mezz’ora offrendo viste aeree sulle foreste in rigenerazione dei Sudeti.'
      },
      {
        title: 'Punto di partenza verso i Circhi Glaciali (Śnieżne Kotły)',
        detail:
          'Dalla terrazza panoramica presso il rifugio parte la comoda dorsale in quota (sentiero rosso) che raggiunge i precipizi di Śnieżne Kotły in circa cinquanta minuti di cammino quasi pianeggiante.'
      }
    ],
    practical: {
      recommendedTime: '3–4 ore (con salita in seggiovia e breve passeggiata in cresta); 5–6 ore per l’ascesa a piedi da Szklarska Poręba',
      locationAndAccess: 'Partenza degli impianti e dei sentieri da Via Turystyczna 25B sul limite meridionale di Szklarska Poręba.',
      publicTransport: 'Dalla stazione ferroviaria Szklarska Poręba Górna circa 20 minuti a piedi attraverso il centro o taxi locali.',
      openingHoursNote: 'Sentieri sempre accessibili salvo allerte invernali; la seggiovia osserva soste di manutenzione primaverile/autunnale e si ferma in caso di forte vento. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto per la seggiovia (sola andata o A/R) più l’ingresso obbligatorio al Parco nazionale dei Karkonosze. Verificare sul sito ufficiale.',
      officialSite: 'https://szrenica.pl',
      accessibility: 'Il percorso escursionistico in vetta è pietroso e non adatto a carrozzine; l’uso della seggiovia richiede agilità autonoma nella salita e discesa dal seggiolino in movimento.',
      tips: 'Controllare prima di salire la velocità del vento sul sito della funivia, poiché in giornate ventose il secondo tronco verso la vetta può fermarsi.',
      practicalSummary:
        'La vetta dello Szrenica è raggiungibile tutto l’anno a piedi lungo i sentieri del parco o mediante la seggiovia da Szklarska Poręba, soggetta a fermi tecnici stagionali e limitazioni per vento forte. Oltre al biglietto dell’impianto è dovuto l’ingresso al Parco nazionale dei Karkonosze. Orari delle corse e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Proprio presso la vetta è posizionata una stazione meteorologica automatica dell’Università di Breslavia che monitora le straordinarie formazioni di brina orizzontale sui pini mughi.',
      'La pista di discesa sciistica "Lolobrygida" che scende dallo Szrenica verso Szklarska Poręba è una delle più lunghe della Polonia con oltre quattro chilometri continui di tracciato.'
    ],
    nearbyPlaceIds: ['szklar-circhi-glaciali', 'szklar-cascata-di-kamienczyk', 'karkonosze-parco']
  },
  {
    id: 'szklar-rocce-dei-pellegrini',
    cityId: 'szklarska-poreba',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Rocce dei Pellegrini',
    namePl: 'Pielgrzymy',
    zone: 'Szklarska Poręba',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.7611,
    lon: 15.6914,
    description: {
      presentation:
        'Sospese a 1.204 metri di altitudine sul margine nord-orientale del crinale dei Monti dei Giganti — sul versante che guarda verso Karpacz e la Valle di Jelenia Góra —, le Rocce dei Pellegrini (Pielgrzymy) formano uno dei gruppi megalitici granitici più maestosi e fotografati di tutti i Sudeti. Questo imponente complesso è composto da tre gigantesche torri di granito separate, la più alta delle quali svetta fino a venticinque metri d’altezza sopra il manto basso dei pini mughi, mostrando fitte fessure orizzontali e verticali scolpite dall’erosione che conferiscono alle masse di pietra le sembianze di un’antica rocca rocciosa o di figure incappucciate in cammino verso la cresta. Dal terrazzo naturale alla loro base si apre un panorama grandioso che abbraccia la conca di Jelenia Góra, il Lago Sosnówka e i boschi del versante settentrionale, lungo il classico percorso giallo escursionistico che collega Polana ai grandi sassi di Słonecznik e ai circhi glaciali.',
      historicalContext:
        'Come molte torri naturali dei Karkonosze, le Pielgrzymy devono il nome tedesco Dreisteine ("Tre Pietre") e quello polacco Pielgrzymy alle leggende ottocentesche che vedevano nei tre torrioni tre pellegrini pietrificati per superbia lungo il cammino verso la cima. Dal punto di vista scientifico la formazione testimonia invece l’erosione differenziata del batolite granitico dei Karkonosze, formato oltre trecento milioni di anni fa nel Carbonifero e messo a nudo negli ultimi milioni di anni dal dilavamento degli strati più teneri. Proprio intorno a queste rocce i naturalisti della prima metà del Novecento avviarono i primi censimenti delle "marmitte dei giganti" (kociołki wietrzeniowe) scavate sulla loro sommità dalla pioggia e dal gelo.',
      artAndArchitecture:
        'Architettura naturale in granito porfiroide dei Karkonosze suddivisa in tre bastioni isolati con spettacolari piani di frattura a materassi sovrapposti.',
      visitExperience:
        'Tappa escursionistica molto appagante lungo i sentieri di media-alta quota, spesso abbinata al passaggio per la Chiesa Wang e per il lago Mały Staw.'
    },
    highlights: [
      {
        title: 'I tre torrioni granitici di 25 metri',
        detail:
          'Le tre torri principali (orientale, centrale e occidentale) mostrano strati sovrapposti di granito rosato che cambiano tonalità al sole radente dell’alba e del tramonto, offrendo scorci di forte suggestione geologica.'
      },
      {
        title: 'Marmitte di erosione (kociołki wietrzeniowe)',
        detail:
          'Sulle superfici superiori delle masse granitiche si sono formate nel tempo conche circolari regolari chiamate un tempo "altari pagani", ma dovute in realtà al lento ristagno d’acqua acidula e al gelo.'
      },
      {
        title: 'Collegamento panoramico con Słonecznik',
        detail:
          'Proseguendo in salita lungo il sentiero giallo per circa trentacinque minuti oltre le Pielgrzymy si raggiunge l’altra celebre torre naturale di Słonecznik, a strapiombo sopra il circo glaciale del Wielki Staw.'
      }
    ],
    practical: {
      recommendedTime: '3–4 ore andata e ritorno da Karpacz Górny (Chiesa Wang / Polana) oppure tappa intermedia sulle traversate lungo l’altopiano da Szklarska Poręba',
      locationAndAccess: 'Situate lungo il sentiero escursionistico giallo a circa 45 minuti di salita dalla radura di Polana sopra Karpacz, all’interno del Parco nazionale dei Karkonosze.',
      publicTransport: 'Autobus per Karpacz Górny (Wang) o Szklarska Poręba con prosecuzione a piedi sui sentieri segnalati.',
      openingHoursNote: 'Sentiero escursionistico aperto tutto l’anno (verificare eventuali chiusure primaverili per tutela faunistica locale intorno alle rupi). Verificare sul sito ufficiale.',
      ticketsNote: 'Necessario il biglietto giornaliero d’ingresso al Parco nazionale dei Karkonosze. Verificare sul sito ufficiale.',
      officialSite: 'https://kpnmab.pl',
      accessibility: 'Sentiero di montagna su lastre granitiche e gradini in pietra in salita costante; non accessibile a passeggini e carrozzine.',
      tips: 'Non arrampicarsi sulle rocce protette e non scendere oltre i nastri di delimitazione del parco nazionale per proteggere i licheni alpini e l’avifauna.',
      practicalSummary:
        'Le Rocce dei Pellegrini sono accessibili tutto l’anno percorrendo i sentieri segnalati del Parco nazionale dei Karkonosze con normale biglietto del parco. L’itinerario presenta fondo pietroso e pendenze montane inadatte alla mobilità ridotta; eventuali divieti stagionali di avvicinamento vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A causa delle curiose cavità sferiche scavate nella roccia in cima alle torri, i romantici ottocenteschi credevano fossero calderoni sacrificali celtici o slavi usati da antichi sacerdoti della montagna.',
      'Le pareti di granito rosato ospitano rarissime comunità di licheni crostosi gialli e neri sopravvissuti grazie all’isolamento delle alte quote.'
    ],
    nearbyPlaceIds: ['karkonosze-parco', 'karpac-chiesa-wang', 'szklar-circhi-glaciali']
  },
  {
    id: 'szklar-circhi-glaciali',
    cityId: 'szklarska-poreba',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Circhi glaciali',
    namePl: 'Śnieżne Kotły',
    zone: 'Szklarska Poręba',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.7789,
    lon: 15.5608,
    description: {
      presentation:
        'Tra le vette dello Szrenica e di Wielki Szyszak, sul margine sommitale della dorsale sopra Szklarska Poręba e Jagniątków, si apre lo spettacolo geologico forse più grandioso e drammatico di tutti i Monti dei Giganti: i due circhi gemelli di Śnieżne Kotły ("Caldaie della Neve"). Scolpiti dai ghiacciai durante le ultime ere glaciali, il Grande Circo (Wielki Kocioł) e il Piccolo Circo (Mały Kocioł) formano un doppio anfiteatro verticale dal precipizio alto fino a duecento metri sul vuoto, sormontato a 1.490 metri di quota dall’edificio turrito in pietra dell’ex rifugio trasformato in stazione di ripetizione radiotelevisiva. Affacciandosi dai belvedere protetti sull’orlo del baratro si ammirano sul fondo minuscoli laghetti morenici, lingue di neve che spesso resistono fino a luglio inoltrato e un raro filone di basalto vulcanico che ospita una flora alpina relitta unica nel massiccio granitico.',
      historicalContext:
        'L’ampia depressione scavata dai ghiacciai quaternari affascinò i viaggiatori europei sin dal Settecento: già nel 1800 John Quincy Adams — futuro presidente degli Stati Uniti — visitò i circhi durante il suo soggiorno slesiano annotandone con ammirazione la maestosità selvaggia nei suoi diari. Nel 1837 sorse sull’orlo superiore un primo rifugio alpino poi ampliato nel 1897 nell’imponente castelletto in granito con torretta panoramica (Schneegrubenbaude), aperto agli ospiti fino al secondo dopoguerra. Nel 1960 l’edificio fu convertito in ripetitore radiotelevisivo ad alta quota (RTON Śnieżne Kotły) per servire tutta la Bassa Slesia; oggi la zona sottostante è riserva integrale del parco nazionale.',
      artAndArchitecture:
        'Doppia conca glaciale a pareti verticali di granito intagliate da un raro filone basaltico, coronata in vetta dall’architettura turrita dell’ex rifugio alpino ottocentesco.',
      visitExperience:
        'Panorama alpino vertiginoso raggiungibile in circa un’ora di cammino relativamente dolce lungo la cresta a partire dall’arrivo della seggiovia sullo Szrenica.'
    },
    highlights: [
      {
        title: 'Belvedere sul precipizio del Grande e Piccolo Circo',
        detail:
          'Due balconate in pietra con parapetti di sicurezza lungo il sentiero rosso offrono una visione a picco di duecento metri sui laghetti morenici e sulle ripide guglie granitiche dette "Czarcia Ambona" (Pulpito del Diavolo).'
      },
      {
        title: 'Filone basaltico e oasi botanica artico-alpina',
        detail:
          'Nel cuore della parete verticale di granito affiora un antico dicco di basalto terziario più ricco di minerali alcalini, sul quale prospera la rarissima Sassifraga delle nevi (Saxifraga nivalis), relitto dell’epoca glaciale assente altrove nei Sudeti.'
      },
      {
        title: 'Castelletto del Ripetitore sul crinale',
        detail:
          'L’edificio in pietra del 1897 con alta torre circolare segna in modo inconfondibile l’orizzonte di cresta e compare da decine di chilometri di distanza nei giorni limpidi dalla conca di Jelenia Góra.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3 ore da Szrenica andata e ritorno (5–6 ore partendo dal fondovalle a piedi)',
      locationAndAccess: 'Sul sentiero rosso sommitale (Główny Szlak Sudecki) a circa 3,5 km a est del Monte Szrenica.',
      publicTransport: 'Seggiovia fino a Szrenica da Szklarska Poręba o autobus fino a Jagniątków / Michałkowice per i sentieri dal basso.',
      openingHoursNote: 'Cresta aperta tutto l’anno (il sentiero sul fondo della gola verde inferiore è invece spesso chiuso in inverno per valanghe); l’edificio trasmettitore è chiuso al pubblico. Verificare sul sito ufficiale.',
      ticketsNote: 'Previsto il normale biglietto d’ingresso al Parco nazionale dei Karkonosze. Verificare sul sito ufficiale.',
      officialSite: 'https://kpnmab.pl',
      accessibility: 'Il percorso di cresta è pietroso, esposto al vento e privo di accessibilità per sedie a rotelle.',
      tips: 'In giornate nuvolose evitare di sporgersi oltre le staccionate di legno e fare scorta d’acqua prima di lasciare Szrenica perché l’ex rifugio sull’orlo non svolge più servizio pubblico.',
      practicalSummary:
        'I belvedere superiori di Śnieżne Kotły sono accessibili lungo i sentieri del Parco nazionale dei Karkonosze previo regolare biglietto del parco, mentre l’edificio di cresta è una stazione tecnica non visitabile. Le condizioni meteo in quota cambiano molto rapidamente; aperture dei sentieri invernali e allerte vanno verificate sul sito ufficiale.'
    },
    curiosities: [
      'Il piccolo nevaio che si accumula nell’ombra profonda del Grande Circo può resistere sul fondo della conca persino nei mesi di luglio e agosto.',
      'Nel 1944 la stazione sulla vetta fu usata sperimentalmente per test di comunicazioni radar ad alta frequenza sulla linea fra Berlino e la Slesia.'
    ],
    nearbyPlaceIds: ['szklar-szrenica', 'karkonosze-parco', 'szklar-rocce-dei-pellegrini']
  },
  {
    id: 'szklar-museo-mineralogico',
    cityId: 'szklarska-poreba',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Museo Mineralogico',
    namePl: 'Muzeum Mineralogiczne',
    zone: 'Szklarska Poręba',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 50.8269,
    lon: 15.5222,
    description: {
      presentation:
        'Situato lungo la via Kilińskiego all’ingresso di Szklarska Poręba, il Museo Mineralogico (Muzeum Mineralogiczne) raccoglie una sorprendente collezione privata di quasi tremila esemplari di minerali, cristalli, rocce e fossili provenienti sia dai giacimenti storici dei Monti dei Giganti e dei Monti Iser sia dai grandi siti minerari del mondo. La zona intorno alla città è nota sin dal Medioevo per la ricchezza del sottosuolo, e tra le vetrine brillano ametiste violacee, cristalli di quarzo fumé di enormi dimensioni, tormaline, fluoriti colorate, piriti e rari campioni di agata slesiana. A catturare l’attenzione dei visitatori di ogni età sono inoltre la grande sala dedicata ai fossili preistorici, con uno scheletro ricostruito di dinosauro e impronte autentiche, la collezione di meteoriti autentici caduti sulla Terra e la sezione sugli incredibili tronchi fossili della vicina Foresta Pietrificata di Dąbrowa.',
      historicalContext:
        'Il museo fu fondato nel 1992 per iniziativa della famiglia Sokołowski, appassionati geologi e collezionisti locali che trasformarono quarant’anni di ricerche sul campo nei Sudeti in un’esposizione aperta al pubblico. L’istituzione riprende idealmente la plurisecolare tradizione dei "Valloni" (Walończycy), i cercatori itineranti medievali arrivati nell’Europa centrale forse dalle terre romanze o alpine per estrarre quarzo, oro alluvionale, granati e pietre dure destinate alle corti europee. Oggi la struttura affianca alle sale interne un curato giardino esterno popolato da grandi modelli naturalistici di dinosauri e massi minerali grezzi, diventando una meta classica per le famiglie in visita nella località montana.',
      artAndArchitecture:
        'Edificio museale moderno con ampie vetrine retroilluminate dedicate alla lucentezza naturale dei cristalli, corredato da giardino geologico tematico.',
      visitExperience:
        'Visita rapida ma densa di meraviglia visiva, ideale come pausa educativa nelle ore pomeridiane o con tempo incerto.'
    },
    highlights: [
      {
        title: 'Cristalli dei Sudeti, quarzi fumé e ametiste',
        detail:
          'Numerose teche illustrano la straordinaria varietà mineralogica del sottosuolo fra Szklarska Poręba e i Monti Kaczawskie, con geodi di ametista e grandi punte trasparenti di cristallo di rocca.'
      },
      {
        title: 'Foresta di alberi pietrificati e meteoriti',
        detail:
          'All’esterno e in sala sono esposti autentici tronchi d’albero fossilizzati in silice risalenti a quasi trecento milioni di anni fa, accanto a frammenti certificati di meteoriti ferrosi e rocciosi provenienti dal Marocco e dall’Argentina.'
      },
      {
        title: 'Collezione di fossili e Parco giurassico esterno',
        detail:
          'Ammoniti gigantesche, trilobiti e modelli a grandezza naturale di dinosauri nel giardino adiacente appassionano soprattutto i visitatori più giovani.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Via Jana Kilińskiego 20 a Szklarska Poręba, lungo la strada d’accesso orientale provenendo da Jelenia Góra.',
      publicTransport: 'Fermata autobus "Szklarska Poręba Górna" o "Huta" entro 10–15 minuti a piedi.',
      openingHoursNote: 'Aperto solitamente tutto l’anno con orari ridotti in bassa stagione e chiusura in alcune festività principali. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso con riduzioni per ragazzi e famiglie; annesso negozio di minerali autentici. Verificare sul sito ufficiale.',
      officialSite: 'https://www.muzeummineralogiczne.pl',
      accessibility: 'Le sale interne principali presentano passaggi abbastanza comodi ma il giardino esterno su più livelli e qualche scala limitano parzialmente l’accesso in carrozzina.',
      tips: 'Chiedere alla cassa della sala della leggendaria storia dei cercatori "Valloni" nei Monti dei Giganti e completare la visita al vicino Museo della Terra Juna.',
      practicalSummary:
        'Il Museo Mineralogico apre generalmente tutti i giorni dalla mattina al pomeriggio, con variazioni stagionali tra alta e bassa stagione. Le tariffe d’ingresso e la conferma delle aperture nei giorni festivi o infrasettimanali autunnali vanno verificati sul sito ufficiale. Parcheggio dedicato davanti alla struttura.'
    },
    curiosities: [
      'Uno dei campioni più ammirati della collezione è una grande lastra lucida proveniente da tronchi fossili di Dadoxylon ritrovati presso Jelenia Góra, dove la materia vegetale è stata sostituita molecola per molecola da quarzo e calcedonio.',
      'I cercatori medievali dei Sudeti lasciavano misteriosi segni incisi sulle rocce lungo i torrenti — martelli, soli e mani indicatrici — tuttora studiati dagli storici.'
    ],
    nearbyPlaceIds: ['szklar-museo-della-terra', 'szklar-cascata-di-szklarka', 'szklar-cascata-di-kamienczyk']
  },
  {
    id: 'szklar-museo-della-terra',
    cityId: 'szklarska-poreba',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Museo della Terra',
    namePl: 'Muzeum Ziemi',
    zone: 'Szklarska Poręba',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 50.8269,
    lon: 15.5222,
    description: {
      presentation:
        'Conosciuto localmente come Muzeum Ziemi JUNA — dal nome della storica confraternita dei cercatori di minerali —, il Museo della Terra di Szklarska Poręba è ospitato in un antico albergo montano in stile sudetico immerso tra i boschi nella zona di Szklarska Poręba Dolna. Il percorso museale unisce geologia, storia estrattiva e folklore leggendario dei Monti Iser e dei Karkonosze, mostrando oltre mille e cinquecento spettacolari minerali e pietre preziose raccolte in Polonia e all’estero, tra cui spicca la camera buia dei minerali fluorescenti che si accendono di colori irreali sotto i raggi ultravioletti. Oltre alle sale geologiche, una sezione molto suggestiva rievoca la vita e gli strumenti originali degli antichi cercatori medievali "Valloni" (Walończycy), mentre nel cortile attrezzato i bambini e gli appassionati possono provare a lavare sabbie alluvionali alla ricerca di piccole pietre dure e pagliuzze dorate.',
      historicalContext:
        'L’edificio sorge su un luogo storico legato al turismo alpino ottocentesco: la vecchia locanda "Chata pod Jelenią" lungo l’antica via mercantile e delle vetrerie della valle del fiume Kamienna. Dopo l’istituzione della moderna Confraternita Vallona (Sudeckie Bractwo Walońskie) da parte del ricercatore Juliusz Naumowicz alla fine degli anni Novanta, lo spazio è stato trasformato nella sede ufficiale dell’ordine culturale e nel Museo della Terra JUNA. L’iniziativa ha recuperato con rigore divulgativo l’epopea delle prime miniere di pirite, stagno e quarzo attorno a Szklarska Poręba, attività fondamentali fin dal XIV secolo per alimentare le famose vetrerie cristalline dei Monti dei Giganti.',
      artAndArchitecture:
        'Chalet montano storico sudetico caratterizzato da rivestimenti in legno, sala delle esposizioni fluorescenti e laboratorio minerario dimostrativo all’aperto.',
      visitExperience:
        'Atmosfera raccolta e leggermente misteriosa, molto coinvolgente soprattutto grazie alle spiegazioni appassionate sui minerali luminosi e sul passato vetrario e minerario.'
    },
    highlights: [
      {
        title: 'Sala dei minerali fluorescenti ai raggi UV',
        detail:
          'In una stanza completamente oscurata, campioni apparentemente grigi di calcite, willemite e fluorite rivelano improvvisamente intense luminescenze verdi, rosse, blu e arancioni sotto le lampade ultraviolette.'
      },
      {
        title: 'Sezione storica della Confraternita Vallona e del vetro',
        detail:
          'Strumenti antichi da minatore, crogioli, mappe medievali cifrate e blocchi di cristallo grezzo illustrano il rapporto stretto tra le cave di quarzo locale e la secolare arte vetraria di Szklarska Poręba.'
      },
      {
        title: 'Laboratorio di ricerca delle pietre nel torrente',
        detail:
          'All’esterno i visitatori trovano canali d’acqua e setacci per sperimentare in prima persona la tecnica storica di ricerca delle pietre semipreziose.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Via Jeleniogórska 9 a Szklarska Poręba Dolna, non lontano dalla celebre Curva della Morte (Zakręt Śmierci) e dall’accesso stradale orientale.',
      publicTransport: 'Fermate autobus extraurbani tra Piechowice e Szklarska Poręba lungo Ulica Jeleniogórska.',
      openingHoursNote: 'Aperto solitamente tutti i giorni o da martedì a domenica secondo la stagione turistica. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso economico con sconti per famiglie e bambini. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumziemi-juna.pl',
      accessibility: 'Il piano terra e l’area cortile sono abbastanza agevoli; alcuni ambienti interni della casa tradizionale presentano soglie e dislivelli.',
      tips: 'Abbinare la visita a una breve sosta sulla panoramica Curva della Morte (Zakręt Śmierci) a pochi minuti di strada verso Świeradów-Zdrój.',
      practicalSummary:
        'Il Museo della Terra JUNA è aperto con cadenza quotidiana nella stagione estiva e invernale, mentre in primavera e autunno gli orari infrasettimanali possono essere ridotti. Tariffe, aperture festive e laboratori didattici per famiglie vanno verificati sul sito ufficiale. Parcheggio libero lungo il cortile adiacente.'
    },
    curiosities: [
      'Il nome storico di Szklarska Poręba significa letteralmente "Taglio del Bosco dei Vetrai", poiché le antiche fornaci consumavano immense quantità di legno di faggio e abete per fondere il quarzo locale in cristallo.',
      'La Confraternita Vallona di JUNA organizza ogni anno suggestive cerimonie di iniziazione notturna con fiaccole fra le rocce dei Monti Iser.'
    ],
    nearbyPlaceIds: ['szklar-museo-mineralogico', 'szklar-cascata-di-szklarka', 'szklar-cascata-di-kamienczyk']
  }
];
