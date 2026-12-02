#!/usr/bin/env node
/*
 * Gate foto real YUKA (directive Syauqi 2026-12-02):
 * "Paling tidak satu dari tiga artikel menggunakan foto real milik kita sendiri
 *  dari folder foto real (Dokumentasi), yang relevan."
 *
 * Aturan yang dicek: urutkan artikel menurut datePublished (terbaru dulu, termasuk
 * artikel terjadwal), ambil N artikel teratas (default 30), lalu SETIAP tiga artikel
 * berurutan wajib memuat minimal satu artikel yang memakai foto Dokumentasi YUKA.
 *
 * Artikel dihitung "memakai foto Dokumentasi" bila ada <figure> yang:
 *   - <img src> berada di folder Dokumentasi/ (bukan .svg, bukan illustrations/,
 *     bukan berkas yang diketahui bukan foto asli), DAN
 *   - figcaption-nya memuat kredit "Dokumentasi YUKA".
 * Relevansi dan martabat (tanpa pas foto, sertifikat bernama, potret dekat satu anak
 * di artikel diagnosis) tetap dicek manual dengan MELIHAT fotonya.
 *
 * Pakai:
 *   node scripts/check-foto-dokumentasi.js            # 30 artikel terbaru, exit 1 bila gagal
 *   node scripts/check-foto-dokumentasi.js --n 60     # jendela lebih panjang
 *   node scripts/check-foto-dokumentasi.js --list     # tampilkan status per artikel
 *   node scripts/check-foto-dokumentasi.js --warn     # hanya peringatan (exit 0)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const N = Number(opt('--n', 30));
const LIST = args.includes('--list');
const WARN = args.includes('--warn');

// Berkas di Dokumentasi/ yang BUKAN foto asli YUKA (ilustrasi/diagram/stok).
const BUKAN_FOTO = [/\.svg$/i, /\/illustrations\//i, /jadwal-visual-anak-autis/i, /-(langkah|checklist|diagram|aturan-dapur)\.webp$/i, /logo-maskot/i, /sertifikat/i];

function pakaiFotoDok(html) {
  const figs = html.match(/<figure[\s\S]*?<\/figure>/g) || [];
  return figs.some((f) => {
    const src = (f.match(/<img[^>]+src="([^"]+)"/) || [])[1] || '';
    if (!/Dokumentasi\//.test(src)) return false;
    if (BUKAN_FOTO.some((re) => re.test(src))) return false;
    return /Dokumentasi YUKA/.test(f);
  });
}

const rows = [];
for (const f of fs.readdirSync(path.join(ROOT, 'artikel'))) {
  if (!f.endsWith('.html')) continue;
  const html = fs.readFileSync(path.join(ROOT, 'artikel', f), 'utf8');
  const dp = (html.match(/"datePublished"\s*:\s*"([^"]+)"/) || [])[1];
  if (!dp) continue;
  rows.push({ slug: f.replace(/\.html$/, ''), date: dp.slice(0, 10), foto: pakaiFotoDok(html) });
}
rows.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
const top = rows.slice(0, N);

if (LIST) for (const [i, r] of top.entries()) console.log(`${String(i + 1).padStart(2)} ${r.date} ${r.foto ? 'FOTO-YUKA' : '-        '} ${r.slug}`);

const gagal = [];
for (let i = 0; i + 2 < top.length; i++) {
  const w = top.slice(i, i + 3);
  if (!w.some((r) => r.foto)) gagal.push(w.map((r) => `${r.date} ${r.slug}`).join(' | '));
}
const jumlah = top.filter((r) => r.foto).length;
console.log(`check-foto-dokumentasi: ${jumlah}/${top.length} artikel terbaru memakai foto Dokumentasi YUKA; jendela 3 tanpa foto: ${gagal.length}`);
if (gagal.length) {
  for (const g of gagal) console.log(`  GAGAL: ${g}`);
  console.log('  Perbaiki: pasang foto Dokumentasi YUKA yang relevan (hero atau gambar isi, kredit "Foto: Dokumentasi YUKA (Yayasan Ukhuwah Kaffah Amanatullah)."), lihat fotonya dulu.');
  process.exit(WARN ? 0 : 1);
}
