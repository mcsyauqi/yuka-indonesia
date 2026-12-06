'use strict';
/*
 * Generator artikel stok antrean 18 sampai 22 Desember 2026 (stok-artikel-des-2026, situs #12 Yuka).
 *
 * Keyword dari sheet Keyword Data proyek (tab Riset Keyword Batch 4 dan 5, status Planned).
 * Tiap artikel ditambahkan satu per satu ke array `articles` dan diklaim di state slot sebelum ditulis.
 *
 * Foto: foto asli Wikimedia Commons berlisensi CC BY / CC BY-SA / CC0, pemotret dan lisensi dikreditkan
 * dan terlihat di caption, tanpa potret dekat satu anak di bawah judul diagnosis. Diagram SVG dari
 * scripts/lib/diagram-svg.js (bukan AI). Nol gambar AI.
 *
 *   node scripts/generate-stok-20261218-22.js --prepare   # tulis SVG diagram
 *   node scripts/generate-stok-20261218-22.js --raster    # SVG -> WebP (sharp)
 *   node scripts/generate-stok-20261218-22.js [slug]      # render artikel/*.html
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
// Artikel 1: sindrom Williams pada anak (18 Des 2026)
// Keyword: "sindrom williams pada anak" (tab Riset Keyword Batch 5, baris 35)
// ---------------------------------------------------------------------------
const URL_MP_WS = 'https://medlineplus.gov/genetics/condition/williams-syndrome/';
const URL_CHOP_WS = 'https://www.chop.edu/conditions-diseases/williams-syndrome';
const URL_GARD_WS = 'https://rarediseases.info.nih.gov/diseases/7891/williams-syndrome';
const W_HERO = 'https://commons.wikimedia.org/wiki/File:Four_kids_with_Williams_syndrome.jpg';
const W_FOTO1 = 'https://commons.wikimedia.org/wiki/File:Music_class_140210-A-FV345-241.jpg';

const wSections = [
  ['pengertian', 'Apa itu sindrom Williams'],
  ['ciri', 'Ciri fisik dan wajah anak dengan sindrom Williams'],
  ['kesehatan', 'Masalah jantung dan kesehatan lain'],
  ['belajar', 'Perkembangan, cara belajar, dan kepribadian'],
  ['penyebab', 'Penyebab dan apakah sindrom Williams menurun'],
  ['diagnosis', 'Cara dokter menegakkan diagnosis'],
  ['penanganan', 'Penanganan dan terapi'],
  ['sekolah', 'Mendukung anak di rumah dan sekolah'],
  ['masa-depan', 'Harapan hidup dan masa depan'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const wFaq = [
  { q: 'Apa itu sindrom Williams pada anak?', a: 'Sindrom Williams adalah kelainan perkembangan bawaan yang memengaruhi banyak bagian tubuh. MedlinePlus menyebut ciri utamanya disabilitas intelektual ringan sampai sedang atau masalah belajar, kepribadian yang khas, ciri wajah tertentu, serta masalah jantung dan pembuluh darah. Kondisi ini dibawa sejak lahir karena hilangnya sebagian kecil materi genetik pada kromosom 7.' },
  { q: 'Seberapa sering sindrom Williams terjadi?', a: 'Sindrom Williams termasuk kondisi langka. MedlinePlus memperkirakan kondisi ini dialami sekitar 1 dari 7.500 sampai 18.000 orang, sedangkan Children\'s Hospital of Philadelphia (CHOP) menyebut sekitar 1 dari setiap 7.500 anak lahir dengan sindrom Williams. Kondisi ini dialami anak laki-laki dan perempuan sama banyaknya.' },
  { q: 'Apa ciri-ciri sindrom Williams pada bayi?', a: 'CHOP menyebut bayi yang sulit naik berat badannya (gagal tumbuh), mengalami masalah makan, atau memiliki kelainan jantung bisa saja mengalami sindrom Williams. MedlinePlus menambahkan bahwa kadar kalsium darah yang tinggi (hiperkalsemia) dapat muncul pada masa bayi. Kumpulan tanda ini perlu dinilai dokter, karena satu tanda saja belum berarti anak mengalami sindrom Williams.' },
  { q: 'Apakah sindrom Williams diturunkan dari orang tua?', a: 'Sebagian besar kasus tidak diwariskan. MedlinePlus menjelaskan perubahan kromosom biasanya terjadi secara acak saat pembentukan sel telur atau sperma, sehingga anak lahir dari keluarga tanpa riwayat sindrom Williams. Namun orang dengan sindrom Williams memiliki peluang 50 persen menurunkannya kepada anaknya, menurut CHOP.' },
  { q: 'Bagaimana cara memastikan diagnosis sindrom Williams?', a: 'CHOP menegaskan bahwa tes genetik adalah satu-satunya cara untuk memastikan diagnosis. Tanda klinis seperti masalah jantung, keterlambatan bicara, ciri wajah, atau kadar kalsium tinggi hanya menjadi alasan untuk melakukan pemeriksaan. GARD (NIH) menyebut contoh pemeriksaan kromosom yang dipakai, seperti microarray dan FISH.' },
  { q: 'Apakah sindrom Williams bisa disembuhkan?', a: 'Belum. CHOP menyebut sindrom Williams sebagai kondisi seumur hidup yang belum ada obatnya. Meski begitu, gejala yang muncul bisa ditangani: tekanan darah tinggi dapat diobati, penyempitan pembuluh darah atau kelainan katup dapat ditangani lewat kateterisasi atau operasi, dan fisioterapi serta terapi okupasi membantu keterlambatan gerak, kognitif, dan bahasa.' },
  { q: 'Apakah anak dengan sindrom Williams suka musik?', a: 'MedlinePlus menyebut orang dengan sindrom Williams cenderung baik dalam tugas yang melibatkan bahasa lisan, musik, dan belajar lewat pengulangan, walaupun kesulitan dengan tugas visual-spasial seperti menggambar dan menyusun puzzle. Minat ini bisa dimanfaatkan sebagai jembatan belajar, misalnya mengajarkan urutan kegiatan lewat lagu. Perlu diingat, MedlinePlus juga mencatat kepekaan berlebihan terhadap suara (hiperakusis) sering dialami.' },
  { q: 'Berapa harapan hidup anak dengan sindrom Williams?', a: 'CHOP menyebut pasien dengan sindrom Williams dapat memiliki rentang hidup normal, dengan pemeriksaan rutin untuk memantau komplikasi jantung, pembuluh darah, dan saluran cerna. Tingkat kemandirian saat dewasa berbeda-beda, ada yang membutuhkan pendampingan seumur hidup, ada pula yang bisa hidup dan bekerja mandiri setelah dilatih keterampilan hidup.' },
];

addDiagram(`${IMG}/sindrom-williams-ciri.webp`, svg.cards('Empat kelompok ciri sindrom Williams', 'Rangkuman dari MedlinePlus dan CHOP', [
  { h: 'Wajah dan gigi', items: ['Dahi lebar, pipi penuh', 'Sembap di sekitar mata', 'Gigi kecil dan renggang'] },
  { h: 'Jantung dan pembuluh', items: ['Penyempitan aorta (SVAS)', 'Tekanan darah tinggi', 'Pembuluh darah kaku'] },
  { h: 'Tumbuh kembang', items: ['Keterlambatan perkembangan', 'Tonus otot lemah', 'Tubuh pendek'] },
  { h: 'Belajar dan perilaku', items: ['Sulit tugas visual-spasial', 'Sangat ramah dan supel', 'Mudah cemas'] },
]));
addDiagram(`${IMG}/sindrom-williams-kekuatan.webp`, svg.grid('Kekuatan dan tantangan belajar', 'Disusun dari profil yang dijelaskan MedlinePlus', ['Area', 'Kecenderungan', 'Ide di kelas'], [
  ['Bahasa lisan', 'Umumnya menjadi kekuatan', 'Jelaskan tugas dengan kata-kata'],
  ['Musik dan pengulangan', 'Umumnya menjadi kekuatan', 'Pakai lagu untuk urutan kegiatan'],
  ['Visual-spasial', 'Sering sulit (menggambar, puzzle)', 'Pecah tugas menjadi langkah kecil'],
  ['Perhatian dan cemas', 'Gangguan perhatian dan cemas sering', 'Rutinitas tetap, beri tahu perubahan'],
], [300, 420, 388]));
addDiagram(`${IMG}/sindrom-williams-langkah.webp`, svg.flow('Alur penanganan sindrom Williams', 'Disusun dari CHOP dan GARD (NIH)', [
  { h: 'Curiga', d: 'Masalah jantung, gagal tumbuh, kalsium tinggi, atau keterlambatan bicara.' },
  { h: 'Tes genetik', d: 'Pemeriksaan kromosom seperti microarray atau FISH untuk memastikan.' },
  { h: 'Cek jantung', d: 'Dokter jantung menilai aorta, pembuluh darah, dan tekanan darah.' },
  { h: 'Terapi', d: 'Fisioterapi, terapi okupasi, dan terapi wicara sesuai kebutuhan.' },
  { h: 'Rencana belajar', d: 'Evaluasi neuropsikologis untuk menyusun program pendidikan.' },
  { h: 'Pantau rutin', d: 'Kontrol berkala jantung, ginjal, saluran cerna, mata, dan telinga.' },
]));

const wBody = [
  p('<strong>Sindrom Williams pada anak</strong> adalah kelainan perkembangan bawaan yang memengaruhi banyak bagian tubuh sekaligus. ' + ext(URL_MP_WS, 'MedlinePlus Genetics') + ' (layanan informasi genetika Perpustakaan Kedokteran Nasional Amerika Serikat) menyebut ciri utamanya disabilitas intelektual ringan sampai sedang atau masalah belajar, kepribadian yang khas, ciri wajah tertentu, serta masalah jantung dan pembuluh darah. Kondisi ini terjadi karena hilangnya sebagian kecil materi genetik pada kromosom 7.'),
  p('Banyak orang tua baru mendengar nama sindrom Williams setelah dokter menemukan bising jantung atau penyempitan pembuluh darah pada bayinya, atau setelah anak terlambat bicara dan berjalan. Artikel ini membahas pengertian, ciri fisik, masalah kesehatan yang perlu dipantau, profil belajar dan kepribadian, penyebab, cara diagnosis, pilihan terapi, serta dukungan di rumah dan sekolah. Semua informasi medis bersumber dari MedlinePlus, Children\'s Hospital of Philadelphia (CHOP), dan GARD (NIH).'),
  toc(wSections),

  '<h2 id="pengertian">Apa itu sindrom Williams</h2>',
  p('Sindrom Williams, yang juga dikenal dengan nama sindrom Williams-Beuren, adalah kondisi genetik yang sudah ada sejak lahir. MedlinePlus mencatat beberapa nama lain untuk kondisi yang sama, antara lain Beuren syndrome, WBS, dan WS. Nama-nama ini sering muncul di laporan pemeriksaan atau surat rujukan, jadi orang tua tidak perlu bingung bila menemukan istilah yang berbeda.'),
  p(ext(URL_CHOP_WS, 'CHOP') + ' (rumah sakit anak di Philadelphia, Amerika Serikat, yang memiliki pusat layanan khusus sindrom Williams) menyebut sindrom Williams sebagai kelainan genetik langka yang membutuhkan perawatan khusus. CHOP memperkirakan sekitar 1 dari setiap 7.500 anak lahir dengan kondisi ini, sementara MedlinePlus memberi rentang perkiraan 1 dari 7.500 sampai 18.000 orang. Anak laki-laki dan perempuan sama-sama bisa mengalaminya.'),
  p('Sindrom Williams memengaruhi banyak sistem tubuh: jantung dan pembuluh darah, jaringan ikat, pertumbuhan, pencernaan, penglihatan, pendengaran, serta cara anak belajar dan berinteraksi. CHOP menekankan bahwa setiap kasus unik dan tidak ada dua anak yang gejalanya persis sama. Karena itu, penanganannya disusun per anak dan berubah seiring usianya. Gambaran umum tentang kelompok kondisi ini bisa dibaca di artikel ' + a('disabilitas-intelektual-adalah', 'disabilitas intelektual adalah') + '.'),

  '<h2 id="ciri">Ciri fisik dan wajah anak dengan sindrom Williams</h2>',
  p('MedlinePlus menjelaskan bahwa anak kecil dengan sindrom Williams memiliki ciri wajah tertentu, yaitu dahi lebar, sembap di sekitar mata, pangkal hidung datar, pipi penuh, dan dagu kecil. Pada anak yang lebih besar dan orang dewasa, wajah biasanya tampak lebih panjang dengan mulut lebar dan bibir penuh. Ciri ini sering baru disadari ketika beberapa tanda lain sudah terkumpul.'),
  p('Masalah gigi juga sering ditemukan. Menurut MedlinePlus, banyak orang dengan sindrom Williams memiliki gigi yang kecil, berjarak renggang, tumbuh bengkok, atau tidak tumbuh. Pemeriksaan gigi rutin sejak dini membantu mencegah masalah makan dan bicara yang berkaitan dengan susunan gigi.'),
  diag(`${IMG}/sindrom-williams-ciri.webp`, 'Diagram empat kelompok ciri sindrom Williams: wajah dan gigi, jantung dan pembuluh darah, tumbuh kembang, serta belajar dan perilaku', 'Empat kelompok ciri sindrom Williams menurut MedlinePlus dan CHOP. Tidak semua anak memiliki semua ciri ini.'),
  p('Ciri tubuh lain berkaitan dengan jaringan ikat. MedlinePlus menyebut kelainan jaringan ikat seperti masalah sendi dan kulit yang lembut serta kendur. CHOP menjelaskan bahwa anak dengan sindrom Williams kekurangan sebagian materi genetik yang membuat elastin, protein yang menjaga jaringan dan organ tetap lentur. CHOP juga mencatat tonus otot yang lemah dan sendi yang terlalu lentur (hipermobilitas).'),
  p('Pertumbuhan anak juga perlu dipantau. CHOP menyebut gagal tumbuh pada masa bayi yang diikuti kenaikan berat badan dan pertumbuhan yang lambat pada tahun-tahun awal, dan MedlinePlus mencatat tubuh pendek sebagai salah satu tanda. Orang tua sebaiknya rutin mencatat berat dan tinggi badan anak di buku KIA agar perubahan bisa dibandingkan dari waktu ke waktu.'),

  '<h2 id="kesehatan">Masalah jantung dan kesehatan lain</h2>',
  p('Masalah kesehatan terpenting pada sindrom Williams ada di jantung dan pembuluh darah. MedlinePlus menyebut <em>supravalvular aortic stenosis</em> (SVAS), yaitu penyempitan pembuluh darah besar (aorta) yang membawa darah dari jantung ke seluruh tubuh, sering terjadi pada orang dengan sindrom Williams. Bila tidak ditangani, penyempitan ini dapat menyebabkan sesak napas, nyeri dada, dan gagal jantung.'),
  p('Pembuluh darah lain juga bisa menyempit, termasuk arteri dari jantung ke paru-paru (stenosis pulmonal) dan arteri yang memberi darah ke otot jantung. MedlinePlus juga melaporkan tekanan darah tinggi dan pembuluh darah yang kaku. Hal penting bagi orang tua: MedlinePlus menyebut orang dengan sindrom Williams memiliki risiko komplikasi lebih tinggi saat dibius, sehingga dokter dan dokter gigi perlu diberi tahu diagnosis anak sebelum tindakan apa pun.'),
  p('Selain jantung, MedlinePlus menyebut kadar kalsium darah yang tinggi (hiperkalsemia) pada masa bayi, masalah penglihatan dan pendengaran termasuk kepekaan berlebihan terhadap suara (hiperakusis), serta masalah saluran cerna dan saluran kemih. CHOP menambahkan refluks asam lambung (GERD), kesulitan makan, pola buang air besar yang tidak biasa, dan nyeri perut. Pada usia dewasa, menurut MedlinePlus, obesitas atau diabetes bisa berkembang.'),
  table('Masalah kesehatan pada sindrom Williams dan tenaga kesehatan yang terlibat', ['Area tubuh', 'Contoh masalah', 'Tenaga kesehatan yang biasa terlibat'], [
    ['Jantung dan pembuluh darah', 'Penyempitan aorta (SVAS), stenosis pulmonal, tekanan darah tinggi', 'Dokter jantung (kardiolog)'],
    ['Ginjal dan saluran kemih', 'Masalah saluran kemih, tekanan darah tinggi', 'Dokter ginjal (nefrolog)'],
    ['Mata', 'Masalah penglihatan', 'Dokter mata (oftalmolog)'],
    ['Tulang, otot, dan sendi', 'Sendi terlalu lentur, tonus otot lemah', 'Dokter ortopedi, fisioterapis'],
    ['Saluran cerna', 'Refluks, kesulitan makan, nyeri perut', 'Dokter anak atau gastroenterolog'],
    ['Genetik', 'Konfirmasi diagnosis dan konseling keluarga', 'Dokter genetik dan konselor genetik'],
  ]),
  p('Daftar tenaga kesehatan pada tabel di atas mengikuti spesialis yang disebut GARD (NIH) dan CHOP untuk sindrom Williams. Di Indonesia, koordinasinya biasanya dimulai dari dokter anak, yang kemudian merujuk ke dokter spesialis sesuai kebutuhan anak.'),

  '<h2 id="belajar">Perkembangan, cara belajar, dan kepribadian</h2>',
  p('Profil belajar anak dengan sindrom Williams cukup khas. MedlinePlus menjelaskan bahwa mereka umumnya kesulitan dengan tugas visual-spasial, seperti menggambar dan menyusun puzzle, tetapi cenderung baik dalam tugas yang melibatkan bahasa lisan, musik, dan belajar lewat pengulangan atau hafalan. Artinya, anak bisa tampak lancar bercerita, tetapi kesulitan menyalin bentuk sederhana atau memakai kancing baju.'),
  p('Kepribadian anak juga sering menonjol. Menurut MedlinePlus, orang dengan sindrom Williams memiliki kepribadian yang ramah dan menarik, serta minat yang sangat besar terhadap orang lain. Sifat ini membuat anak mudah disukai, tetapi juga membuatnya mudah percaya pada orang asing. Orang tua dan guru perlu mengajarkan batasan sosial yang jelas, misalnya siapa yang boleh dipeluk dan kepada siapa anak boleh ikut pergi.'),
  diag(`${IMG}/sindrom-williams-kekuatan.webp`, 'Tabel visual kekuatan dan tantangan belajar pada sindrom Williams: bahasa lisan, musik dan pengulangan, visual-spasial, serta perhatian dan kecemasan', 'Kekuatan dan tantangan belajar yang umum pada sindrom Williams, disusun dari MedlinePlus. Setiap anak tetap perlu dinilai sendiri.'),
  p('MedlinePlus mencatat bahwa gangguan pemusatan perhatian, masalah kecemasan, dan fobia sering ditemukan pada orang dengan sindrom Williams. CHOP menyebut keterlambatan perkembangan pada keterampilan motorik, bahasa, dan bicara, disertai disabilitas intelektual ringan sampai sedang. Pembahasan tentang kecemasan anak ada di artikel ' + a('gangguan-kecemasan-anak', 'gangguan kecemasan anak') + ', dan tentang gangguan perhatian di artikel ' + a('adhd-adalah', 'ADHD adalah') + '.'),
  p('Minat pada musik dapat menjadi jembatan belajar. Guru bisa memakai lagu untuk mengajarkan urutan cuci tangan atau nama hari, dan terapis bisa memanfaatkan irama untuk latihan bicara. Ide pemanfaatan musik dibahas di artikel ' + a('terapi-musik-anak-berkebutuhan-khusus', 'terapi musik anak berkebutuhan khusus') + '. Namun karena hiperakusis sering terjadi, pilih volume yang lembut dan perhatikan tanda anak tidak nyaman dengan suara keras.'),
  fig(`${IMG}/sindrom-williams-foto1.webp`, 1200, 857, 'Seorang guru perempuan bertepuk tangan sambil mengajak murid sekolah dasar yang berdiri di atas karpet peta dunia bernyanyi bersama di dalam kelas', 'Guru mengajak murid sekolah dasar bernyanyi bersama di kelas. Lagu dan pengulangan bisa menjadi jembatan belajar yang menyenangkan. Foto ini suasana kelas umum, bukan gambaran anak dengan sindrom Williams.', CM(W_FOTO1, 'Spc. Paul Durrance, U.S. Army', 'PD')),

  '<h2 id="penyebab">Penyebab dan apakah sindrom Williams menurun</h2>',
  p('MedlinePlus menjelaskan bahwa sindrom Williams disebabkan oleh hilangnya (delesi) materi genetik dari bagian tertentu kromosom 7. Bagian yang hilang memuat 25 sampai 27 gen, dan para peneliti meyakini hilangnya beberapa gen tersebut menyebabkan ciri khas sindrom ini. Gen yang biasanya ikut hilang antara lain <em>ELN</em>, <em>GTF2I</em>, <em>GTF2IRD1</em>, dan <em>LIMK1</em>.'),
  p('Setiap gen dikaitkan dengan ciri yang berbeda. Menurut MedlinePlus, hilangnya gen <em>ELN</em> berhubungan dengan kelainan jaringan ikat dan penyakit jantung, khususnya SVAS. Hilangnya <em>GTF2I</em>, <em>GTF2IRD1</em>, <em>LIMK1</em>, dan mungkin gen lain diduga ikut menjelaskan kesulitan visual-spasial, ciri perilaku, dan kesulitan kognitif. Gen <em>ELN</em> membuat elastin, protein yang menurut CHOP menjaga jaringan tetap lentur.'),
  p('Pertanyaan yang sering muncul adalah apakah ini kesalahan orang tua. Jawabannya tidak. MedlinePlus menegaskan sebagian besar kasus tidak diwariskan: perubahan kromosom biasanya terjadi secara acak saat pembentukan sel telur atau sperma, sehingga anak lahir dari keluarga yang tidak memiliki riwayat sindrom Williams. Tidak ada yang dilakukan orang tua selama kehamilan yang menyebabkannya.'),
  p('Meski begitu, ada pengecualian. MedlinePlus menyebut risiko memiliki anak dengan sindrom Williams meningkat bila salah satu orang tua yang tidak bergejala membawa perubahan kromosom yang disebut inversi di wilayah kromosom 7 tersebut. Sindrom Williams juga tergolong autosomal dominan, sehingga orang dengan sindrom Williams memiliki peluang 50 persen menurunkannya kepada anaknya, seperti disebut CHOP. Konseling genetik membantu keluarga memahami risiko ini. Pembahasan umum tentang genetika dan perkembangan anak ada di artikel ' + a('penyebab-autisme-penelitian-genetik-terbaru', 'penelitian genetik tentang autisme') + '.'),

  '<h2 id="diagnosis">Cara dokter menegakkan diagnosis</h2>',
  p('Diagnosis sindrom Williams dimulai dari kecurigaan klinis. CHOP menyebut bayi yang mengalami gagal tumbuh, masalah makan, atau kelainan jantung bisa saja mengalami sindrom Williams. Pada anak yang lebih besar, keterlambatan bicara dan bahasa, ciri wajah, pertumbuhan lambat, dan sendi yang terlalu lentur dapat menjadi alasan untuk memeriksa ke arah sindrom ini. Tekanan darah tinggi dan kadar kalsium darah yang tinggi juga bisa menjadi petunjuk.'),
  p('Namun kumpulan tanda tidak cukup. CHOP menegaskan bahwa tes genetik adalah satu-satunya cara untuk memastikan diagnosis sindrom Williams. ' + ext(URL_GARD_WS, 'GARD') + ' (pusat informasi penyakit langka milik National Institutes of Health Amerika Serikat) menjelaskan bahwa sindrom ini disebabkan perubahan struktur kromosom, dan menyebut beberapa teknik pemeriksaan kromosom seperti microarray, kariotipe, serta FISH yang mendeteksi urutan DNA tertentu pada kromosom.'),
  p('GARD juga mencatat bahwa gejala sindrom Williams bisa mulai tampak sejak dalam kandungan dan masa bayi baru lahir. Walaupun begitu, banyak penyakit langka terlambat terdiagnosis. GARD menyebut rata-rata dibutuhkan lebih dari enam tahun untuk mendapatkan diagnosis yang tepat bagi penyakit langka secara umum, karena banyak dokter layanan primer belum terbiasa dengan kondisi langka. Karena itu, orang tua yang merasa ada beberapa tanda yang tidak biasa sebaiknya meminta rujukan ke dokter anak konsultan atau rumah sakit pendidikan.'),
  p('Saat berkonsultasi, bawa catatan pertumbuhan anak, hasil pemeriksaan jantung bila ada, dan daftar pencapaian perkembangan. Panduan memantau perkembangan ada di artikel ' + a('langkah-langkah-deteksi-dini-tumbuh-kembang-anak', 'langkah-langkah deteksi dini tumbuh kembang anak') + ', dan informasi layanan di sekitar Yogyakarta ada di artikel ' + a('klinik-tumbuh-kembang-anak-yogyakarta', 'klinik tumbuh kembang anak Yogyakarta') + '.'),

  '<h2 id="penanganan">Penanganan dan terapi</h2>',
  p('CHOP menyebut sindrom Williams sebagai kondisi seumur hidup yang belum ada obatnya, tetapi gejala tiap anak bisa ditangani dan dikelola. Penanganan medis, kesehatan perilaku, dan terapi disesuaikan dengan kebutuhan anak dan berubah seiring usianya. Kunci utamanya adalah tim yang terkoordinasi dan pemeriksaan berkala.'),
  diag(`${IMG}/sindrom-williams-langkah.webp`, 'Diagram alur enam langkah penanganan sindrom Williams: curiga, tes genetik, cek jantung, terapi, rencana belajar, dan pantau rutin', 'Alur umum penanganan sindrom Williams, disusun dari CHOP dan GARD (NIH). Urutan dan detailnya ditentukan bersama tim kesehatan.'),
  p('<strong>Jantung dan pembuluh darah.</strong> Menurut CHOP, kesehatan jantung dan pembuluh darah dipantau ketat. Tekanan darah tinggi dapat diobati dengan obat, sedangkan penyempitan pembuluh darah atau kelainan katup dapat ditangani lewat kateterisasi atau operasi. Pemeriksaan ini biasanya dilakukan dokter jantung anak secara berkala.'),
  p('<strong>Terapi perkembangan.</strong> CHOP menyebut fisioterapi dan terapi okupasi membantu mengatasi keterlambatan kognitif, motorik, dan bahasa. Terapi wicara sering dibutuhkan karena keterlambatan bicara dan bahasa termasuk gejala yang disebut CHOP. Penjelasan tentang jenis terapi ini ada di artikel ' + a('terapi-okupasi', 'terapi okupasi') + ', ' + a('terapi-wicara', 'terapi wicara') + ', dan ' + a('latihan-fisioterapi-anak-di-rumah', 'latihan fisioterapi anak di rumah') + '.'),
  p('<strong>Evaluasi belajar dan perilaku.</strong> CHOP menyebut evaluasi neuropsikologis menyeluruh dapat mengukur cakupan disabilitas intelektual dan membantu menyusun rencana pendidikan. Layanan psikologi juga membantu bila anak mengalami kecemasan atau fobia, yang menurut MedlinePlus sering ditemukan.'),
  p('<strong>Konseling genetik.</strong> CHOP menyebut konseling genetik sebagai bagian dari model perawatan kompleksnya. Konselor genetik menjelaskan penyebab, peluang kondisi yang sama pada kehamilan berikutnya, dan pilihan pemeriksaan bagi anggota keluarga.'),

  '<h2 id="sekolah">Mendukung anak di rumah dan sekolah</h2>',
  p('Dukungan sehari-hari menentukan seberapa jauh anak bisa berkembang. Berikut langkah praktis yang disusun dari profil belajar menurut MedlinePlus dan prinsip penanganan CHOP:'),
  ul([
    '<strong>Manfaatkan kekuatan bahasa lisan.</strong> Jelaskan tugas dengan kalimat sederhana dan minta anak mengulanginya dengan kata-katanya sendiri.',
    '<strong>Pecah tugas visual-spasial.</strong> Menggambar, menulis, dan menyusun benda dilatih bertahap. Contoh latihannya ada di artikel ' + a('kegiatan-motorik-halus', 'kegiatan motorik halus') + '.',
    '<strong>Pakai lagu dan pengulangan.</strong> Rutinitas pagi, doa, atau langkah memakai baju bisa diajarkan lewat lagu pendek yang diulang setiap hari.',
    '<strong>Jaga kenyamanan pendengaran.</strong> Karena hiperakusis sering terjadi, sediakan sudut tenang dan beri tahu anak sebelum ada bunyi keras seperti bel atau mikrofon.',
    '<strong>Ajarkan keamanan sosial.</strong> Latih anak membedakan keluarga, teman, dan orang asing, serta apa yang boleh dan tidak boleh dilakukan dengan orang yang baru dikenal.',
    '<strong>Siapkan anak menghadapi perubahan.</strong> Kecemasan berkurang bila jadwal jelas dan perubahan diberitahukan lebih dulu.',
  ]),
  p('Di sekolah, program pembelajaran individual membantu guru menyesuaikan target dengan kemampuan anak. Contohnya dibahas di artikel ' + a('program-pembelajaran-individual', 'program pembelajaran individual') + '. Keputusan memilih sekolah inklusi atau SLB sebaiknya mempertimbangkan kebutuhan kesehatan, kemampuan belajar, dan dukungan yang tersedia, seperti dibahas di artikel ' + a('apa-perbedaan-sekolah-inklusi-dan-slb', 'perbedaan sekolah inklusi dan SLB') + '.'),
  p('Sifat anak yang ramah adalah modal besar untuk berteman, tetapi anak tetap perlu dibimbing membaca situasi sosial. Latihan keterampilan sosial yang terstruktur dibahas di artikel ' + a('apa-itu-keterampilan-sosial-anak', 'apa itu keterampilan sosial anak') + '. Guru juga perlu tahu riwayat jantung anak agar kegiatan olahraga disesuaikan dengan saran dokter.'),

  '<h2 id="masa-depan">Harapan hidup dan masa depan</h2>',
  p('Kabar baiknya, CHOP menyebut pasien dengan sindrom Williams dapat memiliki rentang hidup normal, dengan pemeriksaan rutin untuk memantau komplikasi jantung, pembuluh darah, dan saluran cerna. Pemantauan ini tetap penting sampai dewasa, karena menurut MedlinePlus obesitas atau diabetes bisa berkembang pada usia dewasa.'),
  p('Tingkat kemandirian saat dewasa berbeda-beda. CHOP menjelaskan bahwa tergantung tingkat disabilitas intelektualnya, orang dewasa dengan sindrom Williams mungkin membutuhkan pendampingan seumur hidup, atau bisa hidup dan bekerja secara mandiri setelah mendapat pelatihan keterampilan hidup. CHOP juga menyebut penelitian di pusat layanannya yang berfokus pada keterampilan sehari-hari seperti memasak, membersihkan rumah, dan mengelola uang.'),
  p('Karena itu, latihan kemandirian sebaiknya dimulai sejak kecil dan disesuaikan dengan usia. Kegiatan sederhana seperti merapikan tempat tidur, menyiapkan bekal, atau membayar di warung adalah latihan nyata untuk masa depan. Contoh kurikulum keterampilan hidup dibahas di artikel ' + a('kurikulum-fungsional-untuk-anak-tunagrahita', 'kurikulum fungsional untuk anak tunagrahita') + '.'),
  p('Sindrom Williams bukan akhir dari harapan. Dengan diagnosis yang tepat, pemantauan jantung yang teratur, terapi yang konsisten, dan lingkungan yang memahami kekuatan serta tantangannya, anak dapat tumbuh menjadi pribadi yang bahagia dan berperan di lingkungannya.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(wFaq),
];

articles.push({
  slug: 'sindrom-williams-pada-anak',
  titleTag: 'Sindrom Williams pada Anak: Ciri, Penyebab, Terapi | YUKA',
  metaDesc: 'Sindrom Williams pada anak: pengertian, ciri fisik, masalah jantung (SVAS), profil belajar dan kepribadian, penyebab genetik, diagnosis, terapi, dan dukungan di rumah serta sekolah, berdasarkan MedlinePlus, CHOP, dan GARD (NIH).',
  keywords: 'sindrom williams pada anak, sindrom williams adalah, williams syndrome, ciri sindrom williams, sindrom williams-beuren',
  ogTitle: 'Sindrom Williams pada Anak: Ciri, Penyebab, dan Terapi',
  ogDesc: 'Panduan untuk orang tua dan guru: mengenali sindrom Williams, masalah kesehatan yang perlu dipantau, dan cara mendukung anak belajar.',
  h1: 'Sindrom Williams pada Anak: Ciri, Penyebab, Diagnosis, dan Terapinya',
  crumb: 'Sindrom Williams pada Anak',
  category: 'Kesehatan',
  datePublished: '2026-12-18T08:00:00+07:00', dateModified: '2026-12-18T08:00:00+07:00',
  dateDisplay: '18 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/sindrom-williams-hero.webp`, w: 1200, h: 800,
    alt: 'Empat anak duduk berjajar di bangku kayu di taman, dua di antaranya tertawa dan melambaikan tangan ke arah kamera',
    caption: 'Empat anak dengan sindrom Williams duduk bersama di bangku taman. Foto dipublikasikan oleh Williams Syndrome Association.',
    credit: CM(W_HERO, 'Williams Syndrome Association', 'CC BY-SA 4.0'),
  },
  bodyHtml: wBody.join('\n'), faq: wFaq,
  related: [
    { href: '/artikel/disabilitas-intelektual-adalah', title: 'Disabilitas Intelektual', desc: 'Pengertian, ciri, dan dukungannya.' },
    { href: '/artikel/sindrom-prader-willi', title: 'Sindrom Prader-Willi', desc: 'Kondisi genetik langka lainnya.' },
    { href: '/artikel/terapi-musik-anak-berkebutuhan-khusus', title: 'Terapi Musik untuk ABK', desc: 'Musik sebagai jembatan belajar.' },
  ],
  tags: ['SindromWilliams', 'KelainanGenetik', 'DisabilitasIntelektual'],
  sources: [
    { url: URL_MP_WS, label: 'MedlinePlus Genetics: Williams syndrome (ciri, jantung, frekuensi, penyebab, pewarisan)' },
    { url: URL_CHOP_WS, label: 'Children\'s Hospital of Philadelphia: Williams syndrome (gejala, diagnosis, terapi, prognosis)' },
    { url: URL_GARD_WS, label: 'GARD (NIH): Williams syndrome (awal gejala, pemeriksaan kromosom, tim spesialis)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter.',
});

// ---------------------------------------------------------------------------
// Artikel 2: sindrom Angelman (19 Des 2026)
// Keyword: "sindrom angelman adalah" (tab Riset Keyword Batch 5, baris 37)
// ---------------------------------------------------------------------------
const URL_MP_AS = 'https://medlineplus.gov/genetics/condition/angelman-syndrome/';
const URL_NHS_AS = 'https://www.nhs.uk/conditions/angelman-syndrome/';
const AN_HERO = 'https://commons.wikimedia.org/wiki/File:Programa_de_Educaci%C3%B3n.jpg';
const AN_FOTO1 = 'https://commons.wikimedia.org/wiki/File:Child_undergoing_an_EEG_test_with_electrodes_on_the_head_while_lying_on_a_bed_in_a_clinic_setting_(cropped).jpg';

const anSections = [
  ['pengertian', 'Sindrom Angelman adalah'],
  ['tanda', 'Tanda awal sindrom Angelman pada bayi dan balita'],
  ['ciri', 'Ciri gerak, bicara, dan perilaku'],
  ['kesehatan', 'Kejang, tidur, dan masalah kesehatan lain'],
  ['penyebab', 'Penyebab sindrom Angelman'],
  ['diagnosis', 'Cara diagnosis sindrom Angelman'],
  ['penanganan', 'Penanganan dan terapi'],
  ['komunikasi', 'Membangun komunikasi tanpa kata'],
  ['dewasa', 'Perjalanan kondisi sampai dewasa'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const anFaq = [
  { q: 'Sindrom Angelman adalah kondisi apa?', a: 'Sindrom Angelman adalah kelainan genetik langka yang terutama memengaruhi sistem saraf. MedlinePlus menyebut ciri khasnya keterlambatan perkembangan, disabilitas intelektual, gangguan bicara berat, serta masalah gerak dan keseimbangan (ataksia). Sebagian besar anak juga mengalami kejang berulang (epilepsi) dan ukuran kepala kecil (mikrosefali).' },
  { q: 'Pada usia berapa tanda sindrom Angelman mulai terlihat?', a: 'Menurut MedlinePlus dan NHS, keterlambatan perkembangan mulai terlihat sekitar usia 6 sampai 12 bulan, misalnya bayi belum bisa duduk tanpa bantuan atau belum mengoceh. NHS menyebut kepala kecil dan kejang dapat mulai tampak sekitar usia 2 tahun, dan sebagian besar anak terdiagnosis antara usia 9 bulan sampai 6 tahun.' },
  { q: 'Mengapa anak dengan sindrom Angelman sering tertawa?', a: 'Sering tersenyum dan tertawa, sering kali tanpa pemicu yang jelas, adalah salah satu perilaku khas yang disebut NHS. MedlinePlus menggambarkan anak dengan sindrom Angelman biasanya tampak gembira dan mudah bersemangat, disertai gerakan mengepakkan tangan. Perilaku ini bagian dari kondisinya, bukan berarti anak tidak pernah merasa sedih, sakit, atau tidak nyaman.' },
  { q: 'Apa penyebab sindrom Angelman?', a: 'Sindrom Angelman terjadi karena gen UBE3A dari ibu hilang atau tidak bekerja. MedlinePlus menjelaskan bahwa di sel saraf otak hanya salinan gen UBE3A dari ibu yang aktif. Sekitar 70 persen kasus terjadi karena hilangnya sebagian kromosom 15 dari ibu, dan sekitar 10 sampai 20 persen karena varian pada gen UBE3A dari ibu.' },
  { q: 'Apakah sindrom Angelman menurun?', a: 'Sebagian besar kasus tidak diwariskan. MedlinePlus menyebut perubahan genetik yang paling sering terjadi secara acak saat pembentukan sel telur atau sperma atau di awal perkembangan janin, sehingga keluarga biasanya tidak punya riwayat sindrom ini. NHS menyarankan keluarga mengetahui perubahan genetik penyebabnya, karena hal itu menentukan peluang memiliki anak lain dengan sindrom Angelman.' },
  { q: 'Bagaimana sindrom Angelman didiagnosis?', a: 'NHS menjelaskan bahwa sindrom Angelman dicurigai bila perkembangan anak terlambat dan ada ciri khasnya, lalu dipastikan lewat tes darah. Sampel darah dipakai untuk beberapa tes genetik yang mencari bagian kromosom yang hilang, perubahan gen UBE3A pada anak, dan perubahan gen UBE3A pada ayah atau ibu yang mungkin diturunkan.' },
  { q: 'Apakah anak dengan sindrom Angelman bisa berkomunikasi?', a: 'Bisa, walaupun sebagian besar tidak berbicara atau hanya mengucapkan sedikit kata. NHS menyebut kebanyakan anak dengan sindrom Angelman dapat berkomunikasi lewat gerakan tubuh, isyarat, atau sistem lain. Terapi komunikasi membantu mengembangkan bahasa nonverbal seperti bahasa isyarat, alat bantu visual, Makaton, PECS, dan aplikasi di tablet.' },
  { q: 'Berapa harapan hidup orang dengan sindrom Angelman?', a: 'NHS menyebut orang dengan sindrom Angelman memiliki harapan hidup mendekati normal, tetapi membutuhkan dukungan sepanjang hidupnya. MedlinePlus juga menyebut harapan hidupnya tampak hampir normal. NHS menambahkan bahwa orang dengan sindrom ini biasanya memiliki kesehatan umum yang baik dan sering mampu meningkatkan komunikasi serta mempelajari keterampilan baru.' },
];

addDiagram(`${IMG}/sindrom-angelman-ciri.webp`, svg.cards('Ciri utama sindrom Angelman', 'Rangkuman dari MedlinePlus dan NHS', [
  { h: 'Perkembangan', items: ['Terlambat sejak 6 sampai 12 bulan', 'Disabilitas intelektual', 'Bicara sangat terbatas'] },
  { h: 'Gerak', items: ['Keseimbangan terganggu (ataksia)', 'Gerakan lengan tersentak', 'Kaki bisa kaku'] },
  { h: 'Perilaku', items: ['Sering tersenyum dan tertawa', 'Mudah bersemangat', 'Mengepakkan tangan'] },
  { h: 'Kesehatan', items: ['Kejang (epilepsi)', 'Kepala kecil', 'Sulit tidur'] },
]));
addDiagram(`${IMG}/sindrom-angelman-penyebab.webp`, svg.grid('Mekanisme genetik sindrom Angelman', 'Perkiraan proporsi dari MedlinePlus Genetics', ['Mekanisme', 'Yang terjadi', 'Perkiraan kasus'], [
  ['Delesi kromosom 15 ibu', 'Bagian kromosom 15 dari ibu yang memuat UBE3A hilang', 'Sekitar 70 persen'],
  ['Varian gen UBE3A ibu', 'Salinan UBE3A dari ibu tidak bekerja', 'Sekitar 10 sampai 20 persen'],
  ['Disomi uniparental ayah', 'Kedua kromosom 15 berasal dari ayah', 'Persentase kecil'],
  ['Penyebab tidak diketahui', 'Kemungkinan melibatkan gen atau kromosom lain', '10 sampai 15 persen'],
], [330, 500, 278]));
addDiagram(`${IMG}/sindrom-angelman-terapi.webp`, svg.flow('Dukungan untuk anak dengan sindrom Angelman', 'Disusun dari pilihan penanganan menurut NHS', [
  { h: 'Tes genetik', d: 'Pastikan diagnosis dan cari perubahan genetik penyebabnya.' },
  { h: 'Atasi kejang', d: 'Obat antiepilepsi sesuai arahan dokter saraf anak.' },
  { h: 'Fisioterapi', d: 'Melatih postur, keseimbangan, berjalan, dan mencegah sendi kaku.' },
  { h: 'Terapi komunikasi', d: 'Isyarat, gambar, Makaton, PECS, atau aplikasi tablet.' },
  { h: 'Terapi perilaku', d: 'Membantu hiperaktivitas dan rentang perhatian pendek.' },
  { h: 'Dukungan keluarga', d: 'Konseling genetik dan jejaring sesama orang tua.' },
]));

const anBody = [
  p('<strong>Sindrom Angelman adalah</strong> kelainan genetik langka yang terutama memengaruhi sistem saraf. ' + ext(URL_MP_AS, 'MedlinePlus Genetics') + ' (layanan informasi genetika Perpustakaan Kedokteran Nasional Amerika Serikat) menyebut ciri khasnya keterlambatan perkembangan, disabilitas intelektual, gangguan bicara berat, serta masalah gerak dan keseimbangan. Sebagian besar anak dengan sindrom Angelman juga mengalami kejang berulang dan ukuran kepala yang kecil.'),
  p('Sindrom ini sering dikenali dari perpaduan yang unik: anak tampak sangat ceria, sering tertawa dan mengepakkan tangan, tetapi perkembangan gerak dan bicaranya sangat terlambat. Artikel ini membahas pengertian sindrom Angelman, tanda awal pada bayi, ciri gerak dan perilaku, masalah kesehatan yang menyertai, penyebab genetiknya, cara diagnosis, pilihan terapi, cara membangun komunikasi tanpa kata, dan perjalanan kondisi hingga dewasa. Sumber utamanya MedlinePlus dan NHS.'),
  toc(anSections),

  '<h2 id="pengertian">Sindrom Angelman adalah</h2>',
  p(ext(URL_NHS_AS, 'NHS') + ' (layanan kesehatan nasional Inggris) mendefinisikan sindrom Angelman sebagai kondisi genetik langka yang memengaruhi sistem saraf dan menyebabkan disabilitas fisik dan belajar yang berat. MedlinePlus menggolongkannya sebagai kelainan genetik kompleks. Kata kompleks di sini berarti banyak bagian perkembangan yang terdampak sekaligus: gerak, bicara, belajar, tidur, dan aktivitas listrik otak.'),
  p('Sindrom Angelman tergolong langka. MedlinePlus memperkirakan kondisi ini dialami sekitar 1 dari 12.000 sampai 20.000 orang. Karena jarang, banyak keluarga baru mendengar nama sindrom ini setelah anaknya menjalani pemeriksaan genetik karena keterlambatan perkembangan atau kejang yang belum jelas penyebabnya.'),
  p('Penting dipahami sejak awal bahwa sindrom Angelman adalah kondisi seumur hidup. NHS menyebut orang dengan sindrom Angelman memiliki harapan hidup mendekati normal, tetapi membutuhkan dukungan sepanjang hidupnya. Kabar yang menguatkan, NHS juga menyebut mereka biasanya memiliki kesehatan umum yang baik dan sering mampu meningkatkan kemampuan komunikasi serta mempelajari keterampilan baru. Gambaran umum tentang disabilitas belajar dan intelektual bisa dibaca di artikel ' + a('disabilitas-intelektual-adalah', 'disabilitas intelektual adalah') + '.'),

  '<h2 id="tanda">Tanda awal sindrom Angelman pada bayi dan balita</h2>',
  p('Bayi dengan sindrom Angelman biasanya lahir tampak seperti bayi lain. Menurut MedlinePlus dan NHS, keterlambatan perkembangan mulai terlihat sekitar usia 6 sampai 12 bulan. NHS memberi contoh tanda yang perlu diperhatikan: bayi belum bisa duduk tanpa bantuan atau belum mengeluarkan suara ocehan.'),
  p('Masalah makan bisa muncul lebih awal. NHS menjelaskan bahwa sebagian bayi muda dengan sindrom Angelman kesulitan menyusu karena belum bisa mengoordinasikan gerakan mengisap dan menelan. Pada kasus seperti ini bayi mungkin membutuhkan selang makan, dan sebagian bayi juga perlu diobati karena refluks asam lambung.'),
  p('Tanda lain menyusul pada usia balita. NHS menyebut sekitar usia 2 tahun, sebagian anak tampak memiliki kepala yang kecil dan bisa juga datar di bagian belakang (mikrobrakisefali). Kejang juga dapat mulai muncul sekitar usia ini. Kombinasi tanda inilah yang sering membuat dokter mulai memikirkan sindrom Angelman.'),
  p('Karena tanda awalnya mirip dengan keterlambatan perkembangan karena sebab lain, pemantauan perkembangan rutin sangat membantu. Panduan memantau pencapaian anak ada di artikel ' + a('langkah-langkah-deteksi-dini-tumbuh-kembang-anak', 'langkah-langkah deteksi dini tumbuh kembang anak') + ' dan ' + a('milestone-motorik-kasar-anak-0-12-bulan', 'milestone motorik kasar anak 0 sampai 12 bulan') + '. Bila bayi belum duduk atau mengoceh sesuai usianya, konsultasikan ke dokter anak tanpa menunggu terlalu lama.'),

  '<h2 id="ciri">Ciri gerak, bicara, dan perilaku</h2>',
  p('<strong>Gerak dan keseimbangan.</strong> NHS menyebut gerak anak dengan sindrom Angelman ikut terdampak. Anak bisa kesulitan berjalan karena masalah keseimbangan dan koordinasi (ataksia), lengannya bisa gemetar atau bergerak tersentak-sentak, dan kakinya bisa kaku. Banyak anak berjalan dengan langkah yang tampak goyah dan kaku.'),
  p('<strong>Bicara.</strong> Gangguan bicara pada sindrom Angelman tergolong berat. NHS menjelaskan bahwa kelak anak mungkin tidak berbicara sama sekali atau hanya mampu mengucapkan beberapa kata. Namun pemahaman anak sering lebih baik daripada kemampuannya berbicara, dan NHS menegaskan kebanyakan anak bisa berkomunikasi lewat gerakan tubuh, isyarat, atau sistem lain.'),
  diag(`${IMG}/sindrom-angelman-ciri.webp`, 'Diagram empat kelompok ciri utama sindrom Angelman: perkembangan, gerak, perilaku, dan kesehatan', 'Ciri utama sindrom Angelman menurut MedlinePlus dan NHS. Tidak semua anak memiliki semua ciri ini.'),
  p('<strong>Perilaku khas.</strong> NHS menyebut beberapa perilaku khas yang sering ditemukan, walaupun tidak semua anak memilikinya: sering tertawa dan tersenyum, sering kali tanpa pemicu yang jelas; mudah bersemangat, sering sambil mengepakkan tangan; serta sulit tidur dan butuh tidur lebih sedikit dibanding anak lain. MedlinePlus menambahkan bahwa hiperaktivitas dan rentang perhatian yang pendek juga umum.'),
  p('Sikap ceria ini kadang membuat orang sekitar salah paham, misalnya mengira anak selalu bahagia atau tidak bisa merasakan sakit. Orang tua dan guru tetap perlu memperhatikan tanda lain seperti perubahan nafsu makan, rewel, atau menarik diri, karena anak belum tentu bisa menyampaikan keluhannya. Pembahasan tentang hiperaktivitas pada anak ada di artikel ' + a('hiperaktif-adalah', 'hiperaktif adalah') + '.'),

  '<h2 id="kesehatan">Kejang, tidur, dan masalah kesehatan lain</h2>',
  p('<strong>Kejang.</strong> MedlinePlus menyebut sebagian besar anak dengan sindrom Angelman mengalami kejang berulang (epilepsi). NHS menyebut kejang dapat mulai sekitar usia 2 tahun. Kejang biasanya membaik pada masa kanak-kanak akhir, walaupun menurut NHS dapat muncul kembali di usia dewasa. Pemeriksaan aktivitas listrik otak (EEG) sering dipakai dokter untuk menilai kejang.'),
  fig(`${IMG}/sindrom-angelman-foto1.webp`, 1200, 950, 'Seorang anak berbaring tenang di tempat tidur klinik dengan topi elektroda EEG berwarna hijau di kepalanya', 'Pemeriksaan EEG pada anak di klinik. Elektroda di kepala merekam aktivitas listrik otak untuk membantu dokter menilai kejang. Foto ini contoh pemeriksaan EEG, bukan gambaran anak dengan sindrom Angelman.', CM(AN_FOTO1, 'Shixart1985', 'CC BY 2.0')),
  p('<strong>Tidur.</strong> MedlinePlus menyebut sebagian besar anak dengan sindrom Angelman sulit tidur dan membutuhkan tidur lebih sedikit dari biasanya. Bagi keluarga, ini berarti malam yang panjang dan orang tua yang kelelahan. Rutinitas tidur yang konsisten dan lingkungan kamar yang aman dapat membantu. Kabar baiknya, menurut MedlinePlus masalah tidur cenderung membaik seiring bertambahnya usia. Tips mengatur pola tidur anak ada di artikel ' + a('cara-mengatur-waktu-tidur-anak-autis', 'cara mengatur waktu tidur anak') + '.'),
  p('<strong>Ciri fisik lain.</strong> MedlinePlus dan NHS menyebut kulit, rambut, dan mata yang lebih terang dibanding anggota keluarga lain, serta lengkungan tulang belakang ke samping (skoliosis). MedlinePlus menjelaskan bahwa warna kulit dan rambut yang terang pada sebagian orang berkaitan dengan hilangnya gen OCA2 yang letaknya berdekatan pada kromosom 15. MedlinePlus juga mencatat bahwa orang dewasa dengan sindrom Angelman memiliki ciri wajah yang khas. Pemantauan tulang belakang penting karena skoliosis dapat bertambah berat, seperti dibahas di artikel ' + a('skoliosis-pada-anak-cerebral-palsy', 'skoliosis pada anak') + '.'),
  p('<strong>Makan dan pencernaan.</strong> Seperti dijelaskan NHS, kesulitan mengisap dan menelan serta refluks bisa terjadi pada bayi. Pemantauan berat badan dan konsultasi dengan dokter anak membantu memastikan asupan gizi tetap cukup.'),

  '<h2 id="penyebab">Penyebab sindrom Angelman</h2>',
  p('MedlinePlus menjelaskan bahwa banyak ciri sindrom Angelman berasal dari hilangnya fungsi gen bernama <em>UBE3A</em>. Setiap orang biasanya mewarisi satu salinan gen ini dari ayah dan satu dari ibu. Di sebagian besar jaringan tubuh kedua salinan aktif, tetapi di sel saraf otak dan sumsum tulang belakang hanya salinan dari ibu yang aktif. Fenomena ini disebut <em>genomic imprinting</em>. Bila salinan dari ibu hilang atau rusak, sebagian besar otak tidak memiliki salinan <em>UBE3A</em> yang aktif.'),
  p('Ada beberapa mekanisme yang dapat menyebabkan hal itu. Menurut MedlinePlus, sekitar 70 persen kasus terjadi karena hilangnya sebagian kromosom 15 dari ibu yang memuat gen ini. Sekitar 10 sampai 20 persen kasus disebabkan varian pada salinan <em>UBE3A</em> dari ibu. Sebagian kecil terjadi karena anak mewarisi dua kromosom 15 dari ayah dan tidak ada dari ibu, yang disebut disomi uniparental paternal. Penyebabnya tidak diketahui pada 10 sampai 15 persen orang dengan sindrom Angelman.'),
  diag(`${IMG}/sindrom-angelman-penyebab.webp`, 'Tabel visual empat mekanisme genetik sindrom Angelman beserta perkiraan proporsi kasusnya', 'Mekanisme genetik sindrom Angelman dan perkiraan proporsinya menurut MedlinePlus Genetics.'),
  p('Apakah orang tua bersalah? Tidak. MedlinePlus menyebut sebagian besar kasus tidak diwariskan, terutama yang disebabkan hilangnya bagian kromosom 15 dari ibu atau disomi uniparental paternal. Perubahan genetik ini terjadi secara acak saat pembentukan sel telur atau sperma, atau pada awal perkembangan janin, sehingga keluarga biasanya tidak memiliki riwayat sindrom ini. NHS juga menyebut pada sebagian besar kasus orang tua tidak memiliki kondisi ini dan perubahan genetiknya terjadi secara kebetulan sekitar waktu pembuahan.'),
  p('Meski jarang, perubahan genetik tertentu bisa diturunkan. MedlinePlus memberi contoh varian pada gen <em>UBE3A</em> atau pada bagian DNA di dekatnya yang mengatur aktivasi gen tersebut. Itulah sebabnya NHS menekankan pentingnya mengetahui perubahan genetik penyebab pada setiap anak, karena hal ini menentukan peluang keluarga memiliki anak lain dengan sindrom Angelman. Sindrom Angelman melibatkan wilayah kromosom yang sama dengan kondisi yang dibahas di artikel ' + a('sindrom-prader-willi', 'sindrom Prader-Willi') + ', tetapi mekanismenya berbeda.'),

  '<h2 id="diagnosis">Cara diagnosis sindrom Angelman</h2>',
  p('NHS menjelaskan bahwa sindrom Angelman dapat dicurigai bila perkembangan anak terlambat dan anak memiliki ciri khas sindrom ini. Kecurigaan kemudian dipastikan dengan tes darah. Sampel darah anak dipakai untuk beberapa tes genetik yang mencari bagian kromosom yang hilang, perubahan pada gen <em>UBE3A</em> anak yang membuat gen itu tidak bekerja, serta perubahan pada gen <em>UBE3A</em> ayah atau ibu yang mungkin diturunkan.'),
  p('Menurut NHS, sebagian besar anak dengan sindrom Angelman didiagnosis antara usia 9 bulan sampai 6 tahun, ketika gejala fisik dan perilaku mulai jelas. Rentang yang panjang ini menunjukkan bahwa tanda awal sering tidak spesifik. Anak yang awalnya diperiksa karena keterlambatan bicara, kejang, atau dugaan autisme bisa baru diketahui mengalami sindrom Angelman setelah tes genetik.'),
  p('Setelah diagnosis, NHS menyebut keluarga dapat berdiskusi dengan dokter genetik tentang dukungan yang mungkin dibutuhkan anak. Dokter saraf anak biasanya menangani kejang, sementara dokter rehabilitasi medik, fisioterapis, terapis okupasi, dan terapis wicara membantu perkembangan sehari-hari. Di Indonesia, pemeriksaan genetik umumnya tersedia di rumah sakit pendidikan atau laboratorium rujukan, sehingga langkah pertama adalah meminta rujukan dari dokter anak. Informasi layanan tumbuh kembang di sekitar Yogyakarta ada di artikel ' + a('klinik-tumbuh-kembang-anak-yogyakarta', 'klinik tumbuh kembang anak Yogyakarta') + '.'),
  p('Saat berkonsultasi, siapkan catatan perkembangan anak, video singkat perilaku atau kejang yang terjadi di rumah, serta riwayat kesehatan keluarga. Video sering sangat membantu dokter menilai jenis kejang dan pola gerak anak.'),

  '<h2 id="penanganan">Penanganan dan terapi</h2>',
  p('NHS menyebut saat ini belum ada obat yang menyembuhkan sindrom Angelman, walaupun penelitian pengobatan sedang berjalan di berbagai negara, termasuk uji klinis untuk sebagian gejalanya seperti kejang. Penanganan saat ini berfokus pada gejala dan pada upaya membantu anak berkembang seoptimal mungkin. NHS menyebut beberapa pilihan penanganan dan alat bantu berikut.'),
  diag(`${IMG}/sindrom-angelman-terapi.webp`, 'Diagram alur enam bentuk dukungan untuk anak dengan sindrom Angelman: tes genetik, atasi kejang, fisioterapi, terapi komunikasi, terapi perilaku, dan dukungan keluarga', 'Bentuk dukungan untuk anak dengan sindrom Angelman, disusun dari pilihan penanganan menurut NHS.'),
  table('Pilihan penanganan sindrom Angelman menurut NHS', ['Penanganan', 'Tujuan', 'Catatan'], [
    ['Obat antiepilepsi', 'Mengendalikan kejang', 'Diresepkan dan dipantau dokter'],
    ['Fisioterapi', 'Memperbaiki postur, keseimbangan, dan kemampuan berjalan', 'Juga mencegah sendi menjadi kaku permanen saat anak bertambah usia'],
    ['Terapi komunikasi', 'Mengembangkan bahasa nonverbal', 'Bahasa isyarat, alat bantu visual, Makaton, PECS, aplikasi tablet'],
    ['Terapi perilaku', 'Membantu perilaku yang sulit dikelola', 'Misalnya hiperaktivitas dan rentang perhatian pendek'],
  ]),
  p('Fisioterapi perlu dijalankan berkelanjutan. NHS menyebut fisioterapi dapat memperbaiki postur, keseimbangan, dan kemampuan berjalan, serta penting untuk mencegah sendi menjadi kaku permanen seiring bertambahnya usia. Latihan sederhana yang aman di rumah dibahas di artikel ' + a('latihan-fisioterapi-anak-di-rumah', 'latihan fisioterapi anak di rumah') + '.'),
  p('Terapi perilaku membantu keluarga menghadapi hiperaktivitas dan rentang perhatian yang pendek. Prinsipnya mengajarkan perilaku pengganti dan memberi penguatan secara konsisten, seperti dijelaskan di artikel ' + a('terapi-aba', 'terapi ABA') + '. Semua pengasuh perlu memakai cara yang sama agar anak tidak bingung.'),
  p('Sekolah juga bagian dari penanganan. Anak dengan sindrom Angelman umumnya membutuhkan program yang disesuaikan, pendamping yang memahami cara komunikasinya, dan lingkungan kelas yang aman untuk anak dengan keseimbangan terganggu. Target belajar sebaiknya fungsional dan konkret, misalnya memilih makanan dengan menunjuk gambar, mengikuti rutinitas kelas, atau memakai isyarat untuk meminta bantuan. Guru perlu mengetahui rencana penanganan kejang dari dokter, termasuk apa yang harus dilakukan bila kejang terjadi di sekolah. Contoh penyusunan target individual ada di artikel ' + a('program-pembelajaran-individual', 'program pembelajaran individual') + ', dan pertimbangan memilih jenis sekolah ada di artikel ' + a('apa-perbedaan-sekolah-inklusi-dan-slb', 'perbedaan sekolah inklusi dan SLB') + '.'),

  '<h2 id="komunikasi">Membangun komunikasi tanpa kata</h2>',
  p('Walaupun sebagian besar anak dengan sindrom Angelman tidak berbicara atau hanya mengucapkan sedikit kata, NHS menegaskan bahwa kebanyakan dari mereka dapat berkomunikasi dengan gerakan tubuh, isyarat, atau sistem lain. Karena itu, terapi komunikasi sebaiknya dimulai sedini mungkin tanpa menunggu anak bisa berbicara.'),
  p('NHS menyebut beberapa cara yang dapat membantu: bahasa isyarat, alat bantu visual, sistem seperti Signalong dan Makaton (isyarat yang dipadukan dengan ucapan), PECS (pertukaran kartu bergambar), serta aplikasi di iPad atau tablet serupa. Di Indonesia, keluarga dapat memadukan isyarat sederhana dengan kartu bergambar benda dan kegiatan sehari-hari. Penjelasan lebih lengkap ada di artikel ' + a('pecs-komunikasi-autis', 'PECS untuk komunikasi') + ', ' + a('aplikasi-komunikasi-aac-terbaik-untuk-anak', 'aplikasi komunikasi AAC untuk anak') + ', dan ' + a('bahasa-isyarat', 'bahasa isyarat') + '.'),
  ul([
    '<strong>Mulai dari kebutuhan sehari-hari.</strong> Ajarkan isyarat atau gambar untuk makan, minum, toilet, sakit, dan tidur lebih dulu.',
    '<strong>Tunggu dan beri kesempatan.</strong> Beri jeda beberapa detik agar anak sempat menunjuk, memberi isyarat, atau mengambil kartu.',
    '<strong>Pakai cara yang sama di semua tempat.</strong> Isyarat di rumah, sekolah, dan tempat terapi sebaiknya seragam.',
    '<strong>Rayakan setiap usaha.</strong> Tanggapi setiap upaya komunikasi anak, sekecil apa pun, agar ia terdorong mencoba lagi.',
  ]),
  p('Komunikasi yang berhasil juga mengurangi frustrasi. Anak yang bisa menunjukkan bahwa ia lapar, lelah, atau sakit tidak perlu mengekspresikannya lewat perilaku yang sulit dipahami.'),

  '<h2 id="dewasa">Perjalanan kondisi sampai dewasa</h2>',
  p('Gambaran sindrom Angelman berubah seiring usia. MedlinePlus menyebut seiring bertambahnya usia orang dengan sindrom Angelman menjadi tidak terlalu mudah bersemangat, dan masalah tidurnya cenderung membaik. NHS menambahkan bahwa hiperaktivitas juga berkurang dan kejang biasanya membaik pada masa kanak-kanak akhir, walaupun bisa kembali muncul saat dewasa.'),
  p('Beberapa hal tetap menetap. MedlinePlus menyebut disabilitas intelektual, gangguan bicara berat, dan kejang tetap ada sepanjang hidup. NHS menyebut sebagian besar orang dengan sindrom ini mengalami disabilitas belajar dan kemampuan bicara terbatas seumur hidup, dan pada orang dewasa sebagian kemampuan bergerak bisa berkurang serta sendi dapat menjadi kaku. Inilah sebabnya fisioterapi dan aktivitas fisik perlu terus berjalan.'),
  p('Meski begitu, sindrom Angelman tidak menghentikan proses belajar. NHS menyebut orang dengan sindrom Angelman biasanya memiliki kesehatan umum yang baik dan sering mampu meningkatkan komunikasi serta mempelajari keterampilan baru. Latihan kemandirian sederhana seperti makan sendiri, memakai baju, dan membantu pekerjaan rumah tetap layak diajarkan sesuai kemampuan.'),
  p('Merawat anak dengan sindrom Angelman membutuhkan tenaga besar, terutama karena masalah tidur pada tahun-tahun awal. Orang tua juga perlu menjaga kesehatan diri dan mencari dukungan dari keluarga serta sesama orang tua. Pembahasan tentang dukungan emosional keluarga ada di artikel ' + a('cara-mendukung-emosi-anak-berkebutuhan-khusus', 'cara mendukung emosi anak berkebutuhan khusus') + '.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(anFaq),
];

articles.push({
  slug: 'sindrom-angelman',
  titleTag: 'Sindrom Angelman Adalah: Ciri, Penyebab, Terapi | YUKA',
  metaDesc: 'Sindrom Angelman adalah kelainan genetik langka pada sistem saraf. Kenali tanda awal pada bayi, ciri gerak dan perilaku, kejang, penyebab gen UBE3A, diagnosis, terapi, dan komunikasi tanpa kata, berdasarkan MedlinePlus dan NHS.',
  keywords: 'sindrom angelman adalah, sindrom angelman, angelman syndrome, ciri sindrom angelman, penyebab sindrom angelman',
  ogTitle: 'Sindrom Angelman Adalah: Ciri, Penyebab, dan Terapi',
  ogDesc: 'Panduan untuk orang tua dan guru: mengenali sindrom Angelman, penyebab genetiknya, dan cara mendukung anak berkomunikasi.',
  h1: 'Sindrom Angelman Adalah: Ciri, Penyebab, Diagnosis, dan Terapinya',
  crumb: 'Sindrom Angelman',
  category: 'Kesehatan',
  datePublished: '2026-12-19T08:00:00+07:00', dateModified: '2026-12-19T08:00:00+07:00',
  dateDisplay: '19 Desember 2026', readTime: '15 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/sindrom-angelman-hero.webp`, w: 1200, h: 800,
    alt: 'Sekelompok remaja dan pendamping berdiri dan duduk di sekitar meja putih di halaman rumput depan rumah bergaya lama sambil seorang pria memainkan gitar',
    caption: 'Kegiatan sosialisasi dan inklusi di halaman Casa Angelman, Tigre, Provinsi Buenos Aires, Argentina. Foto ini dokumentasi kegiatan kelompok, bukan gambaran seorang anak tertentu.',
    credit: CM(AN_HERO, 'Casaangelman', 'CC BY-SA 4.0'),
  },
  bodyHtml: anBody.join('\n'), faq: anFaq,
  related: [
    { href: '/artikel/sindrom-prader-willi', title: 'Sindrom Prader-Willi', desc: 'Kondisi genetik pada kromosom 15.' },
    { href: '/artikel/pecs-komunikasi-autis', title: 'PECS untuk Komunikasi', desc: 'Berkomunikasi dengan kartu gambar.' },
    { href: '/artikel/sindrom-rett', title: 'Sindrom Rett', desc: 'Kondisi genetik langka lain pada anak.' },
  ],
  tags: ['SindromAngelman', 'KelainanGenetik', 'KomunikasiNonverbal'],
  sources: [
    { url: URL_MP_AS, label: 'MedlinePlus Genetics: Angelman syndrome (ciri, frekuensi, gen UBE3A, mekanisme, pewarisan)' },
    { url: URL_NHS_AS, label: 'NHS: Angelman syndrome (gejala, penyebab, diagnosis, penanganan, prognosis)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter.',
});

// ---------------------------------------------------------------------------
// Artikel 3: tourette syndrome pada anak (20 Des 2026)
// Keyword: "tourette syndrome pada anak" (tab Riset Keyword Batch 5, baris 59)
// Hero: frame video Dokumentasi YUKA (21 Jan 2026, IMG_8419.MOV), belum pernah dipakai artikel lain.
// ---------------------------------------------------------------------------
const URL_CDC_TS = 'https://www.cdc.gov/tourette-syndrome/about/index.html';
const URL_CDC_TS_TX = 'https://www.cdc.gov/tourette-syndrome/treatment/index.html';
const URL_NINDS_TS = 'https://www.ninds.nih.gov/health-information/disorders/tourette-syndrome';
const URL_NHS_TS = 'https://www.nhs.uk/conditions/tourette-syndrome/';
const T_FOTO1 = 'https://commons.wikimedia.org/wiki/File:Anak-anak_sedang_bermain_sepak_bola_di_lapangan_Taman_Gajah_Mada.jpg';

const tSections = [
  ['pengertian', 'Apa itu Tourette syndrome'],
  ['jenis-tic', 'Jenis tic: motorik, vokal, sederhana, dan kompleks'],
  ['gejala', 'Kapan gejala muncul dan bagaimana perjalanannya'],
  ['penyerta', 'Kondisi yang sering menyertai'],
  ['penyebab', 'Penyebab Tourette syndrome'],
  ['diagnosis', 'Cara diagnosis Tourette syndrome'],
  ['penanganan', 'Penanganan: terapi perilaku dan obat'],
  ['sekolah', 'Dukungan di rumah dan sekolah'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const tFaq = [
  { q: 'Apa itu Tourette syndrome pada anak?', a: 'Tourette syndrome (TS) adalah kondisi sistem saraf yang membuat anak melakukan gerakan atau mengeluarkan suara yang tiba-tiba dan berulang, disebut tic. CDC menjelaskan bahwa orang dengan tic tidak bisa menghentikan tubuhnya melakukan hal itu, mirip seperti cegukan. Diagnosis TS ditegakkan bila ada tic motorik dan tic vokal yang berlangsung minimal 1 tahun.' },
  { q: 'Pada usia berapa gejala Tourette biasanya muncul?', a: 'CDC dan NINDS menyebut gejala Tourette biasanya mulai pada usia 5 sampai 10 tahun, sering diawali tic motorik di area kepala dan leher. NHS menyebut gejala biasanya mulai sekitar usia 6 tahun dan bisa makin terlihat sekitar usia 10 tahun. Tourette lebih sering dialami anak laki-laki daripada perempuan.' },
  { q: 'Apakah semua anak yang punya tic mengalami Tourette?', a: 'Tidak. NHS menegaskan banyak anak mengalami tic pada suatu waktu, dan hal itu tidak selalu berarti Tourette syndrome. Menurut CDC, jenis gangguan tic dibedakan dari jenis tic (motorik, vokal, atau keduanya) dan berapa lama gejalanya berlangsung. TS baru didiagnosis bila ada tic motorik dan vokal selama minimal 1 tahun.' },
  { q: 'Apakah anak dengan Tourette selalu mengucapkan kata kasar?', a: 'Tidak. CDC menjelaskan bahwa media sering menggambarkan orang dengan TS meneriakkan kata-kata kasar tanpa sengaja (koprolalia), tetapi gejala ini tidak diperlukan untuk diagnosis. Sebagian besar orang dengan TS tidak mengalami tic berupa kata kasar atau tic lain yang tidak pantas secara sosial.' },
  { q: 'Apakah Tourette syndrome bisa sembuh?', a: 'Belum ada obat yang menyembuhkan TS, tetapi penanganan dapat membantu mengendalikan tic. NINDS menyebut sebagian besar orang mengalami gejala terberat di awal masa remaja, lalu tic biasanya berkurang dan lebih terkendali pada akhir masa remaja sampai awal usia 20-an. Pada sebagian orang gejalanya berlanjut sampai dewasa.' },
  { q: 'Apakah anak dengan tic harus minum obat?', a: 'Tidak selalu. CDC menyebut banyak orang dengan TS memiliki tic yang tidak mengganggu kehidupan sehari-hari sehingga tidak memerlukan penanganan. Obat dan terapi perilaku tersedia bila tic menimbulkan rasa sakit atau cedera, mengganggu sekolah atau kehidupan sosial, atau menimbulkan stres. NHS menyebut obat biasanya ditawarkan bila terapi perilaku belum membantu.' },
  { q: 'Apa itu terapi CBIT untuk Tourette?', a: 'CBIT (Comprehensive Behavioral Intervention for Tics) adalah terapi perilaku berbasis bukti untuk TS dan gangguan tic kronis. Menurut CDC, CBIT mencakup habit reversal (latihan menyadari tic dan melakukan gerakan pengganti yang tidak bisa dilakukan bersamaan dengan tic), edukasi tentang tic, dan teknik relaksasi. CDC menyebut CBIT terbukti mengurangi gejala tic pada anak dan orang dewasa.' },
  { q: 'Bagaimana guru sebaiknya menyikapi siswa dengan Tourette?', a: 'CDC menegaskan bahwa orang dengan TS tidak bisa menahan tic dan tidak sengaja mengganggu. Guru dapat membantu lewat penyesuaian tempat duduk, tambahan waktu ujian, atau bantuan komputer bagi anak yang kesulitan menulis. NINDS juga menyebut pilihan seperti ruang belajar terpisah dan ujian di luar kelas. Edukasi kepada teman sekelas membantu mencegah ejekan dan perundungan.' },
];

addDiagram(`${IMG}/tourette-syndrome-jenis-tic.webp`, svg.grid('Jenis tic dan contohnya', 'Contoh dari CDC dan NINDS', ['Jenis', 'Penjelasan', 'Contoh'], [
  ['Tic motorik', 'Gerakan tubuh', 'Berkedip, mengangkat bahu, menyentak lengan'],
  ['Tic vokal', 'Suara dari mulut atau tenggorokan', 'Bergumam, berdeham, meneriakkan kata'],
  ['Tic sederhana', 'Melibatkan sedikit bagian tubuh', 'Menyipitkan mata, mengendus'],
  ['Tic kompleks', 'Beberapa bagian tubuh, bisa berpola', 'Menggeleng sambil menyentak lengan lalu melompat'],
], [260, 400, 448]));
addDiagram(`${IMG}/tourette-syndrome-penyerta.webp`, svg.cards('Kondisi yang sering menyertai Tourette', 'Rangkuman dari CDC dan NINDS', [
  { h: 'Perhatian', items: ['ADHD', 'Sulit fokus', 'Impulsif'] },
  { h: 'Emosi', items: ['Kecemasan', 'OCD atau perilaku kompulsif', 'Sulit mengelola marah'] },
  { h: 'Belajar', items: ['Kesulitan membaca', 'Kesulitan menulis', 'Kesulitan berhitung'] },
  { h: 'Sehari-hari', items: ['Gangguan tidur', 'Kesulitan sosial', 'Pemrosesan sensorik'] },
]));
addDiagram(`${IMG}/tourette-syndrome-langkah.webp`, svg.flow('Langkah bila anak mengalami tic', 'Disusun dari CDC, NHS, dan NINDS', [
  { h: 'Amati dan catat', d: 'Kapan tic mulai, jenisnya, seberapa sering, dan pemicunya.' },
  { h: 'Periksa ke dokter', d: 'Dokter umum atau dokter anak, lalu rujukan ke dokter saraf bila perlu.' },
  { h: 'Cek kondisi penyerta', d: 'ADHD, kecemasan, OCD, dan kesulitan belajar ikut dinilai.' },
  { h: 'Putuskan perlu terapi', d: 'Tic ringan yang tidak mengganggu sering tidak perlu diobati.' },
  { h: 'Terapi perilaku', d: 'Habit reversal atau CBIT bersama terapis terlatih.' },
  { h: 'Kerja sama sekolah', d: 'Edukasi guru dan teman, penyesuaian kelas dan ujian.' },
]));

const tBody = [
  p('<strong>Tourette syndrome pada anak</strong> adalah kondisi sistem saraf yang membuat anak melakukan gerakan atau mengeluarkan suara secara tiba-tiba dan berulang. Gerakan dan suara ini disebut tic. ' + ext(URL_CDC_TS, 'CDC') + ' (Pusat Pengendalian dan Pencegahan Penyakit Amerika Serikat) menjelaskan bahwa orang dengan tic tidak bisa menghentikan tubuhnya melakukan hal tersebut, misalnya terus berkedip atau mengeluarkan suara mendengus tanpa disengaja.'),
  p('Tic sering disalahpahami sebagai kebiasaan buruk, kenakalan, atau cari perhatian. Akibatnya anak bisa dimarahi, ditegur di depan kelas, bahkan diejek teman. Artikel ini membahas pengertian Tourette syndrome (TS), jenis-jenis tic, kapan gejala muncul, kondisi yang sering menyertai, penyebab, cara diagnosis, pilihan terapi, serta cara orang tua dan guru mendukung anak. Sumber utamanya CDC, NINDS, dan NHS.'),
  toc(tSections),

  '<h2 id="pengertian">Apa itu Tourette syndrome</h2>',
  p(ext(URL_NINDS_TS, 'NINDS') + ' (Institut Nasional Gangguan Neurologis dan Stroke, Amerika Serikat) mendefinisikan TS sebagai gangguan neurologis yang dapat menyebabkan gerakan atau suara yang cepat, berulang, tidak diinginkan, dan tidak terkendali. TS termasuk dalam kelompok gangguan perkembangan sistem saraf yang disebut gangguan tic.'),
  p('CDC memberi perumpamaan yang mudah dipahami: memiliki tic sedikit mirip dengan cegukan. Walaupun kita tidak ingin cegukan, tubuh tetap melakukannya. Kadang orang dengan TS bisa menahan tic tertentu untuk sementara, tetapi itu sulit, dan pada akhirnya tic tetap harus keluar. NINDS menambahkan bahwa orang dengan TS sering merasakan ketegangan yang menumpuk saat menahan tic, sampai mereka merasa tic itu harus dikeluarkan.'),
  p('Banyak orang dengan TS merasakan dorongan atau sensasi di bagian tubuh tertentu sebelum tic muncul. NINDS menyebutnya <em>premonitory urge</em>. Melakukan tic dengan cara tertentu terasa meredakan dorongan itu. Pemahaman ini penting bagi orang tua dan guru: meminta anak berhenti melakukan tic sama seperti meminta seseorang berhenti bersin.'),
  p('Menurut ' + ext(URL_NHS_TS, 'NHS') + ' (layanan kesehatan nasional Inggris), TS lebih sering dialami anak laki-laki daripada perempuan. NINDS menegaskan bahwa TS bukan kondisi degeneratif yang terus memburuk, dan orang dengan TS memiliki harapan hidup yang normal. Sebagian besar kasus juga tergolong ringan.'),

  '<h2 id="jenis-tic">Jenis tic: motorik, vokal, sederhana, dan kompleks</h2>',
  p('CDC membagi tic menjadi dua jenis utama. <strong>Tic motorik</strong> adalah gerakan tubuh, misalnya berkedip, mengangkat bahu, atau menyentakkan lengan. <strong>Tic vokal</strong> adalah suara yang dikeluarkan seseorang, misalnya bergumam, berdeham, atau meneriakkan kata atau frasa. NINDS menyebut tic motorik umumnya muncul lebih dulu sebelum tic vokal.'),
  p('Tic juga dibedakan menurut kerumitannya. CDC menjelaskan bahwa <strong>tic sederhana</strong> hanya melibatkan sedikit bagian tubuh, misalnya menyipitkan mata atau mengendus. <strong>Tic kompleks</strong> biasanya melibatkan beberapa bagian tubuh dan bisa memiliki pola, misalnya menggelengkan kepala sambil menyentakkan lengan lalu melompat. NINDS menyebut tic sederhana lebih sering ditemukan dan sering mendahului tic kompleks.'),
  diag(`${IMG}/tourette-syndrome-jenis-tic.webp`, 'Tabel visual empat jenis tic beserta penjelasan dan contohnya: motorik, vokal, sederhana, dan kompleks', 'Jenis tic dan contohnya menurut CDC dan NINDS. Satu anak bisa memiliki beberapa jenis tic sekaligus.'),
  p('Tic dipengaruhi suasana dan kondisi tubuh. NINDS menjelaskan tic bisa memburuk saat anak bersemangat atau cemas, dan membaik saat anak melakukan kegiatan yang tenang dan fokus. Hal fisik tertentu juga bisa memicu tic, misalnya kerah baju yang ketat dapat memicu tic di leher, dan mendengar orang lain mengendus atau berdeham dapat memicu suara serupa. NHS menyebut stres, kegembiraan, atau kelelahan sebagai pemicu yang umum.'),
  p('Satu hal yang sering salah dipahami adalah koprolalia, yaitu mengucapkan kata-kata kasar tanpa sengaja. CDC menegaskan bahwa walaupun media sering menggambarkan orang dengan TS seperti itu, gejala ini tidak diperlukan untuk diagnosis, dan sebagian besar orang dengan TS tidak mengalami tic berupa kata kasar atau tic lain yang tidak pantas secara sosial.'),

  '<h2 id="gejala">Kapan gejala muncul dan bagaimana perjalanannya</h2>',
  p('CDC dan NINDS menyebut gejala TS biasanya mulai saat anak berusia 5 sampai 10 tahun. Gejala pertama sering berupa tic motorik di area kepala dan leher, lalu menurut NINDS dapat meluas ke otot badan, lengan, dan kaki. NHS menyebut gejala biasanya mulai sekitar usia 6 tahun dan bisa makin terlihat sekitar usia 10 tahun.'),
  p('Tic bersifat naik turun. CDC menjelaskan bahwa jenis tic dan seberapa sering tic muncul banyak berubah dari waktu ke waktu. Gejala bisa muncul, menghilang, lalu muncul kembali, tetapi kondisinya tetap dianggap kronis. Karena itu orang tua tidak perlu panik bila tic tampak memburuk pada minggu tertentu, misalnya saat ujian atau setelah liburan yang melelahkan.'),
  p('Kabar baiknya, sebagian besar anak membaik seiring bertambah usia. NINDS menyebut sebagian besar orang dengan TS mengalami gejala terberat di awal masa remaja, lalu tic biasanya berkurang dan lebih terkendali pada akhir masa remaja sampai awal usia 20-an. CDC menyebut pada banyak kasus tic berkurang selama masa remaja dan awal dewasa, bahkan kadang hilang sama sekali. Namun banyak orang tetap mengalami tic sampai dewasa, dan pada sebagian kasus tic bisa memburuk saat dewasa.'),
  p('Tidak semua tic berujung pada diagnosis TS. CDC menjelaskan bahwa gejala tic bisa berkisar dari tic sederhana yang sementara dan hanya berlangsung beberapa minggu atau bulan, sampai banyak tic kompleks yang berlangsung lama. NHS juga mengingatkan bahwa banyak anak mengalami tic pada suatu waktu, dan hal itu tidak selalu berarti TS. Bergantung pada jenis tic dan lamanya, CDC menyebut seseorang bisa didiagnosis TS atau jenis gangguan tic lain. Karena itu, tic yang baru muncul beberapa minggu sebaiknya diamati dan dicatat dulu dengan tenang, sambil tetap berkonsultasi bila tic mengganggu atau membuat anak tertekan.'),
  p('NINDS juga mencatat bahwa tic tidak hilang saat tidur ringan tetapi sering jauh berkurang, dan hilang sepenuhnya saat tidur nyenyak. Informasi ini kadang membantu orang tua membedakan tic dari jenis gerakan lain ketika menjelaskan kepada dokter.'),

  '<h2 id="penyerta">Kondisi yang sering menyertai</h2>',
  p('Tic sering bukan satu-satunya tantangan. CDC menyebut sebagian besar anak yang didiagnosis TS juga memiliki minimal satu gangguan mental, perilaku, atau perkembangan lain, seperti ADHD, kecemasan, atau gangguan obsesif kompulsif (OCD). NINDS bahkan menyebut kondisi penyerta ini sering menimbulkan hambatan lebih besar daripada tic itu sendiri, dan dapat berlanjut sampai dewasa walaupun tic sudah berkurang.'),
  diag(`${IMG}/tourette-syndrome-penyerta.webp`, 'Diagram empat kelompok kondisi penyerta Tourette: perhatian, emosi, belajar, dan kehidupan sehari-hari', 'Kondisi yang sering menyertai Tourette syndrome menurut CDC dan NINDS. Setiap anak perlu dinilai sendiri.'),
  p('NINDS merinci kondisi penyerta yang umum: ADHD dengan masalah konsentrasi, hiperaktivitas, dan impulsivitas; OCD atau perilaku kompulsif seperti mencuci tangan, memeriksa, dan membersihkan berulang kali; kecemasan; kesulitan belajar membaca, menulis, dan berhitung yang tidak berkaitan dengan kecerdasan; masalah perilaku seperti agresi dan sulit mengelola marah; gangguan tidur; kesulitan keterampilan sosial; serta masalah pemrosesan sensorik.'),
  p('CDC menekankan pentingnya mencari tahu apakah anak dengan TS memiliki kondisi lain lalu menanganinya dengan tepat. Penjelasan lebih lanjut tentang kondisi penyerta ada di artikel ' + a('adhd-adalah', 'ADHD adalah') + ', ' + a('gangguan-kecemasan-anak', 'gangguan kecemasan anak') + ', dan ' + a('gangguan-pemrosesan-sensorik', 'gangguan pemrosesan sensorik') + '. CDC juga menyebut menangani kondisi lain ini kadang ikut membantu mengurangi tic.'),

  '<h2 id="penyebab">Penyebab Tourette syndrome</h2>',
  p('Penyebab pasti TS belum diketahui. CDC menyebut penelitian menunjukkan TS merupakan kondisi genetik yang diwariskan, artinya dapat diturunkan dari orang tua ke anak melalui gen. NHS juga menyebut seseorang lebih mungkin mengalami TS bila ayah atau ibunya memilikinya.'),
  p('NINDS menjelaskan bahwa sebagian besar kasus TS melibatkan interaksi berbagai variasi gen dan faktor lingkungan. Penelitian mengarah pada kelainan pada zat kimia penghantar sinyal di otak (neurotransmiter) seperti dopamin, serotonin, dan norepinefrin. Sejumlah kecil orang dengan TS memiliki perubahan pada gen <em>SLITRK1</em>, yang memengaruhi cara sel saraf tumbuh dan terhubung, dan para ilmuwan terus mencari gen lain yang terlibat.'),
  p('Faktor keturunan tidak selalu muncul dalam bentuk yang sama. NINDS menyebut kecenderungan genetik bisa muncul sebagai gangguan tic yang lebih ringan atau sebagai perilaku obsesif kompulsif, dan anak yang mewarisi kelainan gen bisa saja tidak pernah mengalami gejala TS. Menurut NINDS, laki-laki yang berisiko lebih mungkin mengalami tic, sedangkan perempuan yang berisiko lebih mungkin mengalami gejala obsesif kompulsif.'),
  p('Hal yang perlu ditegaskan kepada keluarga: tic bukan akibat pola asuh yang salah dan bukan karena anak kurang disiplin. Rasa bersalah orang tua atau teguran keras kepada anak tidak menyelesaikan apa pun, justru bisa menambah stres yang memperburuk tic.'),

  '<h2 id="diagnosis">Cara diagnosis Tourette syndrome</h2>',
  p('CDC menegaskan tidak ada satu tes tunggal, seperti tes darah, untuk mendiagnosis TS. Tenaga kesehatan menilai gejala yang dialami. Menurut CDC, TS dapat didiagnosis bila seseorang memiliki tic motorik dan tic vokal, dan gejala tic sudah berlangsung minimal 1 tahun. NINDS menambahkan bahwa tic tersebut muncul beberapa kali sehari, setiap hari atau hilang timbul, selama minimal 1 tahun.'),
  p('NHS menyebut dokter umum dapat mencurigai TS bila tic mulai sebelum usia 18 tahun, sudah berlangsung 1 tahun atau lebih, dan melibatkan suara serta gerakan. Dokter juga akan bertanya apakah ada anggota keluarga yang didiagnosis TS dan apakah anak memiliki kondisi lain seperti OCD atau ADHD. Setelah itu anak dapat dirujuk ke dokter saraf atau dokter anak.'),
  p('Pemeriksaan penunjang tidak diperlukan untuk diagnosis, tetapi kadang dipakai untuk menyingkirkan kondisi lain. NINDS dan NHS menyebut contoh pemeriksaan seperti EEG, MRI, atau tes darah. NINDS juga mencatat diagnosis bisa terlambat, karena keluarga dan dokter yang belum mengenal TS bisa mengira tic ringan tidak penting, bagian dari fase perkembangan, atau akibat kondisi lain. Contohnya, kedipan mata dikira masalah penglihatan, atau mengendus dikira alergi.'),
  p('Sebelum ke dokter, catat kapan tic pertama kali muncul, jenis tic, seberapa sering, dan situasi yang memicunya. CDC menyebut informasi tentang kapan tic mulai dan berapa lama gejalanya berlangsung membantu tenaga kesehatan menegakkan diagnosis yang akurat. Video singkat tic di rumah juga sangat membantu.'),

  '<h2 id="penanganan">Penanganan: terapi perilaku dan obat</h2>',
  p('Belum ada obat yang menyembuhkan TS, tetapi penanganan dapat membantu mengendalikan tic. ' + ext(URL_CDC_TS_TX, 'CDC') + ' menyebut banyak orang dengan TS memiliki tic yang tidak mengganggu kehidupan sehari-hari sehingga tidak memerlukan penanganan. Obat dan terapi perilaku tersedia bila tic menyebabkan rasa sakit atau cedera, mengganggu sekolah, pekerjaan, atau kehidupan sosial, atau menimbulkan stres.'),
  diag(`${IMG}/tourette-syndrome-langkah.webp`, 'Diagram alur enam langkah bila anak mengalami tic: amati dan catat, periksa ke dokter, cek kondisi penyerta, putuskan perlu terapi, terapi perilaku, dan kerja sama sekolah', 'Langkah umum bila anak mengalami tic, disusun dari CDC, NHS, dan NINDS. Keputusan terapi diambil bersama dokter.'),
  p('<strong>Terapi perilaku.</strong> CDC menjelaskan bahwa terapi perilaku mengajarkan cara mengelola tic. Terapi ini bukan penyembuh, tetapi dapat mengurangi jumlah, keparahan, dan dampak tic. Salah satu intervensi yang paling banyak diteliti adalah <em>habit reversal</em>, yang terdiri dari latihan kesadaran (menyebutkan setiap tic) dan latihan respons tandingan, yaitu melakukan gerakan baru yang tidak bisa dilakukan bersamaan dengan tic. CBIT (Comprehensive Behavioral Intervention for Tics) memadukan habit reversal dengan edukasi tentang tic dan teknik relaksasi. CDC menyebut CBIT terbukti mengurangi gejala tic pada anak dan orang dewasa.'),
  p('CDC juga mengingatkan bahwa keberhasilan terapi perilaku tidak berarti tic hanya masalah psikologis atau bahwa setiap orang dengan tic seharusnya bisa mengendalikannya. Selain itu, pelatihan orang tua terbukti membantu anak dengan TS yang juga memiliki perilaku sulit. Pembahasan terapi perilaku pada anak ada di artikel ' + a('terapi-perilaku-kognitif-anak', 'terapi perilaku kognitif anak') + '.'),
  p('<strong>Obat.</strong> NHS menyebut obat biasanya ditawarkan bila terapi perilaku belum membantu, dan jenisnya bergantung pada ada tidaknya ADHD atau OCD. CDC menyebut obat tidak menghilangkan tic sepenuhnya dan dapat menimbulkan efek samping seperti kenaikan berat badan, otot kaku, lelah, gelisah, dan menarik diri dari pergaulan. Dokter biasanya memulai dari dosis kecil lalu menaikkannya perlahan bila perlu. Keputusan pemberian obat sepenuhnya ada di tangan dokter.'),
  table('Pilihan penanganan Tourette syndrome', ['Pilihan', 'Kapan dipertimbangkan', 'Catatan dari sumber'], [
    ['Tanpa terapi khusus, cukup dipantau', 'Tic ringan dan tidak mengganggu', 'CDC: banyak orang dengan TS tidak memerlukan penanganan'],
    ['Terapi perilaku (habit reversal, CBIT)', 'Tic mengganggu sekolah, sosial, atau menimbulkan stres', 'CDC: CBIT terbukti mengurangi gejala tic'],
    ['Obat', 'Bila terapi perilaku belum membantu', 'NHS dan CDC: ada efek samping, tidak menghilangkan tic sepenuhnya'],
    ['Penanganan kondisi penyerta', 'Bila ada ADHD, kecemasan, atau OCD', 'CDC: kadang ikut membantu mengurangi tic'],
  ]),

  '<h2 id="sekolah">Dukungan di rumah dan sekolah</h2>',
  p('NHS menyarankan beberapa langkah di rumah: rutinitas harian yang konsisten dengan banyak aktivitas fisik, rutinitas tidur yang tenang dan teratur tanpa ponsel atau perangkat elektronik menjelang tidur, menghindari situasi yang menimbulkan stres sebisa mungkin karena stres dapat memperburuk tic, dan memberi tahu sekolah bila anak didiagnosis TS. NHS juga mencatat bahwa bukti manfaat ramuan herbal dan suplemen untuk gejala TS masih sangat sedikit.'),
  fig(`${IMG}/tourette-syndrome-foto1.webp`, 1200, 675, 'Beberapa anak bermain sepak bola dengan bola bergaris merah putih di lapangan olahraga taman kota yang dikelilingi pepohonan', 'Anak-anak bermain sepak bola di lapangan Taman Gajah Mada. NHS menyarankan rutinitas harian dengan banyak aktivitas fisik bagi anak dengan Tourette. Foto ini suasana bermain umum, bukan gambaran anak dengan Tourette.', CM(T_FOTO1, 'Najla Khairani Siregar', 'CC BY 4.0')),
  p('Sekolah sering menjadi tempat yang paling menantang. CDC menjelaskan bahwa tic tertentu dapat menyulitkan anak membaca atau menulis, anak bisa terganggu konsentrasinya oleh tic atau oleh usaha menahan tic, dan karena banyak orang belum memahami TS, anak kadang diejek, dirundung, atau dikucilkan. Namun dengan perencanaan, anak dengan TS bisa memiliki pengalaman sekolah yang positif. CDC juga menyebut anak dengan TS umumnya memiliki rentang kecerdasan yang sama dengan anak lain.'),
  ul([
    '<strong>Penyesuaian tempat duduk.</strong> CDC memberi contoh memindahkan tempat duduk agar tic tidak terlalu terlihat di pelajaran tertentu.',
    '<strong>Tambahan waktu ujian.</strong> CDC menyebut tambahan waktu tes sebagai salah satu bentuk bantuan. NINDS juga menyebut ujian di luar kelas reguler dan ruang belajar tersendiri.',
    '<strong>Bantuan menulis.</strong> CDC menyebut bantuan komputer bagi anak yang kesulitan menulis.',
    '<strong>Rencana belajar individual.</strong> CDC menyebut rencana pendidikan individual bagi anak yang membutuhkan layanan khusus. Di Indonesia, contohnya program pembelajaran individual yang dibahas di artikel ' + a('program-pembelajaran-individual', 'program pembelajaran individual') + '.',
    '<strong>Edukasi teman dan guru.</strong> CDC menegaskan orang dengan TS tidak bisa menahan tic dan tidak sengaja mengganggu. Penjelasan sederhana kepada teman sekelas membantu mencegah ejekan.',
  ]),
  p('Di rumah, cara keluarga menanggapi tic sangat berpengaruh. Karena CDC menegaskan tic bukan perilaku yang disengaja, menegur, menghukum, atau terus mengingatkan anak untuk berhenti tidak membantu dan bisa menambah stres. Lebih baik bersikap wajar, tetap melanjutkan percakapan, dan memberi anak kesempatan menceritakan apa yang ia rasakan. Ajak saudara kandung memahami bahwa tic bukan bahan candaan. CDC menyebut pelatihan orang tua membantu orang tua memahami perilaku anak dan belajar memakai penguatan positif serta disiplin yang efektif untuk anaknya.'),
  p('Perundungan perlu dicegah sejak awal, karena stres akibat diejek justru dapat memperburuk tic. Langkah pencegahannya dibahas di artikel ' + a('anak-abk-dan-bullying-cara-mencegah', 'anak ABK dan bullying') + '. Guru yang ingin memperdalam pengelolaan kelas yang beragam dapat membaca artikel ' + a('classroom-management-kelas-inklusi', 'classroom management kelas inklusi') + '. Orang tua juga perlu menjaga kesehatan mentalnya sendiri, seperti dibahas di artikel ' + a('mengelola-stres-orang-tua-anak-abk', 'mengelola stres orang tua anak ABK') + '.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(tFaq),
];

articles.push({
  slug: 'tourette-syndrome-pada-anak',
  titleTag: 'Tourette Syndrome pada Anak: Ciri Tic dan Terapi | YUKA',
  metaDesc: 'Tourette syndrome pada anak: pengertian, jenis tic motorik dan vokal, usia munculnya gejala, kondisi penyerta seperti ADHD dan OCD, penyebab, diagnosis, terapi perilaku CBIT, obat, dan dukungan di sekolah, berdasarkan CDC, NINDS, dan NHS.',
  keywords: 'tourette syndrome pada anak, sindrom tourette, tic pada anak, gangguan tic, tourette adalah',
  ogTitle: 'Tourette Syndrome pada Anak: Ciri Tic, Penyebab, dan Terapi',
  ogDesc: 'Panduan untuk orang tua dan guru: mengenali tic, memahami Tourette, pilihan terapi, dan cara mendukung anak di sekolah.',
  h1: 'Tourette Syndrome pada Anak: Ciri Tic, Penyebab, Diagnosis, dan Terapinya',
  crumb: 'Tourette Syndrome pada Anak',
  category: 'Kesehatan',
  datePublished: '2026-12-20T08:00:00+07:00', dateModified: '2026-12-20T08:00:00+07:00',
  dateDisplay: '20 Desember 2026', readTime: '15 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: 'Dokumentasi/artikel/tourette-syndrome-pada-anak-foto-yuka-1206.webp', w: 1200, h: 800,
    alt: 'Beberapa siswa laki-laki duduk di lantai ruang kelas dengan meja lipat kecil di depan papan tulis, sebagian menoleh dan tersenyum',
    caption: 'Suasana kegiatan belajar bersama di YUKA. Foto ini dokumentasi kegiatan, bukan gambaran anak dengan Tourette syndrome.',
    credit: DOK,
  },
  bodyHtml: tBody.join('\n'), faq: tFaq,
  related: [
    { href: '/artikel/adhd-adalah', title: 'ADHD Adalah', desc: 'Kondisi yang sering menyertai Tourette.' },
    { href: '/artikel/gangguan-kecemasan-anak', title: 'Gangguan Kecemasan Anak', desc: 'Tanda dan cara membantu anak.' },
    { href: '/artikel/terapi-perilaku-kognitif-anak', title: 'Terapi Perilaku Kognitif Anak', desc: 'Prinsip terapi perilaku.' },
  ],
  tags: ['Tourette', 'GangguanTic', 'ADHD'],
  sources: [
    { url: URL_CDC_TS, label: 'CDC: About Tourette Syndrome (tic, usia awal, diagnosis, kondisi penyerta, penyebab)' },
    { url: URL_CDC_TS_TX, label: 'CDC: Treatment of Tourette Syndrome (terapi perilaku, CBIT, obat, dukungan sekolah)' },
    { url: URL_NINDS_TS, label: 'NINDS: Tourette Syndrome (jenis tic, perjalanan, kondisi penyerta, genetik, diagnosis, obat)' },
    { url: URL_NHS_TS, label: 'NHS: Tourette syndrome (gejala, diagnosis, penanganan, langkah di rumah)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter.',
});

// ---------------------------------------------------------------------------
// Artikel 4: auditory processing disorder anak (21 Des 2026)
// Keyword: "auditory processing disorder anak" (tab Riset Keyword Batch 5, baris 40)
// Foto isi: frame video Dokumentasi YUKA (21 Jan 2026, IMG_8416.MOV), belum pernah dipakai artikel lain.
// ---------------------------------------------------------------------------
const URL_NHS_APD = 'https://www.nhs.uk/conditions/auditory-processing-disorder/';
const URL_ASHA_APD = 'https://www.asha.org/public/hearing/understanding-auditory-processing-disorders-in-children/';
const URL_KH_APD = 'https://kidshealth.org/en/parents/central-auditory.html';
const P_HERO = 'https://commons.wikimedia.org/wiki/File:Audiologists_bridge_hearing_services_gap_during_LAMAT25_(8942593).jpg';

const pSections = [
  ['pengertian', 'Apa itu auditory processing disorder'],
  ['bukan-tuli', 'APD bukan gangguan pendengaran biasa'],
  ['tanda', 'Tanda APD pada anak di rumah dan sekolah'],
  ['mirip', 'APD, ADHD, autisme, dan gangguan bahasa'],
  ['penyebab', 'Penyebab dan faktor risiko'],
  ['diagnosis', 'Pemeriksaan dan diagnosis APD'],
  ['penanganan', 'Penanganan APD'],
  ['strategi', 'Strategi praktis di rumah dan kelas'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const pFaq = [
  { q: 'Apa itu auditory processing disorder pada anak?', a: 'Auditory processing disorder (APD) adalah kondisi ketika seseorang kesulitan memahami bunyi, termasuk kata-kata yang diucapkan. KidsHealth (Nemours) menjelaskan bahwa pada anak dengan APD, telinga dan otak tidak berkoordinasi sepenuhnya, sehingga ada yang mengganggu cara otak mengenali dan menafsirkan bunyi, terutama ucapan. Nama lainnya central auditory processing disorder (CAPD).' },
  { q: 'Apakah anak dengan APD berarti tuli?', a: 'Tidak. NHS menegaskan APD bukan masalah pendengaran, dan orang dengan APD biasanya memiliki pendengaran normal. KidsHealth menjelaskan anak dengan APD biasanya bisa mendengar bunyi yang diberikan satu per satu di ruangan yang sangat sunyi, tetapi sulit mengenali perbedaan kecil antarbunyi dalam kata, terutama di tempat bising.' },
  { q: 'Apa tanda APD pada anak?', a: 'Menurut ASHA, anak dengan APD bisa kesulitan memahami ucapan di tempat bising, mengikuti instruksi, dan membedakan bunyi ucapan yang mirip. Anak sering meminta orang mengulang perkataannya, seolah-olah mengalami gangguan pendengaran. Di sekolah, anak bisa kesulitan mengeja, membaca, dan memahami penjelasan lisan di kelas.' },
  { q: 'Berapa banyak anak yang mengalami APD?', a: 'KidsHealth (Nemours) menyebut APD dialami sekitar 3 sampai 5 persen anak usia sekolah. Angka ini menunjukkan APD bukan kondisi yang sangat jarang, tetapi sering tidak dikenali karena gejalanya mirip kondisi lain seperti ADHD, keterlambatan bicara dan bahasa, atau kesulitan belajar.' },
  { q: 'Siapa yang bisa mendiagnosis APD?', a: 'ASHA dan KidsHealth menegaskan bahwa diagnosis APD hanya bisa ditegakkan oleh audiolog, yaitu tenaga ahli pendengaran. Guru, psikolog, dan terapis wicara memberi informasi penting tentang kesulitan anak, tetapi pemeriksaan APD sendiri dilakukan audiolog lewat serangkaian tes mendengar di ruangan kedap suara.' },
  { q: 'Mulai usia berapa anak bisa diperiksa APD?', a: 'NHS menyebut tes APD biasanya tidak dilakukan pada anak di bawah 7 tahun. ASHA menjelaskan sebagian besar tes APD mensyaratkan anak berusia minimal 7 atau 8 tahun, karena fungsi otak anak yang lebih muda masih sangat bervariasi sehingga hasil tes sulit ditafsirkan. Bila ada kekhawatiran lebih awal, pemeriksaan pendengaran dan bahasa tetap bisa dilakukan.' },
  { q: 'Apakah APD bisa sembuh?', a: 'NHS dan KidsHealth menyebut belum ada obat yang menyembuhkan APD, tetapi ada banyak hal yang membantu. ASHA menjelaskan sebagian anak mengalami perbaikan penuh atau seolah tumbuh melewati kesulitannya, sementara sebagian lain tetap memiliki sisa kesulitan. KidsHealth menyebut sistem pendengaran baru berkembang penuh sekitar usia 14 tahun, sehingga banyak anak mendengar lebih baik seiring waktu.' },
  { q: 'Bagaimana guru bisa membantu siswa dengan APD?', a: 'KidsHealth menyarankan guru berbicara sedikit lebih lambat dan jelas, mendudukkan anak di tempat ia bisa melihat dan mendengar guru dengan baik, serta mengurangi kebisingan dan gangguan di kelas. NHS menyebut alat bantu berupa earpiece nirkabel yang terhubung ke mikrofon kecil yang dipakai guru. Instruksi singkat, kata kunci, dan catatan tertulis juga membantu.' },
];

addDiagram(`${IMG}/auditory-processing-disorder-tanda.webp`, svg.cards('Tanda APD yang sering terlihat', 'Rangkuman dari ASHA, NHS, dan KidsHealth', [
  { h: 'Di tempat bising', items: ['Sulit menangkap ucapan', 'Cepat kewalahan', 'Lebih baik di ruang sunyi'] },
  { h: 'Saat diberi instruksi', items: ['Sering minta diulang', 'Sulit ikut instruksi lisan', 'Bingung instruksi panjang'] },
  { h: 'Bunyi ucapan', items: ['Sulit bedakan bunyi mirip', 'Sulit dengan orang bicara cepat', 'Sulit dengan logat kuat'] },
  { h: 'Di sekolah', items: ['Sulit mengeja dan membaca', 'Sulit paham penjelasan lisan', 'Lebih baik setelah tahu tugasnya'] },
]));
addDiagram(`${IMG}/auditory-processing-disorder-area.webp`, svg.grid('Area kesulitan yang diperiksa audiolog', 'Disusun dari penjelasan KidsHealth (Nemours)', ['Area', 'Yang terjadi', 'Contoh situasi'], [
  ['Auditory figure-ground', 'Sulit memahami ucapan di tengah kebisingan', 'Kelas ramai atau terbuka'],
  ['Auditory closure', 'Sulit mengisi bagian ucapan yang hilang', 'Guru bicara cepat atau suara teredam'],
  ['Dichotic listening', 'Sulit memahami dua ucapan bersamaan', 'Guru dan teman bicara dari dua sisi'],
  ['Temporal processing', 'Sulit membedakan bunyi dan intonasi', 'Mat dan pat, tanya atau perintah'],
  ['Binaural interaction', 'Sulit menentukan arah bunyi', 'Mencari sumber suara di ruangan'],
], [300, 430, 378]));
addDiagram(`${IMG}/auditory-processing-disorder-penanganan.webp`, svg.flow('Tiga jalur penanganan APD', 'Disusun dari ASHA, NHS, dan KidsHealth', [
  { h: 'Diagnosis audiolog', d: 'Tes mendengar di ruang kedap suara untuk menentukan jenis kesulitan.' },
  { h: 'Ubah lingkungan', d: 'Kurangi bising, tempat duduk dekat guru, mikrofon jarak jauh.' },
  { h: 'Strategi kompensasi', d: 'Melatih bahasa, memori, perhatian, dan cara mendengar aktif.' },
  { h: 'Latihan langsung', d: 'Auditory training dengan terapis, di klinik, sekolah, atau rumah.' },
  { h: 'Bantuan lain', d: 'Terapi wicara atau okupasi untuk kebutuhan di luar mendengar.' },
  { h: 'Evaluasi berkala', d: 'Pantau kemajuan dan sesuaikan program anak.' },
]));

const pBody = [
  p('<strong>Auditory processing disorder anak</strong> (APD) adalah kondisi ketika anak kesulitan memahami bunyi di sekitarnya, termasuk kata-kata yang diucapkan, walaupun pendengarannya normal. ' + ext(URL_NHS_APD, 'NHS') + ' (layanan kesehatan nasional Inggris) menegaskan bahwa APD bukan masalah pendengaran. Masalahnya terletak pada cara otak mengolah bunyi yang sudah diterima telinga.'),
  p('Anak dengan APD sering dicap tidak memperhatikan, malas, atau tidak patuh karena sering bertanya ulang dan tidak mengikuti instruksi. Padahal ia sudah berusaha. Artikel ini membahas pengertian APD, perbedaannya dengan gangguan pendengaran, tanda di rumah dan sekolah, kemiripannya dengan ADHD dan gangguan bahasa, penyebab, cara diagnosis, pilihan penanganan, serta strategi praktis bagi orang tua dan guru. Sumber utamanya NHS, ASHA, dan KidsHealth (Nemours).'),
  toc(pSections),

  '<h2 id="pengertian">Apa itu auditory processing disorder</h2>',
  p(ext(URL_KH_APD, 'KidsHealth') + ' (situs informasi kesehatan anak dari Nemours Children\'s Health, ditinjau oleh audiolog) menjelaskan bahwa anak dengan APD, yang juga disebut central auditory processing disorder (CAPD), tidak memahami apa yang mereka dengar dengan cara yang sama seperti anak lain. Penyebabnya, telinga dan otak tidak berkoordinasi sepenuhnya, sehingga ada yang mengganggu cara otak mengenali dan menafsirkan bunyi, terutama ucapan.'),
  p('KidsHealth menyebut APD dialami sekitar 3 sampai 5 persen anak usia sekolah. Artinya, di kelas berisi 30 siswa, mungkin ada satu anak yang mengalaminya. Gejalanya bisa ringan sampai berat dan muncul dalam berbagai bentuk. NHS menyebut APD sering bermula sejak masa kanak-kanak, walaupun sebagian orang baru mengalaminya di usia lebih tua.'),
  p(ext(URL_ASHA_APD, 'ASHA') + ' (American Speech-Language-Hearing Association, asosiasi profesi audiolog dan terapis wicara di Amerika Serikat) mencatat bahwa kesadaran tentang APD meningkat pesat, tetapi bersamaan dengan itu muncul banyak salah paham. Istilah APD sering dipakai secara longgar untuk berbagai kesulitan, padahal tidak semua masalah belajar, bahasa, dan komunikasi disebabkan APD. Karena itu, ASHA menekankan bahwa berapa pun banyaknya gejala yang tampak, hanya diagnosis yang cermat yang bisa memastikan anak benar-benar mengalami APD.'),

  '<h2 id="bukan-tuli">APD bukan gangguan pendengaran biasa</h2>',
  p('Orang tua sering kaget ketika hasil tes pendengaran anak normal, padahal anak sering tampak tidak mendengar. NHS menjelaskan bahwa orang dengan APD biasanya memiliki pendengaran normal. KidsHealth merinci bahwa anak dengan APD biasanya mampu mendengar bunyi yang diberikan satu per satu di lingkungan yang sangat sunyi, seperti ruangan kedap suara. Masalahnya, mereka sulit mengenali perbedaan kecil antarbunyi dalam kata, walaupun bunyinya cukup keras untuk didengar.'),
  p('Kesulitan ini biasanya muncul dalam situasi mendengar yang tidak ideal. Menurut KidsHealth, contohnya saat ada kebisingan latar atau di ruangan yang bergema seperti aula. Anak dengan APD bisa kesulitan memahami apa yang dikatakan kepadanya di tempat ramai seperti kelas, lapangan bermain, acara olahraga, kantin sekolah, atau pesta. Sayangnya, tempat-tempat inilah yang menjadi bagian besar hari anak.'),
  p('Perbedaan ini penting untuk penanganan. Anak dengan gangguan pendengaran karena masalah telinga mungkin membutuhkan alat bantu dengar yang memperkeras bunyi, sedangkan pada APD, KidsHealth menyebut memperkeras suara tidak selalu membantu. Yang lebih membantu adalah membuat ucapan lebih jelas dan mengurangi gangguan di sekitarnya. Penjelasan tentang jenis gangguan pendengaran karena masalah telinga ada di artikel ' + a('gangguan-pendengaran-konduktif-vs-sensorineural', 'gangguan pendengaran konduktif dan sensorineural') + ' dan ' + a('tuna-rungu-adalah', 'tuna rungu adalah') + '.'),
  p('Karena itu, langkah pertama bila anak tampak sulit mendengar tetap pemeriksaan pendengaran biasa. NHS menyarankan menemui dokter bila anak sulit mendengar atau memahami ucapan, lalu dokter dapat merujuk ke spesialis pendengaran. Bila pendengarannya normal tetapi kesulitan tetap ada, barulah APD dipertimbangkan. Urutan ini memastikan masalah telinga yang perlu ditangani lebih dulu, misalnya infeksi telinga yang berulang, tidak terlewat sebelum anak menjalani tes APD.'),

  '<h2 id="tanda">Tanda APD pada anak di rumah dan sekolah</h2>',
  p('ASHA menjelaskan bahwa anak dengan APD dapat menunjukkan berbagai keluhan mendengar. Mereka bisa kesulitan memahami ucapan di lingkungan bising, mengikuti instruksi, dan membedakan bunyi ucapan yang mirip. Kadang mereka berperilaku seolah-olah mengalami gangguan pendengaran, sering meminta orang mengulang atau memperjelas perkataannya. NHS menambahkan bahwa anak dengan APD bisa sulit memahami orang yang berbicara di tempat bising, orang dengan logat yang kuat, atau orang yang berbicara cepat.'),
  diag(`${IMG}/auditory-processing-disorder-tanda.webp`, 'Diagram empat kelompok tanda APD: di tempat bising, saat diberi instruksi, bunyi ucapan, dan di sekolah', 'Tanda APD yang sering terlihat menurut ASHA, NHS, dan KidsHealth. Tanda ini juga bisa muncul pada kondisi lain, jadi bukan alat diagnosis.'),
  p('Di sekolah, ASHA menyebut anak dengan APD dapat kesulitan mengeja, membaca, dan memahami informasi yang disampaikan secara lisan di kelas. Menariknya, prestasi mereka di pelajaran yang tidak terlalu bergantung pada mendengar sering jauh lebih baik, dan mereka biasanya mampu menyelesaikan tugas secara mandiri begitu tahu apa yang diharapkan. Pola ini sering menjadi petunjuk bagi guru yang jeli.'),
  p('KidsHealth memberi tiga pertanyaan sederhana untuk orang tua: Apakah lingkungan bising membuat anak kewalahan saat ia berusaha mendengar? Apakah perilaku dan kemampuan mendengarnya membaik di tempat yang lebih tenang? Apakah anak kesulitan mengikuti instruksi lisan, baik yang sederhana maupun yang rumit? Bila jawabannya sering ya, catat contoh-contohnya untuk dibawa saat konsultasi.'),
  p('Perlu diingat, tanda-tanda ini tidak cukup untuk menyimpulkan APD. Kesulitan mengikuti instruksi juga bisa disebabkan keterlambatan bahasa, masalah perhatian, atau kecemasan. Bagian berikutnya membahas mengapa APD sering tertukar dengan kondisi lain.'),

  '<h2 id="mirip">APD, ADHD, autisme, dan gangguan bahasa</h2>',
  p('KidsHealth menyebut APD sering disalahpahami karena banyak gejalanya mirip dengan gangguan lain. Gejala APD juga bisa tertutup oleh masalah lain seperti keterlambatan bicara dan bahasa, kesulitan belajar, ADHD, dan depresi. NHS mencatat bahwa APD sering ditemukan pada orang dengan kesulitan perhatian, bahasa, dan belajar, seperti disleksia dan ADHD.'),
  p('ASHA memberi penjelasan yang lebih tegas. APD adalah gangguan pendengaran sentral yang bukan akibat gangguan yang lebih luas seperti autisme, disabilitas intelektual, atau gangguan perhatian. Contohnya, anak dengan ADHD bisa menjadi pendengar yang buruk dan sulit memahami atau mengingat informasi lisan, tetapi pengolahan bunyi di otaknya utuh; perhatiannya yang terganggu. Anak autis juga bisa sangat kesulitan memahami bahasa lisan, tetapi penyebabnya kondisi autisme itu sendiri, bukan gangguan khusus pada pengolahan bunyi.'),
  p('Pada anak-anak seperti ini, ASHA menyebut tidak tepat memberi label APD walaupun perilakunya tampak mirip. Namun ASHA juga mencatat bahwa APD bisa terjadi bersamaan dengan ADHD atau gangguan lain, dan hanya pemeriksaan yang cermat yang dapat memisahkan pengaruh masing-masing. KidsHealth menambahkan bahwa masalah memori pendengaran, masalah perhatian pendengaran, dan kepekaan terhadap suara bukan gejala APD, walaupun juga bisa membuat anak sulit memakai informasi bunyi dengan benar.'),
  p('Karena tumpang tindih ini, pemeriksaan sebaiknya melibatkan beberapa tenaga ahli. Penjelasan tentang kondisi yang sering tertukar dengan APD ada di artikel ' + a('adhd-adalah', 'ADHD adalah') + ', ' + a('gangguan-bahasa-reseptif-dan-ekspresif', 'gangguan bahasa reseptif dan ekspresif') + ', dan ' + a('disleksia-adalah', 'disleksia adalah') + '.'),

  '<h2 id="penyebab">Penyebab dan faktor risiko</h2>',
  p('NHS menyebut penyebab APD tidak selalu jelas. KidsHealth juga menyebut penyebab APD pada seorang anak sering tidak diketahui, dan kadang ada lebih dari satu penyebab. Menurut KidsHealth, bukti yang ada menunjukkan anak dengan riwayat cedera kepala, keracunan timbal, gangguan kejang, atau infeksi telinga kronis memiliki risiko lebih tinggi.'),
  p('Infeksi telinga yang berulang patut mendapat perhatian khusus, karena sering dianggap sepele. Infeksi telinga tengah yang berulang dapat membuat anak tidak mendengar dengan jelas selama berminggu-minggu pada usia ketika ia sedang belajar bahasa. Pengobatan infeksi telinga yang tuntas dan pemeriksaan pendengaran setelahnya adalah langkah sederhana yang bisa dilakukan orang tua. Bahaya timbal pada anak juga dibahas di artikel ' + a('gangguan-pica-pada-anak', 'gangguan pica pada anak') + '.'),
  p('Perkembangan otak juga berperan. KidsHealth menjelaskan bahwa sistem pendengaran baru berkembang penuh sekitar usia 14 tahun. Itulah sebabnya banyak anak yang didiagnosis APD dapat mengembangkan kemampuan mendengar yang lebih baik seiring sistem pendengarannya matang. Hal ini menjadi kabar baik sekaligus alasan untuk memulai dukungan sedini mungkin, karena KidsHealth menyebut strategi yang dimulai pada usia lebih muda dapat membantu perkembangan jalur pendengaran.'),

  '<h2 id="diagnosis">Pemeriksaan dan diagnosis APD</h2>',
  p('ASHA dan KidsHealth menegaskan bahwa diagnosis APD hanya bisa ditegakkan oleh audiolog. Menurut ASHA, audiolog memberikan serangkaian tes di ruangan kedap suara. Anak diminta memperhatikan berbagai sinyal bunyi lalu meresponsnya dengan mengulang, menekan tombol, atau cara lain. Tes yang mengukur respons fisiologis sistem pendengaran terhadap bunyi juga dapat dilakukan.'),
  p('NHS merinci contoh tes yang mungkin dijalani anak: mendengarkan ucapan dengan kebisingan di latar belakang, melengkapi bagian kata yang hilang, memakai elektroda di kepala untuk mengukur reaksi otak terhadap bunyi, serta tes memori, pemecahan masalah, dan konsentrasi. Usia juga menentukan. NHS menyebut tes APD biasanya tidak dilakukan pada anak di bawah 7 tahun, dan ASHA menjelaskan sebagian besar tes mensyaratkan anak berusia minimal 7 atau 8 tahun karena fungsi otak anak yang lebih muda masih sangat bervariasi.'),
  diag(`${IMG}/auditory-processing-disorder-area.webp`, 'Tabel visual lima area kesulitan yang diperiksa audiolog pada APD: auditory figure-ground, auditory closure, dichotic listening, temporal processing, dan binaural interaction', 'Lima area kesulitan yang sering dicari audiolog pada anak dengan APD, disusun dari KidsHealth (Nemours).'),
  p('Setelah diagnosis, audiolog menentukan jenis kesulitannya. KidsHealth menyebut lima area utama: <em>auditory figure-ground</em> (sulit memahami ucapan di tengah kebisingan), <em>auditory closure</em> (sulit mengisi bagian ucapan yang hilang), <em>dichotic listening</em> (sulit memahami dua ucapan bersamaan), <em>temporal processing</em> (sulit membedakan bunyi seperti mat dan pat serta intonasi), dan <em>binaural interaction</em> (sulit menentukan arah bunyi). ASHA menekankan bahwa jenis kesulitan ini menentukan program penanganan yang tepat.'),
  p('ASHA juga menyebut pendekatan tim multidisiplin sangat penting: guru menjelaskan kesulitan akademik, psikolog menilai fungsi kognitif, dan terapis wicara memeriksa kemampuan bahasa lisan dan tulisan. Di Indonesia, layanan audiologi umumnya tersedia di rumah sakit dengan poli THT dan klinik pendengaran. Informasi layanan tumbuh kembang di sekitar Yogyakarta ada di artikel ' + a('klinik-tumbuh-kembang-anak-yogyakarta', 'klinik tumbuh kembang anak Yogyakarta') + '.'),

  '<h2 id="penanganan">Penanganan APD</h2>',
  p('Belum ada obat yang menyembuhkan APD. NHS dan KidsHealth sama-sama menyebut ada banyak hal yang dapat membantu. ASHA mengingatkan bahwa tidak ada satu metode ajaib yang cocok untuk semua anak, walaupun banyak klaim "penyembuhan ajaib" beredar di internet. Penanganan harus sangat individual dan disesuaikan dengan jenis kesulitan masing-masing anak.'),
  diag(`${IMG}/auditory-processing-disorder-penanganan.webp`, 'Diagram alur penanganan APD: diagnosis audiolog, ubah lingkungan, strategi kompensasi, latihan langsung, bantuan lain, dan evaluasi berkala', 'Jalur penanganan APD yang disusun dari ASHA, NHS, dan KidsHealth. Program tiap anak ditentukan bersama audiolog.'),
  p('ASHA menyebut penanganan APD umumnya berfokus pada tiga area. Pertama, <strong>mengubah lingkungan belajar dan komunikasi</strong> agar anak lebih mudah menangkap informasi lisan, termasuk memakai alat elektronik bantu dengar dan cara guru menyampaikan materi. Kedua, <strong>strategi kompensasi</strong>, yaitu memperkuat kemampuan bahasa, pemecahan masalah, memori, dan perhatian untuk membantu mengatasi kesulitan mendengar, sekaligus mengajarkan anak menjadi pendengar yang aktif. Ketiga, <strong>latihan langsung</strong> untuk memperbaiki kesulitan pendengarannya, bisa dengan bantuan komputer atau latihan satu lawan satu dengan terapis.'),
  p('NHS menyebut latihan untuk memperbaiki kemampuan mendengar dan konsentrasi ini disebut <em>auditory training</em>, yang dapat dilakukan bersama spesialis pendengaran atau secara mandiri. Untuk mengurangi kebisingan, NHS menyebut anak sekolah dengan APD dapat disarankan memakai earpiece nirkabel yang terhubung ke mikrofon kecil yang dipakai guru. KidsHealth menyebut alat ini sistem mikrofon jarak jauh, dulu dikenal sebagai sistem FM, yang menonjolkan suara pembicara di atas kebisingan latar. Pembahasan alat bantu dengar di sekolah ada di artikel ' + a('alat-bantu-dengar-untuk-anak-sekolah', 'alat bantu dengar untuk anak sekolah') + '.'),
  p('Bentuk latihan langsung bermacam-macam. KidsHealth menyebut sejumlah program berbantuan komputer dirancang untuk anak dengan APD, terutama untuk membantu otak mengolah bunyi di lingkungan bising, dan terapi individual biasanya direkomendasikan audiolog berdasarkan hasil tes anak. ASHA menambahkan bahwa sebagian program cocok dijalankan di rumah, sementara yang lain mengharuskan anak mengikuti sesi terapi di sekolah atau klinik. Jenis, frekuensi, dan intensitas terapi juga harus disesuaikan dengan jenis kesulitan pendengaran anak, sehingga program yang berhasil untuk anak lain belum tentu cocok untuk anak Anda.'),
  p('KidsHealth juga menyebut bantuan tenaga ahli lain untuk gejala di luar mendengar, misalnya terapi okupasi untuk masalah sensorik. ASHA menyebut hasil terapi tidak bisa ditentukan sejak awal: sebagian anak mengalami perbaikan penuh, sebagian lain tetap memiliki sisa kesulitan. Namun dengan penanganan yang tepat, semua anak dengan APD dapat belajar menjadi peserta aktif dalam keberhasilan mendengar, belajar, dan berkomunikasinya sendiri.'),

  '<h2 id="strategi">Strategi praktis di rumah dan kelas</h2>',
  p('Banyak bantuan untuk anak dengan APD justru datang dari kebiasaan sederhana orang dewasa di sekitarnya. NHS dan KidsHealth memberi sejumlah saran yang bisa langsung diterapkan:'),
  table('Strategi mendukung anak dengan APD', ['Strategi', 'Cara melakukannya', 'Sumber'], [
    ['Kurangi kebisingan', 'Matikan TV dan radio saat bicara, pakai karpet atau perabot lunak untuk meredam gema', 'NHS'],
    ['Bicara jelas, tidak terlalu cepat', 'Kecepatan sedikit lebih lambat dengan suara jelas; lebih keras tidak selalu membantu', 'NHS, KidsHealth'],
    ['Wajah terlihat', 'Minta anak melihat wajah pembicara, jangan menutup mulut saat bicara', 'NHS, KidsHealth'],
    ['Instruksi pendek (chunking)', 'Kalimat sederhana, sedikit kata, satu kata kunci, langkah lebih sedikit', 'NHS, KidsHealth'],
    ['Minta anak mengulang', 'Anak mengulang instruksi untuk memastikan ia paham', 'KidsHealth'],
    ['Bantuan visual', 'Catatan, daftar tugas, kalender bergambar, rutinitas tetap, teks terjemahan di layar', 'KidsHealth'],
  ]),
  p('Di kelas, KidsHealth menyarankan guru berbicara sedikit lebih lambat dengan jelas dan sengaja, serta mendudukkan anak di tempat ia bisa melihat dan mendengar guru dengan lebih baik. NHS menyarankan mengulang atau menyusun ulang kalimat bila perlu dan menghindari kalimat panjang yang rumit. Penataan kelas yang mendukung semua siswa dibahas di artikel ' + a('classroom-management-kelas-inklusi', 'classroom management kelas inklusi') + '.'),
  dok('Dokumentasi/artikel/auditory-processing-disorder-anak-foto-yuka-1206.webp', 'Seorang pendamping perempuan berkerudung dan seorang remaja laki-laki duduk berhadapan di lantai, mengerjakan lembar kerja di atas meja lipat kecil', 'Suasana kegiatan di YUKA: pendamping membimbing siswa mengerjakan tugas secara bertatap muka di tempat yang tenang. Foto ini dokumentasi kegiatan, bukan gambaran anak dengan APD.'),
  p('KidsHealth juga menekankan pentingnya mendorong anak membela kebutuhannya sendiri, misalnya memberi tahu orang dewasa saat sulit mendengar. Anak yang pemalu dapat memakai kartu atau isyarat yang sudah disepakati dengan guru dan orang tua. Yang terpenting, ingatkan anak bahwa tidak ada yang perlu dimalukan, karena setiap orang belajar dengan cara berbeda. Bersabarlah, karena proses ini sulit bagi anak dan membutuhkan waktu.'),
  p('Guru dan staf sekolah mungkin belum banyak mengenal APD. KidsHealth menyarankan orang tua berbagi informasi dan membicarakannya dengan sekolah agar terbangun pemahaman tentang kondisi ini dan dampaknya pada belajar. KidsHealth juga menjelaskan bahwa APD secara teknis tidak digolongkan sebagai kesulitan belajar, dan anak dengan APD biasanya tidak perlu masuk program pendidikan khusus. Yang lebih sering dibutuhkan adalah rencana penyesuaian di kelas sesuai tingkat kesulitan anak, misalnya posisi duduk, alat bantu dengar jarak jauh, dan instruksi tertulis.'),
  p('Program pembelajaran individual dapat mencatat penyesuaian yang dibutuhkan anak, seperti tempat duduk, instruksi tertulis, dan cara ujian. Contohnya dibahas di artikel ' + a('program-pembelajaran-individual', 'program pembelajaran individual') + '. Bila anak juga mengalami keterlambatan bicara, kerja sama dengan terapis wicara membantu, seperti dijelaskan di artikel ' + a('terapi-wicara', 'terapi wicara') + '.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(pFaq),
];

articles.push({
  slug: 'auditory-processing-disorder-anak',
  titleTag: 'Auditory Processing Disorder (APD) pada Anak | YUKA',
  metaDesc: 'Auditory processing disorder (APD) pada anak: pengertian, bedanya dengan gangguan pendengaran, tanda di rumah dan sekolah, kemiripan dengan ADHD, penyebab, tes audiolog, penanganan, dan strategi di kelas, berdasarkan NHS, ASHA, dan KidsHealth.',
  keywords: 'auditory processing disorder anak, apd pada anak, gangguan pemrosesan pendengaran, central auditory processing disorder, capd anak',
  ogTitle: 'Auditory Processing Disorder (APD) pada Anak: Tanda dan Penanganan',
  ogDesc: 'Panduan untuk orang tua dan guru: mengenali APD, membedakannya dari gangguan pendengaran dan ADHD, serta strategi di rumah dan kelas.',
  h1: 'Auditory Processing Disorder (APD) pada Anak: Tanda, Diagnosis, dan Penanganannya',
  crumb: 'Auditory Processing Disorder pada Anak',
  category: 'Kesehatan',
  datePublished: '2026-12-21T08:00:00+07:00', dateModified: '2026-12-21T08:00:00+07:00',
  dateDisplay: '21 Desember 2026', readTime: '15 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/auditory-processing-disorder-hero.webp`, w: 1200, h: 800,
    alt: 'Dua siswa sekolah dasar berseragam kuning duduk di kursi memakai headphone dan mengangkat tangan saat tes pendengaran, didampingi tenaga kesehatan',
    caption: 'Pemeriksaan pendengaran (skrining audiologi) siswa di Halliday-Smith Primary School, Saint Kitts dan Nevis, Maret 2025. Siswa mengangkat tangan setiap kali mendengar bunyi.',
    credit: CM(P_HERO, 'Maj. Stephani Schafer, U.S. Air Force', 'PD'),
  },
  bodyHtml: pBody.join('\n'), faq: pFaq,
  related: [
    { href: '/artikel/gangguan-bahasa-reseptif-dan-ekspresif', title: 'Gangguan Bahasa Reseptif dan Ekspresif', desc: 'Kondisi yang sering tertukar dengan APD.' },
    { href: '/artikel/alat-bantu-dengar-untuk-anak-sekolah', title: 'Alat Bantu Dengar di Sekolah', desc: 'Pilihan alat dan penggunaannya.' },
    { href: '/artikel/disleksia-adalah', title: 'Disleksia', desc: 'Kesulitan membaca pada anak.' },
  ],
  tags: ['APD', 'Pendengaran', 'KesulitanBelajar'],
  sources: [
    { url: URL_NHS_APD, label: 'NHS: Auditory processing disorder (gejala, tes, penanganan, saran sehari-hari)' },
    { url: URL_ASHA_APD, label: 'ASHA: Understanding Auditory Processing Disorders in Children (definisi, diagnosis audiolog, tiga jalur penanganan)' },
    { url: URL_KH_APD, label: 'KidsHealth (Nemours): Auditory Processing Disorder (prevalensi, area kesulitan, faktor risiko, strategi rumah dan kelas)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan audiolog atau dokter.',
});

// ---------------------------------------------------------------------------
// Artikel 5: attachment disorder pada anak (22 Des 2026)
// Keyword: "attachment disorder pada anak" (tab Riset Keyword Batch 5, baris 53)
// ---------------------------------------------------------------------------
const URL_MP_RAD = 'https://medlineplus.gov/ency/article/001547.htm';
const URL_CC_RAD = 'https://my.clevelandclinic.org/health/diseases/17904-reactive-attachment-disorder';
const URL_AACAP_RAD = 'https://www.aacap.org/AACAP/Families_and_Youth/Facts_for_Families/FFF-Guide/Attachment-Disorders-085.aspx';
const R_HERO = 'https://commons.wikimedia.org/wiki/File:Mother_reads_an_open_picture_book_with_two_children_at_home.jpg';
const R_FOTO1 = 'https://commons.wikimedia.org/wiki/File:A_single_mother_reading_a_book_to_her_two_children_(P055043-925678).jpg';

const rSections = [
  ['pengertian', 'Apa itu attachment disorder'],
  ['jenis', 'Dua jenis: RAD dan DSED'],
  ['tanda', 'Tanda attachment disorder pada bayi dan anak'],
  ['penyebab', 'Penyebab dan faktor risiko'],
  ['beda-autisme', 'Attachment disorder dan autisme'],
  ['diagnosis', 'Cara diagnosis'],
  ['penanganan', 'Penanganan dan terapi'],
  ['membangun-ikatan', 'Membangun ikatan yang sehat di rumah'],
  ['masa-depan', 'Komplikasi dan harapan ke depan'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const rFaq = [
  { q: 'Apa itu attachment disorder pada anak?', a: 'Attachment disorder adalah gangguan psikiatri yang dapat berkembang pada anak kecil yang mengalami masalah dalam ikatan emosional dengan orang lain, menurut AACAP. Bentuk yang paling dikenal adalah reactive attachment disorder (RAD), yaitu kondisi ketika anak tidak membentuk ikatan emosional yang sehat dengan pengasuhnya, sering kali karena penelantaran atau kekerasan emosional di usia dini.' },
  { q: 'Apa perbedaan RAD dan DSED?', a: 'AACAP menjelaskan anak dengan RAD cenderung tidak berinteraksi dengan orang lain, sulit tenang saat stres, dan tidak mencari kenyamanan dari pengasuhnya. Sebaliknya, anak dengan disinhibited social engagement disorder (DSED) tidak tampak takut pada orang yang baru dikenal, bisa terlalu ramah, mendekati bahkan memeluk orang asing, dan sering ikut pergi dengan orang yang tidak dikenal tanpa memeriksa ke orang tuanya.' },
  { q: 'Apa penyebab attachment disorder?', a: 'MedlinePlus menyebut RAD disebabkan oleh kekerasan atau penelantaran kebutuhan bayi akan ikatan emosional dengan pengasuh, makanan, keamanan fisik, dan sentuhan. Pergantian pengasuh yang sering, misalnya di panti asuhan atau pengasuhan sementara, juga menjadi penyebab. AACAP menyebut penyebab pastinya belum diketahui, tetapi penelitian menunjukkan pengasuhan yang tidak memadai sebagai kemungkinan penyebab.' },
  { q: 'Sejak usia berapa tanda attachment disorder terlihat?', a: 'Menurut AACAP, orang tua, pengasuh, atau dokter dapat melihat masalah ikatan emosional pada anak sejak ulang tahun pertamanya. Keluhan yang sering dibawa ke dokter antara lain kolik berat atau kesulitan makan, berat badan tidak naik, sikap acuh dan tidak responsif, sulit ditenangkan, serta ragu dalam interaksi sosial atau justru terlalu dekat dengan orang asing.' },
  { q: 'Apakah attachment disorder sama dengan autisme?', a: 'Tidak. Cleveland Clinic menjelaskan bahwa gangguan spektrum autisme adalah kondisi perkembangan yang memengaruhi perilaku dan komunikasi, dan sekilas gejalanya bisa mirip RAD. Namun kekerasan atau penelantaran tidak menyebabkan autisme, sedangkan pengalaman itu bisa berperan pada RAD. Karena itu dokter akan menyingkirkan kemungkinan autisme sebelum mendiagnosis RAD.' },
  { q: 'Bagaimana cara mengatasi attachment disorder?', a: 'MedlinePlus menyebut langkah pertama adalah memastikan anak berada di lingkungan yang aman dan kebutuhan emosional serta fisiknya terpenuhi. Setelah itu, hubungan antara pengasuh dan anak diperbaiki, misalnya lewat kelas pengasuhan. Cleveland Clinic menyebut pilihan terapi seperti psikoterapi atau konseling, terapi keluarga, latihan keterampilan sosial, pendidikan khusus bila perlu, dan kelas keterampilan pengasuhan.' },
  { q: 'Apakah anak adopsi pasti mengalami attachment disorder?', a: 'Tidak. Cleveland Clinic menegaskan banyak anak yang diadopsi dari pengasuhan sementara tumbuh menjadi anak yang sangat sehat dan mampu menyesuaikan diri dengan baik, dan tidak semua anak adopsi mengalami RAD. MedlinePlus menyarankan orang tua yang baru mengadopsi anak dari situasi yang mungkin melibatkan penelantaran untuk menghubungi tenaga kesehatan bila anak menunjukkan gejala.' },
  { q: 'Apakah terapi "rebirthing" boleh dilakukan?', a: 'Tidak dianjurkan. AACAP menyebut terapi seperti strategi "rebirthing" berpotensi berbahaya dan harus dihindari. AACAP menyarankan orang tua meminta evaluasi psikiatri menyeluruh dari tenaga kesehatan jiwa yang kompeten sebelum terapi apa pun dimulai, memahami risiko dan manfaat setiap intervensi, dan tidak ragu mencari pendapat kedua.' },
];

addDiagram(`${IMG}/attachment-disorder-jenis.webp`, svg.grid('Dua jenis attachment disorder', 'Rangkuman dari AACAP dan Cleveland Clinic', ['Aspek', 'RAD', 'DSED'], [
  ['Sikap pada pengasuh', 'Menghindar, tidak mencari kenyamanan', 'Tidak memeriksa ke pengasuh'],
  ['Sikap pada orang asing', 'Menarik diri dari situasi sosial', 'Terlalu ramah, mudah ikut orang asing'],
  ['Emosi', 'Tampak datar, sedih, mudah marah, takut', 'Mencari perhatian dari siapa saja'],
  ['Ciri lain', 'Sulit ditenangkan saat stres', 'Perilaku tidak sesuai usia'],
], [280, 414, 414]));
addDiagram(`${IMG}/attachment-disorder-faktor.webp`, svg.cards('Faktor yang berkaitan dengan attachment disorder', 'Rangkuman dari MedlinePlus, Cleveland Clinic, dan AACAP', [
  { h: 'Kebutuhan dasar', items: ['Makanan tidak tercukupi', 'Kebersihan diabaikan', 'Rasa aman terancam'] },
  { h: 'Ikatan emosional', items: ['Kekerasan atau penelantaran', 'Pengasuh tidak mendekat', 'Kebutuhan dipenuhi tak menentu'] },
  { h: 'Pergantian pengasuh', items: ['Panti tanpa figur tetap', 'Pindah pengasuhan berulang', 'Dipisah setelah terikat'] },
  { h: 'Kondisi pengasuh', items: ['Kurang keterampilan asuh', 'Terisolasi', 'Masalah jiwa tak tertangani'] },
]));
addDiagram(`${IMG}/attachment-disorder-langkah.webp`, svg.flow('Langkah penanganan attachment disorder', 'Disusun dari MedlinePlus, Cleveland Clinic, dan AACAP', [
  { h: 'Lingkungan aman', d: 'Pastikan kebutuhan fisik dan emosional anak terpenuhi.' },
  { h: 'Evaluasi menyeluruh', d: 'Evaluasi psikiatri oleh tenaga kesehatan jiwa yang kompeten.' },
  { h: 'Rencana individual', d: 'Melibatkan anak dan keluarga sekaligus.' },
  { h: 'Terapi relasi', d: 'Konseling, terapi keluarga, dan latihan keterampilan sosial.' },
  { h: 'Kelas pengasuhan', d: 'Pengasuh belajar memenuhi kebutuhan dan mengelola perilaku anak.' },
  { h: 'Dampingan jangka panjang', d: 'Pemantauan berkala oleh pekerja sosial atau tenaga kesehatan.' },
]));

const rBody = [
  p('<strong>Attachment disorder pada anak</strong> adalah gangguan yang membuat anak kesulitan membentuk ikatan emosional yang sehat dengan pengasuhnya. ' + ext(URL_AACAP_RAD, 'AACAP') + ' (American Academy of Child and Adolescent Psychiatry, asosiasi psikiater anak dan remaja di Amerika Serikat) menggolongkannya sebagai gangguan psikiatri yang dapat berkembang pada anak kecil yang mengalami masalah dalam ikatan emosional dengan orang lain. Sebagian besar anak dengan kondisi ini pernah mengalami masalah berat dalam hubungan di awal hidupnya.'),
  p('Topik ini dekat dengan banyak keluarga: orang tua angkat, keluarga yang mengasuh anak dari panti, kakek nenek yang membesarkan cucu, hingga pengasuh di lembaga. Artikel ini membahas pengertian attachment disorder, dua jenisnya (RAD dan DSED), tanda pada bayi dan anak, penyebab, bedanya dengan autisme, cara diagnosis, pilihan terapi, serta cara membangun ikatan yang sehat di rumah. Sumber utamanya MedlinePlus, Cleveland Clinic, dan AACAP.'),
  toc(rSections),

  '<h2 id="pengertian">Apa itu attachment disorder</h2>',
  p('Attachment berarti kelekatan, yaitu ikatan emosional antara anak dan orang yang merawatnya. Ikatan ini terbentuk ketika kebutuhan anak dipenuhi secara konsisten. ' + ext(URL_CC_RAD, 'Cleveland Clinic') + ' (pusat medis akademik nirlaba di Amerika Serikat) menjelaskan bahwa anak kecil membentuk hubungan yang sehat ketika kebutuhan dasarnya diperhatikan secara konsisten, sehingga tumbuh rasa percaya antara anak dan pengasuhnya.'),
  p('Bentuk attachment disorder yang paling sering dibahas adalah <em>reactive attachment disorder</em> (RAD). ' + ext(URL_MP_RAD, 'MedlinePlus') + ' (ensiklopedia medis Perpustakaan Kedokteran Nasional Amerika Serikat) mendefinisikan RAD sebagai masalah ketika anak tidak mudah membentuk hubungan yang normal atau penuh kasih dengan orang lain. Kondisi ini dianggap sebagai akibat tidak terbentuknya kelekatan dengan pengasuh tertentu saat anak masih sangat kecil.'),
  p('Cleveland Clinic menambahkan bahwa anak dengan RAD kesulitan mengelola emosi dan membangun hubungan yang bermakna. Mereka jarang mencari atau menunjukkan tanda nyaman, dan bisa tampak takut atau cemas di dekat pengasuhnya, bahkan ketika pengasuh itu sangat penyayang. Hal ini sering membuat orang tua angkat merasa ditolak, padahal sikap anak berakar pada pengalaman masa lalunya.'),
  p('Seberapa sering kondisi ini terjadi belum diketahui pasti karena banyak kasus tidak dilaporkan. Cleveland Clinic menyebut RAD dapat terjadi pada hingga 1 sampai 2 persen anak, dan anak yang dipindahkan dari rumahnya ke pengasuhan lain jauh lebih mungkin mengalaminya.'),

  '<h2 id="jenis">Dua jenis: RAD dan DSED</h2>',
  p('AACAP menjelaskan bahwa anak dengan masalah kelekatan dapat mengalami dua jenis gangguan: <em>reactive attachment disorder</em> (RAD) dan <em>disinhibited social engagement disorder</em> (DSED). Keduanya berakar pada pengalaman pengasuhan awal yang bermasalah, tetapi tampilannya bertolak belakang.'),
  p('Anak dengan <strong>RAD</strong>, menurut AACAP, cenderung tidak berinteraksi dengan orang lain karena pengalaman buruk dengan orang dewasa di tahun-tahun awalnya. Mereka sulit tenang saat stres dan tidak mencari kenyamanan dari pengasuh ketika sedang kesal. Mereka bisa tampak hampir tanpa emosi saat berinteraksi, atau tampak tidak bahagia, mudah tersinggung, sedih, atau takut saat melakukan kegiatan biasa bersama pengasuhnya. Cleveland Clinic menyebut anak dengan RAD sadar akan apa yang terjadi di sekitarnya, tetapi tidak menanggapinya secara emosional.'),
  diag(`${IMG}/attachment-disorder-jenis.webp`, 'Tabel visual perbandingan RAD dan DSED dari sisi sikap pada pengasuh, sikap pada orang asing, emosi, dan saat stres', 'Perbandingan dua jenis attachment disorder menurut AACAP dan Cleveland Clinic. Ini bukan alat diagnosis.'),
  p('Anak dengan <strong>DSED</strong> justru tampak sebaliknya. AACAP menjelaskan mereka tidak tampak takut saat bertemu orang baru, bisa terlalu ramah, mendekati orang asing untuk mengobrol, bahkan memeluk mereka. Anak yang lebih kecil bisa membiarkan orang asing menggendong, menyuapi, atau memberinya mainan. Mereka tidak memeriksa ke orang tua atau pengasuh dan sering ikut pergi dengan orang yang tidak dikenal. Cleveland Clinic menambahkan bahwa anak dengan DSED sering bertingkah lebih muda dari usianya dan mencari kasih sayang dengan cara yang tidak aman.'),
  p('Perbedaan ini penting bagi keamanan anak. Anak dengan DSED membutuhkan pengawasan ekstra di tempat umum dan latihan batasan sosial yang jelas, sementara anak dengan RAD membutuhkan kesabaran agar ia perlahan berani mencari kenyamanan dari pengasuhnya.'),

  '<h2 id="tanda">Tanda attachment disorder pada bayi dan anak</h2>',
  p('Menurut AACAP, orang tua, pengasuh, atau dokter dapat melihat masalah kelekatan sejak ulang tahun pertama anak. AACAP menyebut keluhan yang sering membuat orang tua membawa bayi atau anak kecilnya ke dokter: kolik berat atau kesulitan makan, berat badan tidak naik, sikap acuh dan tidak responsif, sulit ditenangkan, perilaku sibuk sendiri atau membangkang, ragu atau tertahan dalam interaksi sosial, dan terlalu dekat dengan orang asing.'),
  p('MedlinePlus merinci gejala RAD pada anak: menghindari pengasuh, menghindari kontak fisik, sulit ditenangkan, tidak membedakan saat bergaul dengan orang asing, dan lebih suka menyendiri daripada berinteraksi. Cleveland Clinic menambahkan tanda yang umum pada bayi dan anak kecil dengan RAD: tidak menunjukkan emosi positif seperti nyaman, sayang, atau gembira saat berinteraksi; menghindari kontak mata dan sentuhan; mengekspresikan takut atau marah lewat tantrum atau sering tampak sedih; serta mencari hal di sekitarnya yang bisa ia kendalikan, sehingga mudah melanggar aturan.'),
  p('Banyak tanda ini juga bisa muncul pada kondisi lain, misalnya autisme, gangguan kecemasan, atau gangguan emosi. Karena itu, tanda-tanda di atas bukan alat untuk mendiagnosis sendiri, melainkan alasan untuk berkonsultasi. AACAP juga menyebut diagnosis RAD ditegakkan bila gejalanya sudah menetap. Pembahasan tentang tantrum dan emosi anak ada di artikel ' + a('cara-mendukung-emosi-anak-berkebutuhan-khusus', 'cara mendukung emosi anak berkebutuhan khusus') + ' dan ' + a('gangguan-emosional-pada-anak-sekolah', 'gangguan emosional pada anak sekolah') + '.'),

  '<h2 id="penyebab">Penyebab dan faktor risiko</h2>',
  p('MedlinePlus menyebut RAD disebabkan oleh kekerasan atau penelantaran terhadap kebutuhan bayi akan ikatan emosional dengan pengasuh utama atau pendamping, makanan, keamanan fisik, dan sentuhan. MedlinePlus juga menyebut situasi ketika bayi atau anak bisa terlantar, misalnya pengasuh kurang memiliki keterampilan mengasuh, orang tua terisolasi, orang tua memiliki kondisi kesehatan jiwa yang tidak terkendali, atau orang tua masih remaja. Pergantian pengasuh yang sering, misalnya di panti asuhan atau pengasuhan sementara, menurut MedlinePlus juga menjadi penyebab RAD.'),
  p('AACAP menjelaskan bahwa sebagian besar anak dengan gangguan kelekatan pernah mengalami masalah berat dalam hubungan awalnya. Mereka mungkin mengalami kekerasan fisik atau emosional, atau penelantaran. Sebagian mendapat pengasuhan yang tidak memadai di lembaga atau penempatan di luar rumah, dan sebagian lagi mengalami banyak kehilangan traumatis atau pergantian pengasuh utama. AACAP menyebut penyebab pastinya belum diketahui, tetapi penelitian menunjukkan pengasuhan yang tidak memadai sebagai kemungkinan penyebab.'),
  diag(`${IMG}/attachment-disorder-faktor.webp`, 'Diagram empat kelompok faktor yang berkaitan dengan attachment disorder: kebutuhan dasar, ikatan emosional, pergantian pengasuh, dan kondisi pengasuh', 'Faktor yang berkaitan dengan attachment disorder menurut MedlinePlus, Cleveland Clinic, dan AACAP.'),
  p('Cleveland Clinic merinci faktor yang meningkatkan kemungkinan RAD: memiliki banyak figur orang tua yang berganti-ganti, dipisahkan dari pengasuh utama setelah sempat terikat, mengalami beberapa kehilangan traumatis di awal hidup, memiliki figur orang tua yang tidak berusaha dekat secara emosional, atau tinggal di lembaga seperti panti asuhan tanpa figur pengasuh yang penuh kasih. Cleveland Clinic juga menyebut pengasuhan yang tidak konsisten, yaitu ketika kebutuhan anak hanya kadang-kadang terpenuhi, membuat anak tidak tahu kapan bisa berharap dihibur.'),
  p('Bagi lembaga pengasuhan, pesan ini sangat penting: anak membutuhkan figur pengasuh yang tetap dan hangat, bukan hanya terpenuhinya makan dan tempat tinggal. Pembahasan tentang lembaga pengasuhan di Yogyakarta ada di artikel ' + a('panti-asuhan-yogyakarta', 'panti asuhan Yogyakarta') + '.'),

  '<h2 id="beda-autisme">Attachment disorder dan autisme</h2>',
  p('Orang tua sering bingung karena sebagian tanda RAD mirip dengan autisme, misalnya menghindari kontak mata, tampak menarik diri, atau sulit berinteraksi. Cleveland Clinic menjelaskan bahwa sebelum mendiagnosis RAD, dokter akan melakukan pemeriksaan untuk menyingkirkan penyebab lain, termasuk gangguan spektrum autisme.'),
  p('Perbedaan mendasarnya ada pada asal kondisinya. Cleveland Clinic menyebut gangguan spektrum autisme adalah kondisi perkembangan yang memengaruhi perilaku dan komunikasi, dan sekilas gejalanya bisa mirip RAD. Namun kekerasan atau penelantaran tidak menyebabkan autisme, sedangkan pengalaman tersebut dapat berperan pada diagnosis RAD. Dengan kata lain, autisme bukan akibat pola asuh, sementara RAD berkaitan erat dengan pengalaman pengasuhan awal.'),
  p('Perbedaan ini menentukan arah penanganan. Anak autis membutuhkan intervensi perkembangan dan komunikasi, sedangkan anak dengan RAD terutama membutuhkan hubungan pengasuhan yang aman dan konsisten. Pada sebagian anak, keduanya perlu dinilai dengan cermat oleh tim yang berpengalaman. Penjelasan tentang tanda autisme ada di artikel ' + a('autisme-adalah', 'autisme adalah') + '.'),

  '<h2 id="diagnosis">Cara diagnosis</h2>',
  p('MedlinePlus menyebut RAD didiagnosis melalui riwayat lengkap, pemeriksaan fisik, dan evaluasi psikiatri. Cleveland Clinic menjelaskan bahwa tenaga kesehatan akan menanyakan riwayat kesehatan anak dan gejala yang dialaminya, misalnya apakah anak pernah mengalami kekerasan atau penelantaran, kapan gejala pertama kali terlihat, apa yang pertama kali diperhatikan, bagaimana orang tua dan anak berinteraksi, bagaimana situasi tempat tinggal, dan siapa saja pengasuh lain yang berinteraksi dengan anak.'),
  p('Bila RAD dicurigai, Cleveland Clinic menyebut keluarga kemungkinan akan dirujuk ke dokter spesialis anak, psikolog, dan psikiater. AACAP menegaskan anak yang menunjukkan tanda RAD atau DSED membutuhkan penilaian psikiatri yang menyeluruh dan rencana penanganan individual. AACAP juga menyarankan orang tua meminta evaluasi psikiatri menyeluruh oleh tenaga kesehatan jiwa yang kompeten sebelum terapi apa pun dimulai.'),
  p('MedlinePlus menyebut kondisi ini biasanya teridentifikasi ketika orang tua atau calon orang tua berisiko tinggi menelantarkan anaknya, atau ketika orang tua angkat kesulitan menghadapi anak yang baru diadopsi. MedlinePlus menyarankan orang tua yang baru mengadopsi anak dari panti asuhan atau situasi lain yang mungkin melibatkan penelantaran untuk menghubungi tenaga kesehatan bila anak menunjukkan gejala. Di Indonesia, pemeriksaan dapat dimulai dari dokter anak atau psikolog di puskesmas dan rumah sakit, lalu dirujuk ke psikiater anak bila diperlukan.'),

  '<h2 id="penanganan">Penanganan dan terapi</h2>',
  p('MedlinePlus menyebut penanganan RAD terdiri dari dua bagian. Tujuan pertama adalah memastikan anak berada di lingkungan yang aman, tempat kebutuhan emosional dan fisiknya terpenuhi. Setelah itu, langkah berikutnya adalah mengubah hubungan antara pengasuh dan anak bila pengasuh menjadi bagian dari masalah. Kelas pengasuhan dapat membantu pengasuh memenuhi kebutuhan anak dan membangun ikatan dengannya.'),
  diag(`${IMG}/attachment-disorder-langkah.webp`, 'Diagram alur enam langkah penanganan attachment disorder: lingkungan aman, evaluasi menyeluruh, rencana individual, terapi relasi, kelas pengasuhan, dan dampingan jangka panjang', 'Langkah penanganan attachment disorder yang disusun dari MedlinePlus, Cleveland Clinic, dan AACAP.'),
  p('Cleveland Clinic menyebut penanganan RAD berfokus pada menciptakan ikatan emosional yang sehat atau memperbaiki hubungan yang menakutkan antara anak dan pengasuhnya. Pilihan terapinya meliputi psikoterapi atau konseling untuk anak dan orang tua, terapi keluarga, latihan keterampilan sosial dengan teman sebaya, program pendidikan khusus di sekolah bila dibutuhkan, dan kelas keterampilan pengasuhan untuk mengelola perilaku anak yang sulit. AACAP menambahkan bahwa terapis berfokus memahami dan memperkuat hubungan antara anak dan pengasuh utamanya, dan penanganan melibatkan anak serta keluarga sekaligus.'),
  table('Pilihan penanganan attachment disorder', ['Penanganan', 'Tujuan', 'Sumber'], [
    ['Lingkungan aman dan stabil', 'Memenuhi kebutuhan fisik dan emosional anak lebih dulu', 'MedlinePlus'],
    ['Psikoterapi atau konseling', 'Membangun keterampilan emosi, mengurangi pola perilaku yang menghambat ikatan', 'Cleveland Clinic'],
    ['Terapi keluarga', 'Pengasuh dan anak belajar cara berinteraksi yang sehat', 'Cleveland Clinic, AACAP'],
    ['Latihan keterampilan sosial', 'Anak belajar berinteraksi dengan teman sebaya', 'Cleveland Clinic'],
    ['Kelas pengasuhan', 'Pengasuh belajar memenuhi kebutuhan dan mengelola perilaku anak', 'MedlinePlus, Cleveland Clinic'],
  ]),
  p('Satu peringatan penting dari AACAP: terapi seperti strategi "rebirthing" berpotensi berbahaya dan harus dihindari. AACAP menyarankan orang tua memahami risiko dan manfaat setiap intervensi, dan tidak ragu mencari pendapat kedua bila ada keraguan tentang diagnosis atau rencana terapi. Penanganan RAD juga butuh waktu; Cleveland Clinic menyebut terapinya bersifat jangka panjang dan tidak ada jadwal pasti kapan anak akan memiliki hubungan yang sehat. MedlinePlus menyebut pekerja sosial perlu mendampingi keluarga untuk memastikan anak tetap berada di lingkungan yang aman dan stabil.'),

  '<h2 id="membangun-ikatan">Membangun ikatan yang sehat di rumah</h2>',
  p('Cleveland Clinic menyebut cara terbaik mencegah RAD adalah memastikan anak membentuk ikatan yang sehat dengan orang tua atau pengasuh utamanya. Ikatan yang sehat terbentuk ketika pengasuh membangun hubungan keluarga yang aman dan konsisten, membuat anak merasa disayangi, mendukung anak melewati setiap tahap perkembangannya, dan selalu memenuhi kebutuhan dasarnya. Cleveland Clinic juga memberi tiga saran bagi pengasuh:'),
  ul([
    '<strong>Tetapkan batasan.</strong> Semua anak terbantu oleh lingkungan dengan pola yang konsisten. Batasan yang wajar dan disiplin tanpa kekerasan fisik membuat anak tahu apa yang diharapkan dan apa akibatnya bila melanggar aturan, sehingga rasa takutnya berkurang.',
    '<strong>Tetap tenang saat anak berulah.</strong> Jangan menanggapi saat sedang marah. Terapkan aturan yang sudah anak ketahui, lalu begitu anak tenang dan siap, tunjukkan kasih sayang. Ini mengajarkan bahwa pengasuh tetap ada walaupun di masa sulit.',
    '<strong>Tunjukkan kasih sayang dan perhatian yang konsisten.</strong> Luangkan waktu berdua, ajak bicara, bernyanyi, dan bermain. Peluk atau gendong anak, sambil menyadari ada anak yang lebih terbuka pada sentuhan dibanding yang lain. Menahan kasih sayang tidak pernah boleh dijadikan hukuman.',
  ]),
  fig(`${IMG}/attachment-disorder-foto1.webp`, 1200, 817, 'Seorang ibu duduk di sofa membacakan buku bergambar untuk dua anak yang bersandar di kanan dan kirinya', 'Seorang ibu membacakan buku untuk dua anaknya di rumah. Waktu bersama yang hangat dan rutin adalah bagian dari membangun ikatan. Foto ini suasana keluarga umum, bukan gambaran anak dengan attachment disorder.', CM(R_FOTO1, 'Oscar del Pozo / European Commission Audiovisual Service', 'CC BY 4.0')),
  p('Rutinitas yang dapat diprediksi membantu anak merasa aman: jam makan, mandi, dan tidur yang teratur, serta kebiasaan kecil seperti membacakan buku sebelum tidur. Keterlibatan kedua orang tua juga penting, seperti dibahas di artikel ' + a('peran-ayah-dalam-pengasuhan-anak-abk', 'peran ayah dalam pengasuhan anak') + '. Bagi anak yang pernah mengalami trauma, pendekatan kreatif seperti seni dapat menjadi jalan mengekspresikan perasaan, seperti dibahas di artikel ' + a('art-therapy-untuk-anak-trauma', 'art therapy untuk anak trauma') + '.'),
  p('Merawat anak dengan masalah kelekatan sangat menguras emosi. Pengasuh perlu dukungan, waktu istirahat, dan tempat bercerita. Tips menjaga kesehatan mental pengasuh ada di artikel ' + a('mengelola-stres-orang-tua-anak-abk', 'mengelola stres orang tua anak ABK') + '.'),

  '<h2 id="masa-depan">Komplikasi dan harapan ke depan</h2>',
  p('Tanpa penanganan, MedlinePlus menyebut kondisi ini dapat memengaruhi kemampuan anak berinteraksi dengan orang lain secara permanen, dan dapat berkaitan dengan kecemasan, depresi, gangguan stres pascatrauma, serta masalah psikologis lain. Cleveland Clinic menambahkan risiko keterlambatan perkembangan dan pertumbuhan fisik, gangguan makan, penyalahgunaan zat, kesulitan di sekolah, masalah dalam hubungan dengan teman maupun orang dewasa, serta perilaku berisiko.'),
  p('Namun ada banyak alasan untuk berharap. MedlinePlus menegaskan bahwa intervensi yang tepat dapat memperbaiki hasilnya. Cleveland Clinic menyebut banyak anak yang mendapat penanganan berhasil membentuk ikatan yang stabil dan sehat dengan pengasuh utamanya maupun orang lain, dan tidak pernah ada kata terlambat untuk mencari penanganan. AACAP juga menyebut kerja sama yang erat dan berkelanjutan antara keluarga dan tim terapi meningkatkan peluang keberhasilan.'),
  p('Pencegahan tetap yang terbaik. MedlinePlus menekankan bahwa pengenalan dini sangat penting, orang tua yang berisiko tinggi menelantarkan anak perlu diajari keterampilan mengasuh, dan keluarga perlu didampingi pekerja sosial atau tenaga kesehatan untuk memastikan kebutuhan anak terpenuhi. Lingkungan yang hangat, konsisten, dan aman adalah fondasi bagi setiap anak untuk tumbuh percaya pada orang di sekitarnya. Pembahasan tentang keterampilan sosial anak ada di artikel ' + a('apa-itu-keterampilan-sosial-anak', 'apa itu keterampilan sosial anak') + '.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(rFaq),
];

articles.push({
  slug: 'attachment-disorder-pada-anak',
  titleTag: 'Attachment Disorder pada Anak: RAD, Tanda, Terapi | YUKA',
  metaDesc: 'Attachment disorder pada anak: pengertian, jenis RAD dan DSED, tanda pada bayi dan anak, penyebab, bedanya dengan autisme, diagnosis, terapi, dan cara membangun ikatan yang sehat, berdasarkan MedlinePlus, Cleveland Clinic, dan AACAP.',
  keywords: 'attachment disorder pada anak, reactive attachment disorder, gangguan kelekatan anak, RAD pada anak, DSED',
  ogTitle: 'Attachment Disorder pada Anak: Tanda, Penyebab, dan Terapi',
  ogDesc: 'Panduan untuk orang tua kandung, orang tua angkat, dan pengasuh: mengenali gangguan kelekatan dan cara membangun ikatan yang sehat.',
  h1: 'Attachment Disorder pada Anak: Jenis, Tanda, Penyebab, dan Terapinya',
  crumb: 'Attachment Disorder pada Anak',
  category: 'Kesehatan',
  datePublished: '2026-12-22T08:00:00+07:00', dateModified: '2026-12-22T08:00:00+07:00',
  dateDisplay: '22 Desember 2026', readTime: '15 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/attachment-disorder-hero.webp`, w: 1200, h: 800,
    alt: 'Seorang ibu memangku buku bergambar yang terbuka sementara dua anak kecil di kiri dan kanannya ikut melihat halamannya',
    caption: 'Seorang ibu membaca buku bergambar bersama dua anaknya di rumah. Foto ini suasana keluarga umum, bukan gambaran anak dengan attachment disorder.',
    credit: CM(R_HERO, 'Shixart1985', 'CC BY 2.0'),
  },
  bodyHtml: rBody.join('\n'), faq: rFaq,
  related: [
    { href: '/artikel/cara-mendukung-emosi-anak-berkebutuhan-khusus', title: 'Mendukung Emosi Anak', desc: 'Membantu anak mengelola perasaan.' },
    { href: '/artikel/art-therapy-untuk-anak-trauma', title: 'Art Therapy untuk Anak Trauma', desc: 'Seni sebagai jalan ekspresi.' },
    { href: '/artikel/peran-ayah-dalam-pengasuhan-anak-abk', title: 'Peran Ayah dalam Pengasuhan', desc: 'Keterlibatan ayah sehari-hari.' },
  ],
  tags: ['AttachmentDisorder', 'RAD', 'Pengasuhan'],
  sources: [
    { url: URL_MP_RAD, label: 'MedlinePlus: Reactive attachment disorder of infancy or early childhood (penyebab, gejala, diagnosis, penanganan, komplikasi)' },
    { url: URL_CC_RAD, label: 'Cleveland Clinic: Reactive Attachment Disorder (RAD dan DSED, faktor risiko, beda dengan autisme, terapi, pencegahan)' },
    { url: URL_AACAP_RAD, label: 'AACAP Facts for Families: Attachment Disorders (tanda awal, RAD dan DSED, penanganan, peringatan rebirthing)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan pengasuh, bukan pengganti pemeriksaan dokter, psikolog, atau psikiater.',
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
