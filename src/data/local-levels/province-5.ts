import type { LocalLevel } from '../../types';

export const PROVINCE_5_LOCAL_LEVELS: LocalLevel[] = [
  // Dang (District 56) - 10 local levels (2 Sub-metros, 1 Muni, 7 Rural Munis)
  { id: 578, name: 'Ghorahi', code: 'ghorahi', nameNe: 'घोराही', type: 'sub_metropolitan', typeNameNe: 'उपमहानगरपालिका', districtId: 56, district: 'Dang', provinceId: 5, wardCount: 19, headquarters: 'Ghorahi', centroid: { latitude: 28.0500, longitude: 82.5000 } },
  { id: 579, name: 'Tulsipur', code: 'tulsipur', nameNe: 'तुलसीपुर', type: 'sub_metropolitan', typeNameNe: 'उपमहानगरपालिका', districtId: 56, district: 'Dang', provinceId: 5, wardCount: 19, headquarters: 'Tulsipur', centroid: { latitude: 28.1300, longitude: 82.3000 } },
  { id: 580, name: 'Lamahi', code: 'lamahi', nameNe: 'लम्ही', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 56, district: 'Dang', provinceId: 5, wardCount: 9, headquarters: 'Lamahi' },
  { id: 581, name: 'Gadhawa', code: 'gadhawa', nameNe: 'गढवा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 56, district: 'Dang', provinceId: 5, wardCount: 8, headquarters: 'Gadhawa' },
  { id: 582, name: 'Rajpur', code: 'rajpur_dang', nameNe: 'राजपुर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 56, district: 'Dang', provinceId: 5, wardCount: 7, headquarters: 'Gangdi' },
  { id: 583, name: 'Shantinagar', code: 'shantinagar', nameNe: 'शान्तिनगर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 56, district: 'Dang', provinceId: 5, wardCount: 7, headquarters: 'Paturkothi' },
  { id: 584, name: 'Rapti', code: 'rapti_dang', nameNe: 'राप्ती', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 56, district: 'Dang', provinceId: 5, wardCount: 9, headquarters: 'Musuriya' },
  { id: 585, name: 'Banglachuli', code: 'banglachuli', nameNe: 'बङ्गलाचुली', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 56, district: 'Dang', provinceId: 5, wardCount: 8, headquarters: 'Komi' },
  { id: 586, name: 'Dangisharan', code: 'dangisharan', nameNe: 'दङ्गीशरण', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 56, district: 'Dang', provinceId: 5, wardCount: 7, headquarters: 'Hekuli' },
  { id: 587, name: 'Babai', code: 'babai', nameNe: 'बबई', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 56, district: 'Dang', provinceId: 5, wardCount: 7, headquarters: 'Hapur' },

  // Banke (District 57) - 8 local levels (1 Sub-metro, 1 Muni, 6 Rural Munis)
  { id: 588, name: 'Nepalgunj', code: 'nepalgunj', nameNe: 'नेपालगञ्ज', type: 'sub_metropolitan', typeNameNe: 'उपमहानगरपालिका', districtId: 57, district: 'Banke', provinceId: 5, wardCount: 23, headquarters: 'Nepalgunj', centroid: { latitude: 28.0500, longitude: 81.6167 } },
  { id: 589, name: 'Kohalpur', code: 'kohalpur', nameNe: 'कोहलपुर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 57, district: 'Banke', provinceId: 5, wardCount: 15, headquarters: 'Kohalpur' },
  { id: 590, name: 'Narainapur', code: 'narainapur', nameNe: 'नरैनापुर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 57, district: 'Banke', provinceId: 5, wardCount: 6, headquarters: 'Narainapur' },
  { id: 591, name: 'Raptisonari', code: 'raptisonari', nameNe: 'राप्ती सोनारी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 57, district: 'Banke', provinceId: 5, wardCount: 9, headquarters: 'Agaiya' },
  { id: 592, name: 'Baijanath', code: 'baijanath', nameNe: 'बैजनाथ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 57, district: 'Banke', provinceId: 5, wardCount: 8, headquarters: 'Rampur' },
  { id: 593, name: 'Khajura', code: 'khajura', nameNe: 'खजुरा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 57, district: 'Banke', provinceId: 5, wardCount: 8, headquarters: 'Khajura' },
  { id: 594, name: 'Duduwa', code: 'duduwa', nameNe: 'डुडुवा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 57, district: 'Banke', provinceId: 5, wardCount: 6, headquarters: 'Banka' },
  { id: 595, name: 'Janki', code: 'janki_banke', nameNe: 'जानकी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 57, district: 'Banke', provinceId: 5, wardCount: 6, headquarters: 'Khajurakhurd' },

  // Bardiya (District 58) - 8 local levels
  { id: 596, name: 'Gulariya', code: 'gulariya', nameNe: 'गुलरिया', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 58, district: 'Bardiya', provinceId: 5, wardCount: 12, headquarters: 'Gulariya' },
  { id: 597, name: 'Madhuwan', code: 'madhuwan', nameNe: 'मधुवन', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 58, district: 'Bardiya', provinceId: 5, wardCount: 9, headquarters: 'Taratal' },
  { id: 598, name: 'Rajapur', code: 'rajapur', nameNe: 'राजापुर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 58, district: 'Bardiya', provinceId: 5, wardCount: 10, headquarters: 'Rajapur' },
  { id: 599, name: 'Thakurbaba', code: 'thakurbaba', nameNe: 'ठाकुरबाबा', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 58, district: 'Bardiya', provinceId: 5, wardCount: 9, headquarters: 'Bhurigaun' },
  { id: 600, name: 'Bansgadhi', code: 'bansgadhi', nameNe: 'बाँसगढी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 58, district: 'Bardiya', provinceId: 5, wardCount: 9, headquarters: 'Bansgadhi' },
  { id: 601, name: 'Barbardiya', code: 'barbardiya', nameNe: 'बारबर्दिया', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 58, district: 'Bardiya', provinceId: 5, wardCount: 11, headquarters: 'Jayanagar' },
  { id: 602, name: 'Badhaiyatal', code: 'badhaiyatal', nameNe: 'बढैयाताल', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 58, district: 'Bardiya', provinceId: 5, wardCount: 9, headquarters: 'Mainapokhar' },
  { id: 603, name: 'Geruwa', code: 'geruwa', nameNe: 'गेरुवा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 58, district: 'Bardiya', provinceId: 5, wardCount: 6, headquarters: 'Pashupatinagar' },

  // Rupandehi (District 54) - 16 local levels (1 Sub-metro, 5 Munis, 10 Rural Munis)
  { id: 604, name: 'Butwal', code: 'butwal', nameNe: 'बुटवल', type: 'sub_metropolitan', typeNameNe: 'उपमहानगरपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 19, headquarters: 'Butwal', centroid: { latitude: 27.7000, longitude: 83.4500 } },
  { id: 605, name: 'Siddharthanagar', code: 'siddharthanagar', nameNe: 'सिद्धार्थनगर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 13, headquarters: 'Bhairahawa' },
  { id: 606, name: 'Tilottama', code: 'tilottama', nameNe: 'तिलोत्तमा', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 17, headquarters: 'Manigram' },
  { id: 607, name: 'Sainamaina', code: 'sainamaina', nameNe: 'सैनामैना', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 11, headquarters: 'Ranabagiya' },
  { id: 608, name: 'Lumbini Sanskritik', code: 'lumbini_sanskritik', nameNe: 'लुम्बिनी सांस्कृतिक', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 13, headquarters: 'Lumbini' },
  { id: 609, name: 'Devdaha', code: 'devdaha', nameNe: 'देवदह', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 12, headquarters: 'Khaireni' },
  { id: 610, name: 'Gaidahawa', code: 'gaidahawa', nameNe: 'गैडहवा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 9, headquarters: 'Bishnupura' },
  { id: 611, name: 'Kanchan', code: 'kanchan', nameNe: 'कञ्चन', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 5, headquarters: 'Garnaha' },
  { id: 612, name: 'Kotahimai', code: 'kotahimai', nameNe: 'कोटहीमाई', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 7, headquarters: 'Majhagawa' },
  { id: 613, name: 'Marchawari', code: 'marchawari', nameNe: 'मर्चवारी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 7, headquarters: 'Raipur' },
  { id: 614, name: 'Mayadevi', code: 'mayadevi_rupandehi', nameNe: 'मायादेवी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 8, headquarters: 'Dumara' },
  { id: 615, name: 'Omsatiya', code: 'omsatiya', nameNe: 'ओमसतिया', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 6, headquarters: 'Harakhpura' },
  { id: 616, name: 'Rohini', code: 'rohini', nameNe: 'रोहिणी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 7, headquarters: 'Dhakanhai' },
  { id: 617, name: 'Sammarimai', code: 'sammarimai', nameNe: 'सम्मरीमाई', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 7, headquarters: 'Asuraina' },
  { id: 618, name: 'Siyari', code: 'siyari', nameNe: 'सियारी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 7, headquarters: 'Harnaiya' },
  { id: 619, name: 'Suddhodhan', code: 'suddhodhan_rupandehi', nameNe: 'शुद्धोधन', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 54, district: 'Rupandehi', provinceId: 5, wardCount: 7, headquarters: 'Manpakadi' },

  // Kapilvastu (District 55) - 10 local levels
  { id: 620, name: 'Kapilvastu', code: 'kapilvastu_muni', nameNe: 'कपिलवस्तु', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 55, district: 'Kapilvastu', provinceId: 5, wardCount: 12, headquarters: 'Taulihawa' },
  { id: 621, name: 'Banganga', code: 'banganga', nameNe: 'बाणगङ्गा', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 55, district: 'Kapilvastu', provinceId: 5, wardCount: 11, headquarters: 'Jitpur' },
  { id: 622, name: 'Buddhabhumi', code: 'buddhabhumi', nameNe: 'बुद्धभूमि', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 55, district: 'Kapilvastu', provinceId: 5, wardCount: 10, headquarters: 'Jhadewa' },
  { id: 623, name: 'Shivaraj', code: 'shivaraj', nameNe: 'शिवराज', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 55, district: 'Kapilvastu', provinceId: 5, wardCount: 11, headquarters: 'Chanauta' },
  { id: 624, name: 'Krishnanagar', code: 'krishnanagar', nameNe: 'कृष्णनगर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 55, district: 'Kapilvastu', provinceId: 5, wardCount: 12, headquarters: 'Krishnanagar' },
  { id: 625, name: 'Maharajgunj', code: 'maharajgunj_kapilvastu', nameNe: 'महाराजगञ्ज', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 55, district: 'Kapilvastu', provinceId: 5, wardCount: 11, headquarters: 'Maharajgunj' },
  { id: 626, name: 'Mayadevi', code: 'mayadevi_kapilvastu', nameNe: 'मायादेवी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 55, district: 'Kapilvastu', provinceId: 5, wardCount: 8, headquarters: 'Pakadi' },
  { id: 627, name: 'Yashodhara', code: 'yashodhara', nameNe: 'यशोधरा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 55, district: 'Kapilvastu', provinceId: 5, wardCount: 8, headquarters: 'Baiskhori' },
  { id: 628, name: 'Suddhodhan', code: 'suddhodhan_kapilvastu', nameNe: 'शुद्धोधन', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 55, district: 'Kapilvastu', provinceId: 5, wardCount: 6, headquarters: 'Labani' },
  { id: 629, name: 'Bijayanagar', code: 'bijayanagar', nameNe: 'विजयनगर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 55, district: 'Kapilvastu', provinceId: 5, wardCount: 7, headquarters: 'Khurhuria' },

  // Parasi (Nawalparasi West - District 53) - 7 local levels
  { id: 630, name: 'Ramgram', code: 'ramgram', nameNe: 'रामग्राम', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 53, district: 'Parasi', provinceId: 5, wardCount: 18, headquarters: 'Parasi' },
  { id: 631, name: 'Sunwal', code: 'sunwal', nameNe: 'सुनवल', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 53, district: 'Parasi', provinceId: 5, wardCount: 13, headquarters: 'Sunwal' },
  { id: 632, name: 'Bardaghat', code: 'bardaghat', nameNe: 'बर्दघाट', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 53, district: 'Parasi', provinceId: 5, wardCount: 16, headquarters: 'Bardaghat' },
  { id: 633, name: 'Susta', code: 'susta', nameNe: 'सुस्ता', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 53, district: 'Parasi', provinceId: 5, wardCount: 5, headquarters: 'Kudiyaparsuni' },
  { id: 634, name: 'Palhinandan', code: 'palhinandan', nameNe: 'पाल्हीनन्दन', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 53, district: 'Parasi', provinceId: 5, wardCount: 6, headquarters: 'Palhi' },
  { id: 635, name: 'Pratappur', code: 'pratappur', nameNe: 'प्रतापपुर', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 53, district: 'Parasi', provinceId: 5, wardCount: 9, headquarters: 'Tribenisusta' },
  { id: 636, name: 'Sarawal', code: 'sarawal', nameNe: 'सरावल', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 53, district: 'Parasi', provinceId: 5, wardCount: 7, headquarters: 'Sarawal' },

  // Palpa (District 52) - 10 local levels
  { id: 637, name: 'Tansen', code: 'tansen', nameNe: 'तानसेन', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 52, district: 'Palpa', provinceId: 5, wardCount: 14, headquarters: 'Tansen' },
  { id: 638, name: 'Rampur', code: 'rampur_palpa', nameNe: 'रामपुर', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 52, district: 'Palpa', provinceId: 5, wardCount: 10, headquarters: 'Rampur' },
  { id: 639, name: 'Nisdi', code: 'nisdi', nameNe: 'निस्दी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 52, district: 'Palpa', provinceId: 5, wardCount: 7, headquarters: 'Mityal' },
  { id: 640, name: 'Purbakhola', code: 'purbakhola', nameNe: 'पूर्वखोला', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 52, district: 'Palpa', provinceId: 5, wardCount: 6, headquarters: 'Ringneraha' },
  { id: 641, name: 'Rambha', code: 'rambha', nameNe: 'रम्भा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 52, district: 'Palpa', provinceId: 5, wardCount: 5, headquarters: 'Pipaldanda' },
  { id: 642, name: 'Mathagadhi', code: 'mathagadhi', nameNe: 'माथागढी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 52, district: 'Palpa', provinceId: 5, wardCount: 8, headquarters: 'Jhadewa' },
  { id: 643, name: 'Tinau', code: 'tinau', nameNe: 'तिनाउ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 52, district: 'Palpa', provinceId: 5, wardCount: 6, headquarters: 'Dobhan' },
  { id: 644, name: 'Bagnaskali', code: 'bagnaskali', nameNe: 'बगनासकाली', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 52, district: 'Palpa', provinceId: 5, wardCount: 9, headquarters: 'Chirtungdhara' },
  { id: 645, name: 'Ribdikot', code: 'ribdikot', nameNe: 'रिब्दीकोट', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 52, district: 'Palpa', provinceId: 5, wardCount: 8, headquarters: 'Khasyoli' },
  { id: 646, name: 'Rainadevi Chhahara', code: 'rainadevi_chhahara', nameNe: 'रैनादेवी छहरा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 52, district: 'Palpa', provinceId: 5, wardCount: 8, headquarters: 'Chhahara' },

  // Arghakhanchi (District 51) - 6 local levels
  { id: 647, name: 'Sandhikharka', code: 'sandhikharka', nameNe: 'सन्धिखर्क', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 51, district: 'Arghakhanchi', provinceId: 5, wardCount: 12, headquarters: 'Sandhikharka' },
  { id: 648, name: 'Sitganga', code: 'sitganga', nameNe: 'शीतगङ्गा', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 51, district: 'Arghakhanchi', provinceId: 5, wardCount: 14, headquarters: 'Thada' },
  { id: 649, name: 'Bhumikasthan', code: 'bhumikasthan', nameNe: 'भूमिकास्थान', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 51, district: 'Arghakhanchi', provinceId: 5, wardCount: 10, headquarters: 'Nuwakot' },
  { id: 650, name: 'Chhatradev', code: 'chhatradev', nameNe: 'छत्रदेव', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 51, district: 'Arghakhanchi', provinceId: 5, wardCount: 8, headquarters: 'Chhatraganj' },
  { id: 651, name: 'Panini', code: 'panini', nameNe: 'पाणिनी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 51, district: 'Arghakhanchi', provinceId: 5, wardCount: 8, headquarters: 'Durgapata' },
  { id: 652, name: 'Malarani', code: 'malarani', nameNe: 'मालारानी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 51, district: 'Arghakhanchi', provinceId: 5, wardCount: 9, headquarters: 'Khanadaha' },

  // Gulmi (District 50) - 12 local levels
  { id: 653, name: 'Resunga', code: 'resunga', nameNe: 'रेसुङ्गा', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 50, district: 'Gulmi', provinceId: 5, wardCount: 14, headquarters: 'Tamghas' },
  { id: 654, name: 'Musikot', code: 'musikot_gulmi', nameNe: 'मुसिकोट', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 50, district: 'Gulmi', provinceId: 5, wardCount: 9, headquarters: 'Wami' },
  { id: 655, name: 'Isma', code: 'isma', nameNe: 'इस्मा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 50, district: 'Gulmi', provinceId: 5, wardCount: 6, headquarters: 'Ismarajasthal' },
  { id: 656, name: 'Kaligandaki', code: 'kaligandaki_gulmi', nameNe: 'कालीगण्डकी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 50, district: 'Gulmi', provinceId: 5, wardCount: 7, headquarters: 'Purtighat' },
  { id: 657, name: 'Gulmi Durbar', code: 'gulmi_durbar', nameNe: 'गुल्मीदरबार', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 50, district: 'Gulmi', provinceId: 5, wardCount: 7, headquarters: 'Gauda' },
  { id: 658, name: 'Satyawati', code: 'satyawati', nameNe: 'सत्यवती', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 50, district: 'Gulmi', provinceId: 5, wardCount: 8, headquarters: 'Jobang' },
  { id: 659, name: 'Chandrakot', code: 'chandrakot', nameNe: 'चन्द्रकोट', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 50, district: 'Gulmi', provinceId: 5, wardCount: 8, headquarters: 'Shantipur' },
  { id: 660, name: 'Ruru Kshetra', code: 'ruru_kshetra', nameNe: 'रुरुक्षेत्र', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 50, district: 'Gulmi', provinceId: 5, wardCount: 6, headquarters: 'Rurudham' },
  { id: 661, name: 'Chhatrakot', code: 'chhatrakot', nameNe: 'छत्रकोट', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 50, district: 'Gulmi', provinceId: 5, wardCount: 6, headquarters: 'Choyaga' },
  { id: 662, name: 'Dhurkot', code: 'dhurkot', nameNe: 'धुर्कोट', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 50, district: 'Gulmi', provinceId: 5, wardCount: 7, headquarters: 'Barbot' },
  { id: 663, name: 'Madane', code: 'madane', nameNe: 'मदाने', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 50, district: 'Gulmi', provinceId: 5, wardCount: 7, headquarters: 'Bhanbhane' },
  { id: 664, name: 'Malika', code: 'malika_gulmi', nameNe: 'मालिका', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 50, district: 'Gulmi', provinceId: 5, wardCount: 8, headquarters: 'Arkhabang' },

  // Pyuthan (District 49) - 9 local levels
  { id: 665, name: 'Pyuthan', code: 'pyuthan_muni', nameNe: 'प्युठान', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 49, district: 'Pyuthan', provinceId: 5, wardCount: 10, headquarters: 'Pyuthan' },
  { id: 666, name: 'Swargadwari', code: 'swargadwari', nameNe: 'स्वर्गद्वारी', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 49, district: 'Pyuthan', provinceId: 5, wardCount: 9, headquarters: 'Bhingri' },
  { id: 667, name: 'Gaumukhi', code: 'gaumukhi', nameNe: 'गौमुखी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 49, district: 'Pyuthan', provinceId: 5, wardCount: 7, headquarters: 'Thulabesi' },
  { id: 668, name: 'Mandavi', code: 'mandavi', nameNe: 'माण्डवी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 49, district: 'Pyuthan', provinceId: 5, wardCount: 5, headquarters: 'Jaspur' },
  { id: 669, name: 'Sarumarani', code: 'sarumarani', nameNe: 'सरुमारानी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 49, district: 'Pyuthan', provinceId: 5, wardCount: 6, headquarters: 'Baddanda' },
  { id: 670, name: 'Mallarani', code: 'mallarani', nameNe: 'मल्लरानी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 49, district: 'Pyuthan', provinceId: 5, wardCount: 5, headquarters: 'Khalanga' },
  { id: 671, name: 'Naubahini', code: 'naubahini', nameNe: 'नौवहिनी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 49, district: 'Pyuthan', provinceId: 5, wardCount: 8, headquarters: 'Bahane' },
  { id: 672, name: 'Jhimruk', code: 'jhimruk', nameNe: 'झिमरुक', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 49, district: 'Pyuthan', provinceId: 5, wardCount: 8, headquarters: 'Bhakunde' },
  { id: 673, name: 'Ayirabati', code: 'ayirabati', nameNe: 'ऐरावती', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 49, district: 'Pyuthan', provinceId: 5, wardCount: 6, headquarters: 'Barandanda' },

  // Rolpa (District 48) - 10 local levels
  { id: 674, name: 'Rolpa', code: 'rolpa_muni', nameNe: 'रोल्पा', type: 'municipality', typeNameNe: 'नगरपालिका', districtId: 48, district: 'Rolpa', provinceId: 5, wardCount: 10, headquarters: 'Liwang' },
  { id: 675, name: 'Tribeni', code: 'tribeni_rolpa', nameNe: 'त्रिवेणी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 48, district: 'Rolpa', provinceId: 5, wardCount: 7, headquarters: 'Jukot' },
  { id: 676, name: 'Duikholi (Paribartan)', code: 'paribartan', nameNe: 'परिवर्तन', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 48, district: 'Rolpa', provinceId: 5, wardCount: 6, headquarters: 'Putlibang' },
  { id: 677, name: 'Madi', code: 'madi_rolpa', nameNe: 'माडी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 48, district: 'Rolpa', provinceId: 5, wardCount: 6, headquarters: 'Ghartigaun' },
  { id: 678, name: 'Runtigadhi', code: 'runtigadhi', nameNe: 'रुन्टीगढी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 48, district: 'Rolpa', provinceId: 5, wardCount: 9, headquarters: 'Holeri' },
  { id: 679, name: 'Lungri', code: 'lungri', nameNe: 'लुङ्ग्री', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 48, district: 'Rolpa', provinceId: 5, wardCount: 7, headquarters: 'Kila' },
  { id: 680, name: 'Gangadev', code: 'gangadev', nameNe: 'गंगादेव', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 48, district: 'Rolpa', provinceId: 5, wardCount: 7, headquarters: 'Sanadaha' },
  { id: 681, name: 'Sunchhahari', code: 'sunchhahari', nameNe: 'सुनछहरी', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 48, district: 'Rolpa', provinceId: 5, wardCount: 7, headquarters: 'Gam' },
  { id: 682, name: 'Thabang', code: 'thabang', nameNe: 'थवाङ', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 48, district: 'Rolpa', provinceId: 5, wardCount: 5, headquarters: 'Thabang' },
  { id: 683, name: 'Sunilsmriti', code: 'sunilsmriti', nameNe: 'सुनिलस्मृति', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 48, district: 'Rolpa', provinceId: 5, wardCount: 8, headquarters: 'Sulichaur' },

  // Rukum East (District 47) - 3 local levels
  { id: 684, name: 'Sisne', code: 'sisne', nameNe: 'सिस्ने', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 47, district: 'Rukum East', provinceId: 5, wardCount: 8, headquarters: 'Rukumkot' },
  { id: 685, name: 'Bhume', code: 'bhume', nameNe: 'भूमे', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 47, district: 'Rukum East', provinceId: 5, wardCount: 9, headquarters: 'Khabangbagar' },
  { id: 686, name: 'Putha Uttarganga', code: 'putha_uttarganga', nameNe: 'पुथा उत्तरगङ्गा', type: 'rural_municipality', typeNameNe: 'गाउँपालिका', districtId: 47, district: 'Rukum East', provinceId: 5, wardCount: 14, headquarters: 'Kol' },
];
