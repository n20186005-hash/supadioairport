type Localized = { id: string; en: string };
interface Visit {
  source?: string;
  operator?: string;
  managementSource?: string;
  hours?: Localized;
  admission?: Localized;
  rating?: { score: number; reviews: number; source: string; date: Localized; rounded?: boolean };
}

const daily = (hours: string): Localized => ({ id: `Setiap hari ${hours} WIB`, en: `Daily ${hours} local time` });
const free = { id: 'Gratis', en: 'Free' };
const jawaPos = 'https://www.jawapos.com/travelling/2512020395/intip-12-destinasi-wisata-di-pontianak-wajib-dikunjungi-saat-liburan-akhir-tahun';
const publishedRatingDate = { id: '2 Desember 2025', en: '2 December 2025' };

const archivedRating = (score: number, reviews: number) => ({ score, reviews, source: jawaPos, date: publishedRatingDate, rounded: true });

// These are values shown in Google's indexed Travel summaries, not live Maps counts.
const travelIndexCheck = { id: '8 Desember 2026', en: '8 December 2026' };
const nearbyHotelResult = 'https://www.google.com/travel/hotels/entity/CgoIutqDp8run_h7EAE?ts=CAEaIAoCGgASGhIUCgcI6g8QBxgaEgcI6g8QBxgbGAEyAhAAKgkKBToDVVNEGgA';
const borneoHotelResult = 'https://www.google.co.id/travel/hotels/entity/ChgI3JTWnY2x7vtKGgwvZy8xcHpwcDF6azMQAQ?rp=OAHCAhwiGg0AAIBAEhMI7Yjl3rK7jgMVwT2HAx1GIgHU&ts=CAEaBAoCGgAqBAoAGgA';

export const googleTravelRatings: Record<string, NonNullable<Visit['rating']>> = {
  'taman-digulis': {
    score: 4.6, reviews: 4800, rounded: true, date: travelIndexCheck,
    source: 'https://www.google.com/travel/hotels/entity/ChkIltzv2NGcyfVqGg0vZy8xMXJrNmJfX3lzEAE',
  },
  'masjid-jami': { score: 4.7, reviews: 683, date: travelIndexCheck, source: borneoHotelResult },
  'arboretum-sylva': {
    score: 4.6, reviews: 93, date: travelIndexCheck,
    source: 'https://www.google.co.id/travel/hotels/entity/ChkI8dfRzpqe_7gpGg0vZy8xMWI2eGo5YjFzEAE',
  },
  'rumah-radakng': { score: 4.5, reviews: 6618, date: travelIndexCheck, source: nearbyHotelResult },
  'masjid-mujahidin': { score: 4.9, reviews: 2700, rounded: true, date: travelIndexCheck, source: borneoHotelResult },
  'katedral-santo-yoseph': {
    score: 4.9, reviews: 3600, rounded: true, date: travelIndexCheck,
    source: 'https://www.google.com/travel/hotels/entity/ChkI9Leon4Gb-JM1Gg0vZy8xMWI5MGg2cjg3EAE?ap=ugEGcHJpY2Vz&ts=CAEaBAoCGgAqBAoAGgA',
  },
  'tugu-khatulistiwa': { score: 4.5, reviews: 9453, date: travelIndexCheck, source: nearbyHotelResult },
  'keraton-kadriyah': { score: 4.6, reviews: 2615, date: travelIndexCheck, source: nearbyHotelResult },
  'museum-kalbar': { score: 4.4, reviews: 1985, date: travelIndexCheck, source: nearbyHotelResult },
  'kapuas-waterfront': {
    score: 4.5, reviews: 14187, date: travelIndexCheck,
    source: 'https://www.google.com/travel/hotels/entity/CgoI3JTWnY2x7vtKEAE?ap=ugEGcHJpY2Vz&ts=CAEaIAoCGgASGhIUCgcI6g8QBxgaEgcI6g8QBxgbGAEyAhAAKgkKBToDVVNEGgA',
  },
};

export const destinationVisits: Record<string, Visit> = {
  'tugu-khatulistiwa': {
    source: 'https://sisparnas.kemenpar.go.id/p/79955',
    operator: 'Pemerintah Kota Pontianak',
    managementSource: 'https://dlh.pontianak.go.id/assets/upload/file/post-539.pdf#page=143',
    hours: daily('08.00–16.00'),
    admission: { id: 'Kawasan gratis, masuk tugu Rp5.000', en: 'Park free, monument Rp5,000' },
    rating: archivedRating(4.4, 9100),
  },
  'keraton-kadriyah': {
    source: 'https://sisparnas.kemenpar.go.id/p/80116',
    hours: daily('10.00–17.00'),
    rating: archivedRating(4.6, 2500),
    admission: free,
  },
  'museum-kalbar': {
    source: 'https://sisparnas.kemenpar.go.id/p/79962',
    rating: archivedRating(4.4, 1900),
    hours: { id: 'Hari kerja 08.00–16.00, Sabtu–Minggu 08.00–13.00 WIB', en: 'Weekdays 08:00–16:00, weekends 08:00–13:00 local time' },
    admission: free,
  },
  'kapuas-waterfront': {
    rating: archivedRating(4.5, 14000),
  },
  'rumah-radakng': { rating: archivedRating(4.5, 6500) },
  'masjid-mujahidin': { rating: archivedRating(4.9, 2500) },
  'katedral-santo-yoseph': { rating: archivedRating(4.9, 3400) },
  'arboretum-sylva': { operator: 'Universitas Tanjungpura' },
  'paradis-q': { operator: 'Qubu Resort' },
  'kampung-wah-sawah': {
    operator: 'Pondok Pesantren Darul Fikri',
    source: 'https://dpmptsp.kuburayakab.go.id/dpmptsp/wp-content/uploads/2024/01/LAPORAN-KEGIATAN-PENYEDIAAN-PETA-POTENSI-DAN-PELUANG-USAHA-KAB-ATAU-KOTA-2023.pdf#page=73',
  },
};
