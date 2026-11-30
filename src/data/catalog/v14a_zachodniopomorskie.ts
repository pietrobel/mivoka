import { Place } from '../../types/guide';

export const PLACES_V14A: Place[] = [
  // ============================================================================
  // ZACHODNIOPOMORSKIE (POMERANIA OCCIDENTALE) — PARTE 1: STETTINO, ŚWINOUJŚCIE, MIĘDZYZDROJE, WOLIN (10 luoghi)
  // ============================================================================
  {
    id: 'stettino-castello-filarmonica',
    cityId: 'stettino',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Stettino: Castello dei duchi di Pomerania',
    namePl: 'Zamek Książąt Pomorskich',
    zone: 'Centro Storico e Lungofiume dell’Oder a Stettino',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 53.4262,
    lon: 14.5604,
    description: {
      presentation:
        'Eretto sulla collina affacciata direttamente sulle ampie acque dell’Oder (Odra) nel cuore di Stettino, il candido Castello dei Duchi di Pomerania (Zamek Książąt Pomorskich) custodisce la memoria dinastica dei Grifoni (Gryfici), che governarono il Ducato di Pomerania fino alla metà del Seicento intrecciando legami strettissimi con l’Impero, la Polonia e la Scandinavia. Dietro le alte ali intonacate di bianco e coronate da frontoni rinascimentali ricurvi si aprono due suggestivi cortili collegati — il Grande Cortile e il Cortile della Zecca — sui quali si affaccia la Torre delle Campane con uno splendido orologio astronomico seicentesco dotato di volto solare e sfere lunari dorate. Gravemente danneggiato nei bombardamenti del 1944 e pazientemente restituito al suo aspetto rinascimentale cinquecentesco nel dopoguerra, ospita oggi il principale centro culturale cittadino, sale da concerto, le tombe storiche dei duchi nella cripta della cappella e una torre panoramica aperta sul porto fluviale.',
      historicalContext:
        'Sorto a partire dal 1346 per volontà del duca Barnim III sulle vestigia dell’antico insediamento slavo fortificato e trasformato attorno al 1573–1582 dal duca Giovanni Federico in una splendida residenza rinascimentale di gusto italiano su progetto del maestro Antonio Guglielmi e della bottega di Wilhelm Zachariasz, accolse fino al 1637 (morte dell’ultimo duca Bogislao XIV) la corte pomerana. Passato poi alla Svezia e dal 1720 alla Prussia come sede militare e amministrativa (nel castello nacque tra l’altro la principessa Sofia Federica, futura zarina Caterina II di Russia, secondo fonti legate alla guarnigione cittadina dell’epoca), fu ricostruito tra il 1958 e il 1980.',
      artAndArchitecture:
        'Residenza ducale rinascimentale a cinque ali attorno a due cortili (Duży Dziedziniec e Dziedziniec Menniczy), con orologio astronomico barocco del 1693, portali scolpiti, logge cinquecentesche e cappella ducale.',
      visitExperience:
        'Passeggiata nei cortili bianchi pieni di luce, visita alle mostre storiche sui Duchi di Pomerania e alla cripta con i sarcofagi rinascimentali, fino alla vista dall’alto della Torre delle Campane sui ponti dell’Oder.'
    },
    highlights: [
      {
        title: 'Grande Cortile Rinascimentale e Orologio Astronomico del 1693',
        detail:
          'Sul fronte della Torre delle Campane spicca il celebre orologio decorato da un grande volto dorato dai tratti curiosi i cui occhi si muovono al ritmo dei secondi sotto i segni zodiacali.'
      },
      {
        title: 'Cripta Ducale dei Grifoni e Mostre Storiche del Castello',
        detail:
          'Le sale espositive e l’antica cappella ospitano i ricchi sarcofagi metallici rinascimentali e barocchi di sei membri della dinastia dei Grifoni accanto a ritratti e mappe storiche della Pomerania.'
      },
      {
        title: 'Torre delle Campane (Wieża Dzwonów) e Pendolo di Foucault',
        detail:
          'Salendo sulla torre panoramica (dove è esposto un pendolo di Foucault che dimostra la rotazione terrestre) si domina la foce dell’Oder, i cantieri navali e l’iconico profilo bianco della vicina Filarmonica.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Korsarzy 34, sullo sperone sopraelevato subito sopra la riva sinistra dell’Oder nel centro di Stettino.',
      publicTransport: '15–20 minuti a piedi dalla stazione ferroviaria centrale Szczecin Główny lungo il lungofiume oppure tram fino a Wyszyńskiego / Plac Żołnierza Polskiego.',
      openingHoursNote: 'I cortili esterni aprono quotidianamente dalla mattina fino a sera; le sale espositive museali e la torre panoramica seguono orari stagionali con chiusura di norma il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso ai cortili del castello gratuito; biglietti contenuti per le sale espositive interne, la cripta ducale e la torre panoramica. Verificare sul sito ufficiale.',
      officialSite: 'https://zamek.szczecin.pl',
      accessibility: 'I grandi cortili lastricati sono piani e accessibili; le sezioni superiori storiche e la torre delle campane richiedono scale.',
      tips: 'Proseguire direttamente a piedi dai cortili del castello verso nord lungo i giardini in cinque minuti per trovarsi subito davanti alla moderna Filarmonica e ai terrazzamenti ottocenteschi dei Wały Chrobrego.',
      practicalSummary:
        'Il Castello dei Duchi di Pomerania si raggiunge in quindici minuti a piedi o in tram dalla stazione Szczecin Główny. I cortili sono gratuiti tutto l’anno; per visitare le sale ducali e salire sulla torre panoramica verificare orari e tariffe sul sito ufficiale.'
    },
    curiosities: [
      'A Stettino nacque nel 1729 Sofia Federica Augusta di Anhalt-Zerbst — mentre suo padre era comandante della guarnigione cittadina — che sedici anni dopo sarebbe diventata l’imperatrice Caterina II la Grande di Russia.',
      'La leggenda popolare narra che la strega Sydonia von Borcke, giustiziata a Stettino nel 1620 con l’accusa di aver maledetto i duchi, provocò l’estinzione della dinastia dei Grifoni appena diciassette anni dopo.'
    ],
    nearbyPlaceIds: ['stettino-filarmonica', 'stettino-waly-chrobrego', 'stettino-cattedrale-di-san-giacomo']
  },
  {
    id: 'stettino-cattedrale-di-san-giacomo',
    cityId: 'stettino',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Stettino: Cattedrale di San Giacomo',
    namePl: 'Katedra św. Jakuba',
    zone: 'Centro Storico e Lungofiume dell’Oder a Stettino',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso'],
    lat: 53.4248,
    lon: 14.5553,
    description: {
      presentation:
        'A pochi isolati a sud-ovest dal Castello Ducale, la Basilica Arcicattedrale di San Giacomo Apostolo (Bazylika Archikatedralna św. Jakuba) domina l’intero orizzonte di Stettino con la sua altissima guglia ramata alta centodieci metri, tra le torri ecclesiastiche più elevate della Polonia. Eretta come sontuosa chiesa a sala tardo-gotica in mattoni rossi dai ricchi mercanti e dalle corporazioni cittadine di Stettino, colpisce per la maestosità imponente delle sue pareti esterne scandite da grandi finestroni ogivali e da cappelle laterali riccamente modanate. Sebbene gravemente sventrata dai bombardamenti alleati del 1944, la lunga ricostruzione ha restituito l’arioso respiro verticale delle tre navate interne, completate negli ultimi anni da grandi vetrate contemporanee, dall’imponente organo principale e da un ascensore moderno interno alla torre che conduce direttamente a una terrazza panoramica vetratata sopra la città e i bracci del porto.',
      historicalContext:
        'Fondata nel 1187 su impulso del nobile Beringer di Bamberga sul sito della cristianizzazione di San Ottone, la chiesa crebbe attraverso successivi ampliamenti gotici dal XIII al XV secolo (diretti tra gli altri dal celebre maestro Hinrich Brunsberg, autore delle splendide pareti esterne traforate a nicchie verdi invetriate) fino a divenire dal 1534 tempio luterano cittadino. Colpita pesantemente nel 1944 e ricostruita a partire dal 1971 con copertura completata e guglia riaperta solo nel 2008, dal 1972 è chiesa madre cattolica dell’Arcidiocesi di Stettino-Kamień.',
      artAndArchitecture:
        'Monumentale chiesa gotica baltica a sala (Hallenkirche) in laterizio con influenze della scuola di Hinrich Brunsberg, facciate di cappelle a mattoni smaltati e altissima torre occidentale ricostruita con piattaforma panoramica a 56 metri servita da ascensore.',
      visitExperience:
        'Contrasto solenne tra la sobrietà luminosa delle altissime volte ricostruite, la collezione di lapidi storiche e l’ascesa rapidissima in ascensore fino al belvedere della torre sopra Stettino.'
    },
    highlights: [
      {
        title: 'Terrazza Panoramica della Torre Campanaria con Ascensore',
        detail:
          'Raggiungibile comodamente grazie all’ascensore installato nella torre nel 2008, offre una vista spettacolare a 360 gradi su tutto il centro stellare ottocentesco di Stettino, il Castello Ducale e le gru navali.'
      },
      {
        title: 'Architettura Brunsbergiana delle Pareti Esterne e Vetrate Contemporanee',
        detail:
          'Sul lato meridionale e attorno al coro spiccano i raffinati pilastri in mattoni sagomati e terracotta invetriata tipici della bottega tardo-trecentesca di Hinrich Brunsberg, insieme al grande trittico gotico dell’altar maggiore.'
      },
      {
        title: 'Cappella Mariana, Pietra Tombale di Ottone e Organo da Concerto',
        detail:
          'Nelle navate laterali si ammirano preziose sculture gotiche trasferite da chiese pomerane e la moderna consolle del grande organo inaugurato per concerti sacri e sinfonici.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti (inclusa la salita in ascensore sulla torre)',
      locationAndAccess: 'Ulica Świętego Jakuba 1, a circa 350 metri a sud-ovest del Castello dei Duchi di Pomerania.',
      publicTransport: '10 minuti a piedi in salita dalla stazione centrale Szczecin Główny oppure fermata tram Brama Portowa / Wyszyńskiego.',
      openingHoursNote: 'La basilica apre quotidianamente tutto l’anno fuori dalle messe; la salita sulla torre in ascensore osserva orari diurni specifici (chiusura nei giorni ventosi o in fasce ridotte invernali). Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla chiesa; biglietto contenuto per salire in ascensore alla terrazza panoramica della torre. Verificare sul sito ufficiale.',
      officialSite: 'https://katedra.szczecin.pl',
      accessibility: 'Sia l’ingresso alla navata sia la salita al belvedere della torre tramite ascensore interno risultano tra i più accessibili in Polonia.',
      tips: 'Preferire la salita sulla torre della Cattedrale di San Giacomo rispetto ad altri punti panoramici se si viaggia con persone a mobilità ridotta o bambini piccoli, grazie proprio alla comodità dell’ascensore moderno.',
      practicalSummary:
        'La Cattedrale di San Giacomo sorge a dieci minuti a piedi da Szczecin Główny ed è visitabile gratuitamente ogni giorno. Verificare orari stagionali e tariffe della comoda salita in ascensore sulla torre panoramica sul sito ufficiale.'
    },
    curiosities: [
      'A differenza di molte cattedrali medievali, la torre campanaria di Stettino fu ricostruita solo nel 2008 portandola a 110,18 metri e restituendo alla città dopo sessant’anni l’inconfondibile silhouette aguzza precedente al 1944.',
      'Proprio la cattedrale ha una particolarità urbanistica curiosa: il campanile ospita una delle poche grandi campane che durante le celebrazioni solenni risuonano sopra il traffico portuale dell’Oder.'
    ],
    nearbyPlaceIds: ['stettino-castello-filarmonica', 'stettino-filarmonica', 'stettino-museo-nazionale']
  },
  {
    id: 'stettino-filarmonica',
    cityId: 'stettino',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Stettino: Filarmonica',
    namePl: 'Filharmonia im. Mieczysława Karłowicza',
    zone: 'Centro Storico e Lungofiume dell’Oder a Stettino',
    type: 'museo',
    stars: 1,
    categories: ['artistico'],
    lat: 53.4289,
    lon: 14.5579,
    description: {
      presentation:
        'Sorta esattamente sull’angolo di Plac Solidarności dove prima del 1945 sorgeva l’antica Konzerthaus ottocentesca, la Filarmonica "Mieczysław Karłowicz" di Stettino è considerata all’unanimità una delle più celebrate icone dell’architettura contemporanea europea del XXI secolo. Progettata dallo studio spagnolo-italiano Barozzi Veiga (Fabrizio Barozzi e Alberto Veiga) e inaugurata nel 2014, la struttura colpisce immediatamente per la sua sagoma scultorea diafana e frastagliata di decine di guglie triangolari candide rivestite in vetro traslucido scanalato, che dialogano per contrasto e citazione con le ripide falde dei tetti gotici, le gru navali del porto e le chiese in mattoni attorno. Di giorno brilla come un cristallo di ghiaccio nordico; di sera l’intera facciata si trasforma in una lanterna luminosa delicata che lascia intravedere l’elegante scala a chiocciola bianca e la celebre sala sinfonica rivestita in legno di betulla dorata a foglia d’oro.',
      historicalContext:
        'Dopo decenni di vuoto urbano sul sito dell’antica sala concerti bombardata nella Seconda guerra mondiale, il concorso internazionale indetto dalla città di Stettino fu vinto nel 2007 dallo studio Barozzi Veiga di Barcellona. Completato nel settembre 2014, l’edificio ha conquistato nel 2015 il prestigioso Premio Mies van der Rohe dell’Unione Europea per l’Architettura Contemporanea — primo edificio polacco in assoluto a ottenere il massimo riconoscimento architettonico europeo.',
      artAndArchitecture:
        'Architettura contemporanea scultorea a doppia pelle di vetro lattiginoso nervato e alluminio bianco con copertura a denti di sega neogotica, atrio minimalista candido e Sala Sinfonica dorata ("Złota Sala") progettata per acustica da camera e sinfonica di livello mondiale.',
      visitExperience:
        'Ammirare la facciata al tramonto da Plac Solidarności (sopra il museo ipogeo Centro del Dialogo Przełomy), visitare il candido foyer con le mostre temporanee e, se possibile, assistere a un concerto o a una visita guidata interna alla Sala d’Oro.'
    },
    highlights: [
      {
        title: 'La Facciata Cristallina Premiata con il Mies van der Rohe Award',
        detail:
          'Le decine di cuspidi triangolari traslucide riprendono la verticalità dei frontoni baltici reinterpretandoli in chiave purista, mutando colore dal bianco ghiaccio al rosa del tramonto fino alla retroilluminazione notturna.'
      },
      {
        title: 'La Sala Sinfonica d’Oro (Sala Słoneczna / Złota)',
        detail:
          'Nascosta dentro l’involucro candido, l’auditorium da quasi mille posti esplode in geometrie a origami di legno rivestite con pannelli dorati a effetto specchiante e un’acustica studiata nei minimi dettagli.'
      },
      {
        title: 'Piazza Plac Solidarności e Centro del Dialogo Przełomy',
        detail:
          'Proprio davanti all’ingresso trasparente della Filarmonica si estende la piazza ondulata che copre il museo sotterraneo sulla storia recente di Stettino e degli scioperi baltici, creando un dialogo straordinario tra memoria e futuro.'
      }
    ],
    practical: {
      recommendedTime: '30–60 minuti (solo esterno e atrio) o 2 ore con concerto serale',
      locationAndAccess: 'Ulica Małopolska 48, subito all’incrocio di Plac Solidarności, a trecento metri a nord dal Castello Ducale.',
      publicTransport: 'Tram o bus da Szczecin Główny fino alla fermata Plac Żołnierza Polskiego / Plac Solidarności (10 min).',
      openingHoursNote: 'La facciata esterna è sempre visibile; la hall d’ingresso e la galleria di livello 4 aprono di norma in fascia diurna pomeridiana e in occasione dei concerti, mentre visite guidate agli interni e alla Sala d’Oro si svolgono su turni programmati (generalmente in giorni fissi settimanali). Verificare sul sito ufficiale.',
      ticketsNote: 'Visita esterna e ingresso alla hall/mostre fotografiche spesso gratuiti; biglietti a pagamento per i concerti e per le visite guidate organizzate nella sala sinfonica. Verificare sul sito ufficiale.',
      officialSite: 'https://filharmonia.szczecin.pl',
      accessibility: 'Edificio modernissimo interamente accessibile senza alcuna barriera architettonica.',
      tips: 'Prenotare in anticipo online una visita guidata settimanale in inglese o polacco oppure acquistare un biglietto economico anche solo per una prova o concerto pomeridiano: l’esperienza acustica e visiva della Sala d’Oro vale assolutamente l’ingresso.',
      practicalSummary:
        'La Filarmonica di Stettino sorge a cinque minuti dal Castello Ducale ed è ammirabile dall’esterno giorno e notte. Per calendario dei concerti e orari delle visite guidate nella celebre Sala Sinfonica d’Oro consultare il sito ufficiale.'
    },
    curiosities: [
      'A differenza dei grandi involucri bianchi minimalisti che nascondono spazi interni altrettanto bianchi, la Filarmonica di Stettino fu volutamente pensata con un effetto sorpresa totale: dalla hall di ghiaccio bianco si entra improvvisamente in una sala concerti completamente d’oro.'
    ],
    nearbyPlaceIds: ['stettino-castello-filarmonica', 'stettino-waly-chrobrego', 'stettino-museo-nazionale']
  },
  {
    id: 'stettino-waly-chrobrego',
    cityId: 'stettino',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Stettino: Wały Chrobrego',
    namePl: 'Wały Chrobrego',
    zone: 'Centro Storico e Lungofiume dell’Oder a Stettino',
    type: 'sito-storico',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 53.4296,
    lon: 14.5653,
    description: {
      presentation:
        'Affacciati come una maestosa terrazza monumentale lunga cinquecento metri a diciannove metri di dislivello sopra la riva occidentale dell’Oder, i Wały Chrobrego ("Bastioni di Boleslao il Coraggioso") rappresentano la passeggiata più scenografica e celebrata di Stettino. Realizzati ai primi del Novecento esattamente al posto dell’antica fortezza barocca di Fort Leopold sul progetto scenografico di Wilhelm Meyer-Schwartau, questi viali sopraelevati combinano ampie scalinate in pietra chiara, padiglioni semicircolari belvedere, una fontana monumentale a base terrazzata e una quinta continua di palazzi rappresentativi storicisti ed eclettici in arenaria chiara — tra cui l’Università Marittima, la sede centrale del Museo Nazionale e il Palazzo del Voivodato. Dall’alto della balaustra si abbraccia il traffico delle navi lungo l’Oder, le isole verdi di Łasztownia di fronte con le storiche gru a forma di dinosauri ("Dźwigozaury") e l’ampia pianura fluviale che scende verso il Mar Baltico.',
      historicalContext:
        'Quando nel 1873 la Prussia smantellò la vecchia cinta fortificata di Stettino, la città progettò tra il 1902 e il 1921 un grandioso boulevard monumentale intitolato originariamente "Hakenterrasse" (in onore del borgomastro Hermann Haken) su ispirazione delle grandi terrazze fluviali imperiali. Rinominato nel 1945 Wały Chrobrego in memoria del primo re polacco Boleslao I il Coraggioso, ospita regolarmente raduni internazionali dei grandi velieri Tall Ships’ Races.',
      artAndArchitecture:
        'Insieme monumentale primo-novecentesco in pietra calcarea e arenaria in stile storicista-liberty comprendente terrazza belvedere lunga 500 metri, scalinata assiale con fontana allegorica fluviale, due padiglioni porticati d’angolo e tre grandiosi palazzi istituzionali in asse.',
      visitExperience:
        'Passeggiata gratuita di enorme respiro a tutte le ore, splendida soprattutto all’imbrunire quando le facciate dei palazzi si accendono sopra le luci riflesse nell’Oder e lungo i locali di Łasztownia oltre il fiume.'
    },
    highlights: [
      {
        title: 'La Grande Terrazza Belvedere e Scalinata sul Fiume',
        detail:
          'L’ampio viale pedonale alberato sovrasta le banchine fluviali con balconate semicircolari e scale simmetriche ornate da lampioni storici e sculture allegoriche marittime.'
      },
      {
        title: 'Fontana con le Sculture di Ercole e il Centauro e i Palazzi Istituzionali',
        detail:
          'Al centro dell’asse scende la scenografica fontana a cascata con il gruppo scultoreo di Ludwig Manzel, incorniciata dal Palazzo del Voivodato dalle torri rosse e dall’edificio centrale del Museo Nazionale.'
      },
      {
        title: 'Vista sui "Dźwigozaury" e sull’Isola di Łasztownia',
        detail:
          'Dalla balaustra superiore si fotografano perfettamente le tre celebri gru portuali storiche del 1929 illuminate la sera su Bulwar Gdyński lungo la sponda opposta.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Ulica Wały Chrobrego lungo l’Oder, 300 metri a est della Filarmonica e poco a nord-est del Castello Ducale.',
      publicTransport: 'Tram o autobus dalla stazione Szczecin Główny (fermata Wały Chrobrego / Plac Żołnierza Polskiego) oppure 20 minuti a piedi lungo tutto il lungofiume dell’Oder.',
      openingHoursNote: 'Passeggiata pubblica sempre accessibile 24 ore su 24 durante tutto l’anno.',
      ticketsNote: 'Accesso interamente gratuito.',
      officialSite: 'https://visitszczecin.eu',
      accessibility: 'Il viale superiore lungo i Wały Chrobrego è interamente piano e privo di barriere; la discesa diretta fino alle banchine fluviali lungo le scale monumentali può essere aggirata tramite le rampe stradali laterali.',
      tips: 'Scendere fino al lungofiume e attraversare il Ponte Castello o il Ponte Lungo verso Bulwar Gdyński sull’isola di Łasztownia al tramonto per guardare da sotto la maestosa facciata dei Wały Chrobrego.',
      practicalSummary:
        'I Wały Chrobrego si trovano a pochi passi dalla Filarmonica e dal Castello Ducale di Stettino e costituiscono la terrazza panoramica pubblica gratuita sempre aperta sul fiume Oder.'
    },
    curiosities: [
      'Quando Stettino ospita le edizioni delle Tall Ships’ Races, i velieri a tre e quattro alberi provenienti da tutto il mondo attraccano esattamente lungo le banchine ai piedi dei Wały Chrobrego creando un’immagine quasi ottocentesca.',
      'Sul lato ovest della strada superiore il Museo Nazionale conserva ancora sulle pareti tracce e grandi bassorilievi d’ispirazione marinara e mitologica scolpiti all’inizio del Novecento.'
    ],
    nearbyPlaceIds: ['stettino-museo-nazionale', 'stettino-filarmonica', 'stettino-castello-filarmonica']
  },
  {
    id: 'stettino-museo-nazionale',
    cityId: 'stettino',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Stettino: Museo nazionale',
    namePl: 'Muzeum Narodowe w Szczecinie',
    zone: 'Centro Storico e Lungofiume dell’Oder a Stettino',
    type: 'museo',
    stars: 1,
    categories: ['artistico'],
    lat: 53.4293,
    lon: 14.5646,
    description: {
      presentation:
        'Istituito come polo museale diffuso tra la monumentale sede centrale neobarocca affacciata sui Wały Chrobrego, il settecentesco Palazzo "Sotto le Teste" nel centro storico e il celebre museo ipogeo Centro del Dialogo Przełomy, il Museo Nazionale di Stettino custodisce la memoria artistica, marittima e antropologica di tutta la Pomerania Occidentale. Nella maestosa sede principale sul lungofiume (Gmach Główny presso Wały Chrobrego 3), sotto le grandi volte sostenute da colonne in pietra si snodano gallerie ricchissime dedicate alla navigazione baltica e ai modelli navali storici dei cantieri cittadini, alle culture extraeuropee frutto delle spedizioni navali polacche e alle sculture gotiche pomerane. Nel Museo delle Tradizioni Regionali su ul. Staromłyńska trovano invece spazio dipinti antichi, argenterie delle corporazioni anseatiche e splendide opere d’arte dal XVI al XX secolo.',
      historicalContext:
        'Erede diretto del museo civico aperto nel 1913 proprio nell’edificio monumentale sui Wały Chrobrego (allora Stadtmuseum Stettin, progettato anch’esso da Wilhelm Meyer-Schwartau), rinacque nel 1945 come Museo della Pomerania Occidentale e ricevette nel 1970 l’alto rango di Museo Nazionale (Muzeum Narodowe w Szczecinie), articolandosi oggi in cinque edifici cittadini complementari tra cui il pluripremiato Przełomy (2016).',
      artAndArchitecture:
        'Edificio monumentale principale eclettico-neoclassico del 1913 sul lungofiume con salone d’ingresso ad atrio coperto, torre belvedere e ulteriori sedi storiche (Palazzo barocco Pod Głowami, ex Arsenale navale e padiglione ipogeo contemporaneo di Plac Solidarności).',
      visitExperience:
        'Percorso modulabile secondo i propri interessi: dalle navi storiche e collezioni etnografiche nella sede panoramica dei Wały Chrobrego alle belle arti nella vicina Staromłyńska o alla storia contemporanea in Przełomy.'
    },
    highlights: [
      {
        title: 'Sede Principale sui Wały Chrobrego (Storia Marittima ed Etnografia)',
        detail:
          'Collezioni ricchissime di modellini di velieri storici, strumenti di navigazione del Baltico, reperti dei cantieri di Stettino e una curiosa sezione dedicata alle culture dell’Africa occidentale e del Pacifico.'
      },
      {
        title: 'Museo delle Tradizioni Regionali e Galleria d’Arte Antica (ul. Staromłyńska)',
        detail:
          'Nelle sale dell’antico palazzo settecentesco ospita dipinti di maestri pomerani ed europei, argenteria d’arte, ritratti della corte ducale e oggetti d’artigianato della Stettino storica.'
      },
      {
        title: 'Centro del Dialogo "Przełomy" (Plac Solidarności)',
        detail:
          'Sezione ipogea acclamata internazionalmente per l’architettura di Robert Konieczny, che documenta con forza la storia civile di Stettino dal 1939 al dicembre 1970, al 1980 e alla svolta democratica del 1989.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (scegliendo 1 o 2 sedi secondo gli interessi)',
      locationAndAccess: 'Sede principale: ul. Wały Chrobrego 3; Museo delle Tradizioni Regionali: ul. Staromłyńska 27; Centro Przełomy: Plac Solidarności 1.',
      publicTransport: 'Tutte le sedi sono vicinissime tra loro nel raggio di dieci minuti a piedi tra il Castello, Plac Solidarności e i Wały Chrobrego.',
      openingHoursNote: 'Le sedi aprono di norma da martedì a domenica (chiuse il lunedì, con un giorno settimanale a ingresso gratuito o ridotto per le mostre permanenti). Verificare orari distinti per singola sede sul sito ufficiale.',
      ticketsNote: 'Biglietto singolo per sede oppure conveniente pass cumulativo del Museo Nazionale valido per più giorni tra tutte le filiali. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.szczecin.pl',
      accessibility: 'Le sedi principali su Wały Chrobrego e Przełomy dispongono di ascensori moderni e servizi dedicati; verificare singolarmente le sale dell’edificio storico barocco.',
      tips: 'Chiedere in biglietteria il biglietto cumulativo ("karnet") se si intende visitare sia la sede marittima sui Wały Chrobrego sia l’impressionante sezione contemporanea sotterranea di Przełomy proprio davanti alla Filarmonica.',
      practicalSummary:
        'Il Museo Nazionale di Stettino articola le proprie collezioni marittime, artistiche e storiche tra la sede monumentale sui Wały Chrobrego e le sedi vicine attorno a Plac Solidarności. Controllare orari delle singole sedi (chiusura ordinaria il lunedì) e biglietti combinati sul sito ufficiale.'
    },
    curiosities: [
      'Il Centro del Dialogo Przełomy (sezione del Museo Nazionale sotto Plac Solidarności) fu eletto nel 2016 "Miglior Spazio Pubblico Europeo" e "World Building of the Year" al World Architecture Festival per come trasforma il tetto inclinato del museo in una piazza vivibile.'
    ],
    nearbyPlaceIds: ['stettino-waly-chrobrego', 'stettino-filarmonica', 'stettino-castello-filarmonica']
  },
  {
    id: 'wolin-swinoujscie-faro',
    cityId: 'wolin-swinoujscie',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Świnoujście: Faro',
    namePl: 'Latarnia Morska',
    zone: 'Świnoujście e Foce dello Świna',
    type: 'monumento',
    stars: 2,
    categories: ['storico'],
    lat: 53.9163,
    lon: 14.2846,
    description: {
      presentation:
        'Sentinella ottocentesca sulla riva orientale dello stretto dello Świna sull’isola di Wolin, il Faro di Świnoujście (Latarnia Morska w Świnoujściu) è il faro più alto della Polonia — nonché uno dei più alti faro in muratura di tutto il mondo — con i suoi sessantacinque metri di struttura in mattoni gialli che svetta sopra le dune, i boschi costieri e gli enormi terminal portuali baltici. Affrontare i trecento gradini della lunga scala a chiocciola interna all’interno del cilindro murario premia con una sensazione vertiginosa e un panorama marittimo sconfinato: da un lato la distesa blu aperta del Baltico verso la Germania e l’isola di Usedom, dall’altro il vasto porto commerciale e traghetti sullo Świna e il verde intenso delle foreste del vicino Parco Nazionale di Wolin.',
      historicalContext:
        'Edificato tra il 1854 e il 1857 — e acceso per la prima volta il 1° dicembre 1857 — per garantire l’accesso sicuro delle grandi navi verso il nuovo porto esterno di Swinemünde e lungo il canale fino a Stettino, aveva inizialmente una pianta ottagonale ma fu completamente restaurato nella sezione superiore trasformandola in cilindrica a inizio Novecento dopo gli agenti atmosferici marini. Sopravvissuto pressoché intatto al 1945 nonostante i bombardamenti sul porto, dal 2000 è aperto al pubblico turistico.',
      artAndArchitecture:
        'Torre di segnalazione marittima ottocentesca alta circa 65 metri (67,7 m totali fino al parafulmine) in laterizio giallo con basamento ottagonale e fusto superiore cilindrico dotato di due balconate panoramiche e lanterna sommitale con lente di Fresnel.',
      visitExperience:
        'Salita sportiva ed emozionante su 308 gradini a chiocciola fino alla galleria battuta dal vento sopra le onde, facilmente abbinabile nella stessa ora alla visita del contiguo Fort Gerharda.'
    },
    highlights: [
      {
        title: 'La Galleria Panoramica a 65 Metri sul Mar Baltico',
        detail:
          'È il punto di osservazione costiero più elevato dell’intera costa polacca, da cui si distinguono perfettamente il confine marittimo con la Germania a ovest e i bacini della Laguna di Stettino a sud.'
      },
      {
        title: 'La Lanterna Ottica e le Sale Storiche di Base',
        detail:
          'Alla base della torre e nei locali di guardia attigui è allestita una piccola esposizione dedicata alla storia dei fari marini, alle antiche lampade a olio e agli strumenti di navigazione.'
      },
      {
        title: 'Connessione al Frangiflutti del Faro ("Stawa Młyny" sull’altra sponda)',
        detail:
          'Dall’alto del faro si osserva sull’opposta isola di Usedom il caratteristico piccolo segnale bianco a forma di mulino a vento ("Stawa Młyny") all’imboccatura del canale, icona di Świnoujście.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Ulica Bunkrowa 1 sul lato orientale del canale Świna (quartiere Warszów sull’isola di Wolin), accanto a Fort Gerharda.',
      publicTransport: 'Arrivo in treno fino alla stazione Świnoujście (sull’isola di Wolin, vicino ai traghetti e al tunnel stradale verso il centro su Usedom), poi bus urbano o 20–25 minuti a piedi attraverso il quartiere Warszów verso la costa.',
      openingHoursNote: 'Aperto di norma quotidianamente dalla primavera a ottobre/novembre e spesso su orari ridotti o weekend nei mesi invernali (può chiudere temporaneamente con temporali o venti estremi). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto (spesso acquistabile in biglietto combinato con il vicinissimo Fort Gerharda). Verificare sul sito ufficiale.',
      officialSite: 'https://www.latarnia.swinoujscie.pl',
      accessibility: 'La torre storica dispone esclusivamente di 308 gradini interni in muratura e acciaio senza ascensore.',
      tips: 'Abbinare sempre la salita al Faro con il contiguo Fort Gerharda distante appena duecento metri a piedi e verificare le condizioni meteo: nelle giornate molto ventose l’accesso alla galleria esterna sommitale può essere limitato.',
      practicalSummary:
        'Il Faro di Świnoujście — il più alto della Polonia — sorge sull’isola di Wolin accanto a Fort Gerharda, raggiungibile in bus o a piedi dalla stazione ferroviaria Świnoujście. Controllare orari stagionali di salita e biglietti combinati sul sito ufficiale.'
    },
    curiosities: [
      'Con i suoi circa 65 metri di altezza strutturale, il Faro di Świnoujście detiene il primato nazionale della Polonia ed è tra i cinque fari storici in muratura di mattoni più alti al mondo tuttora funzionanti.',
      'La sua luce bianca e rossa emette un segnale visibile fino a oltre 25 miglia nautiche (circa 46 chilometri) sul Mar Baltico.'
    ],
    nearbyPlaceIds: ['wolin-swinoujscie-fort-gerharda', 'wolin-swinoujscie-spiagge-e-dune', 'wolin-parco-nazionale']
  },
  {
    id: 'wolin-swinoujscie-fort-gerharda',
    cityId: 'wolin-swinoujscie',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Świnoujście: Fort Gerharda',
    namePl: 'Fort Gerharda',
    zone: 'Świnoujście e Foce dello Świna',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 53.9154,
    lon: 14.2812,
    description: {
      presentation:
        'A soli duecento metri dal grande Faro di Świnoujście, nascosto tra terrapieni erbosi e alberi lungo l’imboccatura del canale dello Świna, Fort Gerharda (Fort Wschodni — il Forte Orientale della piazzaforte di Swinemünde) è una delle fortezze costiere prussiane meglio conservate del Mar Baltico e ospita oggi un originalissimo "museo vivente della storia militare". Edificato a metà Ottocento a pianta poligonale circondata da un profondo fossato allagato e accessibile da un ponte in mattoni, il forte combina un’imponente caserma centrale in laterizio a prova di bomba con fossati, postazioni d’artiglieria ottocentesche e bunker del XX secolo. Qui la visita si trasforma in un’esperienza attiva e memorabile: spesso condotta da "ufficiali" in uniforme storica prussiana, mescola umorismo rigorosamente documentato, manovre di guarnigione, la scoperta del ricco Museo della Difesa Costiera e l’esposizione esterna di antichi cannoni e mine navali.',
      historicalContext:
        'Costruito tra il 1848 e il 1859 come parte integrante del sistema fortificato a protezione della foce dello Świna (insieme ai forti occidentali sull’isola di Usedom, quali Fort Anioła e Fort Zachodni), il Forte Orientale prende oggi nome dal vicino faro e da san Gerardo. Rimasto in uso militare dalla guerra franco-prussiana fino alla Seconda guerra mondiale e utilizzato dalla flotta sovietica fino al 1962, dal 2001 è gestito con grande successo da una storica associazione culturale privata.',
      artAndArchitecture:
        'Forte marittimo ottocentesco a redoute poligonale circondato da fossato d’acqua, caratterizzato da grande ridotto centrale a due piani in mattoni rossi, casematte voltate e batterie costiere annesse.',
      visitExperience:
        'Visita dinamica e divertente molto apprezzata da famiglie e appassionati di storia militare: il percorso guidato in costume trasporta con ironia ma fedeltà nella vita di caserma della guarnigione ottocentesca fino alla bella spiaggia vicina.'
    },
    highlights: [
      {
        title: 'Il Ridotto Centrale in Mattoni e le Casematte Voltate',
        detail:
          'All’interno delle spesse volte in laterizio si snoda il Museo della Difesa Costiera con oltre duemila reperti tra uniformi, artiglieria navale, documenti della guerra e dotazioni d’epoca della fortezza.'
      },
      {
        title: 'Visite Guidate Teatralizzate in Uniforme Storica',
        detail:
          'Durante la stagione turistica le visite guidate ("addestramento delle reclute") guidate da animatori in uniforme ottocentesca fanno vivere in modo interattivo l’uso delle postazioni e della vita al forte.'
      },
      {
        title: 'Parco di Artiglieria Storica e Fossato Perimetrale',
        detail:
          'Nel cortile interno e lungo gli spalti attorno al ponte d’ingresso si ammirano cannoni costieri, mortai e resti di batterie navali fra gli alberi secolari affacciati verso il faro.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Ulica Ku Morzu 5 sul lato orientale della foce dello Świna (quartiere Warszów sull’isola di Wolin), subito a sud del Faro.',
      publicTransport: 'Bus urbani dalla stazione ferroviaria di Świnoujście o breve camminata dal terminal dei traghetti di Warszów.',
      openingHoursNote: 'Aperto tutto l’anno (con visite guidate più frequenti dalla primavera all’autunno e orario invernale ridotto nei giorni feriali). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto (spesso venduto anche in combinazione scontata con il contiguo Faro di Świnoujście). Verificare sul sito ufficiale.',
      officialSite: 'https://fort-gerharda.pl',
      accessibility: 'Il ponte d’accesso al cortile e il livello terreno del ridotto sono praticabili; i camminamenti superiori sugli spalti erbosi e alcune soglie presentano scale storiche.',
      tips: 'Verificare all’arrivo gli orari di partenza della visita guidata teatralizzata ("zwiedzanie z pruskim żołdakiem"): anche senza comprendere ogni battuta in polacco, la mimica delle manovre e le spiegazioni in inglese o tedesco nei turni dedicati rendono l’esperienza impagabile.',
      practicalSummary:
        'Fort Gerharda sorge a duecento metri dal Faro di Świnoujście ed è aperto tutto l’anno (con turno più frequente nella stagione calda). Controllare orari delle visite animate e biglietti combinati con il faro sul sito ufficiale.'
    },
    curiosities: [
      'A Fort Gerharda il personale museale si fregia scherzosamente del ruolo di "ultima guarnigione prussiana d’Europa", organizzando cerimonie ludiche per bambini e adulti molto amate dai viaggiatori di tutta la Polonia.',
      'Poco oltre il forte, sulla sponda opposta dello Świna sull’isola di Usedom (raggiungibile dal 2023 comodamente anche grazie al nuovo tunnel stradale sottomarino sotto lo Świna), sorgono gli altri due forti ottocenteschi gemelli.'
    ],
    nearbyPlaceIds: ['wolin-swinoujscie-faro', 'wolin-swinoujscie-spiagge-e-dune', 'wolin-parco-nazionale']
  },
  {
    id: 'wolin-swinoujscie-spiagge-e-dune',
    cityId: 'wolin-swinoujscie',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Świnoujście: Spiagge e dune',
    namePl: 'Plaże i wydmy',
    zone: 'Świnoujście e Foce dello Świna',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 53.9201,
    lon: 14.2345,
    description: {
      presentation:
        'Sul lato occidentale della foce dello Świna sull’isola di Usedom (Uznam), la celebre Spiaggia Centrale di Świnoujście costituisce uno degli arenili naturali più ampi e sorprendenti di tutto il Mar Baltico: grazie alle correnti litoranee costanti che depositano da secoli sabbia finissima e chiara, la spiaggia raggiunge qui in più punti una larghezza impressionante superiore ai centocinquanta-duecento metri tra il confine boscoso delle dune e il bagnasciuga poco profondo. Alle spalle dell’ampia distesa sabbiosa — dove sorgono eleganti passerelle in legno tra le dune bianche e il celebre faro-mulino bianco di "Stawa Młyny" in punta al frangiflutti — corre la splendida Promenada ottocentesca ombreggiata da ville termali bianche in stile "Bäderarchitektur" (architettura balneare baltica) e giardini fioriti fino al confine pedonale con la Germania.',
      historicalContext:
        'Divenuta sin dalla seconda metà dell’Ottocento una delle stazioni balneari imperiali più eleganti della costa di Usedom grazie alle sue sorgenti saline e all’ampiezza naturale unica delle spiagge, Świnoujście crebbe attorno alle eleganti ville bianche tra il 1870 e il 1914. Anche dopo la divisione postbellica dell’isola di Usedom tra Polonia e Germania nel 1945, il litorale polacco ha continuato a estendersi naturalmente per accumulo marino conquistando ogni anno ripetutamente la Bandiera Blu internazionale per pulizia e servizi.',
      artAndArchitecture:
        'Litorale sabbioso di straordinario sviluppo naturale bordato da cordoni dunali protetti, passerelle lignee, il caratteristico faro di segnalazione bianco a pale di mulino ("Stawa Młyny" del 1873–1874) e la storica promenade delle ville termali.',
      visitExperience:
        'Lunghe passeggiate a piedi nudi sulla sabbia finissima fino all’estremità orientale presso Stawa Młyny oppure verso ovest fino al cippo di confine aperto sul lungomare condiviso con Ahlbeck in Germania.'
    },
    highlights: [
      {
        title: 'L’Arenile Larghissimo e il Segnale di Stawa Młyny',
        detail:
          'Camminando verso est lungo la spiaggia larga fino a 200 metri si giunge al molo frangiflutti dominato dall’inconfondibile segnale marittimo bianco a forma di mulino a vento costruito nel 1874.'
      },
      {
        title: 'Le Dune di Sabbia Bianca e le Passerelle Costiere',
        detail:
          'Tra la promenade alberata e la spiaggia aperta si snodano passerelle in legno sopra le basse dune colonizzate da erbe marittime e rose rugose profumate.'
      },
      {
        title: 'La Promenada e la "Bäderarchitektur" fino al Confine Tedesco',
        detail:
          'La storica passeggiata balneare affiancata da verande lignee traforate e caffè estivi prosegue senza interruzioni direttamente sul lungomare europeo transfrontaliero verso i bagni imperiali dell’Usedom tedesca.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore (passeggiata lungo spiaggia, Stawa Młyny e promenade)',
      locationAndAccess: 'Litorale settentrionale di Świnoujście sull’isola di Usedom, fra ul. Uzdrowiskowa/Promenada e la foce dello Świna.',
      publicTransport: 'Dalla stazione ferroviaria Świnoujście (isola di Wolin) traversata con il traghetto cittadino gratuito ("Prom Bielik") o bus attraverso il tunnel sotto lo Świna fino al centro di Usedom, poi 15 minuti a piedi o autobus fino alla Promenada.',
      openingHoursNote: 'Spiaggia, dune con passerelle segnalate e frangiflutti di Stawa Młyny sempre aperti 24 ore su 24 tutto l’anno.',
      ticketsNote: 'Accesso interamente gratuito.',
      officialSite: 'https://www.swinoujscie.pl',
      accessibility: 'La Promenada parallela alle dune è completamente asfaltata e accessibile, e diversi accessi alla spiaggia dispongono di passerelle in legno fino a ridosso dell’arenile compatto.',
      tips: 'Raggiungere a piedi Stawa Młyny all’alba o nel tardo pomeriggio: le correnti marine intorno alla punta rendono la sabbia compattissima e il contrasto fra la silhouette bianca del mulino e le grandi navi in transito nello Świna è spettacolare.',
      practicalSummary:
        'Le spiagge e le dune di Świnoujście sull’isola di Usedom sono aperte gratuitamente tutto l’anno e si raggiungono facilmente dal centro tramite la storica Promenada balneare.'
    },
    curiosities: [
      'Świnoujście è l’unica grande città della Polonia distesa su ben quarantaquattro isole (di cui tre abitate: Usedom, Wolin e Karsibór), oggi unite anche da un modernissimo tunnel stradale sottomarino inaugurato nel 2023.',
      'Grazie all’apporto costante di sabbia dalle correnti baltiche, questa è una delle pochissime spiagge della costa polacca che anziché erodersi continua a guadagnare larghezza ogni decennio.'
    ],
    nearbyPlaceIds: ['wolin-swinoujscie-faro', 'wolin-swinoujscie-fort-gerharda', 'wolin-miedzyzdroje-molo']
  },
  {
    id: 'wolin-miedzyzdroje-molo',
    cityId: 'wolin-swinoujscie',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Międzyzdroje: Molo',
    namePl: 'Molo',
    zone: 'Międzyzdroje e Parco Nazionale di Wolin',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 53.9316,
    lon: 14.4472,
    description: {
      presentation:
        'Cuore elegante dell’amata località balneare di Międzyzdroje sulla costa nord-occidentale dell’isola di Wolin, il Molo si spinge in mare aperto per quasi quattrocento metri direttamente davanti alla splendida Promenada delle Stelle, incorniciato da un fondale scenografico che unisce l’azzurro del Mar Baltico al profilo verde delle alte falesie boscose del vicino Parco Nazionale di Wolin. Dotato di un ingresso portale caratterizzato da due candide torrette neoturistiche ottocentesche e ricostruito in cemento armato e legno resistente alle mareggiate invernali, il pontile costituisce il punto d’osservazione privilegiato per respirare aria ricca di iodio sopra le onde e ammirare le luci delle navi all’orizzonte della Baia della Pomerania. Alla testata estrema trova posto l’imbarco estivo per i battelli turistici lungo la costa e verso i porti vicini di Usedom.',
      historicalContext:
        'La prima passerella lignea lunga 120 metri fu costruita a Misdroy già nel 1885 per permettere ai bagnanti ottocenteschi di passeggiare sopra la battigia, poi prolungata a oltre 300 metri nel 1906 col nome di Kaiser-Wilhelm-Brücke. Distrutta dai ghiacci invernali durante la Prima guerra mondiale e parzialmente ripristinata negli anni Venti e Trenta, fu ricostruita nell’attuale lunghezza di 395 metri tra il 1994 e il 2005 su pali profondi capaci di resistere alle burrasche baltiche.',
      artAndArchitecture:
        'Pontile marittimo panoramico lungo 395 metri con coppia di torrette bianche portiche d’ingresso, galleria centrale riparata con piccoli negozi e terrazza d’approdo marittimo sul Baltico.',
      visitExperience:
        'Passeggiata ariosa gratuita in ogni stagione sopra il mare al termine dell’Aleja Gwiazd (la "Passeggiata delle Stelle"), con splendido colpo d’occhio verso le alte scogliere sabbiose di Kawcza Góra a est.'
    },
    highlights: [
      {
        title: 'La Terrazza sul Baltico a 395 Metri dalla Riva',
        detail:
          'All’estremità del molo il brusio estivo della spiaggia si dissolve nella brezza aperta, offrendo la veduta più ampia sull’arco dorato della spiaggia e sulle scogliere boscose di Wolin.'
      },
      {
        title: 'Aleja Gwiazd ("Passeggiata delle Stelle") e Albergo-Palazzo Termale',
        detail:
          'Subito alle spalle dell’ingresso si sviluppa la promenade lungo le dune dove oltre cento attori e registi polacchi hanno lasciato le impronte delle mani nel bronzo durante il celebre Festival delle Stelle.'
      },
      {
        title: 'Torrette d’Ingresso e Imbarco Estivo dei Battelli',
        detail:
          'Dalla punta del molo nei mesi di luglio e agosto partono piccole crociere costiere lungo le imponenti falesie gessose-moreniche di Wolin e verso le località termali tedesche di Ahlbeck e Heringsdorf.'
      }
    ],
    practical: {
      recommendedTime: '30–45 minuti',
      locationAndAccess: 'Al termine di Aleja Gwiazd / ul. Bohaterów Warszawy sul lungomare centrale di Międzyzdroje.',
      publicTransport: 'Collegamento ferroviario regionale diretto da Stettino (ca. 1 ora e 20 min) e da Świnoujście (20 min) fino alla stazione di Międzyzdroje, poi 15 minuti a piedi dritti verso il mare.',
      openingHoursNote: 'Il Molo di Międzyzdroje è aperto al pubblico tutto l’anno 24 ore su 24 (salvo chiusure temporanee per mareggiate estreme).',
      ticketsNote: 'Ingresso sempre gratuito tutto l’anno.',
      officialSite: 'https://www.miedzyzdroje.pl',
      accessibility: 'Superficie ampia e pianeggiante lungo tutti i 395 metri, completamente priva di barriere architettoniche.',
      tips: 'Proseguire dopo la passeggiata sul molo verso est lungo il bagnasciuga per quindici minuti per raggiungere le celebri scale in legno di Kawcza Góra che salgono sulla cresta della scogliera dentro il Parco Nazionale di Wolin.',
      practicalSummary:
        'Il Molo di Międzyzdroje si trova a quindici minuti a piedi dalla stazione ferroviaria lungo la via centrale verso il mare ed è accessibile gratuitamente tutto l’anno.'
    },
    curiosities: [
      'A differenza del più celebre Molo di Sopot, il Molo di Międzyzdroje non prevede alcun biglietto d’ingresso neppure nei mesi di luglio e agosto e serve come scalo nautico attivo per le linee turistiche verso la vicina Germania.'
    ],
    nearbyPlaceIds: ['wolin-parco-nazionale', 'wolin-miedzyzdroje-lago-turkusowe', 'wolin-swinoujscie-spiagge-e-dune']
  },
  {
    id: 'wolin-parco-nazionale',
    cityId: 'wolin-swinoujscie',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Wolin: Parco nazionale',
    namePl: 'Woliński Park Narodowy',
    zone: 'Międzyzdroje e Parco Nazionale di Wolin',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    lat: 53.9412,
    lon: 14.4828,
    description: {
      presentation:
        'Esteso sul settore centro-occidentale della grande isola di Wolin là dove le antiche morene boscose incontrano a picco il Mar Baltico e il delta palustre dello Świna, il Parco Nazionale di Wolin (Woliński Park Narodowy) tutela uno degli ecosistemi costieri più scenografici e variegati dell’intera Polonia. Celebre per le maestose falesie di sabbia e gesso alte fino a novantatré metri (come il picco Gosań) ricoperte da fitte faggete atlantiche che precipitano sulle onde, il parco custodisce inoltre un suggestivo arcipelago di isolette verdi ricoperte di canneti nell’estuario dello Świna — paradiso di centinaia di specie di uccelli migratori — e la celebre Riserva Dimostrativa dei Bisonti Europei nel bosco alle porte di Międzyzdroje. Simbolo araldico del parco è la maestosa aquila di mare (bielik), che nidifica proprio tra le chiome dei pini secolari affacciati sulle lagune.',
      historicalContext:
        'Istituito ufficialmente nel marzo 1960 per proteggere le rare falesie costiere attive, le faggete litoranee di clima baltico e il territorio dell’aquila di mare, il parco venne ampliato nel 1996 diventando il primo parco nazionale della Polonia a includere un’ampia fascia marina protetta del Mar Baltico e le acque deltizie del delta inverso dello Świna.',
      artAndArchitecture:
        'Area naturale protetta comprendente le più alte falesie costiere polacche (Kawcza Góra, Gosań), punti panoramici su lagune e delta (Wzgórze Zielonka), la riserva faunistica dei bisonti (Zagroda Pokazowa Żubrów) e il Museo di Storia Naturale a Międzyzdroje.',
      visitExperience:
        'Giornata immersa in paesaggi radicalmente diversi nel giro di pochi chilometri: dalle terrazze boschive a strapiombo sul mare a Gosań e Kawcza Góra fino all’incontro ravvicinato con i bisonti e le aquile nella riserva nel bosco.'
    },
    highlights: [
      {
        title: 'Le Falesie di Gosań (93 m) e Kawcza Góra',
        detail:
          'Due spettacolari punti panoramici a est di Międzyzdroje: su Gosań ci si affaccia dall’orlo della scogliera più alta della costa polacca verso il Baltico aperto; a Kawcza Góra una scenografica scalinata in legno scende dal bosco direttamente sulla spiaggia.'
      },
      {
        title: 'Riserva Dimostrativa dei Bisonti (Zagroda Pokazowa Żubrów)',
        detail:
          'A soli trenta minuti a piedi nei boschi a est di Międzyzdroje, ampi recinti boschivi ospitano un branco di bisonti europei (żubry) insieme a cervi, cinghiali e aquile di mare ferite o incapaci di tornare libere.'
      },
      {
        title: 'Belvedere Zielonka e Delta dello Świna (Lubin)',
        detail:
          'Sul lato meridionale del parco nei pressi di Lubin, una terrazza naturale domina il labirinto straordinario di quarantina di isolette palustri della Laguna di Stettino.'
      }
    ],
    practical: {
      recommendedTime: '3–5 ore (o intera giornata abbinando falesie, bisonti e Lago Turkusowe)',
      locationAndAccess: 'Sede e Museo di Storia Naturale a Międzyzdroje (ul. Niepodległości 3a); i sentieri partono direttamente dal margine orientale della cittadina.',
      publicTransport: 'Arrivo in treno a Międzyzdroje (da Stettino o Świnoujście), da cui i principali ingressi nel bosco verso Kawcza Góra e la Riserva dei Bisonti si raggiungono a piedi in 15–35 minuti.',
      openingHoursNote: 'I sentieri forestali e le falesie del parco sono sempre accessibili dall’alba al tramonto tutto l’anno; la Riserva dei Bisonti e il Museo di Storia Naturale seguono orari diurni (chiusura settimanale ordinaria il lunedì fuori alta stagione estiva). Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso ai sentieri principali del parco è gratuito; biglietto d’ingresso contenuto richiesto per la Riserva Dimostrativa dei Bisonti, il Museo di Storia Naturale e talora per alcuni belvederi attrezzati. Verificare sul sito ufficiale.',
      officialSite: 'https://wolinpn.pl',
      accessibility: 'Il sentiero verso il centro visite e l’area della Riserva dei Bisonti (da ul. Leśna / strada asfaltata forestale) è in buona parte percorribile; i sentieri sulle falesie e le scale di Kawcza Góra hanno forti pendenze.',
      tips: 'Organizzare un bell’anello a piedi da Międzyzdroje salendo prima verso la Riserva dei Bisonti (verificando gli orari dei pasti, in genere intorno alle 10:00 e alle 14:00) e rientrando verso il mare attraverso il bosco di Kawcza Góra e la spiaggia sotto la falesia.',
      practicalSummary:
        'Il Parco Nazionale di Wolin abbraccia Międzyzdroje con sentieri gratuiti tutto l’anno sulle falesie di Gosań e Kawcza Góra. Verificare orari stagionali e tariffe della Riserva dei Bisonti e del Museo di Storia Naturale sul sito ufficiale.'
    },
    curiosities: [
      'Il delta dello Świna protetto nel settore sud del parco è un raro fenomeno geografico chiamato "delta inverso": quando soffiano forti venti da nord, il Mar Baltico spinge le proprie acque salmastre dentro la Laguna di Stettino creando decine di isole acquitrinose.'
    ],
    nearbyPlaceIds: ['wolin-miedzyzdroje-lago-turkusowe', 'wolin-miedzyzdroje-molo', 'wolin-museo-vichingo']
  }
];
