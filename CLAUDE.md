# Yuka Indonesia - yukaindonesia.com

## Project Snapshot (Updated 2026-05-13)

YUKA Indonesia adalah static HTML SEO/fundraising site untuk Yayasan Ukhuwah Kaffah Amanatullah, fokus pendidikan inklusi anak berkebutuhan khusus (ABK), donasi, zakat, CSR pendidikan, terapi, dan edukasi orang tua/guru.

### Brand & Audience
- Brand: YUKA - Yayasan Ukhuwah Kaffah Amanatullah
- Program utama: Sekolah Inklusi Taruna Imani, pendidikan inklusi ABK, program terapi, donasi/beasiswa, sosial dan dakwah Islam
- Target: orang tua ABK, donatur, relawan, guru/pendamping pendidikan khusus, perusahaan CSR
- Tone: hangat, caring, profesional, informatif, islami
- Visual: lihat bagian "Desain situs" di bawah (desain 2026-12-23).

### Tech Stack
- Static HTML + CSS + vanilla JS, no app framework
- **Production host verified live 31 July 2026: Coolify on the personal Hostinger box `72.61.143.148` (`srv1843042`), NOT Vercel.** Traefik terminates TLS, the app container is `nginx:alpine` serving the repo as static files. No `x-vercel-id` / `x-vercel-cache` headers on any canonical URL.
  - Coolify dashboard: https://coolify.mcsyauqi.com · application uuid `9jodtdgn6snrqsqaxqw0gav8` · name `yuka-indonesia` · build pack `static` · branch `main`
  - Domains bound to the app: `yukaindonesia.com`, `www.yukaindonesia.com`, `yuka-test.mcsyauqi.com`
  - API token in root `.env` as `HOSTINGER3_COOLIFY_API_TOKEN`
- **Routing and headers live in the Coolify field `custom_nginx_configuration`, not in the repo.** `vercel.json` is dead config kept only as a record of intended routing; editing it changes nothing in production. To read or change the real config, use the Coolify API (`GET`/`PATCH /api/v1/applications/9jodtdgn6snrqsqaxqw0gav8`, value must be **base64 encoded** on PATCH or the API replies 422).
- Active nginx rules (as of 31 July 2026): clean URLs via `try_files $uri $uri.html $uri/index.html =404`, `301` from `/x.html` to `/x`, real `404` for unknown paths (`error_page 404 /404.html` plus an exact-match `location = /404.html { internal; }` so the internal redirect is not swallowed by the `.html` stripping regex), and security headers `Strict-Transport-Security` (max-age 31536000, includeSubDomains), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`.
- **Deploy procedure (final):**
  1. Content or code change: commit and `git push origin main`. The GitHub push webhook triggers a Coolify build automatically, no manual call needed.
  2. Config-only change (nginx, env, domains): `PATCH` the app via the Coolify API, then `POST https://coolify.mcsyauqi.com/api/v1/deploy?uuid=9jodtdgn6snrqsqaxqw0gav8&force=true` (this endpoint is POST-only, a GET replies 405).
  3. Poll `GET /api/v1/deployments/applications/9jodtdgn6snrqsqaxqw0gav8?take=3` until `status` is `finished` (a static build takes roughly 40 to 60 seconds). Never treat "queued" as done.
  4. Verify live: fetch the canonical URL with a cache-busting query and confirm the expected revision marker, header, or status code actually appears. A `200` alone is not proof.
  5. Rollback: the previous nginx config is kept as a copy in the session scratchpad, and Coolify keeps the prior image for redeploy.
- Main config: `vercel.json`, `robots.txt`, `llms.txt`
- CSS: `assets/css/style.css` (sumber) dan `assets/css/style.min.css` (hasil `node scripts/redesign/minify-css.js`)
- JS: `assets/js/main.js` (disalin apa adanya ke `assets/js/main.min.js`), `assets/js/analytics.js`
- Analytics: GA4 `G-LDXC5GQF61`

