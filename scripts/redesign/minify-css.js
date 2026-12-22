#!/usr/bin/env node
'use strict';
/* assets/css/style.css -> assets/css/style.min.css (tanpa dependensi). Jalankan setiap kali style.css diubah,
   lalu: node scripts/redesign/pasang-desain.js --semua   (memperbarui nomor versi berkas gaya di semua halaman). */
const fs = require('fs');
const path = require('path');
const dir = path.resolve(__dirname, '..', '..', 'assets', 'css');
let css = fs.readFileSync(path.join(dir, 'style.css'), 'utf8');
css = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/ ?([{};,]) ?/g, '$1').replace(/;}/g, '}').trim();
fs.writeFileSync(path.join(dir, 'style.min.css'), css + '\n');
console.log(`style.min.css ${css.length} byte`);
