import { Place } from '../types/guide';

export const PLACES_NORTH: Place[] = [
  // ============================================================================
  // DANZICA & POMERANIA
  // ============================================================================
  {
    id: 'gdn-dlugi-targ',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Via Lunga (Ulica Długa) e Mercato Lungo (Długi Targ)',
    namePl: 'Ulica Długa i Długi Targ w Gdańsku',
    zone: 'Città Principale (Główne Miasto)',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 54.3485,
    lon: 18.6531,
    description: {
      presentation:
        'Cuore scenografico della Città Principale di Danzica, l’asse pedonale composto da Ulica Długa e dal suo sbocco monumentale sul Mercato Lungo (Długi Targ) costituisce la celebre Strada Reale, fiancheggiata da strette e altissime case patrizie anseatiche tra la Porta d’Oro e la Porta Verde.',
      historicalContext:
        'Dal XV al XVIII secolo i re polacchi in visita a Danzica entravano solennemente lungo questa arteria, sede delle dimore dei sindaci e dei mercanti più ricchi del porto del grano. Quasi interamente rasa al suolo nel marzo 1945, la Strada Reale fu ricostruita tra il 1949 e gli anni Sessanta restituendo le facciate storiche documentate prima della guerra.',
      artAndArchitecture:
        'A segnare l’orizzonte domina la slanciata torre del Municipio della Città Principale (Ratusz Głównego Miasta), coronata dalla statua dorata di re Sigismondo II Augusto alta oltre ottanta metri. Sul Długi Targ si fronteggiano la Fontana di Nettuno (1633) — simbolo del legame di Danzica con il mare — e la prestigiosa Corte di Artù (Dwór Artusa), antico luogo d’incontro della nobiltà mercantile con la monumentale stufa rinascimentale in maiolica alta oltre dieci metri. Al termine orientale, la Porta Verde si apre direttamente sui pontili della Motława.',
      visitExperience:
        'La visita esterna si arricchisce entrando nella Corte di Artù e nella Sala Rossa del Municipio, decorata dai dipinti manieristi fiamminghi di Izaak van den Blocke. A un isolato a nord merita una deviazione la raccolta Ulica Mariacka, celebre per le tipiche verande sopraelevate in pietra (przedproża) con doccioni scolpiti e botteghe d’ambra.'
    },
    practical: {
      recommendedTime: '2 ore (con interno Municipio e Corte di Artù)',
      locationAndAccess: 'Centro pedonale di Danzica, 15 minuti a piedi dalla stazione Gdańsk Główny.',
      publicTransport: 'Fermate tram Brama Wyżynna o Śródmieście SKM.',
      openingHoursNote: 'Asse pedonale sempre accessibile; Municipio e Corte di Artù chiudono di norma il lunedì (orari più estesi in estate). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Passeggiata esterna gratuita; biglietti per gli interni del Museo di Danzica (Municipio e Corte di Artù). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeumgdansk.pl',
      accessibility: 'Strada lastricata pianeggiante; gli interni storici del Municipio e della Corte di Artù presentano scale.',
      tips: 'Percorrere Ulica Mariacka nelle prime ore del mattino o alla sera per godere dei dettagli scultorei senza folla.'
    },
    nearbyPlaceIds: ['gdn-zuraw', 'gdn-santa-maria', 'gdn-solidarnosc']
  },
  {
    id: 'gdn-zuraw',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Lungofiume Motława e Antica Gru Portuale (Żuraw)',
    namePl: 'Długie Pobrzeże i Żuraw nad Motławą',
    zone: 'Città Principale e Lungofiume Motława',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 54.3506,
    lon: 18.6576,
    imageKey: 'gdansk-motlawa',
    imageCaption: 'La Gru medievale (Żuraw) e i palazzi mercantili affacciati sul fiume Motława a Danzica.',
    description: {
      presentation:
        'Lungo il braccio calmo del fiume Motława, la passeggiata di Długie Pobrzeże unisce le antiche porte d’acqua fortificate medievali alle facciate ricostruite dell’Isola dei Granai (Wyspa Spichrzów), culminando nell’inconfondibile profilo ligneo della Gru portuale (Żuraw), la maggiore gru portuale medievale conservata in Europa.',
      historicalContext:
        'Costruita nella forma attuale tra il 1442 e il 1444 dopo un incendio di una struttura trecentesca precedente, la Gru fungeva contemporaneamente da porta urbica fortificata, da montacarichi per botti, balle di merci e alberature navali e da difesa fluviale. Gravemente danneggiata dal fuoco nel 1945 nelle parti lignee, fu ricostruita negli anni Cinquanta sulle strutture murarie superstiti.',
      artAndArchitecture:
        'Due massicce torri semicilindriche in mattoni rossi serrano l’avancorpo sporgente in scure travi di legno che ospitava il meccanismo sollevatore: all’interno due grandi ruote calcatorie cave in legno venivano azionate dal peso di uomini che vi camminavano dentro come in un mulino, permettendo di issare pesi fino a due tonnellate a un’altezza di quasi trenta metri.',
      visitExperience:
        'Oggi la Gru è una delle sedi del Museo Marittimo Nazionale: dopo il recente restauro completo, le sale interne mostrano da vicino il meccanismo delle grandi ruote lignee e raccontano l’età d’oro della navigazione baltica. Sulla sponda opposta di Ołowianka si erge il grande complesso dei Granai Reali e della Filarmonica Baltica.'
    },
    practical: {
      recommendedTime: '1 ora (passeggiata + interno della Gru)',
      locationAndAccess: 'Ulica Szeroka 67/68 / Długie Pobrzeże, sul fiume Motława.',
      publicTransport: '15–20 minuti a piedi dalla stazione Gdańsk Główny.',
      openingHoursNote: 'Lungofiume sempre aperto; il museo interno della Gru osserva orari museali diurni con chiusura settimanale variabile fuori stagione. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Passeggiata esterna libera; biglietto d’ingresso per il Museo Marittimo all’interno della Gru. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://nmm.pl',
      accessibility: 'Il lungofiume è pianeggiante; l’accesso ai piani meccanici della Gru prevede scale ripide in legno.',
      tips: 'Attraversare il ponte levatoio pedonale verso l’isola di Ołowianka al tramonto per la veduta classica dello Żuraw riflesso nella Motława.'
    },
    nearbyPlaceIds: ['gdn-dlugi-targ', 'gdn-santa-maria', 'gdn-solidarnosc']
  },
  {
    id: 'gdn-santa-maria',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Basilica dell’Assunzione di Santa Maria a Danzica',
    namePl: 'Bazylika Mariacka w Gdańsku',
    zone: 'Città Principale (Główne Miasto)',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    lat: 54.3499,
    lon: 18.6533,
    description: {
      presentation:
        'Con i suoi 105 metri di lunghezza e le volte alte quasi trenta metri, la Basilica di Santa Maria di Danzica è la più grande chiesa gotica in mattoni del mondo, un monumento imponente che domina il profilo urbano della Pomerania.',
      historicalContext:
        'La costruzione dell’attuale chiesa a sala fu avviata nel 1343 e proseguì in più campagne costruttive fino al completamento della torre massiccia e delle volte a stella nel 1502. Nel XVI secolo divenne il principale tempio luterano della città, tornando al culto cattolico nel 1945 dopo i gravi danni subiti dalle coperture durante la guerra.',
      artAndArchitecture:
        'All’esterno colpisce la mole austera dei contrafforti e dei frontoni a gradoni coronata dalla tozza torre occidentale di 78 metri. L’interno imbiancato, luminosissimo grazie alle alte vetrate gotiche ricostruite, stupisce per l’ampiezza unitaria delle tre navate di uguale altezza e le ventisei cappelle laterali. Vi si conservano capolavori straordinari: l’altare maggiore cinquecentesco, la Pietà gotica, una copia del celebre Giudizio Universale di Hans Memling (l’originale è al vicino Museo Nazionale di Danzica) e il grandioso Orologio Astronomico alto 14 metri costruito tra il 1464 e il 1470 da Hans Düringer.',
      visitExperience:
        'La visita interna permette di ammirare l’orologio astronomico (con movimento delle figure attorno a mezzogiorno) e, per chi affronta i circa 400 gradini della torre campanaria, di raggiungere la terrazza panoramica sommitale con vista a 360 gradi sul centro, sui cantieri navali e sul Baltico.'
    },
    practical: {
      recommendedTime: '1 ora (1,5 ore con la salita alla torre)',
      locationAndAccess: 'Ulica Podkramarska 5, subito a nord di Ulica Piwna e Ulica Mariacka.',
      publicTransport: 'Fermate tram Brama Wyżynna o Targ Drzewny.',
      openingHoursNote: 'Aperta quotidianamente alla visita turistica evitando le Messe domenicali e festive; la torre apre generalmente da primavera ad autunno e nei weekend invernali meteo permettendo. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso alla basilica può prevedere un biglietto/offerta simbolica; la salita sulla torre richiede un biglietto dedicato. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://bazylikamariacka.gdansk.pl',
      accessibility: 'Navata accessibile a livello; la torre richiede la salita a piedi di oltre 400 gradini stretti a chiocciola.',
      tips: 'Non perdere l’originale del trittico del Giudizio Universale di Hans Memling (catturato dai corsari di Danzica nel 1473) esposto nel vicino Museo Nazionale (ex convento francescano).'
    },
    nearbyPlaceIds: ['gdn-dlugi-targ', 'gdn-zuraw', 'gdn-oliwa']
  },
  {
    id: 'gdn-solidarnosc',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Cantieri Navali e Centro Europeo Solidarność (ECS)',
    namePl: 'Europejskie Centrum Solidarności i Stocznia Gdańska',
    zone: 'Cantieri Navali e Memoria del Novecento',
    type: 'museo',
    stars: 2,
    categories: ['storico'],
    lat: 54.3611,
    lon: 18.6497,
    description: {
      presentation:
        'Sullo spazio storico degli ex Cantieri Navali di Danzica, davanti allo storico Cancello n. 2 e alle tre alte croci d’acciaio del Monumento ai Lavoratori Caduti del 1970, sorge il Centro Europeo Solidarność, uno dei musei contemporanei più incisivi d’Europa sulla fine dei regimi comunisti.',
      historicalContext:
        'Nell’agosto 1980 gli operai dei Cantieri Navali Lenin guidati dall’elettricista Lech Wałęsa iniziarono uno sciopero che portò alla firma degli Accordi di Danzica e alla nascita di Solidarność, primo sindacato libero del blocco sovietico con quasi dieci milioni di aderenti prima della legge marziale del dicembre 1981 e delle elezioni semi-libere del giugno 1989.',
      artAndArchitecture:
        'L’edificio progettato dallo studio Fort di Danzica (2014) evoca nella sagoma inclinata e nel rivestimento in lastre d’acciaio Corten arrugginito lo scafo di una nave in costruzione sullo scalo. All’interno un vasto giardino d’inverno luminoso precede le sette sale della mostra permanente, ricche di documenti originali (tra cui le celebri tavole in legno dei 21 Postulati di sciopero iscritte dall’UNESCO nel Registro della Memoria del Mondo), automobili e mezzi della milizia e filmati d’archivio.',
      visitExperience:
        'Con l’eccellente audioguida inclusa (anche in italiano) si ripercorre passo per passo la storia del dissenso nell’Europa centro-orientale fino alle rivoluzioni pacifiche del 1989. Fuori dal museo si visitano la storica Sala BHP dove furono firmati gli Accordi d’Agosto e il viale tra le vecchie gru del cantiere navale.'
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Plac Solidarności 1, 10 minuti a piedi a nord-ovest della stazione Gdańsk Główny.',
      publicTransport: 'Fermate tram Plac Solidarności o Stocznia SKM.',
      openingHoursNote: 'Aperto quasi tutti i giorni (in genere chiuso il martedì fuori stagione estiva). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso per la mostra permanente (audioguida inclusa nel prezzo); accesso gratuito al piano terra e alla terrazza panoramica sul tetto in stagione. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://ecs.gda.pl',
      accessibility: 'Struttura moderna completamente accessibile con rampe e ascensori.',
      tips: 'Salire sulla terrazza panoramica all’ultimo piano dell’ECS per osservare dall’alto il paesaggio industriale delle gru navali e il profilo della città.'
    },
    nearbyPlaceIds: ['gdn-westerplatte', 'gdn-dlugi-targ', 'gdn-zuraw']
  },
  {
    id: 'gdn-westerplatte',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Penisola di Westerplatte',
    namePl: 'Westerplatte — Pole Bitwy i Pomnik Obrońców Wybrzeża',
    zone: 'Cantieri Navali e Memoria del Novecento',
    type: 'sito-storico',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 54.4075,
    lon: 18.6713,
    description: {
      presentation:
        'Lingua di sabbia e pini all’imbocco del canale portuale di Danzica nel Mar Baltico, Westerplatte è il luogo simbolico in cui alle ore 4:45 del 1° settembre 1939 i colpi della corazzata tedesca Schleswig-Holstein contro il deposito militare polacco diedero inizio alla Seconda guerra mondiale.',
      historicalContext:
        'In base agli accordi sulla Città Libera di Danzica, la Polonia manteneva dal 1926 un piccolo deposito militare di transito presidiato da circa 182–210 soldati al comando del maggiore Henryk Sucharski. Sotto bombardamenti navali, aerei e terrestri sproporzionati, la guarnigione resistette per sette giorni fino al 7 settembre 1939 diventando emblema della difesa polacca.',
      artAndArchitecture:
        'Il parco commemorativo all’aperto conserva i resti delle casematte (tra cui il Corpo di Guardia n. 1 spostato e salvato con funzione museale) e le rovine delle vecchie caserme bombardate. Sulla collinetta artificiale affacciata sul canale s’innalza dal 1966 il Monumento ai Difensori della Costa alto 25 metri in blocchi di granito.',
      visitExperience:
        'La visita si svolge come un percorso pedonale immerso nella pineta marittima lungo i cartelli bilingui e le installazioni storiche a cielo aperto, con la vista sulle grandi navi portacontainer e sui traghetti che imboccano il Golfo di Danzica.'
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Circa 9 km a nord del centro di Danzica all’imbocco del porto.',
      publicTransport: 'Autobus urbano linea 106/138 dalla stazione Gdańsk Główny, oppure in stagione estiva battelli turistici lungo la Motława e il canale portuale.',
      openingHoursNote: 'L’area memoriale esterna è sempre aperta; il piccolo museo nel Corpo di Guardia n. 1 apre soprattutto nella stagione calda. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Accesso libero al parco memoriale e al monumento. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeum1939.pl',
      accessibility: 'Sentieri asfaltati e in pietra pianeggianti; brevi scalini alla base del monumento collinare.',
      tips: 'Nel centro di Danzica, il grandioso Museo della Seconda Guerra Mondiale (Pl. Bartoszewskiego 1) approfondisce in modo straordinario l’intero conflitto europeo.'
    },
    nearbyPlaceIds: ['gdn-solidarnosc', 'sopot-molo-gdynia']
  },
  {
    id: 'gdn-oliwa',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Cattedrale e Parco di Oliwa',
    namePl: 'Archikatedra Oliwska i Park Oliwski',
    zone: 'Oliwa',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico', 'ambientale'],
    lat: 54.4109,
    lon: 18.5592,
    description: {
      presentation:
        'Nel verde quartiere settentrionale di Oliwa, l’antica abbazia cistercense fondata nel XII secolo ospita la Cattedrale dell’Arcidiocesi di Danzica — la chiesa più lunga della Polonia (107 metri) — celebre in tutta Europa per il suo spettacolare organo rococò settecentesco e per l’attiguo Parco paesaggistico.',
      historicalContext:
        'Fondata attorno al 1186 dai duchi di Pomerania per i monaci cistercensi, l’abbazia custodì per secoli il loro mausoleo dinastico e nel 1660 fu sede del trattato di Pace di Oliwa tra Polonia e Svezia. Il suo aspetto attuale fonde la lunga navata gotica trecentesca con un ricchissimo apparato decorativo barocco e rococò.',
      artAndArchitecture:
        'L’elemento più celebre all’interno della Cattedrale è il Grande Organo costruito tra il 1763 e il 1788 dal monaco cistercense Johann Wilhelm Wulff: oltre 7.800 canne incastonate in una maestosa cassa lignea rococò ornata di angeli, stelle e soli dorati dotati di meccanismi pneumatici che li fanno ruotare e suonare campanelli durante l’esecuzione musicale.',
      visitExperience:
        'In primavera ed estate si tengono brevi dimostrazioni organistiche di circa venti minuti quasi ogni ora durante il giorno (con festival internazionale serale nei mesi estivi). All’uscita dalla chiesa ci si immerge nell’elegante Parco di Oliwa, tra viali di tigli potati a galleria, giardini botanici e il Palazzo degli Abati.'
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Biskupa Edmunda Nowickiego 5, quartiere Oliwa (tra il centro di Danzica e Sopot).',
      publicTransport: 'Treno urbano rapido SKM fino alla stazione Gdańsk Oliwa (10 min a piedi) o linee tram 2, 5, 6, 12.',
      openingHoursNote: 'Parco aperto tutto l’anno in orario diurno; la Cattedrale è aperta ai visitatori tra le funzioni (orari dei brevi concerti d’organo pubblicati stagionalmente). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Ingresso gratuito al Parco di Oliwa; biglietto simbolico o offerta per le dimostrazioni musicali sull’organo. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://archikatedraoliwa.pl',
      accessibility: 'Parco e navata della Cattedrale interamente pianeggianti.',
      tips: 'Dalla vicina collina boscosa di Pachołek (15 minuti a piedi nel bosco sopra Oliwa) una torre metallica offre una vista stupenda sul Golfo di Danzica.'
    },
    nearbyPlaceIds: ['sopot-molo-gdynia', 'gdn-santa-maria']
  },
  {
    id: 'malbork-castello',
    cityId: 'malbork',
    voivodeshipId: 'pomerania',
    nameIt: 'Castello dell’Ordine Teutonico di Malbork',
    namePl: 'Zamek w Malborku',
    zone: 'Complesso del Castello Teutonico',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Castello dell’Ordine Teutonico a Malbork',
      year: 1997,
      criterion: 'Criterio (ii)(iii)(iv) — più grande castello gotico in mattoni al mondo.',
    },
    lat: 54.0398,
    lon: 19.0278,
    imageKey: 'malbork-castle',
    imageCaption: 'Le imponenti cinte murarie e le torri in mattoni del Castello di Malbork lungo il fiume Nogat.',
    galleryNotes: [
      { title: 'Castello Alto (Zamek Wysoki)', detail: 'Nucleo claustrale primigenio con il chiostro gotico, la chiesa di Santa Maria e la torre sanitaria dansker.' },
      { title: 'Palazzo del Gran Maestro e Grande Refettorio', detail: 'Sontuosa sala da ricevimento sostenuta da un solo pilastro granitico centrale con volte a ventaglio.' }
    ],
    description: {
      presentation:
        'Adagiato sulla sponda destra del fiume Nogat, il Castello di Malbork è la più estesa fortezza medievale in mattoni cotti esistente al mondo (21 ettari di superficie complessiva), sede dal 1309 al 1457 del Gran Maestro dello Stato monastico dei Cavalieri Teutonici.',
      historicalContext:
        'Avviato attorno al 1274 come convento fortificato ("Marienburg"), crebbe nel Trecento quando l’Ordine Teutonico vi trasferì da Venezia il quartier generale centrale. Dopo la sconfitta di Grunwald del 1410 il castello resistette all’assedio polacco-lituano, ma nel 1457 fu acquistato da re Casimiro IV Jagellone per divenire residenza dei sovrani polacchi in Prussia Reale. Devastato per oltre metà nel 1945, fu restituito all’antico splendore grazie a un monumentale restauro iniziato negli anni Sessanta.',
      artAndArchitecture:
        'Il complesso si articola in tre corpi concentrici protetti da fossati e cinte murarie: il Castello Basso (area di servizio e granai), il Castello Medio (con l’Infermeria, il Grande Refettorio e l’elegantissimo Palazzo del Gran Maestro dall’ardita facciata finestrata gotico-fiamminga) e il quadrangolare Castello Alto conventuale, coronato dal mosaico monumentale trecentesco della Vergine col Bambino nell’abside esterna ricostruita.',
      visitExperience:
        'Il percorso museale standard con audioguida (eccellente e disponibile anche in italiano) dura circa tre ore conducendo attraverso cucine, sale capitolari, armerie, la preziosa collezione di manufatti in ambra baltica e i camminamenti esterni sulle mura affacciate sul Nogat.'
    },
    practical: {
      recommendedTime: '3–4 ore',
      locationAndAccess: 'Ulica Starościńska 1, Malbork (circa 55 km a sud-est di Danzica).',
      publicTransport: 'Treni frequenti (circa 35–50 minuti da Gdańsk Główny) fino alla stazione di Malbork, quindi 15 minuti a piedi fino alle porte del castello.',
      openingHoursNote: 'Aperto tutto l’anno (di norma il lunedì gli interni storici sono chiusi ed è attivo solo il percorso dei cortili esterni; orari più lunghi da maggio a settembre). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso con audioguida inclusa (prenotazione online fortemente consigliata in alta stagione). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://zamek.malbork.pl',
      accessibility: 'I cortili principali sono accessibili; le visite interne del Castello Medio e Alto comportano numerose scale storiche senza ascensore.',
      tips: 'Dalla riva opposta del fiume Nogat, attraversando la passerella pedonale, si ottiene la veduta panoramica migliore sull’intero complesso riflesso nell’acqua.'
    },
    nearbyPlaceIds: ['gdn-dlugi-targ', 'frombork-cattedrale', 'torun-citta-medievale']
  },
  {
    id: 'sopot-molo-gdynia',
    cityId: 'sopot-gdynia',
    voivodeshipId: 'pomerania',
    nameIt: 'Molo di Sopot, Falesia di Orłowo e Modernismo di Gdynia',
    namePl: 'Molo w Sopocie, Klif Orłowski i Śródmieście Gdyni',
    zone: 'Litorale della Tripla Città',
    type: 'monumento',
    stars: 1,
    categories: ['ambientale', 'artistico', 'storico'],
    lat: 54.4472,
    lon: 18.5746,
    description: {
      presentation:
        'A nord di Danzica, la costa del Golfo si trasforma in un lungo nastro sabbioso punteggiato dalle ville ottocentesche di Sopot — celebre per il molo in legno più lungo d’Europa — dalla falesia boscosa di Orłowo e dall’architettura razionalista bianca del porto interbellico di Gdynia.',
      historicalContext:
        'Sorta nel XIX secolo come stazione balneare termale di gusto centroeuropeo, Sopot conserva ancora l’atmosfera di villeggiatura dell’età d’oro (con il Grand Hotel del 1927 e il lungo asse di Monte Cassino). Pochi chilometri più a nord, tra il 1922 e il 1939 la Seconda Repubblica Polacca costruì dal nulla Gdynia, trasformando un villaggio di pescatori nel più moderno porto baltico dell’epoca.',
      artAndArchitecture:
        'Il Molo di Sopot si protende nelle acque del Golfo per 511,5 metri su robuste palafitte in legno di larice e quercia. A Gdynia il centro storico attorno a Skwer Kościuszki e Ulica Świętojańska sfoggia edifici razionalisti dalle forme arrotondate ispirate ai transatlantici e al movimento moderno internazionale, completati dal grande Museo dell’Emigrazione nell’ex Stazione Marittima.',
      visitExperience:
        'Un’escursione piacevolissima a piedi lungo la spiaggia collega Sopot alla falesia argillosa di Gdynia Orłowo (alta 40 metri, continuamente modellata dalle onde e sormontata da faggi), per poi raggiungere il porto turistico di Gdynia dove sono ormeggiate le navi museo Dar Pomorza (veliero scuola del 1909) e ORP Błyskawica.'
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giornata intera',
      locationAndAccess: 'Lungomare di Sopot (Plac Zdrojowy) e Gdynia Orłowo / Skwer Kościuszki.',
      publicTransport: 'Servizio ferroviario rapido suburbano SKM ogni 10–15 minuti da Gdańsk Główny a Sopot, Gdynia Orłowo e Gdynia Główna.',
      openingHoursNote: 'Spiaggia e lungomare sempre accessibili; il Molo di Sopot e le navi museo a Gdynia osservano orari diurni variabili per stagione. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Il Molo di Sopot è a pagamento nella stagione calda (di solito da aprile a ottobre) e gratuito nei mesi invernali; biglietti dedicati per Dar Pomorza e Museo dell’Emigrazione. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://visit.sopot.pl',
      accessibility: 'Il molo di Sopot, la passeggiata costiera e le strade centrali di Gdynia sono pianeggianti e comodi.',
      tips: 'Al Museo dell’Emigrazione di Gdynia (gratuito alcuni giorni o a tariffa contenuta) l’allestimento sulla storia delle grandi navi di linea polacche come la MS Batory è tra i più curati del Paese.'
    },
    nearbyPlaceIds: ['gdn-oliwa', 'gdn-dlugi-targ', 'slowinski-parco']
  },
  {
    id: 'slowinski-parco',
    cityId: 'leba-slowinski',
    voivodeshipId: 'pomerania',
    nameIt: 'Parco Nazionale di Słowiński e Dune Mobili di Łeba',
    namePl: 'Słowiński Park Narodowy — Wydmy Ruchome',
    zone: 'Dune mobili e Laghi Costieri',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    lat: 54.7495,
    lon: 17.4342,
    description: {
      presentation:
        'Tra il Mar Baltico e il grande lago costiero di Łebsko, il Parco Nazionale di Słowiński protegge un paesaggio dinamico unico nel Nord Europa: immense dune mobili di sabbia bianca alte oltre trenta metri che avanzano lentamente spinte dal vento sopra foreste di pini sepolte.',
      historicalContext:
        'Istituito nel 1967 e inserito dal 1977 tra le Riserve della Biosfera UNESCO, il parco prende il nome dagli Słowińcy, antica popolazione slavo-casciuba di pescatori che abitava sulle rive dei laghi costieri fino al XX secolo (testimoniata oggi dal Museo all’aperto di Kluki).',
      artAndArchitecture:
        'Le dune più spettacolari — tra cui la Wydma Łącka, che raggiunge circa 30–40 metri di altezza — si spostano verso est di alcuni metri all’anno sotto la spinta dei venti occidentali, inghiottendo i boschi lungo il fronte d’avanzamento e lasciando emergere sul lato opposto i tronchi morti ed essiccati di antiche foreste secolari.',
      visitExperience:
        'Dall’ingresso di Rąbka presso Łeba un tracciato forestale di circa 5,5 km (percorribile a piedi, in bicicletta o con i veicoli elettrici autorizzati del parco) conduce alla base della Wydma Łącka, da cui si sale sulla cresta sabbiosa con vista simultanea sul Mar Baltico e sul lago Łebsko, tornando poi lungo la spiaggia deserta.'
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giornata intera',
      locationAndAccess: 'Ingresso principale a Rąbka (3 km a ovest di Łeba) o accesso occidentale a Czołpino e Kluki.',
      publicTransport: 'Treni estivi o autobus da Danzica/Lębork fino a Łeba, collegata a Rąbka da mezzi locali o noleggio biciclette.',
      openingHoursNote: 'Il parco è aperto tutto l’anno (con maggiore fruibilità tra maggio e ottobre; in inverno molte navette elettriche e servizi turistici sono sospesi). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso al Parco Nazionale ai varchi di accesso da maggio a settembre. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://slowinskipn.pl',
      accessibility: 'Il tratto fino alla base delle dune è asfaltato/compatto; la salita e la traversata sulla sabbia soffice delle dune richiedono buona mobilità.',
      tips: 'Portare occhiali da sole e protezione antivento: sulla cresta delle dune la sabbia finissima sollevata dal vento può essere intensa.'
    },
    nearbyPlaceIds: ['sopot-molo-gdynia', 'kolobrzeg-faro-cattedrale', 'gdn-dlugi-targ']
  },

  // ============================================================================
  // VARMIA-MASURIA & POMERANIA OCCIDENTALE
  // ============================================================================
  {
    id: 'olsztyn-castello',
    cityId: 'olsztyn',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Castello del Capitolo di Varmia a Olsztyn',
    namePl: 'Zamek Kapituły Warmińskiej w Olsztynie',
    zone: 'Castello del Capitolo e Città Vecchia',
    type: 'castello',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 53.7793,
    lon: 20.4744,
    description: {
      presentation:
        'Eretto nella seconda metà del Trecento lungo un’ansa del fiume Łyna, il Castello del Capitolo di Varmia a Olsztyn è un perfetto esempio di castello gotico in mattoni dell’area baltica e custodisce un cimelio scientifico unico al mondo tracciato personalmente da Niccolò Copernico.',
      historicalContext:
        'Sede dell’amministratore dei beni comuni del Capitolo cattedrale di Frombork, il castello ospitò Niccolò Copernico tra il 1516 e il 1521. Nel 1520–1521, allo scoppio dell’ultima guerra tra Polonia e Ordine Teutonico, l’astronomo diresse personalmente l’approvvigionamento e la difesa di Olsztyn contro le truppe teutoniche.',
      artAndArchitecture:
        'L’edificio conserva l’ala settentrionale trecentesca con splendide volte a stella nell’appartamento dell’amministratore, la galleria porticata superiore e la massiccia torre quadrata trasformata in mastio circolare. Sulla parete intonacata del chiostro sopra la porta d’ingresso agli appartamenti si trova la celebre tavola astronomica murale realizzata da Copernico nel 1517 per determinare con esattezza la data dell’equinozio di primavera mediante il riflesso di uno specchio.',
      visitExperience:
        'Ospitando oggi il Museo della Varmia e Masuria, il castello unisce la memoria copernicana a notevoli collezioni d’arte sacra medievale, ceramiche e storia regionale, aprendosi subito sulla raccolta Città Vecchia con l’Alta Porta gotica e i vicoli alberati lungo la Łyna.'
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Zamkowa 2, ai margini occidentali del centro storico di Olsztyn.',
      publicTransport: 'Circa 20 minuti a piedi dalla stazione ferroviaria Olsztyn Główny o breve tratto in tram/autobus.',
      openingHoursNote: 'Aperto di norma da martedì a domenica (chiuso il lunedì; verifica stagionale per la salita in torre). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso per il Museo e le sale copernicane. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeum.olsztyn.pl',
      accessibility: 'Cortile e piano terreno accessibili; gli appartamenti superiori e la torre presentano scale storiche.',
      tips: 'Concludere la visita passeggiando lungo i viali del Parco Zamkowy lungo il fiume Łyna.'
    },
    nearbyPlaceIds: ['masuria-grandi-laghi', 'frombork-cattedrale', 'malbork-castello']
  },
  {
    id: 'frombork-cattedrale',
    cityId: 'frombork',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Collina della Cattedrale di Frombork e Memorie di Copernico',
    namePl: 'Wzgórze Katedralne we Fromborku',
    zone: 'Collina della Cattedrale',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    lat: 54.3571,
    lon: 19.6819,
    description: {
      presentation:
        'Sovrastante la Laguna della Vistola, la Collina fortificata della Cattedrale di Frombork forma una cittadella ecclesiastica gotica pressoché integra dove Niccolò Copernico trascorse oltre trent’anni della sua vita elaborando il sistema eliocentrico e dove fu sepolto nel 1543.',
      historicalContext:
        'Trasferita qui la sede del Capitolo di Varmia alla fine del Duecento, Frombork divenne un tranquillo centro di studi e amministrazione al riparo dalle turbolenze urbane. Copernico vi arrivò nel 1510 come canonico, risiedendo nella curia esterna e utilizzando la torre nord-occidentale della cinta muraria come proprio osservatorio.',
      artAndArchitecture:
        'Al centro del recinto quadrilatero fortificato sorge la Cattedrale dell’Assunta e di Sant’Andrea (1329–1388), monumentale aula gotica in mattoni rossi a tre navate con slanciata facciata occidentale a pinnacoli e pregevoli altari barocchi e organo seicentesco. Attorno si dispongono il Palazzo Vescovile (oggi Museo di Niccolò Copernico), l’antica Torre Campanaria di Radziejowski — dotata all’interno di un pendolo di Foucault per dimostrare la rotazione terrestre — e la Torre di Copernico.',
      visitExperience:
        'All’interno della Cattedrale, presso l’altare laterale di Santa Croce, è segnalata la sepoltura di Copernico identificata scientificamente dagli archeologi nel 2005 e confermata da analisi del DNA nel 2008. Dalla sommità della Torre di Radziejowski lo sguardo abbraccia la Laguna della Vistola fino al cordone sabbioso della Penisola della Vistola.'
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Ulica Katedralna 8, Frombork (sulla costa settentrionale della Varmia, 30 km a nord-est di Elbląg).',
      publicTransport: 'Autobus regionali da Elbląg o accesso in auto; in estate battelli stagionali sulla Laguna della Vistola verso Krynica Morska.',
      openingHoursNote: 'Il recinto esterno è sempre aperto in orario diurno; Cattedrale, Museo nel Palazzo Vescovile e Torre di Radziejowski seguono orari stagionali (più ridotti da ottobre ad aprile). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietti distinti o cumulativi per Cattedrale, Museo di Copernico, Planetario e Torre panoramica. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://frombork.art.pl',
      accessibility: 'Il cortile della cittadella e la Cattedrale sono accessibili; le torri e alcuni piani del Museo hanno scale storiche.',
      tips: 'Proseguire eventualmente verso Elbląg per scoprire l’ingegnoso Canale di Elbląg con gli scivoli su rotaia per le imbarcazioni.'
    },
    nearbyPlaceIds: ['malbork-castello', 'olsztyn-castello', 'gdn-dlugi-targ']
  },
  {
    id: 'masuria-grandi-laghi',
    cityId: 'masuria-laghi',
    voivodeshipId: 'varmia-masuria',
    nameIt: 'Grandi Laghi della Masuria, Riserva Łuknajno e Wilczy Szaniec',
    namePl: 'Wielkie Jeziora Mazurskie, Jezioro Łuknajno i Wilczy Szaniec',
    zone: 'Circuito di Śniardwy, Niegocin e Gierłoż',
    type: 'natura',
    stars: 2,
    categories: ['ambientale', 'storico'],
    lat: 53.8167,
    lon: 21.6333,
    description: {
      presentation:
        'Il cuore della Varmia-Masuria ospita un intreccio unico di oltre duemila laghi di origine glaciale uniti da canali naturali e artificiali navigabili: tra il vasto Lago Śniardwy (113 km², il maggiore della Polonia) e il Lago Mamry si alternano riserve di cigni selvatici, porticcioli di velisti e foreste dense di memoria storica del Novecento.',
      historicalContext:
        'Modellata dai ghiacciai pleistocenici e collegata nell’Ottocento tramite canali come il Canale di Giżycko e il Canale Łuczański, la regione divenne nel XX secolo la capitale polacca della vela e del turismo fluviale-lacustre. Tra il 1941 e il 1944 la fitta foresta umida di Gierłoż presso Kętrzyn nascose invece la "Tana del Lupo" (Wilczy Szaniec), il principale quartier generale militare di Adolf Hitler sul fronte orientale e luogo dell’attentato del 20 luglio 1944 guidato da Claus von Stauffenberg.',
      artAndArchitecture:
        'Sul piano naturalistico spicca la Riserva del Lago Łuknajno accanto a Mikołajki — Riserva della Biosfera UNESCO celebre per ospitare una delle maggiori colonie europee di cigno reale — insieme ai meandri del fiume Krutynia attraverso la Foresta di Pisz. Sul piano storico-architettonico, la regione custodisce anche la Fortezza prussiana a stella Boyen a Giżycko con il raro ponte girevole manuale del 1889 e la fastosa basilica barocca di Święta Lipka a ovest di Kętrzyn.',
      visitExperience:
        'Chi ama la natura può navigare in kayak lungo le acque cristalline e poco profonde del fiume Krutynia, fare escursioni in barca a vela o battello sui laghi da Mikołajki e Giżycko oppure osservare i cigni e le aquile di mare dalle torrette di Łuknajno; chi s’interessa di storia del XX secolo trova a Gierłoż i colossali bunker in cemento armato fatti saltare nel gennaio 1945.'
    },
    practical: {
      recommendedTime: '2–4 giorni',
      locationAndAccess: 'Mikołajki, Giżycko e Gierłoż (presso Kętrzyn) nella Masuria centro-orientale.',
      publicTransport: 'Collegamenti ferroviari da Olsztyn o Białystok verso Giżycko e Kętrzyn; autobus locali verso Mikołajki; in estate rete di battelli passeggeri sul sistema dei laghi.',
      openingHoursNote: 'I laghi e le torrette panoramiche di Łuknajno sono accessibili liberamente; il sito storico di Wilczy Szaniec è aperto tutto l’anno (diurno). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Accesso libero ai sentieri naturalistici periferici (piccoli contributi o permessi per navigazione interna e alcune torri); biglietto d’ingresso per il complesso storico di Wilczy Szaniec e per la Fortezza Boyen. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://mazury.travel',
      accessibility: 'I lungolaghi di Mikołajki e Giżycko e i viali principali di Wilczy Szaniec sono pianeggianti; imbarco su battelli e kayak soggetto alle strutture di banchina.',
      tips: 'Maggio, giugno e settembre offrono i laghi della Masuria con luce limpida, silenzio nei canali e pochissimo affollamento rispetto al picco di luglio-agosto.'
    },
    nearbyPlaceIds: ['olsztyn-castello', 'biebrza-parco', 'bialowieza-foresta']
  },
  {
    id: 'stettino-castello-filarmonica',
    cityId: 'stettino',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Castello dei Duchi di Pomerania, Wały Chrobrego e Filarmonica',
    namePl: 'Zamek Książąt Pomorskich, Wały Chrobrego i Filharmonia w Szczecinie',
    zone: 'Centro Storico sull’Oder',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 53.4262,
    lon: 14.5601,
    description: {
      presentation:
        'Affacciata sul grande delta dell’Oder prima che sfoci nella Laguna di Stettino, l’area storica monumentale di Stettino unisce la memoria rinascimentale del Castello dei Duchi di Pomerania (dinastia dei Greifen) alla grandiosa scenografia portuale novecentesca di Wały Chrobrego e alla celebre Filarmonica contemporanea.',
      historicalContext:
        'Capitale del Ducato autonomo di Pomerania fino al 1637, Stettino passò poi per trattati alla Svezia e dal 1720 alla Prussia. Dopo i pesanti bombardamenti alleati del 1943–1944 e l’inclusione nella Polonia nel 1945, il Castello ducale fu ricostruito nella veste rinascimentale cinquecentesca, mentre nel 2014 la nuova Filarmonica ha imposto la città sulla scena architettonica internazionale.',
      artAndArchitecture:
        'I cinque corpi bianchi attorno ai due cortili del Castello dei Duchi di Pomerania sfoggiano frontoni rinascimentali, torri panoramiche (Torre delle Campane) e portali araldici. A due passi, sopra un’alta scarpata sull’Oder, la monumentale terrazza di Wały Chrobrego (1902–1921) allinea scalinate, fontane ed edifici neorinascimentali e neobarocchi (tra cui il Museo Nazionale marittimo). Di fronte al parco cittadino sorge la Filarmonica im. Mieczysława Karłowicza progettata dallo studio Barozzi Veiga (Premio Mies van der Rohe 2015), riconoscibile dalle sagome a timpano di vetro bianco traslucido che richiamano i tetti anseatici e le vele del porto.',
      visitExperience:
        'L’itinerario urbano segnalato sul marciapiede con linea tratteggiata rossa collega facilmente tutti i monumenti, includendo anche l’ingresso sotterraneo del Centro di Dialogo Przełomy sotto Plac Solidarności — dedicato agli scioperi baltici del 1970, 1980 e 1988 — la cui copertura inclinata funge da piazza pubblica inclinata.'
    },
    practical: {
      recommendedTime: '3–4 ore',
      locationAndAccess: 'Ulica Korsarzy 34 (Castello) / Ulica Małopolska 48 (Filarmonica), nel centro est di Stettino lungo l’Oder.',
      publicTransport: '15–20 minuti a piedi o brevi tragitti in tram dalla stazione Szczecin Główny.',
      openingHoursNote: 'Wały Chrobrego sempre accessibile; Castello, Przełomy e visite guidate alla Filarmonica osservano calendario museale (la Filarmonica apre alle visite interne solo in giorni/orari stabiliti al di fuori dei concerti). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Accesso gratuito ai cortili del Castello e a Wały Chrobrego; biglietti per le mostre del Castello, per Przełomy e per eventuali concerti o visite interne della Filarmonica. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://zamek.szczecin.pl',
      accessibility: 'La Filarmonica e Przełomy sono interamente accessibili; il Castello ha tratti storici e scale nella torre.',
      tips: 'Osservare la Filarmonica illuminata all’imbrunire, quando l’intera facciata vetrata diventa una lanterna bianca sul profilo cittadino.'
    },
    nearbyPlaceIds: ['wolin-parco-nazionale', 'kolobrzeg-faro-cattedrale', 'ujscie-warty-parco']
  },
  {
    id: 'wolin-parco-nazionale',
    cityId: 'wolin-swinoujscie',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Parco Nazionale di Wolin, Falesie Baltiche e Faro di Świnoujście',
    namePl: 'Woliński Park Narodowy i Latarnia Morska w Świnoujściu',
    zone: 'Parco Nazionale di Wolin e Świnoujście',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale', 'storico'],
    lat: 53.9389,
    lon: 14.4781,
    description: {
      presentation:
        'Sulla grande isola baltica di Wolin, il Parco Nazionale omonimo protegge il tratto di costa a falesia più scenografico della Polonia: ripide pareti moreniche sormontate da faggi che scendono a picco sul Mar Baltico, laghi smeraldo in antiche cave e isole alluvionali nel delta della Świna.',
      historicalContext:
        'Istituito nel 1960 per tutelare le falesie moreniche e le foreste costiere di faggio atlantico e pino, il parco ospita il simbolo dell’avifauna locale — l’aquila di mare — e dal 1976 una riserva di conservazione del bisonte europeo. A ovest, all’imbocco della laguna, l’ottocentesco Faro di Świnoujście (1857) guida ancora oggi le navi verso Stettino.',
      artAndArchitecture:
        'Tra i punti più notevoli del parco figurano i belvedere sulla falesia di Gosań (93 m, la più alta della costa polacca) e di Kawcza Góra, nonché il Lago Turchese (Jezioro Turkusowe) presso Wapnica, formatosi in una cava di creta abbandonata le cui pareti calcaree riflettono la luce conferendo all’acqua un intenso color smeraldo. A Świnoujście il faro ottagonale in mattoni gialli alto 64,8 metri è il più alto del Baltico polacco.',
      visitExperience:
        'Dalla località balneare di Międzyzdroje partono sentieri comodi verso la Riserva dei Bisonti e la falesia di Kawcza Góra; verso sud-ovest si raggiunge in traghetto o tramite il nuovo tunnel sotto la Świna la città di Świnoujście, con le sue spiagge larghissime, i forti prussiani dell’Ottocento e il celebre frangiflutti a forma di mulino a vento (Stawa Młyny).'
    },
    practical: {
      recommendedTime: '1,5–2 giorni',
      locationAndAccess: 'Międzyzdroje (sede del Parco in Ulica Niepodległości 3a), Wapnica e Świnoujście sulla costa nord-occidentale.',
      publicTransport: 'Treni diretti da Stettino a Międzyzdroje e Świnoujście (circa 1 ora e 20 minuti).',
      openingHoursNote: 'Sentieri e spiagge sempre accessibili; Riserva dei Bisonti e Faro di Świnoujście seguono orari diurni stagionali. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Accesso ai sentieri del parco gratuito (alcuni siti come la Riserva dei Bisonti, il Museo Naturale e la salita al Faro prevedono biglietto d’ingresso). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://wolinpn.pl',
      accessibility: 'Lungomare di Międzyzdroje e Świnoujście pianeggianti; il belvedere di Kawcza Góra ha una lunga scalinata in legno verso la spiaggia, mentre il Faro comporta oltre 300 gradini.',
      tips: 'Nella vicina cittadina di Wolin si può visitare anche il Centro degli Slavi e dei Vichinghi, fedele ricostruzione di un villaggio commerciale altomedievale.'
    },
    nearbyPlaceIds: ['stettino-castello-filarmonica', 'kolobrzeg-faro-cattedrale']
  },
  {
    id: 'kolobrzeg-faro-cattedrale',
    cityId: 'kolobrzeg',
    voivodeshipId: 'pomerania-occidentale',
    nameIt: 'Concattedrale Gotica e Faro di Kołobrzeg',
    namePl: 'Bazylika Mariacka i Latarnia Morska w Kołobrzegu',
    zone: 'Concattedrale e Faro sul Baltico',
    type: 'monumento',
    stars: 0,
    categories: ['storico', 'religioso'],
    lat: 54.1859,
    lon: 15.5546,
    description: {
      presentation:
        'Alla foce del fiume Parsęta nel Mar Baltico, Kołobrzeg conserva la testimonianza della propria millenaria storia anseatica e salina nella monumentale Concattedrale gotica dell’Assunta, abbinata al lungomare termale con il faro in mattoni rossi.',
      historicalContext:
        'Sede nell’anno 1000 di uno dei primi vescovadi del Regno di Polonia sotto Boleslao il Coraggioso, Kołobrzeg divenne poi un’importante piazzaforte e città della Lega Anseatica arricchita dalle sorgenti salmastre. Nel marzo 1945 fu teatro di aspri combattimenti che distrussero circa l’80% del centro storico, risparmiando però le possenti strutture murarie della cattedrale trecentesca.',
      artAndArchitecture:
        'La Concattedrale di Santa Maria (XIV secolo) presenta un’imponente struttura a sala in mattoni a cinque navate — rarissima nella Polonia settentrionale — con volte a stella ricostruite, un pregevole candelabro bronzeo a sette braccia del 1327 alto quasi quattro metri e fonti battesimali medievali in bronzo. Nella zona portuale sorge il Faro di Kołobrzeg (ricostruito nel 1947 sui bastioni dell’antico forte della foce).',
      visitExperience:
        'Dalla terrazza panoramica del Faro si domina il porto peschereccio e la lunga spiaggia sabbiosa collegata al molo pedonale e ai giardini termali, prima di rientrare nel centro cittadino per visitare la Basilica e il vicino Palazzo Braunschweig con il Museo della Città.'
    },
    practical: {
      recommendedTime: '2–3 ore',
      locationAndAccess: 'Ulica Armii Krajowej (Concattedrale) e Ulica Morska 1 (Faro), Kołobrzeg.',
      publicTransport: 'Stazione ferroviaria Kołobrzeg collegata con Stettino, Danzica e Varsavia.',
      openingHoursNote: 'Chiesa aperta in orario diurno evitando le celebrazioni; Faro aperto tutti i giorni con orari variabili tra inverno ed estate. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Ingresso libero alla Concattedrale (contributo per salita sulla torre campanaria); biglietto d’ingresso per la salita sul Faro. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://kolobrzeg.pl',
      accessibility: 'Il lungomare e la navata della Basilica sono accessibili; sia la torre della cattedrale sia il faro hanno scale interne.',
      tips: 'A circa 45 minuti verso ovest lungo la costa, a Trzęsacz, si può vedere l’impressionante parete superstite di una chiesa medievale in bilico sulla falesia marina.'
    },
    nearbyPlaceIds: ['wolin-parco-nazionale', 'slowinski-parco', 'stettino-castello-filarmonica']
  }
];
