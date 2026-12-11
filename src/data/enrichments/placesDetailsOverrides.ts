export interface HighlightDraft {
  title: string;
  detail: string;
}

export interface GalleryNoteDraft {
  title: string;
  detail: string;
}

export interface FlagshipPlaceOverride {
  artAppend?: string;
  visitAppend?: string;
  galleryNotes?: GalleryNoteDraft[];
  limitations?: string;
}

export const EXTRA_HIGHLIGHTS_BY_ID: Record<string, HighlightDraft> = {
  'jeleni-torre-del-castello': {
    title: 'Basamento Gotico sul Promontorio del Bóbr',
    detail:
      'La torre trecentesca poggiava sull’antica cinta difensiva affacciata sulla confluenza fra i fiumi Bóbr e Kamienna: dalla passeggiata ai piedi della muratura si colgono i contrafforti e l’accesso originario sopraelevato.'
  },
  'jeleni-parco-norvegese': {
    title: 'Viali Storici di Cieplice e Veduta sui Giganti',
    detail:
      'I sentieri perimetrali del parco collegano l’area lacustre al vicino Park Zdrojowy di Cieplice, offrendo ampie radure da cui si apre l’intera catena dei Monti Karkonosze e dello Śnieżka.'
  },
  'karpac-cascata-wild': {
    title: 'Gola Boscosa e Sentiero verso la Biały Jar',
    detail:
      'Subito sopra lo sbarramento idraulico in blocchi di granito risale il percorso escursionistico diretto verso le creste dei Karkonosze, immerso tra massi erratici e boschi misti montani.'
  },
  'karpac-diga-sul-fiume-lomnica': {
    title: 'Storia dell’Ingegneria Idraulica nei Sudeti (1915)',
    detail:
      'Costruita tra il 1910 e il 1915 dopo le disastrose piene ottocentesche, la diga conserva ancora l’originario rivestimento in bugnato granitico tipico dell’edilizia slesiana di inizio Novecento.'
  },
  'klodzk-ponte-di-san-giovanni': {
    title: 'Innesti Gotici in Pietra Squadrata e Vista sulla Fortezza',
    detail:
      'Oltre alle sei statue barocche, il ponte tre-quattrocentesco conserva le antiche arcate in arenaria locale legate con malta di calce e chiara veduta verso i bastioni della Fortezza di Kłodzko.'
  },
  'terme-polanica-passeggiata-termale': {
    title: 'Fontana Multimediale e Ponticelli Liberty',
    detail:
      'Il lungofiume lungo la Bystrzyca Dusznicka unisce l’elegante arredo urbano novecentesco alle terrazze dei caffè storici e ai giochi d’acqua serali davanti alla Sala di Mescita.'
  },
  'terme-polanica-wielka-pieniawa': {
    title: 'Architettura Neobarocca Termale del 1911',
    detail:
      'Progettata all’inizio del Novecento come cuore mondano della stazione climatica di Altheide-Bad, la Sala da Passeggio abbina grandi vetrate ad arco a stucchi bianchi e colonnati.'
  },
  'terme-polanica-parco-delle-sculture': {
    title: 'Viale dei Rododendri e Pini Secolari',
    detail:
      'La sezione occidentale del Park Zdrojowy ospita rari esemplari di rododendri, magnolie e azalee in fioritura tardo-primaverile attorno alle radure dedicate alle sculture contemporanee.'
  },
  'terme-kudowa-teatro-termale': {
    title: 'Portico su Via Zdrojowa e Collegamento con la Sala Mescita',
    detail:
      'Il teatro si inserisce in un elegante fronte unitario di architetture termali di fine Ottocento davanti ai viali alberati e al piccolo specchio d’acqua del parco.'
  },
  'bolesl-boleslawiec-piazza-del-mercato': {
    title: 'Fontana e Palazzi Mercantili dei Quattro Lati',
    detail:
      'Le schiere di case a schiera attorno al Rynek combinano frontoni barocchi ristrutturati, dettagli classicisti e botteghe storiche legate alla tradizione secolare della ceramica stampata.'
  },
  'bolesl-boleslawiec-basilica-dell-assunzione': {
    title: 'Presbiterio Poligonale e Vetrate Istoriate',
    detail:
      'Il coro tardo-gotico a grandi monofore ogivali illumina gli arredi settecenteschi scolpiti nella bottega slesiana di Georg Leonard Weber, offrendo uno spazio sacro di grande equilibrio cromatico.'
  },
  'bolesl-boleslawiec-castello': {
    title: 'Bastioni Sud-Orientali e Viadotto Ferroviario sul Bóbr',
    detail:
      'Dal margine della collina su cui sorgeva l’antico maniero piasta si raggiungono in pochi minuti i bastioni verdi lungo le vecchie mura e i belvederi verso lo storico viadotto in pietra.'
  },
  'bolesl-legnica-chiesa-di-santa-maria': {
    title: 'Cappelle Laterali e Memoria della Battaglia del 1241',
    detail:
      'L’edificio evangelico-luterano conserva preziosi epitaffi di patrizi e giuristi legnicesi e ricorda la tradizione secondo cui qui sostò il duca Enrico II prima dello scontro con i Mongoli.'
  },
  'bolesl-legnica-mausoleo-dei-piast': {
    title: 'Nicchie Marmoree delle Virtù e Stucchi Dorati',
    detail:
      'L’ottagono funebre di San Giovanni Battista raccoglie le effigi dei duchi Giorgio Guglielmo, Cristiano, Luisa di Anhalt e Carolina, formando l’ultimo grande monumento dinastico dei Piast slesiani.'
  },
  'abbazi-lubiaz-sala-dei-principi': {
    title: 'Facciata Fluviale Monumentale di 223 Metri',
    detail:
      'All’esterno il complesso abbaziale cistercense impressiona per il lunghissimo prospetto barocco affacciato verso l’Oder, più esteso in facciata rispetto all’Escorial madrileno.'
  },
  'abbazi-trzebnica-abbazia': {
    title: 'Facciata Orientale Romanico-Gotica e Timpani di Pietra',
    detail:
      'Accanto alle ampie ali barocche del convento femminile cistercense, le absidi e il portale scolpito della basilica mantengono intatte preziose testimonianze lapidee del Duecento polacco.'
  },
  'abbazi-trzebnica-tomba-di-santa-edvige': {
    title: 'Cappella Gotica della Santa e Reliquiario d’Argento',
    detail:
      'La prima cappella propriamente gotica costruita nella Slesia medievale (1268–1269) avvolge il sarcofago barocco della patrona in un’atmosfera di silenzio e intensa devozione.'
  },
  'barycz-milicz-parco-paesaggistico-valle-di-baryc': {
    title: 'Osservatori Ornitologici tra gli Stagni Cistercensi',
    detail:
      'Capanni e passerelle in legno lungo gli argini degli Stawy Milickie consentono di avvistare aquile di mare, gru, tarabusi e migliaia di uccelli migratori senza disturbare la nidificazione.'
  },
  'klodzk-zabkowice-slaskie-torre-inclinata': {
    title: 'Leggende della Torre e Panorama sui Monti Bardzkie',
    detail:
      'Con un’inclinazione di oltre due metri rispetto alla verticale, la Krzywa Wieża offre dalla cima un’ampia vista verso le vicine alture dei Monti dei Gufi e dei Monti Bardzkie.'
  },
  'klodzk-zabkowice-slaskie-castello': {
    title: 'Portale Rinascimentale d’Ingresso e Fossa Difensiva',
    detail:
      'La massiccia porta d’accesso in arenaria scolpita mostra gli stemmi dei duchi di Ziębice-Oleśnica e introduce alla corte interna incorniciata dalle ali cinquecentesche di Benedikt Ried.'
  },
  'barycz-olesnica-castello': {
    title: 'Galleria degli Antenati e Terrazze sul Fossato',
    detail:
      'L’ala cinquecentesca sorge su potenti sostruzioni gotiche sopra il fossato verde, collegata direttamente tramite un cavalcavia coperto in muratura alla vicina Basilica di San Giovanni.'
  },
  'barycz-sroda-slaska-chiesa-di-sant-andrea': {
    title: 'Cappella della Croce e Lapidario Medievale',
    detail:
      'Nel perimetro esterno e lungo la navata si conservano importanti lastre tombali in arenaria e frammenti scultorei risalenti all’epoca di fondazione cittadina sotto il celebre Diritto di Środa.'
  },
  'barycz-glogow-castello-dei-duchi': {
    title: 'Ponte della Tolleranza e Bastioni sull’Oder',
    detail:
      'Il complesso si apre subito a sud verso il lungo ponte pedonale sull’Oder e i giardini fluviali, punto di osservazione ideale del profilo turrito verso la vicina Isola della Cattedrale.'
  },
  'barycz-glogow-collegiata-dell-assunzione': {
    title: 'Torre Neogotica Panoramica sul Corso dell’Oder',
    detail:
      'La torre campanaria restaurata si innalza per settanta metri sopra Ostrów Tumski, guidando il percorso tra il centro storico distrutto nel 1945 e il ponte sul fiume.'
  },
  'abbazi-krzeszow-mausoleo-dei-piast': {
    title: 'Coro Cistercense e Cappelle Lateralmente Affrescate',
    detail:
      'L’accesso diretto dal presbiterio della grande basilica porta sotto le cupole gemelle di Neunhertz, collegando il fasto settecentesco con i sepolcri cavallereschi dei principi di Świdnica.'
  },
  'abbazi-henrykow-libro-di-henrykow': {
    title: 'Basilica Abbaziale Barocca e Chiostri Cistercensi',
    detail:
      'Oltre al valore filologico del manoscritto duecentesco, il complesso di Henryków conserva magnifici stalli corali lignei intagliati nel XVII secolo e un parco abbaziale silenzioso.'
  },
  'monti-chelmsko-slaskie-case-dei-tessitori': {
    title: 'Cimitero Storico e Sentiero verso i «Sette Fratelli»',
    detail:
      'A poca distanza dalla famosa fila lignea dei «Dodici Apostoli» sorgono altre casette settecentesche dei tessitori e i vecchi sentieri dei tessuti diretti verso i Monti Krucze.'
  },
  'monti-walim-complesso-riese': {
    title: 'Centrale Sotterranea ed Infrastrutture nella Roccia',
    detail:
      'La visita mette in luce la scala colossale degli scavi nella dura roccia gneissica dei Monti dei Gufi e i resti delle vecchie linee decauville, vasche di decantazione e bunker esterni.'
  },
  'monti-walim-tunnel': {
    title: 'Scavi a Mano dei Prigionieri e Volta di Calcestruzzo',
    detail:
      'All’interno delle gallerie Rzeczka i segni dei martelli pneumatici sulle pareti rocciose si alternano ai tratti rivestiti in cemento armato lasciati incompiuti all’inizio del 1945.'
  },
  'zgorze-rudawy-janowickie-castello-di-bolczow': {
    title: 'Cantine Incise nel Granito e Belvedere sulla Valle del Bóbr',
    detail:
      'Tra le rovine si distinguono le vecchie cisterne per l’acqua piovana scavate nella roccia viva e il balcone affacciato sulla gola di Janowice Wielkie e i Sokole Góry.'
  },
  'zgorze-myslakowice-wojanow-palazzo-di-wojanow': {
    title: 'Corte Agricola Restaurata e Viali sulla Pianura dei Giganti',
    detail:
      'Gli antichi edifici rurali attorno al maniero sono stati recuperati come scuderie, spazi per eventi e ristoranti con vista sull’intera catena dei Karkonosze.'
  },
  'zgorze-swieradow-zdroj-parco-termale-e-casa-term': {
    title: 'Sorgenti Minerali Radoniche e Cabinovia Stóg Izerski',
    detail:
      'L’acqua curativa leggermente radioattiva e ferruginosa sgorga nella sala storica in legno, punto di partenza ideale anche per salire alla stazione della vicina cabinovia nei Monti Iser.'
  },
  'zgorze-swieradow-zdroj-sky-walk': {
    title: 'Sentiero Didattico sulla Geologia dei Monti Iser',
    detail:
      'Lungo l’ascesa della torre lignea di 62 metri pannelli e stazioni interattive raccontano la storia mineraria delle acque di Świeradów, le torbiere montane e la flora dei Sudeti.'
  },
  'klodzk-kletno-grotta-dell-orso': {
    title: 'Esposizione Paleontologica al Padiglione d’Ingresso',
    detail:
      'Prima dell’ingresso nella grotta carsica, l’edificio d’accoglienza mostra ricostruzioni a grandezza naturale di orsi delle caverne, leoni delle steppe e concrezioni preistoriche.'
  },
  'monti-szczawno-zdroj-wieza-panoramica': {
    title: 'Sentieri nel Parco Naturale verso il Chełmiec',
    detail:
      'La torre di Wzgórze Gedymina si collega direttamente ai percorsi escursionistici e ciclabili nel bosco che uniscono le architetture termali di Szczawno-Zdrój al massiccio di Wałbrzych.'
  },
  'klodzk-radkow-monti-stolowe-e-lago': {
    title: 'Terrazze di Arenaria e Anfiteatro Naturale sui Broumov',
    detail:
      'Dal bacino lacustre di Radków la vista abbraccia l’inconfondibile profilo tabulare delle rocce cretacee al confine tra la Bassa Slesia e la Repubblica Ceca.'
  },
  'monti-pieszyce-sowie-monti-sowie': {
    title: 'Sentiero di Cresta Rosso e Osservatori di Kalenica',
    detail:
      'Il Grande Sentiero dei Sudeti attraversa fitte faggete montane fino alle terrazze panoramiche in acciaio di Kalenica e alle radure del Passo Sokola.'
  },
  'gdn-santa-brigida': {
    title: 'Portali Gotici e Memoria di Don Henryk Jankowski',
    detail:
      'La navata riunisce targhe commemorative internazionali, donazioni delle maestranze portuali e moderne cappelle laterali in vetro e ambra baltica.'
  },
  'poznan-castello-reale-przemysl': {
    title: 'Basamenti Medievali dei Piast e Cortile delle Armi',
    detail:
      'Nei sotterranei sotto le sale espositive del Museo delle Arti Applicate restano visibili le massicce murature gotiche e rinascimentali della residenza regia sopravvissute al Settecento.'
  },
  'waw-chiesa-francescani': {
    title: 'Facciata Tardo-Barocca della Bottega Fontana',
    detail:
      'Le due eleganti torri campanarie e il portale centrale su via Zakroczymska scandiscono uno dei più armoniosi prospetti settecenteschi della Città Nuova di Varsavia.'
  },
  'waw-chiesa-sant-anna': {
    title: 'Chiostro Quattrocentesco e Cappella di Loreto',
    detail:
      'Sul fianco settentrionale dell’edificio sacro si conservano le volte gotiche tardo-quattrocentesche dell’antico complesso bernardino, testimonianza preziosa dell’età pre-barocca varsaviana.'
  },
  'waw-tomba-milite-giardino-sassone': {
    title: 'Croce Papale e Area Monumentale di Plac Piłsudskiego',
    detail:
      'L’ampio spiazzo pavimentato davanti al colonnato ospita la croce dedicata alla storica omelia di papa Giovanni Paolo II del 1979 e le fondazioni riesposte dell’antico Palazzo Brühl.'
  },
  'wro-chiesa-san-bernardino-museo-architettura': {
    title: 'Timpano Sud a Contrafforti Gradonati su Via Bernardyńska',
    detail:
      'Uno dei più suggestivi prospetti laterizi tardo-gotici di Breslavia chiude la fuga prospettica dell’isolato, con alte nicchie ogivali cieche e tetto ripido in cotto.'
  },
  'wro-chiesa-santi-giacomo-vincenzo': {
    title: 'Portale Nord e Cortili dell’Ex Convento Universitario',
    detail:
      'Addossato al lato meridionale dell’edificio religioso si apre l’imponente complesso conventuale barocco affacciato sull’Oder, oggi sede di istituti dell’Università di Breslavia.'
  },
  'krk-domenicani-trinita': {
    title: 'Portico Gotico d’Ingresso e Cappella della Madonna del Rosario',
    detail:
      'Il caratteristico portico avanzato su piazza Domenicana introduce al grandioso interno dove la Cappella del Rosario custodisce la venerata copia romana dell’icona mariana.'
  },
  'krk-bernardini-wawel': {
    title: 'Stalli Intarsiati del Coro e Cappella di Sant’Anna',
    detail:
      'Nel presbiterio i grandi stalli conventuali seicenteschi in legno intarsiato mostrano scene francescane e motivi geometrici tra i più fini della scuola cracoviana.'
  },
  'lublino-basilica-domenicani': {
    title: 'Cappella Firlej e Refettorio dell’Unione di Lublino',
    detail:
      'Oltre alle undici cappelle laterali, l’adiacente ala conventuale custodisce la sala in cui i delegati del Regno di Polonia e del Granducato di Lituania ratificarono nel 1569 l’Unione.'
  },
  'lublino-chiesa-bernardini': {
    title: 'Presbiterio Poligonale e Resti del Campanile Storico',
    detail:
      'La zona absidale conserva le proporzioni tardo-quattrocentesche della primitiva chiesa gotica mendicante prima dell’innesto delle volte a stucco seicentesche.'
  },
  'zamosc-chiesa-francescani': {
    title: 'Stucchi del Transetto e Chiostro Orientale Recuperato',
    detail:
      'Lungo le arcate e le pareti del transetto il restauro recente ha riportato alla luce decorazioni in stucco di gusto veneto-lublinese e tracce dell’originario apparato cromatico.'
  },
  'lodz-cattedrale-stanislao': {
    title: 'Rosoni Istoriati e Monumento a Giovanni Paolo II sul Sagrato',
    detail:
      'All’esterno, l’ampia piazza vescovile su via Piotrkowska accoglie la statua bronzea papale e offre una chiara visione dell’intera altezza della facciata neogotica.'
  },
  'lodz-ec1-scienza-cultura': {
    title: 'Terrazza Panoramica e Passerelle sulla Sala Caldaie',
    detail:
      'Le alte passerelle metalliche sopra le caldaie storiche consentono di osservare l’ingegneria energetica di primo Novecento e salire fino al belvedere esterno sul Nuovo Centro di Łódź.'
  }
};

