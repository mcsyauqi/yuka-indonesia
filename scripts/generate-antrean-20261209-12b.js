'use strict';
/*
 * Bagian 2 generator antrean 9 sampai 12 Desember 2026: artikel 11 Des (tokoh penyandang disabilitas) dan
 * 12 Des (teknologi asistif), plus CLI.
 *
 *   node scripts/generate-antrean-20261209-12b.js --prepare   # tulis SVG diagram
 *   node scripts/generate-antrean-20261209-12b.js --raster    # SVG -> WebP (sharp)
 *   node scripts/generate-antrean-20261209-12b.js [slug]      # render artikel/*.html
 */
const fs = require('fs');
const path = require('path');
const G = require('./generate-antrean-20261209-12');
const { p, h2, toc, table, ul, ol, a, faqBlock, dok, diag, svg, IMG, DOK, KREDIT_DOK, articleDir, imgPath, diagrams, addDiagram, articles, renderArticlePage, ROOT } = G;

// Tautan ke artikel yang dijadwalkan lebih awal (belum ada berkasnya saat generator dijalankan).
const aNew = (slug, text) => `<a href="/artikel/${slug}">${text}</a>`;
const wiki = (title, label) => `<a href="https://en.wikipedia.org/wiki/${title}" target="_blank" rel="nofollow noopener">${label}</a>`;
const wikiId = (title, label) => `<a href="https://id.wikipedia.org/wiki/${title}" target="_blank" rel="nofollow noopener">${label}</a>`;

