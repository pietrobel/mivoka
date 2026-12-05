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
