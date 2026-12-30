'use strict';
/*
 * Generator artikel stok antrean 6 sampai 8 Januari 2027 (situs #12 Yuka).
 * Grafis isi dari scripts/grafis/ (spec/<slug>.json, dirender buat.js), hero ilustrasi bergaya situs,
 * satu foto Dokumentasi YUKA di artikel 6 Januari.
 *
 *   node scripts/grafis/adegan.js <slug> && node scripts/grafis/buat.js <slug>
 *   node scripts/generate-stok-20270106-08.js [slug]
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
const CEK = 'Sumber diperiksa 31 Desember 2026.';

/** Susun isi: judul bagian diambil dari daftar isi supaya keduanya selalu sama. */
const susun = (pembuka, bagian, faq) => {
  const sec = [...bagian.map(([id, t]) => [id, t]), ['faq', 'Pertanyaan yang sering diajukan']];
  return [...pembuka, toc(sec), ...bagian.flatMap(([id, t, isi]) => [h2(id, t), ...isi]), h2('faq', 'Pertanyaan yang sering diajukan'), faqBlock(faq)];
};

const articles = [];

// Keyword: "cara mengajar anak abk makan sendiri" (tab Riset Keyword Batch 5, baris 172)
{
  const U = {
    wye: 'https://www.wyevalley.nhs.uk/media/678899/wvt-feeding-skills-leaflet.pdf',
    bor: 'https://www.nhsborders.scot.nhs.uk/wp-content/uploads/media/1001863/RFA-Cutlery.pdf',
    wsh: 'https://www.wsh.nhs.uk/CMS-Documents/Services/paediatric-occupational-therapy-pre-school-resourc/k.-Mealtimes-and-Cutlery.pdf',
    c18: 'https://www.cdc.gov/act-early/milestones/18-months.html',
    c24: 'https://www.cdc.gov/act-early/milestones/2-years.html',
    c36: 'https://www.cdc.gov/act-early/milestones/3-years.html',
    c48: 'https://www.cdc.gov/act-early/milestones/4-years.html',
    aap: 'https://www.healthychildren.org/English/ages-stages/toddler/nutrition/Pages/Self-Feeding.aspx',
    sedak: 'https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/choking-hazards.html',
    asha: 'https://helpingyoucommunicate.org/article/feeding-and-swallowing-disorders-in-children',
  };
  const faq = [
    { q: 'Umur berapa anak mulai bisa makan sendiri?', a: 'Dalam daftar CDC, anak 18 bulan umumnya sudah makan dengan jari dan mencoba memakai sendok, anak 2 tahun makan dengan sendok, dan anak 3 tahun memakai garpu. Anak berkebutuhan khusus bisa mencapainya lebih lambat. Pakai usia itu untuk tahu kapan perlu berkonsultasi, bukan untuk memaksa.' },
    { q: 'Mana yang diajarkan lebih dulu, tangan atau sendok?', a: 'Mulai dari yang sudah hampir bisa dilakukan anak. Makan dengan jari lebih mudah karena tidak perlu menjaga keseimbangan makanan di atas sendok. Panduan West Suffolk NHS menyarankan tiga suapan pertama memakai sendok, lalu anak boleh kembali makan dengan jari atau disuapi.' },
    { q: 'Apa itu backward chaining saat belajar makan?', a: 'Backward chaining berarti mengajarkan langkah terakhir lebih dulu. Untuk makan, orang tua menyendok dan mengantar makanan, lalu anak menyelesaikan bagian akhirnya. Setelah lancar, bantuan pada langkah sebelumnya dikurangi. Anak merasakan keberhasilan di setiap percobaan.' },
    { q: 'Makanan apa yang cocok untuk latihan sendok pertama?', a: 'Pilih makanan yang menempel di sendok. Contoh dari panduan NHS adalah yoghurt, bubur, dan kentang tumbuk. Di rumah Indonesia, bubur nasi kental atau nasi tim yang lembut dapat dicoba, selama teksturnya memang aman untuk anak.' },
    { q: 'Bagaimana kalau anak melempar sendok atau mangkuknya?', a: 'Cari tahu dulu alasannya, misalnya sudah kenyang, bosan, atau alasnya licin. American Academy of Pediatrics menyarankan teguran singkat dan tegas, lalu alat makan dikembalikan ke tempatnya. Mangkuk berdaya isap dan sesi yang lebih pendek juga dapat membantu.' },
    { q: 'Bolehkah tetap menyuapi anak yang sedang belajar?', a: 'Boleh. Kebutuhan gizi tetap yang utama. Latih beberapa suapan di awal makan, saat anak masih berminat, lalu bantu sisanya. Kurangi bantuan sedikit demi sedikit. Berhenti sebelum anak frustrasi supaya ia mau mencoba lagi pada waktu makan berikutnya.' },
    { q: 'Kapan latihan makan sendiri harus dihentikan dan diperiksakan?', a: 'Hentikan bila anak sesak, tersedak, atau sering batuk saat makan. Suara yang terdengar basah sesudah minum, makanan yang terus disimpan di pipi, muntah berulang, dan berat badan yang tidak naik juga perlu diperiksakan ke dokter sebelum latihan diteruskan.' },
    { q: 'Siapa yang bisa membantu anak belajar makan sendiri?', a: 'Dokter anak menjadi pintu masuknya. Terapis okupasi membantu posisi duduk, genggaman, dan pilihan alat makan. Terapis wicara yang terlatih menangani gangguan makan dan menelan memeriksa keamanan mengunyah dan menelan. Ahli gizi membantu bila asupan anak kurang.' },
  ];
  articles.push({
    slug: 'cara-mengajar-anak-abk-makan-sendiri',
    titleTag: 'Cara Mengajar Anak ABK Makan Sendiri secara Bertahap | YUKA',
    metaDesc: 'Cara mengajar anak ABK makan sendiri: posisi duduk, lima tahap memakai sendok, alat makan yang membantu, dan tanda bahaya yang perlu diperiksa dokter.',
    keywords: 'cara mengajar anak abk makan sendiri, kapan anak abk bisa makan sendiri, melatih anak makan sendiri, belajar memakai sendok, kemandirian anak abk',
    ogTitle: 'Cara Mengajar Anak ABK Makan Sendiri: Dari Memegang Sendok sampai Mandiri',
    ogDesc: 'Panduan orang tua dan guru: menata posisi duduk, mengurangi bantuan satu per satu, memilih alat makan, dan mengenali tanda bahaya.',
    h1: 'Cara Mengajar Anak ABK Makan Sendiri: Dari Memegang Sendok sampai Mandiri',
    crumb: 'Mengajar Anak ABK Makan Sendiri', category: 'Parenting',
    datePublished: '2027-01-06T08:00:00+07:00', dateDisplay: '6 Januari 2027', readTime: '14 menit baca',
    about: ['Kemandirian makan', 'Anak berkebutuhan khusus', 'Terapi okupasi'],
    image: hero('cara-mengajar-anak-abk-makan-sendiri', 'Ilustrasi anak perempuan menyendok bubur sendiri di meja makan, ditemani ayahnya'),
    faq,
    body: susun([
      p(`<strong>Cara mengajar anak ABK makan sendiri</strong> dimulai dari posisi duduk yang stabil, lalu satu langkah kecil yang hampir bisa ia lakukan, dan bantuan yang dikurangi pelan-pelan. Beri latihan beberapa suapan saja di awal makan, pakai makanan yang menempel di sendok, dan terima bahwa meja akan berantakan. Bila anak sering batuk, tersedak, atau berat badannya tidak naik, periksakan dulu sebelum latihan diteruskan.`),
      p(`Makan sendiri terlihat sederhana karena orang dewasa melakukannya tanpa berpikir. Padahal ${ext(U.wye, 'tim terapi okupasi Wye Valley NHS Trust')} di Inggris menyebutnya keterampilan yang sulit dikuasai: anak harus menjaga badan tetap tegak, mengatur jari, dan mencocokkan gerak tangan dengan mata pada saat yang sama. Panduan ini merangkum saran terapis okupasi, CDC, dan dokter anak, kemudian menyesuaikannya dengan meja makan di rumah Indonesia.`),
    ], [
      ['kapan', 'Kapan anak ABK bisa mulai belajar makan sendiri', [
        p(`Usia memberi gambaran, bukan batas lulus. Daftar perkembangan CDC mencatat kemampuan yang sudah dikuasai sebagian besar anak pada usia tertentu. Tabel berikut memuat butir yang berkaitan dengan makan.`),
        table('Kemampuan makan menurut daftar perkembangan CDC', ['Usia', 'Yang umumnya sudah bisa', 'Sumber'], [
          ['18 bulan', 'Makan dengan jari, mencoba memakai sendok, minum dari gelas tanpa tutup walau kadang tumpah', ext(U.c18, 'CDC, 18 bulan')],
          ['2 tahun', 'Makan dengan sendok', ext(U.c24, 'CDC, 2 tahun')],
          ['3 tahun', 'Memakai garpu', ext(U.c36, 'CDC, 3 tahun')],
          ['4 tahun', 'Mengambil makanan atau menuang air sendiri dengan pengawasan orang dewasa', ext(U.c48, 'CDC, 4 tahun')],
        ]),
        p(`Anak dengan cerebral palsy, Down syndrome, autisme, atau disabilitas intelektual dapat menempuh urutan yang sama dengan waktu yang lebih panjang. Sebagian anak mungkin selalu memerlukan bantuan pada bagian tertentu, misalnya memotong lauk. Itu tetap kemajuan. Kemandirian tidak harus berarti melakukan semuanya sendirian.`),
        p(`Daripada menunggu umur, lihat tanda kesiapannya. Apakah anak bisa duduk cukup tegak, dengan atau tanpa penyangga? Apakah ia meraih makanan, memasukkan benda ke mulut, atau menarik sendok dari tangan Anda? Apakah ia menelan dengan aman saat disuapi? Bila jawabannya ya, latihan sendok bisa dicoba. Bila tangan masih sulit menggenggam, kuatkan dulu lewat permainan di artikel ${a('latihan-motorik-halus', 'latihan motorik halus')}.`),
      ]],
      ['posisi', 'Mulai dari posisi duduk, bukan dari sendok', [
        p(`Anak yang sibuk menjaga badannya agar tidak merosot tidak punya sisa tenaga untuk mengatur sendok. Karena itu panduan ${ext(U.bor, 'NHS Borders')} menempatkan posisi duduk di urutan pertama: pinggul menekuk sekitar 90 derajat, telapak kaki rata di lantai atau pijakan, punggung dan pantat tersangga, dan meja cukup tinggi sehingga siku bisa bertumpu dengan nyaman.`),
        grafis('makan-sendiri-posisi', 'Empat hal yang diperiksa sebelum sendok diberikan: kaki, siku, punggung, dan meja.'),
        p(`Kursi orang dewasa hampir selalu terlalu dalam untuk anak. Handuk yang digulung atau bantal tipis di belakang punggung bisa menolong, sedangkan bangku kecil atau kotak yang kokoh dapat menjadi pijakan kaki. Keluarga yang biasa makan lesehan bisa memakai meja pendek dan mendudukkan anak bersandar ke dinding. Periksa hasilnya dengan satu pertanyaan: apakah kedua tangan anak bebas bergerak tanpa ia harus berpegangan?`),
        p(`Anak yang memakai kursi khusus perlu duduk mapan di kursinya sebelum makan, dengan sabuk terpasang sesuai arahan terapis. Jangan menebak sendiri sudut kursi untuk anak dengan kontrol kepala yang lemah, karena posisi juga memengaruhi keamanan menelan. Mintalah terapis okupasi atau fisioterapis menunjukkannya langsung. Gambaran layanannya ada di artikel ${a('terapi-okupasi-untuk-anak-cerebral-palsy', 'terapi okupasi untuk anak cerebral palsy')}.`),
        p(`Suasana ikut menentukan. ${ext(U.wsh, 'West Suffolk NHS')} menyarankan ruang yang tenang dengan sedikit gangguan, termasuk mematikan televisi. Singkirkan mainan dan botol dari meja. Letakkan mangkuk, sendok, dan gelas di tempat yang sama setiap kali makan, sehingga anak hafal ke mana tangannya harus bergerak. Kebiasaan ini sangat berguna bagi anak dengan hambatan penglihatan.`),
      ]],
      ['lima-tahap', 'Lima tahap belajar memakai sendok', [
        p(`Cara yang dianjurkan terapis adalah memberi bantuan penuh dulu, kemudian menguranginya dari ujung gerakan. Istilahnya <em>backward chaining</em>: langkah terakhir diajarkan lebih dulu, sehingga setiap percobaan berakhir dengan makanan di mulut anak. Panduan Wye Valley membaginya menjadi lima tahap.`),
        grafis('makan-sendiri-lima-langkah', 'Urutan bantuan yang dikurangi, dari memegang sendok selagi disuapi sampai makan sendiri.'),
        ol([
          '<strong>Kenalkan sendoknya.</strong> Beri anak sendok atau gelas untuk dipegang selagi ia disuapi. Tujuannya hanya membiasakan tangan dengan benda itu.',
          '<strong>Anak mengambil makanan dari sendok.</strong> Anda membantu menyendok, mengangkat, dan memasukkan sendok ke mulut. Tugas anak menutup bibir dan mengambil makanannya.',
          '<strong>Anak memasukkan sendok ke mulut.</strong> Anda membantu sampai sendok dekat dengan bibir, lalu anak menyelesaikan sisanya.',
          '<strong>Anak mengangkat sendok dari mangkuk.</strong> Anda hanya membantu menyendok. Mengangkat, memasukkan, dan melahap sudah menjadi tugasnya.',
          '<strong>Anak melakukan semuanya.</strong> Bantuan tinggal pengingat singkat atau sentuhan ringan di siku.',
        ]),
        p(`Letak tangan Anda juga berubah mengikuti tahap. Pada awalnya tangan Anda menutup tangan anak. Berikutnya cukup memegang ujung gagang sendok, lalu berpindah ke pergelangan, kemudian siku. Panduan Wye Valley memberi satu trik kecil: bantu siku anak naik setinggi bahu setelah menyendok, supaya sendok tidak terbalik dalam perjalanan ke mulut.`),
        p(`Naik ke tahap berikutnya saat anak berhasil pada sebagian besar suapan selama beberapa hari, bukan setelah satu kali berhasil. Bila ia mundur karena sakit, lelah, atau pindah tempat, kembali satu tahap tanpa komentar. Kemunduran seperti itu lumrah.`),
      ]],
      ['peralatan', 'Alat makan dan makanan yang memudahkan', [
        p(`Peralatan khusus tidak harus mahal. Cari yang menyelesaikan masalah anak Anda: sendok terlepas, mangkuk bergeser, atau makanan jatuh sebelum sampai ke mulut.`),
        grafis('makan-sendiri-peralatan', 'Lima peralatan yang disebut dalam panduan terapi okupasi NHS dan gunanya bagi anak.'),
        ul([
          '<strong>Gagang tebal atau bertekstur.</strong> Lebih mudah digenggam anak dengan jari lemah. Gagang sendok biasa bisa dibungkus busa, asalkan terpasang erat dan bersih.',
          '<strong>Gagang pendek.</strong> Lebih mudah dikendalikan sehingga tumpahan berkurang.',
          '<strong>Mangkuk bertepi tinggi.</strong> Memberi dinding untuk menahan makanan saat disendok. Piring datar justru membuat nasi terdorong keluar.',
          '<strong>Alas antiselip.</strong> Menahan mangkuk di tempatnya. Mangkuk berdaya isap cocok untuk anak yang suka mengangkat atau melempar.',
          '<strong>Gelas kecil.</strong> Lebih pas di tangan dan tidak terlalu berat saat dimiringkan.',
        ]),
        p(`Untuk makanan, pilih yang menempel di sendok pada minggu pertama, misalnya yoghurt, bubur, atau kentang tumbuk. Bubur nasi kental, labu kukus yang dilumatkan, dan nasi tim lembut memakai prinsip yang sama. Kuah bening sebaiknya belakangan karena paling mudah tumpah. Untuk garpu, West Suffolk NHS menyarankan makanan lunak seperti pisang atau sayur yang dimasak sampai empuk; menusuk kadang lebih gampang daripada menyendok.`),
        p(`Tekstur harus tetap aman. ${ext(U.sedak, 'CDC')} menganjurkan anak duduk tegak saat makan, selalu diawasi, dan tidak terburu-buru. Makanan kecil yang bulat, lengket, atau keras perlu dihindari atau dipotong kecil dan dilumatkan, contohnya anggur utuh, kacang, permen keras, sosis, dan potongan wortel mentah. Bila dokter atau terapis sudah menentukan tekstur khusus untuk anak, ikuti petunjuk itu dan jangan mengubahnya demi latihan sendok.`),
      ]],
      ['kondisi', 'Menyesuaikan latihan dengan kebutuhan anak', [
        p(`Tujuannya sama, hambatannya berbeda. Amati dua atau tiga kali makan, lalu tulis di bagian mana anak berhenti. Dari situ penyesuaiannya lebih mudah dipilih.`),
        ul([
          `<strong>Anak dengan gerak yang kaku atau goyah.</strong> Utamakan penyangga badan, tumpuan siku, dan gagang besar. Beri waktu lebih lama dan sajikan porsi kecil supaya makanan tidak keburu dingin.`,
          `<strong>Anak dengan otot yang lemah.</strong> Tangan cepat lelah, jadi latih di awal makan. Kegiatan penguat badan dibahas di artikel ${a('terapi-fisik-untuk-anak-hipotonia', 'terapi fisik untuk anak hipotonia')}.`,
          `<strong>Anak autis.</strong> Penolakan bisa datang dari rasa sendok logam, bau, atau dua makanan yang bersentuhan. Coba sendok silikon dan piring bersekat. Untuk pilihan makanan yang sangat sempit, baca ${a('cara-mengatasi-picky-eater-anak-autis', 'cara mengatasi picky eater anak autis')}.`,
          `<strong>Anak dengan disabilitas intelektual.</strong> Pakai kalimat yang sama setiap kali, misalnya "sendok, angkat, makan". Tunjukkan dulu, kerjakan bersama, kemudian beri kesempatan mencoba.`,
          `<strong>Anak yang mudah beralih perhatian.</strong> Kurangi benda di meja dan tetapkan waktu makan yang pendek. Papan "sekarang dan sesudahnya" memberi gambaran kapan makan selesai.`,
        ]),
        p(`Anak yang tidak nyaman bila tangannya kotor bisa memegang lap basah sendiri. Izinkan ia mengelap, kemudian melanjutkan. Sebaliknya, anak yang senang meremas makanan sebenarnya sedang mengenal tekstur. Beri batas ringan tanpa memarahinya. Bila reaksi terhadap rasa, bau, atau sentuhan sangat kuat, artikel ${a('gangguan-pemrosesan-sensorik', 'gangguan pemrosesan sensorik')} dapat membantu Anda menyiapkan pertanyaan untuk terapis.`),
      ]],
      ['di-luar-meja', 'Latihan di luar jam makan', [
        p(`Meja makan bukan satu-satunya tempat berlatih, dan sering kali bukan yang terbaik karena anak sedang lapar. ${ext(U.bor, 'NHS Borders')} menyarankan latihan menyendok lewat bermain: memindahkan beras atau kacang kering dari satu mangkuk ke mangkuk lain, bermain pasir, atau menyendok air. Awasi terus karena butiran kecil mudah tertelan.`),
        { foto: 'cara-mengajar-anak-abk-makan-sendiri-foto-yuka-0106', w: 936, h: 624, alt: 'Tangan beberapa peserta membentuk adonan kecil di atas alas silikon biru di meja kayu', caption: 'Peserta kegiatan memasak YUKA membentuk adonan di atas alas. Memasak dan membuat adonan termasuk kegiatan yang disarankan terapis untuk melatih kerja kedua tangan.' },
        p(`Kegiatan dapur juga cocok. Memegang mangkuk dengan satu tangan sambil mengaduk dengan tangan lain adalah kerja sama dua tangan yang nanti dipakai saat menyendok atau memotong. Membuka tutup stoples, menggunting, dan memotong plastisin dengan pisau mainan melatih hal serupa. Ide kegiatannya tersedia di artikel ${a('belajar-memasak-untuk-anak-berkebutuhan-khusus', 'belajar memasak untuk anak berkebutuhan khusus')}.`),
        p(`Bermain pura-pura menyuapi boneka memberi kesempatan mengulang gerakan tanpa tekanan. Libatkan kakak atau adik supaya anak punya contoh. Lima menit yang menyenangkan setiap hari lebih mudah dijaga daripada satu sesi panjang di akhir pekan.`),
      ]],
      ['menjaga-semangat', 'Menjaga suasana makan tetap menyenangkan', [
        p(`Batasi target. Terapis West Suffolk menganjurkan tiga suapan pertama memakai sendok, setelah itu anak boleh makan dengan jari atau disuapi. Tambah jumlahnya ketika sudah terasa ringan. Cara ini menjaga asupan gizi dan membuat anak berhenti saat masih berhasil.`),
        p(`Puji usahanya dengan menyebut perilaku yang Anda lihat, misalnya "Kamu mengangkat sendoknya sendiri". Hindari membandingkan dengan saudara atau teman. ${ext(U.aap, 'American Academy of Pediatrics')} mengingatkan orang tua untuk tidak menekan anak menghabiskan jumlah tertentu, serta menawarkan makan pada jam yang teratur. Anak yang datang ke meja dengan rasa lapar yang wajar lebih mau mencoba.`),
        p(`Siapkan diri untuk kekacauan. Celemek berlengan, koran di lantai, dan lap basah di dekat Anda jauh lebih berguna daripada larangan "jangan tumpah". Pilih satu waktu makan yang longgar, misalnya sarapan hari Sabtu, sebagai waktu latihan utama. Saat harus berangkat pagi, bantu saja seperti biasa.`),
        p(`Sepakati caranya dengan semua pengasuh. Kemajuan mudah hilang bila ibu mengurangi bantuan sementara nenek kembali menyuapi penuh karena kasihan. Tulis tahap yang sedang dilatih di kertas kecil dekat meja. Bagikan juga kepada guru, sebab bekal di sekolah merupakan kesempatan latihan yang bagus. Keterampilan harian lain yang bisa dilatih dengan pola serupa ada di artikel ${a('apa-saja-contoh-life-skills-untuk-anak-abk', 'contoh life skills untuk anak ABK')}.`),
      ]],
      ['bahaya', 'Tanda yang harus diperiksakan dulu', [
        p(`Sebagian kesulitan makan bukan soal keterampilan. Anak bisa menolak sendok karena menelan terasa sakit atau makanan masuk ke saluran napas. Asosiasi terapis wicara Amerika Serikat, ${ext(U.asha, 'ASHA')}, menyebut gangguan ini dapat menyebabkan kurang gizi, dehidrasi, dan infeksi paru.`),
        grafis('makan-sendiri-tanda', 'Beberapa tanda gangguan makan dan menelan menurut ASHA. Satu anak tidak harus menunjukkan semuanya.'),
        p(`Bicarakan dengan dokter bila anak sering batuk atau tersedak saat makan, sulit bernapas ketika makan atau minum, suaranya terdengar basah sesudahnya, menyimpan makanan di pipi, banyak mengeluarkan liur, sering muntah, atau berat badannya tidak bertambah. Waktu makan yang selalu sangat lama juga patut disampaikan. ASHA mencantumkan cerebral palsy, autisme, kelahiran prematur, penyakit jantung, dan refluks di antara kemungkinan penyebabnya.`),
        p(`Datanglah dengan catatan pendek: apa yang dimakan, teksturnya, posisi duduk, lama makan, dan kapan batuk muncul. Video beberapa menit saat anak makan membantu dokter melihat kejadian yang belum tentu muncul di ruang periksa. Penjelasan tentang jenis gangguan dan tim yang menanganinya tersedia di artikel ${a('gangguan-makan-anak-abk', 'gangguan makan anak ABK')}.`),
        p(`Bila anak tersedak, tidak bisa bernapas, tidak bisa bersuara, atau bibirnya membiru, itu keadaan darurat. Segera cari pertolongan medis. Orang tua anak dengan kesulitan menelan sebaiknya mengikuti pelatihan pertolongan pertama sebelum kejadian semacam itu datang.`),
      ]],
      ['rencana', 'Contoh rencana empat minggu', [
        p(`Rencana ini hanya contoh untuk anak yang aman menelan dan sudah bisa duduk. Ubah lamanya sesuai anak Anda, dan minta terapis memeriksanya bila ada.`),
        table('Contoh rencana latihan makan sendiri', ['Minggu', 'Yang dilatih', 'Bantuan orang dewasa'], [
          ['1', 'Posisi duduk dan memegang sendok selagi disuapi', 'Bantuan penuh, mencari kursi dan pijakan yang pas'],
          ['2', 'Mengambil makanan dari sendok, tiga suapan pertama tiap makan', 'Tangan Anda menutup tangan anak sampai ke mulut'],
          ['3', 'Memasukkan sendok ke mulut', 'Tangan dilepas saat sendok dekat dengan bibir'],
          ['4', 'Mengangkat sendok dari mangkuk', 'Membantu menyendok saja'],
        ]),
        p(`Di akhir minggu, jawab tiga hal: tahap mana yang sudah lancar, kapan anak paling mau mencoba, dan apa yang membuatnya berhenti. Pertahankan yang berhasil. Bila sebulan berlalu tanpa perubahan sama sekali, atau setiap makan berakhir dengan tangis, itu alasan yang cukup untuk meminta penilaian ${a('terapi-okupasi', 'terapi okupasi')}. Meminta bantuan lebih awal bukan tanda gagal.`),
        p(`Pada akhirnya, ukuran keberhasilan bukan meja yang bersih. Ukurannya adalah anak yang mau duduk bersama keluarga, memilih apa yang ingin ia ambil, dan bangga ketika sendok pertama sampai ke mulutnya sendiri.`),
      ]],
    ], faq),
    related: [
      { href: '/artikel/gangguan-makan-anak-abk', title: 'Gangguan Makan Anak ABK', desc: 'Tanda, penyebab, dan siapa yang menangani.' },
      { href: '/artikel/self-dressing-anak-cerebral-palsy-tips', title: 'Berpakaian Sendiri untuk Anak CP', desc: 'Melatih kemandirian berpakaian selangkah demi selangkah.' },
      { href: '/artikel/cara-melatih-toilet-training-anak-abk', title: 'Toilet Training Anak ABK', desc: 'Keterampilan mandiri berikutnya di rumah.' },
    ],
    tags: ['KemandirianAnak', 'MakanSendiri', 'TerapiOkupasi'],
    sources: [
      { url: U.wye, label: 'Wye Valley NHS Trust, terapi okupasi: Feeding Skills, posisi duduk dan lima tahap memakai sendok' },
      { url: U.bor, label: 'NHS Borders, terapi okupasi anak: Using Cutlery' },
      { url: U.wsh, label: 'West Suffolk NHS Foundation Trust: Mealtimes and Cutlery' },
      { url: U.c18, label: 'CDC: Milestones by 18 Months' },
      { url: U.c24, label: 'CDC: Milestones by 2 Years' },
      { url: U.c36, label: 'CDC: Milestones by 3 Years' },
      { url: U.c48, label: 'CDC: Milestones by 4 Years' },
      { url: U.aap, label: 'American Academy of Pediatrics, HealthyChildren.org: Toddler Self-Feeding Milestones' },
      { url: U.sedak, label: 'CDC: Choking Hazards, makanan yang mudah membuat anak tersedak' },
      { url: U.asha, label: 'ASHA: Feeding and Swallowing Disorders in Children' },
    ],
  });
}

