'use strict';
/*
 * Generator artikel antrean 9 sampai 12 Desember 2026 (cycle #110 antrean lanjutan, situs Yuka).
 * Bagian 1 (berkas ini): pembantu, artikel 9 Des (keterampilan sosial) dan 10 Des (tahap Piaget).
 * Bagian 2 (generate-antrean-20261209-12b.js): artikel 11 Des (tokoh disabilitas) dan 12 Des (teknologi asistif), plus CLI.
 *
 * Keyword dari sheet Keyword Data proyek:
 *   9 Des : "apa itu keterampilan sosial anak" (Riset Keyword Batch 4, baris 31), "apa saja contoh keterampilan sosial" (baris 43)
 *   10 Des: "apa saja 4 tahap perkembangan menurut piaget" (baris 39), "apa saja 4 tahapan perkembangan anak" (baris 40)
 *   11 Des: "tokoh dunia penyandang disabilitas" (baris 260), "penyandang disabilitas berprestasi" (baris 194)
 *   12 Des: "teknologi assistif untuk disabilitas" (baris 237)
 * Foto: foto asli Dokumentasi YUKA. Diagram SVG dari scripts/lib/diagram-svg.js. Nol gambar AI.
 */

const fs = require('fs');
const path = require('path');
const { renderArticlePage } = require('./lib/article-page');
const svg = require('./lib/diagram-svg');

