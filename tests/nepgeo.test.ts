import { describe, it, expect } from 'vitest';
import { Nepal, PROVINCES, DISTRICTS, LOCAL_LEVELS } from '../src/index';

describe('nepgeo - Nepal Geospatial Toolkit', () => {
  describe('Provinces API', () => {
    it('should return all 7 provinces', () => {
      const provinces = Nepal.provinces();
      expect(provinces).toHaveLength(7);
      expect(provinces.map((p) => p.id)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    });

    it('should retrieve province by numerical ID', () => {
      const p3 = Nepal.getProvince(3);
      expect(p3).not.toBeNull();
      expect(p3?.name).toBe('Bagmati Province');
      expect(p3?.headquarters).toBe('Hetauda');
    });

    it('should retrieve province by English or Nepali name or code', () => {
      const gandaki = Nepal.getProvince('Gandaki');
      expect(gandaki?.id).toBe(4);

      const koshi = Nepal.getProvince('कोशी');
      expect(koshi?.id).toBe(1);

      const lumbini = Nepal.getProvince('lumbini');
      expect(lumbini?.id).toBe(5);
    });

    it('should return null for invalid province identifier', () => {
      expect(Nepal.getProvince(99)).toBeNull();
      expect(Nepal.getProvince('Atlantis')).toBeNull();
    });
  });

  describe('Districts API', () => {
    it('should return all 77 districts', () => {
      const districts = Nepal.districts();
      expect(districts).toHaveLength(77);
    });

    it('should filter districts by province', () => {
      const bagmatiDistricts = Nepal.districts(3);
      expect(bagmatiDistricts).toHaveLength(13);

      const madheshDistricts = Nepal.districts('Madhesh');
      expect(madheshDistricts).toHaveLength(8);
    });

    it('should retrieve district by name (English or Devanagari)', () => {
      const ktm = Nepal.getDistrict('Kathmandu');
      expect(ktm).not.toBeNull();
      expect(ktm?.id).toBe(30);
      expect(ktm?.provinceId).toBe(3);
      expect(ktm?.headquarters).toBe('Kathmandu');

      const ktmNe = Nepal.getDistrict('काठमाडौँ');
      expect(ktmNe?.id).toBe(30);

      const jhapa = Nepal.getDistrict('Jhapa');
      expect(jhapa?.provinceId).toBe(1);
    });
  });

  describe('Local Levels API', () => {
    it('should return all 753 local levels of Nepal', () => {
      const all = Nepal.localLevels();
      expect(all.length).toBe(753);
    });

    it('should filter local levels by district or type', () => {
      const ktmLocal = Nepal.localLevels({ district: 'Kathmandu' });
      expect(ktmLocal).toHaveLength(11);

      const metros = Nepal.localLevels({ type: 'metropolitan' });
      expect(metros).toHaveLength(6);
      expect(metros.map((m) => m.name)).toContain('Kathmandu');
      expect(metros.map((m) => m.name)).toContain('Lalitpur');
      expect(metros.map((m) => m.name)).toContain('Pokhara');
      expect(metros.map((m) => m.name)).toContain('Bharatpur');
      expect(metros.map((m) => m.name)).toContain('Biratnagar');
      expect(metros.map((m) => m.name)).toContain('Birgunj');
    });

    it('should retrieve municipality and rural municipality by name', () => {
      const tokha = Nepal.getMunicipality('Tokha');
      expect(tokha).not.toBeNull();
      expect(tokha?.name).toBe('Tokha');
      expect(tokha?.wardCount).toBe(11);

      const rural = Nepal.getRuralMunicipality('Helambu');
      expect(rural).not.toBeNull();
      expect(rural?.district).toBe('Sindhupalchok');
    });
  });

  describe('Wards API', () => {
    it('should retrieve specific ward for a local level', () => {
      const ward5 = Nepal.getWard('Tokha', 5);
      expect(ward5).not.toBeNull();
      expect(ward5?.wardNumber).toBe(5);
      expect(ward5?.localLevel).toBe('Tokha');
      expect(ward5?.district).toBe('Kathmandu');
      expect(ward5?.provinceId).toBe(3);
    });

    it('should return null for out-of-range ward number', () => {
      const invalidWard = Nepal.getWard('Tokha', 99);
      expect(invalidWard).toBeNull();
    });

    it('should retrieve list of all wards for a local level', () => {
      const wards = Nepal.getWards('Kathmandu');
      expect(wards).toHaveLength(32);
      expect(wards[0].wardNumber).toBe(1);
      expect(wards[31].wardNumber).toBe(32);
    });
  });

  describe('Search & Fuzzy API', () => {
    it('should search by English name', () => {
      const results = Nepal.search('Kathmandu');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].item.name).toMatch(/Kathmandu/i);
    });

    it('should search by Nepali Devanagari name', () => {
      const results = Nepal.search('काठमाडौँ');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].item.nameNe).toBe('काठमाडौँ');
    });

    it('should support filtering search by level', () => {
      const provinceResults = Nepal.search('Koshi', { level: 'province' });
      expect(provinceResults.every((r) => r.level === 'province')).toBe(true);
    });
  });

  describe('Hierarchy and Nearest Geospatial Queries', () => {
    it('should retrieve full hierarchy for a local level', () => {
      const hierarchy = Nepal.getHierarchy('Tokha');
      expect(hierarchy).not.toBeNull();
      expect(hierarchy?.province.name).toBe('Bagmati Province');
      expect(hierarchy?.district?.name).toBe('Kathmandu');
      expect(hierarchy?.localLevel?.name).toBe('Tokha');
    });

    it('should find the nearest district given coordinates', () => {
      // Near Kathmandu Valley center
      const nearest = Nepal.findNearest({ latitude: 27.7172, longitude: 85.3240 });
      expect(nearest).not.toBeNull();
      expect(nearest?.item.name).toBe('Kathmandu');
      expect(nearest?.distanceKm).toBeLessThan(5);
    });
  });

  describe('GeoJSON & Statistics', () => {
    it('should return valid GeoJSON for Nepal country boundary', () => {
      const geojson = Nepal.getNepalGeoJSON();
      expect(geojson.type).toBe('Feature');
      expect(geojson.properties?.name).toBe('Nepal');
      expect(geojson.geometry.type).toBe('Polygon');
    });

    it('should return valid GeoJSON for Provinces', () => {
      const fc = Nepal.getProvincesGeoJSON();
      expect(fc.type).toBe('FeatureCollection');
      expect(fc.features).toHaveLength(7);
    });

    it('should return accurate nationwide statistics', () => {
      const stats = Nepal.stats();
      expect(stats.provincesCount).toBe(7);
      expect(stats.districtsCount).toBe(77);
      expect(stats.localLevelsCount).toBe(753);
      expect(stats.metropolitansCount).toBe(6);
      expect(stats.subMetropolitansCount).toBe(11);
      expect(stats.totalWardsCount).toBeGreaterThan(6500);
    });
  });

  describe('Postal Codes & Tree Structures', () => {
    it('should return postal codes for a district', () => {
      const ktmPostal = Nepal.postalCodes('Kathmandu');
      expect(ktmPostal.length).toBeGreaterThan(0);
      expect(ktmPostal.some((p) => p.postalCode === '44600')).toBe(true);
    });

    it('should lookup postal code by code or post office', () => {
      const found = Nepal.getPostalCode('44600');
      expect(found).not.toBeNull();
      expect(found?.district).toBe('Kathmandu');
    });

    it('should build hierarchical tree structures', () => {
      const tree = Nepal.getCountryTree();
      expect(tree.provinces).toHaveLength(7);
      expect(tree.provinces[0].districts.length).toBeGreaterThan(0);

      const bagmatiTree = Nepal.getProvinceTree('Bagmati');
      expect(bagmatiTree?.districts).toHaveLength(13);
      expect(bagmatiTree?.districts.find((d) => d.name === 'Kathmandu')?.localLevels).toHaveLength(11);
    });

    it('should expose accurate dataset metadata', () => {
      expect(Nepal.metadata).toBeDefined();
      expect(Nepal.metadata.name).toBe('nepgeo');
      expect(Nepal.metadata.license).toBe('MIT');
    });
  });
});
