'use strict';
/*
 * Generator artikel stok antrean 23 sampai 27 Desember 2026 (stok-artikel-des-2026, situs #12 Yuka).
 *
 * Keyword dari sheet Keyword Data proyek (tab Riset Keyword Batch 4 dan 5, status Planned).
 * Tiap artikel ditambahkan satu per satu ke array `articles` dan diklaim di state slot sebelum ditulis.
 *
 * Foto: frame video Dokumentasi YUKA (20260121_115836.mp4) untuk jendela 1 dari 3, sisanya foto asli Wikimedia Commons berlisensi CC BY / CC BY-SA / CC0, pemotret dan lisensi dikreditkan
 * dan terlihat di caption, tanpa potret dekat satu anak di bawah judul diagnosis. Diagram SVG dari
 * scripts/lib/diagram-svg.js (bukan AI). Nol gambar AI.
 *
 *   node scripts/generate-stok-20261223-27.js --prepare   # tulis SVG diagram
 *   node scripts/generate-stok-20261223-27.js --raster    # SVG -> WebP (sharp)
 *   node scripts/generate-stok-20261223-27.js [slug]      # render artikel/*.html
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
// Artikel 1: conduct disorder pada anak (23 Des 2026)
// Keyword: "conduct disorder anak" (tab Riset Keyword Batch 4, baris 117)
// ---------------------------------------------------------------------------
const URL_MP_CD = 'https://medlineplus.gov/ency/article/000919.htm';
const URL_AACAP_CD = 'https://www.aacap.org/AACAP/Families_and_Youth/Facts_for_Families/FFF-Guide/Conduct-Disorder-033.aspx';
const URL_CC_CD = 'https://my.clevelandclinic.org/health/diseases/23924-conduct-disorder';
const URL_CHOP_CD = 'https://www.chop.edu/conditions-diseases/conduct-disorder';
const URL_CDC_BD = 'https://www.cdc.gov/children-mental-health/about/about-behavior-or-conduct-problems-in-children.html';
const C_HERO = 'https://commons.wikimedia.org/wiki/File:SMP_Muhammadiyah_1_Jombang-20.jpg';

const cSections = [
  ['pengertian', 'Apa itu conduct disorder'],
  ['beda-odd', 'Bedanya dengan kenakalan biasa dan ODD'],
  ['tanda', 'Tanda dan gejala conduct disorder'],
  ['usia', 'Usia muncul dan perbedaan anak laki-laki dan perempuan'],
  ['penyebab', 'Penyebab dan faktor risiko'],
  ['penyerta', 'Kondisi yang sering menyertai'],
  ['diagnosis', 'Cara diagnosis conduct disorder'],
  ['penanganan', 'Penanganan: terapi untuk anak dan keluarga'],
  ['rumah-sekolah', 'Peran orang tua dan sekolah'],
  ['prognosis', 'Prognosis dan kapan harus segera mencari bantuan'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const cFaq = [
  { q: 'Apa itu conduct disorder pada anak?', a: 'Conduct disorder (CD) atau gangguan tingkah laku adalah kondisi kesehatan mental pada anak dan remaja yang ditandai pola perilaku agresif dan melanggar aturan secara berulang dan menetap. MedlinePlus menjelaskannya sebagai rangkaian masalah emosi dan perilaku yang berlangsung terus pada anak dan remaja, misalnya perilaku menentang atau impulsif, penggunaan narkoba, atau tindak kriminal.' },
  { q: 'Apa bedanya conduct disorder dengan ODD?', a: 'CDC menyebut keduanya termasuk gangguan perilaku disruptif. Anak dengan ODD (oppositional defiant disorder) sering membantah, menolak aturan, dan sengaja membuat orang lain kesal, biasanya mulai sebelum usia 8 tahun. Conduct disorder lebih berat: ada agresi kepada orang atau hewan dan pelanggaran serius terhadap aturan dan norma sosial, yang bisa sampai melanggar hukum. Sebagian anak dengan ODD kemudian berkembang menjadi CD.' },
  { q: 'Apa saja tanda conduct disorder?', a: 'Cleveland Clinic mengelompokkan empat perilaku inti: agresi kepada orang atau hewan, merusak barang milik orang lain, menipu, berbohong, atau mencuri, dan pelanggaran aturan yang serius seperti membolos atau kabur dari rumah. Tanda lain yang sering menyertai adalah mudah frustrasi, tidak menunjukkan penyesalan, dan sulit menjalin pertemanan.' },
  { q: 'Pada usia berapa conduct disorder biasanya muncul?', a: 'Menurut Cleveland Clinic, CD bisa muncul lebih awal sebelum usia 10 tahun, tetapi umumnya berkembang pada masa remaja, antara usia 10 sampai 19 tahun. Usia rata-rata munculnya gejala adalah 10 sampai 12 tahun pada anak laki-laki dan 14 sampai 16 tahun pada anak perempuan. CDC juga menyebut CD umumnya berkembang di masa remaja.' },
  { q: 'Apakah conduct disorder disebabkan pola asuh yang salah?', a: 'Tidak sesederhana itu. Cleveland Clinic menyebut penyebab pastinya belum diketahui dan diduga merupakan kombinasi faktor genetik, biologis, dan lingkungan. Pola asuh yang keras atau tidak konsisten, kekerasan dalam rumah, dan penelantaran memang meningkatkan risiko menurut CDC, tetapi Cleveland Clinic juga menegaskan CD bisa terjadi pada anak dari keluarga yang sehat dan berfungsi baik.' },
  { q: 'Apakah conduct disorder bisa sembuh?', a: 'MedlinePlus dan CHOP menyebut anak yang didiagnosis dan ditangani sejak dini biasanya bisa mengatasi masalah perilakunya. Cleveland Clinic mencatat perilaku disruptif biasanya berhenti di awal usia dewasa, tetapi sekitar sepertiga kasus berlanjut. Gejala yang muncul sebelum usia 10 tahun dikaitkan dengan prognosis yang lebih berat, sehingga penanganan dini sangat penting.' },
  { q: 'Apakah anak dengan conduct disorder perlu minum obat?', a: 'Cleveland Clinic menyebut dokter umumnya tidak memakai obat untuk menangani CD secara langsung. Penanganan utamanya adalah psikoterapi untuk anak dan keluarga. Obat bisa dipertimbangkan untuk kondisi penyerta seperti ADHD, kecemasan, atau depresi, sesuai penilaian psikiater anak.' },
  { q: 'Apakah anak dengan conduct disorder sebaiknya dikirim ke kamp disiplin?', a: 'MedlinePlus menyebut banyak sekolah modifikasi perilaku, program alam bebas, dan kamp disiplin ditawarkan kepada orang tua sebagai solusi conduct disorder, tetapi tidak ada penelitian yang mendukung program semacam itu. Penelitian justru menunjukkan penanganan anak di rumah bersama keluarganya lebih efektif.' },
];

addDiagram(`${IMG}/conduct-disorder-perilaku-inti.webp`, svg.cards('Empat kelompok perilaku inti', 'Rangkuman dari Cleveland Clinic dan CDC', [
  { h: 'Agresi', items: ['Merundung atau mengancam', 'Berkelahi secara fisik', 'Menyakiti hewan'] },
  { h: 'Merusak barang', items: ['Sengaja menyalakan api', 'Merusak milik orang lain'] },
  { h: 'Menipu dan mencuri', items: ['Berbohong demi keuntungan', 'Mencuri dari orang atau toko', 'Membobol rumah'] },
  { h: 'Langgar aturan berat', items: ['Membolos sekolah', 'Kabur dari rumah', 'Keluar malam walau dilarang'] },
]));
addDiagram(`${IMG}/conduct-disorder-vs-odd.webp`, svg.grid('Conduct disorder dan ODD', 'Perbandingan dari CDC dan Cleveland Clinic', ['Aspek', 'ODD', 'Conduct disorder'], [
  ['Inti masalah', 'Membantah, menentang, mudah kesal', 'Agresi dan pelanggaran aturan serius'],
  ['Usia mulai', 'Biasanya sebelum 8 tahun', 'Umumnya masa remaja (10 sampai 19 tahun)'],
  ['Kepada siapa', 'Terutama orang yang dikenal dekat', 'Orang lain, hewan, dan barang'],
  ['Hubungan', 'Satu spektrum gangguan perilaku', 'Sebagian anak ODD berkembang menjadi CD'],
], [230, 430, 448]));
addDiagram(`${IMG}/conduct-disorder-faktor-risiko.webp`, svg.cards('Faktor yang meningkatkan risiko', 'Dari CDC, AACAP, dan Cleveland Clinic', [
  { h: 'Biologis', items: ['Kerentanan genetik', 'Cedera otak', 'Kejang atau kerusakan saraf'] },
  { h: 'Keluarga', items: ['Pola asuh keras atau tidak konsisten', 'Kekerasan dalam rumah', 'Penelantaran'] },
  { h: 'Pengalaman', items: ['Trauma', 'Kegagalan di sekolah', 'Melihat tindak kriminal'] },
  { h: 'Lingkungan', items: ['Tekanan ekonomi', 'Mudahnya akses narkoba', 'Lingkungan rawan kejahatan'] },
]));
addDiagram(`${IMG}/conduct-disorder-langkah.webp`, svg.flow('Langkah bila curiga conduct disorder', 'Disusun dari CDC, AACAP, dan CHOP', [
  { h: 'Catat pola perilaku', d: 'Jenis perilaku, seberapa sering, sejak kapan, dan di mana terjadi.' },
  { h: 'Konsultasi', d: 'Dokter anak, lalu psikolog atau psikiater anak untuk evaluasi menyeluruh.' },
  { h: 'Cek kondisi lain', d: 'ADHD, depresi, kecemasan, trauma, dan kesulitan belajar.' },
  { h: 'Terapi keluarga', d: 'Pelatihan orang tua dan terapi yang melibatkan seluruh keluarga.' },
  { h: 'Terapi anak', d: 'CBT, pengelolaan marah, dan latihan memecahkan masalah.' },
  { h: 'Kerja sama sekolah', d: 'Rencana yang sama di rumah dan sekolah, dipantau jangka panjang.' },
]));

const cBody = [
  p('<strong>Conduct disorder pada anak</strong> adalah gangguan kesehatan mental yang membuat anak atau remaja berulang kali bertindak agresif, merusak, berbohong, atau melanggar aturan yang serius, dan pola itu menetap dalam waktu lama. ' + ext(URL_MP_CD, 'MedlinePlus') + ' (perpustakaan kedokteran nasional Amerika Serikat) menyebutnya sebagai rangkaian masalah emosi dan perilaku yang berlangsung terus pada anak dan remaja. Dalam bahasa Indonesia kondisi ini sering disebut gangguan tingkah laku atau gangguan perilaku.'),
  p('Anak dengan kondisi ini sering dicap nakal, bandel, atau calon kriminal. ' + ext(URL_AACAP_CD, 'AACAP') + ' (Akademi Psikiatri Anak dan Remaja Amerika) mencatat bahwa anak dan remaja dengan conduct disorder memang sering dipandang orang dewasa, teman, dan lembaga sosial sebagai anak "jahat" atau pelanggar hukum, bukan sebagai anak yang mengalami gangguan kesehatan mental. Padahal label itu tidak membantu siapa pun. Artikel ini membahas pengertian conduct disorder (CD), bedanya dengan kenakalan biasa dan ODD, tanda-tandanya, penyebab, cara diagnosis, pilihan terapi, serta peran keluarga dan sekolah.'),
  toc(cSections),

  '<h2 id="pengertian">Apa itu conduct disorder</h2>',
  p(ext(URL_CC_CD, 'Cleveland Clinic') + ' mendefinisikan conduct disorder sebagai kondisi kesehatan mental pada anak dan remaja yang ditandai pola perilaku agresif yang konsisten dan tindakan yang merugikan kesejahteraan orang lain. Anak dengan CD juga sering melanggar aturan dan norma sosial. Kabar baiknya, Cleveland Clinic menyebut kondisi ini dapat ditangani dengan berbagai bentuk psikoterapi.'),
  p('AACAP menjelaskan bahwa anak dengan CD mengalami kesulitan besar untuk mengikuti aturan, menghormati hak orang lain, menunjukkan empati, dan berperilaku dengan cara yang dapat diterima secara sosial. MedlinePlus menambahkan bahwa anak dengan CD cenderung impulsif, sulit dikendalikan, dan tampak tidak peduli pada perasaan orang lain. Ciri terakhir inilah yang sering membuat orang tua dan guru merasa paling kewalahan.'),
  p('Seberapa banyak anak yang mengalaminya? Cleveland Clinic menyebut CD dialami sekitar 2 sampai 10 persen anak dan remaja di Amerika Serikat. MedlinePlus mencatat diagnosis ini lebih sering ditemukan pada laki-laki (12 persen) dibanding perempuan (7 persen) di negara tersebut. Data serupa untuk Indonesia belum tersedia dari sumber resmi yang bisa kami kutip, jadi angka ini sebaiknya dibaca sebagai gambaran bahwa CD bukan kondisi langka.'),
  p('Dalam pedoman diagnosis psikiatri, CD masuk kelompok gangguan perilaku disruptif bersama ODD. ' + ext(URL_CDC_BD, 'CDC') + ' (Pusat Pengendalian dan Pencegahan Penyakit Amerika Serikat) menjelaskan bahwa karena gangguan ini melibatkan tindakan dan perilaku yang tidak diinginkan terhadap orang lain, kelompok ini kadang disebut gangguan eksternalisasi, artinya masalahnya tampak keluar dalam bentuk perilaku, bukan dipendam di dalam diri.'),

  '<h2 id="beda-odd">Bedanya dengan kenakalan biasa dan ODD</h2>',
  p('Tidak setiap anak yang melawan, berbohong, atau sesekali berkelahi mengalami conduct disorder. CDC menegaskan bahwa wajar bila anak sesekali membantah, bersikap agresif, atau marah dan menentang orang dewasa maupun teman. Gangguan perilaku baru dipertimbangkan bila perilaku disruptif itu tidak lazim untuk usia anak, berlangsung terus dalam waktu lama, atau berat. Cleveland Clinic juga mengingatkan bahwa perilaku memberontak sesekali umum terjadi pada masa kanak-kanak dan remaja, sedangkan diagnosis CD menuntut pola yang mengganggu dan berulang.'),
  p(ext(URL_CHOP_CD, 'CHOP') + ' (Rumah Sakit Anak Philadelphia) menjelaskan alasannya: banyak tanda tunggal seperti melanggar aturan dan agresi masih berada dalam rentang perilaku anak yang normal, sehingga tanda-tanda itu harus muncul dalam tingkat yang ekstrem untuk dianggap conduct disorder.'),
  p('Perbandingan yang paling sering ditanyakan orang tua adalah dengan ODD (oppositional defiant disorder). Menurut CDC, anak dengan ODD sering membantah orang dewasa, menolak aturan, sengaja membuat orang lain kesal, dan menyalahkan orang lain. ODD biasanya mulai sebelum usia 8 tahun dan tampak terutama di hadapan orang yang dikenal dekat, seperti keluarga atau guru. Conduct disorder lebih berat: CDC menyebut CD didiagnosis bila anak menunjukkan pola agresi kepada orang lain dan pelanggaran serius terhadap aturan dan norma sosial di rumah, di sekolah, dan bersama teman, yang bisa sampai melanggar hukum.'),
  diag(`${IMG}/conduct-disorder-vs-odd.webp`, 'Tabel visual perbandingan ODD dan conduct disorder: inti masalah, usia mulai, sasaran perilaku, dan hubungan keduanya', 'Perbandingan ODD dan conduct disorder menurut CDC dan Cleveland Clinic. Keduanya berada dalam satu spektrum gangguan perilaku disruptif.'),
  p('Cleveland Clinic menyebut CD berada dalam satu spektrum gangguan perilaku disruptif dengan ODD, dan pada sebagian kasus ODD berkembang menjadi CD. CDC juga menyatakan sebagian anak dengan ODD kemudian mengalami CD. Karena itu, anak yang sudah didiagnosis ODD perlu dipantau dan ditangani dengan serius. Penjelasan lengkap tentang ODD ada di artikel ' + a('oppositional-defiant-disorder-pada-anak', 'oppositional defiant disorder pada anak') + '.'),

  '<h2 id="tanda">Tanda dan gejala conduct disorder</h2>',
  p('Cleveland Clinic menyebut perilaku khas CD berkembang bertahap dari waktu ke waktu dan mengelompokkannya menjadi empat perilaku inti. Pengelompokan ini sejalan dengan daftar tanda dari CDC.'),
  diag(`${IMG}/conduct-disorder-perilaku-inti.webp`, 'Diagram empat kelompok perilaku inti conduct disorder: agresi, merusak barang, menipu dan mencuri, serta pelanggaran aturan berat', 'Empat kelompok perilaku inti conduct disorder menurut Cleveland Clinic dan CDC. Diagnosis membutuhkan pola berulang, bukan satu kejadian.'),
  ul([
    '<strong>Agresi kepada orang atau hewan.</strong> Cleveland Clinic menyebut contoh seperti merundung, kekerasan fisik (kadang dengan senjata), pertengkaran mulut, mengancam, menyalahkan orang lain atas perilakunya sendiri, dan menyakiti hewan.',
    '<strong>Merusak barang.</strong> Misalnya sengaja menyalakan api atau merusak barang milik orang lain. CDC menyebut perusakan dan pembakaran yang disengaja sebagai salah satu tanda CD.',
    '<strong>Menipu, berbohong, dan mencuri.</strong> Berbohong demi mendapat keuntungan atau menghindari kewajiban, mencuri dari orang atau toko, sampai membobol rumah atau tempat usaha.',
    '<strong>Pelanggaran aturan yang serius.</strong> Melanggar aturan tanpa alasan jelas, membolos sekolah, kabur dari rumah, dan sering melanggar aturan orang tua. MedlinePlus menyebut membolos yang dimulai sebelum usia 13 tahun sebagai salah satu tandanya.',
  ]),
  p('Selain empat kelompok itu, Cleveland Clinic mencatat tanda lain yang sering menyertai: mudah frustrasi, tidak berusaha menyembunyikan perilaku agresif, tidak menunjukkan penyesalan atas perbuatannya, dan sulit menjalin serta mempertahankan pertemanan. Pada remaja bisa muncul penggunaan alkohol atau zat berbahaya dan perilaku seksual berisiko. AACAP juga menyebut tidak adanya penyesalan yang tulus setelah tindakan agresif sebagai salah satu ciri yang perlu diperhatikan.'),
  p('MedlinePlus menambahkan bahwa anak dengan CD sering tidak peduli dengan prestasi yang buruk di sekolah. Tanda ini penting karena guru sering menjadi orang pertama yang melihat pola perilaku tersebut, jauh sebelum keluarga menyadarinya. Namun CDC mengingatkan bahwa sebagian tanda masalah perilaku, seperti tidak mengikuti aturan di sekolah, bisa berkaitan dengan masalah belajar yang membutuhkan intervensi tambahan. Jadi tanda-tanda ini perlu dinilai oleh profesional, bukan disimpulkan sendiri.'),

  '<h2 id="usia">Usia muncul dan perbedaan anak laki-laki dan perempuan</h2>',
  p('Cleveland Clinic menyebut CD bisa muncul lebih awal sebelum usia 10 tahun, tetapi umumnya berkembang pada masa remaja, yaitu antara usia 10 sampai 19 tahun. Usia rata-rata munculnya gejala adalah 10 sampai 12 tahun pada anak laki-laki dan 14 sampai 16 tahun pada anak perempuan. CDC juga menyebut CD umumnya berkembang di masa remaja dan bisa bertahan sampai akhir masa remaja, walaupun bisa didiagnosis lebih awal.'),
  p('Bentuk perilakunya juga bisa berbeda antara anak laki-laki dan perempuan. CHOP menjelaskan bahwa anak laki-laki dengan CD cenderung berkelahi, mencuri, dan merusak barang. Anak perempuan lebih mungkin kabur dari rumah, berbohong, atau menyalahgunakan narkoba dan alkohol. Perbedaan ini penting diketahui karena CD pada anak perempuan bisa terlewat bila orang dewasa hanya mencari tanda kekerasan fisik.'),
  p('Usia saat gejala muncul juga memengaruhi perjalanan kondisinya. Cleveland Clinic menyebut gejala yang muncul lebih awal, sebelum usia 10 tahun, dikaitkan dengan prognosis yang lebih berat dan sangat berhubungan dengan penurunan prestasi sekolah yang signifikan. Inilah alasan anak usia sekolah dasar yang sudah menunjukkan pola agresi menetap sebaiknya segera dievaluasi, bukan ditunggu sampai remaja.'),

  '<h2 id="penyebab">Penyebab dan faktor risiko</h2>',
  p('Penyebab pasti CD belum diketahui. Cleveland Clinic menyebut para peneliti menduga penyebabnya adalah kombinasi kompleks antara faktor genetik atau biologis dan faktor lingkungan. CDC juga menyatakan belum diketahui pasti mengapa sebagian anak mengalami gangguan perilaku disruptif, dan banyak faktor biologis serta sosial berperan.'),
  diag(`${IMG}/conduct-disorder-faktor-risiko.webp`, 'Diagram empat kelompok faktor risiko conduct disorder: biologis, keluarga, pengalaman, dan lingkungan', 'Faktor yang meningkatkan risiko conduct disorder menurut CDC, AACAP, dan Cleveland Clinic. Faktor risiko bukan penyebab tunggal.'),
  p('<strong>Faktor biologis.</strong> Menurut Cleveland Clinic, berbagai penelitian menunjukkan sejumlah ciri CD dapat diturunkan, termasuk perilaku antisosial, impulsivitas, temperamen, agresi, dan ketidakpekaan terhadap hukuman. Cedera otak traumatis, kejang, dan kerusakan saraf juga dapat berkontribusi pada agresi. AACAP menyebut kerusakan otak dan kerentanan genetik sebagai bagian dari faktor yang dapat menyebabkan CD.'),
  p('<strong>Faktor keluarga dan pengalaman.</strong> CDC menyebut anak berisiko lebih tinggi bila mengalami atau menyaksikan kekerasan atau penelantaran, terpapar perilaku kriminal, mengalami perlakuan salah, menerima pola asuh yang keras atau tidak konsisten, atau bila orang tuanya memiliki kondisi kesehatan mental seperti gangguan penggunaan zat, depresi, atau ADHD. AACAP menambahkan kekerasan atau penelantaran anak, kegagalan di sekolah, dan pengalaman hidup yang traumatis.'),
  p('<strong>Faktor lingkungan.</strong> Cleveland Clinic menyebut rumah yang kurang struktur dan pengawasan dengan konflik orang tua yang sering, paparan kekerasan dalam rumah tangga, tekanan ekonomi dengan lingkungan padat dan pengangguran, serta mudahnya akses narkoba dan tingginya kejahatan di sekitar tempat tinggal sebagai faktor yang meningkatkan risiko.'),
  p('Satu hal penting yang juga ditegaskan Cleveland Clinic: conduct disorder bisa terjadi pada anak dari keluarga yang sehat dan berfungsi baik. Jadi orang tua tidak perlu terjebak rasa bersalah. Yang lebih berguna adalah mengenali faktor yang masih bisa diubah, misalnya pola disiplin yang tidak konsisten, dan mencari bantuan untuk memperbaikinya. Trauma pada masa kecil juga perlu mendapat perhatian khusus, seperti dibahas di artikel ' + a('art-therapy-untuk-anak-trauma', 'art therapy untuk anak trauma') + ' dan ' + a('attachment-disorder-pada-anak', 'attachment disorder pada anak') + '.'),

  '<h2 id="penyerta">Kondisi yang sering menyertai</h2>',
  p('CD jarang berdiri sendiri. Cleveland Clinic menyebut CD sering muncul bersama kondisi psikiatri lain, termasuk depresi, ADHD, dan gangguan belajar. AACAP memberi daftar yang lebih panjang: gangguan suasana hati, kecemasan, PTSD, penyalahgunaan zat, ADHD, masalah belajar, dan gangguan pikiran. Kabar baiknya, AACAP menyebut kondisi penyerta ini juga bisa ditangani.'),
  p('MedlinePlus menyebut CD sering dikaitkan dengan gangguan pemusatan perhatian, dan gejala CD juga bisa menjadi tanda awal depresi atau gangguan bipolar. CHOP menambahkan PTSD dan masalah belajar sebagai kondisi yang kadang berkaitan. Karena itu evaluasi yang baik tidak hanya menilai perilaku, tetapi juga mencari kondisi lain yang mungkin mendasarinya. Penjelasan tentang kondisi penyerta yang umum ada di artikel ' + a('adhd-adalah', 'ADHD adalah') + ' dan ' + a('gangguan-kecemasan-anak', 'gangguan kecemasan anak') + '.'),
  p('Cleveland Clinic juga membahas hubungan CD dengan gangguan kepribadian antisosial (ASPD) pada orang dewasa. Menurut Cleveland Clinic, hampir tidak ada perbedaan antara CD dan ASPD, hanya saja CD biasanya didiagnosis pada anak. Bila orang dewasa memenuhi kriteria keduanya, profesional kesehatan mental akan memberi diagnosis ASPD. Informasi ini bukan untuk menakuti, tetapi untuk menunjukkan mengapa penanganan sejak masa anak sangat berarti.'),

  '<h2 id="diagnosis">Cara diagnosis conduct disorder</h2>',
  p('MedlinePlus menegaskan tidak ada tes khusus untuk mendiagnosis CD. Diagnosis ditegakkan bila anak atau remaja memiliki riwayat perilaku yang sesuai dengan CD. Pemeriksaan fisik dan tes darah dapat membantu memeriksa kondisi medis lain yang gejalanya mirip, dan pada kasus yang jarang, pemindaian otak dipakai untuk menyingkirkan gangguan lain.'),
  p('Cleveland Clinic menjelaskan bahwa profesional kesehatan mental mendiagnosis CD dengan kriteria dari pedoman diagnosis American Psychiatric Association (DSM). Anak atau remaja didiagnosis CD bila menunjukkan tiga atau lebih perilaku dari kelompok agresi, perusakan barang, menipu atau mencuri, dan pelanggaran aturan berat dalam 12 bulan terakhir, dengan minimal satu perilaku dalam 6 bulan terakhir. Perilaku itu juga harus cukup berat sampai mengganggu fungsi anak dalam hubungan, di rumah, di sekolah, atau di tempat kerja.'),
  p('Siapa yang mendiagnosis? CHOP menyebut CD didiagnosis oleh psikiater anak dan remaja atau dokter remaja berdasarkan riwayat perilaku yang rinci. Riwayat ini biasanya berasal dari orang tua, guru, dan orang dewasa lain yang melihat pola perilaku agresif, tidak jujur, merusak, atau melanggar hukum. Tes psikologi juga bisa dipakai, dan kadang pemeriksaan lain dilakukan untuk melihat apakah ada masalah saraf yang ikut berperan. Cleveland Clinic menambahkan bahwa psikolog dan psikiater sering mengandalkan laporan orang tua, saudara, teman, dan guru untuk memahami perilaku anak secara utuh.'),
  p('Di Indonesia, pintu masuknya bisa melalui dokter anak, puskesmas, atau poli tumbuh kembang, yang kemudian merujuk ke psikolog klinis atau psikiater anak. Sebelum datang, siapkan catatan berisi jenis perilaku, seberapa sering terjadi, sejak kapan, di mana biasanya muncul, dan laporan dari sekolah. CDC menyebut langkah pertama penanganan adalah berbicara dengan tenaga kesehatan, dan evaluasi menyeluruh oleh profesional kesehatan mental mungkin diperlukan untuk mendapatkan diagnosis yang tepat.'),

  '<h2 id="penanganan">Penanganan: terapi untuk anak dan keluarga</h2>',
  p('Semua sumber sepakat pada satu hal: penanganan harus dimulai sedini mungkin. MedlinePlus menyebut keberhasilan penanganan bergantung pada dimulainya terapi lebih awal, dan keluarga anak juga perlu terlibat. AACAP mengakui penanganan CD bisa rumit dan menantang, apalagi bila anak bersikap tidak kooperatif, takut, dan tidak percaya pada orang dewasa. CHOP menyebut kurangnya rasa bersalah atas perilaku juga membuat terapi lebih menantang.'),
  diag(`${IMG}/conduct-disorder-langkah.webp`, 'Diagram alur enam langkah bila curiga conduct disorder: catat pola perilaku, konsultasi, cek kondisi lain, terapi keluarga, terapi anak, dan kerja sama sekolah', 'Langkah umum bila orang tua atau guru mencurigai conduct disorder, disusun dari CDC, AACAP, dan CHOP. Rencana terapi disusun bersama profesional.'),
  p('<strong>Pelatihan orang tua.</strong> Untuk anak yang lebih kecil, CDC menyebut penanganan dengan bukti terkuat adalah pelatihan terapi perilaku untuk orang tua, di mana terapis membantu orang tua mempelajari cara efektif memperkuat hubungan orang tua dan anak serta menanggapi perilaku anak. Cleveland Clinic menyebut tujuan <em>parent management training</em> adalah melatih orang tua menerapkan disiplin yang konsisten disertai pemberian penghargaan yang tepat untuk perilaku positif.'),
  p('<strong>Terapi yang melibatkan anak, keluarga, dan sekolah.</strong> Untuk anak usia sekolah dan remaja, CDC menyebut penanganan efektif yang sering dipakai adalah kombinasi pelatihan dan terapi yang melibatkan anak, keluarga, dan sekolah. AACAP menyebut program berbasis rumah seperti <em>Multisystemic Therapy</em> (MST) efektif membantu anak dan keluarganya. CHOP menyebut terapi keluarga membantu orang tua belajar menetapkan dan menegakkan batas yang sehat, dan kadang perlu melibatkan saudara kandung serta keluarga besar.'),
  p('<strong>Terapi individual.</strong> CHOP menyebut terapi perilaku kognitif (CBT) untuk meningkatkan kemampuan memecahkan masalah dan berkomunikasi, serta membantu pengendalian impuls dan pengelolaan marah. Cleveland Clinic menjelaskan bahwa latihan pengelolaan marah tidak bertujuan menghilangkan semua pemicu marah, tetapi mengajarkan anak mengendalikan reaksinya. Prinsip terapi ini dibahas lebih jauh di artikel ' + a('terapi-perilaku-kognitif-anak', 'terapi perilaku kognitif anak') + '.'),
  p('<strong>Obat.</strong> Cleveland Clinic menyebut dokter umumnya tidak memakai obat untuk menangani CD secara langsung. Namun karena kondisi lain sering menyertai, anak bisa mendapat manfaat dari obat untuk kondisi tersebut. CHOP menyebut obat dapat dipakai untuk ADHD, kecemasan, depresi, atau gangguan bipolar yang menyertai. Keputusan obat sepenuhnya ada di tangan psikiater anak.'),
  table('Pilihan penanganan conduct disorder', ['Pilihan', 'Untuk siapa', 'Catatan dari sumber'], [
    ['Pelatihan perilaku untuk orang tua', 'Terutama anak yang lebih kecil', 'CDC: bukti paling kuat untuk anak yang lebih kecil'],
    ['Terapi gabungan anak, keluarga, dan sekolah', 'Anak usia sekolah dan remaja', 'CDC: sering dipakai dan efektif; AACAP: MST efektif'],
    ['CBT dan latihan pengelolaan marah', 'Anak dan remaja', 'CHOP: melatih pemecahan masalah dan pengendalian impuls'],
    ['Obat untuk kondisi penyerta', 'Bila ada ADHD, depresi, atau kecemasan', 'Cleveland Clinic: obat tidak menangani CD secara langsung'],
    ['Program berbasis komunitas', 'Kasus berat', 'Cleveland Clinic: sekolah terapeutik atau pusat perawatan terstruktur'],
  ]),
  p('Satu peringatan penting dari MedlinePlus: banyak sekolah modifikasi perilaku, program alam bebas, dan kamp disiplin ditawarkan kepada orang tua sebagai solusi CD, tetapi tidak ada penelitian yang mendukung program semacam itu. Penelitian justru menunjukkan bahwa menangani anak di rumah bersama keluarganya lebih efektif. Orang tua sebaiknya waspada terhadap tawaran program yang menjanjikan perubahan instan tanpa melibatkan tenaga kesehatan mental. Pada kasus kekerasan dalam keluarga, MedlinePlus dan CHOP menyebut anak mungkin perlu dipindahkan ke rumah yang lebih aman dan teratur.'),
  p('AACAP mengingatkan bahwa penanganan CD jarang berlangsung singkat, karena membangun sikap dan pola perilaku baru membutuhkan waktu. CHOP menyebut terapi CD tidak mudah dan tidak cepat, dan membutuhkan komitmen jangka panjang dari orang dewasa di sekitar anak untuk menetapkan batas yang tegas, adil, dan konsisten, lalu menegakkannya dengan cara yang positif.'),

  '<h2 id="rumah-sekolah">Peran orang tua dan sekolah</h2>',
  p('CHOP menegaskan bahwa pendekatan tim jangka panjang yang melibatkan orang tua, guru, anak, dan tenaga kesehatan mental sangat penting untuk hasil yang baik. Orang tua perlu bekerja sama dengan guru yang berganti-ganti setiap tahun agar perilaku yang kembali muncul segera diketahui dan ditangani dengan tepat. AACAP juga menyebut orang tua sering membutuhkan bantuan ahli untuk menyusun dan menjalankan program pengelolaan khusus di rumah dan di sekolah.'),
  p('Cleveland Clinic memberi beberapa saran untuk orang tua: pelajari lebih banyak tentang CD termasuk penelitian terbaru tentang penanganannya, bicarakan dengan profesional kesehatan mental yang terlatih menangani CD, jelajahi pilihan terapi yang ada (penanganan harus disesuaikan dengan kebutuhan anak dan berpusat pada keluarga), dan cari kelompok dukungan keluarga di sekitar Anda.'),
  ul([
    '<strong>Aturan sedikit, jelas, dan konsisten.</strong> Prinsip pelatihan orang tua menurut Cleveland Clinic adalah disiplin yang konsisten disertai penghargaan untuk perilaku positif. Kesepakatan aturan yang sama antara ayah, ibu, dan pengasuh lain mencegah anak mencari celah.',
    '<strong>Perhatikan perilaku baik.</strong> Pujian spesifik dan sistem penghargaan membantu anak belajar perilaku pengganti. Contoh penerapannya ada di artikel ' + a('positive-behavior-support-pbs-anak', 'positive behavior support') + '.',
    '<strong>Hindari hukuman keras.</strong> CDC menyebut pola asuh yang keras atau tidak konsisten termasuk faktor risiko gangguan perilaku. Hukuman fisik atau mempermalukan anak tidak mengajarkan perilaku yang diharapkan.',
    '<strong>Satu rencana untuk rumah dan sekolah.</strong> Guru bisa memakai pendekatan pengelolaan kelas yang dibahas di artikel ' + a('classroom-management-kelas-inklusi', 'classroom management kelas inklusi') + ', dan bila perlu menyusun ' + a('program-pembelajaran-individual', 'program pembelajaran individual') + '.',
    '<strong>Cek kesulitan belajar.</strong> AACAP menyebut pendidikan khusus mungkin dibutuhkan bagi anak yang juga memiliki kesulitan belajar. Kegagalan di sekolah sendiri termasuk faktor risiko.',
  ]),
  p('Sekolah juga perlu memastikan keselamatan semua siswa. Bila perilaku anak melibatkan perundungan, langkah pencegahan dan penanganannya dibahas di artikel ' + a('anak-abk-dan-bullying-cara-mencegah', 'anak ABK dan bullying') + '. Mendampingi anak dengan CD sangat melelahkan, sehingga orang tua juga perlu menjaga kesehatan mentalnya sendiri, seperti dibahas di artikel ' + a('mengelola-stres-orang-tua-anak-abk', 'mengelola stres orang tua anak ABK') + '.'),

  '<h2 id="prognosis">Prognosis dan kapan harus segera mencari bantuan</h2>',
  p('MedlinePlus dan CHOP sama-sama menyebut anak yang didiagnosis dan ditangani sejak dini biasanya bisa mengatasi masalah perilakunya. MedlinePlus menambahkan bahwa makin cepat penanganan dimulai, makin besar kemungkinan anak mempelajari perilaku yang adaptif dan terhindar dari komplikasi. AACAP juga menyebut penanganan dini memberi anak peluang lebih baik untuk perbaikan yang berarti dan masa depan yang lebih berhasil.'),
  p('Sebaliknya, anak dengan gejala berat atau sering dan tidak mampu menyelesaikan terapi cenderung memiliki prognosis paling buruk menurut MedlinePlus. Cleveland Clinic menyebut perilaku disruptif biasanya berhenti di awal usia dewasa, tetapi sekitar sepertiga kasus berlanjut, dan banyak di antaranya memenuhi kriteria gangguan kepribadian antisosial. AACAP mencatat tanpa penanganan, banyak anak dengan CD kesulitan beradaptasi dengan tuntutan masa dewasa dan terus bermasalah dalam hubungan dan pekerjaan.'),
  p('Segera cari bantuan profesional bila anak menunjukkan perilaku yang membahayakan orang lain, hewan, atau dirinya sendiri. Cleveland Clinic menyebut kondisi ini membutuhkan penanganan medis segera. MedlinePlus juga menyebut depresi dan gangguan bipolar dapat berkembang pada masa remaja dan awal dewasa, dan pikiran bunuh diri maupun kekerasan kepada orang lain termasuk komplikasi yang mungkin terjadi. Bila anak membicarakan atau mengancam bunuh diri, bawa segera ke IGD rumah sakit terdekat dan jangan tinggalkan anak sendirian.'),
  p('Cleveland Clinic menyebut belum ada cara yang diketahui untuk mencegah CD, karena penyebabnya kombinasi berbagai faktor. Namun banyak masalah yang berkaitan bisa dikurangi dengan penanganan, dan mencari bantuan begitu gejala muncul membantu mengurangi gangguan pada kehidupan anak, keluarga, dan pertemanannya. Bagi orang tua, langkah paling penting hari ini adalah berhenti melihat anak sebagai "anak nakal" dan mulai melihatnya sebagai anak yang butuh pertolongan.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(cFaq),
];

articles.push({
  slug: 'conduct-disorder-pada-anak',
  titleTag: 'Conduct Disorder pada Anak: Tanda, Penyebab, Terapi | YUKA',
  metaDesc: 'Conduct disorder pada anak: pengertian, bedanya dengan ODD dan kenakalan biasa, empat kelompok perilaku inti, usia muncul, faktor risiko, diagnosis, terapi keluarga dan CBT, serta peran sekolah, berdasarkan CDC, MedlinePlus, AACAP, dan Cleveland Clinic.',
  keywords: 'conduct disorder anak, conduct disorder pada anak, gangguan tingkah laku anak, gangguan perilaku anak, conduct disorder adalah',
  ogTitle: 'Conduct Disorder pada Anak: Tanda, Penyebab, dan Terapi',
  ogDesc: 'Panduan untuk orang tua dan guru: mengenali gangguan tingkah laku, membedakannya dari kenakalan biasa, dan pilihan terapinya.',
  h1: 'Conduct Disorder pada Anak: Tanda, Penyebab, Diagnosis, dan Terapinya',
  crumb: 'Conduct Disorder pada Anak',
  category: 'Kesehatan',
  datePublished: '2026-12-23T08:00:00+07:00', dateModified: '2026-12-23T08:00:00+07:00',
  dateDisplay: '23 Desember 2026', readTime: '16 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/conduct-disorder-hero.webp`, w: 1200, h: 800,
    alt: 'Gedung sekolah dua lantai bercat hijau dengan halaman berpaving, pohon peneduh, dan tanaman dalam pot di depan ruang kelas',
    caption: 'Halaman SMP Muhammadiyah 1 Jombang. Sekolah sering menjadi tempat pola perilaku conduct disorder pertama kali terlihat oleh orang dewasa.',
    credit: CM(C_HERO, 'Indonesiagood', 'CC BY 4.0'),
  },
  bodyHtml: cBody.join('\n'), faq: cFaq,
  related: [
    { href: '/artikel/oppositional-defiant-disorder-pada-anak', title: 'Oppositional Defiant Disorder', desc: 'Gangguan perilaku yang sering mendahului CD.' },
    { href: '/artikel/terapi-perilaku-kognitif-anak', title: 'Terapi Perilaku Kognitif Anak', desc: 'Prinsip CBT untuk anak.' },
    { href: '/artikel/positive-behavior-support-pbs-anak', title: 'Positive Behavior Support', desc: 'Menguatkan perilaku positif anak.' },
  ],
  tags: ['ConductDisorder', 'GangguanPerilaku', 'KesehatanMentalAnak'],
  sources: [
    { url: URL_MP_CD, label: 'MedlinePlus: Conduct disorder (gejala, diagnosis, penanganan, prognosis, komplikasi)' },
    { url: URL_CDC_BD, label: 'CDC: Behavior or Conduct Problems in Children (ODD dan CD, tanda, penanganan, faktor risiko)' },
    { url: URL_AACAP_CD, label: 'AACAP Facts for Families: Conduct Disorder (perilaku, kondisi penyerta, MST, penanganan)' },
    { url: URL_CC_CD, label: 'Cleveland Clinic: Conduct Disorder (perilaku inti, usia, penyebab, kriteria diagnosis, terapi, prognosis)' },
    { url: URL_CHOP_CD, label: 'CHOP: Conduct Disorder (perbedaan laki-laki dan perempuan, diagnosis, terapi, pendekatan tim)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter, psikolog, atau psikiater.',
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
