import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type {
  CategoryType,
  City,
  CountryDescriptor,
  CountryMapData,
  GuidePack,
  Place,
  PlaceType,
  StarRating,
  Voivodeship,
} from '../src/types/guide';

/**
 * Ordine canonico 01-16 per la Polonia
 */
const POLAND_VOIVODESHIP_ORDER: readonly string[] = [
  'bassa-slesia',          // 01
  'piccola-polonia',       // 02
  'santacroce',            // 03
  'precarpazia',           // 04
  'podlachia',             // 05
  'lublino',               // 06
  'lubusz',                // 07
  'grande-polonia',        // 08
  'lodz',                  // 09
  'masovia',               // 10
  'cuiavia-pomerania',     // 11
  'pomerania',             // 12
  'varmia-masuria',        // 13
  'pomerania-occidentale', // 14
  'opole',                 // 15
  'slesia',                // 16
];

const CATEGORY_LABELS: Record<CategoryType, { label: string; code: string }> = {
  storico: { label: 'Storico', code: 'S' },
  artistico: { label: 'Artistico', code: 'A' },
  religioso: { label: 'Religioso', code: 'R' },
  ambientale: { label: 'Ambientale', code: 'N' },
};

const PLACE_TYPE_LABELS: Record<PlaceType, string> = {
  monumento: 'Monumento',
  castello: 'Castello / Palazzo',
  chiesa: 'Chiesa',
  santuario: 'Santuario / Monastero',
  museo: 'Museo',
  'parco-nazionale': 'Parco Nazionale',
  'parco-paesaggistico': 'Parco Paesaggistico',
  natura: 'Sito Naturale',
  quartiere: 'Quartiere Storico',
  piazza: 'Piazza Storica',
  'sito-storico': 'Sito Storico / Memoriale',
};

