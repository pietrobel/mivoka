import { City, Place, Voivodeship } from '../types/guide';
import {
  EXTRA_CURIOSITIES_BY_ID,
  EXTRA_HIGHLIGHTS_BY_ID,
  FLAGSHIP_PLACE_ENRICHMENTS,
  V18_PRACTICAL_SUMMARIES,
} from './enrichments/placesDetailsOverrides';

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function cleanText(raw: string): string {
  return raw
    .replace(/vicoli silenciosi/g, 'vicoli silenziosi')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripParens(title: string): string {
  return title.replace(/\s*\([^)]*\)/g, '').trim();
}

function cleanCityInline(cityName: string, zone: string): string {
  const shortCity = cityName.replace(/\s*\([^)]*\)/g, '').trim();
  if (!shortCity || zone.toLowerCase().includes(shortCity.toLowerCase())) {
    return '';
  }
  return ` (${shortCity})`;
}

function buildMorphologicalTail(place: Place, cityName: string): string {
  const combined = `${place.description.artAndArchitecture} ${place.description.historicalContext} ${place.description.presentation}`.toLowerCase();
  const h1 = place.highlights?.[0]?.title ? stripParens(place.highlights[0].title) : '';
  const h2 = place.highlights?.[1]?.title ? stripParens(place.highlights[1].title) : '';
  const focusPair = h1 && h2 ? `tra «${h1}» e «${h2}»` : h1 ? `attorno a «${h1}»` : '';
  const citySuffix = cleanCityInline(cityName, place.zone);

  const isNatural =
    place.type === 'parco-nazionale' ||
    place.type === 'parco-paesaggistico' ||
    place.type === 'natura';

  if (isNatural) {
    let geoCue = 'di origine glaciale e fluviale modellata dall’erosione e dal manto forestale';
    if (/granit|tatr|karkonosz|sudeti|vetta|cascata|roccia/.test(combined)) {
      geoCue = 'scolpita nel rilievo montano cristallino tra creste, pareti di granito e valli d’erosione glaciali';
    } else if (/arenaria|stolowe|carsic|grotta|calcare|gola/.test(combined)) {
      geoCue = 'caratterizzata da formazioni calcaree o labirinti di arenaria cretacea plasmati nei millenni dall’acqua e dal vento';
    } else if (/lago|laghi|laguna|delta|fiume|stagni|palud|torbier/.test(combined)) {
      geoCue = 'segnata da specchi d’acqua post-glaciali, meandri fluviali e fasce di canneti e torbiere ad alta biodiversità';
    } else if (/duna|scogliera|baltico|spiaggia|costa|falesia/.test(combined)) {
      geoCue = 'esposta alla dinamica eolica e marina del Baltico tra cordoni sabbiosi, falesie moreniche e pinete costiere';
    } else if (/foresta|riserva|bisonte|fagget|querc/.test(combined)) {
      geoCue = 'protetta entro un continuum boschivo vetusto di conifere, faggi e latifoglie secolari';
    }

    return `L’assetto geomorfologico e paesaggistico presenta una fisionomia ${geoCue}, inserita nell’ecosistema di ${place.zone}${citySuffix}${focusPair ? ` con punti d’osservazione salienti ${focusPair}` : ''}.`;
  }

  let stylePredicate = 'integra stratificazioni costruttive leggibili tra muratura portante, volumi storici e apparati decorativi';
  if (/legno|scandol|tronch|zręb/.test(combined)) {
    stylePredicate = 'si fonda sull’antica carpenteria in tronchi di larice o abete squadrati ad incastro e coperture tradizionali in scandole lignee';
  } else if (/laterizi|mattoni|gotico baltico|gotico/.test(combined)) {
    stylePredicate = 'esemplifica l’edilizia gotica in laterizio a vista con contrafforti, timpani gradonati e ritmi ogivali di scuola centroeuropea';
  } else if (/barocc|stucco|rococò/.test(combined)) {
    stylePredicate = 'si distingue per la regia spaziale barocca fatta di volte affrescate o stuccate, altari scolpiti e scenografici giochi di luce';
  } else if (/rinasciment|manieris|attico|loggia/.test(combined)) {
    stylePredicate = 'rivela l’equilibrio proporzionale rinascimentale-manierista di portali in arenaria, attici traforati e loggiati geometrici';
  } else if (/neoclassic|ottocentesc|eclettic|liberty|secession|neogotic/.test(combined)) {
    stylePredicate = 'esprime il linguaggio ottocentesco e primo-novecentesco tra rigore accademico, storicismo e ornamentazione floreale eclettica';
  } else if (/industrial|fabbric|cemento|modernis|contemporane|acciaio|vetro/.test(combined)) {
    stylePredicate = 'testimonia il passaggio tra architettura industriale e linguaggio modernista-contemporaneo nell’uso espressivo di metallo, mattoni e calcestruzzo';
  } else if (/fortezza|bastion|bunker|casematte|mura|difensiv/.test(combined)) {
    stylePredicate = 'si articola secondo i criteri dell’ingegneria militare storica tra fossati, cortine murarie, bastioni angolari e tracciati ipogei';
  }

  const unescoTag = place.unesco
    ? `Riconosciuta nell’ambito del sito UNESCO «${place.unesco.officialName}»,`
    : 'Nel tessuto storico e ambientale locale,';

  return `${unescoTag} la struttura ${stylePredicate}${focusPair ? `, trovando i suoi fuochi plastici e spaziali ${focusPair}` : ''} entro l’area di ${place.zone}${citySuffix}.`;
}