const ROOT = path.resolve(__dirname, '..');
const IMG = 'assets/images/artikel';
const DOK = 'Dokumentasi';
const articleDir = path.join(ROOT, 'artikel');
const imgPath = (file) => path.join(ROOT, file);
const KREDIT_DOK = 'Foto: Dokumentasi YUKA (Yayasan Ukhuwah Kaffah Amanatullah).';
const fig = (file, w, h, alt, caption, credit) => `<figure><img src="/${file}" alt="${alt}" width="${w}" height="${h}" loading="lazy"><figcaption>${caption}<span class="kredit">${credit}</span></figcaption></figure>`;
const dok = (name, w, h, alt, caption) => fig(`${DOK}/${name}.webp`, w, h, alt, caption, KREDIT_DOK);
const diag = (file, alt, caption) => `<figure><img src="/${file}" alt="${alt}" width="1200" height="760" loading="lazy"><figcaption>${caption}<span class="kredit">Diagram: Tim YUKA.</span></figcaption></figure>`;
const p = (text) => `<p>${text}</p>`;
const h2 = (id, text) => `<h2 id="${id}">${text}</h2>`;
const toc = (sections) => `<div class="toc"><h3>Daftar Isi</h3><ol>${sections.map(([id, title]) => `<li><a href="#${id}">${title}</a></li>`).join('')}</ol></div>`;
const ext = (url, text) => `<a href="${url}" target="_blank" rel="nofollow noopener">${text}</a>`;
const table = (caption, head, rows) => `<div class="table-wrap"><table><caption>${caption}</caption><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const ol = (items) => `<ol>${items.map((i) => `<li>${i}</li>`).join('')}</ol>`;
const a = (slug, text) => {
  if (!fs.existsSync(path.join(articleDir, `${slug}.html`))) throw new Error(`tautan internal ke artikel yang belum ada: ${slug}`);
  return `<a href="/artikel/${slug}">${text}</a>`;
};
const faqBlock = (faq) => faq.map((f) => `<h3>${f.q}</h3>${p(f.a)}`).join('\n');

const diagrams = {};
const addDiagram = (file, markup) => { diagrams[file] = markup; };
const articles = [];

const URL_SOCIAL = 'https://en.wikipedia.org/wiki/Social_skills';
const URL_PIAGET = 'https://en.wikipedia.org/wiki/Piaget%27s_theory_of_cognitive_development';

// ---------------------------------------------------------------------------
// Artikel 1: keterampilan sosial anak (9 Des 2026)
// ---------------------------------------------------------------------------
const s1 = [
  ['pengertian', 'Pengertian keterampilan sosial anak'],
  ['enam-keterampilan', 'Enam keterampilan sosial yang sering dirumuskan'],
  ['contoh', 'Contoh keterampilan sosial dalam keseharian'],
  ['kenapa-penting', 'Kenapa keterampilan sosial penting'],
  ['penyebab-sulit', 'Mengapa sebagian anak sulit menguasainya'],
  ['abk', 'Keterampilan sosial pada anak berkebutuhan khusus'],
  ['melatih', 'Cara melatih keterampilan sosial langkah demi langkah'],
  ['kegiatan', 'Kegiatan yang melatih keterampilan sosial'],
  ['sekolah-dan-rumah', 'Peran rumah dan sekolah'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const f1 = [
  { q: 'Apa itu keterampilan sosial anak?', a: 'Keterampilan sosial anak adalah kemampuan yang membantu anak berinteraksi dan berkomunikasi dengan orang lain, baik lewat kata-kata maupun lewat bahasa tubuh. Contohnya menyapa, bergiliran, meminta bantuan, menunggu, berbagi, dan menyelesaikan perselisihan dengan cara yang tidak melukai.' },
  { q: 'Apa saja contoh keterampilan sosial yang paling dasar?', a: 'Contoh paling dasar adalah menyapa dan menjawab sapaan, melihat ke arah lawan bicara, menunggu giliran, mengucapkan tolong dan terima kasih, meminta izin, berbagi alat bermain, dan mengatakan tidak dengan sopan. Keterampilan ini bisa dilatih sejak usia dini lewat permainan dan rutinitas harian.' },
  { q: 'Dari usia berapa keterampilan sosial mulai diajarkan?', a: 'Tidak ada patokan tunggal yang kami temukan di sumber yang kami baca. Pada praktiknya, keterampilan sederhana seperti bergiliran dan menyapa dapat diperkenalkan sejak anak mulai bermain dengan orang lain, lalu ditingkatkan bertahap sesuai usia dan kemampuan anak.' },
  { q: 'Apakah keterampilan sosial bisa dilatih pada anak berkebutuhan khusus?', a: 'Bisa. Anak berkebutuhan khusus perlu latihan yang lebih terstruktur, bertahap, dan konkret. Pecah satu keterampilan menjadi langkah kecil, contohkan, beri bantuan seperlunya, lalu kurangi bantuan sedikit demi sedikit. Kebutuhan tiap anak berbeda, jadi sesuaikan dengan rekomendasi guru pendidikan khusus atau terapis yang mendampingi.' },
  { q: 'Apa bedanya keterampilan sosial dengan keterampilan hidup?', a: 'Keterampilan sosial berfokus pada interaksi dengan orang lain. Keterampilan hidup lebih luas dan mencakup perawatan diri, urusan rumah tangga, berkomunikasi, mengambil keputusan, dan lain-lain. Keterampilan sosial menjadi salah satu bagian dari keterampilan hidup.' },
  { q: 'Apakah anak pendiam berarti kurang terampil sosial?', a: 'Tidak otomatis. Anak pendiam bisa saja nyaman dengan cara bersosialisasi yang tenang. Yang perlu diperhatikan adalah apakah anak bisa menyampaikan kebutuhan, meminta bantuan, dan bermain dengan orang lain saat ia mau. Kalau anak tampak terus menghindar dan tertekan, bicarakan dengan guru atau psikolog anak.' },
  { q: 'Bagaimana cara orang tua mengajarkan berbagi?', a: 'Mulai dari situasi kecil yang aman, misalnya berbagi camilan dengan satu teman. Beri contoh langsung, sebutkan perilaku baik yang terlihat, dan jangan memaksa anak berbagi benda yang sangat ia sayangi. Pelan-pelan, perkenalkan aturan bergiliran supaya anak merasa haknya tetap dihargai.' },
  { q: 'Kapan sebaiknya berkonsultasi dengan profesional?', a: 'Konsultasikan bila anak hampir tidak pernah merespons orang lain, sering sangat tertekan saat berinteraksi, atau kesulitan bermain dengan teman sebaya dalam jangka lama. Psikolog anak, guru pendidikan khusus, atau terapis dapat menilai kebutuhan anak secara langsung. Artikel ini informasi umum, bukan diagnosis.' },
];

addDiagram(`${IMG}/keterampilan-sosial-anak-enam.webp`, svg.cards('Enam keterampilan sosial', 'Rumusan yang dikutip Wikipedia dari Employment and Training Administration', [
  { h: 'Koordinasi dan bimbingan', items: ['Koordinasi: menyesuaikan tindakan dengan tindakan orang lain', 'Bimbingan: membantu orang lain belajar, misalnya jadi teman belajar'] },
  { h: 'Negosiasi dan bujukan', items: ['Negosiasi: berdiskusi untuk mencapai kesepakatan', 'Bujukan: mengajak orang lain dengan cara baik'] },
  { h: 'Layanan dan kepekaan', items: ['Orientasi layanan: mencari cara membantu orang lain', 'Kepekaan sosial: peka terhadap reaksi orang lain dan menanggapinya dengan pengertian'] },
]));
addDiagram(`${IMG}/keterampilan-sosial-anak-langkah.webp`, svg.flow('Melatih satu keterampilan sosial', 'Pilih satu situasi, latih bertahap, kurangi bantuan', [
  { h: 'Pilih satu', d: 'Pilih satu keterampilan yang paling sering dibutuhkan, misalnya menunggu giliran saat bermain.' },
  { h: 'Contohkan', d: 'Tunjukkan caranya dengan kalimat pendek dan gerakan yang jelas di situasi nyata.' },
  { h: 'Latih bersama', d: 'Ulangi dalam permainan kecil bersama satu teman, dengan bantuan secukupnya dari pendamping.' },
  { h: 'Puji dan kurangi bantuan', d: 'Sebutkan perilaku baik yang terlihat, lalu kurangi bantuan pelan-pelan sampai anak mampu sendiri.' },
]));

const b1 = [
  p('<strong>Keterampilan sosial anak</strong> adalah kemampuan yang membantu anak berinteraksi dan berkomunikasi dengan orang lain, menjalin pertemanan, meminta bantuan, dan menyelesaikan perbedaan pendapat dengan cara yang tidak melukai. Anak yang terampil secara sosial lebih mudah diterima di kelas, lebih nyaman bermain, dan lebih siap menghadapi dunia yang penuh aturan tak tertulis. Karena itu keterampilan ini perlu dilatih, bukan sekadar ditunggu sampai anak tumbuh dewasa.'),
  p('Banyak orang tua bertanya apa saja contoh keterampilan sosial dan bagaimana melatihnya, terutama untuk anak yang tampak pemalu, mudah bertengkar, atau sulit menangkap isyarat teman. Artikel ini menjelaskan pengertiannya, enam keterampilan sosial yang sering dirumuskan, contoh dalam keseharian, alasan sebagian anak kesulitan, serta cara melatihnya langkah demi langkah di rumah dan sekolah. Rujukan utama adalah ringkasan Wikipedia tentang keterampilan sosial.'),
  toc(s1),
  h2('pengertian', 'Pengertian keterampilan sosial anak'),
  p('Wikipedia mendefinisikan keterampilan sosial sebagai kemampuan apa pun yang memudahkan interaksi dan komunikasi dengan orang lain, tempat aturan dan hubungan sosial dibentuk, disampaikan, dan diubah, baik secara lisan maupun nonlisan. Proses mempelajarinya disebut sosialisasi, dan kekurangannya dapat membuat seseorang terlihat canggung dalam pergaulan. Jadi keterampilan sosial bukan bakat bawaan semata. Ia dipelajari lewat contoh, latihan, dan umpan balik.'),
  p('Sumber yang sama menyebut keterampilan sosial sebagai sarana yang memungkinkan orang berkomunikasi, belajar, meminta bantuan, memenuhi kebutuhan dengan cara yang pantas, bergaul, membangun pertemanan dan hubungan yang sehat, melindungi diri, dan berinteraksi dengan masyarakat secara harmonis. Keterampilan ini juga disebut membangun sifat karakter seperti dapat dipercaya, menghargai, bertanggung jawab, adil, peduli, dan berjiwa warga yang baik.'),
  p('Untuk anak, artinya sederhana: keterampilan sosial adalah kebiasaan kecil yang sering diulang. Menyapa guru, menunggu giliran di perosotan, mengatakan tolong saat butuh bantuan, dan menenangkan diri ketika kalah dalam permainan adalah latihan harian yang pelan-pelan membentuk kemampuan bergaul. Hubungannya dengan keterampilan lain dibahas di ' + a('apa-saja-contoh-life-skills-untuk-anak-abk', 'contoh life skills untuk anak ABK') + '.'),
  h2('enam-keterampilan', 'Enam keterampilan sosial yang sering dirumuskan'),
  p('Wikipedia mengutip enam keterampilan sosial penting yang dirumuskan Employment and Training Administration di Amerika Serikat. Rumusan itu dibuat untuk dunia kerja, tetapi dasarnya relevan untuk anak: koordinasi, bimbingan, negosiasi, bujukan, orientasi layanan, dan kepekaan sosial. Tabel berikut menerjemahkannya ke dalam bahasa anak sehari-hari. Kolom contoh adalah penerapan dari kami, bukan kutipan.'),
  table('Enam keterampilan sosial dan contohnya pada anak', ['Keterampilan', 'Arti menurut rumusan', 'Contoh pada anak'], [
    ['Koordinasi', 'Menyesuaikan tindakan dengan tindakan orang lain', 'Bergantian melempar bola, merapikan mainan bersama'],
    ['Bimbingan', 'Mengajar dan membantu orang lain belajar melakukan sesuatu', 'Menjadi teman belajar, menunjukkan cara memakai gunting kepada adik'],
    ['Negosiasi', 'Berdiskusi untuk mencapai kesepakatan', 'Menentukan siapa yang bermain lebih dulu dengan cara bergantian'],
    ['Bujukan', 'Mengajak orang lain melakukan atau meyakini sesuatu', 'Mengajak teman ikut bermain dengan kalimat yang sopan'],
    ['Orientasi layanan', 'Mencari cara untuk membantu orang lain', 'Membantu teman membawa buku atau membereskan meja'],
    ['Kepekaan sosial', 'Menyadari reaksi orang lain dan menanggapinya dengan pengertian', 'Berhenti menggoda saat teman terlihat tidak nyaman'],
  ]),
  diag(`${IMG}/keterampilan-sosial-anak-enam.webp`, 'Diagram tiga kartu berisi enam keterampilan sosial: koordinasi dan bimbingan, negosiasi dan bujukan, orientasi layanan dan kepekaan sosial', 'Enam keterampilan sosial dalam tiga kartu, mengikuti rumusan yang dikutip Wikipedia.'),
  h2('contoh', 'Contoh keterampilan sosial dalam keseharian'),
  p('Keterampilan sosial tampak paling jelas pada saat anak berinteraksi dengan orang lain tanpa disuruh. Contoh paling dasar adalah menyapa dan menjawab sapaan, melihat ke arah lawan bicara, mengucapkan tolong dan terima kasih, meminta izin sebelum memakai barang orang lain, menunggu giliran, dan berbagi. Contoh lanjutan melibatkan situasi yang lebih rumit, seperti menolak ajakan dengan sopan atau meminta maaf dan memperbaiki keadaan.'),
  dok('16-feb-2026-siswa-abk-menyiapkan-makanan-dibawa-pulang-01', 1200, 900, 'Anak-anak dan pendamping duduk melingkar di lantai rumah sambil menyiapkan makanan bersama', 'Menyiapkan makanan bersama dalam lingkaran: berbagi tugas, menunggu giliran, dan saling membantu adalah latihan sosial yang terjadi alami di kegiatan YUKA.'),
  p('Berikut daftar contoh yang bisa dijadikan target latihan. Pilih satu atau dua yang paling dibutuhkan anak dalam seminggu ini, bukan semuanya sekaligus.'),
  ul([
    '<strong>Memulai.</strong> Menyapa teman, memperkenalkan diri, dan mengajak bermain.',
    '<strong>Mendengarkan.</strong> Menatap pembicara, tidak memotong, dan menanggapi dengan kalimat singkat.',
    '<strong>Bergiliran.</strong> Menunggu giliran dalam permainan dan antrean.',
    '<strong>Berbagi.</strong> Meminjamkan benda, membagi camilan, dan mengembalikan barang yang dipinjam.',
    '<strong>Meminta bantuan.</strong> Mengatakan tolong atau saya butuh bantuan ketika kesulitan.',
    '<strong>Mengelola konflik.</strong> Mengatakan apa yang dirasakan dengan kata-kata, bukan dengan memukul atau berteriak.',
    '<strong>Menerima kekalahan.</strong> Mengucapkan selamat kepada pemenang dan mencoba lagi.',
    '<strong>Menunjukkan kepedulian.</strong> Menanyakan keadaan teman yang sedang sedih atau jatuh.',
  ]),
  h2('kenapa-penting', 'Kenapa keterampilan sosial penting'),
  p('Alasan pertama adalah belajar. Anak yang bisa meminta bantuan dan bekerja sama lebih mudah mengikuti pelajaran kelompok, bertanya kepada guru, dan mengikuti aturan kelas. Alasan kedua adalah kesejahteraan. Pertemanan yang sehat memberi rasa aman, sedangkan kesulitan bergaul yang berlarut-larut dapat membuat anak menarik diri. Wikipedia mencatat bahwa orang yang sedikit mendapat kesempatan bersosialisasi sering kesulitan dengan keterampilan sosialnya, dan itu dapat memicu lingkaran negatif.'),
  p('Alasan ketiga adalah keselamatan. Keterampilan sosial membantu anak mengatakan tidak, mencari orang dewasa yang tepercaya, dan menyampaikan bahwa ia diperlakukan tidak nyaman. Sumber yang kami rujuk menyebut perlindungan diri sebagai salah satu fungsi keterampilan sosial. Pembahasan lebih lanjut tentang perundungan ada di ' + a('anak-abk-dan-bullying-cara-mencegah', 'artikel pencegahan bullying pada anak ABK') + '.'),
  h2('penyebab-sulit', 'Mengapa sebagian anak sulit menguasainya'),
  p('Wikipedia merangkum pandangan Gresham (1998) bahwa kekurangan keterampilan sosial dapat dibagi menjadi tiga: gagal mengenali dan mencerminkan keterampilan sosial, gagal meniru model yang pantas, dan gagal menampilkan perilaku yang dapat diterima pada situasi tertentu sesuai tahap perkembangan dan masa transisi. Dengan bahasa awam, anak mungkin belum tahu apa yang harus dilakukan, belum pernah melihat contoh yang baik, atau tahu tetapi kesulitan melakukannya saat emosinya naik.'),
  p('Penyebabnya bisa beragam. Sumber yang sama menyebut kesulitan sosial berkaitan dengan beberapa kondisi, antara lain gangguan spektrum autisme, ADHD, kecemasan, dan depresi. Hubungannya tidak sederhana dan tidak berarti setiap anak dengan kondisi tersebut mengalaminya. Karena itu, jangan menyimpulkan sendiri. Bila kesulitan sosial berlangsung lama dan mengganggu, minta penilaian dari profesional yang menangani anak.'),
  h2('abk', 'Keterampilan sosial pada anak berkebutuhan khusus'),
  p('Anak berkebutuhan khusus sering membutuhkan latihan sosial yang lebih terstruktur. Isyarat sosial seperti ekspresi wajah, nada suara, dan jarak berdiri tidak selalu mudah dibaca. Anak dengan disabilitas pendengaran mungkin membutuhkan cara komunikasi yang berbeda, dan anak dengan disabilitas intelektual mungkin membutuhkan contoh konkret yang diulang berkali-kali. Pendekatan yang tepat bergantung pada kebutuhan masing-masing anak.'),
  dok('cpao-anak-anak-belajar-memasak-kue-001', 936, 1248, 'Beberapa anak berseragam apron dan topi biru membentuk adonan di atas alas silikon biru di meja kayu dengan pemandangan sawah', 'Kegiatan memasak kue bersama menempatkan anak pada situasi nyata untuk berbagi alat, menunggu bahan, dan saling melihat hasil kerja.'),
  p('Contoh tahapan yang bisa dipakai: mulai dari mengenali emosi sendiri, lalu mengenali emosi orang lain lewat gambar atau cerita, lalu berlatih kalimat pendek dalam situasi terkontrol, dan terakhir mencoba di situasi nyata dengan pendampingan. Pendekatan berbasis cerita dibahas di ' + a('social-story-untuk-anak-autis', 'social story untuk anak autis') + ', sedangkan latihan di rumah dibahas di ' + a('cara-melatih-social-skills-anak-autis-di-rumah', 'cara melatih social skills anak autis di rumah') + '. Untuk dukungan emosi, baca ' + a('cara-mendukung-emosi-anak-berkebutuhan-khusus', 'cara mendukung emosi anak berkebutuhan khusus') + '.'),
  h2('melatih', 'Cara melatih keterampilan sosial langkah demi langkah'),
  p('Prinsip utamanya adalah satu keterampilan pada satu waktu, dalam langkah kecil, dengan contoh yang jelas. Latihan bekerja paling baik ketika dilakukan di situasi yang sungguh dialami anak, bukan hanya di meja belajar. Berikut urutan yang bisa diikuti.'),
  ol([
    '<strong>Pilih satu keterampilan.</strong> Misalnya bergiliran dalam permainan sederhana.',
    '<strong>Pecah menjadi langkah.</strong> Lihat teman, tunggu temanmu selesai, ucapkan giliranku, lalu mulai.',
    '<strong>Contohkan.</strong> Peragakan sambil mengucapkan kalimat pendek yang sama setiap kali.',
    '<strong>Latih dalam permainan.</strong> Mulai dengan satu teman yang sabar dan pendamping di dekat anak.',
    '<strong>Beri umpan balik yang spesifik.</strong> Katakan kamu menunggu giliran dengan sabar, bukan sekadar bagus.',
    '<strong>Kurangi bantuan.</strong> Mundur sedikit demi sedikit, lalu ulang di tempat yang berbeda.',
  ]),
  diag(`${IMG}/keterampilan-sosial-anak-langkah.webp`, 'Diagram empat langkah melatih keterampilan sosial: pilih satu, contohkan, latih bersama, puji dan kurangi bantuan', 'Empat langkah melatih satu keterampilan sosial. Pola ini sama dengan melatih keterampilan hidup lain.'),
  p('Hindari menghukum anak karena kesalahan sosial yang belum ia kuasai. Lebih efektif mengajarkan perilaku pengganti. Misalnya, ganti kalimat jangan rebut dengan ajarkan kalimat boleh pinjam. Untuk anak yang sering membutuhkan penguat, sistem hadiah yang jelas dapat membantu, seperti dibahas di ' + a('token-economy-untuk-anak-abk', 'token economy untuk anak ABK') + '.'),
  h2('kegiatan', 'Kegiatan yang melatih keterampilan sosial'),
  p('Kegiatan kelompok yang punya tujuan bersama adalah tempat latihan terbaik karena anak perlu bekerja sama untuk menyelesaikannya. Contohnya memasak, berkebun, membuat kerajinan, bermain peran, dan karyawisata. Di YUKA, kegiatan memasak dan kunjungan edukasi dipakai sebagai media latihan semacam itu. Panduan karyawisata ada di ' + a('karyawisata-untuk-anak-berkebutuhan-khusus', 'karyawisata untuk anak berkebutuhan khusus') + ', dan ide pertemuan kecil ada di ' + a('play-date-untuk-anak-berkebutuhan-khusus', 'play date untuk anak berkebutuhan khusus') + '.'),
  dok('cpao-siswa-belajar-di-gazebo-062', 936, 1248, 'Beberapa anak dan pendamping berseragam merah muda duduk mengelilingi meja kayu di gazebo terbuka dengan latar sawah', 'Duduk melingkar dalam kegiatan kelompok: anak belajar saling menunggu, menyapa, dan berbagi perhatian dengan pendamping.'),
  p('Bermain bersama kakak atau adik juga latihan yang sangat baik. Bila ada saudara, libatkan ia sebagai teman bermain dengan aturan yang jelas. Peran saudara dibahas di ' + a('sibling-anak-berkebutuhan-khusus', 'saudara kandung anak berkebutuhan khusus') + '. Untuk anak yang butuh teman belajar di sekolah, sistem teman sebaya dibahas di ' + a('buddy-system-untuk-anak-abk-di-sekolah', 'buddy system di sekolah') + ' dan ' + a('peer-tutoring-di-kelas-inklusi', 'peer tutoring di kelas inklusi') + '.'),
  h2('sekolah-dan-rumah', 'Peran rumah dan sekolah'),
  p('Rumah adalah tempat anak pertama kali berlatih. Orang tua dapat membuat rutinitas yang melatih bergiliran, makan bersama, dan menyampaikan perasaan. Sekolah memperluas latihan itu ke dunia teman sebaya. Kerja sama keduanya penting: bila guru melatih kalimat tertentu, rumah bisa memakai kalimat yang sama supaya anak tidak bingung. Pengelolaan kelas yang mendukung keterampilan sosial dibahas di ' + a('classroom-management-kelas-inklusi', 'classroom management kelas inklusi') + '.'),
  p('Terakhir, ingat bahwa keterampilan sosial berkembang pada kecepatan yang berbeda. Rayakan kemajuan kecil, jangan membandingkan anak dengan anak lain, dan tetap sabar ketika anak mundur sebentar. Bila kamu ingin pandangan yang lebih luas tentang kemandirian, lihat ' + a('bagaimana-cara-terbaik-untuk-mengajarkan-kemandirian-kepada-anak-berkebutuhan-kh', 'cara terbaik mengajarkan kemandirian kepada anak berkebutuhan khusus') + ' dan ' + a('empati-pada-anak-berkebutuhan-khusus', 'empati pada anak berkebutuhan khusus') + '.'),
  h2('faq', 'Pertanyaan yang sering diajukan'),
  faqBlock(f1),
];

articles.push({
  slug: 'apa-itu-keterampilan-sosial-anak',
  titleTag: 'Apa Itu Keterampilan Sosial Anak? Contoh dan Cara Melatihnya | YUKA',
  metaDesc: 'Apa itu keterampilan sosial anak dan apa saja contohnya: enam keterampilan sosial, contoh sehari-hari, alasan sebagian anak sulit menguasainya, serta cara melatihnya langkah demi langkah untuk anak dan anak berkebutuhan khusus.',
  keywords: 'apa itu keterampilan sosial anak, apa saja contoh keterampilan sosial, melatih keterampilan sosial anak, social skills anak abk, kemampuan bergaul anak',
  ogTitle: 'Apa Itu Keterampilan Sosial Anak?',
  ogDesc: 'Pengertian, enam keterampilan sosial, contoh sehari-hari, dan cara melatihnya langkah demi langkah untuk anak dan anak berkebutuhan khusus.',
  h1: 'Apa Itu Keterampilan Sosial Anak? Contoh dan Cara Melatihnya',
  crumb: 'Keterampilan Sosial Anak',
  category: 'Pendidikan',
  datePublished: '2026-12-09T08:00:00+07:00', dateModified: '2026-12-09T08:00:00+07:00',
  dateDisplay: '9 Desember 2026', readTime: '13 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${DOK}/cpao-anak-anak-kelas-memasak-foto-bersama-079.webp`, w: 1248, h: 936,
    alt: 'Rombongan anak berapron dan bertopi biru berdiri berjajar bersama pendamping di depan sebuah bangunan dalam kegiatan kelas memasak',
    caption: 'Foto bersama setelah kelas memasak. Kegiatan berkelompok seperti ini memberi anak banyak kesempatan berlatih menyapa, bergiliran, dan bekerja sama.',
    credit: KREDIT_DOK,
  },
  bodyHtml: b1.join('\n'), faq: f1,
  related: [
    { href: '/artikel/apa-saja-contoh-life-skills-untuk-anak-abk', title: 'Contoh Life Skills untuk Anak ABK', desc: 'Sepuluh life skills dan cara melatihnya bertahap.' },
    { href: '/artikel/cara-melatih-social-skills-anak-autis-di-rumah', title: 'Melatih Social Skills di Rumah', desc: 'Latihan sosial sehari-hari untuk anak autis.' },
    { href: '/artikel/buddy-system-untuk-anak-abk-di-sekolah', title: 'Buddy System di Sekolah', desc: 'Teman sebaya sebagai pendamping di kelas.' },
  ],
  tags: ['KeterampilanSosial', 'AnakABK', 'Kemandirian'],
  sources: [
    { url: URL_SOCIAL, label: 'Wikipedia: Social skills (definisi, enam keterampilan sosial, penyebab kekurangan)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 5 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan diagnosis atau pengganti penilaian psikolog anak.',
});

