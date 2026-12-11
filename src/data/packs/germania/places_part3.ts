import { Place } from '../../../types/guide';

export const GERMAN_PLACES_PART3: Place[] = [
  // ================= ASSIA =================
  {
    id: 'francoforte-romerberg-duomo',
    cityId: 'francoforte',
    voivodeshipId: 'assia',
    nameIt: 'Römerberg, Paulskirche e Duomo Imperiale',
    namePl: 'Römerberg / Paulskirche / Kaiserdom St. Bartholomäus',
    zone: 'Römerberg, Goethe, Museumsufer e Skyline',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico', 'religioso'],
    lat: 50.1106,
    lon: 8.6821,
    description: {
      presentation:
        'Incassata tra i grattacieli bancari di Francoforte, la piazza del Römerberg con i frontoni a gradoni del Municipio medievale e il Duomo gotico in arenaria rossa custodisce la memoria delle elezioni imperiali e della nascita della democrazia tedesca.',
      historicalContext:
        'Fin dal 1356 la Bolla d’Oro stabilì che i re e imperatori del Sacro Romano Impero fossero eletti nel coro del Duomo di San Bartolomeo e festeggiati nella sala imperiale (Kaisersaal) del Römer; nel 1848 la vicina Paulskirche ospitò il primo Parlamento nazionale libero della Germania.',
      artAndArchitecture:
        'Il complesso del Municipio (Römer) presenta tre facciate gotiche a gradoni affacciate sulla Fontana della Giustizia e sulle case a graticcio fedelmente ricostruite dell’Ostzeile e della Neue Altstadt; il Kaiserdom svetta con la torre occidentale alta 95 metri disegnata da Madern Gerthener.',
      visitExperience:
        'Passeggiare fra la piazza, i vicoli della Nuova Città Vecchia, la rotonda civile della Paulskirche e le navate rosso-brune del Duomo permette di leggere nove secoli di storia costituzionale tedesca.',
    },
    practical: {
      recommendedTime: '1,5 – 2 ore',
      locationAndAccess: 'Römerberg e Domplatz, centro pedonale di Francoforte.',
      publicTransport: 'U4, U5 fermata Dom/Römer oppure S-Bahn Hauptwache / Konstablerwache.',
      openingHoursNote: 'Piazza sempre accessibile; Duomo aperto tutti i giorni (torre panoramica stagionale); Paulskirche 10:00–17:00.',
      ticketsNote: 'Ingresso gratuito al Duomo e alla Paulskirche; Kaisersaal e torre del Duomo a tariffa ridotta.',
      officialSite: 'https://www.frankfurt-tourismus.de',
      accessibility: 'Piazza e interni principali accessibili in sedia a rotelle; 328 gradini senza ascensore per la torre del Duomo.',
      tips: 'Salire sulla piattaforma del Kaiserdom (aprile–ottobre) regala una prospettiva ravvicinata unica tra guglie gotiche e torri di vetro.',
    },
  },
  {
    id: 'francoforte-casa-goethe',
    cityId: 'francoforte',
    voivodeshipId: 'assia',
    nameIt: 'Casa Natale di Goethe e Museo del Romanticismo',
    namePl: 'Goethe-Haus / Deutsches Romantik-Museum',
    zone: 'Römerberg, Goethe, Museumsufer e Skyline',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 50.1112,
    lon: 8.6776,
    description: {
      presentation:
        'Nella signorile dimora borghese di Großer Hirschgraben nacque il 28 agosto 1749 Johann Wolfgang von Goethe, che qui visse la giovinezza e compose i primi abbozzi del «Faust» e «I dolori del giovane Werther».',
      historicalContext:
        'Riedificata con fedeltà filologica dopo la Seconda guerra mondiale salvando in anticipo quasi tutti gli arredi originali, la casa mostra il tenore di vita dell’alta borghesia patrizia settecentesca di Francoforte.',
      artAndArchitecture:
        'Quattro piani ricchi di stufe in maiolica, biblioteca del padre giurista, cucina d’epoca, teatro delle marionette d’infanzia e scrittoio originale nella stanza di studio; accanto sorge il contemporaneo Deutsches Romantik-Museum inaugurato nel 2021.',
      visitExperience:
        'Il doppio percorso dalla casa settecentesca alle sale luminose del museo adiacente mette in dialogo le radici illuministiche di Goethe con l’esplosione poetica e pittorica del Romanticismo tedesco.',
    },
    practical: {
      recommendedTime: '1 – 1,5 ore',
      locationAndAccess: 'Großer Hirschgraben 23–25, a pochi minuti da Hauptwache.',
      publicTransport: 'S-Bahn/U-Bahn Hauptwache o Willy-Brandt-Platz.',
      openingHoursNote: 'Lunedì–sabato 10:00–18:00 (giovedì fino alle 21:00); domenica 10:00–17:30.',
      ticketsNote: 'Biglietto cumulativo per Goethe-Haus e Deutsches Romantik-Museum.',
      officialSite: 'https://frankfurter-goethe-haus.de',
      accessibility: 'Il Romantik-Museum è totalmente accessibile con ascensore; nella casa storica i piani superiori hanno scale d’epoca.',
      tips: 'Osservare nella sala d’ingresso l’orologio astronomico costruito appositamente per il padre del poeta.',
    },
  },
  {
    id: 'francoforte-museumsufer-stadel',
    cityId: 'francoforte',
    voivodeshipId: 'assia',
    nameIt: 'Museumsufer e Museo Städel',
    namePl: 'Museumsufer / Städel Museum',
    zone: 'Römerberg, Goethe, Museumsufer e Skyline',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 50.1030,
    lon: 8.6738,
    description: {
      presentation:
        'Lungo la sponda meridionale verdeggiante del Meno si snoda una delle passeggiate museali più celebri d’Europa, guidata dall’eccezionale pinacoteca dello Städel Museum con settecento anni di storia dell’arte.',
      historicalContext:
        'Fondato nel 1815 per lascito del banchiere e mecenate Johann Friedrich Städel, il museo aprì al pubblico una raccolta civica in continua crescita fino all’ampliamento ipogeo contemporaneo dei Gartenhallen inaugurato nel 2012.',
      artAndArchitecture:
        'All’interno delle eleganti sale ottocentesche e delle volte circolari luminose sotterranee sfilano opere di Botticelli, Jan van Eyck, Albrecht Dürer, Lucas Cranach, Rembrandt, Vermeer («Il Geografo»), Tischbein («Goethe nella campagna romana»), Monet, Kirchner e Bacon.',
      visitExperience:
        'Tra una visita e l’altra lungo lo Schaumainkai si incontrano anche il Museo di Architettura (DAM), il Museo del Cinema e il Museo delle Arti Applicate immersi sotto i platani sul fiume.',
    },
    practical: {
      recommendedTime: '2 – 3 ore',
      locationAndAccess: 'Schaumainkai 63, riva sud del Meno.',
      publicTransport: 'U1, U2, U3, U8 fermata Schweizer Platz; tram 15/16.',
      openingHoursNote: 'Martedì–domenica 10:00–18:00 (giovedì fino alle 21:00; lunedì chiuso).',
      ticketsNote: 'Ingresso a pagamento (MuseumsuferTicket valido 2 giorni su decine di musei).',
      officialSite: 'https://www.staedelmuseum.de',
      accessibility: 'Completamente accessibile tramite ascensori, rampe e carrozzine disponibili.',
      tips: 'Attraversare il ponte pedonale Eiserner Steg oppure lo Holbeinsteg dal centro storico per arrivare a piedi direttamente davanti allo Städel.',
    },
  },
  {
    id: 'francoforte-main-tower',
    cityId: 'francoforte',
    voivodeshipId: 'assia',
    nameIt: 'Main Tower e Quartiere Finanziario',
    namePl: 'Main Tower / Bankenviertel',
    zone: 'Römerberg, Goethe, Museumsufer e Skyline',
    type: 'monumento',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 50.1125,
    lon: 8.6722,
    description: {
      presentation:
        'Simbolo verticale dell’unica metropoli tedesca dotata di un vero skyline di grattacieli, la Main Tower offre una terrazza panoramica completamente all’aperto a duecento metri d’altezza sopra i tetti e il corso del Meno.',
      historicalContext:
        'Progettata dallo studio Schweger & Partner e ultimata nel 1999 in pieno boom finanziario attorno alla Banca Centrale Europea e alla Commerzbank Tower di Norman Foster, è rimasta l’unica torre del distretto accessibile liberamente al pubblico sulla sommità.',
      artAndArchitecture:
        'L’edificio combina due corpi geometrici accostati — un parallelepipedo vetrato e un cilindro azzurro — e custodisce nell’atrio le opere luminose di Bill Viola e Stephan Huber prima della salita con gli ascensori ad alta velocità (7 m/s).',
      visitExperience:
        'Dalla piattaforma esterna a 360 gradi lo sguardo abbraccia i grattacieli circostanti, i ponti sul Meno, i vigneti del Taunus e persino i profili dell’Odenwald nei giorni limpidi.',
    },
    practical: {
      recommendedTime: '45 min – 1 ora',
      locationAndAccess: 'Neue Mainzer Straße 52–58, Bankenviertel.',
      publicTransport: 'U-Bahn/S-Bahn Taunusanlage o Willy-Brandt-Platz.',
      openingHoursNote: 'Aperta tutto l’anno (domenica–giovedì 10:00–19:00/21:00, venerdì–sabato più tardi in estate; chiude in caso di vento forte o ghiaccio).',
      ticketsNote: 'Biglietto a pagamento (consigliata prenotazione online per il tramonto).',
      officialSite: 'https://www.maintower.de',
      accessibility: 'Ascensore fino al 53° piano; ultimi due brevi tratti di scale verso la terrazza panoramica aperta.',
      tips: 'Abbinare la visita alla passeggiata tra le installazioni sotto l’Eurotower e lungo l’anello verde delle antiche mura (Wallanlagen).',
    },
  },
  {
    id: 'francoforte-sachsenhausen-palmengarten',
    cityId: 'francoforte',
    voivodeshipId: 'assia',
    nameIt: 'Sachsenhausen (Apfelwein) e Palmengarten',
    namePl: 'Alt-Sachsenhausen / Palmengarten',
    zone: 'Römerberg, Goethe, Museumsufer e Skyline',
    type: 'quartiere',
    stars: 1,
    categories: ['ambientale', 'storico'],
    lat: 50.1048,
    lon: 8.6915,
    description: {
      presentation:
        'Due volti complementari della Francoforte più autentica e vivibile: le osterie secolari di sidro di mele tra i vicoli lastricati di Sachsenhausen e le grandi serre ottocentesche di palme e orchidee nel giardino botanico del Palmengarten.',
      historicalContext:
        'Risparmiato in buona parte dalle distruzioni belliche nel suo cuore conviviale, Alt-Sachsenhausen mantiene da secoli l’usanza delle Apfelweinwirtschaften, mentre il Palmengarten fu fondato nel 1871 dalla cittadinanza acquisendo la collezione esotica del duca di Nassau.',
      artAndArchitecture:
        'Tra insegne in ferro battuto e tavoloni comuni in legno di quercia si serve il «Stöffche» nelle tipiche brocche di gres grigio-blu (Bembel); nel Westend invece l’architettura in ferro e vetro del Palmenhaus ottocentesco ospita foreste tropicali e deserti.',
      visitExperience:
        'Un pomeriggio fra i sentieri fioriti del Palmengarten seguito da una cena conviviale a base di Frankfurter Grüne Soße e sidro artigianale regala la dimensione più cordiale della città.',
    },
    practical: {
      recommendedTime: '2 – 3 ore',
      locationAndAccess: 'Sachsenhausen a sud del Meno (Schweizer Straße / Klappergasse); Palmengarten a Siesmayerstraße 61.',
      publicTransport: 'Sachsenhausen: S-Bahn Lokalbahnhof o U-Bahn Schweizer Platz; Palmengarten: U4/U6/U7 Bockenheimer Warte.',
      openingHoursNote: 'Palmengarten aperto tutto l’anno 9:00–18:00 (inverno 16:00); osterie di Sachsenhausen aperte soprattutto dal tardo pomeriggio.',
      ticketsNote: 'Sachsenhausen accesso libero; Palmengarten ingresso a pagamento.',
      officialSite: 'https://www.palmengarten.de',
      accessibility: 'Viali e serre principali del Palmengarten pianeggianti e accessibili.',
      tips: 'Provare l’Apfelwein «pur» (secco) o «gespritzt» (allungato con acqua frizzante) nelle storiche locande lungo Textorstraße o Schweizer Straße.',
    },
  },
  {
    id: 'kassel-bergpark',
    cityId: 'kassel-assia',
    voivodeshipId: 'assia',
    nameIt: 'Bergpark Wilhelmshöhe e Statua di Ercole',
    namePl: 'Bergpark Wilhelmshöhe',
    zone: 'Bergpark Kassel, Marburgo, Wiesbaden e Siti UNESCO',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'ambientale', 'storico'],
    unesco: {
      officialName: 'Bergpark Wilhelmshöhe',
      year: 2013,
      criterion: '(iii)(iv)',
    },
    lat: 51.3159,
    lon: 9.3949,
    description: {
      presentation:
        'Il più grande parco collinare barocco e paesaggistico d’Europa, iscritto all’UNESCO per la spettacolare ingegneria idraulica delle cascate che scendono per due chilometri sotto la gigantesca statua di Ercole fino al castello neoclassico.',
      historicalContext:
        'Avviato nel 1696 dal langravio Carlo d’Assia-Kassel su progetto dell’architetto italiano Giovanni Francesco Guerniero, il sistema idrico funziona ancora oggi senza pompe meccaniche, sfruttando unicamente la pendenza naturale dei serbatoi montani.',
      artAndArchitecture:
        'Dall’Ottagono monumentale sormontato dalla copia bronzea dell’Ercole Farnese l’acqua precipita lungo gradoni in tufo vulcanico, oltrepassa il Ponte del Diavolo e l’Acquedotto Romano fino a innalzarsi nella Fontana Grande con un getto naturale alto oltre cinquanta metri davanti al Palazzo Wilhelmshöhe (che custodisce una splendida pinacoteca di Rembrandt).',
      visitExperience:
        'Seguire a piedi i giochi d’acqua durante le aperture estive (mercoledì, domenica e festivi dalle 14:30) insieme a centinaia di spettatori tra i prati è uno degli spettacoli monumentali più originali dell’intera Germania.',
    },
    practical: {
      recommendedTime: '3 – 4 ore',
      locationAndAccess: 'Schlosspark 1, lato occidentale di Kassel.',
      publicTransport: 'Tram 1 da Kassel Hauptbahnhof o Bahnhof Wilhelmshöhe (ICE) fino al capolinea Wilhelmshöhe (Park); bus 22/23 fino a Herkules.',
      openingHoursNote: 'Parco sempre aperto; giochi d’acqua (Wasserspiele) attivi dal 1° maggio al 3 ottobre ogni mercoledì, domenica e festivi dalle 14:30.',
      ticketsNote: 'Accesso al parco e ai giochi d’acqua gratuito; ingresso a pagamento per il Castello Wilhelmshöhe e il monumento dell’Ercole.',
      officialSite: 'https://www.heritage-kassel.de',
      accessibility: 'Viali inferiori davanti al castello accessibili; la discesa lungo le cascate presenta gradinate e pendenze notevoli.',
      tips: 'Salire con il bus fino all’Ercole prima delle 14:15 per vedere l’inizio delle cascate dall’alto e poi scendere al passo del flusso d’acqua fino al lago del castello.',
    },
  },
  {
    id: 'marburgo-elisabetta',
    cityId: 'kassel-assia',
    voivodeshipId: 'assia',
    nameIt: 'Marburgo: Santa Elisabetta e Centro Storico',
    namePl: 'Marburg: Elisabethkirche / Oberstadt',
    zone: 'Bergpark Kassel, Marburgo, Wiesbaden e Siti UNESCO',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 50.8147,
    lon: 8.7695,
    description: {
      presentation:
        'Adagiata lungo i ripidi tornanti sopra il fiume Lahn, Marburgo è celebre per la Chiesa di Santa Elisabetta — primo grande edificio in puro stile gotico francese sul suolo tedesco — e per il borgo universitario a graticcio dove studiarono i fratelli Grimm.',
      historicalContext:
        'Eretta dall’Ordine Teutonico tra il 1235 e il 1283 sulla tomba di santa Elisabetta d’Ungheria, divenne nel Medioevo meta di pellegrinaggio regale, mentre nel 1527 vi fu fondata la prima università protestante al mondo (Philipps-Universität).',
      artAndArchitecture:
        'La basilica a sala (Hallenkirche) in arenaria chiara presenta navate di identica altezza coronate da due alte torri e custodisce il magnifico reliquiario in argento dorato e gemme di santa Elisabetta; in cima alla collina troneggia il Castello dei Langravi, sede del celebre Colloquio di Marburgo del 1529 tra Lutero e Zwingli.',
      visitExperience:
        'Salire dalla chiesa gotica attraverso le scalinate e i vicoli studenteschi della Oberstadt con il municipio cinquecentesco fino alle terrazze del castello regala un’immersione vivace e intatta nella Germania delle università storiche.',
    },
    practical: {
      recommendedTime: '2,5 – 3 ore',
      locationAndAccess: 'Elisabethstraße 1 e Oberstadt sul colle del castello.',
      publicTransport: 'Treni regionali diretti RE da Francoforte (1 ora) e da Kassel (1 ora); ascensori pubblici urbani collegano la valle alla Oberstadt.',
      openingHoursNote: 'Elisabethkirche aperta generalmente 9:00–17:00/18:00; Castello martedì–domenica.',
      ticketsNote: 'Ingresso simbolico alla Elisabethkirche; Castello a pagamento.',
      officialSite: 'https://www.marburg-tourismus.de',
      accessibility: 'Due comodi ascensori urbani gratuiti (Oberstadtaufzug) superano il dislivello fino al cuore pedonale collinare.',
      tips: 'Seguire lungo i vicoli le installazioni del percorso fiabesco dei Grimm (Grimm-Dich-Pfad) disseminate sui muri e sulle scale della città alta.',
    },
  },
  {
    id: 'wiesbaden-kurhaus',
    cityId: 'kassel-assia',
    voivodeshipId: 'assia',
    nameIt: 'Wiesbaden: Kurhaus, Termali e Neroberg',
    namePl: 'Wiesbaden: Kurhaus / Nerobergbahn',
    zone: 'Bergpark Kassel, Marburgo, Wiesbaden e Siti UNESCO',
    type: 'monumento',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 50.0846,
    lon: 8.2464,
    description: {
      presentation:
        'Elegante capitale termale dell’Assia risparmiata dalle grandi distruzioni belliche, Wiesbaden conserva viali storicisti luminosi, il monumentale Kurhaus con il colonnato più lungo d’Europa e le sorgenti calde note fin dall’antichità romana.',
      historicalContext:
        'Nota ai Romani come Aquae Mattiacorum, raggiunse l’apice mondano tra Ottocento e Belle Époque come residenza estiva imperiale frequentata da Dostoevskij (che qui si ispirò per «Il giocatore»), Brahms, Wagner e zar russi.',
      artAndArchitecture:
        'Il maestoso Kurhaus neoclassico di Friedrich von Thiersch (1907) accoglie una cupola rivestita di mosaici e lo storico casinò, affiancato dal Teatro di Stato e dal Parco termale; poco a nord la funicolare idraulica ottocentesca Nerobergbahn sale tra ville liberty alla Chiesa Ortodossa Russa dalle cupole dorate.',
      visitExperience:
        'Un percorso fra lo zampillo minerale della fontana Kochbrunnen (66 °C), il centro pedonale attorno alla Marktkirche neogotica in mattoni e la salita sul Neroberg restituisce tutto il fascino della Belle Époque renana.',
    },
    practical: {
      recommendedTime: '2 – 3 ore',
      locationAndAccess: 'Kurhausplatz 1 e quartiere storico termale (Fünfeck).',
      publicTransport: 'S-Bahn S1/S8/S9 da Francoforte (40 min) o collegamenti diretti da Magonza (15 min).',
      openingHoursNote: 'Kurhaus visitabile nelle aree pubbliche tutti i giorni; Nerobergbahn attiva da aprile a ottobre.',
      ticketsNote: 'Passeggiata e Kochbrunnen gratuiti; biglietto per Nerobergbahn e bagni termali Kaiser-Friedrich-Therme.',
      officialSite: 'https://www.wiesbaden.de',
      accessibility: 'Centro e Kurpark interamente pianeggianti e accessibili.',
      tips: 'Assaggiare o semplicemente toccare l’acqua sulfurea calda della fonte pubblica Kochbrunnen prima di salire sulla funicolare ad acqua del Neroberg.',
    },
  },
  {
    id: 'assia-messel-lorsch',
    cityId: 'kassel-assia',
    voivodeshipId: 'assia',
    nameIt: 'Abbazia di Lorsch, Mathildenhöhe e Fossa di Messel',
    namePl: 'Kloster Lorsch / Mathildenhöhe Darmstadt / Grube Messel',
    zone: 'Bergpark Kassel, Marburgo, Wiesbaden e Siti UNESCO',
    type: 'sito-storico',
    stars: 1,
    categories: ['storico', 'artistico', 'ambientale'],
    unesco: {
      officialName: 'Abbazia di Lorsch (1991), Fossa di Messel (1995) e Mathildenhöhe Darmstadt (2021)',
      year: 1991,
      criterion: '(iii)(iv) · Messel (viii)',
    },
    lat: 49.8768,
    lon: 8.6667,
    description: {
      presentation:
        'Tre distinti siti Patrimonio Mondiale UNESCO riuniti nel sud dell’Assia: l’enigmatica Torhalle carolingia di Lorsch, la celebre colonia Art Nouveau di Darmstadt sulla collina Mathildenhöhe e la cava fossilifera eocenica di Messel.',
      historicalContext:
        'La celebre porta di Lorsch (ca. 800 d.C.) è l’unico edificio carolingio conservato quasi integralmente sopra suolo tedesco; la Mathildenhöhe nacque nel 1899 come laboratorio d’avanguardia Jugendstil di Joseph Maria Olbrich, mentre gli scisti bituminosi di Messel fotografano la vita dei primi mammiferi di 47 milioni di anni fa.',
      artAndArchitecture:
        'La Torhalle colpisce per l’intarsio bicromo di piastrelle romboidali rosse e bianche su arcate classiche; sulla Mathildenhöhe spicca la torre nuziale a cinque dita (Hochzeitsturm) accanto alle case d’artista e alla cappella russa; il centro visitatori di Messel espone fossili eccezionali di cavalli primitivi e pipistrelli con tessuti molli conservati.',
      visitExperience:
        'Collegando Darmstadt, Messel e Lorsch tra loro vicinissimi, il viaggiatore attraversa in una sola giornata la preistoria della Terra, il Medioevo carolingio e la nascita del design moderno.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno (combinando i siti)',
      locationAndAccess: 'Mathildenhöhe a Darmstadt; Grube Messel a 9 km NE di Darmstadt; Kloster Lorsch lungo la Bergstraße.',
      publicTransport: 'Treni regionali da Francoforte a Darmstadt (20 min), bus F per Mathildenhöhe; treni RB/RE per Lorsch e Messel.',
      openingHoursNote: 'Torhalle di Lorsch visitabile tutto l’anno (museo chiuso lunedì); Mathildenhöhe esterna sempre aperta.',
      ticketsNote: 'Accesso ai parchi gratuito; biglietti separati per musei e discese guidate nella cava di Messel.',
      officialSite: 'https://www.mathildenhoehe.eu',
      accessibility: 'Mathildenhöhe e centro visitatori di Messel accessibili; percorso interno alla cava di Messel parzialmente sterrato.',
      tips: 'Prenotare in anticipo l’escursione guidata sul fondo della cava di Messel se si desidera scendere nello scavo fossilifero.',
    },
  },

  // ================= AMBURGO =================
  {
    id: 'amburgo-speicherstadt',
    cityId: 'amburgo',
    voivodeshipId: 'amburgo',
    nameIt: 'Speicherstadt e Quartiere dei Kontorhaus',
    namePl: 'Speicherstadt und Kontorhausviertel mit Chilehaus',
    zone: 'Speicherstadt, Elbphilharmonie e Porto',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Speicherstadt and Kontorhaus District with Chilehaus',
      year: 2015,
      criterion: '(iv)',
    },
    lat: 53.5453,
    lon: 9.9977,
    description: {
      presentation:
        'Il più vasto complesso unitario al mondo di magazzini portuali su palafitte di quercia — unito al vicino quartiere commerciale di palazzi espressionisti in laterizio guidati dalla prua tagliente della Chilehaus — forma il cuore Patrimonio UNESCO di Amburgo.',
      historicalContext:
        'Costruita fra il 1883 e il 1927 nella zona franca doganale del porto per conservare caffè, tè, spezie e tappeti orientali provenienti dalle rotte oceaniche, la Speicherstadt fu affiancata negli anni Venti dai primi moderni edifici europei dedicati esclusivamente a uffici (Kontorhäuser).',
      artAndArchitecture:
        'I lunghi canyon acquatici (Fleete) fiancheggiati da torrette, timpani neogotici in mattoni rossi e ponti metallici verdi contrastano con la celebre Chilehaus di Fritz Höger (1924), il cui spigolo acuto richiama la prua di un transatlantico in mattoni di clinker scuro.',
      visitExperience:
        'Passeggiare sul ponte Poggenmühlen-Brücke tra le geometrie rosse specchiate nei canali e poi visitare il Miniatur Wunderland o la Speicherstadtmuseum regala uno degli scorci urbani più iconici del Nord Europa.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Tra Deichtorhallen, Kehrwieder e HafenCity; Chilehaus su Fischertwiete 2.',
      publicTransport: 'U3 Messberg, U4 Überseequartier o U1 Meßberg.',
      openingHoursNote: 'Quartieri esterni sempre aperti giorno e notte (molto suggestivi con l’illuminazione serale); musei interni diurni.',
      ticketsNote: 'Passeggiata esterna gratuita; ingresso a pagamento per Miniatur Wunderland, Museo delle Spezie e Dogana.',
      officialSite: 'https://www.hamburg.com',
      accessibility: 'Ponti e banchine in gran parte accessibili e pianeggianti (alcune strade acciottolate storiche).',
      tips: 'Fermarsi al tramonto sul Poggenmühlen-Brücke davanti al Castello sull’Acqua (Wasserschloss) e poi entrare nell’atrio e cortile interno della Chilehaus.',
    },
  },
  {
    id: 'amburgo-elbphilharmonie',
    cityId: 'amburgo',
    voivodeshipId: 'amburgo',
    nameIt: 'Elbphilharmonie e HafenCity',
    namePl: 'Elbphilharmonie Hamburg',
    zone: 'Speicherstadt, Elbphilharmonie e Porto',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 53.5413,
    lon: 9.9841,
    description: {
      presentation:
        'La spettacolare onda di cristallo costruita sopra lo storico magazzino di cacao Kaispeicher A sulla punta occidentale di HafenCity è divenuta dal 2017 il nuovo emblema architettonico e musicale di Amburgo.',
      historicalContext:
        'Progettata dagli architetti svizzeri Herzog & de Meuron e inaugurata nel gennaio 2017 dopo dieci anni di lavori complessi sull’acqua, integra la memoria portuale del 1963 con una delle sale da concerto dall’acustica più raffinata al mondo.',
      artAndArchitecture:
        'Una scala mobile curva lunga 82 metri («The Tube») trasporta i visitatori fino alla Plaza pubblica posta a 37 metri d’altezza tra il vecchio corpo di mattoni e le vele di vetro ondulate; al centro poggia la Grande Sala a vigneto da 2.100 posti rivestita da diecimila pannelli in gesso acustico fresati su misura.',
      visitExperience:
        'Dalla galleria esterna continua della Plaza si abbraccia a 360 gradi l’intero porto mercantile con le gru, le navi da crociera sull’Elba e le guglie delle chiese cittadine.',
    },
    practical: {
      recommendedTime: '1 ora (Plaza) · o serata di concerto',
      locationAndAccess: 'Platz der Deutschen Einheit 4, punta di HafenCity.',
      publicTransport: 'U3 Baumwall (8 min a piedi), U4 Überseequartier oppure traghetto HADAG linea 72 da Landungsbrücken.',
      openingHoursNote: 'Plaza aperta tutti i giorni 10:00–24:00 (ultimo ingresso 23:30); visite guidate alle sale su prenotazione.',
      ticketsNote: 'Biglietto per la sola Plaza gratuito in loco al botteghino il giorno stesso (piccolo sovrapprezzo per prenotazione online garantita).',
      officialSite: 'https://www.elbphilharmonie.de',
      accessibility: 'Completamente accessibile con ascensori diretti dal livello stradale alla Plaza e alle sale.',
      tips: 'Arrivare in traghetto linea 72 dalle Landungsbrücken fino al molo Elbphilharmonie per ammirare da sotto l’intera prua vitrea sospesa sull’Elba.',
    },
  },
  {
    id: 'amburgo-landungsbrucken',
    cityId: 'amburgo',
    voivodeshipId: 'amburgo',
    nameIt: 'Porto di Amburgo, Landungsbrücken e Tunnel sotto l’Elba',
    namePl: 'St. Pauli-Landungsbrücken / Alter Elbtunnel',
    zone: 'Speicherstadt, Elbphilharmonie e Porto',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 53.5459,
    lon: 9.9675,
    description: {
      presentation:
        'Il cuore pulsante del grande porto dell’Elba: i lunghi pontili galleggianti delle Landungsbrücken, le navi museo ormeggiate e il geniale tunnel pedonale sotterraneo del 1911 rivestito in maioliche smaltate sotto l’alveo del fiume.',
      historicalContext:
        'Inaugurati nel 1910 per i grandi piroscafi passeggeri diretti alle Americhe e affiancati l’anno dopo dal primo tunnel fluviale dell’Europa continentale (St. Pauli-Elbtunnel), i moli collegano oggi i quartieri settentrionali ai cantieri navali della sponda sud.',
      artAndArchitecture:
        'Il padiglione principale verde-rame in tufo con la torre dell’orologio e il misuratore di marea precede l’ingresso a cupola dell’Alter Elbtunnel, dove grandi ascensori storici scendono a 24 metri sotto terra lungo due gallerie piastrellate decorate con rilievi marini.',
      visitExperience:
        'Attraversare a piedi il tunnel fino al belvedere Steinwerder per vedere l’intero profilo urbano sull’acqua e poi salire su un traghetto urbano HADAG o sul veliero museo Rickmer Rickmers è un rito irrinunciabile di Amburgo.',
    },
    practical: {
      recommendedTime: '1,5 – 2 ore',
      locationAndAccess: 'Bei den St. Pauli-Landungsbrücken, St. Pauli.',
      publicTransport: 'S1/S3 e U3 fermata Landungsbrücken.',
      openingHoursNote: 'Pontili e Alter Elbtunnel aperti 24 ore su 24 per pedoni e biciclette.',
      ticketsNote: 'Alter Elbtunnel e accesso ai pontili gratuiti; traghetti HADAG compresi nei normali biglietti HVV.',
      officialSite: 'https://www.hamburg.de',
      accessibility: 'Grandi ascensori di epoca storica alle estremità del tunnel sotto l’Elba; banchine pianeggianti.',
      tips: 'Prendere la linea pubblica HADAG 62 da Landungsbrücken (Ponte 3) fino a Övelgönne o Finkenwerder invece dei più costosi tour privati per godersi la stessa panoramica del porto.',
    },
  },
  {
    id: 'amburgo-michel',
    cityId: 'amburgo',
    voivodeshipId: 'amburgo',
    nameIt: 'Chiesa di San Michele (Michel) e Memoriale di San Nicola',
    namePl: 'Hauptkirche St. Michaelis / Mahnmal St. Nikolai',
    zone: 'Alster, Municipio, San Michele ed Elba Occidentale',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 53.5484,
    lon: 9.9788,
    description: {
      presentation:
        'Affettuosamente chiamata «il Michel», la grande chiesa barocca in mattoni bianchi e rame verde è il punto di riferimento spirituale e panoramico dei naviganti di Amburgo, affiancata poco più a est dalle drammatiche rovine memoriali di San Nicola.',
      historicalContext:
        'Ricostruita più volte tra Settecento e inizio Novecento dopo fulmini e incendi, San Michele resistette in buona parte ai bombardamenti del 1943–1945, mentre la chiesa neogotica di San Nicola (un tempo l’edificio più alto del mondo dal 1874 al 1876) fu lasciata in rovina come monito contro la guerra.',
      artAndArchitecture:
        'L’ampio interno luminoso bianco e oro del Michel può accogliere fino a duemilacinquecento fedeli con cinque grandi organi e il celebre campanile alto 132 metri coronato dalla lanterna in rame; a St. Nikolai l’alta guglia di 147 metri superstite ospita oggi un ascensore panoramico trasparente e un toccante museo nelle cripte.',
      visitExperience:
        'Salire sulla piattaforma del Michel a 106 metri (ascoltando alle 10:00 o alle 21:00 il trombettista della torre che intona il corale barocco) e scendere poi nelle cripte di San Nicola completa la storia moderna della città.',
    },
    practical: {
      recommendedTime: '1,5 ore (entrambi i siti)',
      locationAndAccess: 'Englische Planke 1 (St. Michaelis) e Willy-Brandt-Straße 60 (St. Nikolai).',
      publicTransport: 'U3 Rödingsmarkt o Baumwall / St. Pauli.',
      openingHoursNote: 'St. Michaelis aperta tutti i giorni 9:00/10:00–18:00/20:00 (anche salite notturne in estate); St. Nikolai tutti i giorni 10:00–18:00.',
      ticketsNote: 'Ingresso gratuito alla navata del Michel; biglietto per torre, cripte e ascensore di St. Nikolai.',
      officialSite: 'https://www.st-michaelis.de',
      accessibility: 'Ascensori panoramici disponibili in entrambe le torri (al Michel gli ultimi gradini finali sono solo a piedi).',
      tips: 'Nei pressi del Michel visitare le graziose casette a schiera sei-settecentesche dei Krameramtsstuben, ultimo vicolo di botteghe mercantili del Seicento scampato al tempo.',
    },
  },
  {
    id: 'amburgo-alster-municipio',
    cityId: 'amburgo',
    voivodeshipId: 'amburgo',
    nameIt: 'Municipio, Binnenalster e Kunsthalle',
    namePl: 'Hamburger Rathaus / Alster / Hamburger Kunsthalle',
    zone: 'Alster, Municipio, San Michele ed Elba Occidentale',
    type: 'monumento',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 53.5504,
    lon: 9.9924,
    description: {
      presentation:
        'Il salotto civico ed elegante della città libera anseatica si apre attorno al bacino interno del Binnenalster, dominato dall’imponente Municipio neorinascimentale in pietra arenaria e dalle grandi gallerie d’arte della Kunsthalle.',
      historicalContext:
        'Inaugurato nel 1897 dopo il grande incendio del 1842 su quattromila pali di quercia nel terreno melmoso, il Rathaus ospita ancora il Parlamento e il Senato della Città-Stato di Amburgo.',
      artAndArchitecture:
        'La facciata lunga 111 metri decorata con venti statue di imperatori introduce al cortile interno con la Fontana di Igea e alle 647 sale di rappresentanza; a poche centinaia di metri la Kunsthalle riunisce capolavori di Caspar David Friedrich («Il viandante sul mare di nebbia»), Runge, Max Liebermann e arte contemporanea.',
      visitExperience:
        'Dal portico delle Alsterarkaden lungo il canale fino alle passeggiate intorno ai due laghi dell’Alster e alle sale romantiche della Kunsthalle si assapora l’eleganza anseatica borghese della città.',
    },
    practical: {
      recommendedTime: '2,5 – 3 ore',
      locationAndAccess: 'Rathausmarkt 1 e Glockengießerwall 5 (Kunsthalle).',
      publicTransport: 'Nodo centrale Jungfernstieg (U1/U2/U4/S1/S3) e Hauptbahnhof.',
      openingHoursNote: 'Cortile ed atrio del Rathaus sempre accessibili (visite guidate alle sale storiche su orario); Kunsthalle martedì–domenica 10:00–18:00.',
      ticketsNote: 'Atrio del Municipio gratuito; visita guidata e Kunsthalle a pagamento.',
      officialSite: 'https://www.hamburger-kunsthalle.de',
      accessibility: 'Kunsthalle e piano terra del Rathaus pienamente accessibili con ascensori.',
      tips: 'Alla Kunsthalle dedicare particolare attenzione alle grandi tele di Caspar David Friedrich nella Galleria dell’Ottocento.',
    },
  },
  {
    id: 'amburgo-reeperbahn-blankenese',
    cityId: 'amburgo',
    voivodeshipId: 'amburgo',
    nameIt: 'St. Pauli, Fischmarkt e Blankenese',
    namePl: 'St. Pauli / Altonaer Fischmarkt / Treppenviertel Blankenese',
    zone: 'Alster, Municipio, San Michele ed Elba Occidentale',
    type: 'quartiere',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 53.5495,
    lon: 9.9565,
    description: {
      presentation:
        'Dalla leggendaria storia musicale di St. Pauli — dove i Beatles mossero i primi passi professionali nei club intorno alla Große Freiheit — alle aste del pesce all’alba del Fischmarkt fino alle cinquemila scale fiorite dell’antico borgo di pescatori di Blankenese.',
      historicalContext:
        'Quartiere dei cordai e marinai fuori dalle mura cittadine dal Seicento, St. Pauli divenne dal 1960 crocevia della musica rock internazionale; lungo la riva alta dell’Elba verso ovest si adagia invece il tranquillo quartiere di Blankenese con case di capitani di lungo corso.',
      artAndArchitecture:
        'Tra i mattoni della Fischauktionshalle del 1896 affacciata sull’acqua e il dedalo pedonale del Treppenviertel a Blankenese, con minuscole case bianche dal tetto spiovente collegate solo da ripide scalinate verso le spiagge fluviali dell’Elba, il contrasto paesaggistico è totale.',
      visitExperience:
        'La mattina della domenica tra le grida dei banditori di frutta e pesce al Fischmarkt (dalle 5:00 alle 9:30) e una passeggiata pomeridiana sui belvedere sabbiosi di Blankenese rivelano tutta l’anima marittima di Amburgo.',
    },
    practical: {
      recommendedTime: '2,5 – 3 ore',
      locationAndAccess: 'Große Elbstraße 9 (Fischmarkt), Reeperbahn (St. Pauli) e Treppenviertel (Blankenese).',
      publicTransport: 'S1/S3 Reeperbahn oppure S1 fino a Blankenese; bus 488 («Bergziege») sul Treppenviertel.',
      openingHoursNote: 'Fischmarkt ogni domenica mattina 5:00–9:30 (inverno 7:00–9:30); quartieri sempre accessibili.',
      ticketsNote: 'Accesso pubblico gratuito ovunque.',
      officialSite: 'https://www.hamburg.com',
      accessibility: 'Fischmarkt e St. Pauli pianeggianti; il Treppenviertel di Blankenese ha centinaia di gradini ripidi (usare il minibus di linea lungo il lungofiume).',
      tips: 'Dalla stazione di Blankenese scendere al fiume seguendo le scalinate e poi tornare lungo la spiaggia bianca di Falkenstein.',
    },
  },

  // ================= BREMA =================
  {
    id: 'brema-municipio-rolando',
    cityId: 'brema',
    voivodeshipId: 'brema',
    nameIt: 'Municipio di Brema e Statua di Rolando',
    namePl: 'Rathaus und Roland auf dem Marktplatz von Bremen',
    zone: 'Marktplatz UNESCO, Schnoor e Bremerhaven',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Town Hall and Roland on the Marketplace of Bremen',
      year: 2004,
      criterion: '(iii)(iv)(vi)',
    },
    lat: 53.0760,
    lon: 8.8074,
    description: {
      presentation:
        'Sulla splendida Marktplatz di Brema sorge la più compiuta testimonianza medievale e rinascimentale delle libertà civiche dell’Europa settentrionale: il Municipio gotico rivestito dalla fastosa facciata del Rinascimento del Weser, vegliato dal colossale Rolando di pietra.',
      historicalContext:
        'Eretto tra il 1405 e il 1410 come sede del consiglio municipale anseatico, il Rathaus ricevette fra il 1608 e il 1612 una spettacolare facciata porticata disegnata da Lüder von Bentheim; davanti ad esso fin dal 1404 la statua di Rolando (alta 5,5 m con il baldacchino di oltre dieci) simboleggia i diritti imperiali di autonomia cittadina.',
      artAndArchitecture:
        'La Sala Superiore (Obere Rathaushalle) lunga quaranta metri presenta splendidi soffitti a travi dipinte, modelli di galeoni pendenti e la Camera d’Oro in stile Jugendstil di Heinrich Vogeler, mentre nei sotterranei riposa il celebre Ratskeller dal 1405 con oltre seicento etichette di vini tedeschi.',
      visitExperience:
        'Affacciarsi sulla piazza cinta anche dallo Schütting (casa dei mercanti fiamminghi) e dalle facciate a gradoni trasmette intatta l’orgogliosa autonomia di questa antica Repubblica cittadina.',
    },
    practical: {
      recommendedTime: '1,5 ore',
      locationAndAccess: 'Am Markt 21, centro pedonale di Brema.',
      publicTransport: 'Tram 2, 3, 4, 6, 8 da Bremen Hauptbahnhof (5 min) fino a Domsheide o Obernstraße.',
      openingHoursNote: 'Piazza sempre accessibile; visite guidate agli interni del Municipio quasi ogni giorno in orari fissi (verificare eventi istituzionali).',
      ticketsNote: 'Ingresso al Ratskeller e piazza gratuiti; visita guidata alle sale storiche del Rathaus a pagamento.',
      officialSite: 'https://www.rathaus.bremen.de',
      accessibility: 'Piazza pianeggiante; accesso guidato alle sale storiche del Rathaus con montascale su preavviso.',
      tips: 'Prenotare alla vicina Bremen Tourismus (sul Marktplatz) la visita guidata della Obere Rathaushalle che mostra la Camera d’Oro altrimenti chiusa.',
    },
  },
  {
    id: 'brema-schnoor-bottcherstrasse',
    cityId: 'brema',
    voivodeshipId: 'brema',
    nameIt: 'Quartiere dello Schnoor e Böttcherstraße',
    namePl: 'Schnoorviertel / Böttcherstraße',
    zone: 'Marktplatz UNESCO, Schnoor e Bremerhaven',
    type: 'quartiere',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 53.0731,
    lon: 8.8097,
    description: {
      presentation:
        'Due gioielli urbanistici adiacenti alla Marktplatz che sembrano usciti da due mondi opposti: il labirinto quattrocentesco delle minuscole case colorate dello Schnoor e la stravagante galleria espressionista in mattoni della Böttcherstraße.',
      historicalContext:
        'Lo Schnoor («filo/fune» in basso tedesco) era il quartiere medievale dei fabbricanti di funi e pescatori sulle rive del Weser, rimasto integro attraverso i secoli; la Böttcherstraße nacque invece fra il 1922 e il 1931 per volontà del mercante di caffè Ludwig Roselius (inventore del caffè decaffeinato) su progetto di Bernhard Hoetger.',
      artAndArchitecture:
        'Nello Schnoor alcune casette sono talmente strette che due persone fanno fatica a incrociarsi fra botteghe artigiane e caffè minuscoli; nella Böttcherstraße sfilano invece archi asimmetrici in cotto scuro, il rilievo dorato del Portatore di Luce, il Museo Paula Modersohn-Becker e un celebre carillon di trenta campane in porcellana di Meißen.',
      visitExperience:
        'Passare in dieci minuti dai vicoli da fiaba medievale alle sculture espressioniste e al suono del carillon di porcellana (che risuona a ore fisse) è una delle passeggiate più originali del nord Germania.',
    },
    practical: {
      recommendedTime: '1,5 – 2 ore',
      locationAndAccess: 'Böttcherstraße subito a sud-ovest del Marktplatz; Schnoor pochi minuti più a sud-est verso il Weser.',
      publicTransport: 'Tram 2, 3, 4, 6 fermata Domsheide o Brill.',
      openingHoursNote: 'Vie sempre accessibili a piedi; carillon di porcellana attivo a ore fisse fra le 12:00 e le 18:00.',
      ticketsNote: 'Accesso ai quartieri gratuito; musei della Böttcherstraße a pagamento.',
      officialSite: 'https://www.boettcherstrasse.de',
      accessibility: 'Böttcherstraße pianeggiante; lo Schnoor presenta acciottolato stretto ma quasi privo di scalini.',
      tips: 'Fermarsi nella corte interna della Böttcherstraße alle 12:00, 15:00 o 18:00 per vedere girare i pannelli lignei scolpiti con gli esploratori oceanici al suono delle campane di Meißen.',
    },
  },
  {
    id: 'brema-duomo-musicanti',
    cityId: 'brema',
    voivodeshipId: 'brema',
    nameIt: 'Duomo di San Pietro e Statua dei Musicanti di Brema',
    namePl: 'St. Petri Dom / Bremer Stadtmusikanten',
    zone: 'Marktplatz UNESCO, Schnoor e Bremerhaven',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'storico'],
    lat: 53.0754,
    lon: 8.8087,
    description: {
      presentation:
        'Le due alte torri gemelle del Duomo di San Pietro dominano il lato orientale del Marktplatz, accanto alla celebre scultura bronzea di Gerhard Marcks dedicata ai quattro animali protagonisti della fiaba dei fratelli Grimm.',
      historicalContext:
        'Sede episcopale fondata già nel 789 e riedificata dall’XI al XIII secolo in pietra arenaria e mattoni fra forme romaniche e prime gotiche; dal 1953 sul fianco occidentale del Municipio veglia invece la scultura dei Musicanti (asino, cane, gatto e gallo), che nella fiaba sognarono Brema come città libera dove suonare senza padroni.',
      artAndArchitecture:
        'Il Duomo custodisce due suggestive cripte romaniche — in una delle quali si conserva un fonte battesimale in bronzo del Duecento — oltre al suggestivo Bleikeller sotterraneo noto per le mummie naturali seicentesche, un chiostro gotico e una torre sud salibile fino a 68 metri.',
      visitExperience:
        'Secondo la tradizione locale bisogna afferrare con entrambe le mani le zampe anteriori dell’asino di bronzo (lucide per i milioni di tocchi) per esprimere un desiderio.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Sandstraße 10–12 (Duomo) e Schoppensteel / angolo ovest del Municipio (Musicanti).',
      publicTransport: 'Tram fino a Domsheide (3 min a piedi).',
      openingHoursNote: 'Duomo aperto generalmente lunedì–venerdì 10:00–17:00, sabato 10:00–14:00, domenica 14:00–17:00; statua esterna sempre visibile.',
      ticketsNote: 'Duomo e statua gratuiti; piccolo biglietto per salire sulla torre sud e museo del Duomo.',
      officialSite: 'https://www.stpetridom.de',
      accessibility: 'Navata del Duomo e piazza dei Musicanti accessibili; cripte e torre tramite scale.',
      tips: 'Toccare le zampe dell’asino con tutte e due le mani — i bremesi scherzano dicendo che chi tocca con una mano sola è un asino che saluta un altro asino.',
    },
  },
  {
    id: 'bremerhaven-emigrazione-klimahaus',
    cityId: 'brema',
    voivodeshipId: 'brema',
    nameIt: 'Bremerhaven: Museo dell’Emigrazione e Klimahaus',
    namePl: 'Deutsches Auswandererhaus / Klimahaus Bremerhaven',
    zone: 'Marktplatz UNESCO, Schnoor e Bremerhaven',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 53.5435,
    lon: 8.5738,
    description: {
      presentation:
        'Allo sbocco del Weser sul Mare del Nord, Bremerhaven ospita due fra i musei esperienziali più applauditi d’Europa: il Museo Tedesco dell’Emigrazione e l’avveniristica Klimahaus 8° Ost.',
      historicalContext:
        'Dal porto di Bremerhaven tra il 1830 e il 1974 salparono oltre sette milioni di emigranti tedeschi, polacchi ed europei verso gli Stati Uniti e il Brasile; l’antico bacino portuale (Alter Hafen) è stato trasformato negli anni Duemila nel polo culturale dei Havenwelten.',
      artAndArchitecture:
        'Nel Deutsches Auswandererhaus ogni visitatore riceve la carta d’imbarco di un passeggero reale per riviverne le banchine, le cuccette di terza classe sul transatlantico e la sala d’arrivo di Ellis Island; nella vicina vela vetrata della Klimahaus si compie invece un viaggio fisico lungo l’ottavo meridiano est attraversando deserti roventi, ghiacciai svizzeri, isole Samoa e foreste amazzoniche ricostruite con temperature e umidità reali.',
      visitExperience:
        'Perfetto completamento marittimo di un soggiorno a Brema, apprezzatissimo anche da famiglie e viaggiatori interessati alla storia sociale dell’Ottocento e Novecento.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno',
      locationAndAccess: 'Columbusstraße / Havenwelten, Bremerhaven.',
      publicTransport: 'Treni regionali RE ogni ora da Bremen Hauptbahnhof (40 min) fino a Bremerhaven Hbf, poi bus 502/505/506.',
      openingHoursNote: 'Aperti tutti i giorni 10:00–18:00.',
      ticketsNote: 'Biglietti a pagamento per ciascun museo (disponibile biglietto combinato Havenwelten).',
      officialSite: 'https://www.dah-bremerhaven.de',
      accessibility: 'Strutture contemporanee totalmente prive di barriere architettoniche.',
      tips: 'Dalla passeggiata della diga del Weser (Deichpromenade) adiacente ai musei ammirare il passaggio delle grandi navi portacontainer dirette al terminal.',
    },
  },

  // ================= SCHLESWIG-HOLSTEIN =================
  {
    id: 'lubecca-holstentor-isola',
    cityId: 'lubecca',
    voivodeshipId: 'schleswig-holstein',
    nameIt: 'Holstentor e Centro Anseatico UNESCO di Lubecca',
    namePl: 'Hansestadt Lübeck / Holstentor',
    zone: 'Holstentor UNESCO, Marienkirche, Buddenbrook e Travemünde',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Hanseatic City of Lübeck',
      year: 1987,
      criterion: '(iv)',
    },
    lat: 53.8662,
    lon: 10.6797,
    description: {
      presentation:
        'Le due poderose torri cilindriche dal tetto conico della Porta Holstentor — leggermente pendenti per il terreno paludoso — accolgono i visitatori all’ingresso dell’isola ovale di Lubecca, culla del Gotico baltico in mattoni e prima città del Nord Europa iscritta all’UNESCO.',
      historicalContext:
        'Fondata nel 1143 e divenuta città libera imperiale e guida della Lega Anseatica, Lubecca controllò per tre secoli i commerci tra Baltico e Mare del Nord; la Holstentor fu edificata fra il 1464 e il 1478 da Hinrich Helmstede come porta occidentale e simbolo di prestigio civico.',
      artAndArchitecture:
        'Sulla facciata verso l’esterno campeggia l’iscrizione dorata «CONCORDIA DOMI FORIS PAX» («Concordia all’interno, pace all’esterno»); oltre il ponte sul canale della Trave si stagliano gli antichi magazzini del sale (Salzspeicher), le case a frontone a gradoni e il maestoso Municipio con pareti forate contro il vento baltico e scalinata esterna rinascimentale.',
      visitExperience:
        'All’interno della Holstentor un museo racconta la vita dei mercanti anseatici tra spezie, pellicce, aringhe e diritto marittimo di Lubecca.',
    },
    practical: {
      recommendedTime: '1,5 – 2 ore',
      locationAndAccess: 'Holstentorplatz e Marktplatz, ingresso ovest dell’isola di Lubecca.',
      publicTransport: 'A 6 minuti a piedi dalla stazione centrale Lübeck Hauptbahnhof lungo il ponte della Trave.',
      openingHoursNote: 'Centro sempre aperto; museo dentro la Holstentor aperto tutti i giorni (martedì–domenica in inverno) 10:00/11:00–17:00/18:00.',
      ticketsNote: 'Centro e piazza gratuiti; ingresso al museo della Holstentor a pagamento.',
      officialSite: 'https://www.museum-holstentor.de',
      accessibility: 'Piazza e centro accessibili; i locali interni storici della porta medievale hanno scale strette.',
      tips: 'Fotografare le torri della Holstentor dai prati della sponda meridionale accanto ai vecchi magazzini del sale riflessi nella Trave.',
    },
  },
  {
    id: 'lubecca-marienkirche',
    cityId: 'lubecca',
    voivodeshipId: 'schleswig-holstein',
    nameIt: 'Marienkirche e Ospedale dello Spirito Santo',
    namePl: 'St. Marien zu Lübeck / Heiligen-Geist-Hospital',
    zone: 'Holstentor UNESCO, Marienkirche, Buddenbrook e Travemünde',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    unesco: {
      officialName: 'Hanseatic City of Lübeck',
      year: 1987,
      criterion: '(iv)',
    },
    lat: 53.8678,
    lon: 10.6852,
    description: {
      presentation:
        '«Madre di tutte le chiese in mattoni del Mar Baltico»: la Marienkirche di Lubecca innalza fino a quasi quaranta metri le volte gotiche in laterizio più alte del mondo, affiancata dal magnifico Ospedale medievale dello Spirito Santo.',
      historicalContext:
        'Costruita tra il 1250 e il 1350 proprio dietro il Municipio dai borghesi per emulare le cattedrali francesi in pietra utilizzando solo mattoni cotti locali, stabilì il modello architettonico replicato a Danzica, Rostock, Stralsund e Riga; qui Dietrich Buxtehude suonò l’organo attirando a piedi il giovane Johann Sebastian Bach nel 1705.',
      artAndArchitecture:
        'Nella navata colpiscono le colonne slanciate in cotto smaltato, l’orologio astronomico ricostruito, la fonte battesimale in bronzo del 1337 e le due grandi campane precipitate dal campanile durante il bombardamento del 1942 e lasciate sul pavimento come memoriale di pace.',
      visitExperience:
        'A pochi passi, lo Heiligen-Geist-Hospital (1286) conserva ancora la straordinaria navata medievale divisa in minuscole celle di legno per gli anziani e la facciata tricuspidata in mattoni rossi sulla Koberg.',
    },
    practical: {
      recommendedTime: '1 – 1,5 ore',
      locationAndAccess: 'Marienkirchhof 1 e Koberg 11, sull’isola del centro.',
      publicTransport: 'A piedi sul percorso pedonale dal Municipio (2 min) a Koberg (5 min).',
      openingHoursNote: 'Marienkirche aperta tutti i giorni 10:00–18:00 (inverno 16:00); Heiligen-Geist-Hospital martedì–domenica 10:00–17:00.',
      ticketsNote: 'Piccolo contributo d’ingresso alla Marienkirche; ospedale medievale gratuito (salvo mostre/mercatini natalizi).',
      officialSite: 'https://www.st-marien-luebeck.de',
      accessibility: 'Ingressi pianeggianti alle navate principali.',
      tips: 'Fermarsi in silenzio davanti alle campane spezzate nella cappella meridionale della Marienkirche: è uno dei momenti più intensi della visita.',
    },
  },
  {
    id: 'lubecca-buddenbrook-cortili',
    cityId: 'lubecca',
    voivodeshipId: 'schleswig-holstein',
    nameIt: 'Casa dei Buddenbrook, Vicoli Nascosti e Marzapane',
    namePl: 'Buddenbrookhaus / Gänge und Höfe / Niederegger',
    zone: 'Holstentor UNESCO, Marienkirche, Buddenbrook e Travemünde',
    type: 'quartiere',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 53.8685,
    lon: 10.6860,
    description: {
      presentation:
        'L’anima letteraria e segreta di Lubecca vive tra la dimora patrizia della famiglia Mann immortalata nel romanzo «I Buddenbrook», i novanta minuscoli cortili nascosti dietro le facciate e i celebri saloni del marzapane di Niederegger.',
      historicalContext:
        'Nella elegante casa settecentesca di Mengstraße 4 appartenuta ai nonni di Thomas e Heinrich Mann fu ambientata la saga familiare valsa il Premio Nobel per la Letteratura del 1929; nello stesso centro storico sopravvive intatta la rete medievale dei «Gänge» e «Höfe», passaggi stretti costruiti nei giardini interni per ospitare artigiani e vedove.',
      artAndArchitecture:
        'Oltre la facciata rococò bianca di Mengstraße (in fase di ampio rinnovamento museale con sede espositiva temporanea al Behnhaus/Markt), vale la pena inoltrarsi sotto i bassi archi della Engelsgrube, della Glockengießerstraße (Füchtingshof) e della Hüxstraße fino al Café Niederegger davanti al Municipio.',
      visitExperience:
        'Abbassarsi sotto un arco alto appena un metro e settanta nella Engelsgrube per sbucare all’improvviso in un silenzioso cortile fiorito di rose e casette settecentesche è la scoperta più incantevole della città.',
    },
    practical: {
      recommendedTime: '1,5 – 2 ore',
      locationAndAccess: 'Mengstraße 4, vicoli fra Engelsgrube e Glockengießerstraße, Breite Straße 89 (Niederegger).',
      publicTransport: 'Tutto il circuito sull’isola si compie interamente a piedi.',
      openingHoursNote: 'I cortili storici (Gänge/Höfe) sono abitati: visitabili in silenzio durante le ore diurne tutti i giorni.',
      ticketsNote: 'Passeggiata nei cortili e piano terra di Niederegger gratuiti.',
      officialSite: 'https://www.buddenbrookhaus.de',
      accessibility: 'I vicoli interni hanno soglie strette e ciottoli; il caffè storico Niederegger è accessibile.',
      tips: 'Salire al piccolo museo gratuito al secondo piano del Café Niederegger per ammirare sculture a grandezza naturale modellate in puro marzapane di Lubecca.',
    },
  },
  {
    id: 'lubecca-travemunde',
    cityId: 'lubecca',
    voivodeshipId: 'schleswig-holstein',
    nameIt: 'Travemünde e il Veliero Passat',
    namePl: 'Lübeck-Travemünde / Viermastbark Passat',
    zone: 'Holstentor UNESCO, Marienkirche, Buddenbrook e Travemünde',
    type: 'monumento',
    stars: 1,
    categories: ['ambientale', 'storico'],
    lat: 53.9592,
    lon: 10.8756,
    description: {
      presentation:
        'Alla foce del fiume Trave nella baia di Lubecca, l’antico borgo marinaro e stazione balneare di Travemünde invita a respirare l’aria del Mar Baltico lungo la passeggiata tra le Strandkörbe (ceste da spiaggia) e sul ponte dell’imponente veliero a quattro alberi Passat.',
      historicalContext:
        'Porto avanzato di Lubecca sin dal XII secolo e stazione balneare elegante fin dal 1802, conserva il faro più antico della costa baltica tedesca (1539) e dal 1960 custodisce sulla penisola di Priwall lo storico «Flying P-Liner» Passat varato nel 1911 ad Amburgo.',
      artAndArchitecture:
        'I grandi alberi in acciaio alti cinquantasei metri della Passat si stagliano sul molo di fronte ai traghetti diretti in Scandinavia, mentre la promenade di sabbia bianca affianca ville termali ottocentesche e le falesie argillose del Brodtener Steilufer.',
      visitExperience:
        'Salire a bordo della Passat per esplorare stive, timoneria e alloggi dell’equipaggio che doppiò trentanove volte Capo Horn e poi mangiare un Fischbrötchen in riva al Baltico è la perfetta chiusura marittima di una visita a Lubecca.',
    },
    practical: {
      recommendedTime: '2,5 – 3 ore',
      locationAndAccess: 'Travemünde / Priwall, 18 km a nord-est di Lubecca.',
      publicTransport: 'Treno regionale RB86 da Lübeck Hbf ogni 30 min fino a Lübeck-Travemünde Strand (22 min); traghetto passeggeri per la Passat.',
      openingHoursNote: 'Spiaggia e moli sempre aperti; veliero Passat visitabile da aprile a ottobre 10:00–17:00/18:00.',
      ticketsNote: 'Spiaggia accessibile (piccola tassa soggiorno estiva in zona bagni); biglietto a pagamento per salire sulla Passat.',
      officialSite: 'https://www.travemuende-tourismus.de',
      accessibility: 'Lungomare pianeggiante e accessibile; a bordo del veliero storico presenti scale e boccaporti.',
      tips: 'Proseguire a piedi lungo il sentiero panoramico sopra le scogliere boscate del Brodtener Steilufer verso Timmendorfer Strand.',
    },
  },
  {
    id: 'wadden-parco-schleswig',
    cityId: 'kiel-mare-wadden',
    voivodeshipId: 'schleswig-holstein',
    nameIt: 'Parco Nazionale del Mare dei Wadden (Schleswig-Holstein)',
    namePl: 'Nationalpark Schleswig-Holsteinisches Wattenmeer',
    zone: 'Mare dei Wadden UNESCO, Sylt e Fiordo di Schlei',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale', 'storico'],
    unesco: {
      officialName: 'Wadden Sea',
      year: 2009,
      criterion: '(viii)(ix)(x)',
      transnational: 'Sito naturale transnazionale condiviso da Germania, Paesi Bassi e Danimarca',
    },
    lat: 54.3420,
    lon: 8.6360,
    description: {
      presentation:
        'Il più esteso sistema costiero intertidale di distese sabbiose e fangose al mondo: ogni sei ore il Mare del Nord si ritira per chilometri lasciando camminare sul fondo marino tra conchiglie, foche e milioni di uccelli migratori.',
      historicalContext:
        'Modellato dalle tempeste e dalle grandi inondazioni medievali che separarono le isole Frisone e le caratteristiche «Halligen» dalla terraferma, l’ecosistema del Wattenmeer è tutelato dal 1985 come Parco Nazionale ed è Patrimonio Mondiale UNESCO dal 2009.',
      artAndArchitecture:
        'Sulle ampie spiagge di St. Peter-Ording sorgono iconiche palafitte in legno di oltre sette metri d’altezza (Pfahlbauten), mentre al largo spuntano le Halligen — isole non protette da dighe alte, le cui case poggiano su colline artificiali chiamate Warften per resistere alle mareggiate invernali («Land unter»).',
      visitExperience:
        'Partecipare a una camminata guidata sul fondale fangoso (Wattwanderung) da St. Peter-Ording, Dagebüll o Husum verso un’isola Hallig o al Multimar Wattforum di Tönning offre una lezione irripetibile sul respiro delle maree.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno',
      locationAndAccess: 'Costa occidentale dello Schleswig-Holstein (basi ideali: St. Peter-Ording, Tönning, Husum).',
      publicTransport: 'Treni regionali da Amburgo/Kiel via Husum verso St. Peter-Ording e Tönning.',
      openingHoursNote: 'Accesso alle spiagge sempre libero; le escursioni sul fondale (Wattwanderung) dipendono tassativamente dalle tavole giornaliere di bassa marea.',
      ticketsNote: 'Spiagge e sentieri sulle dighe gratuiti; ingresso al centro Multimar Wattforum di Tönning e guide Wattwanderung a pagamento.',
      officialSite: 'https://www.nationalpark-wattenmeer.de',
      accessibility: 'Passerelle rialzate sulle dune a St. Peter-Ording e percorso interno al Multimar Wattforum completamente accessibili.',
      tips: 'Non avventurarsi MAI lontano dalla riva sul fondale di marea senza guida esperta: la marea risale rapidamente nei canali profondi isolando la costa.',
    },
  },
  {
    id: 'sylt-dune-listland',
    cityId: 'kiel-mare-wadden',
    voivodeshipId: 'schleswig-holstein',
    nameIt: 'Isola di Sylt: Dune Mobili di List e Scogliera Rossa',
    namePl: 'Insel Sylt / Rote Kliff / Lister Wanderdünen',
    zone: 'Mare dei Wadden UNESCO, Sylt e Fiordo di Schlei',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 54.9130,
    lon: 8.3290,
    description: {
      presentation:
        '«La regina del Mare del Nord»: un’isola lunga e sottile collegata alla terraferma solo dalla diga ferroviaria di undici chilometri Hindenburgdamm, famosa per quaranta chilometri ininterrotti di spiagge oceaniche, dune mobili e falesie rosse.',
      historicalContext:
        'Abitata anticamente da navigatori e cacciatori di balene frisoni che costruirono basse casette in mattoni rossi dal tetto di canne palustri (Reetdachhäuser) ancora tutelate nei villaggi di Keitum e Morsum, Sylt divenne dall’Ottocento una rinomata meta climatica e artistica.',
      artAndArchitecture:
        'Tra i paesaggi naturali spiccano la spettacolare Scogliera Rossa (Rotes Kliff) alta trenta metri presso Kampen — composta da argille ferrose modellate dai ghiacciai — e le dune bianche mobili del Listland a nord, le uniche di tale ampiezza in Germania.',
      visitExperience:
        'Camminare sulla sabbia fine sferzata dal vento fra le ceste da spiaggia, assaggiare ostriche fresche di List e ostriche di Gosch sul porto e poi pedalare tra le siepi fiorite di Keitum regala una sensazione oceanica inconfondibile.',
    },
    practical: {
      recommendedTime: '1 giorno pieno',
      locationAndAccess: 'Isola di Sylt, estremità nord-occidentale della Germania.',
      publicTransport: 'Treni regionali diretti RE6 ogni ora da Amburgo Altona (3 ore esatte) attraverso la diga ferroviaria Hindenburgdamm fino a Westerland (Sylt); rete bus capillare sull’isola.',
      openingHoursNote: 'Accessibile tutto l’anno (stagione balneare estiva maggio–settembre).',
      ticketsNote: 'Piccola tassa turistica di accesso alle spiagge (Kurkarte) nei mesi centrali; treno da Amburgo coperto anche dal Deutschlandticket.',
      officialSite: 'https://www.sylt.de',
      accessibility: 'Numerose passerelle in legno fino al mare presso Westerland e Wenningstedt.',
      tips: 'Dalla stazione di Westerland noleggiare subito una bicicletta (molte anche elettriche contro il vento) per esplorare facilmente Keitum, Kampen e il Faro di List.',
    },
  },
  {
    id: 'schleswig-gottorf-haithabu',
    cityId: 'kiel-mare-wadden',
    voivodeshipId: 'schleswig-holstein',
    nameIt: 'Haithabu e Danewerk UNESCO / Castello di Gottorf',
    namePl: 'Haithabu und Danewerk / Schloss Gottorf Schleswig',
    zone: 'Mare dei Wadden UNESCO, Sylt e Fiordo di Schlei',
    type: 'sito-storico',
    stars: 1,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Archaeological Border complex of Hedeby and the Danevirke',
      year: 2018,
      criterion: '(iii)(iv)',
    },
    lat: 54.4910,
    lon: 9.5660,
    description: {
      presentation:
        'Sulle rive placide del fiordo di Schlei rivive il più grande emporio commerciale vichingo dell’età altomedievale — Haithabu, iscritto all’UNESCO insieme al gigantesco vallo di confine del Danewerk — a poca distanza dal bianco Castello ducale di Gottorf.',
      historicalContext:
        'Tra il IX e l’XI secolo Haithabu (Hedeby) collegò il commercio nordico con l’Impero carolingio lungo il breve istmo fra Mar Baltico e Mare del Nord, protetta dal sistema difensivo lungo oltre trenta chilometri costruito dai re danesi.',
      artAndArchitecture:
        'Nel museo archeologico sulle acque della baia di Haddeby sono esposte intere navi lunghe vichinghe recuperate dal fango e sette case ricostruite con tecniche e materiali d’epoca; al Castello di Gottorf, ex roccaforte dei duchi di Schleswig-Holstein-Gottorf, si visita lo storico Globo Gigante di Gottorf nel giardino barocco.',
      visitExperience:
        'Passeggiare dal museo sulle rive dei giunchi fino al villaggio vichingo ricostruito lungo i bastioni erbosi semicircolari trasporta immediatamente nella frontiera nordica dell’anno Mille.',
    },
    practical: {
      recommendedTime: '2,5 – 3 ore',
      locationAndAccess: 'Am Haddebyer Noor 5 (Haithabu) e Schlossinsel 1 (Castello di Gottorf), Schleswig.',
      publicTransport: 'Treni RE da Amburgo o Kiel fino a Schleswig Bahnhof, poi bus urbano 1 o breve percorso a piedi (20 min).',
      openingHoursNote: 'Museo di Haithabu aperto aprile–ottobre tutti i giorni 9:00–17:00 (inverno mar–dom 10:00–16:00); Gottorf mar–dom.',
      ticketsNote: 'Biglietti separati o combinati dei Musei Statali dello Schleswig-Holstein.',
      officialSite: 'https://haithabu.de',
      accessibility: 'Sentieri esterni e museo principale accessibili.',
      tips: 'Non fermarsi solo alle sale interne di Haithabu: percorrere a piedi i sentieri dentro il terrapieno ad anello fino alle case ricostruite sul fiordo.',
    },
  },

  // ================= MECLEMBURGO-POMERANIA ANTERIORE =================
  {
    id: 'schwerin-castello',
    cityId: 'schwerin-rostock',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    nameIt: 'Castello di Schwerin UNESCO',
    namePl: 'Residenzensemble Schwerin / Schweriner Schloss',
    zone: 'Schwerin, Wismar, Rostock e Parco della Müritz',
    type: 'castello',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Schwerin Residence Ensemble',
      year: 2024,
      criterion: '(iv)',
    },
    lat: 53.6245,
    lon: 11.4184,
    description: {
      presentation:
        'Sospeso su un’isola romantica al centro del Lago di Schwerin e coronato da cupole dorate, torrette e pinnacoli neorinascimentali, il «Neuschwanstein del Nord» è dal 2024 Patrimonio Mondiale UNESCO insieme al suo intero complesso urbano ducale.',
      historicalContext:
        'Già rocca fortificata slava del X secolo e poi residenza dei granduchi di Meclemburgo-Schwerin, l’edificio assunse le forme fiabesche attuali tra il 1843 e il 1857 su progetto di Georg Adolf Demmler, Friedrich August Stüler e Gottfried Semper ispirati ai castelli della Loira (soprattutto Chambord).',
      artAndArchitecture:
        'Gli appartamenti reali esibiscono la spettacolare Sala del Trono in marmo di Carrara e stucchi dorati, la Galleria degli Antenati, intarsi pavimentali pregiatissimi e l’antica chiesa palatina rinascimentale; oltre il ponte ad arcate fiorisce il giardino geometrico dell’Orangerie e il parco inglese sul lago.',
      visitExperience:
        'Vedere riflesso al tramonto il profilo d’oro e pietra arenaria del castello nelle acque calme dello Schweriner See, ancora oggi sede del parlamento regionale del Land, è uno dei panorami più fiabeschi della Germania.',
    },
    practical: {
      recommendedTime: '2 – 2,5 ore',
      locationAndAccess: 'Lennéstraße 1, isola del castello nel centro di Schwerin.',
      publicTransport: 'A 12 minuti a piedi lungo il laghetto Pfaffenteich da Schwerin Hauptbahnhof (treni RE/ICE da Amburgo e Berlino) o tram 1/2.',
      openingHoursNote: 'Giardini dell’isola e parco sempre accessibili; Museo del Castello aperto martedì–domenica 10:00–18:00 (inverno 17:00).',
      ticketsNote: 'Ingresso ai giardini gratuito; biglietto a pagamento per il museo degli appartamenti granducali.',
      officialSite: 'https://www.museum-schwerin.de',
      accessibility: 'Giardini e gran parte delle sale del museo servite da ascensore.',
      tips: 'Proseguire a piedi lungo il lungo-lago Franzosenweg fino al belvedere Schleifmühle per avere l’inquadratura completa delle cinque ali del castello sull’acqua.',
    },
  },
  {
    id: 'wismar-stralsund-unesco',
    cityId: 'schwerin-rostock',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    nameIt: 'Centri Storici UNESCO di Stralsund e Wismar',
    namePl: 'Historische Altstädte Stralsund und Wismar',
    zone: 'Schwerin, Wismar, Rostock e Parco della Müritz',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Historic Centres of Stralsund and Wismar',
      year: 2002,
      criterion: '(ii)(iv)',
    },
    lat: 53.8925,
    lon: 11.4650,
    description: {
      presentation:
        'I due grandi porti gemelli sul Mar Baltico che conservarono intatta la pianta medievale dell’età d’oro della Lega Anseatica e le colossali basiliche gotiche in mattoni rossi della tradizione wendica.',
      historicalContext:
        'Fondate nel XIII secolo e passate per oltre un secolo e mezzo sotto la corona svedese dopo la Pace di Westfalia del 1648, entrambe le città affiancano alla potenza gotica anseatica eleganti tracce barocche nordiche e antichi arsenali portuali.',
      artAndArchitecture:
        'A Wismar colpiscono l’ampia piazza del mercato con il padiglione rinascimentale olandese Wasserkunst, l’antico porto dove sopravvive la porta d’acqua Wassertor e le enormi chiese gotiche di San Nicola e San Giorgio; a Stralsund brillano invece il Municipio gotico dalla facciata merlata traforata davanti a San Nicola e il moderno polo marino dell’Ozeaneum.',
      visitExperience:
        'Visitare il mercato del pesce sul molo di Wismar e poi passeggiare sotto gli altissimi archi in cotto di Stralsund prima di attraversare il ponte verso Rügen restituisce tutto l’orgoglio marittimo della costa baltica.',
    },
    practical: {
      recommendedTime: '2 ore a Wismar · mezza giornata a Stralsund',
      locationAndAccess: 'Marktplatz di Wismar (45 min da Lubecca) e Alter Markt di Stralsund (porta di Rügen).',
      publicTransport: 'Entrambe servite da frequenti linee ferroviarie regionali RE (da Schwerin/Rostock/Berlino) con stazioni a pochi minuti a piedi dai centri storici.',
      openingHoursNote: 'Centri storici e porti sempre accessibili; chiese principali e Ozeaneum aperti tutti i giorni in stagione.',
      ticketsNote: 'Centri e maggior parte delle chiese gratuiti; piattaforma della torre di St. Georgen a Wismar e Ozeaneum Stralsund a pagamento.',
      officialSite: 'https://www.stralsund.de',
      accessibility: 'Grandi piazze pianeggianti e Ozeaneum completamente accessibili; pavimentazioni storiche a ciottoli in alcune vie.',
      tips: 'A Wismar salire in ascensore sulla torre di St. Georgen (ricostruita dalle ceneri del 1945) per ammirare dall’alto l’intero impianto anseatico e la baia sul Baltico.',
    },
  },
  {
    id: 'rostock-warnemunde',
    cityId: 'schwerin-rostock',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    nameIt: 'Rostock e il Faro di Warnemünde',
    namePl: 'Rostock / Seebad Warnemünde',
    zone: 'Schwerin, Wismar, Rostock e Parco della Müritz',
    type: 'quartiere',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 54.1780,
    lon: 12.0850,
    description: {
      presentation:
        'Antica città universitaria anseatica sul fiume Warnow (sede della prima università del Nord Europa fondata nel 1419) unita al pittoresco quartiere marinario e balneare di Warnemünde sull’ampia spiaggia bianca del Mar Baltico.',
      historicalContext:
        'Potente porto anseatico dal Duecento, Rostock conserva attorno al Neuer Markt la monumentale chiesa di San Pietro e la Marienkirche con l’orologio astronomico medievale ancora funzionante dal 1472; alla foce del Warnow sorse invece il borgo dei pescatori di Warnemünde.',
      artAndArchitecture:
        'Nella Marienkirche di Rostock l’imponente orologio alto undici metri segna ancora fasi lunari e segni zodiacali grazie al meccanismo originale quattrocentesco; a Warnemünde il canale Alter Strom è fiancheggiato da piccole case di pescatori convertite in caffè, accanto al bianco faro ottocentesco e al padiglione modernista «Teepott» dal tetto a conchiglia.',
      visitExperience:
        'Dopo la visita alla chiesa astronomica e al chiostro universitario di Rostock, venti minuti di S-Bahn portano direttamente sulle banchine dei pescherecci e sulla spiaggia lunga oltre cento metri di Warnemünde.',
    },
    practical: {
      recommendedTime: '3 – 4 ore',
      locationAndAccess: 'Neuer Markt / Marienkirche (Rostock) e Am Strom (Warnemünde).',
      publicTransport: 'Treni RE da Berlino (2h15) o Amburgo fino a Rostock Hbf, poi S-Bahn S1/S2/S3 in 20 min direttamente fino a Warnemünde (a due passi dal mare).',
      openingHoursNote: 'Marienkirche aperta tutti i giorni 10:00–18:00 (domenica da mezzogiorno); faro di Warnemünde aperto aprile–ottobre.',
      ticketsNote: 'Piccolo ingresso alla Marienkirche e alla torre del faro di Warnemünde; spiaggia libera.',
      officialSite: 'https://www.rostock.de',
      accessibility: 'Passeggiata di Am Strom e lungo-spiaggia di Warnemünde pianeggianti; scale a chiocciola per il faro.',
      tips: 'Essere nella Marienkirche poco prima delle 12:00 per vedere la parata meccanica degli Apostoli davanti a Cristo sull’orologio medievale.',
    },
  },
  {
    id: 'muritz-parco-faggete',
    cityId: 'schwerin-rostock',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    nameIt: 'Parco Nazionale della Müritz e Faggete di Serrahn',
    namePl: 'Müritz-Nationalpark / Serrahner Buchenwälder',
    zone: 'Schwerin, Wismar, Rostock e Parco della Müritz',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale'],
    unesco: {
      officialName: 'Ancient and Primeval Beech Forests (Serrahn)',
      year: 2011,
      criterion: '(ix)',
      transnational: 'Componente delle faggete vetuste europee UNESCO',
    },
    lat: 53.3950,
    lon: 12.8200,
    description: {
      presentation:
        'Nel cuore della «Terra dei mille laghi» del Meclemburgo si estende il più vasto parco nazionale terrestre della Germania: un mosaico silenzioso di laghi glaciali, torbiere, canneti dove nidificano l’aquila pescatrice e l’aquila di mare, e antiche faggete UNESCO a Serrahn.',
      historicalContext:
        'Istituito nel 1990 subito prima della riunificazione tedesca grazie anche agli antichi terreni boschivi granducali di caccia rimasti intatti intorno a Serrahn, il parco protegge oltre cento specchi d’acqua attorno al grande Lago Müritz.',
      artAndArchitecture:
        'Oltre alla rete capillare di piste ciclabili e percorsi in canoa, nella sezione orientale di Serrahn sentieri su passerelle in legno attraversano foreste di faggi secolari lasciate alla libera evoluzione naturale senza tagli forestali da oltre mezzo secolo.',
      visitExperience:
        'Noleggiare una bicicletta a Waren (Müritz) usando gli autobus attrezzati «Nationalpark-Ticket» o pagaiare all’alba tra le ninfee e le gru regala un silenzio rigenerante a meno di due ore da Berlino.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno',
      locationAndAccess: 'Sponda orientale della Müritz fra Waren (Müritz), Federow e Neustrelitz (Serrahn).',
      publicTransport: 'Treno RE5 da Berlino Hbf (1h30) fino a Waren (Müritz) o Neustrelitz; autobus stagionali attrezzati per bici fino agli ingressi del parco.',
      openingHoursNote: 'Sentieri del parco sempre accessibili; centro naturalistico Müritzeum a Waren aperto tutti i giorni.',
      ticketsNote: 'Accesso ai sentieri del parco gratuito; biglietto per Müritzeum e battelli.',
      officialSite: 'https://www.mueritz-nationalpark.de',
      accessibility: 'Piste pianeggianti e diversi osservatori di avifauna dotati di rampe; centro Müritzeum totalmente accessibile.',
      tips: 'Dalla stazione di Waren visitare il Müritzeum per orientarsi e poi proseguire verso Federow per osservare dai capanni i grandi nidi di falco pescatore.',
    },
  },
  {
    id: 'rugen-jasmund-scogliere',
    cityId: 'rugen',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    nameIt: 'Parco Nazionale di Jasmund e Scogliere Bianche (Rügen)',
    namePl: 'Nationalpark Jasmund / Kreidefelsen & Königsstuhl',
    zone: 'Jasmund UNESCO, Sellin e Capo Arkona',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale', 'artistico'],
    unesco: {
      officialName: 'Ancient and Primeval Beech Forests (Jasmund)',
      year: 2011,
      criterion: '(ix)',
      transnational: 'Sito naturale transnazionale europeo delle faggete vetuste',
    },
    lat: 54.5724,
    lon: 13.6626,
    description: {
      presentation:
        'Il paesaggio naturale più iconico del Mar Baltico e del Romanticismo tedesco: vertiginose pareti candide di creta calcarea alte fino a 118 metri che precipitano a picco nel mare azzurro sotto l’ombra delle faggete vetuste UNESCO.',
      historicalContext:
        'Nel 1818 Caspar David Friedrich dipinse la celebre tela «Le scogliere bianche di Rügen» dopo il viaggio di nozze su quest’isola; dal 1990 le falesie della penisola di Jasmund formano il più piccolo ma spettacolare Parco Nazionale tedesco.',
      artAndArchitecture:
        'Dal celebre sperone del Königsstuhl («Trono del Re»), reso oggi sicuro da una spettacolare passerella ellittica sospesa nel vuoto (Skywalk Königsstuhl inaugurata nel 2023), un sentiero tra faggi secolari di oltre settecento anni costeggia le punte bianche fino al balcone naturale del Victoriasicht e a Sassnitz.',
      visitExperience:
        'Percorrere l’Hochuferweg nella foresta ombrosa affacciandosi di continuo sugli abissi di gesso bianco che brillano contro il cielo nordico è un’esperienza paesaggistica indimenticabile.',
    },
    practical: {
      recommendedTime: '3 – 4 ore',
      locationAndAccess: 'Penisola di Jasmund, fra Sassnitz e il Centro Visitatori Königsstuhl (Stubbenkammer).',
      publicTransport: 'Treni RE fino a Sassnitz o Sagard, poi frequenti bus navetta del parco (linea 19/20/23; area attorno al Königsstuhl interdetta alle auto private).',
      openingHoursNote: 'Sentiero costiero Hochuferweg sempre accessibile; Centro Visitatori e Skywalk Königsstuhl aperti tutto l’anno (estate 9:00–19:00).',
      ticketsNote: 'Sentieri del parco gratuiti; biglietto d’ingresso per il Centro Visitatori e lo Skywalk del Königsstuhl.',
      officialSite: 'https://www.koenigsstuhl.com',
      accessibility: 'Centro Visitatori, navetta e Skywalk sospeso sul Königsstuhl pienamente accessibili.',
      tips: 'Fare l’escursione a piedi in discesa lungo i boschi da Königsstuhl verso Sassnitz (circa 8 km panoramici): offre gli scorci più selvaggi sul mare, incluso il Victoriasicht.',
    },
  },
  {
    id: 'rugen-sellin-binz',
    cityId: 'rugen',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    nameIt: 'Molo di Sellin, Binz e Treno a Vapore Rasender Roland',
    namePl: 'Seebrücke Sellin / Ostseebad Binz / Rasender Roland',
    zone: 'Jasmund UNESCO, Sellin e Capo Arkona',
    type: 'monumento',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 54.3792,
    lon: 13.6996,
    description: {
      presentation:
        'Il fascino intatto della Belle Époque balneare sul Mar Baltico: le candide ville in legno traforato della Bäderarchitektur di Binz e lo scenografico pontile di Sellin lungo quasi quattrocento metri sulle onde, collegati da un treno a vapore storico.',
      historicalContext:
        'Sorti alla fine dell’Ottocento come eleganti stazioni climatiche imperiali, i centri di Binz e Sellin hanno restaurato con cura le loro verande merlettate e ricostruito nel 1998 lo storico pontile ligneo di Sellin (Seebrücke) completo di padiglione da ballo e campana subacquea.',
      artAndArchitecture:
        'Una ripida scalinata (o ascensore panoramico) scende dalla Wilhelmstraße fiancheggiata da ville bianche fin sul molo di Sellin che si protende nel Baltico; lungo i boschi tra Putbus, Binz, Sellin e Göhren sbuffa invece dal 1895 la ferrovia a scartamento ridotto «Rasender Roland».',
      visitExperience:
        'Viaggiare sulle carrozze scoperte del trenino a vapore al passo di 30 km/h attraverso le faggete fino al tramonto sul pontile illuminato di Sellin riporta indietro di oltre un secolo.',
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Costa sud-orientale di Rügen tra Binz e Sellin (Seebrücke alla fine di Wilhelmstraße).',
      publicTransport: 'Stazione ferroviaria Ostseebad Binz (anche collegamenti IC diretti); ferrovia a vapore Rasender Roland ogni 2 ore tutto l’anno tra Putbus, Binz, Sellin e Göhren.',
      openingHoursNote: 'Pontile e spiagge sempre accessibili; ristorazione sul pontile fino a tarda sera.',
      ticketsNote: 'Accesso al molo di Sellin gratuito; biglietto a tariffa speciale per il trenino Rasender Roland.',
      officialSite: 'https://ruegensche-baederbahn.de',
      accessibility: 'Ascensore panoramico lungo la scogliera collega il centro alto di Sellin al livello della spiaggia e al pontile.',
      tips: 'Abbinare una passeggiata sul lungomare di Binz con il ritorno o l’andata sul trenino a vapore fino a Sellin.',
    },
  },
  {
    id: 'rugen-arkona-hiddensee',
    cityId: 'rugen',
    voivodeshipId: 'meclemburgo-pomerania-anteriore',
    nameIt: 'Capo Arkona e Isola senza auto di Hiddensee',
    namePl: 'Kap Arkona / Insel Hiddensee',
    zone: 'Jasmund UNESCO, Sellin e Capo Arkona',
    type: 'natura',
    stars: 1,
    categories: ['ambientale', 'storico'],
    lat: 54.6795,
    lon: 13.4378,
    description: {
      presentation:
        'I confini più settentrionali e poetici dell’arcipelago baltico di Rügen: i due fari sull’estremo promontorio ventoso di Capo Arkona e l’isola lunga e sottile di Hiddensee, interamente priva di automobili private e amata da artisti e scrittori.',
      historicalContext:
        'Sulla punta scoscesa di Arkona sorgeva fino al 1168 Jaromarsburg, l’ultimo grande santuario pagano degli Slavi Rani dedicato al dio Svantevit; ad ovest Hiddensee fu invece il rifugio estivo di Gerhart Hauptmann, Thomas Mann e Albert Einstein.',
      artAndArchitecture:
        'A Capo Arkona spicca il celebre faro quadrato in mattoni rossi disegnato da Karl Friedrich Schinkel nel 1827 accanto al villaggio di pescatori dai tetti di canna di Vitt; su Hiddensee case imbiancate, campi d’olivello spinoso e brughiere fiorite corrono verso il faro di Dornbusch.',
      visitExperience:
        'Arrivare in traghetto da Schaprode o Stralsund sulla silenziosa Hiddensee, dove ci si muove soltanto a piedi, in bicicletta o in carrozza a cavalli, offre la quintessenza del Nord tedesco più quieto.',
    },
    practical: {
      recommendedTime: 'Mezza giornata (Arkona) · 1 giorno (Hiddensee)',
      locationAndAccess: 'Penisola di Wittow a nord di Rügen (Arkona) e isola di Hiddensee al largo della costa occidentale.',
      publicTransport: 'Bus VVR fino a Putgarten per Capo Arkona (ultimo tratto a piedi, in bici o trenino elettrico); traghetti da Schaprode e Stralsund per Hiddensee.',
      openingHoursNote: 'Aree naturali aperte tutto l’anno; fari visitabili principalmente da aprile a ottobre.',
      ticketsNote: 'Sentieri gratuiti; biglietto traghetto per Hiddensee e ingresso ai fari/museo Hauptmann.',
      officialSite: 'https://www.seebad-hiddensee.de',
      accessibility: 'Strade asfaltate pianeggianti tra Putgarten e Arkona e fra i porticcioli di Hiddensee; ripida salita finale al faro Dornbusch.',
      tips: 'A Capo Arkona scendere sempre per il piccolo sentiero laterale al villaggio di Vitt nascosto in una valletta affacciata sulle barche dei pescatori.',
    },
  },

  // ================= BASSA SASSONIA =================
  {
    id: 'hannover-herrenhausen',
    cityId: 'hannover',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Giardini Reali di Herrenhausen',
    namePl: 'Herrenhäuser Gärten (Großer Garten & Berggarten)',
    zone: 'Herrenhausen, Municipio, Celle e Fabbrica Fagus',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'ambientale', 'storico'],
    lat: 52.3914,
    lon: 9.6982,
    description: {
      presentation:
        'Uno dei più intatti e sontuosi giardini barocchi all’italiana e alla francese di tutta Europa, voluto dall’Elettrice Sofia di Hannover alla fine del Seicento e rimasto fedele alla sua geometria originaria per oltre trecento anni.',
      historicalContext:
        'Mentre l’Europa trasformava i propri parchi in giardini paesaggistici all’inglese, la corte di Hannover — legata dal 1714 alla corona britannica — mantenne immutato il Großer Garten dove passeggiò anche il filosofo Gottfried Wilhelm Leibniz.',
      artAndArchitecture:
        'L’ampio rettangolo circondato dal canale comprende parterre fioriti, labirinto, teatro verde all’aperto con statue dorate, la grotta colorata rivestita di specchi e vetri dall’artista Niki de Saint Phalle, il ricostruito Castello di Herrenhausen e l’imponente getto della Grande Fontana alta 72 metri.',
      visitExperience:
        'Attraversare prima i parterre simmetrici e la grotta scintillante del Großer Garten e poi visitare le serre delle orchidee nel vicino Berggarten regala un pomeriggio luminoso di grande armonia.',
    },
    practical: {
      recommendedTime: '2 – 3 ore',
      locationAndAccess: 'Herrenhäuser Straße 4, nord-ovest di Hannover.',
      publicTransport: 'Stadtbahn linee 4 e 5 dal centro (Kröpcke) direttamente fino a Herrenhäuser Gärten (10 min).',
      openingHoursNote: 'Aperti tutto l’anno dalle 9:00 alle 16:30 (inverno) fino alle 20:00 (estate); fontane attive aprile–ottobre in due fasce orarie.',
      ticketsNote: 'Biglietto unico per Großer Garten, Museo nel Castello e Berggarten.',
      officialSite: 'https://www.hannover.de/herrenhausen',
      accessibility: 'Viali in ghiaia compatta e serre accessibili; noleggio sedie a rotelle all’ingresso.',
      tips: 'Verificare l’orario di accensione delle grandi fontane (in genere 10:00–12:00 e 14:00–17:00) e delle notti di giochi pirotecnici internazionali d’estate.',
    },
  },
  {
    id: 'hannover-municipio-centro',
    cityId: 'hannover',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Nuovo Municipio, Altstadt e Roter Faden',
    namePl: 'Neues Rathaus / Altstadt / Roter Faden Hannover',
    zone: 'Herrenhausen, Municipio, Celle e Fabbrica Fagus',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 52.3673,
    lon: 9.7375,
    description: {
      presentation:
        'Sulle rive dello specchio d’acqua del Maschteich sorge l’imponente palazzo eclettico del Nuovo Municipio di Hannover (1913), celebre in tutta la Germania per il singolare ascensore obliquo ad arco che sale lungo la curvatura della cupola.',
      historicalContext:
        'Costruito su seimila pali di faggio nell’epoca guglielmina come fastosa rappresentazione della capitale borghese, custodisce nell’atrio quattro preziosi plastici in scala che illustrano la città nel Medioevo, prima e dopo i bombardamenti del 1943 e oggi.',
      artAndArchitecture:
        'Dalla cupola alta quasi cento metri l’ascensore viaggia con un’inclinazione curva di 17 gradi fino al ballatoio panoramico sopra il Maschsee; poco distante, intorno alla trecentesca Marktkirche in mattoni rossi, la zona della Altstadt raccoglie le case a graticcio ricostruite lungo la Ballhofplatz e lungo i 4,2 km del «Filo Rosso» dipinto a terra.',
      visitExperience:
        'Seguire i segni del Roter Faden dalla stazione fino alla Galleria delle Sculture (Nanas) di Niki de Saint Phalle sul Leine e alla cupola del Municipio rende Hannover sorprendente e piacevolissima da scoprire a piedi.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Trammplatz 2 (Neues Rathaus) e quartiere Marktkirche.',
      publicTransport: 'U-Bahn/Stadtbahn fermata Aegidientorplatz o Kröpcke (10 min a piedi da Hannover Hbf).',
      openingHoursNote: 'Atrio del Municipio e plastici storici sempre accessibili nei giorni feriali e week-end; ascensore panoramico alla cupola attivo primavera–autunno 9:30–18:00.',
      ticketsNote: 'Atrio gratuito; biglietto modico per l’ascensore obliquo fino alla cupola.',
      officialSite: 'https://www.visit-hannover.com',
      accessibility: 'Atrio e centro accessibili; per l’ultima piattaforma della cupola occorre percorrere una breve scala a chiocciola.',
      tips: 'Ritirare la mappa del «Roter Faden» presso l’ufficio turistico di fronte alla stazione centrale prima di iniziare la passeggiata.',
    },
  },
  {
    id: 'celle-graticcio',
    cityId: 'hannover',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Centro Storico a Graticcio e Castello di Celle',
    namePl: 'Fachwerk-Altstadt und Schloss Celle',
    zone: 'Herrenhausen, Municipio, Celle e Fabbrica Fagus',
    type: 'quartiere',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 52.6241,
    lon: 10.0805,
    description: {
      presentation:
        'Un caleidoscopio intatto di oltre quattrocentocinquanta case a graticcio cinquecentesche e seicentesche strette intorno all’elegante castello bianco dei duchi di Brunswick-Lüneburg, risparmiato dalle distruzioni della Seconda guerra mondiale.',
      historicalContext:
        'Antica residenza ducale medievale e rinascimentale ai margini della brughiera di Luneburgo, Celle conserva tanto la memoria della sventurata regina danese Carolina Matilde quanto il celebre teatro barocco più antico di Germania ancora in funzione continuativa all’interno del castello.',
      artAndArchitecture:
        'Ogni casa a graticcio lungo Zöllnerstraße, Schuhstraße e Kalandgasse esibisce travi scolpite, iscrizioni morali intagliate nel legno e sporti progressivi per guadagnare spazio ai piani superiori (come la celebre Hoppener Haus del 1532); accanto, il castello sull’acqua racchiude la preziosa cappella rinascimentale di Marten de Vos.',
      visitExperience:
        'Passeggiare nella luce del pomeriggio tra gli intonaci color ocra, verde salvia e rosso scuro di Celle fino alle mostre d’arte luminosa contemporanea del Kunstmuseum di fronte al castello è un tuffo nella Germania più pittoresca.',
    },
    practical: {
      recommendedTime: '2 – 3 ore',
      locationAndAccess: 'Altstadt / Stechbahn / Schloßplatz 1, Celle.',
      publicTransport: 'A soli 23 minuti di treno regionale/Metronom o S-Bahn da Hannover Hauptbahnhof.',
      openingHoursNote: 'Centro storico sempre accessibile; Castello e Museo Bomann aperti martedì–domenica 10:00/11:00–17:00.',
      ticketsNote: 'Centro gratuito; ingresso a pagamento per il Castello di Celle.',
      officialSite: 'https://www.celle-tourismus.de',
      accessibility: 'Centro pedonale sostanzialmente pianeggiante con pavimentazione in pietra.',
      tips: 'Non perdere la visita interna della Schlosskapelle (cappella del castello), uno dei rari gioielli rinascimentali protestanti dell’epoca della Riforma conservati senza alterazioni.',
    },
  },
  {
    id: 'alfeld-fabbrica-fagus',
    cityId: 'hannover',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Fabbrica Fagus ad Alfeld UNESCO',
    namePl: 'Fagus-Werk in Alfeld',
    zone: 'Herrenhausen, Municipio, Celle e Fabbrica Fagus',
    type: 'monumento',
    stars: 1,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Fagus Factory in Alfeld',
      year: 2011,
      criterion: '(ii)(iv)',
    },
    lat: 51.9838,
    lon: 9.8117,
    description: {
      presentation:
        'Opera prima del ventottenne Walter Gropius e di Adolf Meyer del 1911, questo stabilimento di forme per calzature tuttora in attività segnò la nascita dell’architettura moderna grazie alle celebri facciate continue in vetro e acciaio prive di pilastri d’angolo.',
      historicalContext:
        'Commissionata dall’imprenditore illuminato Carl Benscheidt per offrire agli operai aria, luce naturale e dignità estetica sul luogo di lavoro, la Fabbrica Fagus anticipò di quindici anni le forme dell’edificio del Bauhaus di Dessau.',
      artAndArchitecture:
        'Il blocco produttivo principale stupisce ancora oggi per la leggerezza trasparente degli angoli vetrati sospesi senza muratura portante, in armonioso dialogo con i mattoni giallastri e le linee rigorose delle officine meccaniche e del magazzino.',
      visitExperience:
        'Visitare il percorso museale interno e osservare gli ambienti luminosi dove ancora vengono lavorate forme in legno e plastica per scarpe avvicina in modo concreto le idee rivoluzionarie dell’avanguardia tedesca.',
    },
    practical: {
      recommendedTime: '1,5 ore',
      locationAndAccess: 'Hannoversche Straße 58, Alfeld (Leine).',
      publicTransport: 'Treni regionali Metronom ogni ora da Hannover Hbf (32 min) o Gottinga fino ad Alfeld Bahnhof, poi 10 min a piedi.',
      openingHoursNote: 'Aperto tutti i giorni 10:00–17:00 (lunedì talora orario ridotto in bassa stagione).',
      ticketsNote: 'Ingresso a pagamento alla mostra UNESCO e tour guidati nello stabilimento.',
      officialSite: 'https://www.fagus-werk.com',
      accessibility: 'Area espositiva principale al piano terra e accessi con ascensore al magazzino museale.',
      tips: 'Partecipare a una visita guidata (controllare gli orari in anticipo) per vedere l’interno dell’atrio storico e delle officine attive.',
    },
  },
  {
    id: 'goslar-rammelsberg',
    cityId: 'goslar-harz',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Miniere del Rammelsberg e Città Imperiale di Goslar UNESCO',
    namePl: 'Erzbergwerk Rammelsberg und Altstadt von Goslar',
    zone: 'Goslar, Hildesheim, Parco dell’Harz e Lüneburg',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Mines of Rammelsberg, Historic Town of Goslar and Upper Harz Water Management System',
      year: 1992,
      criterion: '(i)(ii)(iii)(iv)',
    },
    lat: 51.9060,
    lon: 10.4272,
    description: {
      presentation:
        'Per oltre mille anni senza interruzioni, le ricchissime miniere d’argento, rame e piombo del Monte Rammelsberg finanziarono lo splendore della città imperiale di Goslar e degli imperatori ottoniani e salici nel loro maestoso Palazzo Imperiale.',
      historicalContext:
        'Estratte fin dal X secolo fino alla chiusura nel 1988, le vene metallifere dell’Harz alimentarono il Sacro Romano Impero con un geniale sistema idrico di dighe, canali e ruote idrauliche sotterranee; nel centro di Goslar sorsero oltre millecinquecento case a graticcio e in ardesia scura.',
      artAndArchitecture:
        'Il Palazzo Imperiale (Kaiserpfalz) dell’XI secolo domina la collina con la grande sala di rappresentanza affrescata nell’Ottocento; sulla piazza del mercato spicca invece il Rathaus con la sala consiliare interamente dipinta attorno al 1500, mentre alle porte della città il museo del Rammelsberg consente di calarsi in trenino minerario dentro gallerie medievali ancora intonacate di pietra.',
      visitExperience:
        'Calarsi con elmetto e torcia nella galleria Roeder del Settecento al Rammelsberg per vedere girare le gigantesche ruote ad acqua sotterranee e poi passeggiare sotto le torri della Marktplatz di Goslar è un’esperienza storica eccezionale.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno',
      locationAndAccess: 'Markt e Kaiserbleek 6 (Goslar centro); Bergtal 19 (Rammelsberg, 2 km a sud).',
      publicTransport: 'Treni regionali RE da Hannover o Gottinga fino a Goslar Bahnhof; autobus locale 803 dalla stazione direttamente al Rammelsberg (10 min).',
      openingHoursNote: 'Centro sempre aperto; Kaiserpfalz e Museo del Rammelsberg aperti tutti i giorni 9:00/10:00–17:00/18:00.',
      ticketsNote: 'Centro gratuito; ingressi a pagamento per Kaiserpfalz e visite guidate sotterranee del Rammelsberg.',
      officialSite: 'https://www.rammelsberg.de',
      accessibility: 'Il centro di Goslar e l’area esterna/museo di superficie del Rammelsberg sono accessibili; le visite in miniera richiedono scarpe chiuse e movimento autonomo.',
      tips: 'Prenotare in anticipo online almeno una delle discese guidate del Rammelsberg (particolarmente consigliata la «Roeder-Stollen» alle ruote ad acqua sotterranee).',
    },
  },
  {
    id: 'hildesheim-san-michele-duomo',
    cityId: 'goslar-harz',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Duomo di Santa Maria e Chiesa di San Michele a Hildesheim',
    namePl: 'Dom St. Mariae und St. Michaelis in Hildesheim',
    zone: 'Goslar, Hildesheim, Parco dell’Harz e Lüneburg',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    unesco: {
      officialName: 'St Mary’s Cathedral and St Michael’s Church at Hildesheim',
      year: 1985,
      criterion: '(i)(ii)(iii)',
    },
    lat: 52.1528,
    lon: 9.9442,
    description: {
      presentation:
        'I due massimi monumenti fondativi dell’arte romanica ottoniana dell’anno Mille: la luminosa Chiesa di San Michele e la Cattedrale di Santa Maria con i bronzi fusi dal vescovo Bernward e il leggendario «Rosaio Millenario».',
      historicalContext:
        'Tra il 993 e il 1022 il vescovo Bernward — precettore dell’imperatore Ottone III — fece di Hildesheim la capitale artistica e metallurgica d’Europa, fondendo porte e colonne monumentali in bronzo mai più viste dall’epoca romana.',
      artAndArchitecture:
        'San Michele stupisce per il perfetto equilibrio matematico a doppi cori, colonne alternate a pilastri e lo straordinario soffitto ligneo dipinto del Duecento raffigurante l’Albero di Jesse; nella Cattedrale si ammirano le Porte di Bernward del 1015 con scene di Adamo ed Eva, la Colonna di Cristo a spirale e sul muro esterno dell’abside la rosa canina viva da oltre mille anni.',
      visitExperience:
        'Ammirare la qualità espressiva e scultorea dei bassorilievi in bronzo fusi oltre mille anni fa nel clima raccolto delle due chiese ricostruite dopo il 1945 lascia senza fiato.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Domhof 18 (Cattedrale) e Michaelisplatz 2 (San Michele), a 7 minuti a piedi l’una dall’altra.',
      publicTransport: 'Treni regionali RE/S4 da Hannover Hbf (25–30 min) fino a Hildesheim Hauptbahnhof, poi 15 min a piedi attraverso la città.',
      openingHoursNote: 'Aperte tutti i giorni generalmente 9:30–17:00/18:00 (attenzione a orari liturgici e domenica mattina).',
      ticketsNote: 'Ingresso gratuito alle due chiese (museo del Tesoro del Duomo a pagamento).',
      officialSite: 'https://www.dom-hildesheim.de',
      accessibility: 'Ingressi a livello in entrambe le chiese.',
      tips: 'Dalla Cattedrale raggiungere in dieci minuti a piedi la Marktplatz per ammirare la spettacolare facciata a otto piani intagliati della Knochenhaueramtshaus (Casa dei Macellai ricostruita).',
    },
  },
  {
    id: 'harz-parco-brocken',
    cityId: 'goslar-harz',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Parco Nazionale dell’Harz, Monte Brocken e Quedlinburg-Harz',
    namePl: 'Nationalpark Harz / Brockenbahn',
    zone: 'Goslar, Hildesheim, Parco dell’Harz e Lüneburg',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale', 'storico'],
    lat: 51.7991,
    lon: 10.6155,
    description: {
      presentation:
        'Il massiccio montuoso più settentrionale e leggendario della Germania centrale, dominato dalla vetta ventosa e spoglia del Monte Brocken (1.141 m) dove si sale ancora sugli sbuffi neri delle locomotive a vapore d’epoca.',
      historicalContext:
        'Teatro mitologico delle streghe della Notte di Valpurga cantata da Goethe nel «Faust» (che salì qui tre volte) ed ex confine militarizzato tra le due Germanie durante la Guerra Fredda fino al 1989, il Brocken è circondato dal Parco Nazionale dell’Harz a cavallo fra Bassa Sassonia e Sassonia-Anhalt.',
      artAndArchitecture:
        'Lungo i boschi subalpini di abeti e le grandi torbiere d’alta quota si snodano i binari a scartamento metrico della storica Brockenbahn (Harzer Schmalspurbahnen) con carrozze d’epoca e piattaforme aperte; sulla vetta un giardino botanico alpino affianca il centro espositivo Brockenhaus.',
      visitExperience:
        'Affrontare l’ultima rampa tra le nebbie o sotto cieli limpidi sul trenino a vapore in partenza da Wernigerode o Drei Annen Hohne — o scendere lungo il Sentiero di Goethe fino a Torfhaus — fa respirare l’atmosfera più autentica delle leggende tedesche.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno',
      locationAndAccess: 'Stazioni di salita: Torfhaus, Schierke, Drei Annen Hohne o Wernigerode.',
      publicTransport: 'Da Goslar bus verso Bad Harzburg / Torfhaus; da Wernigerode o Nordhausen treni a vapore Harzer Schmalspurbahnen fino alla vetta del Brocken.',
      openingHoursNote: 'Sentieri escursionistici sempre aperti; treni a vapore attivi tutto l’anno con più corse estive.',
      ticketsNote: 'Accesso ai sentieri gratuito; biglietto dedicato piuttosto oneroso per la ferrovia a vapore fino al Brocken.',
      officialSite: 'https://www.nationalpark-harz.de',
      accessibility: 'Il treno storico e l’area attorno alla stazione e al centro di vetta consentono accesso anche a chi non può affrontare lunghe escursioni.',
      tips: 'Portare sempre giacca antivento e uno strato caldo anche in estate: sulla vetta del Brocken tira vento forte quasi tutto l’anno.',
    },
  },
  {
    id: 'luneburg-wolfsburg',
    cityId: 'goslar-harz',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Lüneburg (Città del Sale) e Autostadt di Wolfsburg',
    namePl: 'Hansestadt Lüneburg / Autostadt Wolfsburg',
    zone: 'Goslar, Hildesheim, Parco dell’Harz e Lüneburg',
    type: 'quartiere',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 53.2487,
    lon: 10.4141,
    description: {
      presentation:
        'Due estremi affascinanti della Bassa Sassonia orientale: Lüneburg, ricchissima città anseatica fondata sul monopolio dell’«oro bianco» (il sale) rimasta intatta nei suoi frontoni in mattoni, e l’avveniristico parco tematico e museale Autostadt nella città industriale di Wolfsburg.',
      historicalContext:
        'Per oltre mille anni fino al 1980 Lüneburg estrasse sale purissimo dalle saline sotterranee esportandolo lungo la Vecchia Via del Sale fino a Lubecca; le cavità sotterranee causano ancora oggi curiose pendenze delle facciate medievali nell’antico porto sull’Ilmenau e attorno alla Chiesa di San Giovanni.',
      artAndArchitecture:
        'A Lüneburg brillano l’imponente Municipio bianco-rosso con la Sala dei Principi gotica, la gru lignea settecentesca dell’Alter Kran e il borgo pendente dello Stintmarkt; a Wolfsburg invece il polo Autostadt e il Museo scientifico Phaeno progettato da Zaha Hadid trasformano la tecnologia automobilistica e la fisica in architettura spettacolare.',
      visitExperience:
        'Sorseggiare una birra sul pontile dell’antico porto di Lüneburg ammirando il riflesso della gru medievale oppure esplorare le torri vetrate dell’Autostadt completa la scoperta delle due anime del Land.',
    },
    practical: {
      recommendedTime: '2,5 ore a Lüneburg · mezza giornata a Wolfsburg',
      locationAndAccess: 'Am Sande / Alter Kran (Lüneburg, a sud di Amburgo); Stadtbrücke (Wolfsburg, a est di Hannover).',
      publicTransport: 'Lüneburg a soli 30 minuti di treno da Amburgo Hbf; Wolfsburg Hbf a 30 minuti di ICE da Hannover e 1 ora da Berlino (Autostadt proprio di fronte alla stazione).',
      openingHoursNote: 'Centro storico di Lüneburg sempre accessibile; Museo del Sale e Autostadt aperti tutti i giorni.',
      ticketsNote: 'Centro di Lüneburg gratuito; ingressi a pagamento per Museo del Sale, Autostadt e Phaeno.',
      officialSite: 'https://www.lueneburg.info',
      accessibility: 'Centri principali accessibili; Autostadt e Phaeno dotati di elevati standard di accessibilità.',
      tips: 'Dalla piazza Am Sande di Lüneburg notare come molte facciate storiche medievali risultino visibilmente inclinate per i cedimenti legati alle antiche saline.',
    },
  },
  {
    id: 'gottinga-centro-universitario',
    cityId: 'gottinga-wadden',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Gottinga: Gänseliesel e Centro Universitario',
    namePl: 'Göttingen: Gänseliesel / Altes Rathaus / Universität',
    zone: 'Centro Storico di Gottinga e Mare dei Wadden',
    type: 'piazza',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 51.5327,
    lon: 9.9352,
    description: {
      presentation:
        'Vivacissima città universitaria legata a oltre quarantacinque premi Nobel, a Carl Friedrich Gauss e ai fratelli Grimm, raccolta entro una cerchia verde di bastioni alberati attorno alla fontana simbolo della Gänseliesel.',
      historicalContext:
        'Fondata nel 1734 dal principe elettore Giorgio II (re di Gran Bretagna), la Georg-August-Universität fece di Gottinga uno dei massimi fari europei di matematica, fisica e filologia germanica; nel XIX secolo vi insegnarono i fratelli Grimm fino alla celebre protesta dei «Sette di Gottinga» per le libertà costituzionali.',
      artAndArchitecture:
        'Davanti all’Altes Rathaus trecentesco — con il Leone sopra la sala consiliare e la bella piazza Marktplatz — zampilla la fontana Liberty della «Piccola Guardiana d’Oche» (Gänseliesel, 1901), attorno alla quale sorgono case a graticcio variopinte come la Junkernschänke, le alte torri di San Giovanni e lo storico Carcere degli Studenti nell’Aula sul Wilhelmsplatz.',
      visitExperience:
        'Assistere alle tradizionali feste dei dottorandi che portano ancora il mazzo di fiori fino alla sommità della fontana per baciare sulla guancia la Gänseliesel testimonia una gioiosa goliardia d’altri tempi.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Markt e Wilhelmsplatz, entro l’anello alberato del centro.',
      publicTransport: 'Göttingen Bahnhof servita direttamente dai treni ICE lungo la direttrice Hannover–Francoforte (a soli 5 minuti a piedi dal centro).',
      openingHoursNote: 'Centro e piazze sempre accessibili; Aula universitaria e Sala storica del Municipio su orari feriali/visite.',
      ticketsNote: 'Passeggiata urbana gratuita.',
      officialSite: 'https://www.goettingen-tourismus.de',
      accessibility: 'Centro quasi tutto pianeggiante e interamente pedonale.',
      tips: 'Fare un giro lungo l’intero anello alberato dei bastioni medievali (Stadtwall) che circonda il centro storico in poco più di un’ora di cammino ombreggiato.',
    },
  },
  {
    id: 'bassa-sassonia-wadden-parco',
    cityId: 'gottinga-wadden',
    voivodeshipId: 'bassa-sassonia',
    nameIt: 'Isole Frisone Orientali e Mare dei Wadden Basso-Sassone',
    namePl: 'Nationalpark Niedersächsisches Wattenmeer / Ostfriesische Inseln',
    zone: 'Centro Storico di Gottinga e Mare dei Wadden',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale'],
    unesco: {
      officialName: 'Wadden Sea',
      year: 2009,
      criterion: '(viii)(ix)(x)',
      transnational: 'Sito naturale transnazionale del Mare dei Wadden',
    },
    lat: 53.7200,
    lon: 7.4500,
    description: {
      presentation:
        'Una catena di sette isole sabbiose allungate al largo della Frisia Orientale — quasi tutte interamente prive di automobili — difende le piane di marea UNESCO tra Cuxhaven e il confine olandese.',
      historicalContext:
        'Le isole barriera di Borkum, Juist, Norderney, Baltrum, Langeoog, Spiekeroog e Wangerooge si spostano lentamente verso est sospinte dalle maree e dai venti atlantici; la loro natura tutelata è santuario vitale per foche comuni, spatole e milioni di trampolieri.',
      artAndArchitecture:
        'Su isole incantevoli come Spiekeroog, Juist («Töwerland», la terra magica) o Langeoog si gira esclusivamente a piedi, in bicicletta o su carrozze trainate da cavalli tra dune candide, boschetti di pini marittimi contorti dal vento, piccole chiese isolane e lunghi moli sul Mare del Nord.',
      visitExperience:
        'Prendere un piccolo traghetto da Norddeich o Bensersiel lasciando il rumore della terraferma e ascoltare solo i gabbiani e il vento tra l’erba delle dune è una pausa rigenerante unica nel Paese.',
    },
    practical: {
      recommendedTime: '1 giorno (escursione su un’isola)',
      locationAndAccess: 'Costa tra Cuxhaven, Norddeich e Bensersiel; imbarco per Juist, Norderney, Langeoog o Spiekeroog.',
      publicTransport: 'Treni diretti RE/IC da Hannover o Brema fino a Norddeich Mole (coincidenza immediata sul molo del traghetto per Norderney e Juist) o Emden.',
      openingHoursNote: 'Traghetti regolati in base alle maree (specie per le isole minori come Juist o Baltrum).',
      ticketsNote: 'Spiagge e sentieri gratuiti (tassa di soggiorno isolana / Gästebeitrag compresa di solito nel biglietto del traghetto); biglietto nave a pagamento.',
      officialSite: 'https://www.nationalpark-wattenmeer.de',
      accessibility: 'I traghetti e i sentieri principali asfaltati sui villaggi isolani sono accessibili.',
      tips: 'Per una gita giornaliera semplice da pianificare senza vincoli stretti di marea scegliere Norderney (partenze quasi orarie da Norddeich Mole) oppure Langeoog con il suo trenino colorato dal porto al paese.',
    },
  },

  // ================= SASSONIA-ANHALT =================
  {
    id: 'dessau-bauhaus',
    cityId: 'dessau-wittenberg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Bauhaus di Dessau e Case dei Maestri UNESCO',
    namePl: 'Bauhaus Dessau und Meisterhäuser',
    zone: 'Bauhaus, Giardini di Wörlitz, Wittenberg e Magdeburgo',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Bauhaus and its Sites in Weimar, Dessau and Bernau',
      year: 1996,
      criterion: '(ii)(iv)(vi)',
    },
    lat: 51.8386,
    lon: 12.2275,
    description: {
      presentation:
        'L’edificio manifesto dell’architettura del Novecento: progettato da Walter Gropius nel 1925–1926, il complesso scolastico del Bauhaus e le vicine ville cubiste dei Maestri trasformarono per sempre l’urbanistica, il design industriale e le arti applicate mondiali.',
      historicalContext:
        'Costretta a lasciare Weimar per motivi politici nel 1925, la scuola riunì a Dessau un corpo docente irripetibile: Walter Gropius, Wassily Kandinsky, Paul Klee, Lyonel Feininger, László Moholy-Nagy, Marcel Breuer e Mies van der Rohe, prima della chiusura imposta dal nazismo nel 1932.',
      artAndArchitecture:
        'L’ala dei laboratori stupisce per la celebre facciata continua in vetro sospesa senza interruzioni attorno a una gabbia in cemento armato, collegata da un ponte-uffici alla scuola tecnica e alle residenze studentesche con balconcini a sbalzo; poco lontano, immersi nei pini, sorgono gli atelier geometrici bianchi delle Meisterhäuser (compresa la splendida casa di Kandinsky e Klee) e il quartiere popolare di Törten.',
      visitExperience:
        'Visitare il Bauhaus Museum nel centro cittadino, le sale trasparenti dei laboratori, le Meisterhäuser e persino dormire nelle ex camerette degli studenti nell’edificio storico (Prellerhaus) è un pellegrinaggio imperdibile per chiunque ami il design.',
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Gropiusallee 38 (Bauhaus), Ebertallee 59–71 (Meisterhäuser) e Mies-van-der-Rohe-Platz 1 (Bauhaus Museum).',
      publicTransport: 'Treni regionali diretti da Berlino (1h30) o Lipsia (45 min) fino a Dessau Hauptbahnhof, poi a piedi 8–10 minuti verso ovest.',
      openingHoursNote: 'Edificio Bauhaus, Meisterhäuser e Bauhaus Museum aperti tutti i giorni (in inverno talora chiuso lunedì) 10:00–17:00/18:00.',
      ticketsNote: 'Biglietto cumulativo «Bauhaus Dessau Ticket» conveniente per tutti i siti e il museo.',
      officialSite: 'https://www.bauhaus-dessau.de',
      accessibility: 'Edificio Bauhaus (con ascensore storico/nuovo), museo e Meisterhäuser sostanzialmente accessibili.',
      tips: 'Non saltare la passeggiata di quindici minuti fra i pini fino alle Meisterhäuser: le pareti colorate secondo le teorie cromatiche di Kandinsky e Klee nella loro casa bifamiliare ricostruita sono straordinarie.',
    },
  },
  {
    id: 'dessau-giardini-worlitz',
    cityId: 'dessau-wittenberg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Regno dei Giardini di Dessau-Wörlitz UNESCO',
    namePl: 'Gartenreich Dessau-Wörlitz',
    zone: 'Bauhaus, Giardini di Wörlitz, Wittenberg e Magdeburgo',
    type: 'monumento',
    stars: 2,
    categories: ['ambientale', 'artistico', 'storico'],
    unesco: {
      officialName: 'Garden Kingdom of Dessau-Wörlitz',
      year: 2000,
      criterion: '(ii)(iv)',
    },
    lat: 51.8453,
    lon: 12.4214,
    description: {
      presentation:
        'Il primo e più grande giardino paesaggistico all’inglese dell’Europa continentale: oltre centoquaranta chilometri quadrati di laghi, canali, ponti sospesi, templi classici e persino un piccolo vulcano artificiale ispirato al Vesuvio progettati nel nome dell’Illuminismo.',
      historicalContext:
        'Voluto dal principe riformatore Leopoldo III Federico Francesco di Anhalt-Dessau e dal suo architetto Friedrich Wilhelm von Erdmannsdorff a partire dal 1765 dopo lunghi viaggi in Inghilterra e Italia, il parco fu aperto fin dall’inizio a tutti i cittadini senza barriere di censo a scopo educativo e agricolo.',
      artAndArchitecture:
        'Al centro del parco di Wörlitz sorge l’elegante Castello neoclassico (1773, primo edificio neoclassico di Germania) davanti al lago solcato da traghetti a mano e gondole; attorno si snodano la Casa Gotica, l’Isola di Rousseau, la sinagoga rotonda, ponti in ghisa e la spettacolare «Stein» (replica in scala dei Campi Flegrei e del Vesuvio).',
      visitExperience:
        'Scivolare silenziosamente su una gondola lungo i canali fra le querce secolari e attraversare il lago sui curiosi traghetti a fune rende Wörlitz un capolavoro assoluto dell’umanesimo settecentesco.',
    },
    practical: {
      recommendedTime: '3 – 4 ore',
      locationAndAccess: 'Wörlitz (16 km a est di Dessau), oltre ai parchi collegati di Luisium e Oranienbaum.',
      publicTransport: 'Bus linea 310 (o Dessau-Wörlitzer Eisenbahn in estate) da Dessau Hauptbahnhof fino a Wörlitz (30 min).',
      openingHoursNote: 'Parco sempre aperto dall’alba al tramonto; Castello, Casa Gotica e battelli aperti da aprile a ottobre (inverno week-end).',
      ticketsNote: 'Ingresso al vastissimo parco gratuito; biglietti a pagamento per gite in gondola e interni di castello/padiglioni.',
      officialSite: 'https://www.gartenreich.de',
      accessibility: 'Viali principali del parco pianeggianti e percorribili; interno del Castello accessibile al piano nobile.',
      tips: 'Prendere la guida audio o fare il giro in gondola sul Wörlitzer See: i gondolieri raccontano gli aneddoti di Goethe, che amò profondamente questo luogo.',
    },
  },
  {
    id: 'wittenberg-luoghi-lutero',
    cityId: 'dessau-wittenberg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Wittenberg: Luoghi di Martin Lutero UNESCO',
    namePl: 'Lutherstadt Wittenberg (Schlosskirche & Lutherhaus)',
    zone: 'Bauhaus, Giardini di Wörlitz, Wittenberg e Magdeburgo',
    type: 'sito-storico',
    stars: 2,
    categories: ['religioso', 'storico'],
    unesco: {
      officialName: 'Luther Memorials in Eisleben and Wittenberg',
      year: 1996,
      criterion: '(iv)(vi)',
    },
    lat: 51.8664,
    lon: 12.6432,
    description: {
      presentation:
        'La cittadina sull’Elba in cui il monaco agostiniano Martin Lutero cambiò il corso della storia religiosa ed europea il 31 ottobre 1517 affiggendo le sue 95 Tesi sulla porta della Chiesa del Castello.',
      historicalContext:
        'Professore all’università fondata da Federico il Saggio, Martin Lutero visse a Wittenberg dal 1508 fino al 1546 con la moglie Katharina von Bora e il sodale umanista Filippo Melantone, facendo della cittadina il centro propulsore della Riforma protestante e della lingua tedesca moderna.',
      artAndArchitecture:
        'Il circuito UNESCO riunisce la Schlosskirche (Chiesa del Castello) con le porte bronzee incise con il testo delle 95 Tesi e le tombe di Lutero e Melantone; la Stadtkirche con lo straordinario altare della Riforma dipinto da Lucas Cranach il Vecchio; l’elegante Casa di Melantone e la grandiosa Lutherhaus, l’antico convento agostiniano oggi maggior museo al mondo sulla Riforma.',
      visitExperience:
        'Percorrere l’unico asse pedonale della Collegienstraße fra il portale delle Tesi, la bottega dei Cranach, la piazza del Municipio rinascimentale e lo studio di Lutero restituisce tutta la portata di quell’autunno del 1517.',
    },
    practical: {
      recommendedTime: '3 – 4 ore',
      locationAndAccess: 'Schloßplatz, Markt e Collegienstraße 54, Lutherstadt Wittenberg.',
      publicTransport: 'Collegata in soli 45 minuti da Berlino Hbf con treni ICE/RE diretti.',
      openingHoursNote: 'Chiese e centro visitabili tutto l’anno (generalmente 10:00–17:00/18:00); verificare eventuali lavori parziali di restauro nella Lutherhaus.',
      ticketsNote: 'Chiesa del Castello (navata) e Stadtkirche gratuite o piccolo contributo; musei Lutherhaus e Melanchthonhaus a pagamento (disponibile biglietto combinato).',
      officialSite: 'https://www.martinluther.de',
      accessibility: 'Centro cittadino completamente pianeggiante e accessibile.',
      tips: 'Ammirare il grande altare di Lucas Cranach nella Stadtkirche St. Marien in cui i riformatori Lutero, Melantone e Bugenhagen compaiono ritratti tra gli apostoli.',
    },
  },
  {
    id: 'magdeburgo-duomo-hundertwasser',
    cityId: 'dessau-wittenberg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Duomo di Magdeburgo e Cittadella Verde di Hundertwasser',
    namePl: 'Magdeburger Dom / Grüne Zitadelle von Magdeburg',
    zone: 'Bauhaus, Giardini di Wörlitz, Wittenberg e Magdeburgo',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 52.1246,
    lon: 11.6340,
    description: {
      presentation:
        'Nella capitale della Sassonia-Anhalt dialogano due architetture agli antipodi per secolo e spirito: la prima grande cattedrale interamente gotica costruita su suolo tedesco (1209) e l’ultimo visionario progetto color rosa pastello realizzato dall’architetto viennese Friedensreich Hundertwasser.',
      historicalContext:
        'Capitale prediletta dell’imperatore Ottone I il Grande — qui sepolto — e potente sede arcivescovile sull’Elba, Magdeburgo pagò carissima la Guerra dei Trent’anni e i bombardamenti del 1945; proprio davanti al Duomo dal 2005 la Grüne Zitadelle ha portato una nota di vitalità organica.',
      artAndArchitecture:
        'Il Duomo dei Santi Maurizio e Caterina innalza due alte torri di oltre cento metri sul fiume, custodendo nel coro il celebre ciclo delle Vergini Savie e delle Vergini Stolte e la tomba ottoniana; a due passi, la Cittadella Verde presenta zero angoli retti, oltre ottocento finestre tutte diverse e terrazze piantumate con alberi sul tetto.',
      visitExperience:
        'Entrare prima nella severa pietra gotica del Duomo di Ottone I e poi attraversare i cortili variopinti e le fontane a mosaico della Grüne Zitadelle è un contrasto indimenticabile.',
    },
    practical: {
      recommendedTime: '1,5 – 2 ore',
      locationAndAccess: 'Am Dom 1 e Breiter Weg 8–10, a 10 minuti a piedi da Magdeburg Hbf.',
      publicTransport: 'Treni RE/IC da Berlino (1h40) o Dessau (45 min) fino a Magdeburg Hbf; tram 2, 5, 9 fermata Domplatz.',
      openingHoursNote: 'Duomo aperto tutti i giorni 10:00–18:00 (inverno 16:00); cortili e negozi della Grüne Zitadelle sempre accessibili.',
      ticketsNote: 'Cortili Hundertwasser gratuiti; Duomo gratuito con offerta o visita guidata a pagamento per tesori/chiostro.',
      officialSite: 'https://www.magdeburgerdom.de',
      accessibility: 'Piazza del Duomo e cortili al piano terra della Grüne Zitadelle pienamente accessibili.',
      tips: 'Proseguire dalla piazza lungo la sponda dell’Elba fino al parco dell’Elbauenpark o al vecchio canale navale del Wasserstraßenkreuz a nord della città.',
    },
  },
  {
    id: 'quedlinburg-citta-vecchia',
    cityId: 'quedlinburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Centro Storico a Graticcio, Marktplatz e Municipio UNESCO',
    namePl: 'Altstadt Quedlinburg / Marktplatz und Rathaus',
    zone: 'Schlossberg, Collegiata e Centro a Graticcio UNESCO',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Collegiate Church, Castle and Old Town of Quedlinburg',
      year: 1994,
      criterion: '(iv)',
    },
    lat: 51.7897,
    lon: 11.1420,
    highlights: [
      {
        title: 'Municipio Rinascimentale (Rathaus) coperto d’edera',
        detail:
          'Nucleo gotico trecentesco ampliato nel 1616 con portale rinascimentale decorato dallo stemma cittadino e la celebre statua medievale di Rolando (alta 2,75 m), simbolo delle libertà mercantili.',
      },
      {
        title: 'Palazzi Patrizi e Case a Graticcio del Marktplatz',
        detail:
          'Tra le facciate policrome attorno alla piazza spicca la Grünhagenhaus e le dimore mercantili con piani superiori aggettanti (Obergeschoss-Vorkragung) sostenuti da mensole lignee scolpite.',
      },
      {
        title: 'Vicoli della Breite Straße, Hölle e Schuhhof',
        detail:
          'Minuscolo passaggio medievale dei calzolai (Schuhhof) fiancheggiato da case minuscole appoggiate alle mura interne e cortili di antichi mercanti lanieri.',
      },
    ],
    curiosities: [
      'A Quedlinburg sopravvivono oltre 2.000 case a graticcio datate dal XIV al XIX secolo: il centro copre circa 80 ettari tutelati ed è stato dichiarato Patrimonio UNESCO proprio come museo vivente dell’evoluzione della carpenteria tedesca.',
      'La statua di Rolando accanto al Municipio fu fatta abbattere e spezzare nel 1477 dalla badessa Hedwig di Sassonia per riaffermare il potere del capitolo sull’autonomia borghese; i frammenti furono recuperati e ricomposti solo nel 1869.',
    ],
    galleryNotes: [
      {
        title: 'Facciata dell’edera e Rolando sul Marktplatz',
        detail:
          'Fotografare il Municipio dal lato sud della piazza quando l’edera assume sfumature verde scuro in estate o rosso acceso in autunno accanto alla statua di Rolando.',
      },
      {
        title: 'Prospettiva curva di Steinbrücke e Pölle',
        detail:
          'Le travi scure e gli intonaci pastello (ocra, azzurro polvere, rosso mattone) disegnano quinte scenografiche continue lungo l’antico ponte Steinbrücke.',
      },
    ],
    description: {
      presentation:
        'Il cuore della città bassa di Quedlinburg custodisce il più ampio e coerente complesso urbano a graticcio dell’Europa centrale: oltre duemila edifici costruiti fra Trecento e Ottocento lungo una trama viaria rimasta intatta dal Medioevo, attorno al Marktplatz dominato dal Municipio coperto d’edera.',
      historicalContext:
        'Ottenuto da Ottone III nel 994 il diritto di battere moneta, tenere mercato ed esigere dazi, l’insediamento ai piedi dello Schlossberg si sviluppò in una città mercantile fiorente, unita dal 1384 alla vicina «Città Nuova» (Neustadt) oltre il ramo fluviale del Mühlgraben e dotata nel Quattrocento dell’adesione alla Lega Anseatica. Dopo i conflitti giurisdizionali con le badesse-principesse nel XV secolo e le devastazioni risparmiate durante la Guerra dei Trent’anni e i bombardamenti del 1945, la città attraversò un lungo oblio nella DDR che paradossalmente ne congelò le strutture storiche fino al restauro monumentale avviato dopo il 1990.',
      artAndArchitecture:
        'Passeggiare dalla Marktplatz verso la Breite Straße, la Steinbrücke e lo Schuhhof equivale a sfogliare un atlante dal vivo della tecnica Fachwerk: dai primitivi telai gotici a pali continui e traverse robuste, ai ricchi intagli a ventaglio, rosette solari e mensole figurate del Rinascimento della Bassa Sassonia (XVI–XVII secolo), fino alle più sobrie intelaiature barocche e settecentesche. Sul lato nord della piazza, il Rathaus in pietra arenaria integra una sala consiliare gotica del Trecento con il fastoso portale manierista del 1616, vegliato sul fianco sinistro dal Rolando in pietra.',
      visitExperience:
        'Nelle prime ore del mattino o verso il tramonto, quando le comitive si diradano, i selciati lucidi, gli archi ribassati dei portoni e i riflessi del canale Mühlgraben restituiscono un’atmosfera medievale autentica, intervallata da torrefazioni storiche, botteghe artigiane e caffè ricavati in ex granai.',
    },
    practical: {
      recommendedTime: '2 – 2,5 ore',
      locationAndAccess: 'Markt 1, Breite Straße, Hölle e Schuhhof, centro storico di Quedlinburg.',
      publicTransport: 'Treni regionali diretti da Magdeburgo (1h) o Halle via Halberstadt fino a Quedlinburg Bahnhof (10 minuti a piedi lungo la Bahnhofstraße e la Steinbrücke).',
      openingHoursNote: 'Centro storico sempre accessibile; ufficio turistico sul Markt aperto lunedì–sabato 10:00–17:00 (estate anche domenica).',
      ticketsNote: 'Accesso alle vie e piazze gratuito; visite guidate del centro e interni del Municipio con biglietto presso l’ufficio turistico.',
      officialSite: 'https://www.quedlinburg.de',
      accessibility: 'Centro tutto acciottolato storico con marciapiedi stretti; percorribile con carrozzine con accompagnatore facendo attenzione alle pietre irregolari.',
      tips: 'Entrare nello stretto cortile nascosto dello Schuhhof proprio alle spalle del Municipio e poi percorrere la stradina della Hölle fino alla Marktkirche per osservare l’evoluzione delle mensole lignee scolpite.',
    },
  },
  {
    id: 'quedlinburg-collegiata-castello',
    cityId: 'quedlinburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Collegiata di San Servazio, Castello e Tesoro Ottoniano',
    namePl: 'Stiftskirche St. Servatii, Schloss und Domschatz',
    zone: 'Schlossberg, Collegiata e Centro a Graticcio UNESCO',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    unesco: {
      officialName: 'Collegiate Church, Castle and Old Town of Quedlinburg',
      year: 1994,
      criterion: '(iv)',
    },
    lat: 51.7857,
    lon: 11.1361,
    highlights: [
      {
        title: 'Basilicata Romanica di San Servazio e Cripta Reale',
        detail:
          'Solenne edificio a tre navate consacrato nel 1129 in pietra arenaria dell’Harz con alternanza sassone di pilastri e colonne, e cripta sottostante che custodisce le sepolture di re Enrico I e della regina Matilde.',
      },
      {
        title: 'Tesoro della Collegiata (Quedlinburger Domschatz)',
        detail:
          'Raccolta eccezionale di oreficeria ottoniana in oro, filigrana, pietre dure, avorio e cristallo di rocca: dal celebre Pettine di Enrico I al Reliquiario di San Servazio fino al cofanetto di legno e argento dell’abbazia.',
      },
      {
        title: 'Evangeliario Samuhel e Arazzo di Quedlinburg',
        detail:
          'Manoscritto carolingio-ottoniano scritto interamente in inchiostro d’oro su pergamena purpurea e frammenti del più antico arazzo annodato a mano d’Europa (attorno al 1200).',
      },
      {
        title: 'Castello-Museo sullo Schlossberg (Schlossmuseum)',
        detail:
          'Sale rinascimentali della residenza delle badesse con soffitti dipinti, arazzi fiamminghi e la terrazza panoramica sospesa sopra tutti i tetti rossi della città.',
      },
    ],
    curiosities: [
      'Nel 1945 un ufficiale statunitense appassionato d’arte trafugò dodici capolavori inestimabili del Tesoro di Quedlinburg (incluso l’Evangeliario Samuhel e reliquiari carolingi) nascondendoli in Texas; gli oggetti furono rintracciati e restituiti trionfalmente alla Germania solo nel 1992–1993.',
      'Durante il regime nazista Heinrich Himmler tentò di trasformare la Collegiata di San Servazio in un santuario pagano pseudo-religioso dedicato al culto di re Enrico I, rimuovendo simboli cristiani fino alla liberazione del 1945.',
    ],
    galleryNotes: [
      {
        title: 'Capitelli scolpiti della navata romanica',
        detail:
          'Osservare la straordinaria sequenza di capitelli cubici e fogliami con aquile araldiche di influsso lombardo-imperiale nella navata centrale.',
      },
      {
        title: 'Belvedere dalla terrazza dello Schlossberg',
        detail:
          'Dalla balaustra orientale del castello lo sguardo abbraccia per intero le torri di St. Benedikti, St. Nikolai e la sagoma dei monti Harz all’orizzonte.',
      },
    ],
    description: {
      presentation:
        'Sullo sperone roccioso di pietra arenaria dello Schlossberg svetta il complesso monumentale che diede origine alla città: la basilica romanica di San Servazio, il castello rinascimentale delle badesse-principesse imperiali e il celeberrimo Domschatz, uno dei più importanti tesori sacri dell’Alto Medioevo sopravvissuti in Europa.',
      historicalContext:
        'Alla morte di re Enrico I l’Uccellatore (936), la vedova regina Matilde fondò sulla rocca del palazzo reale un’abbazia femminile riservata alle figlie dell’alta aristocrazia imperiale, subito elevata a feudo diretto dell’Impero. La chiesa attuale, quarta fabbrica eretta sullo stesso sito dopo tre santuari preromanici e un incendio del 1070, fu consacrata nel 1129 alla presenza dell’imperatore Lotario III. Riformata nel 1539 in collegio luterano fino al 1802, la basilica conservò per secoli la maggior parte del proprio tesoro liturgico accumulato tramite donazioni ottoniane e saliche.',
      artAndArchitecture:
        'La Collegiata rappresenta una pietra miliare del romanico della Bassa Sassonia per l’armonico ritmo alternato della navata (Stützenwechsel: due colonne tra ogni coppia di pilastri), i maestosi capitelli scolpiti d’ascendenza nord-italiana e l’ampia cripta a sala con volte a crociera sostenuta da fusti e capitelli vegetali, dove riposano Enrico I, Matilde e alcune delle prime badesse. Nel braccio destro e nell’abside si apre la camera blindata del Tesoro con i celebri cofanetti in avorio bizantini e carolingi, mentre le ali cinquecentesche-seicentesche dell’annesso Castello ospitano oggi le sale di rappresentanza delle badesse e il museo storico territoriale.',
      visitExperience:
        'La salita dalla piazza del Finkenherd lungo la rampa lastricata dello Schlossberg prepara al contrasto fra la luce viva sulle terrazze e la penombra raccolta della cripta reale e delle teche dorate del Domschatz. Concedersi una pausa nel giardino pensile del castello consente di orientare l’intera visita di Quedlinburg dall’alto.',
    },
    practical: {
      recommendedTime: '1,5 – 2 ore',
      locationAndAccess: 'Schloßberg 1 e 11, 10 minuti a piedi in salita a sud-ovest del Marktplatz.',
      publicTransport: 'Dalla stazione di Quedlinburg 20 minuti a piedi attraverso il centro oppure bus urbano A fino a Schlossberg / Steinbrücke.',
      openingHoursNote: 'Collegiata, Tesoro e Schlossmuseum aperti martedì–domenica (maggio–ottobre anche lunedì) 10:00–17:00/18:00.',
      ticketsNote: 'Biglietto d’ingresso separato o cumulativo (Kombiticket Schlossmuseum + Domschatz + Klopstockhaus) fortemente consigliato.',
      officialSite: 'https://www.domschatzquedlinburg.de',
      accessibility: 'Salita ripida acciottolata sullo Schlossberg (disponibile accesso auto per mobilità ridotta previo accordo); chiesa e cripta presentano gradini storici.',
      tips: 'Visitare prima la Collegiata e il Domschatz all’apertura delle 10:00 quando la cripta è silenziosa e l’illuminazione sulle teche d’oro è priva di riflessi affollati.',
    },
  },
  {
    id: 'quedlinburg-standerbau-finkenherd',
    cityId: 'quedlinburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Ständerbau (Museo del Graticcio), Wordgasse e Finkenherd',
    namePl: 'Fachwerkmuseum Ständerbau / Wordgasse / Finkenherd',
    zone: 'Schlossberg, Collegiata e Centro a Graticcio UNESCO',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.7873,
    lon: 11.1394,
    highlights: [
      {
        title: 'Casa Ständerbau (1347 ca.)',
        detail:
          'Tra le abitazioni a graticcio più antiche conservate in Germania: struttura gotica a pali portanti continui su due piani senza sbalzo e travature originali in quercia visibili all’interno.',
      },
      {
        title: 'Piazzetta triangolare del Finkenherd',
        detail:
          'Secondo la cronaca medievale, proprio davanti alle casette sbilenche di questo slargo ai piedi dello Schlossberg il duca Enrico I ricevette nel 919 gli ambasciatori che gli offrivano la corona tedesca mentre tendeva reti ai fringuelli.',
      },
      {
        title: 'Wordgasse e la Casa Sospesa (Word 3)',
        detail:
          'Uno degli angoli più fotografati di Quedlinburg dove file di case rinascimentali inclinano le travi scure sopra i giardinetti in fiore dell’antico canale.',
      },
    ],
    curiosities: [
      'Il nome Ständerbau indica la tecnica costruttiva più arcaica in legno: i montanti verticali corrono in un unico tronco dalla base di pietra fino al tetto, a differenza del sistema più tardo a piani sovrapposti aggettanti (Stockwerkbau).',
      'Le analisi dendrocronologiche sulle travi di quercia della Ständerbau hanno dimostrato che gli alberi furono abbattuti tra il 1310 e il 1347: questa casa esisteva già durante la Peste Nera medievale.',
    ],
    galleryNotes: [
      {
        title: 'Travi e giunti a coda di rondine nella Ständerbau',
        detail:
          'All’interno del piccolo museo i modelli in scala spiegano visivamente come gli incastri di legno tenessero insieme interi isolati senza chiodi di ferro.',
      },
      {
        title: 'Scorcio dal Finkenherd verso le torri dello Schlossberg',
        detail:
          'Dal selciato del Finkenherd lo sguardo sale dalle facciate settecentesche basse verso i tetti d’ardesia dell’abbazia sovrastante.',
      },
    ],
    description: {
      presentation:
        'Appena ai piedi della rampa dello Schlossberg si concentra la memoria costruttiva più preziosa di Quedlinburg: il piccolo Museo del Graticcio ospitato nella casa trecentesca dello Ständerbau, la piazzetta leggendaria del Finkenherd e l’infilata di dimore antiche della Wordgasse.',
      historicalContext:
        'Mentre il Marktplatz accoglieva i grandi mercanti e il capitolo regnava dalla collina, l’anello viario fra Wordgasse, Stieg e Finkenherd ospitava fin dal Trecento artigiani, panettieri e servitori dell’abbazia. Proprio la modesta abitazione eretta lungo la Wordgasse attorno al 1347 sfuggì alle demolizioni e agli incendi urbani, venendo restaurata con rigore scientifico nel XX secolo per diventare l’unico museo al mondo interamente dedicato all’evoluzione dell’architettura a graticcio cittadina.',
      artAndArchitecture:
        'Le sale raccolte della Ständerbau espongono telai, modelli didattici, attrezzi da carpentiere e fotografie d’epoca che illustrano la transizione dal telaio gotico verticale al fastoso Stockwerkbau rinascimentale della vicina Casa Salfeldt o della Casa dei Mercanti nella Wordgasse. Usciti dal museo, bastano cento passi verso sud per immettersi nella minuscola piazza triangolare del Finkenherd, stretta fra pareti di travi oblique e giardinetti di rose rampicanti.',
      visitExperience:
        'Dopo aver capito dentro la Ständerbau a cosa servono saette, puntoni e mensole intagliate, ogni successiva passeggiata per Quedlinburg cambia sguardo: si impara a riconoscere al volo il secolo di ogni edificio semplicemente leggendo la geometria del legno sulla facciata.',
    },
    practical: {
      recommendedTime: '1 – 1,5 ore',
      locationAndAccess: 'Wordgasse 3 (Ständerbau) e Finkenherd, 4 minuti a sud del Marktplatz verso lo Schlossberg.',
      publicTransport: 'A piedi in 12 minuti dalla stazione ferroviaria.',
      openingHoursNote: 'Museo Ständerbau aperto generalmente giovedì–lunedì (in estate tutti i giorni tranne martedì/mercoledì secondo stagione) 10:00–17:00; vie esterne sempre accessibili.',
      ticketsNote: 'Biglietto modesto per la Ständerbau (compreso nei pass museali cittadini); Finkenherd e Wordgasse gratuiti.',
      officialSite: 'https://www.quedlinburg.de',
      accessibility: 'Piano terra del museo accessibile; scale ripide originali per raggiungere il piano superiore medievale.',
      tips: 'Concludere il percorso davanti alle pasticcerie storiche del Finkenherd assaggiando una delle torte Käsekuchen preparate ogni giorno con decine di varianti diverse.',
    },
  },
  {
    id: 'quedlinburg-munzenberg-san-nicola',
    cityId: 'quedlinburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Collina del Münzenberg e Chiesa di San Nicola (Neustadt)',
    namePl: 'Münzenberg (Klosterkirche St. Marien) und St. Nikolai',
    zone: 'Münzenberg, Cultura e Wernigerode sull’Harz',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'religioso'],
    lat: 51.7876,
    lon: 11.1322,
    highlights: [
      {
        title: 'Casette costruite dentro le rovine di Santa Maria',
        detail:
          'Sul pianoro del Münzenberg oltre sessanta minuscole case a graticcio si incastrano letteralmente tra le navate, le cripte e i pilastri romanici dell’ex abbazia benedettina fondata nel 986.',
      },
      {
        title: 'Museo della Basilica Ottoniana nel sotterraneo privato',
        detail:
          'In una delle abitazioni del colle è ancora possibile scendere nei resti perfettamente conservati della cripta romanica e dei capitelli della chiesa conventuale.',
      },
      {
        title: 'Chiesa Gotica di San Nicola nella Neustadt',
        detail:
          'Imponente basilica cittadina di fine Duecento-Quattrocento sul versante orientale della città vecchia, caratterizzata da due slanciate torri gotiche asimmetriche e da un vasto coro a sala.',
      },
    ],
    curiosities: [
      'Dopo la secolarizzazione e il saccheggio del monastero di Santa Maria durante la Guerra dei Contadini (1525), la collina del Münzenberg fu occupata dai cosiddetti «Fahrendes Volk» (suonatori ambulanti, muratori e artigiani poveri), che ricavarono le loro dimore incastrandole nelle pietre dell’antica abbazia e creando uno dei vicoli più pittoreschi di tutta la Germania.',
      'Dalla spianata occidentale del Münzenberg si scatta la fotografia simbolo di Quedlinburg: il profilo intero dello Schlossberg e della Collegiata sospesi davanti al cielo.',
    ],
    galleryNotes: [
      {
        title: 'Profilo dello Schlossberg visto dal Münzenberg',
        detail:
          'La luce del tardo pomeriggio illumina direttamente la pietra dorata del Castello e delle torri romaniche sullo sperone antistante.',
      },
      {
        title: 'Torri di St. Nikolai sui tetti della Neustadt',
        detail:
          'Le due alte guglie di San Nicola fanno da contrappunto verticale alla bassa massa fitta di tegole rosse della Città Nuova.',
      },
    ],
    description: {
      presentation:
        'A pochi passi a ovest dallo Schlossberg, oltre un avvallamento verde, si alza una seconda collina di arenaria dall’aspetto quasi surreale: il Münzenberg, minuscolo borgo sospeso nel tempo dove sessanta casette a graticcio sono cresciute dentro lo scheletro di un’abbazia ottoniana distrutta nel Cinquecento.',
      historicalContext:
        'Fondato nel 986 dall’imperatrice Adelaide su un’altura parallela a quella della Collegiata reale, il convento benedettino di Santa Maria fu devastato nel 1525 e abbandonato alle intemperie fino a quando, fra Sei e Settecento, artigiani e musicanti ambulanti esclusi dalle corporazioni cittadine riutilizzarono le murature superstiti per costruire minuscole abitazioni popolari. Sul versante opposto del nucleo storico, nella Neustadt sorta tra XII e XIII secolo oltre il Mühlgraben, la monumentale chiesa parrocchiale di San Nicola testimonia l’orgoglio borghese dei quartieri orientali.',
      artAndArchitecture:
        'Sul Münzenberg la geometria delle case segue fedelmente la pianta della basilica romanica a tre navate del X–XII secolo: in alcune vie l’arco di un transetto sporge dalla facciata a graticcio, mentre al civico 4 della piazza conventuale il Museo privato della Klosterkirche permette di osservare le colonne ottoniane e la cripta orientale rimaste sepolte per secoli sotto le cantine domestiche. A est del centro, St. Nikolai dispiega invece le linee slanciate del gotico maturo con altare barocco del 1731 e grande organo storico.',
      visitExperience:
        'Salire per la ripida scalinata del Münzenberg al tramonto regala un silenzio irreale, tra minuscoli giardini fioriti e porte grandi come finestre, prima di scendere verso la Neustadt e i ponticelli fioriti attorno a San Nicola.',
    },
    practical: {
      recommendedTime: '1,5 ore',
      locationAndAccess: 'Münzenberg (a ovest dello Schlossberg) e Nikolaikirchhof (Neustadt), Quedlinburg.',
      publicTransport: 'Raggiungibili a piedi in 10 minuti dal Marktplatz in direzioni opposte.',
      openingHoursNote: 'Collina del Münzenberg sempre accessibile; Museo Klosterkirche St. Marien aperto generalmente maggio–ottobre mercoledì–domenica 11:00–16:00; St. Nikolai aperta maggio–ottobre di pomeriggio.',
      ticketsNote: 'Passeggiata gratuita; piccolo contributo per il Museo della Klosterkirche sul Münzenberg.',
      officialSite: 'https://www.quedlinburg.de',
      accessibility: 'Salita ripida e gradini in pietra sul Münzenberg; St. Nikolai pianeggiante.',
      tips: 'Non saltare la terrazza panoramica alla fine della stradina del Münzenberg: è il miglior belvedere fotografico sull’intero Schlossberg.',
    },
  },
  {
    id: 'quedlinburg-klopstock-feininger-bruhl',
    cityId: 'quedlinburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Casa di Klopstock, Galleria Lyonel Feininger e Parco del Brühl',
    namePl: 'Klopstockhaus / Lyonel-Feininger-Galerie / Brühlpark',
    zone: 'Münzenberg, Cultura e Wernigerode sull’Harz',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico', 'ambientale'],
    lat: 51.7849,
    lon: 11.1355,
    highlights: [
      {
        title: 'Klopstockhaus ai piedi dello Schlossberg',
        detail:
          'Elegante dimora seicentesca in cui nacque nel 1724 Friedrich Gottlieb Klopstock, autore del «Messia» e padre della moderna poesia tedesca pre-romantica.',
      },
      {
        title: 'Lyonel-Feininger-Galerie (Bauhaus e Cubismo)',
        detail:
          'Straordinario museo d’arte moderna con uno dei maggiori nuclei al mondo di dipinti, acquerelli e xilografie di Lyonel Feininger, maestro del Bauhaus che ritrasse proprio Quedlinburg e l’Harz.',
      },
      {
        title: 'Parco Storico del Brühl e Bosco di Quedlinburg',
        detail:
          'Giardino monumentale settecentesco con viali di tigli e platani secolari utilizzato già dalle badesse e celebrato dal giovane Klopstock nelle sue odi giovanili.',
      },
    ],
    curiosities: [
      'Il collezionista locale Hermann Klumpp riuscì a custodire e salvare ad ogni costo a Quedlinburg centinaia di opere di Lyonel Feininger che i nazisti avevano dichiarato «arte degenerata», costituendo il cuore dell’attuale galleria.',
      'Nella Klopstockhaus sono ricordati anche altri due figli illustri di Quedlinburg: il geografo Carl Ritter (cofondatore della geografia scientifica moderna) e Dorothea Erxleben, prima donna laureata in medicina in Germania nel 1754!',
    ],
    galleryNotes: [
      {
        title: 'Le cattedrali prismatiche di Lyonel Feininger',
        detail:
          'Osservare come le geometrie cristalline delle chiese disegnate da Feininger riflettano direttamente i profili aguzzi dei tetti e dei campanili visti fuori dalla finestra.',
      },
      {
        title: 'Ombre estive lungo il canale nel Brühlpark',
        detail:
          'Il parco ottocentesco ai margini sud-occidentali della rocca offre panchine silenziose a cinque minuti dal centro.',
      },
    ],
    description: {
      presentation:
        'Accanto al fascino medievale del graticcio, Quedlinburg sorprende per una densa eredità letteraria, scientifica e avanguardistica racchiusa nel triangolo culturale ai piedi meridionali dello Schlossberg: la casa natale del poeta Klopstock, la Galleria Lyonel Feininger e l’ampio parco storico del Brühl.',
      historicalContext:
        'Nel Settecento la corte delle badesse e il colto ambiente borghese favorirono la nascita di figure decisive dell’Illuminismo tedesco come Friedrich Gottlieb Klopstock (1724–1803) e la dottoressa Dorothea Erxleben. Nel primo Novecento fu invece l’amicizia fra il pittore americano-tedesco Lyonel Feininger — docente del Bauhaus a Weimar e Dessau — e la famiglia quedlinburghese Klumpp a lasciare in città un patrimonio straordinario di grafica e pittura modernista, sfuggito miracolosamente alle confische del 1937 e alle traversie della DDR.',
      artAndArchitecture:
        'La Klopstockhaus, affacciata sulla graziosa piazzetta Schloßberg 12, si presenta come nobile dimora a graticcio con tetto a capanna ripido e interni espositivi dedicati alle prime edizioni letterarie e agli strumenti scientifici del Settecento. A poche decine di metri lungo la Finkenherd, il moderno padiglione vetrato della Lyonel-Feininger-Galerie espone a rotazione oli, disegni geometrici di navi e cattedrali gotiche e stampe del Bauhaus.',
      visitExperience:
        'Alternare la visita alle sale luminose della Galleria Feininger con una passeggiata rigenerante lungo i viali freschi del Brühlpark permette di scoprire il volto colto e novecentesco di Quedlinburg lontano dalla folla del Marktplatz.',
    },
    practical: {
      recommendedTime: '1,5 – 2 ore',
      locationAndAccess: 'Schloßberg 12 (Klopstockhaus) e Finkenherd 5a (Lyonel-Feininger-Galerie), Quedlinburg.',
      publicTransport: '12 minuti a piedi a sud-ovest del Marktplatz lungo il Finkenherd.',
      openingHoursNote: 'Entrambi i musei aperti generalmente martedì–domenica 10:00–17:00; Brühlpark sempre accessibile.',
      ticketsNote: 'Biglietti museali a pagamento (inclusi in parte nei pass combinati cittadini e culturali Sassonia-Anhalt).',
      officialSite: 'https://www.museum-feininger.de',
      accessibility: 'Lyonel-Feininger-Galerie e Brühlpark accessibili; Klopstockhaus parzialmente accessibile al piano terra.',
      tips: 'Alla Galleria Feininger chiedere alla biglietteria il calendario delle esposizioni temporanee di opere del Bauhaus e fotografi espressionisti conservati nell’archivio.',
    },
  },
  {
    id: 'quedlinburg-chiese-benedetto-biagio',
    cityId: 'quedlinburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Chiesa di San Benedetto (Marktkirche) e Chiesa di San Biagio',
    namePl: 'Marktkirche St. Benedikti und St. Blasii',
    zone: 'Schlossberg, Collegiata e Centro a Graticcio UNESCO',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico'],
    lat: 51.7892,
    lon: 11.1404,
    highlights: [
      {
        title: 'Marktkirche St. Benedikti e il Coro dei Mercanti',
        detail:
          'Grande chiesa a sala tardo-gotica proprio alle spalle del Municipio con coro alto di pietra arenaria, altare rinascimentale intagliato e monumentali epitaffi dei patrizi locali.',
      },
      {
        title: 'Chiesa Romanica di San Biagio (St. Blasii)',
        detail:
          'Suggestiva chiesa medievale fondata nell’XI secolo con torre romanica compatta, interni a volta barocchizzati nel 1715 e soffitto ligneo dipinto da maestranze locali.',
      },
      {
        title: 'Antico Cimitero e Vicoli di Blasiistraße',
        detail:
          'Scorcio intimo fra le mura della chiesa di San Biagio e le case a graticcio più antiche della vecchia parrocchia borghese.',
      },
    ],
    curiosities: [
      'Il grande organo della Marktkirche St. Benedikti risale alla bottega Röver (1889) e conserva timbri romantici potenti, utilizzati oggi per il prestigioso Festival Estivo Musicale di Quedlinburg.',
      'La Chiesa di San Biagio è stata sconsacrata nel 1998 per i costi di manutenzione ma perfettamente restaurata come sala per concerti acustici, mostre d’arte e matrimoni civili.',
    ],
    galleryNotes: [
      {
        title: 'Guglie gotiche di St. Benedikti sopra i tetti del Markt',
        detail:
          'Le due torri dissimili e il tetto altissimo della Marktkirche chiudono con forza il profilo occidentale della piazza del Municipio.',
      },
      {
        title: 'Interno a botte lignea di St. Blasii',
        detail:
          'Le tribune settecentesche in legno dipinto abbracciano su due ordini la sala luminosa.',
      },
    ],
    description: {
      presentation:
        'Oltre alla celeberrima Collegiata reale in cima alla rocca, la città borghese di Quedlinburg custodisce nel proprio tessuto medievale due edifici sacri essenziali per comprendere la storia urbana: la gotica Marktkirche St. Benedikti alle spalle del Municipio e la più raccolta St. Blasii sull’antico crocevia verso lo Schlossberg.',
      historicalContext:
        'Mentre St. Blasii (citata già all’inizio dell’XI secolo accanto alla primitiva corte regia ai piedi del castello) fu il primo polo parrocchiale della città bassa e conserva la base romanica della torre occidentale, la Marktkirche St. Benedikti nacque come tempio orgoglioso dei mercanti della città vecchia a ridosso del Marktplatz, ampliandosi fra il Duecento e il Quattrocento fino alla grande ristrutturazione barocca delle gallerie interne.',
      artAndArchitecture:
        'St. Benedikti sorprende all’esterno per le due torri occidentali romaniche sormontate da alte guglie gotiche asimmetriche e per il vasto tetto spiovente sopra la navata a sala tardo-gotica; all’interno brillano il magnifico altare ligneo manierista del 1595–1597, il pulpito intagliato con figure degli Evangelisti e decine di pietre tombali patrizie finemente scolpite. Poco distante nella Blasiistraße, St. Blasii offre invece uno spazio raccolto con doppie gallerie lignee settecentesche perfettamente acustiche.',
      visitExperience:
        'Entrare nella Marktkirche durante le prove d’organo estive o fermarsi all’ombra del sagrato silenzioso di St. Blasii permette di assaporare l’anima religiosa e civica delle antiche gilde mercantili sassoni.',
    },
    practical: {
      recommendedTime: '45 min – 1 ora',
      locationAndAccess: 'Marktkirchhof 10 (St. Benedikti) e Blasiistraße 27 (St. Blasii), Quedlinburg.',
      publicTransport: 'A 2 minuti a piedi dal Marktplatz.',
      openingHoursNote: 'St. Benedikti aperta generalmente maggio–ottobre lunedì–sabato 10:00–17:00, domenica pomeriggio; St. Blasii aperta in occasione di mostre ed eventi.',
      ticketsNote: 'Ingresso gratuito alla Marktkirche (offerta gradita); salita o concerti a pagamento.',
      officialSite: 'https://www.kirchequedlinburg.de',
      accessibility: 'Accesso agevole al piano delle navate tramite ingressi principali.',
      tips: 'Controllare la locandina estiva dello «Quedlinburger Musiksommer» affissa all’ingresso della Marktkirche: quasi ogni settimana si tengono concerti d’organo o corali serali a prezzi contenuti.',
    },
  },
  {
    id: 'sassonia-anhalt-wernigerode',
    cityId: 'quedlinburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Wernigerode: Municipio Fiabesco a Graticcio e Centro Storico',
    namePl: 'Wernigerode: Rathaus, Marktplatz und Kleinstes Haus',
    zone: 'Münzenberg, Cultura e Wernigerode sull’Harz',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.8346,
    lon: 10.7850,
    highlights: [
      {
        title: 'Municipio Storico a Graticcio (1492–1544)',
        detail:
          'Icona dell’intera regione dell’Harz con le due celebri torrette ottagonali in ardesia, la scala esterna coperta e trentatré figure lignee scolpite tra le finestre.',
      },
      {
        title: 'Kleinstes Haus (La Casa più Piccola)',
        detail:
          'Minuscola abitazione del 1792 larga appena 2,95 metri e alta 4,2 metri alla gronda nella Kochstraße 43, visitabile all’interno con mobilio settecentesco originale.',
      },
      {
        title: 'Schiefe Haus (La Casa Pendente) e Krummelsches Haus',
        detail:
          'Straordinarie architetture a graticcio tra cui l’antico mulino inclinato sul canale della Klintgasse e la facciata intagliata a rilievi policromi nella Breite Straße.',
      },
    ],
    curiosities: [
      'Il Municipio di Wernigerode nacque originariamente nel Duecento come «Casa da ballo e teatro» (Spelhus) dei conti locali prima di essere donato alla città nel 1427 e rivestito di sculture cinquecentesche di giullari, santi e dame.',
      'Nellaminuscola Kleinstes Haus vissero fino al 1976 intere famiglie numerose (in un’epoca vi abitarono contemporaneamente un operaio, la moglie e sette figli in appena due stanzette!).',
    ],
    galleryNotes: [
      {
        title: 'Il Rathaus e la Fontana Benefattrice (Wohltäterbrunnen)',
        detail:
          'Inquadrare l’intera facciata a due guglie del Municipio dietro la fontana neogotica in ghisa al centro della Marktplatz.',
      },
      {
        title: 'Rilievi lignei sulla Krummelsches Haus',
        detail:
          'La facciata del 1674 in Breite Straße 72 è interamente ricoperta da pannelli di quercia intagliati con allegorie dei continenti, frutti e figure mitologiche.',
      },
    ],
    description: {
      presentation:
        'A soli venti chilometri a ovest di Quedlinburg, «la città colorata sull’Harz» offre uno dei centri a graticcio più allegri e scenografici della Germania: attorno alla Marktplatz sfilano case intagliate del Cinque-Seicento vegliate dal celebre Municipio a due torrette aguzze.',
      historicalContext:
        'Sorta nel XII secolo come borgo di boscaioli e minatori alla confluenza delle valli verso il Brocken sotto la signoria dei conti di Wernigerode (poi Stolberg-Wernigerode), la cittadina scampò miracolosamente ai bombardamenti della Seconda guerra mondiale conservando quasi intatti interi isolati tra Marktstraße, Breite Straße e Kochstraße. La costruzione della ferrovia turistica dell’Harz a fine Ottocento la trasformò inoltre nella più celebre porta d’accesso alle foreste e ai sentieri montani del nord tedesco.',
      artAndArchitecture:
        'Il capolavoro civico è l’Altes Rathaus, poggiato su un piano terreno in pietra di cava su cui si innalza il telaio ligneo tardo-gotico del 1492–1498 completato dalle due snelle guglie d’ardesia e dalla loggia d’ingresso rinascimentale. A breve distanza lungo la Breite Straße brillano le sculture lignee della Krummelsches Haus e la Gadenstedtsches Haus (1582), mentre nelle viuzze adiacenti spiccano la Casa Pendente (Schiefe Haus) e l’incredibile Kleinstes Haus nella Kochstraße 43.',
      visitExperience:
        'Passeggiare dalla Marktplatz lungo la Breite Straße fino alla Kochstraße mentre in lontananza risuona il fischio dei treni a vapore diretti al Monte Brocken regala un’atmosfera fiabesca unica tra architettura urbana e montagna.',
    },
    practical: {
      recommendedTime: '2,5 – 3 ore',
      locationAndAccess: 'Marktplatz 1, Breite Straße e Kochstraße 43, centro pedonale di Wernigerode.',
      publicTransport: 'Treni regionali diretti da Quedlinburg/Halberstadt (25 min) o da Goslar/Hannover fino a Wernigerode Hbf (8 min a piedi dal Markt).',
      openingHoursNote: 'Centro sempre aperto; Kleinstes Haus e Schiefe Haus aperti generalmente martedì–domenica 10:00–17:00.',
      ticketsNote: 'Centro gratuito; piccolo biglietto d’ingresso per la Kleinstes Haus e il Museo Civico (Harzmuseum).',
      officialSite: 'https://www.wernigerode-tourismus.de',
      accessibility: 'Centro quasi interamente pianeggiante e pedonale; scale interne molto strette nelle casette storiche.',
      tips: 'Provare la gita alla pasticceria vicino al Marktplatz oppure combinare la passeggiata con l’escursione in treno a vapore dal piazzale della stazione HSB.',
    },
  },
  {
    id: 'wernigerode-castello-treno-harz',
    cityId: 'quedlinburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Castello di Wernigerode e Ferrovia a Vapore dell’Harz (HSB)',
    namePl: 'Schloss Wernigerode und Harzer Schmalspurbahnen',
    zone: 'Münzenberg, Cultura e Wernigerode sull’Harz',
    type: 'castello',
    stars: 1,
    categories: ['storico', 'ambientale', 'artistico'],
    lat: 51.8304,
    lon: 10.7949,
    highlights: [
      {
        title: 'Saloni Neogotici e Cortile Interno del Castello',
        detail:
          'Oltre quaranta ambienti d’apparato arredati tra storicismo ottocentesco e arte sacra, dalla Sala delle Feste alla Cappella neogotica progettata da Karl Frühling.',
      },
      {
        title: 'Ferrovia Storica a Scartamento Ridotto (Harzer Schmalspurbahnen)',
        detail:
          'Oltre 140 chilometri di binari nei boschi su cui sbuffano ogni giorno autentiche locomotive a vapore d’epoca tra Wernigerode, Drei Annen Hohne, Quedlinburg e la vetta del Monte Brocken.',
      },
      {
        title: 'Terrazze Panoramiche sull’Harz',
        detail:
          'Dal bastione settentrionale di Agniberg si domina l’intero mosaico dei tetti rossi di Wernigerode e, nei giorni limpidi, la sagoma del Brocken.',
      },
    ],
    curiosities: [
      'Il Castello fu completamente trasformato fra il 1862 e il 1885 su impulso del conte Otto zu Stolberg-Wernigerode (vicecancelliere sotto Bismarck) per diventare la versione settentrionale del sogno romantico che nello stesso periodo ispirava Neuschwanstein in Baviera.',
      'Le officine a vapore di Wernigerode-Westerntor (visitabili in determinati giorni) eseguono ancora la manutenzione artigianale delle grandi locomotive mallet e 1’E1’ costruite fra il 1897 e il 1956.',
    ],
    galleryNotes: [
      {
        title: 'Torre dell’Angelo e cortile poligonale del Castello',
        detail:
          'Le torrette coniche di ardesia e gli archi di pietra arenaria rossastra compongono una silhouette romantica vista già dalla città bassa.',
      },
      {
        title: 'Locomotiva a vapore alla partenza da Wernigerode',
        detail:
          'Nuvole bianche di vapore avvolgono il binario storico accanto alla stazione principale mentre il capotreno dà il segnale con la paletta.',
      },
    ],
    description: {
      presentation:
        'Sullo sperone verde dell’Agniberg, cinquanta metri sopra il borgo di Wernigerode, troneggia uno dei più suggestivi castelli romantici della Germania settentrionale, abbinato all’indimenticabile esperienza delle ferrovie storiche a vapore a scartamento ridotto dell’Harz.',
      historicalContext:
        'Sorta nel XII secolo come fortezza medievale a controllo della strada imperiale tra pianura e monti Harz e trasformata nel tardo Seicento in residenza barocca, la rocca assunse il profilo attuale nella seconda metà dell’Ottocento come capolavoro dello storicismo romantico della Germania del nord. Proprio ai suoi piedi, a partire dal 1887–1899, venne tracciata la spettacolare rete ferroviaria metrica della Brockenbahn e della Harzquerbahn per portare passeggeri, legname e minerali attraverso gole e abetaie fino alla vetta del Brocken.',
      artAndArchitecture:
        'Varcato il ponte levatoio e il portale fortificato si accede al pittoresco cortile cinquecentesco su cui si affacciano gallerie lignee e torri scalari, prima di visitare i saloni interni (Sala delle Feste, Sala dei Principi, camere della contessa, sala da pranzo e cappella neo-gotica) riccamente decorati con intagli, vetrate e collezioni d’arte dal XVI al XIX secolo. Ai piedi del colle, la stazione HSB permette di salire a bordo delle carrozze storiche con piattaforma esterna aperta trainate da potenti locomotive a vapore.',
      visitExperience:
        'Combinare la salita mattutina alle sale e ai giardini terrazzati del Castello con un pomeriggio sulle carrozze d’epoca della Brockenbahn tra abeti e vapore rimane uno dei momenti più memorabili di qualsiasi viaggio nella Germania centrale.',
    },
    practical: {
      recommendedTime: '2,5 – 3,5 ore (di più con tratta in treno sul Brocken)',
      locationAndAccess: 'Am Schloss 1 (Castello) e Bahnhofsplatz 1 (Stazione HSB), Wernigerode.',
      publicTransport: 'Dal Marktplatz o dalla stazione ferroviaria salgono al Castello i trenini navetta su gomma (Schlossbahn / Bimmelbahn) ogni 20–30 min o 25 min a piedi nel bosco.',
      openingHoursNote: 'Castello aperto tutti i giorni maggio–ottobre 10:00–18:00 (novembre–aprile chiuso lunedì, 10:00–17:00); treni a vapore attivi tutto l’anno con più corse giornaliere.',
      ticketsNote: 'Biglietto d’ingresso al Castello a pagamento; biglietti ferroviari HSB acquistabili in stazione o a bordo (tratta per il Brocken più cara rispetto ai tratti intermedi).',
      officialSite: 'https://www.schloss-wernigerode.de',
      accessibility: 'Navetta stradale fino all’ingresso del Castello; cortile e primo circuito parzialmente accessibili; treni HSB dotati di carrozze per sedie a rotelle su alcune corse.',
      tips: 'Chi non vuole salire fino in cima al Brocken (spesso avvolto nella nebbia) può prendere la locomotiva a vapore da Wernigerode fino alla stazione boschiva di Drei Annen Hohne o Schierke spendendo molto meno.',
    },
  },
  {
    id: 'naumburg-duomo',
    cityId: 'naumburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Duomo di Naumburg UNESCO: Uta, Coro Occidentale e Lettner',
    namePl: 'Naumburger Dom St. Peter und St. Paul',
    zone: 'Domviertel, Duomo UNESCO e Mura Antiche',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    unesco: {
      officialName: 'Naumburg Cathedral',
      year: 2018,
      criterion: '(i)(ii)',
    },
    lat: 51.1546,
    lon: 11.8037,
    highlights: [
      {
        title: 'Le Dodici Statue dei Fondatori nel Coro Occidentale',
        detail:
          'Capolavoro assoluto del Maestro di Naumburg (1250 ca.): figure a grandezza naturale scolpite in pietra calcarea dipinta tra cui il margravio Ekkehard II e la celebre Uta di Ballenstedt, che stringe il mantello contro il volto con grazia immortale.',
      },
      {
        title: 'Tramezzo Occidentale (Westlettner) con la Passione',
        detail:
          'Rilievi in pietra di drammaticità teatrale (Ultima Cena, Bacio di Giuda, Lavanda dei piedi) che culminano nel portale di accesso con Cristo crocifisso collocato ad altezza d’uomo fra Maria e Giovanni.',
      },
      {
        title: 'Cripta Romanica a Tre Navate e Giardino del Maestro',
        detail:
          'La sezione più antica del Duomo (1170 ca.) sotto il coro orientale, affiancata dal chiostro tardoromanico-gotico e dal giardino botanico con le piante scolpite sui capitelli dal Maestro di Naumburg.',
      },
      {
        title: 'Cappella della Maddalena e Tesoro del Duomo (Domschatzgewölbe)',
        detail:
          'Sale voltate attorno al chiostro con codici liturgici, paramenti sacri, sculture lignee medievali e l’accesso all’antica cappella battesimale.',
      },
    ],
    curiosities: [
      'Umberto Eco definì Uta di Naumburg la donna della storia dell’arte con cui avrebbe voluto passare una cena romantica; la sua effigie ispirò persino Walt Disney per il volto severo ed elegante della Regina Cattiva in «Biancaneve» (1937).',
      'Nessuna delle dodici figure del coro occidentale appartiene a santi o profeti: sono tutti nobili benefattori laici vissuti duecento anni prima, raffigurati nel pieno della vita mondana con spade, scudi, mantelli foderati e gioielli.',
    ],
    galleryNotes: [
      {
        title: 'Coppia di Ekkehard e Uta sulla parete nord del coro',
        detail:
          'La policromia originale ancora leggibile su labbra, occhi e bordure dorate dona a Uta una presenza viva quasi ipnotica.',
      },
      {
        title: 'Capitelli naturalistici di vite, edera e quercia',
        detail:
          'Sul tramezzo e nei portali il Maestro di Naumburg abbandonò le foglie stilizzate romaniche per copiare direttamente la flora spontanea della valle della Saale.',
      },
    ],
    description: {
      presentation:
        'Dichiarato Patrimonio Mondiale UNESCO nel 2018, il Duomo dei Santi Pietro e Paolo rappresenta uno dei monumenti decisivi del Medioevo europeo: nel momento esatto di passaggio tra romanico e gotico, l’officina del cosiddetto Maestro di Naumburg vi scolpì ritratti umani di intensità psicologica senza precedenti dopo l’Antichità.',
      historicalContext:
        'Trasferita nel 1028 la sede episcopale da Zeitz per difendere i confini orientali dell’Impero sotto la protezione dei margravi Ekkehardingi, la cattedrale fu completamente ricostruita a partire dal 1210 circa in monumentali forme tardo-romaniche con quattro torri angolari. Attorno al 1245–1255, dopo un apprendistato nei cantieri gotici francesi di Reims, Amiens e Noyon, un anonimo scultore-architetto passato alla storia come il «Maestro di Naumburg» aggiunse il nuovo coro occidentale esagonale e l’annesso tramezzo (Lettner) per celebrare gli undici fondatori laici sepolti nel tempio.',
      artAndArchitecture:
        'La cattedrale presenta un impianto bicefalo a doppio coro, tipico della grande tradizione imperiale renana e sassone: a est si stende il coro tardoromanico (con sottostante cripta tripartita del 1170 e coro alto rialzato sopra il secondo tramezzo), mentre a ovest si entra attraverso il Westlettner dove le scene della Passione sono scolpite in altorilievo vibrante sopra i volti popolani degli apostoli e dei soldati. Oltre la porta sorretta da un Crocifisso struggente, il coro occidentale allinea lungo le semicolonne le celebri statue di Ekkehard e Uta, Hermann e Reglindis (dal celebre sorriso enigmatico), Wilhelm, Thimo, Syzzo e Gerburg, coronate da vetrate gotiche e moderne firmate da Neo Rauch.',
      visitExperience:
        'Dedicare tempo sia al coro occidentale (ascoltando la guida audio che analizza ogni gesto delle mani e piega dei mantelli) sia alla quiete del chiostro, della cripta romanica e del giardino delle erbe botaniche scolpite svela l’incredibile ricchezza di tutto il complesso vescovile.',
    },
    practical: {
      recommendedTime: '1,5 – 2,5 ore',
      locationAndAccess: 'Domplatz 16/17, cuore del Domviertel di Naumburg (Saale).',
      publicTransport: 'Dalla stazione Naumburg (Saale) Hbf 18 minuti a piedi in salita leggera oppure 6 minuti con lo storico tram «Wilde Zicke» fino a Vogelwiese / Curt-Becker-Platz (poi 4 min a piedi).',
      openingHoursNote: 'Aperto tutti i giorni: marzo–ottobre lunedì–sabato 9:00–18:00, domenica 11:00–18:00; novembre–febbraio 10:00–16:00 (domenica 11:00–16:00).',
      ticketsNote: 'Biglietto d’ingresso a pagamento (audioguida multilingue inclusa); riduzioni con WelterbeCard e biglietti combinati cittadini.',
      officialSite: 'https://www.naumburger-dom.de',
      accessibility: 'Navata principale, Westlettner, coro occidentale e chiostro accessibili tramite rampe; cripta tramite scale.',
      tips: 'Chiedere al banco d’ingresso il biglietto combinato con il vicino Domschatzgewölbe e i giardini del capitolo; evitare l’ora di punta delle visite scolastiche tra le 10:30 e le 12:30.',
    },
  },
  {
    id: 'naumburg-marktplatz-san-venceslao',
    cityId: 'naumburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Marktplatz, Municipio e Chiesa di San Venceslao (Organo di Bach)',
    namePl: 'Marktplatz, Rathaus und Stadtkirche St. Wenzel',
    zone: 'Marktplatz, Nietzsche e Vigneti Saale-Unstrut',
    type: 'chiesa',
    stars: 2,
    categories: ['storico', 'artistico', 'religioso'],
    lat: 51.1522,
    lon: 11.8098,
    highlights: [
      {
        title: 'Organo Monumentale di Zacharias Hildebrandt (1746)',
        detail:
          'Uno dei massimi organi barocchi esistenti al mondo: progettato con 53 registri da Zacharias Hildebrandt sotto la consulenza diretta di Johann Sebastian Bach, che lo esaminò e suonò nel settembre 1746.',
      },
      {
        title: 'Torre Panoramica di San Venceslao (72 metri)',
        detail:
          'Oltre duecento gradini salgono fino all’antica abitazione del guardiano civico della torre (Türmerwohnung) con vista a 360 gradi sui tetti rossi, sulle torri del Duomo e sulle colline della Saale.',
      },
      {
        title: 'Municipio Rinascimentale e Case Mercantili sul Markt',
        detail:
          'Imponente edificio civico dal grande timpano a volute rinascimentali del 1517–1528 attorno a una delle piazze mercantili più ampie della Germania centrale.',
      },
      {
        title: 'Dipinti di Lucas Cranach il Vecchio in San Venceslao',
        detail:
          'La chiesa parrocchiale civica custodisce preziose tele riformate della bottega di Cranach tra cui il dipinto «Lasciate che i piccoli vengano a me».',
      },
    ],
    curiosities: [
      'Il rapporto tra Zacharias Hildebrandt e Johann Sebastian Bach fu talmente stretto che Bach non si limitò a collaudare l’organo di San Venceslao nel 1746 insieme a Gottfried Silbermann, ma scelse proprio il figlio di Naumburg come esecutore ideale del suo ultimo ideale sonoro per il repertorio organistico.',
      'Sul campanile di San Venceslao un custode abitò stabilmente fino al XX secolo per vigilare sugli incendi nella città borghese e dare i segnali delle fiere.',
    ],
    galleryNotes: [
      {
        title: 'Prospetto d’oro e legno scolpito dell’Organo Hildebrandt',
        detail:
          'La grandiosa cassa barocca bianca e dorata domina la parete occidentale sopra le gallerie dipinte di blu e oro della chiesa a sala.',
      },
      {
        title: 'Palazzi sul Marktplatz al tramonto',
        detail:
          'Le facciate seicentesche-settecentesche con alti tetti mansardati a tre ordini di abbaini (ex magazzini fieristici) incorniciano la fontana di San Venceslao.',
      },
    ],
    description: {
      presentation:
        'A soli cinque minuti a piedi dal quartiere vescovile del Duomo, il grandioso Marktplatz rappresenta il polo laico e borghese di Naumburg: un’ampia piazza rettangolare bordata da ricche case fieristiche e dominata dal Municipio rinascimentale e dalla chiesa civica di San Venceslao, tempio sacro alla musica di Johann Sebastian Bach.',
      historicalContext:
        'Fin dal 1514 Naumburg godeva del privilegio imperiale della fiera annuale di San Pietro e Paolo (Petri-Pauli-Messe), rivaleggiando a lungo con Lipsia e attirando mercanti da tutta l’Europa centrale. Le grandi case intorno al Marktplatz furono modificate con altissimi tetti a più ordini di abbaini proprio per stivare tessuti e merci pregiate, mentre nella propria chiesa civica i consigli municipali investirono somme ingenti per dotarsi di opere di Cranach e, tra il 1743 e il 1746, del grandioso organo di Zacharias Hildebrandt.',
      artAndArchitecture:
        'La Stadtkirche St. Wenzel, eretta fra il 1417 e il 1523 in forma di grandiosa Hallenkirche tardo-gotica a tre navate di uguale altezza, fu profondamente rinnovata all’interno in fastoso stile barocco settecentesco con doppie tribune lignee e soffitto stellato celeste; oltre alla straordinaria cassa dell’organo Hildebrandt (restaurato con fedeltà filologica nel 1993–2000), l’altare ospita opere di Lucas Cranach il Vecchio e il fonte battesimale in bronzo. Sulla piazza spicca l’imponente Rathaus rinascimentale del 1517–1528 con splendidi frontoni a gradoni e scalette curve.',
      visitExperience:
        'Pianificare la visita sul Marktplatz in concomitanza con i brevi concerti d’organo di mezzogiorno (generalmente da maggio a ottobre, attorno alle 12:00) permette di ascoltare dal vivo l’unico grande organo autenticamente concepito secondo le indicazioni sonore di Bach, prima di salire sulla torre panoramica per ammirare l’intera valle.',
    },
    practical: {
      recommendedTime: '1 – 1,5 ore',
      locationAndAccess: 'Markt 1 e Topfmarkt 10 (St. Wenzel), centro storico di Naumburg.',
      publicTransport: '5 minuti a piedi a est del Duomo lungo la Steinweg; fermata tram «Wilde Zicke» a Jägerplatz/Salztor.',
      openingHoursNote: 'St. Wenzel aperta generalmente maggio–ottobre lunedì–sabato 10:00–17:00, domenica 12:00–16:00 (inverno orari ridotti o chiave tramite ufficio parrocchiale/turistico); concerti d’organo brevi spesso mercoledì e sabato a mezzogiorno.',
      ticketsNote: 'Marktplatz gratuito; contributo d’ingresso modesto per la chiesa (concerti e salita sulla torre a pagamento separato).',
      officialSite: 'https://www.hildebrandt-orgel.de',
      accessibility: 'Piazza e navata della chiesa accessibili; salita alla torre solo tramite circa 220 scalini ripidi.',
      tips: 'Provare uno dei caffè all’aperto sul Marktplatz davanti al Municipio e verificare all’ufficio turistico (Markt 6) gli orari esatti delle audizioni all’organo Hildebrandt.',
    },
  },
  {
    id: 'naumburg-casa-nietzsche',
    cityId: 'naumburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Casa di Friedrich Nietzsche e Centro di Documentazione',
    namePl: 'Nietzsche-Haus und Nietzsche-Dokumentationszentrum',
    zone: 'Marktplatz, Nietzsche e Vigneti Saale-Unstrut',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 51.1498,
    lon: 11.8129,
    highlights: [
      {
        title: 'Le Stanze Originali della Famiglia Nietzsche',
        detail:
          'Al civico 18 di Weingarten la madre Franziska Nietzsche abitò dal 1858 al 1897: qui il giovane Friedrich crebbe, compose le prime poesie e partiture, e qui tornò poi accudito dalla madre dal 1890 al 1897 dopo il crollo psichico di Torino.',
      },
      {
        title: 'Centro di Documentazione Moderno',
        detail:
          'Edificio contemporaneo adiacente inaugurato nel 2010 dedicato alla recezione filosofica di Nietzsche, con prime edizioni, manoscritti e biblioteca di ricerca internazionale.',
      },
      {
        title: 'Giardino Tranquillo sul Pendio di Weingarten',
        detail:
          'Piccolo giardino domestico affacciato sulle antiche vigne urbane dove il filosofo passeggiava negli ultimi anni lucidi e durante i soggiorni naumburghesi.',
      },
    ],
    curiosities: [
      'A differenza della vicina Villa Silberblick di Weimar (dove la sorella Elisabeth Förster-Nietzsche manipolò gli archivi del filosofo), la casa di Naumburg racconta con equilibrio filologico gli anni formativi di Nietzsche alla vicina scuola d’élite di Schulpforta e la cura quotidiana della madre Franziska.',
      'Nel giardino della casa si conserva ancora la memoria del «veranda-studio» da cui il filosofo malato osservava la vita cittadina di Naumburg negli anni Novanta dell’Ottocento prima del trasferimento a Weimar.',
    ],
    galleryNotes: [
      {
        title: 'Facciata raccolta della Nietzsche-Haus al Weingarten 18',
        detail:
          'La sobria abitazione borghese ottocentesca conserva intatta l’atmosfera della provincia prussiana-sassone in cui crebbe il filosofo.',
      },
      {
        title: 'Prime edizioni di «Così parlò Zarathustra»',
        detail:
          'Le teche espositive mostrano lettere autografe alla madre e spartiti musicali composti dallo stesso Nietzsche.',
      },
    ],
    description: {
      presentation:
        'Immediatamente fuori dalle antiche mura meridionali, nella quieta via chiamata Weingarten, sorge la dimora familiare in cui Friedrich Nietzsche trascorse quasi tutta la propria giovinezza scolastica e dove fece ritorno negli anni Novanta dell’Ottocento dopo la crisi di Torino.',
      historicalContext:
        'Trasferitasi a Naumburg nel 1850 alla morte del pastore Karl Ludwig Nietzsche (nel villaggio di Röcken presso Lützen), la vedova Franziska acquistò nel 1858 la casa di Weingarten 18 affinché il figlio potesse studiare nel prestigioso ginnasio del Domgymnasium e poi nella celebre scuola umanistica di Schulpforta (a soli 5 km a ovest della città). Fra il 1890 e la morte della madre nel 1897, Naumburg accolse nuovamente il filosofo ormai infermo, prima che la sorella lo trasferisse al Nietzsche-Archiv di Weimar.',
      artAndArchitecture:
        'Il complesso museale unisce la sobria casa tardo-ottocentesca a due piani con veranda lignea sul giardino — dove si visitano gli ambienti familiari, la camera e il salotto ottocentesco — al lineare edificio in pietra e vetro del Centro di Documentazione progettato dallo studio KBN. Pannelli biografici rigorosi, lettere alla famiglia, strumenti musicali e prime edizioni illustrano non solo l’itinerario intellettuale di Nietzsche, ma anche il peso ambiguo della successiva manipolazione ideologica.',
      visitExperience:
        'La visita silenziosa tra la casa materna e il moderno centro studi offre un contrappunto intimo e profondo all’imponenza medievale del Duomo e al dinamismo musicale di San Venceslao.',
    },
    practical: {
      recommendedTime: '45 min – 1 ora',
      locationAndAccess: 'Weingarten 18, 4 minuti a piedi a sud del Marktplatz subito fuori dal viale delle mura.',
      publicTransport: 'Fermata tram «Wilde Zicke» più vicina al Salztor / Theaterplatz (3 min a piedi).',
      openingHoursNote: 'Aperto generalmente martedì–domenica 10:00–17:00 (novembre–marzo spesso 13:00–17:00; lunedì chiuso).',
      ticketsNote: 'Biglietto d’ingresso modesto; sconti con WelterbeCard e biglietti museali di Naumburg.',
      officialSite: 'https://www.nietzsche-haus.de',
      accessibility: 'Il Centro di Documentazione moderno è pienamente accessibile; nella casa storica presente qualche soglia d’epoca.',
      tips: 'Chiedere alla biglietteria la mappa con i luoghi della gioventù di Nietzsche a Naumburg e nella vicina abbazia-liceo di Schulpforta.',
    },
  },
  {
    id: 'naumburg-domviertel-chiesa-maurizio',
    cityId: 'naumburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Domviertel, Curie dei Canonici e Chiesa di San Maurizio',
    namePl: 'Domviertel / Kuriengebäude / St. Moritzkirche',
    zone: 'Domviertel, Duomo UNESCO e Mura Antiche',
    type: 'quartiere',
    stars: 1,
    categories: ['storico', 'religioso'],
    lat: 51.1558,
    lon: 11.8018,
    highlights: [
      {
        title: 'Curie dei Canonici e Palazzi Vescovili sulla Domplatz',
        detail:
          'Corona di nobili residenze cinque-settecentesche con portali stemmati, giardini cintati e l’antica Dompropstei che separavano giuridicamente la cittadella vescovile dalla città borghese.',
      },
      {
        title: 'Chiesa Abbaziale di San Maurizio (Moritzkirche)',
        detail:
          'Antichissima chiesa romanico-gotica sul bordo nord-occidentale della cittadella vescovile, con portale romanico scolpito e raccolta scultura lignea dedicata a san Maurizio.',
      },
      {
        title: 'Kleine e Große Dechanei e l’Ägidienkurie',
        detail:
          'Edifici storici attorno all’antico cimitero del capitolo, tra cui la cappella medievale dell’Ägidienkurie oggi restaurata.',
      },
    ],
    curiosities: [
      'Per oltre cinquecento anni Naumburg ebbe due amministrazioni legali, due cinte murarie interne e due tribunali distinti: il quartiere immunitario della «Domfreiheit» retto dal capitolo cattedrale e la «Ratsstadt» governata dal Municipio sul Marktplatz.',
      'Proprio nella curia della Domfreiheit si conservano ancora tracce delle porte fortificate («Domtore») che venivano chiuse ogni sera per isolare il quartiere del clero dai mercanti.',
    ],
    galleryNotes: [
      {
        title: 'Prospettiva curva della Domplatz verso le quattro torri del Duomo',
        detail:
          'I palazzi barocchi giallo ocra e le mura medievali dell’Ägidienkapelle guidano lo sguardo verso il prospetto occidentale del Duomo.',
      },
      {
        title: 'Silenzio della Moritzplatz fuori dai percorsi affollati',
        detail:
          'Piazza erbosa circondata da vecchi tigli ai margini occidentali dell’antico convento agostiniano di San Maurizio.',
      },
    ],
    description: {
      presentation:
        'Tutto attorno al Duomo di Naumburg si conserva intatta l’antica «Domfreiheit» (la cittadella ecclesiastica libera): una città dentro la città fatta di curie dei canonici, archi in pietra, vicoli silenziosi e l’antica chiesa conventuale di San Maurizio.',
      historicalContext:
        'Quando nel 1028 i vescovi si stabilirono sulla collina occidentale, ricevettero dall’imperatore e dal papa un’immunità territoriale che separava fisicamente con porte e mura il quartiere del capitolo dalla città mercantile. Anche dopo la Riforma protestante del Cinquecento il capitolo continuò a esistere come istituzione luterana aristocratica fino al XIX secolo, rinnovando in eleganti forme rinascimentali e barocche le proprie residenze curiali attorno alla Domplatz.',
      artAndArchitecture:
        'Camminando dalla Domplatz verso la Domstraße e la Moritzplatz si susseguono la Dompropstei (sede del prevosto), l’antica Scuola del Duomo, l’Ägidienkurie con cappella medievale integrata e i giardini chiusi da alti muri di calcare conchiglifero della Saale. Poco più a ovest, nella valle che scende verso il fiume, la chiesa di San Maurizio conserva l’antica navata monastica di origini romaniche con ristrutturazione tardogotica.',
      visitExperience:
        'Dedicare mezz’ora prima o dopo il Duomo a esplorare a piedi la Domplatz e la Moritzplatz permette di capire l’organizzazione urbanistica bicefala di Naumburg e di godere gli scorci più quieti sulle quattro torri della cattedrale.',
    },
    practical: {
      recommendedTime: '45 min – 1 ora',
      locationAndAccess: 'Domplatz, Domstraße e Moritzplatz, Naumburg.',
      publicTransport: 'Immediatamente attorno al Duomo di Naumburg.',
      openingHoursNote: 'Quartiere sempre accessibile; Moritzkirche aperta per funzioni e visite su richiesta/orari estivi.',
      ticketsNote: 'Passeggiata gratuita.',
      officialSite: 'https://www.naumburg.de',
      accessibility: 'Piazze e vie del Domviertel generalmente pianeggianti con lastricato curato.',
      tips: 'Attraversare l’antico passaggio ad arco accanto alla Domplatz verso i giardini a terrazze del capitolo per scoprire il lato nascosto delle absidi del Duomo.',
    },
  },
  {
    id: 'naumburg-marientor-tram-storico',
    cityId: 'naumburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Porta di Santa Maria (Marientor), Mura Medievali e Tram «Wilde Zicke»',
    namePl: 'Marientor / Stadtbefestigung / Naumburger Straßenbahn',
    zone: 'Domviertel, Duomo UNESCO e Mura Antiche',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 51.1552,
    lon: 11.8126,
    highlights: [
      {
        title: 'Marientor: Unica Porta Fortificata Superstite',
        detail:
          'Complesso difensivo tardomedievale (XV secolo) perfettamente conservato completo di antemurale, cortile-trappola per gli assalitori (Zwinger), feritoie e cammino di ronda coperto.',
      },
      {
        title: 'Storico Tram «Wilde Zicke» (Linea 4)',
        detail:
          'Una delle linee tranviarie più piccole, antiche e affascinanti d’Europa: vetture storiche gialle e crema degli anni Cinquanta-Settanta attraversano i viali delle mura tra stazione e centro.',
      },
      {
        title: 'Anello Verde delle Mura (Promenade / Bürgergarten)',
        detail:
          'Lungo viale alberato lungo il fossato delle antiche fortificazioni cittadine, punteggiato da torri cilindriche medievali.',
      },
    ],
    curiosities: [
      'Il soprannome affettuoso «Wilde Zicke» («capra selvatica») risale al 1892, quando il primissimo tram a vapore cittadino sferragliava e sbuffava su e giù per la salita dalla stazione ferroviaria spaventando i cavalli locali.',
      'Il Marientor è uno dei pochissimi esempi in Germania centrale ad aver mantenuto intatto il sistema completo a doppia porta («Torzwinger») in cui gli assalitori che sfondavano il primo arco restavano intrappolati sotto il fuoco dall’alto prima della seconda porta.',
    ],
    galleryNotes: [
      {
        title: 'Cammino di ronda e cortile interno del Marientor',
        detail:
          'Dalla galleria superiore lignea si osserva l’intera ingegneria difensiva tardomedievale e i tetti del centro.',
      },
      {
        title: 'Vettura storica del tram sotto gli alberi di Marienmauer',
        detail:
          'Il tram storico giallo-crema fermo davanti alle torri medievali sembra uscito da una cartolina di inizio Novecento.',
      },
    ],
    description: {
      presentation:
        'Sul lato nord-orientale del centro storico di Naumburg le antiche fortificazioni medievali incontrano una deliziosa tradizione novecentesca ancora viva: la maestosa porta fortificata del Marientor con il suo cammino di ronda percorribile e le vetture storiche del tram cittadino «Wilde Zicke».',
      historicalContext:
        'Per proteggere i ricchi mercanti delle fiere di Naumburg dagli assedi e dalle bande armate, nel XIV e XV secolo la città borghese fu cinta da una doppia cortina muraria con fossato e cinque porte monumentali. Mentre quattro porte furono abbattute nell’Ottocento per far posto ai viali della Promenade, il Marientor (1456) rimase integro per tutta la sua profondità difensiva. Dal 1892 i bastioni ospitano lungo il lato orientale i binari a scartamento metrico della minuscola rete tranviaria cittadina.',
      artAndArchitecture:
        'Il Marientor colpisce per il possente fronte esterno a torri cilindriche e beccatelli, superato il quale si entra nello stretto cortile murato dello Zwinger con il cammino di ronda ligneo a doppio ordine visitabile all’interno fino alla torretta di guardia superiore. Subito all’esterno scorre la linea unica della Naumburger Straßenbahn lunga appena 2,9 km, che utilizza convogli storici restaurati Gotha e LOWA a due assi di metà Novecento.',
      visitExperience:
        'Prendere la «Wilde Zicke» alla stazione ferroviaria fino alla fermata vicino al Marientor, salire sui camminamenti della porta medievale e poi passeggiare sotto i tigli della Marienmauer è il modo più caratteristico di entrare a Naumburg.',
    },
    practical: {
      recommendedTime: '45 min (più corsa in tram)',
      locationAndAccess: 'Marienstraße / Am Marientor, lato nord-est del centro di Naumburg.',
      publicTransport: 'Fermata Vogelwiese o Theaterplatz del tram linea 4 «Wilde Zicke» da Naumburg Hbf (corse ogni 30 minuti).',
      openingHoursNote: 'Marientor visitabile generalmente maggio–ottobre tutti i giorni (o martedì–domenica) 10:00–17:00; tram attivo tutto l’anno.',
      ticketsNote: 'Biglietto tram economico a bordo (tariffe speciali per eventi storici); modesto ingresso al cammino di ronda del Marientor.',
      officialSite: 'https://www.naumburger-strassenbahn.de',
      accessibility: 'Il viale delle mura è pianeggiante; il cammino di ronda del Marientor presenta scale medievali strette.',
      tips: 'Conservare il biglietto cartaceo timbrato sul tram d’epoca come piccolo ricordo storico e provare a sedersi sui sedili in legno delle vetture originali degli anni Cinquanta.',
    },
  },
  {
    id: 'naumburg-museo-hohe-lilie',
    cityId: 'naumburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Stadtmuseum «Hohe Lilie» e Chiesa di San Giorgio',
    namePl: 'Stadtmuseum Naumburg (Hohe Lilie) und St. Georgenkirche',
    zone: 'Marktplatz, Nietzsche e Vigneti Saale-Unstrut',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 51.1530,
    lon: 11.8114,
    highlights: [
      {
        title: 'Steinerne Haus «Hohe Lilie» (Casa del XIII secolo)',
        detail:
          'Uno degli edifici civili in pietra più antichi della Germania centrale: conserva murature romaniche, eleganti soffitti dipinti rinascimentali e sale dedicate alla storia fieristica e artigianale della città.',
      },
      {
        title: 'Plastico Storico della Naumburg Medievale',
        detail:
          'Ricostruzione dettagliata che mostra chiaramente la convivenza fra la città vescovile del Duomo e la città borghese delle fiere.',
      },
      {
        title: 'Memorie della Riforma e delle Guerre Napoleoniche',
        detail:
          'Documenti su Nikolaus von Amsdorf (primo vescovo luterano nominato da Lutero proprio a Naumburg nel 1542) e sulle campagne del 1806–1813 lungo la Saale.',
      },
    ],
    curiosities: [
      'Il 20 gennaio 1542 proprio a Naumburg Martin Lutero consacrò Nikolaus von Amsdorf come primo vescovo protestante nella storia dell’Impero tedesco, in un evento che fece discutere tutta l’Europa della Riforma.',
      'La corte interna della «Hohe Lilie» conserva una rarissima casa-torre medievale («Kemenate») risalente al Duecento che serviva ai patrizi sia come dimora sicura dagli incendi sia come caveau per le merci fieristiche.',
    ],
    galleryNotes: [
      {
        title: 'Portale e bifore della casa medievale in pietra',
        detail:
          'La facciata sulla Neugasse / Hohe Lilie mostra ancora le proporzioni nobili delle antiche dimore mercantili medievali.',
      },
      {
        title: 'Soffitti rinascimentali dipinti e reperti delle corporazioni',
        detail:
          'Boccali d’argento, insegne delle gilde e modelli navali della Saale documentano i cinque secoli d’oro della città.',
      },
    ],
    description: {
      presentation:
        'Nascosto in un vicolo a due passi dal Marktplatz, lo Stadtmuseum di Naumburg occupa la straordinaria «Hohe Lilie» («Giglio Alto»), una delle più antiche dimore signorili in pietra del XIII secolo rimaste intatte nella Germania centrale.',
      historicalContext:
        'Già citata attorno al 1250 come nobile residenza patrizia e osteria di rango per ambasciatori e vescovi di passaggio, la Hohe Lilie ospitò più volte delegazioni imperiali durante le grandi fiere estive di San Pietro e Paolo. Accanto al museo, l’area attorno alla vicina ex abbazia benedettina di San Giorgio sul margine occidentale rievoca i secoli in cui Naumburg fu crocevia religioso fra cattolicesimo imperiale e prima Riforma protestante di Lutero e Amsdorf.',
      artAndArchitecture:
        'La costruzione integra una torre abitativa romanico-gotica (Kemenate) in solida pietra concia con volte a botte medievali e un’ala abitativa ampliata nel Rinascimento con soffitti lignei policromi a travetti decorati, portali sagomati e scala a chiocciola in arenaria. Le sale espositive guidano attraverso la storia dell’urbanesimo bicefalo, l’epoca delle fiere, i vetri artistici, le porcellane e gli oggetti quotidiani dei secoli XVI–XIX.',
      visitExperience:
        'Una visita alla Hohe Lilie dopo il Duomo e San Venceslao permette di collegare tutti i fili della storia cittadina, ammirando da vicino com’erano costruite le case dei grandi mercanti medievali dentro le mura.',
    },
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Neugasse 9 («Hohe Lilie»), 2 minuti a piedi a est del Marktplatz di Naumburg.',
      publicTransport: 'A 5 minuti a piedi dalla fermata Markt/Theaterplatz del tram «Wilde Zicke».',
      openingHoursNote: 'Aperto martedì–domenica 10:00–17:00 (lunedì chiuso).',
      ticketsNote: 'Biglietto d’ingresso modesto o combinato con la Nietzsche-Haus e la WelterbeCard.',
      officialSite: 'https://www.museumnaumburg.de',
      accessibility: 'Piano terra e cortile medievale accessibili; piani superiori della casa-torre tramite scale storiche.',
      tips: 'Chiedere al personale di vedere il soffitto rinascimentale dipinto e il plastico comparativo tra Domviertel e Bürgerstadt nella prima sala.',
    },
  },
  {
    id: 'naumburg-freyburg-neuenburg-vigneti',
    cityId: 'naumburg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Castello di Neuenburg, Freyburg, Schulpforta e Vigneti Saale-Unstrut',
    namePl: 'Schloss Neuenburg / Freyburg (Unstrut) / Kloster Schulpforta',
    zone: 'Marktplatz, Nietzsche e Vigneti Saale-Unstrut',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'ambientale', 'artistico'],
    lat: 51.2096,
    lon: 11.7739,
    highlights: [
      {
        title: 'Doppia Cappella Romanica del Castello di Neuenburg',
        detail:
          'Sopra i vigneti di Freyburg sorge la gigantesca fortezza dei langravi di Turingia (1090 ca.), custode di una rarissima doppia cappella a due piani con stucchi e colonne romaniche preziose.',
      },
      {
        title: 'Vigneti Terrazzati, Enoteche e Cantine Rotkäppchen a Freyburg',
        detail:
          'Muretti a secco secolari, minuscole casette dei vignaioli in pietra (Weinbergshäuschen) e storiche cantine ottocentesche di spumante affacciate sull’Unstrut.',
      },
      {
        title: 'Ex Abbazia Cistercense di Schulpforta',
        detail:
          'Grandioso complesso medievale fondato nel 1137 fra Naumburg e Bad Kösen, trasformato dal 1543 nella leggendaria scuola d’élite in cui studiarono Friedrich Nietzsche, Klopstock, Fichte e Leopold von Ranke.',
      },
    ],
    curiosities: [
      'Saale-Unstrut è la più settentrionale delle regioni vinicole storiche tedesche di alta qualità (oltre il 51° parallelo): grazie al microclima riparato delle valli calcaree e ai muretti di pietra che accumulano calore, qui si coltiva la vite ininterrottamente da più di mille anni.',
      'Il Castello di Neuenburg era cinque volte più grande della celebre Wartburg sopra Eisenach e appartenne anch’esso alla famiglia di santa Elisabetta di Turingia.',
    ],
    galleryNotes: [
      {
        title: 'Vigne a terrazze sotto le torri di Neuenburg',
        detail:
          'Dalla sponda dell’Unstrut i filari geometrici risalgono i muretti bianchi in calcare fino alle grandi mura del castello.',
      },
      {
        title: 'Chiostro gotico e chiesa abbaziale di Schulpforta',
        detail:
          'L’imponente facciata in arenaria chiara dell’antica chiesa cistercense domina il recinto murato dell’antico collegio.',
      },
    ],
    description: {
      presentation:
        'A soli sette chilometri a nord e a ovest di Naumburg, la confluenza dei fiumi Saale e Unstrut regala uno dei paesaggi culturali più sorprendenti della Germania centrale: pendii scoscesi ricamati da vigne terrazzate su muretti a secco, l’imponente Castello di Neuenburg sopra Freyburg e la venerabile abbazia di Schulpforta.',
      historicalContext:
        'Già citati nei diplomi imperiali di Ottone III dell’anno 998, i vigneti lungo la Saale e l’Unstrut conobbero il proprio splendore nel Medioevo grazie ai monaci cistercensi di Schulpforta (1137) e ai potenti langravi di Turingia che edificarono attorno al 1090 la fortezza gemella della Wartburg sulle alture di Freyburg. Dopo la Riforma, il monastero di Schulpforta divenne la più celebre «Scuola dei Principi» della Sassonia formando generazioni di poeti, filosofi e storici fino all’Ottocento.',
      artAndArchitecture:
        'Il Castello di Neuenburg svetta sopra Freyburg con l’alto mastio romanico («Dicker Wilhelm») e soprattutto con la straordinaria Doppelkapelle del 1180–1220, collegata su due piani da un’apertura ottagonale e scolpita con capitelli di finezza cortese pari solo ai cantieri della cattedrale di Naumburg. A valle, Freyburg accoglie tra vecchie porte e le spettacolari volte ottocentesche della Rotkäppchen Sektkellerei (cantine con botti gigantesche scolpite in legno), mentre lungo la strada per Bad Kösen si apre il grandioso recinto murato cistercense di Schulpforta con chiesa gotica a tre navate, refettorio medievale e parco fluviale.',
      visitExperience:
        'Salire a piedi da Freyburg fra i filari caldi di sole (degustando un calice di Weißburgunder o Silvaner in una delle osterie di vigna «Straußwirtschaften») fino alle sale di Neuenburg, oppure pedalare lungo la ciclabile della Saale fino a Schulpforta, completa in modo memorabile il soggiorno a Naumburg.',
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Schloß 1 / Freyburg (Unstrut) a 8 km nord di Naumburg; Kloster Schulpforta a 5 km ovest verso Bad Kösen.',
      publicTransport: 'Treni regionali (Burgenlandbahn) ogni ora da Naumburg Hbf a Freyburg (Unstrut) in 9 minuti; per Schulpforta bus 800 o 20 min in bici lungo la ciclabile della Saale.',
      openingHoursNote: 'Castello di Neuenburg aperto aprile–ottobre martedì–domenica 10:00–18:00 (inverno week-end e festivi 10:00–16:00); parco e cortili di Schulpforta accessibili di giorno (chiesa su visita).',
      ticketsNote: 'Ingresso a pagamento per Castello di Neuenburg e tour delle cantine Rotkäppchen; passeggiata fra i vigneti gratuita.',
      officialSite: 'https://www.schloss-neuenburg.de',
      accessibility: 'Freyburg e corte di Schulpforta pianeggianti; salita al Castello di Neuenburg ripida a piedi (strada asfaltata per auto/taxi fino in cima).',
      tips: 'In estate o in settembre/ottobre (vendemmia) fermarsi a una delle caratteristiche «Straußwirtschaften» (fraschetta/osteria stagionale direttamente in vigna segnata da un ramo appeso) lungo il sentiero tra Naumburg-Roßbach e Freyburg.',
    },
  },

  // ================= TURINGIA =================
  {
    id: 'weimar-case-goethe-schiller',
    cityId: 'weimar',
    voivodeshipId: 'turingia',
    nameIt: 'Case di Goethe e Schiller (Weimar Classica UNESCO)',
    namePl: 'Goethes Wohnhaus / Schillerhaus (Klassisches Weimar)',
    zone: 'Weimar Classica, Biblioteca, Castello e Buchenwald',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Classical Weimar',
      year: 1998,
      criterion: '(iii)(vi)',
    },
    lat: 50.9774,
    lon: 11.3287,
    description: {
      presentation:
        'Nel cuore pedonale di Weimar si visitano, autentiche fin nei mobili, negli oggetti e nelle biblioteche personali, le due dimore borghesi in cui Johann Wolfgang von Goethe e Friedrich Schiller vissero gli anni più fecondi del Classicismo tedesco.',
      historicalContext:
        'Trasferitosi a Weimar nel 1775 su invito del giovane duca Carlo Augusto e stabilitosi dal 1782 fino alla morte nel 1832 nella casa sul Frauenplan, Goethe accolse qui il sodalizio intellettuale e fraterno con Schiller, giunto nel 1799 e spentosi nella propria casa sulla Esplanade nel 1805.',
      artAndArchitecture:
        'Nella spaziosa casa barocca color ocra sul Frauenplan sfilano lo scalone disegnato da Goethe stesso, la Sala di Giunone per la musica da camera, le collezioni mineralogiche, la piccola stanza spoglia di lavoro con lo scrittoio originale e il grande giardino retrostante; poco distante, la mansarda modesta della Schillerhaus conserva ancora la scrivania dove nacque «Guglielmo Tell».',
      visitExperience:
        'Entrare nella stanzetta silenziosa in cui Goethe dettò le ultime pagine del «Faust» e poi sedersi davanti al monumento congiunto dei due poeti sulla Theaterplatz trasmette una commozione rara.',
    },
    practical: {
      recommendedTime: '2 ore (entrambe le case)',
      locationAndAccess: 'Frauenplan 1 (Casa di Goethe) e Schillerstraße 12 (Casa di Schiller), 4 minuti a piedi l’una dall’altra.',
      publicTransport: 'Bus 1 dalla stazione centrale Weimar Bahnhof fino a Goetheplatz o 15 min a piedi attraverso il centro.',
      openingHoursNote: 'Aperte martedì–domenica 9:30–18:00 (inverno 16:00; lunedì chiuso).',
      ticketsNote: 'Biglietti separati o Weimar Card cumulativa (Klassik Stiftung Weimar).',
      officialSite: 'https://www.klassik-stiftung.de',
      accessibility: 'Il Museo Nazionale Goethe annesso è accessibile con ascensore; le stanze storiche superiori delle due case originali presentano scale d’epoca.',
      tips: 'Acquistare il biglietto d’ingresso alla Casa di Goethe con anticipo nei fine settimana estivi perché gli accessi alle stanze storiche sono contingentati.',
    },
  },
  {
    id: 'weimar-castello-parco-ilm',
    cityId: 'weimar',
    voivodeshipId: 'turingia',
    nameIt: 'Castello di Weimar e Parco lungo l’Ilm UNESCO',
    namePl: 'Stadtschloss Weimar / Park an der Ilm & Goethes Gartenhaus',
    zone: 'Weimar Classica, Biblioteca, Castello e Buchenwald',
    type: 'castello',
    stars: 1,
    categories: ['artistico', 'ambientale', 'storico'],
    unesco: {
      officialName: 'Classical Weimar',
      year: 1998,
      criterion: '(iii)(vi)',
    },
    lat: 50.9798,
    lon: 11.3324,
    description: {
      presentation:
        'Il lungo giardino inglese progettato dallo stesso Goethe lungo le sponde sinuose del fiume Ilm unisce il maestoso Castello Ducale (ricostruito su criteri neoclassici dopo l’incendio del 1774) alla raccolta casetta con giardino in cui il poeta amò ritirarsi.',
      historicalContext:
        'Dopo il rogo della vecchia rocca, Goethe supervisionò personalmente dal 1789 i lavori del nuovo Stadtschloss insieme ai maestri del classicismo, creando intanto fra i prati lungo il fiume un parco libero senza recinzioni ispirato a Wörlitz.',
      artAndArchitecture:
        'Il Castello (in fase di importante ristrutturazione pluriennale in varie ali, con riaperture parziali espositive) affianca la verde passeggiata del Park an der Ilm punteggiata dalla Casa Romana neoclassica e dal modesto villino bianco Goethes Gartenhaus incorniciato da rose rampicanti sul pendio orientale.',
      visitExperience:
        'Una camminata mattutina sotto i grandi frassini e faggi lungo l’Ilm fino alla casetta nel giardino di Goethe — spesso animata solo dal fruscio del fiume — rivela il volto più sereno di Weimar.',
    },
    practical: {
      recommendedTime: '1,5 – 2 ore',
      locationAndAccess: 'Burgplatz 4 e Corona-Schröter-Weg / Park an der Ilm.',
      publicTransport: 'A 5 minuti a piedi dalla Marktplatz verso est.',
      openingHoursNote: 'Park an der Ilm sempre accessibile giorno e notte; Goethes Gartenhaus martedì–domenica 9:30–18:00 (inverno 16:00).',
      ticketsNote: 'Parco gratuito; ingresso a pagamento dentro Goethes Gartenhaus.',
      officialSite: 'https://www.klassik-stiftung.de',
      accessibility: 'Viali del Parco sull’Ilm ampi, lisci e totalmente accessibili.',
      tips: 'Proseguire per il viale del parco fino al monumentale ponte sull’Ilm e visitare la vicina Casa di Franz Liszt (Liszt-Haus) all’angolo sud del parco.',
    },
  },
  {
    id: 'weimar-biblioteca-anna-amalia',
    cityId: 'weimar',
    voivodeshipId: 'turingia',
    nameIt: 'Biblioteca della Duchessa Anna Amalia UNESCO',
    namePl: 'Herzogin Anna Amalia Bibliothek (Rokokosaal)',
    zone: 'Weimar Classica, Biblioteca, Castello e Buchenwald',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Classical Weimar',
      year: 1998,
      criterion: '(iii)(vi)',
    },
    lat: 50.9788,
    lon: 11.3321,
    description: {
      presentation:
        'Sede della più celebre sala bibliotecaria rococò della Germania — salvata da un tragico incendio nel 2004 e restituita al mondo con straordinaria maestria — custode di oltre un milione di volumi inclusi i fondi originali di Goethe, Schiller e della corte weimariana.',
      historicalContext:
        'Fondata nel 1691 e trasformata dalla colta reggente Anna Amalia nel 1766 in biblioteca di ricerca aperta a studiosi e scrittori, fu diretta per trentacinque anni proprio da Johann Wolfgang von Goethe.',
      artAndArchitecture:
        'La luminosa Rokokosaal ovale si sviluppa su tre ordini di ballatoi bianchi e dorati sostenuti da colonne dipinte e coronati da busti in marmo e dal grande soffitto allegorico; i visitatori vi accedono con apposite sovrascarpe morbide per proteggere l’intarsio pavimentale.',
      visitExperience:
        'Ammirare le scaffalature bianche che salgono in verticale fra ritratti settecenteschi e volumi antichi rilegati in pergamena è un’esperienza estetica di rara purezza.',
    },
    practical: {
      recommendedTime: '45 min',
      locationAndAccess: 'Platz der Demokratie 1, lato orientale del centro di Weimar.',
      publicTransport: 'A 5 minuti a piedi dal Markt o lungo il Park an der Ilm.',
      openingHoursNote: 'Aperta martedì–domenica 9:30–18:00 (inverno 16:00); ingresso strettamente regolato a fasce orarie.',
      ticketsNote: 'Biglietto a pagamento; PRENOTAZIONE ONLINE OBBLIGATORIA con largo anticipo per la sala rococò (pochissimi posti giornalieri in loco).',
      officialSite: 'https://www.klassik-stiftung.de',
      accessibility: 'Ascensore per persone con mobilità ridotta disponibile su richiesta previa prenotazione.',
      tips: 'Prenotare la fascia oraria per la Rokokosaal settimane prima del viaggio sul sito della Klassik Stiftung Weimar: è l’attrazione più contingentata della città.',
    },
  },
  {
    id: 'weimar-buchenwald-bauhaus',
    cityId: 'weimar',
    voivodeshipId: 'turingia',
    nameIt: 'Bauhaus di Weimar UNESCO e Memoriale di Buchenwald',
    namePl: 'Bauhaus-Museum Weimar / Gedenkstätte Buchenwald',
    zone: 'Weimar Classica, Biblioteca, Castello e Buchenwald',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Bauhaus and its Sites in Weimar (1996)',
      year: 1996,
      criterion: '(ii)(iv)(vi)',
    },
    lat: 50.9746,
    lon: 11.3292,
    description: {
      presentation:
        'Il paradosso tragico del Novecento tedesco si incarna a Weimar nel contrasto estremo tra l’utopia creativa della prima sede del Bauhaus (1919) nel centro e la collina boscata dell’Ettersberg, a otto chilometri dalla città, sede dal 1937 del campo di concentramento di Buchenwald.',
      historicalContext:
        'Nel 1919 Walter Gropius fondò a Weimar la scuola statale del Bauhaus nell’edificio Jugendstil disegnato da Henry van de Velde (oggi Bauhaus-Universität); diciotto anni dopo, sulle pendici dove un tempo Goethe passeggiava sotto la «Quercia di Goethe» — rimasta dentro il recinto del lager — il regime nazista costruì uno dei maggiori campi sul suolo tedesco.',
      artAndArchitecture:
        'In centro lo spettacolare cubo minimalista in cemento del nuovo Bauhaus Museum (2019) e la casa sperimentale Haus am Horn mostrano gli esordi della rivoluzione estetica; a Buchenwald restano invece il cancello con l’ironica scritta «Jedem das Seine» («A ciascuno il suo»), l’ampio spiazzo d’appello, le fondamenta delle baracche, il crematorio e grandi mostre storiche documentarie.',
      visitExperience:
        'Dedicare la mattina ai luoghi della nascita del Bauhaus e il pomeriggio in raccoglimento sulla collina di Buchenwald offre una comprensione lucida e profonda della storia moderna tedesca.',
    },
    practical: {
      recommendedTime: 'Mezza giornata (entrambi i poli)',
      locationAndAccess: 'Stéphane-Hessel-Platz 1 (Bauhaus Museum) e Geschwister-Scholl-Straße 8 (Bauhaus-Universität); Gedenkstätte Buchenwald a 8 km NW sull’Ettersberg.',
      publicTransport: 'Autobus urbano linea 6 ogni 30–60 minuti da Weimar Hauptbahnhof e Goetheplatz direttamente al Memoriale di Buchenwald (20 min).',
      openingHoursNote: 'Bauhaus Museum mercoledì–lunedì 9:30–18:00; Memoriale Buchenwald all’aperto dall’alba al tramonto, mostre interne martedì–domenica 10:00–18:00 (inverno 16:00).',
      ticketsNote: 'Memoriale di Buchenwald a ingresso completamente gratuito (audioguida a noleggio modico); Bauhaus Museum e Haus am Horn a pagamento.',
      officialSite: 'https://www.buchenwald.de',
      accessibility: 'Bauhaus Museum e aree principali del Memoriale di Buchenwald accessibili.',
      tips: 'A Buchenwald visitare anche l’imponente monumento commemorativo sul versante sud della collina rivolto verso la valle di Weimar e la Turingia.',
    },
  },
  {
    id: 'erfurt-kramerbrucke-duomo',
    cityId: 'erfurt-eisenach',
    voivodeshipId: 'turingia',
    nameIt: 'Erfurt: Krämerbrücke, Complesso del Duomo e Sinagoga UNESCO',
    namePl: 'Erfurt: Krämerbrücke / Mariendom & Severikirche / Alte Synagoge',
    zone: 'Erfurt, Castello della Wartburg, Hainich e Rennsteig',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico', 'religioso'],
    lat: 50.9788,
    lon: 11.0306,
    description: {
      presentation:
        'Capitale della Turingia e gioiello medievale scampato alle distruzioni della guerra, Erfurt sorprende con l’eccezionale Krämerbrücke — il più lungo ponte abitato da case continue in Europa — e con la scenografica gradinata dei settanta gradini verso il Duomo e San Severo.',
      historicalContext:
        'Ricca tappa commerciale sulla Via Regia grazie al monopolio del guado blu pastello (Waid), Erfurt custodisce l’università in cui studiò e si fece monaco Martin Lutero e un eccezionale patrimonio ebraico medievale iscritto all’UNESCO nel 2023 attorno alla Vecchia Sinagoga dell’XI secolo.',
      artAndArchitecture:
        'Lungo i centoventi metri del Krämerbrücke (1325) trentadue case a graticcio si serrano su entrambi i lati ospitando cioccolaterie, burattinai e ceramisti sopra i due rami del Gera; sulla Domplatz troneggiano fianco a fianco il Duomo di Santa Maria (con la celebre campana medievale «Gloriosa») e la chiesa a cinque navate di San Severo.',
      visitExperience:
        'Prima si attraversa il ponte senza quasi accorgersi di essere sull’acqua, poi ci si affaccia dal piccolo giardino retrostante sulla corrente del fiume tra i giardini delle case sospese — un incanto assoluto.',
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Krämerbrücke, Domplatz e Waagegasse 8 (Alte Synagoge), Erfurt.',
      publicTransport: 'Erfurt Hauptbahnhof è il principale snodo ICE della Germania centrale (a soli 10 min a piedi o 3 fermate di tram dal centro storico).',
      openingHoursNote: 'Ponte e piazze sempre accessibili; Duomo tutti i giorni 9:00–17:00/18:00; Alte Synagoge martedì–domenica 10:00–18:00.',
      ticketsNote: 'Accesso libero al ponte e alle chiese; ingresso a pagamento per il museo dell’Alte Synagoge e salita alla torre.',
      officialSite: 'https://www.erfurt-tourismus.de',
      accessibility: 'Il centro di Erfurt, la piazza e il Krämerbrücke sono completamente pianeggianti e accessibili; settanta gradini (con strada laterale alternativa più dolce) salgono alla collina del Duomo.',
      tips: 'Proseguire dietro al Krämerbrücke fino al vicolo Kreuzgasse/Mühlengarten per ammirare la fiancata del ponte medievale costruita ad archi sull’acqua.',
    },
  },
  {
    id: 'eisenach-wartburg',
    cityId: 'erfurt-eisenach',
    voivodeshipId: 'turingia',
    nameIt: 'Castello della Wartburg sopra Eisenach UNESCO',
    namePl: 'Wartburg bei Eisenach',
    zone: 'Erfurt, Castello della Wartburg, Hainich e Rennsteig',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico', 'religioso'],
    unesco: {
      officialName: 'Wartburg Castle',
      year: 1999,
      criterion: '(iii)(vi)',
    },
    lat: 50.9661,
    lon: 10.3064,
    description: {
      presentation:
        'Arroccato su uno sperone roccioso boscato sopra Eisenach, il Castello della Wartburg condensa mille anni di storia spirituale, letteraria e politica della nazione tedesca ed è uno dei massimi complessi castellani del Paese.',
      historicalContext:
        'Fondato attorno al 1067, ospitò nel Duecento il leggendario certame dei Minnesänger (immortalato da Richard Wagner nel «Tannhäuser») e santa Elisabetta di Turingia; nel 1521–1522 vi si nascose Martin Lutero sotto il falso nome di Junker Jörg traducendo il Nuovo Testamento in tedesco in sole undici settimane e forgiando così la lingua tedesca unificata.',
      artAndArchitecture:
        'Nel cortile interno sfilano il magnifico Palas romanico con portici ad arco e sale affrescate da Moritz von Schwind (inclusa la Sala dei Cantori e la Sala delle Feste), il camminamento coperto a graticcio del Medioevo e la spoglia stanza lignea di studio di Lutero nella casa del balivo.',
      visitExperience:
        'Salire a piedi attraverso il sentiero boschivo di santa Elisabetta da Eisenach (città natale anche di Johann Sebastian Bach) fino alle mura merlate affacciate sull’oceano verde della Selva di Turingia lascia un ricordo indelebile.',
    },
    practical: {
      recommendedTime: '2,5 – 3 ore',
      locationAndAccess: 'Auf der Wartburg 1, sopra Eisenach (Turingia occidentale).',
      publicTransport: 'Treni regionali/ICE da Erfurt (30 min) fino a Eisenach Bahnhof, poi bus navetta 3 o 13 direttamente fino al parcheggio sotto il castello (oppure 35 min a piedi nel bosco).',
      openingHoursNote: 'Cortili aperti tutti i giorni; visite guidate del Palas e della Stanza di Lutero 9:00–17:00 (inverno 9:30–15:30).',
      ticketsNote: 'Accesso ai cortili esterni gratuito; biglietto a pagamento per il percorso interno al Palas e alla Lutherstube.',
      officialSite: 'https://www.wartburg.de',
      accessibility: 'Il bus navetta evita la salita nel bosco; all’interno dell’antico Palas medievale sono presenti scale storiche.',
      tips: 'Giù in città abbinare la visita della Wartburg alla Bachhaus su Frauenplan, dove si tengono ogni giorno brevi concerti dal vivo su strumenti barocchi originali.',
    },
  },
  {
    id: 'turingia-hainich-parco',
    cityId: 'erfurt-eisenach',
    voivodeshipId: 'turingia',
    nameIt: 'Parco Nazionale di Hainich (Faggete UNESCO e Passerella sulle Chiome)',
    namePl: 'Nationalpark Hainich / Baumkronenpfad',
    zone: 'Erfurt, Castello della Wartburg, Hainich e Rennsteig',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale'],
    unesco: {
      officialName: 'Ancient and Primeval Beech Forests (Hainich)',
      year: 2011,
      criterion: '(ix)',
      transnational: 'Componente delle faggete vetuste europee UNESCO',
    },
    lat: 51.0785,
    lon: 10.4535,
    description: {
      presentation:
        'La più vasta foresta continua di latifoglie decidue di tutta la Germania, preservata come «foresta vergine al centro del Paese» grazie al suo passato militare chiuso per decenni fino al 1990.',
      historicalContext:
        'Utilizzato come zona militare interdetta prima dal 1935 e poi fino al ritiro sovietico degli anni Novanta, il bosco del Hainich rimase immune da tagli commerciali intensivi trasformandosi nel 1997 in Parco Nazionale e nel 2011 in sito naturale UNESCO.',
      artAndArchitecture:
        'Tra faggi imponenti, frassini, tigli e orchidee spontanee protette (oltre al gatto selvatico europeo) si snoda presso la Thiemsburg lo spettacolare Baumkronenpfad: un ponte sospeso in legno e acciaio lungo cinquecentoquaranta metri a ventiquattro-quarantaquattro metri da terra direttamente fra le chiome superiori degli alberi.',
      visitExperience:
        'Camminare all’altezza delle cime dei faggi osservando i nidi, le cortecce e la volta verde continua sotto il sole estivo o nei colori d’oro dell’autunno è un’esperienza adatta a ogni età.',
    },
    practical: {
      recommendedTime: '2,5 – 3 ore',
      locationAndAccess: 'Centro Nationalparkzentrum Thiemsburg presso Bad Langensalza (a metà strada fra Eisenach e Erfurt).',
      publicTransport: 'Bus regionale da Eisenach o Bad Langensalza (Nationalparkbus linea 150) direttamente fino alla fermata Thiemsburg.',
      openingHoursNote: 'Sentieri nel bosco sempre aperti; Passerella sulle Chiome (Baumkronenpfad) aperta tutti i giorni 10:00–18:00/19:00 (inverno 16:00).',
      ticketsNote: 'Sentieri a terra gratuiti; biglietto a pagamento per il Baumkronenpfad.',
      officialSite: 'https://www.nationalpark-hainich.de',
      accessibility: 'Il Baumkronenpfad è completamente attrezzato con ascensore e passerella senza barriere fino alla piattaforma sulla torre panoramica.',
      tips: 'La fine di aprile (fioritura bianca a tappeto dell’aglio orsino e degli anemoni sotto gli alberi ancora spogli) e ottobre (foliage) sono i momenti più spettacolari.',
    },
  },
  {
    id: 'turingia-selva-rennsteig',
    cityId: 'erfurt-eisenach',
    voivodeshipId: 'turingia',
    nameIt: 'Selva di Turingia e Sentiero Storico del Rennsteig',
    namePl: 'Thüringer Wald / Rennsteig & Oberhof',
    zone: 'Erfurt, Castello della Wartburg, Hainich e Rennsteig',
    type: 'natura',
    stars: 1,
    categories: ['ambientale', 'storico'],
    lat: 50.7030,
    lon: 10.7280,
    description: {
      presentation:
        'Il «cuore verde della Germania»: una lunga dorsale boscosa e fresca che attraversa la Turingia per quasi centosettanta chilometri lungo il più antico e celebre sentiero di cresta tedesco, il Rennsteig.',
      historicalContext:
        'Documentato già dal 1330 come sentiero di confine e di scambio tra principi, corrieri e viandanti (riconoscibile dalle centinaia di antichi cippi confinari in pietra incisi con stemmi storici), il Rennsteig unisce Hörschel vicino a Eisenach fino a Blankenstein sulla Saale.',
      artAndArchitecture:
        'Lungo il crinale montuoso fra foreste di abeti e radure fiorite spiccano le gole umide della Drachenschlucht («Gola del Drago») proprio ai piedi di Eisenach — dove il sentiero passa su passerelle larghe meno di settanta centimetri fra pareti ricoperte di muschio verde — fino ai passi sportivi di Oberhof e alla vetta del Großer Beerberg.',
      visitExperience:
        'Anche una breve passeggiata di un paio d’ore nella spettacolare Drachenschlucht presso Eisenach o lungo un tratto di cresta presso Oberhof permette di cogliere tutta la magia verde della Turingia.',
    },
    practical: {
      recommendedTime: '2 – 4 ore',
      locationAndAccess: 'Ingresso nord a Eisenach / Drachenschlucht oppure stazione centrale di crinale a Oberhof / Schmücke.',
      publicTransport: 'Per la Drachenschlucht bus urbano linea 3 da Eisenach fino a Mariental (a due passi dall’ingresso della gola); treni regionali e bus verso Oberhof.',
      openingHoursNote: 'Accessibile tutto l’anno (in inverno piste da sci di fondo sul Rennsteig).',
      ticketsNote: 'Ingresso completamente gratuito.',
      officialSite: 'https://www.thueringer-wald.com',
      accessibility: 'Tratti di cresta larghi attorno a Oberhof percorribili facilmente; la stretta Drachenschlucht presenta passerelle strette e radici.',
      tips: 'Combinare la Drachenschlucht con la salita all’altopiano di Hohe Sonne sul Rennsteig per chiudere un anello escursionistico facile fino alla Wartburg.',
    },
  },

  // ================= SAARLAND =================
  {
    id: 'volklingen-ferriera',
    cityId: 'saarbrucken',
    voivodeshipId: 'saarland',
    nameIt: 'Ferriera Storica di Völklingen UNESCO',
    namePl: 'Weltkulturerbe Völklinger Hütte',
    zone: 'Völklingen UNESCO, Saarbrücken e Saarschleife',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Völklingen Ironworks',
      year: 1994,
      criterion: '(ii)(iv)',
    },
    lat: 49.2478,
    lon: 6.8435,
    description: {
      presentation:
        'Il primo monumento della storia industriale mondiale iscritto dall’UNESCO come patrimonio dell’umanità: un’immensa cattedrale d’acciaio intatta di sei altiforni, soffianti monumentali e passerelle aeree rimasta esattamente com’era allo spegnimento del 1986.',
      historicalContext:
        'Fondata nel 1873 lungo la Saar e sviluppata dai fratelli Röchling nel cuore minerario europeo al confine francese, la Völklinger Hütte impiegò fino a diciassettemila operai (e migliaia di lavoratori coatti durante la guerra) producendo acciaio per tutto il Novecento prima di chiudere nel 1986.',
      artAndArchitecture:
        'Su un percorso segnalato di oltre sei chilometri si entra nell’immensa sala delle soffianti a gas con macchinari lucenti grandi come palazzi, si attraversa la sala del sinteraggio e si sale fino alla piattaforma panoramica a 27 metri sulla bocca degli altiforni e a 45 metri sulla torre di carica del carbone, animata oggi anche da mostre d’arte contemporanea e street art.',
      visitExperience:
        'Camminare in totale sicurezza con casco protettivo (fornito all’ingresso) tra tubature monumentali arrugginite e giardini spontanei nel vicino «Paradiso» ecologico riconquistato dalla natura è un’esperienza visiva stupefacente.',
    },
    practical: {
      recommendedTime: '2,5 – 3 ore',
      locationAndAccess: 'Rathausstraße 75–79, Völklingen (10 km a ovest di Saarbrücken).',
      publicTransport: 'Treni regionali ogni 20–30 min da Saarbrücken Hbf (9 min) o da Treviri fino a Völklingen Bahnhof (proprio di fronte all’ingresso).',
      openingHoursNote: 'Aperta tutti i giorni 10:00–18:00/19:00.',
      ticketsNote: 'Biglietto d’ingresso a pagamento (compreso l’elmetto protettivo obbligatorio in alcune zone aeree).',
      officialSite: 'https://www.voelklinger-huette.org',
      accessibility: 'La sala delle soffianti e gran parte del percorso museale inferiore sono accessibili; le rampe alte degli altiforni hanno scale metalliche.',
      tips: 'Indossare scarpe chiuse comode e consultare il calendario delle grandi biennali d’arte o festival estivi ospitati negli ex capannoni.',
    },
  },
  {
    id: 'saarbrucken-ludwigskirche-castello',
    cityId: 'saarbrucken',
    voivodeshipId: 'saarland',
    nameIt: 'Saarbrücken: Ludwigskirche e Castello sulla Saar',
    namePl: 'Saarbrücken: Ludwigskirche / Saarbrücker Schloss',
    zone: 'Völklingen UNESCO, Saarbrücken e Saarschleife',
    type: 'chiesa',
    stars: 1,
    categories: ['artistico', 'religioso', 'storico'],
    lat: 49.2323,
    lon: 6.9873,
    description: {
      presentation:
        'Il volto luminoso, barocco e franco-tedesco del capoluogo del Saarland si concentra intorno alla spettacolare Ludwigsplatz disegnata nel Settecento da Friedrich Joachim Stengel e al vicino Castello ricostruito sopra la Saar.',
      historicalContext:
        'Sotto il principe illuminato Guglielmo Enrico di Nassau-Saarbrücken l’architetto Stengel trasformò intorno al 1762 la città in una perla unitaria del tardo barocco europeo, poi ricostruita con grande cura dai danni bellici nel dopoguerra.',
      artAndArchitecture:
        'Al centro della piazza rettangolare incorniciata da palazzi omogenei bianchi dai tetti mansardati in ardesia spicca la Ludwigskirche a croce greca con linee candide, stucchi dorati interni e organo storico; sul colle accanto, sopra la casamatta medievale sotterranea, l’architetto Gottfried Böhm ha integrato il nuovo padiglione centrale vetrato del Castello di Saarbrücken.',
      visitExperience:
        'Passeggiare dalla piazza barocca silenziosa di Alt-Saarbrücken oltre il ponte vecchio Alte Brücke fino al vivace St. Johanner Markt con i suoi bistrot d’impronta francese rivela subito il carattere conviviale di confine della città.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Ludwigsplatz 12, Schlossplatz 16 e St. Johanner Markt, Saarbrücken.',
      publicTransport: 'Saarbrücken Hbf servita da ICE/TGV da Francoforte, Mannheim e Parigi Est (1h50) e treni da Treviri; 12 min a piedi dal centro.',
      openingHoursNote: 'Ludwigskirche e St. Johanner Markt aperti tutto l’anno (chiesa in genere mar–dom 11:00–17:00); Museo storico del Castello mar–dom.',
      ticketsNote: 'Piazze e Ludwigskirche gratuite; ingresso a pagamento per il museo sotterraneo e le casematte del Castello.',
      officialSite: 'https://www.visit.saarland',
      accessibility: 'Piazze e centro storico pianeggianti e accessibili.',
      tips: 'Provare nei bistrot del St. Johanner Markt l’incontro gastronomico franco-tedesco fra tarte flambée, pasticceria lorenese e birre artigianali della Saar.',
    },
  },
  {
    id: 'mettlach-saarschleife',
    cityId: 'saarbrucken',
    voivodeshipId: 'saarland',
    nameIt: 'Ansa della Saarschleife e Passerella Cloef a Mettlach',
    namePl: 'Saarschleife & Baumwipfelpfad Saarschleife (Mettlach-Orscholz)',
    zone: 'Völklingen UNESCO, Saarbrücken e Saarschleife',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    lat: 49.5008,
    lon: 6.5446,
    description: {
      presentation:
        'Il simbolo paesaggistico del Saarland e una delle vedute fluviali più spettacolari di tutta la Germania: una curva a ferro di cavallo di quasi trecentosessanta gradi scavata dal fiume Saar fra ripidi pendii ammantati di faggi e querce.',
      historicalContext:
        'Celebrata da sovrani prussiani e viaggiatori romantici fin dall’Ottocento dal promontorio naturale del Cloef a 180 metri sopra le acque, l’ansa protegge sulla penisola boscata interna le rovine dell’antico convento e della chiesa di Montclair.',
      artAndArchitecture:
        'Dal 2016 il belvedere è stato arricchito dal grande Baumwipfelpfad Saarschleife: un percorso continuo in legno dolce senza gradini che sale tra le fronde degli alberi fino a una scenografica torre conica a spirale alta quarantadue metri direttamente sopra la punta della penisola.',
      visitExperience:
        'La veduta dalla sommità della torre in legno sull’ansa a U perfetta abbracciata dalle foreste boscose — soprattutto al mattino fra la foschia sul fiume o al tramonto — ripaga ampiamente il viaggio fino a questo angolo sud-occidentale.',
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Cloef-Atrium, Mühlenweg, Mettlach-Orscholz (sulle alture sopra Mettlach).',
      publicTransport: 'Treni regionali RE lungo la bella linea Saarbrücken–Treviri fino a Mettlach Bahnhof, poi bus locale R2/240 fino a Orscholz Cloef (o bella escursione in salita nel bosco di 45–60 min).',
      openingHoursNote: 'Belvedere inferiore Cloef sempre libero; Passerella sulle Chiome aperta tutto l’anno (aprile–ottobre 9:30–18:00/19:00, inverno 16:00).',
      ticketsNote: 'Accesso al belvedere naturale Cloef gratuito; biglietto a pagamento per il percorso sopraelevato sulle chiome e la torre.',
      officialSite: 'https://www.baumwipfelpfade.de/saarschleife',
      accessibility: 'Il percorso in legno fino alla cima della torre a spirale ha pendenza massima del 6% senza nessun gradino, completamente accessibile in sedia a rotelle o passeggino.',
      tips: 'Giù a valle a Mettlach si trova la storica sede centrale delle ceramiche Villeroy & Boch (fondata nell’antica abbazia benedettina) con museo ed outlet visitabili.',
    },
  },
];
