import { Place } from '../../types/guide';

export const PLACES_V06A: Place[] = [
  // ============================================================================
  // LUBELSKIE (LUBLINO) — PARTE 1: LUBLINO, ZAMOŚĆ, KAZIMIERZ DOLNY (idx 232..243)
  // ============================================================================
  {
    id: 'lublino-castello-trinita',
    cityId: 'lublino',
    voivodeshipId: 'lublino',
    nameIt: 'Lublino: Castello',
    namePl: 'Zamek Lubelski',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.2505,
    lon: 22.5717,
    description: {
      presentation:
        'Adagiato sulla cima della Collina del Castello proprio di fronte all’estremità nord-orientale del centro storico di Lublino, il Castello Reale (Zamek Lubelski) è il monumento civico più imponente della città e sede principale del Museo Nazionale di Lublino. Sebbene le candide facciate neogotiche merlate con finestre ogivali risalgano alla ricostruzione ottocentesca di epoca zarista, all’interno del complesso sopravvivono due capolavori medievali autentici di valore inestimabile: l’imponente mastio cilindrico romanico-gotico (Donżon) del XIII secolo — oggi punto panoramico spettacolare sui tetti rossi di Lublino — e l’adiacente Cappella della Santissima Trinità affrescata da maestri bizantini nel 1418. Nelle ampie sale museali del palazzo sfilano invece la celebre tela monumentale dell’"Unione di Lublino" dipinta da Jan Matejko (che commemora proprio l’atto siglato in città nel 1569), pregevoli collezioni archeologiche, armerie storiche e arte polacca dal Seicento al gruppo avanguardista degli anni Venti.',
      historicalContext:
        'Fortificato sin dal XII secolo da una torre di difesa in pietra eretta probabilmente sotto Casimiro il Giusto o Boleslao il Casto, il colle accolse un grande castello gotico reale voluto da Casimiro III il Grande e poi ampliato in fastosa residenza rinascimentale sotto i re Jagelloni. Qui fu negoziato e ratificato il 1° luglio 1569 lo storico atto dell’Unione di Lublino che diede vita alla Repubblica delle Due Nazioni tra Polonia e Lituania. Quasi completamente rovinato durante le guerre seicentesche contro cosacchi e svedesi, il complesso venne ricostruito tra il 1824 e il 1826 dall’architetto Jan Stompf come carcere giudiziario in stile neogotico inglese — funzione drammaticamente mantenuta sotto il dominio zarista, l’occupazione nazista e la repressione staliniana fino al 1954 — per poi diventare dal 1957 sede museale.',
      artAndArchitecture:
        'Mastio circolare romanico-gotico in pietra e mattoni del XIII secolo unito a un palazzo neogotico ottocentesco a cortile interno chiuso e alla contigua cappella gotica palatina.',
      visitExperience:
        'Visita articolata che spazia dalla salita sulla torre medievale alle sale monumentali della pinacoteca e alla memoria storica delle celle carcerarie del Castello.'
    },
    highlights: [
      {
        title: 'Donżon medievale (Torre del Castello)',
        detail:
          'L’edificio più antico ancora in piedi a Lublino, alto quasi trenta metri e risalente al XIII secolo, conserva mura spesse oltre tre metri, la piccola camera carceraria dove furono rinchiusi gli insorti e una terrazza sommitale panoramica sul centro storico.'
      },
      {
        title: 'Dipinto "Unione di Lublino" di Jan Matejko',
        detail:
          'Esposta in una sala dedicata del Museo Nazionale al castello, l’enorme tela storica eseguita da Jan Matejko nel 1869 celebra proprio il terzo centenario dell’unione politica polacco-lituana firmata in città nel Cinquecento.'
      },
      {
        title: 'Sezioni di pittura polacca, armeria e memoria delle prigioni',
        detail:
          'Nelle sale del palazzo sono esposte sculture gotiche, armature da ussaro alato, dipinti di Tamara de Lempicka (nata in contesto affine) e delle avanguardie lublinesi, oltre a memorie commemorative dei prigionieri politici del 1939–1954.'
      }
    ],
    practical: {
      recommendedTime: '2 ore per il Museo del Castello e la salita sul Donżon (3 ore includendo la Cappella della Trinità)',
      locationAndAccess: 'In ul. Zamkowa 9 sulla Collina del Castello, subito oltre Piazza del Castello e Porta Grodzka dallo Stare Miasto.',
      publicTransport: 'Fermate autobus e filobus Brama Krakowska / Plac Zamkowy a 5 minuti a piedi.',
      openingHoursNote: 'Aperto da martedì a domenica; chiuso il lunedì e nelle festività nazionali principali (orari ridotti in inverno). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto per il Museo Nazionale al Castello separato o combinato con la salita al Donżon e con l’ingresso orario alla Cappella della Santissima Trinità. Verificare sul sito ufficiale.',
      officialSite: 'https://mnwl.pl',
      accessibility: 'L’edificio principale del Museo dispone di ascensore interno e rampe d’ingresso; la torre Donżon presenta invece strette scale a chiocciola storiche.',
      tips: 'Acquistare il biglietto combinato che include l’ingresso a orario fisso nella Cappella della Santissima Trinità e salire sulla torre verso le 17:00 per la luce dorata sopra Porta Grodzka e la città vecchia.',
      practicalSummary:
        'Il Castello di Lublino (Muzeum Narodowe w Lublinie) è aperto dal martedì alla domenica e chiude il lunedì. L’accesso alle collezioni museali del palazzo è scorrevole, mentre il Donżon e soprattutto la vicina Cappella della Trinità hanno regole di capienza specifiche e biglietto combinato o separato. Orari aggiornati e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il grande Donżon del XIII secolo è la struttura difensiva in muratura più antica dell’intera regione di Lublino ed era originariamente isolato dal resto delle fortificazioni lignee medievali.',
      'Solo nel luglio 1944, poche ore prima che le truppe tedesche abbandonassero Lublino, oltre trecento prigionieri polacchi rinchiusi nelle celle del castello vennero fucilati dalle SS nel cortile.'
    ]
  },
  {
    id: 'lublin-lublino-cappella-della-santissima-trinita',
    cityId: 'lublino',
    voivodeshipId: 'lublino',
    nameIt: 'Lublino: Cappella della Santissima Trinità',
    namePl: 'Kaplica Trójcy Świętej',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 51.2503,
    lon: 22.5731,
    description: {
      presentation:
        'Incastonata nell’ala sud-orientale del cortile del Castello di Lublino, la Cappella della Santissima Trinità (Kaplica Trójcy Świętej) rappresenta uno dei monumenti artistici più straordinari e irripetibili d’Europa: un esempio rarissimo in cui l’architettura gotica cattolica occidentale e la pittura murale ortodossa bizantino-rutena si fondono in perfetta armonia sotto lo stesso tetto. Costruita nel XIV secolo come chiesa palatina a due piani con un solo pilastro centrale ottagonale che regge splendide volte a stella gotiche, l’aula superiore svela al visitatore un universo cromatico mozzafiato: quasi ogni centimetro delle pareti, degli archi e delle volte costolonate è interamente rivestito da antichi affreschi bizantini datati al 1418. Dipinti su espressa commissione di re Ladislao II Jagellone da maestri ortodossi ruteni guidati dal maestro Andrzej, i cicli narrano l’infanzia, i miracoli e la Passione di Cristo, la vita della Vergine e sfilate di santi cavalieri con iscrizioni in antico slavo ecclesiastico, culminando in due preziosi ritratti del re fondatore.',
      historicalContext:
        'Eretta probabilmente sotto Casimiro III il Grande verso metà Trecento come cappella reale gotica annessa al castello (con una cripta inferiore dedicata alla custodia funeraria o liturgica), ricevette il ciclo completo degli affreschi interni completato esattamente il 10 agosto 1418 come attesta l’iscrizione dedicatoria sul muro dell’arco trionfale. Nell’Ottocento, quando il castello divenne prigione di Stato, gli affreschi furono coperti da spessi strati di calce bianca per quasi un secolo e vennero riscoperti fortunosamente nel 1899 dal pittore Józef Smoliński. I delicatissimi restauri proseguiti tra il Novecento e gli anni Duemila hanno restituito intatti i pigmenti originali.',
      artAndArchitecture:
        'Cappella gotica trecentesca a navata quadrata sorretta da un pilastro centrale ("kościół jednofilarowy") con volte stellari, interamente ricoperta da affreschi a tempera e fresco di scuola bizantino-rutena del 1418.',
      visitExperience:
        'Visita raccolta di venti-trenta minuti a piccoli gruppi contingentati con illuminazione controllata per tutelare la conservazione dei pigmenti medievali.'
    },
    highlights: [
      {
        title: 'Cicli biblici di Maestro Andrzej e Ritratti di Ladislao Jagellone',
        detail:
          'Oltre alle scene dell’Ultima Cena, della Crocifissione e della Discesa agli Inferi, una nicchia vicino all’arco trionfale conserva l’autentica raffigurazione di re Ladislao II Jagellone in ginocchio offerto alla Madonna da san Nicola e in un raro ritratto equestre con croce.'
      },
      {
        title: 'Pilastro centrale e Volte Gotiche Affrescate',
        detail:
          'Dal pilastro poligonale centrale si irradiano le nervature gotiche della volta coperte da serafini, angeli e profeti dipinti secondo l’iconografia orientale, unendo due mondi artistici raramente incontrati nello stesso spazio.'
      },
      {
        title: 'Graffiti storici sulle pareti della cappella',
        detail:
          'Sulla fascia bassa degli affreschi si leggono ancora oggi decine di antiche firme incise nel Cinquecento dai nobili riuniti a Lublino per la Dieta del 1569 — inclusa una firma storica in latino che ricorda l’Unione Polacco-Lituana.'
      }
    ],
    practical: {
      recommendedTime: '30 minuti (orario rigoroso di ingresso assegnato sul biglietto)',
      locationAndAccess: 'Nel cortile interno del Castello di Lublino, ul. Zamkowa 9.',
      publicTransport: 'Medesimo accesso del Castello di Lublino (fermata Plac Zamkowy / Brama Krakowska).',
      openingHoursNote: 'Aperta da martedì a domenica con turni d’ingresso a orario fisso ogni mezz’ora circa; chiusa il lunedì e in caso di picchi eccessivi di umidità. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso a capienza limitatissima (max circa 15–20 persone per turno) con biglietto dedicato orario acquistabile online o alle casse del Castello. Verificare sul sito ufficiale.',
      officialSite: 'https://mnwl.pl',
      accessibility: 'La cappella superiore si raggiunge tramite una rampa esterna storica con alcuni gradini nel cortile del castello.',
      tips: 'Prenotare assolutamente online o recarsi alla biglietteria del castello appena apre al mattino perché gli ingressi contingentati della Cappella si esauriscono velocemente, e leggere in anticipo la collocazione del ritratto del re Jagellone vicino al presbiterio.',
      practicalSummary:
        'Per preservare i delicatissimi affreschi del 1418 dall’umidità del respiro umano, la Cappella della Santissima Trinità ammette solo gruppi molto piccoli a intervalli fissi di 20–30 minuti su biglietto orario dedicato. È chiusa il lunedì come il resto del Castello di Lublino. Turni disponibili e prenotazione online vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il fatto che gli affreschi fossero stati imbiancati a calce nell’Ottocento durante l’uso carcerario li protesse paradossalmente dal fumo delle candele e dai danneggiamenti fino alla loro riscoperta nel 1899.',
      'Proprio la Cappella della Trinità di Lublino ha ricevuto nel 2007 il Marchio del Patrimonio Europeo ed è considerata insieme a Sandomierz il massimo tesoro dell’arte jagellonica di frontiera.'
    ]
  },
  {
    id: 'lublin-lublino-centro-storico-e-porta-di-cracovi',
    cityId: 'lublino',
    voivodeshipId: 'lublino',
    nameIt: 'Lublino: Centro storico e Porta di Cracovia',
    namePl: 'Stare Miasto',
    zone: 'Territorio regionale',
    type: 'quartiere',
    stars: 2,
    categories: ['storico'],
    lat: 51.2511,
    lon: 22.575,
    description: {
      presentation:
        'Adagiato su un promontorio collinare cinto dalle alte mura medievali tra il Castello e il cuore moderno della città, lo Stare Miasto di Lublino è uno dei centri storici più autentici, intatti e ricchi di atmosfera dell’intera Polonia. Risparmiato dalle ricostruzioni artificiali del dopoguerra perché oltre il settanta per cento dei suoi palazzi cinquecenteschi e seicenteschi sopravvisse alla guerra nella loro sostanza originale, il dedalo di vicoli selciati e piazzette svela il celebre "Rinascimento Lublinese" — variante esuberante e vivace dello stile italiano arricchita da frontoni a creste sagomate e stucchi floreali. L’accesso monumentale da ovest avviene attraverso la trecentesca Porta di Cracovia (Brama Krakowska) con l’alta copertura barocca in rame e l’annesso Museo di Storia della Città, che immette nelle strette vie di Bramowa e Grodzka verso il raccolto Rynek dominato al centro dall’antico Tribunale della Corona (Trybunał Koronny). Tutt’attorno si affacciano dimore patrizie riccamente decorate come la Casa dei Konopnica e la Casa dei Lubomelski, la monumentale Basilica dei Domenicani con la cappella Firlej e, sul margine est, la Porta Grodzka affacciata sul vuoto drammatico dell’antico quartiere ebraico.',
      historicalContext:
        'Ottenuto il privilegio di locazione civica nel 1317 dal duca Ladislao I il Breve e fortificata dopo il 1341 con mura in pietra calcarea e le due porte storiche di Cracovia e Grodzka da Casimiro III il Grande, Lublino conobbe il proprio apice tra il XV e il XVI secolo come snodo commerciale tra la Corona e il Granducato di Lituania. Dopo il grande incendio del 1575 la città venne riedificata da maestranze italiane e locali nel caratteristico stile rinascimentale lublinese, diventando dal 1578 sede della suprema corte d’appello della Piccola Polonia (Tribunale della Corona). Gravemente spopolata durante il Diluvio del Seicento e nuovamente colpita nel settembre 1939 e luglio 1944, ha conservato straordinariamente l’autentico impianto medievale su colle.',
      artAndArchitecture:
        'Tessuto urbano medievale organico con case borghesi a facciate stuccate del "Rinascimento lublinese", volte ogivali, portali in pietra calcarea bianca e porte urbiche gotico-barocche.',
      visitExperience:
        'Passeggiata atmosferica senza auto dalla Porta di Cracovia lungo il Rynek fino a Porta Grodzka e ai belvederi sulla collina di Plac Po Farze.'
    },
    highlights: [
      {
        title: 'Porta di Cracovia (Brama Krakowska) e Museo Civico',
        detail:
          'Simbolo indiscusso di Lublino eretto a metà Trecento e coronato nel Settecento da una guglia barocca di Domenico Merlini, ospita oggi nei suoi cinque piani interni il Museo della Storia di Lublino e un bellissimo affaccio dall’alto sui tetti.'
      },
      {
        title: 'Rynek, Tribunale della Corona e Casa dei Lubomelski',
        detail:
          'Al centro del mercato triangolare-trapezoidale domina l’ex palazzo del Tribunale della Corona (1578), circondato dalle facciate riccamente decorate da sgraffiti e stucchi della Casa dei Konopnica, della Casa Klonowic e di antiche cantine percorribili dal Percorso Sotterraneo.'
      },
      {
        title: 'Basilica dei Domenicani, Plac Po Farze e Porta Grodzka',
        detail:
          'In via Złota la Basilica gotico-rinascimentale di San Stanislao serba cappelle sepolcrali stupende (come la cappella dei Tęczyński e dei Firlej), mentre oltre le fondamenta scoperte della chiesa parrocchiale di Plac Po Farze si varca Porta Grodzka — detta "Porta Ebraica" — in direzione del Castello.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore per passeggiare tra Porta di Cracovia, Rynek, Domenicani e Porta Grodzka',
      locationAndAccess: 'Promontorio dello Stare Miasto tra Plac Łokietka (Porta di Cracovia) e ul. Zamkowa (Porta Grodzka), raggiungibile lungo la pedonale Krakowskie Przedmieście.',
      publicTransport: 'Fermate autobus e filobus Brama Krakowska, Plac Wolności o Plac Zamkowy ai piedi delle mura.',
      openingHoursNote: 'Il centro storico è sempre accessibile a qualsiasi ora; il Museo nella Porta di Cracovia e i sotterranei del Tribunale osservano chiusura il lunedì o turni di visita orari. Verificare sul sito ufficiale.',
      ticketsNote: 'La passeggiata urbana nello Stare Miasto è gratuita; biglietti richiesti per salire all’interno della Porta di Cracovia (Museo di Storia di Lublino) e per il Percorso Sotterraneo dal Tribunale della Corona. Verificare sul sito ufficiale.',
      officialSite: 'https://lublin.eu',
      accessibility: 'Vie lastricate con porfido e ciottoli storici leggermente ondulati ma privi di grandi barriere lungo l’asse Bramowa–Rynek–Grodzka; scale ripide all’interno della Porta di Cracovia.',
      tips: 'Fermarsi in una delle panetterie storiche lungo via Grodzka o via Bramowa per assaggiare il famoso "cebularz lubelski" IGP, focaccia morbida tradizionale con cipolla e semi di papavero di origine ebraico-polacca.',
      practicalSummary:
        'Lo Stare Miasto di Lublino è un’isola pedonale aperta 24 ore su 24 gratuitamente, ricca di botteghe artigiane, ristoranti tradizionali e caffè. Gli orari di accesso al Museo di Storia dentro la Porta di Cracovia e le partenze guidate lungo il Percorso Sotterraneo sotto il Rynek vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il celebre lampione sempre acceso in una piccola nicchia su ul. Złota e una pietra rossa nell’atrio del Tribunale ricordano la leggenda della "Zampa del Diavolo" ("Czarcia Łapa"), secondo cui i demoni intervennero in tribunale nel 1637 per rendere giustizia a una povera vedova tradita dai giudici corrotti.',
      'In via Grodzka 21 il Centro "Brama Grodzka – Teatr NN" custodisce uno straordinario archivio orale e fotografico dedicato al quartiere ebraico di Lublino scomparso sotto la collina del castello.'
    ]
  },
  {
    id: 'lublin-lublino-cattedrale-di-san-giovanni',
    cityId: 'lublino',
    voivodeshipId: 'lublino',
    nameIt: 'Lublino: Cattedrale di San Giovanni',
    namePl: 'Archikatedra św. Jana',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso'],
    lat: 51.2466,
    lon: 22.5685,
    description: {
      presentation:
        'Affacciata sul raccolto Plac Katedralny pochi metri a sud della Porta di Cracovia e dello Stare Miasto, l’Arcicattedrale di San Giovanni Battista e San Giovanni Evangelista (Archikatedra św. Jana Chrzciciela i św. Jana Ewangelisty) è la chiesa più vasta della città e uno degli esempi più maestosi del barocco gesuitico in Polonia. Progettata alla fine del Cinquecento su modello della Chiesa del Gesù di Roma da Giovanni Maria Bernardoni, l’architettura imponente colpisce fin dall’ingresso per l’ampia facciata neoclassica aggiunta all’inizio dell’Ottocento da Antonio Corazzi, affiancata dalla slanciata Torre Trinitaria di sessanta metri — l’antico varco conventuale da cui si gode la vista panoramica più alta di Lublino. All’interno l’immensa aula unica illuminata da grandi volte affrescate nel Settecento da Józef Meyer stupisce per lo sfarzo degli altari barocchi in legno di pero scuro, per il celebre dipinto della Madonna Piangente e soprattutto per la straordinaria Sagrestia Acustica ("Zakrystia Akustyczna"), un ambiente voltato in cui due persone poste agli angoli opposti possono sussurrarsi parole udibili chiaramente grazie a un fenomeno di riflessione parabolica delle onde sonore.',
      historicalContext:
        'Costruita tra il 1586 e il 1604 per volere dei Padri Gesuiti e del cancelliere Jan Zamoyski su disegno diretto del celebre architetto italiano Giovanni Maria Bernardoni (che riprese i canoni romani del Vignola), la chiesa servì da tempio collegiale gesuitico fino alla soppressione della Compagnia di Gesù nel 1773. Dopo un grande incendio nel 1752 l’interno fu ridecorato dagli affreschi illusionistici di Józef Meyer nel 1756–1757; nel 1805 l’edificio fu elevato a Cattedrale della Diocesi di Lublino (dal 1992 Arcidiocesi), ricevendo nel 1820–1822 il portico colonnato neoclassico di Antonio Corazzi. Danneggiata dalle bombe nel 1939 e restaurata con cura, ottenne nel 1949 fama internazionale per il cosiddetto "Miracolo di Lublino" davanti all’immagine mariana.',
      artAndArchitecture:
        'Chiesa gesuitica tardorinascimentale-barocca a pianta longitudinale con pronao corinzio ottocentesco di Antonio Corazzi, affreschi trompe-l’œil settecenteschi, Tesoro e Sagrestia Acustica.',
      visitExperience:
        'Visita sorprendente tra le grandi volte illusionistiche di Józef Meyer, i fenomeni acustici della sagrestia storica e l’ascesa panoramica alla vicina Torre Trinitaria.'
    },
    highlights: [
      {
        title: 'Affreschi illusionistici di Józef Meyer e Altare Maggiore',
        detail:
          'La grande volta a botte della navata scompare otticamente dietro finte architetture celesti e glorie barocche dipinte a metà Settecento da Józef Meyer, incorniciando il monumentale altare maggiore seicentesco intagliato in legno di pero libanese.'
      },
      {
        title: 'Sagrestia Acustica e Tesoro della Cattedrale',
        detail:
          'Nella cappella-sagrestia adiacente al presbiterio, grazie alla curvatura esatta delle volte a crociera, un bisbiglio rivolto verso il muro in un angolo viene trasmesso nitidamente all’angolo diagonale opposto; le sale del Tesoro espongono inoltre calici, ostensori e cripte vescovili.'
      },
      {
        title: 'Torre Trinitaria (Wieża Trynitarska)',
        detail:
          'Proprio accanto alla facciata sorge l’alta torre campanaria gotico-neogotica di sessanta metri ricostruita da Antonio Corazzi: salendo attraverso il Museo Arcidiocesano ospitato ai piani intermedi si raggiunge la balconata più panoramica su tutta Lublino.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti (1,5 ore includendo la Sagrestia Acustica e la Torre Trinitaria)',
      locationAndAccess: 'In ul. Królewska 10 / Plac Katedralny, 150 metri a sud di Porta di Cracovia ai margini dello Stare Miasto.',
      publicTransport: 'Fermate autobus e filobus Brama Krakowska o Królewska – Katedra proprio accanto al sagrato.',
      openingHoursNote: 'La Cattedrale apre tutti i giorni per visite e culto; il percorso guidato a Sagrestia Acustica, Cripte e Tesoro apre generalmente dal martedì al sabato (e domenica pomeriggio) al di fuori delle messe; la Torre Trinitaria osserva apertura stagionale da primavera ad autunno. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso alla navata della Cattedrale è gratuito; biglietti separati modesti richiesti per accedere alla Sagrestia Acustica / Tesoro / Cripte e per salire sulla Torre Trinitaria. Verificare sul sito ufficiale.',
      officialSite: 'https://archikatedra.kuria.lublin.pl',
      accessibility: 'La navata della Cattedrale è accessibile dal sagrato tramite rampa; le cripte storiche e la Torre Trinitaria presentano molte scale strette.',
      tips: 'Non perdere l’esperimento dei sussurri agli angoli della Sagrestia Acustica con una guida o custode e salire i circa duecento gradini della Torre Trinitaria subito dopo.',
      practicalSummary:
        'La Cattedrale di Lublino è visitabile gratuitamente ogni giorno nelle ore libere da celebrazioni religiose, mentre il circuito museale interno (Sagrestia Acustica, Tesoro e Cripte) e l’adiacente Torre Trinitaria richiedono biglietto e seguono orari turistici dedicati e chiusure invernali per la torre. Orari precisi e costi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il 3 luglio 1949 migliaia di pellegrini accorsero davanti alla copia della Madonna di Częstochowa custodita nella Cattedrale quando si sparse la voce di lacrime scese sul volto del quadro ("Cud lubelski"), provocando forti reazioni delle autorità comuniste.',
      'Il progettista dell’ottocentesco pronao colonnato della cattedrale e della Torre Trinitaria fu l’architetto livornese Antonio Corazzi, lo stesso autore del Grande Teatro di Varsavia.'
    ]
  },
  {
    id: 'lublino-majdanek',
    cityId: 'lublino',
    voivodeshipId: 'lublino',
    nameIt: 'Lublino: Majdanek',
    namePl: 'Państwowe Muzeum na Majdanku',
    zone: 'memoriale',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 51.2217,
    lon: 22.5994,
    description: {
      presentation:
        'Situato appena quattro chilometri a sud-est del centro di Lublino lungo una grande arteria urbana da cui si scorgono direttamente i fili spinati e le torrette di guardia, il Museo Statale di Majdanek (Państwowe Muzeum na Majdanku) custodisce uno dei campi di concentramento e di sterminio nazisti meglio conservati e più drammatici dell’intera Europa. Aperto nell’autunno 1941 per volontà di Heinrich Himmler sotto la denominazione iniziale di campo per prigionieri di guerra e divenuto presto campo di concentramento e morte (KL Lublin), Majdanek fu l’unico grande lager di sterminio costruito a ridosso di una città popolosa e catturato quasi intatto dall’Armata Rossa nel luglio 1944, prima che le SS potessero distruggerne le prove. Su un vasto altipiano spazzato dal vento restano in piedi decine di baracche originali in legno dei prigionieri (Campo III), le docce e camere a gas in muratura con bombole di Zyklon B, i magazzini con centinaia di migliaia di scarpe confiscate e il grande edificio autentico del Crematorio, collegati dal monumentale viale commemorativo tra la Porta-Monumento alla Lotta e al Martirio e il grande Mausoleo a cupola contenente le ceneri delle vittime.',
      historicalContext:
        'Progettato inizialmente nell’ottobre 1941 per sfruttare il lavoro forzato di prigionieri di guerra sovietici ed espandersi come centro di manodopera schiava SS verso est, Majdanek accolse tra l’ottobre 1941 e il luglio 1944 circa centocinquantamila deportati provenienti da quasi trenta Paesi — soprattutto ebrei polacchi ed europei, contadini polacchi rastrellati dalla regione di Zamość, prigionieri politici, bielorussi e soldati sovietici. Circa ottantamila persone vi perirono per fame, malattie, esecuzioni e gasazioni; il 3 novembre 1943, nel corso dell’atroce "Erntefest" (Festa del Raccolto), le SS fucilarono in un solo giorno circa diciottomila ebrei nelle fosse dietro il crematorio. Liberato il 23 luglio 1944, Majdanek divenne già nell’autunno dello stesso anno il primo museo commemorativo dedicato ai crimini nazisti al mondo.',
      artAndArchitecture:
        'Area concentrazionaria preservata su circa 90 ettari con baracche originali, torri di guardia, camere a gas, crematorio e i monumentali Memoriali modernisti realizzati nel 1969 dallo scultore Wiktor Tołkin.',
      visitExperience:
        'Visita di profondo raccoglimento tra gli edifici storici del campo e l’esposizione nel Centro Visitatori e nelle baracche espositive lungo il grande viale commemorativo.'
    },
    highlights: [
      {
        title: 'Monumento alla Lotta e al Martirio e Mausoleo di Wiktor Tołkin',
        detail:
          'All’ingresso e al termine del campo si ergono le due colossali sculture simboliche del 1969 firmate da Wiktor Tołkin: l’imponente varco spezzato di cemento e granito all’entrata e la grande urna a cupola sopra il cumulo di ceneri accanto al crematorio.'
      },
      {
        title: 'Camere a gas, Baracche delle Scarpe e Campo III',
        detail:
          'Subito oltre i bagni si visitano le camere a gas originali in muratura con le tracce bluastre dello Zyklon B, mentre le baracche del Campo III conservano le cuccette di legno a tre piani e l’impressionante distesa di calzature delle vittime.'
      },
      {
        title: 'Crematorio originale e Fosse di Erntefest',
        detail:
          'Nell’edificio terminale nord-orientale sono rimasti intatti i cinque forni crematori industriali costruiti dalla ditta Kori e il tavolo d’autopsia in pietra; immediatamente oltre il reticolato si aprono le trincee della strage del 3 novembre 1943.'
      }
    ],
    practical: {
      recommendedTime: '2–2,5 ore per coprire a piedi gli ampi spazi tra ingresso, Campo III, crematorio e Mausoleo',
      locationAndAccess: 'In Droga Męczenników Majdanka 67, circa 4 km a sud-est del centro di Lublino.',
      publicTransport: 'Numerose linee di filobus (153, 156, 158) e autobus (21, 23, 47, 73) dal centro di Lublino (es. fermata Brama Krakowska / Plac Wolności) fino alla fermata "Majdanek – Pomnik".',
      openingHoursNote: 'Il comprensorio del Memoriale e le baracche espositive aprono tutti i giorni (salvo il lunedì nei mesi da novembre a marzo per gli edifici interni e le principali festività). Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso al terreno del Memoriale e alle mostre permanenti è completamente gratuito; si paga soltanto l’eventuale noleggio di audioguida o il servizio guida per gruppi prenotati e il parcheggio auto. Verificare sul sito ufficiale.',
      officialSite: 'https://www.majdanek.eu',
      accessibility: 'Il viale asfaltato e le aree esterne tra i settori sono percorribili, ma le distanze sono molto ampie (oltre 3 km a piedi) e alcune soglie delle baracche storiche presentano piccoli gradini.',
      tips: 'Indossare scarpe comode e protezione dal vento o dal sole perché il campo si estende su una spianata completamente esposta, e noleggiare l’audioguida al Centro Visitatori all’ingresso.',
      practicalSummary:
        'Il Museo Statale di Majdanek è visitabile gratuitamente tutto l’anno senza necessità di prenotazione per i visitatori individuali. Nei mesi invernali le baracche espositive chiudono generalmente il lunedì e l’orario di apertura si riduce in base alla luce solare; la visita guidata non è adatta ai bambini sotto i quattordici anni. Orari aggiornati e tariffe per audioguide vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Aperto già nel novembre 1944, Majdanek è ufficialmente il primo museo e memoriale statale creato al mondo su un ex campo di concentramento e sterminio nazista, precedendo persino Auschwitz.',
      'Dal Museo di Majdanek dipendono amministrativamente anche i vicini memoriali dei campi di sterminio dell’Operazione Reinhard di Bełżec e Sobibór.'
    ]
  },
  {
    id: 'lublin-lublino-museo-della-vita-rurale',
    cityId: 'lublino',
    voivodeshipId: 'lublino',
    nameIt: 'Lublino: Museo della vita rurale',
    namePl: 'Muzeum Wsi Lubelskiej',
    zone: 'Territorio regionale',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 51.2603,
    lon: 22.5072,
    description: {
      presentation:
        'Esteso su ventiquattro ettari di dolci colline e prati lungo la valle del torrente Czechówka nella parte nord-occidentale di Lublino, il Museo del Villaggio Lublinese (Muzeum Wsi Lubelskiej) è uno dei più suggestivi e curati parchi etnografici all’aperto ("skansen") dell’intera Polonia orientale. A differenza di molti altri musei rurali, il percorso abbraccia l’intero mosaico paesaggistico, architettonico e sociale della regione tra il XVII secolo e gli anni Trenta del Novecento: si passeggia tra le cascine con tetti in paglia dell’altopiano di Roztocze e delle pianure della Vistola, una splendida chiesa greco-cattolica in legno del Settecento con campanile, un mulino ad acqua e un mulino a vento su poggio panoramico, fino a raggiungere una vera piazza ricostruita di cittadina provinciale polacco-ebraica ("Miasteczko") completa di municipio, osteria, ufficio postale, bottega del calzolaio e studio del barbiere. Nel settore padronale sorge infine l’elegante maniero nobiliare settecentesco in legno di Żyrzyn con scuderie e frutteti antichi, animato in estate da animali da cortile, cavalli e campi coltivati con metodi tradizionali.',
      historicalContext:
        'Concepito fin dagli anni Sessanta dagli etnografi lublinesi e istituito formalmente nel 1970 sul terreno ondulato dell’ex tenuta rurale di Sławin alla periferia ovest della città, il museo accolse i primi visitatori nel 1979 e si è costantemente arricchito con l’apertura dello straordinario settore urbano di "Miasteczko prowincjonalne" tra il 2012 e il 2014. Le abitazioni contadine trasferite da ogni angolo della regione di Lublino riproducono fedelmente le differenti influenze cattoliche, ortodosse-rutene ed ebraiche che caratterizzavano la vita rurale e commerciale della Polonia orientale.',
      artAndArchitecture:
        'Architettura popolare lignea dei settori etnici di Lublino (Roztocze, Polesie, Valle della Vistola, Podlachia meridionale) combinata con manieri signorili settecenteschi in larice e una piazza urbana degli anni Trenta.',
      visitExperience:
        'Lunga passeggiata bucolica e molto rilassante lontana dal traffico cittadino, resa viva da orti tradizionali, animali della fattoria e botteghe arredate d’epoca.'
    },
    highlights: [
      {
        title: 'Settore della Cittadina Provinciale ("Miasteczko")',
        detail:
          'Attorno alla piccola piazza lastricata si visitano la ricostruzione di un municipio e di una caserma dei pompieri, una tipica osteria ebraica con sala da tè, una bottega di generi coloniali, la stazione di polizia e la chiesa cattolica lignea settecentesca di Matczyn.'
      },
      {
        title: 'Settore Padronale e Maniero di Żyrzyn',
        detail:
          'L’elegante villa rurale settecentesca in legno con portico colonnato e tetto a scandole conserva arredi della piccola nobiltà terriera polacca, stufe in maiolica, ritratti di famiglia e un granaio storico circondato da meli e lillà.'
      },
      {
        title: 'Tserkva di Tarnoszyn, Mulini e Valle del Czechówka',
        detail:
          'Su un poggio erboso domina la graziosa chiesa greco-cattolica lignea di Tarnoszyn del 1759, mentre lungo il torrente nel fondovalle sorge un autentico mulino ad acqua circondato da campi sperimentali di lino e segale.'
      }
    ],
    practical: {
      recommendedTime: '2–2,5 ore',
      locationAndAccess: 'In Aleja Warszawska 96 alla periferia nord-ovest di Lublino (direzione Puławy / Varsavia lungo la strada S12/S17).',
      publicTransport: 'Autobus urbani MPK Lublin (linee 18, 20, 30, 37) o filobus dal centro di Lublino fino alla fermata Skansen.',
      openingHoursNote: 'Aperto tutto l’anno: da aprile a ottobre tutti i giorni fino al tardo pomeriggio con interni accessibili; da novembre a marzo aperto con orario ridotto e chiusura del lunedì o visita esterna quando fa freddo. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso intero/ridotto (eventuale giornata gratuita o tariffa invernale ridotta quando gli interni sono chiusi). Verificare sul sito ufficiale.',
      officialSite: 'https://skansen.lublin.pl',
      accessibility: 'I sentieri principali tra il Miasteczko e i settori di fondovalle hanno buon fondo ghiaioso o acciottolato scorrevole; alcuni sentieri erbosi collinari e le soglie delle vecchie case di legno risultano meno agevoli.',
      tips: 'Verificare prima della visita il calendario delle domeniche tematiche estive con dimostrazioni di mietitura con falce, cottura del pane nel forno a legna e fiere artigianali tradizionali.',
      practicalSummary:
        'Il Museo della Vita Rurale di Lublino apre tutti i giorni durante la stagione calda (aprile–ottobre) offrendo accesso agli interni delle case contadine e delle botteghe di Miasteczko; in inverno riduce gli orari e chiude generalmente gli interni delle baite al pubblico. Orari esatti stagionali, programma degli eventi folkloristici e tariffe sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il settore di Miasteczko ospita un’autentica casa ebraica con bottega e appartamento ricostruiti minuziosamente su memoria delle decine di shtetl distrutti nella regione di Lublino durante la Shoah.',
      'Grazie al contesto intatto di campi coltivati a cavallo e strade sterrate, lo skansen di Lublino è spesso utilizzato come set per film storici ambientati nella Polonia tra Otto e Novecento.'
    ]
  },
  {
    id: 'zamosc-citta-ideale',
    cityId: 'zamosc',
    voivodeshipId: 'lublino',
    nameIt: 'Zamość: Città rinascimentale',
    namePl: 'Stare Miasto',
    zone: 'Territorio regionale',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Città vecchia di Zamość',
      year: 1992,
      criterion: 'Criterio (iv) — città ideale tardorinascimentale progettata nel 1580 dall’architetto padovano Bernardo Morando.',
    },
    lat: 50.7178,
    lon: 23.2531,
    description: {
      presentation:
        'Soprannominata meritatamente la "Padova del Nord" e la "Perla del Rinascimento polacco", la Città Vecchia di Zamość rappresenta una delle realizzazioni urbanistiche più coerenti, pure e straordinarie d’Europa, iscritta fin dal 1992 nella Lista del Patrimonio Mondiale UNESCO. Fondata dal nulla nel 1580 su disegno unitario dell’architetto veneto-padovano Bernardo Morando su commissione del gran cancelliere e atamano della Corona Jan Zamoyski — che aveva compiuto i propri studi all’Università di Padova — la città traduce in pietra e mattoni l’ideale antropomorfo della città ideale rinascimentale italiana adattato al clima e alle tradizioni commerciali centroeuropee. L’intera cittadella pentagonale, difesa un tempo da imponenti bastioni a punta di lancia, gravita lungo un asse est-ovest di cristallina simmetria che collega il Palazzo Zamoyski con la magnifica Piazza Grande (Rynek Wielki) porticata di cento metri per cento, incorniciata dalle coloratissime Case Armene dai ricchi fregi a bassorilievo, dalla Cattedrale rinascimentale della Risurrezione, dall’Accademia Zamojska e da due piazze mercato minori (Rynek Solny e Rynek Wodny).',
      historicalContext:
        'Con il privilegio di fondazione emanato da re Stefano Báthory nel giugno 1580, Jan Zamoyski incaricò Bernardo Morando di progettare la capitale del proprio immenso stato privato ("Ordynacja Zamojska") lungo la via commerciale tra il Mar Nero e il Baltico. Morando tracciò l’impianto urbano ispirato a Leonardo, Alberti e Palladio (la "testa" nel palazzo signorile, i "polmoni" nelle chiese e nell’Accademia fondata nel 1594, il "cuore" nel Rynek Wielki) e invitò a popolarla mercanti polacchi, armeni, ebrei sefarditi, italiani, greci e scozzesi protetti da ampie libertà religiose. Divenuta inespugnabile fortezza militare — resistette sia ai cosacchi di Chmel’nyc’kyj (1648) sia agli svedesi (1656) — fu smilitarizzata nel 1866 conservando miracolosamente intatta la trama cinquecentesca fino a oggi.',
      artAndArchitecture:
        'Città ideale del tardo Rinascimento italo-polacco su pianta pentagonale regolare di Bernardo Morando, caratterizzata da portici continui ("podcienia"), attici sagomati, fregi in stucco armeni e cattedrale a pilastri cinquecentesca.',
      visitExperience:
        'Passeggiata pianeggiante affascinante lungo il Rynek Wielki e le vie ortogonali tra portici storici, botteghe, museo cittadino nelle Case Armene e visita alla Cattedrale.'
    },
    highlights: [
      {
        title: 'Rynek Wielki e le Case Armene (Kamienice Ormiańskie)',
        detail:
          'Sul lato nord del grandioso quadrato porticato sorgono le celebri cinque case patrizie dei mercanti armeni dai colori vivaci (rosso, verde smeraldo, ocra, celeste), scolpite nel XVII secolo con splendidi rilievi di san Giorgio, melograni, draghi e motivi orientali.'
      },
      {
        title: 'Cattedrale della Risurrezione e di San Tommaso Apostolo',
        detail:
          'Progettata anch’essa da Bernardo Morando come mausoleo della famiglia Zamoyski a tre navate di ispirazione veneta, custodisce un altare d’argento settecentesco e tele della bottega del Tintoretto e di Domenico Tintoretto provenienti da Venezia.'
      },
      {
        title: 'Palazzo Zamoyski e Antica Accademia Zamojska',
        detail:
          'All’estremità occidentale dell’asse urbano sorge l’ex Palazzo principesco degli Zamoyski davanti al quale troneggia la statua equestre del fondatore Jan Zamoyski, poco distante dallo storico edificio dell’Accademia fondata nel 1594.'
      }
    ],
    practical: {
      recommendedTime: '3–4 ore per l’intero anello dello Stare Miasto (includendo Museo di Zamość e Cattedrale)',
      locationAndAccess: 'Cuore storico di Zamość a circa 85 km a sud-est di Lublino lungo la strada statale 17 (S17).',
      publicTransport: 'Bus frequenti e treni regionali collegano Lublino a Zamość (dalla fermata ferroviaria Zamość Starówka al Rynek sono soli 10 minuti a piedi).',
      openingHoursNote: 'Le piazze, i portici e le vie dello Stare Miasto sono accessibili sempre; Cattedrale, Museo di Zamość nelle Case Armene e uffici turistici osservano chiusure settimanali o orari diurni. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso alle piazze storiche è gratuito; biglietti richiesti per il Museo di Zamość nelle Case Armene, per i percorsi nei bastioni o per il campanile della Cattedrale. Verificare sul sito ufficiale.',
      officialSite: 'https://www.zamosc.pl',
      accessibility: 'Il Rynek Wielki e gran parte dello Stare Miasto sono perfettamente piani e lastricati con pavimentazione scorrevole anche per sedie a rotelle.',
      tips: 'Visitare le sale del Museo di Zamość all’interno delle Case Armene sul lato nord del Rynek per ammirare gli autentici soffitti lignei rinascimentali e il plastico dettagliato della città fortezza originale.',
      practicalSummary:
        'La Città Vecchia di Zamość è interamente aperta e visitabile gratuitamente 24 ore su 24 lungo i suoi portici rinascimentali e le tre piazze storiche. I musei interni (Museo di Zamość, Arsenale, Percorso Sotterraneo nella Rotonda e salite alle torri) seguono invece propri orari da martedì a domenica con pause invernali per alcuni punti panoramici. Orari e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il fondatore Jan Zamoyski studiò diritto a Padova dal 1561 diventandone persino rettore degli scolari giuristi, motivo per cui chiese espressamente a Bernardo Morando di replicare nella Polonia orientale il fascino dei portici e delle proporzioni padovane.',
      'Proprio la perfezione delle sue mura fece di Zamość nel 1648 e 1656 una delle pochissime città della Confederazione mai espugnate con la forza durante le terribili invasioni del Seicento.'
    ]
  },
  {
    id: 'zamosc-zamosc-municipio',
    cityId: 'zamosc',
    voivodeshipId: 'lublino',
    nameIt: 'Zamość: Municipio',
    namePl: 'Ratusz',
    zone: 'Territorio regionale',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.7231,
    lon: 23.2519,
    description: {
      presentation:
        'Innalzandosi con slancio teatrale sul lato settentrionale del Rynek Wielki invece che al centro esatto della piazza — per non spezzare la solenne simmetria dell’asse prospettico disegnato da Bernardo Morando — il Municipio di Zamość (Ratusz w Zamościu) è l’edificio civico simbolo della "Padova del Nord" e una delle architetture manieriste-barocche più fotografate dell’intera Polonia. Colpisce immediatamente per l’ampia e scenografica doppia scalinata a ventaglio aggiunta nel Settecento sul fronte della piazza, che avvolge la facciata porticata introducendo alla monumentale loggia, sopra la quale svetta per ben cinquantadue metri la slanciata torre dell’orologio con gallerie ottagonali e guglia barocca. Dalle finestre della torre risuona ogni giorno a mezzogiorno l’Hejnał civico suonato dai trombettieri su tre lati — omettendo volutamente il lato ovest rivolto verso Cracovia secondo un’antica leggenda municipale — mentre al pianterreno e sotto le volte porticate trovano spazio l’Ufficio Informazioni Turistiche e gli accessi agli uffici civici storici.',
      historicalContext:
        'Progettato inizialmente da Bernardo Morando tra il 1591 e il 1600 come palazzo civico più basso e raccolto sul fianco nord del Rynek Wielki, fu ingrandito e trasformato tra il 1639 e il 1651 da Jan Jaroszewicz e Jan Wolff che aggiunsero il piano superiore, il caratteristico attico barocco-manierista e alzarono notevolmente la torre centrale. Tra il 1767 e il 1770 fu infine edificata la spettacolare scalinata esterna a due rampe curve su progetto probabilmente dell’architetto militare Jan Michał Link o della corte Zamoyski. Nell’Ottocento funzionò come palazzo di polizia e carcere prima di tornare municipio civico rappresentativo nel 1938.',
      artAndArchitecture:
        'Palazzo municipale manierista-barocco a portici ogivali e loggia monumentale con scalone teatrale barocco a doppia rampa curva e torre civica di 52 metri a coronamento ottagonale.',
      visitExperience:
        'Punto d’incontro centrale sul Rynek Wielki, cornice scenografica per foto lungo le ampie scalinate a ventaglio e sosta per ascoltare la tromba dell’Hejnał di mezzogiorno.'
    },
    highlights: [
      {
        title: 'Scalone barocco a doppia rampa e Loggia centrale',
        detail:
          'Le due grandi scale speculari in pietra chiara che salgono al primo piano creano una tribuna naturale sul Rynek Wielki, perfetta per osservare l’armonia delle piazze e delle Case Armene adiacenti.'
      },
      {
        title: 'Torre dell’Orologio di 52 metri e Hejnał di Zamość',
        detail:
          'Allo scoccare di mezzogiorno nei mesi caldi un trombettiere in costume storico suona l’antico richiamo cittadino dalle tre finestre della torre civica rivolte verso nord, est e sud.'
      },
      {
        title: 'Sala del Consiglio e Centro Informazioni Turistiche',
        detail:
          'Sotto i portici del pianterreno funziona l’attivo punto informativo ZCIiT — ideale per mappe, audioguide e prenotazioni — mentre al piano nobile si trova la sala consiliare storica.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti sul Rynek (in abbinamento alla visita della Città Vecchia)',
      locationAndAccess: 'Sul lato settentrionale di Rynek Wielki (Rynek Wielki 13) nel pieno centro di Zamość.',
      publicTransport: 'A 10 minuti a piedi dalla fermata ferroviaria Zamość Starówka.',
      openingHoursNote: 'L’esterno e la scalinata del Municipio sono accessibili 24 ore su 24; gli interni comunali ospitano uffici aperti nei giorni feriali e l’Ufficio Informazioni Turistiche al pianterreno apre tutti i giorni in alta stagione (ridotto in inverno). Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso al Rynek e alle scalinate esterne è completamente gratuito.',
      officialSite: 'https://www.zamosc.pl',
      accessibility: 'Il porticato al pianterreno e l’ufficio turistico sono piani al livello della piazza; lo scalone monumentale esterno e gli uffici al primo piano presentano gradini.',
      tips: 'Trovarsi sul Rynek Wielki poco prima delle 12:00 tra maggio e settembre per ascoltare dal vivo l’Hejnał suonato dalla torre del Municipio.',
      practicalSummary:
        'La facciata esterna, la scenografica scalinata barocca e i portici del Municipio di Zamość sono sempre visitabili gratuitamente sul Rynek Wielki. Poiché il palazzo ospita tuttora l’amministrazione comunale, le sale interne sono accessibili negli orari d’ufficio feriali o in occasione di visite guidate concordate presso l’attiguo Centro Informazioni Turistiche (orari su sito ufficiale).'
    },
    curiosities: [
      'Secondo la tradizione locale, il trombettiere che suona l’Hejnał dalla torre del Municipio non volge mai lo strumento verso ovest per una vecchia rivalità simbolica (o voto di rispetto) verso la prima capitale Cracovia — o, in un’altra versione, per non provocare l’ira del castellano reale.',
      'Proprio ai piedi delle grandi scale del Municipio vennero girate innumerevoli scene storiche del cinema polacco e ricevuti i capi di Stato europei in visita alla Città Ideale.'
    ]
  },
  {
    id: 'zamosc-zamosc-fortezza',
    cityId: 'zamosc',
    voivodeshipId: 'lublino',
    nameIt: 'Zamość: Fortezza',
    namePl: 'Twierdza Zamość',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 50.7165,
    lon: 23.2555,
    description: {
      presentation:
        'Cingendo originariamente la Città Ideale con un grandioso perimetro stellare a sette bastioni pentagonali, porte fortificate, rivellini e fossati allagabili, la Fortezza di Zamość (Twierdza Zamość) fu tra il XVI e il XIX secolo uno dei baluardi militari più formidabili dell’Europa centro-orientale. Sebbene nel 1866 gran parte delle opere esterne fu fatta saltare per decreto zarista, sopravvivono oggi imponenti e spettacolarissimi frammenti restaurati che raccontano l’intera epopea militare della città: il massiccio Bastione VII (Bastion VII) sul fronte orientale — dove è allestita una passeggiata panoramica sulle mura e nelle casematte sotterranee della Cortina con un percorso guidato nella galleria di tiro — la monumentale Porta Nuova di Lublino (Nowa Brama Lubelska), la Porta Vecchia di Leopoli, il complesso cinquecentesco dell’Arsenale con la mostra di armi storiche e il suggestivo edificio circolare ottocentesco della Rotonda, eretto nel 1825 come fortino avanzato a sud e trasformato poi nella tragica prigione nazista oggi Mausoleo del Martirio della Regione di Zamość.',
      historicalContext:
        'Iniziata nel 1580 contemporaneamente alla città civile dall’architetto Bernardo Morando secondo i più moderni principi della fortificazione bastionale alla "italiana" e perfezionata nel Seicento da Andrea dell’Aqua e Jan Michał Link, la fortezza respinse vittoriosamente nel 1648 l’assedio di Bohdan Chmel’nyc’kyj e nel 1656 l’esercito svedese di re Carlo X Gustavo. Ampliata dal generale Jean-Baptiste Mallet de Grandville nel Ducato di Varsavia (1809–1813) e dal Regno del Congresso negli anni Venti dell’Ottocento (quando fu costruita la celebre Rotonda), la piazzaforte sostenne l’ultimo grande assedio nel 1831 durante la Rivolta di Novembre prima di essere smantellata come fortezza attiva nel 1866. Tra il 1940 e il 1944 la Gestapo usò la Rotonda come luogo di interrogatori ed esecuzioni.',
      artAndArchitecture:
        'Sistema fortificato bastionato cinquecentesco italo-olandese in laterizio rosso, integrato da porte monumentali sette-ottocentesche, arsenale rinascimentale e fortino circolare a casematte ("Rotunda").',
      visitExperience:
        'Percorso esterno attorno ai bastioni verdi del parco cittadino e della Porta di Leopoli, abbinato alla visita dell’Arsenale storico, delle gallerie del Bastione VII e del memoriale della Rotonda.'
    },
    highlights: [
      {
        title: 'Bastione VII e Galleria delle Casematte',
        detail:
          'Completamente recuperato nell’ambito dei recenti restauri delle mura orientali, permette di camminare sia sul terrapieno superiore con cannoni storici ricostruiti sia dentro le lunghe gallerie voltate in mattoni delle casematte seicentesche.'
      },
      {
        title: 'Museo delle Fortificazioni e dell’Arsenale ("Arsenał")',
        detail:
          'Ospitato nell’autentico arsenale tardo-cinquecentesco-seicentesco vicino al Palazzo Zamoyski e in un padiglione moderno adiacente, espone cannoni, armature, mappe d’assedio e spettacolari proiezioni 3D sull’evoluzione della fortezza.'
      },
      {
        title: 'Rotonda di Zamość (Mausoleo del Martirio)',
        detail:
          'Cinquecento metri a sud delle mura, il forte circolare in mattoni del 1825–1831 accoglie oggi tra le sue diciannove celle affacciate sul cortile un commovente museo commemorativo delle vittime dell’occupazione tedesca e della tragedia dei "Bambini di Zamość".'
      }
    ],
    practical: {
      recommendedTime: '2 ore per Bastione VII, Arsenale e passeggiata lungo le porte e la Rotonda',
      locationAndAccess: 'I bastioni circondano lo Stare Miasto (Bastione VII in ul. Łukasińskiego; Arsenale in ul. Zamkowa 2; Rotonda a sud in ul. Męczenników Rotundy).',
      publicTransport: 'Tutto il circuito delle porte, dell’Arsenale e del Bastione VII si raggiunge in 5–10 minuti a piedi dal Rynek Wielki.',
      openingHoursNote: 'I viali sui bastioni e le porte esterne sono sempre accessibili; il Museo dell’Arsenale, la Rotonda e le visite guidate alle gallerie di Bastione VII osservano orari stagionali con chiusura generalmente il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Camminare sulle mura esterne è gratuito; biglietti d’ingresso richiesti per il Museo dell’Arsenale e per il percorso guidato nelle casematte del Bastione VII; la Rotonda è generalmente ad accesso gratuito o su offerta. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum-zamojskie.pl',
      accessibility: 'I sentieri nel parco lungo l’antico fossato e il cortile della Rotonda sono abbastanza pianeggianti; i camminamenti e le casematte di Bastione VII presentano scale e pavimenti storici irregolari.',
      tips: 'Noleggiare una mappa all’Ufficio Turistico del Municipio per seguire l’anello completo delle sette antiche punte bastionate e assistere d’estate alla rievocazione storica dell’"Assedio della Fortezza".',
      practicalSummary:
        'Le aree verdi lungo gli antichi fossati e i muri esterni della Fortezza di Zamość sono accessibili liberamente a ogni ora senza biglietto. Le sezioni museali interne (Museo dell’Arsenale, percorso sotterraneo nella Cortina/Bastione VII e Memoriale della Rotonda) aprono dal martedì alla domenica secondo calendari che si riducono nei mesi invernali. Orari delle visite alle gallerie e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A causa del fermo rifiuto della fortezza di arrendersi, Zamość fu l’ultima città polacca a capitolare davanti alle forze russe nel novembre 1831 al termine della Rivolta di Novembre.',
      'Nel giardino intorno al fortino ottocentesco della Rotonda riposano oltre quarantamila vittime della regione di Zamość, tra cui molte delle famiglie deportate dal regime nazista tra il 1942 e il 1943 per il progetto di germanizzazione della zona ("Aktion Zamość").'
    ]
  },
  {
    id: 'zamosc-zamosc-sinagoga',
    cityId: 'zamosc',
    voivodeshipId: 'lublino',
    nameIt: 'Zamość: Sinagoga',
    namePl: 'Zamość: Sinagoga',
    zone: 'Territorio regionale',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'storico'],
    lat: 50.7186,
    lon: 23.2553,
    description: {
      presentation:
        'Situata in posizione raccolta lungo via Ludwika Zamenhofa nel settore nord-orientale della Città Vecchia a pochi passi dal Rynek Solny, la Sinagoga Rinascimentale di Zamość (Synagoga w Zamościu) è uno dei templi ebraici tardorinascimentali meglio conservati e più preziosi della Polonia. Costruita tra il 1610 e il 1618 — poco dopo che il fondatore Jan Zamoyski ebbe concesso nel 1588 uno speciale privilegio di residenza e culto ai mercanti ebrei sefarditi giunti da Venezia, dalla Spagna e dall’Impero Ottomano, poi affiancati dagli ashkenaziti — la sinagoga stupisce per il perfetto innesto delle proporzioni del "Rinascimento lublinese" nell’architettura religiosa ebraica. L’esterno è coronato da un caratteristico attico scultoreo a lunette e volute, mentre l’ampia aula maschile quadrata all’interno presenta una magnifica volta a padiglione lunettata interamente decorata da delicati stucchi geometrici e floreali seicenteschi in stile lublinese-kalisko. Restaurata accuratamente nel 2009–2011 dalla Fondazione per la Conservazione del Patrimonio Ebraico (FODŻ), accoglie oggi il Centro "Sinagoga" con mostre sulla storia della comunità locale e di celebri figure come lo scrittore Isaac Leib Peretz.',
      historicalContext:
        'In base allo statuto del 1588 concesso da Jan Zamoyski ai sefarditi, alla comunità fu permesso di edificare una sinagoga in muratura nel settore nord-orientale dell’abitato cinto dalle mura, completata attorno al 1618 (e poi ampliata nel Settecento e nell’Ottocento con i matronei laterali in legno e muratura). Profanata durante l’occupazione tedesca e ridotta a laboratorio di falegnameria mentre quasi tutta la popolazione ebraica veniva deportata a Bełżec e Sobibór nel 1942, nel dopoguerra l’edificio ospitò per decenni una biblioteca pubblica civica prima di essere restituito nel 2005 alla FODŻ e riaperto nel 2011 come centro museale e culturale internazionale.',
      artAndArchitecture:
        'Sinagoga tardorinascimentale polacca di primo Seicento con attico sagomato esterno, aula centrale a volta ricoperta di stucchi geometrici di tradizione lublinese e Aron ha-Kodesh in pietra scolpita.',
      visitExperience:
        'Visita intima e suggestiva tra le delicate decorazioni a stucco della volta seicentesca e il centro multimediale multiculturale sulla Zamość ebraica.'
    },
    highlights: [
      {
        title: 'Volta a stucchi del "Rinascimento Lublinese"',
        detail:
          'La grande volta unica della sala principale di preghiera è percorsa da sottili costoloni di stucco intrecciati a rosette, stelle e cornici ovali tipiche della scuola artigiana lublinese d’inizio Seicento, restaurate con estrema fedeltà.'
      },
      {
        title: 'Aron ha-Kodesh in pietra e resti delle pitture murali',
        detail:
          'Sulla parete orientale troneggia la splendida edicola rinascimentale in pietra chiara sormontata da frontone e coronamento che custodiva i rotoli della Torah, affiancata da frammenti restaurati di decorazioni dipinte.'
      },
      {
        title: 'Centro multimediale sugli Ebrei di Zamość e I.L. Peretz',
        detail:
          'Negli spazi annessi al matroneo e nell’atrio un percorso multimediale ricorda l’eredità letteraria e politica della comunità ebraica di Zamość, patria del grande scrittore yiddish Isaac Leib Peretz e della pensatrice Rosa Luxemburg.'
      }
    ],
    practical: {
      recommendedTime: '40–50 minuti',
      locationAndAccess: 'In ul. Ludwika Zamenhofa 11 (angolo ul. Bazyliańska) nello Stare Miasto di Zamość, 200 metri a est del Municipio.',
      publicTransport: 'A 12 minuti a piedi dalla fermata ferroviaria Zamość Starówka.',
      openingHoursNote: 'Aperta generalmente da maggio a ottobre dalla domenica al venerdì (chiusa il sabato per lo Shabbat e nei mesi invernali solo su prenotazione o giorni ridotti). Verificare sul sito ufficiale.',
      ticketsNote: 'Piccolo biglietto d’ingresso o contributo per la gestione museale gestito dalla FODŻ. Verificare sul sito ufficiale.',
      officialSite: 'https://fodz.pl',
      accessibility: 'Il pianterreno con l’aula di preghiera principale si raggiunge con una rampa d’ingresso moderata; l’antico matroneo superiore presenta scale.',
      tips: 'Verificare in anticipo sul sito della FODŻ gli orari di apertura fuori dai mesi estivi perché la chiusura invernale o sabbatica è rigorosa.',
      practicalSummary:
        'La Sinagoga di Zamość funge oggi da centro museale e culturale curato dalla FODŻ: rimane chiusa ogni sabato per lo Shabbat e nelle festività ebraiche, mentre fuori dall’alta stagione estiva può aprire con orario ridotto o su prenotazione. Costo del biglietto e aperture settimanali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A Zamość nacquero sia Isaac Leib Peretz (1852–1915), considerato uno dei tre padri fondatori della letteratura yiddish moderna, sia la celebre teorica socialista Rosa Luxemburg (1871).',
      'Per molto tempo l’edificio di via Zamenhofa si salvò dall’abbandono postbellico grazie all’utilizzo come biblioteca pubblica municipale fino al 2004.'
    ]
  },
  {
    id: 'kazimierz-dolny-borgo',
    cityId: 'kazimierz-dolny',
    voivodeshipId: 'lublino',
    nameIt: 'Kazimierz Dolny: Centro storico',
    namePl: 'Kazimierz Dolny: Centro storico',
    zone: 'Territorio regionale',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.3222,
    lon: 21.9475,
    description: {
      presentation:
        'Adagiato in una verde conca lungo la sponda destra della Vistola tra candide rupi calcaree, frutteti e gole di loess, Kazimierz Dolny è da oltre un secolo il borgo artistico più amato, romantico e fotografato della Polonia centrale. Celebre fin dalla fine dell’Ottocento come colonia estiva di pittori, scrittori varsaviensi e studenti di belle arti — che tuttora vendono tele e acquerelli lungo le mura della piazza — il centro storico ruota attorno a un incantevole Rynek acciottolato dall’atmosfera sospesa nel tempo. Sul lato meridionale della piazza sfilano le due famosissime Case dei Przybyła ("Kamienice Przybyłów") del 1615, capolavoro assoluto del manierismo popolare-rinascimentale ricoperto da fantasmagorici bassorilievi a stucco con le figure monumentali di San Nicola e San Cristoforo, animali fantastici e alti attici traforati. Poco più su domina l’alto tetto della Chiesa parrocchiale di San Giovanni Battista e San Bartolomeo con il suo grandioso organo seicentesco in larice, mentre verso il fiume sfilano i celebri granai rinascimentali bianchi sulla Vistola e l’imperdibile vista dalla Collina delle Tre Croci.',
      historicalContext:
        'Antico borgo donato nel XII secolo da Casimiro II il Giusto alle suore Premostratensi di Zwierzyniec e rifondato come città reale da Casimiro III il Grande nel XIV secolo, Kazimierz Dolny visse una straordinaria età dell’oro tra il Cinquecento e il Seicento grazie al commercio fluviale del grano spedito su grandi chiatte lungo la Vistola fino a Danzica. Le ricche famiglie mercantili dei Przybyła, Górski e Celej eressero allora decine di grandiosi granai in pietra calcarea ("spichlerze") lungo le rive e i fastosi palazzi sul Rynek. Decaduta dopo le guerre svedesi, fu "riscoperta" negli anni Venti e Trenta del Novecento dai pittori dell’Accademia di Belle Arti di Varsavia guidati da Tadeusz Pruszkowski e dall’architetto Karol Siciński, che ne guidò la tutela e il restauro postbellico.',
      artAndArchitecture:
        'Architettura borghese manierista-rinascimentale in pietra calcarea bianca locale ("opoka"), attici a pinnacoli con bassorilievi popolari a stucco, granai storici fluviali e case lignee tra i giardini.',
      visitExperience:
        'Passeggiata fiabesca tra botteghe d’arte, gallerie lungo ul. Senatorska, il Rynek con il vecchio pozzo in legno, i granai lungo la Vistola e la salita panoramica al Monte delle Tre Croci.'
    },
    highlights: [
      {
        title: 'Case dei Przybyła (Kamienice Przybyłów) e Casa Celejowska',
        detail:
          'Al n. 12 e 13 del Rynek, i prospetti porticati delle case di Mikołaj e Krzysztof Przybyła (1615) incantano con gli altissimi attici scolpiti e le figure dei santi patroni; in ul. Senatorska sorge inoltre la raffinatissima Casa Celejowska del 1630, oggi sede del Museo della Vistola.'
      },
      {
        title: 'Chiesa Parrocchiale (Fara) e Collina delle Tre Croci',
        detail:
          'Sul pendio appena sopra il Rynek la Fara custodisce la più antica cassa d’organo intagliata e funzionante della Polonia (1620, di Szymon Liliusz) e volte stuccate lublinesi; dieci minuti di salita dietro l’abside portano alla Góra Trzech Krzyży per la vista più iconica sul borgo e sul fiume.'
      },
      {
        title: 'Granai Rinascimentali sulla Vistola e Lungofiume',
        detail:
          'Lungo ul. Puławska e ul. Krakowska sopravvivono diversi monumentali granai in pietra calcarea con timpani decorati ("Spichlerz Pod Żurawiem", "Ulanowskich", "Feuersteina"), testimoni del commercio granario cinquecentesco verso Danzica.'
      }
    ],
    practical: {
      recommendedTime: '3–4 ore per il centro storico, la Fara, i granai e la Collina delle Tre Croci',
      locationAndAccess: 'Sulla riva destra della Vistola circa 50 km a ovest di Lublino e 12 km a sud di Puławy lungo la strada provinciale 824.',
      publicTransport: 'Minibus e autobus diretti frequenti collegano sia Lublino sia Puławy (stazione ferroviaria Puławy Miasto / Puławy) con il centro di Kazimierz Dolny in 20–50 minuti.',
      openingHoursNote: 'Il borgo, il Rynek e il lungofiume sono sempre accessibili; i musei (Casa Celejowska, Museo Naturale nell’ex granaio) osservano chiusure settimanali il lunedì in bassa stagione; per salire su Góra Trzech Krzyży vige un modesto pedaggio nei mesi caldi. Verificare sul sito ufficiale.',
      ticketsNote: 'La passeggiata nel borgo è gratuita; biglietti richiesti per la salita alla Collina delle Tre Croci in stagione e per le diverse sezioni del Muzeum Nadwiślańskie (Casa Celejowska, Granaio). Verificare sul sito ufficiale.',
      officialSite: 'https://www.kazimierzdolny.pl',
      accessibility: 'Il Rynek è lastricato con ciottoli tondi irregolari ("kocie łby") impegnativi per tacchi sottili e sedie a rotelle; il lungofiume della Vistola offre invece una comoda pista pedonale asfaltata.',
      tips: 'Acquistare in una panetteria locale il celebre "kogut kazimierski", dolce tradizionale di pasta lievitata a forma di galletto simbolo leggendario della città, e visitare fuori dai weekend estivi di pieno sole se si desidera fotografare il Rynek senza grandi folle.',
      practicalSummary:
        'Il centro storico di Kazimierz Dolny si esplora liberamente tutto l’anno, ma nei fine settimana da maggio a settembre richiama moltissimi gitanti da Varsavia e Lublino rendendo consigliabile l’arrivo al mattino presto. Gli orari delle filiali del Museo Nadwiślańskie e gli eventuali ticket per Góra Trzech Krzyży vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il simbolo gastronomico e turistico di Kazimierz Dolny è un galletto di pasta dolce ("kogut"): secondo la leggenda, un gallo furbo salvò i frati e i cittadini ingannando il diavolo nascosto nelle grotte della collina.',
      'Nella Casa Celejowska di ul. Senatorska e nei boschi vicini nacque tra le due guerre mondiali la famosa "Confraternita di San Luca", che diede una nuova impronta alla pittura figurativa polacca moderna.'
    ]
  },
  {
    id: 'kazimi-kazimierz-dolny-castello-e-torre',
    cityId: 'kazimierz-dolny',
    voivodeshipId: 'lublino',
    nameIt: 'Kazimierz Dolny: Castello e torre',
    namePl: 'Kazimierz Dolny: Castello e torre',
    zone: 'Territorio regionale',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 51.3242,
    lon: 21.9502,
    description: {
      presentation:
        'Sorgendo sul pendio calcareo immediatamente alle spalle della chiesa parrocchiale e dominante l’intero abitato e la valle fluviale della Vistola, il complesso medievale del Castello e della Torre di Guardia (Zamek i Baszta w Kazimierzu Dolnym) rappresenta il nucleo difensivo più antico del celebre borgo sul fiume. Il sito si compone di due elementi distinti e complementari immersi nel verde della scarpata: le suggestive rovine del Castello Reale inferiore — costruito in pietra calcarea bianca locale a pianta irregolare intorno a un cortile panoramico con alte mura merlate — e, pochi metri più in alto lungo la cresta, l’imponente Torre cilindrica isolata (Baszta) alta quasi venti metri. Eretta già nella seconda metà del XIII secolo o agli inizi del Trecento come torre di avvistamento e faro fluviale per le navi mercantili lungo la Vistola, la Baszta custodisce oggi la migliore piattaforma panoramica della regione, raggiungibile salendo una scala lignea a chiocciola.',
      historicalContext:
        'La torre rotonda (Baszta) precedette quasi certamente l’impianto del castello sottostante, fungendo fin dal tardo Duecento da torretta doganale a guardia del guado reale e della rotta della Vistola ("Wieża Wietrzna" o faro fluviale). Sotto re Casimiro III il Grande intorno al 1340 fu costruito poco più in basso il castello in muratura di pietra calcarea bianca ("opoka") per controllare l’intera via d’acqua. Trasformato in elegante residenza rinascimentale negli anni Trenta del Cinquecento sotto i Firlej dall’architetto reale Santi Gucci, subì gravi incendi prima durante il Diluvio Svedese nel 1656 e poi durante la guerra del Nord del 1707, restando in rovina romantica fino al consolidamento conservativo completato nel 2014.',
      artAndArchitecture:
        'Torre cilindrica difensiva tardo-duecentesca in pietra calcarea con feritoie superiori e rovine consolidate di castello gotico-rinascimentale del XIV–XVI secolo su terrazza collinare.',
      visitExperience:
        'Breve salita di cinque minuti da ul. Zamkowa fino al cortile del Castello — sede di eventi estivi — proseguendo poi verso la cima della Torre per la vista a 360 gradi su meandri e isole sabbiose della Vistola.'
    },
    highlights: [
      {
        title: 'Torre cilindrica medievale ("Baszta") e Belvedere sulla Vistola',
        detail:
          'Con mura spesse quattro metri alla base e alta venti metri, la torre isolata sul colle più alto permette dalla terrazza sommitale di abbracciare i banchi di sabbia della Vistola, il Castello di Janowiec sulla sponda opposta e i tetti di Kazimierz Dolny.'
      },
      {
        title: 'Cortile e mura merlate del Castello Reale',
        detail:
          'Dopo i restauri del 2012–2014 le mura perimetrali della rocca inferiore ospitano un camminamento di ronda, piccole mostre sulla storia della fortezza e concerti acustici sotto le stelle durante i mesi estivi.'
      },
      {
        title: 'Sentiero di raccordo verso Góra Trzech Krzyży',
        detail:
          'Un piacevole sentiero boscoso sulla cresta collega direttamente l’uscita della Baszta con la vicina Collina delle Tre Croci senza dover scendere nuovamente fino alla piazza.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti per Castello e Torre',
      locationAndAccess: 'In ul. Zamkowa 3–5 sopra la Chiesa Parrocchiale di Kazimierz Dolny, a 5 minuti a piedi in salita dal Rynek.',
      publicTransport: 'A 10 minuti a piedi dalla fermata principale degli autobus / minibus di Kazimierz Dolny.',
      openingHoursNote: 'Aperti tutto l’anno (con orari prolungati da maggio a settembre e orari invernali ridotti oppure chiusura temporanea in caso di neve/ghiaccio sulle scale della torre). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto unico d’ingresso molto conveniente valido per entrambi gli edifici (Castello e Torre Baszta) gestito dal centro culturale locale. Verificare sul sito ufficiale.',
      officialSite: 'https://kokpit.com.pl',
      accessibility: 'La salita da ul. Zamkowa è piuttosto ripida su lastricato; l’interno della Baszta e i camminamenti del castello presentano scale strette e ripide prive di ascensore.',
      tips: 'Salire sulla Baszta circa un’ora prima del tramonto per ammirare i riflessi dorati sulle isole della Vistola e il profilo fiabesco del Castello di Janowiec esattamente di fronte.',
      practicalSummary:
        'Il Castello e la Torre di Kazimierz Dolny si visitano con un unico biglietto cumulativo tutto l’anno ma con orari adattati alle ore di luce e possibili chiusure in condizioni meteo avverse (vento forte o gelo sui camminamenti alti). L’accesso alle piattaforme panoramiche avviene lungo scale storiche. Orari aggiornati e prezzi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Una delle tradizioni popolari più note racconta che la Baszta medievale fungesse in origine da faro fluviale alimentato con fuochi di resina per guidare di notte le imbarcazioni cariche di grano sulla Vistola.',
      'Proprio di fronte al Castello di Kazimierz, sull’altra sponda della Vistola (raggiungibile d’estate con un pittoresco traghetto sul fiume), sorge il maestoso Castello cinquecentesco di Janowiec appartenuto anch’esso alla famiglia Firlej.'
    ]
  }
];