### Core Site Files
- Main pages: `index.html`, `tentang.html`, `program.html`, `donasi.html`, `blog.html`, `galeri.html`, `kontak.html`, `404.html`
- Commercial landing pages: `yayasan-abk-yogyakarta.html`, `sekolah-inklusi-sleman.html`, `donasi-pendidikan-abk.html`, `zakat-pendidikan-abk.html`, `csr-pendidikan-inklusi.html`
- Articles: 65 HTML files under `artikel/`
- Sitemaps: `sitemap.xml`, `sitemap-pages.xml`, `sitemap-articles.xml`, `sitemap-images.xml`, `sitemap-index.xml`
- RSS: `feed.xml`
- Assets: `Dokumentasi/`, `Logo/`, `Team/`, `Flyer Zakat/`, `Sertifikat dan Legalitas/`, `assets/images/banks/`
- Report theme assets: `report-assets/brand.json`, `report-assets/header.html`, `report-assets/footer.html`

### Publish Automation

**Batas keras 3 artikel per tanggal terbit (Syauqi 2026-10-19).** Hitungan = file `artikel/*.html` per `datePublished` + entri `publish-schedule.json`. Hari normal 1; 2-3 hanya untuk menambal hari kosong. Berlaku untuk antrean, artikel yang di-commit langsung (agen/MinTiv), dan pemindahan dari `publish-schedule-backlog.json`. Sebelum mengantrekan/menerbitkan: `node scripts/daily-cap.js next-free` (tanggal kosong berikutnya); dry-run `node scripts/daily-cap.js check --add YYYY-MM-DD`. Pengaman: `publish-scheduled.yml` menjalankan `daily-cap.js defer` sebelum publish (kelebihan dipindah ke tanggal kosong berikutnya, datePublished file ikut) dan `check` di akhir (merah kalau > 3); `article-skeleton-gate.yml` menjalankan `check` tiap push artikel/antrean. Pelanggaran yang memicu aturan ini: 11 Okt 14, 12 Okt 7, 16 Okt 6, 17 Okt 4 (batch agen di-commit langsung di samping artikel terjadwal). Artikel yang sudah tayang jangan diubah tanggalnya.
- **Artikel antrean tertutup sebelum tanggalnya (Syauqi 2026-12-23).** Tiap kali menambah, memindah, atau menghapus entri `publish-schedule.json`, jalankan `node scripts/tutup-antrean.js` dan commit `.dockerignore` bersamanya. Skrip itu mengecualikan berkas antrean dari situs (404); `publish-scheduled.yml` membukanya lagi saat terbit.
- Scheduled publish workflow: `.github/workflows/publish-scheduled.yml`
- Runs daily at 02:00 UTC / 09:00 WIB
- Reads `publish-schedule.json`
- For entries with `date <= today`, inserts clean article cards into `blog.html`, regenerates `sitemap.xml`, `sitemap-pages.xml`, and `sitemap-articles.xml` via `scripts/regen-sitemaps.js`, removes published entries from `publish-schedule.json`, commits, pushes, and sends email notification
- Important: before relying on scheduled publish, check that referenced article files actually exist.

### Sitemap Decision
- Decision 2026-05-28: keep the multi-sitemap structure (`sitemap.xml`, `sitemap-pages.xml`, `sitemap-articles.xml`, `sitemap-images.xml`, `sitemap-index.xml`) and make article/page sitemap sync automatic instead of deleting split sitemaps.
- Source of truth for article URLs: `artikel/*.html`.
- Regeneration command: `node scripts/regen-sitemaps.js`.
- Scheduled publish workflow calls the generator after publishing due articles so `sitemap-articles.xml` no longer lags behind `sitemap.xml`.

### Current Data Snapshot (2026-05-13)
- `publish-schedule.json`: 428 remaining entries
- Existing files referenced by schedule: 26
- Missing future article files referenced by schedule: 402
- Sitemaps: `sitemap.xml` 77 URLs, `sitemap-pages.xml` 12 URLs, `sitemap-articles.xml` 65 URLs, `sitemap-images.xml` 303 URLs, `sitemap-index.xml` 3 refs
- `feed.xml`: 65 items
- Keyword data:
  - `YUKA_Keyword_Database.xlsx`
  - `keyword_research_new.json` 280 rows
  - `keyword_research_filtered.json` 183 rows
  - `keyword_research_batch3.json` 47 rows
  - `data/new_keywords_batch4.json` 275 keywords
  - `data/new_keywords_expanded.json` 421 keywords
