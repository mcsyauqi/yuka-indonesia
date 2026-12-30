#!/usr/bin/env node
'use strict';
/*
 * Membuat adegan (gambar per panel) yang belum ada, dari field `gambar` di spec/<slug>.json.
 * Memakai langganan Gemini lewat gemini-web-pp-cli (bukan API berbayar), berurutan dengan jeda.
 * Sembilan (atau enam) adegan digambar sekaligus dalam satu lembar berkolom 3, lalu dipotong otomatis di talang putihnya.
 *
 *   node scripts/grafis/adegan.js <slug> [slug...] [--akun 1,4,2]
 *
 * Sesudahnya WAJIB lihat tiap berkas di scripts/grafis/adegan/. Yang salah: hapus, perjelas `gambar`, ulangi.
 * DILARANG menggambar orang, tempat, atau kegiatan nyata YUKA (itu foto asli berkredit).
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const muat = (n) => { try { return require(n); } catch { return require(`D:/Projects/Creativism App/node_modules/${n}`); } };
const sharp = muat('sharp');
const DIR = path.join(__dirname, 'adegan');

const prompt = (l) => `Generate image: a flat vector illustration poster in landscape 4:3 showing ${l.length} separate square scenes in a neat grid, 3 columns by ${l.length / 3} rows, with thick white gaps between scenes. Warm friendly editorial flat style, simple rounded Indonesian characters with small dot eyes, tan skin, dark hair. Each scene has a plain flat background, alternating pale lavender #E8EAF6 and pale cream #FFF8E6. Colors: navy #2B3A67, golden yellow #FFD700, lavender, cream, white, soft coral accents. No text, no letters, no numbers, no gradients, no shadows. The scenes in reading order: ${l.map((s, i) => `(${i + 1}) ${s}`).join('; ')}.`;

/** Kotak tiap adegan di lembar, dicari dari talang putih. */
async function sel(f) {
  const { data, info: { width: W, height: H, channels: C } } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
  const px = (x, y) => { const i = (y * W + x) * C; return Math.min(data[i], data[i + 1], data[i + 2]); };
  const ruas = (n, isi) => { const r = []; let s = -1; for (let i = 0; i <= n; i++) { const on = i < n && isi(i); if (on && s < 0) s = i; if (!on && s >= 0) { if (i - s > 90) r.push([s, i]); s = -1; } } return r; };
  const padat = (n, f2, amb) => { let k = 0, t = 0; for (let i = 0; i < n; i += 3) { t++; if (f2(i) < 249) k++; } return k > t * amb; };
  const out = [];
  for (const [y0, y1] of ruas(H, (y) => padat(W, (x) => px(x, y), 0.45))) {
    for (const [x0, x1] of ruas(W, (x) => padat(y1 - y0 - 8, (d) => px(x, y0 + 4 + d), 0.6))) out.push({ left: x0 + 3, top: y0 + 3, width: x1 - x0 - 6, height: y1 - y0 - 6 });
  }
  return out;
}

(async () => {
  const arg = process.argv.slice(2);
  const ia = arg.indexOf('--akun');
  const akun = ia >= 0 ? arg.splice(ia, 2)[1].split(',') : ['1', '4', '2'];
  const antre = [];
  for (const slug of arg) for (const g of JSON.parse(fs.readFileSync(path.join(__dirname, 'spec', `${slug}.json`), 'utf8'))) g.panel.forEach((p, i) => { const n = p.adegan || `${g.id}__${i + 1}`; if (p.gambar && !fs.existsSync(path.join(DIR, `${n}.webp`))) antre.push([n, p.gambar]); });
  console.log(`${antre.length} adegan perlu dibuat`);
  const isian = ['a potted plant', 'a wooden chair', 'a blue kite', 'a sleeping cat', 'a yellow umbrella'];
  let gagal = 0, k = 0;
  while (antre.length) {
    const N = antre.length >= 9 ? 9 : 6; // 9 adegan lanskap, atau 6 adegan lebih tinggi
    const b = antre.slice(0, N);
    const l = b.map((x) => x[1]);
    while (l.length < N) l.push(isian[l.length - 1]);
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'yuka-adegan-'));
    const a = akun[k++ % akun.length];
    spawnSync('gemini-web-pp-cli', ['image', 'generate', prompt(l), '--model', 'gemini-3-pro-plus', '--account', a, '--no-fallback', '--out', tmp], { timeout: 420000, stdio: ['ignore', 'ignore', 'inherit'] });
    const f = fs.readdirSync(tmp)[0];
    const c = f ? await sel(path.join(tmp, f)) : [];
    if (c.length === N) {
      for (let i = 0; i < b.length; i++) await sharp(path.join(tmp, f)).extract(c[i]).webp({ quality: 88 }).toFile(path.join(DIR, `${b[i][0]}.webp`));
      antre.splice(0, b.length); gagal = 0;
      console.log(`akun ${a}: ${b.length} adegan jadi, sisa ${antre.length}`);
    } else {
      gagal += 1; console.log(`akun ${a}: ${f ? `lembar berisi ${c.length} adegan` : 'tidak ada gambar'}`);
      if (gagal >= 6) { console.log('BERHENTI: akun dibatasi atau keluar. Coba lagi nanti; adegan yang sudah jadi tetap tersimpan.'); process.exit(1); }
    }
    fs.rmSync(tmp, { recursive: true, force: true });
    if (antre.length) await new Promise((r) => setTimeout(r, 15000));
  }
})();
