import { Place } from '../../types/guide';

export const PLACES_V02A: Place[] = [
  // ============================================================================
  // MAŁOPOLSKIE — PARTE 1: CRACOVIA, WIELICZKA, BOCHNIA, KALWARIA, OŚWIĘCIM, WADOWICE (idx 143..157)
  // ============================================================================
  {
    id: 'krk-rynek-glowny',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Centro storico e Rynek Główny',
    namePl: 'Stare Miasto',
    zone: 'Cracovia (Kraków)',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Centro storico di Cracovia',
      year: 1978,
      criterion: 'Criterio (iv) — uno dei primi dodici siti iscritti nella Lista del Patrimonio Mondiale UNESCO.',
    },
    lat: 50.0617,
    lon: 19.9375,
    description: {
      presentation:
        'Cuore monumentale dell’antica capitale reale polacca, il Centro storico di Cracovia (Stare Miasto) si raccoglie intorno al Rynek Główny, la più vasta piazza medievale d’Europa con i suoi circa quarantamila metri quadrati di superficie. Tracciata con rigorosa pianta a scacchiera dopo la rifondazione civica del 1257, la piazza è dominata al centro dal grande edificio rinascimentale del Mercato dei Tessuti (Sukiennice), fiancheggiato dalla snella Torre del Municipio gotica, dalla piccola chiesa romanica di Sant’Adalberto e dal monumento romantico dedicato al poeta nazionale Adam Mickiewicz. Tutto attorno si susseguono palazzi borghesi e aristocratici dalle facciate gotiche, rinascimentali e barocche, oggi animati da caffè storici, librerie e gallerie d’arte. L’intero perimetro dell’antico borgo è abbracciato dai Planty, l’anello di viali alberati creato nell’Ottocento sul tracciato delle mura difensive, interrotto a nord dalla Porta di San Floriano e dal Barbacane circolare. Sotto il selciato del Rynek si visita inoltre il museo archeologico sotterraneo Rynek Podziemny, che restituisce botteghe, strade lastricate e sepolture della Cracovia medievale.',
      historicalContext:
        'La configurazione urbanistica dello Stare Miasto risale al privilegio di locazione su diritto di Magdeburgo concesso il 5 giugno 1257 dal duca Boleslao V il Casto dopo le distruzioni mongole del 1241. Per oltre cinque secoli, lungo la Via Regia (Droga Królewska) che attraversa il Rynek da Porta San Floriano fino al Wawel, sfilarono cortei di incoronazione, ambascerie europee e trionfi militari della dinastia dei Piast e degli Jagelloni. Nel Cinquecento l’architetto italiano Giovanni Maria Padovano trasformò i Sukiennice medievali dotandoli di elegante loggiato e attico con mascheroni. Tra il 1822 e il 1830 la demolizione delle mura ormai obsolete permise la creazione del parco dei Planty. Miracolosamente risparmiato dai bombardamenti della Seconda guerra mondiale, il centro storico fu iscritto nel 1978 tra i primissimi dodici siti del Patrimonio Mondiale UNESCO.',
      artAndArchitecture:
        'Modello esemplare di urbanistica medievale a maglia regolare integrata da palazzi rinascimentali italiani, portali tardo-gotici, interni barocchi e architetture storiciste ottocentesche.',
      visitExperience:
        'Passeggiata pianeggiante e continua fra piazze, cortili rinascimentali, sotterranei museali e caffè storici lungo l’asse della Via Regia.'
    },
    highlights: [
      {
        title: 'Mercato dei Tessuti (Sukiennice)',
        detail:
          'Ricostruito in forme rinascimentali nel XVI secolo dopo un incendio, ospita al piano terra le storiche bancarelle di artigianato, ambra e souvenir lignei sotto le volte a crociera. Al piano superiore si trovano le celebri sale della Galleria dell’Arte Polacca del XIX secolo con tele monumentali di Jan Matejko.'
      },
      {
        title: 'Torre del Municipio e Chiesa di Sant’Adalberto',
        detail:
          'Alta settanta metri e leggermente inclinata di cinquantacinque centimetri, la Wieża Ratuszowa è quanto rimane del trecentesco municipio demolito nel 1820. All’angolo sud-orientale sorge invece l’intima chiesa di Sant’Adalberto, che conserva stratificazioni romaniche dell’XI secolo sotto il pavimento moderno.'
      },
      {
        title: 'Rynek Podziemny e Porta di San Floriano',
        detail:
          'Sotto la metà orientale della piazza un percorso sotterraneo multimediale espone frammenti stradali medievali, pesi commerciali e resti di officine orafe. A nord dei Planty sopravvivono la Porta di San Floriano, il Barbacane del 1498-1499 e un tratto delle antiche mura cittadine.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3 ore per l’anello del Rynek, Planty e Rynek Podziemny (mezza giornata con i musei)',
      locationAndAccess: 'Area interamente pedonale nel cuore di Cracovia (Śródmieście), delimitata dal parco anulare dei Planty e raggiungibile a piedi in dieci minuti da Kraków Główny.',
      publicTransport: 'Tutte le principali linee di tram e autobus fermano lungo l’anello esterno dei Planty (fermate Teatr Słowackiego, Dworzec Główny, Basztowa LOT, Filharmonia).',
      openingHoursNote: 'Gli spazi esterni del Rynek e dei Planty sono accessibili 24 ore su 24; Rynek Podziemny, Galleria dei Sukiennice e Torre del Municipio osservano orari di chiusura settimanale variabili. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso alle piazze e al livello commerciale dei Sukiennice è gratuito; i musei civici (Muzeum Krakowa / Museo Nazionale) richiedono biglietto o prenotazione oraria. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumkrakowa.pl',
      accessibility: 'Superfici generalmente pianeggianti ma in parte pavimentate a ciottoli e porfido; il Rynek Podziemny dispone di ascensore, mentre le torri storiche presentano scale strette.',
      tips: 'Visitare la piazza al mattino presto per ammirarne le proporzioni prima dell’afflusso turistico e ascoltare allo scoccare di ogni ora l’Hejnał dalla Basilica di Santa Maria.',
      practicalSummary:
        'Il centro storico e il Rynek Główny sono liberamente percorribili a qualsiasi ora, mentre i musei interni (Rynek Podziemny, Sukiennice e Torre del Municipio) adottano fasce d’apertura giornaliere e giornate a ingresso gratuito regolamentate. Per la visita ai sotterranei è consigliata la prenotazione anticipata. Orari, giorni di chiusura e tariffe sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Durante i lavori archeologici sotto il Rynek tra il 2005 e il 2010 gli studiosi portarono alla luce oltre undicimila monete medievali, pattini in osso e un cimitero cristiano anteriore alla rifondazione del 1257.',
      'Secondo la tradizione popolare la pietra calcarea murata alla base della chiesa di Sant’Adalberto segnerebbe il punto esatto in cui il santo predicò intorno all’anno 997.'
    ]
  },
  {
    id: 'krk-wawel',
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
      criterion: 'Criterio (iv) — complesso monumentale della monarchia polacca sulla collina calcarea del Wawel.',
    },
    lat: 50.054,
    lon: 19.9354,
    description: {
      presentation:
        'Eretto su un promontorio calcareo alto ventidue metri sulla sponda sinistra della Vistola, il Castello Reale del Wawel rappresenta il simbolo supremo della statualità polacca e uno dei più alti capolavori del Rinascimento europeo a nord delle Alpi. Cuore della reggia è il magnifico cortile porticato a tre ordini di logge, voluto da Sigismondo I il Vecchio e disegnato da Francesco Fiorentino e Bartolomeo Berrecci. Nelle Sale di Rappresentanza e negli Appartamenti Reali del palazzo si ammirano la celebre serie degli arazzi fiamminghi di Bruxelles intrecciati in filo d’oro e argento, soffitti intagliati come quello delle "Teste" nella Sala dei Deputati, dipinti rinascimentali italiani e l’armeria con il tesoro della Corona custode della spada dell’incoronazione Szczerbiec. Sul versante occidentale della rupe si visitano inoltre i resti della rotonda preromanica dei Santi Felice e Adautto ("Wawel perduto") e la cavità carsica della Grotta del Drago (Smocza Jama).',
      historicalContext:
        'Abitata fin dal Paleolitico e fortificata già nel IX-X secolo come sede dei principi dei Vislani e poi dei primi Piast, la collina del Wawel divenne nel 1038 capitale stabile del Regno di Polonia con Casimiro I il Restauratore. Nel Trecento Ladislao I il Breve e Casimiro III il Grande ampliarono il castello gotico. Dopo l’incendio del 1499, Sigismondo I chiamò maestranze toscane trasformando la reggia medievale in un grandioso palazzo rinascimentale all’italiana. Anche dopo il trasferimento della corte a Varsavia tra il 1596 e il 1609, il Wawel restò sede di cerimonie regali. Trasformato in caserma austriaca nell’Ottocento e occupato durante la guerra da Hans Frank, fu restituito al ruolo di grande museo nazionale grazie al restauro civico avviato nel 1905.',
      artAndArchitecture:
        'Stratificazione unica di rotonda preromanica dei Santi Felice e Adautto, torre gotica "Kurza Stopka", logge rinascimentali toscano-lombarde e appartamenti barocchi.',
      visitExperience:
        'Visita articolata su più percorsi indipendenti a biglietto separato tra Sale di Rappresentanza, Appartamenti Reali privati, Tesoro e Armeria, "Wawel perduto", giardini reali e Grotta del Drago.'
    },
    highlights: [
      {
        title: 'Cortile Porticato Rinascimentale e Sale di Rappresentanza',
        detail:
          'Il cortile a tre ordini di logge ad arco ribassato e colonnine slanciate introduce agli interni reali del secondo piano. Nella Sala dei Deputati trenta teste lignee scolpite tra il 1531 e il 1535 osservano i visitatori dai cassettoni del soffitto accanto agli straordinari arazzi jagellonici.'
      },
      {
        title: 'Tesoro della Corona, Armeria e Spada Szczerbiec',
        detail:
          'Le sale voltate gotiche e rinascimentali al piano terra ospitano la celebre spada dentellata usata per l’incoronazione dei re polacchi dal 1320, armi da parata, trofei ottomani e oreficerie di corte.'
      },
      {
        title: 'Wawel Perduto e Grotta del Drago (Smocza Jama)',
        detail:
          'Il percorso archeologico sotterraneo restituisce la rotonda preromanica del X-XI secolo; sotto le mura meridionali la grotta naturale scende fino ai viali lungo la Vistola accanto alla statua bronzea del drago.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore per i percorsi del Castello (3,5–4 ore abbinando la Cattedrale)',
      locationAndAccess: 'All’estremità meridionale dello Stare Miasto (Wawel 5), raggiungibile a piedi lungo via Grodzka e via Kanonicza o dai viali lungo la Vistola.',
      publicTransport: 'Fermate tranviarie Wawel (linee 6, 8, 10, 13, 18) e Stradom sul lato sud-orientale della collina.',
      openingHoursNote: 'La collina e il cortile esterno aprono al mattino presto; ogni sezione espositiva del Castello segue orari e turni contingentati secondo la stagione. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso al colle e al cortile porticato è gratuito; ogni percorso museale del Castello prevede un biglietto orario dedicato. Verificare tariffe e aperture sul sito ufficiale.',
      officialSite: 'https://wawel.krakow.pl',
      accessibility: 'Il colle è raggiungibile tramite rampe pedonali e gli edifici principali del Castello dispongono di ascensori; alcune torri storiche e la Grotta del Drago presentano scale ripide e strette.',
      tips: 'Acquistare con largo anticipo online i biglietti orari per gli Appartamenti Reali e il Tesoro della Corona, poiché la capienza giornaliera si esaurisce rapidamente.',
      practicalSummary:
        'Il Castello Reale del Wawel ha biglietteria e orari distinti rispetto all’adiacente Cattedrale. L’accesso alle gallerie coperte avviene per fasce orarie contingentate e con deposito obbligatorio di zaini voluminosi. Orari, giorni di chiusura e tariffe aggiornate sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Per salvaguardare i preziosi arazzi reali del XVI secolo durante la Seconda guerra mondiale, essi furono imbarcati segretamente su una chiatta lungo la Vistola nel settembre 1939 e custoditi in Canada fino al 1961.',
      'Una leggenda moderna diffusa tra gli appassionati attribuisce alla collina del Wawel la presenza di uno dei sette "chakra" energetici della Terra, benché storici e autorità della Cattedrale ne smentiscano ogni fondamento.'
    ],
    nearbyPlaceIds: ['krk-cattedrale-wawel', 'krk-rynek-glowny', 'krk-pietro-paolo-kanonicza']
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
      criterion: 'Criterio (iv) — santuario nazionale della Polonia, cattedrale delle incoronazioni e pantheon dei re polacchi sulla collina del Wawel.',
    },
    lat: 50.0546,
    lon: 19.9355,
    description: {
      presentation:
        'Santuario nazionale della Polonia per quasi un millennio e cuore spirituale della Collina del Wawel, la Cattedrale dei Santi Stanislao e Venceslao fu dal 1320 al 1734 il luogo ufficiale delle incoronazioni dei re polacchi e ne custodisce ancora oggi i grandiosi monumenti funebri. Attorno all’austera navata gotica in pietra calcarea e mattoni si innestano diciotto cappelle laterali che compongono un vero compendio dell’architettura europea dal Romanico al Neoclassicismo. Spiccano al centro della chiesa l’altare-mausoleo barocco con la cassa argentea di San Stanislao, i sarcofagi scolpiti da Veit Stoss e da maestri toscani, e soprattutto la celebre Cappella di Sigismondo dalla cupola a squame d’oro, capolavoro assoluto del Rinascimento italiano fuori d’Italia. Sotto il pavimento si visita la suggestiva Cripta di San Leonardo dell’XI-XII secolo con le tombe dei sovrani, dei poeti romantici Adam Mickiewicz e Juliusz Słowacki e degli eroi nazionali, mentre nella torre nord è custodita la monumentale Campana di Sigismondo del 1520.',
      historicalContext:
        'Consacrata nel 1364 sotto re Casimiro III il Grande dopo l’impulso di Ladislao I il Breve, l’attuale basilica è la terza cattedrale eretta sullo stesso sperone roccioso dopo due precedenti edifici romanici dei secoli XI e XII (di cui sopravvive l’intatta Cripta di San Leonardo). Al centro del transetto sorge la confessione con le spoglie di San Stanislao, vescovo di Cracovia martirizzato nel 1079 per ordine di re Boleslao II e canonizzato nel 1253 come patrono del Paese. Tra il 1519 e il 1533 il fiorentino Bartolomeo Berrecci eresse per Sigismondo I il Vecchio la Cappella di Sigismondo, trasformando il Wawel nel faro del Rinascimento centro-europeo. In età moderna la Cattedrale accolse anche le spoglie dei grandi poeti romantici in esilio, di Tadeusz Kościuszko e di Józef Piłsudski, e vide qui celebrata la prima messa di Karol Wojtyła nel novembre 1946.',
      artAndArchitecture:
        'Basilica gotica trecentesca circondata da diciotto cappelle di epoche diverse: spiccano la Cripta romanica di San Leonardo, il monumento gotico in marmo rosso di Casimiro IV scolpito da Veit Stoss e la Cappella rinascimentale di Sigismondo di Bartolomeo Berrecci.',
      visitExperience:
        'Percorso sacro e artistico in tre tappe collegate dal biglietto unico: navata centrale con le cappelle e il mausoleo di San Stanislao, discesa alle Cripte Reali sotterranee e salita lungo la scala lignea fino alla Campana di Sigismondo (più l’adiacente Museo Cattedrale).'
    },
    highlights: [
      {
        title: 'Cappella di Sigismondo (Kaplica Zygmuntowska)',
        detail:
          'Progettata tra il 1519 e il 1533 dal fiorentino Bartolomeo Berrecci e sormontata da un’inconfondibile cupola a squame dorate, racchiude sotto un perfetto impianto a pianta centrale i monumenti sepolcrali in marmo rosso di Sigismondo I e Sigismondo II Augusto.'
      },
      {
        title: 'Mausoleo di San Stanislao, Sarcofagi Reali e Cripta di San Leonardo',
        detail:
          'Al centro della crociera il baldacchino barocco in marmo nero e bronzo dorato protegge la cassa seicentesca d’argento con le reliquie del patrono di Polonia; sotto il pavimento la cripta romanica conserva i sepolcri reali, tra cui quello di Giovanni III Sobieski.'
      },
      {
        title: 'Torre della Campana di Sigismondo e Museo Cattedrale',
        detail:
          'Salendo le antiche scale in legno della torre nord si raggiunge la Campana di Sigismondo (Dzwon Zygmunta), fusa nel 1520 con circa 12,6 tonnellate complessive e suonata ancora oggi a mano da otto-dodici campanari nelle maggiori solennità nazionali e religiose.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore (navata, Cripte Reali, Torre della Campana e Museo Cattedrale)',
      locationAndAccess: 'Sul lato settentrionale della piazza centrale della Collina del Wawel, subito a fianco del Castello Reale.',
      publicTransport: 'Fermate tranviarie Wawel (linee 6, 8, 10, 13, 18) e Stradom sul versante sud-orientale del colle.',
      openingHoursNote: 'Aperta per la visita turistica dal lunedì al sabato e la domenica pomeriggio dopo le funzioni liturgiche; chiusa alle visite durante le celebrazioni solenni. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso alla navata centrale per la preghiera è libero; il percorso turistico completo con Tombe Reali, Campana di Sigismondo e Museo della Cattedrale richiede biglietto acquistabile di fronte al sagrato. Verificare sul sito ufficiale.',
      officialSite: 'https://katedra-wawelska.pl',
      accessibility: 'La navata principale è raggiungibile tramite rampa senza scalini, mentre le Cripte Reali e la salita nella Torre di Sigismondo comportano passaggi stretti e ripide scale storiche in pietra e legno.',
      tips: 'È richiesto un abbigliamento decoroso e il rispetto del silenzio all’interno della basilica (nelle aree sacre vigono limitazioni fotografiche); per la Campana di Sigismondo seguire l’ingresso dedicato accanto alla sacrestia.',
      practicalSummary:
        'La Cattedrale del Wawel adotta biglietteria e orari propri, separati da quelli del Castello Reale. È aperta alle visite tutti i giorni (la domenica soltanto nel pomeriggio), con accesso libero alla sola zona di preghiera e biglietto unico per Cripte Reali, Campana di Sigismondo e Museo. Verificare orari liturgici e tariffe sul sito ufficiale.'
    },
    curiosities: [
      'Una tradizione cracoviana assicura che toccare con la mano sinistra il battaglio in ferro della Campana di Sigismondo porti fortuna e garantisca il ritorno a Cracovia (o un matrimonio felice).',
      'Sulla catena appesa vicino all’ingresso occidentale pendono tre grandi ossa fossili — in realtà resti preistorici di mammut e balena — che secondo una leggenda medievale proteggerebbero la cattedrale finché rimarranno intatte.'
    ],
    nearbyPlaceIds: ['krk-wawel', 'krk-rynek-glowny', 'krk-pietro-paolo-kanonicza']
  },
  {
    id: 'krk-kazimierz-sinagoga',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Kazimierz (quartiere ebraico)',
    namePl: 'Kazimierz',
    zone: 'Cracovia (Kraków)',
    type: 'quartiere',
    stars: 2,
    categories: ['storico', 'religioso', 'artistico'],
    lat: 50.0513,
    lon: 19.9462,
    description: {
      presentation:
        'Fondato come città regia autonoma nel XIV secolo e poi integrato in Cracovia, Kazimierz custodisce una delle testimonianze più intense della storia ebraica dell’Europa centro-orientale insieme a monumentali chiese gotiche e barocche della comunità cristiana. Nel settore orientale gravitano intorno a via Szeroka — un tempo fulcro della vita rabbinica e mercantile — ben sette sinagoghe storiche sopravvissute alle distruzioni belliche, tra cui la Sinagoga Vecchia (Stara Synagoga), oggi sede museale sulla cultura ebraica cracoviana, e la Sinagoga Remuh con il contiguo cimitero rinascimentale delle matzevot scolpite. A ovest di via Krakowska si aprono invece la vasta Piazza Wolnica, dominata dall’antico municipio diventato Museo Etnografico, e le imponenti basiliche del Corpus Domini e di Santa Caterina. Oggi Kazimierz affianca luoghi di memoria e raccoglimento a librerie indipendenti, caffè storici, cortili di gallerie d’arte su via Józefa e la vivace Plac Nowy.',
      historicalContext:
        'Istituita nel 1335 da re Casimiro III il Grande su un’isola allora cinta da due rami della Vistola, la città di Kazimierz accolse dal 1495 gli ebrei trasferiti da Cracovia per decreto di Giovanni I Alberto nell’Oppidum Judaeorum recintato intorno a via Szeroka. Qui fiorì nel Cinquecento una comunità celebre in tutto il mondo ashkenazita grazie al rabbino e filosofo Moshe Isserles (detto Remuh). Incorporata in Cracovia nel 1800 e privata dello scudo fluviale nel XIX secolo con il riempimento dell’antico ramo della Vistola lungo l’attuale Planty Dietlowskie, la zona contava prima del 1939 oltre sessantamila abitanti ebrei. Nel marzo 1941 l’occupante tedesco ne deportò la popolazione nel ghetto di Podgórze e successivamente nei campi di sterminio. Dopo decenni di abbandono postbellico, dal 1988 il quartiere è rinato anche grazie al Festival della Cultura Ebraica.',
      artAndArchitecture:
        'Convivenza di sinagoghe fortificate tardo-gotiche e rinascimentali con volte a stella, cimiteri rinascimentali e architetture gotiche cristiane di fondazione casimiriana.',
      visitExperience:
        'Passeggiata atmosferica tra vie selciate, sinagoghe storiche, cortili cinematografici e banchi gastronomici in Plac Nowy, facilmente collegata a piedi a Podgórze tramite la passerella Bernatka.'
    },
    highlights: [
      {
        title: 'Via Szeroka, Sinagoga Vecchia e Sinagoga Remuh',
        detail:
          'Sulla lunga piazza erbosa di via Szeroka si affacciano la Sinagoga Vecchia del XV secolo, ristrutturata da Matteo Gucci con soffitto a lunette e attico rinascimentale, e la piccola Sinagoga Remuh del 1557 tuttora officiata. Accanto a quest’ultima si estende l’antico cimitero del Cinquecento con la lapide venerata del rabbino Moshe Isserles.'
      },
      {
        title: 'Sinagoga Tempel e cortili di via Józefa',
        detail:
          'Costruita negli anni Sessanta dell’Ottocento in stile neomoresco e neorinascimentale, la Sinagoga Tempel colpisce per le vetrate policrome e il ricco soffitto a cassettoni dorati. Poco distante, i passaggi coperti fra via Józefa e via Meiselsa mostrano ballatoi lignei ottocenteschi immortalati anche in celebri set cinematografici.'
      },
      {
        title: 'Plac Nowy e settore cristiano di Piazza Wolnica',
        detail:
          'Al centro di Plac Nowy sorge l’Okrąglak del 1900, antico macello rituale circolare oggi noto per le bancarelle popolari e i mercatini dell’antiquariato domenicali. Verso occidente Piazza Wolnica conserva l’antico municipio e la grandiosa chiesa gotica del Corpus Domini dal ricchissimo presbiterio barocco.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3 ore per l’itinerario completo tra settore ebraico, chiese gotiche e musei',
      locationAndAccess: 'A sud-est del Wawel lungo via Stradomska e via Krakowska, raggiungibile in 15 minuti a piedi dal Rynek Główny.',
      publicTransport: 'Fermate tram Pl. Wolnica, Miodowa e Starowiślna (linee 3, 6, 8, 10, 13, 18, 24).',
      openingHoursNote: 'Il quartiere è sempre accessibile; sinagoghe e cimiteri storici chiudono per lo Shabbat (dal venerdì pomeriggio e per tutto il sabato) e nelle festività ebraiche. Verificare sul sito ufficiale.',
      ticketsNote: 'La passeggiata urbana è gratuita; la Sinagoga Vecchia (Muzeum Krakowa) e il complesso Remuh, Tempel, Isaac e Kupa richiedono biglietti d’ingresso separati. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumkrakowa.pl',
      accessibility: 'Vie per lo più pianeggianti con marciapiedi stretti e selciato storico; alcuni ingressi alle sinagoghe hanno piccoli gradini d’accesso.',
      tips: 'Pianificare la visita alle sinagoghe tra domenica e venerdì mattina evitando il sabato, e indossare un abbigliamento rispettoso (copricapo disponibile all’ingresso per gli uomini nelle sinagoghe attive).',
      practicalSummary:
        'Kazimierz è visitabile liberamente a ogni ora, ma le sinagoghe e il cimitero Remuh osservano rigorosamente la chiusura del sabato e delle ricorrenze religiose ebraiche, oltre ad orari differenziati rispetto ai musei civici. Prezzi dei biglietti singoli o cumulativi per gli edifici storici sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Steven Spielberg scelse i cortili autentici di Kazimierz, in particolare il passaggio tra ul. Józefa 12 e ul. Meiselsa, per girare molte scene di "Schindler’s List" nel 1993.',
      'Il nome "Plac Nowy" è chiamato ancora oggi dai cracoviani "Plac Żydowski" (Piazza Ebraica) in memoria del mercato popolare attivo prima della guerra.'
    ]
  },
  {
    id: 'krk-basilica-santa-maria',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Basilica di Santa Maria',
    namePl: 'Kościół Mariacki',
    zone: 'Cracovia (Kraków)',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 50.0617,
    lon: 19.9394,
    description: {
      presentation:
        'Affacciata sull’angolo nord-orientale del Rynek Główny con due torri asimmetriche divenute la sagoma più riconoscibile di Cracovia, la Basilica Arcipretale dell’Assunzione di Maria (Kościół Mariacki) è uno dei massimi capolavori del gotico centroeuropeo. La torre settentrionale più alta, detta Hejnalica (82 metri) e coronata da una guglia tardo-gotica e da una corona dorata, fungeva da torre civica di avvistamento; da essa, ogni ora allo scoccare esatto, un trombettiere suona ai quattro punti cardinali il celebre Hejnał Mariacki, brano interrotto bruscamente a metà nota. Varcato l’ingresso, l’occhio è rapito dal contrasto tra l’intenso azzurro stellato delle volte dipinte nell’Ottocento da Jan Matejko e dai suoi allievi (tra cui Stanisław Wyspiański e Józef Mehoffer) e lo sfolgorante Polittico di Veit Stoss (Wit Stwosz), il più grande altare ligneo gotico al mondo, scolpito tra il 1477 e il 1489.',
      historicalContext:
        'Eretta sui resti di una chiesa romanica precedente distrutta durante l’incursione tartara del 1241, l’attuale basilica sorse tra la fine del XIII e il XIV secolo per volontà del vescovo Iwo Odrowąż e del patriziato borghese di Cracovia, in una sorta di nobile competizione civica con la Cattedrale reale sul Wawel. Il presbiterio fu completato intorno al 1365 da Mikołaj Wierzynek e le tre navate gotiche entro il 1397. Nel 1477 il consiglio cittadino chiamò da Norimberga il maestro scultore Veit Stoss per sostituire l’altare precedente crollato: in dodici anni egli intagliò oltre duecento figure in legno di tiglio alte fino a 2,8 metri. Requisito dai nazisti nel 1939 e nascosto a Norimberga, il polittico fu recuperato nel 1946 dallo storico dell’arte Karol Estreicher e ricollocato nel presbiterio.',
      artAndArchitecture:
        'Architettura gotica in mattoni di tradizione baltico-polacca con altissimo presbiterio illuminato da vetrate trecentesche, integrata da policromie neogotiche di scuola matejkiana e sculture di Veit Stoss.',
      visitExperience:
        'L’ingresso turistico avviene separatamente da quello dei fedeli in preghiera; la cerimonia solenne dell’apertura dei battenti del polittico ligneo scandisce la tarda mattinata.'
    },
    highlights: [
      {
        title: 'Altare maggiore di Veit Stoss (Ołtarz Wita Stwosza)',
        detail:
          'Alto tredici metri e largo undici, il pentittico scolpito in legno di tiglio secolare e quercia raffigura nella cassa centrale la Dormizione e l’Assunzione di Maria tra apostoli dal realismo anatomico impressionante. Ogni giorno feriale intorno a mezzogiorno le ante esterne vengono aperte con rito solenne.'
      },
      {
        title: 'Volte di Jan Matejko e vetrate medievali',
        detail:
          'La navata centrale e il presbiterio presentano una decorazione murale policroma eseguita nel 1889–1891 su progetto di Jan Matejko, con angeli musicanti e motivi floreali su fondo blu oltremare. Alle spalle dell’altare brillano preziose vetrate gotiche originali della fine del Trecento.'
      },
      {
        title: 'Torre Hejnalica e Hejnał Mariacki',
        detail:
          'Dalla finestra più alta della torre maggiore, raggiungibile in stagione calda con salita lungo stretti gradini lignei, i vigili del fuoco suonano l’antico richiamo dell’Hejnał ogni ora di tutto l’anno. La vista dall’alto abbraccia l’intero tappeto di tetti del Rynek e la Vistola.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti per la basilica (1 ora e mezza con salita alla torre Hejnalica)',
      locationAndAccess: 'Su Plac Mariacki, nell’angolo nord-est del Rynek Główny, a dieci minuti a piedi dalla stazione centrale.',
      publicTransport: 'Fermate tram Teatr Słowackiego o Poczta Główna a circa cinque minuti a piedi lungo i Planty.',
      openingHoursNote: 'Aperta alle visite turistiche dalle tarda mattinata fino al tardo pomeriggio (domenica solo nel pomeriggio dopo le messe); la torre osserva aperture stagionali limitate. Verificare sul sito ufficiale.',
      ticketsNote: 'I biglietti d’ingresso turistico ("cegiełka") si acquistano presso il punto informativo in Plac Mariacki 7 sul lato opposto alla facciata; ingresso gratuito per la preghiera dall’entrata principale. Verificare sul sito ufficiale.',
      officialSite: 'https://mariacki.com',
      accessibility: 'La navata visitabile al piano terra è accessibile con rampa laterale dall’ingresso turistico; la salita alla torre Hejnalica comporta oltre duecento gradini stretti non accessibili.',
      tips: 'Presentarsi almeno venti minuti prima dell’orario di apertura delle ante dell’altare di Veit Stoss per osservare la scena dal corridoio centrale.',
      practicalSummary:
        'La visita turistica alla navata della Basilica di Santa Maria è consentita esclusivamente negli orari non liturgici tramite ingresso dedicato con biglietto-offerta ritirabile presso l’ufficio di Plac Mariacki 7. Anche l’accesso alla torre Hejnalica richiede biglietto separato ed è soggetto a condizioni meteo e capienza. Orari esatti e tariffe vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La brusca interruzione della melodia dell’Hejnał ricorda la leggenda di una sentinella cracoviana trafitta alla gola da una freccia tartara durante l’assedio del XIII secolo mentre dava l’allarme alla città.',
      'Le ante dell’altare di Veit Stoss poggiano su legno di quercia tagliato intorno al 1477, mentre le statue più grandi sono ricavate da tronchi di tiglio vecchi di cinquecento anni al momento dell’intaglio.'
    ]
  },
  {
    id: 'krk-fabbrica-schindler',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Fabbrica Oskar Schindler',
    namePl: 'Fabryka Emalia Oskara Schindlera',
    zone: 'Podgórze',
    type: 'museo',
    stars: 2,
    categories: ['storico'],
    lat: 50.0475,
    lon: 19.9617,
    description: {
      presentation:
        'Situata nell’ex stabilimento di articoli smaltati Deutsche Emailwarenfabrik (DEF) nel quartiere industriale di Zabłocie, a sud della Vistola, la Fabbrica di Oskar Schindler ospita dal 2010 una delle istituzioni storiche più autorevoli e visitate d’Europa: la mostra permanente "Cracovia sotto l’occupazione nazista 1939–1945", gestita dal Museo di Cracovia. L’allestimento immersivo ricostruisce non soltanto la vicenda dell’imprenditore tedesco Oskar Schindler — che salvò oltre millecento lavoratori ebrei della lista impiegandoli nello stabilimento e trasferendoli poi a Brünnlitz — ma l’intera tragedia quotidiana della città occupata. Attraverso quarantacinque sale scenografiche, il visitatore attraversa la Cracovia vivace della Seconda Repubblica prima del settembre 1939, l’arrivo della Wehrmacht, le persecuzioni del Governatorato Generale guidato da Hans Frank, l’istituzione del ghetto di Podgórze, la resistenza clandestina dell’Armia Krajowa e l’ingresso dell’Armata Rossa nel gennaio 1945. Nell’edificio si conserva ancora lo studio autentico di Schindler con l’installazione simbolica delle pentole smaltate prodotte dagli operai.',
      historicalContext:
        'Sorta nel 1937 come fabbrica ebraica di stoviglie "Rekord", l’azienda venne rilevata nel novembre 1939 dall’industriale dei Sudeti Oskar Schindler, membro del partito nazista giunto a Cracovia in cerca di profitti bellici. Con l’aiuto fondamentale del contabile ebreo Itzhak Stern, Schindler trasformò la DEF in uno spazio protetto dichiarando indispensabile per lo sforzo bellico la propria manodopera ebraica, sottraendola alle selezioni mortali del vicino campo di Płaszów diretto da Amon Göth. Nell’autunno 1944 riuscì a ottenere il trasferimento dei suoi operai in Moravia, salvandone oltre millecento dalle camere a gas. Nel 1993 il romanzo di Thomas Keneally e il film di Steven Spielberg resero nota la storia in tutto il mondo, portando il Comune di Cracovia a trasformare l’ex palazzo amministrativo in museo civico.',
      artAndArchitecture:
        'Architettura industriale razionalista degli anni Trenta integrata da un allestimento museografico teatrale basato su documenti originali, proiezioni storiche, fotografie d’epoca e ambienti ricostruiti.',
      visitExperience:
        'Percorso cronologico densissimo che alterna ricostruzioni ambientali (tram occupato, strada del ghetto, ufficio di Schindler) a testimonianze filmate dei sopravvissuti.'
    },
    highlights: [
      {
        title: 'Ufficio di Oskar Schindler e Arco dei Sopravvissuti',
        detail:
          'Conservato nella sede amministrativa originale, l’ufficio di Schindler mantiene arredi d’epoca e documenti del personale accanto a una grande teca vitrea ricolma delle pentole smaltate prodotte nella fabbrica. Le pareti vetrate dell’atrio espongono i nomi e i volti dei lavoratori salvati.'
      },
      {
        title: 'Ricostruzione della vita cittadina e del ghetto di Podgórze',
        detail:
          'Una serie di sale evocative riproduce un’edicola, una bottega fotografica, un vagone del tram segregato e il muro a forma di lapidi ebraiche che dal marzo 1941 chiuse il vicino ghetto di Podgórze. Ogni ambientazione è corredata da memorie scritte e audio originali in più lingue.'
      },
      {
        title: 'Sezione dedicata a Płaszów e alla resistenza clandestina',
        detail:
          'Le ultime sale affrontano il terrore nel campo di lavoro e concentramento di Płaszów, distante pochi chilometri, insieme alle attività della stampa segreta e del governo clandestino polacco fino alla fine dell’occupazione tedesca.'
      }
    ],
    practical: {
      recommendedTime: '2–2,5 ore per la mostra permanente (consigliata audioguida o visita guidata)',
      locationAndAccess: 'In ul. Lipowa 4 nel quartiere Zabłocie/Podgórze, a circa 2,5 km dal Rynek Główny e subito accanto al Museo d’Arte Contemporanea MOCAK.',
      publicTransport: 'Fermata tram Plac Bohaterów Getta o Zabłocie (linee 3, 9, 24, 50) oppure treno suburbano SKA fino alla stazione Kraków Zabłocie (5 minuti a piedi).',
      openingHoursNote: 'Aperto tutti i giorni con orario ridotto il lunedì (giorno spesso dedicato all’ingresso gratuito su prenotazione); chiuso il primo martedì del mese. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso è rigorosamente a fasce orarie con capienza limitata: i biglietti vanno acquistati con settimane di anticipo online o presso la biglietteria. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumkrakowa.pl',
      accessibility: 'Museo completamente accessibile tramite rampe e ascensori tra i vari piani; presenti servizi igienici dedicati e disponibilità di sedie a rotelle all’ingresso.',
      tips: 'Abbinare la visita a una breve passeggiata fino a Plac Bohaterów Getta (Monumento delle Sedie Vuote) e al frammento autentico del muro del ghetto in via Lwowska 25.',
      practicalSummary:
        'L’accesso alla Fabbrica di Oskar Schindler è contingentato con ingresso a orario fisso e presenta quasi sempre il tutto esaurito in giornata nei mesi primaverili ed estivi. La mostra richiede attenzione emotiva e almeno due ore di permanenza; sono disponibili audioguide in italiano. Orari aggiornati, giorni di chiusura mensili e costi dei biglietti vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il museo non è un semplice set cinematografico: tutte le sale di "Schindler’s List" vennero in realtà girate in altre location della città o ricostruite a Płaszów, mentre l’edificio di via Lipowa 4 ospita oggi l’autentico complesso amministrativo originale.',
      'Proprio alle spalle della Fabbrica di Schindler sorge l’ex capannone trasformato dal 2011 nel MOCAK, il principale museo di arte contemporanea della Piccola Polonia.'
    ]
  },
  {
    id: 'cracov-museo-nazionale',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Museo Nazionale',
    namePl: 'Muzeum Narodowe',
    zone: 'Cracovia (Kraków)',
    type: 'museo',
    stars: 1,
    categories: ['artistico'],
    lat: 50.06,
    lon: 19.9239,
    description: {
      presentation:
        'Istituito nel 1879 come primo museo pubblico della nazione polacca priva allora d’indipendenza politica, il Museo Nazionale di Cracovia (Muzeum Narodowe w Krakowie) raccoglie circa novecentomila opere distribuite tra il monumentale Edificio Principale (Gmach Główny) affacciato sui grandi prati di Błonia e una costellazione di sedi storiche di straordinaria ricchezza. Nella sede centrale modernista in Aleja 3 Maja sono esposte le collezioni permanenti di arte decorativa, armi e uniformi polacche ("Armi e Colori") e la grande Galleria dell’Arte Polacca del XX e XXI secolo, con opere di Stanisław Wyspiański, Olga Boznańska, Tamara de Lempicka, Tadeusz Kantor e Alina Szapocznikow. Fa inoltre capo al Museo Nazionale il celebratissimo Museo dei Principi Czartoryski in via św. Jana, custode della "Dama con l’ermellino" di Leonardo da Vinci e di capolavori di Rembrandt van Rijn, insieme alla già citata Galleria dell’Ottocento ai Sukiennice e alle case-museo di Jan Matejko, Józef Mehoffer e Stanisław Wyspiański.',
      historicalContext:
        'La fondazione fu decretata dal Consiglio Comunale di Cracovia il 7 ottobre 1879 in occasione del giubileo letterario di Józef Ignacy Kraszewski, grazie soprattutto alla generosa donazione del pittore Henryk Siemiradzki, che offrì le "Torce di Nerone" per inaugurare la pinacoteca nazionale nei rinnovati locali superiori dei Sukiennice. Nel 1934 iniziò la costruzione del solenne Edificio Principale su progetto di Adolf Szyszko-Bohusz e altri architetti modernisti, poi interrotta dall’occupazione tedesca durante la quale il fabbricato servì da casinò militare. Completato nel 1989 e profondamente rinnovato negli anni Duemila, l’ente ha poi assorbito nel 2016 le collezioni e gli immobili della Fondazione dei Principi Czartoryski acquisiti dallo Stato polacco.',
      artAndArchitecture:
        'Edificio Principale in stile monumentalismo classicista-modernista tra le due guerre, affiancato da palazzi storici, antiche dimore d’artista e la sede neogotico-rinascimentale dei Principi Czartoryski.',
      visitExperience:
        'Visita modulabile secondo gli interessi tra l’Edificio Principale ai margini dei Błonia e le sedi distaccate nel centro storico.'
    },
    highlights: [
      {
        title: 'Museo dei Principi Czartoryski e Leonardo da Vinci',
        detail:
          'Rinnovato e riaperto in via św. Jana 19, è una delle sedi di punta del Museo Nazionale e custodisce in una sala oscurata dedicata la "Dama con l’ermellino" (Cecilia Gallerani) dipinta da Leonardo da Vinci intorno al 1489. Accanto al dipinto brillano il "Paesaggio con il buon samaritano" di Rembrandt e cimeli reali polacchi.'
      },
      {
        title: 'Galleria dell’Arte Polacca XX-XXI secolo nel Gmach Główny',
        detail:
          'Al secondo piano dell’Edificio Principale si segue l’evoluzione artistica polacca dalla Giovane Polonia simbolista di Malczewski e Wyspiański fino alle avanguardie costruttiviste di Katarzyna Kobro e alle installazioni contemporanee. Una sezione parallela documenta la storia militare e l’oreficeria.'
      },
      {
        title: 'Case-museo della Giovane Polonia e del Novecento',
        detail:
          'Fanno parte della rete la casa-atelier del grande pittore storico Jan Matejko in via Floriańska, la dimora liberty di Józef Mehoffer con giardino segreto e la sede dedicata a Stanisław Wyspiański vicino ai Błonia, ricchissima di vetrate, pastelli e progetti teatrali.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore per la sede principale (altre 1,5 ore per il Museo Czartoryski)',
      locationAndAccess: 'Edificio Principale in Aleja 3 Maja 1 davanti al parco Błonia (15 minuti a piedi dal Rynek); le sedi distaccate sono nello Stare Miasto.',
      publicTransport: 'Fermata tram e autobus Muzeum Narodowe (linee 6, 20 e autobus 144, 173, 194, 304) proprio davanti all’Edificio Principale.',
      openingHoursNote: 'Generalmente chiuso il lunedì; il martedì offre spesso ingresso gratuito alle collezioni permanenti (escluse alcune mostre temporanee e limitazioni orarie ai Czartoryski). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti singoli per ciascuna sede o abbonamenti cumulativi per più filiali del Museo Nazionale validi più giorni. Verificare sul sito ufficiale.',
      officialSite: 'https://mnk.pl',
      accessibility: 'L’Edificio Principale e il Museo Czartoryski dispongono di ascensori, rampe d’accesso, servizi adattati e guide tattili.',
      tips: 'Se si desidera vedere la "Dama con l’ermellino", prenotare in anticipo il biglietto dedicato per il Museo dei Principi Czartoryski e ricordare che gli ingressi sono contingentati.',
      practicalSummary:
        'Le filiali del Museo Nazionale di Cracovia sono aperte dal martedì alla domenica con chiusura settimanale il lunedì e orari che possono variare tra sede principale e case-museo storiche. Le collezioni permanenti godono sovente dell’ingresso libero il martedì secondo le disposizioni vigenti. Orari aggiornati, disponibilità delle sedi e prezzi vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il martedì sera dopo l’annessione della collezione Czartoryski, lo Stato polacco acquisì nel dicembre 2016 l’intera raccolta di circa ottantaseimila oggetti museali e duecentocinquantamila documenti librari per cento milioni di euro.',
      'Il grande prato di Błonia proprio davanti al Museo Principale è uno dei più vasti pascoli comunali urbani d’Europa, con quasi quarantotto ettari protetti da secoli contro ogni edificazione.'
    ]
  },
  {
    id: 'wieliczka-miniera',
    cityId: 'wieliczka',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Miniera di sale di Wieliczka',
    namePl: 'Kopalnia Soli',
    zone: 'Dintorni di Cracovia',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Miniere reali di sale di Wieliczka e Bochnia',
      year: 1978,
      criterion: 'Criterio (iv) — giacimento di salgemma sfruttato ininterrottamente dal XIII secolo (estensione 2013).',
    },
    lat: 49.983,
    lon: 20.0558,
    description: {
      presentation:
        'A soli quindici chilometri a sud-est di Cracovia, la Miniera di sale di Wieliczka dischiude un mondo ipogeo straordinario scavato dall’uomo nell’arco di sette secoli fino a oltre trecento metri di profondità. Tra quasi duecentocinquanta chilometri di gallerie su nove livelli sotterranei, il percorso turistico canonico scende a piedi per centotrentacinque metri attraverso decine di camere collegate da cunicoli foderati in travi di larice e abete, laghi sotterranei saturi di salamoia verdazzurra e spettacolari architetture ricavate interamente nei blocchi di salgemma grigio. I minatori, profondamente devoti, scolpirono nei secoli non solo macchine lignee per il sollevamento, ma anche statue mitologiche, bassorilievi, lampadari di cristalli purissimi e cappelle illuminate da luci calde, culminando nella celeberrima Cappella di Santa Kinga. La parte terminale del percorso conduce inoltre nel Museo delle Saline di Cracovia sotterraneo e nella grande camera Michałowice, sostenuta da un’ardita selva di puntelli in legno.',
      historicalContext:
        'Lo sfruttamento della salamoia affiorante a Wieliczka risale già al Neolitico, ma la prima estrazione sotterranea del salgemma in blocchi risale agli anni Ottanta del XIII secolo, poco dopo la scoperta a Bochnia. Nel 1368 re Casimiro III il Grande emanò lo Statuto delle Saline di Cracovia, organizzando il monopolio regio ("Żupy Krakowskie") che arrivò a finanziare un terzo delle entrate della corona polacca e la stessa costruzione dell’Università Jagellonica. Tra i celebri visitatori storici figurarono Niccolò Copernico nel 1493, Johann Wolfgang von Goethe, Fryderyk Chopin e Alexander von Humboldt. Cessata l’estrazione industriale su larga scala nel 1996 per proteggere il monumento dalle infiltrazioni d’acqua, la miniera fu iscritta già nel 1978 nella prima lista UNESCO.',
      artAndArchitecture:
        'Ingegneria mineraria medievale e moderna su nove livelli con travature lignee a incastro, argani equini (kieraty) e scultura sacra e allegorica in salgemma monocromo.',
      visitExperience:
        'Visita guidata obbligatoria in gruppo linguistico (anche in italiano) di circa tre chilometri con discesa iniziale di circa ottocento gradini e risalita finale in ascensore minerario.'
    },
    highlights: [
      {
        title: 'Camere scolpite e argani storici',
        detail:
          'Lungo il Percorso Turistico si attraversano ambienti monumentali come la Camera di Niccolò Copernico, con la statua scolpita nel 1973, e la Camera di Casimiro il Grande con un gigantesco argano in legno un tempo trainato da cavalli che vivevano stabilmente sottoterra.'
      },
      {
        title: 'Laghi salini sotterranei e Camera Weimar',
        detail:
          'In diverse cavità l’acqua ad altissima concentrazione salina forma bacini immobili color smeraldo nei quali si specchiano le volte in legno e le pareti cristalline. Nella Camera Weimar i giochi di luce si accompagnano alle note di Chopin.'
      },
      {
        title: 'Camera Michałowice e Museo delle Saline sotterraneo',
        detail:
          'Alta trentacinque metri e scavata alla fine del Seicento, la Camera Michałowice è sostenuta da monumentali tralicci di legno disposti a castello. Al termine del percorso le sale museali al terzo livello espongono carrelli, utensili medievali, un corno da bevuta del XVI secolo e grandi cristalli di halite.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3 ore per il Percorso Turistico completo',
      locationAndAccess: 'In ul. Daniłowicza 10 nel centro di Wieliczka, facilmente raggiungibile in auto tramite la tangenziale sud A4 o la strada 94 da Cracovia.',
      publicTransport: 'Treno suburbano SKA1 dalla stazione Kraków Główny fino a Wieliczka Rynek-Kopalnia (20 minuti, poi 4 minuti a piedi) oppure autobus urbano 304 da Cracovia.',
      openingHoursNote: 'Aperta tutti i giorni tranne poche festività maggiori; partenze dei tour in lingua italiana a orari fissi più volte al giorno. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti obbligatori con fascia oraria e lingua pre-assegnata, separati tra Percorso Turistico classico e Percorso Minerario. Verificare sul sito ufficiale.',
      officialSite: 'https://www.kopalnia.pl',
      accessibility: 'Il percorso standard comprende circa ottocento gradini in discesa e non è idoneo a sedie a rotelle; è disponibile su prenotazione anticipata un itinerario dedicato accessibile tramite ascensore dal pozzo Regis.',
      tips: 'Portare un maglione o una giacca leggera anche in piena estate perché sottoterra la temperatura oscilla costantemente tra i 17 e i 18 gradi, e indossare scarpe chiuse comminando agevolmente.',
      practicalSummary:
        'L’ingresso nella Miniera di Wieliczka avviene esclusivamente in gruppo con guida autorizzata a orario prenotato; i tour in italiano partono con frequenza ridotta rispetto a quelli inglesi o polacchi ed è essenziale prenotare online con anticipo. Nel sottosuolo sono presenti servizi igienici e un ristorante al termine del giro. Orari delle visite italiane e tariffe aggiornate sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'A centotrentacinque metri di profondità è attivo anche un sanatorio sotterraneo dove il microclima puro e ricco di aerosol salino aiuta la cura di asma e allergie respiratorie.',
      'I cavalli impiegati fino al Novecento nel trasporto sotterraneo venivano calati imbragati nei pozzi da giovani e spesso trascorrevano l’intera vita lavorativa nelle scuderie sotterranee perfettamente asciutte.'
    ]
  },
  {
    id: 'wielic-cappella-di-santa-kinga',
    cityId: 'wieliczka',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Cappella di Santa Kinga',
    namePl: 'Kaplica św. Kingi',
    zone: 'miniera',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    unesco: {
      officialName: 'Miniere reali di sale di Wieliczka e Bochnia',
      year: 1978,
      criterion: 'Criterio (iv) — celebre cappella ipogea interamente scolpita nel salgemma a 101 metri di profondità.',
    },
    lat: 49.9835,
    lon: 20.0548,
    description: {
      presentation:
        'Situata a centouno metri di profondità all’interno della Miniera di sale di Wieliczka, la Cappella di Santa Kinga (Kaplica św. Kingi) è la più grande chiesa sotterranea al mondo scavata interamente in un unico giacimento salino e costituisce il momento culminante del Percorso Turistico. Lunga cinquantaquattro metri, larga diciotto e alta dodici, si apre davanti al visitatore da una balconata alta che lascia cogliere d’un tratto la monumentalità della navata ipogea, illuminata da cinque imponenti lampadari pendenti assemblati con cristalli purissimi di salgemma lavorati fino a simulare il vetro molato. Ogni singolo elemento decorativo — dal pavimento inciso a finti lastroni fino ai gradini della scalinata, all’altare maggiore con le reliquie della santa, alle balaustre e ai bassorilievi biblici alle pareti — è stato scolpito direttamente nella roccia grigia di halite senza ricorrere a stucchi o travi portanti. L’acustica limpida e avvolgente permette tuttora la celebrazione di messe domenicali e concerti sinfonici nel cuore della terra.',
      historicalContext:
        'Dedicata alla principessa ungherese Cunegonda (Santa Kinga), moglie del duca polacco Boleslao V il Casto e venerata come patrona dei minatori di salgemma, la cappella fu avviata nel 1896 nella camera ricavata dall’estrazione di circa ventimila tonnellate di sale verde. L’impresa artistica durò quasi settant’anni e fu portata avanti in successione da tre soli minatori scultori autodidatti: Józef Markowski, il fratello Tomasz Markowski e Antoni Wyrodek, che completarono gran parte dell’apparato decorativo tra il 1927 e il 1963. Nel 1999 papa Giovanni Paolo II canonizzò Kinga a Stary Sącz e nello stesso anno la statua del pontefice polacco in salgemma bianco fu collocata lungo la parete destra della cappella.',
      artAndArchitecture:
        'Cattedrale sotterranea scavata in halite compatta con lampadari in cristallo di sale trasparente e cicli scultorei a bassorilievo di ispirazione evangelica e rinascimentale.',
      visitExperience:
        'Raggiungibile esclusivamente lungo il Percorso Turistico della Miniera di Wieliczka dopo circa cinquanta minuti di discesa guidata.'
    },
    highlights: [
      {
        title: 'Bassorilievo dell’Ultima Cena e cicli evangelici',
        detail:
          'Sulla parete sinistra Antoni Wyrodek scolpì nel salgemma un grande bassorilievo ispirato all’Ultima Cena di Leonardo da Vinci, riuscendo a ricavare profondità prospettica grazie alle diverse sfumature minerali della roccia. Altre scene scolpite raffigurano la Natività, la strage degli innocenti e le nozze di Cana.'
      },
      {
        title: 'Altare maggiore e reliquie di Santa Kinga',
        detail:
          'Al centro del presbiterio troneggia l’altare scolpito da Józef Markowski con la statua di Santa Kinga affiancata dai santi Giuseppe e Clemente; dal 1994 una nicchia laterale custodisce un reliquiario della patrona. Sui gradini del presbiterio si svolgono tuttora matrimoni e celebrazioni religiose.'
      },
      {
        title: 'Lampadari in cristalli di salgemma',
        detail:
          'Cinque grandi lampadari suspendono dall’alta volta salina centinaia di prismi trasparenti ottenuti sciogliendo e ricristallizzando sale puro in blocchi limpidi. La loro luce calda trasforma la roccia scura grigiastra in superfici cangianti quasi argentee.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti di sosta all’interno dell’itinerario della Miniera di Wieliczka',
      locationAndAccess: 'All’interno del secondo livello della Miniera di sale di Wieliczka (ul. Daniłowicza 10), accessibile solo dall’ingresso turistico.',
      publicTransport: 'Collegamento identico alla Miniera di Wieliczka tramite treno suburbano SKA1 (fermata Wieliczka Rynek-Kopalnia) o bus 304.',
      openingHoursNote: 'Visitabile tutti i giorni durante gli orari del Percorso Turistico della Miniera; in occasione delle messe domenicali l’accesso religioso può avere regole dedicate. Verificare sul sito ufficiale.',
      ticketsNote: 'Inclusa nel biglietto standard del Percorso Turistico della Miniera di sale di Wieliczka (nessun accesso autonomo separato senza guida). Verificare sul sito ufficiale.',
      officialSite: 'https://www.kopalnia.pl',
      accessibility: 'Raggiungibile a piedi tramite le scale del Percorso Turistico o, su prenotazione preventiva per visitatori a mobilità ridotta, tramite il percorso speciale con ascensore.',
      tips: 'Approfittare dei minuti liberi concessi dalla guida al termine della spiegazione sulla balconata per fotografare sia la veduta dall’alto sia i dettagli del bassorilievo dell’Ultima Cena.',
      practicalSummary:
        'La Cappella di Santa Kinga si visita esclusivamente come tappa centrale del Percorso Turistico guidato della Miniera di sale di Wieliczka, compreso nel medesimo biglietto d’ingresso. Nei momenti di celebrazione liturgica i gruppi possono accedere soltanto alle balconate superiori senza scendere in navata. Orari dei tour, condizioni per l’accesso alle messe e tariffe sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Secondo la leggenda di fondazione, la principessa Kinga gettò il suo anello di fidanzamento nelle miniere ungheresi di Máramaros come dote per i polacchi e lo ritrovò miracolosamente nel primo blocco di salgemma estratto a Wieliczka.',
      'Il pavimento appare piastrellato ma è in realtà inciso a scalpello in un’unica massa monolitica di salgemma.'
    ]
  },
  {
    id: 'wielic-castello-di-wieliczka',
    cityId: 'wieliczka',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Castello di Wieliczka',
    namePl: 'Zamek Żupny',
    zone: 'Dintorni di Cracovia',
    type: 'castello',
    stars: 1,
    categories: ['storico'],
    lat: 49.9839,
    lon: 20.0597,
    description: {
      presentation:
        'Situato nel centro storico di Wieliczka a pochi passi dal parco di Santa Kinga e dal pozzo minerario Daniłowicz, il Castello delle Saline (Zamek Żupny) funse dal tardo Duecento fino al 1945 da quartier generale amministrativo, tesoreria ed edificio di rappresentanza delle Saline Reali di Cracovia. Oggi il complesso comprende il Palazzo Centrale, il Palazzo Settentrionale, una torre difensiva quattrocentesca e i resti restaurati delle cucine storiche in pietra, raccolti attorno a un raccolto cortile lastricato dove emerge anche la sagoma dell’antico pozzo medievale. All’interno ospita la sede in superficie del Museo delle Saline di Cracovia (Muzeum Żup Krakowskich), con una pregevole collezione di saliere preziose in argento, porcellana e cristallo provenienti da tutto il mondo, documenti originali con i sigilli reali di Casimiro III, strumenti cartografici seicenteschi di Marcin German e mostre temporanee dedicate alla storia economica e artistica dell’oro bianco polacco.',
      historicalContext:
        'Costruito alla fine del XIII secolo per volontà della corona piast a difesa e governo dell’impresa salina più redditizia del Regno, il castello venne ampliato sotto Casimiro III il Grande e fortificato con mura urbiche nel Trecento e Quattrocento. Qui risiedeva lo "żupnik", l’alto amministratore regio delle miniere di Wieliczka e Bochnia — incarico spesso affidato a banchieri e patrizi di origine italiana o tedesca come i Boner o i Morsztyn — e vi sostavano i sovrani prima di ispezionare i giacimenti. Gravemente danneggiato da un incendio provocato dai bombardamenti nel gennaio 1945, fu ricostruito tra il 1976 e il 1992 per accogliere le raccolte storiche e archeologiche delle saline, diventando dal 2013 parte integrante della zona cuscinetto e culturale legata al sito UNESCO.',
      artAndArchitecture:
        'Nucleo fortificato medievale trasformato nei secoli da aggiunte rinascimentali e neoclassiche, con sala gotica a volta costolonata e torre di guardia tre-quattrocentesca.',
      visitExperience:
        'Visita raccolta e rilassante in superficie rispetto all’affollamento della miniera, centrata sulle rare saliere da tavola storiche e sulla cartografia mineraria.'
    },
    highlights: [
      {
        title: 'Collezione delle saliere storiche',
        detail:
          'Il primo piano espositivo custodisce oltre mille saliere artistiche dal Medioevo al XX secolo, realizzate in oro, argento sbalzato, avorio, agata, maiolica di Delft e porcellane di Meissen. Ogni esemplare testimonia il valore simbolico ed economico attribuito al sale sulle tavole europee.'
      },
      {
        title: 'Sala Gotica e mappe di Marcin German',
        detail:
          'Nell’ala trecentesca coperta da volte a crociera sono esposte le celebri incisioni topografiche del geometra svedese Marcin German risalenti al 1638-1648, tra le prime mappe sotterranee scientifiche d’Europa. La sala ricostruisce l’organizzazione della cancelleria reale delle saline.'
      },
      {
        title: 'Cortile archeologico e Torre di guardia',
        detail:
          'Nel cortile interno si osservano le fondazioni delle antiche cucine che nutrivano i lavoratori della salina e le vestigia di un antico impianto per la bollitura della salamoia. Dalla torre merlata si domina il profilo dei tetti di Wieliczka.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa in abbinamento alla visita della Miniera di Wieliczka',
      locationAndAccess: 'In ul. Zamkowa 8 nel cuore di Wieliczka, a circa 350 metri a est dell’ingresso turistico della miniera.',
      publicTransport: 'Fermata ferroviaria Wieliczka Rynek-Kopalnia (5 minuti a piedi attraverso il centro) o autobus 304 da Cracovia.',
      openingHoursNote: 'Aperto dal martedì alla domenica (lunedì chiuso nei mesi invernali o con orari variabili secondo stagione); verificare gli orari aggiornati sul sito ufficiale.',
      ticketsNote: 'Biglietto autonomo economico rispetto alla miniera sotterranea; talvolta un giorno della settimana offre l’ingresso gratuito alle mostre permanenti. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.wieliczka.pl',
      accessibility: 'Il cortile e il piano terra sono agevolmente percorribili; alcuni livelli superiori e la torre storica presentano scale prive di ascensore.',
      tips: 'Ideale da visitare dopo essere risaliti dalla miniera per completare la comprensione storica senza folla.',
      practicalSummary:
        'Lo Zamek Żupny è gestito dal Museo delle Saline di Cracovia con biglietteria indipendente rispetto alla miniera turistica sotterranea e osserva generalmente la chiusura settimanale del lunedì nella stagione fredda. Le collezioni di saliere e mappe sono ben segnalate in inglese e polacco. Orari stagionali e tariffe d’ingresso vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Le storiche "Cucine del Castello" non servivano i banchetti nobiliari bensì distribuivano gratuitamente pasti caldi ai minatori poveri, ai pellegrini e ai bisognosi della città fin dal XIV secolo.',
      'Nel castello furono firmati nel 1368 gli Statuti di Casimiro il Grande, uno dei primi codici al mondo a regolare turni di lavoro, salari e assistenza medica per gli operai.'
    ]
  },
  {
    id: 'wielic-miniera-di-sale-di-bochnia',
    cityId: 'wieliczka',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Miniera di sale di Bochnia',
    namePl: 'Kopalnia Soli w Bochni',
    zone: 'Dintorni di Cracovia',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    unesco: {
      officialName: 'Miniere reali di sale di Wieliczka e Bochnia',
      year: 1978,
      criterion: 'Criterio (iv) — la più antica miniera di salgemma della Polonia (dal 1248), estensione UNESCO del 2013.',
    },
    lat: 49.9691,
    lon: 20.4172,
    description: {
      presentation:
        'A una quarantina di chilometri a est di Cracovia, la Miniera di sale di Bochnia è la più antica miniera di salgemma ancora esistente sul territorio polacco, fondata nel 1248, e dal 2013 affianca la sorella di Wieliczka nell’iscrizione unitaria al Patrimonio Mondiale UNESCO. Rispetto al percorso estremamente scenografico ma molto affollato di Wieliczka, Bochnia offre un’esperienza mineraria più autentica, raccolta e avventurosa, scandita da grandi cavità grezze dove spicca l’ingegneria estrattiva originale dal Medioevo al XX secolo. Disceso il pozzo ottocentesco Campi o Sutoris dentro l’ascensore minerario, il visitatore si sposta a bordo di un piccolo trenino elettrico su rotaia lungo la galleria August e può sperimentare, nei percorsi dedicati, perfino una traversata in barca su una camera allagata di salamoia o una notte nelle camerate sotterranee. Cuore spirituale della visita è la settecentesca Cappella di Santa Kinga, unica chiesa sotterranea al mondo attraversata dai binari della ferrovia mineraria.',
      historicalContext:
        'Sebbene la bollitura di sorgenti saline a Bochnia sia attestata già nei documenti del XII secolo (1198), il ritrovamento del primo banco compatto di salgemma nel 1248 durante lo scavo di un pozzo idrico segnò la nascita della prima vera miniera reale della Polonia, precedendo di alcuni decenni la stessa Wieliczka. Insieme costituirono le Żupy Krakowskie sotto la tutela di Casimiro III il Grande, che dotò la città di ospedali e statuti minerari d’avanguardia. Nei secoli successivi l’estrazione raggiunse oltre quattrocento metri di profondità attraverso sedici livelli. Chiusa alla produzione commerciale nel 1990 dopo quasi settecentocinquanta anni ininterrotti di scavo, nel 1995 aprì al turismo storico-terapeutico, venendo insignita del titolo di Monumento Storico Nazionale nel 2000 e del riconoscimento UNESCO nel 2013.',
      artAndArchitecture:
        'Architettura mineraria autentica caratterizzata da vasti vuoti di coltivazione sorretti da armatura in legno di abete e pino, con grande camera Ważyn alta e spettacolare cappella di Santa Kinga.',
      visitExperience:
        'Discesa diretta con ascensore da minatore a oltre duecento metri sotto il livello stradale, tratta in trenino sotterraneo e installazioni multimediali "Esposizione sotterranea".'
    },
    highlights: [
      {
        title: 'Galleria August e trenino minerario sotterraneo',
        detail:
          'Scendendo con la gabbia del pozzo Campi fino a 212 metri di profondità, i visitatori percorrono circa un chilometro a bordo dello storico trenino elettrico "Kuba", ammirando da vicino le fenditure della roccia salina e le stratificazioni geologiche dei Carpazi.'
      },
      {
        title: 'Cappella di Santa Kinga di Bochnia e percorso multimediale',
        detail:
          'Scavata a partire dal 1747 e ampliata nel XIX secolo, la cappella conserva un elegante altare ligneo, un presepe con figure mobili e l’insolito attraversamento ferroviario al centro della navata. Lungo le camere storiche proiezioni olografiche raccontano l’epoca di Casimiro il Grande e dei banchieri genovesi.'
      },
      {
        title: 'Camera Ważyn e traversata in barca nella salamoia',
        detail:
          'Lunga oltre duecentocinquanta metri, la monumentale Camera Ważyn ospita un campo sportivo sotterraneo, un punto ristoro e dormitori per chi sceglie il pernottamento a 248 metri sotto terra. Nei pacchetti ampliati una barca a spinta guida i visitatori in una camera allagata illuminata da fiaccole elettriche.'
      }
    ],
    practical: {
      recommendedTime: '3 ore per il percorso con esposizione multimediale (4 ore con traversata in barca)',
      locationAndAccess: 'Ingresso al pozzo Campi in ul. Campi 15 a Bochnia, raggiungibile in 40 minuti da Cracovia tramite l’autostrada A4 (uscita Bochnia).',
      publicTransport: 'Treni regionali diretti (SKA3 o Koleje Małopolskie) da Kraków Główny alla stazione di Bochnia in circa 35 minuti, poi 15 minuti a piedi fino al pozzo Campi.',
      openingHoursNote: 'Discese programmate a orari fissi durante tutto l’anno; i tour con guida in lingue straniere o il percorso in barca richiedono prenotazione anticipata. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti differenziati in base alla formula scelta (percorso turistico classico, percorso storico con traversata in barca, percorso naturalistico-geologico). Verificare sul sito ufficiale.',
      officialSite: 'https://kopalnia-bochnia.pl',
      accessibility: 'La discesa in ascensore elimina le lunghe scalinate iniziali tipiche di Wieliczka, tuttavia l’accesso alle barche e ai passaggi stretti ha limitazioni; verificare le opzioni per sedie a rotelle in anticipo.',
      tips: 'Prenotare online con anticipo soprattutto per il weekend e per il suggestivo percorso combinato con traversata in barca, portando abbigliamento caldo (15–17 °C costanti nel sottosuolo).',
      practicalSummary:
        'A Bochnia ogni ingresso nel sottosuolo avviene per turni di discesa dell’ascensore minerario a orari stabiliti, con forte raccomandazione di acquisto anticipato online e arrivo venti minuti prima del turno. Le guide parlano polacco e su prenotazione inglese o altre lingue con audioguida. Orari delle discese, disponibilità delle barche e costi sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il pozzo Sutoris nel centro di Bochnia, aperto nel XIII secolo, prende il nome dal termine latino per "calzolaio", richiamando forse una delle antiche confraternite o i finanziatori dello scavo.',
      'Nella Camera Ważyn funziona il campo da pallavolo e calcio a cinque più profondo d’Europa, utilizzato anche per ritiri sportivi e soggiorni scolastici notturni.'
    ]
  },
  {
    id: 'wielic-basilica-di-san-nicola-bochnia',
    cityId: 'wieliczka',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Basilica di San Nicola (Bochnia)',
    namePl: 'Bazylika św. Mikołaja',
    zone: 'Dintorni di Cracovia',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso'],
    lat: 49.9691,
    lon: 20.431,
    description: {
      presentation:
        'Situata su un lieve rialzo a ridosso della piazza del mercato di Bochnia, la Basilica Minore di San Nicola Vescovo è l’edificio sacro principale della città mineraria e un pregevole monumento dell’architettura gotica della Piccola Polonia arricchito nei secoli da opere barocche e neogotiche. La massiccia mole in mattoni e pietra arenaria colpisce per l’imponente campanile ligneo isolato a lato del sagrato — ricostruzione fedele di una celebre torre campanaria in legno distrutta nel 1987 — e per l’interno a tre navate coperto da alte volte a stella e crociere. Oltre all’altare maggiore barocco della seconda metà del Settecento, il vero fulcro di pellegrinaggio della basilica è la cappella laterale di Nostra Signora del Rosario (Matka Boża Bocheńska), ove si venera un’icona mariana seicentesca incoronata nel 1934 e tradizionalmente legata alla protezione dei minatori delle saline. Completano il complesso ricchi stalli barocchi, epitaffi di antichi amministratori delle miniere e un organo storico di grande pregio.',
      historicalContext:
        'Una prima chiesa dedicata al patrono dei mercanti e dei viaggiatori sorse probabilmente già poco dopo la concessione del diritto civico a Bochnia nel 1253. L’attuale impianto gotico a sala in laterizio fu edificato nella prima metà del XV secolo, tra il 1440 e il 1445, sotto il patronato regio e cittadino. Gravemente danneggiata durante l’invasione svedese del XVII secolo e successivamente da incendi nel 1655 e nel 1751, la chiesa subì un importante rinnovamento barocco degli interni, poi affiancato dai restauri storicisti della fine dell’Ottocento diretti dall’architetto Tadeusz Stryjeński. Nel 1998 papa Giovanni Paolo II elevò il santuario cittadino al rango di basilica minore e nel 2003 venne completata la fedele ricostruzione in legno di larice del grande campanile separato.',
      artAndArchitecture:
        'Chiesa gotica tardomedievale a tre navate con presbiterio allungato e volta stellata, abbinata ad arredi rococò-barocchi settecenteschi e al caratteristico campanile carpatico isolato in legno.',
      visitExperience:
        'Tappa tranquilla e raccolta nel centro di Bochnia, a breve passeggiata tra il mercato storico e il pozzo Sutoris della miniera.'
    },
    highlights: [
      {
        title: 'Cappella e Santuario di Nostra Signora di Bochnia',
        detail:
          'Nella cappella settentrionale è custodito il quadro seicentesco di Santa Maria del Rosario, dipinto su tela e trasferito dal distrutto convento domenicano alla fine del Settecento. Il santuario è celebre per gli ex voto dei minatori salvati dai crolli.'
      },
      {
        title: 'Campanile ligneo isolato sul sagrato',
        detail:
          'Costruito con tecnica tradizionale a incastro di tronchi senza chiodi metallici a sostituzione dello storico campanile seicentesco bruciato negli anni Ottanta, riproduce l’elegante profilo a camera di guardia aggettante tipico della Piccola Polonia.'
      },
      {
        title: 'Altare maggiore e volte tardogotiche',
        detail:
          'Il presbiterio custodisce un sontuoso altare ligneo settecentesco di bottega cracoviana affiancato da pregevoli stalli intagliati, un fonte battesimale gotico e lapidi commemorative di antichi żupnik legati alle miniere locali.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti in abbinamento al centro storico e alla miniera di Bochnia',
      locationAndAccess: 'In pl. św. Kingi 9 nel centro storico di Bochnia, a circa 200 metri dal Rynek e 1 km dal pozzo Campi della miniera.',
      publicTransport: 'Dalla stazione ferroviaria Bochnia (linee SKA3 / Koleje Małopolskie da Cracovia) si raggiunge a piedi in circa 10 minuti verso sud.',
      openingHoursNote: 'Aperta quotidianamente ai fedeli dall’alba al crepuscolo; durante le messe è opportuno limitarsi alla zona d’ingresso. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito in quanto edificio di culto attivo.',
      officialSite: 'https://mikolajbochnia.pl',
      accessibility: 'Accesso diretto dal sagrato tramite ingresso laterale senza barriere significative fino alle navate principali.',
      tips: 'Ammirare il contrasto tra la muratura in mattoni rossi della basilica e il campanile ligneo scuro passeggiando poi verso il vicino pozzo Sutoris.',
      practicalSummary:
        'La Basilica di San Nicola accoglie visitatori e pellegrini gratuitamente ogni giorno, rispettando il silenzio liturgico durante le numerose funzioni religiose parrocchiali. Non occorre prenotazione per la visita individuale. Gli orari dettagliati delle messe e l’eventuale apertura straordinaria delle cappelle sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il grande campanile ligneo sul lato della chiesa custodisce campane storiche, tra cui una delle più antiche fuse dopo i saccheggi dell’epoca delle guerre svedesi.',
      'Secondo le cronache parrocchiali del Seicento, il quadro di Santa Maria di Bochnia avrebbe versato lacrime di sangue nel 1632 davanti ai religiosi del convento domenicano.'
    ]
  },
  {
    id: 'kalwaria-zebrzydowska',
    cityId: 'wieliczka',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Kalwaria Zebrzydowska: Santuario e Calvario',
    namePl: 'Kalwaria Zebrzydowska: Santuario e Calvario',
    zone: 'Dintorni di Cracovia',
    type: 'santuario',
    stars: 2,
    categories: ['religioso', 'artistico'],
    unesco: {
      officialName: 'Kalwaria Zebrzydowska: complesso architettonico manierista e parco di pellegrinaggio',
      year: 1999,
      criterion: 'Criterio (ii)(iv) — paesaggio sacro manierista con basilica e 42 cappelle dal XVII secolo.',
    },
    lat: 49.8669,
    lon: 19.6767,
    description: {
      presentation:
        'Immerso tra i dolci rilievi precarpatici dei Beschidi di Maków a una quarantina di chilometri a sud-ovest di Cracovia, il complesso di Kalwaria Zebrzydowska rappresenta un esempio unico in Europa di "Gerusalemme simbolica" plasmata nel paesaggio naturale secondo la sensibilità manierista e controriformista. Al centro si erge la monumentale Basilica barocca di Santa Maria degli Angeli con il convento dei Padri Bernardini, da cui si irradiano oltre quaranta chilometri di sentieri boscosi punteggiati da quarantadue cappelle e chiesette isolate lungo le colline di Żar e Lanckorona, attraversate dal torrente Cedron ribattezzato come il ruscello biblico. Ciascuna edicola, costruita spesso in forme geometriche sorprendenti — a pianta di cuore, triangolo o croce greca — rappresenta una stazione della Passione di Cristo o della vita della Vergine. Ogni anno nella Settimana Santa centinaia di migliaia di pellegrini danno vita ai tradizionali Misteri della Passione lungo questi sentieri collinari rimasti quasi inalterati da quattro secoli.',
      historicalContext:
        'Il santuario nacque tra il 1600 e il 1609 per iniziativa del voivoda di Cracovia Mikołaj Zebrzydowski, che scelse la topografia dei monti intorno al fiume Skawinka perché ricordava le alture e le valli di Gerusalemme descritte nei testi dell’olandese Christian Kruik van Adrichem. Per il progetto convocò l’architetto fiammingo Paul Baudarth, orafo e scultore attivo in Polonia, incaricandolo delle cappelle principali della Via Crucis tra il 1605 e il 1617. Il figlio Jan e il nipote Michał Zebrzydowski ampliarono ulteriormente i sentieri mariani e la facciata della basilica entro il 1670. Luogo amatissimo fin dall’infanzia da Karol Wojtyła (che vi arrivava a piedi dalla vicina Wadowice), il sito venne iscritto nella Lista UNESCO nel 1999 per l’eccezionale integrità del suo paesaggio sacro.',
      artAndArchitecture:
        'Fusione organica fra basilica barocca, architettura manierista fiammingo-polacca di Paul Baudarth nelle edicole devozionali e pianificazione paesaggistica simbolica su sei chilometri quadrati.',
      visitExperience:
        'Itinerario duplice: visita alla basilica e ai chiostri conventuali in cima al colle, seguita da una lunga e panoramica camminata tra i sentieri delle cappelle (Dróżki).'
    },
    highlights: [
      {
        title: 'Cappelle manieriste di Paul Baudarth (Dróżki Pana Jezusa)',
        detail:
          'Tra gli esempi architettonici più originali spiccano il Palazzo di Pilato (Ratusz Piłata) a pianta quadrata con portico, la Chiesa della Crocifissione sul monte Żar e l’intima Cappella di Santa Maria a pianta triangolare. Ogni edicola fu concepita per integrarsi nei declivi boscosi lungo il torrente Cedron.'
      },
      {
        title: 'Basilica e Cappella della Madonna del Calvario',
        detail:
          'La chiesa conventuale custodisce l’altare barocco del XVII secolo e l’icona miracolosa di Nostra Signora di Kalwaria, davanti alla quale pregava spesso Karol Wojtyła prima e durante il pontificato. Le decorazioni interne alternano stucchi chiari a ricchi intagli dorati.'
      },
      {
        title: 'Ponte degli Angeli sul torrente Cedron e Orto degli Ulivi',
        detail:
          'Scendendo nella valle ai piedi del santuario si oltrepassa il ponte storico sul torrente che simbolicamente separa la città dalla zona dell’agonia e del processo di Cristo, immersa tra prati e faggi secolari.'
      }
    ],
    practical: {
      recommendedTime: '2 ore per basilica e cappelle vicine (4–5 ore per l’intero anello dei sentieri collinari)',
      locationAndAccess: 'In ul. Bernardyńska 46 a Kalwaria Zebrzydowska, lungo la strada statale 52 tra Cracovia e Wadowice.',
      publicTransport: 'Treni regionali Koleje Małopolskie da Kraków Główny fino alla stazione Kalwaria Zebrzydowska Lanckorona (circa 50 minuti), poi autobus locale o cammino in salita.',
      openingHoursNote: 'Il parco delle cappelle è accessibile liberamente dall’alba al tramonto tutto l’anno; la basilica apre dall’alba fino alla sera ma le singole cappelle minori lungo i sentieri restano spesso visibili dall’esterno salvo grandi pellegrinaggi. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso al santuario e al parco paesaggistico UNESCO è gratuito; sono disponibili visite guidate su prenotazione tramite il centro pellegrini.',
      officialSite: 'https://kalwaria.eu',
      accessibility: 'Il piazzale della basilica è facilmente accessibile anche in sedia a rotelle, mentre i sentieri boschivi delle Dróżki presentano pendenze ripide, gradini in pietra e fondi sterrati.',
      tips: 'Calzare scarpe da trekking o da camminata comode e abbinare l’escursione a una sosta nel borgo vicino di Lanckorona, celebre per le sue case storiche in legno.',
      practicalSummary:
        'Santuario e sentieri del Calvario sono visitabili gratuitamente tutto l’anno; durante la Settimana Santa e la festa dell’Assunzione a metà agosto l’afflusso di pellegrini è imponente. Gli interni delle singole cappelle lungo il parco possono essere aperti soltanto nelle festività o su guida concordata con il convento. Orari delle messe e info sul centro visite vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Alcune cappelle lungo i sentieri adottano forme geometriche simboliche rarissime nell’architettura europea: la cappella del Cuore di Gesù ha infatti pianta esattamente cordiforme.',
      'Il giorno successivo alla sua elezione nel 1978, Giovanni Paolo II inviò un telegramma speciale al santuario ricordando quanto dovessero alla "Madonna del Calvario" le sue preghiere giovanili.'
    ]
  },
  {
    id: 'wielic-kalwaria-zebrzydowska-monastero-dei-berna',
    cityId: 'wieliczka',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Kalwaria Zebrzydowska: Monastero dei Bernardini',
    namePl: 'Kalwaria Zebrzydowska: Monastero dei Bernardini',
    zone: 'Dintorni di Cracovia',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso'],
    lat: 49.8669,
    lon: 19.6767,
    description: {
      presentation:
        'Annesso direttamente alla Basilica di Santa Maria degli Angeli sul versante occidentale del monte Żar, il Monastero dei Frati Minori Osservanti (noti in Polonia come Bernardini) rappresenta il cuore organizzativo, spirituale e culturale dell’intero complesso di Kalwaria Zebrzydowska fin dai primi anni del Seicento. Disposto intorno a due ampi chiostri quadri e a giardini recintati, l’edificio monastico unisce il rigore della clausura francescana alla solennità barocca voluta dai mecenati Zebrzydowski, Czartoryski e Lubomirski, che lo arricchirono di una splendida biblioteca, sale capitolari affrescate e una grande foresteria seicentesca per ospitare i pellegrini. Lungo i corridoi del chiostro meridionale sfilano lapidi commemorative, dipinti votivi e memorie delle grandi processioni che per oltre quattro secoli hanno guidato il culto della Passione in Polonia. Nel complesso conventuale ha sede anche un centro studi teologici e un piccolo museo della storia del santuario con paramenti preziosi e doni di papa Giovanni Paolo II.',
      historicalContext:
        'Nel 1602 Mikołaj Zebrzydowski affidò ufficialmente la custodia del nascente Calvario ai frati bernardini della provincia polacca, già celebri per la devozione francescana verso i Luoghi Santi di Gerusalemme. La costruzione della chiesa e del primo nucleo conventuale procedette tra il 1603 e il 1609 su progetto di Giovanni Maria Bernardoni e Paul Baudarth. Nel corso del XVII e XVIII secolo il convento venne ampliato verso sud con nuovi bracci residenziali e la grande Casa dei Pellegrini, mentre la famiglia Czartoryski finanziò gli ultimi lavori di abbellimento barocco. Sopravvissuto indenne alle soppressioni asburgiche dopo le spartizioni della Polonia grazie al vasto consenso popolare, il monastero ha continuato ininterrottamente la propria missione pastorale fino a oggi.',
      artAndArchitecture:
        'Complesso conventuale proto-barocco con chiostri voltati a crociera, torre campanaria settecentesca, refettorio affrescato e portali in pietra arenaria dei Carpazi.',
      visitExperience:
        'Accessibile nelle aree aperte ai visitatori e ai pellegrini attorno ai cortili monumentali, alla Casa dei Pellegrini e al museo conventuale.'
    },
    highlights: [
      {
        title: 'Chiostro storico e Galleria dei Pellegrini',
        detail:
          'I corridoi voltati adiacenti alla basilica mostrano lapidi storiche dei benefattori e decine di ex voto testimonianti grazie ricevute sin dal Seicento. Sul piazzale d’ingresso lo sguardo abbraccia la facciata conventuale con la torre orologiaia.'
      },
      {
        title: 'Casa dei Pellegrini e foresteria storica',
        detail:
          'Costruita per accogliere decine di migliaia di fedeli provenienti da tutta la Polonia e dalla Slovacchia, l’imponente ala ospitale conserva tuttora camere per ritiri spirituali, refettori e un centro informazioni sulle tradizioni pasquali.'
      },
      {
        title: 'Cimeli conventuali e memoria di San Giovanni Paolo II',
        detail:
          'Negli spazi espositivi e nell’oratorio annesso sono custoditi doni papali, tra cui la Rosa d’Oro conferita al santuario e documenti legati ai frequenti soggiorni privati del giovane vescovo Karol Wojtyła nel monastero.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti oltre alla visita della basilica e dei sentieri',
      locationAndAccess: 'Annesso alla basilica in ul. Bernardyńska 46 a Kalwaria Zebrzydowska.',
      publicTransport: 'Medesimi collegamenti ferroviari e automobilistici del Santuario di Kalwaria Zebrzydowska.',
      openingHoursNote: 'Cortili esterni e zone aperte ai pellegrini visitabili giornalmente; le sale interne della clausura o del museo conventuale richiedono accordo con l’ufficio pellegrini. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso alle aree pubbliche del monastero e ai chiostri aperti è gratuito; offerte libere per gruppi guidati o museo interno. Verificare sul sito ufficiale.',
      officialSite: 'https://kalwaria.eu',
      accessibility: 'Cortile d’ingresso e corridoi principali del piano terra percorribili su fondo lastricato con lievi pendenze.',
      tips: 'Rivolgersi al Punto Informazioni dei Frati nella Casa dei Pellegrini per conoscere gli orari delle eventuali aperture del museo dei cimeli o per prenotare un pernottamento semplice nell’ala ospitale.',
      practicalSummary:
        'Il Monastero dei Bernardini è un convento francescano attivo: i cortili e gli spazi pastorali aperti ai pellegrini sono accessibili gratuitamente durante il giorno, mentre le zone riservate alla vita comunitaria rimangono chiuse alla visita libera. Per visite guidate di gruppo al complesso o all’archivio occorre contattare la segreteria. Orari d’accesso e disponibilità sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Nei giorni culminanti del Triduo Pasquale il monastero coordina quasi trenta compagnie di figuranti laici che da generazioni tramandano a memoria i ruoli della Passione sui sentieri del monte.',
      'La biblioteca storica del convento custodisce incunaboli, antichi erbari medicinali e manoscritti musicali delle cantate seicentesche eseguite dai frati.'
    ]
  },
  {
    id: 'auschwitz-memoriale',
    cityId: 'oswiecim',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Oświęcim: Memoriale Auschwitz-Birkenau',
    namePl: 'Miejsce Pamięci',
    zone: 'Altre città',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    unesco: {
      officialName: 'Auschwitz Birkenau — Campo di concentramento e di sterminio nazista tedesco (1940–1945)',
      year: 1979,
      criterion: 'Criterio (vi) — luogo commemorativo universale della Shoah e dei crimini nazionalsocialisti.',
    },
    lat: 50.0275,
    lon: 19.202,
    description: {
      presentation:
        'Alla periferia della città di Oświęcim, a circa settanta chilometri a ovest di Cracovia, sorge il Museo Statale di Auschwitz-Birkenau, il memoriale più drammatico ed emblematico del XX secolo, custode delle prove materiali dello sterminio di oltre un milione e centomila esseri umani, per il novanta per cento ebrei provenienti da tutta Europa insieme a prigionieri politici polacchi, rom, sinti e prigionieri di guerra sovietici. Il complesso si articola in due settori principali collegati da una navetta gratuita: Auschwitz I, allestito nel 1940 in ex caserme militari in mattoni rossi e introdotto dallo storico cancello con la scritta cinica "Arbeit Macht Frei", oggi sede delle grandi esposizioni documentarie nazionali, delle celle del blocco 11 e dei tragici cumuli di effetti personali sottratti alle vittime; e Auschwitz II–Birkenau, costruito a tre chilometri di distanza a partire dal 1941 su centosettantacinque ettari di pianura fangosa, dominato dalla torre di guardia sui binari della rampa ferroviaria di selezione, dalle baracche in legno e mattoni e dalle rovine dei quattro grandi crematori dinamitati dalle SS nel gennaio 1945.',
      historicalContext:
        'Dopo l’invasione della Polonia, nell’aprile 1940 Heinrich Himmler ordinò l’apertura di un campo di concentramento nelle caserme di artiglieria di Zasole a Oświęcim per internare l’intellighenzia e la resistenza polacca. Dal 1942, con l’attuazione della "Soluzione finale", Birkenau divenne il maggior centro di sterminio di massa mediante il gas Zyklon B, con convogli ferroviari in arrivo da Francia, Olanda, Grecia, Ungheria, Italia e Polonia. Sotto i comandanti Rudolf Höss, Arthur Liebehenschel e Richard Baer morirono qui figure come padre Massimiliano Kolbe ed Edith Stein, mentre tra i deportati sopravvissero testimoni universali come Primo Levi e Elie Wiesel. Il 27 gennaio 1945 le truppe dell’Armata Rossa liberarono gli ultimi settemila prigionieri rimasti dopo le "marce della morte". Dal 1947 lo Stato polacco ne fece un museo commemorativo inviolabile, iscritto dall’UNESCO nel 1979.',
      artAndArchitecture:
        'Architettura concentrazionaria preservata nella sua integrità drammatica: caserme in laterizio del primo Novecento ad Auschwitz I, torrioni in mattoni, reticolati e baracche-stalla lignee su 175 ettari a Birkenau.',
      visitExperience:
        'Percorso silenzioso e profondamente toccante di circa tre ore e mezza tra Auschwitz I e Auschwitz II-Birkenau, consigliato a visitatori dai quattordici anni in su.'
    },
    highlights: [
      {
        title: 'Auschwitz I: Cancello "Arbeit Macht Frei" e Blocco 11',
        detail:
          'Oltre l’ingresso in ferro battuto, i blocchi espositivi conservano valigie, occhiali, scarpe e capelli umani oltre alle immagini della vita dei prigionieri. Il Blocco 11 ("Blocco della Morte") e il Muro delle Fucilazioni testimoniano i processi sommari e il sacrificio di padre Massimiliano Kolbe nella cella della fame.'
      },
      {
        title: 'Birkenau: Porta della Morte e rampa ferroviaria',
        detail:
          'L’edificio di guardia sopra il binario d’ingresso introduce all’immensa spianata di Birkenau, dove lungo la banchina avveniva la selezione immediata tra abili al lavoro e destinati alle camere a gas. Sono accessibili sia le baracche maschili e femminili in mattoni sia le baracche lignee.'
      },
      {
        title: 'Rovine dei Crematori II e III e Monumento Internazionale',
        detail:
          'Al fondo della rampa ferroviaria sorgono i resti collassati delle camere a gas e dei forni crematori fatti esplodere dalle SS poco prima della liberazione, affiancati dal solenne Monumento alle Vittime inaugurato nel 1967 con lapidi in ventitré lingue.'
      }
    ],
    practical: {
      recommendedTime: '3,5–4 ore complessive tra entrambi i settori (incluso spostamento con navetta interna)',
      locationAndAccess: 'Ingresso principale in ul. Więźniów Oświęcimia 20 a Oświęcim (Auschwitz I) e ul. Ofiar Faszyzmu 12 a Brzezinka (Birkenau).',
      publicTransport: 'Treni regionali diretti da Kraków Główny alla stazione di Oświęcim (circa 1 ora, poi bus urbano o 20 minuti a piedi) oppure autobus dedicati dal terminal MDA di Cracovia.',
      openingHoursNote: 'Aperto tutti i giorni dell’anno dalle prime ore del mattino con orario di chiusura variabile in base alla luce solare (chiuso 1 gennaio, 25 dicembre e Domenica di Pasqua). Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso individuale al Memoriale è gratuito ma richiede obbligatoriamente una tessera nominativa prenotata con settimane o mesi di anticipo sul portale ufficiale; le visite guidate con educatore (anche in italiano) sono a pagamento. Verificare sul sito ufficiale.',
      officialSite: 'https://www.auschwitz.org',
      accessibility: 'I percorsi esterni principali sono percorribili, ma l’interno di alcuni blocchi storici presenta scale strette e selciati irregolari; sedie a rotelle sono disponibili gratuitamente al centro accoglienza.',
      tips: 'Prenotare la tessera nominativa esclusivamente attraverso il sito visit.auschwitz.org e portare con sé un documento d’identità valido e uno zaino molto piccolo (max 35x25x15 cm consentiti nei blocchi).',
      practicalSummary:
        'L’ingresso ad Auschwitz-Birkenau è possibile solo con pass nominativo orario da esibire insieme al documento d’identità ai controlli di sicurezza aeroportuali. L’accesso gratuito senza guida è limitato a determinate fasce orarie giornaliere ed esaurisce rapidamente, mentre i tour con educatore in italiano vanno prenotati online. Orari stagionali e regole sui bagagli vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La scritta originale "Arbeit Macht Frei" sopra il cancello di Auschwitz I venne forgiata dal fabbro prigioniero Jan Liwacz, che capovolse intenzionalmente la lettera "B" della parola "Arbeit" come silenzioso gesto di resistenza.',
      'Su espressa decisione del Museo, le rovine dei grandi crematori di Birkenau non vengono ricostruite ma consolidate esattamente nello stato in cui furono lasciate dalle esplosioni tedesche del gennaio 1945.'
    ]
  },
  {
    id: 'oswiec-wadowice-basilica-della-presentazione',
    cityId: 'oswiecim',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Wadowice: Basilica della Presentazione',
    namePl: 'Bazylika Ofiarowania NMP',
    zone: 'Altre città',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso'],
    lat: 49.8836,
    lon: 19.494,
    description: {
      presentation:
        'Affacciata sul lato orientale della piazza centrale di Wadowice (oggi Plac Jana Pawła II), proprio accanto alla casa in cui nacque Karol Wojtyła, la Basilica Minore della Presentazione della Beata Vergine Maria è il monumento religioso più importante della cittadina ai piedi dei Piccoli Beschidi. La facciata tardobarocca dai toni caldi ocra e bianchi, sormontata da un’alta torre campanaria con lanterna e dalle statue dei santi Pietro e Paolo, introduce a un interno a tre navate luminoso ed elegante, trasformato tra la fine dell’Ottocento e la metà del Novecento. Nell’aula ecclesiale rivestono uno straordinario valore storico e spirituale il fonte battesimale in pietra scura del XV secolo — presso il quale il 20 giugno 1920 venne battezzato Karol Wojtyła — la cappella laterale dedicata alla Madonna del Perpetuo Soccorso, davanti alla quale il futuro papa si recava ogni mattina prima delle lezioni scolastiche, e la più recente cappella laterale che conserva reliquie del santo pontefice insieme alla teca con il celebre orologio della meridiana esterna.',
      historicalContext:
        'Una prima chiesa parrocchiale in legno è documentata a Wadowice attorno al 1325, sostituita nel XV secolo da un presbiterio gotico in mattoni tuttora riconoscibile nella parte posteriore dell’edificio. Distrutta da più incendi, tra cui quello devastante del 1726, la chiesa venne ricostruita in forme tardo-barocche tra il 1792 e il 1798 sotto la direzione di Franciszek Placidi o di maestranze cracoviane locali. Nel 1898 l’architetto Tomasz Pryliński diede all’edificio la solenne facciata attuale. Elevata al rango di Basilica Minore da papa Giovanni Paolo II nel 1992 durante la preparazione alle visite pastorali nella sua città natale, fu completamente restaurata e arricchita da nuove vetrate e policromie interne tra il 2000 e il 2014.',
      artAndArchitecture:
        'Presbiterio tardo-gotico del Quattrocento innestato su corpo basilicale barocco di fine Settecento e facciata neobarocca ottocentesca, con volte affrescate nel Novecento.',
      visitExperience:
        'Tappa immediata e contigua alla visita della Casa Natale di Giovanni Paolo II lungo il perimetro pedonale della piazza.'
    },
    highlights: [
      {
        title: 'Fonte battesimale quattrocentesco di Karol Wojtyła',
        detail:
          'Posto nella cappella battesimale presso l’ingresso della navata destra, il bacile in pietra arenaria risalente alla fine del Quattrocento ricorda con un’iscrizione il battesimo del piccolo Karol Wojtyła celebrato il 20 giugno 1920 dal cappellano militare Franciszek Żak.'
      },
      {
        title: 'Cappella della Madonna del Perpetuo Soccorso e Reliquie papali',
        detail:
          'Nella navata sinistra si venera l’immagine mariana incoronata con diademi d’oro da Giovanni Paolo II nel 1999; sulla parete opposta sorge l’altare-cappella dedicato a San Giovanni Paolo II con una fiala di reliquia custodita in un reliquiario dorato.'
      },
      {
        title: 'Meridiana storica e orologio della piazza',
        detail:
          'Sulla parete meridionale della basilica, rivolta esattamente verso le finestre della casa natale dei Wojtyła, campeggia la meridiana con l’iscrizione latina "Czas ucieka, wieczność czeka" ("Il tempo fugge, l’eternità attende"), spesso citata nei discorsi del papa.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti in abbinamento al museo della Casa Natale',
      locationAndAccess: 'Su Plac Jana Pawła II 1 nel centro di Wadowice, a circa 50 km a sud-ovest di Cracovia lungo la statale 52.',
      publicTransport: 'Autobus frequenti dalla stazione centrale MDA di Cracovia (circa 1 ora) oppure treni regionali da Kraków Główny per Wadowice (circa 1 ora e 20 minuti, poi 10 minuti a piedi).',
      openingHoursNote: 'Aperta quotidianamente dalle 6:00 circa fino alla sera; la visita turistica alle navate evita gli orari delle numerose messe giornaliere. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito per tutti i visitatori e pellegrini.',
      officialSite: 'https://bazylika.wadowice.pl',
      accessibility: 'Accesso agevole al livello della piazza tramite rampa laterale; interno completamente pianeggiante.',
      tips: 'Dopo la visita assaggiare in una delle pasticcerie storiche di Plac Jana Pawła II la celebre "kremówka", il dolce alla crema reso famoso in tutto il mondo dal racconto giovanile di Giovanni Paolo II nel 1999.',
      practicalSummary:
        'La Basilica di Wadowice accoglie gratuitamente i visitatori tutti i giorni, osservando la massima discrezione durante le messe e le confessioni parrocchiali. La visita individuale non richiede prenotazione e si abbina naturalmente al contiguo Museo Casa Natale. Orari delle celebrazioni liturgiche ed eventuali visite guidate parrocchiali sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Fin dalle finestre della propria camera da letto al primo piano dell’edificio accanto, il giovane Lolek vedeva ogni mattina la meridiana sulla parete della chiesa con il monito sul tempo e l’eternità.',
      'Il presbiterio della basilica custodisce ancora l’organo su cui suonò per decenni il maestro organista ricordato con affetto nei testi giovanili di Wojtyła.'
    ]
  }
];
