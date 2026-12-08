import type { Locale } from './i18n';

type Stewardship = Record<Locale, string> & { source: string };
const cityParks = {
  id: 'Dinas Pekerjaan Umum dan Penataan Ruang Kota Pontianak mengelola taman ini sebagai ruang terbuka kota.',
  en: 'Pontianak’s public works and spatial planning department manages the park as municipal open space.',
  source: 'https://jurnal.untan.ac.id/index.php/JMHMS/article/download/36828/75676583483#page=3',
};
export const destinationStewardship: Partial<Record<string, Stewardship>> = {
  'taman-digulis': cityParks,
  'taman-catur': cityParks,
  'makam-kesultanan': {
    id: 'Pemerintah Kota Pontianak menerima pengelolaan kawasan yang telah direvitalisasi pada April 2025. Ikuti ketentuan setempat ketika memasuki area ziarah.',
    en: 'The City of Pontianak took over management of the renovated grounds in April 2025. Follow local instructions in the pilgrimage area.',
    source: 'https://kelbatulayang.pontianak.go.id/berita/Makam-Kesultanan-Pontianak-Siap-Menjadi-Destinasi-Wisata-Sejarah-dan-Religi-Kelas-Dunia',
  },
  'rumah-radakng': {
    id: 'Pemerintah Provinsi Kalimantan Barat mengelola Rumah Radakng. Gubernur menyampaikan status pengelolaan tersebut dalam rapat Dewan Adat Dayak pada Desember 2025.',
    en: 'The West Kalimantan provincial government manages Rumah Radakng. The governor confirmed this arrangement at a Dayak Customary Council meeting in December 2025.',
    source: 'https://harianberkat.com/2025/12/07/buka-rakor-dad-2025-gubernur-ria-norsan-sampaikan-komitmen-untuk-kemajuan-masyarakat-dayak-di-kalbar/',
  },
  'masjid-jami': {
    id: 'Pengurus Masjid Jami Sultan Syarif Abdurrahman mengatur kegiatan ibadah dan menjadi rujukan untuk akses pengunjung ke ruang salat.',
    en: 'The mosque committee oversees worship and is the contact for visitor access to the prayer hall.',
    source: 'https://rakyatempatlawang.bacakoran.co/amp/28226/wisata-religi-2025-menyelami-jejak-sejarah-di-masjid-jami-pontianak-kalimantan-barat',
  },
  'vihara-karaniya-metta': {
    id: 'Yayasan Vihara Bodhisatva Karaniya Metta menangani urusan vihara dan berperan dalam perawatan bangunan bersejarah ini.',
    en: 'The Bodhisatva Karaniya Metta temple foundation oversees temple affairs and helps care for the historic building.',
    source: 'https://pariwisataindonesia.id/budaya-dan-sejarah/sekelumit-sejarah-vihara-bodhisatva-karaniya-metta-di-pontianak/',
  },
  'masjid-mujahidin': {
    id: 'Yayasan Mujahidin Pontianak tercantum sebagai kontak Masjid Raya Mujahidin di direktori Kementerian Agama.',
    en: 'The Ministry of Religious Affairs lists the Mujahidin Pontianak Foundation as the contact for Mujahidin Grand Mosque.',
    source: 'https://simas.kemenag.go.id/profil/masjid/01.1.20.13.01.000023',
  },
  'katedral-santo-yoseph': {
    id: 'Katedral berada di Paroki Katedral Santo Yosef Pontianak. Untuk jadwal misa dan akses ruang ibadah, ikuti arahan petugas paroki.',
    en: 'The cathedral belongs to Pontianak’s St Joseph Cathedral parish. Follow parish staff directions for Mass times and access to worship areas.',
    source: 'https://kemenagpontianak.com/gereja-katolik/',
  },
  'hutan-albasia': {
    id: 'Pemerintah Kabupaten Kubu Raya mencatat tim pengelola lokal yang diwakili Rizal Efendi dalam profil Hutan Wisata Albasia.',
    en: 'Kubu Raya Regency identifies a local management team represented by Rizal Efendi in its profile of Hutan Wisata Albasia.',
    source: 'https://www.kuburaya.go.id/seputar-kuburaya/berita/dampak-covid-19-wisata-hutan-albasia-di-kubu-raya-minim-pengunjung',
  },
  'danau-hoce': {
    id: 'Danau Hoce dikembangkan oleh keluarga pemilik lahan di Kuala Dua. Dalam dokumentasi IAIN Pontianak, Murni menjelaskan perannya sebagai pengelola.',
    en: 'The landowning family developed Danau Hoce in Kuala Dua. In an IAIN Pontianak field report, Murni explains her role as manager.',
    source: 'https://lp2m.iainptk.ac.id/search?max-results=10&reverse-paginate=true&updated-max=2024-08-29T08%3A50%3A00%2B07%3A00',
  },
  'kampung-tenun': {
    id: 'Kunjungan kampung dan promosi kerajinan didukung kelompok sadar wisata setempat. Perajin menjadi kontak untuk kegiatan menenun di rumah produksi masing-masing.',
    en: 'The local tourism awareness group supports village visits and textile promotion. Arrange weaving visits with individual artisans at their workshops.',
    source: 'https://smexpo.pertamina.com/s/kerajinan-kampung-wisata-tenun-khatulistiwa',
  },
  'umkm-dekranasda': {
    id: 'UMKM Center ini merupakan fasilitas Dewan Kerajinan Nasional Daerah (Dekranasda) Kota Pontianak.',
    en: 'This small-business centre belongs to Pontianak’s Regional National Crafts Council (Dekranasda).',
    source: 'https://pontianak.go.id/pontianak-hari-ini/berita/KADIN-Pontianak-dan-Dekranasda-Jajaki-Kolaborasi-untuk-Perkuat-UMKM-Lokal',
  },
  'telok-bediri': {
    id: 'Kelompok Sadar Wisata Desa Sungai Kupah mengembangkan kegiatan wisata mangrove dan mendampingi penanaman bersama pengunjung.',
    en: 'The Sungai Kupah village tourism awareness group develops mangrove tourism and guides visitors taking part in planting.',
    source: 'https://www.kuburaya.go.id/seputar-kuburaya/berita/desa-sungai-kupah-kembangkan-penanaman-mangrove-digital-untuk-wisatawan',
  },
  'equator-park': {
    id: 'BUMDes Jeruju Berkah mengelola kawasan wisata milik Desa Jeruju Besar. Pokdarwis Jeruju Jaya menjadi kontak kunjungan desa.',
    en: 'Village enterprise BUMDes Jeruju Berkah manages this Jeruju Besar village attraction. Pokdarwis Jeruju Jaya is the village visitor contact.',
    source: 'https://media.suara.com/microsite/kemendesa/documents/profil-desa-wisata-jeruju-besar-kabupaten-kubu-raya-6167a5af74a9a.pdf#page=2',
  },
  'agrowisata-rasau': {
    id: 'Gapoktan Sinar Jaya mengembangkan Edu Park untuk pelatihan penanaman di Rasau Jaya III. Tanyakan kegiatan kunjungan kepada kelompok tani.',
    en: 'The Gapoktan Sinar Jaya farmers’ association developed Edu Park for planting training in Rasau Jaya III. Ask the association about visitor activities.',
    source: 'https://distan.kalbarprov.go.id/berita/kadistan-tph-kalbar-kunjungi-agrowisata-di-rasau-jaya-3-kubu-raya/',
  },
  'rumah-betang-ambawang': {
    id: 'Pemerintah Kabupaten Kubu Raya memimpin penataan kawasan rumah panjang di Desa Lingga sebagai ruang budaya. Hubungi pihak desa terkait akses kunjungan.',
    en: 'Kubu Raya Regency is leading the development of the Lingga longhouse grounds as a cultural space. Contact the village for visitor access.',
    source: 'https://kuburaya.go.id/seputar-kuburaya/berita/siapkan-rumah-betang-lingga-jadi-cagar-budaya-dan-ruang-publik-sujiwo-tahun-depan-tuntas',
  },
  'kakap-square': {
    id: 'Kelompok Sadar Wisata Sungai Kakap dan warga mengelola layanan kapal wisata yang didokumentasikan di Dusun Nirwana. Hubungi pihak desa untuk akses tepian dan layanan yang tersedia saat berkunjung.',
    en: 'Sungai Kakap’s tourism awareness group and residents operated the visitor boats documented in Dusun Nirwana. Ask the village about current waterside access and services.',
    source: 'https://jurnal.untan.ac.id/index.php/JMHMS/article/download/51725/75676591740/0#page=2',
  },
};
