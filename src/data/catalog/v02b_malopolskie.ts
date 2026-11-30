import { Place } from '../../types/guide';

export const PLACES_V02B: Place[] = [
  // ============================================================================
  // MAŁOPOLSKIE — PARTE 2: WADOWICE, TARNÓW, ZAKOPANE/TATRA, NOWY SĄCZ, OŚWIĘCIM (idx 158..172)
  // ============================================================================
  {
    id: 'oswiec-wadowice-casa-natale-di-karol-wojtyla',
    cityId: 'oswiecim',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Wadowice: Casa natale di Karol Wojtyła',
    namePl: 'Dom Rodzinny Jana Pawła II',
    zone: 'Altre città',
    type: 'museo',
    stars: 2,
    categories: ['religioso', 'storico'],
    lat: 49.8834,
    lon: 19.4939,
    description: {
      presentation:
        'A ridosso della basilica parrocchiale di Wadowice, al numero 7 di via Kościelna, l’edificio d’angolo ottocentesco dove nacque Karol Wojtyła il 18 maggio 1920 ospita dal 2014 uno dei musei biografici più tecnologicamente curati e coinvolgenti della Polonia. Il cuore commovente della visita rimane l’appartamento di due stanze e cucina al primo piano preso in affitto dal sottotenente Karol Wojtyła senior e dalla moglie Emilia Kaczorowska, ricostruito con gli arredi originali della famiglia: i ritratti dei genitori, il tavolo di famiglia, i libri scolastici e gli sci giovanili del futuro papa. Attorno a quel nucleo domestico, l’intero stabile su quattro piani è stato trasformato in un percorso espositivo moderno di oltre mille metri quadrati che ripercorre in sedici zone tematiche l’intero secolo di Wojtyła: l’infanzia a Wadowice segnata dalla scomparsa precoce della madre e del fratello, l’amicizia con la comunità ebraica locale, la Cracovia clandestina del Teatro Rapsodico durante l’occupazione nazista, il ministero episcopale e gli anni cruciali del pontificato fino alla canonizzazione.',
      historicalContext:
        'La palazzina fu costruita intorno al 1870 e dal 1911 appartenne al commerciante ebreo Chaim Bałamuth, nel cui piano terra si trovava il negozio di articoli casalinghi mentre i Wojtyła occuparono il modesto appartamento al primo piano tra il 1919 e il 1938, anno del trasferimento di padre e figlio a Cracovia per gli studi universitari. Dopo l’elezione papale del 1978, le stanze della casa natale furono trasformate in un primo piccolo museo aperto il 18 maggio 1984 dalle Suore Nazaretane. Tra il 2010 e il 2014 un grande intervento statale e arcivescovile ridisegnò interamente l’immobile trasformandolo in un museo nazionale multimediale di respiro internazionale, inaugurato in occasione della canonizzazione di Giovanni Paolo II nell’aprile 2014.',
      artAndArchitecture:
        'Palazzina borghese di fine Ottocento integrata con scenografie multimediali contemporanee, proiezioni d’archivio e teche storiche in cristallo e acciaio scuro.',
      visitExperience:
        'Percorso guidato o autonomo con audioguida (disponibile anche in italiano) attraverso l’appartamento autentico dei Wojtyła e gli ampi spazi interattivi.'
    },
    highlights: [
      {
        title: 'Appartamento autentico della famiglia Wojtyła',
        detail:
          'Al primo piano si varca la soglia delle camere originali con la stufa in maiolica bianca, la macchina da cucire di Emilia, i mobili semplici della sala da pranzo e i testi scolastici di liceo di Lolek. Dalla finestra della camera si guarda direttamente la meridiana della basilica.'
      },
      {
        title: 'Storia dell’amicizia ebraico-polacca a Wadowice',
        detail:
          'Una sezione molto apprezzata documenta la vita della vivace comunità ebraica cittadina prima del 1939 e l’amicizia fraterna tra Karol Wojtyła e Jerzy Kluger, compagno di banco e di partite di calcio sul campo parrocchiale fino all’età adulta.'
      },
      {
        title: 'Cimeli del pontificato e dell’attentato del 1981',
        detail:
          'Nelle sale superiori trovano posto documenti autografi, la pistola Browning utilizzata nell’attentato di Piazza San Pietro il 13 maggio 1981 esposta in teca, la copia della lettera di perdono e memorie dei viaggi apostolici nel mondo e in Polonia.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore con l’ausilio dell’audioguida in italiano',
      locationAndAccess: 'In ul. Kościelna 7 nel centro storico di Wadowice, esattamente accanto alla Basilica della Presentazione.',
      publicTransport: 'Collegata da treni regionali e autobus diretti dalla stazione centrale di Cracovia (circa 1 ora – 1 ora e 20 minuti).',
      openingHoursNote: 'Aperto da martedì a domenica (talvolta aperto anche il lunedì nei mesi estivi); ingresso scaglionato a orari fissi per piccoli gruppi. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto con fascia oraria consigliato in prenotazione online anticipata sul portale museale; riduzioni per famiglie e gruppi. Verificare sul sito ufficiale.',
      officialSite: 'https://domjp2.pl',
      accessibility: 'L’intero percorso museale dispone di ascensore interno, rampe di collegamento e servizi igienici dedicati alle persone a mobilità ridotta.',
      tips: 'Prenotare in anticipo online soprattutto tra aprile e ottobre e durante il weekend per assicurarsi l’ingresso all’ora desiderata e l’audioguida in italiano.',
      practicalSummary:
        'Il Museo Casa Natale di Giovanni Paolo II regola gli accessi per scaglioni orari al fine di preservare gli ambienti dell’appartamento storico. È vivamente consigliata la prenotazione anticipata sul portale ufficiale, specialmente nei mesi primaverili ed estivi quando giungono numerosi pellegrinaggi. Orari stagionali, giorni di chiusura e tariffe sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Proprio di fronte alla camera dei Wojtyła viveva la famiglia ebraica proprietaria della casa; da bambino Karol partecipava spesso alle loro celebrazioni familiari e rimase legatissimo ai superstiti dopo la guerra.',
      'Il museo custodisce anche i primi sci in legno di frassino usati dal giovane Wojtyła sulle piste dei vicini Beschidi prima che partisse per Cracovia.'
    ]
  },
  {
    id: 'tarnow-tarnow-centro-storico-e-rynek',
    cityId: 'tarnow',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Tarnów: Centro storico e Rynek',
    namePl: 'Stare Miasto',
    zone: 'Altre città',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.0125,
    lon: 20.9883,
    description: {
      presentation:
        'Considerata una delle perle rinascimentali meglio conservate della Polonia meridionale e soprannominata spesso "la città più calda della Polonia" per il suo microclima mite, Tarnów conserva un centro storico straordinariamente armonioso a metà strada tra Cracovia e Rzeszów. Cuore dello Stare Miasto è il Rynek rettangolare dall’ampia prospettiva lastricata, dominato esattamente al centro dallo splendido Municipio tardo-gotico e rinascimentale in mattoni rossi, incoronato da una monumentale fascia ad attico con mascheroni, volute e pinnacoli in stile italiano cinquecentesco. Attorno alla piazza si stringono palazzi mercantili dai caratteristici portici al pianterreno ("podcienia") e logge superiori, tra cui la Casa dei Principi Ostrogski e la celebre Dom Mikołajowski, un tempo dimora di mercanti ungheresi e armeni che animavano i commerci sulla via verso i Carpazi. Passeggiando lungo le vie concentriche si incontrano anche resti delle fortificazioni cinquecentesche con torri circolari difensive, scorci di vicoli medievali e l’affascinante tram-caffè storico fermo ai margini del centro.',
      historicalContext:
        'Fondata il 7 marzo 1330 con privilegio di re Ladislao I il Breve concesso al nobile Spycimir Leliwita, Tarnów conobbe la sua età dell’oro nella prima metà del Cinquecento sotto l’illuminata signoria dell’atamano della Corona Jan Amor Tarnowski. Quest’ultimo chiamò nella città artisti e architetti di scuola italiana e cracoviana — tra cui Giovanni Maria Padovano — per ricostruire il municipio, elevare gli attici rinascimentali delle case sul Rynek e potenziare la cinta muraria contro le minacce turco-tartare. Dal XVII secolo passata agli Ostrogski e poi ai Sanguszko, la città divenne importante snodo ferroviario asburgico nella Galizia ottocentesca, culla dell’eroe ungaro-polacco generale Józef Bem e teatro dei primi giorni dell’indipendenza polacca riconquistata nell’ottobre 1918.',
      artAndArchitecture:
        'Impianto urbanistico ovale medievale di quattordicesimo secolo rivestito da splendidi attici del Rinascimento polacco in laterizio e pietra calcarea bianca.',
      visitExperience:
        'Passeggiata rilassata fra le vie pedonali del centro storico e le sale interne del Municipio trasformato in museo storico-artistico.'
    },
    highlights: [
      {
        title: 'Municipio Rinascimentale (Ratusz) e Museo Civico',
        detail:
          'Costruito in forme gotiche nel XV secolo e ridisegnato intorno al 1560 con fastoso attico coronato da quattordici mascheroni in pietra arenaria, il Ratusz custodisce al suo interno collezioni d’arte sarmata, porcellane europee, vetri storici e la celebre sala del consiglio affrescata.'
      },
      {
        title: 'Case porticate sui lati del Rynek',
        detail:
          'Sul lato nord e sud del Rynek sopravvivono eleganti case borghesi cinquecentesche (numeri 19, 20 e 21) dotate di ampi portici ad arco, soffitti lignei a cassettoni e stemmi araldici scolpiti sui portali.'
      },
      {
        title: 'Cinta muraria, vicolo degli Ebrei e Bastione di Cracovia',
        detail:
          'A sud-est della piazza sopravvivono lunghi tratti delle mura cittadine cinquecentesche con il Semicerchio (Półbaszta) lungo via Basztowa, mentre il vicolo ul. Żydowska e Piazza Rybny serbano la memoria delle antiche botteghe artigiane.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore per il centro storico e il museo nel Municipio',
      locationAndAccess: 'Cuore pedonale di Tarnów a circa 80 km a est di Cracovia lungo l’autostrada A4.',
      publicTransport: 'Frequenti treni PKP Intercity e Koleje Małopolskie da Kraków Główny (circa 50–60 minuti fino alla bella stazione liberty di Tarnów, poi 15 minuti a piedi lungo via Krakowska).',
      openingHoursNote: 'Il Rynek e le vie storiche sono sempre accessibili; il Museo Civico nel Municipio chiude generalmente il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'La passeggiata nel centro storico è gratuita; ingresso a pagamento per il Museo Regionale all’interno del Municipio (spesso gratuito in un giorno settimanale stabilito). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.tarnow.pl',
      accessibility: 'Piazza pianeggiante ma lastricata con ciottoli storici; le sale superiori e la torre del Municipio hanno scale ripide non accessibili.',
      tips: 'Salire sulla torre panoramica del Municipio per abbracciare dall’alto il profilo ovale delle vie medievali di Tarnów e il panorama fino ai Carpazi nelle giornate limpide.',
      practicalSummary:
        'Il centro storico di Tarnów e il Rynek si visitano liberamente in qualsiasi momento, mentre il Museo del Municipio e la relativa torre panoramica osservano orari diurni con chiusura settimanale del lunedì. Informazioni aggiornate su costi, aperture della torre e giornate gratuite del circuito Muzeum Okręgowe w Tarnowie sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il caratteristico tram-caffè giallo ("Tramwaj") collocato in Piazza Sobieskiego ricorda l’antica linea tranviaria di Tarnów che funzionò tra il 1911 e il 1942 con vetture chiamate affettuosamente "Biedronka".',
      'La città vanta statisticamente il periodo vegetativo estivo più lungo di tutta la Polonia, oltre 225 giorni l’anno con temperature miti.'
    ]
  },
  {
    id: 'tarnow-tarnow-cattedrale',
    cityId: 'tarnow',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Tarnów: Cattedrale',
    namePl: 'Bazylika katedralna',
    zone: 'Altre città',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 50.0131,
    lon: 20.9872,
    description: {
      presentation:
        'Affacciata sul raccolto Plac Katedralny pochi passi a ovest del Rynek e svettante con la sua slanciata torre campanaria neogotica alta settantadue metri, la Basilica Cattedrale della Natività della Beata Vergine Maria custodisce alcuni fra i più imponenti monumenti funebri rinascimentali e manieristi dell’intera Europa centrale. Se la struttura esterna mostra il severo mattone rosso delle ricostruzioni ottocentesche, il lungo presbiterio gotico trecentesco conserva al suo interno tesori scultorei di straordinaria maestria, firmati da artisti italiani e da maestranze attive alla corte reale di Cracovia. Su entrambi i lati dell’altare maggiore si ergono fino alla volta due colossali mausolei marmorei alti oltre tredici metri: il cenotafio della famiglia Tarnowski, eseguito da Giovanni Maria Padovano per il grande condottiero Jan Amor Tarnowski e suo figlio, e il mausoleo di Janusz ed Elżbieta Ostrogski realizzato da Willem van den Blocke. Adiacente al fianco sud sorge inoltre il celeberrimo Museo Diocesano, il più antico del genere in Polonia.',
      historicalContext:
        'Eretta come chiesa parrocchiale gotica poco dopo la fondazione della città nel XIV secolo e consacrata probabilmente intorno al 1346, fu elevata a collegiata nel 1400 e scelta nel XVI secolo dagli illustri conti Tarnowski come pantheon dinastico. Nel 1786 l’imperatore Giuseppe II la designò nuova cattedrale della diocesi di Tarnów. Nel corso dei secoli gravi incendi e ristrutturazioni modificarono l’aspetto originale: tra il 1889 e il 1900 l’architetto Julian Zachariewicz condusse un radicale restauro storicista che innalzò la torre occidentale fino a settantadue metri, mentre la chiesa ottenne il titolo di basilica minore da papa Giovanni XXIII nel 1972.',
      artAndArchitecture:
        'Impianto gotico in laterizio a sala ribassata trasformato in forme neogotiche, celebre soprattutto per le gigantesche tombe scolpite in marmo rosso ungherese, alabastro e arenaria del XVI–XVII secolo.',
      visitExperience:
        'Visita intima e sorprendente nel cuore della città vecchia, da combinare subito con le vicine casette medievali del Museo Diocesano.'
    },
    highlights: [
      {
        title: 'Mausoleo di Jan Amor Tarnowski e del figlio Jan Krzysztof',
        detail:
          'Alto quasi tredici metri contro la parete settentrionale del presbiterio, fu scolpito tra il 1561 e il 1574 dall’italiano Giovanni Maria Padovano in marmo rosso, alabastro e pietra calcarea. Rappresenta i due signori di Tarnów giacenti in armatura su due ordini sovrapposti, coronati da bassorilievi con le loro battaglie vinte.'
      },
      {
        title: 'Mausoleo dei Principi Ostrogski e tomba di Barbara Tarnowska',
        detail:
          'Di fronte al monumento Tarnowski troneggia l’altissimo cenotafio manierista dei duchi Ostrogski attribuito a Willem van den Blocke (1612–1620), ricco di marmi policromi e colonne corinzie. Nella navata è inoltre incastonata la delicatissima lastra rinascimentale di Barbara Tarnowska, ritenuta una delle più belle sculture femminili del Cinquecento polacco.'
      },
      {
        title: 'Museo Diocesano nelle casette canonicali',
        detail:
          'Ospitato proprio accanto all’abside nelle quattrocentesche case Scholasteria e Akademiola addossate alle mura cittadine, custodisce la più ricca raccolta di scultura gotica lignea e pittura su tavola della Piccola Polonia sud-orientale.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti per la Cattedrale (altri 45 minuti per il Museo Diocesano adiacente)',
      locationAndAccess: 'In Plac Katedralny 1 nel centro storico di Tarnów, a meno di 100 metri a ovest del Rynek.',
      publicTransport: 'A 15 minuti a piedi dalla stazione ferroviaria di Tarnów.',
      openingHoursNote: 'La Cattedrale è aperta tutti i giorni dall’alba alla sera; evitare le visite turistiche durante le messe parrocchiali. Il Museo Diocesano chiude il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso alla Basilica Cattedrale è gratuito; il vicino Museo Diocesano prevede un biglietto d’ingresso separato. Verificare sul sito ufficiale.',
      officialSite: 'https://katedra.tarnow.pl',
      accessibility: 'Accesso al piano delle navate agevole dal portale laterale meridionale senza grandi barriere.',
      tips: 'Portare un piccolo binocolo o usare lo zoom fotografico per apprezzare i dettagli dei bassorilievi superiori sui mausolei alti tredici metri.',
      practicalSummary:
        'La Cattedrale di Tarnów è visitabile gratuitamente tutto l’anno al di fuori delle celebrazioni liturgiche, senza necessità di prenotazione per i singoli visitatori. Il contiguo Museo Diocesano in Plac Katedralny segue propri orari feriali e festivi con giorno di chiusura settimanale. Orari delle messe e biglietteria museale sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il monumento funebre dei Tarnowski e quello degli Ostrogski nel presbiterio sono i più alti sepolcri rinascimentali e manieristi d’Europa, arrivando quasi a toccare i costoloni della volta gotica.',
      'La statua della beata Karolina Kózkówna e le memorie del Museo Diocesano conservano anche tesori provenienti dalle antiche chiese lignee carpatiche della diocesi.'
    ]
  },
  {
    id: 'tarnow-tarnow-sinagoga-bima',
    cityId: 'tarnow',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Tarnów: Sinagoga Bima',
    namePl: 'Tarnów: Sinagoga Bima',
    zone: 'Altre città',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'storico'],
    lat: 50.0128,
    lon: 20.9904,
    description: {
      presentation:
        'In un raccolto slargo selciato all’estremità orientale del centro storico, tra ul. Żydowska e via Wekslarska, sorge uno dei memoriali più poetici e simbolici dell’ebraismo polacco: la Bima dell’Antica Sinagoga di Tarnów. Dell’imponente tempio seicentesco che un tempo dominava il quartiere ebraico della città rimane oggi in piedi soltanto la monumentale tribuna centrale per la lettura della Torah — quattro alti pilastri corinzi in mattoni intonacati collegati da archi a tutto sesto e sormontati da una elegante cupola barocca a padiglione con copertura metallica — protetta oggi da una slanciata pensilina moderna in vetro e acciaio. Prima della Seconda guerra mondiale quasi metà della popolazione di Tarnów era ebrea, con oltre quaranta case di preghiera e sinagoghe attive; l’edificio antico fu incendiato dagli occupanti tedeschi nel novembre 1939 e poi demolito, lasciando miracolosamente intatta al centro delle macerie proprio la Bima.',
      historicalContext:
        'La comunità ebraica si insediò stabilmente a Tarnów già nel XV secolo lungo l’angolo orientale dell’abitato cinto dalle mura, erigendo la grande Sinagoga Vecchia in pietra e laterizio intorno al 1661 in seguito a un incendio precedente. La caratteristica struttura interna a quattro pilastri (tipo "bima-supporto", diffuso in Polonia orientale e Lituania) reggeva originariamente l’intera volta dell’aula di preghiera. Nel novembre 1939 i soldati tedeschi diedero alle fiamme la sinagoga e nel 1942 fecero esplodere le pareti perimetrali, ma i quattro pilastri centrali della Bima ressero alla distruzione. Nel 1987 l’ex area del tempio venne trasformata in memoriale con la copertura protettiva disegnata per custodire le rovine sotto l’egida del Museo Regionale.',
      artAndArchitecture:
        'Sopravvivenza emblematica della tipica sinagoga polacca a "bima-sostegno" barocca del XVII secolo, inserita in una piazza-memoriale protetta da struttura trasparente contemporanea.',
      visitExperience:
        'Luogo silenzioso all’aperto liberamente accessibile tutto il giorno nel cuore dell’antico quartiere ebraico di Tarnów.'
    },
    highlights: [
      {
        title: 'Struttura barocca a quattro pilastri della Bima',
        detail:
          'I quattro pilastri quadrangolari con lesene e capitelli reggono tuttora la voltina centrale sopra l’antico podio liturgico da cui venivano proclamati i rotoli della Legge davanti alla comunità.'
      },
      {
        title: 'Targhe commemorative e sentiero della Tarnów ebraica',
        detail:
          'Sotto la copertura sono collocate lapidi in polacco, ebraico e inglese che rievocano la storia della distruzione del novembre 1939 e i nomi delle vittime. Dal piazzale partono le indicazioni verso i bagni rituali del Mikvah di Piazza Bóżnic e il vasto cimitero ebraico ottocentesco a nord del centro.'
      },
      {
        title: 'Vicoli dell’antico quartiere ebraico e Piazza Rybny',
        detail:
          'Intorno alla Bima sopravvivono gli stretti vicoli del vecchio ghetto di Tarnów con case basse in mattoni, resti di alloggiamenti della mezuzah sugli stipiti delle porte e lo spazio del mercato del pesce di Plac Rybny.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti (1 ora abbinando il cimitero ebraico e l’ex Mikvah neomoresco)',
      locationAndAccess: 'In ul. Żydowska / Plac Starej Synagogi a soli 250 metri a est del Rynek di Tarnów.',
      publicTransport: 'Raggiungibile a piedi in circa 20 minuti dalla stazione ferroviaria di Tarnów.',
      openingHoursNote: 'Spazio memoriale all’aperto accessibile 24 ore su 24 ogni giorno dell’anno.',
      ticketsNote: 'Ingresso completamente gratuito.',
      officialSite: 'https://muzeum.tarnow.pl',
      accessibility: 'Piazzetta lastricata al livello stradale con passaggio pianeggiante attorno ai pilastri della Bima.',
      tips: 'Proseguire a piedi lungo ul. Szpitalna verso nord per visitare il suggestivo Cimitero Ebraico di Tarnów, uno dei più antichi e vasti della Piccola Polonia, chiedendo eventualmente l’accesso al Comitato per la tutela dei monumenti ebraici se il cancello fosse chiuso.',
      practicalSummary:
        'La Bima dell’Antica Sinagoga si trova in una piazzetta aperta e liberamente accessibile a qualsiasi ora senza biglietto. Le informazioni sulle visite guidate tematiche lungo il "Sentiero della Memoria Ebraica" e sugli orari di apertura dello storico Cimitero Ebraico situato più a nord vanno verificate sul sito ufficiale del Museo di Tarnów o del punto turistico civico.'
    },
    curiosities: [
      'La stessa piazza davanti all’ex sinagoga ospita ogni giugno le "Giornate della Memoria degli Ebrei di Galizia", con concerti klezmer e letture pubbliche.',
      'Nel 1940 dalla stazione e dai bagni pubblici dell’ex Mikvah di Tarnów partì il primo convoglio di prigionieri politici polacchi destinato ad Auschwitz.'
    ]
  },
  {
    id: 'tarnow-tarnow-museo-etnografico',
    cityId: 'tarnow',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Tarnów: Museo Etnografico',
    namePl: 'Tarnów: Museo Etnografico',
    zone: 'Altre città',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 50.0117,
    lon: 20.9803,
    description: {
      presentation:
        'Ospitato in una suggestiva dimora borghese suburbana della fine del Settecento in via Krakowska, poco fuori dal perimetro delle mura occidentali, il Museo Etnografico di Tarnów (Muzeum Etnograficzne, sezione del Museo Regionale) è famoso ben oltre i confini polacchi per custodire la prima e più completa esposizione permanente al mondo dedicata alla storia e alla cultura del popolo Rom. Accanto alle sale tradizionali sulla civiltà rurale dei Carpazi e della valle del Dunajec, la grande mostra "I Rom. Storia e Cultura" racconta con rigore scientifico e straordinaria ricchezza iconografica le origini indiane della diaspora rom, la lavorazione artigianale dei metalli, la musica, le leggi tradizionali del Kris e la memoria tragica dello sterminio nazista (Porajmos). Nel giardino sul retro del palazzo sono inoltre esposti autentici carri abitati in legno dipinto (wozy taborowe) utilizzati dai gruppi nomadi fino agli anni Sessanta del Novecento, affiancati ogni estate dai convogli della celebre carovana commemorativa taborowa.',
      historicalContext:
        'La villa settecentesca in stile classicista rurale ("dworek") sorgeva lungo la storica strada postale verso Cracovia. Nel 1979 gli etnografi di Tarnów, guidati da Adam Bartosz, inaugurarono la prima mostra europea interamente consacrata alla storia e alle tradizioni rom, creando negli anni successivi un centro di documentazione internazionale unico in Polonia. L’esposizione è stata più volte ampliata con materiali raccolti nelle regioni subcarpatiche e in tutta Europa, mentre dal 1996 il museo organizza la Carovana Internazionale della Memoria dei Rom tra i boschi di Szczurowa e Bielcza, teatro di eccidi durante l’occupazione.',
      artAndArchitecture:
        'Antica villa suburbana tardo-settecentesca con porticato colonnato e tetto mansardato a scandole, circondata da un giardino espositivo per le carrozze tabor.',
      visitExperience:
        'Visita raccolta e ricchissima di spunti antropologici raramente documentati nei grandi musei nazionali, ideale per approfondire l’identità multiculturale della Galizia.'
    },
    highlights: [
      {
        title: 'Mostra permanente "I Rom. Storia e Cultura"',
        detail:
          'Otto sale illustrano l’epopea millenaria dalle radici linguistiche nell’India nord-occidentale fino alle professioni tradizionali di calderai, musicisti e addestratori, includendo costumi originali, gioielli d’argento e documenti sugli statuti reali nell’antica Polonia.'
      },
      {
        title: 'Carri nomadi dipinti (wozy taborowe) nel giardino',
        detail:
          'All’aperto nel parco sul retro della villa sono conservati diversi carri abitati autentici in legno intagliato e dipinto a colori vivaci, completi di stufe interne e tendaggi tradizionali in uso prima delle leggi di sedentarizzazione.'
      },
      {
        title: 'Sezione rurale della Terra di Tarnów e Zalipie',
        detail:
          'Una sezione collaterale documenta il folclore contadino della pianura tra Vistola e Dunajec, con rimandi diretti alle celebri case contadine fiorite del vicino villaggio dipinto di Zalipie.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa',
      locationAndAccess: 'In ul. Krakowska 10 a Tarnów, a circa 600 metri a ovest del Rynek lungo la via principale proveniente dalla stazione.',
      publicTransport: 'A 8 minuti a piedi dalla stazione ferroviaria di Tarnów in direzione centro storico.',
      openingHoursNote: 'Aperto da martedì a domenica; chiuso il lunedì e nelle principali festività. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso autonomo oppure combinato valido per tutte le filiali del Museo Regionale di Tarnów. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.tarnow.pl',
      accessibility: 'Il piano terra e il giardino dei carri sono facilmente visitabili; eventuali sale su livelli sfalsati possono presentare gradini.',
      tips: 'Chi viaggia in auto da Tarnów verso nord può combinare questa visita con il vicino villaggio di Zalipie, celebre per le sue case decorate a mano con fiori colorati.',
      practicalSummary:
        'Il Museo Etnografico di Tarnów osserva la chiusura settimanale del lunedì e orari variabili fra stagione estiva e invernale. Le didascalie delle sale dedicate ai Rom dispongono di traduzione in inglese e guide cartacee sintetiche. Orari esatti, tariffe e possibilità di visite guidate sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'La città di Tarnów ospita l’unica raccolta museale statale polacca dotata di un così ampio archivio dedicato alla cultura rom e sinta dell’Europa centrale.',
      'Uno dei carri del giardino ha partecipato realmente fino al 1964 agli ultimi spostamenti estivi dei gruppi bergitka e polska roma in Galizia.'
    ]
  },
  {
    id: 'zakopa-zakopane-gubalowka',
    cityId: 'zakopane',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Zakopane: Gubałówka',
    namePl: 'Zakopane: Gubałówka',
    zone: 'Altre città',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 49.3075,
    lon: 19.9358,
    description: {
      presentation:
        'A quota 1126 metri sul livello del mare, la dorsale panoramica di Gubałówka domina da nord la conca di Zakopane offrendo la più spettacolare e completa balconata naturale sull’intero profilo frastagliato dei Monti Tatra polacchi e slovacchi. La sommità è raggiungibile comodamente in meno di quattro minuti grazie alla storica funicolare su rotaia che parte direttamente dal margine inferiore di via Krupówki e si inerpica lungo il pendio boscoso fino al crinale aperto, oppure a piedi attraverso sentieri escursionistici in circa un’ora di salita. Dall’ampia passeggiata di cresta (Szlak Papieski) lo sguardo abbraccia l’arco delle cime dal massiccio calcareo del Giewont con la sua croce metallica fino alle aguzze creste granitiche degli Alti Tatra, con Zakopane adagiata nel fondovalle. L’area ospita punti panoramici, una pista per slittino estivo, chioschi di formaggio affumicato "oscypek" dei montanari górali e un piacevole itinerario pedonale lungo il crinale fino alla vicina stazione di Butorowy Wierch.',
      historicalContext:
        'Già celebrata nell’Ottocento da artisti, medici e villeggianti come belvedere naturale sull’aria salubre dei Tatra, la collina di Gubałówka entrò nell’età moderna il 20 dicembre 1938 con l’inaugurazione della funicolare ferroviaria realizzata in soli 168 giorni dalla società svizzera Von Roll in vista dei campionati mondiali di sci FIS del 1939. Nei decenni successivi la cresta divenne una delle mete più popolari del turismo alpino polacco. Rinnovata integralmente tra il 2001 e il 2002 con carrozze panoramiche dal tetto vetrato ad alta capienza gestite da PKL (Polskie Koleje Linowe), mantiene intatto il ruolo di terrazza privilegiata sulla catena carpatica più alta.',
      artAndArchitecture:
        'Infra-struttura storica d’alta quota del 1938 modernizzata con vagoni panoramici vetrati e chioschi in architettura lignea montana di ispirazione zakopaniense.',
      visitExperience:
        'Salita rapida in funicolare con vista aperta durante l’ascesa, seguita da una facile passeggiata panoramica sul crinale erboso.'
    },
    highlights: [
      {
        title: 'Balconata panoramica sui Tatra e sul Giewont',
        detail:
          'Lungo il versante meridionale della cresta si succedono terrazze attrezzate con pannelli identificativi delle vette per riconoscere Kasprowy Wierch, Świnica, Czerwone Wierchy e la sagoma del "Cavaliere Addormentato" del Giewont proprio di fronte.'
      },
      {
        title: 'Passeggiata di crinale verso Butorowy Wierch',
        detail:
          'Camminando verso ovest per circa trenta minuti su una strada panoramica quasi pianeggiante e lontana dal frastuono delle bancarelle di arrivo, si ammirano baite tradizionali in legno di Kościelisko e scorci solitari verso il confine slovacco.'
      },
      {
        title: 'Chiesetta lignea del Rosario e discesa storica',
        detail:
          'Lungo la dorsale sorge una raccolta cappella in legno di abete eretta a fine anni Trenta e poi dedicata alla Madonna del Rosario. Chi desidera può scendere a piedi a Zakopane lungo il sentiero nero sotto i boschi in circa 45 minuti.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (mezza giornata con camminata fino a Butorowy Wierch e ritorno in seggiovia)',
      locationAndAccess: 'Stazione a valle in ul. Na Gubałówkę 4 a Zakopane, subito oltre il sottopassaggio pedonale al fondo di Krupówki.',
      publicTransport: 'A 15 minuti a piedi dalla stazione ferroviaria e degli autobus di Zakopane o raggiungibile con minibus urbani.',
      openingHoursNote: 'La funicolare opera tutto l’anno dalla mattina fino a sera, salvo brevi settimane di fermo per revisione tecnica in primavera e autunno. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti di sola andata o andata/ritorno venduti online e alle casse automatiche presso la stazione a valle (sconti per acquisto digitale anticipato). Verificare sul sito ufficiale.',
      officialSite: 'https://www.pkl.pl',
      accessibility: 'Le carrozze della funicolare e le stazioni sono accessibili in sedia a rotelle; il tratto centrale del crinale è asfaltato e pianeggiante.',
      tips: 'Acquistare il biglietto online sul sito PKL prima di raggiungere la stazione a valle nelle belle giornate estive o durante le vacanze invernali per evitare lunghe code alle casse.',
      practicalSummary:
        'La funicolare di Gubałówka viaggia ogni 10–15 minuti circa con orari prolungati nella stagione estiva e invernale, mentre chiude temporaneamente per manutenzione tecnica programmata in bassa stagione. La passeggiata sul crinale è sempre gratuita per chi sale a piedi lungo i sentieri segnalati. Orari giornalieri, fermi tecnici e prezzi dei biglietti sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il nome Gubałówka deriva da un’antica radura appartenuta alla famiglia contadina Gubała della sottostante località di Kościelisko.',
      'Nel 1938 il cantiere della funicolare fu un record di ingegneria interbellica polacca, completato in poco più di cinque mesi nonostante il terreno ripido.'
    ]
  },
  {
    id: 'zakopa-zakopane-dolina-koscieliska',
    cityId: 'zakopane',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Zakopane: Dolina Kościeliska',
    namePl: 'Zakopane: Dolina Kościeliska',
    zone: 'Altre città',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 49.2539,
    lon: 19.8669,
    description: {
      presentation:
        'Considerata da escursionisti e naturalisti la più bella e scenografica valle dei Tatra Occidentali polacchi, la Dolina Kościeliska si incunea per circa nove chilometri dalle porte di Kiry fino ai piedi delle vette di confine con la Slovacchia, scavata nei millenni dal torrente impetuoso Kirowa Woda. Inserita nel Parco Nazionale dei Tatra (Tatrzański Park Narodowy), la valle alterna strette gole calcaree dalle pareti verticali strapiombanti (le celebri "Bramy": Brama Kantaka, Brama Kraszewskiego e Brama Raptawicka) ad ampie radure pastorali fiorite come Polana Pisana e Hala Ornak, dove i pastori montanari conducono ancora tradizionalmente le greggi di pecore nei mesi caldi. Dai fianchi laterali del sentiero principale si diramano deviazioni avventurose verso grotte carsiche visitabili con torcia — come la celebre Jaskinia Mroźna, la Grotta dei Draghi (Smocza Jama nel canyon di Wąwóz Kraków) e Jaskinia Mylna — nonché verso l’incantevole lago glaciale nascosto Smreczyński Staw tra abeti centenari.',
      historicalContext:
        'Fin dal Medioevo e soprattutto tra il XVI e il XIX secolo la Dolina Kościeliska fu un vivace polo estrattivo e metallurgico dove si lavoravano minerali di ferro, rame e argento provenienti dai giacimenti intorno a Stare Kościeliska, oggi ricordati da piccole lapidi e dalla storica chiesetta dei minatori in legno detta "Cappella dei Briganti". Durante le due guerre mondiali e soprattutto nel 1944 i valichi alti della valle furono percorsi dai corrieri clandestini tra la Polonia occupata e l’Ungheria. Protetta interamente dal 1954 con l’istituzione del Parco Nazionale dei Tatra, ospita al termine del percorso lo storico rifugio alpino Schronisko PTTK na Hali Ornak eretto tra il 1947 e il 1948 in puro stile montano zakopaniense.',
      artAndArchitecture:
        'Architettura naturale di canyon calcarei dolomitici e grotte carsiche, punteggiata da baite pastorali tradizionali ("szałasy") e dallo storico rifugio ligneo su Hala Ornak.',
      visitExperience:
        'Camminata facile su ampio sentiero ghiaioso adatto anche alle famiglie lungo il fondo valle, con possibili varianti escursionistiche più impegnative verso canyon e caverne.'
    },
    highlights: [
      {
        title: 'Gole calcaree e Polana Pisana',
        detail:
          'Il sentiero verde risale affiancato dalle acque spumeggianti del torrente attraversando tre spettacolari porte rocciose naturali fino alla grande radura aperta di Polana Pisana, da cui si innalzano pareti verticali di dolomia frequentate un tempo anche da ricercatori di tesori.'
      },
      {
        title: 'Wąwóz Kraków e Grotte carsiche (Mroźna e Mylna)',
        detail:
          'Oltre Polana Pisana un breve anello laterale attrezzato con catene e scaletta metallica attraversa la stretta forra di Wąwóz Kraków e l’oscura Smocza Jama. Poco prima sul versante orientale si può visitare la grande Grotta Mroźna lunga quasi mezzo chilometro.'
      },
      {
        title: 'Rifugio Hala Ornak e Lago Smreczyński Staw',
        detail:
          'Alla testata della valle il grande rifugio in legno d’abete offre piatti caldi montani sotto le vette dei Czerwone Wierchy; una deviazione di trenta minuti nel bosco conduce infine alle acque specchianti di Smreczyński Staw.'
      }
    ],
    practical: {
      recommendedTime: '4–5 ore per l’andata e ritorno fino al rifugio Hala Ornak (mezza giornata abbondante con lago o grotte)',
      locationAndAccess: 'Ingresso al Parco Nazionale in località Kiry (Kościelisko), circa 7 km a ovest dal centro di Zakopane lungo la strada 958.',
      publicTransport: 'Frequenti minibus locali in partenza dalla stazione degli autobus di Zakopane con destinazione "Kiry / Dolina Kościeliska" (circa 15–20 minuti).',
      openingHoursNote: 'Il parco è accessibile tutto l’anno dall’alba al tramonto (divieto notturno nella stagione calda per la tutela della fauna); alcune grotte come la Mroźna aprono stagionalmente. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso soggetto a biglietto giornaliero del Parco Nazionale dei Tatra (TPN) acquistabile al varco di Kiry o online; biglietti aggiuntivi per la Grotta Mroźna e per le eventuali carrozze a cavallo fino a Polana Pisana. Verificare sul sito ufficiale.',
      officialSite: 'https://tpn.pl',
      accessibility: 'Il tracciato principale da Kiry fino a Polana Pisana è largo e a pendenza moderata, percorribile anche con passeggini robusti o sedie adatte a sterrato; i canyon laterali e le grotte presentano rocce scivolose e catene.',
      tips: 'Portare scarponcini con buona suola antiscivolo, una torcia frontale per visitare Wąwóz Kraków o le grotte libere e arrivare a Kiry prima delle 9:00 nei fine settimana estivi per trovare parcheggio.',
      practicalSummary:
        'La Dolina Kościeliska rientra nell’area protetta del Tatrzański Park Narodowy e richiede il pagamento del ticket giornaliero d’accesso (acquistabile anche via app/online). Chi desidera esplorare la Grotta Mroźna o il percorso verso Smreczyński Staw deve calcolare tempi e aperture stagionali. Tariffe d’ingresso del parco e bollettino valanghe/sentieri sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il nome storico di "Cappella dei Briganti" (Kapliczka Zbójnicka) ricorda gli antichi racconti sui banditi dei Carpazi, ma in realtà la chiesetta fu costruita dai minatori siderurgici all’inizio dell’Ottocento.',
      'Su diverse rocce vicino a Polana Pisana sopravvivono antichi segni incisi dai cercatori di metalli preziosi e tesori risalenti ai secoli XVII e XVIII.'
    ]
  },
  {
    id: 'tatra-morskie-oko',
    cityId: 'zakopane',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Zakopane: Morskie Oko',
    namePl: 'Zakopane: Morskie Oko',
    zone: 'Altre città',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 49.1969,
    lon: 20.07,
    description: {
      presentation:
        'Incastonato in una grandiosa conca glaciale a 1395 metri d’altitudine negli Alti Tatra, proprio sotto le vertiginose pareti granitiche del Rysy (la vetta più alta della Polonia, 2499 m) e dei Mięguszowieckie Szczyty, il Morskie Oko ("Occhio del Mare") è il lago più vasto, profondo e celebrato di tutta la catena dei Tatra. Lungo ottocentosessantadue metri e profondo oltre cinquanta, deve il proprio nome poetico all’antica credenza montanara secondo cui le sue acque verde smeraldo sarebbero state collegate sottoterra con l’oceano remoto. Sulla morena frontale settentrionale si erge lo storico rifugio alpino PTTK nad Morskim Okiem del 1908, dal cui terrazzo si apre una delle vedute alpine più iconiche dell’Europa centro-orientale. Un sentiero panoramico pianeggiante permette di compiere l’intero periplo del lago in circa un’ora oppure di salire in quaranta minuti tra macigni e pini mughi fino al soprastante e ancor più selvaggio Czarny Staw pod Rysami a quota 1583 metri.',
      historicalContext:
        'Conosciuto un tempo semplicemente come Rybi Staw ("Lago dei Pesci") perché è uno dei rarissimi bacini d’alta quota dei Tatra popolati naturalmente da trote, divenne famoso nell’Ottocento grazie ai quadri e alle descrizioni di viaggiatori romantici e pittori come Leon Wyczółkowski. Nel 1902 una celebre disputa territoriale di confine tra la Galizia austro-ungarica e il Regno d’Ungheria (allora parte dello stesso impero) vide l’avvocato Oswald Balzer e il conte Władysław Zamoyski vincere davanti al tribunale arbitrale internazionale di Graz, assicurando definitivamente il lago al territorio che sarebbe diventato la Polonia indipendente. Dopo un incendio che distrusse il vecchio ostello nel 1898, nel 1908 fu inaugurato l’attuale grande rifugio in tronchi in stile zakopaniense.',
      artAndArchitecture:
        'Circo glaciale granitico scolpito dai ghiacciai quaternari con morena terminale sormontata dallo storico rifugio alpino del 1908 in legno e basamento in granito.',
      visitExperience:
        'Escursione di circa 8,5 km a tratta lungo la strada asfaltata chiusa al traffico privato da Palenica Białczańska (circa 2–2,5 ore a piedi in salita graduale), oppure in carrozza trainata da cavalli fino a Włosienica.'
    },
    highlights: [
      {
        title: 'Terrazza del rifugio e anfiteatro dei Mięguszowieckie',
        detail:
          'Arrivati sulla riva nord al cospetto dello storico rifugio del 1908, la parete rocciosa verticale alta oltre mille metri sopra lo specchio lacustre chiude l’orizzonte in un anfiteatro spettacolare che cambia colore dall’alba al tramonto.'
      },
      {
        title: 'Periplo del lago e salita a Czarny Staw pod Rysami',
        detail:
          'Il sentiero rosso costeggia entrambe le sponde del Morskie Oko tra blocchi di granito e pini cembri fino alla grande cascatella del Czarny Staw. Da qui una breve ma ripida salita in pietra porta al lago superiore nero-bluastro affacciato proprio sotto la cresta del Rysy.'
      },
      {
        title: 'Cascate Wodogrzmoty Mickiewicza lungo l’avvicinamento',
        detail:
          'A metà strada lungo l’ascesa da Palenica Białczańska, il sentiero supera su ponte in pietra le rumorose cascate del torrente Roztoka, dedicate al poeta Adam Mickiewicz e punto di partenza per la splendida Valle dei Cinque Laghi.'
      }
    ],
    practical: {
      recommendedTime: '5–6 ore complessive da/per Palenica Białczańska a passo escursionistico normale',
      locationAndAccess: 'Partenza dei sentieri presso il parcheggio di Palenica Białczańska, circa 22 km a sud-est di Zakopane lungo la strada Oswalda Balzera (DW960).',
      publicTransport: 'Minibus frequenti da Zakopane (piazzale della stazione ferroviaria/autobus) fino al capolinea di Palenica Białczańska in circa 35–40 minuti.',
      openingHoursNote: 'L’accesso al Parco Nazionale è consentito dall’alba al tramonto (in estate divieto di transito notturno sui sentieri per salvaguardare la fauna selvatica). Verificare sul sito ufficiale.',
      ticketsNote: 'Oltre al biglietto giornaliero del Parco Nazionale TPN, chi giunge in auto privata deve prenotare con largo anticipo online il posto auto a Palenica Białczańska (non è possibile acquistare il parcheggio sul posto). Verificare sul sito ufficiale.',
      officialSite: 'https://tpn.pl',
      accessibility: 'La strada forestale asfaltata fino a Włosienica e al lago permette il transito anche a passeggini e visitatori su sedia a rotelle accompagnati (pendenza continua ma moderata); l’ultimo tratto di periplo intorno alle sponde è invece roccioso.',
      tips: 'Usare i minibus pubblici da Zakopane invece dell’auto privata per evitare il problema dei parcheggi esauriti, e iniziare la camminata alle 7:00 del mattino per ammirare il lago nel silenzio prima dell’arrivo della folla.',
      practicalSummary:
        'Per visitare Morskie Oko occorre acquistare il biglietto d’ingresso al Tatrzański Park Narodowy e, per chi usa l’auto propria, un pass obbligatorio anticipato per il parcheggio di Palenica Białczańska. Il percorso a piedi dura circa due ore abbondanti all’andata e un po’ meno al ritorno; in inverno occorrono ramponcini per il ghiaccio e attenzione alle allerte valanghe presso Włosienica. Tariffe e bollettini ufficiali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Nel 1902, per commemorare la vittoria arbitrale di Graz contro l’Ungheria, il tratto stradale fino al lago prese il nome di Via Oswalda Balzera in onore del giurista polacco.',
      'Grazie al divieto di pesca e all’alimentazione naturale, le trote selvatiche del Morskie Oko sono visibili direttamente a occhio nudo dalle pietre della riva.'
    ]
  },
  {
    id: 'zakopa-zakopane-krupowki',
    cityId: 'zakopane',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Zakopane: Krupówki',
    namePl: 'Zakopane: Krupówki',
    zone: 'Altre città',
    type: 'quartiere',
    stars: 1,
    categories: ['artistico'],
    lat: 49.2938,
    lon: 19.9537,
    description: {
      presentation:
        'Cuore pulsante, commerciale e mondano di Zakopane, via Krupówki si snoda in leggera pendenza per circa un chilometro e cento metri nel centro della capitale invernale della Polonia, collegando le pendici di Gubałówka con le vie d’accesso verso i monti. Sorta nell’Ottocento sul vecchio sentiero che univa la borgata parrocchiale alle fucine siderurgiche di Kuźnice, l’arteria è oggi una lunga isola pedonale animata in ogni stagione da passeggiate serali, carrozze a cavallo dei fiaccheristi górali, ristoranti tipici in legno ("karczmy") con musica folk dal vivo e botteghe artigianali. Sebbene affiancata da negozi moderni, Krupówki conserva testimonianze architettoniche rilevanti dello stile di Zakopane e del monumentalismo fra le due guerre: spiccano la Chiesa parrocchiale neoromanica della Sacra Famiglia con l’interno arricchito da arredi lignei montanari di Stanisław Witkiewicz, il Museo dei Tatra nella sede progettata dallo stesso Witkiewicz e Franciszek Mączyński, l’albergo storico Morskie Oko del 1901 e la villa Bazar Polski.',
      historicalContext:
        'Il nome Krupówki deriva dal vicino prato un tempo appartenente alla famiglia montanara dei Krupa, trasformato intorno alla metà del XIX secolo da sentiero pastorale e industriale in strada centrale della nascente stazione climatica scoperta dal dottor Tytus Chałubiński. Con la costruzione della ferrovia nel 1899 la via accolse rapidamente eleganti pensioni, studi fotografici, laboratori d’arte e alberghi in muratura e legno che ospitarono l’intellighenzia polacca tra fine Ottocento e primo Novecento, da Henryk Sienkiewicz a Karol Szymanowski e Witkacy. Pedonalizzata definitivamente negli anni Novanta, resta il punto d’orientamento naturale di qualsiasi soggiorno a Zakopane.',
      artAndArchitecture:
        'Eclettismo alpino tra edifici neoromanici in pietra calcarea, palazzi secessione-modernisti come la sede del Museo dei Tatra e insegne scolpite nello stile decorativo dei Podhale.',
      visitExperience:
        'Passeggiata pianeggiante vivace tra caffè storici, degustazioni di oscypek alla griglia con mirtilli rossi e visita immediata alle istituzioni culturali affacciate lungo il viale.'
    },
    highlights: [
      {
        title: 'Chiesa della Sacra Famiglia (Kościół Świętej Rodziny)',
        detail:
          'Eretta tra il 1877 e il 1896 in pietra locale dei Tatra in stile neoromanico, custodisce al suo interno una delle più notevoli fusioni tra arte sacra e tradizione montanara, tra cui l’altare ligneo della Madonna di Częstochowa disegnato da Kazimierz Wakulski e decorazioni policrome di Janusz Kotarbiński.'
      },
      {
        title: 'Palazzo del Museo dei Tatra e Hotel Morskie Oko',
        detail:
          'Sul tratto superiore della via si erge l’imponente edificio in mattoni del Museo dei Tatra (1913–1922) di Stanisław Witkiewicz e Franciszek Mączyński, dirimpetto al palazzo seicentesco-moderno dell’ex hotel e teatro Morskie Oko dove si esibivano artisti come Helena Modrzejewska.'
      },
      {
        title: 'Piazza dell’artigianato sotto Gubałówka e ponte di pietra',
        detail:
          'All’estremità inferiore del viale si apre il vivace mercato all’aperto dei montanari di Podhale ricco di manufatti in lana di pecora, pelli lavorate e formaggi affumicati certificati DOP (oscypek e bryndza).'
      }
    ],
    practical: {
      recommendedTime: '45–90 minuti per la passeggiata lungo tutto il corso pedonale',
      locationAndAccess: 'Asse nord-sud nel centro di Zakopane (da ul. Nowotarska a ul. Tadeusza Kościuszki / Aleja 3 Maja).',
      publicTransport: 'A soli 7 minuti a piedi dalla stazione ferroviaria e degli autobus di Zakopane percorrendo ul. Kościuszki.',
      openingHoursNote: 'Area pedonale pubblica sempre accessibile; negozi e ristoranti regionali sono generalmente aperti dalle 9:00 fino a tarda sera tutto l’anno.',
      ticketsNote: 'Passeggiata completamente gratuita.',
      officialSite: 'https://www.zakopane.pl',
      accessibility: 'Strada lastricata ampia e priva di barriere architettoniche con lieve pendenza costante verso i monti.',
      tips: 'Per acquistare il vero formaggio affumicato oscypek prodotto solo tra maggio e settembre secondo disciplinare DOP (almeno 60% latte di pecora), cercare le bacówki certificate piuttosto che i banchi con formaggio vaccino generico.',
      practicalSummary:
        'Via Krupówki è interamente pedonale, accessibile a ogni ora gratuitamente e fiancheggiata da punti informazioni turistiche, fermate dei taxi montani e ingressi ai principali musei del centro. Orari di apertura di uffici turistici, mercati o singoli edifici religiosi lungo la via vanno verificati sul sito ufficiale comunale o parrocchiale.'
    },
    curiosities: [
      'A fianco della parte alta della via si trovano le stazioni idrometeorologiche e i segnavia che misurano da oltre un secolo le raffiche del celebre vento caldo föhn dei Tatra chiamato "halny".',
      'All’altezza del ponticello sul torrente Bystra si trova una popolare scultura bronzea dedicata a un orso bianco fotografato dai turisti fin dagli anni Venti del Novecento.'
    ]
  },
  {
    id: 'zakopa-zakopane-museo-dei-tatra',
    cityId: 'zakopane',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Zakopane: Museo dei Tatra',
    namePl: 'Muzeum Tatrzańskie',
    zone: 'Altre città',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 49.2969,
    lon: 19.95,
    description: {
      presentation:
        'Fondato nel 1889 in memoria del dottor Tytus Chałubiński, scopritore ottocentesco delle virtù climatiche di Zakopane e della cultura dei montanari górali, il Museo dei Tatra (Muzeum Tatrzańskie im. Dra Tytusa Chałubińskiego) è il più antico e autorevole custode del patrimonio storico, etnografico e naturalistico della regione di Podhale. Nella sede centrale situata lungo via Krupówki — uno splendido palazzo in muratura progettato da Stanisław Witkiewicz insieme a Franciszek Mączyński — la visita si articola in tre sezioni complementari: la storia dello sviluppo di Zakopane da remoto borgo pastorale a capitale artistica della Polonia; la ricchissima sezione etnografica con costumi tradizionali ricamati dei Podhale, pitture su vetro, sculture sacre e l’interno ricostruito di un’autentica baita montana; e le collezioni naturalistiche con la fauna alpina, la geologia e la flora endemica dei Tatra. Inoltre il museo gestisce diverse preziose filiali storiche in legno, tra cui la magnifica Villa Koliba, primo edificio in assoluto costruito nello stile di Zakopane.',
      historicalContext:
        'L’idea nacque nel 1888 alla morte del celebre medico varsaviense Tytus Chałubiński, per iniziativa dei suoi amici artisti, scrittori ed esploratori dei monti. Nel 1892 venne aperto il primo piccolo edificio ligneo provvisorio, presto insufficiente davanti alle straordinarie donazioni raccolte dal primo direttore Bronisław Piłsudski e dal successivo direttore Juliusz Zborowski. Nel 1913 fu avviato il cantiere della nuova monumentale sede in mattoni basata su un bozzetto di Stanisław Witkiewicz, completata dopo le difficoltà della Prima guerra mondiale e inaugurata nel 1922. Recentemente rinnovato con un allestimento moderno tra il 2021 e il 2023, il museo coordina anche il Museo dello Stile di Zakopane a Villa Koliba e la Galleria Władysław Hasior.',
      artAndArchitecture:
        'Edificio museale in muratura di stile zakopaniense monumentale su disegno di Witkiewicz e Mączyński, integrato nella rete museale da ville storiche in legno di abete rosso.',
      visitExperience:
        'Percorso moderno, didattico e accessibile ideale anche nelle giornate di pioggia in montagna, consigliato in abbinamento a Villa Koliba.'
    },
    highlights: [
      {
        title: 'Sezione etnografica e baita montana ricostruita',
        detail:
          'Al piano terreno e nelle sale rinnovate è possibile osservare da vicino gli ambienti della "czarna izba" e della "biała izba" di una casa góral autentica dell’Ottocento, complete di stoviglie scolpite in acero, zampogne di Podhale e magnifici gilet ricamati a motivo di cardo.'
      },
      {
        title: 'Storia dell’alpinismo e cultura di Zakopane',
        detail:
          'Fotografie storiche, corde di canapa, antichi sci in frassino e manoscritti illustrano le prime ascensioni invernali sui Tatra, il soccorso alpino TOPR e l’età d’oro letteraria della Giovane Polonia tra fine Ottocento e primo Novecento.'
      },
      {
        title: 'Villa Koliba e le filiali del circuito museale',
        detail:
          'Pochi minuti più a ovest, lungo ul. Kościeliska 18, sorge Villa Koliba (1892–1893), prima opera architettonica progettata da Stanisław Witkiewicz nel celebre stile di Zakopane e visitabile con arredamento d’epoca originale.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore per la sede principale in Krupówki (più 45 minuti per Villa Koliba)',
      locationAndAccess: 'Sede principale al n. 10 di ul. Krupówki nel pieno centro di Zakopane; Villa Koliba in ul. Kościeliska 18.',
      publicTransport: 'A 10 minuti a piedi dalla stazione ferroviaria di Zakopane o dalle fermate centrali dei bus locali.',
      openingHoursNote: 'Generalmente aperto dal mercoledì alla domenica (chiuso lunedì e martedì nella maggior parte delle sedi, verificare le aperture stagionali). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti singoli per ogni sede oppure conveniente biglietto cumulativo valido più giorni per tutte le filiali del Museo dei Tatra (es. Koliba, Hasior, Makuszyński). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumtatrzanskie.pl',
      accessibility: 'La sede principale di Krupówki è dotata di rampa esterna, ascensore tra i piani e servizi accessibili; le ville storiche in legno come Koliba possono avere gradini e soglie strette.',
      tips: 'Acquistare il biglietto combinato se si intende visitare nello stesso fine settimana anche Villa Koliba e la sorprendente Galleria d’arte contemporanea di Władysław Hasior.',
      practicalSummary:
        'Il Museo dei Tatra (sede centrale e numerose filiali storiche a Zakopane e dintorni) osserva la chiusura settimanale generalmente il lunedì e martedì e un giorno gratuito per le mostre permanenti stabilito dal regolamento regionale. Gli orari dettagliati di ogni singola villa storica e i prezzi dei biglietti cumulativi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Uno dei primi grandi raccoglitori di oggetti per il Museo dei Tatra fu l’etnografo Bronisław Piłsudski, fratello maggiore del maresciallo Józef Piłsudski e studioso di fama mondiale delle popolazioni Ainu dell’Estremo Oriente.',
      'Il pittore e scrittore poliedrico Stanisław Ignacy Witkiewicz ("Witkacy"), figlio del progettista del museo, fece della propria casa a Zakopane la leggendaria "Ditta di Ritratti" d’avanguardia negli anni Venti e Trenta.'
    ]
  },
  {
    id: 'zakopa-zakopane-santuario-di-fatima',
    cityId: 'zakopane',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Zakopane: Santuario di Fátima',
    namePl: 'Sanktuarium Fatimskie',
    zone: 'Altre città',
    type: 'santuario',
    stars: 1,
    categories: ['religioso'],
    lat: 49.2819,
    lon: 19.9197,
    description: {
      presentation:
        'Adagiato nella borgata occidentale di Krzeptówki con lo spettacolare sfondo della massiccia parete del Giewont, il Santuario Nazionale di Nostra Signora di Fátima è uno dei monumenti religiosi contemporanei più significativi della Polonia e un commovente ex voto legato indissolubilmente alla vita di san Giovanni Paolo II. Fu costruito negli anni Ottanta e Novanta dai Padri Pallottini su iniziativa dei fedeli di Zakopane e di tutta la nazione per ringraziare la Madonna della salvezza del papa polacco dopo il grave attentato in Piazza San Pietro il 13 maggio 1981. L’architettura stessa dell’edificio reinterpreta in chiave monumentale le linee tradizionali della carpenteria in legno e pietra dei monti Podhale: alte capriate sagomate a vista in legno di pino sorreggono l’ampia copertura spiovente, mentre la luminosa vetrata della facciata incornicia il profilo dei monti. Nel verde parco intorno alla chiesa si visitano anche la storica cappella originaria del 1951 e un altare papale originale proveniente dalla grande messa di Cracovia del 1997.',
      historicalContext:
        'Fin dal 1951 i Pallottini custodivano a Krzeptówki una piccola cappella dedicata al Cuore Immacolato di Maria, donata nel 1961 dal cardinale Stefan Wyszyński di una copia della statua della Madonna di Fátima. All’indomani dell’attentato a Giovanni Paolo II nel maggio 1981, il rettore don Mirosław Drozdek e la popolazione locale fecero voto di innalzare un nuovo grande tempio votivo. I lavori iniziarono nel 1987 su progetto di Stanisław Tylka e furono portati a compimento interamente grazie al lavoro volontario degli artigiani montanari. Il 7 giugno 1997 lo stesso Giovanni Paolo II consacrò personalmente la chiesa davanti a una folla immensa di montanari e pellegrini.',
      artAndArchitecture:
        'Architettura sacra contemporanea di ispirazione neozakopaniense con imponente struttura portante in cemento rivestita da volte, capriate e altari intagliati da scultori górali.',
      visitExperience:
        'Sosta raccolta e scenografica lungo la strada per Kościelisko, con vasto parco alberato dove passeggiare tra edicole devozionali e vista diretta sul Giewont.'
    },
    highlights: [
      {
        title: 'Navata lignea e Statua della Madonna di Fátima',
        detail:
          'All’interno l’altare maggiore ligneo scolpito a motivo di edelweiss e croci dei Tatra accoglie la statua della Madonna donata nel 1961 e incoronata personalmente da Giovanni Paolo II in Piazza San Pietro nel 1987.'
      },
      {
        title: 'Parco di Fátima e Altare della Messa di Cracovia',
        detail:
          'Nel giardino retrostante il santuario sorge l’autentico altare all’aperto trasferito da Wielka Krokiew dove il papa celebrò l’Eucaristia nel 1997, circondato da sculture in legno di santi polacchi e dalla Via Crucis nel prato.'
      },
      {
        title: 'Cappella originaria del Cuore di Maria (1951)',
        detail:
          'A fianco del santuario principale resta visitabile la modesta chiesetta in stile montanaro degli anni Cinquanta, che costituì il primo nucleo spirituale della devozione fatimita a Zakopane negli anni difficili del regime.'
      }
    ],
    practical: {
      recommendedTime: '40–60 minuti inclusa la passeggiata nel parco sul retro',
      locationAndAccess: 'In ul. Krzeptówki 14 nella parte occidentale di Zakopane, lungo la strada verso Kościelisko e la Dolina Kościeliska.',
      publicTransport: 'Facilmente raggiungibile dal centro di Zakopane con tutti i minibus diretti verso Kościelisko / Kiry (fermata Krzeptówki Sanktuarium, circa 10 minuti di viaggio).',
      openingHoursNote: 'Aperto tutti i giorni dalle prime ore del mattino fino alla sera; i cancelli del Parco di Fátima chiudono solitamente al tramonto. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito per tutti i visitatori e pellegrini.',
      officialSite: 'https://smf.org.pl',
      accessibility: 'Vasto piazzale livellato davanti alla chiesa con ingressi privi di gradini e viali asfaltati nel parco.',
      tips: 'Perfetto da inserire lungo il tragitto di ritorno dall’escursione nella Dolina Kościeliska, sostando al tramonto quando la luce rosata illumina la croce del Giewont proprio dietro la chiesa.',
      practicalSummary:
        'Il Santuario di Fátima a Krzeptówki è visitabile gratuitamente tutti i giorni senza prenotazione per visitatori singoli. Il rispetto del raccoglimento durante le frequenti messe e rosari è essenziale. Gli orari dettagliati delle celebrazioni, della cappella delle reliquie e delle aperture del parco sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Secondo il racconto del rettore dell’epoca, proprio sotto le fondamenta del santuario non fu sprecata alcuna pietra: gran parte dei marmi e dei legni giunse da donazioni dei montanari emigrati di Podhale fino a Chicago.',
      'Sul lato del parco si trova un monumento che ricorda anche l’omaggio reso dal popolo dei Tatra a san Giovanni Paolo II con il celebre "Sursum corda".'
    ]
  },
  {
    id: 'tarnow-nowy-sacz-sadecki-park-etnograficzny',
    cityId: 'tarnow',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Nowy Sącz: Sądecki Park Etnograficzny',
    namePl: 'Nowy Sącz: Sądecki Park Etnograficzny',
    zone: 'Altre città',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 49.6225,
    lon: 20.7336,
    description: {
      presentation:
        'Esteso su circa venti ettari di prati, frutteti e radure collinari nella periferia orientale di Nowy Sącz, il Parco Etnografico di Sącz (Sądecki Park Etnograficzny) è il più ampio e articolato museo all’aperto ("skansen") dell’architettura rurale in legno della Piccola Polonia. Oltre sessanta edifici autentici smontati nei villaggi dei Beschidi di Sącz e delle alture circostanti e qui fedelmente ricostruiti documentano le diverse tradizioni culturali che convissero per secoli in questo crocevia carpatico: i contadini cattolici polacchi (Lachy Sądeckie e Pogórzanie), i montanari dei Beschidi (Górale Sądeccy), i pastori greco-cattolici Lemko, i coloni protestanti tedeschi ("coloni giuseppini") e la minoranza rom dei Carpazi. Accanto a cascine con stalle, mulini ad acqua e una maniero nobiliare settecentesco da Rdzawa, il complesso spicca per la presenza di quattro edifici di culto originali (chiese cattolica, evangelica e tserkva lemko) e dell’adiacente "Città Galiziana" (Miasteczko Galicyjskie), fedele ricostruzione della piazza porticata di una piccola cittadina austro-ungarica attorno al 1900.',
      historicalContext:
        'Inaugurato nel 1975 per salvare le architetture popolari minacciate dallo spopolamento e dalle dighe fluviali nei Carpazi occidentali, il parco fu arricchito nel 2011 dalla costruzione del settore di Miasteczko Galicyjskie, basato su rilievi storici di piazze galiziane come Stary Sącz, Czchów e Limanowa. Ogni casa del parco contiene arredi originali, stufe contadine, utensili agricoli e tessili che mostrano il cambiamento di status sociale tra una famiglia di braccianti poveri, una fattoria di coloni svevi di Gołkowice e una dimora aristocratica rurale.',
      artAndArchitecture:
        'Collezione museale a cielo aperto di architetture lignee carpatiche ad incastro d’angolo ("zrąb"), cappelle dipinte, chiese con cipolle metalliche lemko e repliche d’urbanistica provinciale tardo-asburgica.',
      visitExperience:
        'Passeggiata immersiva di un paio d’ore nel verde tra villaggi tradizionali e botteghe viventi (panettiere, barbiere, stamperia, municipio) nella vicina Città Galiziana.'
    },
    highlights: [
      {
        title: 'Settori etnici e chiese lignee storiche',
        detail:
          'Lungo i sentieri erbosi si scoprono la splendida chiesa lignea settecentesca dei Santi Pietro e Paolo traslata da Łososina Dolna, una tserkva greco-cattolica lemko di Czarne e un tempietto evangelico dei coloni tedeschi di Stadeł.'
      },
      {
        title: 'Miasteczko Galicyjskie (Città Galiziana)',
        detail:
          'Separata da una breve passeggiata presso l’ingresso di via Lwowska, questa piazza ricostruita intorno a un municipio e a una taverna ospita laboratori funzionanti di orologiaio, fotografo d’epoca, farmacia storica e tipografia.'
      },
      {
        title: 'Maniero nobiliare di Rdzawa e insediamento rom',
        detail:
          'La villa rurale in larice con portico colonnato documenta l’ospitalità della piccola nobiltà terriera galiziana, mentre poche radure più in là un gruppo di modeste casupole ricorda la vita sedentaria invernale dei Bergitka Roma nei monti.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore per l’intero parco etnografico e Miasteczko Galicyjskie',
      locationAndAccess: 'Ingresso principale dello skansen in ul. B. Wieniawy-Długoszowskiego 83B (e via Lwowska 226 per Miasteczko Galicyjskie) a Nowy Sącz.',
      publicTransport: 'Autobus urbani MPK Nowy Sącz (es. linee 15, 33, 34 dal centro o dalla stazione) fino alla fermata Skansen / Lwowska.',
      openingHoursNote: 'Il parco etnografico apre con percorsi completi degli interni principalmente da maggio a ottobre (martedì–domenica), con visita limitata agli esterni o su prenotazione in inverno; Miasteczko Galicyjskie è spesso aperto tutto l’anno. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti singoli per lo skansen e per Miasteczko Galicyjskie oppure biglietto combinato. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.sacz.pl',
      accessibility: 'I vialetti principali tra le fattorie sono erbosi o sterrati in lieve pendio; la piazza di Miasteczko Galicyjskie è lastricata e più agevole ma l’interno delle case storiche presenta soglie alte in legno.',
      tips: 'Verificare prima della partenza gli orari di chiusura invernale degli interni delle baite e scegliere una giornata di rievocazione estiva per trovare artigiani e forni in attività.',
      practicalSummary:
        'Lo Skansen di Nowy Sącz è gestito dal Museo della Terra di Sącz e adatta l’apertura degli interni delle casette alle stagioni (piena apertura da primavera ad autunno, ridotta nei mesi freddi), osservando la chiusura settimanale del lunedì. Orari di accesso, eventi folkloristici e tariffe combinate vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Alcune scene della saga storica polacca di Janosik e di film ambientati nell’Ottocento galiziano sono state girate proprio tra le cascine e le strade della Città Galiziana.',
      'La tserkva lemko proveniente da Czarne conserva ancora all’interno l’iconostasi dipinta tipica delle comunità ortodosse e greco-cattoliche dei Bassi Beschidi.'
    ]
  },
  {
    id: 'tarnow-nowy-sacz-museo-della-terra-di-sacz',
    cityId: 'tarnow',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Nowy Sącz: Museo della Terra di Sącz',
    namePl: 'Muzeum Ziemi Sądeckiej',
    zone: 'Altre città',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 49.6248,
    lon: 20.6915,
    description: {
      presentation:
        'Conosciuta fino al 2023 come Museo Regionale (Muzeum Okręgowe), l’istituzione principale del patrimonio storico e artistico della conca di Nowy Sącz — il Museo della Terra di Sącz (Muzeum Ziemi Sądeckiej) — ha il proprio edificio espositivo centrale nella preziosa Casa Gotica (Dom Gotycki) situata in via Lwowska 3, a pochissimi passi dalla piazza del mercato e dalla Basilica di Santa Margherita. Costruita nella seconda metà del Quattrocento come abitazione dei canonici della collegiata, questa rara architettura tardo-medievale in pietra e mattoni con finestre ad arco ribassato e sale voltate a crociera ospita oggi le collezioni d’arte sacra più pregiate della regione: antiche icone carpatiche di scuola lemko-occidentale dal XV al XIX secolo, sculture gotiche lignee della Piccola Polonia, oreficeria liturgica e dipinti del celebre artista naïf Nikifor Krynicki. La rete museale coordina inoltre la Galleria Maria Ritter nell’edificio storico di fianco al Rynek e il vicino Palazzo Lubomirski.',
      historicalContext:
        'Le collezioni storiche civiche di Nowy Sącz cominciarono a raccogliersi tra la fine dell’Ottocento e l’apertura ufficiale del primo museo nel 1938 presso il castello reale cittadino. Quando nel gennaio 1945 l’esplosione di un deposito di munizioni tedesco rase al suolo la maggior parte del castello medievale, gli sforzi di salvaguardia si spostarono sulla superstite Casa Gotica eretta nel 1448 e restaurata tra il 1959 e il 1965 proprio per diventare sede museale centrale. Dal 2023 l’ente ha assunto la denominazione ufficiale di Muzeum Ziemi Sądeckiej riunendo le filiali della città, dello skansen e i musei di Krynica-Zdrój e Piwniczna.',
      artAndArchitecture:
        'Dimora canonicale tardo-gotica del XV secolo con portali in pietra scolpita, soffitti a travi lignee e cantine voltate, adattata a pinacoteca regionale.',
      visitExperience:
        'Visita raccolta nel cuore del centro storico tra icone carpatiche, arte gotica e memorie pittoriche del Novecento.'
    },
    highlights: [
      {
        title: 'Collezione di icone carpatiche e arte sacra medievale',
        detail:
          'Le sale della Casa Gotica espongono rare tavole dipinte provenienti dalle antiche chiese in legno dei Beschidi, tra cui preziose Madonne gotiche, crocifissi scolpiti e icone greco-cattoliche con eleganti dorature.'
      },
      {
        title: 'Architettura autentica della Casa Gotica (1448)',
        detail:
          'Gli ambienti interni stessi costituiscono un reperto vivo: volte a botte e a crociera in laterizio, nicchie murarie originali e solai in legno massiccio sopravvissuti a cinque secoli di incendi cittadini e guerre.'
      },
      {
        title: 'Galleria di Maria Ritter e opere della scuola locale',
        detail:
          'Compresa nel circuito museale cittadino poco distante dal Rynek, conserva ritratti, interni borghesi di inizio Novecento e opere dell’artista di Nowy Sącz Maria Ritter accanto a memorie di Nikifor.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti per la Casa Gotica',
      locationAndAccess: 'Sede della Casa Gotica in ul. Lwowska 3, proprio accanto alla Basilica collegiata e a 100 metri dal Rynek di Nowy Sącz.',
      publicTransport: 'Raggiungibile con gli autobus urbani MPK fino a Rynek o alla fermata Kościuszki; circa 25 minuti a piedi dalla stazione ferroviaria Nowy Sącz.',
      openingHoursNote: 'Aperto da martedì a domenica; chiuso generalmente il lunedì e nei giorni festivi principali. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto autonomo per la Casa Gotica o pass cumulativo del Muzeum Ziemi Sądeckiej (spesso ingresso gratuito in un giorno feriale settimanale stabilito). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.sacz.pl',
      accessibility: 'Edificio storico medievale con scale interne in pietra e dislivelli tra le sale prive di ascensore.',
      tips: 'Chiedere in biglietteria gli orari coordinati della vicina Galleria Maria Ritter e delle rovine del Castello Reale di Nowy Sącz lungo le rive del Dunajec.',
      practicalSummary:
        'La Casa Gotica del Museo della Terra di Sącz accoglie i visitatori dal martedì alla domenica secondo orari stagionali e chiude il lunedì. Come per lo skansen, eventuali tariffe cumulative tra le diverse sedi cittadine e le giornate a ingresso gratuito vanno verificate sul sito ufficiale.'
    },
    curiosities: [
      'A causa del tragico scoppio del gennaio 1945 nel Castello Reale di Nowy Sącz che distrusse l’originaria sede museale, la Casa Gotica rimane l’edificio residenziale in muratura più antico della città.',
      'Il pittore naïf Nikifor Krynicki, le cui acquerelle compaiono spesso nelle raccolte della regione di Sącz, dipinse spesso proprio scorci di chiese e stazioni della Galizia ferroviaria intorno a Nowy Sącz.'
    ]
  },
  {
    id: 'tarnow-nowy-sacz-piazza-del-mercato',
    cityId: 'tarnow',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Nowy Sącz: piazza del mercato',
    namePl: 'Rynek',
    zone: 'Altre città',
    type: 'piazza',
    stars: 1,
    categories: ['storico'],
    lat: 49.6246,
    lon: 20.6912,
    description: {
      presentation:
        'Tra le più grandi piazze storiche della Piccola Polonia con i suoi quasi due ettari di superficie rettangolare, il Rynek di Nowy Sącz conserva ancora l’impianto regolare a scacchiera tracciato alla fine del Duecento alla confluenza dei fiumi Dunajec e Kamienica. Al centro dell’ampia spianata lastricata sorge l’elegante Municipio neoclassico-eclettico costruito alla fine dell’Ottocento, dominato da una torre civica alta e slanciata con orologi sui quattro lati e decorato internamente nella sala consiliare da affreschi e stemmi storici. Tutto intorno si affacciano palazzi cittadini a due o tre piani con facciate ottocentesche e primo-novecentesche dalle tinte pastello, tra cui spiccano l’antica sede del palazzo dei tribunali e dimore ornate da stucchi liberty. Sull’angolo nord-orientale si innalzano poco oltre il profilo delle case le torri gemelle e l’alto tetto della Basilica di Santa Margherita, mentre proseguendo verso nord lungo il perimetro medievale si raggiungono in pochi minuti le suggestivi rovine della torre fabbro (Baszta Kowalska) del Castello Reale sul fiume.',
      historicalContext:
        'Fondata l’8 novembre 1292 con privilegio del re boemo-polacco Venceslao II sul sito del villaggio precedente di Kamienica — dopo la traslazione del vecchio polo monastico di Stary Sącz — Nowy Sącz divenne rapidamente una delle principali città commerciali della Piccola Polonia sulla via del vino ungherese verso Cracovia. L’antico municipio gotico-rinascimentale al centro del Rynek bruciò nel grande incendio cittadino del 17 aprile 1894 insieme a gran parte degli archivi civici; già tra il 1895 e il 1897 l’architetto Jan Peroś progettò l’attuale maestoso Ratusz rappresentativo in stile neorinascimentale. Sotto il dominio asburgico e nella Seconda Repubblica la piazza rimase il salotto vitale della regione.',
      artAndArchitecture:
        'Urbanistica medievale a pianta geometrica di 120×140 metri dominata al centro dal Municipio eclettico-neorinascimentale di Jan Peroś (1897) e da palazzi galiziani dell’Ottocento.',
      visitExperience:
        'Spazio pubblico aperto, luminoso e ricco di caffè all’aperto, ideale come base di sosta prima di esplorare il Dunajec o i vicini Beschidi.'
    },
    highlights: [
      {
        title: 'Municipio Eclettico (Ratusz) e Torre dell’Orologio',
        detail:
          'Ricostruito nel 1897 con facciata simmetrica a timpani sagomati e un campanile centrale coronato da lanterna, conserva la Sala di Rappresentanza decorata da stemmi e da un celebre ciclo storico del pittore regionale Romuald Reguła.'
      },
      {
        title: 'Basilica Collegiata di Santa Margherita e Casa Gotica',
        detail:
          'Immediatamente alle spalle dell’angolo nord-est della piazza si apre Plac Kolegiacki con l’imponente facciata in pietra della Basilica gotico-rinascimentale (custode dell’icona della Trasfigurazione) e la contigua Casa Gotica.'
      },
      {
        title: 'Parco del Castello Reale sul Dunajec',
        detail:
          'Pochi minuti a piedi a nord del Rynek, lungo ul. Pijarska, si apre il promontorio verde con l’orologio floreale e la ricostruita Torre dei Fabbri (Baszta Kowalska) del XIV secolo affacciata sui fiumi Dunajec e Kamienica.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti inclusa la passeggiata fino alle rovine del Castello Reale',
      locationAndAccess: 'Nel centro storico di Nowy Sącz tra ul. Jagiellońska e ul. Lwowska, lungo l’asse stradale tra Tarnów e Krynica-Zdrój.',
      publicTransport: 'Autobus locali MPK dalla stazione ferroviaria di Nowy Sącz fino alle fermate centrali di Rynek / Jagiellońska (circa 10 minuti).',
      openingHoursNote: 'La piazza è sempre accessibile 24 ore su 24; l’interno del Municipio ospita uffici comunali visitabili negli orari d’ufficio o durante visite civiche dedicate. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso alla piazza e al parco del castello è gratuito.',
      officialSite: 'https://www.nowysacz.pl',
      accessibility: 'Piazza pianeggiante lastricata a lastroni ampi e attraversabile agevolmente in ogni direzione.',
      tips: 'Abbinare la visita a Nowy Sącz a una breve deviazione verso Stary Sącz (10 km a sud), incantevole borgo medievale con piazza acciottolata e monastero delle Clarisse fondato da Santa Kinga.',
      practicalSummary:
        'Il Rynek di Nowy Sącz è accessibile liberamente a qualsiasi ora come cuore pedonale e commerciale della città, sede di uffici informativi turistici, gelaterie storiche e ristoranti. Eventuali aperture al pubblico della Sala di Rappresentanza del Municipio sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Nowy Sącz è celebre tra gli appassionati di avanguardia ferroviaria storica come uno dei grandi centri galiziani di officine meccaniche delle ferrovie imperiali fin dal 1876.',
      'Proprio nella provincia di Nowy Sącz fiorisce uno dei maggiori distretti frutticoli di mele e prugne della Polonia meridionale.'
    ]
  },
  {
    id: 'oswiec-oswiecim-museo-ebraico',
    cityId: 'oswiecim',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Oświęcim: Museo ebraico',
    namePl: 'Muzeum Żydowskie',
    zone: 'Altre città',
    type: 'museo',
    stars: 1,
    categories: ['religioso', 'storico'],
    lat: 50.0394,
    lon: 19.2211,
    description: {
      presentation:
        'Situato nel tranquillo centro storico di Oświęcim lungo il fiume Soła — distante circa tre chilometri dal Memoriale di Auschwitz — il Museo Ebraico e Centro Ebraico di Auschwitz (Centrum Żydowskie w Oświęcimiu) restituisce voce e volto agli oltre otto secoli di vita pacifica e operosa degli ebrei di Oświęcim prima della Shoah. In quella che prima del 1939 la maggioranza dei residenti chiamava in yiddish "Oshpitzin" (dove gli ebrei rappresentavano più della metà della popolazione cittadina), l’istituzione unisce due luoghi autentici contigui: la Sinagoga Chevra Lomdei Mishnayot, unico tempio ebraico sopravvissuto alla guerra in città e restaurato come casa di preghiera e memoria, e l’adiacente Casa Kluger, già dimora della famiglia di Szymon Kluger, ultimo abitante ebreo della città scomparso nel 2000, trasformata oggi nel raccolto Café Bergson e in sala mostre. Il percorso espositivo "Oshpitzin. Storia dell’Oświęcim ebraica" raccoglie oggetti liturgici ritrovati sotto le macerie della Grande Sinagoga, fotografie familiari e toccanti interviste ai sopravvissuti.',
      historicalContext:
        'La presenza ebraica a Oświęcim risale alla seconda metà del Cinquecento; alla vigilia della Seconda guerra mondiale vi vivevano circa ottomila cittadini ebrei su quattordicimila abitanti, con fabbriche di liquori (tra cui la celebre Haberfeld), scuole rabbiniche e circa venti sinagoghe. Nel novembre 1939 gli occupanti incendiarono la Grande Sinagoga, mentre l’edificio di mattoni della piccola Chevra Lomdei Mishnayot (fondata nel 1913) fu salvato dalla demolizione perché usato come deposito di munizioni tedesco e nel dopoguerra divenne un magazzino di tappeti. Nel 1998 la Fondazione del Centro Ebraico di Auschwitz riacquistò e restaurò la sinagoga e gli immobili adiacenti aprendo il museo nel 2000.',
      artAndArchitecture:
        'Piccola sinagoga in stile tardo-storicista del 1913 ripristinata con aron ha-kodesh, bima e dipinti murali simbolici, affiancata da una casa borghese d’inizio Novecento.',
      visitExperience:
        'Visita intima, profondamente umana e complementare alla visita dei campi di concentramento, che permette di capire com’era la vita quotidiana di Oświęcim prima del 1939.'
    },
    highlights: [
      {
        title: 'Mostra "Oshpitzin. Storia dell’Oświęcim ebraica"',
        detail:
          'Fotografie d’epoca, bicchieri kiddush, documenti civili e una rara lampada eterna ("ner tamid") recuperata negli scavi dell’antica Grande Sinagoga raccontano la convivenza quotidiana di famiglie polacche ed ebraiche lungo le rive della Soła fino al 1939.'
      },
      {
        title: 'Sinagoga Chevra Lomdei Mishnayot',
        detail:
          'Unica sinagoga superstite di Oświęcim, torna a vivere oggi come spazio museale e luogo attivo di preghiera per delegazioni da tutto il mondo, illuminata dalle delicate decorazioni floreali ricostruite secondo le memorie dei sopravvissuti.'
      },
      {
        title: 'Casa Kluger / Café Bergson e Parco della Grande Sinagoga',
        detail:
          'Nella vicina Piazza della Grande Sinagoga un parco commemorativo segna il perimetro esatto del tempio maggiore incendiato nel 1939, mentre l’annesso Café Bergson nella Casa Kluger ospita incontri culturali e un ristoro tranquillo.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa in abbinamento al centro storico di Oświęcim',
      locationAndAccess: 'In Plac ks. Jana Skarbka 5 nel centro vecchio di Oświęcim, a due passi dal Rynek Główny e a 3 km dal Museo Statale di Auschwitz.',
      publicTransport: 'Dalla stazione ferroviaria di Oświęcim o dal Memoriale di Auschwitz si raggiunge con brevi corse di autobus urbani (es. linee 1, 2, 17, 24) o con una passeggiata di 25 minuti oltre il ponte sulla Soła.',
      openingHoursNote: 'Aperto dalla domenica al venerdì; chiuso il sabato per lo Shabbat e nelle principali festività ebraiche e nazionali. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso separato (e molto economico) rispetto al Memoriale Auschwitz-Birkenau, comprensivo di ingresso al museo e alla sinagoga. Verificare sul sito ufficiale.',
      officialSite: 'https://oshpitzin.pl',
      accessibility: 'L’ingresso del museo, la sinagoga e gli spazi di Café Bergson sono accessibili al piano terra senza gradini impegnativi.',
      tips: 'Visitare il Museo Ebraico dopo o prima di Auschwitz-Birkenau permette di cogliere il contrasto tra la ricchezza di una normale città europea e la frattura della Shoah; all’interno è disponibile anche un ottimo caffè kosher-friendly.',
      practicalSummary:
        'Il Museo Ebraico di Oświęcim è aperto tutti i giorni tranne il sabato (Shabbat) e le festività ebraiche; non richiede le rigide prenotazioni con mesi d’anticipo necessarie per il campo di Auschwitz. Sono disponibili audioguide e visite su prenotazione per gruppi. Orari stagionali e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Nel 2004 durante uno scavo archeologico sul sito della Grande Sinagoga distrutta nel 1939 furono riportati alla luce numerosi candelabri e lampadari sotterrati segretamente dai membri della comunità alla vigilia della guerra.',
      'Il nome storico yiddish "Oshpitzin" è omonimo della parola aramaica "Ushpizin", che designa gli ospiti sacri invitati nella capanna durante la festa ebraica di Sukkot.'
    ]
  }
];