function esc(value: unknown): string {
  const s = value == null ? '' : String(value);
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function capFirst(value: string): string {
  if (!value) return '';
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function renderStars(stars: StarRating): string {
  if (stars === 2) {
    return `<span class="stars stars-2" title="Da non perdere" aria-label="Due stelle: da non perdere">★★</span>`;
  }
  if (stars === 1) {
    return `<span class="stars stars-1" title="Consigliato" aria-label="Una stella: consigliato">★</span>`;
  }
  return '';
}

function renderCategories(categories: CategoryType[]): string {
  return categories
    .map((cat) => {
      const meta = CATEGORY_LABELS[cat];
      return `<span class="cat-badge cat-${esc(cat)}">${esc(meta.label)} (${esc(meta.code)})</span>`;
    })
    .join('');
}

function getVoivodeshipIntroParagraphs(v: Voivodeship): string[] {
  const parts: string[] = [v.summary];
  let count = v.summary.split(/\s+/).filter(Boolean).length;
  for (const para of v.geographyAndHistory) {
    if (count >= 80) break;
    parts.push(para);
    count += para.split(/\s+/).filter(Boolean).length;
  }
  return parts;
}

interface ZoneBucket {
  title: string;
  subtitle?: string;
  description?: string;
  places: Place[];
  crossRefs: { place: Place; primaryCity?: City; primaryVoiv?: Voivodeship }[];
}

function buildCityZones(
  city: City,
  placeById: Record<string, Place>,
  cityById: Record<string, City>,
  voivById: Record<string, Voivodeship>,
  placesByCity: Record<string, Place[]>
): ZoneBucket[] {
  const seen = new Set<string>();
  const buckets: ZoneBucket[] = [];

  for (const z of city.zones) {
    const zPlaces: Place[] = [];
    const crossRefs: { place: Place; primaryCity?: City; primaryVoiv?: Voivodeship }[] = [];
    for (const pid of z.placeIds) {
      const p = placeById[pid];
      if (!p) continue;
      if (p.cityId === city.id) {
        if (!seen.has(p.id)) {
          seen.add(p.id);
          zPlaces.push(p);
        }
      } else {
        crossRefs.push({
          place: p,
          primaryCity: cityById[p.cityId],
          primaryVoiv: voivById[cityById[p.cityId]?.voivodeshipId || p.voivodeshipId],
        });
      }
    }
    if (zPlaces.length > 0 || crossRefs.length > 0) {
      buckets.push({
        title: z.title,
        subtitle: z.subtitle,
        description: z.description,
        places: zPlaces,
        crossRefs,
      });
    }
  }

  const extraByZone = new Map<string, Place[]>();
  for (const p of placesByCity[city.id] || []) {
    if (seen.has(p.id)) continue;
    seen.add(p.id);
    const list = extraByZone.get(p.zone) || [];
    list.push(p);
    extraByZone.set(p.zone, list);
  }

  for (const [zoneTitle, zPlaces] of extraByZone.entries()) {
    buckets.push({
      title: zoneTitle,
      description: `Monumenti, musei, chiese e luoghi di interesse nella zona «${zoneTitle}».`,
      places: zPlaces,
      crossRefs: [],
    });
  }

  return buckets;
}

function renderPlaceCard(place: Place, indexInCity: number): string {
  const isMain = place.stars >= 1;
  const highlights =
    place.highlights && place.highlights.length > 0
      ? `
        <div class="place-highlights">
          <h4>Elementi principali da osservare</h4>
          <ul>
            ${place.highlights
              .map(
                (h) =>
                  `<li><strong>${esc(h.title)}:</strong> ${esc(h.detail)}</li>`
              )
              .join('')}
          </ul>
        </div>`
      : '';

  const galleryNotes =
    place.galleryNotes && place.galleryNotes.length > 0
      ? `
        <div class="place-highlights">
          <h4>Dettagli artistici e ambientali</h4>
          <ul>
            ${place.galleryNotes
              .map(
                (n) =>
                  `<li><strong>${esc(n.title)}:</strong> ${esc(n.detail)}</li>`
              )
              .join('')}
          </ul>
        </div>`
      : '';

  const curiosities =
    place.curiosities && place.curiosities.length > 0
      ? `
        <div class="place-curiosities">
          <h4>Curiosità</h4>
          <ul>
            ${place.curiosities.map((c) => `<li>${esc(c)}</li>`).join('')}
          </ul>
        </div>`
      : '';

  const verificationBlock = place.verificationNote
    ? `<div class="verify-box"><strong>Nota di verifica:</strong> ${esc(place.verificationNote)}</div>`
    : '';

  const unescoInfoBlock = place.unesco
    ? `<div class="unesco-detail"><strong>Patrimonio Mondiale UNESCO (${esc(place.unesco.year)}):</strong> ${esc(place.unesco.officialName)} · ${esc(place.unesco.criterion)}${place.unesco.transnational ? ` · ${esc(place.unesco.transnational)}` : ''}</div>`
    : '';

  const officialSiteLine = place.practical.officialSite
    ? `<p><strong>Sito ufficiale di riferimento:</strong> <span class="mono-url">${esc(place.practical.officialSite)}</span> (verificare sempre orari e tariffe aggiornati sul sito ufficiale)</p>`
    : `<p><strong>Aggiornamenti:</strong> verificare orari, chiusure stagionali e tariffe sul sito ufficiale prima della visita.</p>`;

  const practicalBoxes = `
    <div class="practical-grid ${isMain ? 'practical-grid-main' : 'practical-grid-compact'}">
      <div class="info-box box-arrive">
        <h4>Come arrivare</h4>
        <p><strong>Accesso e posizione:</strong> ${esc(place.practical.locationAndAccess)}</p>
        <p><strong>Trasporti pubblici:</strong> ${esc(place.practical.publicTransport)}</p>
        <p><strong>Tempo consigliato:</strong> ${esc(place.practical.recommendedTime)}</p>
      </div>
      <div class="info-box box-tips">
        <h4>Consigli pratici</h4>
        ${place.practical.practicalSummary ? `<p>${esc(place.practical.practicalSummary)}</p>` : ''}
        <p><strong>Orari:</strong> ${esc(place.practical.openingHoursNote)}</p>
        <p><strong>Biglietti:</strong> ${esc(place.practical.ticketsNote)}</p>
        <p><strong>Accessibilità:</strong> ${esc(place.practical.accessibility)}</p>
        <p><strong>Suggerimenti:</strong> ${esc(place.practical.tips)}</p>
        ${place.practical.limitations ? `<p><strong>Avvertenze:</strong> ${esc(place.practical.limitations)}</p>` : ''}
        ${officialSiteLine}
      </div>
    </div>`;

  return `
    <article class="place-card ${place.stars === 2 ? 'place-two-stars' : place.stars === 1 ? 'place-one-star' : 'place-zero-star'}" id="place-${esc(place.id)}">
      <header class="place-header">
        <div class="place-title-row">
          <span class="place-num">${indexInCity}.</span>
          <h4 class="place-title">
            <strong>${esc(place.nameIt)}</strong>
            <span class="place-pl"> — <em>${esc(place.namePl)}</em></span>
          </h4>
          <span class="place-badges">
            ${renderStars(place.stars)}
            ${place.unesco ? `<span class="unesco-badge" title="Patrimonio Mondiale UNESCO">UNESCO</span>` : ''}
            ${place.verificationNote ? `<span class="verify-badge">da verificare</span>` : ''}
          </span>
        </div>
        <div class="place-meta-row">
          <span class="place-type">${esc(PLACE_TYPE_LABELS[place.type])}</span>
          <span class="sep">·</span>
          <span class="place-zone-tag">Zona: ${esc(place.zone)}</span>
          <span class="sep">·</span>
          <span class="place-cats">${renderCategories(place.categories)}</span>
        </div>
      </header>

      ${unescoInfoBlock}
      ${verificationBlock}

      <div class="place-body">
        <p><strong>Presentazione.</strong> ${esc(place.description.presentation)}</p>
        <p><strong>Contesto storico.</strong> ${esc(place.description.historicalContext)}</p>
        <p><strong>Arte, architettura e ambiente.</strong> ${esc(place.description.artAndArchitecture)}</p>
        <p><strong>Esperienza di visita.</strong> ${esc(place.description.visitExperience)}</p>
        ${highlights}
        ${galleryNotes}
        ${curiosities}
      </div>

      ${practicalBoxes}
    </article>`;
}

function renderCoverArtworkSvg(country: CountryDescriptor): string {
  if (country.id === 'germania') {
    return `
  <svg class="cover-art" viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrazione geometrica ispirata all'architettura tedesca e ai colori nazionali">
    <rect width="640" height="360" fill="#FAF7F2"/>
    <rect x="0" y="0" width="640" height="118" fill="#1C1917"/>
    <rect x="36" y="24" width="170" height="72" fill="#2C2722"/>
    <rect x="224" y="24" width="192" height="72" fill="#1E3A5F"/>
    <circle cx="320" cy="60" r="24" fill="#D99B26"/>
    <rect x="434" y="24" width="170" height="72" fill="#2C2722"/>
    <rect x="0" y="118" width="640" height="118" fill="#8B1E2B"/>
    <rect x="36" y="138" width="150" height="78" fill="#6F1420"/>
    <rect x="206" y="138" width="228" height="78" fill="#9E1B2B"/>
    <rect x="454" y="138" width="150" height="78" fill="#6F1420"/>
    <!-- Profilo stilizzato della Porta di Brandeburgo / graticcio Bauhaus -->
    <rect x="242" y="150" width="12" height="66" fill="#FAF7F2" opacity="0.92"/>
    <rect x="272" y="150" width="12" height="66" fill="#FAF7F2" opacity="0.92"/>
    <rect x="302" y="150" width="12" height="66" fill="#FAF7F2" opacity="0.92"/>
    <rect x="332" y="150" width="12" height="66" fill="#FAF7F2" opacity="0.92"/>
    <rect x="362" y="150" width="12" height="66" fill="#FAF7F2" opacity="0.92"/>
    <rect x="392" y="150" width="12" height="66" fill="#FAF7F2" opacity="0.92"/>
    <rect x="234" y="142" width="178" height="10" fill="#D99B26"/>
    <rect x="0" y="236" width="640" height="124" fill="#D99B26"/>
    <rect x="36" y="256" width="260" height="82" fill="#C2841B"/>
    <rect x="314" y="256" width="144" height="82" fill="#E3AF4D"/>
    <rect x="476" y="256" width="128" height="82" fill="#B57916"/>
    <circle cx="540" cy="297" r="24" fill="#1C1917" opacity="0.9"/>
    <circle cx="540" cy="297" r="10" fill="#FAF7F2"/>
  </svg>`;
  }

  return `
  <svg class="cover-art" viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrazione geometrica a blocchi di colore ispirata alla bandiera polacca">
    <rect width="640" height="360" fill="#FAF7F2"/>
    <rect x="0" y="0" width="640" height="176" fill="#FFFFFF"/>
    <rect x="36" y="28" width="168" height="120" fill="#F4EDE2"/>
    <rect x="220" y="28" width="196" height="120" fill="#1E3A5F"/>
    <circle cx="318" cy="88" r="38" fill="#D99B26"/>
    <rect x="432" y="28" width="172" height="54" fill="#E8DFD1"/>
    <rect x="432" y="94" width="172" height="54" fill="#D99B26" opacity="0.88"/>
    <polygon points="36,148 92,76 146,148" fill="#8B1E2B" opacity="0.16"/>
    <polygon points="104,148 158,92 204,148" fill="#1E3A5F" opacity="0.18"/>
    <rect x="0" y="176" width="640" height="6" fill="#D99B26"/>
    <rect x="0" y="182" width="640" height="178" fill="#9E1B2B"/>
    <rect x="36" y="206" width="244" height="126" fill="#8B1E2B"/>
    <rect x="296" y="206" width="152" height="126" fill="#B92536"/>
    <rect x="464" y="206" width="140" height="126" fill="#6F1420"/>
    <rect x="92" y="232" width="26" height="100" fill="#FAF7F2" opacity="0.92"/>
    <polygon points="88,232 105,208 122,232" fill="#D99B26"/>
    <rect x="132" y="250" width="96" height="82" fill="#FAF7F2" opacity="0.18"/>
    <path d="M326,332 L326,262 A46,46 0 0,1 418,262 L418,332 Z" fill="#FAF7F2" opacity="0.92"/>
    <circle cx="534" cy="269" r="32" fill="#D99B26" opacity="0.9"/>
    <circle cx="534" cy="269" r="14" fill="#FAF7F2"/>
  </svg>`;
}

function renderVoivodeshipMapSvg(
  country: CountryDescriptor,
  mapData: CountryMapData,
  orderedVoivs: { num: string; v: Voivodeship }[]
): string {
  const regionsSvg = orderedVoivs
    .map(({ num, v }) => {
      const geo = mapData.regionPaths[v.id];
      if (!geo) return '';
      const labelPos = mapData.regionLabelPositions[v.id] || { x: geo.labelX, y: geo.labelY };
      const isHighlight = Number(num) % 2 === 1;
      const fill = isHighlight ? '#F3ECE1' : '#E7DEC9';
      return `
        <g>
          <path d="${esc(geo.path)}" fill="${fill}" stroke="#1E3A5F" stroke-width="1.6" stroke-linejoin="round"/>
          <circle cx="${labelPos.x}" cy="${labelPos.y - 4}" r="11.5" fill="#8B1E2B"/>
          <text x="${labelPos.x}" y="${labelPos.y}" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#FFFFFF">${esc(num)}</text>
          <text x="${labelPos.x}" y="${labelPos.y + 17}" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#1C1917">${esc(v.nameIt)}</text>
        </g>`;
    })
    .join('\n');

  return `
  <svg class="poland-map-svg" viewBox="${esc(mapData.viewBox)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mappa semplificata dei ${orderedVoivs.length} ${esc(country.regionUnitPlural)} di ${esc(country.nameIt)}">
    <rect x="0" y="0" width="800" height="760" fill="#FAFAF7" stroke="#D8D0C3" stroke-width="2"/>
    ${regionsSvg}
    <g transform="translate(24, 24)">
      <rect x="0" y="0" width="236" height="44" fill="#FFFFFF" stroke="#D8D0C3" stroke-width="1"/>
      <text x="12" y="18" font-family="sans-serif" font-size="11" font-weight="700" fill="#1E3A5F">MIVOKA — I ${orderedVoivs.length} ${esc(country.regionUnitPlural.toUpperCase())}</text>
      <text x="12" y="34" font-family="sans-serif" font-size="10" fill="#5C554E">Numerazione 01–${orderedVoivs.length} come nell’Indice</text>
    </g>
  </svg>`;
}

export function renderPrintableGuideHtml(country: CountryDescriptor, pack: GuidePack): string {
  const voivById: Record<string, Voivodeship> = Object.fromEntries(
    pack.voivodeships.map((v) => [v.id, v])
  );
  const cityById: Record<string, City> = Object.fromEntries(
    pack.cities.map((c) => [c.id, c])
  );
  const placeById: Record<string, Place> = Object.fromEntries(
    pack.places.map((p) => [p.id, p])
  );
  const placesByCity: Record<string, Place[]> = {};
  for (const p of pack.places) {
    (placesByCity[p.cityId] ||= []).push(p);
  }

  const regionOrder =
    country.id === 'polonia'
      ? [
          ...POLAND_VOIVODESHIP_ORDER.filter((id) => Boolean(voivById[id])),
          ...pack.voivodeships
            .map((v) => v.id)
            .filter((id) => !POLAND_VOIVODESHIP_ORDER.includes(id)),
        ]
      : pack.voivodeships.map((v) => v.id);

  const orderedVoivs: { num: string; v: Voivodeship }[] = regionOrder.map((id, idx) => {
    const v = voivById[id];
    if (!v) {
      throw new Error(`Region not found: ${id}`);
    }
    return { num: String(idx + 1).padStart(2, '0'), v };
  });

  const allCitiesSet = new Set(pack.cities.map((c) => c.id));
  const includedCityIds = new Set<string>();
  const includedPlaceIds = new Set<string>();

  const voivSectionsData = orderedVoivs.map(({ num, v }) => {
    const citiesInVoiv = pack.cities.filter((c) => c.voivodeshipId === v.id);
    const cityBlocks = citiesInVoiv.map((city) => {
      includedCityIds.add(city.id);
      const zones = buildCityZones(city, placeById, cityById, voivById, placesByCity);
      let cityPlaceCounter = 0;
      const zoneBlocks = zones.map((zb) => {
        const renderedPlaces = zb.places.map((p) => {
          includedPlaceIds.add(p.id);
          cityPlaceCounter += 1;
          return renderPlaceCard(p, cityPlaceCounter);
        });
        return {
          ...zb,
          renderedPlaces,
        };
      });
      return {
        city,
        placeCount: cityPlaceCounter,
        zoneBlocks,
      };
    });

    const totalPlacesInVoiv = cityBlocks.reduce((acc, cb) => acc + cb.placeCount, 0);
    return { num, v, cityBlocks, totalPlacesInVoiv };
  });

  if (includedCityIds.size !== allCitiesSet.size) {
    throw new Error(`City count mismatch: ${includedCityIds.size} vs ${allCitiesSet.size}`);
  }
  if (includedPlaceIds.size !== pack.places.length) {
    throw new Error(`Place count mismatch: ${includedPlaceIds.size} vs ${pack.places.length}`);
  }

  const alphabeticalPlaces = [...pack.places].sort((a, b) =>
    a.nameIt.localeCompare(b.nameIt, 'it', { sensitivity: 'base' })
  );

  const isGermany = country.id === 'germania';
  const historyEssay = isGermany
    ? pack.culturalEssays[0]
    : pack.culturalEssays.find((e) => e.id === 'storia-dinastie-polonia') || pack.culturalEssays[0];
  const modernEssay = isGermany
    ? pack.culturalEssays[1]
    : pack.culturalEssays.find((e) => e.id === 'seconda-guerra-solidarnosc') || pack.culturalEssays[1];

  const currencySec =
    pack.practicalSections.find((s) => s.id.includes('valuta') || s.id.includes('euro')) ||
    pack.practicalSections[0];
  const langSec =
    pack.practicalSections.find((s) => s.id.includes('lingua')) ||
    pack.practicalSections.find((s) => Boolean(s.table));
  const trainSec = pack.practicalSections.find((s) => s.id.includes('treni') || s.id.includes('ferroviari'));
  const roadSec = pack.practicalSections.find(
    (s) => s.id.includes('autobus') || s.id.includes('mobilita') || s.id.includes('auto')
  );
  const rulesSec = pack.practicalSections.find((s) => s.id.includes('emergenz'));

  const unitLabelUpper = country.regionUnitSingular.toUpperCase();
  const unitLabelCap = capFirst(country.regionUnitSingular);
  const unitPluralCap = capFirst(country.regionUnitPlural);

  const voivHtml = voivSectionsData
    .map(({ num, v, cityBlocks, totalPlacesInVoiv }) => {
      const introParagraphs = getVoivodeshipIntroParagraphs(v);
      const citiesHtml = cityBlocks
        .map(({ city, placeCount, zoneBlocks }) => {
          const isMajor = Boolean(city.isMajorHub);
          const zonesHtml = zoneBlocks
            .map((zb) => {
              const crossRefsHtml =
                zb.crossRefs.length > 0
                  ? `<div class="cross-ref-box">
                      ${zb.crossRefs
                        .map(
                          (cr) =>
                            `<p><strong>Rimando territoriale:</strong> <em>${esc(cr.place.nameIt)}</em> (${esc(cr.place.namePl)}) — scheda completa nella sezione di <a href="#place-${esc(cr.place.id)}">${esc(cr.primaryCity?.nameIt || '')}</a> (${esc(cr.primaryVoiv?.nameIt || '')}).</p>`
                        )
                        .join('')}
                    </div>`
                  : '';

              return `
                <div class="zone-block">
                  <div class="zone-heading">
                    <h3>${esc(zb.title)}</h3>
                    ${zb.subtitle ? `<p class="zone-subtitle">${esc(zb.subtitle)}</p>` : ''}
                    ${zb.description ? `<p class="zone-desc">${esc(zb.description)}</p>` : ''}
                  </div>
                  ${zb.renderedPlaces.join('\n')}
                  ${crossRefsHtml}
                </div>`;
            })
            .join('\n');

          return `
            <section class="city-section ${isMajor ? 'major-city-break' : 'city-break-soft'}" id="city-${esc(city.id)}">
              <header class="city-header">
                <div class="city-header-top">
                  <h2 class="city-title">${esc(city.nameIt)}</h2>
                  <span class="city-name-pl"><em>${esc(city.namePl)}</em></span>
                </div>
                <div class="city-meta">
                  <span>${esc(unitLabelCap)}: ${esc(v.nameIt)} (${esc(num)})</span>
                  <span class="sep">·</span>
                  <span>Durata consigliata: ${esc(city.recommendedDuration)}</span>
                  <span class="sep">·</span>
                  <span>Luoghi schedati: ${placeCount}</span>
                </div>
                <p class="city-overview">${esc(city.overview)}</p>
                <p class="city-geography"><strong>Geografia e contesto:</strong> ${esc(city.geography)}</p>
                ${city.historyIntro.length > 0 ? `<div class="city-history">${city.historyIntro.map((p, idx) => `<p>${idx === 0 ? '<strong>Profilo storico:</strong> ' : ''}${esc(p)}</p>`).join('')}</div>` : ''}
                ${city.distinctiveTraits.length > 0 ? `<ul class="city-traits">${city.distinctiveTraits.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
              </header>
              ${city.practicalCity ? `
              <div class="city-practical-box">
                <div class="city-practical-title">Informazioni pratiche sulla città — ${esc(city.nameIt)}</div>
                <div class="city-practical-grid">
                  <div class="city-practical-item"><strong>Come arrivare:</strong> ${esc(city.practicalCity.gettingThere)}</div>
                  <div class="city-practical-item"><strong>Trasporti urbani:</strong> ${esc(city.practicalCity.localTransport)}</div>
                  <div class="city-practical-item"><strong>Quartieri:</strong> ${esc(city.practicalCity.neighborhoods)}</div>
                  <div class="city-practical-item"><strong>Gastronomia locale:</strong> ${esc(city.practicalCity.gastronomy)}</div>
                  <div class="city-practical-item city-practical-wide"><strong>Biglietti e consigli:</strong> ${esc(city.practicalCity.cityCardOrTips)}</div>
                </div>
              </div>` : ''}
              ${zonesHtml}
            </section>`;
        })
        .join('\n');

      return `
        <section class="voiv-section" id="voiv-${esc(num)}" data-voiv-title="${esc(num)} · ${esc(v.nameIt)} (${esc(v.namePl)})">
          <div class="voiv-banner">
            <div class="voiv-banner-kicker">${esc(unitLabelUpper)} ${esc(num)} DI ${orderedVoivs.length} · ${esc(v.namePl.toUpperCase())}</div>
            <h1 class="voiv-banner-title">${esc(v.nameIt)} <span class="voiv-banner-pl">— <em>${esc(v.namePl)}</em></span></h1>
            <div class="voiv-banner-meta">
              <span><strong>Capoluogo:</strong> ${esc(v.capital)}</span>
              <span>·</span>
              <span><strong>Superficie:</strong> ${v.areaKm2.toLocaleString('it-IT')} km²</span>
              <span>·</span>
              <span><strong>Località:</strong> ${cityBlocks.length}</span>
              <span>·</span>
              <span><strong>Luoghi:</strong> ${totalPlacesInVoiv}</span>
            </div>
          </div>

          <div class="voiv-intro">
            ${introParagraphs.map((p) => `<p>${esc(p)}</p>`).join('\n')}
          </div>

          ${citiesHtml}
        </section>`;
    })
    .join('\n');

  const generalIndexRowsHtml = voivSectionsData
    .map(
      ({ num, v, cityBlocks, totalPlacesInVoiv }) => `
      <tr>
        <td class="idx-num">${esc(num)}</td>
        <td class="idx-name">
          <a href="#voiv-${esc(num)}"><strong>${esc(v.nameIt)}</strong> — <em>${esc(v.namePl)}</em></a>
          <div class="idx-sub">Capoluogo: ${esc(v.capital)} · ${cityBlocks.length} località, ${totalPlacesInVoiv} luoghi</div>
        </td>
        <td class="idx-page"><a href="#voiv-${esc(num)}" class="page-ref" data-target="voiv-${esc(num)}">—</a></td>
      </tr>`
    )
    .join('\n');

  const analyticalIndexHtml = alphabeticalPlaces
    .map((p) => {
      const c = cityById[p.cityId];
      return `
        <li class="analitico-item">
          <a href="#place-${esc(p.id)}" class="analitico-link">
            <span class="analitico-name"><strong>${esc(p.nameIt)}</strong>${p.stars > 0 ? ` ${renderStars(p.stars)}` : ''}${p.unesco ? ' <span class="mini-unesco">UNESCO</span>' : ''}</span>
            <span class="analitico-city">${esc(c?.nameIt || '')}</span>
            <span class="analitico-dots" aria-hidden="true"></span>
            <span class="analitico-page page-ref" data-target="place-${esc(p.id)}">—</span>
          </a>
        </li>`;
    })
    .join('\n');

  const unescoListHtml = pack.unescoSites
    .map(
      (u, idx) => `
      <li class="unesco-site-item">
        <div class="unesco-site-head">
          <span class="unesco-site-num">${idx + 1}.</span>
          <strong>${esc(u.officialNameIt)}</strong>
          <span class="unesco-year">(${esc(u.year)} · ${esc(u.kind)})</span>
        </div>
        <div class="unesco-site-en"><em>${esc(u.officialNameEn)}</em></div>
        <p>${esc(u.description)} ${esc(u.reason)}</p>
        ${u.transnational ? `<p class="unesco-trans"><strong>Nota:</strong> ${esc(u.transnational)}</p>` : ''}
      </li>`
    )
    .join('\n');

  const html = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mivoka — ${esc(country.nameIt)} · Guida da stampare</title>
  <meta name="description" content="Edizione stampabile A4 completa della guida turistica Mivoka su ${esc(country.nameIt)} in lingua italiana." />
  <style>
    :root {
      --bg-screen: #E9E4DA;
      --paper-bg: #FFFFFF;
      --surface-soft: #FAF7F2;
      --surface-box: #F4F0E8;
      --ink: #1C1917;
      --ink-muted: #575049;
      --crimson: #8B1E2B;
      --crimson-bright: #B02132;
      --navy: #1E3A5F;
      --gold: #C2841B;
      --border: #D8D0C3;
      --border-strong: #9D9386;
      --serif: Georgia, "Times New Roman", Times, serif;
      --sans: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }

    @media (prefers-color-scheme: dark) {
      :root {
        --bg-screen: #141210;
        --paper-bg: #1D1A17;
        --surface-soft: #26221E;
        --surface-box: #2C2722;
        --ink: #F2ECE4;
        --ink-muted: #C2B8AB;
        --crimson: #E06A77;
        --crimson-bright: #E57A86;
        --navy: #8FB4E0;
        --gold: #E3AF4D;
        --border: #3E3730;
        --border-strong: #6A6055;
      }
    }

    * {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      margin: 0;
      background: var(--bg-screen);
      color: var(--ink);
      font-family: var(--serif);
      font-size: 11pt;
      line-height: 1.54;
      -webkit-font-smoothing: antialiased;
    }

    a {
      color: inherit;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }

    /* Barra di controllo a schermo (nascosta in stampa) */
    .screen-toolbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: #1C1917;
      color: #FAF7F2;
      border-bottom: 3px solid #8B1E2B;
      padding: 10px 18px;
      font-family: var(--sans);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22);
    }

    .toolbar-inner {
      max-width: 1120px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px 16px;
    }

    .toolbar-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .toolbar-title {
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 0.01em;
    }

    .toolbar-nav {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      font-size: 12px;
    }

    .toolbar-nav a,
    .toolbar-nav select {
      background: #2C2722;
      color: #F5EFE6;
      border: 1px solid #4A423A;
      border-radius: 3px;
      padding: 5px 8px;
      font-size: 12px;
      font-family: var(--sans);
    }

    .toolbar-nav a:hover {
      background: #3D352E;
      text-decoration: none;
    }

    .toolbar-print-group {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .print-hint {
      font-size: 12px;
      color: #E7DFD3;
    }

    .btn-pdf {
      background: #8B1E2B;
      color: #FFFFFF;
      border: 1px solid #B02132;
      border-radius: 4px;
      padding: 8px 15px;
      font-family: var(--sans);
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }

    .btn-pdf:hover {
      background: #A42333;
    }

    /* Contenitore foglio A4 su desktop */
    .guide-sheet {
      width: 100%;
      max-width: 210mm;
      margin: 20px auto 40px auto;
      background: var(--paper-bg);
      padding: 20mm;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.14);
      border: 1px solid var(--border);
    }

    @media (max-width: 840px) {
      .guide-sheet {
        margin: 0;
        padding: 18px 16px 36px 16px;
        border: none;
        box-shadow: none;
      }
    }

    /* Tipografia e titoli */
    h1, h2, h3, h4 {
      font-family: var(--sans);
      color: var(--navy);
      margin-top: 0;
      break-after: avoid;
      page-break-after: avoid;
    }

    p {
      margin: 0 0 8pt 0;
      text-align: left;
    }

    .section-block {
      margin-bottom: 24pt;
    }

    .page-section-break {
      break-before: page;
      page-break-before: always;
      padding-top: 4pt;
    }

    .section-kicker {
      font-family: var(--sans);
      font-size: 8.5pt;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--crimson);
      margin-bottom: 4pt;
    }

    .section-h1 {
      font-size: 21pt;
      line-height: 1.18;
      color: var(--navy);
      border-bottom: 2px solid var(--crimson);
      padding-bottom: 6pt;
      margin-bottom: 12pt;
    }

    /* 1. Copertina */
    .cover-page {
      min-height: 246mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border: 1.5px solid var(--border);
      padding: 12mm;
      background: var(--paper-bg);
    }

    @media (max-width: 840px) {
      .cover-page {
        min-height: auto;
        padding: 18px;
        gap: 20px;
      }
    }

    .cover-top-strip {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid var(--crimson);
      padding-bottom: 8pt;
      font-family: var(--sans);
      font-size: 9pt;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--navy);
    }

    .cover-center {
      margin: 14pt 0;
    }

    .cover-title {
      font-family: var(--serif);
      font-size: 34pt;
      line-height: 1.08;
      color: var(--ink);
      margin: 0 0 6pt 0;
      font-weight: 700;
    }

    .cover-subtitle {
      font-family: var(--sans);
      font-size: 16pt;
      font-weight: 600;
      color: var(--crimson);
      letter-spacing: 0.04em;
      margin: 0 0 18pt 0;
    }

    .cover-art {
      width: 100%;
      height: auto;
      display: block;
      border: 1px solid var(--border);
    }

    .cover-summary {
      font-size: 10.5pt;
      color: var(--ink-muted);
      margin-top: 14pt;
      line-height: 1.55;
    }

    .cover-footer {
      border-top: 1px solid var(--border);
      padding-top: 8pt;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 6pt;
      font-family: var(--sans);
      font-size: 8.5pt;
      color: var(--ink-muted);
    }

    /* 2. Come usare questa guida */
    .legend-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10pt;
      margin: 12pt 0;
    }

    @media (max-width: 640px) {
      .legend-grid {
        grid-template-columns: 1fr;
      }
    }

    .legend-card {
      background: var(--surface-soft);
      border: 1px solid var(--border);
      padding: 10pt;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .legend-card h3 {
      font-size: 10.5pt;
      margin-bottom: 6pt;
      color: var(--navy);
      border-bottom: 1px solid var(--border);
      padding-bottom: 3pt;
    }

    .legend-list {
      margin: 0;
      padding-left: 14pt;
      font-size: 9.5pt;
    }

    .legend-list li {
      margin-bottom: 4pt;
    }

    .notice-box {
      background: var(--surface-box);
      border-left: 4px solid var(--crimson);
      padding: 10pt 12pt;
      margin-top: 10pt;
      font-size: 9.8pt;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    /* 3. Indice generale */
    .index-table {
      width: 100%;
      border-collapse: collapse;
      font-family: var(--sans);
      font-size: 9.5pt;
      margin-top: 8pt;
    }

    .index-table th,
    .index-table td {
      border-bottom: 1px solid var(--border);
      padding: 5.5pt 6pt;
      text-align: left;
      vertical-align: top;
    }

    .index-table th {
      font-size: 8.5pt;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--ink-muted);
      border-bottom: 2px solid var(--navy);
    }

    .idx-num {
      width: 34pt;
      font-weight: 700;
      color: var(--crimson);
    }

    .idx-sub {
      font-size: 8.3pt;
      color: var(--ink-muted);
      margin-top: 1.5pt;
    }

    .idx-page {
      width: 52pt;
      text-align: right !important;
      font-weight: 700;
      color: var(--navy);
      font-variant-numeric: tabular-nums;
    }

    .index-note {
      font-family: var(--sans);
      font-size: 8.5pt;
      color: var(--ink-muted);
      margin-top: 8pt;
    }

    /* 4. Introduzione alla Polonia */
    .intro-sub {
      font-size: 12pt;
      color: var(--crimson);
      margin: 12pt 0 5pt 0;
      border-bottom: 1px solid var(--border);
      padding-bottom: 2pt;
    }

    .phrase-table {
      width: 100%;
      border-collapse: collapse;
      font-family: var(--sans);
      font-size: 8.8pt;
      margin: 8pt 0 12pt 0;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .phrase-table th,
    .phrase-table td {
      border: 1px solid var(--border);
      padding: 4pt 6pt;
      text-align: left;
    }

    .phrase-table th {
      background: var(--surface-box);
      color: var(--navy);
      font-weight: 700;
    }

    /* 5. Voivodati 01-16 */
    .voiv-section {
      break-before: page;
      page-break-before: always;
      padding-top: 2pt;
    }

    .voiv-banner {
      background: #8B1E2B;
      color: #FFFFFF;
      padding: 12pt 14pt;
      border-left: 6px solid #1E3A5F;
      margin-bottom: 12pt;
      break-inside: avoid;
      page-break-inside: avoid;
      break-after: avoid;
      page-break-after: avoid;
      string-set: voivodato attr(data-voiv-title);
    }

    /* Propaga il nome del voivodato anche dal container */
    .voiv-section {
      string-set: voivodato attr(data-voiv-title);
    }

    .voiv-banner-kicker {
      font-family: var(--sans);
      font-size: 8pt;
      font-weight: 700;
      letter-spacing: 0.12em;
      opacity: 0.92;
      margin-bottom: 3pt;
    }

    .voiv-banner-title {
      color: #FFFFFF;
      font-size: 20pt;
      line-height: 1.15;
      margin: 0 0 5pt 0;
    }

    .voiv-banner-pl {
      font-weight: 400;
      opacity: 0.95;
    }

    .voiv-banner-meta {
      font-family: var(--sans);
      font-size: 8.8pt;
      display: flex;
      flex-wrap: wrap;
      gap: 6pt;
      opacity: 0.95;
    }

    .voiv-intro {
      background: var(--surface-soft);
      border: 1px solid var(--border);
      padding: 10pt 12pt;
      margin-bottom: 14pt;
      font-size: 10.2pt;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .voiv-intro p:last-child {
      margin-bottom: 0;
    }

    /* 6. Città e zone */
    .city-section {
      margin-top: 16pt;
      margin-bottom: 18pt;
    }

    .major-city-break {
      break-before: page;
      page-break-before: always;
    }

    .city-header {
      border-top: 2.5px solid var(--navy);
      border-bottom: 1px solid var(--border);
      background: var(--surface-soft);
      padding: 9pt 11pt;
      margin-bottom: 12pt;
      break-inside: avoid;
      page-break-inside: avoid;
      break-after: avoid;
      page-break-after: avoid;
    }

    .city-header-top {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 8pt;
    }

    .city-title {
      font-size: 16pt;
      color: var(--navy);
      margin: 0;
    }

    .city-name-pl {
      font-family: var(--serif);
      font-size: 12pt;
      color: var(--crimson);
    }

    .city-meta {
      font-family: var(--sans);
      font-size: 8.3pt;
      color: var(--ink-muted);
      margin: 4pt 0 7pt 0;
      display: flex;
      flex-wrap: wrap;
      gap: 4pt;
    }

    .city-overview,
    .city-geography {
      font-size: 9.8pt;
      margin-bottom: 5pt;
    }
    .city-geography:last-child {
      margin-bottom: 0;
    }

    .city-history {
      font-size: 9.3pt;
      color: var(--ink);
      margin-top: 5pt;
    }
    .city-history p {
      margin-bottom: 4pt;
    }
    .city-history p:last-child {
      margin-bottom: 0;
    }

    .city-traits {
      margin: 5pt 0 0 0;
      padding-left: 14pt;
      font-size: 9pt;
      color: var(--ink-muted);
    }
    .city-traits li {
      margin-bottom: 2pt;
    }

    .city-practical-box {
      background: var(--surface-box);
      border: 1px solid var(--border-strong);
      border-left: 3.5px solid var(--navy);
      padding: 8pt 10pt;
      margin-bottom: 12pt;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .city-practical-title {
      font-family: var(--sans);
      font-size: 9pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--navy);
      border-bottom: 1px solid var(--border);
      padding-bottom: 3pt;
      margin-bottom: 5pt;
    }
    .city-practical-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4pt 10pt;
      font-size: 8.8pt;
      line-height: 1.42;
    }
    .city-practical-wide {
      grid-column: 1 / -1;
    }
    @media (max-width: 640px) {
      .city-practical-grid {
        grid-template-columns: 1fr;
      }
    }

    .zone-block {
      margin-bottom: 14pt;
    }

    .zone-heading {
      border-left: 3.5px solid var(--crimson);
      padding-left: 8pt;
      margin: 12pt 0 9pt 0;
      break-inside: avoid;
      page-break-inside: avoid;
      break-after: avoid;
      page-break-after: avoid;
    }

    .zone-heading h3 {
      font-size: 12pt;
      color: var(--navy);
      margin: 0;
    }

    .zone-subtitle {
      font-family: var(--sans);
      font-size: 8.8pt;
      font-weight: 600;
      color: var(--crimson);
      margin: 2pt 0 0 0;
    }

    .zone-desc {
      font-size: 9.3pt;
      color: var(--ink-muted);
      margin: 2pt 0 0 0;
    }

    /* Scheda luogo */
    .place-card {
      border: 1px solid var(--border);
      background: var(--paper-bg);
      padding: 9pt 11pt;
      margin-bottom: 11pt;
    }

    .place-two-stars {
      border-left: 4px solid var(--crimson);
    }

    .place-one-star {
      border-left: 4px solid var(--navy);
    }

    .place-zero-star {
      border-left: 4px solid var(--border-strong);
    }

    .place-header {
      border-bottom: 1px solid var(--border);
      padding-bottom: 5pt;
      margin-bottom: 7pt;
      break-inside: avoid;
      page-break-inside: avoid;
      break-after: avoid;
      page-break-after: avoid;
    }

    .place-title-row {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 5pt;
    }

    .place-num {
      font-family: var(--sans);
      font-size: 9.5pt;
      font-weight: 700;
      color: var(--ink-muted);
    }

    .place-title {
      font-size: 11.5pt;
      color: var(--ink);
      margin: 0;
      flex: 1 1 auto;
    }

    .place-pl {
      font-family: var(--serif);
      font-weight: 400;
      font-size: 10.5pt;
      color: var(--ink-muted);
    }

    .place-badges {
      display: inline-flex;
      align-items: center;
      gap: 4pt;
      flex-wrap: wrap;
      font-family: var(--sans);
    }

    /* Stelle leggibili anche in B/N */
    .stars {
      display: inline-block;
      font-family: var(--sans);
      font-weight: 700;
      font-size: 10pt;
      letter-spacing: 0.04em;
      padding: 1pt 4pt;
      border-radius: 2px;
      border: 1px solid var(--border-strong);
    }

    .stars-2 {
      color: var(--crimson);
      border-color: var(--crimson);
      background: var(--surface-soft);
    }

    .stars-1 {
      color: var(--navy);
      border-color: var(--navy);
      background: var(--surface-soft);
    }

    .stars-0 {
      color: var(--ink-muted);
      font-size: 9pt;
    }

    .unesco-badge {
      font-size: 7.8pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      padding: 1.5pt 5pt;
      border: 1.5px solid var(--navy);
      background: var(--navy);
      color: #FFFFFF;
      border-radius: 2px;
    }

    .verify-badge {
      font-size: 7.5pt;
      font-weight: 700;
      padding: 1pt 4pt;
      border: 1px dashed var(--gold);
      color: var(--ink);
      background: var(--surface-box);
      border-radius: 2px;
    }

    .place-meta-row {
      font-family: var(--sans);
      font-size: 8.2pt;
      color: var(--ink-muted);
      margin-top: 3pt;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4pt;
    }

    .cat-badge {
      display: inline-block;
      border: 1px solid var(--border-strong);
      padding: 0.5pt 4pt;
      margin-right: 3pt;
      border-radius: 2px;
      font-size: 7.6pt;
      color: var(--ink);
    }

    .unesco-detail {
      background: var(--surface-soft);
      border: 1px solid var(--navy);
      padding: 5pt 8pt;
      font-family: var(--sans);
      font-size: 8.5pt;
      margin-bottom: 7pt;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .verify-box {
      background: var(--surface-box);
      border-left: 3px solid var(--gold);
      padding: 5pt 8pt;
      font-family: var(--sans);
      font-size: 8.5pt;
      margin-bottom: 7pt;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .place-body {
      font-size: 10pt;
      line-height: 1.5;
    }

    .place-highlights,
    .place-curiosities {
      margin: 6pt 0;
      padding: 6pt 9pt;
      background: var(--surface-soft);
      border: 1px solid var(--border);
      font-size: 9.2pt;
    }

    .place-highlights h4,
    .place-curiosities h4 {
      font-size: 9pt;
      color: var(--crimson);
      margin-bottom: 4pt;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .place-highlights ul,
    .place-curiosities ul {
      margin: 0;
      padding-left: 14pt;
    }

    .place-highlights li,
    .place-curiosities li {
      margin-bottom: 3pt;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .practical-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8pt;
      margin-top: 8pt;
    }

    @media (max-width: 640px) {
      .practical-grid {
        grid-template-columns: 1fr;
      }
    }

    .info-box {
      border: 1px solid var(--border);
      background: var(--surface-box);
      padding: 7pt 9pt;
      font-family: var(--sans);
      font-size: 8.4pt;
      line-height: 1.42;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .info-box h4 {
      font-size: 8.8pt;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--navy);
      border-bottom: 1px solid var(--border-strong);
      padding-bottom: 2.5pt;
      margin-bottom: 5pt;
    }

    .box-arrive {
      border-top: 2.5px solid var(--navy);
    }

    .box-tips {
      border-top: 2.5px solid var(--crimson);
    }

    .info-box p {
      margin: 0 0 3.5pt 0;
    }

    .info-box p:last-child {
      margin-bottom: 0;
    }

    .mono-url {
      word-break: break-all;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 7.8pt;
    }

    .cross-ref-box {
      background: var(--surface-soft);
      border: 1px dashed var(--border-strong);
      padding: 7pt 9pt;
      font-family: var(--sans);
      font-size: 8.8pt;
      margin-top: 6pt;
    }

    .cross-ref-box p {
      margin: 0;
    }

    /* 7. Indice analitico finale */
    .analitico-list {
      list-style: none;
      margin: 10pt 0 0 0;
      padding: 0;
      column-count: 2;
      column-gap: 16pt;
      font-family: var(--sans);
      font-size: 8.3pt;
    }

    @media (max-width: 680px) {
      .analitico-list {
        column-count: 1;
      }
    }

    .analitico-item {
      break-inside: avoid;
      page-break-inside: avoid;
      margin-bottom: 3pt;
    }

    .analitico-link {
      display: flex;
      align-items: baseline;
      gap: 4pt;
    }

    .analitico-name {
      color: var(--ink);
      min-width: 0;
    }

    .analitico-city {
      color: var(--ink-muted);
      font-size: 7.5pt;
    }

    .analitico-dots {
      flex: 1 0 12pt;
      border-bottom: 1px dotted var(--border-strong);
      min-width: 10pt;
    }

    .analitico-page {
      font-weight: 700;
      color: var(--navy);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .mini-unesco {
      font-size: 6.8pt;
      font-weight: 700;
      padding: 0.5pt 3pt;
      border: 1px solid var(--navy);
      border-radius: 2px;
      color: var(--navy);
    }

    /* 8. Note finali, mappa e UNESCO */
    .poland-map-wrap {
      margin: 10pt 0 14pt 0;
      text-align: center;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .poland-map-svg {
      width: 100%;
      max-width: 145mm;
      height: auto;
      display: inline-block;
    }

    .unesco-final-list {
      margin: 8pt 0 0 0;
      padding-left: 0;
      list-style: none;
      font-size: 9.2pt;
    }

    .unesco-site-item {
      border-bottom: 1px solid var(--border);
      padding: 6pt 0;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .unesco-site-head {
      font-family: var(--sans);
      color: var(--navy);
      font-size: 9.8pt;
    }

    .unesco-site-num {
      color: var(--crimson);
      font-weight: 700;
      margin-right: 4pt;
    }

    .unesco-year {
      color: var(--ink-muted);
      font-weight: 400;
      font-size: 8.8pt;
    }

    .unesco-site-en {
      font-size: 8.6pt;
      color: var(--ink-muted);
      margin-bottom: 3pt;
    }

    .unesco-trans {
      font-size: 8.5pt;
      color: var(--crimson);
      font-family: var(--sans);
    }

    /* REGOLE DI STAMPA A4 */
    @page {
      size: A4 portrait;
      margin: 2cm;
      @top-center {
        content: string(voivodato);
        font-family: sans-serif;
        font-size: 8pt;
        color: #575049;
      }
      @bottom-center {
        content: "Mivoka — ${esc(country.nameIt)} · Pag. " counter(page) " / " counter(pages);
        font-family: sans-serif;
        font-size: 8.5pt;
        color: #575049;
      }
    }

    @page :first {
      @top-center {
        content: normal;
      }
      @bottom-center {
        content: normal;
      }
    }

    @media print {
      :root {
        --bg-screen: #FFFFFF;
        --paper-bg: #FFFFFF;
        --surface-soft: #FAF7F2;
        --surface-box: #F4F0E8;
        --ink: #111111;
        --ink-muted: #44403C;
        --crimson: #8B1E2B;
        --crimson-bright: #8B1E2B;
        --navy: #1E3A5F;
        --gold: #9A670E;
        --border: #CFC7BA;
        --border-strong: #78716C;
      }

      * {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }

      body {
        background: #FFFFFF !important;
        color: #111111 !important;
        font-size: 10pt;
      }

      .no-print,
      .screen-toolbar {
        display: none !important;
      }

      .guide-sheet {
        max-width: none;
        width: 100%;
        margin: 0;
        padding: 0;
        border: none;
        box-shadow: none;
        background: #FFFFFF !important;
      }

      a {
        text-decoration: none !important;
      }

      .cover-page {
        min-height: 252mm;
        border: 1pt solid #CFC7BA;
      }

      /* Supporto target-counter nei motori Paged Media compatibili */
      a.page-ref::after {
        content: "";
      }
    }
  </style>
</head>
<body>
  <header class="screen-toolbar no-print">
    <div class="toolbar-inner">
      <div class="toolbar-brand">
        <a href="/" class="toolbar-title" title="Torna alla guida interattiva Mivoka">← Mivoka</a>
        <span class="toolbar-title">· Guida da stampare (A4)</span>
      </div>

      <nav class="toolbar-nav" aria-label="Navigazione sezioni guida">
        <a href="#copertina">Copertina</a>
        <a href="#come-usare">Legenda</a>
        <a href="#indice-generale">Indice</a>
        <a href="#introduzione">${esc(country.nameIt)}</a>
        <select aria-label="Vai a ${esc(country.regionUnitSingular)}" onchange="if(this.value){location.hash=this.value;}">
          <option value="">${esc(unitLabelCap)} (01–${orderedVoivs.length})…</option>
          ${orderedVoivs
            .map(
              ({ num, v }) =>
                `<option value="#voiv-${esc(num)}">${esc(num)} · ${esc(v.nameIt)}</option>`
            )
            .join('')}
        </select>
        <a href="#indice-analitico">Indice analitico</a>
        <a href="#note-finali">Mappa &amp; UNESCO</a>
      </nav>

      <div class="toolbar-print-group">
        <span class="print-hint">Nella finestra di stampa scegli 'Salva come PDF' e formato A4.</span>
        <button type="button" class="btn-pdf" onclick="window.print()">Salva in PDF</button>
      </div>
    </div>
  </header>

  <main class="guide-sheet">
    <!-- 1. COPERTINA -->
    <section class="cover-page" id="copertina" data-voiv-title="Mivoka — ${esc(country.nameIt)} · Guida di viaggio">
      <div class="cover-top-strip">
        <span>Mivoka · Edizione integrale da stampare</span>
        <span>${esc(country.nameIt)} · ${orderedVoivs.length} ${esc(unitPluralCap)} · ${pack.places.length} Luoghi</span>
      </div>

      <div class="cover-center">
        <h1 class="cover-title">Mivoka — ${esc(country.nameIt)}</h1>
        <p class="cover-subtitle">Guida di viaggio</p>
        ${renderCoverArtworkSvg(country)}
        <p class="cover-summary">
          Edizione completa in formato A4 della guida turistica su ${esc(country.nameIt)} in lingua italiana:
          tutti i ${orderedVoivs.length} ${esc(country.regionUnitPlural)} nell’ordine 01–${orderedVoivs.length}, ${pack.cities.length} città e località, ${pack.places.length} schede complete
          di monumenti, musei, chiese, parchi nazionali e ${pack.unescoSites.length} siti Patrimonio Mondiale UNESCO,
          con indicazioni su come arrivare e consigli pratici per il viaggio.
        </p>
      </div>

      <div class="cover-footer">
        <span>Lingua italiana · Consultazione autonoma offline</span>
        <span>Orari, tariffe e accessibilità vanno sempre verificati sui siti ufficiali</span>
      </div>
    </section>

    <!-- 2. COME USARE QUESTA GUIDA -->
    <section class="section-block page-section-break" id="come-usare" data-voiv-title="Come usare questa guida">
      <div class="section-kicker">Orientamento e simboli</div>
      <h1 class="section-h1">Come usare questa guida</h1>
      <p>
        Questa edizione stampabile raccoglie integralmente i testi, le valutazioni e l’organizzazione territoriale
        della guida Mivoka. Le schede sono ordinate per ${esc(country.regionUnitSingular)} (da 01 a ${orderedVoivs.length}), per città o comprensorio
        e, all’interno di ciascuna città, per zona di visita.
      </p>

      <div class="legend-grid">
        <div class="legend-card">
          <h3>Legenda delle stelle (leggibile anche in B/N)</h3>
          <ul class="legend-list">
            <li><span class="stars stars-2">★★</span> <strong>Da non perdere:</strong> luoghi di rilevanza nazionale o internazionale che caratterizzano l’intero viaggio.</li>
            <li><span class="stars stars-1">★</span> <strong>Consigliato:</strong> tappe di grande interesse storico, artistico, spirituale o naturalistico.</li>
            <li><span class="stars stars-0">Nessuna ★</span> <strong>Interessante se si ha tempo:</strong> voci prive di stelle, utili per approfondimenti locali se ci si trova già in zona.</li>
          </ul>
        </div>

        <div class="legend-card">
          <h3>Legenda delle categorie</h3>
          <ul class="legend-list">
            <li><strong>Storico (S):</strong> centri storici, castelli, fortezze, memoriali e luoghi legati alla storia politica e civile.</li>
            <li><strong>Artistico (A):</strong> musei, architetture notevoli, piazze, scultura, pittura e artigianato d’arte.</li>
            <li><strong>Religioso (R):</strong> cattedrali, santuari, chiese, abbazie, sinagoghe e complessi spirituali.</li>
            <li><strong>Ambientale (N):</strong> parchi nazionali, riserve naturali, montagne, laghi, coste e giardini storici.</li>
          </ul>
        </div>
      </div>

      <div class="legend-grid">
        <div class="legend-card">
          <h3>Badge UNESCO e note di verifica</h3>
          <p style="font-size:9.5pt;margin-bottom:5pt;">
            Il contrassegno <span class="unesco-badge">UNESCO</span> compare esclusivamente accanto ai monumenti e ai siti naturali
            effettivamente iscritti nella Lista del Patrimonio Mondiale UNESCO (con anno di iscrizione e denominazione ufficiale).
          </p>
          <p style="font-size:9.5pt;margin-bottom:0;">
            Il contrassegno <span class="verify-badge">da verificare</span> segnala voci la cui denominazione esatta, apertura museale
            o fruibilità pubblica richiede un controllo diretto prima della visita.
          </p>
        </div>

        <div class="legend-card">
          <h3>Struttura delle schede locali</h3>
          <p style="font-size:9.5pt;margin-bottom:0;">
            Ogni località riporta nome italiano, nome originale ${esc(country.speechLabel)} in <em>corsivo</em> e panoramica del territorio.
            Ciascun luogo comprende descrizione completa, contesto storico, aspetti artistici o ambientali,
            esperienza di visita e due riquadri dedicati a <strong>Come arrivare</strong> e <strong>Consigli pratici</strong>.
          </p>
        </div>
      </div>

      <div class="notice-box">
        <strong>Avvertenza importante:</strong> orari di apertura, giorni di chiusura settimanale, costi dei biglietti,
        modalità di prenotazione, accessibilità e praticabilità stagionale dei sentieri variano nel tempo e vanno
        sempre verificati sul sito ufficiale delle singole istituzioni prima della partenza.
      </div>
    </section>

    <!-- 3. INDICE GENERALE -->
    <section class="section-block page-section-break" id="indice-generale" data-voiv-title="Indice generale">
      <div class="section-kicker">Struttura dell’opera</div>
      <h1 class="section-h1">Indice generale</h1>
      <table class="index-table">
        <thead>
          <tr>
            <th>N.</th>
            <th>Sezione / ${esc(unitLabelCap)}</th>
            <th style="text-align:right;">Pagina</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="idx-num">—</td>
            <td class="idx-name"><a href="#come-usare"><strong>Come usare questa guida</strong> (legenda stelle, categorie, UNESCO)</a></td>
            <td class="idx-page"><a href="#come-usare" class="page-ref" data-target="come-usare">—</a></td>
          </tr>
          <tr>
            <td class="idx-num">—</td>
            <td class="idx-name"><a href="#introduzione"><strong>Introduzione a ${esc(country.nameIt)}</strong> (geografia, storia, lingua, valuta, trasporti)</a></td>
            <td class="idx-page"><a href="#introduzione" class="page-ref" data-target="introduzione">—</a></td>
          </tr>
          ${generalIndexRowsHtml}
          <tr>
            <td class="idx-num">—</td>
            <td class="idx-name"><a href="#indice-analitico"><strong>Indice analitico finale</strong> (${pack.places.length} luoghi in ordine alfabetico)</a></td>
            <td class="idx-page"><a href="#indice-analitico" class="page-ref" data-target="indice-analitico">—</a></td>
          </tr>
          <tr>
            <td class="idx-num">—</td>
            <td class="idx-name"><a href="#note-finali"><strong>Note finali</strong> (mappa dei ${esc(country.regionUnitPlural)}, lista dei ${pack.unescoSites.length} siti UNESCO, avvertenza)</a></td>
            <td class="idx-page"><a href="#note-finali" class="page-ref" data-target="note-finali">—</a></td>
          </tr>
        </tbody>
      </table>
      <p class="index-note">
        Nota di paginazione: i numeri di pagina sono calcolati sul formato A4 (margini 2 cm, scala 100%);
        nel PDF generato seguono la numerazione progressiva a piè di pagina.
      </p>
    </section>

    <!-- 4. INTRODUZIONE -->
    <section class="section-block page-section-break" id="introduzione" data-voiv-title="Introduzione · ${esc(country.nameIt)}">
      <div class="section-kicker">Quadro generale del Paese</div>
      <h1 class="section-h1">Introduzione a ${esc(country.nameIt)}</h1>

      <h2 class="intro-sub">Geografia e paesaggi</h2>
      ${
        isGermany
          ? `<p>
        La Germania si estende per 357.588 km² al centro dell’Europa, dalle isole e coste sabbiose del Mare del Nord e del Mar Baltico fino alle cime delle Alpi Bavaresi lungo il confine austriaco, toccando i 2.962 metri dello Zugspitze. Il territorio si articola in tre grandi fasce naturali: il Bassopiano Tedesco settentrionale punteggiato dai laghi del Meclemburgo e del Brandeburgo, la fascia collinare e boscata dei rilievi medi (Harz, Turingia, Eifel, Taunus e Foresta Nera) e gli altopiani alpini e prealpini meridionali.
      </p>
      <p>
        Grandi assi fluviali come il Reno, l’Elba, il Weser, il Meno e il Danubio hanno modellato per secoli le vie commerciali anseatiche e renane, collegando città libere imperiali, residenze principescamente barocche e distretti vinicoli terrazzati.
      </p>`
          : `<p>
        La Polonia occupa il cuore dell’Europa centro-orientale, estendendosi per 312.696 km² dalle coste sabbiose
        e dalle lagune del Mar Baltico a nord fino alle catene montuose dei Monti Sudeti e dei Carpazi (Monti Tatra
        fino a 2.499 m sul Rysy e Monti Bieszczady) lungo il confine meridionale con Repubblica Ceca, Slovacchia e Ucraina.
        La parte centrale e settentrionale appartiene al grande Bassopiano Sarmatico-Europeo, attraversato da sud a nord
        dai due grandi fiumi nazionali — la Vistola (Wisła) e l’Oder (Odra) — e punteggiato in Pomerania e Varmia-Masuria
        da migliaia di laghi di origine glaciale, vaste foreste miste e zone umide di eccezionale integrità ecologica.
      </p>`
      }

      <h2 class="intro-sub">Storia essenziale</h2>
      ${historyEssay ? historyEssay.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n') : ''}
      ${modernEssay ? modernEssay.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n') : ''}

      <h2 class="intro-sub">${esc(currencySec?.title || `Valuta (${country.currency}) e pagamenti`)}</h2>
      ${currencySec ? `<p><strong>${esc(currencySec.summary)}</strong></p>${currencySec.details.map((d) => `<p>${esc(d)}</p>`).join('\n')}` : ''}

      <h2 class="intro-sub">Lingua ${esc(country.speechLabel)} e frasi utili</h2>
      ${langSec ? `<p>${esc(langSec.summary)}</p>${langSec.details.map((d) => `<p>${esc(d)}</p>`).join('\n')}` : ''}
      ${
        langSec?.table
          ? `<table class="phrase-table">
              <thead>
                <tr><th>Italiano</th><th>${isGermany ? 'Tedesco' : 'Polacco'}</th><th>Pronuncia orientativa</th></tr>
              </thead>
              <tbody>
                ${langSec.table
                  .map(
                    (row) =>
                      `<tr><td>${esc(row.col1)}</td><td><strong>${esc(row.col2)}</strong></td><td>${esc(row.col3 || '')}</td></tr>`
                  )
                  .join('')}
              </tbody>
            </table>`
          : ''
      }

      <h2 class="intro-sub">Come spostarsi in treno, in autobus e in auto</h2>
      ${trainSec ? `<p><strong>In treno.</strong> ${esc(trainSec.summary)}</p>${trainSec.details.map((d) => `<p>${esc(d)}</p>`).join('\n')}` : ''}
      ${roadSec ? `<p><strong>In autobus e mezzi locali.</strong> ${esc(roadSec.summary)}</p>${roadSec.details.map((d) => `<p>${esc(d)}</p>`).join('\n')}` : ''}
      ${
        isGermany
          ? `<p>
        <strong>In auto:</strong> la Germania dispone di una delle reti autostradali (<em>Autobahnen</em>) più estese d’Europa, tuttora priva di pedaggio per le autovetture private. In molte aree urbane centrali (Berlino, Monaco, Colonia, Francoforte, Stoccarda, Dresda e oltre 50 città) vige l’obbligo della vignetta ecologica verde (<em>Umweltplakette</em>). Sui tratti autostradali senza limite fisso resta in vigore la velocità consigliata (<em>Richtgeschwindigkeit</em>) di 130 km/h e un’alta attenzione ai cantieri frequenti.
      </p>`
          : `<p>
        <strong>In auto:</strong> la rete di autostrade (autostrady, es. A1, A2, A4) e superstrade (drogi ekspresowe S)
        collega rapidamente le principali città, mentre le strade secondarie in Masuria, Podlachia e nei Carpazi richiedono
        tempi di percorrenza più pacati. In Polonia i fari anabbaglianti sono obbligatori tutto l’anno anche di giorno e
        il limite alcolemico alla guida è rigoroso (0,2 g/l). Per i pedaggi autostradali sui tratti a pagamento e le zone
        a traffico limitato urbane verificare sempre le regole aggiornate sui portali ufficiali prima del viaggio.
      </p>`
      }
      ${rulesSec ? `<p><strong>Emergenze e consuetudini:</strong> ${rulesSec.details.slice(0, 3).map((d) => esc(d)).join(' ')}</p>` : ''}
    </section>

    <!-- 5 & 6. SEZIONI REGIONALI -->
    ${voivHtml}

    <!-- 7. INDICE ANALITICO FINALE -->
    <section class="section-block page-section-break" id="indice-analitico" data-voiv-title="Indice analitico dei luoghi">
      <div class="section-kicker">Repertorio alfabetico completo</div>
      <h1 class="section-h1">Indice analitico finale (${alphabeticalPlaces.length} luoghi)</h1>
      <p style="font-size:9.5pt;color:var(--ink-muted);margin-bottom:8pt;">
        Tutti i luoghi descritti nella guida in ordine alfabetico, con località di riferimento, valutazione a stelle e numero di pagina A4 indicativo.
      </p>
      <ul class="analitico-list">
        ${analyticalIndexHtml}
      </ul>
    </section>

    <!-- 8. NOTE FINALI -->
    <section class="section-block page-section-break" id="note-finali" data-voiv-title="Note finali · Mappa e siti UNESCO">
      <div class="section-kicker">Appendice cartografica e istituzionale</div>
      <h1 class="section-h1">Note finali</h1>

      <h2 class="intro-sub">Mappa semplificata dei ${orderedVoivs.length} ${esc(country.regionUnitPlural)}</h2>
      <p style="font-size:9.5pt;">
        Distribuzione geografica dei ${orderedVoivs.length} ${esc(country.regionUnitPlural)} di ${esc(country.nameIt)} numerati da 01 a ${orderedVoivs.length} secondo l’ordine delle sezioni della guida.
      </p>
      <div class="poland-map-wrap">
        ${renderVoivodeshipMapSvg(country, pack.mapData, orderedVoivs)}
      </div>

      <h2 class="intro-sub">Lista dei ${pack.unescoSites.length} siti UNESCO in ${esc(country.nameIt)}</h2>
      <p style="font-size:9.5pt;">
        Elenco ufficiale dei siti culturali e naturali iscritti nella Lista del Patrimonio Mondiale UNESCO.
      </p>
      <ul class="unesco-final-list">
        ${unescoListHtml}
      </ul>

      <div class="notice-box" style="margin-top:14pt;">
        <strong>Avvertenza finale di verifica:</strong> prima di intraprendere ogni visita si raccomanda di verificare
        sui siti ufficiali di musei, santuari, castelli, parchi nazionali e compagnie ferroviarie gli orari aggiornati,
        le tariffe d’ingresso, le giornate di chiusura settimanali, l’eventuale obbligo di prenotazione anticipata,
        l’accessibilità per persone con mobilità ridotta e lo stato dei sentieri di montagna.
        I testi della presente edizione stampabile riproducono fedelmente l’archivio editoriale Mivoka senza alcuna connessione
        a servizi o API esterni.
      </div>
    </section>
  </main>

  <script>
    (function () {
      function computeEstimatedPages() {
        var sheet = document.querySelector('.guide-sheet');
        if (!sheet) return;
        var pageHeightPx = 971;
        var pageBreaks = Array.prototype.slice.call(
          document.querySelectorAll('.cover-page, .page-section-break, .voiv-section, .major-city-break')
        );
        var refs = Array.prototype.slice.call(document.querySelectorAll('.page-ref[data-target]'));
        if (!refs.length) return;

        var breakPositions = [];
        var currentPage = 1;
        var lastTop = 0;

        for (var i = 0; i < pageBreaks.length; i++) {
          var el = pageBreaks[i];
          var rect = el.getBoundingClientRect();
          var top = rect.top + window.scrollY;
          if (i === 0) {
            lastTop = top;
            breakPositions.push({ top: top, page: 1 });
            continue;
          }
          var delta = Math.max(0, top - lastTop);
          var spanned = Math.max(1, Math.ceil(delta / pageHeightPx));
          currentPage += spanned;
          lastTop = top;
          breakPositions.push({ top: top, page: currentPage });
        }

        function pageForOffsetTop(absTop) {
          var anchor = breakPositions[0] || { top: 0, page: 1 };
          for (var j = 0; j < breakPositions.length; j++) {
            if (breakPositions[j].top <= absTop + 2) {
              anchor = breakPositions[j];
            } else {
              break;
            }
          }
          var extra = Math.floor(Math.max(0, absTop - anchor.top) / pageHeightPx);
          return anchor.page + extra;
        }

        for (var k = 0; k < refs.length; k++) {
          var refEl = refs[k];
          var targetId = refEl.getAttribute('data-target');
          var target = targetId ? document.getElementById(targetId) : null;
          if (target) {
            var targetTop = target.getBoundingClientRect().top + window.scrollY;
            refEl.textContent = String(pageForOffsetTop(targetTop));
          }
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', computeEstimatedPages);
      } else {
        computeEstimatedPages();
      }
      window.addEventListener('resize', computeEstimatedPages);
      window.addEventListener('beforeprint', computeEstimatedPages);
    })();
  </script>
</body>
</html>
`;

  return html;
}

const isDirectRun =
  typeof process !== 'undefined' &&
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectRun) {
  (async () => {
    const [{ COUNTRY_BY_ID }, { POLAND_GUIDE_PACK }] = await Promise.all([
      import('../src/data/countries'),
      import('../src/data/packs/polonia/index'),
    ]);
    const html = renderPrintableGuideHtml(COUNTRY_BY_ID.polonia, POLAND_GUIDE_PACK);
    const outPath = path.resolve(process.cwd(), 'public', COUNTRY_BY_ID.polonia.printableUrl.replace(/^\//, ''));
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
    console.log(`Generated ${outPath} (${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB)`);
  })();
}

