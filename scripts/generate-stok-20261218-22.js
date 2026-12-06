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
