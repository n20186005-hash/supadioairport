import type { Locale } from './i18n';
import type { Destination } from './destinations';

type Localized = Record<Locale, string>;
type Plan = { hours?: Localized; admission?: Localized; source?: string };

const daily = (time: string): Localized => ({ id: `Setiap hari ${time} WIB`, en: `Daily ${time} local time (WIB)` });
const free = { id: 'Gratis untuk kunjungan biasa, sesuai daftar Sisparnas.', en: 'Free for regular visits, as listed by Sisparnas.' };

export const publishedPlans: Partial<Record<string, Plan>> = {
  'rumah-adat-melayu': { hours: daily('07:00–21:00'), admission: free, source: 'https://sisparnas.kemenpar.go.id/p/79964' },
  'kampung-tenun': { hours: daily('07:00–21:00'), admission: free, source: 'https://sisparnas.kemenpar.go.id/p/79959' },
  'equator-park': {
    hours: { id: '07:00–19:30 WIB setiap hari menurut laporan DPMPTSP 2023. Cek waktu masuk terakhir pada hari kunjungan.', en: 'Daily 07:00–19:30 WIB in the 2023 DPMPTSP report. Check the day’s last entry time.' },
    admission: { id: 'Rp10.000 per orang dalam laporan DPMPTSP 2023. Cek tarif di loket.', en: 'Rp10,000 per person in the 2023 DPMPTSP report. Check the gate price.' },
    source: 'https://dpmptsp.kuburayakab.go.id/dpmptsp/wp-content/uploads/2024/01/LAPORAN-KEGIATAN-PENYEDIAAN-PETA-POTENSI-DAN-PELUANG-USAHA-KAB-ATAU-KOTA-2023.pdf#page=76',
  },
  'agrowisata-rasau': {
    hours: { id: 'Atur waktu kunjungan dan kegiatan tanam dengan Gapoktan Sinar Jaya.', en: 'Arrange your visit time and planting activities with Gapoktan Sinar Jaya.' },
    admission: { id: 'Sepakati biaya kegiatan langsung dengan kelompok tani sebelum berangkat.', en: 'Agree on any activity fee with the farmer group before leaving.' },
  },
};

export const suggestedMinutes: Partial<Record<string, string>> = {
  'taman-digulis': '25–40', 'makam-kesultanan': '30–45', 'rumah-adat-melayu': '30–45', 'rumah-radakng': '35–50',
  'masjid-jami': '20–30', 'vihara-karaniya-metta': '20–30', 'aloe-vera-center': '35–50', 'pelabuhan-seng-hie': '20–30',
  'kampung-tenun': '45–75', 'psp-oleh-oleh': '30–45', 'umkm-dekranasda': '25–40', 'masjid-mujahidin': '20–35',
  'katedral-santo-yoseph': '20–35', 'taman-catur': '20–30', 'arboretum-sylva': '35–60', 'paradis-q': '90–150',
  'hutan-albasia': '40–60', 'danau-hoce': '35–60', 'telok-bediri': '45–75', 'equator-park': '45–60',
  'kakap-square': '30–45', 'mangrove-dabong': '60–90', 'pantai-tengkuyung': '45–75', 'taman-rekadena': '90–120',
  'taman-strawberry': '35–60', 'wisata-saung-nila': '35–60', 'agrowisata-rasau': '45–75',
  'rumah-betang-ambawang': '25–45', 'vihara-maitreya': '20–35', 'kampung-wah-sawah': '45–75', 'makam-raja-kubu': '20–35',
};

