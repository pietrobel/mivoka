import { PhotoAsset } from '../types/guide';

import img_auschwitz_memoriale_main from '../assets/photos/auschwitz-memoriale-main.jpg';
import img_bialowieza_foresta_main from '../assets/photos/bialowieza-foresta-main.jpg';
import img_bialystok_palazzo_main from '../assets/photos/bialystok-palazzo-main.jpg';
import img_biebrza_parco_main from '../assets/photos/biebrza-parco-main.jpg';
import img_bieszczady_parco_main from '../assets/photos/bieszczady-parco-main.jpg';
import img_carpazi_tserkvas_main from '../assets/photos/carpazi-tserkvas-main.jpg';
import img_cracovia_main from '../assets/photos/cracovia-main.jpg';
import img_czestochowa_jasna_gora_main from '../assets/photos/czestochowa-jasna-gora-main.jpg';
import img_danzica_main from '../assets/photos/danzica-main.jpg';
import img_frombork_cattedrale_main from '../assets/photos/frombork-cattedrale-main.jpg';
import img_gdn_santa_maria_main from '../assets/photos/gdn-santa-maria-main.jpg';
import img_gdn_solidarnosc_main from '../assets/photos/gdn-solidarnosc-main.jpg';
import img_gdn_zuraw_main from '../assets/photos/gdn-zuraw-main.jpg';
import img_gniezno_cattedrale_main from '../assets/photos/gniezno-cattedrale-main.jpg';
import img_karkonosze_parco_main from '../assets/photos/karkonosze-parco-main.jpg';
import img_krk_basilica_main from '../assets/photos/krk-basilica-main.jpg';
import img_krk_castello_wawel_main from '../assets/photos/krk-castello-wawel-main.jpg';
import img_krk_cattedrale_wawel_main from '../assets/photos/krk-cattedrale-wawel-main.jpg';
import img_krk_kazimierz_main from '../assets/photos/krk-kazimierz-main.jpg';
import img_krk_rynek_main from '../assets/photos/krk-rynek-main.jpg';
import img_krzemionki_miniere_main from '../assets/photos/krzemionki-miniere-main.jpg';
import img_ksiaz_castello_main from '../assets/photos/ksiaz-castello-main.jpg';
import img_lancut_castello_main from '../assets/photos/lancut-castello-main.jpg';
import img_lodz_manufaktura_main from '../assets/photos/lodz-manufaktura-main.jpg';
import img_lublino_castello_main from '../assets/photos/lublino-castello-main.jpg';
import img_malbork_castello_main from '../assets/photos/malbork-castello-main.jpg';
import img_malopolska_chiese_legno_main from '../assets/photos/malopolska-chiese-legno-main.jpg';
import img_masuria_laghi_main from '../assets/photos/masuria-laghi-main.jpg';
import img_muzakow_parco_main from '../assets/photos/muzakow-parco-main.jpg';
import img_opole_torre_main from '../assets/photos/opole-torre-main.jpg';
import img_poznan_main from '../assets/photos/poznan-main.jpg';
import img_poznan_ostrow_tumski_main from '../assets/photos/poznan-ostrow-tumski-main.jpg';
import img_sandomierz_centro_main from '../assets/photos/sandomierz-centro-main.jpg';
import img_slowinski_parco_main from '../assets/photos/slowinski-parco-main.jpg';
import img_stettino_main from '../assets/photos/stettino-main.jpg';
import img_swidnica_chiesa_pace_main from '../assets/photos/swidnica-chiesa-pace-main.jpg';
import img_tarnowskie_gory_main from '../assets/photos/tarnowskie-gory-main.jpg';
import img_tatra_morskie_oko_main from '../assets/photos/tatra-morskie-oko-main.jpg';
import img_torun_citta_main from '../assets/photos/torun-citta-main.jpg';
import img_tykocin_sinagoga_main from '../assets/photos/tykocin-sinagoga-main.jpg';
import img_ujscie_warty_main from '../assets/photos/ujscie-warty-main.jpg';
import img_varsavia_main from '../assets/photos/varsavia-main.jpg';
import img_waw_castello_reale_main from '../assets/photos/waw-castello-reale-main.jpg';
import img_waw_lazienki_main from '../assets/photos/waw-lazienki-main.jpg';
import img_waw_polin_main from '../assets/photos/waw-polin-main.jpg';
import img_waw_stare_miasto_main from '../assets/photos/waw-stare-miasto-main.jpg';
import img_waw_wilanow_main from '../assets/photos/waw-wilanow-main.jpg';
import img_wieliczka_miniera_main from '../assets/photos/wieliczka-miniera-main.jpg';
import img_wro_aula_leopoldina_main from '../assets/photos/wro-aula-leopoldina-main.jpg';
import img_wro_hala_stulecia_main from '../assets/photos/wro-hala-stulecia-main.jpg';
import img_wro_ostrow_tumski_main from '../assets/photos/wro-ostrow-tumski-main.jpg';
import img_wro_rynek_main from '../assets/photos/wro-rynek-main.jpg';
import img_wroclaw_main from '../assets/photos/wroclaw-main.jpg';
import img_zamosc_citta_main from '../assets/photos/zamosc-citta-main.jpg';
import {
  GERMAN_PHOTO_ASSETS,
  GERMAN_VOIVODESHIP_MEDIA,
  GERMAN_CITY_MEDIA,
  GERMAN_PLACE_MEDIA,
} from './packs/germania/photos';

