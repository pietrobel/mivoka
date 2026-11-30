import { Place } from '../../types/guide';

export const PLACES_V01B1: Place[] = [
  // ============================================================================
  // WAŁBRZYCH E DINTORNI — 5 LUOGHI (idx 33..37)
  // ============================================================================
  {
    id: 'ksiaz-castello',
    cityId: 'walbrzych',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Castello di Książ',
    namePl: 'Zamek Książ',
    zone: 'dintorni di Wałbrzych',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.8422,
    lon: 16.2916,
    description: {
      presentation:
        'Arroccato su uno sperone roccioso avvolto dalle gole boscose del fiume Pełcznica, all’interno del Parco Paesaggistico di Książ, il Castello di Książ è il terzo castello più grande della Polonia dopo Malbork e il Wawel. Con oltre quattrocento sale distribuite su più livelli, il complesso offre un compendio scenografico dell’architettura slesiana tra Medioevo, Rinascimento e Barocco. Il nucleo originario su roccia viva si apre oggi su sontuosi appartamenti di rappresentanza, tra cui spicca la Sala Massimiliana (Sala Maksymiliana), capolavoro barocco rivestito di stucchi, marmi e affreschi mitologici, affiancata dal Salone Bianco e dal Salone Cinese. All’esterno si dispiegano dodici terrazze fiorite a gradoni sostenute da murature scenografiche e fontane, mentre le torri e la facciata principale dominano una delle vedute più fotografate dei Sudeti. Nel sottosuolo della rupe si snodano inoltre le gallerie scavate durante il progetto bellico "Riese", visitabili con percorso dedicato.',
      historicalContext:
        'Fondato tra il 1288 e il 1292 dal duca piast Bolko I il Severo di Świdnica-Jawor come roccaforte difensiva di confine (Fürstenberg), il castello passò sotto la corona boema nel 1392 e nel 1509 fu acquisito dalla potente stirpe degli Hochberg, che lo trasformò nei secoli seguenti da fortezza medievale in splendida residenza barocca. All’inizio del Novecento Hans Heinrich XV von Hochberg e la moglie inglese Mary Theresa Cornwallis-West, nota come principessa Daisy di Pless, resero Książ un celebre salotto cosmopolita europeo. Nel 1941 il regime nazista confiscò la tenuta inserendola nel programma segreto Riese, devastando gran parte degli arredi interni e scavando tunnel a cinquanta metri di profondità. Recuperato dallo Stato polacco e restaurato dal 1991 da un ente civico di Wałbrzych, è oggi il cuore culturale della Bassa Slesia sud-occidentale.',
      artAndArchitecture:
        'Fusione monumentale di torre mastio gotica, ali rinascimentali a frontoni sagomati, prospetti barocchi settecenteschi di Feliks Antoni Hammerschmidt e trasformazioni neorinascimentali dei primi del Novecento.',
      visitExperience:
        'Un itinerario modulabile permette di scegliere tra i saloni nobiliari di rappresentanza, le storie della principessa Daisy, i sotterranei Riese e le passeggiate panoramiche verso il belvedere sulle rovine di Stary Książ.'
    },
    highlights: [
      {
        title: 'Sala Massimiliana e appartamenti barocchi',
        detail:
          'Cuore di rappresentanza del Settecento, la sala a doppia altezza riunisce paraste marmoree, balconate per i musici e un grande affresco allegorico sulla volta dedicato alla dinastia degli Hochberg. Gli ambienti adiacenti conservano camini intagliati, ritratti di corte e memorie della principessa Daisy.'
      },
      {
        title: 'Terrazze paesaggistiche e giardini a gradoni',
        detail:
          'Dodici terrazze panoramiche discendono lungo il fianco meridionale dello sperone, ordinate con aiuole geometriche, scalinate in arenaria, statue allegoriche e vasche d’acqua. Da qui il colpo d’occhio abbraccia sia le torri sia il profondo canyon verde della Pełcznica.'
      },
      {
        title: 'Gallerie sotterranee del progetto Riese e Stary Książ',
        detail:
          'A cinquanta metri sotto il cortile d’onore si percorre un ramo delle gallerie scavate tra il 1943 e il 1945 da prigionieri del campo di Gross-Rosen. A venti minuti a piedi nel bosco opposto si raggiungono inoltre le rovine romantiche settecentesche di Stary Książ.'
      }
    ],
    practical: {
      recommendedTime: '2,5–3 ore per castello, terrazze e sotterranei (4 ore includendo la Palmiarnia di Lubiechów)',
      locationAndAccess: 'Situato a nord del centro di Wałbrzych nel quartiere di Książ (ul. Piastów Śląskich 1), collegato alla strada provinciale 35 verso Breslavia e Jelenia Góra con ampi parcheggi a pagamento nel parco.',
      publicTransport: 'Dalla stazione ferroviaria Wałbrzych Szczawienko o Wałbrzych Miasto partono autobus urbani della linea 8 e 12 direttamente fino all’ingresso del parco del castello.',
      openingHoursNote: 'Aperto tutto l’anno con orari più estesi in estate e ridotti in inverno; i percorsi interni seguono turni d’ingresso controllati. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti differenziati in base ai percorsi scelti (castello base, castello con sotterranei Riese, biglietto combinato con la Palmiarnia). Verificare sul sito ufficiale.',
      officialSite: 'https://www.ksiaz.walbrzych.pl',
      accessibility: 'Il piano nobile e alcune terrazze sono accessibili con percorso agevolato su prenotazione; i sotterranei e le torri presentano scale ripide e pavimentazioni irregolari.',
      tips: 'Prenotare online in anticipo i biglietti per l’alta stagione e i fine settimana festivi, abbinando l’ingresso alla vicina Palmiarnia di Lubiechów.',
      practicalSummary:
        'Il Castello di Książ è aperto tutti i giorni con orari variabili fra stagione estiva e invernale e turni d’accesso per i sotterranei. Biglietti separati o cumulativi con la Palmiarnia e tariffe ridotte vanno controllati prima della visita; l’accesso ai livelli superiori e alle gallerie presenta barriere architettoniche. Orari e prezzi aggiornati sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Durante gli ultimi mesi di guerra il castello avrebbe dovuto ospitare uno dei quartieri generali di Adolf Hitler nell’ambito del complesso Riese, motivo per cui furono realizzati il grande pozzo dell’ascensore attraverso la roccia e le gallerie sotterranee.',
      'La leggenda locale collega i cunicoli di Książ alla ricerca del celebre "Treno d’oro", anche se nessun ritrovamento reale ha mai confermato la presenza di convogli nascosti sotto la collina.'
    ],
    nearbyPlaceIds: ['walbrz-palmiarnia', 'walbrz-vecchia-miniera-di-carbone', 'walbrz-museo-della-porcellana']
  },
  {
    id: 'walbrz-palmiarnia',
    cityId: 'walbrzych',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Palmiarnia',
    namePl: 'Palmiarnia Wałbrzych',
    zone: 'Lubiechów',
    type: 'museo',
    stars: 2,
    categories: ['ambientale', 'artistico'],
    lat: 50.8296,
    lon: 16.3065,
    description: {
      presentation:
        'Situata nel sobborgo di Lubiechów, a poco più di due chilometri dal Castello di Książ, la Palmiarnia di Wałbrzych è l’unica serra storica della Polonia ad aver conservato intatta la propria struttura e destinazione fin dall’epoca della costruzione. Sotto l’ampia cupola centrale in ferro e vetro alta circa quindici metri e nei padiglioni laterali trovano dimora oltre duecentocinquanta specie botaniche provenienti da diversi continenti: palme monumentali delle Canarie, felci arboree australiane, bambù, agrumi, ficus e una ricca sezione dedicata alle piante grasse e ai cactus del deserto americano. Caratteristica unica dell’edificio sono le pareti interne decorate con autentica lava vulcanica porosa proveniente dall’Etna, lavorata per creare grotte artificiali, cascate e nicchie rocciose dove attecchiscono epifite e orchidee. Il giardino esterno completa la visita con roseti stagionali, boschetti di rododendri e piccoli stagni con carpe koi e lemuri in area faunistica controllata.',
      historicalContext:
        'La serra fu fatta erigere tra il 1911 e il 1914 da Hans Heinrich XV von Hochberg, ultimo grande signore di Książ, come dono romantico e luogo di svago per la moglie Mary Theresa Cornwallis-West, la celebre principessa Daisy, appassionata di floricoltura esotica e giardini inglesi. Il progetto dell’edificio in stile eclettico-liberty fu realizzato con tecniche all’avanguardia per l’epoca e costò circa sette milioni di marchi d’oro. Grazie alla posizione riparata nel villaggio di Lubiechów, la Palmiarnia scampò ai bombardamenti della Seconda guerra mondiale e rimase attiva per la produzione florovivaistica anche nei decenni successivi, entrando poi nella gestione integrata del Castello di Książ.',
      artAndArchitecture:
        'Elegante architettura serricola primo-novecentesca in acciaio, vetro e mattoni rossi, celebre per le finte grotte rivestite in tufo lavico siciliano dell’Etna trasportato su rotaia dalla Sicilia.',
      visitExperience:
        'Percorso lineare molto suggestivo e rilassante tra microclimi tropicali e mediterranei, ideale soprattutto nelle giornate fredde o piovose dopo la visita al castello.'
    },
    highlights: [
      {
        title: 'Padiglione centrale e rivestimento in lava dell’Etna',
        detail:
          'Sotto la grande cupola vetrata si innalzano palme centenarie circondate da pareti scabre realizzate con sette vagoni ferroviari di pietra lavica estratta dall’Etna. Le grotte e le cascatelle d’acqua favoriscono il microclima umido necessario alle felci e alle orchidee rampicanti.'
      },
      {
        title: 'Collezione di cactus, succulente e bonsai',
        detail:
          'Le ali laterali ospitano una delle collezioni storiche più curate di piante grasse della Bassa Slesia insieme a esemplari di agrumi, ficus secolari e alberi in miniatura. I pannelli illustrano l’adattamento delle specie ai climi aridi e subtropicali.'
      },
      {
        title: 'Giardino giapponese, roseto e area delle testuggini',
        detail:
          'All’esterno della serra il parco offre aiuole di rose, azalee primaverili, un piccolo laghetto con pesci ornamentali e voliere didattiche. La caffetteria interna consente una pausa immersa tra le fronde delle palme.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa',
      locationAndAccess: 'Via Wrocławska 158, nel quartiere Lubiechów di Wałbrzych, lungo la strada statale 35 tra Breslavia e Książ.',
      publicTransport: 'Fermata autobus "Lubiechów Palmiarnia" servita dalle linee urbane di Wałbrzych e dai collegamenti locali da Książ.',
      openingHoursNote: 'Aperta generalmente tutti i giorni in orario continuato, con variazioni stagionali tra estate e inverno. Verificare sul sito ufficiale.',
      ticketsNote: 'Disponibile biglietto singolo o biglietto cumulativo scontato con il Castello di Książ. Verificare sul sito ufficiale.',
      officialSite: 'https://www.palmiarnia.walbrzych.pl',
      accessibility: 'I viali principali della serra al piano terra sono ampi, livellati e fruibili in carrozzina; alcune passerelle rialzate nelle grotte hanno gradini.',
      tips: 'Acquistare il biglietto combinato con il Castello di Książ e indossare abbigliamento a strati, poiché all’interno l’umidità tropicale supera i venti gradi tutto l’anno.',
      practicalSummary:
        'La Palmiarnia è aperta tutti i giorni con orari leggermente più brevi nel periodo autunnale e invernale. L’ingresso richiede un biglietto specifico o combinato con Książ; il percorso al piano terra è accessibile a passeggini e persone con mobilità ridotta. Tariffe, giorni festivi e orari esatti vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Per decorare l’interno con realismo naturalistico, i giardinieri di corte fecero spedire direttamente dalla Sicilia sette interi vagoni merci colmi di lava raffreddata raccolta alle pendici dell’Etna.',
      'All’interno cresceva un tempo la produzione di fiori recisi che ogni giorno venivano recapitati freschi sulle tavole dei ricevimenti al Castello di Książ.'
    ],
    nearbyPlaceIds: ['ksiaz-castello', 'walbrz-museo-della-porcellana', 'walbrz-vecchia-miniera-di-carbone']
  },
  {
    id: 'walbrz-vecchia-miniera-di-carbone',
    cityId: 'walbrzych',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Vecchia miniera di carbone',
    namePl: 'Stara Kopalnia',
    zone: 'area industriale',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.7725,
    lon: 16.2614,
    description: {
      presentation:
        'Sorta sugli impianti perfettamente conservati della storica miniera Julia (già Fuchs) nel cuore del bacino carbonifero della Bassa Slesia, la Vecchia Miniera — Centro di Scienza e Arte (Stara Kopalnia) è il più grande complesso di archeologia industriale mineraria della regione. Sui suoi quattro ettari e mezzo si stagliano le alte torri d’estrazione in acciaio dei pozzi Julia e Sobótka, gli edifici ottocenteschi in mattoni rossi a vista delle sale macchine, i bagni a catena dove i minatori appendevano i propri abiti da lavoro (łaźnia łańcuszkowa), la lampisteria e le grandi officine meccaniche. La visita guidata consente di scendere nelle gallerie sotterranee dimostrative, osservare in funzione i colossali argani elettrici d’inizio Novecento, comprendere la geologia carbonifera dei Sudeti e visitare le sale d’arte contemporanea e del Museo della Ceramica installate negli ex capannoni industriali.',
      historicalContext:
        'L’attività estrattiva nell’area della futura miniera Fuchs è attestata fin dal 1770 attraverso gallerie di drenaggio e pozzi a bassa profondità. Nel 1867 furono scavati i due grandi pozzi principali che trasformarono il sito in uno stabilimento modello della Slesia prussiana, dotato nel 1911 di monumentali argani elettrici tedeschi tuttora conservati intatti. Ribattezzata Kopalnia Julia dopo il 1945 e incorporata nella miniera Thorez, chiuse definitivamente l’estrazione commerciale nel 1996. Grazie a un imponente intervento di recupero finanziato dall’Unione Europea tra il 2012 e il 2014, il complesso è rinato come polo museale sulla Strada Europea del Patrimonio Industriale.',
      artAndArchitecture:
        'Esempio straordinario di architettura industriale tardo-ottocentesca e primo-novecentesca in laterizio rosso, capriate metalliche, castelli minerari di estrazione e macchinari meccanici originali.',
      visitExperience:
        'Tour guidati coinvolgenti condotti spesso da ex minatori locali in casco protettivo, abbinati a spazi espositivi luminosi e alla torre panoramica sul bacino di Wałbrzych.'
    },
    highlights: [
      {
        title: 'Sala dei grandi argani e torre panoramica',
        detail:
          'Nella sala macchine del pozzo Julia troneggiano imponenti motori elettrici a corrente continua e grandi tamburi per i cavi d’acciaio risalenti al 1911. All’esterno la torre d’osservazione alta sulla collina offre un panorama nitido sui monti Wałbrzyskie.'
      },
      {
        title: 'Bagni a catena e gallerie sotterranee',
        detail:
          'La łaźnia łańcuszkowa mostra decine di cesti sospesi al soffitto con ganci e catene usati dai minatori per asciugare gli abiti da fatica. Il percorso sotterraneo ricostruisce i fronti di scavo, i vagoncini e le tecniche di puntellamento in legno e acciaio.'
      },
      {
        title: 'Centro della Ceramica Unica e galleria d’arte',
        detail:
          'Gli ex locali di lavorazione ospitano oggi mostre di arte contemporanea, scultura e design ceramico industriale, creando un dialogo riuscito fra memoria operaia e creatività moderna.'
      }
    ],
    practical: {
      recommendedTime: '2 ore circa per la visita guidata completa',
      locationAndAccess: 'Via Wysockiego 29, a ovest del centro di Wałbrzych nel quartiere Biały Kamień, con parcheggio gratuito interno per i visitatori.',
      publicTransport: 'Dalla stazione ferroviaria Wałbrzych Miasto o dal centro partono gli autobus urbani (tra cui linea A e 5) con fermata vicino al complesso.',
      openingHoursNote: 'Aperto quasi tutto l’anno con partenze dei gruppi guidati a orari prefissati ogni ora. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso per la visita guidata; tariffe ridotte per studenti, famiglie e senior. Verificare sul sito ufficiale.',
      officialSite: 'https://starakopalnia.pl',
      accessibility: 'Gran parte degli edifici di superficie dispone di ascensori e percorsi accessibili, mentre il breve tratto di galleria sotterranea prevede scale.',
      tips: 'Prenotare in anticipo gli orari delle visite in inglese o con audioguida italiana/inglese e portare una felpa leggera per i passaggi sotterranei.',
      practicalSummary:
        'Stara Kopalnia è visitabile tutto l’anno con turni guidati programmati, salvo alcune festività nazionali; gli orari delle partenze e i prezzi aggiornati vanno verificati sul sito ufficiale. Le aree museali esterne sono in gran parte accessibili, mentre alcuni passaggi industriali e sotterranei hanno gradini.'
    },
    curiosities: [
      'Uno degli edifici amministrativi della miniera ospitava nel sottosuolo un rifugio antiaereo completo e la sala di tracciamento geologico, dove venivano disegnate a mano mappe tridimensionali delle vene di carbone.',
      'Le visite serali notturne ("Nocne zwiedzanie z pracami górniczymi") permettono ai visitatori di sperimentare i lavori di miniera muniti di sola lampada frontale da elmetto.'
    ],
    nearbyPlaceIds: ['walbrz-museo-della-porcellana', 'walbrz-chiesa-di-nostra-signora-addolorata', 'ksiaz-castello']
  },
  {
    id: 'walbrz-museo-della-porcellana',
    cityId: 'walbrzych',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Museo della Porcellana',
    namePl: 'Muzeum Porcelany',
    zone: 'Wałbrzych e dintorni',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 50.7711,
    lon: 16.2739,
    description: {
      presentation:
        'Ospitato nelle eleganti sale neoclassiche di Palazzo Albertich nel centro cittadino di Wałbrzych, il Museo della Porcellana custodisce oltre diecimila manufatti ceramici e racconta la lunga tradizione della manifattura slesiana di altissima qualità. Il percorso espositivo affianca alle celebri porcellane delle fabbriche storiche locali — come Krister, Tielsch, Krzysztof e Karolina — pregiati servizi da tavola europei provenienti da Meissen, Vienna, Berlino, Sèvres e dalle manifatture olandesi e boeme. Di grande fascino sono i salotti d’epoca ricostruiti al primo piano con stufe in maiolica, arredi Biedermeier, vetrine di tazzine dipinte a mano, figure allegoriche e vassoi commemorativi dedicati ai paesaggi dei Sudeti. Una sezione specifica espone inoltre la porcellana contemporanea polacca di design dal secondo dopoguerra ai laboratori artistici attuali, rendendo il museo una tappa preziosa per comprendere il passato borghese e manifatturiero della città.',
      historicalContext:
        'L’edificio sede del museo fu edificato tra il 1801 e il 1803 come raffinata dimora di campagna per la famiglia imprenditoriale degli Alberti, attiva nel commercio del lino slesiano. Acquisito dall’amministrazione municipale nei primi anni del Novecento, ospitò dal 1908 il primo museo locale dedicato alle arti applicate e alla storia mineraria del distretto. Nel 2015 l’istituzione è stata completamente rinnovata assumendo l’attuale denominazione di Muzeum Porcelany, diventando il principale archivio nazionale per la salvaguardia dell’industria ceramica della Bassa Slesia fiorita sin dalla prima metà dell’Ottocento intorno ai giacimenti locali di carbone e caolino.',
      artAndArchitecture:
        'Residenza neoclassica d’inizio Ottocento con timpano triangolare su colonne tuscaniche, salone centrale ellittico e interni museali luminosi adatti all’esposizione delle delicate trasparenze della porcellana.',
      visitExperience:
        'Visita raccolta ma estremamente dettagliata, ideale da abbinare a una passeggiata nel vicino Rynek di Wałbrzych.'
    },
    highlights: [
      {
        title: 'Porcellana slesiana delle manifatture Krister e Tielsch',
        detail:
          'Le sale dedicate alle fabbriche di Wałbrzych mostrano servizi ottocenteschi bordati d’oro e dipinti con vedute romantiche di Książ e dei Monti dei Giganti. I pezzi testimoniano l’ascesa delle manifatture cittadine sui mercati americani ed europei.'
      },
      {
        title: 'Collezione europea e salotti storici di Palazzo Albertich',
        detail:
          'Porcellane di Meissen, Königliche Porzellan-Manufaktur di Berlino e servizi francesi sono esposti entro stanze conservate con pavimenti intarsiati e rivestimenti ottocenteschi. Ogni stanza documenta le abitudini del tè, del caffè e della tavola aristocratica.'
      },
      {
        title: 'Design ceramico polacco del XX secolo',
        detail:
          'Una sezione moderna raccoglie servizi minimalisti, figure geometriche e sperimentazioni cromatiche degli anni Cinquanta, Sessanta e contemporanei prodotte nei laboratori sperimentali polacchi.'
      }
    ],
    practical: {
      recommendedTime: '1 ora circa',
      locationAndAccess: 'Via 1 Maja 9, a pochi minuti a piedi dal Rynek e da Plac Magistracki nel centro di Wałbrzych.',
      publicTransport: 'Fermate autobus urbani di Plac Grunwaldzki e 1 Maja a circa 200 metri dal museo.',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica; chiuso il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso economico con riduzioni e ingresso libero in determinati giorni settimanali. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.walbrzych.pl',
      accessibility: 'Il museo dispone di ascensore interno per accedere ai piani espositivi superiori dal cortile retrostante.',
      tips: 'Verificare l’eventuale programmazione di laboratori di pittura su porcellana o mostre temporanee di artisti contemporanei.',
      practicalSummary:
        'Il Museo della Porcellana apre di norma dal martedì alla domenica con chiusura settimanale il lunedì. Tariffe, giorni a ingresso gratuito e orari festivi sono da verificare sul sito ufficiale. La struttura dispone di soluzioni per l’accesso ai piani superiori; parcheggi a pagamento si trovano nelle vie adiacenti.'
    },
    curiosities: [
      'Molte tazze souvenir prodotte a Wałbrzych nell’Ottocento recavano dipinti in miniatura dei centri termali slesiani e venivano vendute come "Tasse della salute" ai villeggianti di Szczawno-Zdrój.',
      'La fabbrica Krister di Wałbrzych fu tra le prime nell’Europa centrale a utilizzare carbone fossile locale nei forni di cottura anziché sola legna, abbattendo i costi produttivi.'
    ],
    nearbyPlaceIds: ['walbrz-chiesa-di-nostra-signora-addolorata', 'walbrz-vecchia-miniera-di-carbone', 'ksiaz-castello']
  },
  {
    id: 'walbrz-chiesa-di-nostra-signora-addolorata',
    cityId: 'walbrzych',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Chiesa di Nostra Signora Addolorata',
    namePl: 'Kolegiata NMP Bolesnej',
    zone: 'Wałbrzych e dintorni',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso'],
    lat: 50.7642,
    lon: 16.2828,
    description: {
      presentation:
        'Situata su una lieve altura a breve distanza dal centro commerciale e dal Rynek di Wałbrzych, la Collegiata degli Angeli Custodi e Santuario di Nostra Signora Addolorata rappresenta il cuore spirituale più antico e solenne della città. L’edificio attuale colpisce immediatamente per lo slancio verticale neogotico in mattoni rossi e pietra da taglio, dominato dalla torre campanaria settentrionale alta settantadue metri che svetta sull’orizzonte cittadino. All’interno le tre navate coperte da alte volte a crociera sono illuminate da grandi vetrate policrome che filtrano una luce raccolta sugli altari intagliati, sul pulpito scolpito e sui grandi organi a canne ottocenteschi. Accanto alla monumentale collegiata ottocentesca, nella contigua via Moniuszki o nell’area del sagrato storico, si conserva la memoria della prima chiesetta seicentesca legata alla venerata immagine della Pietà, meta di pellegrinaggi locali fin dall’età moderna.',
      historicalContext:
        'Il culto mariano a Wałbrzych affonda le radici nella piccola chiesa barocca della Vergine Addolorata eretta nel 1714–1718 sul luogo di un precedente edificio ligneo medievale, attorno a una statua tardogotica della Pietà risalente attorno al 1490. Con l’esplosione demografica dovuta alle miniere e alle fabbriche di porcellana nell’Ottocento, la vecchia parrocchiale divenne insufficiente e tra il 1898 e il 1904 l’architetto berlinese Alexis Langer innalzò accanto al nucleo storico l’attuale grandiosa chiesa neogotica consacrata agli Angeli Custodi. Elevata al rango di collegiata e santuario diocesano, l’architettura ha mantenuto intatta la sua integrità strutturale attraverso le due guerre mondiali.',
      artAndArchitecture:
        'Monumentale edificio neogotico di scuola tedesca fin-de-siècle in laterizio scuro con guglie, contrafforti, rosoni e arredi liturgici coevi armoniosamente integrati.',
      visitExperience:
        'Luogo di silenzio e raccoglimento facilmente raggiungibile a piedi durante la visita del centro cittadino, apprezzabile anche per l’acustica maestosa.'
    },
    highlights: [
      {
        title: 'Campanile di 72 metri e facciata neogotica',
        detail:
          'L’alta torre cuspide in mattoni rossi funge da riferimento visivo per tutto il quartiere centrale di Wałbrzych. Il portale d’ingresso è sormontato da timpani acuti e nicchie lapidee di fine lavorazione ottocentesca.'
      },
      {
        title: 'Interno a tre navate e grandi vetrate policrome',
        detail:
          'Lo spazio interno di Alexis Langer ricrea la solennità delle cattedrali medievali mediante slanciati pilastri a fascio e nervature ogivali. Le alte vetrate del presbiterio raffigurano scene evangeliche e santi della Slesia.'
      },
      {
        title: 'Culto della Pietà e santuario storico adiacente',
        detail:
          'Il titolo mariano si lega alla tradizione secolare della Madonna Addolorata venerata fin dal XV secolo dai minatori e dalle famiglie della valle. Nella chiesetta barocca vicina permangono altari storici e memorie devozionali precedenti alla grande espansione industriale.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti',
      locationAndAccess: 'Via Garbarska 4 / Plac Kościelny, a tre minuti a piedi dal Rynek nel cuore di Wałbrzych.',
      publicTransport: 'Fermate autobus di Piazza Magistracki e Aleja Wyzwolenia a 250 metri.',
      openingHoursNote: 'Aperta quotidianamente per le funzioni religiose; la visita turistica è preferibile al di fuori degli orari delle messe. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito per tutti i visitatori.',
      officialSite: 'https://aniolowstrozow.walbrzych.pl',
      accessibility: 'Accesso laterale o principale con pochi gradini; navate ampie e piane.',
      tips: 'Abbinare la visita alla passeggiata tra il Rynek ottocentesco e il Museo della Porcellana distante meno di dieci minuti a piedi.',
      practicalSummary:
        'La collegiata è aperta ogni giorno con ingresso libero, evitando però la visita delle navate durante le celebrazioni liturgiche. L’accesso presenta alcuni gradini esterni al sagrato ed è servito dai parcheggi centrali di Wałbrzych. Gli orari esatti delle messe e delle aperture straordinarie vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il progettista Alexis Langer fu uno dei massimi esponenti del neogotico slesiano, noto per aver realizzato decine di chiese monumentali tra Breslavia, la Slesia e i Sudeti.',
      'La statua lignea della Madonna Addolorata legata alla tradizione locale sopravvisse a guerre e ricostruzioni rimanendo punto di riferimento per i minatori della città.'
    ],
    nearbyPlaceIds: ['walbrz-museo-della-porcellana', 'walbrz-vecchia-miniera-di-carbone', 'ksiaz-castello']
  },
  // ============================================================================
  // JELENIA GÓRA — 9 LUOGHI (idx 38..46)
  // ============================================================================
  {
    id: 'jeleni-valle-dei-palazzi-e-dei-giardini',
    cityId: 'jelenia-gora',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Valle dei Palazzi e dei Giardini',
    namePl: 'Kotlina Jeleniogórska',
    zone: 'Jelenia Góra',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'ambientale'],
    lat: 50.9031,
    lon: 15.7353,
    description: {
      presentation:
        'Estesa ai piedi della catena granitica dei Monti dei Giganti (Karkonosze) intorno a Jelenia Góra, la Valle dei Palazzi e dei Giardini (Dolina Pałaców i Ogrodów Kotliny Jeleniogórskiej) riunisce circa trenta tra castelli, residenze signorili, manieri neogotici e grandi parchi paesaggistici su appena cento chilometri quadrati. È la più alta concentrazione di dimore aristocratiche dell’Europa centrale in un contesto alpino e prealpino così unitario. Tra i complessi più celebri spiccano i palazzi di Wojanów, Łomnica, Karpniki, Mysłakowice, Staniszów, Bukowiec e Paulinum, circondati da querce secolari, laghetti romantici, rovine artificiali e belvedere disegnati secondo i canoni del giardino all’inglese. Qui la corte reale prussiana e la grande nobiltà europea scelsero di costruire nell’Ottocento le proprie residenze estive, trasformando la conca attraversata dal fiume Bóbr in un vero paesaggio culturale integrato riconosciuto tra i Monumenti Storici nazionali della Polonia.',
      historicalContext:
        'Dopo i manieri fortificati e le residenze rinascimentali erette dai cavalieri slesiani nel Medioevo e nel Cinquecento — come le case-torre di Siedlęcin o i castelli sull’acqua di Karpniki —, l’epoca d’oro della valle coincise con l’inizio del XIX secolo. Nel 1822 il principe Guglielmo di Prussia acquistò la tenuta di Karpniki (Fischbach), seguito dal fratello re Federico Guglielmo III a Mysłakowice (Erdmannsdorf), dal principe Federico d’Olanda e da alte famiglie dell’aristocrazia prussiana e slesiana come i Schaffgotsch e i Czartoryski. Architetti illustri quali Karl Friedrich Schinkel e il paesaggista Peter Joseph Lenné disegnarono i nuovi edifici e collegarono visivamente le tenute verso la vetta dello Śnieżka. Dopo decenni di abbandono postbellico, dal 1990 gran parte delle residenze è stata restaurata convertendosi in alberghi storici, musei e centri culturali.',
      artAndArchitecture:
        'Repertorio straordinario di architetture dal gotico e rinascimento fortificato (torri abitate con fossati) al classicismo di scuola berlinese, al neogotico inglese e allo stile svizzero delle baite reali.',
      visitExperience:
        'Esplorabile in auto, in bicicletta o lungo sentieri collinari unendo le passeggiate nei parchi gratuiti alle soste nei caffè e nei piccoli musei delle varie tenute.'
    },
    highlights: [
      {
        title: 'Palazzi di Wojanów, Łomnica e Staniszów',
        detail:
          'Affacciati sulle rive del Bóbr, Wojanów e Łomnica esibiscono facciate seicentesche e ottocentesche restaurate con eleganza, botteghe di lino locale e caffè in corte. Poco più a sud il Palazzo di Staniszów ospita concerti e mostre tra stagni romantici.'
      },
      {
        title: 'Castello di Karpniki e Parco di Bukowiec',
        detail:
          'Il castello di Karpniki conserva il fossato medievale unito a saloni neogotici voluti dai principi prussiani. A Bukowiec il grande parco romantico di fine Settecento conserva padiglioni neoclassici, la casa del tè sul colle e la grotta artificiale affacciata sui Karkonosze.'
      },
      {
        title: 'Prospettive paesaggistiche di Peter Joseph Lenné',
        detail:
          'I grandi viali alberati e le radure dei parchi furono calibrati nel XIX secolo per incorniciare la sagoma imponente dello Śnieżka come fondale teatrale naturale, creando un’unica rete visiva tra residenze diverse.'
      }
    ],
    practical: {
      recommendedTime: 'Intera giornata o 2 giorni per visitare con calma almeno 4–5 complessi tra i più rappresentativi',
      locationAndAccess: 'Area subito a est e a sud-est di Jelenia Góra lungo le strade locali tra Łomnica, Wojanów, Karpniki, Mysłakowice e Bukowiec.',
      publicTransport: 'I collegamenti ferroviari regionali da Jelenia Góra toccano Wojanów e Mysłakowice, mentre gli autobus MZK servono Łomnica e Staniszów; per collegare più tenute in un giorno è però consigliabile l’auto o la bici.',
      openingHoursNote: 'I parchi paesaggistici sono di norma aperti quotidianamente dall’alba al tramonto; le sale museali seguono gli orari delle singole gestioni. Verificare sul sito ufficiale.',
      ticketsNote: 'Molti parchi hanno accesso gratuito, mentre alcune ali museali o mostre (come a Łomnica o la Torre di Siedlęcin) richiedono un biglietto contenuto. Verificare sul sito ufficiale.',
      officialSite: 'https://www.dolinapalacow.pl',
      accessibility: 'I vialetti principali pianeggianti attorno ai palazzi restaurati sono generalmente agibili, mentre sentieri collinari come quello verso la Casa del Tè di Bukowiec sono sterrati.',
      tips: 'Procurarsi la mappa ufficiale della Valle presso gli uffici turistici di Jelenia Góra e seguire le viste prospettiche verso i Monti dei Giganti nelle ore mattutine limpide.',
      practicalSummary:
        'La Valle dei Palazzi e dei Giardini è accessibile tutto l’anno con libero accesso alla maggior parte dei parchi paesaggistici, mentre hotel storici e piccoli musei interni fissano orari ed eventuali biglietti autonomamente. La mobilità in auto o bicicletta consente il collegamento più rapido tra i villaggi. Orari specifici e aperture interne vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'A Mysłakowice, re Federico Guglielmo IV fece trasferire nel 1837 oltre quattrocento profughi protestanti espulsi dalla valle austriaca dello Zillertal, costruendo per loro decine di tipiche case tirolesi in legno tuttora esistenti nel paese.',
      'L’insieme dei palazzi della conca di Jelenia Góra è inserito dal 2011 nella lista dei Monumenti Storici (Pomnik Historii) della Repubblica di Polonia.'
    ],
    nearbyPlaceIds: ['jeleni-piazza-del-mercato', 'jeleni-palazzo-schaffgotsch', 'karpac-chiesa-wang']
  },
  {
    id: 'jeleni-piazza-del-mercato',
    cityId: 'jelenia-gora',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Piazza del Mercato',
    namePl: 'Rynek',
    zone: 'Jelenia Góra',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.9031,
    lon: 15.7353,
    description: {
      presentation:
        'Cuore elegante e accogliente di Jelenia Góra, la Piazza del Mercato (Plac Ratuszowy) è tra le piazze porticate barocche più caratteristiche della Bassa Slesia. Diversamente dalle città distrutte nel 1945, il centro storico di Jelenia Góra si salvò dai grandi combattimenti bellici, permettendo di ammirare un insieme compatto di case borghesi settecentesche che poggiano su antichi portici a tutto sesto e a sesto ribassato lungo tutti e quattro i lati. Al centro sorge il Municipio settecentesco affiancato dal blocco delle cosiddette "Sette Case" (Siedem Domków), unite in seguito da una galleria coperta vetrata, e dalla fontana neobarocca di Nettuno che ricorda i fiorenti commerci oltreoceano del lino slesiano. Oggi i portici ospitano caffè, pasticcerie, librerie e botteghe artigiane protette dalla pioggia e dal sole, rendendo la passeggiata sotto le volte in pietra arenaria uno dei momenti più piacevoli del soggiorno ai piedi dei Monti dei Giganti.',
      historicalContext:
        'La piazza fu tracciata alla fine del XIII secolo con la fondazione della città sotto i duchi Piast di Świdnica-Jawor, all’incrocio tra le vie mercantili provenienti dalla Boemia e dalla Slesia. A partire dal Seicento la ricchezza accumulata dai mercanti di tele di lino di Jelenia Góra — riuniti in potenti gilde con scambi fino ad Amburgo, Amsterdam, Londra e Cadice — trasformò l’aspetto delle case attorno al Rynek. Dopo gravi incendi cittadini nel 1549 e nel 1634, l’intero perimetro fu ricostruito fra la fine del XVII e il XVIII secolo in stile barocco e tardo-barocco conservando i portici medievali come passaggi mercantili protetti. Negli anni Sessanta le facciate storiche ricevettero un restauro conservativo che mantenne la scala cromatica pastello originale.',
      artAndArchitecture:
        'Quadrilatero urbano cinto da case a due e tre piani con portici continui (podcienia), coronamenti a volute barocche, stucchi rococò e portali in arenaria slesiana scolpita.',
      visitExperience:
        'Passeggiata pianeggiante sotto i portici storici ideale in ogni stagione, animata dal mercatino agricolo e dalle manifestazioni estive.'
    },
    highlights: [
      {
        title: 'Portici continui e case dei mercanti di lino',
        detail:
          'Su tutti e quattro i lati del quadrilatero corrono volte a crociera sostenute da massicci pilastri in pietra arenaria che un tempo proteggevano i banchi dei mercanti di tessuti. Le facciate superiori presentano stucchi floreali, cartigli e timpani curvilinei settecenteschi.'
      },
      {
        title: 'Fontana di Nettuno e Isolato delle Sette Case',
        detail:
          'Davanti al fronte nord del Municipio zampilla la fontana barocca-ottocentesca dedicata al dio del mare, simbolo della ricchezza generata dalle esportazioni marittime del lino slesiano. Dietro il municipio le sette strette case storiche di artigiani creano un passaggio pedonale caratteristico.'
      },
      {
        title: 'Tram storico su Plac Ratuszowy',
        detail:
          'A margine della piazza è esposta una vettura tramviaria d’epoca che ricorda la rete elettrica a scartamento metrico attiva a Jelenia Góra e verso Cieplice e Sobieszów dal 1897 al 1969.'
      }
    ],
    practical: {
      recommendedTime: '45 minuti – 1 ora (abbinabile alle vie pedonali adiacenti e al Municipio)',
      locationAndAccess: 'Area pedonale centrale di Jelenia Góra (Plac Ratuszowy), a circa quindici minuti a piedi dalla stazione ferroviaria principale lungo Ulica 1 Maja.',
      publicTransport: 'Fermate autobus urbani MZK su Plac Niepodległości e Podwale entro 300 metri dalla piazza.',
      openingHoursNote: 'Spazio pubblico accessibile a qualsiasi ora; caffè e negozi sotto i portici aprono di solito in orario commerciale quotidiano.',
      ticketsNote: 'Accesso interamente gratuito.',
      officialSite: 'https://visitjeleniagora.pl',
      accessibility: 'Superficie pedonale pianeggiante; i portici presentano solo modesti dislivelli rispetto al lastricato centrale.',
      tips: 'Proseguire per poche decine di metri lungo Ulica Konopnickiej e Ulica Długa per osservare le porte cittadine e gli edifici storici dell’antica cinta fortificata.',
      practicalSummary:
        'La Piazza del Mercato è visitabile liberamente 24 ore su 24 senza biglietto. Il suolo pianeggiante sotto i portici consente un’ottima accessibilità pedonale e per carrozzine lungo il perimetro. Per fiere dell’antiquariato, mercatini stagionali ed eventi musicali estivi conviene verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il nome storico della città, Hirschberg in tedesco e Jelenia Góra in polacco ("Monte del Cervo"), è legato alla leggenda del duca Boleslao Boccatorta che si sarebbe smarrito durante una battuta di caccia ritrovando la via grazie a un cervo maestoso.',
      'I grandi commercianti del Rynek possedevano vere flotte mercantili di agenti commerciali fino in Spagna e in Sud America per vendere le tele bianche della valle.'
    ],
    nearbyPlaceIds: ['jeleni-municipio', 'jeleni-basilica-dei-santi-erasmo-e-pancrazio', 'jeleni-torre-del-castello']
  },
  {
    id: 'jeleni-basilica-dei-santi-erasmo-e-pancrazio',
    cityId: 'jelenia-gora',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Basilica dei Santi Erasmo e Pancrazio',
    namePl: 'Bazylika św. Erazma i św. Pankracego',
    zone: 'Jelenia Góra',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    lat: 50.9031,
    lon: 15.7353,
    description: {
      presentation:
        'A pochi passi dal Rynek, su una lieve terrazza urbana che dominava la cittadella medievale, si innalza la Basilica dei Santi Erasmo e Pancrazio, il più antico e prestigioso monumento religioso di Jelenia Góra. L’esterno rivela subito le robuste volumetrie del gotico slesiano in pietra di cava intonacata con massicci contrafforti, alta copertura a falde ripide e la torre occidentale completata da un elegante coronamento barocco a bulbo. Varcata la soglia si rimane sorpresi dallo straordinario contrasto tra la severa struttura tre-quattrocentesca a tre navate con volte a stella e a crociera e la ricchezza dell’arredo barocco settecentesco: su tutto domina il grandioso altare maggiore dorato realizzato intorno al 1718, accompagnato dal pulpito riccamente intagliato, dagli altari laterali e dal monumentale organo storico che risuona nei concerti sacri.',
      historicalContext:
        'Le origini della parrocchia risalgono alla fondazione della città alla fine del XIII secolo, mentre la grande chiesa attuale a sala fu costruita principalmente fra l’inizio del Trecento e la metà del Quattrocento, venendo rinnovata dopo il devastante incendio del 1549. Dal 1524 al 1629 servì come tempio evangelico cittadino prima di tornare al culto cattolico durante la Controriforma asburgica. Nei primi decenni del Settecento i gesuiti e la parrocchia promossero il fastoso riallestimento interno affidato a insigni scultori e intagliatori boemo-slesiani, lasciando intatta la struttura gotica delle navate. Nel 2010 Papa Benedetto XVI ha conferito alla chiesa il titolo onorifico di Basilica Minore.',
      artAndArchitecture:
        'Basilica a tre navate di impianto gotico-tardogotico con volte reticolari nel presbiterio e ricco arredo interno barocco d’inizio Settecento, tra i più notevoli dell’intera valle.',
      visitExperience:
        'Visita intensa e silenziosa a due minuti dalla Piazza del Mercato, molto suggestiva per l’armonia fra slancio gotico e teatralità barocca.'
    },
    highlights: [
      {
        title: 'Altare maggiore barocco e sculture lignee',
        detail:
          'L’altare monumentale del 1713–1718 occupa l’intera altezza del presbiterio con colonne tortili dorate, statue di santi e la pala dell’Assunzione di Maria. L’opera è attribuita alla bottega di Thomas Weissfeldt e collaboratori slesiani di primaria scuola.'
      },
      {
        title: 'Organo storico di Adam Horatio Casparini',
        detail:
          'Sul lato occidentale si eleva la grandiosa mostra d’organo costruita nel 1706 dall’organaro di corte Adam Horatio Casparini, decorata da angeli musicanti dorati. Lo strumento restaurato ospita regolarmente festival internazionali di musica d’organo.'
      },
      {
        title: 'Cappella della Santa Croce e lapidi storiche',
        detail:
          'Lungo il perimetro esterno e nelle pareti del sagrato si conservano decine di antiche lastre tombali ed epitaffi di patrizi cittadini tra XVI e XVIII secolo. All’interno colpiscono inoltre il fonte battesimale rinascimentale in pietra del 1565 e il pulpito istoriato.'
      }
    ],
    practical: {
      recommendedTime: '30–40 minuti',
      locationAndAccess: 'Plac Kościelny, immediatamente a nord-ovest della Piazza del Mercato lungo Ulica Marii Konopnickiej.',
      publicTransport: 'Fermate autobus urbani nel centro storico a 300 metri.',
      openingHoursNote: 'Aperta ogni giorno dalla mattina al tardo pomeriggio; evitare le visite esplorative durante le messe. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito (eventuali offerte libere per la manutenzione dell’organo e dei restauri).',
      officialSite: 'https://bazylika.jelenia-gora.pl',
      accessibility: 'Ingresso principale piano con leggera soglia in pietra; navate ampie con spazi di manovra agevoli.',
      tips: 'Controllare la bacheca esterna per eventuali concerti d’organo serali estivi sull’antico strumento Casparini.',
      practicalSummary:
        'La Basilica dei Santi Erasmo e Pancrazio è accessibile liberamente tutti i giorni con orari di apertura legati al calendario liturgico parrocchiale. Non è richiesto biglietto d’ingresso e il sagrato centrale si raggiunge a piedi dal Rynek in due minuti. Gli orari delle celebrazioni e dei concerti vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Durante la Riforma protestante del Cinquecento molti monumenti funebri dei mercanti cittadini furono murati lungo il lato esterno della navata, formando oggi un vero lapidario a cielo aperto.',
      'Il costruttore dell’organo Adam Horatio Casparini apparteneva alla celebre dinastia di organari attivi tra l’Italia settentrionale (Padova e Venezia) e la Slesia asburgica.'
    ],
    nearbyPlaceIds: ['jeleni-piazza-del-mercato', 'jeleni-municipio', 'jeleni-torre-del-castello']
  },
  {
    id: 'jeleni-cieplice-quartiere-termale',
    cityId: 'jelenia-gora',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Cieplice, quartiere termale',
    namePl: 'Cieplice Śląskie-Zdrój',
    zone: 'Jelenia Góra',
    type: 'quartiere',
    stars: 2,
    categories: ['ambientale', 'storico'],
    lat: 50.865,
    lon: 15.6789,
    description: {
      presentation:
        'A sei chilometri a sud-ovest dal centro di Jelenia Góra, affacciato verso le cime dei Monti dei Giganti, il quartiere di Cieplice Śląskie-Zdrój è la più antica stazione termale della Polonia. Le sue sorgenti sulfuree e silicee sgorgano naturalmente fino a novanta gradi centigradi e alimentano da secoli bagni curativi, fontane e moderni stabilimenti idroterapici. La vita dell’antico borgo — comune autonomo fino al 1976 — si snoda lungo l’elegante passeggiata pedonale di Plac Piastowski, chiusa dall’imponente Palazzo Schaffgotsch e dalla chiesetta barocca di San Giovanni Battista, fino a confluire nel verde secolare del Parco Termale (Park Zdrojowy). Sotto gli alberi monumentali convivono il teatro ottocentesco Teatr Zdrojowy, il padiglione delle acque minerali (Pawilon Edward), antiche locande neoclassiche e ville liberty, offrendo un’atmosfera tranquilla e mitteleuropea molto amata da chi cerca acque termali e passeggiate storiche.',
      historicalContext:
        'Le fonti calde di Calidus Fons sono documentate sin dal XII e XIII secolo; nel 1281 il duca Bernardo il Svelto di Lwówek donò le terre ai cavalieri Giovanniti per fondarvi un ospizio per i pellegrini e i malati, mentre nel 1403 l’intero complesso passò ai potenti conti Schaffgotsch, che lo promossero per oltre cinque secoli. Nel 1687 le terme di Cieplice ospitarono con grande fasto la regina polacca Maria Casimira Sobieska, moglie di Giovanni III Sobieski, giunta con un seguito di oltre millecinquecento persone; vi soggiornarono inoltre Johann Wolfgang von Goethe, John Quincy Adams e la principessa Izabela Czartoryska. Rimasto intatto nel 1945, il borgo ha conservato l’assetto urbanistico termale tra Settecento e primo Novecento.',
      artAndArchitecture:
        'Complesso termale storico articolato intorno a palazzine neoclassiche, padiglioni liberty in legno e vetro del primo Novecento, viali alberati e il palazzo ducale-aristocratico Schaffgotsch.',
      visitExperience:
        'Mezza giornata molto rilassante fra passeggiate nel verde, degustazione delle acque termali e visite culturali a pochi passi l’una dall’altra.'
    },
    highlights: [
      {
        title: 'Plac Piastowski e passeggiata storica',
        detail:
          'L’asse pedonale principale conserva ville ottocentesche e l’antico Długi Dom, storica locanda termale risalente al XVII secolo che ospitava i curandi prima della nascita degli alberghi moderni. Caffè e gelaterie animano il tratto davanti al Palazzo Schaffgotsch.'
      },
      {
        title: 'Park Zdrojowy e Teatro Termale',
        detail:
          'Un grande parco paesaggistico ottocentesco con viali di tigli, roseti e il celebre Teatr Zdrojowy edificato nel 1836 su modello neoclassico. A pochi metri sgorga la fontana delle acque termali minerali presso il padiglione storico.'
      },
      {
        title: 'Terme Cieplickie (stabilimento moderno)',
        detail:
          'Sul margine occidentale del quartiere si trovano le moderne piscine termali alimentate dalle stesse vene profonde calde ricche di fluoro e silice, ideali dopo un’escursione sui monti.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore per la passeggiata storica, il parco e il palazzo (mezza giornata con i musei o le piscine termali)',
      locationAndAccess: 'Circa 6 km a sud-ovest del centro di Jelenia Góra, raggiungibile in auto lungo la strada verso Szklarska Poręba e Karpacz.',
      publicTransport: 'Frequentissimi autobus urbani MZK di Jelenia Góra (linee 6, 7, 9, 15, 17) e treni regionali fino alla stazione Jelenia Góra Cieplice.',
      openingHoursNote: 'Il quartiere e il Park Zdrojowy sono accessibili sempre; stabilimenti termali, chiese e musei hanno orari propri. Verificare sul sito ufficiale.',
      ticketsNote: 'Passeggiata nel quartiere e nel parco interamente gratuita; ingresso a pagamento per le piscine Termy Cieplickie e gli spettacoli teatrali. Verificare sul sito ufficiale.',
      officialSite: 'https://uzdrowisko-cieplice.pl',
      accessibility: 'Il tracciato lungo Plac Piastowski e i viali principali del Park Zdrojowy è completamente pianeggiante e molto agevole per carrozzine e passeggini.',
      tips: 'Proseguire direttamente dal Park Zdrojowy all’adiacente Parco Norvegese e al Museo di Storia Naturale situati sul lato opposto del viale.',
      practicalSummary:
        'Il quartiere termale e i suoi giardini storici sono visitabili gratuitamente tutti i giorni e in qualsiasi fascia oraria. Per l’accesso alle piscine Termy Cieplickie, ai trattamenti idroterapici o alla biglietteria del Teatro Zdrojowy occorre consultare le fasce d’apertura e le tariffe sul sito ufficiale. Percorsi pianeggianti molto comodi.'
    },
    curiosities: [
      'Tra le acque termali polacche, quelle di Cieplice sono tra le più calde in assoluto: in alcune perforazioni profonde raggiungono temperature naturali prossime a 87 °C.',
      'Nel 1687, durante il soggiorno curativo della regina Maria Casimira Sobieska, i contadini locali offrirono feste folkloristiche e furono coniate medaglie ricordo dell’incontro reale.'
    ],
    nearbyPlaceIds: ['jeleni-palazzo-schaffgotsch', 'jeleni-parco-norvegese', 'jeleni-museo-di-storia-naturale']
  },
  {
    id: 'jeleni-palazzo-schaffgotsch',
    cityId: 'jelenia-gora',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Palazzo Schaffgotsch',
    namePl: 'Pałac Schaffgotschów',
    zone: 'Cieplice',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 50.8653,
    lon: 15.6805,
    description: {
      presentation:
        'Imponente edificio tardo-barocco lungo ottantuno metri che domina il fronte settentrionale di Plac Piastowski a Cieplice, il Palazzo Schaffgotsch è una delle residenze aristocratiche più maestose dell’intera Bassa Slesia. Eretto al posto di un precedente castello rinascimentale andato distrutto dalle fiamme, il palazzo si presenta oggi con una lunga facciata tripartita dall’avancorpo centrale coronato da frontone triangolare con lo stemma araldico della famiglia Schaffgotsch e da un grande tetto mansardato a padiglione. All’interno le sale di rappresentanza al piano nobile — un tempo teatro dei ricevimenti delle corti europee in visita alle terme — conservano pregevoli stucchi tardobarocchi e neoclassici, caminetti in marmo, soffitti affrescati con motivi allegorici nella Sala dei Cavalieri (Sala Rycerska) e una raffinata scala d’onore. Oggi l’edificio ospita una sede distaccata del Politecnico di Breslavia (Politechnika Wrocławska), mantenendo tuttavia visitabili il parco sul retro e, previo calendario accademico, alcune sale storiche.',
      historicalContext:
        'La potente stirpe degli Schaffgotsch, originaria della Franconia e radicata in Slesia dal XIV secolo, fece di Cieplice il proprio centro amministrativo e culturale per oltre cinquecento anni. Dopo il terribile incendio che nel 1777 devastò l’antico palazzo rinascimentale cinquecentesco, il conte Johann Nepomuk Gotthard von Schaffgotsch affidò all’architetto Johann Georg Rudolf la costruzione della nuova residenza tra il 1784 e il 1809, unendo il rigore neoclassico prussiano alle proporzioni del tardo barocco austriaco. Nella grande biblioteca del palazzo si formò nel XIX secolo una delle più ricche raccolte librarie e naturalistiche della Slesia (circa 80.000 volumi), poi trasferita in epoca moderna a istituzioni statali polacche. Nel 1945 la famiglia perse la proprietà e dal 1975 il complesso appartiene al Politecnico di Breslavia.',
      artAndArchitecture:
        'Architettura palaziale di transizione fra tardo barocco slesiano e primo neoclassicismo: facciata ritmata da lesene ioniche, frontone araldico e interni con raffinata Sala da Ballo.',
      visitExperience:
        'Impatto monumentale sia dalla piazza pedonale frontale sia dal giardino posteriore lungo il viale d’accesso verso il Parco Termale.'
    },
    highlights: [
      {
        title: 'Facciata principale su Plac Piastowski',
        detail:
          'L’esteso prospetto ottantunmetri lungo il viale delle terme esprime tutta la potenza della casata Schaffgotsch attraverso il ritmo solenne delle finestre e il frontone scolpito con le insegne nobiliari. La luce del pomeriggio ne risalta gli intonaci chiari contro i tetti in ardesia.'
      },
      {
        title: 'Salone delle Feste e Sala dei Cavalieri',
        detail:
          'Le grandi sale storiche del primo piano sfoggiano decorazioni in stucco di scuola neoclassica, colonne scanalate, stufe e grandi lampadari di cristallo. Oggi accolgono conferenze scientifiche, concerti e visite guidate su appuntamento.'
      },
      {
        title: 'Giardino palaziale verso il fiume Kamienna',
        detail:
          'Sul retro dell’edificio si apre la vasta corte di collegamento con il Parco Termale, dove un tempo sorgevano le scuderie e i padiglioni destinati alla biblioteca di famiglia.'
      }
    ],
    practical: {
      recommendedTime: '30–45 minuti',
      locationAndAccess: 'Plac Piastowski 27 nel cuore del quartiere di Cieplice Śląskie-Zdrój a Jelenia Góra.',
      publicTransport: 'Fermata autobus "Cieplice Plac Piastowski" a meno di cento metri dall’ingresso.',
      openingHoursNote: 'L’esterno e la corte verso il parco sono sempre visibili; l’accesso interno alle sale storiche dipende dal calendario universitario o da visite organizzate. Verificare sul sito ufficiale.',
      ticketsNote: 'Esterno gratuito; eventuali visite guidate interne in gruppo possono prevedere accordi con la gestione universitaria. Verificare sul sito ufficiale.',
      officialSite: 'https://visitjeleniagora.pl',
      accessibility: 'Piazza frontale pianeggiante; accesso alle sale superiori tramite scalone storico.',
      tips: 'Osservare anche l’adiacente ex residenza e l’edificio della canonica lungo Plac Piastowski per cogliere l’unità urbanistica voluta dagli Schaffgotsch.',
      practicalSummary:
        'Il Palazzo Schaffgotsch è ammirabile liberamente dall’esterno e dal parco posteriore a qualsiasi ora; in quanto sede universitaria del Politecnico di Breslavia, l’accesso alle sale storiche interne è regolato dall’orario accademico o da giornate aperte straordinarie. Modalità e orari di ingresso vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'La collezione privata dei conti Schaffgotsch era così famosa nell’Ottocento che molti naturalisti europei visitavano Cieplice esclusivamente per consultare i suoi manoscritti, le collezioni di insetti, i minerali dei Sudeti e gli erbari dei Karkonosze.',
      'La famiglia Schaffgotsch costruì anche la fortezza di Chojnik e possedeva vaste aree dei Monti dei Giganti fino alla Seconda guerra mondiale.'
    ],
    nearbyPlaceIds: ['jeleni-cieplice-quartiere-termale', 'jeleni-parco-norvegese', 'jeleni-museo-di-storia-naturale']
  },
  {
    id: 'jeleni-municipio',
    cityId: 'jelenia-gora',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Municipio',
    namePl: 'Ratusz',
    zone: 'Jelenia Góra',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 50.9031,
    lon: 15.7353,
    description: {
      presentation:
        'Al centro geometrico della Piazza del Mercato di Jelenia Góra sorge il Municipio cittadino (Ratusz), edificio barocco settecentesco caratterizzato da una chiara sobrietà istituzionale e dalla slanciata torre dell’orologio con lanterna a doppia cipolla. Sebbene il complesso sorga sul luogo delle precedenti case comunali medievali e rinascimentali distrutte dagli incendi o crollate, l’attuale fisionomia si distingue per l’equilibrio delle proporzioni: due piani fuori terra scanditi da cornici marcapiano, finestre con timpani spezzati o curvi e un grande portale d’onore in pietra arenaria affacciato verso la fontana di Nettuno. La sua particolarità urbanistica più originale è l’incorporazione visiva con la fila adiacente delle sette casette artigiane (Siedem Domków), collegate al palazzo municipale tramite una caratteristica galleria coperta in ferro e vetro realizzata a fine Novecento che crea un vivace passaggio pubblico coperto nel cuore del centro storico.',
      historicalContext:
        'Un primo edificio municipale gotico sul Rynek è attestato sin dalla metà del XIV secolo, ma crollò parzialmente nel 1739 in seguito al cedimento della vecchia torre. Tra il 1744 e il 1749 il consiglio cittadino ricostruì l’edificio dalle fondamenta secondo il progetto neobarocco di Christian Jentsch, conservando solo parte delle cantine voltate medievali. Nella seconda metà dell’Ottocento e all’inizio del Novecento, con l’espansione demografica della città, furono acquistate e integrate nella sede amministrativa le vicine casette dei mercanti lungo il lato meridionale dell’isolato centrale, trasformate poi nel 2000 in una moderna galleria di collegamento comunale.',
      artAndArchitecture:
        'Edificio civico barocco della metà del XVIII secolo con torre centrale campanaria a tre ordini sovrapposti, coronata da cupola sagomata rivestita in rame.',
      visitExperience:
        'Punto di riferimento visivo del centro storico, sede tuttora attiva dell’amministrazione civica e ottimo sfondo fotografico dalla Fontana di Nettuno.'
    },
    highlights: [
      {
        title: 'Torre dell’orologio e portale principale',
        detail:
          'La torre ottagonale nella parte superiore ospita il quadrante dell’orologio cittadino e termina con un doppio bulbo barocco sormontato da una banderuola. Alla base si apre il portale barocco affiancato da lapidi e dallo stemma civico con il cervo araldico.'
      },
      {
        title: 'Le "Sette Case" (Siedem Domków) e galleria coperta',
        detail:
          'Addossate al fianco orientale del municipio si allineano sette strette casette d’epoca che ospitavano un tempo banchi del pane, macellerie e botteghe. La copertura vetrata ottocentesca-contemporanea ospita oggi mostre fotografiche e sportelli informativi.'
      },
      {
        title: 'Atrio storico ed esposizioni civiche',
        detail:
          'Durante gli orari d’ufficio l’ingresso permette di sbirciare la grande sala consiliare e le bacheche dedicate alle città gemellate e alla storia di Jelenia Góra.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti',
      locationAndAccess: 'Plac Ratuszowy 58, al centro esatto del Rynek pedonale di Jelenia Góra.',
      publicTransport: 'Fermate autobus MZK centrali in zona Podwale e Plac Niepodległości a circa 300 metri.',
      openingHoursNote: 'L’esterno è visibile in qualsiasi momento; gli spazi interni comunali seguono i normali orari d’ufficio dal lunedì al venerdì. Verificare sul sito ufficiale.',
      ticketsNote: 'Accesso gratuito all’esterno e alla galleria passante diurna.',
      officialSite: 'https://www.jeleniagora.pl',
      accessibility: 'Accesso al piano terra dalla piazza interamente livellato e privo di barriere.',
      tips: 'Percorrere il passaggio interno della galleria dietro le sette casette per scoprire la bella veduta scorciata sulle facciate occidentali della piazza.',
      practicalSummary:
        'Il Municipio è sempre visibile dall’esterno sulla piazza pedonale, mentre gli interni e la galleria coperta seguono gli orari lavorativi degli uffici municipali dal lunedì al venerdì. Non è previsto biglietto d’ingresso e l’area esterna è pienamente accessibile. Eventuali visite alle sale storiche o mostre temporanee sono da verificare sul sito ufficiale.'
    },
    curiosities: [
      'Il crollo improvviso del vecchio campanile medievale del 1739 avvenne fortunatamente di domenica mattina poco prima della fine delle funzioni in basilica, evitando stragi nella piazza del mercato.',
      'Le banderuole della torre recano la data della ricostruzione settecentesca e furono dorate durante l’ultimo restauro del complesso.'
    ],
    nearbyPlaceIds: ['jeleni-piazza-del-mercato', 'jeleni-basilica-dei-santi-erasmo-e-pancrazio', 'jeleni-torre-del-castello']
  },
  {
    id: 'jeleni-torre-del-castello',
    cityId: 'jelenia-gora',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Torre del Castello',
    namePl: 'Baszta Zamkowa',
    zone: 'Jelenia Góra',
    type: 'castello',
    stars: 1,
    categories: ['storico'],
    lat: 50.9031,
    lon: 15.7353,
    description: {
      presentation:
        'Conosciuta anche come Torre del Muro o Baszta Zamkowa per la sua prossimità alla scomparsa porta occidentale della città, questa massiccia torre difensiva cilindrica di trentasei metri costituisce uno dei migliori testimoni superstiti della cinta muraria medievale di Jelenia Góra. Edificata in solida pietra granitica di cava locale e mattoni, presenta feritoie strette nella parte inferiore e un caratteristico camminamento sommitale con loggia panoramica coperta da tetto conico a falde, aggiunta in età moderna. Oggi aperta come punto di osservazione civico gestito insieme all’associazione locale degli amici della città, la torre permette di salire fino alla galleria superiore da cui si gode una veduta nitida a 360 gradi sui tetti rossi del Rynek, sul profilo della Basilica dei Santi Erasmo e Pancrazio e, nelle giornate limpide, sull’intera cresta granitica dei Monti dei Giganti con la vetta dello Śnieżka.',
      historicalContext:
        'Le fortificazioni in pietra attorno a Jelenia Góra furono innalzate a partire dalla metà del XIV secolo sotto il duca Bolko II di Świdnica-Jawor, dotando il centro commerciale di doppie mura, fossati e trentasei torri o bastioni difensivi. La Baszta Zamkowa sorse tra il 1350 e il XV secolo a presidio del fianco occidentale della città, proprio accanto alla Porta del Castello (Brama Zamkowa) lungo la strada diretta verso Lwówek Śląski e la Germania. Quando le mura persero efficacia militare e vennero smantellate nell’Ottocento per far spazio ai viali alberati (planty), questa torre venne risparmiata perché adattata a belvedere romantico e magazzino civico; dal 2014 è stata restaurata e riaperta al pubblico.',
      artAndArchitecture:
        'Torre cilindrica medievale in pietrame slesiano con coronamento ottocentesco a merli e ballatoio panoramico ligneo protetto da copertura a cuspide.',
      visitExperience:
        'Breve salita interna tramite scale a chiocciola e rampe di legno fino al terrazzo coperto, molto apprezzata dai fotografi.'
    },
    highlights: [
      {
        title: 'Galleria panoramica a 360 gradi',
        detail:
          'Dalle finestre sommitali della torre lo sguardo spazia sopra le tegole barocche della Piazza del Mercato fino alle colline di Góra Szybowcowa e alle cime dei Karkonosze. Pannelli orientativi aiutano a riconoscere le principali vette all’orizzonte.'
      },
      {
        title: 'Muratura medievale e vestigia della cinta muraria',
        detail:
          'Alla base della Baszta si leggono bene i blocchi di pietra grezza trecenteschi e il raccordo con i resti delle mura e dei vicini giardini lungo Ulica Podwale. Pochi metri più in là sorge l’altra torre storica della città, la Baszta Grodzka.'
      }
    ],
    practical: {
      recommendedTime: '20–30 minuti',
      locationAndAccess: 'All’incrocio tra Plac Ratuszowy, Ulica Obrońców Pokoju e Ulica Podwale, al margine occidentale del centro storico.',
      publicTransport: 'Fermate autobus urbani di Podwale e Wolności a 150 metri.',
      openingHoursNote: 'Aperta al pubblico prevalentemente da maggio a ottobre e nei fine settimana della bella stagione; chiusa con forte vento o ghiaccio. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito o simbolico di pochi złoty secondo la gestione associativa stagionale. Verificare sul sito ufficiale.',
      officialSite: 'https://visitjeleniagora.pl',
      accessibility: 'Accesso ai piani superiori esclusivamente tramite ripide scale interne non compatibili con carrozzine.',
      tips: 'Salire nelle ore pomeridiane terse per avere il sole alle spalle fotografando il Rynek e la Basilica di Sant’Erasmo e Pancrazio.',
      practicalSummary:
        'La Torre del Castello è accessibile generalmente nella stagione mite da primavera ad autunno con ingresso gratuito o modesto contributo locale. La salita comporta circa centoventi gradini su scale interne strette e ripide, risultando non accessibile a chi ha mobilità ridotta. Gli orari di apertura stagionali vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il nome "Zamkowa" non indica la presenza di un castello interno alla piazza, ma ricordava un antico maniero difensivo extramurario sul vicino colle Hausberg alla confluenza dei fiumi Bóbr e Kamienna.',
      'Nel Medioevo e fino al XVII secolo la torre ospitò anche celle per prigionieri prima che venisse adattata a torre d’osservazione romantica.'
    ],
    nearbyPlaceIds: ['jeleni-piazza-del-mercato', 'jeleni-basilica-dei-santi-erasmo-e-pancrazio', 'jeleni-municipio']
  },
  {
    id: 'jeleni-parco-norvegese',
    cityId: 'jelenia-gora',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Parco Norvegese',
    namePl: 'Park Norweski',
    zone: 'Cieplice',
    type: 'natura',
    stars: 1,
    categories: ['ambientale'],
    lat: 50.869,
    lon: 15.685,
    description: {
      presentation:
        'Situato sul lato meridionale di Cieplice Śląskie-Zdrój lungo la sponda del fiume Wrzosówka, subito oltre l’arteria che lo separa dal Parco Termale, il Parco Norvegese (Park Norweski) è uno dei giardini pubblici più originali della Bassa Slesia. Deve il proprio nome allo straordinario Padiglione Norvegese in legno che domina l’altura centrale del parco: una costruzione fiabesca in tronchi d’abete scolpiti a testa di drago, balconate intagliate e tetto ripido in stile scandinavo, ispirata a un noto ristorante di Oslo. Intorno al padiglione il parco si sviluppa su diciannove ettari di prati ondulati, ponticelli romantici sul torrente, laghetti con isolotti verdi e ricche collezioni botaniche di rododendri, azalee, magnolie e vecchi alberi di ginkgo biloba e faggi rossi, diventando il punto d’accesso ideale al Museo di Storia Naturale ospitato un tempo all’interno del padiglione stesso.',
      historicalContext:
        'Il parco fu creato nei primi anni del Novecento su iniziativa del facoltoso industriale della carta Eugen Füllner, proprietario della vicina villa, il quale volle regalare agli ospiti delle terme di Cieplice uno spazio paesaggistico di gusto nordico. Nel 1906–1908 fece costruire su progetto ispirato al celebre ristorante Frognerseteren di Kristiania (Oslo) il grande padiglione in legno in stile "drakestil", destinato per decenni a caffè termale e ritrovo estivo. Dopo la Seconda guerra mondiale l’edificio accolse le importanti collezioni ornitologiche ed entomologiche provenienti dagli eredi Schaffgotsch, funzionando come Museo di Storia Naturale fino al recente trasferimento delle raccolte principali nell’ex priorato cistercense di Cieplice.',
      artAndArchitecture:
        'Parco paesaggistico primo-novecentesco di impronta romantica dominato da una rara architettura lignea norvegese (dragestil) unica nel panorama slesiano.',
      visitExperience:
        'Passeggiata piacevolissima in piano tra laghetti, anatre, rododendri primaverili e vedute sul Padiglione Norvegese.'
    },
    highlights: [
      {
        title: 'Padiglione Norvegese (Pawilon Norweski)',
        detail:
          'Costruito interamente in legno scuro con intagli mitologici scandinavi sui colmi del tetto e ampie verande panoramiche, sembra trasportato direttamente dai fiordi norvegesi ai piedi dei Monti dei Giganti. Anche dall’esterno costituisce una delle architetture più singolari di Cieplice.'
      },
      {
        title: 'Laghetto con isolotto e torrente Wrzosówka',
        detail:
          'Al centro del giardino si apre un ampio specchio d’acqua attraversato da ponticelli in legno e circondato da salici piangenti e faggi secolari. In primavera e all’inizio dell’estate le sponde fioriscono di spettacolari rododendri multicolori.'
      }
    ],
    practical: {
      recommendedTime: '40–60 minuti',
      locationAndAccess: 'Via Cieplicka / Aleja Jana Pawła II a Cieplice, subito a sud-est del Park Zdrojowy lungo il fiume Wrzosówka.',
      publicTransport: 'Fermate autobus urbani MZK "Cieplice Park Norweski" o "Plac Piastowski" entro 400 metri.',
      openingHoursNote: 'Parco pubblico sempre aperto tutti i giorni dell’anno.',
      ticketsNote: 'Ingresso al parco completamente gratuito.',
      officialSite: 'https://visitjeleniagora.pl',
      accessibility: 'Viali principali ampi, compatti e quasi interamente pianeggianti lungo il laghetto.',
      tips: 'Visitare il parco tra fine maggio e giugno, quando la fioritura dei grandi cespugli di rododendri e azalee trasforma l’area in un giardino botanico.',
      practicalSummary:
        'Il Parco Norvegese è accessibile gratuitamente 24 ore su 24 tutto l’anno con viali pianeggianti adatti a tutti. Eventuali aperture straordinarie o eventi all’interno dello storico Padiglione Norvegese vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Il mecenate Eugen Füllner fece arrivare operai specializzati per ricreare fedelmente gli incastri tradizionali del legno scandinavo e decorò il ristorante con trofei di alci e ritratti nordici.',
      'Durante i mesi invernali le lievi colline del parco vengono utilizzate dai bambini del quartiere per scendere con lo slittino verso i prati del torrente.'
    ],
    nearbyPlaceIds: ['jeleni-cieplice-quartiere-termale', 'jeleni-museo-di-storia-naturale', 'jeleni-palazzo-schaffgotsch']
  },
  {
    id: 'jeleni-museo-di-storia-naturale',
    cityId: 'jelenia-gora',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Museo di Storia Naturale',
    namePl: 'Muzeum Przyrodnicze',
    zone: 'Jelenia Góra',
    type: 'museo',
    stars: 1,
    categories: ['storico', 'ambientale'],
    lat: 50.8655,
    lon: 15.678,
    description: {
      presentation:
        'Ospitato negli spazi monumentali dell’antico complesso monastico cistercense-barocco di Cieplice, proprio accanto alla Chiesa di San Giovanni Battista su Plac Piastowski, il Museo di Storia Naturale di Jelenia Góra custodisce una delle collezioni naturalistiche e ornitologiche più ricche della Polonia. Il moderno allestimento interattivo su due piani guida i visitatori tra oltre ottocento esemplari tassidermici di uccelli provenienti da tutti i continenti, migliaia di farfalle esotiche e autoctone, minerali rari e quarzi dei Monti dei Giganti, oltre a diorami dedicati agli ecosistemi della valle di Jelenia Góra. Particolarmente apprezzati dalle famiglie sono gli ambienti immersivi con suoni della foresta e la sezione dedicata alla realtà virtuale delle cime dei Karkonosze. Il percorso si completa inoltre visitando il chiostro settecentesco dell’ex prepositura cistercense, affrescato con scene dell’ordine monastico e storia locale.',
      historicalContext:
        'Il nucleo originario del museo nasce dalla straordinaria raccolta privata di uccelli, insetti, conchiglie e minerali riunita tra Settecento e Ottocento dai conti Schaffgotsch di Cieplice — prima custodita nella torre e nei padiglioni del loro palazzo. Dopo il 1945 il patrimonio fu statalizzato e aperto al pubblico nel 1953 all’interno del Padiglione Norvegese nel parco omonimo, dove rimase per oltre sessant’anni. Tra il 2012 e il 2014 la città ha restaurato il grandioso complesso settecentesco dell’ex prepositura cistercense di Cieplice (eretta nel 1684–1712 dall’abate Bernardo Rosa), trasferendovi il museo con un progetto espositivo tecnologicamente aggiornato.',
      artAndArchitecture:
        'Ex residenza monastica barocca a corte quadrangolare annessa alla parrocchia di Cieplice, con refettorio affrescato, corridoi voltati a vela e moderne teche multimediali.',
      visitExperience:
        'Museo dinamico, chiaro e luminoso, particolarmente consigliato sia come preparazione alle escursioni nei Monti dei Giganti sia per chi viaggia con ragazzi e bambini.'
    },
    highlights: [
      {
        title: 'Collezione ornitologica e farfalle del mondo',
        detail:
          'Oltre duemila metri quadrati espositivi espongono rapaci, trampolieri, pappagalli tropicali e specie estinte o rarissime raccolte tra XIX e XX secolo, accompagnate da grandi bacheche entomologiche di straordinaria policromia.'
      },
      {
        title: 'Minerali e fauna dei Monti dei Giganti',
        detail:
          'I grandi diorami ricostruiscono la fascia boscosa, la torbiera alpina e le rupi granitiche dei Karkonosze, mostrando cristalli di quarzo fumé, ametiste locali e le specie protette del parco nazionale.'
      },
      {
        title: 'Sala storica della Prepositura Cistercense',
        detail:
          'Oltre al patrimonio scientifico il museo valorizza l’antico refettorio monastico con gli affreschi barocchi originari e una piccola esposizione dedicata alla storia termale di Cieplice.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Via Cieplicka 11A, alle spalle del Palazzo Schaffgotsch e di Plac Piastowski nel centro di Cieplice.',
      publicTransport: 'Autobus MZK (linee 6, 7, 9, 15, 17) con fermata a Cieplice Plac Piastowski.',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica; chiuso il lunedì e nelle maggiori festività. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso a pagamento con tariffe ridotte per ragazzi, famiglie e senior; spesso un giorno settimanale è gratuito. Verificare sul sito ufficiale.',
      officialSite: 'https://www.muzeumprzyrodnicze.pl',
      accessibility: 'Il nuovo complesso nell’ex prepositura dispone di ascensore, rampe e servizi dedicati alle persone con disabilità motoria.',
      tips: 'Combinare l’ingresso con una passeggiata nel Parco Norvegese e una sosta di fronte al Palazzo Schaffgotsch.',
      practicalSummary:
        'Il Museo di Storia Naturale apre di norma dal martedì alla domenica con chiusura il lunedì. L’edificio restaurato è ben accessibile grazie ad ascensore e percorsi piani; tariffe, giornate gratuite ed eventuali laboratori vanno verificati sul sito ufficiale.'
    },
    curiosities: [
      'Tra i pezzi ornitologici storici conservati nel fondo Schaffgotsch figurano esemplari raccolti durante spedizioni scientifiche dell’Ottocento in Sud America, Africa ed Estremo Oriente.',
      'Sul fianco del cortile monastico sorge ancora l’imponente tiglio e il giardino barocco che un tempo servivano ai monaci cistercensi provenienti dall’abbazia madre di Krzeszów.'
    ],
    nearbyPlaceIds: ['jeleni-cieplice-quartiere-termale', 'jeleni-palazzo-schaffgotsch', 'jeleni-parco-norvegese']
  }
];
