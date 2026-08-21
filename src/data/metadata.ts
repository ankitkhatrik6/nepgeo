import type { DataSourceMetadata, DatasetMetadata } from '../types';

export const NEPAL_METADATA: DatasetMetadata = {
  name: 'nepgeo',
  version: '1.0.0',
  description: 'TypeScript-first geospatial and administrative data toolkit for Nepal',
  source: 'Government of Nepal Gazette, MoFAGA, Survey Department & NSO (CBS) Census 2021',
  sourceUrl: 'https://mofaga.gov.np',
  gazetteNotice: 'Nepal Gazette 2073-11-27 BS & Updates',
  censusYear: '2021 (2078 BS)',
  lastUpdated: '2025-01-01',
  license: 'MIT',
  author: 'nepgeo contributors',
  repository: 'https://github.com/nepgeo/nepgeo',
};

export const DATASET_METADATA: Record<string, DataSourceMetadata> = {
  administrative: {
    name: 'Nepal Federal Administrative Division 2017/2020',
    source: 'Ministry of Federal Affairs and General Administration (MoFAGA) & Government of Nepal Gazette',
    sourceUrl: 'https://mofaga.gov.np',
    gazetteDate: '2073-11-27 BS (March 10, 2017) & revisions',
    version: '1.4.0',
    lastUpdated: '2024-01-15',
  },
  census: {
    name: 'National Population and Housing Census 2021 (NPHC 2021 / 2078 BS)',
    source: 'National Statistics Office (NSO) / Central Bureau of Statistics (CBS), Government of Nepal',
    sourceUrl: 'https://censusnepal.cbs.gov.np',
    censusYear: 2021,
    version: '2021.1',
    lastUpdated: '2023-06-30',
  },
  geospatial: {
    name: 'Administrative Boundaries and Centroids of Nepal (WGS84)',
    source: 'Survey Department of Nepal & Open Data Nepal Geospatial Archive',
    sourceUrl: 'http://dos.gov.np',
    version: '2.2.0',
    lastUpdated: '2024-03-01',
  },
  postal: {
    name: 'Postal Code Directory of Nepal',
    source: 'General Post Office, Postal Services Department, Government of Nepal',
    sourceUrl: 'https://gpo.gov.np/postalcode',
    version: '2023.1',
    lastUpdated: '2023-11-20',
  }
};

export const NEPAL_SUMMARY = {
  country: 'Nepal',
  countryNe: 'नेपाल',
  officialName: 'Federal Democratic Republic of Nepal',
  officialNameNe: 'सङ्घीय लोकतान्त्रिक गणतन्त्र नेपाल',
  isoCodeAlpha2: 'NP',
  isoCodeAlpha3: 'NPL',
  numericCode: '524',
  callingCode: '+977',
  currency: 'NPR',
  currencySymbol: 'रू',
  timeZone: 'Asia/Kathmandu (UTC+05:45)',
  areaSqKm: 147516,
  population2021: 29164578,
  provincesCount: 7,
  districtsCount: 77,
  localLevelsCount: 753,
  localLevelBreakdown: {
    metropolitan: 6,
    subMetropolitan: 11,
    municipality: 276,
    ruralMunicipality: 460,
  },
  wardsCount: 6743,
  bbox: {
    minLongitude: 80.0586,
    minLatitude: 26.3477,
    maxLongitude: 88.2015,
    maxLatitude: 30.4470,
  },
  centroid: {
    latitude: 28.3949,
    longitude: 84.1240,
  },
};
