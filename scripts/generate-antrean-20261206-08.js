'use strict';
/*
 * Generator artikel antrean 6 sampai 8 Desember 2026 (cycle #110 antrean, situs Yuka).
 *
 * Keyword dari sheet Keyword Data proyek (tab "Riset Keyword Batch 4", status Planned):
 *   6 Des: "apa itu aksesibilitas pendidikan" (baris 26), "apa arti aksesibilitas dalam pendidikan" (baris 17)
 *   7 Des: "apa saja contoh life skills" (baris 44)
 *   8 Des: "anggaran pendidikan khusus" (baris 16)
 *
 * Sumber utama: teks resmi UU 8/2016, PP 13/2020, Permendikdasmen 8/2026 (diunduh dari peraturan.go.id
 * dan dibaca pasal demi pasal), serta ringkasan 10 life skills WHO.
 * Foto: foto asli Dokumentasi YUKA (milik yayasan). Diagram SVG dari scripts/lib/diagram-svg.js. Nol gambar AI.
 *
 *   node scripts/generate-antrean-20261206-08.js --prepare   # tulis SVG diagram
 *   node scripts/generate-antrean-20261206-08.js --raster    # SVG -> WebP (sharp)
 *   node scripts/generate-antrean-20261206-08.js [slug]      # render artikel/*.html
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
const a = (slug, text) => `<a href="/artikel/${slug}">${text}</a>`;
const faqBlock = (faq) => faq.map((f) => `<h3>${f.q}</h3>${p(f.a)}`).join('\n');

const URL_UU8 = 'https://peraturan.go.id/files/uu8-2016bt.pdf';
const URL_PP13 = 'https://peraturan.go.id/files/pp13-2020bt.pdf';
const URL_PERMEN8 = 'https://peraturan.go.id/files/Permendikdasmen-no-8-tahun-2026.pdf';
const URL_WHO = 'https://en.wikipedia.org/wiki/Life_skills-based_education';

const diagrams = {};
const addDiagram = (file, markup) => { diagrams[file] = markup; };
const articles = [];

// ---------------------------------------------------------------------------
// Artikel 1: aksesibilitas pendidikan (6 Des 2026)
// ---------------------------------------------------------------------------
const s1 = [
  ['pengertian', 'Pengertian aksesibilitas pendidikan'],
  ['aksesibilitas-vs-akomodasi', 'Aksesibilitas dan akomodasi yang layak'],
  ['dasar-hukum', 'Dasar hukum di Indonesia'],
  ['bentuk', 'Bentuk akomodasi menurut ragam disabilitas'],
  ['fisik-dan-lingkungan', 'Aksesibilitas fisik dan lingkungan sekolah'],
  ['pembelajaran', 'Aksesibilitas dalam pembelajaran dan penilaian'],
  ['uld', 'Unit Layanan Disabilitas'],
  ['orang-tua', 'Langkah praktis untuk orang tua'],
  ['sekolah', 'Langkah praktis untuk sekolah'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const f1 = [
  { q: 'Apa itu aksesibilitas pendidikan?', a: 'Aksesibilitas pendidikan adalah kemudahan yang disediakan agar peserta didik penyandang disabilitas bisa masuk, bergerak, memahami, dan mengikuti proses belajar di sekolah. Definisi umum aksesibilitas dalam UU 8/2016 Pasal 1 angka 8 adalah kemudahan yang disediakan untuk penyandang disabilitas guna mewujudkan kesamaan kesempatan. Di sekolah, kemudahan itu mencakup bangunan, materi, cara mengajar, cara menilai, dan dukungan orang.' },
  { q: 'Apa arti aksesibilitas dalam pendidikan secara sederhana?', a: 'Artinya tidak ada anak yang tertahan di pintu karena sekolah tidak siap. Anak yang memakai kursi roda perlu jalan masuk tanpa anak tangga, anak tuna netra perlu materi yang bisa dibaca dengan cara lain, anak tuna rungu perlu komunikasi yang bisa ditangkap, dan anak dengan disabilitas intelektual perlu target belajar yang sesuai kemampuannya.' },
  { q: 'Apa bedanya aksesibilitas dengan akomodasi yang layak?', a: 'Aksesibilitas bersifat umum dan menyasar semua penyandang disabilitas, misalnya bidang miring di gerbang sekolah. Akomodasi yang layak bersifat individual, yaitu modifikasi dan penyesuaian yang tepat dan diperlukan untuk satu peserta didik, misalnya tambahan waktu ujian. UU 8/2016 Pasal 18 menyebut akomodasi yang layak sebagai bentuk aksesibilitas bagi individu, jadi keduanya saling melengkapi.' },
  { q: 'Siapa yang wajib menyediakan akomodasi yang layak di sekolah?', a: 'Menurut PP 13/2020 Pasal 8, penyedia akomodasi yang layak adalah lembaga penyelenggara pendidikan, dan lembaga yang sudah difasilitasi pemerintah pusat atau daerah wajib menyediakannya. Pasal 3 sekaligus mewajibkan pemerintah pusat dan daerah memfasilitasi lembaga tersebut. Jadi tanggung jawabnya dibagi dua: sekolah menyediakan, pemerintah memfasilitasi.' },
  { q: 'Apakah ada sanksi bagi sekolah yang tidak menyediakan akomodasi?', a: 'Ada. UU 8/2016 Pasal 43 ayat (3) menyebut penyelenggara pendidikan yang tidak menyediakan akomodasi yang layak dikenai sanksi administratif berupa teguran tertulis, penghentian kegiatan pendidikan, pembekuan izin, dan pencabutan izin penyelenggaraan pendidikan. Tata cara pemberian sanksinya diatur lebih lanjut dalam peraturan pemerintah.' },
  { q: 'Apakah anak harus punya surat dokter untuk mendapat akomodasi?', a: 'Untuk afirmasi seleksi masuk, PP 13/2020 merujuk pada keterangan dokter atau dokter spesialis. Pasal 9 ayat (4) sampai (7) juga menyebut ragam disabilitas ditetapkan tenaga medis dan dapat dibuktikan dengan kartu penyandang disabilitas dari kementerian di bidang sosial. Cara mengurusnya bisa dibaca di artikel kami tentang ' + a('bagaimana-cara-membuat-kartu-disabilitas', 'cara membuat kartu disabilitas') + '.' },
  { q: 'Apa itu Unit Layanan Disabilitas dan apa gunanya bagi orang tua?', a: 'Unit Layanan Disabilitas (ULD) adalah bagian dari institusi yang berfungsi sebagai penyedia layanan dan fasilitas untuk penyandang disabilitas. Di tingkat dasar dan menengah, PP 13/2020 Pasal 24 memberinya fungsi seperti pelatihan guru, pendampingan peserta didik, penyediaan media pembelajaran dan alat bantu, deteksi dan intervensi dini, serta layanan konsultasi. Orang tua bisa menghubungi ULD untuk berkonsultasi.' },
  { q: 'Apakah sekolah swasta juga wajib menyediakan aksesibilitas?', a: 'PP 13/2020 Pasal 1 angka 5 mendefinisikan lembaga penyelenggara pendidikan sebagai satuan pendidikan yang diselenggarakan oleh pemerintah pusat, pemerintah daerah, dan masyarakat. Karena sekolah swasta termasuk penyelenggara dari masyarakat, ketentuan penyediaan akomodasi yang layak berlaku juga bagi mereka, dengan pemerintah memfasilitasi secara bertahap.' },
];

addDiagram(`${IMG}/aksesibilitas-pendidikan-ragam.webp`, svg.cards('Akomodasi menurut ragam disabilitas', 'Contoh bentuk dalam PP 13/2020 Pasal 11 sampai 15', [
  { h: 'Fisik dan netra', items: ['Bidang miring atau lift (Pasal 11)', 'Denah timbul sekolah (Pasal 14)', 'Materi braille atau soft copy (Pasal 14)', 'Tambahan waktu ujian minimal 50 persen untuk format braille atau dibacakan'] },
  { h: 'Rungu, wicara, intelektual, mental', items: ['Juru bahasa isyarat atau juru catat (Pasal 15)', 'Capaian belajar sesuai kemampuan (Pasal 12)', 'Ruang relaksasi (Pasal 12 dan 13)', 'Materi diberikan sebelum pelajaran (Pasal 13)'] },
]));
addDiagram(`${IMG}/aksesibilitas-pendidikan-alur.webp`, svg.flow('Alur fasilitasi akomodasi yang layak', 'Rangkuman PP 13/2020 Pasal 18 sampai 21', [
  { h: 'Sekolah melapor', d: 'Lembaga yang sudah punya peserta didik disabilitas melaporkan datanya ke pemerintah pusat atau daerah.' },
  { h: 'Pemerintah menetapkan', d: 'Pemerintah menetapkan lembaga penerima fasilitasi berdasarkan laporan itu.' },
  { h: 'Fasilitasi diberikan', d: 'Dukungan anggaran, sarana prasarana, pendidik, dan kurikulum, secara bertahap.' },
  { h: 'Sekolah menyediakan', d: 'Lembaga yang sudah difasilitasi wajib menyediakan akomodasi, dibantu Unit Layanan Disabilitas.' },
]));

const b1 = [
  p('<strong>Aksesibilitas pendidikan</strong> adalah kemudahan yang disediakan agar peserta didik penyandang disabilitas dapat masuk, bergerak, memahami, dan mengikuti seluruh proses belajar di sekolah dengan kesempatan yang sama seperti teman-temannya. Dalam UU 8/2016, aksesibilitas didefinisikan sebagai kemudahan yang disediakan untuk penyandang disabilitas guna mewujudkan kesamaan kesempatan. Untuk anak, kemudahan itu bukan hanya jalan tanpa anak tangga, tetapi juga materi, cara mengajar, dan cara menilai yang bisa mereka jangkau.'),
  p('Banyak orang tua mengira sekolah yang ramah disabilitas cukup punya bidang miring. Kenyataannya, anak tuna rungu bisa tetap tertinggal bila guru membelakangi kelas saat menjelaskan, dan anak dengan disabilitas intelektual bisa tertekan bila target nilainya sama dengan teman sekelas. Artikel ini membahas arti aksesibilitas dalam pendidikan, bedanya dengan akomodasi yang layak, dasar hukumnya, bentuk-bentuknya menurut ragam disabilitas, serta langkah praktis untuk orang tua dan sekolah. Gambaran umum hak anak bisa dibaca juga di ' + a('apa-saja-hak-anak-berkebutuhan-khusus', 'hak anak berkebutuhan khusus') + '.'),
  toc(s1),
  h2('pengertian', 'Pengertian aksesibilitas pendidikan'),
  p('Kata kunci aksesibilitas adalah kemudahan untuk menjangkau. Menurut UU 8/2016 Pasal 1 angka 8, aksesibilitas adalah kemudahan yang disediakan untuk penyandang disabilitas guna mewujudkan kesamaan kesempatan. Jika dibawa ke dunia pendidikan, artinya sekolah perlu memastikan tiga hal: anak bisa sampai ke sekolah dan berpindah di dalamnya, anak bisa menerima informasi pelajaran, dan anak bisa menunjukkan apa yang sudah ia pelajari.'),
  p('Karena itu aksesibilitas pendidikan punya beberapa lapisan. Lapisan pertama adalah fisik: gerbang, jalan, ruang kelas, toilet, dan perpustakaan. Lapisan kedua adalah informasi dan komunikasi: papan tulis, buku, layar, dan cara guru berbicara. Lapisan ketiga adalah proses belajar: kurikulum, waktu mengerjakan tugas, dan bentuk ujian. Lapisan keempat adalah dukungan manusia: guru pendidikan khusus, pendamping, dan teman sebaya.'),
  p('Anak berkebutuhan khusus mencakup ragam yang luas, dari disabilitas fisik, sensorik, intelektual, sampai mental. Karena kebutuhan tiap ragam berbeda, aksesibilitas tidak bisa disamaratakan. Pengantar tentang ragam itu ada di artikel ' + a('jenis-disabilitas', 'jenis disabilitas') + ' dan ' + a('golongan-disabilitas-apa-saja', 'golongan disabilitas apa saja') + '.'),
  h2('aksesibilitas-vs-akomodasi', 'Aksesibilitas dan akomodasi yang layak'),
  p('Dua istilah ini sering tertukar. Aksesibilitas adalah kemudahan yang bersifat umum, disediakan untuk semua penyandang disabilitas, misalnya jalur landai di gerbang sekolah atau toilet yang cukup lapang. Akomodasi yang layak adalah modifikasi dan penyesuaian yang tepat dan diperlukan untuk menjamin penikmatan semua hak asasi manusia dan kebebasan fundamental penyandang disabilitas berdasarkan kesetaraan. Sifatnya menyesuaikan diri dengan kebutuhan satu orang.'),
  p('UU 8/2016 Pasal 18 menyatukan keduanya: hak aksesibilitas meliputi hak mendapatkan aksesibilitas untuk memanfaatkan fasilitas publik dan hak mendapatkan akomodasi yang layak sebagai bentuk aksesibilitas bagi individu. Tabel berikut membantu membedakannya di lingkungan sekolah.'),
  table('Perbedaan aksesibilitas umum dan akomodasi yang layak di sekolah', ['Aspek', 'Aksesibilitas umum', 'Akomodasi yang layak'], [
    ['Sifat', 'Berlaku untuk semua pengguna disabilitas', 'Disesuaikan untuk satu peserta didik'],
    ['Contoh fisik', 'Bidang miring, lift, toilet lapang', 'Tempat duduk dipindah ke dekat pintu atau papan tulis'],
    ['Contoh pembelajaran', 'Perpustakaan dengan sumber baca yang mudah diakses', 'Materi diberikan sebelum pelajaran, format huruf diperbesar atau braille'],
    ['Contoh penilaian', 'Standar laman yang aksesibel untuk ujian daring', 'Tambahan waktu, soal dibacakan, jawaban boleh lisan atau tertulis'],
    ['Siapa yang menentukan', 'Sekolah dan pemerintah saat membangun dan mengelola fasilitas', 'Sekolah bersama orang tua, pendidik, dan bila perlu tenaga ahli'],
  ]),
  p('Dengan kata lain, aksesibilitas umum menyiapkan jalan yang rata, sedangkan akomodasi yang layak menyesuaikan langkah bagi tiap anak. Sekolah inklusif yang baik menyiapkan keduanya sekaligus, seperti yang dijelaskan di ' + a('pendidikan-inklusi', 'pendidikan inklusi') + ' dan ' + a('indikator-keberhasilan-sekolah-inklusi', 'indikator keberhasilan sekolah inklusi') + '.'),
  dok('21-jan-2026-siswa-belajar-ruang-kelas-005', 1209, 907, 'Sejumlah siswa belajar di ruang kelas lapang dengan meja lipat rendah di lantai dan buku terbuka', 'Ruang belajar dengan meja lipat rendah di lantai. Posisi duduk yang fleksibel adalah salah satu bentuk penyesuaian yang disebut dalam PP 13/2020 untuk peserta didik disabilitas mental dan rungu.'),
  h2('dasar-hukum', 'Dasar hukum di Indonesia'),
  p('Kewajiban menyediakan aksesibilitas pendidikan bukan sekadar anjuran. Ada beberapa pasal yang bisa dijadikan pegangan orang tua dan sekolah, dan semuanya dapat dibaca langsung pada teks resmi di situs peraturan.go.id. Bila Anda ingin ikhtisar peraturan lain, lihat ' + a('peraturan-pemerintah-tentang-disabilitas', 'peraturan pemerintah tentang disabilitas') + ' dan ' + a('kebijakan-pendidikan-inklusi-di-indonesia', 'kebijakan pendidikan inklusi di Indonesia') + '.'),
  ul([
    '<strong>UU 8/2016 Pasal 10:</strong> hak pendidikan penyandang disabilitas meliputi hak mendapatkan pendidikan bermutu pada satuan pendidikan di semua jenis, jalur, dan jenjang secara inklusif dan khusus, serta hak mendapatkan akomodasi yang layak sebagai peserta didik.',
    '<strong>UU 8/2016 Pasal 40:</strong> pemerintah dan pemerintah daerah wajib menyelenggarakan dan/atau memfasilitasi pendidikan untuk penyandang disabilitas di setiap jalur, jenis, dan jenjang, melalui pendidikan inklusif dan pendidikan khusus, termasuk mengikutsertakan anak disabilitas dalam wajib belajar 12 tahun.',
    '<strong>UU 8/2016 Pasal 43:</strong> pemerintah wajib memfasilitasi lembaga pendidikan dalam menyediakan akomodasi yang layak, dan penyelenggara yang tidak menyediakannya dikenai sanksi administratif.',
    '<strong>PP 13/2020:</strong> aturan pelaksana yang merinci siapa penyedianya, siapa penerimanya, apa saja bentuknya, dan bagaimana mekanisme fasilitasinya.',
  ]),
  p('PP 13/2020 Pasal 2 menegaskan penyediaan akomodasi yang layak dilakukan di semua jalur, jenjang, dan jenis pendidikan, baik secara inklusif maupun khusus. Artinya hak ini berlaku di sekolah reguler yang menerima anak berkebutuhan khusus maupun di sekolah luar biasa. Penjelasan perbedaan keduanya ada di ' + a('apa-perbedaan-sekolah-inklusi-dan-slb', 'perbedaan sekolah inklusi dan SLB') + '.'),
  p('Perlu dicatat, PP 13/2020 Pasal 4 ayat (2) menyebut fasilitasi diberikan secara bertahap dengan memprioritaskan lembaga yang sudah menerima peserta didik disabilitas. Karena bertahap, masih banyak sekolah yang belum lengkap fasilitasnya. Orang tua tetap berhak meminta, dan sekolah sebaiknya mencatat kebutuhan itu untuk dilaporkan ke dinas pendidikan.'),
  h2('bentuk', 'Bentuk akomodasi menurut ragam disabilitas'),
  p('PP 13/2020 Pasal 9 membagi ragam penyandang disabilitas menjadi fisik, intelektual, mental, dan sensorik, yaitu netra serta rungu dan/atau wicara. Ragam itu dapat dialami tunggal, ganda, atau multi. Pasal 10 menyebut bentuk akomodasi disediakan berdasarkan ragam tersebut dengan memperhatikan Standar Nasional Pendidikan. Pasal 11 sampai 16 kemudian menguraikan bentuknya. Beberapa contoh yang paling sering dibutuhkan ada pada tabel berikut.'),
  table('Contoh akomodasi yang layak menurut ragam disabilitas (PP 13/2020)', ['Ragam', 'Contoh bentuk akomodasi', 'Pasal'], [
    ['Fisik', 'Bidang miring atau lift, fleksibilitas proses dan materi belajar, asistensi saat belajar dan evaluasi, tambahan waktu mengerjakan tugas', 'Pasal 11'],
    ['Intelektual', 'Capaian belajar sesuai kemampuan individu, penyesuaian rasio guru dan murid, pengajaran keterampilan hidup sehari-hari, fleksibilitas masa studi, ruang relaksasi, ijazah yang memuat capaian secara deskriptif dan angka', 'Pasal 12'],
    ['Mental', 'Materi diberikan sebelum pelajaran, fleksibilitas posisi duduk dan waktu istirahat, layanan tutorial, ruang relaksasi, fleksibilitas tempat evaluasi', 'Pasal 13'],
    ['Netra', 'Denah timbul sekolah, pendampingan orientasi, materi dalam format aksesibel, soal braille atau dibacakan, tambahan waktu minimal 50 persen untuk format braille atau dibacakan', 'Pasal 14'],
    ['Rungu dan wicara', 'Juru bahasa isyarat atau juru catat, cara komunikasi sesuai pilihan peserta didik, posisi duduk dan posisi guru menghadap anak, tugas dalam bentuk tulisan atau video', 'Pasal 15'],
    ['Ganda atau multi', 'Kombinasi akomodasi dari ragam terkait, serta bahasa isyarat raba untuk peserta didik netra dan rungu', 'Pasal 16'],
  ]),
  diag(`${IMG}/aksesibilitas-pendidikan-ragam.webp`, 'Diagram dua kartu berisi contoh akomodasi untuk disabilitas fisik dan netra serta rungu, wicara, intelektual, dan mental', 'Ringkasan contoh akomodasi. Daftar lengkap ada pada teks PP 13/2020 Pasal 11 sampai 16.'),
  p('Hal yang patut digarisbawahi adalah Pasal 12 huruf h untuk disabilitas intelektual: sekolah menyediakan pengajaran untuk membangun keterampilan hidup sehari-hari, baik keterampilan domestik, keterampilan berinteraksi di masyarakat, maupun di tempat berkarya. Contoh praktiknya dibahas di ' + a('kurikulum-fungsional-untuk-anak-tunagrahita', 'kurikulum fungsional untuk anak tunagrahita') + ' dan ' + a('apa-saja-contoh-life-skills-untuk-anak-abk', 'contoh life skills untuk anak ABK') + '.'),
  h2('fisik-dan-lingkungan', 'Aksesibilitas fisik dan lingkungan sekolah'),
  p('Aksesibilitas fisik adalah bagian yang paling mudah dilihat. PP 13/2020 Pasal 5 ayat (2) menyebut penyediaan sarana dan prasarana dilakukan melalui pengadaan dan/atau pemeliharaan sarana dan prasarana yang memenuhi aspek aksesibilitas bangunan dan lingkungan. UU 8/2016 Pasal 97 menambahkan bahwa pemerintah wajib menjamin infrastruktur yang mudah diakses, meliputi bangunan gedung, jalan, permukiman, serta pertamanan dan permakaman.'),
  p('Untuk sekolah, daftar periksa sederhananya meliputi akses masuk tanpa anak tangga atau dengan bidang miring, jalur yang tidak terhalang pot atau motor yang diparkir, pintu yang cukup lebar, lantai yang tidak licin, toilet yang bisa dipakai pengguna kursi roda, pencahayaan yang cukup, serta tanda arah yang jelas. Bagi anak tuna netra, denah timbul dan pendampingan orientasi lingkungan sekolah adalah bentuk akomodasi yang disebut langsung dalam Pasal 14.'),
  p('Tidak semua sekolah bisa langsung membangun lift atau jalur landai permanen. Karena itu langkah awal yang realistis adalah memetakan hambatan, memperbaiki yang murah lebih dulu, lalu mengajukan kebutuhan yang besar ke pemerintah daerah. Sekolah juga bisa memilih ruang kelas di lantai dasar untuk anak dengan hambatan mobilitas. Gagasan tentang tempat bermain yang ramah ABK bisa dilihat pada ' + a('playground-ramah-abk-jogja', 'playground ramah ABK di Jogja') + '.'),
  p('Aksesibilitas lingkungan tidak berhenti di pagar sekolah. Anak perlu bisa menuju sekolah dengan aman. Latihan perjalanan itu dibahas di ' + a('melatih-anak-abk-naik-transportasi-umum', 'melatih anak ABK naik transportasi umum') + ' dan ' + a('mengajar-anak-abk-menyebrang-jalan', 'mengajar anak ABK menyeberang jalan') + '.'),
  h2('pembelajaran', 'Aksesibilitas dalam pembelajaran dan penilaian'),
  p('Banyak hambatan justru ada di dalam kelas. Anak yang bisa masuk gedung belum tentu bisa memahami pelajaran. Karena itu PP 13/2020 memuat banyak butir tentang fleksibilitas: fleksibilitas proses pembelajaran, bentuk materi, perumusan kompetensi dan capaian, evaluasi dan penilaian, serta waktu penyelesaian tugas. Butir-butir ini muncul berulang di hampir semua ragam disabilitas.'),
  p('Dalam praktik, guru dapat menerapkannya dengan beberapa cara sederhana. Berikan ringkasan materi sebelum pelajaran dimulai. Gunakan gambar, benda nyata, dan contoh langsung di samping penjelasan lisan. Bagi tugas besar menjadi langkah kecil. Beri pilihan cara menjawab, misalnya menulis, menyebutkan, atau menunjuk. Teknik semacam ini dibahas lebih rinci di ' + a('diferensiasi-pembelajaran-untuk-anak-abk', 'diferensiasi pembelajaran untuk anak ABK') + ' dan ' + a('universal-design-for-learning-udl-abk', 'Universal Design for Learning') + '.'),
  dok('21-jan-2026-keluarga-belajar-bersama-dirumah-003', 1209, 907, 'Tiga siswa duduk di lantai belajar dengan meja lipat kecil berisi alat tulis dan manik-manik di ruangan berlantai terakota', 'Belajar dengan meja lipat rendah dan bahan yang bisa dipegang. Bentuk materi yang beragam termasuk dalam akomodasi yang layak.'),
  p('Di sisi penilaian, akomodasi yang layak berarti ujian mengukur kemampuan anak, bukan hambatannya. Anak tuna netra mendapat soal braille atau dibacakan dengan tambahan waktu paling sedikit 50 persen. Anak rungu boleh menjawab melalui tulisan, presentasi dengan juru bahasa isyarat, atau video. Anak dengan disabilitas intelektual dinilai berdasarkan capaian yang disesuaikan dengan kemampuan individunya. Contoh penyesuaian soal bisa dibaca di ' + a('adaptasi-soal-ujian-untuk-anak-abk', 'adaptasi soal ujian untuk anak ABK') + ' dan ' + a('penilaian-portofolio-anak-abk', 'penilaian portofolio anak ABK') + '.'),
  diag(`${IMG}/aksesibilitas-pendidikan-alur.webp`, 'Diagram empat langkah alur fasilitasi akomodasi yang layak dari pelaporan sekolah sampai penyediaan akomodasi', 'Alur fasilitasi menurut PP 13/2020. Sekolah yang sudah punya peserta didik disabilitas melapor lebih dulu.'),
  h2('uld', 'Unit Layanan Disabilitas'),
  p('Aksesibilitas tidak bisa dibebankan hanya kepada guru kelas. Itu sebabnya hukum Indonesia menyiapkan Unit Layanan Disabilitas. UU 8/2016 Pasal 42 mewajibkan pemerintah daerah memfasilitasi pembentukan ULD untuk mendukung pendidikan inklusif tingkat dasar dan menengah, dan PP 13/2020 Pasal 22 menyebut pembentukannya melalui penguatan fungsi pada perangkat daerah yang mengurus bidang pendidikan.'),
  p('Tugas ULD pada perangkat daerah menurut Pasal 23 mencakup analisis kebutuhan, penyediaan data dan informasi, pemberian rekomendasi, pelatihan dan bimbingan teknis, pendampingan, serta pengawasan, evaluasi, dan pelaporan. Fungsinya menurut Pasal 24 meliputi peningkatan kompetensi pendidik, pendampingan peserta didik, program kompensatorik, penyediaan media pembelajaran dan alat bantu, deteksi dan intervensi dini, penyediaan data, layanan konsultasi, dan kerja sama dengan lembaga lain.'),
  p('Bagi orang tua, ULD adalah pintu konsultasi ketika sekolah belum tahu cara menyesuaikan pembelajaran. Bagi guru, ULD adalah sumber pelatihan, seperti yang dibahas di ' + a('pelatihan-guru-inklusi', 'pelatihan guru inklusi') + '. Di perguruan tinggi, ULD dibentuk secara mandiri oleh setiap lembaga (Pasal 28), sehingga mahasiswa disabilitas bisa meminta layanan serupa. Persiapan masuk universitas dibahas di ' + a('persiapan-anak-abk-masuk-universitas', 'persiapan anak ABK masuk universitas') + '.'),
  h2('orang-tua', 'Langkah praktis untuk orang tua'),
  p('Orang tua tidak perlu menunggu sekolah menawarkan. Beberapa langkah berikut bisa dimulai sejak sebelum anak mendaftar, dan semuanya berlandaskan hak yang tertulis dalam peraturan di atas.'),
  ol([
    'Catat kebutuhan anak secara konkret, misalnya perlu duduk di depan, perlu materi lebih besar, perlu tambahan waktu, atau perlu pendamping saat berpindah ruangan. Rujukan asesmen ada di ' + a('asesmen-abk-sebelum-masuk-sekolah', 'asesmen ABK sebelum masuk sekolah') + '.',
    'Siapkan keterangan dokter atau kartu penyandang disabilitas bila ada, karena PP 13/2020 merujuk pada keduanya untuk menetapkan ragam disabilitas dan afirmasi seleksi masuk.',
    'Kunjungi sekolah dan lihat langsung akses fisiknya, lalu tanyakan bagaimana guru menyesuaikan materi dan penilaian. Panduan memilih sekolah ada di ' + a('anak-abk-harus-sekolah-dimana', 'anak ABK harus sekolah di mana') + '.',
    'Tuliskan kesepakatan akomodasi bersama sekolah dan tinjau berkala. Peran orang tua dibahas di ' + a('peran-orang-tua-pendidikan-inklusi', 'peran orang tua dalam pendidikan inklusi') + '.',
    'Bila sekolah menolak tanpa alasan yang jelas, hubungi dinas pendidikan setempat atau ULD, dan kenali hak anak melalui ' + a('hak-pendidikan-anak-disabilitas-intelektual', 'hak pendidikan anak disabilitas intelektual') + '.',
  ]),
  h2('sekolah', 'Langkah praktis untuk sekolah'),
  p('Bagi sekolah, aksesibilitas adalah proses bertahap, bukan proyek sekali jadi. Sekolah dapat memulai dengan memetakan hambatan fisik dan pembelajaran, menunjuk koordinator inklusi, melatih guru, dan melaporkan data peserta didik disabilitas kepada dinas pendidikan sebagaimana diatur PP 13/2020 Pasal 18. Laporan itu menjadi dasar pemerintah menetapkan sekolah penerima fasilitasi.'),
  p('Di Sekolah Inklusi Taruna Imani yang dikelola YUKA, ruang belajar dibuat sederhana dan fleksibel agar siswa bisa belajar dengan posisi yang nyaman. Pengalaman kami menunjukkan penyesuaian kecil yang konsisten sering lebih berdampak daripada fasilitas mahal yang jarang dipakai. Cara kerja kelas inklusif dibahas di ' + a('classroom-management-kelas-inklusi', 'manajemen kelas inklusi') + ', ' + a('co-teaching-dalam-kelas-inklusi', 'co-teaching') + ', dan ' + a('buddy-system-untuk-anak-abk-di-sekolah', 'buddy system') + '.'),
  dok('21-jan-2026-siswa-belajar-di-rumah-tradisional-001', 1209, 907, 'Tiga siswa belajar di lantai dengan meja lipat di depan papan nama Taruna Imani dan lemari piala', 'Siswa belajar di Sekolah Inklusi Taruna Imani. Penyesuaian kecil pada tempat duduk dan bahan belajar membantu siswa tetap nyaman.'),
  p('Informasi tentang program kami tersedia di halaman ' + '<a href="/sekolah-inklusi-sleman">sekolah inklusi Sleman</a>' + ' dan ' + '<a href="/program">program YUKA</a>' + '. Bila Anda ingin mendukung layanan pendidikan inklusif, kunjungi ' + '<a href="/donasi-pendidikan-abk">donasi pendidikan ABK</a>' + '.'),
  p('Ringkasnya, aksesibilitas pendidikan menjamin anak tidak berhenti belajar hanya karena lingkungan belum siap. Sumber hukumnya jelas, mekanismenya bertahap, dan orang tua serta sekolah sama-sama punya peran. Ketika kedua pihak bekerja sama, hambatan yang tampak besar biasanya bisa dipecah menjadi langkah-langkah yang masuk akal.'),
  h2('faq', 'Pertanyaan yang sering diajukan'),
  faqBlock(f1),
];

articles.push({
  slug: 'apa-itu-aksesibilitas-pendidikan',
  titleTag: 'Apa Itu Aksesibilitas Pendidikan? Arti dan Contoh | YUKA',
  metaDesc: 'Apa itu aksesibilitas pendidikan dan apa artinya bagi anak disabilitas: bedanya dengan akomodasi yang layak, dasar hukum UU 8/2016 dan PP 13/2020, bentuknya per ragam disabilitas, serta langkah untuk orang tua dan sekolah.',
  keywords: 'apa itu aksesibilitas pendidikan, apa arti aksesibilitas dalam pendidikan, akomodasi yang layak, pendidikan inklusif, unit layanan disabilitas',
  ogTitle: 'Apa Itu Aksesibilitas Pendidikan?',
  ogDesc: 'Arti aksesibilitas dalam pendidikan, dasar hukumnya, contoh akomodasi per ragam disabilitas, dan langkah praktis untuk orang tua dan sekolah.',
  h1: 'Apa Itu Aksesibilitas Pendidikan? Arti, Dasar Hukum, dan Contohnya',
  crumb: 'Aksesibilitas Pendidikan',
  category: 'Pendidikan',
  datePublished: '2026-12-06T08:00:00+07:00', dateModified: '2026-12-06T08:00:00+07:00',
  dateDisplay: '6 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${DOK}/21-jan-2026-siswa-belajar-ruang-kelas-005.webp`, w: 1209, h: 907,
    alt: 'Siswa belajar bersama di ruang kelas lapang dengan meja lipat rendah di lantai dan buku terbuka',
    caption: 'Siswa belajar di ruang kelas Sekolah Inklusi Taruna Imani. Aksesibilitas pendidikan mencakup ruang, materi, cara mengajar, dan cara menilai.',
    credit: KREDIT_DOK,
  },
  bodyHtml: b1.join('\n'), faq: f1,
  related: [
    { href: '/artikel/pendidikan-inklusi', title: 'Pendidikan Inklusi', desc: 'Pengertian dan penerapan pendidikan inklusi.' },
    { href: '/artikel/peraturan-pemerintah-tentang-disabilitas', title: 'Peraturan tentang Disabilitas', desc: 'Ikhtisar aturan hukum untuk penyandang disabilitas.' },
    { href: '/artikel/universal-design-for-learning-udl-abk', title: 'Universal Design for Learning', desc: 'Rancangan belajar yang bisa dijangkau semua anak.' },
  ],
  tags: ['Aksesibilitas', 'PendidikanInklusif', 'AkomodasiLayak'],
  sources: [
    { url: URL_UU8, label: 'UU 8/2016 tentang Penyandang Disabilitas (Pasal 1, 10, 18, 40 sampai 43, 97)' },
    { url: URL_PP13, label: 'PP 13/2020 tentang Akomodasi yang Layak untuk Peserta Didik Penyandang Disabilitas' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 5 Desember 2026 pada teks resmi di peraturan.go.id. Artikel ini informasi umum, bukan nasihat hukum.',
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
