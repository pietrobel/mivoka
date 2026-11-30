import { Place } from '../../types/guide';

export const PLACES_V09A: Place[] = [
  // ============================================================================
  // ŁÓDZKIE (ŁÓDŹ) — PARTE 1: ŁÓDŹ, NIEBORÓW, ARKADIA (10 luoghi)
  // ============================================================================
  {
    id: 'lodz-lodz-via-piotrkowska',
    cityId: 'lodz',
    voivodeshipId: 'lodz',
    nameIt: 'Łódź: Via Piotrkowska',
    namePl: 'Ulica Piotrkowska',
    zone: 'Ulica Piotrkowska e Manufaktura',
    type: 'piazza',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 51.7669,
    lon: 19.4560,
    description: {
      presentation:
        'Con i suoi 4,2 chilometri rettilinei da Plac Wolności fino a Plac Niepodległości, Ulica Piotrkowska è la spina dorsale urbana di Łódź nonché una delle vie pedonali e commerciali storiche più lunghe d’Europa. A differenza dei centri medievali di Cracovia o Toruń, Piotrkowska nacque nel XIX secolo come grande strada ottocentesca dell’industria tessile: su entrambi i lati si susseguono senza interruzione palazzi neobarocchi, eclettici e in stile Secessione (Art Nouveau) fatti erigere dai ricchi fabbricanti di cotone e lana, alternati a profondi cortili interni ("podwórka") che un tempo ospitavano tessiture e magazzini e oggi pulsano di vita fra gallerie d’arte, birrerie artigianali, caffè e installazioni contemporanee. Camminando sul lastricato si incontrano le celebre sculture bronzee in scala reale della Galleria dei Grandi Abitanti di Łódź — da Arthur Rubinstein al pianoforte a Julian Tuwim sulla sua panchina — e il celebre Passaggio di Rosa (Pasaż Róży), interamente rivestito da migliaia di frammenti di specchio.',
      historicalContext:
        'Tracciata intorno al 1823 come strada statale rettilinea lungo il nuovo quartiere tessile progettato da Rajmund Rembieliński nel Regno del Congresso, Ulica Piotrkowska divenne in meno di ottant’anni l’arteria rappresentativa di una città passata da poche centinaia a oltre mezzo milione di abitanti. Non avendo subito bombardamenti né demolizioni sistematiche nel 1945, la via conserva integro il suo tessuto architettonico otto-novecentesco di stile storicista, neorinascimentale e Art Nouveau.',
      artAndArchitecture:
        'Asse urbano rettilineo fiancheggiato da grandi palazzi borghesi e industriali (Palazzo Scheibler, Palazzo Heinzel, Casa sotto Gutenberg) con cortili passanti trasformati in spazi d’arte pubblica, incluso Pasaż Róży di Joanna Rajkowska.',
      visitExperience:
        'Una passeggiata vibrante che va fatta lentamente alzando lo sguardo verso le facciate liberty e sbirciando dentro i cortili laterali al civico 3 (Pasaż Róży), 217 (Off Piotrkowska) e lungo il "Walk of Fame" del cinema polacco.'
    },
    highlights: [
      {
        title: 'Passaggio di Rosa (Pasaż Róży) al civico 3',
        detail:
          'Creato dall’artista Joanna Rajkowska nel 2014 per celebrare la guarigione visiva della figlia, l’intero cortile ottocentesco è stato rivestito a mosaico con milioni di frammenti irregolari di specchi tagliati a mano che riflettono la luce a ogni ora.'
      },
      {
        title: 'Walk of Fame (Aleja Gwiazd) e Sculture della Galleria dei Grandi',
        detail:
          'Lungo il tratto centrale della via s’incontrano le stelle in ottone dei grandi maestri della celebre Scuola di Cinema di Łódź (Wajda, Polański, Kieślowski) e la panchina bronzea del poeta Julian Tuwim.'
      },
      {
        title: 'Palazzi Liberty e OFF Piotrkowska',
        detail:
          'Tra facciate riccamente scolpite come la casa "Pod Gutenbergiem" (n. 86) e il Palazzo Heinzel (Municipio attuale), l’ex cotonificio Ramisch al numero 138/140 ("OFF Piotrkowska") ospita oggi studi creativi, ristoranti e locali di design.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore per l’intero asse pedonale tra Plac Wolności e OFF Piotrkowska',
      locationAndAccess: 'Centro di Łódź, esteso da Plac Wolności verso sud fino a al. Piłsudskiego e Plac Niepodległości.',
      publicTransport: 'Facilmente raggiungibile a piedi (circa 15 minuti a ovest) dalla stazione centrale Łódź Fabryczna o tramite tram lungo al. Kościuszki e al. Piłsudskiego.',
      openingHoursNote: 'La via e i cortili principali come Pasaż Róży sono sempre accessibili gratuitamente; negozi, caffè e gallerie seguono orari commerciali diurni e serali.',
      ticketsNote: 'Passeggiata urbana completamente gratuita.',
      officialSite: 'https://lodz.travel',
      accessibility: 'Il lungo tratto pedonale tra Plac Wolności e al. Piłsudskiego è interamente piano, ampio e privo di traffico automobilistico.',
      tips: 'Visitare il cortile di Pasaż Róży al civico 3 sia alla luce piena del mattino sia con l’illuminazione serale per ammirare due giochi di riflessi completamente diversi sugli specchi.',
      practicalSummary:
        'Ulica Piotrkowska è il cuore pedonale di Łódź, visitabile gratuitamente in ogni momento partendo da Plac Wolności e scendendo verso sud. Oltre all’asse principale, vale la pena entrare nei cortili laterali storici (soprattutto ai civici 3 e 138/140); per eventi cittadini e mappe tematiche sui murales e palazzi Art Nouveau consultare il portale turistico ufficiale.'
    },
    curiosities: [
      'A causa dell’enorme estensione di Ulica Piotrkowska, ancora oggi i residenti possono percorrere lunghi tratti della parte meridionale sui tipici "riksze" (risciò a pedali guidati da ciclisti locali), nati qui negli anni Novanta come simbolo urbano.',
      'Il poeta Julian Tuwim, la cui statua siede su Piotrkowska 104, descrisse l’anima operaia e cosmopolita di questa strada nelle sue poesie celebrate in tutta la Polonia.'
    ],
    nearbyPlaceIds: ['lodz-manufaktura-piotrkowska', 'lodz-lodz-museo-dell-arte', 'lodz-lodz-ksiezy-mlyn']
  },
  {
    id: 'lodz-manufaktura-piotrkowska',
    cityId: 'lodz',
    voivodeshipId: 'lodz',
    nameIt: 'Łódź: Manufaktura',
    namePl: 'Manufaktura',
    zone: 'Ulica Piotrkowska e Manufaktura',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 51.7805,
    lon: 19.4465,
    description: {
      presentation:
        'All’estremità nord-occidentale del centro cittadino lungo Ulica Ogrodowa, Manufaktura è uno dei più spettacolari interventi europei di riqualificazione industriale: ventisette ettari di imponenti fabbriche tessili ottocentesche in mattoni rossi non intonacati, costruite dal magnate Izrael Kalmanowicz Poznański, trasformati nel 2006 in un’ampia piazza pubblica culturale, museale e ricreativa. L’intero complesso ruota attorno all’immenso Rynek di Manufaktura, dominato dalla facciata monumentale dell’antica filatura lunga oltre centosettanta metri con la torretta dell’orologio e dal grande arco d’ingresso con l’orologio originario. All’interno degli edifici restaurati con architettura in mattoni e ghisa convivono il celebre Museo dell’Arte ms2, il Museo della Fabbrica, l’adiacente Palazzo neobarocco dello stesso Poznański (sede del Museo della Città di Łódź), un centro della scienza, gallerie, cinema e ristoranti.',
      historicalContext:
        'A partire dal 1872 l’imprenditore ebreo polacco Izrael Poznański — uno dei tre "re del cotone" di Łódź insieme a Karol Scheibler e Ludwik Geyer — edificò qui un impero tessile autosufficiente che comprendeva filande, tessiture, tintoria, centrale elettrica propria, stazione dei pompieri, ospedale e case operaie (famuły). Nazionalizzata dopo il 1945 come stabilimento "Poltex", la fabbrica chiuse i battenti negli anni Novanta prima di essere salvata dall’abbandono con un vasto restauro privato-pubblico inaugurato nel 2006.',
      artAndArchitecture:
        'Architettura industriale tardo-ottocentesca in mattoni rossi con colonne in ghisa, grandi archi ribassati, torri serbatoio idriche e ciminiere restaurate attorno a un’ampia piazza lastricata di tre ettari.',
      visitExperience:
        'Uno spazio maestoso da vivere di giorno visitando i due grandi musei ospitati nelle ex fabbriche e la sera per passeggiare fra le architetture in mattoni illuminate attorno alla lunga fontana centrale.'
    },
    highlights: [
      {
        title: 'L’antica Filatura in mattoni rossi e l’Arco d’Ingresso',
        detail:
          'L’edificio più maestoso lungo Ulica Ogrodowa è la filatura alta cinque piani del 1877–1878, davanti alla quale correva la ferrovia aziendale; oggi accoglie negozi, hotel di design in mattoni storici e terrazze panoramiche.'
      },
      {
        title: 'Palazzo Izrael Poznański (Museo della Città di Łódź)',
        detail:
          'Proprio all’angolo sud-orientale del complesso sorge la fastosa dimora neorinascimentale-neobarocca del "re del cotone", ribattezzata il "Louvre di Łódź", con sale da ballo stuccate e memorie di Arthur Rubinstein.'
      },
      {
        title: 'Rynek di Manufaktura e Caserma Storica dei Pompieri',
        detail:
          'Al centro della piazza si alternano spiagge urbane estive, pista di pattinaggio invernale e la storica torretta rossa dei vigili del fuoco aziendali di fine Ottocento.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore (solo passeggiata ed esterni + Palazzo Poznański; mezza giornata con i musei interni)',
      locationAndAccess: 'Ulica Drewnowska 58 / Ulica Ogrodowa 17, 10 minuti a piedi a nord-ovest da Plac Wolności.',
      publicTransport: 'Fermate tram Manufaktura / Zachodnia-Ogrodowa o autobus diretti dal centro e da Łódź Fabryczna.',
      openingHoursNote: 'Gli spazi aperti della piazza di Manufaktura sono accessibili tutti i giorni fino a tarda sera; i musei ospitati al suo interno (ms2, Museo della Fabbrica, Museo della Città) hanno propri orari e giorno di chiusura settimanale (spesso il lunedì). Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso alla piazza e all’area architettonica esterna è gratuito; biglietti separati per i singoli musei del complesso. Verificare sul sito ufficiale.',
      officialSite: 'https://manufaktura.com',
      accessibility: 'Tutto il complesso esterno è pianeggiante, ampio e dotato di percorsi e ascensori moderni verso gli edifici storici.',
      tips: 'Proseguire per tre minuti lungo Ulica Ogrodowa oltre il Palazzo Poznański per vedere le tre lunghe file ottocentesche di "famuły", gli originali alloggi operai in mattoni costruiti per le famiglie dei tessitori.',
      practicalSummary:
        'Manufaktura è accessibile gratuitamente tutto l’anno tramite i tram lungo ul. Zachodnia o con una breve camminata dal capo nord di Ulica Piotrkowska. Per orari e biglietti dei musei integrati nel complesso — in particolare il Museo ms2, il Museo della Fabbrica e il Palazzo Poznański — fare sempre riferimento ai rispettivi siti ufficiali.'
    },
    curiosities: [
      'Secondo un famoso aneddoto cittadino, quando l’architetto chiese a Izrael Poznański in che stile volesse il proprio palazzo accanto alla fabbrica, l’industriale rispose di volerlo in tutti gli stili perché poteva permetterseli tutti.',
      'Prima del restauro del 2006 l’area era rimasta un deserto di mattoni silenzioso per oltre un decennio; oggi oltre quarantamila metri quadrati di facciate storiche in mattoni sono stati ripuliti e consolidati.'
    ],
    nearbyPlaceIds: ['lodz-lodz-museo-dell-arte', 'lodz-lodz-museo-della-fabbrica', 'lodz-lodz-via-piotrkowska']
  },
  {
    id: 'lodz-lodz-museo-dell-arte',
    cityId: 'lodz',
    voivodeshipId: 'lodz',
    nameIt: 'Łódź: Museo dell\'arte',
    namePl: 'Muzeum Sztuki',
    zone: 'Ulica Piotrkowska e Manufaktura',
    type: 'museo',
    stars: 2,
    categories: ['artistico'],
    lat: 51.7801,
    lon: 19.4446,
    description: {
      presentation:
        'Ospitato in tre sedi complementari della città — di cui la principale per l’arte del XX e XXI secolo è la sede "ms2" dentro l’imponente ex tessitura ottocentesca di Manufaktura (e "ms1" nel palazzo neorinascimentale di ul. Więckowskiego) — il Muzeum Sztuki di Łódź è uno dei più antichi musei d’arte moderna al mondo tuttora esistenti. Fondato nel 1930–1931 grazie allo straordinario dono del gruppo costruttivista polacco "a.r." guidato da Władysław Strzemiński, Katarzyna Kobro e Henryk Stażewski, l’istituto aprì al pubblico una collezione internazionale d’avanguardia composta da opere donate gratuitamente dai maestri stessi dell’arte europea tra le due guerre: Fernand Léger, Max Ernst, Jean Arp, Theo van Doesburg, Kurt Schwitters e Alexander Calder. Oggi ms2 espone su tre grandi piani industriali in mattoni l’evoluzione dall’astrattismo costruttivista e dall’Unismo fino alle avanguardie contemporanee, alle videoinstallazioni e alla scultura spaziale di Katarzyna Kobro.',
      historicalContext:
        'Mentre i grandi musei statali europei degli anni Venti stentavano a collezionare arte radicale, il pittore Władysław Strzemiński e la moglie scultrice Katarzyna Kobro convinsero poeti e artisti di Parigi e Berlino a donare proprie opere alla città operaia di Łódź per formare una collezione aperta al pubblico dal 1931 (preceduta solo dal MoMA di New York del 1929 e dal precedente museo di Hannover). Sopravvissuta miracolosamente alla censura nazista e allo stalinismo, la "Collezione a.r." è diventata un punto di riferimento mondiale.',
      artAndArchitecture:
        'Spazi museali minimalisti bianchi ricavati all’interno delle vaste campate a colonne in ghisa dell’antica tessitura in mattoni di Manufaktura (sede ms2) e nello storico palazzo ottocentesco ms1.',
      visitExperience:
        'Un viaggio stimolante e libero da schemi tradizionali attraverso le sale dell’avanguardia storica polacca e internazionale, dove ogni sala esplora un tema visivo o sociale piuttosto che una rigida cronologia.'
    },
    highlights: [
      {
        title: 'Le Sculture Spaziali di Katarzyna Kobro e i dipinti Unisti di Strzemiński',
        detail:
          'La raccolta più completa al mondo dei due geni del costruttivismo polacco, con le rivoluzionarie sculture metalliche policrome di Kobro basate sul calcolo matematico della sezione aurea.'
      },
      {
        title: 'La storica Collezione Internazionale "a.r." (1929–1936)',
        detail:
          'Tele, collages e rilievi originali di Fernand Léger, Jean Arp, Sonia Delaunay, Sophie Taeuber-Arp, Enrico Prampolini e Georges Vantongerloo donati direttamente dagli autori al museo negli anni Trenta.'
      },
      {
        title: 'La Sala Neoplastyczna in ms1 (ul. Więckowskiego 36)',
        detail:
          'Nella storica sede ms1 si visita la celebre "Sala Neoplastica" progettata da Władysław Strzemiński nel 1948, manifesto spaziale dell’astrazione geometrica poi ricostruito dopo la chiusura stalinista.'
      }
    ],
    practical: {
      recommendedTime: '2 ore per ms2 (più 1 ora se si visita anche la sede storica ms1)',
      locationAndAccess: 'Sede ms2: Ulica Ogrodowa 19, complesso di Manufaktura; sede ms1: Ulica Więckowskiego 36.',
      publicTransport: 'Tram lungo ul. Zachodnia fino a Manufaktura (ms2) e fino a Gdańska/Więckowskiego (ms1).',
      openingHoursNote: 'Aperto di norma da martedì a domenica con chiusura settimanale il lunedì; orari prolungati solitamente il giovedì o venerdì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti d’ingresso singoli o cumulativi per ms1, ms2 e Palazzo Herbst (sezione del museo); in genere è previsto un giorno settimanale a tariffa gratuita o simbolica. Verificare sul sito ufficiale.',
      officialSite: 'https://msl.org.pl',
      accessibility: 'La sede ms2 dentro Manufaktura dispone di grandi ascensori e sale totalmente accessibili senza barriere.',
      tips: 'Non perdere neppure la terza sede del Muzeum Sztuki: la splendida villa ottocentesca di Edward Herbst (Muzeum Pałac Herbsta) nel quartiere storico di Księży Młyn.',
      practicalSummary:
        'Il Muzeum Sztuki ha il suo polo contemporaneo principale (ms2) nell’ala di ul. Ogrodowa 19 a Manufaktura e la storica Sala Neoplastica nella sede ms1 di ul. Więckowskiego. Chiuso generalmente il lunedì, offre tariffe accessibili ed eventuali giornate gratuite da verificare sempre sul sito ufficiale.'
    },
    curiosities: [
      'Il poeta futurista italiano Enrico Prampolini e altri artisti d’avanguardia europei risposero entusiasticamente all’appello di Strzemiński e Jan Brzękowski spedendo quadri a Łódź per fondare questa collezione pubblica gratuita.',
      'Nel 2016 il regista Andrzej Wajda dedicò proprio agli ultimi anni drammatici di Władysław Strzemiński a Łódź il suo ultimo film, "Il ritratto negato" (Powidoki).'
    ],
    nearbyPlaceIds: ['lodz-manufaktura-piotrkowska', 'lodz-lodz-museo-della-fabbrica', 'lodz-lodz-ksiezy-mlyn']
  },
  {
    id: 'lodz-lodz-museo-della-fabbrica',
    cityId: 'lodz',
    voivodeshipId: 'lodz',
    nameIt: 'Łódź: Museo della Fabbrica',
    namePl: 'Muzeum Fabryki',
    zone: 'Ulica Piotrkowska e Manufaktura',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 51.7809,
    lon: 19.4488,
    description: {
      presentation:
        'Allestito nel cuore stesso degli antichi edifici produttivi di Manufaktura a Łódź, il Museo della Fabbrica (Muzeum Fabryki) racconta con estrema concretezza storica e tecnologica l’ascesa della grande industria tessile della città attraverso la vicenda dell’impero cotoniero di Izrael Poznański. Le sale conservano autentici telai meccanici storici del XIX secolo tuttora funzionanti — azionati regolarmente durante le dimostrazioni per far percepire il ritmo incessante e il rumore assordante delle antiche tessiture — accanto a campioni originali di tessuti stampati, progetti architettonici della città-fabbrica, vecchie macchine fotografiche dell’epoca e testimonianze sulla durissima giornata lavorativa di uomini, donne e ragazzi nelle filande ottocentesche. La visita si conclude salendo sulla terrazza panoramica ricavata sopra gli edifici storici in mattoni, affacciata sull’intero complesso industriale di Manufaktura e sui profili di Łódź.',
      historicalContext:
        'Inaugurato nel 2006 contestualmente alla trasformazione dell’ex fabbrica "Poltex" in Manufaktura, il Museo della Fabbrica nacque per preservare la memoria industriale e operaia del sito stesso che accoglie i visitatori. Il percorso illustra l’evoluzione tecnologica dal piccolo telaio manuale di inizio Ottocento alla meccanizzazione a vapore introdotta da Poznański tra il 1872 e il 1900, fino agli scioperi e alle vicende sociali del Novecento.',
      artAndArchitecture:
        'Sale produttive storiche in mattoni con grandi finestre ad arco e macchinari originali dell’industria tessile slesiano-polacca, dotate di terrazza panoramica esterna.',
      visitExperience:
        'Una visita compatta e altamente istruttiva — perfetta complemento al vicino Palazzo Poznański e al Museo dell’Arte ms2 — in cui il suono reale dei telai d’epoca fa rivivere la "Terra Promessa" industriale.'
    },
    highlights: [
      {
        title: 'Dimostrazione dal vivo sui Telai Meccanici dell’Ottocento',
        detail:
          'Gli operatori del museo mettono in funzione i grandi telai meccanici e le bobinatrici storiche mostrando concretamente come il filo di cotone diventava tessuto e quanto fosse assordante l’ambiente di lavoro ottocentesco.'
      },
      {
        title: 'Plastico e storia dell’Impero di Izrael Poznański',
        detail:
          'Modelli tridimensionali, documenti di fabbrica e fotografie d’archivio ricostruiscono la vita dentro il microcosmo delle famuły, dell’ospedale aziendale e dei reparti di tintoria.'
      },
      {
        title: 'Terrazza Panoramica sopra i tetti di Manufaktura',
        detail:
          'Dall’alto dell’edificio museale si abbraccia dall’alto il disegno geometrico del grande complesso in mattoni rossi, le ciminiere industriali e la cupola neobarocca del Palazzo Poznański.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Ulica Drewnowska 58D, ingresso diretto dalla piazza principale di Manufaktura.',
      publicTransport: 'Tram fino a Manufaktura / ul. Zachodnia.',
      openingHoursNote: 'Aperto di norma tutti i giorni (o con giorno di chiusura settimanale variabile fuori stagione; consultare orari delle dimostrazioni ai telai). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso dedicato a prezzo contenuto (con riduzioni per studenti e famiglie). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumfabryki.com',
      accessibility: 'Il museo dispone di ascensore per raggiungere i livelli espositivi e la terrazza panoramica.',
      tips: 'Chiedere all’ingresso l’orario della dimostrazione pratica dei vecchi telai meccanici per non perdere l’esperienza sonora e visiva della tessitura dal vivo.',
      practicalSummary:
        'Il Museo della Fabbrica si trova al centro della piazza di Manufaktura ed è una tappa breve ma vivida per comprendere la storia industriale di Łódź. Prima di entrare, verificare orari aggiornati, prezzi del biglietto e turni di accensione dei telai storici sul sito ufficiale.'
    },
    curiosities: [
      'Nelle fabbriche di Poznański alla fine dell’Ottocento lavoravano oltre seimila operai simultaneamente, facendo dello stabilimento una delle più grandi concentrazioni tessili dell’Impero Russo di cui la Polonia centrale faceva allora parte.',
      'Il romanzo celebre "La terra promessa" (Ziemia obiecana) di Władysław Reymont — Premio Nobel per la Letteratura 1924 e portato al cinema da Andrzej Wajda — trae ispirazione proprio dalla febbre industriale di questo distretto.'
    ],
    nearbyPlaceIds: ['lodz-manufaktura-piotrkowska', 'lodz-lodz-museo-dell-arte', 'lodz-lodz-ksiezy-mlyn']
  },
  {
    id: 'lodz-lodz-ksiezy-mlyn',
    cityId: 'lodz',
    voivodeshipId: 'lodz',
    nameIt: 'Łódź: Księży Młyn',
    namePl: 'Księży Młyn',
    zone: 'Księży Młyn (Mulino del Prete)',
    type: 'quartiere',
    stars: 1,
    categories: ['storico'],
    lat: 51.7536,
    lon: 19.4761,
    description: {
      presentation:
        'Nel settore sud-orientale di Łódź lungo il piccolo fiume Jasień sorge Księży Młyn ("Mulino del Prete"), uno dei complessi industriali-residenziali ottocenteschi più vasti, coerenti e meglio conservati dell’intera Europa. Edificato negli anni Settanta dell’Ottocento dal più ricco industriale tessile della città, Karol Scheibler, sull’esempio dei villaggi modello industriali inglesi, questo quartiere autonomo nella città riunisce in un disegno urbano compatto di mattoni rossi la gigantesca filatura monumentale simile a un castello fortificato, tre lunghi filari di case operaie (famuły) lungo la via acciottolata di Księży Młyn, l’ospedale di fabbrica, la scuola per i figli dei lavoratori, il negozio aziendale ("konsum"), la caserma dei vigili del fuoco, la stazione ferroviaria di raccordo e i due splendidi palazzi di famiglia di Karol Scheibler e di suo genero Edward Herbst. Oggi l’intero borgo storico vive una seconda giovinezza tra abitazioni restaurate, studi d’artista, caffè e importanti musei.',
      historicalContext:
        'Il nome "Mulino del Prete" deriva da un mulino ad acqua medievale appartenuto fin dal XV secolo al parroco di Łódź sul torrente Jasień. Nel 1870 Karol Scheibler acquistò l’area e vi costruì in un decennio una città industriale modello progettata dall’architetto Hilary Majewski, dotandola persino di infrastrutture sociali inedite per l’epoca nell’Europa orientale. Sopravvissuto pressoché intatto al XX secolo, il complesso è stato recentemente sottoposto a un vasto restauro conservativo delle strade, dei marciapiedi in pietra e delle case operaie.',
      artAndArchitecture:
        'Quartiere unitario tardo-ottocentesco in mattoni rossi non intonacati comprendente la colossale Filatura di Scheibler lunga oltre duecento metri, le ordinate file di famuły a due piani e le ville neorinascimentali padronali.',
      visitExperience:
        'Passeggiata atmosferica senza traffico tra le lunghe vie acciottolate delle famuły, il verde del vicino Parco Źródliska e le visite culturali al Palazzo Herbst e al Museo della Cinematografia.'
    },
    highlights: [
      {
        title: 'La Grande Filatura Scheibler e i filari delle Famuły',
        detail:
          'L’immensa facciata turrita della filatura ottocentesca domina la strada acciottolata di ul. Księży Młyn, dove le ordinate abitazioni operaie restaurate con persiane verdi ospitano atelier artigianali e botteghe creative.'
      },
      {
        title: 'Villa Edward Herbst (Muzeum Pałac Herbsta)',
        detail:
          'Splendida residenza padronale neorinascimentale del 1877 perfettamente arredata negli interni borghesi dell’epoca e affiancata da una galleria d’arte polacca antica nelle ex scuderie.'
      },
      {
        title: 'Museo della Cinematografia nel Palazzo Karol Scheibler',
        detail:
          'Sul vicino Plac Zwycięstwa, la dimora di Karol Scheibler ospita il Museo della Cinematografia dedicato alla storica "Hollyłódź", dove nacquero i film di Andrzej Wajda, Roman Polański e Krzysztof Kieślowski e si conserva un rarissimo Fotoplastikon d’epoca.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore (passeggiata nel borgo storico + visita a Palazzo Herbst o Museo della Cinematografia)',
      locationAndAccess: 'Circa 2,5 km a sud-est del centro tra Plac Zwycięstwa, ul. Przędzalniana e ul. Tymienieckiego.',
      publicTransport: 'Fermate tram lungo al. Piłsudskiego o ul. Kilińskiego / Tymienieckiego, a cinque minuti a piedi dal cuore di Księży Młyn.',
      openingHoursNote: 'Il quartiere, le strade pedonali delle famuły e il Parco Źródliska sono sempre accessibili; Villa Herbst e il Museo della Cinematografia chiudono in genere il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Passeggiata nel quartiere gratuita; biglietti d’ingresso per Villa Herbst (msl.org.pl) e per il Museo della Cinematografia. Verificare sul sito ufficiale.',
      officialSite: 'https://palac-herbsta.org.pl',
      accessibility: 'Il quartiere è pianeggiante ma le vie storiche principali mantengono la pavimentazione tradizionale in ciottoli e porfido.',
      tips: 'Dalla fila delle famuły proseguire attraverso il Parco Źródliska (con la storica Palmiarnia di Łódź) fino al Palazzo Scheibler per godere di un percorso storico-verde continuo.',
      practicalSummary:
        'Księży Młyn è raggiungibile in pochi minuti di tram dal centro di Łódź e offre una passeggiata libera e gratuita tra le autentiche architetture industriali dell’Ottocento. Per visitare gli interni della raffinata Villa Herbst e il vicino Museo della Cinematografia, controllare giorni di chiusura e tariffe sui rispettivi siti ufficiali.'
    },
    curiosities: [
      'A Księży Młyn e nel Palazzo Herbst furono girate molte celebri scene de "La terra promessa" (Ziemia obiecana) di Andrzej Wajda (1975), candidato all’Oscar come miglior film straniero.',
      'Le abitazioni operaie delle famuły erano talmente ambite rispetto ai bassifondi dell’epoca che ogni famiglia riceveva anche un piccolo orto e un capanno per la legna di fronte casa.'
    ],
    nearbyPlaceIds: ['lodz-lodz-via-piotrkowska', 'lodz-manufaktura-piotrkowska', 'lodz-lodz-museo-dell-arte']
  },
  {
    id: 'lodz-lodz-parco-di-lagiewniki',
    cityId: 'lodz',
    voivodeshipId: 'lodz',
    nameIt: 'Łódź: Parco di Łagiewniki',
    namePl: 'Las Łagiewnicki',
    zone: 'Łódź Nord e Parco Paesaggistico delle Colline',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 51.8335,
    lon: 19.4867,
    description: {
      presentation:
        'Alla periferia settentrionale di Łódź si apre la Foresta di Łagiewniki (Las Łagiewnicki), uno dei più vasti complessi boschivi situati all’interno dei confini amministrativi di una grande città europea, esteso per oltre milleduecento ettari tra dolci colline moreniche, querceti secolari, pinete e piccole valli fluviali. Cuore del Parco Paesaggistico delle Colline di Łódź (Park Krajobrazowy Wzniesień Łódzkich), questa vasta oasi verde rappresenta da oltre un secolo il polmone naturale prediletto dagli abitanti della città tessile. Oltre ai chilometri di sentieri per escursioni a piedi, piste ciclabili, percorsi a cavallo e agli specchi d’acqua attrezzati di Arturówek lungo il fiume Bzura, la foresta custodisce al suo interno un gioiello storico e spirituale sorprendente: il complesso barocco del Monastero Francescano e del Santuario di Sant’Antonio da Padova, insieme alle due rarissime cappelle seicentesche in legno di larice e quercia costruite attorno a una fonte considerata miracolosa fin dal XVII secolo.',
      historicalContext:
        'Resto prezioso delle grandi foreste primordiali della Polonia centrale, la zona di Łagiewniki divenne celebre nel 1676 grazie alle apparizioni di Sant’Antonio da Padova riferite in questi boschi, attorno alle quali la famiglia Żelewski e poi i Padri Francescani eressero due cappelle lignee (1676–1680) e il grande convento barocco (1701–1723). Salvata dal taglio indiscriminato durante l’industrializzazione ottocentesca di Łódź grazie ai grandi proprietari terrieri Heinzlowie — il cui palazzo sorge nella vicina Arturówek — la foresta venne protetta dal comune di Łódź tra le due guerre e dichiarata riserva naturale nel 1996.',
      artAndArchitecture:
        'Foresta urbana di querce, carpini e pini di oltre 1.200 ettari attraversata da sentieri tematici, laghetti balneabili estivi di Arturówek, Santuario barocco francescano e cappelle seicentesche in legno.',
      visitExperience:
        'Fuga ideale nel verde a soli venti minuti dal frastuono urbano, combinando una camminata silenziosa sotto querce centenarie con la scoperta delle chiesette in legno di Pustelnia.'
    },
    highlights: [
      {
        title: 'Le due Cappelle Seicentesche in legno di Łagiewniki',
        detail:
          'Nella radura di "Pustelnia" ai margini del bosco si conservano la Cappella di Sant’Antonio (1676) e quella di San Rocco e San Sebastiano (inizio XVIII secolo), rarissimi edifici lignei rurali sopravvissuti dentro una metropoli industriale.'
      },
      {
        title: 'Santuario e Monastero Francescano di Sant’Antonio',
        detail:
          'Imponente complesso barocco settecentesco affacciato sul margine della foresta, con altari riccamente scolpiti, chiostro e pozzo della fonte tradizionale.'
      },
      {
        title: 'Laghetti di Arturówek e Riserva Naturale di Łagiewniki',
        detail:
          'Lungo il corso iniziale del fiume Bzura tre laghetti ombreggiati offrono aree pic-nic, sentieri didattici tra querce di duecento anni e stazioni di osservazione botanica.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore',
      locationAndAccess: 'Settore nord di Łódź tra ul. Wycieczkowa, ul. Okólna e Arturówek (circa 8 km dal centro).',
      publicTransport: 'Autobus urbani MPK Łódź (es. linea 51A/51B direttamente da Łódź Fabryczna o plac Dąbrowskiego verso Łagiewniki) e treno suburbano ŁKA fino alla fermata Łódź Arturówek o Łódź Marysin.',
      openingHoursNote: 'La foresta, i sentieri e i laghetti di Arturówek sono sempre aperti tutto l’anno; l’accesso all’interno della chiesa barocca e delle cappelle lignee dipende dagli orari liturgici e stagionali del santuario francescano. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso completamente gratuito ai sentieri forestali, ai laghetti e al complesso monastico.',
      officialSite: 'https://lagiewniki.franciszkanie.pl',
      accessibility: 'La strada principale verso il convento e i viali attorno ai laghetti di Arturówek sono pianeggianti e facili; i sentieri nella riserva boschiva presentano fondi naturali in terra e radici.',
      tips: 'Proseguire a piedi lungo il viale Wycieczkowa dal Santuario fino alle cappelle di legno di Pustelnia, particolarmente evocative nelle mattine d’autunno quando la foresta si colora di giallo dorato.',
      practicalSummary:
        'La Foresta di Łagiewniki è collegata direttamente al centro di Łódź dai treni suburbani (fermata Łódź Arturówek) e dagli autobus urbani. I sentieri nel bosco e le passeggiate intorno ai laghetti sono gratuiti e sempre accessibili; per visitare l’interno del santuario francescano e delle cappelle lignee controllare gli orari parrocchiali sul sito ufficiale.'
    },
    curiosities: [
      'Dentro i confini di questa foresta nasce il fiume Bzura, uno dei principali affluenti della Vistola nella Polonia centrale, teatro di grandi battaglie nel settembre 1939.',
      'Le due cappelle lignee di Łagiewniki rappresentano gli edifici sacri più antichi conservati all’interno dell’intero territorio comunale di Łódź.'
    ],
    nearbyPlaceIds: ['lodz-manufaktura-piotrkowska', 'lodz-lodz-via-piotrkowska']
  },
  {
    id: 'nieborow-palazzo',
    cityId: 'lowicz-nieborow',
    voivodeshipId: 'lodz',
    nameIt: 'Nieborów: Palazzo Radziwiłł',
    namePl: 'Pałac Radziwiłłów',
    zone: 'Palazzo di Nieborów e Arkadia',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.0672,
    lon: 20.0725,
    description: {
      presentation:
        'Immerso nella quiete della pianura tra Łowicz e Varsavia lungo l’asse storico verso il fiume Bzura, il Palazzo Radziwiłł di Nieborów è uno dei più raffinati e autentici palazzi nobiliari barocchi della Polonia, giunto fino a noi pressoché intatto con i suoi arredi originali sette-ottocenteschi. Progettato tra il 1690 e il 1696 dal celebre architetto olandese naturalizzato polacco Tylman van Gameren per il cardinale primate Michał Stefan Radziejowski, l’edificio colpisce per l’equilibrata eleganza della facciata rosata-ocra affiancata da due torri angolari sormontate da cupole a bulbo. Passato nel 1774 al principe Michał Hieronim Radziwiłł e alla moglie Helena Przeździecka, il palazzo custodisce saloni di straordinaria ricchezza culturale: la monumentale scala principale interamente rivestita da diecimila autentiche piastrelle olandesi di Delft bianche e blu, il grande Salone Rosso affrescato, i gabinetti di porcellana e una preziosa biblioteca con oltre diecimila volumi antichi e globi storici di Vincenzo Coronelli.',
      historicalContext:
        'Edificato sulle vestigia di un maniero gotico-rinascimentale dei Nieborowski alla fine del Seicento da Tylman van Gameren (l’architetto più prestigioso del barocco classicista polacco), Nieborów divenne dal 1774 residenza estiva e centro artistico della potente casata principesca dei Radziwiłł. Durante la Seconda guerra mondiale la residenza non subì distruzioni né saccheggi integrali: nazionalizzata nel 1945 insieme alla vicina Arkadia, fu trasformata immediatamente in sezione del Museo Nazionale di Varsavia conservando l’atmosfera vissuta di una grande dimora storica.',
      artAndArchitecture:
        'Residenza barocca classicista di Tylman van Gameren con interni settecenteschi e rococò di Szymon Bogumił Zug (Sala Bianca, Gabinetto Verde, Biblioteca, Scalone di Delft) e collezione di sculture romane antiche.',
      visitExperience:
        'Camminare nelle stanze silenziose di Nieborów con gli arredi autentici, le porcellane di Meissen e di Nieborów e la luce filtrata dai giardini dona la rara sensazione di entrare in un palazzo ancora abitato dai mecenati del Settecento.'
    },
    highlights: [
      {
        title: 'Scalone delle Piastrelle di Delft',
        detail:
          'Le pareti dello scalone principale sono decorate da quasi diecimila formelle in maiolica olandese settecentesca bianca e blu raffiguranti scene di caccia, paesaggi olandesi e fiori.'
      },
      {
        title: 'Biblioteca Storica e Globi del Coronelli',
        detail:
          'Oltre diecimila volumi antichi in legature d’epoca si allineano in scaffalature settecentesche accanto a due rarissimi globi terrestri e celesti realizzati a Venezia nel 1688–1693 dal frate geografo Vincenzo Coronelli.'
      },
      {
        title: 'Salone Rosso, Sala Bianca e Lapidario Antico',
        detail:
          'Negli appartamenti principali si ammirano il monumentale ritratto della principessa Anna Orzelska di Antoine Pesne, marmi classici antichi acquistati da Helena Radziwiłłowa e ceramiche della storica manifattura di Nieborów.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore per gli interni del Palazzo (3 ore includendo il parco e Arkadia)',
      locationAndAccess: 'Aleja Lipowa 35, Nieborów (circa 12 km a est di Łowicz e 80 km a ovest di Varsavia, subito a nord dell’autostrada A2).',
      publicTransport: 'Treni regionali da Varsavia o Łódź fino a Łowicz Główny o Skierniewice, seguiti da breve corsa in autobus locale o taxi (10–15 minuti).',
      openingHoursNote: 'Aperto quasi tutto l’anno (generalmente chiuso il lunedì, e nei mesi invernali novembre–marzo accessibile con orari ridotti o chiusura parziale di alcuni piani). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti d’ingresso separati o combinati per il Palazzo, il Giardino di Nieborów e il vicino Parco di Arkadia (con giornata settimanale gratuita secondo calendario del Museo Nazionale di Varsavia). Verificare sul sito ufficiale.',
      officialSite: 'https://www.nieborow.art.pl',
      accessibility: 'Il piano terra con il lapidario e la corte è accessibile; il primo piano con gli appartamenti principali richiede la salita dello scalone storico.',
      tips: 'Acquistare il biglietto combinato Palazzo + Giardino di Nieborów + Parco Romantico di Arkadia (a soli 4 km di distanza) per completare il quadro culturale creato dalla principessa Helena Radziwiłłowa.',
      practicalSummary:
        'Il Palazzo di Nieborów si trova a pochissimi chilometri dall’uscita autostradale A2 di Łowicz/Skierniewice ed è una sezione del Museo Nazionale di Varsavia. Chiuso solitamente il lunedì e soggetto a orari ridotti fuori stagione, richiede di verificare calendario aggiornato, biglietti cumulativi con Arkadia e possibili giornate gratuite sul sito ufficiale.'
    },
    curiosities: [
      'Nel 1881 il principe Michał Piotr Radziwiłł fondò nella tenuta la Manifattura di Maiolica Artistica di Nieborów, le cui ceramiche dipinte a mano furono ammirate anche all’Esposizione Universale di Parigi e vengono ancora prodotte localmente.',
      'I due grandi globi veneziani di Vincenzo Coronelli custoditi a Nieborów misurano oltre un metro di diametro ciascuno e rappresentano uno dei tesori cartografici più preziosi in Polonia.'
    ],
    nearbyPlaceIds: ['lowicz-nieborow-giardino-di-nieborow', 'lowicz-arkadia-parco-romantico', 'lowicz-lowicz-basilica-cattedrale']
  },
  {
    id: 'lowicz-nieborow-giardino-di-nieborow',
    cityId: 'lowicz-nieborow',
    voivodeshipId: 'lodz',
    nameIt: 'Nieborów: Giardino di Nieborów',
    namePl: 'Ogród w Nieborowie',
    zone: 'Palazzo di Nieborów e Arkadia',
    type: 'parco-paesaggistico',
    stars: 2,
    categories: ['ambientale'],
    lat: 52.0654,
    lon: 20.0721,
    description: {
      presentation:
        'Esteso immediatamente alle spalle della facciata meridionale del Palazzo Radziwiłł, il Giardino Storico di Nieborów disegna un grandioso asse prospettico lungo oltre mezzo chilometro tra parterre fioriti alla francese, canali rettilinei e boschetti secolari di tigli e platani. Progettato nella seconda metà del Settecento secondo i rigorosi canoni geometrici francesi e successivamente arricchito da settori paesaggistici all’inglese lungo i margini naturali, il parco accoglie il visitatore con ampi prati regolari fiancheggiati da alte siepi di carpino potate a quinte teatrali e da un maestoso viale di tigli bicentenari. All’interno del recinto verde sorgono inoltre le due antiche Orangerie settecentesche (Vecchia e Nuova Orangerie) costruite su progetto di Szymon Bogumił Zug per ricoverare gli agrumi, gli edifici ottocenteschi della Manifattura di Maiolica, la casa dello scultore e una scultura monumentale di platani orientali tra i più imponenti della Masovia e della regione di Łódź.',
      historicalContext:
        'La prima sistemazione geometrica del giardino nacque contemporaneamente al palazzo di Tylman van Gameren negli anni Novanta del Seicento, ma assunse la forma grandiosa attuale intorno al 1766–1784 sotto Michał Kazimierz Ogiński e poi con i principi Radziwiłł, che fecero scavare il canale assiale a gomito ("kanał węgielnicowy") e costruire le serre per piante esotiche. Nell’Ottocento i giardinieri di corte piantarono rari alberi nordamericani ed europei creando un perfetto dialogo fra rigore barocco e natura romantica.',
      artAndArchitecture:
        'Giardino barocco alla francese lungo l’asse centrale del palazzo con canalizzazione geometrica, parterre di bosso e roseti, circondato da zone paesaggistiche romantiche con le Orangerie di Szymon Bogumił Zug.',
      visitExperience:
        'Passeggiata contemplativa lungo il grande tappeto erboso centrale con l’inquadratura prospettica continua verso le torri del palazzo, ascoltando i pavoni e scoprendo i platani secolari presso gli stagni.'
    },
    highlights: [
      {
        title: 'Grande Parterre alla Francese e Viale dei Tigli',
        detail:
          'L’ampia prospettiva verde tagliata a tappeto dietro la terrazza del palazzo culmina nello stagno e nel grande canale a squadra bordato da filari altissimi di tigli storici.'
      },
      {
        title: 'I Platani Monumentali di Nieborów',
        detail:
          'Sul prato orientale davanti all’Orangerie crescono giganteschi platani piantati nel Settecento (fra i maggiori della Polonia centrale), dalle spettacolari chiome larghe e corteccia a chiazze.'
      },
      {
        title: 'Vecchia e Nuova Orangerie e Manifattura di Maiolica',
        detail:
          'Gli edifici giardinieri storici ospitano esposizioni stagionali di scultura, botanica e ceramiche artistiche tradizionali della celebre fabbrica radziwiłłiana.'
      }
    ],
    practical: {
      recommendedTime: '1 ora (percorso rilassante nel giardino, negli edifici delle Orangerie e fino al canale)',
      locationAndAccess: 'Alle spalle del Palazzo di Nieborów, Aleja Lipowa 35 (ingresso condiviso con il complesso museale).',
      publicTransport: 'Treno fino a Łowicz o Skierniewice + autobus locale/taxi.',
      openingHoursNote: 'Aperto tutti i giorni dell’anno dall’alba al tramonto (con chiusure serali anticipate in inverno). Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso al giardino richiede un biglietto a tariffa modica (oppure incluso nel pass combinato con il Palazzo e Arkadia). Verificare sul sito ufficiale.',
      officialSite: 'https://www.nieborow.art.pl',
      accessibility: 'I viali principali del parterre e intorno alle Orangerie sono ampi, pianeggianti e coperti di ghiaia compatta.',
      tips: 'In primavera ed estate portare un libro o fermarsi sulle panchine all’ombra dei viali di carpino in fondo al canale per godere del silenzio assoluto lontano dalle grandi arterie.',
      practicalSummary:
        'Il Giardino di Nieborów è accessibile ogni giorno dell’anno (a differenza degli interni del palazzo chiusi il lunedì) dall’ingresso principale su Aleja Lipowa. Controllare sul sito ufficiale eventuali variazioni stagionali dell’orario di chiusura serale e le tariffe cumulative con Arkadia.'
    },
    curiosities: [
      'A Nieborów vissero per decenni nel XX secolo diversi celebri intellettuali polacchi che soggiornavano nella cosiddetta Casa delle Attività Creative ospitata negli annessi del parco.',
      'Ancora oggi nell’Orangerie vengono coltivati alberi di limone e arancio in grandi vasi lignei portati all’aperto nei mesi estivi proprio come nel Settecento.'
    ],
    nearbyPlaceIds: ['nieborow-palazzo', 'lowicz-arkadia-parco-romantico']
  },
  {
    id: 'lowicz-arkadia-parco-romantico',
    cityId: 'lowicz-nieborow',
    voivodeshipId: 'lodz',
    nameIt: 'Arkadia: Parco romantico',
    namePl: 'Park romantyczny Arkadia',
    zone: 'Palazzo di Nieborów e Arkadia',
    type: 'parco-paesaggistico',
    stars: 2,
    categories: ['ambientale', 'artistico'],
    lat: 52.0844,
    lon: 20.0086,
    description: {
      presentation:
        'A soli quattro chilometri a ovest di Nieborów lungo la strada verso Łowicz si apre l’incantevole Parco Romantico di Arkadia (Ogród Romantyczny w Arkadii), creato a partire dal 1778 dalla colta principessa Helena Radziwiłłowa su ispirazione dei giardini sentimentali inglesi e dell’Arcadia classica di Virgilio e Poussin. Concepito non come semplice giardino ornamentale ma come un percorso filosofico e poetico sulla fugacità del tempo, l’amore e l’armonia con la natura, il parco si dispiega attorno a uno specchio d’acqua alimentato dal fiume Skierniewka e tra antichi salici, pioppi e prati ondulati. Lungo i sentieri sinuosi spuntano come apparizioni architettoniche padiglioni allegorici e rovine neoclassiche e neogotiche disegnati dai massimi architetti del tempo, tra cui Szymon Bogumił Zug e Henryk Ittar: la Grotta della Sibilla, l’Acquedotto su rovine finte, il Santuario del Sommo Sacerdote, l’Arco di Pietra e il celebre Tempio di Diana.',
      historicalContext:
        'Helena Przeździecka Radziwiłłowa dedicò quarant’anni della propria vita (1778–1821) a modellare questo angolo di campagna polacca in un giardino simbolico celebre in tutta Europa, visitato da sovrani, artisti e scrittori come Julian Ursyn Niemcewicz e il filosofo e poeta Stanisław Trembecki. Aperto oggi come parte integrante del Museo di Nieborów e Arkadia (sezione del Museo Nazionale di Varsavia), il giardino conserva quasi tutte le costruzioni originarie immerse in un’atmosfera di malinconica bellezza.',
      artAndArchitecture:
        'Giardino sentimentale-romantico paesaggistico del tardo Settecento con architetture "folies" classiche, neogotiche e finte rovine distribuite attorno a un laghetto sinuoso con isole.',
      visitExperience:
        'Una passeggiata poetica senza fretta lungo le sponde del lago, particolarmente suggestiva al mattino presto o nella luce dorata del tardo pomeriggio tra ponticelli e finte rovine classiche.'
    },
    highlights: [
      {
        title: 'L’Acquedotto Romano e l’Isola delle Offerte',
        detail:
          'Ricostruito con eleganza pittoresca sopra un braccio d’acqua cascante, l’Acquedotto in pietra e mattoni rievoca la campagna romana offrendo uno dei punti più fotografati del parco.'
      },
      {
        title: 'Santuario del Sommo Sacerdote e Grotta della Sibilla',
        detail:
          'Padiglioni raccolti in muratura rustica di pietra e mattoni dove la principessa Radziwiłłowa incastonò autentici frammenti scultorei antichi e rinascimentali recuperati nei suoi viaggi.'
      },
      {
        title: 'L’Arco di Pietra e la Casa del Margravio',
        detail:
          'Sull’altro lato dello stagno l’arco grezzo di blocchi ciclopici incornicia le chiome degli alberi centenari, ricordando le stampe preromantiche del Settecento europeo.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore (passeggiata completa attorno allo stagno e visita ai padiglioni)',
      locationAndAccess: 'Arkadia 10, a circa 5 km a est di Łowicz e 4 km a ovest di Nieborów.',
      publicTransport: 'Autobus locali lungo la strada Łowicz–Nieborów (fermata Arkadia) o breve tragitto da Łowicz Główny.',
      openingHoursNote: 'Il parco è aperto tutto l’anno in orario diurno dall’alba al tramonto (in inverno alcuni padiglioni interni chiudono, ma i viali restano percorribili). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso dedicato al Parco di Arkadia (incluso nel biglietto cumulativo con Nieborów). Verificare sul sito ufficiale.',
      officialSite: 'https://www.nieborow.art.pl',
      accessibility: 'I sentieri principali attorno al lago sono piani su terra battuta e ghiaia fine; l’accesso all’interno di alcuni piccoli padiglioni o della grotta presenta gradini in pietra.',
      tips: 'Portare con sé una piccola mappa del parco ritirabile alla biglietteria d’ingresso per non perdere nessuno dei monumenti nascosti tra gli alberi, specialmente in primavera e in ottobre.',
      practicalSummary:
        'Il Parco Romantico di Arkadia si trova a pochi minuti d’auto da Nieborów ed è visitabile tutti i giorni durante le ore di luce. Per verificare eventuali chiusure stagionali degli interni dei padiglioni e i prezzi dei biglietti combinati con il Palazzo di Nieborów, consultare il sito ufficiale.'
    },
    curiosities: [
      'Sulla celebre lapide simbolica del parco nota come "Tomba delle Illusioni", Helena Radziwiłłowa fece incidere l’iscrizione latina ispirata a Poussin "Et in Arcadia ego" ("Anch’io vissi in Arcadia").',
      'La costruzione del giardino durò oltre quarant’anni: la principessa vi investì somme enormi collezionando capitelli gotici, statue romane e frammenti medievali provenienti da mezza Europa.'
    ],
    nearbyPlaceIds: ['lowicz-arkadia-tempio-della-sibilla', 'lowicz-arkadia-casa-gotica', 'nieborow-palazzo']
  },
  {
    id: 'lowicz-arkadia-tempio-della-sibilla',
    cityId: 'lowicz-nieborow',
    voivodeshipId: 'lodz',
    nameIt: 'Arkadia: Tempio della Sibilla',
    namePl: 'Świątynia Diany',
    zone: 'Palazzo di Nieborów e Arkadia',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.0837,
    lon: 20.0080,
    description: {
      presentation:
        'Eretto sulla sponda occidentale dello stagno principale di Arkadia con il prospetto rivolto verso lo specchio d’acqua, il Tempio neoclassico (noto storicamente nei documenti di Arkadia come Tempio di Diana — Świątynia Diany — e spesso richiamato nel linguaggio turistico anche come Tempio della Sibilla per l’atmosfera oracolare del parco e la vicina Grotta della Sibilla) è il fulcro architettonico più solenne del giardino creato da Helena Radziwiłłowa. Progettato nel 1783 dall’architetto Szymon Bogumił Zug in puro stile neoclassico greco-romano, il padiglione presenta un nobile pronao tetrastilo con colonne ioniche scanalate e timpano triangolare che si specchia con perfezione geometrica sulle acque calme dello stagno. All’interno della sala ottagonale centrale, illuminata dall’alto da un lucernario, si conservano il celebre affresco sul soffitto "L’Aurora" dipinto da Jan Piotr Norblin, stucchi classici e busti marmorei antichi.',
      historicalContext:
        'Costruito nel 1783 nella prima fase edilizia di Arkadia come santuario delle arti e dell’armonia naturale, il Tempio fu arricchito negli anni seguenti da decorazioni pittoriche di Jan Piotr Norblin de la Gourdaine (1785), da decorazioni floreali e da una raccolta di antichità classiche che fecero del piccolo edificio una delle più raffinate "case della memoria" dell’Illuminismo polacco. Il monumento viene spesso accostato dai viaggiatori al celebre Tempio della Sibilla di Puławy o alla vicina Grotta della Sibilla situata a pochi metri nello stesso parco.',
      artAndArchitecture:
        'Tempietto neoclassico con pronao a quattro colonne ioniche, sala a pianta ottagonale con abside e cupola affrescata nel 1785 da Jan Piotr Norblin ("Jutrzenka" / Aurora).',
      visitExperience:
        'Ammirare il riflesso del colonnato ionico dall’altra sponda del lago — vicino alla Casa Gotica e all’Acquedotto — e poi entrare all’interno per osservare da vicino il soffitto dipinto da Norblin.'
    },
    highlights: [
      {
        title: 'Pronao ionico specchiato nello stagno di Arkadia',
        detail:
          'Le quattro snelle colonne ioniche scanalate sostengono il timpano classico con l’iscrizione dedicatoria sul fregio, regalando una delle prospettive neoclassiche più iconiche della Polonia centrale.'
      },
      {
        title: 'Affresco dell’"Aurora" di Jan Piotr Norblin',
        detail:
          'Sulla volta della sala ottagonale interna si conserva il delicato affresco tardo-settecentesco dipinto nel 1785 dal maestro franco-polacco Norblin, raffigurante l’Aurora che guida i cavalli di Apollo spargendo fiori.'
      },
      {
        title: 'La vicina Grotta della Sibilla (Przybytek Arcykapłana e Grota Sybilli)',
        detail:
          'A pochissimi passi dal tempio lungo il sentiero boscoso s’incontra la suggestiva grotta in massi grezzi di pietra che giustifica il celebre riferimento popolare alla Sibilla dentro Arkadia.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti all’interno e per le vedute prospettiche dal lago (parte della visita di Arkadia)',
      locationAndAccess: 'All’interno del Parco Romantico di Arkadia, lungo la riva occidentale dello stagno.',
      publicTransport: 'Autobus regionali da Łowicz fino alla fermata di Arkadia.',
      openingHoursNote: 'Il prospetto esterno sul lago è visibile tutto l’anno durante gli orari del parco; l’accesso alla sala interna con l’affresco di Norblin è aperto di norma nella stagione calda (aprile–ottobre) o su richiesta. Verificare sul sito ufficiale.',
      ticketsNote: 'Compreso nel biglietto d’ingresso del Parco Romantico di Arkadia. Verificare sul sito ufficiale.',
      officialSite: 'https://www.nieborow.art.pl',
      accessibility: 'Il sagrato davanti al pronao è pianeggiante su ghiaia fine; l’ingresso nella sala presenta un paio di gradini in pietra.',
      tips: 'Osservare il riflesso del Tempio dal ponte sopra l’Acquedotto nelle ore del mattino, quando l’acqua calma dello stagno duplica perfettamente le colonne ioniche.',
      practicalSummary:
        'Il Tempio di Diana / della Sibilla sorge nel cuore del Parco di Arkadia ed è incluso nel biglietto d’ingresso del parco stesso. Mentre l’esterno neoclassico è ammirabile tutto l’anno, l’apertura della sala interna affrescata varia stagionalmente ed è da verificare sul sito ufficiale del Museo di Nieborów e Arkadia.'
    },
    curiosities: [
      'Il nome popolare "Tempio della Sibilla" viene spesso scambiato tra la Grotta della Sibilla di Arkadia e il celebre Tempio della Sibilla costruito qualche anno dopo da Izabela Czartoryska a Puławy (che si ispirò proprio ad Arkadia).',
      'Sul retro del tempio, tra gli alberi, l’architetto Szymon Bogumił Zug ricavò piccoli ambienti raccolti di gusto intimista per letture e conversazioni filosofiche.'
    ],
    nearbyPlaceIds: ['lowicz-arkadia-parco-romantico', 'lowicz-arkadia-casa-gotica', 'nieborow-palazzo']
  }
];