const byKind: Record<Destination['kind'], { hours: Localized; fees: Localized; conduct: Localized }> = {
  worship: {
    hours: { id: 'Pilih waktu di luar ibadah atau upacara dan ikuti arahan pengurus untuk akses ke bagian dalam.', en: 'Visit outside services or ceremonies and follow the caretakers’ directions for interior access.' },
    fees: { id: 'Tanyakan ketentuan kunjungan dan sumbangan kepada pengurus di pintu masuk.', en: 'Ask the caretakers at the entrance about visitor arrangements and donations.' },
    conduct: { id: 'Gunakan pakaian sopan, jaga suara dan sisakan jalur untuk jemaah atau peziarah.', en: 'Dress respectfully, keep voices low and leave paths clear for worshippers or pilgrims.' },
  },
  water: {
    hours: { id: 'Utamakan siang hari. Tanyakan akses tepian dan jadwal kegiatan air kepada pengelola sebelum berangkat.', en: 'Visit in daylight. Ask the site contact about shoreline access and any water activity schedule before setting out.' },
    fees: { id: 'Tanyakan tarif akses dan pisahkan biaya perahu, pemandu atau kegiatan air dalam anggaran.', en: 'Ask about access charges and budget separately for boats, guides or other water activities.' },
    conduct: { id: 'Tetap di jalur yang terbuka dan gunakan titik jemput di darat. Jangan menghalangi tambatan atau akses perahu warga.', en: 'Stay on open paths and use a pickup point on land. Keep moorings and local boat access clear.' },
  },
  market: {
    hours: { id: 'Datang saat toko atau ruang pamer beroperasi. Untuk melihat perajin bekerja, atur waktu langsung dengan perajin.', en: 'Go during shop or showroom trading hours. Arrange a time directly with the artisan to watch them work.' },
    fees: { id: 'Tanyakan harga barang atau sesi kunjungan kepada penjual sebelum membayar.', en: 'Ask the seller for product prices or any visit fee before paying.' },
    conduct: { id: 'Jaga lorong tetap terbuka dan minta izin sebelum memotret orang, alat kerja atau produk dari dekat.', en: 'Keep aisles clear and ask before photographing people, tools or products close up.' },
  },
  museum: {
    hours: { id: 'Cek jadwal kunjungan, acara dan akses ruang dalam pada kanal pengelola.', en: 'Check visiting times, events and interior access with the venue.' },
    fees: { id: 'Tanyakan tiket kunjungan biasa dan biaya tersendiri untuk tur atau kegiatan.', en: 'Ask about standard admission and any separate fees for tours or activities.' },
    conduct: { id: 'Jaga akses tangga dan pintu tetap terbuka. Ikuti aturan foto dan sentuh benda pamer hanya jika diizinkan.', en: 'Keep stairs and doorways clear. Follow photography rules and touch exhibits only where invited.' },
  },
  park: {
    hours: { id: 'Pilih waktu terang dan cek jadwal gerbang atau loket pada hari kunjungan.', en: 'Visit in daylight and check the gate or ticket desk hours for your day.' },
    fees: { id: 'Tanyakan tarif akses, parkir dan kegiatan secara terpisah di pintu masuk.', en: 'Ask separately about entry, parking and activity fees at the entrance.' },
    conduct: { id: 'Gunakan jalur yang dibuka, pakai alas kaki yang sesuai dan bawa kembali sampah.', en: 'Use open paths, wear suitable shoes and take your litter with you.' },
  },
  monument: {
    hours: { id: 'Cek jadwal ruang pamer dan akses pelataran sebelum berangkat.', en: 'Check exhibition hours and access to the grounds before setting out.' },
    fees: { id: 'Cek biaya ruang pamer secara terpisah dari akses pelataran.', en: 'Check exhibition charges separately from access to the grounds.' },
    conduct: { id: 'Gunakan penyeberangan dan jalur pejalan kaki untuk mendekati monumen.', en: 'Use marked crossings and pedestrian routes when approaching the monument.' },
  },
};

export function visitorPlan(place: Destination, locale: Locale) {
  const copy = byKind[place.kind];
  const plan = publishedPlans[place.slug];
  return {
    hours: (plan?.hours ?? copy.hours)[locale],
    fees: (plan?.admission ?? copy.fees)[locale],
    conduct: copy.conduct[locale],
    source: plan?.source,
  };
}
