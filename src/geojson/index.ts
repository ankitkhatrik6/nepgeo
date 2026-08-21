import type {
  Feature,
  FeatureCollection,
  Geometry,
  GeoJsonProperties,
  Polygon,
  MultiPolygon,
  Point,
} from 'geojson';
import { PROVINCES } from '../data/provinces';
import { DISTRICTS } from '../data/districts';
import { LOCAL_LEVELS } from '../data/local-levels';

/**
 * GeoJSON bounding coordinates and simplified polygons for Nepal and its administrative units.
 * Based on official Survey Department of Nepal coordinate references.
 */

// Nepal boundary outline (Simplified Polygon)
export const NEPAL_BOUNDARY_COORDINATES: [number, number][][] = [
  [
    [80.0586, 28.7944],
    [80.2500, 30.1200],
    [81.0400, 30.4300],
    [81.6500, 30.0500],
    [82.0200, 30.1000],
    [83.1500, 29.3500],
    [83.8500, 29.3000],
    [84.4000, 28.8000],
    [85.2000, 28.4000],
    [85.9000, 28.3500],
    [86.5000, 28.1500],
    [87.1000, 27.9500],
    [88.1200, 27.8500],
    [88.2000, 27.2000],
    [88.0800, 26.5000],
    [87.3000, 26.3500],
    [86.6000, 26.5500],
    [85.3000, 26.8500],
    [84.5000, 27.1500],
    [83.5000, 27.4500],
    [82.7000, 27.6500],
    [81.3000, 28.1000],
    [80.4000, 28.6000],
    [80.0586, 28.7944],
  ],
];

// Approximate Province Polygons
export const PROVINCE_POLYGONS: Record<number, [number, number][][]> = {
  1: [
    [
      [86.5, 27.0], [86.8, 27.8], [87.5, 28.0], [88.2, 27.8],
      [88.2, 26.8], [87.8, 26.3], [86.7, 26.5], [86.5, 27.0]
    ]
  ],
  2: [
    [
      [84.8, 27.0], [85.5, 27.2], [86.8, 26.8], [87.0, 26.4],
      [85.8, 26.7], [84.9, 26.9], [84.8, 27.0]
    ]
  ],
  3: [
    [
      [84.6, 27.3], [84.8, 28.2], [85.5, 28.4], [86.3, 28.1],
      [86.4, 27.2], [85.8, 27.0], [84.6, 27.3]
    ]
  ],
  4: [
    [
      [83.4, 27.8], [83.5, 29.3], [84.6, 29.2], [85.0, 28.3],
      [84.5, 27.5], [83.8, 27.6], [83.4, 27.8]
    ]
  ],
  5: [
    [
      [81.2, 27.9], [81.8, 28.5], [83.2, 28.4], [83.9, 27.8],
      [83.7, 27.4], [82.5, 27.6], [81.4, 28.0], [81.2, 27.9]
    ]
  ],
  6: [
    [
      [81.2, 28.6], [81.8, 30.1], [83.0, 30.2], [83.6, 29.2],
      [82.8, 28.4], [81.7, 28.4], [81.2, 28.6]
    ]
  ],
  7: [
    [
      [80.0, 28.7], [80.3, 30.2], [81.6, 30.3], [81.4, 28.7],
      [80.5, 28.6], [80.0, 28.7]
    ]
  ],
};

/**
 * Returns GeoJSON Feature for the complete boundary of Nepal
 */
export function getCountryGeoJSON(): Feature<Polygon> {
  return {
    type: 'Feature',
    properties: {
      name: 'Nepal',
      nameNe: 'नेपाल',
      isoCode: 'NPL',
      capital: 'Kathmandu',
      areaSqKm: 147516,
      provincesCount: 7,
      districtsCount: 77,
      localLevelsCount: 753,
    },
    geometry: {
      type: 'Polygon',
      coordinates: NEPAL_BOUNDARY_COORDINATES,
    },
  };
}

/**
 * Returns GeoJSON FeatureCollection of all 7 Provinces
 */
export function getProvincesGeoJSON(): FeatureCollection<Polygon | Point> {
  const features: Feature<Polygon | Point>[] = PROVINCES.map((p) => {
    const coords = PROVINCE_POLYGONS[p.id] || [];
    return {
      type: 'Feature',
      id: p.id,
      properties: {
        id: p.id,
        name: p.name,
        nameNe: p.nameNe,
        code: p.code,
        headquarters: p.headquarters,
        districtsCount: p.districtsCount,
        localLevelsCount: p.localLevelsCount,
        areaSqKm: p.areaSqKm,
        population: p.population,
      },
      geometry: {
        type: 'Polygon',
        coordinates: coords,
      },
    };
  });

  return {
    type: 'FeatureCollection',
    features,
  };
}

/**
 * Returns GeoJSON Feature for a specific province
 */
export function getProvinceGeoJSON(provinceId: number): Feature<Polygon | Point> | null {
  const p = PROVINCES.find((prov) => prov.id === provinceId);
  if (!p) return null;

  return {
    type: 'Feature',
    id: p.id,
    properties: {
      id: p.id,
      name: p.name,
      nameNe: p.nameNe,
      code: p.code,
      headquarters: p.headquarters,
      districtsCount: p.districtsCount,
      localLevelsCount: p.localLevelsCount,
      areaSqKm: p.areaSqKm,
      population: p.population,
    },
    geometry: {
      type: 'Polygon',
      coordinates: PROVINCE_POLYGONS[p.id] || [],
    },
  };
}

/**
 * Returns GeoJSON FeatureCollection of all Districts as Points (centroids) or bounding boxes
 */
export function getDistrictsGeoJSON(provinceId?: number): FeatureCollection<Point> {
  const list = provinceId
    ? DISTRICTS.filter((d) => d.provinceId === provinceId)
    : DISTRICTS;

  const features: Feature<Point>[] = list.map((d) => ({
    type: 'Feature',
    id: d.id,
    properties: {
      id: d.id,
      name: d.name,
      nameNe: d.nameNe,
      code: d.code,
      provinceId: d.provinceId,
      provinceName: PROVINCES.find((p) => p.id === d.provinceId)?.name || '',
      headquarters: d.headquarters,
      localLevelCount: d.localLevelCount,
      areaSqKm: d.areaSqKm,
      population: d.population,
    },
    geometry: {
      type: 'Point',
      coordinates: [d.centroid.longitude, d.centroid.latitude],
    },
  }));

  return {
    type: 'FeatureCollection',
    features,
  };
}

/**
 * Returns GeoJSON FeatureCollection of Local Levels as Point centroids
 */
export function getLocalLevelsGeoJSON(districtId?: number): FeatureCollection<Point> {
  const list = districtId
    ? LOCAL_LEVELS.filter((l) => l.districtId === districtId)
    : LOCAL_LEVELS;

  const features: Feature<Point>[] = list
    .filter((l) => l.centroid !== undefined)
    .map((l) => ({
      type: 'Feature',
      id: l.id,
      properties: {
        id: l.id,
        name: l.name,
        nameNe: l.nameNe,
        code: l.code,
        type: l.type,
        typeNameNe: l.typeNameNe,
        districtId: l.districtId,
        district: l.district,
        provinceId: l.provinceId,
        wardCount: l.wardCount,
        headquarters: l.headquarters,
      },
      geometry: {
        type: 'Point',
        coordinates: [l.centroid!.longitude, l.centroid!.latitude],
      },
    }));

  return {
    type: 'FeatureCollection',
    features,
  };
}