- GSC/report data lives under `data/` and `reports/`

### Important Current Caveats
- 65/65 article files currently have clean canonical URLs, no article `.html` hrefs, no `.html` social-share URLs, GA4 present, and `analytics.js` present.
- `blog.html` top article card links have been normalized to clean URLs; local audit currently reports 0 `.html` article-card links.
- `donasi.html` includes impact-based nominal cards before the bank-transfer block to improve donation conversion clarity.
- `tentang.html` uses `Logo/Logo.webp` in the logo meaning section; local image audit currently reports 0 referenced images over 1MB.
- Many report/script/screenshot artifacts are untracked existing work. Do not delete or reset them unless explicitly asked.
- `data/node_modules/` is dependency code for report/doc generation; do not treat it as project source.
- Latest observed Git HEAD during scan: check `git rev-parse --short HEAD` before making release/deploy claims.

## Desain situs: "Donasi yang Jelas" (dipasang 2026-12-23, pilihan Syauqi)

**Aturan utama: redesign tidak mengubah konten.** Kata, judul, alamat, meta, schema, tautan, dan alt tetap; yang boleh diubah lewat berkas gaya hanya tampilan.

- **Satu sumber gaya:** `assets/css/style.css`. Sesudah mengubahnya: `node scripts/redesign/minify-css.js`, lalu `node scripts/redesign/pasang-desain.js --semua` (memperbarui nomor versi di semua halaman). JANGAN menulis `<style>` per halaman atau atribut `style`; pemasang membuangnya.
- **Halaman baru dari generator mana pun:** `node scripts/redesign/pasang-desain.js artikel/<slug>.html`. `renderArticlePage()` dan `publish-scheduled.yml` sudah memanggilnya. Pemeriksa: `node scripts/redesign/pasang-desain.js --cek` wajib nol.
- **Huruf:** Poppins 400/500/600/700 dilayani sendiri dari `assets/fonts/` (tanpa Google Fonts), Amiri hanya untuk teks Arab. h1 54-57 px, h2 38 px, tebal 700, rata kiri.
- **Warna:** navy `#2B3A67`, navy tua `#1A2544`, kuning `#FFD700`, lavender `#E8EAF6`, abu `#F5F5F5`, krem `#FFF8E6` (garis `#EED98A`, khusus kotak baca juga dan peringatan), kaki halaman `#212121`, teks `#4D5263`.
- **Ciri:** pita navy dengan foto rapat ke tepi kanan (`.hr`, `.lp-hero`, `.article-header .ah-atas`); bilah kuning berisi fakta (rekening, angka, breadcrumb, tanggal artikel: `.dn`, `.trust`, `.breadcrumb`, `.ah-bilah`); kolom bergaris atas tebal 4 px, yang terakhir kuning (`.programs-grid`, `.kolom`); kartu kuitansi bersobekan titik dengan nominal miring (`.kuitansi`, `.miring`); stabilo kuning pada kalimat (`.stabilo`); ajakan di bilah kuning (`.ajakan`, `.cta-section`); daftar isi menempel di kolom kiri artikel (`.toc`).
- **Sudut:** tombol 8 px, foto 12 px, blok besar 16 px.
- **Dilarang kembali:** gradien, kaca buram, bintik melayang, tombol pil, kartu putih berbayang dengan ikon dalam lingkaran, garis aksen di kiri kotak, judul rata tengah, animasi muncul saat digulir (AOS), Swiper, `home.js`.
- **Foto:** hanya foto yang sudah tayang; foto anak lain menunggu izin orang tua.
- **Panduan merek:** folder Drive https://drive.google.com/drive/folders/1scDLm2RE-7oNti7GtUu9sezG0mtQ6BSJ (versi lama di subfolder "Versi lama").
- **Kembali ke versi lama:** tag git `sebelum-redesign-2026-12-23`. Daftar halaman dan kemajuan: `REDESIGN-HALAMAN.md`.