export const PHOTO_ASSETS: Record<string, PhotoAsset> = {
  ...GERMAN_PHOTO_ASSETS,
  "auschwitz-memoriale-main": {
    imageId: "auschwitz-memoriale-main",
    alt: "Ingresso storico del campo di Auschwitz I a Oświęcim (UNESCO)",
    caption: "Ingresso storico del campo di Auschwitz I a Oświęcim (UNESCO)",
    localData: img_auschwitz_memoriale_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Auschwitz_main_gate.jpg/960px-Auschwitz_main_gate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Auschwitz_main_gate.jpg",
    author: "PerSona77",
    license: "CC BY-SA 3.0 pl",
    attribution: "PerSona77, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "bialowieza-foresta-main": {
    imageId: "bialowieza-foresta-main",
    alt: "Bisonte europeo (żubr) nella Foresta Primordiale di Białowieża (UNESCO)",
    caption: "Bisonte europeo (żubr) nella Foresta Primordiale di Białowieża (UNESCO)",
    localData: img_bialowieza_foresta_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Bia%C5%82owieski_Park_Narodowy_Zubr.jpg/960px-Bia%C5%82owieski_Park_Narodowy_Zubr.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Bia%C5%82owieski_Park_Narodowy_Zubr.jpg",
    author: "image/photo was taken by Wikipedia and Wikimedia Commons user Ludwig Schneider. I would appreciate being notified if you use my work outside Wikimedia. Do not copy this image illeg",
    license: "CC BY-SA 3.0",
    attribution: "image/photo was taken by Wikipedia and Wikimedia Commons user Ludwig Schneider. I would appreciate being notified if you use my work outside, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "bialystok-palazzo-main": {
    imageId: "bialystok-palazzo-main",
    alt: "Palazzo barocco Branicki e giardini a Białystok",
    caption: "Palazzo barocco Branicki e giardini a Białystok",
    localData: img_bialystok_palazzo_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Branicki_Palace_in_Bia%C5%82ystok.jpg/960px-Branicki_Palace_in_Bia%C5%82ystok.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Branicki_Palace_in_Bia%C5%82ystok.jpg",
    author: "Karol508",
    license: "CC BY-SA 3.0 pl",
    attribution: "Karol508, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "biebrza-parco-main": {
    imageId: "biebrza-parco-main",
    alt: "Zone umide e prati alluvionali del Parco Nazionale della Biebrza",
    caption: "Zone umide e prati alluvionali del Parco Nazionale della Biebrza",
    localData: img_biebrza_parco_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Biebrza_National_Park_%28by_Pudelek%29_05.JPG/960px-Biebrza_National_Park_%28by_Pudelek%29_05.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Biebrza_National_Park_(by_Pudelek)_05.JPG",
    author: "Pudelek (Marcin Szala)",
    license: "CC BY-SA 3.0",
    attribution: "Pudelek (Marcin Szala), CC BY-SA 3.0, via Wikimedia Commons",
  },
  "bieszczady-parco-main": {
    imageId: "bieszczady-parco-main",
    alt: "Alba sulle praterie di crinale (połonina) nel Parco Nazionale dei Bieszczady",
    caption: "Alba sulle praterie di crinale (połonina) nel Parco Nazionale dei Bieszczady",
    localData: img_bieszczady_parco_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Bieszczady_-_sunrise_from_Chatka_Puchatka_%282%29.jpg/960px-Bieszczady_-_sunrise_from_Chatka_Puchatka_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Bieszczady_-_sunrise_from_Chatka_Puchatka_(2).jpg",
    author: "Pudelek",
    license: "CC BY-SA 4.0",
    attribution: "Pudelek, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "biskupin-riserva-main": {
    imageId: "biskupin-riserva-main",
    alt: "Ricostruzione dell'insediamento fortificato dell'Età del Ferro a Biskupin",
    caption: "Ricostruzione dell'insediamento fortificato dell'Età del Ferro a Biskupin",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Biskupin_widok_z_jeziora.jpg/960px-Biskupin_widok_z_jeziora.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Biskupin_widok_z_jeziora.jpg",
    author: "This photo was taken by Przemysław JahrAutorem zdjęcia jest Przemysław JahrWykorzystując zdjęcie proszę podać jako autora:Przemysław Jahr / Wikimedia Commons",
    license: "Public domain",
    attribution: "This photo was taken by Przemysław JahrAutorem zdjęcia jest Przemysław JahrWykorzystując zdjęcie proszę podać jako autora:Przemysław Jahr / , Public domain, via Wikimedia Commons",
  },
  "bydgoszcz-mulini-main": {
    imageId: "bydgoszcz-mulini-main",
    alt: "Granai storici e Isola dei Mulini lungo il fiume Brda a Bydgoszcz",
    caption: "Granai storici e Isola dei Mulini lungo il fiume Brda a Bydgoszcz",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Bdg_LakaWM_13_07-2013.jpg/960px-Bdg_LakaWM_13_07-2013.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Bdg_LakaWM_13_07-2013.jpg",
    author: "Pit1233",
    license: "CC0",
    attribution: "Pit1233, CC0, via Wikimedia Commons",
  },
  "carpazi-tserkvas-main": {
    imageId: "carpazi-tserkvas-main",
    alt: "Chiesa lignea di San Michele Arcangelo a Smolnik nei Carpazi (UNESCO)",
    caption: "Chiesa lignea di San Michele Arcangelo a Smolnik nei Carpazi (UNESCO)",
    localData: img_carpazi_tserkvas_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Cerkiew_bojkowska_Smolnik.JPG/960px-Cerkiew_bojkowska_Smolnik.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Cerkiew_bojkowska_Smolnik.JPG",
    author: "Tomasz Bienias",
    license: "CC BY-SA 4.0",
    attribution: "Tomasz Bienias, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "cracovia-gal-balloon": {
    imageId: "cracovia-gal-balloon",
    alt: "Veduta aerea del centro storico di Cracovia e della Città Vecchia",
    caption: "Veduta aerea del centro storico di Cracovia e della Città Vecchia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Krakow_-_Downtown_from_balloon_-_2.jpg/960px-Krakow_-_Downtown_from_balloon_-_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Krakow_-_Downtown_from_balloon_-_2.jpg",
    author: "Ingo Mehling",
    license: "CC BY-SA 4.0",
    attribution: "Ingo Mehling, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "cracovia-gal-kanonicza": {
    imageId: "cracovia-gal-kanonicza",
    alt: "Via Kanonicza sotto il Wawel con il centro storico di Cracovia sullo sfondo",
    caption: "Via Kanonicza sotto il Wawel con il centro storico di Cracovia sullo sfondo",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/UlicaKanonicza-WidokZWawelu-WTleStareMiasto-POL%2C_Krak%C3%B3w.jpg/960px-UlicaKanonicza-WidokZWawelu-WTleStareMiasto-POL%2C_Krak%C3%B3w.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:UlicaKanonicza-WidokZWawelu-WTleStareMiasto-POL,_Krak%C3%B3w.jpg",
    author: "Mach240390",
    license: "CC BY 4.0",
    attribution: "Mach240390, CC BY 4.0, via Wikimedia Commons",
  },
  "cracovia-main": {
    imageId: "cracovia-main",
    alt: "Collina del Wawel riflessa nella Vistola a Cracovia",
    caption: "Collina del Wawel riflessa nella Vistola a Cracovia",
    localData: img_cracovia_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Krakow_-_Wawel_from_Vistula_-_4.jpg/960px-Krakow_-_Wawel_from_Vistula_-_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Krakow_-_Wawel_from_Vistula_-_4.jpg",
    author: "Ingo Mehling",
    license: "CC BY-SA 4.0",
    attribution: "Ingo Mehling, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "czestochowa-jasna-gora-main": {
    imageId: "czestochowa-jasna-gora-main",
    alt: "Santuario fortificato di Jasna Góra a Częstochowa",
    caption: "Santuario fortificato di Jasna Góra a Częstochowa",
    localData: img_czestochowa_jasna_gora_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Jasna_G%C3%B3ra_i_otoczenie_06.jpg/960px-Jasna_G%C3%B3ra_i_otoczenie_06.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Jasna_G%C3%B3ra_i_otoczenie_06.jpg",
    author: "Ebielmaj",
    license: "CC BY-SA 3.0 pl",
    attribution: "Ebielmaj, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "danzica-main": {
    imageId: "danzica-main",
    alt: "Mercato Lungo (Długi Targ) e municipio nel centro storico di Danzica",
    caption: "Mercato Lungo (Długi Targ) e municipio nel centro storico di Danzica",
    localData: img_danzica_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Gda%C5%84sk%2C_D%C5%82ugi_Targ_%28HB1%29.jpg/960px-Gda%C5%84sk%2C_D%C5%82ugi_Targ_%28HB1%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Gda%C5%84sk,_D%C5%82ugi_Targ_(HB1).jpg",
    author: "Henryk Bielamowicz",
    license: "CC BY-SA 4.0",
    attribution: "Henryk Bielamowicz, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "frombork-cattedrale-main": {
    imageId: "frombork-cattedrale-main",
    alt: "Collina fortificata della Cattedrale di Frombork e Laguna della Vistola",
    caption: "Collina fortificata della Cattedrale di Frombork e Laguna della Vistola",
    localData: img_frombork_cattedrale_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/View_from_Radziejowski_Tower_in_Frombork_%281%29.jpg/960px-View_from_Radziejowski_Tower_in_Frombork_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:View_from_Radziejowski_Tower_in_Frombork_(1).jpg",
    author: "MOs810",
    license: "CC BY-SA 4.0",
    attribution: "MOs810, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "gdn-dlugi-targ-main": {
    imageId: "gdn-dlugi-targ-main",
    alt: "Fontana di Nettuno e Corte di Artù lungo Długi Targ a Danzica",
    caption: "Fontana di Nettuno e Corte di Artù lungo Długi Targ a Danzica",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Gda%C5%84sk_Neptun_2.jpg/960px-Gda%C5%84sk_Neptun_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Gda%C5%84sk_Neptun_2.jpg",
    author: "Аимаина хикари",
    license: "CC0",
    attribution: "Аимаина хикари, CC0, via Wikimedia Commons",
  },
  "gdn-oliwa-main": {
    imageId: "gdn-oliwa-main",
    alt: "Cattedrale cistercense di Oliwa a Danzica",
    caption: "Cattedrale cistercense di Oliwa a Danzica",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Catedral_de_Oliwa%2C_Gdansk%2C_Polonia%2C_2013-05-21%2C_DD_16.jpg/960px-Catedral_de_Oliwa%2C_Gdansk%2C_Polonia%2C_2013-05-21%2C_DD_16.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Catedral_de_Oliwa,_Gdansk,_Polonia,_2013-05-21,_DD_16.jpg",
    author: "Diego Delso",
    license: "CC BY-SA 3.0",
    attribution: "Diego Delso, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "gdn-santa-maria-main": {
    imageId: "gdn-santa-maria-main",
    alt: "Basilica gotica di Santa Maria in mattoni a Danzica",
    caption: "Basilica gotica di Santa Maria in mattoni a Danzica",
    localData: img_gdn_santa_maria_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Bazylika_Mariacka_DSC01870.jpg/960px-Bazylika_Mariacka_DSC01870.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Bazylika_Mariacka_DSC01870.jpg",
    author: "Gyddanyzc",
    license: "CC0",
    attribution: "Gyddanyzc, CC0, via Wikimedia Commons",
  },
  "gdn-solidarnosc-main": {
    imageId: "gdn-solidarnosc-main",
    alt: "Centro Europeo Solidarność (ECS) ai Cantieri Navali di Danzica",
    caption: "Centro Europeo Solidarność (ECS) ai Cantieri Navali di Danzica",
    localData: img_gdn_solidarnosc_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Europejskie_Centrum_Solidarno%C5%9Bci%2C_Gda%C5%84sk%2C_maj_2025.jpg/960px-Europejskie_Centrum_Solidarno%C5%9Bci%2C_Gda%C5%84sk%2C_maj_2025.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Europejskie_Centrum_Solidarno%C5%9Bci,_Gda%C5%84sk,_maj_2025.jpg",
    author: "Gdansk2007",
    license: "CC0",
    attribution: "Gdansk2007, CC0, via Wikimedia Commons",
  },
  "gdn-westerplatte-main": {
    imageId: "gdn-westerplatte-main",
    alt: "Monumento ai Difensori della Costa sulla penisola di Westerplatte, Danzica",
    caption: "Monumento ai Difensori della Costa sulla penisola di Westerplatte, Danzica",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Westerplatte_Monument%2C_Gda%C5%84sk%2C_Pomerania.jpg/960px-Westerplatte_Monument%2C_Gda%C5%84sk%2C_Pomerania.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Westerplatte_Monument,_Gda%C5%84sk,_Pomerania.jpg",
    author: "Christian David",
    license: "CC BY-SA 4.0",
    attribution: "Christian David, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "gdn-zuraw-main": {
    imageId: "gdn-zuraw-main",
    alt: "Antica Gru portuale medievale (Żuraw) e lungofiume della Motława a Danzica",
    caption: "Antica Gru portuale medievale (Żuraw) e lungofiume della Motława a Danzica",
    localData: img_gdn_zuraw_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/%C5%BBuraw_w_Gda%C5%84sku_%28widok_o_%C5%9Bwicie%29.jpg/960px-%C5%BBuraw_w_Gda%C5%84sku_%28widok_o_%C5%9Bwicie%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:%C5%BBuraw_w_Gda%C5%84sku_(widok_o_%C5%9Bwicie).jpg",
    author: "Dogorydnem",
    license: "CC BY-SA 4.0",
    attribution: "Dogorydnem, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "gniezno-cattedrale-main": {
    imageId: "gniezno-cattedrale-main",
    alt: "Cattedrale Primaziale di Gniezno",
    caption: "Cattedrale Primaziale di Gniezno",
    localData: img_gniezno_cattedrale_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Catedral_de_Gniezno%2C_Gniezno%2C_Polonia%2C_2014-09-20%2C_DD_45-47_HDR.jpg/960px-Catedral_de_Gniezno%2C_Gniezno%2C_Polonia%2C_2014-09-20%2C_DD_45-47_HDR.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Catedral_de_Gniezno,_Gniezno,_Polonia,_2014-09-20,_DD_45-47_HDR.jpg",
    author: "Diego Delso",
    license: "CC BY-SA 4.0",
    attribution: "Diego Delso, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "kalwaria-main": {
    imageId: "kalwaria-main",
    alt: "Basilica e complesso manierista di Kalwaria Zebrzydowska (UNESCO)",
    caption: "Basilica e complesso manierista di Kalwaria Zebrzydowska (UNESCO)",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Kalwaria_Zebrzydowska_014.jpg/960px-Kalwaria_Zebrzydowska_014.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Kalwaria_Zebrzydowska_014.jpg",
    author: "image/photo was taken by Wikipedia and Wikimedia Commons user Ludwig Schneider. I would appreciate being notified if you use my work outside Wikimedia. Do not copy this image illeg",
    license: "CC BY-SA 3.0",
    attribution: "image/photo was taken by Wikipedia and Wikimedia Commons user Ludwig Schneider. I would appreciate being notified if you use my work outside, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "karkonosze-parco-main": {
    imageId: "karkonosze-parco-main",
    alt: "Vetta dello Śnieżka nel Parco Nazionale dei Karkonosze",
    caption: "Vetta dello Śnieżka nel Parco Nazionale dei Karkonosze",
    localData: img_karkonosze_parco_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/%C5%9Anie%C5%BCka_%28Sn%C4%9B%C5%BEka%2C_Schneekoppe%29_in_winter_2020%2C_Karkonosze_mountains_03.jpg/960px-%C5%9Anie%C5%BCka_%28Sn%C4%9B%C5%BEka%2C_Schneekoppe%29_in_winter_2020%2C_Karkonosze_mountains_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:%C5%9Anie%C5%BCka_(Sn%C4%9B%C5%BEka,_Schneekoppe)_in_winter_2020,_Karkonosze_mountains_03.jpg",
    author: "Pudelek",
    license: "CC BY-SA 4.0",
    attribution: "Pudelek, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "katowice-strefa-main": {
    imageId: "katowice-strefa-main",
    alt: "Zona della Cultura (Strefa Kultury) con Spodek e NOSPR a Katowice",
    caption: "Zona della Cultura (Strefa Kultury) con Spodek e NOSPR a Katowice",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/2026-08_Katowice_KTW%2BNOSPR%2BMCK_%281%29.jpg/960px-2026-08_Katowice_KTW%2BNOSPR%2BMCK_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:2026-08_Katowice_KTW%2BNOSPR%2BMCK_(1).jpg",
    author: "Marek Mróz",
    license: "CC BY 4.0",
    attribution: "Marek Mróz, CC BY 4.0, via Wikimedia Commons",
  },
  "kazimierz-dolny-main": {
    imageId: "kazimierz-dolny-main",
    alt: "Piazza storica e facciate rinascimentali di Kazimierz Dolny",
    caption: "Piazza storica e facciate rinascimentali di Kazimierz Dolny",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Kazimierz_Dolny_2025.jpg/960px-Kazimierz_Dolny_2025.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Kazimierz_Dolny_2025.jpg",
    author: "Szymon Staniec",
    license: "CC BY 4.0",
    attribution: "Szymon Staniec, CC BY 4.0, via Wikimedia Commons",
  },
  "kielce-palazzo-main": {
    imageId: "kielce-palazzo-main",
    alt: "Palazzo seicentesco dei Vescovi di Cracovia a Kielce",
    caption: "Palazzo seicentesco dei Vescovi di Cracovia a Kielce",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/20130421_Kielce_Palac_Biskupow_Krakowskich_3127.jpg/960px-20130421_Kielce_Palac_Biskupow_Krakowskich_3127.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:20130421_Kielce_Palac_Biskupow_Krakowskich_3127.jpg",
    author: "Jakub Hałun",
    license: "CC BY-SA 3.0",
    attribution: "Jakub Hałun, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "kolobrzeg-faro-main": {
    imageId: "kolobrzeg-faro-main",
    alt: "Faro storico sul Mar Baltico a Kołobrzeg",
    caption: "Faro storico sul Mar Baltico a Kołobrzeg",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Latarnia_morska_w_Kolobrzegu.jpg/960px-Latarnia_morska_w_Kolobrzegu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Latarnia_morska_w_Kolobrzegu.jpg",
    author: "Jar.ciurus",
    license: "CC BY 3.0",
    attribution: "Jar.ciurus, CC BY 3.0, via Wikimedia Commons",
  },
  "krk-basilica-main": {
    imageId: "krk-basilica-main",
    alt: "Basilica di Santa Maria (Kościół Mariacki) sul Rynek Główny a Cracovia",
    caption: "Basilica di Santa Maria (Kościół Mariacki) sul Rynek Główny a Cracovia",
    localData: img_krk_basilica_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Church_of_Our_Lady_Assumed_into_Heaven%2C_5_Mariacki_square%2C_Old_Town%2C_Krak%C3%B3w%2C_Poland.jpg/960px-Church_of_Our_Lady_Assumed_into_Heaven%2C_5_Mariacki_square%2C_Old_Town%2C_Krak%C3%B3w%2C_Poland.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Church_of_Our_Lady_Assumed_into_Heaven,_5_Mariacki_square,_Old_Town,_Krak%C3%B3w,_Poland.jpg",
    author: "Zygmunt Put",
    license: "CC BY-SA 4.0",
    attribution: "Zygmunt Put, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "krk-castello-wawel-gal1": {
    imageId: "krk-castello-wawel-gal1",
    alt: "Cortile rinascimentale ad arcate del Castello Reale del Wawel",
    caption: "Cortile rinascimentale ad arcate del Castello Reale del Wawel",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Arcaded_Courtyard_at_Wawel_Castle%2C_Krakow.jpg/960px-Arcaded_Courtyard_at_Wawel_Castle%2C_Krakow.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Arcaded_Courtyard_at_Wawel_Castle,_Krakow.jpg",
    author: "Lloyd Tudor",
    license: "CC BY-SA 4.0",
    attribution: "Lloyd Tudor, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "krk-castello-wawel-main": {
    imageId: "krk-castello-wawel-main",
    alt: "Castello Reale del Wawel sulla collina fortificata a Cracovia",
    caption: "Castello Reale del Wawel sulla collina fortificata a Cracovia",
    localData: img_krk_castello_wawel_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Wawel_%284%29.jpg/960px-Wawel_%284%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wawel_(4).jpg",
    author: "Monika Towiańska",
    license: "CC BY-SA 4.0",
    attribution: "Monika Towiańska, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "krk-cattedrale-wawel-main": {
    imageId: "krk-cattedrale-wawel-main",
    alt: "Cattedrale Reale dei Santi Stanislao e Venceslao sul Wawel",
    caption: "Cattedrale Reale dei Santi Stanislao e Venceslao sul Wawel",
    localData: img_krk_cattedrale_wawel_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Church_of_St._Stanislaus_and_St._Wenceslaus%2C_Wawel_1%2C_Old_Town%2C_Krakow%2C_Poland.jpg/960px-Church_of_St._Stanislaus_and_St._Wenceslaus%2C_Wawel_1%2C_Old_Town%2C_Krakow%2C_Poland.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Church_of_St._Stanislaus_and_St._Wenceslaus,_Wawel_1,_Old_Town,_Krakow,_Poland.jpg",
    author: "Zygmunt Put",
    license: "CC BY-SA 4.0",
    attribution: "Zygmunt Put, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "krk-collegium-maius-main": {
    imageId: "krk-collegium-maius-main",
    alt: "Facciata gotica del Collegium Maius dell'Università Jagellonica a Cracovia",
    caption: "Facciata gotica del Collegium Maius dell'Università Jagellonica a Cracovia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Jagiellonian_University%2C_Collegium_Maius_facade%2C_15_Jagiello%C5%84ska_street%2C_Old_Town%2C_Krak%C3%B3w%2C_Poland.jpg/960px-Jagiellonian_University%2C_Collegium_Maius_facade%2C_15_Jagiello%C5%84ska_street%2C_Old_Town%2C_Krak%C3%B3w%2C_Poland.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Jagiellonian_University,_Collegium_Maius_facade,_15_Jagiello%C5%84ska_street,_Old_Town,_Krak%C3%B3w,_Poland.jpg",
    author: "Zygmunt Put",
    license: "CC BY-SA 4.0",
    attribution: "Zygmunt Put, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "krk-kazimierz-main": {
    imageId: "krk-kazimierz-main",
    alt: "Sinagoga Vecchia (Stara Synagoga) nel quartiere storico di Kazimierz a Cracovia",
    caption: "Sinagoga Vecchia (Stara Synagoga) nel quartiere storico di Kazimierz a Cracovia",
    localData: img_krk_kazimierz_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Alte_Synagoge_%28Krakau%29.jpg/960px-Alte_Synagoge_%28Krakau%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Alte_Synagoge_(Krakau).jpg",
    author: "Marco Almbauer",
    license: "CC BY-SA 4.0",
    attribution: "Marco Almbauer, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "krk-nowa-huta-main": {
    imageId: "krk-nowa-huta-main",
    alt: "Chiesa dell'Arca del Signore (Arka Pana) a Nowa Huta, Cracovia",
    caption: "Chiesa dell'Arca del Signore (Arka Pana) a Nowa Huta, Cracovia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Arka_Pana%2C_Nowa_Huta%2C_Krak%C3%B3w_%281%29.jpg/960px-Arka_Pana%2C_Nowa_Huta%2C_Krak%C3%B3w_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Arka_Pana,_Nowa_Huta,_Krak%C3%B3w_(1).jpg",
    author: "Minderbinder",
    license: "CC BY-SA 4.0",
    attribution: "Minderbinder, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "krk-rynek-gal1": {
    imageId: "krk-rynek-gal1",
    alt: "Torre del Municipio e facciata rinascimentale dei Sukiennice sul Rynek Główny",
    caption: "Torre del Municipio e facciata rinascimentale dei Sukiennice sul Rynek Główny",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/20200516_Wie%C5%BCa_Ratuszowa_i_Sukiennice_w_Krakowie_0943_9990.jpg/960px-20200516_Wie%C5%BCa_Ratuszowa_i_Sukiennice_w_Krakowie_0943_9990.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:20200516_Wie%C5%BCa_Ratuszowa_i_Sukiennice_w_Krakowie_0943_9990.jpg",
    author: "Jakub Hałun",
    license: "CC BY-SA 4.0",
    attribution: "Jakub Hałun, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "krk-rynek-main": {
    imageId: "krk-rynek-main",
    alt: "Rynek Główny e Mercato dei Tessuti (Sukiennice) a Cracovia",
    caption: "Rynek Główny e Mercato dei Tessuti (Sukiennice) a Cracovia",
    localData: img_krk_rynek_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Sukiennice_and_Main_Market_Square_Krakow_Poland.JPG/960px-Sukiennice_and_Main_Market_Square_Krakow_Poland.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Sukiennice_and_Main_Market_Square_Krakow_Poland.JPG",
    author: "Jorge Lascar",
    license: "CC BY 2.0",
    attribution: "Jorge Lascar, CC BY 2.0, via Wikimedia Commons",
  },
  "krk-schindler-main": {
    imageId: "krk-schindler-main",
    alt: "Edificio storico della Fabbrica di Oskar Schindler a Podgórze, Cracovia",
    caption: "Edificio storico della Fabbrica di Oskar Schindler a Podgórze, Cracovia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Fabryka_Schindlera_w_Krakowie_2019.jpg/960px-Fabryka_Schindlera_w_Krakowie_2019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Fabryka_Schindlera_w_Krakowie_2019.jpg",
    author: "Adrian Grycuk",
    license: "CC BY-SA 3.0 pl",
    attribution: "Adrian Grycuk, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "krzemionki-miniere-main": {
    imageId: "krzemionki-miniere-main",
    alt: "Sito archeologico neolitico di Krzemionki Opatowskie (UNESCO)",
    caption: "Sito archeologico neolitico di Krzemionki Opatowskie (UNESCO)",
    localData: img_krzemionki_miniere_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Krzemionki_20150519_6519.jpg/960px-Krzemionki_20150519_6519.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Krzemionki_20150519_6519.jpg",
    author: "Jakub Hałun",
    license: "CC BY-SA 4.0",
    attribution: "Jakub Hałun, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "ksiaz-castello-main": {
    imageId: "ksiaz-castello-main",
    alt: "Castello di Książ arroccato sulle foreste dei Sudeti presso Wałbrzych",
    caption: "Castello di Książ arroccato sulle foreste dei Sudeti presso Wałbrzych",
    localData: img_ksiaz_castello_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Zamek_Ksi%C4%85%C5%BC_2026_01.jpg/960px-Zamek_Ksi%C4%85%C5%BC_2026_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Zamek_Ksi%C4%85%C5%BC_2026_01.jpg",
    author: "Szymon Staniec",
    license: "CC BY 4.0",
    attribution: "Szymon Staniec, CC BY 4.0, via Wikimedia Commons",
  },
  "lancut-castello-main": {
    imageId: "lancut-castello-main",
    alt: "Castello-Palazzo dei Lubomirski e Potocki nel parco di Łańcut",
    caption: "Castello-Palazzo dei Lubomirski e Potocki nel parco di Łańcut",
    localData: img_lancut_castello_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Zamek_-_Lancut.jpg/960px-Zamek_-_Lancut.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Zamek_-_Lancut.jpg",
    author: "This photo was taken by Janusz Pruchnik. Autorem zdjęcia jest Janusz Pruchnik. Wykorzystując zdjęcie poza projektem Wikipedii, proszę podać jako autora: Janusz Pruchnik / Wikimedia",
    license: "CC BY-SA 4.0",
    attribution: "This photo was taken by Janusz Pruchnik. Autorem zdjęcia jest Janusz Pruchnik. Wykorzystując zdjęcie poza projektem Wikipedii, proszę podać , CC BY-SA 4.0, via Wikimedia Commons",
  },
  "lodz-manufaktura-main": {
    imageId: "lodz-manufaktura-main",
    alt: "Complesso industriale tessile Manufaktura a Łódź",
    caption: "Complesso industriale tessile Manufaktura a Łódź",
    localData: img_lodz_manufaktura_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Lodz_Manufaktura_dron_%281%29.jpg/960px-Lodz_Manufaktura_dron_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Lodz_Manufaktura_dron_(1).jpg",
    author: "Kapitel",
    license: "CC BY-SA 4.0",
    attribution: "Kapitel, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "lublino-castello-main": {
    imageId: "lublino-castello-main",
    alt: "Castello di Lublino visto da Plac Po Farze",
    caption: "Castello di Lublino visto da Plac Po Farze",
    localData: img_lublino_castello_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Zamek_w_Lublinie_widok_z_Placu_Po_Farze.jpg/960px-Zamek_w_Lublinie_widok_z_Placu_Po_Farze.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Zamek_w_Lublinie_widok_z_Placu_Po_Farze.jpg",
    author: "Krzysztof Kokowicz",
    license: "CC BY-SA 3.0 pl",
    attribution: "Krzysztof Kokowicz, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "lublino-majdanek-main": {
    imageId: "lublino-majdanek-main",
    alt: "Mausoleo e memoriale dell'ex campo di Majdanek a Lublino",
    caption: "Mausoleo e memoriale dell'ex campo di Majdanek a Lublino",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Memorial_over_Mass_Grave_-_Majdanek_Concentration_Camp_-_Lublin_-_Poland.jpg/960px-Memorial_over_Mass_Grave_-_Majdanek_Concentration_Camp_-_Lublin_-_Poland.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Memorial_over_Mass_Grave_-_Majdanek_Concentration_Camp_-_Lublin_-_Poland.jpg",
    author: "Adam Jones, Ph.D.",
    license: "CC BY-SA 3.0",
    attribution: "Adam Jones, Ph.D., CC BY-SA 3.0, via Wikimedia Commons",
  },
  "malbork-castello-main": {
    imageId: "malbork-castello-main",
    alt: "Castello dell'Ordine Teutonico di Malbork lungo il fiume Nogat (UNESCO)",
    caption: "Castello dell'Ordine Teutonico di Malbork lungo il fiume Nogat (UNESCO)",
    localData: img_malbork_castello_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Malbork_zamek_%28dron1%29.jpg/960px-Malbork_zamek_%28dron1%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Malbork_zamek_(dron1).jpg",
    author: "Kapitel",
    license: "CC BY-SA 4.0",
    attribution: "Kapitel, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "malopolska-chiese-legno-main": {
    imageId: "malopolska-chiese-legno-main",
    alt: "Chiesa gotica in legno di Dębno Podhalańskie (UNESCO)",
    caption: "Chiesa gotica in legno di Dębno Podhalańskie (UNESCO)",
    localData: img_malopolska_chiese_legno_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/D%C4%99bno%2C_ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Micha%C5%82a_Archanio%C5%82a_%28HB1%29.jpg/960px-D%C4%99bno%2C_ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Micha%C5%82a_Archanio%C5%82a_%28HB1%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:D%C4%99bno,_ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Micha%C5%82a_Archanio%C5%82a_(HB1).jpg",
    author: "Henryk Bielamowicz",
    license: "CC BY-SA 4.0",
    attribution: "Henryk Bielamowicz, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "masuria-laghi-main": {
    imageId: "masuria-laghi-main",
    alt: "Panorama lacustre tra i laghi Boczne e Niegocin in Masuria",
    caption: "Panorama lacustre tra i laghi Boczne e Niegocin in Masuria",
    localData: img_masuria_laghi_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Jezioro_Boczne_oraz_Niegocin.jpg/960px-Jezioro_Boczne_oraz_Niegocin.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Jezioro_Boczne_oraz_Niegocin.jpg",
    author: "Leinadz2009",
    license: "CC BY-SA 4.0",
    attribution: "Leinadz2009, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "moszna-castello-main": {
    imageId: "moszna-castello-main",
    alt: "Castello-Palazzo eclettico dalle novantanove torri a Moszna",
    caption: "Castello-Palazzo eclettico dalle novantanove torri a Moszna",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Zamek_w_Mosznej_2024.jpg/960px-Zamek_w_Mosznej_2024.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Zamek_w_Mosznej_2024.jpg",
    author: "Christinagrabelusshaikh",
    license: "CC BY-SA 4.0",
    attribution: "Christinagrabelusshaikh, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "muzakow-parco-main": {
    imageId: "muzakow-parco-main",
    alt: "Parco paesaggistico di Mużaków / Muskauer Park lungo il fiume Nysa (UNESCO)",
    caption: "Parco paesaggistico di Mużaków / Muskauer Park lungo il fiume Nysa (UNESCO)",
    localData: img_muzakow_parco_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Park_Mu%C5%BCakowski._Most_Owczarza.jpg/960px-Park_Mu%C5%BCakowski._Most_Owczarza.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Park_Mu%C5%BCakowski._Most_Owczarza.jpg",
    author: "Gorofil",
    license: "CC BY-SA 4.0",
    attribution: "Gorofil, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "nieborow-palazzo-main": {
    imageId: "nieborow-palazzo-main",
    alt: "Palazzo barocco dei Radziwiłł e giardino a Nieborów",
    caption: "Palazzo barocco dei Radziwiłł e giardino a Nieborów",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Nieb4DSC_1047.JPG/960px-Nieb4DSC_1047.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Nieb4DSC_1047.JPG",
    author: "Wistula",
    license: "CC BY 3.0",
    attribution: "Wistula, CC BY 3.0, via Wikimedia Commons",
  },
  "ojcow-parco-main": {
    imageId: "ojcow-parco-main",
    alt: "Monolite calcareo Maczuga Herkulesa nel Parco Nazionale di Ojców",
    caption: "Monolite calcareo Maczuga Herkulesa nel Parco Nazionale di Ojców",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Ojcowski_Park_Narodowy_-_Maczuga_Herkulesa_%2817.09.2017.%29.jpg/960px-Ojcowski_Park_Narodowy_-_Maczuga_Herkulesa_%2817.09.2017.%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Ojcowski_Park_Narodowy_-_Maczuga_Herkulesa_(17.09.2017.).jpg",
    author: "Aw58",
    license: "CC BY-SA 4.0",
    attribution: "Aw58, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "olsztyn-castello-main": {
    imageId: "olsztyn-castello-main",
    alt: "Castello gotico del Capitolo di Varmia a Olsztyn",
    caption: "Castello gotico del Capitolo di Varmia a Olsztyn",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Zamek_Olsztyn_%281%29.jpg/960px-Zamek_Olsztyn_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Zamek_Olsztyn_(1).jpg",
    author: "Monika Towiańska",
    license: "CC BY-SA 4.0",
    attribution: "Monika Towiańska, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "opole-torre-main": {
    imageId: "opole-torre-main",
    alt: "Torre Piasta medievale sull'isola Pasieka a Opole",
    caption: "Torre Piasta medievale sull'isola Pasieka a Opole",
    localData: img_opole_torre_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Piastenturm_Opole.jpg/960px-Piastenturm_Opole.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Piastenturm_Opole.jpg",
    author: "Daviidos",
    license: "CC BY-SA 3.0",
    attribution: "Daviidos, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "poznan-main": {
    imageId: "poznan-main",
    alt: "Municipio Rinascimentale sullo Stary Rynek di Poznań",
    caption: "Municipio Rinascimentale sullo Stary Rynek di Poznań",
    localData: img_poznan_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Poznan_10-2013_img10_Town_hall.jpg/960px-Poznan_10-2013_img10_Town_hall.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Poznan_10-2013_img10_Town_hall.jpg",
    author: "A.Savin",
    license: "CC BY-SA 3.0",
    attribution: "A.Savin, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "poznan-ostrow-tumski-main": {
    imageId: "poznan-ostrow-tumski-main",
    alt: "Cattedrale dei Santi Pietro e Paolo a Ostrów Tumski, Poznań",
    caption: "Cattedrale dei Santi Pietro e Paolo a Ostrów Tumski, Poznań",
    localData: img_poznan_ostrow_tumski_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Catedral_de_Poznan%2C_Poznan%2C_Polonia%2C_2014-09-18%2C_DD_10.jpg/960px-Catedral_de_Poznan%2C_Poznan%2C_Polonia%2C_2014-09-18%2C_DD_10.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Catedral_de_Poznan,_Poznan,_Polonia,_2014-09-18,_DD_10.jpg",
    author: "Diego Delso",
    license: "CC BY-SA 4.0",
    attribution: "Diego Delso, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "pszczyna-castello-main": {
    imageId: "pszczyna-castello-main",
    alt: "Palazzo-Castello storico di Pszczyna e parco paesaggistico",
    caption: "Palazzo-Castello storico di Pszczyna e parco paesaggistico",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Zamek_w_Pszczynie_t270.JPG/960px-Zamek_w_Pszczynie_t270.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Zamek_w_Pszczynie_t270.JPG",
    author: "Tomasz2706",
    license: "CC BY-SA 3.0 pl",
    attribution: "Tomasz2706, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "rzeszow-rynek-main": {
    imageId: "rzeszow-rynek-main",
    alt: "Municipio e piazza storica del mercato a Rzeszów",
    caption: "Municipio e piazza storica del mercato a Rzeszów",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Ratusz_i_Rynek_w_Rzeszowie.jpg/960px-Ratusz_i_Rynek_w_Rzeszowie.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Ratusz_i_Rynek_w_Rzeszowie.jpg",
    author: "Agawa288",
    license: "CC BY-SA 4.0",
    attribution: "Agawa288, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "sandomierz-centro-main": {
    imageId: "sandomierz-centro-main",
    alt: "Municipio rinascimentale e Piazza del Mercato di Sandomierz",
    caption: "Municipio rinascimentale e Piazza del Mercato di Sandomierz",
    localData: img_sandomierz_centro_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Sandomierz%2C_ratusz_%28HB3%29.jpg/960px-Sandomierz%2C_ratusz_%28HB3%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Sandomierz,_ratusz_(HB3).jpg",
    author: "Henryk Bielamowicz",
    license: "CC BY-SA 4.0",
    attribution: "Henryk Bielamowicz, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "slowinski-parco-main": {
    imageId: "slowinski-parco-main",
    alt: "Grandi dune mobili di sabbia del Parco Nazionale di Słowiński",
    caption: "Grandi dune mobili di sabbia del Parco Nazionale di Słowiński",
    localData: img_slowinski_parco_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Wydmy_S%C5%82owi%C5%84ski_Park_Narodowy.jpg/960px-Wydmy_S%C5%82owi%C5%84ski_Park_Narodowy.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wydmy_S%C5%82owi%C5%84ski_Park_Narodowy.jpg",
    author: "Wawa65",
    license: "CC BY-SA 4.0",
    attribution: "Wawa65, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "sopot-molo-main": {
    imageId: "sopot-molo-main",
    alt: "Molo storico in legno sul Mar Baltico a Sopot",
    caption: "Molo storico in legno sul Mar Baltico a Sopot",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Muelle_de_Sopot%2C_Polonia%2C_2013-05-22%2C_DD_20.jpg/960px-Muelle_de_Sopot%2C_Polonia%2C_2013-05-22%2C_DD_20.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Muelle_de_Sopot,_Polonia,_2013-05-22,_DD_20.jpg",
    author: "Diego Delso",
    license: "CC BY-SA 3.0",
    attribution: "Diego Delso, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "stettino-main": {
    imageId: "stettino-main",
    alt: "Terrazze monumentali di Wały Chrobrego affacciate sull'Oder a Stettino",
    caption: "Terrazze monumentali di Wały Chrobrego affacciate sull'Oder a Stettino",
    localData: img_stettino_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Szczecin_Waly_Chrobrego_dron_%281%29.jpg/960px-Szczecin_Waly_Chrobrego_dron_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Szczecin_Waly_Chrobrego_dron_(1).jpg",
    author: "Kapitel",
    license: "CC BY-SA 4.0",
    attribution: "Kapitel, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "swidnica-chiesa-pace-main": {
    imageId: "swidnica-chiesa-pace-main",
    alt: "Chiesa della Pace a graticcio di Świdnica (UNESCO)",
    caption: "Chiesa della Pace a graticcio di Świdnica (UNESCO)",
    localData: img_swidnica_chiesa_pace_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Ko%C5%9Bci%C3%B3%C5%82_Pokoju%2C_%C5%9Awidnica%2C_8_lipca_2024_KsP.jpg/960px-Ko%C5%9Bci%C3%B3%C5%82_Pokoju%2C_%C5%9Awidnica%2C_8_lipca_2024_KsP.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Ko%C5%9Bci%C3%B3%C5%82_Pokoju,_%C5%9Awidnica,_8_lipca_2024_KsP.jpg",
    author: "Krzysztof Popławski",
    license: "CC BY 4.0",
    attribution: "Krzysztof Popławski, CC BY 4.0, via Wikimedia Commons",
  },
  "swietokrzyski-parco-main": {
    imageId: "swietokrzyski-parco-main",
    alt: "Pietraia di quarzite (gołoborze) nel Parco Nazionale di Santacroce",
    caption: "Pietraia di quarzite (gołoborze) nel Parco Nazionale di Santacroce",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/PL-SK_%C5%9Awi%C4%99tokrzyski_Park_Narodowy%2C_go%C5%82oborze_2018-08-22--12-54-20-001.jpg/960px-PL-SK_%C5%9Awi%C4%99tokrzyski_Park_Narodowy%2C_go%C5%82oborze_2018-08-22--12-54-20-001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:PL-SK_%C5%9Awi%C4%99tokrzyski_Park_Narodowy,_go%C5%82oborze_2018-08-22--12-54-20-001.jpg",
    author: "Kroton",
    license: "CC BY 3.0",
    attribution: "Kroton, CC BY 3.0, via Wikimedia Commons",
  },
  "tarnowskie-gory-main": {
    imageId: "tarnowskie-gory-main",
    alt: "Edificio storico della Miniera d'Argento di Tarnowskie Góry (UNESCO)",
    caption: "Edificio storico della Miniera d'Argento di Tarnowskie Góry (UNESCO)",
    localData: img_tarnowskie_gory_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Zabytkowa_Kopalnia_Rud_Srebronosnych_Tarnowskie_Gory_1_20070627.jpg/960px-Zabytkowa_Kopalnia_Rud_Srebronosnych_Tarnowskie_Gory_1_20070627.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Zabytkowa_Kopalnia_Rud_Srebronosnych_Tarnowskie_Gory_1_20070627.jpg",
    author: "Paweł Michalik",
    license: "CC BY-SA 3.0",
    attribution: "Paweł Michalik, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "tatra-morskie-oko-main": {
    imageId: "tatra-morskie-oko-main",
    alt: "Lago glaciale Morskie Oko circondato dalle vette dei Monti Tatra",
    caption: "Lago glaciale Morskie Oko circondato dalle vette dei Monti Tatra",
    localData: img_tatra_morskie_oko_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/20181006_Morskie_Oko_Tatry_0915_9915_DxO.jpg/960px-20181006_Morskie_Oko_Tatry_0915_9915_DxO.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:20181006_Morskie_Oko_Tatry_0915_9915_DxO.jpg",
    author: "Jakub Hałun",
    license: "CC BY-SA 4.0",
    attribution: "Jakub Hałun, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "torun-citta-main": {
    imageId: "torun-citta-main",
    alt: "Panorama della Città Medievale di Toruń lungo la Vistola (UNESCO)",
    caption: "Panorama della Città Medievale di Toruń lungo la Vistola (UNESCO)",
    localData: img_torun_citta_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Torun_Okt_2019_2.jpg/960px-Torun_Okt_2019_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Torun_Okt_2019_2.jpg",
    author: "Kasa Fue",
    license: "CC BY-SA 4.0",
    attribution: "Kasa Fue, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "tykocin-sinagoga-main": {
    imageId: "tykocin-sinagoga-main",
    alt: "Grande Sinagoga barocca del XVII secolo a Tykocin",
    caption: "Grande Sinagoga barocca del XVII secolo a Tykocin",
    localData: img_tykocin_sinagoga_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Synagoga_w_Tykocinie_4.jpg/960px-Synagoga_w_Tykocinie_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Synagoga_w_Tykocinie_4.jpg",
    author: "AnnaBanasiak",
    license: "CC BY-SA 4.0",
    attribution: "AnnaBanasiak, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "ujscie-warty-main": {
    imageId: "ujscie-warty-main",
    alt: "Canali e zone umide del Parco Nazionale di Ujście Warty",
    caption: "Canali e zone umide del Parco Nazionale di Ujście Warty",
    localData: img_ujscie_warty_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Czerwony_Kana%C5%82%2C_Trasa_Mokrad%C5%82a_pod_Kostrzynem_nad_Odr%C4%85%2C_Park_Narodowy_Uj%C5%9Bcie_Warty%2C_20230812_1543_7670.jpg/960px-Czerwony_Kana%C5%82%2C_Trasa_Mokrad%C5%82a_pod_Kostrzynem_nad_Odr%C4%85%2C_Park_Narodowy_Uj%C5%9Bcie_Warty%2C_20230812_1543_7670.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Czerwony_Kana%C5%82,_Trasa_Mokrad%C5%82a_pod_Kostrzynem_nad_Odr%C4%85,_Park_Narodowy_Uj%C5%9Bcie_Warty,_20230812_1543_7670.jpg",
    author: "Jakub Hałun",
    license: "CC BY-SA 4.0",
    attribution: "Jakub Hałun, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "varsavia-main": {
    imageId: "varsavia-main",
    alt: "Piazza del Castello e Città Vecchia di Varsavia dalla torre di Sant'Anna",
    caption: "Piazza del Castello e Città Vecchia di Varsavia dalla torre di Sant'Anna",
    localData: img_varsavia_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Plac_Zamkowy_w_Warszawie_widziany_z_wie%C5%BCy_ko%C5%9Bcio%C5%82a_%C5%9Bw._Anny.JPG/960px-Plac_Zamkowy_w_Warszawie_widziany_z_wie%C5%BCy_ko%C5%9Bcio%C5%82a_%C5%9Bw._Anny.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Plac_Zamkowy_w_Warszawie_widziany_z_wie%C5%BCy_ko%C5%9Bcio%C5%82a_%C5%9Bw._Anny.JPG",
    author: "Adrian Grycuk",
    license: "CC BY-SA 3.0 pl",
    attribution: "Adrian Grycuk, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "waw-castello-reale-main": {
    imageId: "waw-castello-reale-main",
    alt: "Castello Reale di Varsavia affacciato su Plac Zamkowy",
    caption: "Castello Reale di Varsavia affacciato su Plac Zamkowy",
    localData: img_waw_castello_reale_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/POL_Warsaw_Royal_Castle_2008_%283%29.JPG/960px-POL_Warsaw_Royal_Castle_2008_%283%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:POL_Warsaw_Royal_Castle_2008_(3).JPG",
    author: "Alina Zienowicz Ala z",
    license: "CC BY-SA 3.0",
    attribution: "Alina Zienowicz Ala z, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "waw-insurrezione-main": {
    imageId: "waw-insurrezione-main",
    alt: "Museo dell'Insurrezione di Varsavia nell'ex centrale dei tram",
    caption: "Museo dell'Insurrezione di Varsavia nell'ex centrale dei tram",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Muzeum_Powstania_Warszawskiego_2023.jpg/960px-Muzeum_Powstania_Warszawskiego_2023.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Muzeum_Powstania_Warszawskiego_2023.jpg",
    author: "Adrian Grycuk",
    license: "CC BY 3.0 pl",
    attribution: "Adrian Grycuk, CC BY 3.0 pl, via Wikimedia Commons",
  },
  "waw-lazienki-main": {
    imageId: "waw-lazienki-main",
    alt: "Palazzo sull'Acqua nel Parco Reale Łazienki a Varsavia",
    caption: "Palazzo sull'Acqua nel Parco Reale Łazienki a Varsavia",
    localData: img_waw_lazienki_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Pa%C5%82ac_na_wyspie%2C_%C5%81azienki_Kr%C3%B3lewskie%2C_Warszawa_2021.jpg/960px-Pa%C5%82ac_na_wyspie%2C_%C5%81azienki_Kr%C3%B3lewskie%2C_Warszawa_2021.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Pa%C5%82ac_na_wyspie,_%C5%81azienki_Kr%C3%B3lewskie,_Warszawa_2021.jpg",
    author: "Maciej Rolkowski",
    license: "CC BY-SA 4.0",
    attribution: "Maciej Rolkowski, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "waw-polin-main": {
    imageId: "waw-polin-main",
    alt: "Museo POLIN di Storia degli Ebrei Polacchi a Varsavia",
    caption: "Museo POLIN di Storia degli Ebrei Polacchi a Varsavia",
    localData: img_waw_polin_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Museum_of_the_History_of_Polish_Jews_in_Warsaw_building_0011.jpg/960px-Museum_of_the_History_of_Polish_Jews_in_Warsaw_building_0011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Museum_of_the_History_of_Polish_Jews_in_Warsaw_building_0011.jpg",
    author: "Wojciech Kryński",
    license: "CC BY-SA 3.0 pl",
    attribution: "Wojciech Kryński, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "waw-stare-miasto-main": {
    imageId: "waw-stare-miasto-main",
    alt: "Piazza del Mercato della Città Vecchia ricostruita di Varsavia (UNESCO)",
    caption: "Piazza del Mercato della Città Vecchia ricostruita di Varsavia (UNESCO)",
    localData: img_waw_stare_miasto_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Warsaw_Old_Town_Market_Square_10.JPG/960px-Warsaw_Old_Town_Market_Square_10.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Warsaw_Old_Town_Market_Square_10.JPG",
    author: "Adrian Grycuk",
    license: "CC BY-SA 3.0 pl",
    attribution: "Adrian Grycuk, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "waw-wilanow-main": {
    imageId: "waw-wilanow-main",
    alt: "Palazzo Reale barocco di Wilanów e giardini a Varsavia",
    caption: "Palazzo Reale barocco di Wilanów e giardini a Varsavia",
    localData: img_waw_wilanow_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Warszawa_-_Wilan%C3%B3w_Palace.jpg/960px-Warszawa_-_Wilan%C3%B3w_Palace.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Warszawa_-_Wilan%C3%B3w_Palace.jpg",
    author: "Marcin Białek",
    license: "CC BY-SA 3.0",
    attribution: "Marcin Białek, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "wieliczka-miniera-main": {
    imageId: "wieliczka-miniera-main",
    alt: "Cappella sotterranea di Santa Kinga scolpita nel salgemma a Wieliczka (UNESCO)",
    caption: "Cappella sotterranea di Santa Kinga scolpita nel salgemma a Wieliczka (UNESCO)",
    localData: img_wieliczka_miniera_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Wieliczka_mine_04.jpg/960px-Wieliczka_mine_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wieliczka_mine_04.jpg",
    author: "ErwinMeier",
    license: "CC BY-SA 4.0",
    attribution: "ErwinMeier, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "wolin-parco-main": {
    imageId: "wolin-parco-main",
    alt: "Falesie boscose sul Mar Baltico nel Parco Nazionale di Wolin",
    caption: "Falesie boscose sul Mar Baltico nel Parco Nazionale di Wolin",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Wolinski_Park_Narod_Miedzyzdroje_beax.jpg/960px-Wolinski_Park_Narod_Miedzyzdroje_beax.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wolinski_Park_Narod_Miedzyzdroje_beax.jpg",
    author: "Beax",
    license: "CC BY-SA 2.5 pl",
    attribution: "Beax, CC BY-SA 2.5 pl, via Wikimedia Commons",
  },
  "wro-aula-leopoldina-main": {
    imageId: "wro-aula-leopoldina-main",
    alt: "Interno barocco dell'Aula Leopoldina nell'Università di Breslavia",
    caption: "Interno barocco dell'Aula Leopoldina nell'Università di Breslavia",
    localData: img_wro_aula_leopoldina_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/AulaLeopoldina.jpg/960px-AulaLeopoldina.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:AulaLeopoldina.jpg",
    author: "Piotr Błaszczyk",
    license: "CC BY-SA 3.0",
    attribution: "Piotr Błaszczyk, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "wro-hala-stulecia-gal1": {
    imageId: "wro-hala-stulecia-gal1",
    alt: "Interno della grande cupola a nervature in cemento armato della Sala del Centenario",
    caption: "Interno della grande cupola a nervature in cemento armato della Sala del Centenario",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Hala_Stulecia_wn%C4%99trze_pano2.jpg/960px-Hala_Stulecia_wn%C4%99trze_pano2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Hala_Stulecia_wn%C4%99trze_pano2.jpg",
    author: "Maciejw",
    license: "CC BY-SA 3.0 pl",
    attribution: "Maciejw, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "wro-hala-stulecia-main": {
    imageId: "wro-hala-stulecia-main",
    alt: "Sala del Centenario (Hala Stulecia) di Max Berg a Breslavia (UNESCO)",
    caption: "Sala del Centenario (Hala Stulecia) di Max Berg a Breslavia (UNESCO)",
    localData: img_wro_hala_stulecia_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Wroclaw_-_Hala_Stulecia_03a.jpg/960px-Wroclaw_-_Hala_Stulecia_03a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wroclaw_-_Hala_Stulecia_03a.jpg",
    author: "Jar.ciurus",
    license: "CC BY-SA 3.0 pl",
    attribution: "Jar.ciurus, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "wro-ostrow-gal1": {
    imageId: "wro-ostrow-gal1",
    alt: "Cattedrale di San Giovanni Battista su Ostrów Tumski a Breslavia",
    caption: "Cattedrale di San Giovanni Battista su Ostrów Tumski a Breslavia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Wroclaw-katedra_Jana_Chrzciciela.jpg/960px-Wroclaw-katedra_Jana_Chrzciciela.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wroclaw-katedra_Jana_Chrzciciela.jpg",
    author: "Jar.ciurus",
    license: "CC BY-SA 3.0 pl",
    attribution: "Jar.ciurus, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "wro-ostrow-tumski-main": {
    imageId: "wro-ostrow-tumski-main",
    alt: "Veduta dell'isola di Ostrów Tumski con le torri della Cattedrale di Breslavia",
    caption: "Veduta dell'isola di Ostrów Tumski con le torri della Cattedrale di Breslavia",
    localData: img_wro_ostrow_tumski_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/WROC%C5%81AW_-_OSTR%C3%93W_TUMSKI_-_panoramio.jpg/960px-WROC%C5%81AW_-_OSTR%C3%93W_TUMSKI_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:WROC%C5%81AW_-_OSTR%C3%93W_TUMSKI_-_panoramio.jpg",
    author: "fot. Slawek Ilski",
    license: "CC BY 3.0",
    attribution: "fot. Slawek Ilski, CC BY 3.0, via Wikimedia Commons",
  },
  "wro-panorama-raclawice-main": {
    imageId: "wro-panorama-raclawice-main",
    alt: "Rotonda esterna del Panorama della Battaglia di Racławice a Breslavia",
    caption: "Rotonda esterna del Panorama della Battaglia di Racławice a Breslavia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Wroc%C5%82aw%2C_budynek_Panoramy_Rac%C5%82awickiej_DZolopa_2019-07-21_094925_0658.jpg/960px-Wroc%C5%82aw%2C_budynek_Panoramy_Rac%C5%82awickiej_DZolopa_2019-07-21_094925_0658.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wroc%C5%82aw,_budynek_Panoramy_Rac%C5%82awickiej_DZolopa_2019-07-21_094925_0658.jpg",
    author: "Daniel.zolopa",
    license: "CC BY-SA 4.0",
    attribution: "Daniel.zolopa, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "wro-parco-szczytnicki-main": {
    imageId: "wro-parco-szczytnicki-main",
    alt: "Scorcio alberato e ponticello nel Parco Szczytnicki di Breslavia",
    caption: "Scorcio alberato e ponticello nel Parco Szczytnicki di Breslavia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Park_Szczytnicki2.jpg/960px-Park_Szczytnicki2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Park_Szczytnicki2.jpg",
    author: "Rafix",
    license: "CC BY-SA 3.0 pl",
    attribution: "Rafix, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "wro-quattro-templi-main": {
    imageId: "wro-quattro-templi-main",
    alt: "Sinagoga della Cicogna Bianca nel Quartiere dei Quattro Templi a Breslavia",
    caption: "Sinagoga della Cicogna Bianca nel Quartiere dei Quattro Templi a Breslavia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Synagoge_zum_Wei%C3%9Fen_Storch_Fotografin_Isabelle_Knispel.jpg/960px-Synagoge_zum_Wei%C3%9Fen_Storch_Fotografin_Isabelle_Knispel.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Synagoge_zum_Wei%C3%9Fen_Storch_Fotografin_Isabelle_Knispel.jpg",
    author: "Isabelles Knowledge",
    license: "CC BY-SA 4.0",
    attribution: "Isabelles Knowledge, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "wro-rynek-gal1": {
    imageId: "wro-rynek-gal1",
    alt: "Torre e orologio astronomico del Municipio Vecchio di Breslavia",
    caption: "Torre e orologio astronomico del Municipio Vecchio di Breslavia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Wroclaw-_Ratusz%2C_wieza.jpg/960px-Wroclaw-_Ratusz%2C_wieza.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wroclaw-_Ratusz,_wieza.jpg",
    author: "Jar.ciurus",
    license: "CC BY-SA 3.0 pl",
    attribution: "Jar.ciurus, CC BY-SA 3.0 pl, via Wikimedia Commons",
  },
  "wro-rynek-main": {
    imageId: "wro-rynek-main",
    alt: "Municipio Vecchio gotico-rinascimentale sul Rynek di Breslavia",
    caption: "Municipio Vecchio gotico-rinascimentale sul Rynek di Breslavia",
    localData: img_wro_rynek_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Wroclaw-Rathaus.jpg/960px-Wroclaw-Rathaus.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wroclaw-Rathaus.jpg",
    author: "User:Kolossos",
    license: "CC BY-SA 3.0",
    attribution: "User:Kolossos, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "wroclaw-gal-bridge": {
    imageId: "wroclaw-gal-bridge",
    alt: "Il fiume Oder e i ponti storici di Breslavia",
    caption: "Il fiume Oder e i ponti storici di Breslavia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Wroclaw_Stara_Odra_and_Szczytnicki_Bridge_2021.jpg/960px-Wroclaw_Stara_Odra_and_Szczytnicki_Bridge_2021.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wroclaw_Stara_Odra_and_Szczytnicki_Bridge_2021.jpg",
    author: "Fallaner",
    license: "CC BY-SA 4.0",
    attribution: "Fallaner, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "wroclaw-gal-ostrow": {
    imageId: "wroclaw-gal-ostrow",
    alt: "Ostrów Tumski (Isola della Cattedrale) affacciata sull'Oder a Breslavia",
    caption: "Ostrów Tumski (Isola della Cattedrale) affacciata sull'Oder a Breslavia",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Ostrow_Tumski%2C_Wroclaw_%28P1180410%29.jpg/960px-Ostrow_Tumski%2C_Wroclaw_%28P1180410%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Ostrow_Tumski,_Wroclaw_(P1180410).jpg",
    author: "Matti Blume",
    license: "CC BY-SA 4.0",
    attribution: "Matti Blume, CC BY-SA 4.0, via Wikimedia Commons",
  },
  "wroclaw-main": {
    imageId: "wroclaw-main",
    alt: "Piazza del Mercato (Rynek) di Breslavia con le facciate storiche e la torre del Municipio",
    caption: "Piazza del Mercato (Rynek) di Breslavia con le facciate storiche e la torre del Municipio",
    localData: img_wroclaw_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Breslau-Rynek-36-Panorama-2014-gje.jpg/960px-Breslau-Rynek-36-Panorama-2014-gje.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Breslau-Rynek-36-Panorama-2014-gje.jpg",
    author: "Gerd Eichmann",
    license: "CC BY 4.0",
    attribution: "Gerd Eichmann, CC BY 4.0, via Wikimedia Commons",
  },
  "zamosc-citta-main": {
    imageId: "zamosc-citta-main",
    alt: "Rynek Wielki e Municipio manierista di Zamość (UNESCO)",
    caption: "Rynek Wielki e Municipio manierista di Zamość (UNESCO)",
    localData: img_zamosc_citta_main,
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Zamosc_rynek_ratusz.jpg/960px-Zamosc_rynek_ratusz.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Zamosc_rynek_ratusz.jpg",
    author: "Centymetr",
    license: "CC BY-SA 3.0",
    attribution: "Centymetr, CC BY-SA 3.0, via Wikimedia Commons",
  },
  "zielona-gora-main": {
    imageId: "zielona-gora-main",
    alt: "Collina delle Vigne e Palmiarnia a Zielona Góra",
    caption: "Collina delle Vigne e Palmiarnia a Zielona Góra",
    remoteUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/2023-08_Zielona_G%C3%B3ra_Palmiarnia_%286%29.jpg/960px-2023-08_Zielona_G%C3%B3ra_Palmiarnia_%286%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:2023-08_Zielona_G%C3%B3ra_Palmiarnia_(6).jpg",
    author: "Marek Mróz",
    license: "CC BY-SA 4.0",
    attribution: "Marek Mróz, CC BY-SA 4.0, via Wikimedia Commons",
  },
};

