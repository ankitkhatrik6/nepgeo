import type { LocalLevel } from '../../types';

export const PROVINCE_4_LOCAL_LEVELS: LocalLevel[] = [
  // Kaski (District 40) - 5 local levels (1 Metro, 4 Rural Munis)
  { id: 493, name: 'Pokhara', code: 'pokhara', nameNe: 'पोखरा', type: 'metropolitan', typeNameNe: 'महानगरपालिका', districtId: 40, district: 'Kaski', provinceId: 4, wardCount: 33, headquarters: 'Pokhara', centroid: { latitude: 28.2096, longitude: 83.9856 } },
  { id: 494, name: 'Annapurna', code: 'annapurna_kaski', nameNe: 'अन्नपूर्ण', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 40, district: 'Kaski', provinceId: 4, wardCount: 11, headquarters: 'Machhapuchhre' },
  { id: 495, name: 'Machhapuchhre', code: 'machhapuchhre', nameNe: 'माछापुच्छ्रे', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 40, district: 'Kaski', provinceId: 4, wardCount: 9, headquarters: 'Lahachok' },
  { id: 496, name: 'Madi', code: 'madi_kaski', nameNe: 'मादी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 40, district: 'Kaski', provinceId: 4, wardCount: 12, headquarters: 'Bahundanda' },
  { id: 497, name: 'Rupa', code: 'rupa', nameNe: 'रूपा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 40, district: 'Kaski', provinceId: 4, wardCount: 7, headquarters: 'Bhangara' },

  // Gorkha (District 36) - 11 local levels
  { id: 498, name: 'Gorkha', code: 'gorkha_muni', nameNe: 'गोरखा', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 36, district: 'Gorkha', provinceId: 4, wardCount: 14, headquarters: 'Gorkha' },
  { id: 499, name: 'Palungtar', code: 'palungtar', nameNe: 'पालुङटार', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 36, district: 'Gorkha', provinceId: 4, wardCount: 10, headquarters: 'Palungtar' },
  { id: 500, name: 'Sulikot', code: 'barpak_sulikot', nameNe: 'बारपाक सुलीकोट', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 36, district: 'Gorkha', provinceId: 4, wardCount: 8, headquarters: 'Takukot' },
  { id: 501, name: 'Siranchok', code: 'siranchok', nameNe: 'सिरानचोक', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 36, district: 'Gorkha', provinceId: 4, wardCount: 8, headquarters: 'Chhoprak' },
  { id: 502, name: 'Ajirkot', code: 'ajirkot', nameNe: 'अजिरकोट', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 36, district: 'Gorkha', provinceId: 4, wardCount: 5, headquarters: 'Bhaluswara' },
  { id: 503, name: 'Aarughat', code: 'aarughat', nameNe: 'आरूघाट', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 36, district: 'Gorkha', provinceId: 4, wardCount: 10, headquarters: 'Aarughat' },
  { id: 504, name: 'Gandaki', code: 'gandaki_gorkha', nameNe: 'गण्डकी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 36, district: 'Gorkha', provinceId: 4, wardCount: 8, headquarters: 'Bhumpalichok' },
  { id: 505, name: 'Chum Nubri', code: 'chum_nubri', nameNe: 'चुम नुव्री', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 36, district: 'Gorkha', provinceId: 4, wardCount: 7, headquarters: 'Sirdibas' },
  { id: 506, name: 'Dharche', code: 'dharche', nameNe: 'धार्चे', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 36, district: 'Gorkha', provinceId: 4, wardCount: 7, headquarters: 'Gumda' },
  { id: 507, name: 'Bhimsen Thapa', code: 'bhimsen_thapa', nameNe: 'भीमसेनथापा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 36, district: 'Gorkha', provinceId: 4, wardCount: 8, headquarters: 'Khanchok' },
  { id: 508, name: 'Shahid Lakhan', code: 'shahid_lakhan', nameNe: 'शहिद लखन', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 36, district: 'Gorkha', provinceId: 4, wardCount: 9, headquarters: 'Ghairung' },

  // Lamjung (District 41) - 8 local levels
  { id: 509, name: 'Besisahar', code: 'besisahar', nameNe: 'बेसीसहर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 41, district: 'Lamjung', provinceId: 4, wardCount: 11, headquarters: 'Besisahar' },
  { id: 510, name: 'Sundarbazar', code: 'sundarbazar', nameNe: 'सुन्दरबजार', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 41, district: 'Lamjung', provinceId: 4, wardCount: 11, headquarters: 'Sundarbazar' },
  { id: 511, name: 'Rainas', code: 'rainas', nameNe: 'राइन्यास', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 41, district: 'Lamjung', provinceId: 4, wardCount: 10, headquarters: 'Tinkanya' },
  { id: 512, name: 'Madhya Nepal', code: 'madhya_nepal', nameNe: 'मध्यनेपाल', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 41, district: 'Lamjung', provinceId: 4, wardCount: 10, headquarters: 'Samabhajyang' },
  { id: 513, name: 'Kwaholasothar', code: 'kwaholasothar', nameNe: 'क्व्होलासोथार', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 41, district: 'Lamjung', provinceId: 4, wardCount: 9, headquarters: 'Maling' },
  { id: 514, name: 'Dudhpokhari', code: 'dudhpokhari', nameNe: 'दूधपोखरी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 41, district: 'Lamjung', provinceId: 4, wardCount: 6, headquarters: 'Gaunda' },
  { id: 515, name: 'Dordi', code: 'dordi', nameNe: 'दोर्दी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 41, district: 'Lamjung', provinceId: 4, wardCount: 9, headquarters: 'Naukharka' },
  { id: 516, name: 'Marsyangdi', code: 'marsyangdi', nameNe: 'मर्स्याङ्दी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 41, district: 'Lamjung', provinceId: 4, wardCount: 9, headquarters: 'Bhulbhule' },

  // Tanahun (District 42) - 10 local levels
  { id: 517, name: 'Byas', code: 'byas', nameNe: 'व्यास', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 42, district: 'Tanahun', provinceId: 4, wardCount: 14, headquarters: 'Damauli' },
  { id: 518, name: 'Shuklagandaki', code: 'shuklagandaki', nameNe: 'शुक्लागण्डकी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 42, district: 'Tanahun', provinceId: 4, wardCount: 12, headquarters: 'Dulegaunda' },
  { id: 519, name: 'Bhanu', code: 'bhanu', nameNe: 'भानु', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 42, district: 'Tanahun', provinceId: 4, wardCount: 13, headquarters: 'Phusretar' },
  { id: 520, name: 'Bhimad', code: 'bhimad', nameNe: 'भिमाद', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 42, district: 'Tanahun', provinceId: 4, wardCount: 9, headquarters: 'Bhimad' },
  { id: 521, name: 'Anbukhaireni', code: 'anbukhaireni', nameNe: 'आँबुखैरेनी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 42, district: 'Tanahun', provinceId: 4, wardCount: 6, headquarters: 'Anbukhaireni' },
  { id: 522, name: 'Rishing', code: 'rishing', nameNe: 'ऋषिङ्ग', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 42, district: 'Tanahun', provinceId: 4, wardCount: 8, headquarters: 'Kotdarbar' },
  { id: 523, name: 'Ghiring', code: 'ghiring', nameNe: 'घिरिङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 42, district: 'Tanahun', provinceId: 4, wardCount: 5, headquarters: 'Pokharichhap' },
  { id: 524, name: 'Devghat', code: 'devghat', nameNe: 'देवघाट', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 42, district: 'Tanahun', provinceId: 4, wardCount: 5, headquarters: 'Devghat' },
  { id: 525, name: 'Myagde', code: 'myagde', nameNe: 'म्याग्दे', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 42, district: 'Tanahun', provinceId: 4, wardCount: 7, headquarters: 'Changpatand' },
  { id: 526, name: 'Bandipur', code: 'bandipur', nameNe: 'बन्दिपुर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 42, district: 'Tanahun', provinceId: 4, wardCount: 6, headquarters: 'Bandipur' },

  // Nawalpur (Nawalparasi East - District 43) - 8 local levels
  { id: 527, name: 'Kawasoti', code: 'kawasoti', nameNe: 'कावासोती', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 43, district: 'Nawalpur', provinceId: 4, wardCount: 17, headquarters: 'Kawasoti' },
  { id: 528, name: 'Gaindakot', code: 'gaindakot', nameNe: 'गैंडाकोट', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 43, district: 'Nawalpur', provinceId: 4, wardCount: 18, headquarters: 'Gaindakot' },
  { id: 529, name: 'Devachuli', code: 'devachuli', nameNe: 'देवचुली', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 43, district: 'Nawalpur', provinceId: 4, wardCount: 17, headquarters: 'Pragatinagar' },
  { id: 530, name: 'Madhyabindu', code: 'madhyabindu', nameNe: 'मध्यविन्दु', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 43, district: 'Nawalpur', provinceId: 4, wardCount: 15, headquarters: 'Tamaspur' },
  { id: 531, name: 'Baudikali', code: 'baudikali', nameNe: 'बौदीकाली', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 43, district: 'Nawalpur', provinceId: 4, wardCount: 6, headquarters: 'Dedhgaun' },
  { id: 532, name: 'Bulingtar', code: 'bulingtar', nameNe: 'बुलिङटार', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 43, district: 'Nawalpur', provinceId: 4, wardCount: 6, headquarters: 'Bulingtar' },
  { id: 533, name: 'Binayi Tribeni', code: 'binayi_tribeni', nameNe: 'विनयी त्रिवेणी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 43, district: 'Nawalpur', provinceId: 4, wardCount: 7, headquarters: 'Dumkibas' },
  { id: 534, name: 'Hupsekot', code: 'hupsekot', nameNe: 'हुप्सेकोट', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 43, district: 'Nawalpur', provinceId: 4, wardCount: 6, headquarters: 'Jhirubas' },

  // Syangja (District 44) - 11 local levels
  { id: 535, name: 'Putalibazar', code: 'putalibazar', nameNe: 'पुतलीबजार', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 44, district: 'Syangja', provinceId: 4, wardCount: 14, headquarters: 'Putalibazar' },
  { id: 536, name: 'Waling', code: 'waling', nameNe: 'वालिङ', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 44, district: 'Syangja', provinceId: 4, wardCount: 14, headquarters: 'Waling' },
  { id: 537, name: 'Chapakot', code: 'chapakot', nameNe: 'चापाकोट', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 44, district: 'Syangja', provinceId: 4, wardCount: 10, headquarters: 'Chapakot' },
  { id: 538, name: 'Bhimad Galyang', code: 'galyang', nameNe: 'गल्याङ', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 44, district: 'Syangja', provinceId: 4, wardCount: 11, headquarters: 'Galyang' },
  { id: 539, name: 'Bhirkot', code: 'bhirkot', nameNe: 'भीरकोट', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 44, district: 'Syangja', provinceId: 4, wardCount: 9, headquarters: 'Bayarghari' },
  { id: 540, name: 'Arjunchhauk', code: 'arjunchhauk', nameNe: 'अर्जुनचौपारी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 44, district: 'Syangja', provinceId: 4, wardCount: 6, headquarters: 'Arjunchhauk' },
  { id: 541, name: 'Aandhikhola', code: 'aandhikhola', nameNe: 'आँधीखोला', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 44, district: 'Syangja', provinceId: 4, wardCount: 6, headquarters: 'Setidobhan' },
  { id: 542, name: 'Kaligandaki', code: 'kaligandaki_syangja', nameNe: 'कालीगण्डकी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 44, district: 'Syangja', provinceId: 4, wardCount: 7, headquarters: 'Biramgha' },
  { id: 543, name: 'Phedikhola', code: 'phedikhola', nameNe: 'फेदीखोला', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 44, district: 'Syangja', provinceId: 4, wardCount: 5, headquarters: 'Phedikhola' },
  { id: 544, name: 'Biruwa', code: 'biruwa', nameNe: 'बिरुवा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 44, district: 'Syangja', provinceId: 4, wardCount: 8, headquarters: 'Biruwa' },
  { id: 545, name: 'Harinas', code: 'harinas', nameNe: 'हरिनास', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 44, district: 'Syangja', provinceId: 4, wardCount: 7, headquarters: 'Chitre' },

  // Parbat (District 45) - 7 local levels
  { id: 546, name: 'Kushma', code: 'kushma', nameNe: 'कुश्मा', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 45, district: 'Parbat', provinceId: 4, wardCount: 14, headquarters: 'Kushma' },
  { id: 547, name: 'Phalebas', code: 'phalebas', nameNe: 'फलेवास', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 45, district: 'Parbat', provinceId: 4, wardCount: 11, headquarters: 'Khanigaun' },
  { id: 548, name: 'Jaljala', code: 'jaljala', nameNe: 'जलजला', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 45, district: 'Parbat', provinceId: 4, wardCount: 9, headquarters: 'Lama Khet' },
  { id: 549, name: 'Paiyun', code: 'paiyun', nameNe: 'पैयूँ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 45, district: 'Parbat', provinceId: 4, wardCount: 7, headquarters: 'Huwas' },
  { id: 550, name: 'Mahashila', code: 'mahashila', nameNe: 'महाशिला', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 45, district: 'Parbat', provinceId: 4, wardCount: 6, headquarters: 'Balakot' },
  { id: 551, name: 'Modi', code: 'modi', nameNe: 'मोदी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 45, district: 'Parbat', provinceId: 4, wardCount: 8, headquarters: 'Pati Chaur' },
  { id: 552, name: 'Bihadi', code: 'bihadi', nameNe: 'विहादी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 45, district: 'Parbat', provinceId: 4, wardCount: 6, headquarters: 'Wahaki' },

  // Baglung (District 46) - 10 local levels
  { id: 553, name: 'Baglung', code: 'baglung_muni', nameNe: 'बागलुङ', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 46, district: 'Baglung', provinceId: 4, wardCount: 14, headquarters: 'Baglung' },
  { id: 554, name: 'Galkot', code: 'galkot', nameNe: 'गलकोट', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 46, district: 'Baglung', provinceId: 4, wardCount: 11, headquarters: 'Hatiya' },
  { id: 555, name: 'Jaimini', code: 'jaimini', nameNe: 'जैमिनी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 46, district: 'Baglung', provinceId: 4, wardCount: 10, headquarters: 'Kushmisera' },
  { id: 556, name: 'Dhorpatan', code: 'dhorpatan', nameNe: 'ढोरपाटन', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 46, district: 'Baglung', provinceId: 4, wardCount: 9, headquarters: 'Burtibang' },
  { id: 557, name: 'Bareng', code: 'bareng', nameNe: 'बरेङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 46, district: 'Baglung', provinceId: 4, wardCount: 5, headquarters: 'Bareng' },
  { id: 558, name: 'Kathekhola', code: 'kathekhola', nameNe: 'काठेखोला', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 46, district: 'Baglung', provinceId: 4, wardCount: 8, headquarters: 'Akshete' },
  { id: 559, name: 'Tamankhola', code: 'tamankhola', nameNe: 'तमानखोला', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 46, district: 'Baglung', provinceId: 4, wardCount: 6, headquarters: 'Bongadobhan' },
  { id: 560, name: 'Tarakhola', code: 'tarakhola', nameNe: 'ताराखोला', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 46, district: 'Baglung', provinceId: 4, wardCount: 5, headquarters: 'Tarakhola' },
  { id: 561, name: 'Nisikhola', code: 'nisikhola', nameNe: 'निसीखोला', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 46, district: 'Baglung', provinceId: 4, wardCount: 7, headquarters: 'Jhimpa' },
  { id: 562, name: 'Badigad', code: 'badigad', nameNe: 'बडिगाड', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 46, district: 'Baglung', provinceId: 4, wardCount: 10, headquarters: 'Gwalichaur' },

  // Myagdi (District 39) - 6 local levels
  { id: 563, name: 'Beni', code: 'beni', nameNe: 'बेनी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 39, district: 'Myagdi', provinceId: 4, wardCount: 10, headquarters: 'Beni' },
  { id: 564, name: 'Annapurna', code: 'annapurna_myagdi', nameNe: 'अन्नपूर्ण', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 39, district: 'Myagdi', provinceId: 4, wardCount: 8, headquarters: 'Pokharebagar' },
  { id: 565, name: 'Dhaulagiri', code: 'dhaulagiri', nameNe: 'धवलागिरी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 39, district: 'Myagdi', provinceId: 4, wardCount: 7, headquarters: 'Muna' },
  { id: 566, name: 'Mangala', code: 'mangala', nameNe: 'मङ्गला', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 39, district: 'Myagdi', provinceId: 4, wardCount: 5, headquarters: 'Babiyachaur' },
  { id: 567, name: 'Malika', code: 'malika_myagdi', nameNe: 'मालिका', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 39, district: 'Myagdi', provinceId: 4, wardCount: 7, headquarters: 'Darbang' },
  { id: 568, name: 'Raghuganga', code: 'raghuganga', nameNe: 'रघुगङ्गा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 39, district: 'Myagdi', provinceId: 4, wardCount: 8, headquarters: 'Mauwaphant' },

  // Mustang (District 38) - 5 local levels
  { id: 569, name: 'Gharapjhong', code: 'gharapjhong', nameNe: 'घरपझोङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 38, district: 'Mustang', provinceId: 4, wardCount: 5, headquarters: 'Jomsom' },
  { id: 570, name: 'Thasang', code: 'thasang', nameNe: 'थासाङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 38, district: 'Mustang', provinceId: 4, wardCount: 5, headquarters: 'Kobang' },
  { id: 571, name: 'Baragung Muktikshetra', code: 'baragung_muktikshetra', nameNe: 'बारागुङ मुक्तिक्षेत्र', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 38, district: 'Mustang', provinceId: 4, wardCount: 5, headquarters: 'Kagbeni' },
  { id: 572, name: 'Lomanthang', code: 'lomanthang', nameNe: 'लोमन्थाङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 38, district: 'Mustang', provinceId: 4, wardCount: 5, headquarters: 'Lomanthang' },
  { id: 573, name: 'Lo-Ghekar Damodarkunda', code: 'lo_ghekar_damodarkunda', nameNe: 'लो-घेकर दामोदरकुण्ड', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 38, district: 'Mustang', provinceId: 4, wardCount: 5, headquarters: 'Charang' },

  // Manang (District 37) - 4 local levels
  { id: 574, name: 'Chame', code: 'chame', nameNe: 'चामे', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 37, district: 'Manang', provinceId: 4, wardCount: 5, headquarters: 'Chame' },
  { id: 575, name: 'Nason', code: 'nason', nameNe: 'नासोँ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 37, district: 'Manang', provinceId: 4, wardCount: 9, headquarters: 'Dharapani' },
  { id: 576, name: 'Narpa Bhumi', code: 'narpa_bhumi', nameNe: 'नार्पा भूमि', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 37, district: 'Manang', provinceId: 4, wardCount: 5, headquarters: 'Chyakhu' },
  { id: 577, name: 'Manang Ngisyang', code: 'manang_ngisyang', nameNe: 'मनाङ ङिस्याङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 37, district: 'Manang', provinceId: 4, wardCount: 9, headquarters: 'Humde' },
];