export const EXTRA_CURIOSITIES_BY_ID: Record<string, string> = {
  'torun-chelmno-parco':
    'Il tracciato alberato dei Planty che circonda Chełmno ricalca esattamente l’antico fossato medievale ed è considerato uno dei più antichi parchi pubblici su cinta muraria della Polonia settentrionale.',
  'torun-ciechocinek-torri-graduate':
    'Ancora oggi la concentrazione di iodio, bromo e cloruro di sodio nell’aria attorno alle torri di prugnolo crea un microclima paragonabile a quello delle scogliere marine del Baltico.',
  'torun-ciechocinek-parco-termale':
    'Nel Parco Termale si trova anche la celebre Fontana «Grzybek» a forma di fungo gigante del 1926, vero punto d’incontro simbolico dei bagni e dei visitatori estivi.',
  'gdn-fontana-di-nettuno':
    'Il modello bronzeo del dio Nettuno fu fuso ad Augusta su disegno di Abraham van den Blocke all’inizio del Seicento e sopravvisse alla Seconda guerra mondiale perché fu smontato e nascosto in campagna vicino a Parchowo.',
  'malbork-museo-del-castello':
    'Sotto i granai e le cantine del Castello Medio sopravvivono tuttora originali sistemi di riscaldamento medievale ad aria calda chiamata "hypocaustum" che riscaldavano il refettorio d’inverno.',
  'malbork-riva-del-nogat':
    'Dal lungofiume opposto del Nogat le mura rosse di Malbork offrono al tramonto un riflesso spettacolare sull’acqua quasi immobile, amato fin dai vedutisti romantici tedeschi e polacchi dell’Ottocento.',
  'sopot-casa-storta':
    'La copertura del tetto è composta da migliaia di scandole smaltate in sfumature verde-blu progettate per ricordare le squame di un drago o le onde increspate della vicina spiaggia.',
  'sopot-casa-di-lech-walesa':
    'Sopot vanta inoltre una lunga tradizione di soggiorni di capi di Stato e intellettuali fin dai tempi della Città Libera di Danzica negli anni Venti del Novecento.',
  'gdynia-orlowo-e-scogliera':
    'Durante i giorni invernali di gelo intenso, gli spruzzi delle onde sulle pendici argillose della falesia creano scenografiche cascate di ghiaccio lungo l’intera parete di Orłowo.',
  'frombork-cattedrale':
    'Durante gli studi sui resti di Copernico si ricostruì al computer anche il volto dell’astronomo a settant’anni, notando una cicatrice sopra il sopracciglio compatibile con un ritratto giovanile.',
  'danzica-kartuzy-monastero-certosino':
    'Il tetto della chiesa conventuale ha la caratteristica forma arrotondata di un coperchio di bara: i certosini lo vollero così come continuo richiamo al celebre motto monastico «Memento mori».',
  'olsztyn-cattedrale-di-san-giacomo':
    'Durante la stagione estiva la concattedrale ospita gli apprezzatissimi Concerti Internazionali d’Organo di Olsztyn sfruttando la splendida acustica delle volte a stella tardogotiche.',
  'olsztyn-lago-ukiel':
    'La città ha collegato tutti i bracci del Lago Ukiel con oltre sette chilometri di piste ciclabili, pontili sportivi e passerelle illuminate tutto l’anno.',
  'masuria-gizycko-lago-niegocin':
    'In inverno, quando la superficie del lago gela in profondità, sul Niegocin si disputano spettacoli regatistici di "bojery", velocissime barche a vela su pattini d’acciaio.',
  'masuria-gizycko-ponte-rotante':
    'Il meccanismo manuale del 1898 è sopravvissuto al passaggio di decenni di navigazione e oggi il ponte gira puntualmente più volte al giorno secondo gli orari dei battelli masuri.',
  'masuria-grandi-laghi':
    'Il collegamento idraulico completo dei Grandi Laghi Masuri da Węgorzewo fino a Pisz fu reso possibile dall’ingegneria di metà Ottocento con lo scavo dei canali navigabili tra bacini.',
  'masuria-mikolajki-lago-mikolajskie':
    'Sul lungolago di Mikołajki attracca d’estate l’intera flotta di yacht a vela noleggiati per le crociere settimanali tra il lago Mamry e il più vasto lago polacco, lo Śniardwy.',
  'masuria-ketrzyn-castello':
    'Il castello fu adattato dai Cavalieri Teutonici lungo le rive del piccolo fiume Guber come baluardo di confine verso le antiche foreste della Prussia orientale.',
  'masuria-mragowo-lago-czos':
    'Sulle acque strette del Lago Czos si svolgono regolarmente gare nazionali di canottaggio, sci nautico e regate locali attorno alla caratteristica isola boscata.',
  'masuria-mragowo-anfiteatro':
    'Proprio il successo continuo del Piknik Country fin dal 1983 ha spinto Mrągowo a costruire lungo il lago un piccolo villaggio western permanente noto come "Mrongoville".',
  'stettino-filarmonica':
    'La copertura esterna in vetro opalino traslucido integra migliaia di LED programmabili che illuminano lo skyline notturno di Stettino cambiando colore nelle serate di gala.',
  'stettino-museo-nazionale':
    'Dall’edificio principale affacciato sulle Terrazze Chrobry parte un asse monumentale neobarocco inaugurato all’inizio del Novecento a imitazione delle grandi promenade fluviali imperiali.',
  'wolin-miedzyzdroje-molo':
    'In origine il pontile ligneo ottocentesco si spingeva fino a 370 metri in mare prima di essere più volte danneggiato dalle grandi tempeste baltiche del Novecento e ricostruito in cemento.',
  'wolin-parco-nazionale':
    'Il Parco Nazionale di Wolin fu il primo parco marino e costiero della Polonia, istituito nel 1960 per tutelare sia le falesie moreniche di gesso sia l’ecosistema del delta dell’Oder.',
  'wolin-miedzyzdroje-lago-turkusowe':
    'Il colore intenso turchese non deriva da alghe bensì dalla rifrazione della luce solare sulle particelle di carbonato di calcio disciolte nel bacino proveniente dalle antiche cave di creta.',
  'wolin-museo-vichingo':
    'Ogni estate l’isola del museo all’aperto accoglie il celebre Festival degli Slavi e dei Vichinghi, con oltre duemila rievocatori da tutta Europa accampati tra capanne ricostruite.',
  'kolobrzeg-cattedrale':
    'La grande corona bronzea del lampadario gotico sospeso nella navata centrale risale all’inizio del XVI secolo e costituisce una delle poche opere sopravvissute al lungo assedio del 1945.',
  'kolobrzeg-faro-cattedrale':
    'La lanterna rossa posta a circa trentasei metri sul livello del mare guida ancora oggi le navi all’imbocco del porto di Kołobrzeg con un raggio superiore alle sedici miglia nautiche.',
  'kolobrzeg-parco-termale-e-spiaggia':
    'Fin dall’epoca medievale Kołobrzeg basò la propria ricchezza proprio sull’estrazione del "sale bianco" dalle sorgenti saline dell’Isola del Sale ben prima di diventare stazione balneare.',
  'kolobrzeg-kamien-pomorski-cattedrale':
    'Il prezioso organo barocco seicentesco da oltre quaranta registri ospita dal 1964 uno dei festival internazionali di musica d’organo e da camera più prestigiosi della Polonia.',
  'kolobrzeg-kamien-pomorski-chiostro-e-laguna':
    'Il chiostro trapezoidale della cattedrale di Kamień è l’unico grande chiostro canonicale medievale superstite in tutta la Pomerania Occidentale.',
  'kolobrzeg-trzebiatow-centro-medievale':
    'Su una delle facciate vicino alla piazza si conserva uno dei più rari sgraffiti barocchi della regione raffigurante un elefante esotico portato in mostra nella Pomerania seicentesca.',
  'opole-centro-storico-e-rynek':
    'Il Municipio di Opole (Ratusz) fu modellato negli anni Trenta del Novecento sulle proporzioni snelle di Palazzo Vecchio di Firenze, come rivela subito la sua torre merlata.',
  'opole-cattedrale-della-santa-croce':
    'All’interno della cattedrale riposa una copia venerata dell’icona mariana di Piekary trasferita da Olesno e la tomba del principe Jan II il Buono, ultimo dei Piast di Opole (1532).',
  'opole-museo-della-slesia-di-opole':
    'L’edificio principale del museo occupa un ex collegio gesuitico barocco affacciato su una terrazza panoramica lungo il Mały Rynek di Opole.',
  'opole-isola-pasieka':
    'I primi edifici liberty dell’isola ospitarono all’inizio del Novecento eleganti ville borghesi e circoli sportivi sul fiume Oder tuttora circondati da grandi alberi secolari.',
  'opole-museo-della-canzone-polacca':
    'Nelle cabine di registrazione interattive del museo i visitatori possono incidere e ascoltare la propria voce sulle basi storiche dei grandi classici della musica leggera polacca.',
  'opole-torre-piasta':
    'La Wieża Piastowska è quanto resta del castello ducale trecentesco demolito negli anni Trenta del Novecento per costruire il palazzo del governo provinciale: fu salvata solo grazie alle proteste dei conservatori.',
  'moszna-parco-e-orangerie':
    'La leggenda locale conta esattamente 365 stanze (come i giorni dell’anno) e 99 torrette e pinnacoli (una in meno di cento per evitare di pagare la tassa reale sulle residenze con cento torri).',
  'opole-brzeg-porta-di-breslavia':
    'Le colonne e i rilievi in pietra arenaria della porta mostrano ancora le insegne araldiche dei duchi Piast di Legnica e Brzeg del tardo Cinquecento.',
  'opole-brzeg-cappella-di-santedvige':
    'Sebbene il grande castello rinascimentale adiacente sia stato restaurato nei suoi splendidi loggiati, le tombe dei duchi della Slesia riposano nella cripta della cappella ripristinata.',
  'moszna-paczkow-nysa-cattedrale-di-san-giacomo-e-agata':
    'Il ripidissimo tetto gotico della basilica di Nysa è così alto da superare i ventisette metri dalla gronda al colmo, rappresentando una delle più ampie coperture lignee storiche d’Europa.',
  'moszna-paczkow-nysa-basilica-di-san-giacomo':
    'Nel tesoro adiacente al campanile sono custodite preziose oreficerie gotiche e barocche salvate per secoli nelle casseforti della "Slesia Romana".',
  'moszna-paczkow-nysa-lago-nyskie':
    'Nelle giornate più limpide dalla spiaggia settentrionale del lago lo sguardo si spinge direttamente oltre il confine fino alle cime dei Monti Jeseníky in Moravia.',
  'moszna-paczkow-krapkowice-castello':
    'Nelle adiacenze del vecchio centro di Krapkowice sopravvivono ancora tratti delle mura medievali trecentesche e la porta-torre Górna (Brama Górna).',
  'katowice-cattedrale-di-cristo-re':
    'Per rivestire le immense pareti esterne fu utilizzata pietra calcarea dolomitica di estrazione slesiana progettata per resistere all’aria industriale delle miniere circostanti.',
  'katowice-parco-di-silesia':
    'Con i suoi oltre cinquecento ettari tra Chorzów e Katowice, il Park Śląski è uno dei parchi urbani più grandi d’Europa, quasi doppio rispetto al Central Park di New York.',
  'katowice-spodek-e-zona-culturale':
    'Il complesso vicino allo Spodek comprende il Museo della Slesia costruito direttamente nei sotterranei di una vecchia miniera di carbone con pozzi d’estrazione trasformati in torri panoramiche.',
  'czestochowa-basilica-e-cappella-della-madonna':
    'Durante lo scorrimento del grande drappo d’argento all’alba e al tramonto risuona l’antica fanfara delle trombe di Jasna Góra suonata dalla balconata sopra l’altare.',
  'czestochowa-museo-del-santuario':
    'Tra i numerosissimi ex voto storici esposti figurano anche i premi Nobel per la pace di Lech Wałęsa, medaglie olimpiche di campioni polacchi e sciabole dei comandanti della Battaglia di Vienna.',
  'czestochowa-museo-della-citta':
    'Il Municipio storico nel centro del viale Biegański ospita sale dedicate alla tradizione industriale, metallurgica e tessile della città ottocentesca.',
  'pszczyna-tarnowskie-pszczyna-parco-del-castello':
    'L’area faunistica dei bisonti ("Pokazowa Zagroda Żubrów") sorge tuttora all’interno del parco storico permettendo l’osservazione ravvicinata dell’intera mandria in semi-libertà.',
  'pszczyna-tarnowskie-pszczyna-museo-allaperto':
    'Il villaggio etnografico riunisce mulini ad acqua, forge, una cappella lignea e cascine storiche provenienti dall’antica terra di Pszczyna tra Settecento e Ottocento.',
  'pszczyna-tarnowskie-tarnowskie-gory-sztolnia-czarnego-pstraga':
    'Il percorso sotterraneo lungo seicento metri si compie interamente a bordo di barche spinte a mano dalle guide lungo i muri in pietra calcarea scavati già nell’Ottocento.',
  'katowice-zywiec-parco-del-castello':
    'Accanto al padiglione storico sul laghetto si estende il grande giardino paesaggistico all’inglese degli Asburgo di Żywiec con ponti in legno, filari di tigli e una piccola fattoria didattica.',
  'katowice-zywiec-museo-della-birra':
    'Le storiche cantine di mattoni del birrificio furono scavate ai piedi della collina sfruttando le acque pure dei torrenti dei Monti Beskidi di Żywiec.',
  'katowice-bielsko-biala-castello-dei-sulkowski':
    'La città nasce ufficialmente solo nel 1951 dalla fusione delle due antiche città gemelle slesiana (Bielsko) e galiziana (Biała), divise dal piccolo fiume Biała.',
  'katowice-bielsko-biala-szyndzielnia':
    'Fin dagli anni Cinquanta la cabinovia dello Szyndzielnia fu una delle prime funivie turistiche moderne costruite nelle montagne della Polonia.'
};

