import { destinationPath, destinations, topicDestinations } from './destinations';
import type { Locale } from './i18n';

type Copy = {
  title: string;
  description: string;
  duration: string;
  arrival: string;
  start: string;
  stops: [string, string, string];
  returnTrip: string;
  fallback: string;
};

type Itinerary = {
  slug: string;
  stopSlugs: [string, string, string];
  stays: [string, string, string];
  sources: { name: string; url: string }[];
} & Record<Locale, Copy>;

export const itineraries: Itinerary[] = [
  {
    slug: 'pontianak-kapuas',
    stopSlugs: ['keraton-kadriyah', 'masjid-jami', 'kapuas-waterfront'],
    stays: ['45–60', '20–30', '45–60'],
    sources: [
      { name: 'Sisparnas · Istana Kadriah', url: 'https://sisparnas.kemenpar.go.id/p/80116' },
      { name: 'Pemerintah Kota Pontianak · Masjid Jami dan akses sungai', url: 'https://jdih.pontianak.go.id/media/peraturan/2014/2014perda006.pdf#page=63' },
      { name: 'Disporapar Kota Pontianak · Taman Alun Kapuas', url: 'https://disporapar.pontianak.go.id/pariwisata/8' },
    ],
    id: {
      title: 'Wisata setengah hari di Pontianak: Keraton Kadariah hingga Alun Kapuas',
      description: 'Kunjungi Keraton Kadariah dan Masjid Jami di Dalam Bugis, lalu seberangi Kapuas ke taman tepi sungai di depan Balai Kota.',
      duration: 'Sisihkan 3–4 jam di kota, di luar perjalanan antara bandara dan kota.',
      arrival: 'Dari Supadio, pesan taksi atau mobil ke pintu Istana Kadriah di Jalan Tanjung Raya I, Dalam Bugis. Untuk awal yang santai, tiba sekitar pukul 10.00 WIB. Sisparnas mencantumkan jam kunjungan keraton 10.00–17.00 WIB.',
      start: 'Rute dari Supadio ke keraton',
      stops: [
        'Mulai di halaman agar fasad kuning dan serambi terlihat utuh. Sisakan waktu untuk ruang pamer yang dibuka. Lanjutkan berjalan kaki melalui jalan kampung menuju Masjid Jami.',
        'Perhatikan atap bertingkat dan tiang kayu dari area yang diizinkan. Saat ibadah, cukup lihat bagian luar tanpa menghalangi jalur jemaah. Untuk menyeberang, pesan mobil melalui Jembatan Kapuas ke Jalan Rahadi Oesman. Bila memilih sampan, tanyakan apakah ada perjalanan ke Seng Hie, sepakati tarif dan titik turun, lalu lanjutkan ke taman.',
        'Masuk dari Jalan Rahadi Oesman di seberang kantor wali kota. Ikuti jalur taman ke arah sungai dan sisakan waktu untuk duduk menghadap Kapuas sebelum menuju titik jemput.',
      ],
      returnTrip: 'Pesan kendaraan di sisi Jalan Rahadi Oesman. Jika kembali ke Supadio untuk terbang, tentukan jam meninggalkan taman dari batas lapor masuk maskapai, perkiraan lalu lintas saat itu, dan waktu untuk pemeriksaan bandara.',
      fallback: 'Jika penyeberangan air tidak tersedia, gunakan mobil. Jika waktu menipis, akhiri di Dalam Bugis dan pesan mobil langsung ke Supadio. Pada Jumat siang, atur kunjungan masjid di luar waktu salat atau cukup lihat bagian luar.',
    },
    en: {
      title: 'Pontianak half-day itinerary: Kadariah Palace to the Kapuas waterfront',
      description: 'Visit Kadariah Palace and Masjid Jami in Dalam Bugis, then cross the Kapuas to the riverside park opposite City Hall.',
      duration: 'Allow 3–4 hours in the city, plus travel between the airport and town.',
      arrival: 'From Supadio, book a taxi or car to the Istana Kadriah entrance on Jalan Tanjung Raya I in Dalam Bugis. Aim to arrive at about 10:00 for a relaxed start. Sisparnas lists palace visiting hours as 10:00–17:00 local time.',
      start: 'Directions from Supadio to the palace',
      stops: [
        'Start in the courtyard for a full view of the yellow façade and veranda. Leave time for any galleries open to visitors. Follow the village lanes on foot to Masjid Jami.',
        'Look for the tiered roof and timber columns from the areas open to visitors. During prayers, stay outside and keep the congregation’s path clear. To cross the river, book a car via the Kapuas bridge to Jalan Rahadi Oesman. For a sampan crossing, ask if a boat is running to Seng Hie and agree on the fare and landing before continuing to the park.',
        'Enter from Jalan Rahadi Oesman, opposite City Hall. Follow the park paths to the river and leave time to sit overlooking the Kapuas before heading to your pickup point.',
      ],
      returnTrip: 'Arrange pickup on the Jalan Rahadi Oesman side. If you are flying from Supadio, set your departure time from the park using your airline’s check-in cutoff, live traffic and time for airport screening.',
      fallback: 'If boats are unavailable, go by car. If time is tight, end the visit in Dalam Bugis and book a car straight to Supadio. On Fridays, visit the mosque outside midday prayers or stay outside.',
    },
  },
  {
    slug: 'sungai-kakap',
    stopSlugs: ['equator-park', 'taman-rekadena', 'telok-bediri'],
    stays: ['45–60', '90–120', '45–75'],
    sources: [
      { name: 'Desa Jeruju Besar · Equator Park', url: 'https://www.jerujubesar.desa.id/artikel/2026/01/01/wisata-equator-park' },
      { name: 'Desa Jeruju Besar · Taman Agro Rekadena', url: 'https://cpldesa.kuburaya.go.id/artikel/2026/01/01/taman-agro-rekadena' },
      { name: 'Dinas Lingkungan Hidup Kubu Raya · Telok Bediri', url: 'https://dlh.kuburayakab.go.id/read/9/sukses-ubah-mangrove-sungai-kupah-rudi-hartono-boyong-kalpataru' },
    ],
    id: {
      title: 'Sehari di Sungai Kakap: Equator Park, Rekadena dan Telok Bediri',
      description: 'Rute mobil sehari dari Supadio atau Pontianak untuk mengunjungi dua tujuan di Jeruju Besar dan jalur bakau di Desa Sungai Kupah.',
      duration: 'Sisihkan satu hari. Waktu di tiga lokasi sekitar 3–4¼ jam, di luar perjalanan dan makan siang.',
      arrival: 'Pesan mobil dengan sopir untuk seluruh rute sebelum berangkat. Mulai pagi dari Pontianak atau penjemputan yang disepakati di Supadio, lalu arahkan sopir ke Dusun Karya Bhakti, Desa Jeruju Besar. Bawa air minum dan sepakati tempat makan siang serta jam berangkat dari Sungai Kupah.',
      start: 'Rute dari Supadio ke Equator Park',
      stops: [
        'Mulai dari pintu Equator Park di Dusun Karya Bhakti. Gunakan waktu pagi untuk melihat kawasan garis khatulistiwa dan pesisir, lalu kembali ke mobil untuk pindah ke Rekadena.',
        'Gunakan pintu Taman Agro Rekadena di Desa Jeruju Besar. Ikuti jalur kebun kelapa dan buah tropis. Bila ingin piknik atau makan di sini, tanyakan layanan yang tersedia dan sisihkan waktu makan tersendiri.',
        'Masukkan Tanjung Intan, Desa Sungai Kupah, sebagai tujuan. Mulai dari pangkal jalur kayu dan lihat akar bakau dari atas jalur. Sepakati titik jemput yang sama dengan sopir dan periksa akses pada hari kunjungan sebelum meninggalkan Rekadena.',
      ],
      returnTrip: 'Kembali dengan mobil yang sama dari titik jemput di Sungai Kupah. Berangkat selagi terang dan gunakan kondisi jalan terkini untuk memilih rute ke Pontianak atau langsung ke terminal Supadio. Untuk penerbangan pagi, jadwalkan rute ini pada hari sebelumnya.',
      fallback: 'Jika akses jalur bakau ditutup atau hujan membuat perjalanan melambat, akhiri di Rekadena dan pulang lebih awal. Jika jalur bakau menjadi tujuan utama, singkat kunjungan Rekadena dan pertahankan cadangan perjalanan pulang.',
    },
    en: {
      title: 'Sungai Kakap day trip: Equator Park, Rekadena and Telok Bediri',
      description: 'A full-day drive from Supadio or Pontianak to two stops in Jeruju Besar and a mangrove boardwalk in Sungai Kupah village.',
      duration: 'Set aside a full day. The three stops take about 3–4¼ hours, plus driving and lunch.',
      arrival: 'Book a car and driver for the whole route before leaving. Start in the morning from Pontianak or an agreed pickup at Supadio, and ask your driver for Dusun Karya Bhakti in Jeruju Besar village. Bring water and agree on a lunch stop and a departure time from Sungai Kupah.',
      start: 'Directions from Supadio to Equator Park',
      stops: [
        'Use the Equator Park entrance in Dusun Karya Bhakti. Spend the morning exploring the equator area and coastline, then return to your car for the drive to Rekadena.',
        'Use the Taman Agro Rekadena entrance in Jeruju Besar village. Follow the paths past coconut palms and tropical fruit trees. If you want to picnic or eat here, ask what is available and set aside separate time for lunch.',
        'Set your destination to Tanjung Intan, Sungai Kupah village. Start at the wooden boardwalk and look down at the mangrove roots. Keep the same pickup point with your driver and check access for the day before leaving Rekadena.',
      ],
      returnTrip: 'Return in the same car from your agreed pickup in Sungai Kupah. Leave in daylight and use current road conditions to choose a route back to Pontianak or straight to the Supadio terminal. If you have a morning flight, schedule this trip for the previous day.',
      fallback: 'If the boardwalk is closed or rain slows the trip, finish at Rekadena and head back early. If the mangroves are your main reason for going, shorten Rekadena and keep the buffer for your return drive.',
    },
  },
];

export function itineraryPath(locale: Locale, slug: string) {
  return (locale === 'id' ? '/rute/' : '/en/routes/') + slug + '/';
}

export function itineraryStops(itinerary: Itinerary, locale: Locale) {
  return itinerary.stopSlugs.map((slug, index) => {
    const topic = topicDestinations.find((place) => place.slug === slug);
    const place = topic ?? destinations.find((place) => place.slug === slug);
    if (!place) throw new Error(`Unknown itinerary stop: ${slug}`);
    return {
      place,
      href: topic ? (locale === 'id' ? '/topik/' : '/en/topic/') + slug + '/' : destinationPath(locale, slug),
      stay: itinerary.stays[index],
      description: itinerary[locale].stops[index],
    };
  });
}
