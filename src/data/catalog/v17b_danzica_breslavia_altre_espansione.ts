import { Place } from '../../types/guide';

export const PLACES_V17B: Place[] = [
  // ============================================================================
  // ESPANSIONE DANZICA (7 LUOGHI) — MEMLING, ŻURAW, OLIWA, WESTERPLATTE, AMBRA
  // ============================================================================
  {
    id: 'gdn-museo-nazionale-memling',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Danzica: Museo Nazionale (Giudizio Universale di Memling)',
    namePl: 'Muzeum Narodowe w Gdańsku — Oddział Sztuki Dawnej',
    zone: 'Città Principale (Główne Miasto) e Borgo Vecchio',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 54.3458,
    lon: 18.6476,
    description: {
      presentation:
        'Ospitato nell’antico Convento tardogotico francescano della Santissima Trinità ai margini meridionali della Città Vecchia, il Dipartimento d’Arte Antica del Museo Nazionale di Danzica custodisce uno dei capolavori supremi della pittura fiamminga mondiale: il grandioso trittico del «Giudizio Universale» (Sąd Ostateczny) dipinto da Hans Memling tra il 1467 e il 1471. Ordinato originariamente a Bruges dal banchiere fiorentino Angelo Tani — agente del Banco dei Medici — e diretto via mare verso l’Italia per ornare una cappella presso Fiesole, il polittico fu catturato in mare nel 1473 dal celebre corsaro danzichese Paul Beneke sulla caracca anseatica «Pietro di Danzica» e donato alla Basilica di Santa Maria di Danzica. Accanto a questa tela magnetica, che mostra al centro l’Arcangelo Michele nella sua armatura specchiante mentre pesa le anime nude su piatti d’oro, il museo espone nelle sale conventuali e nel refettorio voltato a stella un’eccezionale raccolta di oreficeria argentea e d’ambra danzichese, sculture gotiche baltiche, ceramiche olandesi di Delft e dipinti nordici tra Quattrocento e Ottocento.',
      historicalContext:
        'Fondato nel 1872 come Stadtmuseum negli spazi dell’antico convento francescano (fondato nel 1419 e poi trasformato in Ginnasio Accademico durante la Riforma), l’edificio conserva intatto l’impianto gotico claustrale con chiostri voltati e l’adiacente chiesa della Santissima Trinità. Il trittico di Memling subì avventurosi spostamenti: requisito da Napoleone per il Louvre nel 1807, tornò a Danzica nel 1816; nascosto in Germania nel 1945 e portato all’Ermitage di Leningrado dall’Armata Rossa, rientrò definitivamente in Polonia nel 1956.',
      artAndArchitecture:
        'Convento tardogotico in mattoni cotti del XV–XVI secolo attorno a un raccolto chiostro quadrangolare, adattato a pinacoteca storica e galleria di arti decorative della Pomerania.',
      visitExperience:
        'L’osservazione ravvicinata delle tre grandi tavole di Memling (retro compreso con i ritratti di Angelo Tani e Caterina Tanagli) regala da sola uno dei vertici artistici di tutto il viaggio sul Baltico.'
    },
    highlights: [
      {
        title: 'Trittico del «Giudizio Universale» di Hans Memling (1467–1471)',
        detail:
          'Nella tavola centrale Cristo giudice siede sull’arcobaleno mentre San Michele pesa le anime vestito di una corazza lucente in cui si riflette l’intera scena; sullo sportello sinistro San Pietro accoglie i beati alla porta di cristallo del Paradiso mentre a destra i dannati precipitano tra le fiamme.'
      },
      {
        title: 'Scultura Gotica Danzichese e Oreficeria Hanseatica',
        detail:
          'Le volte del refettorio monastico custodiscono Madonne gotiche in pietra e legno policromo provenienti dalle chiese pomerane e raffinate brocche, piatti e boccali d’argento dorato degli orafi di Danzica del XVI e XVII secolo.'
      },
      {
        title: 'Pittura Olandese e Fiamminga e Sala della Moda Storica',
        detail:
          'Accanto a tele di Anton Möller («Il Tributo della Moneta»), Pieter Brueghel il Giovane e Jan van Goyen, una sezione presenta tessuti liturgici medievali e abiti patrizi borghesi.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore',
      locationAndAccess: 'Ulica Toruńska 1 (quartiere Stare Przedmieście), cinque minuti a piedi a sud del Municipio Principale.',
      publicTransport: 'Fermate tram Okopowa / Toruńska o 12 minuti a piedi dalla stazione Gdańsk Główny.',
      openingHoursNote: 'Aperto di norma dal martedì alla domenica con chiusura settimanale il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto a pagamento (spesso è previsto ingresso gratuito in un giorno settimanale dedicato, di norma il venerdì per le collezioni permanenti). Verificare sul sito ufficiale.',
      officialSite: 'https://www.mng.gda.pl',
      accessibility: 'Il complesso museale al piano terra e il chiostro sono accessibili con rampe; alcune sale superiori presentano scale storiche e montascale assistito.',
      tips: 'Portare con sé un piccolo binocolo da viaggio o prendersi almeno venti minuti davanti al trittico di Memling per leggere le minuscole espressioni dei volti e gli infiniti riflessi sull’armatura dell’Arcangelo.',
      practicalSummary:
        'Il Dipartimento d’Arte Antica del Museo Nazionale di Danzica si trova in ul. Toruńska 1 a pochi minuti a piedi dal Długi Targ ed è chiuso il lunedì. Verificare orari aggiornati, tariffe e giorni gratuiti sul sito ufficiale prima della visita al capolavoro di Hans Memling.'
    },
    curiosities: [
      'Quando il corsaro danzichese Paul Beneke catturò nel 1473 la nave diretta in Toscana con la pala di Memling a bordo, persino Papa Sisto IV e il duca Carlo il Temerario di Borgogna protestarono diplomaticamente per ottenerne la restituzione ai Medici, senza alcun successo.',
      'Anche dopo il ritorno a Danzica nel 1956, gli storici dell’arte dovettero restaurare accuratamente gli strati di vernice protettiva del trittico sopravvissuto a navi corsare, Parigi, Berlino e San Pietroburgo.'
    ],
    nearbyPlaceIds: ['gdn-santa-maria', 'gdn-dlugi-targ', 'gdn-municipio-corte-artu']
  },
  {
    id: 'gdn-zuraw',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Danzica: Gru Portuale Żuraw e Museo Marittimo',
    namePl: 'Żuraw i Narodowe Muzeum Morskie',
    zone: 'Città Principale (Główne Miasto) e Lungofiume Motława',
    type: 'monumento',
    stars: 2,
    categories: ['storico'],
    lat: 54.3506,
    lon: 18.6577,
    description: {
      presentation:
        'Affacciata sull’antica banchina del Długie Pobrzeże lungo il fiume Motława, la gigantesca silhouette scura dell’antica Gru Portuale — chiamata Żuraw («La Gru») — è il monumento ingegneristico medievale più iconico dell’intera area baltica e il simbolo universale di Danzica come emporio marittimo. Costruita tra due massicce torri semicilindriche in mattoni rossi e sormontata da un imponente corpo ligneo a sbalzo alto quasi trenta metri, serviva contemporaneamente da porta urbica fortificata, da elevatore per caricare botti di vino, grano e alberi maestri sulle navi anseatiche e da bastione di difesa fluviale. Oggi restaurata e integrata nel circuito del Museo Marittimo Nazionale (Narodowe Muzeum Morskie), permette di salire all’interno della gabbia in legno per osservare le gigantesche ruote calcatorie a tamburo — alte oltre sei metri ciascuna e azionate dalla forza fisica dei lavoratori che camminavano all’interno — e di attraversare in traghetto il fiume fino ai vecchi Granai dell’Isola Ołowianka sede delle grandi gallerie navali.',
      historicalContext:
        'Citata già nel 1367 e ricostruita nella sua monumentalità attuale tra il 1442 e il 1444 dopo un incendio, la Żuraw rimase la più grande gru portuale operativa dell’Europa preindustriale grazie alla doppia coppia di ruote lignee capaci di sollevare pesi fino a quattro tonnellate a ventisette metri d’altezza. Gravemente incendiata nel 1945 durante la presa di Danzica — quando bruciò l’intera ossatura interna lignea — fu fedelmente ricostruita negli anni Cinquanta diventando il nucleo del Museo Marittimo.',
      artAndArchitecture:
        'Unica porta-gru fortificata medievale superstite sul Baltico: due torri laterizie cilindriche del XV secolo collegate da un castello centrale ligneo a sbalzo su mensole con meccanismo doppio di ruote calcatorie.',
      visitExperience:
        'Dopo la salita fra i meccanismi in legno recentemente rinnovati e interattivi della Żuraw, il vicino battello museale collega in due minuti ai grandi Granai sull’isola Ołowianka e alla nave-museo «Sołdek».'
    },
    highlights: [
      {
        title: 'Le Grandi Ruote Calcatorie Ligneo-Meccaniche della Żuraw',
        detail:
          'All’interno del corpo sospeso si visitano le due coppie di ruote di trasmissione azionate dal passo umano (una per ciascuna puleggia) insieme alla nuova esposizione multimediale sulla vita dei portuali danzichesi del Seicento.'
      },
      {
        title: 'Granai di Ołowianka e Nave-Museo «Sołdek» (1948)',
        detail:
          'Sulla sponda opposta della Motława i vecchi granai storici in mattoni ospitano modellini di galee anseatiche, reperti di relitti baltici e dipinti marini; all’attracco è visitabile il primo cargo costruito nei cantieri di Danzica dopo la guerra.'
      },
      {
        title: 'Lungofiume Długie Pobrzeże e Porta di Santa Maria',
        detail:
          'Sotto l’ombra della gru sfila la passeggiata lungo la Motława fino alla raccolta Porta di Santa Maria che immette direttamente nella pittoresca Ulica Mariacka.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore (includendo i Granai sull’isola Ołowianka)',
      locationAndAccess: 'Ulica Szeroka 67/68 sul lungofiume Długie Pobrzeże della Motława.',
      publicTransport: '12 minuti a piedi dalla stazione Gdańsk Główny attraverso il centro storico pedonale.',
      openingHoursNote: 'La facciata esterna lungo il fiume è visibile sempre; gli interni della Żuraw e dei Granai seguono gli orari del Museo Marittimo Nazionale (chiusura settimanale variabile fuori stagione). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto a pagamento singolo per la Żuraw o combinato con i Granai su Ołowianka e la nave «Sołdek». Verificare sul sito ufficiale.',
      officialSite: 'https://nmm.pl',
      accessibility: 'Il lungofiume lungo la Motława è piano e accessibile; l’interno storico della Żuraw presenta scale in legno ripide non adatte a sedie a rotelle (i Granai su Ołowianka sono invece dotati di ascensore).',
      tips: 'Attraversare la Motława con la passerella pedonale apribile presso Ołowianka nelle ore del crepuscolo per fotografare la sagoma della Żuraw illuminata riflessa nell’acqua.',
      practicalSummary:
        'La Gru Portuale Żuraw domina la banchina pedonale lungo la Motława nel centro storico. L’esterno è sempre fotografabile gratuitamente; per visitare gli interni storici meccanici recentemente rinnovati e gli spazi collegati del Museo Marittimo Nazionale verificare orari stagionali e biglietti sul sito ufficiale.'
    },
    curiosities: [
      'I lavoratori addetti a camminare all’interno delle enormi ruote della Żuraw erano spesso marinai in cerca d’impiego o condannati per piccoli reati portuali: il meccanismo non aveva freni automatici e richiedeva estrema cautela per evitare ribaltamenti improvvisi.',
      'Proprio davanti alla Żuraw e ai Granai il traffico delle chiatte nel XVII secolo era così intenso che Danzica gestiva circa la metà di tutto il commercio marittimo estero della Confederazione polacco-lituana.'
    ],
    nearbyPlaceIds: ['gdn-dlugi-targ', 'gdn-mariacka-armeria', 'gdn-museo-seconda-guerra-mondiale']
  },
  {
    id: 'gdn-oliwa',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Danzica: Cattedrale e Parco di Oliwa',
    namePl: 'Archikatedra Oliwska i Park Oliwski',
    zone: 'Oliwa',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'ambientale'],
    lat: 54.4109,
    lon: 18.5594,
    description: {
      presentation:
        'Nell’elegante e alberato quartiere settentrionale di Oliwa, a metà strada tra il centro storico di Danzica e Sopot, sorge il complesso abbaziale cistercense che ospita l’Arcicattedrale della Santissima Trinità, della Beata Vergine Maria e di San Bernardo e lo splendido Parco storico di Oliwa intitolato ad Adam Mickiewicz. Lunga ben centosette metri — la chiesa cistercense più estesa al mondo — la cattedrale nasconde dietro la snella facciata barocca inquadrata da due slanciate torrette gotiche gotico-barocche un interno luminoso dalle proporzioni allungatissime in cui convivono arcate gotiche medievali, ventitré altari rococò, l’antico coro abbaziale con gli stalli e le tombe dei duchi della Pomerania di Danzica, e soprattutto il leggendario Grande Organo rococò settecentesco famoso in tutta Europa per le sue figure mobili di angeli e stelle rotanti. Subito dietro l’abside si apre il parco paesaggistico ottocentesco con il palazzo abbaziale rococò, i viali simmetrici alla francese, la serra botanica di palme e la «Grotta dei Sussurri».',
      historicalContext:
        'Fondata attorno al 1186 dai monaci cistercensi chiamati dal principe pomerano Sambor I sul torrente Potok Oliwski, l’abbazia divenne il principale polo religioso e culturale della Pomerania orientale fino alla secolarizzazione prussiana del 1831. Qui nel maggio 1660 fu firmato il celebre Trattato di Pace di Oliwa che pose fine alla guerra tra Polonia e Svezia. Tra il 1763 e il 1788 il monaco organaro Johann Wilhelm Wulff costruì il monumentale organo di quasi ottomila canne poi ampliato nel Novecento.',
      artAndArchitecture:
        'Basilica cistercense gotica in mattoni a tre navate con stretto transetto e deambulatorio poligonale attorno al coro, arricchita da facciata barocca settecentesca e parco storico alla francese e all’inglese di oltre undici ettari.',
      visitExperience:
        'Momento indimenticabile della visita sono i brevi concerti dimostrativi d’organo di 20 minuti organizzati più volte al giorno nella bella stagione, quando le trombe, i soli e le stelle scolpite sopra l’organo prendono vita.'
    },
    highlights: [
      {
        title: 'Il Grande Organo Rococò di Johann Wilhelm Wulff (1763–1788)',
        detail:
          'Con oltre 7.800 canne e 110 registri distribuiti attorno al rosone occidentale, incanta per le decorazioni dorate di putti che suonano campane e trombe mobili durante le esecuzioni musicali quotidiane.'
      },
      {
        title: 'Deambulatorio Gotico, Altare Maggiore Barocco e Tombe Ducali',
        detail:
          'Nel coro trecentesco si incontrano il grandioso altare nuvoloso rococò del 1688, i ritratti storici dei duchi pomerani Mestwin II e Subislaw I e il monumento marmoreo della famiglia Kos.'
      },
      {
        title: 'Parco di Oliwa, Palazzo Abbaziale e Viale dei Tigli',
        detail:
          'Dietro il Palazzo degli Abati (che ospita la sezione di Arte Moderna del Museo Nazionale), i viali di carpini potati a parete («Viale del Principato») e la Serra delle Palme creano uno dei giardini più romantici della costa baltica.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (cattedrale, dimostrazione organo e parco)',
      locationAndAccess: 'Ulica Biskupa Edmunda Nowickiego 5, quartiere Oliwa, 9 km a nord-ovest del centro storico di Danzica.',
      publicTransport: 'Treno suburbano veloce SKM dalla stazione Gdańsk Główny fino a Gdańsk Oliwa (15 minuti, poi 8 minuti a piedi lungo ul. Opata Jacka Rybińskiego) oppure tram linee 2, 5, 6, 12.',
      openingHoursNote: 'Il Parco di Oliwa è aperto tutti i giorni dall’alba fino alla sera; la Cattedrale è visitabile fuori dalle messe con orari specifici per i concerti dimostrativi dell’organo (più frequenti da maggio a settembre). Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso al Parco di Oliwa è gratuito; la Cattedrale e i concerti dimostrativi d’organo prevedono un piccolo contributo d’accesso turistico. Verificare sul sito ufficiale.',
      officialSite: 'https://archikatedraoliwa.pl',
      accessibility: 'Il parco presenta sentieri livellati in ghiaia compatta e la cattedrale dispone di accesso a livello sul sagrato.',
      tips: 'Verificare in anticipo gli orari esatti delle brevi dimostrazioni dell’organo (spesso allo scoccare delle ore tra le 10:00 e le 16:00 nei mesi estivi) per far coincidere l’arrivo nella navata.',
      practicalSummary:
        'Il complesso di Oliwa si raggiunge in quindici minuti con i treni suburbani SKM da Gdańsk Główny fino alla stazione Gdańsk Oliwa. Il grande Parco storico è aperto gratuitamente tutto l’anno; per verificare il calendario delle esecuzioni d’organo e le aperture turistiche della cattedrale consultare il sito ufficiale.'
    },
    curiosities: [
      'Nel giardino settentrionale di Oliwa sopravvivono due caratteristiche «Grotte dei Sussurri» (Groty Szeptów) a conchiglia costruite nel Settecento: se due persone parlano sottovoce rivolte alle due nicchie opposte, l’acustica parabolica trasmette chiaramente le parole da un lato all’altro.',
      'Con i suoi 107 metri di lunghezza interna rispetto a soli 19 metri di larghezza totale delle navate, la Cattedrale di Oliwa ha una delle proporzioni più strette e slanciate del gotico europeo.'
    ],
    nearbyPlaceIds: ['sopot-molo-gdynia', 'gdn-dlugi-targ', 'gdn-solidarnosc']
  },
  {
    id: 'gdn-westerplatte',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Danzica: Penisola di Westerplatte',
    namePl: 'Westerplatte',
    zone: 'Porto Esterno e Costa del Baltico',
    type: 'sito-storico',
    stars: 2,
    categories: ['storico'],
    lat: 54.4074,
    lon: 18.6713,
    description: {
      presentation:
        'Stretti tra le acque del canale portuale di Danzica e le dune pinete affacciate sul Golfo del Mar Baltico, i boschi e i bunker sventrati della penisola di Westerplatte custodiscono il luogo simbolico in cui ebbe inizio la Seconda guerra mondiale alle ore 4:45 del mattino del 1° settembre 1939. Allora la corazzata tedesca «Schleswig-Holstein» aprì il fuoco a bruciapelo sul piccolo deposito militare di transito polacco difeso da appena circa duecento soldati comandati dal maggiore Henryk Sucharski e dal capitano Franciszek Dąbrowski. Nonostante la superiorità schiacciante dell’artiglieria navale, degli Stuka e della fanteria delle SS, la piccola guarnigione resistette eroicamente per sette giorni interi diventando subito un simbolo della resistenza polacca. Oggi un sentiero commemorativo immerso tra pini e spiagge collega le rovine della caserma, la Guardia n. 1 conservata (Wartownia nr 1, allestita come piccolo museo storico), il nuovo cimitero militare e l’imponente Monumento ai Difensori della Costa alto venticinque metri sul terrapieno panoramico.',
      historicalContext:
        'Dopo la Prima guerra mondiale la Società delle Nazioni concesse nel 1924 alla Polonia il diritto di mantenere un piccolo deposito di munizioni e trasbordo militare sulla penisola di Westerplatte all’ingresso del porto della Città Libera di Danzica. Quando all’alba del 1° settembre 1939 la «Schleswig-Holstein» sparò le prime salve senza dichiarazione di guerra, i soldati polacchi respinsero numerosi assalti fino alla resa onorevole del 7 settembre per esaurimento di acqua, medicinali e munizioni. Nel 1966 fu inaugurato il gigantesco obelisco in blocchi di granito sulla collina artificiale.',
      artAndArchitecture:
        'Area memoriale all’aperto fra bosco costiero e fortificazioni interbelliche in cemento armato (Postazione di Guardia n. 1, rovine delle Nuove Caserme, forti costieri) culminante nel monumento in granito del 1966 firmato da Adam Haupt e Franciszek Duszeńko.',
      visitExperience:
        'Passeggiata sobria e toccante di forte valore storico che si combina idealmente con una traversata estiva in battello turistico lungo i cantieri navali dal molo del Długie Pobrzeże.'
    },
    highlights: [
      {
        title: 'Monumento ai Difensori della Costa («Mai più guerra»)',
        detail:
          'Alto venticinque metri in pietra grigia a forma di baionetta spezzata infissa nella terra e scolpito con scene delle battaglie del settembre 1939 e di Lenino/Montecassino, domina l’ingresso marittimo del porto.'
      },
      {
        title: 'Rovine delle Nuove Caserme e Postazione di Guardia n. 1',
        detail:
          'I muri sbriciolati dell’edificio della caserma mostrano ancora i segni dei bombardamenti navali e aerei, mentre la vicina Wartownia nr 1 espone cimeli autentici della guarnigione del 1939.'
      },
      {
        title: 'Cimitero Militare dei Difensori e Canale Portuale',
        detail:
          'All’ingresso dell’area commemorativa il rinnovato cimitero militare riunisce le spoglie dei caduti polacchi identificati anche negli ultimi scavi archeologici condotti dal Museo della Seconda Guerra Mondiale.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (più 30 minuti di tragitto dal centro)',
      locationAndAccess: 'Ulica Majora Henryka Sucharskiego, all’imbocco del canale portuale sulla costa settentrionale di Danzica (circa 8 km dal centro).',
      publicTransport: 'Autobus urbano diretto linea 106 o 138 dalla stazione centrale Gdańsk Główny (circa 25–30 minuti fino al capolinea Westerplatte), oppure battelli turistici stagionali in partenza dal lungofiume vicino allo Żuraw.',
      openingHoursNote: 'Il parco memoriale, il monumento, il cimitero e i sentieri tra le rovine sono aperti tutto l’anno 24 ore su 24; la Postazione Wartownia nr 1 e i punti informativi seguono orari stagionali. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso al parco storico di Westerplatte e al monumento è completamente gratuito (eventuale biglietto modico per la Wartownia nr 1 o per il battello turistico). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum1939.pl/westerplatte',
      accessibility: 'Il percorso principale lastricato fino al cimitero, alle rovine e ai piedi della collina del monumento è ampio e accessibile; l’ultima scalinata verso la sommità del monumento presenta gradini.',
      tips: 'Se si visita Danzica fra maggio e settembre, arrivare a Westerplatte in autobus e rientrare in battello (o viceversa) per ammirare dall’acqua tutte le gru storiche e le banchine del porto baltico.',
      practicalSummary:
        'Westerplatte si raggiunge in circa trenta minuti con l’autobus 106 dalla stazione Gdańsk Główny o via mare nei mesi estivi. L’intero parco commemorativo con i resti delle caserme e il Monumento è sempre aperto gratuitamente; per le aperture stagionali della Wartownia nr 1 consultare il sito ufficiale.'
    },
    curiosities: [
      'Proprio la Postazione di Guardia n. 1 pesava centinaia di tonnellate ma negli anni Sessanta dovette essere sollevata e spostata su binari d’acciaio di diverse decine di metri per far posto all’allargamento del canale navigabile del porto.',
      'Tra le rovine delle caserme restano leggibili le celebri parole scritte sulla grande targa commemorativa che accompagnano la storia polacca dal 1939: «Nigdy więcej wojny» («Mai più guerra»).'
    ],
    nearbyPlaceIds: ['gdn-museo-seconda-guerra-mondiale', 'gdn-solidarnosc', 'gdn-zuraw']
  },
  {
    id: 'gdn-municipio-corte-artu',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Danzica: Municipio Principale (Sala Rossa) e Corte di Artù',
    namePl: 'Ratusz Głównego Miasta i Dwór Artusa',
    zone: 'Città Principale (Główne Miasto) di Danzica',
    type: 'monumento',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 54.3489,
    lon: 18.6528,
    description: {
      presentation:
        'A fianco della Fontana di Nettuno lungo la cerniera tra via Długa e Długi Targ sorgono due tra i monumenti civili più fastosi dell’Europa settentrionale, gestiti entrambi dal Museo di Danzica: il Municipio della Città Principale (Ratusz Głównego Miasta) e l’adiacente Corte di Artù (Dwór Artusa). Sotto la slanciata guglia rinascimentale del Municipio alta ottantatré metri — sulla cui cima splende la statua dorata di re Sigismondo II Augusto — si nasconde la celebre Sala Rossa (Sala Czerwona), uno dei più ricchi ambienti manieristi superstiti del continente: miracolosamente smontato e messo in salvo nel 1943–1944 prima della distruzione bellica, il suo soffitto ligneo intagliato e dorato custodisce venticinque dipinti allegorici di Izaak van den Blocke incentrati sull’«Apoteosi del Commercio di Danzica». A pochi passi oltre la soglia, l’immensa sala gotica voltata a stella della Corte di Artù — antico salotto mondano e borsa merci della nobiltà mercantile anseatica — abbaglia con grandi tele mitologiche, modelli pensili di velieri, armature e la colossale stufa rinascimentale in maiolica alta oltre dieci metri rivestita da cinquecento venti piastrelle smaltate con ritratti di sovrani europei.',
      historicalContext:
        'Sorto nella seconda metà del Trecento sul nucleo del consiglio cittadino e coronato nel 1559–1561 dal meraviglioso elmo manierista di Dirk Daniels, il Municipio fu per secoli il centro amministrativo di Danzica. La contigua Corte di Artù trasse il nome dal leggendario re Artù simbolo di cavalleria, diventando dal Trecento sede delle confraternite mercantili di San Giorgio e San Reinoldo prima di trasformarsi in Borsa nel Settecento. Entrambi gli edifici furono sventrati nel 1945 ma i pannelli originali della Sala Rossa e quasi tutte le piastrelle della stufa monumentale di Georg Stelzener (1545) poterono essere rimontati.',
      artAndArchitecture:
        'Architettura civile gotico-manierista fiammingo-danzichese: facciata a finestra archiacuta e torre a guglia traforata per il Municipio; imponente aula gotica tardomedievale a nove campate voltate a stella su snelle colonne di granito per la Corte di Artù.',
      visitExperience:
        'Due visite brevi e complementari che svelano dall’interno l’opulenza intellettuale ed economica dei grandi mercanti anseatici di Danzica.'
    },
    highlights: [
      {
        title: 'La Sala Rossa (Sala Czerwona) e l’«Apoteosi di Danzica»',
        detail:
          'Pannelli lignei dorati, caminetto scolpito da Willem van den Blocke e venticinque tele di Izaak van den Blocke (1608) che rappresentano allegorie morali e l’unione commerciale fra Polonia e Lituania lungo la Vistola.'
      },
      {
        title: 'La Stufa Monumentale Rinascimentale in Maiolica della Corte di Artù',
        detail:
          'Alta 10,6 metri e composta da oltre cinquecento piastrelle smaltate policrome firmate da Georg Stelzener (1545), esibisce gli stemmi anseatici e i ritratti dei principi della Riforma e dei monarchi europei.'
      },
      {
        title: 'Torre Panoramica del Municipio e Carillon',
        detail:
          'Nei mesi caldi è possibile salire sulla galleria della torre a circa cinquanta metri d’altezza per ammirare da vicino la prospettiva geometrica dei tetti del Długi Targ e la Basilica di Santa Maria.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore complessive per entrambi gli edifici',
      locationAndAccess: 'Ulica Długa 46/47 (Municipio) e Długi Targ 43/44 (Corte di Artù), esattamente davanti alla Fontana di Nettuno.',
      publicTransport: '10 minuti a piedi dalla stazione Gdańsk Główny lungo la Strada Reale.',
      openingHoursNote: 'Aperti generalmente da martedì a domenica (chiusi il lunedì o in giornate festive invernali; la torre panoramica del Municipio apre solo nella bella stagione). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti singoli per ciascuna sede o pass cumulativo delle filiali del Museo di Danzica (prevista spesso una giornata settimanale gratuita). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumgdansk.pl',
      accessibility: 'Il grande salone al piano terreno della Corte di Artù è accessibile; le sale superiori storiche del Municipio e soprattutto la torre richiedono scale.',
      tips: 'Acquistare presso la biglietteria del Municipio il biglietto cumulativo del Museo di Danzica se si intende visitare anche l’adiacente Casa di Uphagen su ul. Długa.',
      practicalSummary:
        'Il Municipio Principale e la Corte di Artù sorgono adiacenti su Długi Targ davanti a Nettuno e chiudono di norma il lunedì. Controllare orari aggiornati, giorni gratuiti, aperture estive della torre panoramica e tariffe cumulative sul sito ufficiale del Museo di Danzica.'
    },
    curiosities: [
      'Il grande quadro centrale del soffitto della Sala Rossa mostra un arcobaleno sopra Danzica che simboleggia il patto divino di prosperità della città mercantile sul fiume Vistola.',
      'Nella Corte di Artù pende ancora una celebre iscrizione umoristica e severa sull’etichetta del circolo: chi offendeva o bestemmiava pagava una multa o veniva allontanato dal bancone dei mercanti.'
    ],
    nearbyPlaceIds: ['gdn-dlugi-targ', 'gdn-fontana-di-nettuno', 'gdn-museo-nazionale-memling']
  },
  {
    id: 'gdn-mariacka-armeria',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Danzica: Via Mariacka e Grande Armeria',
    namePl: 'Ulica Mariacka i Wielka Zbrojownia',
    zone: 'Città Principale (Główne Miasto) di Danzica',
    type: 'quartiere',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 54.3494,
    lon: 18.6552,
    description: {
      presentation:
        'Parallela raccolta e silenziosa al vivace viale del Długi Targ, Ulica Mariacka è unanimemente considerata la strada più suggestiva e fotografata dell’intero centro storico di Danzica. Collegando direttamente l’abside monumentale della Basilica di Santa Maria alla Porta di Santa Maria sul fiume Motława, la breve strada lastricata conserva nella sua integrità ricostruita la tradizione dei celebri «przedproża» — alte terrazze d’ingresso in pietra scolpita affiancate da scale laterali, ringhiere in ferro battuto e caratteristiche grondaie scultoree a forma di draghi e teste di mostri marini («rzygacze»). Oggi sotto queste antiche loggette ombrose fioriscono decine di atelier orafi specializzati nella lavorazione dell’ambra baltica, gallerie d’arte e piccoli caffè. Pochi isolati a nord-ovest lungo ul. Piwna si incontra invece la spettacolare facciata manierista fiamminga della Grande Armeria (Wielka Zbrojownia), capolavoro rinascimentale olandese di Antoni van Obberghen costruito nel 1602–1605 in mattoni rossi e pietra chiara scolpita con trofei militari, palle di cannone e una statua della dea Atena.',
      historicalContext:
        'Ulica Mariacka sorse nel XIV secolo come via dei sacerdoti e dei notabili attorno alla parrocchiale di Santa Maria; fino all’Ottocento quasi tutte le vie di Danzica possedevano terrazze rialzate davanti alle porte per proteggere i piani nobili dalle piene e ricavare botteghe nei seminterrati, ma nel XIX secolo furono quasi ovunque rimosse per allargare le carreggiate fuorché qui. Nel dopoguerra proprio via Mariacka fu scelta per ricostruire con fedeltà assoluta questi elementi originali, così come l’antica Armeria civica restaurata poi dall’Accademia di Belle Arti.',
      artAndArchitecture:
        'Complesso urbano ricostruito con terrazze rialzate scolpite («przedproża») e gotiche porte sul fiume accanto al massimo capolavoro dell’architettura manierista olandese del 1605 (Wielka Zbrojownia di Antoni van Obberghen).',
      visitExperience:
        'Passeggiata tranquilla al tramonto o al mattino presto fra i gargoyle in rame di ul. Mariacka, le botteghe dell’ambra certificata e le quattro spettacolari guglie frontali della Grande Armeria.'
    },
    highlights: [
      {
        title: 'Terrazze «Przedproża» e Doccioni di Pietra su Via Mariacka',
        detail:
          'Le balaustre rialzate adornate con vasi, palle di pietra, medaglioni e bocche di drago in rame per l’acqua piovana ricreano l’atmosfera borghese sei-settecentesca lontano dal rumore dei corsi maggiori.'
      },
      {
        title: 'La Grande Armeria (Wielka Zbrojownia, 1602–1605)',
        detail:
          'Con quattro frontoni gemelli riccamente scolpiti in arenaria su Targ Węglowy e ul. Piwna e la statua di Minerva-Atena, l’antico arsenale militare ospita oggi spazi espositivi dell’Accademia di Belle Arti.'
      },
      {
        title: 'Porta di Santa Maria e Museo Archeologico nella Casa dei Naturalisti',
        detail:
          'All’estremità fluviale della via sorge l’elegante porta medievale accanto alla torre rinascimentale slanciata del Museo Archeologico con ingresso panoramico sulla Motława.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti',
      locationAndAccess: 'Ulica Mariacka (tra Basilica di Santa Maria e Lungofiume) e Ulica Piwna / Targ Węglowy (Grande Armeria).',
      publicTransport: '8–10 minuti a piedi dalla stazione Gdańsk Główny.',
      openingHoursNote: 'Entrambe le aree urbane sono sempre accessibili 24 ore su 24; gallerie dell’Accademia nella Grande Armeria e botteghe dell’ambra seguono orari diurni/commerciali.',
      ticketsNote: 'Passeggiata esterna interamente gratuita (eventuale piccolo biglietto per mostre d’arte interne alla Zbrojownia o al vicino Museo Archeologico).',
      officialSite: 'https://www.visitgdansk.com',
      accessibility: 'Le carreggiate centrali delle vie sono pedonali e piane in lastricato; l’accesso alle botteghe sulle terrazze rialzate richiede gradini in pietra.',
      tips: 'Visitare ul. Mariacka subito dopo la pioggia o di sera con i lampioni accesi, quando la pietra umida e la vista sulla torre della Basilica di Santa Maria creano riflessi di rara suggestione.',
      practicalSummary:
        'Via Mariacka e la Grande Armeria sono vie pedonali del cuore di Danzica sempre accessibili gratuitamente a pochi minuti a piedi dalla stazione centrale. Verificare eventuali orari espositivi della Zbrojownia e del Museo Archeologico sul sito turistico ufficiale.'
    },
    curiosities: [
      'Davanti all’ingresso sul retro della Grande Armeria si trova un piccolo pozzo antico: nel Seicento si raccontava che nei giorni d’assedio l’arsenale potesse armare in poche ore oltre trentamila cittadini grazie alle sue enormi scorte di polvere da sparo e picche.',
      'Un tempo l’uscita dei doccioni draconiformi di via Mariacka scaricava l’acqua piovana fin quasi al centro della strada per tenere asciutte le eleganti terrazze di pietra davanti alle case.'
    ],
    nearbyPlaceIds: ['gdn-santa-maria', 'gdn-zuraw', 'gdn-museo-ambra']
  },
  {
    id: 'gdn-museo-ambra',
    cityId: 'danzica',
    voivodeshipId: 'pomerania',
    nameIt: 'Danzica: Museo dell’Ambra nel Grande Mulino',
    namePl: 'Muzeum Bursztynu w Wielkim Młynie',
    zone: 'Città Vecchia (Stare Miasto) di Danzica',
    type: 'museo',
    stars: 1,
    categories: ['artistico', 'storico'],
    lat: 54.3536,
    lon: 18.6497,
    description: {
      presentation:
        'Trasferito dal 2021 negli imponenti ambienti gotici in mattoni del Grande Mulino medievale (Wielki Młyn) sul canale della Radunia, a pochi passi dalla stazione centrale, il Museo dell’Ambra di Danzica è la più completa e spettacolare istituzione al mondo dedicata alla celebre resina fossile soprannominata «l’oro del Baltico». Lo stesso edificio che lo ospita è un monumento di eccezionale valore: costruito dall’Ordine Teutonico attorno al 1350 su un’isola artificiale del canale idraulico, era all’epoca uno dei più grandi impianti industriali dell’Europa medievale, mosso da diciotto grandi ruote idrauliche. All’interno delle vaste navate lignee su due piani, oltre mille pezzi illustrano la genesi geologica dell’ambra di quaranta milioni di anni fa — incluse rarissime inclusioni fossili di lucertole, ragni e insetti preistorici perfettamente conservati — fino ai capolavori barocchi intagliati dai maestri di Danzica (cofanetti, altari portatili, posate regali), alle sculture contemporanee e perfino a una chitarra elettrica realizzata interamente in ambra baltica.',
      historicalContext:
        'La lavorazione dell’ambra costituisce da oltre mille anni una delle cifre identitarie più profonde della costa di Danzica, già snodo della celebre «Via dell’Ambra» romana verso Aquileia e l’Adriatico. Ospitato inizialmente dal 2006 nella medievale Torre della Prigione su Targ Węglowy, il museo (filiale del Museo di Danzica) ha trovato nel 2021 la sua nuova, spaziosa sede dentro lo storico Grande Mulino trecentesco, affiancato dalle vicine chiese gotiche della Città Vecchia e dallo storico mercato coperto Hala Targowa.',
      artAndArchitecture:
        'Antico mulino teutonico gotico del XIV secolo a tre piani sormontato da un altissimo tetto a due falde spioventi, adattato con passerelle metalliche contemporanee e vetrine museali oscurate ad alta leggibilità.',
      visitExperience:
        'Un percorso affascinante e sorprendente anche per chi non cerca solo gioielli: le sale sulle inclusioni naturali preistoriche e l’oreficeria barocca catturano l’attenzione di ogni visitatore.'
    },
    highlights: [
      {
        title: 'Inclusioni Preistoriche: la «Lucertola di Gierłowska» e Fossili Baltici',
        detail:
          'Oltre alle grandi pepite grezze — compreso un eccezionale blocco record di quasi sessantotto chilogrammi proveniente da Sumatra — splendide lenti d’ingrandimento mostrano insetti, scorpioni, piante e una rarissima lucertola intrappolati nell’ambra milioni di anni fa.'
      },
      {
        title: 'Capolavori Barocchi di Danzica e Arte Contemporanea',
        detail:
          'Stipi intarsiate, scacchi in ambra chiara e scura, calici e reliquiari del Seicento dialogano con installazioni e sculture contemporanee di design baltico.'
      },
      {
        title: 'L’Architettura del Grande Mulino Teutonico e Canale della Radunia',
        detail:
          'Dall’interno si colgono le dimensioni grandiose della carpenteria gotica del tetto e all’esterno il canale artificiale scavato dai Cavalieri Teutonici nel Trecento accanto alla chiesa gotica di Santa Caterina e al monumento di Johannes Hevelius.'
      }
    ],
    practical: {
      recommendedTime: '1–1,5 ore',
      locationAndAccess: 'Ulica Wielkie Młyny 16, nella Città Vecchia (Stare Miasto), cinque minuti a piedi a sud-est della stazione Gdańsk Główny.',
      publicTransport: '5 minuti a piedi da Gdańsk Główny o fermata tram Brama Wyżynna / Hucisko.',
      openingHoursNote: 'Aperto solitamente quasi tutti i giorni in fascia diurna (eventuale chiusura settimanale del martedì o lunedì in bassa stagione). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto d’ingresso (possibile biglietto cumulativo del Museo di Danzica o giornata settimanale gratuita a ingresso controllato). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumgdansk.pl',
      accessibility: 'La nuova sede nel Grande Mulino è stata completamente attrezzata con ascensore centrale e percorsi piani accessibili tra i livelli espositivi.',
      tips: 'Proseguire subito dietro il mulino verso la vicina Chiesa di Santa Caterina (che ospita la tomba del grande astronomo Jan Hevelius e il Museo degli Orologi da Torre) e verso l’antico mercato coperto di Plac Dominikański.',
      practicalSummary:
        'Il Museo dell’Ambra ha sede nello storico Grande Mulino a cinque minuti dalla stazione Gdańsk Główny ed è completamente accessibile tramite ascensore. Orari di apertura, eventuali giorni di chiusura o gratuità settimanale e tariffe vanno verificati sul sito ufficiale del Museo di Danzica.'
    },
    curiosities: [
      'Il Grande Mulino di Danzica rimase in funzione ininterrottamente come mulino idraulico per quasi seicento anni, dal 1350 fino alla fine della Seconda guerra mondiale nel 1945!',
      'Nonostante il Baltico sia la patria dell’ambra storica, gli scienziati distinguono l’autentica «succinite» baltica dalle contraffazioni in plastica grazie alla semplice prova dell’acqua salata satura: la vera ambra galleggia perché è più leggera.'
    ],
    nearbyPlaceIds: ['gdn-dlugi-targ', 'gdn-mariacka-armeria', 'gdn-solidarnosc']
  },

  // ============================================================================
  // ESPANSIONE BRESLAVIA (3 NUOVE SCHEDE D'ARTE E ARCHITETTURA)
  // ============================================================================
  {
    id: 'wro-museo-arte-contemporanea',
    cityId: 'breslavia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Breslavia: Padiglione delle Quattro Cupole (Arte Contemporanea)',
    namePl: 'Pawilon Czterech Kopuł — Muzeum Sztuki Współczesnej',
    zone: 'Szczytnicki',
    type: 'museo',
    stars: 2,
    categories: ['artistico'],
    unesco: {
      officialName: 'Sala del Centenario a Breslavia',
      year: 2006,
      criterion: 'Criterio (i)(ii)(iv) — parte integrante del complesso espositivo protomodernista attorno alla Sala del Centenario progettato da Hans Poelzig.',
    },
    lat: 51.1086,
    lon: 17.0764,
    description: {
      presentation:
        'Adiacente al versante settentrionale del Salone del Centenario nel cuore verde di Parco Szczytnicki, il Padiglione delle Quattro Cupole (Pawilon Czterech Kopuł) ospita dal 2016 il più importante museo d’arte contemporanea della Slesia, filiale di punta del Museo Nazionale di Breslavia. Progettato nel 1912–1913 dal grande architetto espressionista tedesco Hans Poelzig in cemento armato rivestito di intonaco chiaro per ospitare le sezioni storiche dell’Esposizione del Centenario, l’edificio colpisce per l’austero rigore geometrico a pianta quadrangolare attorno a un luminoso cortile coperto da vetrate contemporanee, coronato da quattro eleganti cupole ellittiche a gradini. All’interno delle vaste gallerie immacolate si dispiega una delle collezioni più ricche dell’arte polacca del XX e XXI secolo: dalle sperimentazioni costruttiviste e ritratti visionari di Stanisław Ignacy Witkiewicz («Witkacy»), passando per gli assemblaggi teatrali di Tadeusz Kantor e Władysław Hasior e le tele geometriche di Wojciech Fangor e Henryk Stażewski, fino all’eccezionale nucleo mondiale di sculture tessili monumentali e figure bronzee di Magdalena Abakanowicz («Folla» / Tłum e «Bambini»).',
      historicalContext:
        'Inaugurato nel maggio 1913 insieme alla vicina Hala Stulecia di Max Berg, il padiglione servì dopo il 1945 come sede dei celebri studi cinematografici di Breslavia («Wytwórnia Filmów Fabularnych»), dove lavorarono maestri come Andrzej Wajda, Roman Polański e Krzysztof Kieślowski. Tra il 2013 e il 2016 è stato sottoposto a un esemplare restauro architettonico che ne ha recuperato le volte originali e coperto il cortile interno trasformandolo nella grande sede museale d’arte moderna e contemporanea.',
      artAndArchitecture:
        'Edificio protomodernista del 1912–1913 firmato da Hans Poelzig su pianta quadrata con quattro cupole ellittiche ribassate e colonnati dorici scarnificati, recuperato con copertura vitrea della corte centrale.',
      visitExperience:
        'Visita ariosa e stimolante dove architettura d’avanguardia e grandi opere d’arte moderna polacca convivono con eccezionale respiro spaziale, accessibile spesso anche con lo stesso biglietto cumulativo del Panorama di Racławice.'
    },
    highlights: [
      {
        title: 'Le Sculture Monumentali di Magdalena Abakanowicz («Tłum»)',
        detail:
          'Una sala mozzafiato ospita decine di celebri figure umane acefale in tela di sacco indurita e bronzo della massima scultrice polacca del Novecento, insieme alle sue grandi forme organiche tessili ("Abakany").'
      },
      {
        title: 'Avanguardia Polacca: Witkacy, Kantor, Fangor e Szapocznikow',
        detail:
          'Il percorso permanente ripercorre tutto il Novecento polacco dai ritratti della "Ditta di Ritratti" di Witkacy fino alle sculture corporee di Alina Szapocznikow, alle opere ottiche di Wojciech Fangor e alle installazioni di Mirosław Bałka.'
      },
      {
        title: 'Cortile Vetrato e Architettura Espressionista di Hans Poelzig',
        detail:
          'Lo spazio aperto centrale coperto da lucernari contemporanei dialoga con le proporzioni geometriche pure e le quattro cupole ellittiche originali del 1913.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore',
      locationAndAccess: 'Ulica Wystawowa 1, immediatamente a nord del Salone del Centenario nel quartiere Szczytnicki.',
      publicTransport: 'Tram diretti dal centro (linee 1, 2, 4, 10, 16) fino alla fermata Hala Stulecia o ZOO.',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica; chiuso il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto a pagamento (spesso è incluso gratuitamente nell’ingresso al Panorama di Racławice entro tre mesi dalla data o gratuito in una giornata settimanale per le mostre permanenti). Verificare sul sito ufficiale.',
      officialSite: 'https://mnwr.pl',
      accessibility: 'Complesso completamente pianeggiante e privo di barriere con ascensori e ampi passaggi interni.',
      tips: 'Verificare sempre se il proprio biglietto del Panorama di Racławice consente l’ingresso gratuito alle collezioni permanenti del Padiglione delle Quattro Cupole e del Museo Nazionale centrale.',
      practicalSummary:
        'Il Padiglione delle Quattro Cupole sorge a pochi metri dal Salone del Centenario raggiungibile in 15 minuti di tram dal centro. Chiuso di norma il lunedì, è completamente accessibile ed espone le grandi collezioni d’arte contemporanea del Museo Nazionale: verificare orari, gratuità e mostre temporanee sul sito ufficiale.'
    },
    curiosities: [
      'Negli anni in cui il padiglione ospitava gli studi cinematografici di Breslavia (1954–2011), sotto le quattro cupole furono girate le scene interne di oltre duecentocinquanta film polacchi, tra cui «Cenere e diamanti» di Andrzej Wajda.',
      'Il biglietto del Panorama di Racławice offre tradizionalmente un titolo gratuito d’ingresso alle collezioni permanenti di tutte le sedi del Museo Nazionale di Breslavia.'
    ],
    nearbyPlaceIds: ['wro-hala-stulecia', 'wro-parco-szczytnicki', 'bresla-museo-nazionale']
  },
  {
    id: 'wro-chiesa-santa-croce',
    cityId: 'breslavia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Breslavia: Collegiata della Santa Croce e Museo Arcidiocesano',
    namePl: 'Kolegiata Świętego Krzyża i Muzeum Archidiecezjalne',
    zone: 'Ostrów Tumski',
    type: 'chiesa',
    stars: 1,
    categories: ['religioso', 'artistico'],
    lat: 51.1145,
    lon: 17.0434,
    description: {
      presentation:
        'Immediatamente oltre Most Tumski all’ingresso dell’Isola della Cattedrale, la Collegiata della Santa Croce e di San Bartolomeo cattura l’occhio con la sua inconfondibile sagoma gotica in mattoni rossi a due piani sovrapposti e la slanciata guglia svettante su Plac Kościelny. Unico esempio monumentale in Slesia di chiesa gotica a doppio livello interamente funzionale, ospita al pianterreno la raccolta chiesa inferiore di San Bartolomeo — un tempo usata dalle comunità tedesca e poi cattolico-luterana — e al piano superiore la luminosa chiesa a sala della Santa Croce dalle volte a stella slanciatissime e grandi vetrate ogivali. Proprio sul sagrato antistante sorge la celebre statua barocca di San Giovanni Nepomuceno del 1732, mentre a pochi metri sul lato nord della piazza ha sede il ricchissimo Museo Arcidiocesano di Breslavia, custode di antichi polittici medievali slesiani, tele di Lucas Cranach il Vecchio (tra cui la celebrazione mariana di «Madonna tra gli abeti»), sculture gotiche lignee e il celebre «Libro di Enrico» (Księga Henrykowska) del Duecento contenente la prima frase scritta in lingua polacca.',
      historicalContext:
        'Avviata nel 1288 dal duca slesiano Enrico IV il Probo per suggellare la riconciliazione con il vescovo Tommaso II e destinata a proprio mausoleo dinastico, la chiesa sorse su due piani sovrapposti entro il 1350. Il raffinatissimo cenotafio gotico policromo del duca fondatore era collocato al centro della chiesa superiore prima di essere trasferito al Museo Nazionale. Nel 1898 fu istituito adiacente alla chiesa il Museo Arcidiocesano, tra i più antichi musei diocesani d’Europa.',
      artAndArchitecture:
        'Chiesa a sala gotica slesiana in mattoni a due livelli sovrapposti su pianta a croce latina con altissimo transetto, affiancata dal Museo Arcidiocesano con dipinti del Rinascimento tedesco e codici medievali.',
      visitExperience:
        'Accoppiata perfetta su Ostrów Tumski fra spiritualità gotica e piccoli grandi tesori della storia dell’arte e della lingua polacca.'
    },
    highlights: [
      {
        title: 'Le Due Chiese Gotiche Sovrapposte (S. Bartolomeo e Santa Croce)',
        detail:
          'Dall’esterno un solo tetto imponente racchiude due templi indipendenti uno sopra l’altro: quello inferiore più basso e solenne su massicci pilastri, quello superiore aereo e verticalizzato.'
      },
      {
        title: '«Madonna tra gli Abeti» di Lucas Cranach il Vecchio al Museo Arcidiocesano',
        detail:
          'Tra i gioielli assoluti esposti nel museo diocesano su Plac Katedralny brilla la celebre tavola cinquecentesca di Lucas Cranach il Vecchio (c. 1510), scampata a vicissitudini belliche insieme a preziosi ostensori medievali.'
      },
      {
        title: 'Monumento Barocco a San Giovanni Nepomuceno e «Libro di Enrico»',
        detail:
          'Davanti alla facciata la grande colonna scolpita del 1732 racconta in quattro rilievi il martirio del santo a Praga, mentre nel vicino Archivio/Museo è conservato (o esposto in facsimile/rotazione) il codice medievale riconosciuto dall’UNESCO Memoria del Mondo.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti (collegiata + museo arcidiocesano)',
      locationAndAccess: 'Plac Kościelny / Plac Katedralny 16 sull’isola Ostrów Tumski.',
      publicTransport: 'Fermate tram Plac Bema e Katedra a 250 metri.',
      openingHoursNote: 'La Collegiata apre secondo gli orari di culto e visita giornaliera; il Museo Arcidiocesano chiude generalmente il lunedì e nei festivi religiosi. Verificare sui siti ufficiali.',
      ticketsNote: 'Ingresso libero alle chiese; biglietto d’ingresso a pagamento per il Museo Arcidiocesano. Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.archidiecezja.wroc.pl',
      accessibility: 'La chiesa inferiore di San Bartolomeo è a livello stradale mentre la chiesa superiore della Santa Croce richiede una rampa di scale storica; verificare l’accesso assistito al museo.',
      tips: 'Chiedere al custode o verificare gli orari in cui è aperta sia la chiesa inferiore sia quella superiore (a volte la chiesa superiore apre solo in determinate fasce o per funzioni speciali).',
      practicalSummary:
        'Situati all’ingresso di Ostrów Tumski a pochi minuti a piedi dal Rynek attraverso Wyspa Piasek, la Collegiata della Santa Croce e il Museo Arcidiocesano sono vicini alle fermate tram Katedra e Plac Bema. Verificare orari distinti della chiesa superiore e tariffe museali sul sito ufficiale.'
    },
    curiosities: [
      'Durante gli anni della Riforma e nei secoli successivi, il vescovado affidò spesso la chiesa inferiore a una congregazione distinta o come chiesa di culto separata rispetto al capitolo dei canonici al piano superiore.',
      'Nel Museo Arcidiocesano si ammira una celebre «mummia egizia» donata nel XIX secolo e, soprattutto, il codice dugentesco cistercense che contiene la prima frase scritta nota in lingua polacca: «Day, ut ia pobrusa, a ti poziwai».'
    ],
    nearbyPlaceIds: ['wro-ostrow-tumski', 'bresla-cattedrale-di-san-giovanni-battista', 'bresla-museo-nazionale']
  },
  {
    id: 'wro-sky-tower-stazione',
    cityId: 'breslavia',
    voivodeshipId: 'bassa-slesia',
    nameIt: 'Breslavia: Stazione Storica Główny e Ponte dei Penitenti',
    namePl: 'Dworzec Główny i Mostek Pokutnic (Kościół św. Marii Magdaleny)',
    zone: 'Centro',
    type: 'monumento',
    stars: 1,
    categories: ['storico', 'artistico'],
    lat: 51.0989,
    lon: 17.0365,
    description: {
      presentation:
        'Tra i profili storici più spettacolari di Breslavia due tappe uniscono fascino architettonico e punti di vista privilegiati sulla città: il Ponte dei Penitenti (Mostek Pokutnic) sospeso tra le due torri della Chiesa di Santa Maria Maddalena nel centro storico e la grandiosa facciata neogotica turrita della Stazione Centrale Wrocław Główny, spesso giudicata tra le stazioni ferroviarie più belle d’Europa. A due passi a est del Rynek, la passerella di pietra del Ponte dei Penitenti collega a quarantacinque metri d’altezza le due torri medievali della Basilica di Santa Maria Maddalena, offrendo una terrazza aperta mozzafiato sui tetti del Municipio e sulla piazza del mercato (mentre sul muro esterno meridionale della chiesa si ammira il prezioso Portale Romanico proveniente dall’abbazia di Ołbin del XII secolo). A dieci minuti verso sud, lungo Ulica Piłsudskiego, la stazione Wrocław Główny del 1857 — progettata da Wilhelm Grapow sul modello dei castelli neogotici Tudor in mattoni e intonaco giallo ocra — accoglie i viaggiatori sotto slanciate pensiline metalliche storiche e atri luminosi restaurati per Euro 2012.',
      historicalContext:
        'La Chiesa di Santa Maria Maddalena divenne nel 1523 il primo tempio evangelico della città fino al 1945, oggi cattedrale della Chiesa Polacco-Cattolica; il suo «Ponte delle Streghe» o dei Penitenti era originariamente un collegamento funzionale medievale tra le torri campanarie. La stazione Wrocław Główny invece fu inaugurata nel 1857 per servire le linee prussiane dell’Alta Slesia e della Posnania, diventando nel Novecento il principale snodo ferroviario sud-occidentale della Polonia (celebrata anche nel film cult del 1967 di Zbigniew Cybulski «Salto» e nel luogo della sua tragica morte sul binario 3).',
      artAndArchitecture:
        'Basilicone gotico in mattoni a tre navate con portale romanico di Ołbin (XII secolo) e passerella sospesa fra le torri campanarie; stazione storica neogotica Tudor del 1855–1857 con pensilina ferroviaria ad archi reticolari in ferro del 1903.',
      visitExperience:
        'La salita ai 45 metri del Mostek Pokutnic regala una prospettiva intima sul cuore del Rynek, mentre l’arrivo in treno o il passaggio nella hall della stazione Główny introduce alla grandiosità ottocentesca della Slesia.'
    },
    highlights: [
      {
        title: 'Ponte dei Penitenti (Mostek Pokutnic a 45 metri)',
        detail:
          'Dopo 247 gradini all’interno della torre nord di Santa Maria Maddalena si cammina sulla passerella aperta sospesa tra le guglie, accompagnati dalle piccole statue degli gnomi «Tekla» e «Martynka» e dal panorama sui tetti.'
      },
      {
        title: 'Portale Romanico dell’Abbazia di Ołbin (XII Secolo)',
        detail:
          'Incastonato sul fianco meridionale della chiesa di Santa Maria Maddalena dopo la demolizione cinquecentesca dell’abbazia benedettina di Ołbin, costituisce uno dei capolavori scultorei romanici più ricchi della Polonia.'
      },
      {
        title: 'Palazzo Ferroviario Neogotico di Wrocław Główny',
        detail:
          'Torrette merlate, finestroni ogivali e la grande galleria storica delle biglietterie in pietra e ghisa fanno della stazione di Breslavia un vero castello ferroviario ottocentesco ancora pienamente attivo.'
      }
    ],
    practical: {
      recommendedTime: '45–60 minuti (salita al ponte + sosta alla stazione)',
      locationAndAccess: 'Chiesa di S. Maria Maddalena in ul. Szewska 10 (due minuti a est del Rynek); Stazione Wrocław Główny in ul. Piłsudskiego 105.',
      publicTransport: 'Tutte le linee tranviarie cittadine servono Wrocław Główny e Rynek/Świdnicka.',
      openingHoursNote: 'La stazione è aperta 24 ore su 24; la salita al Ponte dei Penitenti segue orari diurni stagionali (può chiudere con neve/ghiaccio). Verificare orari aggiornati presso l’ingresso della torre o il sito turistico ufficiale.',
      ticketsNote: 'Accesso alla stazione e vista esterna del portale romanico gratuiti; piccolo biglietto d’ingresso per la salita alla torre e al Ponte dei Penitenti.',
      officialSite: 'https://visitwroclaw.eu',
      accessibility: 'La stazione Wrocław Główny è moderna e pienamente accessibile; la salita al Ponte dei Penitenti avviene esclusivamente su 247 gradini stretti privi di ascensore.',
      tips: 'Chi cerca invece il punto panoramico più alto della città moderna può salire in ascensore al 49° piano dello Sky Tower (ul. Powstańców Śląskich 95), a circa 15 minuti a sud della stazione.',
      practicalSummary:
        'Il Ponte dei Penitenti si trova a due passi dal Rynek sopra la Chiesa di Santa Maria Maddalena ed è raggiungibile a piedi da Wrocław Główny in quindici minuti. La salita al ponte prevede 247 gradini e un biglietto modico (verificare orari stagionali e aperture sul sito ufficiale turistico di Breslavia).'
    },
    curiosities: [
      'Secondo la leggenda di Breslavia, il ponte fra le due torri era il luogo in cui di notte venivano condannate a spazzare la stretta passerella gli spiriti delle fanciulle vane e civettuole che avevano trascurato i lavori domestici e il matrimonio.',
      'La sala d’attesa superiore e i grandi saloni del castello-stazione Wrocław Główny ospitano oggi una biblioteca e un moderno cinema-caffetteria proprio sopra i binari.'
    ],
    nearbyPlaceIds: ['bresla-chiesa-di-santa-maria-maddalena', 'wro-rynek', 'wro-ratusz']
  },

  // ============================================================================
  // ALTRE CITTÀ PRINCIPALI: POZNAŃ (MONET), ŁÓDŹ (POZNAŃSKI), LUBLINO (MATEJKO), TORUŃ
  // ============================================================================
  {
    id: 'poznan-museo-arti-applicate',
    cityId: 'poznan',
    voivodeshipId: 'grande-polonia',
    nameIt: 'Poznań: Galleria di Pittura (Monet e Simbolismo al Museo Nazionale)',
    namePl: 'Galeria Malarstwa i Rzeźby Muzeum Narodowego w Poznaniu',
    zone: 'Centro Storico e Aleje Marcinkowskiego',
    type: 'museo',
    stars: 1,
    categories: ['artistico'],
    lat: 52.4083,
    lon: 16.9293,
    description: {
      presentation:
        'Situata lungo gli eleganti viali alberati di Aleje Marcinkowskiego a due passi dallo Stary Rynek e da Plac Wolności, la Galleria di Pittura e Scultura del Museo Nazionale di Poznań custodisce una delle pinacoteche più preziose della Polonia e vanta un primato assoluto per gli amanti della pittura internazionale: è l’unico museo pubblico polacco a esporre un autentico dipinto impressionista di Claude Monet, la celebre «Spiaggia a Pourville» (Plaża w Pourville, 1882). Accanto al capolavoro francese — protagonista nel 2000 di un clamoroso furto da romanzo poliziesco e recuperato felicemente dieci anni dopo — le grandi sale dell’edificio storico neorinascimentale e dell’ala contemporanea mettono in dialogo importanti maestri europei tra cui Giovanni Bellini, Agnolo Bronzino, Sofonisba Anguissola («Partita a scacchi»), Francisco de Zurbarán e Quentin Metsys con la più ricca collezione nazionale dedicata al Simbolismo polacco di Jacek Malczewski («Il Circolo Vizioso», «Malinconia»), Stanisław Wyspiański, Józef Chełmoński e Olga Boznańska.',
      historicalContext:
        'Le origini del museo risalgono al 1857 come Museo delle Antichità Polacche e Slave fondato dagli intellettuali della Società degli Amici delle Scienze di Poznań, poi fuso con il Kaiser-Friedrich-Museum prussiano inaugurato nel 1904 su Aleje Marcinkowskiego. Nel settembre 2000 un ladro ritagliò dal telaio la celebre tela di Monet sostituendola con una copia dipinta su cartone; ritrovata intatta nel gennaio 2010 a Olkusz, la «Spiaggia a Pourville» è tornata al centro delle gallerie europee.',
      artAndArchitecture:
        'Palazzo espositivo storicista inaugurato nel 1904 da Karl Hinckeldeyn con grande scalone monumentale e moderna ala nord luminosa inaugurata nel 2001.',
      visitExperience:
        'Pinacoteca limpida e mai soffocante, sorprendente per la densità di grandi firme italiane, spagnole e impressioniste accanto ai maestri simbolisti della Grande Polonia.'
    },
    highlights: [
      {
        title: '«Spiaggia a Pourville» di Claude Monet (1882)',
        detail:
          'Dipinta sulle falesie di Normandia durante l’estate del 1882 e acquistata già nel 1906 per il museo di Poznań, è oggi esposta sotto protezione speciale come unico olio autografo di Monet nelle collezioni pubbliche polacche.'
      },
      {
        title: 'La «Partita a scacchi» di Sofonisba Anguissola e Maestri Italiani e Spagnoli',
        detail:
          'La sezione d’arte europea riunisce la celebre tavola cremonese cinquecentesca di Sofonisba Anguissola (1555), opere di Giovanni Bellini, Bernardo Bellotto e un intenso «Adorazione del Rosario» di Zurbarán.'
      },
      {
        title: 'Sala Monumentale di Jacek Malczewski e Simbolismo Polacco',
        detail:
          'Oltre sessanta opere di Jacek Malczewski — tra cui il visionario «Błędne koło» (Il Circolo Vizioso) e «Melancholia» — formano il percorso più completo al mondo sul grande pittore simbolista.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore',
      locationAndAccess: 'Aleje Marcinkowskiego 9, cinque minuti a piedi a ovest dello Stary Rynek.',
      publicTransport: 'Fermate tram Marcinkowskiego e Plac Wolności entro 150 metri.',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica; chiuso il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto a pagamento (gratuito in genere il martedì per le esposizioni permanenti). Verificare sul sito ufficiale.',
      officialSite: 'https://mnp.art.pl',
      accessibility: 'Ingresso laterale dotato di ascensore e percorso accessibile su tutti i piani espositivi.',
      tips: 'Proseguire due isolati verso il Castello Reale sulla collina di Przemysł, che ospita la sezione sorella del Museo delle Arti Applicate con terrazza panoramica sullo Stary Rynek.',
      practicalSummary:
        'La Galleria di Pittura del Museo Nazionale di Poznań sorge lungo Aleje Marcinkowskiego a cinque minuti dallo Stary Rynek ed è chiusa il lunedì. Verificare orari aggiornati, disponibilità delle sale (inclusa la sala di Monet) e gratuità del martedì sul sito ufficiale.'
    },
    curiosities: [
      'Quando il ladro nel 2000 sostituì il quadro di Monet con una copia eseguita ad acrilico su cartone, i custodi se ne accorsero solo un paio di giorni dopo; l’autore del furto confessò poi nel 2010 di averlo tenuto nascosto dietro un armadio per il solo piacere personale di guardarlo.',
      'Il museo possiede anche l’intera collezione della famiglia Raczyński di Rogalin (situata in parte nello splendido palazzo di campagna poco a sud di Poznań).'
    ],
    nearbyPlaceIds: ['poznan-stary-rynek', 'poznan-poznan-castello-imperiale', 'poznan-ostrow-tumski']
  },
  {
    id: 'lodz-palazzo-poznanski',
    cityId: 'lodz',
    voivodeshipId: 'lodz',
    nameIt: 'Łódź: Palazzo di Izrael Poznański e Museo della Città',
    namePl: 'Pałac Izraela Poznańskiego — Muzeum Miasta Łodzi',
    zone: 'Ulica Piotrkowska e Manufaktura',
    type: 'museo',
    stars: 2,
    categories: ['storico', 'artistico'],
    lat: 51.7782,
    lon: 19.4508,
    description: {
      presentation:
        'All’angolo tra Ulica Ogrodowa e Ulica Zachodnia, proprio di fronte ai cancelli dell’immenso impero tessile di Manufaktura, s’innalza la sfarzosa dimora eclettica neobarocca di Izrael Kalmanowicz Poznański, unanimemente soprannominata «il Louvre di Łódź». Costruita tra il 1888 e il 1903 sul progetto definitivo di Juliusz Jung e Dawid Lande, questa residenza monumentale di uno dei tre «re del cotone» della città mostra con stupefacente opulenza l’ascesa rapidissima dell’imprenditoria ottocentesca di Łódź: cupole ricoperte di rame, statue allegoriche dell’Industria e del Commercio sul tetto, giardini d’inverno e un’esplosione decorativa negli interni che fonde neobarocco francese, stile Impero e Art Nouveau. Oggi sede del Museo della Città di Łódź (Muzeum Miasta Łodzi), il palazzo permette di visitare le sale di parata originali — lo spettacolare Scalone d’Onore in marmi policromi, la monumentale Sala da Pranzo con dipinti sul soffitto di Samuel Hirszenberg e la Sala degli Specchi in stile Luigi XV — accanto al Pantheon dei grandi figli della città, tra cui il celebre pianista Arthur Rubinstein, il poeta Julian Tuwim e il combattente Jan Karski.',
      historicalContext:
        'Izrael Poznański (1833–1900), figlio di un mercante ebreo giunto ad Aleksandrów Łódzki e poi a Łódź, creò in trent’anni uno dei maggiori complessi cotonieri dell’Impero Russo alle spalle di questo stesso palazzo. La dimora fungeva simultaneamente da ufficio centrale, residenza familiare di rappresentanza e vetrina di prestigio per i clienti europei. Dopo il 1945 divenne sede amministrativa finché nel 1975 fu trasformata in Museo Civico; un recentissimo restauro ne ha restituito le facciate in tutta la loro policromia.',
      artAndArchitecture:
        'Sontuoso palazzo eclettico-neobarocco dell’alta borghesia industriale di fine Ottocento con giardino storico retrostante, scalone marmorizzato, stucchi dorati, lampadari in cristallo e sala da ballo-pranzo.',
      visitExperience:
        'Il contrasto fra gli operosi mattoni rossi delle fabbriche di Manufaktura proprio oltre la strada e i saloni dorati del palazzo dei proprietari rende plastica l’intera storia sociale della «Terra Promessa» di Władysław Reymont.'
    },
    highlights: [
      {
        title: 'La Grande Sala da Pranzo e la Sala degli Specchi',
        detail:
          'Con rivestimenti in noce intagliato, grandi tele allegoriche di Samuel Hirszenberg sul soffitto e specchiature dorate rococò, rappresentano gli interni nobiliari-borghesi meglio conservati di tutta Łódź.'
      },
      {
        title: 'Galleria dei Grandi Protagonisti: Arthur Rubinstein, Julian Tuwim e Jan Karski',
        detail:
          'Una sezione commemorativa custodisce il celebre pianoforte a coda Steinway suonato da Arthur Rubinstein, manoscritti di Julian Tuwim, ritratti di Tamara de Lempicka/Katarzyna Kobro e oggetti personali di Jan Karski, l’eroico corriere che denunciò l’Olocausto agli Alleati.'
      },
      {
        title: 'Sotterranei di «Łódź delle Quattro Culture»',
        detail:
          'Mostra permanente dedicata alla convivenza prebellica di polacchi, ebrei, tedeschi e russi che edificarono insieme la città industriale ottocentesca.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore',
      locationAndAccess: 'Ulica Ogrodowa 15, esattamente all’angolo nord-orientale del complesso di Manufaktura.',
      publicTransport: 'Fermate tram Zachodnia / Manufaktura o Ogrodowa a due minuti a piedi (10 minuti in tram dalla stazione Łódź Fabryczna).',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica; chiuso il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto a pagamento (gratuito solitamente il mercoledì per l’esposizione permanente secondo regolamento museale). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum-lodz.pl',
      accessibility: 'Il palazzo storico dispone di ascensore interno installato durante il restauro recente per collegare i piani principali.',
      tips: 'Visitare il palazzo subito prima o dopo l’esplorazione degli ex capannoni di Manufaktura e del contiguo Museo della Fabbrica per cogliere l’intero complesso padronale e operaio di Poznański.',
      practicalSummary:
        'Il Palazzo di Izrael Poznański sorge in ul. Ogrodowa 15 davanti a Manufaktura ed è chiuso di norma il lunedì. Dotato di ascensore per i piani nobili, ospita sia le sale ottocentesche sia le sezioni su Rubinstein e Karski: verificare orari aggiornati, gratuità infrasettimanale e tariffe sul sito ufficiale.'
    },
    curiosities: [
      'Secondo un celebre aneddoto locale di fine Ottocento, quando l’architetto chiese a Izrael Poznański in quale stile desiderasse costruito il palazzo, l’imprenditore avrebbe risposto: «In tutti — posso permettermeli tutti!»',
      'La vicenda della famiglia Poznański e dell’ascesa frenetica dei cotonifici di Łódź ispirò direttamente il celebre romanzo «La Terra Promessa» (Ziemia obiecana) del Premio Nobel Władysław Reymont e l’omonimo film di Andrzej Wajda.'
    ],
    nearbyPlaceIds: ['lodz-manufaktura-piotrkowska', 'lodz-lodz-via-piotrkowska', 'lodz-lodz-museo-dell-arte']
  },
  {
    id: 'lublino-museo-nazionale-unione',
    cityId: 'lublino',
    voivodeshipId: 'lublino',
    nameIt: 'Lublino: Museo Nazionale al Castello (Unione di Lublino di Matejko)',
    namePl: 'Muzeum Narodowe w Lublinie — Zamek Lubelski',
    zone: 'Collina del Castello',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 51.2505,
    lon: 22.5724,
    description: {
      presentation:
        'All’interno delle eleganti sale ottocentesche neogotiche del Castello di Lublino, che custodiscono sul lato orientale anche la celeberrima Cappella della Santissima Trinità affrescata nel Quattrocento, ha sede il Museo Nazionale di Lublino: un percorso artistico e storico di altissimo profilo dominato da uno dei quadri più celebri dell’intera pittura polacca, l’imponente «Unione di Lublino» (Unia lubelska) dipinta da Jan Matejko nel 1869. In una grande sala dedicata alle grandi tele storiche e alla pittura dal XVII al XX secolo, l’enorme dipinto ad olio commemora il trecentesimo anniversario della firma del trattato del 1° luglio 1569 che unì proprio al Castello di Lublino il Regno di Polonia e il Granducato di Lituania nella grande Confederazione polacco-lituana, ritraendo con magistrale tensione psicologica re Sigismondo II Augusto con il crocifisso alzato davanti ai magnati e ai vescovi. Le altre ali della pinacoteca espongono importanti opere fiamminghe e olandesi del Seicento, ritratti nobiliari sarmati, una rara sezione d’arte contemporanea dedicata a Tamara de Lempicka (e al gruppo costruttivista lublinese «Zamek») e una ricca raccolta di arte popolare regionale.',
      historicalContext:
        'Istituito come museo cittadino nel 1906 e trasferito definitivamente nelle sale del Castello di Lublino nel 1957 dopo il lungo uso del complesso come carcere politico russo, tedesco (della Gestapo fino al 1944) e comunista staliniano fino al 1954, l’istituto è stato elevato nel 2020 al rango di Museo Nazionale. Nel giugno 1869 Jan Matejko espose per la prima volta la sua monumentale tela a Cracovia per celebrare il tricentenario dell’Unione del 1569, prima che trovasse dimora definitiva proprio nella città dell’evento storico.',
      artAndArchitecture:
        'Gallerie museali su tre livelli allestite nelle ali neogotiche ottocentesche del Castello di Lublino attorno al mastio romanico e alla trecentesca Cappella della Trinità.',
      visitExperience:
        'Visita ideale da combinare in un’unica mattina dentro il Castello tra gli affreschi bizantino-russi del 1418 nella Cappella, il belvedere sul Donjon e le grandi sale di Jan Matejko e Tamara de Lempicka.'
    },
    highlights: [
      {
        title: '«L’Unione di Lublino» di Jan Matejko (1869)',
        detail:
          'Lunga oltre cinque metri e alta quasi tre, la grande tela storica valeva a Matejko la Legion d’Onore francese: al centro re Sigismondo II Augusto e il cancelliere Jan Zamoyski affiancano i delegati polacchi e lituani riuniti nel solenne giuramento del 1569.'
      },
      {
        title: 'Collezione di Tamara de Lempicka e Avanguardia Polacca',
        detail:
          'Negli ultimi anni il museo di Lublino si è affermato come polo di riferimento in Polonia per la celebre pittrice Art Déco Tamara de Lempicka (i cui legami familiari e la cultura d’origine affondano nell’area), affiancata da Tele di Olga Boznańska e Leon Wyczółkowski.'
      },
      {
        title: 'Galleria dell’Arte Sacra e della Ritrattistica Sarmata',
        detail:
          'Raccoglie icone ortodosse e greco-cattoliche delle terre orientali di confine e sorprendenti ritratti funerari polacchi su peltro (portrety trumienne) dal XVII al XVIII secolo.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (pinacoteca museale + cappella e torre)',
      locationAndAccess: 'Ulica Zamkowa 9 sulla Collina del Castello, subito oltre la Porta Grodzka del centro storico.',
      publicTransport: 'Fermate autobus urbano Brama Krakowska e Plac Zamkowy ai piedi della collina del castello (10 minuti dalla stazione Lublin Główny).',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica con chiusura settimanale il lunedì; la Cappella della Trinità ha ingressi contingentati per motivi microclimatici. Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietto singolo per la Pinacoteca/Museo o biglietto combinato con Cappella della Trinità e Torre (Donjon). Verificare tariffe e giornate gratuite sul sito ufficiale.',
      officialSite: 'https://zamek-lublin.pl',
      accessibility: 'Il museo del castello dispone di ascensore interno per gran parte delle gallerie pittoriche; la salita sulla torre antica (Donjon) comporta scale ripide.',
      tips: 'Acquistare online con anticipo il biglietto combinato che include l’accesso orario alla Cappella della Santissima Trinità insieme alle sale della pinacoteca con il quadro di Matejko.',
      practicalSummary:
        'Il Museo Nazionale al Castello di Lublino domina Plac Zamkowy all’uscita della Città Vecchia ed è chiuso di norma il lunedì. Per ammirare «L’Unione di Lublino» di Matejko insieme alla Cappella della Trinità e alle collezioni permanenti, verificare orari, prenotazioni orarie e prezzi sul sito ufficiale.'
    },
    curiosities: [
      'A differenza dell’Unione dinastica precedente del 1385, l’Unione reale di Lublino del 1569 trasformò Polonia e Lituania in una repubblica nobiliare unitaria con un solo sovrano eletto, un parlamento comune e una moneta comune — uno degli esperimenti federativi più grandi d’Europa.',
      'Proprio ai piedi del Castello di Lublino si stendeva fino al 1942 l’antico quartiere ebraico della città (Podzamcze), raso al suolo dai nazisti durante la liquidazione del ghetto cittadino.'
    ],
    nearbyPlaceIds: ['lublin-lublino-cappella-della-santissima-trinita', 'lublino-castello-trinita', 'lublin-lublino-centro-storico-e-porta-di-cracovi']
  },
  {
    id: 'torun-ratusz-museo',
    cityId: 'torun',
    voivodeshipId: 'cuiavia-pomerania',
    nameIt: 'Toruń: Vecchio Municipio e Galleria d’Arte Gotica',
    namePl: 'Ratusz Staromiejski — Muzeum Okręgowe w Toruniu',
    zone: 'Città Vecchia (Stare Miasto)',
    type: 'museo',
    stars: 2,
    categories: ['artistico', 'storico'],
    unesco: {
      officialName: 'Città medievale di Toruń',
      year: 1997,
      criterion: 'Criterio (ii)(iv) — uno dei più grandiosi municipi gotici anseatici d’Europa nel cuore del Rynek Staromiejski.',
    },
    lat: 53.0103,
    lon: 18.6048,
    description: {
      presentation:
        'Al centro del quadrangolare Rynek Staromiejski di Toruń, la monumentale massa rettangolare in mattoni rossi del Vecchio Municipio (Ratusz Staromiejski) forma uno degli esempi più maestosi e integri di architettura civile gotica baltica dell’intera Europa settentrionale. Progettato verso la fine del Trecento dal maestro Andrzej per riunire sotto un unico tetto le sale del consiglio, il tribunale, l’archivio, le botteghe dei panni e le cantine del vino, fu sopraelevato all’inizio del Seicento in elegante stile manierista da Antoni van Obberghen con torrette angolari e timpani scolpiti attorno all’antico cortile interno, mentre all’angolo svetta l’alta torre campanaria quadrata di quaranta metri costruita sul modello dei beffroi fiamminghi. Oggi sede centrale del Museo Distrettuale di Toruń, custodisce al pianoterra una preziosa collezione di arte sacra gotica medievale (tra cui celebri vetrate trecentesche originali della regione e sculture di «Madonne Belle»), la Sala Reale con il ritratto autentico cinquecentesco di Niccolò Copernico e un’ampia galleria di pittura polacca dal Settecento al Novecento con tele di Jan Matejko, Stanisław Witkiewicz e Konrad Krzyżanowski.',
      historicalContext:
        'Eretto tra il 1391 e il 1399 su decreto del consiglio cittadino sotto la signoria teutonica inglobando un torrione preesistente del XIII secolo, il Municipio di Toruń ospitò assemblee storiche fondamentali tra cui la firma della Seconda Pace di Toruń (1466) e la morte improvvisa di re Giovanni I Alberto nel 1501. Nel 1602–1603 Antoni van Obberghen aggiunse il secondo piano rispettando perfettamente l’armonia gotica in laterizio e integrando sul calendario dell’edificio i simboli solari dei 365 giorni e delle 52 settimane. Scampato intatto alle distruzioni del 1945, ospita dal dopoguerra le collezioni principali del Museo Civico.',
      artAndArchitecture:
        'Grande palazzo municipale quadrilatero in mattoni rossi a quattro ali attorno a corte interna, con alte arcate cieche a sesto acuto sul modello dei tessili fiamminghi di Bruges e Ypres, e torre panoramica gotica.',
      visitExperience:
        'Visita ideale all’inizio del soggiorno a Toruń per ammirare il celebre ritratto di Copernico nella Sala Reale, le preziose vetrate medievali e il panorama dai quaranta metri della torre sul fiume Vistola.'
    },
    highlights: [
      {
        title: 'Galleria d’Arte Gotica della Pomerania e Vetrate Medievali',
        detail:
          'Nella grande ala gotica inferiore sono esposti rari pannelli di vetrate istoriate trecentesche provenienti dalle chiese di Toruń e Chełmno, reliquiari e splendide sculture policrome della scuola slesiano-pomerana.'
      },
      {
        title: 'Sala Reale e Ritratto Cinquecentesco di Niccolò Copernico',
        detail:
          'Al piano superiore la Sala dei Consiglieri conserva il celebre ritratto del giovane astronomo dipinto nel XVI secolo (uno dei più antichi e fedeli esistenti al mondo) accanto a ritratti dei re polacchi da Sigismondo III Vasa a Sobieski.'
      },
      {
        title: 'Torre del Municipio con 190 Gradini sulla Vistola',
        detail:
          'La salita alla piattaforma sulla cima della torre medievale permette di leggere con perfetta chiarezza la pianta a scacchiera UNESCO della Città Vecchia e della Città Nuova fino al nastro ampio della Vistola.'
      }
    ],
    practical: {
      recommendedTime: '1,5 ore (museo + salita in torre)',
      locationAndAccess: 'Rynek Staromiejski 1, esattamente al centro della Piazza del Mercato della Città Vecchia.',
      publicTransport: '10 minuti a piedi dalla stazione Toruń Miasto o 15 minuti in autobus urbano dalla stazione principale Toruń Główny.',
      openingHoursNote: 'Aperto solitamente dal martedì alla domenica (chiuso il lunedì; la torre può avere orari stagionali ridotti in inverno). Verificare sul sito ufficiale.',
      ticketsNote: 'Biglietti singoli per il Museo e per la Torre Panoramica o abbonamento cumulativo del Museo Distrettuale di Toruń (valido anche per la Casa di Copernico). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeum.torun.pl',
      accessibility: 'Il cortile e la galleria al piano terra dispongono di accessi facilitati e ascensore tra i piani museali principali; la salita sulla torre storica avviene esclusivamente per scale.',
      tips: 'Combinare la visita al Municipio con l’acquisto del biglietto cumulativo che comprende anche la vicina Casa Natale di Niccolò Copernico in ul. Kopernika.',
      practicalSummary:
        'Il Vecchio Municipio domina il centro pedonale dello Stary Rynek di Toruń ed è chiuso generalmente il lunedì. Ospita sia la pinacoteca gotica e il celebre ritratto di Copernico sia l’accesso alla torre panoramica: verificare orari stagionali e tariffe cumulative sul sito ufficiale del Museo di Toruń.'
    },
    curiosities: [
      'L’architettura stessa del Municipio di Toruń funge da gigantesco calendario simbolico in pietra e mattoni: secondo la tradizione locale, possiede tante finestre quanti sono i giorni dell’anno (365), tante grandi sale quanti i mesi (12), tante porte quante le settimane (52) e quattro torrette quante sono le stagioni.',
      'Proprio davanti all’angolo sud-orientale del Municipio sorge dal 1853 la celebre statua bronzea di Niccolò Copernico con l’astrolabio in mano.'
    ],
    nearbyPlaceIds: ['torun-citta-medievale', 'torun-torun-casa-di-copernico', 'torun-torun-cattedrale-di-san-giovanni']
  },

  // ============================================================================
  // COMPLEMENTI UNESCO, PARCHI NAZIONALI E ARCHITETTURA LIGNEA (6 LUOGHI)
  // ============================================================================
  {
    id: 'ojcow-parco-nazionale',
    cityId: 'cracovia',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Parco Nazionale di Ojców (Dolina Prądnika)',
    namePl: 'Ojcowski Park Narodowy',
    zone: 'Dintorni sulla Vistola',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale', 'storico'],
    lat: 50.2094,
    lon: 19.8292,
    description: {
      presentation:
        'A soli venti chilometri a nord-ovest dal centro di Cracovia, incassato nelle gole spettacolari scavate dal torrente Prądnik nell’altopiano calcareo di Cracovia-Częstochowa, il Parco Nazionale di Ojców (Ojcowski Park Narodowy) è il più piccolo parco nazionale della Polonia ma uno dei più densi e fiabeschi per concentrazione di formazioni carsiche, grotte, castelli medievali e biodiversità. Tra pareti bianche alte decine di metri s’innalzano curiose guglie naturali scolpite dall’erosione — su tutte l’iconica «Clava di Ercole» (Maczuga Herkulesa), un monolite alto venticinque metri più stretto alla base che alla sommità, e la Porta di Cracovia (Brama Krakowska) — affiancate da oltre quattrocento grotte carsiche abitate da sedici specie di pipistrelli, tra cui la celebre Grotta di Łokietek dove secondo la leggenda si nascose re Ladislao il Breve. Il paesaggio è coronato dai due storici manieri del «Sentiero dei Nidi d’Aquila»: le rovine gotiche del castello di Ojców e lo splendido castello rinascimentale perfettamente conservato di Pieskowa Skała con le sue logge porticate e la celebre cappella sull’acqua.',
      historicalContext:
        'Abitata già nel Paleolitico dai cacciatori di mammut nelle grotte di Ciemna e Koziarnia, la valle fu fortificata nel XIV secolo da re Casimiro III il Grande lungo il confine con la Slesia boema erigendo il castello di Ojców (chiamato «Ociec» in memoria delle peripezie del padre Ladislao il Breve) e la roccaforte di Pieskowa Skała. Istituito nel gennaio 1956 come sesto parco nazionale polacco, tutela oggi circa ventuno chilometri quadrati di canyon carsici.',
      artAndArchitecture:
        'Canyon fluviale giurassico scavato nel calcare bianco con castello rinascimentale porticato di Pieskowa Skała (XVI secolo), rovine trecentesche di Ojców e la pittoresca Cappella sull’Acqua (Kaplica na Wodzie) costruita nel 1901 su pilastri sopra il torrente.',
      visitExperience:
        'Escursione di una giornata ideale da Cracovia percorrendo a piedi o in bicicletta la strada chiusa al traffico della valle del Prądnik fra castelli, falesie bianche, allevamenti storici di trote e grotte visitabili.'
    },
    highlights: [
      {
        title: 'Castello di Pieskowa Skała e la «Clava di Ercole»',
        detail:
          'Arroccato sopra una rupe calcarea, il castello rinascimentale custodisce un raffinato cortile a logge e una filiale museale del Castello Reale del Wawel; ai suoi piedi svetta la celebre guglia calcarea inversa di Maczuga Herkulesa.'
      },
      {
        title: 'Grotta di Łokietek (Jaskinia Łokietka) e Porta di Cracovia',
        detail:
          'Lunga oltre trecento metri sotto il monte Chełmowa, la cavità carsica mostra stalattiti e camere buie legate al nascondiglio trecentesco di Ladislao I; a fondovalle si attraversa l’arco roccioso naturale della Brama Krakowska.'
      },
      {
        title: 'Cappella sull’Acqua e Rovine del Castello di Ojców',
        detail:
          'Secondo la tradizione locale la graziosa chiesetta lignea fu costruita direttamente sopra le acque del Prądnik nel 1901 per aggirare un divieto dello zar che proibiva nuove chiese «sulla terra di Ojców».'
      }
    ],
    practical: {
      recommendedTime: 'Mezza giornata – 1 giornata intera',
      locationAndAccess: 'Valle di Ojców / Pieskowa Skała, circa 22 km a nord-ovest del centro di Cracovia lungo la strada 94 o 794.',
      publicTransport: 'Autobus pubblici diretti della linea extraurbana LR0 o minibus regionali da Cracovia (Dworzec Główny / Kleparz) verso Ojców e Skała (partenze più frequenti nei weekend estivi).',
      openingHoursNote: 'I sentieri della valle e le formazioni rocciose esterne sono sempre accessibili; Grotte di Łokietek e Ciemna, Castello di Ojców e Museo di Pieskowa Skała aprono stagionalmente da aprile a ottobre/novembre (chiusura settimanale del Castello di Pieskowa Skała di norma il lunedì). Verificare sui siti ufficiali.',
      ticketsNote: 'L’ingresso alla valle e ai sentieri del Parco Nazionale è gratuito; biglietti separati per le grotte visitabili con guida, per le rovine di Ojców e per gli interni di Pieskowa Skała. Verificare sul sito ufficiale.',
      officialSite: 'https://opn.gov.pl',
      accessibility: 'La strada asfaltata di fondovalle lungo il torrente Prądnik tra Ojców e la Porta di Cracovia è pianeggiante e interamente accessibile; l’accesso alle grotte carsiche e alle scale dei castelli comporta gradini e umidità.',
      tips: 'Provare lungo il torrente le celebri trote di Ojców (Pstrąg Ojcowski) allevate in acque pure sorgive secondo la tradizione di fine Ottocento e indossare una giacca leggera per entrare nelle grotte a 7–8 °C.',
      practicalSummary:
        'Il Parco Nazionale di Ojców si trova a mezz’ora da Cracovia con passeggiate libere e gratuite tutto l’anno lungo l’asse pianeggiante della Valle del Prądnik. Per visitare la Grotta di Łokietek, la Grotta Ciemna e il Castello di Pieskowa Skała verificare aperture stagionali, giornate di chiusura e tariffe sui siti ufficiali del parco e del Wawel.'
    },
    curiosities: [
      'La leggenda narra che un ragno tesse una fitta ragnatela davanti all’ingresso della Grotta di Łokietek subito dopo che vi si rifugiò il futuro re Ladislao il Breve, ingannando così gli inseguitori boemi convinti che nessuno vi fosse entrato di recente.',
      'Proprio la piccola Cappella sull’Acqua sopra il torrente nacque nel 1901 sfruttando un’antica ex struttura termale grazie all’astuzia di edificare su pilastri nell’alveo del fiume anziché «sulla terra».'
    ],
    nearbyPlaceIds: ['krk-rynek-glowny', 'wieliczka-miniera', 'krk-tyniec']
  },
  {
    id: 'malopolska-chiese-legno',
    cityId: 'tarnow',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Chiese in legno della Piccola Polonia meridionale (UNESCO)',
    namePl: 'Drewniane kościoły południowej Małopolski',
    zone: 'Chiese in legno e Santuari della Piccola Polonia',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    unesco: {
      officialName: 'Chiese in legno della Piccola Polonia meridionale',
      year: 2003,
      criterion: 'Criterio (iii)(iv) — sei chiese cattoliche rurali tardo-medievali e moderne in tronchi a incastro (Dębno, Binarowa, Lipnica Murowana, Sękowa, Blizne, Haczów).',
    },
    lat: 49.4659,
    lon: 20.2116,
    description: {
      presentation:
        'Sparse tra le vallate verdi precarpatiche della Piccola Polonia meridionale e della Precarpazia occidentale, le sei antiche chiese cattoliche rurali iscritte dal 2003 nella Lista del Patrimonio Mondiale UNESCO — Dębno Podhalańskie, Lipnica Murowana, Binarowa, Sękowa, Haczów e Blizne — costituiscono i più antichi e preziosi capolavori di architettura sacra lignea dell’Europa centrale. Erette tra la fine del XIV e il XVI secolo con massicci tronchi di abete rosso e larice tagliati ad ascia e incastrati agli angoli senza l’uso di chiodi metallici strutturali (tecnica a blockbau / «zrąb»), queste chiese traducono in legno caldo le proporzioni verticali, i contrafforti e i ripidi tetti a scandole spioventi del gotico in pietra. L’apice dell’incanto si coglie varcando la soglia: sotto le capriate a vista risplendono rarissimi cicli pittorici a tempera tardo-medievali direttamente sulle tavole — celeberrima la policromia quattrocentesca di Dębno con oltre settantasette motivi geometrici, animali e floreali intatti dal 1500 — insieme ad altari gotici e cassepanche policrome.',
      historicalContext:
        'Edificate principalmente tra il 1388 (Haczów, considerata la più antica chiesa gotica in legno sopravvissuta del gruppo) e il 1520 con il mecenatismo congiunto delle parrocchie di villaggio e della piccola nobiltà rurale, queste chiese protessero per secoli le comunità carpatiche con ampi porticati esterni («soboty») in cui i fedeli provenienti da lontano riparavano cavalli e sostavano durante le funzioni. Risparmiate miracolosamente da incendi e guerre — e solo parzialmente danneggiate e poi restaurate a Sękowa nel 1915 — formano il fulcro del celebre Itinerario dell’Architettura Lignea della Piccola Polonia.',
      artAndArchitecture:
        'Architettura sacra gotica rurale in tronchi di conifere con alti tetti di scandole di larice che scendono ad abbracciare i portici perimetrali «soboty», torri campanarie lignee a pareti inclinate (izbice) e interni ricoperti di pitture a tempera medievali e rinascimentali.',
      visitExperience:
        'Scoprire Dębno Podhalańskie (vicino al Lago di Czorsztyn sulla strada verso i Pieniny) o Binarowa e Sękowa nei dintorni di Tarnów/Gorlice regala un’esperienza di silenzio rurale indimenticabile.'
    },
    highlights: [
      {
        title: 'Chiesa di San Michele Arcangelo a Dębno Podhalańskie (c. 1490)',
        detail:
          'Il gioiello più famoso dell’intero gruppo UNESCO: costruita interamente con incastri lignei senza chiodi di ferro, custodisce la più completa policromia tardogotica lignea d’Europa (33 colori naturali vegetali e minerali intatti dal 1500) e uno xilofono medievale originale.'
      },
      {
        title: 'Chiese di Lipnica Murowana e Binarowa (Presso Tarnów e Gorlice)',
        detail:
          'A San Leonardo di Lipnica Murowana (XV secolo) il soffitto piano dipinto e il pilastro centrale di quercia — che secondo la tradizione regge l’intera struttura su una statua pagana rovesciata — convivono con splendide pale d’altare; a Binarowa la navata è interamente rivestita di pitture barocche e gotiche.'
      },
      {
        title: 'Haczów, Blizne e Sękowa nella Precarpazia e nei Bassi Beskidi',
        detail:
          'Haczów vanta la navata lignea trecentesca più ampia conservata, mentre Sękowa colpisce dall’esterno per l’ampiezza spettacolare dei porticati coperti a scandole che le valsero il soprannome di «Perla dei Beskidi».'
      }
    ],
    practical: {
      recommendedTime: '45 minuti per ciascuna chiesa (itinerario di 1 giorno in auto per visitare 2–3 chiese della zona)',
      locationAndAccess: 'Siti sparsi lungo i territori meridionali: Dębno Podhalańskie (circa 80 km a sud di Cracovia verso i Pieniny), Lipnica Murowana (60 km a sud-est di Cracovia), Binarowa e Sękowa (presso Gorlice), Blizne e Haczów (presso Krosno).',
      publicTransport: 'Raggiungibili più agevolmente in auto lungo il percorso segnalato «Szlak Architektury Drewnianej»; autobus locali collegano Nowy Targ a Dębno o Tarnów/Gorlice a Binarowa.',
      openingHoursNote: 'Aperture turistiche interne regolari soprattutto da maggio a settembre/ottobre grazie ai custodi locali dell’Itinerario dell’Architettura Lignea; negli altri mesi la visita interna è spesso su appuntamento telefonico. Verificare sul sito ufficiale.',
      ticketsNote: 'L’ingresso esterno ai sagrati è gratuito; l’accesso guidato all’interno richiede solitamente un piccolo contributo volontario o biglietto modico per la conservazione parrocchiale. Verificare sul sito ufficiale.',
      officialSite: 'https://www.drewniana.malopolska.pl',
      accessibility: 'I sagrati esterni e gli ingressi hanno in genere solo bassi gradini lignei o soglie storiche d’epoca.',
      tips: 'Organizzare le tappe tra maggio e settembre quando le chiese del circuito «Otwarty Szlak» offrono guide volontarie gratuite in orari fissi dal giovedì alla domenica (spesso anche con spiegazioni cartacee in diverse lingue).',
      practicalSummary:
        'Le sei chiese lignee UNESCO sorgono in piccoli villaggi rurali della Piccola Polonia meridionale e della Precarpazia (tra cui Dębno Podhalańskie e Binarowa) ed è ideale visitarle in auto seguendo la segnaletica marrone «Szlak Architektury Drewnianej». Per verificare orari stagionali d’apertura interna e contatti dei custodi consultare il sito ufficiale.'
    },
    curiosities: [
      'A Dębno Podhalańskie la chiesa possiede ancora un rarissimo strumento musicale quattrocentesco chiamato «cymbałki» formato da tavolette di legno di larice accordate a mano, su cui talvolta i custodi suonano brevi melodie tradizionali.',
      'Le chiese di Blizne e Haczów — pur trovandosi oggi amministrativamente nel Voivodato della Precarpazia — appartengono storicamente all’antica Piccola Polonia e condividono il medesimo riconoscimento UNESCO del 2003.'
    ],
    nearbyPlaceIds: ['kalwaria-zebrzydowska', 'tatra-morskie-oko', 'carpazi-tserkvas']
  },
  {
    id: 'carpazi-tserkvas',
    cityId: 'bieszczady-sanok',
    voivodeshipId: 'precarpazia',
    nameIt: 'Tserkvas in legno dei Carpazi (UNESCO)',
    namePl: 'Drewniane cerkwie regionu karpackiego w Polsce i na Ukrainie',
    zone: 'Monti Bieszczady e Alta Valle del San',
    type: 'chiesa',
    stars: 2,
    categories: ['religioso', 'artistico'],
    unesco: {
      officialName: 'Tserkvas in legno della regione dei Carpazi in Polonia e Ucraina',
      year: 2013,
      criterion: 'Criterio (iii)(iv) — sedici chiese lignee orientali (otto in Polonia e otto in Ucraina) erette dalle comunità Bojki, Łemki, Hutsul e di frontiera nei secoli XVI–XIX.',
      transnational: 'Sito transnazionale condiviso tra Polonia (8 siti in Precarpazia e Piccola Polonia) e Ucraina (8 siti).'
    },
    lat: 49.2121,
    lon: 22.6852,
    description: {
      presentation:
        'Adagiate sulle alture silenziose tra boschi e vecchi cimiteri di pietra lungo le vallate dei Carpazi polacchi — dai Monti Bieszczady al Basso Beskido fino al margine del Roztocze — le otto tserkvas lignee iscritte dal 2013 nella Lista del Patrimonio Mondiale UNESCO raccontano con straordinaria intensità l’anima multiculturale orientale di queste terre di frontiera. Costruite tra il XVI e il XIX secolo in tronchi orizzontali con tecniche di carpenteria popolare tradizionale delle popolazioni rutene dei Bojki (Smolnik e Turzańsk), dei Łemki (Kwiatoń, Owczary, Brunary, Powroźnik) e della tradizione di Halicz-Podolia (Radruż e Chotyniec), queste chiese greco-cattoliche e ortodosse colpiscono per l’armonia organica delle coperture a bulbo rivestite di scandole lignee, le alte cupole piramidali a tre o più ordini e gli interni raccolti dominati da splendide iconostasi intagliate e dorate. A Smolnik sul San — una delle chiese Bojki più pure sopravvissute al mondo — la sagoma solitaria della tserkva su una radura circondata da tigli secolari riassume l’intera poesia solitaria dei Bieszczady.',
      historicalContext:
        'Erette principalmente tra il Cinquecento e l’Ottocento dalle comunità rurali di rito bizantino allora integrate nella Confederazione polacco-lituana e poi nella Galizia asburgica, molte tserkvas dei Carpazi furono abbandonate o trasformate dopo le deportazioni forzate seguite alla Seconda guerra mondiale e all’Operazione Vistola del 1947. Grazie alla tutela patrimoniale e al ritorno di parte delle comunità greco-cattoliche, ortodosse e cattoliche romane locali, gli otto gioielli sul lato polacco (insieme agli otto omologhi ucraini) hanno ottenuto il riconoscimento UNESCO transnazionale.',
      artAndArchitecture:
        'Architettura sacra lignea di rito orientale tripartita lungo l’asse est-ovest (nartece/babiniec, navata, santuario/prezbiterium) coperta da cupole a cipolla o piramidali a falde di scandole lignee su telaio ad incastro («zrąb»), cinta spesso da muretti di pietra e campanili isolati.',
      visitExperience:
        'Un pellegrinaggio laico fra piccole radure panoramiche dei Carpazi che emoziona soprattutto visitando la cerkiew di Smolnik nei Bieszczady e gli esemplari di Kwiatoń e Radruż.'
    },
    highlights: [
      {
        title: 'Chiesa di San Michele Arcangelo a Smolnik (Bieszczady)',
        detail:
          'Costruita nel 1791 e situata su una collina isolata sopra il fiume San dove un tempo sorgeva il villaggio scomparso, è il modello più puro e fotografato dello stile Bojko a tre cupole piramidali rivestite di scandole grigie.'
      },
      {
        title: 'Chiese di Kwiatoń, Owczary e Turzańsk (Stile Łemko e Bojko Orientale)',
        detail:
          'Nel Basso Beskido, Kwiatoń incanta con la sequenza verticale di tre torri degradanti verso il presbiterio e l’iconostasi barocco-ottocentesca intatta; Turzańsk conserva invece cinque cupole a bulbo e il campanile ligneo.'
      },
      {
        title: 'Chiesa di Santa Parasceve a Radruż e Chotyniec (Frontiera Orientale)',
        detail:
          'Eretta alla fine del XVI secolo con cinta fortificata e tetto a scandole ripidissimo, la cerkiew di Radruż presso Horyniec è tra le più antiche architetture sacre lignee orientali dell’intera Polonia.'
      }
    ],
    practical: {
      recommendedTime: '30–45 minuti per ciascuna chiesa (itinerario diffuso nei Bieszczady o lungo il Basso Beskido)',
      locationAndAccess: 'Smolnik e Turzańsk nel settore dei Bieszczady (Precarpazia meridionale); Radruż e Chotyniec presso il confine orientale; Kwiatoń, Owczary, Brunary e Powroźnik fra Gorlice e Krynica (Piccola Polonia).',
      publicTransport: 'Località rurali difficilmente servite dai trasporti pubblici frequenti; l’auto propria o a noleggio è fortemente consigliata per collegare i diversi villaggi.',
      openingHoursNote: 'Gli esterni e i piccoli cimiteri cintati sono sempre visibili tutto l’anno; gli interni aprono in fasce diurne durante la stagione estiva (maggio–settembre) o su richiesta presso i custodi parrocchiali locali. Verificare sui siti regionali ufficiali.',
      ticketsNote: 'Visita esterna sempre gratuita; l’accesso guidato agli interni prevede spesso un piccolo contributo per la manutenzione parrocchiale (Radruż fa parte del Museo di Kresy a Lubaczów con biglietteria dedicata). Verificare sul sito ufficiale.',
      officialSite: 'https://podkarpackie.travel',
      accessibility: 'I sentieri sui prati d’accesso (come la breve salita erbosa di Smolnik) possono essere in leggera pendenza e non pavimentati.',
      tips: 'Se si viaggia nei Monti Bieszczady verso Ustrzyki Górne, inserire una sosta di mattina presto o al tramonto alla collina di Smolnik, oppure visitare il grande Museo all’aperto (Skansen) di Sanok che espone un intero villaggio Bojko-Łemko.',
      practicalSummary:
        'Le otto Tserkvas UNESCO dei Carpazi in territorio polacco (tra cui Smolnik, Turzańsk, Radruż e Kwiatoń) sono disperse fra Bieszczady, Basso Beskido e Precarpazia orientale. Gli esterni sono visitabili liberamente in qualsiasi giorno; per gli orari di apertura interna stagionale o visite guidate parrocchiali verificare sul portale turistico ufficiale della Precarpazia o della Piccola Polonia.'
    },
    curiosities: [
      'A Radruż la cinta muraria in pietra attorno alla tserkva cinquecentesca non aveva solo funzione simbolica: fungeva da vero rifugio fortificato per gli abitanti durante le frequenti incursioni tartare lungo i valichi carpatici.',
      'In quasi tutte le tserkvas sopravvissute nella regione di Kwiatoń e Owczary coesistono oggi in pace celebrazioni cattoliche e greco-cattoliche o ortodosse grazie alla tutela comune.'
    ],
    nearbyPlaceIds: ['bieszczady-parco', 'bieszc-sanok-museo-all-aperto', 'malopolska-chiese-legno']
  },
  {
    id: 'biebrza-parco',
    cityId: 'biebrza',
    voivodeshipId: 'podlachia',
    nameIt: 'Parco Nazionale della Biebrza',
    namePl: 'Biebrzański Park Narodowy',
    zone: 'Valle della Biebrza e Goniądz',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    lat: 53.4792,
    lon: 22.6347,
    description: {
      presentation:
        'Esteso per oltre cinquantanovemila ettari lungo le ampie anse pigre del fiume Biebrza nella Podlachia nord-occidentale, il Parco Nazionale della Biebrza (Biebrzański Park Narodowy) è il più vasto parco nazionale dell’intera Polonia e protegge il maggior complesso continuo di torbiere basse naturali, prati alluvionali e paludi intatte dell’Europa centrale e occidentale. Soprannominato «l’Amazzonia polacca» dai naturalisti europei, questo territorio primordiale privo di sbarramenti fluviali si trasforma ogni primavera in un immenso lago poco profondo lungo decine di chilometri su cui fanno sosta centinaia di migliaia di oche, anatre, gru, aquile anatraie maggiori, combattenti e rarissimi forapaglie pagliarini. Oltre all’eccezionale ricchezza ornitologica — che conta oltre duecentosettanta specie censite — il parco è la patria per eccellenza dell’alce europeo (łoś), che conta qui la popolazione naturale più numerosa della Polonia, osservabile spesso all’alba lungo la celebre «Strada degli Alci» (Carska Droga) e dalle passerelle lignee che attraversano le paludi presso Osowiec-Twierdza.',
      historicalContext:
        'Risparmiate dalle grandi bonifiche agricole del XIX e XX secolo anche grazie alla presenza della gigantesca fortezza zarista di Osowiec (eretta fra il 1882 e il 1892 lungo la linea ferroviaria Białystok-Ełk-Königsberg, celebre per l’eroica difesa del 1915 passata alla storia come «L’Attacco dei Morti»), le paludi della Biebrza divennero nel 1993 il diciannovesimo parco nazionale polacco e sono tutelate dalla Convenzione internazionale Ramsar sulle zone umide.',
      artAndArchitecture:
        'Paesaggio fluviale e palustre pianeggiante attrezzato con passerelle ecologiche sospese in legno sopra le torbiere, torri panoramiche di birdwatching (Gugny, Barwik, Długa Luka) e i ruderi maestosi della ottocentesca Fortezza di Osowiec.',
      visitExperience:
        'Un paradiso di pace per il turismo lento: albe silenziose con il binocolo sulle passerelle di legno, escursioni guidate in canoa o zattera sul fiume Biebrza e visita ai forti militari nel bosco.'
    },
    highlights: [
      {
        title: 'Passerelle Ecologiche di Osowiec-Twierdza, Carska Droga e Długa Luka',
        detail:
          'La lunga passerella lignea «Długa Luka» sopra il bacino rosso di Bagno Ławki permette di camminare a piedi asciutti nel cuore delle torbiere, mentre lungo l’antica strada militare zarista «Carska Droga» è frequente avvistare gli alci all’imbrunire.'
      },
      {
        title: 'Osservazione Avifauna e Migrazioni Primaverili sul Bacino',
        detail:
          'Tra aprile e maggio le torri di legno attorno a Burzyn, Gugny e Barwik offrono uno degli spettacoli ornitologici più importanti d’Europa tra danze nuziali dei combattenti e stormi di gru cenerine.'
      },
      {
        title: 'Fortezza Ottocentesca di Osowiec (Twierdza Osowiec)',
        detail:
          'Immersi nella foresta subito accanto alla sede del Parco, i bastioni e le casematte in mattoni della fortezza di confine dell’Impero Russo raccontano una pagina drammatica della Prima guerra mondiale.'
      }
    ],
    practical: {
      recommendedTime: '1–2 giorni (consigliati binocolo, repellente antizanzare in estate e calzature impermeabili)',
      locationAndAccess: 'Centro Educativo del Parco a Osowiec-Twierdza 8 (presso Goniądz), circa 50 km a nord-ovest di Białystok sulla strada nazionale 65.',
      publicTransport: 'Treni regionali Polregio diretti da Białystok fino alla stazione Osowiec esattamente a due passi dal Centro Visite e dai sentieri del parco (circa 45 minuti).',
      openingHoursNote: 'I sentieri segnalati e le passerelle sono accessibili dall’alba al tramonto tutti i giorni dell’anno; il Centro Educativo e la visita interna guidata ai forti di Osowiec seguono orari diurni con apertura ridotta invernale. Verificare sul sito ufficiale.',
      ticketsNote: 'È richiesto il biglietto giornaliero o plurigiornaliero d’ingresso ai sentieri del Parco Nazionale (acquistabile online tramite sistema eParki o al centro visite di Osowiec). Verificare sul sito ufficiale.',
      officialSite: 'https://www.biebrza.org.pl',
      accessibility: 'Alcuni tratti delle nuove passerelle lignee presso Osowiec e la torre di osservazione di Burzyn dispongono di rampe accessibili senza barriere.',
      tips: 'Organizzare una gita guidata all’alba tra marzo e maggio per la massima visibilità degli alci e degli uccelli migratori prima che la vegetazione alta dei canneti cresca a giugno.',
      practicalSummary:
        'Il Parco Nazionale della Biebrza ha il suo punto d’accesso ideale a Osowiec-Twierdza, raggiungibile in appena quarantacinque minuti di treno da Białystok. I sentieri sono aperti tutto l’anno dall’alba al tramonto previo acquisto del biglietto d’ingresso al parco; verificare condizioni dei sentieri in piena primaverile e visite alla Fortezza sul sito ufficiale.'
    },
    curiosities: [
      'Il nome stesso del fiume «Biebrza» deriva dall’antico termine baltico-slavo indicante il castoro (bóbr), specie reintrodotta con grande successo nel parco fin dagli anni Quaranta.',
      'La fortezza di Osowiec fu l’unica grande fortezza russa nella Prima guerra mondiale a non essere mai espugnata direttamente sul campo dall’esercito tedesco, resistendo a mesi di assedio d’artiglieria pesante e perfino a un attacco con gas tossici nel 1915.'
    ],
    nearbyPlaceIds: ['tykocin-sinagoga', 'bialystok-palazzo-branicki', 'august-augustow-canale-di-augustow']
  },
  {
    id: 'ujscie-warty-parco',
    cityId: 'gorzow-wielkopolski',
    voivodeshipId: 'lubusz',
    nameIt: 'Parco Nazionale di Ujście Warty',
    namePl: 'Park Narodowy „Ujście Warty”',
    zone: 'Parco Nazionale di Ujście Warty',
    type: 'parco-nazionale',
    stars: 2,
    categories: ['ambientale'],
    lat: 52.5961,
    lon: 14.7069,
    description: {
      presentation:
        'Esteso alla confluenza fra i fiumi Warta, Postomia e Oder lungo il confine occidentale della Polonia presso il villaggio di Słońsk e Kostrzyn nad Odrą, il Parco Nazionale di Ujście Warty (istituito nel 2001) è il più giovane parco nazionale del Paese ma uno dei santuari ornitologici più spettacolari dell’intera Europa centrale. Gli oltre ottomila ettari di pascoli golenali, canali intrecciati, canneti e prati allagati ciclicamente dalle piene — dove le escursioni naturali dell’acqua superano anche i quattro metri tra inverno e estate — formano la cosiddetta «Repubblica degli Uccelli». Qui sostano o nidificano oltre duecentoottanta specie di volatili, tra cui migliaia di gru cenerine, cigni selvatici, oche granaiola e lombardella, aquile di mare, pittime reali e pivieri dorati. Lungo la celebre «Betonówka» (l’antica strada militare rialzata verso il forte) e i sentieri naturalistici «Ptasim Szlakiem» attrezzati con capanni di avvistamento e torri panoramiche in legno si assiste al tramonto allo spettacolare rientro di decine di migliaia di stormi verso i dormitori acquatici.',
      historicalContext:
        'Nel XVIII secolo i tecnici prussiani di Federico il Grande tentarono di bonificare e canalizzare la piana palustre alla foce della Warta attraverso dighe e canali di drenaggio, lasciando tuttavia intatto il settore di polder alluvionale della cosiddetta zona di Słońsk. Dichiarata riserva naturale nel 1977 e protetta dalla Convenzione Ramsar nel 1984, la piana è divenuta Parco Nazionale della Polonia il 1° luglio 2001.',
      artAndArchitecture:
        'Vasta pianura deltizia interna fluviale solcata da canali naturali e polder allagabili, servita dal moderno Centro Educativo naturalistico a Chyrzyno, passerelle lignee, capanni mimetici («czatownie») e torri osservative panoramiche.',
      visitExperience:
        'Un vero teatro naturale all’aperto particolarmente magico in autunno (ottobre–novembre) e a inizio primavera (marzo–aprile), quando i tramonti infiammano gli specchi d’acqua popolati da migliaia di oche e gru.'
    },
    highlights: [
      {
        title: 'Sentiero «Ptasim Szlakiem» (Betonówka) nella Zona di Słońsk',
        detail:
          'Lungo due chilometri su terrapieno rialzato all’interno dei prati alluvionali, conduce a due piattaforme osservative perfette per scorgere con il binocolo cigni, anatre tuffatrici e aquile di mare posate sui salici.'
      },
      {
        title: 'Torri di Avvistamento a Chyrzyno e Czarnowo',
        detail:
          'Nei pressi del nuovo Centro Educativo di Chyrzyno, brevi percorsi didattici e torri panoramiche introducono all’ecologia fluviale prima di affacciarsi sui grandi canneti della confluenza.'
      },
      {
        title: 'Raduni Autunnali e Primaverili di Oche, Gru e Aquile di Mare',
        detail:
          'Tra ottobre e novembre il parco ospita fino a duecentomila uccelli acquatici in migrazione contemporanea, creando all’alba e al tramonto un concerto naturale indimenticabile nella nebbia fluviale.'
      }
    ],
    practical: {
      recommendedTime: '2–3 ore (sentieri da Chyrzyno o Słońsk)',
      locationAndAccess: 'Sede del Parco a Chyrzyno 1 presso Kostrzyn nad Odrą (strada nazionale 22 fra Gorzów Wielkopolski e il confine tedesco); ingresso alla Betonówka da Słońsk.',
      publicTransport: 'Treni regionali fino a Kostrzyn nad Odrą da Gorzów Wielkopolski o Stettino (poi circa 4 km a piedi/in bicicletta o taxi fino a Chyrzyno); autobus locali verso Słońsk.',
      openingHoursNote: 'I sentieri naturali del Parco sono aperti dall’alba al tramonto tutto l’anno (alcuni tratti secondari possono risultare allagati nei periodi di piena alta); il Centro Educativo di Chyrzyno chiude solitamente il lunedì. Verificare sul sito ufficiale.',
      ticketsNote: 'L’accesso alle aree e ai sentieri principali del parco è in genere gratuito o soggetto a modico biglietto per il centro espositivo di Chyrzyno. Verificare sul sito ufficiale.',
      officialSite: 'https://pnujsciewarty.gov.pl',
      accessibility: 'Il percorso «Na dwóch kółkach» (Pista ciclabile) e il sentiero attorno a Chyrzyno offrono tratti piani e accessibili anche per carrozzine.',
      tips: 'Portare assolutamente un binocolo (almeno 8x42 o 10x42) e programmare l’arrivo sulla Betonówka di Słońsk circa un’ora prima del tramonto in autunno o primavera.',
      practicalSummary:
        'Il Parco Nazionale di Ujście Warty si estende tra Słońsk e Kostrzyn nad Odrą lungo la strada 22 a mezz’ora da Gorzów Wielkopolski. Le passerelle e i sentieri principali sono aperti dall’alba al tramonto tutto l’anno; per verificare eventuali strade temporaneamente allagate dalle piene e gli orari del centro visite di Chyrzyno consultare il sito ufficiale.'
    },
    curiosities: [
      'A soli dieci chilometri a est del parco, lo stesso villaggio di Słońsk custodisce i resti del celebre Castello rinascimentale-barocco dell’Ordine dei Cavalieri Ospitalieri di San Giovanni (Balivato di Brandeburgo), incendiato nel 1975.',
      'Grazie al microclima relativamente mite della valle inferiore dell’Oder e alle acque correnti, migliaia di uccelli artici scelgono questo parco addirittura per svernare senza proseguire più a sud.'
    ],
    nearbyPlaceIds: ['gorzow-gorzow-wielkopolski-cattedrale', 'lagow-lagow-castello-dei-cavalieri']
  },
  {
    id: 'zakopane-stile-legno',
    cityId: 'zakopane',
    voivodeshipId: 'piccola-polonia',
    nameIt: 'Zakopane: Architettura dello Stile di Zakopane (Villa Koliba e Jaszczurówka)',
    namePl: 'Styl zakopiański — Willa Koliba i Kaplica na Jaszczurówce',
    zone: 'Zakopane e Podhale',
    type: 'monumento',
    stars: 2,
    categories: ['artistico', 'storico'],
    lat: 49.2952,
    lon: 19.9367,
    description: {
      presentation:
        'Oltre le piste e i sentieri alpini dei Tatra, Zakopane custodisce un fenomeno architettonico unico nella storia dell’arte europea di fine Ottocento: il celebre «Stile di Zakopane» (Styl zakopiański), il primo stile nazionale polacco moderno ideato dall’architetto, pittore e critico Stanisław Witkiewicz negli anni Novanta dell’Ottocento fondendo la sapienza costruttiva dei montanari Górale con il raffinato gusto Art Nouveau internazionale. I suoi due capolavori assoluti e meglio conservati sono la storica Villa Koliba lungo la vecchia via Kościeliska — primo edificio costruito in questo stile tra il 1892 e il 1893 su commissione del possidente Zygmunt Gnatowski, oggi sede del Museo dello Stile di Zakopane ricco di mobili, ceramiche, stufe maiolicate e intagli lignei disegnati dallo stesso Witkiewicz — e la fiabesca Cappella del Sacro Cuore di Gesù a Jaszczurówka (1904–1907), adagiata su un basamento di pietra tra i pini lungo la strada per Morskie Oko. Qui le scandole d’abete spioventi, le verande traforate con motivi a sole raggiante (parzenice), gli intagli di stelle alpine e gigli trasformano il legno montano in autentica scultura abitabile.',
      historicalContext:
        'Durante la spartizione della Polonia tra Prussia, Austria e Russia, intellettuali e artisti di Varsavia e Cracovia trovarono rifugio culturale tra i montanari dei Tatra, la cui cultura alpina risultava priva di contaminazioni straniere. Stanisław Witkiewicz (padre del celebre scrittore e pittore d’avanguardia Witkacy) studiò le baite tradizionali del Podhale progettando nel 1892 Villa Koliba come manifesto di un’architettura polacca autentica, seguita dalla splendida Villa Pod Jedlami di Jan Gwalbert Pawlikowski (1897) e dalla Cappella di Jaszczurówka consacrata nel 1907.',
      artAndArchitecture:
        'Costruzioni in tronchi squadrati di larice e abete rosso montati a incastro su zoccolo in granito locale, caratterizzate da altissimi tetti spioventi a scandole con verande traforate e decorazioni intagliate floreali e geometriche.',
      visitExperience:
        'Itinerario culturale imperdibile a piedi lungo via Kościeliska (la strada più antica di Zakopane con Villa Koliba, vecchie baite e il cimitero artistico di Pęksowy Brzyzek) completato dalla breve visita alla chiesetta lignea nel bosco di Jaszczurówka.'
    },
    highlights: [
      {
        title: 'Villa Koliba — Museo dello Stile di Zakopane (Via Kościeliska 18)',
        detail:
          'Prima realizzazione di Stanisław Witkiewicz (1892–1893), conserva al suo interno le sale originali arredate fino al più piccolo dettaglio — dalle maniglie in ferro battuto alle sedie intagliate con motivi del cardo montano e ai lampadari — come filiale del Museo dei Tatra.'
      },
      {
        title: 'Cappella del Sacro Cuore di Gesù a Jaszczurówka',
        detail:
          'Immersa nella foresta all’ingresso orientale della città verso i Tatra, sorge su alte fondamenta di pietra di fiume che la proteggono dalle nevi, con vetrate disegnate dallo stesso Witkiewicz e altare maggiore modellato su una baita montana.'
      },
      {
        title: 'Via Kościeliska e Antico Cimitero di Pęksowy Brzyzek',
        detail:
          'A pochi minuti da Villa Koliba, il piccolo cimitero monumentale tra gli alberi accoglie sculture lignee popolari e le tombe di Witkiewicz, Kornel Makuszyński e delle guide alpine storiche dei Tatra.'
      }
    ],
    practical: {
      recommendedTime: '1,5–2 ore (Villa Koliba + Via Kościeliska; aggiungere 30 min con bus per Jaszczurówka)',
      locationAndAccess: 'Villa Koliba si trova in ul. Kościeliska 18 (10 minuti a piedi a ovest di Krupówki); la Cappella di Jaszczurówka si trova in ul. Jaszczurówka 38 sulla strada per Kuźnice/Morskie Oko.',
      publicTransport: 'Villa Koliba e il cimitero di Pęksowy Brzyzek si raggiungono a piedi dal centro di Zakopane; per Jaszczurówka prendere i bus locali diretti verso Cyrhla / Morskie Oko.',
      openingHoursNote: 'La Cappella di Jaszczurówka è visitabile tutti i giorni in fascia diurna (attenzione agli orari delle messe domenicali); Villa Koliba (Museo dei Tatra) chiude solitamente il lunedì e il martedì. Verificare sul sito ufficiale.',
      ticketsNote: 'Ingresso gratuito (gradita piccola offerta di manutenzione) alla Cappella di Jaszczurówka; biglietto a pagamento per Villa Koliba (spesso ingresso gratuito il giovedì alle esposizioni permanenti del Museo dei Tatra). Verificare sul sito ufficiale.',
      officialSite: 'https://muzeumtatrzanskie.pl',
      accessibility: 'Il piano terra di Villa Koliba e la Cappella di Jaszczurówka presentano brevi rampe o pochi gradini esterni; le vie interne possono avere soglie storiche.',
      tips: 'Passare da Jaszczurówka di mattina presto sulla strada di ritorno o d’andata verso Morskie Oko per ammirarla in solitudine prima dell’arrivo dei gruppi.',
      practicalSummary:
        'Villa Koliba lungo la storica via Kościeliska dista dieci minuti a piedi da Krupówki e segue il calendario del Museo dei Tatra (di norma chiusa lunedì e martedì); la Cappella di Jaszczurówka lungo la strada verso i Tatra è sempre accessibile di giorno gratuitamente. Verificare orari stagionali e biglietti sul sito ufficiale.'
    },
    curiosities: [
      'La parola dialettale «Koliba» significa in lingua dei montanari Górale una semplice baita o rifugio temporaneo dei pastori sugli alpeggi — nome scelto con raffinata ironia per battezzare invece una lussuosa villa borghese.',
      'Proprio nei pressi di via Kościeliska visse da giovane anche Stanisław Ignacy Witkiewicz (Witkacy), figlio dell’architetto, che a Zakopane gestì per anni il suo celebre studio ritrattistico d’avanguardia.'
    ],
    nearbyPlaceIds: ['zakopa-zakopane-museo-dei-tatra', 'zakopa-zakopane-krupowki', 'tatra-morskie-oko']
  }
];