## Grafis artikel dan daftar isi (WAJIB, Syauqi 2026-12-25)

- **Grafis harus menjelaskan lewat gambar**, bukan tabel atau kotak teks polos ("grafis itu bisa membantu pembaca stay atau betah"). Berlaku untuk semua artikel. Satu-satunya pembuatnya `scripts/grafis/` (baca `scripts/grafis/README.md`): satu gagasan per grafis, judul berupa kesimpulan, susunan berbeda antar grafis, latar bergantian, adegan spesifik ke topik, kata sedikit. `scripts/lib/diagram-svg.js` sudah dimatikan.
- Data yang memang tabel ditulis sebagai `<table>` HTML. Fakta di grafis sama persis dengan isi dan sumber artikel.
- LIHAT tiap adegan dan tiap grafis sebelum dipasang. Nama berkas baru untuk tiap perubahan (`-g2`, `-g3`), jangan menimpa.
- Gerbang: `node scripts/check-grafis.js artikel/<slug>.html`, dipanggil `renderArticlePage()`, `publish-scheduled.yml`, dan `article-skeleton-gate.yml` (artikel sejak 2026-10-10 di luar daftar tunggakan). Jangan dilonggarkan.
- **Minimal 3 gambar isi per artikel** (Syauqi 2026-12-25), foto berkredit ikut dihitung; gerbang menolak yang kurang. Artikel lama yang belum sampai: `scripts/grafis/kurang-gambar.json`, hanya boleh menyusut, jangan ditambah. Tangkapan layar situs orang (sisa panah atau titik penggeser) dan foto yang sumber lisensinya meragukan ditolak walau ada di Wikimedia Commons.
- Sisa artikel lama: `node scripts/check-grafis.js --tunggakan` (daftar `scripts/grafis/tunggakan.json`, terbaru dulu).
- **Gambar utama artikel** (26 Des 2026): harus menggambarkan topiknya, tajam (lebar asli minimal 1200 px, bukan hasil perbesaran), tanpa pita putih/hitam. Foto kegiatan YUKA hanya bila kegiatannya memang cocok; selain itu pakai ilustrasi bergaya situs (`assets/images/artikel/<slug>-hero-ilustrasi.webp`, kredit "Ilustrasi: YUKA."). Alt menulis apa yang benar-benar terlihat, jangan mengarang kegiatan yang tidak ada di foto.
- **Daftar isi wajib ada dan menandai bagian yang sedang dibaca** di semua artikel. Penandanya `initDaftarIsiAktif()` di `assets/js/main.js`; artikel tanpa daftar isi mendapatkannya otomatis dari `scripts/redesign/pasang-desain.js`.
- **Tata letak artikel (layar lebar):** kelompok daftar isi + jarak + artikel di tengah layar; daftar isi 220 sampai 280 px, jarak 40 sampai 72 px, artikel 680 sampai 860 px (sekarang 264 + 56 + 780).

## Foto real Dokumentasi YUKA: minimal 1 dari 3 artikel (WAJIB, directive Syauqi 2026-12-02)

"Paling tidak satu dari tiga artikel menggunakan foto real milik kita sendiri dari folder foto real, yang relevan."