export interface EntityMediaMapping {
  mainPhotoId?: string;
  galleryPhotoIds?: string[];
  instagramUrl?: string;
}

export const VOIVODESHIP_MEDIA: Record<string, EntityMediaMapping> = {
  ...GERMAN_VOIVODESHIP_MEDIA,
  "bassa-slesia": {
    mainPhotoId: "wroclaw-main",
    galleryPhotoIds: ["wro-hala-stulecia-main", "swidnica-chiesa-pace-main", "ksiaz-castello-main", "karkonosze-parco-main"],
    instagramUrl: "https://instagram.com/visitwro",
  },
  "cuiavia-pomerania": {
    mainPhotoId: "torun-citta-main",
    galleryPhotoIds: ["bydgoszcz-mulini-main", "biskupin-riserva-main"],
  },
  "grande-polonia": {
    mainPhotoId: "poznan-main",
    galleryPhotoIds: ["poznan-ostrow-tumski-main", "gniezno-cattedrale-main"],
    instagramUrl: "https://www.instagram.com/visitpoznan",
  },
  "lodz": {
    mainPhotoId: "lodz-manufaktura-main",
    galleryPhotoIds: ["nieborow-palazzo-main"],
    instagramUrl: "https://instagram.com/lodz.travel",
  },
  "lublino": {
    mainPhotoId: "zamosc-citta-main",
    galleryPhotoIds: ["lublino-castello-main", "kazimierz-dolny-main", "lublino-majdanek-main"],
    instagramUrl: "https://www.instagram.com/miastolublin/",
  },
  "lubusz": {
    mainPhotoId: "muzakow-parco-main",
    galleryPhotoIds: ["ujscie-warty-main", "zielona-gora-main"],
  },
  "masovia": {
    mainPhotoId: "varsavia-main",
    galleryPhotoIds: ["waw-stare-miasto-main", "waw-lazienki-main", "waw-wilanow-main", "waw-polin-main"],
    instagramUrl: "https://www.instagram.com/go2warsaw",
  },
  "opole": {
    mainPhotoId: "opole-torre-main",
    galleryPhotoIds: ["moszna-castello-main"],
  },
  "piccola-polonia": {
    mainPhotoId: "cracovia-main",
    galleryPhotoIds: ["krk-rynek-main", "wieliczka-miniera-main", "tatra-morskie-oko-main", "malopolska-chiese-legno-main"],
    instagramUrl: "https://www.instagram.com/krakow_pl/",
  },
  "podlachia": {
    mainPhotoId: "bialowieza-foresta-main",
    galleryPhotoIds: ["bialystok-palazzo-main", "biebrza-parco-main", "tykocin-sinagoga-main"],
  },
  "pomerania": {
    mainPhotoId: "danzica-main",
    galleryPhotoIds: ["malbork-castello-main", "gdn-zuraw-main", "gdn-santa-maria-main", "slowinski-parco-main"],
    instagramUrl: "https://www.instagram.com/visit_gdansk_official",
  },
  "pomerania-occidentale": {
    mainPhotoId: "stettino-main",
    galleryPhotoIds: ["wolin-parco-main", "kolobrzeg-faro-main"],
    instagramUrl: "https://www.instagram.com/visitszczecin/",
  },
  "precarpazia": {
    mainPhotoId: "lancut-castello-main",
    galleryPhotoIds: ["bieszczady-parco-main", "carpazi-tserkvas-main", "rzeszow-rynek-main"],
  },
  "santacroce": {
    mainPhotoId: "sandomierz-centro-main",
    galleryPhotoIds: ["krzemionki-miniere-main", "kielce-palazzo-main", "swietokrzyski-parco-main"],
  },
  "slesia": {
    mainPhotoId: "czestochowa-jasna-gora-main",
    galleryPhotoIds: ["tarnowskie-gory-main", "katowice-strefa-main", "pszczyna-castello-main"],
  },
  "varmia-masuria": {
    mainPhotoId: "masuria-laghi-main",
    galleryPhotoIds: ["frombork-cattedrale-main", "olsztyn-castello-main"],
  },
};

