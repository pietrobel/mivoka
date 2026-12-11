import { PHOTO_ASSETS, resolveEntityMedia } from '../data/photos';
import { City, PhotoAsset, Place, Voivodeship } from '../types/guide';

export interface PhotoAuditReport {
  totalAssets: number;
  offlineAssetsCount: number;
  onlineOnlyAssetsCount: number;
  voivodeshipsCovered: number;
  voivodeshipsMissingPhoto: { id: string; nameIt: string }[];
  citiesCovered: number;
  citiesMissingPhoto: { id: string; nameIt: string; namePl: string }[];
  placesCovered: number;
  placesMissingPhoto: {
    id: string;
    nameIt: string;
    namePl: string;
    stars: number;
    unesco: boolean;
  }[];
  priorityPlacesMissingPhoto: string[];
  assetsWithoutAuthor: string[];
  assetsWithoutLicense: string[];
  assetsWithoutRemoteUrl: string[];
  assetsWithoutSourcePage: string[];
  onlineOnlyAssets: PhotoAsset[];
  instagramLinks: {
    entityKind: 'voivodeship' | 'city' | 'place';
    entityId: string;
    nameIt: string;
    url: string;
    validFormat: boolean;
  }[];
}

const VALID_IG_REGEX = /^https:\/\/(www\.)?instagram\.com\/[A-Za-z0-9_.]{2,64}\/?$/;

export function runPhotoAudit(
  voivodeships: Voivodeship[] = [],
  cities: City[] = [],
  places: Place[] = []
): PhotoAuditReport {
  const allAssets = Object.values(PHOTO_ASSETS);
  const offlineAssets = allAssets.filter((a) => Boolean(a.localData));
  const onlineOnlyAssets = allAssets.filter((a) => !a.localData);

  const voivodeshipsMissingPhoto: PhotoAuditReport['voivodeshipsMissingPhoto'] = [];
  const citiesMissingPhoto: PhotoAuditReport['citiesMissingPhoto'] = [];
  const placesMissingPhoto: PhotoAuditReport['placesMissingPhoto'] = [];
  const instagramLinks: PhotoAuditReport['instagramLinks'] = [];

  for (const v of voivodeships) {
    const media = resolveEntityMedia('voivodeship', v.id, v);
    if (!media.mainPhoto) {
      voivodeshipsMissingPhoto.push({ id: v.id, nameIt: v.nameIt });
    }
    if (media.instagramUrl) {
      instagramLinks.push({
        entityKind: 'voivodeship',
        entityId: v.id,
        nameIt: v.nameIt,
        url: media.instagramUrl,
        validFormat: VALID_IG_REGEX.test(media.instagramUrl),
      });
    }
  }

  for (const c of cities) {
    const media = resolveEntityMedia('city', c.id, c);
    if (!media.mainPhoto) {
      citiesMissingPhoto.push({ id: c.id, nameIt: c.nameIt, namePl: c.namePl });
    }
    if (media.instagramUrl) {
      instagramLinks.push({
        entityKind: 'city',
        entityId: c.id,
        nameIt: c.nameIt,
        url: media.instagramUrl,
        validFormat: VALID_IG_REGEX.test(media.instagramUrl),
      });
    }
  }

  for (const p of places) {
    const media = resolveEntityMedia('place', p.id, p);
    if (!media.mainPhoto) {
      placesMissingPhoto.push({
        id: p.id,
        nameIt: p.nameIt,
        namePl: p.namePl,
        stars: p.stars,
        unesco: Boolean(p.unesco),
      });
    }
    if (media.instagramUrl) {
      instagramLinks.push({
        entityKind: 'place',
        entityId: p.id,
        nameIt: p.nameIt,
        url: media.instagramUrl,
        validFormat: VALID_IG_REGEX.test(media.instagramUrl),
      });
    }
  }

  const priorityPlacesMissingPhoto = placesMissingPhoto
    .filter((p) => p.stars === 2 || p.unesco)
    .map((p) => p.id);

  return {
    totalAssets: allAssets.length,
    offlineAssetsCount: offlineAssets.length,
    onlineOnlyAssetsCount: onlineOnlyAssets.length,
    voivodeshipsCovered: voivodeships.length - voivodeshipsMissingPhoto.length,
    voivodeshipsMissingPhoto,
    citiesCovered: cities.length - citiesMissingPhoto.length,
    citiesMissingPhoto,
    placesCovered: places.length - placesMissingPhoto.length,
    placesMissingPhoto,
    priorityPlacesMissingPhoto,
    assetsWithoutAuthor: allAssets
      .filter((a) => !a.author || !a.author.trim())
      .map((a) => a.imageId),
    assetsWithoutLicense: allAssets
      .filter((a) => !a.license || !a.license.trim())
      .map((a) => a.imageId),
    assetsWithoutRemoteUrl: allAssets
      .filter((a) => !a.remoteUrl || !a.remoteUrl.startsWith('https://'))
      .map((a) => a.imageId),
    assetsWithoutSourcePage: allAssets
      .filter((a) => !a.sourcePageUrl || !a.sourcePageUrl.startsWith('https://'))
      .map((a) => a.imageId),
    onlineOnlyAssets,
    instagramLinks,
  };
}