- Berlaku untuk setiap artikel baru, artikel terjadwal, dan generator batch apa pun. Urutkan artikel menurut `datePublished` (termasuk yang terjadwal): setiap tiga artikel berurutan wajib memuat minimal satu artikel dengan foto dari `Dokumentasi/` (hero atau gambar isi).
- Gate: `node scripts/check-foto-dokumentasi.js` (30 artikel terbaru, exit 1 bila ada jendela tiga tanpa foto; `--list` untuk status per artikel). Jalankan SEBELUM commit artikel baru. Kalau artikel yang kamu tulis jatuh di jendela tanpa foto, artikel itu yang wajib memakai foto Dokumentasi.
- Cara pasang: LIHAT fotonya dulu (nama berkas sering bohong; sebagian berkas di `Dokumentasi/` bukan foto asli, mis. `jadwal-visual-anak-autis-*.webp` ilustrasi AI). Potong ulang ke berkas BARU `Dokumentasi/artikel/<slug>-foto-yuka-<mmdd>.webp` (1200x800), jangan menimpa berkas lama. Kredit di figcaption: `<span class="kredit">Foto: Dokumentasi YUKA (Yayasan Ukhuwah Kaffah Amanatullah).</span>`. Hero = ganti juga og:image, twitter:image, ImageObject JSON-LD (url, caption, creditText), dan kartu di `blog.html`.
- Relevan: foto harus nyambung dengan bagian artikel (kelas/belajar untuk topik sekolah, kunjungan untuk social story, kelas memasak untuk kemandirian). Alt dan caption menggambarkan apa yang benar-benar tampak.
- Martabat dan privasi: DILARANG pas foto, sertifikat/piagam bernama, data pribadi. Artikel diagnosis/kondisi medis: jangan potret dekat satu anak dan jangan menyiratkan orang di foto punya kondisi itu; pakai suasana kelompok sebagai gambar isi di bagian dukungan/sekolah, caption "suasana kegiatan di YUKA".

## Trello Reporting (Post-Task Workflow)

Setiap kali menyelesaikan tugas terkait website yukaindonesia.com, **WAJIB** buat kartu di Trello SEO board dan generate laporan PDF.

### Trello Details
- **SEO Board ID**: `69b894ffb5e27a49caff86b7`
- **SEO Done List ID**: `69bd74749a9518237a1b023d`
- **SMM**: Tidak dikelola Claude (sudah ada yang handle)
- **Syauqi Member ID**: `58f95f285a8d5d5d65949327`

### Workflow
1. Buat kartu di **Done** list (paling atas, pos=top)
2. Set `name` = judul tugas yang deskriptif
3. Set `due` = tanggal hari ini, `dueComplete` = true
4. Set `idMembers` = Syauqi (`58f95f285a8d5d5d65949327`)
5. Set `desc` = deskripsi lengkap (Status, Tanggal, PIC, Ringkasan, Yang Dikerjakan, Hasil, Commits)
6. Generate PDF laporan, simpan ke `reports/` folder
7. Attach PDF ke kartu Trello
8. Gunakan `/rankcrown-report` skill (adaptasi per proyek) atau panggil workflow manual

### Trello API
Credentials: `D:/Projects/Creativism App/.env` (TRELLO_API_KEY, TRELLO_TOKEN)


---

## Wiki Knowledge Base
Path: D:/Projects/_wiki

Di akhir percakapan yang menghasilkan informasi baru (keputusan bisnis, data, insight, hasil kerja), simpan ke wiki Obsidian terpusat. Plugin claude-obsidian mengelola vault ini.

When you need context not already in this project:
1. Read wiki/hot.md first (recent context cache)
2. If not enough, read wiki/index.md
3. Only then drill into specific wiki pages

Do NOT read the wiki for general coding questions or tasks unrelated to business context.

---

## Article Template: Page Shell (WAJIB)

**Setiap artikel wajib punya `<footer>`.** Ini directive tetap dari Syauqi, bukan preferensi.

Artikel di situs ini dipublikasikan oleh skrip generator sekali-pakai, satu skrip baru
tiap batch. Tiap penulisan ulang mengetik ulang kerangka halaman dari ingatan, dan
tiap kali ada bagian yang hilang diam-diam. Batch 2026-09-05 dan 2026-09-07 tayang
tanpa `<footer>` sama sekali (yang 09-05 malah tanpa GA4 dan tanpa analytics.js),
karena tidak ada yang mengecek. Itu kekambuhan dari drift yang sama di cycle #26.5.

**Aturan untuk generator baru:**

