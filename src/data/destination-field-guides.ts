import type { Locale } from './i18n';

type FieldGuide = {
  context: string;
  walk: string;
  photoPoint: string;
  question: string;
  answer: string;
};

export const destinationFieldGuides: Partial<Record<string, Record<Locale, FieldGuide>>> = {
  'taman-digulis': {
    id: {
      context: "Nama Digulis mengingatkan pada para aktivis yang dibuang ke Boven Digoel. Ruang hijau dan tugu di bundaran memberi dua cara membaca kawasan ini: sebagai taman kota dan sebagai tempat mengenang sejarah.",
      walk: "Dari sisi Ahmad Yani, masuk ke jalur taman, bergerak ke arah bundaran dari dalam taman, lalu putar balik sebelum jalur kendaraan.",
      photoPoint: "Bingkai tugu dari tepi taman dan gunakan pepohonan sebagai latar depan.",
      question: "Apakah perlu menyeberang ke tengah bundaran?",
      answer: "Tidak. Untuk foto tugu dan kunjungan taman, tetap di jalur pejalan kaki di sisi bundaran.",
    },
    en: {
      context: "Digulis recalls activists exiled to Boven Digoel. The green space and the roundabout monument give the area two roles: a city park and a place of remembrance.",
      walk: "Enter from the Ahmad Yani side, follow the park path towards the roundabout, then turn back before reaching traffic lanes.",
      photoPoint: "Frame the monument from the park edge, using the trees in the foreground.",
      question: "Do I need to cross to the middle of the roundabout?",
      answer: "No. For views of the monument and a park visit, stay on the paths beside the roundabout.",
    },
  },
  'makam-kesultanan': {
    id: {
      context: "Kompleks Batulayang menyimpan makam sultan pertama Pontianak, Syarif Abdurrahman Alkadrie, dan generasi sesudahnya. Penanda nama membantu membaca kesinambungan sejarah kesultanan.",
      walk: "Dari pintu kompleks di Jalan Khatulistiwa, ikuti jalur pengunjung ke bagian makam utama, lalu kembali lewat akses yang sama.",
      photoPoint: "Ambil gambar gerbang atau bagian luar kompleks. Mintalah izin sebelum memotret nisan dari dekat.",
      question: "Bisakah digabung dengan Tugu Khatulistiwa?",
      answer: "Bisa dalam satu kunjungan ke Pontianak Utara. Simpan pin tersendiri untuk kedua tempat dan gunakan kendaraan antarperhentian.",
    },
    en: {
      context: "Batulayang contains the tomb of Pontianak’s first sultan, Syarif Abdurrahman Alkadrie, and graves from later generations. The name markers help visitors trace the sultanate’s history.",
      walk: "Enter from Jalan Khatulistiwa, follow the visitor path towards the main tombs, and return through the same entrance.",
      photoPoint: "Photograph the entrance or the exterior. Ask permission before taking close-ups of graves.",
      question: "Can I pair this with the Equator Monument?",
      answer: "Yes, on a North Pontianak outing. Save a separate pin for each site and take a vehicle between stops.",
    },
  },
  'rumah-adat-melayu': {
    id: {
      context: "Rumah adat ini membawa unsur rumah panggung Melayu ke ruang budaya kota. Tangga depan mengarahkan pandangan ke serambi, sementara atap membentuk siluet yang paling mudah dibaca dari halaman.",
      walk: "Masuk ke kompleks dari Jalan Sutan Syahrir. Lihat tampak depan dari halaman, lalu bergeser ke samping untuk membandingkan elevasi lantai dengan tanah.",
      photoPoint: "Gunakan sudut serong dari halaman agar tangga, serambi dan garis atap terlihat dalam satu bingkai.",
      question: "Apakah ini bangunan yang sama dengan Rumah Radakng?",
      answer: "Keduanya ada di kawasan budaya yang sama. Rumah Melayu dikenali dari serambi depan dan tangga, sedangkan Rumah Radakng berbentuk rumah panjang.",
    },
    en: {
      context: "This cultural venue brings Malay raised-house forms into the city. The front stairs lead the eye towards the veranda, while the roofline is clearest from the grounds.",
      walk: "Enter the complex from Jalan Sutan Syahrir. View the front from the grounds, then move to one side to compare the floor level with the ground.",
      photoPoint: "Shoot diagonally from the grounds to include the stairs, veranda and roofline in one frame.",
      question: "Is this the same building as Rumah Radakng?",
      answer: "They share the cultural precinct. Look for the front veranda and stairs at the Malay house and the extended longhouse form at Rumah Radakng.",
    },
  },
  'rumah-radakng': {
    id: {
      context: "Bangunan ini menghadirkan bentuk rumah panjang Dayak dalam skala ruang budaya kota. Deretan penyangga, tangga dan serambi memanjang memperlihatkan cara bangunan menampung kegiatan bersama.",
      walk: "Mulai di ujung halaman untuk melihat keseluruhan panjang bangunan, susuri sisi luarnya, lalu periksa akses ke serambi di tangga masuk.",
      photoPoint: "Potret dari salah satu ujung secara diagonal agar deretan tiang memberi skala pada rumah panjang.",
      question: "Apa yang bisa dilihat jika sedang ada acara?",
      answer: "Gunakan halaman yang dibuka untuk melihat bentuk panggung dan panjang bangunan. Sisakan akses tangga bagi peserta kegiatan.",
    },
    en: {
      context: "This building interprets the Dayak longhouse at the scale of a city cultural venue. Repeated supports, stairs and a long veranda show how the building accommodates communal activities.",
      walk: "Start at one end of the grounds to take in the full length, walk along the outside, and check veranda access at the entrance stairs.",
      photoPoint: "Take a diagonal view from one end so the repeating columns show the longhouse’s scale.",
      question: "What can I see if an event is taking place?",
      answer: "Use any open grounds to see the raised structure and the length of the building. Leave the stairs clear for event attendees.",
    },
  },
  'masjid-jami': {
    id: {
      context: "Letak masjid kayu dekat Keraton Kadariah mempertemukan pusat ibadah dan pusat kesultanan dalam satu kampung. Atap bertingkat dan penyangga kayu menjadi pembeda utama dengan masjid besar yang lebih baru di kota.",
      walk: "Berjalan dari halaman keraton melalui jalan kampung Dalam Bugis. Lihat fasad dari pelataran masjid dan ikuti arahan setempat sebelum mendekati ruang salat.",
      photoPoint: "Ambil foto dari sisi pelataran supaya atap terlihat utuh tanpa menghalangi jalan jemaah.",
      question: "Bagaimana mengatur kunjungan pada Jumat siang?",
      answer: "Lihat bagian luar dari area yang dibuka atau jadwalkan kunjungan di luar waktu salat Jumat.",
    },
    en: {
      context: "Standing near Kadariah Palace, this timber mosque brings worship and royal history together in one neighbourhood. Its tiered roof and wooden supports distinguish it from the city’s more recent grand mosques.",
      walk: "Walk from the palace grounds through Dalam Bugis. View the façade from the mosque grounds and follow local directions before approaching the prayer hall.",
      photoPoint: "Shoot from the edge of the grounds to include the entire roof while leaving worshippers’ paths clear.",
      question: "How should I plan a Friday midday visit?",
      answer: "View the exterior from areas open to visitors or schedule your stop outside Friday prayers.",
    },
  },
  'vihara-karaniya-metta': {
    id: {
      context: "Kelenteng Tiga berada di lingkungan niaga lama dekat Kapuas. Letaknya di antara jalan pasar memperlihatkan hubungan antara tempat ibadah dan komunitas pedagang kota.",
      walk: "Datang dari Jalan Sultan Muhammad, cari fasad kelenteng dari arah Pasar Kapuas Indah, lalu berjalan kembali melalui jalur umum ketika ruang ibadah dipakai.",
      photoPoint: "Foto detail fasad dari ambang jalan umum. Mundur hanya bila ruang pejalan kaki mencukupi.",
      question: "Bisakah berhenti sebentar dalam rute tepi Kapuas?",
      answer: "Ya. Luangkan waktu untuk fasad dan kawasan pasar sebelum melanjutkan perjalanan di pusat kota.",
    },
    en: {
      context: "Kelenteng Tiga stands in the old trading district near the Kapuas. Its market-street setting shows how a place of worship fits into the city’s commercial community.",
      walk: "Approach along Jalan Sultan Muhammad, find the temple façade from the Pasar Kapuas Indah side, and stay on public lanes when worship is in progress.",
      photoPoint: "Photograph façade details from the public street. Step back only where pedestrian space allows.",
      question: "Can I make a short stop during a Kapuas waterfront visit?",
      answer: "Yes. Leave time for the façade and nearby market streets before continuing through central Pontianak.",
    },
  },
  'aloe-vera-center': {
    id: {
      context: "Pusat budidaya ini menghubungkan tanaman lidah buaya dengan produk olahan Pontianak. Perhatikan perbedaan antara barisan tanaman, area perawatan, dan ruang pengolahan yang dibuka kepada pengunjung.",
      walk: "Minta turun di Jalan Budi Utomo No. 29. Mulai dari penerimaan dan gunakan jalur kebun yang ditunjukkan petugas.",
      photoPoint: "Ambil foto menyusuri barisan lidah buaya dari tepi jalur, tanpa berdiri di bedengan.",
      question: "Bagaimana bila hanya kebun yang dibuka?",
      answer: "Fokus pada bentuk daun dan jarak tanam. Jadikan pengolahan sebagai tambahan bila petugas mengizinkan.",
    },
    en: {
      context: "This cultivation centre connects aloe plants with Pontianak’s processed products. Look for the distinction between growing rows, work areas and any processing space open to visitors.",
      walk: "Ask to be dropped at Jalan Budi Utomo No. 29. Start at reception and use the garden paths indicated by staff.",
      photoPoint: "Photograph along a row of aloe plants from the path, without stepping onto the beds.",
      question: "What if only the garden is open?",
      answer: "Focus on leaf shape and planting spacing. Treat processing as an extra if staff allow access.",
    },
  },
  'pelabuhan-seng-hie': {
    id: {
      context: "Seng Hie memperlihatkan bagaimana angkutan sungai membentuk kehidupan niaga Pontianak. Bandingkan garis tepi dermaga, badan kapal dan jalan kota yang bertemu di tepian Kapuas.",
      walk: "Masuk dari Jalan Sultan Muhammad dan pilih jalur umum ke tepi sungai. Berhenti di luar area bongkar muat sebelum kembali ke jalan utama.",
      photoPoint: "Dari tepi jalur umum, bingkai kapal dan tepian di seberang Kapuas tanpa memasuki area kerja.",
      question: "Apakah pelabuhan ini titik keberangkatan sampan yang pasti?",
      answer: "Tanyakan ketersediaan, tarif dan titik turun kepada operator setempat sebelum merencanakan penyeberangan.",
    },
    en: {
      context: "Seng Hie shows how river transport shaped commercial life in Pontianak. Compare the edge of the wharf, the boats and the city streets meeting at the Kapuas.",
      walk: "Approach from Jalan Sultan Muhammad and use public access to the river edge. Stop outside freight handling areas before returning to the main road.",
      photoPoint: "Frame boats and the opposite bank from public access, keeping out of working areas.",
      question: "Is this a guaranteed sampan departure point?",
      answer: "Ask a local operator about availability, fare and landing before planning a crossing.",
    },
  },
  'kampung-tenun': {
    id: {
      context: "Corak insang menautkan tradisi tenun Melayu dengan kerja perajin Batulayang. Perhatikan bagaimana pola yang tampak pada kain jadi muncul sedikit demi sedikit di alat tenun.",
      walk: "Masuk melalui Gang Sambas Jaya menuju perajin yang sudah dihubungi. Lihat alat dan kain jadi di tempat yang ditunjukkan tuan rumah, lalu kembali ke titik jemput.",
      photoPoint: "Dengan izin perajin, ambil detail benang atau motif dari sisi alat tenun tanpa mengganggu pekerjaan.",
      question: "Bisakah melihat kegiatan menenun setiap saat?",
      answer: "Atur kunjungan dengan perajin terlebih dahulu agar bisa datang ketika alat tenun sedang dipakai.",
    },
    en: {
      context: "The corak insang pattern connects Malay weaving with the work of Batulayang artisans. Look at how a finished fabric’s pattern develops on the loom.",
      walk: "Enter via Gang Sambas Jaya and head to the weaver you arranged to meet. See tools and finished fabric where your host directs you, then return to your pickup point.",
      photoPoint: "With the weaver’s permission, photograph thread or pattern from beside the loom without interrupting work.",
      question: "Can I see weaving at any time?",
      answer: "Arrange a visit with a weaver first so you can come while the loom is in use.",
    },
  },
  'psp-oleh-oleh': {
    id: {
      context: "Deretan kios PSP menjadikan oleh-oleh bagian dari perjalanan di pusat Pontianak. Perhatikan perbedaan antara produk olahan yang dikemas untuk dibawa pulang dan kerajinan yang perlu dibungkus tersendiri.",
      walk: "Turun di Jalan Pattimura, susuri deretan kios sekali untuk membandingkan barang, lalu kembali ke toko pilihan sebelum memesan kendaraan.",
      photoPoint: "Foto papan deretan kios dari sisi trotoar dan minta izin sebelum memotret barang dari dekat.",
      question: "Bagaimana memilih oleh-oleh untuk penerbangan?",
      answer: "Cek tanggal kedaluwarsa dan kemasan tertutup, lalu cocokkan ketentuan bagasi dengan maskapai.",
    },
    en: {
      context: "PSP’s stalls make souvenir shopping a practical part of a central Pontianak visit. Compare packaged local food with handicrafts that need separate wrapping.",
      walk: "Get out on Jalan Pattimura, walk the stalls once to compare products, then return to your chosen shop before booking a ride.",
      photoPoint: "Photograph the row of signs from the pavement and ask before photographing products close up.",
      question: "How should I choose souvenirs for a flight?",
      answer: "Check expiry dates and sealed packaging, then confirm baggage rules with your airline.",
    },
  },
  'umkm-dekranasda': {
    id: {
      context: "Pusat ini memperkenalkan produk usaha kecil Pontianak dalam satu ruang pamer. Bandingkan bahan, motif, asal produsen dan kemasan untuk membedakan produk tiap usaha.",
      walk: "Minta turun di UMKM Center Dekranasda pada Jalan Sultan Abdurrahman. Mulai dari etalase kerajinan, lalu lihat produk pangan sebelum kembali ke pintu masuk.",
      photoPoint: "Jika petugas mengizinkan, foto motif kerajinan dan label produsennya dalam satu bingkai.",
      question: "Bagaimana mengenali produk dari usaha lokal yang berbeda?",
      answer: "Baca label produsen, lalu tanyakan asal bahan dan apakah barang dibuat atau dikemas di Pontianak.",
    },
    en: {
      context: "This centre brings products from Pontianak’s small businesses into one showroom. Compare materials, patterns, producer names and packaging across the displays.",
      walk: "Ask for UMKM Center Dekranasda on Jalan Sultan Abdurrahman. Start with handicrafts, then browse packaged food before returning to the entrance.",
      photoPoint: "If staff allow photos, include the craft pattern and producer label in the same frame.",
      question: "How can I distinguish products from different local businesses?",
      answer: "Read the producer label and ask about the materials and whether the item is made or packaged in Pontianak.",
    },
  },
  'masjid-mujahidin': {
    id: {
      context: "Masjid raya di koridor Ahmad Yani ini memperlihatkan skala ruang ibadah kota, dengan kubah utama, menara dan pelataran yang membentuk tampak luar.",
      walk: "Mulai dari pelataran di sisi Ahmad Yani. Lihat kubah dan menara dari tepi, lalu gunakan akses yang diarahkan pengurus bila hendak masuk.",
      photoPoint: "Ambil gambar lebar dari sisi pelataran dan pertahankan jalur lurus menuju pintu bagi jemaah.",
      question: "Apa beda kunjungan ke sini dan Masjid Jami?",
      answer: "Mujahidin berada di Ahmad Yani dan mudah dikenali dari kubah serta menaranya. Masjid Jami adalah masjid kayu kesultanan di Dalam Bugis.",
    },
    en: {
      context: "This grand mosque on the Ahmad Yani corridor illustrates the scale of a city place of worship, with a central dome, towers and a broad forecourt shaping its exterior.",
      walk: "Start in the forecourt off Ahmad Yani. View the dome and towers from the side, then use the entrance indicated by mosque staff if going inside.",
      photoPoint: "Take a wide shot from the side of the forecourt and keep the direct route to the entrance clear.",
      question: "How does this visit differ from Masjid Jami?",
      answer: "Mujahidin is on Ahmad Yani and stands out for its dome and towers. Masjid Jami is the sultanate’s timber mosque in Dalam Bugis.",
    },
  },
  'katedral-santo-yoseph': {
    id: {
      context: "Katedral Santo Yoseph adalah gereja Katolik aktif di pusat Pontianak. Tampak depan, jendela hias dan ruang ibadah yang tinggi memberi pengalaman berbeda antara halaman dan bagian dalam.",
      walk: "Masuk dari sisi Jalan Patimura, berhenti di tepi halaman untuk melihat fasad, lalu tanyakan akses kepada petugas bila misa sedang disiapkan.",
      photoPoint: "Foto fasad dari halaman. Jika diizinkan masuk, gunakan cahaya jendela dan hindari lampu kilat selama ibadah.",
      question: "Kapan paling mudah melihat bagian dalam tanpa mengganggu?",
      answer: "Tanyakan jadwal misa atau kegiatan paroki dan kunjungi di luar waktu kegiatan.",
    },
    en: {
      context: "St Joseph’s is an active Catholic cathedral in central Pontianak. The façade, decorative windows and tall sanctuary give visitors different perspectives inside and out.",
      walk: "Approach from Jalan Patimura, stop at the edge of the grounds for the façade, and ask staff about access if preparations for Mass are under way.",
      photoPoint: "Photograph the façade from the grounds. If entry is permitted, use window light and avoid flash during worship.",
      question: "When can I see inside without causing disruption?",
      answer: "Ask about Mass or parish activities and visit outside service times.",
    },
  },
  'taman-catur': {
    id: {
      context: "Bidak dan papan catur memberi identitas pada ruang terbuka di koridor Ahmad Yani. Bentuk geometris di taman kontras dengan pepohonan di sekitarnya.",
      walk: "Turun di sisi Taman Catur pada koridor kampus, ikuti jalur ke area permainan, lalu putar kembali lewat jalan dalam taman.",
      photoPoint: "Bingkai papan dan bidak dari sudut rendah di tepi ruang permainan tanpa menutup jalur.",
      question: "Pin mana yang dipakai untuk taman bertema catur?",
      answer: "Gunakan nama Taman Catur Untan atau Taman Catur Ayani, dan beri tahu pengemudi bahwa tujuannya area permainan catur di Ahmad Yani.",
    },
    en: {
      context: "Chess pieces and a board identify this public space along Ahmad Yani. The park’s geometric forms contrast with the trees around it.",
      walk: "Get out on the Chess Park side of the campus corridor, follow the path to the play area and loop back on the park paths.",
      photoPoint: "Frame the board and pieces from a low angle at the edge of the play space without blocking the path.",
      question: "Which pin is for the chess-themed park?",
      answer: "Use Taman Catur Untan or Taman Catur Ayani and tell your driver you want the chess play area on Ahmad Yani.",
    },
  },
  'arboretum-sylva': {
    id: {
      context: "Arboretum ini memberi konteks botani pada kawasan Untan. Tajuk, batang, akar dan label tanaman membantu membedakan koleksi hidup dari taman rekreasi biasa.",
      walk: "Dari sisi kampus yang mengarah ke Ahmad Yani, ambil jalur bertanda, berhenti di papan nama tanaman, dan kembali lewat rute yang sama bila jalur berikutnya basah.",
      photoPoint: "Pasangkan foto batang atau daun dengan penanda tanamannya agar gambar bisa digunakan untuk identifikasi.",
      question: "Apa yang menarik bila hanya punya waktu singkat?",
      answer: "Pilih satu bagian jalur dan amati beberapa label, bentuk batang, serta perbedaan tajuk pohon.",
    },
    en: {
      context: "The arboretum gives the Untan grounds a botanical dimension. Canopy, trunks, roots and plant labels distinguish a living collection from an ordinary leisure park.",
      walk: "From the Ahmad Yani side of campus, take the signed path, stop at plant markers, and backtrack if the next stretch is wet.",
      photoPoint: "Pair a photo of the trunk or leaves with its plant marker for identification later.",
      question: "What is worth seeing on a short visit?",
      answer: "Take one section of path and compare a few plant labels, trunk shapes and tree canopies.",
    },
  },
  'paradis-q': {
    id: {
      context: "Sebagai bagian dari Qubu Resort, taman air ini menggabungkan kolam dan wahana dengan kebutuhan keluarga yang berbeda. Perhatikan zona bermain dangkal dan persyaratan wahana sebelum menentukan rute.",
      walk: "Gunakan pintu taman air di kawasan Qubu Resort, periksa petunjuk dan aturan wahana, lalu pilih kolam yang sesuai sebelum berjalan ke area lain.",
      photoPoint: "Foto pemandangan kolam dari area kering yang diizinkan dan hindari memotret pengunjung lain tanpa izin.",
      question: "Bagaimana memilih wahana untuk anak?",
      answer: "Periksa ketentuan tinggi badan dan kedalaman air di tiap zona, lalu ikuti petunjuk penjaga kolam.",
    },
    en: {
      context: "Part of Qubu Resort, the water park combines pools and rides for different family needs. Look for shallow play areas and check ride restrictions before planning your visit.",
      walk: "Use the water park entrance at Qubu Resort, check signs and ride rules, then choose a suitable pool before moving to other areas.",
      photoPoint: "Take a wide pool photo from an approved dry area and avoid photographing other visitors without permission.",
      question: "How do I choose rides for children?",
      answer: "Check height rules and water depth in each zone, then follow the lifeguard’s instructions.",
    },
  },
  'hutan-albasia': {
    id: {
      context: "Hutan rekreasi Kuala Dua memperlihatkan bagaimana tegakan albasia dapat memberi ruang teduh di tepian kawasan permukiman. Perhatikan batang yang berjajar, tajuk tinggi dan peralihan dari jalan desa ke jalur tanah.",
      walk: "Dari Jalan KH. Abdurrahman Wahid, gunakan akses yang ditunjukkan untuk pengunjung. Susuri bagian yang berpijak mantap dan kembali ke pintu saat tanah mulai licin.",
      photoPoint: "Bidik sejajar barisan pohon untuk menangkap kedalaman dan cahaya di bawah tajuk.",
      question: "Apa yang sebaiknya dibawa saat musim hujan?",
      answer: "Pakai alas kaki berdaya cengkeram dan simpan rute kembali ke titik turun sebelum masuk jalur tanah.",
    },
    en: {
      context: "Kuala Dua’s recreation woodland shows how stands of albasia create shade near a settled area. Look for rows of trunks, a high canopy and the change from village road to earthen path.",
      walk: "Use the visitor entrance off Jalan KH. Abdurrahman Wahid. Follow firm ground and turn back to the entrance when the surface becomes slippery.",
      photoPoint: "Shoot along the rows of trees to show depth and the light beneath the canopy.",
      question: "What should I bring in the wet season?",
      answer: "Wear grippy shoes and save your route back to the drop-off before entering earthen trails.",
    },
  },
  'danau-hoce': {
    id: {
      context: "Nama Hobby Center menandai fungsi danau ini sebagai tempat rekreasi di Kuala Dua. Garis tepian dan pantulan pepohonan menjadi fokus utama dari jalur yang terbuka bagi pengunjung.",
      walk: "Masuk ke akses Danau Hoce di Kuala Dua, ikuti tepian yang terbuka, lalu kembali ke titik masuk sebelum memasuki bagian tepi yang tidak memiliki jalur.",
      photoPoint: "Bingkai permukaan air dari pijakan yang stabil dan biarkan pepohonan di seberang menjadi latar.",
      question: "Apakah saya perlu mengitari danau?",
      answer: "Tidak. Kunjungan singkat bisa dilakukan dari salah satu bagian tepian yang dibuka.",
    },
    en: {
      context: "The name Hobby Center reflects the lake’s recreational role in Kuala Dua. Its shoreline and reflected trees are best seen from the visitor side.",
      walk: "Enter via the Danau Hoce access in Kuala Dua, follow the open shore and turn back at the end of the visitor path.",
      photoPoint: "Frame the water from firm ground and use the trees on the far side as a backdrop.",
      question: "Do I need to walk around the whole lake?",
      answer: "No. A short visit works from one open stretch of shoreline.",
    },
  },
  'telok-bediri': {
    id: {
      context: "Konservasi yang dirintis warga Sungai Kupah menghubungkan pemulihan mangrove dengan kunjungan pesisir. Jalur kayu memberi pandangan dari atas tanpa menginjak substrat tempat akar bakau tumbuh.",
      walk: "Gunakan akses Tanjung Intan, mulai dari pangkal jalur kayu dan kembali ke titik jemput melalui jalur terbuka yang sama.",
      photoPoint: "Foto akar bakau dari sisi jalur kayu, sisakan ruang bagi orang yang melintas.",
      question: "Apakah bisa digabung dengan Jeruju Besar?",
      answer: "Bisa. Gunakan kendaraan dari Equator Park atau Rekadena dan sepakati jemput kembali di Tanjung Intan.",
    },
    en: {
      context: "Conservation led by Sungai Kupah residents connects mangrove recovery with coastal visits. The timber boardwalk lets visitors look down at the mangroves without stepping onto the mud where their roots grow.",
      walk: "Use the Tanjung Intan approach, start at the boardwalk entrance and return to your pickup point along the same open path.",
      photoPoint: "Photograph mangrove roots from the edge of the boardwalk, leaving space for people to pass.",
      question: "Can I combine this with Jeruju Besar?",
      answer: "Yes. Take a vehicle from Equator Park or Rekadena and arrange pickup in Tanjung Intan.",
    },
  },
  'equator-park': {
    id: {
      context: "Desa Jeruju Besar mengembangkan Equator Park sebagai tempat rekreasi dan belajar di pesisir. Penanda khatulistiwa dan tumbuhan pesisir memberi dua fokus, dengan gazebo sebagai tempat jeda di antaranya.",
      walk: "Masuk dari Dusun Karya Bhakti, cari area penanda khatulistiwa, lanjutkan ke bagian pesisir yang dibuka dan kembali melalui gazebo.",
      photoPoint: "Ambil gambar penanda dari jalur yang menghadap pesisir agar konteks lokasi terlihat.",
      question: "Apakah ini Tugu Khatulistiwa di Pontianak?",
      answer: "Equator Park berada di Desa Jeruju Besar, Kubu Raya. Gunakan nama desa dalam pencarian peta untuk membedakannya dari tugu kota.",
    },
    en: {
      context: "Jeruju Besar developed Equator Park as a coastal recreation and learning site. Its equator marker and coastal vegetation offer two things to look for, with gazebos for a break between them.",
      walk: "Enter from Dusun Karya Bhakti, find the equator marker, then follow open paths towards the coast and return via the gazebos.",
      photoPoint: "Photograph the marker from the coastal-facing path to show its setting.",
      question: "Is this the Equator Monument in Pontianak?",
      answer: "Equator Park is in Jeruju Besar village, Kubu Raya. Include the village in your map search to distinguish it from the city monument.",
    },
  },
  'kakap-square': {
    id: {
      context: "Kakap Square masuk daftar wisata alam Kubu Raya di Dusun Nirwana. Nilai kunjungannya ada pada kedekatan kawasan kampung dengan sungai dan penggunaan tepian oleh warga.",
      walk: "Minta turun di Dusun Nirwana, ikuti akses umum menuju tepi sungai dan kembali ke titik jemput tanpa memasuki tambatan pribadi.",
      photoPoint: "Gunakan sisi darat yang terbuka untuk memasukkan tepian desa dan bentang sungai ke satu bingkai.",
      question: "Apa yang perlu disebutkan kepada pengemudi?",
      answer: "Sebut Kakap Square di Dusun Nirwana, Desa Sungai Kakap, dan tentukan titik jemput pulang sebelum turun.",
    },
    en: {
      context: "Kubu Raya lists Kakap Square as a nature stop in Dusun Nirwana. Its appeal is the village’s relationship with the river and the way residents use the waterside.",
      walk: "Get out in Dusun Nirwana, follow public access towards the river and return to your pickup point without entering private moorings.",
      photoPoint: "Use an open spot on land to frame the village shore and river together.",
      question: "What should I tell my driver?",
      answer: "Give the name Kakap Square in Dusun Nirwana, Sungai Kakap village, and arrange return pickup before getting out.",
    },
  },
  'mangrove-dabong': {
    id: {
      context: "Beteng Batang Dabong menempatkan bakau sebagai bagian dari lanskap desa pesisir. Dari jalur yang dibuka, amati perubahan antara tajuk, akar dan saluran air.",
      walk: "Tentukan titik temu di Desa Dabong sebelum berangkat, ikuti rute yang diarahkan warga, lalu kembali sebelum jadwal angkutan pulang.",
      photoPoint: "Cari bingkai antara tajuk dan saluran air dari jalur yang dibuka. Hindari turun ke lumpur.",
      question: "Apa yang perlu diatur sebelum berangkat?",
      answer: "Hubungi pengelola atau kontak desa untuk memastikan titik awal, pendamping bila diperlukan dan moda pulang.",
    },
    en: {
      context: "At Beteng Batang Dabong, mangroves are part of the coastal village landscape. From the open route, look for changes between the canopy, roots and water channels.",
      walk: "Arrange a meeting point in Dabong village before setting out, follow the locally indicated route and return before your transport departs.",
      photoPoint: "Frame the gap between canopy and water from the open path. Avoid stepping onto the mud.",
      question: "What should I arrange before leaving?",
      answer: "Ask the site or village contact about the start point, a guide if needed and transport back.",
    },
  },
  'pantai-tengkuyung': {
    id: {
      context: "Tengkuyung adalah tujuan pesisir Sungai Nibung di Teluk Pakedai. Perubahan pasang menonjolkan peralihan antara garis air dan vegetasi tepian, sehingga titik pandang berubah sepanjang hari.",
      walk: "Cek akses dari Sungai Nibung dan pilih lintasan tepi yang kering. Jadikan jalur masuk sebagai patokan pulang.",
      photoPoint: "Foto garis pantai dari daratan untuk menunjukkan hubungan antara vegetasi dan air tanpa mengejar posisi di tepi pasang.",
      question: "Bagaimana jika pasang tinggi?",
      answer: "Tetap di darat dan pilih pandangan dari pinggir vegetasi. Gunakan akses yang diarahkan warga pada hari kunjungan.",
    },
    en: {
      context: "Tengkuyung is a coastal stop in Sungai Nibung, Teluk Pakedai. The tide changes the relationship between the waterline and shore vegetation, shifting views throughout the day.",
      walk: "Check access from Sungai Nibung and choose a dry route along the shore. Use your entry path as the return landmark.",
      photoPoint: "Photograph the coast from dry ground to show the vegetation and water together without approaching the rising tide.",
      question: "What if the tide is high?",
      answer: "Stay on dry land and view the shoreline from the vegetation edge. Ask locally which access to use that day.",
    },
  },
  'taman-rekadena': {
    id: {
      context: "Rekadena berawal dari pengembangan lahan perkebunan dan kembali menerima pengunjung setelah jeda pandemi. Pohon kelapa dan tanaman buah membentuk ruang rekreasi di antara petak budidaya.",
      walk: "Gunakan pintu di Jalan Desa Jeruju Besar. Susuri jalur kebun kelapa, lihat bagian buah tropis yang dibuka dan kembali ke titik kendaraan.",
      photoPoint: "Bingkai lorong pohon kelapa dari jalur yang dipakai pengunjung.",
      question: "Apakah mudah disambung ke Equator Park?",
      answer: "Keduanya masuk rute Jeruju Besar. Simpan dua pin dan gunakan kendaraan untuk berpindah antarakses.",
    },
    en: {
      context: "Rekadena grew out of an agricultural estate and reopened after a pandemic pause. Coconut palms and fruit trees shape the recreation areas between cultivated plots.",
      walk: "Use the entrance on Jalan Desa Jeruju Besar. Follow the coconut grove path, see any open tropical fruit plots and return to your car.",
      photoPoint: "Frame the aisle of coconut palms from the visitor path.",
      question: "Can I pair it with Equator Park?",
      answer: "Both are on the Jeruju Besar itinerary. Save the two pins and take a vehicle between entrances.",
    },
  },
  'taman-strawberry': {
    id: {
      context: "Kebun bertema stroberi di Rasau Jaya III menjadi ruang belajar budidaya hortikultura. Perhatikan cara tanaman ditata dalam area tanam dan bagaimana jalur pengunjung dipisahkan dari ruang kerja.",
      walk: "Turun di akses Taman Inspirasi Strawberry di Rasau Jaya III. Tanyakan jalur yang terbuka dan pilih satu bagian tanam untuk diamati sebelum kembali.",
      photoPoint: "Foto pola pot dan bedengan dari tepi jalur. Untuk detail buah, gunakan tanaman yang boleh didekati.",
      question: "Apakah pengunjung pasti boleh memetik stroberi?",
      answer: "Tanyakan hasil panen, kegiatan dan aturannya kepada pengelola kebun. Jadikan pengamatan tanaman sebagai pilihan utama.",
    },
    en: {
      context: "The strawberry-themed garden in Rasau Jaya III introduces horticultural cultivation. Look at how plants are arranged and how paths separate visitors from working areas.",
      walk: "Get out at the Taman Inspirasi Strawberry entrance in Rasau Jaya III. Ask which paths are open and choose one growing area to observe before returning.",
      photoPoint: "Photograph the pattern of pots and beds from the path. For fruit close-ups, use plants visitors can approach.",
      question: "Can visitors always pick strawberries?",
      answer: "Ask the garden team about the harvest, activities and rules. Plan first around seeing the plants.",
    },
  },
  'wisata-saung-nila': {
    id: {
      context: "Saung Nila merupakan ruang rekreasi desa di Sungai Deras. Saung memberi tempat berhenti dan melihat lingkungan sekitarnya tanpa berjalan ke tepi air.",
      walk: "Masuk dari akses Desa Sungai Deras, cari saung yang dibuka untuk pengunjung, lalu kembali melalui jalur masuk yang dikonfirmasi.",
      photoPoint: "Bingkai saung dan lingkungan desa dari jalur umum, gunakan atap atau tiang sebagai latar depan.",
      question: "Apakah perlu memesan kendaraan pulang lebih dulu?",
      answer: "Ya, sepakati jam dan titik jemput di Sungai Deras sebelum memulai kunjungan.",
    },
    en: {
      context: "Saung Nila is a village recreation site in Sungai Deras. Its shelters give visitors a place to stop and look around without walking to the water’s edge.",
      walk: "Enter from the Sungai Deras village approach, look for an open visitor shelter and return by the confirmed entry path.",
      photoPoint: "Frame the shelter and village setting from public access, using a roof or post in the foreground.",
      question: "Should I arrange the return vehicle in advance?",
      answer: "Yes. Agree on a pickup time and point in Sungai Deras before starting the visit.",
    },
  },
  'agrowisata-rasau': {
    id: {
      context: "Di Rasau Jaya III, Gapoktan Sinar Jaya mengaitkan pelatihan tanam di Edu Park dengan hidroponik dan pengembangan tanaman buah. Ini memberi gambaran tentang kerja kelompok tani di balik kunjungan kebun.",
      walk: "Sepakati pertemuan dengan kelompok tani di Rasau Jaya III, lalu ikuti jalur yang diarahkan dari titik penerimaan ke area contoh tanaman.",
      photoPoint: "Jika diizinkan, foto wadah dan susunan tanaman dari batas area kerja.",
      question: "Apakah ini sama dengan kunjungan Taman Inspirasi Strawberry?",
      answer: "Keduanya di Rasau Jaya III. Untuk Edu Park, sebut Gapoktan Sinar Jaya dan tanyakan jadwal belajar tanam sebelum berangkat.",
    },
    en: {
      context: "In Rasau Jaya III, Gapoktan Sinar Jaya connects planting training at Edu Park with hydroponics and fruit cultivation. It puts a garden visit in the context of local farmer groups’ work.",
      walk: "Arrange to meet the farmer group in Rasau Jaya III, then follow their directions from the meeting point to the demonstration area.",
      photoPoint: "With permission, photograph growing containers and plant arrangements from the edge of the working area.",
      question: "Is this the same visit as Taman Inspirasi Strawberry?",
      answer: "Both are in Rasau Jaya III. For Edu Park, mention Gapoktan Sinar Jaya and ask about planting sessions before departing.",
    },
  },
  'rumah-betang-ambawang': {
    id: {
      context: "Rumah panjang Lingga dibangun pada 2002 dan menjadi ruang budaya Dayak di Sungai Ambawang. Perhatikan bidang bangunan yang memanjang dan bagaimana pintu serta tangga menghubungkan ruang bersama dengan halaman.",
      walk: "Gunakan pin Desa Lingga, minta turun dekat rumah panjang dan lihat eksterior dari halaman yang dibuka. Tanyakan izin sebelum mendekati ruang bersama.",
      photoPoint: "Pilih sudut dari ujung halaman agar panjang rumah dan tangga dapat terlihat bersamaan.",
      question: "Apakah kunjungan bisa dilakukan saat kegiatan adat?",
      answer: "Tanyakan akses kepada pihak desa atau panitia. Gunakan area yang mereka tunjuk dan jaga jalur bagi peserta.",
    },
    en: {
      context: "Built in 2002, Lingga’s longhouse is a Dayak cultural venue in Sungai Ambawang. Look at the long elevation and how doorways and stairs connect shared space with the grounds.",
      walk: "Use the Desa Lingga pin, get out near the longhouse and view its exterior from any open grounds. Ask permission before approaching shared rooms.",
      photoPoint: "Use a viewpoint from the end of the grounds to include the length of the house and stairs.",
      question: "Can I visit during a traditional event?",
      answer: "Ask village staff or event organisers about access. Use the area they indicate and keep routes clear for participants.",
    },
  },
  'vihara-maitreya': {
    id: {
      context: "Vihara di Arteri Supadio ini merupakan ruang ibadah Buddha di Sungai Raya. Amati fungsi gerbang, pelataran dan ruang sembahyang dari area yang boleh diakses.",
      walk: "Gunakan pin yang menyebut Desa Sungai Raya di Arteri Supadio. Lihat bagian luar dari pelataran dan tanyakan kepada pengurus sebelum memasuki ruang ibadah.",
      photoPoint: "Foto gerbang dari sisi halaman dan mintalah izin sebelum memotret altar atau kegiatan ibadah.",
      question: "Bagaimana menghindari vihara bernama sama di kota lain?",
      answer: "Tambahkan Jalan Arteri Supadio, Sungai Raya, Kabupaten Kubu Raya saat mencari nama Maha Vihara Maitreya.",
    },
    en: {
      context: "This temple on Arteri Supadio is a Buddhist place of worship in Sungai Raya. From permitted areas, take in the relationship between the gate, courtyard and prayer space.",
      walk: "Use the pin that names Sungai Raya village on Arteri Supadio. View the exterior from the grounds and ask staff before entering prayer areas.",
      photoPoint: "Photograph the gate from the grounds and ask before photographing altars or services.",
      question: "How do I avoid temples with the same name in other cities?",
      answer: "Include Jalan Arteri Supadio, Sungai Raya, Kubu Raya Regency when searching for Maha Vihara Maitreya.",
    },
  },
  'kampung-wah-sawah': {
    id: {
      context: "Tempat singgah di lingkungan Darul Fikri ini memadukan makanan dan pemandangan pertanian desa. Petak sawah dan ruang makan terbuka menjadi ciri yang membedakannya dari kawasan peribadatan di sekitarnya.",
      walk: "Di Sungai Belidak, cari pintu untuk tamu Kampung Wah Sawah dan ikuti petunjuk ke area makan. Kembali melalui jalur pengunjung yang sama.",
      photoPoint: "Bingkai sawah dari sisi ruang makan yang dibuka, tanpa memasuki petak tanam.",
      question: "Akses mana yang dipakai bila hanya ingin makan?",
      answer: "Cari akses Kampung Wah Sawah dan ikuti arahan petugas untuk ruang yang dibuka bagi tamu.",
    },
    en: {
      context: "This Darul Fikri stop pairs food with a view of village farmland. Rice plots and open dining areas distinguish it from the surrounding religious grounds.",
      walk: "In Sungai Belidak, look for the Kampung Wah Sawah visitor entrance and follow signs to the dining area. Leave by the same guest route.",
      photoPoint: "Frame the rice fields from an open dining area without stepping into the plots.",
      question: "Which entrance should I use if I am only visiting for a meal?",
      answer: "Look for the Kampung Wah Sawah entrance and follow staff directions to the guest area.",
    },
  },
  'makam-raja-kubu': {
    id: {
      context: "Makam raja di Desa Kubu memberi konteks pada sejarah kerajaan lokal. Dari jalur ziarah, perhatikan tulisan pada penanda yang dapat dibaca dan susunan bagian makam yang terbuka untuk pengunjung.",
      walk: "Pastikan titik masuk di Desa Kubu sebelum berangkat, ikuti jalur yang ditunjukkan penjaga atau warga, lalu kembali tanpa melintasi makam.",
      photoPoint: "Utamakan gambar pintu atau bagian luar dari jalur ziarah. Mintalah izin untuk foto penanda dari dekat.",
      question: "Apakah ini makam kesultanan di Batulayang?",
      answer: "Makam Raja Kubu berada di Desa Kubu, Kabupaten Kubu Raya. Makam Kesultanan Pontianak berada di Batulayang, Pontianak Utara.",
    },
    en: {
      context: "The royal graves in Desa Kubu give context to the local kingdom’s history. From the pilgrimage path, look for readable inscriptions and the arrangement of the graves visible to visitors.",
      walk: "Confirm the entrance in Desa Kubu before leaving, follow the route indicated by the caretaker or residents and return without crossing the graves.",
      photoPoint: "Focus on the entrance or exterior from the pilgrimage path. Ask permission for close-ups of grave markers.",
      question: "Is this the royal cemetery at Batulayang?",
      answer: "Makam Raja Kubu is in Desa Kubu, Kubu Raya Regency. Pontianak’s royal cemetery is in Batulayang, North Pontianak.",
    },
  },
};
