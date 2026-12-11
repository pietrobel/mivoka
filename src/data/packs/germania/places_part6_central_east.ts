import { Place } from '../../../types/guide';

export const GERMAN_PLACES_PART6_CENTRAL_EAST: Place[] = [
  // ==================== DRESDA (+3 -> 9) ====================
  {
    id: 'dresda-hofkirche-katholische',
    cityId: 'dresda',
    voivodeshipId: 'sassonia',
    nameIt: 'Hofkirche Cattolica di Corte, Organo Silbermann e Augustusbrücke',
    namePl: 'Katholische Hofkirche (Kathedrale)',
    zone: 'Altstadt Barocca: Zwinger, Frauenkirche e Castello',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 51.0535,
    lon: 13.7374,
    highlights: [
      { title: 'Capolavoro del barocco italiano di Gaetano Chiaveri', detail: 'Navata circondata da un doppio ambulacro processionale e coronata da 78 statue in arenaria sulla balaustra del tetto.' },
      { title: 'Ultimo organo di Gottfried Silbermann (1755)', detail: 'Strumento barocco monumentale smontato e messo in salvo nel 1944, ancora oggi protagonista delle grandi messe e concerti.' },
      { title: 'Cripta dei Wettin con il cuore di Augusto il Forte', detail: 'Quarantanove sarcofagi reali sassoni tra cui l’urna bronzea custode del cuore di Augusto il Forte.' },
    ],
    curiosities: [
      'Poiché Augusto III volle costruire una cattedrale cattolica in una Sassonia luterana per celebrare l’elezione a re di Polonia, dovette aggirare l’opposizione cittadina inserendo dentro l’edificio uno stretto corridoio coperto continuo per le processioni interne anziché per le vie pubbliche.',
      'La leggenda locale racconta che l’urna col cuore del vigorosissimo Augusto il Forte — sepolto invece col corpo a Cracovia — batte ancora ogni volta che passa una bella donna.',
    ],
    galleryNotes: [
      { title: 'Sfilata di santi sul cielo dell’Elba', detail: 'Settantotto sculture alte tre metri e mezzo firmate da Lorenzo Mattielli scandiscono il profilo superiore sopra il fiume.' },
      { title: 'Pulpito rococò di Permoser', detail: 'Intaglio ligneo bianco e oro di Balthasar Permoser salvato miracolosamente dalle fiamme del febbraio 1945.' },
    ],
    description: {
      presentation:
        'Affacciata direttamente sulla riva dell’Elba davanti al Ponte di Augusto, tra il Teatro Semperoper e il Castello Reale, la Cattedrale Cattolica della Santissima Trinità (Hofkirche) è l’ultimo grande edificio sacro del barocco italiano a nord delle Alpi e la chiesa più vasta della Sassonia.',
      historicalContext:
        'Dopo la conversione al cattolicesimo di Augusto il Forte nel 1697 per salire al trono di Polonia-Lituania, suo figlio Federico Augusto II volle dare alla corte cattolica sassone un tempio grandioso che competesse con la luterana Frauenkirche. Chiamato da Roma l’architetto Gaetano Chiaveri, i lavori proseguirono tra il 1739 e il 1755 con l’impiego di maestranze italiane e boeme. Gravemente devastata dai bombardamenti del 13 febbraio 1945, la chiesa fu pazientemente ricostruita fino al 1965 recuperando l’organo Silbermann messo al sicuro in tempo.',
      artAndArchitecture:
        'La facciata slanciata e mossa si articola attorno al campanile centrale a quattro piani rastremati alto ottantacinque metri, collegato direttamente al Castello Reale tramite un elegante cavalcavia barocco pensile sopra la strada. Tutto attorno al coronamento delle navate svettano settantotto imponenti statue di santi e apostoli scolpite in arenaria da Lorenzo Mattielli. L’interno luminoso sorprende per l’alto deambulatorio ellittico chiuso che circonda la navata, il pulpito scolpito da Balthasar Permoser, la grande tela dell’Ascensione di Anton Raphael Mengs e l’immenso organo a 47 registri di Gottfried Silbermann.',
      visitExperience:
        'Entrare nella Hofkirche tra la visita dello Zwinger e il passaggio sotto la Terrazza di Brühl richiede circa mezz’ora ma regala un’impressione indimenticabile di chiarezza spaziale barocca; subito fuori sul ponte pedonale e tranviario dell’Augustusbrücke conviene voltarsi indietro per cogliere la celebre veduta dipinta da Bernardo Bellotto («Canaletto») sull’intero fronte monumentale dell’Elba.',
    },
    practical: {
      recommendedTime: '45–60 min',
      locationAndAccess: 'Schloßstraße 24, tra la Theaterplatz e l’ingresso dell’Augustusbrücke.',
      publicTransport: 'Tram 1/2/4/8/9 fermata Theaterplatz o Schlossplatz.',
      openingHoursNote: 'Lun–gio e sab 9:00–17:00, ven 13:00–17:00, dom 12:00–17:00 (attenzione orari liturgici).',
      ticketsNote: 'Ingresso gratuito (offerta suggerita).',
      officialSite: 'https://www.bistum-dresden-meissen.de',
      accessibility: 'Navata e ingresso lato Schlossplatz completamente accessibili senza gradini.',
      tips: 'Fermarsi sulle arcate dell’Augustusbrücke o sulla riva nord (Königsufer) al tramonto per ammirare lo stesso identico profilo immortalato dal Canaletto nel 1748.',
    },
  },
  {
    id: 'dresda-neustadt-pfunds-molkerei',
    cityId: 'dresda',
    voivodeshipId: 'sassonia',
    nameIt: 'Quartiere di Neustadt, Kunsthofpassage e Latteria Pfunds Molkerei',
    namePl: 'Dresdner Neustadt, Kunsthofpassage & Pfunds Molkerei',
    zone: 'Altstadt Barocca e Rive dell’Elba',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.0663,
    lon: 13.7549,
    highlights: [
      { title: 'Latteria «più bella del mondo» (Pfunds Molkerei)', detail: 'Bottega storica del 1892 interamente rivestita dal pavimento al soffitto di piastrelle maiolicate neorinascimentali di Villeroy & Boch.' },
      { title: 'Cortili d’arte della Kunsthofpassage', detail: 'Cinque corti interne poetiche tra cui l’edificio azzurro degli imbuti musicali che suonano quando piove («Hof der Elemente»).' },
      { title: 'Königstraße Barocca e Cavaliere d’Oro', detail: 'Il quartiere settecentesco risparmiato in parte dai bombardamenti tra palazzi nobiliari, gallerie e caffè indipendenti.' },
    ],
    curiosities: [
      'Quando piove forte a Dresda, le grondaie metalliche a forma di tromboni e imbuti lungo la facciata blu della Corte degli Elementi eseguono una vera sinfonia d’acqua per i passanti.',
      'Nel 1998 il Guinness dei Primati inserì ufficialmente la Pfunds Molkerei nella propria lista come «latteria più bella del mondo», aperta tuttora come negozio di formaggi e latticini sassoni.',
    ],
    galleryNotes: [
      { title: 'Maioliche dipinte a mano nella latteria', detail: 'Putti, mucche, scene pastorali e motivi floreali rivestono ogni centimetro del negozio ottocentesco.' },
      { title: 'Facciata musicale azzurra della Neustadt', detail: 'Tubazioni tortuose in zinco e rame corrono sopra l’intonaco blu elettrico accanto alla Corte degli Animali e della Luce.' },
    ],
    description: {
      presentation:
        'Attraversando l’Elba verso la sponda settentrionale si abbandona l’atmosfera palaziale della Altstadt entrando nella vivace e sorprendente Dresdner Neustadt, dove l’eleganza barocca della Königstraße convive con il quartiere bohemien e artistico dell’Äußere Neustadt.',
      historicalContext:
        'Ricostruita con ordine geometrico dopo un grande incendio del 1685 sotto la guida di Augusto il Forte attorno alla statua equestre dorata del «Goldener Reiter», la Innere Neustadt conservò gran parte delle proprie case settecentesche. Più a nord, l’ottocentesca Äußere Neustadt sopravvisse intatta ai raid del 1945 diventando negli anni della RDT e del post-1989 il laboratorio artistico, musicale e gastronomico più vivo della città.',
      artAndArchitecture:
        'Lungo la Hauptstraße e la Königstraße sfilano eleganti residenze barocche e il Palazzo Giapponese sul giardino dell’Elba. Addentrandosi poi tra Görlitzer Straße e Alaunstraße si scopre la giocosa Kunsthofpassage, cinque corti intercomunicanti ripensate negli anni Novanta da giovani artisti con facciate dedicate alla Luce, alle Metamorfosi, agli Animali e soprattutto alla celebre facciata azzurra musicale degli Elementi. Pochi minuti a est su Bautzner Straße splende infine il capolavoro artigianale del 1892 della Pfunds Molkerei in maioliche Villeroy & Boch dipinte a mano.',
      visitExperience:
        'La Neustadt è il contrappunto indispensabile dopo la giornata nei grandi musei del centro: pomeriggio rilassato lungo i viali della Königstraße verso l’Elba, tappa fotografica e acquisto di formaggi locali o latticello fresco alla Pfunds Molkerei, passeggiata tra i negozietti e i murales della Kunsthofpassage e cena in una delle decine di osterie internazionali tra Louisenstraße e Alaunstraße.',
    },
    practical: {
      recommendedTime: '2–2,5 ore',
      locationAndAccess: 'Görlitzer Straße 21-25 (Kunsthofpassage) e Bautzner Straße 79 (Pfunds Molkerei), a nord dell’Elba.',
      publicTransport: 'Tram 11 da Postplatz/Bahnhof Neustadt direttamente fino a Bautzner/Rothenburger Straße (per Pfunds) o Tram 13 a Görlitzer Straße.',
      openingHoursNote: 'Kunsthofpassage 8:00–22:00; Pfunds Molkerei lun–sab 10:00–18:00, dom 10:00–15:00.',
      ticketsNote: 'Ingresso gratuito sia ai cortili sia alla bottega Pfunds Molkerei (degustazioni e acquisti a parte).',
      officialSite: 'https://www.pfunds.de',
      accessibility: 'Vie della Neustadt, cortili della Kunsthofpassage e accesso alla latteria pianeggianti.',
      tips: 'Alla Pfunds Molkerei è possibile salire al piccolo caffè-degustazione al primo piano per ammirare dall’alto le decorazioni ceramiche e assaggiare una fetta di Eierschecke sassone.',
    },
  },
  {
    id: 'dresda-blaues-wunder-loschwitz',
    cityId: 'dresda',
    voivodeshipId: 'sassonia',
    nameIt: 'Ponte «Meraviglia Blu», Funicolare di Loschwitz e Castelli sull’Elba',
    namePl: 'Blaues Wunder, Schwebebahn & Elbschlösser',
    zone: 'Natura sull’Elba: Bastei e Castelli Fluviali',
    type: 'monumento',
    stars: 2,
    categories: ['ambientale', 'artistico'],
    lat: 51.0531,
    lon: 13.8101,
    highlights: [
      { title: 'Ponte «Blaues Wunder» del 1893', detail: 'Ardito ponte metallico a travatura reticolare senza pilastri nell’alveo centrale del fiume, dipinto d’azzurro cielo.' },
      { title: 'Ferrovia sospesa Schwebebahn del 1901', detail: 'La più antica monorotaia sospesa di montagna al mondo ancora in servizio sulle pendici boscose di Loschwitz.' },
      { title: 'Tre Castelli e Battelli a Vapore dell’Elba', detail: 'I palazzi ottocenteschi di Albrechtsberg, Lingnerschloss e Eckberg con i loro vigneti affacciati sui piroscafi a ruote storici.' },
    ],
    curiosities: [
      'Il ponte di Loschwitz fu battezzato subito «Blaues Wunder» (Meraviglia Blu) sia per l’ardita luce libera di 141 metri sull’acqua considerata miracolosa nel 1893 sia per il caratteristico colore azzurro.',
      'La flotta bianca della Sächsische Dampfschiffahrt che attracca proprio al molo ai piedi del Blaues Wunder gestisce la più antica e grande collezione di battelli a vapore con ruote a pale ancora attivi al mondo.',
    ],
    galleryNotes: [
      { title: 'Merletto d’acciaio celeste sul fiume', detail: 'Dalla riva destra di Loschwitz il profilo simmetrico a ponte levatoio del Blaues Wunder incornicia le ville ottocentesche di Blasewitz.' },
      { title: 'Terrazze dei castelli tra le vigne', detail: 'Sotto i bastioni del Lingnerschloss e del Castello d’Albrechtsberg scendono filari di vigne fino alle praterie sull’Elba.' },
    ],
    description: {
      presentation:
        'Risalendo la valle dell’Elba cinque chilometri a monte rispetto al centro barocco, Dresda cambia completamente respiro diventando un verde anfiteatro di ville nobiliari, vigneti a terrazza, tre castelli ottocenteschi e ardite opere d’ingegneria di fine Ottocento attorno al celebre ponte del «Blaues Wunder».',
      historicalContext:
        'Nell’Ottocento i colli soleggiati tra Loschwitz e il Weißer Hirsch divennero la riviera residenziale di aristocratici, scrittori (Schiller qui scrisse parte del «Don Carlos») e industriali, punteggiata dai tre Elbschlösser costruiti tra il 1850 e il 1861 e collegata alla città nel 1893 dal celebre ponte in acciaio azzurro progettato da Claus Köpcke e nel 1901 dalle due storiche funicolari di collina.',
      artAndArchitecture:
        'Il Blaues Wunder collega i quartieri di Blasewitz e Loschwitz con un’imponente struttura reticolare in ferro azzurro di 280 metri priva di piloni nel letto navigabile principale. Sul versante di Loschwitz la stazione a monte della Schwebebahn — ferrovia sospesa a monorotaia pensile lunga 274 metri — apre una terrazza panoramica sensazionale su tutta la valle dell’Elba fino ai profili della Svizzera Sassone, mentre la vicina funicolare Standseilbahn sale fino allo storico quartiere liberty di Weißer Hirsch. Lungo il pendio verso il centro s’incontrano poi le logge italiane dello Schloss Albrechtsberg, il Lingnerschloss (con caffè panoramico) e il neogotico Schloss Eckberg.',
      visitExperience:
        'Il percorso ideale è raggiungere in battello a vapore storico dal Terrassenufer del centro il molo di Blasewitz/Loschwitz, attraversare a piedi il Blaues Wunder, prendere la breve e adrenalinica salita della monorotaia sospesa Schwebebahn per godersi il panorama dal belvedere sull’Elba e rientrare in centro passeggiando in discesa attraverso i parchi e i vigneti dei tre Castelli sull’Elba.',
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Körnerplatz / Pillnitzer Landstraße 5 (Loschwitz, stazione Schwebebahn) e Bautzner Straße 130 (Castelli sull’Elba).',
      publicTransport: 'Tram 6 o 12 fino a Schillerplatz (lato Blasewitz del ponte), oppure Tram 11 fino a Elbschlösser / Mordgrundbrücke; battelli Sächsische Dampfschiffahrt dal centro.',
      openingHoursNote: 'Ponte sempre accessibile; Schwebebahn e funicolare attive tutto l’anno (estate ca. 9:30–20:00, inverno orari ridotti); giardini dei Castelli aperti tutti i giorni.',
      ticketsNote: 'Ponte e parchi dei Castelli gratuiti; corsa a/r sulla Schwebebahn circa 6–7 euro.',
      officialSite: 'https://www.dvb.de',
      accessibility: 'Sia il ponte Blaues Wunder sia i parchi superiori dei castelli hanno sentieri piani; le cabine della Schwebebahn hanno accesso assistito.',
      tips: 'Fermarsi allo storico caffè-ristorante «Schillergarten» esattamente ai piedi del ponte Blaues Wunder sul lato di Blasewitz oppure nella terrazza viticola del Lingnerschloss.',
    },
  },

  // ==================== LIPSIA (+3 -> 8) ====================
  {
    id: 'lipsia-mdbk-mendelssohn',
    cityId: 'lipsia',
    voivodeshipId: 'sassonia',
    nameIt: 'Museo delle Arti Figurative (MdbK) e Casa di Felix Mendelssohn',
    namePl: 'Museum der bildenden Künste & Mendelssohn-Haus',
    zone: 'Centro Storico, Musica e Nikolaikirche',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 51.3426,
    lon: 12.3752,
    highlights: [
      { title: 'Cubo vetrato del MdbK con tre corti sospese', detail: 'Architettura contemporanea mozzafiato su Katharinenstraße con oltre tremila opere dal XV secolo a Neo Rauch.' },
      { title: 'L’«Isola dei Morti» di Arnold Böcklin e Max Klinger', detail: 'Tele simboliste celebri in tutto il mondo insieme alla monumentale statua marmorea di Beethoven di Max Klinger.' },
      { title: 'Mendelssohn-Haus nel Musikviertel', detail: 'L’ultima dimora intatta di Felix Mendelssohn Bartholdy, con acquarelli originali del compositore e direttore virtuale interattivo («Effektorium»).' },
    ],
    curiosities: [
      'A Lipsia Felix Mendelssohn Bartholdy diresse il celebre Gewandhaus trasformando la città nel centro orchestrale europeo e riscoprendo nel 1829 la Passione secondo Matteo di Bach caduta nell’oblio da un secolo.',
      'Il nuovo cubo trasparente del MdbK fu inaugurato nel 2004 su una piazza un tempo occupata da una vecchia fiera distrutta nel 1943, ricevendo il prestigioso Premio Europeo di Architettura.',
    ],
    galleryNotes: [
      { title: 'Terrazze interne di luce zenitale', detail: 'Grandi volumi vuoti alti trenta metri dentro il cubo di vetro lasciano respirare le sculture di Max Klinger e Rodin.' },
      { title: 'Salotto Biedermeier di Mendelssohn', detail: 'Il pianoforte a coda, lo scrittoio e le partiture autentiche conservano intatta l’atmosfera del 1847 nella Goldschmidtstraße.' },
    ],
    description: {
      presentation:
        'A soli pochi minuti di passeggiata dal Vecchio Municipio, due istituzioni culturali di primo piano svelano la ricchezza figurativa e musicale della borghesia illuminata di Lipsia: l’arioso cubo vetrato del Museo delle Arti Figurative (MdbK) e l’appartamento originale conservato intatto del compositore Felix Mendelssohn Bartholdy.',
      historicalContext:
        'Fondato nel 1848 dall’associazione artistica dei mercanti ed editori della città, il MdbK perse la sua sede ottocentesca nei bombardamenti del dicembre 1943 trovando infine nel 2004 una casa avveniristica firmata dagli architetti berlinesi Hufnagel, Pütz e Rafaelian. Pochi isolati a sud-est, nella Goldschmidtstraße 12, si è invece conservata miracolasamente illesa la casa tardo-classica dove Felix Mendelssohn visse gli ultimi anni della sua vita componendo l’oratorio «Elia» fino alla morte precoce nel 1847.',
      artAndArchitecture:
        'Il MdbK colpisce già dall’esterno come una grande lanterna cristallina alta trentasei metri divisa all’interno da maestose terrazze sfalsate in legno caldo e pietra chiara. Le gallerie custodiscono capolavori di Lucas Cranach il Vecchio, Caspar David Friedrich, Frans Hals, Claude Monet, la versione lipsiense dell’«Isola dei Morti» di Arnold Böcklin, la celebre scultura policroma di Beethoven di Max Klinger e una sala ricchissima dedicata alla Scuola di Lipsia contemporanea (Werner Tübke, Bernhard Heisig, Neo Rauch). Nella Mendelssohn-Haus si visitano lo studio e il salone musicale con mobili d’epoca Biedermeier e l’esilarante installazione Effektorium per dirigere virtualmente un’intera orchestra.',
      visitExperience:
        'La visita al MdbK (il primo mercoledì del mese spesso gratuita) richiede un paio d’ore ed è perfetta al mattino, seguita da una sosta pranzo nel centro e da un’ora raccolta alla Mendelssohn-Haus lungo i viali alberati attorno all’Augustusplatz.',
    },
    practical: {
      recommendedTime: '2,5–3 ore complessive',
      locationAndAccess: 'Katharinenstraße 10 (MdbK, dietro Piazza del Mercato) e Goldschmidtstraße 12 (Mendelssohn-Haus).',
      publicTransport: 'S-Bahn fermata Markt per MdbK; Tram 4/7/12/15 fermata Augustusplatz + 5 minuti a piedi verso sud per Mendelssohn-Haus.',
      openingHoursNote: 'MdbK mar, gio–dom 10:00–18:00, mer 12:00–20:00 (lunedì chiuso); Mendelssohn-Haus tutti i giorni 10:00–18:00.',
      ticketsNote: 'MdbK circa 10 euro (gratis primo mercoledì del mese); Mendelssohn-Haus circa 10 euro.',
      officialSite: 'https://mdbk.de',
      accessibility: 'MdbK interamente accessibile con ascensori; Mendelssohn-Haus dispone di ascensore d’ingresso laterale fino all’appartamento al primo piano.',
      tips: 'Alla Mendelssohn-Haus la domenica alle 11:00 si tengono regolarmente brevi ed eleganti matinée musicali dal vivo proprio nello storico salone del compositore.',
    },
  },
  {
    id: 'lipsia-spinnerei-canali',
    cityId: 'lipsia',
    voivodeshipId: 'sassonia',
    nameIt: 'Ex Filanda Spinnerei, Quartiere Creativo Plagwitz e Canale Karl-Heine',
    namePl: 'Baumwollspinnerei Leipzig & Plagwitz',
    zone: 'Monumenti, Canali e Quartieri Creativi',
    type: 'quartiere',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 51.3318,
    lon: 12.3175,
    highlights: [
      { title: 'Leipziger Baumwollspinnerei (1884)', detail: 'Un tempo il più grande cotonificio dell’Europa continentale, trasformato oggi in una città nell’arte con oltre 100 studi di artisti e gallerie.' },
      { title: 'Culla della Nuova Scuola di Lipsia', detail: 'Negli enormi capannoni in mattoni lavorano pittori di fama mondiale come Neo Rauch e Tilo Baumgärtel.' },
      { title: 'Canale Karl-Heine e Buntgarnwerke', detail: 'Ex complessi industriali ottocenteschi in mattoni rossi riconvertiti in loft, teatri e caffè lungo i canali navigabili di Plagwitz.' },
    ],
    curiosities: [
      'Nel suo momento d’oro all’inizio del Novecento la Spinnerei era una vera cittadella operaia autosufficiente con oltre 240.000 fusi, asili, case popolari, una piscina e perfino un proprio corpo dei pompieri.',
      'Dal 2002 la riconversione di questo complesso senza demolizioni speculative ha reso Plagwitz il quartiere simbolo della rigenerazione culturale della Germania orientale.',
    ],
    galleryNotes: [
      { title: 'Mattoni gialli, ciminiere e shed industriali', detail: 'Le strade interne della Spinnerei conservano binari ferroviari d’epoca, montacarichi e gallerie contemporanee luminose.' },
      { title: 'Canoe tra le fabbriche storiche di mattoni rossi', detail: 'Lungo il Karl-Heine-Kanal pagaiare sotto ponticelli in ferro davanti alle facciate ottocentesche dei Buntgarnwerke regala un’atmosfera unica.' },
    ],
    description: {
      presentation:
        'A ovest del centro lungo la verde cintura dei canali di Plagwitz e Lindenau, l’enorme cittadella industriale ottocentesca della Baumwollspinnerei dimostra perché Lipsia sia divenuta una delle capitali europee più vitali per l’arte contemporanea e la riconversione architettonica post-industriale.',
      historicalContext:
        'Fondato nel 1884 su dieci ettari di terreno a Plagwitz dall’imprenditore Karl Heine, che proprio qui scavò l’omonimo canale industriale per collegare le fabbriche occidentali con la rete fluviale verso Amburgo, il cotonificio tessile funzionò per oltre un secolo attraversando due guerre e la nazionalizzazione socialista fino alla chiusura delle filature nel 1993. Nel giro di pochi anni artisti giovani, galleristi e artigiani presero possesso degli immensi capannoni vuoti dando vita al mito artistico della «Nuova Scuola di Lipsia».',
      artAndArchitecture:
        'Il complesso della Spinnerei presenta venti imponenti corpi fabbrica in mattoni gialli e rossi con ampie finestre ad arco ribassato e ciminiere originali, al cui interno convivono la celebre galleria Eigen+Art, la Kunsthalle der Sparkasse, oltre cento atelier, tipografie d’arte, un cinema d’essai (Luru) e residenze per artisti internazionali. A quindici minuti a piedi verso est lungo il Karl-Heine-Kanal si erge poi la spettacolare cortina neogotica e guglielmina dell’ex filanda Buntgarnwerke, trasformata in spettacolari residenze sull’acqua.',
      visitExperience:
        'Il pomeriggio da dedicare a Plagwitz comincia entrando liberamente nella corte aperta della Spinnerei per visitare le sei o sette grandi gallerie d’arte sempre a ingresso gratuito (particolarmente animate nei giorni di apertura stagionale dei «Rundgänge»), per poi passeggiare o affittare una canoa lungo la Karl-Heine-Straße e il ponte galleggiante del canale tra librerie, microbirrifici e locali indipendenti.',
    },
    practical: {
      recommendedTime: '2–3 ore',
      locationAndAccess: 'Spinnereistraße 7 a Leipzig-Plagwitz e passeggiata lungo il Karl-Heine-Kanal / Nonnenstraße.',
      publicTransport: 'Tram 14 o S-Bahn S1/S10 fino alla fermata Leipzig-Plagwitz (uscita direttamente alle spalle della Spinnerei, 15 min dal centro).',
      openingHoursNote: 'Cortili Spinnerei sempre accessibili; principali gallerie aperte mar–sab 11:00–18:00 (lunedì e domenica spesso chiuse, verificare per mostre).',
      ticketsNote: 'Ingresso al complesso e alla quasi totalità delle gallerie gratuito.',
      officialSite: 'https://www.spinnerei.de',
      accessibility: 'Viali pavimentati tra i capannoni e spazi a piano terra generalmente accessibili senza barriere.',
      tips: 'Nel vicino complesso della Kunstkraftwerk su Saalfelder Straße (ex centrale elettrica del 1900 a cinque minuti a piedi) vengono allestite grandi mostre immersive digitali spettacolari.',
    },
  },
  {
    id: 'lipsia-asisi-panometer-zoo',
    cityId: 'lipsia',
    voivodeshipId: 'sassonia',
    nameIt: 'Panometer di Yadegar Asisi e Gondwanaland nello Zoo Storico',
    namePl: 'Panometer Leipzig & Zoo Gondwanaland',
    zone: 'Monumenti, Canali e Quartieri Creativi',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'ambientale'],
    lat: 51.3144,
    lon: 12.3869,
    highlights: [
      { title: 'Panorama a 360° alto 32 metri nel vecchio gasometro', detail: 'L’ex serbatoio del gas del 1910 a Connewitz ospita tele circolari giganti alte dieci piani di Yadegar Asisi con luci giorno-notte e suoni.' },
      { title: 'Cupola tropicale di Gondwanaland (16.500 mq)', detail: 'Una delle più vaste foreste pluviali coperte al mondo nello storico Zoo di Lipsia con passerelle sospese e gite in barca sul fiume interno.' },
      { title: 'Südvorstadt e KarLi (Karl-Liebknecht-Straße)', detail: 'Il grande viale alberato di fine Ottocento celebre per locali, caffè letterari e architettura Gründerzeit.' },
    ],
    curiosities: [
      'L’artista e architetto Yadegar Asisi riportò in auge nel 2003 a Lipsia la dimenticata arte ottocentesca del «Panorama», utilizzando enormi cilindri industriali in mattoni come il Gasometer II.',
      'Lo Zoo di Lipsia, aperto nel 1878 dal ristoratore Ernst Pinkert, è uno dei giardini zoologici più celebrati d’Europa per il rispetto degli habitat naturali senza sbarre tradizionali.',
    ],
    galleryNotes: [
      { title: 'Torre metallica al centro della tela infinita', detail: 'Salendo sulla piattaforma centrale di acciaio alta quindici metri dentro il Panometer si perde ogni confine reale dello spazio circolare.' },
      { title: 'Alberi giganti sotto il cuscino d’aria trasparente', detail: 'Dentro Gondwanaland un ponte sospeso tra le chiome domina oltre diciassettemila piante tropicali e scimmie libere.' },
    ],
    description: {
      presentation:
        'A nord e a sud del centro storico, due attrazioni spettacolari e di rara originalità mettono in mostra la creatività architettonica di Lipsia: l’immenso Panometer ospitato in un gasometro industriale di inizio Novecento e l’avveniristica foresta pluviale coperta di Gondwanaland nel celebre Zoo Storico.',
      historicalContext:
        'Nel quartiere meridionale di Connewitz, il colossale Gasometer II in mattoni rossi servì dal 1910 al 1977 a stoccare il gas illuminante cittadino prima di cadere in disuso. Nel 2003 l’artista Yadegar Asisi lo trasformò nel primo «Panometer» permanente al mondo, alternando cicli monumentali dedicati a Roma antica, al Titanic, alla Grande Barriera Corallina, a Parigi o a Monet. Sul margine opposto a nord della città vecchia, invece, lo Zoo fondato nel 1878 inaugurò nel 2011 il padiglione trasparente da primato di Gondwanaland.',
      artAndArchitecture:
        'Dentro l’involucro circolare ottocentesco in cotto del Panometer è sospesa una tela continua di oltre cento metri di circonferenza per trentadue di altezza, accompagnata da simulazione di alba, giorno, tramonto, notte stellata e musiche originali composte per la mostra; una torre centrale a piani consente di esplorare i dettagli con i binocoli fino alla quota più alta. A Gondwanaland invece una gigantesca cupola leggera di membrane traslucide ETFE abbraccia tre continenti tropicali (Asia, Africa e Sud America) con temperature umide costanti, un fiume navigabile in piccole barche e ponti tibetani fra le chiome.',
      visitExperience:
        'Perfetti per una giornata invernale o piovosa oppure per variare un itinerario culturale con famiglie e ragazzi: il Panometer si visita in 60–90 minuti abbinandosi benissimo a una passeggiata lungo la vicina Karl-Liebknecht-Straße («KarLi») ricca di bistrot; lo Zoo di Lipsia richiede invece una mezza giornata intera, facilmente raggiungibile a piedi o in tre fermate di tram dalla stazione centrale.',
    },
    practical: {
      recommendedTime: '1,5 ore Panometer / mezza giornata Zoo',
      locationAndAccess: 'Richard-Lehmann-Straße 114 (Panometer a sud); Pfaffendorfer Straße 29 (Zoo, subito a nord del centro).',
      publicTransport: 'Panometer: Tram 16/S-Bahn MDR oppure Bus 70 fino a Altenburger Straße; Zoo: Tram 12 fermata Zoo (5 min da Hauptbahnhof).',
      openingHoursNote: 'Panometer tutti i giorni 10:00–17:00 (weekend fino alle 18:00); Zoo tutto l’anno dalle 9:00 alle 17:00/19:00.',
      ticketsNote: 'Panometer circa 14 euro; Zoo di Lipsia circa 20–24 euro (a seconda della stagione).',
      officialSite: 'https://www.panometer.de',
      accessibility: 'Sia i percorsi del Panometer (con ascensore nella torre centrale) sia i sentieri tropicali di Gondwanaland sono accessibili.',
      tips: 'Verificare sul sito del Panometer quale installazione tematica (Monet, Antartide, Foresta Amazzonica ecc.) sia attualmente esposta prima della visita.',
    },
  },

  // ==================== MEISSEN & SASSONIA (+2 -> 6) ====================
  {
    id: 'meissen-altstadt-frauenkirche',
    cityId: 'meissen-sassonia',
    voivodeshipId: 'sassonia',
    nameIt: 'Centro Medievale di Meißen, Frauenkirche di Porcellana e Vigneti dell’Elba',
    namePl: 'Altstadt Meißen & Frauenkirche',
    zone: 'Meißen delle Porcellane ed Erzgebirge UNESCO',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.1628,
    lon: 13.4706,
    highlights: [
      { title: 'Primo carillon al mondo in porcellana di Meißen', detail: 'Trentasette campane bianche nella torre della Frauenkirche che suonano melodie corali sei volte al giorno sopra la piazza.' },
      { title: 'Marktplatz rinascimentale e Municipio del 1472', detail: 'Tetti rossi intatti, portali in arenaria intagliata e vicoli medievali risparmiati dai grandi bombardamenti.' },
      { title: 'Cantine storiche sui vigneti sassoni dell’Elba', detail: 'Una delle regioni vinicole più settentrionali e rare d’Europa con vitigni bianchi pregiati come Goldriesling lungo le terrazze del fiume.' },
    ],
    curiosities: [
      'Il carillon della Frauenkirche fu donato e installato nel 1929 per celebrare il millenario della città di Meißen: ogni singola campana fu modellata con il caolino purissimo delle cave locali.',
      'Grazie al microclima riparato della valle dell’Elba e ai muretti a secco di granito, attorno a Meißen si produce vino da oltre ottocento anni tra cui il rarissimo Goldriesling coltivato quasi solo in Sassonia.',
    ],
    galleryNotes: [
      { title: 'Scalette acciottolate sotto il colle dell’Albrechtsburg', detail: 'Le vie medievali Burgstraße e Hohlweg salgono tra botteghe di ceramica, travi a vista e vecchie taverne sotto il profilo del castello.' },
      { title: 'Timpano rosso del Municipio sul mercato', detail: 'Il grande tetto gotico tardomedievale domina il cerchio colorato delle facciate rinascimentali della Marktplatz.' },
    ],
    description: {
      presentation:
        'Ai piedi della maestosa rupe su cui sorgono il Castello Albrechtsburg e il Duomo, la Città Vecchia di Meißen conserva un dedalo incantevole di vicoli acciottolati, facciate rinascimentali integre e antiche osterie vinicole all’ombra della celebre torre con il primo carillon al mondo in porcellana.',
      historicalContext:
        'Sorta nel X secolo sotto il castello di Enrico I come centro amministrativo della Marca di Meißen e «culla della Sassonia», la città mercantile ai piedi della fortezza prosperò dal Quattrocento grazie al commercio sull’Elba e poi dal Settecento grazie alla manifattura reale delle porcellane. Miracolosamente uscita illesa dalla Seconda guerra mondiale, Meißen custodisce centinaia di edifici storici autentici dal gotico all’Art Nouveau.',
      artAndArchitecture:
        'La piazza centrale del Markt combina l’imponente Municipio gotico del 1472 con l’alto tetto spiovente in tegole rosse, le ricche dimore patrizie cinquecentesche come la Tuchmacherhaus (con splendidi frontoni a volute e bovindi) e la tarda gotica Frauenkirche del XV secolo, il cui slanciato campanile ospita dal 1929 il celebre carillon composto da trentasette campane in vera porcellana di Meißen che tintinnano limpidamente alle 6:30, 8:30, 11:30, 14:30, 17:30 e 20:30. Ai lati si dipartono viuzze medievali come la Rote Stufen («gradini rossi») e la Frauenbergstraße fino alle terrazze vinicole di Vincenz Richter e della storica cantina statale di Schloss Proschwitz.',
      visitExperience:
        'Dopo aver visitato la Manifattura delle Porcellane e l’Albrechtsburg sull’altura, conviene dedicare un’ora e mezza alla discesa a piedi attraverso le scalette dell’Altstadt fino al Markt per ascoltare il suono cristallino del carillon della Frauenkirche, assaggiando una fetta di Meißner Fummel (leggerissimo dolce vuoto soffiato tipico della città) o un calice di vino sassone bianco prima di prendere il treno S-Bahn S1 lungo l’Elba verso Dresda.',
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Markt 1 e Frauenkirchplatz nel centro storico di Meißen, ai piedi del colle Burgberg.',
      publicTransport: 'S-Bahn S1 da Dresda Hbf ogni 30 minuti fino a Meißen Altstadt (fermata comodissima proprio al ponte sul centro storico, circa 35 min).',
      openingHoursNote: 'Centro sempre aperto; Frauenkirche e salita alla torre del carillon aprile–ottobre 10:00–17:00; carillon in funzione tutto l’anno a ore fisse.',
      ticketsNote: 'Centro storico gratuito; salita sulla torre della Frauenkirche circa 4 euro.',
      officialSite: 'https://www.stadt-meissen.de',
      accessibility: 'Piazza del Markt piana; le rampe storiche in salita verso il castello hanno pavimentazione in porfido e scalette ripide.',
      tips: 'Scendere alla fermata «Meißen Altstadt» (una dopo la stazione principale Meißen) per sbucare direttamente in 4 minuti nel cuore della Piazza del Mercato.',
    },
  },
  {
    id: 'gorlitz-centro-rinascimentale',
    cityId: 'meissen-sassonia',
    voivodeshipId: 'sassonia',
    nameIt: 'Görlitz: il Centro Storico Più Integro della Germania sul Neisse',
    namePl: 'Görlitz (Görliwood) & Altstadt',
    zone: 'Meißen delle Porcellane ed Erzgebirge UNESCO',
    type: 'quartiere',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 51.1578,
    lon: 14.9906,
    highlights: [
      { title: 'Oltre quattromila monumenti originali intatti', detail: 'Insieme ininterrotto di gotico, Rinascimento, Barocco e Jugendstil quasi del tutto risparmiato dalla guerra.' },
      { title: 'Untermarkt, Schönhof e «Biblische Haus»', detail: 'Spettacolari case di mercanti del Cinquecento riccamente scolpite con scene bibliche in facciata e grandi atri voltati («Hallenhäuser»).' },
      { title: 'Set cinematografico internazionale («Görliwood»)', detail: 'Celebre scenario reale di film celebri tra cui «Grand Budapest Hotel» di Wes Anderson nell’antico grande magazzino Liberty Görlitzer Warenhaus.' },
    ],
    curiosities: [
      'A Görlitz si trova il centro storico continuo meglio conservato dell’intera Germania, tanto da essere usato regolarmente come set da registi di Hollywood per evocare l’Europa tra Ottocento e primo Novecento.',
      'Dal 1945 il ponte pedonale Altstadtbrücke sul fiume Lusaziano Neisse collega direttamente il cuore storico tedesco di Görlitz con la parte orientale divenuta la città polacca di Zgorzelec.',
    ],
    galleryNotes: [
      { title: 'Scala esterna rinascimentale del Municipio', detail: 'La loggia del 1537 di Wendel Roskopf con le statue della Giustizia e le colonne sul Untermarkt è uno dei capolavori del Cinquecento tedesco.' },
      { title: 'Atrio stellato del Görlitzer Warenhaus', detail: 'I lampadari di cristallo e le gallerie in legno Liberty del grande magazzino del 1913 sono immediatamente riconoscibili ai fan di Wes Anderson.' },
    ],
    description: {
      presentation:
        'All’estremo limite orientale della Germania al confine con la Polonia sul fiume Neisse, Görlitz è una rivelazione per qualsiasi amante dell’architettura: una città-museo viva con oltre quattromila edifici storici autentici dal Tardo Gotico al Liberty che racconta cinquecento anni di storia urbana europea senza una sola ferita bellica moderna.',
      historicalContext:
        'Arricchita lungo l’antichissima Via Regia tra Lipsia, Breslavia e Cracovia grazie al commercio del guado tintorio e dei panni, Görlitz visse il suo apogeo tra il 1470 e il 1600, erigendo le vaste case commerciali a sala («Hallenhäuser») attorno all’Untermarkt e all’Obermarkt. Dopo la fine della Seconda guerra mondiale il confine sull’Oder-Neisse divise la città lasciando l’intero nucleo antico intatto sul lato occidentale tedesco, oggi restaurato con cura straordinaria dopo la riunificazione.',
      artAndArchitecture:
        'L’itinerario comincia nella grandiosa piazza porticata dell’Untermarkt attorno allo Schönhof del 1526 (il più antico palazzo rinascimentale civile di Germania, sede del Museo della Slesia), alla scala rinascimentale esterna del Rathaus e all’orologio lunare del 1524. Poco più in là lungo la Brüderstraße stupiscono le volte ad archi dei portici mercantili, la celebre facciata in stucco scolpito della «Casa Biblica» sulla Neißstraße, la maestosa chiesa gotica a cinque navate di San Pietro e Paolo a picco sul fiume e, verso la città nuova ottocentesca, il fiabesco grande magazzino Jugendstil del Görlitzer Warenhaus su Demianiplatz.',
      visitExperience:
        'Merita assolutamente una gita di un giorno intero o una tappa verso la Polonia/Dresda: si attraversa a piedi l’asse Via Regia dalla Postplatz (con l’eleganza Liberty del Warenhaus) fino all’Obermarkt e all’Untermarkt, si visita il Museo della Slesia nello Schönhof e la chiesa di San Pietro (con il celeberrimo «Organo del Sole» barocco), attraversando infine a piedi il ponte di confine sul Neisse per pranzare o bere un caffè direttamente in territorio polacco a Zgorzelec con vista sulle torri di Görlitz.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno intero',
      locationAndAccess: 'Untermarkt, Obermarkt e Demianiplatz a Görlitz (Sassonia orientale sul confine polacco).',
      publicTransport: 'Treni diretti RE1/RB60 da Dresda Hbf ogni ora (circa 1 ora e 15 min) fino a Görlitz Bahnhof, poi 10 minuti a piedi in centro.',
      openingHoursNote: 'Centro storico e piazze sempre aperti; Museo della Slesia (Schönhof) mar–dom 10:00–17:00/18:00; San Pietro apr–ott 10:00–17:00.',
      ticketsNote: 'Passeggiate e centro gratuiti; Museo della Slesia circa 7 euro; chiesa di San Pietro gratuita/piccolo contributo.',
      officialSite: 'https://www.visit-goerlitz.com',
      accessibility: 'Vie principali e piazze centrali ampie e pianeggianti; selciato storico ben tenuto su Untermarkt.',
      tips: 'Dalla riva polacca subito oltre il ponte Altstadtbrücke (raggiungibile liberamente a piedi senza controlli nell’area Schengen) si scatta la più bella fotografia panoramica della chiesa di San Pietro e dell’antica torre della fossa sulle acque del Neisse.',
    },
  },

  // ==================== DESSAU & WITTENBERG (+2 -> 6) ====================
  {
    id: 'dessau-meisterhauser-torten',
    cityId: 'dessau-wittenberg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Case dei Maestri (Meisterhäuser) e Quartiere Sperimentale Törten',
    namePl: 'Meisterhäuser & Siedlung Dessau-Törten',
    zone: 'Bauhaus e Giardini UNESCO di Dessau-Wörlitz',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Bauhaus and its Sites in Weimar, Dessau and Bernau',
      year: 1996,
      criterion: '(ii)(iv)(vi)',
    },
    lat: 51.8436,
    lon: 12.2225,
    highlights: [
      { title: 'Ville cubiche di Gropius, Kandinsky e Klee', detail: 'Le case bifamiliari immerse tra i pini dove abitarono fianco a fianco Walter Gropius, Paul Klee, Wassily Kandinsky, Lyonel Feininger e László Moholy-Nagy.' },
      { title: 'Siedlung Törten con case a schiera prefabbricate', detail: 'Trecentosedici villette popolari del 1926 progettate da Gropius in blocchi di scorie per dimostrare l’edilizia economica di qualità.' },
      { title: 'Kornhaus sull’Elba di Carl Fieger', detail: 'Elegante ristorante modernista con veranda semicircolare vetrata affacciata sull’ansa dell’Elba tra i boschi alluvionali.' },
    ],
    curiosities: [
      'Nelle Meisterhäuser restaurate si possono ammirare esattamente i colori originali delle pareti (giallo zolfo, nero, rosa e azzurro ceruleo) studiati personalmente da Wassily Kandinsky e Paul Klee per ciascuna stanza.',
      'La casa del direttore Walter Gropius e metà di quella dei Moholy-Nagy furono distrutte nel 1945 ma sono state ricostruite nel 2014 dallo studio Bruno Fioretti Marquez come affascinanti «ombre architettoniche» in cemento bianco astratto.',
    ],
    galleryNotes: [
      { title: 'Incastri di cubi bianchi fra i pini', detail: 'Le grandi finestre d’angolo orizzontali e i balconi sbalzati riflettono il fogliame scuro della pineta sulla Ebertallee.' },
      { title: 'Scala rossa e stanza d’oro di Kandinsky', detail: 'Gli interni luminosi della casa Kandinsky/Klee mostrano con forza quanto l’arte astratta dei maestri influenzasse gli spazi domestici.' },
    ],
    description: {
      presentation:
        'A soli dieci minuti a piedi dall’edificio principale della scuola Bauhaus, il quartiere pineta delle Meisterhäuser sulla Ebertallee e il rione operaio sperimentale di Dessau-Törten completano il Patrimonio Mondiale UNESCO mostrando come l’utopia modernista trasformò concretamente l’abitare quotidiano degli anni Venti.',
      historicalContext:
        'Nel 1925-1926, quando Dessau finanziò il trasferimento del Bauhaus da Weimar, Walter Gropius non progettò soltanto le aule scolastiche ma volle edificare un vero laboratorio abitativo per i propri professori nella pineta vicina (Meisterhäuser) e allo stesso tempo un intero quartiere di edilizia sociale per i lavoratori industriali alla periferia sud (Siedlung Törten, 1926–1928), proseguito poi dai celebri «Laubenganghäuser» in mattoni progettati da Hannes Meyer.',
      artAndArchitecture:
        'Le tre coppie di case gemelle dei Maestri e la villa singola del direttore formano una composizione geometrica calibrata di prismi bianchi a tetto piano, ampie pareti finestrate per gli atelier pittorici e scale esterne essenziali. Negli interni perfettamente restaurati di Feininger e soprattutto di Kandinsky/Klee sono stati ripristinati gli audaci schemi policromi geometrici originali, mentre la casa del Direttore è stata reinterpretata in forma scultorea astratta contemporanea. A Törten, invece, si osserva dal vivo l’industrializzazione del cantiere tramite travi prefabbricate in situ e l’iconico Konsumgebäude di Gropius.',
      visitExperience:
        'Un itinerario completo del Bauhaus a Dessau parte al mattino dall’edificio principale e dal nuovo Bauhaus Museum Dessau in centro, raggiunge a piedi o in autobus la tranquilla pineta delle Meisterhäuser e poi scende eventualmente fino alla Kornhaus direttamente sulla diga dell’Elba per pranzo prima di esplorare i giardini inglesi di Wörlitz.',
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ebertallee 59-71 (Meisterhäuser); Mittelring 38 (Centro Informazioni Törten); Kornhausstraße 146 (Kornhaus sull’Elba).',
      publicTransport: 'Autobus urbani 10/11 o 12 minuti a piedi verso nord-ovest dal Bauhaus-Gebäude; Tram 1/3 verso sud fino a Törten.',
      openingHoursNote: 'Meisterhäuser marzo–ottobre tutti i giorni 10:00–18:00 (nov–feb 10:00–17:00); quartiere Törten sempre visitabile esternamente.',
      ticketsNote: 'Meisterhäuser circa 10 euro (esiste il biglietto combinato «Bauhaus Dessau» con edificio principale e Museo Bauhaus molto vantaggioso).',
      officialSite: 'https://www.bauhaus-dessau.de',
      accessibility: 'Percorsi esterni tra le ville pianeggianti; il piano terra e l’allestimento esterno della maggior parte degli spazi sono accessibili.',
      tips: 'Proseguire dalla pineta delle Meisterhäuser per 15 minuti verso nord tra i prati fino al ristorante Bauhaus della Kornhaus sull’Elba per vedere il grande fiume al tramonto dalla veranda curva di vetro.',
    },
  },
  {
    id: 'halle-handelhous-moritzburg',
    cityId: 'dessau-wittenberg',
    voivodeshipId: 'sassonia-anhalt',
    nameIt: 'Halle sulla Saale: Casa Natale di Händel, Moritzburg e Franckesche Stiftungen',
    namePl: 'Halle (Saale): Händel-Haus, Kunstmuseum Moritzburg & Franckesche Stiftungen',
    zone: 'Città di Lutero, Magdeburgo e Fiume Saale',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.4839,
    lon: 11.9663,
    highlights: [
      { title: 'Casa Natale di Georg Friedrich Händel', detail: 'Splendida dimora rinascimentale in centro dove nel 1685 nacque il genio barocco, con collezione rara di clavicembali e organi storici.' },
      { title: 'Kunstmuseum Moritzburg in castello gotico', detail: 'Antica fortezza arcivescovile rinata con coperture avveniristiche di Nieto Sobejano per ospitare Klimt, Feininger e l’Espressionismo.' },
      { title: 'Franckesche Stiftungen e Marktkirche a quattro torri', detail: 'Storica città scolastica barocca e il «Disco Celeste di Nebra» (3.600 anni fa) nel Landesmuseum für Vorgeschichte.' },
    ],
    curiosities: [
      'A Halle, presso il Landesmuseum für Vorgeschichte, è custodito in originale il celeberrimo Disco Celeste di Nebra (1600 a.C.), la più antica rappresentazione concreta del cosmo e della volta celeste mai scoperta dall’umanità.',
      'Grazie al fatto che Halle subì pochissimi bombardamenti nel 1945, la città vanta un centro medievale, rinascimentale e Liberty straordinariamente integro attorno alle cinque torri del Marktplatz.',
    ],
    galleryNotes: [
      { title: 'Profilo di cinque torri sul mercato', detail: 'Le quattro torri della Marktkirche e la solitaria torre civica Roter Turm formano la celebre silhouette araldica della città.' },
      { title: 'Tetti modernisti tra le mura del castello', detail: 'I lucernari geometrici di Enrique Sobejano innestati dentro le rovine della Moritzburg inondano di luce zenitale le sale espressioniste.' },
    ],
    description: {
      presentation:
        'A soli trenta minuti di treno a sud di Dessau e di fianco a Lipsia, la vivace città universitaria di Halle sull’Elba/Saale è una delle sorprese culturali più ricche della Germania centrale: patria di Georg Friedrich Händel, custode del Disco Celeste di Nebra e sede di un centro storico risparmiato dalla guerra.',
      historicalContext:
        'Arricchita sin dall’Alto Medioevo dall’estrazione del sale lungo la Saale («Halloren»), Halle divenne nel Rinascimento residenza del cardinale Alberto di Brandeburgo, nel 1685 luogo natale di Georg Friedrich Händel e nel 1698 laboratorio pedagogico europeo grazie alle monumentali Fondazioni Pietiste di August Hermann Francke (candidate UNESCO). Oggi la città incanta per il contrasto tra l’intatto tessuto tardo-ottocentesco, le cinque celebri torri sul Marktplatz e musei di importanza mondiale.',
      artAndArchitecture:
        'La visita tocca tre tappe d’eccezione: la Händel-Haus (1558) con la sua splendida raccolta di oltre cinquecento strumenti a tastiera, liuti e spartiti barocchi; il castello tardo-gotico della Moritzburg di fine Quattrocento mirabilmente integrato nel 2008 dallo studio spagnolo Nieto Sobejano per accogliere il Museo d’Arte della Sassonia-Anhalt (celebre per le vedute di Halle dipinte da Lyonel Feininger e opere di Franz Marc, Kirchner e Klimt); e poco più a nord lo straordinario Landesmuseum für Vorgeschichte con il misterioso Disco d’Oro e Bronzo di Nebra.',
      visitExperience:
        'In una giornata intensa da Dessau o Lipsia si scende alla stazione di Halle e in quindici minuti a piedi si raggiunge il Marktplatz (dove nella Marktkirche predicò Martin Lutero e suonò il piccolo Händel), visitando poi Händel-Haus, la Moritzburg e infine il vicino Museo Preistorico davanti al Disco di Nebra.',
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giorno intero',
      locationAndAccess: 'Große Nikolaistraße 5 (Händel-Haus), Friedemann-Bach-Platz 5 (Moritzburg) e Richard-Wagner-Straße 9 (Landesmuseum Preistoria).',
      publicTransport: 'Treni frequenti S-Bahn S3/S5/RE da Lipsia (25–30 min) o Dessau (35 min) fino a Halle (Saale) Hbf; tram in centro o 15 min a piedi.',
      openingHoursNote: 'Händel-Haus mar–dom 10:00–18:00; Moritzburg e Landesmuseum mar–ven 9:00/10:00–17:00, sab–dom 10:00–18:00.',
      ticketsNote: 'Ogni museo circa 8–10 euro (esiste una vantaggiosa Halle Card o biglietti ridotti).',
      officialSite: 'https://www.haendelhaus.de',
      accessibility: 'Moritzburg, Landesmuseum e Händel-Haus sono dotati di moderni accessi senza barriere e ascensori.',
      tips: 'Fermarsi allo storico caffè e fabbrica artigianale della cioccolateria Halloren (fondata nel 1804, la più antica della Germania ancora attiva) poco fuori centro.',
    },
  },

  // ==================== WEIMAR (+3 -> 7) ====================
  {
    id: 'weimar-herderkirche-cranach',
    cityId: 'weimar',
    voivodeshipId: 'turingia',
    nameIt: 'Herderkirche con l’Altare di Cranach e Piazza del Mercato',
    namePl: 'Herderkirche (St. Peter und Paul) & Marktplatz',
    zone: 'Weimar Classica UNESCO: Goethe, Schiller e Castello',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    unesco: {
      officialName: 'Classical Weimar',
      year: 1998,
      criterion: '(iii)(vi)',
    },
    lat: 50.9809,
    lon: 11.3289,
    highlights: [
      { title: 'Altare trittico della Crocifissione di Cranach (1555)', detail: 'Iniziato da Lucas Cranach il Vecchio e completato dal figlio, include un celebre autoritratto del pittore accanto a Martin Lutero sotto la croce.' },
      { title: 'Chiesa di Johann Gottfried Herder e J. S. Bach', detail: 'In questa chiesa predicò per ventisette anni il filosofo Herder e Johann Sebastian Bach compose cantate e battezzò i propri figli.' },
      { title: 'Marktplatz con la Cranachhaus e Municipio Neogotico', detail: 'La casa rinascimentale decorata dove Lucas Cranach trascorse i suoi ultimi mesi di vita e aprì la sua celebre bottega.' },
    ],
    curiosities: [
      'Nell’anta centrale del grande altare di Weimar, un fiotto simbolico del sangue di Cristo colpisce direttamente la testa di Lucas Cranach il Vecchio ritratto accanto al grande riformatore Martin Lutero.',
      'Johann Sebastian Bach lavorò a Weimar dal 1708 al 1717 come organista di corte e maestro di concerto e qui suonava regolarmente anche alla Herderkirche dove vennero battezzati Carl Philipp Emanuel e Wilhelm Friedemann Bach.',
    ],
    galleryNotes: [
      { title: 'Pala d’oro protestante sull’altar maggiore', detail: 'Le tinte accese rosse e oro del trittico cinquecentesco catturano immediatamente lo sguardo entrando nella luminosa navata bianca.' },
      { title: 'Timpano scultoreo della Cranachhaus', detail: 'Sulla Piazza del Mercato le conchiglie e le colonne della dimora di Cranach spiccano per grazia manierista davanti all’Hotel Elephant.' },
    ],
    description: {
      presentation:
        'A soli due minuti a piedi dalla biblioteca di Anna Amalia e dal Castello, la Chiesa evangelica cittadina dei Santi Pietro e Paolo — nota universalmente come Herderkirche — custodisce uno dei più celebri capolavori pittorici della Riforma tedesca: il grande trittico d’altare di Lucas Cranach il Vecchio e il Giovane, dialogando con la vicina Marktplatz.',
      historicalContext:
        'Ricostruita nel 1500 come chiesa gotica a sala sopra due chiese più antiche, la Stadtkirche divenne il faro teologico e filosofico di Weimar quando nel 1776 Johann Wolfgang von Goethe chiamò proprio qui da Bückeburg il grande filosofo illuminista Johann Gottfried Herder come soprintendente generale. Gravemente danneggiata dalle bombe del febbraio 1945 e riaperta già nel 1953 grazie all’intervento personale di Thomas Mann, custodisce intatto l’altare di Cranach messo in salvo durante il conflitto.',
      artAndArchitecture:
        'L’esterno della chiesa presenta un alto tetto in ardesia e portali ogivali, mentre l’interno a tre navate di identica altezza risplende oggi in un sobrio tono bianco-crema illuminato dalle ampie finestre gotiche e dal celeberrimo organo ricostruito sulle tracce barocche. Fulcro assoluto dell’abside è il trittico della Crocifissione dipinto tra il 1553 e il 1555 da Lucas Cranach il Giovane su disegno finale del padre appena scomparso, vero manifesto teologico della giustificazione per fede. A pochi metri a sud, sulla Marktplatz dominata dal neogotico Municipio rosso-ocra e dalla fontana del Nettuno, spicca invece la facciata riccamente scolpita della Cranachhaus (1549).',
      visitExperience:
        'Una sosta calma e raccolta nella Herderkirche per leggere i simboli iconografici dell’altare di Cranach e omaggiare la lastra sepolcrale di Herder nel pavimento richiede circa mezz’ora; uscendo sul Herderplatz e scendendo attraverso la via dei negozi verso il Marktplatz e la piazza del Teatro si assapora l’intero centro pedonale della Weimar classica.',
    },
    practical: {
      recommendedTime: '45–60 min',
      locationAndAccess: 'Herderplatz 8 e Markt 11 nel cuore pedonale di Weimar.',
      publicTransport: 'Autobus urbano 1 da Weimar Bahnhof fino a Goetheplatz (5 min) oppure 15 minuti a piedi in discesa lungo Carl-August-Allee.',
      openingHoursNote: 'Herderkirche aprile–ottobre lun–sab 10:00–17:00, dom 11:00–17:00 (inverno 11:00–15:00).',
      ticketsNote: 'Ingresso gratuito alla chiesa (offerta libera per la manutenzione).',
      officialSite: 'https://www.herderkirche.de',
      accessibility: 'Chiesa pianeggiante e piazza del Mercato completamente accessibili.',
      tips: 'Sul lato orientale della Marktplatz dare un’occhiata all’Hotel Elephant, luogo frequentato nei secoli da Goethe, Liszt, Thomas Mann (ambientò qui «Carlotta a Weimar») e artisti del Bauhaus.',
    },
  },
  {
    id: 'weimar-haus-am-horn-bauhaus',
    cityId: 'weimar',
    voivodeshipId: 'turingia',
    nameIt: 'Haus am Horn UNESCO del 1923 e Nuovo Bauhaus-Museum Weimar',
    namePl: 'Haus am Horn & Bauhaus-Museum Weimar',
    zone: 'Bauhaus, Parchi e Storia del Novecento',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Bauhaus and its Sites in Weimar, Dessau and Bernau',
      year: 1996,
      criterion: '(ii)(iv)(vi)',
    },
    lat: 50.9746,
    lon: 11.3396,
    highlights: [
      { title: 'Haus am Horn (1923): il prototipo della casa moderna', detail: 'Unica architettura Bauhaus effettivamente realizzata a Weimar, progettata da Georg Muche attorno a un soggiorno rialzato illuminato dall’alto.' },
      { title: 'Bauhaus-Museum Weimar di Heike Hanada (2019)', detail: 'Cubo minimalista in cemento chiaro vicino al parco che espone la prima collezione al mondo voluta da Walter Gropius nel 1925.' },
      { title: 'Van-de-Velde-Bau (Università Bauhaus)', detail: 'Sede originaria di formazione del Bauhaus dal 1919 al 1925, celebre per gli affreschi e lo scalone liberty con il rilievo di Oskar Schlemmer.' },
    ],
    curiosities: [
      'Quando Walter Gropius partì da Weimar nel 1925 sotto l’attacco politico delle destre locali, lasciò al museo civico una preziosissima cassetta con prototipi di lampade, teiere, sedie e arazzi appena realizzati: proprio quel nucleo forma il tesoro del nuovo Bauhaus-Museum.',
      'Nella cucina componibile pionieristica della Haus am Horn del 1923 — ideata insieme da Benita Koch-Otte — comparvero per la prima volta i mobili modulari ad altezza unificata e i cassetti etichettati per farina, riso e spezie.',
    ],
    galleryNotes: [
      { title: 'Cubo bianco sopra il Parco sull’Ilm', detail: 'Dall’esterno spoglio e geometrico la Haus am Horn sembra una scultura razionalista adagiata nel verde collinare.' },
      { title: 'Cinque righe di luce sul cemento', detail: 'Di notte sottili bande LED orizzontali scandiscono la facciata severa e luminosa del Bauhaus-Museum Weimar.' },
    ],
    description: {
      presentation:
        'Sebbene il celebre edificio a vetri di Gropius sorga a Dessau, è proprio a Weimar che il Bauhaus fu fondato nel 1919 e lasciò tre monumenti imprescindibili tutelati dall’UNESCO: la pionieristica Haus am Horn sul margine del Parco sull’Ilm, gli edifici storici dell’Università progettati da Henry van de Velde e l’acclamato nuovo Bauhaus-Museum.',
      historicalContext:
        'Unendo l’Accademia di Belle Arti alla Scuola di Arti Applicati diretta fino al 1915 dal belga Henry van de Velde, nel 1919 Walter Gropius lanciò a Weimar il celebre Manifesto del Bauhaus con l’obiettivo di riunificare arte e artigianato moderno. Nel 1923, per la prima grande mostra internazionale del movimento, i laboratori costruirono in appena quattro mesi la sperimentale Haus am Horn, mentre nel centenario del 2019 è stato inaugurato presso il Quartiere della Repubblica il monumentale Bauhaus-Museum Weimar.',
      artAndArchitecture:
        'La Haus am Horn, ideata dal giovane pittore Georg Muche, rivoluzionò l’abitare borghese eliminando corridoi e soffitte: intorno a un cubo centrale rialzato (soggiorno illuminato da finestre perimetrali alte sotto il soffitto) ruotano compatte le camere, il bagno e la modernissima cucina-laboratorio dotati di mobili su misura di Marcel Breuer, Alma Siedhoff-Buscher e Theodor Bogler. Al nuovo Bauhaus-Museum di Heike Hanada, invece, un percorso lineare di cinque livelli espone oltre mille pezzi rari — dalla celebre culla geometrica di Peter Keler alle lampade di Marianne Brandt — mentre nella vicina Università Bauhaus (Geschwister-Scholl-Straße 8) sopravvivono lo studio originale ricostruito di Gropius e le scale Jugendstil.',
      visitExperience:
        'Un itinerario appassionato dell’avanguardia a Weimar copre comodamente mezza giornata a piedi: si inizia la mattina al Bauhaus-Museum su Stéphane-Hessel-Platz, si attraversa il centro fino all’Università Bauhaus per una breve visita guidata studentesca allo studio di Gropius e si conclude attraversando il Parco sull’Ilm in quindici minuti a piedi fino alla luminosa collina della Haus am Horn.',
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Stéphane-Hessel-Platz 1 (Bauhaus-Museum); Geschwister-Scholl-Straße 8 (Van-de-Velde-Bau); Am Horn 61 (Haus am Horn).',
      publicTransport: 'Bauhaus-Museum a 8 min a piedi da Weimar Hbf; Bus 1/6 fino a Goetheplatz/Parkhöhle e poi attraversamento a piedi del Parco sull’Ilm per Haus am Horn.',
      openingHoursNote: 'Bauhaus-Museum tutti i giorni 9:30–18:00 (mar chiuso in bassa stagione? Verificare giorno settimanale); Haus am Horn mar–dom 10:00–17:00/18:00.',
      ticketsNote: 'Bauhaus-Museum circa 11 euro; Haus am Horn circa 5,50 euro (disponibile BauhausCard).',
      officialSite: 'https://www.klassik-stiftung.de',
      accessibility: 'Bauhaus-Museum interamente accessibile con ascensori; Haus am Horn accessibile al livello unico principale tramite rampa.',
      tips: 'Di fronte al Bauhaus-Museum sorge anche l’edificio adiacente del Museo «Neues Weimar» (dedicato a Nietzsche, van de Velde e ai primi passi verso il modernismo), visitabile con biglietto integrato.',
    },
  },
  {
    id: 'weimar-liszt-nietzsche-teatro',
    cityId: 'weimar',
    voivodeshipId: 'turingia',
    nameIt: 'Casa di Franz Liszt, Archivio Nietzsche e Teatro Nazionale',
    namePl: 'Liszt-Haus, Nietzsche-Archiv & Deutsches Nationaltheater',
    zone: 'Weimar Classica UNESCO: Goethe, Schiller e Castello',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Classical Weimar',
      year: 1998,
      criterion: '(iii)(vi)',
    },
    lat: 50.9749,
    lon: 11.3264,
    highlights: [
      { title: 'Liszt-Haus al margine del Parco sull’Ilm', detail: 'La luminosa ex residenza del giardiniere di corte dove Franz Liszt visse dal 1869 al 1886 tenendo lezioni leggendarie gratuite ai giovani pianisti.' },
      { title: 'Pianoforte a coda Bechstein originale di Liszt', detail: 'Nel salotto al piano superiore campeggiano lo strumento di concerti di Liszt e l’armonio-pianoforte combinato donato da Erard.' },
      { title: 'Teatro Nazionale e Piazza del 1919', detail: 'Sulla Theaterplatz davanti al celebre monumento di Goethe e Schiller nacque nel 1919 la prima democrazia tedesca, la Repubblica di Weimar.' },
    ],
    curiosities: [
      'A Weimar Franz Liszt diresse nel 1850 proprio al Teatro Nazionale la prima esecuzione assoluta del «Lohengrin» di Richard Wagner, consacrando la città come culla della musica romantica dell’Ottocento.',
      'La Villa Silberblick dell’Archivio Nietzsche conserva un allestimento liberty spettacolare progettato da Henry van de Velde nella sala di lettura dove il filosofo trascorse i suoi ultimi tre anni di malattia.',
    ],
    galleryNotes: [
      { title: 'Salotto verde e giallo della Liszt-Haus', detail: 'Le grandi finestre aperte sugli alberi dell’Ilm restituiscono intatta la pace borghese dell’Ottocento musicale europeo.' },
      { title: 'Statua doppia di Goethe e Schiller', detail: 'Il celebre gruppo bronzeo di Ernst Rietschel (1857) davanti alle colonne del Deutsches Nationaltheater è uno dei simboli di Weimar.' },
    ],
    description: {
      presentation:
        'Oltre all’età d’oro letteraria di Goethe e Schiller, Weimar visse nella seconda metà dell’Ottocento una straordinaria «età d’argento» musicale e filosofica attorno a Franz Liszt e Friedrich Nietzsche, prima di dare il proprio nome alla prima Repubblica democratica tedesca proclamata sul palco del Deutsches Nationaltheater nel 1919.',
      historicalContext:
        'Giunto a Weimar già nel 1848 come maestro di cappella granducale e tornatovi stabilmente dal 1869 nella graziosa casetta gialla ai bordi del Parco sull’Ilm (Hofgärtnerei), il virtuoso ungherese Franz Liszt attirò giovani musicisti da Russia, America ed Europa intera facendo della cittadina turingia la capitale musicale del Tardo Romanticismo. Quarant’anni dopo, il 6 febbraio 1919, l’Assemblea Nazionale tedesca fuggita dalle sommosse berlinesi si riunì proprio dentro l’edificio neoclassico del Teatro Nazionale Tedesco approvando la Costituzione di Weimar.',
      artAndArchitecture:
        'La Liszt-Haus incanta per la sobrietà intima delle sue stanze al primo piano, arredate dal granduca con eleganza discreta e custodi degli strumenti originali del compositore, di ritratti e manoscritti. Sul versante collinare sud-occidentale, nella Humboldtstraße 36, la Villa Silberblick (Nietzsche-Archiv) sfoggia invece la straordinaria sala di ricevimento modernista disegnata interamente da Henry van de Velde nel 1903 con scaffali, lampade e busto marmoreo di Max Klinger. Nel cuore del centro, sulla Theaterplatz, il Teatro Nazionale affianca al portico neoclassico di Max Littmann il nuovo Haus der Weimarer Republik dedicato proprio al 1919-1933.',
      visitExperience:
        'Dalla Liszt-Haus — posta proprio davanti all’uscita meridionale della Casa di Goethe lungo la Marienstraße — si risale comodamente a piedi lungo i viali alberati fino a Theaterplatz per visitare l’Haus der Weimarer Republik (chiarissimo e modernissimo sulla nascita della democrazia tedesca) e, se si ha un’ora in più, salire col bus 10/2 verso l’elegante Villa Silberblick dell’Archivio Nietzsche.',
    },
    practical: {
      recommendedTime: '2 ore complessive',
      locationAndAccess: 'Marienstraße 17 (Liszt-Haus); Theaterplatz 2/4 (Teatro e Haus der Weimarer Republik); Humboldtstraße 36 (Nietzsche-Archiv).',
      publicTransport: 'Tutte raggiungibili a piedi nel centro (10–15 min l’una dall’altra); bus urbano 10/1 per Humboldtstraße.',
      openingHoursNote: 'Liszt-Haus e Nietzsche-Archiv aprile–ottobre mer–lun 10:00–18:00 (inverno chiusura anticipata, martedì chiusi); Haus der Weimarer Republik tutti i giorni 10:00–18:00.',
      ticketsNote: 'Liszt-Haus circa 6 euro; Nietzsche-Archiv circa 5 euro; Haus der Weimarer Republik circa 7 euro.',
      officialSite: 'https://www.klassik-stiftung.de',
      accessibility: 'Haus der Weimarer Republik pienamente accessibile; nella Liszt-Haus gli ambienti storici sono al primo piano.',
      tips: 'Non perdersi la sala espositiva dell’Haus der Weimarer Republik esattamente dirimpetto al Teatro Nazionale: spiega in modo avvincente il passaggio dall’Impero alla Repubblica del 1919.',
    },
  },

  // ==================== ERFURT & EISENACH (+3 -> 7) ====================
  {
    id: 'erfurt-vecchia-sinagoga-mikveh',
    cityId: 'erfurt-eisenach',
    voivodeshipId: 'turingia',
    nameIt: 'Vecchia Sinagoga Medievale UNESCO, Mikveh e Tesoro d’Argento',
    namePl: 'Alte Synagoge Erfurt & Mikwe',
    zone: 'Erfurt Medievale: Duomo, Krämerbrücke e Sinagoga',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'religioso'],
    unesco: {
      officialName: 'Jewish-Medieval Heritage of Erfurt',
      year: 2023,
      criterion: '(iv)',
    },
    lat: 50.9787,
    lon: 11.0293,
    highlights: [
      { title: 'La più antica sinagoga conservata fino al tetto in Europa', detail: 'Costruzione in pietra del 1094–1270 rimasta nascosta per secoli dentro un magazzino di merci dietro il Municipio.' },
      { title: 'Tesoro di Erfurt (Erfurter Schatz)', detail: 'Oltre tremila monete d’argento, lingotti e raffinatissimi anelli nuziali ebraici in oro sepolti sotto una casa durante il pogrom del 1349.' },
      { title: 'Bagno rituale Mikveh del XIII secolo', detail: 'Struttura sotterranea medievale alimentata dalla falda lungo le rive del fiume Gera a poche decine di metri dalla Krämerbrücke.' },
    ],
    curiosities: [
      'La Vecchia Sinagoga si salvò miracolosamente dai pogrom del 1349, dall’oblio dei secoli e persino dalle distruzioni naziste della Notte dei Cristalli del 1938 perché era stata trasformata fin dal Trecento in anonimo magazzino di grano e poi in una sala da ballo di osteria senza che nessuno ricordasse cosa fosse.',
      'Nel settembre 2023 il sito seriale di Erfurt (Vecchia Sinagoga, Mikveh medievale e Casa di Pietra) è stato proclamato Patrimonio Mondiale UNESCO.',
    ],
    galleryNotes: [
      { title: 'Trave rossa medievale e finestre ogivali', detail: 'La sala di preghiera a due piani conserva ancora l’arca dell’Alleanza (Aron ha-Qodesh) murata nell’intonaco e i travetti lignei del Duecento.' },
      { title: 'L’anello nuziale d’oro a forma di tempio', detail: 'Tra i gioielli del Tesoro di Erfurt spicca un delicato anello matrimoniale ebraico gotico con tetto a guglie e iscrizione augurale in ebraico.' },
    ],
    description: {
      presentation:
        'A soli due minuti a piedi dalla Krämerbrücke, nascosta per oltre seicento anni tra i cortili dietro il Municipio, la Vecchia Sinagoga (Alte Synagoge) di Erfurt è un monumento unico nel suo genere al mondo: iscritta nel 2023 nel Patrimonio UNESCO insieme alla Mikveh medievale sul fiume Gera e alla Casa di Pietra, custodisce l’inestimabile Tesoro ebraico di Erfurt del XIV secolo.',
      historicalContext:
        'Una delle prime e più fiorenti comunità ebraiche della Germania centrale fiorì a Erfurt sin dal tardo XI secolo lungo le grandi rotte commerciali europee, costruendo attorno al 1094 e ampliando tra il 1250 e il 1270 una solida sinagoga in pietra calcarea e un bagno rituale lungo il canale della Gera. Annientata dal tragico pogrom della peste nera del marzo 1349 — proprio poche ore prima del quale il banchiere Kalman von Wiehe nascose il proprio patrimonio sotto il pavimento di casa — la comunità lasciò l’edificio che venne venduto a mercanti e adibito a deposito fino alla riscoperta scientifica negli anni Novanta del Novecento.',
      artAndArchitecture:
        'L’edificio conserva integralmente i muri perimetrali dell’XI-XIII secolo, il portale scolpito occidentale, le bifore e il grande rosone gotico nella facciata orientale orientata verso Gerusalemme, oltre alle travi originali del soffitto del 1270. Al piano interrato scende la camera voltata dove è esposto il celeberrimo Erfurter Schatz ritrovato fortunosamente nel 1998 da operai edili: ventotto chili di monete e argenteria cortese, coppe e otto straordinari anelli d’oro gotici, tra cui l’iconico anello nuziale in oro cesellato. A duecento metri, sulle rive alberate della Gera presso il Krämerbrücke, una teca protettiva svela invece i gradini in pietra della Mikveh del 1250.',
      visitExperience:
        'La visita richiede circa un’ora intensa ed emozionante grazie all’allestimento museale limpidissimo nella Alte Synagoge (l’audioguida è eccellente), completata dalla breve passeggiata sul prato lungo l’argine della Gera per affacciarsi nella teca trasparente della Mikveh medievale.',
    },
    practical: {
      recommendedTime: '60–90 min',
      locationAndAccess: 'Waagegasse 8 (Alte Synagoge) e Bei der Allerheiligenkirche / An der Krämerbrücke (Mikveh), nel centro medievale.',
      publicTransport: 'Tram 1/3/4/5/6 da Erfurt Hbf fermata Fischmarkt/Rathaus (6 minuti) poi 3 minuti a piedi nei vicoli.',
      openingHoursNote: 'Alte Synagoge martedì–domenica 10:00–18:00 (lunedì chiuso); Mikveh visibile tramite finestre panoramiche esterne oppure in visita guidata su prenotazione.',
      ticketsNote: 'Alte Synagoge circa 8 euro (ingresso spesso gratuito il primo martedì del mese o ridotto per studenti).',
      officialSite: 'https://juedisches-leben.erfurt.de',
      accessibility: 'Alte Synagoge e scantinato del Tesoro interamente accessibili con ascensore.',
      tips: 'Non perdersi nel seminterrato i facsimili sfogliabili digitalmente dei monumentali manoscritti ebraici miniati di Erfurt, un tempo tra i più grandi al mondo.',
    },
  },
  {
    id: 'erfurt-augustinerkloster-petersberg',
    cityId: 'erfurt-eisenach',
    voivodeshipId: 'turingia',
    nameIt: 'Convento degli Agostiniani di Lutero e Cittadella di Petersberg',
    namePl: 'Augustinerkloster Erfurt & Zitadelle Petersberg',
    zone: 'Erfurt Medievale: Duomo, Krämerbrücke e Sinagoga',
    type: 'santuario',
    stars: 2,
    categories: ['religioso', 'storico', 'ambientale'],
    lat: 50.9806,
    lon: 11.0294,
    highlights: [
      { title: 'Cella monastica di Martin Lutero (1505–1511)', detail: 'Tra le mura dell’Augustinerkloster il giovane studente pronunciò i voti, fu ordinato prete e iniziò il percorso spirituale della Riforma.' },
      { title: 'Vetrate medievali del XIV secolo nella chiesa conventuale', detail: 'Pregevoli cicli gotici originali sulla vita di sant’Agostino e sulla Passione di Cristo salvati nel coro.' },
      { title: 'Cittadella barocca di Petersberg a stella', detail: 'Una delle più vaste fortezze cittadine seicentesche conservate in Europa centrale, affacciata dall’alto sul Duomo e i tetti di Erfurt.' },
    ],
    curiosities: [
      'Nel luglio del 1505, sorpreso da un terribile temporale vicino a Erfurt e colpito da un fulmine vicinissimo, il ventunenne giurista Martin Lutero invocò sant’Anna promettendo di farsi monaco ed entrò due settimane dopo proprio all’Augustinerkloster.',
      'La Cittadella di Petersberg sulla collina dietro il Duomo conserva ancora un labirinto sotterraneo di «Horchgänge» (gallerie d’ascolto contromina) visitabile con lanterna e guida.',
    ],
    galleryNotes: [
      { title: 'Chiostro in pietra dorata e graticcio', detail: 'Le quattro gallerie interne attorno al giardino delle rose conservano l’atmosfera raccolta del convento medievale.' },
      { title: 'Duomo visto dall’alto dei bastioni', detail: 'Dal parapetto dei bastioni della Cittadella di Petersberg si abbracciano in prima fila le guglie del Duomo e San Severo.' },
    ],
    description: {
      presentation:
        'A nord della Piazza del Duomo e lungo le sponde raccolte del canale Breitstrom sorgono due complessi storici che raccontano la fede, la politica e la difesa di Erfurt: il silenzioso Convento degli Agostiniani, culla spirituale di Martin Lutero, e l’imponente fortezza stellata barocca della Cittadella di Petersberg che domina tutta la città.',
      historicalContext:
        'Fondato nel 1277 dai frati eremitani di Sant’Agostino, l’Augustinerkloster divenne celebre nella storia mondiale fra il 1505 e il 1511 quando vi visse, studiò teologia e cantò la prima messa il giovane fra Martin Lutero; colpito gravemente da una mina aerea nel febbraio 1945 (in cui morirono decine di rifugiati dentro la cantina della biblioteca), fu presto ricostruito divenendo anche luogo storico di preghiera pacifica nel 1989. Sopra l’altura adiacente, invece, l’arcivescovo di Magonza costruì dal 1665 la gigantesca Cittadella a stella di Petersberg sul sito di un’antica abbazia benedettina.',
      artAndArchitecture:
        'Nell’Augustinerkloster si visitano la navata gotica semplice degli ordini mendicanti illuminata dalle vetrate del Trecento, l’intimo chiostro con le lapidi medievali e la ricostruzione sobria della cella di Lutero al piano superiore accanto alla mostra «Bibel-Kloster-Reformation». A dieci minuti a piedi sopra la Domplatz si sale invece lungo la rampa dell’imponente portale barocco della Zitadelle Petersberg (ornato dallo stemma elettorale di Magonza), dove tra bastioni angolari in pietra da taglio e l’austera chiesa romanica di San Pietro si gode il miglior panorama di tutta la Turingia.',
      visitExperience:
        'L’abbinamento naturale parte dal silenzioso chiostro dell’Augustinerkloster al mattino (partecipando eventualmente alla breve visita guidata delle 11:00 o alle preghiere corali serali) per poi risalire comodamente tramite l’ascensore panoramico panoramico dal lato del Duomo fino ai bastioni verdi della Petersberg al tramonto.',
    },
    practical: {
      recommendedTime: '2 ore complessive',
      locationAndAccess: 'Augustinerstraße 10 (Augustinerkloster); Petersberg 1-19 (Cittadella, accessibile tramite scalinata o ascensore dietro la Domplatz).',
      publicTransport: 'Tram 2 fino a Domplatz Nord oppure 8 minuti a piedi da Krämerbrücke.',
      openingHoursNote: 'Augustinerkloster lun–sab 10:00–16:00/17:00, dom 12:00–16:00; Cittadella di Petersberg aperta liberamente 24h (centro visite e gallerie d’ascolto 10:00–17:00/18:00).',
      ticketsNote: 'Bastioni di Petersberg gratuiti; mostre storiche / cella di Lutero circa 8 euro; visita gallerie contromina Petersberg circa 8 euro.',
      officialSite: 'https://www.augustinerkloster.de',
      accessibility: 'Chiostro a piano terra accessibile; la Cittadella di Petersberg è oggi collegata comodamente alla Domplatz mediante grande ascensore pubblico panoramico.',
      tips: 'Prendere il moderno ascensore panoramico gratuito sul lato nord della collina Petersberg se non si desidera affrontare la salita ripida dalla Domplatz.',
    },
  },
  {
    id: 'eisenach-bachhaus-georgentor',
    cityId: 'erfurt-eisenach',
    voivodeshipId: 'turingia',
    nameIt: 'Casa di Bach (Bachhaus) a Eisenach, Lutherhaus e Chiesa di San Giorgio',
    namePl: 'Bachhaus Eisenach & Lutherhaus',
    zone: 'Castello della Wartburg, Eisenach e Foreste della Turingia',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico', 'religioso'],
    lat: 50.9722,
    lon: 10.3228,
    highlights: [
      { title: 'Bachhaus: il primo museo al mondo dedicato a J. S. Bach', detail: 'Inaugurato nel 1907 in una storica casa a graticcio del 1456 unita al moderno padiglione bianco delle «bolle sonore».' },
      { title: 'Concerti dal vivo ogni ora su strumenti originali', detail: 'Nella stanza degli strumenti settecenteschi un musicista suona dal vivo clavicembali, clavicordi e organi barocchi davanti ai visitatori.' },
      { title: 'Georgenkirche e Lutherhaus nel centro di Eisenach', detail: 'La chiesa in cui Johann Sebastian Bach fu battezzato nel 1685 e la dimora dove Martin Lutero visse da ragazzo scolaro.' },
    ],
    curiosities: [
      'A Eisenach Johann Sebastian Bach nacque nel marzo 1685, frequentò la stessa scuola latina che centonovant’anni prima aveva ospitato il giovane Martin Lutero e cantò nel coro scolastico della Georgenkirche.',
      'Nel padiglione moderno della Bachhaus i visitatori possono sedersi letteralmente dentro poltrone sferiche sospese («Begehbare Musikstücke») isolate acusticamente per immergersi nelle Variazioni Goldberg o nella Toccata e Fuga.',
    ],
    galleryNotes: [
      { title: 'Graticcio antico e vetro contemporaneo', detail: 'La lunga facciata gialla seicentesca del Frauenplan dialoga con l’ampliamento bianco e sinuoso inaugurato nel 2007.' },
      { title: 'Fonte battesimale di Bach nella Georgenkirche', detail: 'Il fonte battesimale in pietra cinquecentesco nella chiesa parrocchiale sul Marktplatz custodisce la memoria esatta del 23 marzo 1685.' },
    ],
    description: {
      presentation:
        'Ai piedi della rocca boscosa della Wartburg, il centro storico di Eisenach conserva due santuari assoluti della cultura tedesca: la celebre Bachhaus che ripercorre la vita e la musica di Johann Sebastian Bach con dimostrazioni musicali dal vivo ogni ora, e il centro medievale attorno alla chiesa di San Giorgio e alla Lutherhaus.',
      historicalContext:
        'Nato a Eisenach il 21 marzo 1685 in una grande famiglia di musicisti cittadini, Johann Sebastian Bach trascorse qui i primi dieci anni della sua vita assorbendo i corali luterani nella Georgenkirche dove già nel 1521 aveva predicato Martin Lutero (ospite da giovane studente tra il 1498 e il 1501 proprio nella dimora a graticcio di famiglia Cotta oggi detta Lutherhaus). Nel 1907 la Neue Bachgesellschaft acquistò l’antichissima casa a graticcio sul Frauenplan trasformandola nel primo museo al mondo interamente dedicato al compositore.',
      artAndArchitecture:
        'La Bachhaus affianca alle basse stanze storiche a travi a vista del 1456 — ricostruite come tipica dimora borghese della famiglia Bach con partiture, ritratti autentici di Johann Sebastian e di Carl Philipp Emanuel e l’archivio musicale — una spettacolare ala bianca contemporanea con oltre duecentocinquanta oggetti originali, la celebre «stanza degli strumenti barocchi» per i piccoli concerti orari e le iconiche sfere d’ascolto sospese. Poco più a nord, sulla Marktplatz, la Georgenkirche gotico-rinascimentale conserva lo storico fonte battesimale e tre ordini di tribune lignee barocche dipinte, mentre lungo la Lutherplatz l’elegante Lutherhaus a graticcio presenta una mostra modernissima sulla traduzione della Bibbia.',
      visitExperience:
        'Chi sale alla Wartburg non dovrebbe assolutamente saltare Eisenach bassa: scendendo dal castello in centro a piedi o in bus conviene dedicare novanta minuti alla Bachhaus (calcolando l’orario per assistere alla dimostrazione dal vivo sui quattro strumenti barocchi allo scoccare dell’ora!), sostare cinque minuti davanti al fonte battesimale di Bach nella Georgenkirche e visitare la vicina Lutherhaus.',
    },
    practical: {
      recommendedTime: '2–2,5 ore',
      locationAndAccess: 'Frauenplan 21 (Bachhaus), Lutherplatz 8 (Lutherhaus) e Markt (Georgenkirche) nel centro storico di Eisenach.',
      publicTransport: '12–15 minuti a piedi da Eisenach Hauptbahnhof attraverso la Karlstraße fino al Marktplatz e Frauenplan.',
      openingHoursNote: 'Bachhaus tutti i giorni 10:00–18:00; Lutherhaus tutti i giorni 10:00–17:00; Georgenkirche aprile–ottobre 10:00–17:00.',
      ticketsNote: 'Bachhaus circa 12 euro (incluso concerto breve ogni ora); Lutherhaus circa 9 euro; Georgenkirche gratuita.',
      officialSite: 'https://www.bachhaus.de',
      accessibility: 'Il nuovo padiglione espositivo e la sala concerti al pianterreno della Bachhaus e gran parte della Lutherhaus sono accessibili.',
      tips: 'Anche la piccola «Automobile Welt Eisenach» (presso la storica fabbrica dove dal 1898 si produssero le BMW originali ed Emil Jellinek/Wartburg) si trova a pochi minuti dalla stazione per gli amanti dei motori.',
    },
  },
];