1. JANGAN mengetik ulang footer, GA4, atau tag analytics di dalam skrip generator.
   Impor dari partial bersama:
   ```js
   const { ensureArticleShell, missingShellParts } = require('./lib/article-shell');
   const html = ensureArticleShell(render(article));   // idempotent, hanya menambah yang kurang
   const missing = missingShellParts(html);
   if (missing.length) throw new Error(`shell gate failed: ${missing.join(', ')}`);
   ```
2. Footer kanonik hidup di `scripts/lib/article-shell.js` (disalin verbatim dari
   `artikel/slb-terdekat.html`, footer yang dipakai identik oleh 116 artikel dan
   sama dengan footer `index.html` / `blog.html` / `tentang.html`).
   Kalau footer perlu berubah, ubah di partial itu lalu jalankan ulang batch-nya,
   jangan edit footer satu artikel.
3. Cek seluruh folder kapan saja: `node scripts/check-article-shell.js`
   (exit 1 kalau ada artikel tanpa footer). Tambahkan `--strict` untuk ikut
   menggagalkan celah GA4/analytics dan varian footer non-kanonik.
4. `.github/workflows/publish-scheduled.yml` sudah memuat gate per-artikel:
   artikel tanpa `<footer>` menggagalkan publish sebelum masuk `blog.html`.

**Utang yang belum dibayar (per 2026-09-09):** 23 artikel dari batch catchup
2026-08-12 tidak punya GA4 maupun `analytics.js`, jadi trafiknya tidak terekam
sama sekali. Itu muncul sebagai warning di `check-article-shell.js`. Belum
diperbaiki karena di luar cakupan perbaikan footer, menunggu keputusan Syauqi.

## Article Template: Kerangka Kanonik (WAJIB, cycle #74 2026-10-07)

Footer saja tidak cukup. Batch MinTiv 2026-10-06 (commit `26583fb`: `uu-no-19-tahun-2011-tentang-apa`,
`sensory-seeking-behavior-anak`, `lembaga-sertifikasi-terapis-anak-di-indonesia`) di-commit langsung
tanpa generator di repo dan tanpa lewat `publish-scheduled.yml`. Halamannya punya footer, tapi tayang
tanpa font Poppins, tanpa pita header navy, tanpa `article-content`, `article-share`,
`article-sources`, `article-tags`, `related-articles`, dan hero foto potret anak menangis
setinggi layar. Syauqi menilainya "kurang rapi dan berbeda dengan halaman lainnya".

**Aturan untuk agen apa pun (Claude, MinTiv/Hermes, skrip):**

1. Halaman artikel BARU wajib dirender lewat `renderArticlePage()` di `scripts/lib/article-page.js`
   (kerangka yang sama dengan `artikel/sibling-anak-berkebutuhan-khusus.html`). Jangan mengetik
   ulang `<head>`, header, share, sumber, atau footer. Contoh pemakaian: `scripts/rewrap-canonical-2026-10-07.js`.
2. Sebelum commit artikel: `node scripts/check-article-skeleton.js artikel/<slug>.html` wajib OK
   (font Poppins, pita header + breadcrumb, card-category, article-featured-image, article-content,
   related-card, article-tags, article-sources, article-share, footer-grid, hero bukan potret tanpa potongan).
3. Gate yang memeriksanya: `publish-scheduled.yml` (per artikel terjadwal) dan
   `article-skeleton-gate.yml` (setiap push yang menyentuh `artikel/` atau `blog.html`, termasuk commit langsung).
4. Kartu `blog.html` memakai markup kanonik multi-baris (card-image, card-category, card-title,
   card-text, card-meta dengan ikon), bukan satu baris ringkas.

**Hero (martabat + konsistensi):** foto Dokumentasi YUKA lanskap (4:3 atau lebih lebar), kegiatan
kelompok atau suasana, satu foto satu artikel (cek kemiripan, bukan cuma nama berkas: banyak foto
`gbp/` dan `museum-*` sudah disalin ke `Dokumentasi/artikel/` dengan nama lain). DILARANG foto dekat
satu anak yang dapat dikenali di bawah judul diagnosis/disabilitas (Asperger, ADHD, autis, gangguan
belajar, "terima diagnosis"), anak menangis/tantrum/tidur, atau data pribadi. Caption menyatakan
foto itu dokumentasi kegiatan, kredit `Foto: Dokumentasi YUKA (Yayasan Ukhuwah Kaffah Amanatullah).`

