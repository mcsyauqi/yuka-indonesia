'use strict';
/*
 * Generator artikel stok antrean 28 sampai 31 Desember 2026 (stok-artikel-des-2026, situs #12 Yuka).
 *
 * Keyword dari sheet Keyword Data proyek (tab Riset Keyword Batch 4 dan 5, status Planned).
 * Tiap artikel ditambahkan satu per satu ke array `articles` dan diklaim di state slot sebelum ditulis.
 *
 * Foto: hero dari foto asli Wikimedia Commons berlisensi CC BY / CC BY-SA / CC0, pemotret dan lisensi
 * dikreditkan dan terlihat di caption, tanpa potret dekat satu anak di bawah judul diagnosis.
 * Diagram SVG dari scripts/lib/diagram-svg.js (bukan AI). Nol gambar AI, nol foto dokumentasi YUKA
 * (stok foto asli kegiatan disimpan untuk artikel yang memang membahas kegiatan YUKA).
 *
 *   node scripts/generate-stok-20261228-31.js --prepare   # tulis SVG diagram
 *   node scripts/generate-stok-20261228-31.js --raster    # SVG -> WebP (sharp)
 *   node scripts/generate-stok-20261228-31.js [slug]      # render artikel/*.html
 */

const fs = require('fs');
const path = require('path');
const { renderArticlePage } = require('./lib/article-page');
const svg = require('./lib/diagram-svg');

