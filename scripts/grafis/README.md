# Grafis artikel YUKA

Aturan Syauqi 25 Des 2026: grafis harus membantu pembaca paham dan betah. Acuan yang disetujui: satu gagasan per
grafis, diceritakan lewat adegan; judul pendek berupa kesimpulan; susunan berbeda antar grafis di satu artikel; latar
bergantian; kata sedikit yang menempel pada gambarnya. Tabel, daftar poin, dan kotak teks sebagai gambar ditolak.
Data yang memang tabel ditulis sebagai `<table>` HTML di artikel.

## Urutan kerja

1. Tulis `spec/<slug>.json` (contoh: `spec/gangguan-artikulasi-pada-anak.json`). Tiap panel: `h` (2 sampai 4 kata), `d`
   (satu baris pendek), dan `gambar` (deskripsi adegan bahasa Inggris, spesifik ke topik, tanpa tulisan di dalamnya).
2. `node scripts/grafis/adegan.js <slug>` membuat adegan yang belum ada. LIHAT hasilnya satu per satu.
3. `node scripts/grafis/buat.js <slug>` merender ke `assets/images/artikel/<id>-g3.webp`. LIHAT hasilnya.
   Mengubah grafis yang sudah tayang: `--versi g3`, jangan menimpa berkas (cache).
4. Pasang lewat `figure()` dari `kit.js`, atau `buat.js --pasang <slug>` untuk mengganti grafis ber-id sama.
5. `node scripts/check-grafis.js artikel/<slug>.html` wajib lolos.

## Susunan (`tata`) dan latar (`tema`: lavender, krem, kuning, navy, biru)

| tata | Cocok untuk |
|---|---|
| `jalan` | langkah berurutan, 3 sampai 6 pemberhentian di jalan berkelok |
| `tangga` | hal yang meningkat: usia, keparahan, sebelum sampai sesudah |
| `belah`, `belah4` | dua kondisi yang berlawanan (2 atau 4 adegan) |
| `kuadran` | empat sisi dari satu hal |
| `lapis` (`kolam` untuk air) | tiga atau empat bagian, pita warna bergantian |
| `papan` | kumpulan contoh, foto tempel 4 sampai 6 |
| `rumah` | hal yang dilakukan di rumah atau oleh satu tim, 6 ruangan |
| `komik` | cerita atau contoh ucapan dengan balon kata |
| `awan` | perasaan atau fungsi |
| `obrolan` | pertanyaan dan jawaban |
| `angka` | persentase dengan 100 orang, atau angka besar |
| `rentang` | rentang usia dalam bulan, `r: [dari, sampai]` per panel |
| `skor`, `boleh`, `jantung`, `kaki` | bentuk khusus, lihat `tata.js` dan `gambar-kode.js` |

## Yang ditolak skrip

Susunan berulang di satu artikel, latar sama berurutan, judul berupa label ("Jenis-jenis X"), panel tanpa adegan, daftar
poin, teks panel lebih dari 95 huruf, huruf di bawah 28 px pada kanvas 800 px (12 px di layar 390), teks meluber, em dash.

## Batas

- Fakta sama persis dengan isi dan sumber artikel. Topik kesehatan: jangan menambah klaim, termasuk di judul grafis.
- Orang, tempat, dan kegiatan nyata YUKA memakai foto asli berkredit. Tokoh nyata tidak digambar wajahnya.
- Anak digambar berpakaian lengkap; di kolam memakai baju renang berlengan.

## Menambah grafis baru ke artikel lama

Isi `setelah` (id `<h2>`) dan `caption` di spec, lalu `buat.js --pasang <slug>`: grafis dipasang sesudah paragraf pertama
bagian itu. Tiap artikel minimal 3 gambar isi, foto berkredit ikut dihitung. Pasang di tempat yang butuh penjelasan.

## Tunggakan

`node scripts/check-grafis.js --kurang-gambar` menghitung artikel lama yang gambar isinya belum sampai 3
(`kurang-gambar.json`, terbaru dulu, daftarnya beku).

`node scripts/check-grafis.js --tunggakan` menghitung artikel lama yang grafisnya belum digambar ulang (`tunggakan.json`,
terbaru dulu, daftarnya beku). Id grafis baru = nama berkas lama tanpa akhiran.
