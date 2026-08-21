/**
 * nepgeo - TypeScript-first geospatial toolkit for Nepal
 * Type definitions
 */

import type { Feature, FeatureCollection, Geometry, Polygon, MultiPolygon, Point } from 'geojson';

export type AdministrativeLevel = 'country' | 'province' | 'district' | 'local_level' | 'ward';

export type LocalLevelType = 
  | 'metropolitan' 
  | 'sub_metropolitan' 
  | 'municipality' 
  | 'rural_municipality';

export interface Coordinates {
  /** Latitude in decimal degrees (WGS84) */
  latitude: number;
  /** Longitude in decimal degrees (WGS84) */
  longitude: number;
}

export interface BoundingBox {
  /** Minimum longitude [west] */
  minLongitude: number;
  /** Minimum latitude [south] */
  minLatitude: number;
  /** Maximum longitude [east] */
  maxLongitude: number;
  /** Maximum latitude [north] */
  maxLatitude: number;
}

export interface DataSourceMetadata {
  name: string;
  source: string;
  sourceUrl?: string;
  gazetteDate?: string;
  censusYear?: number;
  version: string;
  lastUpdated: string;
}

export interface Province {
  /** Province ID (1 - 7) */
  id: number;
  /** Official English name (e.g., 'Bagmati Province') */
  name: string;
  /** English code / slug (e.g., 'bagmati') */
  code: string;
  /** Official Nepali (Devanagari) name (e.g., 'बागमती प्रदेश') */
  nameNe: string;
  /** Capital city */
  capital: string;
  /** Capital city in Devanagari */
  capitalNe: string;
  /** Administrative Headquarters / Capital */
  headquarters?: string;
  /** Headquarters in Devanagari */
  headquartersNe?: string;
  /** Area in square kilometers */
  areaSqKm: number;
  /** Population according to 2021 (2078 BS) National Census */
  population: number;
  /** Number of districts */
  districtCount: number;
  districtsCount?: number;
  /** Number of local levels */
  localLevelCount: number;
  localLevelsCount?: number;
  /** Total number of wards */
  wardCount: number;
  /** Approximate geographic center */
  centroid: Coordinates;
  /** Geographic bounding box */
  bbox: BoundingBox;
}

export interface District {
  /** District ID (1 - 77) */
  id: number;
  /** Official English name (e.g., 'Kathmandu') */
  name: string;
  /** Standardized code / slug (e.g., 'kathmandu') */
  code: string;
  /** Official Nepali (Devanagari) name (e.g., 'काठमाडौँ') */
  nameNe: string;
  /** Parent Province ID (1 - 7) */
  provinceId: number;
  /** District Headquarters */
  headquarters: string;
  /** District Headquarters in Devanagari */
  headquartersNe: string;
  /** Area in square kilometers */
  areaSqKm: number;
  /** Population according to 2021 Census */
  population: number;
  /** Total local levels in this district */
  localLevelCount: number;
  localLevelsCount?: number;
  /** Total wards in this district */
  wardCount: number;
  /** Approximate geographic center */
  centroid: Coordinates;
  /** Geographic bounding box */
  bbox: BoundingBox;
}

export interface LocalLevel {
  /** Unique Local Level ID */
  id: number;
  /** Official English name (e.g., 'Tokha') */
  name: string;
  /** Standardized code / slug (e.g., 'tokha') */
  code: string;
  /** Official Nepali (Devanagari) name (e.g., 'टोखा') */
  nameNe: string;
  /** Category of local level */
  type: LocalLevelType;
  /** Nepali title for type (e.g., 'नगरपालिका', 'महानगरपालिका') */
  typeNameNe: string;
  /** District ID (1 - 77) */
  districtId: number;
  /** District Name (English) */
  district: string;
  /** Province ID (1 - 7) */
  provinceId: number;
  /** Total number of wards (1 to total) */
  wardCount: number;
  /** Area in square kilometers (where verified) */
  areaSqKm?: number;
  /** Population according to 2021 Census (where verified) */
  population?: number;
  /** Administrative Center / Headquarters */
  headquarters?: string;
  /** Administrative Center in Devanagari */
  headquartersNe?: string;
  /** Geographic coordinates of center (where verified) */
  centroid?: Coordinates;
  /** Official website domain (where known) */
  website?: string;
}

export interface Ward {
  /** Ward number (1 .. localLevel.wardCount) */
  number: number;
  /** Ward number alias */
  wardNumber: number;
  /** Local Level ID */
  localLevelId: number;
  /** Local Level name */
  localLevel: string;
  localLevelName?: string;
  /** Local Level Nepali name */
  localLevelNameNe: string;
  /** District name */
  district: string;
  districtId?: number;
  /** Province ID */
  provinceId: number;
  /** Formatted label (e.g., 'Ward No. 5') */
  label?: string;
  /** Formatted Devanagari label (e.g., 'वडा नं. ५') */
  labelNe?: string;
}

export interface SearchOptions {
  /** Filter search to specific level */
  level?: AdministrativeLevel;
  /** Filter to a specific province ID */
  provinceId?: number;
  /** Filter to a specific district ID or name */
  districtId?: number;
  /** Filter to specific local level types */
  type?: LocalLevelType;
  /** Maximum number of results to return (default: 20) */
  limit?: number;
  /** Strict match instead of fuzzy/partial search */
  exact?: boolean;
  /** Enable fuzzy search (default: true) */
  fuzzy?: boolean;
}

export interface SearchResult {
  /** Administrative Level */
  level: AdministrativeLevel;
  /** Relevancy match score (higher is better) */
  score: number;
  /** Matched field */
  matchedField?: string;
  /** Primary item */
  item: Province | District | LocalLevel;
  /** Raw entity object alias */
  data?: Province | District | LocalLevel;
}

export interface HierarchyResult {
  province: Province;
  district?: District;
  localLevel?: LocalLevel;
}

export interface NearestResult {
  item: District | LocalLevel;
  level: 'district' | 'local_level';
  distanceKm: number;
}

export interface DatasetMetadata {
  name: string;
  version: string;
  description: string;
  source: string;
  sourceUrl: string;
  gazetteNotice: string;
  censusYear: string;
  lastUpdated: string;
  license: string;
  author: string;
  repository: string;
}

export interface HierarchyParents {
  province?: Province;
  district?: District;
  localLevel?: LocalLevel;
}

export interface HierarchyChildren {
  provinces?: Province[];
  districts?: District[];
  localLevels?: LocalLevel[];
  wards?: Ward[];
}

export interface PostalCodeEntry {
  district: string;
  postOffice: string;
  postOfficeNe: string;
  postalCode: string;
  type: 'General Post Office' | 'District Post Office' | 'Area Post Office';
}

export type GeoJSONTarget = 'country' | 'province' | 'district' | 'local_level';

export interface GeoJSONQueryOptions {
  /** Target administrative level */
  level?: GeoJSONTarget;
  /** Target entity ID, code, or name */
  target?: string | number;
  /** Simplify geometry tolerance (optional) */
  simplify?: boolean;
}

export type NepGeoFeature = Feature<Polygon | MultiPolygon | Point, Record<string, unknown>>;
export type NepGeoFeatureCollection = FeatureCollection<Polygon | MultiPolygon | Point, Record<string, unknown>>;