export const CITY_MEDIA: Record<string, EntityMediaMapping> = {
  ...GERMAN_CITY_MEDIA,
  "bialowieza": {
    mainPhotoId: "bialowieza-foresta-main",
  },
  "bialystok": {
    mainPhotoId: "bialystok-palazzo-main",
  },
  "biebrza": {
    mainPhotoId: "biebrza-parco-main",
  },
  "bieszczady-sanok": {
    mainPhotoId: "bieszczady-parco-main",
    galleryPhotoIds: ["carpazi-tserkvas-main"],
  },
  "biskupin": {
    mainPhotoId: "biskupin-riserva-main",
  },
  "breslavia": {
    mainPhotoId: "wroclaw-main",
    galleryPhotoIds: ["wroclaw-gal-ostrow", "wroclaw-gal-bridge", "wro-rynek-main", "wro-hala-stulecia-main"],
    instagramUrl: "https://instagram.com/visitwro",
  },
  "bydgoszcz": {
    mainPhotoId: "bydgoszcz-mulini-main",
  },
  "cracovia": {
    mainPhotoId: "cracovia-main",
    galleryPhotoIds: ["cracovia-gal-balloon", "cracovia-gal-kanonicza", "krk-rynek-main", "krk-castello-wawel-main"],
    instagramUrl: "https://www.instagram.com/krakow_pl/",
  },
  "czestochowa": {
    mainPhotoId: "czestochowa-jasna-gora-main",
    instagramUrl: "https://www.instagram.com/jasnagoranews/",
  },
  "danzica": {
    mainPhotoId: "danzica-main",
    galleryPhotoIds: ["gdn-zuraw-main", "gdn-santa-maria-main", "gdn-dlugi-targ-main", "gdn-solidarnosc-main"],
    instagramUrl: "https://www.instagram.com/visit_gdansk_official",
  },
  "frombork": {
    mainPhotoId: "frombork-cattedrale-main",
  },
  "gniezno": {
    mainPhotoId: "gniezno-cattedrale-main",
  },
  "gorzow-wielkopolski": {
    mainPhotoId: "ujscie-warty-main",
  },
  "jelenia-gora": {
    mainPhotoId: "karkonosze-parco-main",
  },
  "katowice": {
    mainPhotoId: "katowice-strefa-main",
  },
  "kazimierz-dolny": {
    mainPhotoId: "kazimierz-dolny-main",
  },
  "kielce": {
    mainPhotoId: "kielce-palazzo-main",
    galleryPhotoIds: ["swietokrzyski-parco-main"],
  },
  "kolobrzeg": {
    mainPhotoId: "kolobrzeg-faro-main",
  },
  "krzemionki": {
    mainPhotoId: "krzemionki-miniere-main",
  },
  "lagow-muzakow": {
    mainPhotoId: "muzakow-parco-main",
  },
  "lancut": {
    mainPhotoId: "lancut-castello-main",
  },
  "leba-slowinski": {
    mainPhotoId: "slowinski-parco-main",
  },
  "lodz": {
    mainPhotoId: "lodz-manufaktura-main",
    instagramUrl: "https://instagram.com/lodz.travel",
  },
  "lowicz-nieborow": {
    mainPhotoId: "nieborow-palazzo-main",
  },
  "lublino": {
    mainPhotoId: "lublino-castello-main",
    galleryPhotoIds: ["lublino-majdanek-main"],
    instagramUrl: "https://www.instagram.com/miastolublin/",
  },
  "malbork": {
    mainPhotoId: "malbork-castello-main",
    instagramUrl: "https://www.instagram.com/malborkcastlemuseum/",
  },
  "masuria-laghi": {
    mainPhotoId: "masuria-laghi-main",
  },
  "moszna-paczkow": {
    mainPhotoId: "moszna-castello-main",
  },
  "olsztyn": {
    mainPhotoId: "olsztyn-castello-main",
  },
  "opole": {
    mainPhotoId: "opole-torre-main",
  },
  "oswiecim": {
    mainPhotoId: "auschwitz-memoriale-main",
    instagramUrl: "https://www.instagram.com/auschwitzmemorial/",
  },
  "poznan": {
    mainPhotoId: "poznan-main",
    galleryPhotoIds: ["poznan-ostrow-tumski-main"],
    instagramUrl: "https://www.instagram.com/visitpoznan",
  },
  "pszczyna-tarnowskie": {
    mainPhotoId: "tarnowskie-gory-main",
    galleryPhotoIds: ["pszczyna-castello-main"],
  },
  "rzeszow": {
    mainPhotoId: "rzeszow-rynek-main",
  },
  "sandomierz": {
    mainPhotoId: "sandomierz-centro-main",
  },
  "sopot-gdynia": {
    mainPhotoId: "sopot-molo-main",
  },
  "stettino": {
    mainPhotoId: "stettino-main",
    instagramUrl: "https://www.instagram.com/visitszczecin/",
  },
  "swidnica": {
    mainPhotoId: "swidnica-chiesa-pace-main",
  },
  "torun": {
    mainPhotoId: "torun-citta-main",
  },
  "tykocin": {
    mainPhotoId: "tykocin-sinagoga-main",
  },
  "varsavia": {
    mainPhotoId: "varsavia-main",
    galleryPhotoIds: ["waw-stare-miasto-main", "waw-castello-reale-main", "waw-lazienki-main", "waw-wilanow-main"],
    instagramUrl: "https://www.instagram.com/go2warsaw",
  },
  "walbrzych": {
    mainPhotoId: "ksiaz-castello-main",
  },
  "wieliczka": {
    mainPhotoId: "wieliczka-miniera-main",
    instagramUrl: "https://www.instagram.com/wieliczkasaltmine/",
  },
  "wolin-swinoujscie": {
    mainPhotoId: "wolin-parco-main",
  },
  "zakopane": {
    mainPhotoId: "tatra-morskie-oko-main",
    instagramUrl: "https://www.instagram.com/tatrzanskiparknarodowy/",
  },
  "zamosc": {
    mainPhotoId: "zamosc-citta-main",
  },
  "zielona-gora": {
    mainPhotoId: "zielona-gora-main",
  },
};

