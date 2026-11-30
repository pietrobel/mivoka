import { Place } from '../../types/guide';

export const PLACES_V03: Place[] = [
  // ============================================================================
  // ŚWIĘTOKRZYSKIE (SANTACROCE) — 19 LUOGHI (idx 173..191)
  // ============================================================================
  {
    id: 'kielce-palazzo-vescovi',
    cityId: 'kielce',
    voivodeshipId: 'santacroce',
    nameIt: 'Kielce: Palazzo dei vescovi di Cracovia',
    namePl: 'Pałac Biskupów Krakowskich',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.8692,
    lon: 20.6275,
    description: {
      presentation:
        'Eretto sulla cima della Collina della Cattedrale (Wzgórze Zamkowe) nel centro di Kielce, l’antico Palazzo dei Vescovi di Cracovia rappresenta il più integro esempio di residenza magnatizia del primo barocco polacco ("stile di Vasa") giunto fino ai giorni nostri. Edificato nella prima metà del Seicento come sfarzosa dimora estiva e centro amministrativo dei ricchi beni episcopali nei monti Świętokrzyskie, l’edificio colpisce per il contrasto severo fra le massicce torri angolari a copertura aguzza, le spesse mura in pietra arenaria e l’elegante loggia centrale a tre arcate aperta verso la città, coronata dallo stemma di Jakub Zadzik. All’interno gli appartamenti dei vescovi custodiscono autentici soffitti lignei a cassettoni dipinti dall’officina di Tomasz Dolabella, fregi ad affresco celebranti i trattati di pace polacchi, camini marmorei di Chęciny e collezioni d’arte dal XVII al XVIII secolo. Alle spalle del palazzo si dispiega infine un luminoso giardino all’italiana terrazzato con viste sulle colline boscose.',
      historicalContext:
        'Il complesso fu commissionato dal vescovo di Cracovia Jakub Zadzik, gran cancelliere della Corona sotto Ladislao IV Vasa, e costruito tra il 1637 e il 1644 probabilmente su disegno dell’architetto reale Giovanni Battista Trevano insieme al capomastro Tommaso Poncino. La scelta architettonica del "palazzo fortezza" con quattro torri angolari rispondeva tanto alla rappresentanza diplomatica quanto alla sicurezza dei tesori vescovili durante i torbidi seicenteschi. Nazionalizzato dallo Stato nel 1789 per decisione della Grande Dieta, ospitò dal 1816 la prima scuola superiore tecnica della Polonia (Akademia Górnicza) voluta da Stanisław Staszic e, nel settembre 1914, il quartier generale di Józef Piłsudski. Dal 1971 è la sede rappresentativa principale del Museo Nazionale di Kielce.',
      artAndArchitecture:
        'Architettura residenziale del barocco vasa di matrice italo-polacca, caratterizzata da corpo compatto con loggia porticata, torri angolari poligonali, soffitti a cassettoni e marmi locali di Chęciny.',
      visitExperience:
        'Visita agli appartamenti monumentali al piano nobile abbinabile subito alla pinacoteca interna e al giardino all’italiana retrostante.'
    },
    highlights: [
      {
        title: 'Sale storiche e soffitti di Tomasz Dolabella',
        detail:
          'Negli appartamenti cardinalizi spiccano la Prima Sala da Pranzo e la Sala delle Udienze con grandi tavole dipinte incastonate nei soffitti a cassettoni originali, raffiguranti il trattato di Poljanovka e il processo parlamentare agli ariani del 1638.'
      },
      {
        title: 'Loggia vasa e facciata sui giardini',
        detail:
          'Sul fronte occidentale si apre la celebre loggia a tre archi in marmo rosa di Bolechowice e pietra di Szydłowiec, rivolta direttamente sulle aiuole geometriche di bosso, sui frutteti e sugli orti ricostruiti del giardino all’italiana.'
      },
      {
        title: 'Santuario di Józef Piłsudski e galleria artistica',
        detail:
          'Al pianterreno alcune sale conservano la memoria della formazione delle Legioni Polacche nell’agosto-settembre 1914 e ritratti storici della nobiltà polacca dal Sei all’Ottocento.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore inclusi i giardini all’italiana',
      locationAndAccess: 'In Plac Zamkowy 1 nel centro storico di Kielce, a 15 minuti a piedi dalla stazione ferroviaria centrale.',
      publicTransport: 'Numerose linee di autobus urbani fermano lungo ul. Jana Pawła II o al vicino Plac Artystów.',
      openingHoursNote: 'Aperto da martedì a domenica; chiuso il lunedì e nei principali festivi. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto unico per gli Interni Storici e la Galleria di Pittura Polacca (spesso ingresso gratuito alle mostre permanenti la domenica); giardino esterno accessibile gratuitamente in stagione. Verificare sul sito ufficiale.',
      officialSite: 'https://mnki.pl',
      accessibility: 'Il piano terra e il giardino hanno percorsi accessibili; il piano nobile storico è servito da ausili per l’accesso ma presenta soglie d’epoca.',
      tips: 'Prenotare in biglietteria la combinazione con la vicina Galleria di Arte Antica e di Pittura Polacca XIX-XX secolo ospitata nello stesso complesso.',
      practicalSummary:
        'Il Palazzo dei Vescovi di Cracovia a Kielce osserva la chiusura settimanale del lunedì e varia gli orari fra stagione estiva e invernale. Le sale nobiliari al piano superiore sono visitabili anche con audioguida e in alcune domeniche l’accesso permanente è gratuito. Orari stagionali, giorni di chiusura e tariffe aggiornate vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il palazzo di Kielce è l’unico palazzo vescovile seicentesco polacco a non aver subito ricostruzioni neoclassiche o devastazioni belliche irreversibili, conservando gli interni originali vasa.',
      'La vicina Accademia Mineraria fondata al suo interno nel 1816 fu l’antenata diretta della celebre Università AGH di Cracovia.'
    ]
  },
  {
    id: 'kielce-kielce-cattedrale',
    cityId: 'kielce',
    voivodeshipId: 'santacroce',
    nameIt: 'Kielce: Cattedrale',
    namePl: 'Katedra Wniebowzięcia NMP',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico'],
    lat: 50.8696,
    lon: 20.6285,
    description: {
      presentation:
        'Adiacente al Palazzo dei Vescovi sulla cima della collina storica cittadina, la Basilica Cattedrale dell’Assunzione della Beata Vergine Maria è la principale chiesa di Kielce e uno scrigno d’arte sacra dal XII al XIX secolo. Pur mostrando all’esterno una sobria mole tardo-barocca e neobarocca con due torrette in facciata e una massiccia torre campanaria ottocentesca isolata accanto al sagrato, l’interno a tre navate colpisce per l’imponente decorazione pittorica e scultorea, la ricchezza dei marmi policromi delle cave di Chęciny e l’intenso gioco di stucchi dorati. Oltre all’altare maggiore barocco opera di Antoni Frączkiewicz (1728–1730) che incornicia l’antica icona miracolosa cinquecentesca di Nostra Signora delle Grazie di Kielce, la cattedrale custodisce un prezioso tesoro con reliquiari gotici, paramenti d’oro donati dai vescovi cracoviani e la raffinata statua cinquecentesca di Santa Barbara scolpita in un unico blocco di galena piombifera dai minatori della vicina Karczówka.',
      historicalContext:
        'Le origini risalgono al 1171, quando il vescovo di Cracovia Gedko fece costruire su questa altura una collegiata romanica in pietra da taglio. Distrutta dai Tartari nel XIII secolo e poi riedificata e ampliata dai successivi presuli tra cui Piotr Tomicki e Jerzy Radziwiłł, la chiesa assunse l’attuale maestoso impianto barocco a tre navate nella prima metà del Settecento grazie agli interventi dei vescovi Felicjan Konstanty Szaniawski e Andrzej Stanisław Załuski. Nel 1805 divenne sede della nuova Diocesi di Kielce, nel 1970 ricevette il titolo di basilica minore da Paolo VI e nel giugno 1991 accolse la visita pastorale di Giovanni Paolo II.',
      artAndArchitecture:
        'Nucleo originario romanico del XII secolo inglobato in una basilica barocca a tre navate ricoperta di affreschi ottocenteschi e arredi marmorei di scuola locale.',
      visitExperience:
        'Tappa contigua al Palazzo dei Vescovi lungo il piazzale panoramico della Collina della Cattedrale, con vista aperta sul centro cittadino.'
    },
    highlights: [
      {
        title: 'Altare maggiore barocco e Madonna delle Grazie',
        detail:
          'Il monumentale altare progettato nel 1728 da Antoni Frączkiewicz custodisce la venerata tavola tardo-cinquecentesca della Madonna di Kielce incoronata nel 1991 da Giovanni Paolo II, circondata da statue dorate di santi vescovi.'
      },
      {
        title: 'Statua in galena e reliquiario romanico in sacrestia',
        detail:
          'Tra i tesori più singolari spicca un grande reliquiario con frammenti romanici della fondazione del XII secolo e le lapidi in marmo rosso locale dei vescovi ed ecclesiastici della collegiata, compreso un bassorilievo rinascimentale di Elżbieta Zebrzydowska.'
      },
      {
        title: 'Torre campanaria e belvedere sulla collina',
        detail:
          'Sul piazzale davanti alla chiesa sorge l’alta torre campanaria in pietra e mattoni storicista di fine Ottocento e il passaggio verso la scalinata panoramica che collega il colle con le vie commerciali di Kielce.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti in abbinamento al Palazzo dei Vescovi',
      locationAndAccess: 'In Plac Najświętszej Maryi Panny 3, esattamente accanto all’ingresso del Palazzo dei Vescovi di Cracovia.',
      publicTransport: 'A 15 minuti a piedi dalla stazione ferroviaria Kielce Główna o raggiungibile con i bus cittadini fino a ul. Jana Pawła II.',
      openingHoursNote: 'Aperta quotidianamente dall’alba alla sera per culto e visite; il Tesoro della Cattedrale apre generalmente su richiesta o in fasce ridotte. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso alla navata della Cattedrale è gratuito; eventuale contributo simbolico per visite guidate al Tesoro.',
      officialSite: 'https://katedra.kielce.pl',
      accessibility: 'Accesso agevole al piano delle navate dall’ingresso laterale privo di scale ripide.',
      tips: 'Osservare attentamente le colonne e gli altari laterali realizzati in marmo "Bolechowice" e "Zygmuntówka", tipici materiali lapidei pregiati estratti da secoli nei monti Świętokrzyskie.',
      practicalSummary:
        'La Cattedrale di Kielce è visitabile gratuitamente tutto il giorno al di fuori degli orari delle sante messe parrocchiali. La visita individuale non richiede prenotazione; chi desidera accedere al Tesoro della Sacrestia o organizzare una visita di gruppo deve contattare anticipatamente l’ufficio parrocchiale. Orari delle funzioni e dettagli di apertura vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Una delle iscrizioni più antiche della cattedrale ricorda la costruzione originaria del 1171 da parte del vescovo Gedko, facendo di questo sito uno dei punti cristiani più antichi dell’altopiano della Piccola Polonia.',
      'Proprio sul colle della cattedrale si trova una targa che rievoca il passaggio di Giovanni Paolo II e i grandi lavori di consolidamento ottocenteschi.'
    ]
  },
  {
    id: 'kielce-kielce-museo-nazionale',
    cityId: 'kielce',
    voivodeshipId: 'santacroce',
    nameIt: 'Kielce: Museo Nazionale',
    namePl: 'Muzeum Narodowe',
    zone: 'Territorio regionale',
    type: 'museo',
    stars: 1,
    categories: ['artistico'],
    lat: 50.8693,
    lon: 20.6272,
    description: {
      presentation:
        'Ospitato principalmente negli appartamenti storici e nell’ala nord del Palazzo dei Vescovi di Cracovia oltre che in sedi distaccate cittadine e regionali (tra cui l’ex sinagoga-sede della Pittura Contemporanea e la villa di Henryk Sienkiewicz a Oblęgorek), il Museo Nazionale di Kielce (Muzeum Narodowe w Kielcach) custodisce uno dei patrimoni artistici più importanti dell’entroterra polacco. Oltre agli interni seicenteschi vescovili, il percorso espositivo permanente nell’ala delle gallerie dispiega una splendida selezione della Pittura Polacca dal XVII al XXI secolo e delle Arti Decorative europee. Nelle sale rinnovate sfilano ritratti sarmati, tele celebri del realismo e del simbolismo ottocentesco di Józef Szermentowski (pittore nativo della zona), Olga Boznańska, Jacek Malczewski, Stanisław Wyspiański, Józef Chełmoński e Julian Fałat, accanto a ceramiche pregiate di Ćmielów, porcellane di Meissen, vetri e oreficeria sacra. Il museo vanta inoltre un ricco Gabinetto Numismatico e una collezione etnografica e archeologica dedicata ai monti Świętokrzyskie.',
      historicalContext:
        'Le radici del museo risalgono al 1908, quando l’Associazione Polacca degli Amici delle Scienze Regionali (PTK) aprì a Kielce il primo museo civico grazie alle donazioni della nobiltà locale e della borghesia. Trasferito dal 1971 negli spazi prestigiosi del Palazzo dei Vescovi, l’istituto ricevette nel 1975 l’elevazione al rango statale di Museo Nazionale (uno dei soli otto esistenti all’epoca nel Paese), ampliando progressivamente gli edifici espositivi e acquisendo importanti opere d’arte sarmata, moderna e contemporanea.',
      artAndArchitecture:
        'Allestimento museografico moderno collocato tra gli ambienti barocchi dell’ala nord del Palazzo dei Vescovi e le gallerie storiche del Museo.',
      visitExperience:
        'Percorso artistico agile e ben curato che completa idealmente la visita agli appartamenti vescovili con tele di maestri nazionali dal Sei al Novecento.'
    },
    highlights: [
      {
        title: 'Galleria della Pittura Polacca e Arti Decorative',
        detail:
          'Nell’ala settentrionale del Palazzo sfilano capolavori di paesaggisti ottocenteschi legati alla scuola di Kielce insieme a ritratti intensi di Olga Boznańska, Jacek Malczewski e Wojciech Weiss. Vetrine dedicate valorizzano le porcellane storiche della vicina manifattura di Ćmielów.'
      },
      {
        title: 'Armeria e Gabinetto di Numismatica storica',
        detail:
          'Espone sciabole polacche "karabela", armature da ussaro alato, pistole da duello e raccolte di medaglie e monete coniate dalla zecca reale tra XVI e XVIII secolo.'
      },
      {
        title: 'Museo di Henryk Sienkiewicz a Oblęgorek (filiale)',
        detail:
          'A soli diciotto chilometri a nord-ovest di Kielce, l’elegante palazzotto donato per sottoscrizione nazionale al premio Nobel Henryk Sienkiewicz nel 1900 conserva lo studio originale dello scrittore di "Quo Vadis?".'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore per la pinacoteca e le gallerie del Museo Nazionale',
      locationAndAccess: 'Sede centrale all’interno del complesso del Palazzo dei Vescovi, in Plac Zamkowy 1 a Kielce.',
      publicTransport: 'Facilmente raggiungibile a piedi dal centro di Kielce o dalla stazione ferroviaria centrale.',
      openingHoursNote: 'Aperto da martedì a domenica; chiuso il lunedì. Controllare eventuali aperture serali o cambiamenti stagionali sul sito ufficiale.',
      ticketsNote: 'Biglietto cumulativo con gli appartamenti vescovili oppure ticket dedicato alle mostre temporanee e alle filiali (es. Museo di Sienkiewicz o Museo del Dialogo delle Culture). Verificare sul sito ufficiale.',
      officialSite: 'https://mnki.pl',
      accessibility: 'Ascensori e rampe coprono gran parte delle ali museali della Galleria di Pittura Polacca.',
      tips: 'Chi ama la letteratura o i paesaggi boscosi dovrebbe dedicare mezza giornata anche alla filiale di Oblęgorek, immersa in un viale di tigli centenari fuori Kielce.',
      practicalSummary:
        'Il Museo Nazionale di Kielce condivide la sede di Plac Zamkowy con il Palazzo dei Vescovi e apre dal martedì alla domenica, osservando la chiusura del lunedì. Nelle giornate gratuite settimanali stabilite dal museo si accede liberamente alle esposizioni permanenti. Orari delle singole filiali e tariffe aggiornate sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il museo di Kielce possiede una delle collezioni più importanti al mondo di porcellane storiche prodotte fin dal 1790 nella celebre manifattura di Ćmielów nei monti Świętokrzyskie.',
      'Nella filiale del Museo del Dialogo delle Culture poco distante si conservano rari cimeli e fotografie della comunità ebraica e multietnica di Kielce prebellica.'
    ]
  },
  {
    id: 'kielce-kielce-riserva-kadzielnia',
    cityId: 'kielce',
    voivodeshipId: 'santacroce',
    nameIt: 'Kielce: Riserva Kadzielnia',
    namePl: 'Rezerwat Kadzielnia',
    zone: 'Territorio regionale',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 50.8614,
    lon: 20.6169,
    description: {
      presentation:
        'A soli quindici minuti a piedi a sud del centro storico di Kielce, la Riserva Naturale Geologica di Kadzielnia è un eccezionale fenomeno paesaggistico urbano nato dalla riconversione di una gigantesca cava calcarea devoniana in parco geologico, anfiteatro scenografico e riserva ipogea. Al centro della grande conca verde sorge l’isolata colonna rocciosa della Skałka Geologów ("Roccia dei Geologi"), alta quasi trenta metri e risparmiata dall’estrazione mineraria ottocentesca, da cui si leggono a occhio nudo gli strati calcarei formatisi oltre trecentosessanta milioni di anni fa su un antico mare tropicale devoniano ricco di fossili di coralli e pesci placodermi. Ai piedi delle pareti strapiombanti brillano le acque turchesi dello Szmaragdowe Jeziorko (Laghetto Smeraldo), mentre sul fianco meridionale si apre un suggestivo anfiteatro naturale da oltre cinquemila posti. Nel fianco delle pareti rocciose è inoltre visitabile un tratto turistico sotterraneo di grotte carsiche riccamente concrezionate.',
      historicalContext:
        'Estratto per la produzione di calce fin dal XVIII secolo e su scala industriale tra il 1898 e il 1962, il colle di Kadzielnia ha fornito materiali lapidei per l’edilizia di tutta la Polonia centrale. Nel 1962, alla chiusura della cava, il cuore della rupe e le sue venticinque cavità carsiche vennero dichiarati Riserva Naturale Geologica e trasformati negli anni Settanta nell’iconico parco cittadino e nell’anfiteatro. Tra il 2004 e il 2012 tre grotte carsiche adiacenti — Jaskinia Odkrywców, Prochownia e Szczelina na Kadzielni — sono state collegate artificialmente formando un percorso ipogeo turistico aperto al pubblico.',
      artAndArchitecture:
        'Cava storica del Devoniano superiore trasformata in geopark con belvederi panoramici, sentieri attrezzati, parete da arrampicata, teleferica estiva ("tyrolka") e grotte carsiche illuminate.',
      visitExperience:
        'Passeggiata all’aperto su passerelle panoramiche e gradinate intorno al laghetto, integrabile con una breve esplorazione guidata delle grotte sotterranee.'
    },
    highlights: [
      {
        title: 'Skałka Geologów e Laghetto Smeraldo',
        detail:
          'Lo sperone calcareo isolato al centro dell’ex cava espone stratificazioni di calcare rosso e grigio ricche di fossili marini devoniani; proprio ai suoi piedi si raccoglie uno specchio d’acqua alimentato da sorgenti carsiche dal colore verde-turchese.'
      },
      {
        title: 'Percorso Turistico Sotterraneo (Grotte di Kadzielnia)',
        detail:
          'Lungo centosessanta metri attraverso tre cavità naturali collegate fra loro, si osservano stallattiti calcaree, depositi di calcite rosso-ocra e reperti ossei dell’epoca glaciale con guida speleologica dedicata.'
      },
      {
        title: 'Anfiteatro naturale e passeggiata in cresta',
        detail:
          'I sentieri superiori lungo il bordo dell’antica cava offrono belvederi vertiginosi sul canyon roccioso, sull’anfiteatro coperto da una grande vela bianca e sull’intero profilo dei monti Świętokrzyskie.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore per il parco geologico (2 ore includendo la visita alle grotte)',
      locationAndAccess: 'Tra Aleja Legionów e ul. Krakowska a Kielce, a circa 1 km a sud-ovest del Palazzo dei Vescovi.',
      publicTransport: 'Numerose linee di autobus urbani fermano alla fermata Krakowska / Kadzielnia oppure al vicino Parco Miejski.',
      openingHoursNote: 'L’area naturalistica all’aperto e i belvederi sono accessibili tutto l’anno gratuitamente; le grotte sotterranee aprono prevalentemente da aprile a ottobre o su prenotazione. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso alla Riserva naturale è gratuito; il percorso sotterraneo delle Grotte di Kadzielnia e l’eventuale tyrolka prevedono un biglietto gestito dall’ente Geonatura Kielce. Verificare sul sito ufficiale.',
      officialSite: 'https://geonatura-kielce.pl',
      accessibility: 'I vialetti asfaltati sul margine superiore della riserva offrono buoni punti panoramici accessibili; le scalinate verso l’anfiteatro e l’interno delle grotte non sono adatte a sedie a rotelle.',
      tips: 'Nelle giornate calde evitare le ore centrali nel fondo cava perché il calcare bianco riflette fortemente il sole, e prenotare in anticipo l’ingresso alle grotte nei fine settimana estivi.',
      practicalSummary:
        'La Riserva di Kadzielnia è un parco pubblico geologico aperto liberamente tutto l’anno senza biglietto. Solo il percorso guidato nelle grotte carsiche sotterranee è contingentato e richiede biglietto, operando con orari più estesi da primavera ad autunno e chiusure invernali per tutela dei pipistrelli. Orari esatti delle grotte e tariffe sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Kielce è l’unica grande città europea a ospitare entro i propri confini urbani ben quattro diverse riserve geologiche, tanto da far parte dal 2021 della rete dei Geoparchi Globali UNESCO.',
      'All’interno delle rocce di Kadzielnia è stato rinvenuto lo scheletro di un raro placoderma devoniano ("Dinichthys") e antiche tracce fossili dei primi tetrapodi.'
    ]
  },
  {
    id: 'sandomierz-centro',
    cityId: 'sandomierz',
    voivodeshipId: 'santacroce',
    nameIt: 'Sandomierz: Centro storico',
    namePl: 'Stare Miasto',
    zone: 'Territorio regionale',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.6797,
    lon: 21.7492,
    description: {
      presentation:
        'Arroccata su sette colline di loess incise da profonde gole naturali lungo l’ansa maestosa della Vistola, Sandomierz è una delle città storiche più scenografiche, intime e fotogeniche dell’intera Polonia. Risparmiata dalle distruzioni di massa della Seconda guerra mondiale, la città vecchia conserva un incanto quasi sospeso nel tempo intorno al suggestivo Rynek in forte pendenza, unico per il suo terreno inclinato su cui sorge al centro lo splendido Municipio tre-cinquecentesco in mattoni e pietra con alto attico rinascimentale decorato da merlature e orologio solare. Tutt’attorno si stringono palazzi storici dai tetti spioventi e facciate ocra, crema e pastello — tra cui il cinquecentesco Palazzo Oleśnicki e il Collegium Gostomianum — mentre verso nord svetta l’imponente Porta di Opatów (Brama Opatowska), unica superstite delle antiche porte urbiche medievali, dalla cui terrazza si gode un panorama indimenticabile sul fiume e sui frutteti della regione. Pochi passi più oltre, la gotica Casa di Długosz e il vicolo inciso nel loess della Gola della Regina Edvige completano l’atmosfera unica.',
      historicalContext:
        'Insediamento strategico sulla rotta commerciale tra Cracovia e la Rutenia già nel X–XI secolo, Sandomierz fu capitale di ducato piast e una delle tre sedi principali del Regno accanto a Cracovia e Breslavia secondo la cronaca di Gallo Anonimo. Distrutta ripetutamente dai Mongoli nel 1241 e nel 1260, fu rifondata su diritto di Magdeburgo nel 1286 da Leszek II il Nero sul colle settentrionale e fortificata da Casimiro III il Grande con mura e quattro porte intorno alla metà del Trecento. Nel Seicento il castello e parte delle difese subirono gravi danni durante il Diluvio Svedese del 1656, ma il cuore medievale-rinascimentale sopravvisse conservando intatto il profilo collinare fino a oggi.',
      artAndArchitecture:
        'Urbanistica medievale collinare in mattoni gotici e pietra arenaria con attici manieristi e rinascimentali polacchi, portali storici, torre urbica merlata e celebri edifici canonicali quattrocenteschi.',
      visitExperience:
        'Passeggiata lenta e sali-scendi su ciottoli storici tra il Rynek inclinato, la Porta di Opatów, la Casa di Długosz e i vicoli ombreggiati della Gola di Edvige.'
    },
    highlights: [
      {
        title: 'Rynek inclinato e Municipio Rinascimentale',
        detail:
          'La piazza centrale scende dolcemente verso sud-est attorno al Ratusz del XIV secolo coronato da attico rinascimentale intorno al 1560. Attorno ai caffè all’aperto si affacciano dimore borghesi storiche, tra cui la Casa Oleśnicki e l’antica farmacia.'
      },
      {
        title: 'Porta di Opatów (Brama Opatowska)',
        detail:
          'Alta circa trenta metri e costruita a metà Trecento sotto Casimiro III il Grande, custodisce uno stretto varco medievale e un camminamento panoramico sommitale raggiungibile tramite scala in legno con vista spettacolare a 360 gradi sul centro storico e sulla Vistola.'
      },
      {
        title: 'Casa di Jan Długosz e Gola della Regina Edvige',
        detail:
          'In via Długosza 9 l’edificio gotico in laterizio eretto nel 1476 dal celebre cronista Jan Długosz ospita oggi il ricco Museo Diocesano; poco oltre, il Wąwóz Królowej Jadwigi offre un sentiero suggestivo scavato per cinquecento metri fra pareti di loess alte dieci metri e radici affioranti.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3 ore per il centro storico e i monumenti principali',
      locationAndAccess: 'Sul versante sinistro della Vistola nella Polonia sud-orientale, lungo le strade statali 77 e 79 a circa 100 km da Kielce e 90 km da Lublino.',
      publicTransport: 'La stazione ferroviaria di Sandomierz si trova sulla riva destra oltre la Vistola (circa 25–30 minuti a piedi o breve corsa in autobus urbano fino al colle del centro storico).',
      openingHoursNote: 'Le vie del Rynek e la Gola di Edvige sono sempre accessibili; Porta di Opatów, Museo nel Municipio e Casa di Długosz seguono orari stagionali. Verificare sul sito ufficiale.',
      ticketsNote: 'La passeggiata urbana è gratuita; biglietti modesti richiesti per salire sulla Porta di Opatów e accedere alle sale del Museo Civico o Diocesano. Verificare sul sito ufficiale.',
      officialSite: 'https://sandomierz.eu',
      accessibility: 'Il centro storico presenta forti pendenze e ciottoli irregolari; la torre della Porta di Opatów non ha ascensore, mentre le vie intorno al Rynek restano percorribili con attenzione.',
      tips: 'Visitare Sandomierz in primavera durante la fioritura dei meleti lungo la Vistola oppure nel tardo pomeriggio per ammirare la luce dorata sul campanile e sul fiume.',
      practicalSummary:
        'Il centro storico di Sandomierz è liberamente percorribile tutto l’anno; l’accesso al belvedere della Porta di Opatów e ai musei civici segue orari differenziati tra estate e inverno, con possibili chiusure nei giorni più freddi o il lunedì per alcuni musei. Orari aggiornati e tariffe dei biglietti sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Sandomierz è chiamata affettuosamente in Polonia "Mały Rzym" ("Piccola Roma") poiché, come la capitale italiana, sorge su sette colli e poggia su un fitto reticolo di gallerie sotterranee e cantine antiche.',
      'La città gode di grandissima popolarità anche presso il pubblico televisivo polacco perché è il set principale della celebre serie "Ojciec Mateusz" (ispirata all’italiano "Don Matteo").'
    ]
  },
  {
    id: 'sandom-sandomierz-castello-reale',
    cityId: 'sandomierz',
    voivodeshipId: 'santacroce',
    nameIt: 'Sandomierz: Castello reale',
    namePl: 'Zamek Królewski',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 50.6758,
    lon: 21.7478,
    description: {
      presentation:
        'Sulle pendici meridionali del colle urbano affacciate direttamente sopra la piana della Vistola sorge il Castello Reale di Sandomierz (Zamek Królewski), oggi sede espositiva principale del Museo del Castello di Sandomierz (Muzeum Zamkowe). Sebbene l’attuale palazzo monumentale corrisponda all’ala occidentale ricostruita dopo che le truppe svedesi fecero saltare in aria gran parte della fortezza nel 1656, l’edificio serba un grande fascino storico e architettonico grazie alla facciata cinquecentesca con eleganti cornici rinascimentali in pietra arenaria e alla torre d’angolo ottagonale rivolta sul fiume. All’interno le luminose sale ospitano collezioni archeologiche, storiche e artistiche di grande rilievo: i celebri scacchi di Sandomierz del XII secolo in corno di cervo tra i più antichi d’Europa, preziose testimonianze neolitiche, dipinti e cimeli reali legati a Casimiro il Grande e Stefano Báthory, oltre alla celebre raccolta storica della "krzemień pasiasty" (selce rigata locale trasformata in raffinata gioielleria sandomiriense).',
      historicalContext:
        'Già nel X secolo la collina ospitava un castro fortificato in legno e terra a guardia del guado sulla Vistola. Nel XIV secolo Casimiro III il Grande fece erigere una potente roccaforte gotica in laterizio e pietra, ampliata nel Cinquecento dai sovrani Sigismondo I il Vecchio e Sigismondo Augusto in elegante residenza rinascimentale affidata all’architetto Benedykt di Sandomierz. Durante il Diluvio Svedese del 1656, gli occupanti in ritirata minarono il castello distruggendone tre ali su quattro; Giovanni III Sobieski fece riparare l’ala occidentale superstite e, dopo le spartizioni, l’edificio servì perfino da carcere austriaco e russo per quasi un secolo e mezzo fino al 1959. Restaurato interamente tra il 1959 e il 1986, accoglie oggi il prestigioso museo storico regionale.',
      artAndArchitecture:
        'Ala superstite di palazzo reale rinascimentale del XVI secolo su fondazioni gotiche trecentesche, caratterizzata da portali in arenaria e torrione poligonale sulla valle fluviale.',
      visitExperience:
        'Visita museale completa che permette di scoprire i famosi scacchi medievali, l’oreficeria in selce rigata e le gallerie artistiche con affaccio sulla Vistola.'
    },
    highlights: [
      {
        title: 'Scacchi medievali di Sandomierz (XII secolo)',
        detail:
          'Ritrovati durante gli scavi archeologici alla chiesa di San Giacomo nel 1962, ventinove pezzi quasi completi intagliati in corno di cervo intorno al XII–XIII secolo rappresentano uno dei più rari set scacchistici romanici conservati al mondo.'
      },
      {
        title: 'Sala della Selce Rigata ("Krzemień pasiasty")',
        detail:
          'Unica al mondo per varietà di motivi naturali concentrici bianco-grigi, la selce estratta nei dintorni di Sandomierz fin dal Neolitico è qui esposta sia in asce preistoriche sia in splendide creazioni di oreficeria contemporanea che valgono alla città il titolo di Capitale dell’Ottimismo.'
      },
      {
        title: 'Collezioni storiche, cucine regie e sala letteraria',
        detail:
          'Le altre sale presentano reperti della cultura polacca dal XVI al XX secolo, dipinti di corte, memorie del celebre scrittore Jarosław Iwaszkiewicz legato a Sandomierz e modellini ricostruttivi del castello prima del 1656.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore per tutte le sale espositive del Museo del Castello',
      locationAndAccess: 'In ul. Zamkowa 12 all’estremità meridionale del centro storico, a 400 metri a sud della Cattedrale e del Rynek.',
      publicTransport: 'A circa 20 minuti a piedi dalla stazione ferroviaria di Sandomierz attraverso il ponte sulla Vistola.',
      openingHoursNote: 'Aperto da martedì a domenica; chiuso il lunedì e nei principali giorni festivi nazionali. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso per le esposizioni permanenti e temporanee del Muzeum Zamkowe; giorno gratuito settimanale secondo regolamento museale. Verificare sul sito ufficiale.',
      officialSite: 'https://zamek-sandomierz.pl',
      accessibility: 'Il piano terra e parte delle ali espositive sono raggiungibili tramite rampe e ascensore interno installati nei recenti restauri.',
      tips: 'Chiedere in biglietteria gli eventuali orari delle mostre temporanee nella sala delle antiche cantine o nel giardino panoramico.',
      practicalSummary:
        'Il Castello Reale di Sandomierz ospita il Muzeum Zamkowe ed è aperto da martedì a domenica con chiusura settimanale del lunedì e orari variabili tra inverno ed estate. Biglietti ridotti, abbonamenti con altri siti cittadini ed eventuali giornate d’ingresso libero sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Nel XIX secolo, durante l’uso dell’edificio come prigione zarista, una delle torri ospitò i ribelli polacchi delle insurrezioni del 1830 e del 1863 prima della deportazione in Siberia.',
      'Il modello in scala esposto all’ingresso mostra la grandiosa corte quadrilatera originaria del castello cinquecentesco prima dell’esplosione provocata dagli svedesi nel 1656.'
    ]
  },
  {
    id: 'sandom-sandomierz-cattedrale-della-nativita',
    cityId: 'sandomierz',
    voivodeshipId: 'santacroce',
    nameIt: 'Sandomierz: Cattedrale della Natività',
    namePl: 'Katedra Narodzenia NMP',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso'],
    lat: 50.6767,
    lon: 21.7492,
    description: {
      presentation:
        'Eretta sul versante orientale della collina storica affacciata sulla valle della Vistola, la Basilica Cattedrale della Natività della Beata Vergine Maria domina con il suo alto tetto gotico e il campanile a cipolla barocco l’intera silhouette di Sandomierz. Costruita in stile gotico a sala tra il XIV e il XV secolo e arricchita da rivestimenti barocchi tra Sei e Settecento, la cattedrale serba all’interno uno dei cicli pittorici più preziosi e rari di tutta la Polonia: gli straordinari affreschi bizantino-ruteni del presbiterio. Dipinti intorno al 1421 su commissione di re Ladislao II Jagellone da maestri ortodossi di origine rutena o balcanica guidati probabilmente dal maestro Hail di Przemyśl, i cicli parietali rivestono le pareti alte e le volte con scene evangeliche e iscrizioni in cirillico ecclesiastico accanto a splendidi costoloni gotici occidentali. Non meno celebri sono la lunga serie settecentesca di tele del "Martirologio Romano" disposte lungo le navate laterali — fra cui i grandi quadri raffiguranti gli eccidi tatari di Sandomierz — e il luminoso coro rococò.',
      historicalContext:
        'Fondata già attorno al 1120 da Boleslao III Boccatorta come collegiata romanica poi incendiata durante le invasioni lituane e tatare, la chiesa venne ricostruita interamente in pietra e mattoni a partire dal 1360 per volontà di Casimiro III il Grande. I lavori del grandioso tempio a tre navate di uguale altezza si conclusero intorno al 1382 sotto Luigi d’Ungheria, mentre tra il 1418 e il 1421 Ladislao II Jagellone fece decorare il presbiterio dagli artisti bizantini che già operavano per la corte di Cracovia. Rinnovata in facciata nel 1670 in stile tardo-barocco e scampata alla distruzione bellica, divenne cattedrale nel 1818 con la creazione della diocesi di Sandomierz e basilica minore nel 1960.',
      artAndArchitecture:
        'Chiesa gotica a sala trecentesca in mattoni con facciata barocca settecentesca, celebre nel mondo per la sintesi di architettura gotica polacca e cicli ad affresco bizantino-slavi del 1421.',
      visitExperience:
        'Visita silenziosa e di enorme valore artistico lungo il presbiterio affrescato e le navate settecentesche, a due passi dalla Casa di Długosz e dal Castello.'
    },
    highlights: [
      {
        title: 'Affreschi bizantino-ruteni di Ladislao Jagellone (1421)',
        detail:
          'Sopra gli stalli del presbiterio si dispiega uno dei rarissimi cicli medievali bizantini conservati su suolo cattolico polacco, dedicato alla vita di Cristo, alla Passione e alla Dormizione della Vergine con colori ocra, azzurri e rossi sorprendentemente vividi dopo il restauro.'
      },
      {
        title: 'Serie del Martirologio Romano di Karol de Prévôt',
        detail:
          'Alle pareti delle navate laterali sono appesi sedici grandi dipinti settecenteschi raffiguranti i martiri cristiani dell’intero calendario liturgico e gli episodi tragici dell’assedio tartaro di Sandomierz del 1260 e della caccia rituale seicentesca.'
      },
      {
        title: 'Altare maggiore rococò e Tesoro reliquiario',
        detail:
          'Il presbiterio custodisce un elegante altare rococò del XVIII secolo di Matteo Polejowski in stucco e legno dorato, accanto al grandioso organo storico di stile barocco e al reliquiario con le ossa dei quarantanove domenicani martirizzati nel 1260.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti circa',
      locationAndAccess: 'In ul. Katedralna 1 a Sandomierz, a circa 250 metri a sud del Rynek lungo la passeggiata verso il Castello Reale.',
      publicTransport: 'A 25 minuti a piedi dalla stazione ferroviaria di Sandomierz oltre il fiume.',
      openingHoursNote: 'Aperta tutto l’anno per le visite turistiche in fasce orarie giornaliere separate dagli orari delle messe parrocchiali; possibili riduzioni in inverno. Verificare sul sito ufficiale.',
      ticketsNote: 'Piccolo biglietto d’ingresso turistico per visitare il presbiterio affrescato negli orari d’apertura fuori dalle messe (spesso combinato con un’audioguida o con altri beni diocesani). Verificare sul sito ufficiale.',
      officialSite: 'https://katedra.sandomierz.opoka.org.pl',
      accessibility: 'Ingresso al livello del sagrato tramite rampa o pochi gradini bassi; navata completamente pianeggiante.',
      tips: 'Controllare sempre gli orari di ingresso turistico prima di arrivare perché l’accesso libero ai banchi e agli affreschi è sospeso durante tutte le celebrazioni liturgiche.',
      practicalSummary:
        'La Cattedrale di Sandomierz limita la visita turistica agli orari non occupati dalle funzioni religiose e richiede generalmente un biglietto-offerta modesto presso l’ingresso per accedere al percorso guidato o illuminato del presbiterio con gli affreschi del 1421. Orari delle visite, funzioni liturgiche e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A lungo dimenticati sotto spessi strati di calce bianca stesi nei secoli successivi, i preziosissimi affreschi bizantino-ruteni del presbiterio vennero scoperti casualmente soltanto nel 1887 e riportati interamente alla luce tra il 1932 e il 1934.',
      'La Cattedrale di Sandomierz fa parte delle uniche quattro chiese gotiche in Polonia (insieme a Lublino, Wiślica e la Cappella di Santa Croce al Wawel) decorate con cicli bizantini voluti da Ladislao II Jagellone.'
    ]
  },
  {
    id: 'sandom-sandomierz-castello',
    cityId: 'sandomierz',
    voivodeshipId: 'santacroce',
    nameIt: 'Sandomierz: Castello',
    namePl: 'Zamek',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 1,
    categories: ['storico'],
    lat: 50.6754,
    lon: 21.7484,
    description: {
      presentation:
        'A fianco della visita interna alle collezioni museali, l’area monumentale del Castello di Sandomierz (Zamek w Sandomierzu) costituisce uno degli affacci più spettacolari dell’intera valle della Vistola e permette di cogliere la funzione strategica della fortezza sulla scarpata naturale di loess. Intorno al grande bastione murario dell’ala superstite si distende l’ampio spiazzo erboso corrispondente alla corte e alle antiche ali orientali e settentrionali crollate nel XVII secolo, sostenuto da contrafforti secolari e da un fossato difensivo un tempo varcabile su ponte levatoio. Passeggiando sul belvedere esterno lungo il bastione orientale e i giardini del colle si abbracciano in un solo colpo d’occhio le ampie anse del fiume Vistola, il profilo delle sette colline di Sandomierz, la vicina chiesa gotica di San Giacomo con il suo portale in cotto del Duecento e la pianura dei monti Świętokrzyskie verso l’orizzonte.',
      historicalContext:
        'Già prima delle opere in muratura di Casimiro III il Grande, l’altura di Zamkowa Góra accolse la sede dei castellani reali e dei duchi della Piccola Polonia che controllavano i confini meridionali del regno e i dazi fluviali sulla Vistola. Qui risiedettero Ladislao il Breve, Edvige d’Angiò e Sigismondo Augusto, e proprio sotto le mura della rocca si svolsero solenni assemblee nobiliari oltre agli aspri combattimenti dell’epoca svedese nel marzo-aprile 1656. Dopo la ricostruzione parziale voluta da Giovanni III Sobieski nel 1680 e il lungo utilizzo come prigione di Stato fino al 1959, i vasti lavori archeologici e di consolidamento della scarpata di loess hanno reso percorribile in sicurezza l’intero perimetro esterno della fortezza.',
      artAndArchitecture:
        'Area fortificata collinare di età gotico-rinascimentale con contrafforti murari in laterizio, ponte d’accesso storico sul fossato, bastione e terrazze di controllo sul corso della Vistola.',
      visitExperience:
        'Passeggiata panoramica libera all’esterno e lungo la scarpata del castello, ottima al tramonto e per foto d’insieme sull’ansa del fiume e sui bastioni.'
    },
    highlights: [
      {
        title: 'Terrazza panoramica sull’ansa della Vistola',
        detail:
          'Dal muro di cinta meridionale e dalle aiuole dell’area del castello lo sguardo domina senza ostacoli i meandri argentati della Vistola e le rive boscose circostanti verso Tarnobrzeg.'
      },
      {
        title: 'Fossato storico, ponte in mattoni e bastioni superstiti',
        detail:
          'L’ingresso monumentale all’edificio poggia sul ponte in muratura che attraversa l’antico vallo difensivo, mettendo in risalto le imponenti basi scarpate in mattoni e arenaria progettate per resistere all’artiglieria seicentesca.'
      },
      {
        title: 'Percorso esterno verso la Chiesa di San Giacomo',
        detail:
          'Un breve viale alberato a piedi scende direttamente dalla spianata del castello verso la chiesa domenicana romanica in laterizio di San Giacomo (1226), uno dei più preziosi monumenti medievali dell’intera Polonia.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti per il perimetro esterno e il belvedere (da abbinare al museo interno)',
      locationAndAccess: 'Area verde e cortile esterno intorno a ul. Zamkowa 12 a Sandomierz.',
      publicTransport: 'A piedi in circa 20 minuti dalla stazione ferroviaria oltre il ponte oppure 5 minuti a piedi dalla Cattedrale.',
      openingHoursNote: 'I viali esterni, il ponte e i giardini attorno al Castello sono liberamente percorribili durante tutta la giornata.',
      ticketsNote: 'L’accesso al perimetro esterno, ai giardini e ai punti panoramici è gratuito (biglietto richiesto solo per accedere alle sale museali interne del Muzeum Zamkowe).',
      officialSite: 'https://zamek-sandomierz.pl',
      accessibility: 'Il ponte di accesso e i viali principali attorno al cortile hanno fondo pianeggiante in pietra o ghiaia compatta.',
      tips: 'Sostare sui giardini occidentali del castello prima del tramonto e poi scendere di pochi passi per ammirare l’antico portale in terracotta romanico di San Giacomo e la vicina vigna dei domenicani.',
      practicalSummary:
        'Gli spazi esterni della rocca, il ponte sul fossato e il belvedere fluviale del Castello di Sandomierz sono accessibili gratuitamente ogni giorno a piedi senza biglietto. Eventuali manifestazioni estive storiche o chiusure temporanee per lavori sulla scarpata di loess vanno verificate sul sito ufficiale.'
    },
    curiosities: [
      'Durante le celebrazioni del Corpus Domini o dei festival storici estivi, il piazzale davanti al castello ospita tornei cavallereschi in costume che rievocano la corte dei Piast e degli Jagelloni.',
      'Proprio sul pendio accanto al castello sorge la storica vigna di San Giacomo coltivata dai frati domenicani fin dal Medioevo e oggi rinnovata.'
    ]
  },
  {
    id: 'sandom-sandomierz-sotterranei-e-cantine',
    cityId: 'sandomierz',
    voivodeshipId: 'santacroce',
    nameIt: 'Sandomierz: sotterranei e cantine',
    namePl: 'Podziemna Trasa Turystyczna',
    zone: 'Territorio regionale',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 50.6798,
    lon: 21.7486,
    description: {
      presentation:
        'Sotto il selciato e i palazzi borghesi intorno al Rynek di Sandomierz si snoda un affascinante dedalo ipogeo di antichi depositi mercantili e magazzini scavati direttamente nello strato morbido di loess tra il XIV e il XVII secolo: il Percorso Turistico Sotterraneo (Podziemna Trasa Turystyczna). Lungo quasi mezzo chilometro di gallerie e trentaquattro camere distribuite su più livelli fino a dodici metri sotto il livello stradale, i visitatori discendono attraverso ambienti voltati in laterizio e pietra arenaria collegati fra loro durante i grandi lavori di messa in sicurezza del sottosuolo negli anni Settanta. Un tempo queste fresche cantine custodivano botti di vino ungherese, spezie orientali, aringhe baltiche e sete provenienti lungo la rotta della Vistola, servendo talvolta da rifugio per gli abitanti durante le incursioni tartare e svedesi. Lungo la camminata, guidati dai racconti sulla storia mercantile e sulle leggende locali come quella dell’eroica Halina Krępianka, si toccano la Sala dei Boi, la Camera del Vino e vecchie stanze delle guardie civiche.',
      historicalContext:
        'Tra il Trecento e il Cinquecento i ricchi mercanti di Sandomierz sfruttarono la facilità di scavo del loess sotto le proprie case del Rynek per realizzare vasti depositi sotterranei freschi a più piani, spesso rivestiti di mattoni in età rinascimentale. Abbandonati e dimenticati dopo la decadenza commerciale della città nel Settecento, questi vuoti minacciarono seriamente negli anni Sessanta la stabilità dei palazzi soprastanti dopo infiltrazioni idriche. Grazie all’intervento straordinario degli ingegneri minerari dell’AGH di Cracovia e dei minatori di Silesia e Bytom tra il 1963 e il 1977, le volte furono consolidate, bonificate e unite in un unico tunnel continuo lungo 470 metri aperto al turismo nel 1977.',
      artAndArchitecture:
        'Reticolo di gallerie scavate nel loess e consolidate con volte a botte e archi di sostegno in laterizio medievale e moderne travature minerarie di rinforzo.',
      visitExperience:
        'Discesa guidata di circa 45 minuti dall’ingresso della Casa Oleśnicki sul Rynek fino all’uscita accanto al Municipio, a temperatura costante intorno ai 12–14 °C.'
    },
    highlights: [
      {
        title: 'Cantine storiche dei mercanti del vino e delle sete',
        detail:
          'Le camere più alte e fresche conservano nicchie per botti e anfore commerciali che ricordano l’epoca d’oro in cui Sandomierz godeva del privilegio reale di deposito merci lungo la Vistola.'
      },
      {
        title: 'Leggenda della Camera di Halina Krępianka',
        detail:
          'Una sezione scenografica narra la leggenda medievale della nobile eroina cittadina che, secondo la tradizione popolare, guidò i guerrieri tatari nel labirinto delle gallerie per salvare Sandomierz sacrificando la propria vita.'
      },
      {
        title: 'Cantine del Boia e restauro degli ingegneri AGH',
        detail:
          'Alcune nicchie più profonde a dodici metri sotto il Rynek documentano gli antichi strumenti di giustizia urbana e l’arduo lavoro di salvataggio statico compiuto negli anni Settanta per impedire il crollo della città vecchia.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti per il percorso guidato completo',
      locationAndAccess: 'Ingresso presso il cortile della Casa Oleśnicki al n. 10 del Rynek di Sandomierz; l’uscita sbuca in centro vicino al Municipio.',
      publicTransport: 'Raggiungibile a piedi dalla stazione o dai parcheggi sotto il colle storico.',
      openingHoursNote: 'Aperto tutto l’anno con partenze di gruppi guidati a intervalli regolari (più frequenti da aprile a ottobre, ridotti in inverno). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto a pagamento comprensivo di guida (generalmente in polacco, con disponibilità di schede informative o audioguide su richiesta). Verificare sul sito ufficiale.',
      officialSite: 'https://sandomierz.travel',
      accessibility: 'Il percorso comprende numerose scale strette in discesa e risalita su più livelli sotterranei e non è accessibile alle sedie a rotelle.',
      tips: 'Portare una felpa o giacca leggera anche nei mesi estivi perché nei sotterranei l’umidità è alta e la temperatura rimane attorno ai 12 °C.',
      practicalSummary:
        'L’ingresso ai sotterranei di Sandomierz è consentito solo in piccoli gruppi guidati a orari fissi a partire dall’ufficio di Rynek 10; nei fine settimana estivi è prudente passare in biglietteria al mattino per assicurarsi il turno desiderato. Orari di partenza stagionali e costi dei biglietti vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il lavoro di consolidamento delle grotte negli anni Sessanta salvò letteralmente il Rynek di Sandomierz, dopo che una parte di via Zamkowa e di alcune case era già sprofondata nel terreno cedevole.',
      'Un tratto finale del percorso sfiora le fondamenta quattrocentesche dell’antico Municipio esattamente al centro della piazza.'
    ]
  },
  {
    id: 'krzemionki-miniere',
    cityId: 'krzemionki',
    voivodeshipId: 'santacroce',
    nameIt: 'Krzemionki: miniere preistoriche',
    namePl: 'Krzemionki Opatowskie',
    zone: 'Territorio regionale',
    type: 'monumento',
    stars: 2,
    categories: ['storico'],
    unesco: {
      officialName: 'Regione mineraria preistorica di selce rigata di Krzemionki',
      year: 2019,
      criterion: 'Criterio (iii)(iv) — il più vasto sistema di miniere neolitiche ed eneolitiche conservato in Europa.',
    },
    lat: 50.9727,
    lon: 21.4965,
    description: {
      presentation:
        'Nascosto tra i boschi di pino e latifoglie di Sudół, pochi chilometri a nord-est di Ostrowiec Świętokrzyski, il complesso archeologico di Krzemionki Opatowskie custodisce la testimonianza più straordinaria e meglio conservata al mondo dell’ingegneria mineraria preistorica del Neolitico e della prima Età del Bronzo. Su un’area boschiva ondulata lunga oltre quattro chilometri sono stati individuati più di quattromila pozzi di estrazione scavati tra il 3900 e il 1600 a.C. dai minatori delle culture dell’Imbuto Campaniforme e delle Anfore Globulari alla ricerca di una pietra rarissima ed esteticamente inconfondibile: la selce rigata ("krzemień pasiasty"), ambita per forgiare asce cerimoniali di altissimo prestigio scambiate fino a seicento chilometri di distanza. Lungo un percorso turistico sotterraneo unico al mondo — aperto scendendo direttamente nei veri cunicoli neolitici — il visitatore cammina a sette-nove metri di profondità fra pilastri lasciati a sostegno della volta calcarea, impronte originali degli scalpelli in corno di cervo e rari segni a carboncino lasciati cinquemila anni fa.',
      historicalContext:
        'Scoperto il 19 luglio 1922 dal geologo Jan Samsonowicz grazie ai frammenti di selce affioranti nei cumuli di scarto, il campo minerario di Krzemionki si rivelò rapidamente di portata eccezionale per l’archeologia europea grazie alle ricerche di Stefan Krukowski e Tadeusz Żurowski. Sotto una copertura forestale mai arata dall’agricoltura moderna, i coni di detriti attorno a ciascun pozzo si sono preservati intatti in superficie, mentre i cunicoli profondi fino a nove metri conservano le camere di lavoro a bassa altezza collegate in reticoli complessi. Protetto dal 1928 e poi dichiarato Monumento Storico Nazionale nel 1994, il sito di Krzemionki — insieme ai vicini campi di Borownia, Korycizna e all’insediamento di Gawroniec — è stato iscritto nella Lista UNESCO nel luglio 2019.',
      artAndArchitecture:
        'Ingegneria mineraria preistorica su oltre 4000 pozzi circolari con cunicoli a camere basse e pilastri calcarei lasciati in situ, integrata da una moderna passerella sotterranea protetta.',
      visitExperience:
        'Visita guidata straordinaria che abbina il sentiero boschivo tra gli autentici crateri minerari neolitici alla discesa nel tunnel preistorico sotterraneo.'
    },
    highlights: [
      {
        title: 'Percorso sotterraneo nei cunicoli neolitici (465 metri)',
        detail:
          'Un tunnel di collegamento moderno permette di entrare comodamente in posizione eretta all’interno delle camere estrattive originali alte un metro, dove sono visibili le venature di selce rigata nel calcare giurassico e i segni degli arnesi preistorici.'
      },
      {
        title: 'Tracce originali e figura in carboncino di cinquemila anni fa',
        detail:
          'Sul pilastro della camera nota come "Wielka Komora" sopravvive un misterioso disegno stilizzato a carboncino risalente al Neolitico — talvolta interpretato come figura umana stilizzata o "Grande Madre" — illuminato con cura lungo il percorso guidato.'
      },
      {
        title: 'Paesaggio minerario di superficie e villaggio neolitico ricostruito',
        detail:
          'In superficie il sentiero natura attraversa centinaia di autentici avvallamenti e cumuli calcarei preistorici prima di condurre al villaggio didattico ricostruito con capanne neolitiche ed esempi di lavorazione della selce.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore inclusa la discesa sotterranea e il parco archeologico esterno',
      locationAndAccess: 'In località Sudół 135a presso Ostrowiec Świętokrzyski, a circa 8 km dal centro di Ostrowiec e 45 km da Sandomierz lungo la strada 755.',
      publicTransport: 'Raggiungibile dalla stazione ferroviaria di Ostrowiec Świętokrzyski con autobus locali o taxi (circa 15 minuti di tragitto verso Sudół/Krzemionki).',
      openingHoursNote: 'Aperto tutto l’anno dal martedì alla domenica (lunedì solitamente chiuso o accessibile solo esternamente secondo stagione); i gruppi nei sotterranei partono a orari prestabiliti. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto obbligatorio per il percorso sotterraneo guidato, spesso venduto insieme all’accesso al contiguo Museo Archeologico. Verificare sul sito ufficiale.',
      officialSite: 'https://krzemionki.pl',
      accessibility: 'Il percorso sotterraneo dispone di ascensore d’accesso dal nuovo edificio di ingresso e passerella piana all’interno di gran parte della tratta turistica moderna (verificare preventivamente le dimensioni della cabina).',
      tips: 'Prenotare in anticipo il turno della discesa sotterranea perché i gruppi sono limitati a venti-venticinque persone per salvaguardare il microclima dei cunicoli preistorici, e portare una giacca per i 9–10 °C del sottosuolo.',
      practicalSummary:
        'Le miniere preistoriche di Krzemionki si visitano esclusivamente in gruppo con guida a partenze orarie programmate; in alta stagione o nei ponti festivi i posti nel sottosuolo possono esaurirsi senza prenotazione. La temperatura ipogea resta fredda tutto l’anno (circa 9 °C). Orari esatti dei turni e tariffe sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'A differenza dei minatori dell’età dei metalli, gli uomini del Neolitico a Krzemionki scavarono migliaia di tonnellate di duro calcare usando esclusivamente picconi in corno di cervo, cunei di legno bagnati con acqua e martelli di pietra.',
      'Le asce rituali lucidate di selce rigata prodotte qui erano così preziose da non recare spesso tracce d’uso lavorativo e da venire deposte intatte nelle tombe dei capi fino alle coste del Mar Baltico.'
    ]
  },
  {
    id: 'krzemi-krzemionki-museo-archeologico',
    cityId: 'krzemionki',
    voivodeshipId: 'santacroce',
    nameIt: 'Krzemionki: Museo archeologico',
    namePl: 'Muzeum Archeologiczne',
    zone: 'Territorio regionale',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    unesco: {
      officialName: 'Regione mineraria preistorica di selce rigata di Krzemionki',
      year: 2019,
      criterion: 'Criterio (iii)(iv) — polo espositivo e riserva archeologica delle miniere preistoriche di selce rigata.',
    },
    lat: 50.9714,
    lon: 21.5008,
    description: {
      presentation:
        'Integrato nel moderno padiglione d’accoglienza e ricerca della Riserva di Krzemionki presso Ostrowiec Świętokrzyski, il Museo Archeologico e Riserva di Krzemionki (Muzeum Archeologiczne i Rezerwat "Krzemionki", sezione principale del Museo Storico-Archeologico di Ostrowiec) funge da porta scientifica e didattica al sito UNESCO. Le moderne gallerie espositive multimediali chiariscono ciò che nei bui cunicoli sotterranei si intuisce appena: l’intera catena operativa della preistoria europea, dalla selezione geologica della selce rigata giurassica fino alla scheggiatura delle lame e alla lunga levigatura delle asce su lastre d’arenaria. Accanto a reperti autentici straordinariamente conservati provenienti dagli scavi iniziati nel 1922 — tra cui corni da minatore consumati dall’uso, lucerne neolitiche in pietra, ceramiche con decorazioni cordate e ricostruzioni a grandezza naturale di sepolture delle Culture delle Anfore Globulari — il museo gestisce in superficie anche l’accurato villaggio neolitico sperimentale con capanne di legno e argilla dove si svolgono laboratori didattici di accensione del fuoco e scheggiatura della pietra.',
      historicalContext:
        'Già dal 1928 una parte della riserva divenne area museale statale grazie agli sforzi pionieristici di Stefan Krukowski e del Museo Archeologico Statale di Varsavia. Nel secondo dopoguerra sorsero le prime strutture di tutela scientifica e, dopo la costituzione dell’autonoma istituzione museale collegata a Ostrowiec Świętokrzyski, tra il 2010 e il 2015 l’intero complesso venne dotato del moderno edificio espositivo centrale, di laboratori sperimentali e di percorsi accessibili, contribuendo in modo decisivo al dossier che portò nel 2019 all’iscrizione nella Lista del Patrimonio Mondiale UNESCO.',
      artAndArchitecture:
        'Padiglione museale contemporaneo integrato nel paesaggio boschivo, affiancato da ricostruzioni archeologiche sperimentali in legno, canne e argilla battuta.',
      visitExperience:
        'Complesso didattico ideale prima o dopo l’ingresso nel percorso minerario sotterraneo, con chiare spiegazioni visive e laboratori per famiglie.'
    },
    highlights: [
      {
        title: 'Esposizione "Władcy krzemienia" (I signori della selce)',
        detail:
          'Mostra permanente interattiva che espone asce levigate originali di selce rigata, punte di freccia, reperti funerari e strumenti d’estrazione in corno di cervo rinvenuti sul posto da Jan Samsonowicz e Stefan Krukowski.'
      },
      {
        title: 'Ricostruzione del villaggio preistorico sperimentale',
        detail:
          'All’esterno tra i pini sorgono capanne neolitiche ed eneolitiche a grandezza reale, recinti per il bestiame e postazioni di lavorazione dove durante le giornate dell’archeologia sperimentale gli studiosi dimostrano le tecniche di scheggiatura preistoriche.'
      },
      {
        title: 'Diorami geologici e vita quotidiana dei minatori',
        detail:
          'Sezioni dedicate illustrano come vivevano, cosa mangiavano e quali riti praticavano le comunità che per duemila anni scavarono pozzi e cunicoli sotto l’altopiano di Opatów.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti per il museo e il villaggio ricostruito in superficie (da abbinare al percorso sotterraneo)',
      locationAndAccess: 'Nel complesso centrale di Sudół 135a presso Ostrowiec Świętokrzyski, punto d’ingresso unico dell’intero sito UNESCO.',
      publicTransport: 'Collegamento autobus o taxi da Ostrowiec Świętokrzyski verso Sudół / Krzemionki.',
      openingHoursNote: 'Aperto con gli stessi orari della Riserva Mineraria (generalmente da martedì a domenica, chiuso il lunedì). Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso alla mostra permanente del museo e al villaggio preistorico può essere incluso nel biglietto unico di visita o acquistato separatamente senza scendere nei cunicoli. Verificare sul sito ufficiale.',
      officialSite: 'https://krzemionki.pl',
      accessibility: 'Il padiglione museale al pianterreno e i vialetti del villaggio preistorico in superficie sono ben accessibili.',
      tips: 'Visitare le sale del museo prima del turno di discesa sotterranea per comprendere perfettamente la tecnica dello scavo a pozzi e l’importanza della selce rigata nella preistoria europea.',
      practicalSummary:
        'Il Museo Archeologico di Krzemionki è collocato all’ingresso stesso del percorso minerario UNESCO e ne segue orari, aperture stagionali e chiusure settimanali. L’abbinamento di mostra multimediale, villaggio esterno e cunicoli preistorici offre un quadro completo dell’età della pietra. Orari e tariffe combinate o separate sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il museo conserva la collezione di riferimento sui "fischietti" e sugli strumenti musicali in osso nonché sulle lampade neolitiche ricavate da piccole scodelle di calcare alimentare.',
      'Ogni estate si tengono qui gli "Incontri di Archeologia Sperimentale di Krzemionki" con artigiani e studiosi della preistoria provenienti da tutta Europa.'
    ]
  },
  {
    id: 'kielce-swiety-krzyz-monastero-e-santuario',
    cityId: 'kielce',
    voivodeshipId: 'santacroce',
    nameIt: 'Święty Krzyż: Monastero e santuario',
    namePl: 'Opactwo Świętokrzyskie',
    zone: 'Territorio regionale',
    type: 'santuario',
    stars: 2,
    categories: ['religioso', 'storico'],
    lat: 50.8603,
    lon: 21.0469,
    description: {
      presentation:
        'Arroccato sulla cima solitaria del Monte Łysa Góra (595 m) nel cuore del Parco Nazionale dei Monti di Santacroce, l’antico Monastero benedettino della Santa Croce — oggi Santuario delle Reliquie del Legno della Santa Croce custodito dai Missionari Oblati di Maria Immacolata — è il luogo più antico e carico di leggenda dell’intera regione, cui ha persino dato il nome di Świętokrzyskie. Già santuario pagano protoslavo di cui sopravvive tuttora la misteriosa cinta circolare di pietre ("Wał Kultowy") intorno alla sommità della montagna, il sito accolse i monaci benedettini nell’XI–XII secolo divenendo meta prediletta dei pellegrinaggi dei re polacchi della dinastia Jagellone prima delle grandi campagne militari. Oggi l’imponente complesso tardo-barocco ricostruito nel Settecento racchiude la splendida Basilica della Santissima Trinità, l’elegante chiostro gotico-rinascimentale del XV secolo con volte a stella, la venerata Cappella Oleśnicki dove sono custodite le reliquie della Vera Croce e la cripta con le tombe secolari, inclusa quella mummificata del celebre condottiero seicentesco Jeremi Wiśniowiecki.',
      historicalContext:
        'Secondo la tradizione medievale l’abbazia benedettina fu fondata nel 1006 da Boleslao il Chiodo o attorno al 1136 da Boleslao III Boccatorta, ricevendo nel XIV secolo da san Emerico o dai sovrani d’Ungheria le preziose particelle della Vera Croce da cui derivò l’appellativo "Święty Krzyż" (Santa Croce). Qui furono redatte nel XIII–XIV secolo le "Prediche di Santacroce" (Kazania świętokrzyskie), il più antico monumento letterario in prosa della lingua polacca. Soppressa l’abbazia dallo zar nel 1819 dopo gli incendi e le soppressioni, il complesso servì perfino da duro carcere russo e polacco tra 1882 e 1939 (e campo per prigionieri sovietici nella Seconda guerra mondiale), prima di rinascere come santuario attivo sotto la cura degli Oblati a partire dal 1936.',
      artAndArchitecture:
        'Chiostro tardo-gotico quattrocentesco a volte reticolari innestato nel vasto complesso conventuale e nella basilica classicheggiante-barocca di Józef Fontana del 1781–1806.',
      visitExperience:
        'Escursione spirituale e culturale sulla cima boscata raggiungibile solo a piedi lungo i sentieri storici (o con navetta autorizzata da Huta Szklana) e combinabile con i vicini ghiaioni di Łysa Góra.'
    },
    highlights: [
      {
        title: 'Cappella Oleśnicki e Reliquie della Santa Croce',
        detail:
          'Costruita tra il 1611 e il 1620 in stile manierista con cupola a cassettoni e affreschi seicenteschi su commissione del voivoda Mikołaj Oleśnicki, custodisce nello splendido reliquiario d’oro e argento cinque frammenti attribuiti alla Croce di Cristo.'
      },
      {
        title: 'Chiostro quattrocentesco e Museo Missionario',
        detail:
          'I corridoi del chiostro gotico con grandi archi a sesto acuto ospitano lapidi medievali e conducono all’interessante Museo delle Missioni degli Oblati oltre che alla cripta sotterranea con la celebre teca di Jeremi Wiśniowiecki.'
      },
      {
        title: 'Cinta megalitica protoslava ("Wał Kultowy")',
        detail:
          'Lungo il perimetro della spianata sommitale tra faggi e abeti s’incontra il grande argine ellittico di blocchi quarzitici alto oltre due metri e lungo circa un chilometro e mezzo, eretto dalle tribù pagane tra l’VIII e il X secolo.'
      }
    ],
    practical: {
      recommendedTime: '2–2,5 ore inclusa la salita a piedi da Nowa Słupia o Huta Szklana',
      locationAndAccess: 'Sulla vetta di Święty Krzyż (Łysa Góra) sopra Huta Szklana e Nowa Słupia, a circa 35 km a est di Kielce.',
      publicTransport: 'Autobus regionali da Kielce fino a Nowa Słupia (sentiero reale della salita in 45–60 min nel bosco) oppure fino a Huta Szklana (da qui passeggiata asfaltata di circa 2 km o carrozze autorizzate).',
      openingHoursNote: 'Il Santuario apre tutto l’anno dall’alba fino alla sera; la Cappella delle Reliquie, le cripte e il museo interno seguono orari stabiliti dai padri Oblati. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso alla Basilica e al santuario è gratuito; è previsto un contributo per accedere alle cripte, al Museo Missionario e al vicino ingresso del Parco Nazionale se si arriva da Nowa Słupia. Verificare sul sito ufficiale.',
      officialSite: 'https://swietykrzyz.pl',
      accessibility: 'Dall’ingresso di Huta Szklana una strada asfaltata chiusa alle auto private consente l’accesso con navetta/carrozza dedicata fino al piazzale piano davanti alla chiesa; le cripte hanno scale in pietra.',
      tips: 'Salire lungo il "Sentiero Reale" in pietra da Nowa Słupia attraverso i faggi secolari del Parco Nazionale ripercorrendo il cammino compiuto a piedi dai pellegrini e dai re Jagelloni.',
      practicalSummary:
        'Il Santuario di Święty Krzyż è aperto gratuitamente ai visitatori ogni giorno; tuttavia la cima è vietata alle auto private e raggiungibile a piedi (circa 30–50 minuti) o tramite navette locali autorizzate dal parcheggio di Huta Szklana. Orari delle benedizioni con la reliquia, aperture della cripta e biglietti museali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il manoscritto trecentesco delle "Prediche di Santacroce", ritrovato nella rilegatura di un codice appartenuto all’abbazia nel 1890, contiene le più antiche frasi letterarie in lingua polacca mai scoperte.',
      'Secondo il folklore popolare della regione, nelle notti di tempesta sulle rocce di Łysa Góra ("Monte Calvo") si sarebbero tenuti i sabba delle streghe polacche giunte in volo sui manici di scopa.'
    ]
  },
  {
    id: 'swietokrzyski-parco',
    cityId: 'kielce',
    voivodeshipId: 'santacroce',
    nameIt: 'Święty Krzyż: Parco Nazionale',
    namePl: 'Świętokrzyski Park Narodowy',
    zone: 'Territorio regionale',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale'],
    lat: 50.885,
    lon: 20.92,
    description: {
      presentation:
        'Istituito nel 1950 a tutela della dorsale centrale delle montagne più antiche della Polonia — i Monti di Santacroce (Góry Świętokrzyskie), formatisi oltre trecento milioni di anni fa durante l’orogenesi ercinica e levigati in profili dolci e boscosi — il Parco Nazionale Świętokrzyski custodisce paesaggi naturalistici inconfondibili. Elemento simbolo dell’area protetta sono i celebri "gołoborza": spettacolari distese prive di vegetazione formate da giganteschi blocchi spigolosi di quarzite cambriana grigio-bianca fratturati dall’azione del gelo glaciale, che scendono lungo i versanti di Łysica (614 m, cima più alta della catena) e di Łysa Góra. La fascia inferiore dei rilievi è invece avvolta da foreste maestose e intatte ("Puszcza Jodłowa") di abete bianco, faggio, acero e larice polacco, cantate con amore nei versi dallo scrittore Stefan Żeromski nativo di queste terre. Una rete ordinata di sentieri rossi e blu permette facili escursioni di mezza giornata con piattaforma panoramica sui gołoborza e visita al moderno Museo Naturalistico sul monte.',
      historicalContext:
        'Le prime riserve naturali sul Chełmowa Góra e su Łysa Góra nacquero già tra il 1920 e il 1924 grazie al lavoro di forestali e botanici polacchi come Władysław Szafer e Marian Sokołowski, in parallelo all’appassionata difesa poetica della "Puszcza Jodłowa" da parte di Stefan Żeromski nel 1925. Il 1° maggio 1950 il complesso di creste tra Święta Katarzyna e Nowa Słupia fu ufficialmente elevato a Parco Nazionale, uno dei primi dell’intera Polonia postbellica. Negli ultimi anni il territorio si è ampliato verso est includendo ulteriori settori forestali e sorgenti minerali del versante settentrionale.',
      artAndArchitecture:
        'Riserva naturale di rilievi antichi con imponenti pietraie periglaciali ("gołoborza"), passerella panoramica lignea sospesa sopra i massi quarzitici e centro di educazione ambientale sul monte.',
      visitExperience:
        'Escursioni accessibili lungo il sentiero principale rosso da Święta Katarzyna a Łysica o da Nowa Słupia a Święty Krzyż, coronate dalla terrazza sul gołoborze.'
    },
    highlights: [
      {
        title: 'Gołoborze sotto Święty Krzyż e terrazza panoramica',
        detail:
          'A pochi minuti dal monastero di Święty Krzyż una passerella in legno protetta sporge direttamente sull’immenso mare di massi quarzitici bianchi privi d’alberi ("gołoborze", cioè "nudo di foreste"), offrendo una vista spettacolare sulle vallate circostanti e sui licheni gialli secolari.'
      },
      {
        title: 'Salita a Łysica (614 m) da Święta Katarzyna',
        detail:
          'Il percorso più amato del settore occidentale parte dalla graziosa località di Święta Katarzyna, costeggia la sorgente di San Francesco ("Źródełko św. Franciszka") e risale attraverso l’ombra fresca della foresta d’abeti fino alla vetta rocciosa di Łysica, nella "Corona dei Monti Polacchi".'
      },
      {
        title: 'Museo Naturalistico su Święty Krzyż',
        detail:
          'Ospitato nell’ala occidentale dell’ex edificio conventuale sulla sommità del monte, presenta con diorami e proiezioni la formazione geologica delle pietraie, i fossili cambriani di trilobiti e la fauna della foresta di abete bianco.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3 ore per salita a Łysica o anello da Nowa Słupia al gołoborze',
      locationAndAccess: 'I principali accessi al parco si trovano a Święta Katarzyna (ovest), Nowa Słupia (est) e Huta Szklana (sud), lungo le strade provinciali 752 e 756 a circa 25–35 km da Kielce.',
      publicTransport: 'Autobus regionali e minibus frequenti partono da Kielce (Dworzec Autobusowy) verso Święta Katarzyna e Nowa Słupia.',
      openingHoursNote: 'I sentieri escursionistici del parco sono aperti tutto l’anno durante le ore diurne; la galleria sul gołoborze e il Museo Naturalistico possono chiudere in caso di ghiaccio intenso o nei lunedì invernali. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso alle aree a pagamento del Parco Nazionale (tra cui la terrazza sul gołoborze e la salita a Łysica/Święty Krzyż) richiede il biglietto d’ingresso al parco (acquistabile al varco o online) e un ticket separato per il Museo Naturalistico. Verificare sul sito ufficiale.',
      officialSite: 'https://www.swietokrzyskipn.org.pl',
      accessibility: 'La passeggiata asfaltata da Huta Szklana fino al santuario e il tratto iniziale verso la passerella del gołoborze risultano abbastanza scorrevoli; i sentieri su radici verso Łysica e da Nowa Słupia richiedono calzature da trekking.',
      tips: 'Calzare scarpe da trekking con buona tenuta sulle pietraie di quarzite che diventano molto scivolose con la pioggia, e visitare il bosco in ottobre per ammirare il foliage dorato dei faggi.',
      practicalSummary:
        'Per percorrere i sentieri principali e accedere alla terrazza panoramica sul gołoborze di Święty Krzyż occorre acquistare il biglietto giornaliero dello Świętokrzyski Park Narodowy presso i punti d’ingresso o sul portale online. Il Museo Naturalistico osserva propri orari di apertura e chiusure settimanali in bassa stagione. Tariffe e condizioni aggiornate dei sentieri vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Con i suoi 614 metri (misurazione recente più precisa di Agata/Łysica), il monte Łysica è la vetta più bassa tra tutte le cime che compongono la "Corona delle Montagne Polacche", eppure possiede uno dei boschi misti d’abeti più antichi d’Europa.',
      'Le pietraie dei gołoborza si formarono durante l’ultima glaciazione pleistocenica, quando i monti non furono coperti dai ghiacci ma spaccati dal gelo artico intenso.'
    ]
  },
  {
    id: 'kielce-checiny-castello-reale',
    cityId: 'kielce',
    voivodeshipId: 'santacroce',
    nameIt: 'Chęciny: Castello reale',
    namePl: 'Zamek Królewski',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 50.8006,
    lon: 20.4622,
    description: {
      presentation:
        'Sulle sommità affilate della collina calcarea di Góra Zamkowa (367 m), circa quindici chilometri a sud-ovest di Kielce, le scenografiche rovine del Castello Reale di Chęciny svettano con due alte torri gemelle cilindriche e una terza torre quadrata visibili a chilometri di distanza dalla strada statale S7. Fondata fra la fine del Duecento e l’inizio del Trecento come fortezza di confine inespugnabile dell’altopiano di Santacroce, la rocca sorge proprio sopra l’antica cittadina di Chęciny sfruttando la cresta rocciosa allungata tra il castello superiore (Zamek Górny) — la parte più antica e fortificata — e il castello inferiore (Zamek Dolny) con ampio cortile e bastione poligonale. Dopo il grandioso intervento conservativo degli ultimi anni, i visitatori possono salire sulle piattaforme panoramiche di entrambe le torri principali per ammirare una vista mozzafiato a 360 gradi fino ai Monti Tatra nelle giornate limpidissime, esplorare la camera della tesoreria, la torre prigione e partecipare alle animazioni medievali estive nel cortile.',
      historicalContext:
        'Iniziato intorno al 1295 dal re boemo Venceslao II o dal vescovo di Cracovia Jan Muskata e rafforzato tra il 1306 e il 1331 da Ladislao I il Breve, il castello di Chęciny divenne nel XIV secolo uno dei luoghi politici più importanti della Polonia: qui si tennero celebri diete reali, si custodì il tesoro dell’Arcidiocesi di Gniezno prima della vittoria di Płowce (1331) e si concentrò l’esercito prima della battaglia di Grunwald. Casimiro III il Grande ne fece una reggia monumentale e dal XVI secolo la fortezza ospitò la vedova reale Bona Sforza, prima della decadenza seguita ai saccheggi di Jerzy Lubomirski nel 1657 e degli svedesi nel 1707.',
      artAndArchitecture:
        'Rocca gotica medievale di sommità in pietra calcarea e mattoni su cresta allungata, caratterizzata dalle inconfondibili torri circolari di avvistamento e difesa occidentale e orientale.',
      visitExperience:
        'Breve salita panoramica di dieci minuti a piedi dalla piazza del borgo fino alla cima della cresta, con ascensione alle torri e percorsi didattici nel cortile.'
    },
    highlights: [
      {
        title: 'Salita sulle due Torri Panoramiche',
        detail:
          'Le due alte torri occidentali dotate di scale interne in legno ricostruite offrono oggi terrazze panoramiche vertiginose su Chęciny, sui Monti Świętokrzyskie e persino — in condizioni eccezionali di visibilità — fino alla sagoma dei Monti Tatra a oltre centosessanta chilometri a sud.'
      },
      {
        title: 'Castello Superiore, pozzo profondo e Tesoro',
        detail:
          'Nel nucleo medievale orientale si osserva l’antico pozzo scavato nella roccia calcarea fino a cento metri di profondità per resistere agli assedi, accanto alle sale espositive delle armature medievali e alla camera del tesoro.'
      },
      {
        title: 'Centro storico di Chęciny e Casa Niemczówka',
        detail:
          'Ai piedi del colle il borgo conserva la piazza settecentesca, le ex miniere reali di marmo "chéciński" e la rinascimentale casa borghese Niemczówka (1570) trasformata in punto museale sulla storia della regina Bona Sforza.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore inclusa la salita a piedi dal parcheggio ai piedi del colle',
      locationAndAccess: 'Sul colle Góra Zamkowa a Chęciny, subito all’uscita Chęciny della superstrada S7 tra Kielce e Cracovia.',
      publicTransport: 'Autobus locali ZTM Kielce (linea 31) o bus regionali da Kielce (Dworzec Autobusowy) fino al centro di Chęciny in circa 25 minuti.',
      openingHoursNote: 'Aperto tutto l’anno (con orario esteso da aprile a ottobre e orari ridotti invernali in caso di maltempo o ghiaccio sulle torri). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso comprensivo di accesso al cortile, alle esposizioni interne e alle torri panoramiche (riduzioni per famiglie e gruppi). Verificare sul sito ufficiale.',
      officialSite: 'https://zamek.checiny.pl',
      accessibility: 'La salita al castello è ripida ma lastricata; il cortile inferiore presenta alcuni dislivelli e le torri panoramiche sono raggiungibili esclusivamente tramite ripide scale a chiocciola e rampe lignee.',
      tips: 'Nelle calde giornate estive visitare al mattino presto o verso il tardo pomeriggio (quando in estate è talvolta aperta la suggestiva visita serale illuminata) e non trascurare la vicina Niemczówka in paese.',
      practicalSummary:
        'Il Castello Reale di Chęciny è aperto tutto l’anno ma adatta strettamente orari e accessibilità alle torri in base alla stagione e alle condizioni meteorologiche (vento forte o neve possono impedire la salita alle torri). Parcheggi dedicati sorgono ai piedi della salita in paese. Orari giornalieri e tariffe aggiornate vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Secondo una leggenda romantica molto popolare, nelle notti di luna apparirebbe fra le torri lo spettro del "Cavaliere Nero" oppure la carrozza fantasma della regina italiana Bona Sforza intenta a salvare il proprio tesoro prima di lasciare la Polonia nel 1556.',
      'Grazie alla sua posizione spettacolare sulle rupi, il castello servì nel 1968 da scenografia per le scene di Kamieniec Podolski nel celebre kolossal storico polacco "Pan Wołodyjowski".'
    ]
  },
  {
    id: 'kielce-checiny-grotta-raj',
    cityId: 'kielce',
    voivodeshipId: 'santacroce',
    nameIt: 'Chęciny: Grotta Raj',
    namePl: 'Jaskinia Raj',
    zone: 'Territorio regionale',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 50.8229,
    lon: 20.5034,
    description: {
      presentation:
        'Nascosta sotto una dolce collina boscata tra Kielce e Chęciny, la Grotta Raj ("Grotta del Paradiso") è unanimemente celebrata dai geologi come la cavità carsica più bella e riccamente concrezionata dell’intera Polonia. Scoperta casualmente soltanto nel 1964 da un gruppo di giovani studenti speleologi, la grotta conserva su una modesta lunghezza totale di circa duecentoquaranta metri una concentrazione sbalorditiva di oltre quarantasette mila stalattiti, stalagmiti, colonne e cortine calcaree — spesso sottili come canne d’organo e traslucide, dette localmente "makarony" — che ricoprono fittamente ogni volta e parete in forme fantastiche. Nel percorso turistico sotterraneo lungo circa centoottanta metri, le guide conducono piccoli gruppi lungo una passerella illuminata ad arte fra la Sala del Campo, la Sala Złomisk e la grandiosa Sala delle Stalattiti, mantenendo rigorosamente protetto il delicato microclima ipogeo. Nell’edificio d’ingresso è inoltre allestito il Centro dell’Uomo di Neanderthal, poiché negli scavi d’entrata sono stati ritrovati utensili in selce del Paleolitico medio e ossa di mammut e rinoceronti lanosi.',
      historicalContext:
        'Formatasi nel corso di milioni di anni all’interno dei calcari devoniani dell’altopiano di Santacroce e frequentata ciclicamente circa cinquantamila anni fa dai cacciatori neandertaliani che lasciarono nella prima camera punte musteriane di selce, la grotta rimase celata sotto detriti di cava fino al 1963–1964, quando quattro ragazzi di una scuola tecnica geologica di Cracovia rimossero alcuni massi entrando nelle sale vergini. Impressionati dall’integrità spettacolare delle formazioni, i geologi guidati da Zbigniew Rubinowski la dichiararono subito riserva naturale protetta (1968), costruirono un tunnel artificiale di accesso a doppia porta stagna e l’aprirono al pubblico nel 1972.',
      artAndArchitecture:
        'Sistema carsico devoniano con passerella turistica sotterranea illuminata e padiglione didattico dedicato all’archeologia pleistocenica.',
      visitExperience:
        'Visita guidata brevissima ma intensissima (circa 45 minuti tra museo d’ingresso e grotta), con accesso rigorosamente contingentato per proteggere le concrezioni calcaree.'
    },
    highlights: [
      {
        title: 'Sala delle Stalattiti e "Pagoda" calcarea',
        detail:
          'Con oltre duecento concrezioni per metro quadrato, il soffitto della sala più celebre appare come una foresta capovolta di cristalli e cannelli bianco-avorio e ambra, accompagnato da colonne e drappeggi che richiamano cascate pietrificate.'
      },
      {
        title: 'Museo e accampamento dell’Uomo di Neanderthal',
        detail:
          'Nel padiglione d’ingresso una mostra preistorica espone autentici strumenti di selce musteriani, zanne originali di mammut, corna di rinoceronte lanoso e una ricostruzione scenografica dell’accampamento neandertaliano che sorgeva all’imboccatura originaria.'
      },
      {
        title: 'Sala delle Colonne e microclima protetto',
        detail:
          'Nella camera centrale enormi colonne nate dalla fusione secolare tra stalattiti e stalagmiti dividono la volta bassa in piccole cappelle naturali, illuminate a bassa emissione termica per impedire la crescita di alghe verdi sulle pareti.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa per museo d’ingresso e turno sotterraneo guidato',
      locationAndAccess: 'In località Dobrzączka (Chęciny), lungo una breve diramazione boscata dalla strada S7 a metà strada tra Kielce e Chęciny (circa 11 km da Kielce).',
      publicTransport: 'Autobus urbano ZTM Kielce (linea 31 fino alla fermata vicino al bivio Chęciny / Szewce, poi circa 20 minuti a piedi nel bosco) oppure taxi da Kielce.',
      openingHoursNote: 'Aperta da metà gennaio a metà novembre (chiusa circa due mesi tra novembre e gennaio e nei lunedì non festivi); ingressi solo su turno guidato ogni 15–30 minuti. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto obbligatorio prenotabile online con largo anticipo sul portale della grotta (molti giorni estivi registrano il tutto esaurito settimane prima). Verificare sul sito ufficiale.',
      officialSite: 'https://jaskiniaraj.pl',
      accessibility: 'Il percorso interno su passerella prevede alcuni tratti stretti e gradini; si consiglia di contattare in anticipo il centro visitatori per verificare la possibilità di accedere in sedia a rotelle accompagnati.',
      tips: 'Prenotare assolutamente i biglietti online con settimane di anticipo per visite tra maggio e settembre e presentarsi almeno 20 minuti prima con un maglione (temperatura costante di 9 °C e umidità al 95%). Non è consentito fotografare né toccare le rocce.',
      practicalSummary:
        'La Grotta Raj ammette un massimo di poche centinaia di visitatori al giorno in gruppi guidati di quindici persone ogni quarto d’ora per evitare alterazioni termiche dell’aria interna; senza prenotazione online anticipata è molto difficile trovare posto in giornata. Chiude completamente nel tardo autunno e il lunedì. Orari stagionali e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La velocità media di crescita delle delicate stalattiti a tubicino nella Grotta Raj è stimata in appena un millimetro ogni dieci-centocinquanta anni.',
      'Per proteggere il fragile ambiente da contaminazioni esterne, all’ingresso tutti i gruppi attraversano due porte ermetiche che fungono da camera di compensazione termica e umidità.'
    ]
  },
  {
    id: 'sandom-opatow-collegiata-di-san-martino',
    cityId: 'sandomierz',
    voivodeshipId: 'santacroce',
    nameIt: 'Opatów: Collegiata di San Martino',
    namePl: 'Kolegiata św. Marcina',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico'],
    lat: 50.8014,
    lon: 21.4239,
    description: {
      presentation:
        'Dominando il profilo della cittadina storica di Opatów a metà strada tra Sandomierz e Kielce, l’antica Collegiata di San Martino Vescovo è considerata uno dei più importanti ed enigmatici monumenti dell’architettura romanica in Polonia, arricchita nel Rinascimento e nel Barocco da tesori scultorei ed artistici di primissimo ordine. La maestosa basilica a tre navate con transetto e due massicce torri occidentali in pietra calcarea lavorata risale alla seconda metà del XII secolo, conservando intatti i portali romanici strombati, le eleganti finestre bifore del transetto e il celebre portale settentrionale con raffinati capitelli scolpiti. All’interno l’ambiente solenne e luminoso custodisce uno dei capolavori supremi della scultura rinascimentale centroeuropea: il celebre monumento funebre bronzeo di Krzysztof Szydłowiecki, gran cancelliere del Regno sotto Sigismondo I il Vecchio, decorato dal celeberrimo bassorilievo in bronzo noto come il "Lamento di Opatów", che raffigura ventisette figure di cortigiani, umanisti e familiari in profondo cordoglio.',
      historicalContext:
        'Fondata probabilmente attorno al 1140–1160 dal principe Enrico di Sandomierz (secondo una celebre tradizione collegata anche ai Cavalieri Templari o ai Canonici Regolari giunti in Terra Santa), la collegiata divenne sede di vescovi missionari per la Rutenia nel Duecento e successivamente proprietà della potente stirpe dei magnati Szydłowiecki. Nel Cinquecento Krzysztof Szydłowiecki ne fece il pantheon della propria famiglia affidando la realizzazione dei sepolcri alla bottega reale cracoviana di Bartolomeo Berrecci e Giovanni Cini da Siena. Gravemente danneggiata negli incendi del 1502 durante l’incursione tartara e restaurata nei secoli successivi con volte e tele settecentesche (tra cui battaglie storiche polacche dipinte alle pareti), mantiene intatto il suo cuore romanico.',
      artAndArchitecture:
        'Basilica romanica in blocchi di pietra calcarea a tre navate con transetto, abbinata a monumenti funebri rinascimentali in bronzo di scuola cracoviano-senese e volte barocche settecentesche.',
      visitExperience:
        'Sosta imperdibile lungo l’asse Sandomierz–Kielce, abbinabile alla vicina Porta di Varsavia e ai sotterranei storici di Opatów.'
    },
    highlights: [
      {
        title: 'Tomba bronzea di Krzysztof Szydłowiecki e "Lamento di Opatów"',
        detail:
          'Nella cappella accanto all’altare maggiore il cenotafio eseguito tra il 1532 e il 1541 dalla bottega di Bartolomeo Berrecci e Giovanni Cini custodisce la lastra bronzea giacente del Cancelliere e la celebre scena sottostante del "Lament opatowski", con personaggi scolpiti dal vero di sorprendente espressività rinascimentale.'
      },
      {
        title: 'Facciata e portali romanici del XII secolo',
        detail:
          'Sul fianco settentrionale e sulla facciata occidentale fra le due torri si ammirano i preziosi portali romanici a tutto sesto in arenaria chiara con archivolti e mensole figurate risalenti alla fondazione originaria.'
      },
      {
        title: 'Tele delle battaglie polacche alle pareti del presbiterio',
        detail:
          'Sopra gli stalli lignei seicenteschi campeggiano grandi dipinti storici del Settecento dedicati a grandi vittorie della Polonia — come la battaglia di Grunwald, di Vienna e di Hundsfeld — un caso piuttosto raro in un edificio ecclesiastico.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti circa',
      locationAndAccess: 'In Plac Obrońców Pokoju 2 a Opatów, circa 30 km a nord-ovest di Sandomierz e 18 km a sud-est di Ostrowiec Świętokrzyski.',
      publicTransport: 'Collegata da autobus regionali e corse interurbane frequenti tra Sandomierz, Ostrowiec Świętokrzyski e Kielce (fermata Opatów Dworzec / Centrum a pochi minuti a piedi).',
      openingHoursNote: 'Aperta quotidianamente; fuori dagli orari delle messe per accedere alle cappelle con il "Lamento" o chiedere spiegazioni storiche può essere necessario rivolgersi all’ufficio parrocchiale sul fianco della chiesa. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito (eventuale offerta libera per l’illuminazione della cappella bronzea e delle tele).',
      officialSite: 'https://kolegiataopatow.pl',
      accessibility: 'Accesso quasi pianeggiante dal sagrato fino alla navata principale.',
      tips: 'Portare una moneta per azionare eventualmente la luce artistica vicino al "Lamento di Opatów" e abbinare subito una passeggiata nel vicinissimo Percorso Sotterraneo di Opatów sotto la piazza del mercato.',
      practicalSummary:
        'La Collegiata di San Martino a Opatów è aperta ogni giorno gratuitamente ai visitatori; la chiusura dell’eventuale cancellata interna di fronte al presbiterio al di fuori delle ore di punta può richiedere una rapida richiesta al sagrestano o in canonica accanto. Orari delle messe e disponibilità delle visite guidate vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il "Lamento di Opatów" è ritenuto la più antica rappresentazione collettiva di ritratti rinascimentali laici realistici in tutta l’arte polacca, con personaggi identificati tra il re Sigismondo I, i vescovi e gli intellettuali dell’umanesimo.',
      'Il mistero dell’origine esatta della collegiata (attribuita da alcuni cronisti a una commenda dei Templari o all’ordine gerosolimitano di San Giovanni) alimenta ancora oggi dibattiti storici e leggende locali.'
    ]
  },
  {
    id: 'sandom-opatow-porta-di-varsavia',
    cityId: 'sandomierz',
    voivodeshipId: 'santacroce',
    nameIt: 'Opatów: Porta di Varsavia',
    namePl: 'Brama Warszawska',
    zone: 'Territorio regionale',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 50.8029,
    lon: 21.4217,
    description: {
      presentation:
        'Eretta all’estremità nord-orientale del piccolo centro storico di Opatów lungo l’antica strada verso Radom e Varsavia, la Porta di Varsavia (Brama Warszawska) è l’unica superstite delle quattro porte fortificate che un tempo proteggevano la città cinta da mura all’inizio del Cinquecento. La massiccia torre a pianta quadrata in pietra calcarea locale e mattoni colpisce per l’imponente fornice ad arco gotico-rinascimentale attraversato ancora oggi dal traffico pedonale e dalle vie urbane, sormontato nella parte superiore da un elegante coronamento ad attico rinascimentale in mattoni decorato da nicchie cieche e merli sagomati che risale ai restauri di fine Cinquecento. Sulla facciata rivolta verso l’esterno delle antiche mura spicca l’effigie scolpita della Madonna con Bambino affiancata da una lapide commemorativa storica e dai fori di alloggiamento dell’antico ponte levatoio sopra il fossato ormai colmato. Accanto alla porta sopravvive inoltre un tratto autentico delle mura difensive cinquecentesche.',
      historicalContext:
        'Dopo i devastanti saccheggi compiuti dai Tatari di Crimea nel 1502 che ridussero in cenere gran parte dell’abitato aperto, il gran cancelliere Krzysztof Szydłowiecki — diventato proprietario di Opatów nel 1514 — ottenne da re Sigismondo I il permesso di cingere la città con robuste mura in pietra lunghe circa un chilometro e munite di quattro porte: Cracovia, Lublino, Sandomierz e Varsavia. Innalzata tra il 1520 e il 1530, solo la Porta di Varsavia è scampata alle demolizioni ottocentesche imposte dalle autorità dopo le spartizioni della Polonia, restando oggi il simbolo civico per eccellenza di Opatów accanto alla Collegiata romanica.',
      artAndArchitecture:
        'Porta urbica fortificata tardo-gotica e rinascimentale del XVI secolo in pietra calcarea e laterizio con arcate a sesto acuto e attico a pinnacoli laterali.',
      visitExperience:
        'Tappa rapida e suggestiva lungo il passeggio tra la Collegiata di San Martino e il Rynek di Opatów, ideale come cornice fotografica sulle strade storiche.'
    },
    highlights: [
      {
        title: 'Fornice d’ingresso e nicchia con la Madonna',
        detail:
          'Attraversando l’alto arco passante della porta si possono esaminare da vicino i robusti conci di pietra dell’imposta, i solchi lasciati un tempo dalle saracinesche di difesa e il bassorilievo votivo murato sopra l’arcata.'
      },
      {
        title: 'Attico rinascimentale cinquecentesco',
        detail:
          'Il coronamento superiore in laterizio rosso con nicchie semicircolari e merlatura sagomata testimonia la transizione architettonica dal Medioevo difensivo al Rinascimento voluto dal cancelliere Szydłowiecki.'
      },
      {
        title: 'Tratto delle mura e collegamento al centro',
        detail:
          'Immediatamente a lato della porta si scorgono i resti restaurati del vecchio muro di cinta cittadino che guidano in cinque minuti a piedi verso la Collegiata e i celebri sotterranei commerciali sotto il Rynek.'
      }
    ],
    practical: {
      recommendedTime: '15–20 minuti (1 ora combinando il vicino Percorso Sotterraneo di Opatów)',
      locationAndAccess: 'All’incrocio tra ul. Partyzantów e ul. Tadeusza Kościuszki sul limite nord del centro storico di Opatów, a 250 metri dal Rynek.',
      publicTransport: 'A 5 minuti a piedi dalla fermata centrale degli autobus di Opatów.',
      openingHoursNote: 'Monumento urbano esterno visibile e attraversabile liberamente 24 ore su 24 tutti i giorni dell’anno.',
      ticketsNote: 'Completamente gratuito (l’eventuale visita al vicino Percorso Turistico Sotterraneo sotto il Rynek prevede biglietto proprio).',
      officialSite: 'https://opatow.pl',
      accessibility: 'Il passaggio pedonale attraverso l’arcata inferiore è piano e lastricato al livello stradale.',
      tips: 'Non lasciare Opatów senza aver visitato il vicino Percorso Sotterraneo nel Rynek (Podziemna Trasa Turystyczna w Opatowie) e senza assaggiare le famose caramelle artigianali al latte "Krówka Opatowska", prodotte localmente secondo la ricetta storica.',
      practicalSummary:
        'La Porta di Varsavia di Opatów è un monumento urbano esterno sempre visibile gratuitamente a ogni ora senza prenotazioni o cancelli. Per integrare la sosta con la visita guidata delle antiche cantine mercantili del Rynek (a duecento metri), verificare gli orari dei turni sul sito ufficiale turistico di Opatów.'
    },
    curiosities: [
      'A Opatów viene prodotta una delle varietà più apprezzate e famose in Polonia delle celebri caramelle morbide "Krówka", protette localmente come prodotto tradizionale regionale.',
      'Le altre tre porte gemelle costruite intorno al 1525 (Cracovia, Lublino e Sandomierz) furono quasi interamente smantellate nella prima metà dell’Ottocento per ricavare materiale stradale.'
    ]
  },
  {
    id: 'krzemi-jedrzejow-abbazia-cistercense',
    cityId: 'krzemionki',
    voivodeshipId: 'santacroce',
    nameIt: 'Jędrzejów: Abbazia cistercense',
    namePl: 'Opactwo Cystersów',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico'],
    lat: 50.6392,
    lon: 20.2969,
    description: {
      presentation:
        'Sulla via storica tra Kielce e Cracovia, alla periferia nord-orientale della cittadina di Jędrzejów, sorge la più antica abbazia cistercense della Polonia (Archiopactwo Cystersów), fondata nel XII secolo dai monaci giunti dall’abbazia borgognona di Morimond. Sebbene l’esterno rifletta i grandiosi rifacimenti barocchi del Settecento con facciata concavo-convessa movimentata e due torri campanarie sormontate da eleganti cupole a cipolla, l’interno della chiesa abbaziale dell’Assunzione di Maria e di Sant’Adalberto serba ancora le imponenti arcate a tutto sesto, i pilastri e l’abside dell’impianto romanico-cistercense originario, fuso con stucchi, affreschi e altari rococò di altissimo livello. Cuore devozionale del santuario è la tomba-altare del beato Wincenty Kadłubek, celebre vescovo di Cracovia e primo grande cronista della storia polacca, che qui si ritirò da monaco cistercense negli ultimi anni di vita. Il complesso ospita inoltre un’eccezionale biblioteca, il prezioso coro ligneo barocco e un monumentale organo storico celebre per i concerti estivi.',
      historicalContext:
        'Fondata intorno al 1140 dalla famiglia nobile dei Gryfita (Janik, arcivescovo di Gniezno, e suo fratello Klemens) presso un precedente piccolo luogo di culto, l’abbazia accolse i monaci francesi di Morimond divenendo il capostipite dell’architettura cistercense nell’Europa centro-orientale. Nel 1218 il vescovo cracoviano Wincenty Kadłubek rinunciò alla cattedra per vestire l’abito bianco a Jędrzejów, morendovi nel 1223. Dopo gli incendi e un grave rogo nel 1800, la chiesa mantenne le proprie volte romanico-gotiche abbracciate da decorazioni tardo-barocche completate a metà Settecento. Soppressa dal governo russo nel 1819, l’abbazia tornò ai cistercensi polacchi nel 1945 ricevendo da papa Benedetto XVI nel 2009 lo status di basilica minore e arcicattedra storica monastica.',
      artAndArchitecture:
        'Basilica romanico-cistercense del XII-XIII secolo in pietra calcarea con presbiterio rettilineo e cappelle laterali, rivestita all’esterno e nelle volte da architettura tardo-barocca e rococò settecentesca.',
      visitExperience:
        'Visita serena tra chiostro monastico, chiesa con l’organo storico e la cappella del cronista Wincenty Kadłubek.'
    },
    highlights: [
      {
        title: 'Sarcofago e reliquie del Beato Wincenty Kadłubek',
        detail:
          'Nella luminosa cappella rococò settecentesca costruita lungo la navata laterale riposano in un reliquiario dorato le spoglie del grande storico medievale autore della "Chronica Polonorum", il primo polacco a scrivere una storia organica della patria.'
      },
      {
        title: 'Organo barocco monumentale di Joseph Sitarski',
        detail:
          'Costruito tra il 1745 e il 1754 dall’organaro Joseph Sitarski (o maestranze cracoviane), il grandioso organo a quattro tastiere e oltre tremila canne conserva uno dei timbri barocchi più puri d’Europa ed è fulcro di un celebre festival estivo internazionale.'
      },
      {
        title: 'Testimonianze romaniche nel presbiterio e chiostro',
        detail:
          'Nell’ala conventuale adiacente alla navata meridionale e nella parte alta del presbiterio sono ancora visibili il paramento murario medievale a conci regolari, le bifore cistercensi e l’ala del vecchio capitolo conventuale.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa',
      locationAndAccess: 'In ul. Klasztorna 20 nella zona nord di Jędrzejów, a circa 40 km a sud-ovest di Kielce vicino alla superstrada S7.',
      publicTransport: 'Treni regionali diretti da Kielce e Cracovia fino alla stazione di Jędrzejów (poi circa 25 minuti a piedi attraverso il centro o breve corsa locale).',
      openingHoursNote: 'La basilica apre quotidianamente dall’alba alla sera; l’accesso al chiostro e le visite guidate alle memorie monastiche si effettuano di norma concordando con i padri o al termine delle funzioni. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla chiesa abbaziale; offerta libera gradita per le visite guidate conventuali.',
      officialSite: 'https://jedrzejow.cystersi.pl',
      accessibility: 'Ingresso alla chiesa agevole su rampa laterale fino alle navate principali; alcune zone conventuali hanno scalini antichi.',
      tips: 'Abbinare la tappa all’abbazia con la visita al curioso e celebre Museo degli Orologi Solari Przypkowskich nel pieno centro di Jędrzejów, uno dei tre più importanti al mondo nel suo genere.',
      practicalSummary:
        'L’Abbazia Cistercense di Jędrzejów è accessibile gratuitamente tutto l’anno nel rispetto della vita monastica attiva e degli orari delle messe conventuali. Per visite guidate al chiostro storico, alla sacrestia o per assistere ai concerti del Festival Organistico Estivo è necessario informarsi in anticipo. Orari aggiornati vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A soli dieci minuti a piedi dall’abbazia si trova il Museo Przypkowski, che custodisce una straordinaria collezione di oltre seicento meridiane e strumenti astronomici dal XVI secolo, inclusa una meridiana appartenuta a Niccolò Copernico.',
      'Nel 1945 i monaci cistercensi riuscirono a tornare a Jędrzejów dopo centoventisei anni esatti dalla soppressione decretata dallo zar nel 1819.'
    ]
  },
  {
    id: 'krzemi-tokarnia-museo-all-aperto',
    cityId: 'krzemionki',
    voivodeshipId: 'santacroce',
    nameIt: 'Tokarnia: museo all\'aperto',
    namePl: 'Muzeum Wsi Kieleckiej',
    zone: 'Territorio regionale',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 50.7656,
    lon: 20.4447,
    description: {
      presentation:
        'Adagiato su sessantacinque ettari di prati erbosi, boschetti e piccoli specchi d’acqua nell’ampia ansa del fiume Czarna Nida a una ventina di chilometri a sud di Kielce, il Parco Etnografico di Tokarnia (Muzeum Wsi Kieleckiej – Park Etnograficzny w Tokarni) offre una ricostruzione fedele e suggestiva della civiltà rurale e piccolo-cittadina dell’antico altopiano di Santacroce fra il XVIII e il primo Novecento. Oltre ottanta edifici storici in legno e pietra trasferiti da ogni angolo del voivodato sono ordinati per settori paesaggistici e tipologici: il settore della piccola cittadina agricola ("Małomiasteczkowy") con botteghe e casa del farmacista, il settore dell’altopiano di Loess e delle pianure della Vistola, il settore dei monti Świętokrzyskie con baite e stalle di montagna e l’aristocratico settore signorile ("Dworsko-folwarczny") attorno allo splendido maniero di Suchedniów del 1812 e al maestoso granaio ottagonale di Złota. L’anima rurale prende vita tra mulini a vento, una magnifica chiesa lignea settecentesca da Rogów, fucine e laboratori tradizionali.',
      historicalContext:
        'Progettato dal professor Roman Reinfuss a partire dalla metà degli anni Settanta per preservare le architetture popolari e nobiliari di campagna prima che sparissero sotto l’urbanizzazione moderna, il museo all’aperto aprì le sue prime sezioni al pubblico nel 1977. Nel corso dei decenni la raccolta è cresciuta costantemente integrando rarissimi fabbricati produttivi come il mulino ad acqua di Pierzchnica, l’apiario storico, l’oleificio tradizionale e l’antica casa del medico di Bieliny, diventando uno dei maggiori skansen della Polonia centrale e sede privilegiata di rievocazioni etnografiche stagionali.',
      artAndArchitecture:
        'Architettura vernacolare polacca in legno di pino e larice ("konstrukcja zrębowa") con tetti in paglia di segale o scandole, affiancata da manieri classicisti di campagna ("dwór") e case urbane di fine Ottocento.',
      visitExperience:
        'Lunga passeggiata pianeggiante immersa nel verde attraverso diversi villaggi storici, ideale per famiglie e appassionati di architettura rurale e fotografia.'
    },
    highlights: [
      {
        title: 'Chiesa lignea di Rogów e settore della cittadina storica',
        detail:
          'La chiesetta in legno di larice risalente al 1763 proveniente da Rogów incanta con i suoi altari barocchi intagliati e le policromie tradizionali, fronteggiando le botteghe di sarti, calzolai, una farmacia d’epoca e una locanda di campagna.'
      },
      {
        title: 'Maniero nobiliare di Suchedniów e Granaio di Złota',
        detail:
          'Nel settore padronale l’elegante palazzo signorile in legno del 1812 con colonnato d’ingresso mostra gli arredi aristocratici della nobiltà rurale ottocentesca, accanto a uno spettacolare granaio ottagonale a due piani costruito nel 1719.'
      },
      {
        title: 'Mulini a vento e capanne montane dei Świętokrzyskie',
        detail:
          'Sulle alture esposte al vento girano le grandi pale lignee dei mulini a torre e a perno ("koźlak") di Dębska Wola e Grzmucin, mentre più in basso si visitano le autentiche case contadine dai mobili dipinti di rosso e blu cobalto.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3 ore per esplorare con calma i vari settori del parco',
      locationAndAccess: 'Subito accanto all’uscita della superstrada S7 tra Chęciny e Jędrzejów (Tokarnia 303), a 20 km a sud-ovest di Kielce.',
      publicTransport: 'Autobus regionali da Kielce in direzione Jędrzejów o Chęciny (verificare la fermata più vicina presso Tokarnia / Skansen, circa 15 minuti a piedi dall’uscita stradale).',
      openingHoursNote: 'Aperto tutto l’anno: da aprile a ottobre sono visitabili anche gli interni di gran parte delle case storiche con personale di sala; da novembre a marzo si accede soprattutto agli esterni con orario invernale ridotto e chiusura del lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso intero o ridotto per famiglie (tariffa ridotta in stagione invernale quando gli interni sono chiusi); giornata gratuita settimanale stabilita dal regolamento museale. Verificare sul sito ufficiale.',
      officialSite: 'https://mwk.com.pl',
      accessibility: 'I vialetti principali tra i settori hanno fondo ghiaioso compatto e pendenze dolci; tuttavia gli interni delle case contadine storiche presentano soglie alte in legno e spazi ridotti.',
      tips: 'Organizzare la visita tra maggio e settembre nelle domeniche di festa folcloristica ("Jarmark Agroturystyczny" o dimostrazioni di trebbiatura e panificazione) per vedere in azione forni, telai e fucine.',
      practicalSummary:
        'Il Parco Etnografico di Tokarnia si visita tutto l’anno ma l’apertura completa degli interni delle cascine e dei mulini avviene prevalentemente nella bella stagione da aprile a ottobre. Nei mesi invernali l’ingresso resta possibile con percorso esterno a tariffa ridotta; chiusura settimanale del lunedì. Orari precisi, calendario delle fiere tradizionali e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il grande granaio in legno di larice proveniente da Złota Pińczowska (1719) non contiene un solo chiodo di ferro nella propria struttura portante ottagonale, tenuta insieme esclusivamente da incastri di carpenteria.',
      'Grazie all’integrità assoluta degli scenari campestri, il parco di Tokarnia ha ospitato decine di set cinematografici storici polacchi, inclusi "Śluby panieńskie" e "Wołyń".'
    ]
  }
];
