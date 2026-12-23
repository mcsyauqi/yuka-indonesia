#!/usr/bin/env node
// Artikel antrean tidak boleh bisa dibuka sebelum tanggalnya (Syauqi 2026-12-23).
// Coolify (build pack static) menyajikan seluruh repo kecuali isi .dockerignore, jadi berkas
// yang masih ada di publish-schedule.json ditulis ke blok bertanda di .dockerignore.
// publish-scheduled.yml menjalankannya sesudah artikel dikeluarkan dari antrean, sebelum commit.
//   node scripts/tutup-antrean.js            tulis ulang blok (jalankan tiap kali mengubah antrean)
//   node scripts/tutup-antrean.js --check    exit 1 kalau blok tidak cocok dengan antrean
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const DI = path.join(ROOT, '.dockerignore');
const A = '# >>> antrean belum tayang (otomatis: scripts/tutup-antrean.js)';
const B = '# <<< antrean belum tayang';
const files = JSON.parse(fs.readFileSync(path.join(ROOT, 'publish-schedule.json'), 'utf8')).map((a) => a.file);
const aneh = files.filter((f) => !/^artikel\/[a-z0-9-]+\.html$/.test(f));
if (aneh.length) { console.error('Nama berkas antrean tidak wajar:', aneh.join(', ')); process.exit(1); }
const lama = fs.readFileSync(DI, 'utf8').replace(/\r\n/g, '\n');
const i = lama.indexOf(A), j = lama.indexOf(B);
const luar = (i < 0 ? lama : lama.slice(0, i) + lama.slice(j + B.length)).trimEnd();
const baru = [luar, A, ...[...new Set(files)].sort(), B, ''].join('\n');
if (process.argv.includes('--check')) {
  if (baru !== lama) { console.error('.dockerignore tidak cocok dengan publish-schedule.json. Jalankan: node scripts/tutup-antrean.js'); process.exit(1); }
  console.log(`OK: ${files.length} artikel antrean tertutup.`);
} else { fs.writeFileSync(DI, baru); console.log(`${files.length} artikel antrean ditutup.`); }
