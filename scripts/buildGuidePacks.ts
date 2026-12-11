import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { COUNTRIES } from '../src/data/countries';
import { POLAND_GUIDE_PACK } from '../src/data/packs/polonia/index';
import { GERMANY_GUIDE_PACK } from '../src/data/packs/germania/index';
import { renderPrintableGuideHtml } from './generatePrintableGuide';
import type { CountryDescriptor, CountryId, GuidePack, RemoteGuideMeta } from '../src/types/guide';

const ROOT = process.cwd();
const GUIDES_DIR = path.resolve(ROOT, 'public/guides');

const BOUNDING_BOX: Record<CountryId, { minLat: number; maxLat: number; minLon: number; maxLon: number }> = {
  polonia: { minLat: 48.9, maxLat: 55.0, minLon: 14.0, maxLon: 24.3 },
  germania: { minLat: 47.2, maxLat: 55.2, minLon: 5.8, maxLon: 15.2 },
};

function validateGuidePack(country: CountryDescriptor, pack: GuidePack): string[] {
  const errors: string[] = [];
  const bbox = BOUNDING_BOX[country.id];

  const voivIds = new Set(pack.voivodeships.map((v) => v.id));
  const cityIds = new Set(pack.cities.map((c) => c.id));
  const placeIds = new Set(pack.places.map((p) => p.id));
  const unescoIds = new Set(pack.unescoSites.map((u) => u.id));
  const itineraryIds = new Set(pack.itineraries.map((i) => i.id));

  if (voivIds.size !== pack.voivodeships.length) {
    errors.push(`[${country.id}] ID duplicati in voivodeships`);
  }
  if (cityIds.size !== pack.cities.length) {
    errors.push(`[${country.id}] ID duplicati in cities`);
  }
  if (placeIds.size !== pack.places.length) {
    errors.push(`[${country.id}] ID duplicati in places`);
  }
  if (unescoIds.size !== pack.unescoSites.length) {
    errors.push(`[${country.id}] ID duplicati in unescoSites`);
  }

  for (const v of pack.voivodeships) {
    if (!pack.mapData.regionPaths[v.id]) {
      errors.push(`[${country.id}] Regione '${v.id}' assente in mapData.regionPaths`);
    }
    for (const uid of v.unescoIds) {
      if (!unescoIds.has(uid)) {
        errors.push(`[${country.id}] Regione '${v.id}' referenzia unescoId inesistente '${uid}'`);
      }
    }
    for (const iid of v.recommendedItineraryIds) {
      if (!itineraryIds.has(iid)) {
        errors.push(`[${country.id}] Regione '${v.id}' referenzia itineraryId inesistente '${iid}'`);
      }
    }
  }

  for (const c of pack.cities) {
    if (!voivIds.has(c.voivodeshipId)) {
      errors.push(`[${country.id}] Città '${c.id}' referenzia voivodeshipId inesistente '${c.voivodeshipId}'`);
    }
    if (c.lat < bbox.minLat || c.lat > bbox.maxLat || c.lon < bbox.minLon || c.lon > bbox.maxLon) {
      errors.push(`[${country.id}] Città '${c.id}' fuori bounding box (${c.lat}, ${c.lon})`);
    }
    for (const nid of c.nearbyIds) {
      if (!cityIds.has(nid)) {
        errors.push(`[${country.id}] Città '${c.id}' referenzia nearbyId inesistente '${nid}'`);
      }
    }
    for (const z of c.zones) {
      for (const pid of z.placeIds) {
        if (!placeIds.has(pid)) {
          errors.push(`[${country.id}] Città '${c.id}' zona '${z.id}' referenzia placeId inesistente '${pid}'`);
        }
      }
    }
  }

  for (const p of pack.places) {
    if (!cityIds.has(p.cityId)) {
      errors.push(`[${country.id}] Luogo '${p.id}' referenzia cityId inesistente '${p.cityId}'`);
    }
    if (!voivIds.has(p.voivodeshipId)) {
      errors.push(`[${country.id}] Luogo '${p.id}' referenzia voivodeshipId inesistente '${p.voivodeshipId}'`);
    }
    if (p.lat < bbox.minLat || p.lat > bbox.maxLat || p.lon < bbox.minLon || p.lon > bbox.maxLon) {
      errors.push(`[${country.id}] Luogo '${p.id}' fuori bounding box (${p.lat}, ${p.lon})`);
    }
    const { presentation, historicalContext, artAndArchitecture, visitExperience } = p.description;
    if (
      !presentation?.trim() ||
      !historicalContext?.trim() ||
      !artAndArchitecture?.trim() ||
      !visitExperience?.trim()
    ) {
      errors.push(`[${country.id}] Luogo '${p.id}' ha uno o più capitoli descrittivi vuoti`);
    }
  }

  for (const u of pack.unescoSites) {
    for (const vid of u.voivodeshipIds) {
      if (!voivIds.has(vid)) {
        errors.push(`[${country.id}] UNESCO '${u.id}' referenzia voivodeshipId inesistente '${vid}'`);
      }
    }
    for (const pid of u.linkedPlaceIds) {
      if (!placeIds.has(pid)) {
        errors.push(`[${country.id}] UNESCO '${u.id}' referenzia linkedPlaceId inesistente '${pid}'`);
      }
    }
  }

  for (const it of pack.itineraries) {
    for (const stop of it.stops) {
      if (!cityIds.has(stop.cityId)) {
        errors.push(`[${country.id}] Itinerario '${it.id}' tappa ${stop.order} referenzia cityId inesistente '${stop.cityId}'`);
      }
      for (const pid of stop.placeIds || []) {
        if (!placeIds.has(pid)) {
          errors.push(`[${country.id}] Itinerario '${it.id}' tappa ${stop.order} referenzia placeId inesistente '${pid}'`);
        }
      }
    }
  }

  for (const es of pack.culturalEssays) {
    for (const cid of es.relatedCityIds) {
      if (!cityIds.has(cid)) {
        errors.push(`[${country.id}] Saggio '${es.id}' referenzia relatedCityId inesistente '${cid}'`);
      }
    }
    for (const pid of es.relatedPlaceIds) {
      if (!placeIds.has(pid)) {
        errors.push(`[${country.id}] Saggio '${es.id}' referenzia relatedPlaceId inesistente '${pid}'`);
      }
    }
  }

  for (const cap of [...pack.mapData.capitals, ...pack.mapData.towns]) {
    if (!cityIds.has(cap.id)) {
      errors.push(`[${country.id}] Mappa referenzia città inesistente '${cap.id}'`);
    }
  }
  for (const lm of pack.mapData.landmarks) {
    if (!placeIds.has(lm.id)) {
      errors.push(`[${country.id}] Mappa referenzia landmark inesistente '${lm.id}'`);
    }
    if (lm.cityRouteId && !cityIds.has(lm.cityRouteId)) {
      errors.push(`[${country.id}] Mappa landmark '${lm.id}' referenzia cityRouteId inesistente '${lm.cityRouteId}'`);
    }
  }

  for (const cid of [...country.featuredCityIds, ...country.featuredMapCityIds, country.startingCityDefault]) {
    if (!cityIds.has(cid)) {
      errors.push(`[${country.id}] CountryDescriptor referenzia città inesistente '${cid}'`);
    }
  }

  return errors;
}

