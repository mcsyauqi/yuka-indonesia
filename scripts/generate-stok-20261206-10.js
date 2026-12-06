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