const ROOT = path.resolve(__dirname, '..');
const IMG = 'assets/images/artikel';
const articleDir = path.join(ROOT, 'artikel');
const imgPath = (file) => path.join(ROOT, file);
const LIC = {
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
};
const CM = (page, by, lic) => `Foto: <a href="${page}" target="_blank" rel="nofollow noopener">${by}</a> / Wikimedia Commons, ${lic === 'PD' ? 'domain publik' : `<a href="${LIC[lic]}" target="_blank" rel="nofollow noopener">${lic}</a>`}.`;
const fig = (file, w, h, alt, caption, credit) => `<figure><img src="/${file}" alt="${alt}" width="${w}" height="${h}" loading="lazy"><figcaption>${caption}<span class="kredit">${credit}</span></figcaption></figure>`;
const diag = (file, alt, caption) => `<figure><img src="/${file}" alt="${alt}" width="1200" height="760" loading="lazy"><figcaption>${caption}<span class="kredit">Diagram: Tim YUKA.</span></figcaption></figure>`;
const p = (text) => `<p>${text}</p>`;
const toc = (sections) => `<div class="toc"><h3>Daftar Isi</h3><ol>${sections.map(([id, title]) => `<li><a href="#${id}">${title}</a></li>`).join('')}</ol></div>`;
const ext = (url, text) => `<a href="${url}" target="_blank" rel="nofollow noopener">${text}</a>`;
const table = (caption, head, rows) => `<div class="table-wrap"><table><caption>${caption}</caption><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const a = (slug, text) => `<a href="/artikel/${slug}">${text}</a>`;
const faqBlock = (faq) => faq.map((f) => `<h3>${f.q}</h3>${p(f.a)}`).join('\n');

const diagrams = {};
const articles = [];
const addDiagram = (file, markup) => { diagrams[file] = markup; };

const DOK = 'Foto: Dokumentasi YUKA (Yayasan Ukhuwah Kaffah Amanatullah).';
const dok = (file, alt, caption) => `<figure><img src="/${file}" alt="${alt}" width="1200" height="800" loading="lazy"><figcaption>${caption}<span class="kredit">${DOK}</span></figcaption></figure>`;


// ---------------------------------------------------------------------------
// Artikel 1: stimming anak autis (28 Des 2026)
// Keyword: "stimming anak autis" (tab Riset Keyword Batch 4, baris 231)
// Hero: foto asli Wikimedia Commons (mainan fidget, bukan potret anak). Isi: 4 diagram SVG.
// ---------------------------------------------------------------------------
const URL_APA_ST = 'https://www.psychiatry.org/news-room/apa-blogs/understand-stimming-repetitive-behaviors-purpose';
const URL_OSU_ST = 'https://health.osu.edu/health/mental-health/stimming-repetitive-movements-by-people-with-autism-are-essential-coping-mechanisms';
const URL_CC_ST = 'https://health.clevelandclinic.org/what-is-stimming';
const URL_NHS_ST = 'https://www.nhs.uk/conditions/autism/autism-and-everyday-life/help-with-behaviour';
const URL_CDC_ASD = 'https://www.cdc.gov/autism/signs-symptoms/index.html';
const URL_KAPP = 'https://journals.sagepub.com/doi/full/10.1177/1362361319829628';
const ST_HERO = 'https://commons.wikimedia.org/wiki/File:Fidget_Toys_1.jpg';

const stSections = [
  ['pengertian', 'Apa itu stimming'],
  ['jenis', 'Jenis dan contoh stimming'],
  ['fungsi', 'Mengapa anak autis melakukan stimming'],
  ['wajar', 'Stimming yang wajar dan yang perlu perhatian'],
  ['menghentikan', 'Perlukah stimming dihentikan?'],
  ['berbahaya', 'Menghadapi stimming yang membahayakan'],
  ['rumah-sekolah', 'Panduan praktis di rumah dan sekolah'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const stFaq = [
  { q: 'Apa itu stimming pada anak autis?', a: 'Stimming adalah singkatan dari self-stimulatory behavior, yaitu gerakan, suara, atau tindakan yang diulang-ulang. Asosiasi Psikiatri Amerika (APA) memberi contoh mengepakkan tangan, menjentikkan jari, mengayun badan, mondar-mandir, berputar, menyalakan dan mematikan lampu berulang kali, atau mengulang kata dan frasa. Pada anak autis, stimming sering menjadi cara menenangkan diri.' },
  { q: 'Apakah stimming selalu tanda autisme?', a: 'Tidak. APA menjelaskan stimming paling sering terlihat pada anak autis atau anak dengan disabilitas intelektual, tetapi juga muncul pada anak yang berkembang tipikal dan bisa berlanjut sampai dewasa. Kebiasaan seperti menggoyangkan kaki, menggigit kuku, atau memainkan rambut juga termasuk stimming. Diagnosis autisme tidak bisa ditegakkan hanya dari stimming.' },
  { q: 'Sejak usia berapa stimming biasanya muncul?', a: 'Menurut APA, perilaku stimming sering mulai terlihat sebelum usia 3 tahun dan sering muncul saat anak asyik dengan suatu kegiatan, sedang gembira, tertekan, atau bosan.' },
  { q: 'Apakah stimming harus dihentikan?', a: 'Umumnya tidak. NHS menyarankan orang tua tidak mencoba mengubah perilaku anak autis kecuali perilaku itu membahayakan dirinya atau orang lain. Cleveland Clinic menyebut stimming biasanya tidak berbahaya dan umumnya tidak memerlukan penanganan medis. Yang perlu ditangani adalah stimming yang melukai, membahayakan keselamatan, atau sangat mengganggu kegiatan belajar.' },
  { q: 'Kapan stimming perlu dikonsultasikan ke ahli?', a: 'Cleveland Clinic menyarankan mencari bantuan profesional bila stimming membahayakan anak atau orang lain, misalnya membenturkan kepala, menggigit tangan, atau mencungkil kulit, atau bila anak begitu terpaku hingga berjalan tanpa sadar ke tempat berbahaya. Ahli yang bisa dihubungi antara lain dokter anak spesialis tumbuh kembang, analis perilaku, terapis okupasi, dan terapis wicara.' },
  { q: 'Apakah anak autis bisa berhenti stimming saat dewasa?', a: 'Ohio State Wexner Medical Center menyebut belum ada jawaban pasti karena stimming belum banyak diteliti. Anggapan umum, stimming berkurang seiring usia, tetapi belum jelas apakah itu perkembangan alami atau karena tekanan sosial. Dalam penelitian, sebagian orang dewasa autis bercerita bahwa mereka mulai menyembunyikan stimming setelah merasa dinilai negatif oleh orang lain.' },
  { q: 'Apa pengganti stimming yang lebih aman?', a: 'Cleveland Clinic memberi contoh mainan oral motor seperti kalung kunyah sebagai pengganti kebiasaan menggigit jari. Prinsipnya, pengganti harus memberi rangsangan yang mirip dengan yang dicari anak, misalnya benda untuk diremas bagi anak yang mencari rangsangan sentuhan, atau kesempatan bergerak bagi anak yang suka mengayun badan.' },
  { q: 'Bagaimana guru menyikapi siswa autis yang stimming di kelas?', a: 'Selama tidak membahayakan, stimming sebaiknya dibiarkan karena membantu siswa tetap tenang dan fokus. Bila mengganggu, Cleveland Clinic menyebut strategi seperti memberi waktu jeda khusus untuk stimming, mengganti dengan bentuk yang lebih tenang, atau memberi pujian saat siswa memakai cara yang lebih aman. Guru juga bisa bekerja sama dengan orang tua dan terapis.' },
];

addDiagram(`${IMG}/stimming-jenis.webp`, svg.grid('Jenis stimming menurut indra', 'Pengelompokan dari Cleveland Clinic', ['Jenis', 'Contoh perilaku'], [
  ['Pendengaran', 'Bersenandung, bersiul, mengulang kata atau bunyi'],
  ['Penglihatan', 'Mengedip berulang, menjajarkan benda, menatap benda berputar'],
  ['Sentuhan', 'Memainkan rambut, menggosok kulit, mengetuk atau mengelus benda'],
  ['Mulut dan rasa', 'Menjilat, mengunyah, memasukkan benda ke mulut'],
  ['Penciuman', 'Mengendus benda, mencium benda yang sama berulang kali'],
  ['Gerak (vestibular)', 'Mengayun badan, berputar, mengepakkan tangan, mondar-mandir'],
]));
addDiagram(`${IMG}/stimming-fungsi.webp`, svg.flow('Fungsi stimming bagi anak', 'Rangkuman dari APA dan Cleveland Clinic', [
  { h: 'Menenangkan', d: 'Mengurangi cemas dan menenangkan diri.' },
  { h: 'Merangsang indra', d: 'Memberi rangsangan yang dicari tubuh.' },
  { h: 'Atasi beban indra', d: 'Membantu saat suara atau cahaya terlalu ramai.' },
  { h: 'Ungkap perasaan', d: 'Menyalurkan gembira, kesal, atau frustrasi.' },
  { h: 'Redakan tidak nyaman', d: 'Kadang muncul saat ada rasa sakit fisik.' },
]));
addDiagram(`${IMG}/stimming-wajar-vs-perhatian.webp`, svg.grid('Stimming wajar dan yang perlu perhatian', 'Disusun dari Cleveland Clinic, Ohio State, dan NHS', ['Aspek', 'Umumnya wajar', 'Perlu perhatian'], [
  ['Dampak fisik', 'Tidak melukai', 'Melukai, misalnya membenturkan kepala atau menggigit'],
  ['Keselamatan', 'Anak tetap sadar lingkungan', 'Anak berjalan tanpa sadar ke tempat berbahaya'],
  ['Kegiatan harian', 'Belajar dan bermain tetap jalan', 'Anak sulit fokus pada hal lain'],
  ['Sikap orang tua', 'Biarkan dan pahami', 'Cari penyebab, konsultasi ahli'],
]));
addDiagram(`${IMG}/stimming-langkah-aman.webp`, svg.flow('Langkah bila stimming membahayakan', 'Disusun dari Ohio State dan Cleveland Clinic', [
  { h: 'Catat polanya', d: 'Kapan, di mana, dan apa pemicunya.' },
  { h: 'Cek rasa sakit', d: 'Singkirkan penyebab fisik seperti nyeri.' },
  { h: 'Cek komunikasi', d: 'Apakah anak sedang menyampaikan sesuatu?' },
  { h: 'Ganti yang aman', d: 'Beri bentuk rangsangan serupa yang aman.' },
  { h: 'Libatkan ahli', d: 'Dokter tumbuh kembang, terapis, analis perilaku.' },
]));

const stBody = [
  p('<strong>Stimming pada anak autis</strong> adalah gerakan, suara, atau tindakan yang diulang-ulang, seperti mengepakkan tangan, mengayun badan, atau mengulang kata, yang biasanya berfungsi membantu anak menenangkan diri dan mengatur rangsangan dari sekitarnya. Istilah stimming berasal dari <em>self-stimulatory behavior</em> atau perilaku stimulasi diri. Menurut ' + ext(URL_APA_ST, 'Asosiasi Psikiatri Amerika (APA)') + ', stimming paling sering terlihat pada anak autis atau anak dengan disabilitas intelektual, tetapi juga muncul pada anak yang berkembang tipikal dan bisa berlanjut sampai dewasa.'),
  p('Banyak orang tua merasa cemas atau malu ketika anaknya mengepakkan tangan di tempat umum, berputar-putar di ruang tamu, atau terus bersenandung di kelas. Reaksi pertama sering kali ingin menghentikannya. Padahal, para ahli kini memandang stimming sebagai cara anak mengelola dirinya, bukan sekadar kebiasaan buruk. Artikel ini membahas apa itu stimming, jenis dan contohnya, mengapa anak autis melakukannya, kapan stimming perlu diperhatikan, serta cara orang tua dan guru menyikapinya berdasarkan sumber kesehatan yang tepercaya.'),
  toc(stSections),

  '<h2 id="pengertian">Apa itu stimming</h2>',
  p('APA menjelaskan bahwa salah satu gejala kunci gangguan spektrum autisme adalah perilaku berulang, termasuk perilaku stimulasi diri atau stimming. Perilaku ini bisa melibatkan satu bagian tubuh, seluruh tubuh, atau sebuah benda. Contoh yang disebut APA antara lain mengepakkan tangan, menjentikkan jari, mengayun badan, menggosok benda tertentu, mondar-mandir, berputar, menyalakan dan mematikan lampu berulang kali, serta mengulang kata atau frasa.'),
  p('Dalam daftar tanda autisme dari ' + ext(URL_CDC_ASD, 'CDC') + ' (Pusat Pengendalian dan Pencegahan Penyakit Amerika Serikat), perilaku seperti mengepakkan tangan, mengayun badan, atau berputar-putar termasuk dalam kelompok perilaku atau minat yang terbatas dan berulang. Kelompok ini, bersama kesulitan komunikasi dan interaksi sosial, menjadi ciri utama autisme. CDC juga mengingatkan bahwa sebagian orang yang tidak autis bisa menunjukkan beberapa ciri yang sama, jadi satu perilaku saja tidak cukup untuk menyimpulkan seorang anak autis.'),
  p('Hal penting yang sering terlupa: semua orang sebenarnya melakukan stimming. ' + ext(URL_CC_ST, 'Cleveland Clinic') + ' memberi contoh sehari-hari seperti mengklik pulpen saat rapat yang membosankan, memainkan rambut saat berkonsentrasi, bersenandung, atau melompat kegirangan. APA juga menyebut menggoyangkan kaki, menggigit kuku, memainkan rambut, dan mengetuk-ngetukkan jari sebagai bentuk stimming yang umum pada orang tanpa autisme. Bedanya, pada anak autis stimming bisa lebih sering, lebih kuat, atau bentuknya lebih mudah terlihat orang lain.'),
  p('Dokter anak spesialis tumbuh kembang Carrie Cuffman, dalam penjelasannya di Cleveland Clinic, mendefinisikan stimming sebagai perilaku melakukan tindakan atau mengeluarkan suara berulang yang membantu seseorang mengatur dirinya. Menurutnya, stimming sering dilakukan tanpa sengaja karena membantu mengelola perasaan seperti cemas, gembira, atau rangsangan yang berlebihan. Penjelasan umum tentang autisme dapat dibaca di artikel ' + a('autisme-adalah', 'autisme adalah') + '.'),
  table('Ringkasan fakta tentang stimming', ['Pertanyaan', 'Jawaban singkat', 'Sumber'], [
    ['Singkatan dari apa?', 'Self-stimulatory behavior (perilaku stimulasi diri)', 'APA'],
    ['Siapa yang melakukannya?', 'Paling sering anak autis atau dengan disabilitas intelektual, tetapi juga anak tipikal dan orang dewasa', 'APA'],
    ['Kapan mulai terlihat?', 'Sering mulai sebelum usia 3 tahun', 'APA'],
    ['Seberapa umum pada anak autis?', 'Setidaknya 50 persen anak dalam spektrum autisme melakukan stimming', 'Ohio State Wexner Medical Center'],
    ['Apakah berbahaya?', 'Umumnya tidak, kecuali bentuk yang melukai atau membahayakan keselamatan', 'Cleveland Clinic'],
    ['Perlu dihentikan?', 'Tidak, kecuali membahayakan anak atau orang lain', 'NHS'],
  ]),

  '<h2 id="jenis">Jenis dan contoh stimming</h2>',
  p('Cleveland Clinic mengelompokkan stimming berdasarkan indra yang terlibat. Pengelompokan ini membantu orang tua memahami rangsangan apa yang sedang dicari anak, sehingga lebih mudah mencarikan pengganti yang aman bila suatu saat diperlukan.'),
  diag(`${IMG}/stimming-jenis.webp`, 'Tabel enam jenis stimming menurut indra: pendengaran, penglihatan, sentuhan, mulut dan rasa, penciuman, serta gerak vestibular, masing-masing dengan contoh perilaku', 'Enam jenis stimming berdasarkan indra yang terlibat, dirangkum dari Cleveland Clinic.'),
  ul([
    '<strong>Stimming pendengaran (auditori).</strong> Membuat, mendengarkan, atau mencari suara tertentu, misalnya bersenandung, bersiul, atau mengulang kata, frasa, dan bunyi. Pengulangan kata yang didengar dari orang lain juga dikenal sebagai ekolalia, dibahas di artikel ' + a('echolalia-anak-autis', 'echolalia pada anak autis') + '.',
    '<strong>Stimming penciuman (olfaktori).</strong> Mengendus berbagai benda, berulang kali mencium benda yang sama, atau mencari aroma tertentu.',
    '<strong>Stimming mulut dan rasa (oral dan gustatori).</strong> Memakai mulut untuk mendapat rangsangan, seperti menjilat, mengunyah, atau memasukkan benda ke mulut (misalnya pensil atau ujung baju), serta mencari makanan atau rasa tertentu.',
    '<strong>Stimming sentuhan (taktil).</strong> Tindakan berulang yang melibatkan sentuhan, seperti memainkan rambut, menggosok kulit, mengetuk, atau mengelus benda, termasuk mencari tekstur tertentu yang terasa nyaman.',
    '<strong>Stimming penglihatan (visual).</strong> Berkaitan dengan cara memakai mata dan apa yang dilihat, misalnya mengedip berulang, memutar bola mata, menjajarkan benda, atau terpaku pada benda yang bergerak seperti kipas angin.',
    '<strong>Stimming gerak (vestibular).</strong> Melibatkan gerakan tubuh, seperti mengayun badan, berputar, mengepakkan tangan, dan mondar-mandir.',
  ]),
  p('Seorang anak bisa memiliki lebih dari satu jenis stimming, dan bentuknya bisa berubah seiring waktu. Ada stimming yang nyaris tidak terlihat, ada pula yang mudah menarik perhatian orang di sekitar. APA mencatat bahwa sebagian stimming tidak terlalu mencolok, sementara yang lain bisa dianggap mengganggu atau tidak sesuai situasi sosial, dan pada sebagian kasus bisa melukai diri, misalnya membenturkan kepala atau menggaruk kulit secara berlebihan.'),
  p('Banyak orang tua bertanya apakah anaknya lebih banyak mencari atau menghindari rangsangan. Anak yang suka mengayun badan, berputar, atau mengunyah benda sering sedang mencari rangsangan tertentu. Pola ini berkaitan dengan cara otak anak mengolah informasi indra, yang dibahas lebih lengkap di artikel ' + a('sensori-integrasi', 'sensori integrasi') + ' dan ' + a('sensory-diet-program-untuk-anak', 'program sensory diet untuk anak') + '.'),

  '<h2 id="fungsi">Mengapa anak autis melakukan stimming</h2>',
  p('Alasan di balik stimming tidak selalu jelas bagi orang lain. APA menyebut stimming diduga memiliki berbagai fungsi: membantu mengurangi kecemasan dan menenangkan diri, merangsang indra, mengatasi beban rangsangan indra yang berlebihan, mengungkapkan rasa frustrasi, atau meredakan rasa tidak nyaman di tubuh. APA juga mencatat stimming sering muncul ketika anak sedang asyik dengan suatu kegiatan, sedang gembira, tertekan, atau bosan.'),
  diag(`${IMG}/stimming-fungsi.webp`, 'Diagram alur lima fungsi stimming: menenangkan, merangsang indra, mengatasi beban indra, mengungkapkan perasaan, dan meredakan rasa tidak nyaman', 'Lima fungsi stimming yang paling sering disebut, dirangkum dari APA dan Cleveland Clinic.'),
  p('Suara orang dewasa autis sendiri memberi gambaran yang penting. Dalam ' + ext(URL_KAPP, 'penelitian Steven K. Kapp dan rekan') + ' yang terbit di jurnal <em>Autism</em> pada 2019, peneliti mewawancarai dan menggelar diskusi kelompok dengan 32 orang dewasa autis. Seperti dirangkum APA, para peserta menggambarkan stimming terutama sebagai mekanisme pengaturan diri yang membantu mereka menenangkan atau mengomunikasikan emosi dan pikiran yang intens. Mereka juga menolak penanganan yang bertujuan menghilangkan perilaku tersebut.'),
  p(ext(URL_OSU_ST, 'Ohio State Wexner Medical Center') + ' menambahkan rangkuman survei 2019 terhadap orang dewasa dalam spektrum autisme: 80 persen menyebut stimming mengurangi kecemasan dan membantu mereka tenang, sementara 72 persen pernah diberi tahu untuk tidak melakukannya. Christopher Hanks, direktur medis klinik layanan autisme remaja dan dewasa di Ohio State, menyebut permintaan untuk mengurangi stimming sering datang dari orang tua, padahal pasien yang bisa berkomunikasi sering berkata bahwa stimming itu tidak mengganggu mereka, melainkan mengganggu orang tuanya.'),
  p('Cleveland Clinic juga menyebut penelitian terbaru menunjukkan stimming punya manfaat sosial yang penting bagi orang autis. Dari sudut pandang anak, stimming bisa diibaratkan katup pengaman. Ketika ruangan terlalu bising, lampu terlalu terang, atau suasana hati sedang meluap, gerakan dan suara berulang membantu tubuh kembali seimbang. Itulah sebabnya stimming sering meningkat menjelang atau saat anak mengalami beban indra berlebih. Cara membantu anak dalam situasi ini dibahas di artikel ' + a('cara-mengatasi-tantrum-anak-autis', 'cara mengatasi tantrum anak autis') + '.'),
  p('Perlu diingat, kadang stimming justru menjadi cara anak menyampaikan sesuatu. Ohio State menjelaskan bahwa sebagian perilaku berulang, terutama yang melukai diri, bisa menjadi cara anak mengungkapkan frustrasi atau rasa sakit yang tidak bisa ia sampaikan dengan cara lain. Untuk anak yang belum lancar berbicara, alat bantu komunikasi seperti ' + a('pecs-komunikasi-autis', 'PECS') + ' bisa membuka jalan bagi anak untuk menyatakan kebutuhannya.'),

  '<h2 id="wajar">Stimming yang wajar dan yang perlu perhatian</h2>',
  p('Sebagian besar stimming tidak berbahaya. Cleveland Clinic menyebut stimming biasanya tidak berbahaya dan umumnya tidak memerlukan penanganan medis atau intervensi apa pun. Meski begitu, ada situasi tertentu ketika stimming bisa mengganggu atau membahayakan. Berikut tiga kondisi yang disebut Cleveland Clinic perlu mendapat perhatian.'),
  ul([
    '<strong>Mengganggu fokus.</strong> Anak yang melakukan stimming dengan frekuensi sangat tinggi bisa kesulitan memperhatikan atau berkonsentrasi pada hal lain, sehingga kegiatan belajar di sekolah ikut terganggu.',
    '<strong>Membahayakan keselamatan.</strong> Anak begitu terpaku pada stimmingnya sehingga berjalan tanpa sadar ke tempat berbahaya, misalnya ke jalan yang ramai.',
    '<strong>Melukai diri.</strong> Beberapa bentuk stimming memang melukai, seperti memukul kepala, mencungkil kulit, dan menggigit. Ohio State juga menyebut membenturkan kepala, menampar, dan menggigit sebagai stimming yang bisa menyebabkan cedera fisik.',
  ]),
  diag(`${IMG}/stimming-wajar-vs-perhatian.webp`, 'Tabel perbandingan stimming yang umumnya wajar dan yang perlu perhatian berdasarkan dampak fisik, keselamatan, kegiatan harian, dan sikap orang tua', 'Membedakan stimming yang umumnya wajar dari yang perlu perhatian, disusun dari Cleveland Clinic, Ohio State, dan NHS.'),
  p('Apakah anak bisa "sembuh" dari stimming? Ohio State menyebut setidaknya 50 persen anak dalam spektrum autisme melakukan stimming, dan banyak keluarga bertanya apakah anak akan tumbuh melewatinya. Jawabannya belum pasti karena stimming belum banyak diteliti. Anggapan umum, stimming berkurang seiring usia, tetapi belum jelas apakah penurunan itu alami atau karena tekanan sosial. Dalam penelitian yang dikutip Ohio State, para peserta dewasa bercerita bahwa mereka bebas melakukan stimming saat kecil, lalu mulai menyembunyikan atau mengubahnya di usia sekolah menengah setelah sadar dinilai negatif.'),
  p('Menyembunyikan ciri autisme agar tampak "normal" dikenal sebagai <em>masking</em> atau <em>camouflaging</em>, dan upaya ini bisa sangat melelahkan. Topik ini dibahas di artikel ' + a('camouflaging-autisme-pada-wanita-penelitian', 'camouflaging autisme pada wanita') + '. Bagi orang tua, pelajarannya jelas: yang perlu diatasi adalah bahaya dan hambatannya, bukan keberadaan stimming itu sendiri.'),

  '<h2 id="menghentikan">Perlukah stimming dihentikan?</h2>',
  p(ext(URL_NHS_ST, 'NHS') + ' (layanan kesehatan nasional Inggris) menjelaskan bahwa anak autis berperilaku dengan cara yang membantu mereka mengelola atau menanggapi dunia di sekitarnya, dan sebagian perilaku seperti gerakan berulang (stimming) terasa menenangkan dan menyenangkan bagi mereka. Saran NHS untuk orang tua jelas: jangan mencoba mengubah perilaku anak, kecuali perilaku itu membahayakan dirinya atau orang lain.'),
  p('NHS juga memberi beberapa saran pendukung yang secara tidak langsung bisa mengurangi kebutuhan anak akan stimming yang intens: membuat lingkungan senyaman mungkin, misalnya dengan mengatur tingkat cahaya dan kebisingan; menjaga rutinitas yang sudah dikenal anak dan memberi tahu perubahan sedini mungkin; mengenalkan perubahan secara perlahan di tempat yang aman dan familier; serta merencanakan bersama anak cara menghindari hal yang memicu stres. Jadwal visual sering membantu anak menghadapi perubahan rutinitas, seperti dijelaskan di artikel ' + a('jadwal-visual-anak-autis', 'jadwal visual anak autis') + '.'),
  p('Bagaimana dengan terapi? Ohio State menyebut terapi yang paling umum dipakai untuk mengurangi stimming adalah analisis perilaku terapan (<em>applied behavior analysis</em> atau ABA), yang memakai penguatan positif untuk mendorong perubahan perilaku. Christopher Hanks berpendapat pendekatan ini bisa bermanfaat bagi orang yang memang ingin mengubah perilakunya sendiri, tetapi berisiko bila dipaksakan oleh orang lain. Bila orang itu sendiri ingin berhenti, wajar untuk melanjutkan terapi, tetapi bila orang lain yang memaksa, di situlah masalah muncul. Gambaran tentang ABA tersedia di artikel ' + a('terapi-aba', 'terapi ABA') + ' dan ' + a('apa-saja-terapi-perilaku-untuk-autisme', 'terapi perilaku untuk autisme') + '.'),
  p('Dalam praktik sehari-hari, ini berarti orang tua perlu bertanya: siapa yang sebenarnya terganggu oleh stimming ini, anak atau orang di sekitarnya? Bila jawabannya hanya rasa malu atau tatapan orang lain, langkah yang lebih bijak adalah memberi pengertian kepada keluarga, guru, dan teman, bukan memaksa anak berhenti. Bila anak sudah cukup besar untuk diajak bicara, libatkan ia dalam keputusan, misalnya menyepakati tempat atau waktu yang nyaman untuk stimming tertentu.'),

  '<h2 id="berbahaya">Menghadapi stimming yang membahayakan</h2>',
  p('Ketika stimming melukai diri atau membahayakan keselamatan, penanganan memang diperlukan. Ohio State menegaskan bahwa langkah pertama adalah mencari penyebab yang mendasarinya. Bila ada masalah suasana hati atau kesehatan mental, penanganan perlu dipertimbangkan. Bila perilaku itu ternyata cara anak menyampaikan frustrasi atau rasa sakit, yang membantu adalah menemukan sumber masalahnya dan mengajarkan cara komunikasi lain. Barulah bila perilaku melukai itu murni stimming, Ohio State menyebut upaya menggantinya dengan alternatif yang lebih aman layak dilakukan.'),
  diag(`${IMG}/stimming-langkah-aman.webp`, 'Diagram alur lima langkah bila stimming membahayakan: catat polanya, cek rasa sakit, cek komunikasi, ganti dengan bentuk aman, dan libatkan ahli', 'Langkah menghadapi stimming yang membahayakan, disusun dari Ohio State dan Cleveland Clinic.'),
  p('Cleveland Clinic menyarankan orang tua atau pengasuh yang anaknya melakukan stimming berbahaya untuk menghubungi tenaga profesional, seperti dokter anak spesialis tumbuh kembang, analis perilaku bersertifikat, terapis okupasi, atau terapis wicara. Strategi yang umum dipakai para ahli antara lain:'),
  ul([
    '<strong>Pendampingan (coaching).</strong> Langkah pertama mengatasi suatu perilaku adalah mengenali kapan perilaku itu terjadi. Anak diajari memakai isyarat atau pengingat untuk menyadari saat ia melakukan stimming yang berbahaya atau mengganggu.',
    '<strong>Mengajarkan pengganti.</strong> Stimming yang berbahaya diganti dengan bentuk yang lebih aman. Cleveland Clinic memberi contoh mainan oral motor seperti kalung kunyah sebagai pengganti kebiasaan menggigit jari.',
    '<strong>Waktu jeda.</strong> Bila stimming mengganggu tetapi tidak berbahaya, menyediakan waktu khusus untuk stimming dapat mengurangi gangguan sambil tetap menghormati kebutuhan anak untuk mengatur diri.',
    '<strong>Pembentukan (shaping).</strong> Stimming dimodifikasi agar kurang berbahaya, kurang intens, atau lebih jarang.',
    '<strong>Penguatan positif.</strong> Pengasuh memberi pujian dan dorongan ketika anak tidak melakukan perilaku berbahaya atau melakukannya lebih jarang.',
  ]),
  p('Pada kasus yang lebih jarang atau berat, Cleveland Clinic menyebut alat pelindung bisa menjadi pilihan, misalnya untuk mencegah cedera kepala. Keputusan seperti ini sebaiknya diambil bersama tenaga profesional. Terapis okupasi juga dapat membantu menyusun kegiatan sensorik yang memenuhi kebutuhan rangsangan anak dengan cara aman, seperti dibahas di artikel ' + a('terapi-okupasi', 'terapi okupasi') + ' dan ' + a('terapi-integrasi-sensorik-di-rumah', 'terapi integrasi sensorik di rumah') + '.'),
  p('Satu hal yang perlu dihindari adalah hukuman. Menghukum, membentak, atau menahan tangan anak secara paksa tidak menyelesaikan kebutuhan yang mendasari stimming, dan justru bisa menambah kecemasan anak. Bila kebutuhan rangsangannya tidak terpenuhi, anak cenderung mencari bentuk stimming lain, yang belum tentu lebih aman.'),

  '<h2 id="rumah-sekolah">Panduan praktis di rumah dan sekolah</h2>',
  p('Berikut beberapa langkah praktis yang dirangkum dari saran NHS, Cleveland Clinic, dan Ohio State, untuk orang tua dan guru yang mendampingi anak autis sehari-hari.'),
  ul([
    '<strong>Amati dulu, jangan langsung menegur.</strong> Catat kapan stimming muncul, apa yang terjadi sebelumnya, dan apa yang tampaknya dicari anak. Pola ini membantu memahami apakah anak sedang senang, cemas, bosan, atau kewalahan.',
    '<strong>Atur lingkungan.</strong> Kurangi pemicu beban indra, seperti suara keras atau lampu terlalu terang, sesuai saran NHS. Sediakan sudut tenang di rumah atau kelas tempat anak bisa menenangkan diri.',
    '<strong>Siapkan alat bantu sensorik.</strong> Benda yang aman untuk diremas, diputar, atau dikunyah bisa memenuhi kebutuhan rangsangan anak. Pilihan alatnya dibahas di artikel ' + a('sensory-toys-terbaik-untuk-anak-autis', 'sensory toys untuk anak autis') + ' dan ' + a('weighted-vest-anak-autis-manfaat-dan-pilihan', 'weighted vest untuk anak autis') + '.',
    '<strong>Beri kesempatan bergerak.</strong> Anak yang suka mengayun badan atau mondar-mandir sering terbantu dengan jeda bergerak yang terjadwal, misalnya berjalan sebentar atau bermain ayunan.',
    '<strong>Jelaskan kepada orang di sekitar.</strong> Beri tahu keluarga besar, pengasuh, dan teman sekelas bahwa stimming adalah cara anak menenangkan diri. Pemahaman lingkungan sering lebih bermanfaat daripada mengubah anak.',
    '<strong>Kerja sama dengan sekolah.</strong> Guru dapat mengizinkan stimming yang tidak berbahaya, memberi jeda bila diperlukan, dan menyepakati strategi bersama orang tua. Strategi kelas dibahas di artikel ' + a('strategi-mengajar-anak-autis-di-kelas', 'strategi mengajar anak autis di kelas') + '.',
    '<strong>Perhatikan perubahan mendadak.</strong> Stimming yang tiba-tiba meningkat tajam atau berubah menjadi melukai diri bisa menandakan anak sedang sakit, kelelahan, atau mengalami stres baru. Saat itu, konsultasikan dengan dokter atau terapis.',
  ]),
  p('Bila orang tua belum yakin apakah anaknya autis dan stimming adalah salah satu yang diamati, langkah terbaik adalah melakukan pemeriksaan tumbuh kembang. Stimming saja tidak cukup untuk menegakkan diagnosis, karena perilaku berulang juga muncul pada anak tipikal dan pada kondisi lain. Panduan langkahnya ada di artikel ' + a('langkah-langkah-deteksi-dini-tumbuh-kembang-anak', 'langkah deteksi dini tumbuh kembang anak') + ', dan perbedaan autisme dengan ADHD dibahas di artikel ' + a('perbedaan-adhd-dan-autis-pada-anak', 'perbedaan ADHD dan autis pada anak') + '.'),
  p('Pada akhirnya, seperti disampaikan Cleveland Clinic, stimming adalah alat alami dan penting untuk menghadapi situasi yang menekan, emosi yang intens, dan rangsangan yang berlebihan. Sebagian besar waktu, stimming sehat, aman, dan sebaiknya dihormati, bukan dikoreksi. Penerimaan dan pemahaman dari orang terdekat membuat anak merasa aman menjadi dirinya sendiri. Tips mendampingi anak autis sehari-hari tersedia di artikel ' + a('tips-mendampingi-anak-autis', 'tips mendampingi anak autis') + '.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(stFaq),
];

articles.push({
  slug: 'stimming-anak-autis',
  titleTag: 'Stimming pada Anak Autis: Jenis, Fungsi, Cara Menyikapi | YUKA',
  metaDesc: 'Stimming pada anak autis: pengertian, enam jenis stimming menurut indra, mengapa anak melakukannya, kapan perlu perhatian, perlukah dihentikan, dan cara menghadapi stimming yang membahayakan, berdasarkan APA, NHS, Cleveland Clinic, dan Ohio State.',
  keywords: 'stimming anak autis, stimming adalah, contoh stimming, self stimulatory behavior, cara mengatasi stimming anak autis',
  ogTitle: 'Stimming pada Anak Autis: Jenis, Fungsi, dan Cara Menyikapinya',
  ogDesc: 'Panduan untuk orang tua dan guru: memahami stimming, membedakan yang wajar dari yang perlu perhatian, dan menyikapinya dengan tepat.',
  h1: 'Stimming pada Anak Autis: Jenis, Fungsi, dan Cara Menyikapinya',
  crumb: 'Stimming pada Anak Autis',
  category: 'Autisme',
  datePublished: '2026-12-28T08:00:00+07:00', dateModified: '2026-12-28T08:00:00+07:00',
  dateDisplay: '28 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/stimming-anak-autis-hero.webp`, w: 1200, h: 900,
    alt: 'Beberapa mainan fidget di atas alas bergaris warna-warni: bola karet berumbai, kubus rubik, tongkat berisi cairan dan glitter, bola duri oranye dan hijau, mainan tabung berliku, serta sikat',
    caption: 'Mainan fidget dan sensorik seperti ini sering dipakai sebagai cara yang aman dan tenang untuk memenuhi kebutuhan stimming.',
    credit: CM(ST_HERO, 'MissLunaRose12', 'CC BY-SA 4.0'),
  },
  bodyHtml: stBody.join('\n'), faq: stFaq,
  related: [
    { href: '/artikel/sensory-toys-terbaik-untuk-anak-autis', title: 'Sensory Toys untuk Anak Autis', desc: 'Pilihan alat bantu sensorik yang aman.' },
    { href: '/artikel/echolalia-anak-autis', title: 'Echolalia pada Anak Autis', desc: 'Mengapa anak mengulang kata.' },
    { href: '/artikel/sensori-integrasi', title: 'Sensori Integrasi', desc: 'Cara otak mengolah rangsangan indra.' },
  ],
  tags: ['Autisme', 'Stimming', 'Sensorik'],
  sources: [
    { url: URL_APA_ST, label: 'American Psychiatric Association: Understanding Stimming, Repetitive Behaviors with a Purpose (definisi, contoh, usia muncul, fungsi, penelitian Kapp)' },
    { url: URL_OSU_ST, label: 'Ohio State Wexner Medical Center: Stimming, repetitive movements by people with autism are essential coping mechanisms (50 persen, survei 80 dan 72 persen, ABA, stimming berbahaya)' },
    { url: URL_CC_ST, label: 'Cleveland Clinic: Understanding Stimming (jenis stimming, kapan perlu perhatian, strategi penanganan)' },
    { url: URL_NHS_ST, label: 'NHS: Supporting an autistic child (jangan ubah perilaku kecuali berbahaya, pengaturan lingkungan)' },
    { url: URL_CDC_ASD, label: 'CDC: Signs and Symptoms of Autism Spectrum Disorder (perilaku berulang)' },
    { url: URL_KAPP, label: 'Kapp dkk. (2019), Autism: "People should be allowed to do what they like": Autistic adults\' views and experiences of stimming' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 12 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter, psikolog, atau terapis.',
});