export const PLACE_MEDIA: Record<string, EntityMediaMapping> = {
  ...GERMAN_PLACE_MEDIA,
  "auschwitz-memoriale": {
    mainPhotoId: "auschwitz-memoriale-main",
    instagramUrl: "https://www.instagram.com/auschwitzmemorial/",
  },
  "bialowieza-foresta": {
    mainPhotoId: "bialowieza-foresta-main",
  },
  "bialystok-palazzo-branicki": {
    mainPhotoId: "bialystok-palazzo-main",
  },
  "biebrza-parco": {
    mainPhotoId: "biebrza-parco-main",
  },
  "bieszczady-parco": {
    mainPhotoId: "bieszczady-parco-main",
  },
  "biskupin-riserva": {
    mainPhotoId: "biskupin-riserva-main",
  },
  "bydgoszcz-isola-mulini": {
    mainPhotoId: "bydgoszcz-mulini-main",
  },
  "carpazi-tserkvas": {
    mainPhotoId: "carpazi-tserkvas-main",
  },
  "czestochowa-jasna-gora": {
    mainPhotoId: "czestochowa-jasna-gora-main",
    instagramUrl: "https://www.instagram.com/jasnagoranews/",
  },
  "frombork-cattedrale": {
    mainPhotoId: "frombork-cattedrale-main",
  },
  "gdn-dlugi-targ": {
    mainPhotoId: "gdn-dlugi-targ-main",
    galleryPhotoIds: ["danzica-main"],
    instagramUrl: "https://www.instagram.com/visit_gdansk_official",
  },
  "gdn-oliwa": {
    mainPhotoId: "gdn-oliwa-main",
  },
  "gdn-santa-maria": {
    mainPhotoId: "gdn-santa-maria-main",
  },
  "gdn-solidarnosc": {
    mainPhotoId: "gdn-solidarnosc-main",
    instagramUrl: "https://www.instagram.com/ecsgdansk/",
  },
  "gdn-westerplatte": {
    mainPhotoId: "gdn-westerplatte-main",
  },
  "gdn-zuraw": {
    mainPhotoId: "gdn-zuraw-main",
    galleryPhotoIds: ["danzica-main"],
  },
  "gniezno-cattedrale": {
    mainPhotoId: "gniezno-cattedrale-main",
  },
  "kalwaria-zebrzydowska": {
    mainPhotoId: "kalwaria-main",
  },
  "karkonosze-parco": {
    mainPhotoId: "karkonosze-parco-main",
  },
  "katowice-strefa-kultury": {
    mainPhotoId: "katowice-strefa-main",
  },
  "kazimierz-dolny-borgo": {
    mainPhotoId: "kazimierz-dolny-main",
  },
  "kielce-palazzo-vescovi": {
    mainPhotoId: "kielce-palazzo-main",
  },
  "kolobrzeg-faro-cattedrale": {
    mainPhotoId: "kolobrzeg-faro-main",
  },
  "krk-basilica-santa-maria": {
    mainPhotoId: "krk-basilica-main",
    galleryPhotoIds: ["krk-rynek-gal1"],
  },
  "krk-wawel": {
    mainPhotoId: "krk-castello-wawel-main",
    galleryPhotoIds: ["krk-castello-wawel-gal1", "krk-cattedrale-wawel-main", "cracovia-main"],
    instagramUrl: "https://instagram.com/wawelcastle",
  },
  "krk-castello-wawel": {
    mainPhotoId: "krk-castello-wawel-main",
    galleryPhotoIds: ["krk-castello-wawel-gal1", "cracovia-main"],
    instagramUrl: "https://instagram.com/wawelcastle",
  },
  "krk-cattedrale-wawel": {
    mainPhotoId: "krk-cattedrale-wawel-main",
    galleryPhotoIds: ["cracovia-main"],
    instagramUrl: "https://instagram.com/wawelcastle",
  },
  "krk-collegium-maius": {
    mainPhotoId: "krk-collegium-maius-main",
  },
  "krk-fabbrica-schindler": {
    mainPhotoId: "krk-schindler-main",
    instagramUrl: "https://www.instagram.com/muzeumkrakowa/",
  },
  "krk-kazimierz-sinagoga": {
    mainPhotoId: "krk-kazimierz-main",
  },
  "krk-nowa-huta": {
    mainPhotoId: "krk-nowa-huta-main",
  },
  "krk-rynek-glowny": {
    mainPhotoId: "krk-rynek-main",
    galleryPhotoIds: ["krk-rynek-gal1", "cracovia-gal-balloon"],
    instagramUrl: "https://www.instagram.com/krakow_pl/",
  },
  "krzemionki-miniere": {
    mainPhotoId: "krzemionki-miniere-main",
  },
  "ksiaz-castello": {
    mainPhotoId: "ksiaz-castello-main",
  },
  "lancut-castello": {
    mainPhotoId: "lancut-castello-main",
  },
  "lodz-manufaktura-piotrkowska": {
    mainPhotoId: "lodz-manufaktura-main",
    instagramUrl: "https://instagram.com/lodz.travel",
  },
  "lublino-castello-trinita": {
    mainPhotoId: "lublino-castello-main",
    instagramUrl: "https://www.instagram.com/miastolublin/",
  },
  "lublino-majdanek": {
    mainPhotoId: "lublino-majdanek-main",
  },
  "malbork-castello": {
    mainPhotoId: "malbork-castello-main",
    instagramUrl: "https://www.instagram.com/malborkcastlemuseum/",
  },
  "malopolska-chiese-legno": {
    mainPhotoId: "malopolska-chiese-legno-main",
  },
  "masuria-grandi-laghi": {
    mainPhotoId: "masuria-laghi-main",
  },
  "moszna-castello": {
    mainPhotoId: "moszna-castello-main",
  },
  "muzakow-parco-unesco": {
    mainPhotoId: "muzakow-parco-main",
  },
  "nieborow-palazzo": {
    mainPhotoId: "nieborow-palazzo-main",
  },
  "ojcow-parco-nazionale": {
    mainPhotoId: "ojcow-parco-main",
  },
  "olsztyn-castello": {
    mainPhotoId: "olsztyn-castello-main",
  },
  "opole-torre-piasta": {
    mainPhotoId: "opole-torre-main",
  },
  "poznan-ostrow-tumski": {
    mainPhotoId: "poznan-ostrow-tumski-main",
  },
  "poznan-stary-rynek": {
    mainPhotoId: "poznan-main",
    instagramUrl: "https://www.instagram.com/visitpoznan",
  },
  "pszczyna-castello": {
    mainPhotoId: "pszczyna-castello-main",
  },
  "rzeszow-sotterranei": {
    mainPhotoId: "rzeszow-rynek-main",
  },
  "sandomierz-centro": {
    mainPhotoId: "sandomierz-centro-main",
  },
  "slowinski-parco": {
    mainPhotoId: "slowinski-parco-main",
  },
  "sopot-molo-gdynia": {
    mainPhotoId: "sopot-molo-main",
  },
  "stettino-castello-filarmonica": {
    mainPhotoId: "stettino-main",
    instagramUrl: "https://www.instagram.com/visitszczecin/",
  },
  "swidnica-chiesa-pace": {
    mainPhotoId: "swidnica-chiesa-pace-main",
  },
  "swietokrzyski-parco": {
    mainPhotoId: "swietokrzyski-parco-main",
  },
  "tarnowskie-gory-miniere": {
    mainPhotoId: "tarnowskie-gory-main",
  },
  "tatra-morskie-oko": {
    mainPhotoId: "tatra-morskie-oko-main",
    instagramUrl: "https://www.instagram.com/tatrzanskiparknarodowy/",
  },
  "torun-citta-medievale": {
    mainPhotoId: "torun-citta-main",
  },
  "tykocin-sinagoga": {
    mainPhotoId: "tykocin-sinagoga-main",
  },
  "ujscie-warty-parco": {
    mainPhotoId: "ujscie-warty-main",
  },
  "waw-castello-reale": {
    mainPhotoId: "waw-castello-reale-main",
    galleryPhotoIds: ["varsavia-main"],
  },
  "waw-insurrezione": {
    mainPhotoId: "waw-insurrezione-main",
    instagramUrl: "https://www.instagram.com/warsawrisingmuseum",
  },
  "waw-lazienki": {
    mainPhotoId: "waw-lazienki-main",
    instagramUrl: "https://www.instagram.com/lazienki.krolewskie",
  },
  "waw-polin": {
    mainPhotoId: "waw-polin-main",
  },
  "waw-stare-miasto": {
    mainPhotoId: "waw-stare-miasto-main",
    galleryPhotoIds: ["varsavia-main"],
    instagramUrl: "https://www.instagram.com/go2warsaw",
  },
  "waw-wilanow": {
    mainPhotoId: "waw-wilanow-main",
    instagramUrl: "https://www.instagram.com/wilanowpalac/",
  },
  "wieliczka-miniera": {
    mainPhotoId: "wieliczka-miniera-main",
    instagramUrl: "https://www.instagram.com/wieliczkasaltmine/",
  },
  "wolin-parco-nazionale": {
    mainPhotoId: "wolin-parco-main",
  },
  "wro-aula-leopoldina": {
    mainPhotoId: "wro-aula-leopoldina-main",
  },
  "wro-hala-stulecia": {
    mainPhotoId: "wro-hala-stulecia-main",
    galleryPhotoIds: ["wro-hala-stulecia-gal1"],
    instagramUrl: "https://www.instagram.com/hala.stulecia.official/",
  },
  "wro-ostrow-tumski": {
    mainPhotoId: "wro-ostrow-tumski-main",
    galleryPhotoIds: ["wro-ostrow-gal1", "wroclaw-gal-ostrow"],
    instagramUrl: "https://instagram.com/visitwro",
  },
  "wro-panorama-raclawice": {
    mainPhotoId: "wro-panorama-raclawice-main",
    instagramUrl: "https://www.instagram.com/nationalmuseuminwroclaw/",
  },
  "wro-parco-szczytnicki": {
    mainPhotoId: "wro-parco-szczytnicki-main",
  },
  "wro-quattro-templi": {
    mainPhotoId: "wro-quattro-templi-main",
  },
  "wro-rynek": {
    mainPhotoId: "wro-rynek-main",
    galleryPhotoIds: ["wro-rynek-gal1", "wroclaw-main"],
    instagramUrl: "https://instagram.com/visitwro",
  },
  "wro-ratusz": {
    mainPhotoId: "wro-rynek-gal1",
    galleryPhotoIds: ["wro-rynek-main", "wroclaw-main"],
    instagramUrl: "https://instagram.com/visitwro",
  },
  "wro-rynek-municipio": {
    mainPhotoId: "wro-rynek-main",
    galleryPhotoIds: ["wro-rynek-gal1", "wroclaw-main"],
    instagramUrl: "https://instagram.com/visitwro",
  },
  "zamosc-citta-ideale": {
    mainPhotoId: "zamosc-citta-main",
  },
  "zielona-gora-vigne": {
    mainPhotoId: "zielona-gora-main",
  },
};

export function resolveEntityMedia(
  kind: 'voivodeship' | 'city' | 'place',
  id: string,
  inline?: EntityMediaMapping
): {
  mainPhoto?: PhotoAsset;
  galleryPhotos: PhotoAsset[];
  instagramUrl?: string;
} {
  const table =
    kind === 'voivodeship'
      ? VOIVODESHIP_MEDIA
      : kind === 'city'
      ? CITY_MEDIA
      : PLACE_MEDIA;
  const entry = inline?.mainPhotoId ? inline : table[id] || inline;
  if (!entry) {
    return { mainPhoto: undefined, galleryPhotos: [], instagramUrl: inline?.instagramUrl };
  }
  const mainPhoto = entry.mainPhotoId ? PHOTO_ASSETS[entry.mainPhotoId] : undefined;
  const galleryPhotos = (entry.galleryPhotoIds || [])
    .map((pid) => PHOTO_ASSETS[pid])
    .filter((p): p is PhotoAsset => Boolean(p));
  return {
    mainPhoto,
    galleryPhotos,
    instagramUrl: inline?.instagramUrl || entry.instagramUrl,
  };
}
