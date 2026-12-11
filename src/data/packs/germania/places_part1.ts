import { Place } from '../../../types/guide';

export const GERMAN_PLACES_PART1: Place[] = [
  // ==================== BERLINO ====================
  {
    id: 'berlino-porta-brandeburgo',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Porta di Brandeburgo e Pariser Platz',
    namePl: 'Brandenburger Tor',
    zone: 'Mitte, Unter den Linden e Isola dei Musei',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.5163,
    lon: 13.3777,
    highlights: [
      { title: 'Quadriga di Johann Gottfried Schadow', detail: 'Gruppo bronzeo della dea della vittoria orientato verso Unter den Linden.' },
      { title: 'Colonnato dorico neoclassico', detail: 'Sei colonne per lato ispirate ai Propilei dell’Acropoli di Atene.' },
    ],
    curiosities: [
      'Durante i ventotto anni del Muro di Berlino la porta si trovava nella striscia di confine inaccessibile tra i due settori.',
    ],
    description: {
      presentation:
        'Unica porta urbana superstite delle diciotto che cingevano la Berlino settecentesca, la Porta di Brandeburgo rappresenta il simbolo assoluto della storia tedesca moderna, dalla monarchia prussiana fino alla divisione della Guerra Fredda e alla riunificazione del 1989-1990.',
      historicalContext:
        'Commissionata da Federico Guglielmo II a Carl Gotthard Langhans e completata tra il 1788 e il 1791 come arco di pace, fu spogliata della Quadriga da Napoleone nel 1806 e solennemente reintegrata dopo la sconfitta francese nel 1814. Nel novembre 1989 la folla esultante scavalcò il Muro proprio davanti a Pariser Platz.',
      artAndArchitecture:
        'Costruita in arenaria giallastra secondo un severo stile neoclassico greco, presenta dodici colonne doriche scanalate alte ventisei metri che formano cinque passaggi carrai — il centrale anticamente riservato alla famiglia reale — e fregi con le fatiche di Ercole e il corteo di pace.',
      visitExperience:
        'Pariser Platz, interamente pedonale e incorniciata dalle facciate sobrie dell’Hotel Adlon e dell’Akademie der Künste, offre il colpo d’occhio migliore sia al mattino presto verso Unter den Linden sia al tramonto con la vista che prosegue lungo la Straße des 17. Juni verso il Tiergarten.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Pariser Platz, al termine occidentale di Unter den Linden nel distretto di Mitte.',
      publicTransport: 'S-Bahn S1/S2/S25/S26 e U-Bahn U5 fermata Brandenburger Tor.',
      openingHoursNote: 'Spazio pubblico all’aperto sempre accessibile 24 ore su 24.',
      ticketsNote: 'Accesso gratuito.',
      officialSite: 'https://www.berlin.de',
      accessibility: 'Superficie interamente pianeggiante e accessibile.',
      tips: 'Abbinare la visita al vicino Reichstag e al Memoriale dell’Olocausto a cinque minuti a piedi.',
    },
  },
  {
    id: 'berlino-isola-dei-musei',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Isola dei Musei (Museumsinsel)',
    namePl: 'Museumsinsel Berlin',
    zone: 'Mitte, Unter den Linden e Isola dei Musei',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Museumsinsel (Museum Island), Berlin',
      year: 1999,
      criterion: '(ii)(iv)',
    },
    lat: 52.5219,
    lon: 13.3955,
    highlights: [
      { title: 'Altes Museum di Schinkel', detail: 'Colonnato ionico fronte Lustgarten dedicato all’antichità classica greca ed etrusca.' },
      { title: 'Alte Nationalgalerie e Bode-Museum', detail: 'Tempio della pittura romantica tedesca (Friedrich) e raccolta di scultura bizantina e rinascimentale.' },
    ],
    curiosities: [
      'Il complesso fu concepito nell’Ottocento come «acropoli delle arti» accessibile a ogni cittadino secondo gli ideali illuministici di Wilhelm von Humboldt.',
    ],
    description: {
      presentation:
        'Sulla punta settentrionale dell’isola della Sprea si estende uno dei complessi museali più straordinari d’Europa, composto da cinque edifici ottocenteschi e primo-novecenteschi progettati dai maggiori architetti prussiani e iscritti nella Lista UNESCO.',
      historicalContext:
        'Inaugurata nel 1830 con l’Altes Museum di Karl Friedrich Schinkel e completata fra il 1855 e il 1930 con il Neues Museum, la Alte Nationalgalerie, il Bode-Museum e il Pergamonmuseum, l’isola subì gravi danni bellici ed è oggi oggetto di un grandioso restauro unitario.',
      artAndArchitecture:
        'Ciascun edificio adotta un linguaggio storico calibrato alle proprie collezioni: il porticato neoclassico ionico dell’Altes Museum, i templi corinzi su alto podio della Alte Nationalgalerie e la cupola neobarocca protesa sull’acqua del Bode-Museum.',
      visitExperience:
        'Anche chi non visita tutti e cinque gli istituti interni può percorrere il colonnato sull’acqua e il moderno ingresso unificato della James-Simon-Galerie firmata da David Chipperfield, ammirando la perfetta unità urbanistica fra fiume, ponti e architetture.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno intero',
      locationAndAccess: 'Isola della Sprea a est di Unter den Linden, presso il Lustgarten.',
      publicTransport: 'U-Bahn U5 (Museumsinsel), S-Bahn Hackescher Markt o Friedrichstraße.',
      openingHoursNote: 'Generalmente martedì–domenica 10:00–18:00 (lunedì chiuso).',
      ticketsNote: 'Biglietto cumulativo giornaliero Isola dei Musei o Museumspass Berlin consigliati.',
      officialSite: 'https://www.smb.museum',
      accessibility: 'Accessibile con ascensori e servizi dedicati in tutti i plessi aperti.',
      tips: 'Prenotare le fasce orarie online sul portale dei Musei Statali di Berlino.',
    },
  },
  {
    id: 'berlino-pergamon-neues',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Neues Museum (Busto di Nefertiti) e Pergamon Panorama',
    namePl: 'Neues Museum / Pergamonmuseum',
    zone: 'Mitte, Unter den Linden e Isola dei Musei',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Museumsinsel (Museum Island), Berlin',
      year: 1999,
      criterion: '(ii)(iv)',
    },
    lat: 52.5204,
    lon: 13.3977,
    highlights: [
      { title: 'Busto di Nefertiti', detail: 'Capolavoro in calcare policromo del XIV sec. a.C. esposto sotto la cupola nord.' },
      { title: 'Restauro di David Chipperfield', detail: 'Dialogo raffinato fra mattoni storici scarni, stucchi superstiti e cemento chiaro.' },
    ],
    curiosities: [
      'Il grande corpo storico del Pergamonmuseum è interessato da un lungo cantiere di ristrutturazione pluriennale; l’area resta valorizzata dalla mostra panoramica Pergamon Panorama e dalle ali riaperte progressivamente.',
    ],
    description: {
      presentation:
        'Il Neues Museum rappresenta uno dei vertici europei dell’archeologia egizia e preistorica, celebre nel mondo per il Busto della regina Nefertiti e per l’esemplare restauro firmato da David Chipperfield.',
      historicalContext:
        'Costruito tra il 1841 e il 1859 da Friedrich August Stüler e lasciato in stato di rovina per oltre sessant’anni dopo i bombardamenti del 1945, fu riaperto nel 2009 preservando le tracce storiche delle diverse epoche.',
      artAndArchitecture:
        'Le sale ospitano la collezione egizia di Tell el-Amarna, i papiri reali, il celebre «Cappello d’Oro» di Berlino dell’età del bronzo e il patrimonio della Preistoria europea; poco distante, il Padiglione Pergamon Das Panorama di Yadegar Asisi rievoca in scala 1:1 l’antica Pergamo ellenistica in attesa della riapertura dell’altare originale.',
      visitExperience:
        'L’ingresso nella Sala Nord sotto la luce zenitale dedicata a Nefertiti è uno dei momenti più intensi di qualsiasi viaggio a Berlino; la segnaletica chiara consente di orientarsi facilmente fra reperti egizi e antichità classiche.',
    },
    practical: {
      recommendedTime: '2 ore – 2 ore 30',
      locationAndAccess: 'Bodestraße 1–3, sul lato ovest dell’Isola dei Musei.',
      publicTransport: 'U5 Museumsinsel o S-Bahn Friedrichstraße / Hackescher Markt.',
      openingHoursNote: 'Martedì–domenica 10:00–18:00; verificare sempre lo stato di apertura delle singole ali del Pergamonmuseum prima della partenza.',
      ticketsNote: 'Ingresso a fascia oraria obbligatoria su smb.museum.',
      officialSite: 'https://www.smb.museum',
      accessibility: 'Completamente accessibile con ascensori interni.',
      tips: 'Verificare sul sito ufficiale smb.museum le date aggiornate di riapertura progressiva delle sale dell’Altare di Pergamo e della Porta di Ishtar.',
    },
  },
  {
    id: 'berlino-duomo',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Duomo di Berlino (Berliner Dom)',
    namePl: 'Berliner Dom',
    zone: 'Mitte, Unter den Linden e Isola dei Musei',
    type: 'chiesa',
    stars: 1,
    categories: ['artistico', 'religioso'],
    lat: 52.5191,
    lon: 13.4011,
    highlights: [
      { title: 'Cupola panoramica esterna', detail: 'Camminamento a oltre 50 metri con vista circolare sull’Isola dei Musei e sulla Torre della TV.' },
      { title: 'Cripta degli Hohenzollern', detail: 'Quasi novanta sarcofagi e tombe dinastiche della casa regnante prussiana.' },
    ],
    description: {
      presentation:
        'Affacciato sul prato verde del Lustgarten e sulle acque della Sprea, il Duomo di Berlino è la principale chiesa evangelica storica della capitale nonché il pantheon dinastico degli Hohenzollern.',
      historicalContext:
        'Eretto per volontà di Guglielmo II fra il 1894 e il 1905 su progetto di Julius Raschdorff in sostituzione della precedente chiesa neoclassica di Schinkel, subì lo sfondamento della cupola nel 1944 e venne restaurato tra il 1975 e il 2002.',
      artAndArchitecture:
        'Monumento solenne dell’architettura neorinascimentale e neobarocca guglielmina, sfoggia tre grandi cupole in rame ossidato e un’aula ottagonale luminosa dominata dall’organo monumentale Sauer da oltre 7.200 canne.',
      visitExperience:
        'La visita include l’aula liturgica riccamente decorata, la cripta dinastica sotterranea e la lunga scala interna di circa 270 gradini fino alla loggia superiore della cupola.',
    },
    practical: {
      recommendedTime: '1 ora 15',
      locationAndAccess: 'Am Lustgarten, lato sud-est dell’Isola dei Musei.',
      publicTransport: 'U5 Museumsinsel o tram/S-Bahn Hackescher Markt e Alexanderplatz.',
      openingHoursNote: 'Aperto tutti i giorni per visite culturali; orari ridotti in concomitanza con funzioni religiose e concerti d’organo.',
      ticketsNote: 'Biglietto turistico a pagamento (comprende chiesa, museo, cripta e salita alla cupola).',
      officialSite: 'https://www.berlinerdom.de',
      accessibility: 'Navata e spazio espositivo accessibili; la salita alla cupola prevede scale.',
      tips: 'Salire alla loggia della cupola nelle ore pomeridiane per la luce migliore verso Unter den Linden e il Humboldt Forum.',
    },
  },
  {
    id: 'berlino-reichstag',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Palazzo del Reichstag e Cupola di Vetro',
    namePl: 'Reichstagsgebäude (Deutscher Bundestag)',
    zone: 'Mitte, Unter den Linden e Isola dei Musei',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.5186,
    lon: 13.3762,
    highlights: [
      { title: 'Cupola elicoidale di Norman Foster', detail: 'Doppia rampa pedonale in acciaio e vetro sopra l’emiciclo parlamentare.' },
      { title: 'Iscrizioni storiche dei soldati del 1945', detail: 'Tracce originali conservate nei corridoi interni come memoria viva.' },
    ],
    description: {
      presentation:
        'Sede del Parlamento federale tedesco (Bundestag), il Palazzo del Reichstag unisce la gravità neorinascimentale ottocentesca alla trasparenza democratica contemporanea simboleggiata dalla cupola in vetro firmata da Norman Foster.',
      historicalContext:
        'Inaugurato nel 1894 da Paul Wallot, incendiato nel febbraio 1933 — evento usato dai nazisti per sopprimere le libertà costituzionali — e conquistato dall’Armata Rossa nell’aprile 1945, tornò ad accogliere il parlamento della Germania unificata nel 1999.',
      artAndArchitecture:
        'Sul pronao classico spicca la dedica bronzea «Dem Deutschen Volke» («Al popolo tedesco»), mentre la cupola moderna sfrutta un cono centrale di 360 specchi per convogliare luce naturale verso la sala delle sedute sottostante e garantire ventilazione naturale.',
      visitExperience:
        'Salendo lungo la rampa a spirale con l’audioguida sincronizzata gratuita (disponibile in italiano), si leggono insieme la geografia di Berlino dall’alto e la storia costituzionale del paese.',
    },
    practical: {
      recommendedTime: '1 ora 15',
      locationAndAccess: 'Platz der Republik 1, ai margini orientali del Tiergarten.',
      publicTransport: 'U5 Bundestag o S-Bahn/U5 Brandenburger Tor / Berlin Hauptbahnhof.',
      openingHoursNote: 'Tutti i giorni 8:00–24:00 (ultimo ingresso 21:45), salvo sessioni particolari o manutenzioni.',
      ticketsNote: 'Gratuito, ma con registrazione nominativa anticipata obbligatoria sul sito ufficiale del Bundestag.',
      officialSite: 'https://www.bundestag.de',
      accessibility: 'Ascensori e rampa dolce interamente accessibili in sedia a rotelle.',
      tips: 'Prenotare almeno 3–6 settimane prima sul portale bundestag.de portando con sé il documento d’identità originale usato in prenotazione.',
    },
  },
  {
    id: 'berlino-memoriale-olocausto',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Memoriale per gli Ebrei Assassinati d’Europa',
    namePl: 'Denkmal für die ermordeten Juden Europas',
    zone: 'Memorie del Novecento, East Side e Charlottenburg',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 52.5139,
    lon: 13.3787,
    description: {
      presentation:
        'Progettato dall’architetto Peter Eisenman nel cuore di Berlino fra la Porta di Brandeburgo e Potsdamer Platz, il campo di 2.711 stele di cemento grigio è uno dei luoghi della memoria più intensi ed essenziali d’Europa.',
      historicalContext:
        'Inaugurato nel maggio 2005 sessant’anni dopo la fine della Seconda guerra mondiale su un’area vicina all’ex Cancelleria del Reich, onora la memoria dei sei milioni di ebrei europei vittime della Shoah.',
      artAndArchitecture:
        'Le stele rettangolari hanno uguale pianta ma altezze e leggere inclinazioni differenti poggiate su un terreno ondulato, suscitando in chi vi si addentra un progressivo senso di spaesamento e silenzio.',
      visitExperience:
        'Oltre al campo aperto di stele, merita assolutamente la visita il sottostante Ort der Information (Luogo dell’Informazione), che ripercorre attraverso lettere, diari e sale tematiche le storie individuali di famiglie europee distrutte.',
    },
    practical: {
      recommendedTime: '1 ora – 1 ora 30 (incluso centro sotterraneo)',
      locationAndAccess: 'Cora-Berliner-Straße 1, immediatamente a sud di Pariser Platz.',
      publicTransport: 'S/U Brandenburger Tor o Potsdamer Platz.',
      openingHoursNote: 'Campo di stele sempre aperto; Ort der Information aperto martedì–domenica 10:00–18:00 (verificare giorni festivi).',
      ticketsNote: 'Ingresso gratuito ovunque.',
      officialSite: 'https://www.stiftung-denkmal.de',
      accessibility: 'Accessibile con percorsi dedicati e ascensore al centro informativo sotterraneo.',
      tips: 'Rispettare il carattere commemorativo del sito evitando di salire o saltare sopra le stele.',
    },
  },
  {
    id: 'berlino-east-side-gallery',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'East Side Gallery e Memoriale di Bernauer Straße',
    namePl: 'East Side Gallery / Gedenkstätte Berliner Mauer',
    zone: 'Memorie del Novecento, East Side e Charlottenburg',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.5050,
    lon: 13.4397,
    description: {
      presentation:
        'Due luoghi complementari raccontano la realtà del Muro di Berlino: gli 1,3 chilometri colorati dai murales del 1990 lungo la Sprea alla East Side Gallery e il tratto conservato nella sua crudezza difensiva nella Gedenkstätte Berliner Mauer in Bernauer Straße.',
      historicalContext:
        'Eretto dal 13 agosto 1961 per arrestare l’esodo dalla DDR, il sistema di confine spezzò strade, famiglie e linee metropolitane per ventotto anni. Dopo il crollo, 118 artisti di tutto il mondo dipinsero nel 1990 il muro dell’Hinterlandmauer lungo la Mühlenstraße.',
      artAndArchitecture:
        'Alla East Side Gallery spiccano opere divenute iconiche come il celebre bacio fraterno dipinto da Dmitrij Vrubel o la Trabant che sfonda il muro di Birgit Kinder; in Bernauer Straße si osserva invece l’intera profondità della «striscia della morte» con torre di guardia, tracce delle case demolite e la Cappella della Riconciliazione.',
      visitExperience:
        'Passeggiare dall’Oberbaumbrücke fino a Ostbahnhof lungo la Sprea permette di cogliere il volto libero di Berlino Est, mentre Bernauer Straße offre l’analisi storica più profonda e commovente sul dramma della divisione.',
    },
    practical: {
      recommendedTime: '1 ora 30 – 2 ore',
      locationAndAccess: 'Mühlenstraße (tra Ostbahnhof e Oberbaumbrücke, Friedrichshain); per Bernauer Straße 111–119 (Mitte/Wedding).',
      publicTransport: 'S-Bahn Warschauer Straße o Ostbahnhof per East Side Gallery; U8 Bernauer Straße / S-Bahn Nordbahnhof per il Memoriale.',
      openingHoursNote: 'All’aperto sempre accessibile; centro visitatori di Bernauer Straße martedì–domenica 10:00–18:00.',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://www.stiftung-berliner-mauer.de',
      accessibility: 'Pianeggiante e ben percorribile in entrambi i siti.',
      tips: 'Non fermarsi solo alle foto davanti alla East Side Gallery: la piattaforma panoramica sopra Bernauer Straße restituisce la comprensione fisica esatta del sistema del Muro.',
    },
  },
  {
    id: 'berlino-topografia-checkpoint',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Topografia del Terrore e Checkpoint Charlie',
    namePl: 'Topographie des Terrors / Checkpoint Charlie',
    zone: 'Memorie del Novecento, East Side e Charlottenburg',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 52.5065,
    lon: 13.3829,
    description: {
      presentation:
        'Sul lotto un tempo occupato dai quartieri generali della Gestapo, delle SS e dell’Ufficio Centrale per la Sicurezza del Reich sorge oggi uno dei centri di documentazione storica più autorevoli sulla macchina del terrore nazista, a pochi passi dall’antico posto di blocco alleato sulla Friedrichstraße.',
      historicalContext:
        'Dal 1933 al 1945 qui si concentrarono i vertici dell’apparato repressivo e sterminatore del Terzo Reich. A pochi isolati, tra il 1961 e il 1990, Checkpoint Charlie rappresentò il principale valico di frontiera fra settore americano e settore sovietico per diplomatici e alleati.',
      artAndArchitecture:
        'L’edificio rigoroso di vetro, acciaio e ghiaia grigia firmato da Ursula Wilms costeggia un tratto autentico di fondazione e muro lungo Niederkirchnerstraße, affiancato da pannelli cronologici essenziali.',
      visitExperience:
        'La mostra permanente interna di Topografia del Terrore (con testi anche in inglese e tedesco e audioguida) è sobria, documentatissima e di fortissimo impatto civile, mentre il vicino incrocio di Checkpoint Charlie conserva i tabelloni bilingui di confine e il Museo del Muro.',
    },
    practical: {
      recommendedTime: '1 ora 30 – 2 ore',
      locationAndAccess: 'Niederkirchnerstraße 8 (Topografia) e Friedrichstraße 43–45 (Checkpoint Charlie).',
      publicTransport: 'S/U Potsdamer Platz oppure U6 Kochstraße / Checkpoint Charlie.',
      openingHoursNote: 'Topografia del Terrore aperta tutti i giorni 10:00–20:00.',
      ticketsNote: 'Topografia del Terrore: ingresso gratuito.',
      officialSite: 'https://www.topographie.de',
      accessibility: 'Completamente accessibile.',
      tips: 'Dedicare la visita con calma al percorso interno di Topografia del Terrore, tra i più seri della capitale.',
    },
  },
  {
    id: 'berlino-charlottenburg',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Palazzo e Parco di Charlottenburg',
    namePl: 'Schloss Charlottenburg',
    zone: 'Memorie del Novecento, East Side e Charlottenburg',
    type: 'castello',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 52.5210,
    lon: 13.2956,
    description: {
      presentation:
        'La più grandiosa residenza reale degli Hohenzollern rimasta dentro i confini di Berlino, elegante sintesi fra barocco prussiano e rococò federiciano circondata da un vasto giardino storico sulla Sprea.',
      historicalContext:
        'Costruito dal 1695 come residenza estiva della regina Sofia Carlotta su progetto di Johann Arnold Nering e ampliato sotto Federico I e Federico il Grande, custodisce gli appartamenti di rappresentanza, il celebre Gabinetto delle Porcellane e le sale da ballo della Neue Flügel.',
      artAndArchitecture:
        'L’ala antica (Altes Schloss) è coronata dalla torre centrale sormontata dalla statua dorata della Fortuna, mentre il parco passa dallo schema geometrico alla francese verso un più libero giardino paesaggistico inglese con Belvedere e Mausoleo.',
      visitExperience:
        'Dopo la visita alle sale interne scintillanti di porcellane cinesi, stucchi dorati e opere di Watteau, il grande giardino sul retro regala una passeggiata rilassante tra specchi d’acqua e alberi secolari.',
    },
    practical: {
      recommendedTime: '2 ore – 2 ore 30',
      locationAndAccess: 'Spandauer Damm 10–22, quartiere di Charlottenburg.',
      publicTransport: 'U7 Richard-Wagner-Platz, S-Bahn Westend o autobus M45 da Bahnhof Zoo direttamente davanti al castello.',
      openingHoursNote: 'Martedì–domenica 10:00–17:30 (estivo fino alle 18:00; lunedì chiuso). Il parco è aperto ogni giorno fino al tramonto.',
      ticketsNote: 'Biglietto cumulativo Charlottenburg+ per Alte Schloss, Neue Flügel e padiglioni; accesso al parco gratuito.',
      officialSite: 'https://www.spsg.de',
      accessibility: 'Altes Schloss e piano terra accessibili tramite ascensori e rampe.',
      tips: 'Di fronte al castello meritano una sosta anche i piccoli musei Berggruen e Scharf-Gerstenberg.',
    },
  },
  {
    id: 'berlino-alexanderplatz-tv',
    cityId: 'berlino',
    voivodeshipId: 'berlino',
    nameIt: 'Alexanderplatz e Torre della Televisione',
    namePl: 'Alexanderplatz / Fernsehturm',
    zone: 'Memorie del Novecento, East Side e Charlottenburg',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 52.5208,
    lon: 13.4094,
    description: {
      presentation:
        'Fulcro urbanistico dell’ex Berlino Est dominato dai 368 metri della Fernsehturm, dall’Orologio Universale (Weltzeituhr) e dalla vicina chiesa medievale della Marienkirche sopravvissuta ai piani urbanistici della DDR.',
      historicalContext:
        'Inaugurata nel 1969 come simbolo tecnologico del regime della Germania Est, la Torre della Televisione fu affiancata dalle grandi piazze e dai viali di Karl-Marx-Allee ed è stata teatro nel novembre 1989 della maggiore manifestazione pacifica per la democrazia.',
      artAndArchitecture:
        'La sfera rivestita di pannelli d’acciaio sfaccettati ospita a 203 metri la terrazza panoramica e un piano più in alto il ristorante girevole; alla base si conserva intatto lo scheletro gotico in mattoni della Marienkirche con l’affresco tardomedievale della Danza Macabra.',
      visitExperience:
        'Salire con l’ascensore rapido sulla Torre offre la comprensione topografica completa dell’enorme distesa verde e fluviale di Berlino, mentre poco a ovest si raggiungono in pochi minuti l’Hackescher Markt e i cortili dell’Hackesche Höfe.',
    },
    practical: {
      recommendedTime: '1 ora 15',
      locationAndAccess: 'Panoramastraße 1A / Alexanderplatz, Mitte.',
      publicTransport: 'U-Bahn U2/U5/U8, S-Bahn e treni regionali fermata Alexanderplatz.',
      openingHoursNote: 'Torre aperta tutti i giorni generalmente 9:00–23:00.',
      ticketsNote: 'Biglietto a fascia oraria consigliato online per evitare attese all’ascensore della Fernsehturm.',
      officialSite: 'https://www.tv-turm.de',
      accessibility: 'Ascensore rapido; per norme di sicurezza antincendio in quota l’accesso alla sfera richiede mobilità autonoma.',
      tips: 'Proseguire a piedi verso i vicoli dell’Hackesche Höfe e l’Oranienburger Straße con la cupola dorata della Nuova Sinagoga.',
    },
  },

  // ==================== BRANDEBURGO ====================
  {
    id: 'potsdam-sanssouci',
    cityId: 'potsdam',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Castello e Parco di Sanssouci',
    namePl: 'Schloss und Park Sanssouci',
    zone: 'Parco di Sanssouci e Centro Storico',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico', 'ambientale'],
    unesco: {
      officialName: 'Palaces and Parks of Potsdam and Berlin',
      year: 1990,
      criterion: '(i)(ii)(iv)',
    },
    lat: 52.4042,
    lon: 13.0385,
    highlights: [
      { title: 'Vigne terrazzate rococò', detail: 'Sei gradoni vetrati verso sud sopra la grande fontana centrale del parco.' },
      { title: 'Salotto di Voltaire e Sala di Marmo', detail: 'Interni federiciani firmati da Georg Wenzeslaus von Knobelsdorff.' },
    ],
    curiosities: [
      'Federico il Grande scelse di essere sepolto sulla terrazza più alta del castello accanto ai suoi amati levrieri, come da suo testamento disatteso per due secoli fino al 1991.',
    ],
    description: {
      presentation:
        'Il palazzo prediletto di Federico II di Prussia — letteralmente «senza preoccupazioni» — incarna l’ideale settecentesco del rifugio filosofico immerso nella natura, fulcro dell’immenso complesso reale UNESCO di Potsdam.',
      historicalContext:
        'Eretto tra il 1745 e il 1747 sugli schizzi dello stesso re realizzati dall’architetto Knobelsdorff, fu concepito non come corte marziale ma come villa estiva a un solo piano dove discutere di musica e letteratura con Voltaire.',
      artAndArchitecture:
        'La facciata gialla scandita da telamoni ed erme sorridenti domina le sei terrazze a mezzaluna coltivate a viti e fichi; all’interno trionfa il rococò fridericiano leggero e luminoso tra intarsi in legno, velluti verdi della biblioteca ovale e stucchi floreali.',
      visitExperience:
        'Il parco si estende per quasi trecento ettari lungo l’asse principale fino al Nuovo Palazzo, toccando la Casa Cinese dorata, il mulino storico olandese, i Bagni Romani e la Chiesa della Pace.',
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Maulbeerallee, Potsdam.',
      publicTransport: 'Da Berlino S7 o RE1 fino a Potsdam Hbf, poi bus 695 o tram/passeggiata attraverso il centro.',
      openingHoursNote: 'Castello visitabile martedì–domenica 10:00–17:30 (inverno 16:30; lunedì chiuso). Parco aperto ogni giorno dall’alba al tramonto.',
      ticketsNote: 'Biglietto a fascia oraria obbligatorio per gli interni del Castello di Sanssouci.',
      officialSite: 'https://www.spsg.de',
      accessibility: 'Il parco presenta ampi viali in ghiaia compatta accessibili; ingresso del castello assistito su richiesta.',
      tips: 'Acquistare il biglietto d’ingresso orario per Sanssouci con giorni d’anticipo sul sito ufficiale della SPSG.',
    },
  },
  {
    id: 'potsdam-neues-palais',
    cityId: 'potsdam',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Neues Palais e Orangerie di Potsdam',
    namePl: 'Neues Palais / Orangerieschloss',
    zone: 'Parco di Sanssouci e Centro Storico',
    type: 'castello',
    stars: 1,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Palaces and Parks of Potsdam and Berlin',
      year: 1990,
      criterion: '(i)(ii)(iv)',
    },
    lat: 52.4009,
    lon: 13.0159,
    description: {
      presentation:
        'All’estremità occidentale del parco di Sanssouci si apre la monumentale chiusura scenica del Nuovo Palazzo, ultima grande architettura barocca prussiana costruita come dimostrazione della potenza di Federico II dopo la Guerra dei Sette Anni.',
      historicalContext:
        'Edificato dal 1763 al 1769 con oltre duecento stanze di rappresentanza, venne usato soprattutto per ospitare principi stranieri e nell’Ottocento come residenza estiva imperiale prima dell’Orangerie di Federico Guglielmo IV ispirata al Rinascimento italiano.',
      artAndArchitecture:
        'Lunga oltre duecento metri, la facciata in mattoni rossi e paraste corinzie è coronata da oltre quattrocento statue in arenaria; all’interno sorprende la Grottensaal incrostata di conchiglie, cristalli e fossili marini, oltre al teatro rococò privato di corte.',
      visitExperience:
        'La distanza a piedi dal Castello di Sanssouci richiede circa trenta minuti attraverso il grande viale alberato del parco, lungo il quale si incontrano la Casa Cinese, i Giardini Siciliani e la grandiosa terrazza con vista dell’Orangerie.',
    },
    practical: {
      recommendedTime: '1 ora 30 – 2 ore',
      locationAndAccess: 'Am Neuen Palais, limite ovest del Parco di Sanssouci.',
      publicTransport: 'Bus 695/605/606 da Potsdam Hbf o stazione ferroviaria Potsdam Park Sanssouci a 5 minuti a piedi.',
      openingHoursNote: 'Mercoledì–lunedì 10:00–17:30 (chiuso il martedì; orario ridotto in inverno).',
      ticketsNote: 'Incluso nel pass Sanssouci+ o con biglietto singolo.',
      officialSite: 'https://www.spsg.de',
      accessibility: 'Piano terreno e Grottensaal accessibili.',
      tips: 'Uscendo dal Neues Palais si può riprendere il treno alla vicina stazione di Potsdam Park Sanssouci evitando il rientro a piedi.',
    },
  },
  {
    id: 'potsdam-quartiere-olandese',
    cityId: 'potsdam',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Quartiere Olandese e Museo Barberini',
    namePl: 'Holländisches Viertel / Museum Barberini',
    zone: 'Parco di Sanssouci e Centro Storico',
    type: 'quartiere',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 52.4024,
    lon: 13.0596,
    description: {
      presentation:
        'Il centro urbano di Potsdam affianca all’eleganza barocca ricostruita attorno all’Alter Markt — dove brilla il Museo Barberini con la sua ricca raccolta impressionista — le caratteristiche case in mattoni rossi a timpano curvo del Quartiere Olandese.',
      historicalContext:
        'Costruito fra il 1733 e il 1742 per accogliere maestranze e artigiani chiamati dai Paesi Bassi da re Federico Guglielmo I, il quartiere comprende 134 edifici in mattoni a vista tuttora abitati; sull’Alter Markt il ricostruito Palazzo Barberini ospita dal 2017 una collezione d’arte di altissimo livello con opere di Monet e pittori del nord.',
      artAndArchitecture:
        'Mattoni rossi con scuri verdi o bianchi e giardinetti interni nell’Holländisches Viertel fanno da contrappunto alle facciate classiche ispirate a Palladio e Roma di Alter Markt e della Chiesa di San Nicola progettata da Schinkel.',
      visitExperience:
        'Ideale per una pausa pranzo tra librerie, botteghe di ceramica e caffè all’aperto lungo Mittelstraße prima o dopo la visita ai grandi parchi reali.',
    },
    practical: {
      recommendedTime: '1 ora 30 – 2 ore',
      locationAndAccess: 'Mittelstraße e Alter Markt nel centro di Potsdam.',
      publicTransport: 'Tram da Potsdam Hbf fermate Alter Markt o Nauener Tor.',
      openingHoursNote: 'Quartiere sempre aperto; Museo Barberini mercoledì–lunedì 10:00–19:00 (martedì chiuso).',
      ticketsNote: 'Quartiere gratuito; ingresso a pagamento per il Museo Barberini.',
      officialSite: 'https://www.museum-barberini.de',
      accessibility: 'Vie pianeggianti; Museo Barberini totalmente accessibile.',
      tips: 'Proseguire poco a nord verso la colonia russa Alexandrowka dalle case in legno intagliato, anch’essa sito UNESCO.',
    },
  },
  {
    id: 'potsdam-cecilienhof',
    cityId: 'potsdam',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Castello di Cecilienhof e Neuer Garten',
    namePl: 'Schloss Cecilienhof',
    zone: 'Neuer Garten, Babelsberg e Havel',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    unesco: {
      officialName: 'Palaces and Parks of Potsdam and Berlin',
      year: 1990,
      criterion: '(i)(ii)(iv)',
    },
    lat: 52.4192,
    lon: 13.0708,
    description: {
      presentation:
        'Sulle sponde tranquille del lago Jungfernsee dentro il parco del Neuer Garten, la dimora in stile cottage inglese di Cecilienhof fu nel 1945 il teatro della Conferenza di Potsdam che ridisegnò i confini dell’Europa dopo la Seconda guerra mondiale.',
      historicalContext:
        'Costruito tra il 1914 e il 1917 per l’ultimo principe ereditario Guglielmo di Prussia, il palazzo ospitò dal 17 luglio al 2 agosto 1945 gli incontri tra Stalin, Truman e Churchill (sostituito poi da Attlee) per decidere il futuro della Germania e della Polonia.',
      artAndArchitecture:
        'Complesso a graticcio d’ispirazione Tudor con cinquantacinque comignoli in mattoni tutti diversi tra loro e grandi cortili interni; nella sala delle conferenze centrale resta esposta la grande tavola rotonda attorno alla quale sedettero i tre grandi.',
      visitExperience:
        'Oltre alla visita storica di Cecilienhof — verificando sempre eventuali aperture parziali legate a restauri pluriennali — il Neuer Garten invita a una splendida passeggiata lungo le acque dell’Havel fino al Palazzo di Marmo.',
    },
    practical: {
      recommendedTime: '1 ora 30',
      locationAndAccess: 'Im Neuen Garten 11, a nord del centro di Potsdam.',
      publicTransport: 'Tram 96 fermata Campus Jungfernsee o bus 603 fino a Cecilienhof.',
      openingHoursNote: 'Verificare su spsg.de gli orari stagionali e l’eventuale programma di restauro delle ali museali.',
      ticketsNote: 'Ingresso a pagamento per il museo del castello; parco gratuito.',
      officialSite: 'https://www.spsg.de',
      accessibility: 'Piano terra della mostra e giardini del Neuer Garten accessibili.',
      tips: 'Raggiungere a piedi lungo la riva la vicina Glienicker Brücke, noto come il «Ponte delle Spie» della Guerra Fredda.',
    },
  },
  {
    id: 'potsdam-babelsberg',
    cityId: 'potsdam',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Parco di Babelsberg e Ponte di Glienicke',
    namePl: 'Park Babelsberg / Glienicker Brücke',
    zone: 'Neuer Garten, Babelsberg e Havel',
    type: 'castello',
    stars: 1,
    categories: ['storico', 'ambientale'],
    unesco: {
      officialName: 'Palaces and Parks of Potsdam and Berlin',
      year: 1990,
      criterion: '(i)(ii)(iv)',
    },
    lat: 52.4076,
    lon: 13.0933,
    description: {
      presentation:
        'Un grandioso parco paesaggistico ottocentesco firmato dal principe Pückler-Muskau avvolge il castello neogotico di Babelsberg affacciato sullo stretto d’acqua attraversato dalla storica Glienicker Brücke.',
      historicalContext:
        'Residenza dell’imperatore Guglielmo I progettata da Schinkel e Persius in forme neogotiche inglesi, dominava il punto di passaggio in cui tra il 1962 e il 1986 avvennero gli scambi di agenti segreti fra Stati Uniti e Unione Sovietica.',
      artAndArchitecture:
        'Torri merlate, terrazze fiorite degradanti verso il lago Tiefer See e scorci visivi calibrati dal parco verso l’Isola dei Pavoni e il castello di Glienicke sulla sponda berlinese.',
      visitExperience:
        'Passeggiando o pedalando tra i sentieri ombrosi di Babelsberg si attraversa poi il ponte verde d’acciaio della Glienicker Brücke esattamente lungo l’antica linea di confine fra Berlino Ovest e la DDR.',
    },
    practical: {
      recommendedTime: '1 ora 30',
      locationAndAccess: 'Park Babelsberg e Königstraße / Glienicker Brücke.',
      publicTransport: 'Tram 93 da Potsdam Hbf fermata Glienicker Brücke o bus 694.',
      openingHoursNote: 'Parco e ponte sempre aperti; interni del castello aperti in occasione di mostre o stagioni estive.',
      ticketsNote: 'Parco e ponte ad accesso libero.',
      officialSite: 'https://www.spsg.de',
      accessibility: 'Sentieri principali in ghiaia compatta con dolci pendenze.',
      tips: 'In estate ottima gita in bicicletta lungo la sponda della Havel unendo Glienicke, Babelsberg e il Sacrower Heilandskirche.',
    },
  },
  {
    id: 'potsdam-isola-pavoni',
    cityId: 'potsdam',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Isola dei Pavoni (Pfaueninsel)',
    namePl: 'Pfaueninsel',
    zone: 'Neuer Garten, Babelsberg e Havel',
    type: 'natura',
    stars: 1,
    categories: ['ambientale', 'artistico'],
    unesco: {
      officialName: 'Palaces and Parks of Potsdam and Berlin',
      year: 1990,
      criterion: '(i)(ii)(iv)',
    },
    lat: 52.4342,
    lon: 13.1286,
    description: {
      presentation:
        'Sospesa tra Berlino e Potsdam nelle acque tranquille della Havel, questa riserva naturale e giardino reale ospita querce secolari, decine di pavoni in libertà e un romantico castelletto bianco a finte rovine costruito alla fine del Settecento.',
      historicalContext:
        'Acquistata da re Federico Guglielmo II nel 1793 per realizzare un capriccio romantico insieme a Wilhelmine Enke, venne poi trasformata in giardino botanico di rilievo europeo da Peter Joseph Lenné.',
      artAndArchitecture:
        'Il piccolo castello bianco è celebre per le sue due torri circolari collegate da un ponte aereo in ferro fuso e per la facciata esterna decorata a imitazione di una rovina marmorea scrostata dal tempo.',
      visitExperience:
        'Si accede esclusivamente tramite un piccolo traghetto di pochi minuti che isola immediatamente dal rumore metropolitano, immergendo il visitatore tra prati fioriti e pavoni bianchi e blu.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Nikolskoer Weg, estremità sud-ovest di Berlino / confine con Potsdam.',
      publicTransport: 'Bus 218 da S-Bahn Wannsee fino all’imbarcadero Pfaueninsel.',
      openingHoursNote: 'Traghetto operativo tutto l’anno (generalmente dalle 9:00/10:00 al tramonto).',
      ticketsNote: 'Piccolo contributo obbligatorio per il traghetto e la tutela dell’isola.',
      officialSite: 'https://www.spsg.de',
      accessibility: 'Traghetto e sentieri principali piani accessibili con accompagnatore.',
      tips: 'Controllare sul sito SPSG la riapertura degli interni del piccolo castello dopo il restauro; la riserva naturale dell’isola resta comunque incantevole tutto l’anno.',
    },
  },
  {
    id: 'spreewald-riserva',
    cityId: 'spreewald-cottbus',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Riserva della Biosfera dello Spreewald',
    namePl: 'Biosphärenreservat Spreewald',
    zone: 'Canali dello Spreewald e Parco di Branitz',
    type: 'natura',
    stars: 2,
    categories: ['ambientale', 'storico'],
    lat: 51.8692,
    lon: 13.9722,
    description: {
      presentation:
        'Un delta interno di quasi trecento canali naturali scavati tra prati, foreste di ontani e villaggi sorabo-lusaziani raggiungibili solo in barca: uno dei paesaggi più singolari e pacifici della Germania orientale.',
      historicalContext:
        'Modellata dall’ultima glaciazione e abitata fin dal VI secolo dalle popolazioni slave dei Sorbi, l’area è stata riconosciuta Riserva della Biosfera UNESCO nel 1991 per l’eccezionale equilibrio tra agricoltura tradizionale e biodiversità.',
      artAndArchitecture:
        'Nel piccolo villaggio-museo di Lehde, chiamato la «Venezia dello Spreewald», le fattorie in tronchi di legno dal tetto di canna hanno ciascuna il proprio approdo privato dove un tempo arrivavano persino il postino e i pompieri su barche piatte.',
      visitExperience:
        'Da Lübbenau o Lübben partono sia escursioni collettive sui tradizionali Kähne guidati con la lunga pertica di frassino sia noleggi autonomi in canoa e kayak attraverso corridoi verdi silenziosi.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno',
      locationAndAccess: 'Porti imbarco principali a Lübbenau/Spreewald e Lübben, 90 km a sud-est di Berlino.',
      publicTransport: 'Treni regionali RE2/RE7 da Berlino Hauptbahnhof fino a Lübbenau in circa 60 minuti.',
      openingHoursNote: 'Navigazione principale da aprile a ottobre (in inverno gite speciali con coperte e vin brulé nei weekend).',
      ticketsNote: 'Giro in barca condivisa o noleggio kayak presso i porticcioli locali (Großer Hafen Lübbenau).',
      officialSite: 'https://www.spreewald.de',
      accessibility: 'Alcune barche offrono imbarco agevolato su prenotazione.',
      tips: 'Assaggiare lungo gli attracchi i celebri cetrioli dello Spreewald alla senape, all’aglio o all’aneto e visitare il museo all’aperto di Lehde.',
    },
  },
  {
    id: 'cottbus-branitz',
    cityId: 'spreewald-cottbus',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Castello e Parco di Branitz',
    namePl: 'Schloss und Park Branitz',
    zone: 'Canali dello Spreewald e Parco di Branitz',
    type: 'castello',
    stars: 1,
    categories: ['artistico', 'ambientale'],
    lat: 51.7419,
    lon: 14.3694,
    description: {
      presentation:
        'Alle porte di Cottbus, il grande viaggiatore e paesaggista Hermann von Pückler-Muskau trasformò una pianura sabbiosa e piatta in un teatrale giardino paesaggistico coronato da due insolite piramidi di terra ricoperte d’erba affioranti dall’acqua.',
      historicalContext:
        'Dopo aver creato il celebre parco di Bad Muskau, l’eccentrico principe Pückler iniziò nel 1846 a modellare la tenuta di famiglia di Branitz fino alla sua morte nel 1871, scegliendo proprio la Piramide del Lago (Seepyramide) come proprio tumulo funerario.',
      artAndArchitecture:
        'Canali, isole boschive, colline artificiali modellate a mano e il tardo-barocco Castello di Branitz con sale riccamente arredate in stile orientale ed europeo formano un unicum nel giardinaggio romantico tedesco.',
      visitExperience:
        'La camminata attorno allo specchio d’acqua riflettente le due piramidi verdi — quella sul prato e la Seepyramide nell’acqua — lascia un’impressione visiva indimenticabile, specie al tramonto.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Robinienweg 5, quartiere Branitz, Cottbus.',
      publicTransport: 'Da Cottbus Hbf bus 10 oppure passeggiata/pista ciclabile lungo la Sprea.',
      openingHoursNote: 'Parco aperto tutto l’anno gratuitamente; castello aperto da aprile a ottobre tutti i giorni 10:00–18:00 (ridotto in inverno).',
      ticketsNote: 'Parco gratuito; ingresso a pagamento per il museo del castello.',
      officialSite: 'https://www.pueckler-museum.de',
      accessibility: 'Viali del parco facilmente percorribili.',
      tips: 'Provare nei caffè locali il gelato a strati Fürst-Pückler-Eis, dedicato proprio all’ideatore del parco.',
    },
  },
  {
    id: 'cottbus-altmarkt',
    cityId: 'spreewald-cottbus',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Centro Storico di Cottbus e Teatro Liberty',
    namePl: 'Cottbus Altmarkt / Staatstheater',
    zone: 'Canali dello Spreewald e Parco di Branitz',
    type: 'piazza',
    stars: 0,
    categories: ['storico', 'artistico'],
    lat: 51.7606,
    lon: 14.3342,
    description: {
      presentation:
        'Capitale storica della Bassa Lusazia e centro della cultura bilingue tedesco-soraba, Cottbus riunisce intorno all’Altmarkt facciate barocche colorate, torri medievali e uno dei teatri Jugendstil più pregevoli della Germania.',
      historicalContext:
        'Città tessile prospera sin dal Medioevo lungo la Sprea, conserva nella torre della Spremberger Turm e nel Museo Farmaceutico testimonianze vive del proprio passato mercantile.',
      artAndArchitecture:
        'La piazza del mercato vecchio esibisce case a timpano restaurate in toni pastello; poco a sud lo Staatstheater del 1908 unisce decorazioni floreali e sculture liberty intatte.',
      visitExperience:
        'Gradevole tappa urbana complementare alle escursioni nello Spreewald e a Branitz, con ottimi collegamenti ferroviari verso Berlino e Görlitz.',
    },
    practical: {
      recommendedTime: '1 ora 15',
      locationAndAccess: 'Altmarkt e Schillerplatz, Cottbus.',
      publicTransport: 'Treni RE2 diretti da Berlino a Cottbus Hbf (1h 15).',
      openingHoursNote: 'Piazza sempre accessibile; Spremberger Turm visitabile nei mesi miti.',
      ticketsNote: 'Spazi pubblici gratuiti.',
      officialSite: 'https://www.cottbus.de',
      accessibility: 'Centro pianeggiante facilmente visitabile.',
      tips: 'Salire sulla torre Spremberger Turm per una veduta d’insieme sui tetti della Bassa Lusazia.',
    },
  },
  {
    id: 'brandenburg-duomo',
    cityId: 'brandeburgo-havel',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Duomo dei Santi Pietro e Paolo a Brandenburg',
    namePl: 'Dom St. Peter und Paul',
    zone: 'Duomo dell’Isola e Abbazia di Chorin',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'storico', 'artistico'],
    lat: 52.4153,
    lon: 12.5673,
    description: {
      presentation:
        'Edificata su un’isola verde della Havel a partire dal 1165, questa severa cattedrale in mattoni rossi è considerata la «chiesa madre» del Brandeburgo e un esempio fondamentale di architettura romanico-gotica baltica.',
      historicalContext:
        'Sede dell’antico vescovado fondato da Alberto l’Orso dopo la conquista della fortezza slava di Brennaburg, custodisce uno dei tesori tessili medievali meglio preservati della Germania settentrionale.',
      artAndArchitecture:
        'La facciata austera in laterizio introduce a un interno luminoso a volte ogivali con l’Altar Maggiore boemo del 1375, la cripta romanica e l’Organo Wagner del 1723 di fama internazionale.',
      visitExperience:
        'La tranquillità dell’isola cattedrale (Dominsel), circondata da case canonicali e orti sul fiume, restituisce l’atmosfera autentica delle antiche fondazioni dell’Elba.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Burghof 10, Dominsel, Brandenburg an der Havel.',
      publicTransport: 'Treno RE1 da Berlino/Potsdam fino a Brandenburg Hbf, poi tram 1/2/6 o 15 min a piedi.',
      openingHoursNote: 'Aperto tutti i giorni 10:00–17:00 (ridotto in inverno).',
      ticketsNote: 'Ingresso basilica gratuito/offerta; biglietto piccolo per il Museo del Tesoro.',
      officialSite: 'https://www.dom-brandenburg.de',
      accessibility: 'Navata e chiostro in larga parte accessibili.',
      tips: 'Proseguire sul ponte verso i tre quartieri medievali storici della città vecchia sull’acqua.',
    },
  },
  {
    id: 'chorin-abbazia',
    cityId: 'brandeburgo-havel',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Abbazia Cistercense di Chorin',
    namePl: 'Kloster Chorin',
    zone: 'Duomo dell’Isola e Abbazia di Chorin',
    type: 'santuario',
    stars: 1,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 52.8926,
    lon: 13.8832,
    description: {
      presentation:
        'Immersa tra le foreste di faggi e i laghi della riserva Schorfheide-Chorin a nord-est di Berlino, questa ex abbazia cistercense svetta con la sua celebre facciata occidentale traforata in mattoni rossi del XIII secolo.',
      historicalContext:
        'Fondata nel 1258 dai margravi ascanidi del Brandeburgo come centro di bonifica, secolarizzata durante la Riforma nel 1542 e salvata dalle rovine all’inizio dell’Ottocento su intervento diretto di Karl Friedrich Schinkel.',
      artAndArchitecture:
        'La facciata occidentale — scandita da altissimi pinnacoli, trifore cieche in laterizio smaltato e rosoni traforati che si stagliano contro il cielo — è ritenuta un vertice assoluto del Backsteingotik europeo.',
      visitExperience:
        'In estate gli ampi prati del chiostro e la chiesa a cielo aperto ospitano i celebri concerti di musica classica del Choriner Musiksommer.',
    },
    practical: {
      recommendedTime: '1 ora 15',
      locationAndAccess: 'Amt Chorin 11A, presso Chorin (Brandeburgo nord-orientale).',
      publicTransport: 'Treno regionale RE3 da Berlino Hbf fino a Chorin (circa 45 min), poi sentiero segnalato nel bosco per 2 km.',
      openingHoursNote: 'Aprile–ottobre tutti i giorni 9:00–18:00; inverno 10:00–16:00.',
      ticketsNote: 'Ingresso a pagamento con audioguida inclusa.',
      officialSite: 'https://www.kloster-chorin.org',
      accessibility: 'Cortili e piano terra in gran parte percorribili.',
      tips: 'Ideale escursione di mezza giornata da Berlino abbinabile a una passeggiata sul lago Amtssee.',
    },
  },
  {
    id: 'brandenburg-municipio',
    cityId: 'brandeburgo-havel',
    voivodeshipId: 'brandeburgo',
    nameIt: 'Altstädtisches Rathaus e Statua di Rolando',
    namePl: 'Altstädtisches Rathaus / Rolandstatue',
    zone: 'Duomo dell’Isola e Abbazia di Chorin',
    type: 'monumento',
    stars: 0,
    categories: ['storico'],
    lat: 52.4119,
    lon: 12.5495,
    description: {
      presentation:
        'Sulla sponda della città vecchia di Brandenburg, il Municipio gotico in mattoni è vegliato dal possente Rolando alto oltre cinque metri, simbolo delle libertà mercantili medievali.',
      historicalContext:
        'Eretto intorno al 1470 durante la stagione di autonomia cittadina anseatica e restaurato dopo la Seconda guerra mondiale, il complesso rappresenta l’identità municipale originaria prima della supremazia di Berlino.',
      artAndArchitecture:
        'Timpano a gradoni ciechi in cotto tipico del tardo Gotico baltico davanti al quale si staglia la scultura cinquecentesca in arenaria del paladino armato di spada.',
      visitExperience:
        'Tappa breve e suggestiva passeggiando dalla Dominsel verso la chiesa di Santa Caterina dai frontoni ornamentali spettacolari.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Altstädtischer Markt 10, Brandenburg an der Havel.',
      publicTransport: 'Tram o passeggiata dal centro verso la Città Vecchia.',
      openingHoursNote: 'Piazza sempre accessibile.',
      ticketsNote: 'Gratuito all’esterno.',
      officialSite: 'https://www.stadt-brandenburg.de',
      accessibility: 'Piazza lastricata in piano.',
      tips: 'Osservare anche la facciata in mattoni decorati della vicina chiesa gotica di St. Katharinen nella Città Nuova.',
    },
  },

  // ==================== BAVIERA ====================
  {
    id: 'monaco-marienplatz',
    cityId: 'monaco',
    voivodeshipId: 'baviera',
    nameIt: 'Marienplatz e Neues Rathaus con Glockenspiel',
    namePl: 'Marienplatz / Neues Rathaus',
    zone: 'Altstadt, Marienplatz e Residenza',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 48.1374,
    lon: 11.5755,
    highlights: [
      { title: 'Carillon del Glockenspiel', detail: '43 campane e 32 figure a grandezza naturale in azione ogni giorno alle 11:00 e 12:00.' },
      { title: 'Colonna della Madonna (Mariensäule)', detail: 'Simbolo del 1638 al centro geometrico della piazza pedonale.' },
    ],
    description: {
      presentation:
        'Salotto civico di Monaco fin dalla fondazione cittadina nel 1158, Marienplatz è dominata dall’elaborata facciata neogotica del Nuovo Municipio e dalla vicina guglia dell’Altes Rathaus ricostruito.',
      historicalContext:
        'Antica piazza dei tornei e dei mercati medievali del sale e del grano, prese il nome attuale dalla Colonna Mariana eretta nel 1638 alla fine dell’occupazione svedese; tra il 1867 e il 1909 Georg von Hauberrisser costruì l’imponente Neues Rathaus.',
      artAndArchitecture:
        'La torre alta 85 metri del Municipio Nuovo conserva il célèbre carillon animato che rievoca il matrimonio ducale del 1568 e la danza dei bottai (Schäfflertanz) dopo la peste del 1517; all’interno stupisce anche la biblioteca neogotica Juristische Bibliothek.',
      visitExperience:
        'Dopo lo spettacolo del Glockenspiel, merita salire sulla torre panoramica del Municipio o sulla vicina torre della chiesa di San Pietro («Alter Peter») per l’inquadratura perfetta sulla piazza verso le Alpi nelle giornate limpide.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Marienplatz, centro pedonale di Monaco.',
      publicTransport: 'Tutte le linee S-Bahn + U-Bahn U3/U6 fermata Marienplatz.',
      openingHoursNote: 'Piazza sempre accessibile; Glockenspiel tutti i giorni alle 11:00 e 12:00 (anche alle 17:00 da marzo a ottobre).',
      ticketsNote: 'Piazza gratuita; piccola tariffa per ascensore alla torre del Municipio Nuovo.',
      officialSite: 'https://www.muenchen.de',
      accessibility: 'Piazza interamente piana; torre accessibile tramite ascensore.',
      tips: 'Proseguire subito dietro verso il colorato mercato gastronomico quotidiano del Viktualienmarkt.',
    },
  },
  {
    id: 'monaco-residenza',
    cityId: 'monaco',
    voivodeshipId: 'baviera',
    nameIt: 'Residenza Reale di Monaco e Teatro Cuvilliés',
    namePl: 'Münchner Residenz und Cuvilliés-Theater',
    zone: 'Altstadt, Marienplatz e Residenza',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 48.1411,
    lon: 11.5784,
    highlights: [
      { title: 'Antiquarium', detail: 'La più grande sala rinascimentale d’oltralpe lunga 66 metri affrescata e colma di busti romani.' },
      { title: 'Teatro Cuvilliés', detail: 'Unanimemente considerato uno dei teatri rococò più preziosi d’Europa.' },
    ],
    description: {
      presentation:
        'Il più vasto palazzo reale urbano della Germania custodisce oltre quattro secoli di architettura ducale ed elettorale dei Wittelsbach: dall’Antiquarium manierista al Teatro rococò Cuvilliés e al ricchissimo Tesoro della Corona.',
      historicalContext:
        'Sorta nel Trecento come fortezza d’angolo e ampliata continuamente fino all’Ottocento da sovrani mecenati come Alberto V, Massimiliano I e Ludovico I, fu meticolosamente ricostruita dal 1945 in poi salvando gran parte degli arredi originali.',
      artAndArchitecture:
        'Il percorso museale attraversa dieci cortili e oltre cento sale tra stili rinascimentale, barocco, rococò e neoclassico di Leo von Klenze; i palchi dorati e scarlatti intagliati nel legno del Teatro Cuvilliés furono smontati nel 1944 salvandoli così dalle bombe.',
      visitExperience:
        'Pianificare la visita scegliendo con cura i biglietti combinati (Residenzmuseum, Schatzkammer e Cuvilliés-Theater) e concludere attraversando il prospiciente Hofgarten.',
    },
    practical: {
      recommendedTime: '2 ore 30 – 3 ore',
      locationAndAccess: 'Residenzstraße 1, a pochi passi a nord di Marienplatz.',
      publicTransport: 'U3/U4/U5/U6 Odeonsplatz oppure S/U Marienplatz.',
      openingHoursNote: 'Estate 9:00–18:00, inverno 10:00–17:00 tutti i giorni; Teatro Cuvilliés con orario d’apertura solitamente pomeridiano o verificabile al botteghino.',
      ticketsNote: 'Biglietto combinato per Museo, Tesoro e Teatro.',
      officialSite: 'https://www.residenz-muenchen.de',
      accessibility: 'Ascensori e percorsi agevolati nelle sale principali.',
      tips: 'Ammirare l’Antiquarium subito all’apertura del mattino quando la luce filtra morbida dalle finestre laterali.',
    },
  },
  {
    id: 'monaco-frauenkirche',
    cityId: 'monaco',
    voivodeshipId: 'baviera',
    nameIt: 'Frauenkirche (Cattedrale di Nostra Signora)',
    namePl: 'Frauenkirche (Dom zu Unserer Lieben Frau)',
    zone: 'Altstadt, Marienplatz e Residenza',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 48.1386,
    lon: 11.5736,
    description: {
      presentation:
        'Con le sue due massicce torri in mattoni rossi sormontate da cupole a cipolla verdi in rame alte 99 metri, la Frauenkirche definisce inconfondibilmente il profilo urbano di Monaco (nessun edificio del centro storico può superarne l’altezza).',
      historicalContext:
        'Innalzata a tempo di record in mattoni cotti fra il 1468 e il 1488 da Jörg von Halsbach sopra l’antica cappella romanica, custodisce la tomba monumentale dell’imperatore Ludovico il Bavaro.',
      artAndArchitecture:
        'Luminosissima Hallenkirche tardo-gotica a tre navate di uguale altezza scandite da slanciati pilastri ottagonali bianchi; presso l’ingresso si osserva la celebre «Impronta del Diavolo» (Teufelstritt) impressa nella pietra.',
      visitExperience:
        'La torre sud offre nei mesi di apertura un panorama privilegiato sulle guglie della città e nelle mattine terse sulla catena delle Alpi.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Frauenplatz 12, dietro Marienplatz.',
      publicTransport: 'S/U Marienplatz o Karlsplatz.',
      openingHoursNote: 'Chiesa aperta tutti i giorni circa 7:30–20:00; torre sud visitabile con biglietto separato secondo stagione.',
      ticketsNote: 'Chiesa gratuita; salita sulla torre a pagamento.',
      officialSite: 'https://www.muenchner-dom.de',
      accessibility: 'Navata accessibile a livello stradale.',
      tips: 'Provare a posizionarsi sull’impronta nera all’ingresso: per illusione ottica delle colonne nessuna delle grandi finestre laterali è visibile da quel punto.',
    },
  },
  {
    id: 'monaco-englischer-garten',
    cityId: 'monaco',
    voivodeshipId: 'baviera',
    nameIt: 'Englischer Garten e Onda dell’Eisbach',
    namePl: 'Englischer Garten / Eisbachwelle',
    zone: 'Altstadt, Marienplatz e Residenza',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 48.1520,
    lon: 11.5925,
    description: {
      presentation:
        'Uno dei più estesi parchi urbani del mondo — più vasto dello stesso Central Park di New York — che collega il cuore artistico di Monaco alle sponde verdi dell’Isar fra padiglioni neoclassici, torri cinesi e surfisti fluviali.',
      historicalContext:
        'Progettato nel 1789 per volere dell’elettore Carlo Teodoro da Sir Benjamin Thompson come parco aperto a tutta la popolazione e ampliato dal paesaggista Friedrich Ludwig von Sckell.',
      artAndArchitecture:
        'Fra le radure e i corsi d’acqua spiccano il tempietto circolare Monopteros su una collina artificiale panoramica, la casa da tè giapponese e la Chinesischer Turm in legno circondata da un celebre Biergarten da settemila posti.',
      visitExperience:
        'All’ingresso meridionale accanto alla Haus der Kunst è imperdibile osservare i surfisti esperti che cavalcano in ogni stagione e perfino di notte l’onda stazionaria dell’Eisbachwelle.',
    },
    practical: {
      recommendedTime: '1 ora 30 – 2 ore',
      locationAndAccess: 'Ingresso sud su Prinzregentenstraße presso Haus der Kunst.',
      publicTransport: 'U3/U6 Universität o Giselastraße; tram 16/18 Nationalmuseum.',
      openingHoursNote: 'Sempre aperto.',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://www.schloesser.bayern.de',
      accessibility: 'Viali principali in ghiaia fine ampiamente percorribili.',
      tips: 'Proseguire fino alla Chinesischer Turm per un boccale di birra o una sosta all’aperto portando anche propri spuntini nell’area tradizionale del Biergarten.',
    },
  },
  {
    id: 'monaco-alte-pinakothek',
    cityId: 'monaco',
    voivodeshipId: 'baviera',
    nameIt: 'Alte Pinakothek e Kunstareal',
    namePl: 'Alte Pinakothek / Kunstareal',
    zone: 'Musei, Nymphenburg e Memoriale di Dachau',
    type: 'museo',
    stars: 2,
    categories: ['artistico'],
    lat: 48.1484,
    lon: 11.5701,
    description: {
      presentation:
        'Una delle più importanti gallerie di pittura antica al mondo, nucleo storico del quartiere museale di Maxvorstadt con capolavori di Albrecht Dürer, Rubens, Raffaello, Tiziano, Leonardo da Vinci e Bruegel il Vecchio.',
      historicalContext:
        'Voluta da re Ludovico I e progettata nel 1826-1836 da Leo von Klenze per esporre l’enorme quadreria raccolta dai duchi ed elettori Wittelsbach fin dal Cinquecento.',
      artAndArchitecture:
        'L’edificio neorinascimentale, restaurato nel dopoguerra dall’architetto Hans Döllgast con una celebre scalinata lineare di grande sobrietà, ospita l’Autoritratto in pelliccia di Dürer, la Madonna del Garofano di Leonardo e il più grande gruppo al mondo di tele di Rubens.',
      visitExperience:
        'Attorno alla stessa piazza sorgono la Pinakothek der Moderne e il Museum Brandhorst, formando un distretto culturale straordinariamente ricco.',
    },
    practical: {
      recommendedTime: '2 ore – 2 ore 30',
      locationAndAccess: 'Barer Straße 27, distretto Maxvorstadt.',
      publicTransport: 'Tram 27/28 fermata Pinakotheken o U2 Theresienstraße.',
      openingHoursNote: 'Martedì e mercoledì 10:00–20:00 (o 18:00 a seconda del giorno; lunedì chiuso).',
      ticketsNote: 'Biglietto intero contenuto; ingresso domenicale spesso a 1 € per le raccolte statali.',
      officialSite: 'https://www.pinakothek.de',
      accessibility: 'Completamente accessibile tramite ingresso laterale e ascensori.',
      tips: 'Verificare quali opere dalla vicina Neue Pinakothek (in lunga ristrutturazione) siano esposte temporaneamente nelle sale della Alte Pinakothek.',
    },
  },
  {
    id: 'monaco-nymphenburg',
    cityId: 'monaco',
    voivodeshipId: 'baviera',
    nameIt: 'Castello di Nymphenburg',
    namePl: 'Schloss Nymphenburg',
    zone: 'Musei, Nymphenburg e Memoriale di Dachau',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico', 'ambientale'],
    lat: 48.1583,
    lon: 11.5034,
    description: {
      presentation:
        'Grandiosa residenza estiva barocca dei sovrani di Baviera a ovest del centro cittadino, celebrata per l’immensa facciata di oltre seicento metri, la Galleria delle Bellezze e i padiglioni rococò dispersi nel parco.',
      historicalContext:
        'Iniziata nel 1664 per celebrare la nascita del principe Massimiliano Emanuele su disegno dell’architetto italiano Agostino Barelli, fu per secoli il luogo di villeggiatura della corte e vide nascere qui re Ludovico II nel 1845.',
      artAndArchitecture:
        'Al centro spicca la Festsaal trionfale con affreschi celesti di Johann Baptist Zimmermann, mentre le ali ospitano la celebre Schönheitengalerie con trentasei ritratti femminili voluti da Ludovico I e il Marstallmuseum delle carrozze reali.',
      visitExperience:
        'Imperdibile uscire nel grande parco verso i quattro padiglioni isolati, su tutti l’Amalienburg di François de Cuvilliés, vertice assoluto del rococò europeo in argento e azzurro.',
    },
    practical: {
      recommendedTime: '2 ore 30 – 3 ore',
      locationAndAccess: 'Schloß Nymphenburg 1, Monaco ovest.',
      publicTransport: 'Tram 17 direttamente da München Hauptbahnhof fino a Schloss Nymphenburg (20 min).',
      openingHoursNote: 'Aprile–metà ottobre tutti i giorni 9:00–18:00; inverno 10:00–16:00 (padiglioni interni talora chiusi in inverno).',
      ticketsNote: 'Biglietto cumulativo «Gesamtkarte Nymphenburg» comprensivo di Castello, Carrozze, Porcellane e Padiglioni.',
      officialSite: 'https://www.schloss-nymphenburg.de',
      accessibility: 'Piano terra del castello e gran parte del parco accessibili.',
      tips: 'Includere assolutamente l’Amalienburg nella passeggiata nel parco sul lato sinistro del castello.',
    },
  },
  {
    id: 'monaco-deutsches-museum',
    cityId: 'monaco',
    voivodeshipId: 'baviera',
    nameIt: 'Deutsches Museum (Isola dei Musei dell’Isar)',
    namePl: 'Deutsches Museum',
    zone: 'Musei, Nymphenburg e Memoriale di Dachau',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 48.1299,
    lon: 11.5835,
    description: {
      presentation:
        'Uno dei più grandi e antichi musei della scienza e della tecnica del pianeta, collocato su un’intera isola del fiume Isar con migliaia di apparecchi originali dall’astronomia all’aeronautica.',
      historicalContext:
        'Fondato nel 1903 su iniziativa dell’ingegnere Oskar von Miller per avvicinare il grande pubblico al funzionamento fisico del mondo moderno attraverso modelli funzionanti e sezioni storiche ricostruite.',
      artAndArchitecture:
        'L’edificio monumentalista del 1925 sull’Isar custodisce un autentico sottomarino U1, ricostruzioni di gallerie minerarie sotterranee, macchine Enigma originali, il laboratorio chimico di Otto Hahn e l’aviazione pionieristica.',
      visitExperience:
        'Interamente rinnovato in vaste sezioni negli ultimi anni con pannelli bilingui e dimostrazioni interattive; data la vastità è consigliabile selezionare tre o quattro dipartimenti tematici.',
    },
    practical: {
      recommendedTime: '2 ore 30 – 4 ore',
      locationAndAccess: 'Museumsinsel 1, sull’isola del fiume Isar.',
      publicTransport: 'S-Bahn fermata Isartor oppure tram 16 fino a Deutsches Museum.',
      openingHoursNote: 'Tutti i giorni 9:00–17:00.',
      ticketsNote: 'Biglietto a pagamento; sconti per studenti e famiglie.',
      officialSite: 'https://www.deutsches-museum.de',
      accessibility: 'Ascensori ampi e servizi completi.',
      tips: 'Non perdere le spettacolari dimostrazioni della gabbia di Faraday ad alta tensione.',
    },
  },
  {
    id: 'monaco-dachau-memoriale',
    cityId: 'monaco',
    voivodeshipId: 'baviera',
    nameIt: 'Memoriale del Campo di Concentramento di Dachau',
    namePl: 'KZ-Gedenkstätte Dachau',
    zone: 'Musei, Nymphenburg e Memoriale di Dachau',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 48.2703,
    lon: 11.4683,
    description: {
      presentation:
        'A soli sedici chilometri a nord-ovest di Monaco, il sito del primo campo di concentramento stabile del regime nazista (aperto già nel marzo 1933) è oggi un rigoroso memoriale internazionale e centro di studi storici.',
      historicalContext:
        'Istituito poco dopo la presa del potere di Hitler per internare oppositori politici e divenuto modello organizzativo per l’intero sistema concentrazionario delle SS, vi furono rinchiusi oltre 200.000 prigionieri da oltre trenta nazioni (tra cui migliaia di italiani deportati dopo l’8 settembre 1943); più di 41.000 persone vi persero la vita prima della liberazione americana il 29 aprile 1945.',
      artAndArchitecture:
        'L’ingresso attraversa ancora l’edificio del Jourhaus col celebre cancello in ferro battuto «Arbeit macht frei». Si conservano l’immensa piazza dell’appello, due baracche ricostruite, le fondazioni di tutte le trentaquattro baracche lungo il viale centrale, l’edificio dell’Intendenza adibito a grande mostra storica, i crematori e le cappelle commemorative religiose sul lato nord.',
      visitExperience:
        'Visita intensa che richiede silenzio, rispetto e tempo adeguato; l’audioguida in italiano accompagna con rigore documentario ogni tappa del percorso.',
    },
    practical: {
      recommendedTime: '3 ore – mezza giornata',
      locationAndAccess: 'Alte Römerstraße 75, Dachau.',
      publicTransport: 'Da Monaco S-Bahn S2 fino a Dachau Bahnhof (25 min), poi bus 726 direttamente all’ingresso del Memoriale.',
      openingHoursNote: 'Aperto tutti i giorni 9:00–17:00 (chiuso il 24 dicembre).',
      ticketsNote: 'Ingresso gratuito; piccolo costo per l’audioguida multilingue (incluso italiano) o visite guidate ufficiali.',
      officialSite: 'https://www.kz-gedenkstaette-dachau.de',
      accessibility: 'Ampio percorso pianeggiante su terreno compatto; accesso gratuito alle aree espositive.',
      tips: 'Non adatto ai bambini sotto i 14 anni per la durezza storica della documentazione; scaricare prima o ritirare all’ingresso il materiale informativo.',
    },
  },
  {
    id: 'norimberga-kaiserburg',
    cityId: 'norimberga',
    voivodeshipId: 'baviera',
    nameIt: 'Castello Imperiale (Kaiserburg)',
    namePl: 'Kaiserburg Nürnberg',
    zone: 'Kaiserburg, Altstadt e Centro Documentazione',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 49.4579,
    lon: 11.0758,
    description: {
      presentation:
        'Arroccato su una rupe di arenaria rossa che domina i tetti in cotto di Norimberga, il Castello Imperiale fu tra i massimi palazzi itineranti degli imperatori del Sacro Romano Impero nel Medioevo.',
      historicalContext:
        'Tutti i sovrani tedeschi dal 1050 al 1571 soggiornarono tra queste mura in occasione delle diete imperiali, rendendo la fortezza un cardine politico del mondo medievale insieme alla cinta muraria lunga cinque chilometri.',
      artAndArchitecture:
        'Il complesso comprende la Doppelkapelle romanica su due livelli — cappella inferiore per la corte e superiore riservata all’imperatore —, la sala dei Cavalieri, il torrione cilindrico di Sinwellturm e il Tiefen Brunnen, un pozzo scavato nella roccia fino a cinquanta metri di profondità.',
      visitExperience:
        'Dalla terrazza dei bastioni Freiung il panorama abbraccia l’intero centro storico cinto da ottanta torri e i campanili gemelli delle chiese gotiche.',
    },
    practical: {
      recommendedTime: '1 ora 30 – 2 ore',
      locationAndAccess: 'Burg 17, vertice nord dell’Altstadt di Norimberga.',
      publicTransport: 'Salita a piedi dalla piazza del mercato in 12 minuti lungo la Burgstraße o U-Bahn U1 Lorenzkirche.',
      openingHoursNote: 'Aprile–settembre 9:00–18:00; ottobre–marzo 10:00–16:00 tutti i giorni.',
      ticketsNote: 'Terrazze gratuite; biglietto a pagamento per Palazzo, Cappella Doppia, Pozzo e Sinwellturm.',
      officialSite: 'https://www.kaiserburg-nuernberg.de',
      accessibility: 'Cortili esterni accessibili nonostante la salita; interni storici con scale.',
      tips: 'Partecipare alle brevi dimostrazioni al Pozzo Profondo (Tiefer Brunnen) dove si cala la candela fino allo specchio d’acqua cinquanta metri sotto.',
    },
  },
  {
    id: 'norimberga-hauptmarkt',
    cityId: 'norimberga',
    voivodeshipId: 'baviera',
    nameIt: 'Altstadt, Hauptmarkt e Fontana Bella',
    namePl: 'Hauptmarkt / Schöner Brunnen',
    zone: 'Kaiserburg, Altstadt e Centro Documentazione',
    type: 'piazza',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 49.4539,
    lon: 11.0767,
    description: {
      presentation:
        'Centro vitale di Norimberga lungo il fiume Pegnitz, animato dalla guglia dorata della Schöner Brunnen, dalla chiesa della Frauenkirche e dai celebri vicoli a graticcio della Weißgerbergasse.',
      historicalContext:
        'Istituito da Carlo IV nel Trecento sull’area dell’antico quartiere ebraico raso al suolo nel 1349, lo Hauptmarkt ospita da secoli mercati agricoli e a dicembre il più celebre mercatino natalizio della Germania (Christkindlesmarkt).',
      artAndArchitecture:
        'La Fontana Bella (1385-1396) alta diciannove metri forma una guglia gotica policroma con quaranta figure allegoriche di filosofia, profeti e principi; sul fronte orientale la Frauenkirche offre alle 12:00 il Männleinlaufen degli elettori attorno all’imperatore.',
      visitExperience:
        'Dalla piazza si scende verso il pittoresco ponte coperto del Henkersteg e la vicina Weißgerbergasse, unico tratto medievale risparmiato quasi integro dai bombardamenti del 1945 con venti splendide case a graticcio di conciatori.',
    },
    practical: {
      recommendedTime: '1 ora 15',
      locationAndAccess: 'Hauptmarkt e Weißgerbergasse, centro storico.',
      publicTransport: 'U1 Lorenzkirche o passeggiata di 12 min da Nürnberg Hbf.',
      openingHoursNote: 'Spazio pubblico aperto 24 ore su 24.',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://tourismus.nuernberg.de',
      accessibility: 'Completamente pedonale e pianeggiante.',
      tips: 'Ruotare l’anello d’ottone incastonato nella cancellata della Schöner Brunnen (tradizione portafortuna locale) prima di imboccare la Weißgerbergasse.',
    },
  },
  {
    id: 'norimberga-casa-durer',
    cityId: 'norimberga',
    voivodeshipId: 'baviera',
    nameIt: 'Casa di Albrecht Dürer',
    namePl: 'Albrecht-Dürer-Haus',
    zone: 'Kaiserburg, Altstadt e Centro Documentazione',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 49.4573,
    lon: 11.0740,
    description: {
      presentation:
        'Nel suggestivo slargo del Tiergärtnertor ai piedi del castello sorge la possente casa a graticcio del XV secolo in cui visse e lavorò dal 1509 al 1528 il massimo artista del Rinascimento tedesco.',
      historicalContext:
        'Acquistata da Albrecht Dürer all’apice della fama dopo il rientro da Venezia, l’abitazione era insieme casa familiare, stamperia di xilografie e bottega d’arte frequentata dagli umanisti di tutta Europa.',
      artAndArchitecture:
        'I quattro piani con struttura mista di pietra arenaria al basamento e graticcio sporgente espongono un torchio da stampa cinquecentesco funzionante, stanze d’epoca e copie storiche di qualità museale delle grandi serie grafiche e pittoriche.',
      visitExperience:
        'L’audioguida recitata nella voce immaginaria di Agnes Dürer, moglie dell’artista, e le dimostrazioni dal vivo di incisione rendono la visita vivace e accessibile.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Albrecht-Dürer-Straße 39, ai piedi della porta Tiergärtnertor.',
      publicTransport: 'A piedi dalla stazione attraverso Hauptmarkt (18 min) o bus 36.',
      openingHoursNote: 'Martedì–venerdì 10:00–17:00; sabato e domenica 10:00–18:00 (lunedì chiuso, salvo luglio–settembre e Avvento).',
      ticketsNote: 'Ingresso a pagamento (compreso nella Nürnberg Card).',
      officialSite: 'https://museen.nuernberg.de',
      accessibility: 'Piani superiori collegati da ripide scale storiche d’epoca; video informativi disponibili al piano terra.',
      tips: 'La piazza davanti alla casa (Tiergärtnertorplatz) è uno dei ritrovi serali più amati dai cittadini.',
    },
  },
  {
    id: 'norimberga-san-lorenzo',
    cityId: 'norimberga',
    voivodeshipId: 'baviera',
    nameIt: 'Chiese Gotiche di San Lorenzo e San Sebaldo',
    namePl: 'St. Lorenz / St. Sebaldus',
    zone: 'Kaiserburg, Altstadt e Centro Documentazione',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico'],
    lat: 49.4510,
    lon: 11.0785,
    description: {
      presentation:
        'Le due grandi chiese parrocchiali medievali che incorniciano il centro di Norimberga a sud e a nord del Pegnitz racchiudono capolavori scultorei assoluti di Veit Stoß, Adam Kraft e Peter Vischer.',
      historicalContext:
        'Passate pacificamente alla Riforma luterana nel 1525 senza iconoclastia, conservarono intatti tutti gli arredi liturgici cattolici tre-cinquecenteschi donati dalle grandi famiglie patrizie.',
      artAndArchitecture:
        'In St. Lorenz spiccano l’Annunciazione Angelica in legno sospesa nel coro di Veit Stoß e il tabernacolo alto quasi venti metri scolpito in pietra da Adam Kraft; in St. Sebaldus brilla il sepolcro in bronzo fuso di san Sebaldo opera di Peter Vischer.',
      visitExperience:
        'Entrare in entrambe le basiliche consente di comprendere il legame profondo fra devozione civica, corporazioni e rinascimento artistico francone.',
    },
    practical: {
      recommendedTime: '1 ora complessiva',
      locationAndAccess: 'Lorenzer Platz 1 e Sebalder Platz, su lati opposti del Pegnitz.',
      publicTransport: 'U1 fermata Lorenzkirche.',
      openingHoursNote: 'Aperte tutti i giorni generalmente 9:00–17:00/18:00.',
      ticketsNote: 'Offerta libera o piccolo contributo d’ingresso per la manutenzione.',
      officialSite: 'https://www.lorenzkirche.de',
      accessibility: 'Ingressi a livello stradale nelle navate centrali.',
      tips: 'Non trascurare le splendide vetrate trecentesche del coro orientale di San Lorenzo.',
    },
  },
  {
    id: 'norimberga-centro-documentazione',
    cityId: 'norimberga',
    voivodeshipId: 'baviera',
    nameIt: 'Centro di Documentazione sul Nazismo e Aula 600',
    namePl: 'Dokumentationszentrum Reichsparteitagsgelände / Memorium',
    zone: 'Kaiserburg, Altstadt e Centro Documentazione',
    type: 'museo',
    stars: 2,
    categories: ['storico'],
    lat: 49.4326,
    lon: 11.1128,
    description: {
      presentation:
        'Nell’area gigantesca dell’incompiuta Kongresshalle progettata dal regime nazista per i raduni di massa sorge il centro storico che smonta i meccanismi della propaganda totalitaria, integrato dal Memorium dei Processi di Norimberga presso il Tribunale dell’Aula 600.',
      historicalContext:
        'Tra il 1933 e il 1938 Norimberga ospitò le oceaniche adunate del partito nazionalsocialista nell’area sud-orientale del Reichsparteitagsgelände; nel novembre 1945 gli Alleati scelsero simbolicamente proprio questa città per processare i principali gerarchi criminali di guerra nell’Aula 600, atto fondativo del diritto penale internazionale.',
      artAndArchitecture:
        'Una lama di vetro e acciaio disegnata da Günther Domenig taglia simbolicamente la mole colossale incompiuta ispirata al Colosseo della Kongresshalle (attualmente interessata anche da spazi espositivi temporanei in fase di ristrutturazione, con percorsi completi all’aperto e audioguida lungo la Zeppelintribüne e la Große Straße).',
      visitExperience:
        'Combinare il sito dell’ex campo adunate a sud-est con l’Aula 600 del Tribunale a ovest (Memorium Nürnberger Prozesse, Bärenschanzstraße) restituisce l’arco storico completo dall’ebbrezza propagandistica alla giustizia internazionale.',
    },
    practical: {
      recommendedTime: '2 ore 30 – 3 ore (tra i due siti)',
      locationAndAccess: 'Bayernstraße 110 (Kongresshalle) e Bärenschanzstraße 72 (Memorium).',
      publicTransport: 'Tram 6/8 fermata Doku-Zentrum (da Hbf 12 min); U1 fermata Bärenschanze per il Memorium.',
      openingHoursNote: 'Generalmente 10:00–18:00 (verificare giornate di apertura e lavori del Dokumentationszentrum su museen.nuernberg.de).',
      ticketsNote: 'Biglietto a pagamento; incluso nella Nürnberg Card.',
      officialSite: 'https://museen.nuernberg.de/dokuzentrum',
      accessibility: 'Pienamente accessibili entrambi i complessi.',
      tips: 'Verificare sul sito museen.nuernberg.de lo stato di aggiornamento della nuova mostra permanente nella Kongresshalle e visitare sempre l’area esterna fino alla Tribuna dello Zeppelin.',
    },
  },
  {
    id: 'bamberga-centro-unesco',
    cityId: 'bamberga',
    voivodeshipId: 'baviera',
    nameIt: 'Centro Storico di Bamberga e Piccola Venezia',
    namePl: 'Altstadt Bamberg / Klein Venedig',
    zone: 'Duomo, Isola del Municipio e Roseto',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Town of Bamberg',
      year: 1993,
      criterion: '(ii)(iv)',
    },
    lat: 49.8935,
    lon: 10.8856,
    description: {
      presentation:
        'Uno dei nuclei urbani storici più intatti d’Europa, protetto dall’UNESCO nella triplice struttura della Città Vescovile sui colli, Città Borghese sull’isola e Città degli Ortolani coltivata fin dal Medioevo.',
      historicalContext:
        'Scampata intatta alle distruzioni della Seconda guerra mondiale, Bamberga conserva oltre duemila edifici tutelati disposti fra stretti vicoli medievali e prospettive barocche su due rami navigabili del Regnitz.',
      artAndArchitecture:
        'Lungo la riva del canale si allinea la celebre «Piccola Venezia» (Klein Venedig), una fila pittoresca di seicentesche case di pescatori a graticcio con minuscoli giardini e imbarcaderi in legno affacciati sull’acqua.',
      visitExperience:
        'Merita scoprire non solo il fronte del canale ma anche le viuzze degli antichi ortolani (Gärtnerstadt) e le tradizionali birrerie storiche come la Schlenkerla in Dominikanerstraße dove si serve la birra affumicata.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Centro storico di Bamberga.',
      publicTransport: 'Treno regionale RE da Norimberga (40 min) o Würzburg; 15 min a piedi dalla stazione al centro.',
      openingHoursNote: 'Spazi pubblici sempre aperti.',
      ticketsNote: 'Accesso gratuito.',
      officialSite: 'https://www.bamberg.info',
      accessibility: 'Città dell’isola piana; città alta del Duomo con salita lastricata.',
      tips: 'Passeggiare sul Ponte Untere Brücke per fotografare sia la Piccola Venezia sia il Municipio sull’acqua.',
    },
  },
  {
    id: 'bamberga-duomo',
    cityId: 'bamberga',
    voivodeshipId: 'baviera',
    nameIt: 'Duomo Imperiale di Bamberga e Cavaliere',
    namePl: 'Bamberger Dom',
    zone: 'Duomo, Isola del Municipio e Roseto',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    unesco: {
      officialName: 'Town of Bamberg',
      year: 1993,
      criterion: '(ii)(iv)',
    },
    lat: 49.8907,
    lon: 10.8824,
    description: {
      presentation:
        'Sull’alto della Domberg svettano le quattro torri maestose della Cattedrale dei Santi Pietro e Giorgio, uno degli esempi più nobili del passaggio dal tardo Romanico al Gotico in Germania.',
      historicalContext:
        'Consacrato originariamente nel 1012 sotto l’imperatore Enrico II — qui sepolto con la moglie Cunegonda — e ricostruito nella forma attuale nel primo Duecento, custodisce l’unica tomba papale a nord delle Alpi (papa Clemente II).',
      artAndArchitecture:
        'All’interno sorge la celebre scultura equestre del «Bamberger Reiter» (Cavaliere di Bamberga, 1230 circa), capolavoro enigmatico della plastica sveva cortese, oltre all’altare marmoreo di Tilman Riemenschneider dedicato ai santi imperatori fondatori e al trittico ligneo della Natività di Veit Stoß.',
      visitExperience:
        'L’ampiezza della piazza raccolta attorno al sagrato tra edifici romanici, barocchi e l’Alte Hofhaltung è di straordinaria armonia architettonica.',
    },
    practical: {
      recommendedTime: '45 min – 1 ora',
      locationAndAccess: 'Domplatz 6, Bamberga.',
      publicTransport: 'A piedi dal centro in salita per 8–10 minuti.',
      openingHoursNote: 'Aperto tutti i giorni 9:00–17:00/18:00.',
      ticketsNote: 'Cattedrale gratuita; biglietto piccolo per il vicino Museo Diocesano.',
      officialSite: 'https://bamberger-dom.de',
      accessibility: 'Accesso laterale a livello per navata centrale.',
      tips: 'Entrare anche nel contiguo cortile a graticcio della Alte Hofhaltung adiacente al Duomo.',
    },
  },
  {
    id: 'bamberga-altes-rathaus',
    cityId: 'bamberga',
    voivodeshipId: 'baviera',
    nameIt: 'Altes Rathaus sull’Isola del Regnitz',
    namePl: 'Altes Rathaus Bamberg',
    zone: 'Duomo, Isola del Municipio e Roseto',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Town of Bamberg',
      year: 1993,
      criterion: '(ii)(iv)',
    },
    lat: 49.8917,
    lon: 10.8869,
    description: {
      presentation:
        'Costruito letteralmente in mezzo alle acque impetuose del fiume Regnitz su un isolotto artificiale fra due ponti, l’Antico Municipio è l’emblema fotografico di Bamberga.',
      historicalContext:
        'La leggenda civica narra che il principe-vescovo rifiutò ai borghesi qualsiasi terra su cui costruire il municipio, sicché i cittadini conficcarono pali nel letto stesso del fiume al confine simbolico tra Città Vescovile e Città Borghese.',
      artAndArchitecture:
        'Rimaneggiato nel Settecento in vivaci forme barocco-rococò con affreschi illusori a trompe-l’œil su entrambe le facciate (fra cui un putto che sporge fisicamente dal muro con una gamba scolpita) e una loggia laterale a graticcio sporgente sull’acqua (Rottmeisterhäuschen).',
      visitExperience:
        'Le sale superiori ospitano oggi la prestigiosa collezione settecentesca di porcellane Ludwig, visibile in continuità con le viste sui due ponti storici.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Obere Brücke 1, Bamberga.',
      publicTransport: 'Centro storico interamente pedonale.',
      openingHoursNote: 'Esterno e ponti sempre visibili; collezione porcellane martedì–domenica 9:30–16:30.',
      ticketsNote: 'Ponti gratuiti; ingresso collezione a pagamento.',
      officialSite: 'https://museum.bamberg.de',
      accessibility: 'Ponti esterni e passaggio coperto accessibili.',
      tips: 'Osservare gli affreschi da entrambi i lati e affacciarsi subito dietro sul ponte superiore verso i mulini storici sul fiume.',
    },
  },
  {
    id: 'bamberga-nuova-residenza',
    cityId: 'bamberga',
    voivodeshipId: 'baviera',
    nameIt: 'Nuova Residenza e Roseto (Rosengarten)',
    namePl: 'Neue Residenz und Rosengarten',
    zone: 'Duomo, Isola del Municipio e Roseto',
    type: 'castello',
    stars: 1,
    categories: ['artistico', 'ambientale'],
    unesco: {
      officialName: 'Town of Bamberg',
      year: 1993,
      criterion: '(ii)(iv)',
    },
    lat: 49.8919,
    lon: 10.8820,
    description: {
      presentation:
        'Di fronte al Duomo sorge la grandiosa reggia barocca dei principi-vescovi di Bamberga progettata da Leonhard Dientzenhofer, celebre per le sale affrescate e il terrazzamento panoramico del Rosengarten.',
      historicalContext:
        'Iniziata alla fine del Seicento sul lato settentrionale della Domplatz, accolse tra le altre personalità anche Napoleone nel 1806 e l’ex re di Grecia Ottone di Baviera.',
      artAndArchitecture:
        'Quaranta sale di rappresentanza culminano nella scenografica Kaisersaal con ritratti allegorici e volte prospettiche; sul retro il giardino formale conta oltre 4.500 rose fiorite tra maggio e settembre affacciate sull’Abbazia benedettina di Michaelsberg.',
      visitExperience:
        'La visita al Rosengarten — liberamente accessibile con vista sui campanili della città — è uno dei momenti più piacevoli dell’itinerario in ogni stagione.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Domplatz 8, Bamberga.',
      publicTransport: 'A piedi dalla piazza del Duomo.',
      openingHoursNote: 'Residenza aprile–settembre 9:00–18:00, inverno 10:00–16:00; Roseto aperto ogni giorno fino al tramonto.',
      ticketsNote: 'Roseto ad accesso gratuito; biglietto modico per gli appartamenti e la pinacoteca interna.',
      officialSite: 'https://www.schloesser.bayern.de',
      accessibility: 'Giardino facilmente accessibile; ascensore per le sale superiori.',
      tips: 'Ristorarsi al piccolo caffè nel padiglione all’angolo del Roseto di fronte al panorama di Michaelsberg.',
    },
  },
  {
    id: 'wurzburg-residenza',
    cityId: 'wurzburg',
    voivodeshipId: 'baviera',
    nameIt: 'Residenza Vescovile di Würzburg (Tiepolo e Neumann)',
    namePl: 'Würzburger Residenz mit Hofgarten',
    zone: 'Residenza UNESCO, Ponte sul Meno e Marienberg',
    type: 'castello',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Würzburg Residence with the Court Gardens and Residence Square',
      year: 1981,
      criterion: '(i)(iv)',
    },
    lat: 49.7928,
    lon: 9.9389,
    highlights: [
      { title: 'Scalone d’Onore e affresco di Tiepolo', detail: 'Il più grande affresco continuo su soffitto al mondo (677 m²) con i quattro continenti.' },
      { title: 'Kaisersaal e Hofkirche', detail: 'Capolavori di armonia spaziale progettati dal genio barocco di Balthasar Neumann.' },
    ],
    description: {
      presentation:
        'Considerata da Napoleone «la più bella canonica d’Europa» e riconosciuta tra i primi tesori tedeschi dell’UNESCO, la Residenza di Würzburg segna l’apice assoluto del barocco principesco nel centro Europa.',
      historicalContext:
        'Iniziata nel 1719 sotto il giovane architetto militare Balthasar Neumann per i principi-vescovi della famiglia Schönborn, vide collaborare maestranze tedesche, francesi e italiane guidate nel 1750-1753 da Giambattista Tiepolo e dai figli.',
      artAndArchitecture:
        'Lo scalone d’onore si eleva senza pilastri sotto una volta autoportante immensa completamente affrescata da Tiepolo con Apollo e i quattro continenti conosciuti, preludio alla Sala Bianca stuccata a rilievo da Antonio Bossi e alla radiosa Kaisersaal.',
      visitExperience:
        'La seconda parte della visita conduce all’elegante Giardino di Corte (Hofgarten) disposto su terrazze simmetriche lungo gli antichi bastioni a stella.',
    },
    practical: {
      recommendedTime: '1 ora 30 – 2 ore',
      locationAndAccess: 'Residenzplatz 2, centro di Würzburg.',
      publicTransport: '12 min a piedi da Würzburg Hbf o tram fino a Dom / Barbarossaplatz.',
      openingHoursNote: 'Aprile–ottobre tutti i giorni 9:00–18:00; inverno 10:00–16:30.',
      ticketsNote: 'Biglietto unico per Residenza (Hofkirche e giardini gratuiti).',
      officialSite: 'https://www.residenz-wuerzburg.de',
      accessibility: 'Ascensore disponibile per lo scalone e il piano nobile; giardini accessibili.',
      tips: 'Proseguire fino alla cappella laterale della Hofkirche, visitabile anche separatamente dall’ingresso laterale sinistro.',
    },
  },
  {
    id: 'wurzburg-marienberg',
    cityId: 'wurzburg',
    voivodeshipId: 'baviera',
    nameIt: 'Fortezza di Marienberg',
    namePl: 'Festung Marienberg',
    zone: 'Residenza UNESCO, Ponte sul Meno e Marienberg',
    type: 'castello',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 49.7902,
    lon: 9.9212,
    description: {
      presentation:
        'Dominando il Meno e i vigneti terrazzati dall’alto del colle occidentale, la massiccia Fortezza di Marienberg veglia sulla città fin dall’alto Medioevo con bastioni barocchi, torri circolari e il Museo della Franconia.',
      historicalContext:
        'Residenza dei principi-vescovi per oltre cinque secoli prima del trasferimento nella nuova Residenza in pianura nel Settecento, resistette persino all’assedio delle bande contadine nel 1525 guidate da Götz von Berlichingen.',
      artAndArchitecture:
        'All’interno del cortile interno si incontra la chiesa circolare della Marienkirche — con nucleo dell’VIII secolo fra i più antichi edifici cristiani a est del Reno — accanto alle collezioni d’arte francone e alle sculture gotiche di Tilman Riemenschneider.',
      visitExperience:
        'La salita panoramica lungo i vigneti della Leiste premia con la vista più ampia sull’intera città dei campanili e sul nastro azzurro del Meno.',
    },
    practical: {
      recommendedTime: '1 ora 30',
      locationAndAccess: 'Oberer Burgweg, riva sinistra del Meno sopra Würzburg.',
      publicTransport: 'Bus 9 dalla stazione/centro in estate oppure salita pedonale panoramica dall’Alte Mainbrücke (20–25 min).',
      openingHoursNote: 'Cortili e bastioni aperti tutto l’anno; Museo für Franken martedì–domenica 10:00–17:00 (verificare eventuali chiusure parziali per lavori dell’area castello).',
      ticketsNote: 'Cortili e terrazza gratuita; museo a pagamento.',
      officialSite: 'https://www.museum-franken.de',
      accessibility: 'Salita ripida; il bus 9 raggiunge comodamente l’ingresso alto.',
      tips: 'Ammirare il tramonto dal Fürstengarten rivolto verso il Duomo e i vigneti del Würzburger Stein.',
    },
  },
  {
    id: 'wurzburg-alte-mainbrucke',
    cityId: 'wurzburg',
    voivodeshipId: 'baviera',
    nameIt: 'Alte Mainbrücke e Duomo di San Kilian',
    namePl: 'Alte Mainbrücke / Dom St. Kilian',
    zone: 'Residenza UNESCO, Ponte sul Meno e Marienberg',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'religioso'],
    lat: 49.7931,
    lon: 9.9277,
    description: {
      presentation:
        'L’antico ponte ad arcate in pietra sul Meno, ornato da dodici solenni statue barocche di santi e sovrani sullo sfondo della Fortezza di Marienberg, è il luogo d’incontro serale più iconico di Würzburg.',
      historicalContext:
        'Costruito in pietra tra il 1473 e il 1703 in sostituzione del ponte romanico precedente, collega l’asse monumentale della Domstraße fino alla facciata dell’imponente Duomo romanico di San Kilian.',
      artAndArchitecture:
        'Oltre le arcate pedonali con vista sul fiume, il Duomo è una delle più grandi cattedrali romaniche di Germania con un suggestivo contrasto interno fra la navata restaurata e gli stucchi della Cappella Schönborn.',
      visitExperience:
        'All’ora dell’aperitivo è tradizione radicata acquistare un calice di vino locale francone (Silvaner o Bacchus) all’enoteca all’imbocco del ponte e sostare chiacchierando sul parapetto di pietra.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Alte Mainbrücke e Domstraße, Würzburg.',
      publicTransport: 'Tram fermata Dom / Rathaus.',
      openingHoursNote: 'Ponte sempre accessibile; Duomo aperto 8:00–18:00.',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://www.wuerzburg.de',
      accessibility: 'Interamente pianeggiante.',
      tips: 'Osservare sul lato del mercato la facciata tarda-gotica rossa e bianca della Marienkapelle con copie delle celebri statue di Adamo ed Eva di Riemenschneider.',
    },
  },
  {
    id: 'ratisbona-centro-unesco',
    cityId: 'ratisbona',
    voivodeshipId: 'baviera',
    nameIt: 'Centro Storico Medievale UNESCO di Ratisbona',
    namePl: 'Altstadt von Regensburg mit Stadtamhof',
    zone: 'Centro UNESCO, Ponte di Pietra e Duomo',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Old town of Regensburg with Stadtamhof',
      year: 2006,
      criterion: '(ii)(iii)(iv)',
    },
    lat: 49.0196,
    lon: 12.0942,
    description: {
      presentation:
        'Città mercantile medievale meglio conservata tra le grandi urbi tedesche: nei vicoli di Ratisbona si alzano ancora alte case-torri patrizie simili a quelle dell’Italia medievale, cortili mercantili, la porta romana di Porta Praetoria e il Vecchio Municipio della Dieta Imperiale.',
      historicalContext:
        'Sede dell’accampamento romano legionario Castra Regina dal 179 d.C., poi capitale ducale bavarese e dal 1663 al 1806 sede permanente del Reichstag (Dieta Perpetua) del Sacro Romano Impero.',
      artAndArchitecture:
        'Tra i vicoli selciati spicca la Goldener Turm alta cinquanta metri, il Baumburger Turm in stile bolognese e l’Altes Rathaus con la sala gotica Reichssaal e le carceri storiche sotterranee.',
      visitExperience:
        'Perdersi tra Piazza Haidplatz, Goliathhaus affrescata e le botteghe secolari trasmette immediatamente il respiro di un grande porto medievale danubiano sfuggito intatto al 1945.',
    },
    practical: {
      recommendedTime: '2 ore – mezza giornata',
      locationAndAccess: 'Altstadt di Ratisbona tra stazione centrale e Danubio.',
      publicTransport: 'Treno regionale RE da Monaco Hbf (1h 25) o Norimberga (1h). Tutto il centro si gira comodamente a piedi.',
      openingHoursNote: 'Centro sempre aperto; visite guidate alla Reichssaal dell’Altes Rathaus con orari giornalieri.',
      ticketsNote: 'Centro gratuito; biglietto moderato per la sala imperiale del Municipio.',
      officialSite: 'https://tourismus.regensburg.de',
      accessibility: 'Vie lastricate piane in larga parte del nucleo storico.',
      tips: 'Cercare l’arco superstite della Porta Praetoria romana inglobato nell’edificio di Unter den Schwibbögen.',
    },
  },
  {
    id: 'ratisbona-ponte-pietra',
    cityId: 'ratisbona',
    voivodeshipId: 'baviera',
    nameIt: 'Ponte di Pietra (Steinerne Brücke) e Wurstkuchl',
    namePl: 'Steinerne Brücke / Historische Wurstkuchl',
    zone: 'Centro UNESCO, Ponte di Pietra e Duomo',
    type: 'monumento',
    stars: 2,
    categories: ['storico'],
    unesco: {
      officialName: 'Old town of Regensburg with Stadtamhof',
      year: 2006,
      criterion: '(ii)(iii)(iv)',
    },
    lat: 49.0216,
    lon: 12.0972,
    description: {
      presentation:
        'Capolavoro di ingegneria civile del XII secolo, lo Steinerne Brücke scavalca con sedici arcate i due rami del Danubio collegando il centro medievale al borgo isolano di Stadtamhof.',
      historicalContext:
        'Costruito in soli undici anni dal 1135 al 1146, fu per oltre otto secoli l’unico ponte stabile sul Danubio in questo tratto e servì persino alle crociate di Federico Barbarossa e al commercio del sale.',
      artAndArchitecture:
        'Lungo 310 metri, il ponte conserva la torre difensiva d’accesso Brückturm sul lato meridionale, le celebri sculture del «Bruckmandl» e l’antica mescita accanto alla rampa.',
      visitExperience:
        'Proprio ai piedi del ponte sorge la Historische Wurstkuchl, considerata una delle più antiche cucine pubbliche in funzione continuativa al mondo fin dalla mensa dei muratori del XII secolo, dove gustare salsicce grigliate su legno di faggio.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Tra Brückstraße e l’isola di Stadtamhof, sul Danubio.',
      publicTransport: 'A 15 min a piedi dalla stazione attraverso il centro.',
      openingHoursNote: 'Ponte sempre pedonale e accessibile 24 ore su 24.',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://tourismus.regensburg.de',
      accessibility: 'Ponte interamente pedonale con lieve schiena d’asino centrale.',
      tips: 'Proseguire fino alla punta verde dell’isola di Oberer Wöhrd o attraverso Stadtamhof per la vista più fotografata sul Ponte e sul Duomo insieme.',
    },
  },
  {
    id: 'ratisbona-duomo',
    cityId: 'ratisbona',
    voivodeshipId: 'baviera',
    nameIt: 'Duomo di San Pietro di Ratisbona',
    namePl: 'Dom St. Peter',
    zone: 'Centro UNESCO, Ponte di Pietra e Duomo',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico'],
    unesco: {
      officialName: 'Old town of Regensburg with Stadtamhof',
      year: 2006,
      criterion: '(ii)(iii)(iv)',
    },
    lat: 49.0193,
    lon: 12.0982,
    description: {
      presentation:
        'Unico esempio monumentale di gotico classico d’ispirazione francese in tutta la Baviera, il Duomo di San Pietro innalza sopra il Danubio due guglie traforate alte 105 metri e una splendida collezione di vetrate trecentesche.',
      historicalContext:
        'Iniziato attorno al 1275 in seguito a un incendio della basilica romanica precedente e completato nelle guglie soltanto nel 1869 su impulso di re Ludovico I di Baviera.',
      artAndArchitecture:
        'Celebre all’interno per i pilastri a fascio slanciati, per i gruppi scultorei dell’«Angelo Ridente» dell’Annunciazione e soprattutto per la tradizione millenaria del coro di voci bianche dei Regensburger Domspatzen.',
      visitExperience:
        'Nel contiguo chiostro storico e nei cortili laterali si conservano ancora iscrizioni funerarie romane e medievali di grande suggestione.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Domplatz 1, centro di Ratisbona.',
      publicTransport: 'Centro pedonale.',
      openingHoursNote: 'Aperto tutti i giorni circa 6:30–18:00.',
      ticketsNote: 'Chiesa gratuita; ingresso a pagamento per il Tesoro del Duomo (Domschatzmuseum).',
      officialSite: 'https://www.bistum-regensburg.de',
      accessibility: 'Ingresso laterale privo di barriere per la navata.',
      tips: 'Se possibile assistere a una celebrazione domenicale animata dal celebre coro dei Domspatzen.',
    },
  },
  {
    id: 'ratisbona-thurn-taxis',
    cityId: 'ratisbona',
    voivodeshipId: 'baviera',
    nameIt: 'Castello Thurn und Taxis (St. Emmeram)',
    namePl: 'Schloss St. Emmeram (Thurn und Taxis)',
    zone: 'Centro UNESCO, Ponte di Pietra e Duomo',
    type: 'castello',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 49.0148,
    lon: 12.0933,
    description: {
      presentation:
        'Uno dei più vasti palazzi nobiliari privati tuttora abitati d’Europa, sorto inglobando lo storico chiostro benedettino di San Emmeramo per la dinastia Thurn und Taxis, pionieri delle poste imperiali europee.',
      historicalContext:
        'I principi Thurn und Taxis ricevettero nel 1812 l’antica abbazia secolarizzata come compensazione per la cessione del monopolio postale e trasformarono l’ala conventuale in una sfarzosa reggia di oltre cinquecento stanze.',
      artAndArchitecture:
        'Il complesso spazia dal chiostro gotico medievale a volte ogivali fino agli appartamenti neobarocchi e neorinascimentali di gala, alle scuderie (Marstallmuseum) e alla contigua basilica di St. Emmeram dalle ricche decorazioni dei fratelli Asam.',
      visitExperience:
        'Si visita esclusivamente con visita guidata o percorsi tematici che alternano le sale di rappresentanza al chiostro silenzioso e alle collezioni di carrozze.',
    },
    practical: {
      recommendedTime: '1 ora 15',
      locationAndAccess: 'Emmeramsplatz 5, lato sud-ovest dell’Altstadt.',
      publicTransport: '8 min a piedi da Regensburg Hbf.',
      openingHoursNote: 'Orari variabili a seconda della stagione e delle visite guidate giornaliere; chiude alcuni lunedì invernali.',
      ticketsNote: 'Biglietto visita guidata Castello + Chiostro + Tesoro/Scuderie.',
      officialSite: 'https://www.thurnundtaxis.de',
      accessibility: 'Cortili e chiostro in piano; piani nobili con scale.',
      tips: 'Entrare sempre anche nell’adiacente basilica di St. Emmeram a ingresso libero per ammirare le pale barocche e la cripta ottoniana.',
    },
  },
  {
    id: 'rothenburg-centro-murato',
    cityId: 'rothenburg-baviera',
    voivodeshipId: 'baviera',
    nameIt: 'Rothenburg ob der Tauber: Mura Medievali e Plönlein',
    namePl: 'Rothenburg ob der Tauber',
    zone: 'Rothenburg, Dinkelsbühl e Augusta',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 49.3769,
    lon: 10.1788,
    highlights: [
      { title: 'Cammino di ronda coperto (Turmweg)', detail: 'Oltre due chilometri percorribili sulle mura medievali trecentesche sopra i tetti.' },
      { title: 'Angolo del Plönlein', detail: 'La biforcazione più celebre della Strada Romantica con casa gialla a graticcio e torri gemelle.' },
    ],
    description: {
      presentation:
        'Sospesa su uno sperone roccioso sopra la valle del fiume Tauber, Rothenburg ob der Tauber è il prototipo assoluto del borgo medievale tedesco murato, circondato da bastioni intatti e vicoli a graticcio fioriti.',
      historicalContext:
        'Ricca città libera imperiale nel Trecento e Quattrocento grazie ai commerci vinicoli e lanieri, rimase come cristallizzata dopo la Guerra dei Trent’anni per la perdita di centralità economica, diventando meta prediletta del turismo romantico sin dall’Ottocento.',
      artAndArchitecture:
        'Oltre al municipio bianco gotico-rinascimentale della Marktplatz, l’intero perimetro cittadino è chiuso da torri, porte fortificate come la Rödertor e la Klingentor e dalla passerella lignea coperta dello Stadtmauer.',
      visitExperience:
        'Il fascino autentico della cittadina si rivela soprattutto al tramonto o al mattino prima delle dieci, quando i pullman giornalieri lasciano i vicoli al silenzio e alle ronde serali del Guardiano Notturno.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno',
      locationAndAccess: 'Centro storico di Rothenburg ob der Tauber.',
      publicTransport: 'Collegamento ferroviario regionale con cambio a Steinach (da Norimberga o Würzburg in 60–70 min).',
      openingHoursNote: 'Mura percorribili e centro storico sempre accessibili gratuitamente 24 ore su 24.',
      ticketsNote: 'Accesso alle mura gratuito (piccoli musei locali come il Museo Criminale a pagamento).',
      officialSite: 'https://www.rothenburg.de',
      accessibility: 'Vie principali lastricate percorribili; il cammino sulle mura richiede scale strette.',
      tips: 'Provare il dolce locale a palla di neve impastata fritta (Schneeball) e partecipare all’apprezzatissima passeggiata serale in inglese o tedesco del Night Watchman alle 20:00 dalla Marktplatz.',
    },
  },
  {
    id: 'rothenburg-san-giacomo',
    cityId: 'rothenburg-baviera',
    voivodeshipId: 'baviera',
    nameIt: 'Chiesa di San Giacomo (Altare di Riemenschneider)',
    namePl: 'St.-Jakobs-Kirche (Heilig-Blut-Altar)',
    zone: 'Rothenburg, Dinkelsbühl e Augusta',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico'],
    lat: 49.3778,
    lon: 10.1778,
    description: {
      presentation:
        'La grandiosa basilica gotica a due torri nel cuore di Rothenburg custodisce uno dei capolavori supremi della scultura lignea tedesca fra Gotico e Rinascimento: l’Altare del Santo Sangue di Tilman Riemenschneider.',
      historicalContext:
        'Costruita tra il 1311 e il 1484 lungo un’importante tappa del Cammino di Santiago verso la Spagna, accolse nell’ala occidentale superiore il prezioso reliquiario in cristallo di rocca.',
      artAndArchitecture:
        'Scolpito nel legno di tiglio tra il 1500 e il 1505 senza alcuna policromia, l’altare di Riemenschneider presenta un’Ultima Cena dall’espressività psicologica straordinaria, in cui Giuda occupa la posizione centrale di spalle o di profilo davanti al tavolo.',
      visitExperience:
        'La luce naturale filtrata dalle aperture dietro l’altare crea giochi di ombre continuamente mutevoli sui volti degli apostoli e sulle pieghe scolpite dei mantelli.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Kirchplatz 1, Rothenburg ob der Tauber.',
      publicTransport: 'A due minuti a piedi dalla Marktplatz.',
      openingHoursNote: 'Generalmente 9:00/10:00–17:00 (orario ridotto da novembre a marzo).',
      ticketsNote: 'Piccolo contributo d’ingresso per la conservazione della chiesa.',
      officialSite: 'https://www.rothenburg-evangelisch.de',
      accessibility: 'Navata pianeggiante accessibile; la galleria con l’Altare di Riemenschneider si raggiunge tramite scale.',
      tips: 'Osservare con attenzione anche i pilastri che sorreggono l’arco occidentale sopra la strada pubblica della Klingengasse.',
    },
  },
  {
    id: 'rothenburg-dinkelsbuhl',
    cityId: 'rothenburg-baviera',
    voivodeshipId: 'baviera',
    nameIt: 'Città Imperiale di Dinkelsbühl',
    namePl: 'Dinkelsbühl Altstadt',
    zone: 'Rothenburg, Dinkelsbühl e Augusta',
    type: 'quartiere',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 49.0706,
    lon: 10.3193,
    description: {
      presentation:
        'Meno affollata della vicina Rothenburg ma altrettanto integra nelle mura, nei fossati e nelle sedici torri difensive, Dinkelsbühl offre una delle immagini più genuine e colorate della Strada Romantica.',
      historicalContext:
        'Antica città libera imperiale lungo l’incrocio di vie commerciali franco-sveve, conservò tutto il proprio impianto tardo-medievale anche grazie alla celebre legenda della Kinderzeche durante la Guerra dei Trent’anni.',
      artAndArchitecture:
        'Il Weinmarkt riunisce case a graticcio dipinte in colori vivi come la Deutsches Haus del 1440, mentre la monumentale Münster St. Georg rappresenta una delle più ampie Hallenkirchen gotiche della Germania meridionale.',
      visitExperience:
        'Perfetta per una sosta rilassata passeggiando lungo il fossato alberato con cigni e torri specchiate nell’acqua.',
    },
    practical: {
      recommendedTime: '1 ora 30',
      locationAndAccess: 'Centro storico di Dinkelsbühl, sulla Romantische Straße.',
      publicTransport: 'Bus regionali da Ansbach o Ellwangen; ideale tappa in auto o bus lungo la Strada Romantica.',
      openingHoursNote: 'Centro e lungomura sempre accessibili.',
      ticketsNote: 'Gratuito.',
      officialSite: 'https://www.tourismus-dinkelsbuehl.de',
      accessibility: 'Centro ampio e quasi completamente pianeggiante.',
      tips: 'Salire sulla torre della Münster St. Georg nei giorni di apertura per ammirare la cintura perfetta di mura e laghetti.',
    },
  },
  {
    id: 'augusta-fuggerei-idrico',
    cityId: 'rothenburg-baviera',
    voivodeshipId: 'baviera',
    nameIt: 'Augusta (Augsburg): Fuggerei e Sistema Idrico UNESCO',
    namePl: 'Augsburg: Fuggerei / Wassermanagement',
    zone: 'Rothenburg, Dinkelsbühl e Augusta',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Water Management System of Augsburg',
      year: 2019,
      criterion: '(ii)(iv)',
    },
    lat: 48.3688,
    lon: 10.9036,
    description: {
      presentation:
        'Fondata da Augusto nel 15 a.C., Augusta custodisce nella Fuggerei il più antico quartiere di edilizia sociale al mondo tuttora abitato, la sala d’oro rinascimentale del Municipio e uno straordinario sistema di canali, fontane monumentali e torri idrauliche Patrimonio UNESCO.',
      historicalContext:
        'Nel Cinquecento la famiglia dei banchieri Jakob e Anton Fugger fece di Augusta una potenza finanziaria europea; nel 1521 Jakob il Ricco istituì la Fuggerei come cittadella chiusa per artigiani e famiglie cattoliche indigenti all’affitto simbolico invariato di un fiorino renano (oggi 0,88 €) l’anno più tre preghiere quotidiane.',
      artAndArchitecture:
        'Il sistema UNESCO abbraccia 22 monumenti idraulici tra cui le tre fontane bronzee rinascimentali sulla Maximilianstraße e i complessi delle torri idriche dello Wasserturm am Roten Tor; nel Municipio di Elias Holl risplende invece la celebre Goldener Saal.',
      visitExperience:
        'Varcare i portoni della Fuggerei significa entrare in otto stradine ordinate di casette giallo ocra con edera, museo storico interno e persino un rifugio antiaereo visitabile del 1943.',
    },
    practical: {
      recommendedTime: '2 ore 30 – 3 ore',
      locationAndAccess: 'Jakoberstraße 26 (Fuggerei) e Rathausplatz, Augusta.',
      publicTransport: 'A soli 30 min di ICE/RE da Monaco Hauptbahnhof fino ad Augsburg Hbf.',
      openingHoursNote: 'Fuggerei aperta tutti i giorni 9:00–18:00 (estate 20:00); Municipio generalmente 10:00–18:00.',
      ticketsNote: 'Biglietto d’ingresso moderato per la Fuggerei e per la Goldener Saal del Rathaus.',
      officialSite: 'https://www.fugger.de',
      accessibility: 'Pianeggiante e accessibile su tutte le strade principali.',
      tips: 'Verificare l’apertura della Sala d’Oro dopo restauri sul sito ufficiale di Augsburg Tourismus.',
    },
  },
  {
    id: 'alpi-neuschwanstein',
    cityId: 'alpi-bavaresi',
    voivodeshipId: 'baviera',
    nameIt: 'Castello di Neuschwanstein e Ponte Marienbrücke',
    namePl: 'Schloss Neuschwanstein',
    zone: 'Castelli di Ludovico II, Wieskirche, Zugspitze e Berchtesgaden',
    type: 'castello',
    stars: 2,
    categories: ['artistico', 'storico', 'ambientale'],
    lat: 47.5576,
    lon: 10.7498,
    highlights: [
      { title: 'Sala del Trono bizantineggiante', detail: 'Sotto una cupola celeste stellata su colonne di porfido e lapislazzuli finti.' },
      { title: 'Ponte di Maria (Marienbrücke)', detail: 'Passerella sospesa sopra la gola della Pöllat con la vista iconica sul castello.' },
    ],
    description: {
      presentation:
        'Innalzato su uno sperone roccioso a picco fra due laghi alpini dell’Algovia, Neuschwanstein è il castello fiabesco più celebre al mondo, concepito da re Ludovico II di Baviera come santuario medievale in omaggio alle opere di Richard Wagner.',
      historicalContext:
        'Avviato nel 1869 su schizzi dello scenografo teatrale Christian Jank piuttosto che di architetti tradizionali, rimase incompiuto alla misteriosa morte del «Re delle Fiabe» nel lago di Starnberg nel 1886, dopo appena diciassette notti trascorse dal sovrano fra le sue mura.',
      artAndArchitecture:
        'Dietro le bianche torri neoromaniche in calcare chiaro e gli intonaci fiabeschi batteva la più avanzata ingegneria dell’Ottocento, tra riscaldamento centrale ad aria calda, ascensori di servizio e linee telefoniche; gli interni celebrano i miti di Lohengrin, Tannhäuser e Parsifal nella Sala dei Cantori.',
      visitExperience:
        'La visita interna è rigorosamente guidata e scandita da orari precisi di circa 35 minuti; altrettanto fondamentale è riservare tempo per la passeggiata panoramica fino al ponte Marienbrücke sopra la cascata della gola Pöllat.',
    },
    practical: {
      recommendedTime: '3 ore (inclusa salita e Marienbrücke)',
      locationAndAccess: 'Neuschwansteinstraße 20, Schwangau presso Füssen.',
      publicTransport: 'Treno RE diretto da Monaco a Füssen (2 ore), poi bus 73/78 fino a Hohenschwangau e salita a piedi (35–40 min) o navetta.',
      openingHoursNote: 'Aperto tutti i giorni circa 9:00–18:00 in estate, 10:00–16:00 in inverno (chiuso 24, 25, 31 dic e 1 gen).',
      ticketsNote: 'OBBLIGATORIA prenotazione online con settimane o mesi di anticipo sul portale ufficiale Hohenschwangau.',
      officialSite: 'https://www.neuschwanstein.de',
      accessibility: 'Salita ripida al castello; visite speciali accessibili prenotabili su specifica richiesta al Ticket Center.',
      tips: 'Non presentarsi senza biglietto già prenotato online sul sito ufficiale hohenschwangau.de: in loco i tagliandi di giornata esauriscono quasi subito.',
    },
  },
  {
    id: 'alpi-linderhof-hohenschwangau',
    cityId: 'alpi-bavaresi',
    voivodeshipId: 'baviera',
    nameIt: 'Castelli di Linderhof e Hohenschwangau',
    namePl: 'Schloss Linderhof / Schloss Hohenschwangau',
    zone: 'Castelli di Ludovico II, Wieskirche, Zugspitze e Berchtesgaden',
    type: 'castello',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 47.5712,
    lon: 10.9606,
    description: {
      presentation:
        'Due residenze complementari raccontano l’intero arco biografico di re Ludovico II: il giallo castello neogotico di Hohenschwangau dove crebbe davanti alle Alpi e il raffinatissimo palazzo di Linderhof, l’unico realmente completato mentre era in vita.',
      historicalContext:
        'Hohenschwangau fu riedificato nel 1832 dal padre Massimiliano II sulle rovine di un’antica fortezza; Linderhof sorse invece fra il 1870 e il 1878 in una solitaria valle di caccia vicino a Oberammergau secondo il culto personale di Luigi XIV.',
      artAndArchitecture:
        'Linderhof esplode in un fastoso neorococò tra Sala degli Specchi, tavolino da pranzo meccanico a scomparsa («Tischlein deck dich»), terrazze all’italiana con fontana a getto da ventidue metri e la favolosa Grotta artificiale di Venere illuminata elettricamente.',
      visitExperience:
        'Molti viaggiatori prediligono l’intimità ricercata di Linderhof rispetto alla folla di Neuschwanstein, anche grazie allo spettacolare parco montano circostante.',
    },
    practical: {
      recommendedTime: '2 ore per Linderhof; 1 ora 30 per Hohenschwangau',
      locationAndAccess: 'Linderhof 12 (Ettal) e Alpseestraße 30 (Hohenschwangau).',
      publicTransport: 'Bus RVO da Oberammergau per Linderhof; stesso accesso di Neuschwanstein per Hohenschwangau.',
      openingHoursNote: 'Aperti tutto l’anno (orario ridotto invernale; chiuso 24, 25, 31 dic e 1 gen).',
      ticketsNote: 'Biglietti a fascia oraria per le visite guidate; il pass Königsschlösser combina Neuschwanstein, Linderhof ed Herrenchiemsee.',
      officialSite: 'https://www.schlosslinderhof.de',
      accessibility: 'Giardini di Linderhof facilmente accessibili; scale all’interno degli edifici storici.',
      tips: 'Verificare l’apertura della restaurata Grotta di Venere a Linderhof sul sito ufficiale prima della visita.',
    },
  },
  {
    id: 'alpi-wieskirche',
    cityId: 'alpi-bavaresi',
    voivodeshipId: 'baviera',
    nameIt: 'Santuario della Wieskirche',
    namePl: 'Wallfahrtskirche zum Gegeißelten Heiland (Wieskirche)',
    zone: 'Castelli di Ludovico II, Wieskirche, Zugspitze e Berchtesgaden',
    type: 'santuario',
    stars: 2,
    categories: ['religioso', 'artistico'],
    unesco: {
      officialName: 'Pilgrimage Church of Wies',
      year: 1983,
      criterion: '(i)(iii)',
    },
    lat: 47.6808,
    lon: 10.9001,
    description: {
      presentation:
        'Nel mezzo di verdi pascoli isolati ai piedi delle Prealpi bavaresi sorge l’esterno modesto e candido del più stupefacente capolavoro rococò dell’Europa centrale, iscritto dall’UNESCO fra i vertici dell’architettura religiosa del Settecento.',
      historicalContext:
        'Sorta tra il 1745 e il 1754 sul luogo di un miracolo lacrimoso attribuito a una statua lignea del Cristo Flagellato nel 1738, la chiesa fu affidata ai due fratelli architetto e stuccatore-pittore Dominikus e Johann Baptist Zimmermann.',
      artAndArchitecture:
        'Appena varcata la soglia sobria, l’aula ovale esplode in una sinfonia celeste di stucchi bianchi e dorati, colonne binate traforate, pulpito intagliato e l’immenso affresco della cupola che sfonda prospetticamente lo spazio verso il Giudizio Finale.',
      visitExperience:
        'Il contrasto fra i prati silenziosi con le mucche al pascolo all’esterno e la luce gloriosa e leggera che investe l’ovale rococò interno commuove credenti e appassionati d’arte.',
    },
    practical: {
      recommendedTime: '45 min – 1 ora',
      locationAndAccess: 'Wies 12, Steingaden (lungo la Strada Romantica tra Füssen e Oberammergau).',
      publicTransport: 'Raggiungibile con autobus regionali da Füssen, Steingaden o Peiting (corse meno frequenti la domenica) o in auto.',
      openingHoursNote: 'Aperta tutti i giorni dalle 8:00 alle 18:00/20:00 (evitare visite turistiche durante le Messe).',
      ticketsNote: 'Ingresso gratuito (offerta libera apprezzata per la manutenzione).',
      officialSite: 'https://www.wieskirche.de',
      accessibility: 'Ingresso completamente accessibile a livello.',
      tips: 'Facilissima deviazione di venti minuti sulla strada fra Füssen/Neuschwanstein e il Castello di Linderhof.',
    },
  },
  {
    id: 'alpi-zugspitze',
    cityId: 'alpi-bavaresi',
    voivodeshipId: 'baviera',
    nameIt: 'Zugspitze e Gola del Partnachklamm (Garmisch)',
    namePl: 'Zugspitze / Garmisch-Partenkirchen',
    zone: 'Castelli di Ludovico II, Wieskirche, Zugspitze e Berchtesgaden',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 47.4211,
    lon: 10.9854,
    description: {
      presentation:
        'Con i suoi 2.962 metri di altitudine sul confine austriaco, lo Zugspitze è la montagna più alta della Germania, raggiungibile in un solo balzo panoramico dalla spettacolare funivia dello Eibsee o dal trenino a cremagliera storico che parte da Garmisch-Partenkirchen.',
      historicalContext:
        'La vetta fu raggiunta per la prima volta nel 1820 e dal 1930 la Bayerische Zugspitzbahn aprì ai viaggiatori lo scenario dei ghiacciai bavaresi; ai suoi piedi, la storica gola della Partnachklamm fu scavata dal torrente alpino fino a ottanta metri di profondità.',
      artAndArchitecture:
        'In cima un’ampia piattaforma in acciaio e vetro collega i versanti tedesco e tirolese attorno alla croce dorata di vetta, regalando con cielo limpido una vista su oltre quattrocento cime alpine in quattro paesi (Germania, Austria, Italia e Svizzera).',
      visitExperience:
        'L’itinerario circolare perfetto sale con la funivia a doppia fune Zugspitze Seilbahn dal lago cristallino Eibsee, visita l’altopiano glaciale e ridiscende sul trenino a cremagliera attraversando la galleria scavata nella montagna.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno intero',
      locationAndAccess: 'Am Eibsee 6, Grainau / Garmisch-Partenkirchen.',
      publicTransport: 'Treni RB diretti ogni ora da Monaco Hbf fino a Garmisch-Partenkirchen (1h 20), poi collegamento diretto della Bayerische Zugspitzbahn fino all’Eibsee e alla vetta.',
      openingHoursNote: 'Impianti attivi tutto l’anno (salvo brevi revisioni programmate primaverili/autunnali o forte vento in quota).',
      ticketsNote: 'Biglietto andata-ritorno Zugspitze Rundreise a pagamento; verificare le webcam in cima prima di acquistare in giorni nuvolosi.',
      officialSite: 'https://zugspitze.de',
      accessibility: 'Funivia, treno a cremagliera e terrazze principali di vetta accessibili tramite ascensori.',
      tips: 'Portare sempre giacca antivento e occhiali da sole anche ad agosto: a quasi 3.000 m la temperatura è di 15–20 gradi inferiore rispetto alla valle.',
    },
  },
  {
    id: 'alpi-berchtesgaden',
    cityId: 'alpi-bavaresi',
    voivodeshipId: 'baviera',
    nameIt: 'Parco Nazionale di Berchtesgaden e Lago Königssee',
    namePl: 'Nationalpark Berchtesgaden / Königssee',
    zone: 'Castelli di Ludovico II, Wieskirche, Zugspitze e Berchtesgaden',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale', 'religioso'],
    lat: 47.5515,
    lon: 12.9760,
    description: {
      presentation:
        'All’estremo angolo sud-orientale della Baviera le pareti verticali del monte Watzmann precipitano direttamente nelle acque smeraldine e cristalline del Königssee, simile a un fiordo norvegese nel cuore dell’unico Parco Nazionale Alpino della Germania.',
      historicalContext:
        'Tutelato fin dal 1978, il parco preserva un ecosistema d’alta montagna integro; dal 1909 sul lago è rigorosamente consentita la sola navigazione silenziosa con barche elettriche per non inquinare né turbare la fauna.',
      artAndArchitecture:
        'Sulla penisola di Hirschau emerge come un gioiello la chiesetta barocca di San Bartolomeo (St. Bartholomä) dalle tipiche cupole a cipolla rosso mattone incorniciata dalla parete est del Watzmann alta 1.800 metri.',
      visitExperience:
        'Durante la navigazione verso San Bartolomeo e l’ancora più remoto lago Obersee, il barcaiolo spegne il motore davanti alla parete rocciosa suonando il flicorno per far risuonare la celebre eco multipla del Königssee.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno',
      locationAndAccess: 'Seelände 2, Schönau am Königssee (presso Berchtesgaden).',
      publicTransport: 'Da Salisburgo bus diretto 840 per Berchtesgaden e poi bus 841/842 per Königssee (10 min); da Monaco treno via Freilassing.',
      openingHoursNote: 'Navigazione operativa tutto l’anno (in inverno solo fino a St. Bartholomä; da metà aprile a metà ottobre fino a Salet/Obersee).',
      ticketsNote: 'Parco gratuito; navigazione elettrica a pagamento.',
      officialSite: 'https://www.nationalpark-berchtesgaden.bayern.de',
      accessibility: 'Battelli elettrici e passeggiata intorno al porticciolo/St. Bartholomä accessibili.',
      tips: 'Proseguire dalla fermata finale di Salet (in estate) con una facile camminata di venti minuti fino al lago Obersee e al pascolo della Fischunkelalm.',
    },
  },
];