export const V18_PRACTICAL_SUMMARIES: Record<string, string> = {
  'gdn-chiesa-ss-trinita-francescani':
    'Situata in ul. Świętej Trójcy 4 a cinque minuti dal Lungomercato, la chiesa francescana è aperta gratuitamente tutti i giorni fuori dalle messe; gli adiacenti chiostri ospitano il Museo Nazionale (biglietto separato).',
  'gdn-chiesa-san-nicola-domenicani':
    'A pochi passi dall’Hala Targowa in ul. Świętojańska 72, la Basilica domenicana si visita gratuitamente nelle ore diurne tra le funzioni liturgiche.',
  'gdn-santa-brigida':
    'In ul. Profesorska 17 verso i Cantieri Navali, la basilica con il celebre Altare d’Ambra è visitabile tutti i giorni fuori dalle messe con piccolo contributo turistico per l’accesso monumentale e alle cripte.',
  'poznan-chiesa-francescani':
    'Subito sopra l’angolo nord-occidentale dello Stary Rynek (ul. Franciszkańska 2), la chiesa è a ingresso libero; i plastici storici di Poznań nei sotterranei seguono orari museali con biglietto dedicato.',
  'poznan-fara':
    'A due minuti a sud-est dello Stary Rynek in ul. Gołębia 1, la Basilica Fara è aperta gratuitamente tutti i giorni fuori dalle messe; verificare il calendario delle audizioni organistiche sul sito.',
  'poznan-castello-reale-przemysl':
    'Sulla Collina di Przemysł 1 sopra i Francescani, il castello-museo apre dal martedì alla domenica con biglietto unico per sale espositive e torre panoramica servita da ascensore.',
  'waw-chiesa-francescani':
    'In ul. Zakroczymska 1 nella Città Nuova, a cinque minuti dal Barbacane, la chiesa francescana si visita gratuitamente in fascia diurna al di fuori delle celebrazioni.',
  'waw-chiesa-sant-anna':
    'Su Plac Zamkowy all’inizio della Strada Reale, l’ingresso alla chiesa di Sant’Anna è gratuito; la salita a piedi in cima al campanile panoramico (circa 150 gradini) prevede un biglietto economico.',
  'waw-tomba-milite-giardino-sassone':
    'In Plac Piłsudskiego a due minuti da Krakowskie Przedmieście, sia il memoriale sia il Giardino Sassone sono accessibili gratuitamente tutti i giorni, con cambio della guardia allo scoccare di ogni ora.',
  'wro-chiesa-san-bernardino-museo-architettura':
    'In ul. Bernardyńska 5 vicino al Panorama di Racławice, l’ex convento francescano oggi Museo dell’Architettura è aperto dal martedì alla domenica (lunedì chiuso); verificare giornate gratuite sul sito.',
  'wro-chiesa-santi-giacomo-vincenzo':
    'In Plac Nankiera 15 tra l’Università e l’Isola della Sabbia, la cattedrale greco-cattolica (ex francescana) apre in concomitanza con le liturgie e in determinate fasce diurne da verificare online.',
  'krk-domenicani-trinita':
    'In ul. Stolarska 12 a due minuti dal Rynek Główny, la Basilica dei Domenicani e i chiostri medievali sono aperti gratuitamente tutti i giorni nel silenzio fuori dalle celebrazioni.',
  'krk-bernardini-wawel':
    'Ai piedi orientali del Wawel in ul. Bernardyńska 2, la chiesa dei Bernardini si visita gratuitamente tutti i giorni al di fuori delle messe (in inverno celebre presepe meccanico tradizionale).',
  'lublino-basilica-domenicani':
    'In ul. Złota 9 nel centro storico di Lublino, la Basilica domenicana è aperta gratuitamente tutti i giorni fuori dalle messe; alcune visite a cappelle e tesoro prevedono orari dedicati.',
  'lublino-chiesa-bernardini':
    'In ul. Bernardyńska 5 a pochi minuti dalla Porta di Cracovia, la chiesa è visitabile gratuitamente durante tutta la giornata al di fuori degli orari delle messe.',
  'zamosc-chiesa-francescani':
    'In ul. Staszica 1 sul lato orientale del centro storico UNESCO di Zamość, la restaurata Chiesa dei Francescani è accessibile gratuitamente tutti i giorni fuori dalle celebrazioni.',
  'lodz-cattedrale-stanislao':
    'Su Plac Jana Pawła II lungo ul. Piotrkowska 265, l’Arcicattedrale di Łódź è aperta tutti i giorni a ingresso libero e gratuito al di fuori delle funzioni liturgiche.',
  'lodz-ec1-scienza-cultura':
    'In ul. Targowa 1/3 accanto alla stazione Łódź Fabryczna, l’ex centrale elettrica EC1 apre da martedì a domenica con biglietti distinti o cumulativi per Centro Scienza, Planetario e Centro Fumetto.'
};

