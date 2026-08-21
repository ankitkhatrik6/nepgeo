import type { LocalLevel } from '../../types';

export const PROVINCE_3_LOCAL_LEVELS: LocalLevel[] = [
  // Kathmandu (District 30) - 11 local levels (1 Metro, 10 Municipalities)
  { id: 374, name: 'Kathmandu', code: 'kathmandu', nameNe: 'काठमाडौँ', type: 'metropolitan', typeNameNe: 'महानगरपालिका', districtId: 30, district: 'Kathmandu', provinceId: 3, wardCount: 32, headquarters: 'Kathmandu', centroid: { latitude: 27.7172, longitude: 85.3240 } },
  { id: 375, name: 'Tokha', code: 'tokha', nameNe: 'टोखा', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 30, district: 'Kathmandu', provinceId: 3, wardCount: 11, headquarters: 'Tokha', centroid: { latitude: 27.7650, longitude: 85.3340 } },
  { id: 376, name: 'Budhanilkantha', code: 'budhanilkantha', nameNe: 'बुढानीलकण्ठ', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 30, district: 'Kathmandu', provinceId: 3, wardCount: 13, headquarters: 'Hattigauda', centroid: { latitude: 27.7780, longitude: 85.3620 } },
  { id: 377, name: 'Tarakeshwar', code: 'tarakeshwar', nameNe: 'तारकेश्वर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 30, district: 'Kathmandu', provinceId: 3, wardCount: 11, headquarters: 'Dharmasthali' },
  { id: 378, name: 'Gokarneshwar', code: 'gokarneshwar', nameNe: 'गोकर्णेश्वर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 30, district: 'Kathmandu', provinceId: 3, wardCount: 9, headquarters: 'Jorpati' },
  { id: 379, name: 'Nagarjun', code: 'nagarjun', nameNe: 'नागार्जुन', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 30, district: 'Kathmandu', provinceId: 3, wardCount: 10, headquarters: 'Sitapaila' },
  { id: 380, name: 'Chandragiri', code: 'chandragiri', nameNe: 'चन्द्रागिरी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 30, district: 'Kathmandu', provinceId: 3, wardCount: 15, headquarters: 'Balambu' },
  { id: 381, name: 'Kirtipur', code: 'kirtipur', nameNe: 'कीर्तिपुर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 30, district: 'Kathmandu', provinceId: 3, wardCount: 10, headquarters: 'Kirtipur' },
  { id: 382, name: 'Kageshwari Manohara', code: 'kageshwari_manohara', nameNe: 'कागेश्वरी मनोहरा', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 30, district: 'Kathmandu', provinceId: 3, wardCount: 9, headquarters: 'Thali' },
  { id: 383, name: 'Shankharapur', code: 'shankharapur', nameNe: 'शङ्खरापुर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 30, district: 'Kathmandu', provinceId: 3, wardCount: 9, headquarters: 'Sankhu' },
  { id: 384, name: 'Dakshinkali', code: 'dakshinkali', nameNe: 'दक्षिणकाली', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 30, district: 'Kathmandu', provinceId: 3, wardCount: 9, headquarters: 'Pharping' },

  // Lalitpur (District 28) - 6 local levels (1 Metro, 2 Munis, 3 Rural Munis)
  { id: 385, name: 'Lalitpur', code: 'lalitpur', nameNe: 'ललितपुर', type: 'metropolitan', typeNameNe: 'महानगरपालिका', districtId: 28, district: 'Lalitpur', provinceId: 3, wardCount: 29, headquarters: 'Pulchowk', centroid: { latitude: 27.6766, longitude: 85.3160 } },
  { id: 386, name: 'Mahalaxmi', code: 'mahalaxmi_lalitpur', nameNe: 'महालक्ष्मी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 28, district: 'Lalitpur', provinceId: 3, wardCount: 10, headquarters: 'Imadol' },
  { id: 387, name: 'Godawari', code: 'godawari_lalitpur', nameNe: 'गोदावरी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 28, district: 'Lalitpur', provinceId: 3, wardCount: 14, headquarters: 'Bajrabarahi' },
  { id: 388, name: 'Konjyosom', code: 'konjyosom', nameNe: 'कोन्ज्योसोम', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 28, district: 'Lalitpur', provinceId: 3, wardCount: 5, headquarters: 'Chaughare' },
  { id: 389, name: 'Bagmati', code: 'bagmati_rural_lalitpur', nameNe: 'बागमती', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 28, district: 'Lalitpur', provinceId: 3, wardCount: 7, headquarters: 'Bhattedanda' },
  { id: 390, name: 'Mahankal', code: 'mahankal', nameNe: 'महाङ्काल', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 28, district: 'Lalitpur', provinceId: 3, wardCount: 6, headquarters: 'Gotikhel' },

  // Bhaktapur (District 29) - 4 local levels (4 Municipalities)
  { id: 391, name: 'Bhaktapur', code: 'bhaktapur', nameNe: 'भक्तपुर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 29, district: 'Bhaktapur', provinceId: 3, wardCount: 10, headquarters: 'Bhaktapur' },
  { id: 392, name: 'Madhyapur Thimi', code: 'madhyapur_thimi', nameNe: 'मध्यपुर थिमी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 29, district: 'Bhaktapur', provinceId: 3, wardCount: 9, headquarters: 'Thimi' },
  { id: 393, name: 'Suryabinayak', code: 'suryabinayak', nameNe: 'सूर्यविनायक', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 29, district: 'Bhaktapur', provinceId: 3, wardCount: 10, headquarters: 'Katunje' },
  { id: 394, name: 'Changunarayan', code: 'changunarayan', nameNe: 'चाँगुनारायण', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 29, district: 'Bhaktapur', provinceId: 3, wardCount: 9, headquarters: 'Kharipati' },

  // Chitwan (District 35) - 7 local levels (1 Metro, 5 Munis, 1 Rural Muni)
  { id: 395, name: 'Bharatpur', code: 'bharatpur', nameNe: 'भरतपुर', type: 'metropolitan', typeNameNe: 'महानगरपालिका', districtId: 35, district: 'Chitwan', provinceId: 3, wardCount: 29, headquarters: 'Bharatpur', centroid: { latitude: 27.6800, longitude: 84.4300 } },
  { id: 396, name: 'Ratnanagar', code: 'ratnanagar', nameNe: 'रत्ननगर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 35, district: 'Chitwan', provinceId: 3, wardCount: 16, headquarters: 'Ratnanagar' },
  { id: 397, name: 'Khairahani', code: 'khairahani', nameNe: 'खैरहनी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 35, district: 'Chitwan', provinceId: 3, wardCount: 13, headquarters: 'Khairahani' },
  { id: 398, name: 'Rapti', code: 'rapti_chitwan', nameNe: 'राप्ती', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 35, district: 'Chitwan', provinceId: 3, wardCount: 13, headquarters: 'Bhandara' },
  { id: 399, name: 'Kalika', code: 'kalika_chitwan', nameNe: 'कालिका', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 35, district: 'Chitwan', provinceId: 3, wardCount: 11, headquarters: 'Redcross Chowk' },
  { id: 400, name: 'Madi', code: 'madi_chitwan', nameNe: 'माडी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 35, district: 'Chitwan', provinceId: 3, wardCount: 9, headquarters: 'Basantapur' },
  { id: 401, name: 'Ichhyakamana', code: 'ichhyakamana', nameNe: 'इच्छाकामना', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 35, district: 'Chitwan', provinceId: 3, wardCount: 7, headquarters: 'Kurintar' },

  // Makwanpur (District 34) - 10 local levels (1 Sub-metro, 1 Muni, 8 Rural Munis)
  { id: 402, name: 'Hetauda', code: 'hetauda', nameNe: 'हेटौँडा', type: 'sub_metropolitan', typeNameNe: 'उपमहानगरपालिका', districtId: 34, district: 'Makwanpur', provinceId: 3, wardCount: 19, headquarters: 'Hetauda', centroid: { latitude: 27.4286, longitude: 85.0336 } },
  { id: 403, name: 'Thaha', code: 'thaha', nameNe: 'थाहा', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 34, district: 'Makwanpur', provinceId: 3, wardCount: 12, headquarters: 'Palung' },
  { id: 404, name: 'Bhimphedi', code: 'bhimphedi', nameNe: 'भीमफेदी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 34, district: 'Makwanpur', provinceId: 3, wardCount: 9, headquarters: 'Bhimphedi' },
  { id: 405, name: 'Makawanpurgadhi', code: 'makawanpurgadhi', nameNe: 'मकवानपुरगढी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 34, district: 'Makwanpur', provinceId: 3, wardCount: 8, headquarters: 'Makawanpurgadhi' },
  { id: 406, name: 'Manahari', code: 'manahari', nameNe: 'मनहरी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 34, district: 'Makwanpur', provinceId: 3, wardCount: 9, headquarters: 'Manahari' },
  { id: 407, name: 'Raksirang', code: 'raksirang', nameNe: 'राक्सिराङ्ग', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 34, district: 'Makwanpur', provinceId: 3, wardCount: 9, headquarters: 'Chainpur' },
  { id: 408, name: 'Bakaiya', code: 'bakaiya', nameNe: 'बकैया', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 34, district: 'Makwanpur', provinceId: 3, wardCount: 12, headquarters: 'Chhatiwan' },
  { id: 409, name: 'Bagmati', code: 'bagmati_makwanpur', nameNe: 'बागमती', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 34, district: 'Makwanpur', provinceId: 3, wardCount: 9, headquarters: 'Jhurjhure' },
  { id: 410, name: 'Kailash', code: 'kailash', nameNe: 'कैलाश', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 34, district: 'Makwanpur', provinceId: 3, wardCount: 10, headquarters: 'Kalikatar' },
  { id: 411, name: 'Indrasarowar', code: 'indrasarowar', nameNe: 'इन्द्रसरोवर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 34, district: 'Makwanpur', provinceId: 3, wardCount: 5, headquarters: 'Kulekhani' },

  // Kavrepalanchok (District 27) - 13 local levels
  { id: 412, name: 'Dhulikhel', code: 'dhulikhel', nameNe: 'धुलिखेल', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 12, headquarters: 'Dhulikhel' },
  { id: 413, name: 'Banepa', code: 'banepa', nameNe: 'बनेपा', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 14, headquarters: 'Banepa' },
  { id: 414, name: 'Panauti', code: 'panauti', nameNe: 'पनौती', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 12, headquarters: 'Panauti' },
  { id: 415, name: 'Panchkhal', code: 'panchkhal', nameNe: 'पाँचखाल', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 13, headquarters: 'Panchkhal' },
  { id: 416, name: 'Namobuddha', code: 'namobuddha', nameNe: 'नमोबुद्ध', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 11, headquarters: 'Bhakunde Besi' },
  { id: 417, name: 'Mandandeupur', code: 'mandandeupur', nameNe: 'मण्डनदेउपुर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 12, headquarters: 'Mahadevsthan' },
  { id: 418, name: 'Khani Khola', code: 'khani_khola', nameNe: 'खानीखोला', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 7, headquarters: 'Salmedanda' },
  { id: 419, name: 'Chauri Deurali', code: 'chauri_deurali', nameNe: 'चौंरीदेउराली', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 9, headquarters: 'Dhuskun' },
  { id: 420, name: 'Temal', code: 'temal', nameNe: 'तेमाल', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 9, headquarters: 'Pokhari Narayansthan' },
  { id: 421, name: 'Bethanchowk', code: 'bethanchowk', nameNe: 'बेथानचोक', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 6, headquarters: 'Dhungkharka' },
  { id: 422, name: 'Bhumlu', code: 'bhumlu', nameNe: 'भुम्लु', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 10, headquarters: 'Salle' },
  { id: 423, name: 'Mahabharat', code: 'mahabharat', nameNe: 'महाभारत', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 8, headquarters: 'Devitar' },
  { id: 424, name: 'Roshi', code: 'roshi', nameNe: 'रोशी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 27, district: 'Kavrepalanchok', provinceId: 3, wardCount: 12, headquarters: 'Katunje' },

  // Sindhupalchok (District 26) - 12 local levels
  { id: 425, name: 'Chautara Sangachokgadhi', code: 'chautara_sangachokgadhi', nameNe: 'चौतारा साँगाचोकगढी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 26, district: 'Sindhupalchok', provinceId: 3, wardCount: 14, headquarters: 'Chautara' },
  { id: 426, name: 'Bahrabise', code: 'bahrabise', nameNe: 'बाह्रबिसे', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 26, district: 'Sindhupalchok', provinceId: 3, wardCount: 9, headquarters: 'Bahrabise' },
  { id: 427, name: 'Melamchi', code: 'melamchi', nameNe: 'मेलम्ची', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 26, district: 'Sindhupalchok', provinceId: 3, wardCount: 13, headquarters: 'Melamchi' },
  { id: 428, name: 'Indrawati', code: 'indrawati', nameNe: 'इन्द्रावती', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 26, district: 'Sindhupalchok', provinceId: 3, wardCount: 12, headquarters: 'Nawalpur' },
  { id: 429, name: 'Jugal', code: 'jugal', nameNe: 'जुगल', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 26, district: 'Sindhupalchok', provinceId: 3, wardCount: 7, headquarters: 'Baramchi' },
  { id: 430, name: 'Panchpokhari Thangpal', code: 'panchpokhari_thangpal', nameNe: 'पाँचपोखरी थाङपाल', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 26, district: 'Sindhupalchok', provinceId: 3, wardCount: 8, headquarters: 'Thangpalkot' },
  { id: 431, name: 'Balefi', code: 'balefi', nameNe: 'बलेफी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 26, district: 'Sindhupalchok', provinceId: 3, wardCount: 8, headquarters: 'Khadichaur' },
  { id: 432, name: 'Bhotekoshi', code: 'bhotekoshi', nameNe: 'भोटेकोशी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 26, district: 'Sindhupalchok', provinceId: 3, wardCount: 5, headquarters: 'Tatopani' },
  { id: 433, name: 'Lisankhu Pakhar', code: 'lisankhu_pakhar', nameNe: 'लिसङ्खु पाखर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 26, district: 'Sindhupalchok', provinceId: 3, wardCount: 7, headquarters: 'Attarpur' },
  { id: 434, name: 'Sunkoshi', code: 'sunkoshi_sindhupalchok', nameNe: 'सुनकोशी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 26, district: 'Sindhupalchok', provinceId: 3, wardCount: 7, headquarters: 'Pangretar' },
  { id: 435, name: 'Helambu', code: 'helambu', nameNe: 'हेलम्बु', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 26, district: 'Sindhupalchok', provinceId: 3, wardCount: 7, headquarters: 'Helambu' },
  { id: 436, name: 'Tripurasundari', code: 'tripurasundari_sindhupalchok', nameNe: 'त्रिपुरासुन्दरी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 26, district: 'Sindhupalchok', provinceId: 3, wardCount: 6, headquarters: 'Piskar' },

  // Dolakha (District 25) - 9 local levels
  { id: 437, name: 'Bhimeshwar', code: 'bhimeshwar', nameNe: 'भीमेश्वर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 25, district: 'Dolakha', provinceId: 3, wardCount: 9, headquarters: 'Charikot' },
  { id: 438, name: 'Jiri', code: 'jiri', nameNe: 'जिरी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 25, district: 'Dolakha', provinceId: 3, wardCount: 9, headquarters: 'Jiri' },
  { id: 439, name: 'Kalinchok', code: 'kalinchok', nameNe: 'कालिञ्चोक', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 25, district: 'Dolakha', provinceId: 3, wardCount: 9, headquarters: 'Sunkhani' },
  { id: 440, name: 'Gaurishankar', code: 'gaurishankar', nameNe: 'गौरीशङ्कर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 25, district: 'Dolakha', provinceId: 3, wardCount: 9, headquarters: 'Suri' },
  { id: 441, name: 'Tamakoshi', code: 'tamakoshi', nameNe: 'तामाकोशी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 25, district: 'Dolakha', provinceId: 3, wardCount: 7, headquarters: 'Japhe' },
  { id: 442, name: 'Melung', code: 'melung', nameNe: 'मेलुङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 25, district: 'Dolakha', provinceId: 3, wardCount: 7, headquarters: 'Melung' },
  { id: 443, name: 'Bigu', code: 'bigu', nameNe: 'विगु', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 25, district: 'Dolakha', provinceId: 3, wardCount: 8, headquarters: 'Laduk' },
  { id: 444, name: 'Baiteshwar', code: 'baiteshwar', nameNe: 'बैतेश्वर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 25, district: 'Dolakha', provinceId: 3, wardCount: 8, headquarters: 'Padampu' },
  { id: 445, name: 'Sailung', code: 'sailung', nameNe: 'शैलुङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 25, district: 'Dolakha', provinceId: 3, wardCount: 8, headquarters: 'Katamji' },

  // Ramechhap (District 24) - 8 local levels
  { id: 446, name: 'Manthali', code: 'manthali', nameNe: 'मन्थली', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 24, district: 'Ramechhap', provinceId: 3, wardCount: 14, headquarters: 'Manthali' },
  { id: 447, name: 'Ramechhap', code: 'ramechhap_muni', nameNe: 'रामेछाप', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 24, district: 'Ramechhap', provinceId: 3, wardCount: 9, headquarters: 'Ramechhap' },
  { id: 448, name: 'Umakunda', code: 'umakunda', nameNe: 'उमाकुण्ड', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 24, district: 'Ramechhap', provinceId: 3, wardCount: 7, headquarters: 'Chyandanda' },
  { id: 449, name: 'Khandadevi', code: 'khandadevi', nameNe: 'खाँडादेवी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 24, district: 'Ramechhap', provinceId: 3, wardCount: 9, headquarters: 'Tokarpur' },
  { id: 450, name: 'Gokulganga', code: 'gokulganga', nameNe: 'गोकुलगङ्गा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 24, district: 'Ramechhap', provinceId: 3, wardCount: 6, headquarters: 'Rasnalu' },
  { id: 451, name: 'Doramba Sailung', code: 'doramba_sailung', nameNe: 'दोरम्बा शैलुङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 24, district: 'Ramechhap', provinceId: 3, wardCount: 7, headquarters: 'Doramba' },
  { id: 452, name: 'Likhu Tamakoshi', code: 'likhu_tamakoshi', nameNe: 'लिखु तामाकोशी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 24, district: 'Ramechhap', provinceId: 3, wardCount: 7, headquarters: 'Dhobi' },
  { id: 453, name: 'Sunapati', code: 'sunapati', nameNe: 'सुनापती', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 24, district: 'Ramechhap', provinceId: 3, wardCount: 5, headquarters: 'Hiledevi' },

  // Sindhuli (District 23) - 9 local levels
  { id: 454, name: 'Kamalamai', code: 'kamalamai', nameNe: 'कमलामाई', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 23, district: 'Sindhuli', provinceId: 3, wardCount: 14, headquarters: 'Sindhulimadhi' },
  { id: 455, name: 'Dudhauli', code: 'dudhauli', nameNe: 'दुधौली', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 23, district: 'Sindhuli', provinceId: 3, wardCount: 14, headquarters: 'Dudhauli' },
  { id: 456, name: 'Golanjor', code: 'golanjor', nameNe: 'गोलन्जोर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 23, district: 'Sindhuli', provinceId: 3, wardCount: 7, headquarters: 'Gwaltar' },
  { id: 457, name: 'Ghyanglekh', code: 'ghyanglekh', nameNe: 'घ्याङलेख', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 23, district: 'Sindhuli', provinceId: 3, wardCount: 5, headquarters: 'Hayantar' },
  { id: 458, name: 'Tinpatan', code: 'tinpatan', nameNe: 'तीनपाटन', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 23, district: 'Sindhuli', provinceId: 3, wardCount: 11, headquarters: 'Lampantar' },
  { id: 459, name: 'Phikkal', code: 'phikkal', nameNe: 'फिक्कल', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 23, district: 'Sindhuli', provinceId: 3, wardCount: 6, headquarters: 'Khadadevi' },
  { id: 460, name: 'Marin', code: 'marin', nameNe: 'मरिण', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 23, district: 'Sindhuli', provinceId: 3, wardCount: 7, headquarters: 'Kapilakot' },
  { id: 461, name: 'Sunkoshi', code: 'sunkoshi_sindhuli', nameNe: 'सुनकोशी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 23, district: 'Sindhuli', provinceId: 3, wardCount: 7, headquarters: 'Ramtar' },
  { id: 462, name: 'Hariharpurgadhi', code: 'hariharpurgadhi', nameNe: 'हरिहरपुरगढी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 23, district: 'Sindhuli', provinceId: 3, wardCount: 8, headquarters: 'Jhanjhane' },

  // Nuwakot (District 31) - 12 local levels
  { id: 463, name: 'Bidur', code: 'bidur', nameNe: 'विदुर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 31, district: 'Nuwakot', provinceId: 3, wardCount: 13, headquarters: 'Bidur' },
  { id: 464, name: 'Belkotgadhi', code: 'belkotgadhi', nameNe: 'बेलकोटगढी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 31, district: 'Nuwakot', provinceId: 3, wardCount: 13, headquarters: 'Baghbhanjyang' },
  { id: 465, name: 'Kakani', code: 'kakani', nameNe: 'ककनी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 31, district: 'Nuwakot', provinceId: 3, wardCount: 8, headquarters: 'Ranipauwa' },
  { id: 466, name: 'Kispang', code: 'kispang', nameNe: 'किस्पाङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 31, district: 'Nuwakot', provinceId: 3, wardCount: 5, headquarters: 'Kahule' },
  { id: 467, name: 'Tadi', code: 'tadi', nameNe: 'तादी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 31, district: 'Nuwakot', provinceId: 3, wardCount: 6, headquarters: 'Kharanitar' },
  { id: 468, name: 'Tarakeshwor', code: 'tarakeshwor_nuwakot', nameNe: 'तारकेश्वर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 31, district: 'Nuwakot', provinceId: 3, wardCount: 6, headquarters: 'Dangsing' },
  { id: 469, name: 'Dupcheshwar', code: 'dupcheshwar', nameNe: 'दुप्चेश्वर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 31, district: 'Nuwakot', provinceId: 3, wardCount: 7, headquarters: 'Samundratar' },
  { id: 470, name: 'Panchakanya', code: 'panchakanya', nameNe: 'पञ्चकन्या', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 31, district: 'Nuwakot', provinceId: 3, wardCount: 5, headquarters: 'Lakuri' },
  { id: 471, name: 'Myagang', code: 'myagang', nameNe: 'म्यागङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 31, district: 'Nuwakot', provinceId: 3, wardCount: 6, headquarters: 'Samari' },
  { id: 472, name: 'Shivapuri', code: 'shivapuri', nameNe: 'शिवपुरी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 31, district: 'Nuwakot', provinceId: 3, wardCount: 8, headquarters: 'Sherabagar' },
  { id: 473, name: 'Suryagadhi', code: 'suryagadhi', nameNe: 'सूर्यगढी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 31, district: 'Nuwakot', provinceId: 3, wardCount: 5, headquarters: 'Chaur' },
  { id: 474, name: 'Likhu', code: 'likhu_nuwakot', nameNe: 'लिखु', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 31, district: 'Nuwakot', provinceId: 3, wardCount: 6, headquarters: 'Chhaughare' },

  // Dhading (District 33) - 13 local levels
  { id: 475, name: 'Nilakantha', code: 'nilakantha', nameNe: 'नीलकण्ठ', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 14, headquarters: 'Dhading Besi' },
  { id: 476, name: 'Dhunibeshi', code: 'dhunibeshi', nameNe: 'धुनीबेँसी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 9, headquarters: 'Khanikhola' },
  { id: 477, name: 'Khaniyabas', code: 'khaniyabas', nameNe: 'खनियाबास', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 5, headquarters: 'Darkha' },
  { id: 478, name: 'Gajuri', code: 'gajuri', nameNe: 'गजुरी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 8, headquarters: 'Gajuri' },
  { id: 479, name: 'Galchhi', code: 'galchhi', nameNe: 'गलछी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 8, headquarters: 'Baireni' },
  { id: 480, name: 'Gangajamuna', code: 'gangajamuna', nameNe: 'गङ्गाजमुना', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 7, headquarters: 'Phulkharka' },
  { id: 481, name: 'Jwalamukhi', code: 'jwalamukhi', nameNe: 'ज्वालामुखी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 7, headquarters: 'Chainpur' },
  { id: 482, name: 'Thakre', code: 'thakre', nameNe: 'थाक्रे', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 11, headquarters: 'Mahadevbesi' },
  { id: 483, name: 'Netrawati Dabjong', code: 'netrawati_dabjong', nameNe: 'नेत्रावती डबजोङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 5, headquarters: 'Semjong' },
  { id: 484, name: 'Benighat Rorang', code: 'benighat_rorang', nameNe: 'बेनीघाट रोराङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 10, headquarters: 'Bishaltar' },
  { id: 485, name: 'Ruby Valley', code: 'ruby_valley', nameNe: 'रुवी भ्याली', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 6, headquarters: 'Sertung' },
  { id: 486, name: 'Siddhalek', code: 'siddhalek', nameNe: 'सिद्धलेक', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 7, headquarters: 'Bungchung' },
  { id: 487, name: 'Tripurasundari', code: 'tripurasundari_dhading', nameNe: 'त्रिपुरासुन्दरी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 33, district: 'Dhading', provinceId: 3, wardCount: 7, headquarters: 'Salyantar' },

  // Rasuwa (District 32) - 5 local levels
  { id: 488, name: 'Uttargaya', code: 'uttargaya', nameNe: 'उत्तरगया', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 32, district: 'Rasuwa', provinceId: 3, wardCount: 5, headquarters: 'Laharepauwa' },
  { id: 489, name: 'Kalika', code: 'kalika_rasuwa', nameNe: 'कालिका', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 32, district: 'Rasuwa', provinceId: 3, wardCount: 5, headquarters: 'Dhaibung' },
  { id: 490, name: 'Gosaikunda', code: 'gosaikunda', nameNe: 'गोसाइँकुण्ड', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 32, district: 'Rasuwa', provinceId: 3, wardCount: 6, headquarters: 'Syafru' },
  { id: 491, name: 'Naukunda', code: 'naukunda', nameNe: 'नौकुण्ड', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 32, district: 'Rasuwa', provinceId: 3, wardCount: 6, headquarters: 'Saramthali' },
  { id: 492, name: 'Aamachhodingmo', code: 'aamachhodingmo', nameNe: 'आमाछोदिङमो', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 32, district: 'Rasuwa', provinceId: 3, wardCount: 5, headquarters: 'Goljung' },
];