**Utang (per 2026-10-07, sesudah lanjutan cycle #74):** 22 artikel batch 2026-08-12 (pola UU 19) sudah dibungkus ulang lewat `scripts/rewrap-legacy-shell-2026-10-07.js`; hero 21 artikel itu memakai ULANG foto Dokumentasi kelompok/aktivitas yang sudah ada (keputusan Syauqi 2026-10-07, pengecualian aturan satu foto satu artikel; satu sumber foto berbeda per artikel). Mode tanpa hero sudah dihapus dari renderer dan validator. Foto anak menangis `cpao-anak-bermain-di-rumah-058.webp` sudah nol di artikel dan blog.html. Sisa 140 dari 259 artikel masih gagal sebagian penanda `check-article-skeleton.js` (52 hanya hero potret tanpa potongan, 83 kurang related/share/sources/tags, 20 varian tanpa hero dan tanpa footer-grid, 16 tanpa font Poppins); belum disentuh, menunggu keputusan Syauqi.

## Article Template: Standar mutu konten (WAJIB, gate 2026-10-09)

Kerangka rapi saja tidak cukup. Ukur ulang 2026-10-09 menemukan 15 artikel YUKA rapi tapi tipis
(contoh: `uu-no-19-tahun-2011-tentang-apa` 1.135 kata, 4 FAQ, tanpa tabel; `what-is-a-milestone-for-a-kid`
0 gambar isi). Brief untuk SEMUA penulis artikel (Claude, MinTiv/Hermes/Codex, skrip):

1. **Minimal per artikel baru**: >= 2000 kata di `<article class="article-content">`, >= 4 gambar
   DI DALAM isi (hero di luar `<article>` tidak dihitung), >= 7 FAQ yang terlihat (H2 "Pertanyaan ..."
   + `<h3>` bertanda tanya) DAN sama banyak di FAQPage schema, >= 1 tabel bermakna (`<th>` + minimal
   2 baris data), Daftar Isi, H2 150-300 kata per seksi, >= 10 tautan internal, tanpa em/en dash.
2. **INVENT NOTHING**: angka, tanggal, harga, pasal, dan regulasi wajib bersumber (topik hukum: JDIH BPK,
   peraturan.go.id, JDIH kementerian, dokumen PBB). Tanpa sumber, tulis kualitatif.
3. **Gambar isi**: gaya kanonik YUKA = foto Dokumentasi asli (`Dokumentasi/`), caption faktual + kredit
   `Foto: Dokumentasi YUKA (Yayasan Ukhuwah Kaffah Amanatullah).` Lihat dulu tiap foto sebelum dipakai.
   Grafis konsep boleh sebagai pelengkap, hanya lewat `scripts/grafis/` (adegan bergambar); tabel atau kotak
   teks sebagai gambar ditolak gerbang.
4. **Gate yang memeriksanya** (jangan dilonggarkan, perluas artikelnya):
   - `renderArticlePage()` melempar `quality gate failed: ...` SEBELUM berkas ditulis. Pesan error
     menyebut kekurangannya; perluas isi lalu render ulang. Opsi `legacyRewrapReason` hanya untuk
     membungkus ulang artikel LAMA tanpa mengubah isi.
   - Cek manual sebelum commit: `node scripts/check-article-quality.js artikel/<slug>.html` wajib OK.
   - `article-skeleton-gate.yml`: merah kalau ada artikel dengan datePublished >= 2026-10-10 di bawah standar.
   - `publish-scheduled.yml`: artikel terjadwal di bawah standar menggagalkan run (merah, tanpa email tayang).
5. Utang artikel lama dilaporkan (tidak memblok) lewat `node scripts/check-article-quality.js --all --warn-only`.

**Gate anti-duplikat (2026-10-11, Trello gswe5XFa).** Sebelum commit artikel baru atau tulis ulang: `node scripts/check-article-duplicates.js artikel/<slug>.html` wajib OK. Gate ini merah kalau badan artikel menyalin artikel lain (shingle 8 kata, Jaccard >= 0,70 atau containment >= 0,85), dan ikut jalan di `article-skeleton-gate.yml` (`--all`) serta `publish-scheduled.yml`. Asal-usulnya: 3 Okt 2026 dini hari, 11 artikel tayang dengan judul baru tetapi badan salinan artikel lain, dan kartu Trello-nya ditutup COMPLETED. Jangan menyalin artikel lalu mengganti judul; jangan longgarkan ambangnya.

## Article Template: URL Standards

### Social Share Buttons
Social share buttons di setiap artikel HARUS menggunakan **clean URL tanpa .html**:

```html
<!-- BENAR ✅ -->
<a href="https://wa.me/?text=...https://yukaindonesia.com/artikel/{slug}" ...>
<a href="https://www.facebook.com/sharer/sharer.php?u=https://yukaindonesia.com/artikel/{slug}" ...>
<a href="https://twitter.com/intent/tweet?...url=https://yukaindonesia.com/artikel/{slug}" ...>

<!-- SALAH ❌ — Jangan pakai .html -->
<a href="https://wa.me/?text=...https://yukaindonesia.com/artikel/{slug}.html" ...>
```

**Kenapa:** URL `.html` di social share → user share → Google crawl URL `.html` → redirect → GSC "Page with Redirect" issue.

### Navigation & Internal Links
- Nav links: `href="../tentang"` (bukan `href="../tentang.html"`)
- Internal artikel links: `href="slug"` (bukan `href="slug.html"`)

### Fix Scripts
- `scripts/fix_html_links.js` — fix nav & internal relative links
- `scripts/fix_social_share_html_links.js` — fix .html di social share buttons (WA/FB/Twitter)

Jalankan kedua script setelah batch generate artikel untuk memastikan 0 .html links.

### JSON-LD @id Field
Note: JSON-LD schema `@id` di beberapa artikel masih menggunakan `.html` URL — ini separate issue dari social share dan tidak langsung menyebabkan GSC redirect errors. Akan di-fix di batch tersendiri.

## Artikel Bertopik Biaya: Wajib Angka Bersumber (2026-10-21)

Artikel yang judul atau slug-nya memuat biaya, harga, tarif, gaji, ongkos, atau "bayar berapa"
WAJIB menjawab dengan angka Rupiah nyata, bukan hanya "tidak ada tarif resmi" dan rumus.
Kasus asal: `artikel/biaya-shadow-teacher-per-bulan` tayang 2026-10-20 dengan 2.397 kata,
7 FAQ, dan tabel, tetapi nol angka Rp, sehingga gagal memenuhi intent pencari.

- Kisaran Rp di jawaban singkat dan dalam tabel di bagian atas artikel (per bulan/per jam,
  per kota, lembaga vs mandiri bila datanya ada), lalu konteks dan faktor yang menggeser harga.
- Setiap angka ditautkan ke sumber yang benar-benar memuat angka itu, dengan tanggal akses.
  Lowongan kerja yang mencantumkan gaji boleh dipakai sebagai acuan, dengan catatan jujur
  bahwa itu gaji pendamping, bukan harga paket untuk orang tua.
- INVENT NOTHING. Tanpa sumber, angka tidak ditulis. Jangan mengarang harga layanan YUKA
  (situs YUKA tidak memublikasikan tarif; arahkan ke halaman kontak).
- Ditegakkan oleh `scripts/lib/article-quality.js` (gate renderer, `check-article-quality.js`,
  `article-skeleton-gate.yml`, `publish-scheduled.yml`): artikel biaya gagal bila angka Rp < 3,
  Rp pertama di luar 25% awal isi, tidak ada tabel ber-Rp, atau tidak ada tautan sumber eksternal.
  Brief penulis lengkap di `AGENTS.md` butir 2b.