// ---------------------------------------------------------------------------
// Artikel 2: M-CHAT skrining autisme (29 Des 2026)
// Keyword: "m-chat screening autis" (tab Riset Keyword Batch 4, baris 178)
// Hero: foto asli Wikimedia Commons (Posyandu Kalimalang, CC0). Isi: 4 diagram SVG.
// Butir kuesioner M-CHAT-R/F TIDAK direproduksi (hak cipta Robins, Fein, & Barton); hanya ditautkan.
// ---------------------------------------------------------------------------
const URL_MCHAT = 'https://mchatscreen.com/';
const URL_MCHAT_SC = 'https://mchatscreen.com/mchat-rf/scoring/';
const URL_MCHAT_GL = 'https://mchatscreen.com/mchat-rf/';
const URL_MCHAT_ID = 'https://www.mchatscreen.com/wp-content/uploads/2015/05/M-CHAT-R_F_Indonesian.pdf';
const URL_ROBINS = 'https://pubmed.ncbi.nlm.nih.gov/24366990/';
const URL_CDC_SCR = 'https://www.cdc.gov/autism/hcp/diagnosis/screening.html';
const URL_AAP_DX = 'https://www.healthychildren.org/English/health-issues/conditions/Autism/Pages/Diagnosing-Autism.aspx';
const URL_PI_MCHAT = 'https://paediatricaindonesiana.org/index.php/paediatrica-indonesiana/article/view/2626';
const MC_HERO = 'https://commons.wikimedia.org/wiki/File:Membantu_Kegiatan_Posyandu_Kalimalang.jpg';

