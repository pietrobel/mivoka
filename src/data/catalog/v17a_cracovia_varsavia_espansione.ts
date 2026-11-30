import { Place } from '../../types/guide';

export const PLACES_V17A: Place[] = [
  // ============================================================================
  // ESPANSIONE CRACOVIA (10 LUOGHI) — INCLUDE MUSEO CZARTORYSKI & SUKIENNICE
  // ============================================================================
  {
    id: 'krk-czartoryski',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: "Cracovia: Museo dei Principi Czartoryski (Dama con l'ermellino)",
    namePl: 'Muzeum Książąt Czartoryskich',
    zone: 'Centro Storico (Stare Miasto)',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 50.0645,
    lon: 19.9399,
    description: {
      presentation:
        'Riaperto integralmente nel dicembre 2019 negli storici edifici adiacenti all’Arsenale cittadino e a Porta San Floriano, il Museo dei Principi Czartoryski costituisce una delle collezioni d’arte e memorie storiche più preziose dell’Europa centrale e la sede del più celebre quadro custodito in Polonia: «La Dama con l’ermellino» (Dama z gronostajem) di Leonardo da Vinci. Raggiunto attraverso ventisei sale rinnovate su tre livelli, il percorso unisce grandi capolavori della pittura europea — tra cui lo struggente «Paesaggio con il buon samaritano» di Rembrandt van Rijn, ritratti di scuola italiana, fiamminga e tedesca e disegni di maestri rinascimentali — a un’immensa raccolta di cimeli della monarchia polacca, armature ussare alate, trofei della battaglia di Vienna del 1683, manoscritti, antichità classiche e oggetti legati a grandi protagonisti della storia europea come Niccolò Copernico, Giovanni III Sobieski e Tadeusz Kościuszko. Il ritratto leonardesco di Cecilia Gallerani, dipinto a Milano intorno al 1489-1490 su tavola di noce, gode oggi di una sala oscurata e climatizzata dedicata che ne esalta il chiaroscuro e lo sguardo magnetico.',
      historicalContext:
        'Il nucleo del museo nacque nel 1801 per iniziativa della principessa Izabela Czartoryska nel Tempio della Sibilla a Puławy con il motto «Dal passato al futuro», primo museo storico pubblico concepito per custodire l’identità nazionale polacca dopo le spartizioni. Attorno al 1800 suo figlio Adam Jerzy Czartoryski acquistò in Italia la tavola di Leonardo e il paesaggio di Rembrandt. Trasferite a Parigi all’Hôtel Lambert dopo l’Insurrezione di Novembre del 1830, le collezioni tornarono in patria a Cracovia nel 1876 su impulso di Władysław Czartoryski. Trafugata dai nazisti nel 1939 e ritrovata nel 1945 in Baviera dallo storico Karol Estreicher, la «Dama con l’ermellino» fu infine acquisita con l’intera raccolta dallo Stato polacco nel 2016.',
      artAndArchitecture:
        'Complesso storico ottocentesco formato dall’antico palazzo conventuale degli Scolopi, dal Piccolo Arsenale civico e dal Monastero delle Sorelle della Misericordia adattati da Maurice Ouradou e recentemente restaurati per il Museo Nazionale di Cracovia.',
      visitExperience:
        'L’emozione di trovarsi a pochi decimetri dal dipinto di Leonardo si completa lungo le sale dell’armeria, delle antichità etrusche ed egizie e della Galleria del Gabinetto delle Curiosità.'
    },
    highlights: [
      {
        title: '«La Dama con l’ermellino» di Leonardo da Vinci (c. 1489–1490)',
        detail:
          'Dipinta ad olio su tavola di noce durante il soggiorno milanese di Leonardo presso Ludovico il Moro, raffigura la giovane dama Cecilia Gallerani con l’animale simbolo di purezza e dell’Ordine dell’Ermellino. È uno dei soli quattro ritratti femminili autografi del maestro fiorentino al mondo.'
      },
      {
        title: '«Paesaggio con il buon samaritano» di Rembrandt van Rijn (1638)',
        detail:
          'Tra i pochissimi paesaggi dipinti a olio da Rembrandt — appena una decina conosciuti — colpisce per i drammatici contrasti di luce tempestosa sopra una quercia nodosa e il piccolo episodio evangelico lungo il sentiero. Nella stessa ala spiccano opere di Lorenzo Lotto, Luca Giordano e Pieter Bruegel il Giovane.'
      },
      {
        title: 'Cimeli reali, armature degli Ussari Alati e sala delle antichità',
        detail:
          'Le sale storiche conservano oggetti autentici dei re polacchi dal Medioevo al Settecento, sciarpe persiane di Słuck, stendardi ottomani conquistati a Vienna nel 1683 e la celebre collezione di vasi greci, scarabei egizi e bronzi romani.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Pijarska 15, subito dentro Porta San Floriano sul margine settentrionale dello Stare Miasto.',
      publicTransport: 'Fermate tram Teatr Słowackiego, Dworzec Główny o Stary Kleparz a 3–5 minuti a piedi.',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica; chiuso il lunedì. Ingresso con fasce orarie contingentate. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto a pagamento; per l’altissima richiesta di accesso alla sala di Leonardo è fortemente raccomandata la prenotazione online anticipata. Verificare giornate gratuite e tariffe sul sito ufficiale.',
      officialSite: 'https://mnk.pl/branch/the-princes-czartoryski-museum',
      accessibility: 'Sede recentemente ristrutturata e interamente accessibile con ascensori, rampe, servizi attrezzati e percorsi tattili dedicati.',
      tips: 'Prenotare il biglietto online con giorni d’anticipo scegliendo la prima fascia oraria del mattino per osservare «La Dama con l’ermellino» con maggiore tranquillità.',
      practicalSummary:
        'Il Museo dei Principi Czartoryski si trova in ul. Pijarska 15 a cinque minuti dalla stazione centrale ed è chiuso il lunedì. L’accesso avviene a orari contingentati ed è vivamente consigliata la prenotazione anticipata sul sito del Museo Nazionale di Cracovia; verificare orari stagionali, biglietti ed eventuali giornate gratuite sul sito ufficiale.'
    },
    curiosities: [
      'Recenti analisi multispettrali condotte sul dipinto di Leonardo hanno dimostrato che l’artista modificò la composizione in tre fasi successive: inizialmente la giovane era ritratta senza alcun animale, poi con un piccolo ermellino grigio e infine con il grande ermellino candido attuale.',
      'Durante la permanenza della collezione a Parigi nell’Ottocento, Adam Jerzy Czartoryski accolse spesso all’Hôtel Lambert intellettuali esuli polacchi tra cui Adam Mickiewicz e Fryderyk Chopin.'
    ],
    nearbyPlaceIds: ['krk-barbakan-florianska', 'krk-rynek-glowny', 'krk-basilica-santa-maria']
  },
  {
    id: 'krk-sukiennice-galleria',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Cracovia: Galleria dell’Arte Polacca XIX sec. (Sukiennice)',
    namePl: 'Galeria Sztuki Polskiej XIX wieku w Sukiennicach',
    zone: 'Centro Storico (Stare Miasto)',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Criterio (iv) — grande pinacoteca nazionale ospitata al piano superiore dello storico Mercato dei Tessuti sul Rynek Główny.',
    },
    lat: 50.0616,
    lon: 19.9373,
    description: {
      presentation:
        'Collocata al primo piano dello splendido edificio rinascimentale del Mercato dei Tessuti (Sukiennice) nel cuore del Rynek Główny, la Galleria dell’Arte Polacca del XIX secolo è una delle più spettacolari pinacoteche nazionali dell’Europa centrale e la sede originaria attorno a cui nacque nel 1879 il Museo Nazionale di Cracovia. Quattro grandi saloni luminosi colorati in tonalità storiche accolgono alcune delle tele monumentali e dei capolavori più iconici della pittura polacca tra Illuminismo, Romanticismo, Realismo storico e Simbolismo fin-de-siècle. Dalle grandi composizioni storiche di Jan Matejko — tra cui «L’Omaggio Prussiano» e «Kościuszko a Racławice» — alle visionarie scene romane di Henryk Siemiradzki, fino all’impeto dinamico del «Tiro a quattro» (Czwórka) di Józef Chełmoński e al celebre nudo allegorico «Estasi» (Szał uniesień) di Władysław Podkowiński, questa pinacoteca offre il compendio visivo più diretto dell’immaginario artistico e civile polacco dell’Ottocento. Dalle logge esterne si gode inoltre una vista privilegiata sulla piazza.',
      historicalContext:
        'Quando il pittore accademico Henryk Siemiradzki donò nel 1879 alla città di Cracovia la gigantesca tela «Le torce di Nerone» per destinarla al nuovo museo appena istituito, il consiglio cittadino assegnò alla pinacoteca il piano superiore dei Sukiennice appena restaurati in forme neorinascimentali dall’architetto Tomasz Pryliński. Nel 2010 l’intera galleria è stata riallestita recuperando gli spazi espositivi ottocenteschi.',
      artAndArchitecture:
        'Sale museali monumentali sopra le volte del Mercato dei Tessuti cinquecentesco di Giovanni Maria Padovano e le logge neogotico-rinascimentali ottocentesche di Tomasz Pryliński.',
      visitExperience:
        'Quattro sale tematiche («L’Illuminismo», «Il Romanticismo», «Attorno all’Accademia» e «Realismo, Impressionismo e Simbolismo») corredate da una terrazza caffetteria panoramica sul Rynek.'
    },
    highlights: [
      {
        title: '«L’Omaggio Prussiano» e i grandi cicli storici di Jan Matejko',
        detail:
          'Nella Sala di Matejko dominano tele colossali come «Hołd Pruski» (1882), in cui il duca Alberto Hohenzollern giura fedeltà a re Sigismondo I il Vecchio nel 1525 proprio sul Rynek di Cracovia sottostante, e «Wernyhora».'
      },
      {
        title: '«Estasi» (Szał uniesień) di Władysław Podkowiński e «Tiro a quattro» di Chełmoński',
        detail:
          'Due opere di travolgente forza espressiva: il celebre cavallo nero imbizzarrito simbolo di passione e ribellione modernista (1894) e la corsa sfrenata dei quattro cavalli nella steppa ucraina che sembra uscire dalla cornice verso lo spettatore.'
      },
      {
        title: '«Le torce di Nerone» di Henryk Siemiradzki e pittori dell’Ottocento',
        detail:
          'La monumentale tela del 1876 raffigurante i martiri cristiani nella Roma neroniana è affiancata da capolavori del realismo e proto-impressionismo di Piotr Michałowski, Aleksander Gierymski, Olga Boznańska e Jacek Malczewski.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Rynek Główny 3, ingresso dalle scale esterne sul lato della piazza rivolto verso la Basilica di Santa Maria o verso via Szewska.',
      publicTransport: 'Tutte le linee tramviarie attorno ai Planty (Teatr Słowackiego, Filharmonia, Poczta Główna) entro 5 minuti a piedi.',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica; chiuso il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto singolo o cumulativo con le altre sedi del Museo Nazionale di Cracovia (il martedì ingresso spesso gratuito alle collezioni permanenti). Verificare sul sito ufficiale.',
      officialSite: 'https://mnk.pl/branch/gallery-of-19th-century-polish-art-in-the-sukiennice',
      accessibility: 'La pinacoteca dispone di ascensore d’accesso dal lato interno e bagni accessibili; le sale al piano superiore sono completamente piane.',
      tips: 'Uscire sulla terrazza-caffè del lato orientale della galleria per una veduta dall’alto perfetta sulla facciata della Basilica di Santa Maria.',
      practicalSummary:
        'Situata al piano superiore dei Sukiennice sul Rynek Główny, la Galleria segue gli orari delle filiali del Museo Nazionale di Cracovia (generalmente chiusa il lunedì, con possibile gratuità il martedì). Verificare tariffe, giornate libere e orari sul sito ufficiale.'
    },
    curiosities: [
      'Władysław Podkowiński tagliò personalmente con un coltello la sua celebre tela «Szał uniesień» mentre era esposta a Varsavia nel 1894 dopo trentasei giorni di polemiche e scandali moralistici; l’opera fu ricucita dopo la sua morte prematura.',
      'Nel grande quadro «L’Omaggio Prussiano», Jan Matejko raffigurò esattamente il luogo in cui la tela è oggi esposta — il centro del Rynek Główny — inserendovi anche il proprio autoritratto nelle vesti del giullare reale Stańczyk.'
    ],
    nearbyPlaceIds: ['krk-rynek-glowny', 'krk-czartoryski', 'krk-basilica-santa-maria']
  },
  {
    id: 'krk-collegium-maius',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Cracovia: Collegium Maius (Università Jagellonica)',
    namePl: 'Collegium Maius Uniwersytetu Jagiellońskiego',
    zone: 'Centro Storico (Stare Miasto)',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Criterio (iv) — il più antico edificio universitario conservato in Polonia, cuore dell’Alma Mater Cracoviensis dal XV secolo.',
    },
    lat: 50.0618,
    lon: 19.9333,
    description: {
      presentation:
        'Nascosto tra le raccolte vie del quartiere universitario a pochi passi a ovest del Rynek Główny, il Collegium Maius è il più antico edificio dell’Università Jagellonica e uno dei gioielli gotici più autentici di Cracovia. Racchiuso attorno a un incantevole cortile quadrato porticato con archi ogivali su pilastri lapidei, pozzo centrale e ballatoio ligneo superiore («Scala Professoria»), il palazzo conserva quasi intatta l’atmosfera del Quattrocento in cui vi studiò il giovane Niccolò Copernico. Sotto le volte a stella e negli ambienti storici al primo piano — la Libreria, la Sala dei Comuni, la Stuba Communis, la sala del tesoro e l’Aula Magna — ha sede oggi il Museo dell’Università Jagellonica, che custodisce una delle collezioni di strumenti astronomici medievali e rinascimentali più rare d’Europa insieme al celebre Globo Jagellonico d’oro del 1510 circa, uno dei primissimi mappamondi noti a riportare l’America appena scoperta.',
      historicalContext:
        'Fondata nel 1364 da re Casimiro III il Grande (seconda università dell’Europa centrale dopo Praga) e rifondata nel 1400 grazie al lascito di gioielli della regina Edvige d’Angiò e all’impegno di re Ladislao II Jagellone, l’università acquistò nello stesso anno l’edificio angolare in via Jagiellońska per farne il proprio Collegio Maggiore. Qui tra il 1491 e il 1495 Niccolò Copernico studiò astronomia e matematica sotto maestri quali Wojciech di Brudzewo. Nel 1964, in occasione del seicentesimo anniversario dell’ateneo, il complesso tornò integralmente a funzione museale.',
      artAndArchitecture:
        'Palazzo gotico tardo-quattrocentesco in mattoni e pietra con cortile ad arcate porticate su due ordini, orologio meccanico animato e interni lignei tardogotici e rinascimentali (Libreria, Stuba Communis, Aula).',
      visitExperience:
        'Accesso libero al cortile gotico (dove alle ore pari suona l’orologio con il corteo dei personaggi storici) e visita guidata obbligatoria o per fasce alle sale museali storiche al piano superiore.'
    },
    highlights: [
      {
        title: 'Cortile Gotico Porticato e Orologio Astronomico',
        detail:
          'Incantevole chiostro tardo-medievale con arco a sesto acuto e loggia coperta che unisce le ali dei professori. Più volte al giorno (alle 9:00, 11:00, 13:00, 15:00 e 17:00) le porte dell’orologio sul ballatoio si schiudono al suono del «Gaudeamus Igitur».'
      },
      {
        title: 'Globo Jagellonico e Strumenti di Niccolò Copernico',
        detail:
          'Nella collezione scientifica spiccano gli astrolabi arabi dell’XI secolo, la sfera armillare donata da Marcin Bylica e il celeberrimo Globo Jagellonico del 1510 con l’iscrizione «America noviter reperta».'
      },
      {
        title: 'Sala della Libreria (Biblioteka) e Stanza del Tesoro',
        detail:
          'L’antica biblioteca universitaria e la Sala dei Professori conservano gli scaffali lignei storici, lo scettro della regina Edvige, medaglie nobel e ritratti dei rettori e benefattori dal XV secolo.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti (cortile + percorso museale interno)',
      locationAndAccess: 'Ulica Jagiellońska 15, tre minuti a piedi a ovest del Rynek Główny lungo via św. Anny.',
      publicTransport: 'Fermata tram Teatr Bagatela o Filharmonia a 4 minuti a piedi.',
      openingHoursNote: 'Il cortile gotico è aperto tutti i giorni nelle ore diurne; le sale museali al piano superiore aprono solitamente dal lunedì al sabato con chiusura domenicale o festiva e ingresso solo in piccoli gruppi guidati o a turni. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso al cortile è gratuito; le visite alle sale storiche e alle collezioni scientifiche richiedono biglietto prenotabile in anticipo. Verificare sul sito ufficiale.',
      officialSite: 'https://maius.uj.edu.pl',
      accessibility: 'Il cortile porticato e la mostra interattiva al piano terra sono privi di barriere; l’accesso alle sale storiche superiori avviene attraverso scale antiche (ascensore di servizio disponibile previa segnalazione).',
      tips: 'Organizzare l’arrivo in cortile poco prima delle ore 11:00, 13:00, 15:00 o 17:00 per vedere la breve processione delle statuine dell’orologio, e non perdere il giardino accademico degli Ogród Profesorski.',
      practicalSummary:
        'Il Collegium Maius si trova in ul. Jagiellońska 15 a due passi dal Rynek con accesso gratuito al cortile porticato. L’accesso agli interni museali con il Globo Jagellonico e le sale storiche richiede biglietto a fascia oraria o visita guidata e chiude di norma la domenica: verificare orari, lingue e prenotazioni sul sito ufficiale.'
    },
    curiosities: [
      'Al centro del museo sono esposti anche l’Oscar vinto dal regista Andrzej Wajda nel 2000 e la medaglia d’oro del Premio Nobel per la Letteratura donata dalla poetessa Wisława Szymborska — entrambi profondamente legati a Cracovia.',
      'Proprio durante gli anni di studio al Collegium Maius di Cracovia (1491–1495), Niccolò Copernico sviluppò le basi matematiche che avrebbero poi rivoluzionato l’astronomia con il modello eliocentrico.'
    ],
    nearbyPlaceIds: ['krk-rynek-glowny', 'krk-francescani-wyspianski', 'krk-wawel']
  },
  {
    id: 'krk-francescani-wyspianski',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Cracovia: Basilica dei Francescani e Vetrate di Wyspiański',
    namePl: 'Bazylika św. Franciszka z Asyżu',
    zone: 'Centro Storico (Stare Miasto)',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Criterio (iv) — basilica gotica in mattoni del XIII secolo decorata dal massimo ciclo liberty polacco di Stanisław Wyspiański.',
    },
    lat: 50.0593,
    lon: 19.9362,
    description: {
      presentation:
        'Affacciata su Plac Wszystkich Świętych lungo l’asse storico che scende dal Rynek al Wawel, la Basilica di San Francesco d’Assisi è una delle primissime costruzioni gotiche in mattoni erette a Cracovia nel XIII secolo e al tempo stesso il santuario dell’Art Nouveau polacco ("Giovane Polonia"). Sotto le alte volte ogivali in laterizio si dispiega uno spettacolo cromatico di intensità rarissima: dopo il grande incendio cittadino del 1850, l’artista visionario Stanisław Wyspiański trasformò tra il 1897 e il 1904 le pareti del presbiterio, del transetto e della navata in un giardino mistico di gigli, iris, nasturzi e figure geometriche vegetali dalle tinte vellutate, culminando nella celeberrima vetrata occidentale dedicata a «Dio Padre — Sia fatta la luce!» (Stań się!), un vortice fiammeggiante di blu cobalto, viola e giallo oro sopra la cantoria. Nei chiostri medievali annessi si conservano preziosi ritratti dei vescovi cracoviani e la cappella della Passione custodisce una copia seicentesca venerata della Sacra Sindone.',
      historicalContext:
        'Chiamati a Cracovia nel 1237 da Praga per volontà del duca Enrico II il Pio, i frati minori francescani eressero la chiesa a croce greca tra il 1249 e il 1269. Luogo della conversione spirituale e del battesimo di Ladislao Jagellone prima delle nozze con Edvige nel 1386, e chiesa preferita da Karol Wojtyła negli anni in cui risiedeva proprio dirimpetto nel Palazzo Vescovile (ul. Franciszkańska 3), la basilica fu devastata dal fuoco nel 1850 e rinacque grazie al genio totale di Wyspiański e Józef Mehoffer.',
      artAndArchitecture:
        'Chiesa mendicante gotica primitiva in mattoni cotti con chiostro medievale coperto da volte a crociera, interamente reinterpretata in chiave liberty-simbolista dalle vetrate e policromie di Stanisław Wyspiański.',
      visitExperience:
        'Visita intima e folgorante nel tardo pomeriggio, quando i raggi del sole al tramonto colpiscono dall’esterno la grande vetrata di «Dio Padre» accendendo l’intera navata.'
    },
    highlights: [
      {
        title: 'Vetrata «Dio Padre — Sia fatta la luce!» di Stanisław Wyspiański',
        detail:
          'Collocata nella grande bifora occidentale sopra l’organo (1900), rappresenta il Creatore nell’atto di dividere le acque primordiali tra fiamme azzurre, rosse e dorate: è unanimemente considerata il capolavoro assoluto della vetrata simbolista polacca.'
      },
      {
        title: 'Policromie Floreali della «Giovane Polonia» e Vetrate degli Elementi',
        detail:
          'Nel presbiterio splendono anche le altre vetrate progettate da Wyspiański dedicate alla Beata Salomea, a San Francesco e ai quattro elementi, incorniciate dalle sinuose decorazioni floreali dipinte a mano alle pareti.'
      },
      {
        title: 'Chiostro Gotico dei Francescani e Legame con Giovanni Paolo II',
        detail:
          'Il silenzioso chiostro laterale ospita ritratti storici dal XV secolo e la Cappella della Passione; davanti alla chiesa si affaccia il Palazzo Arcivescovile con la celebre "Finestra Papale" di via Franciszkańska 3.'
      }
    ],
    practical: {
      recommendedTime: '35–45 minuti',
      locationAndAccess: 'Plac Wszystkich Świętych 5, all’incrocio con via Grodzka e via Franciszkańska (5 minuti a piedi a sud del Rynek Główny).',
      publicTransport: 'Fermata tram Plac Wszystkich Świętych proprio davanti alla chiesa (linee 1, 6, 8, 13, 18).',
      openingHoursNote: 'Aperta quotidianamente dalle prime ore del mattino fino a sera; visite turistiche sconsigliate durante le celebrazioni liturgiche (verificare orari sul sito ufficiale).',
      ticketsNote: 'Ingresso libero e gratuito alla basilica; il chiostro storico può osservare orari di chiusura pomeridiana.',
      officialSite: 'https://franciszkanska.pl',
      accessibility: 'Accesso diretto a livello dalla piazza tramite ingresso principale.',
      tips: 'Visitare la basilica nel pomeriggio nelle giornate soleggiate per cogliere il massimo splendore cromatico delle vetrate occidentali di Wyspiański.',
      practicalSummary:
        'La Basilica dei Francescani sorge su Plac Wszystkich Świętych a cinque minuti a piedi dal Rynek ed è servita dai tram proprio davanti al sagrato. L’ingresso alla chiesa è gratuito tutti i giorni al di fuori delle messe; orari aggiornati e accesso al chiostro vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A causa dell’audacia espressiva e cromatica del «Dio Padre», la giuria parrocchiale esitò a lungo prima di approvare l’installazione della vetrata occidentale, che fu montata infine soltanto nel 1904.',
      'Proprio tra questi banchi — in una cappella laterale vicina al presbiterio — il futuro papa Giovanni Paolo II amava raccogliersi in preghiera prima di uscire sul celebre balcone di fronte alla piazza.'
    ],
    nearbyPlaceIds: ['krk-pietro-paolo-kanonicza', 'krk-rynek-glowny', 'krk-collegium-maius']
  },
  {
    id: 'krk-barbakan-florianska',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Cracovia: Barbacane e Porta di San Floriano',
    namePl: 'Barbakan i Brama Floriańska',
    zone: 'Centro Storico (Stare Miasto)',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Criterio (iv) — rarissimo esempio tardo-medievale conservato di avamposto difensivo circolare in Europa.',
    },
    lat: 50.0654,
    lon: 19.9416,
    description: {
      presentation:
        'All’estremità settentrionale della Via Regia, immersi nel verde dell’anello parco dei Planty, sorgono il Barbacane di Cracovia (Barbakan) e la vicina Porta di San Floriano (Brama Floriańska), testimonianza straordinaria delle fortificazioni tardo-medievali che proteggevano l’accesso principale alla capitale reale. Soprannominato affettuosamente «Rondel», il Barbacane è un imponente bastione circolare gotico in mattoni rossi dal diametro interno di oltre ventiquattro metri, coronato da sette torrette di avvistamento ottagonali e circolari, merlature coperte e centosette feritoie disposte su più ordini sfalsati per consentire il tiro incrociato. Un tempo collegato tramite un ponte fortificato e fossato alla Porta di San Floriano alta trentaquattro metri — l’unica sopravvissuta tra le otto porte medievali cittadine dopo le demolizioni ottocentesche — costituisce oggi un suggestivo museo civico militare stagionale e il prologo monumentale verso via Floriańska.',
      historicalContext:
        'Costruito con straordinaria rapidità tra il 1498 e il 1499 sotto re Giovanni I Alberto dopo la sconfitta subita nella spedizione di Bucovina e per timore di un’invasione ottomano-tatara, il Barbacane rappresentava all’epoca una delle opere più moderne dell’ingegneria militare europea, capace di resistere anche alle prime artiglierie d’assedio. Salvato con i 200 metri residui di mura e tre torri (dei Falegnami, dei Sellai e dei Passamanai) dall’intervento appassionato del professore Feliks Radwański nel 1817, è oggi uno dei pochissimi barbacani di questo tipo superstiti in Europa.',
      artAndArchitecture:
        'Fortezza avanzata tardogotica in mattoni a pianta circolare con mura spesse oltre tre metri, coronamento pensile su beccatelli (hurdycje) e trecento metri di cortina difensiva collegata alla trecentesca Porta di San Floriano.',
      visitExperience:
        'L’esterno è spettacolare in ogni stagione dai sentieri dei Planty; da aprile a ottobre è possibile entrare nel cortile armato e salire sul camminamento di ronda del muro delle Mura di Cinta.'
    },
    highlights: [
      {
        title: 'Camminamenti difensivi e Feritoie incrociate del Barbacane',
        detail:
          'All’interno del monumento, aperto nella bella stagione come sezione del Museo di Cracovia, una mostra didattica illustra gli assedi storici della città — inclusa la difesa del 1768 da parte dei confederati di Bar — e le armi medievali.'
      },
      {
        title: 'Porta di San Floriano (Brama Floriańska) e Bassorilievo di S. Floriano',
        detail:
          'Costruita intorno al 1300 in pietra calcarea e mattoni, reca sul fronte settentrionale l’aquila reale dei Piast scolpita su disegno di Jan Matejko e sul fronte interno il rilievo barocco settecentesco del santo protettore contro gli incendi.'
      },
      {
        title: 'Torre dei Passamanai, Falegnami e Sellai lungo via Pijarska',
        detail:
          'Sul tratto di cinta muraria risparmiato dalle demolizioni del 1820 s’innalzano ancora tre torri artigianali medievali; sul lato dei Planty i pittori locali espongono quotidianamente quadri di paesaggio urbano.'
      }
    ],
    practical: {
      recommendedTime: '30–45 minuti (includendo l’itinerario sui camminamenti in stagione)',
      locationAndAccess: 'Plac Jana Matejki / ul. Basztowa, esattamente all’imbocco nord di Ulica Floriańska a 5 minuti dalla stazione centrale.',
      publicTransport: 'Fermate tram Stary Kleparz e Teatr Słowackiego a 200 metri.',
      openingHoursNote: 'L’esterno del Barbacane e la Porta di San Floriano sono visibili sempre; gli interni del Barbacane e il Percorso delle Mura aprono stagionalmente in genere da aprile a ottobre. Verificare sul sito ufficiale.',
      ticketsNote: 'Vista esterna e passaggio sotto la porta gratuiti; ingresso al cortile interno del Barbacane e ai camminamenti con biglietto del Museo di Cracovia (possibile biglietto congiunto). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumkrakowa.pl',
      accessibility: 'Il piazzale attorno al Barbacane e il passaggio sotto la Porta sono piani e accessibili; le scale dei camminamenti storici delle mura presentano gradini ripidi non accessibili in carrozzina.',
      tips: 'Proseguire subito oltre la Porta lungo via Floriańska fermandosi alla casa di Jan Matejko (nr. 41) o allo storico caffè letterario Jama Michalika (nr. 45), culla del cabaret liberty polacco.',
      practicalSummary:
        'Il Barbacane e la Porta di San Floriano si raggiungono in cinque minuti a piedi da Kraków Główny lungo i Planty. L’esterno e il passaggio pedonale sono sempre aperti e gratuiti, mentre le visite interne al Barbacane e alle mura difensive seguono il calendario stagionale estivo: verificare aperture e tariffe sul sito ufficiale del Museo di Cracovia.'
    },
    curiosities: [
      'Il professor Feliks Radwański convinse nel 1817 il senato della Città Libera di Cracovia a non abbattere la Porta e le ultime torri sostenendo — con geniale astuzia retorica — che quelle mura proteggevano i cittadini dai venti freddi settentrionali portatori di raffreddori e reumatismi.',
      'Soltanto altri due barbacani medievali circolari comparabili in Europa sono giunti fino a noi: quello più piccolo di Varsavia e quello di Carcassonne in Francia.'
    ],
    nearbyPlaceIds: ['krk-czartoryski', 'krk-rynek-glowny', 'krk-basilica-santa-maria']
  },
  {
    id: 'krk-pietro-paolo-kanonicza',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Cracovia: Via Kanonicza e Chiesa dei Santi Pietro e Paolo',
    namePl: 'Ulica Kanonicza i Kościół śś. Piotra i Pawła',
    zone: 'Centro Storico (Stare Miasto)',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Criterio (iv) — prima chiesa barocca della Polonia ispirata al Gesù di Roma e la più antica via aristocratica medievale-rinascimentale di Cracovia.',
    },
    lat: 50.0566,
    lon: 19.9383,
    description: {
      presentation:
        'Scendendo dal Rynek Główny lungo via Grodzka verso il Castello del Wawel, lo sguardo viene improvvisamente catturato dallo scenografico sagrato chiuso da dodici statue degli Apostoli su alti piedistalli che precede la grandiosa facciata in pietra dolomitica bianca della Chiesa dei Santi Pietro e Paolo. Eretta tra il 1597 e il 1619 su progetto ispirato al Gesù del Vignola e completata dal ticinese Giovanni Trevano per i Gesuiti di re Sigismondo III Vasa, fu la prima grande architettura barocca dell’intera Polonia e custodisce nelle cripte le spoglie del predicatore reale Piotr Skarga, oltre a un celebre Pendolo di Foucault lungo oltre quarantasei metri appeso sotto la cupola che ogni giovedì dimostra la rotazione terrestre. Subito accanto, deviando per l’arco di Plac św. Marii Magdaleny, si apre la silenziosa e lastricata Ulica Kanonicza — la più antica e intatta strada di Cracovia, fiancheggiata da palazzi canonicali rinascimentali e barocchi dai portali scolpiti — dove abitarono lo storico Jan Długosz e il giovane sacerdote Karol Wojtyła.',
      historicalContext:
        'La costruzione della chiesa gesuitica segnò l’arrivo a Cracovia delle forme romane della Controriforma grazie a maestranze italiane: Giovanni Maria Bernardoni, Giuseppe Brizio e Giovanni Trevano, quest’ultimo autore della facciata e della grande cupola. Quando nel 1773 l’Ordine dei Gesuiti venne soppresso, la chiesa divenne parrocchiale e dall’anno 2010 ospita il Pantheon Nazionale nelle cripte storiche. Ulica Kanonicza invece sorse già nel XIV secolo come enclave dei canonici della Cattedrale del Wawel ai piedi della rocca.',
      artAndArchitecture:
        'Chiesa a croce latina a navata unica con cappelle laterali intercomunicanti e cupola monumentale all’incrocio; lungo via Kanonicza spiccano facciate a sgraffito e cortili ad arcate del XVI secolo (Casa del Decano, Casa di Długosz).',
      visitExperience:
        'Una delle passeggiate più raccolte e fotogeniche di Cracovia, lontano dal brusio commerciale del Rynek, ideale da percorrere al tramonto risalendo verso la collina del Wawel.'
    },
    highlights: [
      {
        title: 'Recinto dei Dodici Apostoli e Facciata Romana di Trevano',
        detail:
          'Davanti al prospetto a due ordini con nicchie e timpano triangolare, le dodici sculture settecentesche di Kacper Bażanka (oggi copie fedeli, mentre gli originali corrosi dalle piogge sono stati messi al riparo) formano un autentico palcoscenico barocco su via Grodzka.'
      },
      {
        title: 'Cupola con il Pendolo di Foucault e Pantheon Nazionale',
        detail:
          'Sotto la cupola alta quasi quaranta metri viene regolarmente messo in moto il lungo pendolo scientifico che oscilla dimostrando la rotazione della Terra; nelle cripte sottostanti riposano figure insigni della cultura polacca tra cui Sławomir Mrożek.'
      },
      {
        title: 'Ulica Kanonicza e Museo Arcidiocesano (Casa di Karol Wojtyła)',
        detail:
          'Lastricata a grandi lastre storiche senza traffico, ospita al civico 19-21 l’elegante Palazzo dei Decani e l’appartamento dove visse Karol Wojtyła dal 1951 al 1967, oggi sede museale d’arte sacra.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Ulica Grodzka 52a e Ulica Kanonicza, esattamente tra Piazza Tutti i Santi e i piedi della collina del Wawel.',
      publicTransport: 'Fermata tram Wawel o Plac Wszystkich Świętych entro 3 minuti a piedi.',
      openingHoursNote: 'Via Kanonicza sempre aperta; la Chiesa dei Santi Pietro e Paolo apre tutti i giorni (dimostrazioni del Pendolo di Foucault solitamente il giovedì); Museo Arcidiocesano chiuso di norma il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso gratuito alla chiesa e alla strada; piccolo contributo per le dimostrazioni del Pendolo di Foucault e ingresso a pagamento per il Museo Arcidiocesano.',
      officialSite: 'https://www.apostolowie.pl',
      accessibility: 'Via Kanonicza è pedonale ma con lastricato storico leggermente sconnesso; la chiesa ha gradini all’ingresso principale con accesso laterale.',
      tips: 'Proseguire fino alla fine di via Kanonicza per scattare uno degli scatti più iconici di Cracovia: i portali rinascimentali incorniciati sullo sfondo delle torri rosse del Wawel.',
      practicalSummary:
        'La Chiesa dei Santi Pietro e Paolo e Ulica Kanonicza collegano direttamente il centro storico alla collina del Wawel con ingresso gratuito alla navata e alla via storica. Orari delle dimostrazioni del Pendolo di Foucault, visite alle cripte e aperture del vicino Museo Arcidiocesano vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A fianco della Chiesa dei Santi Pietro e Paolo sorge la piccola e austera Chiesa romanica di Sant’Andrea (XI secolo), l’unico edificio sacro di Cracovia che riuscì a resistere con successo all’assedio mongolo del 1241 fungendo da rifugio per gli abitanti.',
      'Le prime statue degli Apostoli sul sagrato furono scolpite con un tipo di calcare così tenero che già nel Novecento risultavano irriconoscibili per l’inquinamento atmosferico, rendendo necessaria la sostituzione con copie resistenti.'
    ],
    nearbyPlaceIds: ['krk-wawel', 'krk-francescani-wyspianski', 'krk-rynek-glowny']
  },
  {
    id: 'krk-remuh',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Cracovia: Sinagoga e Antico Cimitero Remuh',
    namePl: 'Synagoga i Stary Cmentarz Remuh',
    zone: 'Kazimierz',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'storico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Criterio (iv) — luogo sacro ebraico cinquecentesco tuttora officiato con il più importante cimitero storico ebraico rinascimentale della Polonia.',
    },
    lat: 50.0528,
    lon: 19.9469,
    description: {
      presentation:
        'Affacciata sul margine occidentale di Ulica Szeroka nel cuore di Kazimierz, la Sinagoga Remuh è la più piccola tra le sinagoghe storiche sopravvissute a Cracovia ma la più venerata dall’ebraismo mondiale, nonché una delle pochissime ancora regolarmente aperte al culto ebraico. Costruita nel XVI secolo per il celebre teologo, filosofo e rabbino Moshe Isserles — noto con l’acronimo «ReMA» o Remuh — l’edificio colpisce per l’intima sobrietà dell’aula di preghiera a volte a botte lunettate, l’Aron ha-Kodesh rinascimentale in pietra e la bima in ferro battuto. Subito attraverso il piccolo cortile d’ingresso si accede all’Antico Cimitero Remuh (1551–1800), un silenzioso giardino d’ombra che custodisce centinaia di preziose lapidi scolpite del Cinquecento, Seicento e Settecento — miracolosamente riesumate dopo che i nazisti le avevano usate o sepolte durante l’occupazione — e la tomba del rabbino Isserles, meta continua di pellegrinaggi internazionali.',
      historicalContext:
        'La prima sinagoga lignea eretta nel 1553 dal banchiere reale Israel ben Josef per il figlio Moshe Isserles andò distrutta da un incendio e fu subito ricostruita in muratura nel 1557 secondo il progetto dell’architetto cracoviano Stanisław Baranek. Isserles divenne uno dei massimi codificatori della legge ebraica (Halakhah) per gli ebrei ashkenaziti grazie ai suoi commentari allo Shulchan Aruch («La Tavola Apparecchiata»). Durante la guerra l’edificio servì da deposito tedesco salvandosi dalla demolizione, mentre decine di lapidi rimaste intatte sotto uno strato di terra vennero recuperate negli anni Cinquanta formando oggi anche il commovente «Muro del Pianto» di frammenti funerari lungo il cortile.',
      artAndArchitecture:
        'Sinagoga rinascimentale a pianta rettangolare con sala di preghiera maschile, galleria femminile laterale, Aron ha-Kodesh cinquecentesco e lapidi scolpite in arenaria e calcare del XVI–XVIII secolo.',
      visitExperience:
        'Un luogo di profondo raccoglimento tra memoria storica e fede vivente: i bigliettini con le preghiere (kvitlech) e le piccole pietre posate sulla tomba di Remuh testimoniano un pellegrinaggio ininterrotto.'
    },
    highlights: [
      {
        title: 'Tomba del Rabbino Moshe Isserles (Remuh)',
        detail:
          'Protetta da una cancellata poco dietro la sinagoga, la matzeva originale del 1572 è una delle rarissime lapidi cinquecentesche rimaste intatte nello stesso punto durante la guerra, oggetto di venerazione da parte di ebrei di ogni parte del mondo.'
      },
      {
        title: 'Antico Cimitero Ebraico (1551–1800) e Muro dei Frammenti',
        detail:
          'Oltre settecento lapidi scolpite con raffinati simboli (corone sacerdotali, candelabri della Menorah, brocche levitiche, mani benedicenti) emergono fra gli alberi secolari accanto al mosaico commemorativo costruito con i frammenti ritrovati nel dopoguerra.'
      },
      {
        title: 'Interno della Sinagoga e Aron ha-Kodesh Rinascimentale',
        detail:
          'L’aula raccolta conserva il tabernacolo cinquecentesco per i rotoli della Torah, le iscrizioni commemorative dipinte e la memoria della comunità guidata fino al 1939.'
      }
    ],
    practical: {
      recommendedTime: '35–45 minuti',
      locationAndAccess: 'Ulica Szeroka 40, sul lato nord-occidentale della piazza storica di Kazimierz.',
      publicTransport: 'Fermata tram Miodowa o Starowiślna a 5 minuti a piedi.',
      openingHoursNote: 'Aperta dalla domenica al venerdì mattina; rigorosamente chiusa ogni sabato (Shabbat), venerdì pomeriggio e durante le festività religiose ebraiche. Verificare sul sito ufficiale.',
      ticketsNote: 'Piccolo biglietto d’ingresso per la conservazione del cimitero e della sinagoga (acquistabile alla portineria sul posto). Verificare sul sito ufficiale.',
      officialSite: 'https://krakow.jewish.org.pl',
      accessibility: 'L’ingresso alla sinagoga ha qualche gradino e il cimitero presenta terreno erboso con sentieri stretti fra le lapidi.',
      tips: 'Gli uomini sono tenuti a indossare un copricapo (kippah spesso disponibile all’entrata) e a rispettare un abbigliamento sobrio.',
      practicalSummary:
        'La Sinagoga e il Cimitero Remuh si trovano in ul. Szeroka 40 a Kazimierz e chiudono sempre per lo Shabbat (venerdì pomeriggio e tutto il sabato) oltre che nelle festività ebraiche. L’ingresso richiede un piccolo contributo di conservazione alla portineria; verificare orari stagionali e aperture religiose sul sito della comunità ebraica di Cracovia.'
    },
    curiosities: [
      'Secondo una credenza popolare tramandata tra i fedeli di Kazimierz, gli operai tedeschi che tentarono di profanare la tomba di Moshe Isserles nel 1941 furono colpiti da un improvviso malore mortale o da un fulmine, motivo per cui proprio quella lapide non fu mai spostata.',
      'Sul lato orientale di via Szeroka, a poche decine di metri da Remuh, sorge la Sinagoga Vecchia (Stara Synagoga), oggi museo civico aperto invece anche il sabato.'
    ],
    nearbyPlaceIds: ['krk-kazimierz-sinagoga', 'krk-fabbrica-schindler', 'krk-wawel']
  },
  {
    id: 'krk-nowa-huta',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Cracovia: Nowa Huta e Chiesa dell’Arca del Signore',
    namePl: 'Nowa Huta i Kościół Arka Pana',
    zone: 'Podgórze e Nowa Huta',
    type: 'quartiere',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 50.0722,
    lon: 20.0375,
    description: {
      presentation:
        'Progettata dal nulla a partire dal 1949 nella periferia orientale di Cracovia accanto alle enormi acciaierie intitolate a Vladimir Lenin, Nowa Huta («Nuova Acciaieria») rappresenta uno degli esperimenti urbanistici del Realismo Socialista meglio conservati e più completi del mondo, paradossalmente trasformatosi poi in uno dei bastioni operai più tenaci della resistenza cattolica e di Solidarność. Attorno alla monumentale Piazza Centrale (Plac Centralny, intitolata a Ronald Reagan) si irradiano cinque ampi viali alberati simmetrici fiancheggiati da edifici residenziali dalle imponenti cornici neorinascimentali — soprannominati gli «attici polacchi» del socialismo nazionale — con grandi cortili verdi e cinema d’epoca come lo Świt e lo Światowid (sede del Museo di Nowa Huta). A pochi chilometri di tram lungo i viali s’innalza infine la spettacolare Chiesa della Regina di Polonia, nota come «Arca del Signore» (Arka Pana), capolavoro d’architettura sacra espressionista a forma di nave costruito grazie alla tenacia dei cittadini contro il divieto del regime comunista.',
      historicalContext:
        'Voluta dal governo comunista nel 1949 per creare una città operaia modello capace di controbilanciare l’anima conservatrice, intellettuale e borghese della vicina Cracovia, Nowa Huta fu concepita inizialmente senza alcuna chiesa dall’architetto Tadeusz Ptaszycki. Dopo i violenti scontri di piazza dell’aprile 1960 per difendere una semplice croce lignea («Difesa della Croce»), l’arcivescovo Karol Wojtyła riuscì a strappare il permesso di edificazione nel quartiere Bieńczyce: posata la prima pietra proveniente dalla Basilica di San Pietro a Roma nel 1969, l’Arka Pana progettata da Wojciech Pietrzyk venne consacrata nel 1977.',
      artAndArchitecture:
        'Urbanistica a ventaglio neorinascimentale-socrealista attorno a Plac Centralny e all’Aleja Róż, in netto contrasto con il volume scultoreo in cemento e oltre due milioni di ciottoli fluviali della chiesa Arka Pana (1967–1977).',
      visitExperience:
        'Un viaggio affascinante nel Novecento polacco fuori dai circuiti turistici consueti, tra bar lattei storici (Bar Mleczny Centralny), rifugi antiatomici della Guerra Fredda e architettura sacra d’avanguardia.'
    },
    highlights: [
      {
        title: 'Plac Centralny, Aleja Róż e Centro Amministrativo delle Acciaierie',
        detail:
          'Dalla grande piazza a ventaglio il Viale delle Rose (dove sorgeva un tempo la celebre statua bronzea di Lenin rimossa nel 1989) guarda verso i due palazzi gemelli dal gusto rinascimentale delle vecchie acciaierie.'
      },
      {
        title: 'Chiesa dell’Arca del Signore (Arka Pana a Bieńczyce)',
        detail:
          'Eretta a mano dagli operai volontari senza fondi statali, unisce la sagoma di una grande arca sormontata da una croce-albero maestro alta settanta metri a una spettacolare scultura del Cristo crocifisso sospeso e un tabernacolo a forma di cosmo.'
      },
      {
        title: 'Museo di Nowa Huta e Rifugi Sotterranei della Guerra Fredda',
        detail:
          'Nell’ex cinema Światowid il Museo di Cracovia racconta l’epopea del quartiere e coordina il percorso sotterraneo nei veri bunker antiatomici degli anni Cinquanta scavati sotto le scuole e i blocchi residenziali.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3 ore (Plac Centralny, Museo, Rifugi e Arka Pana)',
      locationAndAccess: 'Plac Centralny im. Ronalda Reagana (circa 7–8 km a est del Rynek Główny); l’Arka Pana si trova in ul. Obrońców Krzyża 1.',
      publicTransport: 'Tram diretti frequenti dal centro di Cracovia (linee 4, 10, 22 fino a Plac Centralny; linee 9, 14, 16, 21 verso Bieńczyce / Arka Pana in circa 25–30 minuti).',
      openingHoursNote: 'Il quartiere è sempre visitabile; il Museo di Nowa Huta e i rifugi sotterranei seguono il calendario del Museo di Cracovia (prenotazione consigliata per i bunker); Arka Pana aperta in orario diurno fuori dalle messe. Verificare sul sito ufficiale.',
      ticketsNote: 'Passeggiata urbana e ingresso alla chiesa gratuiti; biglietto per le mostre e i percorsi nei bunker del Museo di Nowa Huta. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumkrakowa.pl',
      accessibility: 'I grandi viali di Nowa Huta e la Piazza Centrale sono interamente piani; la chiesa Arka Pana dispone di rampa d’accesso mentre i rifugi sotterranei presentano scale.',
      tips: 'Provare un pranzo veloce ed economico in uno dei tradizionali «Bar Mleczny» lungo Aleja Solidarności o Aleja Róż prima di salire sul tram verso l’Arka Pana.',
      practicalSummary:
        'Nowa Huta si raggiunge comodamente dal centro in 25 minuti di tram (linea 4 o 10) con passeggiata libera attorno a Plac Centralny e ingresso gratuito alla chiesa dell’Arka Pana fuori dalle funzioni. Per visitare i bunker sotterranei della Guerra Fredda e il museo nel vecchio cinema Światowid verificare orari e prenotazioni sul sito ufficiale.'
    },
    curiosities: [
      'A differenza dei grigi casermoni prefabbricati degli anni Settanta, il primo nucleo centrale di Nowa Huta progettato negli anni Cinquanta imita consapevolmente le proporzioni dei palazzi rinascimentali di piazza San Marco e di Cracovia con ampi parchi interni.',
      'Nella chiesa dell’Arka Pana il tabernacolo in acciaio custodisce una vera pietra lunare donata dagli astronauti della missione Apollo 11, mentre oltre due milioni di pietre raccolte dai fiumi dai fedeli rivestono l’intera facciata esterna.'
    ],
    nearbyPlaceIds: ['krk-fabbrica-schindler', 'krk-rynek-glowny']
  },
  {
    id: 'krk-tyniec',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Cracovia: Abbazia Benedettina di Tyniec',
    namePl: 'Opactwo Benedyktynów w Tyńcu',
    zone: 'Dintorni sulla Vistola',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'storico'],
    lat: 50.0178,
    lon: 19.8019,
    description: {
      presentation:
        'Arroccata drammaticamente su una bianca falesia calcarea a strapiombo sopra un’ansa maestosa della Vistola dodici chilometri a sud-ovest del centro storico, l’Abbazia dei Santi Pietro e Paolo a Tyniec è il più antico monastero ancora esistente in tutta la Polonia, un’isola di silenzio monastico immersa nelle gole verdi del Parco Paesaggistico Bielańsko-Tyniecki. La fortezza abbaziale domina il fiume con imponenti bastioni in pietra bianca, le torri barocche della chiesa conventuale, il chiostro gotico-barocco e i giardini terapeutici terrazzati verso l’acqua. Varcando la porta fortificata si incontrano la chiesa barocca dal ricchissimo altare marmoreo nero e oro — sotto il cui pavimento gli scavi hanno riportato alla luce le fondamenta romaniche dell’XI secolo — il piccolo Museo dell’Abbazia con calici medievali e codici liturgici, la foresteria monastica e la celebre bottega di prodotti benedettini artigianali.',
      historicalContext:
        'Fondata nel 1044 dal re Casimiro I il Restauratore per riorganizzare la Chiesa polacca dopo la crisi pagana e le invasioni boeme, l’abbazia benedettina ricevette dal primo abate Aronne (futuro vescovo di Cracovia) immense tenute terriere diventando per secoli baluardo spirituale e difensivo lungo la via fluviale verso Cracovia. Devastata più volte da Tartari, Svedesi e truppe russe durante la Confederazione di Bar nel 1772, fu soppressa dagli Austriaci nel 1816 e rinacque soltanto nel 1939 grazie ai monaci belgi e polacchi guidati da padre Karol van Oost.',
      artAndArchitecture:
        'Complesso fortificato monastico sorto su rovine romaniche dell’XI secolo, con chiesa abbaziale gotico-barocca a tre navate in marmo nero di Dębnik, bastioni difensivi sulla rupe calcarea e ali monastiche ricostruite nel XX secolo.',
      visitExperience:
        'Una mezza giornata rigenerante raggiungibile anche in bicicletta o battello dal Wawel lungo la pista ciclabile della Vistola, assistendo magari ai vespri cantati in latino e polacco o ai concerti d’organo estivi.'
    },
    highlights: [
      {
        title: 'Chiesa Abbaziale e Altare Barocco in Marmo Nero',
        detail:
          'L’interno custodisce il sontuoso altare maggiore barocco con la Santissima Trinità, pulpito a forma di barca e stalli lignei intagliati del XVII secolo sopra la cripta dei primi abati medievali.'
      },
      {
        title: 'Museo dell’Abbazia e Capitelli Romanici dell’XI Secolo',
        detail:
          'Allestito negli edifici abbaziali attorno al chiostro, espone autentici frammenti scolpiti romanici, facsimili del celebre «Sacramentario di Tyniec» miniato in oro e reperti delle sepolture abaziali.'
      },
      {
        title: 'Belvedere sulla Falesia e Sentiero Fluviale sulla Vistola',
        detail:
          'Dalla terrazza sotto le mura la vista spazia sull’ampia curva azzurra della Vistola e sui boschi di Bielany con il vicino eremo camaldolese sulle colline opposte.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (abbazia, museo e passeggiata lungo il fiume)',
      locationAndAccess: 'Ulica Benedyktyńska 37 nel distretto sud-occidentale di Tyniec (circa 12 km dal centro storico).',
      publicTransport: 'Autobus urbano linea 112 da Rondo Grunwaldzkie direttamente fino a Tyniec Kamieniołom / Benedyktyńska (circa 25–30 minuti), oppure pista ciclabile continua sulla riva della Vistola o battelli stagionali dal Wawel.',
      openingHoursNote: 'Il cortile abbaziale e la chiesa sono aperti tutti i giorni dall’alba al tramonto; museo, bottega e visite guidate chiudono in genere il lunedì o seguono orari ridotti invernali. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito al cortile e alla chiesa; biglietto a pagamento per il Museo dell’Abbazia e le visite guidate monastiche. Verificare sul sito ufficiale.',
      officialSite: 'https://opactwotynieckie.pl',
      accessibility: 'La salita finale dall’argine presenta una leggera pendenza asfaltata; cortile e chiesa sono generalmente accessibili mentre il museo presenta scale storiche.',
      tips: 'Noleggiare una bicicletta a Cracovia per percorrere i 12 km pianeggianti della pista asfaltata Wiślana Trasa Rowerowa direttamente lungo il fiume fino ai piedi della rupe di Tyniec.',
      practicalSummary:
        'L’Abbazia di Tyniec è comodamente collegata al centro di Cracovia dall’autobus 112 (da Rondo Grunwaldzkie) e dalla pista ciclabile della Vistola. Cortile e basilica sono sempre visitabili gratuitamente fuori dalle funzioni; per orari del Museo, visite guidate e concerti d’organo consultare il sito ufficiale.'
    },
    curiosities: [
      'La falesia bianca di Tyniec e il castello di Tenczyn ispirarono diverse pagine del celebre romanzo storico «I Cavalieri Teutonici» (Krzyżacy) del premio Nobel Henryk Sienkiewicz.',
      'La bottega dei monaci benedettini vende liquori alle erbe, mieli, confetture e birre d’abbazia realizzati secondo ricette monastiche tradizionali.'
    ],
    nearbyPlaceIds: ['krk-kopiec-kosciuszki', 'krk-wawel']
  },
  {
    id: 'krk-kopiec-kosciuszki',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Cracovia: Tumulo di Kościuszko',
    namePl: 'Kopiec Kościuszki',
    zone: 'Collina di Salwator e Błonia',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 50.0549,
    lon: 19.8933,
    description: {
      presentation:
        'Innalzandosi sulla cima boscosa della collina di San Bronisława a ovest del centro, il Tumulo di Kościuszko (Kopiec Kościuszki) è il più celebre dei quattro grandi tumuli artificiali commemorativi di Cracovia e il miglior belvedere naturale sulla città, sulla valle della Vistola e — nelle giornate limpide — perfino sulle vette nevose dei Monti Tatra a cento chilometri di distanza. Alto trentaquattro metri su un cono erboso risalito da un sentiero a spirale fino alla piattaforma sommitale, il tumulo è circondato alla base da un imponente forte asburgico ottocentesco in mattoni rossi (Fort nr 2 «Kościuszko»), costruito tra il 1850 e il 1856 per inglobare l’altura nel sistema difensivo della Fortezza di Cracovia. All’interno delle casematte e delle corti storiche del forte è oggi allestito un ricco museo interattivo dedicato alla vita dell’eroe dell’indipendenza polacca e americana Tadeusz Kościuszko e alla storia dei Forti di Cracovia.',
      historicalContext:
        'Eretto tra il 1820 e il 1823 per libera sottoscrizione civica e lavoro manuale spontaneo di migliaia di cittadini, contadini, nobili e veterani in onore di Tadeusz Kościuszko — morto in esilio a Soletta nel 1817 — sul modello dei tumuli leggendari protostorici di Krakus e Wanda. Nel terreno del cono fu simbolicamente mescolata terra raccolta sui campi di battaglia di Racławice, Maciejowice e persino dai siti della Guerra d’Indipendenza americana (Saratoga e Yorktown).',
      artAndArchitecture:
        'Monumento paesaggistico commemorativo troncoconico alto 34,1 m (diametro di base 80 m) in terra battuta su struttura di drenaggio interna, protetto dalla cinta poligonale ottocentesca del forte austriaco «Kościuszko».',
      visitExperience:
        'Salita piacevole tra i boschi dello Zwierzyniec o lungo l’Aleja Waszyngtona (fiancheggiata dal viale alberato di tigli e dalla cappellina di Santa Bronisława), seguita dall’ascesa panoramica a 360° sulla cima.'
    },
    highlights: [
      {
        title: 'Belvedere a 360° su Cracovia e sui Monti Tatra',
        detail:
          'Dalla piattaforma in pietra di granito dei Tatra sulla sommità del cono si abbraccia con un solo colpo d’occhio il Wawel, le torri del Rynek, Nowa Huta, l’Abbazia di Tyniec e il profilo alpino dei Tatra verso sud.'
      },
      {
        title: 'Mostra Permanente su Tadeusz Kościuszko nel Forte Austriaco',
        detail:
          'Le volte ottocentesche del forte ospitano documenti autografi, ritratti, uniformi storiche e la sezione «I Polacchi verso la Libertà» dedicata a un protagonista celebrato su due continenti.'
      },
      {
        title: 'Passeggiata lungo il Viale di Salwator e Cappella di S. Bronisława',
        detail:
          'Il percorso pedonale lungo la cresta alberata dell’Aleja Waszyngtona costeggia ville storiche e la chiesetta neogotica ottocentesca ricostruita accanto al forte.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore (museo + salita al tumulo)',
      locationAndAccess: 'Aleja Waszyngtona 1 nel quartiere Zwierzyniec (circa 3,5 km a ovest del Rynek Główny).',
      publicTransport: 'Autobus urbano linea 100 o 101 direttamente dal terminal di Salwator (a sua volta collegato dai tram 1, 2, 6 da centro/Planty) fino al capolinea Kopiec Kościuszki.',
      openingHoursNote: 'Aperto tutti i giorni dall’alba al tramonto (orario serale prolungato in estate; può chiudere temporaneamente la salita al tumulo in caso di forte maltempo o ghiaccio). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto unico d’ingresso per il forte, le mostre e la salita sul tumulo (ridotto per studenti/famiglie e giornate promozionali da verificare). Verificare sul sito ufficiale.',
      officialSite: 'https://kopieckosciuszki.pl',
      accessibility: 'Il forte museale e i cortili al livello inferiore sono accessibili; il sentiero a spirale sul tumulo erboso presenta pendenza costante e gradini finali inadatti a sedie a rotelle.',
      tips: 'Salire circa un’ora prima del tramonto per godere sia dei colori caldi sulle torri di Cracovia sia dell’illuminazione serale cittadina.',
      practicalSummary:
        'Il Tumulo di Kościuszko si raggiunge prendendo un tram fino a Salwator e poi l’autobus 100 o una passeggiata di 25 minuti in salita lungo l’alberata Aleja Waszyngtona. L’ingresso al forte e la salita panoramica richiedono biglietto; verificare orari stagionali e condizioni meteo sul sito ufficiale.'
    },
    curiosities: [
      'Un decreto ottocentesco dell’amministrazione imperiale austriaca garantì ai cittadini il diritto d’accesso al tumulo anche dopo averlo chiuso dentro una fortezza militare grazie alla forte pressione popolare cracoviana.',
      'Nel 1997 piogge torrenziali eccezionali causarono uno smottamento del pendio erboso del cono, poi consolidato con una complessa rete di drenaggio sotterranea durata oltre cinque anni.'
    ],
    nearbyPlaceIds: ['cracov-museo-nazionale', 'krk-tyniec', 'krk-wawel']
  },

  // ============================================================================
  // ESPANSIONE VARSAVIA (8 LUOGHI) — POLIN, CHOPIN, ZACHĘTA, COPERNICO, PRAGA
  // ============================================================================
  {
    id: 'waw-polin',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Varsavia: Museo POLIN della Storia degli Ebrei Polacchi',
    namePl: 'Muzeum Historii Żydów Polskich POLIN',
    zone: 'Muranów e Wola: Storia e Memoria',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.2493,
    lon: 20.9931,
    description: {
      presentation:
        'Sorto nel quartiere di Muranów esattamente sopra l’area dell’antico Ghetto di Varsavia e davanti al celebre Monumento agli Eroi del Ghetto di Nathan Rapoport, il Museo POLIN (premiato come Museo Europeo dell’Anno nel 2016) narra mille anni di convivenza, fioritura culturale e tragedia degli ebrei nelle terre polacche. Progettato dall’architetto finlandese Rainer Mahlamäki, l’edificio colpisce già dall’esterno con la facciata rivestita in lastre di vetro serigrafate con la parola «Polin» (in ebraico «Polonia» o «Qui riposerai»), mentre l’atrio interno è tagliato da un drammatico canyon curvilineo alto venti metri che simboleggia lo squarcio nella storia ma anche il passaggio attraverso il Mar Rosso. Al livello inferiore, otto grandiose gallerie narrative si snodano dai primi mercanti medievali e dalla Polonia tollerante del Cinquecento («Paradisus Judaeorum») attraverso i piccoli borghi shtetl con la spettacolare volta lignea dipinta della Sinagoga di Gwoździec ricostruita a mano, fino alla metropoli intellettuale tra le due guerre, all’orrore dell’Olocausto e alla rinascita della comunità contemporanea.',
      historicalContext:
        'Iniziato su impulso dell’Associazione dell’Istituto Storico Ebraico nel 1995 e fondato congiuntamente dal Ministero della Cultura, dal Comune di Varsavia e dall’associazione stessa, il POLIN ha aperto le porte nell’aprile 2013 in occasione del settantesimo anniversario della Rivolta del Ghetto di Varsavia (1943), inaugurando l’anno seguente la mostra permanente realizzata da un team internazionale di oltre centoventi storici curati da Barbara Kirshenblatt-Gimblett.',
      artAndArchitecture:
        'Capolavoro di architettura museale contemporanea di Rainer Mahlamäki (Studio Lahdelma & Mahlamäki, 2005–2013) in calcestruzzo proiettato sinuoso, rame e vetro stratificato, caratterizzato dall’unico grande taglio scultoreo dell’atrio principale.',
      visitExperience:
        'Percorso cronologico profondo e sorprendente — che va ben oltre i soli anni della Shoah per restituire vita, lingua, stampa e arte di un mondo scomparso — fruibile al meglio con l’audioguida in italiano.'
    },
    highlights: [
      {
        title: 'Ricostruzione della Volta Ligneo-Dipinta della Sinagoga di Gwoździec',
        detail:
          'Cuore artistico della galleria settecentesca: oltre trecentocinquanta artisti, studenti e carpentieri di tutto il mondo hanno ricostruito con tecniche ed essenze lignee storiche la maestosa cupola policroma di una sinagoga distrutta nei Carpazi orientali durante la guerra.'
      },
      {
        title: 'La Galleria «Sulla Via Ebraica» (1918–1939)',
        detail:
          'Ricostruisce a grandezza naturale una vivace strada ebraica della Varsavia interbellica tra redazioni giornalistiche yiddish, teatri, caffè, scuole e movimenti politici prima della catastrofe.'
      },
      {
        title: 'Atrio Monumentale e Monumento agli Eroi del Ghetto',
        detail:
          'Proprio di fronte alle grandi vetrate dell’ingresso si erge il celebre monumento bronzeo del 1948 di Nathan Rapoport, davanti al quale il cancelliere Willy Brandt compì nel 1970 la storica genuflessione di Varsavia.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3,5 ore (con audioguida in italiano)',
      locationAndAccess: 'Ulica Mordechaja Anielewicza 6, nel quartiere Muranów, 15 minuti a piedi a ovest del Barbacane della Città Vecchia.',
      publicTransport: 'Fermata metro Ratusz Arsenał (linea M1, poi 10 minuti a piedi o tram 15/18/35 fino a Muranów/Nalewki-Muzeum POLIN).',
      openingHoursNote: 'Aperto solitamente tutti i giorni tranne il martedì (giorno di chiusura settimanale; orari estesi in alcuni giorni come il sabato o venerdì). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso per la mostra permanente (il giovedì ingresso spesso gratuito a capienza regolata; audioguida disponibile in italiano). Verificare sul sito ufficiale.',
      officialSite: 'https://www.polin.pl',
      accessibility: 'Edificio modernissimo privo di barriere con ascensori, prestito gratuito di sedie a rotelle, mappe tattili e servizi dedicati.',
      tips: 'Proseguire a piedi lungo il Sentiero della Memoria (Trakt Pamięci) verso l’Umschlagplatz e il vicino Cimitero Ebraico di ul. Okopowa per completare l’itinerario nel vecchio Muranów.',
      practicalSummary:
        'Il Museo POLIN si trova in ul. Anielewicza 6 a dieci minuti dalla stazione metro Ratusz Arsenał ed è chiuso di norma il martedì. Consigliatissima l’audioguida in italiano e almeno tre ore di tempo; verificare orari aggiornati, disponibilità delle giornate gratuite (spesso il giovedì) e prenotazioni online sul sito ufficiale.'
    },
    curiosities: [
      'A differenza dei musei dedicati esclusivamente al genocidio, il POLIN nasce come «museo della vita» per celebrare la ricchezza dei quasi dieci secoli in cui la Polonia ospitò la più grande comunità ebraica del pianeta.',
      'Le vetrate della facciata sono attraversate da lastre su cui compare in caratteri ebraici e latini la parola POLIN, tratta dalla leggenda medievale secondo cui gli ebrei giunti dall’Occidente avrebbero udito dagli alberi l’invito «Po-lin» («Qui riposerai»).'
    ],
    nearbyPlaceIds: ['varsav-varsavia-cimitero-ebraico-di-okopowa', 'waw-insurrezione', 'waw-stare-miasto']
  },
  {
    id: 'waw-museo-chopin',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Varsavia: Museo Fryderyk Chopin (Palazzo Ostrogski)',
    namePl: 'Muzeum Fryderyka Chopina',
    zone: 'Strada Reale e Centro',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 52.2367,
    lon: 21.0231,
    description: {
      presentation:
        'Ospitato nello scenografico Palazzo barocco degli Ostrogski (o Gniński) arroccato sopra i bastioni lungo Ulica Okólnik a pochi passi da Krakowskie Przedmieście, il Museo Fryderyk Chopin è considerato uno dei musei biografici multimediali più innovativi e ricchi d’Europa. Custode della più vasta raccolta al mondo di autografi musicali, lettere private, ritratti originali (tra cui il celebre disegno di George Sand e gli ultimi ritratti fotografici dagherrotipici del compositore), diari e oggetti personali appartenuti a Fryderyk Chopin, il percorso si snoda su cinque livelli offrendo un’immersione interattiva guidata da biglietto elettronico RFID personalizzabile per lingua. Nelle raccolte sale d’ascolto si possono sfiorare spartiti digitali attivando esecuzioni dal vivo, scoprire il salotto parigino di Place Vendôme, ammirare l’ultimo pianoforte a coda Pleyel suonato dal maestro negli ultimi anni di vita a Parigi, la sua maschera funebre in gesso e la calco in bronzo della sua mano sinistra.',
      historicalContext:
        'Costruito alla fine del Seicento da Tylman van Gameren per il vicecancelliere Jan Gniński sopra massicci bastioni sul declivio verso la Vistola, il palazzo fu gravemente incendiato nel 1944 e ricostruito nel dopoguerra per divenire sede dell’Istituto Chopin. Nel 2010, in occasione del bicentenario della nascita del musicista, gli interni sono stati interamente trasformati dallo studio italiano Migliore+Servetto Architects in un moderno percorso sonoro e sensoriale.',
      artAndArchitecture:
        'Palazzetto barocco classicizzante seicentesco di Tylman van Gameren su alto basamento bastionato in mattoni, integrato da scenografia museale contemporanea in vetro, luci soffuse e postazioni sonore.',
      visitExperience:
        'Un viaggio intimo nella vita quotidiana, negli amori, nelle amicizie e nel processo creativo di Chopin fra Varsavia, Żelazowa Wola, Vienna, Maiorca e Parigi.'
    },
    highlights: [
      {
        title: 'L’Ultimo Pianoforte Pleyel (1848) e Manoscritti Autografi',
        detail:
          'Nella sala dedicata agli ultimi anni parigini campeggia lo strumento originale costruito dalla casa Pleyel su cui Chopin compose e insegnò fino alla morte nell’ottobre 1849, affiancato dalle partiture originali dei Valzer e delle Ballate.'
      },
      {
        title: 'Sala del Salotto Parigino e Lettere a George Sand',
        detail:
          'Documenti personali, guanti in pelle, orologi d’oro e ritratti ripercorrono il legame tormentato con la scrittrice George Sand e i concerti privati nell’aristocrazia francese e polacca.'
      },
      {
        title: 'Sale d’Ascolto Sensoriale «Żelazowa Wola» e «La Morte»',
        detail:
          'Ogni ambiente modula luci e musica in modo indipendente, dalle postazioni interattive con cabine d’ascolto individuale fino alla stanza raccolta che espone il calco della mano e la maschera mortuaria.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Okólnik 1 (angolo ulica Tamka), cinque minuti a piedi a est di Nowy Świat / Krakowskie Przedmieście.',
      publicTransport: 'Fermata metro Nowy Świat-Uniwersytet (linea M2, 4 minuti a piedi) oppure fermata metro Centrum Nauki Kopernik.',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica con chiusura settimanale il lunedì; ingressi regolati a fasce orarie. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso (di norma il mercoledì è previsto ingresso gratuito con ritiro biglietti limitati); prenotazione online consigliata nei fine settimana. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.nifc.pl',
      accessibility: 'Il palazzo dispone di ascensore interno dal livello stradale di via Tamka e rampe di raccordo per quasi tutte le sale.',
      tips: 'Approfittare della vicinanza con la Chiesa di Santa Croce su Krakowskie Przedmieście (dove è custodito il cuore del compositore) e concludere la giornata con un piccolo recital serale di pianoforte nella Città Vecchia.',
      practicalSummary:
        'Il Museo Fryderyk Chopin occupa il Palazzo Ostrogski in ul. Okólnik 1 a quattro minuti dalla metro Nowy Świat-Uniwersytet ed è chiuso il lunedì. Visto il numero limitato di ingressi per fascia oraria, si consiglia la prenotazione anticipata sul sito ufficiale dove verificare anche l’eventuale giorno gratuito settimanale e le tariffe.'
    },
    curiosities: [
      'Il progetto di allestimento multimediale del Museo Chopin inaugurato nel 2010 porta la firma degli architetti milanesi Ico Migliore e Mara Servetto.',
      'La leggenda popolare secondo cui un’anatra d’oro vivrebbe nei sotterranei del palazzo bastionato di Okólnik è ancora oggi una delle favole varsaviane più raccontate ai bambini.'
    ],
    nearbyPlaceIds: ['waw-krakowskie-przedmiescie', 'varsav-varsavia-museo-nazionale', 'waw-copernico-buw']
  },
  {
    id: 'waw-krakowskie-przedmiescie',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Varsavia: Strada Reale e Chiesa di Santa Croce',
    namePl: 'Krakowskie Przedmieście i Kościół św. Krzyża',
    zone: 'Strada Reale e Centro',
    type: 'chiesa',
    stars: 2,
    categories: ['storico', 'religioso'],
    lat: 52.2389,
    lon: 21.0168,
    description: {
      presentation:
        'Spina dorsale storica ed elegante della capitale dal Cinquecento a oggi, Krakowskie Przedmieście («Sobborgo di Cracovia») apre la celebre Strada Reale (Trakt Królewski) partendo da Plac Zamkowy verso sud attraverso ampi marciapiedi in granito chiusi al traffico privato. Lungo questo viale monumentale si susseguono alcuni dei palazzi e luoghi civici più importanti della Polonia: il maestoso Hotel Bristol liberty, il Palazzo Presidenziale protetto dalla statua equestre del principe Józef Poniatowski di Bertel Thorvaldsen, i palazzi nobiliari Potocki e Tyszkiewicz, il campus ottocentesco dell’Università di Varsavia con il Palazzo Kazimierzowski e l’Accademia delle Scienze con la statua di Niccolò Copernico anch’essa firmata da Thorvaldsen. Nel cuore del percorso s’innalza la facciata barocca a due torri della Basilica della Santa Croce (Kościół Świętego Krzyża), custode di una delle reliquie laiche più venerate dai polacchi: in un pilastro della navata centrale è murata l’urna contenente il cuore di Fryderyk Chopin, riportato clandestinamente da Parigi dalla sorella Ludwika nel 1849.',
      historicalContext:
        'Sorta lungo la strada che da Plac Zamkowy conduceva verso Cracovia, Krakowskie Przedmieście divenne fra Seicento e Settecento la vetrina aristocratica della capitale, immortalata con precisione fotografica nei celebri dipinti di Bernardo Bellotto («Canaletto»). Quasi tutti i palazzi e la stessa Chiesa di Santa Croce (eretta tra il 1679 e il 1696 da Giuseppe Simone Bellotti per i Padri Vincenziani) subirono incendi devastanti nel 1944 — quando attorno alla chiesa e al campus universitario infuriarono feroci combattimenti dell’Insurrezione — venendo ricostruiti con grande rigore nel dopoguerra.',
      artAndArchitecture:
        'Passeggiata monumentale lunga circa 1,4 chilometri fra palazzi barocchi, rococò e classicisti ricostruiti nel dopoguerra, dominata dal barocco tardoseicentesco della Chiesa di Santa Croce di Giuseppe Simone Bellotti.',
      visitExperience:
        'Il salotto passeggio più nobile di Varsavia — illuminato a festa in inverno e fiorito d’estate — che unisce caffè storici, università, monumenti civili e il momento intimo davanti al pilastro del cuore di Chopin.'
    },
    highlights: [
      {
        title: 'Urna del Cuore di Fryderyk Chopin nella Basilica di Santa Croce',
        detail:
          'Nel secondo pilastro sinistro della navata centrale, sotto un medaglione marmoreo di Leonard Marconi con l’iscrizione biblica «Dov’è il tuo tesoro, lì sarà il tuo cuore», riposa il cuore del compositore morto a Parigi nel 1849 (mentre il corpo giace al Père-Lachaise).'
      },
      {
        title: 'Palazzo Presidenziale e Monumento a Niccolò Copernico',
        detail:
          'Entrambe le celebri statue bronzee lungo la via — il Principe Józef Poniatowski davanti al Palazzo Presidenziale e Copernico seduto con il compasso davanti a Palazzo Staszic — furono scolpite dallo scultore danese neoclassico Bertel Thorvaldsen.'
      },
      {
        title: 'Campus Storico dell’Università di Varsavia e Chiesa di Sant’Anna',
        detail:
          'Attraverso il grande portale accademico del 1911 si accede al parco del campus universitario; all’inizio nord della strada la Chiesa di Sant’Anna offre una spettacolare salita sul campanile sopra Plac Zamkowy.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore di passeggiata (proseguendo su Nowy Świat)',
      locationAndAccess: 'Asse pedonale-pubblico da Plac Zamkowy fino a Rondo de Gaulle’a (incrocio con Nowy Świat e Aleje Jerozolimskie).',
      publicTransport: 'Fermata metro Nowy Świat-Uniwersytet (linea M2) esattamente davanti all’Università e alla Chiesa di Santa Croce; linee autobus 116, 175, 180, 503 lungo tutta la via.',
      openingHoursNote: 'Il viale è sempre accessibile; la Basilica di Santa Croce apre tutti i giorni (evitare le visite ravvicinate durante le messe); campanile di Sant’Anna con orari stagionali. Verificare sul sito ufficiale.',
      ticketsNote: 'Passeggiata e ingresso alla Chiesa di Santa Croce gratuiti; biglietto modico per salire sul campanile panoramico di Sant’Anna.',
      officialSite: 'https://swkrzyz.pl',
      accessibility: 'Marciapiedi larghi, piani e privi di barriere architettoniche; ingresso alla Basilica di Santa Croce dotato di rampa laterale.',
      tips: 'Fermarsi allo storico caffè «Blikle» su Nowy Świat 35 (prosecuzione naturale della via) per assaggiare i tradizionali pączki alla rosa, oppure affacciarsi sul belvedere di Plac Zamkowy al tramonto.',
      practicalSummary:
        'Krakowskie Przedmieście collega Plac Zamkowy al centro moderno ed è accessibile liberamente a qualsiasi ora tramite la metro M2 (Nowy Świat-Uniwersytet) e le principali linee autobus. L’ingresso alla Chiesa di Santa Croce per rendere omaggio al cuore di Chopin è gratuito tutti i giorni fuori dalle funzioni religiose; verificare orari liturgici sul sito ufficiale.'
    },
    curiosities: [
      'Durante la Seconda guerra mondiale la statua di Copernico davanti a Palazzo Staszic fu al centro di una beffa clamorosa della Resistenza: un giovane esploratore (Alek Dawidowski) svitò in pieno giorno la targa tedesca affissa dagli occupanti nazisti, lasciando in evidenza l’iscrizione originale polacca.',
      'Nel settembre 1944, durante la distruzione di Varsavia, l’urna col cuore di Chopin fu tolta temporaneamente dal pilastro da un ufficiale tedesco amante della sua musica e affidata al vescovo di Cracovia per salvarla dalle macerie, tornando a Santa Croce il 17 ottobre 1945.'
    ],
    nearbyPlaceIds: ['waw-castello-reale', 'waw-museo-chopin', 'waw-zacheta']
  },
  {
    id: 'waw-cattedrale-san-giovanni',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Varsavia: Arcicattedrale di San Giovanni Battista',
    namePl: 'Bazylika Archikatedralna św. Jana Chrzciciela',
    zone: 'Città Vecchia e Castello Reale',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'storico'],
    unesco: {
      officialName: 'Centro storico di Varsavia',
      year: 1980,
      criterion: 'Criterio (ii)(vi) — chiesa madre della capitale ricostruita in forme di gotico masoviano e pantheon nelle cripte.',
    },
    lat: 52.2487,
    lon: 21.0135,
    description: {
      presentation:
        'Incastonata nella stretta Ulica Świętojańska tra il Castello Reale e il Rynek di Stare Miasto, l’Arcicattedrale del Martirio di San Giovanni Battista è la chiesa più antica e storicamente più significativa della capitale, teatro delle incoronazioni degli ultimi re polacchi e del giuramento solenne della Costituzione del 3 maggio 1791. Sotto l’austero frontone a gradoni in mattoni rossi del gotico masoviano — fedelmente restituito dopo il 1945 in sostituzione dell’ottocentesca facciata neogotica andata distrutta — si apre un luminoso interno gotico a tre navate coperte da volte stellate bianche. Oltre all’altare maggiore con il miracoloso Crocifisso Baryczka del Cinquecento e al cenotafio del Primate cardinale Stefan Wyszyński, le grandi cripte sotterranee custodiscono un autentico pantheon della storia polacca: dalle tombe degli ultimi Duchi di Masovia fino alle spoglie dell’ultimo sovrano Stanislao Augusto Poniatowski, del primo presidente democratico Gabriel Narutowicz, di Ignacy Jan Paderewski e dello scrittore Premio Nobel Henryk Sienkiewicz.',
      historicalContext:
        'Eretta come chiesa parrocchiale e collegiata attorno al 1390 dai duchi di Masovia al posto di un edificio ligneo del XIII secolo, fu collegata direttamente al vicino Castello Reale da un corridoio sopraelevato voluto da Anna Jagellona per consentire ai sovrani di recarsi alle messe senza scendere in strada. Durante la Rivolta di Varsavia nell’agosto 1944 la cattedrale fu teatro di combattimenti disperati — un carro armato radiocomandato carico di esplosivo ("Goliath") fece saltare la facciata — e fu poi minata dopo la resa. Ricostruita tra il 1947 e il 1956 da Jan Zachwatowicz.',
      artAndArchitecture:
        'Architettura gotica masoviana a sala (Hallenkirche) a tre navate con alta facciata a timpano scalare in laterizio, volta stellata bianca ricostruita e monumentale interno spogliato degli stucchi ottocenteschi.',
      visitExperience:
        'Visita raccolta lungo la navata gotica seguita dalla discesa nelle ampie cripte sotterranee dove riposano protagonisti dell’arte, della politica e della storia polacca.'
    },
    highlights: [
      {
        title: 'Le Cripte Storiche (Duchi di Masovia, Poniatowski, Sienkiewicz e Paderewski)',
        detail:
          'Nei sotterranei gotici in mattoni si possono visitare le tombe trecentesche di Stanislao e Janusz III ultimi duchi di Masovia, insieme alle tombe di Stato di Stanislao Augusto Poniatowski, del pianista e premier Paderewski e dell’autore di «Quo Vadis».'
      },
      {
        title: 'Cappella Baryczka e Crocifisso Miracoloso',
        detail:
          'Nella cappella settentrionale è venerato un espressivo crocifisso ligneo tardo-gotico portato a Varsavia da Norimberga nel 1525 dal patrizio Jerzy Baryczka e miracolosamente salvato tra le fiamme del 1944.'
      },
      {
        title: 'Cappella del Primate Stefan Wyszyński e Passaggio Reale',
        detail:
          'Accanto al cenotafio marmoreo del «Primate del Millennio» — figura morale decisiva contro il totalitarismo comunista — si riconosce ancora il collegamento storico fra cattedrale e Castello.'
      }
    ],
    practical: {
      recommendedTime: '30–45 minuti',
      locationAndAccess: 'Ulica Świętojańska 8, trenta metri a nord-ovest di Plac Zamkowy verso il Rynek Starego Miasta.',
      publicTransport: 'Fermata tram Stare Miasto o 10 minuti a piedi dalla metro Ratusz Arsenał.',
      openingHoursNote: 'La navata è aperta tutti i giorni per visite e culto; le cripte storiche seguono orari diurni specifici fuori dalle funzioni. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla navata principale; piccolo biglietto per accedere alle cripte sotterranee. Verificare sul sito ufficiale.',
      officialSite: 'https://katedra.mkw.pl',
      accessibility: 'Accesso piano alla navata da ul. Świętojańska; le cripte sotterranee richiedono scale in pietra.',
      tips: 'Osservare sul muro esterno destro della facciata una piccola parte del cingolo d’acciaio tedesco rimasto incastrato a memoria dell’esplosione del 1944.',
      practicalSummary:
        'L’Arcicattedrale di San Giovanni si trova lungo la stretta ul. Świętojańska tra Plac Zamkowy e la Piazza del Mercato. L’ingresso alla basilica è libero e gratuito tutti i giorni fuori dalle messe; per gli orari aggiornati di accesso alle cripte reali e nazionali verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il grande organo della cattedrale ospita ogni estate il celebre Festival Internazionale «Organo nella Cattedrale Vecchia», richiamando virtuosi da tutta Europa.',
      'Proprio ai lati dell’ingresso della cattedrale nel 1944 fu incassato sul muro di pietra un frammento di cingolo del veicolo esplosivo Borgward IV che distrusse l’edificio.'
    ],
    nearbyPlaceIds: ['waw-stare-miasto', 'waw-castello-reale', 'waw-krakowskie-przedmiescie']
  },
  {
    id: 'waw-zacheta',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Varsavia: Galleria Nazionale d’Arte Zachęta',
    namePl: 'Zachęta — Narodowa Galeria Sztuki',
    zone: 'Strada Reale e Centro',
    type: 'museo',
    stars: 1,
    categories: ['artistico'],
    lat: 52.2392,
    lon: 21.0114,
    description: {
      presentation:
        'Affacciata sui giardini verdi di Plac Małachowskiego a due passi da Plac Piłsudskiego e dal Giardino Sassone, la Zachęta — Galleria Nazionale d’Arte è la più prestigiosa e autorevole istituzione polacca dedicata all’arte moderna e contemporanea, nonché custode del Padiglione Polacco alla Biennale di Venezia. Ospitata nell’imponente palazzo neorinascimentale eretto alla fine dell’Ottocento da Stefan Szyller — uno dei pochi edifici monumentali del centro sopravvissuti nella struttura originaria attraverso le guerre del Novecento — la Zachęta colpisce già dall’atrio con il grande scalone d’onore in marmo bianco e il soffitto a vetro luminoso. Pur non esponendo sempre una pinacoteca permanente fissa a favore di grandi retrospettive temporanee, ha presentato i maggiori nomi dell’arte contemporanea polacca e internazionale (da Magdalena Abakanowicz, Alina Szapocznikow e Mirosław Bałka fino a Marlene Dumas, Yayoi Kusama e Maurizio Cattelan) e conserva una forte memoria civile legata alla storia della Repubblica.',
      historicalContext:
        'Nata nel 1860 come Società per l’Incoraggiamento alle Belle Arti («Zachęta»), ottenne la sede monumentale di Plac Małachowskiego nel 1900 per volontà di artisti e mecenati tra cui Wojciech Gerson, divenendo subito la vetrina dell’arte polacca moderna. Il 16 dicembre 1922, proprio sulle grandi scale d’onore del palazzo durante l’inaugurazione del Salon annuale, il fanatico nazionalista Eligiusz Niewiadomski assassinò il primo presidente democratico della Polonia indipendente, Gabriel Narutowicz, eletto appena cinque giorni prima.',
      artAndArchitecture:
        'Palazzo espositivo neorinascimentale e classicista di Stefan Szyller (1898–1903) con frontone colonnato a loggia, maestoso scalone scenografico centrale e vaste gallerie espositive illuminate zenitalmente.',
      visitExperience:
        'Un tempio luminoso dell’arte contemporanea nel centro storico-amministrativo, arricchito da una delle migliori librerie d’arte di Varsavia e da visite guidate tematiche.'
    },
    highlights: [
      {
        title: 'Grandi Mostre Temporanee d’Arte Contemporanea e Avanguardia',
        detail:
          'Le sale monumentali al piano nobile ospitano tutto l’anno grandi mostre internazionali di fotografia, scultura, installazione e pittura contemporanea di altissimo livello curatoriale.'
      },
      {
        title: 'Scalone d’Onore Storico e Memoria del Presidente Narutowicz',
        detail:
          'Una lapide sobria sulle scale in pietra chiara ricorda l’assassinio del primo presidente Gabriel Narutowicz nel dicembre 1922; proprio di fronte sorge inoltre l’elegante chiesa evangelica circolare della Santissima Trinità (1781).'
      },
      {
        title: 'Libreria Specializzata d’Arte e Plac Małachowskiego',
        detail:
          'La libreria interna offre un ricchissimo catalogo di monografie d’arte polacca, design ed estetica, mentre subito fuori si estende il Giardino Sassone (Ogród Saski) con la Tomba del Milite Ignoto.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore (secondo le mostre in corso)',
      locationAndAccess: 'Plac Małachowskiego 3, cinque minuti a piedi a ovest di Krakowskie Przedmieście e a est del Giardino Sassone.',
      publicTransport: 'Fermate metro Świętokrzyska (linee M1 e M2, 5 minuti a piedi) o Nowy Świat-Uniwersytet.',
      openingHoursNote: 'Aperta di norma dal martedì alla domenica in orario continuato fino alla sera; chiusa il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso (spesso previsto ingresso gratuito nella giornata del giovedì); verificare il programma delle mostre temporanee sul sito ufficiale.',
      officialSite: 'https://zacheta.art.pl',
      accessibility: 'Ingresso dotato di ascensore esterno e interno che collega tutti i livelli espositivi.',
      tips: 'Abbinare la visita alla passeggiata nel contiguo Giardino Sassone (Ogród Saski), il più antico parco pubblico della città (1727), per assistere al cambio della guardia alla Tomba del Milite Ignoto.',
      practicalSummary:
        'La Galleria Nazionale d’Arte Zachęta si trova su Plac Małachowskiego 3 a cinque minuti a piedi dalla stazione metro Świętokrzyska ed è chiusa il lunedì. Trattandosi di un centro espositivo a mostre temporanee, verificare calendario corrente, orari e gratuità del giovedì sul sito ufficiale.'
    },
    curiosities: [
      'A differenza dei palazzi attorno distrutti nel 1944, durante l’occupazione tedesca la Zachęta fu trasformata dagli occupanti in «Casa della Cultura Tedesca» sfuggendo così alla demolizione programmata degli edifici culturali polacchi.',
      'Proprio la Zachęta coordina fin dagli anni Cinquanta l’allestimento del Padiglione Polacco ai Giardini della Biennale di Venezia.'
    ],
    nearbyPlaceIds: ['waw-krakowskie-przedmiescie', 'waw-palazzo-cultura', 'waw-castello-reale']
  },
  {
    id: 'waw-palazzo-cultura',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Varsavia: Palazzo della Cultura e della Scienza',
    namePl: 'Pałac Kultury i Nauki',
    zone: 'Strada Reale e Centro',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 52.2318,
    lon: 21.0067,
    description: {
      presentation:
        'Con la sua guglia aguzza che svetta fino a duecentotrentasette metri d’altezza al centro del profilo moderno dei grattacieli di Varsavia, il Palazzo della Cultura e della Scienza (PKiN) resta il monumento più riconoscibile e controverso del Novecento nella capitale. Eretto tra il 1952 e il 1955 per volontà di Iosif Stalin come «dono del popolo sovietico alla nazione polacca» su progetto dell’architetto moscovita Lev Rudnev, il colosso fonde le torri a gradoni del classicismo stalinista con elementi ispirati al Rinascimento polacco — tra cui le merlature simili agli attici dei Sukiennice di Cracovia o del Municipio di Chełmno e le sculture di figure come Niccolò Copernico, Adam Mickiewicz e Maria Skłodowska-Curie. Al suo interno ospita un intero microcosmo cittadino di oltre tremila stanze fra teatri, cinema storici, sale da congresso, musei e università, offrendo dalla celebre Terrazza Panoramica del 30° piano (114 metri) una vista a 360 gradi su tutta la metropoli e sulla Vistola.',
      historicalContext:
        'Costruito in appena tre anni da oltre tremilacinquecento operai sovietici alloggiati in un apposito villaggio prefabbricato a Jelonki e affiancati da maestranze polacche, il grattacielo nacque sulle rovine di decine di isolati dell’antico centro prebellico cancellati dalla guerra e dagli espropri. Visto per decenni dai polacchi come simbolo dell’egemonia sovietica, nel 1967 accolse tuttavia il leggendario concerto dei Rolling Stones dietro la Cortina di Ferro e dopo il 1989 è stato integrato nella vita culturale e nel nuovo skyline finanziario.',
      artAndArchitecture:
        'Grattacielo monumentale del Realismo Socialista ispirato alle «Sette Sorelle» di Mosca con rivestimento in pietra calcarea chiara, ricchi interni in marmo rosso, lampadari monumentali e bassorilievi allegorici.',
      visitExperience:
        'Salita rapidissima in ascensore storico alla Terrazza Panoramica del 30° piano e visita opzionale guidata ai fastosi saloni interni di marmo e legno intarsiato o al Museo dell’Evoluzione.'
    },
    highlights: [
      {
        title: 'Terrazza Panoramica del 30° Piano (114 metri)',
        detail:
          'Dalle logge aperte ai quattro lati si osserva l’intera geografia di Varsavia: i nuovi grattacieli di vetro di Wola a ovest, il nastro della Vistola e lo Stadio Nazionale a est, e i tetti rossi della Città Vecchia a nord.'
      },
      {
        title: 'Interni Monumentali: Sala degli Ingegneri, Sala Marmorea e Orologio del Millennio',
        detail:
          'Gli atri interni sorprendono per il lusso quasi teatrale di colonne di marmo, lampadari in ceramica smaltata e scale d’onore; nel 2000 quattro grandi quadranti d’orologio larghi 6 metri sono stati aggiunti sulla torre sommitale.'
      },
      {
        title: 'Plac Defilad e il Nuovo Polo Culturale di Plac Centralny',
        detail:
          'La gigantesca piazza ai piedi del palazzo è oggi oggetto di un ampio rinnovamento verde che affianca al colosso il nuovissimo edificio minimalista bianco del Museo d’Arte Moderna (MSN).'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti (terrazza panoramica e atrio)',
      locationAndAccess: 'Plac Defilad 1, esattamente accanto alla stazione ferroviaria principale Warszawa Centralna.',
      publicTransport: 'Fermate metro Centrum (M1) e Świętokrzyska (M1/M2) oltre a decine di linee tram e bus.',
      openingHoursNote: 'La Terrazza Panoramica apre di norma tutti i giorni dalla mattina fino alla sera (orari estesi nei weekend estivi); può chiudere in caso di vento forte o ghiaccio. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto a pagamento per salire alla Terrazza Panoramica del 30° piano; l’accesso all’atrio storico inferiore è libero. Verificare tariffe e prenotazioni sul sito ufficiale.',
      officialSite: 'https://pkin.pl',
      accessibility: 'Ingresso principale e ascensori veloci verso la Terrazza Panoramica del 30° piano privi di barriere architettoniche.',
      tips: 'Salire sulla terrazza poco prima del tramonto per cogliere il passaggio tra la luce del giorno e il panorama notturno sui grattacieli circostanti.',
      practicalSummary:
        'Il Palazzo della Cultura e della Scienza domina Plac Defilad a due minuti a piedi dalla stazione Warszawa Centralna e dalla metro Centrum. La terrazza del 30° piano è servita da ascensori accessibili e aperta quotidianamente a pagamento: verificare orari aggiornati, eventuali chiusure meteo e tariffe sul sito ufficiale.'
    },
    curiosities: [
      'Quando nel dicembre 2000 furono installati i quattro quadranti dell’orologio alla sommità dell’edificio, divenne per anni l’orologio più alto installato su un edificio al mondo.',
      'I piani più alti e le torrette di ventilazione del grattacielo ospitano da anni nidi protetti di falchi pellegrini (Falco peregrinus) seguiti in diretta dalle telecamere naturalistiche cittadine.'
    ],
    nearbyPlaceIds: ['waw-zacheta', 'varsav-varsavia-museo-nazionale', 'waw-krakowskie-przedmiescie']
  },
  {
    id: 'waw-copernico-buw',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Varsavia: Centro Copernico e Giardini Pensili BUW',
    namePl: 'Centrum Nauki Kopernik i Ogrody Biblioteki Uniwersyteckiej',
    zone: 'Powiśle e Lungovistola',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'ambientale'],
    lat: 52.2419,
    lon: 21.0285,
    description: {
      presentation:
        'Lungo la riva occidentale della Vistola nel rigenerato quartiere universitario di Powiśle, due icone dell’architettura contemporanea varsaviana trasformano il lungofiume in un laboratorio aperto tra scienza, botanica e design urbano: il Centro Scientifico Copernico (Centrum Nauki Kopernik) e i contigui Giardini Pensili della Biblioteca Universitaria di Varsavia (Ogrody BUW). Inaugurato nel 2010 in un edificio adagiato sopra il tunnel della Wisłostrada, il Centro Copernico è uno dei musei interattivi della scienza più moderni d’Europa, con centinaia di installazioni manipolabili dal vivo dedicate alla fisica, alla percezione, alla robotica e un celebre Planetario a cupola («Niebo Kopernika»). Pochi passi a nord s’innalza la Biblioteca dell’Università progettata da Marek Budzyński con le facciate in rame ossidato verde incise da frammenti di antichi testi filosofici e matematici in sette lingue, sormontata da uno dei più grandi giardini pensili botanici d’Europa aperto gratuitamente al pubblico con ponticelli metallici affacciati sullo skyline e sul fiume.',
      historicalContext:
        'Per decenni la sponda sinistra della Vistola a Powiśle era stata tagliata fuori dalla città vecchia da strade ad alto scorrimento e magazzini industriali. L’apertura della nuova Biblioteca Universitaria nel 1999, seguita nel 2010 dal Centro Scientifico Copernico e infine dai nuovi Bulwary Wiślane pedonali e dalla linea M2 della metropolitana (2015), ha restituito la Vistola ai cittadini come parco culturale e sociale.',
      artAndArchitecture:
        'Architettura sostenibile contemporanea dei Giardini BUW (Marek Budzyński, Zbigniew Badowski) su due livelli collegati da cascatelle d’acqua e passerelle panoramiche, affiancata dal padiglione sperimentale del Centro Copernico (RAr-2).',
      visitExperience:
        'Perfetto per un pomeriggio tra giardini fioriti pensili, vista sullo Stadio Nazionale e i Bulwary sulla Vistola — particolarmente amato anche dalle famiglie per gli esperimenti interattivi.'
    },
    highlights: [
      {
        title: 'Giardini Pensili sul Tetto della Biblioteca Universitaria (BUW)',
        detail:
          'Estesi su oltre diecimila metri quadrati tra giardino inferiore e tetto superiore a due altezze, collegano pergolati di vite vergine, stagni e fioriture stagionali con viste inedite sulla Città Vecchia e sulla Vistola.'
      },
      {
        title: 'Mostra Sperimentale e Planetario del Centro Copernico',
        detail:
          'Oltre quattrocento esperimenti tattili permettono di provare simulatori di terremoti, robot musicisti, ottica, onde marine e proiezioni astronomiche immersive ad alta definizione.'
      },
      {
        title: 'Bulwary Wiślane e Statua della Sirenetta di Powiśle',
        detail:
          'Davanti al lungofiume pedonale sorge la seconda celebre statua della Sirenetta varsaviana (opera del 1939 di Ludwika Nitschowa), punto d’incontro lungo le banchine animate da chioschi e piste ciclabili.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore (solo Giardini BUW 45 minuti; 3 ore includendo il Centro Copernico)',
      locationAndAccess: 'Ulica Wybrzeże Kościuszkowskie 20 (Copernico) e Ulica Dobra 56/66 (BUW), quartiere Powiśle lungo il fiume.',
      publicTransport: 'Fermata metro Centrum Nauki Kopernik (linea M2) direttamente accanto all’ingresso principale del centro e a 5 minuti dai Giardini BUW.',
      openingHoursNote: 'Il Centro Copernico è aperto generalmente dal martedì alla domenica (chiuso il lunedì); i Giardini Pensili superiori della BUW aprono stagionalmente dalla primavera all’autunno (giardino inferiore tutto l’anno). Verificare sui siti ufficiali.',
      ticketsNote: 'I Giardini BUW sono interamente gratuiti; il Centro Copernico e il Planetario richiedono biglietti a fascia oraria con prenotazione online altamente consigliata. Verificare sui siti ufficiali.',
      officialSite: 'https://www.kopernik.org.pl',
      accessibility: 'Entrambe le strutture sono moderne e accessibili tramite rampe dolci e ascensori pubblici fino ai tetti-giardino.',
      tips: 'Anche se non si entra nelle sale scientifiche del Centro Copernico, salire gratuitamente sulle rampe dei Giardini Pensili BUW e poi scendere per una passeggiata lungo i Bulwary Wiślane.',
      practicalSummary:
        'I Giardini della Biblioteca Universitaria e il Centro Copernico si affacciano sul lungofiume di Powiśle proprio all’uscita della metro M2. I giardini pensili sono gratuiti con accesso stagionale al tetto; per il Centro Copernico e il Planetario è necessario prenotare online verificando orari, chiusure settimanali e biglietti sul sito ufficiale.'
    },
    curiosities: [
      'Sulla facciata principale della Biblioteca Universitaria sono incisi su grandi tavole di bronzo verdi otto testi originali provenienti da culture diverse: dal «Fedro» di Platone in greco antico al «Libro della Creazione» in ebraico, fino a una partitura di Karol Szymanowski e a equazioni di matematica pura.',
      'La statua della Sirenetta lungo la Vistola a Powiśle ebbe come modella nel 1938 la giovane poetessa Krystyna Krahelska, caduta poi durante i combattimenti dell’Insurrezione di Varsavia nel 1944.'
    ],
    nearbyPlaceIds: ['waw-museo-chopin', 'waw-krakowskie-przedmiescie', 'waw-praga']
  },
  {
    id: 'waw-praga',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Varsavia: Quartiere Praga, Koneser e Cattedrale Ortodossa',
    namePl: 'Praga Północ i Centrum Praskie Koneser',
    zone: 'Riva Destra (Praga)',
    type: 'quartiere',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 52.2546,
    lon: 21.0365,
    description: {
      presentation:
        'Oltre i ponti della Vistola sulla riva orientale, il quartiere storico di Praga Północ custodisce il volto più autentico, operaio e prebellico di Varsavia: risparmiato dalla demolizione sistematica nazista del 1944 perché già raggiunto dall’Armata Rossa nel settembre dello stesso anno, conserva ancora case d’affitto ottocentesche e primo-novecentesche con i caratteristici cortili interni dotati di piccole edicole votive mariane («kapliczki»). Tra le strade storiche come Ulica Ząbkowska e Ulica Brzeska, l’antico stabilimento neogotico in mattoni rossi dell’Ottocento della distilleria di vodka «Koneser» è rinato come vivace polo culturale che ospita il Museo della Vodka Polacca, gallerie e caffè. A poche centinaia di metri svettano inoltre le cupole dorate a cipolla dell’ottocentesca Cattedrale Ortodossa di Santa Maria Maddalena su Aleja Solidarności e, poco oltre nel parco Skaryszewski o verso Saska Kępa, le eleganti ville moderniste degli anni Trenta e il moderno Stadio Nazionale PGE Narodowy.',
      historicalContext:
        'Ottenuti i diritti civici reali nel 1648 e annessa a Varsavia alla fine del Settecento, Praga crebbe nell’Ottocento come sobborgo ferroviario, militare e manifatturiero dell’Impero Russo lungo le linee dirette verso Pietroburgo e Mosca. Dopo decenni di trascuratezza durante l’epoca comunista, dall’inizio degli anni Duemila il quartiere è protagonista di una profonda rinascita artistica animata da atelier, musei indipendenti (tra cui il vicino Museo di Praga in Ulica Targowa e il celebre Museo dei Neon nel contiguo quartiere di Soho Factory/Kamionek) e mercatini artigianali.',
      artAndArchitecture:
        'Case popolari prebelliche in mattoni e intonaco scrostato con altari di cortile, architettura industriale neogotica in mattoni della fabbrica Koneser (1897), Cattedrale Ortodossa neobizantina (1867–1869) e Stadio Nazionale contemporaneo biancorosso sul sito dello Stadio del Decennio.',
      visitExperience:
        'Passeggiata alternativa e autentica fra i cortili di via Ząbkowska, la Cattedrale di Maria Maddalena, il mercato storico Bazar Różyckiego e i locali creativi del Koneser.'
    },
    highlights: [
      {
        title: 'Centro Praskie Koneser e Museo della Vodka Polacca',
        detail:
          'Nell’antica rettificeria di spirito in mattoni rossi del 1897, una mostra interattiva ben curata documenta i cinque secoli di storia e tradizioni produttive della vodka polacca da cereali e patate.'
      },
      {
        title: 'Cattedrale Ortodossa Metropolitana di Santa Maria Maddalena',
        detail:
          'Eretta tra il 1867 e il 1869 su Aleja Solidarności, è una delle pochissime chiese ortodosse storiche d’età zarista rimaste in piedi a Varsavia, ricca all’interno di iconostasi dorata e affreschi russi.'
      },
      {
        title: 'Ulica Ząbkowska, Museo di Praga e Edicole dei Cortili',
        detail:
          'Lungo via Ząbkowska e via Targowa sopravvivono le case autentiche sopravvissute al 1944, con i piccoli altarini fioriti costruiti dai residenti nei cortili durante i giorni drammatici dell’occupazione.'
      }
    ],
    practical: {
      recommendedTime: '2–2,5 ore',
      locationAndAccess: 'Riva destra della Vistola attorno a Plac Wileński, Ulica Targowa e Ulica Ząbkowska.',
      publicTransport: 'Fermata metro Dworzec Wileński (linea M2, 2 fermate da Nowy Świat-Uniwersytet) proprio accanto alla Cattedrale Ortodossa e a cinque minuti da Koneser.',
      openingHoursNote: 'Il quartiere e la corte di Koneser sono sempre accessibili; il Museo di Praga e il Museo della Vodka osservano orari diurni propri (chiusura del Museo di Praga di norma il lunedì; Cattedrale Ortodossa visitabile secondo orari parrocchiali). Verificare sui siti ufficiali.',
      ticketsNote: 'Passeggiata urbana e cortili gratuiti; biglietti d’ingresso per il Museo della Vodka Polacca e per il Museo di Praga (sezione del Museo di Varsavia). Verificare sui siti ufficiali.',
      officialSite: 'https://muzeumpragi.pl',
      accessibility: 'Viali principali di Targowa, Ząbkowska e il complesso Koneser sono completamente pianeggianti e accessibili; alcuni vicoli storici mantengono ciottolato.',
      tips: 'Proseguire eventualmente a piedi o in tram verso sud fino alla verde e chic Saska Kępa (Ulica Francuska) per assaggiare una pasticceria storica in un quartiere giardino degli anni Trenta.',
      practicalSummary:
        'Praga Północ si raggiunge in appena cinque minuti dal centro con la linea metro M2 fino a Dworzec Wileński. Le vie storiche, i cortili con le edicole e gli spazi aperti di Koneser sono sempre gratuiti; per gli orari e i biglietti del Museo di Praga, del Museo della Vodka e delle visite alla Cattedrale Ortodossa verificare sui rispettivi siti ufficiali.'
    },
    curiosities: [
      'A Praga fu girata gran parte delle scene all’aperto di Varsavia prebellica del celebre film Premio Oscar «Il Pianista» di Roman Polański proprio perché Ulica Mała e Ulica Ząbkowska conservavano ancora l’aspetto autentico degli anni Trenta.',
      'Le piccole edicole mariane nei cortili di Praga («kapliczki praskie») furono erette soprattutto nel 1943–1944 quando uscire per strada poteva risultare mortale durante i rastrellamenti nazisti e i residenti pregavano riuniti dentro il proprio isolato.'
    ],
    nearbyPlaceIds: ['waw-copernico-buw', 'waw-stare-miasto', 'waw-castello-reale']
  }
];
