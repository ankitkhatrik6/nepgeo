import { PROVINCES } from './data/provinces';
import { POSTAL_CODES } from './data/postal-codes';
export * from './data/postal-codes';

export interface DistrictWithLocalLevels extends District {
  localLevels: LocalLevel[];
}

export interface ProvinceWithDistricts extends Province {
  districts: District[];
}

export interface ProvinceTree extends Province {
  districts: DistrictWithLocalLevels[];
}

export interface CountryTree {
  name: string;
  nameNe: string;
  provinces: ProvinceTree[];
}
import { DISTRICTS } from './data/districts';
import { LOCAL_LEVELS } from './data/local-levels';
import { NEPAL_METADATA } from './data/metadata';
import {
  getCountryGeoJSON,
  getProvincesGeoJSON,
  getProvinceGeoJSON,
  getDistrictsGeoJSON,
  getLocalLevelsGeoJSON,
} from './geojson';
import { calculateHaversineDistance, normalizeText, levenshteinDistance } from './utils/geo';
import type {
  Province,
  District,
  LocalLevel,
  Ward,
  HierarchyResult,
  SearchResult,
  SearchOptions,
  Coordinates,
  NearestResult,
  DatasetMetadata,
  LocalLevelType,
  PostalCodeEntry,
} from './types';

export * from './types';
export * from './data/provinces';
export * from './data/districts';
export * from './data/local-levels';
export * from './data/metadata';
export * from './geojson';
export * from './utils/geo';

// Pre-computed index maps for O(1) lookups
const PROVINCE_BY_ID = new Map<number, Province>();
const PROVINCE_BY_NAME = new Map<string, Province>();
const PROVINCE_BY_CODE = new Map<string, Province>();

for (const prov of PROVINCES) {
  PROVINCE_BY_ID.set(prov.id, prov);
  PROVINCE_BY_NAME.set(normalizeText(prov.name), prov);
  PROVINCE_BY_NAME.set(normalizeText(prov.nameNe), prov);
  PROVINCE_BY_CODE.set(normalizeText(prov.code), prov);
}

const DISTRICT_BY_ID = new Map<number, District>();
const DISTRICT_BY_NAME = new Map<string, District>();
const DISTRICT_BY_CODE = new Map<string, District>();

for (const dist of DISTRICTS) {
  DISTRICT_BY_ID.set(dist.id, dist);
  DISTRICT_BY_NAME.set(normalizeText(dist.name), dist);
  DISTRICT_BY_NAME.set(normalizeText(dist.nameNe), dist);
  DISTRICT_BY_CODE.set(normalizeText(dist.code), dist);
}

const LOCAL_LEVEL_BY_ID = new Map<number, LocalLevel>();
const LOCAL_LEVEL_BY_CODE = new Map<string, LocalLevel>();

for (const local of LOCAL_LEVELS) {
  LOCAL_LEVEL_BY_ID.set(local.id, local);
  LOCAL_LEVEL_BY_CODE.set(normalizeText(local.code), local);
}

/**
 * Main `Nepal` geospatial and administrative toolkit
 */
export class NepalGeo {
  /**
   * Dataset and boundary source metadata
   */
  public static readonly metadata: DatasetMetadata = NEPAL_METADATA;

  /**
   * Returns all 7 provinces of Nepal
   */
  public static provinces(): Province[] {
    return [...PROVINCES];
  }

  /**
   * Returns all 77 districts of Nepal, optionally filtered by province ID or name
   */
  public static districts(provinceFilter?: number | string): District[] {
    if (provinceFilter === undefined) {
      return [...DISTRICTS];
    }
    if (typeof provinceFilter === 'number') {
      return DISTRICTS.filter((d) => d.provinceId === provinceFilter);
    }
    const prov = this.getProvince(provinceFilter);
    if (!prov) return [];
    return DISTRICTS.filter((d) => d.provinceId === prov.id);
  }