function buildVisitExperienceTail(place: Place, cityName: string): string {
  const h1 = place.highlights?.[0]?.title ? stripParens(place.highlights[0].title) : '';
  const h2 = place.highlights?.[1]?.title ? stripParens(place.highlights[1].title) : '';
  const recTime = place.practical.recommendedTime || '45–60 minuti';
  const combined = `${place.practical.openingHoursNote} ${place.practical.tips}`.toLowerCase();
  const citySuffix = cleanCityInline(cityName, place.zone);

  let lightCue = 'nelle ore del mattino o del tardo pomeriggio per cogliere i volumi con luce più radente e minore affollamento';
  if (/tramonto|sera|notturn|illuminat/.test(combined)) {
    lightCue = 'tra la luce piena del giorno per leggere i dettagli e le ore prossime al tramonto per l’effetto scenografico';
  } else if (/alba|mattin/.test(combined)) {
    lightCue = 'fin dalle prime ore del mattino quando il silenzio e la luce chiara valorizzano al meglio il contesto';
  }

  if (place.type === 'parco-nazionale' || place.type === 'parco-paesaggistico' || place.type === 'natura') {
    return `Si consiglia di dedicare ${recTime} muovendosi lungo la segnaletica ufficiale ${lightCue}${h1 ? `, collegando in sequenza «${h1}»` : ''}${h2 ? ` e «${h2}»` : ''} nello scenario naturalistico di ${place.zone}${citySuffix}.`;
  }

  if (place.type === 'chiesa' || place.type === 'santuario') {
    return `La visita richiede in media ${recTime}, procedendo con passo raccolto fuori dagli orari delle messe ${lightCue}${h1 ? ` e soffermandosi in particolare su «${h1}»` : ''}${h2 ? ` e «${h2}»` : ''}.`;
  }

  return `L’itinerario si svolge agevolmente in ${recTime} entro l’ambito di ${place.zone}${citySuffix}, risultando particolarmente godibile ${lightCue}${h1 ? ` con tappe principali presso «${h1}»` : ''}${h2 ? ` e «${h2}»` : ''}.`;
}

