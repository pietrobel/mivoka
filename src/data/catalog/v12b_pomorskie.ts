import { Place } from '../../types/guide';

export const PLACES_V12B: Place[] = [
  // ============================================================================
  // POMORSKIE (POMERANIA) — PARTE 2: GDYNIA, FROMBORK, KARTUZY, HEL, ŁEBA (10 luoghi)
  // ============================================================================
  {
    id: 'gdynia-museo-dellemigrazione',
    cityId: 'sopot-gdynia',
    voivodeshipId: 'pomerania',
    nameIt: 'Gdynia: Museo dell’emigrazione',
    namePl: 'Muzeum Emigracji',
    zone: 'Costa della Tripla Città: Sopot e Gdynia',
    type: 'museo',
    stars: 2,
    categories: ['storico'],
    lat: 54.5332,
    lon: 18.5484,
    description: {
      presentation:
        'Allestito esattamente all’interno della storica Stazione Marittima (Dworzec Morski) sul molo francese del porto di Gdynia, da dove negli anni Trenta salpavano i grandi transatlantici polacchi verso le Americhe, il Museo dell’Emigrazione racconta in maniera coinvolgente e profondamente umana due secoli di partenze dalla Polonia verso tutto il mondo. Superato il maestoso atrio modernista in travertino e granito del 1933 — ornato dalle sculture originali delle aquile polacche — un percorso espositivo moderno ricostruisce le ragioni politiche ed economiche delle grandi ondate migratorie dell’Ottocento, della Seconda Repubblica, del dopoguerra e della cortina di ferro, facendo rivivere la traversata oceanica attraverso bagagli originali, lettere, fotografie di famiglia e una sezione dedicata alle navi leggendarie MS Batory e MS Piłsudski.',
      historicalContext:
        'Quando la Polonia riconquistò l’indipendenza nel 1918 con uno stretto sbocco al mare ma senza il controllo pieno su Danzica (Città Libera), costruì in appena un decennio dal villaggio di pescatori di Gdynia un modernissimo porto internazionale. La Stazione Marittima di ul. Polska 1 fu inaugurata nel dicembre 1933 su progetto di Julian Puterman-Sadłowski divenendo il cancello oceanico di milioni di passeggeri prima dell’occupazione del 1939; restaurata con cura, ospita dal maggio 2015 questo pluripremiato museo nazionale.',
      artAndArchitecture:
        'Capolavoro di architettura portuale modernista anni Trenta affacciato direttamente sulle banchine del porto commerciale e sui grandi bacini marittimi di Gdynia.',
      visitExperience:
        'Esperienza museale di fortissimo impatto emotivo e altissima leggibilità anche per visitatori stranieri grazie alle audioguide e ai materiali interattivi, completata dalla terrazza affacciata sulle grandi navi attraccate al Molo Francuskie.'
    },
    highlights: [
      {
        title: 'La Storica Stazione Marittima del 1933 e l’Atrio Modernista',
        detail:
          'La sola architettura della grande sala d’attesa passeggeri con i soffitti geometrici e gli ampi finestroni rivolti alle banchine proietta immediatamente nell’atmosfera dei viaggi transatlantici interbellici.'
      },
      {
        title: 'La Sezione sui Transatlantici MS Piłsudski e MS Batory',
        detail:
          'Un gigantesco modello in scala del leggendario transatlantico Batory lungo oltre cinque metri, accompagnato da menù di bordo, cabine ricostruite e oggetti d’epoca, illustra la vita in terza e in prima classe nell’Atlantico.'
      },
      {
        title: 'Storie della Diaspora Polacca nel Mondo (America, Brasile, Europa)',
        detail:
          'Installazioni multimediali e biografie individuali mostrano l’apporto degli emigrati polacchi — dagli operai alle figure come Maria Skłodowska-Curie, Ignacy Paderewski e Tadeusz Kościuszko — in cinque continenti.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2,5 ore',
      locationAndAccess: 'Ulica Polska 1 sul Nabrzeże Francuskie nel porto di Gdynia (a circa 20 minuti a piedi a nord della stazione Gdynia Główna).',
      publicTransport: 'Dalla stazione Gdynia Główna (treni SKM da Danzica e Sopot) partono gli autobus urbani diretti fino alla fermata Muzeum Emigracji (circa 8–10 minuti).',
      openingHoursNote: 'Aperto di norma da martedì a domenica (chiuso il lunedì, spesso con giorno d’ingresso gratuito settimanale a fascia controllata). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto a pagamento; audioguide multilingue disponibili all’ingresso. Verificare orari e tariffe sul sito ufficiale.',
      officialSite: 'https://polska1.pl',
      accessibility: 'Edificio completamente accessibile con ascensori interni, rampe e servizi dedicati.',
      tips: 'Salire anche alla piccola terrazza affacciata sul porto e concedersi una pausa nella libreria-caffetteria al piano superiore per ammirare il traffico navale reale al di là delle vetrate.',
      practicalSummary:
        'Il Museo dell’Emigrazione occupa la storica Stazione Marittima di Gdynia, raggiungibile in dieci minuti di bus dalla stazione SKM Gdynia Główna. Chiusura settimanale di norma il lunedì: verificare orari aggiornati e biglietti sul sito ufficiale.'
    },
    curiosities: [
      'Al centro del museo svetta un immenso globo interattivo circondato dai dati di emigrazione di milioni di polacchi che oggi vivono fuori dai confini nazionali ("Polonia").',
      'Le sculture delle aquile stilizzate sull’ingresso originario del 1933 furono abbattute durante la guerra e ricollocate con esattezza storica durante il recente restauro museale.'
    ],
    nearbyPlaceIds: ['gdynia-nave-dar-pomorza', 'gdynia-orlowo-e-scogliera', 'sopot-molo-gdynia']
  },
  {
    id: 'gdynia-nave-dar-pomorza',
    cityId: 'sopot-gdynia',
    voivodeshipId: 'pomerania',
    nameIt: 'Gdynia: Nave Dar Pomorza',
    namePl: 'Dar Pomorza',
    zone: 'Costa della Tripla Città: Sopot e Gdynia',
    type: 'museo',
    stars: 2,
    categories: ['storico'],
    lat: 54.5194,
    lon: 18.5542,
    description: {
      presentation:
        'Ormeggiata in permanenza lungo l’ampio Molo Południowe (Skwer Kościuszki) nel cuore marinaro di Gdynia, la magnifica fregata bianca a tre alberi Dar Pomorza ("Dono della Pomerania") è una delle navi-museo storiche più eleganti del Mar Baltico e il simbolo vivente della tradizione marinara polacca. Varo del 1909 e lunga quasi novanta metri con albero maestro alto oltre quaranta metri, servì per cinquantadue anni come nave scuola dell’Accademia Marittima di Gdynia compiendo oltre cento grandi crociere oceaniche per mezzo milione di miglia nautiche, incluso un leggendario giro del mondo tra il 1934 e il 1935. Salire a bordo dalla passerella consente di camminare lungo i ponti in tek luccicanti, scendere nei dormitori dei cadetti con le amache originali, visitare il salone del comandante in legni pregiati, la sala macchine, il ponte di comando e la cambusa.',
      historicalContext:
        'Costruita ad Amburgo nel 1909 col nome di "Prinzess Eitel Friedrich" come nave scuola della marina mercantile tedesca e ceduta alla Francia come riparazione bellica dopo la Prima guerra mondiale, l’imbarcazione fu acquistata nel 1929 grazie a una sottoscrizione pubblica degli abitanti della Pomerania polacca e ribattezzata "Dar Pomorza" nel 1930. Ritirata dal servizio attivo nel 1982 e sostituita dall’attuale nave scuola "Dar Młodzieży", dal 1983 è una popolarissima sezione galleggiante del Museo Marittimo Nazionale di Danzica.',
      artAndArchitecture:
        'Grande veliero a tre alberi armato a nave piena (fregata) in acciaio rivettato bianco e ponte in legno tek lungo 93 metri fuori tutto (bompresso incluso).',
      visitExperience:
        'Visita divertente e ricchissima di dettagli nautici per adulti e famiglie: si esplorano coperta, timone, sala macchine e locali equipaggio accanto all’altra nave museo ormeggiata sul molo, il cacciatorpediniere ORP Błyskawica.'
    },
    highlights: [
      {
        title: 'Ponte di Coperta, Timone e Alberi a Tre Ordini',
        detail:
          'Passeggiando sul ponte superiore tra argani, cordami impeccabilmente raccolti e alberi slanciati si coglie l’imponenza della manovra a vela tradizionale degli anni Trenta.'
      },
      {
        title: 'Salone Storico del Comandante e Alloggi degli Allievi',
        detail:
          'Contrastano suggestivamente la sobria camerata comune dei giovani cadetti sotto coperta con il raffinato salone ligneo dove venivano accolte le autorità nei porti di mezzo mondo.'
      },
      {
        title: 'Sala Macchine e Mostra sulle Crociere Oceaniche',
        detail:
          'Negli spazi inferiori sono esposte carte nautiche originali del giro del mondo del 1934–1935, modellini, bussole e strumenti di bordo perfettamente conservati.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Allee Jana Pawła II / Nabrzeże Pomorskie sul Molo Południowe (Skwer Kościuszki), Gdynia.',
      publicTransport: '15 minuti a piedi lungo ul. Świętojańska e Skwer Kościuszki dalla stazione SKM di Gdynia Główna.',
      openingHoursNote: 'Aperta di norma da martedì a domenica nella stagione primaverile-estiva-autunnale, con possibili orari ridotti o chiusure nei mesi invernali per manutenzione. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto gestito dal Museo Marittimo Nazionale (possibili biglietti combinati con altri siti marittimi). Verificare sul sito ufficiale.',
      officialSite: 'https://nmm.pl',
      accessibility: 'Il ponte superiore è in parte raggiungibile tramite passerella inclinata; i ponti inferiori e la sala macchine richiedono ripide scalette di bordo non accessibili in sedia a rotelle.',
      tips: 'Proseguire fino alla punta del Molo Południowe davanti all’Acquario di Gdynia per fotografare in un’unica prospettiva i tre alberi della Dar Pomorza insieme al vicino cacciatorpediniere ORP Błyskawica (classe Grom del 1937).',
      practicalSummary:
        'La nave-museo Dar Pomorza è ormeggiata a Skwer Kościuszki a quindici minuti a piedi dalla stazione di Gdynia Główna. Orari stagionali e biglietti vanno verificati sul sito ufficiale del Museo Marittimo Nazionale (nmm.pl).'
    },
    curiosities: [
      'Durante lo scoppio della Seconda guerra mondiale nel 1939 la Dar Pomorza riuscì a mettersi in salvo in Svezia, restando internata a Stoccolma con il proprio equipaggio per tutta la durata del conflitto prima di rientrare intatta a Gdynia nell’ottobre 1945.',
      'Nel 1972 e nel 1980 vinse la prestigiosa competizione internazionale delle grandi navi a vela "Operation Sail / Cutty Sark Tall Ships’ Races".'
    ],
    nearbyPlaceIds: ['gdynia-museo-dellemigrazione', 'gdynia-orlowo-e-scogliera', 'sopot-molo-gdynia']
  },
  {
    id: 'gdynia-orlowo-e-scogliera',
    cityId: 'sopot-gdynia',
    voivodeshipId: 'pomerania',
    nameIt: 'Gdynia: Orłowo e scogliera',
    namePl: 'Orłowo i Klif Orłowski',
    zone: 'Costa della Tripla Città: Sopot e Gdynia',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 54.4806,
    lon: 18.5675,
    description: {
      presentation:
        'Incastonato lungo il litorale meridionale di Gdynia, proprio al confine con la vicina Sopot, il quartiere balneare e peschereccio di Orłowo regala uno degli scenari costieri più poetici di tutto il Mar Baltico polacco: una falesia morenica alta fino a quaranta metri (Klif Orłowski) rivestita da un fitto bosco di faggi che precipita a strapiombo su una spiaggia stretta orlata di massi erratici e tronchi levigati dal mare. A poche centinaia di metri a sud della falesia, la foce del torrente Kacza e un intimo molo in legno lungo centottanta metri accolgono ancora le tradizionali barche colorate dei pescatori artigianali tirate in secca sulla sabbia. Camminare lungo la battigia dal Molo di Orłowo verso la scogliera — oppure seguire il sentiero alto nel bosco della riserva naturale Kępa Redłowska — offre scorci fotografici spettacolari e selvaggi a soli venti minuti dal centro della metropoli portuale.',
      historicalContext:
        'Nato come piccolo villaggio di pescatori denominato Adlerhorst e sviluppatosi come elegante luogo di villeggiatura estiva all’inizio del Novecento (con la costruzione del primo molo ligneo durante la Prima guerra mondiale e l’ampliamento interbellico negli anni Venti–Trenta), Orłowo attirò pittori e scrittori polacchi tra cui il celebre romanziere Stefan Żeromski, la cui casetta storica si trova ancora presso la spiaggia. La falesia rientra dal 1938 nella riserva naturale protetta di Kępa Redłowska.',
      artAndArchitecture:
        'Ambiente naturale costiero di falesia morenica in continua erosione naturale protetto a riserva naturalistica, affiancato dal piccolo molo ligneo turistico e dalle villette balneari di inizio Novecento.',
      visitExperience:
        'Passeggiata suggestiva al sorgere del sole sulla spiaggia sotto i faggi inclinati della scogliera, magari partendo a piedi lungo il bagnasciuga da Sopot fino al Molo di Orłowo.'
    },
    highlights: [
      {
        title: 'La Falesia di Orłowo (Klif Orłowski)',
        detail:
          'Parete stratificata di argille e sabbie glaciali alta oltre 40 metri continuamente modellata dalle mareggiate invernali, da ammirare sia dal basso sulla spiaggia sassosa sia dal belvedere sommitale nel bosco.'
      },
      {
        title: 'Il Molo di Orłowo e le Barche dei Pescatori',
        detail:
          'Più piccolo, tranquillo e interamente gratuito rispetto a quello di Sopot, questo pontile di legno lungo 180 metri consente la miglior vista frontale sull’intera parete verticale della scogliera.'
      },
      {
        title: 'Riserva Kępa Redłowska e Casetta di Stefan Żeromski',
        detail:
          'Dietro la spiaggia sorge l’antica dimora estiva dello scrittore Żeromski ("Domek Żeromskiego"), punto di partenza per i sentieri boscati che si spingono sopra le scogliere fino al centro di Gdynia.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Quartiere Gdynia Orłowo (accesso alla spiaggia da ul. Orłowska), tra Sopot e il centro di Gdynia.',
      publicTransport: 'Fermata ferroviaria urbana SKM "Gdynia Orłowo" (15 min a piedi lungo viale Zwycięstwa e ul. Orłowska fino al molo).',
      openingHoursNote: 'Spiaggia, molo di Orłowo e sentieri della falesia sempre accessibili tutto l’anno.',
      ticketsNote: 'Accesso interamente gratuito.',
      officialSite: 'https://www.gdynia.pl',
      accessibility: 'Il molo di Orłowo e il lungomare vicino alla foce sono abbastanza piani; il cammino sulla spiaggia sotto la scogliera avviene su sabbia mista a ciottoli, mentre i sentieri sommitali presentano tratti ripidi nel bosco.',
      tips: 'Evitare di avvicinarsi troppo direttamente alla base verticale della falesia subito dopo forti piogge o mareggiate per il naturale rischio di piccoli smottamenti di terra e massi; lo scatto migliore si ottiene dal Molo di Orłowo all’alba.',
      practicalSummary:
        'Orłowo e la sua scogliera si trovano a quindici minuti a piedi dalla fermata SKM Gdynia Orłowo (o a circa un’ora di camminata sulla sabbia da Sopot) e sono accessibili liberamente e gratuitamente tutto l’anno.'
    },
    curiosities: [
      'A causa dell’azione naturale delle onde del Baltico sui sedimenti glaciali, la parete della scogliera di Orłowo arretra mediamente di circa cinquanta centimetri ogni anno, lasciando spesso alberi e radici sospesi in bilico sul ciglio.'
    ],
    nearbyPlaceIds: ['sopot-molo-gdynia', 'gdynia-nave-dar-pomorza', 'gdynia-museo-dellemigrazione']
  },
  {
    id: 'frombork-cattedrale',
    cityId: 'frombork',
    voivodeshipId: 'pomerania',
    nameIt: 'Frombork: Cattedrale e collina',
    namePl: 'Wzgórze Katedralne',
    zone: 'Frombork e Laguna della Vistola',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico'],
    lat: 54.3571,
    lon: 19.6819,
    description: {
      presentation:
        'Sospesa su un’altura panoramica affacciata sulle acque tranquille della Laguna della Vistola, la Collina della Cattedrale di Frombork (Wzgórze Katedralne) costituisce una delle cittadelle ecclesiastiche fortificate meglio conservate dell’Europa settentrionale nonché il luogo in cui Niccolò Copernico visse oltre trent’anni, formulando la teoria eliocentrica. Racchiusa entro una cinta muraria quadrilatera quattrocentesca difesa da torri angolari, canoniche in mattoni e dall’antico campanile della Torre Radziejowski, la spianata erbosa racchiude l’austera e snella Cattedrale gotica dell’Assunzione della Beata Vergine Maria e di Sant’Andrea. Varcato l’ingresso ad archi concentrici in mattoni rossi, le alte volte stellari custodiscono altari marmorei barocchi, il monumento sepolcrale scoperto di recente di Copernico e un celebre organo seicentesco protagonista ogni estate di un festival musicale internazionale.',
      historicalContext:
        'Fondata nel 1278 dopo che il vescovo di Varmia trasferì qui la sede del proprio capitolo cattedrale, l’attuale grande chiesa in mattoni fu costruita tra il 1329 e il 1388 e fortificata contro le incursioni nei decenni successivi. Niccolò Copernico fu canonico di Frombork dal 1510 (con brevi soggiorni a Olsztyn) fino alla morte nel 1543, pubblicando poco prima di spirare il "De revolutionibus orbium coelestium". I resti dell’astronomo, a lungo dispersi sotto il pavimento, furono identificati tramite test genetici nel 2005 e solennemente risepolti nel 2010 accanto all’altare di Santa Croce.',
      artAndArchitecture:
        'Complesso cattedrale fortificato in stile gotico baltico in mattoni cotti con basilica a tre navate di uguale altezza, frontone occidentale a pinnacoli traforati e cinta muraria dotata di porte e bastioni (Torre di Copernico, Torre Radziejowski).',
      visitExperience:
        'Atmosfera di straordinaria quiete storica: si cammina tra i cortili cintati dove lavorò Copernico, si visita l’austera navata della cattedrale e si sale sull’antica Torre Radziejowski per il panorama sulla Laguna e sul cordone sabbioso della Mierzeja Wiślana.'
    },
    highlights: [
      {
        title: 'La Cattedrale Gotica e la Tomba di Niccolò Copernico',
        detail:
          'L’interno a tre navate custodisce tra i pilastri meridionali l’altare dove Copernico prestò servizio da canonico e dove dal 2010 riposano nuovamente le sue spoglie sotto una sobria lastra granitica con il modello del sistema solare.'
      },
      {
        title: 'Organo Storico e Festival Organistico Estivo',
        detail:
          'La cattedrale possiede uno degli organi più pregevoli del Baltico (costruzione seicentesca di Daniel Nitrowski più volte ampliata), dal suono cristallino ascoltabile durante i concerti estivi.'
      },
      {
        title: 'Torre Radziejowski con Pendolo di Foucault e Panorama',
        detail:
          'L’antico campanile cinquecentesco ospita al piano inferiore un grande pendolo di Foucault che dimostra la rotazione terrestre, e in cima regala una vista impareggiabile sulla Laguna della Vistola.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Katedralna 8 a Frombork, circa 35 km a nord-est di Elbląg e circa 90 km a est di Danzica (nota: inserita in sezione Pomorskie nell’elenco di riferimento, geograficamente al confine storico di Varmia e Laguna della Vistola).',
      publicTransport: 'Autobus regionali da Elbląg o da Braniewo; in estate collegamenti turistici anche via acqua sulla Laguna della Vistola da Krynica Morska.',
      openingHoursNote: 'Il complesso della Collina della Cattedrale è aperto tutto l’anno; la Cattedrale e la Torre Radziejowski osservano orari turistici ridotti nei mesi invernali e più estesi da maggio a settembre. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso al cortile erboso della collina è spesso gratuito; biglietto d’ingresso per la Cattedrale e biglietti dedicati per la Torre Radziejowski e il Planetario/Museo. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumkopernika.pl',
      accessibility: 'Il cortile della collina è agevole lungo i camminamenti pavimentati; la Cattedrale è accessibile da ingresso dedicato, mentre la Torre Radziejowski presenta scale ripide.',
      tips: 'Verificare gli orari dei concerti d’organo estivi in cattedrale (spesso domenicali) e abbinare subito la visita interna del vicino Museo di Copernico ospitato nell’ex Palazzo Vescovile dentro le stesse mura.',
      practicalSummary:
        'La Collina della Cattedrale di Frombork domina la Laguna della Vistola a trentacinque chilometri da Elbląg. Per verificare gli orari delle funzioni, le tariffe d’ingresso alla cattedrale e l’accesso alla Torre Radziejowski, consultare il sito ufficiale del complesso museale.'
    },
    curiosities: [
      'Quando gli archeologi scoprirono nel 2005 uno scheletro anziano sotto l’altare di Copernico, l’identificazione certa arrivò confrontando il DNA del cranio con quello di alcuni capelli ritrovati fra le pagine di un calendario astronomico appartenuto allo stesso Copernico e conservato a Uppsala.'
    ],
    nearbyPlaceIds: ['frombork-museo-di-copernico', 'torun-torun-casa-di-copernico', 'olsztyn-elblag-centro-storico']
  },
  {
    id: 'frombork-museo-di-copernico',
    cityId: 'frombork',
    voivodeshipId: 'pomerania',
    nameIt: 'Frombork: Museo di Copernico',
    namePl: 'Muzeum Mikołaja Kopernika',
    zone: 'Frombork e Laguna della Vistola',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 54.3568,
    lon: 19.6826,
    description: {
      presentation:
        'Alloggiato all’interno delle austere sale barocche dell’antico Palazzo dei Vescovi di Varmia sul lato orientale della cinta della Cattedrale di Frombork — e completato dal Planetario nella base della Torre Radziejowski e dallo storico Ospedale di Santo Spirito poco più in basso nella cittadina — il Museo di Niccolò Copernico approfondisce la straordinaria vita intellettuale e poliedrica dell’astronomo polacco. A differenza di una semplice casa commemorativa, l’esposizione di Frombork illumina tutti gli ambiti in cui operò il canonico-scienziato negli ultimi trent’anni della propria esistenza: dall’osservazione celeste con i celebri strumenti lignei (quadrante, triquetrum, sfera armillare ricostruiti fedelmente dalle sue descrizioni) fino al suo lavoro di medico, giurista, economista autore della legge monetaria e amministratore militare della diocesi di Varmia.',
      historicalContext:
        'Fondato nel settembre 1948 in occasione del quinto centenario vicino, il museo raccolse edizioni rare, documenti archivistici e strumenti scientifici antichi attorno ai luoghi reali di lavoro di Copernico: sul lato nord-occidentale delle stesse mura sorge infatti anche la Torre di Copernico (Baszta Kopernika), acquistata dal canonico nel 1510 e usata come abitazione sicura e deposito librario.',
      artAndArchitecture:
        'Complesso museale diffuso inserito principalmente nel Palazzo Vescovile settecentesco (ricostruito dopo le distruzioni del 1945) e nelle torri difensive medievali in mattoni del Wzgórze Katedralne.',
      visitExperience:
        'Visita erudita e affascinante che unisce strumenti scientifici rinascimentali, prime copie delle opere copernicane e la proiezione astronomica sotto la cupola del vicino planetario o la salita verso gli orizzonti sul Baltico.'
    },
    highlights: [
      {
        title: 'Ricostruzione degli Strumenti Astronomici di Copernico',
        detail:
          'Tra gli oggetti più evocativi figurano il triquetrum in legno, il quadrante solare e l’astrolabio costruiti esattamente secondo le istruzioni scritte da Copernico stesso nel "De revolutionibus".'
      },
      {
        title: 'Sezione "Copernico Medico, Economista e Difensore"',
        detail:
          'Documenta l’attività pratica meno nota del canonico: dalle ricette mediche annotate a margine dei testi fino ai suoi studi sul valore della moneta cattiva e buona e sulla riorganizzazione difensiva della Varmia.'
      },
      {
        title: 'Torre di Copernico e Planetario Storico',
        detail:
          'Oltre alle sale del Palazzo Vescovile, il percorso comprende l’accesso al piccolo planetario ricavato nella torre campanaria e il colpo d’occhio esterno sulla "Torre di Copernico" trecentesca.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Ulica Katedralna 8 (Palazzo Vescovile entro la cinta della Collina della Cattedrale di Frombork).',
      publicTransport: 'Autobus locali da Elbląg o Braniewo fino alla piazza di Frombork, poi cinque minuti in salita verso la collina fortificata.',
      openingHoursNote: 'Aperto in genere da martedì a domenica (chiuso il lunedì, con orari ridotti da ottobre ad aprile). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso specifico per il Museo o pass cumulativo con il Planetario, la Torre Radziejowski e l’ex Ospedale di Santo Spirito. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumkopernika.pl',
      accessibility: 'Il Palazzo Vescovile principale dispone di accesso facilitato al piano terra; eventuali ambienti superiori o nelle torri presentano scale storiche.',
      tips: 'Non saltare la sezione staccata presso l’antico Ospedale di Santo Spirito di Frombork (appena fuori dalle mura lungo ul. Stara), dove è esposta una rarissima collezione sulla storia della medicina e delle erbe officinali dal Medioevo all’Ottocento.',
      practicalSummary:
        'Il Museo di Copernico si trova direttamente nel Palazzo Vescovile dentro le mura della Collina della Cattedrale a Frombork ed è chiuso di norma il lunedì. Controllare tariffe combinate (Museo, Planetario, Torre e Ospedale) e orari stagionali sul sito ufficiale.'
    },
    curiosities: [
      'A dispetto dell’immagine comune dello scienziato chiuso in una torre, Copernico effettuava gran parte delle sue osservazioni celesti da un "pavimentum" aperto — una piattaforma livellata nel giardino esterno accanto alla propria canonica fuori mura — perché le finestre delle torri medievali avevano visuale troppo ristretta.',
      'Copernico era anche un apprezzato medico curante di vescovi e principi della vicina Prussia ducale.'
    ],
    nearbyPlaceIds: ['frombork-cattedrale', 'torun-torun-casa-di-copernico', 'olsztyn-castello']
  },
  {
    id: 'danzica-kartuzy-monastero-certosino',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Kartuzy: Monastero certosino',
    namePl: 'Klasztor Kartuzów',
    zone: 'Terra dei Casciubi: Kartuzy',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso'],
    lat: 54.3379,
    lon: 18.2016,
    description: {
      presentation:
        'Adagiato tra due laghi tranquilli nel cuore della regione culturale dei Casciubi (Kaszuby), trentacinque chilometri a ovest di Danzica, l’antico Monastero Certosino "Paradiso di Maria" di Kartuzy è celebre in tutta la Polonia per un tetto inconfondibile: costruito in stile barocco nel Settecento a forma di gigantesco coperchio di bara scuro, voleva ricordare ogni giorno ai monaci silenziosi e ai pellegrini l’austero motto certosino "Memento mori". Sorto nel tardo Trecento come unica grande fondazione dell’ordine di San Bruno nella Polonia settentrionale, il complesso custodisce una monumentale chiesa monastica gotica in mattoni rossi dall’interno stupefacente: stalli intagliati da maestri fiamminghi e danzichesi con figure grottesche, l’altar maggiore dorato del Seicento, splendidi paramenti in pelle di Cordova e il ricordo dei secoli di silenzio eremitico tra laghi e foreste.',
      historicalContext:
        'Fondato nel 1380–1381 grazie a una donazione del nobile casciubo Jan z Rusocina con il nome di Marienparadies ("Raj Maryi"), il monastero accolse i monaci certosini provenienti da Praga. Ampliato tra il XV e il XVIII secolo nonostante incendi e guerre svedesi, fu soppresso dalle autorità prussiane nel 1823; gli antichi eremi individuali dei monaci andarono in gran parte perduti, lasciando integra la chiesa abbaziale (oggi collegiata parrocchiale) e un’ala superstite con il refettorio.',
      artAndArchitecture:
        'Chiesa gotica monastica in mattoni a navata unica allungata coronata da copertura barocca settecentesca "a coperchio di bara" (1733) con torre-campanile lanterniforme e arredi lignei e in cuoio dorato sei-settecenteschi.',
      visitExperience:
        'Un luogo di grande suggestione artistica e spirituale dove si ammira prima la sagoma simbolica del tetto dai prati attorno al lago Klasztorne e poi il ricchissimo coro ligneo barocco dell’interno.'
    },
    highlights: [
      {
        title: 'Il Tetto Simbolico a "Coperchio di Bara" del 1733',
        detail:
          'Osservabile perfettamente dal viale lungo il vicino lago, questa copertura barocca di rame e tegole riproduce intenzionalmente il profilo di un feretro quale meditazione perpetua sulla transitorietà terrena.'
      },
      {
        title: 'Stalli del Coro Barocco e Cuoi di Cordova',
        detail:
          'All’interno gli scanni cinquecenteschi e seicenteschi in legno scuro scolpito e le rare tappezzerie parietali in cuoio impresso a foglia d’oro e argento di Mechelen testimoniano l’antico mecenatismo dell’abbazia.'
      },
      {
        title: 'Altar Maggiore e Orologio con Angelo della Morte',
        detail:
          'Un celebre meccanismo antico sul coro mostra un angelo con la falce che scandisce lo scorrere delle ore ricordando l’ammonimento monastico "Ogni ora ferisce, l’ultima uccide".'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Ulica Klasztorna 3 a Kartuzy (circa 35 km a ovest di Danzica).',
      publicTransport: 'Collegamento ferroviario regionale metropolitano (PKM) frequente da Gdańsk Wrzeszcz (e dall’aeroporto di Danzica) direttamente fino a Kartuzy (ca. 50 minuti), poi 10 min a piedi.',
      openingHoursNote: 'La collegiata è aperta di norma quotidianamente per la visita turistica al di fuori delle celebrazioni liturgiche (orari più ampi da maggio a settembre). Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla chiesa (gradita offerta); eventuale visita guidata al complesso conventuale e al Museo Casciubo vicino a tariffe contenute. Verificare sul sito ufficiale.',
      officialSite: 'https://kolegiata-kartuzy.pl',
      accessibility: 'Accesso pianeggiante all’interno della navata principale dal piazzale conventuale.',
      tips: 'Completare la visita a Kartuzy con una sosta al vicino Museo Casciubo (Muzeum Kaszubskie) per scoprire la lingua, i ricami policromi e gli strumenti tradizionali della cultura locale casciuba.',
      practicalSummary:
        'La Collegiata del Monastero Certosino di Kartuzy dista meno di un’ora di treno PKM da Danzica Wrzeszcz ed è visitabile gratuitamente fuori dagli orari delle messe. Controllare eventuali orari ridotti invernali sul sito parrocchiale.'
    },
    curiosities: [
      'Il nome stesso della città di Kartuzy deriva direttamente dal termine polacco per i monaci certosini ("Kartuzi"), che diedero impulso alla nascita del borgo accanto al loro monastero boschivo.'
    ],
    nearbyPlaceIds: ['danzica-kartuzy-laghi-di-kashubia', 'gdn-dlugi-targ', 'gdn-santa-maria']
  },
  {
    id: 'danzica-kartuzy-laghi-di-kashubia',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Kartuzy: Laghi di Kashubia',
    namePl: 'Jeziora Kaszubskie',
    zone: 'Terra dei Casciubi: Kartuzy',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 54.2735,
    lon: 18.1286,
    description: {
      presentation:
        'Subito oltre le colline di Kartuzy, la regione chiamata "Svizzera Casciuba" (Szwajcaria Kaszubska) schiude uno dei paesaggi lacustri e morenici più pittoreschi della Polonia: decine di laghi glaciali allungati e cristallini — tra cui il Lago Klasztorne, il Lago Raduńskie Dolne e Górne, il Lago Ostrzyckie e il Lago Brodno — serpeggiano come veri fiordi verdi tra boschi di faggi, prati ondulati e pendii che culminano nel colle di Wieżyca (329 m), massima vetta dell’intera pianura centro-europea tra gli Urali e i Pirenei. Tutelata dal Parco Paesaggistico Casciubo (Kaszubski Park Krajobrazowy), la zona offre un circuito panoramico celebre ("Droga Kaszubska") lungo strette lingue di terra fra acque specchiate, pontili in legno, piccoli borghi tradizionali e sentieri per kayak e trekking immersi nella tradizione vivente della minoranza culturale casciuba.',
      historicalContext:
        'Modellata dall’ultimo ritiro della calotta glaciale scandinava circa dodicimila anni fa, l’area lasciò lunghe valli subglaciali strette e profonde trasformate nei "Cerchi dei Laghi di Radunia" ("Kółko Raduńskie"). Il territorio ha mantenuto per secoli un forte legame con la cultura popolare casciuba — dotata di propria lingua regionale tutelata — ed è protetto dal Parco Paesaggistico Casciubo istituito nel 1983.',
      artAndArchitecture:
        'Sistema naturale di laghi nastriformi post-glaciali, morene boschive, la "Strada Casciuba" panoramica fra gli specchi d’acqua e punti belvedere tra cui la torre sulla cima boscosa di Wieżyca.',
      visitExperience:
        'Giornata all’aria aperta tra la passeggiata panoramica lungo la Droga Kaszubska tra Chmielno e Ostrzyce, il noleggio di un kayak sul circuito del fiume Radunia o la salita alla torre panoramica sul monte Wieżyca.'
    },
    highlights: [
      {
        title: 'La Strada Casciuba (Droga Kaszubska) e il Villaggio di Chmielno',
        detail:
          'Un tracciato panoramico di circa sedici chilometri corre tra istmi boscosi e ponti sospesi tra i laghi Kłodno, Białe e Raduńskie, toccando Chmielno con lo storico laboratorio tradizionale di ceramica casciuba della famiglia Necel.'
      },
      {
        title: 'Circuito Idroviario del Kółko Raduńskie',
        detail:
          'Un percorso ad anello di oltre quaranta chilometri attraverso quattordici laghi collegati da brevi canali navigabili, amatissimo dai praticanti di canoa e barca a vela di deriva.'
      },
      {
        title: 'Collina di Wieżyca (329 m s.l.m.) e Belvedere Złota Góra',
        detail:
          'Dalla torre lignea in cima al rilievo di Wieżyca — o dallo sperone panoramico di Złota Góra sopra il lago Brodno Wielkie — la vista spazia sull’intero mosaico di foreste e specchi d’acqua.'
      }
    ],
    practical: {
      recommendedTime: 'Mezza giornata – 1 giornata intera',
      locationAndAccess: 'Tra Kartuzy, Chmielno, Ostrzyce e Wieżyca, a circa 35–50 km a ovest/sud-ovest di Danzica.',
      publicTransport: 'I treni regionali PKM collegano Danzica Wrzeszcz con Kartuzy e con la stazione "Wieżyca" (sulla linea verso Kościerzyna); per percorrere agevolmente l’intera Droga Kaszubska e i piccoli villaggi tra i laghi l’auto o la bicicletta risultano molto più comode.',
      openingHoursNote: 'Il parco paesaggistico, i laghi e la Strada Casciuba sono sempre accessibili; laboratori artigianali locali, noleggi di barche e la torre di Wieżyca seguono orari stagionali più ampi da maggio a settembre. Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso libero e gratuito all’intero comprensorio naturalistico (piccolo biglietto per la torre panoramica di Wieżyca o per musei locali).',
      officialSite: 'https://kaszubskipark.pl',
      accessibility: 'I belvedere stradali principali lungo Złota Góra e Chmielno sono accessibili in auto; i sentieri escursionistici nel bosco di Wieżyca presentano fondo naturale in pendenza.',
      tips: 'Fermarsi a Chmielno per provare i piatti tradizionali casciubi a base di pesce di lago (coregone e persico) e visitare la storica bottega dei ceramisti Necel, attiva da generazioni.',
      practicalSummary:
        'I Laghi di Kashubia attorno a Kartuzy e Chmielno formano un comprensorio naturale sempre aperto gratuitamente a meno di un’ora da Danzica, esplorabile in treno PKM fino a Kartuzy/Wieżyca o lungo la Strada Casciuba in auto e bicicletta.'
    },
    curiosities: [
      'A Szymbark, proprio ai piedi dei laghi e del colle di Wieżyca, si trova un celebre parco tematico con "la tavola di legno più lunga del mondo" ricavata da un unico gigantesco tronco di abete Douglas e una celebre "casa capovolta".',
      'I Casciubi parlano una lingua slava occidentale riconosciuta ufficialmente in Polonia come lingua regionale, presente sui cartelli stradali bilingui di tutta la zona.'
    ],
    nearbyPlaceIds: ['danzica-kartuzy-monastero-certosino', 'gdn-dlugi-targ', 'slowinski-parco']
  },
  {
    id: 'sopot-gdynia-penisola-di-hel',
    cityId: 'sopot-gdynia',
    voivodeshipId: 'pomerania',
    nameIt: 'Penisola di Hel',
    namePl: 'Półwysep Helski',
    zone: 'Penisola di Hel e Costa Occidentale',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 54.6852,
    lon: 18.6725,
    description: {
      presentation:
        'Stretta striscia di sabbia dorata e pinete profumate lunga trentaquattro chilometri e larga in alcuni punti meno di duecento metri, la Penisola di Hel (Półwysep Helski) si protende dalla costa della Pomerania nel Mar Baltico come un braccio sottile che racchiude a sud la placida Baia di Puck e si affaccia a nord sul mare aperto. Percorrerla fino alla punta estrema è un’esperienza geografica unica: dalla stessa strada o dal trenino costiero si vede letteralmente l’acqua blu su entrambi i lati, con il mare ventoso e battuto dalle onde verso il Baltico aperto e lagune basse, calme e ideali per windsurf e kitesurf sul lato interno della baia. Tra Chałupy, Jastarnia, Jurata e la cittadina di pescatori di Hel sulla punta, l’atmosfera estiva mescola pinete marittime selvagge, spiagge larghissime di sabbia finissima, antichi bunker difensivi del 1939 e porticcioli colorati.',
      historicalContext:
        'Formatasi in epoca post-glaciale attraverso il continuo apporto di sabbie trasportate dalle correnti marine litoranee da ovest verso est (in origine una serie di isole basse saldate tra loro nei secoli XVII–XVIII), la penisola assunse enorme rilievo strategico fra le due guerre mondiali come "Regione Fortificata di Hel", ultima posizione dell’esercito polacco sulla costa a capitolare nel settembre-ottobre 1939 dopo oltre un mese d’assedio.',
      artAndArchitecture:
        'Freccia litoranea naturale protetta dal Parco Paesaggistico Nadmorski, attrezzata con una spettacolare pista ciclabile panoramica lungo tutti i 34 chilometri, bunker costieri novecenteschi e l’antico borgo marinaro di Hel.',
      visitExperience:
        'Traversata panoramica in treno regionale, bicicletta o battello estivo da Danzica/Sopot fino alla punta sabbiosa di "Punta Hel" ("Początek Polski"), con passeggiata tra le passerelle in legno tra le dune.'
    },
    highlights: [
      {
        title: 'La Punta Estrema ("Cypel Helski" — Inizio della Polonia)',
        detail:
          'All’estremità orientale della cittadina di Hel un lungo percorso su passerelle sopraelevate attraversa le dune di sabbia bianca protette fino al punto geografico in cui le onde della Baia di Puck incontrano il Mar Baltico aperto.'
      },
      {
        title: 'Spiagge Oceaniche e Lagune da Kitesurf (Chałupy–Jastarnia)',
        detail:
          'Sul lato esterno della penisola corrono oltre trenta chilometri continui di sabbia fine e pinete, mentre sul lato interno poco profondo della baia di Puck centinaia di vele colorate danzano sull’acqua.'
      },
      {
        title: 'Santuario delle Foche (Fokarium) e Museo della Difesa Costiera a Hel',
        detail:
          'A Hel sorgono la celebre stazione di ricerca marina dedicata alla salvaguardia della foca grigia del Baltico e i bunker d’artiglieria navale "Schleswig-Holstein" del Museo della Difesa Costiera.'
      }
    ],
    practical: {
      recommendedTime: 'Mezza giornata – 1 giornata intera',
      locationAndAccess: 'Si stacca dalla terraferma a Władysławowo estendendosi per 34 km verso sud-est fino alla cittadina di Hel.',
      publicTransport: 'Linea ferroviaria panoramica diretta da Gdynia Główna fino a Hel (ca. 1 ora e 45 minuti); in estate sono attivi anche i comodissimi traghetti passeggeri diretti ("Tramwaj Wodny") dai porti di Danzica, Sopot e Gdynia fino al porto di Hel.',
      openingHoursNote: 'La penisola, le spiagge e il Cypel Helski sono sempre accessibili tutto l’anno; il Fokarium e i musei militari aprono con orari stagionali più ampi da maggio a settembre. Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso alle spiagge, alle passerelle sulla punta e alle pinete interamente gratuito; ingressi contenuti solo per il Fokarium o i musei militari di Hel.',
      officialSite: 'https://gohel.pl',
      accessibility: 'Le passerelle lignee che raggiungono la punta del Cypel Helski e i marciapiedi delle cittadine costiere rendono comoda l’esplorazione senza grandi barriere.',
      tips: 'Nei fine settimana soleggiati di luglio e agosto l’unica strada carrozzabile presenta spesso lunghe code: il treno da Gdynia o il battello da Danzica/Sopot restano l’opzione di gran lunga più veloce e suggestiva (e sul treno è spesso possibile caricare la bici).',
      practicalSummary:
        'La Penisola di Hel si raggiunge senza traffico in treno diretto da Gdynia o in battello estivo da Danzica e Sopot. Spiagge, pinete e la passerella panoramica sulla punta estrema di Cypel Helski sono accessibili gratuitamente in ogni momento dell’anno.'
    },
    curiosities: [
      'A causa delle correnti e delle mareggiate invernali, l’istmo sabbioso attorno a Kuźnica è stato più volte tagliato dalle acque nei secoli passati e viene tuttora protetto con ripascimenti naturali e palificate.',
      'Il tracciato ferroviario lungo la stretta lingua di sabbia è stato immortalato dagli appassionati di fotografia di tutta Europa perché in alcuni tratti sembra correre letteralmente sospeso tra due mari.'
    ],
    nearbyPlaceIds: ['sopot-gdynia-hel-faro', 'gdynia-orlowo-e-scogliera', 'sopot-molo-gdynia']
  },
  {
    id: 'sopot-gdynia-hel-faro',
    cityId: 'sopot-gdynia',
    voivodeshipId: 'pomerania',
    nameIt: 'Hel: Faro',
    namePl: 'Latarnia morska',
    zone: 'Penisola di Hel e Costa Occidentale',
    type: 'monumento',
    stars: 2,
    categories: ['storico'],
    lat: 54.6001,
    lon: 18.8091,
    description: {
      presentation:
        'Immerso in una profumata pineta costiera a poche centinaia di metri dall’estremità della Penisola di Hel, il Faro di Hel (Latarnia Morska Hel) svetta con il suo fusto ottagonale in mattoni rossi alto oltre quaranta metri al di sopra delle chiome dei pini silvestri, guidando da quasi due secoli le navi dirette ai grandi porti della Baia di Danzica. Salendo lungo l’interna scala a chiocciola di duecento gradini fino alla galleria panoramica attorno alla lanterna cilindrica verde-vetrata si apre uno spettacolo geografico indimenticabile: a perdita d’occhio si abbracciano la curva sottile e boscosa della penisola sabbiosa, il contrasto cromatico tra la Baia di Puck e l’orizzonte aperto del Mar Baltico e, nelle giornate limpide, persino la sagoma lontana della Tripla Città e delle gru portuali di Gdynia e Danzica sull’altra sponda.',
      historicalContext:
        'Già dal XVII secolo segnali luminosi notturni a carbone guidavano i navigatori sulla punta di Hel; il primo grande faro in muratura circolare fu costruito nel 1826–1827 dalle autorità prussiane e rimase attivo fino al settembre 1939, quando venne fatto saltare dai genieri polacchi affinché non fungesse da punto di mira per le corazzate tedesche che bombardavano la penisola. L’attuale slanciata torre ottagonale in mattoni rossi fu ricostruita nel 1942 su progetto analogo a breve distanza dalle vecchie fondamenta.',
      artAndArchitecture:
        'Torre di segnalazione marittima ottagonale alta 41,5 metri in laterizio rosso a vista con galleria metallica aggettante e lanterna sommitale dotata di lente rotante.',
      visitExperience:
        'Tappa brevissima ma gratificante in mezzo alla pineta di Cypel Helski, da abbinare subito dopo la passeggiata sulla punta sabbiosa dell’estremità della penisola.'
    },
    highlights: [
      {
        title: 'Galleria Panoramica a 360° sulla Punta del Baltico',
        detail:
          'Posta a quasi quaranta metri d’altezza sopra il bosco di pini costieri, offre la miglior vista d’insieme sulla forma a falce della Penisola di Hel e sul traffico delle grandi navi mercantili nel golfo.'
      },
      {
        title: 'Architettura Ottagonale in Mattoni e Scala Storica',
        detail:
          'L’ascesa interna all’interno del cilindro murario fino alla camera di servizio della lanterna permette di osservare da vicino le spesse pareti in laterizio costruite per resistere ai venti baltici.'
      },
      {
        title: 'Connessione al Sentiero dei Bunker e al Cypel Helski',
        detail:
          'Attorno al faro nella pineta sopravvivono resti delle vecchie postazioni difensive costiere del 1939–1945 e inizia il sentiero naturalistico che porta in quindici minuti alle spiagge della punta estrema.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti',
      locationAndAccess: 'Ulica Bałtycka / sentiero boschivo a circa 15–20 minuti a piedi dal porto e dalla stazione ferroviaria di Hel.',
      publicTransport: 'Arrivo in treno regionale alla stazione di Hel o in battello turistico estivo al porto di Hel, poi passeggiata pianeggiante nel bosco lungo le indicazioni per "Latarnia Morska".',
      openingHoursNote: 'Aperto al pubblico di norma tutti i giorni nella stagione turistica (da maggio a settembre/ottobre), con apertura limitata o su prenotazione/festività nei mesi più freddi. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto per l’ascesa alla galleria panoramica. Verificare sul sito ufficiale.',
      officialSite: 'https://gohel.pl',
      accessibility: 'La torre storica è accessibile solo tramite ripida scala a chiocciola interna priva di ascensore.',
      tips: 'Nelle giornate limpide salire al faro a metà pomeriggio per avere il sole alle spalle fotografando l’estremità bianca del Cypel Helski e l’azzurro della baia di Danzica.',
      practicalSummary:
        'Il Faro di Hel sorge nella pineta a quindici minuti a piedi dal centro di Hel (raggiungibile in treno da Gdynia o traghetto estivo). Controllare l’apertura stagionale alle salite e le tariffe sul sito turistico ufficiale di Hel.'
    },
    curiosities: [
      'A causa delle sue dimensioni e dell’altezza sulla pianura marina sabbiosa, la luce bianca rotante del Faro di Hel è visibile di notte in condizioni ottimali fino a circa 18 miglia nautiche (oltre 33 chilometri) in mare aperto.',
      'Poco distante dall’attuale torre, le fondazioni del precedente faro del 1827 sono ancora rintracciabili nella pineta sotto forma di un piccolo memoriale.'
    ],
    nearbyPlaceIds: ['sopot-gdynia-penisola-di-hel', 'gdynia-nave-dar-pomorza', 'gdynia-orlowo-e-scogliera']
  },
  {
    id: 'slowinski-parco',
    cityId: 'leba-slowinski',
    voivodeshipId: 'pomerania',
    nameIt: 'Łeba: Dune mobili',
    namePl: 'Ruchome wydmy · Parco nazionale Słowiński',
    zone: 'Łeba e Parco Nazionale Słowiński',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    lat: 54.7568,
    lon: 17.4192,
    description: {
      presentation:
        'Lungo la costa centrale della Pomerania a ovest di Łeba, stretto tra l’azzurro scintillante del Mar Baltico e le acque palustri del grande Lago Łebsko, il Parco Nazionale Słowiński custodisce uno dei fenomeni naturali più surreali d’Europa: un autentico deserto di dune di sabbia bianca e finissima modellato dal vento che avanza lentamente verso est inghiottendo le foreste costiere. Sopra tutte domina la maestosa Duna Łącka (Wydma Łącka), che raggiunge i trenta-quaranta metri di altezza e si sposta ogni anno di diversi metri spinta dai venti marini occidentali, lasciando dietro di sé suggestivi "cimiteri di alberi" spogliati dalle sabbie. Salire a piedi nudi sulla cresta ventosa della duna permette di trovarsi sospesi fra due orizzonti d’acqua: da un lato la distesa oceanica bianca delle onde baltiche, dall’altro la vasta laguna di Łebsko e le pinete verdi.',
      historicalContext:
        'Formatosi dopo il ritiro dei ghiacciai lungo l’antico cordone litoraneo che chiuse le lagune costiere di Łebsko e Gardno, questo sistema dunale spettacolare è tutelato dal 1967 con l’istituzione dello Słowiński Park Narodowy — dichiarato nel 1977 Riserva della Biosfera UNESCO — che prende nome dall’antica popolazione slava locale degli Słowińcy, la cui cultura rurale sopravvive nel vicino museo etnografico di Kluki.',
      artAndArchitecture:
        'Ecosistema protetto di cordoni dunali mobili attivi ("Ruchome wydmy"), torbiere costiere, laghi salmastri e foreste paludose, dotato di stazioni di noleggio biciclette ed ex base missilistica tedesca lungo la pista d’accesso di Rąbka.',
      visitExperience:
        'Escursione indimenticabile di mezza giornata partendo da Łeba/Rąbka (a piedi, in bicicletta o con i navettini elettrici fino ai piedi della Duna Łącka), proseguendo poi a piedi nudi lungo le creste fino al ritorno in riva al Mar Baltico.'
    },
    highlights: [
      {
        title: 'La Duna Łącka (Wydma Łącka) e le Creste Bianche',
        detail:
          'Con i suoi oltre 30 metri d’altezza e centinaia di metri di fronte sabbioso aperto, regala la sensazione straniante di trovarsi nel Sahara sulle sponde di un mare nordico.'
      },
      {
        title: 'Il "Cimitero degli Alberi" e il Lago Łebsko',
        detail:
          'Sul versante sopravento e ai margini dell’avanzamento sabbioso spuntano tronchi contorti e imbiancati di pini riemersi dopo esser stati sommersi per decenni dalla duna in movimento.'
      },
      {
        title: 'Museo dei Villaggi Słowińcy a Kluki e Duna Czołpińska',
        detail:
          'Sul lato occidentale del parco si visitano sia la meno affollata ma altrettanto scenografica Duna Czołpińska vicino al faro di Czołpino, sia le tipiche case a graticcio bianco e nero di Kluki.'
      }
    ],
    practical: {
      recommendedTime: '3–4 ore (includendo il percorso Rąbka–Duna Łącka–spiaggia e ritorno)',
      locationAndAccess: 'Ingresso principale per le dune mobili a Rąbka (circa 2 km a ovest del centro di Łeba), a circa 100 km a nord-ovest di Danzica.',
      publicTransport: 'In estate e alta stagione treni regionali diretti fino alla stazione di Łeba (via Lębork da Danzica/Gdynia); tutto l’anno bus regionali da Lębork fino a Łeba, quindi 30 min a piedi fino all’ingresso del parco a Rąbka.',
      openingHoursNote: 'Il parco è accessibile dall’alba al tramonto tutto l’anno (i servizi di trasporto elettrico interno da Rąbka alla duna operano in genere da aprile/maggio a ottobre). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso obbligatorio al Parco Nazionale Słowiński nella stagione turistica (da aprile/maggio a ottobre) e tariffa separata per l’eventuale navetta elettrica o bicicletta a noleggio da Rąbka. Verificare sul sito ufficiale.',
      officialSite: 'https://slowinski.parknarodowy.com',
      accessibility: 'La pista ciclabile e carrabile da Rąbka fin sotto la duna (ca. 5,5 km) è compatta e servita anche da navette elettriche adatte a chi non desidera camminare a lungo; la salita finale sulla sabbia sciolta della Duna Łącka richiede però buon passo.',
      tips: 'Andare fino alla Duna Łącka in bicicletta o con il bus elettrico da Rąbka, attraversare a piedi le creste verso il mare e rientrare verso Łeba camminando direttamente sulla battigia compatta in riva al Mar Baltico: si risparmia la monotonia del ritorno sullo stesso sentiero nel bosco.',
      practicalSummary:
        'Le Dune Mobili di Łeba si raggiungono dall’ingresso di Rąbka (via treno o bus per Łeba) percorrendo poi 5,5 km tra foresta e laguna a piedi, in bici o in navetta elettrica. Consultare orari delle biglietterie stagionali e norme del Parco Nazionale sul sito ufficiale.'
    },
    curiosities: [
      'A seconda della forza e direzione dei venti costieri annuali, le grandi dune mobili di Słowiński avanzano mediamente tra i tre e i dieci metri l’anno verso est e sud-est.',
      'Durante la Seconda guerra mondiale il tratto di spiaggia di Rąbka ospitò un poligono militare segreto tedesco per il test di razzi meteorologici e sperimentali, oggi ricordato da un piccolo museo all’aperto lungo la strada verso la duna.'
    ],
    nearbyPlaceIds: ['sopot-gdynia-penisola-di-hel', 'danzica-kartuzy-laghi-di-kashubia', 'gdn-dlugi-targ']
  }
];
