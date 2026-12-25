'use strict';
/*
 * Gerbang grafis artikel YUKA (Syauqi 2026-12-25: "grafis itu bisa membantu pembaca stay atau betah").
 * Menolak gaya lama (tabel/kotak teks polos dari scripts/lib/diagram-svg.js) dan grafis buatan luar generator.
 * Setiap gambar di isi artikel harus salah satu dari:
 *   1. foto atau tangkapan layar berkredit ("Foto: ..." / "Tangkapan layar: ..."), atau berkas Dokumentasi/;
 *   2. grafik data halaman statistik (assets/images/statistik/);
 *   3. <figure class="grafis"> keluaran scripts/grafis/kit.js yang tercatat di manifes dengan sidik yang sama.
 * Dan tiap artikel punya minimal 3 gambar isi (foto berkredit ikut dihitung). Artikel lama yang belum sampai ada di
 * scripts/grafis/kurang-gambar.json (daftar beku, hanya boleh menyusut).
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const ROOT = path.resolve(__dirname, '..', '..');
const MANIFES = path.join(ROOT, 'scripts', 'grafis', 'manifes.json');

const KURANG = path.join(ROOT, 'scripts', 'grafis', 'kurang-gambar.json');

function jumlahGambar(html) {
  const a = html.search(/<article class="article-content"/);
  const isi = a < 0 ? html : html.slice(a, html.indexOf('</article>', a));
  return new Set([...isi.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)].map((m) => m[1]).filter((x) => !/\/Logo\/|\/Team\//.test(x))).size;
}

function periksaGrafis(html) {
  const manifes = fs.existsSync(MANIFES) ? JSON.parse(fs.readFileSync(MANIFES, 'utf8')) : {};
  const a = html.search(/<article class="article-content"/);
  const z = html.indexOf('</article>', a);
  const isi = a < 0 ? html : html.slice(a, z < 0 ? undefined : z);
  const s = [];
  const sidik = (src) => {
    const n = src.split('/').pop();
    if (!manifes[n]) return `${n} tidak dibuat scripts/grafis (tidak ada di manifes)`;
    const f = path.join(ROOT, 'assets', 'images', 'artikel', n);
    if (!fs.existsSync(f)) return `${n} berkasnya tidak ada`;
    return crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 16) === manifes[n] ? '' : `${n} berubah di luar generator`;
  };
  const sudah = new Set();
  for (const m of isi.matchAll(/<figure\b[^>]*>[\s\S]*?<\/figure>/g)) {
    const f = m[0];
    const srcs = [...f.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)].map((x) => x[1]);
    srcs.forEach((x) => sudah.add(x));
    if (/Diagram:\s*Tim YUKA/i.test(f)) { s.push(`${(srcs[0] || 'svg').split('/').pop()} masih diagram gaya lama`); continue; }
    if (/^<figure[^>]*class="[^"]*\bgrafis\b/.test(f)) {
      srcs.map(sidik).filter(Boolean).forEach((x) => s.push(x));
      if (+(f.match(/<img\b[^>]*\swidth="(\d+)"/) || [])[1] < 1400) s.push(`${srcs[0].split('/').pop()} kurang dari 1400px, buram di HP`);
      continue;
    }
    if (/<svg\b/.test(f)) s.push('diagram <svg> di dalam artikel: pakai scripts/grafis');
    for (const src of srcs) if (!/\/Dokumentasi\/|\/images\/statistik\//.test(src) && !/(Foto|Tangkapan layar)\s*:/i.test(f)) s.push(`${src.split('/').pop()} tanpa kredit foto dan bukan dari scripts/grafis`);
  }
  for (const m of isi.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)) {
    if (sudah.has(m[1]) || /\/Dokumentasi\/|\/images\/statistik\/|\/Team\/|\/Logo\//.test(m[1])) continue;
    s.push(`${m[1].split('/').pop()} di luar <figure>`);
  }
  const n = jumlahGambar(html);
  const slug = (html.match(/rel="canonical" href="[^"]*\/artikel\/([^"\/]+)"/) || [])[1];
  const lama = fs.existsSync(KURANG) ? JSON.parse(fs.readFileSync(KURANG, 'utf8')) : [];
  if (n < 3 && !lama.includes(slug)) s.push(`baru ${n} gambar isi, minimal 3`);
  return s;
}
module.exports = { periksaGrafis, jumlahGambar };