  /**
   * Returns local levels (municipalities, rural municipalities, metros, sub-metros),
   * optionally filtered by district or province
   */
  public static localLevels(filter?: {
    district?: number | string;
    province?: number | string;
    type?: LocalLevelType;
  }): LocalLevel[] {
    let result = [...LOCAL_LEVELS];

    if (!filter) return result;

    if (filter.province !== undefined) {
      const provId =
        typeof filter.province === 'number'
          ? filter.province
          : this.getProvince(filter.province)?.id;
      if (provId) {
        result = result.filter((l) => l.provinceId === provId);
      } else {
        return [];
      }
    }

    if (filter.district !== undefined) {
      const distId =
        typeof filter.district === 'number'
          ? filter.district
          : this.getDistrict(filter.district)?.id;
      if (distId) {
        result = result.filter((l) => l.districtId === distId);
      } else {
        return [];
      }
    }

    if (filter.type !== undefined) {
      result = result.filter((l) => l.type === filter.type);
    }

    return result;
  }

  /**
   * Retrieves a single province by its numerical ID (1-7), English name, Nepali name, or code
   */
  public static getProvince(identifier: number | string): Province | null {
    if (typeof identifier === 'number') {
      return PROVINCE_BY_ID.get(identifier) || null;
    }
    const clean = normalizeText(identifier);
    return (
      PROVINCE_BY_CODE.get(clean) ||
      PROVINCE_BY_NAME.get(clean) ||
      PROVINCES.find(
        (p) =>
          normalizeText(p.name).includes(clean) ||
          normalizeText(p.nameNe).includes(clean)
      ) ||
      null
    );
  }

  /**
   * Retrieves a single district by its ID (1-77), English name, Nepali name, or code
   */
  public static getDistrict(identifier: number | string): District | null {
    if (typeof identifier === 'number') {
      return DISTRICT_BY_ID.get(identifier) || null;
    }
    const clean = normalizeText(identifier);
    return (
      DISTRICT_BY_CODE.get(clean) ||
      DISTRICT_BY_NAME.get(clean) ||
      DISTRICTS.find(
        (d) =>
          normalizeText(d.name).includes(clean) ||
          normalizeText(d.nameNe).includes(clean)
      ) ||
      null
    );
  }

  /**
   * Retrieves a local level by its name, code, or ID, optionally constrained by district
   */
  public static getLocalLevel(
    identifier: number | string,
    districtNameOrId?: number | string
  ): LocalLevel | null {
    if (typeof identifier === 'number') {
      return LOCAL_LEVEL_BY_ID.get(identifier) || null;
    }

    const clean = normalizeText(identifier);
    let candidates = LOCAL_LEVELS;

    if (districtNameOrId !== undefined) {
      const dist = this.getDistrict(districtNameOrId);
      if (dist) {
        candidates = candidates.filter((l) => l.districtId === dist.id);
      }
    }

    // Exact code match
    const exactCode = candidates.find((l) => normalizeText(l.code) === clean);
    if (exactCode) return exactCode;

    // Exact name match (English or Nepali)
    const exactName = candidates.find(
      (l) =>
        normalizeText(l.name) === clean || normalizeText(l.nameNe) === clean
    );
    if (exactName) return exactName;

    // Substring match
    const partialMatch = candidates.find(
      (l) =>
        normalizeText(l.name).includes(clean) ||
        normalizeText(l.nameNe).includes(clean)
    );
    return partialMatch || null;
  }

  /**
   * Alias helper to find a Municipality (including Metropolitan / Sub-Metropolitan)
   */
  public static getMunicipality(
    nameOrCodeOrId: string | number,
    districtNameOrId?: number | string
  ): LocalLevel | null {
    const item = this.getLocalLevel(nameOrCodeOrId, districtNameOrId);
    if (!item) return null;
    if (
      item.type === 'municipality' ||
      item.type === 'sub_metropolitan' ||
      item.type === 'metropolitan'
    ) {
      return item;
    }
    return null;
  }

  /**
   * Alias helper to find a Rural Municipality (गाउँपालिका)
   */
  public static getRuralMunicipality(
    nameOrCodeOrId: string | number,
    districtNameOrId?: number | string
  ): LocalLevel | null {
    const item = this.getLocalLevel(nameOrCodeOrId, districtNameOrId);
    if (!item || item.type !== 'rural_municipality') return null;
    return item;
  }

