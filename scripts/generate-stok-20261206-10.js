'use strict';
/*
 * Generator artikel stok antrean 6 sampai 10 Desember 2026 (stok-artikel-des-2026, situs #12 Yuka).
 *
 * Keyword dari sheet Keyword Data proyek (tab Riset Keyword Batch 4 dan 5, status Planned).
 * Tiap artikel ditambahkan satu per satu ke array `articles` dan diklaim di state slot sebelum ditulis.
 *
 * Foto: foto asli Wikimedia Commons berlisensi CC BY / CC BY-SA / CC0, pemotret dan lisensi dikreditkan
 * dan terlihat di caption, tanpa potret dekat satu anak di bawah judul diagnosis. Diagram SVG dari
 * scripts/lib/diagram-svg.js (bukan AI). Nol gambar AI.
 *
 *   node scripts/generate-stok-20261206-10.js --prepare   # tulis SVG diagram
 *   node scripts/generate-stok-20261206-10.js --raster    # SVG -> WebP (sharp)
 *   node scripts/generate-stok-20261206-10.js [slug]      # render artikel/*.html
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
const addDiagram = (file, markup) => { diagrams[file] = markup; };

const articles = [];
// ---------------------------------------------------------------------------
// Artikel 1: cerebral palsy ataksik (13 Des 2026; slot 6 Des sudah terisi rutin lain)
// Keyword: "cerebral palsy ataksik ciri-ciri" (tab Riset Keyword Batch 5, baris 32)
// ---------------------------------------------------------------------------
const URL_CDC_CP = 'https://www.cdc.gov/cerebral-palsy/about/index.html';
const URL_NINDS_CP = 'https://www.ninds.nih.gov/health-information/disorders/cerebral-palsy';
const URL_NHS_CPS = 'https://www.nhs.uk/conditions/cerebral-palsy/symptoms/';
const URL_NHS_CPT = 'https://www.nhs.uk/conditions/cerebral-palsy/treatment/';
const URL_NHS_ATX = 'https://www.nhs.uk/conditions/ataxia/';
const URL_MP_CP = 'https://medlineplus.gov/ency/article/000716.htm';
const A_HERO = 'https://commons.wikimedia.org/wiki/File:Cerebral_palsy.jpg';
const A_FOTO1 = 'https://commons.wikimedia.org/wiki/File:Physiotherapy_now,_next_stop_-_school_(6301592477).jpg';
const A_FOTO2 = 'https://commons.wikimedia.org/wiki/File:Therapeutic_horseback_riding_2.JPG';

const aSections = [
  ['pengertian', 'Apa itu cerebral palsy ataksik'],
  ['ciri', 'Ciri-ciri cerebral palsy ataksik'],
  ['usia', 'Tanda yang bisa terlihat sejak bayi'],
  ['beda', 'Perbedaan dengan jenis CP lain'],
  ['penyebab', 'Penyebab dan faktor risiko'],
  ['diagnosis', 'Cara dokter menegakkan diagnosis'],
  ['terapi', 'Terapi dan penanganan'],
  ['seharihari', 'Mendukung anak di rumah dan sekolah'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const aFaq = [
  { q: 'Apa itu cerebral palsy ataksik?', a: 'Cerebral palsy ataksik adalah salah satu dari empat jenis utama cerebral palsy (CP). Menurut CDC, anak dengan CP ataksik mengalami masalah keseimbangan dan koordinasi. Mereka bisa tampak goyah saat berjalan dan kesulitan melakukan gerakan cepat atau gerakan yang butuh kontrol tinggi, seperti menulis.' },
  { q: 'Apa ciri-ciri utama cerebral palsy ataksik?', a: 'NINDS menyebut CP ataksik memengaruhi keseimbangan dan persepsi kedalaman. Anak sering memiliki koordinasi yang buruk, berjalan goyah dengan kaki dibuka lebar, kesulitan dengan gerakan cepat atau presisi seperti menulis dan mengancingkan baju, serta sulit mengendalikan gerakan saat meraih benda. NHS menyebut gerakannya bisa gemetar atau canggung, kadang disertai tremor.' },
  { q: 'Apa beda CP ataksik dengan CP spastik?', a: 'Pada CP spastik, otot kaku karena tonus otot meningkat, dan CDC menyebut jenis ini dialami sekitar 80 persen orang dengan CP. Pada CP ataksik, masalah utamanya adalah keseimbangan dan koordinasi, bukan kekakuan otot. Sebagian anak memiliki gejala lebih dari satu jenis, yang disebut CP campuran.' },
  { q: 'Apakah cerebral palsy ataksik bisa memburuk?', a: 'CDC menyatakan CP tidak memburuk seiring waktu, walaupun gejala persisnya bisa berubah sepanjang hidup. NINDS menambahkan bahwa bila anak terus kehilangan kemampuan gerak, masalahnya kemungkinan bukan CP, sehingga perlu diperiksa penyebab lain.' },
  { q: 'Apakah cerebral palsy ataksik bisa disembuhkan?', a: 'Belum ada obat yang menyembuhkan CP. Namun CDC, NHS, dan MedlinePlus sama-sama menyebut terapi dapat meningkatkan kemampuan dan kualitas hidup anak. Penanganannya meliputi fisioterapi, terapi okupasi, terapi wicara, alat bantu, dan obat untuk gejala tertentu bila diperlukan.' },
  { q: 'Apa penyebab cerebral palsy ataksik?', a: 'Seperti jenis CP lainnya, CP ataksik disebabkan oleh perkembangan otak yang tidak normal atau kerusakan pada otak yang sedang berkembang, yang memengaruhi kemampuan mengendalikan otot. NHS menyebut ataksia umumnya berkaitan dengan kerusakan bagian otak yang disebut serebelum (otak kecil), walaupun bisa juga melibatkan bagian lain sistem saraf.' },
  { q: 'Kapan tanda CP ataksik mulai terlihat?', a: 'MedlinePlus menyebut gejala CP biasanya terlihat sebelum usia 2 tahun, kadang sejak usia 3 bulan. Tanda utamanya adalah keterlambatan mencapai tahap perkembangan gerak seperti berguling, duduk, merangkak, atau berjalan. NHS memberi contoh tidak bisa duduk pada usia 8 bulan atau belum berjalan pada usia 18 bulan.' },
  { q: 'Apakah anak dengan CP ataksik bisa bersekolah di sekolah umum?', a: 'Bisa, tergantung kebutuhan masing-masing anak. MedlinePlus menganjurkan anak dengan CP bersekolah di sekolah reguler kecuali bila disabilitas fisik atau perkembangan mentalnya membuat hal itu tidak memungkinkan. Pendidikan khusus atau sekolah inklusi dengan akomodasi yang tepat dapat membantu.' },
];

addDiagram(`${IMG}/cp-ataksik-ciri.webp`, svg.cards('Ciri-ciri cerebral palsy ataksik', 'Rangkuman dari CDC, NINDS, dan NHS', [
  { h: 'Keseimbangan', items: ['Goyah saat berdiri dan berjalan', 'Kaki dibuka lebar saat melangkah', 'Mudah kehilangan keseimbangan'] },
  { h: 'Koordinasi', items: ['Sulit melakukan gerakan cepat', 'Gerakan tampak canggung', 'Sulit mengatur arah saat meraih'] },
  { h: 'Motorik halus', items: ['Kesulitan menulis', 'Sulit mengancingkan baju', 'Tangan dapat gemetar (tremor)'] },
  { h: 'Persepsi', items: ['Persepsi kedalaman terganggu', 'Sulit menilai jarak benda', 'Ragu saat naik turun tangga'] },
]));
addDiagram(`${IMG}/cp-ataksik-jenis.webp`, svg.grid('Empat jenis utama cerebral palsy', 'Menurut CDC, NHS, dan NINDS', ['Jenis', 'Masalah utama', 'Gambaran'], [
  ['Spastik', 'Otot kaku (tonus meningkat)', 'Jenis paling sering, sekitar 80 persen (CDC)'],
  ['Diskinetik', 'Gerakan tak terkendali', 'Gerakan lambat meliuk atau cepat menyentak'],
  ['Ataksik', 'Keseimbangan dan koordinasi', 'Goyah, canggung, sulit gerakan presisi'],
  ['Campuran', 'Gejala lebih dari satu jenis', 'Paling sering spastik-diskinetik (CDC)'],
], [260, 400, 448]));

const aBody = [
  p('<strong>Cerebral palsy ataksik</strong> adalah jenis cerebral palsy (CP) yang terutama mengganggu keseimbangan dan koordinasi gerak. Menurut CDC, anak dengan CP ataksik bisa tampak goyah saat berjalan, kesulitan melakukan gerakan cepat atau gerakan yang butuh kontrol tinggi seperti menulis, dan sulit mengendalikan tangan saat meraih sesuatu. NINDS menambahkan bahwa jenis ini juga memengaruhi persepsi kedalaman dan membuat anak berjalan dengan kaki dibuka lebar.'),
  p('Banyak orang tua baru mendengar istilah "ataksik" setelah anaknya diperiksa dokter karena terlambat duduk atau berjalan, atau karena gerakannya tampak sangat canggung dibanding teman sebaya. Artikel ini membahas pengertian CP ataksik, ciri-cirinya, tanda sejak bayi, perbedaannya dengan jenis CP lain, penyebab, cara diagnosis, pilihan terapi, serta cara mendukung anak di rumah dan sekolah. Gambaran umum tentang CP ada di artikel ' + a('cerebral-palsy-adalah', 'cerebral palsy adalah') + '.'),
  toc(aSections),

  '<h2 id="pengertian">Apa itu cerebral palsy ataksik</h2>',
  p(ext(URL_CDC_CP, 'CDC (Pusat Pengendalian dan Pencegahan Penyakit Amerika Serikat)') + ' mendefinisikan cerebral palsy sebagai sekelompok gangguan yang memengaruhi kemampuan seseorang untuk bergerak serta menjaga keseimbangan dan postur tubuh. Kata "cerebral" berkaitan dengan otak, sedangkan "palsy" berarti kelemahan atau masalah dalam menggunakan otot. CP disebabkan oleh perkembangan otak yang tidak normal atau kerusakan pada otak yang sedang berkembang, yang memengaruhi kemampuan mengendalikan otot. CDC menyebut CP sebagai disabilitas motorik yang paling umum pada masa kanak-kanak.'),
  p('Dokter mengelompokkan CP berdasarkan jenis gangguan gerak yang paling menonjol. CDC menyebut tiga gangguan gerak yang bisa muncul tergantung bagian otak yang terdampak: otot kaku (spastisitas), gerakan tak terkendali (diskinesia), dan keseimbangan serta koordinasi yang buruk (ataksia). Dari situ lahir empat jenis utama CP: spastik, diskinetik, ataksik, dan campuran.'),
  p('Kata ataksia sendiri merujuk pada gangguan koordinasi. ' + ext(URL_NHS_ATX, 'NHS (layanan kesehatan nasional Inggris)') + ' menjelaskan ataksia sebagai istilah untuk sekelompok gangguan yang memengaruhi koordinasi, keseimbangan, dan bicara. Orang dengan ataksia sering kesulitan dalam keseimbangan dan berjalan, berbicara, menelan, tugas yang butuh kontrol tinggi seperti menulis dan makan, serta penglihatan. Pada CP ataksik, gangguan ini muncul karena masalah pada otak yang terjadi di masa awal perkembangan anak.'),
  p('Hal penting yang perlu dipahami orang tua: CP bukan penyakit yang terus memburuk. CDC menegaskan bahwa CP tidak bertambah parah seiring waktu, walaupun gejala persisnya dapat berubah sepanjang hidup. Gejala yang tampak berubah sering kali karena anak tumbuh, berat badan bertambah, dan tuntutan gerak sehari-hari makin kompleks.'),

  '<h2 id="ciri">Ciri-ciri cerebral palsy ataksik</h2>',
  p('Ciri utama CP ataksik adalah gerakan yang kurang terkoordinasi. ' + ext(URL_NINDS_CP, 'NINDS (Institut Nasional Gangguan Neurologis dan Stroke, Amerika Serikat)') + ' menjelaskan bahwa CP ataksik memengaruhi keseimbangan dan persepsi kedalaman. Anak dengan CP ataksik sering memiliki koordinasi yang buruk dan berjalan dengan goyah dengan kaki dibuka lebar. Mereka kesulitan melakukan gerakan cepat atau presisi, seperti menulis atau mengancingkan baju, dan sulit mengendalikan gerakan sadar, misalnya saat meraih benda.'),
  diag(`${IMG}/cp-ataksik-ciri.webp`, 'Diagram empat kartu ciri cerebral palsy ataksik: gangguan keseimbangan, koordinasi, motorik halus, dan persepsi kedalaman', 'Empat kelompok ciri CP ataksik menurut CDC, NINDS, dan NHS. Tidak semua anak menunjukkan semua ciri, dan beratnya berbeda pada tiap anak.'),
  p('Berikut ciri-ciri yang paling sering disebut sumber resmi:'),
  ul([
    '<strong>Goyah saat berjalan.</strong> CDC menyebut anak dengan CP ataksik bisa tampak tidak stabil saat berjalan. NINDS menambahkan bahwa langkahnya sering dilakukan dengan kaki dibuka lebar untuk menjaga keseimbangan.',
    '<strong>Gerakan canggung atau gemetar.</strong> NHS menggambarkan CP ataksik sebagai kondisi ketika seseorang mengalami masalah keseimbangan dan koordinasi yang menghasilkan gerakan gemetar atau canggung, kadang disertai tremor.',
    '<strong>Sulit melakukan gerakan cepat.</strong> CDC menyebut anak bisa kesulitan dengan gerakan cepat, sehingga aktivitas yang menuntut gerak tangkas terasa lebih sulit dibanding teman sebaya.',
    '<strong>Sulit melakukan gerakan presisi.</strong> Menulis, mengancingkan baju, atau memasukkan benda kecil ke lubang terasa berat karena butuh kontrol tangan yang halus.',
    '<strong>Sulit mengarahkan tangan saat meraih.</strong> CDC dan NINDS menyebut anak bisa kesulitan mengendalikan tangan atau lengan saat meraih sesuatu, sehingga gerakannya meleset atau berhenti-henti.',
    '<strong>Persepsi kedalaman terganggu.</strong> NINDS menyebut CP ataksik memengaruhi persepsi kedalaman, yang bisa membuat anak ragu saat menuruni tangga atau menilai jarak.',
  ]),
  p('Selain masalah gerak, anak dengan CP dapat memiliki kondisi penyerta. ' + ext(URL_NHS_CPS, 'NHS') + ' mencantumkan masalah makan, mengeces, dan menelan, sembelit, kesulitan berbicara dan berkomunikasi, kejang (epilepsi), gangguan tidur, refluks asam lambung, tulang belakang melengkung (skoliosis), sendi panggul yang mudah bergeser, kesulitan mengendalikan buang air kecil, gangguan penglihatan, dan gangguan pendengaran. NHS juga menyebut sekitar separuh anak dengan CP memiliki disabilitas belajar. Namun kondisi penyerta ini tidak selalu ada, dan ' + ext(URL_MP_CP, 'MedlinePlus') + ' menegaskan bahwa kecerdasan anak dengan CP bisa normal.'),
  p('Bicara juga bisa terpengaruh. MedlinePlus menyebut gangguan bicara pada CP dikenal sebagai disartria, yaitu kesulitan mengendalikan otot yang dipakai untuk berbicara. Karena NHS menyebut ataksia secara umum dapat memengaruhi bicara dan menelan, orang tua sebaiknya memperhatikan apakah anak tampak kesulitan mengucapkan kata dengan jelas atau sering tersedak saat makan, lalu menyampaikannya kepada dokter.'),

  '<h2 id="usia">Tanda yang bisa terlihat sejak bayi</h2>',
  p('Gejala CP biasanya belum jelas sesaat setelah bayi lahir. NHS menyebut gejalanya umumnya mulai terlihat sejak usia dini. MedlinePlus menyebut gejala CP biasanya tampak sebelum anak berusia 2 tahun, kadang sejak usia 3 bulan, dan orang tua sering melihat anak terlambat mencapai tahap perkembangan seperti duduk, berguling, merangkak, atau berjalan.'),
  p('CDC menegaskan bahwa tanda utama seorang anak mungkin mengalami CP adalah keterlambatan mencapai tonggak perkembangan gerak. NHS memberi contoh konkret: belum bisa duduk pada usia 8 bulan atau belum berjalan pada usia 18 bulan. CDC juga merinci tanda menurut usia. Pada bayi di bawah 6 bulan, kepala tertinggal saat bayi diangkat dari posisi telentang, tubuh terasa kaku atau justru lemas. Pada bayi di atas 6 bulan, bayi belum berguling ke arah mana pun, belum bisa menyatukan kedua tangan, atau sulit membawa tangan ke mulut. Pada bayi di atas 10 bulan, bayi merangkak miring atau bergerak dengan menyeret pantat alih-alih merangkak dengan empat anggota gerak.'),
  p('Tanda-tanda ini berlaku untuk CP secara umum, bukan khusus jenis ataksik. Pada CP ataksik, orang tua mungkin lebih menonjol melihat anak sulit duduk tegak tanpa bergoyang, sering jatuh saat belajar berdiri, atau tampak kesulitan meraih mainan dengan tepat. CDC mengingatkan bahwa sebagian anak tanpa CP juga dapat menunjukkan beberapa tanda ini. Karena itu, tanda di atas bukan alat diagnosis, melainkan alasan untuk memeriksakan anak.'),
  p('Pemantauan tonggak perkembangan sangat membantu. Panduan tahapan gerak kasar anak ada di artikel ' + a('milestone-motorik-kasar-anak-0-12-bulan', 'milestone motorik kasar anak 0 sampai 12 bulan') + '. Bila anak tampak tertinggal, konsultasikan dengan dokter anak atau bidan di puskesmas. Semakin cepat diperiksa, semakin cepat pula anak bisa mendapatkan dukungan. Prinsipnya dijelaskan di artikel ' + a('intervensi-dini', 'intervensi dini') + '.'),

  '<h2 id="beda">Perbedaan dengan jenis CP lain</h2>',
  p('Memahami jenis CP membantu orang tua mengerti mengapa terapi anaknya berbeda dengan anak lain yang juga didiagnosis CP. Tabel berikut merangkum empat jenis utama menurut CDC, NHS, dan NINDS.'),
  table('Perbandingan jenis-jenis cerebral palsy', ['Jenis CP', 'Masalah gerak utama', 'Contoh gejala', 'Sumber'], [
    ['Spastik', 'Otot kaku karena tonus meningkat', 'Gerakan kaku, kaki menyilang seperti gunting, berjalan jinjit', 'CDC, NINDS'],
    ['Diskinetik', 'Gerakan tak terkendali', 'Gerakan lambat meliuk atau cepat menyentak, tonus berubah-ubah', 'CDC, NHS'],
    ['Ataksik', 'Keseimbangan dan koordinasi', 'Goyah, kaki dibuka lebar, sulit menulis dan meraih', 'CDC, NINDS, NHS'],
    ['Campuran', 'Gabungan lebih dari satu jenis', 'Sebagian otot kaku, sebagian lemas', 'CDC, NINDS'],
  ]),
  p('CP spastik adalah jenis yang paling sering. CDC menyebut sekitar 80 persen orang dengan CP mengalami jenis spastik, ditandai otot kaku sehingga gerakannya canggung. Penjelasan umum tentang semua jenis CP ada di artikel ' + a('cerebral-palsy-adalah', 'cerebral palsy adalah') + '.'),
  p('CP diskinetik meliputi bentuk atetoid, koreoatetoid, dan distonik. CDC menyebut gerakan pada jenis ini tidak terkendali, bisa lambat dan meliuk atau cepat dan menyentak, dan tonus ototnya bisa berubah dari terlalu kaku ke terlalu lemas, bahkan dalam satu hari. Bentuk atetoid dibahas di artikel ' + a('cerebral-palsy-athetoid-adalah', 'cerebral palsy athetoid') + '.'),
  diag(`${IMG}/cp-ataksik-jenis.webp`, 'Tabel visual empat jenis utama cerebral palsy: spastik, diskinetik, ataksik, dan campuran beserta masalah utama tiap jenis', 'Empat jenis utama cerebral palsy. Pada CP ataksik, masalah utamanya keseimbangan dan koordinasi, bukan kekakuan otot.'),
  p('Pada CP ataksik, kekakuan otot bukan masalah utama. Yang menonjol adalah kesulitan mengatur arah, kecepatan, dan kekuatan gerakan sehingga hasilnya tidak mulus. Sebagian anak juga memiliki gejala dari lebih dari satu jenis. CDC menyebut jenis campuran yang paling sering adalah spastik-diskinetik. Karena gejala bisa berubah saat anak tumbuh, dokter terkadang baru bisa memastikan jenis CP setelah memantau anak beberapa waktu.'),

  '<h2 id="penyebab">Penyebab dan faktor risiko</h2>',
  p('CDC menjelaskan bahwa CP disebabkan oleh perkembangan otak yang tidak normal atau kerusakan pada otak yang sedang berkembang. Dahulu orang mengira CP terutama disebabkan kekurangan oksigen saat proses persalinan. Kini para ilmuwan meyakini hal itu hanya menyebabkan sebagian kecil kasus CP.'),
  p('Mengapa CP ataksik ditandai masalah koordinasi? NHS menjelaskan bahwa ataksia biasanya terjadi akibat kerusakan pada bagian otak yang disebut serebelum atau otak kecil, walaupun bisa juga disebabkan kerusakan bagian lain sistem saraf. Serebelum berperan dalam mengatur koordinasi dan keseimbangan, sehingga gangguan di area ini tampak sebagai gerakan yang goyah dan kurang terarah.'),
  p(ext('https://www.nhs.uk/conditions/cerebral-palsy/causes/', 'NHS') + ' menyebut CP biasanya disebabkan masalah yang memengaruhi perkembangan otak bayi selama di dalam kandungan, misalnya kerusakan bagian otak yang disebut substansi putih, infeksi saat hamil seperti sitomegalovirus, rubella, cacar air, atau toksoplasmosis, stroke pada bayi, atau cedera kepala pada janin. CP juga bisa disebabkan kerusakan otak saat atau sesaat setelah lahir, misalnya otak kekurangan oksigen saat persalinan yang sulit, infeksi otak seperti meningitis, cedera kepala berat, tersedak atau hampir tenggelam, kadar gula darah sangat rendah, atau stroke.'),
  p('Beberapa hal meningkatkan risiko. NHS menyebut bayi yang lahir prematur (sebelum minggu ke-37 kehamilan) berisiko lebih tinggi, terutama yang lahir pada usia kehamilan 32 minggu atau kurang, begitu juga bayi kembar dan bayi yang mengalami infeksi rahim selama kehamilan. NINDS menambahkan bahwa perubahan genetik dapat menjadi salah satu penyebab, dan MedlinePlus menyebut penyakit kuning berat yang tidak ditangani juga termasuk penyebab yang mungkin. Pada sebagian kasus, MedlinePlus menyebut penyebab CP tidak pernah diketahui. Apa pun penyebabnya, CP bukan kesalahan orang tua.'),
  p('Pencegahan sebagian penyebab bisa dilakukan. NINDS menyebut rubella dapat dicegah bila ibu divaksin sebelum hamil, dan CP yang didapat akibat cedera kepala bisa dicegah dengan perlengkapan keselamatan seperti kursi mobil anak dan helm. MedlinePlus menambahkan bahwa perawatan kehamilan yang baik dapat mengurangi risiko beberapa penyebab yang jarang.'),

  '<h2 id="diagnosis">Cara dokter menegakkan diagnosis</h2>',
  p('Tidak ada satu tes tunggal untuk CP. NINDS menjelaskan bahwa kebanyakan anak dengan CP didiagnosis dalam dua tahun pertama kehidupan, tetapi bila gejalanya ringan, diagnosis bisa baru ditegakkan lebih lambat. Dokter akan memantau perkembangan, pertumbuhan, tonus otot, kontrol gerak, pendengaran dan penglihatan, postur, serta koordinasi anak dari waktu ke waktu.'),
  p('Pemeriksaan pencitraan membantu melihat kondisi otak. NINDS menyebut USG kepala bisa dipakai pada bayi prematur berisiko tinggi karena paling tidak invasif, sedangkan MRI dapat menunjukkan lokasi dan jenis kerusakan otak. MedlinePlus menyebut pemeriksaan lain yang mungkin dilakukan sesuai kebutuhan meliputi tes darah, CT scan kepala, EEG, skrining pendengaran, dan tes penglihatan. Banyak dari tes ini dipakai untuk menyingkirkan gangguan lain.'),
  p('Menyingkirkan penyebab lain sangat penting pada anak yang tampak ataksik. NINDS menegaskan bahwa CP tidak progresif. Bila anak terus kehilangan kemampuan gerak yang sebelumnya sudah dikuasai, masalahnya kemungkinan bukan CP, melainkan bisa disebabkan penyakit genetik atau otot, gangguan metabolisme, atau tumor di sistem saraf. NHS juga menyebut sebagian jenis ataksia bersifat turunan dan berkembang perlahan selama bertahun-tahun. Karena itu, dokter anak atau dokter saraf anak mungkin meminta pemeriksaan tambahan sebelum memastikan diagnosis CP ataksik.'),
  p('Di Indonesia, langkah awalnya adalah membawa anak ke dokter anak di puskesmas atau rumah sakit. Dokter dapat merujuk ke dokter spesialis saraf anak atau dokter spesialis kedokteran fisik dan rehabilitasi. Catat sejak kapan orang tua melihat keterlambatan, rekam video gerakan anak saat berjalan atau meraih benda, dan bawa buku KIA agar riwayat kehamilan dan persalinan bisa ditinjau.'),

  '<h2 id="terapi">Terapi dan penanganan</h2>',
  p('Belum ada obat yang menyembuhkan CP, tetapi penanganan dapat meningkatkan kemampuan anak secara nyata. ' + ext(URL_NHS_CPT, 'NHS') + ' menyebut tujuan penanganan adalah membantu orang dengan CP menjadi seaktif dan semandiri mungkin, dengan dukungan tim tenaga kesehatan yang menyusun rencana perawatan dan meninjaunya kembali seiring kebutuhan berubah. NINDS menegaskan tidak ada satu terapi standar yang cocok untuk semua orang dengan CP, dan semakin dini penanganan dimulai, semakin baik peluang anak mengatasi hambatan perkembangannya.'),
  fig(`${IMG}/cp-ataksik-foto1.webp`, 1200, 797, 'Seorang anak perempuan berjalan di lorong ruang fisioterapi rumah sakit, di belakangnya terlihat palang latihan berjalan dan pasien lain', 'Seorang anak berlatih berjalan di ruang fisioterapi rumah sakit. NHS menyebut fisioterapi sebagai salah satu penanganan terpenting untuk cerebral palsy.', CM(A_FOTO1, 'DFID - UK Department for International Development', 'CC BY 2.0')),
  p('<strong>Fisioterapi.</strong> NHS menyebut fisioterapi sebagai salah satu penanganan terpenting untuk CP. Tujuannya mendorong gerakan, meningkatkan kekuatan dan mencegah otot melemah, serta mencegah otot memendek dan kehilangan rentang gerak. NINDS menyebut program peregangan, latihan beban, dan latihan kekuatan dapat mempertahankan atau meningkatkan kekuatan otot, keseimbangan, dan keterampilan gerak. Bagi anak dengan CP ataksik, latihan keseimbangan dan koordinasi biasanya menjadi bagian penting. Fisioterapis juga dapat menyarankan alat bantu jalan atau penyangga kaki bila diperlukan. Contoh latihan sederhana yang bisa dilanjutkan di rumah ada di artikel ' + a('latihan-fisioterapi-anak-di-rumah', 'latihan fisioterapi anak di rumah') + '.'),
  p('<strong>Terapi okupasi.</strong> NINDS menyebut terapi okupasi berfokus meningkatkan fungsi dan memaksimalkan mobilitas anak, dengan mencari cara baru melakukan aktivitas sehari-hari di rumah, sekolah, dan masyarakat. NHS menyebut terapis okupasi dapat memberi saran cara melakukan aktivitas dengan gerakan kompleks, seperti ke toilet atau berpakaian. Untuk anak yang kesulitan menulis atau mengancingkan baju, terapis okupasi dapat melatih keterampilan ini atau menyarankan alat yang memudahkan. Penjelasan lengkap ada di artikel ' + a('terapi-okupasi-untuk-anak-cerebral-palsy', 'terapi okupasi untuk anak cerebral palsy') + '.'),
  p('<strong>Terapi wicara.</strong> NINDS menyebut terapi wicara dan bahasa dapat meningkatkan kemampuan anak berbicara dan membantu mengatasi gangguan menelan. Terapis juga dapat mengajarkan cara berkomunikasi lain, misalnya bahasa isyarat atau alat komunikasi khusus. NHS menyebut anak kecil bisa diberi perangkat berisi simbol benda dan aktivitas sehari-hari yang ditekan untuk berkomunikasi. Pilihan perangkat semacam ini dibahas di artikel ' + a('aplikasi-komunikasi-aac-terbaik-untuk-anak', 'aplikasi komunikasi AAC untuk anak') + ', sedangkan gambaran sesi terapinya ada di artikel ' + a('terapi-wicara', 'terapi wicara') + '.'),
  p('<strong>Obat dan tindakan lain.</strong> MedlinePlus menyebut obat yang mungkin diberikan meliputi obat antikejang, suntikan toksin botulinum untuk kekakuan otot dan air liur berlebih, serta pelemas otot untuk mengurangi tremor dan kekakuan. NHS menyebut obat untuk gangguan tidur, sembelit, nyeri, dan air liur berlebih juga bisa diberikan sesuai kebutuhan. Semua obat ini hanya diberikan atas resep dan pemantauan dokter. Operasi kadang diperlukan untuk masalah tertentu seperti sendi panggul yang bergeser atau skoliosis, tetapi keputusan ini selalu dibahas bersama tim perawatan.'),
  p('MedlinePlus juga menyebut penanganan CP membutuhkan pendekatan tim yang melibatkan dokter, dokter gigi, pekerja sosial, perawat, terapis okupasi, fisioterapis, terapis wicara, dan dokter spesialis lain. Pemeriksaan gigi dianjurkan sekitar setiap 6 bulan. NHS menekankan bahwa orang dengan CP sebaiknya terus menjalani pemeriksaan rutin dengan tim perawatannya sepanjang hidup, karena masalah tulang dan sendi bisa memburuk dan memengaruhi gerakan.'),

  '<h2 id="seharihari">Mendukung anak di rumah dan sekolah</h2>',
  p('Dukungan sehari-hari menentukan seberapa banyak hasil terapi terbawa ke kehidupan nyata anak. Beberapa langkah yang bisa dilakukan orang tua, berdasarkan anjuran perawatan mandiri MedlinePlus dan saran tim terapi:'),
  ul([
    '<strong>Jaga rumah tetap aman.</strong> MedlinePlus memasukkan menjaga keamanan rumah sebagai bagian perawatan di rumah. Untuk anak yang sering kehilangan keseimbangan, singkirkan karpet yang mudah tergelincir, pasang pegangan di dekat tangga dan kamar mandi, dan beri ruang lapang untuk bergerak.',
    '<strong>Lakukan latihan yang dianjurkan terapis.</strong> MedlinePlus menyebut melakukan latihan yang direkomendasikan tenaga kesehatan sebagai bagian perawatan di rumah. Mintalah terapis menuliskan latihan keseimbangan yang aman untuk anak.',
    '<strong>Perhatikan gizi.</strong> MedlinePlus menyebut mendapatkan makanan dan gizi yang cukup sebagai bagian penting perawatan. Bila anak sering tersedak atau makan sangat lama, sampaikan kepada dokter atau terapis wicara.',
    '<strong>Beri waktu lebih.</strong> Gerakan yang butuh koordinasi tinggi membuat anak lebih lambat berpakaian, makan, atau menulis. Hindari terburu-buru dan rayakan setiap kemajuan kecil.',
    '<strong>Pilih alat yang memudahkan.</strong> Sendok bergagang tebal, pensil dengan pegangan karet, atau baju dengan perekat sebagai pengganti kancing dapat membantu anak lebih mandiri.',
  ]),
  p('Di sekolah, MedlinePlus menganjurkan anak dengan CP bersekolah di sekolah reguler kecuali bila disabilitas fisik atau perkembangan mentalnya membuat hal itu tidak memungkinkan, dan menyebut pendidikan khusus dapat membantu. Akomodasi yang bisa dibicarakan dengan guru meliputi tambahan waktu untuk menulis atau ujian, izin menjawab secara lisan atau mengetik, tempat duduk yang stabil dengan sandaran, serta jalur kelas yang bebas hambatan. Perbandingan pilihan sekolah ada di artikel ' + a('apa-perbedaan-sekolah-inklusi-dan-slb', 'perbedaan sekolah inklusi dan SLB') + '.'),
  fig(`${IMG}/cp-ataksik-foto2.webp`, 1200, 898, 'Seorang anak berhelm duduk di atas kuda poni coklat di arena berpasir, dituntun dua pendamping yang berjalan di kiri dan kanannya', 'Kegiatan berkuda terapeutik dalam sebuah pameran di Praha, Republik Ceko. Pendamping berjalan di kedua sisi untuk menjaga keseimbangan anak. Diskusikan dengan fisioterapis sebelum mencoba aktivitas fisik baru.', CM(A_FOTO2, 'karakal', 'CC BY-SA 3.0')),
  p('Aktivitas fisik dan rekreasi juga bermanfaat bagi anak dengan CP, asalkan disesuaikan kemampuan dan diawasi. NINDS menyebut terapi rekreasi sebagai salah satu bentuk penanganan yang dapat mendukung anak. Bila anak ingin mencoba olahraga atau aktivitas baru, minta saran fisioterapis tentang jenis gerakan dan pengaman yang dibutuhkan.'),
  p('Jangan lupakan kesehatan orang tua. MedlinePlus menyebut stres dan kelelahan pada orang tua dan pengasuh anak dengan CP sering terjadi, dan menganjurkan mencari dukungan dari organisasi yang khusus menangani CP. Bergabung dengan komunitas orang tua di daerah Anda dapat memberi informasi praktis sekaligus dukungan emosional. Masalah tulang belakang yang bisa menyertai CP dibahas di artikel ' + a('skoliosis-pada-anak-cerebral-palsy', 'skoliosis pada anak cerebral palsy') + '.'),
  p('Setiap anak dengan CP ataksik berbeda. Ada yang berjalan mandiri dengan sedikit goyah, ada pula yang membutuhkan alat bantu. Dengan terapi yang konsisten, lingkungan yang aman, dan dukungan sekolah, anak tetap bisa belajar, bermain, dan berkembang sesuai potensinya.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(aFaq),
];

articles.push({
  slug: 'cerebral-palsy-ataksik',
  titleTag: 'Cerebral Palsy Ataksik: Ciri-Ciri, Penyebab, Terapi | YUKA',
  metaDesc: 'Cerebral palsy ataksik: pengertian, ciri-ciri gangguan keseimbangan dan koordinasi, tanda sejak bayi, beda dengan jenis CP lain, penyebab, diagnosis, dan terapi, berdasarkan CDC, NINDS, NHS, dan MedlinePlus.',
  keywords: 'cerebral palsy ataksik ciri-ciri, cerebral palsy ataksik, cp ataksik, ataxic cerebral palsy, jenis cerebral palsy',
  ogTitle: 'Cerebral Palsy Ataksik: Ciri-Ciri dan Terapi',
  ogDesc: 'Panduan untuk orang tua: ciri CP ataksik, perbedaannya dengan jenis CP lain, penyebab, diagnosis, dan cara mendukung anak.',
  h1: 'Cerebral Palsy Ataksik: Ciri-Ciri, Penyebab, dan Terapinya',
  crumb: 'Cerebral Palsy Ataksik',
  category: 'Kesehatan',
  datePublished: '2026-12-13T08:00:00+07:00', dateModified: '2026-12-13T08:00:00+07:00',
  dateDisplay: '13 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: `${IMG}/cp-ataksik-hero.webp`, w: 1200, h: 800,
    alt: 'Seorang terapis dewasa mendampingi anak yang berdiri di lantai berwarna di ruang latihan rehabilitasi dengan treadmill di belakangnya',
    caption: 'Ruang riset Departemen Kedokteran Rehabilitasi di NIH Clinical Center, Amerika Serikat, tempat peneliti mempelajari alat bantu gerak bagi anak dengan cerebral palsy.',
    credit: `Foto: <a href="${A_HERO}" target="_blank" rel="nofollow noopener">The National Institutes of Health</a> / Wikimedia Commons, domain publik.`,
  },
  bodyHtml: aBody.join('\n'), faq: aFaq,
  related: [
    { href: '/artikel/cerebral-palsy-adalah', title: 'Cerebral Palsy', desc: 'Jenis, penyebab, dan penanganan CP.' },
    { href: '/artikel/cerebral-palsy-athetoid-adalah', title: 'Cerebral Palsy Athetoid', desc: 'Ciri dan terapi CP atetoid.' },
    { href: '/artikel/terapi-okupasi-untuk-anak-cerebral-palsy', title: 'Terapi Okupasi untuk Anak CP', desc: 'Melatih kemandirian sehari-hari.' },
  ],
  tags: ['CerebralPalsy', 'CPAtaksik', 'Fisioterapi'],
  sources: [
    { url: URL_CDC_CP, label: 'CDC: About Cerebral Palsy (definisi, jenis, tanda menurut usia, penyebab)' },
    { url: URL_NINDS_CP, label: 'NINDS: Cerebral Palsy (ciri CP ataksik, diagnosis, terapi)' },
    { url: URL_NHS_CPS, label: 'NHS: Cerebral palsy, Symptoms (gejala, kondisi penyerta, jenis)' },
    { url: URL_NHS_CPT, label: 'NHS: Cerebral palsy, Treatment (fisioterapi, terapi wicara, terapi okupasi, obat)' },
    { url: 'https://www.nhs.uk/conditions/cerebral-palsy/causes/', label: 'NHS: Cerebral palsy, Causes (penyebab dan faktor risiko)' },
    { url: URL_NHS_ATX, label: 'NHS: Ataxia (pengertian ataksia, kaitan dengan serebelum)' },
    { url: URL_MP_CP, label: 'MedlinePlus: Cerebral palsy (gejala, pemeriksaan, perawatan, prognosis)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 17 November 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter atau terapis.',
});


// ---------------------------------------------------------------------------
// Artikel 2: gangguan pica pada anak (14 Des 2026)
// Keyword: "gangguan pica pada anak" (tab Riset Keyword Batch 4, baris 144)
// ---------------------------------------------------------------------------
const URL_MP_PICA = 'https://medlineplus.gov/ency/article/001538.htm';
const URL_CC_PICA = 'https://my.clevelandclinic.org/health/diseases/22944-pica';
const URL_CDC_LEAD = 'https://www.cdc.gov/lead-prevention/about/index.html';
const DOK = 'Foto: Dokumentasi YUKA (Yayasan Ukhuwah Kaffah Amanatullah).';
const dok = (file, alt, caption) => `<figure><img src="/${file}" alt="${alt}" width="1200" height="800" loading="lazy"><figcaption>${caption}<span class="kredit">${DOK}</span></figcaption></figure>`;

const bSections = [
  ['pengertian', 'Apa itu gangguan pica'],
  ['benda', 'Benda yang sering dimakan anak dengan pica'],
  ['wajar', 'Kapan memasukkan benda ke mulut masih wajar'],
  ['penyebab', 'Penyebab dan faktor risiko pica'],
  ['abk', 'Pica pada anak autis dan disabilitas intelektual'],
  ['bahaya', 'Bahaya dan komplikasi pica'],
  ['diagnosis', 'Cara dokter memeriksa anak dengan pica'],
  ['penanganan', 'Penanganan pica pada anak'],
  ['rumah', 'Langkah orang tua di rumah dan sekolah'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const bFaq = [
  { q: 'Apa itu gangguan pica pada anak?', a: 'Pica adalah pola makan benda yang bukan makanan dan tidak bernilai gizi, seperti tanah, kertas, kapur, atau rambut. MedlinePlus menyebut pola ini harus berlangsung minimal 1 bulan untuk bisa didiagnosis sebagai pica. Cleveland Clinic menggolongkannya sebagai gangguan makan yang bersifat kompulsif, sehingga anak sulit menahan dorongannya sendiri.' },
  { q: 'Apakah anak balita yang suka memasukkan benda ke mulut pasti mengalami pica?', a: 'Tidak. Cleveland Clinic menjelaskan bahwa bayi dan anak kecil memang sering memasukkan benda ke mulut sebagai bagian perkembangan normal, dan kebiasaan ini biasanya hilang sendiri dengan cepat. Pica baru dipertimbangkan bila anak terus memakan benda bukan makanan selama minimal 1 bulan dan sudah melewati usia perkembangan ketika ia seharusnya bisa membedakan makanan dan bukan makanan.' },
  { q: 'Apa penyebab pica pada anak?', a: 'Penyebab pastinya belum diketahui. Cleveland Clinic menyebut beberapa faktor yang meningkatkan risiko, antara lain kekurangan zat besi, kalsium, atau seng, stres dan kecemasan, kondisi kesehatan mental tertentu seperti autisme dan disabilitas intelektual, serta kondisi masa kecil yang kurang mendukung. MedlinePlus juga menyebut kekurangan zat besi dan seng bisa memicu keinginan makan yang tidak biasa.' },
  { q: 'Apakah pica berbahaya?', a: 'Bisa berbahaya, tergantung benda yang dimakan. MedlinePlus menyebut komplikasinya meliputi bezoar (gumpalan benda tak tercerna di lambung), infeksi, dan keracunan timbal. Cleveland Clinic menambahkan sumbatan usus, infeksi cacing gelang dari tanah, anemia, sembelit, gangguan elektrolit, dan kerusakan gigi.' },
  { q: 'Apakah pica sering terjadi pada anak autis?', a: 'Cleveland Clinic menyebut pica cenderung terjadi pada tiga kelompok, salah satunya orang dengan kondisi tertentu seperti gangguan spektrum autisme dan disabilitas intelektual. MedlinePlus juga menyebut pica bisa berlanjut sampai remaja atau dewasa, terutama bila terjadi bersama gangguan perkembangan.' },
  { q: 'Pemeriksaan apa yang dilakukan bila anak dicurigai pica?', a: 'Tidak ada satu tes khusus untuk pica. MedlinePlus menyebut dokter dapat memeriksa kadar zat besi dan seng, tes darah untuk anemia, kadar timbal pada anak yang mungkin memakan cat atau debu cat, serta tes infeksi bila anak memakan tanah atau kotoran hewan. Cleveland Clinic menyebut pemeriksaan pencitraan seperti rontgen dapat dipakai untuk mencari sumbatan.' },
  { q: 'Bagaimana cara mengatasi pica pada anak?', a: 'MedlinePlus menyebut penanganan dimulai dengan mengatasi kekurangan gizi atau masalah medis lain seperti keracunan timbal, lalu dilanjutkan dengan pendekatan perilaku, pengaturan lingkungan, dan edukasi keluarga. Cleveland Clinic menyebut terapi perilaku dan differential reinforcement sebagai pilihan, serta pentingnya pengawasan dan menyingkirkan benda berbahaya untuk anak dengan disabilitas intelektual.' },
  { q: 'Apakah pica bisa sembuh?', a: 'Banyak kasus membaik. MedlinePlus menyebut pada banyak kasus gangguan ini berlangsung beberapa bulan lalu hilang sendiri, dan Cleveland Clinic menyebut anak biasanya tumbuh melewati pica, terutama bila diajari membedakan benda yang bisa dan tidak bisa dimakan. Pada sebagian anak, terutama yang memiliki gangguan perkembangan, pica bisa bertahan lebih lama sehingga butuh penanganan berkelanjutan.' },
];

addDiagram(`${IMG}/pica-benda.webp`, svg.cards('Benda yang sering dimakan pada pica', 'Contoh dari MedlinePlus dan Cleveland Clinic', [
  { h: 'Dari tanah', items: ['Tanah, lempung, pasir', 'Kerikil kecil', 'Abu dan arang'] },
  { h: 'Dari rumah', items: ['Kertas dan kapur', 'Sabun, bedak bayi', 'Serpihan cat dinding'] },
  { h: 'Dari tubuh dan kain', items: ['Rambut, benang, tali', 'Kain dan wol', 'Kotoran hewan'] },
  { h: 'Lainnya', items: ['Es batu', 'Cangkang telur', 'Ampas kopi, makanan hewan'] },
]));
addDiagram(`${IMG}/pica-wajar.webp`, svg.grid('Wajar atau perlu diperiksa?', 'Rangkuman dari MedlinePlus dan Cleveland Clinic', ['Situasi', 'Penjelasan', 'Langkah'], [
  ['Bayi mengeksplorasi', 'Memasukkan benda ke mulut bagian perkembangan normal', 'Awasi, singkirkan benda kecil'],
  ['Berulang minimal 1 bulan', 'Syarat waktu diagnosis pica', 'Konsultasi ke dokter anak'],
  ['Makan cat atau debu cat', 'Risiko keracunan timbal', 'Minta tes kadar timbal'],
  ['Sakit perut, kembung, mual', 'Bisa tanda sumbatan saluran cerna', 'Segera periksa ke dokter'],
], [300, 470, 338]));
addDiagram(`${IMG}/pica-langkah.webp`, svg.flow('Langkah penanganan pica', 'Disusun dari MedlinePlus dan Cleveland Clinic', [
  { h: 'Periksa medis', d: 'Cek anemia, zat besi, seng, timbal, dan infeksi sesuai benda yang dimakan.' },
  { h: 'Perbaiki gizi', d: 'Atasi kekurangan zat gizi sesuai arahan dokter sebelum terapi lain.' },
  { h: 'Atur lingkungan', d: 'Singkirkan benda yang sering dimakan dan awasi anak lebih dekat.' },
  { h: 'Terapi perilaku', d: 'Ajarkan perilaku pengganti dan beri pujian saat anak makan makanan biasa.' },
  { h: 'Edukasi keluarga', d: 'Semua pengasuh memakai cara yang sama setiap hari.' },
  { h: 'Pantau berkala', d: 'Catat frekuensi perilaku dan kontrol ke tim kesehatan.' },
]));

const bBody = [
  p('<strong>Gangguan pica pada anak</strong> adalah kebiasaan memakan benda yang bukan makanan dan tidak memiliki nilai gizi, misalnya tanah, kertas, kapur, sabun, atau rambut. ' + ext(URL_MP_PICA, 'MedlinePlus') + ' (ensiklopedia medis Perpustakaan Kedokteran Nasional Amerika Serikat) menyebut pola makan seperti ini harus berlangsung minimal 1 bulan untuk bisa disebut pica. Bergantung pada benda yang dimakan, pica bisa tidak berbahaya, tetapi bisa juga menyebabkan keracunan, infeksi, atau sumbatan saluran cerna.'),
  p('Banyak orang tua bingung membedakan pica dengan kebiasaan bayi yang suka mengemut apa saja. Orang tua anak berkebutuhan khusus juga sering bertanya apakah kebiasaan anaknya mengunyah kain atau menjilat tembok termasuk pica. Artikel ini membahas pengertian pica, benda yang sering dimakan, kapan perilaku memasukkan benda ke mulut masih wajar, penyebab, kaitannya dengan autisme dan disabilitas intelektual, bahayanya, cara dokter memeriksa, serta langkah penanganan di rumah dan sekolah.'),
  toc(bSections),

  '<h2 id="pengertian">Apa itu gangguan pica</h2>',
  p(ext(URL_CC_PICA, 'Cleveland Clinic') + ' (pusat medis akademik nirlaba di Amerika Serikat) menjelaskan pica sebagai gangguan makan ketika seseorang secara kompulsif memakan benda yang bukan makanan dan tidak memiliki nilai gizi atau manfaat. Kata kompulsif penting dipahami: anak dengan pica bukan sekadar iseng atau nakal, melainkan sulit sekali menahan dorongan itu dengan kemampuannya sendiri.'),
  p('Nama pica berasal dari nama Latin burung murai Eurasia, <em>Pica pica</em>, yang dikenal suka memakan benda-benda aneh. Cleveland Clinic mencatat bahwa sebagian besar orang dengan pica memiliki satu jenis benda favorit yang terus dimakan, misalnya selalu kertas atau selalu tanah, bukan berganti-ganti benda setiap hari.'),
  p('MedlinePlus menyebut pica lebih sering terlihat pada anak kecil dibanding orang dewasa. Menurut MedlinePlus, hingga sepertiga anak usia 1 sampai 6 tahun menunjukkan perilaku makan seperti ini. Pica juga dapat muncul selama kehamilan dan pada orang dewasa yang menyukai tekstur tertentu di mulut. Cleveland Clinic menyebut tiga kelompok yang paling sering mengalaminya: anak kecil, terutama di bawah 6 tahun; perempuan hamil; dan orang dengan kondisi tertentu seperti gangguan spektrum autisme, disabilitas intelektual, atau skizofrenia.'),
  p('Seberapa banyak anak yang benar-benar mengalami pica belum diketahui dengan pasti. Cleveland Clinic menjelaskan beberapa alasannya: penelitian tidak selalu memakai definisi yang sama, banyak keluarga tidak menceritakan perilaku ini kepada dokter, dan tenaga kesehatan juga sering melewatkannya. Karena itu, orang tua memegang peran besar untuk mengenali dan melaporkan kebiasaan anak sejak awal.'),

  '<h2 id="benda">Benda yang sering dimakan anak dengan pica</h2>',
  p('Benda yang dimakan pada pica sangat beragam. MedlinePlus memberi contoh kotoran hewan, lempung, tanah, gumpalan rambut, es, cat, dan pasir. Cleveland Clinic memberikan daftar yang lebih panjang: abu, bedak bayi, kapur, arang, lempung dan tanah, ampas kopi, cangkang telur, kotoran hewan, rambut, benang dan tali, es, kanji cucian, serpihan cat, kertas, kerikil, makanan hewan peliharaan, sabun, serta wol atau kain.'),
  diag(`${IMG}/pica-benda.webp`, 'Diagram empat kelompok benda yang sering dimakan pada pica: dari tanah, dari rumah, dari tubuh dan kain, dan lainnya', 'Contoh benda yang sering dimakan anak dengan pica menurut MedlinePlus dan Cleveland Clinic. Risiko kesehatannya berbeda untuk tiap jenis benda.'),
  p('Beberapa jenis pica punya nama khusus. Memakan tanah atau lempung disebut geofagia. MedlinePlus mencatat belum jelas berapa banyak anak dengan pica yang sengaja memakan tanah. Memakan rambut disebut trikofagia, dan Cleveland Clinic menjelaskan bahwa rambut yang tertelan bisa tersangkut di saluran cerna lalu menyebabkan sumbatan, robekan, atau kerusakan lain walaupun rambut sendiri tidak beracun.'),
  p('Setiap jenis benda membawa risiko yang berbeda. Tabel berikut merangkum contoh benda dan risiko yang disebut sumber resmi, sehingga orang tua bisa memperkirakan seberapa mendesak anak perlu diperiksa.'),
  table('Contoh benda pada pica dan risikonya', ['Benda yang dimakan', 'Risiko utama', 'Sumber'], [
    ['Serpihan cat atau debu cat lama', 'Keracunan timbal yang dapat mengganggu perkembangan dan belajar', 'MedlinePlus, CDC'],
    ['Tanah, lempung, pasir', 'Infeksi parasit dari tanah, misalnya cacing gelang', 'Cleveland Clinic'],
    ['Kotoran hewan', 'Infeksi kuman dan parasit', 'Cleveland Clinic, MedlinePlus'],
    ['Rambut, benang, kain', 'Gumpalan di lambung (bezoar) dan sumbatan usus', 'Cleveland Clinic, MedlinePlus'],
    ['Benda keras seperti kerikil', 'Kerusakan gigi dan sumbatan saluran cerna', 'Cleveland Clinic'],
    ['Es batu', 'Umumnya tidak berbahaya, tetapi bisa menandakan kekurangan gizi', 'Cleveland Clinic'],
  ]),
  p('Perlu dicatat, kebiasaan mengunyah es pada perempuan hamil disebut Cleveland Clinic sebagai bentuk pica yang umum dan tidak berbahaya. Namun bila keinginan itu sangat kuat, dokter biasanya tetap memeriksa kemungkinan kekurangan zat gizi.'),

  '<h2 id="wajar">Kapan memasukkan benda ke mulut masih wajar</h2>',
  p('Bayi dan balita memang belajar mengenal dunia lewat mulut. Cleveland Clinic menjelaskan bahwa bayi dan anak kecil sering memasukkan benda ke mulut sebagai bagian dari perkembangan normal, dan kebiasaan ini biasanya hilang sendiri dengan cepat. Karena itu, bayi 9 bulan yang mengemut mainan atau mencicipi pasir di taman belum tentu mengalami pica.'),
  p('Cleveland Clinic merinci empat kriteria yang dipakai untuk mendiagnosis pica. Pertama, perilaku memakan benda bukan makanan berlangsung terus-menerus selama minimal 1 bulan. Kedua, perkembangan mental orang tersebut sudah melewati tahap ketika ia seharusnya tahu bahwa benda itu bukan makanan. Ketiga, tidak ada latar belakang budaya atau sosial yang menjelaskan perilaku itu. Keempat, perilaku itu bukan semata akibat kondisi medis atau kesehatan mental lain.'),
  p('Kriteria keempat punya pengecualian penting. Cleveland Clinic menyebut bahwa bila pica terjadi bersama kondisi lain, misalnya disabilitas intelektual, diagnosis pica tetap ditegakkan bila perilakunya cukup berat sehingga menimbulkan masalah kesehatan atau memerlukan penanganan khusus. Inilah sebabnya pica sering dibahas pada anak berkebutuhan khusus.'),
  diag(`${IMG}/pica-wajar.webp`, 'Tabel visual empat situasi: bayi mengeksplorasi, perilaku berulang minimal satu bulan, makan cat, dan sakit perut, beserta langkah yang dianjurkan', 'Panduan singkat membedakan perilaku wajar dan tanda yang perlu diperiksa. Ini bukan alat diagnosis.'),
  p('Tanda yang membuat orang tua sebaiknya berkonsultasi ke dokter antara lain anak yang sudah lebih besar terus mencari benda tertentu untuk dimakan, anak menyembunyikan kebiasaan itu, anak tetap melakukannya walaupun sudah dilarang berkali-kali, atau muncul keluhan seperti sakit perut, kembung, mual, sembelit, dan lemas. MedlinePlus menganjurkan orang tua menghubungi tenaga kesehatan bila melihat anak memakan benda yang bukan makanan.'),
  p('Pemantauan tumbuh kembang membantu dokter menilai apakah perilaku anak sesuai usianya. Panduan pemantauan ada di artikel ' + a('langkah-langkah-deteksi-dini-tumbuh-kembang-anak', 'langkah-langkah deteksi dini tumbuh kembang anak') + '. Bila ada keterlambatan lain, pemeriksaan sebaiknya dilakukan menyeluruh, tidak hanya fokus pada perilaku makan.'),

  '<h2 id="penyebab">Penyebab dan faktor risiko pica</h2>',
  p('Cleveland Clinic menyatakan para ahli belum mengetahui secara pasti mengapa pica terjadi. Yang sudah diketahui adalah sejumlah faktor yang meningkatkan risikonya. Memahami faktor ini membantu orang tua dan dokter mencari pemicu yang bisa diperbaiki.'),
  ul([
    '<strong>Kekurangan zat gizi.</strong> Cleveland Clinic menyebut kekurangan zat besi (anemia), kalsium, dan seng sebagai alasan yang paling sering. MedlinePlus juga menyebut kekurangan zat besi dan seng dapat memicu keinginan makan yang tidak biasa.',
    '<strong>Stres atau kecemasan.</strong> Menurut Cleveland Clinic, pica bisa menjadi pelampiasan atau cara seseorang menghadapi stres dan kecemasan.',
    '<strong>Kondisi masa kecil yang kurang mendukung.</strong> Cleveland Clinic mencatat pica lebih sering pada anak yang hidup dalam kondisi sosial ekonomi rendah, walaupun alasannya belum diketahui. Kemungkinan penjelasannya antara lain cara anak menghadapi pengabaian atau perilaku mencari perhatian.',
    '<strong>Kondisi kesehatan mental dan perkembangan.</strong> Termasuk kondisi bawaan sejak lahir dan kelainan genetik. Autisme dan disabilitas intelektual dibahas khusus di bagian berikutnya.',
    '<strong>Kondisi medis lain.</strong> Cleveland Clinic menyebut kehamilan dan anemia sel sabit sebagai kondisi yang berkaitan dengan pica.',
    '<strong>Kebiasaan budaya.</strong> Di beberapa tempat, memakan tanah atau lempung adalah praktik yang diterima secara budaya. Cleveland Clinic menegaskan perilaku yang dilakukan karena alasan budaya tidak didiagnosis sebagai pica karena orang tersebut tetap bisa mengendalikannya.',
  ]),
  p('Hubungan antara gizi dan pica berjalan dua arah. Kekurangan zat besi dapat memicu keinginan memakan benda tertentu, sementara pica juga dapat menyebabkan anemia, misalnya bila anak terinfeksi cacing dari tanah yang dimakannya. Karena itu dokter biasanya memeriksa darah sebelum menyimpulkan penyebabnya.'),
  p('Gizi seimbang sejak dini membantu mencegah sebagian pemicu. MedlinePlus menyebut tidak ada cara pencegahan khusus untuk pica, tetapi mendapatkan gizi yang cukup dapat membantu. Melibatkan anak dalam menyiapkan makanan sehari-hari juga bisa menjadi cara mengenalkan mana benda yang boleh dimakan dan mana yang tidak.'),
  dok('Dokumentasi/artikel/gangguan-pica-pada-anak-foto-yuka-1206-2.webp', 'Beberapa siswa duduk di lantai sambil memotong sayuran hijau ke dalam baskom dan piring', 'Suasana kegiatan memasak di YUKA: siswa memotong sayuran bersama. Kegiatan seperti ini mengenalkan anak pada bahan makanan yang aman dimakan.'),

  '<h2 id="abk">Pica pada anak autis dan disabilitas intelektual</h2>',
  p('Cleveland Clinic menyebut orang dengan gangguan spektrum autisme dan disabilitas intelektual sebagai salah satu kelompok yang paling sering mengalami pica. MedlinePlus menambahkan bahwa pica pada sebagian orang dapat berlanjut hingga remaja atau dewasa, terutama bila terjadi bersama gangguan perkembangan. Artinya, pada anak berkebutuhan khusus, orang tua tidak bisa hanya menunggu anak tumbuh melewati kebiasaan ini.'),
  p('Pada anak autis, perilaku memasukkan benda ke mulut kadang berkaitan dengan kebutuhan sensorik, misalnya mencari tekstur atau sensasi tertentu di mulut. MedlinePlus menyebut pica bisa terjadi pada orang yang menyukai tekstur tertentu di mulut. Penjelasan tentang kebutuhan sensorik anak ada di artikel ' + a('gangguan-pemrosesan-sensorik', 'gangguan pemrosesan sensorik') + ' dan ' + a('sensori-integrasi', 'sensori integrasi') + '. Terapis okupasi dapat membantu mencari alternatif yang aman, misalnya mainan kunyah yang memang dirancang untuk digigit.'),
  p('Pada anak dengan disabilitas intelektual, kemampuan membedakan makanan dan bukan makanan bisa berkembang lebih lambat. Cleveland Clinic menekankan bahwa untuk anak dengan disabilitas intelektual atau masalah lain yang menghambat proses belajar, menyingkirkan benda bermasalah dan pengawasan sama-sama sangat penting. Pengertian dan ciri disabilitas intelektual dibahas di artikel ' + a('disabilitas-intelektual-adalah', 'disabilitas intelektual adalah') + '.'),
  p('Anak berkebutuhan khusus juga sering memiliki masalah makan lain, seperti sangat pilih-pilih makanan atau menolak tekstur tertentu. Bila pilihan makanannya sangat sempit, risiko kekurangan zat gizi meningkat dan bisa ikut memperkuat pica. Pembahasan masalah makan yang lebih luas ada di artikel ' + a('gangguan-makan-anak-abk', 'gangguan makan anak ABK') + ' dan ' + a('cara-mengatasi-picky-eater-anak-autis', 'cara mengatasi picky eater anak autis') + '.'),
  p('Satu hal yang perlu diingat: tidak semua anak autis atau anak dengan disabilitas intelektual mengalami pica. Setiap anak perlu dinilai sendiri-sendiri, dengan memperhatikan benda apa yang dimakan, seberapa sering, dalam situasi apa, dan apa dampaknya bagi kesehatan anak.'),

  '<h2 id="bahaya">Bahaya dan komplikasi pica</h2>',
  p('Bahaya pica sangat bergantung pada benda yang dimakan dan jumlahnya. ' + ext(URL_MP_PICA, 'MedlinePlus') + ' menyebut tiga komplikasi utama: bezoar, yaitu gumpalan benda yang tidak bisa dicerna dan tertahan di dalam tubuh, paling sering di lambung; infeksi; dan keracunan timbal. MedlinePlus juga menyebut gejala yang mungkin muncul, seperti nyeri perut, mual, dan kembung akibat sumbatan di lambung atau usus, rasa lelah, serta masalah perilaku dan sekolah yang bisa menjadi tanda keracunan timbal atau kurang gizi.'),
  p('Cleveland Clinic menyebut daftar kondisi lain yang dapat timbul akibat pica: anemia, infeksi cacing gelang (askariasis), sembelit, ketidakseimbangan elektrolit, gangguan irama jantung, keracunan timbal, serta sumbatan usus halus dan usus besar. Pica juga dapat merusak gigi, terutama bila benda yang dimakan keras. Masalah gigi pada anak berkebutuhan khusus dibahas di artikel ' + a('cara-membawa-anak-autis-ke-dokter-gigi', 'cara membawa anak autis ke dokter gigi') + '.'),
  p('Keracunan timbal patut mendapat perhatian khusus. ' + ext(URL_CDC_LEAD, 'CDC') + ' (Pusat Pengendalian dan Pencegahan Penyakit Amerika Serikat) menyatakan tidak ada kadar timbal dalam darah anak yang dianggap aman, dan kadar rendah pun dikaitkan dengan keterlambatan perkembangan, kesulitan belajar, dan masalah perilaku. CDC menyebut anak di bawah 6 tahun lebih mudah terpapar karena kebiasaan memasukkan tangan dan benda ke mulut, dan dampak keracunan timbal bisa permanen. Sumber timbal yang disebut CDC antara lain serpihan cat timbal dan debu yang mengandung timbal.'),
  p('Infeksi juga perlu diwaspadai. Cleveland Clinic menjelaskan bahwa parasit yang hidup di tanah dapat menginfeksi orang yang memakan tanah atau lempung, dan kotoran hewan, terutama kotoran hewan peliharaan, bisa mengandung parasit dan kuman lain. Gejala cacingan dan anemia sering muncul perlahan, sehingga pemeriksaan berkala penting bagi anak yang sering memakan tanah.'),
  p('Ada pula dampak emosional. Cleveland Clinic mencatat orang dengan pica sering merasa malu, sehingga enggan mencari pertolongan atau menceritakannya kepada dokter. Pada anak yang lebih besar, sikap orang tua yang tenang dan tidak mempermalukan akan membuat anak lebih terbuka.'),

  '<h2 id="diagnosis">Cara dokter memeriksa anak dengan pica</h2>',
  p('MedlinePlus menegaskan tidak ada satu tes tunggal untuk pica. Diagnosis ditegakkan dari cerita orang tua, pengamatan perilaku anak, dan kriteria waktu minimal 1 bulan. Pemeriksaan penunjang dilakukan terutama untuk mencari penyebab yang bisa diobati dan komplikasi yang sudah terjadi.'),
  ul([
    '<strong>Tes darah untuk zat gizi.</strong> MedlinePlus menyebut dokter dapat memeriksa kadar zat besi dan seng dalam darah, serta tes untuk anemia.',
    '<strong>Tes kadar timbal.</strong> Menurut MedlinePlus, kadar timbal harus selalu diperiksa pada anak yang mungkin memakan cat atau benda yang dilapisi debu cat timbal.',
    '<strong>Tes infeksi.</strong> MedlinePlus menyebut dokter dapat memeriksa infeksi bila anak memakan tanah yang terkontaminasi atau kotoran hewan. Cleveland Clinic menyebut pemeriksaan darah, urine, dan tinja dipakai untuk mencari infeksi, keracunan, dan gangguan elektrolit.',
    '<strong>Pemeriksaan pencitraan.</strong> Cleveland Clinic menyebut rontgen, CT scan, MRI, atau USG dapat dipakai untuk mencari sumbatan atau kerusakan di dalam tubuh.',
    '<strong>Pemeriksaan jantung.</strong> Cleveland Clinic memberi contoh elektrokardiogram (EKG) untuk melihat gangguan irama jantung yang bisa muncul akibat ketidakseimbangan elektrolit.',
  ]),
  p('Sebelum ke dokter, catat benda apa yang dimakan anak, sejak kapan, seberapa sering, dan pada situasi apa, misalnya saat bosan, saat cemas, atau saat tidak diawasi. Bawa contoh bendanya bila memungkinkan. Catatan sederhana ini sangat membantu dokter menentukan pemeriksaan yang diperlukan. Di Indonesia, langkah awal bisa dimulai dari dokter umum di puskesmas atau dokter anak, yang kemudian dapat merujuk ke psikolog, psikiater anak, atau dokter spesialis lain sesuai kebutuhan. Informasi layanan tumbuh kembang di sekitar Yogyakarta ada di artikel ' + a('klinik-tumbuh-kembang-anak-yogyakarta', 'klinik tumbuh kembang anak Yogyakarta') + '.'),

  '<h2 id="penanganan">Penanganan pica pada anak</h2>',
  p('MedlinePlus menyebut penanganan pica harus terlebih dahulu mengatasi kekurangan zat gizi atau masalah medis lain, seperti keracunan timbal. Setelah itu, penanganan melibatkan perilaku, lingkungan, dan edukasi keluarga. Pendekatan ini masuk akal: bila pemicunya kekurangan zat besi, terapi perilaku saja tidak akan cukup.'),
  diag(`${IMG}/pica-langkah.webp`, 'Diagram alur enam langkah penanganan pica: periksa medis, perbaiki gizi, atur lingkungan, terapi perilaku, edukasi keluarga, dan pantau berkala', 'Enam langkah penanganan pica yang disusun dari MedlinePlus dan Cleveland Clinic. Urutan dan detailnya ditentukan bersama tim kesehatan.'),
  p('<strong>Terapi perilaku.</strong> Cleveland Clinic menyebut terapi sebagai bentuk penanganan utama pica. Pilihannya antara lain terapi perilaku yang mengajarkan cara mengatasi dorongan dan strategi mengubah kebiasaan, serta <em>differential reinforcement</em>, yaitu mengarahkan anak pada perilaku dan kegiatan lain sebagai pengganti. MedlinePlus menyebut satu bentuk terapi mengaitkan perilaku pica dengan konsekuensi ringan, lalu memberi penghargaan saat anak memakan makanan biasa. Penerapan prinsip penguatan perilaku pada anak dibahas di artikel ' + a('terapi-aba', 'terapi ABA') + ' dan ' + a('token-economy-untuk-anak-abk', 'token economy untuk anak ABK') + '.'),
  p('<strong>Pengaturan lingkungan.</strong> Menyingkirkan benda yang sering dimakan adalah langkah paling praktis. Simpan sabun, kapur, kertas, dan bahan kimia di tempat tertutup, perbaiki dinding yang catnya mengelupas, dan bersihkan rambut serta benang yang tercecer. Cleveland Clinic menekankan pengawasan dan penghapusan benda bermasalah sebagai hal yang sangat penting untuk anak dengan disabilitas intelektual.'),
  p('<strong>Edukasi keluarga.</strong> Semua orang yang mengasuh anak, termasuk kakek nenek, pengasuh, dan guru, perlu memakai cara yang sama. Bila satu orang memarahi dan orang lain membiarkan, anak akan bingung dan perilakunya sulit berubah.'),
  p('<strong>Obat.</strong> MedlinePlus menyebut obat dapat membantu mengurangi perilaku makan yang tidak normal bila pica merupakan bagian dari gangguan perkembangan seperti disabilitas intelektual. Cleveland Clinic menyebut hanya sedikit obat yang kemungkinan membantu, dan efek sampingnya membuat obat jarang dipakai luas. Keputusan pemberian obat sepenuhnya ada di tangan dokter.'),
  p('Keberhasilan penanganan berbeda pada tiap anak. MedlinePlus menyebut pada banyak kasus gangguan ini berlangsung beberapa bulan lalu hilang sendiri, tetapi bisa berlanjut sampai remaja atau dewasa, terutama pada anak dengan gangguan perkembangan. Cleveland Clinic menyebut anak biasanya tumbuh melewati pica, terutama bila diajari membedakan benda yang bisa dan tidak bisa dimakan.'),

  '<h2 id="rumah">Langkah orang tua di rumah dan sekolah</h2>',
  p('Dukungan sehari-hari menentukan apakah hasil terapi bertahan. Berikut langkah praktis yang bisa dilakukan orang tua dan guru, disusun dari prinsip penanganan MedlinePlus dan Cleveland Clinic:'),
  ul([
    '<strong>Amati polanya.</strong> Catat kapan anak paling sering memakan benda bukan makanan. Bila terjadi saat bosan, siapkan kegiatan yang menyibukkan tangan dan mulut dengan aman.',
    '<strong>Sediakan pengganti yang aman.</strong> Untuk anak yang mencari sensasi mengunyah, tanyakan kepada terapis okupasi tentang mainan kunyah atau camilan bertekstur renyah yang aman.',
    '<strong>Ajarkan dengan gambar.</strong> Gunakan kartu bergambar "boleh dimakan" dan "tidak boleh dimakan". Cara membuat jadwal dan alat bantu visual ada di artikel ' + a('cara-membuat-jadwal-visual-untuk-anak-autis', 'cara membuat jadwal visual untuk anak autis') + '.',
    '<strong>Beri pujian yang spesifik.</strong> Puji anak saat ia membuang benda ke tempat sampah atau memilih camilan biasa. Pujian yang tepat waktu lebih efektif daripada omelan.',
    '<strong>Jaga kebersihan tangan dan kuku.</strong> Cuci tangan setelah bermain di luar, terutama bagi anak yang sering memakan tanah, untuk mengurangi risiko infeksi.',
    '<strong>Tetap tenang.</strong> Hindari mempermalukan anak di depan orang lain. Cleveland Clinic mencatat rasa malu membuat orang dengan pica enggan terbuka.',
  ]),
  p('Di sekolah, sampaikan kepada guru benda apa yang biasa dimakan anak, agar kelas bisa menyimpan kapur, lem, plastisin, atau kertas bekas dengan lebih aman. Guru pendamping juga dapat mengarahkan anak ke kegiatan lain saat terlihat tanda-tanda akan memasukkan benda ke mulut. Kerja sama rumah dan sekolah sangat penting, seperti dibahas di artikel ' + a('tips-mendampingi-anak-autis', 'tips mendampingi anak autis') + '.'),
  p('Segera bawa anak ke fasilitas kesehatan bila ia memakan benda yang mungkin beracun, mengeluh sakit perut hebat, muntah berulang, perut membesar dan keras, tidak bisa buang air besar, atau tampak sangat lemas. Kondisi seperti ini bisa menandakan keracunan atau sumbatan yang perlu ditangani cepat.'),
  p('Pica bukan tanda anak nakal atau orang tua gagal mendidik. Dengan pemeriksaan yang tepat, perbaikan gizi, lingkungan yang aman, dan terapi perilaku yang konsisten, banyak anak dapat mengurangi bahkan berhenti dari kebiasaan ini.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(bFaq),
];

articles.push({
  slug: 'gangguan-pica-pada-anak',
  titleTag: 'Gangguan Pica pada Anak: Ciri, Penyebab, Bahaya | YUKA',
  metaDesc: 'Gangguan pica pada anak: pengertian, benda yang sering dimakan, kapan masih wajar, penyebab, kaitan dengan autisme, bahaya keracunan timbal, pemeriksaan, dan penanganannya, berdasarkan MedlinePlus, Cleveland Clinic, dan CDC.',
  keywords: 'gangguan pica pada anak, pica pada anak, pica adalah, anak suka makan tanah, pica anak autis',
  ogTitle: 'Gangguan Pica pada Anak: Ciri, Penyebab, dan Penanganan',
  ogDesc: 'Panduan untuk orang tua: mengenali pica, bahayanya, pemeriksaan dokter, dan cara menanganinya di rumah dan sekolah.',
  h1: 'Gangguan Pica pada Anak: Ciri, Penyebab, Bahaya, dan Cara Mengatasinya',
  crumb: 'Gangguan Pica pada Anak',
  category: 'Kesehatan',
  datePublished: '2026-12-14T08:00:00+07:00', dateModified: '2026-12-14T08:00:00+07:00',
  dateDisplay: '14 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: 'Dokumentasi/artikel/gangguan-pica-pada-anak-foto-yuka-1206.webp', w: 1200, h: 800,
    alt: 'Anak-anak dan pendamping duduk melingkar di lantai rumah sambil memegang mangkuk dalam kegiatan bersama',
    caption: 'Suasana kegiatan makan dan memasak bersama di YUKA. Foto ini dokumentasi kegiatan, bukan gambaran anak dengan pica.',
    credit: DOK,
  },
  bodyHtml: bBody.join('\n'), faq: bFaq,
  related: [
    { href: '/artikel/gangguan-makan-anak-abk', title: 'Gangguan Makan Anak ABK', desc: 'Tanda, penyebab, dan penanganan.' },
    { href: '/artikel/gangguan-pemrosesan-sensorik', title: 'Gangguan Pemrosesan Sensorik', desc: 'Kebutuhan sensorik anak.' },
    { href: '/artikel/cara-mengatasi-picky-eater-anak-autis', title: 'Picky Eater pada Anak Autis', desc: 'Cara memperluas pilihan makanan.' },
  ],
  tags: ['Pica', 'GangguanMakan', 'Autisme'],
  sources: [
    { url: URL_MP_PICA, label: 'MedlinePlus: Pica (definisi, gejala, pemeriksaan, penanganan, komplikasi)' },
    { url: URL_CC_PICA, label: 'Cleveland Clinic: Pica (kelompok berisiko, benda yang dimakan, penyebab, kriteria diagnosis, terapi)' },
    { url: URL_CDC_LEAD, label: 'CDC: About Childhood Lead Poisoning Prevention (bahaya timbal pada anak)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter.',
});


// ---------------------------------------------------------------------------
// Artikel 3: echolalia anak autis (15 Des 2026)
// Keyword: "echolalia anak autis" (tab Riset Keyword Batch 4, baris 136)
// ---------------------------------------------------------------------------
const URL_CC_ECHO = 'https://my.clevelandclinic.org/health/symptoms/echolalia';
const URL_NIDCD_ASD = 'https://www.nidcd.nih.gov/health/autism-spectrum-disorder-communication-problems-children';
const URL_CDC_ASD = 'https://www.cdc.gov/autism/signs-symptoms/index.html';

const cSections = [
  ['pengertian', 'Apa itu echolalia'],
  ['jenis', 'Jenis-jenis echolalia'],
  ['normal', 'Echolalia pada balita: kapan masih normal'],
  ['autis', 'Echolalia pada anak autis'],
  ['fungsi', 'Mengapa anak mengulang kata: fungsi echolalia'],
  ['periksa', 'Kapan perlu ke dokter atau terapis'],
  ['terapi', 'Terapi dan penanganan echolalia'],
  ['respons', 'Cara merespons echolalia di rumah dan sekolah'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const cFaq = [
  { q: 'Apa itu echolalia pada anak autis?', a: 'Echolalia adalah kebiasaan mengulang kata atau frasa yang diucapkan orang lain. CDC mencantumkan mengulang kata atau frasa berulang kali sebagai salah satu tanda autisme, dan Cleveland Clinic menyebut sekitar 75 persen orang yang didiagnosis autisme mengalami echolalia.' },
  { q: 'Apakah echolalia selalu berarti anak autis?', a: 'Tidak. Cleveland Clinic menjelaskan bahwa mengulang ucapan adalah bagian normal perkembangan bahasa dan biasanya membaik atau hilang pada usia 3 tahun. Echolalia juga bisa muncul pada kondisi lain seperti ADHD, keterlambatan perkembangan, sindrom Tourette, atau stres dan kecemasan. Diagnosis autisme memerlukan pemeriksaan menyeluruh oleh tenaga profesional.' },
  { q: 'Apa beda echolalia langsung dan tertunda?', a: 'Menurut NIDCD dan Cleveland Clinic, echolalia langsung terjadi ketika anak segera mengulang kata yang baru diucapkan orang lain, misalnya menjawab pertanyaan dengan mengulang pertanyaan yang sama. Echolalia tertunda terjadi ketika anak mengulang kata yang didengarnya beberapa waktu sebelumnya, misalnya kalimat dari televisi atau ucapan orang tua kemarin.' },
  { q: 'Kapan echolalia perlu diperiksakan?', a: 'Cleveland Clinic menganjurkan menghubungi tenaga kesehatan bila echolalia masih berlanjut setelah anak berusia 3 tahun, atau bila anak sudah bisa berkomunikasi dengan baik lalu kembali ke echolalia. Echolalia yang disertai tanda lain seperti kurang kontak mata, tidak merespons nama, atau keterlambatan bicara juga perlu diperiksa.' },
  { q: 'Apakah echolalia harus dihentikan?', a: 'Tujuan penanganan bukan sekadar menghentikan pengulangan. Cleveland Clinic menyebut tujuan terapi adalah mencari tahu alasan pengulangan, memahami maknanya, dan merespons dengan cara yang membantu komunikasi yang jelas. Bagi banyak anak, echolalia adalah cara mereka berkomunikasi, sehingga orang dewasa perlu memahaminya lebih dulu.' },
  { q: 'Terapi apa yang membantu anak dengan echolalia?', a: 'Cleveland Clinic menyebut terapi wicara, terapi musik, dan terapi perilaku kognitif sebagai pilihan, dengan tim yang bisa meliputi spesialis tumbuh kembang, terapis wicara, psikolog, dan guru pendidikan khusus. NIDCD menyebut terapis wicara akan mengevaluasi kemampuan komunikasi anak secara menyeluruh lalu menyusun program yang sesuai.' },
  { q: 'Bagaimana cara merespons anak yang mengulang pertanyaan?', a: 'Cleveland Clinic menyarankan mengamati perilaku dan bahasa tubuh anak, mendengarkan kata dan nada yang diulang, menunggu giliran tanpa memotong, lalu merespons dengan positif. Contohnya, bila anak menjawab tawaran mainan dengan "mainan, mainan" sambil menunjuk, orang tua bisa mencontohkan kalimat yang tepat seperti "Iya, aku mau mainan" lalu memberikan mainannya.' },
  { q: 'Apakah echolalia bisa hilang?', a: 'Pada balita, Cleveland Clinic menyebut echolalia biasanya membaik atau hilang pada usia 3 tahun, walaupun sebagian anak butuh waktu lebih lama. Pada anak autis, perkembangannya berbeda-beda. NIDCD menyebut program yang dimulai sejak dini, terstruktur, dan melibatkan keluarga membantu anak mengembangkan kemampuan komunikasi.' },
];

addDiagram(`${IMG}/echolalia-jenis.webp`, svg.cards('Jenis-jenis echolalia', 'Pengelompokan menurut Cleveland Clinic dan NIDCD', [
  { h: 'Langsung', items: ['Mengulang segera', 'Contoh: ditanya "mau minum?"', 'menjawab "mau minum?"'] },
  { h: 'Tertunda', items: ['Mengulang kalimat lama', 'Dari TV, lagu, atau orang tua', 'Bisa jam atau hari kemudian'] },
  { h: 'Komunikatif', items: ['Ada maksud dalam percakapan', 'Misalnya meminta sesuatu', 'Lawan: semi-komunikatif'] },
  { h: 'Persis atau diubah', items: ['Persis sama dengan aslinya', 'Atau nada diubah sedikit', 'Tanda anak mulai mengolah'] },
]));
addDiagram(`${IMG}/echolalia-respons.webp`, svg.flow('Cara merespons echolalia', 'Disusun dari saran Cleveland Clinic', [
  { h: 'Amati', d: 'Lihat bahasa tubuh anak: menunjuk, memegang, atau melihat sesuatu.' },
  { h: 'Dengarkan', d: 'Perhatikan kata yang diulang dan nadanya, senang, kesal, atau bertanya.' },
  { h: 'Tunggu', d: 'Beri waktu, jangan memotong saat anak sedang berbicara.' },
  { h: 'Tafsirkan', d: 'Perkirakan maksud anak dari kata, nada, dan situasi.' },
  { h: 'Contohkan', d: 'Ucapkan kalimat yang tepat dari sudut pandang anak, misalnya "Aku mau minum".' },
  { h: 'Tanggapi', d: 'Penuhi permintaan dan beri respons positif tanpa menyalahkan.' },
]));
addDiagram(`${IMG}/echolalia-periksa.webp`, svg.grid('Echolalia: normal atau perlu diperiksa?', 'Rangkuman dari Cleveland Clinic, CDC, dan NIDCD', ['Situasi', 'Artinya', 'Langkah'], [
  ['Balita mengulang kata baru', 'Bagian normal belajar bicara', 'Ajak bicara dan beri contoh'],
  ['Masih berlanjut setelah 3 tahun', 'Perlu dicari penyebabnya', 'Konsultasi tenaga kesehatan'],
  ['Kemampuan bicara mundur', 'Tanda yang perlu perhatian', 'Segera periksakan'],
  ['Disertai tanda autisme lain', 'Perlu evaluasi perkembangan', 'Rujuk dokter tumbuh kembang'],
], [340, 400, 368]));

const cBody = [
  p('<strong>Echolalia pada anak autis</strong> adalah kebiasaan mengulang kata, frasa, atau kalimat yang diucapkan orang lain, baik segera setelah mendengarnya maupun beberapa waktu kemudian. ' + ext(URL_CDC_ASD, 'CDC') + ' (Pusat Pengendalian dan Pencegahan Penyakit Amerika Serikat) mencantumkan perilaku mengulang kata atau frasa berulang kali, yang disebut echolalia, sebagai salah satu tanda autisme. ' + ext(URL_CC_ECHO, 'Cleveland Clinic') + ' menyebut sekitar 75 persen orang yang didiagnosis gangguan spektrum autisme mengalami echolalia.'),
  p('Banyak orang tua bingung saat anaknya menjawab pertanyaan "Mau makan?" dengan "Mau makan?" juga, atau tiba-tiba menirukan iklan televisi kata per kata. Apakah itu tanda bahaya, atau justru tanda anak sedang belajar bicara? Artikel ini membahas pengertian echolalia, jenis-jenisnya, kapan masih normal pada balita, kaitannya dengan autisme, fungsi echolalia bagi anak, kapan perlu diperiksa, pilihan terapi, dan cara meresponsnya di rumah dan sekolah.'),
  toc(cSections),

  '<h2 id="pengertian">Apa itu echolalia</h2>',
  p('Cleveland Clinic mendefinisikan echolalia, yang juga disebut echophrasia, sebagai tindakan mengulang apa yang diucapkan orang lain. Yang diulang bisa berupa kata atau frasa. Menurut Cleveland Clinic, perilaku ini terjadi secara otomatis dan tidak disengaja. Echolalia umum ditemukan pada balita yang sedang belajar berbicara dan pada orang yang didiagnosis gangguan spektrum autisme.'),
  p(ext(URL_NIDCD_ASD, 'NIDCD') + ' (Institut Nasional Ketulian dan Gangguan Komunikasi lainnya, Amerika Serikat) memasukkan echolalia ke dalam pola bahasa yang berulang atau kaku yang sering ditemukan pada anak autis. NIDCD menjelaskan bahwa anak autis yang bisa berbicara terkadang mengucapkan hal yang tidak berhubungan dengan percakapan, atau terus mengulang kata yang pernah didengarnya. Sebagian anak juga mengulang apa yang mereka dengar dari acara televisi atau iklan.'),
  p('Istilah echolalia berasal dari kata Yunani yang berarti gema. Gambarannya memang mirip gema: kata yang masuk ke telinga anak keluar lagi dari mulutnya. Bedanya, pada banyak anak, gema itu bukan sekadar bunyi kosong. Seperti dibahas di bawah, echolalia sering membawa maksud tertentu yang bisa dipahami bila orang dewasa memperhatikan konteksnya.'),
  p('Para peneliti belum mengetahui dengan pasti mengapa echolalia terjadi. Cleveland Clinic menyebut beberapa teori yang berkaitan dengan fungsi lobus frontal otak, bagian otak yang mengatur pikiran, gerakan, dan memori. Teori-teori ini masih terus diteliti, sehingga orang tua tidak perlu mencari satu penyebab tunggal untuk anaknya.'),

  '<h2 id="jenis">Jenis-jenis echolalia</h2>',
  p('Tenaga kesehatan mengelompokkan echolalia dengan beberapa cara. Memahami jenisnya membantu orang tua dan guru menebak apa yang sedang coba disampaikan anak.'),
  diag(`${IMG}/echolalia-jenis.webp`, 'Diagram empat kartu jenis echolalia: langsung, tertunda, komunikatif, dan persis atau diubah', 'Empat cara mengelompokkan echolalia menurut Cleveland Clinic dan NIDCD. Satu anak bisa menunjukkan beberapa jenis sekaligus.'),
  ul([
    '<strong>Langsung atau tertunda.</strong> Cleveland Clinic menyebut echolalia langsung terjadi bila kata atau frasa diulang segera setelah orang lain mengucapkannya. Bila ada jeda waktu, disebut tertunda. NIDCD memberi contoh echolalia tertunda: anak mengucapkan "Kamu mau minum?" setiap kali ia sendiri ingin minum, karena kalimat itu yang biasa ia dengar saat diberi minum.',
    '<strong>Komunikatif atau semi-komunikatif.</strong> Echolalia disebut komunikatif bila kata yang diulang punya makna dalam percakapan, misalnya untuk menjawab pertanyaan. Disebut semi-komunikatif bila alasan pengulangannya tidak jelas.',
    '<strong>Persis atau diubah.</strong> Cleveland Clinic membedakan pengulangan yang persis sama dengan aslinya dan pengulangan dengan perubahan intonasi, yaitu nada atau tinggi rendahnya suara.',
    '<strong>Dari lingkungan atau persetujuan.</strong> Pengulangan dari lingkungan sekitar, misalnya dari televisi, disebut ambient. Cleveland Clinic juga menyebut jenis yang mengulang kata dengan nada positif atau negatif sebagai respons terhadap pertanyaan.',
  ]),
  p('Tabel berikut merangkum contoh sehari-hari untuk tiap jenis, sehingga lebih mudah dikenali di rumah.'),
  table('Contoh echolalia dalam kehidupan sehari-hari', ['Jenis', 'Contoh situasi', 'Kemungkinan maksud anak'], [
    ['Langsung', 'Ditanya "Mau mainan?" anak menjawab "Mau mainan?"', 'Bisa berarti "ya, aku mau" (contoh Cleveland Clinic)'],
    ['Tertunda', 'Anak berkata "Kamu mau minum?" saat haus', 'Meminta minum memakai kalimat yang biasa ia dengar (contoh NIDCD)'],
    ['Dari lingkungan', 'Anak menirukan iklan atau lagu dari televisi', 'Bisa untuk menenangkan diri atau karena senang bunyinya'],
    ['Diubah', 'Anak mengulang kalimat dengan sedikit perubahan kata atau nada', 'Tanda anak mulai mengolah bahasa sendiri'],
  ]),
  p('Kolom maksud di tabel di atas adalah kemungkinan, bukan kepastian. Setiap anak berbeda, sehingga cara terbaik memahami maksudnya adalah mengamati pola yang berulang pada anak itu sendiri.'),

  '<h2 id="normal">Echolalia pada balita: kapan masih normal</h2>',
  p('Mengulang ucapan orang lain adalah bagian normal dari belajar bicara. Cleveland Clinic menjelaskan bahwa anak suka menggemakan kata atau frasa yang mereka dengar karena hal itu membantu mereka belajar berkomunikasi. Pengulangan ini biasanya membaik atau hilang pada usia 3 tahun, walaupun sebagian anak butuh waktu lebih lama untuk mengembangkan kemampuan bahasanya.'),
  p('Cleveland Clinic memberi contoh: saat anak ditawari mainan dan ditanya "Kamu mau mainan ini?", anak yang sedang belajar bicara mungkin menjawab "Mainan, mainan" alih-alih "Ya". Ini termasuk echolalia langsung, dan pada balita hal ini wajar.'),
  p('Cleveland Clinic menyebut tidak ada cara pasti untuk mencegah echolalia sepenuhnya. Saat anak belajar bicara, memaparkan anak pada bahasa adalah cara terbaik untuk mendorong komunikasi yang jelas. Anak berlatih dengan mengulang apa yang ia dengar sampai bisa merespons dengan cara yang dipahami orang lain. Membacakan buku, bernyanyi, dan mengajak anak bercakap tentang kegiatan sehari-hari adalah cara sederhana memperkaya paparan bahasa.'),
  p('Tanda yang membedakan echolalia wajar dengan yang perlu perhatian adalah usia dan perkembangan anak secara keseluruhan. Cleveland Clinic menyebut echolalia yang terjadi setelah usia 3 tahun bisa menjadi tanda adanya kondisi yang mendasarinya. Panduan perkembangan bicara anak ada di artikel ' + a('cara-melatih-anak-speech-delay-bicara', 'cara melatih anak speech delay bicara') + ' dan ' + a('kapan-anak-bilingual-mulai-bicara', 'kapan anak bilingual mulai bicara') + '.'),

  '<h2 id="autis">Echolalia pada anak autis</h2>',
  p('Cleveland Clinic menyebut gangguan spektrum autisme sebagai kondisi paling umum yang menyebabkan echolalia, dengan sekitar 75 persen orang yang didiagnosis autisme mengalaminya. CDC memasukkan mengulang kata atau frasa berulang kali sebagai salah satu tanda autisme dalam kelompok perilaku dan minat yang terbatas atau berulang.'),
  p('NIDCD menjelaskan bahwa kemampuan anak autis berkomunikasi dan menggunakan bahasa bergantung pada perkembangan intelektual dan sosialnya. Sebagian anak autis tidak dapat berbicara, sebagian hanya punya kemampuan bicara terbatas, dan sebagian lain punya kosakata kaya serta mampu membahas topik tertentu dengan sangat rinci. Banyak yang kesulitan memahami makna dan irama kalimat, bahasa tubuh, serta arti nada suara yang berbeda.'),
  p('NIDCD juga mencatat pola bahasa lain yang sering menyertai echolalia pada anak autis: berbicara dengan nada tinggi seperti bernyanyi atau seperti robot, memakai kalimat hafalan untuk memulai percakapan, misalnya selalu berkata "Namaku Tom" bahkan kepada keluarga sendiri, serta perkembangan bahasa yang tidak merata. Sebagian anak bisa membaca kata sebelum usia lima tahun tetapi belum memahami isinya.'),
  p('Echolalia saja tidak cukup untuk menyimpulkan seorang anak autis. Cleveland Clinic menyebut kondisi lain yang juga bisa menyebabkan echolalia, antara lain ADHD, afasia, cedera kepala, keterlambatan perkembangan, ensefalitis, sindrom Tourette, stres dan kecemasan, serta stroke. Diagnosis autisme memerlukan evaluasi menyeluruh. Gambaran ciri autisme yang lebih lengkap ada di artikel ' + a('autisme-adalah', 'autisme adalah') + ' dan ' + a('apa-itu-autisme-level-1-2-3', 'apa itu autisme level 1, 2, 3') + '.'),

  '<h2 id="fungsi">Mengapa anak mengulang kata: fungsi echolalia</h2>',
  p('Contoh dari NIDCD menunjukkan bahwa echolalia tertunda bisa dipakai anak untuk meminta sesuatu, seperti anak yang berkata "Kamu mau minum?" saat ia ingin minum. Cleveland Clinic juga membedakan echolalia komunikatif, yang punya makna dalam percakapan, dan semi-komunikatif, yang alasannya tidak jelas. Dengan kata lain, sebagian pengulangan adalah upaya anak untuk berkomunikasi dengan bahan bahasa yang ia punya.'),
  p('Coba bayangkan belajar bahasa asing. Kita sering memakai kalimat utuh yang sudah dihafal, misalnya "Excuse me, where is the toilet?", sebelum mampu menyusun kalimat sendiri. Banyak anak autis tampaknya belajar dengan cara serupa: mereka menyimpan potongan kalimat utuh dan memakainya pada situasi yang mirip. Karena itu, tugas orang dewasa adalah mencari tahu potongan kalimat itu sedang dipakai untuk apa.'),
  p('Beberapa kemungkinan fungsi yang bisa diamati orang tua: meminta sesuatu, menjawab "ya", menandai bahwa anak sedang memproses pertanyaan, menenangkan diri saat cemas, atau sekadar menikmati bunyi kata. Mencatat kapan dan di mana pengulangan muncul akan membantu terapis memahami polanya. Pengulangan kata untuk menenangkan diri kadang mirip dengan perilaku berulang lain, yang dibahas di artikel ' + a('cara-mendukung-emosi-anak-berkebutuhan-khusus', 'cara mendukung emosi anak berkebutuhan khusus') + '.'),
  p('Cleveland Clinic juga mengingatkan risiko bila kesulitan komunikasi tidak ditangani: anak bisa marah, frustrasi, dan stres, mengalami hambatan belajar, terisolasi secara sosial, sulit menjalin hubungan, hingga cemas dan depresi. NIDCD menyebut banyak anak autis menjadi frustrasi saat berusaha menyampaikan perasaan, pikiran, dan kebutuhannya tanpa isyarat atau kemampuan nonverbal yang memadai. Karena itu, tujuan utamanya adalah membantu anak berkomunikasi lebih efektif, bukan sekadar membuatnya diam.'),

  '<h2 id="periksa">Kapan perlu ke dokter atau terapis</h2>',
  p('Cleveland Clinic menganjurkan orang tua menghubungi tenaga kesehatan bila echolalia anak masih berlanjut setelah usia 3 tahun, atau bila anak sudah belajar dan mempraktikkan komunikasi yang baik lalu kembali ke echolalia. Kemunduran kemampuan bicara selalu perlu diperiksa.'),
  diag(`${IMG}/echolalia-periksa.webp`, 'Tabel visual empat situasi echolalia beserta artinya dan langkah yang dianjurkan', 'Panduan singkat kapan echolalia masih wajar dan kapan perlu diperiksa. Ini bukan alat diagnosis.'),
  p('Perhatikan juga tanda lain yang menyertai. CDC mencantumkan tanda sosial dan komunikasi autisme, antara lain menghindari atau tidak mempertahankan kontak mata, tidak merespons saat dipanggil namanya pada usia 9 bulan, dan tidak menunjuk untuk memperlihatkan sesuatu yang menarik pada usia 18 bulan. Bila echolalia muncul bersama tanda-tanda seperti ini, evaluasi perkembangan sangat dianjurkan.'),
  p('NIDCD menyebut terapis wicara dapat merujuk anak untuk tes pendengaran guna memastikan pendengarannya normal. Langkah ini penting karena NIDCD mencatat anak autis yang tidak merespons ucapan orang lain kadang keliru dikira memiliki gangguan pendengaran. Di Indonesia, langkah awal bisa dimulai dari dokter anak atau puskesmas, yang dapat merujuk ke dokter tumbuh kembang, psikolog, atau terapis wicara. Panduan deteksi dini ada di artikel ' + a('langkah-langkah-deteksi-dini-tumbuh-kembang-anak', 'langkah-langkah deteksi dini tumbuh kembang anak') + '.'),

  '<h2 id="terapi">Terapi dan penanganan echolalia</h2>',
  p('Cleveland Clinic menjelaskan bahwa penanganan echolalia bergantung pada penyebabnya. Tujuan penanganan adalah mengenali alasan pengulangan, memahami maknanya, dan merespons dengan cara yang membantu komunikasi yang jelas. Pilihan terapi yang disebut Cleveland Clinic meliputi terapi wicara, terapi musik, dan terapi perilaku kognitif, serta obat bila diperlukan untuk kondisi yang mendasarinya.'),
  p('Tim yang menangani echolalia menurut Cleveland Clinic bisa terdiri dari spesialis tumbuh kembang saraf, terapis, terapis wicara, psikolog, dan guru pendidikan khusus. NIDCD menyebut terapis wicara akan melakukan evaluasi menyeluruh terhadap kemampuan komunikasi anak lalu merancang program terapi yang sesuai. Gambaran terapi wicara ada di artikel ' + a('terapi-wicara', 'terapi wicara') + '.'),
  p('NIDCD menekankan bahwa program terbaik dimulai sejak dini, pada usia prasekolah, disesuaikan dengan usia dan minat anak, menangani perilaku sekaligus kemampuan komunikasi, dan memberikan penguatan rutin untuk perilaku positif. Menurut NIDCD, sebagian besar anak autis merespons baik program yang sangat terstruktur dan khusus. Orang tua dan anggota keluarga sebaiknya terlibat agar latihan menjadi bagian kehidupan sehari-hari anak. Pendekatan berbasis perilaku dibahas di artikel ' + a('terapi-aba', 'terapi ABA') + '.'),
  p('NIDCD juga menjelaskan urutan perkembangan yang menjadi sasaran terapi. Seperti balita yang belajar merangkak sebelum berjalan, anak lebih dulu mengembangkan keterampilan pra-bahasa sebelum memakai kata. Keterampilan ini meliputi kontak mata, gerak isyarat, gerakan tubuh, meniru, serta mengoceh dan bunyi suara lain untuk berkomunikasi. Menurut NIDCD, anak yang belum memiliki keterampilan ini dapat dievaluasi dan ditangani terapis wicara untuk mencegah keterlambatan lebih lanjut. Bagi anak yang sedikit lebih besar, pelatihan komunikasi mengajarkan kata tunggal dan frasa dasar, lalu pelatihan lanjutan menekankan fungsi bahasa, misalnya cara bercakap dengan orang lain, tetap pada topik, dan bergiliran berbicara. Bagi anak dengan echolalia, tahap ini penting karena anak belajar mengganti kalimat hafalan dengan kalimat yang sesuai situasi.'),
  p('Untuk anak yang belum atau tidak mengembangkan bicara, NIDCD menyebut tujuan terapi bisa berupa belajar berkomunikasi dengan isyarat, bahasa isyarat, atau sistem simbol bergambar, mulai dari papan gambar hingga perangkat elektronik yang menghasilkan suara. Salah satu sistem gambar yang banyak dipakai dibahas di artikel ' + a('pecs-komunikasi-autis', 'PECS komunikasi autis') + '. Manfaat musik untuk anak autis dibahas di artikel ' + a('manfaat-terapi-musik-untuk-anak-autis', 'manfaat terapi musik untuk anak autis') + '.'),
  p('Cleveland Clinic menekankan bahwa keluarga dan teman dapat membantu, terutama pada anak. Keterampilan yang dipelajari di ruang terapi perlu dilatih di rumah agar perilaku baru menjadi kuat. Tanyakan kepada terapis latihan apa yang bisa dilakukan di rumah setiap hari.'),

  '<h2 id="respons">Cara merespons echolalia di rumah dan sekolah</h2>',
  p('Cleveland Clinic memberi panduan praktis untuk berkomunikasi dengan orang yang mengalami echolalia. Prinsipnya: pahami dulu, baru tanggapi.'),
  diag(`${IMG}/echolalia-respons.webp`, 'Diagram alur enam langkah merespons echolalia: amati, dengarkan, tunggu, tafsirkan, contohkan, dan tanggapi', 'Enam langkah merespons echolalia yang disusun dari saran Cleveland Clinic.'),
  ul([
    '<strong>Amati perilaku dan bahasa tubuh.</strong> Cleveland Clinic menyarankan memperhatikan apakah anak menunjuk sesuatu yang diinginkan atau memegang benda tertentu.',
    '<strong>Dengarkan kata dan nadanya.</strong> Apakah nadanya senang, kesal, atau naik di akhir seperti bertanya? Nada sering memberi petunjuk maksud anak.',
    '<strong>Tunggu giliran.</strong> Jangan memotong saat anak sedang berbicara. Beri waktu anak menyelesaikan ucapannya.',
    '<strong>Tanggapi dengan positif.</strong> Cleveland Clinic menyarankan merespons tanpa membuat anak merasa salah karena belum bisa berkomunikasi dengan cara yang kita pahami.',
    '<strong>Contohkan kalimat yang tepat.</strong> Dalam contoh Cleveland Clinic, anak yang berkata "Mainan, mainan!" dengan nada senang sambil menunjuk mainan dapat ditanggapi dengan "Iya, aku mau mainan ini" sebelum mainan diberikan. Dengan begitu anak mendengar kalimat yang bisa ia tiru di lain waktu.',
  ]),
  p('Rutinitas harian memberi banyak kesempatan berlatih. Saat makan, mandi, atau berpakaian, ucapkan kalimat pendek yang sama setiap kali, misalnya "Aku mau minum" saat menuang air. Karena anak dengan echolalia mudah menyimpan kalimat utuh, kalimat yang konsisten dan diucapkan dari sudut pandang anak lebih mudah ia pakai kembali dengan tepat. Bila anak berhasil memakai kalimat itu sendiri, tanggapi segera dengan memenuhi permintaannya. Respons yang cepat membantu anak memahami bahwa kata-katanya punya kekuatan untuk mendapatkan apa yang ia butuhkan. Catat kalimat baru yang muncul, lalu bagikan kepada terapis wicara agar latihan di ruang terapi dan di rumah saling menguatkan.'),
  p('Tips tambahan di rumah: gunakan kalimat pendek dan jelas, hindari pertanyaan yang mudah digemakan seperti "Mau susu?" dan coba beri pilihan dengan benda nyata, misalnya memperlihatkan susu dan air sambil menyebut namanya. Kurangi kebiasaan bertanya beruntun. Bila anak menirukan iklan atau lagu, perhatikan apakah itu muncul saat ia senang, bosan, atau cemas.'),
  dok('Dokumentasi/artikel/echolalia-anak-autis-foto-yuka-1206-2.webp', 'Beberapa siswa duduk di lantai ruang kelas dengan meja lipat kecil, buku, dan lembar kerja, didampingi pendamping', 'Suasana kegiatan belajar di YUKA. Foto ini dokumentasi kegiatan kelas, bukan gambaran kondisi orang di foto.'),
  p('Di sekolah, guru dapat membantu dengan memberi waktu tunggu lebih lama setelah bertanya, memakai gambar atau jadwal visual, dan menerima echolalia sebagai upaya berkomunikasi. Strategi mengajar anak autis di kelas dibahas di artikel ' + a('strategi-mengajar-anak-autis-di-kelas', 'strategi mengajar anak autis di kelas') + ', dan alat bantu visual dibahas di artikel ' + a('cara-membuat-jadwal-visual-untuk-anak-autis', 'cara membuat jadwal visual untuk anak autis') + '.'),
  p('Echolalia bukan tanda anak tidak mau berkomunikasi. Sering kali justru sebaliknya: anak sedang berusaha memakai bahasa yang ia punya. Dengan kesabaran, pengamatan yang teliti, dan dukungan terapis, orang tua dan guru dapat membantu anak berpindah dari mengulang kalimat orang lain menuju kalimat miliknya sendiri.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(cFaq),
];

articles.push({
  slug: 'echolalia-anak-autis',
  titleTag: 'Echolalia pada Anak Autis: Jenis, Penyebab, Terapi | YUKA',
  metaDesc: 'Echolalia pada anak autis: pengertian, jenis langsung dan tertunda, kapan normal pada balita, fungsi pengulangan kata, kapan perlu diperiksa, terapi, dan cara meresponsnya, berdasarkan Cleveland Clinic, NIDCD, dan CDC.',
  keywords: 'echolalia anak autis, echolalia adalah, ekolalia, anak mengulang kata, echolalia tertunda',
  ogTitle: 'Echolalia pada Anak Autis: Jenis dan Cara Meresponsnya',
  ogDesc: 'Panduan untuk orang tua dan guru: memahami mengapa anak mengulang kata, kapan perlu diperiksa, dan cara meresponsnya.',
  h1: 'Echolalia pada Anak Autis: Jenis, Penyebab, dan Cara Meresponsnya',
  crumb: 'Echolalia pada Anak Autis',
  category: 'Autisme',
  datePublished: '2026-12-15T08:00:00+07:00', dateModified: '2026-12-15T08:00:00+07:00',
  dateDisplay: '15 Desember 2026', readTime: '14 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: 'Dokumentasi/artikel/echolalia-anak-autis-foto-yuka-1206.webp', w: 1200, h: 800,
    alt: 'Seorang guru dan tiga siswa duduk di lantai dengan meja lipat kecil di ruang belajar berhias papan bertuliskan Taruna Imani',
    caption: 'Suasana kegiatan belajar di Sekolah Inklusi Taruna Imani, YUKA. Foto ini dokumentasi kegiatan, bukan gambaran kondisi orang di foto.',
    credit: DOK,
  },
  bodyHtml: cBody.join('\n'), faq: cFaq,
  related: [
    { href: '/artikel/autisme-adalah', title: 'Autisme', desc: 'Ciri, penyebab, dan penanganan autisme.' },
    { href: '/artikel/terapi-wicara', title: 'Terapi Wicara', desc: 'Peran terapis wicara bagi anak.' },
    { href: '/artikel/pecs-komunikasi-autis', title: 'PECS untuk Anak Autis', desc: 'Komunikasi dengan gambar.' },
  ],
  tags: ['Echolalia', 'Autisme', 'TerapiWicara'],
  sources: [
    { url: URL_CC_ECHO, label: 'Cleveland Clinic: Echolalia (definisi, jenis, penyebab, terapi, cara merespons)' },
    { url: URL_NIDCD_ASD, label: 'NIDCD: Autism Spectrum Disorder, Communication Problems in Children (echolalia langsung dan tertunda, terapi komunikasi)' },
    { url: URL_CDC_ASD, label: 'CDC: Signs and Symptoms of Autism Spectrum Disorder (tanda sosial, komunikasi, dan perilaku berulang)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter atau terapis.',
});


// ---------------------------------------------------------------------------
// Artikel 4: oppositional defiant disorder pada anak (16 Des 2026)
// Keyword: "oppositional defiant disorder" (tab Riset Keyword Batch 4, baris 189)
// ---------------------------------------------------------------------------
const URL_MP_ODD = 'https://medlineplus.gov/ency/article/001537.htm';
const URL_CC_ODD = 'https://my.clevelandclinic.org/health/diseases/9905-oppositional-defiant-disorder';
const URL_AACAP_ODD = 'https://www.aacap.org/AACAP/Families_and_Youth/Facts_for_Families/FFF-Guide/Children-With-Oppositional-Defiant-Disorder-072.aspx';
const URL_CDC_BEH = 'https://www.cdc.gov/children-mental-health/about/about-behavior-or-conduct-problems-in-children.html';

const dSections = [
  ['pengertian', 'Apa itu oppositional defiant disorder'],
  ['gejala', 'Gejala ODD pada anak'],
  ['beda', 'Beda ODD dengan kenakalan biasa'],
  ['penyebab', 'Penyebab dan faktor risiko'],
  ['penyerta', 'Kondisi yang sering menyertai ODD'],
  ['diagnosis', 'Cara dokter mendiagnosis ODD'],
  ['terapi', 'Terapi dan penanganan ODD'],
  ['ortu', 'Tips orang tua menghadapi anak dengan ODD'],
  ['sekolah', 'Dukungan di sekolah dan kapan mencari bantuan segera'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const dFaq = [
  { q: 'Apa itu oppositional defiant disorder (ODD)?', a: 'Oppositional defiant disorder atau gangguan menentang adalah pola perilaku tidak patuh, bermusuhan, dan menentang terhadap figur otoritas seperti orang tua dan guru. MedlinePlus menyebut pola ini harus berlangsung minimal 6 bulan dan melebihi kenakalan anak yang wajar untuk bisa didiagnosis.' },
  { q: 'Apa saja gejala ODD pada anak?', a: 'Cleveland Clinic membagi gejala ODD ke tiga kelompok: suasana hati (mudah kesal, sering marah, sering meledak), perilaku (sering berdebat dengan orang dewasa, menolak aturan, sengaja mengganggu orang lain, menyalahkan orang lain), dan sikap dendam (bersikap dengki atau membalas dendam). Anak perlu menunjukkan beberapa, tidak harus semua, gejala tersebut.' },
  { q: 'Pada usia berapa ODD biasanya muncul?', a: 'CDC menyebut ODD biasanya mulai sebelum usia 8 tahun dan tidak lebih lambat dari sekitar usia 12 tahun. MedlinePlus menyebut perilaku ini biasanya mulai pada usia 8 tahun tetapi bisa muncul sejak usia prasekolah, dan Cleveland Clinic menyebut gejalanya biasanya mulai di usia prasekolah.' },
  { q: 'Apa beda ODD dengan anak yang sekadar nakal?', a: 'CDC menjelaskan semua anak sesekali menguji batas, dan itu bagian perkembangan yang sehat. Anak dengan ODD menunjukkan perilaku menentang lebih sering dibanding anak seusianya, berlangsung lama, dan berdampak buruk pada kehidupan sehari-hari atau hubungannya dengan orang dewasa dan teman.' },
  { q: 'Apakah ODD sama dengan conduct disorder?', a: 'Tidak sama. CDC menyebut conduct disorder ditandai pola agresi terhadap orang lain dan pelanggaran serius terhadap aturan dan norma sosial, seperti berkelahi, kejam pada hewan, merusak barang dengan sengaja, atau mencuri. Sebagian anak dengan ODD berkembang menjadi conduct disorder, tetapi Cleveland Clinic menyebut sebagian besar tidak.' },
  { q: 'Apa terapi utama untuk ODD?', a: 'Cleveland Clinic menyebut parent management training (pelatihan manajemen perilaku untuk orang tua) sebagai penanganan utama ODD, yang berfokus pada pujian dan penghargaan untuk perilaku positif, konsekuensi yang jelas dan tenang, serta komunikasi yang lebih baik. AACAP juga menyebut terapi individu, terapi keluarga, pelatihan keterampilan memecahkan masalah, dan pelatihan keterampilan sosial.' },
  { q: 'Apakah anak dengan ODD perlu obat?', a: 'Cleveland Clinic menyebut obat biasanya bukan penanganan pertama untuk ODD. Obat dapat dipertimbangkan bila perilakunya berat atau bila anak memiliki kondisi lain seperti ADHD, kecemasan, atau gangguan suasana hati. Keputusan pemberian obat sepenuhnya ada di tangan dokter.' },
  { q: 'Apakah ODD bisa membaik?', a: 'Bisa. Cleveland Clinic menyebut gejala dapat berkurang seiring usia, terutama dengan dukungan, dan banyak keluarga melihat kemajuan dalam beberapa bulan pertama parent management training. AACAP menyebut banyak anak dengan ODD merespons baik teknik pengasuhan positif. MedlinePlus mencatat sebagian anak merespons baik terapi, sementara sebagian lain tidak.' },
];

addDiagram(`${IMG}/odd-gejala.webp`, svg.cards('Tiga kelompok gejala ODD', 'Pengelompokan menurut Cleveland Clinic', [
  { h: 'Suasana hati', items: ['Mudah kesal dan sensitif', 'Sering marah atau dongkol', 'Sering meledak marah'] },
  { h: 'Perilaku', items: ['Sering berdebat dengan orang dewasa', 'Menolak aturan dan perintah', 'Sengaja mengganggu orang lain'] },
  { h: 'Sikap dendam', items: ['Bersikap dengki', 'Ingin membalas', 'Berkata kasar saat marah'] },
]));
addDiagram(`${IMG}/odd-beda.webp`, svg.grid('ODD, kenakalan biasa, dan conduct disorder', 'Rangkuman dari CDC dan Cleveland Clinic', ['Ciri', 'Penjelasan', 'Contoh'], [
  ['Menguji batas', 'Wajar, bagian perkembangan sehat', 'Sesekali menolak mandi'],
  ['ODD', 'Menentang sering, lama, mengganggu fungsi', 'Berdebat dan marah hampir tiap hari'],
  ['Conduct disorder', 'Agresi dan pelanggaran aturan serius', 'Berkelahi, mencuri, merusak barang'],
], [300, 450, 358]));
addDiagram(`${IMG}/odd-langkah.webp`, svg.flow('Langkah pengasuhan untuk anak dengan ODD', 'Disusun dari AACAP dan Cleveland Clinic', [
  { h: 'Tangkap yang baik', d: 'Puji dan beri penghargaan saat anak kooperatif atau fleksibel.' },
  { h: 'Batas yang jelas', d: 'Aturan wajar sesuai usia dengan konsekuensi yang bisa dijalankan konsisten.' },
  { h: 'Pilih prioritas', d: 'Tentukan hal yang paling penting, hindari perebutan kekuasaan.' },
  { h: 'Ambil jeda', d: 'Tenangkan diri sebelum konflik membesar, sekaligus memberi contoh.' },
  { h: 'Kompak bersama', d: 'Bekerja sama dengan pasangan, guru, dan orang dewasa lain.' },
  { h: 'Jaga diri', d: 'Kelola stres orang tua dan cari waktu istirahat.' },
]));

const dBody = [
  p('<strong>Oppositional defiant disorder (ODD)</strong>, yang dalam bahasa Indonesia sering disebut gangguan menentang, adalah pola perilaku tidak patuh, bermusuhan, dan menentang terhadap figur otoritas seperti orang tua dan guru. ' + ext(URL_MP_ODD, 'MedlinePlus') + ' (ensiklopedia medis Perpustakaan Kedokteran Nasional Amerika Serikat) menyebut pola ini harus berlangsung minimal 6 bulan dan melebihi kenakalan anak yang wajar agar bisa didiagnosis sebagai ODD.'),
  p('Setiap orang tua pernah menghadapi anak yang membantah, ngambek, atau menolak perintah. Lalu kapan perilaku seperti itu dianggap gangguan? Artikel ini membahas pengertian ODD, gejalanya, perbedaannya dengan kenakalan biasa dan conduct disorder, penyebab dan faktor risiko, kondisi yang sering menyertai seperti ADHD, cara diagnosis, terapi, serta tips praktis bagi orang tua dan guru.'),
  toc(dSections),

  '<h2 id="pengertian">Apa itu oppositional defiant disorder</h2>',
  p(ext(URL_CC_ODD, 'Cleveland Clinic') + ' menjelaskan ODD sebagai pola kemarahan, mudah tersinggung, dan perlawanan terhadap aturan atau otoritas yang berlangsung terus-menerus. ODD adalah kondisi kesehatan mental yang sering dimulai sejak masa kanak-kanak. Anak dengan ODD bisa sering tantrum, banyak berdebat, menolak mengikuti arahan, atau sengaja mengganggu orang lain, sehingga menimbulkan masalah di rumah, di sekolah, dan dalam pertemanan.'),
  p(ext(URL_CDC_BEH, 'CDC') + ' (Pusat Pengendalian dan Pencegahan Penyakit Amerika Serikat) memasukkan ODD ke dalam kelompok gangguan perilaku disruptif, bersama conduct disorder. Karena melibatkan perilaku yang diarahkan keluar kepada orang lain, gangguan ini kadang disebut gangguan eksternalisasi. CDC menyebut ODD biasanya mulai sebelum usia 8 tahun dan tidak lebih lambat dari sekitar usia 12 tahun.'),
  p('MedlinePlus menyebut ODD lebih sering terjadi pada anak laki-laki dibanding perempuan. Perilakunya biasanya mulai pada usia 8 tahun, tetapi bisa muncul sejak usia prasekolah. ' + ext(URL_AACAP_ODD, 'AACAP') + ' (Akademi Psikiatri Anak dan Remaja Amerika) menyebut ODD dialami oleh 1 sampai 16 persen anak usia sekolah dan remaja. Rentang angka yang lebar ini menunjukkan bahwa perkiraan kejadiannya berbeda-beda antar penelitian.'),
  p('CDC mencatat anak dengan ODD lebih mungkin bersikap menentang kepada orang yang mereka kenal baik, seperti anggota keluarga, pengasuh tetap, atau guru. Hal ini menjelaskan mengapa orang tua kadang merasa anaknya "hanya melawan di rumah" sementara di tempat lain anak tampak baik-baik saja. AACAP juga menyebut gejala ODD biasanya terlihat di berbagai situasi, tetapi bisa lebih menonjol di rumah atau di sekolah.'),

  '<h2 id="gejala">Gejala ODD pada anak</h2>',
  p('Cleveland Clinic membagi gejala ODD ke dalam tiga kelompok. Untuk didiagnosis, anak perlu menunjukkan beberapa, tidak harus semua, gejala berikut.'),
  diag(`${IMG}/odd-gejala.webp`, 'Diagram tiga kartu kelompok gejala ODD: suasana hati, perilaku, dan sikap dendam', 'Tiga kelompok gejala ODD menurut Cleveland Clinic. Gejala harus sering muncul dan berlangsung lama, bukan sesekali.'),
  ul([
    '<strong>Gejala suasana hati.</strong> Mudah kesal atau terlalu sensitif, merasa marah atau dongkol hampir sepanjang waktu, dan sering kehilangan kendali emosi.',
    '<strong>Gejala perilaku.</strong> Sering berdebat dengan orang dewasa atau figur otoritas, menyalahkan orang lain atas kesalahan sendiri, sengaja mengganggu atau membuat orang lain kesal, serta menolak mengikuti aturan atau perintah.',
    '<strong>Gejala dendam.</strong> Bersikap dengki atau ingin membalas dendam, dan mengucapkan kata-kata kasar saat marah.',
  ]),
  p('AACAP menambahkan beberapa gejala yang sering dilihat orang tua, antara lain sering tantrum, sering mempertanyakan aturan, dan menolak secara aktif permintaan orang dewasa. MedlinePlus menyebut anak dengan ODD juga bisa memiliki sedikit teman atau kehilangan teman, dan sering bermasalah di sekolah.'),
  p('Cleveland Clinic menjelaskan kriteria waktu yang dipakai dokter berdasarkan DSM-5, buku panduan standar diagnosis gangguan kesehatan mental. Pada anak di bawah 5 tahun, perilaku biasanya harus terjadi hampir setiap hari selama minimal enam bulan. Pada anak usia 5 tahun ke atas, perilaku biasanya harus terjadi minimal sekali seminggu selama enam bulan. Perilaku itu juga harus muncul kepada orang selain saudara kandung, dan harus menimbulkan stres atau masalah nyata dalam kehidupan sehari-hari.'),
  p('Tantrum sendiri bukan tanda pasti ODD. Banyak anak, termasuk anak berkebutuhan khusus, mengalami tantrum karena kesulitan mengelola emosi atau berkomunikasi. Pembahasan tantrum ada di artikel ' + a('cara-mengatasi-tantrum-anak-autis', 'cara mengatasi tantrum anak autis') + '.'),

  '<h2 id="beda">Beda ODD dengan kenakalan biasa</h2>',
  p('CDC menegaskan bahwa semua anak sesekali menguji batas, dan hal itu bagian dari perkembangan yang sehat, bukan berarti anak mengalami ODD. Yang membedakan adalah frekuensi, lamanya, dan dampaknya. Menurut CDC, anak dengan ODD menunjukkan perilaku menentang lebih sering dibanding anak seusianya, dan perilakunya berdampak buruk pada fungsi sehari-hari atau hubungannya dengan orang dewasa dan teman sebaya.'),
  p('MedlinePlus menekankan bahwa pola perilaku harus berbeda dari anak lain dengan usia dan tingkat perkembangan yang sama, dan harus menimbulkan masalah yang berarti di sekolah atau dalam kegiatan sosial. Jadi balita 2 tahun yang sering berkata "tidak" sedang berada di fase yang umum, sementara anak 9 tahun yang hampir setiap hari bertengkar hebat dengan guru dan orang tua selama berbulan-bulan perlu dievaluasi.'),
  diag(`${IMG}/odd-beda.webp`, 'Tabel visual perbandingan menguji batas yang wajar, ODD, dan conduct disorder beserta contohnya', 'Perbandingan perilaku menguji batas yang wajar, ODD, dan conduct disorder menurut CDC dan Cleveland Clinic.'),
  p('ODD juga perlu dibedakan dari conduct disorder. CDC menjelaskan conduct disorder didiagnosis bila anak menunjukkan pola agresi terhadap orang lain dan pelanggaran serius terhadap aturan dan norma sosial di rumah, sekolah, dan pergaulan. Tabel berikut merangkum perbedaannya.'),
  table('Perbedaan oppositional defiant disorder dan conduct disorder', ['Aspek', 'Oppositional defiant disorder', 'Conduct disorder'], [
    ['Inti masalah', 'Marah, membantah, menentang figur otoritas', 'Agresi dan pelanggaran aturan serius'],
    ['Contoh perilaku', 'Berdebat, menolak perintah, sengaja mengganggu, menyalahkan orang lain', 'Berkelahi, merundung, kejam pada hewan, merusak barang, mencuri, kabur dari rumah'],
    ['Usia mulai', 'Biasanya sebelum 8 tahun, paling lambat sekitar 12 tahun (CDC)', 'Umumnya berkembang di masa remaja walau bisa lebih awal (CDC)'],
    ['Hubungan keduanya', 'Sebagian anak berkembang menjadi conduct disorder, sebagian besar tidak (Cleveland Clinic)', 'Bisa didahului ODD'],
  ]),

  '<h2 id="penyebab">Penyebab dan faktor risiko</h2>',
  p('MedlinePlus menyebut ODD diduga disebabkan kombinasi faktor biologis, psikologis, dan sosial. Cleveland Clinic menjelaskan ketiga faktor itu lebih rinci. Faktor genetik: kondisi ini bisa menurun dalam keluarga, terutama bila ada anggota keluarga dekat dengan gangguan kesehatan mental seperti gangguan suasana hati atau kecemasan. Faktor biologis: perbedaan pada area otak yang mengatur emosi dan perilaku dapat memengaruhi cara anak merespons stres. Faktor lingkungan: stres atau konflik yang berkepanjangan, trauma, pengabaian, penolakan teman sebaya, atau pengasuhan yang tidak konsisten.'),
  p('Cleveland Clinic menyebut sejumlah faktor yang membuat anak lebih berisiko mengalami ODD:'),
  ul([
    'Riwayat kekerasan atau pengabaian.',
    'Riwayat keluarga dengan masalah tumbuh kembang saraf atau perilaku.',
    'Orang tua atau pengasuh dengan gangguan suasana hati atau penyalahgunaan zat.',
    'Paparan kekerasan di rumah atau lingkungan.',
    'Keluarga yang tidak stabil, misalnya sering pindah rumah, perceraian, atau sering berganti sekolah.',
    'Disiplin yang tidak konsisten atau pengawasan orang dewasa yang kurang.',
    'Tekanan keuangan keluarga yang berkepanjangan.',
    'Pengaruh teman sebaya yang melanggar aturan.',
    'Ibu merokok selama kehamilan.',
  ]),
  p('Cleveland Clinic menegaskan bahwa memiliki satu faktor risiko tidak berarti anak pasti mengalami ODD. AACAP mencatat banyak orang tua melaporkan anaknya dengan ODD sudah tampak lebih kaku dan banyak menuntut dibanding saudara-saudaranya sejak kecil. Artinya, temperamen anak dan lingkungannya saling memengaruhi.'),
  p('Ada pula sudut pandang lain yang patut diketahui. Cleveland Clinic menulis bahwa tidak semua ahli sepakat tentang diagnosis ODD. Sebagian profesional berpendapat perilaku yang dikaitkan dengan ODD lebih tepat dijelaskan sebagai ketidakcocokan antara anak dan lingkungannya, misalnya rumah, sekolah, atau pergaulan yang penuh tekanan. Pandangan ini mengingatkan orang tua dan guru untuk ikut memperbaiki lingkungan, bukan hanya menyalahkan anak.'),

  '<h2 id="penyerta">Kondisi yang sering menyertai ODD</h2>',
  p('Cleveland Clinic menyebut sebagian anak dengan ODD juga memiliki kondisi kesehatan mental lain, antara lain ADHD, gangguan kecemasan, gangguan kontrol impuls, perbedaan belajar, gangguan suasana hati seperti depresi, dan gangguan obsesif kompulsif. AACAP menekankan bahwa bila ada gangguan penyerta, gejala ODD sulit membaik tanpa menangani gangguan penyerta tersebut.'),
  p('Hubungan dengan ADHD paling sering dibahas. Anak dengan ADHD bisa tampak tidak patuh karena sulit memusatkan perhatian dan mengendalikan impuls, bukan karena sengaja menentang. Karena itu MedlinePlus menyebut ADHD, gangguan kecemasan, gangguan bipolar, depresi, gangguan belajar, dan penyalahgunaan zat sebagai kondisi yang bisa menimbulkan masalah perilaku serupa dan perlu dipertimbangkan saat evaluasi. Penjelasan tentang ADHD ada di artikel ' + a('adhd-adalah', 'ADHD adalah') + ' dan ' + a('diagnosis-banding-adhd', 'diagnosis banding ADHD') + '.'),
  p('CDC juga mengingatkan bahwa sebagian tanda masalah perilaku, seperti tidak mengikuti aturan di sekolah, bisa berkaitan dengan masalah belajar yang membutuhkan intervensi tersendiri. Anak yang terus gagal memahami pelajaran bisa frustrasi lalu menolak mengerjakan tugas. Pembahasan kesulitan emosi di sekolah ada di artikel ' + a('gangguan-emosional-pada-anak-sekolah', 'gangguan emosional pada anak sekolah') + '.'),
  p('MedlinePlus mencatat bahwa pada banyak kasus, anak dengan ODD tumbuh menjadi remaja atau dewasa dengan conduct disorder, dan pada sebagian kasus berkembang menjadi gangguan kepribadian antisosial. Cleveland Clinic menyebut sebagian besar anak dengan ODD tidak berkembang menjadi conduct disorder, tetapi tetap berisiko lebih tinggi mengalami kecemasan atau depresi. Keduanya sepakat bahwa ODD perlu ditangani, bukan dibiarkan.'),

  '<h2 id="diagnosis">Cara dokter mendiagnosis ODD</h2>',
  p('MedlinePlus menyebut anak dengan gejala ODD sebaiknya dievaluasi oleh psikiater atau psikolog. Cleveland Clinic menjelaskan bahwa tenaga kesehatan mencari pola perilaku yang terjadi sering dan dalam jangka waktu lama, bukan sekadar hari-hari buruk sesekali, dengan memakai panduan DSM-5.'),
  p('Menurut Cleveland Clinic, psikolog atau psikiater anak akan memakai wawancara dan alat asesmen untuk memahami perilaku anak. Mereka juga mengumpulkan informasi dari orang tua, pengasuh, guru, dan orang dewasa lain yang mengenal anak dengan baik, agar gambaran perilaku anak di berbagai situasi lengkap. AACAP menyarankan evaluasi menyeluruh yang juga mencari gangguan lain yang mungkin ada.'),
  p('Persiapan sebelum konsultasi akan membuat evaluasi lebih efektif. Catat contoh perilaku yang mengkhawatirkan, sejak kapan muncul, seberapa sering, di mana terjadi, dan apa yang biasanya memicu. Mintalah catatan dari guru tentang perilaku anak di sekolah. Di Indonesia, orang tua bisa memulai dari dokter anak atau puskesmas, lalu dirujuk ke psikolog klinis anak atau psikiater anak. Gambaran biaya pemeriksaan psikologi ada di artikel ' + a('tes-psikolog-anak-bayar-berapa', 'tes psikolog anak bayar berapa') + '.'),

  '<h2 id="terapi">Terapi dan penanganan ODD</h2>',
  p('Cleveland Clinic menegaskan bahwa penanganan ODD berfokus pada dukungan perilaku dan keterlibatan keluarga. Tujuannya bukan menghukum, melainkan membangun keterampilan dan mendukung perilaku yang lebih baik dari waktu ke waktu. Penanganan disesuaikan dengan usia anak, beratnya gejala, kemampuan anak mengikuti terapi tertentu, dan ada tidaknya kondisi lain seperti ADHD.'),
  p('<strong>Parent management training (PMT).</strong> Cleveland Clinic menyebut pelatihan manajemen perilaku untuk orang tua sebagai penanganan utama ODD. Orang tua belajar cara baru merespons perilaku anak: mendorong perilaku positif dengan pujian dan penghargaan, memakai konsekuensi yang jelas dan tenang alih-alih hukuman keras, dan memperbaiki komunikasi dengan anak. Menurut Cleveland Clinic, banyak keluarga melihat kemajuan dalam beberapa bulan pertama.'),
  p('<strong>Terapi individu.</strong> Cleveland Clinic menyebut terapi individu membantu anak belajar mengendalikan amarah, memecahkan masalah, dan memahami dampak tindakannya terhadap orang lain. AACAP menyebut psikoterapi individu untuk manajemen amarah dan pelatihan keterampilan memecahkan masalah secara kognitif untuk mengurangi sikap negatif. Pendekatan kognitif perilaku dibahas di artikel ' + a('terapi-perilaku-kognitif-anak', 'terapi perilaku kognitif anak') + '.'),
  p('<strong>Terapi keluarga.</strong> Cleveland Clinic menjelaskan terapi keluarga melihat bagaimana pola dalam keluarga memengaruhi perilaku anak, membantu menyusun aturan dan harapan yang konsisten, memperbaiki komunikasi, dan mengurangi konflik di rumah. Terapi ini sering dipakai bersama pelatihan orang tua dan terapi individu.'),
  p('<strong>Pelatihan keterampilan sosial.</strong> AACAP menyebut pelatihan keterampilan sosial untuk meningkatkan fleksibilitas, keterampilan bergaul, dan toleransi terhadap frustrasi saat bersama teman sebaya. Contoh latihan keterampilan sosial ada di artikel ' + a('social-skills-training-anak-autis', 'social skills training') + '.'),
  p('<strong>Obat.</strong> Cleveland Clinic menyebut obat biasanya bukan penanganan pertama untuk ODD. Obat dapat dipertimbangkan bila perilakunya berat atau bila ada kondisi lain, misalnya untuk ADHD, kecemasan, atau gejala suasana hati, dengan pemantauan ketat oleh dokter. MedlinePlus juga menyebut obat bisa membantu terutama bila perilaku terjadi sebagai bagian dari kondisi lain.'),
  p('CDC menekankan bahwa memulai penanganan sejak dini itu penting, dan penanganan paling efektif bila sesuai dengan kebutuhan anak dan keluarganya. Langkah pertama adalah berbicara dengan tenaga kesehatan.'),

  '<h2 id="ortu">Tips orang tua menghadapi anak dengan ODD</h2>',
  p('AACAP mengakui bahwa anak dengan ODD bisa sangat menantang bagi orang tua, dan orang tua juga membutuhkan dukungan dan pengertian. AACAP memberikan beberapa saran yang bisa langsung dipraktikkan di rumah.'),
  diag(`${IMG}/odd-langkah.webp`, 'Diagram alur enam langkah pengasuhan untuk anak dengan ODD: tangkap yang baik, batas yang jelas, pilih prioritas, ambil jeda, kompak bersama, dan jaga diri', 'Enam prinsip pengasuhan untuk anak dengan ODD yang disusun dari saran AACAP dan Cleveland Clinic.'),
  ul([
    '<strong>Bangun dari hal positif.</strong> Beri pujian dan penguatan positif saat anak menunjukkan sikap fleksibel atau mau bekerja sama. Sistem penghargaan terstruktur dibahas di artikel ' + a('token-economy-untuk-anak-abk', 'token economy untuk anak ABK') + '.',
    '<strong>Ambil jeda.</strong> AACAP menyarankan orang tua mengambil waktu jeda bila merasa akan memperburuk konflik. Ini sekaligus menjadi contoh baik bagi anak. Dukung juga anak bila ia memilih menenangkan diri.',
    '<strong>Pilih pertarungan.</strong> Anak dengan ODD sulit menghindari perebutan kekuasaan, jadi tentukan prioritas hal yang paling penting. AACAP memberi contoh: bila anak diberi waktu menenangkan diri di kamar, jangan tambah waktunya karena ia membantah, cukup katakan bahwa waktunya dimulai saat ia masuk kamar.',
    '<strong>Tetapkan batas yang wajar.</strong> Buat aturan sesuai usia dengan konsekuensi yang bisa dijalankan secara konsisten. MedlinePlus juga menganjurkan konsistensi aturan dan konsekuensi, serta menghindari hukuman yang terlalu keras atau berubah-ubah.',
    '<strong>Beri contoh.</strong> MedlinePlus menganjurkan orang tua mencontohkan perilaku yang benar. Anak belajar mengelola marah dari cara orang dewasa di sekitarnya mengelola marah.',
    '<strong>Jaga diri sendiri.</strong> AACAP menyarankan orang tua tetap punya minat lain, bekerja sama dengan orang dewasa lain seperti guru dan pasangan, mengelola stres dengan olahraga dan relaksasi, serta mengambil waktu istirahat bila perlu.',
  ]),
  p('Hindari kekerasan fisik dan kata-kata yang merendahkan. MedlinePlus menyebut kekerasan dan pengabaian meningkatkan kemungkinan terjadinya kondisi ini. Disiplin yang efektif adalah disiplin yang tenang, jelas, dan konsisten. Pembahasan mendukung emosi anak ada di artikel ' + a('cara-mendukung-emosi-anak-berkebutuhan-khusus', 'cara mendukung emosi anak berkebutuhan khusus') + '.'),

  '<h2 id="sekolah">Dukungan di sekolah dan kapan mencari bantuan segera</h2>',
  p('Cleveland Clinic menyebut dukungan di sekolah dapat membantu perilaku dan proses belajar anak, antara lain melalui rencana perilaku yang jelas, bimbingan dan pelatihan untuk guru, serta program yang mendukung perilaku positif dan hubungan dengan teman sebaya. Menurut Cleveland Clinic, berbagai terapi bekerja paling baik bila keluarga, sekolah, dan tenaga kesehatan bekerja sama.'),
  dok('Dokumentasi/artikel/oppositional-defiant-disorder-pada-anak-foto-yuka-1206-2.webp', 'Sekelompok siswa berseragam kaus merah muda dan putih duduk dan berdiri di tangga batu sebuah candi', 'Kegiatan kunjungan bersama siswa YUKA ke situs candi. Kegiatan kelompok yang positif memberi anak kesempatan berlatih bergaul. Foto ini dokumentasi kegiatan, bukan gambaran kondisi orang di foto.'),
  p('Guru dapat membantu dengan memberi instruksi singkat dan jelas, menawarkan pilihan terbatas alih-alih perintah yang memancing perlawanan, memuji perilaku positif secara spesifik, dan berkomunikasi rutin dengan orang tua agar aturan di rumah dan sekolah selaras. Strategi kelas untuk anak yang sulit fokus dibahas di artikel ' + a('strategi-mengajar-anak-adhd-di-sekolah', 'strategi mengajar anak ADHD di sekolah') + '.'),
  p('Cleveland Clinic menyarankan berbicara dengan tenaga kesehatan sejak dini bila perilaku sering terjadi dan tidak membaik, menimbulkan masalah di rumah, sekolah, atau pertemanan, muncul di lebih dari satu tempat, ada tanda masalah lain seperti kecemasan, ADHD, atau kesulitan belajar, atau perilaku di usia dini terasa lebih berat dari yang diperkirakan.'),
  p('Cari bantuan segera, menurut Cleveland Clinic, bila anak menunjukkan agresi berat atau merusak barang, memiliki pikiran bunuh diri, mengancam menyakiti orang lain, atau mencoba kabur dari rumah. Dalam situasi darurat, hubungi fasilitas kesehatan terdekat.'),
  p('ODD bukan tanda anak jahat atau orang tua gagal. Dengan evaluasi yang tepat, pengasuhan yang konsisten dan hangat, serta kerja sama dengan sekolah dan tenaga profesional, banyak anak dengan ODD dapat belajar mengelola emosinya dan membangun hubungan yang lebih baik.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(dFaq),
];

articles.push({
  slug: 'oppositional-defiant-disorder-pada-anak',
  titleTag: 'Oppositional Defiant Disorder (ODD) pada Anak: Gejala, Terapi | YUKA',
  metaDesc: 'Oppositional defiant disorder (ODD) pada anak: pengertian, gejala, beda dengan kenakalan biasa dan conduct disorder, penyebab, kaitan dengan ADHD, diagnosis, terapi, dan tips orang tua, berdasarkan MedlinePlus, Cleveland Clinic, CDC, dan AACAP.',
  keywords: 'oppositional defiant disorder, ODD pada anak, gangguan menentang, oppositional defiant disorder adalah, anak suka membantah',
  ogTitle: 'Oppositional Defiant Disorder (ODD) pada Anak',
  ogDesc: 'Panduan untuk orang tua dan guru: mengenali ODD, membedakannya dari kenakalan biasa, dan cara menanganinya.',
  h1: 'Oppositional Defiant Disorder (ODD) pada Anak: Gejala, Penyebab, dan Penanganannya',
  crumb: 'Oppositional Defiant Disorder',
  category: 'Kesehatan',
  datePublished: '2026-12-16T08:00:00+07:00', dateModified: '2026-12-16T08:00:00+07:00',
  dateDisplay: '16 Desember 2026', readTime: '15 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: 'Dokumentasi/artikel/oppositional-defiant-disorder-pada-anak-foto-yuka-1206.webp', w: 1200, h: 800,
    alt: 'Beberapa siswa belajar di lantai ruang kelas dengan meja lipat, didampingi seorang pendamping, dengan mural kupu-kupu di dinding',
    caption: 'Suasana kegiatan belajar di YUKA. Foto ini dokumentasi kegiatan kelas, bukan gambaran kondisi orang di foto.',
    credit: DOK,
  },
  bodyHtml: dBody.join('\n'), faq: dFaq,
  related: [
    { href: '/artikel/adhd-adalah', title: 'ADHD', desc: 'Ciri, penyebab, dan penanganan ADHD.' },
    { href: '/artikel/terapi-perilaku-kognitif-anak', title: 'Terapi Perilaku Kognitif Anak', desc: 'Mengelola pikiran dan emosi.' },
    { href: '/artikel/gangguan-emosional-pada-anak-sekolah', title: 'Gangguan Emosional pada Anak Sekolah', desc: 'Tanda dan dukungan di sekolah.' },
  ],
  tags: ['ODD', 'PerilakuAnak', 'Parenting'],
  sources: [
    { url: URL_MP_ODD, label: 'MedlinePlus: Oppositional defiant disorder (definisi, gejala, kriteria 6 bulan, pemeriksaan, penanganan)' },
    { url: URL_CC_ODD, label: 'Cleveland Clinic: Oppositional Defiant Disorder (kelompok gejala, faktor risiko, kriteria DSM-5, parent management training)' },
    { url: URL_CDC_BEH, label: 'CDC: About Behavior or Conduct Problems in Children (ODD, conduct disorder, penanganan dini)' },
    { url: URL_AACAP_ODD, label: 'AACAP: Children With Oppositional Defiant Disorder (gejala, angka kejadian, terapi, tips orang tua)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan psikolog atau dokter.',
});


// ---------------------------------------------------------------------------
// Artikel 5: gangguan koordinasi perkembangan (DCD / dispraksia) (17 Des 2026)
// Keyword: "gangguan koordinasi perkembangan" (tab Riset Keyword Batch 4, baris 140)
// ---------------------------------------------------------------------------
const URL_NHS_DCD = 'https://www.nhs.uk/conditions/developmental-coordination-disorder-dyspraxia/';
const URL_NHS_DCD_S = 'https://www.nhs.uk/conditions/developmental-coordination-disorder-dyspraxia/symptoms/';
const URL_NHS_DCD_D = 'https://www.nhs.uk/conditions/developmental-coordination-disorder-dyspraxia/diagnosis/';
const URL_NHS_DCD_T = 'https://www.nhs.uk/conditions/developmental-coordination-disorder-dyspraxia/treatment/';
const URL_MP_DCD = 'https://medlineplus.gov/ency/article/001533.htm';

const eSections = [
  ['pengertian', 'Apa itu gangguan koordinasi perkembangan'],
  ['bayi', 'Tanda pada bayi dan balita'],
  ['sekolah', 'Ciri pada anak usia sekolah'],
  ['penyerta', 'Masalah lain dan kondisi yang sering menyertai'],
  ['penyebab', 'Penyebab dan faktor risiko'],
  ['diagnosis', 'Cara diagnosis DCD'],
  ['terapi', 'Terapi dan penanganan'],
  ['dukungan', 'Dukungan di rumah dan sekolah'],
  ['faq', 'Pertanyaan yang sering diajukan'],
];

const eFaq = [
  { q: 'Apa itu gangguan koordinasi perkembangan (DCD)?', a: 'Gangguan koordinasi perkembangan atau developmental coordination disorder (DCD), yang juga dikenal sebagai dispraksia, adalah kondisi yang memengaruhi koordinasi fisik. NHS menyebut kondisi ini membuat anak melakukan kegiatan sehari-hari kurang baik dibanding yang diharapkan untuk usianya dan tampak bergerak dengan canggung.' },
  { q: 'Apa beda DCD dan dispraksia?', a: 'Di Inggris banyak orang memakai istilah dispraksia, tetapi NHS menyebut sebagian besar tenaga kesehatan lebih memilih istilah DCD. Alasannya, dispraksia bisa punya beberapa arti, misalnya juga dipakai untuk gangguan gerak yang muncul belakangan akibat kerusakan otak seperti stroke atau cedera kepala.' },
  { q: 'Apa saja ciri anak dengan DCD?', a: 'NHS menyebut anak dengan DCD bisa kesulitan dalam kegiatan bermain seperti melompat, berlari, menangkap atau menendang bola, naik turun tangga, menulis, menggambar, memakai gunting, berpakaian, mengancingkan baju, mengikat tali sepatu, dan duduk diam. MedlinePlus menambahkan kecanggungan, keterlambatan duduk, merangkak, dan berjalan, serta kesulitan menyeimbangkan diri dengan satu kaki.' },
  { q: 'Pada usia berapa DCD bisa didiagnosis?', a: 'NHS menyebut DCD bisa dicurigai di usia prasekolah, tetapi diagnosis pasti biasanya belum bisa ditegakkan sebelum anak berusia 5 tahun, karena kecepatan perkembangan anak sangat bervariasi.' },
  { q: 'Apakah anak yang ceroboh pasti DCD?', a: 'Tidak. NHS menjelaskan bahwa banyak anak yang tampak ceroboh sebenarnya memiliki keterampilan gerak yang normal untuk usianya. Diagnosis DCD memerlukan penilaian keterampilan motorik dengan tes baku, dan kesulitan geraknya harus berpengaruh nyata pada kegiatan sehari-hari dan prestasi di sekolah.' },
  { q: 'Apakah DCD memengaruhi kecerdasan anak?', a: 'NHS menegaskan DCD tidak memengaruhi tingkat kecerdasan anak. Namun kondisi ini bisa membuat anak lebih sulit belajar, misalnya karena kesulitan menulis, sehingga anak mungkin membutuhkan bantuan tambahan di sekolah.' },
  { q: 'Terapi apa yang membantu anak dengan DCD?', a: 'NHS menyebut terapis okupasi anak dan fisioterapis anak sebagai tenaga utama. Pendekatan yang paling banyak dipakai adalah pendekatan berbasis aktivitas: mengenali kegiatan yang sulit, memecah gerakan menjadi langkah kecil, dan melatihnya rutin. MedlinePlus menyebut pendidikan jasmani dan latihan motorik perseptual sebagai cara terbaik menangani gangguan koordinasi.' },
  { q: 'Apakah DCD bisa sembuh?', a: 'NHS menyebut DCD tidak bisa disembuhkan, tetapi ada cara membantu anak mengelola kesulitannya. Sebagian kecil anak dengan gejala ringan yang didiagnosis dini bisa mengatasi kesulitannya, tetapi sebagian besar membutuhkan bantuan jangka panjang. MedlinePlus menyebut gangguan ini tidak memburuk seiring waktu dan sering berlanjut hingga dewasa.' },
];

addDiagram(`${IMG}/dcd-ciri.webp`, svg.cards('Ciri gangguan koordinasi perkembangan', 'Rangkuman dari NHS dan MedlinePlus', [
  { h: 'Motorik kasar', items: ['Sulit melompat dan berlari', 'Sulit menangkap bola', 'Ragu naik turun tangga'] },
  { h: 'Motorik halus', items: ['Tulisan sulit dibaca', 'Sulit memakai gunting', 'Sulit memakai sendok garpu'] },
  { h: 'Kegiatan harian', items: ['Lama berpakaian', 'Sulit mengancingkan baju', 'Sulit mengikat tali sepatu'] },
  { h: 'Belajar dan sosial', items: ['Sulit fokus dan mengatur diri', 'Lebih baik belajar satu lawan satu', 'Menghindari permainan tim'] },
]));
addDiagram(`${IMG}/dcd-usia.webp`, svg.grid('Tanda DCD menurut usia', 'Rangkuman dari NHS dan MedlinePlus', ['Usia', 'Tanda yang mungkin terlihat', 'Catatan'], [
  ['Bayi (tahun pertama)', 'Terlambat berguling, duduk, merangkak; postur tubuh tidak biasa', 'Tanda bisa datang dan pergi'],
  ['Balita', 'Sulit menyusun balok, belajar makan dengan sendok', 'Belum bisa didiagnosis pasti'],
  ['Usia sekolah', 'Sulit menulis, olahraga, berpakaian, naik tangga', 'Diagnosis pasti mulai usia 5 tahun'],
  ['Remaja', 'Kesulitan tugas tertulis makin menonjol', 'Butuh dukungan sekolah'],
], [260, 520, 328]));
addDiagram(`${IMG}/dcd-langkah.webp`, svg.flow('Pendekatan berbasis aktivitas untuk DCD', 'Disusun dari NHS', [
  { h: 'Kenali kegiatan', d: 'Pilih kegiatan harian yang paling menyulitkan, misalnya memakai baju.' },
  { h: 'Pecah gerakan', d: 'Bagi gerakan menjadi langkah-langkah kecil yang jelas.' },
  { h: 'Rencanakan', d: 'Ajari anak merencanakan tiap langkah sebelum bergerak.' },
  { h: 'Latih rutin', d: 'Ulangi setiap hari dengan dorongan dan pujian.' },
  { h: 'Sesuaikan alat', d: 'Pegangan pensil khusus, sepatu perekat pengganti tali.' },
  { h: 'Aktif bergerak', d: 'Ajak berolahraga rutin sesuai kemampuan anak.' },
]));

const eBody = [
  p('<strong>Gangguan koordinasi perkembangan</strong> atau developmental coordination disorder (DCD), yang juga dikenal sebagai dispraksia, adalah kondisi yang memengaruhi koordinasi fisik anak. ' + ext(URL_NHS_DCD, 'NHS') + ' (layanan kesehatan nasional Inggris) menyebut DCD membuat anak melakukan kegiatan sehari-hari kurang baik dibanding yang diharapkan untuk usianya dan tampak bergerak dengan canggung. ' + ext(URL_MP_DCD, 'MedlinePlus') + ' menggambarkannya sebagai gangguan masa kanak-kanak yang menyebabkan koordinasi buruk dan kecanggungan.'),
  p('Banyak orang tua awalnya mengira anaknya hanya ceroboh, malas menulis rapi, atau tidak suka olahraga. Padahal sebagian anak benar-benar kesulitan mengatur gerak tubuhnya. Artikel ini membahas pengertian DCD, tanda pada bayi dan anak usia sekolah, masalah lain yang sering menyertai, penyebab, cara diagnosis, pilihan terapi, serta dukungan yang bisa diberikan di rumah dan sekolah.'),
  toc(eSections),

  '<h2 id="pengertian">Apa itu gangguan koordinasi perkembangan</h2>',
  p('Melakukan gerakan yang terkoordinasi adalah proses rumit yang melibatkan banyak saraf dan bagian otak. NHS menjelaskan bahwa gangguan di bagian mana pun dalam proses itu dapat menyebabkan kesulitan gerak dan koordinasi. Pada anak dengan DCD, kemampuan koordinasi tidak berkembang sebaik kemampuan lainnya, dan biasanya tidak jelas mengapa.'),
  p('MedlinePlus menyebut sejumlah kecil anak usia sekolah mengalami suatu bentuk gangguan koordinasi perkembangan. Anak dengan kondisi ini bisa kesulitan memegang benda, berjalan tidak stabil, menabrak anak lain, atau tersandung kakinya sendiri. DCD bisa terjadi sendiri, bisa juga bersama ADHD atau gangguan belajar lain seperti gangguan komunikasi atau gangguan menulis.'),
  p('Soal istilah, NHS menjelaskan bahwa di Inggris banyak orang memakai kata dispraksia untuk kesulitan gerak dan koordinasi yang muncul sejak anak kecil. Namun sebagian besar tenaga kesehatan lebih memilih istilah DCD, karena dispraksia bisa punya beberapa arti. Misalnya, dispraksia juga dipakai untuk gangguan gerak yang muncul di kemudian hari akibat kerusakan otak, seperti setelah stroke atau cedera kepala. Sebagian tenaga kesehatan juga memakai istilah gangguan perkembangan spesifik fungsi motorik.'),
  p('Penting dibedakan juga dari apraksia bicara, yaitu kesulitan merencanakan gerakan mulut untuk berbicara. Walaupun NHS menyebut sebagian anak dengan DCD juga kesulitan mengoordinasikan gerakan yang dibutuhkan untuk bicara yang jelas, keduanya kondisi yang berbeda. Penjelasan apraksia bicara ada di artikel ' + a('apraksia-bicara-pada-anak', 'apraksia bicara pada anak') + '.'),
  p('NHS menegaskan DCD tidak memengaruhi tingkat kecerdasan anak. Meski begitu, kondisi ini bisa membuat anak lebih sulit belajar, misalnya karena menulis terasa berat dan lambat, sehingga anak mungkin membutuhkan bantuan tambahan agar bisa mengikuti pelajaran di sekolah.'),

  '<h2 id="bayi">Tanda pada bayi dan balita</h2>',
  p(ext(URL_NHS_DCD_S, 'NHS') + ' menyebut keterlambatan mencapai tonggak perkembangan bisa menjadi tanda awal DCD. Misalnya, bayi butuh waktu sedikit lebih lama dari perkiraan untuk berguling, duduk, merangkak, atau berjalan. NHS juga menyebut tanda lain: bayi menunjukkan posisi tubuh yang tidak biasa pada tahun pertama, balita kesulitan bermain mainan yang butuh koordinasi seperti menyusun balok, dan anak kesulitan belajar makan dengan sendok dan garpu. Menurut NHS, tanda-tanda ini bisa datang dan pergi.'),
  p('MedlinePlus menyebut beberapa gejala yang juga bisa muncul sejak awal kehidupan, yaitu keterlambatan duduk, merangkak, dan berjalan, serta masalah mengisap dan menelan pada tahun pertama. Tahapan gerak bayi yang normal dibahas di artikel ' + a('milestone-motorik-kasar-anak-0-12-bulan', 'milestone motorik kasar anak 0 sampai 12 bulan') + '. Bila bayi lahir prematur, perhitungan tonggak perkembangan memakai usia koreksi, seperti dijelaskan di artikel ' + a('usia-koreksi-bayi-prematur', 'usia koreksi bayi prematur') + '.'),
  diag(`${IMG}/dcd-usia.webp`, 'Tabel visual tanda DCD menurut usia: bayi, balita, usia sekolah, dan remaja', 'Tanda gangguan koordinasi perkembangan menurut usia, dirangkum dari NHS dan MedlinePlus. Ini bukan alat diagnosis.'),
  p('NHS mengingatkan bahwa walaupun tanda DCD sudah ada sejak usia dini, kecepatan perkembangan anak sangat bervariasi. Karena itu diagnosis pasti DCD biasanya belum ditegakkan sampai anak berusia 5 tahun atau lebih. Bagi orang tua, artinya pemantauan perkembangan tetap penting walau diagnosis belum bisa dipastikan. Stimulasi dan terapi tidak perlu menunggu diagnosis resmi.'),

  '<h2 id="sekolah">Ciri pada anak usia sekolah</h2>',
  p('Seiring anak bertambah besar, NHS menyebut kesulitan fisiknya biasanya makin terlihat, disertai masalah di bidang lain. Masalah gerak dan koordinasi tetap menjadi gejala utama DCD.'),
  diag(`${IMG}/dcd-ciri.webp`, 'Diagram empat kartu ciri DCD: motorik kasar, motorik halus, kegiatan harian, serta belajar dan sosial', 'Empat kelompok ciri gangguan koordinasi perkembangan pada anak usia sekolah menurut NHS dan MedlinePlus.'),
  ul([
    '<strong>Kegiatan bermain dan olahraga.</strong> NHS menyebut anak bisa kesulitan melompat dengan satu kaki, melompat, berlari, serta menangkap atau menendang bola. Mereka sering menghindari permainan karena kurang terkoordinasi dan merasa pelajaran olahraga sulit.',
    '<strong>Naik dan turun tangga.</strong> Gerakan bergantian kaki sambil menjaga keseimbangan terasa menantang.',
    '<strong>Menulis, menggambar, dan menggunting.</strong> NHS menyebut tulisan dan gambar anak bisa tampak seperti coretan dan kurang berkembang dibanding teman seusianya. MedlinePlus menambahkan kesulitan mengetukkan satu jari ke jari lain.',
    '<strong>Berpakaian.</strong> Mengenakan baju, mengancingkan kancing, dan mengikat tali sepatu membutuhkan waktu lebih lama.',
    '<strong>Duduk diam.</strong> NHS menyebut anak bisa banyak mengayunkan atau menggerakkan lengan dan kaki.',
  ]),
  p('Anak dengan DCD bisa tampak canggung, sering menabrak benda, menjatuhkan barang, dan sering jatuh. Namun NHS menegaskan bahwa hal ini sendiri belum tentu tanda DCD, karena banyak anak yang tampak ceroboh sebenarnya memiliki keterampilan gerak yang normal untuk usianya. Perbedaan motorik kasar dan halus dijelaskan di artikel ' + a('perbedaan-motorik-kasar-dan-halus', 'perbedaan motorik kasar dan halus') + ', dan tanda keterlambatannya dibahas di artikel ' + a('tanda-keterlambatan-motorik-halus', 'tanda keterlambatan motorik halus') + '.'),
  p('Tabel berikut merangkum kegiatan sehari-hari yang sering sulit bagi anak dengan DCD dan contoh penyesuaian yang disebut NHS dan MedlinePlus.'),
  table('Kesulitan sehari-hari anak dengan DCD dan contoh penyesuaiannya', ['Kegiatan', 'Kesulitan yang sering muncul', 'Contoh penyesuaian'], [
    ['Menulis', 'Tulisan tampak seperti coretan, lambat, cepat lelah', 'Pegangan pensil khusus; komputer untuk mencatat (NHS, MedlinePlus)'],
    ['Berpakaian', 'Sulit mengancingkan baju dan mengikat tali sepatu', 'Sepatu dengan perekat sebagai pengganti tali (NHS)'],
    ['Olahraga', 'Sulit menangkap, menendang, melompat', 'Latihan gerak dipecah menjadi langkah kecil (NHS)'],
    ['Ujian dan tugas sekolah', 'Tugas tertulis menjadi lebih berat saat remaja', 'Tambahan waktu ujian; akses komputer atau laptop (NHS)'],
    ['Makan', 'Sulit memakai sendok, garpu, atau pisau', 'Dilatih bersama terapis okupasi (NHS)'],
  ]),

  '<h2 id="penyerta">Masalah lain dan kondisi yang sering menyertai</h2>',
  p('Selain kesulitan gerak, NHS menyebut anak dengan DCD juga bisa mengalami masalah lain: sulit berkonsentrasi dan fokus pada satu hal lebih dari beberapa menit; sulit mengikuti instruksi dan menyalin informasi, sehingga sering lebih berhasil belajar satu lawan satu daripada dalam kelompok; kurang mampu mengatur diri dan menyelesaikan pekerjaan; lambat mempelajari keterampilan baru sehingga butuh dorongan dan pengulangan; sulit berteman; masalah perilaku yang sering berasal dari rasa frustrasi; serta rasa percaya diri yang rendah.'),
  p('MedlinePlus mencatat komplikasi yang bisa terjadi: masalah belajar, rendahnya harga diri akibat kurang mampu berolahraga dan diejek anak lain, cedera berulang, serta kenaikan berat badan karena anak enggan ikut kegiatan fisik. NHS juga menyebut sebagian anak dengan DCD menjadi kurang bugar karena enggan berolahraga, dan dapat dirundung karena dianggap berbeda atau ceroboh.'),
  p('Menurut NHS, anak dengan DCD juga bisa memiliki kondisi lain, seperti ADHD, disleksia, dan autisme. Kondisi-kondisi ini mungkin perlu ditangani secara terpisah. Penjelasan masing-masing ada di artikel ' + a('adhd-adalah', 'ADHD adalah') + ', ' + a('disleksia-adalah', 'disleksia adalah') + ', dan ' + a('autisme-adalah', 'autisme adalah') + '.'),

  '<h2 id="penyebab">Penyebab dan faktor risiko</h2>',
  p('NHS menyebut biasanya tidak jelas mengapa koordinasi pada anak dengan DCD tidak berkembang sebaik kemampuan lainnya. Namun sejumlah faktor risiko sudah dikenali, yaitu:'),
  ul([
    'Lahir prematur, sebelum minggu ke-37 kehamilan.',
    'Lahir dengan berat badan rendah.',
    'Riwayat DCD dalam keluarga, walaupun belum jelas gen mana yang berperan.',
    'Ibu mengonsumsi alkohol atau obat terlarang selama kehamilan.',
  ]),
  p('Faktor risiko bukan penyebab pasti. Banyak anak dengan faktor risiko tersebut berkembang tanpa DCD, dan sebaliknya sebagian anak dengan DCD tidak memiliki faktor risiko yang jelas. Yang lebih penting bagi orang tua adalah mengenali tanda sejak awal dan mencari bantuan.'),

  '<h2 id="diagnosis">Cara diagnosis DCD</h2>',
  p(ext(URL_NHS_DCD_D, 'NHS') + ' menyebut diagnosis DCD biasanya ditegakkan oleh dokter anak, sering bekerja sama dengan terapis okupasi. Penilaian bisa melibatkan dokter anak, terapis okupasi anak yang menilai kemampuan kegiatan sehari-hari seperti memakai alat makan dan berpakaian, fisioterapis anak yang menilai keterampilan gerak, serta psikolog pendidikan. Kadang dokter spesialis saraf anak dilibatkan untuk menyingkirkan kondisi saraf lain.'),
  p('Menurut NHS, diagnosis memerlukan penilaian keterampilan motorik dengan tes baku yang dibandingkan dengan anak seusianya. Salah satu metode yang biasa dipakai adalah Movement ABC, yang menguji keterampilan motorik kasar seperti bergerak, melompat, dan menjaga keseimbangan, serta keterampilan motorik halus.'),
  p('NHS menyebut anak biasanya perlu memenuhi semua kriteria berikut untuk didiagnosis DCD: keterampilan motoriknya jauh di bawah yang diharapkan untuk usianya dan kesempatan belajar yang sudah ia dapat; kurangnya keterampilan motorik itu berpengaruh nyata dan terus-menerus pada kegiatan sehari-hari dan prestasi sekolah; gejalanya muncul sejak tahap awal perkembangan; dan kesulitan geraknya tidak lebih tepat dijelaskan oleh keterlambatan menyeluruh atau kondisi medis lain seperti cerebral palsy atau distrofi otot.'),
  p('MedlinePlus juga menegaskan bahwa penyebab fisik dan jenis gangguan belajar lain harus disingkirkan sebelum diagnosis dipastikan. Kondisi yang perlu dibedakan dibahas di artikel ' + a('cerebral-palsy-adalah', 'cerebral palsy adalah') + ' dan ' + a('distrofi-otot-duchenne-pada-anak', 'distrofi otot Duchenne pada anak') + '. Di Indonesia, pemeriksaan bisa dimulai dari dokter anak atau puskesmas, lalu dirujuk ke klinik tumbuh kembang, dokter rehabilitasi medik, atau terapis okupasi.'),
  p('NHS mencatat bahwa diagnosis yang tepat membantu orang tua memahami kesulitan anaknya dan membuka akses ke dukungan yang sesuai, sekaligus dapat mengurangi stres yang dialami orang tua dan anak.'),

  '<h2 id="terapi">Terapi dan penanganan</h2>',
  p(ext(URL_NHS_DCD_T, 'NHS') + ' menyebut DCD tidak bisa disembuhkan, tetapi ada cara membantu anak mengelola kesulitannya. Sebagian kecil anak, biasanya yang gejalanya ringan dan didiagnosis dini, dapat belajar mengatasi kesulitannya. Namun sebagian besar anak membutuhkan bantuan jangka panjang. Rencana terapi yang disesuaikan, ditambah bantuan di sekolah, dapat membantu anak mengelola banyak kesulitan fisiknya, meningkatkan rasa percaya diri, dan tumbuh menjadi orang dewasa yang mampu menyesuaikan diri.'),
  p('<strong>Terapis okupasi anak.</strong> NHS menyebut terapis okupasi menilai kemampuan anak dalam kegiatan sehari-hari seperti memakai alat makan, berpakaian, ke toilet, bermain, dan kegiatan motorik halus seperti menulis, lalu bekerja bersama anak, pengasuh, dan guru untuk mencari cara mengatasinya. Gambaran terapi okupasi ada di artikel ' + a('terapi-okupasi', 'terapi okupasi') + '.'),
  p('<strong>Fisioterapis anak.</strong> Menurut NHS, fisioterapis menilai kemampuan anak dan membuat rencana terapi khusus, yang bisa mencakup kegiatan untuk melatih berjalan, berlari, keseimbangan, dan koordinasi. Contoh latihan yang aman di rumah ada di artikel ' + a('latihan-fisioterapi-anak-di-rumah', 'latihan fisioterapi anak di rumah') + '.'),
  diag(`${IMG}/dcd-langkah.webp`, 'Diagram alur enam langkah pendekatan berbasis aktivitas: kenali kegiatan, pecah gerakan, rencanakan, latih rutin, sesuaikan alat, dan aktif bergerak', 'Langkah pendekatan berbasis aktivitas untuk anak dengan DCD, disusun dari penjelasan NHS.'),
  p('<strong>Pendekatan berbasis aktivitas.</strong> NHS menyebut ini sebagai salah satu intervensi utama. Terapis bersama orang tua dan anak mengenali kegiatan tertentu yang sulit, lalu mencari cara mengatasinya: memecah gerakan menjadi langkah kecil, mengajari anak merencanakan tiap gerakan, dan melatihnya secara rutin. Anak juga bisa dibantu dengan menyesuaikan tugas, misalnya memasang pegangan khusus pada pena atau memakai sepatu berperekat pengganti tali. NHS menyebut olahraga teratur umumnya bermanfaat bagi anak dengan DCD. Ada pula pendekatan berbasis fungsi tubuh yang melatih keterampilan gerak secara umum, tetapi NHS menyebut pendekatan ini dianggap tidak seefektif pendekatan berbasis aktivitas.'),
  p('MedlinePlus menyebut pendidikan jasmani dan latihan motorik perseptual, yaitu menggabungkan gerakan dengan tugas berpikir seperti berhitung atau membaca, sebagai cara terbaik menangani gangguan koordinasi. Memakai komputer untuk mencatat dapat membantu anak yang kesulitan menulis. MedlinePlus juga mencatat anak dengan DCD lebih mungkin mengalami kelebihan berat badan, sehingga mendorong aktivitas fisik penting untuk mencegah obesitas.'),
  p('Kondisi penyerta ditangani sesuai kebutuhannya. NHS menyebut anak yang juga memiliki ADHD dapat memperoleh manfaat dari obat sesuai arahan dokter, anak dengan disleksia dari intervensi pendidikan khusus untuk membaca dan menulis, anak autis dari program khusus untuk komunikasi dan interaksi sosial, dan anak dengan kesulitan bicara dari terapi wicara.'),
  p('Bila anak juga kesulitan berbicara dengan jelas, NHS menyebut terapis wicara dapat menilai kemampuan bicaranya dan membantu anak berkomunikasi sebaik mungkin. Latihannya bisa berupa gerakan bibir atau lidah dengan cara tertentu, berlatih mengucapkan bunyi tertentu, dan belajar mengendalikan napas. NHS juga mencatat bahwa kebutuhan anak berubah seiring usia. Saat anak lebih besar, terapi okupasi khusus untuk masalah menulis bisa kembali bermanfaat, dan remaja dengan DCD sering tetap membutuhkan dukungan orang tua yang cukup besar di samping terapi yang mereka jalani. Karena itu, rencana terapi sebaiknya ditinjau ulang secara berkala bersama tim, misalnya saat anak naik kelas atau pindah jenjang sekolah.'),
  p('NHS juga mengingatkan agar berhati-hati terhadap terapi alternatif yang menjanjikan kesembuhan. Menurut NHS, biasanya tidak ada bukti ilmiah yang mendukung terapi alternatif untuk DCD, dan terapi semacam itu bisa mahal serta menyita waktu. NHS juga mencatat bahwa masalah koordinasi kadang membaik dengan sendirinya seiring waktu.'),

  '<h2 id="dukungan">Dukungan di rumah dan sekolah</h2>',
  p('Kemampuan yang dilatih di ruang terapi perlu dipraktikkan setiap hari. Beberapa langkah yang bisa dilakukan orang tua, disusun dari anjuran NHS dan MedlinePlus:'),
  ul([
    '<strong>Latih satu keterampilan dalam langkah kecil.</strong> Misalnya memakai kaus: masukkan kepala, lalu tangan kanan, lalu tangan kiri. Ulangi setiap pagi sampai lancar, baru lanjut ke keterampilan berikutnya.',
    '<strong>Pilih alat yang memudahkan.</strong> Pegangan pensil, gunting khusus anak, sepatu berperekat, atau baju tanpa kancing mengurangi frustrasi dan memberi anak kesempatan mandiri.',
    '<strong>Ajak bergerak dengan cara menyenangkan.</strong> Bersepeda roda bantu, berenang, atau bermain lempar tangkap bola besar membantu koordinasi sekaligus kebugaran. Ide permainan ada di artikel ' + a('permainan-motorik-kasar', 'permainan motorik kasar') + ' dan ' + a('kegiatan-motorik-halus', 'kegiatan motorik halus') + '.',
    '<strong>Rayakan usaha, bukan hanya hasil.</strong> MedlinePlus mencatat rendahnya harga diri sebagai komplikasi DCD. Pujian atas kemajuan kecil membantu anak tetap mau mencoba.',
    '<strong>Beri waktu lebih.</strong> Bangunkan anak lebih awal agar tidak terburu-buru saat berpakaian dan bersiap ke sekolah.',
  ]),
  dok('Dokumentasi/artikel/gangguan-koordinasi-perkembangan-dcd-foto-yuka-1206-2.webp', 'Sekelompok anak dan remaja berkaus merah muda dan putih berpose merentangkan tangan di depan pintu candi batu', 'Kegiatan luar kelas bersama siswa YUKA di situs candi. Kegiatan fisik bersama memberi kesempatan anak bergerak dengan gembira. Foto ini dokumentasi kegiatan, bukan gambaran kondisi orang di foto.'),
  p('Di sekolah, NHS menyebut guru dapat mengajukan tambahan waktu ujian bagi anak yang lebih besar, dan akses ke komputer membuat pekerjaan rumah lebih mudah. NHS juga mencatat kesulitan sekolah, terutama tugas tertulis, bisa makin menonjol saat remaja, sehingga terapi okupasi untuk masalah menulis bisa bermanfaat saat anak lebih besar. Anak dengan DCD juga sering lebih berhasil belajar dengan pendampingan satu lawan satu.'),
  p('Untuk latihan menulis di rumah, mulai dari kegiatan yang menguatkan tangan dan jari sebelum menulis, seperti meremas plastisin, menjepit dengan penjepit jemuran, atau mewarnai bidang besar. Duduk dengan kaki menapak dan meja setinggi siku juga membantu anak lebih stabil saat menulis. Bila tulisan tetap sangat lambat, bicarakan dengan guru agar anak boleh menjawab sebagian tugas secara lisan atau mengetik, sesuai anjuran NHS dan MedlinePlus tentang pemakaian komputer.'),
  p('Guru olahraga dapat membantu dengan memberi peran yang sesuai kemampuan, memecah gerakan menjadi tahap sederhana, dan mencegah ejekan dari teman. Kerja sama antara orang tua, guru, dan terapis membuat anak mendapat pesan yang sama di semua tempat. Panduan memahami kesulitan belajar ada di artikel ' + a('kesulitan-belajar', 'kesulitan belajar') + '.'),
  p('Menurut NHS, walaupun koordinasi fisik anak dengan DCD cenderung tetap di bawah rata-rata, hal ini sering menjadi masalah yang lebih kecil seiring bertambahnya usia karena anak mengembangkan strategi untuk mengatasinya. Dengan diagnosis yang tepat, terapi yang terarah, dan dukungan yang sabar, anak dengan gangguan koordinasi perkembangan dapat tumbuh percaya diri dan mandiri.'),

  '<h2 id="faq">Pertanyaan yang sering diajukan</h2>',
  faqBlock(eFaq),
];

articles.push({
  slug: 'gangguan-koordinasi-perkembangan-dcd',
  titleTag: 'Gangguan Koordinasi Perkembangan (DCD/Dispraksia) pada Anak | YUKA',
  metaDesc: 'Gangguan koordinasi perkembangan (DCD) atau dispraksia pada anak: pengertian, tanda pada bayi dan anak sekolah, kondisi penyerta, faktor risiko, diagnosis, terapi okupasi dan fisioterapi, serta dukungan di rumah dan sekolah, berdasarkan NHS dan MedlinePlus.',
  keywords: 'gangguan koordinasi perkembangan, developmental coordination disorder, DCD, dispraksia pada anak, anak canggung',
  ogTitle: 'Gangguan Koordinasi Perkembangan (DCD) pada Anak',
  ogDesc: 'Panduan untuk orang tua dan guru: mengenali DCD atau dispraksia, cara diagnosis, terapi, dan dukungan sehari-hari.',
  h1: 'Gangguan Koordinasi Perkembangan (DCD) pada Anak: Ciri, Diagnosis, dan Terapi',
  crumb: 'Gangguan Koordinasi Perkembangan',
  category: 'Kesehatan',
  datePublished: '2026-12-17T08:00:00+07:00', dateModified: '2026-12-17T08:00:00+07:00',
  dateDisplay: '17 Desember 2026', readTime: '15 menit baca',
  authorName: 'Tim YUKA',
  image: {
    file: 'Dokumentasi/artikel/gangguan-koordinasi-perkembangan-dcd-foto-yuka-1206.webp', w: 1200, h: 800,
    alt: 'Rombongan siswa, guru, dan pendamping YUKA duduk dan berdiri di tangga batu sebuah candi',
    caption: 'Kegiatan kunjungan bersama siswa YUKA ke situs candi. Foto ini dokumentasi kegiatan, bukan gambaran kondisi orang di foto.',
    credit: DOK,
  },
  bodyHtml: eBody.join('\n'), faq: eFaq,
  related: [
    { href: '/artikel/terapi-okupasi', title: 'Terapi Okupasi', desc: 'Melatih kemandirian sehari-hari.' },
    { href: '/artikel/perbedaan-motorik-kasar-dan-halus', title: 'Motorik Kasar dan Halus', desc: 'Perbedaan dan contohnya.' },
    { href: '/artikel/latihan-fisioterapi-anak-di-rumah', title: 'Latihan Fisioterapi di Rumah', desc: 'Latihan gerak yang aman.' },
  ],
  tags: ['DCD', 'Dispraksia', 'Motorik'],
  sources: [
    { url: URL_NHS_DCD, label: 'NHS: Developmental co-ordination disorder (dyspraxia) in children (pengertian, istilah, faktor risiko)' },
    { url: URL_NHS_DCD_S, label: 'NHS: DCD in children, Symptoms (tanda pada bayi dan anak, kondisi penyerta)' },
    { url: URL_NHS_DCD_D, label: 'NHS: DCD in children, Diagnosis (tenaga penilai, Movement ABC, kriteria diagnosis)' },
    { url: URL_NHS_DCD_T, label: 'NHS: DCD in children, Treatment (terapi okupasi, fisioterapi, pendekatan berbasis aktivitas)' },
    { url: URL_MP_DCD, label: 'MedlinePlus: Developmental coordination disorder (gejala, penanganan, komplikasi, prognosis)' },
  ],
  sourcesCheckedNote: 'Sumber diperiksa 6 Desember 2026. Artikel ini informasi umum untuk orang tua dan guru, bukan pengganti pemeriksaan dokter atau terapis.',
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
