import { Place } from '../types/guide';

export const PLACES_EAST_CENTER: Place[] = [
  // ============================================================================
  // VARSAVIA & MASOVIA
  // ============================================================================
  {
    id: 'waw-stare-miasto',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Città Vecchia di Varsavia (Stare Miasto) e Piazza del Mercato',
    namePl: 'Stare Miasto i Rynek Starego Miasta w Warszawie',
    zone: 'Città Vecchia e Castello Reale',
    type: 'piazza',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Centro storico di Varsavia',
      year: 1980,
      criterion: 'Criterio (ii)(vi) — esempio unico al mondo di ricostruzione pressoché totale di un tessuto storico dal XIII al XX secolo.',
    },
    lat: 52.2497,
    lon: 21.0122,
    imageKey: 'warsaw-old-town',
    imageCaption: 'La Piazza del Castello Reale e l’accesso alla Città Vecchia di Varsavia ricostruita dopo il 1945.',
    galleryNotes: [
      { title: 'Rynek Starego Miasta e Sirenetta di Varsavia', detail: 'Le quattro cortine policrome dei palazzi patrizi attorno alla statua bronzea di Syrenka.' },
      { title: 'Barbacane e Mura di Cinta', detail: 'Fortificazioni in mattoni cinquecentesche restaurate tra la Città Vecchia e la Città Nuova.' }
    ],
    description: {
      presentation:
        'Iscritta dall’UNESCO come riconoscimento a un’impresa civica senza precedenti nella storia dell’urbanistica, la Città Vecchia di Varsavia restituisce con straordinaria fedeltà l’aspetto sette-ottocentesco dell’antico nucleo medievale dopo che l’85% dei suoi edifici fu ridotto in macerie dalle truppe tedesche nel 1944.',
      historicalContext:
        'Fondata intorno al 1300 dai Duchi di Masovia, la città vecchia visse un periodo di splendore tra Cinque e Settecento. Dopo il fallimento dell’Insurrezione di Varsavia dell’agosto-ottobre 1944, squadre speciali naziste fecero brillare sistematicamente case, chiese e palazzi. Subito dopo la liberazione, gli architetti polacchi — guidati da Jan Zachwatowicz — usarono le planimetrie prebelliche salvate dal Politecnico e le vedute settecentesche dipinte da Bernardo Bellotto (detto il Canaletto) per ricostruire ogni facciata con mattoni recuperati dalle rovine.',
      artAndArchitecture:
        'Cuore dell’insieme è il Rynek Starego Miasta, rettangolo armonioso circondato da strette facciate barocche, rinascimentali e tardogotiche riccamente decorate di sgraffiti, stucchi e ferri battuti, con al centro la celebre statua bronzea della Sirenetta armata di spada e scudo (Syrenka, simbolo della capitale). Poco più a nord si ergono il Barbacane semicircolare in mattoni rossi e le doppie mura medievali che aprono il cammino verso la Città Nuova (Nowe Miasto).',
      visitExperience:
        'Lungo il lato settentrionale della piazza il Museo di Varsavia occupa undici storiche case borghesi comunicanti ("Le Cose di Varsavia"), offrendo anche dai piani superiori viste suggestive sui tetti rossi. Da non perdere la Cattedrale gotica ricostruita di San Giovanni Battista lungo Ulica Świętojańska e il passaggio panoramico lungo la collina della Gnojna Góra verso i nuovi viali sulla Vistola.'
    },
    practical: {
      recommendedTime: '2–3 ore',
      locationAndAccess: 'Plac Zamkowy e Rynek Starego Miasta, all’estremità settentrionale della Strada Reale.',
      publicTransport: 'Fermate tram Stare Miasto (nel tunnel W-Z con scala mobile d’accesso) o fermata metro Ratusz Arsenał + 12 minuti a piedi.',
      openingHoursNote: 'Quartiere pedonale sempre accessibile; il Museo di Varsavia chiude di norma il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Passeggiata urbana gratuita; biglietto d’ingresso per il Museo di Varsavia (spesso gratuito il giovedì). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeumwarszawy.pl',
      accessibility: 'Le vie principali hanno lastricato storico; dal sottopasso tranviario un ascensore consente l’accesso agevole verso Plac Zamkowy.',
      tips: 'Proseguire oltre il Barbacane nella più tranquilla Città Nuova (Ulica Freta) fino al Museo di Maria Skłodowska-Curie, nato nella sua casa natale.'
    },
    nearbyPlaceIds: ['waw-castello-reale', 'waw-polin', 'waw-lazienki']
  },
  {
    id: 'waw-castello-reale',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Castello Reale di Varsavia (Zamek Królewski)',
    namePl: 'Zamek Królewski w Warszawie',
    zone: 'Città Vecchia e Castello Reale',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico'],
    unesco: {
      officialName: 'Centro storico di Varsavia',
      year: 1980,
      criterion: 'Elemento cardine della ricostruzione del Centro Storico di Varsavia UNESCO.',
    },
    lat: 52.2478,
    lon: 21.0153,
    description: {
      presentation:
        'Affacciato sulla grande Piazza del Castello davanti alla Colonna di Sigismondo III, il Castello Reale fu per oltre due secoli la residenza dei sovrani della Confederazione polacco-lituana, sede del Parlamento (Sejm) e luogo di promulgazione della Costituzione del 3 maggio 1791.',
      historicalContext:
        'Sorto nel XIV secolo come roccaforte dei Duchi di Masovia, fu ampliato in un grande palazzo pentagonale barocco da re Sigismondo III Vasa attorno al 1600 dopo il trasferimento della corte da Cracovia, e sontuosamente ridecorato negli interni nel Settecento sotto l’ultimo re Stanislao Augusto Poniatowski. Minato e raso al suolo dai tedeschi nel 1944 (quando i curatori museali riuscirono tuttavia a mettere in salvo migliaia di frammenti decorativi e tele), il Castello fu ricostruito tra il 1971 e il 1984 interamente tramite donazioni popolari dei polacchi in patria e all’estero.',
      artAndArchitecture:
        'L’esterno in intonaco rosso-terracotta con la Torre dell’Orologio domina Plac Zamkowy. All’interno gli Appartamenti Reali e di Rappresentanza ricostruiscono con fedeltà filologica gli ambienti neoclassici di Dominik Merlini e Marcello Bacciarelli: spiccano la Sala Grande (Sala da Ballo), la Sala del Trono, la Sala dei Cavalieri e soprattutto la Sala del Canaletto, dove sono esposti gli autentici dipinti settecenteschi di Bernardo Bellotto che resero possibile la ricostruzione di Varsavia.',
      visitExperience:
        'Il percorso museale include anche la celebre Galleria Lanckoroński con due autentici capolavori di Rembrandt ("La studiosa" e "Il padre della sposa ebrea") e la visita alle terrazze dei ricostruiti Giardini Reali digradanti verso la Vistola.'
    },
    practical: {
      recommendedTime: '2 ore',
      locationAndAccess: 'Plac Zamkowy 4, ingresso all’angolo nord di Krakowskie Przedmieście.',
      publicTransport: 'Fermata tram Stare Miasto o bus lungo Krakowskie Przedmieście.',
      openingHoursNote: 'Aperto di norma da martedì a domenica (chiuso lunedì). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso per il percorso reale (con giornata gratuita settimanale di norma il mercoledì, soggetta a disponibilità dei tagliandi); giardini inferiori gratuiti. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.zamek-krolewski.pl',
      accessibility: 'Il complesso dispone di ascensori, rampe e servizi accessibili per tutti i principali itinerari interni.',
      tips: 'Entrare nella Sala dei Senatori per vedere il luogo esatto in cui nel 1791 fu adottata la prima Costituzione scritta moderna d’Europa.'
    },
    nearbyPlaceIds: ['waw-stare-miasto', 'waw-lazienki', 'waw-polin']
  },
  {
    id: 'waw-lazienki',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Parco Reale Łazienki (Bagni Reali) e Palazzo sull’Acqua',
    namePl: 'Łazienki Królewskie i Pałac na Wyspie',
    zone: 'Strada Reale, Łazienki e Wilanów',
    type: 'parco-paesaggistico',
    stars: 2,
    categories: ['ambientale', 'artistico', 'storico'],
    lat: 52.2150,
    lon: 21.0355,
    description: {
      presentation:
        'Il più vasto e raffinato parco storico di Varsavia (76 ettari lungo l’antica scarpata della Vistola), creato nella seconda metà del Settecento dall’ultimo re polacco Stanislao Augusto Poniatowski come residenza estiva illuminista immersa tra specchi d’acqua, giardini all’inglese e padiglioni classici.',
      historicalContext:
        'Nato sul sito di un padiglione seicentesco per i bagni (da cui il nome "Łazienki") progettato da Tylman van Gameren, il complesso fu trasformato tra il 1764 e il 1795 dagli architetti Domenico Merlini e Jan Chrystian Kamsetzer in un giardino filosofico e artistico. Miracolosamente sopravvissuto alla distruzione totale della città nel 1944 (pur con il grave incendio del Palazzo sull’Acqua poi restaurato), rappresenta l’anima settecentesca più autentica della capitale.',
      artAndArchitecture:
        'Su un’isola artificiale collegata da due portici ad arcate si specchia il gioiello neoclassico del Palazzo sull’Acqua (Pałac na Wyspie), decorato all’interno da marmi, tele di Marcello Bacciarelli e sculture classiche. Poco lontano si incontrano l’Anfiteatro sull’acqua ispirato alle rovine di Ercolano e Baia, l’Antica Orangeria con il raro teatro ligneo di corte settecentesco tuttora intatto, il Palazzo Myślewicki e il celebre Monumento liberty a Fryderyk Chopin.',
      visitExperience:
        'La passeggiata tra i viali abitati da scoiattoli rossi e pavoni è gratuita e rilassante in ogni stagione. Ogni domenica da maggio a settembre, alle ore 12:00 e alle 16:00, sotto il salice di bronzo del Monumento a Chopin si tengono concerti pianistici gratuiti all’aperto seguiti da centinaia di cittadini e viaggiatori seduti sui prati.'
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Aleje Ujazdowskie / Ulica Agrykola 1, lungo la Strada Reale a sud del centro.',
      publicTransport: 'Numerose linee autobus (es. 116, 166, 180, 503) da Krakowskie Przedmieście e centro.',
      openingHoursNote: 'Il parco è aperto tutti i giorni dall’alba fino al crepuscolo; i padiglioni museali (Palazzo sull’Acqua, Orangeria, Museo della Caccia) chiudono solitamente il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso ai giardini è sempre gratuito; i padiglioni storici prevedono biglietto unico cumulativo o gratuito il venerdì secondo regolamento vigente. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.lazienki-krolewskie.pl',
      accessibility: 'Ampia rete di viali pianeggianti compatti (con discesa dolce dalla scarpata occidentale); i padiglioni principali hanno accessibilità al piano terra.',
      tips: 'Visitare il teatro reale settecentesco dell’Antica Orangeria, rarissimo esempio europeo sopravvissuto con decorazioni originali in legno.'
    },
    nearbyPlaceIds: ['waw-wilanow', 'waw-castello-reale', 'waw-stare-miasto']
  },
  {
    id: 'waw-wilanow',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Palazzo Reale di Wilanów e Giardino Barocco',
    namePl: 'Pałac Króla Jana III w Wilanowie',
    zone: 'Strada Reale, Łazienki e Wilanów',
    type: 'castello',
    stars: 2,
    categories: ['artistico', 'storico', 'ambientale'],
    lat: 52.1652,
    lon: 21.0905,
    description: {
      presentation:
        'All’estremità meridionale della Strada Reale di Varsavia, il Palazzo di Wilanów è uno dei massimi monumenti del barocco polacco: concepito come villa suburbana all’italiana per re Giovanni III Sobieski, eroe della liberazione di Vienna del 1683, conservò intatte le proprie strutture durante la Seconda guerra mondiale.',
      historicalContext:
        'Acquistata la tenuta nel 1677, Giovanni III Sobieski affidò l’ampliamento della residenza estiva all’architetto Augustyn Wincenty Locci, trasformandola progressivamente da modesta dimora gentilizia a un fastoso palazzo barocco volto a celebrare la gloria della Repubblica Nobiliare. Nel 1805 il proprietario Stanisław Kostka Potocki aprì qui uno dei primissimi musei pubblici della Polonia.',
      artAndArchitecture:
        'La facciata gialla e bianca riccamente decorata da stucchi, rilievi mitologici, busti romani e meridiane fonde i modelli della villa barocca romana con le tradizioni residenziali polacche a padiglioni d’angolo (alkierze). All’interno si susseguono gli appartamenti reali di Giovanni III e della regina Maria Kazimiera ("Marysieńka") con soffitti affrescati da Jerzy Eleuter Szymonowicz-Siemiginowski, la Galleria dei Ritratti Polacchi e le sale neogotiche ottocentesche dei Potocki.',
      visitExperience:
        'Dietro il palazzo un elegante giardino barocco geometrico su due livelli digrada verso un laghetto naturale e un grande parco paesaggistico all’inglese. Nei mesi autunnali e invernali i giardini ospitano il celebre "Giardino Reale della Luce" serale.'
    },
    practical: {
      recommendedTime: '2–2,5 ore',
      locationAndAccess: 'Ulica Stanisława Kostki Potockiego 10/16, quartiere Wilanów (circa 10 km a sud del centro).',
      publicTransport: 'Autobus diretti da Krakowskie Przedmieście e dal centro (es. linee 116, 180, 519) fino al capolinea Wilanów.',
      openingHoursNote: 'Parco aperto tutto l’anno (orari variabili per stagione); il Palazzo chiude di solito il martedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietti distinti per il Parco e per gli interni del Palazzo (spesso giorno settimanale gratuito il giovedì su prenotazione limitata). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.wilanow-palac.pl',
      accessibility: 'Il giardino superiore e il piano terreno del palazzo sono accessibili; le terrazze inferiori hanno rampe laterali.',
      tips: 'Prenotare la fascia oraria di ingresso al Palazzo per evitare attese nei fine settimana.'
    },
    nearbyPlaceIds: ['waw-lazienki', 'waw-castello-reale']
  },
  {
    id: 'waw-polin',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Museo POLIN di Storia degli Ebrei Polacchi',
    namePl: 'Muzeum Historii Żydów Polskich POLIN',
    zone: 'Muranów e Wola: Storia e Memoria',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 52.2494,
    lon: 20.9931,
    description: {
      presentation:
        'Sorto nel cuore dell’antico quartiere di Muranów — area del Ghetto di Varsavia — di fronte al Monumento agli Eroi del Ghetto, il Museo POLIN narra in modo approfondito e immersivo non soltanto la tragedia della Shoah, ma soprattutto mille anni di vita, cultura, lingua e convivenza degli ebrei nelle terre polacche.',
      historicalContext:
        'Il nome "Polin" in ebraico significa sia "Polonia" sia, secondo una celebre leggenda medievale, "qui riposa" ("Po-lin"), a evocare il rifugio trovato in Polonia dalle comunità ebraiche espulse dall’Europa occidentale nel Medioevo. Prima del 1939 la Polonia ospitava la maggiore comunità ebraica d’Europa (circa 3,3 milioni di persone), distrutta quasi interamente durante l’occupazione nazista.',
      artAndArchitecture:
        'Progettato dall’architetto finlandese Rainer Mahlamäki, l’edificio di vetro e rame traslucido si caratterizza all’esterno per il profilo austero e all’interno per l’impressionante atrio principale solcato da una gigantesca fenditura curvilinea alta quanto l’edificio intero, simbolo della traversata e della frattura storica. Le otto gallerie della mostra permanente — tra cui la spettacolare ricostruzione in scala reale della volta lignea dipinta della sinagoga settecentesca di Gwoździec — ricostruiscono ogni secolo dal Medioevo alla contemporaneità.',
      visitExperience:
        'Dedicare almeno due ore e mezza alla sola esposizione principale con l’audioguida multilingue (disponibile anche in italiano), completando la visita all’esterno lungo la Passeggiata della Memoria tra il Monumento agli Eroi del Ghetto di Nathan Rapoport, il cippo di Umschlagplatz (luogo delle deportazioni verso Treblinka) e il vicinissimo Museo dell’Insurrezione o il Cimitero Ebraico storico di Ulica Okopowa.'
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Ulica Mordechaja Anielewicza 6, Muranów.',
      publicTransport: 'Fermate tram Muranów o Stawki, oppure 10 minuti a piedi dalla stazione metro Ratusz Arsenał.',
      openingHoursNote: 'Aperto tutti i giorni tranne il martedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso con fascia oraria (ingresso gratuito di norma il giovedì alle mostre permanenti). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://polin.pl',
      accessibility: 'Edificio interamente accessibile senza barriere architettoniche.',
      tips: 'La sala con il tetto ligneo dipinto della Sinagoga di Gwoździec è un capolavoro ricostruito con tecniche artigianali tradizionali usando esclusivamente strumenti d’epoca.'
    },
    nearbyPlaceIds: ['waw-insurrezione', 'waw-stare-miasto', 'waw-castello-reale']
  },
  {
    id: 'waw-insurrezione',
    cityId: 'varsavia',
    voivodeshipId: 'masovia',
    nameIt: 'Museo dell’Insurrezione di Varsavia',
    namePl: 'Muzeum Powstania Warszawskiego',
    zone: 'Muranów e Wola: Storia e Memoria',
    type: 'museo',
    stars: 2,
    categories: ['storico'],
    lat: 52.2323,
    lon: 20.9808,
    description: {
      presentation:
        'Allestito in un’ex centrale elettrica tranviaria in mattoni rossi del 1904 nel quartiere di Wola, il Museo dell’Insurrezione di Varsavia documenta i 63 drammatici giorni dell’estate 1944, quando l’Armia Krajowa e i cittadini insorsero contro l’occupante nazista prima dell’avanzata sovietica.',
      historicalContext:
        'Scoppiata il 1° agosto 1944 alle ore 17:00 ("Ora W"), l’insurrezione mirava a liberare Varsavia prima dell’arrivo dell’Armata Rossa affinché il governo polacco in esilio potesse ristabilire la sovranità nazionale. Senza aiuti adeguati dal fronte orientale fermo oltre la Vistola, la rivolta si trasformò in una lotta impari costata la vita a oltre 150.000–200.000 civili e combattenti e seguita dalla metodica distruzione della capitale.',
      artAndArchitecture:
        'Inaugurato nel sessantesimo anniversario (2004), il museo fu pioniere della museografia narrativa polacca: attorno a un cuore monumentale in acciaio che attraversa tutti i piani — inciso con le date cronologiche dei 63 giorni e vibrante al suono di un battito cardiaco — si snodano vicoli ricostruiti, fogne percorribili usate dai portaordini, tipografie clandestine, una replica in scala 1:1 del bombardiere alleato Liberator B-24 e centinaia di testimonianze video dei reduci.',
      visitExperience:
        'La visita è intensa e ricchissima di documenti, lettere personali e oggetti autentici: all’esterno, lungo il Parco della Libertà, corre un muro commemorativo di oltre 150 metri su cui sono incisi i nomi di migliaia di caduti.'
    },
    practical: {
      recommendedTime: '2–2,5 ore',
      locationAndAccess: 'Ulica Grzybowska 79, quartiere Wola.',
      publicTransport: 'Fermata metro Rondo Daszyńskiego (linea M2) o tram Muzeum Powstania Warszawskiego.',
      openingHoursNote: 'Aperto tutti i giorni tranne il martedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso (ingresso gratuito di norma la domenica). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.1944.pl',
      accessibility: 'Completamente dotato di ascensori e servizi accessibili.',
      tips: 'Richiedere l’audioguida in italiano all’ingresso per orientarsi tra le numerose sale e gli stralci tematici.'
    },
    nearbyPlaceIds: ['waw-polin', 'waw-stare-miasto']
  },
  {
    id: 'kampinos-parco',
    cityId: 'zelazowa-wola',
    voivodeshipId: 'masovia',
    nameIt: 'Parco Nazionale di Kampinos e Casa Natale di Chopin a Żelazowa Wola',
    namePl: 'Kampinoski Park Narodowy i Dom Urodzenia Fryderyka Chopina',
    zone: 'Natura e Memorie di Chopin',
    type: 'parco-nazionale',
    stars: 1,
    categories: ['ambientale', 'storico', 'artistico'],
    lat: 52.2900,
    lon: 20.6100,
    description: {
      presentation:
        'Subito a nord-ovest di Varsavia si estendono i 385 km² del Parco Nazionale di Kampinos — straordinaria combinazione di antiche dune continentali boscose e valli paludose, Riserva della Biosfera UNESCO — che conducono fino alla tenuta di Żelazowa Wola dove nel 1810 nacque Fryderyk Chopin.',
      historicalContext:
        'Le foreste sabbiose dell’antica valle preistorica della Vistola offrirono rifugio ai ribelli polacchi del 1863 e ai reparti partigiani durante la Seconda guerra mondiale (il cimitero di Palmiry nei boschi ricorda gli intellettuali polacchi fucilati tra il 1939 e il 1941). Nel 1959 fu istituito il Parco Nazionale, diventando un polmone vitale per la capitale e habitat reintrodotto di alci, linci e castori. A breve distanza occidentale, la piccola dépendance della tenuta degli Skarbek a Żelazowa Wola accolse i primi mesi di vita del giovane Chopin.',
      artAndArchitecture:
        'A Kampinos si alternano lunghe dorsali sabbiose paraboliche (le dune interne boscose tra le meglio conservate d’Europa) coperte di pinete e querce e fasce basse di ontaneti e prati umidi. A Żelazowa Wola la casa bianca dal portico neoclassico è immersa in un raffinato parco paesaggistico anni Trenta percorso dal fiume Utrata, in cui suonano in filodiffusione e dal vivo le composizioni del maestro.',
      visitExperience:
        'Una giornata ideale combina una camminata sui sentieri in passerella di Kampinos (per esempio nella zona di Granica o Truskaw, con ottime probabilità di avvistare le alci all’alba) con la visita pomeridiana a Żelazowa Wola e i concerti domenicali estivi.'
    },
    practical: {
      recommendedTime: 'Mezza giornata – 1 giornata intera',
      locationAndAccess: 'Kampinos tra Varsavia nord-occidentale e Sochaczew; Casa di Chopin a Żelazowa Wola 47.',
      publicTransport: 'Autobus suburbani da Varsavia verso Izabelin/Truskaw per Kampinos; treni da Warszawa Centralna/Śródmieście fino a Sochaczew + breve autobus per Żelazowa Wola.',
      openingHoursNote: 'I sentieri di Kampinos sono sempre accessibili; il Museo di Żelazowa Wola chiude normalmente il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso ai sentieri di Kampinos è gratuito; biglietto d’ingresso per la Casa e il Parco di Żelazowa Wola. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://kampinoski-pn.gov.pl',
      accessibility: 'Il parco di Żelazowa Wola e i sentieri principali attorno a Granica e Palmiry dispongono di passerelle piane.',
      tips: 'Portare repellente per zecche e zanzare nei boschi umidi di Kampinos tra maggio e settembre.'
    },
    nearbyPlaceIds: ['waw-stare-miasto', 'nieborow-palazzo', 'plock-tumskie']
  },
  {
    id: 'plock-tumskie',
    cityId: 'plock',
    voivodeshipId: 'masovia',
    nameIt: 'Collina di Tumskie, Cattedrale di Płock e Museo della Secessione',
    namePl: 'Wzgórze Tumskie i Katedra w Płocku',
    zone: 'Collina di Tumskie',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'storico', 'artistico'],
    lat: 52.5419,
    lon: 19.6878,
    description: {
      presentation:
        'Sospesa cinquanta metri sopra le acque ampie della Vistola, la Collina di Tumskie a Płock riunisce la millenaria Cattedrale romanico-rinascimentale con le sepolture dei duchi Piast, le torri dell’antico Castello Ducale e un raffinato centro cittadino ricco di architettura Art Nouveau.',
      historicalContext:
        'Tra il 1079 e il 1138, sotto i sovrani Ladislao I Ermanno e Boleslao III Boccatorta, Płock fu la capitale di fatto della Polonia. Nel 1075 vi era stato istituito uno dei più antichi vescovadi del Paese. Nel 1920 la popolazione cittadina difese eroicamente i ponti sulla Vistola durante la guerra polacco-bolscevica.',
      artAndArchitecture:
        'La Cattedrale di Płock (fondata nel XII secolo e riedificata nel Cinquecento da Giovanni Battista di Venezia in forme rinascimentali) custodisce nella Cappella Reale i sarcofagi di Ladislao Ermanno e Boleslao III. Al portale principale sono esposte le copie fedeli delle celebri Porte bronzee di Płock del 1152–1154 (gli originali, eseguiti a Magdeburgo per il vescovo Alessandro di Malonne, finirono nel Medioevo a Velikij Novgorod). Ai piedi della collina, il Museo della Masovia ospita una delle più importanti collezioni polacche di arti decorative Secessione (Liberty).',
      visitExperience:
        'Dalla passeggiata sul crinale tra la Cattedrale e la Torre dei Nobili (Wieża Szlachecka) si gode una veduta grandiosa sulla Vistola non canalizzata; il molo sottostante offre una bella prospettiva dal basso verso l’alta scarpata storica.'
    },
    practical: {
      recommendedTime: '3 ore',
      locationAndAccess: 'Ulica Tumska 3, Płock.',
      publicTransport: 'Autobus interurbani e collegamenti ferroviari (con cambio o diretti) da Varsavia in circa 2 ore.',
      openingHoursNote: 'Collina sempre aperta; Cattedrale visitabile fuori orario Messe; Museo della Masovia chiuso di norma il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Ingresso libero alla Cattedrale; biglietto d’ingresso per il Museo della Masovia e il Museo Diocesano (che conserva tesori romanici e la Bibbia di Płock). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeumplock.eu',
      accessibility: 'La passeggiata sul crinale e la Cattedrale sono piane; salita ripida dal lungofiume alla collina.',
      tips: 'Non trascurare la visita al Museo della Masovia in Ulica Tumska 8, sorprendente per la qualità di mobili, vetri e dipinti del primo Novecento.'
    },
    nearbyPlaceIds: ['torun-citta-medievale', 'kampinos-parco', 'nieborow-palazzo']
  },

  // ============================================================================
  // ŁÓDŹ, PODLACHIA & LUBLINO
  // ============================================================================
  {
    id: 'lodz-manufaktura-piotrkowska',
    cityId: 'lodz',
    voivodeshipId: 'lodz',
    nameIt: 'Manufaktura, Museo d’Arte ms2 e Ulica Piotrkowska a Łódź',
    namePl: 'Manufaktura, ms2 i Ulica Piotrkowska w Łodzi',
    zone: 'Ulica Piotrkowska e Manufaktura',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 51.7805,
    lon: 19.4465,
    description: {
      presentation:
        'In nessun’altra città polacca l’epopea industriale ottocentesca è così leggibile e grandiosa come a Łódź: l’immenso complesso in mattoni rossi dell’ex impero tessile di Izrael Poznański (Manufaktura), il confinante Palazzo eclettico e la lunghissima Ulica Piotrkowska raccontano l’ascesa della "terra promessa" raccontata dal premio Nobel Władysław Reymont.',
      historicalContext:
        'Sviluppata da villaggio agricolo a metropoli tessile a partire dal 1820, Łódź attrasse industriali e operai polacchi, ebrei e tedeschi. Nel 1872 Izrael Poznański avviò lungo Ogrodowa la costruzione di un’intera città nella città dotata di filande, tessiture, centrale elettrica, caserma antincendio, ospedale e case operaie (famuły). Dopo la chiusura delle fabbriche tessili negli anni Novanta, il complesso è stato restaurato trasformandosi dal 2006 in polo culturale, museale e urbano.',
      artAndArchitecture:
        'La piazza centrale di Manufaktura è incorniciata dalle monumentali facciate in mattoni non intonacati con merlature e torrette idrauliche. All’interno dell’antica tessitura ha sede la sede ms2 del Muzeum Sztuki di Łódź — uno dei primi musei d’arte moderna al mondo, nato nel 1931 su iniziativa del gruppo avanguardista "a.r." (Władysław Strzemiński, Katarzyna Kobro, Henryk Stażewski). Accanto, il Palazzo Poznański ospita il Museo della Città di Łódź con sale neobarocche e memoria di Arthur Rubinstein e Julian Tuwim.',
      visitExperience:
        'Dopo Manufaktura si percorre l’asse pedonale di Ulica Piotrkowska (lunga oltre 4 chilometri) ammirando i cortili liberty, i passaggi artistici come il Passaggio di Rosa (Pasaż Róży) interamente rivestito da migliaia di frammenti di specchi da Joanna Rajkowska, fino al distretto ottocentesco ancora intatto di Księży Młyn nella zona meridionale.'
    },
    practical: {
      recommendedTime: '1 giornata intera',
      locationAndAccess: 'Ulica Drewnowska 58 (Manufaktura) e asse nord-sud di Ulica Piotrkowska.',
      publicTransport: 'Treni frequenti da Varsavia a Łódź Fabryczna (1h 15m circa); rete tramviaria cittadina.',
      openingHoursNote: 'Spazi esterni di Manufaktura e Piotrkowska sempre aperti; Muzeum Sztuki ms2 e Museo della Città di norma chiusi il lunedì. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Passeggiata gratuita a Manufaktura e su Piotrkowska; biglietti per Muzeum Sztuki ms2, Museo della Fabbrica e Palazzo Poznański. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://msl.org.pl',
      accessibility: 'Piazza, viali e musei principali sono interamente accessibili.',
      tips: 'Visitare assolutamente anche il complesso tessile intatto di Księży Młyn (Mulino del Prete) con le casette operaie ottocentesche e il Museo della Cinematografia nel palazzo Scheibler.'
    },
    nearbyPlaceIds: ['nieborow-palazzo', 'waw-stare-miasto', 'czestochowa-jasna-gora']
  },
  {
    id: 'nieborow-palazzo',
    cityId: 'lowicz-nieborow',
    voivodeshipId: 'lodz',
    nameIt: 'Palazzo Radziwiłł di Nieborów e Giardino Romantico di Arkadia',
    namePl: 'Pałac w Nieborowie i Ogród Romantyczny w Arkadii',
    zone: 'Palazzo di Nieborów e Arkadia',
    type: 'castello',
    stars: 1,
    categories: ['artistico', 'storico', 'ambientale'],
    lat: 52.0672,
    lon: 20.0725,
    description: {
      presentation:
        'Immerso nella pianura verde tra Łowicz e Varsavia, il Palazzo barocco di Nieborów, progettato alla fine del Seicento da Tylman van Gameren, costituisce insieme al vicino giardino romantico di Arkadia uno dei più raffinati complessi residenziali aristocratici del Paese.',
      historicalContext:
        'Edificato tra il 1690 e il 1696 per il cardinale primate Michał Stefan Radziejowski, il palazzo passò nel 1774 al principe Michał Hieronim Radziwiłł e alla moglie Helena Przeździecka, restando residenza della famiglia fino alla nazionalizzazione del 1945 e divenendo subito sezione del Museo Nazionale di Varsavia.',
      artAndArchitecture:
        'L’edificio barocco sormontato da due torri laterali a cupola bulbosa conserva splendide sale arredate con mobili d’epoca, una biblioteca di oltre diecimila volumi antichi, porcellane e una scala interamente rivestita da circa diecimila piastrelle olandesi di Delft bianche e blu. A pochi chilometri di distanza, Helena Radziwiłłowa fece allestire a partire dal 1778 il parco sentimentale-romantico di Arkadia, punteggiato di padiglioni allegorici (Tempio di Diana, Casa del Sommo Sacerdote, Arco di Pietra, Acquedotto) immersi tra corsi d’acqua e alberi secolari.',
      visitExperience:
        'La visita si articola tra gli appartamenti nobiliari, il giardino formale alla francese alle spalle del palazzo con alberi monumentali di platano e la sosta bucolica ad Arkadia lungo lo stagno.'
    },
    practical: {
      recommendedTime: '3 ore (Palazzo + Giardino di Arkadia)',
      locationAndAccess: 'Aleja Lipowa 35, Nieborów (circa 12 km a est di Łowicz e 80 km a ovest di Varsavia).',
      publicTransport: 'Treni fino a Łowicz Główny o Skierniewice, quindi breve tratto in taxi o autobus regionale; molto comodo in auto.',
      openingHoursNote: 'Aperto quasi tutto l’anno (di norma chiusura settimanale il lunedì o il martedì fuori alta stagione). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietti separati o combinati per il Palazzo, il parco di Nieborów e il giardino di Arkadia. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.nieborow.art.pl',
      accessibility: 'I parchi hanno viali pianeggianti in ghiaia compatta; il primo piano del palazzo presenta scalone storico.',
      tips: 'Se ci si trova in zona durante la festa del Corpus Domini, fare tappa nella vicina Łowicz per assistere alle celebri processioni con i costumi popolari tradizionali a righe vivaci.'
    },
    nearbyPlaceIds: ['lodz-manufaktura-piotrkowska', 'kampinos-parco']
  },
  {
    id: 'bialystok-palazzo-branicki',
    cityId: 'bialystok',
    voivodeshipId: 'podlachia',
    nameIt: 'Palazzo Branicki di Białystok',
    namePl: 'Pałac Branickich w Białymstoku',
    zone: 'Complesso Branicki e Centro',
    type: 'castello',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 53.1306,
    lon: 23.1647,
    description: {
      presentation:
        'Soprannominato fin dal Settecento la "Versailles della Podlachia", il Palazzo Branicki di Białystok è una delle più grandiose residenze tardo-barocche della Polonia, caratterizzato da un ampio cortile d’onore chiuso da cancellate rococò e da giardini geometrici riccamente restaurati.',
      historicalContext:
        'Sorto sulle fondamenta di un castello cinquecentesco della famiglia Wiesiołowski, fu trasformato tra il 1726 e il 1771 dal grande etmano della Corona Jan Klemens Branicki e dai suoi architetti (tra cui Jan Zygmunt Deybel e Jakub Fontana) in una fastosa corte principesca rivale di Varsavia. Incendiato nel 1944, fu ricostruito nel dopoguerra divenendo sede dell’Università di Medicina di Białystok.',
      artAndArchitecture:
        'L’impianto riprende lo schema francese "entre cour et jardin": dall’arco monumentale con la statua dorata del Grifone si accede alla corte d’onore delimitata da due ali porticate laterali verso il corpo centrale a tre piani coronato da sculture allegoriche. Sul lato opposto, una terrazza domina il giardino superiore alla francese con aiuole di bosso, fontane, sculture mitologiche e il padiglione d’angolo affacciato sul parco inferiore all’inglese.',
      visitExperience:
        'Mentre i giardini sono liberamente percorribili tutto l’anno e offrono scorci raffinati sul complesso, l’interno ospita il Museo di Storia della Medicina e della Farmacia ed è visitabile parzialmente con visite guidate prenotate (Aula Magna e scalone principale). Nelle vicinanze merita una sosta anche la Piazza Kościuszki con il Museo Storico cittadino dedicato alla storia multietnica di Białystok e al Centro Ludwik Zamenhof.'
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Jana Kilińskiego 1, nel cuore di Białystok.',
      publicTransport: 'Treni Intercity diretti da Varsavia (circa 1 ora e 30 min–2 ore) fino a Białystok, poi 20 minuti a piedi o autobus urbano.',
      openingHoursNote: 'Giardini e cortile aperti quotidianamente dall’alba alla sera; l’accesso interno alle sale storiche e al Museo della Medicina avviene di norma da martedì a domenica su prenotazione o turni prestabiliti. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Ingresso libero ai giardini e cortili; biglietto d’ingresso per la visita guidata agli interni e al Museo della Medicina. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://umb.edu.pl',
      accessibility: 'Cortili e giardini pianeggianti con viali comodi.',
      tips: 'A 15 km a nord-est, nel cuore dei boschi di Knyszyn, merita una tappa il Monastero Ortodosso e il Museo delle Icone di Supraśl.'
    },
    nearbyPlaceIds: ['tykocin-sinagoga', 'bialowieza-foresta', 'biebrza-parco']
  },
  {
    id: 'tykocin-sinagoga',
    cityId: 'tykocin',
    voivodeshipId: 'podlachia',
    nameIt: 'Grande Sinagoga e Borgo Storico di Tykocin',
    namePl: 'Wielka Synagoga w Tykocinie',
    zone: 'Centro Storico e Quartiere Kaczorowo',
    type: 'monumento',
    stars: 2,
    categories: ['religioso', 'storico', 'artistico'],
    lat: 53.2048,
    lon: 22.7689,
    description: {
      presentation:
        'Nel piccolo centro raccolto di Tykocin sul fiume Narew sorge la Grande Sinagoga del 1642, uno dei templi ebraici barocchi più imponenti, originali e meglio conservati di tutta la Polonia, attorno al quale sopravvive ancora la trama urbana di un antico shtetl della Podlachia.',
      historicalContext:
        'Insediata dal 1522 sotto la protezione dei magnati Gasztołd e poi dei re Jagelloni, la comunità ebraica di Tykocin (Tiktin in yiddish) fu tra le più influenti della Polonia nord-orientale. La Grande Sinagoga fu inaugurata nel 1642 in sostituzione di un precedente edificio in legno. Nell’agosto 1941 l’intera popolazione ebraica cittadina (circa 1.400–2.000 persone) fu rastrellata e fucilata nei boschi vicini di Łopuchowo; l’edificio restaurato negli anni Settanta è oggi una sezione del Museo della Podlachia.',
      artAndArchitecture:
        'Dall’esterno l’edificio si distingue per il massiccio tetto mansardato a doppia falda e per i contrafforti agli angoli. Scendendo i gradini dell’ampia sala di preghiera principale, lo sguardo abbraccia nove campate voltate sostenute al centro da quattro pilastri che incorniciano la splendida bima in muratura (il pulpito centrale), interamente ricoperta da iscrizioni liturgiche e preghiere dipinte in ebraico e aramaico tra motivi floreali, animali simbolici e ornamenti policromi seicenteschi e settecenteschi.',
      visitExperience:
        'L’interno custodisce anche preziosi oggetti rituali in argento, rotoli della Torah, talit e documenti sulla vita quotidiana dello shtetl. Poco oltre si visitano la Piccola Casa Talmudica, le casette in legno con le persiane dipinte lungo il Narew, la piazza barocca di Plac Czarnieckiego e il vicino castello ricostruito sull’altra sponda del fiume.'
    },
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Kozia 2, quartiere Kaczorowo, Tykocin (circa 30 km a ovest di Białystok).',
      publicTransport: 'Autobus regionali da Białystok o comodo spostamento in automobile.',
      openingHoursNote: 'Aperto tutto l’anno (di norma chiuso il lunedì; verificare orari ridotti in inverno). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso per la Grande Sinagoga e l’annessa Casa Talmudica. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://muzeum.bialystok.pl',
      accessibility: 'Il quartiere è pianeggiante; la sala di preghiera della sinagoga è ribassata con alcuni gradini all’entrata secondo tradizione architettonica dell’epoca.',
      tips: 'Nei mesi primaverili ed estivi fare tappa anche nel vicinissimo villaggio di Pentowo ("Villaggio europeo della cicogna"), dove decine di nidi di cicogna bianca sormontano tetti e alberi di una tenuta rurale.'
    },
    nearbyPlaceIds: ['bialystok-palazzo-branicki', 'biebrza-parco', 'bialowieza-foresta']
  },
  {
    id: 'bialowieza-foresta',
    cityId: 'bialowieza',
    voivodeshipId: 'podlachia',
    nameIt: 'Parco Nazionale e Foresta Primordiale di Białowieża',
    namePl: 'Białowieski Park Narodowy — Puszcza Białowieska',
    zone: 'Parco Nazionale e Riserva dei Bisonti',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    unesco: {
      officialName: 'Foresta di Białowieża',
      year: 1979,
      criterion: 'Criterio (ix)(x) — ultima grande foresta primitiva mista di pianura d’Europa e habitat del bisonte europeo.',
      transnational: 'Sito transnazionale condiviso tra Polonia (iscritto nel 1979) e Bielorussia (esteso nel 1992 e 2014).'
    },
    lat: 52.7119,
    lon: 23.8542,
    galleryNotes: [
      { title: 'Riserva Integrale (Rezerwat Ścisły)', detail: 'Area protetta integrale accessibile solo con guida certificata lungo il sentiero tra querce e tigli secolari.' },
      { title: 'Riserva Dimostrativa dei Bisonti', detail: 'Osservazione del bisonte europeo (żubr), del tarpan e della fauna forestale.' }
    ],
    description: {
      presentation:
        'La Foresta di Białowieża è un monumento vivente alla storia naturale del continente europeo: l’unico grande complesso boschivo di pianura a conservare porzioni di foresta primaria mai abbattuta né ripiantata dall’uomo, abitata dalla più numerosa popolazione libera al mondo di bisonte europeo (żubr).',
      historicalContext:
        'Protetta rigorosamente dal XV secolo come riserva di caccia esclusiva dei re polacco-lituani e successivamente degli zar russi (che eressero a Białowieża un vasto palazzo nel 1894, andato distrutto nel 1944), l’area fu istituita in riserva nel 1921 e in Parco Nazionale nel 1932. Quando nel 1919 l’ultimo bisonte europeo selvatico fu abbattuto durante i disordini postbellici, qui iniziò nel 1929 lo storico programma di recupero scientifico partendo da pochi esemplari sopravvissuti negli zoo europei.',
      artAndArchitecture:
        'Nella Riserva Integrale (Rezerwat Ścisły) gli ecosistemi seguono processi naturali millenari senza intervento umano: gigantesche querce peduncolate alte oltre quaranta metri, frassini, tigli e carpini coesistono con migliaia di tronchi caduti ricoperti di muschi, felci e funghi rari che alimentano oltre dodicimila specie animali censite e otto specie europee di picchi.',
      visitExperience:
        'La visita si articola in tre tappe complementari: l’ingresso obbligatoriamente guidato nella Riserva Integrale (circa 3 ore a piedi), la passeggiata libera tra il Parco del Palazzo e il Museo Naturale-Forestale di Białowieża e l’osservazione ravvicinata dei bisonti, dei lupi, delle linci e dei cavallini konik nella Riserva Dimostrativa lungo la strada verso Hajnówka. All’alba, accompagnati da una guida naturalistica nelle radure esterne al parco, è spesso possibile avvistare i bisonti allo stato libero.'
    },
    practical: {
      recommendedTime: '1,5–2 giorni',
      locationAndAccess: 'Park Pałacowy 11, Białowieża (circa 90 km a sud-est di Białystok, al confine orientale).',
      publicTransport: 'Treni da Białystok a Hajnówka, poi autobus regionali fino al villaggio di Białowieża.',
      openingHoursNote: 'Parco del Palazzo e sentieri esterni liberi sempre accessibili; Riserva Integrale visitabile esclusivamente su prenotazione con guida autorizzata; Museo e Riserva Dimostrativa aperti tutto l’anno con giorno di chiusura lunedì (salvo alta stagione). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietto d’ingresso per il Museo Naturale, la Riserva Dimostrativa dei Bisonti e per il permesso/guida nella Riserva Integrale. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://bpn.com.pl',
      accessibility: 'Il Parco del Palazzo e i percorsi della Riserva Dimostrativa sono pianeggianti e ben percorribili; nella Riserva Integrale i sentieri possono risultare fangosi dopo la pioggia.',
      tips: 'Prenotare la guida per la Riserva Integrale con largo anticipo tramite gli uffici turistici locali di Białowieża o il portale del Parco.',
      limitations: 'Lungo il confine orientale con la Bielorussia vigono norme di zona di frontiera: rispettare scrupolosamente la segnaletica e non oltrepassare i sentieri autorizzati.'
    },
    nearbyPlaceIds: ['biebrza-parco', 'bialystok-palazzo-branicki', 'tykocin-sinagoga']
  },
  {
    id: 'biebrza-parco',
    cityId: 'biebrza',
    voivodeshipId: 'podlachia',
    nameIt: 'Parco Nazionale della Biebrza (Valle e Torbiere)',
    namePl: 'Biebrzański Park Narodowy',
    zone: 'Bacino della Biebrza e Passerelle di Osowiec',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    lat: 53.4700,
    lon: 22.6330,
    description: {
      presentation:
        'Con oltre 59.000 ettari lungo l’ultimo grande fiume di pianura non regolamentato d’Europa centrale, il Parco Nazionale della Biebrza è il parco nazionale più vasto della Polonia: un santuario naturale di torbiere basse, meandri fluviali e canneti di importanza ornitologica mondiale.',
      historicalContext:
        'Rimasta sostanzialmente immune dai grandi progetti di drenaggio agricolo dei secoli XIX e XX, la valle della Biebrza conserva ancora le piene primaverili naturali che trasformano la pianura in un mare interno poco profondo lungo decine di chilometri. Nel cuore strategico della stretta di Osowiec sorge la grandiosa fortezza russa tardo-ottocentesca teatro di celebri assedi nel 1914–1915.',
      artAndArchitecture:
        'Il paesaggio orizzontale è segnato da praterie di carici, ontaneti allagati ("ols") e isole sabbiose dette grądy su cui crescono querce e tigli. Il parco ospita la maggiore popolazione polacca di alce europea (oltre 600–700 esemplari), il raro pagliarolo (Acrocephalus paludicola), la gru, il combattente (noto per le parate nuziali primaverili), l’aquila anatraia maggiore e il castoro.',
      visitExperience:
        'Da non perdere le passerelle sospese sulle torbiere attorno a Osowiec-Twierdza (percorso "Kładka" con torri d’osservazione sul bacino), il tratto stradale silenzioso della Carska Droga ("Strada degli Zar") dove all’alba e al tramonto si avvistano frequentemente le alci e il percorso su passerella di Długa Luka presso Gugny.'
    },
    practical: {
      recommendedTime: '1–2 giorni',
      locationAndAccess: 'Sede del Parco a Osowiec-Twierdza 8 (presso Goniądz), circa 50 km a nord-ovest di Białystok.',
      publicTransport: 'Stazione ferroviaria Osowiec sulla linea Białystok–Ełk direttamente accanto al centro visite e alle passerelle del Parco.',
      openingHoursNote: 'Sentieri e passerelle aperti dall’alba al tramonto tutto l’anno (massimo rispetto delle piste in primavera durante la nidificazione). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Carta d’ingresso giornaliera al Parco Nazionale (acquistabile online o presso il centro di Osowiec). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.biebrza.org.pl',
      accessibility: 'Diverse passerelle in legno da Osowiec e lungo la Carska Droga (Długa Luka) sono piane e dotate di parapetti.',
      tips: 'La primavera (aprile-maggio, periodo delle piene e delle migrazioni) e l’inizio dell’autunno (settembre-ottobre) regalano gli spettacoli naturalistici più intensi; d’estate è consigliato un repellente efficace per tafani e zanzare.'
    },
    nearbyPlaceIds: ['tykocin-sinagoga', 'bialystok-palazzo-branicki', 'masuria-grandi-laghi']
  },
  {
    id: 'lublino-castello-trinita',
    cityId: 'lublino',
    voivodeshipId: 'lublino',
    nameIt: 'Castello di Lublino, Cappella della Santissima Trinità e Città Vecchia',
    namePl: 'Zamek Lubelski, Kaplica Trójcy Świętej i Stare Miasto',
    zone: 'Castello Reale e Città Vecchia',
    type: 'castello',
    stars: 2,
    categories: ['storico', 'artistico', 'religioso'],
    lat: 51.2504,
    lon: 22.5725,
    description: {
      presentation:
        'Sul colle settentrionale di Lublino sorge il Castello Reale, che al di là della facciata ottocentesca neogotica custodisce uno dei tesori più singolari d’Europa: la Cappella gotica della Santissima Trinità, interamente rivestita da un ciclo originale di affreschi bizantino-ruteni del 1418 voluti da re Ladislao II Jagellone.',
      historicalContext:
        'Sede nel 1569 della dieta che sancì l’Unione di Lublino tra Polonia e Lituania, il castello fu distrutto durante le guerre seicentesche e ricostruito negli anni 1824–1826 in stile neogotico inglese per fungere da carcere (ruolo tragicamente mantenuto sotto l’occupazione nazista e nei primi anni comunisti fino al 1954). Dal 1957 ospita il Museo Nazionale di Lublino.',
      artAndArchitecture:
        'La Cappella della Santissima Trinità fu edificata nella metà del XIV secolo con volte gotiche sostenute da un solo pilastro ottagonale centrale; nel 1418 il re lituano-polacco Ladislao Jagellone chiamò una bottega di maestri ortodossi guidata da Andrej di Tver/Rutenia per affrescare ogni centimetro di pareti e volte. L’unione dell’architettura gotica cattolica occidentale con lo stile pittorico bizantino-slavo rappresenta un documento straordinario della tolleranza culturale dell’epoca jagellonica. Accanto sorge anche il dongione circolare romanico-gotico del XIII secolo.',
      visitExperience:
        'Dopo la visita alla Cappella e alle collezioni del Museo (tra cui il grande quadro storico "L’Unione di Lublino" di Jan Matejko), si attraversa il ponte verso la Porta Grodzka ("Porta Ebraica" che univa il centro cristiano allo storico quartiere ebraico distrutto nel 1942) entrando nello Stare Miasto intatto attorno alla piazza dominata dal Vecchio Tribunale.'
    },
    practical: {
      recommendedTime: '2,5–3 ore',
      locationAndAccess: 'Ulica Zamkowa 9, all’estremità nord-orientale del centro storico di Lublino.',
      publicTransport: 'Collegamenti ferroviari frequenti da Varsavia a Lublino (circa 1 ora e 50 minuti), poi autobus urbani o 25 minuti a piedi.',
      openingHoursNote: 'Castello e Cappella aperti normalmente da martedì a domenica (chiusi il lunedì; ingresso alla Cappella regolato a piccoli gruppi per conservare il microclima degli affreschi). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Biglietti distinti o combinati per il Museo nel Castello, la Cappella della Santissima Trinità e la Torre del Dongione. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://zamek-lublin.pl',
      accessibility: 'Il percorso museale dispone parzialmente di ascensori; la salita al dongione medievale richiede scale ripide.',
      tips: 'Prenotare in anticipo la fascia oraria di visita alla Cappella della Santissima Trinità, poiché la permanenza è contingentata a turni brevi di circa 15–20 minuti.'
    },
    nearbyPlaceIds: ['lublino-majdanek', 'kazimierz-dolny-borgo', 'zamosc-citta-ideale']
  },
  {
    id: 'lublino-majdanek',
    cityId: 'lublino',
    voivodeshipId: 'lublino',
    nameIt: 'Museo Statale di Majdanek',
    namePl: 'Państwowe Muzeum na Majdanku',
    zone: 'Majdanek',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 51.2219,
    lon: 22.6033,
    description: {
      presentation:
        'Alla periferia sud-orientale di Lublino, l’ex campo di concentramento e di sterminio nazista di Majdanek (KL Lublin) fu istituito nell’autunno 1941 e liberato nel luglio 1944 dall’Armata Rossa, divenendo nell’autunno dello stesso anno il primo museo commemorativo della Seconda guerra mondiale in Europa.',
      historicalContext:
        'Conceputo originariamente da Heinrich Himmler per ospitare prigionieri sovietici e manodopera schiava per i progetti tedeschi ad est, dal 1942 divenne uno dei centri dell’Operazione Reinhardt per lo sterminio degli ebrei polacchi ed europei. Dei circa 130.000 prigionieri di quasi trenta nazionalità transitati nel campo, circa 78.000 persone (tra cui quasi 60.000 ebrei, numerosi polacchi e prigionieri sovietici) vi morirono per stenti, fucilazioni di massa — come l’eccidio del 3 novembre 1943 detto "Erntefest" — e camere a gas.',
      artAndArchitecture:
        'Poiché i tedeschi fuggirono precipitosamente nel luglio 1944, Majdanek conserva gran parte delle strutture originali pressoché intatte: le baracche in legno dei campi prigionieri, le torri di guardia, il doppio recinto di filo spinato, i bagni con le camere a gas e il forno crematorio. All’estremità opposta del vasto campo si ergono il Monumento alla Lotta e al Martirio (1969, scultura di Wiktor Tołkin a forma di grande portale spezzato) e il Mausoleo a cupola contenente le ceneri delle vittime.',
      visitExperience:
        'Il forte impatto emotivo nasce dal contrasto immediato tra la vicinanza dei palazzi moderni della città di Lublino e la vastità spoglia dei campi con le baracche originali. La visita richiede raccoglimento e circa due ore per percorrere l’asse dalla porta monumentale al Mausoleo.'
    },
    practical: {
      recommendedTime: '2–2,5 ore',
      locationAndAccess: 'Droga Męczenników Majdanka 67, circa 4 km a sud-est del centro di Lublino.',
      publicTransport: 'Numerose linee di filobus e autobus dal centro di Lublino (es. filobus 153, 156, 158) fino alla fermata Majdanek — Muzeum.',
      openingHoursNote: 'Aperto tutti i giorni tranne il lunedì (e principali festività nazionali/religiose); l’accesso alle baracche espositive può essere ridotto in inverno. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'L’ingresso al Memoriale e al Museo di Majdanek è completamente gratuito (si paga solo l’eventuale servizio guida o audioguida prenotata). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.majdanek.eu',
      accessibility: 'Terreno vasto ma sostanzialmente pianeggiante con strade asfaltate e tratti in ghiaia.',
      tips: 'Verificare in anticipo l’orario di apertura delle singole baracche museali e portare abbigliamento adatto al vento trattandosi di uno spazio completamente aperto.'
    },
    nearbyPlaceIds: ['lublino-castello-trinita', 'zamosc-citta-ideale']
  },
  {
    id: 'zamosc-citta-ideale',
    cityId: 'zamosc',
    voivodeshipId: 'lublino',
    nameIt: 'Città Ideale Rinascimentale di Zamość',
    namePl: 'Stare Miasto w Zamościu',
    zone: 'Città Ideale Rinascimentale UNESCO',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Città vecchia di Zamość',
      year: 1992,
      criterion: 'Criterio (iv) — esempio integro e coerente di città ideale rinascimentale secondo i trattati italiani.',
    },
    lat: 50.7171,
    lon: 23.2525,
    galleryNotes: [
      { title: 'Rynek Wielki e Municipio', detail: 'Piazza quadrata porticata con scenografica scala a doppia rampa barocca e torre dell’orologio.' },
      { title: 'Case Armene', detail: 'Schiera di case mercantili seicentesche con rilievi policromi orientaleggianti e attici manieristi.' }
    ],
    description: {
      presentation:
        'Fondata ex novo nel 1580 dal grande cancelliere della Corona Jan Zamoyski e progettata interamente dall’architetto padovano Bernardo Morando, Zamość rappresenta una delle realizzazioni urbanistiche più pure del Rinascimento italiano nell’Europa centro-orientale.',
      historicalContext:
        'Zamoyski volle creare nel cuore dei suoi latifondi una città-fortezza commerciale, residenziale e universitaria ispirata ai trattati rinascimentali di Pietro Cataneo e Andrea Palladio, aprendola tramite privilegi di tolleranza religiosa a mercanti polacchi, armeni, ebrei sefarditi, greci, scozzesi e italiani. L’impianto pentagonale fortificato resistette sia ai cosacchi di Chmel’nyc’kyj sia all’assedio svedese del 1656.',
      artAndArchitecture:
        'Il disegno urbano applica una precisa metafora antropomorfa: il Palazzo Zamoyski a ovest rappresenta la "testa", la lunga arteria est-ovest di Ulica Grodzka la "spina dorsale", le tre piazze — il monumentale Rynek Wielki di 100x100 metri al centro affiancato dal Rynek Solny e dal Rynek Wodny — i "polmoni", mentre la Collegiata (oggi Cattedrale, capolavoro tardo-cinquecentesco di Morando) e l’Accademia incarnano lo spirito della città. Sulla piazza spiccano l’imponente Municipio con la scala barocca a ventaglio aggiunto nel Settecento e le splendide Case Armene dai ricchi rilievi in stucco policromo.',
      visitExperience:
        'La visita consente di apprezzare il senso di proporzione geometrica della piazza porticata, visitare la Cattedrale con i suoi tre navate classiche e la splendida Sinagoga rinascimentale del 1610–1620 (anch’essa affrescata a stucchi), prima di passeggiare lungo i bastioni settecenteschi restaurati e la Rotonda commemorativa della Seconda guerra mondiale appena fuori le mura.'
    },
    practical: {
      recommendedTime: '3–4 ore (o 1 giornata intera includendo il Roztocze)',
      locationAndAccess: 'Centro storico di Zamość, circa 90 km a sud-est di Lublino.',
      publicTransport: 'Collegamenti autobus frequenti da Lublino e Rzeszów; linea ferroviaria regionale da Lublino/Rejowiec.',
      openingHoursNote: 'Il centro storico e i bastioni esterni sono sempre accessibili; Cattedrale, Sinagoga e Museo di Zamość (nelle Case Armene) seguono orari diurni con chiusura settimanale variabile (spesso lunedì). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Passeggiata urbana gratuita; biglietti d’ingresso per il Museo di Zamość, la Sinagoga e i bastioni del Museo delle Fortificazioni. Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://zci.zamosc.pl',
      accessibility: 'Piazze e vie centrali pianeggianti in pietra regolare.',
      tips: 'A meno di 30 minuti d’auto a sud-ovest di Zamość si apre il Parco Nazionale del Roztocze (Zwierzyniec), perfetto per abbinare architettura rinascimentale e passeggiate nelle faggete.'
    },
    nearbyPlaceIds: ['lublino-castello-trinita', 'lancut-castello', 'lublino-majdanek']
  },
  {
    id: 'kazimierz-dolny-borgo',
    cityId: 'kazimierz-dolny',
    voivodeshipId: 'lublino',
    nameIt: 'Kazimierz Dolny: Piazza del Pozzo, Granai e Gole di Loess',
    namePl: 'Kazimierz Dolny — Rynek, Spichlerze i Wąwóz Korzeniowy Dół',
    zone: 'Rynek, Granai e Gole di Loess',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico', 'ambientale'],
    lat: 51.3183,
    lon: 21.9553,
    description: {
      presentation:
        'Adagiato in una stretta conca boscosa sulla riva destra della Vistola, Kazimierz Dolny è il borgo rinascimentale più celebre e fotografato della Polonia centrale, amato da pittori e poeti per l’armonia tra le facciate manieriste in pietra calcarea bianca, gli antichi granai fluviali e i suggestivi burroni di loess.',
      historicalContext:
        'Sviluppata nel Trecento da re Casimiro il Grande a guardia del guado fluviale, tra il XVI e la metà del XVII secolo la cittadina divenne uno dei porti granari più ricchi lungo la Vistola. Dopo il declino seguito alle guerre svedesi, fu riscoperta alla fine dell’Ottocento da pittori dell’Accademia di Varsavia e da artisti ebrei e polacchi che vi crearono una colonia estiva tuttora vitale.',
      artAndArchitecture:
        'Sul raccolto Rynek dominato dal pozzo ligneo coperto e dalla massa gotico-rinascimentale della Chiesa Parrocchiale (con intatto organo seicentesco in legno di larice), si affacciano le celebri case gemelle Przybyła (1615) — capolavori del "Rinascimento di Lublino" con facciate interamente ricoperte di rilievi in calcare tenero (San Nicola e San Cristoforo) coronate da attici ricamati. Lungo il fiume sopravvivono antichi granai manieristi in pietra e legno. Sopra l’abitato vegliano le rovine del castello e della torre circolare di guardia.',
      visitExperience:
        'Dopo la salita alla Collina delle Tre Croci (Góra Trzech Krzyży) per abbracciare dall’alto i tetti di scandole e il corso largo e sabbioso della Vistola, vale la pena inoltrarsi a piedi nei dintorni fino al Wąwóz Korzeniowy Dół: una spettacolare gola incisa nel terreno di loess dove radici nodose di alberi secolari affiorano come sculture dalle pareti terrose verticali.'
    },
    practical: {
      recommendedTime: '1 giornata intera',
      locationAndAccess: 'Centro pedonale di Kazimierz Dolny sulla Vistola, 15 km a sud-ovest di Puławy e 50 km da Lublino.',
      publicTransport: 'Autobus diretti frequenti da Lublino e da Puławy (stazione ferroviaria Puławy Miasto collegata con Varsavia e Lublino).',
      openingHoursNote: 'Il borgo e le gole di loess sono accessibili tutto l’anno; Castello, Torre e Museo della Vistola seguono orari diurni (chiusura settimanale lunedì in bassa stagione). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      ticketsNote: 'Accesso libero al centro; modesto biglietto per il belvedere di Góra Trzech Krzyży, le rovine del Castello e il Wąwóz Korzeniowy Dół (in stagione). Informazioni soggette a variazioni: verificare sul sito ufficiale prima della visita.',
      officialSite: 'https://www.kazimierzdolny.pl',
      accessibility: 'Il Rynek è pianeggiante ma acciottolato; la salita al castello e alle Tre Croci è ripida e i fondi delle gole di loess sono naturali e irregolari.',
      tips: 'Provare il tradizionale gallo di pasta dolce lievitata (kogut kazimierski), emblema gastronomico locale legato a una leggenda popolare, e visitare la cittadina preferibilmente nei giorni feriali lontano dall’affollamento domenicale.'
    },
    nearbyPlaceIds: ['lublino-castello-trinita', 'sandomierz-centro', 'krzemionki-miniere']
  }
];
