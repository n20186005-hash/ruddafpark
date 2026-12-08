interface MapRating {
  score: number;
  reviews: number;
  url: string;
  readDate: string;
}

const readDate = '2026-12-08';

export const taifMapRatings: Record<string, MapRating> = {
  'al-qantara-mosque': { score: 4.7, reviews: 820, url: "https://www.google.com/maps/place/Masjid+AlMadhoon/@21.2560947,40.3913073,1120m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15e98e9ff116bb17:0x2df8bd02e283a105!8m2!3d21.2560947!4d40.3913073!16s%2Fg%2F11h12sh4_x!5m1!1e2", readDate },
  'al-kateb-house': { score: 4.4, reviews: 34, url: "https://www.google.com/maps/place/Al+Kateb+Palace/@21.2689422,40.399565,1120m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15e98f82edf2de13:0x8c224d99af99dfd9!8m2!3d21.2689422!4d40.399565!16s%2Fg%2F11tc_3v00d!5m1!1e2", readDate },
  'qarn-al-manazil-miqat': { score: 4.7, reviews: 36730, url: "https://www.google.com/maps/place/Miqat+Qarn+Al+Manazil+(Al+Sail+Al+Kabir+Miqat)/@21.6326679,40.4276021,1117m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15ea38f69a3937f1:0x8f23490c7f3ca5dd!8m2!3d21.6326679!4d40.4276021!16s%2Fg%2F1tdj7cz0!5m1!1e2", readDate },
  'al-kar-village': { score: 4.1, reviews: 3559, url: "https://www.google.com/maps/place/Al+Kar+Tourist+Village/@21.3567391,40.2294227,1119m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15e9f429f2f8c245:0xcbeaec9d1ee40a3b!8m2!3d21.3567391!4d40.2294227!16s%2Fg%2F11c2kc1yvc!5m1!1e2", readDate },
  'al-hada-strawberry-farm': { score: 4.1, reviews: 20192, url: "https://www.google.com/maps/place/Strawberries+Farm/@21.3553954,40.2714694,1119m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15e9f56fec1b9229:0x732c0933ec566faa!8m2!3d21.3553954!4d40.2714694!16s%2Fg%2F11g1gnr7qk!5m1!1e2", readDate },
  'al-hada-bird-park': { score: 4.5, reviews: 4057, url: "https://www.google.com/maps/place/Bird+Park/@21.3409745,40.2920252,1119m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15e9f558553e3c95:0xa0ad1d2ede57f976!8m2!3d21.3409745!4d40.2920252!16s%2Fg%2F11fm6683_r!5m1!1e2", readDate },
  'berry-village': { score: 3.6, reviews: 2395, url: "https://www.google.com/maps/place/%D9%82%D8%B1%D9%8A%D8%A9+%D8%A7%D9%84%D8%AA%D9%88%D8%AA%E2%80%AD/@21.3554732,40.271463,1119m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15e9f500196eb48b:0x2909b8f9f856ce8b!8m2!3d21.3554732!4d40.271463!16s%2Fg%2F11w9fk06x3!5m1!1e2", readDate },
  'al-kaaki-palace': { score: 4.1, reviews: 238, url: "https://www.google.com/maps/place/Kaki+Palace/@21.269807,40.4054967,1120m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15e98eb37ec8bfe5:0x13f26e1e9d7961e7!8m2!3d21.269807!4d40.4054967!16s%2Fg%2F11h6t_pw1s!5m1!1e2", readDate },
  'jabra-palace': { score: 4.0, reviews: 907, url: "https://www.google.com/maps/place/Jabra+Palace/@21.3020096,40.4387319,1119m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15e988562b824985:0x2bff8046790b2347!8m2!3d21.3020096!4d40.4387319!16s%2Fg%2F11cl_z5kcb!5m1!1e2", readDate },
  'bajilah-museum': { score: 4.5, reviews: 109, url: "https://www.google.com/maps/place/%D9%85%D8%AA%D8%AD%D9%81+%D8%A8%D8%AC%D9%8A%D9%84%D8%A9+%D8%A8%D9%86%D9%8A+%D9%85%D8%A7%D9%84%D9%83%E2%80%AD/@21.3005287,40.4668108,1119m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15e9887bd7ebcd21:0xa2ef77928433c06b!8m2!3d21.3005287!4d40.4668108!16s%2Fg%2F11c562jmw7!5m1!1e2", readDate },
  'ibn-abbas-mosque': { score: 4.7, reviews: 7434, url: "https://www.google.com/maps/search/?api=1&query=Abdullah+Ibn+Abbas+Mosque&query_place_id=ChIJx0pjJ7WO6RUREhINhvY08BE", readDate },
  'addas-mosque': { score: 4.7, reviews: 1147, url: "https://www.google.com/maps/search/?api=1&query=Addas+Mosque&query_place_id=ChIJsYB8DKCO6RURqbCDXceCytk", readDate },
  'souq-al-balad': { score: 4.5, reviews: 1113, url: "https://www.google.com/maps/search/?api=1&query=%D8%B3%D9%88%D9%82+%D8%A7%D9%84%D8%A8%D9%84%D8%AF&query_place_id=ChIJb156BwCJ6RURkJ-Cvwb4Ylo", readDate },
  'al-shareef-museum': { score: 4.5, reviews: 2411, url: "https://www.google.com/maps/search/?api=1&query=Al+Shareef+Museum&query_place_id=ChIJq8Ax6z6P6RUR3qN3RSVMDmc", readDate },
  'al-kou-mosque': { score: 4.7, reviews: 1926, url: "https://www.google.com/maps/search/?api=1&query=Alkou+Mosque&query_place_id=ChIJlfDn6SGM6RURvlRgcuAgRe8", readDate },
  'wadi-muharram-miqat': { score: 4.7, reviews: 19833, url: "https://www.google.com/maps/search/?api=1&query=Miqat+Wadi+Muharram&query_place_id=ChIJ9WlIRMKK6RURWeloUtZjSwY", readDate },
  'king-abdullah-park-taif': { score: 4.4, reviews: 11720, url: "https://www.google.com/maps/search/?api=1&query=King+Abdullah+Park+Taif&query_place_id=ChIJiQqh_riI6RUR1-HgAEM2EKw", readDate },
  'al-jal-garden': { score: 4.1, reviews: 8157, url: "https://www.google.com/maps/search/?api=1&query=Al+Jal+Garden&query_place_id=ChIJMzl0Eh2J6RURjTopyE5pgSQ", readDate },
  'al-faisaliah-garden': { score: 4.1, reviews: 5343, url: "https://www.google.com/maps/search/?api=1&query=Al+Faisaliah+garden&query_place_id=ChIJq5QEu0Mv6hUR9TkkhYNY24E", readDate },
  'al-anoud-garden': { score: 4.0, reviews: 11315, url: "https://www.google.com/maps/search/?api=1&query=Alanoud+Park&query_place_id=ChIJ1cnwLLeO6RURWwlpzcQ0tZ0", readDate },
  'saisad-national-park': { score: 3.4, reviews: 5669, url: "https://www.google.com/maps/search/?api=1&query=Saysed+National+park&query_place_id=ChIJtwgX6I-H6RURdcTT8Ql0rs4", readDate },
  'dhi-ghazal-valley': { score: 4.4, reviews: 604, url: 'https://www.google.com/maps/place/Gazelle+Valley/@21.0641658,40.3352208,1121m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15e995b40fe4f94f:0x1ade4b8cc06cce68!8m2!3d21.0641658!4d40.3352208!16s%2Fg%2F11hzzxd9f3!5m1!1e2', readDate },
  'al-hadban-park': { score: 3.7, reviews: 103, url: 'https://www.google.com/maps/place/%D9%85%D9%86%D8%AA%D8%B2%D9%87+%D8%A7%D9%84%D8%AD%D8%AF%D8%A8%D8%A7%D9%86%E2%80%AD/@21.1216877,40.3661128,1121m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15e9957994f587e3:0x50dc976df5da7f7c!8m2!3d21.1216877!4d40.3661128!16s%2Fg%2F11ksbdf7tp!5m1!1e2', readDate },
  'al-hadi-mosque': { score: 4.5, reviews: 283, url: 'https://www.google.com/maps?cid=8420772086245408780', readDate },
};
