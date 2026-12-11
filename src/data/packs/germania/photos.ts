import { PhotoAsset } from '../../../types/guide';
interface EntityMediaMapping {
  mainPhotoId?: string;
  galleryPhotoIds?: string[];
  instagramUrl?: string;
}

import img_de_alpi_bavaresi_main from '../../../assets/photos/de-alpi-bavaresi-main.jpg';
import img_de_alpi_wieskirche from '../../../assets/photos/de-alpi-wieskirche.jpg';
import img_de_amburgo_elbphilharmonie from '../../../assets/photos/de-amburgo-elbphilharmonie.jpg';
import img_de_amburgo_main from '../../../assets/photos/de-amburgo-main.jpg';
import img_de_aquisgrana_main from '../../../assets/photos/de-aquisgrana-main.jpg';
import img_de_baden_baden_main from '../../../assets/photos/de-baden-baden-main.jpg';
import img_de_bamberga_main from '../../../assets/photos/de-bamberga-main.jpg';
import img_de_berlino_east_side from '../../../assets/photos/de-berlino-east-side.jpg';
import img_de_berlino_main from '../../../assets/photos/de-berlino-main.jpg';
import img_de_berlino_museumsinsel from '../../../assets/photos/de-berlino-museumsinsel.jpg';
import img_de_berlino_reichstag from '../../../assets/photos/de-berlino-reichstag.jpg';
import img_de_brema_main from '../../../assets/photos/de-brema-main.jpg';
import img_de_colonia_main from '../../../assets/photos/de-colonia-main.jpg';
import img_de_dessau_main from '../../../assets/photos/de-dessau-main.jpg';
import img_de_dresda_bastei from '../../../assets/photos/de-dresda-bastei.jpg';
import img_de_dresda_main from '../../../assets/photos/de-dresda-main.jpg';
import img_de_dresda_zwinger from '../../../assets/photos/de-dresda-zwinger.jpg';
import img_de_dusseldorf_ruhr_main from '../../../assets/photos/de-dusseldorf-ruhr-main.jpg';
import img_de_erfurt_main from '../../../assets/photos/de-erfurt-main.jpg';
import img_de_foresta_nera_main from '../../../assets/photos/de-foresta-nera-main.jpg';
import img_de_francoforte_main from '../../../assets/photos/de-francoforte-main.jpg';
import img_de_goslar_main from '../../../assets/photos/de-goslar-main.jpg';
import img_de_hannover_main from '../../../assets/photos/de-hannover-main.jpg';
import img_de_heidelberg_main from '../../../assets/photos/de-heidelberg-main.jpg';
import img_de_kassel_main from '../../../assets/photos/de-kassel-main.jpg';
import img_de_lipsia_main from '../../../assets/photos/de-lipsia-main.jpg';
import img_de_lubecca_main from '../../../assets/photos/de-lubecca-main.jpg';
import img_de_magonza_spira_main from '../../../assets/photos/de-magonza-spira-main.jpg';
import img_de_meissen_main from '../../../assets/photos/de-meissen-main.jpg';
import img_de_monaco_main from '../../../assets/photos/de-monaco-main.jpg';
import img_de_monaco_nymphenburg from '../../../assets/photos/de-monaco-nymphenburg.jpg';
import img_de_mosella_eltz from '../../../assets/photos/de-mosella-eltz.jpg';
import img_de_munster_main from '../../../assets/photos/de-munster-main.jpg';
import img_de_norimberga_main from '../../../assets/photos/de-norimberga-main.jpg';
import img_de_potsdam_main from '../../../assets/photos/de-potsdam-main.jpg';
import img_de_quedlinburg_main from '../../../assets/photos/de-quedlinburg-main.jpg';
import img_de_ratisbona_main from '../../../assets/photos/de-ratisbona-main.jpg';
import img_de_rothenburg_main from '../../../assets/photos/de-rothenburg-main.jpg';
import img_de_rugen_main from '../../../assets/photos/de-rugen-main.jpg';
import img_de_saarbrucken_main from '../../../assets/photos/de-saarbrucken-main.jpg';
import img_de_schwerin_main from '../../../assets/photos/de-schwerin-main.jpg';
import img_de_spreewald_main from '../../../assets/photos/de-spreewald-main.jpg';
import img_de_stoccarda_main from '../../../assets/photos/de-stoccarda-main.jpg';
import img_de_treviri_main from '../../../assets/photos/de-treviri-main.jpg';
import img_de_turingia_wartburg from '../../../assets/photos/de-turingia-wartburg.jpg';
import img_de_ulma_main from '../../../assets/photos/de-ulma-main.jpg';
import img_de_valle_reno_main from '../../../assets/photos/de-valle-reno-main.jpg';
import img_de_weimar_main from '../../../assets/photos/de-weimar-main.jpg';
import img_de_wurzburg_residenza from '../../../assets/photos/de-wurzburg-residenza.jpg';

