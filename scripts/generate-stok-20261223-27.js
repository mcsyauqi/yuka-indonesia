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


// ---------------------------------------------------------------------------
// Artikel 2: gangguan artikulasi pada anak (24 Des 2026)
// Keyword: "gangguan artikulasi pada anak" (tab Riset Keyword Batch 5, baris 47)
// Foto isi: frame video Dokumentasi YUKA (21 Jan 2026, 20260121_115836.mp4 detik 15),
// video ini belum pernah dipakai artikel lain (jendela foto asli 1 dari 3).
// ---------------------------------------------------------------------------
const URL_ASHA_SSD = 'https://www.asha.org/public/speech/disorders/speech-sound-disorders/';
const URL_ASHA_PP = 'https://www.asha.org/practice-portal/clinical-topics/articulation-and-phonology/';
const URL_MP_PD = 'https://medlineplus.gov/ency/article/001541.htm';
const URL_CHOP_SSD = 'https://www.chop.edu/conditions-diseases/speech-sound-disorders';
const AR_HERO = 'https://commons.wikimedia.org/wiki/File:Education_and_Developmental_Intervention_Services_(8174548).jpg';

const arSections = [
  ['pengertian', 'Apa itu gangguan artikulasi'],
  ['jenis', 'Artikulasi dan fonologis: apa bedanya'],
  ['tanda', 'Tanda gangguan artikulasi pada anak'],
  ['wajar', 'Kapan salah ucap masih wajar'],
  ['penyebab', 'Penyebab dan faktor risiko'],
  ['diagnosis', 'Pemeriksaan oleh terapis wicara'],
  ['terapi', 'Terapi gangguan artikulasi'],
  ['rumah-sekolah', 'Dukungan di rumah dan sekolah'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const arFaq = [
  { q: 'Apa itu gangguan artikulasi pada anak?', a: 'Gangguan artikulasi adalah kesulitan mengucapkan bunyi bicara tertentu dengan benar, sehingga anak mengganti, menghilangkan, menambah, atau mengubah bunyi dalam kata. Menurut ASHA, gangguan artikulasi termasuk kelompok gangguan bunyi bicara (speech sound disorder), bersama gangguan fonologis.' },
  { q: 'Apa beda gangguan artikulasi dan gangguan fonologis?', a: 'CHOP menjelaskan gangguan artikulasi adalah kesulitan mengucapkan bunyi tertentu, misalnya bunyi dihilangkan, ditambah, didistorsi, atau diganti. Gangguan fonologis adalah pola kesalahan yang wajar pada anak kecil tetapi tetap bertahan melewati usia tertentu. Sebagian anak memiliki gabungan keduanya.' },
  { q: 'Pada usia berapa anak seharusnya sudah jelas bicaranya?', a: 'MedlinePlus menyebut pada usia 3 tahun, minimal separuh ucapan anak seharusnya bisa dipahami orang yang baru dikenal. Sebagian besar bunyi seharusnya sudah benar pada usia 4 atau 5 tahun, kecuali beberapa bunyi seperti l, s, r, v, z, ch, sh, dan th, dan bunyi yang lebih sulit mungkin baru benar sepenuhnya pada usia 7 atau 8 tahun. Patokan ini disusun untuk anak berbahasa Inggris.' },
  { q: 'Apakah anak cadel termasuk gangguan artikulasi?', a: 'Belum tentu. Salah ucap wajar terjadi selama anak belajar bicara, dan bunyi yang sulit memang dikuasai belakangan. Menurut MedlinePlus, kesalahan menjadi masalah bila tetap bertahan melewati usia ketika seharusnya sudah hilang. Bila anak masih belum bisa mengucapkan bunyi tertentu di usia 6 tahun, MedlinePlus menyarankan konsultasi.' },
  { q: 'Apakah logat daerah termasuk gangguan artikulasi?', a: 'Tidak. ASHA menegaskan cara seseorang mengucapkan bunyi dipengaruhi tempat tinggal, komunitas, teman, serta bahasa dan dialek yang dipakai, dan perbedaan ini bukan gangguan bunyi bicara. CHOP juga menyebut sebagian perubahan bunyi bisa merupakan aksen atau dialek keluarga.' },
  { q: 'Apakah gangguan artikulasi bisa sembuh sendiri?', a: 'Sebagian bisa. MedlinePlus menyebut bentuk ringan gangguan fonologis bisa hilang sendiri sekitar usia 6 tahun, dan banyak anak akhirnya berbicara hampir normal. Gejala yang lebih berat atau yang tidak membaik memerlukan terapi wicara.' },
  { q: 'Apa yang dilakukan terapis wicara saat terapi artikulasi?', a: 'ASHA menyebut terapi dapat membantu anak mempelajari cara yang benar membuat bunyi, mengenali bunyi yang benar dan salah, serta melatih bunyi dalam kata, kalimat, dan cerita. MedlinePlus memberi contoh terapis menunjukkan posisi lidah atau bentuk bibir saat membuat bunyi.' },
  { q: 'Apakah gangguan artikulasi memengaruhi kemampuan membaca?', a: 'Bisa. ASHA mencatat kemampuan mengucapkan bunyi yang lemah pada anak TK dikaitkan dengan hasil literasi yang lebih rendah, terutama bila disertai kesulitan bahasa atau kesadaran fonologis. MedlinePlus juga menyebut masalah sosial dan akademik, termasuk kesulitan membaca atau menulis, dapat terjadi sebagai akibatnya.' },
];

addDiagram(`${IMG}/gangguan-artikulasi-jenis-kesalahan.webp`, svg.cards('Empat jenis kesalahan bunyi', 'Kategori dari ASHA dan CHOP, contoh kata ilustrasi', [
  { h: 'Substitusi', items: ['Bunyi diganti bunyi lain', 'Contoh: "lari" jadi "lali"'] },
  { h: 'Omisi', items: ['Bunyi dihilangkan', 'Contoh: "sapu" jadi "apu"'] },
  { h: 'Distorsi', items: ['Bunyi diucapkan tidak tepat', 'Contoh: "s" terdengar seperti desis samping'] },
  { h: 'Adisi', items: ['Bunyi tambahan disisipkan', 'Contoh: "biru" jadi "bebiru"'] },
]));
addDiagram(`${IMG}/gangguan-artikulasi-vs-fonologis.webp`, svg.grid('Artikulasi dan fonologis', 'Rangkuman dari CHOP, ASHA, dan MedlinePlus', ['Aspek', 'Gangguan artikulasi', 'Gangguan fonologis'], [
  ['Inti masalah', 'Gerak membentuk bunyi tertentu', 'Pola aturan bunyi dalam bahasa'],
  ['Bentuk kesalahan', 'Bunyi tertentu salah di banyak kata', 'Pola, misalnya bunyi akhir selalu hilang'],
  ['Bunyi bisa diucapkan?', 'Sulit diucapkan dalam banyak kata', 'Bisa diucapkan di kata lain'],
  ['Fokus terapi', 'Posisi lidah, bibir, dan rahang', 'Kontras bunyi dan pola kata'],
], [230, 430, 448]));
addDiagram(`${IMG}/gangguan-artikulasi-kapan-periksa.webp`, svg.flow('Kapan perlu konsultasi', 'Tanda dari MedlinePlus dan ASHA', [
  { h: 'Usia 3 tahun', d: 'Kurang dari separuh ucapan bisa dipahami orang yang baru dikenal.' },
  { h: 'Usia 4 tahun', d: 'Ucapan anak masih sulit dipahami.' },
  { h: 'Usia 6 tahun', d: 'Masih belum bisa mengucapkan bunyi tertentu.' },
  { h: 'Usia 7 tahun', d: 'Masih menghilangkan, mengubah, atau mengganti bunyi.' },
  { h: 'Kapan saja', d: 'Anak malu, diejek, atau enggan bicara karena ucapannya.' },
  { h: 'Langkah awal', d: 'Cek pendengaran, lalu evaluasi oleh terapis wicara.' },
]));

const arBody = [
  p('<strong>Gangguan artikulasi pada anak</strong> adalah kesulitan mengucapkan bunyi bicara tertentu dengan benar, sehingga anak mengganti, menghilangkan, menambah, atau mengubah bunyi dalam kata dan ucapannya sulit dipahami. Banyak orang tua mengenalnya dengan sebutan cadel, misalnya anak yang mengucapkan "r" menjadi "l". ' + ext(URL_ASHA_SSD, 'ASHA') + ' (Asosiasi Wicara, Bahasa, dan Pendengaran Amerika) menyebut gangguan ini sebagai bagian dari gangguan bunyi bicara atau <em>speech sound disorder</em>.'),
  p('Salah ucap pada anak balita sebenarnya wajar. Yang perlu diperhatikan adalah kapan salah ucap itu seharusnya sudah hilang dan kapan perlu diperiksa. Artikel ini membahas pengertian gangguan artikulasi, bedanya dengan gangguan fonologis, tanda-tandanya, patokan usia, penyebab, pemeriksaan oleh terapis wicara, jenis terapi, dan cara mendukung anak di rumah dan sekolah. Sumber utamanya ASHA, MedlinePlus, dan CHOP (Rumah Sakit Anak Philadelphia).'),
  toc(arSections),

  '<h2 id="pengertian">Apa itu gangguan artikulasi</h2>',
  p('ASHA menjelaskan bahwa anak dengan gangguan bunyi bicara mengalami kesulitan mengucapkan bunyi atau ucapannya sulit dipahami. Gangguan bunyi bicara bisa disebut juga gangguan artikulasi atau gangguan fonologis. Dalam halaman pedoman praktik untuk terapis, ' + ext(URL_ASHA_PP, 'ASHA') + ' mendefinisikan gangguan bunyi bicara sebagai kesulitan atau gabungan kesulitan dalam menangkap, menghasilkan gerakan, atau menyimpan gambaran bunyi bicara di dalam pikiran, termasuk aturan urutan bunyi yang boleh muncul dalam suatu bahasa.'),
  p(ext(URL_MP_PD, 'MedlinePlus') + ' (perpustakaan kedokteran nasional Amerika Serikat) menyebut gangguan bunyi bicara sebagai ketidakmampuan membentuk bunyi kata dengan benar. Kelompok ini mencakup gangguan artikulasi, gangguan fonologis, gangguan kelancaran (seperti gagap), dan gangguan suara. Artikel ini berfokus pada gangguan artikulasi, sedangkan gagap dibahas di artikel ' + a('gagap-pada-anak', 'gagap pada anak') + '.'),
  p('Seberapa sering terjadi? ASHA mencatat angka kejadiannya sangat bervariasi antarpenelitian karena perbedaan klasifikasi dan usia anak yang diteliti. Secara keseluruhan, 2,1 sampai 23 persen anak usia 4 sampai 6 tahun diperkirakan mengalami gangguan bunyi bicara. ASHA juga menyebut gangguan ini lebih sering pada anak laki-laki, dengan perbandingan sekitar 2 banding 1 pada anak usia sekolah dasar. MedlinePlus juga menyebut gangguan fonologis lebih sering dialami anak laki-laki.'),
  p('Gangguan artikulasi berbeda dari keterlambatan bicara dan gangguan bahasa. Anak dengan gangguan artikulasi bisa saja punya kosakata yang banyak dan kalimat yang lengkap, tetapi bunyinya salah. Sebaliknya, anak dengan gangguan bahasa kesulitan memahami atau menyusun kata dan kalimat. Keduanya bisa terjadi bersamaan. Perbedaan ini dijelaskan lebih jauh di artikel ' + a('speech-delay-adalah', 'speech delay adalah') + ' dan ' + a('gangguan-bahasa-reseptif-dan-ekspresif', 'gangguan bahasa reseptif dan ekspresif') + '.'),

  '<h2 id="jenis">Artikulasi dan fonologis: apa bedanya</h2>',
  p(ext(URL_CHOP_SSD, 'CHOP') + ' membagi gangguan bunyi bicara menjadi tiga jenis. Pertama, <strong>gangguan artikulasi</strong>, yaitu kesulitan mengucapkan bunyi bicara tertentu, sehingga anak menghilangkan, menambah, mendistorsi, atau mengganti bunyi dalam kata. Kedua, <strong>gangguan proses fonologis</strong>, yaitu anak memakai pola kesalahan tertentu. Kesalahan ini wajar pada anak kecil yang sedang belajar bicara, tetapi menjadi gangguan bila terus bertahan melewati usia tertentu. Ketiga, gabungan keduanya.'),
  p('ASHA menjelaskan bahwa gangguan artikulasi berkaitan dengan gerakan untuk menghasilkan bunyi bicara, sedangkan gangguan fonologis berkaitan dengan aspek bahasa dari bunyi bicara. Contoh dari MedlinePlus memperjelas bedanya: anak dengan gangguan fonologis bisa menghilangkan bunyi di satu kata, padahal bunyi yang sama bisa ia ucapkan di kata lain. Anak yang biasa menghilangkan konsonan akhir, misalnya, mengucapkan "boo" untuk "book" tetapi tidak kesulitan mengucapkan "key" atau "go". Artinya, masalahnya ada pada pola aturan bunyi, bukan pada kemampuan gerak mulut.'),
  diag(`${IMG}/gangguan-artikulasi-vs-fonologis.webp`, 'Tabel visual perbandingan gangguan artikulasi dan gangguan fonologis: inti masalah, bentuk kesalahan, kemampuan mengucapkan bunyi, dan fokus terapi', 'Perbandingan gangguan artikulasi dan gangguan fonologis, dirangkum dari CHOP, ASHA, dan MedlinePlus. Terapis wicara yang menentukan jenisnya.'),
  p('Perbedaan ini penting karena memengaruhi cara terapi. Anak dengan masalah gerak bunyi biasanya dilatih posisi lidah, bibir, dan rahang, sedangkan anak dengan pola fonologis dilatih membedakan bunyi yang mengubah arti kata. Orang tua tidak perlu menentukan sendiri jenisnya, karena pemeriksaan terapis wicara yang akan menilainya.'),
  p('ASHA juga membedakan gangguan bunyi bicara yang penyebabnya tidak diketahui (disebut idiopatik) dengan yang penyebabnya jelas, seperti gangguan gerak atau saraf (misalnya apraksia bicara pada anak dan disartria), kelainan struktur (misalnya bibir dan langit-langit sumbing), atau gangguan pendengaran. Apraksia bicara dibahas tersendiri di artikel ' + a('apraksia-bicara-pada-anak', 'apraksia bicara pada anak') + '.'),

  '<h2 id="tanda">Tanda gangguan artikulasi pada anak</h2>',
  p('ASHA dan CHOP menggambarkan beberapa jenis kesalahan yang paling sering ditemukan. Contoh dalam sumber berbahasa Inggris, sehingga pada diagram di bawah kami memakai contoh kata bahasa Indonesia sebagai ilustrasi.'),
  diag(`${IMG}/gangguan-artikulasi-jenis-kesalahan.webp`, 'Diagram empat jenis kesalahan bunyi bicara: substitusi, omisi, distorsi, dan adisi, masing-masing dengan contoh kata', 'Empat jenis kesalahan bunyi menurut ASHA dan CHOP. Contoh kata bahasa Indonesia adalah ilustrasi, bukan kutipan dari sumber.'),
  ul([
    '<strong>Substitusi (mengganti bunyi).</strong> ASHA memberi contoh "wabbit" untuk "rabbit". Dalam bahasa Indonesia, pola yang sering dikenali orang tua adalah "r" diucapkan seperti "l".',
    '<strong>Omisi (menghilangkan bunyi).</strong> ASHA memberi contoh "nana" untuk "banana". CHOP menyebut contoh menghilangkan konsonan, seperti "at" untuk "bat" atau "tar" untuk "star".',
    '<strong>Distorsi (bunyi tidak tepat).</strong> CHOP memberi contoh "thoap" untuk "soap", yaitu bunyi "s" yang terdengar menyimpang.',
    '<strong>Adisi (menambah bunyi).</strong> ASHA memberi contoh "buh-lue" untuk "blue", yaitu bunyi tambahan yang disisipkan di antara konsonan.',
    '<strong>Penyederhanaan kata.</strong> CHOP juga menyebut anak yang hanya mengucapkan satu suku kata ("bay" untuk "baby") atau mengulang suku kata ("baba" untuk "bottle").',
    '<strong>Ucapan berubah-ubah.</strong> Menurut CHOP, sebagian anak mengucapkan kata yang sama dengan cara berbeda setiap kali.',
  ]),
  p('Dampak yang paling terasa adalah ucapan anak sulit dipahami. MedlinePlus menyebut pada kasus berat, anak bisa sulit dipahami bahkan oleh keluarganya sendiri. Pada bentuk yang lebih ringan, anak sulit dipahami oleh orang di luar keluarga. ASHA menambahkan bahwa sebagian anak mengganti banyak bunyi dengan satu bunyi favorit, sehingga beberapa kata berbeda terdengar sama.'),

  '<h2 id="wajar">Kapan salah ucap masih wajar</h2>',
  p('Anak belajar bunyi secara bertahap. ASHA menjelaskan bahwa pada anak berbahasa Inggris di Amerika Serikat, sebagian bunyi dipelajari lebih awal, seperti p, m, atau w, sementara bunyi lain butuh waktu lebih lama, seperti z, v, atau th. Sebagian besar anak dapat mengucapkan hampir semua bunyi dengan benar pada usia 4 tahun. CHOP menambahkan bahwa saat belajar bicara, anak membuat kata lebih mudah diucapkan dengan menghilangkan atau mengubah bunyi, dan makin besar, makin banyak bunyi yang ia kuasai.'),
  table('Patokan perkembangan bunyi bicara', ['Usia', 'Yang umumnya sudah bisa', 'Sumber'], [
    ['6 bulan', 'Mengoceh mirip bunyi bicara seperti "puh", "ba", "mi", "da"', 'ASHA'],
    ['1 tahun', 'Mengoceh rangkaian bunyi lebih panjang, seperti "mimi" dan "bababa"', 'ASHA'],
    ['3 tahun', 'Minimal separuh ucapan dipahami orang yang baru dikenal; bunyi m, n, h, w, p, b, t, d, k, g, f dalam kata', 'MedlinePlus, ASHA'],
    ['4 tahun', 'Hampir semua bunyi benar; bunyi y dan v dalam kata', 'ASHA'],
    ['4 sampai 5 tahun', 'Sebagian besar bunyi benar, kecuali beberapa bunyi sulit seperti l, s, r', 'MedlinePlus'],
    ['7 sampai 8 tahun', 'Bunyi yang paling sulit akhirnya benar sepenuhnya', 'MedlinePlus'],
  ]),
  p('Patokan di atas disusun untuk anak berbahasa Inggris. ASHA mengingatkan bahwa tidak semua bahasa memiliki bunyi yang sama, dan anak yang belajar lebih dari satu bahasa bisa menguasai sebagian bunyi lebih cepat atau lebih lambat. Patokan baku untuk bahasa Indonesia belum tersedia dari sumber resmi yang bisa kami kutip, jadi tabel ini sebaiknya dipakai sebagai gambaran umum, bukan alat diagnosis. Anak yang tumbuh dengan dua bahasa dibahas di artikel ' + a('kapan-anak-bilingual-mulai-bicara', 'kapan anak bilingual mulai bicara') + '.'),
  p('Logat juga bukan gangguan. ASHA menegaskan cara seseorang mengucapkan bunyi dipengaruhi tempat tinggal, komunitas dan teman, serta bahasa dan dialek yang dipakai, dan perbedaan ini tidak dianggap gangguan bunyi bicara. CHOP juga menyebut sebagian perubahan bunyi mungkin merupakan aksen atau dialek keluarga. Jadi anak yang mengucapkan kata dengan logat Jawa, Sunda, atau Batak seperti orang di sekitarnya tidak otomatis mengalami gangguan artikulasi.'),
  diag(`${IMG}/gangguan-artikulasi-kapan-periksa.webp`, 'Diagram enam tanda kapan perlu konsultasi: usia 3, 4, 6, dan 7 tahun, anak malu karena ucapannya, dan langkah awal pemeriksaan', 'Tanda kapan anak perlu diperiksa, dirangkum dari MedlinePlus dan ASHA. Bila ragu, konsultasi lebih awal tidak merugikan.'),
  p('Kapan perlu konsultasi? MedlinePlus menyarankan menghubungi tenaga kesehatan bila anak masih sulit dipahami pada usia 4 tahun, masih belum bisa mengucapkan bunyi tertentu pada usia 6 tahun, masih menghilangkan, mengubah, atau mengganti bunyi tertentu pada usia 7 tahun, atau mengalami masalah bicara yang membuatnya malu. ASHA juga menyebut salah ucap menjadi masalah bila terus terjadi saat anak makin besar.'),

  '<h2 id="penyebab">Penyebab dan faktor risiko</h2>',
  p('Pada banyak anak, penyebabnya tidak diketahui. MedlinePlus menyebut penyebab gangguan fonologis pada anak sering tidak diketahui, dan kerabat dekat anak mungkin pernah mengalami masalah bicara dan bahasa. ASHA menyebut gangguan seperti ini sebagai idiopatik.'),
  p('Pada sebagian anak lain, ada kondisi yang mendasari. ASHA menyebut beberapa faktor yang dapat berperan: apraksia bicara (otak kesulitan mengirim perintah ke otot bicara tentang bagaimana dan kapan bergerak), kerusakan otak akibat cedera kepala atau cerebral palsy, disartria (otot yang lemah sehingga tidak mampu membuat bunyi bicara), sindrom genetik seperti sindrom Down, dan gangguan pendengaran akibat infeksi telinga atau penyebab lain. CHOP mengelompokkan penyebab menjadi perkembangan (anak lahir dengan gangguan ini), gerak atau saraf, struktur seperti bibir dan langit-langit sumbing, serta gangguan sensorik seperti gangguan pendengaran.'),
  p('Dalam pedoman praktiknya, ASHA juga mencatat faktor risiko berikut: jenis kelamin laki-laki, masalah sebelum dan saat kelahiran (stres atau infeksi ibu saat hamil, komplikasi persalinan, kelahiran prematur, dan berat lahir rendah), riwayat keluarga dengan kesulitan bicara atau bahasa, serta otitis media dengan efusi yang menetap (cairan di telinga tengah yang sering disertai gangguan pendengaran). ASHA juga menyebut faktor pelindung seperti akses ke intervensi dini, lingkungan yang kaya bahasa, akses layanan kesehatan, serta pendidikan dan keterlibatan orang tua.'),
  p('Karena pendengaran sangat memengaruhi bicara, pemeriksaan pendengaran hampir selalu menjadi langkah awal. Penjelasan jenis gangguan pendengaran ada di artikel ' + a('gangguan-pendengaran-konduktif-vs-sensorineural', 'gangguan pendengaran konduktif dan sensorineural') + '.'),

  '<h2 id="diagnosis">Pemeriksaan oleh terapis wicara</h2>',
  p('Gangguan artikulasi diperiksa oleh terapis wicara (di Amerika disebut <em>speech-language pathologist</em>). ASHA menjelaskan beberapa hal yang biasanya dilakukan: pendengaran anak diperiksa untuk menyingkirkan gangguan pendengaran, terapis mendengarkan cara anak mengucapkan bunyi sambil memperhatikan gerakan bibir, rahang, dan lidah, dan terapis juga bisa menguji kemampuan bahasa, karena anak dengan gangguan bunyi bicara juga bisa mengalami keterlambatan bahasa.'),
  p('CHOP menyebut penilaian bisa berupa tes formal, sampel bahasa, aktivitas berbasis bermain, dan pengamatan struktur serta gerakan mulut. Terapis kemudian menentukan apakah kesalahan bunyi anak masih sesuai usianya. Bila tidak, anak mungkin mengalami gangguan bunyi bicara. MedlinePlus menyebut terapis bisa meminta anak mengucapkan kata-kata tertentu lalu memakai tes baku pengucapan dan fonologi.'),
  p('Pemeriksaan juga mencari kondisi lain. MedlinePlus menyebut anak perlu diperiksa untuk masalah yang bukan bagian dari gangguan fonologis, seperti gangguan kognitif (misalnya disabilitas intelektual), kondisi saraf (misalnya cerebral palsy), dan masalah fisik (misalnya celah langit-langit). Tenaga kesehatan juga sebaiknya menanyakan apakah di rumah dipakai lebih dari satu bahasa atau dialek tertentu. ASHA menambahkan pemeriksaan wajah dan mulut untuk melihat kemungkinan penyebab struktural, misalnya celah langit-langit tersembunyi, gigitan yang tidak pas, atau tali lidah pendek.'),
  p('Di Indonesia, layanan terapi wicara tersedia di rumah sakit, klinik tumbuh kembang, dan sebagian puskesmas. Gambaran biaya dan frekuensi sesi dibahas di artikel ' + a('berapa-biaya-terapi-bicara-anak', 'berapa biaya terapi bicara anak') + ' dan ' + a('frekuensi-terapi-wicara-yang-ideal', 'frekuensi terapi wicara yang ideal') + '.'),

  '<h2 id="terapi">Terapi gangguan artikulasi</h2>',
  p('MedlinePlus menyebut bentuk ringan gangguan fonologis bisa hilang sendiri sekitar usia 6 tahun, sedangkan terapi wicara dapat membantu gejala yang lebih berat atau masalah bicara yang tidak membaik. Terapi membantu anak menghasilkan bunyi, misalnya terapis menunjukkan di mana lidah harus diletakkan atau bagaimana membentuk bibir saat membuat suatu bunyi.'),
  p('ASHA merangkum tujuan terapi menjadi tiga: mempelajari cara yang benar membuat bunyi, mengenali kapan bunyi diucapkan benar atau salah, dan melatih bunyi dalam kata, kalimat, dan cerita. CHOP menambahkan bahwa setelah anak bisa mengucapkan sebuah bunyi sendiri di sesi terapi, ia masih butuh waktu sampai bisa mengucapkannya secara konsisten. Sesi terapi melibatkan anak, orang tua atau pengasuh, dan terapis, bisa berbasis bermain atau berupa aktivitas terstruktur di meja, dan sebaiknya memasukkan minat anak serta budaya keluarga.'),
  p('Dalam pedoman praktiknya, ASHA menguraikan beberapa pendekatan yang dipakai terapis. Salah satunya terapi pasangan minimal (<em>minimal pairs</em>), yang memakai pasangan kata yang hanya berbeda satu bunyi tetapi artinya berubah, untuk membangun perbedaan bunyi yang belum dimiliki anak. Contoh dalam bahasa Indonesia adalah pasangan "kopi" dan "topi". ASHA menyebut anak dengan sedikit kesalahan bicara mungkin paling mendapat manfaat dari pendekatan ini. Ada pula pendekatan naturalistik, yaitu bunyi sasaran dilatih dalam kegiatan sehari-hari seperti membaca buku favorit atau melihat tulisan di toko, tanpa latihan meniru yang kaku.'),
  p('Bagaimana dengan latihan otot mulut tanpa bicara, seperti meniup atau menjulurkan lidah? ASHA menyebut terapis perlu mempertimbangkan dengan cermat apa yang kira-kira dicapai oleh suatu latihan otot mulut dan apakah latihan itu memang menyasar kesalahan bunyi anak. Pembahasan lebih lengkap ada di artikel ' + a('terapi-wicara-oral-motor-exercises', 'terapi wicara oral motor exercises') + ' dan ' + a('metode-prompt-dalam-terapi-wicara', 'metode PROMPT dalam terapi wicara') + '.'),
  p('Hasilnya umumnya baik. MedlinePlus menyebut hasil bergantung pada usia saat gangguan mulai dan seberapa berat gangguannya, dan banyak anak akhirnya bisa berbicara hampir normal. CHOP juga menegaskan bahwa pengenalan dan diagnosis dini membantu anak mengatasi masalah bicaranya, dan dengan penanganan serta dukungan yang tepat, anak dapat belajar berkomunikasi dengan jelas.'),

  '<h2 id="rumah-sekolah">Dukungan di rumah dan sekolah</h2>',
  p('Gangguan artikulasi bukan sekadar soal bunyi. ASHA mencatat kemampuan mengucapkan bunyi yang lemah pada anak TK dikaitkan dengan hasil literasi yang lebih rendah, terutama bila anak juga kesulitan bahasa atau kesadaran fonologis, dan sekitar 25 persen anak yang menerima layanan bicara di sekolah juga memenuhi syarat untuk layanan membaca. MedlinePlus juga menyebut masalah sosial dan akademik, termasuk kesulitan membaca atau menulis, dapat terjadi sebagai akibatnya. Karena itu guru dan orang tua perlu bekerja sama.'),
  dok('Dokumentasi/artikel/gangguan-artikulasi-pada-anak-foto-yuka-1206.webp', 'Dua siswa duduk di lantai berkarpet di depan lemari kaca berisi buku, masing-masing menulis dan merangkai kerajinan di atas meja lipat kecil, sementara seorang pendamping berdiri di sisi kiri', 'Suasana kegiatan di YUKA: siswa belajar dan berkarya di meja lipat masing-masing dengan pendampingan. Foto ini dokumentasi kegiatan, bukan gambaran anak dengan gangguan artikulasi.'),
  ul([
    '<strong>Beri contoh, jangan menyuruh mengulang.</strong> Bila anak salah ucap, ulangi kata itu dengan benar dalam kalimat yang wajar. Cara mengulang tanpa meniru-niru ini sejalan dengan pendekatan naturalistik yang dijelaskan ASHA.',
    '<strong>Jangan menertawakan atau menirukan.</strong> MedlinePlus menyebut masalah bicara yang membuat anak malu sebagai salah satu tanda untuk berkonsultasi. Ejekan membuat anak enggan bicara.',
    '<strong>Latihan pendek tetapi rutin.</strong> Lanjutkan latihan yang diberikan terapis di rumah, misalnya bermain kartu bergambar atau membaca buku bersama. Ide stimulasi ada di artikel ' + a('cara-melatih-anak-speech-delay-bicara', 'cara melatih anak bicara') + '.',
    '<strong>Fokus pada pesan anak.</strong> Dengarkan apa yang ingin disampaikan anak, bukan hanya cara ia mengucapkannya, agar ia tetap percaya diri berbicara.',
    '<strong>Libatkan sekolah.</strong> Guru dapat memberi waktu lebih saat anak berbicara di depan kelas dan memperhatikan kesulitan membaca permulaan. Anak yang membutuhkan dapat dibuatkan ' + a('program-pembelajaran-individual', 'program pembelajaran individual') + '.',
  ]),
  p('ASHA menegaskan dukungan sejak dini dapat meningkatkan kemampuan komunikasi anak dan menumbuhkan rasa percaya dirinya. Bila orang tua ragu apakah salah ucap anak masih wajar, berkonsultasi lebih awal dengan terapis wicara jauh lebih baik daripada menunggu. Informasi umum tentang terapi wicara ada di artikel ' + a('terapi-wicara', 'terapi wicara') + '.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(arFaq),
];

articles.push({
  slug: 'gangguan-artikulasi-pada-anak',
  titleTag: 'Gangguan Artikulasi pada Anak: Tanda, Usia, Terapi | YUKA',
  metaDesc: 'Gangguan artikulasi pada anak: pengertian, bedanya dengan gangguan fonologis, jenis kesalahan bunyi, patokan usia salah ucap yang wajar, penyebab, pemeriksaan terapis wicara, dan terapinya, berdasarkan ASHA, MedlinePlus, dan CHOP.',
  keywords: 'gangguan artikulasi pada anak, gangguan artikulasi, anak cadel, speech sound disorder, gangguan fonologis anak',
  ogTitle: 'Gangguan Artikulasi pada Anak: Tanda, Patokan Usia, dan Terapi',
  ogDesc: 'Panduan untuk orang tua dan guru: kapan salah ucap anak masih wajar, kapan perlu diperiksa, dan bagaimana terapinya.',
  h1: 'Gangguan Artikulasi pada Anak: Tanda, Patokan Usia, Penyebab, dan Terapinya',
  crumb: 'Gangguan Artikulasi pada Anak',
  category: 'Terapi',
  datePublished: '2026-12-24T08:00:00+07:00', dateModified: '2026-12-24T08:00:00+07:00',
  dateDisplay: '24 Desember 2026', readTime: '15 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/gangguan-artikulasi-hero.webp`, w: 1200, h: 800,
    alt: 'Balok kayu berhuruf, balok biru, dan silinder kuning di atas meja, mainan yang disiapkan untuk pemeriksaan bicara anak',
    caption: 'Mainan yang disiapkan seorang terapis wicara untuk menguji kemampuan bicara anak di sebuah layanan intervensi dini.',
    credit: CM(AR_HERO, 'U.S. Air Force, Airman 1st Class Hannah Stubblefield', 'PD'),
  },
  bodyHtml: arBody.join('\n'), faq: arFaq,
  related: [
    { href: '/artikel/apraksia-bicara-pada-anak', title: 'Apraksia Bicara pada Anak', desc: 'Gangguan perencanaan gerak bicara.' },
    { href: '/artikel/terapi-wicara', title: 'Terapi Wicara', desc: 'Gambaran umum terapi wicara anak.' },
    { href: '/artikel/speech-delay-adalah', title: 'Speech Delay Adalah', desc: 'Keterlambatan bicara dan tandanya.' },
  ],
  tags: ['GangguanArtikulasi', 'TerapiWicara', 'Cadel'],
  sources: [
    { url: URL_ASHA_SSD, label: 'ASHA: Speech Sound Disorders (tanda, patokan usia, penyebab, pemeriksaan, terapi)' },
    { url: URL_ASHA_PP, label: 'ASHA Practice Portal: Speech Sound Disorders, Articulation and Phonology (definisi, prevalensi, faktor risiko, pendekatan terapi)' },
    { url: URL_MP_PD, label: 'MedlinePlus: Phonological disorder (patokan usia, diagnosis, terapi, kapan konsultasi)' },
    { url: URL_CHOP_SSD, label: 'CHOP: Speech Sound Disorders (jenis, penyebab, tanda, pemeriksaan, terapi)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter atau terapis wicara.',
});


// ---------------------------------------------------------------------------
// Artikel 3: sindrom Down mosaik (25 Des 2026)
// Keyword: "sindrom down mosaik adalah" (tab Riset Keyword Batch 5, baris 34)
// ---------------------------------------------------------------------------
const URL_NDSS = 'https://ndss.org/about';
const URL_MPG_DS = 'https://medlineplus.gov/genetics/condition/down-syndrome/';
const URL_NICHD_DS = 'https://www.nichd.nih.gov/health/topics/down/conditioninfo/causes';
const URL_CDC_DS = 'https://www.cdc.gov/birth-defects/about/down-syndrome.html';
const URL_GG_MOS = 'https://www.genome.gov/genetics-glossary/Mosaicism';
const M_HERO = 'https://commons.wikimedia.org/wiki/File:World_Down_Syndrome_Day_(47435738941).jpg';

const mSections = [
  ['pengertian', 'Apa itu sindrom Down mosaik'],
  ['jenis', 'Tiga jenis sindrom Down'],
  ['terjadi', 'Bagaimana mosaik terjadi'],
  ['ciri', 'Ciri dan kondisi kesehatan'],
  ['risiko', 'Faktor risiko dan apakah diturunkan'],
  ['diagnosis', 'Cara diagnosis sindrom Down mosaik'],
  ['dukungan', 'Tumbuh kembang dan dukungan'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const mFaq = [
  { q: 'Apa itu sindrom Down mosaik?', a: 'Sindrom Down mosaik adalah jenis sindrom Down ketika hanya sebagian sel tubuh yang memiliki kromosom 21 tambahan, sedangkan sel lainnya memiliki jumlah kromosom yang biasa. NDSS menjelaskan bahwa pada mosaik terdapat campuran dua jenis sel: sebagian berisi 46 kromosom dan sebagian berisi 47 kromosom.' },
  { q: 'Seberapa sering sindrom Down mosaik terjadi?', a: 'Mosaik adalah jenis sindrom Down yang paling jarang. NDSS menyebut mosaik hanya sekitar 2 persen dari seluruh kasus sindrom Down, sedangkan NICHD menyebut persentasenya kecil, kurang dari 5 persen kasus.' },
  { q: 'Apakah gejala sindrom Down mosaik lebih ringan?', a: 'Bisa, tetapi tidak selalu. CDC menyebut orang dengan sindrom Down mosaik mungkin memiliki lebih sedikit ciri sindrom Down, dan NDSS menyebut penelitian menunjukkan hal serupa. Namun NDSS menegaskan generalisasi tidak mungkin dibuat karena kemampuan orang dengan sindrom Down sangat beragam.' },
  { q: 'Apakah sindrom Down mosaik diturunkan dari orang tua?', a: 'Tidak. MedlinePlus Genetics menyebut sindrom Down mosaik, seperti trisomi 21, tidak diturunkan. Kondisi ini terjadi sebagai peristiwa acak saat pembelahan sel di awal perkembangan janin. NDSS juga menyebut faktor keturunan tidak berperan pada trisomi 21 dan mosaik.' },
  { q: 'Bagaimana sindrom Down mosaik bisa terjadi?', a: 'NICHD menjelaskan dua kemungkinan. Pertama, kesalahan pembelahan sel terjadi di awal perkembangan setelah sel telur dan sperma yang normal bersatu. Kedua, sejak pembuahan sudah ada kromosom 21 tambahan, lalu di awal perkembangan sebagian sel kehilangan kromosom tambahan itu.' },
  { q: 'Bagaimana cara memastikan sindrom Down mosaik?', a: 'Diagnosis dipastikan dengan pemeriksaan kromosom. NDSS menjelaskan bahwa setelah lahir, dokter mengambil sampel darah untuk membuat kariotipe, yaitu foto kromosom yang dikelompokkan menurut ukuran, jumlah, dan bentuk. Mosaik didiagnosis bila ditemukan campuran sel dengan 46 dan 47 kromosom.' },
  { q: 'Apakah usia ibu berpengaruh pada sindrom Down mosaik?', a: 'Menurut NDSS, usia adalah satu-satunya faktor yang dikaitkan dengan meningkatnya peluang memiliki bayi dengan sindrom Down jenis nondisjungsi atau mosaik. Namun karena angka kelahiran lebih tinggi pada perempuan muda, 51 persen anak dengan sindrom Down lahir dari perempuan berusia di bawah 35 tahun.' },
  { q: 'Apakah anak dengan sindrom Down mosaik membutuhkan terapi?', a: 'Kebutuhannya bergantung pada kondisi masing-masing anak. MedlinePlus Genetics menyebut anak dengan sindrom Down sering mengalami keterlambatan perkembangan, termasuk bicara dan bahasa yang berkembang lebih lambat. Pemantauan tumbuh kembang dan intervensi dini sesuai kebutuhan anak tetap disarankan, walaupun gejalanya tampak ringan.' },
];

addDiagram(`${IMG}/sindrom-down-mosaik-tiga-jenis.webp`, svg.cards('Tiga jenis sindrom Down', 'Persentase kasus menurut NDSS', [
  { h: 'Trisomi 21 (sekitar 95%)', items: ['Kromosom 21 tambahan di setiap sel', 'Akibat nondisjungsi', 'Tidak diturunkan'] },
  { h: 'Translokasi (sekitar 3%)', items: ['Jumlah kromosom tetap 46', 'Bagian kromosom 21 menempel ke kromosom lain', 'Sepertiga kasus ada faktor keturunan'] },
  { h: 'Mosaik (sekitar 2%)', items: ['Campuran sel 46 dan 47 kromosom', 'Terjadi di awal perkembangan janin', 'Tidak diturunkan'] },
]));
addDiagram(`${IMG}/sindrom-down-mosaik-cara-terjadi.webp`, svg.cards('Dua jalan terjadinya mosaik', 'Rangkuman dari NICHD dan MedlinePlus Genetics', [
  { h: 'Jalan pertama', items: ['Sel telur dan sperma normal bersatu', 'Kesalahan pembelahan sel terjadi di awal perkembangan', 'Sebagian sel mendapat kromosom 21 tambahan'] },
  { h: 'Jalan kedua', items: ['Sejak pembuahan sudah ada kromosom 21 tambahan', 'Di awal perkembangan sebagian sel kehilangan kromosom itu', 'Hasilnya campuran dua jenis sel'] },
]));
addDiagram(`${IMG}/sindrom-down-mosaik-perbandingan.webp`, svg.grid('Perbandingan jenis sindrom Down', 'Dari NDSS, NICHD, dan MedlinePlus Genetics', ['Aspek', 'Trisomi 21', 'Translokasi', 'Mosaik'], [
  ['Kromosom 21 tambahan', 'Di semua sel', 'Sebagian, menempel', 'Di sebagian sel'],
  ['Jumlah kromosom', '47', '46', 'Campuran 46 dan 47'],
  ['Diturunkan?', 'Tidak', 'Sepertiga kasus', 'Tidak'],
  ['Kaitan usia ibu', 'Ada', 'Tidak tampak', 'Ada'],
], [280, 276, 276, 276]));
addDiagram(`${IMG}/sindrom-down-mosaik-langkah.webp`, svg.flow('Langkah setelah diagnosis', 'Disusun dari CDC, NDSS, dan MedlinePlus Genetics', [
  { h: 'Pastikan diagnosis', d: 'Pemeriksaan kromosom (kariotipe) dan penjelasan dari dokter.' },
  { h: 'Konseling genetik', d: 'Memahami jenis sindrom Down dan peluang kehamilan berikutnya.' },
  { h: 'Cek kesehatan', d: 'Jantung, tiroid, pendengaran, dan penglihatan dipantau rutin.' },
  { h: 'Pantau tumbuh kembang', d: 'Motorik, bicara, dan bahasa dicatat sesuai usia.' },
  { h: 'Intervensi dini', d: 'Terapi wicara, fisik, atau okupasi sesuai kebutuhan anak.' },
  { h: 'Sekolah dan komunitas', d: 'Pendidikan yang sesuai dan dukungan sesama keluarga.' },
]));

const mBody = [
  p('<strong>Sindrom Down mosaik</strong> adalah jenis sindrom Down ketika kromosom 21 tambahan hanya ada di sebagian sel tubuh, sedangkan sel lainnya memiliki jumlah kromosom yang biasa. ' + ext(URL_CDC_DS, 'CDC') + ' (Pusat Pengendalian dan Pencegahan Penyakit Amerika Serikat) menjelaskan bahwa kata mosaik berarti campuran atau kombinasi: sebagian sel memiliki tiga salinan kromosom 21, sementara sel lain memiliki dua salinan seperti biasa.'),
  p('Banyak orang tua baru mendengar istilah ini saat menerima hasil pemeriksaan kromosom anaknya, lalu bertanya-tanya apa bedanya dengan sindrom Down pada umumnya dan apa artinya bagi masa depan anak. Artikel ini membahas pengertian sindrom Down mosaik, bedanya dengan jenis lain, bagaimana kondisi ini terjadi, ciri dan kondisi kesehatan yang perlu dipantau, faktor risiko, cara diagnosis, serta dukungan tumbuh kembang. Sumber utamanya NDSS (Masyarakat Sindrom Down Nasional Amerika), MedlinePlus Genetics, NICHD, dan CDC. Gambaran umum sindrom Down ada di artikel ' + a('down-syndrome-adalah', 'down syndrome adalah') + '.'),
  toc(mSections),

  '<h2 id="pengertian">Apa itu sindrom Down mosaik</h2>',
  p('Tubuh manusia biasanya memiliki 46 kromosom di setiap sel, tersusun dalam 23 pasang. Sindrom Down terjadi bila ada salinan tambahan dari kromosom nomor 21, baik utuh maupun sebagian. ' + ext(URL_NDSS, 'NDSS') + ' menjelaskan bahwa sindrom Down mosaik didiagnosis bila ada campuran dua jenis sel, yaitu sebagian berisi 46 kromosom seperti biasa dan sebagian berisi 47 kromosom. Sel yang berisi 47 kromosom itulah yang memiliki kromosom 21 tambahan.'),
  p('Istilah mosaik sendiri tidak hanya dipakai untuk sindrom Down. ' + ext(URL_GG_MOS, 'National Human Genome Research Institute') + ' (lembaga riset genom Amerika Serikat) menjelaskan mosaikisme sebagai keadaan ketika seseorang memiliki sel dengan susunan genetik yang berbeda dari sel tubuh lainnya, misalnya karena penambahan atau kehilangan satu kromosom. Kondisi ini bisa berasal dari kesalahan genetik setelah pembuahan, pada masa sangat awal perkembangan embrio, atau lebih belakangan, dan dapat mengenai jenis sel apa pun.'),
  p(ext(URL_MPG_DS, 'MedlinePlus Genetics') + ' menyebut hanya sebagian sangat kecil orang dengan sindrom Down yang memiliki salinan tambahan kromosom 21 di sebagian sel tubuhnya saja, dan pada mereka kondisi ini disebut sindrom Down mosaik. Karena jumlah sel yang membawa kromosom tambahan berbeda pada setiap orang, gambaran kondisi ini juga bisa sangat beragam dari satu anak ke anak lain.'),
  p('Hal yang penting dipahami sejak awal: sindrom Down mosaik tetaplah sindrom Down. Anak tetap membutuhkan pemantauan kesehatan dan dukungan tumbuh kembang seperti anak dengan jenis sindrom Down lainnya. Yang berbeda adalah cara terjadinya, dan pada sebagian anak, jumlah ciri yang tampak.'),

  '<h2 id="jenis">Tiga jenis sindrom Down</h2>',
  p('NDSS membagi sindrom Down menjadi tiga jenis. Memahami ketiganya membantu orang tua membaca hasil pemeriksaan kromosom dan memahami penjelasan dokter.'),
  diag(`${IMG}/sindrom-down-mosaik-tiga-jenis.webp`, 'Diagram tiga jenis sindrom Down: trisomi 21 sekitar 95 persen, translokasi sekitar 3 persen, dan mosaik sekitar 2 persen kasus, beserta ciri masing-masing', 'Tiga jenis sindrom Down dan perkiraan persentase kasusnya menurut NDSS.'),
  p('<strong>Trisomi 21.</strong> Ini jenis yang paling umum. NDSS menyebut jenis ini mencakup 95 persen kasus. Sindrom Down biasanya disebabkan oleh kesalahan pembelahan sel yang disebut nondisjungsi: sebelum atau saat pembuahan, sepasang kromosom 21 di sel sperma atau sel telur gagal berpisah, sehingga embrio memiliki tiga salinan kromosom 21. Saat embrio berkembang, kromosom tambahan itu ikut tersalin ke setiap sel tubuh.'),
  p('<strong>Translokasi.</strong> NDSS menyebut jenis ini mencakup sekitar 3 persen kasus. Jumlah kromosom di dalam sel tetap 46, tetapi salinan tambahan kromosom 21, utuh atau sebagian, menempel ke kromosom lain, biasanya kromosom 14. NICHD (Institut Nasional Kesehatan Anak dan Perkembangan Manusia, Amerika Serikat) menyebut tidak ada perbedaan kognitif atau medis yang khas antara orang dengan translokasi dan orang dengan trisomi 21 lengkap.'),
  p('<strong>Mosaik.</strong> NDSS menyebut mosaik sebagai jenis sindrom Down yang paling jarang, hanya sekitar 2 persen dari seluruh kasus. ' + ext(URL_NICHD_DS, 'NICHD') + ' menyebut persentasenya kecil, kurang dari 5 persen kasus, dan menjelaskan bahwa pada mosaik sebagian besar sel tubuh memiliki kromosom tambahan tetapi sebagian lainnya tidak. Perbedaan angka antarsumber ini wajar karena perbedaan data yang dipakai, dan keduanya sepakat bahwa mosaik jarang ditemukan.'),
  diag(`${IMG}/sindrom-down-mosaik-perbandingan.webp`, 'Tabel visual perbandingan trisomi 21, translokasi, dan mosaik: letak kromosom tambahan, jumlah kromosom, faktor keturunan, dan kaitan dengan usia ibu', 'Perbandingan tiga jenis sindrom Down, dirangkum dari NDSS, NICHD, dan MedlinePlus Genetics.'),

  '<h2 id="terjadi">Bagaimana mosaik terjadi</h2>',
  p('Berbeda dengan trisomi 21 yang kesalahannya sudah terjadi di sel telur atau sperma, mosaik terjadi setelah pembuahan. MedlinePlus Genetics menjelaskan bahwa sindrom Down mosaik terjadi sebagai peristiwa acak saat pembelahan sel pada awal perkembangan janin. Akibatnya, sebagian sel tubuh memiliki dua salinan kromosom 21 seperti biasa, sedangkan sel lainnya memiliki tiga salinan.'),
  p('NICHD menjelaskan dua jalan yang bisa menghasilkan mosaik. Jalan pertama, kesalahan pembelahan sel terjadi di awal perkembangan setelah sel telur dan sperma yang normal bersatu. Jalan kedua, sejak pembuahan sudah ada kromosom 21 tambahan, lalu pada awal perkembangan sebagian sel kehilangan kromosom tambahan tersebut. Kedua jalan ini sama-sama berujung pada campuran dua jenis sel di dalam tubuh.'),
  diag(`${IMG}/sindrom-down-mosaik-cara-terjadi.webp`, 'Diagram dua jalan terjadinya sindrom Down mosaik: kesalahan pembelahan sel setelah pembuahan normal, atau sebagian sel kehilangan kromosom 21 tambahan', 'Dua jalan terjadinya sindrom Down mosaik menurut NICHD dan MedlinePlus Genetics. Keduanya peristiwa acak, bukan akibat perbuatan orang tua.'),
  p('Untuk memahami istilah nondisjungsi, NICHD memberi penjelasan sederhana. Biasanya ketika satu sel membelah menjadi dua, pasangan kromosom terpisah sehingga satu kromosom dari pasangan itu masuk ke satu sel dan pasangannya masuk ke sel lain. Pada nondisjungsi terjadi kesalahan: kedua kromosom dari satu pasangan masuk ke satu sel, sedangkan sel lainnya tidak mendapat kromosom dari pasangan itu sama sekali.'),
  p('Karena terjadi secara acak saat sel membelah, orang tua tidak perlu menyalahkan diri sendiri. Tidak ada makanan, kegiatan, atau perbuatan selama kehamilan yang disebut sumber-sumber di atas sebagai penyebab sindrom Down mosaik. MedlinePlus Genetics menyebut para peneliti meyakini bahwa salinan tambahan gen pada kromosom 21 mengganggu jalannya perkembangan, sehingga muncul ciri khas sindrom Down dan meningkatnya risiko masalah kesehatan.'),

  '<h2 id="ciri">Ciri dan kondisi kesehatan</h2>',
  p('Pertanyaan yang paling sering diajukan orang tua adalah apakah sindrom Down mosaik lebih ringan. CDC menyebut orang dengan sindrom Down mosaik mungkin memiliki lebih sedikit ciri sindrom Down. NDSS juga menyebut penelitian menunjukkan orang dengan sindrom Down mosaik mungkin memiliki lebih sedikit ciri dibanding jenis lain. Namun NDSS menegaskan bahwa generalisasi tidak mungkin dibuat karena kemampuan orang dengan sindrom Down sangat beragam. NICHD juga menyebut gejala seseorang dengan mosaik bisa berbeda dari gejala orang dengan trisomi 21 lengkap atau translokasi.'),
  p('Artinya, label mosaik tidak bisa dipakai untuk menebak kemampuan anak. Ada anak dengan mosaik yang cirinya hampir tidak terlihat, ada pula yang kebutuhannya mirip anak dengan trisomi 21. Yang paling bisa dipercaya adalah pengamatan langsung terhadap perkembangan anak dari waktu ke waktu bersama dokter dan terapis.'),
  p('Karena itu, kondisi kesehatan yang dikaitkan dengan sindrom Down secara umum tetap perlu dipantau pada anak dengan mosaik. MedlinePlus Genetics menyebut sindrom Down berkaitan dengan disabilitas intelektual yang biasanya ringan sampai sedang, wajah yang khas, dan tonus otot lemah (hipotonia) pada masa bayi. Sekitar separuh anak dengan sindrom Down lahir dengan kelainan jantung. Kelainan saluran cerna, seperti sumbatan usus, lebih jarang ditemukan.'),
  ul([
    '<strong>Tiroid.</strong> MedlinePlus Genetics menyebut sekitar 15 persen orang dengan sindrom Down memiliki kelenjar tiroid yang kurang aktif (hipotiroidisme). Pembahasan lengkapnya ada di artikel ' + a('hipotiroid-pada-anak-down-syndrome', 'hipotiroid pada anak down syndrome') + '.',
    '<strong>Pendengaran dan penglihatan.</strong> Risiko masalah pendengaran dan penglihatan meningkat menurut MedlinePlus Genetics. Lihat artikel ' + a('masalah-penglihatan-pada-anak-down-syndrome', 'masalah penglihatan pada anak down syndrome') + '.',
    '<strong>Pencernaan.</strong> MedlinePlus Genetics menyebut risiko refluks asam lambung dan penyakit seliaka (tidak tahan protein gandum bernama gluten) meningkat.',
    '<strong>Darah.</strong> Sebagian kecil anak dengan sindrom Down mengalami leukemia, yaitu kanker sel pembentuk darah, menurut MedlinePlus Genetics.',
    '<strong>Otot.</strong> Tonus otot yang lemah pada masa bayi memengaruhi perkembangan motorik. Latihan yang membantu dibahas di artikel ' + a('terapi-fisik-untuk-anak-hipotonia', 'terapi fisik untuk anak hipotonia') + '.',
  ]),
  p('Daftar di atas adalah angka untuk sindrom Down secara umum, bukan khusus mosaik. Sumber yang kami pakai tidak memuat angka terpisah untuk jenis mosaik, jadi pemeriksaan kesehatan anak sebaiknya mengikuti jadwal pemantauan yang dianjurkan dokter anak untuk sindrom Down. Kabar baiknya, NDSS mencatat kemajuan perawatan, terutama operasi jantung, membuat sebanyak 80 persen orang dewasa dengan sindrom Down mencapai usia 60 tahun, dan banyak yang hidup lebih lama. Topik ini dibahas juga di artikel ' + a('penuaan-pada-penyandang-down-syndrome', 'penuaan pada penyandang down syndrome') + '.'),

  '<h2 id="risiko">Faktor risiko dan apakah diturunkan</h2>',
  p('MedlinePlus Genetics menyebut sindrom Down mosaik, sama seperti trisomi 21, tidak diturunkan. NDSS juga menegaskan bahwa ketiga jenis sindrom Down adalah kondisi genetik (berkaitan dengan gen), tetapi hanya 1 persen dari seluruh kasus yang memiliki komponen keturunan. Faktor keturunan tidak berperan pada trisomi 21 dan mosaik. Komponen keturunan hanya ditemukan pada sepertiga kasus translokasi, yaitu bila salah satu orang tua membawa kromosom translokasi yang seimbang.'),
  p('Penyebab adanya kromosom tambahan masih belum diketahui. Menurut NDSS, usia adalah satu-satunya faktor yang dikaitkan dengan meningkatnya peluang memiliki bayi dengan sindrom Down jenis nondisjungsi atau mosaik. NDSS memberi gambaran peluang menurut usia ibu untuk sindrom Down secara umum, seperti pada tabel berikut.'),
  table('Peluang mengandung bayi dengan sindrom Down menurut usia ibu', ['Usia ibu', 'Perkiraan peluang', 'Sumber'], [
    ['35 tahun', 'Sekitar 1 dari 350', 'NDSS'],
    ['40 tahun', 'Sekitar 1 dari 100', 'NDSS'],
    ['45 tahun', 'Sekitar 1 dari 30', 'NDSS'],
    ['Semua usia', 'Peluang ada, meningkat seiring usia', 'MedlinePlus Genetics'],
  ]),
  p('Angka itu perlu dibaca dengan hati-hati. NDSS mencatat bahwa karena angka kelahiran lebih tinggi pada perempuan yang lebih muda, 51 persen anak dengan sindrom Down justru lahir dari perempuan berusia di bawah 35 tahun. NDSS juga menyebut tambahan kromosom 21 bisa berasal dari ayah maupun ibu, dan sekitar 5 persen kasus ditelusuri berasal dari ayah. MedlinePlus Genetics menambahkan bahwa sindrom Down terjadi pada sekitar 1 dari 700 bayi baru lahir.'),
  p('Bagi keluarga yang merencanakan kehamilan berikutnya, NDSS menyebut konseling genetik makin penting. Konselor genetik dapat menjelaskan jenis sindrom Down yang dialami anak dan apa artinya bagi kehamilan selanjutnya, terutama bila hasil pemeriksaan menunjukkan translokasi. NICHD juga menyebut pemeriksaan kromosom orang tua dapat memperlihatkan apakah translokasi menjadi penyebabnya.'),
  p('NDSS memberi gambaran peluang berulang yang sering ditanyakan keluarga. Setelah orang tua memiliki bayi dengan trisomi 21 (nondisjungsi) atau translokasi, peluang memiliki bayi lain dengan trisomi 21 diperkirakan 1 dari 100 sampai usia 40 tahun. Pada translokasi, peluang berulang sekitar 3 persen bila ayah pembawa dan 10 sampai 15 persen bila ibu pembawa. NDSS tidak menyebut angka berulang khusus untuk mosaik, sehingga pertanyaan tentang kehamilan berikutnya paling tepat dibicarakan langsung dengan konselor genetik atau dokter kandungan, dengan membawa hasil pemeriksaan kromosom anak.'),

  '<h2 id="diagnosis">Cara diagnosis sindrom Down mosaik</h2>',
  p('Pemeriksaan bisa dilakukan sebelum atau sesudah bayi lahir. NDSS dan CDC membedakan dua kelompok pemeriksaan kehamilan. <strong>Tes skrining</strong> hanya memperkirakan peluang janin memiliki sindrom Down dan tidak memberi kepastian. Sebagian besar tes skrining berupa tes darah dan USG. <strong>Tes diagnostik</strong> dapat memberi diagnosis pasti dengan ketepatan hampir 100 persen menurut NDSS, tetapi membawa risiko lebih besar. CDC juga mengingatkan bahwa baik tes skrining maupun tes diagnostik tidak bisa meramalkan seberapa besar dampak sindrom Down pada bayi.'),
  p('NDSS menyebut dua tes diagnostik yang tersedia selama kehamilan: CVS (pengambilan sampel jaringan plasenta) pada trimester pertama, antara minggu ke-11 dan ke-14, dan amniosentesis (pengambilan sampel air ketuban) pada trimester kedua, antara minggu ke-15 dan ke-20. Kedua prosedur ini membawa risiko keguguran sampai 1 persen. Keputusan menjalani tes ini sebaiknya dibicarakan dengan dokter kandungan.'),
  p('Setelah lahir, NDSS menjelaskan bahwa sindrom Down biasanya dikenali dari ciri fisik tertentu, seperti tonus otot rendah, satu garis dalam di telapak tangan, profil wajah yang sedikit datar, dan mata yang miring ke atas. Karena ciri-ciri ini bisa juga ada pada bayi tanpa sindrom Down, dokter memastikannya dengan analisis kromosom yang disebut kariotipe. Dokter mengambil sampel darah, memotret kromosom di dalam sel, lalu mengelompokkannya menurut ukuran, jumlah, dan bentuk.'),
  p('Pada anak dengan mosaik, ciri fisik bisa lebih sedikit, sehingga kariotipe menjadi kunci. Mosaik didiagnosis bila pemeriksaan menemukan campuran sel dengan 46 kromosom dan sel dengan 47 kromosom, seperti dijelaskan NDSS. Bila hasil pemeriksaan menyebut kata mosaik, jangan ragu meminta dokter atau konselor genetik menjelaskan arti hasil itu dengan bahasa yang mudah dipahami.'),

  '<h2 id="dukungan">Tumbuh kembang dan dukungan</h2>',
  p('MedlinePlus Genetics menyebut keterlambatan perkembangan sering dilaporkan pada anak dengan sindrom Down. Anak bisa mengalami masalah pertumbuhan, dan kemampuan bicara serta bahasanya berkembang lebih lambat dibanding anak lain. Ucapan anak juga bisa sulit dipahami. Sebagian anak menunjukkan masalah perhatian, perilaku obsesif kompulsif, atau sifat keras kepala dan tantrum, dan sebagian kecil juga didiagnosis gangguan spektrum autisme.'),
  diag(`${IMG}/sindrom-down-mosaik-langkah.webp`, 'Diagram alur enam langkah setelah diagnosis sindrom Down mosaik: pastikan diagnosis, konseling genetik, cek kesehatan, pantau tumbuh kembang, intervensi dini, serta sekolah dan komunitas', 'Langkah umum yang dapat ditempuh keluarga setelah diagnosis, disusun dari CDC, NDSS, dan MedlinePlus Genetics. Rencana rinci disusun bersama dokter anak.'),
  p('Walaupun gejala anak dengan mosaik bisa lebih ringan, pemantauan tetap penting agar kebutuhan anak tidak terlewat. CDC menegaskan bahwa orang yang didiagnosis sindrom Down dapat menjalani hidup yang sehat dengan perawatan yang mendukung, dan banyak di antaranya hidup bahagia dan sehat. Langkah yang umumnya ditempuh keluarga meliputi pemeriksaan kesehatan berkala, pemantauan tumbuh kembang, dan intervensi dini sesuai kebutuhan. Panduan intervensi dini ada di artikel ' + a('intervensi-dini', 'intervensi dini') + ' dan ' + a('langkah-langkah-deteksi-dini-tumbuh-kembang-anak', 'langkah deteksi dini tumbuh kembang anak') + '.'),
  ul([
    '<strong>Terapi wicara.</strong> Karena bicara dan bahasa berkembang lebih lambat, terapi wicara sering dibutuhkan. Penjelasannya ada di artikel ' + a('terapi-wicara', 'terapi wicara') + '.',
    '<strong>Terapi fisik dan okupasi.</strong> Membantu kekuatan otot, keseimbangan, dan kemandirian sehari-hari seperti makan dan berpakaian.',
    '<strong>Pendidikan yang sesuai.</strong> Banyak anak dengan sindrom Down belajar bersama teman sebaya di sekolah inklusi, dengan penyesuaian sesuai kebutuhan. Lihat artikel ' + a('program-pembelajaran-individual', 'program pembelajaran individual') + '.',
    '<strong>Dukungan keluarga.</strong> Bergabung dengan komunitas orang tua anak dengan sindrom Down membantu keluarga berbagi pengalaman dan informasi.',
  ]),
  p('Bahasa juga ikut membentuk cara pandang. NDSS menyediakan panduan bahasa yang dianjurkan (Preferred Language Guide). Di YUKA kami memakai sebutan yang mengutamakan orang, misalnya "anak dengan sindrom Down". Cara menyebut ini mengingatkan kita bahwa setiap anak adalah pribadi yang utuh, dengan minat, kemampuan, dan cita-citanya sendiri, bukan sekadar hasil pemeriksaan kromosom.'),
  p('Di YUKA, kami percaya setiap anak berkebutuhan khusus berhak mendapat kesempatan belajar yang setara. Orang tua yang baru menerima diagnosis sindrom Down mosaik untuk anaknya tidak sendirian. Mulailah dari langkah kecil: pahami hasil pemeriksaan, susun jadwal pemantauan kesehatan bersama dokter anak, dan kenali kekuatan anak sejak dini.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(mFaq),
];

articles.push({
  slug: 'sindrom-down-mosaik',
  titleTag: 'Sindrom Down Mosaik Adalah: Penyebab, Ciri, Diagnosis | YUKA',
  metaDesc: 'Sindrom Down mosaik adalah jenis sindrom Down ketika hanya sebagian sel memiliki kromosom 21 tambahan. Pelajari bedanya dengan trisomi 21 dan translokasi, cara terjadinya, ciri, faktor risiko, diagnosis kariotipe, dan dukungan tumbuh kembang, berdasarkan NDSS, NICHD, CDC, dan MedlinePlus.',
  keywords: 'sindrom down mosaik adalah, sindrom down mosaik, down syndrome mosaik, mosaicism down syndrome, jenis sindrom down',
  ogTitle: 'Sindrom Down Mosaik Adalah: Penyebab, Ciri, dan Diagnosis',
  ogDesc: 'Panduan untuk orang tua: memahami sindrom Down mosaik, bedanya dengan jenis lain, dan langkah setelah diagnosis.',
  h1: 'Sindrom Down Mosaik Adalah: Penyebab, Ciri, Diagnosis, dan Dukungannya',
  crumb: 'Sindrom Down Mosaik',
  category: 'Kesehatan',
  datePublished: '2026-12-25T08:00:00+07:00', dateModified: '2026-12-25T08:00:00+07:00',
  dateDisplay: '25 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/sindrom-down-mosaik-hero.webp`, w: 1200, h: 800,
    alt: 'Beberapa perempuan berbincang dan tersenyum di sebuah ruangan resmi dengan bendera di latar belakang saat acara peringatan Hari Down Syndrome Sedunia',
    caption: 'Peserta acara proklamasi Hari Down Syndrome Sedunia di Annapolis, Maryland, Amerika Serikat. Hari Down Syndrome Sedunia diperingati setiap 21 Maret.',
    credit: CM(M_HERO, 'Maryland GovPics', 'CC BY 2.0'),
  },
  bodyHtml: mBody.join('\n'), faq: mFaq,
  related: [
    { href: '/artikel/down-syndrome-adalah', title: 'Down Syndrome Adalah', desc: 'Gambaran umum sindrom Down.' },
    { href: '/artikel/hipotiroid-pada-anak-down-syndrome', title: 'Hipotiroid pada Anak Down Syndrome', desc: 'Pemantauan fungsi tiroid.' },
    { href: '/artikel/intervensi-dini', title: 'Intervensi Dini', desc: 'Dukungan sejak usia awal.' },
  ],
  tags: ['SindromDown', 'Mosaik', 'Genetika'],
  sources: [
    { url: URL_NDSS, label: 'NDSS: About Down Syndrome (jenis, persentase, usia ibu, keturunan, diagnosis, harapan hidup)' },
    { url: URL_MPG_DS, label: 'MedlinePlus Genetics: Down syndrome (ciri, kondisi kesehatan, frekuensi, penyebab, pewarisan)' },
    { url: URL_NICHD_DS, label: 'NICHD: What causes Down syndrome? (nondisjungsi, mosaik, translokasi)' },
    { url: URL_CDC_DS, label: 'CDC: About Down Syndrome (jenis mosaik, skrining dan tes diagnostik)' },
    { url: URL_GG_MOS, label: 'National Human Genome Research Institute: Mosaicism (pengertian mosaikisme)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter atau konseling genetik.',
});


// ---------------------------------------------------------------------------
// Artikel 4: executive function pada anak ADHD (26 Des 2026)
// Keyword: "executive function pada anak adhd" (tab Riset Keyword Batch 5)
// ---------------------------------------------------------------------------
const URL_HCDC_EF = 'https://developingchild.harvard.edu/resource-guides/guide-executive-function/';
const URL_HCDC_INB = 'https://developingchild.harvard.edu/resources/videos/inbrief-executive-function-skills-for-life-and-learning/';
const URL_HCDC_ACT = 'https://developingchild.harvard.edu/resources/handouts-tools/activities-guide-enhancing-and-practicing-executive-function-skills/';
const URL_NIMH_ADHD = 'https://www.nimh.nih.gov/health/publications/attention-deficit-hyperactivity-disorder-what-you-need-to-know';
const URL_CDC_ADHD_SX = 'https://www.cdc.gov/adhd/signs-symptoms/index.html';
const URL_CDC_ADHD_TX = 'https://www.cdc.gov/adhd/treatment/index.html';
const URL_CDC_ADHD_SCH = 'https://www.cdc.gov/adhd/treatment/classroom.html';
const E_HERO = 'https://commons.wikimedia.org/wiki/File:SMP_Muhammadiyah_1_Jombang-43.jpg';

const eSections = [
  ['pengertian', 'Apa itu executive function'],
  ['komponen', 'Tiga keterampilan inti executive function'],
  ['kaitan-adhd', 'Kaitan executive function dengan ADHD'],
  ['tanda', 'Tanda executive function yang masih lemah'],
  ['penanganan', 'Penanganan ADHD yang ikut membantu'],
  ['rumah', 'Melatih executive function di rumah'],
  ['sekolah', 'Dukungan di sekolah'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const eFaq = [
  { q: 'Apa itu executive function pada anak?', a: 'Executive function atau fungsi eksekutif adalah sekumpulan keterampilan berpikir yang membantu anak merencanakan, memusatkan perhatian, berganti tugas, dan mengerjakan beberapa hal sekaligus. Pusat Perkembangan Anak Universitas Harvard menggambarkannya seperti menara kendali lalu lintas udara di otak yang mengatur informasi, membuat keputusan, dan merencanakan ke depan.' },
  { q: 'Apa saja komponen executive function?', a: 'Harvard menggambarkan executive function sebagai kemampuan untuk fokus, menyimpan dan mengolah informasi di dalam pikiran, menyaring gangguan, dan berganti haluan. Ketiganya sering diringkas sebagai memori kerja, kontrol diri atau kontrol hambatan, dan fleksibilitas berpikir.' },
  { q: 'Apakah anak ADHD pasti punya masalah executive function?', a: 'Tidak bisa digeneralisasi. NIMH menyebut pemeriksaan ADHD bisa mencakup tes psikologi yang menilai memori kerja dan fungsi eksekutif, seperti merencanakan dan mengambil keputusan, untuk melihat kekuatan dan tantangan anak. Hasilnya berbeda pada setiap anak, jadi perlu dinilai satu per satu oleh profesional.' },
  { q: 'Apa tanda executive function yang lemah pada anak ADHD?', a: 'Tanda yang sering terlihat sejalan dengan gejala kurang perhatian yang dijelaskan NIMH: sulit mengatur tugas dan waktu, sering kehilangan barang seperti tas dan buku, lupa kegiatan harian atau tugas sekolah, sulit mengikuti instruksi sampai selesai, dan mudah teralih oleh hal lain.' },
  { q: 'Apakah executive function bisa dilatih?', a: 'Bisa. Harvard menegaskan tidak ada yang lahir dengan keterampilan ini, tetapi setiap orang lahir dengan potensi untuk mengembangkannya lewat interaksi dan latihan. NIMH juga menyebut latihan kognitif dapat sedikit memperbaiki tugas yang dilatih, seperti memori, perhatian, kontrol hambatan, perencanaan, dan fleksibilitas berpikir, walaupun tidak banyak mengubah gejala inti hiperaktif dan impulsif.' },
  { q: 'Terapi apa yang dianjurkan untuk anak ADHD?', a: 'Menurut CDC, untuk anak di bawah 6 tahun, American Academy of Pediatrics menganjurkan pelatihan orang tua dalam manajemen perilaku sebagai penanganan pertama sebelum mencoba obat. Untuk anak 6 tahun ke atas, anjurannya gabungan obat dan terapi perilaku, dan sekolah dapat menjadi bagian dari penanganan.' },
  { q: 'Bagaimana guru membantu siswa ADHD yang sulit mengatur tugas?', a: 'CDC menyebut pelatihan keterampilan organisasi di sekolah mengajarkan anak mengatur waktu, merencanakan, dan merapikan perlengkapan sekolah. CDC juga menyarankan tugas yang jelas, peringatan sebelum pergantian kegiatan, umpan balik positif yang sering, mengurangi gangguan di kelas, dan komunikasi rutin dengan orang tua.' },
  { q: 'Apakah obat ADHD memperbaiki executive function?', a: 'CDC menyebut 70 sampai 80 persen anak dengan ADHD mengalami gejala yang lebih sedikit saat minum obat stimulan, dan NIMH menyebut stimulan bekerja dengan meningkatkan zat kimia otak yang berperan dalam berpikir dan perhatian. Namun obat bukan satu-satunya jalan, dan keputusan obat selalu diambil bersama dokter dengan memperhatikan efek samping.' },
];

addDiagram(`${IMG}/executive-function-tiga-inti.webp`, svg.cards('Tiga keterampilan inti', 'Dirangkum dari Pusat Perkembangan Anak Harvard', [
  { h: 'Memori kerja', items: ['Menyimpan informasi di pikiran', 'Mengolahnya untuk tugas', 'Contoh: ingat instruksi tiga langkah'] },
  { h: 'Kontrol diri', items: ['Menyaring gangguan', 'Menahan dorongan sesaat', 'Contoh: tetap mengerjakan PR walau ada TV'] },
  { h: 'Fleksibilitas berpikir', items: ['Berganti haluan', 'Menyesuaikan rencana', 'Contoh: pindah dari main ke belajar'] },
]));
addDiagram(`${IMG}/executive-function-tanda.webp`, svg.grid('Tanda sehari-hari yang perlu diperhatikan', 'Berdasarkan gejala kurang perhatian menurut NIMH', ['Keterampilan', 'Tanda yang terlihat', 'Contoh di rumah atau sekolah'], [
  ['Mengatur tugas dan waktu', 'Sulit mengatur kegiatan dan tenggat', 'PR baru dikerjakan larut malam'],
  ['Mengingat', 'Lupa kegiatan harian dan tugas', 'Lupa membawa buku atau tugas'],
  ['Merawat barang', 'Sering kehilangan barang', 'Tas, buku, atau alat tulis hilang'],
  ['Menyelesaikan tugas', 'Sulit mengikuti instruksi sampai selesai', 'Pekerjaan berhenti di tengah jalan'],
  ['Menjaga fokus', 'Mudah teralih oleh hal lain', 'Berhenti menulis karena suara di luar'],
], [270, 400, 438]));
addDiagram(`${IMG}/executive-function-rumah.webp`, svg.flow('Melatih executive function di rumah', 'Disusun dari NIMH, CDC, dan Harvard', [
  { h: 'Aturan jelas', d: 'Bahasa singkat dan langsung, lalu puji perilaku yang sesuai.' },
  { h: 'Pecah tugas', d: 'Tugas besar dibagi menjadi langkah kecil yang bisa diselesaikan.' },
  { h: 'Tulis dan tempel', d: 'Daftar tugas, jadwal, dan pengingat di tempat yang terlihat.' },
  { h: 'Dampingi', d: 'Hadir dan terlibat saat anak bekerja agar ia tetap di jalur.' },
  { h: 'Main sambil latih', d: 'Permainan yang melatih memori, aturan, dan menunggu giliran.' },
  { h: 'Rutinitas tetap', d: 'Jadwal harian yang bisa ditebak, dengan peringatan sebelum berganti.' },
]));
addDiagram(`${IMG}/executive-function-kelas.webp`, svg.cards('Dukungan di kelas', 'Strategi yang disebut CDC untuk siswa ADHD', [
  { h: 'Tugas', items: ['Instruksi jelas dan dicek pemahamannya', 'Tugas pendek, tidak berulang', 'Pilihan cara menunjukkan hasil'] },
  { h: 'Lingkungan', items: ['Kurangi gangguan', 'Peringatan sebelum pergantian', 'Waktu istirahat'] },
  { h: 'Umpan balik', items: ['Pujian sering untuk perilaku positif', 'Laporan harian ke orang tua', 'Sistem penghargaan'] },
  { h: 'Keterampilan', items: ['Latihan mengatur waktu', 'Latihan merencanakan', 'Merapikan perlengkapan'] },
]));

const eBody = [
  p('<strong>Executive function pada anak ADHD</strong> adalah kumpulan keterampilan berpikir, seperti merencanakan, mengingat instruksi, menahan dorongan, dan berganti tugas, yang sering menjadi tantangan sehari-hari bagi anak dengan ADHD (attention deficit hyperactivity disorder). ' + ext(URL_HCDC_EF, 'Pusat Perkembangan Anak Universitas Harvard') + ' menggambarkan executive function seperti menara kendali lalu lintas udara di otak, yang membantu kita mengelola informasi, membuat keputusan, dan merencanakan ke depan.'),
  p('Orang tua anak ADHD sering mengeluhkan hal yang mirip: anak lupa membawa buku, PR tidak selesai, kamar berantakan, atau instruksi baru dijalankan separuh. Keluhan seperti ini kerap dianggap malas atau tidak disiplin, padahal banyak di antaranya berkaitan dengan keterampilan yang memang masih berkembang. Artikel ini membahas pengertian executive function, tiga keterampilan intinya, kaitannya dengan ADHD, tanda-tanda yang perlu diperhatikan, penanganan, serta cara melatihnya di rumah dan di sekolah. Sumber utamanya Harvard, NIMH (Institut Nasional Kesehatan Mental Amerika Serikat), dan CDC.'),
  toc(eSections),

  '<h2 id="pengertian">Apa itu executive function</h2>',
  p('Dalam bahasa Indonesia, executive function biasa disebut fungsi eksekutif. Harvard menjelaskan bahwa keterampilan executive function membantu kita merencanakan, memusatkan perhatian, berganti haluan, dan mengerjakan beberapa tugas sekaligus. Keterampilan ini dibutuhkan di setiap tahap kehidupan, dari masa kanak-kanak sampai dewasa.'),
  p('Perumpamaan menara kendali dipakai Harvard dengan sengaja. Di bandara yang sibuk, menara kendali mengatur kedatangan dan keberangkatan puluhan pesawat di beberapa landasan sekaligus. Di otak, ' + ext(URL_HCDC_INB, 'Harvard') + ' menyebut mekanisme serupa itulah fungsi eksekutif, yaitu sekelompok keterampilan yang membantu kita memperhatikan beberapa aliran informasi sekaligus dan mengubah rencana bila perlu.'),
  p('Contoh sehari-harinya sangat dekat dengan kehidupan keluarga. Harvard memberi gambaran orang tua yang menyiapkan makan malam sambil membantu PR anak dan mencatat janji yang harus dijadwalkan, atau orang yang memilih menarik napas panjang alih-alih membunyikan klakson saat mobil di depannya tidak langsung bergerak ketika lampu hijau. Semua itu memerlukan kemampuan mengatur perhatian, mengingat, dan menahan diri.'),
  p('Kabar baiknya, keterampilan ini bisa tumbuh. Harvard menegaskan bahwa tidak ada orang yang lahir dengan keterampilan executive function, tetapi setiap orang lahir dengan kemampuan untuk mengembangkannya. Menurut Harvard, membangun dasar-dasar awal keterampilan ini termasuk tugas paling penting sekaligus paling menantang pada masa anak usia dini, dan kekuatannya sangat penting bagi perkembangan yang sehat sepanjang masa kanak-kanak, remaja, sampai awal dewasa. Harvard juga menekankan bahwa lingkungan tempat anak tinggal, belajar, tumbuh, dan bermain dapat dirancang untuk mendukung anak membangun keterampilan ini, sehingga rumah dan sekolah sama-sama berperan.'),

  '<h2 id="komponen">Tiga keterampilan inti executive function</h2>',
  p('Harvard menggambarkan executive function sebagai kemampuan untuk fokus, menyimpan dan mengolah informasi di dalam pikiran, menyaring gangguan, dan berganti haluan. Kemampuan ini sering dirangkum menjadi tiga keterampilan inti yang saling terkait.'),
  diag(`${IMG}/executive-function-tiga-inti.webp`, 'Diagram tiga keterampilan inti executive function: memori kerja, kontrol diri, dan fleksibilitas berpikir, masing-masing dengan contoh', 'Tiga keterampilan inti executive function, dirangkum dari Pusat Perkembangan Anak Harvard. Contoh sehari-hari disusun Tim YUKA.'),
  p('<strong>Memori kerja.</strong> Kemampuan menyimpan informasi di dalam pikiran lalu mengolahnya. Harvard memberi contoh mengingat nomor telepon yang baru disebutkan tetangga sampai sempat menuliskannya. Pada anak, memori kerja dipakai saat mengikuti instruksi tiga langkah dari guru, misalnya "buka buku, kerjakan nomor lima, lalu kumpulkan".'),
  p('<strong>Kontrol diri atau kontrol hambatan.</strong> Kemampuan menyaring gangguan dan menahan dorongan sesaat. Contoh dari Harvard adalah menarik napas alih-alih langsung membunyikan klakson. Pada anak, keterampilan ini dipakai saat menunggu giliran bicara, tetap mengerjakan tugas walau teman bercanda, atau tidak langsung merebut mainan.'),
  p('<strong>Fleksibilitas berpikir.</strong> Kemampuan berganti haluan dan menyesuaikan rencana. Harvard memberi contoh orang tua yang fokus pada pekerjaan saat diperlukan dan pada keluarga saat keluarga membutuhkan. Pada anak, keterampilan ini terlihat saat ia bisa beralih dari bermain ke belajar, atau mencoba cara lain ketika cara pertama tidak berhasil.'),
  p('Ketiga keterampilan ini bekerja bersama. Mengerjakan PR matematika, misalnya, membutuhkan memori kerja untuk mengingat langkah soal, kontrol diri untuk tidak tergoda bermain, dan fleksibilitas untuk mencoba cara lain saat jawabannya keliru. Kemampuan merencanakan dan mengatur yang sering kita sebut "pandai mengatur diri" pada dasarnya lahir dari gabungan ketiganya.'),

  '<h2 id="kaitan-adhd">Kaitan executive function dengan ADHD</h2>',
  p(ext(URL_NIMH_ADHD, 'NIMH') + ' menjelaskan ADHD sebagai gangguan perkembangan yang ditandai gejala kurang perhatian, hiperaktivitas, dan impulsivitas yang menetap. Sebagian orang terutama mengalami gejala kurang perhatian, sebagian lain terutama hiperaktif dan impulsif, dan sebagian mengalami keduanya. Kurang perhatian berarti kesulitan memusatkan perhatian, hiperaktivitas berarti menunjukkan energi berlebih atau terlalu banyak bergerak dan berbicara, sedangkan impulsivitas berarti bertindak tanpa berpikir atau kesulitan mengendalikan diri.'),
  p('Bila dibandingkan, banyak gejala kurang perhatian yang dijelaskan NIMH bersinggungan dengan keterampilan executive function: kesulitan mengatur tugas dan kegiatan, mengatur waktu, dan memenuhi tenggat; kesulitan mengikuti instruksi atau menyelesaikan tugas; sering kehilangan barang; mudah teralih; serta lupa kegiatan harian atau tugas. Impulsivitas, yaitu bertindak tanpa berpikir, juga dekat dengan keterampilan kontrol diri.'),
  p('NIMH juga menyebut bahwa dalam proses pemeriksaan ADHD, tenaga profesional dapat memberikan tes psikologi yang menilai keterampilan kognitif seperti memori kerja dan fungsi eksekutif (kemampuan seperti merencanakan dan mengambil keputusan), kemampuan visual dan spasial, atau penalaran. Tes seperti ini membantu mengenali kekuatan dan tantangan anak, serta mengenali atau menyingkirkan kemungkinan kesulitan belajar. Artinya, profil executive function setiap anak ADHD bisa berbeda dan perlu dinilai satu per satu.'),
  p(ext(URL_CDC_ADHD_SX, 'CDC') + ' menyebut ADHD dapat muncul dalam tiga bentuk: dominan kurang perhatian, dominan hiperaktif-impulsif, atau gabungan keduanya, dan bentuknya bisa berubah seiring waktu. Pada bentuk dominan kurang perhatian, CDC menggambarkan anak sulit mengatur atau menyelesaikan tugas, memperhatikan detail, atau mengikuti instruksi dan percakapan, mudah teralih, dan lupa detail rutinitas harian. Gambaran ini sangat dekat dengan keterampilan executive function. Pengertian ADHD yang lebih lengkap ada di artikel ' + a('adhd-adalah', 'ADHD adalah') + ' dan ' + a('perbedaan-autis-dan-adhd', 'perbedaan autis dan ADHD') + '.'),
  p('CDC juga menegaskan bahwa wajar bila anak sesekali sulit fokus atau berperilaku, tetapi anak dengan ADHD tidak sekadar tumbuh keluar dari perilaku itu. Gejalanya berlanjut, bisa berat, dan menimbulkan kesulitan di sekolah, di rumah, atau dengan teman. Karena itu, keluhan seperti sering lupa atau berantakan yang terus berulang sebaiknya tidak langsung dicap malas.'),

  '<h2 id="tanda">Tanda executive function yang masih lemah</h2>',
  p('Tabel visual berikut merangkum tanda sehari-hari berdasarkan gejala kurang perhatian menurut NIMH. Tanda-tanda ini bukan alat diagnosis, tetapi membantu orang tua dan guru menggambarkan kesulitan anak secara lebih tepat saat berkonsultasi.'),
  diag(`${IMG}/executive-function-tanda.webp`, 'Tabel visual lima keterampilan yang sering menjadi tantangan: mengatur tugas dan waktu, mengingat, merawat barang, menyelesaikan tugas, dan menjaga fokus, dengan tanda dan contohnya', 'Tanda sehari-hari yang berkaitan dengan executive function, berdasarkan gejala kurang perhatian menurut NIMH. Contoh disusun Tim YUKA.'),
  ul([
    '<strong>Sulit memulai dan menyelesaikan tugas.</strong> NIMH menyebut kesulitan menyelesaikan tugas yang memerlukan perhatian berkelanjutan, seperti PR dan proyek besar.',
    '<strong>Kesalahan karena kurang teliti.</strong> NIMH menyebut kesulitan memperhatikan detail yang berujung pada kesalahan ceroboh di sekolah.',
    '<strong>Tidak tampak mendengarkan.</strong> Anak sulit mendengarkan saat diajak bicara langsung, menurut NIMH.',
    '<strong>Fokus berlebihan pada hal yang disukai.</strong> CDC mencatat anak dengan ADHD bisa sangat tenggelam dalam kegiatan yang menarik minatnya dan butuh bantuan tambahan untuk mengalihkan perhatian.',
    '<strong>Kesulitan pada masa remaja.</strong> NIMH menyebut remaja dengan ADHD biasanya tidak lagi terlalu hiperaktif, tetapi gejala kurang perhatian dan impulsivitas umumnya berlanjut dan dapat menimbulkan tantangan akademik, organisasi, atau hubungan.',
  ]),
  p('Perlu diingat, CDC menyebut tidak ada satu tes tunggal untuk mendiagnosis ADHD, dan banyak masalah lain seperti gangguan tidur, kecemasan, depresi, dan jenis kesulitan belajar tertentu dapat menimbulkan gejala serupa. Karena itu, langkah pertama bila orang tua khawatir adalah berbicara dengan tenaga kesehatan. Proses diagnosis di Indonesia dibahas di artikel ' + a('diagnosis-adhd-di-indonesia', 'diagnosis ADHD di Indonesia') + '.'),

  '<h2 id="penanganan">Penanganan ADHD yang ikut membantu</h2>',
  p(ext(URL_CDC_ADHD_TX, 'CDC') + ' menyebut terapi perilaku dapat membantu mengurangi perilaku bermasalah dan meningkatkan keterampilan regulasi diri, dan sebaiknya dimulai segera setelah diagnosis. Regulasi diri sangat dekat dengan executive function, karena keduanya menyangkut kemampuan anak mengatur perhatian, perasaan, dan tindakannya.'),
  table('Anjuran penanganan ADHD menurut usia', ['Usia anak', 'Anjuran penanganan', 'Sumber'], [
    ['Di bawah 6 tahun', 'Pelatihan orang tua dalam manajemen perilaku sebagai langkah pertama, sebelum mencoba obat', 'CDC, merujuk American Academy of Pediatrics'],
    ['6 sampai 12 tahun', 'Obat dan terapi perilaku bersama, termasuk pelatihan orang tua; sekolah ikut menjadi bagian penanganan', 'CDC'],
    ['Remaja', 'Obat bersama jenis terapi perilaku dan pelatihan lain untuk remaja', 'CDC'],
    ['Semua usia', 'Dukungan sekolah seperti manajemen perilaku di kelas dan latihan keterampilan organisasi', 'CDC'],
  ]),
  p('<strong>Pelatihan orang tua.</strong> CDC menyebut pelatihan orang tua dalam manajemen perilaku memberi orang tua keterampilan dan strategi untuk membantu anaknya, dan pada anak kecil terbukti bekerja sama baiknya dengan obat. Anak kecil juga lebih banyak mengalami efek samping obat ADHD dibanding anak yang lebih besar, sehingga terapi perilaku menjadi langkah awal yang penting.'),
  p('<strong>Terapi perilaku dan CBT.</strong> NIMH menjelaskan terapi perilaku dapat berupa bantuan praktis, seperti mengatur tugas atau menyelesaikan pekerjaan sekolah, belajar keterampilan sosial, atau memantau perilaku sendiri. Terapi perilaku kognitif membantu anak menyadari tantangan perhatian dan konsentrasinya, lalu melatih keterampilan untuk meningkatkan fokus dan keteraturan, misalnya dengan memecah tugas besar menjadi langkah kecil yang lebih mudah dikelola. Lihat juga artikel ' + a('terapi-perilaku-kognitif-anak', 'terapi perilaku kognitif anak') + '.'),
  p('<strong>Latihan kognitif.</strong> NIMH menyebut latihan kognitif terbukti sedikit memperbaiki tugas yang dilatih, misalnya memori, perhatian, kontrol hambatan, perencanaan, dan fleksibilitas berpikir pada orang dengan ADHD. Namun perbaikan itu biasanya tidak berpindah menjadi perubahan pada gejala inti ADHD, yaitu impulsivitas dan hiperaktivitas. Jadi latihan semacam ini sebaiknya dianggap pelengkap, bukan pengganti penanganan utama.'),
  p('<strong>Obat.</strong> CDC menyebut 70 sampai 80 persen anak dengan ADHD mengalami gejala yang lebih sedikit saat minum obat stimulan, dan NIMH menjelaskan stimulan bekerja dengan meningkatkan kadar zat kimia otak yang berperan dalam berpikir dan perhatian. CDC juga mengingatkan kemungkinan efek samping seperti sulit tidur dan berkurangnya nafsu makan, sehingga dosis perlu dipantau dan disesuaikan oleh dokter.'),

  '<h2 id="rumah">Melatih executive function di rumah</h2>',
  p('Harvard menegaskan bahwa walaupun kita tidak lahir dengan keterampilan executive function, kita lahir dengan potensi untuk mengembangkannya melalui interaksi dan latihan. Harvard bahkan menyusun ' + ext(URL_HCDC_ACT, 'panduan aktivitas') + ' berisi berbagai kegiatan dan permainan sesuai usia, dari bayi sampai remaja, yang dapat dipakai orang dewasa untuk mendukung dan menguatkan keterampilan ini pada anak.'),
  diag(`${IMG}/executive-function-rumah.webp`, 'Diagram alur enam cara melatih executive function di rumah: aturan jelas, pecah tugas, tulis dan tempel, dampingi, main sambil latih, dan rutinitas tetap', 'Cara melatih executive function di rumah, disusun dari NIMH, CDC, dan Harvard. Sesuaikan dengan usia dan kemampuan anak.'),
  ul([
    '<strong>Aturan yang jelas dan pujian yang konsisten.</strong> NIMH menyarankan memakai bahasa yang jelas, sederhana, dan langsung untuk menjelaskan aturan dan harapan, lalu memberi penguatan positif berupa pujian atau hadiah yang konsisten untuk perilaku yang diharapkan. Contoh sistem penghargaan ada di artikel ' + a('positive-behavior-support-pbs-anak', 'positive behavior support') + '.',
    '<strong>Pecah tugas besar.</strong> Sejalan dengan contoh terapi perilaku kognitif dari NIMH, tugas seperti "rapikan kamar" lebih mudah bila dipecah menjadi "masukkan baju kotor ke keranjang", "susun buku di rak", dan seterusnya.',
    '<strong>Tulis dan tempel pengingat.</strong> NIMH menyarankan remaja dan orang dewasa dengan ADHD memprioritaskan tugas yang mendesak dan menuliskan tugas, pesan, janji, dan pengingat penting. Untuk anak, daftar bergambar atau jadwal visual bisa membantu, seperti dibahas di artikel ' + a('jadwal-harian-anak-adhd', 'jadwal harian anak ADHD') + '.',
    '<strong>Dampingi, bukan mengambil alih.</strong> NIMH menyebut orang tua dapat memberi bantuan praktis atau sekadar hadir dan terlibat saat anak bekerja, sehingga anak merasa bertanggung jawab, termotivasi, dan tetap fokus.',
    '<strong>Bersabar dan fleksibel.</strong> NIMH mengingatkan bahwa ADHD bisa membuat frustrasi baik bagi anak maupun orang di sekitarnya, dan sebagian anak perlu strategi yang berbeda untuk berhasil.',
    '<strong>Beri ruang untuk minat.</strong> NIMH menyarankan memberi kesempatan anak mencoba berbagai kegiatan agar ia menemukan bakat uniknya dan percaya diri dengan kemampuannya.',
  ]),
  p('Permainan sederhana juga bisa menjadi latihan. Permainan yang menuntut anak mengingat aturan, menunggu giliran, atau berhenti saat musik berhenti melatih memori kerja dan kontrol diri tanpa terasa seperti belajar. Kuncinya adalah konsisten, singkat, dan menyenangkan. Pengelolaan emosi yang sering ikut menjadi tantangan dibahas di artikel ' + a('cara-mendukung-emosi-anak-berkebutuhan-khusus', 'mendukung emosi anak berkebutuhan khusus') + '.'),

  '<h2 id="sekolah">Dukungan di sekolah</h2>',
  p(ext(URL_CDC_ADHD_SCH, 'CDC') + ' menyebut anak dengan ADHD bisa berhasil di sekolah dengan dukungan orang tua, guru, dan pihak sekolah. American Academy of Pediatrics, yang dikutip CDC, menganjurkan agar lingkungan sekolah menjadi bagian dari setiap rencana penanganan ADHD. Dua strategi sekolah yang menurut CDC terbukti membantu adalah manajemen perilaku di kelas dan pelatihan keterampilan organisasi.'),
  p('Manajemen perilaku di kelas, menurut CDC, membantu siswa membangun perilaku positif dengan sistem penghargaan atau laporan harian, dan mengurangi perilaku negatif. Pelatihan keterampilan organisasi mengajarkan anak mengatur waktu, merencanakan, dan merapikan perlengkapan sekolah agar belajarnya optimal dan gangguan berkurang. Dua keterampilan terakhir ini adalah wujud nyata executive function di sekolah.'),
  p('CDC mencatat bahwa walaupun sebagian besar penelitian tentang manajemen perilaku di kelas dilakukan di sekolah dasar, pendekatan ini terbukti bekerja untuk siswa dari semua usia. Namun menurut laporan orang tua di Amerika Serikat, hanya sekitar 1 dari 3 anak dengan ADHD yang mendapat manajemen perilaku di kelas. CDC juga menyebut sebagian besar siswa dengan ADHD tidak belajar di kelas pendidikan khusus, tetapi tetap membutuhkan dukungan tambahan setiap hari. Untuk anak yang ikut program anak usia dini seperti PAUD, strategi ini biasanya paling efektif bila orang tua dan pendidik bekerja sama membantu anak.'),
  diag(`${IMG}/executive-function-kelas.webp`, 'Diagram empat kelompok dukungan di kelas untuk siswa ADHD: tugas, lingkungan, umpan balik, dan keterampilan', 'Strategi dukungan di kelas yang disebut CDC untuk siswa dengan ADHD.'),
  p('CDC juga memberi contoh langkah praktis untuk guru: memberi umpan balik dan perhatian yang sering untuk perilaku positif, memberi peringatan tambahan sebelum pergantian kegiatan atau perubahan rutinitas, membuat tugas yang jelas dan mengecek apakah siswa paham, memberi pilihan cara menunjukkan penguasaan materi, mengurangi gangguan di kelas, membuat tugas yang tidak panjang dan berulang, mengamati dan berbicara dengan siswa tentang apa yang membantu atau mengganggunya, serta berkomunikasi rutin dengan orang tua. CDC juga menyebut anak dengan ADHD lebih terbantu oleh disiplin positif yang membuat rutinitas lebih bisa ditebak dan dicapai, dibanding disiplin yang menghukum.'),
  p('NIMH menambahkan contoh penyesuaian di sekolah, seperti tempat duduk yang diutamakan, beban tugas yang dikurangi, dan tambahan waktu ujian. Di Indonesia, penyesuaian seperti ini dapat dituangkan dalam ' + a('program-pembelajaran-individual', 'program pembelajaran individual') + ', dan guru dapat memperdalam pengelolaan kelas lewat artikel ' + a('classroom-management-kelas-inklusi', 'classroom management kelas inklusi') + '. Kerja sama erat antara sekolah, orang tua, dan tenaga kesehatan, seperti ditegaskan CDC, membuat anak mendapat dukungan yang ia butuhkan.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(eFaq),
];

articles.push({
  slug: 'executive-function-pada-anak-adhd',
  titleTag: 'Executive Function pada Anak ADHD: Tanda dan Cara Melatih | YUKA',
  metaDesc: 'Executive function pada anak ADHD: pengertian fungsi eksekutif, tiga keterampilan inti (memori kerja, kontrol diri, fleksibilitas), kaitannya dengan gejala ADHD, tanda sehari-hari, penanganan, serta cara melatihnya di rumah dan sekolah, berdasarkan Harvard, NIMH, dan CDC.',
  keywords: 'executive function pada anak adhd, fungsi eksekutif anak, executive function adalah, memori kerja anak adhd, melatih fungsi eksekutif',
  ogTitle: 'Executive Function pada Anak ADHD: Tanda dan Cara Melatihnya',
  ogDesc: 'Panduan untuk orang tua dan guru: memahami fungsi eksekutif, mengenali tantangannya pada anak ADHD, dan cara melatihnya.',
  h1: 'Executive Function pada Anak ADHD: Pengertian, Tanda, dan Cara Melatihnya',
  crumb: 'Executive Function pada Anak ADHD',
  category: 'Pendidikan',
  datePublished: '2026-12-26T08:00:00+07:00', dateModified: '2026-12-26T08:00:00+07:00',
  dateDisplay: '26 Desember 2026', readTime: '15 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/executive-function-hero.webp`, w: 1200, h: 800,
    alt: 'Deretan pohon dalam polybag di halaman sebuah sekolah dengan gedung beratap genteng di belakangnya',
    caption: 'Lingkungan SMP Muhammadiyah 1 Jombang. CDC menganjurkan agar sekolah menjadi bagian dari rencana penanganan ADHD.',
    credit: CM(E_HERO, 'Indonesiagood', 'CC BY 4.0'),
  },
  bodyHtml: eBody.join('\n'), faq: eFaq,
  related: [
    { href: '/artikel/adhd-adalah', title: 'ADHD Adalah', desc: 'Pengertian dan gejala ADHD.' },
    { href: '/artikel/jadwal-harian-anak-adhd', title: 'Jadwal Harian Anak ADHD', desc: 'Rutinitas yang membantu anak.' },
    { href: '/artikel/diagnosis-adhd-di-indonesia', title: 'Diagnosis ADHD di Indonesia', desc: 'Langkah pemeriksaan ADHD.' },
  ],
  tags: ['ADHD', 'ExecutiveFunction', 'FungsiEksekutif'],
  sources: [
    { url: URL_HCDC_EF, label: 'Harvard Center on the Developing Child: A Guide to Executive Function (pengertian, perumpamaan menara kendali)' },
    { url: URL_HCDC_INB, label: 'Harvard Center on the Developing Child: InBrief Executive Function (fokus, memori kerja, menyaring gangguan, berganti haluan)' },
    { url: URL_HCDC_ACT, label: 'Harvard Center on the Developing Child: Activities Guide (melatih executive function sesuai usia)' },
    { url: URL_NIMH_ADHD, label: 'NIMH: ADHD, What You Need to Know (gejala, pemeriksaan fungsi eksekutif, terapi, latihan kognitif, tips orang tua)' },
    { url: URL_CDC_ADHD_SX, label: 'CDC: Symptoms of ADHD (bentuk ADHD dan gejalanya)' },
    { url: URL_CDC_ADHD_TX, label: 'CDC: Treatment of ADHD (terapi perilaku, anjuran per usia, obat)' },
    { url: URL_CDC_ADHD_SCH, label: 'CDC: ADHD in the Classroom (manajemen perilaku, pelatihan organisasi, tips guru)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter atau psikolog.',
});


// ---------------------------------------------------------------------------
// Artikel 5: milestone sosial emosional anak 0-3 tahun (27 Des 2026)
// Keyword: "milestone sosial emosional anak 0-3 tahun" (tab Riset Keyword Batch 5)
// Foto isi: frame video Dokumentasi YUKA (21 Jan 2026, 20260121_115836.mp4 detik 20,5,
// papan "Kata Ajaib"), adegan berbeda dari foto artikel 24 Des (jendela foto asli 1 dari 3).
// ---------------------------------------------------------------------------
const MS = (m) => `https://www.cdc.gov/act-early/milestones/${m}.html`;
const URL_CDC_AE = 'https://www.cdc.gov/act-early/about/index.html';
const S_HERO = 'https://commons.wikimedia.org/wiki/File:Wali_bersama_siswa_kelas_VII_B_SMPN_Satap_Oebelo_TTS.jpg';

const sSections = [
  ['pengertian', 'Apa itu perkembangan sosial emosional'],
  ['bayi', 'Usia 0 sampai 12 bulan'],
  ['batita', 'Usia 1 sampai 2 tahun'],
  ['dua-tiga', 'Usia 2 sampai 3 tahun'],
  ['stimulasi', 'Cara menstimulasi sosial emosional anak'],
  ['waspada', 'Kapan perlu waspada'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const sFaq = [
  { q: 'Apa itu milestone sosial emosional anak?', a: 'Milestone sosial emosional adalah kemampuan yang berkaitan dengan cara anak berinteraksi, mengenali orang, menunjukkan perasaan, dan bermain bersama orang lain, yang dapat dilakukan sebagian besar anak pada usia tertentu. CDC menjelaskan milestone perkembangan sebagai hal yang dapat dilakukan sebagian besar anak (75 persen atau lebih) pada usia tertentu.' },
  { q: 'Kapan bayi mulai tersenyum sosial?', a: 'Menurut daftar milestone CDC, pada usia 2 bulan bayi umumnya tersenyum saat diajak bicara atau saat orang tua tersenyum kepadanya. Pada usia 4 bulan, bayi tersenyum sendiri untuk menarik perhatian dan tertawa kecil saat diajak bercanda.' },
  { q: 'Apakah wajar bayi takut pada orang asing?', a: 'Wajar. CDC mencantumkan malu, menempel, atau takut di dekat orang asing sebagai milestone sosial emosional usia 9 bulan. Pada usia yang sama, bayi juga bereaksi saat orang tua pergi, misalnya melihat, meraih, atau menangis.' },
  { q: 'Apakah tantrum pada anak usia 1 sampai 2 tahun normal?', a: 'CDC menyebut tantrum normal pada usia sekitar 18 bulan, dan seharusnya makin singkat dan makin jarang seiring bertambah usia. Orang tua bisa mencoba mengalihkan perhatian, tetapi boleh juga mengabaikan tantrum dan memberi anak waktu untuk tenang.' },
  { q: 'Kapan anak mulai bermain bersama teman?', a: 'Menurut CDC, pada usia 30 bulan anak bermain di samping anak lain dan kadang bermain bersama mereka. Pada usia 3 tahun, anak memperhatikan anak lain dan ikut bergabung bermain. CDC juga menyebut anak usia sekitar 2 tahun bermain berdampingan tetapi belum tahu cara berbagi dan menyelesaikan masalah.' },
  { q: 'Apa milestone sosial emosional anak usia 2 tahun?', a: 'CDC menyebut anak usia 2 tahun umumnya menyadari ketika orang lain terluka atau sedih, misalnya berhenti atau tampak sedih saat ada yang menangis, dan melihat wajah orang tua untuk mengetahui cara bereaksi dalam situasi baru.' },
  { q: 'Kapan orang tua perlu khawatir tentang perkembangan sosial emosional anak?', a: 'CDC menyarankan bertindak lebih awal bila anak belum mencapai satu atau lebih milestone, kehilangan kemampuan yang dulu sudah dimiliki, atau orang tua punya kekhawatiran lain. Bicarakan dengan dokter anak, sampaikan kekhawatiran, dan tanyakan tentang skrining perkembangan.' },
  { q: 'Apakah daftar milestone CDC bisa dipakai untuk mendiagnosis?', a: 'Tidak. CDC menegaskan materi Learn the Signs. Act Early. bukan pengganti alat skrining perkembangan yang baku dan tervalidasi. Daftar milestone membantu orang tua memantau, sedangkan penilaian dilakukan oleh tenaga kesehatan.' },
];

addDiagram(`${IMG}/milestone-sosial-emosional-ringkasan.webp`, svg.cards('Milestone sosial emosional 0 sampai 3 tahun', 'Contoh dari daftar milestone CDC', [
  { h: '0 sampai 12 bulan', items: ['2 bln: tersenyum saat diajak bicara', '6 bln: mengenali orang yang dikenal', '9 bln: malu pada orang asing', '1 thn: main tepuk-tepuk tangan bersama'] },
  { h: '1 sampai 2 tahun', items: ['15 bln: menunjukkan kasih sayang', '18 bln: menjauh tapi memastikan orang tua dekat', '2 thn: sadar orang lain sedih'] },
  { h: '2 sampai 3 tahun', items: ['30 bln: main di samping anak lain', '30 bln: ikut rutinitas sederhana', '3 thn: tenang dalam 10 menit setelah ditinggal', '3 thn: ikut bermain dengan anak lain'] },
]));
addDiagram(`${IMG}/milestone-sosial-emosional-stimulasi.webp`, svg.flow('Cara menstimulasi sosial emosional', 'Disusun dari tips CDC untuk tiap usia', [
  { h: 'Tanggapi anak', d: 'Balas senyum, suara, dan isyarat anak sejak bayi.' },
  { h: 'Main pura-pura', d: 'Bergantian menyuapi boneka atau bermain peran.' },
  { h: 'Namai perasaan', d: 'Beri kata untuk perasaan anak dan perasaan orang lain.' },
  { h: 'Latih bergiliran', d: 'Bantu anak berbagi, bergiliran, dan memakai kata-kata.' },
  { h: 'Aturan sedikit', d: 'Aturan sederhana dan jelas, lalu puji saat anak mematuhinya.' },
  { h: 'Batasi layar', d: 'Anak belajar lewat bicara, bermain, dan berinteraksi.' },
]));
addDiagram(`${IMG}/milestone-sosial-emosional-waspada.webp`, svg.cards('Kapan perlu bertindak lebih awal', 'Anjuran CDC Learn the Signs. Act Early.', [
  { h: 'Tanda', items: ['Belum mencapai satu atau lebih milestone', 'Kehilangan kemampuan yang dulu sudah bisa', 'Orang tua punya kekhawatiran lain'] },
  { h: 'Langkah', items: ['Bicarakan dengan dokter anak', 'Tanyakan skrining perkembangan', 'Minta rujukan ke ahli bila perlu'] },
  { h: 'Ingat', items: ['Orang tua paling mengenal anaknya', 'Jangan menunggu', 'Daftar milestone bukan alat diagnosis'] },
]));

const sBody = [
  p('<strong>Milestone sosial emosional anak 0-3 tahun</strong> adalah tahapan kemampuan anak dalam berinteraksi, mengenali orang, menunjukkan perasaan, dan bermain bersama orang lain yang umumnya dicapai pada usia tertentu, mulai dari senyum pertama sampai mau bergabung bermain dengan teman. ' + ext(MS('2-years'), 'CDC') + ' (Pusat Pengendalian dan Pencegahan Penyakit Amerika Serikat) menjelaskan bahwa milestone perkembangan adalah hal-hal yang dapat dilakukan sebagian besar anak, yaitu 75 persen atau lebih, pada usia tertentu.'),
  p('Orang tua biasanya mudah memperhatikan kapan anak mulai berjalan atau berbicara. Perkembangan sosial emosional lebih sering terlewat, padahal kemampuan tersenyum, menunjukkan kasih sayang, atau ikut bermain dengan anak lain adalah dasar penting untuk belajar dan bergaul. Artikel ini merangkum milestone sosial emosional anak usia 0 sampai 3 tahun dari daftar resmi CDC, lalu membahas cara menstimulasinya dan kapan orang tua perlu bertindak lebih awal.'),
  toc(sSections),

  '<h2 id="pengertian">Apa itu perkembangan sosial emosional</h2>',
  p('CDC menyebut cara anak bermain, belajar, berbicara, bertindak, dan bergerak memberi petunjuk penting tentang perkembangannya. Dalam program ' + ext(URL_CDC_AE, 'Learn the Signs. Act Early.') + ', CDC mengelompokkan milestone menjadi empat bidang: sosial emosional, bahasa dan komunikasi, kognitif (belajar, berpikir, memecahkan masalah), serta gerak dan perkembangan fisik. Artikel ini berfokus pada bidang pertama.'),
  p('Bidang sosial emosional mencakup bagaimana anak menanggapi orang di sekitarnya, menunjukkan dan mengelola perasaannya, membangun ikatan dengan pengasuh, serta mulai bermain bersama anak lain. Kemampuan ini berkembang lewat hubungan sehari-hari: digendong saat menangis, diajak tersenyum, diajak bermain cilukba, sampai belajar bergiliran memakai mainan.'),
  p('Satu hal yang perlu diingat sejak awal: angka usia dalam daftar milestone bukan batas kaku. Karena milestone adalah hal yang dicapai 75 persen atau lebih anak pada usia itu, sebagian anak lain mencapainya sedikit lebih lambat. CDC juga menegaskan bahwa materi Learn the Signs. Act Early. bukan pengganti alat skrining perkembangan yang baku dan tervalidasi. Daftar ini membantu orang tua memantau, sedangkan penilaian tetap dilakukan tenaga kesehatan. Gambaran umum tentang milestone ada di artikel ' + a('what-is-a-milestone-for-a-kid', 'what is a milestone for a kid') + '.'),
  diag(`${IMG}/milestone-sosial-emosional-ringkasan.webp`, 'Diagram ringkasan milestone sosial emosional anak dalam tiga rentang usia: 0 sampai 12 bulan, 1 sampai 2 tahun, dan 2 sampai 3 tahun', 'Contoh milestone sosial emosional anak 0 sampai 3 tahun, dirangkum dari daftar milestone CDC.'),

  '<h2 id="bayi">Usia 0 sampai 12 bulan</h2>',
  p('Tahun pertama adalah masa bayi belajar bahwa orang di sekitarnya bisa dipercaya. Daftar milestone CDC untuk bidang sosial emosional pada usia ini berpusat pada wajah, senyum, dan ikatan dengan orang yang dikenal.'),
  p('<strong>Usia 2 bulan.</strong> Menurut ' + ext(MS('2-months'), 'CDC') + ', bayi umumnya menjadi tenang saat diajak bicara atau digendong, memandang wajah orang tua, tampak senang saat orang tua mendekat, dan tersenyum saat diajak bicara atau saat orang tua tersenyum kepadanya. Senyum ini sering disebut senyum sosial, karena muncul sebagai balasan terhadap orang lain.'),
  p('<strong>Usia 4 bulan.</strong> ' + ext(MS('4-months'), 'CDC') + ' menyebut bayi tersenyum sendiri untuk menarik perhatian, tertawa kecil (belum tertawa penuh) saat orang tua mencoba membuatnya tertawa, serta memandang, bergerak, atau mengeluarkan suara untuk mendapatkan atau mempertahankan perhatian orang tua. Pada tahap ini bayi mulai aktif memulai interaksi, bukan hanya menanggapi.'),
  p('<strong>Usia 6 bulan.</strong> Menurut ' + ext(MS('6-months'), 'CDC') + ', bayi mengenali orang-orang yang dikenalnya dan senang melihat dirinya di cermin. Kemampuan membedakan orang yang dikenal dari orang lain menjadi dasar bagi tahap berikutnya.'),
  p('<strong>Usia 9 bulan.</strong> ' + ext(MS('9-months'), 'CDC') + ' menyebut bayi menjadi malu, menempel, atau takut di dekat orang asing, menunjukkan beberapa ekspresi wajah seperti senang, sedih, marah, dan terkejut, menoleh saat namanya dipanggil, bereaksi saat orang tua pergi (melihat, meraih, atau menangis), dan tersenyum atau tertawa saat diajak bermain cilukba. Banyak orang tua cemas ketika bayinya tiba-tiba menangis bila digendong kerabat, padahal ini termasuk milestone yang wajar.'),
  p('<strong>Usia 1 tahun.</strong> Menurut ' + ext(MS('1-year'), 'CDC') + ', anak bermain permainan bersama orang tua, seperti tepuk-tepuk tangan (pat-a-cake). Permainan bergantian seperti ini melatih anak menunggu, meniru, dan menikmati kebersamaan.'),
  p('Bagi orang tua bayi yang lahir prematur, perhitungan milestone memakai usia koreksi, seperti dijelaskan di artikel ' + a('usia-koreksi-bayi-prematur', 'usia koreksi bayi prematur') + '. Perkembangan bahasa pada tahun pertama juga sangat terkait dengan interaksi sosial ini, seperti dibahas di artikel ' + a('babbling-dan-cooing-tahap-perkembangan-bahasa', 'babbling dan cooing') + '.'),
  p('<strong>Yang bisa dilakukan orang tua di tahun pertama.</strong> Untuk bayi usia 2 dan 4 bulan, CDC menyarankan orang tua menanggapi bayi secara positif: tampak senang, tersenyum, dan berbicara kepadanya saat ia mengeluarkan suara, karena hal ini mengajarinya bergantian berbicara seperti dalam percakapan. CDC juga menyarankan banyak menggendong dan memeluk bayi agar ia merasa aman dan diperhatikan, dan menegaskan bahwa bayi tidak akan menjadi manja karena sering digendong atau ditanggapi. Pada usia 6 bulan, CDC menganjurkan permainan bolak-balik: ketika bayi tersenyum, orang tua ikut tersenyum, dan ketika bayi bersuara, orang tua menirukannya. Menurut CDC, cara ini membantu bayi belajar bersosialisasi.'),
  p('Menjelang usia 9 bulan sampai 1 tahun, CDC menyarankan mengajari bayi melambaikan tangan untuk berpamitan, misalnya melambai sambil berkata "dadah" saat orang tua akan pergi, bermain cilukba dengan menutup kepala memakai kain, serta bermain bergiliran dengan saling mengoper mainan. Untuk usia 1 tahun, CDC menyarankan mengajarkan perilaku yang diharapkan dengan menunjukkan caranya, lalu memakai kata-kata positif atau pelukan saat bayi melakukannya. Bila bayi mendekati sesuatu yang tidak boleh, alihkan dengan cepat dan konsisten, simpan kata "jangan" untuk perilaku yang berbahaya, ucapkan dengan tegas, dan menurut CDC jangan memukul, membentak, atau memberi penjelasan panjang.'),

  '<h2 id="batita">Usia 1 sampai 2 tahun</h2>',
  p('Setelah bisa berjalan, anak mulai menjelajah, tetapi tetap membutuhkan rasa aman dari orang tuanya. Milestone pada usia ini menunjukkan keseimbangan antara rasa ingin mandiri dan kebutuhan akan kedekatan.'),
  p('<strong>Usia 15 bulan.</strong> ' + ext(MS('15-months'), 'CDC') + ' menyebut anak meniru anak lain saat bermain, misalnya ikut mengeluarkan mainan dari wadah ketika anak lain melakukannya, menunjukkan benda yang disukainya kepada orang tua, bertepuk tangan saat senang, memeluk boneka atau mainan lain, dan menunjukkan kasih sayang dengan memeluk, bermanja, atau mencium orang tua.'),
  p('<strong>Usia 18 bulan.</strong> Menurut ' + ext(MS('18-months'), 'CDC') + ', anak bergerak menjauh dari orang tua tetapi menoleh untuk memastikan orang tuanya masih dekat, menunjuk untuk memperlihatkan sesuatu yang menarik, mengulurkan tangan untuk dicuci, melihat beberapa halaman buku bersama orang tua, dan membantu saat dipakaikan baju dengan memasukkan lengan ke lengan baju atau mengangkat kaki.'),
  p('Menunjuk untuk berbagi perhatian ini penting. Anak tidak menunjuk karena menginginkan benda itu, tetapi karena ingin orang tuanya ikut melihat. Kebiasaan kecil ini adalah tanda anak mulai menikmati berbagi pengalaman dengan orang lain, dan orang tua bisa menanggapinya dengan ikut melihat lalu menamai benda yang ditunjuk.'),
  p('CDC juga membahas tantrum pada usia ini. Menurut CDC, tantrum normal pada usia sekitar 18 bulan, dan seharusnya makin singkat dan makin jarang seiring anak bertambah besar. Orang tua bisa mencoba mengalihkan perhatian anak, tetapi boleh juga mengabaikan tantrum dan memberi anak waktu untuk tenang lalu melanjutkan kegiatan.'),
  p('<strong>Usia 2 tahun.</strong> ' + ext(MS('2-years'), 'CDC') + ' menyebut anak menyadari ketika orang lain terluka atau sedih, misalnya berhenti atau tampak sedih saat ada yang menangis, dan melihat wajah orang tua untuk mengetahui cara bereaksi dalam situasi baru. Dua kemampuan ini adalah awal dari empati dan dari kemampuan membaca isyarat sosial.'),
  p('<strong>Yang bisa dilakukan orang tua di usia 1 sampai 2 tahun.</strong> Untuk usia 15 bulan, CDC menyarankan orang tua menyebutkan perasaan yang menurut mereka sedang dirasakan anak, misalnya sedih, marah, kesal, atau senang, dengan kata-kata, ekspresi wajah, dan nada suara. CDC memberi contoh kalimat: "Kamu kesal karena kita tidak bisa main di luar, tapi tidak boleh memukul. Yuk cari permainan di dalam rumah." Kalimat seperti ini sekaligus mengakui perasaan anak dan memberi batas yang jelas. CDC juga menyarankan rutinitas tidur yang tenang, misalnya memakaikan piyama, menyikat gigi, dan membacakan 1 atau 2 buku, dan menyebut anak usia 1 sampai 2 tahun membutuhkan 11 sampai 14 jam tidur sehari termasuk tidur siang. Anak yang cukup tidur biasanya lebih mudah mengelola emosinya.'),

  '<h2 id="dua-tiga">Usia 2 sampai 3 tahun</h2>',
  p('Usia dua sampai tiga tahun adalah masa anak mulai keluar dari lingkaran keluarga inti dan belajar bermain dengan anak lain. CDC menjelaskan bahwa anak sekitar usia 2 tahun bermain berdampingan tetapi belum tahu cara berbagi dan menyelesaikan masalah, sehingga orang tua perlu menunjukkan caranya.'),
  p('<strong>Usia 30 bulan.</strong> Menurut ' + ext(MS('30-months'), 'CDC') + ', anak bermain di samping anak lain dan kadang bermain bersama mereka, menunjukkan apa yang bisa ia lakukan dengan berkata "Lihat aku!", dan mengikuti rutinitas sederhana bila diminta, misalnya ikut membereskan mainan saat orang tua berkata "Waktunya beres-beres".'),
  p('<strong>Usia 3 tahun.</strong> ' + ext(MS('3-years'), 'CDC') + ' menyebut anak menjadi tenang dalam 10 menit setelah ditinggal orang tua, misalnya saat diantar ke tempat penitipan anak, serta memperhatikan anak lain dan ikut bergabung bermain dengan mereka. Kemampuan berpisah sebentar dari orang tua ini menjadi bekal penting sebelum anak masuk kelompok bermain atau PAUD.'),
  p('<strong>Yang bisa dilakukan orang tua di usia 2 sampai 3 tahun.</strong> CDC menyarankan orang tua mengawasi anak dengan saksama saat bermain bersama teman, karena anak usia ini bermain berdampingan tetapi belum tahu cara berbagi dan menyelesaikan masalah. Tunjukkan cara menghadapi konflik dengan membantu anak berbagi, bergiliran, dan memakai kata-kata bila memungkinkan. Untuk usia 30 bulan, CDC juga menganjurkan bermain bebas, yaitu memberi anak kesempatan mengikuti minatnya, mencoba hal baru, dan memakai benda dengan cara baru. CDC menyarankan pula agar anak sering bermain dengan anak lain, misalnya di taman, serta mencari tahu kelompok bermain dan program prasekolah di sekitar rumah, karena bermain bersama anak lain membantunya belajar nilai berbagi dan persahabatan.'),
  table('Milestone sosial emosional anak 0 sampai 3 tahun menurut CDC', ['Usia', 'Contoh milestone sosial emosional'], [
    ['2 bulan', 'Tenang saat diajak bicara atau digendong; memandang wajah; tersenyum saat diajak bicara'],
    ['4 bulan', 'Tersenyum sendiri untuk menarik perhatian; tertawa kecil saat diajak bercanda'],
    ['6 bulan', 'Mengenali orang yang dikenal; senang melihat diri di cermin'],
    ['9 bulan', 'Malu atau takut pada orang asing; beberapa ekspresi wajah; menoleh saat dipanggil; tertawa saat cilukba'],
    ['1 tahun', 'Bermain permainan bersama, seperti tepuk-tepuk tangan'],
    ['15 bulan', 'Meniru anak lain saat bermain; menunjukkan kasih sayang; bertepuk tangan saat senang'],
    ['18 bulan', 'Menjauh tetapi memastikan orang tua dekat; menunjuk untuk memperlihatkan sesuatu'],
    ['2 tahun', 'Menyadari orang lain sedih atau terluka; melihat wajah orang tua di situasi baru'],
    ['30 bulan', 'Bermain di samping dan kadang bersama anak lain; mengikuti rutinitas sederhana'],
    ['3 tahun', 'Tenang dalam 10 menit setelah ditinggal; ikut bergabung bermain dengan anak lain'],
  ]),

  '<h2 id="stimulasi">Cara menstimulasi sosial emosional anak</h2>',
  p('Di setiap halaman milestone, CDC menyertakan tips sederhana yang bisa dilakukan orang tua sebagai guru pertama anak. Berikut rangkuman tips yang berkaitan dengan perkembangan sosial emosional.'),
  diag(`${IMG}/milestone-sosial-emosional-stimulasi.webp`, 'Diagram alur enam cara menstimulasi sosial emosional anak: tanggapi anak, main pura-pura, namai perasaan, latih bergiliran, aturan sedikit, dan batasi layar', 'Cara menstimulasi perkembangan sosial emosional anak, disusun dari tips CDC untuk tiap usia.'),
  ul([
    '<strong>Ajak main pura-pura.</strong> Untuk usia 18 bulan, CDC menyarankan memberi anak sendok agar ia bisa pura-pura menyuapi boneka, lalu bergantian bermain pura-pura.',
    '<strong>Kenalkan perasaan orang lain.</strong> CDC memberi contoh: saat anak melihat anak lain sedih, katakan "Dia kelihatan sedih. Yuk kita bawakan bonekanya."',
    '<strong>Rutinitas yang tetap.</strong> CDC menyarankan rutinitas tidur dan makan yang tetap, misalnya duduk di meja bersama anak saat makan, agar terbentuk kebiasaan makan bersama keluarga.',
    '<strong>Batasi layar.</strong> Untuk anak di bawah 2 tahun, CDC tidak menganjurkan waktu layar selain panggilan video dengan orang tersayang, dan untuk usia 3 tahun paling lama 1 jam sehari tayangan anak dengan pendampingan orang dewasa. Alasannya, anak belajar lewat berbicara, bermain, dan berinteraksi dengan orang lain.',
    '<strong>Ajari berbagi dan bergiliran.</strong> Untuk usia 30 bulan, CDC menyarankan membantu anak belajar bermain dengan anak lain dengan menunjukkan cara berbagi, bergiliran, dan memakai kata-kata, serta memberi kesempatan bermain dengan anak lain di taman atau perpustakaan.',
    '<strong>Beri kata untuk perasaan.</strong> Untuk usia 3 tahun, CDC menyarankan membicarakan emosi anak dan memberinya kata-kata untuk menjelaskan perasaannya, serta mengajari cara meredakan perasaan tertekan dengan menarik napas dalam, memeluk mainan kesayangan, atau pergi ke tempat yang tenang dan aman.',
    '<strong>Aturan sedikit dan jelas.</strong> CDC menyarankan menetapkan beberapa aturan sederhana, misalnya "tangan lembut saat bermain". Bila anak melanggar, tunjukkan apa yang seharusnya dilakukan, dan bila anak mematuhinya, akui dan puji dia.',
  ]),
  p('Kebiasaan sopan santun juga bisa dikenalkan sejak dini lewat contoh sehari-hari. CDC, misalnya, menyarankan orang tua mengucapkan terima kasih ketika anak usia 2 tahun membantu menyiapkan meja makan, dan memakai kata-kata positif saat anak menjadi penolong yang baik. Di sekolah, pembiasaan seperti ini sering dibantu dengan pengingat visual.'),
  dok('Dokumentasi/artikel/milestone-sosial-emosional-anak-0-3-tahun-foto-yuka-1206.webp', 'Papan warna-warni bertuliskan Kata Ajaib yang digantung di tiang bata, berisi kata Tolong, Permisi, Maaf, Silahkan, dan Terima Kasih, di samping gantungan jaket dan tas', 'Papan "Kata Ajaib" di salah satu sudut YUKA: tolong, permisi, maaf, silakan, dan terima kasih. Pengingat visual seperti ini membantu anak membiasakan kata-kata sopan dalam bergaul.'),
  p('Untuk anak berkebutuhan khusus, prinsip yang sama tetap berlaku, hanya mungkin perlu lebih banyak pengulangan, contoh visual, dan kesabaran. Pembahasan lebih lanjut tentang keterampilan sosial ada di artikel ' + a('apa-itu-keterampilan-sosial-anak', 'apa itu keterampilan sosial anak') + ', dan dukungan emosi anak dibahas di artikel ' + a('cara-mendukung-emosi-anak-berkebutuhan-khusus', 'mendukung emosi anak berkebutuhan khusus') + '.'),

  '<h2 id="waspada">Kapan perlu waspada</h2>',
  p('CDC menegaskan bahwa orang tua adalah orang yang paling mengenal anaknya, dan pesannya jelas: jangan menunggu. Bila anak belum mencapai satu atau lebih milestone, kehilangan kemampuan yang dulu sudah dimilikinya, atau orang tua punya kekhawatiran lain, CDC menyarankan untuk bertindak lebih awal.'),
  diag(`${IMG}/milestone-sosial-emosional-waspada.webp`, 'Diagram tiga kelompok: tanda kapan perlu bertindak, langkah yang diambil, dan hal yang perlu diingat menurut CDC', 'Kapan orang tua perlu bertindak lebih awal, berdasarkan anjuran CDC Learn the Signs. Act Early.'),
  p('Langkah yang disarankan CDC adalah berbicara dengan dokter anak, menyampaikan kekhawatiran, dan menanyakan skrining perkembangan. Bila perlu, minta rujukan ke dokter spesialis yang dapat menilai anak lebih lanjut, dan cari tahu layanan intervensi dini yang tersedia. Di Indonesia, pemantauan perkembangan bisa dimulai di posyandu, puskesmas, atau dokter anak, lalu dilanjutkan ke klinik tumbuh kembang bila diperlukan. Panduan langkahnya ada di artikel ' + a('langkah-langkah-deteksi-dini-tumbuh-kembang-anak', 'langkah deteksi dini tumbuh kembang anak') + ' dan ' + a('intervensi-dini', 'intervensi dini') + '.'),
  p('Perhatian khusus layak diberikan pada kemampuan yang hilang. Anak yang dulu sudah tersenyum, menoleh saat dipanggil, atau menunjuk untuk berbagi perhatian, lalu berhenti melakukannya, sebaiknya segera diperiksakan. Kehilangan kemampuan yang sudah dimiliki termasuk tanda yang secara tegas disebut CDC sebagai alasan untuk bertindak lebih awal.'),
  p('Perkembangan sosial emosional yang terlambat bisa berkaitan dengan berbagai hal, mulai dari gangguan pendengaran, keterlambatan bahasa, sampai kondisi perkembangan seperti autisme. Karena itu, penilaian sebaiknya dilakukan tenaga kesehatan, bukan disimpulkan sendiri dari daftar di internet. Bila ada kekhawatiran tentang autisme, informasi awal tersedia di artikel ' + a('autisme-adalah', 'autisme adalah') + '. Yang terpenting, makin cepat kebutuhan anak dikenali, makin cepat pula dukungan yang tepat bisa diberikan.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(sFaq),
];

articles.push({
  slug: 'milestone-sosial-emosional-anak-0-3-tahun',
  titleTag: 'Milestone Sosial Emosional Anak 0-3 Tahun Menurut CDC | YUKA',
  metaDesc: 'Milestone sosial emosional anak 0-3 tahun berdasarkan daftar CDC: dari senyum sosial usia 2 bulan, takut orang asing usia 9 bulan, empati usia 2 tahun, sampai ikut bermain usia 3 tahun, plus cara menstimulasi dan kapan perlu waspada.',
  keywords: 'milestone sosial emosional anak 0-3 tahun, perkembangan sosial emosional anak, milestone anak, perkembangan sosial bayi, tahapan emosi anak',
  ogTitle: 'Milestone Sosial Emosional Anak 0-3 Tahun Menurut CDC',
  ogDesc: 'Panduan untuk orang tua: tahapan sosial emosional anak dari bayi sampai 3 tahun, cara menstimulasi, dan kapan perlu bertindak lebih awal.',
  h1: 'Milestone Sosial Emosional Anak 0-3 Tahun: Tahapan, Stimulasi, dan Tanda Waspada',
  crumb: 'Milestone Sosial Emosional Anak 0-3 Tahun',
  category: 'Parenting',
  datePublished: '2026-12-27T08:00:00+07:00', dateModified: '2026-12-27T08:00:00+07:00',
  dateDisplay: '27 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/milestone-sosial-emosional-hero.webp`, w: 1200, h: 800,
    alt: 'Seorang guru berswafoto bersama sekelompok siswa yang tersenyum dan mengacungkan jari di ruang kelas berdinding biru',
    caption: 'Wali kelas bersama siswa kelas VII B SMPN Satap Oebelo, Timor Tengah Selatan, dalam kegiatan mengecat tembok kelas bersama. Kemampuan bergaul seperti ini berakar dari perkembangan sosial emosional sejak usia dini.',
    credit: CM(S_HERO, 'Cilvan Fanggidae', 'CC BY-SA 4.0'),
  },
  bodyHtml: sBody.join('\n'), faq: sFaq,
  related: [
    { href: '/artikel/apa-itu-keterampilan-sosial-anak', title: 'Apa Itu Keterampilan Sosial Anak', desc: 'Keterampilan bergaul dan cara melatihnya.' },
    { href: '/artikel/langkah-langkah-deteksi-dini-tumbuh-kembang-anak', title: 'Deteksi Dini Tumbuh Kembang', desc: 'Langkah memantau perkembangan anak.' },
    { href: '/artikel/intervensi-dini', title: 'Intervensi Dini', desc: 'Dukungan sejak usia awal.' },
  ],
  tags: ['MilestoneAnak', 'SosialEmosional', 'TumbuhKembang'],
  sources: [
    { url: MS('2-months'), label: 'CDC: Milestones by 2 Months' },
    { url: MS('4-months'), label: 'CDC: Milestones by 4 Months' },
    { url: MS('6-months'), label: 'CDC: Milestones by 6 Months' },
    { url: MS('9-months'), label: 'CDC: Milestones by 9 Months' },
    { url: MS('1-year'), label: 'CDC: Milestones by 1 Year' },
    { url: MS('15-months'), label: 'CDC: Milestones by 15 Months' },
    { url: MS('18-months'), label: 'CDC: Milestones by 18 Months (termasuk tips tantrum dan bermain pura-pura)' },
    { url: MS('2-years'), label: 'CDC: Milestones by 2 Years (definisi milestone 75 persen, tips, kapan bertindak)' },
    { url: MS('30-months'), label: 'CDC: Milestones by 30 Months' },
    { url: MS('3-years'), label: 'CDC: Milestones by 3 Years (tips emosi dan aturan)' },
    { url: URL_CDC_AE, label: 'CDC: About Learn the Signs. Act Early.' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti skrining perkembangan oleh tenaga kesehatan.',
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
