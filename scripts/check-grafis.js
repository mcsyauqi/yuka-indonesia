#!/usr/bin/env node
'use strict';
/*
 * Gerbang grafis artikel (lihat scripts/lib/article-grafis.js).
 *   node scripts/check-grafis.js artikel/<slug>.html     satu artikel, exit 1 kalau ditolak
 *   node scripts/check-grafis.js --since=2026-11-25      semua artikel terbit (dan antrean) sejak tanggal itu
 *   node scripts/check-grafis.js --tunggakan             hitung sisa artikel lama yang grafisnya belum digambar ulang
 *   node scripts/check-grafis.js --kurang-gambar         susutkan dan hitung daftar artikel dengan kurang dari 3 gambar isi
 */
const fs = require('fs');
const path = require('path');
const { periksaGrafis, jumlahGambar } = require('./lib/article-grafis');
const ROOT = path.resolve(__dirname, '..');
const arg = process.argv.slice(2);

if (arg.includes('--tunggakan')) {
  const t = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/grafis/tunggakan.json'), 'utf8'));
  let artikel = 0, grafis = 0;
  for (const [slug, v] of Object.entries(t)) {
    const f = path.join(ROOT, 'artikel', `${slug}.html`);
    if (!fs.existsSync(f)) continue;
    const h = fs.readFileSync(f, 'utf8');
    const sisa = v.grafis.filter((g) => h.includes(`/${g}`));
    if (!sisa.length) continue;
    artikel += 1; grafis += sisa.length;
    console.log(`${v.terbit} ${slug}: ${sisa.join(', ')}`);
  }
  console.log(`SISA ${grafis} grafis lama di ${artikel} artikel`);
  process.exit(0);
}
if (arg.includes('--kurang-gambar')) {
  const p = path.join(ROOT, 'scripts/grafis/kurang-gambar.json');
  const semua = JSON.parse(fs.readFileSync(p, 'utf8'));
  const sisa = semua.filter((s) => { const f = path.join(ROOT, 'artikel', `${s}.html`); return fs.existsSync(f) && jumlahGambar(fs.readFileSync(f, 'utf8')) < 3; });
  if (sisa.length < semua.length) fs.writeFileSync(p, `${JSON.stringify(sisa, null, 1)}\n`);
  console.log(`SISA ${sisa.length} artikel dengan kurang dari 3 gambar isi`);
  process.exit(0);
}
const sejak = (arg.find((a) => a.startsWith('--since=')) || '').split('=')[1];
const berkas = sejak
  ? fs.readdirSync(path.join(ROOT, 'artikel')).filter((f) => f.endsWith('.html')).map((f) => path.join(ROOT, 'artikel', f))
  : arg.map((f) => path.resolve(f));
// Artikel lama di daftar tunggakan dilewati (daftarnya beku: artikel baru tidak boleh ditambahkan).
const tunggakan = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/grafis/tunggakan.json'), 'utf8'));
const antrean = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'publish-schedule.json'), 'utf8')).map((x) => x.slug));
let n = 0, buruk = 0, lewat = 0;
for (const f of berkas) {
  const h = fs.readFileSync(f, 'utf8');
  if (sejak && ((h.match(/"datePublished":\s*"([^"]+)"/) || [])[1] || '').slice(0, 10) < sejak) continue;
  if (sejak && tunggakan[path.basename(f, '.html')]) { lewat += 1; continue; }
  n += 1;
  const s = periksaGrafis(h);
  // Antrean hanya diperingatkan di sini; publish-scheduled.yml menolak menerbitkannya selama grafisnya belum lolos.
  if (s.length && sejak && antrean.has(path.basename(f, '.html'))) { console.log(`ANTREAN BELUM SIAP ${path.basename(f)}: ${s.length} grafis lama`); continue; }
  if (s.length) { buruk += 1; console.error(`DITOLAK ${path.basename(f)}: ${s.join('; ')}`); }
}
console.log(`${n} artikel diperiksa, ${buruk} ditolak${lewat ? `, ${lewat} masih di daftar tunggakan` : ''}`);
process.exit(buruk ? 1 : 0);
