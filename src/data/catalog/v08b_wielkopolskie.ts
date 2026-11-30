import { Place } from '../../types/guide';

export const PLACES_V08B: Place[] = [
  // ============================================================================
  // WIELKOPOLSKIE (GRANDE POLONIA) — PARTE 2: KÓRNIK, ROGALIN, PUSZCZYKOWO, WIELKOPOLSKI PN, BISKUPIN, ŻNIN, CHODZIEŻ (11 luoghi)
  // ============================================================================
  {
    id: 'poznan-kornik-castello',
    cityId: 'poznan',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Kórnik: Castello',
    namePl: 'Zamek w Kórniku',
    zone: 'Dintorni di Poznań: Kórnik, Rogalin e Wielkopolski PN',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.2442,
    lon: 17.0908,
    description: {
      presentation:
        'Circondato da un fossato d’acqua collegato al lago Kórnickie e immerso in uno dei più antichi arboreti d’Europa a circa venticinque chilometri a sud-est di Poznań, il Castello di Kórnik (Zamek w Kórniku) appare come una romantica dimora neogotica bianca dai pinnacoli merlati e dall’esotica sala moresca. Sorto su un’antica roccaforte medievale dei Górka circondata dall’acqua, l’edificio attuale deve il suo fascino fiabesco alla ristrutturazione ottocentesca voluta dal conte Tytus Działyński su progetto del celebre architetto berlinese Karl Friedrich Schinkel e completata dall’architetto polacco Marian Cybulski. Oggi sede di una biblioteca storica dell’Accademia Polacca delle Scienze e di un museo d’interni aristocratici perfettamente conservato, il castello custodisce collezioni di armi orientali e polacche, preziosi arredi intarsiati, ritratti di famiglia (tra cui quello della celebre "Dama Bianca") e oltre quattrocentomila volumi rari.',
      historicalContext:
        'Le origini del castello risalgono alla prima metà del Quattrocento per iniziativa della potente famiglia Górka, protagonista della Riforma protestante in Grande Polonia; passato poi ai Działyński nel XVII secolo e trasformato in residenza barocca da Teofila Szołdrska-Potulicka (la "Dama Bianca"), venne interamente riconfigurato tra il 1843 e il 1860 dal mecenate e patriota Tytus Działyński e dal figlio Jan. Nel 1924 l’ultimo erede, il conte Władysław Zamoyski, donò l’intera tenuta di Kórnik e le collezioni allo Stato polacco creando la Fondazione Kórnik.',
      artAndArchitecture:
        'Dimora fortificata su isola con fossato, ridisegnata in neogotico Tudor e islamizzante con archi a ferro di cavallo sul cortile d’ingresso e sulla facciata verso l’arboreto.',
      visitExperience:
        'La visita (con pattine protettive sopra le calzature per preservare gli intarsi dei pavimenti originali in legni esotici) conduce attraverso sale da pranzo araldiche, salotti ottocenteschi e l’abbagliante Sala Moresca.'
    },
    highlights: [
      {
        title: 'Sala Moresca (Sala Mauretańska)',
        detail:
          'Ispirata al Cortile dei Leoni dell’Alhambra di Granada con stucchi geometrici, archi polilobati e volta arabescata, fu concepita da Działyński per ospitare la collezione museale di armi storiche, ussarie alate e cimeli nazionali polacchi.'
      },
      {
        title: 'Pavimenti intarsiati e Sala da Pranzo Araldica',
        detail:
          'I parquet intarsiati di metà Ottocento realizzati con oltre dieci essenze legnose diverse e il soffitto a cassettoni decorato con settantuno stemmi della nobiltà polacca formano uno dei complessi decorativi più raffinati della regione.'
      },
      {
        title: 'Biblioteca Storica di Kórnik',
        detail:
          'Fondata nel 1826, conserva manoscritti medievali, incunaboli, prime edizioni di Niccolò Copernico e autografi dei grandi poeti romantici polacchi Adam Mickiewicz e Juliusz Słowacki.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore (visita agli interni del Castello)',
      locationAndAccess: 'Ulica Zamkowa 5, Kórnik (circa 22 km a sud-est di Poznań lungo la superstrada S11).',
      publicTransport: 'Autobus suburbani frequenti da Poznań (fermata Rondo Rataje) fino a Kórnik Rynek/Zamek, oppure treno fino alla stazione di Kórnik seguito da breve autobus locale.',
      openingHoursNote: 'Aperto in genere da martedì a domenica (chiuso il lunedì, con orari più estesi da maggio a settembre). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso per il museo del Castello (biglietto separato per l’Arboreto circostante). Verificare sul sito ufficiale.',
      officialSite: 'https://bkpan.pl',
      accessibility: 'L’ingresso esterno al cortile è piano; gli interni storici presentano scale in legno e passaggi stretti tra i piani.',
      tips: 'Abbinare sempre la visita del Castello alla passeggiata nell’Arboreto di Kórnik che avvolge la tenuta e al vicinissimo Palazzo di Rogalin a dieci chilometri di distanza.',
      practicalSummary:
        'Il Castello di Kórnik si raggiunge in circa trenta minuti d’auto o autobus da Poznań (Rondo Rataje). Chiuso generalmente il lunedì, prevede un biglietto distinto rispetto al parco-arboreto adiacente: controllare orari stagionali e regole di accesso sul sito ufficiale della Biblioteca di Kórnik.'
    },
    curiosities: [
      'La leggenda narra che a mezzanotte scenda dal suo ritratto nella Sala da Pranzo la "Dama Bianca" (Teofila Szołdrska-Potulicka, XVIII secolo), passeggiatrice notturna attraverso le gallerie del parco su un cavallo nero guidato da uno spirito maligno.',
      'Il conte Władysław Zamoyski, ultimo donatore di Kórnik, fu lo stesso benefattore che nell’Ottocento riscattò all’asta i terreni del lago Morskie Oko sui Monti Tatra assicurandoli per sempre alla Polonia.'
    ],
    nearbyPlaceIds: ['poznan-kornik-arboretum', 'poznan-kornik-lago-kornickie', 'poznan-rogalin-palazzo-raczynski']
  },
  {
    id: 'poznan-kornik-arboretum',
    cityId: 'poznan',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Kórnik: Arboretum',
    namePl: 'Arboretum w Kórniku',
    zone: 'Dintorni di Poznań: Kórnik, Rogalin e Wielkopolski PN',
    type: 'parco-paesaggistico',
    stars: 2,
    categories: ['ambientale'],
    lat: 52.2414,
    lon: 17.0942,
    description: {
      presentation:
        'Esteso su oltre quaranta ettari attorno al Castello di Kórnik lungo le rive del lago Kórnickie, l’Arboreto di Kórnik è il più antico giardino dendrologico della Polonia e uno dei parchi botanici più ricchi dell’Europa centrale. Creato a metà Settecento come giardino geometrico attorno al castello e trasformato nell’Ottocento dal conte Tytus Działyński in un grandioso parco paesaggistico romantico di collezione botanica, ospita oggi più di tremila specie e varietà di alberi e arbusti provenienti dalle zone temperate di tutto il mondo: sequoie giganti californiane, cipressi calvi con le caratteristiche radici aeree emerse dagli stagni, ginkgo biloba secolari, magnolie rare, centinaia di cultivar di rododendri, azalee e lillà. Gestito oggi dall’Istituto di Dendrologia dell’Accademia Polacca delle Scienze, il parco cambia completamente volto con le stagioni, offrendo fioriture spettacolari in primavera e intensi colori ramati in autunno.',
      historicalContext:
        'Le prime raccolte botaniche nacquero verso il 1826 per iniziativa di Tytus Działyński, che fece giungere semi ed esemplari esotici da vivai tedeschi, francesi e nordamericani per acclimatarli in Grande Polonia, proseguendo poi grazie al figlio Jan e all’opera di giardinieri e botanici quali Antoni Wróblewski tra le due guerre mondiali. Nel 1933 venne istituito ufficialmente l’Istituto di Ricerca Forestale e Dendrologica, ancora oggi centro d’eccellenza scientifica internazionale.',
      artAndArchitecture:
        'Parco paesaggistico all’inglese di 40 ettari con sentieri sinuosi, ponticelli su canali, prati aperti con vista sulle torri neogotiche del castello e padiglione didattico del Museo Dendrologico.',
      visitExperience:
        'Una passeggiata silenziosa di rara bellezza botanica tra alberi monumentali etichettati in latino e polacco, particolarmente suggestiva tra maggio e giugno durante la fioritura di magnolie, lillà e azalee.'
    },
    highlights: [
      {
        title: 'Collezione primaverile di Magnolie, Rododendri e Azalee',
        detail:
          'Tra fine aprile e fine maggio decine di varietà di magnolie cinesi e giapponesi e intere radure di rododendri e azalee esplodono di rosa, bianco e giallo attorno ai viali storici.'
      },
      {
        title: 'Cipressi calvi (Taxodium distichum) e Ginkgo biloba secolari',
        detail:
          'Lungo i piccoli specchi d’acqua interni crescono esemplari imponenti di cipresso delle paludi con i loro curiosi pneumatofori legnosi emergenti dal terreno umido.'
      },
      {
        title: 'Museo Dendrologico nel Padiglione del Parco',
        detail:
          'Un piccolo padiglione espositivo illustra la biologia degli alberi monumentali polacchi, raccolte di pigne gigantesche da tutto il mondo e sezioni di tronchi pluricentenari.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Parkowa / Ulica Zamkowa 5, Kórnik, direttamente attorno al fossato del Castello.',
      publicTransport: 'Autobus diretti da Poznań Rondo Rataje fino a Kórnik.',
      openingHoursNote: 'Aperto tutto l’anno in orario diurno (con fasce più ampie dalla primavera all’autunno). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso dedicato all’Arboreto (indipendente da quello per gli interni del Castello; in alcuni mesi invernali l’accesso può essere gratuito o a tariffa ridotta). Verificare sul sito ufficiale.',
      officialSite: 'https://www.idpan.poznan.pl',
      accessibility: 'I viali principali sono pianeggianti, larghi e in ghiaia fine ben compatta, adatti a sedie a rotelle e passeggini.',
      tips: 'Visitare l’Arboreto nei weekend di maggio ("Dni Azalii i Różaneczników") oppure a metà ottobre, quando le foglie di aceri giapponesi, querce americane e ginkgo tingono il parco d’oro e porpora.',
      practicalSummary:
        'L’Arboreto circonda il Castello di Kórnik ed è aperto tutti i giorni con orari variabili secondo la stagione. Il biglietto del parco è separato da quello del Castello ed è particolarmente vantaggioso durante la primavera e l’autunno: controllare orari d’ingresso e aperture del Museo Dendrologico sul sito ufficiale.'
    },
    curiosities: [
      'L’Arboreto di Kórnik possiede una delle più vaste collezioni di alberi del genere Malus (meli ornamentali) e Syringa (lillà) dell’Europa centro-orientale, molte delle quali selezionate proprio dai botanici dell’istituto.',
      'Nel XIX secolo il conte Działyński sperimentò qui l’acclimatazione di alberi del Nord America per verificare quali specie potessero sopravvivere agli inverni continentali della pianura polacca.'
    ],
    nearbyPlaceIds: ['poznan-kornik-castello', 'poznan-kornik-lago-kornickie', 'poznan-rogalin-palazzo-raczynski']
  },
  {
    id: 'poznan-kornik-lago-kornickie',
    cityId: 'poznan',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Kórnik: Lago Kórnickie',
    namePl: 'Jezioro Kórnickie',
    zone: 'Dintorni di Poznań: Kórnik, Rogalin e Wielkopolski PN',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 52.2389,
    lon: 17.0886,
    description: {
      presentation:
        'Subito a ovest del Castello di Kórnik e dell’Arboreto si allunga per quasi tre chilometri il Lago Kórnickie (Jezioro Kórnickie), un placido specchio d’acqua di origine glaciale a forma stretta e sinuosa incorniciato da canneti, salici e dal lungolago attrezzato di Bnin e Kórnik. Lungo la sponda orientale corre una curata passeggiata pedonale e ciclabile di oltre due chilometri nota come "Promenada im. Wisławy Szymborskiej" — dedicata alla celebre poetessa premio Nobel nata nel 1923 proprio sulle rive di questo lago nella vicina località di Prowent. Da pontili panoramici in legno, piccole spiagge sabbiose e moli d’imbarco per battelli turistici estivi (come la motonave "Biała Dama"), lo sguardo abbraccia i riflessi delle torri neogotiche del Castello tra gli alberi dell’arboreto e il profilo antico del borgo di Bnin sulla penisola opposta.',
      historicalContext:
        'Formato dallo scioglimento degli antichi ghiacciai baltici lungo la cosiddetta "Rynna Kórnicko-Zaniemyska" (una catena di laghi glaciali allineati verso Zaniemyśl), il lago alimenta da secoli il fossato difensivo del castello quattrocentesco e separava in passato due città distinte, Kórnik e Bnin, unificate amministrativamente solo nel Novecento. Nel luglio 1923 sulla sponda settentrionale presso l’antica residenza di Prowent nacque Wisława Szymborska, Premio Nobel per la Letteratura 1996.',
      artAndArchitecture:
        'Lago glaciale allungato (circa 80 ettari) costeggiato da una moderna passeggiata paesaggistica con sculture letterarie dedicate a Wisława Szymborska e pontili di osservazione.',
      visitExperience:
        'Ottimo completamento rilassante dopo la visita culturale al Castello e all’Arboreto: passeggiata sulla Promenade, sosta sulle panchine poetiche o breve crociera estiva sul lago.'
    },
    highlights: [
      {
        title: 'Passeggiata di Wisława Szymborska (Promenada)',
        detail:
          'Lungo il lungolago orientale si susseguono pannelli, installazioni e la scultura bronzea dedicata alla poetessa premio Nobel nata a Kórnik, con versi incisi affacciati direttamente sull’acqua.'
      },
      {
        title: 'Imbarcadero estivo e vista sul Castello sull’acqua',
        detail:
          'Dal pontile del lungolago nei mesi caldi salpano brevi crociere turistiche sul battello "Biała Dama", mentre dalla riva occidentale di Bnin si gode la veduta più fotografica del Castello di Kórnik immerso nel verde.'
      },
      {
        title: 'Prowent e il borgo storico di Bnin',
        detail:
          'Sul lato meridionale una stretta lingua di terra ospita il nucleo antico di Bnin con l’ex municipio settecentesco e le vestigia dell’antico borgo medievale fortificato dei Piast.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti (passeggiata sulla promenade o giro in barca)',
      locationAndAccess: 'Lungolago adiacente a Plac Niepodległości e al Castello di Kórnik (ul. Zamkowa / Promenada).',
      publicTransport: 'Autobus suburbani da Poznań Rondo Rataje a Kórnik.',
      openingHoursNote: 'Passeggiata lungolago sempre accessibile; le corse estive del battello turistico sul lago si svolgono nei mesi caldi (generalmente maggio–settembre nei fine settimana). Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso gratuito alla passeggiata e ai pontili; eventuale biglietto per il battello turistico o noleggio pedalò in estate.',
      officialSite: 'https://kornik.pl',
      accessibility: 'La Promenada im. Wisławy Szymborskiej è asfaltata/lastricata, piana e dotata di aree di sosta accessibili.',
      tips: 'Proseguire a piedi lungo il lungolago fino alla piccola panchina-monumento con la figura e i gatti di Wisława Szymborska nelle vicinanze del centro di Kórnik.',
      practicalSummary:
        'Il lungolago del Lago Kórnickie si apre subito alle spalle del centro storico e del Castello di Kórnik ed è fruibile gratuitamente in ogni momento dell’anno. Per gli orari delle escursioni estive sul battello "Biała Dama" e gli eventi culturali sul lungolago, consultare il portale turistico del comune.'
    },
    curiosities: [
      'La famiglia di Wisława Szymborska si trasferì da Kórnik a Cracovia quando la futura scrittrice aveva solo pochi anni, ma la città ha dedicato al suo ricordo la passeggiata lacustre e numerose iniziative letterarie.',
      'Il Lago Kórnickie fa parte di una collana continua di otto laghi glaciali collegati tra loro da piccoli canali attraverso la campagna della Grande Polonia.'
    ],
    nearbyPlaceIds: ['poznan-kornik-castello', 'poznan-kornik-arboretum']
  },
  {
    id: 'poznan-rogalin-palazzo-raczynski',
    cityId: 'poznan',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Rogalin: Palazzo Raczyński',
    namePl: 'Pałac w Rogalinie',
    zone: 'Dintorni di Poznań: Kórnik, Rogalin e Wielkopolski PN',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.2351,
    lon: 16.9296,
    description: {
      presentation:
        'Immerso nella valle pianeggiante del fiume Warta a circa venti chilometri a sud di Poznań, il Palazzo di Rogalin (Pałac w Rogalinie — sezione del Museo Nazionale di Poznań) rappresenta uno dei più grandiosi complessi residenziali tardobarocchi e neoclassici della Grande Polonia. Costruito a partire dal 1770 per il grande statista Kazimierz Raczyński e ampliato nei primi dell’Ottocento dal nipote Edward Raczyński — mecenate, viaggiatore e fondatore della Biblioteca Raczyński di Poznań — il complesso colpisce per l’imponente impianto scenografico "entre cour et jardin": il corpo centrale a timpano neoclassico si raccorda tramite ali ad arco di cerchio porticate a due padiglioni laterali verso la corte d’onore, mentre sul retro si distende un curatissimo giardino formale alla francese. Dopo un esemplare restauro integrale, gli interni restituiscono fedelmente lo splendore della vita nobiliare polacca tra Settecento e Novecento, includendo la fastosa Biblioteca lignea neoclassica, la Sala da Pranzo e la straordinaria Armeria.',
      historicalContext:
        'Kazimierz Raczyński, maresciallo della Corona sotto re Stanislao Augusto Poniatowski, avviò la residenza attorno al 1768–1774 ispirandosi alle ville palladiane e alle regge francesi (probabilmente su disegno di Domenico Merlini o Jan Chrystian Kamsetzer). Nell’Ottocento e Novecento i conti Raczyński fecero di Rogalin un centro di mecenatismo patriottico ed artistico di livello europeo; l’ultimo proprietario, Edward Bernard Raczyński (presidente della Repubblica Polacca in esilio a Londra dal 1979 al 1986), istituì la Fondazione Raczyński affidando il palazzo e la celebre pinacoteca al Museo Nazionale di Poznań.',
      artAndArchitecture:
        'Complesso residenziale barocco-neoclassico a ferro di cavallo con colonnato d’onore, scuderie storiche, rimesse delle carrozze, giardino alla francese e mausoleo neoclassico di famiglia ispirato al tempio romano di Nîmes.',
      visitExperience:
        'Visita guidata o libera (con audioguida) attraverso gli appartamenti storici del palazzo — dalla sala d’ingresso alle sale neorococò di fine Ottocento — completata dalla Galleria dei Dipinti, dalle Scuderie e dal Mausoleo.'
    },
    highlights: [
      {
        title: 'Biblioteca lignea e Sala da Pranzo Neoclassica',
        detail:
          'Ricostruita negli anni Venti dell’Ottocento da Edward Raczyński con ballatoio sospeso in legno di mogano e quercia, la Biblioteca ospitava migliaia di volumi rari e carte geografiche accanto a ritratti di sovrani e antenati.'
      },
      {
        title: 'Cappella-Mausoleo di San Marcellino (Maison Carrée)',
        detail:
          'Ai margini del complesso sorge la cappella gentilizia edificata nel 1817–1820 copiando fedelmente il tempio romano della Maison Carrée di Nîmes, con le tombe dei Raczyński (incluso il presidente Edward Bernard Raczyński) nella cripta inferiore.'
      },
      {
        title: 'Rimessa delle Carrozze storiche (Powozownia)',
        detail:
          'Nelle antiche scuderie e rimesse si conservano autentiche carrozze da viaggio, landò di corte e slitte invernali appartenute alla famiglia Raczyński tra Ottocento e primo Novecento.'
      }
    ],
    practical: {
      recommendedTime: '2–2,5 ore (Palazzo, Galleria, Rimessa delle Carrozze e Parco)',
      locationAndAccess: 'Ulica Arcybiskupa Antoniego Baraniaka 3, Rogalin (circa 22 km a sud di Poznań e 12 km a ovest di Kórnik).',
      publicTransport: 'Autobus regionali da Poznań (Rondo Rataje) verso Rogalin o treno fino a Mosina seguito da breve tratto in autobus o taxi.',
      openingHoursNote: 'Aperto di norma da martedì a domenica (chiuso il lunedì; il parco resta fruibile più a lungo nella bella stagione). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti distinti o cumulativi per gli interni del Palazzo, la Galleria d’Arte, la Rimessa delle Carrozze e il Gabinetto Numismatico; l’ingresso al parco può essere gratuito o a tariffa minima. Verificare sul sito ufficiale.',
      officialSite: 'https://rogalin.mnp.art.pl',
      accessibility: 'Il parco pianeggiante e il piano terra del Palazzo sono accessibili; le sale superiori e la cripta della cappella hanno scale storiche.',
      tips: 'Organizzare una gita combinata in giornata da Poznań unendo la mattina al Palazzo e alle querce di Rogalin e il pomeriggio al vicino Castello e Arboreto di Kórnik.',
      practicalSummary:
        'Il Palazzo Raczyński di Rogalin è aperto di regola dal martedì alla domenica come sezione distaccata del Museo Nazionale di Poznań. Poiché gli ingressi agli appartamenti nobiliari possono essere contingentati per fasce orarie nei fine settimana estivi, è consigliabile consultare tariffe, aperture dei singoli padiglioni e prenotazioni sul sito ufficiale.'
    },
    curiosities: [
      'Edward Bernard Raczyński, ultimo proprietario di Rogalin morto a Londra nel 1993 all’età di centouno anni, volle essere sepolto proprio nella cripta della cappella neoclassica di famiglia accanto alla tenuta donata alla Polonia.',
      'Il palazzo fu restaurato integralmente grazie a importanti fondi europei tra il 2009 e il 2015, riportando alla luce anche il raffinato Gabinetto Londinese dedicato all’attività diplomatica di Raczyński.'
    ],
    nearbyPlaceIds: ['poznan-rogalin-galleria-e-querce', 'poznan-kornik-castello', 'poznan-poznan-museo-nazionale']
  },
  {
    id: 'poznan-rogalin-galleria-e-querce',
    cityId: 'poznan',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Rogalin: Galleria e querce',
    namePl: 'Dęby rogalińskie',
    zone: 'Dintorni di Poznań: Kórnik, Rogalin e Wielkopolski PN',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 52.2328,
    lon: 16.9219,
    description: {
      presentation:
        'Due tra le maggiori attrazioni dell’intera tenuta di Rogalin convivono fianco a fianco tra le sale museali e i prati alluvionali della Warta: la Galleria d’Arte fondata dal conte Edward Aleksander Raczyński all’inizio del Novecento e il leggendario boschetto delle Querce di Rogalin (Dęby Rogalińskie), la più straordinaria concentrazione di querce peduncolate secolari d’Europa. Il parco paesaggistico alle spalle del palazzo scende dolcemente verso le golene erbose del fiume punteggiate da quasi duemila alberi monumentali, fra i quali troneggiano le tre celebri querce plurisecolari battezzate con i nomi dei leggendari fondatori delle nazioni slave: "Lech", "Czech" e "Rus", con circonferenze del tronco comprese fra sei e oltre nove metri. Poco distante dal parco sorge la Galleria dei Dipinti del 1910, celebre per custodire uno dei quadri più grandi e toccanti della pittura polacca: "La Madonna di Częstochowa" o meglio la monumentale tela "La Vergine d’Orléans" di Jan Matejko e opere di Jacek Malczewski, Olga Boznańska e Paul Delaroche.',
      historicalContext:
        'Le grandi querce della valle alluvionale della Warta hanno un’età stimata tra i 500 e gli 800 anni e sopravvissero al disboscamento proprio grazie alla tutela secolare delle tenute aristocratiche di Rogalin e alle periodiche inondazioni stagionali del fiume, oggi integrate nel Parco Paesaggistico di Rogalin. La Galleria d’Arte venne invece eretta nel 1910 da Edward Aleksander Raczyński come primo museo pubblico moderno di pittura contemporanea nella Grande Polonia sotto dominio prussiano.',
      artAndArchitecture:
        'Prateria golenale protetta con sentieri tra querce plurisecolari monumentali e padiglione museale liberty-classicista del 1910 progettato per l’illuminazione naturale dall’alto delle grandi tele.',
      visitExperience:
        'Dopo aver ammirato nella Galleria la monumentale tela storica di Jan Matejko alta quasi dieci metri per cinque ("Giovanna d’Arco"), si scende nei prati verso le querce Lech, Czech e Rus immersi in una quiete bucolica unica.'
    },
    highlights: [
      {
        title: 'Le tre Querce Millenarie: Lech, Czech e Rus',
        detail:
          'Sui prati occidentali alle spalle del giardino formale sorgono i tre colossi vegetali più celebri della Polonia; in particolare "Rus" raggiunge una circonferenza superiore ai nove metri ed è protetto con recinzioni rispettose delle radici.'
      },
      {
        title: 'La monumentale "Giovanna d’Arco" di Jan Matejko',
        detail:
          'La Galleria ospita l’enorme dipinto del 1886 "Dziewica Orleańska" (quasi 5 × 10 metri), affiancato da capolavori di Stanisław Wyspiański, Julian Fałat, Jacek Malczewski e Leon Wyczółkowski.'
      },
      {
        title: 'Il Prato della Warta e i sentieri naturalistici',
        detail:
          'Oltre il giardino recintato del palazzo si stendono centinaia di altre querce contorte nei prati alluvionali del Parco Paesaggistico di Rogalin, habitat ideale di cerambicidi protetti e picchi rari.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore (Galleria dei Dipinti + passeggiata tra le Querce)',
      locationAndAccess: 'Immediatamente a ovest del Palazzo di Rogalin (il percorso per le querce prosegue dal parco inferiore verso la valle della Warta).',
      publicTransport: 'Medesimo collegamento del Palazzo di Rogalin da Poznań (autobus da Rondo Rataje o treno per Mosina).',
      openingHoursNote: 'I prati aperti delle Querce di Rogalin sono accessibili tutti i giorni dall’alba al tramonto; la Galleria d’Arte osserva gli stessi giorni di apertura del Palazzo (chiusa il lunedì). Verificare sul sito ufficiale.',
      ticketsNote: 'La passeggiata nel prato golenale delle querce Lech, Czech e Rus è gratuita; la Galleria dei Dipinti richiede biglietto museale (spesso incluso nei pass cumulativi di Rogalin). Verificare sul sito ufficiale.',
      officialSite: 'https://rogalin.mnp.art.pl',
      accessibility: 'La Galleria dei Dipinti è piana e accessibile; i sentieri erbosi verso Lech, Czech e Rus sono generalmente facili ma possono risultare fangosi dopo forti piogge o piene della Warta.',
      tips: 'Rispettare rigorosamente le staccionate protettive attorno alle radici di Lech, Czech e Rus e abbinare la camminata a una sosta presso il belvedere del giardino formale noto come "Parnaso".',
      practicalSummary:
        'Le Querce di Rogalin si estendono sui prati dietro il giardino del Palazzo e sono visitabili liberamente tutti i giorni, mentre la vicina Galleria d’Arte segue il calendario del Museo Nazionale di Poznań (chiusura settimanale il lunedì). Verificare tariffe dei pass cumulativi e condizioni stagionali dei sentieri sul sito ufficiale.'
    },
    curiosities: [
      'Il coleottero "Cerambyx cerdo" (cerambice delle querce), specie protetta molto rara in Europa, vive proprio nei tronchi cavi delle querce plurisecolari di Rogalin, rendendo il sito fondamentale per la biodiversità continentale.',
      'Il quadro "Giovanna d’Arco" di Jan Matejko è talmente colossale che l’edificio della Galleria di Rogalin dovette essere progettato su misura attorno alle sue dimensioni nel 1910.'
    ],
    nearbyPlaceIds: ['poznan-rogalin-palazzo-raczynski', 'poznan-puszczykowo-museo-arkady-fiedler', 'poznan-parco-nazionale-wielkopolski']
  },
  {
    id: 'poznan-puszczykowo-museo-arkady-fiedler',
    cityId: 'poznan',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Puszczykowo: Museo Arkady Fiedler',
    namePl: 'Muzeum-Pracownia Literacka Arkadego Fiedlera',
    zone: 'Dintorni di Poznań: Kórnik, Rogalin e Wielkopolski PN',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 52.2758,
    lon: 16.8544,
    description: {
      presentation:
        'Nascosto tra i pini della tranquilla cittadina giardino di Puszczykowo, proprio ai margini orientali del Parco Nazionale Wielkopolski e a quindici chilometri a sud di Poznań, il Museo-Studio Letterario Arkady Fiedler è uno dei musei biografici ed etnografici più singolari e affascinanti della Polonia. Ospitato nella storica villa di famiglia del 1926 dove lo scrittore, viaggiatore e naturalista Arkady Fiedler (1894–1985) visse e scrisse i suoi celebri reportage letti da intere generazioni di polacchi — fra cui il bestseller di guerra "Squadriglia 303" (Dywizjon 303) sui piloti polacchi nella Battaglia d’Inghilterra — il museo riunisce centinaia di oggetti etnografici, maschere rituali, armi tradizionali e cimeli raccolti durante oltre trenta spedizioni in Amazzonia, Madagascar, Canada, Sud-Est Asiatico e Africa. All’esterno, un curato giardino immerso nel bosco si trasforma nel "Giardino delle Culture del Mondo", punteggiato di fedeli repliche in scala di grandi monumenti esotici.',
      historicalContext:
        'Arkady Fiedler ereditò dal padre fotografo ed editore l’amore per i viaggi e le scienze naturali. Dopo l’esordio con le spedizioni in Brasile, Perù e Madagascar negli anni Venti e Trenta, durante la Seconda guerra mondiale servì in Gran Bretagna documentando le imprese dei piloti da caccia polacchi della RAF nel libro "Squadriglia 303" (1942), stampato clandestinamente anche nella Varsavia occupata. Rientrato in patria nel 1946 nella sua villa di Puszczykowo, continuò a viaggiare fino all’età avanzata; nel 1974 i suoi figli trasformarono la casa nel primo museo privato letterario del blocco polacco, ancora oggi gestito dalla famiglia Fiedler.',
      artAndArchitecture:
        'Villa borghese anni Venti nel verde di Puszczykowo circondata dal "Giardino delle Culture del Mondo" con riproduzioni monumentali di arte precolombiana, oceanica e marittima.',
      visitExperience:
        'Una tappa originale e familiare, guidata spesso dai discendenti stessi dello scrittore: le sale interne profumano di avventura d’altri tempi, mentre il giardino sorprende con una replica a grandezza reale della caravella "Santa Maria" di Cristoforo Colombo.'
    },
    highlights: [
      {
        title: 'Replica in scala 1:1 della caravella "Santa Maria" e caccia Hurricane',
        detail:
          'Nel parco attorno alla villa sorgono la copia a grandezza naturale della nave ammiraglia di Cristoforo Colombo (lunga oltre 23 metri, visitabile sul ponte) e la replica di un caccia britannico Hawker Hurricane della celebre Squadriglia 303.'
      },
      {
        title: 'La Piramide di Cheope e il Moai dell’Isola di Pasqua',
        detail:
          'Nel Giardino della Tolleranza s’incontrano inoltre una piramide egizia alta sei metri, una copia della Pietra del Sole azteca, un totem indiano nordamericano e una testa scolpita dell’Isola di Pasqua.'
      },
      {
        title: 'Studio originale di Arkady Fiedler e collezione amazzonica',
        detail:
          'Le stanze della villa conservano la macchina da scrivere e i taccuini dello scrittore accanto a farfalle tropicali, cerbottane, ornamenti piumati dell’Amazzonia e sculture malgasce.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Ulica Słowackiego 1, Puszczykowo (circa 16 km a sud di Poznań lungo la valle della Warta).',
      publicTransport: 'Treni suburbani Koleje Wielkopolskie molto frequenti da Poznań Główny a Puszczykowo o Puszczykówko (circa 15–18 minuti), poi 10 minuti a piedi attraverso il viale alberato.',
      openingHoursNote: 'Aperto di norma da martedì a domenica (chiuso il lunedì; orari ridotti nei mesi invernali con possibili chiusure su prenotazione). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso per la villa-museo e il Giardino delle Culture del Mondo. Verificare sul sito ufficiale.',
      officialSite: 'https://fiedler.pl',
      accessibility: 'Il giardino esterno e il piano terra della casa sono generalmente percorribili; i piani superiori della villa e la salita sul ponte della caravella presentano scale.',
      tips: 'Da Puszczykowo partono direttamente splendidi sentieri forestali segnalati che entrano subito nel Parco Nazionale Wielkopolski verso il lago Góreckie e l’osservatorio naturale di Osowa Góra.',
      practicalSummary:
        'Il Museo Arkady Fiedler si raggiunge in venti minuti di treno suburbano da Poznań Główny fino a Puszczykowo ed è gestito direttamente dalla famiglia dello scrittore. Chiuso solitamente il lunedì e con orari invernali ridotti, richiede l’acquisto del biglietto d’ingresso: verificare aperture e visite guidate sul sito ufficiale.'
    },
    curiosities: [
      'Il museo venne fondato nel 1974 come museo privato all’interno della Polonia socialista grazie al prestigio internazionale e popolare di cui godeva Arkady Fiedler.',
      'Nel cortile del museo è stata allestita anche una mostra dedicata al ruolo dei piloti polacchi nella Battaglia d’Inghilterra del 1940, tema centrale del libro più celebre dell’autore.'
    ],
    nearbyPlaceIds: ['poznan-parco-nazionale-wielkopolski', 'poznan-rogalin-galleria-e-querce']
  },
  {
    id: 'poznan-parco-nazionale-wielkopolski',
    cityId: 'poznan',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Parco nazionale Wielkopolski',
    namePl: 'Wielkopolski Park Narodowy',
    zone: 'Dintorni di Poznań: Kórnik, Rogalin e Wielkopolski PN',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale'],
    lat: 52.2683,
    lon: 16.7989,
    description: {
      presentation:
        'Adagiato appena quindici chilometri a sud-ovest del centro di Poznań lungo il solco glaciale della valle della Warta, il Parco Nazionale della Grande Polonia (Wielkopolski Park Narodowy) tutela oltre settemilacinquecento ettari di foreste miste, colline moreniche, massi erratici scandinavi e undici suggestivi laghi postglaciali. Considerato fin dagli anni Venti del Novecento un vero "museo delle forme glaciali", il parco conserva esempi didattici da manuale di valli a tunnel (rynny polodowcowe), morene frontali e dossi sabbiosi (oz) modellati dall’ultima calotta di ghiaccio baltica. Il cuore più fotogenico della riserva è il Lago Góreckie — uno specchio d’acqua limpido incastonato fra alti faggi e querce, al cui centro emerge l’isola boscosa di Wyspa Zamkowa con le pittoresche rovine neogotiche del castelletto ottocentesco costruito dal conte Tytus Działyński per la sorella Klaudyna Potocka — raggiungibile lungo chilometri di sentieri pedonali e piste ciclabili.',
      historicalContext:
        'Già nel 1933, grazie agli sforzi pionieristici del biologo Adam Wodziczko dell’Università di Poznań, furono istituite le prime riserve forestali attorno ai laghi Góreckie e Kociołek. Il Parco Nazionale venne istituito ufficialmente nel 1957 proteggendo un territorio prezioso alle porte di una grande metropoli, dove oggi convivono oltre millecento specie vegetali e ricche popolazioni di cervi, tassi, castori, gufi reali e martin pescatori.',
      artAndArchitecture:
        'Paesaggio postglaciale di laghi incastonati nei boschi (Góreckie, Jarosławieckie, Kociołek), morene boscose e sentieri attrezzati con la sede museale del Centro Educativo a Jeziory.',
      visitExperience:
        'Escursione di mezza giornata o giornata intera a piedi o in bicicletta partendo da Jeziory, Osowa Góra o Puszczykowo, ideale per una rigenerante immersione nella natura a mezz’ora dal centro di Poznań.'
    },
    highlights: [
      {
        title: 'Lago Góreckie e Rovine sull’Isola di Castello (Wyspa Zamkowa)',
        detail:
          'Cinto da faggi centenari e soggetto a tutela integrale lungo parte delle sponde, il lago cela sull’isola centrale le rovine ottocentesche di un romantico castelletto edificato nel 1824–1825, oggi rifugio di uccelli acquatici.'
      },
      {
        title: 'Centro Educativo Ambientale di Jeziory',
        detail:
          'Ospitato nell’elegante palazzo forestale degli anni Quaranta presso Jeziory, il centro ospita il Museo Naturale del Parco con diorami della fauna locale e pannelli sulla geologia glaciale della Grande Polonia.'
      },
      {
        title: 'Osowa Góra, Studnia Napoleona e il Masso degli Avi (Głaz Leśników)',
        detail:
          'Tra i boschi si snodano cinque percorsi turistici principali e duecento chilometri di sentieri segnalati, passando accanto al grande masso erratico granitico trasportato dai ghiacciai scandinavi e alla storica fonte detta Pozzo di Napoleone.'
      }
    ],
    practical: {
      recommendedTime: '3–5 ore per un anello escursionistico attorno al Lago Góreckie o da Puszczykowo a Jeziory',
      locationAndAccess: 'Sede principale a Jeziory (comune di Mosina), circa 20 km a sud-ovest di Poznań.',
      publicTransport: 'Comodi treni regionali da Poznań Główny fino alle stazioni di Osowa Góra, Puszczykowo, Puszczykówko o Mosina, tutte posizionate ai margini dei sentieri del parco.',
      openingHoursNote: 'I sentieri del Parco Nazionale sono accessibili tutto l’anno dall’alba al tramonto; il Centro Educativo e Museo Naturale a Jeziory osserva orari diurni con chiusura settimanale (di norma il lunedì). Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso ai sentieri pedonali e ciclabili del Parco è generalmente gratuito (può essere richiesto un piccolo contributo solo per alcuni parcheggi o per il Museo Naturale a Jeziory). Verificare sul sito ufficiale.',
      officialSite: 'https://www.wielkopolskipn.pl',
      accessibility: 'I sentieri forestali principali attorno a Jeziory e alla strada verso il Lago Góreckie sono ampi e poco pendenti; alcuni tracciati secondari sui dossi morenici possono avere radici e saliscendi.',
      tips: 'Scendere dal treno alla stazione di Osowa Góra per raggiungere rapidamente a piedi il sentiero panoramico verso il Lago Góreckie e proseguire fino a Puszczykowo o Mosina evitando di tornare al punto di partenza.',
      practicalSummary:
        'Il Parco Nazionale Wielkopolski è servito direttamente dalla rete ferroviaria suburbana di Poznań attraverso le stazioni di Osowa Góra, Puszczykowo e Mosina. L’accesso ai sentieri segnalati è aperto tutto l’anno e gratuito, mentre orari del Museo Naturale di Jeziory ed eventuali chiusure forestali stagionali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il Lago Kociołek nel cuore del parco è un perfetto "calderone" circolare formatosi dallo scioglimento di un blocco di ghiaccio morto rimasto sepolto sotto i sedimenti sabbiosi per migliaia di anni.',
      'Nel parco nidificano tutte le specie europee di picchi insieme a una significativa colonia di rari coleotteri legati ai vecchi querceti.'
    ],
    nearbyPlaceIds: ['poznan-puszczykowo-museo-arkady-fiedler', 'poznan-rogalin-galleria-e-querce']
  },
  {
    id: 'biskupin-riserva',
    cityId: 'biskupin',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Biskupin: sito archeologico',
    namePl: 'Biskupin',
    zone: 'Pałuki: Biskupin, Żnin e Chodzież',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 52.7897,
    lon: 17.7450,
    description: {
      presentation:
        'Adagiato su una penisola circondata dalle acque calme e dai canneti del Lago Biskupińskie nella regione storica di Pałuki, il sito archeologico di Biskupin è il più celebre villaggio fortificato protostorico dell’Europa centrale, spesso definito la "Pompei polacca" dell’Età del Ferro. Scoperto quasi per caso nel 1933 e scavato sistematicamente negli anni Trenta, l’insediamento apparteneva alla cultura lusaziana e venne eretto intorno al 738 a.C. secondo un’incredibile pianificazione urbanistica modulare: un intero villaggio ellittico cinto da un poderoso terrapieno ligneo riempito di terra, un frangiflutti di migliaia di pali inclinati nel lago e una maestosa porta fortificata con torre di guardia. All’interno della cinta correvano undici strade parallele pavimentate con tronchi di legno lungo le quali si allineavano oltre cento abitazioni a schiera identiche in legno di quercia e pino, oggi ricostruite in scala reale 1:1 per permettere ai visitatori di camminare dentro la vita quotidiana di quasi tremila anni fa.',
      historicalContext:
        'Nell’autunno del 1933 il maestro elementare locale Walenty Szwajcer notò affiorare dal livello abbassato del lago Biskupińskie lunghe file di pali di quercia scuri e ne informò l’archeologo Józef Kostrzewski dell’Università di Poznań. Dal 1934 al 1939 gli scavi pionieristici — fotografati persino da un pallone frenato militare — portarono alla luce un intero insediamento dell’VIII secolo a.C. conservato meravigliosamente grazie al terreno torboso privo di ossigeno che impedì la putrefazione del legno. Riprese dopo il 1945, le ricerche e le ricostruzioni di archeologia sperimentale fecero di Biskupin uno dei parchi archeologici più importanti d’Europa.',
      artAndArchitecture:
        'Parco archeologico all’aperto su penisola lacustre con fedele ricostruzione in scala reale di terrapieni in legno e terra, porta d’ingresso, strade in tronchi e lunghe case a schiera della cultura lusaziana, oltre a un insediamento neolitico e altomedievale.',
      visitExperience:
        'Passeggiata immersiva dentro le case ricostruite di legno scuro e paglia con focolari e riproduzioni di tessitura, completata dalla visita al villaggio neolitico a case lunghe e al borgo piasta altomedievale.'
    },
    highlights: [
      {
        title: 'Ricostruzione dell’abitato fortificato della Cultura Lusaziana (VIII sec. a.C.)',
        detail:
          'Attraverso il maestoso portale d’ingresso e la palizzata difensiva si entra nelle due lunghe case a schiera ricostruite al centro del sito, arredate con telai verticali, giacigli e utensili in bronzo e ceramica.'
      },
      {
        title: 'Insediamento Neolitico a "case lunghe" e Borgo dei primi Piast',
        detail:
          'Oltre al nucleo dell’Età del Ferro, la riserva comprende ricostruzioni scientifiche delle grandi capanne trapezoidali dei primi agricoltori di seimila anni fa e delle botteghe artigiane slave del X secolo d.C.'
      },
      {
        title: 'Festival Archeologico annuale di settembre',
        detail:
          'Ogni settembre da trent’anni il sito ospita uno dei maggiori raduni europei di archeologia sperimentale, animato da centinaia di ricostruttori storici, fabbri, vasai e arcieri da tutto il continente.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3 ore (comprensive del sito all’aperto e del vicino Museo Archeologico)',
      locationAndAccess: 'Biskupin 17, comune di Gąsawa, circa 8 km a sud di Żnin (sul confine tra Grande Polonia e Cuiavia-Pomerania).',
      publicTransport: 'In stagione calda (maggio–settembre) spettacolare collegamento con il trenino a scartamento ridotto da Żnin o Gąsawa; tutto l’anno autobus regionali da Żnin e Gniezno.',
      openingHoursNote: 'Aperto tutto l’anno (con orari prolungati da aprile a ottobre e orari ridotti nei mesi invernali; alcune ricostruzioni interne possono chiudere presto in inverno). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso per la Riserva Archeologica comprensivo dell’accesso al Museo Archeologico. Verificare sul sito ufficiale.',
      officialSite: 'https://biskupin.pl',
      accessibility: 'I sentieri principali del parco archeologico e il padiglione museale sono pianeggianti; i pavimenti irregolari in tronchi delle strade ricostruite richiedono attenzione.',
      tips: 'Verificare le date della celebre "Festa Archeologica" (Festyn Archeologiczny) a metà settembre o pianificare la visita in una mattina feriale primaverile per godersi i sentieri sul lago in tutta calma.',
      practicalSummary:
        'Il sito archeologico di Biskupin sorge sulle rive del Lago Biskupińskie ed è raggiungibile in auto o con la storica ferrovia a scartamento ridotto da Żnin in estate. Aperto tutto l’anno con orari stagionali e biglietto d’ingresso unico con il museo, richiede di verificare tariffe ed eventi sul sito ufficiale.'
    },
    curiosities: [
      'Per costruire l’insediamento originario intorno al 738 a.C., gli abitanti di Biskupin abbatterono e lavorarono circa ottomila metri cubi di tronchi di quercia e pino nel giro di pochissimi anni.',
      'Durante le riprese aeree degli scavi nel 1935 furono utilizzate per la prima volta su larga scala in Polonia tecniche fotografiche da pallone frenato e impalcature mobili sull’acqua.'
    ],
    nearbyPlaceIds: ['biskup-biskupin-museo-archeologico', 'biskup-znin-ferrovia-a-scartamento-ridotto', 'gniezno-cattedrale']
  },
  {
    id: 'biskup-biskupin-museo-archeologico',
    cityId: 'biskupin',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Biskupin: Museo archeologico',
    namePl: 'Muzeum Archeologiczne w Biskupinie',
    zone: 'Pałuki: Biskupin, Żnin e Chodzież',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 52.7878,
    lon: 17.7438,
    description: {
      presentation:
        'Situato proprio all’ingresso della penisola della riserva archeologica di Biskupin in un moderno padiglione museale circondato dal verde, il Museo Archeologico di Biskupin (Muzeum Archeologiczne w Biskupinie) custodisce i reperti autentici estratti dalle torbiere del lago fin dal 1934 insieme a una chiara sintesi della preistoria nella regione di Pałuki. Mentre il parco all’aperto mette in scena le ricostruzioni a grandezza naturale, le vetrine interne mostrano la straordinaria conservazione materiale dei reperti originali in legno, osso, bronzo, ferro e ambra rimasti sommersi nel fango anaerobico per duemilasettecento anni: ruote di carri primitivi intagliate in legno massiccio, pattini d’osso per scivolare sul ghiaccio invernale, spille e bracciali in bronzo, forme da fusione per asce, attrezzi agricoli e grandi vasi ceramici lucidati a grafite. Una sezione speciale documenta inoltre la storia avventurosa degli scavi degli anni Trenta condotti da Józef Kostrzewski e Zdzisław Rajewski.',
      historicalContext:
        'Fondato nel 1950 come sezione del Museo Archeologico Statale di Varsavia (e dal 2000 museo autonomo regionale), l’istituto ha il compito di conservare, studiare e valorizzare sia i reperti originali del sito di Biskupin sia le testimonianze archeologiche preistoriche e medievali di tutta la terra di Pałuki, promuovendo al contempo laboratori didattici di archeologia sperimentale.',
      artAndArchitecture:
        'Edificio espositivo contemporaneo funzionale dotato di sale climatizzate per la conservazione del legno umido, vetrine tematiche, plastici topografici e aule didattiche.',
      visitExperience:
        'Tappa essenziale prima o subito dopo la visita alle ricostruzioni sul lago: vedere i pali originali estratti dalla torba e i piccoli oggetti quotidiani di tremila anni fa rende ancora più tangibile la vita dentro il villaggio.'
    },
    highlights: [
      {
        title: 'Mostra "Alba della storia sulle rive del Lago Biskupińskie"',
        detail:
          'Espone i reperti autentici della cultura lusaziana, tra cui rarissimi manufatti in materiale organico come zappe in corno di cervo, parti di carri a ruota piena e reti da pesca.'
      },
      {
        title: 'Sezione fotografica e storica sugli scavi del 1934–1939',
        detail:
          'Fotografie d’epoca riprese dal pallone frenato e diari originali di campagna raccontano come l’équipe di Józef Kostrzewski portò alla luce il villaggio e lo difese dalle manomissioni durante l’occupazione bellica.'
      },
      {
        title: 'Laboratorio di archeologia sperimentale',
        detail:
          'Durante la bella stagione e nei weekend il museo organizza dimostrazioni pratiche di fusione del bronzo, lavorazione della selce, tessitura su telai a pesi e cottura della ceramica senza tornio.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti (in abbinamento alle 2 ore della riserva all’aperto)',
      locationAndAccess: 'Biskupin 17, padiglione d’ingresso della Riserva Archeologica.',
      publicTransport: 'Trenino a scartamento ridotto stagionale da Żnin o autobus regionali da Żnin e Gąsawa.',
      openingHoursNote: 'Segue gli orari di apertura della Riserva Archeologica di Biskupin, tutto l’anno (con riduzione invernale). Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso alle sale museali interne è generalmente incluso nel biglietto unico della Riserva Archeologica di Biskupin. Verificare sul sito ufficiale.',
      officialSite: 'https://biskupin.pl',
      accessibility: 'Il padiglione museale moderno è interamente accessibile a livello per carrozzine e passeggini.',
      tips: 'Visitare il Museo all’inizio della sosta per comprendere la stratigrafia e la tecnica di conservazione nella torba prima di passeggiare nella ricostruzione sul lago.',
      practicalSummary:
        'Il Museo Archeologico coincide con il polo d’accoglienza della Riserva di Biskupin ed è compreso nel medesimo biglietto d’ingresso. Prima della visita conviene verificare sul sito ufficiale gli orari stagionali di apertura delle sale espositive e il calendario dei laboratori didattici.'
    },
    curiosities: [
      'Nel 1940, durante l’occupazione nazista, le autorità tedesche tentarono di riaprire gli scavi a Biskupin per sostenere teorie propagandistiche germaniche, ma la falda acquifera e il freddo allagarono rapidamente i settori costringendo alla chiusura del cantiere fino alla fine della guerra.',
      'Grazie alla dendrocronologia applicata ai tronchi di quercia conservati nel museo, gli studiosi hanno potuto datare l’abbattimento degli alberi usati per costruire Biskupin all’inverno esatto tra il 738 e il 737 a.C.'
    ],
    nearbyPlaceIds: ['biskupin-riserva', 'biskup-znin-ferrovia-a-scartamento-ridotto']
  },
  {
    id: 'biskup-znin-ferrovia-a-scartamento-ridotto',
    cityId: 'biskupin',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Żnin: ferrovia a scartamento ridotto',
    namePl: 'Żnińska Kolej Wąskotorowa',
    zone: 'Pałuki: Biskupin, Żnin e Chodzież',
    type: 'monumento',
    stars: 1,
    categories: ['storico'],
    lat: 52.8473,
    lon: 17.7165,
    description: {
      presentation:
        'Tra i laghi, i campi dolci e i boschetti della regione di Pałuki corre ancora oggi la celebre Ferrovia a Scartamento Ridotto di Żnin (Żnińska Kolej Wąskotorowa / Żnińska Kolej Powiatowa), una delle poche linee ferroviarie turistiche storiche a scartamento da 600 mm attive in Europa. Lunga complessivamente circa dodici chilometri nella tratta turistica che unisce il capoluogo di Żnin — passando per il castello di Wenecja e il parco archeologico di Biskupin — fino alla località storica di Gąsawa, questa piccola ferrovia permette di viaggiare a ritmo lento su autentiche carrozze scoperte estive o vetture d’epoca trainate da vecchie locomotive diesel Lyd2 o, in occasioni speciali, da storiche locomotive a vapore. Il viaggio è un tuffo nella memoria ferroviaria rurale della Grande Polonia ottocentesca, con fermata obbligatoria presso il suggestivo Museo della Ferrovia a Scartamento Ridotto di Wenecja.',
      historicalContext:
        'Inaugurata il 1° luglio 1894 come linea locale della contea di Żnin per il trasporto agricolo della barbabietola da zucchero, cereali e passeggeri nella provincia prussiana di Posen, la rete raggiunse nel primo Novecento oltre settanta chilometri di sviluppo. Quando il trasporto su gomma rese antieconomico il servizio merci negli anni Sessanta-Settanta, le autorità regionali riconvertirono felicemente la tratta panoramica Żnin–Wenecja–Biskupin–Gąsawa in una delle primissime ferrovie turistiche polacche, attiva dal 1978 sotto l’egida del Museo della Terra di Pałuki.',
      artAndArchitecture:
        'Linea ferroviaria storica a scartamento ultra-stretto di 600 millimetri con stazioncine rurali in mattoni, scambi manuali d’epoca, locomotiva a vapore Px38 "Leon" e carrozze turistiche aperte e chiuse.',
      visitExperience:
        'Salire sul trenino alla stazione di Żnin e scendere tra i prati di Wenecja (accanto alle rovine del castello del "Diavolo di Wenecja" e al museo delle locomotive a vapore) fino alle porte di Biskupin è un’esperienza indimenticabile per adulti e bambini.'
    },
    highlights: [
      {
        title: 'Tratta panoramica Żnin – Wenecja – Biskupin – Gąsawa',
        detail:
          'Il treno viaggia a bassa velocità costeggiando laghi glaciali e prati ondulati di Pałuki, offrendo il modo più suggestivo e senza stress per raggiungere il sito archeologico di Biskupin.'
      },
      {
        title: 'Museo della Ferrovia a Scartamento Ridotto di Wenecja',
        detail:
          'Proprio accanto alla fermata di Wenecja (metà strada verso Biskupin), questo museo all’aperto custodisce la più grande raccolta europea di locomotive a vapore da 600 mm, vagoni postali, carrelli a mano e antiche segnaletiche ferroviarie.'
      },
      {
        title: 'Locomotiva a vapore Px38-805 "Leon"',
        detail:
          'Costruita nel 1938 a Chrzanów, la celebre locomotiva a vapore storica torna occasionalmente sui binari durante il Festival di Biskupin e nei giorni festivi speciali.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (tragitto A/R o corsa singola con sosta al Museo di Wenecja)',
      locationAndAccess: 'Stazione di partenza a Żnin (ul. Dworcowa / ul. Potockiego), oppure salita alle fermate intermedie di Wenecja e Biskupin.',
      publicTransport: 'Żnin è collegata da autobus regionali da Bydgoszcz (circa 50 minuti) e da Gniezno (circa 45 minuti).',
      openingHoursNote: 'Il servizio passeggeri turistico è esclusivamente stagionale (di norma da fine aprile/maggio a settembre e durante eventi speciali; in alta estate corse giornaliere, in primavera/autunno solo nei weekend). Verificare orari precisi sul sito ufficiale.',
      ticketsNote: 'Biglietto ferroviario di sola andata o andata/ritorno acquistabile in stazione o presso il capotreno (disponibili spesso pass combinati con il Museo di Wenecja). Verificare sul sito ufficiale.',
      officialSite: 'https://kolejka.znin.pl',
      accessibility: 'Salire sulle strette carrozze storiche a scartamento ridotto comporta gradini alti e passaggi stretti.',
      tips: 'Controllare sempre in anticipo il calendario stagionale delle corse: nei giorni feriali di maggio e giugno il trenino potrebbe effettuare corse su prenotazione di gruppi o circolare solo nei fine settimana.',
      practicalSummary:
        'La Ferrovia a Scartamento Ridotto di Żnin collega il centro di Żnin con il Museo Ferroviario di Wenecja, Biskupin e Gąsawa tra la primavera e l’inizio dell’autunno. Poiché frequenze, giorni settimanali di servizio ed eventuali corse speciali a vapore cambiano in base al mese, è fondamentale verificare orari e tariffe sul sito ufficiale prima di mettersi in viaggio.'
    },
    curiosities: [
      'A Żnin, oltre al trenino turistico, sorge sulla piazza del mercato la quattrocentesca Torre del Municipio (Baszta), sede di un museo della stampa e della tradizione tipografica locale.',
      'A Wenecja la fermata ferroviaria dista solo cento metri dalle rovine trecentesche del castello di Mikołaj Nałęcz, giudice di Kalisz così temuto per la sua severità nel XIV secolo da passare alla leggenda come il "Diavolo di Wenecja".'
    ],
    nearbyPlaceIds: ['biskupin-riserva', 'biskup-biskupin-museo-archeologico', 'gniezno-cattedrale']
  },
  {
    id: 'biskup-chodziez-lago-chodzieskie',
    cityId: 'biskupin',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Chodzież: Lago Chodzieskie',
    namePl: 'Jezioro Chodzieskie',
    zone: 'Pałuki: Biskupin, Żnin e Chodzież',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 52.9903,
    lon: 16.9255,
    description: {
      presentation:
        'Adagiato fra i colli boscosi della "Svizzera di Chodzież" (Szwajcaria Chodzieska) nella parte settentrionale della Grande Polonia, a circa settanta chilometri a nord di Poznań, il Lago Chodzieskie (noto localmente anche come Jezioro Miejskie) abbraccia direttamente il margine meridionale della cittadina di Chodzież. Esteso per oltre cento ettari di acque limpide incorniciate da pinete, canneti e promontori verdi, questo bacino glaciale dona alla città una vocazione lacustre e sportiva apprezzata fin dall’Ottocento: lungo la riva cittadina si snoda un ampio lungolago pedonale con pontili panoramici in legno, una spiaggia sabbiosa balneabile sorvegliata nei mesi estivi, un porticciolo per barche a vela e kayak e piste ciclabili che proseguono tra le colline moreniche verso i laghi vicini di Karczewnik e Strzeleckie. Un tempo rinomata in tutta la Polonia per le sue storiche manifatture di porcellana e ceramica artistica, Chodzież offre qui uno dei panorami lacustri più sereni della regione.',
      historicalContext:
        'Modellato dal ghiacciaio scandinavo nella zona collinare della valle del fiume Noteć, il lago favorì fin dal XV secolo lo sviluppo dell’insediamento di Chodzież lungo la storica via commerciale verso la Pomerania. Tra la fine dell’Ottocento e il Novecento la città crebbe attorno alle grandi fabbriche di porcellana (fondate nel 1852) e ai sanatori climatici sorti lungo le rive boscose del bacino, diventando una meta estiva amatissima della Grande Polonia settentrionale.',
      artAndArchitecture:
        'Ampio lago glaciale urbano (circa 115 ettari) dotato di passeggiata lungolago moderna, moli in legno, anfiteatro estivo e area ricreativa "Łazienki Chodzieskie" sulla riva.',
      visitExperience:
        'Passeggiata tranquilla al tramonto sui pontili sul lago o gita estiva in kayak e pedalò fra le insenature verdi della Svizzera di Chodzież.'
    },
    highlights: [
      {
        title: 'Lungolago, Pontili e area "Łazienki Chodzieskie"',
        detail:
          'La sponda cittadina ospita una passeggiata curata con lunghi pontili in legno protesi nell’acqua, spiagge sabbiose estive, aree verdi per pic-nic e servizi per sport acquatici.'
      },
      {
        title: 'Panorama dalle colline della "Svizzera di Chodzież"',
        detail:
          'A sud-ovest dell’abitato le colline boscose toccano i 192 metri sul livello del mare (Monte Gontyniec), offrendo scorci ondulati atipici rispetto alla pianura della Grande Polonia.'
      },
      {
        title: 'Tradizione della Porcellana di Chodzież',
        detail:
          'A breve distanza dal lago sorge la città storica celebre da oltre centosettant’anni per la produzione di porcellane dipinte e servizi da tavola polacchi di fama nazionale.'
      }
    ],
    practical: {
      recommendedTime: '1–2 ore per una passeggiata sul lungolago o relax in riva',
      locationAndAccess: 'Sponda meridionale e orientale del centro di Chodzież (ul. Strzelecka / Łazienki Chodzieskie), lungo la strada nazionale 11 tra Poznań e Piła.',
      publicTransport: 'Collegamenti ferroviari regionali da Poznań Główny a Piła con fermata a Chodzież (circa 1 ora e 10 minuti), quindi 15 minuti a piedi fino alle rive del lago.',
      openingHoursNote: 'Il lungolago e i percorsi attorno al bacino sono accessibili liberamente 24 ore su 24 tutto l’anno; la balneazione sorvegliata e il noleggio natanti operano solo nella stagione estiva. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso al lungolago, ai pontili e alla spiaggia pubblica è gratuito; il noleggio di barche o attrezzature sportive in estate è a pagamento.',
      officialSite: 'https://chodziez.pl',
      accessibility: 'Il tratto principale della passeggiata lungolago e dei pontili cittadini è piano e comodamente pavimentato.',
      tips: 'Salire sui sentieri boscosi del vicinissimo colle Gontyniec (192 m, la cima più alta delle morene attorno a Chodzież) o visitare i laboratori/negozi di porcellana storica in città.',
      practicalSummary:
        'Il Lago Chodzieskie costeggia il centro di Chodzież ed è raggiungibile in poco più di un’ora di treno regionale da Poznań. La passeggiata sul lungolago e i pontili panoramici sono sempre accessibili gratuitamente; per eventi estivi, balneazione e attività nautiche stagionali consultare il sito ufficiale del comune.'
    },
    curiosities: [
      'A Chodzież le prime porcellane e maioliche artistiche cominciarono a essere prodotte nel 1852 dentro l’antico castello dei Grudziński adattato a manifattura.',
      'Grazie al microclima boscoso e alle alture moreniche, Chodzież ospitava nel XIX–XX secolo importanti strutture climatiche e oggi possiede persino una piccola pista da sci collinare invernale.'
    ],
    nearbyPlaceIds: ['biskupin-riserva', 'poznan-stary-rynek']
  }
];