function buildAllPacks(): void {
  fs.mkdirSync(GUIDES_DIR, { recursive: true });

  const PACKS: Record<CountryId, GuidePack> = {
    polonia: POLAND_GUIDE_PACK,
    germania: GERMANY_GUIDE_PACK,
  };

  const catalogGuides: Record<string, RemoteGuideMeta> = {};
  const allErrors: string[] = [];

  for (const country of COUNTRIES) {
    const rawPack = PACKS[country.id];
    const errors = validateGuidePack(country, rawPack);
    if (errors.length > 0) {
      allErrors.push(...errors);
      continue;
    }

    const generatedAt = new Date().toISOString();
    const basePack: GuidePack = {
      ...rawPack,
      countryId: country.id,
      version: country.version,
      generatedAt,
      hash: '',
    };

    const contentForHash = JSON.stringify({
      ...basePack,
      generatedAt: '',
      hash: '',
    });
    const hash = crypto.createHash('sha256').update(contentForHash).digest('hex').slice(0, 16);
    const finalPack: GuidePack = {
      ...basePack,
      hash,
    };

    const packJson = JSON.stringify(finalPack);
    const packOutPath = path.resolve(ROOT, `public${country.packUrl}`);
    fs.mkdirSync(path.dirname(packOutPath), { recursive: true });
    fs.writeFileSync(packOutPath, packJson, 'utf8');

    const printableHtml = renderPrintableGuideHtml(country, finalPack);
    const printableOutPath = path.resolve(ROOT, `public${country.printableUrl}`);
    fs.mkdirSync(path.dirname(printableOutPath), { recursive: true });
    fs.writeFileSync(printableOutPath, printableHtml, 'utf8');

    const byteSize = Buffer.byteLength(packJson, 'utf8');
    const printableByteSize = Buffer.byteLength(printableHtml, 'utf8');

    catalogGuides[country.id] = {
      countryId: country.id,
      version: country.version,
      hash,
      byteSize,
      printableByteSize,
      generatedAt,
      counts: {
        regions: finalPack.voivodeships.length,
        cities: finalPack.cities.length,
        places: finalPack.places.length,
        unesco: finalPack.unescoSites.length,
        itineraries: finalPack.itineraries.length,
      },
    };

    console.log(
      `✓ [${country.id}] ${finalPack.voivodeships.length} regioni · ${finalPack.cities.length} città · ${finalPack.places.length} luoghi · ${finalPack.unescoSites.length} UNESCO · ${finalPack.itineraries.length} itinerari`
    );
    console.log(
      `  JSON: ${(byteSize / 1024).toFixed(1)} KB (${packOutPath}) | HTML: ${(printableByteSize / 1024).toFixed(1)} KB (${printableOutPath}) | hash: ${hash}`
    );
  }

  if (allErrors.length > 0) {
    console.error('Errori di validazione pacchetti guida:\n' + allErrors.map((e) => ` - ${e}`).join('\n'));
    process.exit(1);
  }

  const indexPath = path.resolve(GUIDES_DIR, 'index.json');
  fs.writeFileSync(indexPath, JSON.stringify({ guides: catalogGuides }, null, 2), 'utf8');
  console.log(`✓ Catalogo indice scritto in ${indexPath}`);
}

buildAllPacks();
