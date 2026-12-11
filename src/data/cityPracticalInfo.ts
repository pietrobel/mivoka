import { CityPracticalInfo } from '../types/guide';

export const MAJOR_CITY_PRACTICAL: Record<string, CityPracticalInfo> = {
  varsavia: {
    gettingThere:
      'Aeroporto internazionale Chopin (WAW, ~20–25 min dal centro con treni urbani SKM S2/S3 o bus 175) e aeroporto di Modlin (WMI, collegato via navetta/treno RL). Stazione principale Warszawa Centralna collegata da convogli EIP Pendolino e IC verso Cracovia (2h20), Danzica (2h30–3h), Breslavia (3h30–4h) e Poznań (2h30).',
    localTransport:
      'Rete integrata WTP con due linee di metropolitana (M1 nord-sud e M2 est-ovest), fitta rete di tram e autobus (anche notturni). Biglietti orari (20/75/90 min) o giornalieri/72h da convalidare subito a bordo (o tramite QR nelle app mobili come Jakdojade).',
    neighborhoods:
      'Śródmieście (centrale tra Piazza del Castello, Strada Reale e Palazzo della Cultura), Powiśle (verde e vivace lungo la Vistola vicino al Centro Copernico), Mokotów (residenziale vicino a Łazienki) e Praga-Północ (sulla riva destra, atmosfera creativa e alternativa).',
    gastronomy:
      'Cucina tradizionale nei storici «bar mleczny» (Bar Bambino, Bar Prasowy) con żurek, pierogi ruskie, kotlet schabowy e pyzy; celebre la torta W-Z (Wuzetka) e le caffetterie storiche di Nowy Świat e Krakowskie Przedmieście.',
    cityCardOrTips:
      'Molti musei nazionali offrono un giorno settimanale gratuito (verificare il calendario su ciascun sito: POLIN giovedì, Museo dell’Insurrezione lunedì, Castello Reale mercoledì, Museo Nazionale martedì). Il pass Warsaw Pass include trasporti e ingressi selezionati.'
  },
  cracovia: {
    gettingThere:
      'Aeroporto Internazionale Giovanni Paolo II di Kraków-Balice (KRK), collegato in circa 18 minuti alla stazione centrale Kraków Główny dai treni Koleje Małopolskie (SKA1). Kraków Główny si trova subito a nord dei Planty, a 10 minuti a piedi dal Rynek.',
    localTransport:
      'Centro storico (Stare Miasto), Wawel e Kazimierz si visitano interamente a piedi. Per Podgórze, Nowa Huta e il Tumulo di Kościuszko conviene usare i frequenti tram e autobus MPK Kraków (biglietti a tempo 20/60 min o 24/48/72h da obliterare subito a bordo). Per Wieliczka e Oświęcim treni regionali SKA o bus diretti.',
    neighborhoods:
      'Stare Miasto (massima comodità monumentale entro i Planty), Kazimierz (cuore serale, sinagoghe, caffè e gallerie), Podgórze (tranquillo e ricco di memoria lungo la Vistola) e Kleparz (comodo per la stazione e il mercato storico Stary Kleparz).',
    gastronomy:
      'Simbolo di strada è l’obwarzanek krakowski (ciambella intrecciata bollita e cotta al forno con papavero o sesamo, IGP); da provare maczanka po krakowsku, zuppa żurek, pierogi e le zapiekanki di Plac Nowy a Kazimierz.',
    cityCardOrTips:
      'Prenotare online con largo anticipo Wawel (Appartamenti Reali), Fabbrica di Schindler, Museo Czartoryski e Miniera di Wieliczka. La KrakowCard combina trasporti urbani e decine di musei civici; i Planty e le navate delle chiese seguono orari separati dalle visite turistiche.'
  },
  breslavia: {
    gettingThere:
      'Aeroporto di Wrocław-Strachowice (WRO), collegato al centro dal bus urbano 106 (anche notturno 206) fino alla stazione Wrocław Główny. La monumentale stazione ottocentesca Główny dista circa 15 minuti a piedi dal Rynek e riceve treni diretti da Cracovia, Varsavia, Poznań e Berlino.',
    localTransport:
      'Centro storico, Isole dell’Oder e Ostrów Tumski sono compatti e pedonali; per il Complesso del Centenario e lo Zoo/Afrykarium i tram MPK Wrocław (es. linee 2, 4, 10) impiegano circa 15 minuti dal centro. Biglietti a tempo o 24/48/72h acquistabili direttamente alle macchinette contactless a bordo (senza ricevuta cartacea, legati alla carta usata).',
    neighborhoods:
      'Stare Miasto e Quartiere dei Quattro Templi (centrali e vivaci), Nadodrze (sulla riva nord, ricco di botteghe e murales), Ostrów Tumski (intimo e monumentale) e Biskupin/Sępolno (quartieri-giardino verdi vicino al Parco Szczytnicki).',
    gastronomy:
      'Cucina slesiana e di confine tra Polonia, Boemia e tradizioni portate dagli abitanti di Leopoli: kluski śląskie (gnocchi di patate con incavo), bigos, pierogi, birrifici artigianali storici intorno al Rynek (Spiż) e mercatino alimentare nella monumentale Hala Targowa.',
    cityCardOrTips:
      'Cercare gli oltre 600 piccoli gnomi di bronzo (krasnale) sparsi su marciapiedi e davanzali fin dal periodo di Pomarańczowa Alternatywa negli anni Ottanta. Ad Ostrów Tumski i lampioni storici a gas vengono ancora accesi a mano ogni sera al tramonto.'
  },
  danzica: {
    gettingThere:
      'Aeroporto di Gdańsk-Rębiechowo (GDN, intitolato a Lech Wałęsa), collegato alla città e a Wrzeszcz/Oliwa dalla ferrovia metropolitana PKM. La stazione Gdańsk Główny sorge subito a nord-ovest della Città Vecchia e riceve treni EIP/IC da Varsavia (2h30–3h), Cracovia e Malbork (35 min).',
    localTransport:
      'L’asse fondamentale per visitare tutta la Tripla Città (Danzica – Sopot – Gdynia) è il treno suburbano rapido SKM, velocissimo ed economico (biglietti separati da ZTM Gdańsk salvo pass metropolitano). In centro si gira a piedi; tram ZTM raggiungono facilmente Oliwa, la costa di Brzeźno e i Cantieri.',
    neighborhoods:
      'Główne Miasto (attorno a Długa e Mariacka per vivere il centro storico), Śródmieście/Stare Miasto (vicino a stazione e Grande Mulino), Wrzeszcz (vivace quartiere residenziale ottocentesco con caffè) e Oliwa (silenziosa zona alberata tra Cattedrale e foresta).',
    gastronomy:
      'Pesce fresco del Mar Baltico (aringa śleź, merluzzo dorsz, salmone e zuppa di pesce), dolci della tradizione prussiano-polacca, liquore storico alle erbe e scaglie d’oro Goldwasser e ambra artigianale autentica certificata lungo via Mariacka.',
    cityCardOrTips:
      'La Karta Turysty (Visit Gdańsk) integra trasporti della Tripla Città e musei. Per Westerplatte è possibile abbinare andata via bus/battello turistico estivo lungo il porto. L’altitudine della torre di Santa Maria (circa 400 gradini) richiede scarpe comode.'
  },
  poznan: {
    gettingThere:
      'Aeroporto di Poznań-Ławica (POZ), collegato in circa 20 minuti alla stazione centrale Poznań Główny dai bus 159 e 148. Sullo snodo ferroviario E20 Varsavia–Berlino: circa 2h30 da Varsavia o da Berlino e collegamenti diretti verso Breslavia e Danzica.',
    localTransport:
      'Eccellente rete di tram (tra cui la celebre linea veloce PST "Pestka") e autobus ZTM Poznań a tariffazione per zone e durata (15/45/90 min o 24/72h, con validatore PEKA/carta a bordo). Il centro da Ostrów Tumski allo Stary Rynek fino al Castello Imperiale si percorre facilmente a piedi.',
    neighborhoods:
      'Stare Miasto (intorno allo Stary Rynek), Jeżyce (elegante quartiere liberty ricco di bistrot e mercati rionali), Wilda e Śródka (antico borgo storico oltre il fiume vicino a Ostrów Tumski e al Lago Malta).',
    gastronomy:
      'Icona gastronomica protetta IGP è il Rogal Świętomarciński (cornetto sfogliato ripieno di papavero bianco, mandorle, noci e scorza d’arancia); tipici anche pyry z gzikiem (patate lesse con crema di ricotta ed erba cipollina) e l’anatra arrosto della Grande Polonia.',
    cityCardOrTips:
      'Alle 12:00 precise non mancare davanti alla facciata del Municipio sullo Stary Rynek per l’uscita dei due capretti meccanici (Koziołki). La Poznań City Card include trasporti gratuiti e ingresso/sconti per decine di musei cittadini e terme.'
  },
  torun: {
    gettingThere:
      'Collegata su ferrovia con Bydgoszcz (40–45 min), Varsavia (2h15–2h45), Danzica (2h) e Poznań (1h45). Attenzione alle stazioni: Toruń Miasto si trova subito a est della Città Nuova, mentre Toruń Główny sorge sulla riva opposta della Vistola (collegata da frequenti bus 11, 12, 22, 27 e dal panorama spettacolare sullo skyline medievale).',
    localTransport:
      'Tutto il complesso medievale UNESCO (Città Vecchia, Città Nuova, rovine del Castello e lungofiume Bulwar Filadelfijski) è compatto e interamente visitabile a piedi. Tram e bus MZK Toruń servono il quartiere universitario e il raccordo con Toruń Główny.',
    neighborhoods:
      'Stare Miasto (per dormire tra i palazzi gotici attorno al Rynek Staromiejski), Nowe Miasto (più tranquillo attorno a Piazza Nuova e San Giacomo) e Bydgoskie Przedmieście (elegante quartiere residenziale liberty e graticcio subito a ovest del centro).',
    gastronomy:
      'Capitale indiscussa del pan di zenzero speziato (Toruńskie pierniki), prodotto con miele, cannella, zenzero, chiodi di garofano e pepe fin dal Medioevo secondo ricette delle botteghe storiche Kopernik.',
    cityCardOrTips:
      'Il belvedere più fotografato di Toruń si gode dal lato sinistro della Vistola presso il punto panoramico Kępa Bazarowa (raggiungibile tramite il ponte Piłsudski). Molti musei civici (Municipio, Casa di Copernico, Palazzo Esken) offrono biglietti cumulativi.'
  },
  lodz: {
    gettingThere:
      'Collegata a Varsavia da treni rapidi Łódź Fabryczna – Warszawa Centralna in circa 1h10–1h20; aeroporto locale Łódź-Lublinek a sud-ovest del centro. La monumentale stazione sotterranea ultramoderna Łódź Fabryczna dista 10 minuti a piedi da Ulica Piotrkowska e proprio accanto a EC1.',
    localTransport:
      'La spina dorsale urbana è Ulica Piotrkowska (lunga oltre 4 km, da percorrere a piedi o con risciò e tram paralleli). La rete tramviaria e bus MPK Łódź collega Manufaktura, Księży Młyn e il Parco di Łagiewniki con biglietti a tempo da 20/40/60 min.',
    neighborhoods:
      'Śródmieście lungo Piotrkowska e intorno a OFF Piotrkowska (vecchia fabbrica trasformata in polo creativo), la zona di Manufaktura a nord-ovest e lo storico villaggio operaio di Księży Młyn a sud-est.',
    gastronomy:
      'Tradizione operaia multiculturale polacco-tedesco-ebraica: zalewajka (zuppa acida di segale con patate e funghi), prażoki, aringhe marinate e panetterie artigianali storiche tra Piazza Wolności e Piotrkowska.',
    cityCardOrTips:
      'Dedicare tempo ai cortili interni di Ulica Piotrkowska (come il Passaggio di Rose di Joanna Rajkowska rivestito di migliaia di frammenti di specchio) e verificare gli orari dei due poli del Museo d’Arte ms1 e ms2.'
  },
  lublino: {
    gettingThere:
      'Treni diretti IC da Varsavia (circa 1h45–2h) fino alla stazione Lublin Główny, situata a sud del centro (collegata al centro storico da filobus/bus in 10 min o 25 min a piedi). Aeroporto regionale di Lublin-Świdnik collegato da navetta ferroviaria.',
    localTransport:
      'Il centro storico (Stare Miasto), il Castello Reale e Krakowskie Przedmieście si girano comodamente a piedi. Lublino possiede una delle reti di filobus (trolejbusy) più sviluppate della Polonia insieme ai bus ZTM Lublin, utili per raggiungere Majdanek e il Museo del Villaggio Lublinese.',
    neighborhoods:
      'Stare Miasto (tra Porta di Cracovia e Porta Grodzka, ricco di palazzi rinascimentali), Śródmieście (attorno a Plac Litewski e al viale pedonale Krakowskie Przedmieście) e l’area attorno al Centrum Spotkania Kultur.',
    gastronomy:
      'Simbolo cittadino è il cebularz lubelski (focaccia tonda dorata della tradizione ebraica con cipolla stufata e semi di papavero, IGP), i pierogi lubelskie ripieni di grano saraceno e ricotta, e i vini delle colline tra Kazimierz Dolny e Janowiec.',
    cityCardOrTips:
      'La Lubelska Karta Turysty consente ingressi combinati e trasporti gratuiti. Dal Castello bastano 5 minuti a piedi attraverso la Porta Grodzka per entrare nell’atmosfera raccolta dello Stare Miasto e del Percorso Sotterraneo di Lublino.'
  },
  stettino: {
    gettingThere:
      'Stazione principale Szczecin Główny collegata da treni IC/EIP verso Poznań (2h), Danzica (4h) e Varsavia (circa 4h30–5h), nonché da treni regionali diretti per Berlino e Świnoujście sul Baltico. Aeroporto Szczecin-Goleniów a circa 45 km.',
    localTransport:
      'Centro organizzato attorno a grandi piazze raggiate circolari (Plac Grunwaldzki, Plac Rodła) collegate da tram e autobus ZDiTM Stettino. Il percorso turistico pedonale segnato da una linea rossa sul marciapiede ("Miejski Szlak Turystyczny") unisce tutte le tappe principali dalla stazione ai Wały Chrobrego.',
    neighborhoods:
      'Stare Miasto e Podzamcze (sotto il Castello verso l’Oder), Centrum attorno a Plac Grunwaldzki e l’isola portuale Łasztownia (rigenerata sul lato opposto del fiume con viste magnifiche sulla Filarmonica e sui Wały Chrobrego).',
    gastronomy:
      'Specialità iconica è il pasztecik szczeciński (fagottino fritto di pasta lievitata ripieno di carne o cavoli e funghi, servito spesso con barszcz rosso caldo) e l’insalata o il pesce della Laguna di Stettino e del Baltico.',
    cityCardOrTips:
      'Seguire il "Sentiero Turistico Urbano" (linea rossa tratteggiata a terra) per collegare senza deviazioni Castello Ducale, Cattedrale, Filarmonica e Wały Chrobrego. Verificare il calendario di concerti o visite guidate dell’interno della Filarmonica.'
  },
  katowice: {
    gettingThere:
      'Aeroporto Internazionale di Katowice-Pyrzowice (KTW, ~35–40 min dal centro con bus espresso AP ZTM) e scalo ferroviario strategico Katowice Główny collegato da Pendolino a Varsavia (2h20), Cracovia (1h) e Breslavia (2h).',
    localTransport:
      'Sistema metropolitano integrato ZTM GZM esteso su tutta la conurbazione dell’Alta Slesia con tram (Tramwaje Śląskie), autobus e treni regionali Koleje Śląskie. Per Nikiszowiec si prendono autobus dedicati dal centro in 15–20 minuti; la Zona della Cultura è a 15 minuti a piedi dalla stazione.',
    neighborhoods:
      'Śródmieście (tra la stazione e la Zona della Cultura attorno a Spodek e NOSPR), via Mariacka per la vita serale, Koszutka e il celebre quartiere storico in mattoni rossi di Nikiszowiec.',
    gastronomy:
      'Cucina slesiana autentica: rolada śląska (involtino di manzo con cetriolino, pancetta e cipolla), kluski śląskie e modra kapusta (cavolo rosso stufato); immancabili le tradizionali pasticcerie di Nikiszowiec e i caffè lungo via Mariacka.',
    cityCardOrTips:
      'Molte attrazioni di Katowice e dintorni rientrano nel grande "Itinerario dei Monumenti della Tecnica" (Szlak Zabytków Techniki), che collega Nikiszowiec, il Museo della Slesia (ex miniera), Tarnowskie Góry e la miniera Guido di Zabrze.'
  },
  bialystok: {
    gettingThere:
      'Stazione Białystok collegata da treni Intercity da Varsavia (circa 1h30–1h50 lungo la linea ammodernata Rail Baltica) e bus regionali verso Supraśl, Tykocin e Hajnówka/Białowieża.',
    localTransport:
      'Il centro storico attorno al Palazzo Branicki, ai Giardini e a Rynek Kościuszki si gira interamente a piedi. Bus urbani BKM collegano i quartieri periferici e la stazione ferroviaria; per Białowieża, Tykocin e la Biebrza servono bus regionali PKS Nova o auto.',
    neighborhoods:
      'Centrum (tra Rynek Kościuszki e il complesso Branicki) e il tranquillo quartiere storico ligneo di Bojary, uno dei meglio conservati della città con case in legno del XIX secolo.',
    gastronomy:
      'Cucina di confine polacco-bielorusso-lituano-tatara: babka ziemniaczana e kiszka ziemniaczana (sformato e salsicciotto di patate grattugiate), kartacze (grandi gnocchi ripieni di carne), sękacz (dolce a spiedo a strati) e pierekaczewnik tataro.',
    cityCardOrTips:
      'Białystok è la base ideale per combinare in 3–4 giorni il Palazzo Branicki, i boschi di Supraśl, la Sinagoga di Tykocin e i parchi nazionali di Białowieża e della Biebrza.'
  },
  bydgoszcz: {
    gettingThere:
      'Collegata frequentemente a Toruń in soli 40–45 minuti di treno e servita da treni Intercity diretti per Danzica, Poznań e Varsavia; piccolo aeroporto regionale a sud della città.',
    localTransport:
      'L’Isola dei Mulini, il centro sul fiume Brda e Piazza del Mercato Vecchia sono raccolti e pedonali; tram elettrici ecologici MZK collegano comodamente la stazione Bydgoszcz Główny al centro e al quartiere industriale Exploseum.',
    neighborhoods:
      'Stare Miasto e Wyspa Młyńska (cuore fluviale), più l’elegante Śródmieście ottocentesco attorno a Ulica Gdańska e Piazza della Libertà (Plac Wolności) ricco di facciate liberty.',
    gastronomy:
      'Specialità legate alla tradizione della Cuiavia e della Pomerania: oca arrosto di San Martino (gęsina), piatti a base di pesce d’acqua dolce del Brda e caffè lungo i canali dell’Isola dei Mulini.',
    cityCardOrTips:
      'In primavera ed estate è attivo il "Tramvaj Wodny" (battello urbano sul fiume Brda) che consente di osservare i granai storici e le chiuse del Canale di Bydgoszcz direttamente dall’acqua.'
  },
  olsztyn: {
    gettingThere:
      'Treni Intercity da Varsavia (circa 2h15–2h40) e collegamenti diretti verso Danzica, Elbląg e Toruń dalla stazione Olsztyn Główny, collegata al centro storico da linee di tram moderne.',
    localTransport:
      'Il centro medievale tra l’Alta Porta, il Castello del Capitolo e la Cattedrale di San Giacomo è interamente pedonale; le moderne linee di tram e bus ZDZiT portano facilmente alle spiagge attrezzate del Lago Ukiel e alla stazione.',
    neighborhoods:
      'Stare Miasto (raccolto dentro le antiche mura tra piazza Targ Rybny e il parco lungo il fiume Łyna) e la zona verde lacustre di Gutkowo/Ukiel a ovest.',
    gastronomy:
      'Pesci dei laghi della Varmia (coregone sielawa, luccio e persico), dzyndzałki (ravioli tipici di Varmia ripieni di carne e maggiorana) e birre artigianali regionali.',
    cityCardOrTips:
      'Non limitarsi al centro: in 15 minuti di bus si passa dalla sala astronomica di Copernico ai pontili in legno sul Lago Ukiel, perfetto per tramonti e piste ciclabili.'
  },
  kielce: {
    gettingThere:
      'Sull’asse ferroviario diretto Varsavia – Kielce – Cracovia (circa 1h30 da Cracovia e 2h15 da Varsavia). La stazione Kielce Główny si trova all’estremità occidentale del viale pedonale Sienkiewicza, che porta dritto verso il centro e il Palazzo dei Vescovi.',
    localTransport:
      'Centro storico, Viale Sienkiewicza e Collina Cattedrale si visitano a piedi; la rete di autobus ZTM Kielce raggiunge le riserve geologiche urbane come Kadzielnia e Wietrznia, mentre bus regionali servono Święty Krzyż e Chęciny.',
    neighborhoods:
      'Centrum lungo Ulica Sienkiewicza, Zona del Castello/Collina della Cattedrale e i dintorni del parco cittadino e della riserva Kadzielnia.',
    gastronomy:
      'Zuppa zalewajka świętokrzyska, krówki opatowskie (caramelle al latte artigianali tradizionali della regione) e miele dei boschi dei Monti della Santa Croce.',
    cityCardOrTips:
      'L’anfiteatro e le passeggiate lungo la falesia di Kadzielnia si trovano a soli 15 minuti a piedi dal Palazzo dei Vescovi, offrendo un raro percorso paleontologico urbano gratuito.'
  },
  rzeszow: {
    gettingThere:
      'Aeroporto internazionale di Rzeszów-Jasionka (RZE) a circa 12 km a nord con navette ferroviarie/bus; collegata da treni IC veloci con Cracovia (circa 1h30–1h50), Tarnów e Przemyśl.',
    localTransport:
      'Il centro tra Rynek, Via 3 Maja e il Castello dei Lubomirski è piccolo e tutto percorribile a piedi; autobus ZTM Rzeszów collegano la stazione ferroviaria e i quartieri esterni, mentre per Łańcut il treno regionale impiega appena 15–20 minuti.',
    neighborhoods:
      'Śródmieście attorno al Rynek (ristoranti, ingressi ai sotterranei e vie pedonali) e l’area verde della passeggiata sul fiume Wisłok.',
    gastronomy:
      'Fuczki (frittelle di crauti tipiche dei Carpazi), proziaki (focaccine calde cotte su piastra con bicarbonato e servite con burro all’aglio o formaggio) e dolci tradizionali.',
    cityCardOrTips:
      'Prenotare la visita guidata al Percorso Sotterraneo (Rzeszowskie Piwnice) con orari in lingua straniera o audioguida; Rzeszów è l’hub perfetto per abbinare Łańcut e le valli dei Bieszczady.'
  },
  opole: {
    gettingThere:
      'A soli 45–55 minuti di treno da Breslavia e circa 1h15 da Katowice sulla direttrice ovest-est. La stazione Opole Główne sorge sul margine meridionale del centro storico, a 8 minuti a piedi dal Rynek e dall’Isola Pasieka.',
    localTransport:
      'Centro storico, Torre Piasta, Isola Pasieka e Cattedrale della Santa Croce si visitano facilmente a piedi. Bus MZK Opole raggiungono lo Zoo sull’Isola Bolko e il Museo della Campagna Opolana a Bierkowice.',
    neighborhoods:
      'Stare Miasto attorno al Municipio neorinascimentale e le strade calme dell’Isola di Pasieka lungo il canale Młynówka ("Piccola Venezia di Opole").',
    gastronomy:
      'Cucina dell’Alta Slesia di confine (kluski śląskie, modra kapusta, arrosti e selvaggina) accompagnata da dolci storici della tradizione slesiana come il kołocz śląski IGP alle mele, ricotta o papavero.',
    cityCardOrTips:
      'La passeggiata serale sul lungocanale Młynówka con le case riflesse nell’acqua e le passerelle fino all’Isola Bolko regala uno degli scorci urbani più suggestivi della Slesia.'
  },
  'zielona-gora': {
    gettingThere:
      'Collegata da treni regionali e Intercity con Poznań (~1h45–2h), Breslavia (~2h) e Stettino. La stazione Zielona Góra Główna dista circa 12 minuti a piedi dal centro pedonale.',
    localTransport:
      'Il centro pedonale, la Concattedrale e la Collina delle Vigne con la Palmiarnia sono raccolti e percorribili a piedi; bus elettrici MZK servono i vigneti collinari nei dintorni (es. Górzykowo e Łaz).',
    neighborhoods:
      'Stare Miasto (ampia isola pedonale ottocentesca tra Piazza Vecchia e il Teatro) e l’area alberata attorno al Parco Winny.',
    gastronomy:
      'Capitale enologica della Polonia: degustazioni di vini bianchi secchi (Riesling, Solaris, Pinot Gris) e spumanti locali presso le cantine della terra di Lubusz, abbinati a formaggi regionali.',
    cityCardOrTips:
      'Seguire la mappa delle oltre sessanta piccole statue in bronzo di Bacco (Bachusiki) sparse lungo la zona pedonale. A settembre la Festa della Vendemmia (Winobranie) anima tutta la città per nove giorni.'
  }
};