export const FLAGSHIP_PLACE_ENRICHMENTS: Record<string, FlagshipPlaceOverride> = {
  'wro-rynek': {
    artAppend:
      'L’impianto planimetrico a doppia piazza (Rynek Grande con l’isolato centrale del Blocco Centrale e l’adiacente Plac Solny) rispecchia la fondazione medioevale a diritto di Magdeburgo: i quattro fronti mercantili mostrano l’intera evoluzione dell’architettura slesiana dal gotico borghese ai timpani manieristi e secessionisti.',
    visitAppend:
      'Conviene percorrere l’intero anello esterno sotto i frontoni colorati e poi attraversare i passaggi interni del Blocco Centrale (Sukiennice e Przejście Garncarskie) per cogliere le prospettive scorciate sulle torri di Santa Elisabetta e del Municipio.',
    galleryNotes: [
      {
        title: 'Frontone orientale della Casa del Sole d’Oro e dei Sette Elettori',
        detail:
          'Osservare il fronte occidentale e meridionale al mattino tardo per cogliere gli affreschi barocchi e gli stucchi dipinti in piena luce frontale.'
      },
      {
        title: 'Passaggio fra le Case di Hansel e Gretel (Jaś i Małgosia)',
        detail:
          'Dall’arco barocco che unisce le due minuscole casette degli altaristi all’angolo nord-ovest si apre l’inquadratura classica verso l’alta torre di Santa Elisabetta.'
      }
    ],
    limitations: 'Area interamente pedonale e priva di barriere, con pavimentazione storica in lastre e porfido localmente irregolare.'
  },
  'wro-ratusz': {
    artAppend:
      'Il prospetto meridionale costruito nella seconda metà del Quattrocento esibisce tre celebri erker poligonali aggettanti, mensole istoriate con scene cortesi e borghesi e l’ornamento lapideo tardogotico più ricco dell’architettura civica centroeuropea.',
    visitAppend:
      'L’itinerario museale si sviluppa su più sale voltate tra stube di consiglio, tesori d’argenteria cittadina e la celebre Piwnica Świdnicka nei sotterranei storici.',
    galleryNotes: [
      {
        title: 'Orologio astronomico e timpano orientale',
        detail:
          'Sofrermarsi davanti alla facciata est verso i giardini per ammirare la meridiana, l’orologio meccanico cinquecentesco e la sequenza di pinnacoli laterizi.'
      },
      {
        title: 'Volte a stella della Gran Sala del Consiglio',
        detail:
          'All’interno alzare lo sguardo sulle nervature intrecciate della Sala Grande dei Principi e sulle finestre gotiche a traforo.'
      }
    ],
    limitations: 'Gli ambienti storici al piano superiore e i sotterranei presentano gradini d’epoca con accessibilità parziale.'
  },
  'wro-ostrow-tumski': {
    artAppend:
      'L’isola vescovile costituisce una vera cittadella sacra separata dall’Oder e dai vecchi canali, dove la sequenza continua di mura in laterizio rosso, giardini canonicali e palazzi barocchi disegna lo skyline più antico della Bassa Slesia.',
    visitAppend:
      'L’accesso classico dal Ponte Tumski (Most Tumski) introduce su via Katedralna in un percorso lineare senza traffico automobilistico che conduce fino all’Orto Botanico.',
    galleryNotes: [
      {
        title: 'Most Tumski e profilo serale dei lampioni a gas',
        detail:
          'Al crepuscolo seguire il lampionaio in mantella che accende manualmente gli oltre cento fanali a gas lungo le facciate in mattoni di via Katedralna.'
      },
      {
        title: 'Collegiata della Santa Croce a due piani',
        detail:
          'Osservare lungo il fianco laterale la sovrapposizione unica della chiesa superiore di San Bartolomeo su quella inferiore.'
      }
    ],
    limitations: 'Percorso interamente all’aperto lungo vie storiche lastricate; molte chiese minori chiudono tra le funzioni.'
  },
  'krk-wawel': {
    artAppend:
      'La corte d’onore rinascimentale progettata da Francesco Fiorentino e Bartolomeo Berrecci tra il 1502 e il 1536 combina tre ordini di logge aperte ad arco a tutto sesto — l’ultimo ordine coronato da sottili colonne allungate con mensole a «vaso» e tetto spiovente in tegole policrome — sul basamento delle torri difensive medievali.',
    visitAppend:
      'Poiché i biglietti agli appartamenti reali, alle sale di rappresentanza, all’armeria e alla grotta del drago sono separati e contingentati per fasce orarie, conviene pianificare la salita sulla collina con almeno mezzo turno di anticipo.',
    galleryNotes: [
      {
        title: 'Loggiato rinascimentale delle tre gallerie',
        detail:
          'Entrare nel cortile ad arcate dalle volte dipinte per cogliere le celebri teste scolpite del soffitto della Sala dei Deputati riprodotte anche nelle guide storiche.'
      },
      {
        title: 'Bastioni occidentali verso l’ansa della Vistola',
        detail:
          'Dalla terrazza presso la Torre dei Ladri (Baszta Złodziejska) si domina l’ansa del fiume verso Tyniec e la collina di Kościuszko.'
      }
    ],
    limitations: 'Accesso ai singoli percorsi interni tramite biglietti separati a fasce orarie contingentate; forte pendenza sulle rampe d’ingresso e scale interne nei camminamenti.'
  },
  'krk-cattedrale-wawel': {
    artAppend:
      'All’impianto basilicale gotico trecentesco a deambulatorio rettangolare si addossa una preziosa corona di diciannove cappelle gentilizie e regali, culminante nella cupola dorata di Bartolomeo Berrecci per la Cappella di Sigismondo — considerata il capolavoro più puro del Rinascimento italiano a nord delle Alpi.',
    visitAppend:
      'Il percorso interno gira attorno all’altare argenteo di San Stanislao nel centro della crociera, toccando i sarcofagi di Casimiro il Grande e Ladislao Jagellone prima di scendere nelle Cripte Reali e salire al campanile della Campana di Sigismondo.',
    galleryNotes: [
      {
        title: 'Cupola d’oro della Cappella di Sigismondo',
        detail:
          'Dall’esterno del fianco meridionale della cattedrale ammirare i cassoni dorati e la lanterna rinascimentale di Berrecci risplendere contro il laterizio gotico.'
      },
      {
        title: 'Ossa preistoriche sul portale occidentale',
        detail:
          'Sopra la porta principale notare le grandi ossa fossili appese a catene medievali, tradizionale talismano protettivo di Cracovia.'
      }
    ],
    limitations: 'Divieto di fotografare all’interno delle navate, delle cappelle e delle cripte; la salita alla Campana di Sigismondo avviene su ripide scale lignee strette e sconnesse.'
  },
  'krk-rynek-glowny': {
    artAppend:
      'Tracciata nel 1257 su un quadrato regolare di circa duecento metri per lato, la grande piazza integra il volume centrale rinascimentale dei Panni (Sukiennice) coronato dall’attico di Santi Gucci con la torre gotica isolata del Municipio e la piccola chiesa romanica di Sant’Adalberto.',
    visitAppend:
      'La passeggiata tra i portici del Sukiennice, il profilo di via Floriańska e la facciata asimmetrica di Santa Maria permette di cogliere in poche centinaia di metri otto secoli di vita mercantile e civile cracoviana.',
    galleryNotes: [
      {
        title: 'Logge e mascheroni dell’attico del Sukiennice',
        detail:
          'Dal lato nord-est osservare la lunga teoria di maschere grottesche scolpite lungo il coronamento cinquecentesco contro le due torri di Santa Maria.'
      },
      {
        title: 'Chiesetta romanica di Sant’Adalberto',
        detail:
          'Il dislivello di circa due metri tra il sagrato della chiesetta e la piazza moderna mostra visivamente quanto si sia alzato il piano calpestabile di Cracovia dal XII secolo.'
      }
    ],
    limitations: 'Piazza pianeggiante ma molto affollata nelle ore centrali di primavera ed estate; il museo sotterraneo Rynek Underground richiede prenotazione anticipata.'
  },
  'krk-basilica-santa-maria': {
    artAppend:
      'L’imponente basilica gotica laterizia a tre navate esibisce due torri asimmetriche — la più alta Hejnalica coronata da una corona dorata gotica del 1478 — e un interno celebre per le volte stellari blu notte costellate d’oro dipinte da Jan Matejko e Stanisław Wyspiański dietro il polittico di Veit Stoss.',
    visitAppend:
      'I visitatori entrano dalla porta laterale meridionale dedicata al percorso turistico, con la possibilità di assistere ogni giorno feriale attorno a mezzogiorno alla solenne apertura delle grandi ante scolpite dell’altare maggiore.',
    galleryNotes: [
      {
        title: 'Apertura dell’altare di Veit Stoss',
        detail:
          'Seguire il rito dell’apertura delle monumentali pale lignee policrome intagliate tra il 1477 e il 1489 (generalmente alle 11:50 nei giorni feriali).'
      },
      {
        title: 'Trombettiere della Torre Hejnał',
        detail:
          'Allo scoccare di ogni ora alzare lo sguardo verso le quattro finestre della torre alta per scorgere il trombettiere suonare l’antico hejnał interrotto ai quattro punti cardinali.'
      }
    ],
    limitations: 'L’ingresso turistico alle navate è a pagamento con biglietto separato rispetto alla preghiera; la salita alla Torre dell’Hejnał prevede 271 gradini in legno e limita l’accesso ai minori.'
  },
  'waw-castello-reale': {
    artAppend:
      'Il pentagono barocco-classicista ricostruito fedelmente dopo il 1971 attorno al grande cortile d’onore combina l’ala gotica dei Duchi di Masovia verso la Città Vecchia con la monumentale facciata settecentesca affacciata sulle terrazze verso la Vistola (Giardini Reali Kubicki).',
    visitAppend:
      'La visita si snoda attraverso la Sala dei Senatori (luogo della Costituzione del 3 maggio 1791), gli appartamenti dorati del Re Stanislao Augusto con le tele originali di Bernardo Bellotto detto Canaletto e le gallerie dei dipinti con le opere di Rembrandt.',
    galleryNotes: [
      {
        title: 'Vedute di Varsavia di Canaletto',
        detail:
          'Nella Sala di Canaletto osservare le tele settecentesche che servirono letteralmente da rilievo architettonico per ricostruire Varsavia dopo il 1945.'
      },
      {
        title: 'Arcade dei Giardini Kubicki verso la Vistola',
        detail:
          'Scendendo sul lato orientale verso i giardini terrazzati si coglie la possente mole geometrica del palazzo che domina la scarpata del fiume.'
      }
    ],
    limitations: 'Percorsi interni suddivisi per ali espositive con controllo borse e zaini al guardaroba; verificare le giornate gratuite (spesso il mercoledì) con biglietto a orario.'
  },
  'waw-stare-miasto': {
    artAppend:
      'Ricostruita pietra su pietra tra il 1949 e il 1963 sulle basi originali delle cantine gotiche sopravvissute alle mine del 1944, la Città Vecchia esibisce frontoni tardo-gotici, portali manieristi e facciate policrome barocche lungo la piazza del Mercato e via Piwna.',
    visitAppend:
      'L’anello migliore parte da Plac Zamkowy, risale Ulica Świętojańska davanti alla Cattedrale, prosegue al Rynek attorno alla Sirenetta e conclude sul camminamento esterno delle mura al Barbacane.',
    galleryNotes: [
      {
        title: 'Lato di Dekert sul Rynek',
        detail:
          'Osservare il fronte settentrionale della piazza dove le facciate policrome strette ospitano il Museo di Varsavia e i portali più antichi.'
      },
      {
        title: 'Piattaforma panoramica di Gnojna Góra',
        detail:
          'Affacciarsi dal piccolo belvedere alle spalle della Cattedrale lungo via Brzozowa per osservare l’ampio orizzonte della Vistola e di Praga.'
      }
    ],
    limitations: 'Pavimentazione storica in ciottoli e porfido localmente sconnessa; traffico veicolare interdetto nella quasi totalità della zona UNESCO.'
  },
  'gdn-santa-maria': {
    artAppend:
      'Eretta fra il 1343 e il 1502 in mattoni cotti baltici, la chiesa a sala più vasta del mondo in laterizio si distingue per il colossale campanile tronco alto 78 metri, gli altissimi finestroni a sesto acuto e un mare di volte a stella e a cristallo sorrette da ventisei pilastri ottagonali.',
    visitAppend:
      'All’interno non perdere l’orologio astronomico di Hans Düringer del 1464–1470 nel transetto settentrionale, la copia del Giudizio Universale di Memling e la salita panoramica di oltre quattrocento gradini sulla torre principale.',
    galleryNotes: [
      {
        title: 'Orologio Astronomico di Hans Düringer',
        detail:
          'Altezza complessiva di oltre quattordici metri con calendario perpetuo, fasi lunari e sfilata meccanica degli Apostoli e di Adamo ed Eva a mezzogiorno.'
      },
      {
        title: 'Sguardo dall’alto tra le volte e sulla Motława',
        detail:
          'Dalla terrazza in cima alla torre la silhouette della gru medievale Żuraw e dei campanili del centro si distende fino al Golfo di Danzica.'
      }
    ],
    limitations: 'Salita sulla torre interamente a piedi tramite oltre 400 gradini stretti e ripidi nella parte sommitale; navata accessibile dal livello di Ulica Mariacka.'
  },
  'malbork-castello': {
    artAppend:
      'La fortezza teutonica articola tre distinti recinti difensivi — Castello Basso di servizio, Castello Medio con il Palazzo del Gran Maestro e Grande Refettorio dalle snelle volte a palma su colonne granitiche, e Castello Alto claustrale con la Chiesa della Vergine — racchiusi in milioni di mattoni rossi e doppie cinte merlate.',
    visitAppend:
      'La visita completa con audioguida (inclusa anche in lingua italiana) richiede almeno tre ore attraverso cortili, cucine medievali, collezioni di ambra e sale di rappresentanza sul lungo braccio del Nogat.',
    galleryNotes: [
      {
        title: 'Grande Refettorio Estivo nel Palazzo del Gran Maestro',
        detail:
          'Un’unica colonna centrale di granito regge l’intera raggiera di volte a stella sottili che inondano di luce il salone di rappresentanza teutonico.'
      },
      {
        title: 'Veduta dalla sponda occidentale del Nogat',
        detail:
          'Attraversando il ponte pedonale verso Kałdowo si abbraccia per intero la gigantesca facciata fortificata riflessa nelle acque del fiume.'
      }
    ],
    limitations: 'Vasto complesso medievale con numerose rampe, gradini in pietra, passaggi stretti e cortili acciottolati; audioguida consigliata e prenotazione online necessaria in alta stagione.'
  },
  'wieliczka-miniera': {
    artAppend:
      'Lo scavo pluricentenario di salgemma ha generato un’architettura ipogea unica di nove livelli fino a 327 metri di profondità, sostenuta da colossali armadure di legno di larice e abete in camere alte oltre trenta metri e culminante nell’immensa Cappella di Santa Kinga interamente scolpita nel sale grigio-verde.',
    visitAppend:
      'Il percorso turistico classico scende per 800 gradini (circa 380 nella prima discesa continua del Pozzo Daniłowicz) snodandosi per oltre 2 chilometri sotterranei e risale infine rapidamente in ascensore minerario.',
    galleryNotes: [
      {
        title: 'Lampadari di cristallo di salgemma nella Cappella di Santa Kinga',
        detail:
          'I grandi candelabri e i bassorilievi dell’Ultima Cena sono interamente scolpiti in blocchi traslucidi di salgemma cristallizzato.'
      },
      {
        title: 'Laghi salini sotterranei illuminati',
        detail:
          'Nelle camere di Weimar e Erazm Barącz la salamoia satura e immobile crea specchi d’acqua ipogei lungo le armature lignee.'
      }
    ],
    limitations: 'Temperatura costante sotterranea intorno ai 14–16 °C tutto l’anno (portare una felpa); obbligatoria la discesa iniziale di circa 380 gradini e visita consentita esclusivamente in gruppo con guida.'
  },
  'auschwitz-memoriale': {
    artAppend:
      'Il sito preserva la sobria edilizia a blocchi numerati in mattoni dell’ex caserma austriaca di Oświęcim (Auschwitz I) insieme all’enorme campo di sterminio pianeggiante di Birkenau (Auschwitz II), scandito dalla rampa ferroviaria, dalle torrette in laterizio e dalle rovine dei crematori.',
    visitAppend:
      'La visita avviene tra la riflessione sulle mostre documentarie nei blocchi di Auschwitz I e lo spazio immenso e silenzioso di Birkenau, collegati da navette gratuite ufficiali ogni 10–15 minuti.',
    galleryNotes: [
      {
        title: 'Rampa ferroviaria e Porta della Morte a Birkenau',
        detail:
          'Salendo sulla torretta di guardia centrale sopra i binari di Auschwitz II si coglie l’intera estensione geometrica delle baracche e dei fili spinati fino al monumento finale.'
      }
    ],
    limitations: 'Obbligatoria prenotazione anticipata nominativa della fascia d’ingresso su visit.auschwitz.org (anche per ingressi gratuiti senza guida); ammessi solo zaini piccoli max 30×20×10 cm, severo controllo sicurezza e divieto di visita sotto i 14 anni sconsigliato dai regolamenti del memoriale.'
  },
  'czestochowa-jasna-gora': {
    artAppend:
      'Fortezza-santuario stellata seicentesca attorno al nucleo gotico e barocco del monastero paolino: i bastioni bastioni pentagonali in pietra calcarea proteggono la slanciata torre di 106 metri, la Basilica barocca a tre navate e l’intima Cappella gotica dell’Icona Miracolosa della Madonna Nera.',
    visitAppend:
      'Il flusso dei pellegrini passa dal camminamento dei bastioni della Via Crucis fino alla Cappella della Madonna per poi completare la visita nelle sale della Sala dei Cavalieri, dell’Armeria e del Tesoro storico.',
    galleryNotes: [
      {
        title: 'Cerimonia dello svelamento dell’Icona',
        detail:
          'Lo scorrimento rituale dello schermo d’argento sbalzato rivela il dipinto bizantino incorniciato dai voti preziosi tra cui le corone papali e le offerte storiche.'
      }
    ],
    limitations: 'Luogo di intenso culto religioso nazionale: richiesto abbigliamento decoroso e assoluto silenzio nella Cappella dell’Icona; la torre panoramica apre prevalentemente nella bella stagione.'
  },
  'zakopane-krupowki-centro': {
    artAppend:
      'Centro nevralgico dei Tatra costruito lungo un viale in dolce pendenza che fonde architetture montane nello "Stile di Zakopane" ideato da Stanisław Witkiewicz — alti tetti in scandole di larice, mensole intagliate e basamenti in granito dei Tatra — con padiglioni turistici moderni.',
    visitAppend:
      'Partendo dalla Chiesa della Sacra Famiglia in pietra granitica in basso si risale a piedi verso il Museo dei Tatra, la funicolare della Gubałówka e le botteghe di formaggi affumicati oscypek.',
    galleryNotes: [
      {
        title: 'Prospettiva verso il massiccio del Giewont',
        detail:
          'Dalle radure appena sopra il mercato di Gubałówka e da Rówień Krupowa la sagoma della croce sul Giewont incornicia esattamente la valle di Zakopane.'
      }
    ],
    limitations: 'Molto affollata nei fine settimana invernali e nei ponti estivi; forti escursioni termiche serali anche in estate.'
  },
  'poznan-stary-rynek': {
    artAppend:
      'Il terzo Rynek più vasto della Polonia è ordinato attorno al Municipio rinascimentale restaurato da Giovanni Battista Quadro da Lugano nel 1550–1560 con la celebre triplice loggia ad archi sovrapposti e l’attico turrito, circondato dalle variopinte Casette dei Mercanti (Domki Budnicze) porticate.',
    visitAppend:
      'La tappa imperdibile del mezzogiorno vede i visitatori radunarsi sotto la torre dell’orologio del Municipio per lo scontro meccanico dei due capretti di Poznań, proseguendo poi verso le quattro fontane angolari e il museo sotterraneo.',
    galleryNotes: [
      {
        title: 'Loggia di Giovanni Battista Quadro al Municipio',
        detail:
          'Osservare i tondi e le figure dipinte a sgraffito sui tre ordini della facciata rinascimentale lombardo-polacca.'
      },
      {
        title: 'Domki Budnicze in arcata policroma',
        detail:
          'Subito davanti all’angolo sud-est del Municipio le strette casette cinquecentesche dei bottegai conservano i portici gotico-rinascimentali dipinti a colori vivi.'
      }
    ],
    limitations: 'Superficie in pietra storica rinnovata ma localmente irregolare; l’affluenza massima sotto il Municipio si concentra tra le 11:45 e le 12:15 per i capretti meccanici.'
  },
  'torun-citta-medievale': {
    artAppend:
      'Uno dei rari grandi centri anseatici dell’Europa settentrionale risparmiati dalle distruzioni belliche del Novecento: conserva in forma autentica il doppio impianto della Città Vecchia e Nuova con mura difensive sul fianco della Vistola, granai laterizi a timpano gradonato e le tre grandiose chiese gotiche in mattoni rossi.',
    visitAppend:
      'Un percorso perfetto segue le mura lungo il Bulwar Filadelfijski entrando dalla Porta dei Marinai o dalla Torre Pendente (Krzywa Wieża) per poi convergere verso il Rynek Staromiejski e i vicoli attorno alla Casa di Copernico.',
    galleryNotes: [
      {
        title: 'Silhouette gotica dalla riva sinistra della Vistola',
        detail:
          'Attraversare a piedi il ponte stradale Piłsudski fino alla Kępa Bazarowa al tramonto per fotografare il panorama intero di Toruń riflesso nel fiume.'
      }
    ],
    limitations: 'Pavimentazione storica originale in ciottoli e porfido lungo molte vie secondarie del centro medievale.'
  },
  'zamosc-citta-ideale': {
    artAppend:
      'Capolavoro assoluto dell’urbanistica rinascimentale europea ideato dall’architetto padovano Bernardo Morando dal 1578 per il cancelliere Jan Zamoyski: maglia ortogonale rigorosa contenuta entro sette bastioni stellati, dominata dal grande Rynek Wielki quadrato con le case armene dagli attici riccamente decorati.',
    visitAppend:
      'Dall’imponente scalinata a ventaglio del Municipio si abbraccia tutto lo spazio geometrico della piazza, proseguendo lungo i portici verso la Cattedrale, la Sinagoga rinascimentale e l’ampia Chiesa dei Francescani sul lato est.',
    galleryNotes: [
      {
        title: 'Case Armene (Kamienice Ormiańskie) lato nord',
        detail:
          'Ammirare gli alti attici scolpiti e le fasce policrome con rilievi di San Giorgio, angeli e motivi vegetali lungo il fronte nord-orientale del Rynek Wielki.'
      }
    ],
    limitations: 'L’intero centro storico è pedonale con ampia escursione solare estiva sulla grande piazza scoperta.'
  },
  'lublin-lublino-centro-storico-e-porta-di-cracovi': {
    artAppend:
      'Adagiato su uno sperone collinare sopra la valle della Bystrzyca, lo Stare Miasto di Lublino integra il perimetro medievale murato — acceso dalla gotica Porta di Cracovia e dalla Porta Grodzka — con il caratteristico «Rinascimento lublinese» di facciate stuccate e timpani sinuosi attorno al Palazzo del Tribunale della Corona.',
    visitAppend:
      'Entrando dalla Porta di Cracovia (oggi Museo di Storia della Città), si attraversa il Rynek sfiorando le rovine scenografiche della Piazza Po Farze fino al ponte che conduce al Castello Reale con la Cappella della Trinità.',
    galleryNotes: [
      {
        title: 'Belvedere di Plac Po Farze verso il Castello',
        detail:
          'Dalla terrazza aperta sulle antiche fondamenta dell’antica chiesa parrocchiale si ammira il profilo intero della collina del Castello e dell’antico quartiere ebraico.'
      }
    ],
    limitations: 'Collina con pendenza sensibile e vicoli lastricati storici; l’accesso ai percorsi sotterranei e alle torri comporta scale strette.'
  }
};
