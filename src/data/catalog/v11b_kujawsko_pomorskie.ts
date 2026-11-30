import { Place } from '../../types/guide';

export const PLACES_V11B: Place[] = [
  // ============================================================================
  // KUJAWSKO-POMORSKIE (CUIAVIA-POMERANIA) — PARTE 2: CHEŁMNO, GRUDZIĄDZ, CIECHOCINEK, INOWROCŁAW (8 luoghi)
  // ============================================================================
  {
    id: 'torun-chelmno-centro-medievale-e-mura',
    cityId: 'torun',
    voivodeshipId: 'cuiavia-pomerania',
    nameIt: 'Chełmno: Centro medievale e mura',
    namePl: 'Stare Miasto i mury',
    zone: 'Chełmno e Valle della Bassa Vistola',
    type: 'quartiere',
    stars: 2,
    categories: ['storico'],
    lat: 53.3489,
    lon: 18.4253,
    description: {
      presentation:
        'Arroccata su un’altura morenica a picco sull’ampia valle della Vistola, Chełmno è una delle città medievali meglio conservate della Polonia settentrionale, celebre per il suo reticolo viario duecentesco ortogonale quasi intatto e per la straordinaria cinta muraria in mattoni rossi che corre per oltre due chilometri attorno al centro storico. Definita "la città degli innamorati" per il culto delle reliquie di San Valentino custodite nella parrocchiale, incanta per l’armonia delle sue proporzioni e per la tranquillità delle vie lastricate. Al centro del grande Rynek a scacchiera si erge l’elegante Municipio rinascimentale cinquecentesco, sormontato da un attico ornato di volute e da una snella torre dell’orologio, attorno al quale si allineano case borghesi sette-ottocentesche e un fitto skyline di chiese gotiche in mattoni erette dagli ordini mendicanti e dai cavalieri teutonici.',
      historicalContext:
        'Dopo aver ottenuto nel 1233 dall’Ordine Teutonico il fondamentale privilegio giuridico noto come Diritto di Chełmno (Chełmińskie Prawo, modello per oltre duecento città della Prussia e della Masovia, inclusa Varsavia e Toruń), l’insediamento venne spostato sull’attuale collina attorno al 1250 e cinto di robuste mura tra la fine del XIII e il XIV secolo. Membro della Lega Anseatica e poi sede di una celebre accademia sotto il Regno di Polonia dal 1466, perse centralità commerciale in età moderna, preservando così pressoché intatta l’impronta gotica originaria.',
      artAndArchitecture:
        'Esempio da manuale di pianificazione urbana medievale a scacchiera racchiusa entro mura difensive quasi continue con 23 torri superstiti, la monumentale Porta di Grudziądz (Brama Grudziądzka) e il municipio rinascimentale del 1567–1572.',
      visitExperience:
        'Passeggiata distesa tra il Rynek, la Porta di Grudziądz e il camminamento lungo le mura occidentali con ampie vedute sulla pianura alluvionale della Vistola.'
    },
    highlights: [
      {
        title: 'Cinta Muraria Medievale e Porta di Grudziądz',
        detail:
          'Lungo il perimetro del centro storico sopravvive quasi l’intero anello delle fortificazioni trecentesche in mattoni, scandito da torri semicilindriche come la Torre delle Polveri e dalla maestosa Brama Grudziądzka con coronamento rinascimentale.'
      },
      {
        title: 'Municipio Rinascimentale (Ratusz) sul Rynek',
        detail:
          'Eretto nel Cinquecento su basi gotiche, domina la piazza centrale con il suo alto attico polacco, la torre slanciata e l’antica asta di ferro ("pręt chełmiński") murata sulla facciata come campione ufficiale di misura lineare medievale.'
      },
      {
        title: 'Conventi Gotici lungo il Perimetro Urbano',
        detail:
          'Oltre alla parrocchiale, il profilo collinare di Chełmno è disegnato dalle chiese gotiche dei Francescani, dei Domenicani e dal grande complesso cistercense-benedettino affacciato sui bastioni occidentali.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore',
      locationAndAccess: 'Circa 45 km a nord di Toruń lungo la strada nazionale DK91 verso Danzica.',
      publicTransport: 'Autobus regionali diretti da Toruń, Bydgoszcz e Grudziądz (Chełmno non ha collegamenti ferroviari passeggeri diretti nel centro; la stazione più comoda per il bus è Świecie o Toruń).',
      openingHoursNote: 'Il centro storico e i bastioni lungo le mura sono accessibili a tutte le ore; il Museo della Terra di Chełmno nel Municipio osserva chiusura settimanale (di norma il lunedì). Verificare sul sito ufficiale.',
      ticketsNote: 'Passeggiata urbana e cinta muraria gratuite; biglietto contenuto per il Museo della Terra di Chełmno nel Municipio. Verificare sul sito ufficiale.',
      officialSite: 'https://www.chelmno.pl',
      accessibility: 'Il Rynek è pianeggiante, ma la salita dalla valle della Vistola e i tratti acciottolati lungo le mura richiedono calzature comode.',
      tips: 'Cercare sulla parete ovest del Municipio l’antica verga metallica della misura di Chełmno ("pręt chełmiński" di circa 4,35 metri), usata nel Medioevo dai geometri di tutta la Prussia polacca.',
      practicalSummary:
        'Il centro storico di Chełmno e i camminamenti esterni lungo le mura medievali sono sempre visitabili gratuitamente; i bus regionali da Toruń e Bydgoszcz fermano a breve distanza dal Rynek. Per visitare il museo civico nel Municipio verificare orari e tariffe sul sito ufficiale.'
    },
    curiosities: [
      'Il "Diritto di Chełmno" (1233) rappresentò uno dei codici civici più influenti dell’Europa centro-orientale e la sua unità di misura ufficiale, il "pręt chełmiński", è ancora fissata sulla facciata del Municipio.',
      'Dal XIX secolo il Municipio ospita sul tetto la campana storica e il Rynek funge da salotto per le celebrazioni annuali del 14 febbraio, quando la città si trasforma nella "Capitale degli Innamorati".'
    ],
    nearbyPlaceIds: ['torun-chelmno-chiesa-dellassunzione', 'torun-chelmno-parco', 'torun-grudziadz-granai-e-fortificazioni']
  },
  {
    id: 'torun-chelmno-chiesa-dellassunzione',
    cityId: 'torun',
    voivodeshipId: 'cuiavia-pomerania',
    nameIt: 'Chełmno: Chiesa dell’Assunzione',
    namePl: 'Kościół Wniebowzięcia NMP',
    zone: 'Chełmno e Valle della Bassa Vistola',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 53.3496,
    lon: 18.4237,
    description: {
      presentation:
        'Immediatamente a nord-ovest del Rynek di Chełmno si innalza l’imponente massa in mattoni rossi della Chiesa parrocchiale dell’Assunzione della Beata Vergine Maria (Kościół Wniebowzięcia NMP), uno dei templi gotici a sala più monumentali dell’antica terra di Chełmno. Riconoscibile da lontano per l’alta facciata occidentale asimmetrica dominata dalla possente torre campanaria settentrionale, l’edificio colpisce all’interno per lo slancio verticale delle tre navate di uguale altezza coperte da volte a stella e a crociera. Sui pilastri gotici si ammirano statue trecentesche degli Apostoli di rara qualità scultorea e tracce di affreschi medievali, mentre una cappella laterale custodisce dal Medioevo un reliquiario argenteo di San Valentino, meta di pellegrini e coppie da tutta la Polonia.',
      historicalContext:
        'Edificata tra il 1280 e il 1320 ca. come chiesa parrocchiale della nuova capitale del diritto urbano teutonico, sostituì un precedente luogo di culto in legno. Nel 1466 passò sotto il patronato della Corona polacca e nei secoli XVII e XVIII ricevette altari barocchi e rococò in legno intagliato che convivono armoniosamente con le strutture gotiche.',
      artAndArchitecture:
        'Chiesa a sala gotica baltica (Hallenkirche) in mattoni a tre navate con coro allungato poligonale, slanciate bifore ad arco acuto e ciclo plastico gotico dei Dodici Apostoli sui pilastri.',
      visitExperience:
        'Interno luminoso e silenzioso di forte impatto architettonico, ideale per osservare la transizione dal gotico rigoroso trecentesco agli altari barocchi dell’altar maggiore e alla venerata reliquia di San Valentino.'
    },
    highlights: [
      {
        title: 'Ciclo scultoreo gotico degli Apostoli sui pilastri',
        detail:
          'Realizzate nella seconda metà del Trecento in pietra calcarea con tracce di policromia, le statue appoggiate su mensole figurate lungo i pilastri della navata rappresentano una delle serie plastiche medievali più pregevoli della regione.'
      },
      {
        title: 'Altare e Reliquiario di San Valentino',
        detail:
          'Custodito nell’edificio almeno dal XVII secolo (secondo tradizione locale legato ai legami ecclesiastici medievali dell’Ordine Teutonico), il frammento di reliquia è esposto nell’altare dedicato al santo patrono degli innamorati.'
      },
      {
        title: 'Fonte battesimale gotico e Torre Panoramica',
        detail:
          'All’ingresso si conserva un rarissimo fonte battesimale in calcare di Gotland della fine del XIII secolo; nella bella stagione è spesso possibile accedere alla torre campanaria per godere della vista sul Rynek e sulle anse della Vistola.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Ulica Franciszkańska 8, all’angolo nord-occidentale del Rynek di Chełmno.',
      publicTransport: 'Raggiungibile a piedi in 2 minuti dalla fermata centrale degli autobus di Chełmno.',
      openingHoursNote: 'Aperta di norma quotidianamente per la visita turistica al di fuori delle celebrazioni liturgiche (orari più estesi da maggio a settembre, spesso inclusa la salita in torre). Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla chiesa; eventuale piccolo contributo per l’accesso alla torre panoramica. Verificare sul sito ufficiale.',
      officialSite: 'https://www.chelmno.pl',
      accessibility: 'Navata accessibile a livello dal portale principale; la salita sulla torre avviene su strette scale storiche.',
      tips: 'Osservare attentamente i capitelli e le mensole sotto le statue degli Apostoli per cogliere i dettagli grotteschi e vegetali scolpiti dai lapicidi trecenteschi.',
      practicalSummary:
        'La Chiesa dell’Assunzione di Chełmno si trova a due passi dal Rynek ed è visitabile gratuitamente tutti i giorni fuori dagli orari delle messe. Per verificare l’apertura stagionale della torre campanaria o visite guidate parrocchiali, consultare il sito ufficiale della città o della parrocchia.'
    },
    curiosities: [
      'La facciata occidentale presenta una sola torre completata a nord perché il progetto originario a due torri simmetriche non fu mai portato a termine a causa di problemi statici e finanziari nel XIV secolo.',
      'Il fonte battesimale in pietra di Gotland testimonia gli intensi scambi commerciali anseatici via mare e fiume tra la Svezia e i porti sulla Vistola già alla fine del Duecento.'
    ],
    nearbyPlaceIds: ['torun-chelmno-centro-medievale-e-mura', 'torun-chelmno-parco', 'torun-grudziadz-granai-e-fortificazioni']
  },
  {
    id: 'torun-chelmno-parco',
    cityId: 'torun',
    voivodeshipId: 'cuiavia-pomerania',
    nameIt: 'Chełmno: Parco',
    namePl: 'Park Nowe Planty / Park Pamięci',
    zone: 'Chełmno e Valle della Bassa Vistola',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 53.3508,
    lon: 18.4201,
    description: {
      presentation:
        'Subito all’esterno della cinta muraria medievale che corona il promontorio di Chełmno, l’anello verde dei parchi cittadini — tra cui il suggestivo Park Nowe Planty e i terrazzamenti boscosi di Park Pamięci i Tolerancji lungo il ciglio della scarpata — abbraccia il centro storico come una cornice naturale protesa verso l’ampia pianura della Vistola. Passeggiando lungo i viali alberati ombreggiati da tigli, faggi e castagni secolari, lo sguardo spazia dalle cortine di mattoni rossi delle mura e delle torri medievali fino al nastro argenteo del grande fiume e alle torbiere del Parco Paesaggistico della Valle della Bassa Vistola. È il polmone verde dove rilassarsi dopo la visita ai monumenti cittadini e cogliere da punti panoramici privilegiati il celebre profilo turrito di Chełmno.',
      historicalContext:
        'Analogamente ai celebri Planty di Cracovia, i giardini perimetrali di Chełmno furono sistemati tra la fine dell’Ottocento e i primi decenni del Novecento sulle scarpate esterne e negli antichi fossati difensivi che avevano perso funzione militare, trasformando la cintura fortificata in passeggiata pubblica paesaggistica.',
      artAndArchitecture:
        'Sistema di viali verdi lungo il versante della collina storica con belvederi panoramici, scalinate storiche in mattoni e scorci continui sulle mura gotiche.',
      visitExperience:
        'Camminata rilassante di mezza giornata o di fine pomeriggio, particolarmente suggestiva al tramonto quando le mura in mattoni si accendono di luce calda sopra la valle fluviale.'
    },
    highlights: [
      {
        title: 'Terrazza Panoramica sulla Valle della Vistola',
        detail:
          'Dai belvederi lungo il margine nord-occidentale dei parchi si abbracciano in un solo colpo d’occhio le anse della Vistola, le zone golenali e le campagne della Pomerania.'
      },
      {
        title: 'Passeggiata ai Piedi delle Mura Trecentesche',
        detail:
          'I sentieri perimetrali costeggiano dall’esterno le cortine murarie, la Torre delle Polveri e il complesso conventuale delle Suore della Carità sul lato occidentale.'
      },
      {
        title: 'Connessione al Parco delle Miniatura dei Castelli Teutonici',
        detail:
          'All’interno di Park Pamięci si incontra un percorso didattico all’aperto dedicato ai castelli della terra di Chełmno che introduce alla storia delle roccaforti fluviali.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Lungo il perimetro occidentale e settentrionale delle mura di Chełmno, subito dietro la parrocchiale e il convento.',
      publicTransport: '5 minuti a piedi dal Rynek e dalla fermata autobus centrale di Chełmno.',
      openingHoursNote: 'Parco pubblico sempre aperto 24 ore su 24 durante tutto l’anno.',
      ticketsNote: 'Ingresso gratuito.',
      officialSite: 'https://www.chelmno.pl',
      accessibility: 'Viali principali ampi e pavimentati; alcuni collegamenti con il fondo della scarpata presentano dislivelli e gradinate.',
      tips: 'Percorrere l’anello completo al tramonto partendo dalla Porta di Grudziądz per fotografare la silhouette delle chiese e delle mura di Chełmno immersa nel verde.',
      practicalSummary:
        'I parchi perimetrali di Chełmno circondano gratuitamente il centro storico lungo il bordo della scarpata sulla Vistola e sono sempre accessibili a piedi dal Rynek senza biglietto né vincoli d’orario.'
    },
    curiosities: [
      'Il profilo di Chełmno visto dai prati e dai parchi sotto le mura occidentali vale alla cittadina l’appellativo di "Carcassonne polacca" o "piccola Cracovia del Nord".'
    ],
    nearbyPlaceIds: ['torun-chelmno-centro-medievale-e-mura', 'torun-chelmno-chiesa-dellassunzione', 'torun-grudziadz-granai-e-fortificazioni']
  },
  {
    id: 'torun-grudziadz-granai-e-fortificazioni',
    cityId: 'torun',
    voivodeshipId: 'cuiavia-pomerania',
    nameIt: 'Grudziądz: Granai e fortificazioni',
    namePl: 'Spichlerze',
    zone: 'Chełmno e Valle della Bassa Vistola',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 53.4892,
    lon: 18.7469,
    description: {
      presentation:
        'A metà strada tra Toruń e Malbork, il profilo di Grudziądz visto dalla sponda opposta della Vistola è tra le vedute urbane più spettacolari di tutta la Polonia: una compatta cortina continua di trenta altissimi granai gotici e barocchi in mattoni rossi innalzati direttamente sulla ripida scarpata sopra il fiume. Chiusa nella sua base da contrafforti massicci alti fino a sei piani verso l’acqua e di appena due piani sul lato della strada cittadina, questa muraglia mercantile svolgeva una duplice funzione unica al mondo: custodire migliaia di tonnellate di grano diretto verso Danzica e allo stesso tempo fungere da bastione difensivo lungo il fronte fluviale. Poco più a nord e sulla collina sovrastante, la città completa il suo imponente passato militare con la Torre Klimek ricostruita sulla rocca teutonica e con la vasta Cittadella prussiana settecentesca.',
      historicalContext:
        'Sorta attorno a un guado sulla Vistola e fortificata dall’Ordine Teutonico dal XIII secolo, Grudziądz crebbe grazie al commercio fluviale dei cereali della Cuiavia e della grande proprietà terriera polacca verso i mercanti di Danzica. I celebri granai lungo Ulica Spichrzowa furono costruiti tra il XIV e il XVII secolo (ricostruiti dopo incendi e guerre, in particolare dopo i gravi danni del 1945), mentre nel 1776 Federico II di Prussia avviò poco a nord la monumentale fortezza della Cittadella.',
      artAndArchitecture:
        'Complesso architettonico unico di edifici utilitari gotici e post-medievali in mattoni con murature a contrafforte sulla scarpata fluviale, affiancato dalle porte medievali (Brama Wodna) e dall’imponente sistema bastionatodi età moderna della Cittadella.',
      visitExperience:
        'Passeggiata suggestiva prima lungo il viale lungofiume per ammirare dal basso la parete ciclopica dei granai, poi tra i vicoli interni di Ulica Spichrzowa e la collina del castello (Góra Zamkowa).'
    },
    highlights: [
      {
        title: 'La Cortina dei Granai (Spichlerze nad Wisłą)',
        detail:
          'Ventisei edifici storici comunicanti disposti su Ulica Spichrzowa che formano una facciata monumentale in mattoni sul fiume: alcuni ospitano oggi il Museo Civico "Ks. dr. Władysław Łęga" con mostre di archeologia, arte sacra e storia della cavalleria.'
      },
      {
        title: 'Collina del Castello e Torre Klimek',
        detail:
          'Sull’altura all’estremità nord dei granai sorgono le vestigia del castello teutonico e la ricostruita torre cilindrica Klimek, dalla cui terrazza sommitale si domina l’intero corso della Bassa Vistola.'
      },
      {
        title: 'Cittadella di Grudziądz e Porta d’Acqua (Brama Wodna)',
        detail:
          'La Brama Wodna immette direttamente dal centro medievale verso l’argine della Vistola, mentre a un paio di chilometri a nord la grande fortezza settecentesca della Cittadella offre visite storiche alle casematte in giorni dedicati.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore',
      locationAndAccess: 'Centro storico di Grudziądz lungo Ulica Spichrzowa, Błonia Nadwiślańskie e Góra Zamkowa (ca. 60 km a nord di Toruń).',
      publicTransport: 'Collegamenti ferroviari regionali da Toruń Główny, Bydgoszcz (via Laskowice Pomorskie) e Malbork fino alla stazione Grudziądz, distante 15 min a piedi dal centro storico.',
      openingHoursNote: 'Il lungofiume e la cortina esterna dei granai sono sempre visibili; il Museo nei Granai chiude generalmente il lunedì, mentre la Cittadella è visitabile in orari e giornate specifiche. Verificare sul sito ufficiale.',
      ticketsNote: 'Vista esterna, Błonia sulla Vistola e accesso alla Torre Klimek spesso gratuiti o con ingresso museale contenuto per le sale del Museo nei Granai e la Cittadella. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.grudziadz.pl',
      accessibility: 'Il lungofiume inferiore è comodo e pianeggiante; il passaggio dal lungofiume ai vicoli superiori presenta pendenze e gradini, così come la salita alla Torre Klimek.',
      tips: 'Scendere assolutamente sui prati dei Błonia Nadwiślańskie al livello della Vistola o attraversare il ponte stradale/ferroviario: è dal basso o dalla sponda sinistra che la muraglia dei granai rivela tutta la sua imponenza.',
      practicalSummary:
        'I granai sulla Vistola e la Torre Klimek si visitano in autonomia tutto l’anno arrivando in treno regionale alla stazione di Grudziądz. Per accedere alle sale espositive del Museo nei Granai e alle visite guidate della Cittadella settecentesca, controllare calendario e tariffe sul sito ufficiale.'
    },
    curiosities: [
      'I granai erano progettati in modo ingegnoso per lo scarico rapido: il grano arrivava dai carri agricoli sull’ingresso superiore al livello della città vecchia e scivolava attraverso condotti lignei interni direttamente sulle chiatte ormeggiate sulla Vistola molti metri più in basso.',
      'Nel periodo tra le due guerre Grudziądz ospitò la prestigiosa Scuola di Applicazione della Cavalleria polacca, celebrata in una ricca sezione del museo cittadino.'
    ],
    nearbyPlaceIds: ['torun-chelmno-centro-medievale-e-mura', 'torun-citta-medievale', 'malbork-castello']
  },
  {
    id: 'torun-ciechocinek-torri-graduate',
    cityId: 'torun',
    voivodeshipId: 'cuiavia-pomerania',
    nameIt: 'Ciechocinek: Torri graduate',
    namePl: 'Tężnie solankowe',
    zone: 'Ciechocinek e Città Termali della Cuiavia',
    type: 'monumento',
    stars: 1,
    categories: ['ambientale'],
    lat: 52.8851,
    lon: 18.7848,
    description: {
      presentation:
        'A soli venticinque chilometri a sud-est di Toruń, la celebre località termale di Ciechocinek custodisce il più grande complesso di torri di graduazione salina in legno d’Europa: tre colossali strutture lunghe complessivamente oltre millesettecento metri e alte quasi sedici metri che si ergono nel verde come gigantesche cattedrali d’ingegneria idraulica ottocentesca. Costruite con migliaia di tronchi di pino e fitte pareti di fascine di prugnolo selvatico, ricevono in sommità l’acqua termale salmastra pompata dal sottosuolo e la lasciano colare goccia dopo goccia tra i rami spinosi: il vento e il sole trasformano così l’aria tutt’attorno in un aerosol marino naturale ricchissimo di iodio, bromo e sali minerali benefici per le vie respiratorie.',
      historicalContext:
        'Ideate dallo scienziato Stanisław Staszic e progettate dall’ingegnere Jakub Graff come impianti industriali per concentrare la salamoia prima della bollitura nelle vicine saline reali, le prime due torri furono costruite nel 1824–1828 e la terza nel 1859. Ben presto gli abitanti e i medici notarono gli straordinari effetti curativi della nebbia salina attorno alle fascine, facendo nascere uno dei parchi termali più amati della Polonia.',
      artAndArchitecture:
        'Monumentale architettura industriale in legno di rovere e pino riempita di fascine di prugnolo (tarnina), disposta a ferro di cavallo con camminamenti panoramici sommitale su alcune campate.',
      visitExperience:
        'Passeggiata lenta lungo i marciapiedi in legno ai piedi delle torri respirando la brezza iodata e salendo, nei mesi di apertura, sulle passerelle superiori per osservare i canali di distribuzione della salamoia.'
    },
    highlights: [
      {
        title: 'Torri di Graduazione I, II e III in legno e prugnolo',
        detail:
          'Le tre immense palizzate lunghe rispettivamente 648 m, 719 m e 333 m formano un microclima salmastro unico nell’entroterra polacco, avvolto da una leggera foschia profumata di pino e salamoia.'
      },
      {
        title: 'Passerelle Panoramiche in Sommità',
        detail:
          'Nella stagione calda una sezione delle torri consente di salire lungo le scale lignee fino alla terrazza superiore a quasi 16 metri d’altezza, accanto ai trogoli di distribuzione dell’acqua minerale.'
      },
      {
        title: 'Salina Ottocentesca (Warzelnia Soli)',
        detail:
          'Poco oltre le torri si erge lo stabilimento storico dove l’acqua già concentrata per evaporazione naturale veniva cristallizzata nelle grandi padelle metalliche per produrre il celebre sale da tavola e il fango terapeutico di Ciechocinek.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Ulica Tężniowa a Ciechocinek, circa 25 km a sud-est di Toruń lungo la valle della Vistola.',
      publicTransport: 'Autobus frequenti da Toruń e da Aleksandrów Kujawski (stazione ferroviaria principale sulla linea Toruń–Łódź, da cui partono navette e bus locali per Ciechocinek).',
      openingHoursNote: 'L’area esterna attorno alle torri è accessibile tutto l’anno; la distribuzione attiva della salamoia e l’accesso alle passerelle superiori operano di norma dalla primavera all’autunno. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso contenuto per l’area recintata delle torri di graduazione (spesso gratuita in inverno quando le pompe sono spente) e supplemento per la salita in sommità. Verificare sul sito ufficiale.',
      officialSite: 'https://www.ciechocinek.pl',
      accessibility: 'Il percorso pianeggiante lungo la base delle torri è comodo e privo di barriere; l’eventuale salita alle terrazze superiori avviene solo tramite scale lignee.',
      tips: 'Visitare le torri nelle giornate di sole leggermente ventilate tra maggio e settembre, quando l’evaporazione della salamoia crea al meglio l’effetto "brezza marina" nel cuore della Polonia.',
      practicalSummary:
        'Le torri graduate di Ciechocinek si raggiungono facilmente in bus da Toruń o da Aleksandrów Kujawski. La fascia attiva di pompaggio dell’acqua salina e l’apertura delle passerelle panoramiche sono stagionali: verificare orari e biglietti sul sito ufficiale della stazione termale.'
    },
    curiosities: [
      'Nel XIX secolo le torri servivano esclusivamente a risparmiare carbone per le caldaie delle saline: grazie all’evaporazione naturale sul prugnolo, la concentrazione di sale passava da circa il 5% a oltre il 16–25% prima ancora della bollitura.'
    ],
    nearbyPlaceIds: ['torun-ciechocinek-parco-termale', 'torun-ciechocinek-fontana-grzybek', 'torun-citta-medievale']
  },
  {
    id: 'torun-ciechocinek-parco-termale',
    cityId: 'torun',
    voivodeshipId: 'cuiavia-pomerania',
    nameIt: 'Ciechocinek: Parco termale',
    namePl: 'Park Zdrojowy',
    zone: 'Ciechocinek e Città Termali della Cuiavia',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 52.8788,
    lon: 18.7867,
    description: {
      presentation:
        'Disegnato nel cuore di Ciechocinek attorno alle storiche architetture termali ottocentesche e primo-novecentesche, il Park Zdrojowy rappresenta un magnifico giardino paesaggistico all’inglese di oltre diciannove ettari, celeberrimo in tutta la Polonia per i suoi immensi tappeti floreali geometrici rinnovati a ogni stagione. Viali sinuosi costeggiati da alberi monumentali — tra cui aceri campestri, ginkgo biloba, querce e un imponente boschetto di pini — conducono alla sala delle acque minerali in legno intagliato (Pijalnia Wód Mineralnych) e all’elegante conchiglia acustica per concerti all’aperto (Muszla Koncertowa) in stile svizzero-termale. L’atmosfera sospesa tra eleganza mitteleuropea e rituali di villeggiatura trasforma ogni passeggiata in un tuffo nella storia delle grandi stazioni climatiche dell’Ottocento.',
      historicalContext:
        'Sistemato progressivamente a partire dal 1875 su progetto dell’architetto paesaggista Franciszek Szanior su terreni paludosi bonificati, il parco crebbe attorno al primo stabilimento balneare (1836) e alla sala di mescita delle acque in stile svizzero costruita nel 1880–1881 per accogliere l’élite di Varsavia e della Polonia centrale.',
      artAndArchitecture:
        'Giardino termale storico ottocentesco con edifici balneari in legno traforato in stile svizzero ("Pijalnia Wód"), padiglione musicale ligneo, serre storiche e parterre floreali ornamentali.',
      visitExperience:
        'Passeggiata tranquilla tra aiuole multicolori, degustazione di acque minerali termali nella storica veranda vetrata della Pijalnia e soste ai tavolini dei caffè tra i viali ombreggiati.'
    },
    highlights: [
      {
        title: 'Pijalnia Wód Mineralnych ("Kursaal") del 1880',
        detail:
          'Raffinato padiglione in legno traforato e vetri policromi con veranda allungata, dove tuttora si possono assaggiare le acque minerali naturali ricche di cloruri e microelementi.'
      },
      {
        title: 'Tappeti Floreali e Orologio di Fiori',
        detail:
          'Oltre al celebre orologio floreale funzionante poco distante lungo il viale centrale, il parco sfoggia ogni estate migliaia di begonie e piante ornamentali disposte in disegni araldici e geometrici.'
      },
      {
        title: 'Muszla Koncertowa e Fontana di Biancaneve',
        detail:
          'La conchiglia acustica in legno ospita concerti pomeridiani estivi di musica classica e operetta, circondata da querce monumentali e piccole fontane d’epoca.'
      }
    ],
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Centro di Ciechocinek tra ul. Nieszawska e ul. Zdrojowa, collegato alle torri graduate dal viale pedonale alberato.',
      publicTransport: 'Fermata principale degli autobus di Ciechocinek a pochi minuti a piedi dall’ingresso del parco.',
      openingHoursNote: 'Il parco è accessibile gratuitamente a tutte le ore; la Pijalnia Wód Mineralnych segue orari di apertura diurni tutto l’anno. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso al parco gratuito; eventuale modesto ticket di accesso alla Pijalnia Wód o per l’acquisto delle acque minerali. Verificare sul sito ufficiale.',
      officialSite: 'https://www.ciechocinek.pl',
      accessibility: 'Terreno completamente pianeggiante e dotato di viali ampi e ben pavimentati, adatto a ogni visitatore.',
      tips: 'Proseguire dal parco verso sud lungo ul. Nieszawska e ul. Kopernika per ammirare anche le storiche ville termali in legno della fine dell’Ottocento.',
      practicalSummary:
        'Il Park Zdrojowy di Ciechocinek si trova nel centro cittadino, a poca distanza a piedi dalle torri di graduazione, ed è aperto gratuitamente tutto l’anno; verificare gli orari della storica Pijalnia sul sito comunale.'
    },
    curiosities: [
      'Per la spettacolarità delle composizioni orticole, i giardinieri di Ciechocinek piantano ogni primavera oltre centomila fiori nei celebri "dywany kwiatowe" (tappeti floreali) della città termale.'
    ],
    nearbyPlaceIds: ['torun-ciechocinek-torri-graduate', 'torun-ciechocinek-fontana-grzybek', 'bydgoszcz-inowroclaw-terme']
  },
  {
    id: 'torun-ciechocinek-fontana-grzybek',
    cityId: 'torun',
    voivodeshipId: 'cuiavia-pomerania',
    nameIt: 'Ciechocinek: Fontana Grzybek',
    namePl: 'Fontanna Grzybek',
    zone: 'Ciechocinek e Città Termali della Cuiavia',
    type: 'monumento',
    stars: 1,
    categories: ['artistico'],
    lat: 52.8797,
    lon: 18.7825,
    description: {
      presentation:
        'In pieno centro cittadino a Ciechocinek, all’incrocio tra il grande viale delle torri e la zona del Park Zdrojowy, la Fontana "Grzybek" ("il Funghetto") costituisce il simbolo più amato e riconosciuto della città termale. Realizzata nel 1926 su progetto dell’architetto Jerzy Raczyński proprio al di sopra della storica sorgente termale numero 11 scavata a oltre quattrocento metri di profondità, la struttura unisce una pratica funzione idraulica a una graziosa estetica déco-termale: la sua caratteristica cupola a ombrello di pietra chiara lascia scivolare un velo continuo d’acqua salmastra lungo i bordi nella grande vasca circolare, trasformando l’intera piazzetta circostante in un naturale inalatore all’aperto dove residenti e viaggiatori sostano sulle panchine a respirare l’aria salina.',
      historicalContext:
        'Perforata nei primi decenni del Novecento per captare nuove falde di acqua termale minerale (la fonte n. 11 raggiunge 415 metri di profondità), l’erogazione venne incorniciata nel 1926 dalla celebre fontana progettata da Raczyński, divenuta subito il punto d’incontro per eccellenza della stazione climatica tra le due guerre e nel dopoguerra.',
      artAndArchitecture:
        'Fontana monumentale interbellica a cappello circolare su colonna centrale in pietra chiara e cemento artistico, progettata come inalatorio urbano scoperto attorno al pozzo termale n. 11.',
      visitExperience:
        'Tappa breve ma imperdibile lungo la passeggiata tra il Park Zdrojowy e le torri graduate, spesso animata da musica e venditori ambulanti nei mesi caldi.'
    },
    highlights: [
      {
        title: 'La Cupola a Fungo e l’Inalatorio Naturale',
        detail:
          'L’acqua salina fuoriesce dall’alto del capitello circolare scendendo a cascata continua e vaporizzando micro-goccioline ricche di iodio e cloruro di sodio nell’aria della piazzetta.'
      },
      {
        title: 'Il Grande Viale Termale e il Tappeto Floreale',
        detail:
          'Dalla fontana parte il lungo viale alberato che collega il cuore urbano di Ciechocinek direttamente all’area delle torri di graduazione salina.'
      },
      {
        title: 'Architetture Balneari Storiche circostanti',
        detail:
          'Tutt’intorno si affacciano edifici termali tra cui il monumentale Stabilimento IV (Łazienki IV) e la passeggiata dei caffè storici di Ciechocinek.'
      }
    ],
    practical: {
      recommendedTime: '15–20 minuti (come tappa della passeggiata termale)',
      locationAndAccess: 'Plac Kościuszki / incrocio tra ul. Zdrojowa e ul. Tężniowa nel centro pedonale di Ciechocinek.',
      publicTransport: 'A 3 minuti a piedi dalla fermata centrale dei bus di Ciechocinek.',
      openingHoursNote: 'Piazza sempre accessibile; il getto d’acqua salina della fontana è attivo dalla primavera all’autunno e chiuso nei mesi invernali per evitare il gelo. Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso libero e gratuito.',
      officialSite: 'https://www.ciechocinek.pl',
      accessibility: 'Piazza interamente pianeggiante e accessibile su pavimentazione urbana regolare.',
      tips: 'Avvicinarsi di qualche passo nelle giornate estive calde per godere della frescura istantanea dell’acqua salina vaporizzata, facendo attenzione a non bagnare gli obiettivi fotografici con lo spruzzo portato dal vento.',
      practicalSummary:
        'La Fontana Grzybek si trova al centro della passeggiata pedonale di Ciechocinek ed è sempre visibile gratuitamente; il getto termale attivo opera nella stagione mite (da primavera ad autunno).'
    },
    curiosities: [
      'Non si tratta di una semplice fontana ornamentale alimentata da acquedotto: l’acqua che scorre dal "cappello" proviene direttamente da una falda sotterranea salina a oltre 400 metri di profondità.',
      'A causa dell’altissima salinità dell’acqua, la pietra e gli arredi attorno alla fontana assumono spesso leggere incrostazioni minerali biancastre che ricordano le scogliere marine.'
    ],
    nearbyPlaceIds: ['torun-ciechocinek-parco-termale', 'torun-ciechocinek-torri-graduate']
  },
  {
    id: 'bydgoszcz-inowroclaw-terme',
    cityId: 'bydgoszcz',
    voivodeshipId: 'cuiavia-pomerania',
    nameIt: 'Inowrocław: Terme',
    namePl: 'Solanki',
    zone: 'Ciechocinek e Città Termali della Cuiavia',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 52.7905,
    lon: 18.2485,
    description: {
      presentation:
        'Nota fin dal Medioevo come città delle ricche falde saline della Cuiavia, Inowrocław custodisce sul margine occidentale del centro urbano il grande Park Solankowy ("le Saline"), un parco termale ottocentesco di oltre ottantacinque ettari dove si incontrano viali botanici, giardini tematici, impianti balneoterapici e una monumentale torre di graduazione salina a impianto poligonale. Fulcro spettacolare del parco è infatti la moderna e suggestiva Tężnia Solankowa di Inowrocław, lunga oltre trecento metri e disposta in due grandi anelli poligonali con torrette angolari e terrazza panoramica sommitale accessibile al pubblico: al centro dell’anello si sprigiona una nebbia salmastra benefica che rinfresca l’aria estiva tra aiuole fiorite e alberi secolari, affiancata dalla Pijalnia Wód "Inowrocławianka" e dai percorsi di idroterapia nei boschetti di pini.',
      historicalContext:
        'Sebbene l’estrazione del sale ad Inowrocław sia documentata dall’antichità romana e poi dal XII secolo, la stazione termale "Solanki" nacque ufficialmente nel 1875 grazie all’iniziativa di medici e imprenditori locali come il dottor Zygmunt Wilkoński, che valorizzarono le acque cloruro-sodiche e i giacimenti di torba curativa ("borowina"). Nel 2001 venne inaugurata la caratteristica torre di graduazione ad anelli, rilanciando la fama termale della città.',
      artAndArchitecture:
        'Vasto parco termale paesaggistico comprendente padiglioni sanitari in stile storicista e modernista, una sala di mescita con grotta salina ("Pijalnia Wód") e una torre di graduazione in legno di larice e fascine di prugnolo a pianta poligonale continua.',
      visitExperience:
        'Camminata distesa tra la torre di graduazione poligonale con vista dall’alto, la grotta di sale con degustazione delle acque minerali e i variopinti "Giardini dei Papaveri" (Ogrody Papieskie) del parco.'
    },
    highlights: [
      {
        title: 'Torre di Graduazione Salina ad Anelli e Terrazza Panoramica',
        detail:
          'Lunga circa 320 metri e alta 9 metri, è costruita in robusto legno di pino e larice imbottito di fascine di prugnolo e offre un comodo camminamento superiore panoramico sopra le fronde del parco.'
      },
      {
        title: 'Pijalnia Wód "Inowrocławianka" e Giardini Tematici',
        detail:
          'Nel padiglione delle acque minerali e nei viali vicini si possono assaggiare le acque naturali locali e visitare il roseto e i giardini paesaggistici curatissimi del parco.'
      },
      {
        title: 'Laghetti termali e Percorsi del Parco Solankowy',
        detail:
          'Oltre 85 ettari di prati, stagni, ponticelli e percorsi di camminata nordica immersi nel verde silenzioso a quindici minuti dal centro storico cittadino.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Park Solankowy a Inowrocław (ingressi principali lungo ul. Solankowa e ul. Świętokrzyska), ca. 45 km a sud-est di Bydgoszcz.',
      publicTransport: 'Treni frequenti da Bydgoszcz, Toruń e Poznań fino alla stazione di Inowrocław, collegata al Park Solankowy con autobus urbani o 20 minuti a piedi.',
      openingHoursNote: 'Il Park Solankowy è sempre aperto; il funzionamento della salamoia sulla torre di graduazione e l’accesso alla terrazza superiore seguono la stagione calda (aprile–ottobre). Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso al parco gratuito; piccolo biglietto per la salita sulla terrazza superiore della torre di graduazione nei periodi di apertura. Verificare sul sito ufficiale.',
      officialSite: 'https://www.inowroclaw.pl',
      accessibility: 'Il parco presenta lunghi viali pianeggianti e comodi per sedie a rotelle; l’accesso alla terrazza superiore della torre richiede scale.',
      tips: 'Completare la giornata a Inowrocław con una breve visita alla vicina Basilica romanica in pietra granitica dell’Immacolata (Kościół Imienia NMP) ai margini del centro storico, risalente alla fine del XII secolo.',
      practicalSummary:
        'Le Terme (Park Solankowy) di Inowrocław distano circa un’ora di treno o auto da Bydgoszcz e Toruń e sono aperte gratuitamente tutto l’anno. Per gli orari della terrazza superiore della torre di graduazione e della sala acque minerali consultare il sito ufficiale cittadino.'
    },
    curiosities: [
      'A differenza di Ciechocinek, la torre di graduazione di Inowrocław forma un circuito quasi chiuso di due cerchi tangenti collegati, concentrando l’aerosol salino al centro del cortile interno come un grande inalatorio naturale.',
      'Nel centro di Inowrocław l’antica chiesa romanica della Vergine Maria conserva sulle pareti esterne in granito misteriose maschere e figure apotropaiche scolpite nel XII secolo.'
    ],
    nearbyPlaceIds: ['bydgoszcz-isola-mulini', 'torun-ciechocinek-torri-graduate', 'biskupin-riserva']
  }
];