  /**
   * Returns a specific ward for a given local level
   */
  public static getWard(
    localLevelIdentifier: number | string,
    wardNumber: number,
    districtNameOrId?: number | string
  ): Ward | null {
    const local = this.getLocalLevel(localLevelIdentifier, districtNameOrId);
    if (!local) return null;

    if (wardNumber < 1 || wardNumber > local.wardCount) {
      return null;
    }

    return {
      number: wardNumber,
      wardNumber,
      localLevelId: local.id,
      localLevel: local.name,
      localLevelName: local.name,
      localLevelNameNe: local.nameNe,
      districtId: local.districtId,
      district: local.district,
      provinceId: local.provinceId,
    };
  }

  /**
   * Returns all wards for a given local level
   */
  public static getWards(
    localLevelIdentifier: number | string,
    districtNameOrId?: number | string
  ): Ward[] {
    const local = this.getLocalLevel(localLevelIdentifier, districtNameOrId);
    if (!local) return [];

    const wards: Ward[] = [];
    for (let w = 1; w <= local.wardCount; w++) {
      wards.push({
        number: w,
        wardNumber: w,
        localLevelId: local.id,
        localLevel: local.name,
        localLevelName: local.name,
        localLevelNameNe: local.nameNe,
        districtId: local.districtId,
        district: local.district,
        provinceId: local.provinceId,
      });
    }
    return wards;
  }

  /**
   * Resolves the full parent/child administrative hierarchy for a given entity
   */
  public static getHierarchy(
    entity: number | string,
    levelHint?: 'province' | 'district' | 'local_level'
  ): HierarchyResult | null {
    // Try local level first
    if (!levelHint || levelHint === 'local_level') {
      const local = this.getLocalLevel(entity);
      if (local) {
        const district = this.getDistrict(local.districtId)!;
        const province = this.getProvince(local.provinceId)!;
        return { province, district, localLevel: local };
      }
    }

    // Try district
    if (!levelHint || levelHint === 'district') {
      const district = this.getDistrict(entity);
      if (district) {
        const province = this.getProvince(district.provinceId)!;
        return { province, district };
      }
    }

    // Try province
    if (!levelHint || levelHint === 'province') {
      const province = this.getProvince(entity);
      if (province) {
        return { province };
      }
    }

    return null;
  }

