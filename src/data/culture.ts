import { CulturalEssay } from '../types/guide';

export const CULTURAL_ESSAYS: CulturalEssay[] = [
  {
    id: 'storia-dinastie-polonia',
    title: 'Dalle origini Piast alla Confederazione Polacco-Lituana e alle Spartizioni',
    topic: 'Storia della Polonia, regni e dinastie',
    eraOrTheme: '966 – 1918',
    lead:
      'Comprendere la geografia monumentale della Polonia significa seguire gli spostamenti storici del suo baricentro politico: dalla Grande Polonia dei primi Piast alla Cracovia degli Jagelloni, fino alla Varsavia della Repubblica Nobiliare e al trauma ottocentesco della scomparsa dalle carte geografiche.',
    paragraphs: [
      'Lo Stato polacco entra nella storia scritta europea nel 966 con il battesimo del duca Mieszko I (dinastia dei Piast), attorno alle roccaforti di Poznań, Gniezno e Ostrów Lednicki. Nel 1000 il Congresso di Gniezno sancì il riconoscimento imperiale di Ottone III e l’istituzione dell’arcidiocesi di Gniezno; nel 1025 Boleslao I il Coraggioso fu incoronato primo re di Polonia. Dopo la frammentazione feudale del XII-XIII secolo e l’invasione mongola del 1241, Ladislao I il Breve e il figlio Casimiro III il Grande (1333–1370) riunificarono il regno attorno a Cracovia, riformarono il diritto, fondarono l’Università nel 1364 e rafforzarono la rete di città fortificate e castelli.',
      'Con il matrimonio del 1386 tra la giovane regina Edvige d’Angiò e il granduca lituano Ladislao II Jagellone iniziò la dinastia degli Jagelloni (1386–1572), sotto la quale l’unione dinastica tra Polonia e Lituania sconfisse l’Ordine Teutonico a Grunwald nel 1410 e diede vita a uno degli Stati più estesi, colti e tolleranti dell’Europa cinquecentesca. Nel 1569 l’Unione di Lublino trasformò i due Paesi in un’unica Confederazione delle Due Nazioni (Rzeczpospolita) retta da re eletti dalla nobiltà (szlachta) e dal Parlamento (Sejm).',
      'Le guerre del Seicento contro Svezia, Impero Ottomano e Moscovia indebolirono la Confederazione fino alle tre Spartizioni (1772, 1793, 1795) ad opera di Russia, Prussia e Austria, nonostante il tentativo riformatore della Costituzione del 3 maggio 1791. Per 123 anni (1795–1918) la Polonia cessò di esistere come Stato sovrano, ma sopravvisse attraverso la lingua, le lettere romantiche, la musica di Chopin e la memoria delle insurrezioni (1830, 1863), riconquistando l’indipendenza l’11 novembre 1918 con la Seconda Repubblica.'
    ],
    factsVsLegends: [
      {
        fact: 'Fonti archeologiche e cronache (Tietmaro di Merseburgo, Gallo Anonimo) documentano l’ascesa di Mieszko I e la prima cristianizzazione istituzionale a Poznań e Gniezno nella seconda metà del X secolo.',
        legend: 'Il racconto dei tre fratelli slavi Lech, Czech e Rus — e della fondazione di Gniezno dove Lech scorse un’aquila bianca su un nido ("gniazdo") — è un mito eziologico tardomedievale privo di riscontro storico diretto.'
      },
      {
        fact: 'L’Hejnał di Cracovia è attestato in documenti municipali trecenteschi come segnale orario e d’allarme delle guardie cittadine dalla torre di Santa Maria.',
        legend: 'L’episodio del trombettiere trafitto alla gola da una freccia tatara nel 1241 mentre suonava l’allarme è una tradizione leggendaria ottocentesca-novecentesca (resa celebre dal romanzo per ragazzi di Eric Kelly del 1928), non documentata nelle cronache medievali.'
      }
    ],
    relatedCityIds: ['poznan', 'gniezno', 'cracovia', 'lublino', 'varsavia'],
    relatedPlaceIds: ['poznan-ostrow-tumski', 'gniezno-cattedrale', 'krk-wawel', 'waw-castello-reale']
  },
  {
    id: 'gotico-rinascimento-barocco',
    title: 'Gotico in mattoni, Rinascimento italiano e Barocco sarmata',
    topic: 'Architettura gotica, Rinascimento e Barocco',
    eraOrTheme: 'XIII – XVIII secolo',
    lead:
      'Dalle cattedrali e fortezze in cotto baltico del Nord fino ai cortili toscani di Cracovia e alle facciate manieriste di Zamość e Varsavia, l’architettura polacca mostra una continua rielaborazione locale dei grandi modelli europei.',
    paragraphs: [
      'Nelle pianure settentrionali e lungo la Vistola, povere di pietra da taglio ma ricche di argille alluvionali e legname, il Medioevo sviluppò il Gotico baltico in mattoni cotti (Gotyk ceglany). Chiese come Santa Maria a Danzica, la Cattedrale di Frombork e i municipi di Breslavia e Toruń sostituiscono gli archi rampanti della pietra francese con masse murarie compatte, slanciati frontoni a gradoni e raffinate volte a stella o a reticolo, mentre l’Ordine Teutonico portò alla perfezione la fortezza conventuale quadrilatera a Malbork.',
      'All’inizio del Cinquecento la corte jagellonica chiamò a Cracovia maestranze toscane e lombarde — Francesco Fiorentino, Bartolomeo Berrecci, Giovanni Maria Padovano e Santi Gucci — inaugurando il Rinascimento polacco, caratterizzato dall’unione tra logge classiche, portali scolpiti e l’alto "attico polacco" (coronamento murario a cresta decorativa ideato per mascherare i tetti spioventi necessari alle nevi nordiche). Nel 1580 l’architetto padovano Bernardo Morando progettò ex novo Zamość come città ideale rinascimentale.',
      'Tra il Seicento e la prima metà del Settecento si affermò il Barocco, declinato sia nelle solenni basiliche gesuitiche ispirate al Gesù di Roma (Santi Pietro e Paolo a Cracovia) sia nelle residenze di corte di Varsavia (Wilanów) e Białystok, fino al singolare barocco illusionistico asburgico dell’Aula Leopoldina di Breslavia e alle chiese luterane a graticcio della Slesia.'
    ],
    relatedCityIds: ['malbork', 'torun', 'cracovia', 'zamosc', 'breslavia', 'varsavia'],
    relatedPlaceIds: ['malbork-castello', 'krk-wawel', 'zamosc-citta-ideale', 'wro-aula-leopoldina', 'waw-wilanow']
  },
  {
    id: 'storia-comunita-ebraiche',
    title: 'Polin: mille anni di storia e cultura delle comunità ebraiche in Polonia',
    topic: 'Storia delle comunità ebraiche polacche',
    eraOrTheme: 'XI secolo – XXI secolo',
    lead:
      'Prima del 1939 la Polonia ospitava la più grande popolazione ebraica d’Europa e uno dei centri più creativi del pensiero religioso, della letteratura yiddish e della vita civica ashkenazita.',
    paragraphs: [
      'Fin dal 1264 con lo Statuto di Kalisz emanato da Boleslao il Pio (e poi esteso da Casimiro il Grande), gli ebrei godettero in Polonia di tutele giuridiche, libertà di culto e autonomia amministrativa comunitaria (kahal), attratti dalle opportunità commerciali e artigianali nelle città regie e nelle tenute nobiliari orientali. Tra il XVI e il XVII secolo nacque il Consiglio delle Quattro Terre (Va’ad Arba Aratzot), un’assemblea rappresentativa ebraica unica in Europa.',
      'Nel Settecento e nell’Ottocento dalle terre polacche e podoliche si irradiarono sia il movimento mistico-popolare del Chassidismo sia la tradizione razionalista talmudica e l’illuminismo ebraico (Haskalah). Alla vigilia del 1939 oltre tre milioni e trecentomila cittadini polacchi erano di origine o religione ebraica (circa il 10% dell’intera popolazione, e quasi un terzo degli abitanti di Varsavia, Łódź, Białystok o Lublino).',
      'L’occupazione nazista tedesca dal 1939 al 1945 distrusse quasi il 90% dell’ebraismo polacco attraverso i ghetti chiusi (Varsavia, Łódź, Cracovia, Lublino), le fucilazioni di massa a est e i campi di sterminio di Auschwitz-Birkenau, Treblinka, Sobibór, Bełżec, Chełmno e Majdanek. Oggi la memoria e la rinascita culturale vivono nei quartieri di Kazimierz a Cracovia, nel Museo POLIN di Varsavia, a Tykocin, a Lublino e nel Quartiere dei Quattro Templi di Breslavia.'
    ],
    factsVsLegends: [
      {
        fact: 'Le fonti storiche documentano l’emissione dello Statuto di Kalisz del 1264 come atto giuridico reale di protezione commerciale e personale per gli ebrei di Grande Polonia.',
        legend: 'La vicenda di Esterka, giovane donna ebrea di Opoczno amata da Casimiro il Grande quale spiegazione romantica della benevolenza del re, appartiene al folclore letterario tardomedievale (ripreso dal cronista Jan Długosz senza prove documentali coeve).'
      }
    ],
    relatedCityIds: ['varsavia', 'cracovia', 'tykocin', 'lublino', 'breslavia'],
    relatedPlaceIds: ['waw-polin', 'krk-kazimierz-sinagoga', 'tykocin-sinagoga', 'wro-quattro-templi']
  },
  {
    id: 'seconda-guerra-solidarnosc',
    title: 'Seconda guerra mondiale, occupazione, dopoguerra e Solidarność',
    topic: 'Novecento, memoria storica e storia contemporanea',
    eraOrTheme: '1939 – 1989',
    lead:
      'Nessun altro Paese europeo subì proporzionalmente una devastazione umana e materiale paragonabile a quella della Polonia tra il 1939 e il 1945, seguita da quarantacinque anni di regime comunista conclusi dalla rivoluzione pacifica di Solidarność.',
    paragraphs: [
      'Aggredita il 1° settembre 1939 dalla Germania nazista (Westerplatte a Danzica) e il 17 settembre dall’Unione Sovietica secondo il patto Molotov-Ribbentrop, la Polonia perse circa sei milioni di cittadini (metà dei quali ebrei polacchi). Nonostante l’occupazione, sorse uno Stato Clandestino Polacco dotato di scuole, tribunali e dell’Esercito Nazionale (Armia Krajowa), protagonista dell’Insurrezione di Varsavia dell’agosto 1944 dopo la rivolta del Ghetto dell’aprile 1943.',
      'Nel 1945 i confini della Polonia furono spostati verso ovest lungo la linea Oder-Neisse: i territori orientali (Kresy) furono annessi dall’URSS mentre Breslavia, la Bassa Slesia, la Pomerania e la Masuria entrarono nello Stato polacco, imponendo enormi spostamenti forzati di popolazioni polacche e tedesche e l’instaurazione di un governo comunista legato a Mosca fino al 1989.',
      'Gli scioperi operai del 1956 a Poznań, del 1970 sul Baltico e infine dell’agosto 1980 ai Cantieri Navali di Danzica — sostenuti moralmente anche dal pontificato del polacco Karol Wojtyła (Giovanni Paolo II) — portarono alla nascita di Solidarność sotto la guida di Lech Wałęsa. Nonostante la legge marziale del 1981–1983, la pressione civile condusse alla Tavola Rotonda e alle storiche elezioni del giugno 1989, aprendo il crollo dei regimi comunisti in tutta l’Europa centro-orientale.'
    ],
    relatedCityIds: ['danzica', 'varsavia', 'oswiecim', 'lublino', 'cracovia'],
    relatedPlaceIds: ['gdn-westerplatte', 'gdn-solidarnosc', 'waw-insurrezione', 'auschwitz-memoriale', 'lublino-majdanek', 'krk-fabbrica-schindler', 'krk-nowa-huta']
  },
  {
    id: 'personaggi-cultura-tradizioni',
    title: 'Figure universali, tradizioni popolari e gastronomia regionale',
    topic: 'Personaggi storici, folclore e cucina polacca',
    eraOrTheme: 'Patrimonio culturale vivo',
    lead:
      'Da Niccolò Copernico a Fryderyk Chopin e Maria Skłodowska-Curie, il contributo polacco alla scienza e alle arti europee dialoga con radicate tradizioni regionali e una cucina di grande sostanza territoriale.',
    paragraphs: [
      'Niccolò Copernico (1473–1543), nato a Toruń e formatosi a Cracovia, Bologna e Padova, visse gran parte della vita in Varmia tra Olsztyn e Frombork formulando il modello eliocentrico. Tre secoli più tardi Fryderyk Chopin (1810–1849), nato a Żelazowa Wola e cresciuto a Varsavia, trasfigurò le danze popolari della Masovia (mazurche e polacche) nella musica pianistica romantica universale. A Varsavia nacque nel 1867 Maria Skłodowska-Curie, prima donna premio Nobel e unica persona nella storia premiata in due discipline scientifiche distinte (Fisica e Chimica).',
      'Sul piano delle tradizioni regionali sopravvivono forti identità locali: i montanari Górale dei Tatra con la loro musica d’archi e l’architettura in legno, i Casciubi baltici con lingua propria e lavorazione dell’ambra, le processioni colorate del Corpus Domini a Łowicz e il calendario festivo segnato dalla Vigilia di Natale (Wigilia, con dodici piatti tradizionali di magro e la condivisione dell’ostia opłatek) e dalla Pasqua (benedizione dei cestini di cibi Święconka).',
      'La gastronomia regionale riflette la storia e il clima del Paese: zuppe sostanziose come lo żurek (a base di lievito acido di segale con salsiccia e uovo sodo) e il barszcz (brodo limpido di barbabietole spesso servito con fagottini uszka), i celebri pierogi ripieni di patate e formaggio (ruskie), cavoli e funghi o carne, il bigos (stufato lento di crauti, cavolo cappuccio, carni e prugne secche), oltre a specialità locali come l’oscypek affumicato dei Tatra, i pierniki speziati di Toruń e l’obwarzanek di Cracovia.'
    ],
    factsVsLegends: [
      {
        fact: 'Il nome dei "pierogi ruskie" deriva storicamente dalla Rutenia Rossa (Ruś Czerwona, regione storica tra Polonia sud-orientale e Ucraina occidentale attorno a Przemyśl e Leopoli), non dalla Russia moderna.',
        legend: 'Secondo un racconto popolare diffuso a Cracovia, il drago del Wawel (Smok Wawelski) fu ucciso da un calzolaio di nome Skuba con una pecora riempita di zolfo: si tratta di un mito leggendario registrato nel XII-XIII secolo da Vincenzo Kadłubek, distinto dalla geologia reale della grotta carsica sotto il castello.'
      }
    ],
    relatedCityIds: ['torun', 'frombork', 'varsavia', 'zakopane', 'cracovia'],
    relatedPlaceIds: ['torun-citta-medievale', 'frombork-cattedrale', 'kampinos-parco', 'zakopane-stile-legno']
  }
];
