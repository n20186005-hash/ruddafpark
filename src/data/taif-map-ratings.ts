interface MapRating {
  score: number;
  reviews: number;
  placeId: string;
  snapshot: string;
}

export const mapRatingsReadDate = '2026-12-08';

export const taifMapRatings: Record<string, MapRating> = {
  'ibn-abbas-mosque': { score: 4.7, reviews: 7418, placeId: 'ChIJx0pjJ7WO6RUREhINhvY08BE', snapshot: 'abdullah-ibn-abbas-mosque-tngt' },
  'addas-mosque': { score: 4.7, reviews: 1145, placeId: 'ChIJsYB8DKCO6RURqbCDXceCytk', snapshot: 'addas-mosque-1el7' },
  'souq-al-balad': { score: 4.5, reviews: 1109, placeId: 'ChIJb156BwCJ6RURkJ-Cvwb4Ylo', snapshot: 'place-1s93' },
  'al-shareef-museum': { score: 4.5, reviews: 2404, placeId: 'ChIJq8Ax6z6P6RUR3qN3RSVMDmc', snapshot: 'al-shareef-museum-1d2s' },
  'al-kou-mosque': { score: 4.7, reviews: 1926, placeId: 'ChIJlfDn6SGM6RURvlRgcuAgRe8', snapshot: 'alkou-mosque-16zj' },
  'wadi-muharram-miqat': { score: 4.7, reviews: 19751, placeId: 'ChIJ9WlIRMKK6RURWeloUtZjSwY', snapshot: 'miqat-wadi-maharim-taif-1ato' },
  'king-abdullah-park-taif': { score: 4.4, reviews: 11720, placeId: 'ChIJiQqh_riI6RUR1-HgAEM2EKw', snapshot: 'king-abdullah-park-nzv5' },
  'al-jal-garden': { score: 4.1, reviews: 8159, placeId: 'ChIJMzl0Eh2J6RURjTopyE5pgSQ', snapshot: 'al-jal-garden-families-only-1g2d' },
  'al-faisaliah-garden': { score: 4.1, reviews: 5341, placeId: 'ChIJq5QEu0Mv6hUR9TkkhYNY24E', snapshot: 'al-faisaliah-garden-dsy7' },
  'al-anoud-garden': { score: 4.0, reviews: 11311, placeId: 'ChIJ1cnwLLeO6RURWwlpzcQ0tZ0', snapshot: 'alanoud-park-1ebj' },
  'saisad-national-park': { score: 3.4, reviews: 5666, placeId: 'ChIJtwgX6I-H6RURdcTT8Ql0rs4', snapshot: 'saysed-national-park-xkg0' },
};
