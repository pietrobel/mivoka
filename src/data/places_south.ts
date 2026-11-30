import { Place } from '../types/guide';

export const PLACES_SOUTH: Place[] = [
  // ============================================================================
  // CRACOVIA & PICCOLA POLONIA
  // ============================================================================
  {
    id: 'krk-rynek-glowny',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Piazza del Mercato Grande (Rynek Główny) e Mercato dei Tessuti',
    namePl: 'Rynek Główny i Sukiennice',
    zone: 'Centro Storico (Stare Miasto)',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Criterio (iv) — eccezionale complesso urbano medievale tra i primi dodici siti UNESCO al mondo.',
    },
    lat: 50.0619,
    lon: 19.9369,
    galleryNotes: [
      { title: 'Loggiato e mascheroni dei Sukiennice', detail: 'Attico cinquecentesco disegnato da Santi Gucci con grottesche in pietra calcarea.' },
      { title: 'Museo Sotterraneo Rynek Podziemny', detail: 'Scavi a quattro metri sotto la pavimentazione lungo le antiche vie commerciali trecentesche.' }
    ],
    description: {
      presentation:
        'Con i suoi 200 metri per lato, il Rynek Główny di Cracovia è la più vasta piazza medievale d’Europa rimasta nel proprio perimetro originario. Al centro si erge il lungo edificio dei Sukiennice (Mercato dei Tessuti), affiancato dalla torre trecentesca dell’antico Municipio e dalla chiesetta romanica di Sant’Adalberto.',
      historicalContext:
        'La piazza fu tracciata nel 1257 durante la rifondazione della città secondo il diritto di Magdeburgo promossa dal duca Boleslao V il Casto dopo l’incursione mongola. Da allora funse da teatro delle fiere europee tra Oriente e Occidente, delle sfilate reali lungo la Strada Reale e degli eventi civili nazionali: qui nel 1525 Alberto di Hohenzollern prestò l’Omaggio Prussiano a Sigismondo I e nel 1794 Tadeusz Kościuszko pronunciò il giuramento dell’insurrezione.',
      artAndArchitecture:
        'L’elemento architettonico dominante è il palazzo dei Sukiennice, nato in forme gotiche nel XIV secolo e trasformato tra il 1556 e il 1560 dopo un incendio dall’architetto Giovanni Maria Padovano (detto il Mosca), che vi aggiunse la caratteristica scala esterna e l’attico rinascimentale coronato da mascheroni scolpiti su disegno di Santi Gucci. Sotto l’ampio soffitto ligneo della galleria centrale corrono gli stemmi delle città reali polacche; al piano superiore ha sede la Galleria d’Arte Polacca del XIX secolo con celebri tele di Jan Matejko e Henryk Siemiradzki.',
      visitExperience:
        'La visita permette di cogliere in un solo sguardo la stratificazione di Cracovia: all’esterno si passeggia sotto i portici tra banchi di artigianato dell’ambra e del legno, scendendo poi nei sotterranei del Museo Rynek Podziemny per vedere i resti delle botteghe medievali e delle sepolture precedenti al 1257. Sul lato orientale la chiesetta di Sant’Adalberto, parzialmente infossata rispetto al piano attuale di calpestio, testimonia l’antico livello romanico della piazza.'
    },
    practical: {
      recommendedTime: '1,5–2 ore (3 ore includendo il Museo Sotterraneo e la Galleria ai Sukiennice)',
      locationAndAccess: 'Cuore pedonale dello Stare Miasto, raggiungibile a piedi in circa 12 minuti dalla stazione ferroviaria Kraków Główny lungo Ulica Floriańska.',
      publicTransport: 'Tram e autobus fino alle fermate perimetrali dei Planty (Teatr Słowackiego, Poczta Główna, Bagatela).',
      openingHoursNote: 'La piazza è sempre accessibile; i musei civici ai Sukiennice e nei sotterranei osservano in genere orari diurni con giorno di chiusura settimanale (spesso lunedì o martedì). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’accesso alla piazza e alla galleria centrale dei Sukiennice è libero; l’ingresso al Museo Sotterraneo e alla Galleria del XIX secolo richiede biglietto (con giorno settimanale a ingresso gratuito o ridotto secondo calendario museale). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeumkrakowa.pl',
      accessibility: 'La piazza è interamente pianeggiante con pavimentazione in pietra regolare; il Museo Sotterraneo dispone di ascensore dedicato.',
      tips: 'Nelle prime ore del mattino la luce radente da est illumina la facciata dei Sukiennice senza affollamento, prima dell’apertura dei chioschi.'
    },
    nearbyPlaceIds: ['krk-basilica-santa-maria', 'krk-collegium-maius', 'krk-castello-wawel']
  },
  {
    id: 'krk-basilica-santa-maria',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Basilica di Santa Maria (Kościół Mariacki)',
    namePl: 'Bazylika Mariacka',
    zone: 'Centro Storico (Stare Miasto)',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Parte integrante del Centro Storico di Cracovia UNESCO.',
    },
    lat: 50.0616,
    lon: 19.9393,
    galleryNotes: [
      { title: 'Altare ligneo di Veit Stoss (Wit Stwosz)', detail: 'Polittico gotico scolpito tra il 1477 e il 1489 in legno di tiglio policromo e dorato, alto 13 metri.' },
      { title: 'Cielo stellato della navata', detail: 'Decorazione neogotica policroma eseguita nel 1889-1891 da Jan Matejko e dai suoi allievi Stanisław Wyspiański e Józef Mehoffer.' }
    ],
    description: {
      presentation:
        'Affacciata sull’angolo nord-orientale del Rynek Główny, la Basilica dell’Assunzione della Beata Vergine Maria è il simbolo gotico della borghesia di Cracovia. Le sue due torri asimmetriche — la più alta detta Hejnałica di 82 metri e la torre campanaria di 69 metri — dominano il profilo cittadino e scandiscono le ore con l’antico richiamo di tromba (Hejnał).',
      historicalContext:
        'Eretta su una precedente chiesa romanica distrutta dai Mongoli nel 1241, l’attuale basilica a tre navate fu costruita principalmente nel XIV secolo come chiesa parrocchiale dei mercanti cittadini di lingua tedesca e polacca, in contrapposizione simbolica alla cattedrale regia del Wawel. Secondo la tradizione cittadina, lo squillo di tromba interrotto a metà commemora la sentinella colpita da una freccia tatara durante l’assedio duecentesco, benché le prime fonti scritte sull’Hejnał risalgano al XIV secolo come normale segnale d’allarme e di apertura delle porte urbiche.',
      artAndArchitecture:
        'L’esterno in mattoni rossi di gotico baltico-polacco contrasta con il fasto cromatico dell’interno, dominato dalle volte dipinte di blu notte e stelle d’oro progettate da Jan Matejko sul finire dell’Ottocento. Il tesoro assoluto della basilica è l’altare maggiore scolpito tra il 1477 e il 1489 dal maestro norimberghese Veit Stoss (Wit Stwosz): un polittico alto 13 metri e largo 11, con oltre duecento figure in legno di tiglio raffiguranti la Dormizione e l’Assunzione di Maria, considerato il capolavoro della scultura tardogotica centroeuropea.',
      visitExperience:
        'All’interno i visitatori turistici accedono dalla porta laterale meridionale (mentre la porta centrale sul Rynek è riservata ai fedeli in preghiera). Momento centrale della visita è l’apertura rituale delle ante mobili dell’altare di Veit Stoss intorno a mezzogiorno nei giorni feriali. Sulla piazza, allo scoccare di ogni ora, conviene alzare lo sguardo verso la finestrella superiore della torre più alta mentre il trombettiere dei vigili del fuoco suona l’Hejnał ai quattro punti cardinali.'
    },
    practical: {
      recommendedTime: '45–60 minuti (esclusa eventuale salita sulla torre Hejnałica)',
      locationAndAccess: 'Angolo nord-est del Rynek Główny (Plac Mariacki 5).',
      publicTransport: 'Fermate tram Poczta Główna o Teatr Słowackiego a 5 minuti a piedi.',
      openingHoursNote: 'Aperta quotidianamente; l’ingresso turistico alle navate e al presbiterio avviene solitamente nella fascia tardo-mattutina e pomeridiana al di fuori delle Messe. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso alla zona di preghiera è gratuito; l’accesso all’area turistica di fronte all’altare maggiore e l’eventuale salita alla torre richiedono un biglietto-offerta presso la biglietteria antistante su Plac Mariacki. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://mariacki.com',
      accessibility: 'Accesso a livello per la navata principale; la salita sulla torre avviene esclusivamente tramite circa 239 ripidi gradini in legno e pietra.',
      tips: 'La cerimonia di apertura delle ante dell’altare di Veit Stoss si svolge abitualmente alle 11:50 nei giorni feriali e prefestivi (verificare il calendario liturgico); non sono consentite fotografie con flash.'
    },
    nearbyPlaceIds: ['krk-rynek-glowny', 'krk-collegium-maius', 'krk-castello-wawel']
  },
  {
    id: 'krk-collegium-maius',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Collegium Maius dell’Università Jagellonica',
    namePl: 'Collegium Maius Uniwersytetu Jagiellońskiego',
    zone: 'Centro Storico (Stare Miasto)',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Parte del Centro Storico di Cracovia UNESCO.',
    },
    lat: 50.0611,
    lon: 19.9333,
    description: {
      presentation:
        'Il Collegium Maius è il più antico edificio universitario conservato della Polonia e cuore storico dell’Università Jagellonica, fondata da Casimiro il Grande nel 1364 e rifondata nel 1400 da Ladislao II Jagellone grazie al lascito di gioielli della regina Edvige d’Angiò.',
      historicalContext:
        'Nel corso del XV e XVI secolo il collegio accolse i docenti di teologia e arti liberali, ospitando nelle sue aule uno studente destinato a cambiare la storia della scienza: Niccolò Copernico, immatricolato a Cracovia nel 1491. Per secoli fu il principale centro di formazione della classe dirigente e degli umanisti polacchi.',
      artAndArchitecture:
        'L’edificio attuale, costruito intorno al 1492 in stile tardogotico in mattoni, si organizza attorno a un suggestivo cortile porticato quadrato con arcate a sesto acuto e colonne in pietra che sostengono le gallerie superiori (krużganki). All’interno si conservano l’Aula Magna (Stuba Communis), l’antica biblioteca e la stanza del rettore con soffitti a cassettoni.',
      visitExperience:
        'Il cortile interno è liberamente visitabile e alle ore pari tra le 9:00 e le 17:00 anima la sosta con la sfilata delle figure lignee dell’orologio musicale su motivi accademici. Il Museo dell’Università al primo piano custodisce strumenti astronomici del XV secolo — inclusi gli astrolabi arabi e l’antico Globo Jagellonico del 1510 circa, uno dei primi globi al mondo a mostrare il continente americano — oltre a cimeli scientifici di Maria Skłodowska-Curie e premi Nobel polacchi.'
    },
    practical: {
      recommendedTime: '1 ora (visita guidata agli interni) / 15 minuti per il cortile',
      locationAndAccess: 'Ulica Jagiellońska 15, nel quartiere universitario a due isolati a ovest del Rynek.',
      publicTransport: 'Fermata tram Teatr Bagatela o Uniwersytet Jagielloński.',
      openingHoursNote: 'Il cortile è aperto in orario diurno; le sale museali sono visitabili quasi sempre con percorso guidato a orari prefissati. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Ingresso gratuito al cortile; ingresso a pagamento per gli appartamenti e le collezioni storiche (è spesso previsto un giorno settimanale gratuito per alcune sale). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://maius.uj.edu.pl',
      accessibility: 'Il cortile a pianterreno è accessibile; alcune sale storiche al piano superiore hanno accessibilità ridotta per vincoli monumentali.',
      tips: 'Conviene prenotare in anticipo la fascia oraria di visita delle sale interne presso la biglietteria del cortile o online.'
    },
    nearbyPlaceIds: ['krk-rynek-glowny', 'krk-basilica-santa-maria', 'krk-castello-wawel']
  },
  {
    id: 'krk-castello-wawel',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Castello Reale del Wawel',
    namePl: 'Zamek Królewski na Wawelu',
    zone: 'Collina del Wawel',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Fulcro monumentale del Centro Storico di Cracovia iscritto nel 1978.',
    },
    lat: 50.0540,
    lon: 19.9354,
    imageKey: 'krakow-wawel',
    imageCaption: 'La collina fortificata del Castello Reale del Wawel e i bastioni sulla Vistola.',
    galleryNotes: [
      { title: 'Cortile delle Logge Rinascimentali', detail: 'Tre ordini di logge su colonne snelle progettate da Francesco Fiorentino e Bartolomeo Berrecci tra il 1507 e il 1536.' },
      { title: 'Arazzi di Sigismondo Augusto', detail: 'Straordinario ciclo di arazzi fiamminghi tessuti a Bruxelles metà Cinquecento con scene bibliche, animali esotici e stemmi reali.' }
    ],
    description: {
      presentation:
        'Eretto sullo sperone calcareo che domina l’ansa della Vistola, il Castello Reale del Wawel fu per cinquecento anni la residenza dei sovrani polacchi e il simbolo visibile della sovranità dello Stato. Oggi ospita uno dei musei più importanti d’Europa centrale, articolato in più percorsi indipendenti.',
      historicalContext:
        'Già fortificato in età preromanica e romanica dai primi Piast (testimoniati dai resti della Rotonda dei Santi Felice e Adautto del X-XI secolo), il castello gotico di Casimiro il Grande fu devastato da un incendio nel 1499. Re Sigismondo I il Vecchio affidò la ricostruzione agli architetti toscani Francesco Fiorentino e Bartolomeo Berrecci, trasformandolo nella prima grande reggia rinascimentale oltre le Alpi. Dopo lo spostamento della capitale a Varsavia e l’occupazione austriaca ottocentesca (che ne fece una caserma), la collina fu riscattata e restaurata nel primo Novecento tramite sottoscrizione nazionale.',
      artAndArchitecture:
        'Il cuore architettonico del castello è l’ampio cortile porticato a tre ordini di logge, dove i capitelli classici convivono con gli altissimi tetti spioventi di tradizione nordica e le pitture murarie del fregio superiore. Negli Appartamenti Reali Privati e nelle Sale di Rappresentanza al secondo piano spiccano la Sala dei Deputati (con le celebri teste lignee scolpite nei cassettoni da Sebastian Tauerbach) e la collezione monumentale degli arazzi fiamminghi di re Sigismondo II Augusto.',
      visitExperience:
        'La passeggiata attraverso i cortili esterni e lungo i bastioni affacciati sulla Vistola è libera e permette di apprezzare le diverse epoche difensive. Per gli interni occorre scegliere tra i vari percorsi (Sale di Rappresentanza, Appartamenti Privati, Tesoro della Corona e Armeria, Arte Orientale, Wawel Perduto e Grotta del Drago). L’Armeria conserva l’unica spada d’incoronazione superstite, la Szczerbiec del XIII-XIV secolo.'
    },
    practical: {
      recommendedTime: '2,5–4 ore per i cortili e almeno due percorsi interni',
      locationAndAccess: 'Collina del Wawel, 10 minuti a piedi a sud del Rynek percorrendo Ulica Grodzka o Ulica Kanonicza.',
      publicTransport: 'Fermate tram Wawel o Stradom lungo i viali perimetrali.',
      openingHoursNote: 'La collina apre dalla mattina fino al tramonto; i singoli padiglioni museali hanno fasce orarie differenziate e chiusura parziale il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso alla collina e ai cortili è gratuito; ogni sezione espositiva del Castello richiede un biglietto dedicato con orario d’ingresso contingentato. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://wawel.krakow.pl',
      accessibility: 'Il percorso in salita verso la collina è pavimentato ma in pendenza; alcuni padiglioni interni sono attrezzati con ascensori, mentre torri e Grotta del Drago presentano scale ripide.',
      tips: 'Acquistare con anticipo i biglietti per le Sale di Rappresentanza e il Tesoro della Corona; il numero giornaliero di ingressi è limitato anche nei mesi primaverili e autunnali.',
      limitations: 'Zaini voluminosi vanno depositati obbligatoriamente al guardaroba prima di accedere alle sale degli arazzi.'
    },
    nearbyPlaceIds: ['krk-cattedrale-wawel', 'krk-rynek-glowny', 'krk-kazimierz-sinagoga']
  },
  {
    id: 'krk-cattedrale-wawel',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Cattedrale Reale di San Stanislao e San Venceslao (Wawel)',
    namePl: 'Bazylika Archikatedralna na Wawelu',
    zone: 'Collina del Wawel',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Parte del Centro Storico di Cracovia UNESCO.',
    },
    lat: 50.0546,
    lon: 19.9355,
    description: {
      presentation:
        'Santuario nazionale della Polonia per quasi un millennio, la Cattedrale del Wawel fu il luogo delle incoronazioni reali dal 1320 al 1734 e custodisce nelle sue navate e cripte le tombe dei sovrani polacchi, dei vescovi di Cracovia e dei maggiori poeti ed eroi nazionali.',
      historicalContext:
        'L’edificio attuale, consacrato nel 1364 sotto Casimiro il Grande, è la terza cattedrale sorta sullo stesso sito dopo le due chiese romaniche dell’XI e XII secolo (di cui resta la suggestiva Cripta di San Leonardo). Al centro della navata sorge la confessione seicentesca con le spoglie di San Stanislao, vescovo di Cracovia martirizzato nel 1079 per ordine di re Boleslao II.',
      artAndArchitecture:
        'Attorno al corpo gotico in pietra calcarea e mattoni si innestano diciotto cappelle di epoche diverse che compongono un vero manuale dell’architettura europea in miniatura. Spicca su tutte la Cappella di Sigismondo (Kaplica Zygmuntowska), capolavoro assoluto del Rinascimento italiano fuori d’Italia progettato tra il 1519 e il 1533 dal fiorentino Bartolomeo Berrecci, sormontato da una cupola a squame dorate.',
      visitExperience:
        'All’interno della cattedrale (dove è richiesto il silenzio e non è permesso fotografare nelle zone sacre) si visitano la navata centrale con i monumentali sarcofagi gotici in marmo rosso di Ladislao I, Casimiro il Grande e Ladislao Jagellone, le tombe reali sotterranee nella Cripta di San Leonardo e la salita nella Torre Campanaria per ammirare l’enorme Campana di Sigismondo fusa nel 1520.'
    },
    practical: {
      recommendedTime: '1,5 ore',
      locationAndAccess: 'Sul lato settentrionale della piazza centrale della Collina del Wawel.',
      publicTransport: 'Fermate tram Wawel o Stradom.',
      openingHoursNote: 'Aperta per la visita turistica dal lunedì al sabato e la domenica pomeriggio dopo le funzioni liturgiche; chiusa durante le solennità principali. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso alla navata centrale è libero per la preghiera; la visita completa comprensiva di Tombe Reali, Campana di Sigismondo e Museo della Cattedrale richiede il biglietto acquistabile di fronte al sagrato. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://katedra-wawelska.pl',
      accessibility: 'La navata è accessibile tramite rampa, ma le Cripte Reali e soprattutto la Torre di Sigismondo comportano strette scale medievali in legno e pietra.',
      tips: 'È richiesto un abbigliamento rispettoso adatto a un luogo di culto attivo; per la Campana di Sigismondo seguire l’ingresso dedicato dalla sacrestia.'
    },
    nearbyPlaceIds: ['krk-castello-wawel', 'krk-rynek-glowny', 'krk-kazimierz-sinagoga']
  },
  {
    id: 'krk-kazimierz-sinagoga',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Kazimierz e Sinagoga Vecchia (Stara Synagoga)',
    namePl: 'Kazimierz / Stara Synagoga',
    zone: 'Kazimierz — Quartiere Ebraico',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'religioso', 'artistico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Compreso nel perimetro originario del Centro Storico di Cracovia UNESCO.',
    },
    lat: 50.0513,
    lon: 19.9475,
    description: {
      presentation:
        'Fondata nel 1335 da Casimiro il Grande come città autonoma separata da Cracovia da un braccio oggi interrato della Vistola, Kazimierz conserva una doppia eredità unica: quella cristiana delle imponenti chiese gotiche del Corpus Domini e di Santa Caterina e quella ebraica centrata attorno a Ulica Szeroka e alle sue sette sinagoghe storiche.',
      historicalContext:
        'Nel 1495 gli ebrei di Cracovia furono trasferiti nella parte nord-orientale di Kazimierz, dove crearono l’"Oppidum Judaeorum", una comunità autonoma vivace e colta guidata nel XVI secolo dal celebre rabbino e filosofo Moses Isserles (Rema). Svuotato drammaticamente nel marzo 1941 con la deportazione nel ghetto di Podgórze e poi ad Auschwitz e Bełżec, il quartiere visse decenni di abbandono prima di rinascere come polo culturale e della memoria a partire dagli anni Novanta.',
      artAndArchitecture:
        'Su Ulica Szeroka, antica piazza principale della città ebraica, sorge la Sinagoga Vecchia (Stara Synagoga), costruita tra fine XV e metà XVI secolo e ristrutturata dopo un incendio dal fiorentino Matteo Gucci: è la più antica sinagoga conservata in Polonia, caratterizzata da un’aula a due navate su snelle colonne toscane e da un coronamento ad attico fortificato. A pochi passi sorgono la piccola Sinagoga Rema con l’annesso cimitero rinascimentale del XVI secolo, la Sinagoga Tempel riccamente decorata di vetrate e la Sinagoga Isacco.',
      visitExperience:
        'Visitare Kazimierz significa alternare l’ingresso raccolto nella Sinagoga Vecchia (oggi sede della sezione di storia e cultura ebraica del Museo di Cracovia) e nel cimitero antico di Rema alla scoperta delle strade circostanti — Ulica Józefa, Plac Nowy con la caratteristica rotonda dell’Okrąglak, e le chiese cattoliche del Corpus Domini e di Skałka.'
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Circa 15 minuti a piedi a sud del Wawel o 20 minuti dal Rynek lungo Ulica Starowiślna o Stradomska.',
      publicTransport: 'Linee tram lungo Ulica Starowiślna (fermata Miodowa) o Ulica Krakowska (fermata Plac Wolnica).',
      openingHoursNote: 'Il quartiere è sempre accessibile; sinagoghe e musei osservano chiusura durante lo Shabbat (sabato) e le festività ebraiche, mentre la Sinagoga Vecchia chiude normalmente il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’accesso a Ulica Szeroka e alle piazze è libero; la Sinagoga Vecchia, la Sinagoga Rema e le altre sinagoghe storiche prevedono biglietti distinti. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeumkrakowa.pl',
      accessibility: 'Vie quasi interamente pianeggianti; alcune sinagoghe hanno gradini all’ingresso (la Sinagoga Vecchia è ribassata rispetto al piano stradale con scala d’accesso).',
      tips: 'Gli uomini che entrano nella Sinagoga Rema e nel relativo cimitero devono indossare il copricapo (kippah spesso disponibile all’ingresso).'
    },
    nearbyPlaceIds: ['krk-fabbrica-schindler', 'krk-castello-wawel', 'krk-rynek-glowny']
  },
  {
    id: 'krk-fabbrica-schindler',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Fabbrica di Oskar Schindler e Quartiere di Podgórze',
    namePl: 'Fabryka Emalia Oskara Schindlera',
    zone: 'Podgórze e Memoria',
    type: 'museo',
    stars: 2,
    categories: ['storico'],
    lat: 50.0475,
    lon: 19.9617,
    description: {
      presentation:
        'Ospitata negli edifici amministrativi dell’ex fabbrica di articoli smaltati "Emalia" a Zabłocie, la sede museale "Cracovia sotto l’occupazione nazista 1939–1945" documenta con rigore storico la vita quotidiana, la persecuzione e la resistenza nella città durante la Seconda guerra mondiale, includendo la storia di Oskar Schindler e dei lavoratori salvati.',
      historicalContext:
        'Nel marzo 1941 le autorità tedesche istituirono nel vicino quartiere di Podgórze il ghetto di Cracovia, chiuso e circondato da muri a forma di lapidi ebraiche, liquidato definitivamente nel marzo 1943 con la deportazione verso Płaszów e Auschwitz. L’imprenditore tedesco Oskar Schindler, subentrato nella fabbrica di Ulica Lipowa, impiegò oltre mille lavoratori ebrei nella propria lista, riuscendo infine nel 1944 a trasferirli e salvarli a Brünnlitz in Moravia.',
      artAndArchitecture:
        'Più che sul singolo episodio biografico, l’allestimento permanente curato dal Museo di Cracovia utilizza un approccio scenografico immersivo attraverso ambienti ricostruiti — stazioni ferroviarie, sale cinematografiche, uffici del ghetto, abitazioni d’epoca e l’ufficio originale di Schindler con la bacheca delle pentole smaltate — sostenuto da documenti autentici e testimonianze filmate.',
      visitExperience:
        'La visita va completata a piedi nel vicino nucleo storico di Podgórze attraversando Plac Bohaterów Getta (Piazza degli Eroi del Ghetto), con il toccante memoriale delle sedie vuote in bronzo, la Farmacia sotto l’Aquila (Apteka pod Orłem) gestita dal farmacista polacco Tadeusz Pankiewicz e i due tratti superstiti del muro del ghetto in Ulica Lwowska.'
    },
    practical: {
      recommendedTime: '2 ore per il museo + 1 ora per Plac Bohaterów Getta e Farmacia sotto l’Aquila',
      locationAndAccess: 'Ulica Lipowa 4, sulla riva destra della Vistola nel distretto di Zabłocie-Podgórze.',
      publicTransport: 'Fermata tram Plac Bohaterów Getta o Zabłocie, oppure treno urbano fino a Kraków Zabłocie.',
      openingHoursNote: 'Aperta tutti i giorni tranne il primo lunedì del mese (con orari ridotti il lunedì ordinario). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto con ingresso a fascia oraria rigorosamente contingentato; prenotazione online fortemente raccomandata con settimane di anticipo in alta stagione. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeumkrakowa.pl',
      accessibility: 'Museo completamente accessibile tramite ascensori e rampe; è prevista anche una versione tattile per ipovedenti.',
      tips: 'Non presentarsi senza prenotazione nei periodi di maggiore afflusso turistico, poiché i biglietti giornalieri in cassa si esauriscono spesso già nelle prime ore del mattino.'
    },
    nearbyPlaceIds: ['krk-kazimierz-sinagoga', 'krk-nowa-huta', 'auschwitz-memoriale']
  },
  {
    id: 'krk-nowa-huta',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Nowa Huta — La Città Ideale Socialista e l’Arca del Signore',
    namePl: 'Nowa Huta / Arka Pana',
    zone: 'Podgórze e Nowa Huta',
    type: 'quartiere',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 50.0723,
    lon: 20.0376,
    description: {
      presentation:
        'Progettata nel 1949 alle porte orientali di Cracovia come città operaia modello attorno alla grande acciaieria dedicata a Lenin, Nowa Huta rappresenta uno degli esempi più completi al mondo di urbanistica e architettura del Realismo Socialista, paradossalmente trasformata poi in uno dei bastioni operai di Solidarność.',
      historicalContext:
        'Il regime comunista del dopoguerra intendeva bilanciare l’anima conservatrice, cattolica e borghese dell’antica Cracovia creando una città proletaria "senza Dio" e senza chiese. I nuovi abitanti, in gran parte contadini provenienti dai villaggi della Piccola Polonia, intrapresero tuttavia una lunga battaglia civile — iniziata con la difesa della Croce di Nowa Huta nel 1960 — ottenendo infine il permesso per costruire una grande chiesa moderna.',
      artAndArchitecture:
        'Il disegno urbano attorno a Plac Centralny ricalca in realtà principi classici e rinascimentali: ampi viali radiali alberati, grandi corti residenziali luminose con portici monumentali su modello dell’architettura rinascimentale polacca ("attici" del Palazzo del Centro Amministrativo dell’Acciaieria). Poco distante sorge la Chiesa della Madre di Dio Regina della Polonia (Arka Pana), capolavoro di Wojciech Pietrzyk (1967–1977) a forma di arca ricoperta di due milioni di ciottoli fluviali.',
      visitExperience:
        'L’esplorazione inizia da Plac Centralny e Aleja Róż, prosegue al Museo di Nowa Huta nell’ex cinema Światowid (con i rifugi antiatomici sottostanti della Guerra Fredda) e culmina all’interno dell’Arka Pana e davanti alle palazzine amministrative dell’ex Acciaieria Sendzimir.'
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Circa 8 km a est del centro storico di Cracovia (Plac Centralny im. Ronalda Reagana).',
      publicTransport: 'Numerose linee di tram dirette dal centro di Cracovia (Teatr Słowackiego / Rondo Mogilskie) fino a Plac Centralny in circa 25 minuti.',
      openingHoursNote: 'Quartiere sempre accessibile; il Museo di Nowa Huta (Rifugi sotterranei) ha orari museali e chiusura settimanale variabile; Arka Pana è visitabile negli orari di apertura parrocchiale evitando le Messe. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Visita urbana libera; ingresso a pagamento per il Museo di Nowa Huta e le visite guidate ai rifugi antiatomici. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeumkrakowa.pl',
      accessibility: 'Viali pianeggianti e comodi; l’accesso ai rifugi sotterranei prevede scale senza ascensore.',
      tips: 'Abbinare la passeggiata architettonica a Plac Centralny con una sosta nei storici bar mleczny (latterie popolari) della zona rimasti attivi.'
    },
    nearbyPlaceIds: ['krk-fabbrica-schindler', 'krk-rynek-glowny', 'wieliczka-miniera']
  },
  {
    id: 'wieliczka-miniera',
    cityId: 'wieliczka',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Miniera Reale di Sale di Wieliczka',
    namePl: 'Kopalnia Soli w Wieliczce',
    zone: 'Complesso delle Saline Reali',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico', 'religioso'],
    unesco: {
      officialName: 'Miniere reali di sale di Wieliczka e Bochnia',
      year: 1978,
      criterion: 'Criterio (iv) — tra i primi siti iscritti al Patrimonio UNESCO nel 1978, ampliato nel 2013 con Bochnia e il Castello delle Saline.',
    },
    lat: 49.9835,
    lon: 20.0558,
    galleryNotes: [
      { title: 'Cappella di Santa Kinga', detail: 'Vasta chiesa sotterranea a 101 metri di profondità con rilievi biblici, altari e lampadari di cristalli di sale.' },
      { title: 'Camere lignee di sostegno (Kaszt)', detail: 'Ingegneria mineraria storica in tronchi di legno e ruote idrauliche da argano.' }
    ],
    description: {
      presentation:
        'Scavata ininterrottamente dal XIII secolo fino al 1996, la Miniera di Sale di Wieliczka forma una vera città sotterranea di nove livelli spinti fino a 327 metri sotto terra, celebre per le gigantesche camere di estrazione, i laghi salmastri e le cappelle scolpite dagli stessi minatori direttamente nel salgemma grigio-cristallino.',
      historicalContext:
        'Le saline di Wieliczka e della vicina Bochnia costituirono per secoli l’impresa industriale più redditizia del Regno di Polonia, regolata nel 1368 dallo Statuto di Casimiro il Grande. Già dal XV secolo personalità illustri — da Copernico a Goethe fino a Chopin — scesero nei pozzi per ammirare questa meraviglia sotterranea.',
      artAndArchitecture:
        'Lungo il Percorso Turistico (circa 3,5 km tra 64 e 135 metri di profondità) si attraversano oltre venti camere storiche puntellate da ingegnose incastellature di legno. Capolavoro assoluto è la Cappella di Santa Kinga (Kaplica św. Kingi), lunga 54 metri e alta 12, interamente scavata e scolpita tra il 1896 e il 1963 da tre minatori-artisti autodidatti (Józef Markowski, Tomasz Markowski e Antoni Wyrodek), inclusa una celebre riproduzione a bassorilievo dell’Ultima Cena di Leonardo.',
      visitExperience:
        'La discesa inizia dal Pozzo Daniłowicz scendendo 380 gradini in legno lungo una scala a chiocciola, per poi risalire alla fine con un rapido ascensore minerario. Oltre al Percorso Turistico classico, per chi cerca un’esperienza più tecnica esiste il Percorso dei Minatori (Trasa Górnicza) con caschetto e lampada frontale dal Pozzo Regis.'
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Ulica Daniłowicza 10, Wieliczka (13 km a sud-est del centro di Cracovia).',
      publicTransport: 'Treno suburbano SKA1 dalla stazione Kraków Główny fino a Wieliczka Rynek-Kopalnia (circa 25 minuti) oppure autobus urbano linea 304.',
      openingHoursNote: 'Aperta tutto l’anno con visite guidate obbligatorie a orari fissi per lingua (disponibili turni in italiano su calendario stagionale o audioguida). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso obbligatorio con fascia oraria; prenotazione online raccomandata specialmente per i gruppi in lingua italiana. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.kopalnia.pl',
      accessibility: 'Il percorso turistico classico comporta circa 800 gradini in totale (soprattutto in discesa); esiste un percorso parziale accessibile in sedia a rotelle su prenotazione tramite ascensore dedicato.',
      tips: 'Nel sottosuolo la temperatura è costante intorno ai 17–18 °C durante tutto l’anno: portare sempre uno strato caldo e scarpe chiuse comode anche in piena estate.'
    },
    nearbyPlaceIds: ['krk-rynek-glowny', 'krk-nowa-huta', 'ojcow-parco-nazionale']
  },
  {
    id: 'auschwitz-memoriale',
    cityId: 'oswiecim',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Memoriale e Museo di Auschwitz-Birkenau',
    namePl: 'Miejsce Pamięci i Muzeum Auschwitz-Birkenau',
    zone: 'Memoriale e Museo',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    unesco: {
      officialName: 'Auschwitz Birkenau — Campo di concentramento e di sterminio nazista tedesco (1940-1945)',
      year: 1979,
      criterion: 'Criterio (vi) — testimonianza universale e tangibile della Shoah e dei crimini nazisti.',
    },
    lat: 50.0274,
    lon: 19.2020,
    description: {
      presentation:
        'Istituito dal governo polacco nel 1947 sui terreni stessi dei due principali complessi dell’universo concentrazionario nazista — Auschwitz I e Auschwitz II-Birkenau — il Memoriale costituisce il luogo simbolo mondiale della memoria della Shoah e delle vittime del nazionalsocialismo.',
      historicalContext:
        'Aperto nel giugno 1940 nei locali di una caserma polacca per i prigionieri politici polacchi, il campo fu rapidamente ampliato dopo il 1941 fino a diventare il maggiore centro di sterminio dell’Europa occupata. Almeno 1,1 milioni di persone vi furono uccise fino alla liberazione del 27 gennaio 1945: circa un milione erano ebrei provenienti da tutta Europa (inclusi convogli dall’Italia, come quello su cui viaggiava Primo Levi), accanto a decine di migliaia di polacchi, rom e sinti, prigionieri di guerra sovietici e appartenenti ad altre nazionalità.',
      artAndArchitecture:
        'Il sito conserva la materialità cruda e autentica dei due campi: ad Auschwitz I il cancello con la scritta "Arbeit macht frei", i blocchi in mattoni rossi adibiti a mostre documentarie nazionali (compreso il Blocco 21 dedicato ai deportati dall’Italia), il Muro della Morte e il Crematorio I. A tre chilometri di distanza, Birkenau si dispiega su un’area sterminata di circa 170 ettari con il celebre edificio d’ingresso sulla ferrovia ("Porta della Morte"), le baracche in legno e mattoni e le rovine dei grandi crematori II-V dinamitati dalle SS nel gennaio 1945.',
      visitExperience:
        'La visita richiede preparazione interiore, rispetto assoluto e tempo adeguato per comprendere l’immensa estensione di Birkenau dopo i padiglioni documentari di Auschwitz I. Un servizio navetta gratuito collega regolarmente i due settori.'
    },
    practical: {
      recommendedTime: '3,5–4 ore (visita standard ai due campi)',
      locationAndAccess: 'Ulica Więźniów Oświęcimia 55, Oświęcim (circa 65 km a ovest di Cracovia).',
      publicTransport: 'Treni regionali da Kraków Główny alla stazione Oświęcim (circa 60–90 minuti) seguiti da autobus locale o 20 minuti a piedi; numerosi collegamenti diretti in autobus dal terminal MDA di Cracovia.',
      openingHoursNote: 'Aperto quasi tutti i giorni dell’anno (chiuso 1° gennaio, 25 dicembre e Domenica di Pasqua), con orario di chiusura variabile in base alle ore di luce diurne. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso al sito è gratuito con carta d’ingresso nominativa obbligatoria; nelle ore centrali della giornata l’accesso avviene esclusivamente con visita guidata a pagamento (inclusa opzione in italiano), prenotabile con largo anticipo. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.auschwitz.org',
      accessibility: 'Il percorso ad Auschwitz I comprende interni con scale; Birkenau ha vasti terreni pianeggianti ma con fondo in ghiaia e pavimentazione irregolare.',
      tips: 'Prenotare la carta d’ingresso nominativa sul portale ufficiale con settimane o mesi di anticipo e portare con sé un documento d’identità valido, controllato all’entrata.',
      limitations: 'Non sono ammessi bagagli superiori a 30x20x10 cm; la visita è sconsigliata ai minori di 14 anni.'
    },
    nearbyPlaceIds: ['krk-fabbrica-schindler', 'katowice-strefa-kultury', 'pszczyna-castello']
  },
  {
    id: 'ojcow-parco-nazionale',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Parco Nazionale di Ojców e Castello di Pieskowa Skała',
    namePl: 'Ojcowski Park Narodowy / Pieskowa Skała',
    zone: 'Dintorni di Cracovia (Giura)',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale', 'storico'],
    lat: 50.2122,
    lon: 19.8286,
    description: {
      presentation:
        'Pur essendo il più piccolo parco nazionale della Polonia (circa 21,5 km²), il Parco Nazionale di Ojców racchiude uno dei paesaggi carsici più scenografici del Paese lungo la valle incisa del torrente Prądnik, tra guglie calcaree bianche, centinaia di grotte e due castelli del Sentiero dei Nidi d’Aquila.',
      historicalContext:
        'Abitata fin dal Paleolitico come dimostrano i reperti neandertaliani della Grotta Ciemna, la valle fu fortificata nel XIV secolo da Casimiro il Grande lungo il confine con la Slesia boema. Nel XIX secolo divenne una rinomata valle climatica e luogo di rifugio dei patrioti durante la Rivolta di Gennaio del 1863.',
      artAndArchitecture:
        'L’architettura civile e difensiva dialoga strettamente con la geologia: le rovine del castello di Ojców dominano il fondovalle accanto alla singolare "Cappella sull’Acqua" (1901) costruita su pilastri sopra il fiume per aggirare un decreto zarista che vietava di edificare chiese su terra di Ojców. A nord, il Castello di Pieskowa Skała rappresenta un gioiello del Rinascimento polacco, affiancato dal celebre monolite calcareo della Clava di Ercole (Maczuga Herkulesa).',
      visitExperience:
        'Un comodo percorso asfaltato pianeggiante attraversa il fondovalle passando accanto alla Porta di Cracovia (Brama Krakowska, arco naturale di roccia) e sale alla Grotta Łokietka, legata alla tradizione sul rifugio del re Ladislao il Breve. Il parco ospita numerose specie di pipistrelli e una flora varia tra faggete e prati xerotermici.'
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giornata intera',
      locationAndAccess: 'Circa 24 km a nord-ovest di Cracovia lungo la strada verso Olkusz (Skała / Ojców / Sułoszowa).',
      publicTransport: 'Autobus regionali o linea suburbana MPK Cracovia verso Ojców/Skała (frequenze ridotte nei festivi).',
      openingHoursNote: 'Sentieri esterni sempre aperti dall’alba al tramonto; le grotte (Łokietka e Ciemna) e gli interni di Pieskowa Skała sono aperti dalla primavera all’autunno e chiusi in inverno per proteggere il letargo dei pipistrelli. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso ai sentieri del parco è libero; si pagano i parcheggi periferici, il Museo di Pieskowa Skała e l’accesso guidato alle grotte. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.opn.gov.pl',
      accessibility: 'Il fondovalle lungo il torrente Prądnik è pianeggiante e adatto a passeggini e sedie a rotelle; i sentieri verso le grotte presentano salite e gradini.',
      tips: 'Evitare se possibile le domeniche soleggiate centrali tra maggio e settembre; la mattina presto nei giorni feriali la valle è silenziosa e ideale per l’osservazione naturalistica.'
    },
    nearbyPlaceIds: ['krk-rynek-glowny', 'wieliczka-miniera']
  },
  {
    id: 'tatra-morskie-oko',
    cityId: 'zakopane',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Parco Nazionale dei Tatra e Lago Morskie Oko',
    namePl: 'Tatrzański Park Narodowy i Morskie Oko',
    zone: 'Parco Nazionale dei Tatra',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    lat: 49.2014,
    lon: 20.0706,
    imageKey: 'tatra-morskie-oko',
    imageCaption: 'Il lago glaciale Morskie Oko incorniciato dalle pareti dei Monti Tatra Alti.',
    galleryNotes: [
      { title: 'Alti Tatra (Tatry Wysokie)', detail: 'Massiccio granitico glaciale con circhi, cascate e laghi alpini fino a 2.499 m (Rysy).' },
      { title: 'Tatra Occidentali (Tatry Zachodnie)', detail: 'Valli calcaree di Kościeliska e Chochołowska celebri per le grotte e la fioritura primaverile dei crochi.' }
    ],
    description: {
      presentation:
        'Unico massiccio di autentica alta montagna alpina dei Carpazi in territorio polacco, il Parco Nazionale dei Tatra (Tatrzański Park Narodowy) tutela oltre 211 km² di vette granitiche e creste calcaree, habitat di camosci dei Tatra, marmotte, aquile reali e orsi bruni.',
      historicalContext:
        'Esplorati scientificamente a partire dalla fine del Settecento (Stanisław Staszic) e tutelati dal 1954 con l’istituzione del parco nazionale (dal 1992 Riserva della Biosfera UNESCO insieme alla parte slovacca), i Tatra hanno svolto un ruolo fondamentale nella cultura polacca otto-novecentesca come simbolo di libertà e paesaggio romantico.',
      artAndArchitecture:
        'Nel cuore degli Alti Tatra, a 1.395 metri di quota, si apre il circo glaciale di Morskie Oko ("Occhio del Mare"), il più grande lago della catena montuosa, circondato da pareti vertiginose alte oltre mille metri (Mięguszowieckie Szczyty e Rysy) e servito dallo storico rifugio alpino in legno del 1908.',
      visitExperience:
        'La salita a Morskie Oko avviene lungo una strada forestale asfaltata chiusa al traffico privato da Palenica Białczańska (circa 8,5 km di cammino in dolce pendenza), mentre gli escursionisti esperti possono raggiungere la Valle dei Cinque Laghi (Dolina Pięciu Stawów Polskich) o la vetta dello Świnica e di Kasprowy Wierch (raggiungibile anche in funivia da Kuźnice). In alternativa più dolce, la Valle Kościeliska offre scorci alpini e grotte lungo torrenti limpidi.'
    },
    practical: {
      recommendedTime: '1 giornata intera per Morskie Oko o una grande valle; 3–4 giorni per escursioni in quota',
      locationAndAccess: 'Accesso principale da Zakopane (Kuźnice, Kiry, Palenica Białczańska), circa 110 km a sud di Cracovia.',
      publicTransport: 'Autobus frequenti da Cracovia (MDA) a Zakopane; minibus locali regolari collegano la stazione di Zakopane ai principali imbocchi dei sentieri.',
      openingHoursNote: 'Il parco è aperto tutto l’anno (dal 1° marzo al 30 novembre è vietato transitare sui sentieri dal crepuscolo all’alba per tutelare la fauna; alcuni sentieri d’alta quota in Slovacchia o di collegamento possono avere chiusure stagionali). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Ingresso al Parco Nazionale a pagamento per ogni giornata di accesso; per Palenica Białczańska (Morskie Oko) il parcheggio auto va obbligatoriamente prenotato online in anticipo. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://tpn.pl',
      accessibility: 'La strada fino a Morskie Oko (8,5 km asfaltati con pendenza moderata) e la parte iniziale di Dolina Chochołowska sono percorribili anche con passeggini e sedie a rotelle assistite.',
      tips: 'Consultare sempre il bollettino meteorologico e valanghe del TOPR prima di salire in cresta: i temporali estivi pomeridiani sui Tatra sono rapidi e intensi.',
      limitations: 'È severamente vietato uscire dai sentieri segnalati, accendere fuochi, introdurre cani (salvo brevi tratti nella Valle Chochołowska) o utilizzare droni.'
    },
    nearbyPlaceIds: ['zakopane-stile-legno', 'malopolska-chiese-legno', 'krk-castello-wawel']
  },
  {
    id: 'zakopane-stile-legno',
    cityId: 'zakopane',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Architettura in legno di Zakopane (Villa Koliba e Jaszczurówka)',
    namePl: 'Styl Zakopiański — Willa Koliba i Kaplica na Jaszczurówce',
    zone: 'Zakopane e Via Krupówki',
    type: 'monumento',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 49.2940,
    lon: 19.9395,
    description: {
      presentation:
        'A cavallo tra Ottocento e Novecento, Zakopane fu il laboratorio di uno stile architettonico nazionale unico in Europa, lo "Stile di Zakopane", codificato dall’architetto e pittore Stanisław Witkiewicz per elevare le tecniche costruttive dei montanari Górale a linguaggio colto.',
      historicalContext:
        'Nell’epoca delle spartizioni, mentre la Polonia non esisteva sulle carte geografiche, artisti e intellettuali di Cracovia e Varsavia individuarono nelle tradizioni intatte dei Tatra l’espressione più genuina della cultura polacca. Nel 1892–1893 Witkiewicz realizzò Villa Koliba per il collezionista Zygmunt Gnatowski.',
      artAndArchitecture:
        'Le costruzioni dello Stile di Zakopane poggiano su alti basamenti in pietra granitica di fiume e impiegano tronchi di larice incastrati a coda di rondine senza chiodi metallici, sormontati da ripidi tetti in scandole di legno con lucernari e balconi traforati da motivi solari e floreali (carlina alpina, gigli). Tra gli esempi più puri figurano Villa Koliba (oggi Museo dello Stile di Zakopane), Villa Pod Jedlami e la cappella lignea di Jaszczurówka del 1904–1907.',
      visitExperience:
        'La visita di Villa Koliba su Ulica Kościeliska — la via più antica e autentica di Zakopane, ancora fiancheggiata da antiche baite ottocentesche e dal suggestivo Cimitero Storico Pęksowy Brzyzek con sculture lignee — si completa con la tappa alla Cappella del Sacro Cuore di Gesù a Jaszczurówka, immersa tra gli abeti sulla strada verso Morskie Oko.'
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Ulica Kościeliska 18 (Villa Koliba) e Jaszczurówka sulla strada per Łysa Polana.',
      publicTransport: 'Raggiungibile a piedi dal centro di Zakopane (15 min per Villa Koliba) o con minibus locali per Jaszczurówka.',
      openingHoursNote: 'Villa Koliba segue gli orari del Museo dei Tatra (chiusura settimanale solitamente lunedì e martedì); Jaszczurówka è accessibile in orario diurno evitando le celebrazioni. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso per il Museo di Villa Koliba; ingresso libero per la Cappella di Jaszczurówka e la passeggiata su Ulica Kościeliska. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeumtatrzanskie.pl',
      accessibility: 'Il piano terra di Villa Koliba ha alcuni gradini di accesso tipici delle case su basamento in pietra.',
      tips: 'Non fermarsi alla sola arteria commerciale di Krupówki: Ulica Kościeliska e il piccolo cimitero di Pęksowy Brzyzek racchiudono l’anima autentica della vecchia Zakopane.'
    },
    nearbyPlaceIds: ['tatra-morskie-oko', 'malopolska-chiese-legno']
  },
  {
    id: 'malopolska-chiese-legno',
    cityId: 'tarnow',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Chiese gotiche in legno della Piccola Polonia meridionale',
    namePl: 'Drewniane kościoły południowej Małopolski',
    zone: 'Dintorni di Tarnów e Arco Carpatico',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    unesco: {
      officialName: 'Chiese in legno della Piccola Polonia meridionale',
      year: 2003,
      criterion: 'Criterio (iii)(iv) — eccezionali esempi medievali di architettura sacra a tronchi incastrati.',
    },
    lat: 49.7016,
    lon: 20.6928,
    description: {
      presentation:
        'Disseminate tra le valli precarpatiche e il Podhale (Binarowa, Blizne, Dębno, Haczów, Lipnica Murowana e Sękowa), queste sei chiese cattoliche costruite tra il XIV e il XVI secolo rappresentano i più antichi e preziosi esempi conservati di architettura gotica europea in legno.',
      historicalContext:
        'Edificate dalle comunità rurali e da nobili committenti locali mediante la tecnica orizzontale a incastro di tronchi di abete o larice (zrąb) secondo i modelli dell’architettura gotica in pietra, queste chiese sopravvissero miracolosamente a guerre, incendi e trasformazioni barocche.',
      artAndArchitecture:
        'All’esterno colpiscono le altissime coperture a falde ripide rivestite di scandole di legno e circondate da porticati perimetrali bassi (soboty) destinati a proteggere le pareti dalle intemperie e a riparare i pellegrini. All’interno, le pareti lignee conservano cicli pittorici a tempera di straordinaria freschezza: celebre è la policromia quattrocentesca di Dębno Podhalańskie realizzata con oltre trenta stampi geometrici e vegetali di colori naturali, oltre alla chiesa di Haczów (XV sec.) tra le più grandi chiese lignee gotiche d’Europa.',
      visitExperience:
        'Poiché queste chiese sono disperse in piccoli villaggi rurali tra Cracovia, Zakopane, Tarnów e Sanok, la visita richiede un percorso itinerante in auto lungo il "Sentiero dell’Architettura Lignea" (Szlak Architektury Drewnianej), premiato da un’atmosfera silenziosa e intatta.'
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giornata intera per 2–3 chiese',
      locationAndAccess: 'Villaggi di Dębno Podhalańskie (vicino Nowy Targ), Lipnica Murowana (a sud di Bochnia), Binarowa e Sękowa (vicino Gorlice), Blizne e Haczów (in Precarpazia).',
      publicTransport: 'Collegamenti autobus rurali poco frequenti; l’auto propria è fortemente consigliata per combinare più siti.',
      openingHoursNote: 'Apertura stagionale regolare da maggio a settembre nei giorni feriali e sabato; negli altri mesi o giorni è spesso necessario contattare il custode/parrocchia locale il cui recapito è affisso all’ingresso. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso è generalmente gratuito o a offerta libera volontaria. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.drewniana.malopolska.pl',
      accessibility: 'Ingressi quasi sempre a piano terra con basse soglie in legno.',
      tips: 'A Dębno Podhalańskie provare il suono del celebre xilofono liturgico medievale suonato su assicelle di legno se disponibile durante l’illustrazione del custode.'
    },
    nearbyPlaceIds: ['zakopane-stile-legno', 'kalwaria-zebrzydowska', 'wieliczka-miniera']
  },
  {
    id: 'kalwaria-zebrzydowska',
    cityId: 'tarnow',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Santuario e Parco Paesaggistico di Kalwaria Zebrzydowska',
    namePl: 'Sanktuarium Pasyjno-Maryjne w Kalwarii Zebrzydowskiej',
    zone: 'Dintorni occidentali di Cracovia',
    type: 'santuario',
    stars: 1,
    categories: ['religioso', 'artistico', 'ambientale'],
    unesco: {
      officialName: 'Kalwaria Zebrzydowska: complesso architettonico e paesaggistico manierista e parco di pellegrinaggio',
      year: 1999,
      criterion: 'Criterio (ii)(iv) — straordinario paesaggio sacro manierista rimasto inalterato dal XVII secolo.',
    },
    lat: 49.8608,
    lon: 19.6719,
    description: {
      presentation:
        'Fondato all’alba del XVII secolo tra le colline boscose a sud-ovest di Cracovia, il complesso di Kalwaria Zebrzydowska unisce una basilica e un convento bernardino a quarantadue piccole cappelle immerse nei boschi e lungo il torrente Skawinka, progettate per riprodurre simbolicamente la topografia di Gerusalemme.',
      historicalContext:
        'Nel 1600 il voivoda di Cracovia Mikołaj Zebrzydowski, ispirandosi alle descrizioni della Terra Santa e alla tradizione italiana dei Sacri Monti (come Varallo), affidò la progettazione al fiammingo Paul Baudarth. Da oltre quattrocento anni il santuario è meta di grandi pellegrinaggi e di celebri rappresentazioni della Passione nella Settimana Santa.',
      artAndArchitecture:
        'La Basilica di Nostra Signora degli Angeli presenta una facciata barocca e custodisce nella cappella laterale l’icona seicentesca della Madonna di Kalwaria. Lungo un percorso collinare di circa sei chilometri si snodano le "Dróżki" (sentieri devozionali), punteggiate da cappelle manieriste e barocche dalle piante geometriche simboliche (a croce, circolari, a forma di cuore).',
      visitExperience:
        'Al di là della dimensione religiosa, Kalwaria offre un’eccezionale passeggiata nel paesaggio storico tra faggete e radure con ampi panorami sui Beschidi, spesso silenziosa nei giorni feriali lontani dalle grandi ricorrenze.'
    },
    practical: {
      recommendedTime: '2–3 ore includendo parte dei sentieri delle cappelle',
      locationAndAccess: 'Circa 35 km a sud-ovest di Cracovia lungo la strada verso Wadowice.',
      publicTransport: 'Treni regionali e autobus dalla stazione centrale di Cracovia verso Kalwaria Zebrzydowska Lanckorona.',
      openingHoursNote: 'Basilica e parco dei sentieri accessibili quotidianamente dall’alba alla sera. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Ingresso completamente libero. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://kalwaria.eu',
      accessibility: 'Il sagrato e la basilica sono accessibili; i sentieri delle Dróżki attraversano tratti boscosi in pendenza.',
      tips: 'Combinare la visita con il vicino borgo storico dalle case in legno di Lanckorona (5 km).'
    },
    nearbyPlaceIds: ['krk-castello-wawel', 'auschwitz-memoriale', 'malopolska-chiese-legno']
  },

  // ============================================================================
  // SLESIA, SANTACROCE E PRECARPAZIA
  // ============================================================================
  {
    id: 'czestochowa-jasna-gora',
    cityId: 'czestochowa',
    voivodeshipId: 'slesia',
    nameIt: 'Santuario di Jasna Góra e Madonna Nera',
    namePl: 'Sanktuarium na Jasnej Górze',
    zone: 'Collina di Jasna Góra',
    type: 'santuario',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    lat: 50.8124,
    lon: 19.0972,
    description: {
      presentation:
        'Il complesso monastico fortificato dei Padri Paolini su Jasna Góra ("Monte Chiaro") è il cuore spirituale del cattolicesimo polacco, custode della veneratissima icona della Madonna di Częstochowa e di un ricchissimo patrimonio storico-artistico accumulato in sei secoli.',
      historicalContext:
        'Fondato nel 1382 da Ladislao duca di Opole, il santuario acquisì risonanza nazionale durante l’invasione svedese del 1655 ("Diluvio"), quando un piccolo presidio resistette per quaranta giorni all’assedio, episodio che spinse re Giovanni II Casimiro a proclamare Maria Regina della Corona di Polonia. Nel Novecento fu punto di riferimento morale durante gli anni del comunismo, in particolare nelle visite di Giovanni Paolo II.',
      artAndArchitecture:
        'La chiesa gotica originaria fu inglobata dopo un incendio in una sontuosa basilica barocca a tre navate affiancata dalla Cappella della Madonna Miracolosa, dominata dall’altare seicentesco in ebano e argento. Tutt’intorno si estende la possente cinta a bastioni pentagonali del XVII secolo su modello olandese, sovrastata dal campanile neobarocco alto oltre 106 metri.',
      visitExperience:
        'Momento di intensa suggestione è il rito quotidiano dello svelamento e della chiusura della grata d’argento davanti all’icona (al mattino presto e in vari momenti della giornata, accompagnato dal suono solenne delle trombe e dei timpani). Da non perdere la Sala dei Cavalieri, il Tesoro e l’Arsenale, che raccolgono offerte votive regali, trofei della battaglia di Vienna del 1683 e il premio Nobel per la Pace donato da Lech Wałęsa.'
    },
    practical: {
      recommendedTime: '2–2,5 ore',
      locationAndAccess: 'All’estremità occidentale dell’alberata Aleja Najświętszej Maryi Panny, circa 25 minuti a piedi dalla stazione Częstochowa.',
      publicTransport: 'Treni frequenti da Cracovia, Katowice e Varsavia; autobus urbani dalla stazione fino al santuario.',
      openingHoursNote: 'Santuario aperto dalla prima mattina fino a sera; i musei interni (Tesoro, Arsenale, Torre) seguono orari diurni specifici. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso al santuario e ai musei di Jasna Góra è gratuito (offerte libere benvenute). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://jasnagora.pl',
      accessibility: 'Viali d’accesso e navate principali accessibili; salita alla torre tramite scale.',
      tips: 'In agosto, attorno al 15 e al 26 del mese, arrivano decine di migliaia di pellegrini a piedi da tutta la Polonia: in quei giorni l’atmosfera è straordinaria ma molto affollata.'
    },
    nearbyPlaceIds: ['katowice-strefa-kultury', 'tarnowskie-gory-miniere']
  },
  {
    id: 'katowice-strefa-kultury',
    cityId: 'katowice',
    voivodeshipId: 'slesia',
    nameIt: 'Zona della Cultura (Strefa Kultury) e Nikiszowiec',
    namePl: 'Strefa Kultury i Nikiszowiec',
    zone: 'Zona della Cultura e Nikiszowiec',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 50.2636,
    lon: 19.0332,
    description: {
      presentation:
        'Katowice offre uno degli esempi europei più riusciti di riconversione post-industriale: nell’area dell’ex miniera di carbone "Katowice" è sorta la Zona della Cultura con il Museo della Slesia ipogeo e la sala concerti NOSPR, in ideale dialogo con lo storico quartiere operaio in mattoni rossi di Nikiszowiec.',
      historicalContext:
        'Per oltre centocinquant’anni l’estrazione carbonifera definì il paesaggio e la società dell’Alta Slesia. Chiusa la miniera "Katowice" nel 1999, invece di cancellare le tracce industriali si scelse di trasformare le gallerie sotterranee e la torre di estrazione "Warszawa II" nel cuore del nuovo Museo della Slesia (inaugurato nel 2015). Poco fuori dal centro, l’insediamento di Nikiszowiec fu progettato tra il 1908 e il 1918 da Emil e Georg Zillmann per le famiglie dei minatori della miniera Giesche.',
      artAndArchitecture:
        'La Zona della Cultura contrappone la silhouette discoidale anni Settanta del palazzetto Spodek ai parallelepipedi in vetro traslucido del Museo della Slesia (studio Riegler Riewe), le cui sale espositive sono interamente ricavate sotto il livello del terreno per lasciare libera la vista sulle vecchie torri estrattive in acciaio. A Nikiszowiec, nove grandi isolati residenziali in mattoni con cortili verdi interni, archi passanti e infissi dipinti di rosso intenso attorno alle finestre compongono un insieme urbanistico armonioso e coerente.',
      visitExperience:
        'Dalla terrazza panoramica della torre estrattiva "Warszawa II" (salita in ascensore) si abbraccia l’intero orizzonte dell’Alta Slesia, prima di scendere nei livelli sotterranei del museo dedicati alla storia slesiana, all’arte polacca e alla scenografia teatrale. Nel pomeriggio un breve spostamento verso Nikiszowiec permette di passeggiare tra gli archi e visitare la sede etnografica nella vecchia lavanderia comunitaria.'
    },
    practical: {
      recommendedTime: '3–4 ore per entrambi i poli',
      locationAndAccess: 'Strefa Kultury a 15 minuti a piedi dal centro di Katowice (Aleja Roździeńskiego); Nikiszowiec a 7 km a sud-est.',
      publicTransport: 'Collegamenti tramviari per Strefa Kultury (fermata Rondo); linee autobus dirette dal centro (es. 920 o M101) per Nikiszowiec.',
      openingHoursNote: 'Museo della Slesia aperto normalmente da martedì a domenica (chiuso lunedì); quartiere Nikiszowiec sempre accessibile. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Ingresso a pagamento per il Museo della Slesia (con giorno settimanale gratuito di norma il martedì). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeumslaskie.pl',
      accessibility: 'Il Museo della Slesia è interamente privo di barriere architettoniche con ampi ascensori.',
      tips: 'Verificare il calendario concertistico della vicina sede NOSPR (Orchestra Sinfonica Nazionale della Radio Polacca), dotata di un’acustica tra le migliori d’Europa.'
    },
    nearbyPlaceIds: ['tarnowskie-gory-miniere', 'pszczyna-castello', 'auschwitz-memoriale']
  },
  {
    id: 'tarnowskie-gory-miniere',
    cityId: 'pszczyna-tarnowskie',
    voivodeshipId: 'slesia',
    nameIt: 'Miniere di piombo, argento e zinco di Tarnowskie Góry',
    namePl: 'Kopalnia Srebra i Sztolnia Czarnego Pstrąga w Tarnowskich Górach',
    zone: 'Miniere UNESCO e Residenze Slesiane',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'ambientale'],
    unesco: {
      officialName: 'Miniera di piombo, argento e zinco di Tarnowskie Góry e suo sistema di gestione delle acque sotterranee',
      year: 2017,
      criterion: 'Criterio (i)(ii)(iv) — testimonianza pionieristica mondiale di ingegneria idraulica mineraria.',
    },
    lat: 50.4256,
    lon: 18.8492,
    description: {
      presentation:
        'Iscritte nel Patrimonio UNESCO nel 2017, le storiche miniere di Tarnowskie Góry conservano sotto il territorio urbano oltre 150 km di gallerie e canali di drenaggio scavati dal XVI secolo in avanti, uniti a un ingegnoso sistema che trasformò le acque sotterranee pompate dal sottosuolo in risorsa idrica potabile.',
      historicalContext:
        'Dopo la scoperta di giacimenti argentiferi alla fine del Quattrocento, l’area divenne una delle piazze minerarie più avanzate d’Europa: qui fu installata già nel 1788 una delle prime macchine a vapore sul continente europeo per drenare i pozzi allagati e garantire il rifornimento d’acqua dell’intera regione industriale.',
      artAndArchitecture:
        'Il percorso museale si articola in due attrazioni principali: la Miniera Storica d’Argento (40 metri sotto terra), dove si percorrono 1.740 metri di gallerie tra cui 270 metri navigati in barca lungo un canale scavato nella dolomia, e la spettacolare Galleria della Trota Nera (Sztolnia Czarnego Pstrąga) nel parco di Repecki, lunga 600 metri interamente navigati a bordo di battelli spinti a mano dalla guida lungo le pareti di roccia.',
      visitExperience:
        'A differenza delle miniere di sale, qui le pareti sono scure, umide e silenziose (temperatura attorno ai 10 °C): l’avanzare silenzioso delle barche alla sola luce delle lampade elettriche attraverso le gallerie di drenaggio restituisce tutta la portata ingegneristica dei minatori sette-ottocenteschi.'
    },
    practical: {
      recommendedTime: '2,5–3 ore per entrambe le visite',
      locationAndAccess: 'Ulica Szczęść Boże 81 (Miniera d’Argento) e Park Repecki (Galleria della Trota Nera), circa 25 km a nord di Katowice.',
      publicTransport: 'Treni suburbani Koleje Śląskie o autobus da Katowice fino a Tarnowskie Góry.',
      openingHoursNote: 'Aperto con visite guidate a orari prestabiliti (verificare la stagionalità di Sztolnia Czarnego Pstrąga). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietti distinti o combinati con prenotazione consigliata nei fine settimana. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://kopalniasrebra.pl',
      accessibility: 'La Miniera Storica d’Argento è dotata di ascensore al pozzo Anioł ed è percorribile su gran parte del tracciato; la Galleria della Trota Nera prevede discesa per scale a chiocciola.',
      tips: 'Indossare abbigliamento pesante e impermeabile tutto l’anno (sottoterra ci sono circa 10 °C e forte umidità).'
    },
    nearbyPlaceIds: ['pszczyna-castello', 'katowice-strefa-kultury', 'czestochowa-jasna-gora']
  },
  {
    id: 'pszczyna-castello',
    cityId: 'pszczyna-tarnowskie',
    voivodeshipId: 'slesia',
    nameIt: 'Castello-Museo di Pszczyna',
    namePl: 'Muzeum Zamkowe w Pszczynie',
    zone: 'Miniere UNESCO e Residenze Slesiane',
    type: 'castello',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 49.9776,
    lon: 18.9426,
    description: {
      presentation:
        'Elegante residenza principesca in stile neobarocco immersa in un vasto parco all’inglese, il Castello di Pszczyna è una delle pochissime dimore aristocratiche dell’Europa centrale ad aver conservato quasi l’80% dei propri arredi originali tra Ottocento e primo Novecento.',
      historicalContext:
        'Da fortezza medievale gotica lungo l’antica via commerciale verso l’Ungheria, il complesso divenne residenza dei Promnitz e infine dei principi Hochberg von Pless (la stessa famiglia proprietaria di Książ). Durante la Prima guerra mondiale il castello ospitò il quartier generale dell’esercito tedesco sul fronte orientale, vedendo il passaggio dell’imperatore Guglielmo II.',
      artAndArchitecture:
        'L’esterno attuale riflette il rifacimento ottocentesco in stile neobarocco francese su disegno di Hippolyte Destailleur. All’interno la scalinata monumentale a tre rampe introduce ad appartamenti di straordinario splendore: spicca il Salone degli Specchi (Sala Lustrzana) lungo quasi venti metri e la sala da pranzo in stile neo-rococò, oltre agli appartamenti della celebre principessa Daisy von Pless.',
      visitExperience:
        'La visita agli interni principeschi (inclusa l’armeria nei sotterranei e l’esposizione di porcellane e trofei di caccia) si conclude idealmente con una passeggiata nel parco storico di 48 ettari attraversato da ponticelli e canali, fino alla vicina Riserva Dimostrativa dei Bisonti Europei (Pokazowa Zagroda Żubrów).'
    },
    practical: {
      recommendedTime: '2 ore (castello + parco)',
      locationAndAccess: 'Brama Wybrańców 1, nel centro di Pszczyna, circa 35 km a sud di Katowice.',
      publicTransport: 'Treni frequenti da Katowice e Bielsko-Biała alla stazione di Pszczyna (10 minuti a piedi dal castello).',
      openingHoursNote: 'Aperto da martedì a domenica; chiuso il lunedì (orario ridotto in inverno). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto a pagamento per il museo; ingresso libero nel parco storico (biglietto separato per la riserva dei bisonti). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://zamek-pszczyna.pl',
      accessibility: 'Il parco è pianeggiante; il castello dispone di accesso facilitato al piano terra e ascensore per i livelli superiori su richiesta.',
      tips: 'Gli interni del Salone degli Specchi ospitano spesso concerti di musica da camera di alto livello.'
    },
    nearbyPlaceIds: ['katowice-strefa-kultury', 'auschwitz-memoriale', 'tarnowskie-gory-miniere']
  },
  {
    id: 'kielce-palazzo-vescovi',
    cityId: 'kielce',
    voivodeshipId: 'santacroce',
    nameIt: 'Palazzo dei Vescovi di Cracovia a Kielce',
    namePl: 'Dawny Pałac Biskupów Krakowskich w Kielcach',
    zone: 'Palazzo dei Vescovi e Parco Nazionale',
    type: 'castello',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 50.8685,
    lon: 20.6272,
    description: {
      presentation:
        'Sede principale del Museo Nazionale di Kielce, l’antico Palazzo dei Vescovi di Cracovia è la residenza magnatizia della prima metà del Seicento meglio conservata di tutta la Polonia, esempio raro di architettura manierista-barocca rimasta pressoché intatta nei suoi interni originali.',
      historicalContext:
        'Commissionato tra il 1637 e il 1644 dal vescovo di Cracovia e gran cancelliere della Corona Jakub Zadzik — probabilmente su progetto di Giovanni Trevano o Tommaso Poncino — il palazzo serviva sia come residenza di rappresentanza nella tenuta vescovile sia come luogo di sosta tra Cracovia e Varsavia.',
      artAndArchitecture:
        'L’edificio combina l’impianto compatto a quattro torri angolari di derivazione fortificata con una facciata ingentilita da una loggia tripartita e tetti a forte pendenza. Negli interni al piano nobile si conservano rari soffitti lignei a travi dipinte, camini in marmo di Chęciny e i fregi storici dipinti dalla bottega di Tommaso Dolabella che narrano episodi diplomatici della Polonia seicentesca.',
      visitExperience:
        'Oltre alle sale storiche e alla galleria di pittura polacca dal XVII al XX secolo (con opere di Matejko, Wyspiański, Malczewski), dietro l’edificio si apre un piccolo e curato giardino all’italiana terrazzato con vista verso i rilievi di Karczówka.'
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Plac Zamkowy 1, adiacente alla Cattedrale sul colle centrale di Kielce.',
      publicTransport: '15 minuti a piedi dalla stazione ferroviaria Kielce Główna.',
      openingHoursNote: 'Aperto normalmente da martedì a domenica; chiuso il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso (con giorno settimanale gratuito di norma la domenica per le collezioni permanenti). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://mnki.pl',
      accessibility: 'Accessibile al pubblico tramite ascensore interno.',
      tips: 'Proseguire la giornata visitando la vicina riserva geologica cittadina di Kadzielnia, con l’anfiteatro scavato nella falesia calcarea.'
    },
    nearbyPlaceIds: ['swietokrzyski-parco', 'sandomierz-centro', 'krzemionki-miniere']
  },
  {
    id: 'swietokrzyski-parco',
    cityId: 'kielce',
    voivodeshipId: 'santacroce',
    nameIt: 'Parco Nazionale di Santacroce e Abbazia di Święty Krzyż',
    namePl: 'Świętokrzyski Park Narodowy i Opactwo na Łysej Górze',
    zone: 'Palazzo dei Vescovi e Parco Nazionale',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale', 'religioso', 'storico'],
    lat: 50.8594,
    lon: 21.0531,
    description: {
      presentation:
        'Istituito nel 1950 lungo la dorsale di Łysogóry — parte delle montagne più antiche della Polonia — il Parco Nazionale di Santacroce tutela fitte foreste d’abete bianco e faggio e le caratteristiche pietraie di quarzite note come gołoborza, coronate dal millenario santuario di Święty Krzyż.',
      historicalContext:
        'Prima della cristianizzazione della Polonia, le alture di Łysa Góra ospitavano un grande recinto culturale pagano in pietra (IX-X secolo). Nel XII secolo (tradizionalmente sotto Boleslao Boccatorta) vi sorse l’abbazia benedettina custode delle reliquie della Santa Croce, da cui prese nome l’intera regione.',
      artAndArchitecture:
        'Il paesaggio è segnato dai suggestivi campi di massi grigi di quarzite cambriana formatisi per crioclastismo durante le glaciazioni quaternarie (visibili dalla piattaforma panoramica sopra Święty Krzyż). Sulla vetta a 595 metri il complesso abbaziale presenta un chiostro gotico quattrocentesco e la chiesa neoclassica settecentesca.',
      visitExperience:
        'Una comoda salita pedonale attraverso il bosco dal paese di Nowa Słupia (lungo il cosiddetto Sentiero Reale, circa 45 minuti) o lungo la strada asfaltata da Huta Szklana conduce fino alla piattaforma panoramica sul gołoborze e all’abbazia, dove si possono visitare le reliquie e il Museo Naturale del Parco.'
    },
    practical: {
      recommendedTime: '2,5–3,5 ore',
      locationAndAccess: 'Circa 35 km a est di Kielce (accessi principali da Nowa Słupia, Huta Szklana o Święta Katarzyna per salire alla Łysica, 614 m).',
      publicTransport: 'Autobus regionali da Kielce verso Nowa Słupia e Święta Katarzyna.',
      openingHoursNote: 'Sentieri accessibili in orario diurno tutto l’anno; l’abbazia e il Museo del Parco osservano orari diurni con chiusura settimanale del museo il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto simbolico d’ingresso ai sentieri del Parco Nazionale; accesso libero alla chiesa abbaziale. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.swietokrzyskipn.org.pl',
      accessibility: 'Il percorso asfaltato tra Huta Szklana e l’abbazia (circa 2 km) è praticabile anche con carrozzine; il sentiero da Nowa Słupia è su pietra e radici.',
      tips: 'In autunno i faggi e gli abeti della dorsale di Łysogóry offrono colori particolarmente intensi.'
    },
    nearbyPlaceIds: ['kielce-palazzo-vescovi', 'krzemionki-miniere', 'sandomierz-centro']
  },
  {
    id: 'sandomierz-centro',
    cityId: 'sandomierz',
    voivodeshipId: 'santacroce',
    nameIt: 'Centro Storico di Sandomierz e San Giacomo',
    namePl: 'Stare Miasto w Sandomierzu i Kościół św. Jakuba',
    zone: 'Città Vecchia e Colli sulla Vistola',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico', 'religioso'],
    lat: 50.6805,
    lon: 21.7481,
    description: {
      presentation:
        'Adagiata su sette colli di loess affacciati sull’ampia curva della Vistola, Sandomierz è una delle città storiche più integre e suggestive della Polonia, miracolosamente risparmiata dalle devastazioni del XX secolo e densa di monumenti romanici, gotici e rinascimentali.',
      historicalContext:
        'Citata già nelle cronache di Gallo Anonimo all’inizio del XII secolo tra le tre principali sedi del Regno ("Sedes Regni Principales") accanto a Cracovia e Breslavia, Sandomierz prosperò nel Cinquecento come emporio del commercio fluviale dei cereali diretti al porto di Danzica.',
      artAndArchitecture:
        'Il Rynek in leggera pendenza è dominato dal Municipio trecentesco-rinascimentale coronato da un raffinato attico in mattoni e circondato da case patrizie porticate. A nord s’innalza la Porta di Opatów (Brama Opatowska), unico varco rimasto delle mura di Casimiro il Grande, mentre a sud si elevano la Cattedrale gotica (con cicli di affreschi bizantino-ruteni del XV secolo nel presbiterio) e la splendida chiesa domenicana di San Giacomo in mattoni cotti (1226–1250), fra i più antichi edifici laterizi della Polonia con il suo portale romanico policromo.',
      visitExperience:
        'Imperdibile il Percorso Turistico Sotterraneo che collega le cantine mercantili del XIV-XVII secolo sotto le case del Rynek, seguito dalla salita sulla terrazza della Porta di Opatów e da una passeggiata nella vicina gola naturale di loess della Regina Edvige (Wąwóz Królowej Jadwigi), scavata dalle acque tra pareti terrose alte fino a dieci metri ombreggiate da alberi.'
    },
    practical: {
      recommendedTime: '1 giornata intera',
      locationAndAccess: 'Centro storico collinare pedonale a Sandomierz, circa 95 km a sud-est di Kielce.',
      publicTransport: 'Autobus da Kielce, Lublino, Rzeszów e Cracovia; stazione ferroviaria sulla sponda opposta della Vistola.',
      openingHoursNote: 'Centro sempre accessibile; Porta di Opatów, sotterranei e Cattedrale seguono orari diurni con possibili riduzioni invernali. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Accesso libero al centro storico e alle gole di loess; biglietti separati per Porta di Opatów, Percorso Sotterraneo e Castello. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://sandomierz.travel',
      accessibility: 'Il centro presenta pendenze e pavimentazione storica in acciottolato; i sotterranei comportano scale.',
      tips: 'Provare i vini bianchi e rosati locali prodotti nei vigneti delle colline attorno a Sandomierz.'
    },
    nearbyPlaceIds: ['krzemionki-miniere', 'kazimierz-dolny-borgo', 'kielce-palazzo-vescovi']
  },
  {
    id: 'krzemionki-miniere',
    cityId: 'krzemionki',
    voivodeshipId: 'santacroce',
    nameIt: 'Miniere preistoriche di selce rigata di Krzemionki',
    namePl: 'Krzemionkowski Region Pradziejowego Górnictwa Krzemienia Pasiastego',
    zone: 'Riserva Archeologica UNESCO',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'ambientale'],
    unesco: {
      officialName: 'Regione mineraria preistorica di selce rigata di Krzemionki',
      year: 2019,
      criterion: 'Criterio (iii)(iv) — il più completo complesso minerario neolitico dell’Europa preistorica.',
    },
    lat: 50.9711,
    lon: 21.5015,
    description: {
      presentation:
        'Scavato tra il 3900 e il 1600 a.C. durante il Neolitico e l’inizio dell’Età del Bronzo, il sito archeologico di Krzemionki conserva oltre quattromila pozzi e chilometri di camere sotterranee destinate all’estrazione della rara selce rigata, materiale duro e decorativo esportato per centinaia di chilometri in tutta l’Europa centrale.',
      historicalContext:
        'Scoperto nel 1922 dal geologo Jan Samsonowicz, il campo minerario rimase protetto per millenni dalla foresta spontanea cresciuta sulle vecchie discariche di calcare, preservando intatto il rilievo originale dei crateri estrattivi e persino disegni preistorici a carboncino sulle pareti ipogee.',
      artAndArchitecture:
        'Le camere sotterranee a pilastri e i bassi cunicoli mostrano concretamente l’ingegnosità tecnica dei minatori preistorici che lavoravano con picconi di corno di cervo e cunei di pietra, illuminati da torce di legno resinoso. Il padiglione d’ingresso contemporaneo si integra con discrezione nel paesaggio boschivo circostante.',
      visitExperience:
        'Il percorso guidato conduce prima tra i crateri ricoperti di bosco e flora calcicola rara (osservabili dall’alto su passerelle di legno), poi scende sottoterra lungo un tunnel illuminato di quasi cinquecento metri che attraversa direttamente le camere originali di estrazione, completandosi all’esterno con la ricostruzione didattica di un villaggio neolitico.'
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Località Sudół 135a, circa 10 km a nord-est di Ostrowiec Świętokrzyski.',
      publicTransport: 'Collegamenti autobus locali da Ostrowiec Świętokrzyski o spostamento in auto da Kielce (60 km) / Sandomierz (45 km).',
      openingHoursNote: 'Aperto tutto l’anno con visite guidate a orari prestabiliti (verificare orari ridotti in bassa stagione). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso obbligatorio con visita guidata. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://krzemionki.pl',
      accessibility: 'Il percorso sotterraneo è stato modernizzato e reso accessibile anche a visitatori con mobilità ridotta mediante ascensore dedicato (verificare preventivamente con il museo).',
      tips: 'Nel sottosuolo la temperatura è intorno ai 9–10 °C: portare una giacca leggera anche d’estate.'
    },
    nearbyPlaceIds: ['sandomierz-centro', 'swietokrzyski-parco', 'kazimierz-dolny-borgo']
  },
  {
    id: 'rzeszow-sotterranei',
    cityId: 'rzeszow',
    voivodeshipId: 'precarpazia',
    nameIt: 'Piazza del Mercato e Percorso Sotterraneo di Rzeszów',
    namePl: 'Rynek i Podziemna Trasa Turystyczna w Rzeszowie',
    zone: 'Centro Storico e Sotterranei',
    type: 'monumento',
    stars: 0,
    categories: ['storico'],
    lat: 50.0375,
    lon: 22.0046,
    description: {
      presentation:
        'Sotto il lastricato del Rynek di Rzeszów si estende un articolato labirinto di cantine e corridoi in mattoni su tre livelli, testimonianza della funzione commerciale di confine svolta dalla città tra il XIV e il XVIII secolo.',
      historicalContext:
        'Situata lungo le rotte mercantili tra Cracovia, la Rutenia e l’Ungheria, Rzeszów sviluppò un sistema di magazzini ipogei utilizzati dai mercanti per conservare tessuti, vini ungheresi e spezie e per proteggere la popolazione durante le incursioni tatare.',
      artAndArchitecture:
        'Il percorso sotterraneo (lungo 369 metri e profondo fino a 10 metri) collega venticinque antiche cantine cinquecentesche e seicentesche consolidate negli anni Settanta. In superficie il Rynek presenta un raccolto municipio neogotico-eclettico e il vicino complesso del Castello dei Lubomirski con bastioni.',
      visitExperience:
        'La visita guidata ai sotterranei ("Piwnice Rzeszowskie") integra l’esposizione multimediale storica sulla vita quotidiana della vecchia Rzeszów, risultando particolarmente piacevole nei giorni molto caldi o piovosi prima di proseguire verso il vicino Castello di Łańcut.'
    },
    practical: {
      recommendedTime: '1,5 ore',
      locationAndAccess: 'Rynek 26, nel centro pedonale di Rzeszów.',
      publicTransport: '10 minuti a piedi dalla stazione ferroviaria centrale Rzeszów Główny.',
      openingHoursNote: 'Aperto da martedì a domenica con visite guidate a orari prestabiliti. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Ingresso a pagamento per il percorso sotterraneo; passeggiata libera in piazza. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://rzeszowskiepiwnice.pl',
      accessibility: 'Il percorso ipogeo presenta numerose scale tra i diversi livelli sotterranei.',
      tips: 'Rzeszów è anche ottimo punto di appoggio alberghiero e ferroviario per visitare Łańcut (20 minuti).'
    },
    nearbyPlaceIds: ['lancut-castello', 'bieszczady-parco']
  },
  {
    id: 'lancut-castello',
    cityId: 'lancut',
    voivodeshipId: 'precarpazia',
    nameIt: 'Castello-Palazzo dei Lubomirski e Potocki a Łańcut',
    namePl: 'Zamek w Łańcucie',
    zone: 'Castello dei Lubomirski e Potocki',
    type: 'castello',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 50.0688,
    lon: 22.2286,
    galleryNotes: [
      { title: 'Salone da Ballo e Teatro di Corte', detail: 'Ambienti neoclassici firmati da Szymon Bogumił Zug e Chrystian Piotr Aigner.' },
      { title: 'Scuderie e Museo delle Carrozze', detail: 'Una delle maggiori collezioni europee di carrozze d’epoca dei secoli XIX-XX.' }
    ],
    description: {
      presentation:
        'Tra le residenze magnatizie più prestigiose d’Europa centrale, il Castello di Łańcut unisce la struttura esterna di fortezza bastionata seicentesca a interni principeschi del XVIII e XIX secolo conservati con la loro ricchissima dotazione originale di mobili, dipinti, argenterie e stufe monumentali.',
      historicalContext:
        'Eretto tra il 1629 e il 1641 per il voivoda Stanisław Lubomirski sul modello "palazzo in fortezza" di Matteo Trapola, resistette nel 1656 agli assedi svedesi e di Giorgio II Rákóczi. Alla fine del Settecento Izabela Czartoryska Lubomirska lo trasformò in un salotto artistico internazionale prima che passasse in eredità alla famiglia Potocki, che vi rimase fino al 1944 salvando gran parte del patrimonio alla vigilia dell’arrivo del fronte.',
      artAndArchitecture:
        'Cinto da bastioni a stella ancora leggibili nel parco paesaggistico all’inglese di oltre trenta ettari, l’edificio quadrangolare con quattro torri angolari racchiude sale di straordinaria eleganza: la Galleria delle Sculture, l’appartamento cinese, l’appartamento turco, il Salone da Ballo con parquets intarsiati e il raro Teatro di Corte perfettamente funzionante.',
      visitExperience:
        'La visita al palazzo si completa entrando nelle grandiose Scuderie e Rimesse neobarocche (dove sfilano decine di carrozze da cerimonia, berline da viaggio e slitte perfettamente restaurate), nella serra delle orchidee (Storczykarnia) e nel parco storico.'
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Ulica Zamkowa 1, Łańcut (17 km a est di Rzeszów).',
      publicTransport: 'Treni frequenti da Rzeszów a Łańcut (circa 15 minuti), seguiti da 20 minuti a piedi lungo un viale alberato o breve tragitto in autobus locale.',
      openingHoursNote: 'Aperto tutto l’anno (con orari differenziati per gli interni del Castello, le Scuderie e la Storczykarnia; spesso lunedì chiuso o visita limitata). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietti distinti o combinati per interni del Castello, Carrozze, Serra di orchidee e Parco. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.zamek-lancut.pl',
      accessibility: 'Il parco e le scuderie al piano terreno sono accessibili; le sale storiche del palazzo sono al piano nobile (informarsi in biglietteria per eventuali accessi facilitati).',
      tips: 'Nei mesi estivi l’afflusso è elevato: prenotare in anticipo l’ingresso agli appartamenti del Castello.'
    },
    nearbyPlaceIds: ['rzeszow-sotterranei', 'zamosc-citta-ideale', 'carpazi-tserkvas']
  },
  {
    id: 'bieszczady-parco',
    cityId: 'bieszczady-sanok',
    voivodeshipId: 'precarpazia',
    nameIt: 'Parco Nazionale dei Bieszczady e Faggete Primarie',
    namePl: 'Bieszczadzki Park Narodowy',
    zone: 'Parco Nazionale dei Bieszczady',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    unesco: {
      officialName: 'Antiche faggete primordiali dei Carpazi e di altre regioni d’Europa (estensione in Bieszczady)',
      year: 2021,
      criterion: 'Criterio (ix) — foreste primarie intatte di Fagus sylvatica.',
      transnational: 'Sito transnazionale condiviso con altri Paesi europei (in Polonia situato nei monti Bieszczady).'
    },
    lat: 49.1158,
    lon: 22.6461,
    description: {
      presentation:
        'Nell’estremo angolo sud-orientale della Polonia, i Monti Bieszczady offrono uno dei paesaggi montani più solitari, verdi e ondulati dell’Europa centrale: lunghe creste erbose panoramiche chiamate połoniny sovrastano fitte faggete primarie riconosciute dall’UNESCO.',
      historicalContext:
        'Abitata per secoli da villaggi montani ruteni e polacchi fino agli spostamenti forzati del 1945–1947, l’area visse un sorprendente ritorno alla natura selvaggia che portò nel 1973 all’istituzione del Parco Nazionale (circa 292 km², il terzo più vasto della Polonia) e alla reintroduzione del bisonte europeo di linea montana.',
      artAndArchitecture:
        'L’elemento paesaggistico caratteristico dei Bieszczady è l’inversione del limite boschivo: sopra i 1.150–1.200 metri, anziché la fascia a pino mugo presente nei Tatra, le faggete lasciano bruscamente spazio alle praterie sommitali di Połonina Wetlińska, Połonina Caryńska e del massiccio della Tarnica (1.346 m). Le foreste secolari ospitano una fauna intatta con orso bruno, lupo, lince, gatto selvatico e aquila anatraia minore.',
      visitExperience:
        'Tra i percorsi più celebri e ben segnalati figurano la salita a Połonina Wetlińska dal passo Wyżna fino al rifugio panoramico rinnovato "Chatka Puchatka" e la traversata da Wołosate alla cima della Tarnica. Di notte i Bieszczady formano un parco del cielo stellato praticamente privo di inquinamento luminoso.'
    },
    practical: {
      recommendedTime: '2–4 giorni (almeno 1 giornata intera per una połonina)',
      locationAndAccess: 'Valli di Ustrzyki Górne, Wetlina e Wołosate nella Precarpazia meridionale, circa 120 km a sud-est di Sanok.',
      publicTransport: 'Raggiungibile con autobus interurbani o auto da Rzeszów e Sanok fino a Wetlina e Ustrzyki Górne (collegamenti locali ridotti in bassa stagione).',
      openingHoursNote: 'Sentieri accessibili tutto l’anno (con particolare attenzione alle condizioni di neve e vento forte sulle creste in inverno e primavera). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso al Parco Nazionale ai varchi dei sentieri. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.bdpn.gov.pl',
      accessibility: 'Escursioni in ambiente montano su sentieri in terra e pietra con dislivelli tra 400 e 750 metri.',
      tips: 'Portare sempre giacca antivento: sulle połoniny prive di alberi il vento soffia spesso intenso anche nelle giornate di sole.'
    },
    nearbyPlaceIds: ['carpazi-tserkvas', 'rzeszow-sotterranei', 'lancut-castello']
  },
  {
    id: 'carpazi-tserkvas',
    cityId: 'bieszczady-sanok',
    voivodeshipId: 'precarpazia',
    nameIt: 'Tserkvas in legno della regione dei Carpazi (Polonia e Ucraina)',
    namePl: 'Drewniane cerkwie regionu karpackiego',
    zone: 'Valli dei Carpazi Orientali e Bieszczady',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico', 'storico'],
    unesco: {
      officialName: 'Tserkvas in legno della regione dei Carpazi in Polonia e Ucraina',
      year: 2013,
      criterion: 'Criterio (iii)(iv) — testimonianza unica di architettura sacra lignea ortodossa e greco-cattolica.',
      transnational: 'Sito transnazionale condiviso tra Polonia (8 chiese tra Precarpazia e Piccola Polonia) e Ucraina (8 chiese).'
    },
    lat: 49.2111,
    lon: 22.6908,
    description: {
      presentation:
        'Otto chiese lignee orientali (cerkwie) situate lungo le valli meridionali della Precarpazia (Radruż, Chotyniec, Smolnik, Turzańsk) e della Piccola Polonia orientale (Powroźnik, Owczary, Kwiatoń, Brunary) compongono la sezione polacca di questo straordinario patrimonio transnazionale UNESCO.',
      historicalContext:
        'Edificate tra il XVI e il XIX secolo dalle comunità greco-cattoliche e ortodosse locali (Bojki, Łemki e abitanti dei confini orientali), queste chiese rappresentano l’incontro tra la tradizione liturgica bizantino-slava e le competenze carpatiche nella costruzione a tronchi orizzontali.',
      artAndArchitecture:
        'Ogni edificio rispecchia il proprio sottotipo geografico regionale: dalle coperture piramidali a gradoni di Smolnik (stile bojko) alle slanciate torri campanarie e cupole a cipolla di Kwiatoń e Owczary (stile łemko), fino alla severa struttura difensiva cinquecentesca di Radruż circondata da un muro in pietra. All’interno, lo spazio si divide nei tre ambienti liturgici tradizionali (vestibolo, navata e santuario) separati da iconostasi intagliate e dipinte.',
      visitExperience:
        'Raggiungere Smolnik o Turzańsk tra le valli dei Bieszczady, o Kwiatoń nei Bassi Beschidi, regala un contatto immediato con la storia complessa delle frontiere carpatiche e con la maestria silenziosa dell’artigianato ligneo.'
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giornata lungo l’itinerario rurale',
      locationAndAccess: 'Smolnik sul fiume San e Turzańsk nei Bieszczady; Kwiatoń, Owczary e Powroźnik nei Bassi Beschidi; Radruż e Chotyniec verso il confine orientale.',
      publicTransport: 'Accesso pratico quasi esclusivamente in automobile.',
      openingHoursNote: 'Alcune chiese oggi officiate come parrocchie cattoliche o greco-cattoliche aprono in stagione estiva o previo contatto con il custode indicato in loco. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Ingresso gratuito o a offerta libera. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://nid.pl',
      accessibility: 'Accessi tradizionali su soglie in legno, generalmente pianeggianti.',
      tips: 'A Sanok, lo Skansen (Museo dell’Architettura Popolare) riunisce altre chiese e case storiche bojko e łemko in un percorso unitario ideale per comprendere l’intera regione.'
    },
    nearbyPlaceIds: ['bieszczady-parco', 'malopolska-chiese-legno', 'lancut-castello']
  }
];
