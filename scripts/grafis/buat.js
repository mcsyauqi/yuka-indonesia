#!/usr/bin/env node
'use strict';
/*
 * Render grafis satu atau beberapa artikel dari scripts/grafis/spec/<slug>.json.
 *   node scripts/grafis/buat.js <slug> [slug...]          render saja
 *   node scripts/grafis/buat.js --pasang <slug> [...]     render lalu ganti grafis lama ber-id sama di artikel
 *   node scripts/grafis/buat.js --versi g4 ...            nama berkas baru (jangan menimpa berkas yang sudah tayang)
 */
const fs = require('fs');
const path = require('path');
const { muat, render, figure } = require('./kit');
const ROOT = path.resolve(__dirname, '..', '..');

(async () => {
  const arg = process.argv.slice(2);
  const iv = arg.indexOf('--versi');
  const versi = iv >= 0 ? arg.splice(iv, 2)[1] : 'g3';
  const pasang = arg.includes('--pasang');
  let gagal = 0;
  const browser = await muat('playwright').chromium.launch({ channel: 'chrome' }); // satu peramban untuk semua artikel
  for (const slug of arg.filter((a) => !a.startsWith('--'))) {
    try {
      const spec = JSON.parse(fs.readFileSync(path.join(__dirname, 'spec', `${slug}.json`), 'utf8'));
      const hasil = await render(spec, { versi, browser });
      if (pasang) {
        const f = path.join(ROOT, 'artikel', `${slug}.html`);
        let h = fs.readFileSync(f, 'utf8');
        spec.forEach((g, i) => {
          const re = new RegExp(`<figure\\b[^>]*>(?:(?!</figure>)[\\s\\S])*?/${g.id}(?:-g\\d+)?\\.(?:webp|png|svg)(?:(?!</figure>)[\\s\\S])*?</figure>`);
          const lama = h.match(re);
          if (!lama) throw new Error(`figure ${g.id} tidak ditemukan di ${slug}`);
          const cap = g.caption || (lama[0].match(/<figcaption[^>]*>([\s\S]*?)(?:<span class="kredit"|<\/figcaption>)/) || [])[1] || '';
          h = h.replace(lama[0], () => figure(hasil[i], g.alt, cap.trim()));
        });
        fs.writeFileSync(f, h);
      }
      console.log(`OK ${slug} ${hasil.length} grafis`);
    } catch (e) { gagal += 1; console.log(`GAGAL ${slug}: ${e.message}`); }
  }
  await browser.close();
  process.exitCode = gagal ? 1 : 0;
})();