// Keyword: "epilepsi pada anak autis penanganan" (tab Riset Keyword Batch 5, baris 313)
{
  const U = {
    vis: 'https://pubmed.ncbi.nlm.nih.gov/23861807/',
    meta: 'https://pubmed.ncbi.nlm.nih.gov/34510916/',
    who: 'https://www.who.int/news-room/fact-sheets/detail/epilepsy',
    nhs: 'https://www.nhs.uk/conditions/epilepsy/',
    aid: 'https://www.nhs.uk/symptoms/what-to-do-if-someone-has-a-seizure-fit/',
    eeg: 'https://www.nhs.uk/tests-and-treatments/electroencephalogram/',
    cdc: 'https://www.cdc.gov/epilepsy/first-aid-for-seizures/index.html',
    idai: 'https://www.idai.or.id/artikel/klinik/keluhan-anak/kejang-demam-tidak-seseram-yang-dibayangkan',
    goe: 'https://corescholar.libraries.wright.edu/pediatrics/718/',
    kim: 'https://pubmed.ncbi.nlm.nih.gov/35746887/',
    bul: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6406948/',
    ea: 'https://www.epilepsy.org.uk/news/autism-and-epilepsy-new-study-findings-6-facts-and-real-life-experiences',
    foc: 'https://www.epilepsy.org.uk/info/first-aid',
    nice: 'https://www.nice.org.uk/guidance/ng217/informationforpublic',
  };
  const faq = [
    { q: 'Apakah semua anak autis berisiko epilepsi?', a: 'Risikonya lebih tinggi daripada anak lain, tetapi sebagian besar anak autis tidak mengalami epilepsi. Meta-analisis 66 studi memperkirakan sekitar 1 dari 10 orang autis juga punya epilepsi. Risikonya lebih besar pada usia remaja dan pada anak dengan disabilitas intelektual.' },
    { q: 'Apakah epilepsi menyebabkan autisme?', a: 'Keduanya sering muncul bersama, tetapi hal itu tidak membuktikan yang satu menyebabkan yang lain. Penyebab epilepsi beragam, dan menurut WHO sekitar separuh kasus di dunia belum diketahui penyebabnya. Dokter dapat menilai apakah ada penyebab yang mendasari pada anak Anda.' },
    { q: 'Bagaimana membedakan melamun dan kejang pada anak autis?', a: 'Panggil namanya dan catat jawabannya. Dalam satu penelitian terhadap 140 anak autis, anak dengan episode bukan epilepsi masih menanggapi panggilan, sedangkan anak dengan kejang tidak. Ini petunjuk awal saja. Kepastiannya memerlukan penilaian dokter dan sering kali rekaman EEG.' },
    { q: 'Apa yang harus dilakukan saat anak autis kejang?', a: 'Jauhkan benda berbahaya, alasi kepalanya, miringkan badannya, dan catat lamanya. Jangan menahan gerakannya dan jangan memasukkan apa pun ke mulut. Cari pertolongan darurat bila ini kejang pertama, berlangsung lebih dari 5 menit, berulang tanpa sadar, atau anak sulit bernapas.' },
    { q: 'Apakah kejang satu kali berarti epilepsi?', a: 'Belum tentu. WHO mendefinisikan epilepsi sebagai dua kali atau lebih kejang tanpa pemicu. NHS menambahkan diagnosis juga dapat diberikan bila pemeriksaan menunjukkan risiko kejang berikutnya. Kejang pertama tetap harus diperiksa dokter.' },
    { q: 'Apakah obat epilepsi juga mengobati autisme?', a: 'Tidak. Obat antikejang ditujukan untuk mencegah kejang. Dalam penelitian kecil di Bulgaria, 58 persen dari 26 anak autis dengan epilepsi bebas kejang setelah diobati, tetapi perilaku autistiknya tidak ikut membaik. Dukungan belajar, komunikasi, dan sensorik tetap diperlukan.' },
    { q: 'Bolehkah obat dihentikan kalau anak sudah lama tidak kejang?', a: 'Jangan menghentikan atau mengubah dosis sendiri. Setelah sekitar dua tahun tanpa kejang, dokter mungkin mempertimbangkan pengurangan dosis secara bertahap. Keputusannya bergantung pada jenis epilepsi, hasil EEG, dan keadaan anak.' },
    { q: 'Apakah anak autis dengan epilepsi boleh berenang dan berolahraga?', a: 'Bicarakan dengan dokter yang merawatnya. Aktivitas fisik tetap bermanfaat, tetapi kegiatan di air dan di ketinggian memerlukan pengamanan tambahan. Pelatih harus tahu kondisi anak dan cara menolongnya, dan anak tidak boleh berada di air tanpa pendamping.' },
  ];
  articles.push({
    slug: 'epilepsi-pada-anak-autis',
    titleTag: 'Epilepsi pada Anak Autis: Tanda dan Penanganannya | YUKA',
    metaDesc: 'Epilepsi pada anak autis: seberapa sering, beda kejang dan melamun, pertolongan pertama, pemeriksaan EEG, pengobatan, serta rencana aman di sekolah.',
    keywords: 'epilepsi pada anak autis, epilepsi pada anak autis penanganan, anak autis kejang, autisme dan epilepsi, pertolongan pertama kejang anak',
    ogTitle: 'Epilepsi pada Anak Autis: Tanda, Pertolongan Pertama, dan Penanganan',
    ogDesc: 'Mengenali kejang yang mirip melamun, menolong anak saat kejang, menyiapkan EEG, dan menyusun rencana bersama dokter dan sekolah.',
    h1: 'Epilepsi pada Anak Autis: Tanda, Pertolongan Pertama, dan Penanganan',
    crumb: 'Epilepsi pada Anak Autis', category: 'Kesehatan',
    datePublished: '2027-01-07T08:00:00+07:00', dateDisplay: '7 Januari 2027', readTime: '15 menit baca',
    about: ['Epilepsi', 'Autisme', 'Pertolongan pertama kejang'],
    image: hero('epilepsi-pada-anak-autis', 'Ilustrasi ibu dan anak laki-laki berbincang dengan dokter yang menunjukkan gambar gelombang otak di layar'),
    faq,
    body: susun([
      p(`<strong>Epilepsi pada anak autis</strong> lebih sering terjadi daripada pada anak lain. Penanganannya mencakup tiga hal: memastikan diagnosis lewat cerita kejadian dan pemeriksaan EEG, mencegah kejang berulang dengan obat yang dipilih dokter, dan menyiapkan orang di sekitar anak untuk memberi pertolongan pertama. Bila anak kejang untuk pertama kali, atau kejangnya lebih dari 5 menit, segera cari pertolongan darurat.`),
      p(`Yang membuatnya rumit, sebagian kejang tidak tampak seperti kejang. Anak hanya diam menatap satu titik, mengecap bibir, atau mendadak berhenti bermain. Pada anak autis, perilaku itu mudah dianggap bagian dari autismenya. Tulisan ini membantu Anda mengenali bedanya, mencatat hal yang tepat, dan tahu kapan harus bergerak cepat.`),
    ], [
      ['pengertian', 'Apa hubungan autisme dan epilepsi', [
        p(`${ext(U.who, 'WHO')} menjelaskan epilepsi sebagai penyakit otak yang berlangsung lama, ditandai kejang berulang akibat lepasan listrik yang berlebihan pada sekelompok sel otak. Satu kali kejang belum disebut epilepsi; ukurannya adalah dua kali atau lebih kejang tanpa pemicu. Epilepsi tidak menular dan bukan akibat perilaku buruk.`),
        p(`Autisme adalah cara otak berkembang yang memengaruhi komunikasi, interaksi, dan pengolahan indra. Penjelasan dasarnya tersedia di artikel ${a('autisme-adalah', 'autisme adalah')}. Keduanya kondisi yang berbeda, tetapi lebih sering muncul pada orang yang sama daripada yang diperkirakan bila hanya kebetulan. Sebagian anak memiliki kondisi genetik yang berkaitan dengan keduanya, misalnya ${a('sindrom-angelman', 'sindrom Angelman')} atau ${a('sindrom-rett', 'sindrom Rett')}.`),
        p(`Hubungannya berjalan dua arah. Laporan ${ext(U.ea, 'Epilepsy Action')} tentang penelitian Mayo Clinic menyebut autisme terdiagnosis pada 24,1 persen anak dengan epilepsi dalam penelitian itu, dibandingkan 3,1 persen pada anak tanpa epilepsi. Jadi, keluarga yang anaknya lebih dulu didiagnosis epilepsi juga berhak menanyakan pemeriksaan perkembangan.`),
      ]],
      ['seberapa-sering', 'Seberapa sering terjadi dan siapa yang lebih berisiko', [
        p(`Angkanya berbeda antar penelitian, bergantung pada usia dan tempat data dikumpulkan. ${ext(U.vis, 'Viscidi dan rekan')} memeriksa data 5.815 anak dan remaja autis di Amerika Serikat. Dari kelompok yang mewakili populasi, rata-rata 12,5 persen juga memiliki epilepsi, dan pada kelompok usia 13 tahun ke atas angkanya 26 persen.`),
        grafis('epilepsi-autis-seberapa-sering', 'Setiap gambar orang mewakili satu dari seratus anak atau remaja autis dalam penelitian Viscidi dan rekan.'),
        table('Angka epilepsi pada anak dan orang autis menurut penelitian', ['Temuan', 'Angka', 'Sumber'], [
          ['Anak dan remaja autis usia 2 sampai 17 tahun yang juga punya epilepsi', '12,5 persen', 'Viscidi dkk., 2013'],
          ['Anak dan remaja autis usia 13 tahun ke atas', '26 persen', 'Viscidi dkk., 2013'],
          ['Perkiraan gabungan pada orang autis semua usia', 'Sekitar 1 dari 10', 'Meta-analisis 66 studi, terbit 2022'],
          ['Epilepsi aktif pada penduduk umum', '4 sampai 10 dari 1.000 orang', 'WHO'],
        ]),
        p(`${ext(U.meta, 'Meta-analisis 66 studi')} menemukan epilepsi lebih banyak pada remaja dan orang dewasa autis, perempuan, serta mereka yang memiliki disabilitas intelektual. Dalam penelitian Viscidi, hanya usia dan kemampuan kognitif yang tetap berkaitan setelah faktor lain diperhitungkan. Riwayat kemunduran bicara, yang dibahas di artikel ${a('autisme-regresif', 'autisme regresif')}, tidak lagi berkaitan secara mandiri.`),
        p(`Kami tidak menemukan angka nasional Indonesia untuk epilepsi pada anak autis saat menyiapkan tulisan ini. Gunakan angka di atas sebagai alasan untuk waspada, bukan ramalan bagi anak Anda.`),
      ]],
      ['tanda', 'Tanda kejang yang mudah terlewat', [
        p(`Kebanyakan orang membayangkan kejang sebagai tubuh yang kaku lalu kelojotan. Itu kejang tonik klonik, salah satu bentuknya saja. ${ext(U.nhs, 'NHS')} mencatat beberapa bentuk lain, dan tiap anak bisa mengalami lebih dari satu.`),
        ul([
          '<strong>Kejang absans.</strong> Anak kehilangan kesadaran terhadap sekitarnya sebentar. Dari luar tampak seperti melamun.',
          '<strong>Kejang fokal.</strong> Muncul sensasi, gerakan, atau tingkah yang tidak biasa. Epilepsy Action memberi contoh menarik-narik baju, mengecap bibir, menelan berulang, atau berjalan tanpa tujuan.',
          '<strong>Kejang mioklonik.</strong> Otot menyentak sangat singkat.',
          '<strong>Kejang atonik dan tonik.</strong> Otot mendadak lemas atau mendadak kaku, sehingga anak bisa terjatuh.',
        ]),
        p(`Pada penelitian kecil di Bulgaria yang mencakup 26 anak autis dengan epilepsi, ${ext(U.bul, 'kejang fokal adalah jenis yang paling banyak ditemukan')}, dan epilepsi umumnya mulai sebelum usia 7 tahun. Kejang fokal inilah yang paling mudah disangka kebiasaan mengulang gerakan. Epilepsy Action mengingatkan bahwa orang autis bisa kesulitan menceritakan sensasi yang dirasakannya, sehingga kejang tertentu dikira masalah sensorik.`),
        p(`Perhatikan perubahan yang tidak sesuai kebiasaan anak: berhenti mendadak di tengah kegiatan yang ia sukai, wajah mendadak pucat, mengompol padahal sudah lama tidak, terbangun dengan lidah tergigit, atau sangat mengantuk sesudah kejadian singkat. Satu tanda saja belum membuktikan apa pun, tetapi layak dicatat dan disampaikan.`),
      ]],
      ['melamun', 'Kejang, melamun, atau stimming?', [
        p(`Menatap kosong adalah keluhan yang sering membawa anak autis ke dokter saraf. ${ext(U.goe, 'Goenka dan rekan')} meninjau 140 anak autis usia 3 sampai 14 tahun dengan keluhan itu. Hanya 16 persen yang terbukti kejang epilepsi. Sisanya bukan epilepsi. Jadi, melamun tidak otomatis kejang, dan sebaliknya tidak boleh dianggap sepele.`),
        grafis('epilepsi-autis-melamun', 'Tanggapan saat dipanggil adalah salah satu petunjuk yang membedakan kedua kelompok dalam penelitian Goenka dan rekan.'),
        table('Perbedaan yang ditemukan pada 140 anak autis dengan keluhan menatap kosong', ['Yang diamati', 'Kelompok kejang epilepsi', 'Kelompok bukan epilepsi'], [
          ['Menanggapi saat dipanggil', 'Tidak ada yang menanggapi', 'Semua menanggapi'],
          ['Rata-rata lama kejadian', '42 detik', '87 detik'],
          ['Rata-rata jumlah per minggu', '6 kali', '11,5 kali'],
          ['Makin sering dari waktu ke waktu', '100 persen', '40 persen'],
        ]),
        p(`Lama kejadian saja tidak cukup untuk menyimpulkan. ${ext(U.kim, 'Penelitian lain')} pada 121 anak dengan keluhan serupa menemukan tatapan kosong akibat kejang fokal biasanya berlangsung lebih dari 1 menit. Karena hasilnya bervariasi, jangan memakai satu ukuran sebagai alat diagnosis di rumah.`),
        p(`Bagaimana dengan ${a('stimming-anak-autis', 'stimming')}? Gerakan berulang seperti mengepakkan tangan umumnya muncul saat anak senang, cemas, atau bosan, dan ia masih bisa diajak beralih. Pada kejang, gerakannya tidak bisa dihentikan dengan ajakan. Bila Anda ragu, rekam. Keraguan orang tua adalah alasan yang sah untuk bertanya kepada dokter.`),
      ]],
      ['pertolongan', 'Pertolongan pertama saat anak kejang', [
        p(`Latih urutan ini sebelum dibutuhkan. Tempel di dapur, dan ajarkan kepada kakak, pengasuh, serta guru. Langkahnya diringkas dari ${ext(U.idai, 'Ikatan Dokter Anak Indonesia')}, ${ext(U.cdc, 'CDC')}, dan ${ext(U.aid, 'NHS')}.`),
        grafis('epilepsi-autis-pertolongan', 'Enam hal yang dilakukan orang di dekat anak saat kejang berlangsung.'),
        ol([
          'Tetap tenang dan temani anak. Jauhkan benda keras, tajam, dan panas. Pindahkan anak hanya bila ia berada di tempat berbahaya.',
          'Letakkan kain lembut di bawah kepala, longgarkan pakaian di leher, dan lepas kacamata.',
          'Miringkan badannya begitu memungkinkan, dengan mulut mengarah ke bawah, supaya liur atau muntah keluar.',
          'Lihat jam. Catat kapan mulai dan berakhir.',
          'Jangan menahan gerakannya. IDAI mengingatkan bahwa memaksa menghentikan gerakan dapat menyebabkan patah tulang.',
          'Jangan memasukkan sendok, jari, kopi, air, atau obat minum ke mulut. Beri makan dan minum hanya setelah anak sadar penuh.',
        ]),
        p(`<strong>Cari pertolongan darurat</strong> bila ini kejang pertamanya, kejang berlangsung lebih dari 5 menit, kejang susul-menyusul tanpa anak sempat sadar, anak sulit bernapas atau sulit dibangunkan, ia terluka, atau kejang terjadi di dalam air. Anak yang sudah punya rencana tertulis dari dokter mungkin memiliki batas waktu sendiri; ikuti rencana itu.`),
        p(`Bagi anak autis, saat sadar kembali bisa terasa menakutkan. Kecilkan suara dan lampu, batasi jumlah orang di sekelilingnya, dan pakai kalimat yang sudah ia kenal. Beri benda penenangnya. Jangan langsung menanyainya banyak hal. Bila ia memakai kartu gambar untuk berkomunikasi, siapkan kartu "sakit", "minum", dan "istirahat".`),
        p(`Kejang yang datang bersama demam pada anak usia 6 bulan sampai 5 tahun bisa berupa kejang demam, yang berbeda dari epilepsi. Meski begitu, IDAI tetap menganjurkan anak dibawa ke unit gawat darurat setelah kejang berhenti, karena tidak semua kejang disertai demam adalah kejang demam.`),
      ]],
      ['mencatat', 'Mencatat kejadian untuk dokter', [
        p(`Dokter jarang melihat kejangnya langsung. Cerita Anda sering menjadi petunjuk terpenting. NHS menyarankan mencatat apa yang terjadi sebelum, selama, dan sesudah kejadian.`),
        grafis('epilepsi-autis-catatan', 'Lima bahan yang memudahkan dokter memahami kejadian di rumah.'),
        ul([
          '<strong>Sebelum:</strong> anak sedang apa, apakah kurang tidur, demam, atau melewatkan obat, dan apakah suasana hatinya berubah.',
          '<strong>Selama:</strong> bagian tubuh yang bergerak, arah mata dan kepala, warna wajah dan bibir, tanggapan saat dipanggil, dan lamanya.',
          '<strong>Sesudah:</strong> bingung, mengantuk, mengompol, lidah tergigit, atau salah satu sisi tubuh lemah, serta berapa lama sampai kembali seperti biasa.',
        ]),
        p(`Bila aman, satu orang menolong dan satu orang merekam dengan ponsel. Rekam seluruh badan, bukan hanya wajah. Simpan videonya untuk dokter, jangan diunggah ke media sosial. Buat tabel sederhana di buku yang mudah dijangkau, dengan kolom tanggal, jam, lama, dan keterangan.`),
      ]],
      ['eeg', 'Pemeriksaan dan EEG pada anak autis', [
        p(`Dokter akan menggali riwayat kejadian, memeriksa anak, lalu menentukan pemeriksaan yang diperlukan. EEG merekam kegiatan listrik otak. Pemeriksaan lain, seperti MRI, tes darah, atau tes genetik, dilakukan bila ada alasannya.`),
        p(`Menurut ${ext(U.eeg, 'NHS')}, EEG tidak menimbulkan rasa sakit dan biasanya berlangsung sekitar satu jam. Lempeng kecil ditempelkan di kulit kepala dengan pasta lengket, lalu anak diminta berbaring atau duduk. Justru rasa lengket, sentuhan di kepala, dan ruang asing itulah yang berat bagi sebagian anak autis. Persiapan berikut dapat dibicarakan dengan rumah sakit:`),
        ul([
          `Tunjukkan foto ruang dan alatnya beberapa hari sebelumnya dalam bentuk ${a('social-story-untuk-anak-autis', 'cerita sosial bergambar')}.`,
          'Latih sentuhan di kepala lewat permainan, misalnya menempel stiker di rambut boneka lalu di rambut anak.',
          'Keramas sebelum pemeriksaan dan jangan memakai minyak atau gel rambut.',
          'Tanyakan jam yang paling sepi, bolehkah orang tua mendampingi, dan apakah anak boleh memegang mainan kesukaannya.',
          'Ceritakan cara anak berkomunikasi dan hal yang membuatnya panik.',
        ]),
        p(`Hasil EEG perlu dibaca bersama ceritanya. Gelombang yang tidak biasa bisa ditemukan pada anak autis yang tidak pernah kejang, dan sebaliknya rekaman singkat bisa tampak normal pada anak dengan epilepsi. Pada penelitian 121 anak tadi, EEG rutin menangkap semua kejang absans, tetapi hanya 51 persen kejang fokal. Dokter mungkin menyarankan rekaman lebih lama, saat tidur, atau disertai video.`),
      ]],
      ['pengobatan', 'Pilihan penanganan dan yang bisa diharapkan', [
        p(`Obat antikejang adalah penanganan utama. WHO memperkirakan sampai 70 persen penyandang epilepsi dapat bebas kejang bila didiagnosis dan diobati dengan tepat. Dalam penelitian kecil di Bulgaria, 58 persen dari 26 anak autis dengan epilepsi menjadi bebas kejang, dan 27 persen mengalami penurunan lebih dari separuh. Obat dipilih menurut jenis kejang, usia, jenis kelamin, dan kondisi lain, jadi obat anak tetangga belum tentu cocok.`),
        p(`Tanyakan efek samping yang perlu diperhatikan, termasuk perubahan tidur, nafsu makan, dan perilaku. Anak yang belum banyak bicara mungkin menunjukkan rasa tidak nyaman lewat tantrum atau menarik diri. Catat tanggal obat dimulai dan setiap perubahan dosis, sehingga perubahan perilaku dapat dibandingkan dengan jadwal obatnya.`),
        ul([
          '<strong>Jangan melewatkan dosis.</strong> Pasang pengingat, dan tanyakan kepada dokter apa yang harus dilakukan bila satu dosis terlupa atau dimuntahkan.',
          '<strong>Jangan berhenti mendadak.</strong> Pengurangan obat dilakukan bertahap atas arahan dokter, umumnya baru dipertimbangkan setelah sekitar dua tahun tanpa kejang.',
          '<strong>Sampaikan kesulitan menelan obat.</strong> Dokter atau apoteker dapat menjelaskan apakah ada bentuk lain yang sesuai.',
          '<strong>Tanyakan obat darurat.</strong> Sebagian anak dibekali obat untuk kejang yang berlangsung lama. Keluarga perlu dilatih cara memakainya.',
        ]),
        p(`Bila obat belum menolong, dokter dapat membahas operasi, alat perangsang saraf vagus, atau diet ketogenik. Diet ini terapi medis yang diawasi, bukan sekadar mengurangi nasi, sehingga jangan dicoba sendiri. ${ext(U.nice, 'Panduan NICE')} juga menyarankan keluarga mendapat penjelasan tentang risiko epilepsi, termasuk kematian mendadak yang jarang terjadi, serta cara menurunkannya. Pertanyaan ini berat, tetapi boleh diajukan.`),
        p(`Mengendalikan kejang tidak mengubah autismenya. Terapi wicara, okupasi, dan dukungan belajar tetap berjalan, dengan jadwal yang menyesuaikan kondisi anak.`),
      ]],
      ['rumah-sekolah', 'Rencana aman di rumah dan sekolah', [
        p(`Tidur yang cukup, obat yang teratur, dan buku catatan adalah fondasinya. NHS menyebut kelelahan dan stres di antara hal yang dapat memicu kejang pada sebagian orang. Bila tidur anak berantakan, mulailah dari kebiasaan di artikel ${a('cara-mengatur-waktu-tidur-anak-autis', 'cara mengatur waktu tidur anak autis')}.`),
        p(`Kejang di air sangat berbahaya. NHS menyarankan mandi pancuran atau gayung daripada berendam. Dampingi anak di kamar mandi, dan jangan tinggalkan ia di dekat kolam, bak, atau sungai walau sebentar. Di dapur, jauhkan ia dari kompor yang menyala. Biarkan pintu kamar mandi tidak terkunci.`),
        p(`Untuk sekolah, siapkan satu halaman berisi foto anak, seperti apa kejangnya, berapa lama biasanya, yang harus dilakukan, kapan ambulans atau orang tua dihubungi, serta cara menenangkannya. Jelaskan kepada wali kelas, guru olahraga, dan ${a('shadow-teacher-adalah', 'guru pendamping')}. Ganti lembar itu setiap kali pengobatan berubah.`),
        p(`Teman sekelas dapat diberi penjelasan sederhana dengan izin keluarga: otaknya kadang mengirim sinyal terlalu banyak, ini tidak menular, dan tugas mereka memanggil orang dewasa. Penjelasan yang tenang mencegah ejekan. Anak dengan epilepsi tetap berhak bermain, belajar, dan ikut kegiatan luar sekolah dengan pengamanan yang masuk akal.`),
      ]],
    ], faq),
    related: [
      { href: '/artikel/autisme-regresif', title: 'Autisme Regresif', desc: 'Saat kemampuan anak mundur dan perlu diperiksa.' },
      { href: '/artikel/stimming-anak-autis', title: 'Stimming pada Anak Autis', desc: 'Memahami gerakan berulang dan fungsinya.' },
      { href: '/artikel/perbedaan-adhd-dan-autis-pada-anak', title: 'Perbedaan ADHD dan Autis', desc: 'Ciri yang mirip dan cara membedakannya.' },
    ],
    tags: ['Autisme', 'Epilepsi', 'PertolonganPertama'],
    sources: [
      { url: U.idai, label: 'Ikatan Dokter Anak Indonesia: Kejang Demam, Tidak Seseram yang Dibayangkan (pertolongan saat anak kejang)' },
      { url: U.who, label: 'WHO: Epilepsy, lembar fakta' },
      { url: U.vis, label: 'Viscidi dkk. (2013), PLoS One: Clinical characteristics of children with autism spectrum disorder and co-occurring epilepsy' },
      { url: U.meta, label: 'Prevalence of epilepsy in autism spectrum disorders: systematic review and meta-analysis, jurnal Autism (2022)' },
      { url: U.goe, label: 'Goenka dkk. (2022), Autism: Staring Spells in Children With Autism Spectrum Disorder' },
      { url: U.kim, label: 'Staring Spells: How to Distinguish Epileptic Seizures from Nonepileptic Staring, Journal of Child Neurology (2022)' },
      { url: U.bul, label: 'Epilepsy in Children with Autistic Spectrum Disorder (2019), penelitian di Bulgaria' },
      { url: U.nhs, label: 'NHS: Epilepsy, gejala, jenis kejang, dan pengobatan' },
      { url: U.aid, label: 'NHS: What to do if someone has a seizure' },
      { url: U.cdc, label: 'CDC: First Aid for Seizures' },
      { url: U.eeg, label: 'NHS: EEG (electroencephalogram)' },
      { url: U.nice, label: 'NICE NG217: Epilepsy, the care you should expect' },
      { url: U.ea, label: 'Epilepsy Action: Autism and epilepsy, new study findings' },
      { url: U.foc, label: 'Epilepsy Action: First aid for seizures, termasuk kejang fokal' },
    ],
  });
}

