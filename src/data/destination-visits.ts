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