export const GERMAN_PHOTO_ASSETS: Record<string, PhotoAsset> = {
  "de-alfeld-fagus": {
    imageId: "de-alfeld-fagus",
    alt: "Fabbrica Fagus di Walter Gropius ad Alfeld (UNESCO)",
    caption: "Fabbrica Fagus di Walter Gropius ad Alfeld (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Fagus-Werk_zu_Alfeld_an_der_Leine%2C_UNESCO-Welterbe.jpg/960px-Fagus-Werk_zu_Alfeld_an_der_Leine%2C_UNESCO-Welterbe.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Fagus-Werk_zu_Alfeld_an_der_Leine,_UNESCO-Welterbe.jpg",
    author: "Barbara Arand",
    license: "CC BY-SA 4.0",
    attribution: "Barbara Arand, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-alpi-bavaresi-main": {
    imageId: "de-alpi-bavaresi-main",
    alt: "Castello di Neuschwanstein tra le Alpi Bavaresi",
    caption: "Castello di Neuschwanstein tra le Alpi Bavaresi",
    localData: img_de_alpi_bavaresi_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Neuschwanstein_Castle_2024-02.jpg/960px-Neuschwanstein_Castle_2024-02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Neuschwanstein_Castle_2024-02.jpg",
    author: "Wilfredo Rodríguez (Wilfredor)",
    license: "CC0",
    attribution: "Wilfredo Rodríguez (Wilfredor), CC0, via Wikimedia Commons",
  },
  "de-alpi-konigssee": {
    imageId: "de-alpi-konigssee",
    alt: "Lago alpino del Königssee e chiesa di St. Bartholomä nel Parco di Berchtesgaden",
    caption: "Lago alpino del Königssee e chiesa di St. Bartholomä nel Parco di Berchtesgaden",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/K%C3%B6nigsee_in_Bayern.jpg/960px-K%C3%B6nigsee_in_Bayern.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:K%C3%B6nigsee_in_Bayern.jpg",
    author: "Mtt1734",
    license: "CC BY-SA 4.0",
    attribution: "Mtt1734, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-alpi-wieskirche": {
    imageId: "de-alpi-wieskirche",
    alt: "Santuario rococò della Wieskirche (UNESCO)",
    caption: "Santuario rococò della Wieskirche (UNESCO)",
    localData: img_de_alpi_wieskirche,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Wieskirche_01.jpg/960px-Wieskirche_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wieskirche_01.jpg",
    author: "Llez",
    license: "CC BY-SA 3.0",
    attribution: "Llez, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-alpi-zugspitze": {
    imageId: "de-alpi-zugspitze",
    alt: "Massiccio alpino dello Zugspitze sopra Garmisch-Partenkirchen",
    caption: "Massiccio alpino dello Zugspitze sopra Garmisch-Partenkirchen",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Zugspitzmassiv-von-Almkopf-2024.jpg/960px-Zugspitzmassiv-von-Almkopf-2024.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Zugspitzmassiv-von-Almkopf-2024.jpg",
    author: "Tuxyso",
    license: "CC BY-SA 4.0",
    attribution: "Tuxyso, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-amburgo-elbphilharmonie": {
    imageId: "de-amburgo-elbphilharmonie",
    alt: "Elbphilharmonie nel porto di Amburgo",
    caption: "Elbphilharmonie nel porto di Amburgo",
    localData: img_de_amburgo_elbphilharmonie,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Elbphilharmonie%2C_Hamburg.jpg/960px-Elbphilharmonie%2C_Hamburg.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Elbphilharmonie,_Hamburg.jpg",
    author: "Hackercatxxy",
    license: "CC BY-SA 4.0",
    attribution: "Hackercatxxy, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-amburgo-main": {
    imageId: "de-amburgo-main",
    alt: "Canali e magazzini storici della Speicherstadt ad Amburgo (UNESCO)",
    caption: "Canali e magazzini storici della Speicherstadt ad Amburgo (UNESCO)",
    localData: img_de_amburgo_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/The_Wasserschloss_at_sunset.jpg/960px-The_Wasserschloss_at_sunset.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:The_Wasserschloss_at_sunset.jpg",
    author: "Vincent Seydel-Winter",
    license: "CC BY-SA 4.0",
    attribution: "Vincent Seydel-Winter, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-amburgo-michel": {
    imageId: "de-amburgo-michel",
    alt: "Chiesa barocca di San Michele (Michel) ad Amburgo",
    caption: "Chiesa barocca di San Michele (Michel) ad Amburgo",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Sankt-Michaelis-Kirche_Hamburg.jpg/960px-Sankt-Michaelis-Kirche_Hamburg.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Sankt-Michaelis-Kirche_Hamburg.jpg",
    author: "Thomas Wolf , www.foto-tw.de",
    license: "CC BY-SA 3.0 de",
    attribution: "Thomas Wolf , www.foto-tw.de, CC BY-SA 3.0 de, via Wikimedia Commons",
  },
  "de-aquisgrana-main": {
    imageId: "de-aquisgrana-main",
    alt: "Cattedrale Palatina carolingia di Aquisgrana (UNESCO)",
    caption: "Cattedrale Palatina carolingia di Aquisgrana (UNESCO)",
    localData: img_de_aquisgrana_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Aachen_Germany_Imperial-Cathedral-01.jpg/960px-Aachen_Germany_Imperial-Cathedral-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Aachen_Germany_Imperial-Cathedral-01.jpg",
    author: "CEphoto, Uwe Aranas",
    license: "CC BY-SA 3.0",
    attribution: "CEphoto, Uwe Aranas, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-augusta-main": {
    imageId: "de-augusta-main",
    alt: "Fuggerei di Augusta, il più antico complesso di case popolari al mondo (UNESCO)",
    caption: "Fuggerei di Augusta, il più antico complesso di case popolari al mondo (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Augsburg_Fuggerei_Eingang_220326.JPG/960px-Augsburg_Fuggerei_Eingang_220326.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Augsburg_Fuggerei_Eingang_220326.JPG",
    author: "Hajotthu",
    license: "CC BY-SA 3.0",
    attribution: "Hajotthu, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-baden-baden-main": {
    imageId: "de-baden-baden-main",
    alt: "Kurhaus neoclassica e giardini termali di Baden-Baden (UNESCO)",
    caption: "Kurhaus neoclassica e giardini termali di Baden-Baden (UNESCO)",
    localData: img_de_baden_baden_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Baden_baden_2016_0010.jpg/960px-Baden_baden_2016_0010.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Baden_baden_2016_0010.jpg",
    author: "Klaus Graf",
    license: "CC BY-SA 3.0",
    attribution: "Klaus Graf, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-baden-maulbronn": {
    imageId: "de-baden-maulbronn",
    alt: "Abbazia cistercense medievale di Maulbronn (UNESCO)",
    caption: "Abbazia cistercense medievale di Maulbronn (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Kloster_Maulbronn_2009.jpg/960px-Kloster_Maulbronn_2009.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Kloster_Maulbronn_2009.jpg",
    author: "Elke Wetzig ( Elya )",
    license: "CC BY-SA 3.0",
    attribution: "Elke Wetzig ( Elya ), CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-bamberga-duomo": {
    imageId: "de-bamberga-duomo",
    alt: "Duomo Imperiale a quattro campanili di Bamberga (UNESCO)",
    caption: "Duomo Imperiale a quattro campanili di Bamberga (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Bamberger_Dom_BW_6h.JPG/960px-Bamberger_Dom_BW_6h.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Bamberger_Dom_BW_6h.JPG",
    author: "Berthold Werner",
    license: "Public domain",
    attribution: "Berthold Werner, Public domain, via Wikimedia Commons",
  },
  "de-bamberga-main": {
    imageId: "de-bamberga-main",
    alt: "Antico Municipio sull’isola del Regnitz a Bamberga (UNESCO)",
    caption: "Antico Municipio sull’isola del Regnitz a Bamberga (UNESCO)",
    localData: img_de_bamberga_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Bamberg_Altes_Rathaus_17RM1565-PSD.jpg/960px-Bamberg_Altes_Rathaus_17RM1565-PSD.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Bamberg_Altes_Rathaus_17RM1565-PSD.jpg",
    author: "Ermell",
    license: "CC BY-SA 4.0",
    attribution: "Ermell, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-bamberga-residenza": {
    imageId: "de-bamberga-residenza",
    alt: "Nuova Residenza vescovile di Bamberga (UNESCO)",
    caption: "Nuova Residenza vescovile di Bamberga (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Neue_Residenz_auf_domberg_in_Bamberg.png/960px-Neue_Residenz_auf_domberg_in_Bamberg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Neue_Residenz_auf_domberg_in_Bamberg.png",
    author: "Immanuel Giel",
    license: "Public domain",
    attribution: "Immanuel Giel, Public domain, via Wikimedia Commons",
  },
  "de-berlino-charlottenburg": {
    imageId: "de-berlino-charlottenburg",
    alt: "Palazzo barocco di Charlottenburg a Berlino",
    caption: "Palazzo barocco di Charlottenburg a Berlino",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Berlin_Charlottenburger_Schloss_Strassenseite.jpg/960px-Berlin_Charlottenburger_Schloss_Strassenseite.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Berlin_Charlottenburger_Schloss_Strassenseite.jpg",
    author: "Times",
    license: "CC BY-SA 3.0",
    attribution: "Times, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-berlino-east-side": {
    imageId: "de-berlino-east-side",
    alt: "East Side Gallery lungo il Muro di Berlino",
    caption: "East Side Gallery lungo il Muro di Berlino",
    localData: img_de_berlino_east_side,
    remoteUrl: "https://upload.wikimedia.org/wikipedia/commons/2/23/Bundesarchiv_B_145_Bild-F088809-0038%2C_Berlin%2C_East_Side_Gallery.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Bundesarchiv_B_145_Bild-F088809-0038,_Berlin,_East_Side_Gallery.jpg",
    author: "Joachim F. Thurn",
    license: "CC BY-SA 3.0 de",
    attribution: "Joachim F. Thurn, CC BY-SA 3.0 de, via Wikimedia Commons",
  },
  "de-berlino-main": {
    imageId: "de-berlino-main",
    alt: "Porta di Brandeburgo illuminata al crepuscolo a Berlino",
    caption: "Porta di Brandeburgo illuminata al crepuscolo a Berlino",
    localData: img_de_berlino_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Brandenburger_Tor_abends.jpg/960px-Brandenburger_Tor_abends.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_abends.jpg",
    author: "Thomas Wolf , www.foto-tw.de",
    license: "CC BY-SA 3.0",
    attribution: "Thomas Wolf , www.foto-tw.de, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-berlino-museumsinsel": {
    imageId: "de-berlino-museumsinsel",
    alt: "Isola dei Musei sulla Sprea a Berlino (UNESCO)",
    caption: "Isola dei Musei sulla Sprea a Berlino (UNESCO)",
    localData: img_de_berlino_museumsinsel,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Berlin_Museumsinsel_Fernsehturm.jpg/960px-Berlin_Museumsinsel_Fernsehturm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Berlin_Museumsinsel_Fernsehturm.jpg",
    author: "Thomas Wolf , www.foto-tw.de",
    license: "CC BY-SA 3.0",
    attribution: "Thomas Wolf , www.foto-tw.de, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-berlino-olocausto": {
    imageId: "de-berlino-olocausto",
    alt: "Memoriale per gli Ebrei Assassinati d’Europa a Berlino",
    caption: "Memoriale per gli Ebrei Assassinati d’Europa a Berlino",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Memorial_to_the_Murdered_Jews_of_Europeabove.jpg/960px-Memorial_to_the_Murdered_Jews_of_Europeabove.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Memorial_to_the_Murdered_Jews_of_Europeabove.jpg",
    author: "Alexander Blum",
    license: "CC BY-SA 4.0",
    attribution: "Alexander Blum, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-berlino-pergamon": {
    imageId: "de-berlino-pergamon",
    alt: "Neues Museum e colonnato dell’Isola dei Musei a Berlino (UNESCO)",
    caption: "Neues Museum e colonnato dell’Isola dei Musei a Berlino (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Berlin_Neues_Museum_001.JPG/960px-Berlin_Neues_Museum_001.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Berlin_Neues_Museum_001.JPG",
    author: "Janericloebe",
    license: "Public domain",
    attribution: "Janericloebe, Public domain, via Wikimedia Commons",
  },
  "de-berlino-reichstag": {
    imageId: "de-berlino-reichstag",
    alt: "Palazzo del Reichstag con la cupola di Norman Foster a Berlino",
    caption: "Palazzo del Reichstag con la cupola di Norman Foster a Berlino",
    localData: img_de_berlino_reichstag,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Reichstagsgeb%C3%A4ude_von_Westen.jpg/960px-Reichstagsgeb%C3%A4ude_von_Westen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Reichstagsgeb%C3%A4ude_von_Westen.jpg",
    author: "Jörg Braukmann",
    license: "CC BY-SA 4.0",
    attribution: "Jörg Braukmann, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-bodensee-reichenau": {
    imageId: "de-bodensee-reichenau",
    alt: "Isola monastica carolingia di Reichenau sul Lago di Costanza (UNESCO)",
    caption: "Isola monastica carolingia di Reichenau sul Lago di Costanza (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Kloster_Reichenau_%28Foto_Hilarmont%29.jpg/960px-Kloster_Reichenau_%28Foto_Hilarmont%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Kloster_Reichenau_(Foto_Hilarmont).jpg",
    author: "Hilarmont",
    license: "CC BY-SA 3.0 de",
    attribution: "Hilarmont, CC BY-SA 3.0 de, via Wikimedia Commons",
  },
  "de-brandenburg-havel-main": {
    imageId: "de-brandenburg-havel-main",
    alt: "Duomo dei Santi Pietro e Paolo a Brandenburg an der Havel",
    caption: "Duomo dei Santi Pietro e Paolo a Brandenburg an der Havel",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Dom_St._Peter_und_Paul_%28Brandenburg_an_der_Havel%29_01_%28MK%29.jpg/960px-Dom_St._Peter_und_Paul_%28Brandenburg_an_der_Havel%29_01_%28MK%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Dom_St._Peter_und_Paul_(Brandenburg_an_der_Havel)_01_(MK).jpg",
    author: "Mathias Krumbholz",
    license: "CC BY-SA 3.0",
    attribution: "Mathias Krumbholz, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-brema-main": {
    imageId: "de-brema-main",
    alt: "Municipio di Brema e statua di Rolando sul Marktplatz (UNESCO)",
    caption: "Municipio di Brema e statua di Rolando sul Marktplatz (UNESCO)",
    localData: img_de_brema_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Rathaus_Bremen-msu-2021-8714-3.jpg/960px-Rathaus_Bremen-msu-2021-8714-3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Rathaus_Bremen-msu-2021-8714-3.jpg",
    author: "Matthias Süßen",
    license: "CC BY-SA 4.0",
    attribution: "Matthias Süßen, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-brema-schnoor": {
    imageId: "de-brema-schnoor",
    alt: "Vicoli medievali dello Schnoor a Brema",
    caption: "Vicoli medievali dello Schnoor a Brema",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Schnoor-Bremen-msu-2024-6063-.jpg/960px-Schnoor-Bremen-msu-2024-6063-.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Schnoor-Bremen-msu-2024-6063-.jpg",
    author: "Matthias Süßen",
    license: "CC BY-SA 4.0",
    attribution: "Matthias Süßen, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-bruhl-main": {
    imageId: "de-bruhl-main",
    alt: "Castello rococò di Augustusburg a Brühl (UNESCO)",
    caption: "Castello rococò di Augustusburg a Brühl (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Br%C3%BChl_Germany_Schloss-Augustusburg-01.jpg/960px-Br%C3%BChl_Germany_Schloss-Augustusburg-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Br%C3%BChl_Germany_Schloss-Augustusburg-01.jpg",
    author: "CEphoto, Uwe Aranas",
    license: "CC BY-SA 3.0",
    attribution: "CEphoto, Uwe Aranas, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-coblenza-main": {
    imageId: "de-coblenza-main",
    alt: "Fortezza di Ehrenbreitstein sopra la confluenza del Deutsches Eck a Coblenza (UNESCO)",
    caption: "Fortezza di Ehrenbreitstein sopra la confluenza del Deutsches Eck a Coblenza (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Festung_Ehrenbreitstein_Luftbild_080.jpg/960px-Festung_Ehrenbreitstein_Luftbild_080.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Festung_Ehrenbreitstein_Luftbild_080.jpg",
    author: "Fritz Geller-Grimm",
    license: "CC BY-SA 3.0",
    attribution: "Fritz Geller-Grimm, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-colonia-ludwig": {
    imageId: "de-colonia-ludwig",
    alt: "Museo Ludwig accanto al Duomo di Colonia",
    caption: "Museo Ludwig accanto al Duomo di Colonia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Museum_Ludwig_K%C3%B6ln_-_S%C3%BCdansicht.jpg/960px-Museum_Ludwig_K%C3%B6ln_-_S%C3%BCdansicht.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Museum_Ludwig_K%C3%B6ln_-_S%C3%BCdansicht.jpg",
    author: "Raimond Spekking",
    license: "CC BY-SA 4.0",
    attribution: "Raimond Spekking, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-colonia-main": {
    imageId: "de-colonia-main",
    alt: "Cattedrale gotica di Colonia (UNESCO) sul Reno",
    caption: "Cattedrale gotica di Colonia (UNESCO) sul Reno",
    localData: img_de_colonia_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/K%C3%B6lner_Dom_nachts_2013.jpg/960px-K%C3%B6lner_Dom_nachts_2013.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:K%C3%B6lner_Dom_nachts_2013.jpg",
    author: "Thomas Wolf , www.foto-tw.de",
    license: "CC BY-SA 3.0 de",
    attribution: "Thomas Wolf , www.foto-tw.de, CC BY-SA 3.0 de, via Wikimedia Commons",
  },
  "de-dessau-main": {
    imageId: "de-dessau-main",
    alt: "Edificio razionalista del Bauhaus di Walter Gropius a Dessau (UNESCO)",
    caption: "Edificio razionalista del Bauhaus di Walter Gropius a Dessau (UNESCO)",
    localData: img_de_dessau_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Dessau_Bauhaus-Geb%C3%A4ude_asv2024-06_img1.jpg/960px-Dessau_Bauhaus-Geb%C3%A4ude_asv2024-06_img1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Dessau_Bauhaus-Geb%C3%A4ude_asv2024-06_img1.jpg",
    author: "A.Savin",
    license: "FAL",
    attribution: "A.Savin, FAL, via Wikimedia Commons",
  },
  "de-dresda-bastei": {
    imageId: "de-dresda-bastei",
    alt: "Ponte Bastei e guglie di arenaria della Svizzera Sassone",
    caption: "Ponte Bastei e guglie di arenaria della Svizzera Sassone",
    localData: img_de_dresda_bastei,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/2015-05-13_Basteibr%C3%BCcke-.jpg/960px-2015-05-13_Basteibr%C3%BCcke-.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:2015-05-13_Basteibr%C3%BCcke-.jpg",
    author: "Jens Strauß",
    license: "CC BY 3.0",
    attribution: "Jens Strauß, CC BY 3.0, via Wikimedia Commons",
  },
  "de-dresda-main": {
    imageId: "de-dresda-main",
    alt: "Frauenkirche e Neumarkt nel cuore barocco di Dresda",
    caption: "Frauenkirche e Neumarkt nel cuore barocco di Dresda",
    localData: img_de_dresda_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Dresden_Germany_Exterior-of-Frauenkirche-04.jpg/960px-Dresden_Germany_Exterior-of-Frauenkirche-04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Dresden_Germany_Exterior-of-Frauenkirche-04.jpg",
    author: "CEphoto, Uwe Aranas",
    license: "CC BY-SA 3.0",
    attribution: "CEphoto, Uwe Aranas, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-dresda-residenz": {
    imageId: "de-dresda-residenz",
    alt: "Castello Reale di Dresda sull’Elba",
    caption: "Castello Reale di Dresda sull’Elba",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/DD-Schloss-gp.jpg/960px-DD-Schloss-gp.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:DD-Schloss-gp.jpg",
    author: "User:Kolossos",
    license: "CC BY-SA 3.0",
    attribution: "User:Kolossos, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-dresda-zwinger": {
    imageId: "de-dresda-zwinger",
    alt: "Padiglioni e cortile barocco dello Zwinger a Dresda",
    caption: "Padiglioni e cortile barocco dello Zwinger a Dresda",
    localData: img_de_dresda_zwinger,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Dresden_Germany_Zwinger-01.jpg/960px-Dresden_Germany_Zwinger-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Dresden_Germany_Zwinger-01.jpg",
    author: "CEphoto, Uwe Aranas",
    license: "CC BY-SA 3.0",
    attribution: "CEphoto, Uwe Aranas, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-dusseldorf-ruhr-main": {
    imageId: "de-dusseldorf-ruhr-main",
    alt: "Complesso industriale della Miniera di Zollverein a Essen (UNESCO)",
    caption: "Complesso industriale della Miniera di Zollverein a Essen (UNESCO)",
    localData: img_de_dusseldorf_ruhr_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Zeche_Zollverein_abends.jpg/960px-Zeche_Zollverein_abends.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Zeche_Zollverein_abends.jpg",
    author: "Thomas Wolf , www.foto-tw.de",
    license: "CC BY-SA 3.0 de",
    attribution: "Thomas Wolf , www.foto-tw.de, CC BY-SA 3.0 de, via Wikimedia Commons",
  },
  "de-erfurt-main": {
    imageId: "de-erfurt-main",
    alt: "Ponte abitato dei Merciai (Krämerbrücke) a Erfurt",
    caption: "Ponte abitato dei Merciai (Krämerbrücke) a Erfurt",
    localData: img_de_erfurt_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/2013-04-20_Kr%C3%A4merbr%C3%BCcke.jpg/960px-2013-04-20_Kr%C3%A4merbr%C3%BCcke.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:2013-04-20_Kr%C3%A4merbr%C3%BCcke.jpg",
    author: "J. Strauß",
    license: "CC BY-SA 3.0",
    attribution: "J. Strauß, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-erzgebirge-main": {
    imageId: "de-erzgebirge-main",
    alt: "Duomo di Freiberg nella Regione Mineraria dei Monti Metalliferi (UNESCO)",
    caption: "Duomo di Freiberg nella Regione Mineraria dei Monti Metalliferi (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Fg080509_10dom.jpg/960px-Fg080509_10dom.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Fg080509_10dom.jpg",
    author: "Unukorno",
    license: "CC BY-SA 3.0",
    attribution: "Unukorno, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-foresta-nera-main": {
    imageId: "de-foresta-nera-main",
    alt: "Duomo gotico in arenaria rossa di Friburgo in Brisgovia",
    caption: "Duomo gotico in arenaria rossa di Friburgo in Brisgovia",
    localData: img_de_foresta_nera_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Freiburg_im_Breisgau_M%C3%BCnster.jpg/960px-Freiburg_im_Breisgau_M%C3%BCnster.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Freiburg_im_Breisgau_M%C3%BCnster.jpg",
    author: "C. M.",
    license: "CC BY-SA 4.0",
    attribution: "C. M., CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-foresta-nera-parco": {
    imageId: "de-foresta-nera-parco",
    alt: "Foreste e alture della Foresta Nera nello Schwarzwald",
    caption: "Foreste e alture della Foresta Nera nello Schwarzwald",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Huzenbachersee.jpg/960px-Huzenbachersee.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Huzenbachersee.jpg",
    author: "Hans-Joerg Groß (= Hajott59 )",
    license: "CC BY-SA 3.0",
    attribution: "Hans-Joerg Groß (= Hajott59 ), CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-francoforte-main": {
    imageId: "de-francoforte-main",
    alt: "Facciate a graticcio del Römerberg a Francoforte sul Meno",
    caption: "Facciate a graticcio del Römerberg a Francoforte sul Meno",
    localData: img_de_francoforte_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Roemerberg_Panorama_Juni_2009.jpg/960px-Roemerberg_Panorama_Juni_2009.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Roemerberg_Panorama_Juni_2009.jpg",
    author: "Eva K.",
    license: "GFDL 1.2",
    attribution: "Eva K., GFDL 1.2, via Wikimedia Commons",
  },
  "de-francoforte-stadel": {
    imageId: "de-francoforte-stadel",
    alt: "Städel Museum lungo il Museumsufer di Francoforte",
    caption: "Städel Museum lungo il Museumsufer di Francoforte",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/St%C3%A4del_Museum%2C_Frankfurt_am_Main%2C_Au%C3%9Fenansicht_%28cropped%29.jpg/960px-St%C3%A4del_Museum%2C_Frankfurt_am_Main%2C_Au%C3%9Fenansicht_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:St%C3%A4del_Museum,_Frankfurt_am_Main,_Au%C3%9Fenansicht_(cropped).jpg",
    author: "Städel Museum",
    license: "CC BY-SA 4.0",
    attribution: "Städel Museum, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-goslar-main": {
    imageId: "de-goslar-main",
    alt: "Palazzo Imperiale di Goslar e miniere del Rammelsberg (UNESCO)",
    caption: "Palazzo Imperiale di Goslar e miniere del Rammelsberg (UNESCO)",
    localData: img_de_goslar_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Goslar_Kaiserpfalz_frontal.jpg/960px-Goslar_Kaiserpfalz_frontal.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Goslar_Kaiserpfalz_frontal.jpg",
    author: "Benutzer:AxelHH",
    license: "Public domain",
    attribution: "Benutzer:AxelHH, Public domain, via Wikimedia Commons",
  },
  "de-gottinga-main": {
    imageId: "de-gottinga-main",
    alt: "Fontana della Gänseliesel sul mercato di Gottinga",
    caption: "Fontana della Gänseliesel sul mercato di Gottinga",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/G%C3%B6ttingen_asv2022-06_img39_G%C3%A4nseliesel.jpg/960px-G%C3%B6ttingen_asv2022-06_img39_G%C3%A4nseliesel.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:G%C3%B6ttingen_asv2022-06_img39_G%C3%A4nseliesel.jpg",
    author: "A.Savin",
    license: "FAL",
    attribution: "A.Savin, FAL, via Wikimedia Commons",
  },
  "de-haithabu-main": {
    imageId: "de-haithabu-main",
    alt: "Sito vichingo di Haithabu sullo Schlei nello Schleswig-Holstein (UNESCO)",
    caption: "Sito vichingo di Haithabu sullo Schlei nello Schleswig-Holstein (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Wikingerhaeuser_Haithabu.jpg/960px-Wikingerhaeuser_Haithabu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wikingerhaeuser_Haithabu.jpg",
    author: "Kai-Erik Ballak",
    license: "CC BY-SA 3.0",
    attribution: "Kai-Erik Ballak, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-hannover-main": {
    imageId: "de-hannover-main",
    alt: "Giardini Reali barocchi di Herrenhausen a Hannover",
    caption: "Giardini Reali barocchi di Herrenhausen a Hannover",
    localData: img_de_hannover_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Herrenh%C3%A4user_g%C3%A4rten_2.jpg/960px-Herrenh%C3%A4user_g%C3%A4rten_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Herrenh%C3%A4user_g%C3%A4rten_2.jpg",
    author: "Johannes D.",
    license: "CC BY-SA 3.0",
    attribution: "Johannes D., CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-heidelberg-main": {
    imageId: "de-heidelberg-main",
    alt: "Castello rinascimentale di Heidelberg sul fiume Neckar",
    caption: "Castello rinascimentale di Heidelberg sul fiume Neckar",
    localData: img_de_heidelberg_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Heidelberg-2726936.jpg/960px-Heidelberg-2726936.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Heidelberg-2726936.jpg",
    author: "Motatcho",
    license: "CC BY-SA 4.0",
    attribution: "Motatcho, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-hildesheim-main": {
    imageId: "de-hildesheim-main",
    alt: "Chiesa ottoniana di San Michele a Hildesheim (UNESCO)",
    caption: "Chiesa ottoniana di San Michele a Hildesheim (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/St_Michaels_Church_Hildesheim.jpg/960px-St_Michaels_Church_Hildesheim.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:St_Michaels_Church_Hildesheim.jpg",
    author: "Heinz-Josef Lücking",
    license: "CC BY-SA 3.0 de",
    attribution: "Heinz-Josef Lücking, CC BY-SA 3.0 de, via Wikimedia Commons",
  },
  "de-kassel-main": {
    imageId: "de-kassel-main",
    alt: "Statua di Ercole e cascate del Bergpark Wilhelmshöhe a Kassel (UNESCO)",
    caption: "Statua di Ercole e cascate del Bergpark Wilhelmshöhe a Kassel (UNESCO)",
    localData: img_de_kassel_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/18-09-26-Kassel-Kerkules-RalfR-DJI_0359_1.jpg/960px-18-09-26-Kassel-Kerkules-RalfR-DJI_0359_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:18-09-26-Kassel-Kerkules-RalfR-DJI_0359_1.jpg",
    author: "Ralf Roletschek",
    license: "GFDL 1.2",
    attribution: "Ralf Roletschek, GFDL 1.2, via Wikimedia Commons",
  },
  "de-kiel-wadden-main": {
    imageId: "de-kiel-wadden-main",
    alt: "Falesie e dune costiere di Sylt nel Mare dei Wadden (UNESCO)",
    caption: "Falesie e dune costiere di Sylt nel Mare dei Wadden (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/13-09-29-nordfriesisches-wattenmeer-RalfR-05.jpg/960px-13-09-29-nordfriesisches-wattenmeer-RalfR-05.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:13-09-29-nordfriesisches-wattenmeer-RalfR-05.jpg",
    author: "Ralf Roletschek",
    license: "CC BY-SA 3.0",
    attribution: "Ralf Roletschek, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-lipsia-main": {
    imageId: "de-lipsia-main",
    alt: "Chiesa di San Tommaso a Lipsia, legata a Johann Sebastian Bach",
    caption: "Chiesa di San Tommaso a Lipsia, legata a Johann Sebastian Bach",
    localData: img_de_lipsia_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Saint_Thomas_church_in_Leipzig_%2818%29.jpg/960px-Saint_Thomas_church_in_Leipzig_%2818%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Saint_Thomas_church_in_Leipzig_(18).jpg",
    author: "Krzysztof Golik",
    license: "CC BY-SA 4.0",
    attribution: "Krzysztof Golik, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-lipsia-nikolai": {
    imageId: "de-lipsia-nikolai",
    alt: "Nikolaikirche a Lipsia, simbolo della Rivoluzione Pacifica del 1989",
    caption: "Nikolaikirche a Lipsia, simbolo della Rivoluzione Pacifica del 1989",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Nicolaikirche_Leipzig.jpg/960px-Nicolaikirche_Leipzig.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Nicolaikirche_Leipzig.jpg",
    author: "JesterWr",
    license: "CC BY 3.0",
    attribution: "JesterWr, CC BY 3.0, via Wikimedia Commons",
  },
  "de-lubecca-main": {
    imageId: "de-lubecca-main",
    alt: "Porta Holstentor e isola anseatica di Lubecca (UNESCO)",
    caption: "Porta Holstentor e isola anseatica di Lubecca (UNESCO)",
    localData: img_de_lubecca_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Holstentor_in_L%C3%BCbeck_Frontseite_-_Zuschnitt.jpg/960px-Holstentor_in_L%C3%BCbeck_Frontseite_-_Zuschnitt.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Holstentor_in_L%C3%BCbeck_Frontseite_-_Zuschnitt.jpg",
    author: "Christian Wolf ( www.c-w-design.de )",
    license: "CC BY-SA 3.0 de",
    attribution: "Christian Wolf ( www.c-w-design.de ), CC BY-SA 3.0 de, via Wikimedia Commons",
  },
  "de-lubecca-marienkirche": {
    imageId: "de-lubecca-marienkirche",
    alt: "Marienkirche in mattoni baltici a Lubecca (UNESCO)",
    caption: "Marienkirche in mattoni baltici a Lubecca (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Luebeck-St_Marien_vom_Turm_von_St_Petri_aus_gesehen-20100905.jpg/960px-Luebeck-St_Marien_vom_Turm_von_St_Petri_aus_gesehen-20100905.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Luebeck-St_Marien_vom_Turm_von_St_Petri_aus_gesehen-20100905.jpg",
    author: "Mylius",
    license: "GFDL 1.2",
    attribution: "Mylius, GFDL 1.2, via Wikimedia Commons",
  },
  "de-magonza-duomo": {
    imageId: "de-magonza-duomo",
    alt: "Duomo Imperiale romanico-gotico di Magonza",
    caption: "Duomo Imperiale romanico-gotico di Magonza",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Mainzer_Dom%2C_Leichhof_%282008-04-23_Sp%29.jpg/960px-Mainzer_Dom%2C_Leichhof_%282008-04-23_Sp%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Mainzer_Dom,_Leichhof_(2008-04-23_Sp).jpg",
    author: "Lothar Spurzem",
    license: "CC BY-SA 2.0 de",
    attribution: "Lothar Spurzem, CC BY-SA 2.0 de, via Wikimedia Commons",
  },
  "de-magonza-spira-main": {
    imageId: "de-magonza-spira-main",
    alt: "Cattedrale imperiale romanica di Spira (UNESCO)",
    caption: "Cattedrale imperiale romanica di Spira (UNESCO)",
    localData: img_de_magonza_spira_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Speyer---Cathedral---South-View---%28Gentry%29.jpg/960px-Speyer---Cathedral---South-View---%28Gentry%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Speyer---Cathedral---South-View---(Gentry).jpg",
    author: "Sole Creator and Copyright Holder: Alfred Hutter aka Gentry",
    license: "Attribution",
    attribution: "Sole Creator and Copyright Holder: Alfred Hutter aka Gentry, Attribution, via Wikimedia Commons",
  },
  "de-marksburg-main": {
    imageId: "de-marksburg-main",
    alt: "Castello intatto di Marksburg sopra Braubach sul Medio Reno (UNESCO)",
    caption: "Castello intatto di Marksburg sopra Braubach sul Medio Reno (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Marksburg_im_Winter.jpg/960px-Marksburg_im_Winter.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Marksburg_im_Winter.jpg",
    author: "Rolf Kranz",
    license: "CC BY-SA 4.0",
    attribution: "Rolf Kranz, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-meissen-main": {
    imageId: "de-meissen-main",
    alt: "Castello Albrechtsburg e Duomo sull’Elba a Meißen",
    caption: "Castello Albrechtsburg e Duomo sull’Elba a Meißen",
    localData: img_de_meissen_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Mei%C3%9Fen%2C_Albrechtsburg_corrected.jpg/960px-Mei%C3%9Fen%2C_Albrechtsburg_corrected.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Mei%C3%9Fen,_Albrechtsburg_corrected.jpg",
    author: "Rolf Kranz",
    license: "CC BY-SA 4.0",
    attribution: "Rolf Kranz, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-monaco-dachau": {
    imageId: "de-monaco-dachau",
    alt: "Memoriale del Campo di Concentramento di Dachau presso Monaco",
    caption: "Memoriale del Campo di Concentramento di Dachau presso Monaco",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Dachau_Gedenkst%C3%A4tte_Aerial.jpg/960px-Dachau_Gedenkst%C3%A4tte_Aerial.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Dachau_Gedenkst%C3%A4tte_Aerial.jpg",
    author: "Bayerische Vermessungsverwaltung – www.geodaten.bayern.de",
    license: "CC BY 3.0",
    attribution: "Bayerische Vermessungsverwaltung – www.geodaten.bayern.de, CC BY 3.0, via Wikimedia Commons",
  },
  "de-monaco-main": {
    imageId: "de-monaco-main",
    alt: "Marienplatz e Nuovo Municipio neogotico a Monaco di Baviera",
    caption: "Marienplatz e Nuovo Municipio neogotico a Monaco di Baviera",
    localData: img_de_monaco_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Neues_Rathaus_und_Marienplatz_M%C3%BCnchen.jpg/960px-Neues_Rathaus_und_Marienplatz_M%C3%BCnchen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Neues_Rathaus_und_Marienplatz_M%C3%BCnchen.jpg",
    author: "Chris 73",
    license: "CC BY-SA 3.0",
    attribution: "Chris 73, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-monaco-nymphenburg": {
    imageId: "de-monaco-nymphenburg",
    alt: "Castello barocco di Nymphenburg a Monaco di Baviera",
    caption: "Castello barocco di Nymphenburg a Monaco di Baviera",
    localData: img_de_monaco_nymphenburg,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Exterior_del_Palacio_de_Nymphenburg%2C_M%C3%BAnich%2C_Alemania61.JPG/960px-Exterior_del_Palacio_de_Nymphenburg%2C_M%C3%BAnich%2C_Alemania61.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Exterior_del_Palacio_de_Nymphenburg,_M%C3%BAnich,_Alemania61.JPG",
    author: "Diego Delso",
    license: "CC BY-SA 3.0",
    attribution: "Diego Delso, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-monaco-pinakothek": {
    imageId: "de-monaco-pinakothek",
    alt: "Alte Pinakothek nel Kunstareal di Monaco di Baviera",
    caption: "Alte Pinakothek nel Kunstareal di Monaco di Baviera",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/M%C3%BCnchen_Alte_Pinakothek_um_1900.jpg/960px-M%C3%BCnchen_Alte_Pinakothek_um_1900.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:M%C3%BCnchen_Alte_Pinakothek_um_1900.jpg",
    author: "Detroit Publishing Co.",
    license: "Public domain",
    attribution: "Detroit Publishing Co., Public domain, via Wikimedia Commons",
  },
  "de-monaco-residenza": {
    imageId: "de-monaco-residenza",
    alt: "Residenza Reale dei Wittelsbach a Monaco di Baviera",
    caption: "Residenza Reale dei Wittelsbach a Monaco di Baviera",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Aerial_image_of_Munich_Residenz.jpg/960px-Aerial_image_of_Munich_Residenz.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Aerial_image_of_Munich_Residenz.jpg",
    author: "Carsten Steger",
    license: "CC BY-SA 4.0",
    attribution: "Carsten Steger, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-moritzburg-main": {
    imageId: "de-moritzburg-main",
    alt: "Castello barocco sull’acqua di Moritzburg in Sassonia",
    caption: "Castello barocco sull’acqua di Moritzburg in Sassonia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Aerial_image_of_Schloss_Moritzburg%2C_Zeitz_%28view_from_the_southwest%29.jpg/960px-Aerial_image_of_Schloss_Moritzburg%2C_Zeitz_%28view_from_the_southwest%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Aerial_image_of_Schloss_Moritzburg,_Zeitz_(view_from_the_southwest).jpg",
    author: "Carsten Steger",
    license: "CC BY-SA 4.0",
    attribution: "Carsten Steger, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-mosella-eltz": {
    imageId: "de-mosella-eltz",
    alt: "Castello medievale di Burg Eltz tra i boschi della Mosella",
    caption: "Castello medievale di Burg Eltz tra i boschi della Mosella",
    localData: img_de_mosella_eltz,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Wierschem%2C_Burg_Eltz%2C_2012-08_CN-01.jpg/960px-Wierschem%2C_Burg_Eltz%2C_2012-08_CN-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wierschem,_Burg_Eltz,_2012-08_CN-01.jpg",
    author: "kaʁstn Disk / Cat",
    license: "CC BY-SA 3.0 de",
    attribution: "kaʁstn Disk / Cat, CC BY-SA 3.0 de, via Wikimedia Commons",
  },
  "de-munster-main": {
    imageId: "de-munster-main",
    alt: "Portici storici del Prinzipalmarkt e Municipio della Pace a Münster",
    caption: "Portici storici del Prinzipalmarkt e Municipio della Pace a Münster",
    localData: img_de_munster_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/MuensterPrinzipalmarkt09.JPG/960px-MuensterPrinzipalmarkt09.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:MuensterPrinzipalmarkt09.JPG",
    author: "Rüdiger Wölk",
    license: "CC BY-SA 2.0 de",
    attribution: "Rüdiger Wölk, CC BY-SA 2.0 de, via Wikimedia Commons",
  },
  "de-muritz-main": {
    imageId: "de-muritz-main",
    alt: "Foreste e specchi d’acqua del Parco Nazionale della Müritz (UNESCO)",
    caption: "Foreste e specchi d’acqua del Parco Nazionale della Müritz (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Havel-Kaebeliksee-11-VI-2007-205.jpg/960px-Havel-Kaebeliksee-11-VI-2007-205.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Havel-Kaebeliksee-11-VI-2007-205.jpg",
    author: "Botaurus-stellaris",
    license: "Public domain",
    attribution: "Botaurus-stellaris, Public domain, via Wikimedia Commons",
  },
  "de-naumburg-duomo": {
    imageId: "de-naumburg-duomo",
    alt: "Duomo tardo-romanico e gotico di Naumburg (UNESCO)",
    caption: "Duomo tardo-romanico e gotico di Naumburg (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Naumburger_Dom_Ostseite.jpg/960px-Naumburger_Dom_Ostseite.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Naumburger_Dom_Ostseite.jpg",
    author: "Kirschgaertner",
    license: "CC BY-SA 4.0",
    attribution: "Kirschgaertner, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-norimberga-doc": {
    imageId: "de-norimberga-doc",
    alt: "Centro di Documentazione sul Nazismo a Norimberga",
    caption: "Centro di Documentazione sul Nazismo a Norimberga",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Documentation_center_entrance_nuernberg_may2011.jpg/960px-Documentation_center_entrance_nuernberg_may2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Documentation_center_entrance_nuernberg_may2011.jpg",
    author: "KaterBegemot",
    license: "CC BY 3.0",
    attribution: "KaterBegemot, CC BY 3.0, via Wikimedia Commons",
  },
  "de-norimberga-main": {
    imageId: "de-norimberga-main",
    alt: "Castello Imperiale (Kaiserburg) di Norimberga",
    caption: "Castello Imperiale (Kaiserburg) di Norimberga",
    localData: img_de_norimberga_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/N%C3%BCrnberg_Burg_ArM.jpg/960px-N%C3%BCrnberg_Burg_ArM.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:N%C3%BCrnberg_Burg_ArM.jpg",
    author: "ArtMechanic",
    license: "CC BY-SA 3.0",
    attribution: "ArtMechanic, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-potsdam-babelsberg": {
    imageId: "de-potsdam-babelsberg",
    alt: "Ponte di Glienicke tra Potsdam e Berlino (UNESCO)",
    caption: "Ponte di Glienicke tra Potsdam e Berlino (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Glienicker_Br%C3%BCcke.JPG/960px-Glienicker_Br%C3%BCcke.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Glienicker_Br%C3%BCcke.JPG",
    author: "Uwca at German Wikipedia",
    license: "Public domain",
    attribution: "Uwca at German Wikipedia, Public domain, via Wikimedia Commons",
  },
  "de-potsdam-cecilienhof": {
    imageId: "de-potsdam-cecilienhof",
    alt: "Castello di Cecilienhof, sede della Conferenza di Potsdam (UNESCO)",
    caption: "Castello di Cecilienhof, sede della Conferenza di Potsdam (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/La_cour_int%C3%A9rieure_du_ch%C3%A2teau_de_Cecilienhof_%28Potsdam%29_%282731361224%29.jpg/960px-La_cour_int%C3%A9rieure_du_ch%C3%A2teau_de_Cecilienhof_%28Potsdam%29_%282731361224%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:La_cour_int%C3%A9rieure_du_ch%C3%A2teau_de_Cecilienhof_(Potsdam)_(2731361224).jpg",
    author: "Jean-Pierre Dalbéra from Paris, France",
    license: "CC BY 2.0",
    attribution: "Jean-Pierre Dalbéra from Paris, France, CC BY 2.0, via Wikimedia Commons",
  },
  "de-potsdam-main": {
    imageId: "de-potsdam-main",
    alt: "Palazzo e vigne terrazzate di Sanssouci a Potsdam (UNESCO)",
    caption: "Palazzo e vigne terrazzate di Sanssouci a Potsdam (UNESCO)",
    localData: img_de_potsdam_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Reflection_of_Sanssouci_Palace.jpg/960px-Reflection_of_Sanssouci_Palace.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Reflection_of_Sanssouci_Palace.jpg",
    author: "Yuropoulos",
    license: "CC BY-SA 4.0",
    attribution: "Yuropoulos, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-potsdam-neues-palais": {
    imageId: "de-potsdam-neues-palais",
    alt: "Neues Palais nel Parco di Sanssouci a Potsdam (UNESCO)",
    caption: "Neues Palais nel Parco di Sanssouci a Potsdam (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Potsdam_Sanssouci_07-2017_img4.jpg/960px-Potsdam_Sanssouci_07-2017_img4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Potsdam_Sanssouci_07-2017_img4.jpg",
    author: "A.Savin",
    license: "FAL",
    attribution: "A.Savin, FAL, via Wikimedia Commons",
  },
  "de-potsdam-pfaueninsel": {
    imageId: "de-potsdam-pfaueninsel",
    alt: "Castello sull’Isola dei Pavoni (Pfaueninsel) a Potsdam (UNESCO)",
    caption: "Castello sull’Isola dei Pavoni (Pfaueninsel) a Potsdam (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Schloss_Pfaueninsel.jpg/960px-Schloss_Pfaueninsel.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Schloss_Pfaueninsel.jpg",
    author: "RThiele",
    license: "CC BY-SA 3.0",
    attribution: "RThiele, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-quedlinburg-main": {
    imageId: "de-quedlinburg-main",
    alt: "Collegiata e centro a graticcio di Quedlinburg (UNESCO)",
    caption: "Collegiata e centro a graticcio di Quedlinburg (UNESCO)",
    localData: img_de_quedlinburg_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Quedlinburg_asv2018-10_img03_Castle.jpg/960px-Quedlinburg_asv2018-10_img03_Castle.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Quedlinburg_asv2018-10_img03_Castle.jpg",
    author: "A.Savin",
    license: "FAL",
    attribution: "A.Savin, FAL, via Wikimedia Commons",
  },
  "de-ratisbona-duomo": {
    imageId: "de-ratisbona-duomo",
    alt: "Cattedrale gotica di San Pietro a Ratisbona (UNESCO)",
    caption: "Cattedrale gotica di San Pietro a Ratisbona (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Regensburg_Dom_160910.jpg/960px-Regensburg_Dom_160910.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Regensburg_Dom_160910.jpg",
    author: "Hpschaefer http://www.reserv-art.de",
    license: "CC BY-SA 3.0",
    attribution: "Hpschaefer http://www.reserv-art.de, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-ratisbona-main": {
    imageId: "de-ratisbona-main",
    alt: "Ponte di Pietra medievale sul Danubio e Duomo di Ratisbona (UNESCO)",
    caption: "Ponte di Pietra medievale sul Danubio e Duomo di Ratisbona (UNESCO)",
    localData: img_de_ratisbona_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Regensburg_-_Steinerne_Bruecke_ohne_Dom.jpg/960px-Regensburg_-_Steinerne_Bruecke_ohne_Dom.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Regensburg_-_Steinerne_Bruecke_ohne_Dom.jpg",
    author: "Hytrion at German Wikipedia",
    license: "CC BY-SA 3.0",
    attribution: "Hytrion at German Wikipedia, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-rothenburg-main": {
    imageId: "de-rothenburg-main",
    alt: "Scorcio medievale del Plönlein a Rothenburg ob der Tauber",
    caption: "Scorcio medievale del Plönlein a Rothenburg ob der Tauber",
    localData: img_de_rothenburg_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Rothenburg_BW_4.JPG/960px-Rothenburg_BW_4.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Rothenburg_BW_4.JPG",
    author: "Berthold Werner",
    license: "Public domain",
    attribution: "Berthold Werner, Public domain, via Wikimedia Commons",
  },
  "de-rudesheim-main": {
    imageId: "de-rudesheim-main",
    alt: "Vigneti del Rheingau e monumento del Niederwald sopra Rüdesheim (UNESCO)",
    caption: "Vigneti del Rheingau e monumento del Niederwald sopra Rüdesheim (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/2018_Niederwalddenkmal_symmetric_ks01.jpg/960px-2018_Niederwalddenkmal_symmetric_ks01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:2018_Niederwalddenkmal_symmetric_ks01.jpg",
    author: "Kreuzschnabel",
    license: "CC BY-SA 3.0",
    attribution: "Kreuzschnabel, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-rugen-main": {
    imageId: "de-rugen-main",
    alt: "Scogliere bianche di creta nel Parco Nazionale di Jasmund su Rügen (UNESCO)",
    caption: "Scogliere bianche di creta nel Parco Nazionale di Jasmund su Rügen (UNESCO)",
    localData: img_de_rugen_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/K%C3%B6nigsstuhl_R%C3%BCgen_2012.JPG/960px-K%C3%B6nigsstuhl_R%C3%BCgen_2012.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:K%C3%B6nigsstuhl_R%C3%BCgen_2012.JPG",
    author: "Felix König",
    license: "CC BY 3.0",
    attribution: "Felix König, CC BY 3.0, via Wikimedia Commons",
  },
  "de-saarbrucken-main": {
    imageId: "de-saarbrucken-main",
    alt: "Ferriera storica di Völklingen nella Saarland (UNESCO)",
    caption: "Ferriera storica di Völklingen nella Saarland (UNESCO)",
    localData: img_de_saarbrucken_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/VH_Eingang_pano.jpg/960px-VH_Eingang_pano.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:VH_Eingang_pano.jpg",
    author: "Lokilech Basispreis Das kann",
    license: "CC BY-SA 3.0",
    attribution: "Lokilech Basispreis Das kann, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-saarschleife-main": {
    imageId: "de-saarschleife-main",
    alt: "Ansa panoramica della Saarschleife a Mettlach",
    caption: "Ansa panoramica della Saarschleife a Mettlach",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/2021.07_-_Saarschleife.jpg/960px-2021.07_-_Saarschleife.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:2021.07_-_Saarschleife.jpg",
    author: "Akveniam",
    license: "CC0",
    attribution: "Akveniam, CC0, via Wikimedia Commons",
  },
  "de-schwerin-main": {
    imageId: "de-schwerin-main",
    alt: "Castello di Schwerin sull’isola lacustre (UNESCO)",
    caption: "Castello di Schwerin sull’isola lacustre (UNESCO)",
    localData: img_de_schwerin_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Aerial_image_of_Schwerin_Castle_%28view_from_the_east%29.jpg/960px-Aerial_image_of_Schwerin_Castle_%28view_from_the_east%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Aerial_image_of_Schwerin_Castle_(view_from_the_east).jpg",
    author: "Carsten Steger",
    license: "CC BY-SA 4.0",
    attribution: "Carsten Steger, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-spreewald-main": {
    imageId: "de-spreewald-main",
    alt: "Canali nella Riserva della Biosfera dello Spreewald",
    caption: "Canali nella Riserva della Biosfera dello Spreewald",
    localData: img_de_spreewald_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Spreewald_04-2016_img03_Spree_near_Luebbenau.jpg/960px-Spreewald_04-2016_img03_Spree_near_Luebbenau.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Spreewald_04-2016_img03_Spree_near_Luebbenau.jpg",
    author: "A.Savin",
    license: "FAL",
    attribution: "A.Savin, FAL, via Wikimedia Commons",
  },
  "de-stoccarda-main": {
    imageId: "de-stoccarda-main",
    alt: "Schlossplatz e Palazzo Nuovo nel cuore di Stoccarda",
    caption: "Schlossplatz e Palazzo Nuovo nel cuore di Stoccarda",
    localData: img_de_stoccarda_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Neues_Schloss_Schlossplatz_Stuttgart_2015_03.jpg/960px-Neues_Schloss_Schlossplatz_Stuttgart_2015_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Neues_Schloss_Schlossplatz_Stuttgart_2015_03.jpg",
    author: "Julian Herzog ( Website )",
    license: "CC BY 4.0",
    attribution: "Julian Herzog ( Website ), CC BY 4.0, via Wikimedia Commons",
  },
  "de-stoccarda-mercedes": {
    imageId: "de-stoccarda-mercedes",
    alt: "Museo Mercedes-Benz a Stoccarda",
    caption: "Museo Mercedes-Benz a Stoccarda",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Mercedes-Benz_Museum_201312_02_sunset.jpg/960px-Mercedes-Benz_Museum_201312_02_sunset.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Museum_201312_02_sunset.jpg",
    author: "Julian Herzog ( Website )",
    license: "CC BY 4.0",
    attribution: "Julian Herzog ( Website ), CC BY 4.0, via Wikimedia Commons",
  },
  "de-stoccarda-weissenhof": {
    imageId: "de-stoccarda-weissenhof",
    alt: "Quartiere razionalista del Weissenhof a Stoccarda (UNESCO)",
    caption: "Quartiere razionalista del Weissenhof a Stoccarda (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Weissenhof-Luftbild-2004.01.jpg/960px-Weissenhof-Luftbild-2004.01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Weissenhof-Luftbild-2004.01.jpg",
    author: "Veit Mueller &amp; Martin Losberger",
    license: "CC BY-SA 3.0",
    attribution: "Veit Mueller &amp; Martin Losberger, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-stralsund-wismar": {
    imageId: "de-stralsund-wismar",
    alt: "Municipio gotico anseatico di Stralsund (UNESCO)",
    caption: "Municipio gotico anseatico di Stralsund (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Portal_Jacobiturmstr._32a_in_Stralsund_%282015%29.jpg/960px-Portal_Jacobiturmstr._32a_in_Stralsund_%282015%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Portal_Jacobiturmstr._32a_in_Stralsund_(2015).jpg",
    author: "JoachimKohler-HB",
    license: "CC BY-SA 4.0",
    attribution: "JoachimKohler-HB, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-treviri-basilica": {
    imageId: "de-treviri-basilica",
    alt: "Aula Palatina romana di Costantino a Treviri (UNESCO)",
    caption: "Aula Palatina romana di Costantino a Treviri (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Trier_Konstantinbasilika_BW_1.JPG/960px-Trier_Konstantinbasilika_BW_1.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Trier_Konstantinbasilika_BW_1.JPG",
    author: "Berthold Werner",
    license: "Public domain",
    attribution: "Berthold Werner, Public domain, via Wikimedia Commons",
  },
  "de-treviri-duomo": {
    imageId: "de-treviri-duomo",
    alt: "Duomo di San Pietro e Liebfrauenkirche a Treviri (UNESCO)",
    caption: "Duomo di San Pietro e Liebfrauenkirche a Treviri (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Trier_BW_2013-04-14_15-59-54.JPG/960px-Trier_BW_2013-04-14_15-59-54.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Trier_BW_2013-04-14_15-59-54.JPG",
    author: "Berthold Werner",
    license: "CC BY-SA 3.0",
    attribution: "Berthold Werner, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-treviri-main": {
    imageId: "de-treviri-main",
    alt: "Porta Nigra romana a Treviri (UNESCO)",
    caption: "Porta Nigra romana a Treviri (UNESCO)",
    localData: img_de_treviri_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Porta_Nigra_morgens_%28100MP%29.jpg/960px-Porta_Nigra_morgens_%28100MP%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Porta_Nigra_morgens_(100MP).jpg",
    author: "Thomas Wolf , www.foto-tw.de",
    license: "CC BY-SA 3.0 de",
    attribution: "Thomas Wolf , www.foto-tw.de, CC BY-SA 3.0 de, via Wikimedia Commons",
  },
  "de-turingia-hainich": {
    imageId: "de-turingia-hainich",
    alt: "Faggete primarie UNESCO del Parco Nazionale di Hainich",
    caption: "Faggete primarie UNESCO del Parco Nazionale di Hainich",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/NLP_Bunte_Baumkronen_und_Hainichbogen.jpg/960px-NLP_Bunte_Baumkronen_und_Hainichbogen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:NLP_Bunte_Baumkronen_und_Hainichbogen.jpg",
    author: "Michael Fiegle",
    license: "CC BY-SA 3.0",
    attribution: "Michael Fiegle, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-turingia-wartburg": {
    imageId: "de-turingia-wartburg",
    alt: "Castello della Wartburg sopra Eisenach in Turingia (UNESCO)",
    caption: "Castello della Wartburg sopra Eisenach in Turingia (UNESCO)",
    localData: img_de_turingia_wartburg,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Thuringia_Eisenach_asv2020-07_img23_Wartburg_Castle.jpg/960px-Thuringia_Eisenach_asv2020-07_img23_Wartburg_Castle.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Thuringia_Eisenach_asv2020-07_img23_Wartburg_Castle.jpg",
    author: "A.Savin",
    license: "FAL",
    attribution: "A.Savin, FAL, via Wikimedia Commons",
  },
  "de-ulma-main": {
    imageId: "de-ulma-main",
    alt: "Cattedrale di Ulma con il campanile gotico più alto al mondo",
    caption: "Cattedrale di Ulma con il campanile gotico più alto al mondo",
    localData: img_de_ulma_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Ulmer_M%C3%BCnster-M%C3%BCnsterplatz_%28cropped%29.jpg/960px-Ulmer_M%C3%BCnster-M%C3%BCnsterplatz_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Ulmer_M%C3%BCnster-M%C3%BCnsterplatz_(cropped).jpg",
    author: "Martin Kraft",
    license: "CC BY-SA 3.0",
    attribution: "Martin Kraft, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-valle-reno-main": {
    imageId: "de-valle-reno-main",
    alt: "La rupe della Loreley nella Valle Superiore del Medio Reno (UNESCO)",
    caption: "La rupe della Loreley nella Valle Superiore del Medio Reno (UNESCO)",
    localData: img_de_valle_reno_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Burg_Katz_und_Loreley.jpg/960px-Burg_Katz_und_Loreley.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Burg_Katz_und_Loreley.jpg",
    author: "Jörg Braukmann",
    license: "CC BY-SA 4.0",
    attribution: "Jörg Braukmann, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-wadden-ni-main": {
    imageId: "de-wadden-ni-main",
    alt: "Spiagge dell’isola di Langeoog nel Mare dei Wadden Basso-Sassone (UNESCO)",
    caption: "Spiagge dell’isola di Langeoog nel Mare dei Wadden Basso-Sassone (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Langeoog_auf_Langeoog_20200910_DSC3335.jpg/960px-Langeoog_auf_Langeoog_20200910_DSC3335.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Langeoog_auf_Langeoog_20200910_DSC3335.jpg",
    author: "PantheraLeo1359531",
    license: "CC BY 4.0",
    attribution: "PantheraLeo1359531, CC BY 4.0, via Wikimedia Commons",
  },
  "de-weimar-biblioteca": {
    imageId: "de-weimar-biblioteca",
    alt: "Sala Rococò della Biblioteca Anna Amalia a Weimar (UNESCO)",
    caption: "Sala Rococò della Biblioteca Anna Amalia a Weimar (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Weimar%2C_Herzogin_Anna_Amalia_Bibliothek%2C_2019-09_CN-02.jpg/960px-Weimar%2C_Herzogin_Anna_Amalia_Bibliothek%2C_2019-09_CN-02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Weimar,_Herzogin_Anna_Amalia_Bibliothek,_2019-09_CN-02.jpg",
    author: "Steffen Schmitz ( more photos )",
    license: "CC BY-SA 4.0",
    attribution: "Steffen Schmitz ( more photos ), CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-weimar-buchenwald": {
    imageId: "de-weimar-buchenwald",
    alt: "Memoriale di Buchenwald presso Weimar",
    caption: "Memoriale di Buchenwald presso Weimar",
    remoteUrl: "https://upload.wikimedia.org/wikipedia/commons/8/82/Fotothek_df_ps_0006145_Denkm%C3%A4ler_-_Denkmale_-_Ehrenm%C3%A4ler_-_Ehrenmale_%5E_Ereignisd.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Fotothek_df_ps_0006145_Denkm%C3%A4ler_-_Denkmale_-_Ehrenm%C3%A4ler_-_Ehrenmale_%5E_Ereignisd.jpg",
    author: "Richard Peter",
    license: "CC BY-SA 3.0 de",
    attribution: "Richard Peter, CC BY-SA 3.0 de, via Wikimedia Commons",
  },
  "de-weimar-castello": {
    imageId: "de-weimar-castello",
    alt: "Castello e Parco lungo l’Ilm a Weimar Classica (UNESCO)",
    caption: "Castello e Parco lungo l’Ilm a Weimar Classica (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Weimar%2C_Stadtschloss%2C_2019-09_CN-09.jpg/960px-Weimar%2C_Stadtschloss%2C_2019-09_CN-09.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Weimar,_Stadtschloss,_2019-09_CN-09.jpg",
    author: "Steffen Schmitz ( more photos )",
    license: "CC BY-SA 4.0",
    attribution: "Steffen Schmitz ( more photos ), CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-weimar-main": {
    imageId: "de-weimar-main",
    alt: "Casa di Goethe su Frauenplan a Weimar Classica (UNESCO)",
    caption: "Casa di Goethe su Frauenplan a Weimar Classica (UNESCO)",
    localData: img_de_weimar_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Goethes_Wohnhaus_in_Weimar_01.jpg/960px-Goethes_Wohnhaus_in_Weimar_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Goethes_Wohnhaus_in_Weimar_01.jpg",
    author: "JensKunstfreund",
    license: "CC BY-SA 4.0",
    attribution: "JensKunstfreund, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-wiesbaden-darmstadt": {
    imageId: "de-wiesbaden-darmstadt",
    alt: "Colonia degli artisti sulla Mathildenhöhe a Darmstadt (UNESCO)",
    caption: "Colonia degli artisti sulla Mathildenhöhe a Darmstadt (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Darmstadt_Mathildenh%C3%B6he.jpg/960px-Darmstadt_Mathildenh%C3%B6he.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Darmstadt_Mathildenh%C3%B6he.jpg",
    author: "Thomas Wolf , www.foto-tw.de",
    license: "CC BY-SA 3.0 de",
    attribution: "Thomas Wolf , www.foto-tw.de, CC BY-SA 3.0 de, via Wikimedia Commons",
  },
  "de-wittenberg-lutero": {
    imageId: "de-wittenberg-lutero",
    alt: "Schlosskirche a Wittenberg, luogo delle Tesi di Martin Lutero (UNESCO)",
    caption: "Schlosskirche a Wittenberg, luogo delle Tesi di Martin Lutero (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Schlosskirche_Wittenberg_Luftbild_2024_Toni_Klemm.jpg/960px-Schlosskirche_Wittenberg_Luftbild_2024_Toni_Klemm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Schlosskirche_Wittenberg_Luftbild_2024_Toni_Klemm.jpg",
    author: "Toniklemm",
    license: "CC BY-SA 4.0",
    attribution: "Toniklemm, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-worlitz-main": {
    imageId: "de-worlitz-main",
    alt: "Regno dei Giardini di Dessau-Wörlitz (UNESCO)",
    caption: "Regno dei Giardini di Dessau-Wörlitz (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Woerlitzpark81.jpg/960px-Woerlitzpark81.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Woerlitzpark81.jpg",
    author: "Erbanor at German Wikipedia ( Original text: Erbanor )",
    license: "Public domain",
    attribution: "Erbanor at German Wikipedia ( Original text: Erbanor ), Public domain, via Wikimedia Commons",
  },
  "de-worms-duomo": {
    imageId: "de-worms-duomo",
    alt: "Duomo Imperiale di Worms e patrimonio ShUM (UNESCO)",
    caption: "Duomo Imperiale di Worms e patrimonio ShUM (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Wormser_Dom_Westfassade.jpg/960px-Wormser_Dom_Westfassade.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wormser_Dom_Westfassade.jpg",
    author: "H.Helmlechner",
    license: "CC BY-SA 4.0",
    attribution: "H.Helmlechner, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "de-wurzburg-main": {
    imageId: "de-wurzburg-main",
    alt: "Ponte Vecchio sul Meno e Fortezza di Marienberg a Würzburg",
    caption: "Ponte Vecchio sul Meno e Fortezza di Marienberg a Würzburg",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Panorama_Alte_Mainbr%C3%BCcke_W%C3%BCrzburg.jpg/960px-Panorama_Alte_Mainbr%C3%BCcke_W%C3%BCrzburg.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Panorama_Alte_Mainbr%C3%BCcke_W%C3%BCrzburg.jpg",
    author: "Tors",
    license: "CC BY-SA 3.0",
    attribution: "Tors, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "de-wurzburg-residenza": {
    imageId: "de-wurzburg-residenza",
    alt: "Residenza barocca di Würzburg progettata da Balthasar Neumann (UNESCO)",
    caption: "Residenza barocca di Würzburg progettata da Balthasar Neumann (UNESCO)",
    localData: img_de_wurzburg_residenza,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Aerial_image_of_W%C3%BCrzburg_Residence_%28view_from_the_east%29.jpg/960px-Aerial_image_of_W%C3%BCrzburg_Residence_%28view_from_the_east%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Aerial_image_of_W%C3%BCrzburg_Residence_(view_from_the_east).jpg",
    author: "Carsten Steger",
    license: "CC BY-SA 4.0",
    attribution: "Carsten Steger, CC BY-SA 4.0, via Wikimedia Commons",
  },
};

export const GERMAN_VOIVODESHIP_MEDIA: Record<string, EntityMediaMapping> = {
  "berlino": {
    "mainPhotoId": "de-berlino-main",
    "galleryPhotoIds": [
      "de-berlino-museumsinsel",
      "de-berlino-reichstag",
      "de-berlino-east-side",
      "de-berlino-charlottenburg"
    ]
  },
  "brandeburgo": {
    "mainPhotoId": "de-potsdam-main",
    "galleryPhotoIds": [
      "de-potsdam-neues-palais",
      "de-potsdam-cecilienhof",
      "de-spreewald-main"
    ]
  },
  "baviera": {
    "mainPhotoId": "de-monaco-main",
    "galleryPhotoIds": [
      "de-alpi-bavaresi-main",
      "de-norimberga-main",
      "de-bamberga-main",
      "de-wurzburg-residenza"
    ]
  },
  "baden-wurttemberg": {
    "mainPhotoId": "de-heidelberg-main",
    "galleryPhotoIds": [
      "de-stoccarda-main",
      "de-foresta-nera-main",
      "de-ulma-main",
      "de-baden-baden-main"
    ]
  },
  "sassonia": {
    "mainPhotoId": "de-dresda-main",
    "galleryPhotoIds": [
      "de-dresda-zwinger",
      "de-dresda-bastei",
      "de-lipsia-main",
      "de-meissen-main"
    ]
  },
  "renania-settentrionale-vestfalia": {
    "mainPhotoId": "de-colonia-main",
    "galleryPhotoIds": [
      "de-aquisgrana-main",
      "de-dusseldorf-ruhr-main",
      "de-munster-main",
      "de-bruhl-main"
    ]
  },
  "renania-palatinato": {
    "mainPhotoId": "de-treviri-main",
    "galleryPhotoIds": [
      "de-valle-reno-main",
      "de-mosella-eltz",
      "de-magonza-spira-main"
    ]
  },
  "assia": {
    "mainPhotoId": "de-francoforte-main",
    "galleryPhotoIds": [
      "de-kassel-main",
      "de-wiesbaden-darmstadt",
      "de-francoforte-stadel"
    ]
  },
  "amburgo": {
    "mainPhotoId": "de-amburgo-main",
    "galleryPhotoIds": [
      "de-amburgo-elbphilharmonie",
      "de-amburgo-michel"
    ]
  },
  "brema": {
    "mainPhotoId": "de-brema-main",
    "galleryPhotoIds": [
      "de-brema-schnoor"
    ]
  },
  "schleswig-holstein": {
    "mainPhotoId": "de-lubecca-main",
    "galleryPhotoIds": [
      "de-lubecca-marienkirche",
      "de-kiel-wadden-main",
      "de-haithabu-main"
    ]
  },
  "meclemburgo-pomerania-anteriore": {
    "mainPhotoId": "de-schwerin-main",
    "galleryPhotoIds": [
      "de-rugen-main",
      "de-stralsund-wismar",
      "de-muritz-main"
    ]
  },
  "bassa-sassonia": {
    "mainPhotoId": "de-goslar-main",
    "galleryPhotoIds": [
      "de-hannover-main",
      "de-hildesheim-main",
      "de-alfeld-fagus",
      "de-gottinga-main"
    ]
  },
  "sassonia-anhalt": {
    "mainPhotoId": "de-dessau-main",
    "galleryPhotoIds": [
      "de-quedlinburg-main",
      "de-naumburg-duomo",
      "de-wittenberg-lutero",
      "de-worlitz-main"
    ]
  },
  "turingia": {
    "mainPhotoId": "de-weimar-main",
    "galleryPhotoIds": [
      "de-turingia-wartburg",
      "de-erfurt-main",
      "de-weimar-biblioteca"
    ]
  },
  "saarland": {
    "mainPhotoId": "de-saarbrucken-main",
    "galleryPhotoIds": [
      "de-saarschleife-main"
    ]
  }
};

export const GERMAN_CITY_MEDIA: Record<string, EntityMediaMapping> = {
  "berlino": {
    "mainPhotoId": "de-berlino-main",
    "galleryPhotoIds": [
      "de-berlino-museumsinsel",
      "de-berlino-reichstag",
      "de-berlino-olocausto",
      "de-berlino-east-side"
    ]
  },
  "potsdam": {
    "mainPhotoId": "de-potsdam-main",
    "galleryPhotoIds": [
      "de-potsdam-neues-palais",
      "de-potsdam-cecilienhof",
      "de-potsdam-pfaueninsel"
    ]
  },
  "spreewald-cottbus": {
    "mainPhotoId": "de-spreewald-main"
  },
  "brandeburgo-havel": {
    "mainPhotoId": "de-brandenburg-havel-main"
  },
  "monaco": {
    "mainPhotoId": "de-monaco-main",
    "galleryPhotoIds": [
      "de-monaco-residenza",
      "de-monaco-nymphenburg",
      "de-monaco-pinakothek"
    ]
  },
  "norimberga": {
    "mainPhotoId": "de-norimberga-main",
    "galleryPhotoIds": [
      "de-norimberga-doc"
    ]
  },
  "bamberga": {
    "mainPhotoId": "de-bamberga-main",
    "galleryPhotoIds": [
      "de-bamberga-duomo",
      "de-bamberga-residenza"
    ]
  },
  "wurzburg": {
    "mainPhotoId": "de-wurzburg-residenza",
    "galleryPhotoIds": [
      "de-wurzburg-main"
    ]
  },
  "ratisbona": {
    "mainPhotoId": "de-ratisbona-main",
    "galleryPhotoIds": [
      "de-ratisbona-duomo"
    ]
  },
  "rothenburg-baviera": {
    "mainPhotoId": "de-rothenburg-main",
    "galleryPhotoIds": [
      "de-augusta-main"
    ]
  },
  "alpi-bavaresi": {
    "mainPhotoId": "de-alpi-bavaresi-main",
    "galleryPhotoIds": [
      "de-alpi-wieskirche",
      "de-alpi-zugspitze",
      "de-alpi-konigssee"
    ]
  },
  "stoccarda": {
    "mainPhotoId": "de-stoccarda-main",
    "galleryPhotoIds": [
      "de-stoccarda-mercedes",
      "de-stoccarda-weissenhof"
    ]
  },
  "heidelberg": {
    "mainPhotoId": "de-heidelberg-main"
  },
  "foresta-nera": {
    "mainPhotoId": "de-foresta-nera-main",
    "galleryPhotoIds": [
      "de-foresta-nera-parco"
    ]
  },
  "baden-baden": {
    "mainPhotoId": "de-baden-baden-main",
    "galleryPhotoIds": [
      "de-baden-maulbronn",
      "de-bodensee-reichenau"
    ]
  },
  "ulma": {
    "mainPhotoId": "de-ulma-main"
  },
  "dresda": {
    "mainPhotoId": "de-dresda-main",
    "galleryPhotoIds": [
      "de-dresda-zwinger",
      "de-dresda-residenz",
      "de-dresda-bastei"
    ]
  },
  "lipsia": {
    "mainPhotoId": "de-lipsia-main",
    "galleryPhotoIds": [
      "de-lipsia-nikolai"
    ]
  },
  "meissen-sassonia": {
    "mainPhotoId": "de-meissen-main",
    "galleryPhotoIds": [
      "de-erzgebirge-main",
      "de-moritzburg-main"
    ]
  },
  "colonia": {
    "mainPhotoId": "de-colonia-main",
    "galleryPhotoIds": [
      "de-colonia-ludwig"
    ]
  },
  "aquisgrana": {
    "mainPhotoId": "de-aquisgrana-main"
  },
  "dusseldorf-ruhr": {
    "mainPhotoId": "de-dusseldorf-ruhr-main",
    "galleryPhotoIds": [
      "de-bruhl-main"
    ]
  },
  "munster": {
    "mainPhotoId": "de-munster-main"
  },
  "treviri": {
    "mainPhotoId": "de-treviri-main",
    "galleryPhotoIds": [
      "de-treviri-duomo",
      "de-treviri-basilica",
      "de-mosella-eltz"
    ]
  },
  "valle-del-reno": {
    "mainPhotoId": "de-valle-reno-main",
    "galleryPhotoIds": [
      "de-coblenza-main",
      "de-marksburg-main",
      "de-rudesheim-main"
    ]
  },
  "magonza-spira": {
    "mainPhotoId": "de-magonza-spira-main",
    "galleryPhotoIds": [
      "de-magonza-duomo",
      "de-worms-duomo"
    ]
  },
  "francoforte": {
    "mainPhotoId": "de-francoforte-main",
    "galleryPhotoIds": [
      "de-francoforte-stadel"
    ]
  },
  "kassel-assia": {
    "mainPhotoId": "de-kassel-main",
    "galleryPhotoIds": [
      "de-wiesbaden-darmstadt"
    ]
  },
  "amburgo": {
    "mainPhotoId": "de-amburgo-main",
    "galleryPhotoIds": [
      "de-amburgo-elbphilharmonie",
      "de-amburgo-michel"
    ]
  },
  "brema": {
    "mainPhotoId": "de-brema-main",
    "galleryPhotoIds": [
      "de-brema-schnoor"
    ]
  },
  "lubecca": {
    "mainPhotoId": "de-lubecca-main",
    "galleryPhotoIds": [
      "de-lubecca-marienkirche"
    ]
  },
  "kiel-mare-wadden": {
    "mainPhotoId": "de-kiel-wadden-main",
    "galleryPhotoIds": [
      "de-haithabu-main"
    ]
  },
  "schwerin-rostock": {
    "mainPhotoId": "de-schwerin-main",
    "galleryPhotoIds": [
      "de-stralsund-wismar",
      "de-muritz-main"
    ]
  },
  "rugen": {
    "mainPhotoId": "de-rugen-main"
  },
  "hannover": {
    "mainPhotoId": "de-hannover-main",
    "galleryPhotoIds": [
      "de-alfeld-fagus"
    ]
  },
  "goslar-harz": {
    "mainPhotoId": "de-goslar-main",
    "galleryPhotoIds": [
      "de-hildesheim-main"
    ]
  },
  "gottinga-wadden": {
    "mainPhotoId": "de-gottinga-main",
    "galleryPhotoIds": [
      "de-wadden-ni-main"
    ]
  },
  "dessau-wittenberg": {
    "mainPhotoId": "de-dessau-main",
    "galleryPhotoIds": [
      "de-worlitz-main",
      "de-wittenberg-lutero"
    ]
  },
  "quedlinburg": {
    "mainPhotoId": "de-quedlinburg-main",
    "galleryPhotoIds": [
      "de-quedlinburg-main",
      "de-goslar-main"
    ]
  },
  "naumburg": {
    "mainPhotoId": "de-naumburg-duomo",
    "galleryPhotoIds": [
      "de-naumburg-duomo"
    ]
  },
  "weimar": {
    "mainPhotoId": "de-weimar-main",
    "galleryPhotoIds": [
      "de-weimar-castello",
      "de-weimar-biblioteca",
      "de-weimar-buchenwald"
    ]
  },
  "erfurt-eisenach": {
    "mainPhotoId": "de-erfurt-main",
    "galleryPhotoIds": [
      "de-turingia-wartburg",
      "de-turingia-hainich"
    ]
  },
  "saarbrucken": {
    "mainPhotoId": "de-saarbrucken-main",
    "galleryPhotoIds": [
      "de-saarschleife-main"
    ]
  }
};

export const GERMAN_PLACE_MEDIA: Record<string, EntityMediaMapping> = {
  // === BERLINO (14) ===
  "berlino-porta-brandeburgo": {
    mainPhotoId: "de-berlino-main",
    galleryPhotoIds: ["de-berlino-reichstag", "de-berlino-museumsinsel"],
  },
  "berlino-isola-dei-musei": {
    mainPhotoId: "de-berlino-museumsinsel",
    galleryPhotoIds: ["de-berlino-pergamon", "de-berlino-main"],
  },
  "berlino-pergamon-neues": {
    mainPhotoId: "de-berlino-pergamon",
    galleryPhotoIds: ["de-berlino-museumsinsel"],
  },
  "berlino-duomo": {
    mainPhotoId: "de-berlino-museumsinsel",
    galleryPhotoIds: ["de-berlino-main", "de-berlino-pergamon"],
  },
  "berlino-reichstag": {
    mainPhotoId: "de-berlino-reichstag",
    galleryPhotoIds: ["de-berlino-main", "de-berlino-olocausto"],
  },
  "berlino-gendarmenmarkt": {
    mainPhotoId: "de-berlino-main",
    galleryPhotoIds: ["de-berlino-museumsinsel", "de-berlino-reichstag"],
  },
  "berlino-nikolaiviertel-rotes-rathaus": {
    mainPhotoId: "de-berlino-museumsinsel",
    galleryPhotoIds: ["de-berlino-main", "de-berlino-east-side"],
  },
  "berlino-alexanderplatz-tv": {
    mainPhotoId: "de-berlino-main",
    galleryPhotoIds: ["de-berlino-east-side", "de-berlino-reichstag"],
  },
  "berlino-memoriale-olocausto": {
    mainPhotoId: "de-berlino-olocausto",
    galleryPhotoIds: ["de-berlino-main", "de-berlino-reichstag"],
  },
  "berlino-east-side-gallery": {
    mainPhotoId: "de-berlino-east-side",
    galleryPhotoIds: ["de-berlino-olocausto", "de-berlino-main"],
  },
  "berlino-topografia-checkpoint": {
    mainPhotoId: "de-berlino-east-side",
    galleryPhotoIds: ["de-berlino-olocausto", "de-berlino-reichstag"],
  },
  "berlino-hackesche-hofe-prenzlauer": {
    mainPhotoId: "de-berlino-east-side",
    galleryPhotoIds: ["de-berlino-museumsinsel", "de-berlino-main"],
  },
  "berlino-gedachtniskirche-kudamm": {
    mainPhotoId: "de-berlino-charlottenburg",
    galleryPhotoIds: ["de-berlino-main", "de-berlino-reichstag"],
  },
  "berlino-charlottenburg": {
    mainPhotoId: "de-berlino-charlottenburg",
    galleryPhotoIds: ["de-berlino-main", "de-potsdam-main"],
  },

  // === POTSDAM (9) ===
  "potsdam-sanssouci": {
    mainPhotoId: "de-potsdam-main",
    galleryPhotoIds: ["de-potsdam-neues-palais", "de-potsdam-pfaueninsel"],
  },
  "potsdam-neues-palais": {
    mainPhotoId: "de-potsdam-neues-palais",
    galleryPhotoIds: ["de-potsdam-main", "de-potsdam-cecilienhof"],
  },
  "potsdam-orangerie-drachenhaus": {
    mainPhotoId: "de-potsdam-main",
    galleryPhotoIds: ["de-potsdam-neues-palais", "de-potsdam-pfaueninsel"],
  },
  "potsdam-quartiere-olandese": {
    mainPhotoId: "de-potsdam-main",
    galleryPhotoIds: ["de-potsdam-cecilienhof", "de-potsdam-neues-palais"],
  },
  "potsdam-alter-markt-nikolaikirche": {
    mainPhotoId: "de-potsdam-neues-palais",
    galleryPhotoIds: ["de-potsdam-main", "de-potsdam-cecilienhof"],
  },
  "potsdam-alexandrowka-pfingstberg": {
    mainPhotoId: "de-potsdam-pfaueninsel",
    galleryPhotoIds: ["de-potsdam-main", "de-potsdam-cecilienhof"],
  },
  "potsdam-cecilienhof": {
    mainPhotoId: "de-potsdam-cecilienhof",
    galleryPhotoIds: ["de-potsdam-main", "de-potsdam-pfaueninsel"],
  },
  "potsdam-babelsberg": {
    mainPhotoId: "de-potsdam-babelsberg",
    galleryPhotoIds: ["de-potsdam-main", "de-potsdam-neues-palais"],
  },
  "potsdam-isola-pavoni": {
    mainPhotoId: "de-potsdam-pfaueninsel",
    galleryPhotoIds: ["de-potsdam-main", "de-potsdam-cecilienhof"],
  },

  // === SPREEWALD E COTTBUS (5) ===
  "spreewald-riserva": {
    mainPhotoId: "de-spreewald-main",
    galleryPhotoIds: ["de-worlitz-main", "de-muritz-main"],
  },
  "spreewald-lehde-museo": {
    mainPhotoId: "de-spreewald-main",
    galleryPhotoIds: ["de-worlitz-main"],
  },
  "cottbus-branitz": {
    mainPhotoId: "de-worlitz-main",
    galleryPhotoIds: ["de-spreewald-main", "de-moritzburg-main"],
  },
  "cottbus-altmarkt": {
    mainPhotoId: "de-spreewald-main",
    galleryPhotoIds: ["de-worlitz-main"],
  },
  "cottbus-spremberger-wendisches": {
    mainPhotoId: "de-spreewald-main",
    galleryPhotoIds: ["de-brandenburg-havel-main"],
  },

  // === BRANDEBURGO AN DER HAVEL E CHORIN (5) ===
  "brandenburg-duomo": {
    mainPhotoId: "de-brandenburg-havel-main",
    galleryPhotoIds: ["de-lubecca-marienkirche"],
  },
  "brandenburg-municipio": {
    mainPhotoId: "de-brandenburg-havel-main",
    galleryPhotoIds: ["de-lubecca-main"],
  },
  "brandenburg-st-katharinen": {
    mainPhotoId: "de-brandenburg-havel-main",
    galleryPhotoIds: ["de-lubecca-marienkirche"],
  },
  "brandenburg-pauli-monastero": {
    mainPhotoId: "de-brandenburg-havel-main",
    galleryPhotoIds: ["de-lubecca-marienkirche"],
  },
  "chorin-abbazia": {
    mainPhotoId: "de-brandenburg-havel-main",
    galleryPhotoIds: ["de-lubecca-marienkirche", "de-baden-maulbronn"],
  },

  // === MONACO DI BAVIERA (12) ===
  "monaco-marienplatz": {
    mainPhotoId: "de-monaco-main",
    galleryPhotoIds: ["de-monaco-residenza", "de-monaco-pinakothek"],
  },
  "monaco-san-pietro-viktualienmarkt": {
    mainPhotoId: "de-monaco-main",
    galleryPhotoIds: ["de-monaco-residenza"],
  },
  "monaco-frauenkirche": {
    mainPhotoId: "de-monaco-main",
    galleryPhotoIds: ["de-monaco-residenza"],
  },
  "monaco-residenza": {
    mainPhotoId: "de-monaco-residenza",
    galleryPhotoIds: ["de-monaco-main", "de-monaco-nymphenburg"],
  },
  "monaco-theatinerkirche-hofgarten": {
    mainPhotoId: "de-monaco-residenza",
    galleryPhotoIds: ["de-monaco-main", "de-monaco-nymphenburg"],
  },
  "monaco-englischer-garten": {
    mainPhotoId: "de-monaco-nymphenburg",
    galleryPhotoIds: ["de-monaco-main", "de-monaco-residenza"],
  },
  "monaco-alte-pinakothek": {
    mainPhotoId: "de-monaco-pinakothek",
    galleryPhotoIds: ["de-monaco-residenza", "de-monaco-main"],
  },
  "monaco-pinakothek-kunstareal": {
    mainPhotoId: "de-monaco-pinakothek",
    galleryPhotoIds: ["de-monaco-residenza"],
  },
  "monaco-deutsches-museum": {
    mainPhotoId: "de-monaco-pinakothek",
    galleryPhotoIds: ["de-monaco-main"],
  },
  "monaco-nymphenburg": {
    mainPhotoId: "de-monaco-nymphenburg",
    galleryPhotoIds: ["de-monaco-residenza", "de-monaco-main"],
  },
  "monaco-olympiapark-bmw": {
    mainPhotoId: "de-monaco-pinakothek",
    galleryPhotoIds: ["de-stoccarda-mercedes", "de-monaco-main"],
  },
  "monaco-dachau-memoriale": {
    mainPhotoId: "de-monaco-dachau",
    galleryPhotoIds: ["de-monaco-main"],
  },

  // === NORIMBERGA (9) ===
  "norimberga-kaiserburg": {
    mainPhotoId: "de-norimberga-main",
    galleryPhotoIds: ["de-norimberga-doc"],
  },
  "norimberga-hauptmarkt": {
    mainPhotoId: "de-norimberga-main",
    galleryPhotoIds: ["de-bamberga-main"],
  },
  "norimberga-frauenkirche-fontana": {
    mainPhotoId: "de-norimberga-main",
    galleryPhotoIds: ["de-bamberga-duomo"],
  },
  "norimberga-casa-durer": {
    mainPhotoId: "de-norimberga-main",
    galleryPhotoIds: ["de-rothenburg-main"],
  },
  "norimberga-sebaldus-heilig-geist": {
    mainPhotoId: "de-norimberga-main",
    galleryPhotoIds: ["de-ratisbona-duomo"],
  },
  "norimberga-san-lorenzo": {
    mainPhotoId: "de-norimberga-main",
    galleryPhotoIds: ["de-ratisbona-duomo"],
  },
  "norimberga-germanisches-museum": {
    mainPhotoId: "de-norimberga-main",
    galleryPhotoIds: ["de-norimberga-doc"],
  },
  "norimberga-weissgerbergasse-handwerkerhof": {
    mainPhotoId: "de-norimberga-main",
    galleryPhotoIds: ["de-rothenburg-main"],
  },
  "norimberga-centro-documentazione": {
    mainPhotoId: "de-norimberga-doc",
    galleryPhotoIds: ["de-norimberga-main"],
  },

  // === BAMBERGA (7) ===
  "bamberga-centro-unesco": {
    mainPhotoId: "de-bamberga-main",
    galleryPhotoIds: ["de-bamberga-duomo", "de-bamberga-residenza"],
  },
  "bamberga-duomo": {
    mainPhotoId: "de-bamberga-duomo",
    galleryPhotoIds: ["de-bamberga-main", "de-bamberga-residenza"],
  },
  "bamberga-altes-rathaus": {
    mainPhotoId: "de-bamberga-main",
    galleryPhotoIds: ["de-bamberga-duomo"],
  },
  "bamberga-nuova-residenza": {
    mainPhotoId: "de-bamberga-residenza",
    galleryPhotoIds: ["de-bamberga-duomo", "de-bamberga-main"],
  },
  "bamberga-piccola-venezia-regnitz": {
    mainPhotoId: "de-bamberga-main",
    galleryPhotoIds: ["de-bamberga-residenza"],
  },
  "bamberga-san-michele-birrerie": {
    mainPhotoId: "de-bamberga-residenza",
    galleryPhotoIds: ["de-bamberga-duomo", "de-bamberga-main"],
  },
  "bamberga-quartiere-ortolani-gayerworth": {
    mainPhotoId: "de-bamberga-main",
    galleryPhotoIds: ["de-bamberga-residenza"],
  },

  // === WÜRZBURG (6) ===
  "wurzburg-residenza": {
    mainPhotoId: "de-wurzburg-residenza",
    galleryPhotoIds: ["de-wurzburg-main"],
  },
  "wurzburg-marienberg": {
    mainPhotoId: "de-wurzburg-main",
    galleryPhotoIds: ["de-wurzburg-residenza"],
  },
  "wurzburg-alte-mainbrucke": {
    mainPhotoId: "de-wurzburg-main",
    galleryPhotoIds: ["de-wurzburg-residenza"],
  },
  "wurzburg-kiliansdom-schonborn": {
    mainPhotoId: "de-wurzburg-residenza",
    galleryPhotoIds: ["de-wurzburg-main", "de-bamberga-duomo"],
  },
  "wurzburg-kappele-vigneti": {
    mainPhotoId: "de-wurzburg-main",
    galleryPhotoIds: ["de-rudesheim-main"],
  },
  "wurzburg-marktplatz-falkenhaus": {
    mainPhotoId: "de-wurzburg-residenza",
    galleryPhotoIds: ["de-wurzburg-main"],
  },

  // === RATISBONA (7) ===
  "ratisbona-centro-unesco": {
    mainPhotoId: "de-ratisbona-main",
    galleryPhotoIds: ["de-ratisbona-duomo"],
  },
  "ratisbona-ponte-pietra": {
    mainPhotoId: "de-ratisbona-main",
    galleryPhotoIds: ["de-ratisbona-duomo"],
  },
  "ratisbona-duomo": {
    mainPhotoId: "de-ratisbona-duomo",
    galleryPhotoIds: ["de-ratisbona-main"],
  },
  "ratisbona-thurn-taxis": {
    mainPhotoId: "de-ratisbona-duomo",
    galleryPhotoIds: ["de-ratisbona-main", "de-wurzburg-residenza"],
  },
  "ratisbona-wurstkuchl-porta-praetoria": {
    mainPhotoId: "de-ratisbona-main",
    galleryPhotoIds: ["de-ratisbona-duomo"],
  },
  "ratisbona-walhalla-donaudurchbruch": {
    mainPhotoId: "de-ratisbona-main",
    galleryPhotoIds: ["de-alpi-konigssee"],
  },
  "ratisbona-haidplatz-st-jakob": {
    mainPhotoId: "de-ratisbona-duomo",
    galleryPhotoIds: ["de-ratisbona-main"],
  },

  // === ROTHENBURG E AUGUSTA (7) ===
  "rothenburg-centro-murato": {
    mainPhotoId: "de-rothenburg-main",
    galleryPhotoIds: ["de-augusta-main"],
  },
  "rothenburg-san-giacomo": {
    mainPhotoId: "de-rothenburg-main",
    galleryPhotoIds: ["de-bamberga-duomo"],
  },
  "rothenburg-dinkelsbuhl": {
    mainPhotoId: "de-rothenburg-main",
    galleryPhotoIds: ["de-quedlinburg-main"],
  },
  "rothenburg-rathaus-plonlein": {
    mainPhotoId: "de-rothenburg-main",
    galleryPhotoIds: ["de-augusta-main"],
  },
  "rothenburg-burggarten-kriminalmuseum": {
    mainPhotoId: "de-rothenburg-main",
    galleryPhotoIds: ["de-norimberga-main"],
  },
  "augusta-fuggerei-idrico": {
    mainPhotoId: "de-augusta-main",
    galleryPhotoIds: ["de-rothenburg-main"],
  },
  "augusta-duomo-rathaus-salah": {
    mainPhotoId: "de-augusta-main",
    galleryPhotoIds: ["de-rothenburg-main"],
  },

  // === ALPI BAVARESI (7) ===
  "alpi-neuschwanstein": {
    mainPhotoId: "de-alpi-bavaresi-main",
    galleryPhotoIds: ["de-alpi-wieskirche", "de-alpi-zugspitze"],
  },
  "alpi-linderhof-hohenschwangau": {
    mainPhotoId: "de-alpi-bavaresi-main",
    galleryPhotoIds: ["de-alpi-wieskirche"],
  },
  "alpi-wieskirche": {
    mainPhotoId: "de-alpi-wieskirche",
    galleryPhotoIds: ["de-alpi-bavaresi-main"],
  },
  "alpi-zugspitze": {
    mainPhotoId: "de-alpi-zugspitze",
    galleryPhotoIds: ["de-alpi-bavaresi-main", "de-alpi-konigssee"],
  },
  "alpi-berchtesgaden": {
    mainPhotoId: "de-alpi-konigssee",
    galleryPhotoIds: ["de-alpi-zugspitze"],
  },
  "alpi-herrenchiemsee-chiemsee": {
    mainPhotoId: "de-alpi-bavaresi-main",
    galleryPhotoIds: ["de-monaco-nymphenburg", "de-alpi-konigssee"],
  },
  "alpi-ettal-oberammergau-partnach": {
    mainPhotoId: "de-alpi-wieskirche",
    galleryPhotoIds: ["de-alpi-zugspitze", "de-alpi-bavaresi-main"],
  },

  // === STOCCARDA (7) ===
  "stoccarda-schlossplatz": {
    mainPhotoId: "de-stoccarda-main",
    galleryPhotoIds: ["de-stoccarda-weissenhof"],
  },
  "stoccarda-mercedes-benz": {
    mainPhotoId: "de-stoccarda-mercedes",
    galleryPhotoIds: ["de-stoccarda-main", "de-stoccarda-weissenhof"],
  },
  "stoccarda-arte-staatsgalerie": {
    mainPhotoId: "de-stoccarda-main",
    galleryPhotoIds: ["de-stoccarda-weissenhof"],
  },
  "stoccarda-porsche-weissenhof": {
    mainPhotoId: "de-stoccarda-weissenhof",
    galleryPhotoIds: ["de-stoccarda-mercedes", "de-stoccarda-main"],
  },
  "stoccarda-stiftskirche-markthalle": {
    mainPhotoId: "de-stoccarda-main",
    galleryPhotoIds: ["de-stoccarda-mercedes"],
  },
  "stoccarda-bibliothek-fernsehturm": {
    mainPhotoId: "de-stoccarda-weissenhof",
    galleryPhotoIds: ["de-stoccarda-main"],
  },
  "ludwigsburg-castello-fiorito": {
    mainPhotoId: "de-stoccarda-main",
    galleryPhotoIds: ["de-monaco-nymphenburg"],
  },

  // === HEIDELBERG (6) ===
  "heidelberg-castello": {
    mainPhotoId: "de-heidelberg-main",
    galleryPhotoIds: ["de-wurzburg-residenza"],
  },
  "heidelberg-ponte-vecchio": {
    mainPhotoId: "de-heidelberg-main",
  },
  "heidelberg-sentiero-filosofi": {
    mainPhotoId: "de-heidelberg-main",
  },
  "heidelberg-universita-karzer": {
    mainPhotoId: "de-heidelberg-main",
  },
  "heidelberg-heiliggeistkirche-kornmarkt": {
    mainPhotoId: "de-heidelberg-main",
  },
  "schwetzingen-castello-giardino": {
    mainPhotoId: "de-bruhl-main",
    galleryPhotoIds: ["de-heidelberg-main", "de-wurzburg-residenza"],
  },

  // === FRIBURGO E FORESTA NERA (7) ===
  "friburgo-duomo": {
    mainPhotoId: "de-foresta-nera-main",
    galleryPhotoIds: ["de-foresta-nera-parco"],
  },
  "friburgo-bachle-altstadt": {
    mainPhotoId: "de-foresta-nera-main",
    galleryPhotoIds: ["de-foresta-nera-parco"],
  },
  "foresta-nera-parco-nazionale": {
    mainPhotoId: "de-foresta-nera-parco",
    galleryPhotoIds: ["de-foresta-nera-main"],
  },
  "foresta-nera-titisee-feldberg": {
    mainPhotoId: "de-foresta-nera-parco",
    galleryPhotoIds: ["de-foresta-nera-main"],
  },
  "foresta-nera-vogtsbauernhof": {
    mainPhotoId: "de-foresta-nera-parco",
    galleryPhotoIds: ["de-foresta-nera-main"],
  },
  "foresta-nera-triberg-orologi": {
    mainPhotoId: "de-foresta-nera-parco",
    galleryPhotoIds: ["de-foresta-nera-main"],
  },
  "foresta-nera-gengenbach-st-blasien": {
    mainPhotoId: "de-foresta-nera-main",
    galleryPhotoIds: ["de-foresta-nera-parco"],
  },

  // === BADEN-BADEN, MAULBRONN E TUBINGA (6) ===
  "baden-terme-caracalla-friedrichsbad": {
    mainPhotoId: "de-baden-baden-main",
    galleryPhotoIds: ["de-baden-maulbronn"],
  },
  "baden-kurhaus-lichtentaler": {
    mainPhotoId: "de-baden-baden-main",
    galleryPhotoIds: ["de-wiesbaden-darmstadt"],
  },
  "baden-frieder-burda-roemische-ruinen": {
    mainPhotoId: "de-baden-baden-main",
    galleryPhotoIds: ["de-baden-maulbronn"],
  },
  "maulbronn-abbazia": {
    mainPhotoId: "de-baden-maulbronn",
    galleryPhotoIds: ["de-baden-baden-main"],
  },
  "tubinga-hohentubingen-neckar": {
    mainPhotoId: "de-heidelberg-main",
    galleryPhotoIds: ["de-baden-maulbronn", "de-bodensee-reichenau"],
  },
  "costanza-tubinga-reichenau": {
    mainPhotoId: "de-bodensee-reichenau",
    galleryPhotoIds: ["de-baden-maulbronn"],
  },

  // === ULMA E BODENSEE (6) ===
  "ulma-cattedrale": {
    mainPhotoId: "de-ulma-main",
    galleryPhotoIds: ["de-bodensee-reichenau"],
  },
  "ulma-fischerviertel": {
    mainPhotoId: "de-ulma-main",
  },
  "ulma-rathaus-metzgerturm": {
    mainPhotoId: "de-ulma-main",
  },
  "ulma-wiblingen-kunsthalle": {
    mainPhotoId: "de-alpi-wieskirche",
    galleryPhotoIds: ["de-ulma-main"],
  },
  "ulma-blautopf-giura-svevo": {
    mainPhotoId: "de-foresta-nera-parco",
    galleryPhotoIds: ["de-ulma-main"],
  },
  "costanza-mainau-lago": {
    mainPhotoId: "de-bodensee-reichenau",
    galleryPhotoIds: ["de-ulma-main"],
  },

  // === DRESDA (9) ===
  "dresda-frauenkirche": {
    mainPhotoId: "de-dresda-main",
    galleryPhotoIds: ["de-dresda-zwinger", "de-dresda-residenz"],
  },
  "dresda-zwinger": {
    mainPhotoId: "de-dresda-zwinger",
    galleryPhotoIds: ["de-dresda-main", "de-dresda-residenz"],
  },
  "dresda-semperoper": {
    mainPhotoId: "de-dresda-zwinger",
    galleryPhotoIds: ["de-dresda-main"],
  },
  "dresda-castello-grunes": {
    mainPhotoId: "de-dresda-residenz",
    galleryPhotoIds: ["de-dresda-main", "de-dresda-zwinger"],
  },
  "dresda-terrazza-principi": {
    mainPhotoId: "de-dresda-residenz",
    galleryPhotoIds: ["de-dresda-main"],
  },
  "dresda-hofkirche-katholische": {
    mainPhotoId: "de-dresda-residenz",
    galleryPhotoIds: ["de-dresda-zwinger", "de-dresda-main"],
  },
  "dresda-neustadt-pfunds-molkerei": {
    mainPhotoId: "de-dresda-main",
    galleryPhotoIds: ["de-dresda-residenz"],
  },
  "dresda-blaues-wunder-loschwitz": {
    mainPhotoId: "de-dresda-bastei",
    galleryPhotoIds: ["de-dresda-main"],
  },
  "dresda-bastei": {
    mainPhotoId: "de-dresda-bastei",
    galleryPhotoIds: ["de-dresda-main"],
  },

  // === LIPSIA (8) ===
  "lipsia-thomaskirche": {
    mainPhotoId: "de-lipsia-main",
    galleryPhotoIds: ["de-lipsia-nikolai"],
  },
  "lipsia-nikolaikirche": {
    mainPhotoId: "de-lipsia-nikolai",
    galleryPhotoIds: ["de-lipsia-main"],
  },
  "lipsia-museo-bach-rathaus": {
    mainPhotoId: "de-lipsia-main",
    galleryPhotoIds: ["de-lipsia-nikolai"],
  },
  "lipsia-battaglia-nazioni": {
    mainPhotoId: "de-lipsia-main",
    galleryPhotoIds: ["de-lipsia-nikolai"],
  },
  "lipsia-passaggi-madler": {
    mainPhotoId: "de-lipsia-nikolai",
    galleryPhotoIds: ["de-lipsia-main"],
  },
  "lipsia-mdbk-mendelssohn": {
    mainPhotoId: "de-lipsia-main",
    galleryPhotoIds: ["de-lipsia-nikolai"],
  },
  "lipsia-spinnerei-canali": {
    mainPhotoId: "de-lipsia-nikolai",
    galleryPhotoIds: ["de-lipsia-main"],
  },
  "lipsia-asisi-panometer-zoo": {
    mainPhotoId: "de-lipsia-main",
    galleryPhotoIds: ["de-lipsia-nikolai"],
  },

  // === MEISSEN, GÖRLITZ E SASSONIA (6) ===
  "meissen-albrechtsburg-duomo": {
    mainPhotoId: "de-meissen-main",
    galleryPhotoIds: ["de-moritzburg-main", "de-erzgebirge-main"],
  },
  "meissen-altstadt-frauenkirche": {
    mainPhotoId: "de-meissen-main",
    galleryPhotoIds: ["de-dresda-main"],
  },
  "meissen-manifattura-porcellane": {
    mainPhotoId: "de-meissen-main",
    galleryPhotoIds: ["de-dresda-zwinger"],
  },
  "gorlitz-centro-rinascimentale": {
    mainPhotoId: "de-meissen-main",
    galleryPhotoIds: ["de-dresda-main", "de-bamberga-main"],
  },
  "sassonia-erzgebirge-unesco": {
    mainPhotoId: "de-erzgebirge-main",
    galleryPhotoIds: ["de-meissen-main"],
  },
  "sassonia-moritzburg-muskau": {
    mainPhotoId: "de-moritzburg-main",
    galleryPhotoIds: ["de-meissen-main", "de-worlitz-main"],
  },

  // === COLONIA (8) ===
  "colonia-duomo": {
    mainPhotoId: "de-colonia-main",
    galleryPhotoIds: ["de-colonia-ludwig"],
  },
  "colonia-museo-ludwig-romano": {
    mainPhotoId: "de-colonia-ludwig",
    galleryPhotoIds: ["de-colonia-main"],
  },
  "colonia-chiese-romaniche": {
    mainPhotoId: "de-colonia-main",
    galleryPhotoIds: ["de-colonia-ludwig"],
  },
  "colonia-san-gereone-gross-st-martin": {
    mainPhotoId: "de-colonia-main",
    galleryPhotoIds: ["de-colonia-ludwig"],
  },
  "colonia-casa-4711-praetorium": {
    mainPhotoId: "de-colonia-ludwig",
    galleryPhotoIds: ["de-colonia-main"],
  },
  "colonia-ponte-lungoreno": {
    mainPhotoId: "de-colonia-main",
    galleryPhotoIds: ["de-colonia-ludwig"],
  },
  "colonia-rheinauhafen-funivia": {
    mainPhotoId: "de-colonia-ludwig",
    galleryPhotoIds: ["de-colonia-main"],
  },
  "colonia-cioccolato-quartiere-belga": {
    mainPhotoId: "de-colonia-ludwig",
    galleryPhotoIds: ["de-colonia-main"],
  },

  // === AQUISGRANA E MONSCHAU (6) ===
  "aquisgrana-cattedrale": {
    mainPhotoId: "de-aquisgrana-main",
    galleryPhotoIds: ["de-colonia-main"],
  },
  "aquisgrana-municipio-katschhof": {
    mainPhotoId: "de-aquisgrana-main",
  },
  "aquisgrana-elisenbrunnen-terme": {
    mainPhotoId: "de-aquisgrana-main",
    galleryPhotoIds: ["de-baden-baden-main"],
  },
  "aquisgrana-suermondt-centre-charlemagne": {
    mainPhotoId: "de-aquisgrana-main",
  },
  "aquisgrana-parco-eifel": {
    mainPhotoId: "de-foresta-nera-parco",
    galleryPhotoIds: ["de-aquisgrana-main"],
  },
  "monschau-borgo-graticcio": {
    mainPhotoId: "de-quedlinburg-main",
    galleryPhotoIds: ["de-aquisgrana-main", "de-rothenburg-main"],
  },

  // === DÜSSELDORF, RUHR E BRÜHL/CORVEY (7) ===
  "zollverein-essen": {
    mainPhotoId: "de-dusseldorf-ruhr-main",
    galleryPhotoIds: ["de-bruhl-main"],
  },
  "dusseldorf-altstadt-ko": {
    mainPhotoId: "de-dusseldorf-ruhr-main",
    galleryPhotoIds: ["de-colonia-main"],
  },
  "dusseldorf-medienhafen": {
    mainPhotoId: "de-dusseldorf-ruhr-main",
    galleryPhotoIds: ["de-colonia-ludwig"],
  },
  "dusseldorf-schloss-benrath-schauspielhaus": {
    mainPhotoId: "de-bruhl-main",
    galleryPhotoIds: ["de-dusseldorf-ruhr-main"],
  },
  "essen-villa-hugel-folkwang": {
    mainPhotoId: "de-dusseldorf-ruhr-main",
    galleryPhotoIds: ["de-bruhl-main"],
  },
  "bochum-bergbau-essen-grugapark": {
    mainPhotoId: "de-dusseldorf-ruhr-main",
    galleryPhotoIds: ["de-saarbrucken-main"],
  },
  "bruhl-corvey-unesco": {
    mainPhotoId: "de-bruhl-main",
    galleryPhotoIds: ["de-dusseldorf-ruhr-main"],
  },

  // === MÜNSTER (6) ===
  "munster-prinzipalmarkt-pace": {
    mainPhotoId: "de-munster-main",
  },
  "munster-duomo": {
    mainPhotoId: "de-munster-main",
    galleryPhotoIds: ["de-hildesheim-main"],
  },
  "munster-castello": {
    mainPhotoId: "de-munster-main",
    galleryPhotoIds: ["de-wurzburg-residenza"],
  },
  "munster-lambertikirche-gabbie": {
    mainPhotoId: "de-munster-main",
  },
  "munster-promenade-aasee": {
    mainPhotoId: "de-munster-main",
  },
  "munster-erbdrostenhof-picasso": {
    mainPhotoId: "de-munster-main",
    galleryPhotoIds: ["de-colonia-ludwig"],
  },

  // === TREVIRI E MOSELLA (7) ===
  "treviri-porta-nigra": {
    mainPhotoId: "de-treviri-main",
    galleryPhotoIds: ["de-treviri-duomo", "de-treviri-basilica"],
  },
  "treviri-duomo-liebfrauen": {
    mainPhotoId: "de-treviri-duomo",
    galleryPhotoIds: ["de-treviri-main", "de-treviri-basilica"],
  },
  "treviri-terme-basilica": {
    mainPhotoId: "de-treviri-basilica",
    galleryPhotoIds: ["de-treviri-main", "de-treviri-duomo"],
  },
  "treviri-anfiteatro-ponte-romano": {
    mainPhotoId: "de-treviri-main",
    galleryPhotoIds: ["de-treviri-basilica"],
  },
  "treviri-hauptmarkt-dreikonigenhaus": {
    mainPhotoId: "de-treviri-duomo",
    galleryPhotoIds: ["de-treviri-main"],
  },
  "treviri-st-paul-karl-marx": {
    mainPhotoId: "de-treviri-basilica",
    galleryPhotoIds: ["de-treviri-duomo"],
  },
  "mosella-burg-eltz": {
    mainPhotoId: "de-mosella-eltz",
    galleryPhotoIds: ["de-marksburg-main", "de-treviri-main"],
  },

  // === VALLE DEL RENO E COBLENZA (6) ===
  "valle-reno-loreley": {
    mainPhotoId: "de-valle-reno-main",
    galleryPhotoIds: ["de-marksburg-main", "de-rudesheim-main"],
  },
  "coblenza-ehrenbreitstein": {
    mainPhotoId: "de-coblenza-main",
    galleryPhotoIds: ["de-valle-reno-main"],
  },
  "braubach-marksburg": {
    mainPhotoId: "de-marksburg-main",
    galleryPhotoIds: ["de-valle-reno-main", "de-mosella-eltz"],
  },
  "rudesheim-vigneti": {
    mainPhotoId: "de-rudesheim-main",
    galleryPhotoIds: ["de-valle-reno-main"],
  },
  "bacharach-borgo-stahleck": {
    mainPhotoId: "de-valle-reno-main",
    galleryPhotoIds: ["de-marksburg-main", "de-rudesheim-main"],
  },
  "boppard-eltville-ebersbach": {
    mainPhotoId: "de-rudesheim-main",
    galleryPhotoIds: ["de-valle-reno-main", "de-coblenza-main"],
  },

  // === MAGONZA, SPIRA, WORMS E PALATINATO (7) ===
  "magonza-duomo-gutenberg": {
    mainPhotoId: "de-magonza-duomo",
    galleryPhotoIds: ["de-magonza-spira-main"],
  },
  "magonza-santo-stefano-chagall": {
    mainPhotoId: "de-magonza-duomo",
    galleryPhotoIds: ["de-magonza-spira-main"],
  },
  "spira-cattedrale": {
    mainPhotoId: "de-magonza-spira-main",
    galleryPhotoIds: ["de-magonza-duomo", "de-worms-duomo"],
  },
  "spira-tecnico-altportal": {
    mainPhotoId: "de-magonza-spira-main",
    galleryPhotoIds: ["de-worms-duomo"],
  },
  "worms-duomo-shum": {
    mainPhotoId: "de-worms-duomo",
    galleryPhotoIds: ["de-magonza-spira-main"],
  },
  "palatinato-hambach-strada-vino": {
    mainPhotoId: "de-rudesheim-main",
    galleryPhotoIds: ["de-magonza-spira-main"],
  },
  "palatinato-limes-ahr": {
    mainPhotoId: "de-rudesheim-main",
    galleryPhotoIds: ["de-worms-duomo"],
  },

  // === FRANCOFORTE SUL MENO (7) ===
  "francoforte-romerberg-duomo": {
    mainPhotoId: "de-francoforte-main",
    galleryPhotoIds: ["de-francoforte-stadel"],
  },
  "francoforte-paulskirche-dom-romer": {
    mainPhotoId: "de-francoforte-main",
    galleryPhotoIds: ["de-francoforte-stadel"],
  },
  "francoforte-casa-goethe": {
    mainPhotoId: "de-francoforte-main",
    galleryPhotoIds: ["de-weimar-main"],
  },
  "francoforte-museumsufer-stadel": {
    mainPhotoId: "de-francoforte-stadel",
    galleryPhotoIds: ["de-francoforte-main"],
  },
  "francoforte-main-tower": {
    mainPhotoId: "de-francoforte-main",
    galleryPhotoIds: ["de-francoforte-stadel"],
  },
  "francoforte-alte-oper-kleinmarkthalle": {
    mainPhotoId: "de-francoforte-main",
    galleryPhotoIds: ["de-francoforte-stadel"],
  },
  "francoforte-sachsenhausen-palmengarten": {
    mainPhotoId: "de-francoforte-stadel",
    galleryPhotoIds: ["de-francoforte-main"],
  },

  // === KASSEL, MARBURGO, DARMSTADT E ASSIA (6) ===
  "kassel-bergpark": {
    mainPhotoId: "de-kassel-main",
    galleryPhotoIds: ["de-wiesbaden-darmstadt"],
  },
  "kassel-documenta-fridericianum": {
    mainPhotoId: "de-kassel-main",
    galleryPhotoIds: ["de-wiesbaden-darmstadt"],
  },
  "marburgo-elisabetta": {
    mainPhotoId: "de-wiesbaden-darmstadt",
    galleryPhotoIds: ["de-kassel-main"],
  },
  "wiesbaden-kurhaus": {
    mainPhotoId: "de-wiesbaden-darmstadt",
    galleryPhotoIds: ["de-baden-baden-main"],
  },
  "darmstadt-mathildenhohe-fulda": {
    mainPhotoId: "de-wiesbaden-darmstadt",
    galleryPhotoIds: ["de-kassel-main"],
  },
  "assia-messel-lorsch": {
    mainPhotoId: "de-wiesbaden-darmstadt",
    galleryPhotoIds: ["de-kassel-main"],
  },

  // === AMBURGO (9) ===
  "amburgo-speicherstadt": {
    mainPhotoId: "de-amburgo-main",
    galleryPhotoIds: ["de-amburgo-elbphilharmonie", "de-amburgo-michel"],
  },
  "amburgo-kontorhaus-chilehaus": {
    mainPhotoId: "de-amburgo-main",
    galleryPhotoIds: ["de-amburgo-elbphilharmonie"],
  },
  "amburgo-elbphilharmonie": {
    mainPhotoId: "de-amburgo-elbphilharmonie",
    galleryPhotoIds: ["de-amburgo-main", "de-amburgo-michel"],
  },
  "amburgo-landungsbrucken": {
    mainPhotoId: "de-amburgo-elbphilharmonie",
    galleryPhotoIds: ["de-amburgo-main"],
  },
  "amburgo-alter-elbtunnel-st-pauli": {
    mainPhotoId: "de-amburgo-elbphilharmonie",
    galleryPhotoIds: ["de-amburgo-main"],
  },
  "amburgo-michel": {
    mainPhotoId: "de-amburgo-michel",
    galleryPhotoIds: ["de-amburgo-main", "de-amburgo-elbphilharmonie"],
  },
  "amburgo-alster-municipio": {
    mainPhotoId: "de-amburgo-main",
    galleryPhotoIds: ["de-amburgo-michel"],
  },
  "amburgo-kunsthalle-krameramtsstuben": {
    mainPhotoId: "de-amburgo-michel",
    galleryPhotoIds: ["de-amburgo-main"],
  },
  "amburgo-reeperbahn-blankenese": {
    mainPhotoId: "de-amburgo-elbphilharmonie",
    galleryPhotoIds: ["de-amburgo-main"],
  },

  // === BREMA E BREMERHAVEN (6) ===
  "brema-municipio-rolando": {
    mainPhotoId: "de-brema-main",
    galleryPhotoIds: ["de-brema-schnoor"],
  },
  "brema-schnoor-bottcherstrasse": {
    mainPhotoId: "de-brema-schnoor",
    galleryPhotoIds: ["de-brema-main"],
  },
  "brema-duomo-musicanti": {
    mainPhotoId: "de-brema-main",
    galleryPhotoIds: ["de-brema-schnoor"],
  },
  "brema-schlachte-kunsthalle": {
    mainPhotoId: "de-brema-main",
    galleryPhotoIds: ["de-brema-schnoor"],
  },
  "brema-worpswede-colonia": {
    mainPhotoId: "de-brema-schnoor",
    galleryPhotoIds: ["de-brema-main", "de-wadden-ni-main"],
  },
  "bremerhaven-emigrazione-klimahaus": {
    mainPhotoId: "de-kiel-wadden-main",
    galleryPhotoIds: ["de-brema-main"],
  },

  // === LUBECCA (7) ===
  "lubecca-holstentor-isola": {
    mainPhotoId: "de-lubecca-main",
    galleryPhotoIds: ["de-lubecca-marienkirche"],
  },
  "lubecca-marienkirche": {
    mainPhotoId: "de-lubecca-marienkirche",
    galleryPhotoIds: ["de-lubecca-main"],
  },
  "lubecca-ospedale-santo-spirito": {
    mainPhotoId: "de-lubecca-marienkirche",
    galleryPhotoIds: ["de-lubecca-main"],
  },
  "lubecca-duomo-san-pietro": {
    mainPhotoId: "de-lubecca-marienkirche",
    galleryPhotoIds: ["de-lubecca-main"],
  },
  "lubecca-buddenbrook-cortili": {
    mainPhotoId: "de-lubecca-main",
    galleryPhotoIds: ["de-lubecca-marienkirche"],
  },
  "lubecca-hansemuseum-saline": {
    mainPhotoId: "de-lubecca-main",
    galleryPhotoIds: ["de-lubecca-marienkirche"],
  },
  "lubecca-travemunde": {
    mainPhotoId: "de-lubecca-main",
    galleryPhotoIds: ["de-kiel-wadden-main"],
  },

  // === KIEL, FLENSBURG, SYLT E MARE DEI WADDEN (5) ===
  "wadden-parco-schleswig": {
    mainPhotoId: "de-kiel-wadden-main",
    galleryPhotoIds: ["de-wadden-ni-main"],
  },
  "sylt-dune-listland": {
    mainPhotoId: "de-kiel-wadden-main",
    galleryPhotoIds: ["de-wadden-ni-main"],
  },
  "schleswig-gottorf-haithabu": {
    mainPhotoId: "de-haithabu-main",
    galleryPhotoIds: ["de-kiel-wadden-main"],
  },
  "kiel-porto-laboe": {
    mainPhotoId: "de-kiel-wadden-main",
    galleryPhotoIds: ["de-haithabu-main"],
  },
  "flensburg-glucksburg": {
    mainPhotoId: "de-haithabu-main",
    galleryPhotoIds: ["de-lubecca-main"],
  },

  // === SCHWERIN, WISMAR, ROSTOCK E MÜRITZ (6) ===
  "schwerin-castello": {
    mainPhotoId: "de-schwerin-main",
    galleryPhotoIds: ["de-stralsund-wismar"],
  },
  "schwerin-duomo-markt": {
    mainPhotoId: "de-schwerin-main",
    galleryPhotoIds: ["de-stralsund-wismar"],
  },
  "wismar-stralsund-unesco": {
    mainPhotoId: "de-stralsund-wismar",
    galleryPhotoIds: ["de-schwerin-main"],
  },
  "rostock-marienkirche-stralsund-ozeaneum": {
    mainPhotoId: "de-stralsund-wismar",
    galleryPhotoIds: ["de-lubecca-marienkirche"],
  },
  "rostock-warnemunde": {
    mainPhotoId: "de-stralsund-wismar",
    galleryPhotoIds: ["de-rugen-main"],
  },
  "muritz-parco-faggete": {
    mainPhotoId: "de-muritz-main",
    galleryPhotoIds: ["de-schwerin-main"],
  },

  // === RÜGEN (5) ===
  "rugen-jasmund-scogliere": {
    mainPhotoId: "de-rugen-main",
    galleryPhotoIds: ["de-muritz-main"],
  },
  "rugen-sellin-binz": {
    mainPhotoId: "de-rugen-main",
    galleryPhotoIds: ["de-stralsund-wismar"],
  },
  "rugen-arkona-hiddensee": {
    mainPhotoId: "de-rugen-main",
  },
  "rugen-castello-granitz": {
    mainPhotoId: "de-rugen-main",
    galleryPhotoIds: ["de-schwerin-main"],
  },
  "rugen-putbus-prora": {
    mainPhotoId: "de-rugen-main",
    galleryPhotoIds: ["de-stralsund-wismar"],
  },

  // === HANNOVER, CELLE, BRAUNSCHWEIG E ALFELD (6) ===
  "hannover-herrenhausen": {
    mainPhotoId: "de-hannover-main",
    galleryPhotoIds: ["de-alfeld-fagus"],
  },
  "hannover-municipio-centro": {
    mainPhotoId: "de-hannover-main",
    galleryPhotoIds: ["de-alfeld-fagus"],
  },
  "hannover-marktkirche-maschsee": {
    mainPhotoId: "de-hannover-main",
  },
  "celle-graticcio": {
    mainPhotoId: "de-hannover-main",
    galleryPhotoIds: ["de-goslar-main", "de-quedlinburg-main"],
  },
  "braunschweig-leone-duomo": {
    mainPhotoId: "de-hannover-main",
    galleryPhotoIds: ["de-hildesheim-main"],
  },
  "alfeld-fabbrica-fagus": {
    mainPhotoId: "de-alfeld-fagus",
    galleryPhotoIds: ["de-hannover-main", "de-dessau-main"],
  },

  // === GOSLAR, HILDESHEIM, HARZ E LÜNEBURG (6) ===
  "goslar-rammelsberg": {
    mainPhotoId: "de-goslar-main",
    galleryPhotoIds: ["de-hildesheim-main"],
  },
  "goslar-kaiserpfalz-altstadt": {
    mainPhotoId: "de-goslar-main",
    galleryPhotoIds: ["de-quedlinburg-main"],
  },
  "hildesheim-san-michele-duomo": {
    mainPhotoId: "de-hildesheim-main",
    galleryPhotoIds: ["de-goslar-main"],
  },
  "harz-parco-brocken": {
    mainPhotoId: "de-goslar-main",
    galleryPhotoIds: ["de-turingia-hainich"],
  },
  "halberstadt-duomo-luneburg": {
    mainPhotoId: "de-hildesheim-main",
    galleryPhotoIds: ["de-goslar-main", "de-lubecca-marienkirche"],
  },
  "luneburg-wolfsburg": {
    mainPhotoId: "de-lubecca-main",
    galleryPhotoIds: ["de-hannover-main"],
  },

  // === GOTTINGA, HANN. MÜNDEN E FRISIA / WADDEN (5) ===
  "gottinga-centro-universitario": {
    mainPhotoId: "de-gottinga-main",
    galleryPhotoIds: ["de-goslar-main"],
  },
  "gottinga-botanico-bismarck": {
    mainPhotoId: "de-gottinga-main",
  },
  "gottinga-hann-munden": {
    mainPhotoId: "de-gottinga-main",
    galleryPhotoIds: ["de-quedlinburg-main"],
  },
  "bassa-sassonia-emden-frisone": {
    mainPhotoId: "de-wadden-ni-main",
    galleryPhotoIds: ["de-gottinga-main"],
  },
  "bassa-sassonia-wadden-parco": {
    mainPhotoId: "de-wadden-ni-main",
    galleryPhotoIds: ["de-kiel-wadden-main"],
  },

  // === DESSAU, WITTENBERG, HALLE E MAGDEBURGO (6) ===
  "dessau-bauhaus": {
    mainPhotoId: "de-dessau-main",
    galleryPhotoIds: ["de-worlitz-main"],
  },
  "dessau-meisterhauser-torten": {
    mainPhotoId: "de-dessau-main",
    galleryPhotoIds: ["de-stoccarda-weissenhof"],
  },
  "dessau-giardini-worlitz": {
    mainPhotoId: "de-worlitz-main",
    galleryPhotoIds: ["de-dessau-main"],
  },
  "wittenberg-luoghi-lutero": {
    mainPhotoId: "de-wittenberg-lutero",
    galleryPhotoIds: ["de-turingia-wartburg"],
  },
  "halle-handelhous-moritzburg": {
    mainPhotoId: "de-wittenberg-lutero",
    galleryPhotoIds: ["de-naumburg-duomo", "de-dessau-main"],
  },
  "magdeburgo-duomo-hundertwasser": {
    mainPhotoId: "de-dessau-main",
    galleryPhotoIds: ["de-naumburg-duomo"],
  },

  // === QUEDLINBURG E WERNIGERODE (8) ===
  "quedlinburg-citta-vecchia": {
    mainPhotoId: "de-quedlinburg-main",
    galleryPhotoIds: ["de-goslar-main"],
  },
  "quedlinburg-collegiata-castello": {
    mainPhotoId: "de-quedlinburg-main",
    galleryPhotoIds: ["de-hildesheim-main"],
  },
  "quedlinburg-standerbau-finkenherd": {
    mainPhotoId: "de-quedlinburg-main",
  },
  "quedlinburg-munzenberg-san-nicola": {
    mainPhotoId: "de-quedlinburg-main",
  },
  "quedlinburg-klopstock-feininger-bruhl": {
    mainPhotoId: "de-quedlinburg-main",
  },
  "quedlinburg-chiese-benedetto-biagio": {
    mainPhotoId: "de-quedlinburg-main",
  },
  "sassonia-anhalt-wernigerode": {
    mainPhotoId: "de-goslar-main",
    galleryPhotoIds: ["de-quedlinburg-main"],
  },
  "wernigerode-castello-treno-harz": {
    mainPhotoId: "de-goslar-main",
    galleryPhotoIds: ["de-quedlinburg-main"],
  },

  // === NAUMBURG (7) ===
  "naumburg-duomo": {
    mainPhotoId: "de-naumburg-duomo",
    galleryPhotoIds: ["de-erfurt-main"],
  },
  "naumburg-marktplatz-san-venceslao": {
    mainPhotoId: "de-naumburg-duomo",
  },
  "naumburg-casa-nietzsche": {
    mainPhotoId: "de-naumburg-duomo",
    galleryPhotoIds: ["de-weimar-main"],
  },
  "naumburg-domviertel-chiesa-maurizio": {
    mainPhotoId: "de-naumburg-duomo",
  },
  "naumburg-marientor-tram-storico": {
    mainPhotoId: "de-naumburg-duomo",
  },
  "naumburg-museo-hohe-lilie": {
    mainPhotoId: "de-naumburg-duomo",
  },
  "naumburg-freyburg-neuenburg-vigneti": {
    mainPhotoId: "de-naumburg-duomo",
    galleryPhotoIds: ["de-rudesheim-main"],
  },

  // === WEIMAR (7) ===
  "weimar-case-goethe-schiller": {
    mainPhotoId: "de-weimar-main",
    galleryPhotoIds: ["de-weimar-castello", "de-weimar-biblioteca"],
  },
  "weimar-castello-parco-ilm": {
    mainPhotoId: "de-weimar-castello",
    galleryPhotoIds: ["de-weimar-main"],
  },
  "weimar-biblioteca-anna-amalia": {
    mainPhotoId: "de-weimar-biblioteca",
    galleryPhotoIds: ["de-weimar-main"],
  },
  "weimar-herderkirche-cranach": {
    mainPhotoId: "de-weimar-main",
    galleryPhotoIds: ["de-weimar-biblioteca"],
  },
  "weimar-haus-am-horn-bauhaus": {
    mainPhotoId: "de-dessau-main",
    galleryPhotoIds: ["de-weimar-main"],
  },
  "weimar-liszt-nietzsche-teatro": {
    mainPhotoId: "de-weimar-castello",
    galleryPhotoIds: ["de-weimar-main"],
  },
  "weimar-buchenwald-bauhaus": {
    mainPhotoId: "de-weimar-buchenwald",
    galleryPhotoIds: ["de-weimar-main"],
  },

  // === ERFURT, EISENACH E SELVA DI TURINGIA (7) ===
  "erfurt-kramerbrucke-duomo": {
    mainPhotoId: "de-erfurt-main",
    galleryPhotoIds: ["de-turingia-wartburg"],
  },
  "erfurt-vecchia-sinagoga-mikveh": {
    mainPhotoId: "de-erfurt-main",
    galleryPhotoIds: ["de-worms-duomo"],
  },
  "erfurt-augustinerkloster-petersberg": {
    mainPhotoId: "de-erfurt-main",
    galleryPhotoIds: ["de-wittenberg-lutero"],
  },
  "eisenach-wartburg": {
    mainPhotoId: "de-turingia-wartburg",
    galleryPhotoIds: ["de-erfurt-main"],
  },
  "eisenach-bachhaus-georgentor": {
    mainPhotoId: "de-turingia-wartburg",
    galleryPhotoIds: ["de-lipsia-main"],
  },
  "turingia-hainich-parco": {
    mainPhotoId: "de-turingia-hainich",
    galleryPhotoIds: ["de-turingia-wartburg"],
  },
  "turingia-selva-rennsteig": {
    mainPhotoId: "de-turingia-hainich",
    galleryPhotoIds: ["de-turingia-wartburg"],
  },

  // === SAARBRÜCKEN, VÖLKLINGEN E VALLE DELLA SAAR (5) ===
  "volklingen-ferriera": {
    mainPhotoId: "de-saarbrucken-main",
    galleryPhotoIds: ["de-saarschleife-main"],
  },
  "saarbrucken-ludwigskirche-castello": {
    mainPhotoId: "de-saarbrucken-main",
    galleryPhotoIds: ["de-saarschleife-main"],
  },
  "saarbrucken-st-johann-basilica": {
    mainPhotoId: "de-saarbrucken-main",
    galleryPhotoIds: ["de-saarschleife-main"],
  },
  "mettlach-saarschleife": {
    mainPhotoId: "de-saarschleife-main",
    galleryPhotoIds: ["de-saarbrucken-main"],
  },
  "saarburg-villa-borg": {
    mainPhotoId: "de-saarschleife-main",
    galleryPhotoIds: ["de-treviri-main"],
  },
};