// Keyword: "olahraga untuk anak berkebutuhan khusus pilihan" (tab Riset Keyword Batch 5, baris 384)
{
  const U = {
    who: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7719906/',
    whod: 'https://pubmed.ncbi.nlm.nih.gov/33395628/',
    uk: 'https://www.gov.uk/government/news/new-guidelines-to-support-disabled-children-to-be-more-active',
    aap: 'https://www.healthychildren.org/English/healthy-living/fitness/Pages/Physical-Activity-for-Children-with-Disabilities-AAP-Policy-Explained.aspx',
    aai: 'https://www.healthychildren.org/English/health-issues/conditions/developmental-disabilities/Pages/Atlantoaxial-Instability-in-Children-with-Down-Syndrome.aspx',
    m25: 'https://pubmed.ncbi.nlm.nih.gov/41379344/',
    m24: 'https://pubmed.ncbi.nlm.nih.gov/39614353/',
    so: 'https://www.specialolympics.org/about/faq',
    ya: 'https://www.specialolympics.org/what-we-do/inclusive-health/young-athletes',
    ant: 'https://gorontalo.antaranews.com/berita/269962/sebanyak-92-atlet-ikuti-cabang-olahraga-boccia-pada-peparnas-2024',
    nhs: 'https://www.nhs.uk/conditions/epilepsy/',
  };
  const faq = [
    { q: 'Olahraga apa yang paling cocok untuk anak berkebutuhan khusus?', a: 'Tidak ada satu olahraga yang cocok untuk semua anak. Yang terbaik adalah yang disukai anak, aman bagi kondisinya, dan bisa dilakukan rutin. American Academy of Pediatrics menyebut berenang, bola basket, tenis, sepak bola, dan berkuda di antara contohnya, dan hampir semua olahraga dapat disesuaikan.' },
    { q: 'Berapa lama anak berkebutuhan khusus perlu berolahraga?', a: 'WHO menganjurkan rata-rata 60 menit sehari untuk anak usia 5 sampai 17 tahun, termasuk penyandang disabilitas, sejauh kemampuannya. Panduan Inggris Raya untuk anak disabilitas memakai 120 sampai 180 menit seminggu. Mulailah dari yang sanggup dilakukan, lalu naik perlahan.' },
    { q: 'Apakah olahraga aman untuk anak disabilitas?', a: 'Umumnya aman bila disesuaikan. Panduan WHO menyatakan tidak ada risiko besar dari aktivitas fisik yang sesuai dengan tingkat aktivitas, kesehatan, dan fungsi tubuh seseorang, dan manfaatnya umumnya lebih besar daripada risikonya. Anak dengan masalah jantung, leher, atau kejang perlu saran dokter dulu.' },
    { q: 'Olahraga apa yang baik untuk anak autis?', a: 'Pilih menurut minat dan kenyamanan indranya. Tinjauan 38 penelitian menemukan permainan olahraga, olahraga bola berkelompok, dan olahraga di luar ruang berkaitan dengan perbaikan kemampuan bersosialisasi. Anak yang belum nyaman dengan keramaian dapat mulai dari berenang, bersepeda, atau berjalan bersama satu orang.' },
    { q: 'Bolehkah anak Down syndrome bermain trampolin atau senam lantai?', a: 'Tanyakan dokter dulu. Anak Down syndrome sedikit lebih berisiko mengalami ketidakstabilan tulang leher bagian atas. Perubahan cara berjalan, nyeri atau kaku leher, kelemahan baru, dan perubahan kontrol buang air perlu segera diperiksakan, dan olahraga dihentikan sampai ada penjelasan dokter.' },
    { q: 'Apa itu boccia dan siapa yang bisa memainkannya?', a: 'Boccia adalah olahraga melempar atau menggulirkan bola yang dapat dimainkan dari kursi roda. Cabang ini dipertandingkan di Peparnas, dengan kelas untuk atlet cerebral palsy. Atlet yang tidak bisa memegang bola memakai papan luncur dengan bantuan pendamping.' },
    { q: 'Mulai usia berapa anak bisa ikut Special Olympics?', a: 'Special Olympics mensyaratkan usia minimal 8 tahun dan disabilitas intelektual atau hambatan kognitif yang sudah diidentifikasi. Untuk usia 2 sampai 7 tahun tersedia program bermain Young Athletes, yang terbuka bagi anak dengan maupun tanpa disabilitas intelektual.' },
    { q: 'Apa yang harus dilakukan kalau anak menolak berolahraga?', a: 'Kecilkan targetnya. Coba lima menit, satu teman, atau tempat yang sudah ia kenal. Cari tahu apa yang mengganggu, misalnya peluit, seragam, atau takut kalah. Menari di rumah, berjalan ke warung, dan berkebun juga termasuk gerak tubuh yang dihitung.' },
  ];
  articles.push({
    slug: 'olahraga-untuk-anak-berkebutuhan-khusus',
    titleTag: 'Olahraga untuk Anak Berkebutuhan Khusus: Pilihannya | YUKA',
    metaDesc: 'Pilihan olahraga untuk anak berkebutuhan khusus menurut kondisi, takaran dari WHO, cara menyesuaikan permainan, dan tanda kapan anak harus berhenti.',
    keywords: 'olahraga untuk anak berkebutuhan khusus, olahraga untuk anak berkebutuhan khusus pilihan, olahraga anak autis, olahraga anak down syndrome, olahraga adaptif',
    ogTitle: 'Olahraga untuk Anak Berkebutuhan Khusus: Pilihan, Takaran, dan Cara Aman Memulai',
    ogDesc: 'Panduan orang tua dan guru olahraga: memilih kegiatan, mengubah aturan permainan, dan menjaga keselamatan anak.',
    h1: 'Olahraga untuk Anak Berkebutuhan Khusus: Pilihan, Takaran, dan Cara Aman Memulai',
    crumb: 'Olahraga untuk Anak Berkebutuhan Khusus', category: 'Kesehatan',
    datePublished: '2027-01-08T08:00:00+07:00', dateDisplay: '8 Januari 2027', readTime: '14 menit baca',
    about: ['Olahraga adaptif', 'Anak berkebutuhan khusus', 'Aktivitas fisik'],
    image: hero('olahraga-untuk-anak-berkebutuhan-khusus', 'Ilustrasi tiga anak bermain bola di lapangan, salah satunya memakai kursi roda, ditemani pelatih'),
    faq,
    body: susun([
      p(`<strong>Olahraga untuk anak berkebutuhan khusus</strong> yang paling baik adalah yang ia sukai, sesuai dengan kondisi tubuhnya, dan bisa dilakukan rutin. Pilihannya luas: berjalan kaki, berenang, bersepeda, menari, yoga, bola basket kursi roda, sampai boccia yang dimainkan sambil duduk. Mulailah dari durasi pendek, ubah aturan permainannya bila perlu, dan minta saran dokter lebih dulu bila anak punya riwayat jantung, kejang, atau masalah leher.`),
      p(`Banyak anak dengan disabilitas justru paling jarang diajak bergerak. ${ext(U.aap, 'American Academy of Pediatrics')} mencatat beberapa penghalangnya: orang dewasa takut anak cedera, fasilitas yang mudah diakses sedikit, pelatih yang paham jarang ada, dan ejekan teman. Tulisan ini membantu Anda melewati penghalang tersebut, baik sebagai orang tua, guru olahraga, maupun pendamping.`),
    ], [
      ['manfaat', 'Mengapa olahraga penting dan apa kata penelitian', [
        p(`Manfaatnya lebih luas daripada badan yang bugar. AAP menyebut otot dan paru yang lebih kuat, tidur dan perilaku yang membaik, kesempatan berteman, serta rasa percaya diri. Panduan ${ext(U.uk, 'pemerintah Inggris Raya')} menegaskan aktivitas fisik dapat sama bermanfaatnya bagi anak dengan dan tanpa disabilitas.`),
        p(`Untuk anak autis, penelitiannya cukup banyak. ${ext(U.m25, 'Meta-analisis 33 uji acak')} dengan 1.083 peserta menemukan perbaikan pada kemampuan gerak, sosial, dan fungsi eksekutif. ${ext(U.m24, 'Tinjauan lain terhadap 38 penelitian')} menilai permainan olahraga, olahraga bola berkelompok, dan olahraga di luar ruang termasuk yang paling membantu kemampuan bersosialisasi.`),
        p(`Bacalah angka itu dengan wajar. Hasil rata-rata tidak menjamin perubahan pada setiap anak, dan olahraga tidak menggantikan terapi. Perbedaan perannya sederhana: ${a('terapi-fisik-untuk-abk', 'terapi fisik')} mengejar tujuan gerak tertentu di bawah arahan fisioterapis, sedangkan olahraga memberi tempat memakai kemampuan itu sambil bersenang-senang.`),
      ]],
      ['takaran', 'Berapa lama dan seberapa sering', [
        p(`${ext(U.who, 'Panduan WHO')} untuk usia 5 sampai 17 tahun, termasuk yang hidup dengan disabilitas, menganjurkan rata-rata 60 menit sehari aktivitas sedang sampai berat, ditambah kegiatan yang menguatkan otot dan tulang sedikitnya 3 hari seminggu. WHO juga menekankan bahwa sedikit gerak lebih baik daripada tidak sama sekali, dan anak dengan disabilitas mengejarnya sejauh kemampuannya.`),
        grafis('olahraga-abk-takaran', 'Takaran menurut panduan Inggris Raya untuk anak dan remaja disabilitas. Waktunya dapat dibagi menjadi sesi pendek.'),
        table('Dua panduan aktivitas fisik yang bisa dipakai sebagai acuan', ['Panduan', 'Gerak yang membuat napas lebih cepat', 'Kekuatan dan keseimbangan'], [
          ['WHO 2020, usia 5 sampai 17 tahun termasuk disabilitas', 'Rata-rata 60 menit sehari', 'Sedikitnya 3 hari seminggu'],
          ['Inggris Raya 2022, khusus anak dan remaja disabilitas', '120 sampai 180 menit seminggu, misalnya 20 menit sehari atau 40 menit 3 kali seminggu', '3 kali seminggu'],
        ]),
        p(`Kedua angka itu tidak bertentangan. Panduan Inggris disusun dari penelitian pada anak disabilitas dan menjadi titik awal yang lebih mudah dicapai. Bila anak Anda sekarang hampir tidak pernah bergerak, target minggu pertama boleh hanya 5 menit berjalan sesudah asar. Panduan itu juga menyarankan naik perlahan supaya tidak cedera, dan memecah olahraga menjadi potongan kecil sepanjang hari.`),
        p(`Cara termudah menilai beratnya: pada aktivitas sedang, anak bernapas lebih cepat tetapi masih bisa berbicara. Untuk anak yang belum bicara, lihat warna wajah, keringat, dan apakah ia masih mau melanjutkan.`),
      ]],
      ['pilihan', 'Pilihan olahraga yang bisa dicoba', [
        p(`Tanya anaknya lebih dulu. AAP menyarankan orang tua mencari tahu kegiatan yang diminati anak, kemudian mengarahkannya ke pilihan yang membuatnya senang dan berhasil. Bagi anak yang belum bisa menjawab, tunjukkan dua gambar atau ajak menonton, lalu perhatikan mana yang membuatnya mendekat.`),
        grafis('olahraga-abk-pilihan', 'Enam contoh kegiatan. Semuanya dapat disesuaikan dengan alat, aturan, atau pendamping.'),
        ul([
          `<strong>Berjalan kaki dan bersepeda.</strong> Murah dan mudah dijadikan kebiasaan. Sepeda roda tiga menolong anak yang keseimbangannya belum mantap. Pakai helm, dan pilih jalan yang sepi.`,
          `<strong>Berenang dan bermain air.</strong> Banyak anak menyukai rasa ringan di air. Dampingi satu lawan satu. Bila tujuannya terapi, baca ${a('hidroterapi-anak-cerebral-palsy', 'hidroterapi untuk anak cerebral palsy')}.`,
          `<strong>Menari dan senam irama.</strong> Bisa dilakukan di ruang keluarga, berdiri maupun duduk. Cocok untuk anak yang suka musik.`,
          `<strong>Yoga.</strong> Panduan Inggris memasukkannya sebagai contoh latihan kekuatan dan keseimbangan. Gerakannya pelan dan mudah dicontohkan dengan gambar.`,
          `<strong>Bola basket dan sepak bola yang diubah aturannya.</strong> Melatih kerja sama. Mulai dari dua lawan dua sebelum masuk ke tim besar.`,
          `<strong>Boccia.</strong> Pemain melempar atau menggulirkan bola, termasuk dari kursi roda. Cabang ini dipertandingkan di Peparnas.`,
        ]),
        p(`Jangan lupakan gerak sehari-hari: menyapu halaman, menyiram tanaman, naik tangga, atau membawa belanjaan ringan. Anak kecil lebih cocok dengan permainan daripada latihan. Idenya ada di artikel ${a('permainan-motorik-kasar', 'permainan motorik kasar')}.`),
      ]],
      ['kondisi', 'Menyesuaikan pilihan dengan kondisi anak', [
        p(`Diagnosis tidak menentukan olahraga seseorang, tetapi membantu kita menyiapkan pengamanan. Tabel berikut titik awal untuk berdiskusi dengan dokter, terapis, dan pelatih.`),
        table('Hal yang perlu disiapkan menurut kondisi anak', ['Kondisi', 'Penyesuaian yang bisa dicoba', 'Yang perlu ditanyakan ke dokter'], [
          ['Autisme', 'Jadwal bergambar, tempat yang tidak bising, satu pelatih yang sama', 'Riwayat kejang dan cara menenangkan'],
          ['Down syndrome', 'Contoh gerakan, kelompok kecil, waktu istirahat', 'Keadaan jantung dan leher'],
          ['Cerebral palsy', 'Olahraga duduk, sepeda roda tiga, pelampung yang sesuai', 'Pemakaian ortosis dan batas gerak sendi'],
          ['ADHD', 'Giliran yang cepat, instruksi satu per satu, sedikit waktu menunggu', 'Waktu minum obat dan nafsu makan'],
          ['Hambatan penglihatan', 'Bola berbunyi, garis timbul, teman pemandu', 'Kondisi mata yang rawan benturan'],
          ['Hambatan pendengaran', 'Bendera atau lampu sebagai pengganti peluit', 'Pelepasan alat dengar saat di air'],
        ]),
        p(`Dua keadaan memerlukan perhatian lebih. Pertama, anak Down syndrome. ${ext(U.aai, 'AAP')} menjelaskan mereka sedikit lebih berisiko mengalami tekanan pada saraf tulang belakang di leher karena otot dan ligamen yang longgar. Tidak ada pemeriksaan yang dapat memastikan siapa yang akan mengalaminya, jadi pengamatan orang tua sangat penting. Sebagian anak juga memiliki ${a('masalah-jantung-bawaan-anak-down-syndrome', 'kelainan jantung bawaan')} yang perlu dinilai sebelum olahraga berat.`),
        p(`Kedua, anak dengan epilepsi. Mereka tetap bisa aktif, tetapi ${ext(U.nhs, 'NHS')} mengingatkan untuk memikirkan keselamatan saat berenang dan berolahraga. Pelatih harus tahu bentuk kejangnya dan cara menolongnya. Penjelasan lengkap ada di artikel ${a('epilepsi-pada-anak-autis', 'epilepsi pada anak autis')}.`),
      ]],
      ['ubah-aturan', 'Ubah permainannya, bukan anaknya', [
        p(`Olahraga adaptif berarti alat, aturan, tempat, atau cara memberi aba-aba yang diubah supaya anak dapat ikut sungguh-sungguh, bukan sekadar menjadi penjaga skor. Perubahannya sering kali kecil dan gratis.`),
        grafis('olahraga-abk-ubah-aturan', 'Empat perubahan sederhana yang membuat lebih banyak anak bisa ikut bermain.'),
        ul([
          '<strong>Alat.</strong> Bola lebih besar, lebih ringan, atau berwarna mencolok. Raket bergagang pendek. Ring basket lebih rendah.',
          '<strong>Tempat.</strong> Lapangan lebih kecil, permukaan rata, batas yang jelas dengan kerucut, dan sudut tenang untuk beristirahat.',
          '<strong>Aturan.</strong> Bola boleh memantul dua kali, tidak ada batas waktu melempar, atau setiap anak menyentuh bola sebelum mencetak angka.',
          '<strong>Aba-aba.</strong> Satu perintah pendek, contoh gerakan, dan gambar. Anak yang terganggu peluit bisa diberi isyarat tangan.',
          '<strong>Orang.</strong> Teman sebaya sebagai pasangan, dengan tugas yang bergantian agar tidak ada yang selalu menjadi penolong.',
        ]),
        p(`Boccia memberi contoh yang bagus. ${ext(U.ant, 'Pada Peparnas 2024 di Solo')}, kelas BC1 dan BC2 diikuti atlet cerebral palsy. Atlet kelas BC3 yang tidak mampu memegang bola memakai papan luncur dan dibantu operator, sementara keputusan arah bola tetap di tangan atletnya. Aturannya menyesuaikan orangnya, dan pertandingannya tetap sungguhan. Prinsip serupa di kelas dibahas pada artikel ${a('universal-design-for-learning-udl-abk', 'universal design for learning')}.`),
      ]],
      ['aman', 'Memulai dengan aman dan tahu kapan berhenti', [
        p(`${ext(U.whod, 'Panduan WHO untuk penyandang disabilitas')} menyimpulkan tidak ada risiko besar dari aktivitas fisik yang sesuai dengan tingkat aktivitas, kesehatan, dan fungsi tubuh seseorang. Kata kuncinya adalah "sesuai". AAP menyarankan orang tua berbicara dengan dokter anak sebelum mendaftarkan anak ke klub, untuk membahas kegiatan yang cocok dan alat yang mungkin diperlukan.`),
        ol([
          'Tanyakan ke dokter gerakan apa yang harus dihindari, dan mintalah catatannya untuk pelatih.',
          'Mulai dari pemanasan pendek dan intensitas ringan. Tambah waktu dulu, baru beratnya.',
          'Periksa sepatu, ortosis, dan kulit sesudah latihan. Kemerahan yang tidak hilang perlu ditindaklanjuti.',
          'Bawa air minum dan pilih jam yang teduh. Anak tertentu tidak menyadari dirinya haus atau kepanasan.',
          'Pastikan ada satu orang dewasa yang bertanggung jawab penuh saat kegiatan di dekat air.',
        ]),
        grafis('olahraga-abk-berhenti', 'Empat keadaan yang membuat latihan harus dihentikan. Rasa sakit bukan bagian dari latihan yang baik.'),
        p(`Hentikan latihan bila anak pusing, sesak, nyeri dada, atau pucat. Pada anak Down syndrome, perubahan cara berjalan, nyeri atau kaku leher, kepala yang terus miring, kelemahan baru, atau perubahan kontrol buang air harus segera disampaikan ke dokter. Anak yang belum bisa mengeluh mungkin menunjukkannya dengan duduk tiba-tiba, menangis, atau memegang bagian tubuh tertentu.`),
        p(`Kewalahan juga alasan yang sah untuk berhenti. Suara gema di gedung olahraga, lampu terang, dan banyak orang dapat menguras anak dengan kepekaan indra. Ajak ia ke tempat tenang, tanpa hukuman dan tanpa bujukan panjang. Besok bisa dicoba lagi dengan waktu yang lebih pendek.`),
      ]],
      ['di-sekolah', 'Olahraga di sekolah dan komunitas', [
        p(`Pelajaran olahraga adalah kesempatan yang paling mudah dijangkau, tetapi anak berkebutuhan khusus kerap diminta duduk menonton. Bicarakan dengan guru sejak awal semester. AAP menyebut target aktivitas fisik dapat dimasukkan ke rencana belajar anak. Di Indonesia, wadahnya bisa ${a('program-pembelajaran-individual', 'program pembelajaran individual')}. Tulis tujuan yang terukur, misalnya "ikut permainan bola selama 10 menit dengan satu teman pendamping".`),
        p(`Untuk anak dengan disabilitas intelektual, ada jalur olahraga yang terstruktur. ${ext(U.so, 'Special Olympics')} menerima atlet mulai usia 8 tahun, sedangkan ${ext(U.ya, 'program Young Athletes')} mengajak anak usia 2 sampai 7 tahun belajar berlari, menendang, dan melempar lewat permainan. Cara bergabung di Indonesia kami tulis di artikel ${a('special-olympics-indonesia', 'Special Olympics Indonesia')}.`),
        p(`Saat mengunjungi klub, tanyakan tiga hal: apakah pelatih pernah mendampingi anak dengan kebutuhan serupa, berapa jumlah anak per pelatih, dan apakah orang tua boleh melihat latihan. Minta sesi percobaan. Pelatih yang baik tidak harus tahu semua jawabannya, tetapi ia mau bertanya dan mau mengubah caranya.`),
        p(`Ejekan perlu ditangani sejak kejadian pertama. Sepakati dengan guru bahwa aturan main yang disesuaikan berlaku untuk semua anak, bukan "keringanan" bagi satu anak. Langkah lain ada di artikel ${a('anak-abk-dan-bullying-cara-mencegah', 'mencegah bullying pada anak ABK')}.`),
      ]],
      ['rencana', 'Contoh rencana satu minggu pertama', [
        p(`Rencana ini untuk anak yang jarang bergerak dan sudah mendapat persetujuan dokter. Ganti kegiatannya dengan yang ia sukai.`),
        table('Contoh pekan pertama yang ringan', ['Hari', 'Kegiatan', 'Lama'], [
          ['Senin', 'Berjalan ke warung atau taman bersama keluarga', '10 menit'],
          ['Rabu', 'Menari mengikuti dua lagu, lalu latihan berdiri satu kaki sambil berpegangan', '10 menit'],
          ['Jumat', 'Menggulirkan atau melempar bola ke sasaran', '10 menit'],
          ['Minggu', 'Bersepeda atau bermain air dengan pendamping', '15 menit'],
        ]),
        p(`Tempel jadwalnya dalam bentuk gambar, dan beri tanda setiap kali selesai. Catat wajah anak sebelum dan sesudahnya, bukan jumlah kalorinya. Bila ia bertanya "kapan lagi", Anda sudah menemukan kegiatan yang tepat. Bila ia menolak dua kali berturut-turut, ubah kegiatannya, waktunya, atau temannya sebelum menyimpulkan ia tidak suka bergerak.`),
        p(`Setelah tiga atau empat minggu, tambah lima menit atau satu hari. Tidak perlu mengejar 60 menit dalam sebulan. Anak yang menikmati sepuluh menit hari ini punya peluang lebih besar untuk tetap aktif bertahun-tahun daripada anak yang dipaksa satu jam lalu menyerah.`),
      ]],
    ], faq),
    related: [
      { href: '/artikel/special-olympics-indonesia', title: 'Special Olympics Indonesia', desc: 'Program dan cara anak bergabung.' },
      { href: '/artikel/terapi-fisik-untuk-abk', title: 'Terapi Fisik untuk ABK', desc: 'Kapan anak membutuhkan fisioterapi.' },
      { href: '/artikel/permainan-motorik-kasar', title: 'Permainan Motorik Kasar', desc: 'Ide bergerak sambil bermain di rumah.' },
    ],
    tags: ['OlahragaAdaptif', 'AktivitasFisik', 'AnakBerkebutuhanKhusus'],
    sources: [
      { url: U.who, label: 'Bull dkk. (2020), British Journal of Sports Medicine: WHO 2020 guidelines on physical activity and sedentary behaviour' },
      { url: U.whod, label: 'Carty dkk. (2021): The First Global Physical Activity Guidelines for People Living With Disability' },
      { url: U.uk, label: 'Pemerintah Inggris Raya (2022): New guidelines to support disabled children to be more active' },
      { url: U.aap, label: 'American Academy of Pediatrics: Physical Activity for Children and Teens with Disabilities' },
      { url: U.aai, label: 'American Academy of Pediatrics: Atlantoaxial Instability in Children with Down Syndrome' },
      { url: U.m25, label: 'Meta-analisis 33 uji acak tentang aktivitas fisik pada anak autis, European Journal of Pediatrics' },
      { url: U.m24, label: 'Tinjauan 38 penelitian tentang olahraga, sosialisasi, dan komunikasi pada autisme, BMC Psychology (2024)' },
      { url: U.so, label: 'Special Olympics: Frequently Asked Questions, syarat usia atlet' },
      { url: U.ya, label: 'Special Olympics: Young Athletes, usia 2 sampai 7 tahun' },
      { url: U.ant, label: 'ANTARA (2024): 92 atlet ikuti cabang olahraga boccia pada Peparnas 2024' },
      { url: U.nhs, label: 'NHS: Epilepsy, keselamatan saat berenang dan berolahraga' },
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
