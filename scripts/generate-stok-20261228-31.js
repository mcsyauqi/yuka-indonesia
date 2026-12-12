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
