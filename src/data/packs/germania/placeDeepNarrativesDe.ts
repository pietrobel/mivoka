export interface FlagshipDeOverride {
  presentationAppend?: string;
  historyAppend?: string;
  artAppend?: string;
  visitAppend?: string;
  extraHighlights?: { title: string; detail: string }[];
  extraCuriosities?: string[];
}

export const FLAGSHIP_DE_OVERRIDES: Record<string, FlagshipDeOverride> = {
  'berlino-porta-brandeburgo': {
    presentationAppend:
      'Aperta alla fine del Settecento sul limite occidentale del viale trionfale di Unter den Linden, la porta segna ancora oggi il passaggio simbolico tra l’antica città reale prussiana a est e l’immenso polmone verde del Tiergarten e del quartiere governativo a ovest.',
    historyAppend:
      'Sopravvissuta miracolosamente in piedi fra le macerie del maggio 1945 pur con la Quadriga devastata — poi rifusa dagli stampi originali nel 1958 in un raro gesto di collaborazione tra Berlino Est e Berlino Ovest —, tornò al centro dell’attenzione mondiale nel giugno 1987 col celebre appello di Ronald Reagan («Mr. Gorbachev, tear down this wall!») e nella notte storica della riunificazione tedesca del 3 ottobre 1990.',
    visitAppend:
      'Nelle ore di chiusura al traffico e nei grandi eventi civici Pariser Platz si trasforma nel punto d’incontro naturale di tutta la città: vale la pena attraversare a piedi i cinque fornici dorici osservando dal centro l’allineamento perfetto tra la Colonna della Vittoria nel Tiergarten e la Torre della Televisione ad Alexanderplatz.',
    extraHighlights: [
      {
        title: 'Bassorilievi delle Metope e Passeggio sul Tiergarten',
        detail: 'Sotto la trabeazione dorica i rilievi narrano le imprese di Ercole e la vittoria dell’ordine sul caos, aprendo la prospettiva lungo la Straße des 17. Juni.',
      },
    ],
    extraCuriosities: [
      'Durante il restauro della Quadriga negli anni Cinquanta l’amministrazione di Berlino Est rimosse temporaneamente la croce di ferro e l’aquila prussiana dallo scettro della dea della Vittoria, poi ricollocate nel 1991.',
    ],
  },
  'berlino-isola-dei-musei': {
    presentationAppend:
      'I cinque edifici storici disposti sulla punta settentrionale dell’isola fluviale formano un unicum museale europeo concepito nell’Ottocento come santuario educativo aperto a tutta la cittadinanza.',
    historyAppend:
      'Concepita da re Federico Guglielmo IV nel 1841 come «libero distretto dell’arte e della scienza», la Museumsinsel superò l’aspro conflitto fra Est e Ovest durante la Guerra Fredda per essere poi unificata dal celebre Masterplan architettato nel 1999 in seguito all’iscrizione UNESCO.',
    artAppend:
      'La connessione ipogea della «Promenade Archeologica» e la luminosa galleria d’ingresso della James-Simon-Galerie con gli alti colonnati bianchi di David Chipperfield ricompongono l’armonia ottocentesca di Karl Friedrich Schinkel e Friedrich August Stüler.',
    extraHighlights: [
      {
        title: 'James-Simon-Galerie sul Kupfergraben',
        detail: 'Elegante padiglione contemporaneo in pietra calcarea ricostruita di David Chipperfield che funge da porta d’ingresso unitaria all’Isola.',
      },
    ],
  },
  'berlino-reichstag': {
    presentationAppend:
      'Sede del Bundestag federale, il palazzo ottocentesco unisce le solenni colonne del Secondo Impero alla più celebre architettura trasparente della democrazia tedesca contemporanea: la cupola di vetro e acciaio firmata da Norman Foster.',
    historyAppend:
      'Dal balcone occidentale Philipp Scheidemann proclamò la prima Repubblica tedesca il 9 novembre 1918; dopo l’incendio del 1933 e l’assalto finale dell’Armata Rossa nel maggio 1945 — i cui graffiti in cirillico dei soldati sovietici sono stati volutamente preservati all’interno — l’edificio rimase deserto sul confine fino al voto del 1991 che riportò capitale e parlamento a Berlino.',
    visitAppend:
      'Anche la terrazza esterna ai piedi della cupola vetrata garantisce un colpo d’occhio spettacolare su tutto il distretto governativo («Band des Bundes») lungo l’ansa della Sprea.',
    extraHighlights: [
      {
        title: 'Cono di specchi e ventilazione naturale',
        detail: 'Un imbuto rivestito da 360 specchi riflette la luce solare dentro l’aula parlamentare sottostante riducendo drasticamente i consumi energetici.',
      },
    ],
    extraCuriosities: [
      'La registrazione nominativa gratuita online per la salita alla cupola va fatta spesso settimane prima, ma presso il chiosco di Scheidemannstraße restano talvolta pochi pass giornalieri residui con documento d’identità.',
    ],
  },
  'berlino-duomo': {
    presentationAppend:
      'Affacciata sui prati verdi del Lustgarten sull’Isola dei Musei, la monumentale Cattedrale evangelica guglielmina sfoggia una delle cupole più imponenti d’Europa e ospita nella propria cripta dinastica quasi un secolo di storia prussiana degli Hohenzollern.',
    historyAppend:
      'Eretta tra il 1894 e il 1905 da Julius Carl Raschdorff per volontà di Guglielmo II come «San Pietro protestante» dell’Impero tedesco sul sito dell’antica chiesa barocca di Boumann, la cattedrale perse la lanterna della cupola per una bomba incendiaria nel 1944 venendo poi pazientemente restaurata fino al 1993.',
    visitAppend:
      'La salita di 270 gradini fino al ballatoio esterno sotto la cupola premia con la vista più limpida sull’Isola dei Musei, sul Palazzo Reale ricostruito (Humboldt Forum) e sul viale di Unter den Linden.',
    extraHighlights: [
      {
        title: 'Grande Organo Sauer a 7.269 canne',
        detail: 'Uno dei maggiori organi romantici tardo-ottocenteschi rimasti in Europa, protagonista di frequenti rassegne concertistiche serali.',
      },
      {
        title: 'Cripta degli Hohenzollern (Hohenzollerngruft)',
        detail: 'Oltre novanta sarcofagi e tombe monumentali della casa reale prussiana dal Cinquecento al primo Novecento.',
      },
    ],
  },
  'potsdam-sanssouci': {
    presentationAppend:
      'Più raccolto e intimo rispetto a Versailles, il Castello di Sanssouci fu concepito da Federico il Grande non come vetrina del potere statale bensì come «rifugio senza preoccupazioni» dove filosofare, suonare il flauto con Voltaire e riposare accanto ai propri cani levrieri.',
    historyAppend:
      'Progettato secondo gli schizzi dello stesso sovrano dall’architetto Georg Wenzeslaus von Knobelsdorff tra il 1745 e il 1747 sopra sei terrazze esposte a sud per coltivare viti e fichi sotto serre vetrate, il castello mantenne indenne quasi ogni arredo originale attraversando guerre napoleoniche e conflitto mondiale.',
    artAppend:
      'Nelle dodici stanze al piano terra risplendono il Marmorsaal ovale ispirato al Pantheon, il celebre Gabinetto di Voltaire rivestito di intagli lignei dorati con scimmie e pappagalli e la biblioteca rotonda di legno di cedro profumato con oltre duemila volumi in francese.',
    extraHighlights: [
      {
        title: 'Terrazze vetrate della Collina dei Vigneti',
        detail: 'Sei ripiani curvi sostenuti da muretti con nicchie vetrificabili per fichi e uve da tavola davanti alla grande fontana circolare.',
      },
    ],
    extraCuriosities: [
      'Federico II chiese per testamento di essere sepolto in semplicità sulla terrazza accanto ai suoi adorati levrieri, desiderio esaudito soltanto nel 1991 dopo la riunificazione tedesca; ancora oggi i visitatori depongono patate sulla sua lapide in omaggio all’introduzione del tubero in Prussia.',
    ],
  },
  'monaco-marienplatz': {
    presentationAppend:
      'Cuore pulsante di Monaco fin dalla fondazione nel 1158, Marienplatz intreccia il profilo fiabesco neogotico del Municipio Nuovo e la vicina eleganza del Municipio Vecchio con la colonna barocca dorata che celebra la pace della Guerra dei Trent’anni.',
    historyAppend:
      'Originariamente chiamata «Schrannenplatz» per il mercato dei cereali fino al XIX secolo, la piazza prese il nome attuale dalla Colonna di Maria innalzata nel 1638 per ringraziare la Vergine dello scampato saccheggio svedese; tra il 1867 e il 1909 Georg von Hauberrisser costruì invece l’immenso Neues Rathaus di gusto fiammingo.',
    visitAppend:
      'Oltre all’appuntamento delle 11:00 e delle 12:00 sotto la torre del Carillon (Glockenspiel), vale la pena varcare gli archi interni del Municipio Nuovo fino al tranquillo Prunkhof neogotico e alla storica biblioteca giuridica decorata in legno.',
    extraHighlights: [
      {
        title: 'Carillon del Glockenspiel con 43 campane',
        detail: 'Due piani di figure a grandezza quasi naturale rievocano le nozze ducali del 1568 e la danza dei bottai («Schäfflertanz»).',
      },
    ],
    extraCuriosities: [
      'Proprio ai piedi delle statue sulla colonna della Mariensäule si trova il punto geodetico zero da cui vengono misurate tutte le distanze stradali dalla Baviera.',
    ],
  },
  'monaco-residenza': {
    presentationAppend:
      'Con oltre centotrenta stanze visitabili e dieci corti interne, la Residenz dei Wittelsbach è il più vasto palazzo cittadino di tutta la Germania e un campionario completo dell’arte europea dal Rinascimento al Neoclassicismo.',
    historyAppend:
      'Nata nel 1385 come castello d’angolo fortificato e ampliata per quattro secoli da duchi, principi elettori e re bavaresi, fu quasi rasa al suolo nel 1944: grazie allo smontaggio preventivo di stucchi, arazzi, argenti e boiserie, venne ricostruita dal 1945 in poi con uno dei cantieri filologici più grandiosi del dopoguerra.',
    visitAppend:
      'Dedicando almeno due o tre ore al circuito museale si attraversa l’abbagliante Antiquarium cinquecentesco, si entra nella Schatzkammer dei gioielli reali e si conclude nell’intima e indimenticabile sala rococò dorata dell’Altes Residenztheater (Cuvilliés-Theater).',
    extraHighlights: [
      {
        title: 'Grottenhof e Perseo bronzeo',
        detail: 'Cortiletto rinascimentale decorato con migliaia di conchiglie, cristalli di rocca e coralli attorno a una fontana manierista.',
      },
    ],
  },
  'alpi-neuschwanstein': {
    presentationAppend:
      'Arroccato su un’aspra cresta dolomitica sopra la gola del Pöllat e i laghi Alpsee e Schwansee, Neuschwanstein incarna l’ideale assoluto del castello romantico medievale immaginato dal «Re delle Fiabe» Ludovico II di Baviera.',
    historyAppend:
      'Progettato non da un architetto ma dallo scenografo teatrale monacense Christian Jank a partire dal 1869 e dedicato a Richard Wagner e alle saghe del Graal, rimase incompiuto alla morte del sovrano nel 1886 e fu aperto immediatamente al pubblico poche settimane più tardi.',
    visitAppend:
      'Dopo l’ingresso regolato da biglietto orario si raggiunge in dieci minuti il celebre ponte sospeso Marienbrücke sopra la cascata per la fotografia frontale classica sul castello e sulla piana dell’Algovia.',
    extraHighlights: [
      {
        title: 'Sala del Trono bizantineggiante',
        detail: 'Salone alto due piani con pavimento a mosaico vegetale e grande lampadario d’ottone dorato a forma di corona bizantina (privo però del trono mai realizzato).',
      },
      {
        title: 'Grotta artificiale e Tecnologia Ottocentesca',
        detail: 'Dietro le parvenze medievali il castello celava riscaldamento centrale ad aria calda, acqua corrente e collegamenti telefonici pionieristici.',
      },
    ],
  },
  'colonia-duomo': {
    presentationAppend:
      'Con le sue due torri gemelle alte 157 metri che sfiorano i binari della stazione centrale, la Cattedrale dei Santi Pietro e Maria è l’opera suprema del gotico internazionale tedesco e il monumento più visitato della Germania.',
    historyAppend:
      'Iniziato nel 1248 per custodire le preziose reliquie dei Re Magi traslate da Milano da Federico Barbarossa nel 1164 e interrotto nel 1560 per trecento anni con la celebre gru medievale rimasta ferma sulla torre sud, venne completato fra il 1842 e il 1880 grazie ai ritrovati progetti originali trecenteschi e al sostegno nazionale tedesco.',
    artAppend:
      'Oltre all’immensa arca in oro e smalti dei Re Magi di Nicola da Verdun dietro l’altare maggiore, custodisce la Croce di Gerone del X secolo, l’altare dei Patroni cittadini di Stefan Lochner e la contemporanea vetrata a 11.263 tasselli colorati disegnata da Gerhard Richter nel transetto sud.',
    extraHighlights: [
      {
        title: 'Vetrata astratta di Gerhard Richter (2007)',
        detail: 'Migliaia di quadrati di vetro soffiato in settantadue colori che rifrangono la luce solare come un mosaico digitale sul transetto.',
      },
      {
        title: 'Salita alla Torre Sud (533 gradini)',
        detail: 'Faticosa scala a chiocciola fino alla cella della gigantesca campana «Dicker Pitter» da 24 tonnellate e al panorama sul Reno.',
      },
    ],
  },
  'aquisgrana-cattedrale': {
    presentationAppend:
      'Primo monumento tedesco iscritto nella Lista del Patrimonio Mondiale UNESCO nel 1978, il Duomo di Aquisgrana custodisce intatto da oltre milleduecento anni il cuore architettonico dell’Impero Carolingio: l’ottagono musivo costruito per Carlo Magno.',
    historyAppend:
      'Edificata attorno al 796–805 da Oddone di Metz ispirandosi a San Vitale a Ravenna per fungere da cappella imperiale di palazzo, ospitò la sepoltura dello stesso Carlo Magno nell’814 e vide l’incoronazione solenne di trentuno re tedeschi tra il 936 e il 1531 sul trono marmoreo ancora in situ nella galleria superiore.',
    artAppend:
      'L’ottagono centrale carolingio a due ordini di archi rivestito da marmi romani e mosaici aurei dialoga con il coro gotico aggiunto nel 1414 — soprannominato la «Casa di Vetro» per le sue vetrate alte oltre ventisette metri — e con l’imponente candelabro a corona del Barbarossa.',
    extraHighlights: [
      {
        title: 'Trono Marmoreo di Carlo Magno',
        detail: 'Sei gradini in marmo bianco provenienti probabilmente dalla Chiesa del Santo Sepolcro a Gerusalemme su cui sedevano gli imperatori neoeletetti.',
      },
      {
        title: 'Cassa d’oro di Carlo Magno (Karlsschrein)',
        detail: 'Grandioso reliquiario gotico-romanico completato nel 1215 dove riposano tuttora le spoglie dell’imperatore nel coro luminoso.',
      },
    ],
  },
  'dresda-frauenkirche': {
    presentationAppend:
      'Simbolo universale di riconciliazione e rinascita civica, la cupola in pietra arenaria della Frauenkirche domina nuovamente la Piazza del Neumarkt di Dresda dopo essere rimasta per quarantacinque anni un cumulo di rovine annerite come monito contro la guerra.',
    historyAppend:
      'Costruita tra il 1726 e il 1743 su progetto geniale di George Bähr per la comunità luterana sassone, crollò il 15 febbraio 1945 dopo i terribili bombardamenti incendiari. Ricostruita pietra su pietra tra il 1994 e il 2005 grazie a donazioni da tutto il mondo — recuperando quasi il 45% dei blocchi originali riconoscibili dal colore scuro sulla facciata — fu consacrata nuovamente davanti a centomila cittadini.',
    visitAppend:
      'All’interno colpisce l’atmosfera luminosa, quasi teatrale, dei cinque ordini di tribune barocche pastello intorno all’altare ricostruito; l’ascensore e la rampa elicoidale sotto la doppia calotta della cupola permettono poi di uscire fino alla lanterna esterna a 67 metri d’altezza.',
    extraHighlights: [
      {
        title: 'Croce dorata della cupola donata dalla Gran Bretagna',
        detail: 'Forgiata dall’orafo britannico Alan Smith, il cui padre aveva partecipato ai bombardamenti aerei su Dresda nel 1945.',
      },
    ],
  },
  'dresda-zwinger': {
    presentationAppend:
      'Eretto da Matthäus Daniel Pöppelmann e dallo scultore Balthasar Permoser fra il 1709 e il 1728 per le giostre cavalleresche e gli agrumi invernali di Augusto il Forte, lo Zwinger è il capolavoro più gioioso e teatrale del barocco festivo europeo.',
    artAppend:
      'L’immenso cortile a giardini simmetrici è abbracciato da gallerie curvilinee vetrate, padiglioni a tetto ramato come il celebre Kronentor sormontato dalla corona reale polacca e il Wallpavillon popolato di fauni e ninfe scolpite; l’ala ottocentesca di Gottfried Semper ospita invece la celeberrima Gemäldegalerie Alte Meister.',
    visitAppend:
      'La passeggiata sopra le gallerie superiori del muro (gratis tutto il giorno!) offre le inquadrature migliori sulle fontane del Nymphenbad nascoste sul fianco del complesso e sulle quattro stagioni scolpite del Cortile.',
    extraHighlights: [
      {
        title: 'Nymphenbad e Carillon in Porcellana di Meissen',
        detail: 'Fontana a cascata barocca popolata di ninfe e tritori nell’angolo nord-ovest accanto alle campane bianche del Glockenspielpavillon.',
      },
    ],
  },
  'amburgo-elbphilharmonie': {
    presentationAppend:
      'Sulla punta estrema della penisola di HafenCity, la spettacolare onda di vetro della Elbphilharmonie progettata da Herzog & de Meuron trasforma lo skyline portuale di Amburgo appoggiandosi direttamente sulle mura storiche in mattoni di un magazzino di cacao del 1963.',
    artAppend:
      'La grande sala sinfonica sospesa acusticamente su molle d’acciaio adotta la configurazione «a vigneto» studiata da Yasuhisa Toyota e rivestita da diecimila pannelli di gesso fibroso fresati su misura («White Skin») perché nessun ascoltatore disti più di trenta metri dal direttore d’orchestra.',
    visitAppend:
      'Salire lungo la celebre scala mobile curva «Tube» lunga 82 metri fino alla piazza panoramica pubblica gratuita posta a trentasette metri sul livello del porto (tra la parte storica e quella vetrata) è ormai un rito imprescindibile di ogni visita ad Amburgo.',
    extraHighlights: [
      {
        title: 'Plaza Panoramica Pubblica a 37 metri',
        detail: 'Balconata circolare continua a 360 gradi aperta attorno all’intero edificio con vista sulle gru del porto, Speicherstadt e San Michele.',
      },
    ],
  },
  'treviri-porta-nigra': {
    presentationAppend:
      'Con quasi duemila anni di storia ininterrotta alle spalle, la monumentale Porta Nigra rimane la più vasta e meglio conservata porta cittadina di tutto l’antico Impero Romano ancora in piedi a nord delle Alpi.',
    historyAppend:
      'Iniziata attorno al 170 d.C. con pesanti blocchi di arenaria tenuti insieme senza malta solo da grappe metalliche e lasciata curiosamente incompiuta negli intagli delle colonne, si salvò dalla demolizione medievale perché nell’XI secolo l’eremita bizantino Simeone si fece murare dentro una torre trasformandola poi in santuario cristiano fino al ripristino napoleonico.',
    visitAppend:
      'Entrando al suo interno è emozionante salire su tutti i quattro piani originali della porta seguendo le tracce della trasformazione da fortezza militare romana a doppia chiesa medievale fino alle logge aperte sopra la Simeonsstraße.',
    extraHighlights: [
      {
        title: 'Abside romanica dell’antica chiesa di San Simeone',
        detail: 'Sul fianco orientale sopravvive ancora intatta l’abside medievale risparmiata da Napoleone quando fece liberare la struttura romana nel 1804.',
      },
    ],
  },
  'wurzburg-residenza': {
    presentationAppend:
      'Iscritta fra i primissimi siti UNESCO tedeschi e definita da Napoleone «la più bella canonica d’Europa», la Residenza dei Principi-Vescovi di Würzburg rappresenta il vertice assoluto dell’architettura palaziale barocca dell’Europa centrale.',
    artAppend:
      'Progettata dal geniale Balthasar Neumann tra il 1720 e il 1744, culmina nello sbalorditivo Scalone d’Onore (Treppenhaus) privo di pilastri intermedi sotto un’immensa volta piana affrescata tra il 1752 e il 1753 da Giambattista Tiepolo con la celebrazione allegorica dei Quattro Continenti.',
    visitAppend:
      'La sala dello scalone e la vicina Hofkirche si visitano con calma lasciando spazio all’itinerario nei giardini terrazzati dell’Hofgarten sul retro, popolati da sculture rococò giocose di Johann Peter Wagner.',
    extraHighlights: [
      {
        title: 'Kaisersaal e Gabinetto degli Specchi',
        detail: 'Salone ovale incrostato di marmi policromi, stucchi di Antonio Bossi e nuovi affreschi nuziali di Tiepolo insieme alla sala completamente rivestita di specchi dipinti.',
      },
    ],
  },
  'bamberga-altes-rathaus': {
    presentationAppend:
      'Costruito letteralmente su un minuscolo isolotto artificiale al centro della corrente del fiume Regnitz e collegato alle due rive da due ponti storici, l’Antico Municipio di Bamberga è una delle immagini più fiabesche e argute dell’urbanistica medievale europea.',
    historyAppend:
      'Secondo la tradizione locale, il principe-vescovo si rifiutò di cedere anche un solo metro quadrato della propria terra vescovile ai cittadini borghesi per costruire il palazzo comunale; i cittadini piantarono così migliaia di pali di quercia nel mezzo del fiume per fondare un’isola neutrale esattamente fra la «città vescovile» e la «città insulare».',
    artAppend:
      'La facciata esterna sfoggia uno straordinario spettacolo illusionistico settecentesco dipinto da Johann Anwander ricco di putti e finte architetture (dove spunta tridimensionalmente la gambetta di un cherubino), affiancato sul lato verso il ponte dall’elegante casetta a graticcio del Corpo di Guardia sospesa sull’acqua.',
    extraHighlights: [
      {
        title: 'Collezione Ludwig di Porcellane Europee',
        detail: 'Le sale interne ospitano una delle raccolte private più pregiate d’Europa di porcellane e maioliche settecentesche di Meissen, Strasburgo e Höchst.',
      },
    ],
  },
  'lipsia-thomaskirche': {
    presentationAppend:
      'Santuario mondiale della musica sacra barocca, la gotica Chiesa di San Tommaso custodisce sotto la pietra davanti all’altare maggiore le spoglie di Johann Sebastian Bach, che qui operò come Thomaskantor dal 1723 fino alla morte nel 1750.',
    historyAppend:
      'Fondata nel 1212 per i canonici agostiniani insieme allo storico coro giovanile dei Thomaner — attivo ininterrottamente da oltre ottocento anni —, vide predicare Martin Lutero nel 1539 alla nascita della Riforma in Sassonia e ospitò le prime esecuzioni storiche delle Passioni di Bach, di cantate celebri e dei mottetti di Mendelssohn.',
    visitAppend:
      'Il momento più emozionante per visitare la chiesa sono il venerdì alle 18:00 o il sabato alle 15:00 durante le celebri esibizioni delle «Motette» dal vivo cantate dal Thomanerchor sotto l’alto tetto spiovente in rame della navata.',
    extraHighlights: [
      {
        title: 'Due grandi organi storici di Bach e Sauer',
        detail: 'Sul ballatoio ovest troneggia il grande organo sinfonico Wilhelm Sauer, affiancato a nord dal celebre «Bach-Orgel» barocco costruito nel 2000.',
      },
    ],
  },
  'weimar-case-goethe-schiller': {
    presentationAppend:
      'Le due dimore storiche di Johann Wolfgang von Goethe sul Frauenplan e di Friedrich Schiller lungo l’Esplanade formano il cuore letterario del sito UNESCO di «Weimar Classica», permettendo di entrare letteralmente nelle stanze di lavoro dove nacquero il «Faust» e il «Guglielmo Tell».',
    artAppend:
      'Nella grande casa barocca gialla di Goethe quasi tutto è rimasto esattamente come al giorno della sua morte nel marzo 1832: dai calchi di scultura antica lungo lo scalone italiano alla camera gialla dei ricevimenti fino al modestissimo e austero studio e alla camera da letto con il letto di legno semplice.',
    visitAppend:
      'Oltre al biglietto di accesso interno conviene visitare anche l’annesso Goethe-Nationalmuseum per cogliere le ricerche botaniche, cromatiche e mineralogiche del poeta prima di percorrere l’elegante viale Schillerstraße fino alla mansarda luminosa di Friedrich Schiller.',
    extraHighlights: [
      {
        title: 'Collezione artistica e naturalistica di Goethe',
        detail: 'Oltre ventiseimila incisioni, maioliche rinascimentali italiane, rocce vulcaniche italiane e strumenti ottici della celebre Teoria dei Colori.',
      },
    ],
  },
  'eisenach-wartburg': {
    presentationAppend:
      'Arroccata a 411 metri d’altitudine sopra i boschi fitti della Turingia, la Fortezza della Wartburg è molto più di un castello medievale: è il luogo simbolico della lingua tedesca moderna, della leggenda dei cantori Minnesänger e della festa studentesca del 1817 per l’unità nazionale.',
    historyAppend:
      'Fondata attorno al 1067 dal conte Ludovico il Saltatore, accolse nel Duecento la corte poetica di santa Elisabetta d’Ungheria e Walther von der Vogelweide; nel 1521-1522 vi trovò rifugio segreto sotto falso nome («Junker Jörg») Martin Lutero, che proprio in una stanza spoglia del castello tradusse il Nuovo Testamento in soli dieci settimane fissando la lingua letteraria tedesca.',
    artAppend:
      'La Palas tardo-romanica del XII secolo conserva integre le eleganti gallerie ad arcate di pietra scolpita, affiancate nell’Ottocento dalle sale neoromaniche affrescate da Moritz von Schwind (che ispirarono Richard Wagner per l’opera «Tannhäuser») e dalla minuscola Lutherstube con scrittoio, vertebra di balena usata come sgabello e stufa in maiolica.',
    extraHighlights: [
      {
        title: 'Sängerfestsaal (Sala dei Cantori) e Palas Romanica',
        detail: 'Le splendide logge colonnate del XII secolo sono tra le più importanti architetture profane romaniche ancora integre dell’Europa centrale.',
      },
    ],
  },
  'dessau-bauhaus': {
    presentationAppend:
      'Manifesto costruito del Movimento Moderno internazionale e Patrimonio UNESCO, l’edificio principale del Bauhaus progettato da Walter Gropius nel 1925–1926 rivoluzionò per sempre l’architettura del Novecento attraverso la celebre facciata-cortina continua in vetro e cemento armato.',
    artAppend:
      'L’impianto asimmetrico a elica articola con cristallina chiarezza funzionale le tre ali destinate rispettivamente ai laboratori didattici (l’iconica scatola di vetro sospesa su struttura arretrata), alla scuola tecnica, al ponte amministrativo sopra la strada e all’edificio studio-alloggi degli studenti con i famosi piccoli balconi sporgenti sul retro.',
    visitAppend:
      'È possibile sia partecipare alle visite guidate didattiche che spiegano l’auditorium con le poltroncine tubolari di Marcel Breuer e la mensa, sia pernottare letteralmente in una delle camerette-studio restaurate degli allievi nella «Prellerhaus»!',
    extraHighlights: [
      {
        title: 'Pannelli tubolari e auditorium di Breuer',
        detail: 'Le sedute originali piegate in acciaio cromato del 1926 e l’impianto d’illuminazione geometrico disegnato nei laboratori scolastici.',
      },
    ],
  },
  'volklingen-ferriera': {
    presentationAppend:
      'Prima grande testimonianza dell’era industriale pesante al mondo iscritta nella Lista UNESCO (1994), la Völklinger Hütte conserva integralmente tutti gli altiforni, i soffiatori e i nastrini sopraelevati di una colossale acciaieria del XIX-XX secolo lungo le rive della Saar.',
    historyAppend:
      'Fondata nel 1873 e divenuta all’inizio del Novecento uno degli impianti siderurgici più produttivi d’Europa — impiegando tragicamente anche migliaia di lavoratori forzati durante la Seconda guerra mondiale, oggi ricordati da un percorso memoriale specifico — cessò la colata della ghisa nel 1986 trasformandosi in straordinario museo industriale e sede espositiva d’arte contemporanea.',
    visitAppend:
      'Oltre sette chilometri di passerelle segnalate conducono dal maestoso edificio dei giganti soffiatori a gas (Gebläsehalle) fino alla piattaforma panoramica a 45 metri d’altezza sopra i sei altiforni rugginosi affacciati sulla valle della Saar.',
    extraHighlights: [
      {
        title: 'Passerella sulla piattaforma di caricamento (Gichtbühne)',
        detail: 'Camminamento in quota a 27 metri tra i carrelli sospesi originali che versavano il minerale di ferro e il coke nella bocca degli altiforni.',
      },
    ],
  },
  'spira-cattedrale': {
    presentationAppend:
      'Eretta a partire dal 1030 dall’imperatore Corrado II lungo le acque del Reno, la Cattedrale Imperiale di Spira è la più grande chiesa romanica ancora conservata al mondo e il mausoleo solenne di otto imperatori e re medievali tedeschi.',
    artAppend:
      'La grandiosa navata lunga oltre centotrentaquattro metri mostra l’invenzione rivoluzionaria della copertura intera a volte a crociera in pietra a doppia campata (1082–1106), la splendida galleria nana esterna continua sotto i tetti di tutte le facciate e la spettacolare cripta a tre navate a colonne con capitelli a cubo.',
    visitAppend:
      'Da non perdere la discesa nella luminosa cripta imperiale dell’XI secolo per sostare davanti alle tombe di Enrico IV e Rodolfo d’Asburgo e la salita panoramica sui sessanta metri del Kaisersaal nella torre meridionale.',
    extraHighlights: [
      {
        title: 'Galleria nana perimetrale e Affreschi del Duomo',
        detail: 'Il corridoio ad archetti sotto il cornicione circonda senza interruzioni l’intero edificio fondendo suggestioni lombarde e imperiali.',
      },
    ],
  },
};