  /**
   * Searches across provinces, districts, and local levels in English or Devanagari
   */
  public static search(
    query: string,
    options: SearchOptions = {}
  ): SearchResult[] {
    if (!query || typeof query !== 'string') return [];
    const clean = normalizeText(query);
    if (!clean) return [];

    const { limit = 20, level, provinceId, districtId, fuzzy = true } = options;
    const results: SearchResult[] = [];

    // Search Provinces
    if (!level || level === 'province') {
      for (const p of PROVINCES) {
        const pNorm = normalizeText(p.name);
        const pNormNe = normalizeText(p.nameNe);
        let score = 0;

        if (pNorm === clean || pNormNe === clean) {
          score = 100;
        } else if (pNorm.startsWith(clean) || pNormNe.startsWith(clean)) {
          score = 80;
        } else if (pNorm.includes(clean) || pNormNe.includes(clean)) {
          score = 60;
        } else if (fuzzy && clean.length > 3) {
          const dist = levenshteinDistance(pNorm, clean);
          if (dist <= 2) score = 40 - dist * 5;
        }

        if (score > 0) {
          results.push({
            item: p,
            level: 'province',
            score,
            matchedField: pNorm.includes(clean) ? 'name' : 'nameNe',
          });
        }
      }
    }

    // Search Districts
    if (!level || level === 'district') {
      for (const d of DISTRICTS) {
        if (provinceId !== undefined && d.provinceId !== provinceId) continue;

        const dNorm = normalizeText(d.name);
        const dNormNe = normalizeText(d.nameNe);
        let score = 0;

        if (dNorm === clean || dNormNe === clean) {
          score = 100;
        } else if (dNorm.startsWith(clean) || dNormNe.startsWith(clean)) {
          score = 80;
        } else if (dNorm.includes(clean) || dNormNe.includes(clean)) {
          score = 60;
        } else if (fuzzy && clean.length > 3) {
          const dist = levenshteinDistance(dNorm, clean);
          if (dist <= 2) score = 40 - dist * 5;
        }

        if (score > 0) {
          results.push({
            item: d,
            level: 'district',
            score,
            matchedField: dNorm.includes(clean) ? 'name' : 'nameNe',
          });
        }
      }
    }

    // Search Local Levels
    if (!level || level === 'local_level') {
      for (const l of LOCAL_LEVELS) {
        if (provinceId !== undefined && l.provinceId !== provinceId) continue;
        if (districtId !== undefined && l.districtId !== districtId) continue;

        const lNorm = normalizeText(l.name);
        const lNormNe = normalizeText(l.nameNe);
        let score = 0;

        if (lNorm === clean || lNormNe === clean) {
          score = 100;
        } else if (lNorm.startsWith(clean) || lNormNe.startsWith(clean)) {
          score = 80;
        } else if (lNorm.includes(clean) || lNormNe.includes(clean)) {
          score = 60;
        } else if (fuzzy && clean.length > 3) {
          const dist = levenshteinDistance(lNorm, clean);
          if (dist <= 2) score = 40 - dist * 5;
        }

        if (score > 0) {
          results.push({
            item: l,
            level: 'local_level',
            score,
            matchedField: lNorm.includes(clean) ? 'name' : 'nameNe',
          });
        }
      }
    }

    // Sort descending by score and slice by limit
    return results.sort((a, b) => b.score - a.score).slice(0, limit);
  }

  /**
   * Finds the nearest district or local level to the given coordinates
   */
  public static findNearest(
    coords: Coordinates,
    options: {
      level?: 'district' | 'local_level';
      maxDistanceKm?: number;
    } = {}
  ): NearestResult | null {
    const { level = 'district', maxDistanceKm = 1000 } = options;

    let nearestItem: District | LocalLevel | null = null;
    let shortestDistance = Number.POSITIVE_INFINITY;
    let itemLevel: 'district' | 'local_level' = level;

    if (level === 'district') {
      for (const d of DISTRICTS) {
        const dist = calculateHaversineDistance(coords, d.centroid);
        if (dist < shortestDistance) {
          shortestDistance = dist;
          nearestItem = d;
        }
      }
    } else {
      for (const l of LOCAL_LEVELS) {
        if (!l.centroid) continue;
        const dist = calculateHaversineDistance(coords, l.centroid);
        if (dist < shortestDistance) {
          shortestDistance = dist;
          nearestItem = l;
        }
      }
    }

    if (!nearestItem || shortestDistance > maxDistanceKm) {
      return null;
    }

    return {
      item: nearestItem,
      level: itemLevel,
      distanceKm: Math.round(shortestDistance * 100) / 100,
    };
  }

  /**
   * Returns postal codes for Nepal, optionally filtered by district name or code
   */
  public static postalCodes(districtNameOrId?: string | number): PostalCodeEntry[] {
    if (districtNameOrId === undefined) {
      return [...POSTAL_CODES];
    }
    const dist = this.getDistrict(districtNameOrId);
    if (!dist) {
      const clean = normalizeText(String(districtNameOrId));
      return POSTAL_CODES.filter((p) => normalizeText(p.district).includes(clean));
    }
    return POSTAL_CODES.filter(
      (p) => normalizeText(p.district) === normalizeText(dist.name)
    );
  }

  /**
   * Looks up a postal code for a specific district or post office name
   */
  public static getPostalCode(query: string): PostalCodeEntry | null {
    const clean = normalizeText(query);
    return (
      POSTAL_CODES.find(
        (p) =>
          normalizeText(p.postalCode) === clean ||
          normalizeText(p.postOffice) === clean ||
          normalizeText(p.postOfficeNe) === clean ||
          normalizeText(p.district) === clean
      ) || null
    );
  }

