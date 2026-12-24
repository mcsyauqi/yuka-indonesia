'use strict';
/*
 * Generator artikel stok antrean 1 sampai 5 Januari 2027 (situs #12 Yuka).
 *
 * Hero dan foto isi: foto asli Wikimedia Commons berlisensi, kredit terlihat di keterangan. Diagram SVG
 * dari scripts/lib/diagram-svg.js. Nol gambar AI. Nol foto dokumentasi YUKA: semua foto di Dokumentasi/
 * sudah dipakai artikel lain (dicek 24 Des 2026), dan foto kegiatan lama tidak dipakai ulang untuk klaim lain.
 *
 *   node scripts/generate-stok-20270101-05.js --prepare   # tulis SVG diagram
 *   node scripts/generate-stok-20270101-05.js --raster    # SVG -> WebP (sharp)
 *   node scripts/generate-stok-20270101-05.js [slug]      # render artikel/*.html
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
const diag = (file, alt, caption) => `<figure><img src="/${file}" alt="${alt}" width="1200" height="${tinggi[file]}" loading="lazy"><figcaption>${caption}<span class="kredit">Diagram: Tim YUKA.</span></figcaption></figure>`;
const p = (text) => `<p>${text}</p>`;
const toc = (sections) => `<div class="toc"><h3>Daftar Isi</h3><ol>${sections.map(([id, title]) => `<li><a href="#${id}">${title}</a></li>`).join('')}</ol></div>`;
const ext = (url, text) => `<a href="${url}" target="_blank" rel="nofollow noopener">${text}</a>`;
const table = (caption, head, rows) => `<div class="table-wrap"><table><caption>${caption}</caption><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const a = (slug, text) => `<a href="/artikel/${slug}">${text}</a>`;
const faqBlock = (faq) => faq.map((f) => `<h3>${f.q}</h3>${p(f.a)}`).join('\n');

const diagrams = {};
const articles = [];
// Pangkas ruang kosong di bawah diagram: tinggi kanvas mengikuti isi (kanvas bawaan 760 px).
const tinggi = {};
const addDiagram = (file, markup) => {
  const isi = markup.split('\n').slice(4, -3).join('\n');
  const bawah = [...isi.matchAll(/<rect[^>]* y="([\d.]+)"[^>]* height="([\d.]+)"/g)].map((m) => +m[1] + +m[2])
    .concat([...isi.matchAll(/<text[^>]* y="([\d.]+)"/g)].map((m) => +m[1] + 8));
  const h = Math.min(760, Math.ceil(Math.max(...bawah) + 72));
  tinggi[file] = h;
  diagrams[file] = markup.replace('viewBox="0 0 1200 760" width="1200" height="760"', `viewBox="0 0 1200 ${h}" width="1200" height="${h}"`)
    .replace('<rect width="1200" height="760" fill="#FFFFFF"/>', `<rect width="1200" height="${h}" fill="#FFFFFF"/>`)
    .replace('y="738" text-anchor="end"', `y="${h - 22}" text-anchor="end"`);
};

const DOK = 'Foto: Dokumentasi YUKA (Yayasan Ukhuwah Kaffah Amanatullah).';
const dok = (file, alt, caption) => `<figure><img src="/${file}" alt="${alt}" width="1200" height="800" loading="lazy"><figcaption>${caption}<span class="kredit">${DOK}</span></figcaption></figure>`;


// ---------------------------------------------------------------------------
// Artikel 1: elopement anak autis (1 Jan 2027)
// Keyword: "strategi mengatasi elopement anak autis" (tab Riset Keyword Batch 5)
// ---------------------------------------------------------------------------
{
const U = {
  cdc: 'https://www.cdc.gov/child-development/disability-safety/wandering.html',
  and: 'https://pubmed.ncbi.nlm.nih.gov/23045563/',
  kie: 'https://pubmed.ncbi.nlm.nih.gov/26845701/',
  cc: 'https://health.clevelandclinic.org/autism-elopement',
  cnh: 'https://riseandshine.childrensnational.org/elopement-and-wandering-in-children-with-autism/',
  spark: 'https://sparkforautism.org/discover_article/tips-for-preventing-wandering/',
  hs: 'https://hellosehat.com/hidup-sehat/pertolongan-pertama/daftar-nomor-telepon-darurat/',
};
addDiagram(`${IMG}/elopement-pemicu.webp`, svg.grid('Mengapa anak pergi tanpa pengawasan', 'Dirangkum dari Cleveland Clinic, CDC, dan SPARK', ['Dorongan', 'Contoh kejadian', 'Yang bisa disiapkan'], [
  ['Mengejar sesuatu', 'Menuju kolam, rel kereta, atau toko favorit', 'Jadwalkan kunjungan, sediakan gambar tempatnya'],
  ['Menghindari sesuatu', 'Lari dari suara keras atau tugas sulit', 'Ajarkan kartu jeda dan siapkan sudut tenang'],
  ['Takut mendadak', 'Lari karena petir atau anjing', 'Latih kata berhenti dan pegangan tangan'],
  ['Rutinitas berubah', 'Liburan, guru baru, pindah rumah', 'Beri tahu lebih awal dengan jadwal visual'],
  ['Senang berlari', 'Tertawa saat dikejar', 'Tetap tenang, beri waktu lari yang aman'],
]));
addDiagram(`${IMG}/elopement-lapisan.webp`, svg.cards('Empat lapis pengaman', 'Tidak ada satu alat yang cukup, jadi gabungkan beberapa lapis', [
  { h: 'Rumah', items: ['Kunci di luar jangkauan', 'Bel atau alarm pintu', 'Tanda berhenti di pintu', 'Pagar dan kolam tertutup'] },
  { h: 'Anak', items: ['Latihan kata berhenti', 'Kartu minta jeda', 'Menyebut nama dan nomor', 'Belajar berenang'] },
  { h: 'Identitas', items: ['Gelang atau kartu', 'Foto terbaru', 'Baju mudah dikenali'] },
  { h: 'Lingkungan', items: ['Tetangga diberi tahu', 'Rencana di sekolah', 'Grup pesan darurat'] },
]));
addDiagram(`${IMG}/elopement-menit-pertama.webp`, svg.flow('Saat anak tidak terlihat', 'Urutan kerja yang disepakati sebelum kejadian', [
  { h: 'Cek air dulu', d: 'Kolam, sungai, selokan, bak, dan sumur terdekat.' },
  { h: 'Bagi tugas', d: 'Satu orang tinggal di rumah, yang lain menyebar.' },
  { h: 'Minta bantuan', d: 'Hubungi polisi atau layanan darurat, jangan menunggu lama.' },
  { h: 'Kirim data anak', d: 'Foto hari itu, ciri, cara berkomunikasi.' },
  { h: 'Cek tempat favorit', d: 'Mulai dari lokasi yang biasa ia tuju.' },
  { h: 'Sambut tenang', d: 'Tanpa bentakan, lalu catat kejadiannya.' },
]));
addDiagram(`${IMG}/elopement-catatan.webp`, svg.grid('Contoh catatan kejadian', 'Contoh isian untuk latihan, bukan data anak sungguhan', ['Yang dicatat', 'Contoh isian', 'Gunanya'], [
  ['Waktu dan tempat', 'Sabtu sore, pintu samping rumah', 'Menemukan jam dan titik rawan'],
  ['Sebelum pergi', 'Tamu datang, suasana ramai', 'Mengenali pemicu'],
  ['Tanda awal', 'Menutup telinga, melirik pintu', 'Bertindak sebelum anak berlari'],
  ['Ditemukan di mana', 'Dekat kolam ikan tetangga', 'Menentukan lokasi pencarian'],
  ['Tindak lanjut', 'Pasang bel, siapkan ruang tenang', 'Memperbaiki rencana'],
]));
const sec = [['pengertian', 'Apa itu elopement'], ['seberapa-sering', 'Seberapa sering terjadi dan apa risikonya'], ['penyebab', 'Mengapa anak pergi tanpa pengawasan'], ['rumah', 'Mengamankan rumah tanpa mengurung anak'], ['keterampilan', 'Keterampilan yang perlu diajarkan'], ['luar-rumah', 'Di sekolah, tempat umum, dan saat liburan'], ['darurat', 'Rencana darurat bila anak hilang dari pandangan'], ['evaluasi', 'Mencatat, mengevaluasi, dan meminta bantuan ahli'], ['faq', 'Pertanyaan yang sering diajukan']];
const faq = [
  { q: 'Apa itu elopement pada anak autis?', a: 'Elopement, sering juga disebut wandering, adalah keadaan ketika anak meninggalkan tempat aman atau pengasuhnya tanpa pengawasan. CDC membedakannya dari balita yang sekadar berlari sebentar, karena pada elopement anak bisa terluka atau berada dalam bahaya.' },
  { q: 'Seberapa sering anak autis pergi tanpa pengawasan?', a: 'Dalam survei terhadap keluarga dari 1.218 anak autis yang terbit di jurnal Pediatrics tahun 2012, 49 persen orang tua melaporkan anaknya pernah mencoba pergi setidaknya sekali setelah usia 4 tahun. Sebanyak 26 persen sempat hilang cukup lama hingga menimbulkan kekhawatiran.' },
  { q: 'Apakah elopement tanda orang tua lalai?', a: 'Tidak. Cleveland Clinic menegaskan bahwa kejadian ini bukan tanda pengasuhan yang buruk atau pengawasan yang kurang. CDC juga mencatat kejadian bisa berlangsung sangat cepat, bahkan ketika anak terus diawasi.' },
  { q: 'Apakah anak perlu dihukum setelah kabur?', a: 'Tidak disarankan. Cleveland Clinic menyebut hukuman bukan jawabannya. Lebih baik ajarkan keselamatan jalan dan arti kata berhenti dengan cara yang dipahami anak, beri pujian saat ia berhasil, dan koreksi dengan bahasa yang jelas serta tenang.' },
  { q: 'Apakah pelacak GPS cukup untuk menjaga anak?', a: 'Tidak cukup bila dipakai sendirian. Children\'s National Hospital menyebut pelacak biasanya pilihan terakhir karena bisa mahal, kurang nyaman dipakai, perlu diisi daya, dan jangkauannya terbatas. Alat ini melengkapi kunci, latihan, dan rencana darurat.' },
  { q: 'Mengapa tempat berair harus diperiksa lebih dulu?', a: 'Karena tenggelam adalah bahaya terbesar. Children\'s National Hospital menyebut sekitar 90 persen kematian yang terkait elopement terjadi karena tenggelam. Kolam, sungai, selokan besar, dan sumur terdekat perlu masuk daftar pertama pencarian.' },
  { q: 'Apakah anak akan berhenti melakukannya saat besar?', a: 'Berbeda pada tiap anak. Cleveland Clinic menjelaskan sebagian anak autis kehilangan dorongan itu seiring waktu, sedangkan pada sebagian lain tetap menjadi perhatian sepanjang hidup. Karena itu rencana keamanan perlu diperbarui secara berkala.' },
  { q: 'Kapan perlu meminta bantuan ahli?', a: 'Segera bila kejadian berulang, anak pernah berada dekat jalan atau air, atau keluarga mulai kewalahan. Bicarakan dengan dokter anak, psikolog, atau terapis perilaku untuk mencari alasan di balik perilaku itu dan menyusun rencana yang sesuai.' },
];
const body = [
  p('<strong>Elopement pada anak autis</strong> adalah keadaan ketika anak meninggalkan tempat aman atau pengasuhnya tanpa pengawasan, misalnya keluar rumah diam-diam atau berlari dari rombongan di pusat perbelanjaan. Cara mengatasinya bertumpu pada empat hal: memahami alasan anak pergi, mengamankan rumah berlapis, mengajarkan keterampilan pengganti, dan menyiapkan rencana darurat sebelum dibutuhkan. ' + ext(U.cdc, 'CDC') + ' menyebut elopement sebagai isu keselamatan penting bagi sebagian penyandang disabilitas dan keluarganya.'),
  p('Keluarga yang mengalaminya sering menanggung dua beban sekaligus: rasa takut akan keselamatan anak dan komentar orang yang menganggap mereka kurang mengawasi. Artikel ini merangkum hasil penelitian dan saran rumah sakit anak, lalu menerjemahkannya ke keadaan rumah, gang, dan sekolah di Indonesia. Tujuannya melindungi anak sambil tetap memberinya ruang untuk bergerak dan belajar.'),
  toc(sec),
  '<h2 id="pengertian">Apa itu elopement</h2>',
  p('Kata <em>elopement</em> dan <em>wandering</em> dipakai bergantian untuk menyebut seseorang yang meninggalkan area aman atau pengasuh yang bertanggung jawab. CDC memberi batas yang berguna: perilaku ini melampaui momen singkat ketika balita berlari menjauh dari orang tuanya, dan biasanya mencakup keadaan yang bisa membuat anak cedera. Contohnya anak yang keluar rumah untuk bermain di kolam dekat rumah, lalu tidak bisa menjawab saat namanya dipanggil atau tidak bisa menyebut alamatnya.'),
  p('Bentuknya bermacam-macam. Dokter anak tumbuh kembang Mary Wong dari ' + ext(U.cc, 'Cleveland Clinic') + ' menjelaskan, pada satu anak bentuknya berlari ke jalan saat berjalan bersama pengasuh, pada anak lain keluar rumah saat orang tuanya tidur. Ada yang mengalaminya sekali seumur hidup, ada yang mencoba beberapa kali dalam sehari.'),
  p('Elopement tidak hanya dialami anak autis. CDC mencatat kesulitan dalam komunikasi, interaksi sosial, perhatian, dan belajar dapat menempatkan banyak anak dengan disabilitas perkembangan pada risiko tersesat atau terluka. Gambaran umum tentang autisme tersedia di artikel ' + a('autisme-adalah', 'autisme adalah') + '. Dalam tulisan ini kami memakai istilah "pergi tanpa pengawasan" karena kata "kabur" memberi kesan anak sengaja melawan, padahal sering kali ia sedang mencari atau menghindari sesuatu.'),

  '<h2 id="seberapa-sering">Seberapa sering terjadi dan apa risikonya</h2>',
  p('Data yang paling banyak dikutip berasal dari ' + ext(U.and, 'penelitian Connie Anderson dan rekan') + ' di jurnal <em>Pediatrics</em> tahun 2012. Peneliti mengumpulkan jawaban daring keluarga dari 1.218 anak autis dan 1.076 saudara kandungnya yang tidak autis. Hasilnya, 49 persen orang tua melaporkan anaknya pernah mencoba pergi setidaknya sekali setelah usia 4 tahun. Pada saudara kandung yang tidak autis angkanya jauh lebih rendah di semua usia.'),
  table('Angka penting tentang elopement dan sumbernya', ['Temuan', 'Angka', 'Sumber'], [
    ['Anak autis yang pernah mencoba pergi sesudah usia 4 tahun', '49 persen', 'Anderson dkk., 2012 (1.218 anak, Amerika Serikat)'],
    ['Hilang cukup lama hingga mengkhawatirkan', '26 persen', 'Anderson dkk., 2012'],
    ['Dari yang hilang, terancam cedera lalu lintas', '65 persen', 'Anderson dkk., 2012'],
    ['Dari yang hilang, terancam tenggelam', '24 persen', 'Anderson dkk., 2012'],
    ['Anak dengan autisme, disabilitas intelektual, atau keterlambatan perkembangan yang pergi dalam setahun terakhir', '26,7 persen', 'Kiely dkk., 2016 (3.518 anak, Amerika Serikat)'],
    ['Kematian terkait elopement yang disebabkan tenggelam', 'Sekitar 90 persen', 'Children\'s National Hospital'],
  ]),
  p('Survei nasional lain oleh ' + ext(U.kie, 'Kiely dan rekan') + ' pada 2016 menganalisis 3.518 anak usia sekolah dengan autisme, disabilitas intelektual, atau keterlambatan perkembangan. Dalam setahun terakhir, 26,7 persen di antaranya pernah pergi tanpa pengawasan. Anak yang pernah pergi cenderung lebih sering tidak menyadari bahaya, sulit membedakan orang asing dengan orang yang dikenal, mudah tersesat, dan panik dalam situasi baru.'),
  p('Kedua penelitian itu berbeda soal lokasi. Pada survei 2012, lokasi yang paling sering adalah rumah sendiri atau rumah orang lain, disusul toko dan sekolah. Pada survei 2016 yang tersering justru tempat umum. Artinya, pengamanan rumah saja tidak cukup. Kami tidak menemukan survei nasional serupa untuk Indonesia, sehingga angka di atas sebaiknya dibaca sebagai gambaran, bukan ukuran keadaan di sini.'),

  '<h2 id="penyebab">Mengapa anak pergi tanpa pengawasan</h2>',
  p('Perilaku ini hampir selalu punya tujuan. CDC menyebut tiga alasan yang umum: menuju tempat yang disukai, keluar dari situasi yang membuat stres seperti suara keras atau tugas sekolah, dan melihat sesuatu yang menarik. Cleveland Clinic menambahkan rasa ingin tahu, perubahan rutinitas, rasa takut mendadak, beban indra berlebih, pencarian rangsangan indra, dan kesenangan karena dikejar.'),
  diag(`${IMG}/elopement-pemicu.webp`, 'Tabel lima dorongan anak pergi tanpa pengawasan: mengejar sesuatu, menghindari sesuatu, takut mendadak, rutinitas berubah, dan senang berlari, lengkap dengan contoh dan persiapannya', 'Lima dorongan yang sering ada di balik elopement beserta persiapan yang sesuai, dirangkum dari Cleveland Clinic, CDC, dan SPARK.'),
  p('Memahami tujuan anak menentukan cara membantunya. Anak yang berlari menuju kolam butuh pendekatan berbeda dari anak yang lari karena suara mikser. Kelompok pertama terbantu dengan jadwal kunjungan yang pasti dan aturan jelas kapan boleh mendekati air. Kelompok kedua terbantu dengan pengurangan pemicu, seperti dijelaskan di artikel ' + a('sensory-over-responsivity-pada-anak', 'respons sensorik berlebih pada anak') + '. Bila mondar-mandir atau berlari menjadi cara anak menenangkan diri, artikel ' + a('stimming-anak-autis', 'stimming pada anak autis') + ' memberi gambaran mengapa gerakan itu dibutuhkan.'),
  p('Ada pula faktor yang menaikkan peluang kejadian. Mary Wong menyebut anak yang paling berisiko adalah yang pernah mencobanya. Penelitian tahun 2012 menemukan risiko naik rata-rata 9 persen setiap kenaikan 10 poin pada skor skala respons sosial, yaitu ukuran beratnya ciri autisme. Kesulitan menyampaikan keinginan, minat khusus yang letaknya di luar rumah, dan kebiasaan larut dalam satu hal juga ikut berperan.'),

  '<h2 id="rumah">Mengamankan rumah tanpa mengurung anak</h2>',
  p('Pengaman terbaik memberi orang dewasa waktu beberapa detik lebih lama untuk bereaksi. ' + ext(U.cnh, 'Children\'s National Hospital') + ' menyarankan langkah sederhana lebih dulu: tanda berhenti pada pintu, kunci atau rantai di luar jangkauan anak, serta bel toko atau alarm yang berbunyi ketika pintu dibuka.'),
  diag(`${IMG}/elopement-lapisan.webp`, 'Diagram empat lapis pengaman elopement: pengamanan rumah, keterampilan anak, identitas anak, dan keterlibatan lingkungan', 'Empat lapis pengaman yang saling melengkapi, disusun dari saran Children\'s National Hospital dan Cleveland Clinic.'),
  ul([
    '<strong>Mulai dari pintu yang paling sering dipakai.</strong> Tempel gambar tangan berhenti setinggi mata anak, lalu latih aturan "berhenti, tunggu, gandeng". Tanda visual hanya bekerja bila artinya sudah diajarkan.',
    '<strong>Pasang penanda bunyi.</strong> Lonceng kecil di gagang pintu, sensor pintu, atau alarm jendela membuat seisi rumah tahu saat pintu terbuka, termasuk pada malam hari.',
    '<strong>Tutup akses ke air.</strong> Beri pagar pada kolam, tutup sumur dan bak penampungan, dan kenali selokan atau sungai terdekat. Anak yang tertarik pada air biasanya mengingat jalannya.',
    '<strong>Pikirkan kebakaran.</strong> Kunci tambahan tidak boleh menjebak penghuni. Pastikan semua orang dewasa dan remaja di rumah tahu letak kunci dan cara membukanya dalam gelap.',
    '<strong>Sediakan sudut tenang.</strong> Cleveland Clinic menyarankan satu ruang kecil di rumah yang dipilih bersama anak, sehingga ia punya tujuan selain pintu keluar saat kewalahan.',
  ]),
  p('Rumah kontrakan atau rumah di gang padat punya tantangan sendiri karena pintunya langsung ke jalan. Dalam keadaan ini, penghalang ringan di teras dan kebiasaan mengunci pagar lebih realistis daripada peralatan mahal. Libatkan juga kakek, nenek, dan asisten rumah tangga, sebab satu pintu yang lupa ditutup bisa menggugurkan semua pengaman lain.'),
  p('Hindari mengikat anak atau menguncinya sendirian di kamar. Cara itu membahayakan saat keadaan darurat, merendahkan martabat anak, dan tidak mengajarkan apa pun tentang keselamatan. Pengaman di rumah seharusnya menghambat bahaya di luar, bukan merampas kebebasan anak di dalam.'),

  p('Malam hari perlu perhatian tersendiri. Sebagian anak bangun saat semua orang tidur, lalu berjalan ke arah yang menarik baginya. Biasakan satu orang dewasa menjadi penanggung jawab terakhir yang memeriksa pintu, jendela, dan pagar sebelum tidur. Tulis pemeriksaan itu sebagai daftar singkat di dekat pintu, sehingga tugasnya tetap berjalan meskipun orangnya berganti. Bila anak memang sering terbangun, bicarakan pola tidurnya dengan dokter, karena tidur yang lebih baik juga mengurangi waktu tanpa pengawasan.'),
  '<h2 id="keterampilan">Keterampilan yang perlu diajarkan</h2>',
  p('Kunci dan alarm hanya memberi waktu. Yang mengurangi kejadian dalam jangka panjang adalah keterampilan baru, terutama cara meminta sesuatu tanpa harus pergi. Psikolog Bridget Taylor, dikutip ' + ext(U.spark, 'SPARK for Autism') + ', menyarankan anak diajari meminta apa yang ia mau. Bagi anak yang belum banyak bicara, bentuknya bisa kartu yang diserahkan kepada orang tua ketika ia ingin ke suatu tempat.'),
  ul([
    '<strong>Meminta jeda atau tempat favorit.</strong> Siapkan kartu "istirahat" dan kartu bergambar tempat yang disukai. Penuhi permintaan itu secepat mungkin di awal latihan supaya anak percaya cara ini berhasil. Sistemnya dibahas di artikel ' + a('pecs-komunikasi-autis', 'PECS untuk komunikasi anak autis') + '.',
    '<strong>Menanggapi kata berhenti.</strong> Latih di dalam rumah dulu, kemudian halaman, lalu trotoar yang sepi. SPARK menceritakan satu keluarga yang berlatih berbulan-bulan sampai anaknya berhenti ketika mendengar kata itu di gedung bioskop.',
    '<strong>Menggandeng dan menunggu.</strong> Puji dengan menyebut perilakunya, misalnya "Hebat, kamu berhenti dan melihat mobil dulu".',
    '<strong>Menyebut identitas.</strong> Anak yang bisa bicara berlatih menyebut nama, nama orang tua, dan nomor telepon. Anak nonverbal berlatih menunjukkan kartu atau gelang identitas.',
    '<strong>Mengenali orang yang aman.</strong> Children\'s National Hospital menyarankan aturan sederhana seperti "orang berseragam" atau "orang dewasa yang membawa anak".',
    '<strong>Keselamatan di air.</strong> Pelajaran renang sebaiknya mencakup aturan kapan boleh masuk air dan latihan berenang dengan pakaian lengkap, sesuai saran Cleveland Clinic.',
  ]),
  p('Gunakan cerita pendek bergambar untuk menjelaskan urutan yang diharapkan. Panduan menyusunnya ada di artikel ' + a('social-story-untuk-anak-autis', 'social story untuk anak autis') + '. Latihan di jalan dapat digabungkan dengan langkah pada artikel ' + a('mengajar-anak-abk-menyebrang-jalan', 'mengajar anak menyeberang jalan') + '. Beri waktu berbulan-bulan, karena keterampilan keselamatan harus muncul di banyak tempat, bukan hanya di ruang terapi.'),

  '<h2 id="luar-rumah">Di sekolah, tempat umum, dan saat liburan</h2>',
  p('Sekolah perlu tahu sejak awal bahwa anak pernah pergi tanpa pengawasan. Sampaikan secara tertulis: tanda awal yang biasa muncul, hal yang memicu, tempat yang mungkin dituju, dan siapa yang dihubungi. Sepakati siapa yang mendampingi saat pergantian pelajaran, jam istirahat, dan penjemputan, karena pada saat itulah perhatian orang dewasa terbagi. CDC mengingatkan pentingnya mengenali isyarat awal, misalnya anak mengeluarkan suara tertentu atau menatap ke arah pintu.'),
  p('Di tempat umum, tentukan titik temu dan pembagian tugas sebelum turun dari kendaraan. Satu orang dewasa bertanggung jawab penuh pada satu waktu, lalu serah terima diucapkan dengan jelas. Pakaikan baju berwarna mencolok dan ambil satu foto anak sebelum masuk, sehingga keluarga punya gambar pakaian hari itu. Pada anak yang sering berlari di lingkungan asing, Cleveland Clinic menyebut tali pengaman atau penghubung pergelangan tangan dapat dipertimbangkan. Pilih yang nyaman, jelaskan kepada anak, dan gunakan sebagai alat sementara.'),
  p('Liburan dan pergantian tahun ajaran memerlukan perhatian lebih karena rutinitas berubah. Kunjungi penginapan lebih awal, periksa pintu, balkon, dan kolam, lalu bawa bel pintu portabel. Buat ' + a('jadwal-visual-anak-autis', 'jadwal visual') + ' yang menunjukkan apa yang akan terjadi. Persiapan perjalanan lain dibahas di artikel ' + a('liburan-dengan-anak-berkebutuhan-khusus', 'liburan dengan anak berkebutuhan khusus') + '.'),
  p('Tetangga adalah sekutu yang sering terlupakan. Beri tahu warga yang dipercaya, satpam, dan pemilik warung bahwa anak mungkin berjalan sendirian, bagaimana cara menyapanya, serta nomor yang harus dihubungi. Bagikan foto hanya kepada orang yang dikenal dan dipercaya agar privasi anak tetap terjaga.'),

  p('Libatkan anak dalam latihan ini, bukan hanya orang dewasa di sekitarnya. Sebelum berangkat, sampaikan tiga hal dengan gambar: ke mana kita pergi, siapa yang digandeng, dan apa yang dilakukan bila ingin istirahat. Setelah sampai, ulangi di pintu masuk. Pulang lebih awal ketika tanda kewalahan muncul bukanlah kegagalan. Justru itu bukti bahwa keluarga berhasil membaca isyarat sebelum anak merasa harus melarikan diri.'),
  '<h2 id="darurat">Rencana darurat bila anak hilang dari pandangan</h2>',
  p('Rencana dibuat saat tenang, ditulis satu halaman, dan ditempel di tempat yang mudah dilihat. Cleveland Clinic menekankan pencarian harus dimulai secepat mungkin, dan itu lebih mudah bila jaringan bantuan sudah disiapkan sebelumnya.'),
  diag(`${IMG}/elopement-menit-pertama.webp`, 'Diagram enam langkah saat anak tidak terlihat: cek air dulu, bagi tugas, minta bantuan, kirim data anak, cek tempat favorit, dan sambut dengan tenang', 'Contoh urutan kerja keluarga saat anak hilang dari pandangan. Sesuaikan dengan lingkungan rumah masing-masing.'),
  p('Isi lembar rencana dengan foto terbaru, tinggi dan berat badan, cara anak berkomunikasi, kondisi medis atau alergi, hal yang menakutkan baginya, hal yang menenangkannya, serta daftar tempat yang mungkin dituju. Tulis juga apakah anak menoleh ketika namanya dipanggil. SPARK menyebut informasi dari orang tua adalah hal pertama yang dibutuhkan petugas, termasuk apakah anak sensitif pada cahaya atau suara sehingga mungkin bersembunyi dari pencari.'),
  p('Di Indonesia, polisi dapat dihubungi melalui 110. Sejumlah kabupaten dan kota juga memiliki ' + ext(U.hs, 'layanan panggilan darurat 112') + ' yang meneruskan laporan ke petugas terkait, tetapi belum semua daerah memilikinya. Periksa sekarang apakah nomor itu aktif di daerah Anda dan simpan nomor polsek terdekat, ketua RT, serta satpam. Tidak ada gunanya menunggu berjam-jam sebelum meminta pertolongan ketika anak yang hilang belum memahami bahaya.'),
  p('Ketika anak ditemukan, tahan diri untuk tidak membentak. Dekati perlahan, pakai kata yang sudah dikenalnya, periksa apakah ia terluka, lalu beri waktu untuk tenang. Reaksi yang heboh dapat menakuti anak, atau justru membuat kejadian itu terasa seperti permainan yang menyenangkan.'),

  p('Latih rencana itu seperti latihan gempa. Pilih satu hari tenang setiap beberapa bulan, bagi peran, lalu hitung berapa lama sampai semua orang berada di posnya. Dari latihan sederhana sering terlihat masalah yang tidak terpikir sebelumnya, misalnya foto anak hanya tersimpan di satu telepon atau nomor satpam sudah berganti. Perbaiki temuan tersebut hari itu juga.'),
  p('Setelah keadaan aman, beri kabar kepada semua orang yang ikut mencari dan ucapkan terima kasih. Warga yang merasa dihargai akan lebih sigap membantu lain kali. Hindari mengunggah detail kejadian beserta wajah anak ke media sosial, dan mintalah orang lain menghapus foto pencarian begitu anak ditemukan.'),
  '<h2 id="evaluasi">Mencatat, mengevaluasi, dan meminta bantuan ahli</h2>',
  p('Setiap kejadian, termasuk yang berhasil dicegah, memberi petunjuk. Catat waktu, tempat, siapa yang bersama anak, apa yang terjadi sebelumnya, dan di mana ia ditemukan. Setelah beberapa catatan, pola biasanya mulai terlihat: selalu menjelang magrib, selalu ketika ada tamu, atau selalu menuju lokasi yang sama.'),
  diag(`${IMG}/elopement-catatan.webp`, 'Tabel contoh catatan kejadian elopement berisi waktu dan tempat, keadaan sebelum pergi, tanda awal, lokasi ditemukan, dan tindak lanjut', 'Contoh format catatan kejadian. Isian di dalamnya hanya ilustrasi untuk memudahkan keluarga memulai.'),
  p('Bawa catatan itu saat berkonsultasi. Dokter anak dapat memeriksa apakah ada gangguan tidur, nyeri, atau kondisi lain yang ikut berpengaruh. Psikolog atau terapis perilaku dapat membantu mencari fungsi perilaku dan menyusun latihan pengganti; gambaran pendekatannya ada di artikel ' + a('terapi-aba', 'terapi ABA') + '. Tanyakan tujuan latihan, bagaimana kemajuan diukur, dan bagaimana kenyamanan anak dijaga.'),
  p('Tinjau rencana setiap beberapa bulan atau setiap kali ada perubahan besar, seperti pindah rumah, sekolah baru, atau anak bertambah tinggi sehingga bisa mencapai kunci. Perbarui foto dan nomor telepon. Children\'s National Hospital mencatat sebagian besar keluarga mengaku hanya mendapat sedikit panduan, atau tidak sama sekali, dari tenaga kesehatan. Jadi jangan ragu memulai pembicaraan lebih dulu.'),
  p('Orang tua juga perlu istirahat. Kewaspadaan terus-menerus menguras tenaga, dan pengasuh yang kelelahan lebih mudah lengah. Bagilah giliran jaga dengan pasangan atau keluarga, dan baca artikel ' + a('respite-care-untuk-keluarga-anak-abk', 'respite care untuk keluarga') + ' untuk mengenal bentuk bantuan pengganti sementara.'),
  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(faq),
];
articles.push({
  slug: 'elopement-anak-autis',
  titleTag: 'Elopement Anak Autis: Penyebab dan Cara Mengatasinya | YUKA',
  metaDesc: 'Elopement anak autis adalah pergi dari tempat aman tanpa pengawasan. Pelajari penyebab, cara mengamankan rumah, latihan keselamatan, dan rencana darurat.',
  keywords: 'elopement anak autis, strategi mengatasi elopement anak autis, anak autis suka kabur, wandering autisme, keselamatan anak autis',
  ogTitle: 'Elopement pada Anak Autis: Penyebab, Risiko, dan Strategi Mengatasinya',
  ogDesc: 'Panduan keluarga dan guru: memahami alasan anak pergi tanpa pengawasan, mengamankan rumah, melatih keterampilan, dan menyiapkan rencana darurat.',
  h1: 'Elopement pada Anak Autis: Penyebab, Risiko, dan Strategi Mengatasinya',
  crumb: 'Elopement pada Anak Autis', category: 'Autisme',
  datePublished: '2027-01-01T08:00:00+07:00', dateDisplay: '1 Januari 2027', readTime: '15 menit baca', authorName: 'Tim YUKA',
  image: { file: `${IMG}/elopement-anak-autis-hero.webp`, w: 1200, h: 800,
    alt: 'Rantai pengaman logam terpasang dari pelat di daun pintu kayu ke kusen putih',
    caption: 'Rantai pintu yang dipasang di luar jangkauan anak termasuk pengaman sederhana yang memberi keluarga waktu untuk bereaksi.',
    credit: CM('https://commons.wikimedia.org/wiki/File:Door_chain.JPG', 'Santeri Viinamäki', 'CC BY 4.0') },
  bodyHtml: body.join('\n'), faq,
  related: [
    { href: '/artikel/mengajar-anak-abk-menyebrang-jalan', title: 'Mengajar Anak Menyeberang Jalan', desc: 'Tahap latihan keselamatan di jalan.' },
    { href: '/artikel/social-story-untuk-anak-autis', title: 'Social Story untuk Anak Autis', desc: 'Cerita pendek untuk mengenalkan aturan.' },
    { href: '/artikel/cara-mengatasi-tantrum-anak-autis', title: 'Mengatasi Tantrum Anak Autis', desc: 'Mengenali pemicu dan menenangkan anak.' },
  ],
  tags: ['Autisme', 'KeselamatanAnak', 'Elopement'],
  sources: [
    { url: U.cdc, label: 'CDC: Wandering (Elopement), definisi, alasan, dan langkah pencegahan' },
    { url: U.and, label: 'Anderson dkk. (2012), Pediatrics: Occurrence and family impact of elopement in children with autism spectrum disorders' },
    { url: U.kie, label: 'Kiely dkk. (2016), PLoS One: Prevalence and correlates of elopement in children with developmental disabilities' },
    { url: U.cc, label: 'Cleveland Clinic: Autism and Elopement, penyebab, faktor risiko, dan pengamanan' },
    { url: U.cnh, label: 'Children\'s National Hospital: Elopement and wandering in children with autism' },
    { url: U.spark, label: 'SPARK for Autism: Tips for Preventing Wandering' },
    { url: U.hs, label: 'Hello Sehat: Daftar kontak darurat di Indonesia (110 dan 112)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 24 Desember 2026.',
});
}

// ---------------------------------------------------------------------------
// Artikel 2: penyakit jantung bawaan pada anak Down syndrome (2 Jan 2027)
// Keyword: "masalah jantung bawaan anak down syndrome" (tab Riset Keyword Batch 5)
// ---------------------------------------------------------------------------
{
const U = {
  nichd: 'https://www.nichd.nih.gov/health/topics/down/conditioninfo/associated',
  undip: 'https://pubmed.ncbi.nlm.nih.gov/38836178/',
  hart: 'https://pubmed.ncbi.nlm.nih.gov/33674738/',
  cdc: 'https://www.cdc.gov/heart-defects/about/atrioventricular-septal-defect.html',
  glob: 'https://www.globaldownsyndrome.org/sw/congenital-heart-defects-syndrome-parents-know/',
  kem: 'https://keslan.kemkes.go.id/view_artikel/63/sindroma-down-dan-penyakit-jantung',
  pjb: 'https://keslan.kemkes.go.id/view_artikel/4463/kenali-penyakit-jantung-bawaan-pada-bayi-pentingnya-deteksi-dan-skrining-sejak-dini',
  rujuk: 'https://keslan.kemkes.go.id/read/4340/tekan-angka-kematian-bayi-akibat-pjb-rsab-harapan-kita-kawal-alur-rujukan-fast-track-melalui-pelatihan-ekokardiografi-batch-2',
  tub: 'https://pubmed.ncbi.nlm.nih.gov/1829969/',
  shas: 'https://pubmed.ncbi.nlm.nih.gov/11891686/',
  fudge: 'https://pubmed.ncbi.nlm.nih.gov/20624800/',
  hoa: 'https://pubmed.ncbi.nlm.nih.gov/28904256/',
  chop: 'https://www.chop.edu/conditions-diseases/atrioventricular-canal-defects',
};
addDiagram(`${IMG}/jantung-down-jenis.webp`, svg.grid('Lima kelainan yang sering dibahas', 'Dirangkum dari CDC dan Global Down Syndrome Foundation', ['Nama', 'Letak masalah', 'Akibat pada aliran darah'], [
  ['AVSD', 'Lubang di tengah jantung dan katup di sekitarnya', 'Darah berlebih mengalir ke paru'],
  ['VSD', 'Lubang di dinding antara dua bilik bawah', 'Darah kiri bercampur ke kanan'],
  ['ASD', 'Lubang di dinding antara dua serambi atas', 'Darah kiri bercampur ke kanan'],
  ['PDA', 'Saluran janin yang tidak menutup setelah lahir', 'Darah berlebih mengalir ke paru'],
  ['Tetralogi Fallot', 'Gabungan empat kelainan', 'Kadar oksigen darah turun'],
]));
addDiagram(`${IMG}/jantung-down-tanda.webp`, svg.cards('Tanda yang perlu diperiksa dokter', 'Tidak semua bayi menunjukkan gejala, jadi pemeriksaan tetap perlu', [
  { h: 'Saat menyusu', items: ['Sering berhenti menyusu', 'Berkeringat berlebihan', 'Cepat lelah'] },
  { h: 'Saat bernapas', items: ['Napas lebih cepat', 'Tampak kesulitan bernapas'] },
  { h: 'Pertumbuhan', items: ['Berat badan sulit naik', 'Pertumbuhan tidak sesuai harapan'] },
  { h: 'Segera ke IGD', items: ['Bibir, lidah, atau kuku kebiruan', 'Sesak berat', 'Pingsan'] },
]));
addDiagram(`${IMG}/jantung-down-alur.webp`, svg.flow('Dari lahir sampai pemantauan', 'Gambaran umum, urutan nyata ditentukan dokter anak', [
  { h: 'Pemeriksaan bayi', d: 'Fisik lengkap dan ukur saturasi oksigen.' },
  { h: 'Ekokardiografi', d: 'USG jantung, walau bayi tampak sehat.' },
  { h: 'Konsultasi', d: 'Dokter jantung anak menilai jenis dan beratnya.' },
  { h: 'Rencana', d: 'Dipantau, diberi obat, kateterisasi, atau operasi.' },
  { h: 'Tindakan', d: 'Dilakukan pada waktu yang dinilai paling aman.' },
  { h: 'Kontrol rutin', d: 'Berlanjut sesudah operasi, juga saat dewasa.' },
]));
addDiagram(`${IMG}/jantung-down-pertanyaan.webp`, svg.cards('Pertanyaan untuk dokter jantung anak', 'Bawa daftar ini saat kontrol dan catat jawabannya', [
  { h: 'Tentang kondisi', items: ['Apa nama kelainannya?', 'Seberapa besar lubangnya?', 'Apakah tekanan paru naik?'] },
  { h: 'Tentang tindakan', items: ['Perlu operasi atau dipantau?', 'Kapan waktu terbaik?', 'Dirujuk ke rumah sakit mana?'] },
  { h: 'Tentang keseharian', items: ['Boleh terapi dan olahraga apa?', 'Bagaimana target berat badan?', 'Tanda apa yang darurat?'] },
]));
const sec = [['hubungan', 'Hubungan Down syndrome dan jantung bawaan'], ['jenis', 'Jenis kelainan jantung yang sering ditemukan'], ['tanda', 'Tanda yang perlu diwaspadai'], ['ekokardiografi', 'Mengapa semua bayi perlu ekokardiografi'], ['penanganan', 'Pilihan penanganan'], ['hasil-operasi', 'Bagaimana hasil operasinya'], ['sehari-hari', 'Mendampingi anak sehari-hari'], ['indonesia', 'Mencari layanan di Indonesia'], ['faq', 'Pertanyaan yang sering diajukan']];
const faq = [
  { q: 'Apakah semua anak Down syndrome memiliki kelainan jantung?', a: 'Tidak. NICHD menyebut hampir separuh bayi dengan Down syndrome lahir dengan penyakit jantung bawaan, artinya separuh lainnya tidak. Karena tidak bisa ditebak dari penampilan, pemeriksaan jantung tetap dianjurkan untuk semua bayi dengan Down syndrome.' },
  { q: 'Kelainan jantung apa yang paling sering ditemukan?', a: 'Global Down Syndrome Foundation menyebut defek septum atrioventrikular atau AVSD sebagai yang paling sering didiagnosis. Dalam data 9.122 neonatus dengan Down syndrome di Amerika Serikat, AVSD dan defek septum ventrikel masing-masing ditemukan pada 22 persen.' },
  { q: 'Bayi saya tampak sehat, apakah tetap perlu USG jantung?', a: 'Ya. CDC menyatakan semua bayi dengan Down syndrome sebaiknya menjalani ekokardiografi. Penelitian di Irlandia Utara menemukan pemeriksaan fisik saja hanya mengenali sekitar separuh bayi yang ternyata memiliki kelainan jantung.' },
  { q: 'Apakah USG kehamilan yang normal sudah cukup?', a: 'Belum. Panduan keluarga dari American Academy of Pediatrics meminta ekokardiografi setelah lahir tetap dilakukan meskipun ekokardiografi janin sudah pernah dikerjakan. NICHD juga menyebut pemeriksaan sesudah lahir lebih akurat.' },
  { q: 'Apakah semua kelainan jantung harus dioperasi?', a: 'Tidak. NICHD menjelaskan sebagian kelainan bersifat ringan dan dapat ditangani dengan obat, sedangkan sebagian lain membutuhkan operasi segera. Namun AVSD, menurut CDC, biasanya memerlukan operasi.' },
  { q: 'Apakah operasi jantung lebih berisiko bagi anak Down syndrome?', a: 'Untuk operasi yang umum, analisis 45.579 pasien di Amerika Serikat tidak menemukan perbedaan angka kematian yang bermakna antara pasien dengan dan tanpa Down syndrome. Masa rawat dapat lebih panjang dan komplikasi pernapasan serta infeksi perlu diwaspadai.' },
  { q: 'Apakah anak masih perlu kontrol setelah operasi berhasil?', a: 'Ya. CDC menjelaskan bayi yang menjalani perbaikan AVSD dapat mengalami komplikasi jangka panjang, dan yang tersering adalah kebocoran katup mitral. Karena itu pemantauan oleh dokter jantung berlanjut sampai dewasa.' },
  { q: 'Bolehkah anak dengan kelainan jantung mengikuti terapi?', a: 'Umumnya terapi tumbuh kembang bisa disesuaikan, tetapi jenis dan intensitasnya harus ditanyakan kepada dokter jantung anak. Beri tahu terapis tentang diagnosis, obat, dan tanda lelah yang perlu membuat sesi dihentikan.' },
];
const body = [
  p('<strong>Masalah jantung bawaan pada anak Down syndrome</strong> sangat umum: hampir separuh bayi dengan Down syndrome lahir dengan penyakit jantung bawaan, menurut ' + ext(U.nichd, 'NICHD') + ', lembaga kesehatan anak di bawah National Institutes of Health Amerika Serikat. Kabar baiknya, sebagian besar kelainan dapat dikenali dengan ekokardiografi sejak dini dan ditangani dengan hasil yang baik. Kuncinya adalah memeriksa semua bayi, termasuk yang tampak sehat.'),
  p('Mendengar dua diagnosis sekaligus tentu berat bagi keluarga. Tulisan ini membantu Anda memahami istilah yang dipakai dokter, tanda yang perlu diawasi di rumah, pilihan penanganan, serta pertanyaan yang layak diajukan saat kontrol. Informasi dasar tentang kondisi genetiknya dapat dibaca lebih dulu di artikel ' + a('down-syndrome-adalah', 'Down syndrome adalah') + '.'),
  toc(sec),
  '<h2 id="hubungan">Hubungan Down syndrome dan jantung bawaan</h2>',
  p('Penyakit jantung bawaan atau PJB adalah kelainan struktur atau fungsi jantung yang terbentuk sejak janin berkembang di kandungan. ' + ext(U.pjb, 'Direktorat Jenderal Kesehatan Lanjutan Kemenkes') + ' menjelaskan tingkat keparahannya beragam. Sebagian bayi tumbuh baik tanpa gejala berarti, sebagian lain membutuhkan penanganan sejak awal kehidupan.'),
  p('Pada Down syndrome, tambahan materi kromosom 21 memengaruhi perkembangan tubuh sejak sangat awal, termasuk pembentukan jantung. Global Down Syndrome Foundation membandingkan angkanya: sekitar 50 persen bayi dengan Down syndrome memiliki kelainan jantung, sedangkan pada bayi umumnya sekitar 1 persen. Yayasan itu juga mengakui belum jelas mengapa kelainan ini begitu sering muncul. Jadi, ini bukan akibat kesalahan ibu saat hamil.'),
  p('Gambaran di Indonesia tidak jauh berbeda. ' + ext(U.undip, 'Penelitian tim Universitas Diponegoro') + ' yang terbit tahun 2024 mencatat 162 anak dengan Down syndrome di Jawa Tengah. Kelainan jantung bawaan dan hipotiroid ditemukan pada sekitar 50 persen, gangguan penglihatan pada 27,7 persen, dan gangguan pendengaran pada 17,3 persen. Yang patut menjadi perhatian, hampir separuh anak baru didiagnosis setelah usia satu bulan. Keterlambatan itu bisa ikut menunda pemeriksaan jantung.'),
  p('Karena kondisi penyerta sering datang bersamaan, pemeriksaan sebaiknya tidak berhenti di jantung. Baca juga tentang ' + a('hipotiroid-pada-anak-down-syndrome', 'hipotiroid pada anak Down syndrome') + ' dan ' + a('masalah-penglihatan-pada-anak-down-syndrome', 'masalah penglihatan pada anak Down syndrome') + ', dua hal lain yang perlu dipantau berkala.'),

  p('Rasa bersalah sering muncul pada hari-hari pertama. Orang tua mengingat kembali makanan, obat, atau kelelahan selama hamil dan mencari sebabnya. Padahal CDC sendiri menyatakan belum diketahui pasti mengapa Down syndrome terjadi. Pertanyaan yang lebih berguna bukan "apa salah saya", melainkan "apa yang perlu diperiksa berikutnya". Mintalah dokter menuliskan nama kelainan dan langkah selanjutnya, karena sulit mengingat penjelasan ketika pikiran sedang penuh.'),
  '<h2 id="jenis">Jenis kelainan jantung yang sering ditemukan</h2>',
  p('Jantung memiliki dua serambi di atas dan dua bilik di bawah, dipisahkan oleh dinding dan katup. Sebagian besar kelainan pada Down syndrome berkaitan dengan dinding atau katup yang tidak terbentuk sempurna. ' + ext(U.kem, 'RS Jantung dan Pembuluh Darah Harapan Kita') + ' menyebut AVSD, ASD, VSD, dan tetralogi Fallot sebagai kelainan yang dapat dimiliki anak dengan Down syndrome.'),
  diag(`${IMG}/jantung-down-jenis.webp`, 'Tabel lima kelainan jantung bawaan pada Down syndrome: AVSD, VSD, ASD, PDA, dan tetralogi Fallot, beserta letak masalah dan akibatnya pada aliran darah', 'Lima kelainan jantung yang sering dibahas pada Down syndrome, dirangkum dari CDC dan Global Down Syndrome Foundation.'),
  ul([
    '<strong>Defek septum atrioventrikular (AVSD).</strong> Ada lubang di antara ruang jantung kanan dan kiri, dan katup di sekitarnya mungkin tidak terbentuk benar. ' + ext(U.cdc, 'CDC') + ' menjelaskan darah berlebih mengalir ke paru sehingga jantung dan paru bekerja lebih keras. Pada bentuk komplet, lubang memungkinkan darah mengalir di keempat ruang.',
    '<strong>Defek septum ventrikel (VSD).</strong> Lubang terdapat pada dinding yang memisahkan dua bilik bawah.',
    '<strong>Defek septum atrium (ASD).</strong> Lubang terdapat pada dinding yang memisahkan dua serambi atas.',
    '<strong>Duktus arteriosus persisten (PDA).</strong> Saluran yang menghubungkan jantung dan paru janin tidak menutup setelah lahir. Tidak semua anak menunjukkan gejala.',
    '<strong>Tetralogi Fallot.</strong> Gabungan empat kelainan yang menurunkan kadar oksigen dalam darah. Pada Down syndrome kelainan ini jauh lebih jarang daripada AVSD.',
  ]),
  p('Seberapa sering masing-masing muncul? ' + ext(U.hart, 'Penelitian Hart dan rekan') + ' tahun 2021 menganalisis 9.122 neonatus dengan Down syndrome yang dirawat di rumah sakit anak di Amerika Serikat. AVSD ditemukan pada 22 persen, VSD 22 persen, kelainan kompleks 6 persen, dan tetralogi Fallot 4 persen. Karena datanya berasal dari bayi yang dirawat, angka itu tidak otomatis berlaku untuk semua bayi.'),
  table('Perbandingan singkat empat kelainan', ['Kelainan', 'Kapan biasanya diketahui', 'Penanganan yang umum'], [
    ['AVSD komplet', 'Gejala biasanya muncul dalam minggu-minggu pertama', 'Operasi, menurut CHOP biasanya pada dua atau tiga bulan pertama'],
    ['AVSD parsial', 'Bisa baru terdiagnosis bertahun-tahun kemudian', 'Operasi menutup lubang dan memperbaiki katup'],
    ['PDA', 'Sering setelah lahir, sebagian tanpa gejala', 'Dipantau, obat, kateterisasi, atau operasi'],
    ['Tetralogi Fallot', 'Biasanya setelah lahir', 'Operasi jantung terbuka dan kontrol seumur hidup'],
  ]),

  p('Dua anak dengan nama diagnosis yang sama dapat memiliki perjalanan yang sangat berbeda. Lubang kecil mungkin hampir tidak mengganggu, sementara lubang besar membuat bayi cepat sesak. Seorang anak juga dapat memiliki lebih dari satu kelainan sekaligus. Karena itu cerita keluarga lain di media sosial boleh menjadi penyemangat, tetapi tidak bisa dipakai untuk memperkirakan kebutuhan operasi atau peluang anak Anda.'),
  '<h2 id="tanda">Tanda yang perlu diwaspadai</h2>',
  p('Bayi tidak bisa mengatakan dadanya sesak atau tubuhnya lelah. Gejala justru sering terlihat saat menyusu, karena kegiatan itu membutuhkan banyak tenaga. Kemenkes meminta orang tua memperhatikan kulit, bibir, atau kuku yang kebiruan, napas yang lebih cepat atau sulit, sering berhenti menyusu, pertumbuhan yang tidak sesuai harapan, dan keringat berlebihan terutama saat menyusu.'),
  diag(`${IMG}/jantung-down-tanda.webp`, 'Diagram empat kelompok tanda gangguan jantung pada bayi: saat menyusu, saat bernapas, pada pertumbuhan, dan tanda yang harus segera dibawa ke instalasi gawat darurat', 'Tanda yang perlu diperiksakan, dirangkum dari Kemenkes. Bayi tanpa tanda ini tetap perlu ekokardiografi.'),
  p('Pada Down syndrome, tanda itu mudah tertukar. Tonus otot yang rendah juga membuat bayi cepat lelah menyusu, dan kenaikan berat badan bisa lambat karena sebab lain. Jangan menebak sendiri. Catat berapa lama bayi menyusu, seberapa sering ia berhenti, dan berat badannya setiap minggu, lalu tunjukkan catatan itu kepada dokter. Tonus otot rendah dibahas di artikel ' + a('terapi-fisik-untuk-anak-hipotonia', 'terapi fisik untuk anak hipotonia') + '.'),
  p('Dokter mungkin mendengar bising jantung melalui stetoskop. Namun CDC mengingatkan bahwa tidak semua bising jantung sudah ada saat lahir. Sebaliknya, adanya bising tidak selalu berarti kelainan berat. Hasil akhir tetap ditentukan pemeriksaan lanjutan.'),

  '<h2 id="ekokardiografi">Mengapa semua bayi perlu ekokardiografi</h2>',
  p('Ekokardiografi adalah USG jantung. Alat ini memakai gelombang suara untuk memperlihatkan ruang, dinding, katup, dan aliran darah tanpa menyakiti bayi. CDC menulis dengan tegas bahwa semua bayi dengan Down syndrome sebaiknya menjalani pemeriksaan ini untuk mencari AVSD atau kelainan lain. NICHD menyampaikan anjuran serupa dari American Academy of Pediatrics, disertai penilaian oleh dokter jantung anak.'),
  p('Alasannya terlihat jelas pada ' + ext(U.tub, 'penelitian di Irlandia Utara') + ' terhadap 81 bayi baru lahir dengan Down syndrome. Ekokardiografi menemukan kelainan pada 34 bayi. Pemeriksaan fisik saja memiliki sensitivitas 0,53, artinya hanya mengenali sekitar separuh bayi yang sebenarnya memiliki kelainan. Penelitian itu terbit tahun 1991, tetapi pelajarannya masih relevan: bayi yang tampak baik belum tentu jantungnya normal.'),
  p('Bagaimana bila alat belum tersedia di daerah Anda? ' + ext(U.shas, 'Penelitian Shashi dan rekan') + ' menunjukkan gabungan pemeriksaan fisik dan rekam jantung (EKG) mampu mengenali 78 persen kelainan yang berdampak besar pada aliran darah. Penelitinya menyebut cara itu dapat menjadi jalan sementara ketika ekokardiografi sulit dijangkau, dengan pemeriksaan ulang beberapa minggu kemudian. Ini bukan pengganti, melainkan jembatan sampai bayi bisa dirujuk.'),
  p('Skrining saturasi oksigen yang dilakukan pada bayi baru lahir juga membantu, terutama untuk menemukan PJB kritis. Menurut Kemenkes, skrining ini umumnya dikerjakan setelah bayi berusia setidaknya 24 jam atau sebelum pulang. Hasil yang baik tidak menghapus kebutuhan ekokardiografi pada bayi dengan Down syndrome, sebab sebagian kelainan tidak menurunkan kadar oksigen di hari-hari pertama.'),

  p('Menyiapkan bayi untuk pemeriksaan ini tidak rumit. Tanyakan apakah bayi boleh menyusu sebelumnya, bawa selimut dan popok cadangan, lalu dampingi agar ia tenang. Dokter akan menempelkan alat dengan gel di dada dan menggerakkannya perlahan. Pemeriksaan tidak memakai sinar X. Bila bayi menangis dan gambar kurang jelas, pemeriksaan mungkin perlu diulang. Mintalah salinan laporan tertulis, bukan hanya penjelasan lisan, karena dokter berikutnya akan membandingkan ukuran dan aliran darah dari waktu ke waktu.'),
  p('Bila hasilnya normal, simpan laporan itu sebagai pembanding dan tanyakan kapan jantung perlu diperiksa ulang. Bila hasilnya menunjukkan kelainan, minta dokter menggambar letaknya di selembar kertas. Gambar sederhana sering lebih mudah dipahami keluarga besar daripada istilah medis.'),
  '<h2 id="penanganan">Pilihan penanganan</h2>',
  p('Rencana penanganan bergantung pada jenis kelainan, ukuran lubang, tekanan di pembuluh paru, dan kondisi umum anak. Sebagian kelainan cukup dipantau. Pada PDA, misalnya, pilihannya mencakup menunggu saluran menutup sendiri, obat, penutupan melalui kateter, atau operasi, seperti dijelaskan ' + ext(U.glob, 'Global Down Syndrome Foundation') + '.'),
  diag(`${IMG}/jantung-down-alur.webp`, 'Diagram enam langkah pemeriksaan dan penanganan jantung pada bayi Down syndrome: pemeriksaan bayi, ekokardiografi, konsultasi, rencana, tindakan, dan kontrol rutin', 'Gambaran umum perjalanan pemeriksaan sampai pemantauan. Urutan dan waktunya ditentukan dokter yang merawat.'),
  p('AVSD biasanya memerlukan operasi. Dokter bedah menutup lubang dengan tambalan, lalu memperbaiki katup atau memisahkan satu katup besar menjadi dua. ' + ext(U.chop, 'Children\'s Hospital of Philadelphia') + ' menyebut operasi AVSD komplet umumnya dilakukan pada dua atau tiga bulan pertama kehidupan di pusat mereka. Jadwal di rumah sakit lain bisa berbeda, tergantung berat badan, kondisi paru, dan antrean.'),
  p('Waktu menjadi penting karena aliran darah berlebih dalam jangka panjang dapat menaikkan tekanan pembuluh paru. RS Jantung Harapan Kita mengingatkan, kelainan yang tidak ditangani dengan memadai dapat menimbulkan komplikasi seperti hipertensi pulmonal dan gangguan irama jantung. Sambil menunggu, dokter dapat memberi obat dan menyusun rencana gizi agar berat badan anak naik.'),

  p('Masa menunggu operasi sering menjadi bagian paling melelahkan. Tanyakan target berat badan, tanda yang harus segera dilaporkan, dan siapa yang dapat dihubungi pada malam hari atau akhir pekan. Berikan obat tepat waktu dan jangan menghentikannya karena anak tampak membaik. Bila anak demam atau batuk mendekati jadwal tindakan, kabari rumah sakit, karena tim bedah perlu menilai apakah jadwal sebaiknya diundur.'),
  '<h2 id="hasil-operasi">Bagaimana hasil operasinya</h2>',
  p('Banyak orang tua takut Down syndrome membuat operasi jauh lebih berbahaya. Data besar memberi gambaran yang lebih menenangkan. ' + ext(U.fudge, 'Analisis 45.579 pasien') + ' di Amerika Serikat pada periode 2000 sampai 2008, termasuk 4.350 pasien dengan Down syndrome, tidak menemukan perbedaan bermakna angka kematian untuk operasi yang umum. Masa rawat untuk beberapa jenis operasi memang lebih panjang, dan gangguan pernapasan serta infeksi lebih perlu diwaspadai.'),
  p('Hasil serupa datang dari ' + ext(U.hoa, 'basis data bedah jantung bawaan Jepang') + ' periode 2008 sampai 2012. Untuk lima jenis operasi perbaikan utama, angka kematian pasien dengan Down syndrome sama rendahnya dengan pasien lain. Pengecualian terjadi pada operasi Fontan, prosedur untuk jantung dengan satu bilik yang berfungsi, dengan angka kematian 12 persen dibanding 2,7 persen. Karena itu keputusan untuk kasus rumit harus dipertimbangkan satu per satu.'),
  p('Data dari negara lain tidak otomatis mencerminkan hasil di setiap rumah sakit Indonesia. Tanyakan langsung kepada tim bedah tentang pengalaman mereka menangani kasus yang sama, risiko khusus anak Anda, dan perawatan sesudahnya. Pertanyaan seperti itu wajar dan tidak menyinggung dokter.'),

  p('Setelah operasi, anak biasanya dirawat di ruang intensif lebih dulu. Selang, kabel, dan bunyi monitor bisa menakutkan bagi orang tua yang belum pernah melihatnya. Mintalah kunjungan singkat atau foto ruangan sebelum hari tindakan. Saudara kandung juga perlu penjelasan sederhana, misalnya "Jantung adik diperbaiki dokter, dan ia perlu tidur di rumah sakit". Saat pulang, pastikan Anda memahami cara merawat luka, jadwal obat, batas kegiatan, dan tanggal kontrol pertama.'),
  '<h2 id="sehari-hari">Mendampingi anak sehari-hari</h2>',
  p('Setelah diagnosis jelas, kehidupan sehari-hari tetap berjalan. Sebagian besar kebutuhan anak sama seperti anak lain: tidur cukup, bermain, belajar, dan merasa dicintai. Beberapa kebiasaan berikut membantu keluarga dan tim medis bekerja sama.'),
  ul([
    '<strong>Simpan satu map kesehatan.</strong> Isi dengan hasil ekokardiografi, daftar obat, jadwal kontrol, dan nomor rumah sakit. Bawa saat anak sakit di luar kota.',
    '<strong>Atur porsi menyusu dan makan.</strong> Bila bayi cepat lelah, tanyakan apakah porsi kecil yang lebih sering atau tambahan kalori diperlukan. Jangan mengubah susu tanpa arahan dokter.',
    '<strong>Cegah infeksi.</strong> Cuci tangan, jauhkan dari asap rokok, dan ikuti jadwal imunisasi dari dokter anak.',
    '<strong>Jaga gigi dan gusi.</strong> Sebelum tindakan gigi, beri tahu dokter gigi tentang kondisi jantung anak. Baca panduan ' + a('perawatan-gigi-anak-berkebutuhan-khusus-tips', 'perawatan gigi anak berkebutuhan khusus') + '.',
    '<strong>Sesuaikan aktivitas.</strong> Tanyakan batas kegiatan yang aman. Larangan bergerak total jarang membantu bila dokter tidak memintanya.',
  ]),
  diag(`${IMG}/jantung-down-pertanyaan.webp`, 'Daftar pertanyaan untuk dokter jantung anak dalam tiga kelompok: tentang kondisi, tentang tindakan, dan tentang keseharian anak', 'Daftar pertanyaan yang bisa dibawa keluarga saat kontrol ke dokter jantung anak.'),
  p('Stimulasi tumbuh kembang tetap dapat berjalan dengan penyesuaian. Beri tahu fisioterapis atau terapis wicara tentang diagnosis jantung, dan sepakati tanda untuk berhenti, misalnya napas memburu, wajah pucat, atau bibir kebiruan. Manfaat memulai dukungan sejak awal dibahas di artikel ' + a('intervensi-dini', 'intervensi dini') + '.'),
  p('Pemantauan tidak berakhir setelah operasi. CDC menyebut kebocoran katup mitral sebagai komplikasi jangka panjang tersering sesudah perbaikan AVSD. RS Jantung Harapan Kita juga mencatat orang dengan Down syndrome yang lahir tanpa PJB tetap dapat mengalami kelainan jantung di kemudian hari. Kebutuhan kesehatan saat dewasa diulas di artikel ' + a('penuaan-pada-penyandang-down-syndrome', 'penuaan pada penyandang Down syndrome') + '.'),

  p('Jangan lupakan kesehatan orang tua. Bergiliran menjaga anak, menerima bantuan makanan dari kerabat, dan tidur walau sebentar membuat Anda lebih siap mengambil keputusan. Bila rasa cemas tidak mereda berminggu-minggu, ceritakan kepada dokter atau psikolog. Merawat diri sendiri juga bagian dari merawat anak, dan bukan tanda bahwa Anda kurang kuat.'),
  '<h2 id="indonesia">Mencari layanan di Indonesia</h2>',
  p('Mulailah dari dokter anak atau puskesmas yang memantau bayi, lalu minta rujukan ke dokter jantung anak atau rumah sakit yang memiliki ekokardiografi. Jelaskan bahwa bayi memiliki atau dicurigai memiliki Down syndrome, karena informasi itu mengubah prioritas pemeriksaan.'),
  p('Layanan sedang diperluas. Dalam ' + ext(U.rujuk, 'keterangan RSAB Harapan Kita') + ' pada September 2026, dokter spesialis anak di rumah sakit tingkat Madya dilatih melakukan ekokardiografi dasar untuk skrining PJB. Rujukan kasus PJB juga disebut tidak lagi kaku berjenjang: pasien yang memerlukan operasi terbuka dapat diarahkan langsung ke rumah sakit tingkat Paripurna, sedangkan yang memerlukan kateterisasi ke tingkat Utama.'),
  p('Untuk biaya, tanyakan kepada petugas BPJS Kesehatan dan bagian administrasi rumah sakit mengenai syarat rujukan serta layanan yang ditanggung sebelum jadwal ditetapkan. Ketentuannya dapat berubah, jadi jangan hanya mengandalkan cerita keluarga lain. Pilihan perlindungan tambahan dibahas di artikel ' + a('asuransi-kesehatan-untuk-anak-disabilitas', 'asuransi kesehatan untuk anak disabilitas') + '.'),
  p('Dukungan sesama keluarga juga berharga. Bertemu orang tua lain yang anaknya sudah melewati operasi memberi gambaran nyata tentang hari-hari di rumah sakit, meskipun keputusan medis tetap milik Anda dan dokter. Yang terpenting, jangan menunda pemeriksaan pertama hanya karena bayi terlihat baik-baik saja.'),
  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(faq),
];
articles.push({
  slug: 'masalah-jantung-bawaan-anak-down-syndrome',
  titleTag: 'Masalah Jantung Bawaan pada Anak Down Syndrome | YUKA',
  metaDesc: 'Hampir separuh bayi Down syndrome lahir dengan kelainan jantung. Kenali jenisnya, tanda bahaya, pentingnya ekokardiografi, pilihan penanganan, dan hasil operasinya.',
  keywords: 'masalah jantung bawaan anak down syndrome, penyakit jantung bawaan down syndrome, AVSD down syndrome, ekokardiografi bayi down syndrome',
  ogTitle: 'Masalah Jantung Bawaan pada Anak Down Syndrome: Jenis, Tanda, dan Penanganan',
  ogDesc: 'Panduan orang tua memahami kelainan jantung pada Down syndrome, dari ekokardiografi pertama sampai kontrol sesudah operasi.',
  h1: 'Masalah Jantung Bawaan pada Anak Down Syndrome: Jenis, Tanda, dan Penanganan',
  crumb: 'Jantung Bawaan pada Down Syndrome', category: 'Kesehatan',
  datePublished: '2027-01-02T08:00:00+07:00', dateDisplay: '2 Januari 2027', readTime: '15 menit baca', authorName: 'Tim YUKA',
  image: { file: `${IMG}/masalah-jantung-bawaan-anak-down-syndrome-hero.webp`, w: 1200, h: 800,
    alt: 'Mesin ekokardiografi dengan layar menampilkan citra jantung berbentuk kipas, di samping ranjang periksa berseprai biru dengan stetoskop di atasnya',
    caption: 'Mesin ekokardiografi atau USG jantung. Pemeriksaan ini dianjurkan untuk semua bayi dengan Down syndrome, termasuk yang tampak sehat.',
    credit: CM('https://commons.wikimedia.org/wiki/File:2D_ECHOCARDIOGRAM_MACHINE_WITH_A_TABLE_AND_A_STETHOSCOPE.jpg', 'Dr D. Malleswara Rao', 'CC BY-SA 4.0') },
  bodyHtml: body.join('\n'), faq,
  related: [
    { href: '/artikel/down-syndrome-adalah', title: 'Down Syndrome Adalah', desc: 'Pengertian, ciri, dan dukungan bagi anak.' },
    { href: '/artikel/hipotiroid-pada-anak-down-syndrome', title: 'Hipotiroid pada Anak Down Syndrome', desc: 'Kondisi penyerta lain yang perlu dipantau.' },
    { href: '/artikel/sindrom-down-mosaik', title: 'Sindrom Down Mosaik', desc: 'Jenis Down syndrome yang lebih jarang.' },
  ],
  tags: ['DownSyndrome', 'JantungBawaan', 'KesehatanAnak'],
  sources: [
    { url: U.nichd, label: 'NICHD (NIH): Conditions associated with Down syndrome' },
    { url: U.cdc, label: 'CDC: Atrioventricular Septal Defect (AVSD)' },
    { url: U.pjb, label: 'Kemenkes: Kenali penyakit jantung bawaan pada bayi, deteksi dan skrining sejak dini' },
    { url: U.kem, label: 'Kemenkes, RS Jantung dan Pembuluh Darah Harapan Kita: Sindroma Down dan penyakit jantung' },
    { url: U.rujuk, label: 'Kemenkes, RSAB Harapan Kita: Pelatihan ekokardiografi dan alur rujukan PJB (September 2026)' },
    { url: U.undip, label: 'Utari dkk. (2024), Intractable and Rare Diseases Research: Down syndrome di Jawa Tengah (162 anak)' },
    { url: U.hart, label: 'Hart dkk. (2021), Pediatric Research: kelainan jantung pada 9.122 neonatus Down syndrome' },
    { url: U.tub, label: 'Tubman dkk. (1991), BMJ: skrining dini jantung bawaan pada 81 bayi Down syndrome' },
    { url: U.shas, label: 'Shashi dkk. (2002), American Journal of Medical Genetics: pemeriksaan fisik dan EKG' },
    { url: U.fudge, label: 'Fudge dkk. (2010), Pediatrics: hasil operasi jantung bawaan pada Down syndrome' },
    { url: U.hoa, label: 'Hoashi dkk. (2018), Circulation Journal: hasil operasi pada pasien Down syndrome di Jepang' },
    { url: U.chop, label: 'Children\'s Hospital of Philadelphia: Atrioventricular Canal Defects' },
    { url: U.glob, label: 'Global Down Syndrome Foundation: Congenital Heart Defects and Down Syndrome' },
    { url: 'https://wprod.sickkids.ca/contentassets/96f753bd572d4ef48ef6869b811e5edd/down-syndrome-aap-guidelines-for-families.pdf', label: 'American Academy of Pediatrics (disediakan SickKids): Health Care Information for Families of Children with Down Syndrome' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 24 Desember 2026.',
});
}

// ---------------------------------------------------------------------------
// Artikel 3: persiapan masa puber anak berkebutuhan khusus (3 Jan 2027)
// Keyword: "persiapan masa puber anak abk" (tab Riset Keyword Batch 4)
// ---------------------------------------------------------------------------
{
const U = {
  uw: 'https://www.uwhealth.org/news/puberty-teens-special-needs',
  van: 'https://my.vanderbilthealth.com/puberty-special-needs-boys/',
  nhs: 'https://www.nhs.uk/conditions/early-or-delayed-puberty/',
  nhsp: 'https://www.nhs.uk/conditions/periods/starting-periods/',
  acog: 'https://www.acog.org/womens-health/faqs/your-first-period',
  aap: 'https://pubmed.ncbi.nlm.nih.gov/27325636/',
  erd: 'https://pubmed.ncbi.nlm.nih.gov/36457553/',
  jon: 'https://pubmed.ncbi.nlm.nih.gov/22795511/',
  con: 'https://contact.org.uk/help-for-families/information-advice-services/preparing-for-adult-life/puberty-and-growing-up/',
  klik: 'https://www.klikdokter.com/ibu-anak/tips-parenting/tips-bicara-tentang-pubertas-pada-anak-berkebutuhan-khusus',
};
addDiagram(`${IMG}/puber-anak-abk-tahap.webp`, svg.flow('Menyiapkan anak selangkah demi selangkah', 'Mulai sebelum perubahan tubuh terlihat', [
  { h: 'Nama tubuh', d: 'Pakai nama yang benar untuk setiap bagian tubuh.' },
  { h: 'Perubahan', d: 'Jelaskan apa yang akan berubah dan bahwa itu normal.' },
  { h: 'Kebersihan', d: 'Latih mandi, keramas, dan deodoran.' },
  { h: 'Haid atau mimpi basah', d: 'Latih langkahnya sebelum terjadi.' },
  { h: 'Pribadi dan umum', d: 'Bedakan tempat dan perilaku yang boleh.' },
  { h: 'Keselamatan', d: 'Latih berkata tidak dan melapor.' },
]));
addDiagram(`${IMG}/puber-anak-abk-kotak.webp`, svg.cards('Tiga kotak kebersihan berlabel', 'Satu kotak untuk satu tugas, tempel gambar isinya di tutup kotak', [
  { h: 'Kotak mandi', items: ['Sabun', 'Sampo', 'Sikat bergagang', 'Gambar urutan mandi'] },
  { h: 'Kotak ketiak dan wajah', items: ['Deodoran', 'Sabun muka', 'Handuk kecil', 'Kaus bersih'] },
  { h: 'Kotak haid', items: ['Pembalut', 'Celana dalam cadangan', 'Kantong bekas pakai', 'Tisu', 'Gambar urutan ganti'] },
]));
addDiagram(`${IMG}/puber-anak-abk-tempat.webp`, svg.grid('Boleh di mana?', 'Contoh bahan ajar, sesuaikan dengan aturan keluarga', ['Kegiatan', 'Kamar atau kamar mandi', 'Ruang tamu, sekolah, jalan'], [
  ['Ganti baju', 'Boleh, pintu ditutup', 'Tidak'],
  ['Menyentuh area pribadi', 'Boleh saat sendiri', 'Tidak'],
  ['Mengganti pembalut', 'Boleh, di kamar mandi', 'Tidak'],
  ['Bicara soal haid', 'Boleh dengan orang tepercaya', 'Hanya dengan guru atau petugas UKS'],
  ['Berjabat tangan', 'Boleh', 'Boleh, bila anak mau'],
]));
addDiagram(`${IMG}/puber-anak-abk-ganti-pembalut.webp`, svg.flow('Urutan mengganti pembalut', 'Cetak dan tempel di kamar mandi, tandai tiap langkah', [
  { h: 'Cuci tangan', d: 'Bawa pembalut baru ke kamar mandi.' },
  { h: 'Lepas yang lama', d: 'Gulung, bungkus, buang di tempat sampah.' },
  { h: 'Bersihkan', d: 'Basuh lalu keringkan.' },
  { h: 'Pasang yang baru', d: 'Tempel di tengah celana dalam.' },
  { h: 'Rapikan baju', d: 'Periksa apakah ada noda.' },
  { h: 'Cuci tangan lagi', d: 'Beri tanda di kalender.' },
]));
const sec = [['kapan', 'Kapan pubertas dimulai'], ['cara-bicara', 'Cara membicarakan pubertas'], ['kebersihan', 'Melatih kebersihan diri'], ['haid', 'Menyiapkan haid pertama'], ['laki-laki', 'Menyiapkan anak laki-laki'], ['pribadi', 'Mengajarkan ruang pribadi dan persetujuan'], ['emosi', 'Mendampingi perubahan emosi'], ['sekolah', 'Kerja sama dengan sekolah dan dokter'], ['faq', 'Pertanyaan yang sering diajukan']];
const faq = [
  { q: 'Kapan sebaiknya mulai membicarakan pubertas dengan anak berkebutuhan khusus?', a: 'Sebelum tanda fisiknya terlihat. Vanderbilt Health menyarankan orang tua tidak menunggu sampai anak memasuki pubertas. Karena NHS menyebut pubertas normal dapat dimulai sejak usia 8 tahun, pengenalan nama tubuh dan kebersihan bisa dimulai pada usia sekolah dasar awal.' },
  { q: 'Apakah anak berkebutuhan khusus mengalami pubertas lebih lambat?', a: 'Umumnya tidak. Vanderbilt Health menjelaskan mereka biasanya mengalaminya pada usia yang sama dengan teman sebaya. UW Health mencatat sebagian remaja dapat mulai sedikit lebih awal atau lebih lambat, jadi pantau perkembangan anak masing-masing.' },
  { q: 'Bagaimana menjelaskan haid kepada anak dengan disabilitas intelektual?', a: 'Pakai kalimat pendek, istilah yang benar, gambar, dan latihan berulang. Tunjukkan pembalut, praktikkan memasangnya di celana dalam, lalu buat urutan bergambar di kamar mandi. Mulailah berbulan-bulan sebelum haid pertama diperkirakan datang.' },
  { q: 'Berapa lama sekali pembalut perlu diganti?', a: 'American College of Obstetricians and Gynecologists menyarankan pembalut diganti setidaknya setiap 4 sampai 8 jam, atau kapan pun terasa penuh, basah, dan tidak nyaman. Pengingat pada jam tangan atau jadwal visual membantu anak yang sulit merasakan waktunya.' },
  { q: 'Apa yang dilakukan bila anak menyentuh area pribadinya di depan umum?', a: 'Tetap tenang, jangan mempermalukan atau menghukum. Vanderbilt Health menyarankan mengalihkan anak ke kegiatan lain atau mengingatkan bahwa hal itu hanya dilakukan di tempat pribadi. Bila sering terjadi, periksakan kemungkinan gatal, iritasi, atau infeksi.' },
  { q: 'Apakah haid boleh dihentikan dengan obat?', a: 'Itu keputusan medis yang harus dibahas dengan dokter. American Academy of Pediatrics menjelaskan ada beberapa pilihan pengelolaan haid bagi remaja dengan disabilitas, dan penggunaannya memiliki sisi medis, sosial, hukum, serta etika.' },
  { q: 'Mengapa anak berkebutuhan khusus perlu diajari soal sentuhan yang tidak aman?', a: 'Karena risikonya lebih tinggi. Meta-analisis di jurnal The Lancet tahun 2012 menemukan anak dengan disabilitas memiliki kemungkinan hampir tiga kali lebih besar mengalami kekerasan seksual dibanding anak tanpa disabilitas.' },
  { q: 'Kapan pubertas perlu diperiksakan ke dokter?', a: 'NHS menyarankan pemeriksaan bila tanda pubertas muncul sebelum usia 8 tahun atau belum muncul sampai usia 15 tahun. Periksakan juga bila haid sangat banyak, berlangsung lebih dari 7 hari, atau nyerinya mengganggu kegiatan anak.' },
];
const body = [
  p('<strong>Persiapan masa puber anak berkebutuhan khusus</strong> sebaiknya dimulai sebelum tubuhnya berubah, dengan bahasa yang jelas, gambar, dan latihan yang diulang. Anak dengan disabilitas mengalami perubahan tubuh dan hormon yang sama seperti remaja lain. Bedanya, mereka sering membutuhkan waktu lebih panjang untuk memahami apa yang terjadi dan melatih keterampilan baru, seperti memakai pembalut atau deodoran.'),
  p('Banyak orang tua menunda pembicaraan ini karena malu, atau karena berharap anaknya belum akan mengerti. Menunda justru membuat anak menghadapi haid pertama atau mimpi basah tanpa bekal, sehingga peristiwa yang wajar terasa menakutkan. Panduan berikut membahas waktu, cara bicara, latihan kebersihan, ruang pribadi, keselamatan, dan kerja sama dengan sekolah.'),
  toc(sec),
  '<h2 id="kapan">Kapan pubertas dimulai</h2>',
  p('Menurut ' + ext(U.nhs, 'NHS') + ', pubertas normal dapat dimulai kapan saja antara usia 8 dan 14 tahun. Tandanya antara lain tumbuhnya rambut di ketiak dan sekitar alat kelamin, berkembangnya payudara, serta membesarnya penis dan testis. Tanda yang muncul sebelum usia 8 tahun mungkin pubertas dini, sedangkan bila belum ada tanda sampai usia 15 tahun mungkin pubertas terlambat. Keduanya layak diperiksakan.'),
  p('Bagaimana dengan anak berkebutuhan khusus? ' + ext(U.van, 'Vanderbilt Health') + ' menjelaskan, walaupun memiliki keterlambatan di beberapa bidang, mereka umumnya memasuki pubertas pada usia yang sama dengan teman sebaya. ' + ext(U.uw, 'UW Health') + ' menambahkan bahwa sebagian dapat memulainya sedikit lebih awal atau lebih lambat. Jadi, kemampuan berpikir yang setara anak lebih muda tidak berarti tubuhnya juga menunggu.'),
  table('Patokan usia pubertas dari sumber kesehatan', ['Peristiwa', 'Patokan', 'Sumber'], [
    ['Awal pubertas yang masih normal', 'Usia 8 sampai 14 tahun', 'NHS'],
    ['Haid pertama', 'Paling sering usia 12 sampai 13 tahun', 'ACOG, Amerika Serikat'],
    ['Jarak dari tumbuhnya payudara ke haid pertama', 'Sekitar 2 sampai 3 tahun', 'ACOG'],
    ['Mimpi basah pertama', 'Biasanya usia 13 sampai 17 tahun', 'Vanderbilt Health'],
    ['Haid pertama pada anak Down syndrome dalam satu klinik', 'Rata-rata 11,8 tahun', 'Erdoğan dan Güven, 2022'],
  ]),
  p('Kondisi tertentu dapat memberi pola berbeda. ' + ext(U.erd, 'Penelitian Erdoğan dan Güven') + ' tahun 2022 terhadap 51 anak dengan Down syndrome yang sudah memasuki pubertas menemukan rata-rata haid pertama pada usia 11,8 tahun, lebih awal daripada teman sebayanya. Jumlah anaknya kecil dan berasal dari satu klinik, tetapi pesannya berguna: jangan menunggu sampai kelas enam untuk mulai menyiapkan anak perempuan dengan Down syndrome.'),
  p('Patokan jarak dua sampai tiga tahun antara tumbuhnya payudara dan haid pertama sangat membantu keluarga. Begitu tunas payudara terlihat, Anda punya waktu untuk berlatih memakai pembalut tanpa terburu-buru.'),

  p('Tandai perubahan dalam catatan sederhana: kapan tinggi badan melonjak, kapan bau badan mulai tercium, kapan rambut ketiak tumbuh. Catatan ini berguna bagi dokter, dan membantu Anda memilih materi yang perlu diajarkan bulan ini. Hindari membandingkan anak dengan sepupu atau teman sekelas. Rentang normalnya lebar, dan urutan perubahan lebih informatif daripada satu tanggal.'),
  '<h2 id="cara-bicara">Cara membicarakan pubertas</h2>',
  p('UW Health menyarankan bahasa yang langsung, singkat, dan benar secara anatomi, ditambah pengulangan, alat bantu visual, dan cerita. Sebut penis, vagina, payudara, dan haid sebagaimana adanya. Istilah samaran seperti "burung" atau "datang bulan" membingungkan anak yang memahami kata secara harfiah, dan menyulitkan mereka melapor bila mengalami nyeri atau disakiti.'),
  diag(`${IMG}/puber-anak-abk-tahap.webp`, 'Diagram enam langkah menyiapkan anak menghadapi pubertas: nama tubuh, perubahan, kebersihan, haid atau mimpi basah, tempat pribadi dan umum, serta keselamatan', 'Urutan materi yang bisa diajarkan bertahap. Ulangi langkah sebelumnya sebelum menambah yang baru.'),
  ul([
    '<strong>Mulai dari yang sudah diketahui anak.</strong> ' + ext(U.klik, 'KlikDokter') + ' menyarankan orang tua bertanya lebih dulu apa yang sudah dipahami anak, kemudian mengembangkannya.',
    '<strong>Pilih waktu yang santai.</strong> Organisasi keluarga ' + ext(U.con, 'Contact') + ' di Inggris menyarankan pembicaraan sambil melakukan kegiatan lain, misalnya mencuci piring, supaya topik ini tidak terasa rahasia atau menakutkan.',
    '<strong>Satu pesan untuk satu kesempatan.</strong> "Rambut akan tumbuh di ketiak. Itu normal." Cukup itu untuk hari ini, lalu ulangi minggu depan.',
    '<strong>Pakai foto anak sendiri.</strong> Susun foto saat bayi, balita, dan sekarang, lalu foto orang dewasa di keluarga. Anak melihat bahwa tubuh memang berubah.',
    '<strong>Tulis cerita pendek.</strong> Cerita bergambar membantu anak mengetahui apa yang akan terjadi dan apa yang harus dilakukan. Formatnya dijelaskan di artikel ' + a('social-story-untuk-anak-autis', 'social story') + '.',
  ]),
  p('Anak nonverbal tetap perlu diajak bicara. Tambahkan simbol "haid", "sakit", "ganti", dan "tolong" ke papan komunikasinya agar ia bisa menyampaikan kebutuhan. Pilihan alatnya dibahas di artikel ' + a('augmentative-communication-untuk-anak-di-rumah', 'komunikasi augmentatif di rumah') + '. Jangan menilai pemahaman hanya dari jawaban lisan, karena sebagian anak mengerti lebih banyak daripada yang dapat ia ucapkan.'),
  p('Bagi keluarga muslim, masa ini juga berkaitan dengan akil balig. Keluarga dapat memperkenalkan cara bersuci sesuai kemampuan anak dan berkonsultasi dengan ustaz atau guru agama yang memahami disabilitas mengenai kewajiban ibadahnya. Sampaikan sebagai kabar baik bahwa anak bertumbuh, bukan sebagai sumber rasa bersalah.'),

  p('Siapa yang sebaiknya berbicara? Idealnya orang yang paling dipercaya anak, dan tidak harus berjenis kelamin sama. Yang penting, semua pengasuh menyampaikan pesan yang serupa. Buat kesepakatan tertulis tentang istilah, aturan, dan jawaban untuk pertanyaan sulit. Kakek, nenek, atau asisten rumah tangga yang tidak dilibatkan bisa saja memarahi anak atas hal yang baru kemarin Anda jelaskan sebagai sesuatu yang normal.'),
  '<h2 id="kebersihan">Melatih kebersihan diri</h2>',
  p('Kelenjar keringat bekerja lebih aktif selama pubertas, sehingga anak perlu belajar mandi lebih teliti, memakai deodoran, dan mengganti baju. Vanderbilt Health menyarankan kotak kebersihan berlabel yang dibuat bersama anak. Setiap kotak berisi semua barang untuk satu tugas, jadi anak tidak perlu mengingat dan mencari satu per satu.'),
  diag(`${IMG}/puber-anak-abk-kotak.webp`, 'Diagram tiga kotak kebersihan berlabel: kotak mandi, kotak ketiak dan wajah, serta kotak haid, dengan daftar isi masing-masing', 'Contoh pembagian kotak kebersihan. Isinya dapat disesuaikan dengan kebutuhan dan kemampuan anak.'),
  p('Pecah tugas menjadi langkah kecil dan ajarkan satu langkah sampai lancar. Untuk memakai deodoran, langkahnya bisa: buka tutup, angkat lengan, oles tiga kali, ganti sisi, tutup kembali. Beri contoh, lakukan bersama, kurangi bantuan, kemudian biarkan anak mencoba sendiri. Beri penghargaan kecil saat ia berhasil, misalnya dengan ' + a('token-economy-untuk-anak-abk', 'token economy') + '. Pendekatan bertahap untuk keterampilan harian lain ada di artikel ' + a('apa-saja-contoh-life-skills-untuk-anak-abk', 'contoh life skills') + '.'),
  p('Hambatan sensorik perlu dihormati. Anak yang tidak tahan aroma kuat dapat memakai produk tanpa pewangi. Anak yang takut air mengenai mata bisa memakai pelindung mata saat keramas. Bagi anak dengan keterbatasan gerak, UW Health menyebut kursi mandi, pancuran yang bisa dilepas, sikat bergagang, dan deodoran semprot sebagai pilihan yang memudahkan. Tujuannya kemandirian yang masuk akal, bukan kesempurnaan. Bila anak masih berlatih ke kamar mandi sendiri, lanjutkan latihan itu berdampingan dengan panduan ' + a('cara-melatih-toilet-training-anak-abk', 'toilet training') + '.'),

  p('Perhatikan juga waktu latihannya. Mengajarkan deodoran pada pagi hari sekolah yang terburu-buru hampir selalu berakhir dengan tangis. Pilih sore atau akhir pekan sampai langkahnya lancar, kemudian pindahkan ke rutinitas pagi. Daftar periksa bergambar di dinding kamar mandi membuat anak dapat mengecek sendiri tanpa terus diingatkan. Bila satu langkah selalu terlewat, ubah gambarnya atau letak barangnya, bukan menambah teguran.'),
  '<h2 id="haid">Menyiapkan haid pertama</h2>',
  p('Haid pertama biasanya sedikit. ' + ext(U.acog, 'ACOG') + ', perhimpunan dokter kandungan Amerika Serikat, menjelaskan beberapa haid awal mungkin hanya berupa bercak merah kecokelatan, dan lama 2 sampai 7 hari masih normal. Beri tahu anak warna dan tempat munculnya darah, serta tegaskan bahwa ia tidak terluka.'),
  ul([
    '<strong>Latihan tanpa haid.</strong> Minta anak mencoba berbagai pembalut selama beberapa jam untuk mengenal rasanya. Pilih bahan dan ukuran yang paling nyaman.',
    '<strong>Latihan memasang.</strong> Gambar garis bantu di celana dalam latihan sebagai penanda posisi pembalut.',
    '<strong>Latihan membuang.</strong> Ajarkan menggulung, membungkus, dan membuang ke tempat sampah, bukan ke lubang kloset.',
    '<strong>Tas kecil untuk sekolah.</strong> Isi dengan pembalut, celana dalam cadangan, dan kantong. NHS menyarankan pembalut mulai dibawa sebelum haid datang.',
    '<strong>Kalender.</strong> Beri tanda pada hari pertama haid supaya polanya mulai terlihat. Siklus pada tahun-tahun awal sering belum teratur.',
  ]),
  diag(`${IMG}/puber-anak-abk-ganti-pembalut.webp`, 'Diagram enam langkah mengganti pembalut: cuci tangan, lepas yang lama, bersihkan, pasang yang baru, rapikan baju, dan cuci tangan lagi', 'Contoh urutan bergambar yang dapat dicetak dan ditempel di kamar mandi.'),
  p('Celana dalam khusus haid bisa menjadi alternatif bagi anak yang tidak nyaman dengan pembalut atau kesulitan memasangnya. ACOG menyebut produk ini menyerap darah dan dapat dicuci seperti pakaian dalam biasa. Coba di rumah lebih dulu sebelum dipakai seharian di sekolah.'),
  p('Bila haid sangat mengganggu, misalnya nyeri berat, perdarahan banyak, atau membuat kejang lebih sering, bicarakan dengan dokter. ' + ext(U.aap, 'American Academy of Pediatrics') + ' memiliki panduan klinis khusus tentang pengelolaan haid bagi remaja dengan disabilitas. Panduan itu mengingatkan bahwa obat maupun permintaan operasi membawa pertimbangan medis, sosial, hukum, dan etika. Libatkan anak dalam keputusan sejauh kemampuannya.'),

  p('Ada anak yang tidak menyadari pembalutnya penuh karena kurang peka terhadap rasa basah. Ada pula yang melepasnya karena tidak tahan dengan teksturnya. Untuk anak pertama, gunakan jadwal ganti yang tetap, misalnya setiap jam istirahat. Untuk anak kedua, coba bahan lain, ukuran lebih pendek, atau celana dalam khusus haid. Anak yang memakai popok tetap membutuhkan penjelasan tentang darah yang ia lihat, disertai penggantian yang lebih sering agar kulitnya tetap nyaman.'),
  p('Saat haid pertama benar-benar datang, sambut dengan tenang. Pujilah anak karena memberi tahu Anda, bantu ia mengikuti urutan yang sudah dilatih, lalu catat hal yang masih sulit untuk dilatih kembali minggu berikutnya.'),
  '<h2 id="laki-laki">Menyiapkan anak laki-laki</h2>',
  p('Anak laki-laki sering mendapat penjelasan lebih sedikit daripada anak perempuan. Padahal ereksi spontan dan mimpi basah juga dapat membuatnya bingung atau mengira ia mengompol. Jelaskan bahwa cairan yang keluar disebut air mani, kejadian itu normal, dan ia tidak dapat mengendalikannya.'),
  p('Ajarkan apa yang dilakukan sesudahnya: membersihkan diri, mengganti pakaian, dan menaruh seprai di keranjang cucian. Bila anak membutuhkan bantuan, sepakati isyarat yang tidak mempermalukan. Vanderbilt Health memberi contoh gantungan tanda "seprai kotor" di pintu kamar. Untuk ereksi di tempat umum, anak dapat berlatih tetap duduk sampai reda, menutupi dengan buku, atau mengikat jaket di pinggang.'),
  p('Latihan bercukur dapat ditunda sampai anak benar-benar membutuhkannya. Mulailah dengan melihat ayah atau kakak laki-laki, lalu gunakan alat cukur listrik bila koordinasi tangan belum stabil. Terapis okupasi dapat menyarankan pegangan yang lebih mudah digenggam.'),

  p('Perubahan suara juga layak dijelaskan, terutama bagi anak yang peka terhadap bunyi. Ia mungkin kaget mendengar suaranya sendiri pecah saat berbicara. Rekam suaranya dari waktu ke waktu dan dengarkan bersama sambil menjelaskan bahwa semua laki-laki mengalaminya. Ayah, paman, atau kakak dapat bercerita tentang pengalaman mereka. Cerita dari orang yang dikagumi sering lebih menenangkan daripada penjelasan panjang.'),
  '<h2 id="pribadi">Mengajarkan ruang pribadi dan persetujuan</h2>',
  p('Sebagian perilaku yang dimaklumi pada anak kecil menjadi masalah ketika tubuhnya sudah remaja, misalnya memeluk semua orang atau berganti baju dengan pintu terbuka. Karena itu, ajarkan aturan yang kelak berlaku saat dewasa sejak sekarang. Vanderbilt Health menjelaskan area pribadi secara sederhana sebagai bagian tubuh yang tertutup pakaian dalam atau baju renang.'),
  diag(`${IMG}/puber-anak-abk-tempat.webp`, 'Tabel contoh aturan tempat untuk ganti baju, menyentuh area pribadi, mengganti pembalut, berbicara soal haid, dan berjabat tangan, dibedakan antara ruang pribadi dan ruang umum', 'Contoh tabel aturan tempat pribadi dan tempat umum yang dapat ditempel di kamar anak.'),
  p('Keselamatan adalah alasan terkuat untuk tidak menunda. ' + ext(U.jon, 'Meta-analisis Lisa Jones dan rekan') + ' di <em>The Lancet</em> pada 2012 memperkirakan 13,7 persen anak dengan disabilitas dalam penelitian yang ditinjau pernah mengalami kekerasan seksual. Kemungkinannya 2,88 kali dibanding anak tanpa disabilitas. Penelitinya mengingatkan hasil antarstudi sangat beragam, tetapi arah risikonya jelas.'),
  ul([
    '<strong>Tubuhku milikku.</strong> Anak boleh menolak dipeluk atau dicium, termasuk oleh kerabat. Orang dewasa menghormati penolakan itu.',
    '<strong>Siapa yang boleh membantu.</strong> Buat daftar bergambar orang yang boleh membantu di kamar mandi, dan dalam keadaan apa.',
    '<strong>Rahasia yang harus diceritakan.</strong> Ajarkan bahwa tidak ada rahasia tentang sentuhan di area pribadi.',
    '<strong>Minta izin setiap kali membantu.</strong> Contact menyarankan pengasuh mengetuk pintu dan bertanya sebelum memberi perawatan pribadi. Kebiasaan ini mengajarkan anak bahwa izinnya berarti.',
  ]),
  p('Jika anak menceritakan sesuatu yang mengkhawatirkan, dengarkan dengan tenang, percayai dia, jangan mendesaknya mengulang cerita, dan segera cari bantuan profesional serta aparat. Perundungan juga perlu diwaspadai pada usia ini, dan langkah pencegahannya dibahas di artikel ' + a('anak-abk-dan-bullying-cara-mencegah', 'anak berkebutuhan khusus dan bullying') + '.'),

  p('Latihan peran membuat aturan ini lebih mudah diingat. Mainkan situasi sehari-hari: seorang kenalan meminta pelukan, teman mengajak masuk ke toilet bersama, atau orang asing menawarkan permen. Anak berlatih tiga langkah yang sama setiap kali, yaitu berkata tidak, pergi, lalu bercerita. Anak nonverbal dapat berlatih memakai kartu merah, menggeleng dengan tegas, atau menekan tombol pada alat komunikasinya. Ulangi secara berkala, karena sekali latihan tidak cukup untuk menghadapi tekanan yang sebenarnya.'),
  p('Hormati kebutuhan akan waktu sendiri. Anak yang selalu diawasi tetap berhak menutup pintu selama beberapa menit bila keadaannya aman. Ketuk sebelum masuk, dan ajak saudara kandung melakukan hal yang sama.'),
  '<h2 id="emosi">Mendampingi perubahan emosi</h2>',
  p('Hormon, tuntutan sekolah, dan keinginan diterima teman datang bersamaan. Anak yang kesulitan menjelaskan perasaan mungkin menunjukkannya lewat amarah, tangis, atau menarik diri. Bantu ia memberi nama pada perasaannya. Bagi anak nonverbal, foto ekspresi wajah atau skala warna dapat menggantikan kata-kata.'),
  p('UW Health mengingatkan remaja dengan disabilitas memiliki risiko lebih tinggi mengalami kecemasan dan depresi. Waspadai perubahan yang mendadak atau berat: tidur terganggu, kehilangan minat pada kegiatan yang disukai, menjadi agresif, atau tampak bingung. Rasa sakit saat haid, sembelit, dan sakit gigi juga dapat muncul sebagai perubahan perilaku, jadi pemeriksaan fisik tidak boleh dilewatkan. Pembahasan lebih lengkap tersedia di artikel ' + a('kesehatan-mental-remaja-berkebutuhan-khusus', 'kesehatan mental remaja berkebutuhan khusus') + '.'),
  p('Ketertarikan pada orang lain adalah bagian wajar dari masa remaja, termasuk bagi remaja dengan disabilitas. Bicarakan perbedaan antara kenalan, teman, dan pacar, cara mengetahui seseorang tidak nyaman, serta apa yang dilakukan bila ditolak. Latihan peran jauh lebih mudah dipahami daripada nasihat panjang.'),

  p('Orang tua pun mengalami perubahan emosi. Melihat anak yang masih membutuhkan banyak bantuan tumbuh menjadi remaja dapat memunculkan rasa bangga sekaligus khawatir. Bertukar pengalaman dengan keluarga lain sering memberi ide praktis, mulai dari merek pembalut yang nyaman sampai cara menjawab pertanyaan saudara. Jaga rahasia anak ketika bercerita, dan mintalah izinnya bila ia mampu memahaminya.'),
  '<h2 id="sekolah">Kerja sama dengan sekolah dan dokter</h2>',
  p('Sepakati istilah, gambar, dan aturan yang sama antara rumah dan sekolah. Anak akan bingung bila di rumah diajari kata "haid" sementara di sekolah memakai kata lain. Tentukan satu guru yang dipercaya untuk membantu bila ada keadaan mendesak, letak pembalut cadangan, dan cara anak meminta izin ke kamar mandi tanpa harus menjelaskan alasannya di depan kelas.'),
  p('Masukkan tujuan kebersihan dan kemandirian ke dalam program pembelajaran individual, lengkap dengan ukuran keberhasilan yang sederhana. Misalnya, "anak mengganti pembalut dengan dua kali pengingat". Penyusunannya dijelaskan di artikel ' + a('program-pembelajaran-individual', 'program pembelajaran individual') + '.'),
  p('Saat bertemu dokter, tanyakan perkembangan pubertas, pengaruh obat rutin, kesehatan tulang dan berat badan, serta imunisasi yang sesuai usia. Beri anak kesempatan menjawab sendiri. Persiapan ini mungkin memakan waktu bertahun-tahun, tetapi setiap langkah kecil membuat anak lebih percaya diri, lebih aman, dan lebih dihormati sebagai orang yang sedang tumbuh dewasa.'),
  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(faq),
];
articles.push({
  slug: 'persiapan-masa-puber-anak-abk',
  titleTag: 'Persiapan Masa Puber Anak Berkebutuhan Khusus | YUKA',
  metaDesc: 'Persiapan masa puber anak berkebutuhan khusus: kapan mulai, cara menjelaskan perubahan tubuh, latihan haid dan kebersihan, ruang pribadi, serta keselamatan anak.',
  keywords: 'persiapan masa puber anak abk, pubertas anak berkebutuhan khusus, haid anak disabilitas intelektual, edukasi pubertas anak autis',
  ogTitle: 'Persiapan Masa Puber Anak Berkebutuhan Khusus: Panduan untuk Orang Tua',
  ogDesc: 'Cara bertahap menyiapkan anak menghadapi pubertas, dari nama tubuh dan kebersihan sampai haid, ruang pribadi, dan keselamatan.',
  h1: 'Persiapan Masa Puber Anak Berkebutuhan Khusus: Panduan untuk Orang Tua',
  crumb: 'Persiapan Masa Puber Anak ABK', category: 'Parenting',
  datePublished: '2027-01-03T08:00:00+07:00', dateDisplay: '3 Januari 2027', readTime: '16 menit baca', authorName: 'Tim YUKA',
  image: { file: `${IMG}/persiapan-masa-puber-anak-abk-hero.webp`, w: 1200, h: 984,
    alt: 'Enam deodoran dengan bentuk berbeda, terdiri dari jenis roll-on dan semprot, berjajar di depan latar polos',
    caption: 'Deodoran tersedia dalam bentuk roll-on dan semprot. Biarkan anak memilih bentuk dan aroma yang paling nyaman baginya.',
    credit: 'Foto: <a href="https://commons.wikimedia.org/wiki/File:Deodorant.jpg" target="_blank" rel="nofollow noopener">Th145</a> / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/2.0/de/deed.en" target="_blank" rel="nofollow noopener">CC BY-SA 2.0 DE</a>.' },
  bodyHtml: body.join('\n'), faq,
  related: [
    { href: '/artikel/kesehatan-mental-remaja-berkebutuhan-khusus', title: 'Kesehatan Mental Remaja', desc: 'Mengenali tanda cemas dan depresi pada remaja.' },
    { href: '/artikel/apa-saja-contoh-life-skills-untuk-anak-abk', title: 'Contoh Life Skills', desc: 'Keterampilan harian yang bisa dilatih bertahap.' },
    { href: '/artikel/social-story-untuk-anak-autis', title: 'Social Story', desc: 'Cerita pendek untuk menjelaskan hal baru.' },
  ],
  tags: ['Pubertas', 'Parenting', 'KemandirianAnak'],
  sources: [
    { url: U.nhs, label: 'NHS: Early or delayed puberty (usia normal pubertas)' },
    { url: U.nhsp, label: 'NHS: Starting your periods' },
    { url: U.uw, label: 'UW Health: How to help teens with special needs navigate puberty' },
    { url: U.van, label: 'Vanderbilt Health: Handle Puberty with a Special Needs Son' },
    { url: U.acog, label: 'ACOG: Your First Period' },
    { url: U.aap, label: 'Quint dan O\'Brien, American Academy of Pediatrics (2016): Menstrual Management for Adolescents With Disabilities' },
    { url: U.erd, label: 'Erdoğan dan Güven (2022), Frontiers in Endocrinology: pubertas pada anak Down syndrome' },
    { url: U.jon, label: 'Jones dkk. (2012), The Lancet: kekerasan terhadap anak dengan disabilitas, tinjauan sistematis' },
    { url: U.con, label: 'Contact (Inggris): Puberty and growing up' },
    { url: U.klik, label: 'KlikDokter: Tips bicara tentang pubertas pada anak berkebutuhan khusus' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 24 Desember 2026.',
});
}

// ---------------------------------------------------------------------------
// Artikel 4: ortosis dan splint untuk anak cerebral palsy (4 Jan 2027)
// Keyword: "splint dan ortosis untuk anak cp" (tab Riset Keyword Batch 5)
// ---------------------------------------------------------------------------
{
const U = {
  kem1: 'https://keslan.kemkes.go.id/view_artikel/207/ankle-foot-orthosis-afo-untuk-anak-dengan-cerebral-palsy',
  kem2: 'https://keslan.kemkes.go.id/view_artikel/2571/mengenal-ankle-foot-orthosis-atau-afo',
  swe: 'https://pubmed.ncbi.nlm.nih.gov/25274143/',
  nor: 'https://pubmed.ncbi.nlm.nih.gov/37268928/',
  whi: 'https://pubmed.ncbi.nlm.nih.gov/36679366/',
  mic: 'https://pubmed.ncbi.nlm.nih.gov/38397324/',
  imm: 'https://pubmed.ncbi.nlm.nih.gov/35649128/',
  nth: 'https://www.nth.nhs.uk/resources/ankle-foot-orthosis-for-children/',
  chw: 'https://childrenswi.org/teaching-sheet/pt-ot/how-to-use-an-ankle-foot-orthosis-afo-splint',
  guy: 'https://www.guysandstthomas.nhs.uk/health-information/ankle-foot-orthosis',
  jude: 'https://together.stjude.org/en-us/medical-care/rehabilitation/orthotics.html',
};
addDiagram(`${IMG}/ortosis-cp-jenis.webp`, svg.grid('Mengenal nama ortosis', 'Nama biasanya diambil dari sendi yang ditopang', ['Singkatan', 'Bagian yang ditopang', 'Gambaran singkat'], [
  ['SMO', 'Kaki sampai tepat di atas mata kaki', 'Untuk telapak yang sangat lentur dan jatuh ke dalam'],
  ['AFO kaku', 'Bawah lutut sampai kaki', 'Pergelangan kaki hampir tidak bergerak'],
  ['AFO bersendi', 'Bawah lutut sampai kaki', 'Ada engsel di pergelangan kaki'],
  ['KAFO', 'Lutut, pergelangan kaki, dan kaki', 'Penopang lebih panjang melewati lutut'],
  ['WHO', 'Pergelangan tangan dan tangan', 'Menahan tangan pada posisi tertentu'],
]));
addDiagram(`${IMG}/ortosis-cp-proses.webp`, svg.flow('Dari pemeriksaan sampai kontrol', 'Alur umum, dapat berbeda di tiap rumah sakit', [
  { h: 'Pemeriksaan', d: 'Dokter menilai otot, sendi, dan cara bergerak.' },
  { h: 'Tujuan', d: 'Keluarga dan tim menyepakati target yang nyata.' },
  { h: 'Pengukuran', d: 'Kaki diukur atau dicetak oleh ortotis.' },
  { h: 'Pencocokan', d: 'Alat dicoba dengan kaus kaki dan sepatu.' },
  { h: 'Adaptasi', d: 'Waktu pakai ditambah sedikit demi sedikit.' },
  { h: 'Kontrol', d: 'Ukuran dan manfaat dinilai ulang berkala.' },
]));
addDiagram(`${IMG}/ortosis-cp-kulit.webp`, svg.cards('Cek kulit setiap kali alat dilepas', 'Batas waktu berbeda antar rumah sakit, ikuti arahan ortotis anak', [
  { h: 'Umumnya wajar', items: ['Kemerahan ringan di titik tekan', 'Memudar setelah alat dilepas', 'Anak tidak kesakitan'] },
  { h: 'Hentikan dan hubungi', items: ['Merah lebih dari 20 sampai 30 menit', 'Nyeri atau tergesek', 'Kaki bengkak'] },
  { h: 'Periksakan segera', items: ['Lecet atau lepuh', 'Kulit terbuka', 'Memar pada kulit'] },
]));
const sec = [['pengertian', 'Apa itu ortosis dan splint'], ['jenis', 'Jenis yang sering dipakai'], ['manfaat', 'Manfaat yang realistis'], ['tangan', 'Splint tangan dan pergelangan'], ['proses', 'Proses mendapatkan ortosis'], ['memakai', 'Cara memakai dan membiasakan'], ['perawatan', 'Merawat kulit, sepatu, dan alat'], ['menolak', 'Bila anak menolak memakainya'], ['faq', 'Pertanyaan yang sering diajukan']];
const faq = [
  { q: 'Apa perbedaan splint dan ortosis?', a: 'Keduanya alat luar yang menopang bagian tubuh, dan dalam percakapan sering dipakai bergantian. Ortosis adalah istilah umum untuk penopang seperti AFO, sedangkan splint sering dipakai untuk bidai pada tangan atau penopang yang dibuat untuk posisi tertentu. Children\'s Wisconsin bahkan menyebut AFO sebagai splint.' },
  { q: 'Apa itu AFO untuk anak cerebral palsy?', a: 'AFO atau ankle-foot orthosis adalah penopang dari bawah lutut sampai kaki. Kemenkes menjelaskan alat ini dibuat dari bahan seperti polipropilena, umumnya digunakan pada anak dengan cerebral palsy, dan diharapkan membantu mobilitasnya.' },
  { q: 'Apakah semua anak cerebral palsy perlu AFO?', a: 'Tidak. Dalam registri Swedia terhadap 2.200 anak, sekitar separuh memakai AFO. Data 8.928 anak di Eropa Utara menunjukkan pemakaiannya berbeda antarnegara, dari 35 sampai 57 persen. Keputusannya bergantung pada tujuan dan pemeriksaan setiap anak.' },
  { q: 'Apakah AFO membuat anak bisa berjalan?', a: 'AFO tidak menyembuhkan cerebral palsy dan tidak menjamin anak bisa berjalan. Pada anak dengan cerebral palsy ringan, penelitian tahun 2023 menemukan panjang langkah membaik pada 77 persen, tetapi skor kemampuan motorik kasar hanya meningkat pada 10 persen.' },
  { q: 'Berapa jam sehari AFO harus dipakai?', a: 'Ikuti jadwal dari ortotis atau dokter, karena tujuannya berbeda pada tiap anak. Sebagai contoh, satu rumah sakit NHS menyarankan mulai sekitar 30 menit lalu menambah 30 menit setiap hari sampai anak nyaman memakainya seharian.' },
  { q: 'Apakah kulit merah setelah memakai AFO berbahaya?', a: 'Kemerahan ringan di titik tekan dapat terjadi dan seharusnya memudar. Children\'s Wisconsin meminta keluarga menghentikan pemakaian bila bekas merah bertahan lebih dari 20 menit, sedangkan Guy\'s and St Thomas\' memakai batas 30 menit. Lecet atau lepuh selalu perlu diperiksakan.' },
  { q: 'Kapan AFO perlu diganti?', a: 'Ketika alat terasa sempit, menimbulkan bekas tekan, retak, talinya rusak, atau tujuan anak berubah. North Tees and Hartlepool NHS menyarankan keluarga meminta peninjauan bila sudah 6 bulan sejak alat diberikan atau bila kondisi anak berubah.' },
  { q: 'Bolehkah membeli AFO jadi secara daring?', a: 'Sebaiknya jangan tanpa pemeriksaan. Ukuran dan sudut yang salah dapat menekan kulit serta tidak mencapai tujuannya. Mintalah penilaian dokter rehabilitasi medik dan ortotis lebih dulu, lalu cocokkan alat bersama mereka.' },
];
const body = [
  p('<strong>Ortosis dan splint untuk anak cerebral palsy</strong> adalah penopang yang dipasang di luar tubuh untuk menahan sendi pada posisi yang lebih baik, memberi kestabilan, atau membantu menjaga rentang gerak. Yang paling sering dipakai adalah AFO, penopang pergelangan kaki dan kaki. Manfaatnya nyata pada sebagian anak, tetapi terbatas, sehingga alat ini perlu dipilih berdasarkan tujuan yang jelas dan dievaluasi secara berkala.'),
  p('Istilah medisnya banyak dan bisa membuat orang tua kewalahan. Artikel ini menjelaskan nama yang akan Anda dengar, apa kata penelitian tentang manfaatnya, langkah mendapatkan alat, cara memeriksa kulit, dan cara membantu anak yang menolak memakainya. Penjelasan tentang kondisi dasarnya tersedia di artikel ' + a('cerebral-palsy-adalah', 'cerebral palsy adalah') + '.'),
  toc(sec),
  '<h2 id="pengertian">Apa itu ortosis dan splint</h2>',
  p('Cerebral palsy memengaruhi tonus otot, gerak, dan postur. Otot yang terlalu tegang dapat menarik kaki sehingga anak berjinjit, sementara otot yang lemah membuat telapak kaki terseret. Ortosis membantu dengan menahan sendi dari luar. ' + ext(U.kem2, 'Kemenkes') + ' menggambarkan AFO sebagai penyangga seperti sepatu yang meliputi bagian bawah lutut, pergelangan kaki, dan kaki.'),
  p('Kata splint sering dipakai untuk bidai, terutama pada tangan atau untuk dipakai saat istirahat. Dalam praktik, batas kedua istilah tidak kaku. Yang lebih penting daripada namanya adalah jawaban atas tiga pertanyaan: sendi mana yang ditopang, untuk kegiatan apa, dan berapa lama dipakai.'),
  p('Orang yang membuat dan mencocokkan alat ini disebut ortotis, di Indonesia dikenal dengan profesi ortotik prostetik. Mereka bekerja bersama dokter spesialis kedokteran fisik dan rehabilitasi, fisioterapis, serta terapis okupasi. Alat yang baik adalah hasil kerja tim, bukan barang yang dipilih dari rak berdasarkan umur anak.'),

  p('Perlu dibedakan pula antara ortosis dan prostesis. Ortosis menopang bagian tubuh yang ada, sedangkan prostesis menggantikan bagian tubuh yang tidak ada. Keduanya sering dikerjakan di bengkel yang sama, sehingga istilahnya mudah tertukar saat mendaftar. Sebutkan "ortosis" atau "AFO" beserta surat dokter agar petugas mengarahkan Anda ke layanan yang tepat.'),
  '<h2 id="jenis">Jenis yang sering dipakai</h2>',
  p('Nama ortosis biasanya singkatan bahasa Inggris dari sendi yang ditopangnya. Dengan memahami polanya, surat rujukan dokter menjadi lebih mudah dibaca.'),
  diag(`${IMG}/ortosis-cp-jenis.webp`, 'Tabel lima jenis ortosis: SMO, AFO kaku, AFO bersendi, KAFO, dan WHO, dengan bagian tubuh yang ditopang serta gambaran singkatnya', 'Lima singkatan ortosis yang sering muncul dalam surat rujukan dan catatan terapi.'),
  ul([
    '<strong>AFO kaku (solid).</strong> Hampir tidak mengizinkan gerakan pergelangan kaki. ' + ext(U.kem1, 'RS Ortopedi Prof. Dr. R. Soeharso') + ' dalam laman Kemenkes menjelaskan jenis ini dipertimbangkan bila dibutuhkan dukungan luar, kestabilan, dan pembatasan gerak.',
    '<strong>AFO bersendi (hinged).</strong> Memiliki engsel sehingga kaki bisa menekuk ke atas. Sumber yang sama menyebutnya dapat dipertimbangkan bila anak perlu lebih banyak gerak, misalnya saat menaiki tangga atau bangkit dari duduk.',
    '<strong>SMO.</strong> Lebih pendek, berakhir tepat di atas mata kaki. ' + ext(U.jude, 'St. Jude') + ' menyebut jenis ini sering digunakan pada anak dengan telapak kaki sangat lentur yang jatuh ke arah dalam.',
    '<strong>KAFO.</strong> Memanjang melewati lutut untuk anak yang juga membutuhkan topangan di sana.',
    '<strong>Ortosis pergelangan tangan dan tangan.</strong> Menahan pergelangan serta jari pada posisi yang direncanakan terapis.',
  ]),
  fig(`${IMG}/ortosis-cp-afo-bersendi.webp`, 1200, 792, 'Kaki orang dewasa bercelana jin memakai AFO plastik putih dan transparan dengan engsel di pergelangan kaki serta tali perekat hitam di betis dan pergelangan', 'AFO dengan engsel di pergelangan kaki. Contoh ini dipakai orang dewasa, sedangkan ukuran anak dibuat mengikuti kakinya sendiri.', CM('https://commons.wikimedia.org/wiki/File:AFO_brace_for_foot_drop.JPG', 'Pagemaker787', 'CC BY-SA 4.0')),
  p('Tidak ada jenis yang terbaik untuk semua anak. Laman Kemenkes itu menulis bahwa jenis AFO tidak selalu membuat perbedaan yang berarti pada hasil akhir. Jadi, jangan khawatir bila alat anak Anda berbeda dari milik teman terapinya, terlebih karena tipe cerebral palsy pun beragam, termasuk ' + a('cerebral-palsy-ataksik', 'tipe ataksik') + ' dan ' + a('cerebral-palsy-athetoid-adalah', 'tipe athetoid') + '.'),

  p('Selain jenis untuk siang hari, dokter dapat membahas pemakaian malam. Tujuannya biasanya menjaga panjang otot, bukan membantu berjalan. Tanyakan apakah manfaat yang diharapkan sepadan dengan kemungkinan tidur anak terganggu. Anak yang sering terbangun karena tidak nyaman membutuhkan penyesuaian rancangan atau jadwal, bukan paksaan untuk bertahan.'),
  p('Tanyakan pula apakah alat dibuat khusus dari cetakan kaki anak atau berupa ukuran jadi yang disesuaikan. Keduanya memiliki tempat masing-masing. Alat khusus lebih mengikuti bentuk kaki, sedangkan ukuran jadi dapat lebih cepat tersedia. Minta tim menjelaskan alasan pilihannya, perkiraan masa pakai, dan apa yang dilakukan bila kaki anak cepat bertambah besar.'),
  '<h2 id="manfaat">Manfaat yang realistis</h2>',
  p('Secara umum AFO diberikan untuk dua tujuan: memperbaiki fungsi, atau mempertahankan dan menambah rentang gerak pergelangan kaki. ' + ext(U.swe, 'Registri nasional Swedia') + ' memberi gambaran pemakaiannya. Dari 2.200 anak dengan cerebral palsy, 51 persen memakai AFO, dan pemakaian tertinggi terlihat pada anak usia 5 tahun yaitu 67 persen. Fisioterapis melaporkan tujuan fungsi tercapai pada 73 persen anak yang memakainya.'),
  table('Apa kata penelitian tentang ortosis pada cerebral palsy', ['Penelitian', 'Yang ditemukan', 'Yang perlu diingat'], [
    ['Wingstrand dkk., 2014 (2.200 anak, Swedia)', 'Rentang gerak pergelangan kaki terjaga atau membaik pada 70 persen pemakai', 'Penilaian dari registri, tanpa kelompok pembanding acak'],
    ['White dkk., 2023 (124 pemeriksaan, CP ringan)', 'Panjang langkah membaik pada 77 persen, kecepatan pada 45 persen', 'Skor motorik kasar naik hanya pada 10 persen'],
    ['Miccinilli dkk., 2024 (11 uji acak, 442 peserta)', 'Hasil beragam untuk berjalan, keseimbangan, dan otot', 'Risiko bias tinggi pada 10 dari 11 penelitian'],
    ['Imms dkk., 2023 (74 anak, ortosis tangan)', 'Gerak pasif pergelangan bertambah pada bulan ke-6 dan ke-12', 'Penelitian berhenti lebih awal karena peserta kurang'],
  ]),
  p('Tabel itu menunjukkan pola yang konsisten. Alat dapat mengubah cara kaki menapak, tetapi perubahan itu tidak otomatis membuat anak lebih mahir berlari, melompat, atau naik tangga. ' + ext(U.whi, 'Penelitian White dan rekan') + ' bahkan mencatat sebagian kecil anak berjalan lebih lambat saat memakai AFO. ' + ext(U.mic, 'Tinjauan sistematis tahun 2024') + ' menyimpulkan masih dibutuhkan penelitian bermutu lebih baik untuk memastikan manfaatnya.'),
  p('Ketidakpastian ini tampak pula dalam praktik. Pada ' + ext(U.nor, 'data 8.928 anak di enam negara Eropa Utara') + ', pemakaian AFO berkisar dari 35 persen di Denmark sampai 57 persen di Skotlandia. Penelitinya menafsirkan perbedaan itu sebagai tanda belum adanya kesepakatan tentang siapa yang paling diuntungkan.'),
  p('Karena itu, tetapkan tujuan yang bisa diamati di rumah. "Supaya kakinya bagus" sulit dinilai. "Bisa berdiri di wastafel selama menggosok gigi" atau "tidak tersandung saat berjalan dari kamar ke ruang makan" jauh lebih jelas. Setelah beberapa minggu, bandingkan video anak dengan dan tanpa alat bersama fisioterapis.'),

  p('Tujuan juga berbeda menurut kemampuan gerak anak. Bagi anak yang sudah berjalan sendiri, targetnya mungkin langkah yang lebih panjang dan lebih jarang tersandung. Laman Kemenkes menyebut kelompok ini tampak mendapat manfaat lebih besar daripada anak yang memakai alat bantu gerak lain. Bagi anak yang memakai kursi roda, targetnya bisa berupa posisi kaki yang nyaman, lebih mudah memakai sepatu, atau dapat berdiri dengan penopang. Target yang kecil tetap berarti bila membuat hari anak lebih mudah.'),
  p('Mintalah penjelasan mengenai apa yang akan terjadi bila alat tidak dipakai. Pertanyaan ini membantu membedakan alat yang benar-benar dibutuhkan dari alat yang sekadar kebiasaan. Tim yang baik akan menjawab dengan terbuka, termasuk mengakui bagian yang buktinya belum pasti.'),
  p('Rekam video singkat dari depan dan samping, di lantai yang sama, dengan sepatu yang sama. Lakukan sebelum alat dipakai, sesudah satu bulan, dan menjelang kontrol. Rekaman seperti ini lebih jujur daripada ingatan, dan membantu tim melihat perubahan kecil yang tidak terasa dari hari ke hari.'),
  '<h2 id="tangan">Splint tangan dan pergelangan</h2>',
  p('Pada sebagian anak, otot tangan yang tegang membuat pergelangan menekuk dan jari mengepal. Splint dapat dipakai untuk menahan posisi saat istirahat, atau membantu tangan lebih siap digunakan saat beraktivitas. Kedua tujuan itu membutuhkan rancangan dan waktu pakai yang berbeda.'),
  p('Buktinya masih terbatas. ' + ext(U.imm, 'Uji acak oleh Christine Imms dan rekan') + ' meminta anak usia 5 sampai 15 tahun memakai ortosis pergelangan tangan kaku setidaknya 6 jam setiap malam. Dibanding perawatan biasa, gerak pasif pergelangan bertambah sekitar 13 derajat pada bulan ke-6 dan 21 derajat pada bulan ke-12. Namun setelah 18 bulan jumlah peserta terlalu sedikit untuk menarik kesimpulan, dan keluhan ringan sering terjadi.'),
  p('Gerak pasif juga tidak sama dengan kemampuan memakai tangan. Anak tetap perlu latihan yang bermakna, seperti memegang gelas, membuka kancing, atau bermain balok. Latihan tersebut dibahas di artikel ' + a('terapi-okupasi-untuk-anak-cerebral-palsy', 'terapi okupasi untuk anak cerebral palsy') + ' dan ' + a('self-dressing-anak-cerebral-palsy-tips', 'melatih anak cerebral palsy berpakaian') + '.'),

  p('Sebelum menyetujui splint tangan, tanyakan kapan alat dipakai dan apa yang akan diukur. Bila alat dipakai saat bermain, pastikan jari tetap bisa meraba dan menggenggam. Bila dipakai saat tidur, periksa kulit di antara jari dan pangkal ibu jari setiap pagi. Hentikan sementara dan hubungi terapis ketika jari tampak pucat, bengkak, atau anak terus mencoba melepasnya.'),
  '<h2 id="proses">Proses mendapatkan ortosis</h2>',
  p('Langkah pertama adalah pemeriksaan oleh dokter spesialis kedokteran fisik dan rehabilitasi atau dokter ortopedi anak. Mereka menilai tonus, kekuatan, rentang sendi, bentuk tulang, dan cara anak duduk, berdiri, atau berjalan. Setelah itu barulah ortotis mengukur atau mencetak kaki.'),
  diag(`${IMG}/ortosis-cp-proses.webp`, 'Diagram enam langkah mendapatkan ortosis: pemeriksaan, penetapan tujuan, pengukuran, pencocokan, adaptasi, dan kontrol', 'Gambaran umum proses mendapatkan ortosis, mulai dari pemeriksaan sampai penilaian ulang.'),
  fig(`${IMG}/ortosis-cp-cetak-gips.webp`, 900, 1200, 'Tungkai bawah sampai kaki dibalut gips putih basah dengan selang panjang terpasang di bagian depan, beralas plastik biru', 'Pencetakan kaki dengan gips untuk membuat ortosis. Cetakan dipotong mengikuti jalur selang agar mudah dilepas.', CM('https://commons.wikimedia.org/wiki/File:Avst%C3%B8pning_av_bein_til_ortoser.jpg', 'Cashewnøtt', 'CC BY-SA 4.0')),
  p('Pencetakan dengan gips terasa basah dan asing bagi anak. Tunjukkan foto prosesnya sehari sebelumnya, bawa mainan kesukaan, dan beri tahu bahwa gips akan dilepas pada hari yang sama. Jika anak mudah kewalahan oleh sentuhan, tanyakan apakah ada jeda atau cara pengukuran lain.'),
  p('Saat alat jadi, jangan pulang sebelum mencobanya bersama kaus kaki dan sepatu. Minta ortotis memperagakan cara memasang, lalu praktikkan sendiri di depan mereka. Tanyakan jadwal pemakaian, nomor yang dapat dihubungi, biaya perbaikan, dan ketentuan jaminan kesehatan yang berlaku. Aturan penjaminan dapat berubah, jadi pastikan ke rumah sakit dan BPJS Kesehatan sebelum alat dipesan.'),

  p('Bawa juga catatan kecil tentang keseharian anak. Tulis jenis lantai di rumah, apakah keluarga biasa duduk lesehan, jarak ke sekolah, dan sepatu yang diwajibkan sekolah. Informasi seperti ini jarang tertulis di rekam medis, padahal sangat menentukan apakah alat akan benar-benar dipakai. Bila anak sudah pernah memakai ortosis, bawa alat lamanya. Bekas aus dan titik tekan pada plastiknya memberi petunjuk berharga bagi ortotis.'),
  '<h2 id="memakai">Cara memakai dan membiasakan</h2>',
  p('Kulit dan otot membutuhkan waktu untuk menyesuaikan diri. ' + ext(U.nth, 'North Tees and Hartlepool NHS') + ' menyarankan pemakaian awal sekitar 30 menit, ditambah 30 menit setiap hari sampai anak mampu memakainya sepanjang hari. Ortotis anak Anda dapat memberi jadwal berbeda, dan jadwal itulah yang harus diikuti.'),
  ul([
    '<strong>Siapkan kaki.</strong> Pastikan kulit bersih dan kering, lalu pakaikan kaus kaki yang lebih panjang dari alat dan tidak berkerut.',
    '<strong>Tekuk lutut.</strong> ' + ext(U.chw, 'Children\'s Wisconsin') + ' menyarankan lutut ditekuk dan kaki bagian depan diangkat supaya tumit masuk sepenuhnya.',
    '<strong>Pastikan tumit menempel.</strong> Tumit yang terangkat adalah penyebab umum bekas tekan. Ulangi dari awal bila posisinya belum tepat.',
    '<strong>Kencangkan tali di sekitar pergelangan kaki lebih dulu.</strong> Setelah itu baru tali lainnya. Tali harus menahan, bukan menjepit.',
    '<strong>Pakai sepatu.</strong> St. Jude mengingatkan alat tanpa sepatu dapat membuat anak terpeleset dan merusak alat.',
  ]),
  p('Hubungkan pemakaian dengan kegiatan yang disukai, misalnya bermain di halaman atau berjalan ke warung, bukan hanya dengan latihan. Anak lebih mudah menerima alat yang terasa membantunya melakukan sesuatu. Ide latihan ringan di rumah tersedia di artikel ' + a('latihan-fisioterapi-anak-di-rumah', 'latihan fisioterapi anak di rumah') + '.'),

  p('Buat catatan selama dua minggu pertama: lama pemakaian, kondisi kulit, kegiatan yang dilakukan, dan suasana hati anak. Catatan singkat itu mempercepat penyesuaian saat kontrol. Jika suatu hari anak sakit atau kulitnya merah, tidak apa-apa mundur ke durasi sebelumnya. Kemajuan pelan yang bertahan lebih baik daripada mengejar target jam lalu berakhir dengan luka.'),
  '<h2 id="perawatan">Merawat kulit, sepatu, dan alat</h2>',
  p('Pemeriksaan kulit adalah kebiasaan terpenting. Sebagian anak dengan cerebral palsy kesulitan menyampaikan rasa sakit, sehingga orang tualah yang harus melihatnya. Periksa tumit, mata kaki, sisi luar kaki, dan betis setiap kali alat dilepas.'),
  diag(`${IMG}/ortosis-cp-kulit.webp`, 'Diagram tiga kelompok hasil pemeriksaan kulit: umumnya wajar, hentikan dan hubungi ortotis, serta periksakan segera', 'Panduan ringkas memeriksa kulit, disusun dari Children\'s Wisconsin, Guy\'s and St Thomas\', dan St. Jude.'),
  p('Batas waktu kemerahan sedikit berbeda antarsumber. Children\'s Wisconsin memakai 20 menit, sedangkan ' + ext(U.guy, 'Guy\'s and St Thomas\'') + ' memakai 30 menit dan mengingatkan bahwa kemerahan lebih sulit terlihat pada kulit yang gelap. Raba juga bagian yang terasa hangat atau membuat anak menarik kakinya.'),
  p('Untuk sepatu, pilih yang lebar, dalam, bertali atau berperekat, dan lepaskan sol bagian dalam agar ada ruang. Bila hanya satu kaki yang memakai alat, ukuran kiri dan kanan mungkin berbeda. Bawa alat setiap kali membeli sepatu.'),
  p('Bersihkan plastik setiap hari dengan kain lembap, kemudian keringkan. Jauhkan dari air panas, jemuran terik, dan mobil yang panas karena bentuknya dapat berubah. Periksa retakan, paku keling yang longgar, serta perekat yang aus. Jangan memotong, memanaskan, atau mengamplasnya sendiri.'),

  p('Iklim panas dan lembap di Indonesia membuat kaki mudah berkeringat di dalam plastik. Sediakan beberapa pasang kaus kaki katun dan ganti begitu terasa basah, termasuk di sekolah. Keringkan sela jari sebelum alat dipasang kembali. Saat musim hujan, bawa kantong plastik untuk melindungi alat dan sepatu, sebab kaki yang lembap seharian lebih mudah lecet.'),
  p('Simpan alat di tempat yang mudah dijangkau, misalnya dekat rak sepatu, bersama kaus kaki bersih. Tulis nama anak di bagian dalam alat bila ia bersekolah atau mengikuti terapi kelompok. Setiap awal bulan, luangkan sepuluh menit untuk memeriksa ukuran: apakah jari melewati ujung plastik, apakah tali masih merekat, dan apakah ada tepi yang mulai tajam. Masalah kecil yang ditemukan lebih awal biasanya lebih mudah diperbaiki.'),
  '<h2 id="menolak">Bila anak menolak memakainya</h2>',
  p('Penolakan adalah informasi, bukan kenakalan. Periksa dulu apakah ada rasa sakit, ukuran yang sempit, atau kaus kaki yang berkerut. Bila secara fisik baik, cari alasan lain: panas, malu di depan teman, atau alat membuatnya sulit duduk di lantai seperti kebiasaan di rumah dan sekolah Indonesia.'),
  ul([
    'Beri pilihan yang bisa ia putuskan, misalnya motif plastik, warna tali, atau kaus kaki.',
    'Sepakati waktu tanpa alat, terutama untuk bermain di lantai, dengan persetujuan fisioterapis.',
    'Siapkan jawaban pendek untuk teman yang bertanya, seperti "Ini membantu kakiku berdiri lebih kuat".',
    'Beri tahu guru cara memasang alat, tanda sakit, dan kapan alat boleh dilepas.',
  ]),
  p('Bila setelah masa penyesuaian yang wajar alat tidak membantu tujuan yang disepakati, sampaikan secara jujur kepada tim. Mengubah rancangan atau menghentikan pemakaian dapat menjadi keputusan yang tepat. Ortosis hanya satu bagian dari dukungan, di samping latihan, alat bantu jalan, pengelolaan kekakuan otot, dan pemantauan tulang belakang seperti dibahas di artikel ' + a('skoliosis-pada-anak-cerebral-palsy', 'skoliosis pada anak cerebral palsy') + '.'),
  p('Pilihan latihan lain, termasuk latihan di air, dapat dibaca di artikel ' + a('hidroterapi-anak-cerebral-palsy', 'hidroterapi untuk anak cerebral palsy') + '. Pada akhirnya, ukuran keberhasilan bukan berapa jam alat dipakai, melainkan apakah anak lebih nyaman, lebih aman, dan lebih mudah ikut serta dalam kegiatan yang berarti baginya.'),
  p('Dengarkan juga anak yang lebih besar ketika ia menimbang penampilan. Remaja mungkin memilih memakai alat untuk berjalan jauh, tetapi melepasnya saat berfoto bersama teman. Beri ruang untuk keputusan seperti itu selama aman. Mengajaknya berbicara langsung dengan ortotis, tanpa diwakili orang tua, membuatnya merasa alat itu miliknya dan bukan hukuman.'),
  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(faq),
];
articles.push({
  slug: 'ortosis-dan-splint-untuk-anak-cerebral-palsy',
  titleTag: 'Ortosis dan Splint untuk Anak Cerebral Palsy | YUKA',
  metaDesc: 'Ortosis dan splint untuk anak cerebral palsy: jenis AFO, manfaat menurut penelitian, proses pembuatan, cara memakai, dan cara memeriksa kulit anak.',
  keywords: 'splint dan ortosis untuk anak cp, AFO anak cerebral palsy, ortosis cerebral palsy, sepatu AFO anak, splint tangan cerebral palsy',
  ogTitle: 'Ortosis dan Splint untuk Anak Cerebral Palsy: Jenis, Manfaat, dan Cara Merawat',
  ogDesc: 'Panduan orang tua memahami AFO dan splint: apa yang bisa diharapkan, proses mendapatkannya, dan cara menjaga kulit anak.',
  h1: 'Ortosis dan Splint untuk Anak Cerebral Palsy: Jenis, Manfaat, dan Cara Merawat',
  crumb: 'Ortosis dan Splint Anak CP', category: 'Terapi',
  datePublished: '2027-01-04T08:00:00+07:00', dateDisplay: '4 Januari 2027', readTime: '16 menit baca', authorName: 'Tim YUKA',
  image: { file: `${IMG}/ortosis-dan-splint-untuk-anak-cerebral-palsy-hero.webp`, w: 1137, h: 910,
    alt: 'Dua foto berdampingan memperlihatkan tungkai bawah dengan ortosis bermotif warna-warni di dalam sepatu hitam berperekat, tampak samping dan depan',
    caption: 'Ortosis pergelangan kaki dan kaki bermotif yang dipakai bersama kaus kaki dan sepatu berperekat, dilihat dari samping dan depan.',
    credit: CM('https://commons.wikimedia.org/wiki/File:Cerebralparese_Orthese_orthotics.jpg', 'Orthokin', 'CC BY-SA 4.0') },
  bodyHtml: body.join('\n'), faq,
  related: [
    { href: '/artikel/cerebral-palsy-adalah', title: 'Cerebral Palsy Adalah', desc: 'Pengertian, jenis, dan penanganan.' },
    { href: '/artikel/latihan-fisioterapi-anak-di-rumah', title: 'Latihan Fisioterapi di Rumah', desc: 'Latihan ringan bersama orang tua.' },
    { href: '/artikel/terapi-okupasi-untuk-anak-cerebral-palsy', title: 'Terapi Okupasi untuk Anak CP', desc: 'Melatih kemandirian sehari-hari.' },
  ],
  tags: ['CerebralPalsy', 'AFO', 'AlatBantu'],
  sources: [
    { url: U.kem1, label: 'Kemenkes, RS Ortopedi Prof. Dr. R. Soeharso: AFO untuk anak dengan cerebral palsy' },
    { url: U.kem2, label: 'Kemenkes: Mengenal Ankle Foot Orthosis atau AFO' },
    { url: U.swe, label: 'Wingstrand dkk. (2014), BMC Musculoskeletal Disorders: AFO pada 2.200 anak cerebral palsy' },
    { url: U.nor, label: 'Stockman dkk. (2023), BMC Musculoskeletal Disorders: AFO pada 8.928 anak di Eropa Utara' },
    { url: U.whi, label: 'White dkk. (2023), Sensors: AFO, panjang langkah, kecepatan, dan fungsi motorik' },
    { url: U.mic, label: 'Miccinilli dkk. (2024), Children: tinjauan sistematis ortosis tungkai bawah' },
    { url: U.imm, label: 'Imms dkk. (2023), Disability and Rehabilitation: uji acak ortosis pergelangan tangan' },
    { url: U.nth, label: 'North Tees and Hartlepool NHS: Ankle Foot Orthosis for Children' },
    { url: U.chw, label: 'Children\'s Wisconsin: How To Use an Ankle-Foot Orthosis (AFO) Splint' },
    { url: U.guy, label: 'Guy\'s and St Thomas\' NHS: Ankle foot orthosis' },
    { url: U.jude, label: 'Together by St. Jude: Orthotics' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 24 Desember 2026.',
});
}

// ---------------------------------------------------------------------------
// Artikel 5: theory of mind pada anak autis (5 Jan 2027)
// Keyword: "theory of mind pada anak autis" (tab Riset Keyword Batch 5)
// ---------------------------------------------------------------------------
{
const U = {
  sea: 'https://www.seattlechildrens.org/clinics/autism-center/the-autism-blog/autism-theory-mind/',
  tra: 'https://www.thetransmitter.org/spectrum/theory-of-mind-in-autism-a-research-field-reborn/',
  bc: 'https://pubmed.ncbi.nlm.nih.gov/2934210/',
  wel: 'https://pubmed.ncbi.nlm.nih.gov/11405571/',
  liu: 'https://pubmed.ncbi.nlm.nih.gov/15056204/',
  sp: 'https://www.simplypsychology.org/theory-of-mind.html',
  bak: 'https://pubmed.ncbi.nlm.nih.gov/23304550/',
  ger: 'https://pubmed.ncbi.nlm.nih.gov/31938672/',
  cro: 'https://pubmed.ncbi.nlm.nih.gov/32431157/',
  coc: 'https://pubmed.ncbi.nlm.nih.gov/24652601/',
  nas: 'https://www.autism.org.uk/learn/knowledge-hub/professional-practice/double-empathy',
};
addDiagram(`${IMG}/theory-of-mind-sally-anne.webp`, svg.flow('Cerita Sally dan Anne', 'Diringkas dari Seattle Children\'s dan The Transmitter', [
  { h: 'Sally menyimpan', d: 'Sally menaruh kelereng di keranjang.' },
  { h: 'Sally pergi', d: 'Ia keluar dan tidak melihat apa yang terjadi.' },
  { h: 'Anne memindahkan', d: 'Kelereng dipindah ke dalam kotak.' },
  { h: 'Sally kembali', d: 'Ia ingin mengambil kelerengnya.' },
  { h: 'Pertanyaan', d: 'Di mana Sally akan mencari?' },
  { h: 'Jawaban', d: 'Di keranjang, sebab ia tidak tahu isinya pindah.' },
]));
addDiagram(`${IMG}/theory-of-mind-tahap.webp`, svg.grid('Lima pemahaman yang bertahap', 'Urutan umum pada anak di negara Barat, dapat berbeda antarbudaya', ['Pemahaman', 'Contoh kalimat', 'Contoh di rumah'], [
  ['Keinginan berbeda', 'Aku suka pisang, kamu suka jeruk', 'Memilih camilan masing-masing'],
  ['Keyakinan berbeda', 'Kakak mengira hujan, Adik tidak', 'Menebak cuaca bersama'],
  ['Melihat berarti tahu', 'Ayah tidak lihat, jadi tidak tahu', 'Menebak isi kotak tertutup'],
  ['Keyakinan keliru', 'Ibu mengira kue masih ada', 'Cerita benda yang dipindah'],
  ['Perasaan tersembunyi', 'Ia tersenyum padahal kecewa', 'Membahas tokoh dalam buku'],
]));
addDiagram(`${IMG}/theory-of-mind-dua-arah.webp`, svg.cards('Memahami adalah urusan dua arah', 'Terinspirasi gagasan double empathy dari Damian Milton', [
  { h: 'Anak belajar', items: ['Orang lain bisa punya informasi berbeda', 'Boleh bertanya bila bingung', 'Ada banyak cara menunjukkan peduli'] },
  { h: 'Orang dewasa belajar', items: ['Menatap mata bukan ukuran perhatian', 'Diam bukan berarti tidak peduli', 'Kalimat jelas lebih baik daripada sindiran'] },
  { h: 'Teman belajar', items: ['Berbicara dengan maksud yang jelas', 'Memberi waktu menjawab', 'Bertanya soal minatnya'] },
]));
addDiagram(`${IMG}/theory-of-mind-kegiatan.webp`, svg.flow('Lima kegiatan sepuluh menit', 'Pilih satu, lakukan santai, berhenti saat anak lelah', [
  { h: 'Kotak rahasia', d: 'Siapa yang sudah melihat isinya, siapa yang belum?' },
  { h: 'Jeda saat membaca', d: 'Apa yang diketahui tokoh ini?' },
  { h: 'Boneka jari', d: 'Mainkan dua tokoh dengan keinginan berbeda.' },
  { h: 'Balon pikiran', d: 'Gambar isi pikiran di atas kepala tokoh.' },
  { h: 'Cerita hari ini', d: 'Sebut apa yang kamu pikirkan dan rasakan.' },
]));
const sec = [['pengertian', 'Apa itu theory of mind'], ['tes', 'Tes Sally dan Anne'], ['perkembangan', 'Bagaimana kemampuan ini berkembang'], ['autisme', 'Theory of mind pada anak autis'], ['kritik', 'Mengapa teori ini banyak dikritik'], ['sehari-hari', 'Seperti apa di kehidupan sehari-hari'], ['kegiatan', 'Kegiatan untuk melatih di rumah'], ['sekolah', 'Dukungan di sekolah dan terapi'], ['faq', 'Pertanyaan yang sering diajukan']];
const faq = [
  { q: 'Apa arti theory of mind secara sederhana?', a: 'Theory of mind adalah pemahaman bahwa orang lain punya pikiran, perasaan, pengetahuan, dan sudut pandang yang bisa berbeda dari milik kita. Dengan pemahaman itu, kita dapat menebak mengapa seseorang bertindak dan apa yang mungkin ia lakukan berikutnya.' },
  { q: 'Pada usia berapa anak memiliki theory of mind?', a: 'Kemampuan ini tumbuh bertahap. Seattle Children\'s menjelaskan pemahaman tentang keyakinan keliru muncul dan menjadi konsisten pada usia 4 sampai 6 tahun pada anak dengan perkembangan umum. Sebelum itu jawaban anak masih berubah-ubah.' },
  { q: 'Apakah anak autis tidak punya theory of mind?', a: 'Pernyataan itu terlalu menyederhanakan. Sebagian anak autis kesulitan pada tes tertentu, tetapi banyak juga yang lulus. Tinjauan Gernsbacher dan Yergeau pada 2019 menyimpulkan klaim bahwa orang autis tidak memiliki theory of mind meragukan secara bukti dan merugikan secara sosial.' },
  { q: 'Apakah kesulitan theory of mind berarti anak tidak punya empati?', a: 'Tidak. Menebak isi pikiran orang berbeda dari peduli terhadap orang itu. Peneliti Francesca Happé menyampaikan banyak orang autis justru merasa memiliki empati emosional yang terlalu kuat. Cara mereka menunjukkannya mungkin tidak langsung dikenali orang lain.' },
  { q: 'Apakah tes Sally-Anne bisa dipakai untuk mendiagnosis autisme?', a: 'Tidak. Tes itu dibuat untuk penelitian. Kemampuan bahasa ikut memengaruhi hasilnya, dan orang autis dapat lulus. Diagnosis memerlukan pemeriksaan menyeluruh oleh tenaga profesional, termasuk riwayat perkembangan dan pengamatan langsung.' },
  { q: 'Bisakah theory of mind dilatih?', a: 'Keterampilan tertentu dapat dipelajari, tetapi buktinya belum kuat bahwa hasil latihan meluas ke kehidupan sehari-hari. Tinjauan Cochrane tahun 2014 terhadap 22 uji acak menemukan hasil yang beragam dan mutu bukti yang rendah.' },
  { q: 'Apa kegiatan paling mudah untuk memulai?', a: 'Membaca buku bergambar sambil berhenti sejenak. Tanyakan apa yang sudah dilihat tokoh, apa yang belum ia ketahui, dan bagaimana perasaannya. Beri contoh jawaban lebih dulu bila anak bingung, lalu terima jawaban lewat gambar atau tunjuk.' },
  { q: 'Apa itu double empathy problem?', a: 'Gagasan dari peneliti autis Damian Milton bahwa kesalahpahaman terjadi dari dua arah. Orang autis dapat kesulitan memahami orang nonautis, dan sebaliknya. Karena itu tanggung jawab untuk saling memahami tidak dibebankan hanya kepada anak autis.' },
];
const body = [
  p('<strong>Theory of mind pada anak autis</strong> membahas bagaimana anak memahami bahwa orang lain memiliki pikiran, perasaan, dan pengetahuan yang berbeda dari dirinya. Sebagian anak autis mengalami kesulitan pada tes yang mengukur kemampuan ini. Namun anggapan bahwa anak autis "tidak punya theory of mind" sudah banyak dikritik, dan tidak sama dengan tidak punya empati.'),
  p('Konsep ini sering muncul dalam laporan psikolog, buku terapi, dan pelatihan guru. Bila dipahami dengan tepat, ia membantu kita menjelaskan kesalahpahaman sehari-hari tanpa menyalahkan anak. Bila dipahami keliru, ia berubah menjadi cap yang menyakitkan. Mari melihat asal-usulnya, temuan terbaru, dan apa yang bisa dilakukan di rumah serta sekolah.'),
  toc(sec),
  '<h2 id="pengertian">Apa itu theory of mind</h2>',
  p(ext(U.sea, 'Seattle Children\'s') + ' mendefinisikan theory of mind sebagai pemahaman bahwa orang lain memiliki pikiran, perasaan, dan sudut pandang yang berbeda dari kita. Dengan kemampuan ini, kita bisa memperkirakan perilaku seseorang berdasarkan apa yang mungkin ia pikirkan. Istilah Indonesianya kadang ditulis "teori pikiran", walaupun yang dimaksud adalah kemampuan sehari-hari, bukan pelajaran di kelas.'),
  p('Kita memakainya terus-menerus tanpa sadar. Saat melihat teman mencari-cari di bawah meja, kita menduga ia kehilangan sesuatu. Saat ibu pulang dan belum melihat gelas yang pecah, kita tahu ia belum mengetahuinya. Saat seseorang berkata "Wah, rajin sekali" kepada anak yang tidak merapikan mainan, kita menangkap sindirannya.'),
  p('Kemampuan ini berbeda dari kemampuan mengenali wajah sedih, dan berbeda pula dari kepedulian. Seorang anak dapat sangat peduli pada adiknya, tetapi tidak menyadari bahwa adiknya menangis karena mengira mainannya hilang. Memisahkan ketiganya penting supaya bantuan yang diberikan tepat. Pembahasan mengenai kepedulian tersedia di artikel ' + a('empati-pada-anak-berkebutuhan-khusus', 'empati pada anak berkebutuhan khusus') + '.'),

  p('Ada pula perbedaan antara mengetahui dan menerapkan. Seorang anak mungkin mampu menjelaskan bahwa orang lain bisa salah mengira, tetapi lupa memakainya ketika sedang marah, lapar, atau berada di ruangan yang bising. Orang dewasa pun mengalaminya. Saat tenang kita mudah memahami sudut pandang pasangan, saat lelah kita cepat menuduh. Jadi, kemampuan yang tidak muncul pada suatu waktu belum tentu tidak ada.'),
  '<h2 id="tes">Tes Sally dan Anne</h2>',
  p('Theory of mind dikaitkan dengan autisme sejak ' + ext(U.bc, 'penelitian Simon Baron-Cohen, Alan Leslie, dan Uta Frith') + ' terbit pada 1985 dengan judul pertanyaan, "Apakah anak autis memiliki theory of mind?". Mereka memakai cerita dua boneka yang kini terkenal sebagai tes Sally-Anne.'),
  diag(`${IMG}/theory-of-mind-sally-anne.webp`, 'Diagram enam langkah cerita Sally dan Anne: Sally menyimpan kelereng di keranjang, pergi, Anne memindahkannya ke kotak, Sally kembali, pertanyaan di mana Sally mencari, dan jawaban di keranjang', 'Jalan cerita tes Sally-Anne. Anak perlu membedakan yang ia ketahui dari yang diketahui Sally.'),
  p('Kunci tes ini adalah <em>keyakinan keliru</em>. Anak yang menonton tahu kelereng berada di kotak. Untuk menjawab benar, ia harus menyisihkan pengetahuannya sendiri dan melihat dari posisi Sally, yang masih mengira kelereng ada di keranjang. Menurut ' + ext(U.tra, 'The Transmitter') + ', sebagian besar anak nonautis dan anak dengan Down syndrome menjawab benar pada usia 4 tahun, sementara sebagian besar anak autis dalam penelitian itu tidak, termasuk yang lebih tua.'),
  p('Hasil itu sangat berpengaruh karena seolah memberi satu penjelasan bagi banyak ciri autisme. Akan tetapi, kelompok yang diteliti kecil, dan sebagian anak autis tetap berhasil menjawab. Detail ini sering hilang ketika hasilnya diceritakan ulang dalam seminar atau media sosial.'),

  p('Bila ingin mencoba cerita ini di rumah, lakukan sebagai permainan. Pakai dua boneka, satu kelereng, keranjang, dan kotak. Ceritakan perlahan dengan kalimat pendek, kemudian minta anak menunjuk tempat yang akan dicari Sally. Apa pun jawabannya, jangan menarik kesimpulan tentang diagnosis. Anda hanya mendapat bahan percakapan mengenai siapa yang melihat apa.'),
  '<h2 id="perkembangan">Bagaimana kemampuan ini berkembang</h2>',
  p('Kemampuan memahami pikiran tidak menyala tiba-tiba. ' + ext(U.wel, 'Meta-analisis Wellman, Cross, dan Watson') + ' yang merangkum 178 penelitian menemukan pola yang konsisten di berbagai negara: selama usia prasekolah, jawaban anak pada tes keyakinan keliru berubah dari lebih sering salah menjadi lebih sering benar.'),
  diag(`${IMG}/theory-of-mind-tahap.webp`, 'Tabel lima tahap pemahaman theory of mind: keinginan berbeda, keyakinan berbeda, melihat berarti tahu, keyakinan keliru, dan perasaan tersembunyi, dengan contoh kalimat serta contoh di rumah', 'Lima pemahaman yang umumnya muncul bertahap, dengan contoh yang dapat dicoba di rumah.'),
  p(ext(U.liu, 'Wellman dan Liu') + ' kemudian menguji 75 anak prasekolah dengan tujuh tugas dan menemukan urutan yang teratur. Anak yang berhasil pada tugas sulit umumnya sudah berhasil pada tugas yang lebih mudah. Urutannya tidak mutlak. ' + ext(U.sp, 'Simply Psychology') + ' merangkum penelitian yang menunjukkan anak prasekolah di Iran dan Tiongkok memahami bahwa melihat berarti tahu sebelum memahami keyakinan yang berbeda, kebalikan dari anak di Australia dan Amerika Serikat.'),
  table('Gambaran perkembangan theory of mind', ['Rentang usia', 'Yang umumnya mulai terlihat', 'Catatan'], [
    ['Bayi dan balita', 'Berbagi perhatian, mengikuti arah pandang, bermain pura-pura', 'Menjadi landasan bagi kemampuan berikutnya'],
    ['Sekitar 3 sampai 5 tahun', 'Memahami orang bisa salah mengira', 'Hasil tes masih dapat berubah-ubah'],
    ['Sekitar 6 sampai 7 tahun', 'Memahami dugaan seseorang tentang pikiran orang lain', 'Disebut keyakinan tingkat kedua'],
    ['Remaja dan dewasa', 'Memahami sindiran, basa-basi, dan maksud tersirat', 'Terus dipengaruhi pengalaman dan budaya'],
  ]),
  p('Tabel itu bukan alat skrining. Anak yang terlambat bicara, anak tuli yang terlambat mendapat akses bahasa, dan anak dengan disabilitas intelektual juga dapat kesulitan pada tes semacam ini karena alasan lain. Landasan yang lebih awal, yaitu berbagi perhatian, dibahas di artikel ' + a('joint-attention-anak-autis-kenapa-penting', 'joint attention pada anak autis') + '.'),

  p('Pengalaman sehari-hari ikut membentuk kemampuan ini. Simply Psychology merangkum bahwa percakapan tentang pikiran dan perasaan, bermain pura-pura, serta kehadiran kakak berkaitan dengan pemahaman yang lebih cepat. Artinya, kemampuan memahami orang lain bukan sekadar bawaan. Ia tumbuh lewat ribuan percakapan kecil di meja makan, di kendaraan, dan sebelum tidur, dengan bahasa atau alat komunikasi yang dapat diakses anak.'),
  '<h2 id="autisme">Theory of mind pada anak autis</h2>',
  p('Secara rata-rata, kelompok anak autis memperoleh hasil lebih rendah pada beberapa tes theory of mind. ' + ext(U.bak, 'Penelitian Bakhshipour dan rekan') + ' pada anak laki-laki autis usia sekolah yang mampu berbicara, misalnya, menemukan skor mereka lebih rendah daripada kelompok pembanding. Namun sebagian anak lulus pada tugas keinginan dan keyakinan keliru. Rata-rata kelompok tidak dapat dipakai untuk menebak kemampuan satu anak.'),
  p('Seattle Children\'s menjelaskan bagaimana kesulitan ini mungkin terlihat: reaksi yang tampak tidak sesuai ketika orang lain sedih, menganggap semua orang mengetahui apa yang ia ketahui, sulit bergiliran dalam percakapan, atau bingung memahami tokoh dalam buku. Rumah sakit itu menekankan bahwa perilaku tersebut bukan kesengajaan.'),
  p('Perbedaan antarindividu sangat besar. Ada anak yang menjawab tes dengan benar karena menemukan aturan logisnya, tetapi tetap lelah menghadapi obrolan kelompok yang cepat. Ada pula anak yang gagal pada tes berbahasa rumit, padahal ia selalu menunggu adiknya sebelum mulai makan. Pengamatan di kehidupan nyata lebih berharga daripada satu skor.'),

  p('Bagi keluarga, pertanyaan praktisnya adalah: dalam situasi apa anak saya kesulitan, dan apa yang membantunya? Amati selama seminggu. Catat apakah salah paham lebih sering terjadi saat kelompok besar, saat orang berbicara cepat, atau ketika aturan berubah mendadak. Dari catatan itu biasanya terlihat bahwa mengubah cara kita menyampaikan pesan sama pentingnya dengan melatih anak.'),
  '<h2 id="kritik">Mengapa teori ini banyak dikritik</h2>',
  p('Kritik paling tegas datang dari ' + ext(U.ger, 'Morton Ann Gernsbacher dan M. Yergeau') + ' pada 2019. Setelah meninjau banyak penelitian, mereka mencatat beberapa temuan awal gagal diulang, berbagai tes theory of mind tidak saling berkaitan, dan hasilnya tidak dapat menjelaskan ciri autisme, interaksi sosial, maupun empati. Mereka menyimpulkan klaim bahwa orang autis tidak memiliki theory of mind meragukan secara bukti dan merugikan masyarakat.'),
  p('Persoalan lain adalah bahasa. Pertanyaan pada tes sering panjang dan bertingkat, sehingga anak yang memahami situasinya bisa saja gagal memahami kalimatnya. The Transmitter melaporkan kemampuan bahasa tampak lebih memengaruhi skor daripada autisme itu sendiri pada beberapa tes, dan hasil seseorang dapat berubah dari waktu ke waktu.'),
  p('Kemudian muncul pertanyaan yang membalik sudut pandang: apakah orang nonautis mampu memahami orang autis? Damian Milton, peneliti yang juga autis, menamai kesulitan timbal balik ini <em>double empathy problem</em>. Dalam tulisannya di ' + ext(U.nas, 'National Autistic Society') + ', ia menjelaskan bahwa dua orang dengan pengalaman hidup yang sangat berbeda akan sama-sama kesulitan berempati.'),
  diag(`${IMG}/theory-of-mind-dua-arah.webp`, 'Diagram tiga kelompok yang sama-sama belajar memahami: anak, orang dewasa, dan teman, masing-masing dengan tiga contoh', 'Memahami orang lain adalah tugas bersama. Contoh ini dapat dipakai untuk berdiskusi di rumah atau kelas.'),
  p('Dukungan datang dari ' + ext(U.cro, 'penelitian Catherine Crompton dan rekan') + ' tahun 2020. Peserta diminta menyampaikan cerita secara berantai. Kelompok yang seluruhnya autis menyampaikan informasi sama baiknya dengan kelompok yang seluruhnya nonautis. Informasi justru lebih banyak hilang pada kelompok campuran. Pesertanya sedikit, tetapi hasilnya sulit dijelaskan bila masalahnya hanya ada pada orang autis.'),

  p('Apakah berarti teori ini harus dibuang? Belum tentu. The Transmitter melaporkan sebagian peneliti kembali mempelajarinya dengan cara yang lebih teliti, misalnya dengan memperhitungkan perbedaan antarindividu. Uta Frith, salah satu penulis penelitian 1985, berpendapat satu tes yang gagal dilakukan semua orang autis mungkin mustahil dibuat. Sikap yang bijak adalah memakai konsep ini untuk bertanya, bukan untuk menghakimi.'),
  p('Kata-kata yang kita pilih ikut berdampak. Menyebut anak "tidak bisa memahami orang lain" di depannya dapat membuat ia percaya dirinya rusak. Bandingkan dengan kalimat, "Kamu dan temanmu tadi punya informasi yang berbeda". Kalimat kedua menjelaskan masalah yang sama, tetapi memberi jalan keluar.'),
  '<h2 id="sehari-hari">Seperti apa di kehidupan sehari-hari</h2>',
  p('Berikut beberapa contoh kesalahpahaman dan cara menanggapinya. Contoh ini ilustrasi umum, bukan kisah anak tertentu.'),
  ul([
    '<strong>Bercerita tanpa pembuka.</strong> Anak berkata "Dia jatuh lagi" seolah Anda tahu siapa yang dimaksud. Jawab dengan tenang, "Aku tidak ikut tadi, jadi belum tahu. Siapa yang jatuh?" Kalimat ini sekaligus menunjukkan bahwa pengetahuan orang bisa berbeda.',
    '<strong>Terlalu jujur.</strong> Anak mengatakan masakan nenek tidak enak. Jelaskan akibatnya, "Nenek memasak lama, jadi ia bisa sedih", lalu beri pilihan kalimat lain seperti "Terima kasih, aku sudah kenyang".',
    '<strong>Tidak menangkap sindiran.</strong> Ucapan "Bagus ya, lantainya basah semua" dapat dianggap pujian. Katakan maksud Anda secara langsung: "Tolong lap air di lantai".',
    '<strong>Tidak meminta bantuan.</strong> Anak mungkin mengira guru sudah tahu ia kesulitan. Sepakati kartu atau isyarat, dan ajarkan bahwa orang lain perlu diberi tahu.',
    '<strong>Mudah diperdaya.</strong> Anak yang mempercayai semua ucapan orang lebih rentan dimanfaatkan. Ajarkan aturan konkret, misalnya selalu bertanya kepada orang tua sebelum memberi uang atau foto.',
  ]),
  p('Perhatikan pula sisi yang sering terlewat. Sebagian anak autis bekerja keras meniru perilaku orang lain supaya tampak biasa, lalu kelelahan setibanya di rumah. Fenomena itu dijelaskan di artikel ' + a('camouflaging-autisme-pada-wanita-penelitian', 'camouflaging pada autisme') + '. Tujuan kita adalah memudahkan komunikasi, bukan memaksa anak berpura-pura.'),

  p('Kunci dari semua contoh itu adalah menyebutkan informasi yang hilang, bukan mengoreksi pribadi anak. Setelah kejadian selesai dan suasana tenang, gambarlah percakapan tersebut dalam bentuk komik sederhana. Tulis apa yang diucapkan dan apa yang mungkin dipikirkan setiap orang. Biarkan anak mengisi pikirannya sendiri lebih dulu. Kadang justru orang dewasa yang baru menyadari bahwa mereka salah menafsirkan maksud anak.'),
  '<h2 id="kegiatan">Kegiatan untuk melatih di rumah</h2>',
  p('Kebiasaan paling sederhana adalah menyebutkan isi pikiran dalam percakapan. Simply Psychology memberi contoh kalimat, "Kakakmu kesal karena ia mengira mainannya rusak". Kata seperti mengira, tahu, lupa, berharap, dan ingin membantu anak menghubungkan perasaan dengan alasan. Penelitian yang dirangkum situs itu mengaitkan kebiasaan tersebut dengan lebih cepatnya anak lulus tes keyakinan keliru, meskipun kaitan ini belum tentu berlaku sama pada anak autis.'),
  diag(`${IMG}/theory-of-mind-kegiatan.webp`, 'Diagram lima kegiatan singkat: kotak rahasia, jeda saat membaca, boneka jari, balon pikiran, dan cerita hari ini', 'Lima kegiatan singkat yang dapat disesuaikan dengan usia, minat, dan cara berkomunikasi anak.'),
  ul([
    '<strong>Kotak rahasia.</strong> Tunjukkan isi kotak hanya kepada anak. Panggil ayah, lalu tanyakan, "Apakah Ayah tahu isinya? Mengapa belum?" Setelah ayah melihat, ulangi pertanyaannya.',
    '<strong>Boneka jari.</strong> Biarkan panda menginginkan bambu dan burung menginginkan biji. Anak melihat bahwa dua tokoh dapat memilih berbeda tanpa ada yang salah.',
    '<strong>Balon pikiran.</strong> Gambar awan di atas kepala tokoh, kemudian isi dengan gambar atau kata. Cara visual ini membuat hal yang tidak terlihat menjadi nyata.',
    '<strong>Permainan pura-pura.</strong> Jadilah pembeli yang belum tahu barang dagangan. Anak berlatih memberi informasi yang dibutuhkan orang lain.',
  ]),
  p('Ikuti minat anak. Bila ia menyukai kereta, gunakan masinis yang belum tahu rel ditutup. Beri contoh jawaban, terima jawaban berupa gambar, dan jangan mengubah permainan menjadi ujian. Sepuluh menit yang menyenangkan lebih berguna daripada satu jam yang penuh koreksi. Ide bermain lainnya tersedia di artikel ' + a('terapi-bermain', 'terapi bermain') + '.'),

  p('Bagi anak yang belum banyak bicara, sediakan pilihan jawaban berupa foto wajah, simbol "tahu" dan "belum tahu", atau tombol pada alat komunikasi. Beri waktu jeda yang cukup sebelum mengulang pertanyaan. Rayakan usaha, bukan hanya jawaban benar. Bila anak kehilangan minat, akhiri dengan hal yang ia sukai dan coba lagi pada hari lain dengan cerita yang berbeda.'),
  '<h2 id="sekolah">Dukungan di sekolah dan terapi</h2>',
  p('Guru dapat membantu dengan membuat hal tersirat menjadi jelas. Tulis aturan kelompok, sebutkan peran setiap anak, dan jelaskan alasan di balik suatu permintaan. Dalam pelajaran membaca, pertanyaan "Mengapa ia melakukannya?" dapat dipecah menjadi "Apa yang ia lihat?", "Apa yang belum ia ketahui?", lalu "Apa yang ia rasakan?".'),
  p('Teman sekelas pun perlu belajar. Mengajari hanya anak autis untuk menyesuaikan diri mengabaikan sisi lain dari komunikasi. Kegiatan kelompok berdasarkan minat yang sama sering lebih alami daripada latihan percakapan buatan. Pendekatan yang terstruktur dibahas di artikel ' + a('social-skills-training-anak-autis', 'social skills training untuk anak autis') + ' dan ' + a('cara-melatih-social-skills-anak-autis-di-rumah', 'melatih social skills di rumah') + '.'),
  p('Bagaimana dengan program terapi khusus? ' + ext(U.coc, 'Tinjauan Cochrane') + ' tahun 2014 mengumpulkan 22 uji acak dengan 695 peserta. Hasilnya beragam, dan mutu buktinya dinilai rendah sampai sangat rendah. Jadi, berhati-hatilah terhadap program yang menjanjikan anak akan "memiliki theory of mind" dalam beberapa minggu.'),
  p('Tanyakan kepada terapis keterampilan apa yang dilatih, bagaimana hasilnya dinilai di luar ruang terapi, dan apakah anak merasa nyaman. Tujuan yang baik terdengar konkret: anak dapat memberi tahu guru ketika tidak mengerti, atau bertanya bila temannya tampak sedih. Gambaran umum tentang kondisi ini dan dukungannya dapat dibaca di artikel ' + a('autisme-adalah', 'autisme adalah') + '.'),
  p('Theory of mind sebaiknya menjadi jendela, bukan cap. Ia mengingatkan kita bahwa setiap orang melihat dunia dari tempat yang berbeda. Anak autis dapat belajar membaca kita, dan kita pun wajib belajar membaca mereka.'),
  p('Dalam rapat dengan sekolah, bawa dua atau tiga contoh nyata, bukan istilah teknis. "Ia tidak meminta bantuan karena mengira guru sudah melihat" lebih mudah ditindaklanjuti daripada "theory of mind-nya lemah". Sepakati satu penyesuaian kecil, tentukan siapa yang melakukannya, lalu tinjau kembali setelah beberapa minggu.'),
  p('Orang tua tidak perlu menguasai semua istilah untuk memulai. Cukup biasakan dua pertanyaan di rumah: "Apa yang sudah ia ketahui?" dan "Apa yang belum ia ketahui?". Ajukan pertanyaan itu kepada anak, dan juga kepada diri sendiri saat Anda merasa tidak dipahami.'),
  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(faq),
];
articles.push({
  slug: 'theory-of-mind-pada-anak-autis',
  titleTag: 'Theory of Mind pada Anak Autis: Arti dan Contohnya | YUKA',
  metaDesc: 'Theory of mind pada anak autis: pengertian, tes Sally-Anne, tahap perkembangan, kritik penelitian terbaru, contoh sehari-hari, dan kegiatan melatihnya di rumah.',
  keywords: 'theory of mind pada anak autis, theory of mind adalah, tes sally anne, double empathy problem, kemampuan memahami pikiran orang lain',
  ogTitle: 'Theory of Mind pada Anak Autis: Pengertian, Contoh, dan Cara Mendukungnya',
  ogDesc: 'Memahami cara anak membaca pikiran orang lain, kritik terhadap teori lama, dan kegiatan sederhana di rumah serta sekolah.',
  h1: 'Theory of Mind pada Anak Autis: Pengertian, Contoh, dan Cara Mendukungnya',
  crumb: 'Theory of Mind pada Anak Autis', category: 'Autisme',
  datePublished: '2027-01-05T08:00:00+07:00', dateDisplay: '5 Januari 2027', readTime: '16 menit baca', authorName: 'Tim YUKA',
  image: { file: `${IMG}/theory-of-mind-pada-anak-autis-hero.webp`, w: 1200, h: 800,
    alt: 'Empat boneka jari dari kain flanel berbentuk babi, panda, gajah, dan burung terpasang pada jari sebuah tangan di atas meja kayu',
    caption: 'Boneka jari dapat dipakai untuk memainkan dua tokoh dengan keinginan dan pengetahuan yang berbeda.',
    credit: CM('https://commons.wikimedia.org/wiki/File:Finger_puppets.jpg', 'Diablanco', 'CC BY-SA 3.0') },
  bodyHtml: body.join('\n'), faq,
  related: [
    { href: '/artikel/joint-attention-anak-autis-kenapa-penting', title: 'Joint Attention Anak Autis', desc: 'Landasan awal berbagi perhatian.' },
    { href: '/artikel/empati-pada-anak-berkebutuhan-khusus', title: 'Empati pada Anak', desc: 'Mengenali dan menumbuhkan kepedulian.' },
    { href: '/artikel/social-skills-training-anak-autis', title: 'Social Skills Training', desc: 'Latihan keterampilan sosial terstruktur.' },
  ],
  tags: ['Autisme', 'TheoryOfMind', 'KeterampilanSosial'],
  sources: [
    { url: U.sea, label: 'Seattle Children\'s: Autism and Theory of Mind' },
    { url: U.tra, label: 'The Transmitter: Theory of mind in autism, a research field reborn' },
    { url: U.bc, label: 'Baron-Cohen, Leslie, dan Frith (1985), Cognition: Does the autistic child have a theory of mind?' },
    { url: U.wel, label: 'Wellman, Cross, dan Watson (2001), Child Development: meta-analisis 178 penelitian' },
    { url: U.liu, label: 'Wellman dan Liu (2004), Child Development: Scaling of theory-of-mind tasks' },
    { url: U.sp, label: 'Simply Psychology: Theory of Mind in Psychology' },
    { url: U.bak, label: 'Bakhshipour dkk. (2012), ISRN Neurology: Sequences of mind development in boys with ASD' },
    { url: U.ger, label: 'Gernsbacher dan Yergeau (2019), Archives of Scientific Psychology: kritik terhadap klaim theory of mind' },
    { url: U.cro, label: 'Crompton dkk. (2020), Autism: Autistic peer-to-peer information transfer is highly effective' },
    { url: U.coc, label: 'Fletcher-Watson dkk. (2014), Cochrane: intervensi berbasis theory of mind' },
    { url: U.nas, label: 'Damian Milton, National Autistic Society: The double empathy problem' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 24 Desember 2026.',
});
}

function prepare() {
  fs.mkdirSync(path.join(ROOT, IMG), { recursive: true });
  for (const [file, markup] of Object.entries(diagrams)) fs.writeFileSync(imgPath(file.replace(/\.webp$/, '.svg')), markup);
  console.log(`Wrote ${Object.keys(diagrams).length} SVG diagrams into ${IMG}/`);
}
// Dirender lewat Chromium supaya huruf diagram = Poppins situs (assets/fonts), bukan huruf sistem.
async function raster(only) {
  const { chromium } = require('D:/Projects/Creativism App/node_modules/playwright');
  const sharp = require('D:/Projects/Creativism App/node_modules/sharp');
  const face = (w) => `@font-face{font-family:Poppins;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, `assets/fonts/poppins-${w}-latin.woff2`)).toString('base64')})}`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 760 }, deviceScaleFactor: 2 });
  for (const file of Object.keys(diagrams)) {
    if (only && !file.includes(only)) continue;
    await page.setContent(`<style>${face(400)}${face(700)}body{margin:0}svg{display:block}</style>${diagrams[file]}`);
    await page.evaluate(() => document.fonts.ready);
    const png = await page.locator('svg').screenshot();
    const buf = await sharp(png).resize(1200).webp({ quality: 90 }).toBuffer();
    fs.writeFileSync(imgPath(file), buf);
    console.log(`Rasterized ${file} (${buf.length} bytes)`);
  }
  await browser.close();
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