function buildGalleryNotes(place: Place): { title: string; detail: string }[] {
  const highlights = place.highlights ?? [];
  const notes: { title: string; detail: string }[] = [];

  if (highlights[0]) {
    const t = stripParens(highlights[0].title);
    notes.push({
      title: `Dettaglio chiave: ${t}`,
      detail: `${highlights[0].detail.split('.')[0].trim()}. Osservarne le proporzioni e i materiali da distanza ravvicinata e d’insieme.`
    });
  }

  if (highlights[1]) {
    const t2 = stripParens(highlights[1].title);
    notes.push({
      title: `Scorcio complementare: ${t2}`,
      detail: `${highlights[1].detail.split('.')[0].trim()}. Punto d’osservazione ideale per comprendere il dialogo con ${place.zone}.`
    });
  }

  if (notes.length < 2) {
    notes.push({
      title: `Inquadratura d’insieme su ${place.nameIt}`,
      detail: `Cercare una veduta leggermente angolata lungo ${place.zone} per abbracciare sia il profilo principale sia gli edifici o il paesaggio circostanti.`
    });
  }

  return notes;
}

function buildLimitations(place: Place): string {
  const acc = place.practical.accessibility.toLowerCase();
  const hrs = place.practical.openingHoursNote.toLowerCase();
  const tkt = place.practical.ticketsNote.toLowerCase();
  const name = place.nameIt.toLowerCase();
  const parts: string[] = [];

  if (/gradini|scale|chiocciola|ripid|non accessibil|difficolt|sterrat|pendenza|impegnativ/.test(acc)) {
    parts.push('Presenza di scale storiche, dislivelli, selciato irregolare o sentieri non adatti a mobilità completamente assistita');
  } else if (/parzial/.test(acc)) {
    parts.push('Accessibilità parziale: piani terra e aree esterne percorribili, ma alcuni ambienti storici o livelli superiori restano raggiungibili solo tramite gradini');
  }

  if (/grotta|miniera|bunker|sotterrane|galleria/.test(name) || /sotterrane|grotta|tunnel/.test(place.description.presentation.toLowerCase())) {
    parts.push('Ambienti ipogei con temperatura fresca costante (8–15 °C) e umidità elevata: consigliate calzature chiuse e giacca anche in estate');
  }

  if (/prenotaz/.test(tkt) || /prenotaz/.test(place.practical.tips.toLowerCase())) {
    parts.push('Forte affluenza nei periodi festivi ed estivi: fortemente consigliata la prenotazione anticipata online');
  }

  if (/sinagoga/.test(name) || /ebraic/.test(name)) {
    parts.push('Chiusura frequente il sabato (Shabbat) e nelle festività ebraiche; osservare rispetto del decoro nei luoghi di memoria');
  } else if (place.type === 'chiesa' || place.type === 'santuario') {
    parts.push('Rispettare il silenzio, l’abbigliamento decoroso e le celebrazioni liturgiche durante le quali le visite turistiche sono sospese');
  } else if (place.type === 'museo') {
    parts.push('Chiusura settimanale frequente il lunedì o nel primo giorno feriale; ultimo ingresso in genere 45–60 minuti prima della chiusura');
  } else if (place.type === 'parco-nazionale' || place.type === 'parco-paesaggistico' || place.type === 'natura') {
    parts.push('Permanere esclusivamente sui sentieri segnalati rispettando il regolamento ambientale; escursioni invernali soggette a vento, ghiaccio e orari di luce ridotti');
  } else if (place.type === 'castello') {
    parts.push('Alcuni camminamenti, torri o giardini esterni possono chiudere in caso di maltempo, gelo o vento forte');
  }

  if (hrs.includes('stagion') || hrs.includes('inverno') || hrs.includes('maggio')) {
    if (!parts.some((p) => p.includes('stagion') || p.includes('invernal'))) {
      parts.push('Orari d’accesso soggetti a variazione stagionale tra estate e inverno');
    }
  }

  if (parts.length === 0) {
    parts.push('Verificare eventuali chiusure straordinarie, lavori di restauro o variazioni festive sul sito ufficiale prima della visita');
  }

  return parts.slice(0, 2).join('; ') + '.';
}

