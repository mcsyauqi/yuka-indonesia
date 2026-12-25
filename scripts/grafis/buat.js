#!/usr/bin/env node
'use strict';
/*
 * Render grafis satu atau beberapa artikel dari scripts/grafis/spec/<slug>.json.
 *   node scripts/grafis/buat.js <slug> [slug...]          render saja
 *   node scripts/grafis/buat.js --pasang <slug> [...]     render lalu ganti grafis lama ber-id sama di artikel
 *                                                        grafis baru: isi `setelah` (id <h2>) dan `caption` di spec,
 *                                                        dipasang sesudah paragraf pertama bagian itu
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
          if (!lama && g.setelah) {
            const h2 = h.search(new RegExp(`<h2\\b[^>]*\\bid="${g.setelah}"`));
            const batas = h2 < 0 ? -1 : (h.slice(h2 + 4).search(/<h2\b|<\/article>/) + h2 + 4);
            let p = h2 < 0 ? -1 : h.indexOf('</p>', h2) + 4;
            // bagian tanpa paragraf (langsung daftar): pasang sesudah daftar pertama
            if (h2 >= 0 && (p < h2 || p > batas)) p = h.slice(h2).search(/<\/(?:ul|ol)>/) + h2 + 5;
            // bagian yang isinya hanya tabel: pasang tepat di bawah judulnya
            if (h2 >= 0 && (p < h2 || p > batas)) p = h.indexOf('</h2>', h2) + 5;
            // jangan memisahkan kalimat pengantar (berakhir titik dua) dari daftarnya
            const pengantar = h.slice(p - 5, p) === ':</p>' && h.slice(p, batas).match(/^\s*<(ul|ol)\b[\s\S]*?<\/\1>/);
            if (pengantar) p += pengantar[0].length;
            if (h2 < 0 || p < h2 || p > batas) throw new Error(`bagian ${g.setelah} tidak ditemukan di ${slug}`);
            if (!g.caption) throw new Error(`${g.id} belum punya caption`);
            h = `${h.slice(0, p)}\n${figure(hasil[i], g.alt, g.caption)}${h.slice(p)}`;
            return;
          }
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
