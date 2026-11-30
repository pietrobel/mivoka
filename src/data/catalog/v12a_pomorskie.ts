import { Place } from '../../types/guide';

export const PLACES_V12A: Place[] = [
  // ============================================================================
  // POMORSKIE (POMERANIA) — PARTE 1: DANZICA, MALBORK, SOPOT (11 luoghi)
  // ============================================================================
  {
    id: 'gdn-dlugi-targ',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Danzica: Centro storico e Długi Targ',
    namePl: 'Główne Miasto',
    zone: 'Città Principale (Główne Miasto) di Danzica',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 54.3486,
    lon: 18.6531,
    description: {
      presentation:
        'Cuore scenografico e mercantile della Città Principale (Główne Miasto) di Danzica, l’asse pedonale formato dalla Via Lunga (Ulica Długa) e dal Mercato Lungo (Długi Targ) costituisce la celebre "Strada Reale" (Droga Królewska) percorsa nei secoli dai monarchi polacchi al loro ingresso in città tra la Porta Alta e la Porta Verde sul fiume Motława. Su entrambi i lati sfilano decine di altissime case patrizie dalle facciate strette e riccamente decorate con frontoni manieristi, sculture allegoriche, rilievi dorati e caratteristiche terrazze d’ingresso rialzate ("przedproża"). A cerniera tra la via e la piazza si innalza la snella guglia rinascimentale del Municipio della Città Principale, affiancata dalla sontuosa Corte di Artù (Dwór Artusa) dove si riunivano i mercanti anseatici. Sebbene rasa al suolo nel 1945, questa quinta urbana è risorta da una fedele ricostruzione storica che ne restituisce intatto l’orgoglio di grande emporio marittimo sul Baltico.',
      historicalContext:
        'Sviluppatasi nel Trecento lungo l’antica arteria commerciale diretta al porto sulla Motława, la Strada Reale divenne tra Cinquecento e Seicento — l’età d’oro di Danzica come principale porto esportatore di grano e legname della Confederazione Polacco-Lituana — un’esibizione di ricchezza borghese guidata da architetti fiamminghi e olandesi come Antoni van Obberghen e Willem van den Blocke. Distrutta per circa il novanta per cento nei combattimenti del marzo 1945, fu meticolosamente ricostruita negli anni Cinquanta sulla base di rilievi prebellici e stampe storiche.',
      artAndArchitecture:
        'Insieme urbano tardo-gotico e manierista nordico-fiammingo scandito dal Municipio (Ratusz Głównego Miasta), dalla Corte di Artù, dalla Casa d’Oro (Złota Kamienica) e dalle grandi porte di cinta (Brama Wyżynna, Złota Brama, Zielona Brama).',
      visitExperience:
        'Passeggiata monumentale dall’arco trionfale della Porta d’Oro fino alle rive della Motława lungo il Długie Pobrzeże con l’antica gru medievale Żuraw, animata da botteghe dell’ambra e caffè storici.'
    },
    highlights: [
      {
        title: 'Municipio della Città Principale e Sala Rossa',
        detail:
          'Con la sua torre alta 83 metri coronata dalla statua dorata di Sigismondo II Augusto, custodisce all’interno l’opulenta Sala Rossa (Sala Czerwona), capolavoro del manierismo danzichese con il soffitto dipinto da Izaak van den Blocke.'
      },
      {
        title: 'Corte di Artù (Dwór Artusa) e Casa d’Oro',
        detail:
          'Antico circolo esclusivo dei ricchi mercanti di Danzica, conserva nell’aula gotica a volte stellari un monumentale caminetto-stufa in maiolica alto oltre dieci metri e modelli storici di galeoni anseatici.'
      },
      {
        title: 'Lungofiume Długie Pobrzeże e Gru Portuale Żuraw',
        detail:
          'Attraversata la Porta Verde si sbocca subito sulla banchina della Motława dominata dalla silhouette lignea e in mattoni dello Żuraw, l’imponente gru portuale medievale azionata un tempo da grandi ruote calpestabili umane.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3,5 ore (includendo Municipio, Corte di Artù e lungofiume)',
      locationAndAccess: 'Centro storico pedonale di Danzica tra Brama Wyżynna, ul. Długa, Długi Targ e Długie Pobrzeże.',
      publicTransport: '10 minuti a piedi dalla stazione ferroviaria centrale Gdańsk Główny lungo ul. Rajska e Targ Węglowy; numerose linee tramviarie fermano a Brama Wyżynna.',
      openingHoursNote: 'Le vie e piazze sono sempre accessibili; gli interni museali del Municipio e della Corte di Artù seguono orari museali con chiusura di norma il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Passeggiata sul Długi Targ gratuita; biglietti d’ingresso per il Museo di Danzica (Municipio, Corte di Artù) e per lo Żuraw (Museo Marittimo). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumgdansk.pl',
      accessibility: 'L’intera passeggiata di ul. Długa, Długi Targ e Długie Pobrzeże è pianeggiante su lastricato regolare; l’accesso alle torri panoramiche avviene per scale.',
      tips: 'Proseguire da ul. Długa nella parallela e più raccolta Ulica Mariacka, celebre per le antiche terrazze fiorite con doccioni in pietra e i laboratori degli orafi dell’ambra.',
      practicalSummary:
        'Il Długi Targ e il centro storico di Danzica formano un asse pedonale sempre aperto a pochi minuti a piedi dalla stazione Gdańsk Główny. Per visitare gli interni del Municipio, della Corte di Artù e la torre panoramica verificare orari stagionali e biglietti sul sito del Museo di Danzica.'
    },
    curiosities: [
      'La ricostruzione postbellica di Danzica ricostruì fedelmente le facciate storiche su ul. Długa e Długi Targ, ma dietro le quinte ridisegnò gli isolati interni rendendoli luminosi e ariosi al posto degli antichi vicoli medievali sovrappopolati.',
      'Il carillon della torre del Municipio di Danzica suona regolarmente melodie storiche e contemporanee sopra il Mercato Lungo.'
    ],
    nearbyPlaceIds: ['gdn-fontana-di-nettuno', 'gdn-santa-maria', 'gdn-museo-seconda-guerra-mondiale']
  },
  {
    id: 'gdn-fontana-di-nettuno',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Danzica: Fontana di Nettuno',
    namePl: 'Fontanna Neptuna',
    zone: 'Città Principale (Główne Miasto) di Danzica',
    type: 'monumento',
    stars: 2,
    categories: ['artistico'],
    lat: 54.3485,
    lon: 18.6533,
    description: {
      presentation:
        'Collocata proprio davanti alla sontuosa facciata manierista della Corte di Artù lungo il Długi Targ, la Fontana di Nettuno in bronzo costituisce dal Seicento il simbolo civico e marittimo per eccellenza di Danzica. La statua del dio romano dei mari, raffigurato in elegante contrapposto mentre impugna il tridente e china leggermente il capo verso le case patrizie che un tempo ospitavano i sovrani polacchi di passaggio, poggia su un raffinato basamento a vasche polilobate e figure allegoriche acquatiche circondate da un’elegante cancellata rococò in ferro battuto decorata con gli stemmi della città e aquile polacche. Più che un semplice arredo urbano, la fontana incarna lo stretto legame identitario fra la città anseatica, l’orizzonte baltico e il traffico marittimo internazionale che ne garantì per secoli la prosperità.',
      historicalContext:
        'Progettata nella concezione architettonica intorno al 1606 da Abraham van den Blocke — lo stesso maestro fiammingo-danzichese della Porta d’Oro — e fusa in bronzo tra il 1612 e il 1615 da Peter Husen su modello scultoreo attribuito a Georg Gerdth, la fontana entrò in funzione nel 1633. Nel 1757–1761 Johann Karl Stender rinnovò le vasche e la cancellata in stile rococò. Smontata e nascosta nel 1944–1945 per sottrarla ai bombardamenti, tornò trionfalmente al suo posto già nel 1954.',
      artAndArchitecture:
        'Scultura manierista in bronzo fuso di ispirazione fiammingo-italiana su piedistallo a motivi marini (cavalli marini, delfini, tritoni) e recinto ornamentale rococò settecentesco.',
      visitExperience:
        'Punto di riferimento imprescindibile nel cuore del Długi Targ, scenografico in ogni ora del giorno e suggestivamente illuminato la sera davanti alla Corte di Artù.'
    },
    highlights: [
      {
        title: 'Statua Bronzea Manierista del Dio del Mare',
        detail:
          'Fusa ad Augusta e a Danzica nei primi anni del Seicento, colpisce per il dinamismo anatomico della posa e il contrasto cromatico del bronzo scuro sul fondo chiaro delle facciate borghesi.'
      },
      {
        title: 'Basamento Rococò e Cancellata con gli Stemmi di Danzica',
        detail:
          'I mostri marini scolpiti nella vasca settecentesca e la ringhiera in ferro dorato con le due croci dello stemma cittadino e le aquile reali raccontano l’autonomia di Danzica sotto la Corona di Polonia.'
      },
      {
        title: 'Dialogo Visivo con la Corte di Artù e il Municipio',
        detail:
          'La posizione decentrata sulla piazza crea una prospettiva fotografica celebre che allinea Nettuno, il portale manierista di Dwór Artusa e la guglia rinascimentale del Municipio.'
      }
    ],
    practical: {
      recommendedTime: '15–20 minuti (tappa centrale lungo la visita al Długi Targ)',
      locationAndAccess: 'Sul lato settentrionale di Długi Targ, direttamente davanti alla Corte di Artù (Dwór Artusa).',
      publicTransport: '10 minuti a piedi dalla stazione Gdańsk Główny lungo la Strada Reale.',
      openingHoursNote: 'Sempre visibile in ogni stagione 24 ore su 24; i giochi d’acqua funzionano dalla primavera all’autunno e vengono spenti nei mesi più freddi.',
      ticketsNote: 'Monumento pubblico all’aperto accessibile gratuitamente.',
      officialSite: 'https://www.visitgdansk.com',
      accessibility: 'Collocata al centro della piazza pedonale interamente pianeggiante e senza barriere.',
      tips: 'Osservare la fontana al mattino presto (prima delle 9:00) per fotografare il bronzo di Nettuno e le facciate del Mercato Lungo senza folla, oppure al crepuscolo con l’illuminazione artistica.',
      practicalSummary:
        'La Fontana di Nettuno sorge all’aperto al centro del Długi Targ ed è accessibile gratuitamente a ogni ora arrivando a piedi in dieci minuti dalla stazione centrale di Danzica.'
    },
    curiosities: [
      'Una celebre leggenda cittadina narra che l’acqua della fontana si trasformò un tempo nel pregiato liquore alle erbe e pagliuzze d’oro "Goldwasser" dopo che il dio Nettuno, infuriato con chi gettava monete nella vasca, colpì l’acqua col tridente frantumando l’oro in minuscole scaglie.'
    ],
    nearbyPlaceIds: ['gdn-dlugi-targ', 'gdn-santa-maria', 'gdn-museo-seconda-guerra-mondiale']
  },
  {
    id: 'gdn-santa-maria',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Danzica: Basilica di Santa Maria',
    namePl: 'Bazylika Mariacka',
    zone: 'Città Principale (Główne Miasto) di Danzica',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 54.3498,
    lon: 18.6534,
    description: {
      presentation:
        'Dominando i tetti della Città Principale con la sua mole vertiginosa lunga centocinque metri e la massiccia torre campanaria tronca alta settantotto metri, la Basilica Concattedrale dell’Assunzione della Beata Vergine Maria (Bazylika Mariacka) è una delle più grandi chiese in mattoni al mondo e il massimo monumento del gotico baltico. Varcati gli ampi portali laterali, l’interno lascia senza fiato per il candore luminoso delle alte pareti intonacate e delle altissime navate a sala sorrette da ventisette pilastri snelli che reggono raffinate volte a stella, a rete e a cristallo alte fino a trenta metri. Lungo le cappelle laterali si snoda uno straordinario museo d’arte sacra medievale e rinascimentale: dal celebre Orologio Astronomico quattrocentesco di Hans Düringer alla copia del "Giudizio Universale" di Hans Memling (il cui originale è al Museo Nazionale), fino agli altari tardogotici e alle lapidi patrizie.',
      historicalContext:
        'Iniziata nel 1343 al posto di una precedente chiesa lignea e trasformata in monumentale basilica a sala attraverso diverse campagne costruttive concluse nel 1502 dall’architetto Heinrich Hetzel, fu dal 1572 al 1945 il principale tempio luterano della città, conservando tuttavia gran parte dei suoi arredi cattolici medievali. Gravemente danneggiata negli incendi del 1945 con il crollo di parte delle volte, fu restaurata nel dopoguerra grazie anche al salvataggio preventivo delle principali opere d’arte.',
      artAndArchitecture:
        'Colossale chiesa gotica baltica a sala a tre navate con transetto parimenti tripartito, contrafforti ricondotti all’interno tra cappelle laterali, volte a stella e a cristallo e oltre 300 lapidi storiche sul pavimento.',
      visitExperience:
        'Contrasto solenne tra la sobrietà titanica dell’esterno in mattoni rossi e l’immensa ariosità bianca dell’interno, coronabile con la faticosa ma memorabile ascesa dei 409 gradini fino alla sommità della torre.'
    },
    highlights: [
      {
        title: 'Orologio Astronomico di Hans Düringer (1464–1470)',
        detail:
          'Alto quattordici metri nel braccio settentrionale del transetto, segna ore, fasi lunari, segni zodiacali e calendario liturgico grazie a complessi ingranaggi lignei restaurati, animandosi a mezzogiorno con il corteo degli Apostoli e di Adamo ed Eva.'
      },
      {
        title: 'Pietà Gotica, Madonna Bella di Danzica e "Giudizio Universale"',
        detail:
          'La basilica custodisce tesori plastici gotici internazionali come la Madonna Bella (circa 1420) e la Pietà della cappella di San Reinoldo, oltre a una copia storica nella collocazione originaria del celebre trittico di Memling (oggi al Museo Nazionale di Danzica).'
      },
      {
        title: 'Salita sulla Torre Campanaria (409 gradini)',
        detail:
          'Dopo una ripida scala a chiocciola e strette passerelle nel sottotetto gotico, si raggiunge la piattaforma panoramica sulla cima della torre per godere della vista più completa su Danzica, sui cantieri navali e sulla baia del Baltico.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore (includendo la torre panoramica)',
      locationAndAccess: 'Ulica Podkramarska 5, subito a nord del Municipio lungo l’elegante Ulica Mariacka.',
      publicTransport: '10–12 minuti a piedi da Gdańsk Główny.',
      openingHoursNote: 'La basilica apre quotidianamente ai visitatori (orari leggermente ridotti la domenica per le funzioni religiose); la torre segue orari stagionali e può chiudere con vento forte o maltempo. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso alla navata della basilica richiede di norma un piccolo contributo turistico/mantenimento o è libero in fasce dedicate; biglietto separato per la salita sulla torre. Verificare sul sito ufficiale.',
      officialSite: 'https://bazylikamariacka.gdansk.pl',
      accessibility: 'L’accesso alle navate principali al piano terra è privo di grandi barriere; la torre campanaria (409 gradini in parte su scala a chiocciola stretta) non dispone di ascensore.',
      tips: 'Presentarsi intorno alle 11:50 davanti all’Orologio Astronomico nel transetto nord per assistere al breve spettacolo meccanico di mezzogiorno; salire poi in torre per ammirare le spettacolari gru storiche del cantiere sullo sfondo.',
      practicalSummary:
        'La Basilica di Santa Maria sorge nel cuore della Città Principale lungo ul. Mariacka ed è raggiungibile comodamente a piedi. Verificare sul sito ufficiale gli orari turistici fuori dalle messe, il contributo d’ingresso e l’apertura stagionale della torre.'
    },
    curiosities: [
      'Con un volume interno di quasi 190.000 metri cubi e la capacità di accogliere fino a venticinquemila fedeli, è considerata una delle due o tre chiese in mattoni più vaste al mondo.',
      'La leggenda narra che Hans Düringer, costruttore dell’Orologio Astronomico, venne accecato dai consiglieri di Danzica affinché non potesse realizzare un capolavoro identico per nessun’altra città rivale.'
    ],
    nearbyPlaceIds: ['gdn-dlugi-targ', 'gdn-fontana-di-nettuno', 'gdn-museo-seconda-guerra-mondiale']
  },
  {
    id: 'gdn-museo-seconda-guerra-mondiale',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Danzica: Museo della Seconda Guerra Mondiale',
    namePl: 'Muzeum II Wojny Światowej',
    zone: 'Città Principale (Główne Miasto) di Danzica',
    type: 'museo',
    stars: 2,
    categories: ['storico'],
    lat: 54.3562,
    lon: 18.6601,
    description: {
      presentation:
        'Sorto su un’ansa simbolica lungo il canale della Radunia non lontano da Westerplatte dove il 1° settembre 1939 esplosero i primi colpi del conflitto mondiale, il Museo della Seconda Guerra Mondiale di Danzica è tra i musei storici più imponenti, moderni e toccanti d’Europa. L’edificio contemporaneo in cemento a faccia vista e mattoni rossi firmato dallo studio Kwadrat emerge dal terreno come un prisma inclinato di oltre quaranta metri che simboleggia lo squarcio nella memoria del Novecento, mentre la monumentale mostra permanente si sviluppa quattordici metri sotto il livello del suolo su cinquemila metri quadrati. Oltre duemila reperti autentici, ambienti ricostruiti a grandezza naturale, filmati d’archivio e testimonianze personali guidano il visitatore attraverso le cause dei totalitarismi, le campagne militari e soprattutto la tragedia quotidiana dei civili, della Resistenza e dell’Olocausto nell’Europa centro-orientale.',
      historicalContext:
        'Progettato a partire dal 2008 su impulso di storici di fama internazionale per integrare la prospettiva occidentale del conflitto con l’esperienza della Polonia e dell’Europa centrale e orientale — vittima della doppia aggressione nazista e sovietica nel settembre 1939 — il museo è stato inaugurato ufficialmente nel marzo 2017 e attira ogni anno centinaia di migliaia di visitatori.',
      artAndArchitecture:
        'Architettura simbolica contemporanea in calcestruzzo pigmentato rosso ("Studio Kwadrat") con torre inclinata a taglio netto di 40,5 metri e gigantesca galleria espositiva sotterranea divisa in tre blocchi tematici ("La strada verso la guerra", "L’orrore della guerra", "La lunga ombra della guerra").',
      visitExperience:
        'Percorso denso, emotivo e magistralmente curato con audioguide multilingue anche in italiano; richiede almeno tre ore per apprezzare la profondità dei documenti, della strada polacca d’anteguerra e delle sale finali sul dopoguerra.'
    },
    highlights: [
      {
        title: 'La Sezione sulla Strada alla Guerra e i Totalitarismi',
        detail:
          'Un’analisi chiara e rigorosa dei regimi fascista, nazista e stalinista, della crisi di Danzica Città Libera e del patto Molotov-Ribbentrop che condannò la Polonia alla spartizione del 1939.'
      },
      {
        title: 'La Via di Varsavia antebellica e le Sale sui Civili e sui Campi',
        detail:
          'Ricostruzioni scenografiche meticolose mettono a contrasto una via cittadina polacca del 1939 prima e dopo i bombardamenti, affiancate da oggetti originali della vita clandestina e della deportazione nei lager e nei gulag.'
      },
      {
        title: 'Mezzi Storici nella Sezione "La Lunga Ombra" e Terrazza sull’Edificio',
        detail:
          'Tra i grandi reperti finali spiccano un carro armato sovietico T-34 e uno Sherman su macerie simboliche a rappresentare la divisione postbellica dell’Europa dietro la Cortina di Ferro.'
      }
    ],
    practical: {
      recommendedTime: '2,5–4 ore (audioguida altamente consigliata)',
      locationAndAccess: 'Plac Władysława Bartoszewskiego 1, a circa 15 minuti a piedi a nord-est dalla Gru Portuale e da ul. Świętojańska.',
      publicTransport: 'Tram o autobus dalla stazione Gdańsk Główny (fermata Muzeum II Wojny Światowej / Wałowa) oppure 20 min a piedi lungo la Motława.',
      openingHoursNote: 'Aperto da martedì a domenica (chiuso il lunedì, con un giorno settimanale dedicato in genere all’ingresso gratuito a capienza controllata). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto a pagamento; è fortemente consigliato l’acquisto anticipato online per fascia oraria, poiché gli ingressi giornalieri possono esaurirsi. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum1939.pl',
      accessibility: 'Struttura contemporanea interamente priva di barriere architettoniche con ascensori ampi, servizi dedicati e prestito sedie a rotelle.',
      tips: 'Prenotare i biglietti online con almeno qualche giorno di anticipo e noleggiare l’audioguida in italiano: il percorso presenta molto testo storico e l’audio rende la visita molto più fluida e meno faticosa.',
      practicalSummary:
        'Il Museo della Seconda Guerra Mondiale dista quindici minuti a piedi dalla riva della Motława ed è chiuso di norma il lunedì. Vista l’elevata affluenza, controllare orari aggiornati e prenotare in anticipo il biglietto a fascia oraria sul sito ufficiale.'
    },
    curiosities: [
      'Uno degli oggetti più iconici del museo è una semplice macchina cifrante tedesca Enigma originale usata dai servizi segreti militari, insieme alle storie dei matematici polacchi che per primi ne violarono i codici negli anni Trenta.',
      'Durante i lavori di scavo delle fondamenta nell’area del cantiere fu rinvenuta una gran quantità di reperti urbani della vecchia Danzica prebellica.'
    ],
    nearbyPlaceIds: ['gdn-solidarnosc', 'gdn-dlugi-targ', 'gdn-santa-maria']
  },
  {
    id: 'gdn-solidarnosc',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Danzica: Cantiere navale e Sala del 1980',
    namePl: 'Stocznia Gdańska',
    zone: 'Città Principale (Główne Miasto) di Danzica',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 54.3612,
    lon: 18.6494,
    description: {
      presentation:
        'Oltre i viali a nord di Gdańsk Główny, le gru a traliccio e gli storici capannoni in mattoni dello storico Cantiere Navale di Danzica (Stocznia Gdańska) segnano uno dei luoghi fondativi dell’Europa contemporanea: qui nell’agosto 1980 gli scioperi guidati da Lech Wałęsa, Anna Walentynowicz e dal comitato interaziendale costrinsero il regime comunista a firmare gli Accordi di Danzica nella celebre Sala BHP, dando vita a Solidarność, il primo sindacato libero del blocco sovietico. Subito oltre la celebre Porta n. 2 e il Monumento delle Tre Croci alle vittime del dicembre 1970, sorge oggi il grandioso Centro Europeo Solidarność (ECS): un edificio in acciaio corten dalla sagoma di scafo navale in costruzione che ospita una mostra multimediale immersiva sulla nascita del sindacato, la legge marziale e il pacifico crollo della Cortina di Ferro nel 1989.',
      historicalContext:
        'Dopo la sanguinosa repressione operaia del dicembre 1970 davanti ai cancelli del cantiere allora intitolato a Lenin, nell’agosto 1980 un nuovo sciopero di massa occupò lo stabilimento paralizzando la costa baltica. Il 31 agosto 1980 nella Sala BHP del cantiere furono siglati i 21 punti storici tra operai e governo, premessa alle riforme democratiche del 1989 e alla caduta del Muro di Berlino. L’ECS è stato aperto nell’agosto 2014 accanto alla storica porta.',
      artAndArchitecture:
        'Complesso industriale post-ottocentesco integrato da edifici simbolici commemorativi: Monumento ai Lavoratori Caduti del 1970 (tre croci d’acciaio alte 42 metri con ancore), Porta Storica n. 2, Sala BHP del 1902 in mattoni e edificio contemporaneo dell’ECS in acciaio arrugginito Corten.',
      visitExperience:
        'Un itinerario civile profondamente suggestivo che unisce il museo interattivo dell’ECS (con l’audioguida in italiano), la visita alla Sala BHP originale, il tetto panoramico tra le gru storiche e le ex officine oggi animate da gallerie d’arte e street food.'
    },
    highlights: [
      {
        title: 'Centro Europeo Solidarność (ECS) e Mostra Permanente',
        detail:
          'Sette grandi sale espositive raccontano con filmati autentici, volantini clandestini, le tavole originali dei 21 punti di sciopero (patrimonio UNESCO Memoria del Mondo) e l’ufficio ricostruito di Lech Wałęsa come la protesta operaia cambiò l’Europa.'
      },
      {
        title: 'Sala BHP e Porta Storica n. 2',
        detail:
          'La vicina Sala dell’Igiene e Sicurezza sul Lavoro del 1902 conserva ancora oggi il grande tavolo e gli arredi attorno ai quali nell’agosto 1980 furono firmati gli accordi tra gli scioperanti e i delegati governativi.'
      },
      {
        title: 'Monumento alle Tre Croci e Terrazza Panoramica sull’ECS',
        detail:
          'Dalla terrazza aperta sul tetto dell’ECS la vista abbraccia le enormi gru verdi e rosse dei cantieri navali ancora attivi o riconvertiti lungo il canale.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore',
      locationAndAccess: 'Plac Solidarności 1, a circa 800 metri a nord-est della stazione ferroviaria Gdańsk Główny.',
      publicTransport: '10 minuti a piedi da Gdańsk Główny oppure tram fino alla fermata Plac Solidarności / Jana z Kolna.',
      openingHoursNote: 'Piazza e Monumento alle Tre Croci sempre aperti; ECS e Sala BHP seguono orari museali variabili fra estate e inverno (chiusura settimanale dell’ECS in genere il martedì nella bassa stagione). Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso libero alla piazza e spesso al giardino d’inverno e alla terrazza dell’ECS; biglietto d’ingresso con audioguida inclusa per la mostra permanente dell’ECS (Sala BHP spesso gratuita). Verificare sul sito ufficiale.',
      officialSite: 'https://ecs.gda.pl',
      accessibility: 'L’intero ECS è modernissimo e privo di barriere architettoniche con ascensori fino alla terrazza panoramica sul tetto.',
      tips: 'Proseguire oltre la Sala BHP lungo Ulica Elektryków verso i vecchi capannoni imperiali del Cantiere Cesarskiej (Stocznia Cesarska) per camminare direttamente ai piedi delle grandi gru navali.',
      practicalSummary:
        'Il complesso del Cantiere Navale e l’ECS sorgono a dieci minuti a piedi dalla stazione centrale di Danzica. Per l’accesso alla mostra permanente sulle rivolte del 1980 e alla Sala BHP verificare giorni di chiusura stagionale e tariffe sul sito ufficiale dell’ECS.'
    },
    curiosities: [
      'Le tavole originali in compensato su cui Maciej Grzywaczewski e Arkadiusz Rybicki trascrissero a mano i celebri "21 Postulati" appesi sulla Porta n. 2 nel 1980 sono esposte nell’ECS e iscritte nel registro UNESCO della Memoria del Mondo.',
      'Le pareti dell’ECS sono rivestite con lamiere d’acciaio Corten volutamente ossidate per evocare esattamente le fiancate delle grandi navi oceaniche sugli scali di costruzione.'
    ],
    nearbyPlaceIds: ['gdn-museo-seconda-guerra-mondiale', 'gdn-dlugi-targ', 'gdn-santa-maria']
  },
  {
    id: 'malbork-castello',
    cityId: 'malbork',
    voivodeshipId: 'pomerania',
    nameIt: 'Malbork: Castello teutonico',
    namePl: 'Zamek w Malborku',
    zone: 'Malbork e Basso Nogat',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    unesco: {
      officialName: 'Castello dell’Ordine Teutonico di Malbork',
      year: 1997,
      criterion: 'Criterio (ii)(iii)(iv) — suprema espressione della fortezza gotica conventuale in mattoni rossi e capolavoro di ingegneria difensiva medievale sul fiume Nogat.',
    },
    lat: 54.0398,
    lon: 19.0278,
    description: {
      presentation:
        'Steso lungo la riva destra del fiume Nogat con una massa monumentale di mattoni rossi che si riflette per centinaia di metri nelle acque calme del braccio orientale del delta della Vistola, il Castello Teutonico di Malbork (Marienburg) è la più celebre e imponente fortezza gotica in laterizio dell’Europa settentrionale e uno dei monumenti medievali più impressionanti del continente. Articolato in tre cinte concentriche autonome e collegate da fossati, ponti levatoi e bastioni — il Basso Castello di servizio, il Castello Medio di rappresentanza e l’austero Castello Alto conventuale — questo capolavoro di ingegneria medievale ospitò per quasi centocinquant’anni il Gran Maestro e l’amministrazione centrale dello Stato monastico dei Cavalieri Teutonici. Entrare nei suoi cortili interni a portici gotici, salire lungo i camminamenti merlati e attraversare le monumentali sale a volta a stella significa leggere nella pietra cotta tutta l’organizzazione militare, religiosa ed economica del Medioevo baltico.',
      historicalContext:
        'Avviato attorno al 1274 dai Cavalieri Teutonici come sede di commenda sul fiume Nogat, il complesso acquisì rango capitale nel 1309 quando il Gran Maestro Siegfried von Feuchtwangen trasferì qui da Venezia il quartier generale dell’Ordine. Ampliato grandiosamente lungo tutto il Trecento fino a resistere all’assedio polacco-lituano dopo la sconfitta di Grunwald nel 1410, passò nel 1457 alla Corona di Polonia durante la Guerra dei Tredici Anni. Riscoperto dal romanticismo ottocentesco e restaurato da Conrad Steinbrecht, subì gravi bombardamenti nel 1945 e fu oggetto di un colossale restauro concluso nei decenni successivi.',
      artAndArchitecture:
        'Complesso tripartito gotico baltico in mattoni cotti (Zamek Niski, Zamek Średni, Zamek Wysoki) con possenti torri difensive, cinta muraria a più ordini, ponte fortificato, refettorio d’estate a colonna unica di granito e chiesa conventuale con portale d’oro.',
      visitExperience:
        'Visita grandiosa e immersiva di almeno mezza giornata lungo un percorso guidato (o con eccellente audioguida in italiano con geolocalizzazione automatica) tra cortili, camminamenti, cucine medievali, sale di rappresentanza e l’affaccio sul Nogat.'
    },
    highlights: [
      {
        title: 'Castello Alto (Zamek Wysoki) e Cortile del Chiostro',
        detail:
          'Il nucleo più antico e sacro dei cavalieri-monaci racchiude attorno al chiostro gotico a doppio ordine il dormitorio, la sala capitolare, la cucina e la Chiesa di Santa Maria con il celebre Portale d’Oro in terracotta invetriata.'
      },
      {
        title: 'Palazzo dei Gran Maestri e Grande Refettorio (Castello Medio)',
        detail:
          'Nel Castello Medio si aprono le stanze private riscaldate a ipocausto del Gran Maestro e soprattutto lo straordinario Refettorio Estivo a tre campate rette da un’unica, slanciatissima colonna centrale di granito.'
      },
      {
        title: 'Cinta Esterna e Torre Sanitaria ("Gdanisko")',
        detail:
          'Un’imponente galleria coperta su alti archi in mattoni conduce dal Castello Alto a una torre isolata costruita direttamente sopra le acque correnti del canale di derivazione, straordinario esempio d’ingegneria igienica medievale.'
      }
    ],
    practical: {
      recommendedTime: '3–4 ore',
      locationAndAccess: 'Ulica Starościńska 1 a Malbork, a circa 60 km a sud-est di Danzica.',
      publicTransport: 'Collegamenti ferroviari frequenti e rapidissimi (30–50 minuti con treni PKP Intercity o regionali Polregio) dalla stazione Gdańsk Główny a Malbork, poi 15 minuti a piedi fino al castello.',
      openingHoursNote: 'Aperto tutto l’anno (il percorso completo degli interni chiude di norma il lunedì, lasciando visitabile l’itinerario esterno sui cortili). Verificare orari estivi e invernali sul sito ufficiale.',
      ticketsNote: 'Biglietto a pagamento comprensivo di audioguida o visita guidata; è raccomandato l’acquisto anticipato online nei mesi estivi e festivi. Verificare sul sito ufficiale.',
      officialSite: 'https://zamek.malbork.pl',
      accessibility: 'I grandi cortili in pietra sono parzialmente accessibili con percorsi dedicati; tuttavia scale ripide e soglie medievali impediscono l’accesso in carrozzina a molti ambienti interni del Castello Alto e delle torri.',
      tips: 'Prendere un treno mattutino da Danzica per entrare tra i primi turni delle 9:00 e attraversare il ponte pedonale sulla riva opposta del Nogat prima o dopo la visita per scattare la fotografia panoramica più iconica dell’intero complesso.',
      practicalSummary:
        'Il Castello di Malbork dista appena 40–50 minuti di treno da Danzica e richiede almeno tre ore di visita. Il percorso interno segue orari stagionali con chiusura ridotta il lunedì: verificare tariffe, turni e prenotazione online sul sito ufficiale.'
    },
    curiosities: [
      'Il complesso di Malbork copre un’estensione di oltre venti ettari ed è spesso citato come la più grande fortezza in mattoni mai costruita dall’uomo (primato spesso riportato che merita comunque precisazione sulle diverse misurazioni fra area cintata e volume costruito).',
      'I Cavalieri Teutonici utilizzavano un ingegnoso sistema di riscaldamento a ipocausto sotto i pavimenti delle sale principali del Palazzo dei Gran Maestri per sopravvivere ai rigidi inverni prussiani.'
    ],
    nearbyPlaceIds: ['malbork-museo-del-castello', 'malbork-riva-del-nogat', 'gdn-dlugi-targ']
  },
  {
    id: 'malbork-museo-del-castello',
    cityId: 'malbork',
    voivodeshipId: 'pomerania',
    nameIt: 'Malbork: Museo del castello',
    namePl: 'Muzeum Zamkowe w Malborku',
    zone: 'Malbork e Basso Nogat',
    type: 'museo',
    stars: 2,
    categories: ['storico'],
    lat: 54.0394,
    lon: 19.0289,
    description: {
      presentation:
        'Ospitato all’interno delle grandiose ali storiche del Castello Medio e del Castello Alto di Malbork, il Museo del Castello (Muzeum Zamkowe w Malborku) conserva ed espone una delle raccolte più ricche e affascinanti della Polonia settentrionale, permettendo di passare dall’architettura militare nuda e cruda alla cultura materiale, artistica e artigianale della Prussia medievale e moderna. Accanto all’armeria storica ricca di spade teutoniche, balestre, elmi e cannoni d’assedio e alle sale dedicate alla scultura gotica lignea e alle monete dell’Ordine, il museo custodisce un autentico fiore all’occhiello mondiale: la straordinaria Collezione Storica dell’Ambra, allestita negli ambienti voltati del Castello Medio con oltre duemila pezzi fra grezzi con inclusioni preistoriche, stipi barocche intarsiate di Danzica e capolavori contemporanei.',
      historicalContext:
        'Istituito ufficialmente il 1° gennaio 1961 per tutelare l’immenso complesso monumentale in corso di restauro dopo le distruzioni belliche del 1945 e gestire le collezioni storiche, il Muzeum Zamkowe ha recuperato e ampliato nei decenni raccolte d’arte sacra pomerana, armi medievali, ceramiche e soprattutto la celebre collezione sull’ambra baltica iniziata negli anni Sessanta.',
      artAndArchitecture:
        'Esposizioni permanenti tematiche integrate direttamente negli ambienti storici gotici a volte ogivali e costolonate del Castello Medio e del Castello Alto.',
      visitExperience:
        'Incluso nel circuito di visita principale del castello, arricchisce la passeggiata tra le sale con oggetti preziosi di altissima leggibilità, particolarmente affascinanti nella sezione dell’ambra e dell’armeria.'
    },
    highlights: [
      {
        title: 'Collezione Storica dell’Ambra ("Konteksty")',
        detail:
          'Una delle collezioni più importanti al mondo dedicate all’"oro del Baltico", con splendidi scrigni seicenteschi di scuola danzichese, scacchi in ambra, posate barocche e antiche inclusioni fossili di insetti.'
      },
      {
        title: 'Armeria Medievale e Strumenti d’Assedio',
        detail:
          'Nelle sale basse sono esposte corazze, elmi con celata a punta, spade a due mani, balestre da postazione e palle di pietra usate negli assedi del 1410 e del 1457.'
      },
      {
        title: 'Mostra di Scultura Gotica, Vetrate e Numismatica',
        detail:
          'Testimonianze dell’oreficeria religiosa, capitelli scolpiti salvati dalle distruzioni belliche e il tesoro di bratteati e monete coniate dalla zecca dell’Ordine Teutonico.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore (integrate nella visita complessiva al castello)',
      locationAndAccess: 'All’interno delle sale espositive del Castello di Malbork, ulica Starościńska 1.',
      publicTransport: '15 minuti a piedi dalla stazione ferroviaria di Malbork.',
      openingHoursNote: 'Segue il calendario d’apertura dell’itinerario storico interno del Castello (le collezioni museali interne chiudono di norma il lunedì). Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso alle esposizioni museali è generalmente incluso nel biglietto dell’itinerario storico principale del Castello. Verificare sul sito ufficiale.',
      officialSite: 'https://zamek.malbork.pl',
      accessibility: 'Alcune sale espositive al piano terreno (come le sezioni lapidee e alcune sale di servizio) sono più facilmente raggiungibili, mentre altre collezioni nei piani rialzati richiedono scale storiche.',
      tips: 'Dedicare sufficiente tempo alla sezione dedicata all’ambra nella seconda parte del percorso storico, senza affrettarla dopo aver già speso molte energie nel Castello Alto.',
      practicalSummary:
        'Le collezioni del Museo del Castello sono distribuite dentro le sale storiche di Malbork e si visitano con il biglietto principale dell’itinerario storico (chiusura settimanale ordinaria degli interni il lunedì). Consultare orari stagionali e dettagli espositivi sul sito ufficiale.'
    },
    curiosities: [
      'L’Ordine Teutonico deteneva per secoli un rigido monopolio sulla raccolta dell’ambra sulle coste baltiche della Sambia e della Pomerania: chi ne raccoglieva o vendeva senza licenza rischiava pene severissime.'
    ],
    nearbyPlaceIds: ['malbork-castello', 'malbork-riva-del-nogat', 'gdn-dlugi-targ']
  },
  {
    id: 'malbork-riva-del-nogat',
    cityId: 'malbork',
    voivodeshipId: 'pomerania',
    nameIt: 'Malbork: Riva del Nogat',
    namePl: 'Bulwar nad Nogatem',
    zone: 'Malbork e Basso Nogat',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 54.0412,
    lon: 19.0235,
    description: {
      presentation:
        'Appena fuori dalle possenti mura occidentali del Castello di Malbork scorre lento e largo il fiume Nogat, braccio orientale del delta della Vistola che per sette secoli funse insieme da fosso naturale protettivo e da arteria di rifornimento fluviale per i Cavalieri Teutonici. Oggi entrambe le sponde del fiume sono state trasformate in piacevoli passeggiate verdi alberate: il moderno Bulwar nad Nogatem lungo la riva destra costeggia la base dei bastioni medievali con imbarcaderi turistici per brevi crociere fluviali, mentre attraversando il ponte pedonale in ferro verso la sponda sinistra si apre la celebre prospettiva frontale sull’intera facciata occidentale del castello. Soprattutto nelle ore tarde del pomeriggio, quando il sole calante illumina di rosso intenso i mattoni gotici e l’acqua placida riflette le torri, questa riva regala lo scorcio più fotografato dell’intera Pomerania.',
      historicalContext:
        'Storicamente navigabile dalle chiatte commerciali che risalivano dalla Laguna della Vistola, il Nogat fu regolato con chiuse e dighe all’inizio del Novecento per evitare inondazioni nel bassopiano delle Żuławy e trasformare i margini urbani di Malbork in parco fluviale e approdo turistico.',
      artAndArchitecture:
        'Passeggiata naturalistico-paesaggistica e lungofiume dotato di pontili galleggianti, passerella pedonale sul fiume e punti belvedere frontali sul fronte occidentale della fortezza UNESCO.',
      visitExperience:
        'Passeggiata rilassante e gratuita ideale per concludere la giornata a Malbork, magari sostando su una panchina sulla sponda sinistra o concedendosi un’uscita estiva in battello sotto le mura.'
    },
    highlights: [
      {
        title: 'Punto Panoramico sulla Sponda Sinistra',
        detail:
          'Oltrepassando il ponte pedonale a valle del castello si raggiunge la banchina erbosa opposta, l’unico punto da cui l’intera cortina occidentale di quasi trecento metri entra in una singola inquadratura senza ostacoli.'
      },
      {
        title: 'Passeggiata ai Piedi dei Bastioni Occidentali',
        detail:
          'Il lungofiume lungo ul. Wałowa sfiora la Torre Gdanisko e le mura fluviali del Castello Medio e Alto, permettendo di misurare da vicino l’altezza vertiginosa delle cortine in mattoni.'
      },
      {
        title: 'Escursioni in Battello sul Nogat (stagionali)',
        detail:
          'Nei mesi estivi dal molo turistico sotto il castello partono piccoli battelli per brevi navigazioni lungo le rive verdeggianti delle Żuławy.'
      }
    ],
    practical: {
      recommendedTime: '30–45 minuti',
      locationAndAccess: 'Immediatamente a ovest delle mura del Castello di Malbork e sulla riva opposta raggiungibile dal ponte pedonale (Mostek na Nogacie).',
      publicTransport: '15–20 minuti a piedi dalla stazione ferroviaria di Malbork attraverso il parco o il centro.',
      openingHoursNote: 'Area pubblica e passeggiata fluviale sempre accessibili 24 ore su 24 tutto l’anno.',
      ticketsNote: 'Accesso completamente gratuito (eventuali gite estive in battello a pagamento).',
      officialSite: 'https://www.visitmalbork.pl',
      accessibility: 'Viale lungofiume pianeggiante e pavimentato su entrambe le sponde, facilmente percorribile da tutti.',
      tips: 'Tornare sul lato opposto del fiume mezz’ora prima del tramonto o subito dopo il crepuscolo, quando i riflettori accendono l’intero profilo del Castello di Malbork sullo specchio scuro del Nogat.',
      practicalSummary:
        'La riva del Nogat corre gratuitamente ai piedi del Castello di Malbork ed è accessibile in qualsiasi momento dell’anno attraversando il ponte pedonale per raggiungere i migliori punti panoramici sulla facciata fluviale.'
    },
    curiosities: [
      'La forma stessa della grande ansa del Nogat guidò la costruzione asimmetrica del Castello di Malbork, che dovette adattare le proprie cortine occidentali alla curva naturale della sponda sabbiosa.'
    ],
    nearbyPlaceIds: ['malbork-castello', 'malbork-museo-del-castello']
  },
  {
    id: 'sopot-molo-gdynia',
    cityId: 'sopot-gdynia',
    voivodeshipId: 'pomerania',
    nameIt: 'Sopot: Molo',
    namePl: 'Molo',
    zone: 'Costa della Tripla Città: Sopot e Gdynia',
    type: 'natura',
    stars: 2,
    categories: ['ambientale'],
    verificationNote: 'Da verificare il primato di "molo di legno più lungo d\'Europa".',
    lat: 54.4472,
    lon: 18.5750,
    description: {
      presentation:
        'Prolungamento scenografico dell’elegante passeggiata termale di Bohaterów Monte Cassino ("Monciak") sulla costa sabbiosa del Golfo di Danzica, il celebre Molo di Sopot (Molo im. Jana Pawła II) si protende nelle acque del Mar Baltico per oltre cinquecento metri su robuste palafitte di legno verniciate di bianco, affiancato alla radice dalla grande piazza termale di Skwer Kuracyjny e dal neobarocco Grand Hotel. Fin dai primi decenni del XIX secolo, quando il medico franco-alsaziano Jean Haffner fondò qui lo stabilimento balneare, passeggiare sopra le onde tra panchine in legno, lampioni bianchi e gabbiani baltici è diventato il rito irrinunciabile della villeggiatura marina polacca. La brezza al largo dell’estremità del molo — dove sorge oggi anche una moderna marina per yacht e imbarcazioni a vela — regala un panorama continuo sulle spiagge dorate della Tripla Città, dal profilo di Danzica a sud fino alle scogliere verdi di Orłowo a nord.',
      historicalContext:
        'La prima passerella lignea lunga appena 31,5 metri venne costruita nel 1827 proprio per iniziativa del dottor Jean Georg Haffner come pontile per i bagnanti del suo stabilimento curativo. Esteso progressivamente a 150 metri sul finire dell’Ottocento e portato all’attuale lunghezza complessiva di 511,5 metri (di cui circa 458 metri direttamente sul mare) in occasione del centenario della città termale nel 1928, il molo ha resistito a tempeste invernali e conflitti diventando il monumento balneare simbolo di Sopot.',
      artAndArchitecture:
        'Imponente pontile marittimo in legname di pino e rovere lungo complessivamente 511,5 metri con testata d’attracco ampliata, pergola e piazza d’accesso Skwer Kuracyjny con fontane e conchiglia concertistica.',
      visitExperience:
        'Passeggiata all’aria aperta sopra il Mar Baltico, con aria particolarmente ricca di iodio verso l’estremità marina, caffè panoramico alla testata e vista sugli yacht della marina.'
    },
    highlights: [
      {
        title: 'La Passeggiata sul Ponte in Legno di 511 Metri sul Baltico',
        detail:
          'Percorrendo l’ampia piattaforma in assi di legno si lascia alle spalle il brusio della spiaggia per immergersi nella quiete aperta della baia di Danzica, respirando aria marina pura.'
      },
      {
        title: 'Marina di Sopot e Vista sul Grand Hotel (1927)',
        detail:
          'Dalla testata meridionale si ammirano gli alberi delle barche a vela nella marina portuale mentre, voltandosi verso terra, domina la silhouette monumentale dell’antico Kasino-Hotel (Sofitel Grand Sopot) sul litorale.'
      },
      {
        title: 'Skwer Kuracyjny e Conchiglia Termale d’Ingresso',
        detail:
          'Subito prima dei tornelli del molo, la piazza termale con la vecchia Casa di Cura, la fonte termale salina e la Torre del Faro panoramica forma il salotto balneare di Sopot.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Skwer Kuracyjny al termine di Aleja Bohaterów Monte Cassino, sul lungomare centrale di Sopot.',
      publicTransport: 'Collegamento frequentissimo tramite i treni urbani SKM da Gdańsk Główny (20 min) e da Gdynia Główna (12 min) fino alla stazione di Sopot, poi 10 minuti a piedi lungo "Monciak" verso il mare.',
      openingHoursNote: 'Il molo è aperto tutto l’anno (con ingresso regolamentato e biglietto di norma dalla primavera a ottobre; accesso libero nella bassa stagione autunnale e invernale salvo tempeste). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso nella stagione turistica (generalmente da aprile a settembre/ottobre); gratuito nei mesi invernali. Verificare sul sito ufficiale.',
      officialSite: 'https://molo.sopot.pl',
      accessibility: 'Superficie lignea interamente pianeggiante e accessibile senza scalini dalla piazza Skwer Kuracyjny fino alla punta sul mare.',
      tips: 'Salire sulla vicina Torre panoramica del vecchio stabilimento balneare (Latarnia Morska) lato mare subito a nord del molo per una veduta dall’alto sulla lunga passerella bianca proiettata nel Baltico.',
      practicalSummary:
        'Il Molo di Sopot dista dieci minuti a piedi dalla stazione SKM di Sopot lungo la via pedonale centrale. L’accesso è gratuito in inverno e a biglietto nella stagione balneare: verificare tariffe e calendario esatto sul sito ufficiale.'
    },
    curiosities: [
      'A Sopot il molo è spesso presentato come "il molo in legno più lungo d’Europa" (affermazione comune da verificare in rapporto ad altri pontili storici o ristrutturati europei, comunque sicuramente il maggiore sul Mar Baltico).',
      'La concentrazione di iodio all’estremità più avanzata sul mare del molo è misurata come significativamente più elevata rispetto alla linea di battigia sulla spiaggia.'
    ],
    nearbyPlaceIds: ['sopot-casa-storta', 'sopot-casa-di-lech-walesa', 'gdynia-orlowo-e-scogliera']
  },
  {
    id: 'sopot-casa-storta',
    cityId: 'sopot-gdynia',
    voivodeshipId: 'pomerania',
    nameIt: 'Sopot: Casa storta',
    namePl: 'Krzywy Domek',
    zone: 'Costa della Tripla Città: Sopot e Gdynia',
    type: 'monumento',
    stars: 1,
    categories: ['artistico'],
    lat: 54.4441,
    lon: 18.5668,
    description: {
      presentation:
        'Lungo il vivace viale pedonale di Aleja Bohaterów Monte Cassino a Sopot, tra eleganti edifici termali di fine Ottocento e primo Novecento, spicca l’inconfondibile profilo ondulato di Krzywy Domek ("la Casa Storta"), una delle architetture contemporanee più stravaganti e fotografate di tutta la Polonia. Progettata nel 2003–2004 dagli architetti Szotyńscy & Zaleski su dichiarata ispirazione alle illustrazioni fiabesche di Jan Marcin Szancer e ai disegni surreali di Per Dahlberg, la facciata pare sciogliersi al sole come cera colorata: finestre sagomate a goccia, infissi curvi in legno, porte ondulate e un tetto rivestito di scandole smaltate verde-azzurre che richiamano le squame di un drago marino si fondono in un volume senza una sola linea retta. Dietro la bizzarra pelle esterna si cela un moderno centro commerciale e di intrattenimento ("Centrum Haffnera") con caffè e piccoli locali.',
      historicalContext:
        'Completata all’inizio del 2004 al civico 53 della celebre via pedonale "Monciak" come ampliamento contemporaneo di un complesso commerciale urbano, Krzywy Domek ottenne immediatamente risonanza mediatica internazionale, venendo inclusa in numerose classifiche internazionali dedicate agli edifici più insoliti dell’architettura contemporanea.',
      artAndArchitecture:
        'Architettura postmoderna e decostruttivista figurativa a facciata ondulata in cemento, legno incurvato, vetri colorati e copertura a scandole smaltate policrome su stile illustrativo fiabesco.',
      visitExperience:
        'Sosta fotografica rapida e curiosa nel cuore dello struscio di Sopot scendendo dalla stazione ferroviaria verso il Molo.'
    },
    highlights: [
      {
        title: 'La Facciata Liquida ispirata alle Fiabe di Szancer',
        detail:
          'Ogni finestra, arco del portone e comignolo segue una curva sinuosa disegnata a mano libera per evocare l’atmosfera ludica e onirica di un villaggio delle fiabe nordiche.'
      },
      {
        title: 'Il Tetto a Squame Policrome sul "Monciak"',
        detail:
          'Le tegole metalliche e smaltate verdi e blu riflettono la luce del cielo baltico creando un contrasto vivace rispetto alle facciate eclettiche ottocentesche circostanti.'
      },
      {
        title: 'Atrio Interno e "Muro della Fama"',
        detail:
          'All’interno del passaggio commerciale, le pareti raccolgono targhe e firme di celebri musicisti, registi e artisti polacchi ospiti del Festival della Canzone di Sopot.'
      }
    ],
    practical: {
      recommendedTime: '15–20 minuti',
      locationAndAccess: 'Ulica Bohaterów Monte Cassino 53, lungo il viale pedonale che unisce la stazione ferroviaria al Molo di Sopot.',
      publicTransport: '5 minuti a piedi in discesa dalla stazione dei treni SKM di Sopot.',
      openingHoursNote: 'La facciata esterna su strada è sempre visibile 24 ore su 24; la galleria commerciale interna apre quotidianamente con orari di negozi e caffè. Verificare sul sito ufficiale.',
      ticketsNote: 'Visita esterna e passaggio interno completamente gratuiti.',
      officialSite: 'https://krzywydomek.info',
      accessibility: 'Collocata su un viale pedonale lastricato e leggermente inclinato verso il mare, privo di gradini esterni.',
      tips: 'Osservare la facciata anche da leggermente di lato e alla sera, quando le luci calde filtrano dalle finestre ricurve esaltando l’effetto tridimensionale delle onde murarie.',
      practicalSummary:
        'Krzywy Domek si trova esattamente lungo il percorso pedonale tra la stazione SKM e il Molo di Sopot ed è visibile liberamente e gratuitamente a qualsiasi ora del giorno.'
    },
    curiosities: [
      'A differenza delle apparenze esteriori fiabesche, solo la "pelle" anteriore e la copertura dell’edificio sono ondulate: la struttura portante interna del centro commerciale segue normali piani orizzontali regolari.'
    ],
    nearbyPlaceIds: ['sopot-molo-gdynia', 'sopot-casa-di-lech-walesa', 'gdynia-orlowo-e-scogliera']
  },
  {
    id: 'sopot-casa-di-lech-walesa',
    cityId: 'sopot-gdynia',
    voivodeshipId: 'pomerania',
    nameIt: 'Sopot: Casa di Lech Wałęsa',
    namePl: 'Dom Lecha Wałęsy',
    zone: 'Costa della Tripla Città: Sopot e Gdynia',
    type: 'sito-storico',
    stars: 1,
    categories: ['storico'],
    lat: 54.4425,
    lon: 18.5492,
    description: {
      presentation:
        'Immersa nel silenzio residenziale dell’elegante quartiere verde di Górny Sopot, non lontano dai boschi collinari del Parco Paesaggistico della Tripla Città, una villa signorile novecentesca custodisce la memoria domestica del periodo successivo al Premio Nobel e alla fine del comunismo polacco: è la residenza familiare scelta negli anni Novanta da Lech Wałęsa, leader operaio di Solidarność e primo Presidente della Repubblica di Polonia eletto democraticamente dopo il 1989. A differenza della storica casa popolare nel quartiere di Zaspa a Danzica dove visse durante gli scioperi del 1980, la villa di Sopot rappresenta il luogo del ritorno alla vita privata dopo il mandato presidenziale al Belweder di Varsavia (1990–1995), restando tuttora una residenza privata immersa in un giardino recintato: la sua vista esterna completa con discrezione il percorso civile iniziato ai Cantieri Navali di Danzica.',
      historicalContext:
        'Dopo aver vissuto negli anni Ottanta nell’appartamento di un condominio a Danzica-Zaspa (dove ricevette nel 1983 l’annuncio del Nobel per la Pace) e successivamente nella villa di ul. Polanki a Danzica-Oliwa durante la transizione del 1988–1990, Lech Wałęsa e la moglie Danuta scelsero nella seconda metà degli anni Novanta questa tranquilla abitazione tra i viali alberati di Sopot come dimora stabile dopo la conclusione del mandato presidenziale.',
      artAndArchitecture:
        'Villa residenziale storica di inizio Novecento in stile termale-borghese della Tripla Città, immersa in un giardino alberato e protetta da recinzione privata.',
      visitExperience:
        'Tappa esterna discreta e riflessiva per gli appassionati di storia contemporanea che desiderano abbinare ai grandi monumenti pubblici di Danzica una passeggiata nei viali alberati di Górny Sopot (si prega di rispettare rigorosamente la privacy della famiglia residente).'
    },
    highlights: [
      {
        title: 'I Viali Storici di Górny Sopot',
        detail:
          'La strada e il quartiere circostante conservano suggestive ville eclettiche e in legno stile svizzero risalenti al periodo d’oro della stazione climatica tra Ottocento e primo Novecento.'
      },
      {
        title: 'Percorso della Memoria tra Danzica-Zaspa, Oliwa e Sopot',
        detail:
          'Permette di contestualizzare geograficamente la biografia del fondatore di Solidarność lungo i venti chilometri della Tripla Città baltica.'
      },
      {
        title: 'Vicinanza ai Sentieri del Bosco di Sopot',
        detail:
          'A pochissimi minuti a piedi verso l’entroterra iniziano le passeggiate collinari verso l’Opera Leśna (il celebre anfiteatro nel bosco) e i punti panoramici sul golfo.'
      }
    ],
    practical: {
      recommendedTime: '15–20 minuti (osservazione dall’esterno, con passeggiata nel quartiere di Górny Sopot)',
      locationAndAccess: 'Area residenziale di Górny Sopot (zona di ul. Kościuszki / ul. Polanki verso i boschi superiori di Sopot).',
      publicTransport: '10–12 minuti a piedi a monte della stazione ferroviaria SKM di Sopot.',
      openingHoursNote: 'Abitazione privata tuttora abitata: visibile esclusivamente dall’esterno dalla pubblica via in qualsiasi orario; non è aperta a visite interne.',
      ticketsNote: 'Nessun ingresso interno; passaggio pubblico esterno gratuito.',
      accessibility: 'Marciapiedi residenziali regolari in lieve pendenza rispetto alla stazione ferroviaria.',
      tips: 'Trattandosi di un’abitazione privata abitata e non di un museo pubblico, evitare soste invasive o fotografie ravvicinate verso le finestre, e proseguire subito verso il vicino viale alberato e l’Opera Leśna.',
      practicalSummary:
        'La villa di Lech Wałęsa a Sopot è una dimora privata abitata e non un museo aperto al pubblico: può essere osservata con discrezione solo dall’esterno durante una passeggiata nei viali storici di Górny Sopot, a pochi minuti a piedi dalla stazione SKM.'
    },
    curiosities: [
      'Come ricordato anche nelle note di verifica dell’elenco, diverse fonti confuse collocano erroneamente la residenza di Wałęsa a Gdynia o confondono le sue tre case storiche della Tripla Città: quella degli scioperi a Zaspa, la villa presidenziale di transizione a Danzica-Oliwa e l’attuale casa familiare a Sopot.'
    ],
    nearbyPlaceIds: ['sopot-molo-gdynia', 'sopot-casa-storta', 'gdn-solidarnosc']
  }
];