export function applyPlaceEnrichments(
  rawPlaces: Place[],
  cities: City[],
  _voivodeships: Voivodeship[]
): Place[] {
  const cityById = new Map(cities.map((c) => [c.id, c]));
  const rawById = new Map(rawPlaces.map((p) => [p.id, p]));

  return rawPlaces.map((place) => {
    const override = FLAGSHIP_PLACE_ENRICHMENTS[place.id];
    const cityName = cityById.get(place.cityId)?.nameIt || place.zone;

    // 1. Highlights (>= 3)
    const baseHighlights = [...(place.highlights ?? [])];
    const extraH = EXTRA_HIGHLIGHTS_BY_ID[place.id];
    if (
      extraH &&
      baseHighlights.length < 3 &&
      !baseHighlights.some((h) => h.title.toLowerCase() === extraH.title.toLowerCase())
    ) {
      baseHighlights.push(extraH);
    }

    // 2. Curiosities (>= 2)
    const baseCuriosities = [...(place.curiosities ?? [])];
    const extraC = EXTRA_CURIOSITIES_BY_ID[place.id];
    if (extraC && baseCuriosities.length < 2 && !baseCuriosities.includes(extraC)) {
      baseCuriosities.push(extraC);
    }

    const placeWithH: Place = {
      ...place,
      highlights: baseHighlights,
      curiosities: baseCuriosities,
    };

    // 3. artAndArchitecture (>= 260 chars, seamless)
    let artAndArch = cleanText(place.description.artAndArchitecture);
    if (override?.artAppend) {
      if (!artAndArch.includes(override.artAppend.slice(0, 40))) {
        artAndArch = `${artAndArch} ${override.artAppend}`;
      }
    } else if (artAndArch.length < 260) {
      artAndArch = `${artAndArch} ${buildMorphologicalTail(placeWithH, cityName)}`;
    }

    // 4. visitExperience (>= 230 chars, seamless)
    let visitExp = cleanText(place.description.visitExperience);
    if (override?.visitAppend) {
      if (!visitExp.includes(override.visitAppend.slice(0, 40))) {
        visitExp = `${visitExp} ${override.visitAppend}`;
      }
    } else if (visitExp.length < 230) {
      visitExp = `${visitExp} ${buildVisitExperienceTail(placeWithH, cityName)}`;
    }

    // 5. galleryNotes (>= 2)
    const galleryNotes =
      place.galleryNotes && place.galleryNotes.length >= 2
        ? place.galleryNotes
        : override?.galleryNotes && override.galleryNotes.length >= 2
          ? override.galleryNotes
          : buildGalleryNotes(placeWithH);

    // 6. practicalSummary (100% covered)
    const practicalSummary =
      place.practical.practicalSummary?.trim() ||
      V18_PRACTICAL_SUMMARIES[place.id] ||
      `${place.practical.locationAndAccess} ${place.practical.ticketsNote} ${place.practical.openingHoursNote}`.trim();

    // 7. limitations (100% covered)
    const limitations =
      place.practical.limitations?.trim() ||
      override?.limitations ||
      buildLimitations(placeWithH);

    // 8. nearbyPlaceIds (>= 2 resolved IDs)
    const currentNearby = (place.nearbyPlaceIds ?? []).filter(
      (nid) => nid !== place.id && rawById.has(nid)
    );
    const nearbySet = new Set(currentNearby);
    if (nearbySet.size < 3) {
      const candidates = rawPlaces
        .filter((other) => other.id !== place.id && !nearbySet.has(other.id))
        .map((other) => {
          const distKm = haversineKm(place.lat, place.lon, other.lat, other.lon);
          const sameCityBonus = other.cityId === place.cityId && distKm < 45 ? -1000 : 0;
          return { id: other.id, score: sameCityBonus + distKm };
        })
        .sort((a, b) => a.score - b.score);

      const targetCount = Math.max(3, nearbySet.size);
      for (const c of candidates) {
        if (nearbySet.size >= targetCount) break;
        nearbySet.add(c.id);
      }
    }

    return {
      ...placeWithH,
      description: {
        ...place.description,
        artAndArchitecture: artAndArch,
        visitExperience: visitExp,
      },
      galleryNotes,
      practical: {
        ...place.practical,
        practicalSummary,
        limitations,
      },
      nearbyPlaceIds: Array.from(nearbySet),
    };
  });
}