export const EXTRA_CITY_PRACTICAL: Record<string, CityPracticalInfo> = {
  wieliczka: {
    gettingThere:
      'Treni suburbani rapidi SKA1 da Kraków Główny ogni 30 min (~22–25 min fino a Wieliczka Rynek-Kopalnia, a 400 m dai pozzi); comodo anche l’autobus urbano 304 da Cracovia.',
    localTransport:
      'A Wieliczka e Bochnia ci si muove a piedi tra le stazioni e gli ingressi delle miniere. Per Kalwaria Zebrzydowska e Lanckorona servono treni regionali da Cracovia (direzione Zakopane) o auto.',
    neighborhoods:
      'Centro attorno al Castello delle Saline e al Pozzo Daniłowicz a Wieliczka; centro medievale di Bochnia attorno al pozzo Campi/Sutoris; boschi del Calvario a Kalwaria Zebrzydowska.',
    gastronomy:
      'Trattorie familiari nei pressi del Rynek Górny di Wieliczka con żurek alla krakowiana, arrosti e dolci tradizionali della Piccola Polonia; caffè storici nei borghi di Lanckorona e Kalwaria.',
    cityCardOrTips:
      'Prenotare con settimane d’anticipo il biglietto per il Percorso Turistico della Miniera di Wieliczka e portare un maglione (14–16 °C costanti tutto l’anno nel sottosuolo).'
  },
  oswiecim: {
    gettingThere:
      'Collegata da frequenti treni regionali e autobus diretti da Cracovia (circa 1h10–1h25) e da Katowice (~55 min). Wadowice si trova lungo la linea verso sud-est in direzione Cracovia.',
    localTransport:
      'Dalla stazione ferroviaria di Oświęcim all’ingresso del Museo di Auschwitz I sono circa 20 min a piedi o 5 min con bus locale; tra Auschwitz I e Birkenau opera una navetta gratuita del Museo ogni 10–15 minuti.',
    neighborhoods:
      'Zona del Memoriale a Brzezinka e Zasole (fuori centro) e antico Rynek Główny sul fiume Soła, dove si trovano il Castello Piast e il Centro Ebraico.',
    gastronomy:
      'Bistrot e panetterie lungo il Rynek di Oświęcim; a Wadowice è celebre in tutto il Paese la millefoglie alla crema (kremówka papieska) servita nelle pasticcerie della piazza.',
    cityCardOrTips:
      'L’ingresso ad Auschwitz-Birkenau richiede prenotazione nominativa obbligatoria sul portale visit.auschwitz.org con largo anticipo. Vietato introdurre zaini grandi (max 30x20x10 cm).'
  },
  zakopane: {
    gettingThere:
      'Treni IC e regionali da Cracovia (circa 2h–2h30 lungo la linea montana rinnovata) oppure frequenti autobus di linea da Kraków MDA (~2h lungo la statale Zakopianka, soggetta a traffico nei weekend).',
    localTransport:
      'Oltre al centro pedonale di Krupówki e via Kościeliska, una fitta rete di minibus privati (busy) parte dal piazzale della stazione verso tutti gli imbocchi dei sentieri (Palenica Białczańska per Morskie Oko, Kuźnice, Dolina Kościeliska).',
    neighborhoods:
      'Centro lungo via Krupówki, quartiere storico ligneo attorno a Ulica Kościeliska e Pęksowy Brzyzek, zona alberata di Kuźnice verso la funivia del Kasprowy Wierch.',
    gastronomy:
      'Cucina montanara dei Górale: oscypek DOP alla piastra con confettura di mirtilli rossi, zuppa acida di crauti e costine (kwaśnica), stinco d’agnello e moskole (focaccine di patate su piastra).',
    cityCardOrTips:
      'Acquistare online il biglietto per il parcheggio/accesso a Palenica Białczańska (Morskie Oko) e per la funivia del Kasprowy Wierch (PKL). Indispensabili scarpe da trekking e giacca impermeabile anche in estate.'
  },
  tarnow: {
    gettingThere:
      'Sull’asse ferroviario principale Cracovia – Rzeszów (circa 50–60 min da Cracovia con treni IC e Koleje Małopolskie). Stazione a 10 min a piedi dal centro rinascimentale.',
    localTransport:
      'Il centro storico di Tarnów si gira interamente a piedi. Per Zalipie, Biecz e le chiese lignee UNESCO di Binarowa, Sękowa, Dębno e Lipnica Murowana l’automobile è quasi indispensabile.',
    neighborhoods:
      'Stare Miasto attorno al Rynek e alla Cattedrale, antico quartiere della Bima (memoria ebraica di Tarnów), oltre ai centri storici satelliti di Biecz e Nowy Sącz verso i Beschidi.',
    gastronomy:
      'Cucina galiziana e carpatica con pierogi rustici, zuppe ai funghi dei Beschidi, formaggi caprini dei monti di Sącz e vini delle colline del Pogórze Tarnowskie.',
    cityCardOrTips:
      'Tarnów gode storicamente del clima estivo più caldo e soleggiato della Polonia; ottimo punto d’appoggio per combinare in 2 giorni Zalipie, Biecz e le chiese lignee dei Beschidi.'
  },
  swidnica: {
    gettingThere:
      'Treni regionali diretti Koleje Dolnośląskie da Wrocław Główny a Świdnica Miasto (circa 50–55 min) passando ai piedi del Monte Ślęża; ottimi raccordi anche verso Wałbrzych e Jawor.',
    localTransport:
      'Il centro storico di Świdnica, il Rynek, la Cattedrale e la Chiesa della Pace distano tutti 10–15 minuti a piedi l’uno dall’altro senza necessità di mezzi.',
    neighborhoods:
      'Nucleo murato medievale intorno al Rynek e alla Cattedrale, più il vicino quartiere alberato del Plac Pokoju (Piazza della Pace) subito fuori dall’antico perimetro fortificato.',
    gastronomy:
      'Caffetterie artigianali nel giardino della Chiesa della Pace, pasticcerie storiche slesiane attorno al Rynek e birrifici tradizionali lungo le vie medievali.',
    cityCardOrTips:
      'Controllare gli orari delle funzioni liturgiche nella Chiesa della Pace prima di entrare per la visita turistica e verificare l’apertura della torre panoramica del Municipio ristrutturata.'
  },
  walbrzych: {
    gettingThere:
      'Collegata da frequenti treni regionali da Breslavia (circa 1h05–1h15) con fermate a Wałbrzych Szczawienko (più vicina al Castello di Książ) e Wałbrzych Miasto/Główny (per la Stara Kopalnia).',
    localTransport:
      'Autobus urbani ZDKiUM Wałbrzych (es. linea 8 o 12) collegano il centro e la stazione Szczawienko con l’ingresso del Castello di Książ e con la Palmiarnia.',
    neighborhoods:
      'Zona del parco paesaggistico di Książ a nord, il quartiere operaio riqualificato di Stara Kopalnia e la contigua stazione termale storica di Szczawno-Zdrój.',
    gastronomy:
      'Bistrot presso la Stara Kopalnia, ristoranti slesiani nei pressi delle scuderie di Książ e acque minerali e caffè liberty nella vicina Szczawno-Zdrój.',
    cityCardOrTips:
      'Prenotare il biglietto combinato per Castello di Książ + sotterranei WWII + Palmiarnia; dedicare almeno un’ora extra ai sentieri panoramici attorno al canyon del fiume Pełcznica.'
  },
  'jelenia-gora': {
    gettingThere:
      'Treni diretti Koleje Dolnośląskie e Intercity da Breslavia in circa 1h45–2h attraverso Wałbrzych, con proseguimento ferroviario verso Szklarska Poręba e Karpacz/Gryfów.',
    localTransport:
      'Autobus urbani MZK collegano il centro attorno a Plac Ratuszowy con il quartiere termale di Cieplice-Zdrój (linee 6, 7, 15). Per i palazzi della valle e i monti conviene abbinare bus locali o auto.',
    neighborhoods:
      'Stare Miasto attorno al Rynek porticato e Cieplice Śląskie-Zdrój (più antica stazione termale della Polonia, con Parco Termale e Parco Norvegese).',
    gastronomy:
      'Trote dei torrenti sudetici, piatti slesiani ai funghi porcini, selvaggina dei Monti dei Giganti e specialità boemo-tedesche nei ristoranti dei palazzi restaurati (Łomnica, Wojanów).',
    cityCardOrTips:
      'Jelenia Góra è il fulcro logistico per esplorare sia i Karkonosze sia oltre trenta dimore storiche della "Valle dei Palazzi e dei Giardini".'
  },
  'zelazowa-wola': {
    gettingThere:
      'Treni regionali da Varsavia fino a Sochaczew (~45 min), poi breve tratto in bus locale o taxi (~7 km) verso Żelazowa Wola; le porte di Kampinos (Izabelin, Truskaw, Granica) sono servite da bus suburbani WTP da Varsavia.',
    localTransport:
      'La tenuta di Żelazowa Wola si visita a piedi dentro il parco botanico; i sentieri del Parco Nazionale di Kampinos sono percorribili a piedi o in bicicletta (oltre 360 km di percorsi segnalati).',
    neighborhoods:
      'Tenuta sul fiume Utrata a Żelazowa Wola, centro visitatori di Izabelin, Museo Forestale di Granica e fortezza fluviale di Modlin lungo la confluenza Narew-Vistola.',
    gastronomy:
      'Caffè nel padiglione contemporaneo d’ingresso di Żelazowa Wola e trattorie rurali della Masovia occidentale intorno a Sochaczew e Brochów.',
    cityCardOrTips:
      'Da maggio a settembre, ogni domenica a Żelazowa Wola si tengono concerti pianistici di musica di Chopin inclusi nel biglietto d’ingresso al parco (portare repellente antizanzare per Kampinos).'
  },
  plock: {
    gettingThere:
      'Autobus rapidi da Varsavia (circa 1h40–2h) oppure ferrovia regionale via Kutno/Sierpc. In auto circa 110 km lungo la valle della Vistola verso nord-ovest.',
    localTransport:
      'La Collina di Tumskie, la Cattedrale, il Municipio e il Museo Mazoviano della Secessione si trovano raccolti sul ciglio della scarpata e si girano interamente a piedi.',
    neighborhoods:
      'Stare Miasto e Wzgórze Tumskie sopra la Vistola; nella stessa area geografica rientrano le escursioni a Pułtusk sul Narew, Czersk, Czerwińsk e Szydłowiec a sud.',
    gastronomy:
      'Pesce di fiume della Vistola, pasticcerie storiche di Ulica Tumska e piatti rustici della campagna masoviana (in particolare attorno allo Skansen di Sierpc).',
    cityCardOrTips:
      'Da non perdere il tramonto lungo il molo pedonale e la passeggiata panoramica sotto la scarpata di 50 metri di Wzgórze Tumskie.'
  },
  malbork: {
    gettingThere:
      'Eccellente collegamento ferroviario diretto sulla linea Varsavia – Danzica: soli 30–40 min in treno da Gdańsk Główny (EIP/IC e regionali Polregio). La fortezza dista 12 min a piedi dalla stazione storica di Malbork.',
    localTransport:
      'Castello, lungofiume Nogat e centro si visitano interamente a piedi. Per il vicino Castello di Gniew a sud-ovest servono bus regionali da Tczew o auto (~35 km).',
    neighborhoods:
      'Complesso monumentale del Castello Teutonico lungo il Nogat, i viali verdi del Castello Basso e il lungofiume con le viste sul ponte.',
    gastronomy:
      'Ristoranti tradizionali all’interno dell’antica foresteria del Castello ("Karczma") e trattorie lungo il lungofiume Nogat con anatra arrosto, żurek e piatti anseatici.',
    cityCardOrTips:
      'Dedicare almeno 3,5–4 ore al percorso storico completo del Castello con l’eccellente audioguida multilingue inclusa (attenta ricostruzione storica sala per sala).'
  },
  'sopot-gdynia': {
    gettingThere:
      'Asse ferroviario rapidissimo SKM che attraversa l’intera Tripla Città: da Gdańsk Główny a Sopot in ~18 min e a Gdynia Główny in ~30–35 min ogni 10–15 minuti.',
    localTransport:
      'Sopot e il centro modernista di Gdynia fino al Skwer Kościuszki si percorrono a piedi; autobus ZKM raggiungono la falesia di Orłowo e treni regionali proseguono lungo tutta la Penisola di Hel fino al faro.',
    neighborhoods:
      'Monte Cassino e molo di Sopot; centro razionalista di Gdynia con Skwer Kościuszki e Porto Marittimo; borgo costiero di Orłowo; località balneari di Jastarnia e Hel.',
    gastronomy:
      'Merluzzo e halibut freschissimi nelle pescherie-trattoria ("smażalnia") sul litorale di Sopot, Gdynia-Orłowo e Hel; gofry (waffle) baltici e caffè nelle ville liberty di Sopot.',
    cityCardOrTips:
      'Da metà giugno ad agosto il molo di Sopot prevede biglietto d’accesso diurno; per evitare le code verso Hel in estate è preferibile il treno locale SKM/Polregio o il battello da Danzica/Gdynia.'
  },
  'leba-slowinski': {
    gettingThere:
      'Treni regionali/estivi per Łeba via Lębork da Danzica (~2h totali), oppure bus regionali fino a Łeba e Smołdzino (per il settore occidentale e il faro di Czołpino).',
    localTransport:
      'Dal centro di Łeba all’ingresso del parco a Rąbka (~2 km) si va a piedi, in bici a noleggio o con navette elettriche (melex) che raggiungono anche l’area di partenza dei sentieri verso la Duna Łącka.',
    neighborhoods:
      'Porto peschereccio di Łeba (lato orientale delle dune) e borgo storico di Kluki sul lato occidentale del lago Łebsko.',
    gastronomy:
      'Pesce baltico affumicato caldo direttamente dai pescherecci di Łeba (sgombro, aringa, anguilla, rombo) e dolci tipici della Casciubia settentrionale.',
    cityCardOrTips:
      'Calzare sandali sportivi o camminare a piedi nudi sulle dune (la sabbia entra nelle scarpe); portare sempre occhiali da sole e giacca antivento anche nelle giornate calde.'
  },
  gniezno: {
    gettingThere:
      'Frequenti treni regionali Koleje Wielkopolskie e IC da Poznań Główny in soli 35–45 minuti, oppure in senso opposto da Toruń/Inowrocław. La Cattedrale dista 15 minuti a piedi dalla stazione.',
    localTransport:
      'La Collina di Lech, la Cattedrale, il Rynek e il Museo delle Origini dello Stato Polacco sul Lago Jelonek si girano a piedi; per Ostrów Lednicki (20 km a ovest) servono bus regionali o auto.',
    neighborhoods:
      'Wzgórze Lecha (collina cattedrale), centro attorno al Rynek e Parco Piast sul Lago Jelonek; verso sud si raggiunge l’antica Kalisz.',
    gastronomy:
      'Piatti tipici della Grande Polonia nei bistrot storici attorno al Rynek (pyry z gzikiem, brodi tradizionali, anatra alle mele) e caffetterie lungo via Chrobrego.',
    cityCardOrTips:
      'Visitare prima la Cattedrale con le Porte Romaniche di Gniezno (ingresso al Museo Arcidiocesano) e poi proseguire verso il vicino sito insulare di Ostrów Lednicki.'
  },
  biskupin: {
    gettingThere:
      'In auto lungo la superstrada S5 tra Poznań e Bydgoszcz (uscita Żnin). In treno fino a Gniezno o Bydgoszcz/Inowrocław, poi bus locale fino a Żnin e collegamento verso Biskupin.',
    localTransport:
      'L’intero complesso archeologico sulla penisola è pedonale; nella bella stagione lo storico trenino a scartamento ridotto di Pałuki (600 mm) collega Żnin, Wenecja (rovine e Museo dei Treni a Vapore) e Biskupin.',
    neighborhoods:
      'Penisola del villaggio lusaziano di Biskupin, lago Wenecja con il castello in rovina e cittadina lacustre di Żnin.',
    gastronomy:
      'Piccole taverne rustiche presso l’ingresso della riserva con zuppe contadine, pane cotto a legna e piatti tradizionali della regione di Pałuki.',
    cityCardOrTips:
      'A metà settembre Biskupin ospita il celebre Festival Archeologico annuale con centinaia di artigiani e rievocatori dell’età del ferro e dell’Alto Medioevo.'
  },
  'masuria-laghi': {
    gettingThere:
      'Collegamenti ferroviari da Olsztyn verso Kętrzyn e Giżycko (circa 1h15–1h40) o autobus verso Mrągowo e Mikołajki. L’automobile offre massima flessibilità tra laghi e foreste.',
    localTransport:
      'In estate la navigazione della Żegluga Mazurska collega Mikołajki, Giżycko, Ruciane-Nida e Węgorzewo attraverso canali e chiuse storiche; diffuse piste ciclabili attorno ai laghi Niegocin e Śniardwy.',
    neighborhoods:
      'Lungolago velico di Mikołajki, canale Łuczański e Fortezza Boyen a Giżycko, complesso forestale di Gierłoż (Tana del Lupo) e borgo gotico di Reszel.',
    gastronomy:
      'Coregone (sielawa), lucioperca e pesce persico dei laghi masuri, zuppe di funghi di bosco, kartacze e torta allo spiedo sękacz.',
    cityCardOrTips:
      'Per la discesa in kayak sul fiume Krutynia e per i sentieri a Wilczy Szaniec in estate portare repellente per zanzare e prenotare con anticipo gli alloggi nei porticcioli (luglio-agosto alta stagione).'
  },
  frombork: {
    gettingThere:
      'Circa 35 km a nord-est di Elbląg lungo la strada costiera sulla Laguna della Vistola; collegata da autobus regionali da Elbląg e Braniewo (accesso più agevole in auto lungo la S7 fino a Elbląg).',
    localTransport:
      'La Collina della Cattedrale fortificata, la Torre dell’Acqua, il porto sulla laguna e l’antico Ospedale di Santo Spirito distano pochi minuti a piedi l’uno dall’altro.',
    neighborhoods:
      'Wzgórze Katedralne (recinto fortificato con Cattedrale, Palazzo Vescovile e Torre di Copernico) e bassa cittadina portuale sulla Laguna della Vistola.',
    gastronomy:
      'Trattorie sul porto di Frombork con pesce fresco di laguna (lucioperca, anguilla, abramide) e dolci artigianali della Varmia.',
    cityCardOrTips:
      'Verificare gli orari delle brevi esibizioni d’organo nella Cattedrale e prenotare lo spettacolo astronomico al Planetario ai piedi della Torre di Copernico.'
  },
  bialowieza: {
    gettingThere:
      'Da Białystok bus regionali PKS Nova fino a Białowieża (circa 1h40–2h via Hajnówka) oppure auto lungo la strada boschiva attraverso la Foresta di Białowieża.',
    localTransport:
      'Nel centro di Białowieża (Parco del Palazzo e museo naturale) ci si sposta a piedi o in bici a noleggio; per la Riserva Dimostrativa dei Bisonti (3 km a ovest sulla strada per Hajnówka) e il sentiero Żebra Żubra si usa bici, bus locale o auto.',
    neighborhoods:
      'Via Parkowa e Parco del Palazzo (residenza storica zarista), quartiere storico di Stoczek con le vecchie case lignee e stazione ferroviaria restaurata Białowieża Towarowa.',
    gastronomy:
      'Cucina locale della foresta e della Podlachia: kiszka e babka ziemniaczana, selvaggina, piatti ai funghi, miele di foresta e infusi d’erbe (tra cui la celebre erba del bisonte żubrówka).',
    cityCardOrTips:
      'L’accesso alla Riserva Integrale (Rezerwat Ścisły) è consentito SOLO accompagnati da guida autorizzata del Parco Nazionale da prenotare con anticipo sul portale bpn.com.pl.'
  },
  biebrza: {
    gettingThere:
      'Stazioni ferroviarie di Osowiec e Goniądz direttamente lungo la linea Białystok – Ełk (~45–55 min da Białystok); in auto accesso comodo lungo la DK65 e la celebre Carska Droga.',
    localTransport:
      'All’interno delle zone umide ci si muove a piedi su passerelle di legno (es. Szlak na Czerwone Bagno presso Osowiec), in bici lungo la Strada degli Zar o in zattera e canoa lungo il fiume Biebrza.',
    neighborhoods:
      'Osowiec-Twierdza (sede della direzione del Parco e della fortezza zarista), Goniądz (belvedere panoramico sul fiume) e settori meridionali lungo la Carska Droga.',
    gastronomy:
      'Agriturismi lungo la valle con sękacz, formaggi contadini, babka di patate e dolci casalinghi della Podlachia.',
    cityCardOrTips:
      'Portare binocolo, calzature impermeabili e crema antizanzare; all’alba e al tramonto lungo la Carska Droga è molto frequente avvistare alci in libertà.'
  },
  tykocin: {
    gettingThere:
      'Circa 30 km a ovest di Białystok poco a nord della superstrada S8 Varsavia – Białystok; raggiungibile in ~35 min d’auto oppure con autobus regionali PKS Nova da Białystok.',
    localTransport:
      'Tutto il centro di Tykocin (Piazza Barocca, ex quartiere ebraico Kaczorowo con la Grande Sinagoga e ponte sul Narew verso il Castello) è compatto e interamente pedonale.',
    neighborhoods:
      'Quartiere storico di Kaczorowo attorno alla Sinagoga, piazza barocca Plac Czarnieckiego con la chiesa della Trinità e sponda destra del Narew col Castello.',
    gastronomy:
      'Celebre il ristorante storico "Tejsza" accanto alla Sinagoga con ricette della tradizione ebraica ashkenazita (czulent, kugel, oca, cymes) e locande al Castello.',
    cityCardOrTips:
      'Verificare il giorno di chiusura settimanale del Museo nella Grande Sinagoga (e le chiusure legate a festività ebraiche). In primavera/estate fare sosta ai vicini nidi di cicogne di Pentowo.'
  },
  'augustow-suwalszczyzna': {
    gettingThere:
      'Treni IC e autobus diretti da Varsavia e Białystok verso Augustów e Suwałki (circa 2h30 da Białystok verso nord). Auto altamente consigliata per muoversi fra il Lago Wigry, i parchi di Suwałki e il Canale.',
    localTransport:
      'In estate motonavi turistiche della Żegluga Augustowska partono dal centro di Augustów lungo il Lago Necko, il Lago Białe e le chiuse ottocentesche del Canale fino a Studzieniczna; piste ciclabili Green Velo attorno al Lago Wigry.',
    neighborhoods:
      'Centro di Augustów tra il canale e il Lago Necko, penisola del Monastero dei Camaldolesi a Wigry e vallate moreniche attorno a Smolniki e al Lago Hańcza.',
    gastronomy:
      'Specialità lituano-podlachiane di frontiera: kartacze ripieni di carne, soczewiaki (fagottini di pasta di patate e lenticchie), pesce di lago affumicato e mrowisko (torta croccante di sfoglia al miele e semi di papavero).',
    cityCardOrTips:
      'La chiusura al tramonto nella penisola di Wigry regala un’atmosfera monastica straordinaria; acquistare la carta d’ingresso giornaliera al Parco Nazionale di Wigry presso i centri visita.'
  },
  zamosc: {
    gettingThere:
      'Collegata a Lublino da frequenti autobus rapidi (~1h30) e da collegamenti ferroviari regionali/IC via Rejowiec e Zawada (~2h); comodo accesso su strada da Lublino e Rzeszów.',
    localTransport:
      'La città ideale rinascimentale progettata da Bernardo Morando è interamente racchiusa entro la cinta bastionata pentagonale e si visita comodamente a piedi in mezza giornata o una giornata intera.',
    neighborhoods:
      'Stare Miasto attorno al Rynek Wielki, Rynek Solny e Rynek Wodny con le case armene e i bastioni del Parco Cittadino; nella stessa zona rientrano le escursioni a Szczebrzeszyn e al Roztocze.',
    gastronomy:
      'Ristoranti sotto i portici del Rynek Wielki con piatti regionali del Lubelskie e dell’antica tradizione armeno-galiziana (pierogi con grano saraceno, zuppe ai funghi, carni stufate e miele del Roztocze).',
    cityCardOrTips:
      'Salire alle terrazze panoramiche del Bastione VII e percorrere le gallerie sotterranee della Rotonda e delle case fortificate; in estate concerti e teatri animano il Rynek Wielki.'
  },
  'kazimierz-dolny': {
    gettingThere:
      'Collegamenti ferroviari da Varsavia e Lublino fino a Puławy (1h15–1h30 da Varsavia), quindi 15 minuti di bus locale o taxi verso Kazimierz Dolny; presenti anche autobus diretti da Lublino e Varsavia.',
    localTransport:
      'Il centro rinascimentale di Kazimierz Dolny è chiuso o limitato al traffico privato ed è ideale da esplorare a piedi (incluse le vicine gole di loess a piedi o con mezzi ecologici locali); bus collegano Puławy e Nałęczów.',
    neighborhoods:
      'Rynek attorno allo storico pozzo e alle case Przybyła, lungofiume con i granai lungo la Vistola, viale alberato del Parco Termale di Nałęczów e complesso Czartoryski di Puławy.',
    gastronomy:
      'Simbolo cittadino assoluto è il gallo di pasta lievitata dorata (kogut kazimierski) venduto nelle storiche panetterie del centro; vini delle colline locali della gola della Vistola, piatti di mele e oca arrosto.',
    cityCardOrTips:
      'Nei weekend estivi Kazimierz Dolny è molto affollata: arrivare entro le 09:30 o visitarla in un giorno feriale per godere del silenzio delle gole di Korzeniowy Dół e della vista dalle Tre Croci.'
  },
  lancut: {
    gettingThere:
      'Solamente 15–20 minuti in treno regionale Polregio da Rzeszów Główny; la stazione di Łańcut dista circa 15–20 min a piedi lungo il parco fino all’ingresso del Castello. Ottimamente collegata anche lungo l’autostrada A4.',
    localTransport:
      'Parco all’inglese, Castello, Scuderie e Sinagoga di Łańcut si percorrono interamente a piedi; per l’Abbazia Bernardina di Leżajsk (30 km a nord) e Jarosław (35 km a est) servono treni regionali o auto.',
    neighborhoods:
      'Parco paesaggistico cinto dai bastioni a stella attorno al Palazzo dei Lubomirski-Potocki, Centro Storico adiacente con la Sinagoga settecentesca e zona dell’Orangerie.',
    gastronomy:
      'Caffè e trattorie attorno al Rynek di Łańcut e nella "Karczma" storica vicino alle scuderie, con specialità subcarpatiche come proziaki, fuczki e dolci alla crema.',
    cityCardOrTips:
      'Prenotare gli ingressi orari agli Appartamenti del Castello sul sito zamek-lancut.pl (gli interni conservati sono autentici al 100% e gli ingressi sono contingentati).'
  },
  'bieszczady-sanok': {
    gettingThere:
      'Treni IC/regionali da Rzeszów e Cracovia verso Sanok e Zagórz (porta d’ingresso dei Bieszczady); autobus regionali proseguono per Lesko, Solina, Wetlina e Ustrzyki Górne. L’automobile facilita molto gli spostamenti tra passi e valli.',
    localTransport:
      'Tra Sanok, Krosno e le valli dei Bieszczady operano autobus regionali e navette escursionistiche estive (bus da Sanok/Wetlina verso i punti di attacco di Połonina Wetlińska e Wołosate per Tarnica).',
    neighborhoods:
      'Centro storico di Sanok col Castello e il grande Skansen sul fiume San; centro vetraio di Krosno; i borghi escursionistici montani di Wetlina, Cisna e Ustrzyki Górne.',
    gastronomy:
      'Cucina rustica bieszczadzka e lemko-bojko: fuczki (frittelle di crauti), hreczanyki (polpette al grano saraceno), zuppa żurek sui funghi di bosco, formaggi caprini dei pascoli (bundz) e birre artigianali dei Beschidi.',
    cityCardOrTips:
      'Nei sentieri del Parco Nazionale dei Bieszczady si paga un piccolo biglietto d’accesso alle casse all’imbocco delle połoniny. D’estate partire all’alba per evitare temporali pomeridiani sui crinali aperti.'
  },
  czestochowa: {
    gettingThere:
      'Importante snodo ferroviario Intercity tra Varsavia (circa 2h15), Łódź e Katowice (~1h15). La stazione Częstochowa si trova nel centro cittadino, all’estremità orientale dello storico viale NMP.',
    localTransport:
      'L’asse rettilineo alberato di Aleja Najświętszej Maryi Panny unisce a piedi in 25 minuti la stazione ferroviaria e l’altopiano di Jasna Góra (in alternativa tram/bus urbani MPK). Per il castello di Ogrodzieniec (~50 km a sud-est) serve l’auto o bus regionali.',
    neighborhoods:
      'Aleja NMP (centro ottocentesco con palazzi e caffè), Collina del Santuario di Jasna Góra con i parchi perimetrali e i paesi calcarei del Giura verso Olsztyn e Ogrodzieniec.',
    gastronomy:
      'Pasticcerie e ristoranti tradizionali lungo l’Aleja NMP e attorno al Parco Staszica con zuppe casalinghe polacche, pierogi e dolci da pellegrinaggio tradizionale.',
    cityCardOrTips:
      'Verificare gli orari dello svelamento liturgico dell’Icona della Madonna Nera (Odsłonięcie Obrazu, di regola 06:00, 13:30 e altri momenti feriali/festivi) accompagnato dal suono solenne delle fanfare.'
  },
  'pszczyna-tarnowskie': {
    gettingThere:
      'Entrambe le città sono servite dai frequenti treni regionali Koleje Śląskie in partenza da Katowice Główny: Pszczyna (~35–40 min verso sud) e Tarnowskie Góry (~35 min verso nord).',
    localTransport:
      'A Pszczyna stazione, Rynek, Castello, Parco all’inglese e Riserva dei Bisonti si girano agevolmente a piedi; a Tarnowskie Góry autobus metropolitani ZTM (o taxi/bici) uniscono il centro alle due sedi minerarie (Miniera d’Argento e Galleria della Trota Nera).',
    neighborhoods:
      'Centro murato e grande parco di Pszczyna; piazza mineraria storica di Tarnowskie Góry con il complesso sotterraneo nel Parco Repecki.',
    gastronomy:
      'Ristorazione autentica dell’Alta Slesia: rolada śląska con kluski e cavolo rosso, wodzionka (zuppa di pane), zuppa di patate żur śląski e il dolce kołocz śląski.',
    cityCardOrTips:
      'Prenotare online in anticipo le visite guidate alle Miniere di Tarnowskie Góry e alla Sztolnia Czarnego Pstrąga (navigazione in barca sotterranea) che hanno gruppi a capienza limitata.'
  },
  sandomierz: {
    gettingThere:
      'Treni Intercity/regionali limitati sulla stazione periferica sulla riva destra (Sandomierz, a 2,5 km dal centro); molto comodi i collegamenti bus diretti da Cracovia, Kielce e Varsavia oppure l’automobile lungo la valle della Vistola.',
    localTransport:
      'Il centro storico sui sette colli di loess tra Porta di Opatów, Rynek, Castello, Cattedrale e la Gola della Regina Edvige si gira interamente a piedi con brevi dislivelli.',
    neighborhoods:
      'Stare Miasto attorno al Municipio rinascimentale, Collina di San Giacomo (chiesa domenicana romanico-gotica), vicini borghi murati di Szydłów e Opatów.',
    gastronomy:
      'Terra di meleti e di rinomati vigneti collinari: degustare sidri artigianali e vini bianchi bianchi/rosé di Sandomierz nelle enoteche storiche attorno al Rynek e formaggio di Sandomierz.',
    cityCardOrTips:
      'Prenotare in giornata la visita guidata al Percorso Sotterraneo Mercantile (Podziemna Trasa Turystyczna) e salire sulla Porta di Opatów per abbracciare il profilo dei tetti sulla Vistola.'
  },
  krzemionki: {
    gettingThere:
      'Circa 8 km a nord-est di Ostrowiec Świętokrzyski (60 km a est di Kielce). Collegata in treno o bus fino a Ostrowiec Świętokrzyski, poi breve tratta locale in bus o taxi fino alla riserva archeologica di Sudół/Krzemionki.',
    localTransport:
      'L’intero parco archeologico, il villaggio neolitico ricostruito e i sentieri tra le buche estrattive preistoriche si percorrono a piedi su sentieri pianeggianti e passerelle.',
    neighborhoods:
      'Area della Riserva UNESCO di Krzemionki; nelle escursioni della stessa giornata rientrano l’Abbazia cistercense di Jędrzejów e il grande Skansen di Tokarnia a sud di Kielce.',
    gastronomy:
      'Piccolo punto ristoro museale e locande regionali della Terra di Santacroce lungo la valle della Kamienna (zalewajka, miele locale, piatti contadini).',
    cityCardOrTips:
      'L’ingresso nel percorso sotterraneo delle miniere neolitiche (l’unico al mondo visitabile all’interno di cavità di selce rigata) avviene SOLO con guida a orari prefissati: prenotare prima sul sito muzeumostrowiec.pl.'
  },
  'lowicz-nieborow': {
    gettingThere:
      'Sulla linea ferroviaria diretta Varsavia – Łowicz – Poznań (~50–60 min da Varsavia) o sull’autostrada A2 (svincolo Łowicz/Skierniewice). Da Łowicz o Skierniewice breve tratta in bus o taxi verso Nieborów e Arkadia (distanti 4 km tra loro).',
    localTransport:
      'Il Palazzo di Nieborów, il grande giardino alla francese e il vicino giardino romantico di Arkadia si visitano a piedi; utile un’auto o una bicicletta per collegare comodamente Łowicz, Nieborów e Arkadia in una giornata.',
    neighborhoods:
      'Centro storico di Łowicz attorno allo Stary Rynek e alla Basilica; tenuta aristocratica dei Radziwiłł a Nieborów e complesso paesaggistico simbolico di Arkadia lungo il torrente Skierniewka.',
    gastronomy:
      'Cucina contadina della Masovia occidentale e del territorio di Łowicz (zuppe rustiche, pierogi, selvaggina, pasticceria artigianale nelle locande storiche attorno al parco di Nieborów).',
    cityCardOrTips:
      'Conviene visitare insieme Nieborów e Arkadia con il biglietto cumulativo nello stesso giorno; a giugno la processione del Corpus Domini a Łowicz è uno spettacolo di costumi tradizionali unico in Polonia.'
  },
  'piotrkow-uniejow': {
    gettingThere:
      'Piotrków Trybunalski si trova lungo la direttrice ferroviaria rapida Varsavia – Częstochowa – Katowice (~1h25 da Varsavia, 40 min da Łódź). Uniejów, Tum/Łęczyca e Sulejów si raggiungono comodamente in auto o bus regionali da Łódź.',
    localTransport:
      'Il centro storico medievale e l’antico quartiere ebraico di Piotrków sono compatti e pedonali, così come il complesso termale e del Castello di Uniejów lungo la Warta.',
    neighborhoods:
      'Stare Miasto e quartiere della Grande Sinagoga a Piotrków; complesso termale-castellano sul fiume a Uniejów; siti romanico-cistercensi rurali a Tum/Łęczyca e Sulejów-Podklasztorze.',
    gastronomy:
      'Locande tradizionali del Voivodato di Łódź con zalewajka, carne arrosto, pane contadino e piatti della cucina termale lungo la Warta.',
    cityCardOrTips:
      'Piotrków è set cinematografico storico celeberrimo per film d’epoca grazie alla perfetta conservazione del centro; a Uniejów portare costume e accappatoio per le piscine termali salino-geotermiche all’aperto.'
  },
  'moszna-paczkow': {
    gettingThere:
      'Circa 30–65 km a sud-ovest di Opole lungo strade regionali in direzione Nysa e Monti Opawskie. Autobus regionali collegano Opole a Nysa, Prudnik e Paczków; l’automobile è la scelta più comoda per collegare Moszna, Głogówek, Nysa e Paczków.',
    localTransport:
      'Il complesso di Moszna (Castello, parco di azalee e scuderie) si visita a piedi, così come i piccoli centri murati di Paczków e Nysa.',
    neighborhoods:
      'Parco di Moszna; la cittadella medievale fortificata di Paczków; l’antica capitale vescovile di Nysa attorno alla Basilica di San Giacomo.',
    gastronomy:
      'Ristorante e caffetteria direttamente nelle sale storiche del Castello di Moszna, cucina dell’Alta Slesia di confine (kluski, selvaggina, trote dei Monti Opawskie) e pasticcerie con kołocz śląski.',
    cityCardOrTips:
      'Il periodo più spettacolare per visitare il parco del Castello di Moszna è tra maggio e inizio giugno, durante la fioritura di centinaia di rododendri e azalee secolari.'
  },
  'gorzow-wielkopolski': {
    gettingThere:
      'Treni regionali e IC da Poznań (~1h25 via Krzyż), Stettino e Zielona Góra verso Gorzów Wielkopolski; in auto attraversata dalla superstrada S3 nord-sud. Słońsk (Ujście Warty) e Międzyrzecz si raggiungono su strada o ferrovia locale.',
    localTransport:
      'Il centro di Gorzów attorno alla Cattedrale, al boulevard sulla Warta e al Museo Lubuskie si visita a piedi o con i tram cittadini; per i settori naturalistici di Ujście Warty e i bunker MRU presso Międzyrzecz serve l’auto o bici.',
    neighborhoods:
      'Stare Miasto e lungofiume sulla Warta a Gorzów; stazione ornitologica a Słońsk/Chyrzyno; zona storica di Międzyrzecz e confine di Słubice sull’Oder.',
    gastronomy:
      'Pesce d’acqua dolce della Warta e dei laghi di Lubusz, piatti di cacciagione delle grandi foreste locali, dolci tradizionali e vini delle colline del Voivodato.',
    cityCardOrTips:
      'Per il Parco Nazionale di Ujście Warty portare binocolo soprattutto in primavera e ottobre durante le spettacolari soste migratorie di decine di migliaia di oche selvatiche e gru.'
  },
  'lagow-muzakow': {
    gettingThere:
      'Łęknica si trova lungo l’estremo confine occidentale sull’autostrada A18 / strada DK12 (~65 km a sud-ovest di Zielona Góra e ~150 km da Breslavia). Collegamenti autobus da Żary e Zielona Góra; in Germania capolinea ferroviario a Weißwasser.',
    localTransport:
      'Il Parco Paesaggistico di Mużaków / Muskauer Park è un immenso parco pedonale e ciclabile (oltre 700 ettari) senza traffico privato, con noleggi bici all’ingresso e ponti pedonali transfrontalieri sul fiume Nysa Łużycka.',
    neighborhoods:
      'Settore paesaggistico polacco su alture terrazzate e belvederi a Łęknica, collegato dal Ponte Inglese e dal Doppio Ponte al Castello Nuovo sul lato tedesco di Bad Muskau; a pochi chilometri si apre il Geoparco dei laghetti colorati.',
    gastronomy:
      'Bistrot lungo la via di Łęknica e caffè nel parco storico di Bad Muskau appena oltre il ponte pedonale (non occorrono formalità di frontiera in area Schengen, portare comunque documento d’identità).',
    cityCardOrTips:
      'Dedicare almeno mezza giornata a piedi o un’intera giornata in bicicletta per combinare entrambe le sponde del Parco UNESCO di Mużaków e il vicino sentiero geologico "Dawna Kopalnia Babina" con i laghi turchesi e ruggine.'
  },
  'lagow-zagan': {
    gettingThere:
      'Łagów sorge presso l’autostrada A2 tra Poznań e Świebodzin (~1h15 da Poznań); Żagań e Żary sono collegate da treni regionali da Zielona Góra (~45–55 min), Legnica e Breslavia.',
    localTransport:
      'I centri storici di Łagów (su stretto istmo fra due laghi), Żagań e Żary sono raccolti e pedonali; il Museo dello Stalag Luft III si trova nella foresta subito a sud di Żagań ed è raggiungibile in auto o con una breve corsa locale.',
    neighborhoods:
      'Istmo medievale di Łagów con il Castello dei Giovanniti e le due porte turrite; complesso abbaziale-palaziale lungo il fiume Bóbr a Żagań; centro ducale di Żary.',
    gastronomy:
      'Trote e pesci lacustri nei locali lungo il Lago Łagowskie, cucina forestale a base di funghi e selvaggina delle foreste della Bassa Slesia-Lubusz.',
    cityCardOrTips:
      'A Żagań controllare in anticipo gli orari delle visite guidate alla straordinaria Biblioteca Agostiniana storica (con la galleria dei globi e l’acustica a "volta bisbigliante") e al Museo della "Grande Fuga" (Stalag Luft III).'
  },
  'wolin-swinoujscie': {
    gettingThere:
      'Collegamento ferroviario diretto lungo la linea Stettino – Międzyzdroje – Świnoujście (~1h15 da Stettino). Dal 2023 il nuovo tunnel sottomarino sotto la Świna collega direttamente in auto/bus l’isola di Wolin e l’isola di Uznam (Świnoujście).',
    localTransport:
      'Il centro balneare di Świnoujście, i Forti costieri e il Faro si raggiungono via tunnel/traghetto e autobus urbani (o bici lungo il lungomare fino alle località tedesche di Ahlbeck/Heringsdorf); Międzyzdroje è la base pedonale per le falesie e i bisonti di Wolin.',
    neighborhoods:
      'Quartiere termale storico di Świnoujście sull’isola di Uznam, settore dei Forti e del Faro su Warszów, centro di Międzyzdroje e villaggio storico-vichingo sull’isola di Wolin.',
    gastronomy:
      'Pesce baltico fresco nelle friggitorie portuali di Międzyzdroje e Świnoujście, aringhe affumicate e caffetterie storiche lungo la promenade marittima.',
    cityCardOrTips:
      'Combinare la salita sui sentieri delle falesie di Kawcza Góra e Gosań nel Parco Nazionale di Wolin con l’escursione allo specchio verde smeraldo del Lago Turchese a Wapnica.'
  },
  kolobrzeg: {
    gettingThere:
      'Ben collegata da treni IC/TLK da Stettino (~1h45–2h), Poznań, Varsavia e Danzica (via Koszalin/Białogard); la stazione sorge a soli 800 metri dal lungomare e dal faro.',
    localTransport:
      'Il cuore monumentale (Concattedrale e Municipio neogotico), il Parco Termale alberato e il porto con il Faro si girano comodamente a piedi. Per Kamień Pomorski, Trzęsacz e Darłowo lungo la costa l’auto o i bus locali sono essenziali.',
    neighborhoods:
      'Śródmieście attorno alla Concattedrale, Quartiere Termale (Dzielnica Uzdrowiskowa) sul mare, porto peschereccio vicino al Faro e i borghi costieri verso Trzęsacz e Kamień Pomorski.',
    gastronomy:
      'Pesce fresco e affumicato al porto dei pescatori (merluzzo, rombo, salmone del Baltico), pane salino locale e specialità pomerane nei ristoranti sul Parsęta.',
    cityCardOrTips:
      'Salire sulla terrazza del Faro di Kołobrzeg poco prima del tramonto e verificare gli orari dei concerti d’organo estivi nella Concattedrale gotica di Kamień Pomorski (circa 50 km a ovest).'
  },
  karpacz: {
    gettingThere:
      'Treni regionali diretti riattivati sulla tratta Jelenia Góra – Karpacz (oppure autobus frequenti da Jelenia Góra e da Breslavia in circa 2h–2h15).',
    localTransport:
      'Karpacz si estende in salita lungo la valle per oltre 5 km: autobus turistici e navette locali collegano la parte bassa alla zona alta di Karpacz Górny, dove sorgono la Chiesa Wang e gli imbocchi dei sentieri verso lo Śnieżka.',
    neighborhoods:
      'Karpacz Centrum (passeggiata di Konstytucji 3 Maja), Karpacz Górny attorno alla Chiesa Norvegese di Wang e il circo glaciale di Mały Staw verso la vetta.',
    gastronomy:
      'Piatti montani dei Sudeti nei rifugi storici (Samotnia, Strzecha Akademicka), zuppa acida di segale, trota dei torrenti e dolci al papavero e mirtilli di montagna.',
    cityCardOrTips:
      'La funivia verso Kopa facilita l’ascesa verso la vetta dello Śnieżka (1.603 m); in cima il vento è quasi sempre fortissimo e improvviso: portare giacca antivento e strati caldi in ogni mese.'
  },
  'szklarska-poreba': {
    gettingThere:
      'Spettacolare linea ferroviaria montana da Breslavia e Jelenia Góra fino a Szklarska Poręba Górna (~35 min da Jelenia Góra) che prosegue attraverso il passo verso Harrachov e la Boemia.',
    localTransport:
      'Le stazioni di Szklarska Poręba Górna e Średnia, la seggiovia dello Szrenica e gli ingressi ai sentieri delle cascate di Kamieńczyk e Szklarka sono collegati da percorsi pedonali e bus locali lungo la valle.',
    neighborhoods:
      'Centro montano attorno alla stazione Górna, quartiere storico di Marysin ai piedi della seggiovia per lo Szrenica e le foreste dei Monti Iser verso Jakuszyce.',
    gastronomy:
      'Taverne dei Monti dei Giganti con selvaggina, gulasch boemo-slesiani, trota arrosto e birre artigianali dei Sudeti.',
    cityCardOrTips:
      'Dal crinale sopra lo Szrenica si percorre facilmente a piedi uno dei sentieri panoramici più spettacolari dell’Europa centrale verso i circhi glaciali di Śnieżne Kotły.'
  },
  jawor: {
    gettingThere:
      'Circa 65 km a ovest di Breslavia (svincolo lungo la superstrada S3 Legnica – Bolków) e raggiungibile in treno regionale lungo la linea Legnica – Jawor – Świdnica/Kamieniec.',
    localTransport:
      'Tutto il centro storico di Jawor — Rynek porticato con Teatro Civico e Municipio, Castello dei Piast, Chiesa di San Martino e Chiesa della Pace UNESCO — si visita comodamente a piedi in meno di 10 minuti tra un sito e l’altro.',
    neighborhoods:
      'Centro medievale attorno al Rynek e parco della Chiesa della Pace subito a ovest delle vecchie mura cittadine.',
    gastronomy:
      'Ristoranti tradizionali sul Rynek con cucina della Bassa Slesia e pasticcerie storiche di tradizione artigiana slesiana.',
    cityCardOrTips:
      'L’interno a tre ordini di gallerie dipinte della Chiesa della Pace di Jawor (1654–1655) richiede ingresso a orari controllati nei mesi invernali: verificare l’orario d’apertura prima della visita.'
  },
  'klodzko-stolowe': {
    gettingThere:
      'Treni diretti Koleje Dolnośląskie da Breslavia a Kłodzko Miasto (~1h15–1h30) lungo una valle panoramica; per i Monti Stołowe (Karłów/Szczeliniec), Srebrna Góra, Międzygórze e Kletno è molto utile l’auto o il bus locale.',
    localTransport:
      'Il centro storico di Kłodzko (Ponte di San Giovanni, Rynek, Sotterranei e Fortezza) è totalmente pedonale; bus regionali collegano Kłodzko con Radków, Karłów, Wambierzyce, Złoty Stok e Międzygórze.',
    neighborhoods:
      'Nucleo fortificato di Kłodzko lungo la Nysa Kłodzka, altopiano arenaceo dei Monti Stołowe a Karłów, e i borghi meridionali di Międzygórze, Wambierzyce e Złoty Stok.',
    gastronomy:
      'Trota della Terra di Kłodzko ("Pstrąg kłodzki") allevata nelle acque fredde dei torrenti sudetici, knedliky boemo-slesiani, zuppe di funghi porcini e dolci ai frutti di bosco.',
    cityCardOrTips:
      'Nei mesi estivi prenotare online in anticipo i biglietti orari per i labirinti di Błędne Skały e Szczeliniec Wielki (e per la Grotta dell’Orso a Kletno, che ha gruppi molto limitati tutto l’anno).'
  },
  'terme-klodzkie': {
    gettingThere:
      'Treni regionali diretti da Breslavia via Kłodzko verso Polanica-Zdrój, Duszniki-Zdrój e Kudowa-Zdrój (~2h10–2h30 totali); Lądek-Zdrój a est si raggiunge in bus o auto via Kłodzko.',
    localTransport:
      'Ciascuna località termale ha un proprio parco storico centrale interamente pedonale tra i padiglioni delle acque, le passeggiate e i teatri termali; l’auto o il treno locale collega velocemente le località tra loro.',
    neighborhoods:
      'Parchi termali otto-novecenteschi di Kudowa (con la vicina Czermna), Duszniki (con la Cartiera del 1605), Polanica e lo storico stabilimento cupolato Wojciech a Lądek-Zdrój.',
    gastronomy:
      'Pasticcerie liberty nei parchi termali, trote dei Sudeti, acque minerali curative gratuite o a gettone nelle Pijalnie (sale di mescita delle fonti) e ottime caffetterie boeme lungo il confine.',
    cityCardOrTips:
      'Ad agosto a Duszniki-Zdrój si tiene il più antico festival musicale continuato al mondo dedicato a Fryderyk Chopin (fondato nel 1946 nel luogo in cui il giovane compositore suonò nel 1826).'
  },
  'boleslawiec-legnica': {
    gettingThere:
      'Collegamenti ferroviari rapidi lungo la linea Breslavia – Legnica – Bolesławiec – Zgorzelec (~40 min da Breslavia a Legnica e ~1h15 fino a Bolesławiec) o autostrada A4.',
    localTransport:
      'I centri storici di entrambe le città attorno alle rispettive piazze del mercato, ai castelli dei Piast e alle chiese maggiori sono completamente pedonali; a Bolesławiec bus urbani collegano alcune fabbriche di ceramica periferiche.',
    neighborhoods:
      'Rynek con le Case delle Aringhe (Śledziówki) e Castello Piast a Legnica; centro murato di Bolesławiec e quartiere storico del Museo della Ceramica lungo via Kutuzowa.',
    gastronomy:
      'Cucina borghese slesiana a Legnica, birrifici locali e caffetterie servite naturalmente nei celebri servizi in gres blu decorato a spugnetta di Bolesławiec.',
    cityCardOrTips:
      'Visitare gli atelier e gli spacci aziendali di ceramica a Bolesławiec (es. Zakłady Ceramiczne Bolesławiec o Manufaktura) per assistere alla decorazione manuale a timbro; ad agosto si tiene la grande Festa della Ceramica.'
  },
  'barycz-castelli-slesiani': {
    gettingThere:
      'Treni regionali Koleje Dolnośląskie da Breslavia verso Milicz (a nord, ~55 min), Oleśnica (~30 min), Środa Śląska (~30 min), Głogów e Strzegom; Bolków e Lwówek Śląski si raggiungono comodamente in auto o bus.',
    localTransport:
      'Ogni borgo storico si visita a piedi nel proprio centro murato attorno a castello, basilica e Rynek; la Valle del Barycz attorno a Milicz dispone di un’eccellente rete di piste ciclabili pianeggianti lungo l’ex ferrovia a scartamento ridotto.',
    neighborhoods:
      'Riserva degli Stagni di Milicz (Stawy Milickie) lungo il Barycz e la cintura dei centri piasti e medievali tra Oleśnica, Środa Śląska, Głogów, Strzegom e Bolków.',
    gastronomy:
      'Capitale indiscussa della carpa di Milicz (Karp milicki DOP), allevata nei bacini cistercensi dal XII secolo e servita fritta, affumicata o in filetti nelle pescherie locali lungo la valle.',
    cityCardOrTips:
      'L’autunno nella Valle del Barycz coincide con le spettacolari "Giornate della Carpa" e la svuotatura tradizionale degli stagni, momento ideale per il birdwatching e per il ciclismo naturalistico.'
  },
  'abbazie-cistercensi': {
    gettingThere:
      'Trzebnica è collegata da frequente ferrovia metropolitana da Breslavia (~45 min); Henryków sorge lungo la linea ferroviaria Breslavia – Kłodzko (~55 min); per Lubiąż sull’Oder e Krzeszów ai piedi dei Sudeti l’auto garantisce accesso diretto.',
    localTransport:
      'I tre monumentali complessi abbaziali si visitano a piedi tra chiostri, basiliche e sale barocche; l’automobile permette di collegare agevolmente Lubiąż, Trzebnica, Henryków e Krzeszów in un itinerario tematico di 1–2 giorni.',
    neighborhoods:
      'Complesso monumentale di Lubiąż sopra l’ansa dell’Oder; cittadella conventuale barocca di Krzeszów vicino a Kamienna Góra; borgo monastico di Henryków e santuario ducale di Trzebnica.',
    gastronomy:
      'Prodotti monastici e miele locale, pane tradizionale di segale e locande rurali attorno a Krzeszów e alle colline di Trzebnica (nota anche per i meleti e piccoli vigneti).',
    cityCardOrTips:
      'A Lubiąż l’accesso interno alla grandiosa Sala dei Principi e al refettorio avviene con visita guidata o orari dedicati di apertura del monumento; verificare gli orari aggiornati di ciascuna abbazia prima di partire.'
  },
  'monti-sowie-sobota': {
    gettingThere:
      'Treni diretti da Breslavia verso Sobótka (ai piedi dello Ślęża, ~40 min), Szczawno-Zdrój/Wałbrzych e Głuszyca; bus e auto servono agilmente i passi dei Monti Sowie, Walim e il Castello di Grodno a Zagórze Śląskie.',
    localTransport:
      'I sentieri verso la vetta del Monte Ślęża partono direttamente dal valico Przełęcz pod Wieżycą o da Sobótka; nei Monti Sowie sentieri forestali collegano Wielka Sowa, i complessi Riese di Walim/Osówka e le dighe di Bystrzyckie.',
    neighborhoods:
      'Massiccio di Sobótka / Ślęża, i borghi industriali/sotterranei di Walim, Głuszyca e Zagórze Śląskie, oltre alla storica Chełmsko Śląskie ai margini sud-occidentali.',
    gastronomy:
      'Birra artigianale slesiana a Sobótka, locande montane ai passi dei Monti Sowie (Przełęcz Jugowska, Przełęcz Sokola) e piatti caldi rustici dopo le escursioni.',
    cityCardOrTips:
      'Per le gallerie sotterranee naziste del Progetto Riese (Sztolnie Walimskie e Podziemne Miasto Osówka) prenotare il tour guidato e indossare una felpa pesante (6–8 °C tutto l’anno e alta umidità).'
  },
  'zgorzelec-lusazia': {
    gettingThere:
      'Treni regionali diretti da Breslavia e Jelenia Góra fino a Zgorzelec/Görlitz e Świeradów-Zdrój (linea ferroviaria riattivata fino alla stazione termale nei Monti Iser); comodo raccordo sull’autostrada A4 per Czocha e Grodziec.',
    localTransport:
      'Tra Zgorzelec e la meravigliosa città storica tedesca di Görlitz si passa liberamente a piedi sul Ponte della Città Vecchia sulla Neisse; per i castelli di Czocha e Grodziec e le rocce delle Rudawy Janowickie conviene l’auto.',
    neighborhoods:
      'Lungofiume della Neisse (Przedmieście Nyskie) a Zgorzelec di fronte al centro gotico-rinascimentale di Görlitz; i borghi di Mysłakowice/Łomnica/Wojanów; i contrafforti termali di Świeradów-Zdrój.',
    gastronomy:
      'Cucina della Bassa Slesia e della Lusazia ai confini boemo-tedeschi, ristoranti storici nei palazzi della Valle di Jelenia Góra e pasticcerie tradizionali sul lato di Görlitz.',
    cityCardOrTips:
      'Portare sempre la carta d’identità o il passaporto attraversando a piedi il ponte da Zgorzelec a Görlitz; ai piedi del Castello di Czocha sul lago di Leśna verificare in anticipo gli orari di visita delle sale interne.'
  }
};

export const ALL_CITY_PRACTICAL: Record<string, CityPracticalInfo> = {
  ...MAJOR_CITY_PRACTICAL,
  ...EXTRA_CITY_PRACTICAL,
};