  /**
   * Returns all provinces with their nested districts
   */
  public static getProvincesWithDistricts(): ProvinceWithDistricts[] {
    return PROVINCES.map((p) => ({
      ...p,
      districts: DISTRICTS.filter((d) => d.provinceId === p.id),
    }));
  }

  /**
   * Returns districts with their nested local levels
   */
  public static getDistrictsWithLocalLevels(
    provinceIdOrName?: number | string
  ): DistrictWithLocalLevels[] {
    let dists = DISTRICTS;
    if (provinceIdOrName !== undefined) {
      const prov = this.getProvince(provinceIdOrName);
      if (prov) {
        dists = dists.filter((d) => d.provinceId === prov.id);
      }
    }
    return dists.map((d) => ({
      ...d,
      localLevels: LOCAL_LEVELS.filter((l) => l.districtId === d.id),
    }));
  }

  /**
   * Returns a complete nested tree for a specific province
   */
  public static getProvinceTree(provinceIdOrName: number | string): ProvinceTree | null {
    const prov = this.getProvince(provinceIdOrName);
    if (!prov) return null;

    const districts = DISTRICTS.filter((d) => d.provinceId === prov.id).map((d) => ({
      ...d,
      localLevels: LOCAL_LEVELS.filter((l) => l.districtId === d.id),
    }));

    return {
      ...prov,
      districts,
    };
  }

  /**
   * Returns a complete nested tree for a specific district
   */
  public static getDistrictTree(districtIdOrName: number | string): DistrictWithLocalLevels | null {
    const dist = this.getDistrict(districtIdOrName);
    if (!dist) return null;

    return {
      ...dist,
      localLevels: LOCAL_LEVELS.filter((l) => l.districtId === dist.id),
    };
  }

  /**
   * Returns the entire nationwide administrative tree (Provinces -> Districts -> Local Levels)
   */
  public static getCountryTree(): CountryTree {
    const provinces: ProvinceTree[] = PROVINCES.map((p) => ({
      ...p,
      districts: DISTRICTS.filter((d) => d.provinceId === p.id).map((d) => ({
        ...d,
        localLevels: LOCAL_LEVELS.filter((l) => l.districtId === d.id),
      })),
    }));

    return {
      name: 'Nepal',
      nameNe: 'नेपाल',
      provinces,
    };
  }

  /**
   * Returns nationwide administrative statistics
   */
  public static stats(): {
    provincesCount: number;
    districtsCount: number;
    localLevelsCount: number;
    metropolitansCount: number;
    subMetropolitansCount: number;
    municipalitiesCount: number;
    ruralMunicipalitiesCount: number;
    totalWardsCount: number;
  } {
    const metros = LOCAL_LEVELS.filter((l) => l.type === 'metropolitan').length;
    const subMetros = LOCAL_LEVELS.filter((l) => l.type === 'sub_metropolitan').length;
    const munis = LOCAL_LEVELS.filter((l) => l.type === 'municipality').length;
    const ruralMunis = LOCAL_LEVELS.filter((l) => l.type === 'rural_municipality').length;
    const totalWards = LOCAL_LEVELS.reduce((sum, l) => sum + l.wardCount, 0);

    return {
      provincesCount: PROVINCES.length,
      districtsCount: DISTRICTS.length,
      localLevelsCount: LOCAL_LEVELS.length,
      metropolitansCount: metros,
      subMetropolitansCount: subMetros,
      municipalitiesCount: munis,
      ruralMunicipalitiesCount: ruralMunis,
      totalWardsCount: totalWards,
    };
  }

  // GeoJSON wrappers
  public static getNepalGeoJSON = getCountryGeoJSON;
  public static getProvincesGeoJSON = getProvincesGeoJSON;
  public static getProvinceGeoJSON = getProvinceGeoJSON;
  public static getDistrictsGeoJSON = getDistrictsGeoJSON;
  public static getLocalLevelsGeoJSON = getLocalLevelsGeoJSON;
}

// Export default and singleton instance as requested
export const Nepal = NepalGeo;
export default NepalGeo;
