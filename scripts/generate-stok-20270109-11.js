'use strict';
/*
 * Generator artikel stok antrean 9 sampai 11 Januari 2027 (situs #12 Yuka).
 * Grafis isi dari scripts/grafis/ (spec/<slug>.json, dirender buat.js), hero ilustrasi bergaya situs,
 * satu foto Dokumentasi YUKA di artikel 9 Januari.
 *
 *   node scripts/grafis/adegan.js <slug> && node scripts/grafis/buat.js <slug>
 *   node scripts/generate-stok-20270109-11.js [slug]
 */
const fs = require('fs');
const path = require('path');
const { renderArticlePage } = require('./lib/article-page');
const { figure, muat } = require('./grafis/kit');

const ROOT = path.resolve(__dirname, '..');
const IMG = 'assets/images/artikel';
const sharp = muat('sharp');
const p = (t) => `<p>${t}</p>`;
const h2 = (id, t) => `<h2 id="${id}">${t}</h2>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const ol = (items) => `<ol>${items.map((i) => `<li>${i}</li>`).join('')}</ol>`;
const a = (slug, t) => `<a href="/artikel/${slug}">${t}</a>`;
const ext = (url, t) => `<a href="${url}" target="_blank" rel="nofollow noopener">${t}</a>`;
const table = (cap, head, rows) => `<div class="table-wrap"><table><caption>${cap}</caption><thead><tr>${head.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const toc = (sec) => `<div class="toc"><h3>Daftar Isi</h3><ol>${sec.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></div>`;
const faqBlock = (faq) => faq.map((f) => `<h3>${f.q}</h3>${p(f.a)}`).join('\n');
const grafis = (id, caption) => ({ id, caption });
const hero = (slug, alt) => ({ file: `${IMG}/${slug}-hero-ilustrasi.webp`, w: 1344, h: 756, alt, caption: `${alt}.`, credit: 'Ilustrasi: YUKA.' });
const DOK = 'Foto: Dokumentasi YUKA (Yayasan Ukhuwah Kaffah Amanatullah).';
const CEK = 'Sumber diperiksa 2 Januari 2027.';

/** Susun isi: judul bagian diambil dari daftar isi supaya keduanya selalu sama. */
const susun = (pembuka, bagian, faq) => {
  const sec = [...bagian.map(([id, t]) => [id, t]), ['faq', 'Pertanyaan yang sering diajukan']];
  return [...pembuka, toc(sec), ...bagian.flatMap(([id, t, isi]) => [h2(id, t), ...isi]), h2('faq', 'Pertanyaan yang sering diajukan'), faqBlock(faq)];
};

const articles = [];

// Keyword: "safety skills anak abk bahaya di rumah" (tab Riset Keyword Batch 5, baris 373)
{
  const U = {
    cdc: 'https://www.cdc.gov/child-development/disability-safety/safety-plan.html',
    mlp: 'https://medlineplus.gov/ency/patientinstructions/000389.htm',
    rady: 'https://www.rchsd.org/programs-services/trauma-center/injury-prevention/injury-prevention-for-children-with-special-needs/injury-prevention-for-children-with-physical-disabilities/',
    shi: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5005703/',
    adhd: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5556632/',
    bakar: 'https://www.who.int/news-room/fact-sheets/detail/burns',
    air: 'https://www.who.int/news-room/fact-sheets/detail/drowning',
    dan: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2408345/',
    racun: 'https://www.nationwidechildrens.org/conditions/health-library/first-aid-for-poisonings-in-a-child',
    pom: 'https://www.pom.go.id/kebijakan-privasi',
  };
  const faq = [
    { q: 'Apa yang dimaksud safety skills untuk anak ABK?', a: 'Safety skills adalah kemampuan mengenali situasi berbahaya dan melakukan tindakan yang aman, misalnya berhenti, menjauh, lalu memberi tahu orang dewasa. Anak berkebutuhan khusus sering perlu contoh langsung, permainan peran, dan latihan rutin. Penjelasan lisan saja belum tentu cukup.' },
    { q: 'Mengapa anak ABK lebih berisiko cedera di rumah?', a: 'Keterbatasan gerak, penglihatan, pendengaran, atau pemahaman membuat bahaya lebih sulit dikenali dan dihindari. Gabungan 15 penelitian menemukan peluang cedera tidak disengaja pada anak dengan disabilitas sekitar 1,86 kali anak tanpa disabilitas. Angka itu tidak menggambarkan risiko satu anak tertentu.' },
    { q: 'Bahaya mana yang harus diamankan lebih dulu?', a: 'Dahulukan yang akibatnya paling berat dan paling cepat: air, api dan benda panas, obat serta cairan pembersih, lalu jendela dan tangga. Setelah itu urutkan menurut kebiasaan anak. Anak yang suka memanjat membutuhkan prioritas berbeda dari anak yang suka memasukkan benda ke mulut.' },
    { q: 'Umur berapa anak bisa diajari bahaya di rumah?', a: 'Mulai sejak anak bisa meniru satu tindakan sederhana, tanpa menunggu umur tertentu. Pakai kemampuan anak sebagai patokan. Selama latihan berjalan, pengaman fisik dan pengawasan tetap dipasang penuh. Kemajuan anak tidak boleh menjadi alasan untuk langsung melepas kunci lemari.' },
    { q: 'Apakah anak nonverbal bisa belajar meminta tolong?', a: 'Bisa. CDC memberi contoh memakai peluit, bel, atau alarm untuk memberi tahu orang lain bahwa anak dalam bahaya. Kartu gambar dan tombol pada perangkat komunikasi juga bisa dilatih. Beri tahu semua pengasuh tentang tanda yang dipakai anak supaya mereka langsung mengerti.' },
    { q: 'Apa yang dilakukan kalau anak menelan cairan pembersih?', a: 'Jauhkan bahannya dan keluarkan sisa yang masih ada di mulut. Jangan memaksa anak muntah. Bawa anak ke IGD terdekat bersama kemasan produknya, dan catat waktu serta perkiraan jumlah yang tertelan. Bila anak sulit bernapas, sangat mengantuk, atau mulutnya melepuh, itu keadaan darurat.' },
    { q: 'Bolehkah luka bakar diolesi odol atau mentega?', a: 'Jangan. WHO menyebut odol, mentega, minyak, es, dan ramuan rumahan tidak boleh dioleskan pada luka bakar. Aliri dengan air sejuk yang mengalir, sekitar 20 menit untuk luka kecil, lalu tutup dengan kain bersih yang tidak lengket. Luka yang dalam, luas, atau mengenai wajah perlu segera diperiksa.' },
    { q: 'Apakah pengaman rumah saja sudah cukup?', a: 'Belum. Kunci, pagar, dan pelindung kompor bisa lupa dipasang atau berhasil dibuka anak. Rumah sakit anak Rady Children menekankan bahwa pengaman tidak menggantikan pengawasan orang dewasa. Gabungkan tiga lapis: lingkungan yang aman, orang dewasa yang mengawasi, dan anak yang dilatih.' },
  ];
  articles.push({
    slug: 'bahaya-di-rumah-untuk-anak-abk',
    titleTag: 'Safety Skills Anak ABK: Mengenali Bahaya di Rumah | YUKA',
    metaDesc: 'Safety skills anak ABK untuk bahaya di rumah: pemeriksaan tiap ruangan, cara melatih anak berhenti dan memanggil, serta pertolongan pertama.',
    keywords: 'safety skills anak abk bahaya di rumah, bahaya di rumah untuk anak abk, keamanan rumah anak berkebutuhan khusus, mengajarkan keselamatan anak autis',
    ogTitle: 'Safety Skills Anak ABK: Mengajarkan Bahaya di Rumah, Ruang demi Ruang',
    ogDesc: 'Panduan orang tua mengamankan dapur, kamar mandi, dan kamar tidur, lalu melatih anak berkebutuhan khusus mengenali bahaya dan meminta tolong.',
    h1: 'Safety Skills Anak ABK: Mengajarkan Bahaya di Rumah, Ruang demi Ruang',
    crumb: 'Bahaya di Rumah untuk Anak ABK', category: 'Parenting',
    datePublished: '2027-01-09T08:00:00+07:00', dateDisplay: '9 Januari 2027', readTime: '14 menit baca',
    about: ['Keselamatan anak di rumah', 'Anak berkebutuhan khusus', 'Pencegahan cedera'],
    image: hero('bahaya-di-rumah-untuk-anak-abk', 'Ilustrasi ibu memasang kunci pengaman di lemari dapur ditemani anak laki-lakinya'),
    faq,
    body: susun([
      p(`<strong>Safety skills anak ABK</strong> untuk menghadapi bahaya di rumah dibangun lewat tiga lapis: ruangan yang diamankan, orang dewasa yang mengawasi, dan anak yang dilatih berhenti, menjauh, lalu memanggil. Mulailah dari ruangan yang paling berisiko, biasanya dapur dan kamar mandi. Setelah ruangannya aman, latih satu tindakan kecil di tempat aslinya, sebentar saja, tetapi berulang.`),
      p(`Banyak orang tua mengira anak sudah paham karena ia mengangguk ketika dilarang. ${ext(U.cdc, 'CDC')} justru mengingatkan bahwa orang dewasa kadang menyangka anak dengan disabilitas menyadari bahaya, padahal belum. Artikel ini membantu Anda memeriksa rumah, memilih yang didahulukan, dan mengajarkannya dengan cara yang bisa diikuti anak.`),
    ], [
      ['mengapa', 'Mengapa rumah bisa lebih berbahaya bagi anak ABK', [
        p(`Anak yang sulit bergerak, melihat, mendengar, mengambil keputusan, atau merasakan sakit mungkin tidak menyadari bahwa sesuatu tidak aman. Ada juga anak yang sadar, tetapi tidak cukup cepat menjauh. CDC menambahkan satu hal yang sering terlewat: perlengkapan pengaman biasanya dibuat berdasarkan umur dan ukuran tubuh, bukan kemampuan. Anak usia sembilan tahun bisa menjangkau rak tinggi, padahal pemahamannya tentang isi rak itu masih seperti anak yang jauh lebih muda.`),
        p(`Penelitian mendukung kekhawatiran itu. ${ext(U.shi, 'Tinjauan atas 15 penelitian')} dengan lebih dari 83 ribu anak disabilitas menemukan peluang cedera tidak disengaja 1,86 kali dibandingkan anak tanpa disabilitas. Pada anak dengan ADHD, ${ext(U.adhd, 'tinjauan terpisah')} menemukan angka yang mirip, yaitu 1,96 kali. Cara tiap penelitian mencatat cedera berbeda-beda, jadi angka ini menunjukkan arah, bukan ramalan untuk anak Anda.`),
        p(`Yang lebih berguna adalah mengenali pola anak sendiri. Tabel berikut menghubungkan kebutuhan anak dengan bahaya yang layak diperiksa lebih dulu.`),
        table('Kebutuhan anak dan bahaya rumah yang perlu didahulukan', ['Yang terlihat pada anak', 'Bahaya yang didahulukan', 'Langkah pertama'], [
          ['Bertindak sebelum berpikir', 'Kompor, jendela, pintu keluar', 'Kunci dan pelindung yang tidak bergantung pada ingatan anak'],
          ['Gerak kaku, lemah, atau mudah jatuh', 'Lantai licin, karpet kecil, tangga', 'Pegangan dinding, alas antiselip, pagar tangga'],
          ['Sulit mendengar', 'Alarm dan teriakan tidak terdengar', 'Alarm asap dengan lampu atau getaran'],
          ['Sering memasukkan benda ke mulut', 'Baterai, koin, obat, pembersih', 'Simpan terkunci, periksa lantai tiap hari'],
          ['Kurang peka terhadap sakit atau panas', 'Air mandi panas, setrika, knalpot', 'Orang dewasa selalu memeriksa suhunya'],
          ['Belum bisa berbicara', 'Tidak dapat meminta tolong', 'Peluit, bel, atau kartu gambar'],
        ]),
        p(`Kebiasaan memasukkan benda yang bukan makanan ke mulut perlu penanganan tersendiri. Penjelasannya ada di artikel ${a('gangguan-pica-pada-anak', 'gangguan pica pada anak')}. Bila anak kerap keluar rumah tanpa pamit, baca juga ${a('elopement-anak-autis', 'panduan elopement pada anak autis')}.`),
      ]],
      ['ruangan', 'Periksa rumah ruang demi ruang', [
        p(`Ajak satu orang lain berkeliling rumah bersama Anda. Jongkoklah sampai mata Anda setinggi mata anak, lalu lihat apa yang bisa diraih, dipanjat, ditarik, dan dibuka. Ulangi pemeriksaan ini setiap kali anak bertambah tinggi atau menguasai keterampilan baru.`),
        grafis('bahaya-rumah-ruang', 'Enam ruangan dan satu hal yang paling dulu diperiksa di masing-masing ruangan.'),
        p(`<strong>Dapur.</strong> ${ext(U.mlp, 'MedlinePlus')}, layanan informasi kesehatan pemerintah Amerika Serikat, menyarankan gagang panci selalu menghadap ke dalam, tombol kompor ditutup pelindung atau dilepas saat tidak dipakai, dan korek api dikunci. Di rumah dengan kompor gas, biasakan memutar regulator ke posisi mati sesudah memasak. Jangan menggendong anak sambil memasak.`),
        p(`<strong>Kamar mandi.</strong> Selalu periksa suhu air sebelum menyentuh kulit anak, terutama bila air panas dituang dari termos atau panci. Pasang alas antiselip dan pegangan dinding untuk anak yang mudah jatuh. Ember dan bak mandi yang penuh juga berbahaya. ${ext(U.rady, 'Rady Children\'s Hospital')} menganjurkan anak tetap berada dalam jangkauan tangan orang dewasa setiap kali dekat dengan air, termasuk bak mandi dan toilet. Artinya, ponsel yang berdering di kamar sebelah dibiarkan dulu.`),
        p(`<strong>Kamar tidur.</strong> Jauhkan tempat tidur dari jendela yang bisa dibuka anak dan pasang pembatas di jendela. Ikat tali gorden di tempat tinggi supaya tidak melilit leher. Lemari yang mudah goyang sebaiknya ditempelkan ke dinding, karena anak bisa memakainya sebagai tangga.`),
        p(`<strong>Ruang keluarga dan tempat cuci.</strong> Singkirkan taplak yang bisa ditarik dan letakkan minuman panas di tengah meja. Deterjen, pemutih, cairan pembersih lantai, obat nyamuk, dan bensin masuk ke lemari terkunci. Setrika yang baru dipakai didinginkan di tempat yang tidak terjangkau.`),
        p(`<strong>Sumur, kolam, dan halaman.</strong> ${ext(U.air, 'WHO')} memasukkan penutup sumur, pagar kolam, dan penghalang pintu ke dalam tindakan yang sangat mengurangi bahaya tenggelam. Anak di bawah lima tahun menyumbang hampir seperempat kematian akibat tenggelam di dunia. Bila rumah Anda dekat dengan selokan, sawah, atau kolam ikan, pintu halaman perlu kunci yang tidak bisa dibuka anak.`),
      ]],
      ['racun', 'Obat dan cairan pembersih: kesalahan yang paling umum', [
        p(`Menuang cairan pembersih ke botol bekas air minum terasa praktis. Bagi anak, botol itu tetap botol minum. Warnanya kuning atau hijau, dan baunya kadang seperti buah.`),
        grafis('bahaya-rumah-botol', 'Cairan yang sama terlihat sangat berbeda bagi anak ketika dipindahkan ke botol bekas minum.'),
        p(`Karena itu MedlinePlus meminta bahan beracun tidak disimpan dalam wadah tanpa label atau wadah makanan. Simpan dalam kemasan asli, di lemari terkunci. Lakukan hal yang sama pada obat rutin anak. Obat antikejang, obat ADHD, atau vitamin rasa buah mudah disangka permen, jadi jangan membujuk anak dengan menyebut obat sebagai permen.`),
        p(`Anak bisa dilatih untuk tidak membuka wadah yang tidak dikenal, tetapi jangan berharap dari ceramah saja. Dalam ${ext(U.dan, 'penelitian kecil pada anak prasekolah')}, tiga anak tetap memakan bahan yang tidak jelas isinya walaupun sudah ikut pelatihan keselamatan berkelompok. Perilaku itu baru berkurang setelah mereka dibimbing langsung tepat saat mulai membuka wadah. Pelajarannya sederhana: latih di tempat kejadian, dan tetap kunci lemarinya.`),
        p(`Tempelkan nomor penting di dekat pintu: IGD terdekat, tetangga yang punya kendaraan, dan HaloBPOM di 1500533. Nomor itu tercantum di ${ext(U.pom, 'laman resmi BPOM')}. Untuk anak yang sudah menunjukkan gejala, langsung ke IGD tanpa menunggu jawaban telepon.`),
      ]],
      ['mengajar', 'Cara mengajarkan safety skills kepada anak', [
        p(`Kata "awas" dan "jangan" tidak menjelaskan apa yang harus dilakukan. Ganti dengan satu tindakan yang bisa ditiru, misalnya "tangan di belakang" saat ada kompor menyala. CDC menyarankan tiga cara untuk anak yang sulit belajar dari penjelasan: tunjukkan caranya, pakai permainan pura-pura, dan berlatih secara teratur.`),
        grafis('bahaya-rumah-latihan', 'Lima perhentian latihan, mulai dari melihat contoh sampai punya cara memanggil orang dewasa.'),
        ol([
          '<strong>Pilih satu bahaya.</strong> Tulis tindakan yang Anda inginkan dalam satu kalimat, misalnya "Kalau melihat obat di lantai, jangan sentuh, panggil Ibu".',
          '<strong>Tunjukkan.</strong> Peragakan di tempat aslinya. Gerakan Anda sebaiknya sama setiap kali.',
          '<strong>Kerjakan bersama.</strong> Anak menirukan dengan bantuan tangan atau isyarat. Kurangi bantuannya sedikit demi sedikit.',
          '<strong>Bermain peran.</strong> Pakai kemasan obat yang kosong dan bersih, atau gambar kompor. Jangan pernah berlatih dengan bahan yang benar-benar berbahaya.',
          '<strong>Puji seketika.</strong> Sebutkan tindakannya: "Kamu berhenti, lalu memanggil Ayah."',
          '<strong>Coba di ruangan lain.</strong> Anak mungkin bisa di dapur sendiri, tetapi bingung di dapur nenek.',
        ]),
        p(`Lima menit beberapa kali seminggu lebih mudah dijaga daripada satu sesi panjang. Anak autis sering terbantu oleh urutan gambar. Anda bisa menirunya dari ${a('cara-membuat-jadwal-visual-untuk-anak-autis', 'cara membuat jadwal visual')} atau menuliskannya sebagai cerita pendek seperti di artikel ${a('social-story-untuk-anak-autis', 'social story untuk anak autis')}. Hadiah kecil bisa diatur lewat ${a('token-economy-untuk-anak-abk', 'sistem token untuk anak ABK')}.`),
        p(`Latih juga cara meminta tolong. Anak yang belum berbicara bisa memakai peluit, bel meja, atau tombol suara. Pilih satu tanda, lalu beri tahu kakek, nenek, pengasuh, dan guru apa artinya. Pilihan lain tersedia di panduan ${a('augmentative-communication-untuk-anak-di-rumah', 'komunikasi augmentatif di rumah')}.`),
      ]],
      ['tanpa-melarang', 'Aman tanpa mengurung anak', [
        p(`Rumah yang terlalu banyak larangan membuat anak kehilangan kesempatan belajar. CDC mengingatkan bahwa anak dengan disabilitas tetap perlu bergerak dan menjelajah, karena dari situlah mereka tahu apa yang aman dan apa yang sulit. Jadi tujuannya bukan menjauhkan anak dari dapur selamanya, melainkan memberinya peran yang sesuai.`),
        { foto: 'bahaya-di-rumah-untuk-anak-abk-foto-yuka-0109', w: 936, h: 624, alt: 'Peserta bercelemek dan bertopi masak duduk di depan meja kayu panjang, menekan alas silikon biru dengan kedua tangan', caption: 'Kelas memasak YUKA dikerjakan di meja lapang dengan alas masing-masing. Kegiatan tanpa api seperti ini cocok sebagai langkah awal di dapur.' },
        p(`Mulailah dari tugas dapur yang tidak memakai api atau pisau: mencuci sayur, menguleni adonan, menata piring. Naikkan satu tingkat setelah anak konsisten mengikuti aturan. Urutannya dibahas di artikel ${a('belajar-memasak-untuk-anak-berkebutuhan-khusus', 'belajar memasak untuk anak berkebutuhan khusus')}. Tugas mencuci baju bisa memakai pola serupa lewat ${a('laundry-skills-anak-disabilitas-intelektual', 'latihan laundry skills')}, dengan deterjen yang tetap dipegang orang dewasa.`),
        p(`Buat batas yang terlihat. Selotip merah di lantai, satu meter dari kompor, lebih mudah dipahami daripada "jangan dekat-dekat". Tanda tangan berhenti di pintu lemari obat juga membantu, asalkan lemarinya tetap dikunci. Tanda mengajarkan anak, sedangkan kunci melindunginya ketika ia lupa.`),
      ]],
      ['darurat', 'Kalau kecelakaan telanjur terjadi', [
        p(`Cedera ringan bisa terjadi walaupun rumah sudah diamankan. Siapkan diri sebelum panik datang. Dua keadaan di bawah ini paling sering disertai saran rumahan yang keliru.`),
        grafis('bahaya-rumah-luka-bakar', 'Urutan pertolongan pertama luka bakar ringan menurut WHO.'),
        p(`<strong>Luka bakar.</strong> ${ext(U.bakar, 'WHO')} menganjurkan hentikan dulu sumber panasnya, lalu dinginkan dengan air sejuk yang mengalir, sekitar 20 menit untuk luka kecil. Jaga bagian tubuh lain tetap hangat. Lepaskan gelang, jam, dan pakaian yang tidak menempel. Jangan memakai es, minyak, mentega, odol, atau ramuan tradisional, dan jangan memecahkan lepuh. Luka yang dalam, luas, akibat listrik atau bahan kimia, serta luka di wajah, tangan, kaki, atau kelamin perlu segera ditangani tenaga kesehatan.`),
        p(`<strong>Menelan bahan berbahaya.</strong> Panduan ${ext(U.racun, 'Nationwide Children\'s Hospital')} meminta orang tua menjauhkan bahan itu, mengeluarkan sisa dari mulut, dan tidak memaksa anak muntah. Bawa kemasannya ke rumah sakit, lalu sampaikan nama bahan, jam kejadian, perkiraan jumlah, serta obat yang rutin diminum anak. Bila bahan kimia mengenai kulit, lepaskan pakaian yang terkena dan bilas dengan air yang tidak panas. Tetap bilas sedikitnya 15 menit bila kulit tampak teriritasi.`),
        p(`Segera cari pertolongan darurat bila anak tidak sadar, sulit bernapas, atau kejang. Langkah saat kejang dijelaskan di artikel ${a('epilepsi-pada-anak-autis', 'epilepsi pada anak autis')}. Anak dengan disabilitas juga sebaiknya punya satu lembar informasi yang siap dibawa: nama, kondisi, obat, alergi, cara berkomunikasi, dan hal yang membuatnya tenang. Petugas IGD akan sangat terbantu.`),
      ]],
      ['rencana', 'Rencana empat minggu untuk keluarga', [
        p(`Mengamankan semuanya dalam sehari melelahkan dan sering berhenti di tengah jalan. Contoh pembagian berikut bisa Anda ubah sesuai keadaan rumah.`),
        table('Contoh rencana empat minggu mengamankan rumah', ['Minggu', 'Yang diamankan', 'Yang dilatih anak'], [
          ['1', 'Obat, pembersih, korek api masuk lemari terkunci', 'Berhenti saat mendengar satu kata isyarat'],
          ['2', 'Dapur dan kamar mandi', 'Tangan di belakang saat kompor menyala'],
          ['3', 'Jendela, tangga, dan pintu keluar', 'Memanggil orang dewasa dengan kata, kartu, atau bel'],
          ['4', 'Halaman, sumur, dan rumah nenek', 'Mengulang tindakan yang sama di tempat baru'],
        ]),
        p(`Pada akhir tiap minggu, jawab tiga pertanyaan. Apakah pengamannya masih terpasang? Apakah semua pengasuh memakai kata yang sama? Apakah ada kejadian hampir celaka? Kejadian hampir celaka adalah petunjuk paling jujur tentang bahaya berikutnya yang perlu dibereskan.`),
        p(`Terapis okupasi dapat membantu memilih pegangan, kursi mandi, atau pengaman yang sesuai dengan tubuh anak. Guru bisa melatih kata isyarat yang sama di sekolah. Anda tidak harus mengerjakannya sendirian, dan rumah tidak perlu sempurna untuk menjadi lebih aman daripada kemarin.`),
      ]],
    ], faq),
    related: [
      { href: '/artikel/elopement-anak-autis', title: 'Elopement pada Anak Autis', desc: 'Mencegah anak keluar rumah tanpa pengawasan.' },
      { href: '/artikel/mengajar-anak-abk-menyebrang-jalan', title: 'Mengajar Anak ABK Menyeberang', desc: 'Latihan keselamatan di luar rumah.' },
      { href: '/artikel/apa-saja-contoh-life-skills-untuk-anak-abk', title: 'Contoh Life Skills untuk Anak ABK', desc: 'Keterampilan harian yang bisa dilatih.' },
    ],
    tags: ['KeselamatanAnak', 'SafetySkills', 'AnakBerkebutuhanKhusus'],
    sources: [
      { url: U.cdc, label: 'CDC: Safety Plan Considerations, keselamatan anak dengan disabilitas (28 Januari 2026)' },
      { url: U.mlp, label: 'MedlinePlus: Home safety, children' },
      { url: U.rady, label: 'Rady Children\'s Hospital: pencegahan cedera untuk anak dengan disabilitas fisik' },
      { url: U.shi, label: 'Shi dkk. (2015), Injury Epidemiology: Unintentional injuries in children with disabilities' },
      { url: U.adhd, label: 'Meta-analisis 35 penelitian tentang ADHD dan cedera, Journal of Injury and Violence Research' },
      { url: U.bakar, label: 'WHO: Burns, pencegahan dan pertolongan pertama luka bakar' },
      { url: U.air, label: 'WHO: Drowning, faktor risiko dan pencegahan tenggelam' },
      { url: U.dan, label: 'Dancho dkk. (2008), Journal of Applied Behavior Analysis: Teaching Preschool Children to Avoid Poison Hazards' },
      { url: U.racun, label: 'Nationwide Children\'s Hospital: First Aid for Poisonings in a Child' },
      { url: U.pom, label: 'BPOM: kontak resmi HaloBPOM' },
    ],
  });
}

// Keyword: "vaksinasi untuk anak berkebutuhan khusus jadwal" (tab Riset Keyword Batch 5, baris 318)
{
  const U = {
    idai: 'https://www.idai.or.id/artikel/klinik/imunisasi/jadwal-imunisasi-anak-idai-2027',
    pdf: 'https://www.idai.or.id/wp-content/uploads/2026/jadwal-imunisasi-2027-final.pdf',
    mei: 'https://www.metrotvnews.com/read/kBVC9m7Q-imunisasi-tetap-dibutuhkan-untuk-anak-berkebutuhan-khusus',
    flu: 'https://www.cdc.gov/flu/highrisk/neurologic-pediatric.html',
    kontra: 'https://www.cdc.gov/vaccines/hcp/imz-best-practices/contraindications-precautions.html',
    who: 'https://www.who.int/news/item/11-12-2025-who-expert-group-s-new-analysis-reaffirms-there-is-no-link-between-vaccines-and-autism',
    whoa: 'https://www.who.int/news-room/fact-sheets/detail/autism-spectrum-disorders',
    hari: 'https://www.cdc.gov/vaccines-children/before-during-after-shots/index.html',
    zerbo: 'https://pubmed.ncbi.nlm.nih.gov/29582071/',
    klik: 'https://www.klikdokter.com/info-sehat/kesehatan-umum/jadwal-imunisasi-anak-terbaru-dari-idai-ini-bedanya-dengan-edisi-2024',
  };
  const faq = [
    { q: 'Apakah anak berkebutuhan khusus boleh divaksin?', a: 'Pada umumnya boleh dan dianjurkan. Prof. Mei Neni Sitaresmi dari IDAI menyebut anak autis, disabilitas intelektual, dan ADHD tetap harus mendapat imunisasi selama tidak ada kondisi medis penyerta yang menjadi penghalang. Dokter memeriksa kondisi anak sebelum setiap penyuntikan.' },
    { q: 'Apakah jadwal vaksin anak ABK berbeda dari anak lain?', a: 'Tidak ada jadwal terpisah dalam rekomendasi IDAI 2027. Anak berkebutuhan khusus mengikuti jadwal yang sama. Dokter bisa menunda, menambah, atau mengganti vaksin tertentu bila ada kondisi medis, misalnya kejang yang belum terkendali atau daya tahan tubuh yang sangat lemah.' },
    { q: 'Apakah vaksin menyebabkan autisme?', a: 'Tidak. Komite keamanan vaksin WHO menelaah 31 penelitian yang terbit antara 2010 dan 2025, lalu menegaskan kembali pada Desember 2025 bahwa vaksin tidak menyebabkan autisme. Kesimpulan itu mencakup vaksin yang mengandung thiomersal maupun aluminium.' },
    { q: 'Bolehkah anak epilepsi diimunisasi?', a: 'Anak dengan kejang yang terkendali umumnya tetap boleh diimunisasi. Bila kejangnya belum terkendali, sebagian vaksin dapat ditunda sampai kondisinya stabil. Sampaikan jenis kejang, tanggal terakhir, dan obat yang diminum. Jangan menghentikan obat antikejang menjelang hari imunisasi.' },
    { q: 'Bagaimana kalau jadwal vaksin anak sudah terlewat?', a: 'Bawa buku KIA atau catatan vaksin ke dokter atau puskesmas dan minta jadwal kejar. Tabel IDAI menandai usia kejar untuk banyak vaksin. Dosis yang sudah diterima tetap dihitung, sehingga imunisasi biasanya dilanjutkan. Beberapa vaksin punya batas umur, contohnya rotavirus.' },
    { q: 'Bolehkah beberapa vaksin diberikan dalam satu kunjungan?', a: 'Dokter yang menentukan kombinasinya. Jadwal IDAI sendiri menempatkan beberapa vaksin pada usia yang sama, misalnya umur 2, 3, dan 4 bulan. Bila anak sangat takut pada suntikan, bicarakan pilihan terbaik: satu kunjungan yang lebih berat atau beberapa kunjungan pendek.' },
    { q: 'Bagaimana jika anak menolak atau mengamuk saat akan disuntik?', a: 'Siapkan dari rumah dengan cerita bergambar, bawa benda kesayangan, dan minta waktu kunjungan yang sepi. Jelaskan dengan jujur bahwa rasanya sakit sebentar. Bila anak sudah sangat kewalahan, tanyakan apakah penyuntikan bisa dijeda atau dijadwalkan ulang. Jangan menakut-nakuti atau memarahinya.' },
    { q: 'Kapan harus kembali ke dokter setelah vaksinasi?', a: 'Nyeri di bekas suntikan, ruam ringan, atau demam dapat terjadi dan biasanya segera hilang. Hubungi dokter bila ada keluhan yang membuat Anda khawatir. Cari pertolongan darurat bila anak sulit bernapas, wajahnya bengkak, kejang, atau sulit dibangunkan.' },
  ];
  articles.push({
    slug: 'vaksinasi-untuk-anak-berkebutuhan-khusus',
    titleTag: 'Vaksinasi Anak Berkebutuhan Khusus: Jadwal 2027 | YUKA',
    metaDesc: 'Vaksinasi untuk anak berkebutuhan khusus: jadwal IDAI 2027 per usia, kondisi yang perlu ditunda, fakta soal autisme, dan cara menenangkan anak.',
    keywords: 'vaksinasi untuk anak berkebutuhan khusus, jadwal vaksin anak berkebutuhan khusus, imunisasi anak autis, imunisasi anak epilepsi, jadwal imunisasi idai 2027',
    ogTitle: 'Vaksinasi untuk Anak Berkebutuhan Khusus: Jadwal IDAI 2027 dan Persiapannya',
    ogDesc: 'Jadwal imunisasi IDAI 2027 untuk orang tua anak berkebutuhan khusus, kondisi yang perlu dibahas dengan dokter, dan persiapan hari suntik.',
    h1: 'Vaksinasi untuk Anak Berkebutuhan Khusus: Jadwal IDAI 2027 dan Persiapannya',
    crumb: 'Vaksinasi Anak Berkebutuhan Khusus', category: 'Kesehatan',
    datePublished: '2027-01-10T08:00:00+07:00', dateDisplay: '10 Januari 2027', readTime: '14 menit baca',
    about: ['Imunisasi anak', 'Anak berkebutuhan khusus', 'Jadwal imunisasi IDAI 2027'],
    image: hero('vaksinasi-untuk-anak-berkebutuhan-khusus', 'Ilustrasi perawat bersiap menyuntik anak berkursi roda yang memeluk boneka dan didampingi ayahnya'),
    faq,
    body: susun([
      p(`<strong>Vaksinasi untuk anak berkebutuhan khusus</strong> mengikuti jadwal yang sama dengan anak lain. Diagnosis autisme, Down syndrome, ADHD, atau cerebral palsy saja bukan alasan untuk menunda. Yang perlu dibahas dengan dokter adalah kondisi medisnya saat itu, misalnya kejang yang belum terkendali, alergi berat terhadap dosis sebelumnya, atau daya tahan tubuh yang sangat lemah.`),
      p(`Ikatan Dokter Anak Indonesia menerbitkan ${ext(U.idai, 'jadwal imunisasi anak edisi 2027')} pada 30 November 2026. Artikel ini merangkumnya per usia, menjelaskan kapan vaksin perlu ditunda, lalu membahas bagian yang jarang ditulis: menyiapkan anak yang takut, peka terhadap sentuhan, atau belum bisa mengatakan bahwa ia sakit.`),
    ], [
      ['mengapa', 'Mengapa vaksin penting bagi anak berkebutuhan khusus', [
        p(`Sebagian anak berkebutuhan khusus menghadapi infeksi dengan cadangan tenaga yang lebih sedikit. ${ext(U.flu, 'CDC')} menjelaskan bahwa anak dengan gangguan saraf lebih mungkin sakit berat bila terkena flu. Kelompok ini mencakup cerebral palsy, epilepsi, disabilitas intelektual, distrofi otot, dan keterlambatan perkembangan sedang sampai berat. Sebagian dari mereka sulit batuk, menelan, atau membersihkan lendir dari saluran napas.`),
        grafis('vaksin-abk-flu', 'Anak dengan gangguan saraf lebih mudah mengalami komplikasi flu. Keluarga serumah juga dianjurkan divaksin.'),
        p(`Perlindungan itu terukur. CDC mengutip penelitian tahun 2017 yang menemukan vaksin flu menurunkan risiko kematian akibat flu sebesar 51 persen pada anak dengan kondisi medis berisiko tinggi. Lembaga itu juga menganjurkan orang tua, saudara, dan pengasuh ikut divaksin, supaya mereka tidak membawa virus pulang.`),
        p(`Masalahnya, anak yang paling membutuhkan justru kadang tertinggal. ${ext(U.zerbo, 'Penelitian di Amerika Serikat')} yang mencakup 3.729 anak autis menemukan bahwa mereka lebih jarang menerima lengkap vaksin untuk usia 4 sampai 6 tahun dibandingkan anak tanpa autisme. Penelitian itu tidak menjelaskan alasannya. Di rumah, penyebabnya bisa sederhana: jadwal terapi padat, pengalaman buruk di ruang tunggu, atau rasa takut yang dibahas pada bagian berikutnya.`),
      ]],
      ['autisme', 'Vaksin tidak menyebabkan autisme', [
        p(`Ini pertanyaan yang wajar, apalagi bila gejala autisme mulai terlihat pada usia yang berdekatan dengan jadwal vaksin. Dua kejadian yang berdekatan belum tentu saling menyebabkan. ${ext(U.who, 'Komite penasihat keamanan vaksin WHO')} menelaah 31 penelitian dari berbagai negara yang terbit antara Januari 2010 dan Agustus 2025. Pada 11 Desember 2025 WHO mengumumkan hasilnya: tidak ada hubungan sebab akibat antara vaksin dan autisme.`),
        p(`Kesimpulan itu berlaku juga untuk vaksin yang memakai thiomersal dan aluminium. ${ext(U.whoa, 'Lembar fakta WHO tentang autisme')} menambahkan bahwa penelitian lama yang menghubungkan vaksin campak, gondongan, dan rubela dengan autisme terbukti keliru dan curang. Jurnal yang memuatnya sudah menarik tulisan tersebut.`),
        p(`Menunda vaksin tidak mencegah autisme. Yang terjadi, anak kehilangan perlindungan dari campak, difteri, dan penyakit lain. Bila Anda sedang mencari tahu asal-usul autisme, baca ${a('penyebab-autisme-penelitian-genetik-terbaru', 'penelitian genetik terbaru tentang autisme')}. Anak yang kehilangan kemampuan berbicara setelah sempat bisa perlu dinilai dokter, dan gambarannya ada di artikel ${a('autisme-regresif', 'autisme regresif')}.`),
      ]],
      ['jadwal', 'Jadwal vaksin anak menurut IDAI 2027', [
        p(`Tabel berikut meringkas ${ext(U.pdf, 'dokumen jadwal IDAI 2027')} untuk anak usia 0 sampai 18 tahun. Nama merek tidak dicantumkan. Gunakan tabel ini untuk menyiapkan pertanyaan, lalu biarkan dokter atau bidan menentukan vaksin yang tepat untuk anak Anda.`),
        grafis('vaksin-abk-usia', 'Enam pemberhentian penting. Daftar lengkapnya ada di tabel dan dokumen IDAI.'),
        table('Ringkasan jadwal imunisasi IDAI 2027', ['Vaksin', 'Waktu pemberian', 'Catatan'], [
          ['Hepatitis B', 'Segera setelah lahir, lalu 2, 3, 4 bulan dan 18 bulan', 'Dosis pertama sebelum berumur 24 jam'],
          ['Polio', 'Saat lahir, 2, 3, 4 bulan, dan 18 bulan', 'Tetes dan suntik, mengikuti panduan Kemenkes'],
          ['BCG', 'Segera setelah lahir atau sebelum 1 bulan', 'Mulai 3 bulan perlu uji tuberkulin bila tersedia'],
          ['DTP', '2, 3, 4 bulan atau 2, 4, 6 bulan', 'Booster 18 bulan, 5 sampai 7 tahun, dan 10 sampai 18 tahun'],
          ['Hib', '2, 3, 4 bulan atau 2, 4, 6 bulan', 'Booster 18 bulan'],
          ['PCV (pneumokokus)', '2, 4, 6 bulan', 'Booster 12 sampai 15 bulan'],
          ['Rotavirus', 'Mulai usia 6 sampai 12 minggu', 'Ada batas umur untuk dosis terakhir'],
          ['Influenza', 'Mulai 6 bulan, diulang tiap tahun', 'Usia 6 bulan sampai 8 tahun: 2 dosis pada pemberian pertama'],
          ['MR atau MMR', '9 bulan, 15 sampai 18 bulan, 5 sampai 7 tahun', 'Dosis pertama memakai MR'],
          ['Japanese encephalitis', 'Mulai 9 bulan', 'Terutama untuk daerah endemis'],
          ['Varisela', 'Mulai 12 bulan', 'Jumlah dosis bergantung pada umur dan jenis vaksin'],
          ['Hepatitis A', 'Mulai 12 bulan', '2 dosis, jarak minimal 6 bulan'],
          ['Tifoid', 'Mulai 2 tahun', 'Jenis polisakarida diulang tiap 3 tahun'],
          ['Dengue', 'Mulai 4 tahun', '2 dosis, jarak 3 bulan'],
          ['HPV', '9 sampai 14 tahun', '2 dosis, untuk anak perempuan dan laki-laki'],
        ]),
        p(`Ada beberapa hal baru dibandingkan edisi 2024. ${ext(U.klik, 'Ringkasan perubahan dari tim medis KlikDokter')} mencatat vaksin flu kini memakai tiga jenis virus, vaksin dengue bisa dimulai dari usia 4 tahun, dan HPV dianjurkan juga untuk anak laki-laki. Program imunisasi pemerintah memakai jadwal yang sedikit berbeda untuk beberapa vaksin, misalnya PCV pada umur 2, 3, dan 12 bulan serta satu dosis HPV di kelas 5 SD. Jadi jangan kaget bila kartu dari puskesmas tidak sama persis dengan tabel.`),
        p(`Satu catatan untuk anak berisiko tinggi: IDAI menganjurkan satu dosis PCV13, PCV15, atau PCV20 bagi anak di atas 5 tahun yang berisiko tinggi dan belum pernah menerima PCV. Tanyakan apakah anak Anda termasuk kelompok itu, terutama bila ia punya penyakit jantung atau paru. Kelainan jantung sering menyertai Down syndrome, seperti dijelaskan di artikel ${a('masalah-jantung-bawaan-anak-down-syndrome', 'masalah jantung bawaan pada anak Down syndrome')}.`),
      ]],
      ['ditunda', 'Kapan vaksin perlu ditunda atau diganti', [
        p(`Tenaga kesehatan membedakan dua hal. Kontraindikasi berarti vaksin itu tidak boleh diberikan pada keadaan tersebut. Kewaspadaan berarti manfaat dan risikonya perlu ditimbang dulu. Banyak keadaan hanya bersifat sementara, sehingga vaksinnya bisa diberikan kemudian.`),
        grafis('vaksin-abk-bukan-alasan', 'Kondisi saraf yang stabil berbeda dari kejang yang belum terkendali. Contoh ini berlaku untuk vaksin DTaP.'),
        p(`${ext(U.kontra, 'Pedoman CDC untuk tenaga kesehatan')} memuat daftar keadaan yang sering keliru dianggap sebagai larangan. Untuk vaksin DTaP, daftar itu mencakup gangguan saraf yang stabil seperti cerebral palsy, kejang yang terkendali, keterlambatan perkembangan, dan riwayat kejang dalam keluarga. Sebaliknya, gangguan saraf yang memburuk atau epilepsi yang belum terkendali merupakan alasan untuk menunda DTaP sampai kondisinya jelas dan stabil.`),
        p(`Sikap dokter anak Indonesia sejalan. Dalam ${ext(U.mei, 'diskusi daring Juli 2025')}, Prof. Mei Neni Sitaresmi dari IDAI mengatakan kejang yang tidak terkontrol perlu dikelola dulu sampai terkontrol, baru kemudian anak diimunisasi. Artinya ditunda, bukan dicoret.`),
        p(`Beri tahu petugas sebelum penyuntikan bila anak:`),
        ul([
          'pernah mengalami reaksi alergi berat setelah vaksin atau terhadap salah satu bahannya,',
          'pernah mengalami penurunan kesadaran atau kejang lama dalam tujuh hari sesudah vaksin pertusis,',
          'sedang menjalani kemoterapi, memakai obat penekan daya tahan tubuh, atau punya gangguan imun,',
          'pernah kejang, karena jenis vaksin gabungan MMRV perlu dipertimbangkan lebih hati-hati,',
          'sedang sakit sedang atau berat. Batuk pilek ringan biasanya bukan alasan untuk membatalkan jadwal.',
        ]),
        p(`Anak dengan epilepsi sebaiknya membawa catatan kejang terakhir. Contoh catatannya ada di artikel ${a('epilepsi-pada-anak-autis', 'epilepsi pada anak autis')}. Untuk anak cerebral palsy yang sulit menelan, tanyakan cara pemberian vaksin tetes dengan aman. Gambaran umum kondisinya tersedia di ${a('cerebral-palsy-adalah', 'penjelasan cerebral palsy')}.`),
      ]],
      ['menyiapkan', 'Menyiapkan anak sebelum hari suntik', [
        p(`Persiapan dimulai beberapa hari sebelumnya, bukan di ruang tunggu. Anak yang tahu urutannya lebih mudah menghadapi sesuatu yang tidak enak. ${ext(U.hari, 'CDC')} menganjurkan orang tua jujur bahwa suntikan terasa seperti cubitan, tetapi tidak lama. Jangan berjanji "tidak sakit", sebab kepercayaan anak akan hilang saat kunjungan berikutnya.`),
        grafis('vaksin-abk-hari-suntik', 'Lima adegan dari persiapan di rumah sampai pujian setelah selesai.'),
        ul([
          `<strong>Cerita bergambar.</strong> Buat lima gambar: berangkat, menunggu, lengan dibersihkan, disuntik, pulang. Polanya ada di artikel ${a('social-story-untuk-anak-autis', 'social story untuk anak autis')}.`,
          '<strong>Latihan pura-pura.</strong> Usap lengan dengan kapas basah, hitung sampai tiga, lalu tempelkan plester. Biarkan anak menyuntik bonekanya lebih dulu.',
          '<strong>Telepon klinik.</strong> Ceritakan kebutuhan anak. Tanyakan jam yang paling sepi dan apakah boleh menunggu di mobil atau di teras.',
          '<strong>Tas penenang.</strong> Isi dengan benda kesayangan, penutup telinga, camilan, dan tontonan pendek.',
          '<strong>Pakaian.</strong> Pilih lengan yang mudah digulung supaya anak tidak perlu melepas baju.',
        ]),
        p(`Anak yang sangat peka terhadap sentuhan kadang lebih terganggu oleh kapas dingin daripada jarumnya. Kenali pemicunya lewat artikel ${a('sensory-over-responsivity-pada-anak', 'sensory over-responsivity pada anak')}. Cara serupa juga bisa dipakai untuk kunjungan lain, misalnya saat ${a('cara-membawa-anak-autis-ke-dokter-gigi', 'membawa anak autis ke dokter gigi')}.`),
      ]],
      ['saat-suntik', 'Saat penyuntikan dan sesudahnya', [
        p(`Anak kecil biasanya lebih tenang bila didekap di pangkuan. Minta petugas menunjukkan posisi yang aman, sehingga lengan atau pahanya tidak bergerak tanpa harus ditahan banyak orang. Alihkan perhatian dengan lagu, cerita, atau benda di sekitar ruangan. Anak yang lebih besar bisa diajak menarik napas dalam, kemudian mengembuskannya pelan.`),
        p(`Sesudah disuntik, puji usahanya meskipun ia menangis. CDC mengingatkan agar anak tidak dimarahi karena dianggap tidak berani. Suntikan juga jangan pernah dipakai sebagai ancaman ketika anak nakal. Remaja sebaiknya tetap duduk sekitar 15 menit karena sebagian bisa pingsan sesaat setelah disuntik.`),
        p(`Nyeri, ruam ringan, atau demam dapat muncul dan biasanya segera reda. Kompres dingin membantu mengurangi nyeri di bekas suntikan. Anak yang belum bisa bicara mungkin menunjukkan rasa sakit lewat cara lain: menolak makan, memukul lengannya, atau tidak mau dipeluk. Amati beberapa hari dan jangan memberi obat penurun panas tanpa menanyakan dosisnya. Bila demam dikenal memicu kejang pada anak Anda, minta rencana tertulis dari dokter sebelum pulang.`),
        p(`Sulit bernapas, bengkak di wajah, kejang, atau anak yang sulit dibangunkan merupakan keadaan darurat. Segera cari pertolongan medis.`),
      ]],
      ['mengejar', 'Mengejar vaksin yang tertinggal', [
        p(`Jangan malu datang dengan catatan yang bolong. Dalam tabel IDAI, kotak kuning menandai usia kejar, dan untuk banyak vaksin rentangnya panjang. Dosis yang sudah diterima tetap dihitung. Langkahnya cukup singkat.`),
        ol([
          'Kumpulkan buku KIA, kartu vaksin, dan foto catatan dari klinik lama.',
          'Tulis diagnosis anak, obat rutin, alergi, serta tanggal kejang atau rawat inap terakhir.',
          'Minta dokter atau puskesmas menulis urutan vaksin yang masih kurang beserta tanggalnya.',
          'Pasang pengingat di ponsel, dan hindari hari yang sama dengan terapi yang berat.',
          'Foto setiap catatan baru supaya tidak hilang.',
        ]),
        p(`Anak sekolah bisa menerima sebagian vaksin lewat Bulan Imunisasi Anak Sekolah. Beri tahu guru jauh-jauh hari bila anak perlu ditemani atau disuntik di ruang terpisah. Anak SLB dan anak yang belajar di rumah sama-sama membutuhkan imunisasi, jadi tanyakan jadwalnya ke puskesmas setempat. Jika ia kesulitan mengikuti antrean, mintalah giliran pertama.`),
        p(`Bahas biaya sebelum memilih vaksin di luar program pemerintah, sebab harganya berbeda di tiap klinik. Informasi tentang perlindungan biaya kesehatan ada di artikel ${a('asuransi-kesehatan-untuk-anak-disabilitas', 'asuransi kesehatan untuk anak disabilitas')}. Yang terpenting, satu kunjungan yang tenang sudah merupakan kemajuan. Jadwal bisa dikejar, dan rasa percaya anak kepada Anda ikut dijaga.`),
      ]],
    ], faq),
    related: [
      { href: '/artikel/penyebab-autisme-penelitian-genetik-terbaru', title: 'Penyebab Autisme', desc: 'Apa kata penelitian genetik terbaru.' },
      { href: '/artikel/epilepsi-pada-anak-autis', title: 'Epilepsi pada Anak Autis', desc: 'Tanda, pertolongan pertama, dan penanganan.' },
      { href: '/artikel/cara-membawa-anak-autis-ke-dokter-gigi', title: 'Membawa Anak Autis ke Dokter Gigi', desc: 'Persiapan kunjungan yang lebih tenang.' },
    ],
    tags: ['ImunisasiAnak', 'JadwalIDAI2027', 'AnakBerkebutuhanKhusus'],
    sources: [
      { url: U.idai, label: 'Ikatan Dokter Anak Indonesia: Jadwal Imunisasi Anak IDAI 2027 (30 November 2026)' },
      { url: U.pdf, label: 'IDAI: dokumen jadwal imunisasi anak usia 0 sampai 18 tahun, rekomendasi 2027' },
      { url: U.mei, label: 'Metro TV News (20 Juli 2025): penjelasan Prof. Mei Neni Sitaresmi, IDAI, tentang imunisasi anak berkebutuhan khusus' },
      { url: U.flu, label: 'CDC: Flu and Children with Neurologic Conditions' },
      { url: U.kontra, label: 'CDC: Contraindications and Precautions, pedoman praktik imunisasi' },
      { url: U.who, label: 'WHO (11 Desember 2025): tidak ada hubungan antara vaksin dan autisme' },
      { url: U.whoa, label: 'WHO: Autism, lembar fakta' },
      { url: U.hari, label: 'CDC: Before, During, and After Shots' },
      { url: U.zerbo, label: 'Zerbo dkk. (2018), JAMA Pediatrics: Vaccination Patterns in Children After Autism Spectrum Disorder Diagnosis' },
      { url: U.klik, label: 'KlikDokter (16 Desember 2026): perbedaan jadwal IDAI 2027 dan 2024' },
    ],
  });
}

// Keyword: "cara mengatasi konstipasi anak autis" (tab Riset Keyword Batch 5, baris 304)
{
  const U = {
    meta: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10410855/',
    mce: 'https://pubmed.ncbi.nlm.nih.gov/24777214/',
    kem: 'https://keslan.kemkes.go.id/view_artikel/2652/konstipasi-pada-anak',
    nid: 'https://www.niddk.nih.gov/health-information/digestive-diseases/constipation-children/all-content',
    nhs: 'https://www.nhs.uk/baby/health/constipation-in-children/',
    nice: 'https://www.nice.org.uk/guidance/CG99/chapter/recommendations',
    ant: 'https://m.antaranews.com/amp/berita/2029495/mengenal-konstipasi-pada-anak-penyebab-dan-solusinya',
  };
  const faq = [
    { q: 'Mengapa anak autis sering sembelit?', a: 'Penyebabnya biasanya gabungan beberapa hal: pilihan makanan yang sempit, kurang minum, rasa takut atau tidak nyaman di toilet, kebiasaan menahan, dan efek samping obat tertentu. Sebuah tinjauan atas 25 artikel memperkirakan sekitar 37 persen anak autis mengalami konstipasi.' },
    { q: 'Berapa hari tidak BAB yang disebut sembelit?', a: 'Kemenkes memakai patokan kurang dari tiga kali BAB dalam seminggu, disertai tinja keras atau anak harus mengejan. Frekuensi bukan satu-satunya ukuran. Anak yang BAB setiap hari tetap bisa sembelit bila tinjanya keras, terasa sakit, atau tidak tuntas.' },
    { q: 'Apakah celana kotor berarti anak diare?', a: 'Belum tentu. Tinja cair dapat merembes di sekitar tinja keras yang menumpuk. NHS menyebutnya overflow soiling. Anak tidak melakukannya dengan sengaja. Jangan memberi obat diare sebelum dokter memastikan penyebabnya, karena sumbatannya bisa bertambah parah.' },
    { q: 'Bolehkah memberi obat pencahar kepada anak autis?', a: 'Boleh bila dokter yang menganjurkan jenis, dosis, dan lamanya. Pedoman Inggris menempatkan pencahar sebagai bagian utama pengobatan, bersama kebiasaan ke toilet serta perbaikan makan dan minum. Jangan membeli sendiri, jangan meniru dosis anak lain, dan jangan berhenti mendadak tanpa bertanya.' },
    { q: 'Apakah menambah serat saja cukup?', a: 'Sering kali tidak. NICE menyarankan perubahan makanan tidak dipakai sendirian sebagai pengobatan pertama. Bila tinja sudah keras dan menumpuk, menambah serat tanpa melunakkannya dulu bisa membuat anak makin tidak nyaman. Setelah lancar, serat dan cairan membantu mencegah kambuh.' },
    { q: 'Apakah anak autis yang sembelit harus berhenti minum susu?', a: 'Jangan menghentikannya sendiri. Kemenkes menyebut alergi susu sapi sebagai salah satu kemungkinan penyebab, tetapi NICE menyarankan diet tanpa susu sapi hanya dimulai atas saran dokter spesialis. Anak dengan pilihan makanan terbatas bisa kekurangan gizi bila satu makanan lagi dihilangkan.' },
    { q: 'Berapa lama pengobatan sembelit anak berlangsung?', a: 'NHS menulis bahwa pengobatan bisa membutuhkan beberapa bulan. Dokter kadang meneruskan pencahar untuk sementara walaupun BAB sudah lancar, supaya tinja tetap lunak dan anak tidak takut lagi. Catatan harian membantu dokter menentukan kapan dosisnya boleh diturunkan.' },
    { q: 'Kapan sembelit pada anak harus segera diperiksakan?', a: 'Segera ke dokter bila ada darah pada tinja, perut kembung, nyeri perut terus-menerus, muntah, atau berat badan turun. Periksakan juga bila keluhan berlangsung lebih dari dua minggu atau sudah ada sejak lahir. Kelemahan kaki yang baru muncul bersama sembelit juga perlu dinilai segera.' },
  ];
  articles.push({
    slug: 'cara-mengatasi-sembelit-anak-autis',
    titleTag: 'Cara Mengatasi Konstipasi Anak Autis di Rumah | YUKA',
    metaDesc: 'Cara mengatasi konstipasi anak autis: kenali tanda menahan BAB, atur makan, minum, dan jadwal toilet, serta tahu kapan anak perlu ke dokter.',
    keywords: 'cara mengatasi konstipasi anak autis, sembelit anak autis, anak autis susah bab, anak autis menahan bab, makanan untuk anak autis sembelit',
    ogTitle: 'Cara Mengatasi Konstipasi Anak Autis: Dari Tanda Awal sampai Jadwal Toilet',
    ogDesc: 'Mengapa anak autis sering sembelit, cara memutus kebiasaan menahan BAB, makanan yang membantu, dan tanda yang perlu segera diperiksa dokter.',
    h1: 'Cara Mengatasi Konstipasi Anak Autis: Dari Tanda Awal sampai Jadwal Toilet',
    crumb: 'Mengatasi Konstipasi Anak Autis', category: 'Kesehatan',
    datePublished: '2027-01-11T08:00:00+07:00', dateDisplay: '11 Januari 2027', readTime: '14 menit baca',
    about: ['Konstipasi pada anak', 'Autisme', 'Kebiasaan buang air besar'],
    image: hero('cara-mengatasi-sembelit-anak-autis', 'Ilustrasi ayah dan anak perempuannya makan pepaya potong bersama segelas air di meja makan'),
    faq,
    body: susun([
      p(`<strong>Cara mengatasi konstipasi anak autis</strong> adalah melunakkan tinjanya dulu dengan bantuan dokter bila sudah menumpuk, kemudian membangun kebiasaan: cukup minum, serat yang ditambah perlahan, dan duduk di toilet pada jam yang sama setelah makan. Rasa takut dan ketidaknyamanan indra perlu ditangani bersamaan. Segera periksakan bila ada darah, muntah, perut membuncit, atau berat badan turun.`),
      p(`Sembelit mudah terlewat pada anak yang belum bisa menjelaskan rasa sakitnya. Yang tampak di rumah justru gelisah, tidur terganggu, menolak makan, atau mengamuk tanpa sebab yang jelas. Panduan ini membantu Anda membaca tandanya, mencatatnya, dan membicarakannya dengan dokter.`),
    ], [
      ['seberapa-sering', 'Seberapa sering anak autis mengalami konstipasi', [
        p(`Cukup sering. ${ext(U.meta, 'Tinjauan atas 25 artikel penelitian')} di Frontiers in Pediatrics tahun 2023 memperkirakan 37 persen anak autis mengalami konstipasi. Sakit perut dilaporkan pada 21 persen dan diare pada 19 persen.`),
        grafis('sembelit-autis-seberapa-sering', 'Perkiraan dari gabungan penelitian. Hasil tiap penelitian sangat beragam, jadi angka ini gambaran umum.'),
        p(`${ext(U.mce, 'Meta-analisis lain di jurnal Pediatrics')} membandingkan anak autis dengan anak lain dan menemukan peluang konstipasi 3,86 kali lebih besar. Para penulisnya mengingatkan bahwa cara penelitian dilakukan berbeda-beda dan penyebabnya belum bisa dipastikan. Jadi sembelit bukan bagian yang tidak terhindarkan dari autisme. Ia masalah kesehatan yang bisa diobati.`),
        p(`Sebagian keluarga mendengar saran mengubah bakteri usus untuk memperbaiki gejala autisme. Itu topik yang berbeda dan buktinya masih terbatas, seperti dibahas di artikel ${a('gut-microbiome-dan-autisme-penelitian', 'gut microbiome dan autisme')}. Tujuan di sini lebih sederhana: anak BAB tanpa rasa sakit.`),
      ]],
      ['tanda', 'Mengenali tanda, terutama pada anak yang belum bicara', [
        p(`${ext(U.kem, 'Kementerian Kesehatan')} menggambarkan konstipasi sebagai BAB kurang dari tiga kali seminggu, mengejan keras, serta tinja yang kering seperti kotoran kambing atau sangat besar. Pada anak yang belum bisa bercerita, perhatikan juga gerak tubuhnya. ${ext(U.nid, 'NIDDK')}, lembaga kesehatan pemerintah Amerika Serikat, menyebut berjinjit lalu bergoyang ke tumit, merapatkan bokong, dan gerakan seperti menari sebagai tanda anak sedang menahan.`),
        table('Tanda sembelit yang mudah disalahartikan', ['Yang terlihat', 'Sering dikira', 'Kemungkinan lain'], [
          ['Celana terkena tinja cair', 'Diare', 'Tinja cair merembes di sekitar tinja keras'],
          ['Berjinjit dan menyilangkan kaki', 'Stimming atau ingin BAB', 'Sedang menahan karena takut sakit'],
          ['Makan makin sedikit', 'Pilih-pilih makanan', 'Perut terasa penuh'],
          ['Mengompol lagi', 'Kemunduran toilet training', 'Tinja yang menumpuk dapat mengganggu kandung kemih'],
          ['Mengamuk menjelang BAB', 'Masalah perilaku', 'Nyeri yang belum bisa ia katakan'],
        ]),
        p(`Gerakan berulang memang umum pada autisme, jadi berjinjit saja belum berarti sembelit. Lihat polanya. Apakah gerakan itu muncul sesudah makan, lalu hilang setelah BAB? Perbedaan dengan gerakan yang menenangkan diri dijelaskan di artikel ${a('stimming-anak-autis', 'stimming pada anak autis')}.`),
        p(`Buat catatan selama satu sampai dua minggu: tanggal BAB, bentuk tinja, ada tidaknya rasa sakit, makanan, minuman, dan perilaku hari itu. NIDDK menyarankan catatan seperti ini dibawa ke dokter. Anda tidak perlu aplikasi khusus. Kalender di pintu kamar mandi dan satu pensil sudah cukup.`),
      ]],
      ['penyebab', 'Mengapa anak menahan, lalu makin sembelit', [
        p(`Prosesnya sering berputar. Tinja yang keras membuat BAB terasa sakit. Anak ingat rasa sakit itu, lalu menahan pada kesempatan berikutnya. Selama ditahan, air di dalam tinja terus diserap usus sehingga tinja makin keras. Kemenkes menyebutnya lingkaran setan.`),
        grafis('sembelit-autis-lingkaran', 'Putaran ini biasanya baru berhenti setelah tinja dilunakkan dan BAB tidak lagi terasa sakit.'),
        p(`Pada anak autis, ada pemicu tambahan yang perlu diperiksa:`),
        ul([
          `<strong>Pilihan makanan yang sempit.</strong> Anak yang hanya mau nasi putih, mi, atau biskuit mendapat sedikit serat. Cara memperluasnya ada di artikel ${a('cara-mengatasi-picky-eater-anak-autis', 'mengatasi picky eater anak autis')}.`,
          '<strong>Kamar mandi yang mengganggu indra.</strong> Suara siraman, kipas, bau, lantai basah, atau lampu terang bisa membuat anak tidak mau masuk.',
          '<strong>Sulit mengenali sinyal tubuh.</strong> Anak mungkin baru sadar ingin BAB ketika sudah sangat mendesak.',
          '<strong>Perubahan rutinitas.</strong> Sekolah baru, perjalanan, atau toilet yang berbeda dapat membuat anak menahan seharian.',
          '<strong>Obat dan suplemen.</strong> NIDDK mencantumkan obat antikejang, suplemen zat besi, dan sebagian obat depresi di antara yang dapat memperparah sembelit.',
        ]),
        p(`Jangan menghentikan obat sendiri. Bawa daftarnya ke dokter dan tanyakan apakah dosis atau jenisnya perlu disesuaikan. Dokter juga dapat memeriksa penyebab lain, misalnya gangguan tiroid atau penyakit celiac, bila ada petunjuk ke arah sana.`),
      ]],
      ['dokter', 'Pengobatan yang biasanya dibahas dengan dokter', [
        p(`Bagian ini sering mengejutkan orang tua. Pedoman ${ext(U.nice, 'NICE')} di Inggris menyatakan perubahan makanan tidak dipakai sendirian sebagai pengobatan pertama. Pencahar diberikan bersama dukungan perilaku yang tidak menghukum, jadwal ke toilet, catatan BAB, dan makanan yang seimbang. Alasannya masuk akal: kebiasaan baik sulit tumbuh selama BAB masih terasa sakit.`),
        p(`Dokter terlebih dulu memeriksa apakah ada tinja yang menumpuk dan tidak bisa keluar. Bila ada, tahap awalnya mengosongkan tinja itu. NICE menempatkan makrogol, obat yang menarik air ke dalam tinja, sebagai pilihan pertama. Dosisnya ditentukan dari umur dan respons anak. Setelah lancar, biasanya ada tahap pemeliharaan supaya tinja tetap lunak. Kebocoran di celana bisa bertambah pada awal pengobatan sebelum membaik, jadi siapkan celana ganti dan beri tahu guru.`),
        p(`Tanyakan hal-hal berikut saat konsultasi:`),
        ol([
          'Apakah ada tinja yang menumpuk, dan bagaimana rencana mengosongkannya?',
          'Obat apa yang dipakai, berapa dosisnya, dan kapan boleh diturunkan?',
          'Bagaimana mencampur obat bila anak menolak rasa atau teksturnya?',
          'Apa yang harus dilakukan bila tiga hari tidak BAB atau tinja menjadi terlalu cair?',
          'Adakah obat rutin anak yang dapat memperparah sembelit?',
        ]),
        p(`Hindari memberi pencahar, supositoria, atau obat herbal tanpa arahan. NIDDK menegaskan bahwa anak tidak boleh diberi pencahar kecuali atas petunjuk dokter. Tindakan lewat dubur juga bisa sangat menakutkan bagi anak yang peka terhadap sentuhan, jadi bicarakan pilihan lain lebih dulu.`),
      ]],
      ['makan-minum', 'Makanan dan minuman yang membantu', [
        p(`Setelah tinja lebih lunak, makanan berperan menjaga supaya sembelit tidak kembali. Angka kecukupan gizi yang dikutip Kemenkes untuk serat harian adalah 19 gram pada usia 1 sampai 3 tahun, 20 gram pada usia 4 sampai 6 tahun, dan 23 gram pada usia 7 sampai 9 tahun. Kebanyakan anak dengan pilihan makanan sempit masih jauh dari angka itu, dan tidak apa-apa. Tujuannya bergerak pelan ke arah sana.`),
        grafis('sembelit-autis-serat', 'Contoh bahan berserat yang mudah ditemukan di Indonesia. Pilih satu yang paling mirip dengan makanan kesukaan anak.'),
        p(`Tambahkan satu bahan dalam jumlah kecil, misalnya satu sendok makan, selama beberapa hari. Mulailah dari yang mirip dengan makanan kesukaannya. Anak yang suka makanan renyah mungkin mau apel dengan kulit. Anak yang suka tekstur halus bisa mencoba pepaya lumat atau bubur kacang hijau. NIDDK menyarankan penambahan sedikit demi sedikit supaya tubuh terbiasa, dengan cairan yang cukup supaya serat bekerja.`),
        p(`Ada peringatan penting dari ${ext(U.ant, 'Prof. Hanifah Oswari')}, guru besar kesehatan anak FKUI: cairan dan serat yang cukup adalah langkah pencegahan. Pada anak yang sudah konstipasi, serat justru dapat membuat tinja lebih keras. Karena itu, atasi tumpukannya dulu dengan dokter, lalu perbaiki makanannya.`),
        p(`Untuk minum, Kemenkes menyebut 1 sampai 1,5 liter air putih sehari bagi anak. Kebutuhan nyatanya bergantung pada umur, cuaca, dan kegiatan. Pakai gelas yang sama setiap hari, letakkan di tempat yang terlihat, dan kaitkan dengan kegiatan: bangun tidur, pulang sekolah, selesai bermain. Semangka, melon, dan jeruk ikut menambah cairan.`),
        p(`Jangan menghapus susu, gluten, atau kelompok makanan lain tanpa pendampingan. Anak yang pilihannya sudah sedikit akan kehilangan sumber gizi. Bila anak sering batuk saat makan atau berat badannya sulit naik, baca ${a('gangguan-makan-anak-abk', 'gangguan makan anak ABK')}.`),
      ]],
      ['toilet', 'Jadwal toilet yang terasa aman', [
        p(`Gerakan usus biasanya lebih aktif sesudah makan. ${ext(U.nhs, 'NHS')} menyarankan anak rutin duduk di toilet setelah makan atau sebelum tidur, lalu dipuji baik BAB-nya keluar maupun tidak. Telapak kaki menapak di lantai atau pijakan supaya posisi tubuhnya mendukung.`),
        grafis('sembelit-autis-duduk', 'Empat hal yang membuat anak lebih mau duduk di toilet.'),
        ol([
          '<strong>Pilih satu waktu.</strong> Sesudah sarapan atau makan malam, sesuai jam keluarga yang paling longgar.',
          '<strong>Perbaiki ruangannya.</strong> Matikan kipas yang bising, keringkan lantai, dan pasang lampu yang lembut.',
          '<strong>Mulai sangat singkat.</strong> Duduk dengan pakaian lengkap selama hitungan sepuluh sudah merupakan awal. Tambah perlahan.',
          '<strong>Tunjukkan akhirnya.</strong> Jam pasir atau satu lagu pendek memberi tahu kapan anak boleh berdiri.',
          '<strong>Hargai usahanya.</strong> Beri stiker karena mau duduk, bukan hanya karena berhasil BAB.',
        ]),
        p(`Toilet jongkok bisa dipakai bila anak seimbang dan tidak takut. Untuk toilet duduk, tambahkan dudukan yang lebih kecil dan pijakan kokoh. Urutan gambar di dinding membantu anak mengingat langkahnya, dengan cara membuat yang sama seperti ${a('cara-membuat-jadwal-visual-untuk-anak-autis', 'jadwal visual untuk anak autis')}. Hadiahnya dapat diatur lewat ${a('reward-system-efektif-untuk-anak-autis', 'reward system untuk anak autis')}.`),
        p(`Anak yang baru belajar toilet training boleh berhenti dulu. NIDDK menyarankan jeda sampai sembelitnya reda. Setelah BAB kembali nyaman, lanjutkan dengan langkah di artikel ${a('cara-melatih-toilet-training-anak-abk', 'toilet training anak ABK')}. Jangan memaksa anak duduk sampai menangis, dan jangan menghukum celana yang kotor.`),
        p(`Gerak tubuh ikut membantu. Jalan kaki di sekitar rumah, bersepeda, atau lompat tali termasuk contoh dari Kemenkes. Pijatan lembut di perut searah jarum jam bisa dicoba bila anak menyukainya. Berhenti bila ia menepis tangan Anda atau perutnya terasa nyeri.`),
      ]],
      ['bahaya', 'Tanda yang tidak boleh ditunggu', [
        p(`Sebagian besar sembelit anak tidak berbahaya, tetapi beberapa tanda perlu segera diperiksa. Bawa anak ke dokter secepatnya bila sembelit disertai salah satu hal berikut:`),
        ul([
          'darah pada tinja atau dari dubur,',
          'perut membuncit dan nyeri terus-menerus,',
          'muntah,',
          'berat badan turun atau pertumbuhan terhambat,',
          'demam,',
          'kaki lemah atau cara berjalan yang berubah,',
          'sembelit sejak lahir atau minggu-minggu pertama kehidupan.',
        ]),
        p(`Periksakan juga bila perawatan di rumah tidak membantu setelah dua minggu. Anak dengan Down syndrome perlu perhatian tambahan, karena sembelit bisa berkaitan dengan gangguan tiroid seperti dijelaskan di artikel ${a('hipotiroid-pada-anak-down-syndrome', 'hipotiroid pada anak Down syndrome')}.`),
        p(`Perubahan perilaku yang mendadak pantas dicurigai sebagai tanda sakit. Sebelum menyimpulkan anak sedang sulit diatur, tanyakan satu hal sederhana: kapan terakhir kali ia BAB dengan nyaman?`),
      ]],
      ['dua-minggu', 'Contoh rencana dua minggu pertama', [
        p(`Rencana ini ditujukan untuk sembelit ringan tanpa tanda bahaya, atau untuk mendampingi pengobatan dokter. Ubah sesuai kebutuhan anak.`),
        table('Contoh rencana dua minggu mengatasi sembelit', ['Hari', 'Yang dilakukan', 'Yang dicatat'], [
          ['1 sampai 3', 'Amati tanpa mengubah apa pun', 'Jam BAB, bentuk tinja, tanda menahan'],
          ['4 sampai 7', 'Tambah minum pada tiga waktu tetap, rapikan kamar mandi', 'Jumlah gelas dan reaksi anak'],
          ['8 sampai 10', 'Duduk singkat sesudah makan', 'Lama duduk dan suasana hatinya'],
          ['11 sampai 14', 'Tambah satu bahan berserat dalam porsi kecil', 'Diterima atau ditolak, perubahan tinja'],
        ]),
        p(`Bagikan rencananya kepada guru dan pengasuh. Anak yang menahan BAB selama di sekolah membutuhkan izin ke toilet kapan saja, dan mungkin toilet yang lebih tenang. Bila selama dua minggu BAB tetap terasa sakit atau makin jarang, hentikan percobaan sendiri dan temui dokter dengan catatan Anda.`),
        p(`Kemajuan mungkin terasa lambat. Ukur dari wajah anak saat masuk kamar mandi, bukan dari jumlah hari saja. Ketika ia tidak lagi takut, separuh pekerjaan sudah selesai.`),
      ]],
    ], faq),
    related: [
      { href: '/artikel/cara-melatih-toilet-training-anak-abk', title: 'Toilet Training Anak ABK', desc: 'Langkah melatih anak memakai toilet.' },
      { href: '/artikel/cara-mengatasi-picky-eater-anak-autis', title: 'Mengatasi Picky Eater Anak Autis', desc: 'Memperluas pilihan makanan perlahan.' },
      { href: '/artikel/prebiotik-dan-probiotik-untuk-gut-brain-axis-anak-autis', title: 'Prebiotik dan Probiotik untuk Anak Autis', desc: 'Apa yang sudah dan belum terbukti.' },
    ],
    tags: ['KonstipasiAnak', 'AnakAutis', 'KesehatanPencernaan'],
    sources: [
      { url: U.meta, label: 'Tinjauan sistematis dan meta-analisis gejala pencernaan pada anak autis, Frontiers in Pediatrics (2023)' },
      { url: U.mce, label: 'McElhanon dkk. (2014), Pediatrics: Gastrointestinal symptoms in autism spectrum disorder' },
      { url: U.kem, label: 'Kementerian Kesehatan, dr. Wahyu Damayanti, Sp.A(K): Konstipasi pada Anak' },
      { url: U.nid, label: 'NIDDK, National Institutes of Health: Constipation in Children' },
      { url: U.nhs, label: 'NHS: Constipation in children' },
      { url: U.nice, label: 'NICE CG99: Constipation in children and young people, rekomendasi' },
      { url: U.ant, label: 'ANTARA: penjelasan Prof. Hanifah Oswari, FKUI, tentang konstipasi pada anak' },
    ],
  });
}

async function isi(art) {
  const spec = JSON.parse(fs.readFileSync(path.join(__dirname, 'grafis', 'spec', `${art.slug}.json`), 'utf8'));
  const out = [];
  for (const b of art.body) {
    if (typeof b === 'string') { out.push(b); continue; }
    if (b.foto) {
      out.push(`<figure><img src="/Dokumentasi/artikel/${b.foto}.webp" alt="${b.alt}" width="${b.w}" height="${b.h}" loading="lazy"><figcaption>${b.caption}<span class="kredit">${DOK}</span></figcaption></figure>`);
      continue;
    }
    const g = spec.find((x) => x.id === b.id);
    const m = await sharp(path.join(ROOT, IMG, `${b.id}-g3.webp`)).metadata();
    out.push(figure({ file: `${b.id}-g3.webp`, w: m.width, h: m.height }, g.alt, b.caption));
  }
  return out.join('\n');
}

(async () => {
  for (const { body, ...art } of articles) {
    if (process.argv[2] && art.slug !== process.argv[2]) continue;
    const bodyHtml = await isi({ slug: art.slug, body });
    fs.writeFileSync(path.join(ROOT, 'artikel', `${art.slug}.html`), renderArticlePage({ ...art, authorName: 'Tim YUKA', sourcesCheckedNote: CEK, bodyHtml }));
    console.log(`Rendered artikel/${art.slug}.html`);
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