// ---------------------------------------------------------------------------
// Artikel 3: tokoh penyandang disabilitas (11 Des 2026)
// ---------------------------------------------------------------------------
const s3 = [
  ['pengantar', 'Mengapa kisah tokoh perlu dibaca dengan hati-hati'],
  ['helen-keller', 'Helen Keller: penulis dan aktivis'],
  ['beethoven', 'Ludwig van Beethoven: komponis'],
  ['hawking', 'Stephen Hawking: fisikawan'],
  ['frida-kahlo', 'Frida Kahlo: pelukis'],
  ['angkie', 'Angkie Yudistia: tokoh publik Indonesia'],
  ['widiasih', 'Ni Nengah Widiasih: atlet angkat berat Paralimpiade'],
  ['ringkasan', 'Ringkasan keenam tokoh'],
  ['pelajaran', 'Apa yang bisa dipelajari'],
  ['bercerita', 'Cara menceritakannya kepada anak'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const f3 = [
  { q: 'Siapa tokoh dunia penyandang disabilitas yang paling terkenal?', a: 'Beberapa nama yang sering disebut adalah Helen Keller (penulis dan aktivis tunanetra dan tunarungu), Ludwig van Beethoven (komponis yang mengalami gangguan pendengaran), Stephen Hawking (fisikawan), dan Frida Kahlo (pelukis). Artikel ini membahas keempatnya bersama dua tokoh Indonesia, yaitu Angkie Yudistia dan Ni Nengah Widiasih.' },
  { q: 'Siapa tokoh Indonesia penyandang disabilitas yang berprestasi?', a: 'Dua contoh yang dibahas di sini adalah Angkie Yudistia, yang pada 2019 diangkat menjadi Staf Khusus Presiden, dan Ni Nengah Widiasih, atlet angkat berat difabel yang berkompetisi di Paralimpiade 2012, 2016, dan 2020 serta meraih medali perak dan perunggu. Banyak tokoh lain yang belum tercakup di artikel ini.' },
  { q: 'Apakah Beethoven benar-benar tuli?', a: 'Menurut Wikipedia, Beethoven mulai mengalami gejala gangguan pendengaran sekitar tahun 1798 dan tetap menggubah karya penting sesudahnya, termasuk Simfoni Kesembilan yang tayang perdana pada 1824. Artikel ini tidak merinci tingkat gangguan pendengarannya karena kami tidak menelusuri sumber medis yang rinci.' },
  { q: 'Bagaimana Helen Keller belajar berkomunikasi?', a: 'Menurut Wikipedia, Keller kehilangan penglihatan dan pendengaran setelah sakit saat berusia 19 bulan dan berkomunikasi dengan isyarat rumahan sampai usia tujuh tahun, ketika bertemu gurunya Anne Sullivan. Sullivan mengajarinya bahasa, termasuk membaca dan menulis, dan Keller kemudian menjadi orang tunanetra-rungu pertama di Amerika Serikat yang meraih ijazah perguruan tinggi.' },
  { q: 'Apakah kisah tokoh berprestasi cocok untuk memotivasi anak berkebutuhan khusus?', a: 'Cocok bila disampaikan dengan seimbang. Tunjukkan usaha, dukungan, dan akses yang memungkinkan mereka berkarya, dan hindari kesan bahwa semua penyandang disabilitas harus luar biasa agar dihargai. Setiap anak berhak dihormati apa adanya, apa pun capaiannya.' },
  { q: 'Apa pelajaran terpenting dari kisah para tokoh ini?', a: 'Prestasi mereka tidak lahir dari kemampuan semata. Ada guru, keluarga, akses pendidikan, perangkat bantu, dan kesempatan yang menopang. Pesan praktisnya: bila anak diberi dukungan yang tepat dan kesempatan yang adil, potensinya lebih mungkin berkembang.' },
  { q: 'Bagaimana cara menyampaikan kisah tokoh ini kepada anak?', a: 'Pilih satu tokoh, ceritakan dengan bahasa sederhana, tekankan proses dan bantuan yang ia terima, lalu ajak anak mengaitkannya dengan hal yang ia sukai. Hindari membandingkan anak dengan tokoh itu. Gunakan kisahnya sebagai pemantik percakapan, bukan sebagai target.' },
  { q: 'Dari mana informasi dalam artikel ini berasal?', a: 'Seluruh fakta tentang tokoh diambil dari halaman Wikipedia masing-masing tokoh yang tertaut di daftar sumber, dan diperiksa pada 5 Desember 2026. Karena Wikipedia dapat berubah, cek ulang bila kamu membutuhkannya untuk tugas sekolah atau tulisan resmi.' },
];

addDiagram(`${IMG}/tokoh-penyandang-disabilitas-berprestasi-bidang.webp`, svg.cards('Enam tokoh, tiga bidang', 'Ringkasan dari halaman Wikipedia masing-masing tokoh', [
  { h: 'Tulisan dan sains', items: ['Helen Keller: penulis 14 buku dan aktivis', 'Stephen Hawking: fisikawan dan penulis A Brief History of Time'] },
  { h: 'Seni', items: ['Ludwig van Beethoven: komponis yang menggubah Simfoni Kesembilan (1824)', 'Frida Kahlo: pelukis potret diri dan karya bertema Meksiko'] },
  { h: 'Indonesia', items: ['Angkie Yudistia: Staf Khusus Presiden (2019)', 'Ni Nengah Widiasih: atlet angkat berat Paralimpiade 2012, 2016, 2020'] },
]));
addDiagram(`${IMG}/tokoh-penyandang-disabilitas-berprestasi-dukungan.webp`, svg.flow('Yang menopang sebuah prestasi', 'Pola yang tampak dari kisah keenam tokoh', [
  { h: 'Akses belajar', d: 'Pendidikan khusus atau reguler, beasiswa, dan guru yang sabar membuka jalan.' },
  { h: 'Dukungan orang dekat', d: 'Guru pendamping, keluarga, pelatih, dan yayasan yang konsisten mendampingi.' },
  { h: 'Perangkat bantu', d: 'Kursi roda, perangkat bicara, atau cara komunikasi yang sesuai kebutuhan.' },
  { h: 'Kesempatan tampil', d: 'Panggung, kompetisi, dan lapangan kerja yang terbuka bagi semua orang.' },
]));

const b3 = [
  p('<strong>Tokoh dunia penyandang disabilitas</strong> yang berprestasi sering dijadikan sumber inspirasi bagi orang tua, guru, dan anak. Dari Helen Keller yang menulis belasan buku, Ludwig van Beethoven yang terus menggubah musik, Stephen Hawking yang menjelaskan alam semesta, sampai Frida Kahlo yang melukis rasa sakitnya, kisah mereka menunjukkan bahwa disabilitas tidak otomatis menutup pintu untuk berkarya. Dua tokoh Indonesia, Angkie Yudistia dan Ni Nengah Widiasih, membuktikan hal yang sama di tanah air.'),
  p('Artikel ini merangkum kisah enam tokoh itu secara singkat dan faktual, lalu membahas apa yang bisa dipelajari dan cara menceritakannya kepada anak tanpa menjadikannya tekanan. Seluruh fakta diambil dari halaman Wikipedia masing-masing tokoh yang tertaut di akhir artikel. Kami sengaja membatasi diri pada hal yang tercantum di sumber, dan tidak menambah klaim yang tidak bisa kami verifikasi.'),
  toc(s3),
  h2('pengantar', 'Mengapa kisah tokoh perlu dibaca dengan hati-hati'),
  p('Kisah orang berprestasi memberi harapan, tetapi bisa juga menekan. Bila hanya yang luar biasa yang diceritakan, anak berkebutuhan khusus dapat merasa dirinya harus selalu hebat agar dihargai. Padahal Undang-Undang Nomor 8 Tahun 2016 menegaskan hak penyandang disabilitas, termasuk hak pendidikan, hak pekerjaan, dan hak untuk bebas dari stigma, terlepas dari capaian mereka. Bacalah kisah di bawah ini sebagai contoh dukungan yang bekerja, bukan sebagai standar yang harus dikejar.'),
  p('Perhatikan juga bahwa tiap tokoh hidup di zaman, negara, dan keadaan yang berbeda. Cara mereka berkarya sangat dipengaruhi akses dan dukungan yang mereka dapatkan. Hak penyandang disabilitas di Indonesia dibahas di ' + a('apa-saja-hak-anak-berkebutuhan-khusus', 'hak anak berkebutuhan khusus') + ' dan ' + a('peraturan-pemerintah-tentang-disabilitas', 'peraturan tentang disabilitas') + '.'),
  h2('helen-keller', 'Helen Keller: penulis dan aktivis'),
  p('Menurut Wikipedia, Helen Adams Keller (1880 sampai 1968) adalah penulis, pembela hak disabilitas, aktivis politik, dan pembicara asal Amerika Serikat yang tunanetra dan tunarungu. Ia kehilangan penglihatan dan pendengaran setelah sakit saat berusia 19 bulan, lalu berkomunikasi dengan isyarat rumahan sampai usia tujuh tahun, ketika bertemu guru sekaligus sahabat seumur hidupnya, Anne Sullivan. Sullivan mengajarinya bahasa, termasuk membaca dan menulis.'),
  p('Setelah menempuh pendidikan di sekolah khusus dan sekolah umum, Keller kuliah di Radcliffe College yang berada di bawah Harvard dan menjadi orang tunanetra-rungu pertama di Amerika Serikat yang meraih ijazah perguruan tinggi. Ia menulis 14 buku dan ratusan pidato serta esai, termasuk otobiografi The Story of My Life (1903). Ia juga berkampanye untuk penyandang disabilitas, hak pilih perempuan, hak buruh, dan perdamaian dunia, serta menjadi salah satu pendiri American Civil Liberties Union. ' + wiki('Helen_Keller', 'Halaman Wikipedia Helen Keller') + ' memuat kisah lengkapnya.'),
  h2('beethoven', 'Ludwig van Beethoven: komponis'),
  p('Ludwig van Beethoven (dibaptis 17 Desember 1770, wafat 26 Maret 1827) adalah komponis dan pianis Jerman yang dianggap salah satu komponis terbesar sepanjang masa. Menurut Wikipedia, ia lahir di Bonn, tumbuh sebagai anak ajaib musik, lalu pindah ke Wina pada usia 21 tahun. Sekitar tahun 1798, ia mulai mengalami gejala gangguan pendengaran.'),
  p('Gangguan itu tidak menghentikan kariernya. Karya periode akhirnya (1812 sampai 1827) mencakup beberapa karya paling inovatifnya, seperti Missa solemnis dan Simfoni Kesembilan yang tayang perdana pada 1824. Kisahnya sering dikutip sebagai contoh ketekunan, tetapi sumber yang kami baca tidak merinci tingkat gangguan pendengarannya, jadi kami tidak menyimpulkan lebih jauh. ' + wiki('Ludwig_van_Beethoven', 'Wikipedia: Ludwig van Beethoven') + '.'),
  dok('museum-gunung-merapi-siswa-kunjungan-museum-foto-bersama-051', 1200, 900, 'Rombongan siswa berseragam bersama pendamping berfoto di area batu vulkanik sebuah museum', 'Kunjungan edukasi rombongan YUKA ke sebuah museum. Pengalaman belajar di luar kelas membuka wawasan tentang kisah orang-orang yang berkarya.'),
  h2('hawking', 'Stephen Hawking: fisikawan'),
  p('Stephen William Hawking (1942 sampai 2018) adalah fisikawan teoretis, kosmolog, dan penulis asal Inggris. Menurut Wikipedia, ia menjabat Lucasian Professor of Mathematics di Universitas Cambridge dari 1979 sampai 2009, salah satu jabatan akademik paling bergengsi di dunia. Pada 1963, saat berusia 21 tahun, ia didiagnosis dengan bentuk penyakit neuron motorik yang muncul dini dan berkembang lambat, yang secara bertahap melumpuhkannya selama puluhan tahun.'),
  p('Setelah kehilangan kemampuan bicara, Hawking berkomunikasi dengan perangkat penghasil suara, awalnya dengan saklar genggam dan akhirnya dengan satu otot pipi. Karya ilmiahnya mencakup kolaborasi dengan Roger Penrose tentang teorema singularitas gravitasi dan prediksi bahwa lubang hitam memancarkan radiasi, yang kini dikenal sebagai radiasi Hawking. Bukunya A Brief History of Time masuk daftar buku terlaris Sunday Times selama rekor 237 minggu. Ia juga menerima Presidential Medal of Freedom. ' + wiki('Stephen_Hawking', 'Wikipedia: Stephen Hawking') + '.'),
  p('Kisah Hawking memperlihatkan peran perangkat bantu komunikasi. Tanpa perangkat itu, gagasannya mungkin tidak sampai ke banyak orang. Pembahasan lebih luas tentang peran teknologi bantu bagi penyandang disabilitas akan hadir di artikel berikutnya, dan untuk anak yang membutuhkan alat komunikasi, lihat ' + a('aplikasi-komunikasi-aac-terbaik-untuk-anak', 'aplikasi komunikasi AAC untuk anak') + '.'),
  h2('frida-kahlo', 'Frida Kahlo: pelukis'),
  p('Frida Kahlo (1907 sampai 1954) adalah pelukis Meksiko yang terkenal lewat potret diri dan karya yang terinspirasi alam serta budaya Meksiko. Menurut Wikipedia, ia terjangkit polio pada 1913 yang membuatnya disabilitas, dan pada usia 18 tahun mengalami kecelakaan bus yang menyebabkan rasa sakit dan masalah medis seumur hidup. Saat masa pemulihan, ia kembali pada minat lamanya, yaitu seni, dan berniat menjadi pelukis.'),
  p('Kahlo dikenal juga lewat lukisan tentang pengalamannya dengan nyeri kronis. Lukisan potret dirinya tahun 1940 yang berjudul The Dream (The Bed) tercatat sebagai karya pelukis perempuan termahal yang pernah dilelang, dengan harga 54,7 juta dolar AS. Ia menghabiskan sebagian besar hidupnya di La Casa Azul di Coyoacán, yang kini menjadi Museum Frida Kahlo. ' + wiki('Frida_Kahlo', 'Wikipedia: Frida Kahlo') + '.'),
  h2('angkie', 'Angkie Yudistia: tokoh publik Indonesia'),
  p('Menurut Wikipedia berbahasa Indonesia, Angkie Yudistia (lahir 5 Juni 1987) adalah politikus Indonesia yang pada 2019 diangkat menjadi Staf Khusus Presiden Joko Widodo. Ia lulus dari SMAN 2 Bogor, melanjutkan kuliah Ilmu Komunikasi di London School of Public Relations Jakarta, dan pada 2008 menjadi finalis Abang None Jakarta. Pada tahun yang sama ia dinobatkan sebagai The Most Fearless Female Cosmopolitan 2008.'),
  p('Angkie menulis buku berjudul Perempuan Tunarungu, Menembus Batas, dan kisah hidupnya diangkat menjadi serial web berjudul Isyarat yang tayang di MAXstream pada 19 Desember 2019. Ia juga bekerja sama dengan Gojek Indonesia untuk mempekerjakan orang dengan disabilitas di Go-Auto dan Go-Glam. Kisahnya menunjukkan peran kesempatan kerja yang inklusif. Pembahasan terkait ada di ' + a('pekerjaan-untuk-penyandang-disabilitas', 'pekerjaan untuk penyandang disabilitas') + ' dan ' + a('kuota-pekerja-disabilitas-1-persen-perusahaan', 'kuota pekerja disabilitas 1 persen') + '. ' + wikiId('Angkie_Yudistia', 'Wikipedia: Angkie Yudistia') + '.'),
  h2('widiasih', 'Ni Nengah Widiasih: atlet angkat berat Paralimpiade'),
  p('Menurut Wikipedia berbahasa Indonesia, Ni Nengah Widiasih (lahir 12 Desember 1992) adalah atlet angkat berat difabel Indonesia yang berkompetisi di Paralimpiade Musim Panas 2012, 2016, dan 2020, serta meraih medali perak dan perunggu. Ia lahir dan besar di Karangasem, Bali, kehilangan fungsi kakinya pada usia empat tahun, dan mulai memakai kursi roda. Sejak kelas enam SD ia tinggal di asrama yang dikelola Yayasan Pembinaan Anak Cacat, yang menanggung kebutuhan sehari-harinya, dan sejak sekolah menengah pendidikannya dibiayai beasiswa.'),
  p('Atas saran kakaknya yang juga atlet angkat berat, Widiasih mulai menekuni olahraga ini pada 2006 dan berlatih empat sampai lima kali seminggu. Pada ASEAN Para Games 2011 di Surakarta ia membuat rekor kelas 40 kilogram dengan mengangkat 87 kilogram dan meraih medali emas. Pada Paralimpiade London 2012, ia menjadi satu-satunya atlet perempuan Indonesia di cabang angkat berat. ' + wikiId('Ni_Nengah_Widiasih', 'Wikipedia: Ni Nengah Widiasih') + '.'),
  p('Kisah Widiasih menegaskan peran yayasan, beasiswa, dan pelatih dalam jalan seorang atlet. Pembahasan tentang dunia olahraga bagi penyandang disabilitas ada di ' + a('special-olympics-indonesia', 'Special Olympics Indonesia') + ', dan bantuan pendidikan dibahas di ' + a('cara-mengajukan-bantuan-pemerintah-untuk-anak-disabilitas', 'cara mengajukan bantuan pemerintah untuk anak disabilitas') + '.'),
  h2('ringkasan', 'Ringkasan keenam tokoh'),
  table('Ringkasan keenam tokoh penyandang disabilitas dan capaiannya', ['Tokoh', 'Bidang', 'Fakta utama menurut Wikipedia'], [
    ['Helen Keller', 'Penulis dan aktivis', 'Tunanetra-rungu sejak usia 19 bulan; menulis 14 buku; tunanetra-rungu pertama di AS yang lulus perguruan tinggi'],
    ['Ludwig van Beethoven', 'Komposisi musik', 'Mulai mengalami gangguan pendengaran sekitar 1798; Simfoni Kesembilan tayang perdana 1824'],
    ['Stephen Hawking', 'Fisika teoretis', 'Didiagnosis penyakit neuron motorik pada 1963; berkomunikasi dengan perangkat penghasil suara; Lucasian Professor 1979 sampai 2009'],
    ['Frida Kahlo', 'Seni lukis', 'Polio sejak 1913 dan kecelakaan bus pada usia 18; melukis potret diri dan karya berbasis budaya Meksiko'],
    ['Angkie Yudistia', 'Kewirausahaan dan pemerintahan', 'Staf Khusus Presiden 2019; penulis; bekerja sama mempekerjakan orang dengan disabilitas'],
    ['Ni Nengah Widiasih', 'Olahraga angkat berat', 'Paralimpiade 2012, 2016, 2020; medali perak dan perunggu; rekor 87 kg kelas 40 kg pada 2011'],
  ]),
  diag(`${IMG}/tokoh-penyandang-disabilitas-berprestasi-bidang.webp`, 'Diagram tiga kartu yang mengelompokkan enam tokoh penyandang disabilitas ke bidang tulisan dan sains, seni, dan Indonesia', 'Enam tokoh dalam tiga bidang. Rincian tiap tokoh ada di bagian masing-masing.'),
  h2('pelajaran', 'Apa yang bisa dipelajari'),
  p('Bila dibaca berdampingan, kisah keenam tokoh itu memperlihatkan pola yang sama. Setiap tokoh memiliki dukungan yang konsisten: Keller punya guru yang mengajarinya bahasa, Hawking memakai perangkat komunikasi, Widiasih mendapat asrama, beasiswa, dan pelatih, sementara Angkie bekerja sama dengan perusahaan yang membuka kesempatan kerja. Prestasi mereka tidak berdiri sendiri. Ia ditopang akses dan dukungan.'),
  diag(`${IMG}/tokoh-penyandang-disabilitas-berprestasi-dukungan.webp`, 'Diagram empat langkah yang menopang prestasi: akses belajar, dukungan orang dekat, perangkat bantu, dan kesempatan tampil', 'Pola dukungan yang tampak dari kisah keenam tokoh. Ini kesimpulan kami dari bacaan di atas, bukan kutipan sumber.'),
  ul([
    '<strong>Dukungan lebih penting daripada slogan.</strong> Anak membutuhkan guru, pendamping, dan lingkungan yang menyesuaikan diri.',
    '<strong>Perangkat bantu membuka akses.</strong> Contoh paling jelas adalah perangkat bicara Hawking dan kursi roda Widiasih.',
    '<strong>Pendidikan menjadi jembatan.</strong> Keller, Angkie, dan Widiasih sama-sama menempuh pendidikan formal.',
    '<strong>Setiap jalan berbeda.</strong> Jangan menuntut anak menempuh jalan yang sama dengan tokoh mana pun.',
  ]),
  p('Dukungan pendidikan untuk anak berkebutuhan khusus dibahas di ' + a('pendidikan-inklusi', 'pendidikan inklusi') + ' dan ' + a('persiapan-anak-abk-masuk-universitas', 'persiapan anak ABK masuk universitas') + '. Bila kamu mencari contoh kisah dari lingkungan YUKA sendiri, baca ' + a('kisah-mas-ilham-mandiri-telur-asin', 'kisah Mas Ilham yang mandiri lewat telur asin') + ' dan ' + a('kisah-ilham-hafiz', 'kisah Ilham Hafiz') + '.'),
  h2('bercerita', 'Cara menceritakannya kepada anak'),
  p('Pilih satu tokoh yang paling dekat dengan minat anak. Anak yang suka musik mungkin tertarik pada Beethoven, anak yang suka olahraga pada Widiasih, dan anak yang suka menggambar pada Kahlo. Ceritakan dengan bahasa sederhana, dan tekankan proses: apa yang tokoh itu pelajari, siapa yang membantunya, dan bagaimana ia terus mencoba. Hindari kalimat seperti kamu juga harus seperti dia.'),
  dok('21-jan-2026-koleksi-piala-trofi-prestasi-018', 900, 1200, 'Koleksi piala dan trofi tertata di rak kayu di dinding kasar bersama miniatur kapal layar', 'Koleksi piala dan trofi yang terpajang di lokasi kegiatan YUKA. Setiap capaian, besar atau kecil, layak dirayakan.'),
  p('Setelah bercerita, ajak anak berbicara: bagian mana yang paling ia suka, apa yang ia pikir sulit, dan hal apa yang ingin ia coba pelajari. Percakapan itu lebih berharga daripada pelajaran yang disampaikan sepihak. Untuk dukungan emosi anak, lihat ' + a('cara-mendukung-emosi-anak-berkebutuhan-khusus', 'cara mendukung emosi anak berkebutuhan khusus') + ' dan ' + a('dukungan-keluarga-anak-abk', 'dukungan keluarga untuk anak ABK') + '.'),
  dok('special-olympics-indonesia-perjalanan-rombongan-bus', 936, 702, 'Dua anak laki-laki berseragam duduk berdampingan di dalam bus, satu memakai earphone dan tersenyum ke kamera', 'Dua siswa dalam perjalanan rombongan. Setiap anak memiliki jalan dan kecepatannya sendiri, dan keduanya layak didukung.'),
  h2('faq', 'Pertanyaan yang sering diajukan'),
  faqBlock(f3),
];

articles.push({
  slug: 'tokoh-penyandang-disabilitas-berprestasi',
  titleTag: 'Tokoh Penyandang Disabilitas yang Berprestasi, Dunia dan Indonesia | YUKA',
  metaDesc: 'Tokoh dunia penyandang disabilitas yang berprestasi: Helen Keller, Beethoven, Stephen Hawking, Frida Kahlo, serta Angkie Yudistia dan Ni Nengah Widiasih dari Indonesia. Fakta bersumber dan cara menceritakannya kepada anak.',
  keywords: 'tokoh dunia penyandang disabilitas, penyandang disabilitas berprestasi, inspirasi anak berkebutuhan khusus, helen keller, stephen hawking, angkie yudistia, ni nengah widiasih',
  ogTitle: 'Tokoh Penyandang Disabilitas yang Berprestasi',
  ogDesc: 'Kisah enam tokoh dari dunia dan Indonesia, apa yang menopang prestasi mereka, dan cara menceritakannya kepada anak.',
  h1: 'Tokoh Penyandang Disabilitas yang Berprestasi: Dunia dan Indonesia',
  crumb: 'Tokoh Penyandang Disabilitas',
  category: 'Pendidikan',
  datePublished: '2026-12-11T08:00:00+07:00', dateModified: '2026-12-11T08:00:00+07:00',
  dateDisplay: '11 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${DOK}/museum-gunung-merapi-rombongan-anak-museum-gunung-merapi-034.webp`, w: 1248, h: 936,
    alt: 'Rombongan anak berseragam putih dan merah bersama pendamping duduk berfoto di ruang museum dengan lukisan dinding gunung berapi',
    caption: 'Rombongan YUKA dalam kunjungan edukasi ke museum. Belajar dari kisah orang lain dimulai dari rasa ingin tahu.',
    credit: KREDIT_DOK,
  },
  bodyHtml: b3.join('\n'), faq: f3,
  related: [
    { href: '/artikel/apa-saja-hak-anak-berkebutuhan-khusus', title: 'Hak Anak Berkebutuhan Khusus', desc: 'Hak pendidikan dan hak lain menurut peraturan.' },
    { href: '/artikel/kisah-mas-ilham-mandiri-telur-asin', title: 'Kisah Mas Ilham', desc: 'Kisah kemandirian dari lingkungan YUKA.' },
    { href: '/artikel/special-olympics-indonesia', title: 'Special Olympics Indonesia', desc: 'Olahraga bagi penyandang disabilitas intelektual.' },
  ],
  tags: ['TokohDisabilitas', 'Inspirasi', 'PendidikanInklusif'],
  sources: [
    { url: 'https://en.wikipedia.org/wiki/Helen_Keller', label: 'Wikipedia: Helen Keller' },
    { url: 'https://en.wikipedia.org/wiki/Ludwig_van_Beethoven', label: 'Wikipedia: Ludwig van Beethoven' },
    { url: 'https://en.wikipedia.org/wiki/Stephen_Hawking', label: 'Wikipedia: Stephen Hawking' },
    { url: 'https://en.wikipedia.org/wiki/Frida_Kahlo', label: 'Wikipedia: Frida Kahlo' },
    { url: 'https://id.wikipedia.org/wiki/Angkie_Yudistia', label: 'Wikipedia Indonesia: Angkie Yudistia' },
    { url: 'https://id.wikipedia.org/wiki/Ni_Nengah_Widiasih', label: 'Wikipedia Indonesia: Ni Nengah Widiasih' },
  ],
  sourcesCheckedNote: 'Seluruh fakta tentang tokoh diperiksa pada halaman Wikipedia masing-masing tanggal 5 Desember 2026. Halaman Wikipedia dapat berubah. Artikel ini informasi umum.',
});

// ---------------------------------------------------------------------------
// Artikel 4: teknologi asistif (12 Des 2026)
// ---------------------------------------------------------------------------
const URL_WHO_AT = 'https://www.who.int/news-room/fact-sheets/detail/assistive-technology';
const URL_UU8 = 'https://peraturan.go.id/files/uu8-2016bt.pdf';

const s4 = [
  ['pengertian', 'Pengertian teknologi asistif'],
  ['contoh', 'Contoh produk asistif per fungsi'],
  ['manfaat', 'Manfaat bagi anak dan keluarga'],
  ['kebutuhan', 'Kesenjangan akses di dunia'],
  ['hambatan', 'Hambatan yang sering ditemui'],
  ['hukum', 'Alat bantu dalam UU 8/2016'],
  ['sekolah', 'Teknologi asistif di sekolah'],
  ['memilih', 'Cara memilih dan memulai'],
  ['lima-p', 'Kerangka 5P dari WHO'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const f4 = [
  { q: 'Apa itu teknologi asistif?', a: 'Menurut WHO, teknologi asistif adalah istilah payung untuk produk asistif beserta sistem dan layanan terkaitnya. Produk asistif membantu menjaga atau meningkatkan fungsi seseorang dalam hal kognisi, komunikasi, pendengaran, mobilitas, perawatan diri, dan penglihatan, sehingga mendukung kesehatan, kesejahteraan, inklusi, dan partisipasinya.' },
  { q: 'Apa saja contoh teknologi asistif?', a: 'WHO menyebut contoh produk fisik seperti kursi roda, kacamata, kaki palsu, tongkat putih, dan alat bantu dengar, serta solusi digital seperti pengenalan suara, perangkat lunak pengelola waktu, dan teks otomatis atau caption. Banyak pengguna memakai lebih dari satu produk sekaligus.' },
  { q: 'Siapa yang membutuhkan teknologi asistif?', a: 'Menurut WHO, kebanyakan orang membutuhkannya pada satu masa dalam hidup, terutama saat lanjut usia. Kelompok yang paling membutuhkan adalah lansia, anak dan orang dewasa dengan disabilitas, serta orang dengan kondisi kesehatan jangka panjang seperti diabetes, stroke, dan demensia.' },
  { q: 'Apa bedanya alat bantu dan alat bantu kesehatan menurut UU 8/2016?', a: 'Pasal 1 angka 10 UU 8/2016 mendefinisikan alat bantu sebagai benda yang berfungsi membantu kemandirian penyandang disabilitas dalam kegiatan sehari-hari. Angka 11 mendefinisikan alat bantu kesehatan sebagai benda yang berfungsi mengoptimalkan fungsi anggota tubuh penyandang disabilitas berdasarkan rekomendasi tenaga medis.' },
  { q: 'Apakah penyandang disabilitas berhak mendapat alat bantu?', a: 'Ya. Pasal 12 huruf e UU 8/2016 menyebut hak memperoleh alat bantu kesehatan berdasarkan kebutuhan, dan Pasal 23 huruf a menyebut hak mobilitas pribadi dengan penyediaan alat bantu dan kemudahan akses. Rincian pelaksanaan bergantung pada aturan turunan dan kebijakan lembaga terkait.' },
  { q: 'Bagaimana akses teknologi asistif di dunia?', a: 'WHO dan UNICEF melaporkan ketimpangan akses yang besar. Di beberapa negara berpendapatan rendah hanya sekitar 3 persen orang yang membutuhkan memiliki akses ke produk yang dibutuhkan, dibandingkan sekitar 90 persen di beberapa negara berpendapatan tinggi. Secara global, lebih dari 2,5 miliar orang membutuhkan satu produk asistif atau lebih.' },
  { q: 'Bagaimana cara memilih alat bantu untuk anak?', a: 'Mulailah dari kebutuhan anak, bukan dari merek. Konsultasikan dengan dokter, terapis, atau guru pendidikan khusus yang menilai anak, coba produk bila memungkinkan, pastikan ada pelatihan penggunaan, dan rencanakan perawatan serta penggantian. Ukuran dan kebutuhan anak berubah seiring pertumbuhan.' },
  { q: 'Apakah teknologi asistif harus mahal?', a: 'Tidak selalu. Produk sederhana seperti tongkat atau kacamata, atau pengaturan di ponsel seperti teks otomatis, dapat sangat berguna. Namun WHO mencatat biaya tinggi sebagai salah satu hambatan akses, sehingga penting mencari dukungan dari asuransi, program pemerintah, yayasan, dan komunitas.' },
];

addDiagram(`${IMG}/teknologi-asistif-contoh-fungsi.webp`, svg.cards('Contoh produk asistif menurut WHO', 'Dikelompokkan oleh YUKA berdasarkan fungsi', [
  { h: 'Gerak dan perawatan diri', items: ['Kursi roda', 'Kaki palsu', 'Tongkat putih untuk berpindah tempat'] },
  { h: 'Pendengaran dan penglihatan', items: ['Alat bantu dengar', 'Kacamata', 'Teks otomatis atau caption'] },
  { h: 'Komunikasi dan kognisi', items: ['Pengenalan suara', 'Perangkat lunak pengelola waktu', 'Perangkat penghasil suara'] },
]));
addDiagram(`${IMG}/teknologi-asistif-lima-p.webp`, svg.grid('Kerangka 5P untuk akses teknologi asistif', 'Ringkasan dari lembar fakta WHO tentang WHO-GATE 5P', ['Unsur', 'Arti singkat'], [
  ['Orang (people)', 'Pengguna dan keluarganya menjadi pusat, bukan sekadar penerima produk'],
  ['Kebijakan (policy)', 'Aturan dan pendanaan yang mendukung akses'],
  ['Produk (products)', 'Produk yang aman, efektif, dan terjangkau'],
  ['Penyediaan (provision)', 'Layanan penilaian, penyesuaian, pelatihan, dan perawatan'],
  ['Tenaga (personnel)', 'Tenaga yang terlatih untuk menilai dan membantu pengguna'],
], [330, 786]));

const b4 = [
  p('<strong>Teknologi asistif</strong> adalah produk, sistem, dan layanan yang membantu seseorang menjalankan aktivitas yang sulit dilakukan karena disabilitas, penyakit, atau usia. Contohnya kursi roda, kacamata, alat bantu dengar, tongkat putih, sampai perangkat lunak pengenal suara dan teks otomatis. Bagi anak berkebutuhan khusus, teknologi ini bisa menentukan apakah ia dapat bergerak, berkomunikasi, belajar, dan ikut serta di kelas atau tidak.'),
  p('Artikel ini menjelaskan pengertian teknologi asistif menurut WHO, contohnya per fungsi, manfaatnya bagi anak, kesenjangan akses di dunia, hambatan yang sering ditemui, dasar hukumnya dalam UU 8/2016, penerapannya di sekolah, serta cara memilih dan memulai. Sumber utamanya adalah lembar fakta WHO tentang teknologi asistif dan teks resmi UU 8/2016.'),
  toc(s4),
  h2('pengertian', 'Pengertian teknologi asistif'),
  p('WHO menyebut teknologi asistif sebagai istilah payung untuk produk asistif beserta sistem dan layanan terkaitnya. Produk asistif membantu menjaga atau meningkatkan fungsi seseorang dalam hal kognisi, komunikasi, pendengaran, mobilitas, perawatan diri, dan penglihatan, sehingga mendukung kesehatan, kesejahteraan, inklusi, dan partisipasinya. Jadi teknologi asistif bukan hanya barang. Ia mencakup layanan untuk menilai, menyesuaikan, melatih, dan merawatnya.'),
  p('Dalam hukum Indonesia, istilah yang dipakai adalah alat bantu. UU 8/2016 Pasal 1 angka 10 mendefinisikan alat bantu sebagai benda yang berfungsi membantu kemandirian penyandang disabilitas dalam melakukan kegiatan sehari-hari. Sementara angka 11 mendefinisikan alat bantu kesehatan sebagai benda yang berfungsi mengoptimalkan fungsi anggota tubuh penyandang disabilitas berdasarkan rekomendasi tenaga medis. Kedua istilah itu mencakup banyak produk yang sama dengan teknologi asistif menurut WHO.'),
  p('Karena itu, kamu akan menemukan istilah yang berbeda di sumber yang berbeda. Teknologi asistif, produk asistif, alat bantu, dan alat bantu kesehatan merujuk pada hal yang saling beririsan. Yang penting adalah fungsinya: membantu seseorang melakukan sesuatu yang ingin ia lakukan.'),
  h2('contoh', 'Contoh produk asistif per fungsi'),
  p('WHO menyebut produk asistif berkisar dari produk fisik seperti kursi roda, kacamata, kaki palsu, tongkat putih, dan alat bantu dengar, sampai solusi digital seperti pengenalan suara, perangkat lunak pengelola waktu, dan teks otomatis. Banyak pengguna memakai lebih dari satu produk, sehingga layanan yang terpadu menjadi penting. Tabel berikut mengelompokkannya berdasarkan fungsi dan mengaitkannya dengan kebutuhan anak di sekolah. Kolom terakhir adalah penerapan dari kami.'),
  table('Contoh produk asistif per fungsi dan penerapannya di sekolah', ['Fungsi', 'Contoh produk (menurut WHO)', 'Contoh penerapan untuk anak'], [
    ['Mobilitas', 'Kursi roda, kaki palsu', 'Bergerak di sekolah dan mengikuti kegiatan di luar kelas'],
    ['Penglihatan', 'Kacamata, tongkat putih', 'Membaca papan tulis dan berpindah tempat dengan aman'],
    ['Pendengaran', 'Alat bantu dengar, teks otomatis', 'Mengikuti penjelasan guru dan video pembelajaran'],
    ['Komunikasi', 'Pengenalan suara, perangkat penghasil suara', 'Menyampaikan kebutuhan dan menjawab pertanyaan di kelas'],
    ['Kognisi', 'Perangkat lunak pengelola waktu', 'Mengatur jadwal tugas dan pengingat harian'],
    ['Perawatan diri', 'Berbagai produk perawatan diri', 'Makan, berpakaian, dan ke toilet dengan lebih mandiri'],
  ]),
  diag(`${IMG}/teknologi-asistif-contoh-fungsi.webp`, 'Diagram tiga kartu contoh produk asistif menurut fungsi: gerak dan perawatan diri, pendengaran dan penglihatan, serta komunikasi dan kognisi', 'Contoh produk asistif dikelompokkan berdasarkan fungsi, mengikuti daftar contoh dalam lembar fakta WHO.'),
  h2('manfaat', 'Manfaat bagi anak dan keluarga'),
  p('WHO menyatakan teknologi asistif dapat membantu seseorang di semua bidang kehidupan, termasuk pendidikan, pekerjaan, kebugaran, waktu luang, dan aktivitas sehari-hari seperti merawat diri, memasak, dan membaca. Manfaatnya juga dirasakan keluarga dan teman. Lembar fakta itu memberi beberapa contoh yang relevan untuk anak: pemberian alat bantu dengar sejak dini bagi anak kecil mendukung perkembangan bahasa dan komunikasinya, sehingga membatasi dampak negatif pada pendidikan, pekerjaan, dan partisipasi masyarakat kelak.'),
  p('Contoh lain adalah kursi roda yang sesuai, yang memudahkan mobilitas dan akses pendidikan serta pekerjaan, sekaligus mengurangi komplikasi sekunder seperti luka tekan dan kontraktur. Dengan kata lain, produk yang tepat tidak hanya memudahkan hari ini, tetapi juga menjaga kesehatan jangka panjang. Pembahasan alat bantu dengar di sekolah ada di ' + a('alat-bantu-dengar-untuk-anak-sekolah', 'alat bantu dengar untuk anak sekolah') + ' dan perbandingannya dengan implan di ' + a('hearing-aid-vs-cochlear-implant-anak', 'hearing aid vs cochlear implant anak') + '.'),
  dok('21-jan-2026-siswa-belajar-di-rumah-tradisional-001', 1209, 907, 'Siswa dan pendamping duduk bersama di teras rumah tradisional dengan papan tulis kecil dan meja lipat rendah', 'Belajar di teras rumah tradisional bersama pendamping. Lingkungan belajar yang nyaman dan dapat disesuaikan adalah bagian dari dukungan bagi anak.'),
  h2('kebutuhan', 'Kesenjangan akses di dunia'),
  p('WHO mencatat bahwa lebih dari 2,5 miliar orang di dunia membutuhkan satu produk asistif atau lebih, dan diperkirakan 3,5 miliar orang akan membutuhkannya pada 2050 karena populasi menua dan meningkatnya penyakit tidak menular. Di banyak negara, sebagian besar orang yang membutuhkan tidak memiliki akses. Laporan global WHO dan UNICEF tahun 2022 menunjukkan ketimpangan besar: di beberapa negara berpendapatan rendah hanya 3 persen orang yang memiliki akses ke produk yang mereka butuhkan, dibandingkan 90 persen di beberapa negara berpendapatan tinggi.'),
  p('Lembar fakta itu memberi dua contoh konkret. Dari 80 juta orang yang membutuhkan kursi roda, hanya 5 sampai 35 persen yang memilikinya, tergantung negaranya. Untuk pendengaran, 1,5 miliar orang di dunia mengalami gangguan pendengaran, tetapi produksi alat bantu dengar saat ini memenuhi kurang dari 10 persen kebutuhan global. WHO memperkirakan gangguan pendengaran yang tidak ditangani menyebabkan biaya tahunan sebesar 980 miliar dolar AS. Angka-angka ini bersifat global dan belum tentu menggambarkan keadaan Indonesia.'),
  h2('hambatan', 'Hambatan yang sering ditemui'),
  p('WHO menyebut beberapa hambatan yang memengaruhi akses teknologi asistif: kesadaran yang rendah, biaya tinggi, akses fisik yang terbatas, ragam produk yang tidak memadai, kendala pengadaan, kekurangan tenaga ahli, kebijakan yang belum memadai, pendanaan yang kurang, sektor yang terpecah-pecah, dan hambatan sosiodemografis. Hambatan itu terasa juga bagi keluarga anak berkebutuhan khusus di Indonesia, misalnya ketika harus mencari terapis atau menyiapkan biaya.'),
  ul([
    '<strong>Kesadaran.</strong> Banyak keluarga belum tahu produk apa yang tersedia dan ke mana bertanya.',
    '<strong>Biaya.</strong> Produk dan perawatannya bisa mahal, apalagi bila perlu diganti seiring pertumbuhan anak.',
    '<strong>Tenaga ahli.</strong> Penilaian dan penyesuaian produk membutuhkan tenaga yang terlatih.',
    '<strong>Stigma.</strong> Sebagian anak enggan memakai alat bantu karena takut dianggap berbeda. WHO bahkan merekomendasikan upaya meningkatkan kesadaran publik dan melawan stigma.',
  ]),
  p('Sebagian hambatan biaya bisa dibantu lewat dukungan yang tersedia. Pembahasan asuransi ada di ' + a('asuransi-kesehatan-untuk-anak-disabilitas', 'asuransi kesehatan untuk anak disabilitas') + ', dan program bantuan sosial dibahas di ' + a('program-rehabilitasi-sosial-anak-disabilitas-kemensos', 'program rehabilitasi sosial anak disabilitas Kemensos') + '.'),
  h2('hukum', 'Alat bantu dalam UU 8/2016'),
  p('UU 8/2016 tentang Penyandang Disabilitas memuat beberapa ketentuan yang menyangkut alat bantu. Selain dua definisi di Pasal 1 angka 10 dan 11, Pasal 12 huruf e menyebut hak kesehatan penyandang disabilitas meliputi hak memperoleh alat bantu kesehatan berdasarkan kebutuhannya. Pasal 23 huruf a menyebut hak hidup secara mandiri dan dilibatkan dalam masyarakat meliputi mobilitas pribadi dengan penyediaan alat bantu dan kemudahan untuk mendapatkan akses.'),
  p('Dalam bidang pendidikan, Pasal 42 ayat (2) huruf d menyebut Unit Layanan Disabilitas berfungsi menyediakan media pembelajaran dan alat bantu yang diperlukan peserta didik penyandang disabilitas. Ayat (1) pasal yang sama mewajibkan pemerintah daerah memfasilitasi pembentukan Unit Layanan Disabilitas untuk mendukung pendidikan inklusif tingkat dasar dan menengah. Sumbernya adalah ' + G.ext(URL_UU8, 'teks resmi UU 8/2016') + '. Bagaimana aksesibilitas dan akomodasi di sekolah dijelaskan di ' + a('apa-itu-aksesibilitas-pendidikan', 'apa itu aksesibilitas pendidikan') + '.'),
  dok('16-feb-2026-siswa-ibk-taruna-imani-suasana-sekolah', 960, 1280, 'Seorang remaja laki-laki berbaju merah muda duduk berdampingan dengan seorang pendamping perempuan berhijab di lantai ruang sekolah', 'Siswa bersama pendamping di Sekolah Inklusi Taruna Imani. Pendamping manusia tetap bagian penting dari dukungan, di samping perangkat bantu.'),
  h2('sekolah', 'Teknologi asistif di sekolah'),
  p('Di sekolah, teknologi asistif berfungsi sebagai jembatan agar anak bisa mengikuti pelajaran yang sama dengan teman-temannya. Anak dengan hambatan penglihatan dapat memakai materi braille atau pembaca layar. Anak dengan hambatan pendengaran dapat memakai alat bantu dengar dan teks otomatis. Anak yang sulit bicara dapat memakai komunikasi augmentatif. Anak yang sulit membaca dapat memakai teks yang dibacakan, dan anak yang sulit menulis dapat memakai pengenalan suara.'),
  p('Beberapa panduan YUKA membahas contoh-contohnya: ' + a('media-pembelajaran-braille-untuk-tunanetra', 'media pembelajaran braille untuk tunanetra') + ', ' + a('aplikasi-komunikasi-aac-terbaik-untuk-anak', 'aplikasi komunikasi AAC') + ', ' + a('augmentative-communication-untuk-anak-di-rumah', 'komunikasi augmentatif di rumah') + ', ' + a('alat-bantu-belajar-anak-disleksia', 'alat bantu belajar anak disleksia') + ', dan ' + a('daftar-aplikasi-belajar-untuk-anak-abk', 'daftar aplikasi belajar untuk anak ABK') + '. Perkembangan kecerdasan buatan untuk anak berkebutuhan khusus dibahas di ' + a('ai-chatbot-untuk-anak-berkebutuhan-khusus', 'AI chatbot untuk anak berkebutuhan khusus') + '.'),
  p('Teknologi asistif tidak menggantikan guru. Perangkat paling canggih pun tidak berguna bila guru tidak tahu cara memakainya atau kelas tidak mengizinkannya. Karena itu pelatihan guru dan komunikasi dengan orang tua tetap kunci. Kebutuhan penyesuaian ujian dibahas di ' + a('adaptasi-soal-ujian-untuk-anak-abk', 'adaptasi soal ujian untuk anak ABK') + ', dan strategi guru dibahas di ' + a('pelatihan-guru-inklusi', 'pelatihan guru inklusi') + '. Kisah tokoh yang memakai perangkat bantu ada di ' + aNew('tokoh-penyandang-disabilitas-berprestasi', 'tokoh penyandang disabilitas yang berprestasi') + '.'),
  h2('memilih', 'Cara memilih dan memulai'),
  p('Memilih produk asistif untuk anak sebaiknya dimulai dari kebutuhan anak, bukan dari merek atau model yang sedang populer. Urutan berikut membantu orang tua melangkah dengan teratur. Ini panduan umum dari kami berdasarkan prinsip layanan dalam lembar fakta WHO, bukan saran medis untuk kondisi tertentu.'),
  ol([
    '<strong>Tentukan kebutuhan.</strong> Tulis kegiatan apa yang sulit dilakukan anak dan di mana, misalnya di kelas atau di rumah.',
    '<strong>Minta penilaian profesional.</strong> Dokter, terapis, atau guru pendidikan khusus dapat merekomendasikan jenis produk yang sesuai.',
    '<strong>Coba sebelum membeli.</strong> Bila memungkinkan, coba beberapa pilihan dan amati kenyamanan anak.',
    '<strong>Pastikan ada pelatihan.</strong> Anak, keluarga, dan guru perlu tahu cara memakai dan merawatnya.',
    '<strong>Rencanakan perawatan dan penggantian.</strong> Anak tumbuh dan kebutuhannya berubah.',
    '<strong>Evaluasi berkala.</strong> Tinjau apakah produk masih membantu dan nyaman dipakai.',
  ]),
  p('Libatkan anak sejak awal. Salah satu dari sepuluh rekomendasi WHO dan UNICEF adalah melibatkan pengguna dan keluarga dalam seluruh jalur akses teknologi asistif. Anak yang ikut memilih biasanya lebih mau memakai.'),
  h2('lima-p', 'Kerangka 5P dari WHO'),
  p('WHO memakai kerangka WHO-GATE 5P untuk memperkuat akses teknologi asistif di berbagai konteks. Kerangka ini menempatkan orang di pusat, lalu memberi perhatian yang sama pada kebijakan, produk, penyediaan, dan tenaga sebagai unsur yang saling terkait dan harus selaras agar akses adil. Diagram berikut meringkasnya.'),
  diag(`${IMG}/teknologi-asistif-lima-p.webp`, 'Tabel lima unsur kerangka 5P untuk akses teknologi asistif: orang, kebijakan, produk, penyediaan, dan tenaga', 'Kerangka 5P menurut ringkasan lembar fakta WHO. Penjelasan singkat tiap unsur adalah rangkuman YUKA.'),
  p('Bagi orang tua, kerangka ini mengingatkan bahwa membeli produk bukan akhir cerita. Perlu ada orang yang menilai kebutuhan anak, layanan yang melatih dan merawat, dan aturan serta pendanaan yang mendukung. Bila salah satu hilang, produk terbaik pun bisa berakhir tidak terpakai. Bacaan lanjutan tentang hak dan program untuk penyandang disabilitas ada di ' + a('apa-saja-program-pemerintah-untuk-penyandang-disabilitas', 'program pemerintah untuk penyandang disabilitas') + '.'),
  h2('faq', 'Pertanyaan yang sering diajukan'),
  faqBlock(f4),
];

articles.push({
  slug: 'teknologi-asistif-untuk-disabilitas',
  titleTag: 'Teknologi Asistif untuk Disabilitas: Contoh, Manfaat, dan Akses | YUKA',
  metaDesc: 'Teknologi asistif untuk disabilitas: pengertian menurut WHO, contoh produk per fungsi, manfaat bagi anak, kesenjangan akses dunia, hambatan, dasar hukum alat bantu di UU 8/2016, dan cara memilih untuk anak berkebutuhan khusus.',
  keywords: 'teknologi assistif untuk disabilitas, teknologi asistif, alat bantu penyandang disabilitas, produk asistif WHO, alat bantu anak berkebutuhan khusus, uu 8 2016 alat bantu',
  ogTitle: 'Teknologi Asistif untuk Disabilitas',
  ogDesc: 'Pengertian, contoh, manfaat, kesenjangan akses, dasar hukum, dan cara memilih alat bantu untuk anak berkebutuhan khusus.',
  h1: 'Teknologi Asistif untuk Disabilitas: Contoh, Manfaat, dan Cara Memilihnya',
  crumb: 'Teknologi Asistif',
  category: 'Pendidikan',
  datePublished: '2026-12-12T08:00:00+07:00', dateModified: '2026-12-12T08:00:00+07:00',
  dateDisplay: '12 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${DOK}/21-jan-2026-siswa-belajar-ruang-kelas-tradisional-006.webp`, w: 1209, h: 907,
    alt: 'Siswa dan pendamping belajar di teras rumah tradisional dengan papan nama dekoratif dan rak buku di belakang',
    caption: 'Belajar di lingkungan yang dapat disesuaikan. Teknologi asistif membantu anak mengikuti pelajaran yang sama dengan teman-temannya.',
    credit: KREDIT_DOK,
  },
  bodyHtml: b4.join('\n'), faq: f4,
  related: [
    { href: '/artikel/alat-bantu-dengar-untuk-anak-sekolah', title: 'Alat Bantu Dengar untuk Anak Sekolah', desc: 'Panduan alat bantu dengar di lingkungan sekolah.' },
    { href: '/artikel/aplikasi-komunikasi-aac-terbaik-untuk-anak', title: 'Aplikasi Komunikasi AAC', desc: 'Komunikasi augmentatif untuk anak.' },
    { href: '/artikel/apa-itu-aksesibilitas-pendidikan', title: 'Aksesibilitas Pendidikan', desc: 'Arti, dasar hukum, dan contoh akomodasi.' },
  ],
  tags: ['TeknologiAsistif', 'AlatBantu', 'PendidikanInklusif'],
  sources: [
    { url: URL_WHO_AT, label: 'WHO: Assistive technology (lembar fakta, kebutuhan global, hambatan, kerangka 5P)' },
    { url: URL_UU8, label: 'UU 8/2016 tentang Penyandang Disabilitas (Pasal 1 angka 10 dan 11, Pasal 12, Pasal 23, Pasal 42)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 5 Desember 2026 pada lembar fakta WHO dan teks resmi UU 8/2016. Artikel ini informasi umum, bukan saran medis atau hukum. Angka global WHO belum tentu menggambarkan keadaan di Indonesia.',
});

// ---------------------------------------------------------------------------
function prepare() {
  fs.mkdirSync(path.join(ROOT, IMG), { recursive: true });
  for (const [file, markup] of Object.entries(diagrams)) fs.writeFileSync(imgPath(file.replace(/\.webp$/, '.svg')), markup);
  console.log(`Wrote ${Object.keys(diagrams).length} SVG diagrams into ${IMG}/`);
}
async function raster(only) {
  const sharp = require('D:/Projects/Creativism App/node_modules/sharp');
  for (const file of Object.keys(diagrams)) {
    if (only && !file.includes(only)) continue;
    const buf = await sharp(fs.readFileSync(imgPath(file.replace(/\.webp$/, '.svg'))), { density: 150 }).resize(1200, 760, { fit: 'fill' }).webp({ quality: 90 }).toBuffer();
    fs.writeFileSync(imgPath(file), buf);
    console.log(`Rasterized ${file} (${buf.length} bytes)`);
  }
}
function render(only) {
  for (const art of articles) {
    if (only && art.slug !== only) continue;
    fs.writeFileSync(path.join(articleDir, `${art.slug}.html`), renderArticlePage(art));
    console.log(`Rendered artikel/${art.slug}.html`);
  }
}

if (require.main === module) {
  if (process.argv.includes('--prepare')) prepare();
  else if (process.argv.includes('--raster')) raster(process.argv[3]);
  else render(process.argv[2]);
}