// ---------------------------------------------------------------------------
// Artikel 2: 4 tahap perkembangan menurut Piaget (10 Des 2026)
// ---------------------------------------------------------------------------
const s2 = [
  ['siapa-piaget', 'Siapa Piaget dan apa isi teorinya'],
  ['empat-tahap', 'Empat tahap perkembangan kognitif sekilas'],
  ['sensorimotor', 'Tahap sensorimotor'],
  ['praoperasional', 'Tahap praoperasional'],
  ['operasional-konkret', 'Tahap operasional konkret'],
  ['operasional-formal', 'Tahap operasional formal'],
  ['belajar-mengajar', 'Penerapan di kelas dan di rumah'],
  ['abk', 'Catatan untuk anak berkebutuhan khusus'],
  ['kritik', 'Keterbatasan teori'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const f2 = [
  { q: 'Apa saja 4 tahap perkembangan menurut Piaget?', a: 'Empat tahap perkembangan kognitif menurut Jean Piaget adalah sensorimotor (sejak lahir sampai anak memperoleh bahasa), praoperasional (sekitar usia 2 sampai 7 tahun), operasional konkret (sekitar 7 sampai 11 tahun), dan operasional formal (mulai sekitar 11 tahun dan mantap sekitar 14 sampai 15 tahun).' },
  { q: 'Siapa Jean Piaget?', a: 'Jean Piaget (1896 sampai 1980) adalah psikolog perkembangan asal Swiss. Ia terkenal dengan teori perkembangan kognitif yang menyatakan bahwa anak berpikir secara berbeda pada usia yang berbeda, bukan sekadar mengetahui lebih sedikit daripada orang dewasa.' },
  { q: 'Apa itu object permanence?', a: 'Object permanence adalah pemahaman bahwa benda tetap ada meskipun tidak terlihat atau tidak terdengar. Menurut ringkasan Wikipedia, ini salah satu pencapaian terpenting pada tahap sensorimotor. Permainan cilukba menarik bagi bayi yang belum sepenuhnya memahaminya.' },
  { q: 'Apa yang dimaksud egosentris pada tahap praoperasional?', a: 'Egosentris berarti anak belum mampu membedakan sudut pandangnya sendiri dari sudut pandang orang lain. Anak bukan sengaja egois. Ia memang masih kesulitan membayangkan bagaimana sesuatu terlihat atau terasa bagi orang lain, seperti pada eksperimen tiga gunung yang dijelaskan Piaget.' },
  { q: 'Apa itu konservasi dalam teori Piaget?', a: 'Konservasi adalah pemahaman bahwa mengubah penampilan suatu benda tidak mengubah sifat dasarnya. Contohnya, air yang dituang ke gelas yang lebih tinggi dan sempit tetap jumlahnya sama. Anak yang lebih muda dari tujuh atau delapan tahun biasanya mengira gelas yang lebih tinggi berisi lebih banyak.' },
  { q: 'Apakah semua anak melewati tahap pada usia yang sama?', a: 'Tidak persis. Usia pada tiap tahap adalah perkiraan. Wikipedia mencatat bahwa teori ini mengandaikan tahap yang tajam, padahal perkembangan lebih berkesinambungan, dan Piaget sendiri mengakui keterbatasan itu. Karena itu gunakan tahap sebagai panduan, bukan patokan kaku.' },
  { q: 'Bagaimana teori Piaget dipakai pada anak berkebutuhan khusus?', a: 'Teori ini tidak dirancang khusus untuk anak berkebutuhan khusus. Guru dan terapis bisa memakainya sebagai peta umum cara anak berpikir, lalu menyesuaikan tugas dengan tahap berpikir anak yang sebenarnya, bukan semata usia kalendernya. Penilaian individual tetap yang paling menentukan.' },
  { q: 'Apa contoh penerapan teori Piaget di kelas?', a: 'Contohnya memberi benda nyata untuk dipegang pada anak usia SD awal, memakai pertanyaan dan eksperimen sederhana agar anak menemukan jawabannya sendiri, dan menggunakan contoh konkret sebelum konsep abstrak. Wikipedia mencatat metode tanya jawab dan pembelajaran berbasis penyelidikan berkembang dari gagasan Piaget.' },
];

addDiagram(`${IMG}/tahap-perkembangan-piaget-empat.webp`, svg.flow('Empat tahap menurut Piaget', 'Usia adalah perkiraan, bukan patokan kaku', [
  { h: 'Sensorimotor', d: 'Sejak lahir sampai bahasa muncul. Belajar lewat indra dan gerak, termasuk memahami benda yang tetap ada.' },
  { h: 'Praoperasional', d: 'Sekitar 2 sampai 7 tahun. Bermain pura-pura dan berpikir dengan simbol, tetapi masih egosentris.' },
  { h: 'Operasional konkret', d: 'Sekitar 7 sampai 11 tahun. Berpikir logis tentang benda dan kejadian nyata, memahami konservasi.' },
  { h: 'Operasional formal', d: 'Mulai sekitar 11 tahun. Mampu berpikir abstrak, hipotesis, dan menalar apa yang mungkin terjadi.' },
]));
addDiagram(`${IMG}/tahap-perkembangan-piaget-kelas.webp`, svg.grid('Menyesuaikan tugas dengan cara berpikir anak', 'Penerapan praktis (rangkuman YUKA dari konsep Piaget)', ['Tahap', 'Yang membantu', 'Yang sebaiknya dihindari'], [
  ['Sensorimotor', 'Benda untuk dipegang, suara, dan gerak', 'Penjelasan panjang lewat kata-kata'],
  ['Praoperasional', 'Bermain peran, gambar, kalimat pendek', 'Tuntutan melihat dari sudut pandang orang lain'],
  ['Operasional konkret', 'Benda nyata, eksperimen, contoh langkah demi langkah', 'Soal yang sangat abstrak tanpa contoh'],
  ['Operasional formal', 'Diskusi, hipotesis, dan pertanyaan bagaimana jika', 'Hanya menghafal tanpa alasan'],
], [260, 460, 396]));

const b2 = [
  p('<strong>Empat tahap perkembangan menurut Piaget</strong> adalah sensorimotor, praoperasional, operasional konkret, dan operasional formal. Jean Piaget, psikolog asal Swiss, mengamati bahwa anak dari usia berbeda membuat jenis kesalahan yang berbeda ketika memecahkan masalah. Ia menyimpulkan bahwa perbedaan itu bukan soal jumlah pengetahuan, melainkan kualitas cara berpikir yang berubah seiring bertambahnya usia dan pengalaman.'),
  p('Banyak orang tua dan guru mencari penjelasan apa saja empat tahapan perkembangan anak karena ingin tahu apakah tugas belajar sudah sesuai dengan cara anak berpikir. Artikel ini menjelaskan empat tahap itu dengan bahasa sederhana, contoh sehari-hari, penerapannya di rumah dan kelas, catatan untuk anak berkebutuhan khusus, serta keterbatasan teorinya. Rujukan utama adalah ringkasan Wikipedia tentang teori perkembangan kognitif Piaget.'),
  toc(s2),
  h2('siapa-piaget', 'Siapa Piaget dan apa isi teorinya'),
  p('Menurut Wikipedia, Jean Piaget (1896 sampai 1980) adalah psikolog perkembangan Swiss. Pada 1919, saat bekerja di Alfred Binet Laboratory School di Paris, ia tertarik pada kenyataan bahwa anak dari usia berbeda membuat kesalahan yang berbeda ketika memecahkan masalah. Ia percaya perbedaan itu muncul karena kualitas, bukan jumlah, kecerdasan mereka.'),
  p('Bagi Piaget, perkembangan kognitif adalah penataan ulang proses mental secara bertahap, akibat kematangan biologis dan pengalaman lingkungan. Ia juga menekankan dua proses: asimilasi, yaitu memasukkan hal baru ke dalam pola pikir yang sudah ada, dan akomodasi, yaitu mengubah pola pikir saat hal baru tidak cocok. Keduanya bekerja bergantian ketika anak belajar.'),
  p('Teori ini berpengaruh besar pada dunia pendidikan. Wikipedia mencatat bahwa kelas yang berpusat pada anak dan pendidikan terbuka menerapkan gagasan Piaget secara langsung. Namun teori ini bukan satu-satunya cara memahami perkembangan anak. Pandangan tentang ragam kecerdasan dapat dibaca di ' + a('kecerdasan-majemuk', 'kecerdasan majemuk') + '.'),
  h2('empat-tahap', 'Empat tahap perkembangan kognitif sekilas'),
  p('Piaget mengusulkan empat tahap untuk menggambarkan perkembangan kognitif anak. Tiap tahap menggambarkan kelompok usia tertentu dan cara berpikir yang khas. Tabel berikut meringkasnya. Usia adalah perkiraan yang dikutip dari ringkasan Wikipedia.'),
  table('Ringkasan empat tahap perkembangan kognitif menurut Piaget', ['Tahap', 'Usia perkiraan', 'Ciri utama'], [
    ['Sensorimotor', 'Sejak lahir sampai bahasa muncul', 'Belajar lewat indra dan gerak; memahami bahwa benda tetap ada meski tak terlihat'],
    ['Praoperasional', 'Sekitar 2 sampai 7 tahun', 'Bermain simbolik dan pura-pura; berpikir egosentris; belum menguasai logika konkret'],
    ['Operasional konkret', 'Sekitar 7 sampai 11 tahun', 'Menggunakan logika untuk benda dan kejadian nyata; memahami konservasi'],
    ['Operasional formal', 'Mulai sekitar 11 tahun, mantap sekitar 14 sampai 15 tahun', 'Berpikir abstrak, hipotetis, dan deduktif'],
  ]),
  diag(`${IMG}/tahap-perkembangan-piaget-empat.webp`, 'Diagram empat langkah tahap perkembangan Piaget dari sensorimotor sampai operasional formal beserta perkiraan usia', 'Empat tahap Piaget dalam satu alur. Usia pada tiap tahap hanyalah perkiraan.'),
  h2('sensorimotor', 'Tahap sensorimotor'),
  p('Tahap pertama berlangsung sejak lahir sampai anak memperoleh bahasa. Pada tahap ini bayi membangun pemahaman tentang dunia dengan memadukan pengalaman dari indra, seperti penglihatan dan pendengaran, dengan interaksi fisik terhadap benda, misalnya menggenggam, mengisap, dan melangkah. Perkembangannya bergerak dari tindakan refleks saat lahir menuju awal pemikiran simbolik di akhir tahap.'),
  p('Pencapaian terpenting pada tahap ini adalah object permanence, yaitu pemahaman bahwa benda tetap ada walaupun tidak terlihat atau terdengar. Permainan cilukba menarik bagi bayi yang belum sepenuhnya memahaminya, karena wajah yang tiba-tiba hilang dan muncul terasa mengejutkan. Menjelang akhir tahap ini, anak memiliki rasa yang tetap tentang dirinya dan benda, lalu cepat kehilangan minat pada cilukba. Piaget membagi tahap ini menjadi enam subtahap.'),
  p('Untuk orang tua, artinya sederhana: bayi belajar lewat tubuhnya. Berikan benda aman yang bisa dipegang, diguncang, dan dijatuhkan, sambil bicara pelan. Stimulasi gerak yang berkaitan dibahas di ' + a('milestone-motorik-kasar-anak-0-12-bulan', 'milestone motorik kasar anak 0 sampai 12 bulan') + '.'),
  h2('praoperasional', 'Tahap praoperasional'),
  p('Menurut Piaget, tahap ini dimulai menjelang akhir tahun kedua, ketika anak mulai belajar bicara, dan berlangsung sampai sekitar usia tujuh tahun. Anak belum memahami logika konkret dan belum dapat memanipulasi informasi secara mental. Namun bermain dan berpura-pura meningkat pesat. Contohnya biji dadu dianggap camilan, kertas dianggap piring, dan kotak dianggap meja.'),
  dok('21-jan-2026-keluarga-belajar-bersama-dirumah-003', 1209, 907, 'Anak-anak dan pendamping duduk di lantai teras rumah tradisional dengan meja lipat kecil, buku, dan alat tulis', 'Belajar bersama di teras rumah dengan meja lipat kecil. Suasana akrab dan benda nyata membantu anak yang berpikir lewat pengalaman langsung.'),
  p('Tahap ini terbagi dua. Pada subtahap fungsi simbolik, sekitar usia dua sampai empat tahun, anak dapat berpikir dalam gambar dan simbol, tetapi belum dapat mengubah informasi secara logis. Pada subtahap pemikiran intuitif, sekitar empat sampai tujuh tahun, rasa ingin tahu memuncak dan anak sering bertanya mengapa. Anak mulai berpikir lebih logis, tetapi belum bisa menjelaskan alasannya.'),
  p('Dua ciri yang sering dikutip adalah egosentrisme dan kesulitan konservasi. Egosentrisme berarti anak sulit membedakan sudut pandangnya dari sudut pandang orang lain. Dalam eksperimen tiga gunung Piaget dan Inhelder, anak menggambarkan apa yang terlihat dari tempat duduknya, apa pun posisi boneka yang ditanyakan. Dalam tugas konservasi, anak yang lebih muda dari tujuh atau delapan tahun biasanya mengira gelas tinggi dan sempit berisi lebih banyak air walaupun jumlahnya sama.'),
  p('Pemikiran praoperasional juga ditandai pola sebab akibat yang khas. Wikipedia menyebut animisme, yaitu keyakinan bahwa benda mati punya sifat hidup, misalnya trotoar marah karena anak jatuh. Ada pula artifisialisme, yaitu keyakinan bahwa gejala alam dibuat manusia, misalnya hari berangin karena ada yang meniup keras. Ini bukan kesalahan yang perlu dimarahi. Anak sedang berpikir dengan cara yang sesuai tahapnya.'),
  h2('operasional-konkret', 'Tahap operasional konkret'),
  p('Tahap ketiga terjadi sekitar usia tujuh sampai sebelas tahun dan ditandai penggunaan logika yang tepat. Proses berpikir anak menjadi lebih matang dan mirip orang dewasa. Anak mulai menyelesaikan masalah dengan lebih logis, tetapi pemikiran abstrak dan hipotetis belum berkembang, sehingga anak hanya dapat memecahkan masalah yang berkaitan dengan benda atau kejadian konkret.'),
  p('Pada tahap ini anak mempelajari aturan seperti konservasi dan dapat memakai penalaran induktif, yaitu menarik kesimpulan umum dari pengamatan. Sebaliknya, penalaran deduktif, yaitu memakai prinsip umum untuk memprediksi hasil, masih sulit. Wikipedia memberi contoh: anak paham bahwa A lebih banyak dari B dan B lebih banyak dari C, tetapi mungkin kesulitan menyimpulkan A lebih banyak dari C tanpa bantuan benda nyata.'),
  dok('cocopandan-lemon-anak-bermain-eksperimen-sains-rumah-008', 936, 1248, 'Seorang anak berbaju merah memeras jeruk lemon ke dalam gelas bening di teras rumah dengan bantuan pendamping', 'Eksperimen sederhana dengan jeruk lemon dan gelas: belajar dari benda nyata, sesuai cara berpikir anak pada tahap operasional konkret.'),
  p('Implikasinya jelas untuk guru dan orang tua: pada usia SD, anak belajar paling baik dari benda nyata, percobaan kecil, dan contoh yang dikerjakan langkah demi langkah. Pelajaran matematika yang menggunakan benda, atau pelajaran bahasa yang memakai cerita dari kehidupan anak, lebih mudah dicerna daripada penjelasan abstrak. Panduan penyesuaian materi ada di ' + a('modifikasi-materi-pelajaran-matematika-untuk-abk', 'modifikasi materi matematika untuk ABK') + ' dan ' + a('metode-multisensori-untuk-anak-belajar-membaca', 'metode multisensori untuk belajar membaca') + '.'),
  h2('operasional-formal', 'Tahap operasional formal'),
  p('Tahap terakhir dimulai sekitar usia sebelas tahun dan mantap sekitar empat belas sampai lima belas tahun, pada masa remaja awal sampai pertengahan. Kecerdasan ditunjukkan lewat penggunaan simbol yang berkaitan dengan konsep abstrak. Remaja mampu berpikir hipotetis dan deduktif, membayangkan apa yang akan terjadi jika suatu hal berbeda, dan menimbang akibat dari pilihan.'),
  p('Wikipedia menyebut kemampuan metakognisi, yaitu berpikir tentang cara berpikir, yang memungkinkan remaja dan orang dewasa menalar proses berpikirnya dan memantaunya. Kemampuan ini penting untuk sains dan matematika. Remaja yang tidak diberi ruang berpikir abstrak dapat terus bergantung pada contoh konkret. Persiapan transisi pelajaran dan sekolah dibahas di ' + a('transisi-anak-abk-dari-sd-ke-smp', 'transisi anak ABK dari SD ke SMP') + '.'),
  h2('belajar-mengajar', 'Penerapan di kelas dan di rumah'),
  p('Wikipedia mencatat bahwa berbagai metode pengajaran dikembangkan dari gagasan Piaget, yaitu pertanyaan dan pembelajaran berbasis penyelidikan yang membantu anak menghadapi kontradiksi terhadap skema yang sudah mereka miliki. Sumber itu juga menyebut anak lebih terbantu oleh contoh tampilan yang satu tahap di atas tingkat perkembangannya, dibanding yang lebih rendah atau dua tahap atau lebih di atasnya. Berikut ringkasan praktis dari kami.'),
  diag(`${IMG}/tahap-perkembangan-piaget-kelas.webp`, 'Tabel empat tahap Piaget dengan kolom hal yang membantu dan hal yang sebaiknya dihindari untuk tiap tahap', 'Menyesuaikan tugas dengan cara berpikir anak. Ini rangkuman praktis dari kami, bukan kutipan Piaget.'),
  ul([
    '<strong>Mulai dari yang nyata.</strong> Sebelum konsep, tunjukkan benda, gambar, atau pengalaman.',
    '<strong>Beri waktu menemukan.</strong> Ajukan pertanyaan terbuka dan biarkan anak mencoba sebelum diberi jawaban.',
    '<strong>Naik satu langkah.</strong> Tantang anak sedikit di atas kemampuannya, bukan jauh melampauinya.',
    '<strong>Ulangi dengan variasi.</strong> Konsep yang sama diperkenalkan lewat beberapa konteks.',
    '<strong>Bahas kesalahan.</strong> Kesalahan sering menunjukkan cara berpikir anak yang perlu dipahami, bukan sekadar dikoreksi.',
  ]),
  p('Di rumah, orang tua bisa memakai prinsip yang sama: membiarkan anak membantu memasak untuk belajar takaran, bermain peran untuk melatih sudut pandang, atau mengamati hujan untuk belajar sebab akibat. Pembelajaran dengan strategi serupa dibahas di ' + a('diferensiasi-pembelajaran-untuk-anak-abk', 'diferensiasi pembelajaran untuk anak ABK') + ' dan ' + a('universal-design-for-learning-udl-abk', 'Universal Design for Learning') + '.'),
  h2('abk', 'Catatan untuk anak berkebutuhan khusus'),
  p('Teori Piaget bersifat umum dan tidak disusun khusus untuk anak berkebutuhan khusus. Anak dengan disabilitas intelektual, gangguan perkembangan, atau gangguan sensorik bisa melewati tahap pada waktu dan cara yang berbeda. Karena itu, jangan memutuskan tingkat tugas hanya berdasarkan usia kalender. Pertimbangkan cara anak benar-benar berpikir dan bermain hari ini, sesuai hasil asesmen dari guru pendidikan khusus atau psikolog anak.'),
  dok('21-jan-2026-anak-anak-belajar-di-rumah-002', 1209, 907, 'Beberapa anak dan remaja belajar di lantai ruang kelas lapang dengan meja lipat rendah, buku, dan alat tulis', 'Belajar bersama di ruang kelas lapang. Tugas yang sesuai cara berpikir anak lebih penting daripada usia di kartu pelajar.'),
  p('Dalam praktik, guru pendidikan khusus sering memadukan tahap berpikir dengan tujuan fungsional yang jelas, lalu menyusunnya dalam program individual. Contoh perancangannya ada di ' + a('program-pembelajaran-individual', 'program pembelajaran individual') + ', dan cara menilai kemajuan ada di ' + a('mengukur-kemajuan-belajar-anak-disabilitas-intelektual', 'mengukur kemajuan belajar anak disabilitas intelektual') + '. Kemajuan bermain anak dibahas di ' + a('tahapan-perkembangan-bermain-anak-abk', 'tahapan perkembangan bermain anak ABK') + '.'),
  h2('kritik', 'Keterbatasan teori'),
  p('Wikipedia mencatat bahwa teori Piaget punya keterbatasan yang diakui Piaget sendiri. Misalnya, teori ini mendukung tahap yang tajam padahal perkembangan lebih berkesinambungan. Karena itu, usia di tiap tahap sebaiknya dipahami sebagai perkiraan. Anak yang tampak berada di tahap tertentu pada satu tugas bisa tampak berada di tahap lain pada tugas yang berbeda.'),
  p('Penggunaan teori ini yang paling sehat adalah sebagai peta kasar, bukan vonis. Pakailah untuk menyusun tugas yang masuk akal, lalu amati anak secara langsung. Bila ada kekhawatiran tentang perkembangan anak, konsultasikan dengan dokter anak atau psikolog anak, dan lihat juga ' + a('langkah-langkah-deteksi-dini-tumbuh-kembang-anak', 'langkah deteksi dini tumbuh kembang anak') + '. Artikel ini informasi umum, bukan diagnosis.'),
  h2('faq', 'Pertanyaan yang sering diajukan'),
  faqBlock(f2),
];

articles.push({
  slug: 'apa-saja-4-tahap-perkembangan-menurut-piaget',
  titleTag: 'Apa Saja 4 Tahap Perkembangan Menurut Piaget? Penjelasan dan Contoh | YUKA',
  metaDesc: 'Apa saja 4 tahap perkembangan menurut Piaget: sensorimotor, praoperasional, operasional konkret, dan operasional formal, lengkap dengan usia, contoh, penerapan di kelas, dan catatan untuk anak berkebutuhan khusus.',
  keywords: 'apa saja 4 tahap perkembangan menurut piaget, 4 tahapan perkembangan anak, tahap perkembangan kognitif piaget, sensorimotor praoperasional operasional konkret, teori piaget abk',
  ogTitle: 'Apa Saja 4 Tahap Perkembangan Menurut Piaget?',
  ogDesc: 'Empat tahap Piaget dengan usia, contoh, penerapan di kelas, dan catatan untuk anak berkebutuhan khusus.',
  h1: 'Apa Saja 4 Tahap Perkembangan Menurut Piaget? Penjelasan dan Contohnya',
  crumb: 'Tahap Perkembangan Piaget',
  category: 'Pendidikan',
  datePublished: '2026-12-10T08:00:00+07:00', dateModified: '2026-12-10T08:00:00+07:00',
  dateDisplay: '10 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${DOK}/21-jan-2026-anak-anak-belajar-di-rumah-002.webp`, w: 1209, h: 907,
    alt: 'Anak-anak dan remaja belajar bersama di lantai ruang kelas lapang dengan meja lipat rendah dan buku terbuka',
    caption: 'Belajar bersama di ruang kelas Sekolah Inklusi Taruna Imani. Cara belajar yang tepat bergantung pada cara anak berpikir saat ini.',
    credit: KREDIT_DOK,
  },
  bodyHtml: b2.join('\n'), faq: f2,
  related: [
    { href: '/artikel/diferensiasi-pembelajaran-untuk-anak-abk', title: 'Diferensiasi Pembelajaran', desc: 'Menyesuaikan tugas dengan kebutuhan tiap anak.' },
    { href: '/artikel/tahapan-perkembangan-bermain-anak-abk', title: 'Tahapan Bermain Anak ABK', desc: 'Perkembangan bermain dan cara mendampinginya.' },
    { href: '/artikel/kecerdasan-majemuk', title: 'Kecerdasan Majemuk', desc: 'Ragam kecerdasan dan penerapannya.' },
  ],
  tags: ['TeoriPiaget', 'PerkembanganAnak', 'PendidikanInklusif'],
  sources: [
    { url: URL_PIAGET, label: 'Wikipedia: Piaget\'s theory of cognitive development (empat tahap, usia, konservasi, egosentrisme, kritik)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 5 Desember 2026. Artikel ini informasi umum, bukan diagnosis atau pengganti penilaian psikolog anak.',
});

module.exports = { p, h2, toc, ext, table, ul, ol, a, faqBlock, fig, dok, diag, svg, ROOT, IMG, DOK, KREDIT_DOK, articleDir, imgPath, diagrams, addDiagram, articles, renderArticlePage };
