import { Place } from '../../types/guide';

export const PLACES_V09B: Place[] = [
  // ============================================================================
  // ŁÓDZKIE (ŁÓDŹ) — PARTE 2: ARKADIA, ŁOWICZ, PIOTRKÓW TRYBUNALSKI, UNIEJÓW, SIERADZ (9 luoghi)
  // ============================================================================
  {
    id: 'lowicz-arkadia-casa-gotica',
    cityId: 'lowicz-nieborow',
    voivodeshipId: 'lodz',
    nameIt: 'Arkadia: Casa gotica',
    namePl: 'Dom Gotycki',
    zone: 'Palazzo di Nieborów e Arkadia',
    type: 'monumento',
    stars: 1,
    categories: ['artistico'],
    lat: 52.0849,
    lon: 20.0099,
    description: {
      presentation:
        'Adagiata sul margine settentrionale dello stagno nel Parco Romantico di Arkadia a breve distanza dall’Acquedotto e dal Tempio di Diana, la Casa Gotica (Dom Gotycki) rappresenta uno dei più affascinanti esempi di neogotico pittoresco preromantico dell’intero giardino creato da Helena Radziwiłłowa. Costruita tra il 1795 e il 1797 su disegno dell’architetto polacco-italiano Henryk Ittar a partire da un precedente padiglione rustico, l’architettura combina mattoni grezzi, pietra calcarea, archi a sesto acuto e un’alta loggia merlata che rievoca un piccolo castello medievale o l’eremo di un cavaliere solitario. Nella concezione poetica della principessa Radziwiłłowa, l’edificio doveva infatti evocare la dimora sentimentale di un cavaliere fedele alla patria e alla memoria cavalleresca ("Grota Rycerza"), decorata sulle pareti esterne da autentici stemmi araldici in pietra, mascheroni e rilievi gotici recuperati o scolpiti appositamente per il giardino.',
      historicalContext:
        'Nella seconda fase di sviluppo di Arkadia sul finire del Settecento, Helena Radziwiłłowa affiancò ai templi classici di Szymon Bogumił Zug l’estetica medievaleggiante del nuovo stile "trovadorico" e neogotico, affidando a Henryk Ittar il progetto della Casa Gotica con annessa galleria ad arcate ogivali (1795–1800). L’edificio fungeva sia da padiglione panoramico affacciato sull’acqua sia da scrigno per oggetti medievali, armature e iscrizioni eroiche.',
      artAndArchitecture:
        'Piccolo padiglione neogotico asimmetrico in mattoni rossi e pietra arenaria con porticati a sesto acuto, torretta laterale e finti elementi di rovina medievale affacciati sullo stagno.',
      visitExperience:
        'Tappa pittoresca lungo l’anello settentrionale di Arkadia: da sotto le sue arcate ogivali si inquadrano suggestivamente le fronde dei salici e l’acqua verde del lago verso il Tempio neoclassico.'
    },
    highlights: [
      {
        title: 'La Galleria ad Archi Ogivali e la Grotta del Cavaliere',
        detail:
          'Il portico aperto a tre arcate gotiche in mattoni a vista crea un gioco chiaroscurale scenografico che incornicia l’intero laghetto e le sponde alberate circostanti.'
      },
      {
        title: 'Spolia araldici e lapidi incastonate nella muratura',
        detail:
          'Sulle facciate si possono osservare frammenti lapidei decorativi, rilievi figurati e mensole neogotiche inserite appositamente per dare all’edificio la patina suggestiva di un antico rudere.'
      },
      {
        title: 'Dialogo visivo con il vicino Acquedotto di Arkadia',
        detail:
          'Uscendo dalla Casa Gotica si raggiunge in pochi passi l’imponente rovina dell’Acquedotto sul torrente Skierniewka, punto di cerniera fra il gusto medievale e quello classico del parco.'
      }
    ],
    practical: {
      recommendedTime: '20 minuti (inclusa nell’itinerario completo di Arkadia)',
      locationAndAccess: 'Settore nord-orientale del Parco Romantico di Arkadia, comune di Nieborów.',
      publicTransport: 'Autobus regionali da Łowicz fino alla fermata di Arkadia.',
      openingHoursNote: 'Osservabile esternamente tutti i giorni durante gli orari di apertura del Parco di Arkadia; l’apertura eventuale del vano interno segue il calendario stagionale. Verificare sul sito ufficiale.',
      ticketsNote: 'Inclusa nel biglietto d’ingresso del Parco Romantico di Arkadia. Verificare sul sito ufficiale.',
      officialSite: 'https://www.nieborow.art.pl',
      accessibility: 'Il sentiero che costeggia la Casa Gotica è pianeggiante su terra battuta e ghiaia; il portico e le soglie presentano piccoli gradini in pietra.',
      tips: 'Fermarsi sotto il portico ogivale nel pomeriggio per fotografare il contrasto tra i mattoni rossi neogotici e il riflesso chiaro del Tempio classico sull’altra riva.',
      practicalSummary:
        'La Casa Gotica fa parte del percorso interno del Parco Romantico di Arkadia, visitabile tutto l’anno in orario diurno tramite biglietto singolo o cumulativo con Nieborów. Per orari stagionali di chiusura serale e accessibilità interna dei singoli padiglioni, consultare il sito ufficiale.'
    },
    curiosities: [
      'L’architetto Henryk Ittar, nato a Roma da famiglia di origine polacco-ticinese e formatosi in Sicilia e a Roma, portò nella Polonia centrale una sensibilità scenografica unica appresa tra le rovine italiane e l’Inghilterra.',
      'In origine la Casa Gotica ospitava al piano superiore anche una piccola camera arredata con mobili medievaleggianti dove la principessa mostrava agli ospiti la propria collezione di oggetti cavallereschi.'
    ],
    nearbyPlaceIds: ['lowicz-arkadia-parco-romantico', 'lowicz-arkadia-tempio-della-sibilla', 'nieborow-palazzo']
  },
  {
    id: 'lowicz-lowicz-museo-della-terra',
    cityId: 'lowicz-nieborow',
    voivodeshipId: 'lodz',
    nameIt: 'Łowicz: Museo della terra',
    namePl: 'Muzeum w Łowiczu',
    zone: 'Centro Storico di Łowicz',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 52.1086,
    lon: 19.9447,
    description: {
      presentation:
        'Affacciato direttamente sullo Stary Rynek di Łowicz di fronte alla Basilica Cattedrale, il Museo di Łowicz (storicamente noto anche come Museo della Terra di Łowicz — Muzeum w Łowiczu, sezione del Museo Nazionale di Varsavia per diversi decenni e oggi istituzione civica-regionale di altissimo prestigio) occupa l’elegante palazzo barocco dell’antico Collegio dei Padri Piaristi e delle Scuole Missionarie del XVII–XVIII secolo. È il punto di riferimento assoluto in Polonia per conoscere il coloratissimo folclore popolare dei "Księżacy" (gli abitanti dell’antico Principato di Łowicz), celebre in tutto il mondo per i tessuti a strisce policrome ("pasiaki łowickie"), i ricchissimi costumi tradizionali delle processioni del Corpus Domini e i celebri "wycinanki" — i merletti di carta colorata ritagliati a mano con le cesoie da pecora. Accanto alla ricchissima sezione etnografica, il museo custodisce la storia secolare del Principato arcivescovile di Łowicz e un gioiello architettonico nascosto: l’antica cappella barocca di San Carlo Borromeo completamente ricoperta di affreschi di Michelangelo Palloni.',
      historicalContext:
        'Il palazzo museale fu eretto tra il 1689 e il 1700 su disegno di Tylman van Gameren e dei suoi collaboratori come seminario dei Padri Missionari. Il museo etnografico nacque già nel 1905 grazie allo studioso Władysław Tarczyński per salvaguardare le arti popolari della terra di Łowicz in rapida trasformazione. Dopo il 1945 divenne per lunghi anni sede distaccata del Museo Nazionale di Varsavia, arricchendosi anche dell’annesso parco etnografico all’aperto a Maurzyce (a pochi chilometri dalla città).',
      artAndArchitecture:
        'Palazzo tardo-seicentesco barocco di Tylman van Gameren su due piani attorno a un cortile raccolto, comprensivo della preziosa Cappella di San Carlo Borromeo affrescata dal pittore fiorentino Michelangelo Palloni.',
      visitExperience:
        'Visita sorprendente che unisce l’esplosione cromatica dei costumi popolari tradizionali di Łowicz e dei wycinanki alla raffinata pittura barocca italiana nella cappella settecentesca.'
    },
    highlights: [
      {
        title: 'Sezione Etnografica: Costumi "Pasiaki" e Wycinanki di Łowicz',
        detail:
          'Le sale etnografiche presentano manichini con gli autentici abiti tradizionali a righe vivaci, ricami floreali policromi su velluto nero, coroncine nuziali e raffinati ritagli di carta (wycinanki) a motivi geometrici e di galli.'
      },
      {
        title: 'Cappella Barocca di San Carlo Borromeo (affreschi di M. Palloni)',
        detail:
          'All’interno dell’ala missionaria si apre una gemma barocca interamente decorata nel 1695 con affreschi e stucchi dal fiorentino Michelangelo Palloni, autore anche di celebri cicli a Wilanów e a Vilnius.'
      },
      {
        title: 'Storia dell’antico Principato Arcivescovile di Łowicz',
        detail:
          'Documenti, ritratti dei Primati di Polonia e reperti archeologici raccontano l’autonomia privilegiata della città, residenza secolare degli arcivescovi di Gniezno fino alle spartizioni.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Stary Rynek 5/7, sul lato occidentale della Piazza del Mercato di Łowicz.',
      publicTransport: '10 minuti a piedi dalla stazione ferroviaria di Łowicz Główny (treni diretti da Varsavia e Łódź in circa 50–60 minuti).',
      openingHoursNote: 'Aperto in genere da martedì a domenica (chiuso il lunedì; controllare eventuali orari ridotti fuori alta stagione). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso a tariffa moderata (disponibile spesso giornata settimanale gratuita o biglietto cumulativo con lo Skansen di Maurzyce). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumlowicz.pl',
      accessibility: 'Il piano terra e l’ingresso principale su Stary Rynek sono accessibili; la salita al piano superiore storico avviene tramite scale.',
      tips: 'Chi dispone di auto può completare l’esperienza etnografica visitando il vicino Skansen di Maurzyce (7 km a est lungo la strada per Varsavia), con oltre quaranta edifici rurali tradizionali in legno dai telai blu e bianchi.',
      practicalSummary:
        'Il Museo di Łowicz si affaccia sullo Stary Rynek a dieci minuti a piedi dalla stazione ferroviaria, dirimpetto alla Cattedrale. Chiuso generalmente il lunedì, offre un percorso completo su folclore e storia arcivescovile: verificare orari aggiornati, tariffe e disponibilità della Cappella di San Carlo Borromeo sul sito ufficiale.'
    },
    curiosities: [
      'Il motivo a righe multicolori di Łowicz ("pasiak łowicki") cambiava storicamente di tonalità secondo l’età e lo stato civile di chi lo indossava: arancione e rosso vivo per i giovani, verde e blu scuro per le persone anziane.',
      'I celebri ritagli di carta di Łowicz (wycinanki) nacquero nell’Ottocento come decorazione economica per abbellire le pareti imbiancate delle capanne contadine usando le grandi forbici da tosatura delle pecore.'
    ],
    nearbyPlaceIds: ['lowicz-lowicz-basilica-cattedrale', 'nieborow-palazzo', 'lowicz-arkadia-parco-romantico']
  },
  {
    id: 'lowicz-lowicz-basilica-cattedrale',
    cityId: 'lowicz-nieborow',
    voivodeshipId: 'lodz',
    nameIt: 'Łowicz: Basilica Cattedrale',
    namePl: 'Bazylika Katedralna',
    zone: 'Centro Storico di Łowicz',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico'],
    lat: 52.1086,
    lon: 19.9469,
    description: {
      presentation:
        'Affacciata sul lato orientale dello Stary Rynek di Łowicz, la Basilica Cattedrale dell’Assunzione della Beata Vergine Maria e di San Nicola domina l’intera città con le sue due alte torri barocche coronate da elmi bulbosi in rame verde. Per oltre quattro secoli, dal Quattrocento fino alla fine del Settecento, questo maestoso tempio fu la chiesa prediletta e il pantheon funebre dei Primati di Polonia — gli arcivescovi di Gniezno, principi della Chiesa e viceré ("interrex") durante i periodi di vacanza del trono polacco-lituano — guadagnandosi così l’appellativo di "Wawel della Masovia". Sebbene la pianta e l’impianto strutturale nascano nel Rinascimento e siano stati ricostruiti e barocchizzati nel XVII secolo su progetto di maestri italiani come Tommaso Poncino e Agostino Locci, l’interno colpisce per la sontuosa ricchezza degli altari in marmo nero di Dębnik, gli stucchi di Jan Chrystian Kamsetzer e le monumentali tombe rinascimentali e barocche di dodici arcivescovi primati.',
      historicalContext:
        'Sul sito di una chiesa lignea del XII secolo e di una collegiata gotica quattrocentesca eretta dall’arcivescovo Mikołaj Trąba nel 1433, l’edificio attuale venne riedificato tra il 1652 e il 1668 per iniziativa dell’arcivescovo Maciej Łubieński dopo i danni delle guerre svedesi, assumendo un’elegante veste barocca a tre navate con cupola e facciata a due torri. Gravemente danneggiata dai combattimenti della Battaglia del Bzura nel settembre 1939, la chiesa venne restaurata nel dopoguerra ed elevata nel 1992 a Cattedrale della nuova Diocesi di Łowicz (Basilica Minore dal 1999).',
      artAndArchitecture:
        'Basilica barocca a tre navate su nucleo tardogotico-rinascimentale con coronamento a due torri seicentesche, cupola affrescata nel presbiterio e dodici cappelle laterali ornate da monumenti funebri di scultori italiani e polacchi (tra cui Jan Michałowicz da Urzędów).',
      visitExperience:
        'L’ingresso nell’ampia navata barocca svela una straordinaria galleria scultorea di sarcofagi cinquecenteschi e seicenteschi e culmina nella visita alle cripte sottostanti dei Primati e allo spettacolo delle processioni del Corpus Domini in piazza.'
    },
    highlights: [
      {
        title: 'Monumenti funebri rinascimentali e barocchi dei Primati di Polonia',
        detail:
          'Tra le dodici sepolture primaziali spiccano la tomba rinascimentale in marmo rosso del primate Jakub Uchański (opera del grande scultore Jan Michałowicz da Urzędów, 1580) e il monumento di Mikołaj Prażmowski nella Cappella del Santissimo Sacramento.'
      },
      {
        title: 'Cappella della Beata Vergine Maria (Kaplica Tarnowskich)',
        detail:
          'Raffinatissimo ambiente rinascimentale-manierista cinquecentesco dotato di altare marmoreo, stucchi e monumento funebre dell’arcivescovo Jan Przerębski.'
      },
      {
        title: 'Cripte dei Primati e Sacrestia Storica',
        detail:
          'Nei sotterranei sotto la navata sono conservati i sarcofagi di dodici arcivescovi di Gniezno e Primati di Polonia sepolti a Łowicz tra il 1531 e il 1785.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti',
      locationAndAccess: 'Stary Rynek 24/30, sul lato orientale della Piazza del Mercato di Łowicz.',
      publicTransport: '10 minuti a piedi dalla stazione ferroviaria di Łowicz Główny.',
      openingHoursNote: 'Aperta quotidianamente alla visita fuori dagli orari delle Messe (per la discesa alle cripte o la salita sulla torre verificare gli orari stagionali e le disposizioni della sacrestia). Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito alla navata della Cattedrale; piccolo contributo eventualmente richiesto per l’accesso alle cripte dei Primati o alla torre panoramica.',
      officialSite: 'https://katedra.lowicz.pl',
      accessibility: 'La navata principale è accessibile dall’ingresso su Stary Rynek; le cripte sotterranee richiedono la discesa per scale.',
      tips: 'Se possibile, pianificare una visita a Łowicz nel giovedì del Corpus Domini (Boże Ciało): la grande processione che parte dalla Basilica Cattedrale sullo Stary Rynek, con migliaia di fedeli negli sgargianti costumi tradizionali a righe, è iscritta nel patrimonio culturale immateriale nazionale.',
      practicalSummary:
        'La Basilica Cattedrale domina lo Stary Rynek di Łowicz ed è accessibile liberamente ogni giorno al di fuori delle funzioni liturgiche. Per verificare la possibilità di visitare le cripte sotterranee dei Primati e gli orari delle Messe, consultare il sito ufficiale della parrocchia cattedrale.'
    },
    curiosities: [
      'A differenza di quasi tutte le città polacche, i tre lati dello Stary Rynek davanti alla Cattedrale avevano pianta triangolare ("Rynek Kościuszki" e "Stary Rynek"), eredità dell’antico snodo stradale medievale intorno al guado sul fiume Bzura.',
      'Nel tesoro della Cattedrale si conservano paramenti liturgici seicenteschi di straordinario pregio, ricamati con filo d’oro e perle su dono dei Primati di Polonia.'
    ],
    nearbyPlaceIds: ['lowicz-lowicz-museo-della-terra', 'nieborow-palazzo', 'lowicz-arkadia-parco-romantico']
  },
  {
    id: 'piotrk-piotrkow-trybunalski-castello-reale',
    cityId: 'piotrkow-uniejow',
    voivodeshipId: 'lodz',
    nameIt: 'Piotrków Trybunalski: Castello reale',
    namePl: 'Zamek Królewski',
    zone: 'Piotrków Trybunalski, Uniejów e Sieradz',
    type: 'castello',
    stars: 2,
    categories: ['storico'],
    lat: 51.4071,
    lon: 19.6997,
    description: {
      presentation:
        'Situato ai margini orientali della Città Vecchia di Piotrków Trybunalski lungo il piccolo fiume Strawa, il Castello Reale (Zamek Królewski) è un singolare palazzo-torre rinascimentale in mattoni rossi di forma compatta e verticale, eretto tra il 1512 e il 1519 per volere di re Sigismondo I il Vecchio. Concepito non come fortezza militare tradizionale bensì come elegante "wieża mieszkalna" — residenza regia a torre quadrata su quattro piani destinata ad accogliere i sovrani durante le assemblee parlamentari del Sejm del Regno di Polonia — l’edificio rappresenta un’architettura civile-palaziale tardogotica e primo-rinascimentale rarissima in tutta la Polonia centrale. Dopo il restauro ottocentesco-novecentesco che ne ha reintegrato i piani superiori con grande tetto a padiglione, il castello ospita dal 1922 il Museo di Piotrków Trybunalski, custode di raccolte storiche, armi, cimeli del parlamentarismo polacco antico e reperti della regione.',
      historicalContext:
        'Grazie alla sua posizione centrale fra la Grande Polonia e la Piccola Polonia, Piotrków ospitò tra il XV e il XVI secolo gran parte delle sedute della Dieta Generale (Sejm) — qui nel 1493 prese forma il parlamento bicamerale polacco — e dal 1578 divenne sede del Tribunale della Corona (da cui l’epiteto "Trybunalski"). Per ospitare dignitosamente il re durante le sessioni, Sigismondo I il Vecchio affidò al capomastro regio Benedetto da Sandomierz (Benedykt Sandomierski) la costruzione di questa torre-palazzo tra il 1512 e il 1519. Danneggiato durante l’invasione svedese del 1657 e ridotto di un piano nell’Ottocento come guarnigione militare, fu restaurato negli anni Sessanta del Novecento riportando i piani e le finestre rinascimentali alla fisionomia cinquecentesca.',
      artAndArchitecture:
        'Palazzo-torre quadrangolare in mattoni rossi su quattro livelli (circa 18 × 20 metri di base) con caratteristici portali in pietra scolpita di Benedetto da Sandomierz che fondono forme tardogotiche e motivi rinascimentali italiani.',
      visitExperience:
        'La visita interna al Museo del Castello permette di salire di piano in piano nelle sale voltate dove soggiornava Sigismondo il Vecchio e di scoprire la storia fondamentale del parlamentarismo e del Tribunale della Corona.'
    },
    highlights: [
      {
        title: 'Portali e cornici in pietra di Benedetto da Sandomierz',
        detail:
          'Sulle facciate e negli interni spiccano le raffinate cornici scolpite delle finestre e dei portali, preziosa testimonianza della transizione dal gotico al primo Rinascimento in Polonia centrale.'
      },
      {
        title: 'Sala del Sejm e delle Sedute Parlamentari',
        detail:
          'Al secondo piano la sala dedicata al parlamentarismo della Prima Repubblica espone documenti, sigilli reali e ricostruzioni delle sedute tenutesi a Piotrków tra Quattrocento e Cinquecento.'
      },
      {
        title: 'Mostre archeologiche, numismatiche e di armi storiche',
        detail:
          'Le sale superiori ospitano collezioni di sciabole polacche (karabele), armature, reperti archeologici locali e testimonianze della società multiculturale cittadina.'
      }
    ],
    practical: {
      recommendedTime: '1 ora',
      locationAndAccess: 'Plac Zamkowy 4, sul margine est del centro storico di Piotrków Trybunalski (circa 50 km a sud di Łódź).',
      publicTransport: 'Treni frequenti da Łódź Fabryczna (circa 50 min) e da Varsavia (circa 1 ora e 30 min) fino a Piotrków Trybunalski, poi 15 minuti a piedi attraverso il centro.',
      openingHoursNote: 'Aperto di norma da martedì a domenica (chiuso il lunedì; orari leggermente ridotti nel fine settimana o nei mesi invernali). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso a tariffa contenuta (spesso previsto un giorno settimanale a ingresso gratuito). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumpiotrkow.pl',
      accessibility: 'Il giardino circostante è accessibile; i quattro livelli della torre-palazzo cinquecentesca sono collegati esclusivamente tramite scale storiche prive di ascensore.',
      tips: 'Proseguire a piedi per cinque minuti dal Castello lungo le vie medievali fino allo Stary Rynek e alle vecchie mura di cinta ancora visibili in alcuni tratti.',
      practicalSummary:
        'Il Castello Reale di Piotrków Trybunalski sorge a pochi isolati dal Rynek e a un quarto d’ora a piedi dalla stazione ferroviaria. Sede del Museo civico e chiuso solitamente il lunedì, richiede di consultare orari stagionali, biglietti ed eventuali giornate gratuite sul sito ufficiale.'
    },
    curiosities: [
      'Proprio durante il Sejm tenuto a Piotrków nel 1493 sotto re Giovanni I Alberto venne sancita ufficialmente la divisione del Parlamento polacco in due camere (Camera dei Deputati e Senato), uno dei più antichi sistemi parlamentari dell’Europa continentale.',
      'Durante i restauri degli anni Sessanta fu ricostruito il terzo piano perduto nell’Ottocento basandosi sui rilievi storici e sui contrafforti superstiti.'
    ],
    nearbyPlaceIds: ['piotrk-piotrkow-trybunalski-centro-storico', 'piotrk-piotrkow-trybunalski-grande-sinagoga']
  },
  {
    id: 'piotrk-piotrkow-trybunalski-centro-storico',
    cityId: 'piotrkow-uniejow',
    voivodeshipId: 'lodz',
    nameIt: 'Piotrków Trybunalski: Centro storico',
    namePl: 'Stare Miasto',
    zone: 'Piotrków Trybunalski, Uniejów e Sieradz',
    type: 'quartiere',
    stars: 2,
    categories: ['storico'],
    lat: 51.4063,
    lon: 19.6962,
    description: {
      presentation:
        'Risparmiata dalle grandi distruzioni della Seconda guerra mondiale, la Città Vecchia di Piotrków Trybunalski (Stare Miasto) conserva uno dei tessuti urbani medievali ed eclettici più autentici e cinematografici della Polonia centrale. Raccolta dentro il perimetro ovale delle antiche mura trecentesche — di cui restano ampi tratti visibili lungo Plac Niepodległości e ul. Wojska Polskiego — la città antica ruota attorno allo Stary Rynek (Rynek Trybunalski), una piazza compatta circondata da case borghesi colorate sette-ottocentesche dalle facciate restaurate. Lungo le strette vie lastricate si incontrano importanti chiese storiche (come la gotico-barocca chiesa parrocchiale di San Giacomo e i complessi conventuali dei Gesuiti e dei Bernardini), antichi palazzetti signorili dei delegati del Tribunale della Corona e angoli pittoreschi così ben conservati da essere stati scelti decine di volte dai registi polacchi come set per pellicole storiche ambientate nella Varsavia o nella Cracovia d’altri tempi.',
      historicalContext:
        'Fondata nel XIII secolo e dotata di cinta muraria in pietra e mattoni da Casimiro il Grande nel XIV secolo, Piotrków crebbe enormemente tra il 1578 e il 1792 quando divenne la sede della sezione per la Grande Polonia del Tribunale della Corona — la massima corte suprema della Repubblica Nobiliare. L’afflusso continuo di magistrati, nobili e avvocati trasformò le case attorno al Rynek in eleganti residenze urbane e lasciò una forte impronta multiconfessionale con comunità polacca, ebraica, tedesca e russa.',
      artAndArchitecture:
        'Centro urbano ovale medievale cinto da resti delle mura trecentesche, con piazze lastricate, case sei-ottocentesche con portali barocchi e importanti chiese barocche e gotiche.',
      visitExperience:
        'Passeggiata tranquilla e fotogenica senza folla di massa fra i vicoli storici di Stare Miasto, il Rynek Trybunalski e le targhe commemorative dei film storici girati lungo queste facciate.'
    },
    highlights: [
      {
        title: 'Rynek Trybunalski e fondazioni dell’antico Municipio',
        detail:
          'Al centro della Piazza del Mercato sono tracciate sul lastricato le linee perimetrali dell’antico Municipio gotico-rinascimentale (demolito nel XIX secolo) in cui sedeva il Tribunale della Corona.'
      },
      {
        title: 'Chiesa parrocchiale di San Giacomo e Santuario dei Gesuiti',
        detail:
          'A ridosso del Rynek sorgono la trecentesca Basilica di San Giacomo in mattoni con l’alta torre civica e l’imponente chiesa gesuitica barocca di San Francesco Saverio riccamente affrescata.'
      },
      {
        title: 'Tratti delle Mura Medievali e "Piotrków Cinematografica"',
        detail:
          'I vicoli attorno a ul. Rycerska e ul. Grodzka hanno ospitato riprese di classici polacchi e internazionali tra cui "Vabank", "Pan Tadeusz" di Andrzej Wajda e "In Darkness" di Agnieszka Holland.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore per Stare Miasto, il Rynek, le chiese principali e le mura',
      locationAndAccess: 'Centro storico pedonale attorno a Rynek Trybunalski, 15 minuti a piedi a est della stazione ferroviaria di Piotrków Trybunalski.',
      publicTransport: 'Treni frequenti da Łódź e Varsavia fino a Piotrków Trybunalski; autobus urbani verso Plac Kościuszki.',
      openingHoursNote: 'Tutte le vie e le piazze del centro storico sono accessibili 24 ore su 24 tutto l’anno; l’interno delle chiese segue gli orari di apertura liturgici e parrocchiali.',
      ticketsNote: 'Visita urbana e accesso alle chiese completamente gratuiti.',
      officialSite: 'https://www.piotrkow.pl',
      accessibility: 'Il centro storico è generalmente pianeggiante con pavimentazione in lastre di granito e ciottoli nei vicoli secondari.',
      tips: 'Fermarsi presso l’Ufficio di Informazione Turistica di Piotrków (Centrum Informacji Turystycznej su ul. Zamurowa 11) per ritirare gratuitamente la mappa del percorso "Filmowy Piotrków" con le scene girate in ogni via.',
      practicalSummary:
        'Il centro storico di Piotrków Trybunalski si esplora liberamente e gratuitamente a piedi in ogni stagione partendo dal Rynek Trybunalski fino al vicino Castello Reale. Per orari di apertura degli edifici sacri e itinerari tematici cittadini, fare riferimento al portale turistico ufficiale del comune.'
    },
    curiosities: [
      'A Piotrków Trybunalski nel 1621 fu istituito il celebre Tribunale della Corona che attrasse l’élite giuridica di tutto il Regno; in città si trova anche uno dei più antichi cimiteri storici e importanti architetture neoclassiche legate ai tribunali.',
      'Oltre venti celebri produzioni cinematografiche polacche e internazionali hanno scelto le strade autentiche di Stare Miasto di Piotrków per ricostruire città dell’Ottocento e di inizio Novecento senza dover costruire scenografie.'
    ],
    nearbyPlaceIds: ['piotrk-piotrkow-trybunalski-castello-reale', 'piotrk-piotrkow-trybunalski-grande-sinagoga']
  },
  {
    id: 'piotrk-piotrkow-trybunalski-grande-sinagoga',
    cityId: 'piotrkow-uniejow',
    voivodeshipId: 'lodz',
    nameIt: 'Piotrków Trybunalski: Grande Sinagoga',
    namePl: 'Wielka Synagoga',
    zone: 'Piotrków Trybunalski, Uniejów e Sieradz',
    type: 'monumento',
    stars: 1,
    categories: ['religioso', 'storico'],
    lat: 51.4090,
    lon: 19.7016,
    description: {
      presentation:
        'Affacciata sull’attuale Piazza Jerozolimski subito fuori dal perimetro orientale delle mura medievali — a pochissimi passi dal Castello Reale — la Grande Sinagoga di Piotrków Trybunalski (Wielka Synagoga) è una delle più imponenti testimonianze dell’architettura ebraica del tardo Settecento sopravvissute in Polonia. Edificata tra il 1791 e il 1793 su progetto dell’architetto David Friedländer nel cuore dell’antico quartiere ebraico di "Wielka Wieś", la sinagoga stupisce per le sue dimensioni monumentali e per l’insolito stile neoclassico-baroccheggiante con influenze orientaleggianti nei grandi finestroni ad arco acuto e nelle quattro cupolette angolari aggiunte nei restauri ottocenteschi. Gravemente profanata e devastata durante la Seconda guerra mondiale — quando nel ghetto di Piotrków, il primo istituito dai nazisti in Europa occupata nell’ottobre 1939, furono rinchiusi decine di migliaia di ebrei polacchi — l’edificio venne salvato nel dopoguerra dal totale crollo venendo restaurato esternamente e trasformato dal 1968 in Biblioteca Pubblica Cittadina.',
      historicalContext:
        'La presenza ebraica a Piotrków è documentata fin dal XVI secolo, ma fu nella seconda metà del Settecento che la comunità divenne un centro intellettuale e tipografico di primo piano (famosa per la stampa di testi talmudici e chassidici in tutto il mondo). Completata nel 1793, la Grande Sinagoga fu incendiata e trasformata in magazzino dall’occupante tedesco tra il 1939 e il 1945 mentre quasi tutta la comunità veniva deportata a Treblinka nell’ottobre 1942. Dal 1964 al 1968 la struttura fu consolidata ed è oggi sede della Biblioteca Pubblica Comunale e luogo di memoria commemorativa.',
      artAndArchitecture:
        'Grande aula rettangolare di fine Settecento con alte facciate intonacate di giallo chiaro, finestre ogivali slanciate, cornicione sporgente e sala principale interna divisa un tempo da pilastri intorno alla bima.',
      visitExperience:
        'L’esterno monumentale si apprezza sulla Piazza Jerozolimski accanto alla vicina Piccola Sinagoga; entrando negli spazi della Biblioteca (o visitando l’ala commemorativa) si può osservare la grandiosità volumetrica della sala storica e una targa bilingue in ricordo della comunità.'
    },
    highlights: [
      {
        title: 'Facciata monumentale e Piccola Sinagoga adiacente',
        detail:
          'Sul lato meridionale della Grande Sinagoga sorge la più raccolta "Mała Synagoga" (1775), formando insieme un raro complesso sinagogale doppio conservato al di fuori delle grandi metropoli.'
      },
      {
        title: 'Memoria storica del primo Ghetto dell’Europa occupata (1939)',
        detail:
          'Davanti e sulle pareti dell’edificio pannelli commemorativi ricordano la creazione nell’ottobre 1939 a Piotrków del primo ghetto nazista nella Polonia occupata e la figura dei rabbini e giusti della città.'
      },
      {
        title: 'Cimitero Ebraico Storico su ul. Spacerowa',
        detail:
          'A circa dieci minuti a piedi a est del centro si conserva uno dei più vasti cimiteri ebraici storici della Polonia centrale con centinaia di antiche matzevot ottocentesche scolpite.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti (esterni e visita rispettosa nell’atrio/biblioteca negli orari di apertura)',
      locationAndAccess: 'Ulica Jerozolimska 29, 250 metri a nord-est del Castello Reale di Piotrków Trybunalski.',
      publicTransport: '15–20 minuti a piedi dalla stazione ferroviaria di Piotrków Trybunalski.',
      openingHoursNote: 'L’edificio è visibile dall’esterno in ogni momento; poiché ospita uffici e servizi della Biblioteca Pubblica Comunale ("Miejska Biblioteka Publiczna"), l’accesso interno è limitato agli orari di apertura al pubblico della biblioteca (in genere giorni feriali e sabato mattina, chiuso domenica). Verificare sul sito ufficiale.',
      ticketsNote: 'Osservazione esterna e ingresso negli spazi pubblici della biblioteca gratuiti.',
      officialSite: 'https://www.biblioteka.piotrkow.pl',
      accessibility: 'La piazza esterna è pianeggiante; l’accesso interno alla sala principale presenta scalini storici.',
      tips: 'Non confondere la funzione attuale di biblioteca con una sinagoga aperta al culto: mantenere un comportamento discreto all’interno e abbinare la visita al Castello Reale a due passi.',
      practicalSummary:
        'La Grande Sinagoga domina ul. Jerozolimska a due passi dal Castello Reale di Piotrków Trybunalski. Visibile liberamente all’esterno a tutte le ore, ospita al proprio interno la Biblioteca Pubblica Comunale, i cui orari di apertura feriali vanno verificati sul sito ufficiale prima di entrare.'
    },
    curiosities: [
      'A Piotrków Trybunalski nel XIX secolo operavano celebri stamperie ebraiche che pubblicarono edizioni famose del Talmud diffuse nelle comunità di tutto il mondo fino a Gerusalemme e New York.',
      'Il poeta e giornalista israeliano Lau (Meir Lau, futuro Rabbino Capo di Israele) trascorse proprio a Piotrków la sua infanzia sopravvivendo alla Shoah insieme al fratello Naphtali Lau-Lavie.'
    ],
    nearbyPlaceIds: ['piotrk-piotrkow-trybunalski-castello-reale', 'piotrk-piotrkow-trybunalski-centro-storico']
  },
  {
    id: 'piotrk-uniejow-castello',
    cityId: 'piotrkow-uniejow',
    voivodeshipId: 'lodz',
    nameIt: 'Uniejów: Castello',
    namePl: 'Zamek w Uniejowie',
    zone: 'Piotrków Trybunalski, Uniejów e Sieradz',
    type: 'castello',
    stars: 1,
    categories: ['storico'],
    lat: 51.9693,
    lon: 18.7958,
    description: {
      presentation:
        'Adagiato sulla riva destra del fiume Warta nel cuore di un vasto parco paesaggistico inglese a ottanta chilometri a nord-ovest di Łódź, il Castello degli Arcivescovi di Gniezno a Uniejów è una pittoresca fortezza gotico-rinascimentale in mattoni rossi e pietra dalla sagoma inconfondibile con il robusto mastio quadrato e le torrette angolari. Eretto tra il 1360 e il 1365 per iniziativa del grande arcivescovo Jarosław Bogoria di Skotniki sulle rovine di un precedente maniero distrutto dai Cavalieri Teutonici nel 1331, il castello servì per secoli come una delle residenze fortificate principali dei Primati di Polonia e custodia degli archivi e dei tesori dell’arcidiocesi di Gniezno nei periodi di guerra. Trasformato in elegante dimora gentilizia nell’Ottocento dalla famiglia dei conti Toll e restaurato accuratamente nel secondo dopoguerra, oggi accoglie al proprio interno un raffinato complesso alberghiero-ristorativo storico e una torre panoramica visitabile nei mesi di apertura.',
      historicalContext:
        'La costruzione iniziò attorno al 1360 per proteggere i beni degli arcivescovi di Gniezno lungo il guado strategico sul fiume Warta; nel XVI secolo venne ricostruito in forme rinascimentali dopo un incendio, assumendo nel Seicento caratteristiche residenziali e di fortezza munita di fossato. Nel 1836 lo zar Nicola I donò la tenuta al generale Karl Wilhelm von Toll, che fece abbattere le mura esterne di cinta creando l’ampio parco paesaggistico ottocentesco attorno all’edificio ancora oggi ammirabile.',
      artAndArchitecture:
        'Castello gotico trecentesco in mattoni rossi su pianta quadrilatera a tre ali chiuse su corte interna da un alto muro merlato, dominato da una massiccia torre quadrata d’angolo alta oltre trentacinque metri.',
      visitExperience:
        'Una sosta molto piacevole immersa nel verde secolare del parco lungo la Warta: si può passeggiare liberamente nel cortile gotico interno, ammirare i contrafforti in mattoni rossi riflessi nell’acqua e abbinare il castello al vicino complesso delle Terme.'
    },
    highlights: [
      {
        title: 'Cortile Gotico Interno e Torre Panoramica',
        detail:
          'Varcato il portale d’ingresso si apre un raccolto cortile in mattoni rossi sovrastato dall’alto mastio medievale, da cui si domina la valle sinuosa del fiume Warta e il parco ottocentesco.'
      },
      {
        title: 'Parco Paesaggistico Ottocentesco lungo la Warta',
        detail:
          'Oltre trenta ettari di prati, vecchie querce, faggi e canali circondano il castello collegandolo tramite ponti pedonali sul fiume directly alle moderne strutture termali.'
      },
      {
        title: 'Collegiata dell’Assunta nel centro di Uniejów',
        detail:
          'Sulla sponda opposta del ponte sorge la trecentesca chiesa gotica della Beata Vergine Maria, con preziose volte, il sarcofago bronzeo del beato Bogumilo e memorie dell’età arcivescovile.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti (cortile del castello, torre e passeggiata nel parco)',
      locationAndAccess: 'Ulica Zamkowa 2, Uniejów (circa 55 km a nord-ovest di Łódź, vicino all’uscita Poddębice/Wartkowice dell’autostrada A2).',
      publicTransport: 'Autobus regionali da Łódź (stazione Kaliska / Fabryczna) o da Turek e Poddębice fino al centro di Uniejów.',
      openingHoursNote: 'Il parco del castello e il cortile esterno sono accessibili tutti i giorni in orario diurno; la salita sulla torre panoramica o le visite alle sale storiche possono seguire orari stagionali o privati della struttura ricettiva. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso al parco e al cortile è generalmente gratuito; per la salita alla torre panoramica può essere richiesto un piccolo biglietto. Verificare sul sito ufficiale.',
      officialSite: 'https://zamekwuniejowie.pl',
      accessibility: 'I viali principali del parco attorno al castello e il cortile piano sono percorribili; la torre e alcuni piani interni storici hanno scale strette.',
      tips: 'Attraversare a piedi il ponte pedonale sulla Warta per ottenere dal prato di fronte il classico riflesso del castello gotico sopra l’acqua e raggiungere le Terme di Uniejów.',
      practicalSummary:
        'Il Castello di Uniejów è immerso in un grande parco fluviale a pochi minuti dal centro termale ed è collegato all’autostrada A2. Passeggiare nel parco e nel cortile è gratuito tutto l’anno; verificare sul sito ufficiale l’apertura stagionale della torre panoramica e le disponibilità delle sale interne dell’hotel storico.'
    },
    curiosities: [
      'Durante i tumulti della Rivolta di Gennaio o nelle guerre del Seicento, le spesse volte sotterranee di questo castello sul confine fra Grande Polonia e terra di Łódź custodivano i documenti più preziosi della Cattedrale di Gniezno.',
      'Nel XIX secolo il generale von Toll trasformò la vecchia sala cavalleresca gotica in un elegante salone romantico affacciato sul parco all’inglese appena piantato.'
    ],
    nearbyPlaceIds: ['piotrk-uniejow-terme', 'piotrk-sieradz-museo-della-terra-di-sieradz']
  },
  {
    id: 'piotrk-uniejow-terme',
    cityId: 'piotrkow-uniejow',
    voivodeshipId: 'lodz',
    nameIt: 'Uniejów: Terme',
    namePl: 'Termy Uniejów',
    zone: 'Piotrków Trybunalski, Uniejów e Sieradz',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 51.9690,
    lon: 18.7918,
    description: {
      presentation:
        'Adagiato sulle rive verdi del fiume Warta proprio dirimpetto al Castello gotico trecentesco degli Arcivescovi di Gniezno, il complesso delle Terme di Uniejów (Termy Uniejów) rappresenta la prima località termale certificata in Polonia alimentata da acque geotermiche curative ad alta mineralizzazione. Scoperte a oltre duemila metri di profondità nel sottosuolo della valle della Warta a una temperatura naturale di circa sessantotto gradi centigradi, queste acque salso-bromo-iodiche ricche di minerali alimentano oggi un ampio parco di piscine termali interne ed esterne aperte in tutte le stagioni dell’anno. Che si scelga il relax invernale immersi nel vapore caldo delle vasche esterne sotto la neve con vista sulle mura rosse del castello oppure una pausa rigenerante estiva tra cascate, idromassaggi, fiumi lenti e l’ampia zona saune e bagni salini, le terme sfruttano inoltre l’energia geotermica in modo ecologico anche per il riscaldamento sostenibile della cittadina stessa.',
      historicalContext:
        'I primi pozzi esplorativi geotermici vennero perforati a Uniejów alla fine degli anni Settanta e negli anni Novanta del Novecento per cercare petrolio o energia per il teleriscaldamento: si scoprì invece un ricchissimo bacino d’acqua minerale calda risalente al Cretaceo inferiore. Inaugurate nel 2008 e ampliate sensibilmente negli anni seguenti fino al riconoscimento ufficiale di Uniejów nel 2012 come unica stazione termale geotermica della Polonia ("Uzdrowisko Termalne"), le terme hanno trasformato radicalmente l’economia turistica della cittadina.',
      artAndArchitecture:
        'Complesso termale contemporaneo in vetro, legno e pietra integrato lungo il parco fluviale della Warta, con ampie piscine esterne riscaldate tutto l’anno, vasche saline interne, torri scivolo estive e zona spa.',
      visitExperience:
        'Tappa di puro benessere e relax lungo un viaggio fra Łódź e Poznań: ideale nel tardo pomeriggio o d’inverno per alternare cultura storica al castello e bagni caldi minerali all’aperto.'
    },
    highlights: [
      {
        title: 'Piscine Termali Salso-Minerali Esterne aperte tutto l’anno',
        detail:
          'Le grandi vasche esterne mantenute costantemente fra 32 e 36 gradi permettono di nuotare all’aria aperta persino nei mesi invernali sotto il vapore caldo davanti al parco fluviale.'
      },
      {
        title: 'Vasche Terapeutiche Geotermiche e Zona Saune',
        detail:
          'Oltre alle aree ludiche con fiume lento e cascate, il complesso offre vasche calme con acqua salina curativa non clorata, grotta di ghiaccio, bagno turco e sauna panoramica in legno.'
      },
      {
        title: 'Parco Termale e Passerella sul fiume Warta',
        detail:
          'Tutt’intorno alle terme si estende un viale alberato con ponticello pedonale che unisce il complesso curativo direttamente al parco storico del Castello di Uniejów.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3,5 ore (ingresso termale + passeggiata fluviale)',
      locationAndAccess: 'Ulica Zamkowa 3/5, Uniejów, subito oltre il ponte sul Warta rispetto al centro cittadino.',
      publicTransport: 'Autobus regionali da Łódź o Poddębice fino a Uniejów (fermata vicino al ponte o al Rynek, poi 10 minuti a piedi).',
      openingHoursNote: 'Aperto tutti i giorni dell’anno dalla mattina alla sera (alcune aree scivoli esterne estive possono essere chiuse nella stagione fredda). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti d’ingresso a fasce orarie (1 ora, 2 ore, 3 ore o giornaliero; tariffe differenziate tra giorni feriali, weekend e accesso alla zona saune). Verificare sul sito ufficiale.',
      officialSite: 'https://termyuniejow.pl',
      accessibility: 'L’intero complesso moderno dispone di ascensori, rampe, spogliatoi attrezzati e sollevatori dedicati per l’ingresso in vasca.',
      tips: 'Nei fine settimana e nei giorni festivi polacchi le piscine risultano molto frequentate: preferire le mattine feriali oppure le ultime ore serali dopo le 19:00 per un’esperienza molto più silenziosa.',
      practicalSummary:
        'Le Terme di Uniejów sorgono lungo il Warta proprio di fronte al Castello e sono aperte ogni giorno tutto l’anno con vasche interne ed esterne riscaldate naturalmente. Tariffe orarie, promozioni feriali, requisiti per l’accesso alla zona saune ed eventuali chiusure tecniche annuali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Uniejów è il primo centro in Polonia ad aver abbinato con successo un teleriscaldamento urbano geotermico a basso impatto al riconoscimento medico-sanitario ufficiale di città termale.',
      'L’acqua estratta dai pozzi profondi oltre duemila metri possiede proprietà benefiche naturali riconosciute per patologie cutanee, reumatiche e respiratorie.'
    ],
    nearbyPlaceIds: ['piotrk-uniejow-castello', 'piotrk-sieradz-museo-della-terra-di-sieradz']
  },
  {
    id: 'piotrk-sieradz-museo-della-terra-di-sieradz',
    cityId: 'piotrkow-uniejow',
    voivodeshipId: 'lodz',
    nameIt: 'Sieradz: Museo della Terra di Sieradz',
    namePl: 'Muzeum Okręgowe w Sieradzu',
    zone: 'Piotrków Trybunalski, Uniejów e Sieradz',
    type: 'museo',
    stars: 1,
    categories: ['storico'],
    lat: 51.5944,
    lon: 18.7327,
    description: {
      presentation:
        'Ospitato in un prezioso complesso architettonico nel cuore del centro storico di Sieradz (noto storicamente come Museo della Terra di Sieradz — oggi Muzeum Okręgowe w Sieradzu — distribuito fra il palazzo seicentesco dell’ex banca/casa patrizia su ul. Dominikańska e gli annessi storici vicino al Rynek), questo museo regionale custodisce le memorie di una delle più antiche e nobili terre storiche della Polonia. Fondato nel 1937 per iniziativa locale degli appassionati di storia e archeologia, l’istituto documenta l’identità della Terra di Sieradz fin dalle età preistoriche — attraverso i corredi funebri della cultura przeworska e dell’insediamento altomedievale fortificato di Sieradz sul fiume Warta — fino al Medioevo dei duchi piast (qui nacque il celebre duca Leszek il Nero) e al raffinato folclore della regione. Un posto d’onore spetta alla collezione etnografica sui costumi popolari di Sieradz, al laboratorio-mostra sull’artigianato della tessitura e alla sezione dedicata al pioniere polacco dell’aviazione e della conquista dell’Everest o meglio ad Antoni Cierplikowski ("Antoine de Paris"), il celebre parrucchiere delle dive di Parigi e Hollywood nato proprio a Sieradz.',
      historicalContext:
        'Sieradz fu dall’XI al XIII secolo capitale di un ducato autonomo dei Piast e poi capoluogo di uno dei voivodati storici della Prima Repubblica di Polonia fino al 1793. Il Museo nacque nel 1937 grazie alla raccolta civica avviata da Kazimierz Walewski e Zofia Neymanowa, riaprendo subito dopo il 1945 nella storica dimora seicentesca su ul. Dominikańska (considerata la più antica casa in muratura civile della città, risalente attorno al XVII secolo) e arricchendosi poi del Parco Etnografico di Sieradz sulle rive della Warta.',
      artAndArchitecture:
        'Casa storica seicentesca in muratura intonacata con alte volte a botte al pianterreno e portale d’epoca nel tessuto medievale attorno al Rynek di Sieradz.',
      visitExperience:
        'Una tappa istruttiva e poco battuta dal turismo di massa, che permette di scoprire una città storica medievale intatta nella sua pianta, un museo locale ben curato e il vicino parco etnografico fluviale.'
    },
    highlights: [
      {
        title: 'Sezione Storica e Archeologica sulla Terra di Sieradz',
        detail:
          'Raccoglie monete medievali, armi, sigilli storici del voivodato di Sieradz e plastici dell’antico castello reale sul fiume Warta che ospitava assemblee nobiliari del Regno.'
      },
      {
        title: 'Mostra su Antoni "Antoine" Cierplikowski',
        detail:
          'Una saletta curiosa e affascinante è dedicata al celebre stilista nato a Sieradz nel 1884 che rivoluzionò la moda femminile a Parigi negli anni Venti creando il taglio corto "alla maschietta" (garçonne) per Coco Chanel, Greta Garbo ed Edith Piaf.'
      },
      {
        title: 'Folclore locale e Parco Etnografico (Sieradzki Park Etnograficzny)',
        detail:
          'Accanto ai tessuti ricamati e ai ritagli di carta di Sieradz esposti nel museo centrale, sulla vicina sponda della Warta sorgono la capanna rurale ottocentesca del parco etnografico e le vecchie botteghe contadine.'
      }
    ],
    practical: {
      recommendedTime: '1 ora (museo centrale in ul. Dominikańska + passeggiata al vicino Rynek e Parco Etnografico)',
      locationAndAccess: 'Ulica Dominikańska 2, a due passi dallo Stary Rynek di Sieradz (circa 60 km a sud-ovest di Łódź).',
      publicTransport: 'Treni regionali diretti Łódź Kaliska / Łódź Fabryczna – Sieradz (circa 50–60 minuti), seguiti da 15 minuti a piedi fino al centro storico.',
      openingHoursNote: 'Aperto di norma da martedì a domenica (chiuso il lunedì; il Parco Etnografico può avere aperture limitate alla stagione calda). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso a prezzo contenuto (spesso con giorno settimanale gratuito secondo calendario del museo). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum-sieradz.com.pl',
      accessibility: 'Il pianterreno storico presenta alcune soglie; i piani superiori della casa seicentesca hanno scale.',
      tips: 'Completare la visita a piedi scendendo dietro il Rynek alla Basilica Collegiata gotica di Ognissanti (con splendidi arredi barocchi) e al ponte sospeso pedonale sopra il fiume Warta.',
      practicalSummary:
        'Il Museo della Terra di Sieradz si trova in centro storico su ul. Dominikańska, raggiungibile in meno di un’ora di treno da Łódź. Chiuso solitamente il lunedì, prevede tariffe modeste e orari stagionali per l’annesso Parco Etnografico sulla Warta da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Antoni Cierplikowski ("Antoine de Paris"), nato a Sieradz, divenne negli anni Venti uno dei parrucchieri più famosi del mondo, progettando persino una casa futuristica con una bara di vetro dove amava riposare e lasciando la propria mano destra fusa in bronzo come premio culturale.',
      'Proprio nei pressi di Sieradz — nel borgo di Tubądzin — il museo gestisce anche un’elegante sezione distaccata in un palazzo neoclassico settecentesco ricco di ritratti nobiliari sarmati.'
    ],
    nearbyPlaceIds: ['piotrk-uniejow-castello', 'piotrk-uniejow-terme']
  }
];
