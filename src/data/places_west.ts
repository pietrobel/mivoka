import { Place } from '../types/guide';

export const PLACES_WEST: Place[] = [
  // ============================================================================
  // BRESLAVIA & BASSA SLESIA
  // ============================================================================
  {
    id: 'wro-rynek-municipio',
    cityId: 'breslavia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Piazza del Mercato (Rynek) e Municipio Vecchio Gotico',
    namePl: 'Rynek i Stary Ratusz we Wrocławiu',
    zone: 'Centro Storico e Piazza del Mercato',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.1098,
    lon: 17.0322,
    imageKey: 'wroclaw-rynek',
    imageCaption: 'Le case patrizie colorate del Rynek di Breslavia e la facciata del Municipio gotico-rinascimentale.',
    galleryNotes: [
      { title: 'Facciata orientale del Municipio', detail: 'Gable triangolare traforato, orologio astronomico del 1580 e finestre con rilievi figurati.' },
      { title: 'Sala dei Principi e Grande Refettorio', detail: 'Volte a stella in pietra e legno nella sede storica del consiglio cittadino.' }
    ],
    description: {
      presentation:
        'Seconda piazza medievale più grande della Polonia dopo quella di Cracovia, il Rynek di Breslavia è un teatro urbano rettangolare di straordinario equilibrio cromatico, occupato al centro da un intero isolato di edifici storici dominato dal celebre Municipio Vecchio (Stary Ratusz).',
      historicalContext:
        'Tracciata nella prima metà del Duecento dopo la rifondazione della città sulla riva sinistra dell’Oder, la piazza divenne il cuore dei commerci tra Boemia, Germania e Polonia. Il Municipio crebbe per oltre due secoli tra la fine del XIII e il XVI secolo, rispecchiando l’ascesa economica e l’orgoglio civico del patriziato mercantile di Breslavia.',
      artAndArchitecture:
        'Lo Stary Ratusz è considerato uno dei massimi capolavori del gotico civico centroeuropeo in mattoni e pietra. La sua facciata orientale sfoggia un vertiginoso frontone triangolare a pinnacoli, logge sporgenti e un orologio astronomico cinquecentesco; lungo le fiancate meridionali e orientali si snoda un fregio scolpito con scene satiriche della vita cittadina e mestieri medievali. Tutt’intorno, le case borghesi ricostruite dopo il 1945 mostrano frontoni gotici, rinascimentali, barocchi e modernisti, incluse le due piccole case d’angolo unite da un arco barocco note come "Jaś i Małgosia" (Hansel e Gretel).',
      visitExperience:
        'All’interno del Municipio ha sede il Museo d’Arte Borghese, che permette di ammirare le ampie sale gotiche voltate a raggiera e la ricca raccolta di argenterie municipali e ritratti. Nei sotterranei si trova la celebre Piwnica Świdnicka, documentata fin dal 1273 come una delle più antiche taverne d’Europa. Passeggiando lungo la piazza e l’adiacente Plac Solny vale la pena osservare anche i celebri piccoli gnomi in bronzo (krasnale), nati in omaggio al movimento di opposizione pacifica "Alternativa Arancione" degli anni Ottanta.'
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Cuore pedonale di Breslavia, 20 minuti a piedi a nord della stazione ferroviaria Wrocław Główny.',
      publicTransport: 'Numerose linee di tram per le fermate Świdnicka, Rynek o Zamkowa.',
      openingHoursNote: 'La piazza è sempre accessibile; il Museo d’Arte Borghese nel Municipio segue di norma orari da mercoledì a domenica (chiuso lunedì e martedì). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Accesso libero alla piazza; ingresso a pagamento per le sale museali interne del Municipio. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeum.miejskie.wroclaw.pl',
      accessibility: 'Piazza pianeggiante accessibile; le sale interne storiche del Municipio comportano gradini in pietra.',
      tips: 'Dalla cima della torre di osservazione della vicina Chiesa di Santa Elisabetta (in stagione calda) si gode una veduta d’insieme impareggiabile su tutto il Rynek.'
    },
    nearbyPlaceIds: ['wro-ostrow-tumski', 'wro-aula-leopoldina', 'wro-quattro-templi']
  },
  {
    id: 'wro-ostrow-tumski',
    cityId: 'breslavia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Ostrów Tumski (Isola della Cattedrale)',
    namePl: 'Ostrów Tumski i Katedra św. Jana Chrzciciela',
    zone: 'Ostrów Tumski e Isole dell’Oder',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    lat: 51.1144,
    lon: 17.0462,
    description: {
      presentation:
        'Un tempo autentica isola fluviale cinta dai rami dell’Oder (e oggi collegata alla terraferma sul lato orientale dopo la bonifica di un braccio nel XIX secolo), Ostrów Tumski è il nucleo più antico di Breslavia, un’oasi silenziosa di chiese in mattoni rossi, palazzi canonicali e antichi lampioni a gas.',
      historicalContext:
        'Qui sorse nel X secolo il primo insediamento fortificato slavo-piasta e nel 1000 fu istituito il vescovado di Breslavia. Per secoli Ostrów Tumski godette di giurisdizione ecclesiastica separata rispetto alla città borghese della riva sinistra. Gravemente danneggiata durante i bombardamenti del 1945, la Cattedrale e le chiese vicine furono ricostruite nel dopoguerra restituendo lo slancio gotico delle torri.',
      artAndArchitecture:
        'A dominare l’intera isola è la Cattedrale di San Giovanni Battista, grandiosa chiesa gotica a tre navate in mattoni con torri gemelle alte quasi cento metri (salibili in ascensore), arricchita dietro il presbiterio da cappelle barocche di sommo pregio come la Cappella di Santa Elisabetta progettata dall’architetto viennese Johann Bernhard Fischer von Erlach. A pochi metri sorge l’insolita Chiesa collegiata a due piani della Santa Croce e di San Bartolomeo, capolavoro del XIV secolo su pianta a croce latina.',
      visitExperience:
        'Si accede attraversando l’elegante ponte metallico Tumski sull’Oder dalla vicina Isola della Sabbia (Wyspa Piasek). Al crepuscolo, in qualsiasi stagione, un addetto comunale con mantello nero ("latarnik") passa manualmente ad accendere gli oltre cento lampioni a gas originali dell’isola, regalando uno dei momenti più suggestivi di tutta la Polonia.'
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Circa 15 minuti a piedi a nord-est del Rynek attraversando Wyspa Piasek.',
      publicTransport: 'Fermate tram Katedra o Plac Bema.',
      openingHoursNote: 'Quartiere sempre aperto; la Cattedrale è visitabile tutti i giorni in orario diurno evitando le celebrazioni; l’ascensore della torre osserva aperture stagionali. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso alla Cattedrale è gratuito; biglietto dedicato per la salita in ascensore sulla torre panoramica e per il Tesoro/Museo Arcidiocesano. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://katedra.archidiecezja.wroc.pl',
      accessibility: 'Strade pianeggianti in pietra; la Cattedrale ha accesso a livello e ascensore per la piattaforma della torre (con brevi scale finali).',
      tips: 'Proseguire alle spalle della Cattedrale verso il Giardino Botanico dell’Università di Breslavia, tra i più antichi e curati della Polonia.'
    },
    nearbyPlaceIds: ['wro-rynek-municipio', 'wro-panorama-raclawice', 'wro-aula-leopoldina']
  },
  {
    id: 'wro-aula-leopoldina',
    cityId: 'breslavia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Università di Breslavia, Aula Leopoldina e Oratorium Marianum',
    namePl: 'Aula Leopoldina Uniwersytetu Wrocławskiego',
    zone: 'Università Barocca e Quartiere dei Quattro Templi',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 51.1141,
    lon: 17.0342,
    description: {
      presentation:
        'Affacciato direttamente sulle acque dell’Oder con una lunga facciata barocca di 171 metri, l’edificio principale dell’Università di Breslavia custodisce all’interno due degli ambienti secolari barocchi più spettacolari dell’Europa centrale: l’Aula Leopoldina e la sala musicale dell’Oratorium Marianum.',
      historicalContext:
        'Istituita nel 1702 per decreto dell’imperatore asburgico Leopoldo I su impulso dei Gesuiti, l’Accademia Leopoldina ricevette la sua monumentale sede tra il 1728 e il 1742 sui resti del vecchio castello piasta. Nell’Ottocento e primo Novecento l’Università di Breslavia formò ben nove premi Nobel, prima di diventare dal 1945 un grande ateneo polacco.',
      artAndArchitecture:
        'L’Aula Leopoldina è un trionfo del barocco illusionistico asburgico-slesiano: realizzata tra il 1728 e il 1732 dallo scultore Franz Joseph Mangoldt, dallo stuccatore Ignazio Provisore e dal pittore Johann Christoph Handke, fonde pittura trompe-l’œil sulla volta, stucchi dorati, sculture allegoriche delle scienze e ritratti di sovrani e fondatori attorno alla cattedra marmorea e alla balaustra scolpita. Al piano terra l’Oratorium Marianum, ricostruito fedelmente dopo i danni del 1945, ospita concerti di musica da camera in una cornice di stucchi bianchi e affreschi celesti.',
      visitExperience:
        'Il biglietto del Museo dell’Università comprende di solito quattro tappe in sequenza: l’Aula Leopoldina, l’Oratorium Marianum, l’esposizione sulla storia dell’ateneo e la salita alla Torre Matematica (Wieża Matematyczna), un tempo osservatorio astronomico da cui si domina il fiume, i tetti di Ostrów Tumski e la piazza.'
    },
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Plac Uniwersytecki 1, 5 minuti a piedi a nord del Rynek.',
      publicTransport: 'Fermata tram Uniwersytet Wrocławski.',
      openingHoursNote: 'Aperto quasi tutti i giorni (chiusura settimanale il mercoledì per il museo universitario; possibili chiusure temporanee per cerimonie accademiche). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso con fasce di combinazione per Aula Leopoldina, Oratorium Marianum e Torre Matematica. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeum.uwr.edu.pl',
      accessibility: 'Lo scalone barocco e la Torre Matematica presentano numerosi gradini (la salita alla torre avviene solo a piedi).',
      tips: 'Controllare il calendario delle cerimonie accademiche sul sito prima di recarsi all’Aula Leopoldina.'
    },
    nearbyPlaceIds: ['wro-rynek-municipio', 'wro-ostrow-tumski', 'wro-quattro-templi']
  },
  {
    id: 'wro-quattro-templi',
    cityId: 'breslavia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Quartiere dei Quattro Templi (Dzielnica Czterech Świątyń)',
    namePl: 'Dzielnica Czterech Wyznań / Synagoga pod Białym Bocianem',
    zone: 'Università Barocca e Quartiere dei Quattro Templi',
    type: 'quartiere',
    stars: 1,
    categories: ['storico', 'religioso'],
    lat: 51.1086,
    lon: 17.0241,
    description: {
      presentation:
        'Nel settore occidentale della Città Vecchia tra le vie Pawła Włodkowica, Świętego Antoniego e Kazimierza Wielkiego convivono a distanza di poche centinaia di metri una sinagoga ottocentesca, una chiesa cattolica barocca, una chiesa evangelico-luterana e una cattedrale ortodossa: un’area ribattezzata Quartiere del Rispetto Reciproco.',
      historicalContext:
        'Questa prossimità non è frutto del caso ma della lunga storia multiconfessionale di Breslavia, dove la comunità ebraica riformata eresse la Sinagoga della Cicogna Bianca nel 1829 mentre le diverse confessioni cristiane mantenevano propri luoghi di culto lungo l’asse delle antiche mura. Dopo le devastazioni della Notte dei Cristalli del 1938 e della guerra, la sinagoga sopravvisse venendo infine restaurata e riaperta negli anni Duemila come vivace centro culturale.',
      artAndArchitecture:
        'La Sinagoga della Cicogna Bianca (Synagoga pod Białym Bocianem), disegnata da Carl Ferdinand Langhans in sobrio stile classicista all’interno di un raccolto cortile, conserva le ampie gallerie femminili su due ordini di colonne e l’Arca della Torah ricostruita. Pochi isolati più a nord s’incontra la monumentale Chiesa barocca di Sant’Antonio da Padova, la neoclassica Chiesa della Divina Provvidenza evangelica e la Cattedrale Ortodossa della Natività della Vergine Maria.',
      visitExperience:
        'Oltre al percorso tra i quattro luoghi di culto, le vie del quartiere — soprattutto Ulica Włodkowica e il suggestivo Passaggio Neon Side nel cortile al civico 46, dove sono raccolte le storiche insegne luminose al neon della Breslavia anni Sessanta-Ottanta — rappresentano oggi uno dei distretti culturali e gastronomici più autentici della città.'
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Circa 5 minuti a piedi a ovest del Rynek lungo Ulica Ruska e Pawła Włodkowica.',
      publicTransport: 'Fermate tram Narodowe Forum Muzyki o Plac Jana Pawła II.',
      openingHoursNote: 'Il quartiere e il cortile dei neon sono sempre accessibili; la Sinagoga è visitabile nei giorni feriali e la domenica (chiusa il sabato per Shabbat). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Ingresso a pagamento per l’interno e le mostre della Sinagoga della Cicogna Bianca. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.fbk.org.pl',
      accessibility: 'Vie pianeggianti in tutto il distretto.',
      tips: 'Visitare il cortile di Neon Side al civico 46 di Ulica Ruska dopo il tramonto, quando tutte le vecchie insegne storiche sono accese.'
    },
    nearbyPlaceIds: ['wro-rynek-municipio', 'wro-aula-leopoldina']
  },
  {
    id: 'wro-panorama-raclawice',
    cityId: 'breslavia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Panorama della Battaglia di Racławice',
    namePl: 'Panorama Racławicka',
    zone: 'Centro Storico e Parco Słowacki',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 51.1101,
    lon: 17.0445,
    description: {
      presentation:
        'Dipinto monumentale circolare lungo 114 metri e alto 15 metri, il Panorama di Racławice è uno dei rarissimi ciclorami ottocenteschi al mondo conservati integralmente e uno dei simboli più amati della memoria storica polacca.',
      historicalContext:
        'Realizzato tra il 1893 e il 1894 a Leopoli da un’équipe di pittori guidata da Jan Styka e Wojciech Kossak per il centenario dell’Insurrezione di Kościuszko, raffigura la vittoriosa battaglia di Racławice del 4 aprile 1794 contro l’esercito russo, vinta grazie all’assalto dei contadini armati di falci da guerra (kosynierzy). Trasferito a Breslavia da Leopoli dopo il 1945, fu a lungo tenuto nei depositi dalle autorità comuniste fino all’apertura della speciale rotonda modernista nel 1985.',
      artAndArchitecture:
        'La rotonda cilindrica progettata da Marek Dziekoński e Ewa Dziekońska avvolge interamente lo spettatore al centro di una piattaforma panoramica sopraelevata. Attraverso l’uso sapiente della prospettiva, dell’illuminazione naturale diffusa dall’alto e di un reale terreno tridimensionale in primo piano con tronchi, zolle, ruote e cespugli che si fonde impercettibilmente con la tela dipinta, si crea un’illusione ottica di profondità sorprendente.',
      visitExperience:
        'L’ingresso avviene per turni di trenta minuti con audioguida (disponibile anche in italiano) che illumina e commenta in sequenza i principali episodi della battaglia mentre il pubblico ruota lungo la piattaforma centrale.'
    },
    practical: {
      recommendedTime: '45 minuti (visita a turno fisso)',
      locationAndAccess: 'Ulica Jana Ewangelisty Purkyniego 11, tra il Rynek e Ostrów Tumski.',
      publicTransport: 'Fermata tram Galeria Dominikańska o Urząd Wojewódzki.',
      openingHoursNote: 'Aperto da martedì a domenica (chiuso lunedì). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto con ingresso a orario contingentato; il biglietto consente di visitare gratuitamente entro pochi giorni anche il vicino Museo Nazionale di Breslavia e il Padiglione delle Quattro Cupole. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://mnwr.pl',
      accessibility: 'Piattaforma accessibile tramite ascensore dedicato.',
      tips: 'Prenotare la fascia oraria online con anticipo e abbinare la visita al vicinissimo Museo Nazionale di Breslavia affacciato sull’Oder.'
    },
    nearbyPlaceIds: ['wro-ostrow-tumski', 'wro-rynek-municipio', 'wro-hala-stulecia']
  },
  {
    id: 'wro-hala-stulecia',
    cityId: 'breslavia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Sala del Centenario (Hala Stulecia)',
    namePl: 'Hala Stulecia',
    zone: 'Complesso del Centenario e Parco Szczytnicki',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Sala del Centenario a Breslavia',
      year: 2006,
      criterion: 'Criterio (i)(ii)(iv) — pietra miliare nella storia dell’architettura in cemento armato.',
    },
    lat: 51.1070,
    lon: 17.0772,
    description: {
      presentation:
        'Costruita tra il 1911 e il 1913 su progetto dell’architetto Max Berg, la Sala del Centenario è un caposaldo assoluto dell’architettura modernista mondiale: al momento dell’inaugurazione la sua cupola in cemento armato da 65 metri di diametro era la più grande mai costruita dopo l’epoca romana.',
      historicalContext:
        'Eretta in occasione dell’Esposizione del Centenario per commemorare i cento anni dalla vittoria prussiana su Napoleone a Lipsia, la sala fu concepita come edificio civico polivalente per congressi, concerti e mostre. Sopravvissuta pressoché intatta all’assedio del 1945, fu iscritta nel Patrimonio UNESCO nel 2006.',
      artAndArchitecture:
        'Max Berg eliminò ogni mascheramento storicista lasciando a vista la struttura portante in cemento armato: quattro giganteschi archi parabolici sostengono una cupola nervata a gradoni concentrici con anelli vetrati che inondano l’interno di luce naturale, su una pianta simmetrica quadrifoglio. L’intero complesso comprende anche la lunga Pergola ellittica in cemento che abbraccia la fontana panoramica e il vicino Padiglione delle Quattro Cupole progettato da Hans Poelzig (oggi sede di una splendida sezione d’arte contemporanea del Museo Nazionale).',
      visitExperience:
        'La passeggiata attraverso il Visitor Centre (Discovery Center) permette di comprendere l’audacia ingegneristica della costruzione e, quando non sono in corso fiere o eventi sportivi, di accedere alla vasta navata centrale sotto la cupola.'
    },
    practical: {
      recommendedTime: '1,5–2 ore (con Padiglione delle Quattro Cupole)',
      locationAndAccess: 'Ulica Wystawowa 1, sul bordo del Parco Szczytnicki a est del centro.',
      publicTransport: 'Tram diretti dal centro (es. linee 1, 2, 4, 10) fino alla fermata Hala Stulecia / Zoo in circa 15 minuti.',
      openingHoursNote: 'L’area esterna con la Pergola è sempre accessibile; l’interno della cupola e il Visitor Centre seguono orari diurni soggetti anche al calendario eventi. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Passeggiata libera sotto la Pergola; biglietti per il Visitor Centre / accesso interno e per il Padiglione delle Quattro Cupole. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://halastulecia.pl',
      accessibility: 'Complesso completamente pianeggiante e accessibile.',
      tips: 'Da maggio a ottobre la Fontana Multimediale di fronte alla Pergola offre giochi d’acqua e musica allo scoccare delle ore diurne e spettacoli serali luminosi nei weekend.'
    },
    nearbyPlaceIds: ['wro-parco-szczytnicki', 'wro-panorama-raclawice', 'wro-ostrow-tumski']
  },
  {
    id: 'wro-parco-szczytnicki',
    cityId: 'breslavia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Parco Szczytnicki e Giardino Giapponese',
    namePl: 'Park Szczytnicki i Ogród Japoński',
    zone: 'Complesso del Centenario e Parco Szczytnicki',
    type: 'parco-paesaggistico',
    stars: 1,
    categories: ['ambientale', 'artistico'],
    lat: 51.1103,
    lon: 17.0815,
    description: {
      presentation:
        'Adiacente alla Sala del Centenario, il Parco Szczytnicki è il maggiore e più antico polmone verde storico di Breslavia (oltre 100 ettari), custode di alberi monumentali, dell’elegante Giardino Giapponese creato per l’esposizione del 1913 e di una chiesetta cinquecentesca in legno.',
      historicalContext:
        'Iniziato alla fine del Settecento come parco privato del principe Federico Luigi di Hohenlohe-Ingelfingen e poi ampliato nell’Ottocento come parco pubblico su progetto di Peter Joseph Lenné, accolse nel 1913 il padiglione esotico del Giardino Giapponese disegnato dal conte Fritz von Hochberg con l’aiuto del maestro giardiniere Mankichi Arai. Danneggiato dall’alluvione dell’Oder del 1997, il giardino giapponese è stato restaurato con la partecipazione di maestri giapponesi di Nagoya.',
      artAndArchitecture:
        'Il grande parco alterna viali di querce secolari, prati ondulati e corsi d’acqua attraversati da sentieri tranquilli, nascondendo al suo interno la chiesetta lignea cinquecentesca di San Giovanni Nepomuceno trasferita qui dall’Alta Slesia nel 1913. Nel recinto dedicato del Giardino Giapponese ogni pietra, ponticello, lanterna in granito e cascata segue i principi compositivi tradizionali dello stile sukiya e tsukiyama.',
      visitExperience:
        'È il luogo ideale per una pausa verde rigenerante dopo le visite urbane di Breslavia, abbinabile nello stesso pomeriggio con lo Zoo storico e il padiglione marino dell’Afrykarium sul lato opposto del viale.'
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Adama Mickiewicza 1 (Giardino Giapponese) / Parco Szczytnicki, accanto ad Hala Stulecia.',
      publicTransport: 'Fermate tram Hala Stulecia o Park Szczytnicki.',
      openingHoursNote: 'Il Parco Szczytnicki è sempre aperto; il Giardino Giapponese apre stagionalmente di norma da aprile a ottobre. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Parco Szczytnicki a ingresso libero; biglietto d’ingresso per il Giardino Giapponese. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://zzm.wroc.pl',
      accessibility: 'Sentieri principali pianeggianti in terra battuta e ghiaia fine.',
      tips: 'In maggio-giugno la fioritura dei rododendri e delle azalee nel Giardino Giapponese è particolarmente scenografica.'
    },
    nearbyPlaceIds: ['wro-hala-stulecia', 'wro-panorama-raclawice']
  },
  {
    id: 'swidnica-chiesa-pace',
    cityId: 'swidnica',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Chiese della Pace di Świdnica e Jawor',
    namePl: 'Kościoły Pokoju w Świdnicy i Jaworze',
    zone: 'Chiese della Pace UNESCO',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    unesco: {
      officialName: 'Chiese della Pace a Jawor e Świdnica',
      year: 2001,
      criterion: 'Criterio (iii)(iv)(vi) — più grandi edifici religiosi a graticcio d’Europa, simbolo di tolleranza religiosa.',
    },
    lat: 50.8464,
    lon: 16.4917,
    description: {
      presentation:
        'Costruite a metà del XVII secolo in condizioni di estrema restrizione religiosa, le Chiese della Pace luterane di Świdnica e di Jawor rappresentano gli edifici sacri a graticcio più monumentali al mondo, capolavori di ingegneria lignea e di pittura barocca protestante.',
      historicalContext:
        'Con la Pace di Vestfalia del 1648, la cattolica Slesia asburgica concesse alla minoranza protestante di erigere tre chiese (a Głogów, distrutta da un incendio, Jawor e Świdnica), imponendo però divieti severi: fuori dalle mura, lontane dalla gittata di cannone, completate entro un anno, senza campanili e costruite unicamente con materiali non durevoli (legno, paglia, sabbia e argilla). L’architetto Albrecht von Saebisch trasformò tali limiti in un trionfo costruttivo.',
      artAndArchitecture:
        'L’esterno sobrio a travi scure e intonaco chiaro non lascia presagire lo sfarzo dell’interno: sia a Jawor sia soprattutto a Świdnica (lunga 44 metri, con capienza fino a 7.500 fedeli), lo spazio si articola intorno a molteplici ordini sovrapposti di gallerie lignee decorate da centinaia di scene bibliche, stemmi delle corporazioni e logge nobiliari barocche in oro e azzurro. A Świdnica il battistero e il pulpito intagliati da Gottfried August Hoffmann sono di squisita fattura.',
      visitExperience:
        'Entrare nella Chiesa della Pace della Santissima Trinità a Świdnica, immersa in un quieto cimitero storico alberato ("Piazza della Pace"), offre un senso di stupore immediato per il contrasto tra la modestia materiale delle pareti e la grandiosità teatrale dell’aula.'
    },
    practical: {
      recommendedTime: '1 ora per ciascuna chiesa',
      locationAndAccess: 'Plac Pokoju 6 a Świdnica (55 km da Breslavia); Park Pokoju 2 a Jawor (circa 35 km più a nord).',
      publicTransport: 'Treni regionali diretti Koleje Dolnośląskie da Wrocław Główny a Świdnica Miasto (circa 55 minuti) e poi 15 minuti a piedi.',
      openingHoursNote: 'Aperte alla visita turistica soprattutto da aprile a ottobre (nei mesi invernali spesso visitabili previo accordo telefonico). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso per contribuire alla conservazione delle strutture storiche (con audioguida inclusa). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://kosciolpokoju.pl',
      accessibility: 'Il piano terra della navata di Świdnica è pianeggiante; l’accesso alle gallerie avviene tramite scale lignee.',
      tips: 'Dedicare un’ora anche al centro storico di Świdnica, con la Cattedrale gotica dalla torre altissima (101 m) e la fontana del Rynek.'
    },
    nearbyPlaceIds: ['ksiaz-castello', 'wro-rynek-municipio']
  },
  {
    id: 'ksiaz-castello',
    cityId: 'walbrzych',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Castello di Książ',
    namePl: 'Zamek Książ w Wałbrzychu',
    zone: 'Promontorio di Książ',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico', 'ambientale'],
    lat: 50.8422,
    lon: 16.2918,
    description: {
      presentation:
        'Arroccato su uno sperone roccioso avvolto dalle fitte foreste del Parco Paesaggistico di Książ sopra la gola del torrente Pełcznica, il Castello di Książ (Fürstenstein) è il terzo castello più vasto della Polonia dopo Malbork e il Wawel, con oltre quattrocento stanze e dodici terrazze fiorite.',
      historicalContext:
        'Fondato alla fine del Duecento dal duca Bolko I il Severo dei Piast di Świdnica-Jawor come "chiave della Slesia", dal 1509 appartenne per oltre quattro secoli alla potente famiglia Hochberg von Pless. La figura più celebre della dimora fu Mary Theresa Cornwallis-West (principessa Daisy von Pless), aristocratica britannica che animò la corte tra Belle Époque e Primo dopoguerra. Nel 1941 il castello fu requisito dal Terzo Reich e l’Organizzazione Todt scavò profondi tunnel sotto le fondamenta nell’ambito del misterioso complesso "Riese".',
      artAndArchitecture:
        'L’edificio attuale riflette il susseguirsi di ampliamenti medievali, rinascimentali, barocchi (notevole il maestoso Salone Massimiliano riccamente stuccato) e di un grande intervento storicista di inizio Novecento sul corpo occidentale e sulle torri. Le terrazze panoramiche su più livelli disposte sul fianco meridionale si affacciano sulle gole boscose.',
      visitExperience:
        'I percorsi di visita conducono attraverso i saloni di rappresentanza barocchi, le sale ricostruite della vita quotidiana di Daisy von Pless e, con biglietto dedicato, nelle vaste gallerie sotterranee scavate a 50 metri di profondità dai prigionieri durante la Seconda guerra mondiale. Il complesso include le vicine scuderie storiche degli stalloni slesiani e la Serra di Palme di Lubiechów.'
    },
    practical: {
      recommendedTime: '2,5–3,5 ore',
      locationAndAccess: 'Ulica Piastów Śląskich 1, alla periferia nord di Wałbrzych (circa 70 km a sud-ovest di Breslavia).',
      publicTransport: 'Treni da Breslavia a Wałbrzych Szczawienko o Świebodzice, quindi autobus urbano linea 8 fino alle porte del parco.',
      openingHoursNote: 'Aperto tutto l’anno con orari più estesi da aprile a ottobre; i sotterranei prevedono turni guidati dedicati. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietti differenziati in base ai percorsi scelti (Castello, Terrazze, Sotterranei, Palmiarnia). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.ksiaz.walbrzych.pl',
      accessibility: 'Il percorso classico nei saloni dispone parzialmente di ascensori; l’accesso ai sotterranei e alle terrazze inferiori comporta scale e tratti ripidi.',
      tips: 'Salire anche al punto panoramico boscoso sopra il vecchio castello Stary Książ sul versante opposto della gola per fotografare l’intero complesso sospeso tra i boschi.'
    },
    nearbyPlaceIds: ['swidnica-chiesa-pace', 'karkonosze-parco', 'wro-rynek-municipio']
  },
  {
    id: 'karkonosze-parco',
    cityId: 'jelenia-gora',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Parco Nazionale dei Monti dei Giganti (Karkonosze) e Chiesa Wang',
    namePl: 'Karkonoski Park Narodowy i Świątynia Wang',
    zone: 'Monti dei Giganti e Karpacz',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale', 'religioso'],
    lat: 50.7775,
    lon: 15.7244,
    description: {
      presentation:
        'Lungo il confine boemo dei Sudeti occidentali, il Parco Nazionale dei Monti dei Giganti (Karkonosze) custodisce un ambiente subalpino unico di torbiere sommitali, circhi glaciali granitici e cascate, ai cui piedi sorge a Karpacz la singolare chiesa norvegese a doghe di Wang.',
      historicalContext:
        'Ampiamente esplorati nel XIX secolo da naturalisti e romantici, i Karkonosze formano dal 1992 una Riserva della Biosfera transfrontaliera UNESCO insieme al parco ceco Krkonoše. A Karpacz Górna, nel 1842 re Federico Guglielmo IV di Prussia fece rimontare e donare alla comunità locale l’antica chiesa lignea norvegese del XII secolo proveniente dal villaggio di Vang.',
      artAndArchitecture:
        'La Chiesa Wang (Świątynia Wang) è una rara stavkirke medievale scandinava in pino silvestre montata senza chiodi metallici, con portali scolpiti a intrecci vichinghi e animali fantastici, protetta da un campanile ottocentesco in granito slesiano contro i venti montani. In quota il parco offre le pareti verticali dei circhi glaciali di Śnieżne Kotły, il laghetto Mały Staw con il rifugio storico Samotnia e la vetta conica dello Śnieżka (1.603 m) con l’avveniristico osservatorio meteorologico a dischi degli anni Settanta.',
      visitExperience:
        'La salita dalla Chiesa Wang attraverso il bosco lungo il sentiero blu conduce al suggestivo lago Mały Staw (circa 1,5 ore) e prosegue fino alla cresta sommitale dello Śnieżka (oppure agevolata dalla seggiovia da Karpacz verso Kopa). L’intero versante offre panorami vastissimi su Bassa Slesia e Boemia.'
    },
    practical: {
      recommendedTime: '1 giornata per Karpacz, Wang e Mały Staw / Śnieżka',
      locationAndAccess: 'Accesso principale da Karpacz (Ulica Na Śnieżkę 8 per la Chiesa Wang) o Szklarska Poręba, circa 18 km a sud di Jelenia Góra.',
      publicTransport: 'Treni da Breslavia a Jelenia Góra e Szklarska Poręba, collegati da autobus frequenti verso Karpacz Górna.',
      openingHoursNote: 'Sentieri accessibili tutto l’anno (con particolare cautela invernale per vento forte e ghiaccio sulla cresta dello Śnieżka); Chiesa Wang aperta in orari diurni salvo funzioni. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto giornaliero di accesso al Parco Nazionale ai varchi dei sentieri; ingresso a pagamento per il recinto e la visita della Chiesa Wang. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://kpnmab.pl',
      accessibility: 'Sentieri montani su lastricato storico di granito o terra battuta con pendenza sostenuta.',
      tips: 'Le condizioni meteo sullo Śnieżka sono tra le più ventose dell’Europa centrale: portare sempre uno strato antivento anche in agosto.'
    },
    nearbyPlaceIds: ['ksiaz-castello', 'muzakow-parco-unesco', 'wro-rynek-municipio']
  },

  // ============================================================================
  // GRANDE POLONIA, CUIAVIA-POMERANIA, OPOLE & LUBUSZ
  // ============================================================================
  {
    id: 'poznan-ostrow-tumski',
    cityId: 'poznan',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Ostrów Tumski e Cattedrale di Poznań',
    namePl: 'Ostrów Tumski i Bazylika Archikatedralna w Poznaniu',
    zone: 'Ostrów Tumski (Isola della Cattedrale)',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico'],
    lat: 52.4114,
    lon: 16.9490,
    description: {
      presentation:
        'Separata dal centro urbano dai rami della Warta e del fiume Cybina, Ostrów Tumski a Poznań è il luogo fisico in cui nel X secolo nacque lo Stato polacco cristiano sotto il duca Mieszko I.',
      historicalContext:
        'Gli scavi archeologici sotto la cattedrale hanno riportato alla luce le imponenti fortificazioni in legno e terra dell’antico borgo ducale (gród) dei Piast e i resti delle vasche battesimali del 966. Qui sorse nel 968 la prima cattedrale missionaria di Polonia retta dal vescovo Giordano.',
      artAndArchitecture:
        'La Cattedrale gotica in mattoni dei Santi Pietro e Paolo, ricostruita dopo il grave incendio del 1945 riportando alla luce l’aspetto gotico originario, custodisce nei sotterranei i resti murari della basilica preromanica e romanica. Dietro l’altare maggiore si apre la Cappella d’Oro (Złota Kaplica), allestita nell’Ottocento in stile neobizantino per accogliere le spoglie dei primi due sovrani polacchi: Mieszko I e re Boleslao I il Coraggioso.',
      visitExperience:
        'Dopo la visita alle navate e alla cripta archeologica della Cattedrale, attraversando la passerella metallica sul fiume Cybina si raggiunge il centro multimediale Brama Poznania (Porta di Poznań), un cubo minimalista in cemento affacciato sull’isola che illustra con rigore storico le origini della dinastia Piast.'
    },
    practical: {
      recommendedTime: '2 ore (Cattedrale + Brama Poznania)',
      locationAndAccess: 'Ulica Ostrów Tumski 17, 15 minuti a piedi a est dello Stary Rynek.',
      publicTransport: 'Fermata tram Katedra o Rondo Śródka.',
      openingHoursNote: 'Cattedrale aperta quotidianamente fuori orari liturgici (sotterranei con orari ridotti); Brama Poznania chiusa di norma il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Ingresso gratuito alla navata della Cattedrale; biglietti per i sotterranei archeologici e per Brama Poznania. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://bramapoznania.pl',
      accessibility: 'Brama Poznania e la navata della Cattedrale sono accessibili; le cripte archeologiche hanno scale interne.',
      tips: 'Attraversare a piedi il pittoresco quartiere di Śródka al termine della visita, celebre per il grande murale illusionistico tridimensionale sulle sue case.'
    },
    nearbyPlaceIds: ['poznan-stary-rynek', 'gniezno-cattedrale', 'biskupin-riserva']
  },
  {
    id: 'poznan-stary-rynek',
    cityId: 'poznan',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Piazza del Mercato Vecchio (Stary Rynek) e Municipio Rinascimentale',
    namePl: 'Stary Rynek i Ratusz w Poznaniu',
    zone: 'Città Vecchia e Stary Rynek',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.4083,
    lon: 16.9339,
    description: {
      presentation:
        'Terza piazza storica più ampia della Polonia, lo Stary Rynek di Poznań è incorniciato da palazzi ricostruiti dopo il 1945 e dominato dallo scenografico Municipio rinascimentale a tre ordini di logge, uno dei massimi esempi di architettura civile italiana trapiantata nell’Europa settentrionale.',
      historicalContext:
        'Centro della città fondata sulla riva sinistra della Warta nel 1253, la piazza raggiunse il culmine della prosperità nel Cinquecento grazie alle fiere commerciali. A seguito di un grave incendio nel 1536, il consiglio cittadino affidò il rifacimento del palazzo municipale all’architetto ticinese-italiano Giovanni Battista di Quadro (1550–1560).',
      artAndArchitecture:
        'Il Municipio presenta un’ampia facciata bianca scandita da tre ordini sovrapposti di arcate rinascimentali, coronata da un alto attico decorato con medaglioni e da una torretta centrale sopra l’orologio meccanico. Alle spalle del Municipio le strette e variopinte "Case dei Pescivendoli" (Domki Budnicze) conservano portici cinquecenteschi al pianoterra. A pochi isolati a sud si apre la sfarzosa chiesa barocca della Fara (Collegiata di Santa Maria Maddalena).',
      visitExperience:
        'Ogni giorno alle 12:00 in punto, sopra il quadrante centrale della facciata del Municipio si aprono le porticine metalliche e due capretti meccanici (Koziołki) si scontrano dodici volte con le corna, rito folclorico cittadino amatissimo dal XVI secolo. Sotto le volte affrescate della Grande Vestibolo al primo piano (Museo di Storia di Poznań) si apprezza la raffinatezza della corte rinascimentale polacca.'
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Centro storico pedonale di Poznań.',
      publicTransport: 'Fermate tram Marcinkowskiego o Plac Wielkopolski.',
      openingHoursNote: 'Piazza sempre accessibile; il Museo nel Municipio chiude generalmente il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Accesso libero alla piazza e allo spettacolo esterno delle 12:00; biglietto per l’interno del Municipio (Museo di Storia di Poznań). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://mnp.art.pl',
      accessibility: 'Piazza pianeggiante rinnovata; le sale interne del Municipio comportano scale storiche.',
      tips: 'Arrivare davanti al Municipio almeno dieci minuti prima delle 12:00 per trovare buona visibilità sotto la torre dell’orologio.'
    },
    nearbyPlaceIds: ['poznan-ostrow-tumski', 'gniezno-cattedrale']
  },
  {
    id: 'gniezno-cattedrale',
    cityId: 'gniezno',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Cattedrale Primaziale di Gniezno e Porte di Bronzo',
    namePl: 'Archikatedra Gnieźnieńska i Drzwi Gnieźnieńskie',
    zone: 'Collina di Lech',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    lat: 52.5372,
    lon: 17.5959,
    description: {
      presentation:
        'Sulla Collina di Lech nella prima capitale storica della Polonia, la Cattedrale dell’Assunta di Gniezno custodisce uno dei massimi monumenti dell’arte romanica europea: le monumentali Porte bronzee del XII secolo istoriate con la vita e il martirio di Sant’Adalberto.',
      historicalContext:
        'Nel 997 il duca Boleslao il Coraggioso riscattò a peso d’oro il corpo di Sant’Adalberto (Wojciech), ucciso durante la missione in Prussia, seppellendolo a Gniezno. Nell’anno 1000 l’imperatore Ottone III giunse qui in pellegrinaggio proclamando la creazione della prima provincia ecclesiastica polacca. Nella cattedrale furono incoronati i primi cinque re di Polonia tra il 1025 e il 1300.',
      artAndArchitecture:
        'L’edificio attuale è un’imponente basilica gotica in mattoni eretta tra il 1342 e il 1390 sul sito delle precedenti cattedrali preromaniche e romaniche, circondata da cappelle gentilizie e coronata da due torri con elmi barocchi. Al centro del presbiterio brilla il reliquiario barocco in argento sbalzato eseguito da Peter von der Rennen (1662). Ma il tesoro inestimabile sono le Drzwi Gnieźnieńskie (circa 1175): due battenti fusi in bronzo con diciotto formelle a rilievo che narrano, come un racconto scolpito continuo, tutta l’esistenza di Sant’Adalberto circondata da un fregio vegetale abitato da figure allegoriche.',
      visitExperience:
        'La visita guidata permette di osservare da vicino le Porte di Gniezno nel portico meridionale, scendere nei sotterranei con i resti delle prime basiliche di Mieszko I e salire sulla torre per dominare la città e il vicino Museo delle Origini dello Stato Polacco.'
    },
    practical: {
      recommendedTime: '1,5 ore',
      locationAndAccess: 'Ulica Jana Łaskiego, Collina di Lech, 15 minuti a piedi dalla stazione ferroviaria di Gniezno.',
      publicTransport: 'Treni regionali diretti da Poznań (circa 40 minuti) e da Toruń/Inowrocław.',
      openingHoursNote: 'Aperta quotidianamente; l’accesso dedicato alle Porte di Bronzo e alle cripte ha turni di visita guidata al di fuori delle celebrazioni liturgiche. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso alla navata centrale per la preghiera è gratuito; biglietti per la visita dettagliata alle Porte di Bronzo, Cripte, Torre e Museo Arcidiocesano. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://archikatedra.pl',
      accessibility: 'Navata e portico accessibili; sotterranei e torre mediante scale.',
      tips: 'Completare la giornata a 20 minuti di distanza visitando l’isola archeologica di Ostrów Lednicki o il sito di Biskupin.'
    },
    nearbyPlaceIds: ['biskupin-riserva', 'poznan-ostrow-tumski', 'torun-citta-medievale']
  },
  {
    id: 'torun-citta-medievale',
    cityId: 'torun',
    voivodeshipId: 'cuiavia-pomerania',
    nameIt: 'Città Medievale di Toruń e Casa di Copernico',
    namePl: 'Zespół Staromiejski Torunia i Dom Mikołaja Kopernika',
    zone: 'Complesso Medievale UNESCO',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Città medievale di Toruń',
      year: 1997,
      criterion: 'Criterio (ii)(iv) — eccezionale conservazione autentica di una città anseatica gotica in mattoni.',
    },
    lat: 53.0102,
    lon: 18.6046,
    galleryNotes: [
      { title: 'Municipio Vecchio (Ratusz Staromiejski)', detail: 'Massiccio palazzo gotico quadrangolare del XIII-XIV secolo con cortile interno e torre panoramica.' },
      { title: 'Mura lungo la Vistola e Torre Pendente', detail: 'Porte fluviali medievali e torre difensiva inclinata di circa 1,46 metri rispetto alla verticale.' }
    ],
    description: {
      presentation:
        'A differenza di Varsavia, Danzica o Breslavia, la Città Vecchia di Toruń superò la Seconda guerra mondiale senza subire distruzioni belliche: le sue strade, le chiese gotiche in mattoni, i granai anseatici e i palazzi mercantili sono autentici originali del XIII-XV secolo e formano uno dei complessi medievali più integri d’Europa.',
      historicalContext:
        'Fondata nel 1233 dall’Ordine Teutonico sul guado della Vistola e sviluppata con l’aggiunta della Città Nuova nel 1264, Toruń entrò nella Lega Anseatica diventando un grande emporio fluviale. Nel 1454 i cittadini stessi si ribellarono ai Cavalieri Teutonici distruggendone il castello e ponendosi sotto la protezione del Re di Polonia; pochi anni dopo, nel 1473, in una casa patrizia cittadina nacque l’astronomo Niccolò Copernico.',
      artAndArchitecture:
        'Sul Rynek Staromiejski si erge il colossale Municipio Vecchio in mattoni rossi a pianta quadrilatera, che riuniva sotto lo stesso tetto la corte di giustizia, i banchi dei mercanti e la sala del consiglio (oggi Museo Distrettuale con ricche vetrate medievali e ritratti storici). Attorno svettano tre grandiosi templi gotici: la Cattedrale dei Santi Giovanni con la campana Tuba Dei, la Chiesa francescana della Vergine Maria e la Chiesa di San Giacomo nella Città Nuova.',
      visitExperience:
        'La visita unisce l’architettura gotica alla scienza e alla tradizione dolciaria: nella Casa di Niccolò Copernico in Ulica Kopernika un museo rinnovato racconta l’ambiente familiare dell’astronomo e la rivoluzione eliocentrica, mentre lungo i bastioni sul lungofiume della Vistola s’incontrano i grandi granai a frontone, la Torre Pendente (Krzywa Wieża) e le botteghe tradizionali del pan di zenzero speziato (pierniki).'
    },
    practical: {
      recommendedTime: '1,5–2 giorni',
      locationAndAccess: 'Centro storico sulla riva destra della Vistola; circa 15 minuti a piedi o 2 fermate di autobus dalla stazione principale Toruń Główny (oltre il ponte) o direttamente da Toruń Miasto.',
      publicTransport: 'Tram e autobus urbani verso Plac Rapackiego.',
      openingHoursNote: 'Centro storico sempre accessibile; i musei del Municipio e la Casa di Copernico osservano di norma chiusura settimanale il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Accesso libero alle piazze e alle rovine esterne; biglietti separati o pass combinato per il Municipio (con torre), Casa di Copernico, Rovine del Castello e Museo del Pan di Zenzero. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeum.torun.pl',
      accessibility: 'Piazza del mercato e assi principali pianeggianti; alcune case storiche e la torre panoramica del Municipio comportano scale.',
      tips: 'Salire sulla Torre del Municipio nel tardo pomeriggio per ammirare l’intera scacchiera dei tetti gotici rossi riflessi verso la Vistola.'
    },
    nearbyPlaceIds: ['bydgoszcz-isola-mulini', 'biskupin-riserva', 'malbork-castello']
  },
  {
    id: 'bydgoszcz-isola-mulini',
    cityId: 'bydgoszcz',
    voivodeshipId: 'cuiavia-pomerania',
    nameIt: 'Isola dei Mulini (Wyspa Młyńska) e Granai sul Brda',
    namePl: 'Wyspa Młyńska i Spichrze nad Brdą w Bydgoszczy',
    zone: 'Isola dei Mulini e Lungofiume Brda',
    type: 'quartiere',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 53.1225,
    lon: 17.9977,
    description: {
      presentation:
        'Adagiata nel cuore di Bydgoszcz tra i rami e le chiuse del fiume Brda e del canale Młynówka, l’Isola dei Mulini forma un’oasi verde circondata da antichi edifici industriali e granai ottocenteschi riconvertiti in musei e caffè sull’acqua.',
      historicalContext:
        'Già dal XIV secolo sull’isola sorsero mulini ad acqua e la zecca reale che coniò celebre moneta d’oro polacca nel Seicento. Con la costruzione del Canale di Bydgoszcz nel 1774, che collegò per la prima volta Vistola e Oder, la città divenne un nodo idraulico e commerciale di prim’ordine nell’Ottocento.',
      artAndArchitecture:
        'I vecchi edifici in mattoni dei Mulini Rother (Młyny Rothera), il Granaio Bianco, la Casa Rossa e i caratteristici edifici a graticcio lungo l’acqua compongono un insieme fluviale armonioso, affiancato dalla scultura contemporanea sospesa su un filo sopra il Brda ("Przechodzący przez rzekę") e dai celebri tre granai a graticcio simbolo cittadino.',
      visitExperience:
        'Passeggiando lungo i pontili in legno tra salici piangenti e chiuse navigabili (in stagione transitano anche tram acquatici ecologici), si possono visitare le collezioni d’arte nei padiglioni del Museo Distrettuale, l’antica Zecca e il centro culturale dei Mulini Rother.'
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Centro cittadino di Bydgoszcz, 5 minuti a piedi dallo Stary Rynek.',
      publicTransport: '20 minuti a piedi dalla stazione Bydgoszcz Główna oppure linee tram fino a Stary Rynek / Opera.',
      openingHoursNote: 'L’isola e i parchi sono sempre aperti; le sedi museali chiudono solitamente il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Passeggiata sull’isola gratuita; biglietti per i singoli padiglioni museali e il Museo del Sapone nel vicino centro storico. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeum.bydgoszcz.pl',
      accessibility: 'Interamente pianeggiante con passerelle moderne prive di barriere.',
      tips: 'Gli amanti della storia industriale del Novecento possono completare la visita a Bydgoszcz raggiungendo nella foresta periferica il museo Exploseum (ex fabbrica di esplosivi DAG Bromberg).'
    },
    nearbyPlaceIds: ['torun-citta-medievale', 'biskupin-riserva']
  },
  {
    id: 'biskupin-riserva',
    cityId: 'biskupin',
    voivodeshipId: 'cuiavia-pomerania',
    nameIt: 'Riserva Archeologica di Biskupin',
    namePl: 'Rezerwat Archeologiczny w Biskupinie',
    zone: 'Riserva Archeologica sul Lago',
    type: 'sito-storico',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 52.7897,
    lon: 17.7450,
    description: {
      presentation:
        'Soprannominata la "Pompei polacca", la Riserva Archeologica di Biskupin ricostruisce in scala reale su una penisola lacustre un abitato fortificato dell’età del ferro risalente a circa 2.700 anni fa (cultura lusaziana, intorno al 738 a.C.).',
      historicalContext:
        'Nell’estate del 1933, in seguito all’abbassamento artificiale del livello del lago di Biskupin, il maestro locale Walenty Szwajcer notò affiorare dall’acqua decine di pali lignei ordinati. Gli scavi diretti dal professor Józef Kostrzewski rivelarono che la torba povera di ossigeno aveva conservato quasi intatte le fondazioni di oltre cento case lignee e le palizzate difensive.',
      artAndArchitecture:
        'L’insediamento occupava una superficie ovale di circa due ettari circondata da un argine in cassoni di quercia riempiti di terra e pietre (alto 6 metri), una diga frangiflutti e un’unica porta d’ingresso con torre di guardia. All’interno, tredici lunghe case a schiera parallele si affacciavano su undici strade lastricate in tronchi, tutte costruite secondo un sorprendente modulo urbanistico pianificato.',
      visitExperience:
        'Oltre alla visita delle strade e degli interni ricostruiti dell’abitato lusaziano, il grande parco archeologico comprende una ricostruzione di un villaggio neolitico delle "case lunghe", un borgo altomedievale dei primi Piast, recinti con razze animali antiche (tra cui cavallini konik polski) e un moderno padiglione museale.'
    },
    practical: {
      recommendedTime: '2–3 ore',
      locationAndAccess: 'Biskupin 17, 10 km a sud di Żnin nella regione storica di Pałuki.',
      publicTransport: 'Collegamento più comodo in auto da Gniezno (30 km) o Bydgoszcz (50 km); da maggio a settembre è attivo da Żnin il pittoresco trenino storico a scartamento ridotto.',
      openingHoursNote: 'Aperto tutto l’anno (con orari ridotti da novembre a marzo e massima attività di laboratori da maggio a settembre). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso alla riserva archeologica e al museo. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.biskupin.pl',
      accessibility: 'Percorsi esterni ampi in terra battuta e passerelle in legno pianeggianti.',
      tips: 'Ogni settembre vi si tiene il celebre Festival Archeologico di Biskupin con ricostruzioni storiche e dimostrazioni di antichi mestieri.'
    },
    nearbyPlaceIds: ['gniezno-cattedrale', 'bydgoszcz-isola-mulini', 'torun-citta-medievale']
  },
  {
    id: 'opole-torre-piasta',
    cityId: 'opole',
    voivodeshipId: 'opole',
    nameIt: 'Torre Piasta e Lungofiume Młynówka a Opole',
    namePl: 'Wieża Piastowska i Młynówka w Opolu',
    zone: 'Isola di Pasieka e Centro Storico',
    type: 'monumento',
    stars: 0,
    categories: ['storico'],
    lat: 50.6675,
    lon: 17.9195,
    description: {
      presentation:
        'Ultima vestigia superstite dell’imponente castello gotico dei duchi Piast di Opole demolito tra gli anni 1928–1931, la Torre Piasta del 1300 circa si erge sull’isola fluviale di Pasieka accanto al canale Młynówka e all’Anfiteatro del Millennio.',
      historicalContext:
        'Costruita in mattoni cotti sotto il duca Bolko I di Opole come mastio difensivo e residenza del castello principesco, la torre fu testimone delle vicende dei Piast slesiani fino all’estinzione del ramo locale nel 1532. Quando l’amministrazione prussiana abbatté il castello novecentesco ormai fatiscente, la popolazione locale riuscì a salvare almeno l’antica torre.',
      artAndArchitecture:
        'Alta circa 42 metri con la guglia conica ricostruita e leggermente inclinata rispetto alla verticale a causa del terreno alluvionale dell’Oder, la torre custodisce al suo interno una moderna installazione multimediale dedicata alla dinastia Piast. Subito dietro si apre il canale Młynówka fiancheggiato da case storiche affacciate direttamente sull’acqua ("Venezia di Opole").',
      visitExperience:
        'La visita unisce la salita panoramica nella Torre Piasta a una piacevole passeggiata lungo i ponti verdi sul canale Młynówka fino al Rynek con il municipio in stile ispirato a Palazzo Vecchio di Firenze e alla Cattedrale della Santa Croce.'
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Piastowska 14, sull’isola di Pasieka a 5 minuti dal Rynek di Opole.',
      publicTransport: '12 minuti a piedi dalla stazione ferroviaria Opole Główna.',
      openingHoursNote: 'Torre aperta tutti i giorni in fascia diurna con turni guidati; lungofiume sempre accessibile. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso per la salita alla Torre Piasta; passeggiata urbana libera. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://wiezapiastowska.pl',
      accessibility: 'Il quartiere e il lungofiume sono pianeggianti; la Torre Piasta si visita tramite circa 160 gradini.',
      tips: 'Gli appassionati di storia musicale polacca possono visitare il vicino Museo della Canzone Polacca all’interno dell’Anfiteatro.'
    },
    nearbyPlaceIds: ['moszna-castello', 'wro-rynek-municipio']
  },
  {
    id: 'moszna-castello',
    cityId: 'moszna-paczkow',
    voivodeshipId: 'opole',
    nameIt: 'Castello-Palazzo di Moszna',
    namePl: 'Zamek w Mosznej',
    zone: 'Residenza di Moszna',
    type: 'castello',
    stars: 1,
    categories: ['artistico', 'storico', 'ambientale'],
    lat: 50.4408,
    lon: 17.7676,
    description: {
      presentation:
        'Celebre per il suo profilo spettacolare punteggiato da 99 torri e guglie e ben 365 stanze, il Castello di Moszna è il più originale esempio di architettura residenziale eclettica tardo-ottocentesca dell’intera Polonia.',
      historicalContext:
        'Di origine settecentesca come palazzo barocco, la tenuta fu acquistata nel 1866 dalla ricchissima famiglia industriale slesiana dei Tiele-Winckler. Dopo un incendio nel 1896, Franz Hubert von Tiele-Winckler fece ricostruire l’edificio affiancando al corpo centrale barocco un’imponente ala neogotica (1900) e una successiva ala neorinascimentale (1912–1914) in stile tedesco-fiammingo.',
      artAndArchitecture:
        'Nonostante le forme da castello fiabesco, Moszna non ebbe mai funzione difensiva bensì di grandiosa residenza di caccia e rappresentanza: le guglie decorative, le torrette angolari, la serra vetrata adiacente alla cappella neogotica e la galleria degli specchi testimoniano la ricchezza accumulata con le miniere e fonderie dell’Alta Slesia. Intorno si apre un parco storico di oltre cento ettari solcato da canali e viali di querce secolari.',
      visitExperience:
        'I visitatori possono passeggiare liberamente negli ampi giardini del parco (specialmente celebri per le spettacolari fioriture di azalee e rododendri tra fine maggio e giugno) e accedere alle sale storiche del palazzo, all’orangeria esotica e alla salita su una delle torri panoramiche.'
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Ulica Zamkowa 1, Moszna (circa 35 km a sud-ovest di Opole).',
      publicTransport: 'Collegamenti autobus rari; raggiungibile comodamente in auto da Opole o lungo la strada verso Paczków e i Sudeti.',
      openingHoursNote: 'Aperto tutto l’anno con visite libere o guidate nelle sale di rappresentanza. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietti d’ingresso separati o combinati per il parco e per il percorso museale interno del castello. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://moszna-zamek.pl',
      accessibility: 'Il parco pianeggiante e il piano terra del castello sono accessibili; i piani superiori e le torri hanno scale.',
      tips: 'Proseguire a ovest verso Paczków (circa 50 km) per ammirare le autentiche mura trecentesche con diciannove torri medievali ancora in piedi.'
    },
    nearbyPlaceIds: ['opole-torre-piasta', 'swidnica-chiesa-pace', 'wro-rynek-municipio']
  },
  {
    id: 'zielona-gora-vigne',
    cityId: 'zielona-gora',
    voivodeshipId: 'lubusz',
    nameIt: 'Centro Storico e Collina delle Vigne di Zielona Góra',
    namePl: 'Stary Rynek i Palmiarnia na Wzgórzu Winnym w Zielonej Górze',
    zone: 'Centro Storico e Collina delle Vigne',
    type: 'monumento',
    stars: 0,
    categories: ['storico', 'ambientale'],
    lat: 51.9355,
    lon: 15.5096,
    description: {
      presentation:
        'Capitale storica della viticoltura in Polonia, Zielona Góra conserva un centro cittadino intatto dalle vie eleganti e una collina coltivata a vigneto nel cuore stesso della città, sormontata dalla Serra delle Palme panoramica.',
      historicalContext:
        'La presenza della vite sulle colline sabbiose attorno a Zielona Góra è attestata dal XIV secolo; nel XIX secolo l’area raggiunse oltre 1.400 ettari vitati producendo anche i celebri spumanti della casa Grempler. Dopo la decadenza del periodo postbellico, dagli anni Duemila decine di piccole cantine locali hanno rilanciato con successo una viticoltura di qualità.',
      artAndArchitecture:
        'Il centro pedonale attorno allo Stary Rynek e al Municipio tardomedievale-neoclassico si collega a est con il Parco Winny, un pendio terrazzato coltivato a vigneti didattici attorno all’edificio storico della Casa vinicola del 1818 e alla moderna Palmiarnia in vetro con vista su tutta la città.',
      visitExperience:
        'Passeggiando nel centro si possono seguire le decine di piccole sculture in bronzo dei "Bachusiki" (piccoli Bacco tematici) e concludere la giornata con una visita alle cantine storiche sotterranee della vicina zona vitivinicola della Lubusz.'
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Centro pedonale e Ulica Wrocławska 12a (Palmiarnia), Zielona Góra.',
      publicTransport: '15 minuti a piedi dalla stazione ferroviaria centrale di Zielona Góra.',
      openingHoursNote: 'Centro e collina delle vigne sempre accessibili; Palmiarnia aperta da martedì a domenica. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Passeggiata libera nelle vie e nei vigneti; biglietto d’ingresso per le serre della Palmiarnia. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://visitzielonagora.pl',
      accessibility: 'Il centro cittadino è pianeggiante; la Palmiarnia dispone di ascensore interno.',
      tips: 'La prima metà di settembre ospita il Winobranie, la grande Festa della Vendemmia con degustazioni dei produttori locali.'
    },
    nearbyPlaceIds: ['muzakow-parco-unesco', 'ujscie-warty-parco']
  },
  {
    id: 'ujscie-warty-parco',
    cityId: 'gorzow-wielkopolski',
    voivodeshipId: 'lubusz',
    nameIt: 'Parco Nazionale di Ujście Warty (Foce della Warta)',
    namePl: 'Park Narodowy "Ujście Warty"',
    zone: 'Parco Nazionale di Ujście Warty',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale'],
    lat: 52.5768,
    lon: 14.7064,
    description: {
      presentation:
        'Istituito nel 2001 alla confluenza della Warta nell’Oder lungo il confine tedesco, il Parco Nazionale di Ujście Warty è una delle più spettacolari zone umide d’Europa centrale, crocevia stagionale di centinaia di migliaia di uccelli acquatici migratori.',
      historicalContext:
        'Prima della regimazione ottocentesca dell’Oder, l’area costituiva un gigantesco delta interno soggetto a piene naturali di oltre quattro metri di dislivello tra primavera e estate. La sopravvivenza di vaste praterie allagate e salici bianchi ha salvato un ecosistema di valore internazionale tutelato dalla Convenzione di Ramsar.',
      artAndArchitecture:
        'Il paesaggio è piatto, amplissimo e dominato dalle acque lente di canali, lanche e polder erbosi. Il parco registra oltre 280 specie di uccelli, con spettacolari raduni autunnali e primaverili di oche selvatiche, gru, cigni selvatici, aquile di mare e falchi di palude.',
      visitExperience:
        'L’esplorazione avviene tramite sentieri naturali attrezzati con passerelle in legno e torrette di osservazione attorno al centro visite di Chyrzyno e lungo la celebre "Betonówka" nei pressi di Słońsk, dove al sorgere o calare del sole il cielo si riempie del volo e del richiamo di migliaia di uccelli.'
    },
    practical: {
      recommendedTime: 'Mezza giornata',
      locationAndAccess: 'Centro visite a Chyrzyno 1 (presso Kostrzyn nad Odrą / Słońsk), circa 45 km a ovest di Gorzów Wielkopolski.',
      publicTransport: 'Treni fino a Kostrzyn nad Odrą, poi circa 4 km lungo pista ciclabile/strada locale o accesso in auto.',
      openingHoursNote: 'Sentieri esterni aperti dall’alba al tramonto tutto l’anno; Centro Educativo di Chyrzyno con orari diurni (chiuso lunedì in bassa stagione). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’accesso alle aree principali lungo i sentieri è gratuito o soggetto a tariffa minima secondo regolamento stagionale. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.pnujsciewarty.gov.pl',
      accessibility: 'Diversi tratti su strada pianeggiante e passerella ("Ptasim Szlakiem") sono molto agevoli.',
      tips: 'Portare assolutamente un buon binocolo; ottobre-novembre e marzo-aprile sono i mesi migliori per i grandi stormi migratori.'
    },
    nearbyPlaceIds: ['muzakow-parco-unesco', 'zielona-gora-vigne', 'stettino-castello-filarmonica']
  },
  {
    id: 'muzakow-parco-unesco',
    cityId: 'lagow-muzakow',
    voivodeshipId: 'lubusz',
    nameIt: 'Parco di Mużaków / Muskauer Park',
    namePl: 'Park Mużakowski (Łęknica)',
    zone: 'Parco di Mużaków UNESCO',
    type: 'parco-paesaggistico',
    stars: 2,
    categories: ['ambientale', 'artistico'],
    unesco: {
      officialName: 'Muskauer Park / Park Mużakowski',
      year: 2004,
      criterion: 'Criterio (i)(iv) — modello rivoluzionario dell’architettura paesaggistica europea dell’Ottocento.',
      transnational: 'Sito transnazionale condiviso tra Polonia (Łęknica, circa 2/3 della superficie) e Germania (Bad Muskau).'
    },
    lat: 51.5476,
    lon: 14.7224,
    description: {
      presentation:
        'Capolavoro assoluto dell’arte dei giardini dell’Ottocento esteso su entrambe le sponde del fiume Nysa Łużycka (Neisse), il Parco di Mużaków integra in un’unica composizione armoniosa oltre 700 ettari di boschi, prati ondulati, scarpate glaciali e vedute architettoniche senza confini visibili.',
      historicalContext:
        'Ideato e realizzato tra il 1815 e il 1844 dal principe Hermann von Pückler-Muskau (e successivamente completato da Eduard Petzold), il parco ruppe con l’idea di giardino chiuso attorno a una villa per abbracciare un intero paesaggio naturale, un villaggio e una valle fluviale. Diviso dal nuovo confine tedesco-polacco sul fiume Neisse nel 1945, tornò a essere gestito unitariamente dopo la caduta della cortina di ferro fino al riconoscimento UNESCO del 2004.',
      artAndArchitecture:
        'La parte polacca sulla riva destra (circa 522 ettari attorno a Łęknica) custodisce le grandi quinte panoramiche di querce, faggi e prati dell’altopiano, collegata al castello neorinascimentale e al parco termale della riva tedesca tramite il ricostruito Ponte Inglese (Most Angielski) e il Ponte Doppio (Most Podwójny). Il genio di Pückler consiste nell’aver creato sequenze visive calibrate ("quadri paesaggistici") che guidano naturalmente l’occhio verso le torri, il fiume e l’orizzonte.',
      visitExperience:
        'Si può esplorare comodamente a piedi o in bicicletta attraversando liberamente il confine polacco-tedesco sui ponti storici nel parco. A pochi chilometri a est di Łęknica merita assolutamente una sosta il sentiero geologico "Dawna Kopalnia Babina" all’interno dell’Arco Morenico di Mużaków (Geoparco Globale UNESCO), dove vecchie cave di lignite hanno formato decine di laghetti dai sorprendenti colori rosso ruggine, turchese e verde smeraldo.'
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giornata intera (includendo il Geoparco Babina)',
      locationAndAccess: 'Łęknica, all’estremo sud-ovest del Voivodato di Lubusz, lungo la strada 12 verso il confine tedesco di Bad Muskau.',
      publicTransport: 'Collegamenti autobus limitati da Żary e Zielona Góra; accesso nettamente più agevole in auto.',
      openingHoursNote: 'Il parco paesaggistico e i ponti pedonali sul fiume sono aperti 24 ore su 24 tutto l’anno. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso al Parco di Mużaków (lato polacco e tedesco) è completamente gratuito; eventuali biglietti solo per il castello espositivo di Bad Muskau sul lato tedesco. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://park-muzakowski.pl',
      accessibility: 'Rete estesa di viali ampi e curati in ghiaia compatta, adatti anche a passeggini e bici (con pendenza leggera verso l’altopiano polacco).',
      tips: 'Portare sempre con sé un documento d’identità valido per l’attraversamento pedonale dell’area Schengen sui ponti verso la Germania.'
    },
    nearbyPlaceIds: ['zielona-gora-vigne', 'karkonosze-parco', 'wro-rynek-municipio']
  }
];
