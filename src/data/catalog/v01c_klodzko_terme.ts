import { Place } from '../../types/guide';

export const PLACES_V01C: Place[] = [
  // ============================================================================
  // KŁODZKO E MONTI STOŁOWE — 9 LUOGHI (idx 61..69)
  // ============================================================================
  {
    id: 'klodzk-fortezza-di-klodzko',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Fortezza di Kłodzko',
    namePl: 'Twierdza Kłodzko',
    zone: 'gallerie sotterranee',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 50.4414,
    lon: 16.6531,
    description: {
      presentation:
        'Innalzata sopra la collina rocciosa che domina l’ansa del fiume Nysa Kłodzka nel cuore stesso della città di Kłodzko, la Fortezza di Kłodzko (Twierdza Kłodzko) è uno dei complessi fortificati settecenteschi più vasti e meglio conservati dell’Europa centrale. Con oltre trenta ettari di bastioni stellati, cortine in mattoni e pietra arenaria, casematte, rivellini e piazzaforti sovrapposte, il sito offre un colpo d’occhio straordinario sia sui tetti del centro storico sottostante sia sulle catene montuose che cingono l’intera Terra di Kłodzko. Oltre ai grandi cortili militari superiori dove si ammirano il Bastione della Campana e il Donjon con vista panoramica sui Sudeti, l’attrazione più emozionante è la discesa nel labirinto delle gallerie controminarie sotterranee: oltre un chilometro di stretti cunicoli in muratura progettati per intercettare e far saltare eventuali scavi nemici sotto le mura esterne, oggi percorribili con guida.',
      historicalContext:
        'La collina strategica sopra la via commerciale verso Praga ospitò già dal X secolo un castrum fortificato conteso tra Boemia e Polonia, poi trasformato in castello dei Piast e in roccaforte rinascimentale asburgica. Dopo la conquista della Slesia da parte della Prussia nel 1742, re Federico II il Grande ordinò una trasformazione colossale su progetto dell’ingegnere militare Gerhard Cornelius von Walrave, radendo al suolo le strutture precedenti per costruire una moderna fortezza bastionata di prim’ordine. Assediata dalle truppe napoleoniche nel 1807 e usata in seguito come prigione militare — persino durante la Seconda guerra mondiale per ufficiali alleati e prigionieri di varia nazionalità —, la fortezza fu smilitarizzata nel secondo dopoguerra divenendo museo storico cittadino dal 1960.',
      artAndArchitecture:
        'Fortezza bastionata di scuola prussiana settecentesca (sistema alla Vauban-Walrave) articolata su più ordini di bastioni, grande piazza d’armi centrale e rete di gallerie sotterranee di contromina.',
      visitExperience:
        'Visita dinamica e suggestiva divisa tra la parte alta panoramica (casematte, cortili e cannoni storici) e l’itinerario avventuroso nei cunicoli sotterranei.'
    },
    highlights: [
      {
        title: 'Labirinto delle gallerie controminarie sotterranee',
        detail:
          'Oltre quaranta chilometri di tunnel furono scavati attorno ai bastioni prussiani; circa un chilometro è oggi illuminato e visitabile con guida attraverso corridoi bassi e camere di ascolto sotterranee.'
      },
      {
        title: 'Terrazza superiore sul Donjon e bastioni panoramici',
        detail:
          'Dall’alto del Grande Bastione e della sommità del Donjon la vista abbraccia tutta la città vecchia di Kłodzko, i Monti Bardi, i Monti Bystrzyckie e fino al massiccio dello Śnieżnik.'
      },
      {
        title: 'Casematte, polveriere e rievocazioni militari',
        detail:
          'Le volte in mattoni delle casematte ospitano mostre sulle tecniche d’assedio del XVIII secolo, uniformi d’epoca prussiana e una sezione sulla detenzione storica nel complesso.'
      }
    ],
    practical: {
      recommendedTime: '2–2,5 ore per la visita della parte superiore e delle gallerie sotterranee',
      locationAndAccess: 'Via Grodzisko 1, accessibile a piedi in salita in circa dieci minuti dalla Piazza del Mercato di Kłodzko o dal parcheggio presso Ulica Czeska.',
      publicTransport: 'Stazione ferroviaria Kłodzko Miasto a circa 15 minuti a piedi attraverso il centro storico.',
      openingHoursNote: 'Aperta tutto l’anno con orari più estesi da aprile a ottobre; ingressi ai sotterranei guidati a orari prestabiliti. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti distinti o combinati per la parte alta della fortezza e per il percorso nelle gallerie sotterranee. Verificare sul sito ufficiale.',
      officialSite: 'https://www.twierdza.klodzko.pl',
      accessibility: 'I grandi cortili superiori sono parzialmente accessibili su rampe lastricate, mentre i cunicoli sotterranei sono stretti, bassi e dotati di gradini non adatti a carrozzine o claustrofobici.',
      tips: 'Portare una giacca anche in estate perché nelle gallerie sotterranee la temperatura resta intorno ai 10–12 gradi, e arrivare con buon anticipo per gli orari delle visite nei tunnel.',
      practicalSummary:
        'La Fortezza di Kłodzko apre tutto l’anno con fasce stagionali estive e invernali; la visita nei tunnel sotterranei avviene esclusivamente in gruppi guidati. Tariffe combinate e orari aggiornati vanno verificati sul sito ufficiale. Solo la sezione esterna superiore è parzialmente accessibile alle sedie a rotelle.'
    },
    curiosities: [
      'Durante le riprese della celebre serie televisiva polacca "Czterej pancerni i pies" (I quattro carristi e un cane), alcune scene finali della guerra furono girate tra i bastioni di Kłodzko.',
      'Le gallerie di contromina venivano scavate talvolta così strette da costringere i genieri prussiani ad avanzare strisciando per ascoltare i colpi di piccone degli assedianti.'
    ],
    nearbyPlaceIds: ['klodzk-piazza-del-mercato', 'klodzk-ponte-di-san-giovanni', 'klodzk-percorso-sotterraneo']
  },
  {
    id: 'klodzk-ponte-di-san-giovanni',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Ponte di San Giovanni',
    namePl: 'Most św. Jana',
    zone: 'Kłodzko e Monti Stołowe',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.4393,
    lon: 16.6531,
    description: {
      presentation:
        'Sospeso sopra il braccio del canale Młynówka — che separa l’Isola della Sabbia (Wyspa Piasek) dal nucleo murato della città vecchia di Kłodzko —, il Ponte gotico di San Giovanni (Most św. Jana) è giustamente celebrato come la "piccola Praga" della Bassa Slesia. Lungo poco più di cinquantadue metri e impostato su quattro slanciate arcate in pietra arenaria con robusti rostri frangiflutti a punta triangolare, il ponte colpisce soprattutto per le sei sculture barocche che ne coronano i parapetti su entrambi i lati. Tra queste spiccano la statua di San Giovanni Nepomuceno, protettore dai pericoli delle acque e dei ponti, la Pietà con gli angeli, la Trinità con l’Incoronazione della Vergine e San Venceslao patrono di Boemia, a testimonianza dello stretto legame artistico tra la Terra di Kłodzko e l’arte boema. Grazie alla sua posizione fotogenica incorniciata dalle facciate storiche lungo il canale e dalle mura della fortezza sullo sfondo, costituisce il simbolo più amato della città.',
      historicalContext:
        'Eretto tra il 1376 e il 1390 per sostituire un antico attraversamento ligneo lungo la via che collegava il Rynek al convento francescano su Wyspa Piasek, il ponte gotico in arenaria sarebbe stato consolidato secondo la tradizione con malta impastata usando albume d’uovo per resistere alle piene impetuose del fiume. Tra il 1655 e il 1734, in piena epoca barocca boema, le corporazioni artigiane e i nobili locali finanziarono la collocazione delle sei statue religiose lungo le spallette. Sopravvissuto indenne sia alle guerre napoleoniche e mondiali sia alla devastante alluvione del 1997 (che lambì l’impalcato distruggendo però altre passerelle), è stato restaurato con particolare cura negli anni Duemila.',
      artAndArchitecture:
        'Ponte stradale pedonale gotico a quattro luci in conci di arenaria con piloni rostrati e galleria scultorea barocca settecentesca di scuola praghese e slesiana.',
      visitExperience:
        'Passeggiata romantica e suggestiva in qualsiasi momento del giorno, particolarmente scenografica al tramonto e con le illuminazioni serali riflesse sul canale Młynówka.'
    },
    highlights: [
      {
        title: 'Galleria delle sei statue barocche in arenaria',
        detail:
          'I sei gruppi scultorei disposti sulle spallette — San Giovanni Nepomuceno, Santa Edvige o San Venceslao, la Trinità, la Crocifissione e la Pietà — riecheggiano apertamente lo schema del celebre Ponte Carlo di Praga.'
      },
      {
        title: 'Veduta sulla Młynówka e le case sull’Isola della Sabbia',
        detail:
          'Affacciandosi dal parapetto si ammira il canale artificiale della Młynówka costeggiato da vecchi mulini, case medievali e dalla facciata barocca della chiesa francescana sull’isola.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti',
      locationAndAccess: 'Tra Ulica Grottgera e Ulica Armii Krajowej nel centro storico di Kłodzko, a circa cinque minuti a piedi dal Rynek.',
      publicTransport: 'Stazione ferroviaria Kłodzko Miasto a circa dieci minuti a piedi seguendo il canale verso il centro.',
      openingHoursNote: 'Ponte pedonale pubblico aperto 24 ore su 24 tutto l’anno.',
      ticketsNote: 'Accesso gratuito.',
      officialSite: 'https://www.klodzko.pl',
      accessibility: 'Il tracciato del ponte presenta una lieve gobba d’asino pavimentata in lastre e porfido ed è interamente pedonale.',
      tips: 'Scendere lungo i sentieri pedonali sulle rive del canale Młynówka sotto le arcate per fotografare l’insieme del ponte con la Fortezza di Kłodzko sullo sfondo.',
      practicalSummary:
        'Il Ponte di San Giovanni è sempre aperto liberamente al transito pedonale senza alcun biglietto. Il fondo in lastricato di pietra storica è leggermente inclinato al centro ma percorribile anche con passeggini. Per iniziative culturali ed eventi cittadini è utile consultare il sito ufficiale.'
    },
    curiosities: [
      'A causa delle sue dimensioni raccolte e dei gruppi statuari barocchi sul parapetto, i viaggiatori ottocenteschi lo soprannominarono affettuosamente "il piccolo Ponte Carlo" ben prima dell’avvento del turismo moderno.',
      'Durante la terribile piena della Nysa Kłodzka nel luglio 1997, il vecchio ponte gotico resistette alla pressione dell’acqua e dei detriti grazie alla solidità dei suoi rostri medievali, subendo soltanto danni alle pavimentazioni e ai lampioni.'
    ],
    nearbyPlaceIds: ['klodzk-fortezza-di-klodzko', 'klodzk-piazza-del-mercato', 'klodzk-chiesa-dell-assunzione']
  },
  {
    id: 'klodzk-piazza-del-mercato',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Piazza del Mercato',
    namePl: 'Rynek',
    zone: 'Kłodzko e Monti Stołowe',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.4361,
    lon: 16.6503,
    description: {
      presentation:
        'Disposta su un caratteristico pendio collinare ai piedi immediati dei bastioni della fortezza, la Piazza del Mercato di Kłodzko (Plac Bolesława Chrobrego) sorprende per l’armonia della sua forma allungata e per l’effetto scenografico delle facciate che accompagnano la pendenza del terreno. Al centro del quadrilatero si innalza l’elegante Municipio neorinascimentale della fine dell’Ottocento, inglobante tuttavia l’antica torre trecentesca con orologio astronomico e la caratteristica ringhiera barocca, di fronte al quale sgorga la preziosa Fontana con il Leone araldico boemo (Studnia z Lwem) risalente al XVII secolo. Tutto intorno sorgono case patrizie barocche, rococò e ottocentesche dai colori caldi, tra cui spiccano la Casa "Sotto il Cervo" (Pod Jeleniem) e la storica farmacia "Al Cervo d’Oro". L’intero impianto si raccorda verso sud con l’imbocco del Percorso Sotterraneo e con la salita monumentale che conduce alla Chiesa dell’Assunzione e ai viali del centro antico.',
      historicalContext:
        'Il Rynek fu tracciato alla fine del XIII secolo nel quadro dell’urbanizzazione secondo il diritto cittadino sulla sponda sinistra della Nysa Kłodzka, ereditando la funzione mercantile ai piedi della rocca principesca. Dopo numerosi incendi cittadini e le distruzioni della Guerra dei Trent’anni, la piazza assunse nei secoli XVII e XVIII il volto barocco slesiano-boemo ancora leggibile nelle volute dei timpani e negli stucchi. Nel 1886 un grave incendio distrusse la precedente sede municipale settecentesca, portando alla costruzione tra il 1887 e il 1890 dell’attuale palazzo neorinascimentale su progetto di Ewald Berger, con l’inserimento dell’originaria torre gotico-barocca risparmiata dalle fiamme. Negli anni Sessanta le profonde cantine sottostanti al lastricato furono messe in sicurezza aprendo il noto percorso turistico sotterraneo.',
      artAndArchitecture:
        'Piazza urbana in leggera pendenza dominata dal Municipio eclettico-neorinascimentale (con nucleo torrito medievale-rinascimentale), da fontana barocca seicentesca e da schiere continue di case borghesi restaurate.',
      visitExperience:
        'Centro vivace con caffè all’aperto nella bella stagione, perfetto punto di partenza a piedi per collegare in dieci minuti Ponte di San Giovanni, Chiesa dell’Assunzione e Fortezza.'
    },
    highlights: [
      {
        title: 'Municipio neorinascimentale e antica torre civica',
        detail:
          'L’edificio di Ewald Berger del 1890 integra l’alta torre medievale-barocca con la statua del leone boemo e una scala esterna ornamentale che fungeva un tempo da tribuna pubblica cittadina.'
      },
      {
        title: 'Fontana del Leone e Colonna Mariana (1680)',
        detail:
          'Davanti al fronte municipale sorge la vasca in pietra del 1700 sormontata dal leone a doppia coda coronato; sul lato sud della piazza si eleva invece la colonna votiva barocca della Vergine, eretta dopo una pestilenza del XVII secolo.'
      },
      {
        title: 'Case patrizie e antica Farmacia Pod Jeleniem',
        detail:
          'La storica casa d’angolo al numero 5 conserva il rilievo dorato del cervo simbolo della tradizione farmaceutica locale ed eleganti infissi storici.'
      }
    ],
    practical: {
      recommendedTime: '40 minuti – 1 ora',
      locationAndAccess: 'Plac Bolesława Chrobrego, cuore storico di Kłodzko a cinque minuti dal Ponte di San Giovanni.',
      publicTransport: 'Stazioni Kłodzko Miasto (12 min a piedi) e autobus regionali presso la stazione PKS sul lato sud-est della città vecchia.',
      openingHoursNote: 'Spazio pubblico accessibile a tutte le ore tutto l’anno.',
      ticketsNote: 'Visita alla piazza interamente gratuita.',
      officialSite: 'https://www.klodzko.pl',
      accessibility: 'Il centro storico è pavimentato in porfido e ha una pendenza moderata ma continua salendo verso la fortezza.',
      tips: 'Osservare attentamente i portali scolpiti delle case sul lato occidentale prima di imboccare la scalinata verso la Chiesa parrocchiale dell’Assunzione.',
      practicalSummary:
        'La Piazza del Mercato di Kłodzko è aperta liberamente tutto l’anno 24 ore su 24 senza biglietto. Le pavimentazioni storiche e la pendenza naturale del colle richiedono qualche attenzione per le sedie a rotelle non motorizzate. Per il calendario degli eventi, fiere e orari degli uffici turistici in piazza verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il leone con la coda biforcuta visibile sullo stemma, sul municipio e sulla fontana testimonia per secoli l’appartenenza storica della Contea di Kłodzko alla Corona di Boemia prima dell’annessione prussiana del 1742.',
      'Sotto molti palazzi affacciati sul Rynek correvano cantine su tre livelli scavate tra XIV e XVII secolo per conservare birra e merci al riparo da incendi e guerre.'
    ],
    nearbyPlaceIds: ['klodzk-percorso-sotterraneo', 'klodzk-chiesa-dell-assunzione', 'klodzk-fortezza-di-klodzko']
  },
  {
    id: 'klodzk-chiesa-dell-assunzione',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Chiesa dell’Assunzione',
    namePl: 'Kościół Wniebowzięcia NMP',
    zone: 'Kłodzko e Monti Stołowe',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 50.4375,
    lon: 16.6528,
    description: {
      presentation:
        'Affacciata su Plac Kościelny a pochi metri a sud della Piazza del Mercato e dell’antico collegio gesuitico, la Chiesa dell’Assunzione della Beata Vergine Maria è uno dei gioielli del gotico slesiano-boemo di tutta la Bassa Slesia. Realizzata in solida pietra arenaria bionda a vista, la basilica colpisce per l’imponenza della navata centrale rialzata rispetto alle laterali, per i massicci contrafforti a gradoni e per le due torri asimmetriche sul lato occidentale (la Torre Bianca e la Torre Nera). Varcata la soglia, l’aula sorprende per l’eccezionale ricchezza dell’arredo scultoreo barocco realizzato dai grandi maestri boemi tra Sei e Settecento: volte reticolari gotiche avvolgono un interno maestoso in cui brillano la spettacolare mostra dell’altare maggiore con l’Assunzione, il celeberrimo pulpito scolpito da Michael Klahr e l’antica immagine lignea medievale della "Madonna con il Lucherino" (Madonna z Czyżykiem), opera trecentesca di straordinaria dolcezza.',
      historicalContext:
        'La costruzione della grande chiesa parrocchiale iniziò attorno al 1344 su un terreno donato dall’arcivescovo di Praga Arnošt di Pardubice — nato o cresciuto proprio a Kłodzko e sepolto qui nel 1364 davanti al presbiterio —, protraendosi per oltre centocinquanta anni fino alla fine del Quattrocento sotto la direzione di maestri lapicidi praghesi della cerchia di Peter Parler. Nel 1624 il complesso fu affidato ai Gesuiti, che vi fondarono un prestigioso collegio frequentato tra gli altri da Bohuslav Balbín e trasformarono l’arredo interno in un teatro barocco di rara armonia grazie all’opera dello scultore locale Michael Klahr il Vecchio e dei pittori Johann Christoph Liška e Karl Dankwart. Rimasta miracolosamente intatta nei secoli, conserva oggi uno dei complessi storici sacri più integri dell’intera regione.',
      artAndArchitecture:
        'Basilica gotica boema del XIV–XV secolo in arenaria lavorata a faccia vista con volte a rete nell’aula centrale, rivestita all’interno da un sontuoso programma decorativo gesuitico barocco.',
      visitExperience:
        'Interno solenne e ricchissimo di dettagli artistici da esplorare con calma; il silenzio della cappella laterale di San Giacomo ospita spesso visitatori in ammirazione davanti al cenotafio dell’arcivescovo Arnošt.'
    },
    highlights: [
      {
        title: 'Pulpito barocco di Michael Klahr e altare maggiore',
        detail:
          'Scolpito tra il 1717 e il 1720 da Michael Klahr il Vecchio, il pulpito in legno intagliato e dorato è tra i vertici del barocco slesiano-boemo, con i Padri della Chiesa, allegorie e ricco baldacchino. Anche la mostra dell’altare maggiore (1727) porta la firma della bottega di Christoph Tausch e Klahr.'
      },
      {
        title: 'Madonna con il Lucherino e Tomba di Arnošt di Pardubice',
        detail:
          'Nella cappella settentrionale è venerata la celebre scultura gotica lignea del 1360 circa raffigurante Maria e il Bambino che tiene un uccellino (simbolo della Passione). Davanti al coro si trova il monumento funebre neogotico e l’antica lastra in marmo rosso del primo arcivescovo di Praga.'
      },
      {
        title: 'Armonia delle volte gotiche e organo monumentale',
        detail:
          'Le nervature stellate quattrocentesche si intrecciano sopra lo spazio illuminato dai grandi finestroni ogivali, mentre la cassa barocca del grande organo domina la controfacciata.'
      }
    ],
    practical: {
      recommendedTime: '40–50 minuti',
      locationAndAccess: 'Plac Kościelny 9, due minuti a piedi a sud-est della Piazza del Mercato di Kłodzko.',
      publicTransport: 'Stazione Kłodzko Miasto a circa dieci minuti a piedi.',
      openingHoursNote: 'Aperta quotidianamente dalla mattina al tardo pomeriggio; l’esplorazione artistica delle navate non è consentita durante le celebrazioni liturgiche. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla chiesa (piccolo contributo richiesto talvolta solo in caso di aperture guidate del tesoro o visite parrocchiali organizzate).',
      officialSite: 'https://kolegiata.klodzko.pl',
      accessibility: 'Accesso agevolato lungo la navata con gradini ridotti all’ingresso principale; interno spazioso e ben illuminato.',
      tips: 'Non mancare di entrare nella cappella laterale sul lato sinistro per ammirare da vicino il gotico intimo della Madonna con il Lucherino e i vicini edifici dell’antico Collegio dei Gesuiti.',
      practicalSummary:
        'La Chiesa dell’Assunzione è aperta ogni giorno con ingresso libero, evitando tuttavia di girare tra i banchi durante la messa. La posizione centrale consente di raggiungerla a piedi dal Rynek in pochi passi. Gli orari delle funzioni e di eventuali visite guidate alle cripte o organi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'L’arcivescovo Arnošt di Pardubice amava profondamente la città in cui aveva studiato e chiesto esplicitamente di essere sepolto qui; la leggenda racconta che ancora ragazzo ebbe in questa chiesa una visione mistica della Vergine.',
      'Il grande scultore barocco Michael Klahr visse ed ebbe bottega a Kłodzko proprio vicino alla chiesa, diventando il maggiore artista locale del Settecento.'
    ],
    nearbyPlaceIds: ['klodzk-piazza-del-mercato', 'klodzk-ponte-di-san-giovanni', 'klodzk-museo-della-terra-di-klodzko']
  },
  {
    id: 'klodzk-percorso-sotterraneo',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Percorso sotterraneo',
    namePl: 'Podziemna Trasa Turystyczna',
    zone: 'Kłodzko e Monti Stołowe',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 50.4375,
    lon: 16.6528,
    description: {
      presentation:
        'Sotto le vecchie case borghesi del centro storico di Kłodzko, tra via Zawiszy Czarnego e le pendici immediatamente sotto i bastioni della fortezza, si snoda un suggestivo labirinto sotterraneo lungo circa settecento metri denominato Percorso Turistico Sotterraneo del Millennio (Podziemna Trasa Turystyczna). Questo articolato sistema di cantine a volta in mattoni e roccia su tre livelli sovrapposti racconta in chiave immersiva la vita quotidiana medievale e moderna della città: antiche taverne ricostruite con botti di birra di Kłodzko, forni di panificatori, botteghe di mercanti, archivi cittadini e perfino una piccola camera delle torture giudiziarie di età moderna. L’allestimento multimediale accompagna il visitatore con suoni ambientali di mercato, voci registrate d’epoca e luci soffuse lungo corridoi talvolta così profondi da toccare i quindici metri sotto il livello stradale, collegando in modo sorprendente il centro civico alla collina fortificata.',
      historicalContext:
        'Le cantine sotterranee furono scavate dai cittadini di Kłodzko tra il XIII e il XVII secolo per immagazzinare merci deperibili, vino ungherese, tessuti e soprattutto botti di pregiata birra cittadina al riparo dagli incendi e come rifugio durante gli assedi della Guerra dei Trent’anni. Col tempo i locali abbandonati e le infiltrazioni d’acqua provocarono negli anni Cinquanta del Novecento pericolosi cedimenti e crolli sotto gli edifici della città vecchia. Tra il 1966 e il 1976 gli specialisti minerari di Wałbrzych e dell’Accademia Mineraria di Cracovia (AGH) consolidarono le volte, collegando le antiche cantine in un unico percorso aperto al pubblico nel 1976 in occasione del millenario della città.',
      artAndArchitecture:
        'Rete storica di cantine mercantili e passaggi sotterranei in laterizio, pietra e roccia arenaria su tre livelli di profondità con allestimento museografico tematico.',
      visitExperience:
        'Passeggiata suggestiva e fresca (temperatura costante intorno ai 10 °C), molto adatta anche alle famiglie e alle giornate calde o piovose.'
    },
    highlights: [
      {
        title: 'Antica taverna, birreria e magazzini medievali',
        detail:
          'Le prime sale voltate ricostruiscono i depositi commerciali in cui maturava la famosa birra locale e mostrano scene animate dei mercanti che trattavano merci lungo la via fra Praga e Breslavia.'
      },
      {
        title: 'Sala della Giustizia e strumenti giudiziari',
        detail:
          'Una camera laterale illustra i rigidi codici penali urbani del Cinque-Seicento attraverso riproduzioni storiche degli strumenti di interrogatorio e della figura del boia cittadino.'
      },
      {
        title: 'Collegamento verso i piedi della Fortezza',
        detail:
          'Il percorso risale progressivamente verso Ulica Czeska proprio sotto gli spalti esterni della Fortezza di Kłodzko, facilitando l’abbinamento consecutivo dei due siti.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti circa',
      locationAndAccess: 'Ingresso principale da Ulica Zawiszy Czarnego 1 (a due minuti a nord del Rynek) con uscita presso Ulica Czeska vicino all’accesso alla Fortezza.',
      publicTransport: 'Stazione Kłodzko Miasto a circa 12 minuti a piedi.',
      openingHoursNote: 'Aperto solitamente tutto l’anno (con orari ridotti o giorno di chiusura settimanale nella bassa stagione invernale). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso a tariffa contenuta con riduzioni per studenti, ragazzi e famiglie. Verificare sul sito ufficiale.',
      officialSite: 'https://www.podziemia.klodzko.pl',
      accessibility: 'Il tracciato presenta frequenti scale in discesa e salita fra i livelli storici ed è pertanto non accessibile a carrozzine o passeggini.',
      tips: 'Portare un maglione leggero in estate per l’umidità fresca delle cantine e approfittare dell’uscita in cima per salire direttamente alla Fortezza.',
      practicalSummary:
        'Il Percorso Sotterraneo di Kłodzko apre tutto l’anno con fasce stagionali leggermente più brevi in autunno e inverno. Il biglietto va acquistato in loco o secondo disponibilità e il percorso, caratterizzato da scale e pavimenti talvolta umidi, non è agibile in sedia a rotelle. Orari precisi ed eventuali giorni di chiusura invernali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il pavimento reale sopra alcune parti di queste gallerie crollò parzialmente negli anni Cinquanta facendo temere per la stabilità dell’intero centro storico, rendendo necessaria una vasta opera di ingegneria mineraria per salvarlo.',
      'Durante il percorso si incrocia il modello della figura simbolica della "Città Vecchia" e persino alcuni ratti in bronzo o legno ricordati dalle vecchie cronache cittadine.'
    ],
    nearbyPlaceIds: ['klodzk-fortezza-di-klodzko', 'klodzk-piazza-del-mercato', 'klodzk-museo-della-terra-di-klodzko']
  },
  {
    id: 'klodzk-museo-della-terra-di-klodzko',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Museo della Terra di Kłodzko',
    namePl: 'Muzeum Ziemi Kłodzkiej',
    zone: 'Kłodzko e Monti Stołowe',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 50.4381,
    lon: 16.6511,
    description: {
      presentation:
        'Ospitato nell’elegante palazzo barocco dell’antico convitto gesuitico su Ulica Łukasiewicza, a due passi dalla Chiesa dell’Assunzione e dalla Piazza del Mercato, il Museo della Terra di Kłodzko (Muzeum Ziemi Kłodzkiej) custodisce la memoria culturale, artistica ed economica dell’intera conca montana. L’edificio settecentesco stupisce già dall’ingresso grazie al grande salone barocco di rappresentanza (Sala Popiersi) decorato da vivaci stucchi policromi e affreschi allegorici. Le collezioni permanenti si distinguono soprattutto per la straordinaria raccolta di vetro artistico contemporaneo polacco e di cristalleria storica slesiana dei secoli XVIII–XX, fiore all’occhiello dell’artigianato della valle fin dal Rinascimento. Completano l’itinerario la ricca collezione di orologi a pendolo e da tasca slesiani, le vedute storiche della città tra incisioni e dipinti romantici e le mostre sull’evoluzione multiculturale della Contea di Kłodzko attraverso i secoli.',
      historicalContext:
        'Il palazzo fu eretto tra il 1664 e il 1690 come convitto destinato agli allievi nobili del collegio dei Gesuiti di Kłodzko su progetto del capomastro italiano Andrea Carove e successivamente ampliato in forme barocche su disegno di Carlo Lurago o della sua cerchia. Dopo la soppressione dell’ordine nel 1773 l’immobile servì da scuola e sede amministrativa prussiana. Nel 1963 vi fu fondato l’attuale museo regionale, che a partire dagli anni Settanta costruì con lungimiranza una delle maggiori collezioni pubbliche polacche dedicate all’arte del vetro contemporaneo e alla memoria della città-fortezza.',
      artAndArchitecture:
        'Edificio barocco tardo-seicentesco a due piani con cortile porticato, pregevole scalone monumentale e grande aula affrescata con motivi mitologici e stemmi gesuitici.',
      visitExperience:
        'Visita raffinata e tranquilla, ideale per scoprire l’arte vetraria della Slesia e ammirare le splendide vedute storiche della fortezza di Kłodzko prima o dopo il giro cittadino.'
    },
    highlights: [
      {
        title: 'Collezione di vetro artistico contemporaneo e storico',
        detail:
          'Oltre alle preziose coppe incise delle storiche vetrerie dei Monti Bystrzyckie e Stołowe, ampie sale espongono sculture e vasi moderni dei maggiori maestri vetrai della scuola di Breslavia dal dopoguerra a oggi.'
      },
      {
        title: 'Orologi slesiani dell’Ottocento e vedute della valle',
        detail:
          'Una sala silenziosa batte al ritmo di decine di orologi a colonna e regolatori della celebre tradizione orologiaia della vicina Świebodzice e di Kłodzko, accanto a dipinti romantici dei Sudeti.'
      },
      {
        title: 'Salone Barocco dell’ex Convitto Gesuitico',
        detail:
          'La grande sala superiore conserva ancora la ricca volta stuccata del XVII secolo ed è spesso utilizzata per concerti da camera e conferenze storiche.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa',
      locationAndAccess: 'Via Ignacego Łukasiewicza 4, nel cuore storico di Kłodzko a due minuti dal Rynek verso la chiesa parrocchiale.',
      publicTransport: 'Stazione ferroviaria Kłodzko Miasto a circa 10–12 minuti a piedi.',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica; chiuso il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto economico con riduzioni e giornata settimanale gratuita per le collezioni permanenti. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.klodzko.pl',
      accessibility: 'Il piano terra è facilmente agibile, mentre il salone barocco superiore richiede l’uso dello scalone storico.',
      tips: 'Osservare il cortile interno porticato dell’ex convitto e cercare nelle mappe storiche le trasformazioni della città prima e dopo le mura federiciane.',
      practicalSummary:
        'Il Museo della Terra di Kłodzko apre normalmente dal martedì alla domenica con chiusura il lunedì. Tariffe, giornata ad ingresso libero e orari delle festività vanno verificati sul sito ufficiale. L’accesso ai livelli superiori passa per lo scalone barocco dell’antico edificio gesuitico.'
    },
    curiosities: [
      'Il museo custodisce una rarissima collezione di vecchi giochi da tavolo, oggetti quotidiani e documenti di frontiera della Kłodzko prebellica e del periodo di transizione post-1945.',
      'I capomastri di origine lombardo-ticinese Carlo Lurago e Andrea Carove lasciarono un’impronta italianizzante duratura sull’architettura sacra e scolastica della città.'
    ],
    nearbyPlaceIds: ['klodzk-chiesa-dell-assunzione', 'klodzk-piazza-del-mercato', 'klodzk-ponte-di-san-giovanni']
  },
  {
    id: 'klodzk-monti-stolowe',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Monti Stołowe',
    namePl: 'Góry Stołowe',
    zone: 'Kłodzko e Monti Stołowe',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.4817,
    lon: 16.3347,
    description: {
      presentation:
        'Sul lato occidentale della conca di Kłodzko, a cavallo con la Boemia, si innalzano gli inconfondibili Monti Stołowe ("Monti Tavola", Góry Stołowe): uno dei pochissimi esempi in tutta Europa di montagne strutturali a tavolato orizzontale. A differenza delle catene piegate e aguzze, qui spessi banchi di arenaria cretacea deposti sul fondo di un antico mare novanta milioni di anni fa si trovano perfettamente piatti e sovrapposti, terminando con imponenti falesie verticali simili a mura di fortezza. L’erosione selettiva dell’acqua, del vento e del gelo ha intagliato questi tavolati calcareo-arenacei creando spettacolari "città di roccia": labirinti di stretti corridoi di pietra, funghi litici monumentali (Skalne Grzyby), ponti naturali e torri scolpite chiamate Błędne Skały e Szczeliniec Wielki. I sentieri ombrosi attraversano boschi misti di abeti e faggi, sorprendendo il visitatore a ogni curva con passaggi così angusti da dover procedere di fianco sotto volte rocciose sospese.',
      historicalContext:
        'Sollevati in blocco circa trenta milioni di anni fa durante l’orogenesi alpina senza subire piegamenti interni, i banchi di arenaria quarzosa rimasero orizzontali mentre i fiumi incidevano profondi solchi lungo le fratture tettoniche. Fino alla fine del Settecento i labirinti rocciosi superiori erano considerati quasi inaccessibili e temuti dagli abitanti come dimore di spiriti; nel 1790 il futuro re di Prussia Federico Guglielmo III e lo scrittore Johann Wolfgang von Goethe visitarono le rocce sommitali aprendo l’era della scoperta turistica della regione. Nel XIX secolo i primi albergatori e le autorità forestali di Kudowa e Radków aprirono gradini nella roccia e sentieri segnalati; dal 1993 il cuore della catena è protetto come parco nazionale polacco.',
      artAndArchitecture:
        'Architettura geologica naturale a strati orizzontali di arenaria cretacea con canyon miniaturizzati, fenditure tettoniche (szczeliny), funghi litici e pareti a strapiombo.',
      visitExperience:
        'Scenario fiabesco unico in Polonia, facilmente esplorabile tramite decine di chilometri di itinerari escursionistici ad anello tra Radków, Karłów e Kudowa-Zdrój.'
    },
    highlights: [
      {
        title: 'Labirinto roccioso di Błędne Skały ("Rocce Erranti")',
        detail:
          'A 852 metri sul margine occidentale del massiccio si snoda un dedalo fiabesco di fessure strette talvolta appena cinquanta centimetri, archi naturali e corridoi ombrosi sotto enormi lastroni piatti di arenaria. Il luogo ha ospitato celebri riprese cinematografiche.'
      },
      {
        title: 'Funghi di Roccia (Skalne Grzyby) e Radkowskie Skały',
        detail:
          'Nel settore orientale del tavolato, pilastri rocciosi alti oltre dieci metri esibiscono forme a fungo o a clava prodotte dalla diversa resistenza degli strati di arenaria all’azione del vento.'
      },
      {
        title: 'Strada delle Cento Curve (Szosa Stu Zakrętów)',
        detail:
          'La spettacolare strada panoramica costruita nell’Ottocento tra Radków e Kudowa-Zdrój serpeggia fra pareti verticali e boschi offrendo un comodo accesso al cuore del massiccio a Karłów.'
      }
    ],
    practical: {
      recommendedTime: 'Da mezza giornata a un intero fine settimana per combinare Szczeliniec Wielki, Błędne Skały e i Funghi di Roccia',
      locationAndAccess: 'Area compresa tra Radków, Karłów e Kudowa-Zdrój circa 35 km a ovest di Kłodzko lungo la Szosa Stu Zakrętów (provinciale 387).',
      publicTransport: 'Autobus locali da Kłodzko o Polanica-Zdrój fino a Karłów e Kudowa-Zdrój; collegamenti più frequenti nei mesi estivi.',
      openingHoursNote: 'La maggior parte dei sentieri è aperta tutto l’anno (alcuni percorsi a senso unico come Błędne Skały sono regolati a traffico orario in alta stagione e possono chiudere in inverno con ghiaccio). Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso alle aree principali di Szczeliniec Wielki e Błędne Skały prevede biglietto d’ingresso (a fascia oraria in estate); molti sentieri esterni nel massiccio restano gratuiti. Verificare sul sito ufficiale.',
      officialSite: 'https://pngs.gov.pl',
      accessibility: 'I sentieri più famosi tra i labirinti rocciosi presentano fessure anguste, gradini in pietra irregolari e passaggi bassi inadatti a carrozzine.',
      tips: 'In estate acquistare online il biglietto con fascia oraria per Błędne Skały e arrivare presto al mattino per evitare il traffico alternato sulla strada di accesso e la folla nelle fessure.',
      practicalSummary:
        'I Monti Stołowe sono visitabili tutto l’anno lungo i sentieri segnalati, mentre i due grandi labirinti attrezzati di Szczeliniec e Błędne Skały richiedono un biglietto d’ingresso stagionale e spesso la prenotazione oraria nei mesi estivi. In inverno alcuni tratti in pietra diventano ghiacciati e vengono chiusi per sicurezza. Orari e regole stradali d’accesso vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Tra le gole strette e muschiose di Błędne Skały furono girate numerose sequenze del film "Le cronache di Narnia: Il principe Caspian" e della storica serie polacca "Il grande viaggio di Bolek e Lolek".',
      'Le forme bizzarre di molte rocce hanno ricevuto nomi popolari pittoreschi come "La Poltrona del Nonno", "Il Cammello", "La Scimmia" e "La Nave".'
    ],
    nearbyPlaceIds: ['klodzk-szczeliniec-wielki', 'klodzk-parco-nazionale-dei-monti-stolowe', 'terme-kudowa-cappella-delle-ossa']
  },
  {
    id: 'klodzk-szczeliniec-wielki',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Szczeliniec Wielki',
    namePl: 'Szczeliniec Wielki',
    zone: 'Radków',
    type: 'monumento',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.4858,
    lon: 16.3392,
    description: {
      presentation:
        'Con i suoi 922 metri di quota, Szczeliniec Wielki è il tetto naturale dei Monti Stołowe e una delle vette più originali di tutta la Polonia. Visto dal paese di Karłów sembra una gigantesca fortezza naturale dalle mura verticali di arenaria bionda lunghe centinaia di metri, raggiungibile risalendo una spettacolare scalinata storica composta da oltre seicento sessantacinque gradini di pietra immersi tra i faggi e i pini. Una volta guadagnato l’altopiano sommitale, il visitatore entra in una straordinaria "città di pietra" a cielo aperto: un percorso circolare a senso unico si insinua dentro profonde crepe tettoniche (tra cui l’oscura e fresca gola di Piekiełko, "Piccolo Inferno", dove la neve talvolta resiste fino a giugno), sfiora rocce dalle sagome animalesche e sfocia su ampie terrazze naturali affacciate a strapiombo su tutto il versante dei Sudeti fino ai Monti dei Giganti e al massiccio dello Śnieżnik.',
      historicalContext:
        'Considerata inaccessibile fino alla fine del Settecento, la spianata sommitale fu aperta al pubblico nel 1790 dallo scultore e guida locale Franz Pabel di Karłów, riconosciuto poi come prima guida alpina ufficiale della Prussia dal re Federico Guglielmo III. Fu proprio Pabel a progettare e far costruire in blocchi d’arenaria l’ardita scalinata di accesso e i primi belvedere, guidando personalità celebri tra cui Johann Wolfgang von Goethe nel 1790 e il futuro presidente statunitense John Quincy Adams nel 1800. Sull’orlo settentrionale della cima sorse nel 1846 l’attuale rifugio alpino in stile svizzero-sudetico (Schronisko na Szczelińcu), ancora oggi raggiungibile soltanto a piedi.',
      artAndArchitecture:
        'Tavolato sommitale di arenaria cretacea con scalinata monumentale storica di 665 gradini, fessure tettoniche profonde fino a 20 metri e storico rifugio montano ottocentesco.',
      visitExperience:
        'Itinerario escursionistico indimenticabile di circa 1,5–2 ore ad anello da Karłów, con viste vertiginose dalle terrazze e freschi passaggi fra le rupi.'
    },
    highlights: [
      {
        title: 'La scalinata dei 665 gradini di Franz Pabel',
        detail:
          'Progettata tra la fine del Settecento e l’inizio dell’Ottocento, la scalinata risale il pendio tra grandi blocchi muschiosi conducendo comodamente fino alla terrazza del rifugio.'
      },
      {
        title: 'Gola di Piekiełko e "Poltrona del Nonno" (Fotel Pradziada)',
        detail:
          'Nel percorso attrezzato a senso unico in cima ci si cala nella stretta fenditura ombrosa di Piekiełko e si sale al punto più alto assoluto del massiccio su grandi lastroni sovrapposti.'
      },
      {
        title: 'Rifugio na Szczelińcu e Terrazze Meridionali',
        detail:
          'Dalla veranda in legno del rifugio storico dell’Ottocento — l’unico dei Sudeti senza strada carrabile — si domina la valle di Karłów e le lontane catene boeme e slesiane.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2,5 ore andata e ritorno dal centro di Karłów',
      locationAndAccess: 'Partenza da Karłów (frazione di Radków) a metà strada lungo la Szosa Stu Zakrętów tra Radków e Kudowa-Zdrój.',
      publicTransport: 'Autobus regionali da Kłodzko o Kudowa-Zdrój fino alla fermata di Karłów (più frequenti nei mesi estivi).',
      openingHoursNote: 'Il percorso nel labirinto sommitale segue orari diurni con regolazione a fascia oraria in estate; in inverno è percorribile con cautela (talvolta solo con ramponcini o con tratti chiusi per ghiaccio). Verificare sul sito ufficiale.',
      ticketsNote: 'Richiesto biglietto d’ingresso al percorso turistico sommitale del Parco nazionale da aprile a ottobre/novembre; ingresso di norma gratuito fuori stagione senza biglietteria presidiata. Verificare sul sito ufficiale.',
      officialSite: 'https://pngs.gov.pl',
      accessibility: 'Centinaia di gradini ripidi, passerelle metalliche e strettoie rocciose escludono l’accesso a passeggini e sedie a rotelle.',
      tips: 'Acquistare il biglietto con orario prenotato online in luglio e agosto e portare calzature antiscivolo con buona suola anche d’estate perché dentro le gole l’arenaria resta umida.',
      practicalSummary:
        'Il percorso di Szczeliniec Wielki è aperto tutto l’anno, con accesso a biglietto e fasce orarie controllate dalla primavera all’autunno e possibilità di riduzioni o chiusure parziali invernali per ghiaccio. L’ascesa sui gradini storici non è adatta a passeggini o persone con disabilità motoria. Prenotazioni e orari stagionali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Franz Pabel ricevette nel 1813 dal re prussiano il brevetto ufficiale di "Ispettore reale delle Rocce", uno dei primissimi riconoscimenti professionali per una guida alpina in Europa.',
      'Sul fondo della spaccatura di Piekiełko il sole non penetra quasi mai, creando un microclima freddo capace di conservare cumuli di neve compressa fin dentro l’estate.'
    ],
    nearbyPlaceIds: ['klodzk-monti-stolowe', 'klodzk-parco-nazionale-dei-monti-stolowe', 'terme-kudowa-cappella-delle-ossa']
  },
  {
    id: 'klodzk-parco-nazionale-dei-monti-stolowe',
    cityId: 'klodzko-stolowe',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Parco nazionale dei Monti Stołowe',
    namePl: 'Park Narodowy Gór Stołowych',
    zone: 'Kłodzko e Monti Stołowe',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.4817,
    lon: 16.3347,
    description: {
      presentation:
        'Istituito nel settembre 1993 a protezione di oltre seimila e trecento ettari lungo il confine boemo, il Parco nazionale dei Monti Stołowe (Park Narodowy Gór Stołowych) è l’unico parco nazionale della Polonia dedicato principalmente alla salvaguardia delle formazioni geologiche a tavolato di arenaria. Sebbene celebri soprattutto le spettacolari "città rocciose" di Szczeliniec Wielki e Błędne Skały, l’area protetta custodisce un patrimonio ecologico ben più ampio: estese foreste miste montane, torbiere alte di grande interesse come la Wielkie Torfowisko Batorowskie, praterie fiorite ricche di orchidee selvatiche e decine di specie faunistiche rare fra cui il ghiro, il muflone, l’astore e il picchio nero. Un’eccellente rete di sentieri escursionistici e ciclabili segnalati, integrata dal moderno centro didattico di Kudowa-Zdrój e dalle passerelle naturali attrezzate vicino a Karłów, consente di scoprire tanto i canyon di pietra quanto i silenziosi boschi e le vedute verso la vicina Boemia.',
      historicalContext:
        'Prima della creazione del parco nazionale negli anni Novanta, la tutela di queste montagne risaliva già agli anni Cinquanta con l’istituzione delle prime riserve naturali su Szczeliniec Wielki (1957), su Błędne Skały (1957) e sulla Grande Torbiera di Batorów (1958), poi riunite nel 1981 nel Parco Paesaggistico dei Monti Stołowe. Il 16 settembre 1993 fu promulgato ufficialmente il Parco Nazionale polacco, che oggi collabora strettamente con l’area naturale protetta ceca adiacente di Broumovsko (famosa per le rupi di Adršpach e Teplice) per la tutela congiunta dell’ecosistema roccioso e delle acque sotterranee dei Sudeti centrali.',
      artAndArchitecture:
        'Riserva naturale e geologica suddivisa tra falesie tabulari di arenaria cretacea, torbiere di montagna e moderne strutture didattiche ecologiche a Kudowa-Zdrój e Karłów.',
      visitExperience:
        'Ampia gamma di itinerari adatti a tutte le gambe: dai sentieri semplici in foresta e sulle passerelle delle torbiere fino ai lunghi giri panoramici fra tutte le principali formazioni rocciose.'
    },
    highlights: [
      {
        title: 'Centro Educativo del Parco a Kudowa-Zdrój (Ekocentrum)',
        detail:
          'Situato in via Słoneczna 31 a Kudowa-Zdrój, il moderno spazio museale racconta attraverso modelli geologici tridimensionali, proiezioni e giochi interattivi come il mare cretaceo abbia dato origine ai Monti Tavola.'
      },
      {
        title: 'Sentieri delle Torbiere e Parco di Nikiszów / Białe Skały',
        detail:
          'Oltre alle mete più affollate, l’altopiano di Białe Skały e i sentieri intorno a Batorów offrono spettacolari bastioni di arenaria bianca in mezzo a boschi silenziosi e quasi deserti.'
      },
      {
        title: 'Percorsi tematici per famiglie e ciclisti',
        detail:
          'Numerose piste forestali battute collegano Karłów, Radków e Polanica-Zdrój con pannelli naturalistici dedicati alla fauna notturna, ai licheni e alla rigenerazione dei boschi.'
      }
    ],
    practical: {
      recommendedTime: '1–3 giorni per esplorare sia i siti maggiori sia i sentieri boscosi meno battuti',
      locationAndAccess: 'Direzione e centro visitatori principale a Kudowa-Zdrój (ul. Słoneczna 31); accessi escursionistici a Karłów, Radków, Pasterka, Batorów e Kudowa.',
      publicTransport: 'Collegamenti bus verso Kudowa-Zdrój, Polanica-Zdrój e Radków; rete locale stagionale per Karłów.',
      openingHoursNote: 'Sentieri nel parco aperti tutto l’anno; i due siti maggiori attrezzati e l’Ekocentrum seguono orari stagionali e turni prenotati. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso generico ai sentieri forestali del parco è libero, mentre si paga il biglietto specifico per entrare nelle zone turistiche di Szczeliniec Wielki, Błędne Skały e per l’Ekocentrum. Verificare sul sito ufficiale.',
      officialSite: 'https://pngs.gov.pl',
      accessibility: 'Il Centro Educativo di Kudowa e alcuni brevi tratti pianeggianti forestali vicino ai parcheggi sono agibili; le zone rocciose sommitali presentano scale e strettoie.',
      tips: 'Dedicare almeno una mezza giornata ai sentieri di Białe Skały o Skalne Grzyby lontano dalla folla estiva di Karłów.',
      practicalSummary:
        'Il Parco nazionale dei Monti Stołowe è accessibile gratuitamente lungo la rete generale dei sentieri boscosi, mentre richiedono biglietto e spesso prenotazione oraria estiva le aree rocciose attrezzate di Szczeliniec e Błędne Skały. Gli orari dell’Ekocentrum, le condizioni dei sentieri e le tariffe aggiornate vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il simbolo del parco nazionale — ben visibile sui segnali e sugli stemmi delle guide — è proprio il profilo dell’imponente torre rocciosa di Szczeliniec Wielki stilizzato con il muschio verde.',
      'Le arenarie del parco ospitano un ecosistema rarissimo di felci nane e muschi luminosi (Schistostega pennata) che brillano di verde smeraldo nelle fessure oscure riflettendo la poca luce esterna.'
    ],
    nearbyPlaceIds: ['klodzk-monti-stolowe', 'klodzk-szczeliniec-wielki', 'terme-kudowa-cappella-delle-ossa']
  },
  // ============================================================================
  // KUDOWA-ZDRÓJ, DUSZNIKI-ZDRÓJ, POLANICA-ZDRÓJ, LĄDEK-ZDRÓJ — 11 LUOGHI (idx 70..80)
  // ============================================================================
  {
    id: 'terme-kudowa-cappella-delle-ossa',
    cityId: 'terme-klodzkie',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Kudowa: Cappella delle Ossa',
    namePl: 'Kaplica Czaszek',
    zone: 'Czermna',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico'],
    lat: 50.4515,
    lon: 16.2419,
    description: {
      presentation:
        'Nascosta accanto alla chiesa parrocchiale di San Bartolomeo nel tranquillo quartiere di Czermna, circa un chilometro a nord dal centro termale di Kudowa-Zdrój, la Cappella delle Ossa (Kaplica Czaszek) è uno dei monumenti macabri più impressionanti e unici dell’Europa centrale. Dall’esterno si presenta come una modesta chiesetta barocca a pianta quadrata con copertura piramidale e lanterna; ma varcata la soglia si apre un ambiente silenzioso e stupefacente interamente rivestito, dalle pareti fino alla volta curva, da circa tremila teschi e femori umani ordinati con rigore geometrico, mentre altri ventimila resti riposano nella cripta sotterranea sottostante. Realizzata come solenne memento mori e monumento funebre collettivo per migliaia di vittime dimenticate di guerre ed epidemie, la cappella custodisce sull’altare teschi scelti per particolari anomalie anatomiche, fori di proiettili o ferite di sciabola settecentesche, ricordando al visitatore la fragilità della vita umana e l’eguaglianza di tutti dinanzi alla morte.',
      historicalContext:
        'L’opera straordinaria fu ideata e realizzata personalmente tra il 1776 e il 1804 dal parroco locale di Czermna, padre Václav Tomášek, insieme al sacrestano J. Schmidt e al becchino J. Langer. Tutto ebbe inizio quando il sacerdote scoprì casualmente grandi fosse comuni affioranti sul pendio dietro la chiesa, ricolme delle ossa dei caduti della Guerra dei Trent’anni (1618–1648), delle tre Guerre Slesiane tra Prussia e Austria (1740–1763) e delle terribili epidemie di colera che avevano falcidiato la regione di confine. Per quasi trent’anni Tomášek e i suoi aiutanti raccolsero, ripulirono, disinfettarono e composero con pazienza le migliaia di ossa, lasciando per testamento che dopo la loro morte anche i loro teschi fossero esposti accanto all’altare come custodi eterni del santuario.',
      artAndArchitecture:
        'Ossario barocco tardo-settecentesco a pianta centrale, unico in Polonia e tra i soli tre di questa portata in Europa insieme a quelli di Sedlec e Roma, interamente decorato con resti umani reali.',
      visitExperience:
        'Visita breve ma intensamente toccante (circa 20 minuti in piccoli gruppi con commento audio registrato in varie lingue), da affrontare con rispetto.'
    },
    highlights: [
      {
        title: 'Volta e pareti rivestite di tremila ossa',
        detail:
          'I teschi e le tibie incrociate disegnano corone, croci e cornici regolari lungo l’intera superficie dell’aula quadrata sotto una luce soffusa, creando un effetto visivo potente e solenne.'
      },
      {
        title: 'Altare delle vittime storiche e dei fondatori',
        detail:
          'Sopra la mensa dell’altare poggiano i teschi più notevoli ritrovati negli scavi: quello di un soldato ferito da colpo d’arma da fuoco, quello di un individuo di statura gigantesca e, accanto al crocifisso, i teschi dello stesso don Václav Tomášek e del suo sagrestano.'
      },
      {
        title: 'Chiesa parrocchiale di San Bartolomeo e campanile di legno',
        detail:
          'Sullo stesso sagrato panoramico si visitano la contigua chiesa parrocchiale barocca e l’antico campanile ligneo seicentesco, che formano un raccolto complesso storico di confine boemo.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti (inclusa la chiesa parrocchiale adiacente e la breve attesa ai turni d’ingresso)',
      locationAndAccess: 'Via Stanisława Moniuszki 8 a Kudowa-Zdrój-Czermna, circa 1,5 km a nord del Parco Termale di Kudowa.',
      publicTransport: 'Raggiungibile a piedi in circa 20 minuti dal centro di Kudowa-Zdrój o con taxi/bus locali diretti verso Czermna.',
      openingHoursNote: 'Aperta tutto l’anno (con orari ridotti o apertura solo per fasce in bassa stagione invernale e chiusura il lunedì in diversi mesi). Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso a pagamento con biglietto contenuto destinato alla manutenzione del santuario. Verificare sul sito ufficiale.',
      officialSite: 'https://www.czermna.pl',
      accessibility: 'Il sagrato in pendenza e i gradini d’ingresso alla piccola aula limitano l’accesso diretto in carrozzina all’interno della cappella.',
      tips: 'Non è consentito fotografare all’interno dell’ossario e l’ingresso è sconsigliato a persone particolarmente impressionabili o bambini molto piccoli.',
      practicalSummary:
        'La Cappella delle Ossa è aperta tutto l’anno per brevi ingressi regolati a piccoli gruppi, con giorni di chiusura settimanali o orari ridotti in inverno e bassa stagione. Non è permesso fotografare l’interno; il piccolo spazio storico presenta gradini all’ingresso. Orari esatti, tariffe e giorni festivi di chiusura vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A differenza delle chiese cimiteriali di Roma e Sedlec in Repubblica Ceca, l’ossario di Czermna nacque dall’opera quasi solitaria di un parroco locale di origini ceche aiutato dal becchino del villaggio per onorare caduti senza nome di eserciti nemici.',
      'Solo circa tremila teschi sono visibili nella cappella superiore, mentre sotto la botola centrale al pavimento giacciono accatastati oltre ventimila ulteriori scheletri.'
    ],
    nearbyPlaceIds: ['terme-kudowa-teatro-termale', 'terme-kudowa-museo-dei-giocattoli', 'klodzk-parco-nazionale-dei-monti-stolowe']
  },
  {
    id: 'terme-duszniki-museo-della-carta',
    cityId: 'terme-klodzkie',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Duszniki: Museo della Carta',
    namePl: 'Muzeum Papiernictwa',
    zone: 'Kudowa-Zdrój, Duszniki-Zdrój, Polanica-Zdrój, Lądek-Zdrój (località termali)',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.4045,
    lon: 16.3957,
    description: {
      presentation:
        'Situato lungo la riva del torrente montano Bystrzyca Dusznicka alle porte orientali di Duszniki-Zdrój, il Museo della Carta (Muzeum Papiernictwa) occupa una delle architetture industriali in legno più rare e affascinanti dell’Europa centrale: un autentico mulino da carta barocco del primo Seicento rimasto perfettamente intatto con il suo alto tetto a scandole su quattro piani di essiccazione e il caratteristico padiglione d’ingresso a graticcio. Ancora oggi all’interno delle grandi sale profumate di legno e polpa di cotone i maestri cartai producono a mano autentica carta pregiata filigranata secondo tecniche immutate da quattro secoli. Oltre a illustrare la storia mondiale della carta dal papiro e dalla Cina fino alla stampa e alle banconote contemporanee — con rarissime collezioni di filigrane storiche e macchine ottocentesche —, il museo permette a ogni visitatore di partecipare direttamente a un laboratorio pratico per fabbricare e portare a casa il proprio foglio di carta fatta a mano.',
      historicalContext:
        'La presenza di una cartiera lungo il fiume a Duszniki è documentata almeno dal 1562, ma dopo una devastante alluvione l’attuale monumentale edificio fu ricostruito nel 1605 da Gregor Kretschmer, dando inizio alla grande dinastia dei maestri cartai locali (tra cui gli Heller, che ricevettero il titolo di fornitori della corte reale prussiana sotto Federico il Grande). Nel 1750 fu aggiunto l’elegante padiglione d’essiccazione a telaio ligneo sul ponte del canale. Rimasta in attività fino al 1937 e salvata miracolosamente nel dopoguerra, la struttura fu trasformata nel 1968 in museo nazionale unico nel suo genere e oggi è candidata nella lista propositiva polacca per il Patrimonio Mondiale UNESCO.',
      artAndArchitecture:
        'Complesso manifatturiero barocco unico nel suo genere in legno, pietra e scandole, composto dal corpo principale del 1605 a cinque piani con altissimi sottotetti ventilati e dal padiglione d’essiccazione a graticcio del 1750.',
      visitExperience:
        'Visita indimenticabile, istruttiva e tattile: la combinazione tra l’edificio da fiaba sul fiume, le macchine funzionanti e i laboratori di produzione della carta la rende tra le migliori tappe culturali della Bassa Slesia.'
    },
    highlights: [
      {
        title: 'Mulino seicentesco in legno e scandole sul fiume',
        detail:
          'Le ripide falde del tetto servivano a stendere ad asciugare migliaia di fogli appena pressati grazie alle ampie aperture di aerazione. All’interno le travi seicentesche conservano ancora gli antichi affreschi decorativi delle stanze padronali.'
      },
      {
        title: 'Fabbricazione artigianale della carta fatta a mano',
        detail:
          'Al piano terra le vasche di polpa di lino e cotone sono tuttora in uso quotidiano: i visitatori possono immergere i telai con la filigrana del mulino e stampare fogli personalizzati anche con fiori secchi.'
      },
      {
        title: 'Mostra di filigrane e storia delle banconote polacche',
        detail:
          'Le sale superiori esibiscono documenti antichi, macchine da prova ottocentesche e un’interessante sezione sull’evoluzione della carta moneta e sui metodi antifalsificazione attraverso i secoli.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (comprendendo il laboratorio pratico di carta a mano)',
      locationAndAccess: 'Via Kłodzka 42 a Duszniki-Zdrój, lungo la strada statale DK8 verso Kłodzko a circa dieci minuti a piedi dal centro cittadino.',
      publicTransport: 'Fermate autobus interurbani tra Kłodzko e Kudowa-Zdrój in zona centro/DK8 o stazione ferroviaria Duszniki-Zdrój a circa 2 km.',
      openingHoursNote: 'Aperto solitamente tutto l’anno (con giorno di chiusura il lunedì nella bassa stagione invernale e orari estesi in estate). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso con supplemento contenuto per il laboratorio di foglio fatto a mano. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumpapiernictwa.pl',
      accessibility: 'Il piano terra della fabbricazione della carta è accessibile mediante rampa, mentre i piani superiori storici con le alte scale in legno non sono serviti da ascensore.',
      tips: 'Prenotare in anticipo se si desidera svolgere il laboratorio didattico in alta stagione estiva e non dimenticare il negozio museale per acquistare biglietti e quaderni in vera carta di Duszniki.',
      practicalSummary:
        'Il Museo della Carta apre tutto l’anno con variazioni d’orario stagionali e possibilità di chiusura settimanale il lunedì nei mesi freddi. Il piano terra dei telai artigianali è raggiungibile con rampa, mentre i solai storici superiori hanno solo scale in legno. Biglietti, orari dei laboratori e festività vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La pregiata carta prodotta a Duszniki nel Settecento era così resistente alle piegature e all’umidità che tutte le alte cancellerie di Breslavia, Berlino e Praga la utilizzavano per gli atti ufficiali perpetui.',
      'Il mulino compare persino sulle monete commemorative da 20 złoty emesse dalla Zecca Polacca come uno dei grandi tesori del patrimonio storico-industriale del Paese.'
    ],
    nearbyPlaceIds: ['terme-duszniki-casa-chopin', 'terme-duszniki-parco-termale', 'terme-polanica-passeggiata-termale']
  },
  {
    id: 'terme-duszniki-casa-chopin',
    cityId: 'terme-klodzkie',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Duszniki: Casa Chopin',
    namePl: 'Dworek Chopina',
    zone: 'Kudowa-Zdrój, Duszniki-Zdrój, Polanica-Zdrój, Lądek-Zdrój (località termali)',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 50.4042,
    lon: 16.3906,
    description: {
      presentation:
        'Immerso nel cuore alberato del Parco Termale di Duszniki-Zdrój, questo raffinato padiglione neoclassico intonacato di bianco con pronao a colonne e tetto a mansarda è celebrato come Dworek Chopina ("Villa Chopin"), uno dei luoghi più sacri della musica romantica in Polonia. Costruito originariamente come sala teatrale e salone sociale per gli ospiti delle terme, l’edificio lega il proprio nome al soggiorno curativo compiuto nell’agosto 1826 dal sedicenne Fryderyk Chopin insieme alla madre e alle sorelle. Proprio su questo palcoscenico intimo raccolto da pareti ligneo-dorate il giovane compositore tenne i suoi primi concerti ufficiali fuori dai confini della Polonia del Congresso, offrendo due recital di beneficenza per gli orfani di un lavoratore slesiano scomparso. Oggi la villa ospita una sala da concerto dall’acustica splendida con pianoforti storici e ritratti d’epoca ed è teatro ogni agosto del più antico festival pianistico ininterrotto del mondo dedicato a Chopin.',
      historicalContext:
        'Eretto tra il 1802 e il 1805 con il nome di Dom Towarzystwa Kąpielowego (Casa della Società dei Bagni) per accogliere musica e balli dell’aristocrazia in cura a Bad Reinerz, il padiglione vide nell’estate del 1826 l’arrivo di Fryderyk Chopin, indebolito dai primi sintomi di fragilità respiratoria. Oltre a bere siero di latte e acque minerali ferruginose, il giovane Fryderyk si esibì l’11 e il 16 agosto su un pianoforte viennese riscuotendo entusiasmo unanime. Dopo la Seconda guerra mondiale, nell’agosto 1946, fu fondato proprio in questa sala il Festival Internazionale Chopiniano di Duszniki-Zdrój, tenutosi senza interruzioni ogni estate da allora alla presenza dei maggiori pianisti mondiali.',
      artAndArchitecture:
        'Padiglione termale classico-biedermeier d’inizio Ottocento con frontone triangolare su quattro colonne ioniche, sala da concerto rettangolare con balconata e ritratti comemorativi.',
      visitExperience:
        'Tappa intima e poetica durante la passeggiata nel Park Zdrojowy; se possibile conviene assistere a un recital serale o di fine settimana nella sala storica.'
    },
    highlights: [
      {
        title: 'Sala dei Concerti e pianoforti storici',
        detail:
          'L’elegante sala del padiglione conserva l’acustica raccolta d’inizio Ottocento e accoglie un prezioso strumento da concerto accanto a busti, partiture autografe in facsimile e memorie del soggiorno del 1826.'
      },
      {
        title: 'Festival Internazionale Chopiniano di agosto',
        detail:
          'Ogni anno nella prima metà di agosto la Casa Chopin diventa capitale mondiale del pianoforte, ospitando i vincitori del Concorso Chopin di Varsavia e solisti internazionali in oltre dieci giorni di recital.'
      },
      {
        title: 'Monumento a Chopin nel Parco Termale',
        detail:
          'Poco oltre l’ingresso del padiglione si trova il bronzo ottocentesco-novecentesco dedicato al compositore (eretto già nel 1897 su iniziativa della società chopiniana), tra i primi monumenti a Chopin nella Slesia.'
      }
    ],
    practical: {
      recommendedTime: '30–45 minuti per la visita museale (2 ore in caso di concerto serale)',
      locationAndAccess: 'Via Zielona 1, al centro del Park Zdrojowy di Duszniki-Zdrój.',
      publicTransport: 'A piedi circa 15 minuti dal centro storico e dalle fermate autobus locali di Duszniki-Zdrój.',
      openingHoursNote: 'L’esterno è sempre visibile nel parco; l’accesso interno alla sala avviene principalmente in occasione di concerti, visite guidate programmate o durante la stagione estiva. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto di ingresso simbolico per le visite interne diurne; biglietti dedicati per i concerti e il Festival d’agosto. Verificare sul sito ufficiale.',
      officialSite: 'https://festival.pl',
      accessibility: 'Il vialetto del parco fino alla soglia e l’aula principale del pianterreno sono accessibili con rampa o pochi gradini.',
      tips: 'Verificare con mesi di anticipo il calendario del Festival Chopin di agosto se si desidera assistere ai concerti serali.',
      practicalSummary:
        'La Casa Chopin è sempre ammirabile esternamente nel Parco Termale di Duszniki, mentre gli orari d’ingresso alla sala interna variano secondo il calendario concertistico e la stagione turistica. Informazioni su visite museali diurne, biglietti e programmazione dei concerti vanno verificate sul sito ufficiale.'
    },
    curiosities: [
      'Il Festival Chopin di Duszniki-Zdrój, nato nel 1946 tra le rovine del dopoguerra, è il più antico festival pianistico ininterrotto del pianeta e precede persino quello di Edimburgo.',
      'Nelle lettere scritte da Duszniki agli amici di Varsavia, il sedicenne Chopin ironizzava sul sapore delle acque termali e sulle cure obbligatorie delle cinque del mattino, pur apprezzando le passeggiate tra le montagne.'
    ],
    nearbyPlaceIds: ['terme-duszniki-parco-termale', 'terme-duszniki-museo-della-carta', 'terme-polanica-passeggiata-termale']
  },
  {
    id: 'terme-duszniki-parco-termale',
    cityId: 'terme-klodzkie',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Duszniki: parco termale',
    namePl: 'Park Zdrojowy',
    zone: 'Kudowa-Zdrój, Duszniki-Zdrój, Polanica-Zdrój, Lądek-Zdrój (località termali)',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.4042,
    lon: 16.3906,
    description: {
      presentation:
        'Adagiato nella verde gola della Bystrzyca Dusznicka tra il centro cittadino e le prime alture boscose dei Monti Orlickie, il Parco Termale di Duszniki-Zdrój (Park Zdrojowy) incarna il modello perfetto della stazione climatica e idroterapica mitteleuropea tra Ottocento e primo Novecento. Tra lunghi viali di tigli e faggi secolari, aiuole fiorite geometriche e fontane zampillanti — tra cui la celebre "Fontana Colorata" illuminata nelle serate estive — si distribuiscono eleganti architetture termali storiche: la neoclassica Casa Chopin, la Pijalnia Wód Mineralnych (sala di mescita delle acque minerali ferruginose e ricche di anidride carbonica naturale come "Jan Kazimierz" e "Pieniawa Chopina") e gli imponenti padiglioni del complesso "Jan Kazimierz" con il vicino teatrino e la passeggiata coperta. Oltre al piacere di sorseggiare le acque curative direttamente dalle fontanelle interne, il parco si presta a passeggiate rilassanti in piano prima di risalire verso i sentieri collinari circostanti.',
      historicalContext:
        'Le prime analisi documentate delle sorgenti minerali di Duszniki risalgono al 1408, anche se l’organizzazione sistematica della stazione termale prese avvio nel 1769 con l’iscrizione della sorgente "Zimny Zdrój" nel registro prussiano delle acque terapeutiche e con il soggiorno del futuro re Giovanni Casimiro Vasa già nel XVII secolo. A partire dal 1800 e per tutto il XIX secolo il parco fu ampliato e dotato di viali ombrosi, padiglioni termali, sale da tè e giardini alpini in stile paesaggistico inglese per accogliere villeggianti da Breslavia, Berlino e Varsavia. Miracolosamente risparmiato dai combattimenti bellici del 1945, ha ricevuto negli ultimi vent’anni un attento restauro conservativo dei padiglioni e dell’arredo verde.',
      artAndArchitecture:
        'Giardino termale ottocentesco lineare inserito nel fondovalle fluviale, scandito da padiglioni neoclassici ed eclettici in legno, ferro battuto e pietra arenaria.',
      visitExperience:
        'Passeggiata tranquilla in piano di un’ora fra architetture belle époque, acque termali in mescita e ombra secolare.'
    },
    highlights: [
      {
        title: 'Pijalnia Wód Mineralnych (Sala delle Acque)',
        detail:
          'Elegante padiglione vetrato e colonnato dove i visitatori possono degustare (dietro piccolo gettone o biglietto) le sorgenti minerali "Pieniawa Chopina" e "Jan Kazimierz", ricche di ferro e bicarbonati.'
      },
      {
        title: 'Fontana Colorata (Kolorowa Fontanna) e Monumento a Chopin',
        detail:
          'Nei fine settimana serali della bella stagione i getti della fontana centrale davanti alla Pijalnia si animano con luci e musica classica; poco oltre si incontrano il busto bronzeo di Chopin e il viale verso la sua villa.'
      },
      {
        title: 'Architetture termali di fine Ottocento',
        detail:
          'Lungo i margini del parco sorgono le grandi residenze sanatoriali storiche con verande in legno traforato e tetti mansardati che conservano l’atmosfera della Belle Époque slesiana.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Allee di Ulica Parkowa / Aleja Chopina sul margine sud-occidentale di Duszniki-Zdrój, a circa 10 minuti a piedi dal Rynek cittadino.',
      publicTransport: 'Stazioni bus centrali di Duszniki o treno regionale con fermata Duszniki-Zdrój e breve tragitto locale.',
      openingHoursNote: 'Il parco all’aperto è sempre accessibile; la Pijalnia Wód Mineralnych segue orari diurni regolari tutto l’anno. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso al parco è completamente gratuito; l’ingresso alla Pijalnia delle acque prevede un ticket simbolico e l’acquisto di bicchierini. Verificare sul sito ufficiale.',
      officialSite: 'https://duszniki.pl',
      accessibility: 'I viali centrali asfaltati e lastricati lungo il torrente sono completamente pianeggianti e comodi per ogni visitatore.',
      tips: 'Assaggiare l’acqua minerale naturale tiepida nella Pijalnia e tornare poi nel tardo pomeriggio estivo per gli spettacoli della Fontana Colorata.',
      practicalSummary:
        'Il Parco Termale di Duszniki-Zdrój è aperto gratuitamente 24 ore su 24 tutto l’anno con viali ampi e interamente pianeggianti. Per l’accesso alla sala di mescita delle acque minerali (Pijalnia) e per il calendario serale della Fontana Colorata estiva occorre verificare orari e tariffe sul sito ufficiale.'
    },
    curiosities: [
      'Il nome della sorgente "Jan Kazimierz" ricorda la sosta che il re polacco Giovanni II Casimiro fece a Duszniki nel 1669, dopo l’abdicazione, durante il suo viaggio verso l’esilio in Francia.',
      'Le acque della sorgente "Pieniawa Chopina" hanno un gusto leggermente ferruginoso ma gradevolmente frizzante grazie al contenuto naturale di anidride carbonica libera.'
    ],
    nearbyPlaceIds: ['terme-duszniki-casa-chopin', 'terme-duszniki-museo-della-carta', 'terme-polanica-passeggiata-termale']
  },
  {
    id: 'terme-ladek-parco-termale',
    cityId: 'terme-klodzkie',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Lądek: parco termale',
    namePl: 'Park Zdrojowy',
    zone: 'Kudowa-Zdrój, Duszniki-Zdrój, Polanica-Zdrój, Lądek-Zdrój (località termali)',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 50.3442,
    lon: 16.8808,
    description: {
      presentation:
        'Adagiato nella parte alta e boscosa di Lądek-Zdrój alle pendici dei Monti Dorati (Góry Złote), il Parco Termale (Park Zdrojowy) si compone di più nuclei verdi interconnessi che fanno da cornice naturale alla più antica località termale documentata della Slesia. Sotto le fronde maestose di faggi, querce secolari, pini centenari e larici si distendono viali ombrosi, radure curate, vecchi chioschi in legno e passeggiate coperte che collegano tra loro gli storici stabilimenti idroterapici di Wojciech, Jerzy e Adam. Il settore centrale (Park Centralny e Park Tysiąclecia) circonda direttamente il monumento-simbolo di Zdrój Wojciech, mentre salendo per pochi minuti lungo le pendici meridionali si raggiunge il celebre Arboreto di Lądek (Arboretum im. Mieczysława Wilczkiewicza), un giardino botanico forestale tra i più elevati della Polonia, ricco di oltre duecentocinquanta specie di alberi e arbusti esotici come sequoie, alberi dei tulipani e rododendri giganteschi.',
      historicalContext:
        'Le proprietà curative delle acque termali sulfureo-radoniche di Lądek erano note sin dal Medioevo e furono già documentate dal cronista boemo dal XIII secolo; il primo stabilimento "Jerzy" venne fondato nel 1498. L’impianto attuale del Parco Termale nacque soprattutto tra il XVIII e il XIX secolo, quando sotto impulso prussiano l’area intorno alle fonti fu sistemata con viali geometrici (la celebre Aleja Modrzewiowa piantata con centinaia di larici nel 1782), passeggiate per gli ospiti regali — tra cui Federico il Grande, la zarina Caterina e lo stesso Johann Wolfgang von Goethe — e infine arricchita dal 1972 con l’Arboreto forestale botanico.',
      artAndArchitecture:
        'Parco paesaggistico storico termale di mezza montagna articolato tra giardini formali sette-ottocenteschi attorno agli stabilimenti neobarocchi e viali boscosi verso i Monti Dorati.',
      visitExperience:
        'Atmosfera quieta e aristocratica d’altri tempi, ideale per lunghe passeggiate salutari nel verde tra un bagno termale e la salita panoramica verso l’Arboreto.'
    },
    highlights: [
      {
        title: 'Giardino Centrale davanti a Zdrój Wojciech',
        detail:
          'Un’ampia ellisse verde fiorita con fontana centrale e antiche passeggiate coperte fa da proscenio teatrale al palazzo termale circolare, regalando vedute da cartolina in ogni stagione.'
      },
      {
        title: 'Arboreto botanico di Lądek-Zdrój',
        detail:
          'Situato a breve distanza sul pendio boscato sopra il parco, ospita rari esemplari di abeti nordamericani, cipressi, magnolie e tappeti di azalee e rododendri fioriti tra maggio e giugno.'
      },
      {
        title: 'Aleja Modrzewiowa e padiglioni storici',
        detail:
          'Lo storico viale dei larici settecentesco e la vicina cappella di Nostra Signora sul colle collegano le zone verdi del parco ai sentieri verso le rovine del castello di Karpień.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore (di più includendo l’Arboreto)',
      locationAndAccess: 'Quartiere termale (Część Zdrojowa) a circa 1,5 km a sud-est del Rynek medievale di Lądek-Zdrój lungo Ulica Kościuszki e Plac Mariański.',
      publicTransport: 'Collegamenti autobus regolari da Kłodzko fino a Lądek-Zdrój con fermata nel quartiere termale.',
      openingHoursNote: 'Il parco termale è sempre aperto tutti i giorni dell’anno; l’adiacente Arboreto segue un calendario stagionale da aprile-maggio a ottobre. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso al Park Zdrojowy è completamente gratuito; l’ingresso all’Arboreto forestale prevede un modico biglietto stagionale. Verificare sul sito ufficiale.',
      officialSite: 'https://ladek.pl',
      accessibility: 'I viali attorno a Zdrój Wojciech sono ampi e quasi piani, mentre i sentieri in direzione dell’Arboreto salgono con pendenze collinari più marcate.',
      tips: 'Dopo la passeggiata nel parco, attraversare la città bassa per vedere anche il piccolo Rynek rinascimentale-barocco e il Ponte gotico di San Giovanni sul fiume Biała Lądecka.',
      practicalSummary:
        'Il Parco Termale di Lądek-Zdrój è accessibile gratuitamente tutto l’anno a qualsiasi ora, con passeggiate comode attorno allo stabilimento principale. L’adiacente Arboreto osserva invece aperture e biglietteria stagionali tra la primavera e l’autunno. Orari esatti e manifestazioni termali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Tra i celebri ospiti storici che passeggiarono in questo parco figurano anche John Quincy Adams nel 1800 e l’imperatrice prussiana Augusta Victoria.',
      'Le acque minerali di Lądek sono apprezzate fin dal Quattrocento per l’elevato contenuto di zolfo, fluoro e tracce naturali di radon, usate anche per la preparazione di famosi cosmetici locali.'
    ],
    nearbyPlaceIds: ['terme-ladek-stabilimento-wojciech', 'klodzk-ponte-di-san-giovanni', 'terme-polanica-passeggiata-termale']
  },
  {
    id: 'terme-ladek-stabilimento-wojciech',
    cityId: 'terme-klodzkie',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Lądek: stabilimento Wojciech',
    namePl: 'Zdrój Wojciech',
    zone: 'Kudowa-Zdrój, Duszniki-Zdrój, Polanica-Zdrój, Lądek-Zdrój (località termali)',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.3442,
    lon: 16.8808,
    description: {
      presentation:
        'Simbolo incontrastato di Lądek-Zdrój e capolavoro assoluto dell’architettura termale mitteleuropea, lo stabilimento Zdrój Wojciech ("Fonte Adalberto") incanta al primo sguardo per la sua solenne struttura neobarocca a pianta centrale coronata da una grande cupola verde rame con lanterna luminosa. Costruito sopra un’antica sorgente calda di origine medievale — le cui acque sgorgano direttamente al suo interno alla temperatura naturale di circa ventinove gradi —, il palazzo unisce la magnificenza delle grandi terme imperiali ottocentesche a un’ispirazione orientale unica: la piscina termale rotonda sotto la cupola è infatti interamente rivestita in pregiati marmi bianchi e gialli, circondata da arcate, colonne e loggiati in legno traforato direttamente modellati sui bagni turchi di Bursa. Al piano superiore, attorno al tamburo luminoso che sovrasta l’acqua fumante, si trova l’elegante sala delle acque minerali (Pijalnia Wód) con eleganti affreschi floreali e vedute sul parco, permettendo anche ai non bagnanti di ammirare l’incanto dell’atrio storico.',
      historicalContext:
        'Il primo edificio balneare in legno sopra la sorgente termale sulfurea (allora chiamata Marienbrunnen) fu edificato già tra il 1678 e il 1680 dal barone Sigismund von Hoffmann, diventando subito meta prediletta di re e nobili, tra cui Federico II di Prussia nel 1765. Nel 1878–1880 l’architetto berlinese Albrecht su modello delle terme ungaro-turche demolì e ricostruì l’intero edificio nell’attuale grandiosa forma neobarocca circolare a due piani, dotandolo della celebre rotonda balneare di marmo e della sala pompeiana-ottomana. Rimasto indenne nei conflitti mondiali e recentemente sottoposto a un attento restauro conservativo delle cupole e delle vasche marmoree, funziona tuttora ininterrottamente come stabilimento termale attivo.',
      artAndArchitecture:
        'Palazzo termale circolare neobarocco del 1880 con monumentale cupola ottagonale a lanterna, rotonda interna ispirata ai bagni turchi (hammam) rivestita in marmo e galerie superiori lignee.',
      visitExperience:
        'Si può entrare liberamente o con piccolo biglietto al piano superiore della Pijalnia per sorseggiare le acque e sporgersi sull’incantevole vasca centrale, oppure prenotare un ingresso balneare nella piscina di marmo.'
    },
    highlights: [
      {
        title: 'Vasca circolare in marmo sotto la grande cupola',
        detail:
          'Al centro esatto della rotonda l’acqua termale leggermente radioattiva e sulfurea riempie una splendida piscina circolare cinta da colonne e nicchie balneari con antiche vasche storiche in pietra levigata.'
      },
      {
        title: 'Pijalnia Wód Mineralnych al piano superiore',
        detail:
          'La galleria circolare superiore ospita i rubinetti storici delle sorgenti Zdzisław e Maria Skłodowska-Curie, offrendo dall’alto uno straordinario affaccio prospettico sulla vasca turca sottostante.'
      },
      {
        title: 'Stanza balneare storica e trattamenti secolari',
        detail:
          'Le cabine laterali mantengono le originali vasche di marmo dell’Ottocento in cui furono curati reali e artisti, ancora utilizzate per bagni terapeutici su prenotazione.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti per la visita architettonica e Pijalnia (2 ore con il bagno termale nella piscina storica)',
      locationAndAccess: 'Plac Mariański 13 nel cuore del quartiere termale di Lądek-Zdrój, affacciato sul giardino centrale del Park Zdrojowy.',
      publicTransport: 'Autobus locali da Kłodzko fino alla fermata del quartiere termale Lądek-Zdrój.',
      openingHoursNote: 'Aperto solitamente tutti i giorni con orari differenziati fra la Pijalnia diurna e le sessioni termali su prenotazione. Verificare sul sito ufficiale.',
      ticketsNote: 'Piccolo ingresso o acquisto dell’acqua nella Pijalnia; tariffa separata e prenotazione consigliata per accedere alla piscina termale o ai bagni in vasca di marmo. Verificare sul sito ufficiale.',
      officialSite: 'https://uzdrowisko-ladek.pl',
      accessibility: 'Il piano terra e gli spazi esterni sono raggiungibili con rampa, mentre l’accesso al loggiato superiore avviene per scale storiche salvo assistenza dedicata.',
      tips: 'Prenotare in anticipo il turno balneare pomeridiano o serale nella vasca circolare di marmo: fare il bagno sotto la grande cupola neobarocca è un’esperienza memorabile.',
      practicalSummary:
        'Zdrój Wojciech è attivo tutto l’anno sia per la visita alla Pijalnia Wód superiore sia per i bagni nella piscina circolare di marmo. Data la capienza limitata della vasca storica, la prenotazione anticipata per l’ingresso termale è fortemente consigliata. Orari di accesso turistico, turni balneari e tariffe aggiornate vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il nome attuale "Wojciech" fu assegnato nel 1945 in onore di Sant’Adalberto sostituendo il precedente nome tedesco "Marienbad", mentre la qualità delle acque convinse già nel Settecento il re Federico il Grande a finanziarne le cure.',
      'Nel 1946 lo stabilimento fu scelto come luogo per alcuni dei primi film polacchi del dopoguerra grazie alla sua atmosfera intatta d’epoca imperiale.'
    ],
    nearbyPlaceIds: ['terme-ladek-parco-termale', 'klodzk-ponte-di-san-giovanni', 'terme-duszniki-parco-termale']
  },
  {
    id: 'terme-polanica-passeggiata-termale',
    cityId: 'terme-klodzkie',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Polanica: passeggiata termale',
    namePl: 'Deptak Zdrojowy',
    zone: 'Kudowa-Zdrój, Duszniki-Zdrój, Polanica-Zdrój, Lądek-Zdrój (località termali)',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 50.4052,
    lon: 16.5138,
    description: {
      presentation:
        'Cuore elegante e vivace della località termale di Polanica-Zdrój, la Passeggiata Termale (Deptak Zdrojowy) si distende lungo le rive sistemate del fiume Bystrzyca Dusznicka creando uno dei viali pedonali più curati della Bassa Slesia. Diversamente dalle antiche stazioni medievali, Polanica si affermò soprattutto fra la fine dell’Ottocento e l’inizio del Novecento e la sua passeggiata riflette pienamente questa grazia modernista e mitteleuropea: ponticelli in legno e ferro con fioriere pensili, lampioni d’epoca, ville storiche trasformate in raffinati caffè e pasticcerie e scorci pittoreschi verso il verde del Parco Termale. L’intero asse pedonale ruota attorno al raccordo fra il centro cittadino e la grande Pijalnia Wielka Pieniawa, diventando dalla primavera all’autunno luogo di incontro per concerti all’aperto, mercatini artigianali, tornei internazionali di scacchi (di cui Polanica è capitale storica polacca) e serate illuminate accanto alle fontane musicali.',
      historicalContext:
        'Sebbene alcune fonti minerali presso il villaggio di Stary Wielisław e Polanica fossero note sin dal XVII secolo ai gesuiti di Kłodzko, la trasformazione in moderna stazione termale elegante avvenne dopo il 1890 con il collegamento ferroviario da Kłodzko e la nascita della società termale nel 1904. Lungo gli argini regolati del fiume sorsero rapidamente le pensioni in stile liberty e neoclassico, le gallerie commerciali coperte e la passeggiata alberata di Bad Altheide (oggi Deptak), destinata alla borghesia di Breslavia. Salvata dalle distruzioni belliche nel 1945, la passeggiata ha ricevuto nell’ultimo decennio un completo rinnovamento delle pavimentazioni e dell’illuminazione.',
      artAndArchitecture:
        'Asse pedonale fluviale e urbano fin-de-siècle incorniciato da ville termali in stile guglielmino-liberty, padiglioni storici e arredo urbano fiorito.',
      visitExperience:
        'Passeggiata pianeggiante, vivace ma rilassante a ogni ora del giorno, perfetta per gustare un dolce slesiano lungo il fiume tra una visita e l’altra.'
    },
    highlights: [
      {
        title: 'Argini fioriti della Bystrzyca Dusznicka',
        detail:
          'I ponti pedonali coperti di gerani e surfinie in estate collegano le due sponde animate da gelaterie storiche, librerie e botteghe di cristalli dei Sudeti.'
      },
      {
        title: 'Teatro Termale e Allee delle Stelle degli Scacchi',
        detail:
          'Lungo l’asse tra il Deptak e il parco sorgono il Teatr Zdrojowy im. Mieczysława Ćwiklińskiej e le targhe commemorative dedicate al celebre Memoriale Internazionale di Scacchi Akiba Rubinstein, disputato qui dal 1963.'
      }
    ],
    practical: {
      recommendedTime: '40–60 minuti (abbinabile a Wielka Pieniawa e al Parco delle Sculture)',
      locationAndAccess: 'Lungo Aleja Zdrojowa e Ulica Parkowa nel centro di Polanica-Zdrój.',
      publicTransport: 'Stazione ferroviaria Polanica-Zdrój a circa 12 minuti a piedi in piano dal centro pedonale.',
      openingHoursNote: 'Spazio pedonale aperto 24 ore su 24 tutto l’anno; esercizi commerciali e caffè seguono orari diurni e serali.',
      ticketsNote: 'Accesso interamente gratuito.',
      officialSite: 'https://polanica.pl',
      accessibility: 'Interamente pianeggiante, ben pavimentata e priva di barriere architettoniche lungo tutto l’asse principale.',
      tips: 'Proseguire senza stacco di continuità dal Deptak dentro il Park Zdrojowy fino al padiglione della Wielka Pieniawa.',
      practicalSummary:
        'La Passeggiata Termale di Polanica-Zdrój è accessibile gratuitamente a tutte le ore tutto l’anno ed è completamente priva di barriere architettoniche. Ideale in tutte le stagioni, è animata soprattutto nei mesi caldi da concerti e tornei culturali il cui calendario va verificato sul sito ufficiale.'
    },
    curiosities: [
      'Polanica-Zdrój ospita dal 1963 il più prestigioso torneo polacco di scacchi classici — il Memoriale Akiba Rubinstein — a cui hanno partecipato numerosi campioni del mondo come Anatolij Karpov, Boris Spasskij e Veselin Topalov.',
      'Le acque minerali imbottigliate di Polanica ("Staropolanka") sono tra le più diffuse e riconoscibili sulle tavole di tutta la Polonia.'
    ],
    nearbyPlaceIds: ['terme-polanica-wielka-pieniawa', 'terme-polanica-parco-delle-sculture', 'terme-duszniki-parco-termale']
  },
  {
    id: 'terme-polanica-wielka-pieniawa',
    cityId: 'terme-klodzkie',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Polanica: Wielka Pieniawa',
    namePl: 'Polanica: Wielka Pieniawa',
    zone: 'Kudowa-Zdrój, Duszniki-Zdrój, Polanica-Zdrój, Lądek-Zdrój (località termali)',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 50.4028,
    lon: 16.51,
    description: {
      presentation:
        'Situata al centro del Parco Termale di Polanica-Zdrój al termine ideale della Passeggiata Termale, la grande Pijalnia Wód Mineralnych "Wielka Pieniawa" è il monumento architettonico più rappresentativo della città e una delle più belle sale delle acque dell’intera Bassa Slesia. L’edificio, progettato agli inizi del Novecento nello stile classicista eclettico di gusto termale imperiale, si presenta come un lungo corpo lineare bianco con padiglioni angolari a cupola, ampie finestre ad arco e una splendida galleria coperta aperta sul giardino delle fontane e sul viale delle magnolie. Al suo interno, la sala principale luminosa rivestita di marmi chiari e decorazioni liberty accoglie le grandi fontane in pietra dove zampillano direttamente le celebri acque minerali alcaline naturali ricche di calcio e magnesio ("Wielka Pieniawa" e "Pieniawa Józefa"), affiancate da una sala da concerto con caffè storico e da un’ala dedicata a mostre e incontri culturali.',
      historicalContext:
        'Il nome "Wielka Pieniawa" ("Grande Fonte Ribollente") nacque dall’impetuosa risalita naturale della vena d’acqua minerale gassata scoperta a novantasei metri di profondità all’inizio del XX secolo, la cui pressione era tale da formare uno zampillo alto diversi metri. Per valorizzare la scoperta fu edificato tra il 1904 e il 1906 il grandioso sanatorio Kurhaus e la contigua Pijalnia con passeggiata coperta (Wandelhalle) progettati dall’architetto berlinese Andreas Ernst, inaugurando il periodo di massimo prestigio internazionale di Polanica-Zdrój. Restaurata fedelmente nel XXI secolo, conserva tuttora gli impianti storici di mescita e le sale di rappresentanza di inizio secolo.',
      artAndArchitecture:
        'Padiglione termale fin-de-siècle (1906) in stile neoclassico-secessionista con pronao colonnato, grandi vetrate ad arco, galleria coperta di passeggio e interni in marmo chiaro.',
      visitExperience:
        'Tappa rilassante e raffinata dove bere l’acqua minerale salutare direttamente alla fonte, passeggiare sotto il porticato in caso di pioggia e osservare il giardino fiorito esterno.'
    },
    highlights: [
      {
        title: 'Sala di mescita delle acque "Wielka Pieniawa"',
        detail:
          'Al centro dell’atrio elegante si trovano i banchi e le fontanelle da cui sgorgano le acque bicarbonato-calciche naturali a temperatura fresca e tiepida, apprezzate per le proprietà digestive e tonificanti.'
      },
      {
        title: 'Galleria coperta (Sala da Passeggio) e giardino delle fontane',
        detail:
          'La lunga sala vetrata adiacente offre riparo ombroso con viste dirette sulla grande fontana scenografica del parco e sulle magnifiche collezioni di rododendri e azalee primaverili.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti',
      locationAndAccess: 'Via Parkowa 8 all’interno del Park Zdrojowy di Polanica-Zdrój, in continuità con il Deptak Zdrojowy.',
      publicTransport: 'Stazione ferroviaria e fermate bus di Polanica-Zdrój a circa 12–15 minuti a piedi.',
      openingHoursNote: 'Aperta quotidianamente tutto l’anno in orario diurno continuato, generalmente dalla mattina al tardo pomeriggio. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso alla sala storica è libero o con modesto biglietto/acquisto bicchiere per la degustazione delle acque minerali. Verificare sul sito ufficiale.',
      officialSite: 'https://uzdrowiska-klodzkie.pl',
      accessibility: 'Ingresso principale a livello del parco e ambienti interni interamente pianeggianti e comodi per sedie a rotelle.',
      tips: 'Portare con sé una piccola borraccia o acquistare il tipico bricchetto in porcellana termale con beccuccio ricurvo (kubeczek uzdrowiskowy) venduto nei chioschi del parco.',
      practicalSummary:
        'La Pijalnia Wielka Pieniawa è aperta ogni giorno dell’anno con accesso agevole senza barriere architettoniche dal viale del parco. L’assaggio delle acque avviene a fronte di un costo molto contenuto o del gettone d’ingresso alla mescita; orari esatti ed eventuali concerti pomeridiani nella sala da concerto vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Nella tradizione termale boemo-slesiana l’acqua non si beve in un bicchiere comune ma usando un "kubeczek", un’apposita tazzina in porcellana con il manico cavo che funge da cannuccia integrata per proteggere lo smalto dentale dai minerali.',
      'Lo zampillo originale della Wielka Pieniawa era così potente al momento della perforazione del 1904 da inondare temporaneamente i prati circostanti prima di essere incanalato nelle condotte di bronzo.'
    ],
    nearbyPlaceIds: ['terme-polanica-passeggiata-termale', 'terme-polanica-parco-delle-sculture', 'terme-duszniki-parco-termale']
  },
  {
    id: 'terme-polanica-parco-delle-sculture',
    cityId: 'terme-klodzkie',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Polanica: parco delle sculture',
    namePl: 'Park Rzeźb',
    zone: 'Kudowa-Zdrój, Duszniki-Zdrój, Polanica-Zdrój, Lądek-Zdrój (località termali)',
    type: 'monumento',
    stars: 1,
    categories: ['artistico', 'ambientale'],
    lat: 50.4028,
    lon: 16.51,
    description: {
      presentation:
        'Adiacente al grande Parco Termale di Polanica-Zdrój e collegato al circuito botanico delle magnolie e dei rododendri, il Parco delle Sculture (spesso legato al Parco Szachowy — "Parco degli Scacchi" — e ai viali d’arte all’aperto lungo la parte centrale e nord-orientale del complesso verde) trasforma la passeggiata curativa in un museo diffuso en plein air. Tra grandi prati curati, pini secolari, aiuole fiorite e alberi ornamentali trovano posto numerose sculture contemporanee scolpite in pietra arenaria slesiana, granito, legno massiccio e bronzo da artisti polacchi ed europei partecipanti ai simposi d’arte locale. Le opere spaziano da forme astratte e geometrie legate alla musica e all’acqua fino a raffigurazioni simboliche, figure fiabesche e grandi scacchiere da giardino dove residenti e ospiti disputano partite all’aperto sotto gli alberi, rendendo questa sezione del verde di Polanica particolarmente creativa e fotogenica.',
      historicalContext:
        'L’idea di integrare l’arte plastica all’interno del paesaggio termale di Polanica-Zdrój risale già agli anni Sessanta e Settanta del Novecento, in parallelo all’affermazione del Memoriale di Scacchi Akiba Rubinstein e alla vitalità della scuola di scultura e vetro artistico dell’Accademia di Breslavia. Nel corso degli ultimi decenni diversi simposi estivi di scultura in arenaria dei Monti Stołowe — la celebre pietra bionda estratta nelle cave di Radków — e progetti di rigenerazione del Park Zdrojowy (tra cui il settore Park Szachowy e il Park Różaneczników) hanno popolato i prati di installazioni permanenti firmate da scultori slesiani, consolidando l’identità culturale di Polanica accanto a quella puramente terapeutica.',
      artAndArchitecture:
        'Galleria scultorea paesaggistica all’aperto composta da opere monumentali in arenaria locale, granito e metallo inserite fra giardini tematici, gazebi e scacchiere giganti.',
      visitExperience:
        'Passeggiata tranquilla e stimolante adatta a tutte le età, ideale per completare il percorso tra la Wielka Pieniawa e le vie alberate del parco centrale.'
    },
    highlights: [
      {
        title: 'Sculture in arenaria locale tra gli alberi',
        detail:
          'Le opere disposte lungo i prati sfruttano le sfumature calde e la grana lavorabile dell’arenaria dei Monti Stołowe, creando un dialogo armonioso tra materia rocciosa dei Sudeti e paesaggio botanico.'
      },
      {
        title: 'Parco degli Scacchi e giardino dei rododendri',
        detail:
          'Contigue alle installazioni artistiche sorgono grandi scacchiere a terra con pezzi alti quasi un metro utilizzabili dai passanti, immerse tra grandi macchie di rododendri fioriti a maggio e giugno.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti',
      locationAndAccess: 'Area interna e settentrionale del complesso di Park Zdrojowy / Park Szachowy a Polanica-Zdrój, a due minuti a piedi dalla Wielka Pieniawa.',
      publicTransport: 'Stazione ferroviaria Polanica-Zdrój e fermate autobus centrali entro 15 minuti a piedi.',
      openingHoursNote: 'Spazio verde pubblico accessibile 24 ore su 24 tutto l’anno.',
      ticketsNote: 'Ingresso completamente gratuito.',
      officialSite: 'https://polanica.pl',
      accessibility: 'Vialetti compatti e sostanzialmente pianeggianti che consentono un giro comodo anche con passeggini e sedie a rotelle.',
      tips: 'Visitare tra la seconda metà di maggio e giugno per ammirare la fioritura contemporanea delle magnolie, delle azalee e dei rododendri attorno alle sculture.',
      practicalSummary:
        'Il Parco delle Sculture e i giardini tematici contigui di Polanica-Zdrój sono aperti gratuitamente tutto l’anno a qualunque ora, con viali pianeggianti molto comodi. Informazioni su simposi scultorei estivi ed eventi scacchistici all’aperto vanno verificate sul sito ufficiale.'
    },
    curiosities: [
      'A Polanica si trova anche l’iconica scultura storica in bronzo dell’orso polare bianco ("Niedźwiedź Polarny") posta fin dal 1910 in memoria della massima estensione raggiunta dai ghiacciai quaternari esattamente fino a questa valle.',
      'La vicina cava di arenaria dei Monti Stołowe fornisce da secoli lo stesso materiale caldo utilizzato sia per gli scultori contemporanei sia per le grandi facciate di Breslavia.'
    ],
    nearbyPlaceIds: ['terme-polanica-wielka-pieniawa', 'terme-polanica-passeggiata-termale', 'klodzk-monti-stolowe']
  },
  {
    id: 'terme-kudowa-teatro-termale',
    cityId: 'terme-klodzkie',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Kudowa: teatro termale',
    namePl: 'Teatr Zdrojowy',
    zone: 'Kudowa-Zdrój, Duszniki-Zdrój, Polanica-Zdrój, Lądek-Zdrój (località termali)',
    type: 'monumento',
    stars: 1,
    categories: ['artistico'],
    lat: 50.4386,
    lon: 16.2397,
    description: {
      presentation:
        'Affacciato sul margine orientale del rigoglioso Parco Termale di Kudowa-Zdrój — a breve distanza dalla sala delle acque e dalla passeggiata fiorita —, il Teatro Termale intitolato a Stanisław Moniuszko (Teatr Zdrojowy im. Stanisława Moniuszki) rappresenta uno dei teatri storici più graziosi e intimi della Bassa Slesia. Riconoscibile dalla facciata neobarocca color crema con loggia d’ingresso ad archi e mansarde sinuose d’inizio Novecento, l’edificio conserva al suo interno una preziosa sala teatrale a ferro di cavallo con palco reale, decorazioni dorate in stucco, lampadario centrale e galleria su colonne che richiama in scala raccolta i grandi teatri d’opera viennesi. Sede ogni estate del prestigioso Festival Internazionale di Moniuszko — dedicato al padre dell’opera nazionale polacca —, il teatro ospita tutto l’anno concerti sinfonici e da camera, spettacoli d’operetta, recital lirici e rappresentazioni teatrali molto seguite dai visitatori delle terme.',
      historicalContext:
        'Kudowa-Zdrój (allora Bad Kudowa) visse tra la fine dell’Ottocento e i primi decenni del Novecento un’intensa stagione di rinnovamento monumentale per accogliere l’alta borghesia tedesca, polacca e boema. Nel 1906, proprio nel contesto dell’ampliamento del Park Zdrojowy e della costruzione dell’elegante hotel Polonia, fu realizzato l’edificio del Teatro delle Terme insieme al grande ristorante delle feste adiacente. Dal 1962 la sala è diventata la casa storica del Festiwal Moniuszkowski, fondato per celebrare Stanisław Moniuszko in una delle località di confine più cosmopolite della Polonia.',
      artAndArchitecture:
        'Teatro termale neobarocco-liberty (1906) con facciata tripartita a timpano curvilineo, sala interna dorata con logge e palco a boccascena classico.',
      visitExperience:
        'Architettura piacevole da ammirare dal parco in qualsiasi ora; l’esperienza interna raggiunge il suo culmine assistendo a una serata lirica o a un concerto estivo.'
    },
    highlights: [
      {
        title: 'Sala storica a ferro di cavallo e stucchi dorati',
        detail:
          'L’interno a misura d’uomo offre un’acustica calda e avvolgente, con stucchi floreali d’inizio Novecento sulla balaustra della galleria e un ricco sipario teatrale.'
      },
      {
        title: 'Festival Internazionale di Stanisław Moniuszko',
        detail:
          'Ogni agosto il teatro accoglie cantanti lirici, orchestre e cori per celebrare le opere e le romanze di Moniuszko, accompagnando i concerti con sfilate in costumi ottocenteschi nel parco vicino.'
      }
    ],
    practical: {
      recommendedTime: '20 minuti per l’esterno e il parco circostante (2 ore assistendo a uno spettacolo o concerto)',
      locationAndAccess: 'Via Zdrojowa / Moniuszki 2, direttamente all’interno del Park Zdrojowy nel centro di Kudowa-Zdrój.',
      publicTransport: 'Fermate autobus interurbani centrali di Kudowa-Zdrój e stazione ferroviaria entro 10–15 minuti a piedi.',
      openingHoursNote: 'L’esterno è sempre visibile dal parco; la sala interna apre in occasione degli spettacoli, dei concerti o su visita guidata concordata con il Centro Culturale. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti secondo calendario degli spettacoli e dei concerti in programma. Verificare sul sito ufficiale.',
      officialSite: 'https://kudowa.pl',
      accessibility: 'La platea al piano terra dispone di accesso comodo dal parco; la galleria superiore è raggiungibile solo tramite scale interne.',
      tips: 'Controllare la bacheca davanti alla facciata o il programma culturale locale perché spesso si tengono concerti pomeridiani o serali molto accessibili anche in stagione intermedia.',
      practicalSummary:
        'Il Teatro Termale di Kudowa-Zdrój è sempre ammirabile esternamente nel Parco Termale, mentre l’ingresso in sala dipende dalla programmazione di spettacoli, concerti e dal Festival estivo di Moniuszko. Orari della biglietteria e calendario degli eventi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A Kudowa soggiornò ripetutamente lo statista britannico Winston Churchill all’inizio del Novecento come ospite di cure, proprio negli anni dell’inaugurazione dei nuovi padiglioni termali.',
      'La passeggiata adiacente al teatro custodisce un piccolo "Viale delle Stelle" dedicato ai grandi cantanti e direttori d’orchestra del Festival di Moniuszko.'
    ],
    nearbyPlaceIds: ['terme-kudowa-museo-dei-giocattoli', 'terme-kudowa-cappella-delle-ossa', 'klodzk-parco-nazionale-dei-monti-stolowe']
  },
  {
    id: 'terme-kudowa-museo-dei-giocattoli',
    cityId: 'terme-klodzkie',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Kudowa: Museo dei Giocattoli',
    namePl: 'Muzeum Zabawek',
    zone: 'Kudowa-Zdrój, Duszniki-Zdrój, Polanica-Zdrój, Lądek-Zdrój (località termali)',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 50.4386,
    lon: 16.2397,
    description: {
      presentation:
        'Affacciato lungo l’elegante viale centrale di Kudowa-Zdrój proprio di fronte al margine del Parco Termale, il Museo dei Giocattoli "Bajka" (Muzeum Zabawek) custodisce la più grande esposizione di giocattoli storici della Polonia, riunendo oltre tremila pezzi che attraversano tre secoli di infanzia europea. Il percorso, disposto in una serie di ambienti colorati e densi di meraviglia, spazia dalle antichissime statuette in terracotta della tradizione classica e dai soldatini di piombo dell’Ottocento fino alle elaboratissime case delle bambole in miniatura fornite di stoviglie in porcellana, alle ferrovie elettriche d’epoca, ai teatrini di marionette, alle bambole in bisquit tedesco e alle ricostruzioni di un’intera aula scolastica dei primi del Novecento. Non manca inoltre una sezione dedicata ai giocattoli popolari polacchi in legno intagliato e ai personaggi animati della televisione degli anni Sessanta-Ottanta, capace di suscitare autentica nostalgia nei visitatori adulti ed entusiasmo nei più piccoli.',
      historicalContext:
        'Il museo è nato nel 2002 per volontà dei collezionisti privati Maria e Mirosław Ozierański, i quali dopo aver avviato la prima esposizione a Karpacz nel 1995 hanno trasformato la loro raccolta personale quarantennale in un vero polo culturale nella città termale di Kudowa-Zdrój. La collezione si è costantemente arricchita attraverso acquisti presso aste storiche europee, donazioni familiari polacche e ricerche nell’artigianato tradizionale dei Sudeti e dei Carpazi, raggiungendo dimensioni tali da richiedere l’apertura di sedi sorelle e da diventare una delle attrazioni più visitate della Terra di Kłodzko.',
      artAndArchitecture:
        'Allestimento museografico tematico distribuito in numerose stanze illuminate da vetrine ravvicinate ad altezza di sguardo tanto di adulti quanto di bambini.',
      visitExperience:
        'Visita divertente, nostalgica e ricchissima di dettagli minuti; particolarmente preziosa in giorni di pioggia o per alternare natura e cultura nei viaggi in famiglia.'
    },
    highlights: [
      {
        title: 'Case delle bambole ottocentesche e aula scolastica antica',
        detail:
          'Alcune vetrine mostrano interni domestici in scala ridotta arredati con minuscoli pianoforti, servizi in porcellana slesiana, cucine a carbone funzionanti e banchi scolastici con lavagnette di ardesia originali.'
      },
      {
        title: 'Trenini di latta, orsacchiotti e giocattoli di latta meccanici',
        detail:
          'Una ricchissima serie di giocattoli a molla prodotti tra Norimberga, Praga e la Polonia tra XIX e XX secolo testimonia l’ingegno meccanico dell’era pre-elettronica.'
      },
      {
        title: 'Giocattoli popolari in legno e sezione "Dobranocka"',
        detail:
          'Uccellini cinguettanti, cavallini a dondolo dei montanari polacchi e i celebri personaggi delle fiabe televisive polacche come Miś Uszatek completano il viaggio nella memoria.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Via Zdrojowa 46B nel cuore centrale di Kudowa-Zdrój, a due minuti a piedi dal Teatro Termale e dal parco.',
      publicTransport: 'Fermata autobus centrali di Kudowa-Zdrój a poche centinaia di metri lungo Ulica Zdrojowa.',
      openingHoursNote: 'Aperto solitamente tutti i giorni tutto l’anno con orari più estesi durante la stagione estiva. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso con riduzioni per bambini, studenti e famiglie. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumzabawek.pl',
      accessibility: 'Alcuni piani o passaggi tra le sale storiche dell’edificio possono presentare scale interne; informarsi alla cassa per esigenze specifiche.',
      tips: 'Prendersi tempo per leggere le didascalie sugli antichi materiali (cartapesta, stagno, porcellana e latta litografata) e abbinare la sosta al vicino Ekocentrum del Parco Nazionale.',
      practicalSummary:
        'Il Museo dei Giocattoli di Kudowa-Zdrój apre di norma quotidianamente durante tutto l’anno con estensione d’orario estiva. La presenza di gradini interni tra le sale può limitare la fruizione completa in carrozzina. Tariffe aggiornate, agevolazioni familiari ed eventuali chiusure festive vanno verificate sul sito ufficiale.'
    },
    curiosities: [
      'Tra i pezzi più antichi e rari custoditi nelle teche figura una collezione di soldatini e giocattoli miniaturizzati provenienti da oltre un secolo e mezzo fa, oltre a preziose bambole giapponesi tradizionali.',
      'La sala della vecchia classe scolastica ricostruisce esattamente un’aula d’inizio Novecento in cui i bambini potevano scrivere con il gesso o osservare i vecchi pallottolieri in legno.'
    ],
    nearbyPlaceIds: ['terme-kudowa-teatro-termale', 'terme-kudowa-cappella-delle-ossa', 'klodzk-parco-nazionale-dei-monti-stolowe']
  }
];