const mcSections = [
  ['pengertian', 'Apa itu M-CHAT'],
  ['kapan', 'Kapan skrining M-CHAT dilakukan'],
  ['isi', 'Apa yang ditanyakan M-CHAT'],
  ['skor', 'Cara membaca hasil M-CHAT-R/F'],
  ['akurasi', 'Seberapa akurat M-CHAT'],
  ['indonesia', 'M-CHAT di Indonesia'],
  ['tips', 'Tips agar hasil skrining lebih bermakna'],
  ['setelah', 'Langkah setelah hasil skrining keluar'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const mcFaq = [
  { q: 'Apa itu M-CHAT?', a: 'M-CHAT adalah singkatan dari Modified Checklist for Autism in Toddlers, yaitu daftar pertanyaan untuk orang tua yang dipakai menyaring kemungkinan autisme pada balita. Versi yang kini direkomendasikan pengembangnya adalah M-CHAT-R/F (Revised with Follow-Up) karya Robins, Fein, dan Barton (2009), sebuah alat skrining dua tahap berbasis laporan orang tua.' },
  { q: 'M-CHAT untuk anak usia berapa?', a: 'M-CHAT-R dirancang untuk menyaring balita usia 16 sampai 30 bulan. American Academy of Pediatrics (AAP) menganjurkan semua anak menjalani skrining khusus autisme saat kunjungan kesehatan rutin usia 18 dan 24 bulan.' },
  { q: 'Berapa jumlah pertanyaan M-CHAT-R?', a: 'M-CHAT-R berisi 20 pertanyaan yang dijawab ya atau tidak oleh orang tua. Skor total berkisar 0 sampai 20, dihitung dari jumlah jawaban yang menunjukkan kemungkinan autisme lebih tinggi.' },
  { q: 'Apa arti skor M-CHAT 3 sampai 7?', a: 'Menurut pedoman resmi M-CHAT, skor 3 sampai 7 berarti kemungkinan autisme sedang. Langkah berikutnya adalah wawancara lanjutan (Follow-Up) oleh tenaga kesehatan untuk butir-butir yang berisiko. Bila setelah wawancara lanjutan masih ada 2 butir atau lebih yang berisiko, hasilnya positif dan anak perlu dirujuk untuk intervensi dini dan evaluasi diagnostik.' },
  { q: 'Apakah hasil M-CHAT positif berarti anak pasti autis?', a: 'Tidak. M-CHAT adalah alat skrining, bukan alat diagnosis. Dalam penelitian validasi Robins dan rekan (2014) terhadap 16.071 balita, anak yang hasilnya tetap positif setelah wawancara lanjutan memiliki risiko 47,5 persen didiagnosis autisme dan 94,6 persen memiliki keterlambatan atau masalah perkembangan lain. Diagnosis tetap harus ditegakkan lewat evaluasi oleh dokter atau psikolog.' },
  { q: 'Apakah skor M-CHAT rendah berarti anak pasti tidak autis?', a: 'Tidak selalu. Pedoman M-CHAT menyebut anak dengan skor 0 sampai 2 tetap perlu dirujuk bila pemantauan perkembangan atau alat lain menunjukkan kemungkinan autisme, dan anak di bawah 2 tahun disarankan diskrining ulang pada usia 24 bulan. Bila orang tua tetap khawatir, sampaikan kepada dokter anak.' },
  { q: 'Apakah ada M-CHAT bahasa Indonesia?', a: 'Ada. Situs resmi M-CHAT menyediakan terjemahan bahasa Indonesia M-CHAT-R/F yang diterjemahkan oleh Soetjiningsih, Trisna Windiani, Sugitha Adnyana, dan Apik Lestari pada 2014. Formulir dapat diunduh gratis dari situs resminya, tetapi tetap merupakan materi berhak cipta yang tidak boleh diubah.' },
  { q: 'Bolehkah orang tua mengisi M-CHAT sendiri di rumah?', a: 'Orang tua boleh membaca dan mengisi formulir dari situs resmi untuk bahan diskusi, karena M-CHAT memang dijawab oleh orang tua. Namun penilaian lanjutan, terutama wawancara Follow-Up untuk skor sedang, sebaiknya dilakukan tenaga kesehatan, dan hasilnya perlu dibicarakan dengan dokter anak.' },
];

addDiagram(`${IMG}/m-chat-dua-tahap.webp`, svg.flow('Dua tahap M-CHAT-R/F', 'Alur dari pedoman resmi M-CHAT', [
  { h: 'Tahap 1', d: 'Orang tua menjawab 20 pertanyaan ya atau tidak.' },
  { h: 'Hitung skor', d: 'Jumlahkan jawaban yang menunjukkan risiko lebih tinggi.' },
  { h: 'Tahap 2', d: 'Skor 3 sampai 7: wawancara lanjutan untuk butir berisiko.' },
  { h: 'Hasil', d: 'Negatif atau positif skrining.' },
  { h: 'Tindak lanjut', d: 'Positif: rujuk intervensi dini dan evaluasi diagnostik.' },
]));
addDiagram(`${IMG}/m-chat-skor.webp`, svg.grid('Arti skor total M-CHAT-R', 'Dari pedoman penilaian resmi M-CHAT', ['Skor', 'Kemungkinan', 'Langkah berikutnya'], [
  ['0 sampai 2', 'Rendah', 'Tanpa wawancara lanjutan; skrining ulang usia 24 bulan bila belum 2 tahun'],
  ['3 sampai 7', 'Sedang', 'Wawancara lanjutan; positif bila masih 2 butir atau lebih berisiko'],
  ['8 sampai 20', 'Tinggi', 'Langsung rujuk intervensi dini dan evaluasi diagnostik'],
]));
addDiagram(`${IMG}/m-chat-jadwal.webp`, svg.cards('Jadwal skrining yang dianjurkan AAP', 'Dikutip CDC dari rekomendasi American Academy of Pediatrics', [
  { h: 'Skrining perkembangan umum', items: ['Usia 9 bulan', 'Usia 18 bulan', 'Usia 30 bulan'] },
  { h: 'Skrining khusus autisme', items: ['Usia 18 bulan', 'Usia 24 bulan'] },
  { h: 'Skrining tambahan bila', items: ['Lahir prematur atau berat lahir rendah', 'Punya saudara kandung autis', 'Ada gejala atau kekhawatiran'] },
]));
addDiagram(`${IMG}/m-chat-setelah-skrining.webp`, svg.flow('Setelah hasil skrining keluar', 'Disusun dari pedoman M-CHAT, AAP, dan CDC', [
  { h: 'Bawa hasilnya', d: 'Diskusikan formulir dan skor dengan dokter anak.' },
  { h: 'Wawancara lanjutan', d: 'Untuk skor sedang, oleh tenaga kesehatan.' },
  { h: 'Rujukan', d: 'Ke dokter tumbuh kembang, psikolog anak, atau ahli autisme.' },
  { h: 'Intervensi dini', d: 'Boleh dimulai tanpa menunggu diagnosis final.' },
  { h: 'Pantau terus', d: 'Skrining ulang dan pemantauan milestone rutin.' },
]));

const mcBody = [
  p('<strong>M-CHAT</strong> (<em>Modified Checklist for Autism in Toddlers</em>) adalah kuesioner skrining autisme untuk balita usia 16 sampai 30 bulan yang dijawab oleh orang tua, dan versi terbarunya, M-CHAT-R/F, bekerja dalam dua tahap untuk memperkirakan seberapa besar kemungkinan seorang anak autis. Menurut ' + ext(URL_MCHAT, 'situs resmi M-CHAT') + ' yang dikelola pengembangnya, Diana L. Robins, M-CHAT-R/F adalah alat skrining dua tahap berbasis laporan orang tua untuk menilai kemungkinan autisme. Hasilnya bukan diagnosis, melainkan petunjuk apakah anak perlu diperiksa lebih lanjut.'),
  p('Banyak orang tua pertama kali mendengar M-CHAT dari dokter anak, bidan, atau saat membaca tentang tanda awal autisme di internet. Pertanyaan yang muncul pun beragam: kapan sebaiknya diisi, bagaimana membaca skornya, dan apa yang harus dilakukan bila hasilnya berisiko. Artikel ini menjelaskan M-CHAT secara lengkap berdasarkan pedoman resmi pengembangnya, rekomendasi American Academy of Pediatrics (AAP) dan CDC, serta penelitian di Indonesia.'),
  toc(mcSections),

  '<h2 id="pengertian">Apa itu M-CHAT</h2>',
  p('M-CHAT pertama kali dikembangkan pada 1999, lalu direvisi menjadi M-CHAT-R/F (Revised with Follow-Up) oleh Diana L. Robins, Deborah Fein, dan Marianne Barton pada 2009. Huruf R berarti revisi, sedangkan F berarti dilengkapi wawancara lanjutan (<em>Follow-Up</em>). Wawancara lanjutan inilah yang membedakan M-CHAT-R/F dari daftar periksa biasa: jawaban orang tua yang menunjukkan risiko dikonfirmasi ulang dengan pertanyaan lebih rinci dan contoh perilaku sehari-hari, sehingga hasil positif yang keliru bisa berkurang.'),
  p('Tujuan skrining berbeda dengan diagnosis. Skrining dilakukan pada semua anak, termasuk yang tampak berkembang baik, untuk menemukan anak yang perlu diperiksa lebih dalam. Diagnosis dilakukan pada anak yang sudah terjaring, lewat evaluasi menyeluruh oleh tenaga ahli. ' + ext(URL_AAP_DX, 'AAP') + ' menjelaskan bahwa diagnosis autisme umumnya memerlukan tes dan pengamatan perilaku khusus serta banyak informasi dari keluarga, dan dapat dilakukan dokter anak atau dirujuk ke dokter anak spesialis tumbuh kembang, psikolog anak, atau ahli autisme lain.'),
  p('M-CHAT bukan satu-satunya alat skrining. ' + ext(URL_CDC_SCR, 'CDC') + ' menyebut ada banyak alat skrining perkembangan dan menegaskan bahwa CDC tidak menyetujui atau merekomendasikan alat tertentu. Meski begitu, M-CHAT-R/F termasuk yang paling luas dipakai di dunia karena singkat, bisa diisi orang tua dalam beberapa menit, dan tersedia gratis untuk penggunaan klinis, penelitian, dan pendidikan. Pengertian umum autisme dibahas di artikel ' + a('autisme-adalah', 'autisme adalah') + '.'),
  table('Ringkasan fakta M-CHAT-R/F', ['Aspek', 'Keterangan', 'Sumber'], [
    ['Nama lengkap', 'Modified Checklist for Autism in Toddlers, Revised with Follow-Up', 'Situs resmi M-CHAT'],
    ['Pengembang', 'Robins, Fein, dan Barton (2009)', 'Situs resmi M-CHAT'],
    ['Usia anak', '16 sampai 30 bulan', 'Terjemahan resmi M-CHAT-R/F'],
    ['Bentuk', '20 pertanyaan ya atau tidak, diisi orang tua, ditambah wawancara lanjutan', 'Pedoman penilaian M-CHAT'],
    ['Skor', '0 sampai 2 rendah, 3 sampai 7 sedang, 8 sampai 20 tinggi', 'Pedoman penilaian M-CHAT'],
    ['Biaya', 'Gratis untuk klinis, penelitian, pendidikan; berhak cipta', 'Pedoman penggunaan M-CHAT'],
    ['Bahasa Indonesia', 'Tersedia, diterjemahkan Soetjiningsih dan rekan (2014)', 'Situs resmi M-CHAT'],
  ]),

  '<h2 id="kapan">Kapan skrining M-CHAT dilakukan</h2>',
  p('M-CHAT-R dirancang untuk balita usia 16 sampai 30 bulan. Di luar rentang usia itu, hasil M-CHAT-R tidak bisa ditafsirkan memakai patokan skor resminya, sehingga anak yang lebih besar memerlukan alat skrining atau pemeriksaan lain yang sesuai usianya.'),
  p('CDC mengutip rekomendasi AAP agar semua anak menjalani skrining keterlambatan dan disabilitas perkembangan saat kunjungan kesehatan rutin pada usia 9, 18, dan 30 bulan. Selain itu, semua anak sebaiknya menjalani skrining khusus autisme saat kunjungan usia 18 dan 24 bulan. Skrining tambahan mungkin diperlukan bila anak berisiko tinggi, misalnya memiliki saudara kandung autis, atau bila sudah ada gejala.'),
  diag(`${IMG}/m-chat-jadwal.webp`, 'Diagram tiga kelompok jadwal skrining: skrining perkembangan umum usia 9, 18, dan 30 bulan, skrining khusus autisme usia 18 dan 24 bulan, serta kondisi yang memerlukan skrining tambahan', 'Jadwal skrining perkembangan dan autisme yang dianjurkan AAP, seperti dikutip CDC.'),
  p('CDC juga menekankan pentingnya memantau lebih ketat anak yang berisiko lebih tinggi mengalami masalah perkembangan karena lahir prematur, berat lahir rendah, atau memiliki saudara kandung atau orang tua dengan autisme. Untuk bayi prematur, perhitungan usia perkembangan biasanya memakai usia koreksi, seperti dijelaskan di artikel ' + a('usia-koreksi-bayi-prematur', 'usia koreksi bayi prematur') + '.'),
  p('Skrining sebaiknya tidak dianggap pemeriksaan sekali jalan. Seorang anak bisa lolos skrining usia 18 bulan, lalu menunjukkan tanda baru beberapa bulan kemudian. Karena itu, skrining berkala dipadukan dengan pemantauan milestone sehari-hari oleh orang tua. Gambaran milestone sosial anak ada di artikel ' + a('milestone-sosial-emosional-anak-0-3-tahun', 'milestone sosial emosional anak 0-3 tahun') + '.'),

  '<h2 id="isi">Apa yang ditanyakan M-CHAT</h2>',
  p('M-CHAT-R berisi 20 pertanyaan tentang perilaku anak sehari-hari yang dijawab orang tua dengan ya atau tidak. Pertanyaannya menyangkut hal-hal yang biasanya sudah muncul pada balita yang berkembang tipikal, misalnya apakah anak menunjuk untuk memperlihatkan sesuatu yang menarik, menoleh ketika namanya dipanggil, menirukan orang lain, bermain pura-pura, atau tertarik pada anak lain. Ada juga pertanyaan tentang gerakan atau kepekaan yang tidak biasa.'),
  p('Banyak butir M-CHAT berkaitan dengan perhatian bersama (<em>joint attention</em>), yaitu kemampuan anak berbagi fokus dengan orang lain, misalnya melihat ke arah yang ditunjuk orang tua lalu menatap balik untuk berbagi rasa senang. Kemampuan ini menjadi salah satu tanda awal yang paling sering berbeda pada anak autis, dan dibahas lebih lengkap di artikel ' + a('joint-attention-anak-autis-kenapa-penting', 'joint attention pada anak autis') + '.'),
  p('Kami sengaja tidak menyalin daftar pertanyaan M-CHAT-R/F di artikel ini. Menurut ' + ext(URL_MCHAT_GL, 'pedoman penggunaan resmi') + ', M-CHAT-R/F adalah instrumen berhak cipta. Formulir boleh diunduh gratis, tetapi judul, butir pertanyaan, dan petunjuknya tidak boleh diubah tanpa izin, dan menayangkan ulang formulir di situs web memerlukan perjanjian lisensi. Situs lain dipersilakan menautkan ke situs resmi atau langsung ke berkas unduhan. Orang tua dapat membaca ' + ext(URL_MCHAT_ID, 'terjemahan resmi bahasa Indonesia') + ' yang disediakan situs tersebut.'),
  p('Saat mengisi, jawablah berdasarkan kebiasaan anak sehari-hari, bukan kemampuan yang pernah muncul sekali atau dua kali. Petunjuk di formulir resmi meminta orang tua menjawab sesuai perilaku anak yang biasa. Bila ragu, misalnya anak baru beberapa kali melakukannya, catat contoh nyata perilakunya untuk dibicarakan dengan tenaga kesehatan saat wawancara lanjutan.'),

  '<h2 id="skor">Cara membaca hasil M-CHAT-R/F</h2>',
  p('Penilaian M-CHAT-R dijelaskan di ' + ext(URL_MCHAT_SC, 'halaman penilaian resmi') + '. Untuk sebagian besar butir, jawaban "ya" berarti kemungkinan rendah (0 poin) dan "tidak" berarti kemungkinan lebih tinggi (1 poin). Ada tiga butir yang dinilai terbalik, yaitu butir 2, 5, dan 12, sehingga jawaban "ya" pada butir tersebut justru bernilai 1 poin. Skor total adalah jumlah jawaban yang menunjukkan kemungkinan lebih tinggi, dari 0 sampai 20.'),
  diag(`${IMG}/m-chat-skor.webp`, 'Tabel tiga kategori skor M-CHAT-R: 0 sampai 2 kemungkinan rendah, 3 sampai 7 sedang, dan 8 sampai 20 tinggi, beserta langkah berikutnya', 'Arti skor total M-CHAT-R dan langkah berikutnya, dari pedoman penilaian resmi M-CHAT.'),
  ul([
    '<strong>Skor 0 sampai 2: kemungkinan rendah.</strong> Anak dinyatakan negatif skrining dan tidak perlu wawancara lanjutan. Namun anak tetap dirujuk bila pemantauan perkembangan atau alat lain menunjukkan kemungkinan autisme, dan anak yang belum berusia 2 tahun sebaiknya diskrining ulang pada usia 24 bulan.',
    '<strong>Skor 3 sampai 7: kemungkinan sedang.</strong> Tenaga kesehatan melakukan wawancara lanjutan (M-CHAT-R Follow-Up) hanya untuk butir yang berisiko. Bila setelah itu masih ada 2 butir atau lebih yang berisiko, hasilnya positif, dan anak segera dirujuk untuk intervensi dini dan evaluasi diagnostik.',
    '<strong>Skor 8 sampai 20: kemungkinan tinggi.</strong> Anak dinyatakan positif skrining tanpa perlu wawancara lanjutan, dan segera dirujuk untuk intervensi dini dan evaluasi diagnostik.',
  ]),
  p('Pedoman resmi juga menegaskan bahwa skor harus dihitung dari seluruh butir M-CHAT-R. Cara lama yang hanya memakai sebagian butir (misalnya "best7") sudah tidak dianjurkan. Untuk memudahkan, situs resmi menyediakan templat penilaian dan program penilaian Excel yang bisa diunduh gratis.'),
  diag(`${IMG}/m-chat-dua-tahap.webp`, 'Diagram alur dua tahap M-CHAT-R/F: orang tua menjawab 20 pertanyaan, skor dihitung, wawancara lanjutan untuk skor sedang, hasil skrining, lalu tindak lanjut', 'Alur dua tahap M-CHAT-R/F, dari kuesioner orang tua sampai rujukan, berdasarkan pedoman resmi M-CHAT.'),
  p('Perhatikan bahwa wawancara lanjutan bukan formalitas. Pada tahap ini, tenaga kesehatan menanyakan contoh perilaku yang lebih spesifik untuk setiap butir berisiko. Jawaban "tidak" di formulir bisa berubah setelah orang tua diberi contoh situasi yang lebih jelas, atau sebaliknya. Itulah sebabnya hasil skor sedang tidak boleh langsung disimpulkan positif tanpa wawancara lanjutan.'),

  '<h2 id="akurasi">Seberapa akurat M-CHAT</h2>',
  p('Validasi terbesar M-CHAT-R/F dilaporkan ' + ext(URL_ROBINS, 'Robins dan rekan di jurnal Pediatrics (2014)') + '. Penelitian ini menyaring 16.071 balita saat kunjungan kesehatan rutin usia 18 dan 24 bulan di wilayah metropolitan Atlanta dan Connecticut, Amerika Serikat. Orang tua dari balita yang berisiko mengikuti wawancara lanjutan, lalu anak yang tetap berisiko menjalani evaluasi.'),
  p('Hasilnya, anak dengan skor awal 3 atau lebih dan tetap 2 atau lebih setelah wawancara lanjutan memiliki risiko 47,5 persen didiagnosis autisme dan 94,6 persen memiliki keterlambatan atau masalah perkembangan lain. Artinya, hampir semua anak yang positif skrining memang membutuhkan perhatian, meskipun tidak semuanya autis. Sebagian mungkin mengalami keterlambatan bicara, keterlambatan perkembangan global, atau kondisi lain. Perbedaan keterlambatan perkembangan global dan autisme dibahas di artikel ' + a('apakah-gdd-sama-dengan-autis', 'apakah GDD sama dengan autis') + '.'),
  p('Para peneliti juga menyimpulkan bahwa skor total bekerja lebih baik daripada cara penilaian alternatif, dan merekomendasikan algoritma tiga tingkat risiko yang kini dipakai. Temuan ini menjadi dasar pedoman penilaian resmi di atas.'),
  p('Seperti alat skrining lain, M-CHAT bisa meleset. Sebagian anak autis, terutama yang tandanya lebih ringan atau baru tampak jelas setelah usia 2 tahun, bisa lolos skrining. Karena itu, hasil negatif tidak menggantikan kepekaan orang tua. Bila orang tua tetap merasa ada yang berbeda, AAP mendorong mereka menanyakan kepada dokter skrining apa saja yang sudah dijalani anak dan membicarakan hasilnya.'),

  '<h2 id="indonesia">M-CHAT di Indonesia</h2>',
  p('M-CHAT-R/F sudah memiliki terjemahan resmi bahasa Indonesia yang tersedia di situs pengembangnya. Terjemahan ini dikerjakan oleh Soetjiningsih, Trisna Windiani, Sugitha Adnyana, dan Apik Lestari pada 2014, dan memuat petunjuk penilaian yang sama: risiko rendah untuk skor 0 sampai 2, risiko sedang untuk skor 3 sampai 7 yang dilanjutkan wawancara lanjutan, dan positif bila skor tetap 2 atau lebih setelah wawancara lanjutan.'),
  p('Gambaran penggunaannya pada anak Indonesia dilaporkan dalam ' + ext(URL_PI_MCHAT, 'penelitian Aditya dan rekan di Paediatrica Indonesiana (2021)') + '. Penelitian ini menyaring anak sehat usia 16 sampai 30 bulan di Jakarta, sebagian di poliklinik 20 rumah sakit di lima wilayah Jakarta dan sebagian lewat formulir daring, dengan total 965 anak yang dianalisis. Hasilnya, 811 anak (84,04 persen) berisiko rendah, 120 anak (12,44 persen) berisiko sedang, dan 34 anak (3,52 persen) berisiko tinggi. Jenis kelamin laki-laki menjadi satu-satunya faktor yang secara bermakna berhubungan dengan hasil risiko tinggi.'),
  p('Di Indonesia, pemantauan tumbuh kembang anak bisa dimulai di posyandu, puskesmas, atau dokter anak. Bila ada kekhawatiran tentang perkembangan sosial dan komunikasi, sampaikan secara jelas kepada tenaga kesehatan dan tanyakan apakah skrining autisme perlu dilakukan. Langkah-langkah pemantauan dibahas di artikel ' + a('langkah-langkah-deteksi-dini-tumbuh-kembang-anak', 'langkah deteksi dini tumbuh kembang anak') + '. Perkembangan teknologi skrining berbasis kecerdasan buatan juga dibahas di artikel ' + a('ai-artificial-intelligence-untuk-screening-autisme', 'AI untuk skrining autisme') + '.'),

  '<h2 id="tips">Tips agar hasil skrining lebih bermakna</h2>',
  p('Kuesioner yang singkat tidak berarti boleh diisi asal-asalan. Hasil M-CHAT sangat bergantung pada ketelitian jawaban orang tua, karena alat ini memang dirancang sebagai laporan orang tua. Beberapa kebiasaan berikut membantu agar jawaban benar-benar menggambarkan keseharian anak.'),
  ul([
    '<strong>Pakai formulir dari sumber resmi.</strong> Banyak versi tiruan beredar di internet dengan butir yang diubah atau diterjemahkan ulang. Pedoman resmi melarang perubahan judul, butir, dan petunjuk tanpa izin pengembang, jadi versi yang diubah tidak bisa ditafsirkan memakai patokan skor resmi.',
    '<strong>Isi dalam suasana tenang.</strong> Luangkan waktu, baca setiap pertanyaan sampai selesai, dan bayangkan kebiasaan anak dalam beberapa minggu terakhir, bukan hanya hari itu.',
    '<strong>Libatkan pengasuh lain.</strong> Bila anak sehari-hari diasuh nenek, pengasuh, atau guru PAUD, tanyakan pengamatan mereka. Anak bisa berperilaku berbeda di rumah dan di tempat lain.',
    '<strong>Jangan menjawab berdasarkan harapan.</strong> Wajar bila orang tua ingin anaknya tampak baik-baik saja. Namun jawaban yang terlalu optimistis justru bisa menunda bantuan yang dibutuhkan anak.',
    '<strong>Catat contoh perilaku.</strong> Untuk pertanyaan yang membuat ragu, tulis contoh situasi nyata. Catatan ini sangat berguna saat tenaga kesehatan melakukan wawancara lanjutan.',
    '<strong>Ulangi sesuai jadwal.</strong> Satu kali skrining menangkap gambaran pada satu waktu. Skrining pada usia 18 bulan dan 24 bulan, sesuai anjuran AAP, memberi gambaran yang lebih utuh tentang perkembangan anak.',
  ]),
  p('Satu hal lagi yang sering terlupa: M-CHAT hanya menyaring kemungkinan autisme. Anak tetap perlu dipantau perkembangan bahasa, gerak, dan kemampuan berpikirnya secara umum. Keterlambatan bicara, misalnya, bisa terjadi tanpa autisme dan tetap memerlukan perhatian. Penjelasan tentang keterlambatan bicara ada di artikel ' + a('speech-delay-adalah', 'speech delay adalah') + '.'),
  p('Bagi guru PAUD dan pendidik, hasil skrining sebaiknya tidak dijadikan label bagi anak di kelas. Yang lebih bermanfaat adalah membagikan pengamatan sehari-hari kepada orang tua dengan bahasa yang tenang, lalu mendorong orang tua berkonsultasi dengan tenaga kesehatan bila ada kekhawatiran. Kerja sama sejak dini antara keluarga, sekolah, dan tenaga kesehatan memudahkan anak mendapat dukungan yang tepat.'),

  '<h2 id="setelah">Langkah setelah hasil skrining keluar</h2>',
  p('Apa pun hasilnya, M-CHAT adalah awal percakapan dengan tenaga kesehatan, bukan akhir. Berikut langkah yang dirangkum dari pedoman M-CHAT, AAP, dan CDC.'),
  diag(`${IMG}/m-chat-setelah-skrining.webp`, 'Diagram alur lima langkah setelah skrining: bawa hasil ke dokter, wawancara lanjutan, rujukan ke ahli, intervensi dini, dan pemantauan berkala', 'Langkah setelah hasil skrining M-CHAT keluar, disusun dari pedoman M-CHAT, AAP, dan CDC.'),
  ul([
    '<strong>Bawa formulir dan skornya ke dokter anak.</strong> Hasil yang diisi di rumah perlu ditafsirkan bersama tenaga kesehatan, terutama bila skornya sedang dan memerlukan wawancara lanjutan.',
    '<strong>Minta rujukan bila hasilnya positif.</strong> Pedoman M-CHAT menyebut anak yang positif skrining perlu segera dirujuk untuk evaluasi diagnostik. AAP menyebut evaluasi bisa dilakukan dokter anak atau dirujuk ke dokter anak spesialis tumbuh kembang, psikolog anak, atau ahli autisme lain.',
    '<strong>Mulai intervensi dini tanpa menunggu.</strong> Pedoman M-CHAT merujuk anak yang positif ke intervensi dini sekaligus evaluasi diagnostik, bukan berurutan. CDC juga menekankan bahwa identifikasi dini sebaiknya diikuti evaluasi, diagnosis, dan penanganan termasuk intervensi perkembangan dini. Penjelasannya ada di artikel ' + a('intervensi-dini', 'intervensi dini') + '.',
    '<strong>Siapkan catatan perilaku.</strong> Catatan contoh perilaku, video singkat kegiatan sehari-hari, dan riwayat perkembangan membantu tenaga ahli saat evaluasi. Gambaran proses asesmen ada di artikel ' + a('asesmen-abk', 'asesmen anak berkebutuhan khusus') + '.',
    '<strong>Tetap pantau meski hasilnya negatif.</strong> Skrining ulang pada usia 24 bulan dianjurkan bagi anak yang diskrining sebelum usia 2 tahun, dan pemantauan milestone tetap berjalan.',
  ]),
  p('Menunggu hasil evaluasi bisa terasa berat. Selama masa itu, orang tua tetap bisa mendukung perkembangan anak di rumah: mengajak bicara, bermain bersama, membacakan buku, dan menanggapi setiap usaha anak berkomunikasi. Biaya pemeriksaan psikologis anak di Indonesia dibahas di artikel ' + a('tes-psikolog-anak-bayar-berapa', 'tes psikolog anak bayar berapa') + ', dan bukti tentang manfaat intervensi dini dirangkum di artikel ' + a('systematic-review-intervensi-dini-autisme', 'systematic review intervensi dini autisme') + '.'),
  p('AAP mengingatkan bahwa diagnosis autisme yang lebih awal baik bagi anak dan keluarga, karena dukungan yang dibutuhkan anak bisa dimulai lebih cepat dan orang tua lebih memahami cara anak berpikir dan berkomunikasi. Skrining seperti M-CHAT membantu membuka pintu itu lebih awal.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(mcFaq),
];

articles.push({
  slug: 'm-chat-skrining-autisme',
  titleTag: 'M-CHAT Skrining Autisme: Usia, Skor, dan Langkah Lanjut | YUKA',
  metaDesc: 'M-CHAT skrining autisme untuk balita 16-30 bulan: pengertian M-CHAT-R/F, jadwal skrining 18 dan 24 bulan, cara membaca skor 0-2, 3-7, dan 8-20, akurasi, versi bahasa Indonesia, dan langkah setelah hasil keluar.',
  keywords: 'm-chat screening autis, m-chat, m-chat-r/f, skrining autisme balita, tes autis anak 18 bulan',
  ogTitle: 'M-CHAT Skrining Autisme: Usia, Cara Membaca Skor, dan Langkah Lanjut',
  ogDesc: 'Panduan untuk orang tua: apa itu M-CHAT-R/F, kapan diisi, arti skornya, dan apa yang dilakukan setelah hasil skrining keluar.',
  h1: 'M-CHAT Skrining Autisme: Usia, Cara Membaca Skor, dan Langkah Lanjut',
  crumb: 'M-CHAT Skrining Autisme',
  category: 'Autisme',
  datePublished: '2026-12-29T08:00:00+07:00', dateModified: '2026-12-29T08:00:00+07:00',
  dateDisplay: '29 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/m-chat-skrining-autisme-hero.webp`, w: 1200, h: 900,
    alt: 'Kader posyandu, ibu-ibu, mahasiswa, dan dua anak balita berfoto bersama di depan rumah berpapan nama Posyandu Kalimalang, Desa Tawangargo, Kabupaten Malang',
    caption: 'Kader dan warga di Posyandu Kalimalang, Kabupaten Malang. Di Indonesia, pemantauan tumbuh kembang balita sering dimulai dari posyandu sebelum dirujuk ke puskesmas atau dokter anak.',
    credit: `Foto: <a href="${MC_HERO}" target="_blank" rel="nofollow noopener">Ahmadrizky0102</a> / Wikimedia Commons, <a href="${LIC.CC0}" target="_blank" rel="nofollow noopener">CC0</a>.`,
  },
  bodyHtml: mcBody.join('\n'), faq: mcFaq,
  related: [
    { href: '/artikel/langkah-langkah-deteksi-dini-tumbuh-kembang-anak', title: 'Deteksi Dini Tumbuh Kembang', desc: 'Langkah memantau perkembangan anak.' },
    { href: '/artikel/joint-attention-anak-autis-kenapa-penting', title: 'Joint Attention pada Anak Autis', desc: 'Tanda awal yang sering terlewat.' },
    { href: '/artikel/intervensi-dini', title: 'Intervensi Dini', desc: 'Dukungan sejak usia awal.' },
  ],
  tags: ['Autisme', 'MCHAT', 'DeteksiDini'],
  sources: [
    { url: URL_MCHAT, label: 'Situs resmi M-CHAT (Diana L. Robins): M-CHAT-R/F, alat skrining dua tahap berbasis laporan orang tua' },
    { url: URL_MCHAT_SC, label: 'M-CHAT: Scoring M-CHAT-R/F (butir terbalik 2, 5, 12; skor 0-2, 3-7, 8-20)' },
    { url: URL_MCHAT_GL, label: 'M-CHAT: Guidelines for use (hak cipta, lisensi, tautan diperbolehkan)' },
    { url: URL_MCHAT_ID, label: 'M-CHAT-R/F terjemahan bahasa Indonesia (Soetjiningsih dkk., 2014), usia 16-30 bulan' },
    { url: URL_ROBINS, label: 'Robins dkk. (2014), Pediatrics 133(1):37-45: Validation of the M-CHAT-R/F (16.071 balita; 47,5 dan 94,6 persen)' },
    { url: URL_CDC_SCR, label: 'CDC: Clinical Screening for Autism Spectrum Disorder (rekomendasi AAP 9/18/30 bulan dan 18/24 bulan)' },
    { url: URL_AAP_DX, label: 'AAP HealthyChildren.org: How Is Autism Diagnosed? (skrining semua anak, siapa yang mendiagnosis)' },
    { url: URL_PI_MCHAT, label: 'Aditya dkk. (2021), Paediatrica Indonesiana: skrining M-CHAT-R pada 965 anak usia 16-30 bulan di Jakarta' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 12 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti skrining dan evaluasi oleh tenaga kesehatan.',
});

// ---------------------------------------------------------------------------
// Artikel 3: autisme regresif (30 Des 2026)
// Keyword: "autisme regresif apa itu" (tab Riset Keyword Batch 5, baris 9)
// Hero: foto asli Wikimedia Commons (benda, bukan potret anak). Isi: 4 diagram SVG.
// ---------------------------------------------------------------------------
const URL_TAN21 = 'https://pubmed.ncbi.nlm.nih.gov/33491292/';
const URL_HANSEN08 = 'https://pubmed.ncbi.nlm.nih.gov/18191778/';
const URL_OZ10 = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2923050/';
const URL_BOT19 = 'https://pubmed.ncbi.nlm.nih.gov/30917924/';
const URL_TAYLOR14 = 'https://pubmed.ncbi.nlm.nih.gov/24814559/';
const URL_CDC_AE2 = 'https://www.cdc.gov/act-early/about/index.html';
const URL_CDC_ASD2 = 'https://www.cdc.gov/autism/signs-symptoms/index.html';
const URL_AAP_DX2 = 'https://www.healthychildren.org/English/health-issues/conditions/Autism/Pages/Diagnosing-Autism.aspx';

const rgSections = [
  ['pengertian', 'Apa itu autisme regresif'],
  ['seberapa-sering', 'Seberapa sering regresi terjadi'],
  ['usia', 'Usia munculnya regresi'],
  ['tanda', 'Kemampuan apa yang biasanya hilang'],
  ['pola', 'Regresi tiba-tiba atau perlahan'],
  ['penyebab', 'Apa penyebabnya'],
  ['pembeda', 'Kondisi lain yang juga membuat anak kehilangan kemampuan'],
  ['langkah', 'Yang perlu dilakukan orang tua'],
  ['dukungan', 'Mendampingi anak sehari-hari'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const rgFaq = [
  { q: 'Apa itu autisme regresif?', a: 'Autisme regresif adalah pola munculnya autisme ketika anak yang sebelumnya tampak berkembang sesuai usia kemudian kehilangan kemampuan yang sudah dikuasainya, terutama kemampuan bahasa dan sosial. Dalam penelitian, kondisi ini disebut regresi autistik. Istilah ini menggambarkan cara gejala muncul, bukan jenis autisme yang terpisah dalam kriteria diagnosis.' },
  { q: 'Berapa persen anak autis yang mengalami regresi?', a: 'Meta-analisis Tan dan rekan (2021) yang menggabungkan 75 penelitian dengan 33.014 peserta memperkirakan sekitar 30 persen anak autis mengalami regresi. Angkanya bervariasi menurut definisi: sekitar 20 persen bila yang dihitung hanya kehilangan bahasa, dan sekitar 40 persen bila kehilangan bahasa dan/atau sosial.' },
  { q: 'Pada usia berapa regresi autisme biasanya terjadi?', a: 'Dalam meta-analisis yang sama, rata-rata tertimbang usia mulai regresi adalah 19,8 bulan, yaitu di tahun kedua kehidupan anak. Tinjauan Boterberg dan rekan (2019) juga menyebut regresi secara historis digambarkan terjadi pada tahun kedua.' },
  { q: 'Kemampuan apa saja yang bisa hilang?', a: 'Yang paling sering hilang adalah kemampuan bahasa (misalnya kata-kata yang sudah diucapkan) dan kemampuan sosial (misalnya kontak mata, senyum berbagi, menoleh saat dipanggil). Menurut ringkasan meta-analisis Tan dan rekan, kemampuan motorik biasanya tidak terdampak.' },
  { q: 'Apakah vaksin menyebabkan autisme regresif?', a: 'Tidak ditemukan bukti hubungan tersebut. Meta-analisis Taylor dan rekan (2014) terhadap lima studi kohort dengan 1.256.407 anak dan lima studi kasus kontrol dengan 9.920 anak tidak menemukan hubungan antara vaksinasi, termasuk vaksin MMR, thimerosal, maupun merkuri, dengan autisme atau gangguan spektrum autisme.' },
  { q: 'Apakah anak dengan autisme regresif bisa mendapatkan kembali kemampuannya?', a: 'Perjalanan setiap anak berbeda, dan penelitian yang kami rujuk belum memberi cara meramalkan siapa yang akan memperoleh kembali kemampuannya. Tinjauan Boterberg dan rekan (2019) menyebut hasil penelitian tentang perkembangan anak dengan regresi masih belum konsisten. Yang bisa dilakukan orang tua adalah segera memeriksakan anak dan memulai intervensi dini, karena dukungan yang dimulai lebih awal memberi anak lebih banyak kesempatan berkembang.' },
  { q: 'Apakah kehilangan kemampuan selalu berarti autisme?', a: 'Tidak. Kehilangan kemampuan juga bisa terjadi pada kondisi lain, misalnya gangguan pendengaran, sindrom Rett, atau gangguan saraf tertentu. Karena itu anak yang kehilangan kemampuan perlu diperiksa dokter secara menyeluruh, bukan langsung disimpulkan autis.' },
  { q: 'Kapan orang tua harus segera memeriksakan anak?', a: 'CDC menganjurkan bertindak lebih awal bila anak kehilangan kemampuan yang dulu sudah dimilikinya. Jangan menunggu: bicarakan dengan dokter anak, sampaikan kemampuan apa yang hilang dan sejak kapan, lalu minta pemeriksaan perkembangan dan rujukan bila perlu.' },
];

addDiagram(`${IMG}/autisme-regresif-angka.webp`, svg.grid('Seberapa sering regresi terjadi', 'Meta-analisis Tan dkk. (2021), 75 studi, 33.014 peserta', ['Definisi regresi', 'Perkiraan proporsi'], [
  ['Gabungan semua studi', '30 persen (rentang kepercayaan 27 sampai 32 persen)'],
  ['Studi dengan risiko bias rendah', '27 persen'],
  ['Hanya kehilangan bahasa', '20 persen'],
  ['Kehilangan bahasa dan/atau sosial', '40 persen'],
  ['Rata-rata usia mulai regresi', '19,8 bulan'],
]));
addDiagram(`${IMG}/autisme-regresif-kemampuan.webp`, svg.cards('Kemampuan yang sering hilang', 'Dirangkum dari Tan dkk. (2021), Hansen dkk. (2008), dan Ozonoff dkk. (2010)', [
  { h: 'Bahasa', items: ['Kata yang sudah diucapkan', 'Celoteh yang ditujukan ke orang', 'Menjawab panggilan'] },
  { h: 'Sosial', items: ['Menatap wajah', 'Senyum berbagi', 'Minat bermain bersama'] },
  { h: 'Biasanya tetap', items: ['Kemampuan motorik', 'Duduk, merangkak, berjalan', 'Tetap pantau semua bidang'] },
]));
addDiagram(`${IMG}/autisme-regresif-pembeda.webp`, svg.grid('Kondisi lain yang perlu disingkirkan', 'Pemeriksaan ditentukan dokter sesuai kondisi anak', ['Kondisi', 'Mengapa perlu dicek'], [
  ['Gangguan pendengaran', 'Anak tampak tidak menoleh dan bicaranya mundur'],
  ['Sindrom Rett', 'Kehilangan kemampuan bicara dan penggunaan tangan, terutama anak perempuan'],
  ['Gangguan saraf atau kejang', 'Beberapa kondisi kejang bisa disertai hilangnya kemampuan bahasa'],
  ['Keterlambatan perkembangan global', 'Anak tertinggal di banyak bidang perkembangan sekaligus'],
]));
addDiagram(`${IMG}/autisme-regresif-langkah.webp`, svg.flow('Bila anak kehilangan kemampuan', 'Disusun dari anjuran CDC dan AAP', [
  { h: 'Catat', d: 'Kemampuan apa yang hilang dan sejak kapan.' },
  { h: 'Kumpulkan bukti', d: 'Video lama dan baru membantu dokter.' },
  { h: 'Segera ke dokter', d: 'Jangan menunggu, sampaikan dengan jelas.' },
  { h: 'Pemeriksaan', d: 'Pendengaran, saraf, dan perkembangan.' },
  { h: 'Intervensi dini', d: 'Mulai dukungan sambil menunggu diagnosis.' },
]));

const rgBody = [
  p('<strong>Autisme regresif</strong> adalah pola munculnya autisme ketika anak yang sebelumnya tampak berkembang sesuai usia, misalnya sudah mengucapkan beberapa kata, menatap wajah, dan tersenyum saat diajak bermain, kemudian kehilangan kemampuan tersebut, umumnya pada tahun kedua kehidupannya. Dalam penelitian, kondisi ini disebut regresi autistik. Menurut ' + ext(URL_TAN21, 'meta-analisis Tan dan rekan (2021)') + ' di jurnal <em>Autism Research</em>, sekitar sepertiga anak dengan gangguan spektrum autisme mengalami kehilangan kemampuan seperti ini.'),
  p('Bagi orang tua, pengalaman ini sering terasa sangat membingungkan dan menyakitkan. Anak yang dulu memanggil "mama" tiba-tiba berhenti bicara, atau anak yang dulu senang bermain cilukba seolah tidak lagi tertarik pada orang di sekitarnya. Artikel ini menjelaskan apa itu autisme regresif, seberapa sering terjadi, kemampuan apa yang biasanya hilang, apa yang diketahui tentang penyebabnya, kondisi lain yang perlu disingkirkan, dan langkah yang sebaiknya segera diambil, berdasarkan penelitian dan sumber kesehatan tepercaya.'),
  toc(rgSections),

  '<h2 id="pengertian">Apa itu autisme regresif</h2>',
  p('Secara tradisional, para ahli menggambarkan dua pola awal munculnya autisme. Pada pola pertama, tanda-tanda autisme sudah terlihat sejak awal kehidupan. Pada pola kedua, yang disebut regresi, anak tampak berkembang biasa lalu kehilangan kemampuan yang sudah dikuasainya. ' + ext(URL_BOT19, 'Tinjauan Boterberg dan rekan (2019)') + ' di jurnal <em>Neuroscience and Biobehavioral Reviews</em> menyebut sekitar sepertiga anak autis tampak kehilangan kemampuan yang sudah terbentuk pada tahun kedua kehidupannya.'),
  p('Perlu dipahami, autisme regresif bukan diagnosis tersendiri. Anak yang mengalami regresi tetap didiagnosis gangguan spektrum autisme, sama seperti anak yang tandanya muncul sejak awal. Istilah "regresif" hanya menggambarkan bagaimana gejala tersebut muncul. Tinjauan Boterberg dan rekan bahkan menyimpulkan bahwa penelitian retrospektif belum memberi jawaban jelas apakah regresi merupakan subtipe autisme yang berbeda, dan pembagian lama antara "muncul sejak awal" dan "regresi" tampaknya tidak sepenuhnya cocok dengan temuan penelitian.'),
  p('Sebagai pengingat, ' + ext(URL_CDC_ASD2, 'CDC') + ' menjelaskan autisme sebagai disabilitas perkembangan yang disebabkan perbedaan pada otak, dengan ciri utama kesulitan komunikasi dan interaksi sosial serta perilaku atau minat yang terbatas dan berulang. Ciri-ciri ini sama, baik pada anak dengan pola regresi maupun tanpa regresi. Penjelasan umum tentang autisme tersedia di artikel ' + a('autisme-adalah', 'autisme adalah') + ', dan tingkat dukungan yang dibutuhkan dibahas di artikel ' + a('apa-itu-autisme-level-1-2-3', 'autisme level 1, 2, dan 3') + '.'),
  table('Ringkasan fakta autisme regresif', ['Pertanyaan', 'Jawaban singkat', 'Sumber'], [
    ['Seberapa sering?', 'Sekitar 30 persen anak autis (gabungan 75 studi)', 'Tan dkk., 2021'],
    ['Usia mulai?', 'Rata-rata tertimbang 19,8 bulan', 'Tan dkk., 2021'],
    ['Kemampuan yang hilang?', 'Bahasa dan/atau sosial; motorik biasanya tidak terdampak', 'Tan dkk., 2021'],
    ['Diagnosis terpisah?', 'Tidak; tetap gangguan spektrum autisme', 'Boterberg dkk., 2019'],
    ['Disebabkan vaksin?', 'Tidak ada hubungan menurut meta-analisis lebih dari 1,2 juta anak', 'Taylor dkk., 2014'],
    ['Langkah pertama?', 'Segera bicarakan dengan dokter, jangan menunggu', 'CDC'],
  ]),

  '<h2 id="seberapa-sering">Seberapa sering regresi terjadi</h2>',
  p('Angka kejadian regresi sangat bergantung pada cara mendefinisikannya. Meta-analisis Tan dan rekan menelaah 97 penelitian yang terbit sejak 2010, dan 75 di antaranya dengan total 33.014 peserta memiliki data yang cukup untuk digabungkan. Hasilnya, proporsi gabungan regresi autistik adalah 30 persen, dengan rentang kepercayaan 27 sampai 32 persen. Penulis mencatat bahwa angka ini lebih rendah sedikit dari tinjauan sistematis tahun 2013 yang melaporkan 32 persen.'),
  diag(`${IMG}/autisme-regresif-angka.webp`, 'Tabel proporsi regresi autistik menurut definisi: gabungan 30 persen, studi risiko bias rendah 27 persen, hanya bahasa 20 persen, bahasa dan/atau sosial 40 persen, serta rata-rata usia mulai 19,8 bulan', 'Perkiraan proporsi regresi autistik menurut definisi yang dipakai, dari meta-analisis Tan dan rekan (2021).'),
  p('Variasinya besar. Pada studi dengan risiko bias rendah, angkanya 27 persen. Bila regresi hanya dihitung dari kehilangan bahasa, angkanya sekitar 20 persen, sedangkan bila mencakup kehilangan bahasa dan/atau sosial, angkanya naik menjadi sekitar 40 persen. Para penulis menekankan pentingnya definisi baku regresi autistik dan alat ukur yang bisa dipakai berulang kali sepanjang masa kanak-kanak awal.'),
  p('Temuan serupa terlihat pada ' + ext(URL_HANSEN08, 'studi CHARGE yang dilaporkan Hansen dan rekan (2008)') + ' terhadap anak usia 2 sampai 5 tahun dengan autisme yang dikonfirmasi lewat pemeriksaan baku. Sebanyak 15 persen (50 dari 333 anak) kehilangan kemampuan bahasa sekaligus sosial, sedangkan 41 persen (138 dari 333 anak) kehilangan salah satunya. Para peneliti menyimpulkan bahwa mensyaratkan hilangnya kemampuan bahasa membuat frekuensi regresi tampak jauh lebih kecil dari kenyataannya.'),

  '<h2 id="usia">Usia munculnya regresi</h2>',
  p('Dalam meta-analisis Tan dan rekan, rata-rata tertimbang usia mulai regresi adalah 19,8 bulan, atau sekitar satu tahun delapan bulan. Ini sejalan dengan gambaran klasik yang dikutip Boterberg dan rekan bahwa kehilangan kemampuan biasanya terjadi pada tahun kedua kehidupan. Pada rentang usia inilah banyak anak seharusnya sedang menambah kosakata dan makin aktif berinteraksi, sehingga kemunduran sering lebih mudah disadari keluarga.'),
  p('Meski begitu, penelitian prospektif menunjukkan gambaran yang lebih halus. ' + ext(URL_OZ10, 'Ozonoff dan rekan (2010)') + ' mengikuti 25 bayi yang kemudian didiagnosis autisme dan 25 bayi berkembang tipikal, dengan pemeriksaan pada usia 6, 12, 18, 24, dan 36 bulan. Frekuensi menatap wajah, senyum berbagi, dan celoteh yang ditujukan kepada orang lain sangat mirip di kedua kelompok pada usia 6 bulan, tetapi menurun secara bermakna seiring waktu pada kelompok yang kemudian didiagnosis autisme. Perbedaan antarkelompok sudah bermakna pada usia 12 bulan untuk sebagian besar perilaku yang diamati.'),
  p('Yang menarik, meskipun pemeriksaan berulang mencatat kehilangan kemampuan pada sebagian besar bayi autis dalam studi itu, sebagian besar orang tuanya tidak melaporkan adanya regresi. Para peneliti menyimpulkan bahwa lebih banyak anak mungkin mengalami perjalanan regresif daripada yang selama ini diduga, tetapi metode laporan orang tua kurang mampu menangkapnya. Bagi orang tua, pesan pentingnya: kemunduran tidak selalu dramatis dan bisa terjadi sedikit demi sedikit.'),

  '<h2 id="tanda">Kemampuan apa yang biasanya hilang</h2>',
  p('Ringkasan meta-analisis Tan dan rekan menyebut bahwa laporan orang tua secara retrospektif maupun pengamatan prospektif menunjukkan hilangnya kemampuan bahasa dan/atau sosial, sedangkan kemampuan motorik biasanya tidak terdampak. Berikut contoh kemampuan yang sering dilaporkan hilang.'),
  diag(`${IMG}/autisme-regresif-kemampuan.webp`, 'Diagram tiga kelompok: kemampuan bahasa yang sering hilang, kemampuan sosial yang sering hilang, dan kemampuan motorik yang biasanya tetap', 'Kemampuan yang sering hilang pada regresi autistik, dirangkum dari Tan dkk. (2021), Hansen dkk. (2008), dan Ozonoff dkk. (2010).'),
  ul([
    '<strong>Bahasa.</strong> Kata-kata yang sudah diucapkan tidak lagi dipakai, celoteh berkurang, atau anak berhenti memakai suara untuk memanggil dan meminta. Pada sebagian anak, kata-kata hilang setelah beberapa bulan sempat dipakai.',
    '<strong>Perhatian pada orang.</strong> Anak jarang menatap wajah, tidak lagi tersenyum balik, atau tampak tidak mendengar ketika dipanggil, padahal sebelumnya biasa menoleh.',
    '<strong>Bermain bersama.</strong> Minat pada permainan bergantian seperti cilukba atau tepuk tangan berkurang, dan anak lebih sering bermain sendiri dengan cara yang berulang.',
    '<strong>Berbagi perhatian.</strong> Anak berhenti menunjuk untuk memperlihatkan sesuatu atau tidak lagi melihat ke arah yang ditunjuk orang tua. Kemampuan ini dibahas di artikel ' + a('joint-attention-anak-autis-kenapa-penting', 'joint attention pada anak autis') + '.',
  ]),
  p('Hansen dan rekan juga mencatat bahwa anak dengan regresi memiliki skor komunikasi yang lebih rendah secara bermakna dibandingkan anak autis tanpa kehilangan kemampuan, meski para penulis mengingatkan bahwa arti klinis perbedaan itu belum pasti karena ukuran efeknya kecil. Di luar itu, mereka hanya menemukan sedikit perbedaan perkembangan, demografis, atau medis antara kedua kelompok.'),
  p('Banyak orang tua menyadari regresi lewat kemampuan bicara. Namun perlu diingat, keterlambatan bicara tidak sama dengan kehilangan kemampuan bicara. Anak yang belum pernah bisa bicara berbeda dengan anak yang dulu bisa lalu berhenti. Perbedaan keterlambatan bicara dan autisme dibahas di artikel ' + a('speech-delay-adalah', 'speech delay adalah') + '.'),

  '<h2 id="pola">Regresi tiba-tiba atau perlahan</h2>',
  p('Gambaran regresi yang paling sering diceritakan adalah kemunduran yang cukup jelas dalam beberapa minggu atau bulan. Namun studi prospektif Ozonoff dan rekan menunjukkan banyak bayi mengalami penurunan perilaku sosial secara bertahap, yang tidak selalu disadari sebagai "kehilangan" oleh orang tuanya. Itulah sebabnya para peneliti mendorong pemantauan perkembangan berulang, bukan hanya mengandalkan ingatan orang tua di kemudian hari.'),
  p('Boterberg dan rekan menyarankan agar penelitian mendatang memadukan pendekatan kategoris (ada atau tidak ada regresi) dengan pendekatan dimensional, yaitu melihat seberapa besar dan seberapa cepat perubahan kemampuan terjadi. Dengan kata lain, regresi mungkin lebih tepat dipandang sebagai rentang, mulai dari penurunan halus sampai kehilangan yang nyata, bukan dua kotak terpisah.'),
  p('Untuk keluarga, cara paling praktis menangkap perubahan halus adalah dokumentasi. Foto dan video sehari-hari, catatan kata-kata pertama, serta buku catatan kesehatan anak bisa menjadi bukti berharga ketika dibandingkan dari bulan ke bulan. Pemantauan milestone secara berkala, seperti dijelaskan di artikel ' + a('milestone-sosial-emosional-anak-0-3-tahun', 'milestone sosial emosional anak 0-3 tahun') + ', membantu orang tua melihat apakah anak bertambah, menetap, atau justru berkurang kemampuannya.'),

  '<h2 id="penyebab">Apa penyebabnya</h2>',
  p('Sampai saat ini, penyebab pasti regresi autistik belum diketahui. Tinjauan Boterberg dan rekan membahas berbagai dugaan etiologi dalam penelitian retrospektif, tetapi menyimpulkan bahwa hasilnya belum konsisten dan belum memberi jawaban jelas. Para penulis menekankan perlunya definisi dan metode penelitian yang lebih sistematis.'),
  p('Satu hal yang sudah diteliti secara luas adalah dugaan hubungan dengan vaksin, karena regresi sering terjadi pada usia yang berdekatan dengan jadwal imunisasi. ' + ext(URL_TAYLOR14, 'Meta-analisis Taylor dan rekan (2014)') + ' di jurnal <em>Vaccine</em> menggabungkan lima studi kohort dengan 1.256.407 anak dan lima studi kasus kontrol dengan 9.920 anak. Data kohort tidak menunjukkan hubungan antara vaksinasi dan autisme maupun gangguan spektrum autisme, dan tidak ada hubungan dengan vaksin MMR, thimerosal, atau merkuri. Data kasus kontrol juga tidak menemukan bukti peningkatan risiko.'),
  p('Kedekatan waktu antara dua peristiwa tidak berarti yang satu menyebabkan yang lain. Usia 12 sampai 24 bulan adalah masa ketika banyak tanda autisme mulai tampak jelas, sekaligus masa banyak jadwal kesehatan anak. Bagi orang tua yang sedang mencari jawaban, rasa bersalah sering muncul. Penting untuk diingat bahwa regresi bukan akibat salah asuh dan bukan akibat sesuatu yang dilakukan atau tidak dilakukan orang tua. Pembahasan faktor yang diteliti dalam penyebab autisme ada di artikel ' + a('apa-penyebab-autis-pada-anak', 'apa penyebab autis pada anak') + ' dan ' + a('penyebab-autisme-penelitian-genetik-terbaru', 'penelitian genetik terbaru tentang autisme') + '.'),

  '<h2 id="pembeda">Kondisi lain yang juga membuat anak kehilangan kemampuan</h2>',
  p('Kehilangan kemampuan pada balita tidak selalu berarti autisme. Ada beberapa kondisi lain yang perlu disingkirkan oleh dokter, sehingga anak yang mengalami kemunduran sebaiknya diperiksa secara menyeluruh. Pemeriksaan apa yang dibutuhkan ditentukan dokter sesuai gejala dan riwayat anak.'),
  diag(`${IMG}/autisme-regresif-pembeda.webp`, 'Tabel empat kondisi yang perlu disingkirkan saat anak kehilangan kemampuan: gangguan pendengaran, sindrom Rett, gangguan saraf atau kejang, dan keterlambatan perkembangan global', 'Kondisi lain yang perlu dipertimbangkan dokter saat anak kehilangan kemampuan.'),
  ul([
    '<strong>Gangguan pendengaran.</strong> Anak yang pendengarannya menurun bisa tampak tidak menoleh saat dipanggil dan bicaranya mundur. Pemeriksaan pendengaran hampir selalu menjadi bagian dari evaluasi. Jenis gangguan pendengaran dibahas di artikel ' + a('gangguan-pendengaran-konduktif-vs-sensorineural', 'gangguan pendengaran konduktif dan sensorineural') + '.',
    '<strong>Sindrom Rett.</strong> Kondisi genetik yang terutama terjadi pada anak perempuan, ditandai kehilangan kemampuan bicara dan penggunaan tangan setelah periode perkembangan yang tampak normal. Penjelasannya ada di artikel ' + a('sindrom-rett', 'sindrom Rett') + '.',
    '<strong>Gangguan saraf dan kejang.</strong> Beberapa kondisi kejang dapat disertai hilangnya kemampuan bahasa, sehingga dokter mungkin menyarankan pemeriksaan saraf bila ada tanda yang mengarah ke sana.',
    '<strong>Keterlambatan perkembangan lain.</strong> Anak dengan keterlambatan perkembangan global juga bisa tampak tertinggal di banyak bidang. Bedanya dengan autisme dibahas di artikel ' + a('apakah-gdd-sama-dengan-autis', 'apakah GDD sama dengan autis') + '.',
  ]),
  p('Karena banyaknya kemungkinan ini, orang tua tidak perlu menebak sendiri. Peran orang tua adalah menyadari perubahan, mencatatnya, dan segera membawanya ke tenaga kesehatan. Diagnosis menjadi tugas dokter dan tim ahli.'),

  '<h2 id="langkah">Yang perlu dilakukan orang tua</h2>',
  p(ext(URL_CDC_AE2, 'CDC') + ' melalui program Learn the Signs. Act Early. menegaskan bahwa orang tua paling mengenal anaknya, dan menganjurkan bertindak lebih awal bila anak belum mencapai milestone, kehilangan kemampuan yang dulu sudah dimilikinya, atau orang tua punya kekhawatiran lain. Kehilangan kemampuan termasuk tanda yang secara tegas disebut sebagai alasan untuk segera bertindak.'),
  diag(`${IMG}/autisme-regresif-langkah.webp`, 'Diagram alur lima langkah bila anak kehilangan kemampuan: catat, kumpulkan bukti video, segera ke dokter, pemeriksaan pendengaran saraf dan perkembangan, serta intervensi dini', 'Langkah yang sebaiknya segera diambil bila anak kehilangan kemampuan, disusun dari anjuran CDC dan AAP.'),
  ul([
    '<strong>Catat perubahan.</strong> Tuliskan kemampuan apa yang hilang, kapan pertama kali disadari, dan apakah ada peristiwa yang bersamaan, seperti sakit, pindah rumah, atau kelahiran adik.',
    '<strong>Kumpulkan video.</strong> Video lama saat anak masih melakukan kemampuan tersebut dan video terbaru sangat membantu dokter melihat perubahan secara langsung.',
    '<strong>Segera ke dokter anak.</strong> Jangan menunggu kemampuan kembali sendiri. Sampaikan dengan jelas bahwa anak kehilangan kemampuan, bukan hanya terlambat.',
    '<strong>Ikuti pemeriksaan lanjutan.</strong> ' + ext(URL_AAP_DX2, 'AAP') + ' menjelaskan diagnosis autisme memerlukan tes dan pengamatan perilaku khusus serta informasi dari keluarga, dan dokter anak dapat merujuk ke dokter anak spesialis tumbuh kembang, psikolog anak, atau ahli autisme lain. Skrining seperti ' + a('m-chat-skrining-autisme', 'M-CHAT') + ' bisa menjadi salah satu langkah awal pada usia 16 sampai 30 bulan.',
    '<strong>Mulai intervensi dini.</strong> Dukungan perkembangan sebaiknya dimulai sesegera mungkin, tanpa menunggu semua pemeriksaan selesai. Penjelasannya ada di artikel ' + a('intervensi-dini', 'intervensi dini') + '.',
  ]),
  p('Di rumah, teruskan interaksi yang hangat meski anak tampak kurang merespons: ajak bicara dengan kalimat pendek, tirukan suara dan gerakannya, ikuti minatnya saat bermain, dan beri jeda agar anak punya kesempatan merespons. Langkah pemantauan perkembangan di Indonesia dibahas di artikel ' + a('langkah-langkah-deteksi-dini-tumbuh-kembang-anak', 'langkah deteksi dini tumbuh kembang anak') + ', dan pilihan layanan di Yogyakarta ada di artikel ' + a('klinik-tumbuh-kembang-anak-yogyakarta', 'klinik tumbuh kembang anak Yogyakarta') + '.'),
  p('Menghadapi kemunduran anak bukan hal mudah. Orang tua juga perlu dukungan, baik dari keluarga, komunitas orang tua anak berkebutuhan khusus, maupun tenaga profesional. Semakin cepat kebutuhan anak dikenali, semakin cepat pula ia mendapat dukungan yang tepat untuk tumbuh sesuai potensinya.'),

  '<h2 id="dukungan">Mendampingi anak sehari-hari</h2>',
  p('Masa antara menyadari kemunduran dan mendapat diagnosis sering terasa panjang. Selama menunggu, ada banyak hal yang tetap bisa dilakukan keluarga untuk mendukung anak. Yang paling penting, terus hadir dan terhubung dengan anak, meski responsnya berkurang dibanding sebelumnya.'),
  ul([
    '<strong>Ikuti minat anak.</strong> Bila anak sedang tertarik pada benda tertentu, ikut bermain dengan benda itu, lalu beri komentar singkat tentang apa yang ia lakukan. Cara ini membuka peluang interaksi tanpa memaksa.',
    '<strong>Gunakan bahasa sederhana.</strong> Pakai kalimat pendek dan ulangi kata-kata kunci dalam kegiatan sehari-hari, misalnya saat makan, mandi, dan berpakaian.',
    '<strong>Beri waktu menunggu.</strong> Setelah bertanya atau mengajak, beri jeda beberapa detik agar anak punya kesempatan merespons dengan cara apa pun, misalnya menatap, menunjuk, atau bersuara.',
    '<strong>Jaga rutinitas.</strong> Rutinitas yang teratur membantu anak merasa aman dan memudahkan orang tua mengamati perubahan dari hari ke hari. Jadwal bergambar bisa membantu, seperti dijelaskan di artikel ' + a('jadwal-visual-anak-autis', 'jadwal visual anak autis') + '.',
    '<strong>Rayakan kemajuan kecil.</strong> Satu kata yang muncul kembali, satu tatapan, atau satu senyum balasan layak dihargai. Kemajuan sering datang bertahap.',
  ]),
  p('Orang tua juga perlu menjaga dirinya sendiri. Rasa sedih, bingung, atau menyalahkan diri sendiri adalah reaksi yang wajar ketika anak kehilangan kemampuan yang dulu dimilikinya. Berbagi cerita dengan pasangan, keluarga, atau sesama orang tua anak berkebutuhan khusus bisa meringankan beban. Bila beban terasa terlalu berat, tidak ada salahnya berkonsultasi dengan psikolog. Tips mendampingi anak autis tersedia di artikel ' + a('tips-mendampingi-anak-autis', 'tips mendampingi anak autis') + '.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(rgFaq),
];

const RG_HERO = 'https://commons.wikimedia.org/wiki/File:Baby_toys.jpg';
articles.push({
  slug: 'autisme-regresif',
  titleTag: 'Autisme Regresif: Pengertian, Usia, Tanda, dan Langkah | YUKA',
  metaDesc: 'Autisme regresif adalah pola autisme ketika anak kehilangan kemampuan bahasa atau sosial yang sudah dikuasai. Simak seberapa sering terjadi (sekitar 30 persen), usia rata-rata 19,8 bulan, tanda, kondisi pembeda, dan langkah bagi orang tua.',
  keywords: 'autisme regresif, autisme regresif apa itu, regresi autisme, anak autis kehilangan kemampuan bicara, regressive autism',
  ogTitle: 'Autisme Regresif: Pengertian, Usia Muncul, Tanda, dan Langkah Orang Tua',
  ogDesc: 'Panduan untuk orang tua: memahami regresi autistik, mengenali kemampuan yang hilang, dan langkah yang perlu segera diambil.',
  h1: 'Autisme Regresif: Pengertian, Usia Muncul, Tanda, dan Langkah Orang Tua',
  crumb: 'Autisme Regresif',
  category: 'Autisme',
  datePublished: '2026-12-30T08:00:00+07:00', dateModified: '2026-12-30T08:00:00+07:00',
  dateDisplay: '30 Desember 2026', readTime: '15 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/autisme-regresif-hero.webp`, w: 1200, h: 900,
    alt: 'Aneka mainan bayi di atas kain gelap: cermin kain berbentuk apel, buku kain bergambar, gelas susun, bola berlubang hijau, boneka tangan dinosaurus, dan mainan gigitan',
    caption: 'Mainan bayi seperti cermin, buku kain, dan gelas susun sering menjadi sarana anak menunjukkan kemampuan sosial dan bahasanya. Mengamati cara anak bermain dari waktu ke waktu membantu orang tua menyadari bila ada kemampuan yang berkurang.',
    credit: `Foto: <a href="${RG_HERO}" target="_blank" rel="nofollow noopener">Mvolz</a> / Wikimedia Commons, <a href="${LIC.CC0}" target="_blank" rel="nofollow noopener">CC0</a>.`,
  },
  bodyHtml: rgBody.join('\n'), faq: rgFaq,
  related: [
    { href: '/artikel/m-chat-skrining-autisme', title: 'M-CHAT Skrining Autisme', desc: 'Skrining autisme untuk balita.' },
    { href: '/artikel/sindrom-rett', title: 'Sindrom Rett', desc: 'Kondisi lain dengan kehilangan kemampuan.' },
    { href: '/artikel/intervensi-dini', title: 'Intervensi Dini', desc: 'Dukungan sejak usia awal.' },
  ],
  tags: ['Autisme', 'Regresi', 'DeteksiDini'],
  sources: [
    { url: URL_TAN21, label: 'Tan dkk. (2021), Autism Research 14(3):582-598: meta-analisis prevalensi dan usia mulai regresi (30 persen, 19,8 bulan)' },
    { url: URL_HANSEN08, label: 'Hansen dkk. (2008), Ambulatory Pediatrics: regresi dalam studi CHARGE (15 dan 41 persen)' },
    { url: URL_OZ10, label: 'Ozonoff dkk. (2010), JAACAP: studi prospektif munculnya tanda awal autisme' },
    { url: URL_BOT19, label: 'Boterberg dkk. (2019), Neuroscience and Biobehavioral Reviews: tinjauan kritis regresi pada ASD' },
    { url: URL_TAYLOR14, label: 'Taylor dkk. (2014), Vaccine: meta-analisis vaksin dan autisme' },
    { url: URL_CDC_AE2, label: 'CDC: Learn the Signs. Act Early. (bertindak lebih awal bila anak kehilangan kemampuan)' },
    { url: URL_CDC_ASD2, label: 'CDC: Signs and Symptoms of Autism Spectrum Disorder' },
    { url: URL_AAP_DX2, label: 'AAP HealthyChildren.org: How Is Autism Diagnosed?' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 12 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter atau psikolog.',
});

// ---------------------------------------------------------------------------
// Artikel 4: hidroterapi anak cerebral palsy (31 Des 2026)
// Keyword: "hydrotherapy anak cerebral palsy" (tab Riset Keyword Batch 4, baris 152)
// Hero: foto asli Wikimedia Commons (perlengkapan kolam, bukan potret anak). Isi: 4 diagram SVG.
// ---------------------------------------------------------------------------
const URL_PAULUKA = 'https://pubmed.ncbi.nlm.nih.gov/39688349/';
const URL_TAO = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12151372/';
const URL_XIANG = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11606126/';
const URL_GORTER = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3228376/';
const URL_CDC_CP = 'https://www.cdc.gov/cerebral-palsy/data-research/index.html';
const URL_CDC_CP_DATA = 'https://archive.cdc.gov/www_cdc_gov/ncbddd/cp/data.html';
const HT_HERO = 'https://commons.wikimedia.org/wiki/File:Pool_Toys_(1333043384).jpg';

const htSections = [
  ['pengertian', 'Apa itu hidroterapi untuk cerebral palsy'],
  ['cara-kerja', 'Mengapa latihan di air bisa membantu'],
  ['bentuk', 'Bentuk hidroterapi yang diteliti'],
  ['bukti', 'Apa kata penelitian'],
  ['cocok', 'Siapa yang bisa mendapat manfaat'],
  ['keamanan', 'Keamanan dan hal yang perlu diperhatikan'],
  ['air-darat', 'Memadukan latihan air dan darat'],
  ['memulai', 'Cara memulai hidroterapi'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const htFaq = [
  { q: 'Apa itu hidroterapi untuk anak cerebral palsy?', a: 'Hidroterapi atau terapi akuatik adalah latihan dan terapi fisik yang dilakukan di dalam air, biasanya di kolam, untuk membantu anak dengan cerebral palsy melatih gerak tubuh. Dalam penelitian, bentuknya beragam, mulai dari fisioterapi akuatik, metode Halliwick, latihan renang, sampai latihan berjalan di air.' },
  { q: 'Apakah hidroterapi efektif untuk anak cerebral palsy?', a: 'Penelitian menunjukkan manfaat yang kecil sampai sedang untuk kemampuan motorik kasar. Meta-analisis Tao dan rekan (2025) terhadap 16 uji acak menemukan hidroterapi lebih baik daripada perawatan konvensional untuk motorik kasar, terutama pada program lebih dari 10 minggu. Namun meta-analisis Pauluka dan rekan (2025) menilai kualitas buktinya rendah dan menyimpulkan latihan di air sebanding dengan latihan di darat.' },
  { q: 'Apakah hidroterapi bisa menggantikan fisioterapi biasa?', a: 'Sebaiknya tidak. Bukti yang ada menunjukkan latihan di air sebanding dengan latihan di darat, bukan jauh lebih unggul. Para peneliti menyarankan studi lanjutan tentang kombinasi latihan air dan darat. Dalam praktik, hidroterapi lebih tepat dipandang sebagai pelengkap program fisioterapi yang disusun terapis.' },
  { q: 'Berapa lama hidroterapi perlu dilakukan agar terasa manfaatnya?', a: 'Dalam meta-analisis Tao dan rekan (2025), program yang berlangsung lebih dari 10 minggu dikaitkan dengan perbaikan motorik kasar yang bermakna, sedangkan program 10 minggu atau kurang tidak menunjukkan efek bermakna. Frekuensi dan lamanya sesi tetap sebaiknya ditentukan bersama terapis.' },
  { q: 'Mulai usia berapa anak cerebral palsy bisa hidroterapi?', a: 'Penelitian yang dirangkum Pauluka dan rekan (2025) melibatkan anak usia 2 sampai 18 tahun, dan Tao dan rekan (2025) menemukan manfaat yang konsisten pada anak usia 6 tahun ke bawah maupun di atas 6 tahun. Kesiapan tiap anak berbeda, jadi keputusan sebaiknya diambil bersama dokter dan fisioterapis.' },
  { q: 'Apakah hidroterapi aman untuk anak cerebral palsy yang mengalami kejang?', a: 'Kegiatan di air memerlukan kehati-hatian ekstra bagi anak yang pernah kejang. Data CDC tahun 2010 menunjukkan sekitar 42 persen anak dengan cerebral palsy juga mengalami epilepsi. Diskusikan dengan dokter sebelum memulai, pastikan kejang terkontrol sesuai penilaian dokter, dan pastikan anak selalu didampingi satu lawan satu oleh terapis atau pendamping terlatih di dalam air.' },
  { q: 'Apakah berenang biasa sama dengan hidroterapi?', a: 'Tidak persis sama. Hidroterapi disusun dan dipandu terapis dengan tujuan latihan tertentu, sedangkan berenang adalah aktivitas fisik atau rekreasi. Keduanya bisa bermanfaat. Gorter dan Currie (2011) mencatat berenang termasuk aktivitas fisik yang paling sering dilaporkan pada anak dan remaja dengan cerebral palsy.' },
  { q: 'Apakah hidroterapi membantu mengurangi kekakuan otot?', a: 'Tinjauan Xiang dan rekan (2024) menyebut sifat khusus air dapat membantu mengurangi spastisitas, meningkatkan rentang gerak, dan menambah kekuatan otot. Namun dalam meta-analisis Tao dan rekan (2025), perubahan tonus otot tidak bermakna secara statistik. Artinya, manfaat terhadap kekakuan otot belum terbukti kuat.' },
];

addDiagram(`${IMG}/hidroterapi-cp-manfaat-air.webp`, svg.cards('Mengapa air membantu latihan', 'Dirangkum dari Gorter dan Currie (2011) serta Xiang dkk. (2024)', [
  { h: 'Daya apung', items: ['Mengurangi beban tubuh', 'Gerakan terasa lebih ringan', 'Anak bisa mencoba posisi baru'] },
  { h: 'Tahanan air', items: ['Melatih kekuatan otot', 'Gerakan lebih terkontrol', 'Beban bertambah sesuai kecepatan'] },
  { h: 'Suasana bermain', items: ['Latihan terasa seperti main', 'Motivasi anak meningkat', 'Ruang bergerak lebih bebas'] },
]));
addDiagram(`${IMG}/hidroterapi-cp-bukti.webp`, svg.grid('Ringkasan bukti penelitian', 'Tiga tinjauan terbaru tentang terapi akuatik dan cerebral palsy', ['Penelitian', 'Cakupan', 'Temuan utama'], [
  ['Pauluka dkk., 2025', '15 uji acak, 369 anak usia 2 sampai 18 tahun', 'Bukti kualitas rendah; latihan air sebanding dengan latihan darat'],
  ['Tao dkk., 2025', '16 uji acak, hidroterapi vs perawatan konvensional', 'Motorik kasar membaik; program lebih dari 10 minggu lebih jelas'],
  ['Xiang dkk., 2024', '18 artikel, cerebral palsy spastik', 'Motorik kasar, jalan, kekuatan otot, kualitas hidup membaik'],
]));
addDiagram(`${IMG}/hidroterapi-cp-keamanan.webp`, svg.cards('Keamanan sebelum dan saat terapi', 'Hal yang perlu dibicarakan dengan dokter dan terapis', [
  { h: 'Sebelum mulai', items: ['Konsultasi dokter anak', 'Bahas riwayat kejang', 'Cek luka kulit dan infeksi'] },
  { h: 'Saat di kolam', items: ['Pendampingan satu lawan satu', 'Terapis terlatih di air', 'Kolam bersih dan aman'] },
  { h: 'Setelah sesi', items: ['Perhatikan kelelahan', 'Keringkan dan hangatkan tubuh', 'Catat perubahan anak'] },
]));
addDiagram(`${IMG}/hidroterapi-cp-langkah.webp`, svg.flow('Langkah memulai hidroterapi', 'Disusun dari temuan penelitian dan praktik rehabilitasi', [
  { h: 'Konsultasi', d: 'Dokter rehabilitasi medik atau dokter anak.' },
  { h: 'Tentukan tujuan', d: 'Misalnya berjalan, keseimbangan, atau kebugaran.' },
  { h: 'Cari terapis', d: 'Fisioterapis yang berpengalaman di air.' },
  { h: 'Jalankan rutin', d: 'Program cukup panjang, dipadukan latihan darat.' },
  { h: 'Evaluasi', d: 'Ukur kemajuan bersama terapis secara berkala.' },
]));

const htBody = [
  p('<strong>Hidroterapi untuk anak cerebral palsy</strong> adalah latihan dan terapi fisik yang dilakukan di dalam air, biasanya di kolam, untuk membantu anak melatih kemampuan gerak kasar, kekuatan otot, dan kebugaran dengan memanfaatkan daya apung dan tahanan air. Menurut ' + ext(URL_TAO, 'meta-analisis Tao dan rekan (2025)') + ' di jurnal <em>PLOS One</em>, hidroterapi merupakan terapi yang populer bagi anak dengan cerebral palsy dan gangguan neuromotor lain, meskipun efektivitasnya dibandingkan metode fisioterapi lain masih diperdebatkan.'),
  p('Banyak orang tua tertarik pada terapi air karena anak tampak lebih bebas bergerak dan lebih gembira di kolam. Pertanyaannya, seberapa besar manfaatnya, apakah bisa menggantikan fisioterapi biasa, dan apa saja yang perlu diperhatikan agar aman? Artikel ini merangkum bukti penelitian terbaru tentang hidroterapi atau terapi akuatik untuk anak dengan cerebral palsy, lengkap dengan panduan memulainya.'),
  toc(htSections),

  '<h2 id="pengertian">Apa itu hidroterapi untuk cerebral palsy</h2>',
  p('Cerebral palsy adalah sekelompok gangguan gerak dan postur akibat kelainan atau cedera pada otak yang sedang berkembang. Tao dan rekan menggambarkannya sebagai disabilitas yang disebabkan malformasi atau cedera otak yang terjadi sejak masa kehamilan sampai masa bayi. ' + ext(URL_CDC_CP, 'CDC') + ' menyebut cerebral palsy sebagai disabilitas motorik yang paling umum pada masa kanak-kanak. Penjelasan lengkap tentang kondisi ini ada di artikel ' + a('cerebral-palsy-adalah', 'cerebral palsy adalah') + '.'),
  p('Hidroterapi, yang dalam literatur juga disebut terapi akuatik (<em>aquatic therapy</em>), memindahkan sebagian latihan fisioterapi ke dalam air. Anak melakukan gerakan, latihan keseimbangan, latihan berjalan, atau aktivitas renang yang disesuaikan dengan kemampuannya, dengan pendampingan terapis. Tujuannya tetap sama dengan fisioterapi di darat: meningkatkan kemampuan gerak fungsional agar anak lebih mandiri dalam kegiatan sehari-hari.'),
  p('Di dalam tinjauan Pauluka dan rekan (2025), latihan berbasis air dikelompokkan menjadi fisioterapi akuatik, metode Halliwick, latihan renang, serta latihan berjalan dan latihan fisik lain di air. Setiap bentuk punya penekanan berbeda, dan bukti penelitiannya pun tidak sama, seperti dijelaskan di bagian berikutnya.'),
  table('Ringkasan fakta hidroterapi untuk cerebral palsy', ['Pertanyaan', 'Jawaban singkat', 'Sumber'], [
    ['Untuk siapa diteliti?', 'Anak dan remaja usia 2 sampai 18 tahun, sebagian besar bisa berjalan', 'Pauluka dkk., 2025'],
    ['Manfaat utama?', 'Perbaikan motorik kasar dengan efek kecil sampai sedang', 'Tao dkk., 2025; Pauluka dkk., 2025'],
    ['Dibanding latihan darat?', 'Sebanding; fisioterapi akuatik sedikit lebih baik dengan bukti kualitas rendah', 'Pauluka dkk., 2025'],
    ['Lama program?', 'Lebih dari 10 minggu lebih jelas manfaatnya', 'Tao dkk., 2025'],
    ['Keseimbangan dan tonus otot?', 'Belum bermakna secara statistik', 'Tao dkk., 2025'],
    ['Perlu perhatian khusus?', 'Sekitar 42 persen anak CP juga epilepsi (data 2010)', 'CDC'],
  ]),

  '<h2 id="cara-kerja">Mengapa latihan di air bisa membantu</h2>',
  p('Air memiliki sifat fisik yang membuatnya berbeda dari latihan di lantai. ' + ext(URL_XIANG, 'Tinjauan Xiang dan rekan (2024)') + ' di jurnal <em>European Journal of Medical Research</em> menyebut terapi akuatik dapat membantu mengurangi spastisitas, meningkatkan rentang gerak, dan menambah kekuatan otot berkat sifat-sifat khusus air.'),
  diag(`${IMG}/hidroterapi-cp-manfaat-air.webp`, 'Diagram tiga alasan air membantu latihan: daya apung yang mengurangi beban tubuh, tahanan air yang melatih kekuatan, dan suasana bermain yang meningkatkan motivasi', 'Tiga alasan latihan di air dapat membantu anak dengan cerebral palsy, dirangkum dari Gorter dan Currie (2011) serta Xiang dan rekan (2024).'),
  p('Daya apung mengurangi beban tubuh yang harus ditopang anak. Anak yang di darat kesulitan berdiri atau melangkah tanpa bantuan bisa mencoba posisi dan gerakan baru di air dengan risiko jatuh yang lebih kecil. Inilah sebabnya ' + ext(URL_GORTER, 'Gorter dan Currie (2011)') + ' di <em>International Journal of Pediatrics</em> menyebut program latihan air mungkin sangat bermanfaat bagi anak dan remaja dengan keterbatasan gerak yang berat, ketika aktivitas fisik di darat sulit dilakukan.'),
  p('Di sisi lain, air juga memberi tahanan pada setiap gerakan. Tahanan ini bisa dimanfaatkan terapis sebagai beban latihan untuk menguatkan otot. Selain itu, suasana di kolam sering terasa seperti bermain, sehingga anak lebih termotivasi mengikuti latihan yang berulang-ulang. Xiang dan rekan juga menyimpulkan bahwa terapi akuatik dapat meningkatkan kemampuan komunikasi sosial anak dengan cerebral palsy spastik, di samping fungsi motoriknya.'),
  p('Latihan di air juga memberi kesempatan anak bergerak aktif, yang penting bagi kebugaran jantung dan paru. Dalam tinjauannya, Xiang dan rekan menemukan bahwa bentuk latihan aerobik adalah jenis terapi akuatik yang paling sering dipakai, dan terapi akuatik dapat meningkatkan fungsi kardiopulmoner anak dengan cerebral palsy spastik.'),

  '<h2 id="bentuk">Bentuk hidroterapi yang diteliti</h2>',
  p('Tidak semua terapi air sama. Berikut bentuk-bentuk yang muncul dalam penelitian, sesuai pengelompokan Pauluka dan rekan.'),
  ul([
    '<strong>Fisioterapi akuatik.</strong> Latihan terapeutik yang dirancang fisioterapis dan dilakukan di air, misalnya latihan penguatan, peregangan, keseimbangan, dan perubahan posisi. Dalam meta-analisis Pauluka dan rekan, bentuk inilah yang menunjukkan hasil motorik kasar sedikit lebih baik dibanding latihan di darat.',
    '<strong>Metode Halliwick.</strong> Pendekatan yang mengajarkan kemampuan menyesuaikan diri dan mengendalikan tubuh di air secara bertahap. Pauluka dan rekan tidak menemukan perbedaan bermakna antara Halliwick dan latihan di darat untuk motorik kasar.',
    '<strong>Latihan renang.</strong> Program berenang yang disesuaikan untuk anak. Hasil untuk motorik kasar juga tidak berbeda bermakna dari latihan di darat menurut meta-analisis yang sama, meski berenang tetap bermanfaat sebagai aktivitas fisik.',
    '<strong>Latihan berjalan dan latihan fisik lain di air.</strong> Misalnya latihan melangkah di kolam dangkal atau latihan aerobik. Gorter dan Currie mencatat sebagian besar studi setelah 2005 berfokus pada latihan aerobik di air pada anak dan remaja dengan kemampuan fungsi yang lebih baik.',
  ]),
  p('Perbedaan ini penting bagi orang tua. Mengajak anak berenang di kolam umum tentu menyenangkan dan sehat, tetapi berbeda dengan sesi fisioterapi akuatik yang punya tujuan latihan terukur. Keduanya bisa saling melengkapi.'),

  '<h2 id="bukti">Apa kata penelitian</h2>',
  p('Penelitian tentang terapi akuatik untuk cerebral palsy terus bertambah, tetapi kualitasnya beragam. Berikut ringkasan tiga tinjauan terbaru.'),
  diag(`${IMG}/hidroterapi-cp-bukti.webp`, 'Tabel ringkasan tiga tinjauan penelitian: Pauluka dan rekan 2025, Tao dan rekan 2025, serta Xiang dan rekan 2024, dengan cakupan dan temuan utamanya', 'Ringkasan tiga tinjauan terbaru tentang terapi akuatik untuk anak dengan cerebral palsy.'),
  p('<strong>Pauluka dan rekan (2025).</strong> ' + ext(URL_PAULUKA, 'Tinjauan sistematis dan meta-analisis di jurnal Child: Care, Health and Development') + ' ini membandingkan latihan di air dengan latihan di darat. Penelitian ini mencakup 15 studi dengan 369 anak usia 2 sampai 18 tahun, sebagian besar bisa berjalan dan memiliki cerebral palsy spastik hemiparesis atau diparesis. Bukti berkualitas rendah menunjukkan fisioterapi akuatik menghasilkan fungsi motorik kasar yang lebih tinggi daripada latihan di darat, dengan efek kecil (empat uji, 93 anak). Tidak ada perbedaan bermakna untuk Halliwick maupun latihan renang. Para penulis menyimpulkan bahwa karena risiko bias yang tinggi, ketidaktepatan, dan inkonsistensi, latihan di air dapat dianggap sebanding dengan latihan di darat.'),
  p('<strong>Tao dan rekan (2025).</strong> Meta-analisis ini mencakup 16 uji acak yang membandingkan hidroterapi dengan perawatan konvensional. Hasilnya, hidroterapi secara bermakna memperbaiki fungsi motorik kasar, dengan efek yang konsisten pada anak usia 6 tahun ke bawah maupun di atas 6 tahun. Analisis berdasarkan lama program menunjukkan bahwa program lebih dari 10 minggu dikaitkan dengan perbaikan bermakna, sedangkan program 10 minggu atau kurang tidak menunjukkan efek bermakna. Hidroterapi juga menunjukkan kecenderungan positif pada motorik halus, tetapi tidak ada perbaikan bermakna pada keseimbangan maupun tonus otot.'),
  p('<strong>Xiang dan rekan (2024).</strong> Tinjauan cakupan ini menganalisis 18 artikel tentang terapi akuatik pada cerebral palsy spastik. Para penulis melaporkan perbaikan kemampuan motorik kasar, efisiensi berjalan, kekuatan otot, kemampuan aktivitas sehari-hari, dan kualitas hidup. Mereka juga mencatat bahwa intervensi lima kali seminggu tampak paling efektif dalam studi yang dianalisis, dan bahwa perbaikan fungsi berkaitan dengan usia anak, jenis cerebral palsy, dan tingkat klasifikasi fungsi motorik kasarnya.'),
  p('Kesimpulan yang adil dari ketiganya: hidroterapi kemungkinan bermanfaat untuk kemampuan motorik kasar, dengan efek yang kecil sampai sedang, dan lebih jelas bila dijalankan cukup lama. Namun hidroterapi belum terbukti jauh lebih unggul daripada latihan di darat, dan banyak studinya kecil dengan risiko bias tinggi. Pauluka dan rekan menyarankan penelitian mendatang membandingkan kombinasi latihan air dan darat dengan latihan darat saja.'),

  '<h2 id="cocok">Siapa yang bisa mendapat manfaat</h2>',
  p('Sebagian besar penelitian melibatkan anak yang bisa berjalan, terutama dengan cerebral palsy spastik hemiparesis (satu sisi tubuh) atau diparesis (terutama kedua tungkai). Jadi bukti terkuat berlaku untuk kelompok ini. Meski begitu, Gorter dan Currie menekankan bahwa latihan air justru berpotensi sangat bermanfaat bagi anak dengan keterbatasan gerak yang berat, yang sulit beraktivitas fisik di darat, dan mereka menyebut informasi tentang keamanan serta manfaat bagi kelompok ini sangat dibutuhkan.'),
  p('Data CDC tahun 2010 dari jaringan pemantauan cerebral palsy di Amerika Serikat memberi gambaran keragaman kemampuan anak: sekitar 58,9 persen anak dengan cerebral palsy dapat berjalan mandiri, 7,8 persen berjalan dengan alat bantu genggam, dan 33,3 persen memiliki kemampuan berjalan yang terbatas atau tidak bisa berjalan. Karena kemampuan setiap anak berbeda, program hidroterapi perlu disesuaikan secara individual. Jenis-jenis cerebral palsy lain dibahas di artikel ' + a('cerebral-palsy-ataksik', 'cerebral palsy ataksik') + ' dan ' + a('cerebral-palsy-athetoid-adalah', 'cerebral palsy athetoid') + '.'),
  p('Hidroterapi juga bisa menarik bagi anak yang mudah bosan dengan latihan di matras. Suasana air yang menyenangkan bisa membuat latihan berulang terasa lebih ringan. Namun ada pula anak yang takut air atau tidak nyaman dengan suara dan suasana kolam. Bagi anak seperti ini, pengenalan perlu dilakukan pelan-pelan, dan keputusan akhir tetap memperhatikan kenyamanan anak.'),
  p('Usia juga bukan penghalang utama. Tao dan rekan menemukan manfaat motorik kasar yang konsisten baik pada anak usia 6 tahun ke bawah maupun di atas 6 tahun, sedangkan Xiang dan rekan mencatat bahwa besarnya perbaikan berkaitan dengan usia anak, jenis cerebral palsy, dan tingkat klasifikasi fungsi motorik kasarnya. Artinya, dua anak dengan diagnosis yang sama bisa merespons hidroterapi secara berbeda. Karena itu, tujuan dan harapan sebaiknya disusun bersama terapis berdasarkan kondisi anak saat ini, bukan berdasarkan pengalaman anak lain. Pengertian klasifikasi dan kode diagnosis cerebral palsy dapat dibaca di artikel ' + a('kode-icd-10-cerebral-palsy', 'kode ICD-10 cerebral palsy') + '.'),

  '<h2 id="keamanan">Keamanan dan hal yang perlu diperhatikan</h2>',
  p('Kegiatan di air selalu membawa risiko, sehingga keamanan harus menjadi prioritas. Hal ini terutama penting bagi anak dengan cerebral palsy yang sering memiliki kondisi penyerta. ' + ext(URL_CDC_CP_DATA, 'Data CDC tahun 2010') + ' menunjukkan sekitar 42 persen anak yang teridentifikasi cerebral palsy oleh jaringan pemantauan CDC juga mengalami epilepsi. Kejang di dalam air sangat berbahaya bila anak tidak didampingi dengan baik.'),
  diag(`${IMG}/hidroterapi-cp-keamanan.webp`, 'Diagram tiga tahap keamanan hidroterapi: sebelum mulai, saat di kolam, dan setelah sesi, masing-masing dengan hal yang perlu diperhatikan', 'Hal yang perlu dibicarakan dengan dokter dan terapis untuk keamanan hidroterapi.'),
  ul([
    '<strong>Konsultasi dokter lebih dulu.</strong> Bicarakan riwayat kejang, kondisi jantung dan paru, luka atau infeksi kulit, serta kondisi lain sebelum memulai. Dokter dapat menilai apakah hidroterapi aman untuk anak saat ini.',
    '<strong>Pendampingan satu lawan satu.</strong> Anak dengan cerebral palsy sebaiknya selalu didampingi terapis atau pendamping terlatih di dalam air, bukan hanya diawasi dari tepi kolam.',
    '<strong>Pilih fasilitas yang tepat.</strong> Kolam yang bersih, kedalaman yang sesuai, akses masuk yang aman, dan ruang ganti yang memadai memudahkan anak dan pendamping.',
    '<strong>Perhatikan kelelahan.</strong> Latihan di air bisa melelahkan walau terasa ringan. Perhatikan tanda kelelahan, menggigil, atau rasa tidak nyaman, dan hentikan sesi bila perlu.',
    '<strong>Perhatikan postur dan kebutuhan khusus.</strong> Anak dengan gangguan menelan, kelainan tulang belakang, atau alat bantu tertentu memerlukan penyesuaian. Masalah tulang belakang pada cerebral palsy dibahas di artikel ' + a('skoliosis-pada-anak-cerebral-palsy', 'skoliosis pada anak cerebral palsy') + '.',
  ]),
  p('Dengan persiapan yang baik, hidroterapi bisa menjadi pengalaman yang aman dan menyenangkan. Kuncinya adalah komunikasi terbuka antara orang tua, dokter, dan terapis tentang kondisi anak dari waktu ke waktu.'),

  '<h2 id="air-darat">Memadukan latihan air dan darat</h2>',
  p('Karena bukti menunjukkan latihan di air sebanding dengan latihan di darat, pertanyaan yang lebih berguna bagi orang tua bukan "mana yang lebih baik", melainkan "bagaimana keduanya bisa saling melengkapi". Pauluka dan rekan secara khusus menyarankan agar penelitian mendatang membandingkan kombinasi latihan air dan darat dengan latihan darat saja, karena pendekatan gabungan inilah yang paling mendekati praktik sehari-hari.'),
  p('Dalam praktik, air sering dipakai sebagai tempat anak mencoba gerakan yang belum bisa ia lakukan di darat, misalnya berdiri dengan topangan lebih ringan atau melangkah tanpa takut jatuh. Setelah itu, terapis biasanya membantu anak memindahkan kemampuan tersebut ke darat, karena pada akhirnya anak perlu bergerak di lingkungan sehari-hari: di rumah, di sekolah, dan di tempat umum. Latihan darat juga tetap penting untuk kemampuan yang tidak bisa dilatih di air, seperti berpindah dari kursi ke tempat tidur atau memakai alat bantu jalan.'),
  p('Bagi keluarga, pertimbangan praktis juga menentukan. Akses ke kolam terapi, biaya, waktu tempuh, dan kenyamanan anak di air berbeda-beda. Bila hidroterapi sulit dijangkau secara rutin, program latihan darat yang konsisten di rumah dan di tempat terapi tetap memberi manfaat. Sebaliknya, bila anak sangat menikmati air dan sulit termotivasi di matras, sesi air bisa menjadi cara menjaga semangat latihan.'),
  p('Sebelum memutuskan, orang tua bisa mengajukan beberapa pertanyaan kepada terapis: apa tujuan spesifik sesi air untuk anak saya, bagaimana kemajuan akan diukur, berapa lama program direncanakan, bagaimana prosedur keamanan bila anak kejang atau tersedak air, dan latihan apa yang perlu dilanjutkan di rumah. Jawaban atas pertanyaan ini membantu memastikan hidroterapi benar-benar menjadi bagian dari rencana terapi yang terarah, bukan sekadar kegiatan tambahan.'),

  '<h2 id="memulai">Cara memulai hidroterapi</h2>',
  p('Bila orang tua tertarik mencoba hidroterapi, langkah berikut dapat menjadi panduan. Langkah ini disusun dari temuan penelitian di atas dan praktik rehabilitasi pada umumnya.'),
  diag(`${IMG}/hidroterapi-cp-langkah.webp`, 'Diagram alur lima langkah memulai hidroterapi: konsultasi dokter, tentukan tujuan, cari terapis berpengalaman, jalankan rutin bersama latihan darat, dan evaluasi berkala', 'Langkah memulai hidroterapi untuk anak dengan cerebral palsy.'),
  ul([
    '<strong>Konsultasi dengan dokter.</strong> Dokter spesialis rehabilitasi medik atau dokter anak dapat menilai kesiapan anak dan merujuk ke layanan yang sesuai.',
    '<strong>Tentukan tujuan yang jelas.</strong> Misalnya memperbaiki cara berjalan, melatih keseimbangan duduk, menambah kekuatan tungkai, atau meningkatkan kebugaran. Tujuan yang jelas memudahkan evaluasi.',
    '<strong>Cari fisioterapis berpengalaman di air.</strong> Tanyakan pengalaman terapis menangani anak dengan cerebral palsy di kolam, serta bagaimana mereka menjaga keamanan.',
    '<strong>Jalankan cukup lama dan rutin.</strong> Temuan Tao dan rekan menunjukkan manfaat lebih jelas pada program lebih dari 10 minggu. Padukan dengan latihan di darat, karena bukti menunjukkan keduanya sebanding dan saling melengkapi.',
    '<strong>Evaluasi kemajuan.</strong> Minta terapis mengukur kemajuan secara berkala, misalnya kemampuan berdiri, berjalan, atau berpindah posisi, agar program bisa disesuaikan.',
  ]),
  p('Hidroterapi bukan satu-satunya pilihan. Banyak latihan bisa dilakukan di rumah dengan panduan terapis, seperti dijelaskan di artikel ' + a('latihan-fisioterapi-anak-di-rumah', 'latihan fisioterapi anak di rumah') + '. Terapi lain yang sering dipadukan antara lain ' + a('terapi-okupasi-untuk-anak-cerebral-palsy', 'terapi okupasi untuk anak cerebral palsy') + ', ' + a('terapi-fisik-untuk-abk', 'terapi fisik untuk ABK') + ', dan ' + a('terapi-pijat-anak-cerebral-palsy', 'terapi pijat anak cerebral palsy') + '. Kemandirian sehari-hari, seperti berpakaian sendiri, dibahas di artikel ' + a('self-dressing-anak-cerebral-palsy-tips', 'tips self-dressing anak cerebral palsy') + '.'),
  p('Yang terpenting, pilih terapi yang bisa dijalankan secara konsisten, aman, dan disukai anak. Latihan yang dinikmati anak biasanya lebih mudah dipertahankan dalam jangka panjang, dan konsistensi itulah yang membantu anak berkembang sesuai potensinya.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(htFaq),
];

articles.push({
  slug: 'hidroterapi-anak-cerebral-palsy',
  titleTag: 'Hidroterapi Anak Cerebral Palsy: Manfaat, Bukti, Keamanan | YUKA',
  metaDesc: 'Hidroterapi untuk anak cerebral palsy: pengertian terapi akuatik, mengapa air membantu latihan, bentuk terapi (fisioterapi akuatik, Halliwick, renang), bukti penelitian terbaru, keamanan, dan cara memulainya.',
  keywords: 'hydrotherapy anak cerebral palsy, hidroterapi cerebral palsy, terapi air anak cp, terapi akuatik cerebral palsy, aquatic therapy cerebral palsy',
  ogTitle: 'Hidroterapi untuk Anak Cerebral Palsy: Manfaat, Bukti, dan Keamanan',
  ogDesc: 'Panduan untuk orang tua: apa itu hidroterapi, apa kata penelitian, siapa yang cocok, dan cara memulainya dengan aman.',
  h1: 'Hidroterapi untuk Anak Cerebral Palsy: Manfaat, Bukti Penelitian, dan Keamanan',
  crumb: 'Hidroterapi Anak Cerebral Palsy',
  category: 'Terapi',
  datePublished: '2026-12-31T08:00:00+07:00', dateModified: '2026-12-31T08:00:00+07:00',
  dateDisplay: '31 Desember 2026', readTime: '15 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/hidroterapi-anak-cerebral-palsy-hero.webp`, w: 1200, h: 800,
    alt: 'Perlengkapan kolam di tepi kolam renang: pelampung ban hijau, dua bola, papan pelampung bermotif, beberapa pool noodle hijau, kasur angin, dan keranjang berisi mainan bebek karet',
    caption: 'Alat bantu apung seperti pool noodle, papan pelampung, dan ban pelampung sering dipakai dalam latihan di air untuk membantu anak menjaga posisi tubuh.',
    credit: CM(HT_HERO, 'Marcus Quigmire', 'CC BY 2.0'),
  },
  bodyHtml: htBody.join('\n'), faq: htFaq,
  related: [
    { href: '/artikel/cerebral-palsy-adalah', title: 'Cerebral Palsy Adalah', desc: 'Pengertian, jenis, dan penanganan CP.' },
    { href: '/artikel/terapi-okupasi-untuk-anak-cerebral-palsy', title: 'Terapi Okupasi untuk Anak CP', desc: 'Melatih kemandirian sehari-hari.' },
    { href: '/artikel/latihan-fisioterapi-anak-di-rumah', title: 'Latihan Fisioterapi di Rumah', desc: 'Latihan yang bisa dilakukan orang tua.' },
  ],
  tags: ['CerebralPalsy', 'Hidroterapi', 'TerapiFisik'],
  sources: [
    { url: URL_PAULUKA, label: 'Pauluka dkk. (2025), Child: Care, Health and Development: latihan air vs darat pada anak CP (15 studi, 369 anak)' },
    { url: URL_TAO, label: 'Tao dkk. (2025), PLOS One: hidroterapi dan kemampuan motorik anak CP (16 uji acak; program lebih dari 10 minggu)' },
    { url: URL_XIANG, label: 'Xiang dkk. (2024), European Journal of Medical Research: terapi akuatik untuk CP spastik, tinjauan cakupan (18 artikel)' },
    { url: URL_GORTER, label: 'Gorter dan Currie (2011), International Journal of Pediatrics: program latihan air untuk anak dan remaja dengan CP' },
    { url: URL_CDC_CP, label: 'CDC: Cerebral Palsy, disabilitas motorik paling umum pada masa kanak-kanak' },
    { url: URL_CDC_CP_DATA, label: 'CDC (arsip): Data and Statistics for Cerebral Palsy (data 2010: epilepsi 42 persen, kemampuan berjalan)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 12 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter atau fisioterapis.',
});

// [ARTIKEL_BERIKUTNYA]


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

module.exports = { articles, diagrams };
