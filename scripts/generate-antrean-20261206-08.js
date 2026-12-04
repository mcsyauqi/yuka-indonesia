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

// ---------------------------------------------------------------------------
// Artikel 2: contoh life skills untuk anak ABK (7 Des 2026)
// ---------------------------------------------------------------------------
const s2 = [
  ['pengertian', 'Pengertian life skills'],
  ['sepuluh-who', 'Sepuluh life skills menurut WHO'],
  ['mengapa-abk', 'Mengapa life skills penting untuk anak ABK'],
  ['perawatan-diri', 'Contoh life skills perawatan diri'],
  ['rumah-tangga', 'Contoh life skills rumah tangga'],
  ['masyarakat', 'Contoh life skills di masyarakat'],
  ['sosial-emosi', 'Contoh life skills sosial dan emosi'],
  ['kerja', 'Contoh life skills menuju dunia kerja'],
  ['cara-melatih', 'Cara melatih life skills secara bertahap'],
  ['peran', 'Peran orang tua dan sekolah'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const f2 = [
  { q: 'Apa saja contoh life skills untuk anak berkebutuhan khusus?', a: 'Contohnya mencakup perawatan diri (mandi, berpakaian, ke toilet), keterampilan rumah tangga (menyiapkan makanan, mencuci pakaian, merapikan kamar), keterampilan di masyarakat (naik transportasi umum, menyeberang jalan, berbelanja), keterampilan sosial dan emosi (menyapa, meminta tolong, menenangkan diri), serta keterampilan menuju kerja (mengikuti instruksi, bekerja dalam tim, menjaga waktu).' },
  { q: 'Apa 10 life skills menurut WHO?', a: 'Menurut ringkasan yang merujuk pada dokumen WHO 1997, sepuluh life skills inti adalah pengambilan keputusan, pemecahan masalah, berpikir kreatif, berpikir kritis, komunikasi efektif, keterampilan hubungan antarpribadi, kesadaran diri, empati, mengatasi stres, dan mengatasi emosi. Para peneliti sering mengelompokkannya menjadi keterampilan kognitif, sosial, dan emosional.' },
  { q: 'Dari usia berapa life skills mulai diajarkan?', a: 'Hampir sejak balita. Anak kecil bisa belajar memegang sendok, melepas sepatu, atau menaruh mainan pada tempatnya. Tingkat kesulitannya naik seiring usia dan kemampuan anak. Untuk anak ABK, patokannya bukan usia kalender tetapi kesiapan dan minat anak, sehingga langkah kecil yang diulang konsisten lebih penting daripada target usia.' },
  { q: 'Apakah anak dengan disabilitas intelektual bisa belajar life skills?', a: 'Bisa. PP 13/2020 Pasal 12 huruf h bahkan menyebut penyediaan pengajaran untuk membangun keterampilan hidup sehari-hari, baik keterampilan domestik, keterampilan berinteraksi di masyarakat, maupun di tempat berkarya, sebagai salah satu bentuk akomodasi yang layak bagi peserta didik disabilitas intelektual. Kuncinya memecah tugas menjadi langkah-langkah kecil dan memberi pengulangan.' },
  { q: 'Bagaimana cara melatih life skills di rumah?', a: 'Pilih satu keterampilan, pecah menjadi langkah, tunjukkan contohnya, bantu seperlunya, lalu kurangi bantuan sedikit demi sedikit. Libatkan anak dalam rutinitas nyata seperti membantu menyiapkan makan atau menyetrika pakaian ringan. Beri pujian pada usaha, bukan hanya hasil, dan ulangi di waktu yang sama setiap hari agar menjadi kebiasaan.' },
  { q: 'Apa bedanya life skills dengan keterampilan vokasional?', a: 'Life skills adalah bekal hidup sehari-hari yang dipakai semua orang, seperti merawat diri dan berkomunikasi. Keterampilan vokasional adalah keterampilan kerja tertentu, misalnya mengolah makanan, menjahit, atau membatik. Life skills menjadi fondasinya: anak yang disiplin waktu, bisa mengikuti instruksi, dan bisa bekerja sama akan lebih siap belajar keterampilan vokasional.' },
  { q: 'Apakah kemandirian harus sempurna sebelum anak dewasa?', a: 'Tidak harus. Tujuannya kemandirian sebanyak yang mungkin bagi tiap anak, dengan dukungan yang sesuai. Sebagian anak akan sepenuhnya mandiri, sebagian lain butuh pendampingan pada hal tertentu. UU 8/2016 Pasal 41 menyebut keterampilan dasar yang dibutuhkan untuk kemandirian dan partisipasi penuh sebagai bagian dari pendidikan inklusif dan khusus.' },
  { q: 'Bagaimana jika anak menolak atau cepat menyerah saat berlatih?', a: 'Kecilkan langkahnya, pilih waktu saat anak tenang, dan hubungkan dengan hal yang ia sukai. Hindari memaksa saat anak lelah atau kewalahan. Sistem hadiah kecil bisa membantu, seperti dijelaskan dalam artikel kami tentang token economy. Bila penolakan terus berlanjut, bicarakan dengan guru atau terapis agar pendekatannya disesuaikan.' },
];

addDiagram(`${IMG}/contoh-life-skills-who.webp`, svg.cards('Sepuluh life skills inti menurut WHO', 'Pengelompokan umum: kognitif, sosial, dan emosional', [
  { h: 'Kognitif', items: ['Pengambilan keputusan', 'Pemecahan masalah', 'Berpikir kreatif', 'Berpikir kritis'] },
  { h: 'Sosial', items: ['Komunikasi efektif', 'Hubungan antarpribadi', 'Empati'] },
  { h: 'Emosional', items: ['Kesadaran diri', 'Mengatasi stres', 'Mengatasi emosi'] },
]));
addDiagram(`${IMG}/contoh-life-skills-langkah.webp`, svg.flow('Cara melatih satu keterampilan', 'Pecah menjadi langkah kecil lalu kurangi bantuan perlahan', [
  { h: 'Pilih satu', d: 'Mulai dari satu keterampilan yang paling berguna dan paling dekat dengan rutinitas anak.' },
  { h: 'Pecah langkah', d: 'Tulis urutan langkahnya, misalnya mencuci tangan dari membuka keran sampai mengeringkan.' },
  { h: 'Contohkan dan bantu', d: 'Tunjukkan lebih dulu, lalu bantu tangan anak seperlunya sambil menyebut tiap langkah.' },
  { h: 'Kurangi bantuan', d: 'Mundur sedikit demi sedikit sampai anak melakukan sendiri, dan rayakan setiap kemajuan.' },
]));

const b2 = [
  p('<strong>Contoh life skills</strong> untuk anak berkebutuhan khusus mencakup perawatan diri seperti makan, berpakaian, dan ke toilet, keterampilan rumah tangga seperti menyiapkan makanan dan mencuci pakaian, keterampilan di masyarakat seperti naik transportasi umum dan berbelanja, keterampilan sosial dan emosi seperti meminta tolong dan menenangkan diri, serta keterampilan dasar menuju kerja. Life skills adalah bekal sehari-hari yang membuat anak semakin mandiri dan ikut berperan di lingkungannya.'),
  p('Orang tua sering bertanya mulai dari mana. Jawabannya: dari hal kecil yang terjadi setiap hari. Artikel ini membahas arti life skills, sepuluh life skills inti menurut WHO, contoh nyata per bidang, cara melatihnya bertahap, dan peran orang tua serta sekolah. Pembahasan ini melengkapi artikel tentang ' + a('bagaimana-cara-terbaik-untuk-mengajarkan-kemandirian-kepada-anak-berkebutuhan-kh', 'cara mengajarkan kemandirian kepada anak berkebutuhan khusus') + '.'),
  toc(s2),
  h2('pengertian', 'Pengertian life skills'),
  p('Life skills atau keterampilan hidup adalah kemampuan yang membantu seseorang menjalani kehidupan sehari-hari dengan efektif. Rumusan yang sering dikutip, yang dikaitkan dengan WHO, menyebut life skills sebagai kemampuan untuk perilaku adaptif dan positif yang memungkinkan orang menghadapi tuntutan dan tantangan hidup sehari-hari. Jadi life skills tidak sama dengan pelajaran akademik. Ia adalah kemampuan praktis untuk hidup.'),
  p('Di sekolah luar biasa dan sekolah inklusi, istilah yang sering muncul adalah keterampilan hidup sehari-hari atau activities of daily living. Cakupannya mulai dari mengurus diri sampai berinteraksi dengan orang lain. Hukum Indonesia pun menyebutnya. UU 8/2016 Pasal 41 ayat (1) mewajibkan pemerintah memfasilitasi penyandang disabilitas untuk mempelajari keterampilan dasar yang dibutuhkan bagi kemandirian dan partisipasi penuh dalam menempuh pendidikan dan pengembangan sosial.'),
  h2('sepuluh-who', 'Sepuluh life skills menurut WHO'),
  p('Daftar yang paling banyak dipakai untuk pendidikan keterampilan hidup adalah sepuluh life skills inti yang dirangkum dari dokumen WHO. Ringkasan di Wikipedia yang merujuk dokumen WHO tahun 1997 menyebut sepuluh keterampilan berikut: pengambilan keputusan, pemecahan masalah, berpikir kreatif, berpikir kritis, komunikasi efektif, keterampilan hubungan antarpribadi, kesadaran diri, empati, mengatasi stres, dan mengatasi emosi. Pengelompokannya ke dalam kognitif, sosial, dan emosional berasal dari para peneliti, bukan dari WHO sendiri.'),
  diag(`${IMG}/contoh-life-skills-who.webp`, 'Diagram tiga kartu pengelompokan sepuluh life skills menjadi keterampilan kognitif, sosial, dan emosional', 'Sepuluh life skills inti dan pengelompokannya. Pengelompokan berasal dari para peneliti yang merangkum daftar WHO.'),
  p('Daftar ini ditulis untuk anak dan remaja secara umum. Untuk anak berkebutuhan khusus, daftarnya tetap berguna sebagai peta, tetapi contoh dan tingkat kesulitannya perlu diterjemahkan ke dalam kegiatan konkret. Misalnya, pengambilan keputusan untuk anak kecil bisa berupa memilih satu dari dua baju, sedangkan untuk remaja bisa berupa memilih menu belanja dengan uang saku terbatas.'),
  table('Sepuluh life skills WHO dan contoh penerjemahannya untuk anak ABK', ['Life skill', 'Contoh kegiatan sehari-hari anak ABK'], [
    ['Pengambilan keputusan', 'Memilih baju atau camilan dari dua pilihan, lalu belajar menerima hasilnya'],
    ['Pemecahan masalah', 'Mencari cara bila sepatu tidak muat atau mainan tersangkut'],
    ['Berpikir kreatif', 'Menyusun balok, menggambar, atau mengganti bahan masakan yang habis'],
    ['Berpikir kritis', 'Membedakan orang yang boleh dan tidak boleh dipercaya, mengenali penipuan sederhana'],
    ['Komunikasi efektif', 'Menyampaikan kebutuhan dengan kata, gambar, atau isyarat, serta meminta tolong'],
    ['Hubungan antarpribadi', 'Bergiliran, menyapa teman, bermain bersama, dan menyelesaikan pertengkaran kecil'],
    ['Kesadaran diri', 'Mengenali hal yang disukai, tidak disukai, dan kemampuan yang sedang dilatih'],
    ['Empati', 'Mengenali ekspresi sedih atau marah pada orang lain dan menawarkan bantuan'],
    ['Mengatasi stres', 'Menarik napas, mencari tempat tenang, atau memakai kartu istirahat'],
    ['Mengatasi emosi', 'Menyebutkan perasaan dan memilih cara menyalurkannya dengan aman'],
  ]),
  h2('mengapa-abk', 'Mengapa life skills penting untuk anak ABK'),
  p('Ada tiga alasan utama. Pertama, kemandirian menumbuhkan harga diri. Anak yang bisa memasang kancing sendiri atau membereskan piringnya merasakan dirinya mampu. Kedua, kemandirian meringankan beban keluarga dalam jangka panjang, karena orang tua tidak selamanya bisa mendampingi. Ketiga, life skills membuka jalan ke pendidikan lanjutan dan pekerjaan, seperti dibahas di ' + a('pendidikan-vokasional-untuk-anak-disabilitas', 'pendidikan vokasional untuk anak disabilitas') + ' dan ' + a('pekerjaan-untuk-penyandang-disabilitas', 'pekerjaan untuk penyandang disabilitas') + '.'),
  p('Meski begitu, life skills tidak boleh dijadikan beban atau lomba. Setiap anak punya kecepatan berbeda. Rancangan kurikulum yang menempatkan keterampilan hidup sebagai inti, seperti ' + a('kurikulum-fungsional-untuk-anak-tunagrahita', 'kurikulum fungsional') + ', dibuat justru agar target belajar sesuai kemampuan anak. PP 13/2020 Pasal 12 juga meminta capaian belajar disesuaikan dengan kemampuan masing-masing peserta didik disabilitas intelektual.'),
  h2('perawatan-diri', 'Contoh life skills perawatan diri'),
  p('Perawatan diri adalah titik mulai yang paling alami karena terjadi setiap hari. Contohnya makan dengan sendok atau tangan secara rapi, minum dari gelas, mencuci tangan, menyikat gigi, mandi, berpakaian, memakai sepatu, menyisir rambut, dan menggunakan toilet. Beberapa di antaranya punya artikel khusus, seperti ' + a('cara-melatih-toilet-training-anak-abk', 'melatih toilet training anak ABK') + ' dan ' + a('gangguan-makan-anak-abk', 'gangguan makan pada anak ABK') + '.'),
  p('Tip yang membantu: gunakan urutan gambar di dinding kamar mandi, beri pakaian dengan kancing besar atau karet pinggang untuk tahap awal, dan siapkan peralatan yang mudah dipegang. Kemampuan tangan yang halus turut berperan, sehingga latihan seperti pada ' + a('latihan-motorik-halus', 'latihan motorik halus') + ' ikut mendukung keterampilan memakai kancing, menyendok, dan menulis.'),
  h2('rumah-tangga', 'Contoh life skills rumah tangga'),
  p('Keterampilan rumah tangga mengajarkan anak ikut mengurus tempat tinggalnya: merapikan tempat tidur, menyapu, mencuci piring, melipat pakaian, mencuci pakaian, menyiapkan makanan sederhana, dan menyimpan barang pada tempatnya. Kegiatan ini bernilai ganda karena melatih urutan langkah, koordinasi tangan, dan rasa tanggung jawab. Panduan khususnya dibahas di ' + a('laundry-skills-anak-disabilitas-intelektual', 'keterampilan mencuci pakaian untuk anak disabilitas intelektual') + ' dan ' + a('belajar-memasak-untuk-anak-berkebutuhan-khusus', 'belajar memasak untuk anak berkebutuhan khusus') + '.'),
  dok('16-feb-2026-siswa-abk-menyiapkan-makanan-dibawa-pulang-01', 1200, 900, 'Sekelompok siswa duduk di lantai rumah sambil menyiapkan makanan dengan mangkuk di tangan, beberapa mengenakan kaus merah muda', 'Siswa menyiapkan makanan bersama dalam kegiatan memasak di Sekolah Inklusi Taruna Imani. Memasak melatih urutan langkah, kerja sama, dan kemandirian.'),
  p('Memasak adalah contoh yang kaya karena menggabungkan banyak life skills sekaligus. Anak belajar mengikuti langkah, mengambil keputusan kecil, bekerja dengan teman, dan merasakan hasil nyata dari usahanya. Di artikel ' + a('terapi-memasak-anak-berkebutuhan-khusus', 'terapi memasak anak berkebutuhan khusus') + ' dijelaskan cara memulainya dengan aman, termasuk aturan dapur dan pembagian tugas.'),
  dok('16-feb-2026-siswa-abk-memotong-sayur-preparing', 960, 1280, 'Siswa duduk melingkar di lantai menyiapkan sayuran hijau dalam wadah, dua orang memotong dan satu orang membersihkan sayur', 'Menyiapkan sayuran bersama di lantai rumah. Tugas dibagi sesuai kemampuan: membersihkan, memotong, dan menata.'),
  h2('masyarakat', 'Contoh life skills di masyarakat'),
  p('Keterampilan di masyarakat membawa anak keluar rumah. Contohnya menyeberang jalan, naik angkutan umum, membeli sesuatu di warung, mengenali uang, menyebutkan alamat atau nama orang tua, meminta bantuan pada orang yang tepat, dan berperilaku sesuai tempat seperti di masjid, pasar, atau sekolah. Latihan bertahap untuk beberapa di antaranya ada di ' + a('mengajar-anak-abk-menyebrang-jalan', 'mengajar anak ABK menyeberang jalan') + ' dan ' + a('melatih-anak-abk-naik-transportasi-umum', 'melatih anak ABK naik transportasi umum') + '.'),
  p('Mengelola uang termasuk keterampilan penting yang sering terlupa. Anak bisa mulai dari mengenali nominal, membandingkan harga dua barang, sampai menabung untuk membeli sesuatu. Remaja dan dewasa muda bisa melangkah lebih jauh seperti di ' + a('money-management-untuk-penyandang-disabilitas', 'manajemen uang untuk penyandang disabilitas') + '.'),
  h2('sosial-emosi', 'Contoh life skills sosial dan emosi'),
  p('Keterampilan sosial dan emosi sering menentukan seberapa nyaman anak berada di tengah orang lain. Contohnya menyapa, menunggu giliran, meminta izin, meminta maaf, mengatakan tidak dengan sopan, mengenali perasaan sendiri, dan menenangkan diri ketika kewalahan. Bagi anak yang sulit bicara, komunikasi bisa memakai kartu gambar atau isyarat, seperti dibahas di ' + a('bahasa-isyarat-tuna-rungu', 'bahasa isyarat') + '.'),
  p('Keterampilan sosial tumbuh paling baik dalam interaksi nyata dengan teman sebaya. Sekolah inklusif memfasilitasi hal ini lewat ' + a('buddy-system-untuk-anak-abk-di-sekolah', 'buddy system') + ' dan ' + a('peer-tutoring-di-kelas-inklusi', 'peer tutoring') + '. Anak yang pernah mengalami perundungan memerlukan perlindungan tambahan, seperti dijelaskan di ' + a('anak-abk-dan-bullying-cara-mencegah', 'mencegah bullying pada anak ABK') + '.'),
  dok('cocopandan-lemon-anak-mencuci-pakaian-teras-002', 936, 1248, 'Seorang remaja berkaus merah muda duduk di lantai teras mencuci pakaian dalam baskom', 'Remaja mencuci pakaian sendiri di teras. Mencuci pakaian adalah keterampilan rumah tangga yang melatih urutan langkah dan tanggung jawab.'),
  h2('kerja', 'Contoh life skills menuju dunia kerja'),
  p('Menjelang remaja, life skills bergeser ke arah kesiapan kerja: mengikuti instruksi lisan atau gambar, menyelesaikan tugas sampai tuntas, menjaga waktu, bekerja dalam tim, merawat peralatan kerja, dan berpakaian sesuai tempat. Keterampilan seperti ini menjadi fondasi pelatihan vokasional dan wirausaha, contohnya pada ' + a('kisah-mas-ilham-mandiri-telur-asin', 'kisah Mas Ilham yang mandiri lewat produksi telur asin') + ' dan ' + a('kewirausahaan-anak-muda-disabilitas', 'kewirausahaan anak muda disabilitas') + '.'),
  p('Pendampingan kerja bagi penyandang disabilitas juga berkembang. Gambaran model dukungan yang bisa membantu transisi ada di ' + a('supported-employment-disabilitas-di-indonesia', 'supported employment di Indonesia') + ', sedangkan ' + a('kuota-pekerja-disabilitas-1-persen-perusahaan', 'kuota pekerja disabilitas') + ' menjelaskan kewajiban perusahaan membuka kesempatan.'),
  h2('cara-melatih', 'Cara melatih life skills secara bertahap'),
  p('Prinsip utamanya adalah memecah keterampilan menjadi langkah-langkah kecil, mengulangnya dalam rutinitas yang sama, dan mengurangi bantuan secara bertahap. Pendekatan ini disebut analisis tugas. Misalnya mencuci tangan terdiri dari menyalakan keran, membasahi tangan, memakai sabun, menggosok, membilas, mematikan keran, dan mengeringkan. Setiap langkah dilatih sampai anak lancar sebelum langkah berikutnya digabungkan.'),
  diag(`${IMG}/contoh-life-skills-langkah.webp`, 'Diagram empat langkah melatih keterampilan: pilih satu, pecah langkah, contohkan dan bantu, kurangi bantuan', 'Empat langkah dasar melatih keterampilan hidup. Kecepatan tiap anak berbeda, jadi tidak perlu terburu-buru.'),
  ol([
    'Pilih satu keterampilan yang paling berguna bagi keluarga dan paling diminati anak.',
    'Amati dulu apa yang sudah bisa dilakukan anak, lalu tentukan langkah pertama yang belum bisa.',
    'Tunjukkan contoh dengan tenang, sebutkan tiap langkah dengan kalimat pendek.',
    'Beri bantuan fisik atau isyarat seperlunya, lalu kurangi sedikit demi sedikit.',
    'Gunakan pujian dan hadiah kecil yang disukai anak. Cara kerjanya dibahas di ' + a('token-economy-untuk-anak-abk', 'token economy untuk anak ABK') + '.',
    'Ulangi di jam yang sama setiap hari dan catat kemajuannya, misalnya dengan ' + a('mengukur-kemajuan-belajar-anak-disabilitas-intelektual', 'cara mengukur kemajuan belajar') + '.',
  ]),
  h2('peran', 'Peran orang tua dan sekolah'),
  p('Orang tua memegang peran terbesar karena rumah adalah tempat latihan yang paling alami. Memberi anak tugas kecil yang nyata, misalnya menyiapkan piring atau menyiram tanaman, lebih bermakna daripada latihan buatan. Dukungan keluarga dibahas di ' + a('dukungan-keluarga-anak-abk', 'dukungan keluarga untuk anak ABK') + ', dan peran ayah di ' + a('peran-ayah-dalam-pengasuhan-anak-abk', 'peran ayah dalam pengasuhan anak ABK') + '.'),
  p('Sekolah berperan menyusun program yang terarah dan menghubungkannya dengan kurikulum. Di Sekolah Inklusi Taruna Imani, kegiatan seperti memasak bersama dan menyiapkan makanan menjadi sarana belajar yang menyenangkan. Informasi lengkapnya ada di halaman ' + '<a href="/program">program YUKA</a>' + ' dan ' + '<a href="/sekolah-inklusi-sleman">sekolah inklusi Sleman</a>' + '.'),
  p('Pendampingan juga perlu memperhatikan kesehatan orang tua. Mengajarkan kemandirian memakan waktu, sehingga dukungan untuk pengasuh penting, seperti dibahas di ' + a('self-care-untuk-orang-tua-anak-disabilitas', 'self-care untuk orang tua anak disabilitas') + '. Bila ingin mendukung program pendidikan inklusif, kunjungi ' + '<a href="/donasi-pendidikan-abk">donasi pendidikan ABK</a>' + '.'),
  p('Pada akhirnya, life skills bukan daftar yang harus dituntaskan, melainkan perjalanan yang dijalani bersama. Satu keterampilan kecil yang dikuasai anak, seperti mengancingkan baju sendiri, sering menjadi pintu bagi keterampilan berikutnya.'),
  h2('faq', 'Pertanyaan yang sering diajukan'),
  faqBlock(f2),
];

articles.push({
  slug: 'apa-saja-contoh-life-skills-untuk-anak-abk',
  titleTag: 'Contoh Life Skills untuk Anak ABK dan Cara Melatihnya | YUKA',
  metaDesc: 'Apa saja contoh life skills untuk anak berkebutuhan khusus: sepuluh life skills menurut WHO, contoh perawatan diri, rumah tangga, masyarakat, sosial, dan kerja, serta cara melatihnya bertahap di rumah dan sekolah.',
  keywords: 'apa saja contoh life skills, life skills anak abk, keterampilan hidup anak berkebutuhan khusus, 10 life skills who, melatih kemandirian anak',
  ogTitle: 'Contoh Life Skills untuk Anak ABK',
  ogDesc: 'Sepuluh life skills WHO, contoh keterampilan hidup per bidang, dan cara melatihnya bertahap untuk anak berkebutuhan khusus.',
  h1: 'Apa Saja Contoh Life Skills untuk Anak ABK dan Cara Melatihnya',
  crumb: 'Contoh Life Skills Anak ABK',
  category: 'Pendidikan',
  datePublished: '2026-12-07T08:00:00+07:00', dateModified: '2026-12-07T08:00:00+07:00',
  dateDisplay: '7 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${DOK}/16-feb-2026-siswa-abk-menyiapkan-makanan-dibawa-pulang-02.webp`, w: 1280, h: 960,
    alt: 'Siswa duduk di lantai rumah menyiapkan makanan bersama, sebagian mengenakan kaus merah muda',
    caption: 'Siswa Sekolah Inklusi Taruna Imani menyiapkan makanan bersama. Kegiatan sehari-hari seperti ini melatih banyak life skills sekaligus.',
    credit: KREDIT_DOK,
  },
  bodyHtml: b2.join('\n'), faq: f2,
  related: [
    { href: '/artikel/kurikulum-fungsional-untuk-anak-tunagrahita', title: 'Kurikulum Fungsional', desc: 'Kurikulum berbasis keterampilan hidup.' },
    { href: '/artikel/terapi-memasak-anak-berkebutuhan-khusus', title: 'Terapi Memasak', desc: 'Memasak sebagai sarana belajar mandiri.' },
    { href: '/artikel/token-economy-untuk-anak-abk', title: 'Token Economy', desc: 'Sistem hadiah kecil untuk membangun kebiasaan.' },
  ],
  tags: ['LifeSkills', 'Kemandirian', 'AnakABK'],
  sources: [
    { url: URL_WHO, label: 'Wikipedia: Life skills-based education (ringkasan definisi dan sepuluh life skills WHO 1994 dan 1997)' },
    { url: URL_UU8, label: 'UU 8/2016 tentang Penyandang Disabilitas (Pasal 41)' },
    { url: URL_PP13, label: 'PP 13/2020 tentang Akomodasi yang Layak (Pasal 12)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 5 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti penilaian terapis atau guru pendidikan khusus.',
});

// ---------------------------------------------------------------------------
// Artikel 3: anggaran pendidikan khusus (8 Des 2026)
// ---------------------------------------------------------------------------
const URL_SETNEG = 'https://www.setneg.go.id/baca/index/alokasi_anggaran_pendidikan_2026_rp7578_triliun_naik_98_persen_dari_outlook_2025';
const URL_UUD = 'https://id.wikisource.org/wiki/Undang-Undang_Dasar_Negara_Republik_Indonesia_Tahun_1945/Perubahan_IV';
const s3 = [
  ['pengertian', 'Pengertian anggaran pendidikan khusus'],
  ['angka', 'Gambaran angka anggaran pendidikan nasional'],
  ['dasar', 'Dasar hukum pendanaan'],
  ['fasilitasi', 'Apa yang dibiayai: empat bentuk fasilitasi'],
  ['bos', 'Dana BOS untuk SLB dan sekolah reguler'],
  ['hak-biaya', 'Hak biaya pendidikan dan beasiswa'],
  ['uld-dana', 'Dana untuk Unit Layanan Disabilitas'],
  ['yayasan', 'Peran yayasan dan donasi masyarakat'],
  ['orang-tua', 'Yang bisa dilakukan orang tua dan sekolah'],
  ['catatan', 'Catatan tentang angka'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const f3 = [
  { q: 'Apa yang dimaksud dengan anggaran pendidikan khusus?', a: 'Istilah ini dipakai orang untuk menyebut dana yang dialokasikan bagi pendidikan peserta didik penyandang disabilitas, baik di sekolah luar biasa maupun sekolah inklusif. Dalam hukum Indonesia tidak ada satu pos tunggal bernama itu. Dananya tersebar pada anggaran pendidikan di APBN dan APBD, fasilitasi akomodasi yang layak, bantuan operasional sekolah, beasiswa, dan unit layanan disabilitas.' },
  { q: 'Berapa persen anggaran negara untuk pendidikan?', a: 'UUD 1945 Pasal 31 ayat (4) mewajibkan negara memprioritaskan anggaran pendidikan sekurang-kurangnya dua puluh persen dari APBN serta dari APBD untuk memenuhi kebutuhan penyelenggaraan pendidikan nasional. Angka dua puluh persen ini untuk seluruh pendidikan nasional, tidak dipisah khusus untuk pendidikan disabilitas.' },
  { q: 'Apakah pemerintah wajib mendanai akomodasi yang layak di sekolah?', a: 'PP 13/2020 Pasal 3 mewajibkan pemerintah pusat dan daerah memfasilitasi lembaga pendidikan dalam menyediakan akomodasi yang layak. Pasal 4 menyebut fasilitasi dilakukan paling sedikit melalui dukungan anggaran dan/atau bantuan pendanaan, sarana dan prasarana, pendidik dan tenaga kependidikan, serta kurikulum, secara bertahap dan sesuai kemampuan keuangan negara atau daerah.' },
  { q: 'Apakah SLB mendapat dana BOS?', a: 'Ya. Permendikdasmen 8/2026 Pasal 8 menyebut satuan pendidikan penerima Dana BOS meliputi SD, SMP, SMA, SLB, dan SMK. Besaran BOS reguler dihitung dari satuan biaya per daerah dikalikan jumlah murid yang memiliki NISN, dan Pasal 26 menetapkan bahwa SLB dengan murid kurang dari 60 dihitung sebagai 60 murid untuk penghitungan alokasi.' },
  { q: 'Apakah sekolah inklusi mendapat dana tambahan untuk murid disabilitas?', a: 'Dalam teks Permendikdasmen 8/2026 yang kami baca, kata disabilitas tidak muncul pada pasal-pasal penghitungan Dana BOS. Sekolah reguler penyelenggara inklusi menerima BOS sebagai SD, SMP, atau SMA menurut jumlah murid. Pendanaan akomodasi lain, bila ada, datang dari mekanisme fasilitasi PP 13/2020 dan kebijakan daerah, sehingga tiap daerah bisa berbeda.' },
  { q: 'Siapa yang menanggung biaya pendidikan anak dari keluarga tidak mampu?', a: 'UU 8/2016 Pasal 40 ayat (6) mewajibkan pemerintah dan pemerintah daerah menyediakan beasiswa bagi peserta didik penyandang disabilitas berprestasi yang orang tuanya tidak mampu membiayai pendidikannya. Ayat (7) mewajibkan penyediaan biaya pendidikan untuk anak dari penyandang disabilitas yang tidak mampu membiayai pendidikannya.' },
  { q: 'Apakah dana BOS boleh dipakai untuk membayar honor guru?', a: 'Boleh dengan batas. Permendikdasmen 8/2026 Pasal 42 ayat (4) menyebut pembayaran honor paling banyak 20 persen dari alokasi BOS reguler untuk sekolah negeri dan 40 persen untuk sekolah yang diselenggarakan masyarakat. Pasal 43 menetapkan syarat guru penerima honor, antara lain bukan aparatur sipil negara dan tercatat di Dapodik.' },
  { q: 'Bagaimana orang tua bisa mencari bantuan biaya untuk anak ABK?', a: 'Mulailah dari sekolah dan dinas pendidikan atau dinas sosial setempat, lalu pelajari program pemerintah yang tersedia. Artikel kami tentang cara mengajukan bantuan pemerintah untuk anak disabilitas dan program pemerintah untuk penyandang disabilitas membahas langkahnya. Kartu penyandang disabilitas sering menjadi syarat awal.' },
];

addDiagram(`${IMG}/anggaran-pendidikan-khusus-fasilitasi.webp`, svg.flow('Empat bentuk fasilitasi pemerintah', 'Minimal fasilitasi menurut PP 13/2020 Pasal 4', [
  { h: 'Anggaran dan pendanaan', d: 'Dialokasikan dalam APBN dan/atau APBD sesuai kemampuan keuangan negara atau daerah.' },
  { h: 'Sarana dan prasarana', d: 'Pengadaan dan pemeliharaan yang memenuhi aspek aksesibilitas bangunan dan lingkungan.' },
  { h: 'Pendidik dan tenaga kependidikan', d: 'Mata kuliah inklusi untuk calon guru, guru pendidikan khusus, dan pelatihan.' },
  { h: 'Kurikulum', d: 'Standar lulusan, isi, proses, dan penilaian yang sesuai kebutuhan peserta didik disabilitas.' },
]));
addDiagram(`${IMG}/anggaran-pendidikan-khusus-bos.webp`, svg.cards('Aturan penggunaan Dana BOS Reguler', 'Permendikdasmen 8/2026 Pasal 42', [
  { h: 'Wajib', items: ['Pengembangan perpustakaan', 'Paling sedikit 10 persen untuk penyediaan buku'] },
  { h: 'Batas atas', items: ['Pemeliharaan sarana: paling banyak 20 persen', 'Honor sekolah negeri: paling banyak 20 persen', 'Honor sekolah swasta: paling banyak 40 persen'] },
]));
addDiagram(`${IMG}/anggaran-pendidikan-khusus-hak.webp`, svg.cards('Hak biaya dalam UU 8/2016 Pasal 40', 'Kewajiban pemerintah dan pemerintah daerah', [
  { h: 'Ayat (6) Beasiswa', items: ['Untuk peserta didik penyandang disabilitas berprestasi', 'Orang tuanya tidak mampu membiayai pendidikan'] },
  { h: 'Ayat (7) Biaya pendidikan', items: ['Untuk anak dari penyandang disabilitas', 'Yang tidak mampu membiayai pendidikannya'] },
]));

const b3 = [
  p('<strong>Anggaran pendidikan khusus</strong> adalah sebutan sehari-hari untuk dana yang membiayai pendidikan peserta didik penyandang disabilitas, baik di sekolah luar biasa maupun sekolah inklusif. Di hukum Indonesia tidak ada satu pos bernama itu. Dananya tersebar pada anggaran pendidikan APBN dan APBD, fasilitasi akomodasi yang layak menurut PP 13/2020, Dana BOS menurut Permendikdasmen 8/2026, beasiswa dan biaya pendidikan menurut UU 8/2016, serta dukungan untuk Unit Layanan Disabilitas.'),
  p('Orang tua dan pengelola sekolah sering bingung membedakan siapa membiayai apa. Artikel ini merapikan dasar hukumnya pasal demi pasal, menjelaskan cara kerja Dana BOS untuk SLB dan sekolah reguler, membahas hak biaya dan beasiswa, serta menunjukkan bagaimana yayasan dan donasi masyarakat melengkapi. Gambaran biaya yang ditanggung keluarga ada di artikel ' + a('berapa-biaya-terapi-anak-berkebutuhan-khusus', 'biaya terapi anak berkebutuhan khusus') + ' dan ' + a('biaya-shadow-teacher-per-bulan', 'biaya shadow teacher per bulan') + '.'),
  toc(s3),
  h2('pengertian', 'Pengertian anggaran pendidikan khusus'),
  p('Pendidikan khusus dalam sistem pendidikan nasional adalah pendidikan bagi peserta didik yang memiliki kebutuhan khusus, yang bisa diselenggarakan di satuan pendidikan khusus seperti SLB atau di sekolah reguler melalui pendidikan inklusif. UU 8/2016 Pasal 40 ayat (2) menyebut keduanya sebagai jalur pendidikan untuk penyandang disabilitas. Jadi anggaran pendidikan khusus sesungguhnya mencakup dua jalur itu sekaligus.'),
  p('Karena tidak ada pos tunggal, cara terbaik memahaminya adalah mengikuti alur uangnya. Negara menetapkan porsi anggaran pendidikan secara umum, pemerintah menyalurkan sebagian lewat belanja pusat dan transfer ke daerah, lalu satuan pendidikan menerimanya dalam bentuk dana operasional, bantuan sarana, atau layanan pendukung. Perbedaan jalur SLB dan inklusi dijelaskan di ' + a('apa-perbedaan-sekolah-inklusi-dan-slb', 'perbedaan sekolah inklusi dan SLB') + '.'),
  h2('angka', 'Gambaran angka anggaran pendidikan nasional'),
  p('Untuk memberi skala, berikut angka yang dirilis Sekretariat Negara pada 21 Agustus 2025 dari pemaparan Menteri Keuangan dalam rapat kerja Badan Anggaran DPR. Angka ini adalah rancangan anggaran (RAPBN) 2026, bukan realisasi. Pemerintah menyebut anggaran pendidikan 2026 sebesar Rp757,8 triliun, naik 9,8 persen dari outlook 2025 sebesar Rp690 triliun, dengan porsi 20 persen dari belanja negara. Angka final dalam undang-undang dan peraturan turunannya bisa berbeda, sehingga periksa dokumen APBN yang berlaku.'),
  table('Sebagian rincian RAPBN 2026 bidang pendidikan (rilis Setneg, 21 Agustus 2025)', ['Pos', 'Nilai', 'Keterangan'], [
    ['Anggaran pendidikan 2026', 'Rp757,8 triliun', 'Naik 9,8 persen dari outlook 2025 sebesar Rp690 triliun'],
    ['Bantuan Operasional Sekolah (BOS)', 'Rp64,3 triliun', 'Untuk 53,6 juta siswa'],
    ['Bantuan operasional PAUD', 'Rp5,1 triliun', 'Untuk 7,7 juta siswa'],
    ['Program Indonesia Pintar (PIP)', 'Rp15,5 triliun', 'Untuk 21,1 juta siswa SD, SMP, dan SMA'],
    ['Transfer ke daerah', 'Rp253,4 triliun', 'Antara lain tunjangan guru, BOS, PAUD, dan kesetaraan'],
  ]),
  p('Angka-angka itu menunjukkan bahwa dana pendidikan terutama mengalir lewat pos umum seperti BOS, tunjangan guru, dan transfer ke daerah. Rincian yang dirilis tidak memisahkan porsi khusus untuk pendidikan disabilitas, jadi kami tidak mengarang angka untuk itu. Pendidikan khusus menerima bagiannya melalui pos-pos umum tersebut serta fasilitasi yang diatur PP 13/2020.'),
  h2('dasar', 'Dasar hukum pendanaan'),
  p('Ada tiga lapis dasar hukum yang perlu diketahui. Lapis pertama adalah konstitusi: UUD 1945 Pasal 31 ayat (4) menyebut negara memprioritaskan anggaran pendidikan sekurang-kurangnya dua puluh persen dari APBN serta dari APBD untuk memenuhi kebutuhan penyelenggaraan pendidikan nasional. Angka dua puluh persen ini berlaku untuk seluruh pendidikan nasional dan tidak dipisah untuk pendidikan disabilitas.'),
  p('Lapis kedua adalah UU 8/2016 tentang Penyandang Disabilitas. Pasal 40 ayat (1) mewajibkan pemerintah dan pemerintah daerah menyelenggarakan dan/atau memfasilitasi pendidikan bagi penyandang disabilitas di setiap jalur, jenis, dan jenjang. Pasal 43 ayat (1) mewajibkan pemerintah memfasilitasi lembaga pendidikan menyediakan akomodasi yang layak. Lapis ketiga adalah aturan pelaksana: PP 13/2020 dan peraturan menteri tentang dana operasional satuan pendidikan.'),
  table('Lapisan dasar hukum pendanaan pendidikan disabilitas', ['Lapisan', 'Aturan', 'Isi yang relevan dengan dana'], [
    ['Konstitusi', 'UUD 1945 Pasal 31 ayat (4)', 'Anggaran pendidikan sekurang-kurangnya 20 persen dari APBN dan APBD'],
    ['Undang-undang', 'UU 8/2016 Pasal 40 dan 43', 'Kewajiban menyelenggarakan atau memfasilitasi pendidikan, beasiswa, biaya pendidikan, dan fasilitasi akomodasi'],
    ['Peraturan pemerintah', 'PP 13/2020 Pasal 3 sampai 5 dan 21', 'Fasilitasi anggaran, sarana, tenaga pendidik, kurikulum, dan pembentukan ULD'],
    ['Peraturan menteri', 'Permendikdasmen 8/2026', 'Juknis Dana BOS: penerima, cara hitung, komponen penggunaan'],
  ]),
  dok('21-jan-2026-anak-anak-belajar-bersama-guru-013', 900, 1200, 'Anak-anak belajar bersama guru di ruang kelas dengan papan tulis putih di dinding', 'Kegiatan belajar bersama guru di Sekolah Inklusi Taruna Imani, sekolah inklusi yang dikelola yayasan. Biaya operasional sekolah semacam ini berasal dari beberapa sumber.'),
  h2('fasilitasi', 'Apa yang dibiayai: empat bentuk fasilitasi'),
  p('PP 13/2020 Pasal 4 ayat (1) menyebut fasilitasi penyediaan akomodasi yang layak dilakukan paling sedikit melalui empat hal: dukungan anggaran dan/atau bantuan pendanaan, sarana dan prasarana, penyiapan pendidik dan tenaga kependidikan, serta kurikulum. Pasal 4 ayat (2) menambahkan bahwa fasilitasi diberikan bertahap dengan memprioritaskan lembaga yang sudah menerima peserta didik penyandang disabilitas.'),
  diag(`${IMG}/anggaran-pendidikan-khusus-fasilitasi.webp`, 'Diagram empat langkah bentuk fasilitasi pemerintah: anggaran, sarana prasarana, pendidik, dan kurikulum', 'Empat bentuk fasilitasi minimal menurut PP 13/2020 Pasal 4. Pendanaannya dialokasikan dalam APBN dan/atau APBD.'),
  p('Pasal 5 ayat (1) menjelaskan bahwa dukungan anggaran dilakukan melalui pengalokasian dalam APBN dan/atau APBD sesuai dengan ketentuan peraturan perundang-undangan dan kemampuan keuangan negara atau daerah. Frasa terakhir itu penting. Karena bergantung pada kemampuan keuangan, wajar bila pelaksanaan antar daerah berbeda, dan fasilitasi diberikan bertahap.'),
  p('Untuk pendidik, Pasal 5 ayat (3) memuat tiga cara: mata kuliah pendidikan inklusif dalam program calon guru, penyediaan guru pendidikan khusus pada lembaga yang menerima peserta didik disabilitas, dan pelatihan pendidik yang dilakukan melalui tahapan penentuan kebutuhan, sasaran, program, pelaksanaan, dan penilaian. Pelatihan guru dibahas di ' + a('pelatihan-guru-inklusi', 'pelatihan guru inklusi') + '. Untuk kurikulum, Pasal 5 ayat (4) menyebut pengembangan standar kompetensi lulusan, isi, proses, dan penilaian yang sesuai kebutuhan peserta didik disabilitas, seperti diulas di ' + a('kurikulum-fungsional-untuk-anak-tunagrahita', 'kurikulum fungsional') + '.'),
  h2('bos', 'Dana BOS untuk SLB dan sekolah reguler'),
  p('Dana Bantuan Operasional Satuan Pendidikan atau BOSP adalah sumber dana operasional yang paling dikenal sekolah. Petunjuk teknisnya diatur Permendikdasmen 8/2026 yang ditetapkan pada 5 Februari 2026. Pasal 8 menyebut penerima Dana BOS meliputi SD, SMP, SMA, SLB, dan SMK. SLB didefinisikan pada Pasal 1 angka 25 sebagai bentuk satuan pendidikan khusus yang terintegrasi pada jalur formal untuk jenjang pendidikan dasar sampai menengah dalam satu manajemen pengelolaan.'),
  p('Menurut Pasal 25, besaran alokasi Dana BOS Reguler dihitung dari satuan biaya pada masing-masing daerah yang ditetapkan Menteri, dikalikan jumlah murid yang memiliki NISN berdasarkan data Dapodik tanggal 31 Agustus tahun anggaran sebelumnya. Artinya ketepatan data murid sangat menentukan. Pasal 26 memberi ketentuan khusus: SLB, sekolah terintegrasi, dan satuan pendidikan di daerah khusus dengan murid kurang dari 60 dihitung sebagai 60 murid.'),
  p('Aturan 60 murid itu membantu SLB yang jumlah muridnya sedikit karena rombongan belajar di SLB biasanya kecil. Meski demikian, dalam teks yang kami baca, kata disabilitas tidak muncul pada pasal penghitungan alokasi. Sekolah reguler penyelenggara inklusi menerima BOS sebagai SD, SMP, atau SMA menurut jumlah murid. Kami sengaja tidak menyebut nominal per murid karena satuan biayanya ditetapkan Menteri per daerah dan bisa berubah.'),
  diag(`${IMG}/anggaran-pendidikan-khusus-bos.webp`, 'Diagram dua kartu aturan penggunaan Dana BOS Reguler: komponen wajib perpustakaan dan batas atas pemeliharaan serta honor', 'Aturan penggunaan Dana BOS Reguler menurut Permendikdasmen 8/2026 Pasal 42.'),
  p('Pasal 42 ayat (1) mendaftar komponen penggunaan BOS Reguler, antara lain penerimaan murid baru, perpustakaan, kegiatan pembelajaran dan ekstrakurikuler, asesmen, administrasi, pengembangan profesi guru, langganan daya dan jasa, pemeliharaan sarana, alat multimedia pembelajaran, dan honor. Pengembangan perpustakaan wajib dengan paling sedikit 10 persen dialokasikan untuk buku. Pemeliharaan sarana paling banyak 20 persen, dan honor paling banyak 20 persen untuk sekolah negeri serta 40 persen untuk sekolah yang diselenggarakan masyarakat.'),
  table('Ringkasan aturan Dana BOS yang paling sering ditanyakan', ['Topik', 'Aturan', 'Pasal'], [
    ['Penerima', 'SD, SMP, SMA, SLB, dan SMK', 'Pasal 8'],
    ['Cara hitung BOS Reguler', 'Satuan biaya per daerah dikali jumlah murid ber-NISN (data Dapodik 31 Agustus tahun sebelumnya)', 'Pasal 25'],
    ['Minimal murid SLB', 'Kurang dari 60 murid dihitung 60', 'Pasal 26'],
    ['Perpustakaan', 'Komponen wajib, paling sedikit 10 persen untuk buku', 'Pasal 42 ayat (2)'],
    ['Pemeliharaan sarana', 'Paling banyak 20 persen', 'Pasal 42 ayat (3)'],
    ['Honor', 'Paling banyak 20 persen (negeri) dan 40 persen (diselenggarakan masyarakat)', 'Pasal 42 ayat (4)'],
    ['BOS Afirmasi', 'Untuk penguatan akses dan mutu satuan pendidikan, besarannya ditetapkan Menteri', 'Pasal 46 dan 27'],
  ]),
  h2('hak-biaya', 'Hak biaya pendidikan dan beasiswa'),
  p('Selain dana operasional sekolah, UU 8/2016 menjamin dukungan biaya langsung bagi peserta didik. Pasal 40 ayat (6) mewajibkan pemerintah dan pemerintah daerah menyediakan beasiswa bagi peserta didik penyandang disabilitas berprestasi yang orang tuanya tidak mampu membiayai pendidikannya. Pasal 40 ayat (7) mewajibkan penyediaan biaya pendidikan untuk anak dari penyandang disabilitas yang tidak mampu membiayai pendidikannya.'),
  diag(`${IMG}/anggaran-pendidikan-khusus-hak.webp`, 'Diagram dua kartu hak biaya: beasiswa untuk peserta didik disabilitas berprestasi dan biaya pendidikan untuk anak dari penyandang disabilitas', 'Dua kewajiban pembiayaan langsung dalam UU 8/2016 Pasal 40.'),
  p('Pasal 40 juga mewajibkan pemerintah mengikutsertakan anak penyandang disabilitas dalam program wajib belajar 12 tahun dan mengutamakan mereka bersekolah di lokasi yang dekat tempat tinggalnya. Bagi yang belum berpendidikan formal, pemerintah daerah memfasilitasi ijazah pendidikan dasar dan menengah melalui program kesetaraan. Panduan praktis mengajukan bantuan ada di ' + a('cara-mengajukan-bantuan-pemerintah-untuk-anak-disabilitas', 'cara mengajukan bantuan pemerintah untuk anak disabilitas') + ', ' + a('apa-saja-program-pemerintah-untuk-penyandang-disabilitas', 'program pemerintah untuk penyandang disabilitas') + ', dan ' + a('program-rehabilitasi-sosial-anak-disabilitas-kemensos', 'program rehabilitasi sosial Kemensos') + '.'),
  p('Keluarga yang menjalani homeschooling punya skema tersendiri, dibahas di ' + a('bantuan-biaya-homeschooling', 'bantuan biaya homeschooling') + ' dan ' + a('biaya-homeschooling', 'biaya homeschooling') + '. Untuk beban kesehatan, lihat ' + a('asuransi-kesehatan-untuk-anak-disabilitas', 'asuransi kesehatan untuk anak disabilitas') + '. Kartu penyandang disabilitas biasanya diminta sebagai bukti, sehingga cara mengurusnya perlu diketahui lewat ' + a('kartu-disabilitas', 'kartu disabilitas') + '.'),
  dok('21-jan-2026-anak-anak-belajar-di-rumah-002', 1209, 907, 'Siswa belajar di ruang kelas lapang dengan meja lipat rendah dan lukisan dinding di latar belakang', 'Ruang belajar di Sekolah Inklusi Taruna Imani. Sarana belajar yang sederhana tetap memerlukan biaya perawatan dan guru yang terlatih.'),
  h2('uld-dana', 'Dana untuk Unit Layanan Disabilitas'),
  p('Unit Layanan Disabilitas juga memerlukan dukungan dana. PP 13/2020 Pasal 21 menyebut fasilitasi pembentukan ULD pada pendidikan anak usia dini, dasar, dan menengah dilakukan paling sedikit dalam bentuk pembentukan unit, penyediaan dukungan anggaran dan/atau bantuan pendanaan melalui APBN dan/atau APBD, perekrutan sumber daya manusia, dan peningkatan kompetensi petugas. Untuk pendidikan tinggi, Pasal 21 ayat (2) menyebut kebijakan kemudahan pembentukan dan dukungan anggaran.'),
  p('ULD pada tingkat dasar dan menengah dibentuk melalui penguatan fungsi perangkat daerah yang mengurus pendidikan (Pasal 22), sehingga biayanya melekat pada anggaran daerah. Fungsi ULD, dari pelatihan guru sampai penyediaan media dan alat bantu, dibahas di ' + a('apa-itu-aksesibilitas-pendidikan', 'apa itu aksesibilitas pendidikan') + '.'),
  h2('yayasan', 'Peran yayasan dan donasi masyarakat'),
  p('Di lapangan, banyak sekolah inklusif dan lembaga layanan disabilitas diselenggarakan oleh yayasan atau masyarakat. PP 13/2020 Pasal 1 angka 5 mengakui satuan pendidikan yang diselenggarakan masyarakat sebagai lembaga penyelenggara pendidikan, sehingga mereka juga termasuk yang difasilitasi secara bertahap. Namun fasilitasi pemerintah belum selalu cukup, dan di titik inilah donasi, zakat, dan program tanggung jawab sosial perusahaan melengkapi.'),
  p('YUKA mengelola Sekolah Inklusi Taruna Imani di Sleman. Kami berusaha transparan tentang cara dana dipakai, dan informasi program tersedia di ' + '<a href="/program">halaman program</a>' + '. Bila Anda ingin berkontribusi, tersedia ' + '<a href="/donasi-pendidikan-abk">donasi pendidikan ABK</a>' + ', ' + '<a href="/zakat-pendidikan-abk">zakat pendidikan ABK</a>' + ', dan ' + '<a href="/csr-pendidikan-inklusi">CSR pendidikan inklusi</a>' + '. Pengertian lembaga seperti ini dijelaskan di ' + a('yayasan-sosial-anak-berkebutuhan-khusus', 'yayasan sosial anak berkebutuhan khusus') + '.'),
  h2('orang-tua', 'Yang bisa dilakukan orang tua dan sekolah'),
  ol([
    'Pastikan data anak tercatat di Dapodik sekolah dengan benar. Karena BOS dihitung dari murid ber-NISN pada data 31 Agustus, ketelitian data berpengaruh pada alokasi tahun berikutnya.',
    'Laporkan peserta didik disabilitas ke dinas pendidikan, karena PP 13/2020 Pasal 18 menjadikan laporan itu dasar penetapan sekolah penerima fasilitasi.',
    'Catat kebutuhan akomodasi yang konkret beserta perkiraan biayanya, lalu ajukan ke dinas pendidikan atau ULD, bukan hanya meminta secara lisan.',
    'Bagi keluarga kurang mampu, siapkan kartu disabilitas, surat keterangan tidak mampu, dan dokumen asesmen. Mulai dari ' + a('asesmen-abk', 'asesmen ABK') + '.',
    'Bandingkan biaya sekolah, terapi, dan pendamping dari beberapa pilihan, misalnya lewat ' + a('anak-abk-harus-sekolah-dimana', 'panduan memilih sekolah') + ' dan ' + a('cara-memilih-shadow-teacher', 'cara memilih shadow teacher') + '.',
  ]),
  h2('catatan', 'Catatan tentang angka'),
  p('Angka rupiah pada artikel ini berasal dari rilis resmi Setneg tentang RAPBN 2026 dan merupakan angka rancangan. Nilai BOS per murid sengaja tidak dimuat karena satuan biayanya ditetapkan Menteri per daerah dan berubah. Sumber paling tepat untuk nominal terbaru adalah undang-undang APBN tahun berjalan, keputusan menteri tentang satuan biaya BOS di daerah Anda, dan dinas pendidikan setempat. Yang relatif stabil adalah prinsip dan pasalnya, dan itulah yang kami rangkum di sini.'),
  p('Kesimpulannya, pendanaan pendidikan disabilitas di Indonesia berlapis: konstitusi mewajibkan porsi minimal anggaran pendidikan, undang-undang menjamin beasiswa dan fasilitasi, peraturan pemerintah merinci bentuknya, dan peraturan menteri mengatur dana operasional sekolah. Memahami lapisan ini membantu orang tua dan sekolah tahu pintu mana yang diketuk lebih dulu.'),
  h2('faq', 'Pertanyaan yang sering diajukan'),
  faqBlock(f3),
];

articles.push({
  slug: 'anggaran-pendidikan-khusus',
  titleTag: 'Anggaran Pendidikan Khusus: Sumber Dana, BOS SLB, dan Hak Biaya | YUKA',
  metaDesc: 'Anggaran pendidikan khusus di Indonesia: dasar hukum UUD 1945, UU 8/2016, PP 13/2020, Dana BOS untuk SLB dan sekolah reguler, hak beasiswa dan biaya pendidikan, dana Unit Layanan Disabilitas, serta peran yayasan.',
  keywords: 'anggaran pendidikan khusus, dana bos slb, biaya pendidikan anak disabilitas, beasiswa disabilitas, pendanaan pendidikan inklusif',
  ogTitle: 'Anggaran Pendidikan Khusus di Indonesia',
  ogDesc: 'Dari mana dana pendidikan anak disabilitas berasal: dasar hukum, Dana BOS SLB, beasiswa, dan fasilitasi akomodasi.',
  h1: 'Anggaran Pendidikan Khusus: Sumber Dana, BOS untuk SLB, dan Hak Biaya Pendidikan',
  crumb: 'Anggaran Pendidikan Khusus',
  category: 'Pendidikan',
  datePublished: '2026-12-08T08:00:00+07:00', dateModified: '2026-12-08T08:00:00+07:00',
  dateDisplay: '8 Desember 2026', readTime: '15 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${DOK}/21-jan-2026-siswa-belajar-ruang-kelas-tradisional-006.webp`, w: 1209, h: 907,
    alt: 'Tiga siswa belajar dengan meja lipat di ruang berlantai terakota dengan papan nama Taruna Imani',
    caption: 'Siswa belajar di Sekolah Inklusi Taruna Imani. Pendidikan anak disabilitas dibiayai dari beberapa sumber yang saling melengkapi.',
    credit: KREDIT_DOK,
  },
  bodyHtml: b3.join('\n'), faq: f3,
  related: [
    { href: '/artikel/cara-mengajukan-bantuan-pemerintah-untuk-anak-disabilitas', title: 'Bantuan Pemerintah', desc: 'Cara mengajukan bantuan untuk anak disabilitas.' },
    { href: '/artikel/apa-itu-aksesibilitas-pendidikan', title: 'Aksesibilitas Pendidikan', desc: 'Arti, dasar hukum, dan contoh akomodasi.' },
    { href: '/artikel/kebijakan-pendidikan-inklusi-di-indonesia', title: 'Kebijakan Pendidikan Inklusi', desc: 'Ikhtisar kebijakan pendidikan inklusi.' },
  ],
  tags: ['AnggaranPendidikan', 'DanaBOS', 'PendidikanInklusif'],
  sources: [
    { url: URL_SETNEG, label: 'Setneg: Alokasi Anggaran Pendidikan 2026 Rp757,8 Triliun (RAPBN, 21 Agustus 2025)' },
    { url: URL_UUD, label: 'UUD 1945 Perubahan IV, Pasal 31 ayat (4)' },
    { url: URL_UU8, label: 'UU 8/2016 tentang Penyandang Disabilitas (Pasal 40 sampai 43)' },
    { url: URL_PP13, label: 'PP 13/2020 tentang Akomodasi yang Layak (Pasal 3 sampai 5, 18, 21 sampai 24)' },
    { url: URL_PERMEN8, label: 'Permendikdasmen 8/2026 tentang Petunjuk Teknis Pengelolaan Dana BOSP (Pasal 8, 25, 26, 42, 46)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 5 Desember 2026 pada teks resmi. Artikel ini informasi umum, bukan nasihat hukum atau keuangan. Angka rupiah adalah angka rancangan RAPBN 2026 dan dapat berbeda dari angka final.',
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
