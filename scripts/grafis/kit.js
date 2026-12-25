'use strict';
/*
 * Generator grafis artikel YUKA (25 Des 2026, menggantikan scripts/lib/diagram-svg.js).
 *
 * Acuan yang disetujui Syauqi: satu gagasan per grafis, diceritakan lewat adegan; judul pendek berupa
 * kesimpulan; susunan berbeda antar grafis di satu artikel; latar bergantian; kata sedikit menempel pada
 * gambarnya. Tabel, daftar poin, dan kotak teks sebagai gambar ditolak periksa().
 *
 * Spesifikasi: scripts/grafis/spec/<slug-artikel>.json = [{ id, tata, tema, judul, sumber, alt, panel }]
 *   panel = { h, d?, b? (balon), bk?, a? (angka atau kalimat obrolan), u? (0..1), zona?, jenis?, n? (nomor adegan), gambar? }
 *   judul: **kata** diberi stabilo. Adegan: scripts/grafis/adegan/<id>__<n>.webp (dibuat adegan.js).
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { TATA, CSS, esc } = require('./tata');

const ROOT = path.resolve(__dirname, '..', '..');
const ADEGAN = path.join(__dirname, 'adegan');
const OUT = path.join(ROOT, 'assets', 'images', 'artikel');
const MANIFES = path.join(__dirname, 'manifes.json');
const LEBAR = 800; // tampil 350 px di HP 390, jadi huruf terkecil 28 px = 12,25 px
const TANPA_ADEGAN = (g, i) => g.tata === 'jantung' || (g.tata === 'angka' && g.panel[i].u) || (g.tata === 'kaki' && i < 4);
const TEMA = {
  lavender: { bg: '#E8EAF6', fg: '#1A2544', mark: '#FFD700', bulat: ['#fff', '#FFE966'] },
  krem: { bg: '#FFF8E6', fg: '#1A2544', mark: '#FFD700', bulat: ['#E8EAF6', '#FFE966'] },
  kuning: { bg: '#FFD700', fg: '#1A2544', mark: '#fff', bulat: ['#FFF3B0', '#fff'] },
  navy: { bg: '#2B3A67', fg: '#fff', mark: '', bulat: ['#E8EAF6', '#FFD700'] },
  biru: { bg: '#FFF8E6', fg: '#1A2544', mark: '#FFD700', bulat: ['#fff', '#fff'] },
};

function muat(nama) {
  for (const cari of [nama, `D:/Projects/Creativism App/node_modules/${nama}`]) { try { return require(cari); } catch { /* lanjut */ } }
  throw new Error(`modul ${nama} tidak ditemukan`);
}
const berkasAdegan = (g, p, i) => path.join(ADEGAN, `${p.adegan || `${g.id}__${p.n || i + 1}`}.webp`);

/** Gerbang pra-render satu artikel: melempar error kalau ada grafis yang tidak bercerita. */
function periksa(daftar) {
  const s = [];
  const tata = daftar.map((g) => g.tata);
  if (new Set(tata).size < tata.length) s.push(`susunan berulang di satu artikel (${tata.join(', ')}): pakai tata yang berbeda`);
  if (daftar.some((g, i) => i && g.tema === daftar[i - 1].tema)) s.push('dua grafis berurutan memakai latar yang sama');
  for (const g of daftar) {
    const x = (m) => s.push(`${g.id}: ${m}`);
    if (!TATA[g.tata]) x(`tata "${g.tata}" tidak dikenal (${Object.keys(TATA).join(', ')})`);
    if (!TEMA[g.tema]) x(`tema "${g.tema}" tidak dikenal (${Object.keys(TEMA).join(', ')})`);
    if (!/\*\*.+?\*\*/.test(g.judul || '')) x('judul wajib punya kata berstabilo');
    if (/^(jenis|macam|daftar|tabel|langkah|ciri|tanda|perbandingan)\b/i.test((g.judul || '').replace(/\*/g, ''))) x('judul masih label; tulis kesimpulannya');
    if ((g.judul || '').replace(/\*/g, '').length > 62) x('judul lebih dari 62 huruf');
    if (!g.alt || g.alt.length < 40) x('alt wajib menggambarkan isi gambar (>= 40 huruf)');
    if (/[\u2013\u2014]/.test(JSON.stringify(g))) x('ada em/en dash');
    if (!g.panel || g.panel.length < 2 || g.panel.length > (['jalan', 'papan'].includes(g.tata) ? 7 : 6)) x('panel 2 sampai 6 (jalan dan papan 7)');
    (g.panel || []).forEach((p, i) => {
      if (!TANPA_ADEGAN(g, i) && !fs.existsSync(berkasAdegan(g, p, i))) x(`panel ${i + 1} tanpa adegan ${path.basename(berkasAdegan(g, p, i))}`);
      if (p.butir || p.label) x(`panel ${i + 1} memakai daftar poin`);
      if ([p.h, p.d].filter(Boolean).join(' ').length > 95) x(`panel ${i + 1} terlalu banyak teks (maksimal 95 huruf)`);
    });
  }
  if (s.length) throw new Error(`grafis ditolak: ${s.join('; ')}`);
}

/** Adegan: warna latar, versi asli, dan versi lepas (latar rata dihapus dari tepi) bila latarnya memang polos. */
async function adegan(f) {
  const sharp = muat('sharp');
  const { data, info: { width: W, height: H } } = await sharp(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const tepi = [];
  for (let x = 2; x < W; x += 4) tepi.push(W * 3 + x);
  for (let y = 3; y < H * 0.7; y += 4) tepi.push(y * W + 3, y * W + W - 4);
  const med = [0, 1, 2].map((c) => tepi.map((i) => data[i * 4 + c]).sort((a, b) => a - b)[tepi.length >> 1]);
  const beda = (i) => Math.max(...[0, 1, 2].map((c) => Math.abs(data[i * 4 + c] - med[c])));
  const polos = tepi.filter((i) => beda(i) < 16).length / tepi.length;
  const asli = `data:image/webp;base64,${fs.readFileSync(f).toString('base64')}`;
  const bg = Math.min(...med) < 205 ? '#E8EAF6' : `rgb(${med})`;
  if (polos < 0.9) return { asli, img: asli, bg, bebas: false };
  const lihat = new Uint8Array(W * H), antre = [];
  const dorong = (i) => { if (!lihat[i] && beda(i) < 20) { lihat[i] = 1; antre.push(i); } };
  for (let x = 0; x < W; x++) { dorong(x); dorong((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { dorong(y * W); dorong(y * W + W - 1); }
  while (antre.length) { const i = antre.pop(), x = i % W; if (x) dorong(i - 1); if (x < W - 1) dorong(i + 1); if (i >= W) dorong(i - W); if (i < W * (H - 1)) dorong(i + W); }
  for (let i = 0; i < W * H; i++) if (lihat[i]) data[i * 4 + 3] = 0;
  const buf = await sharp(data, { raw: { width: W, height: H, channels: 4 } }).trim({ threshold: 1 }).png().toBuffer();
  return { asli, img: `data:image/png;base64,${buf.toString('base64')}`, bg, bebas: true };
}

const huruf = () => [500, 600, 700].map((w) => `@font-face{font-family:Poppins;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, 'assets/fonts', `poppins-${w}-latin.woff2`)).toString('base64')})}`).join('');
const DASAR = `*{box-sizing:border-box;margin:0;padding:0}body{font-family:Poppins;font-weight:500;-webkit-font-smoothing:antialiased}
#k{width:${LEBAR}px;padding:44px 0 0;overflow:hidden;position:relative}
h1{font-size:52px;line-height:1.16;font-weight:700;letter-spacing:-.8px;padding:0 44px 30px;text-wrap:balance}h1 mark{color:inherit;background:linear-gradient(var(--m),var(--m)) 0 94%/100% 36% no-repeat;padding:0 5px;margin:0 -5px}.navy h1 mark{background:none;color:#FFD700}
.kaki{display:flex;align-items:center;justify-content:space-between;gap:26px;padding:24px 44px 28px;font-size:28px;line-height:1.25;font-weight:500}.kaki img{height:50px;flex:none}.kaki.putih img{background:#fff;padding:9px 12px;height:66px;border-radius:12px}`;

function html(g) {
  const k = { ...TEMA[g.tema], nama: g.tema };
  const judul = esc(g.judul).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>');
  const logo = fs.readFileSync(path.join(__dirname, g.tema === 'navy' ? 'logo-putih.png' : 'logo.png')).toString('base64');
  return `<!doctype html><meta charset="utf-8"><style>${huruf()}${DASAR}${CSS}</style><div id="k" class="${g.tema} t-${g.tata}" style="background:${k.bg};color:${k.fg};--m:${k.mark}"><h1>${judul}</h1>${TATA[g.tata](g, k)}<div class="kaki${g.tema === 'kuning' ? ' putih' : ''}"><span>${esc(g.sumber)}</span><img src="data:image/png;base64,${logo}"></div></div>`;
}

/** Render semua grafis satu artikel. Kembalian: [{ id, file, w, h }] */
async function render(daftar, { versi = 'g3', browser } = {}) {
  periksa(daftar);
  const sharp = muat('sharp');
  const manifes = fs.existsSync(MANIFES) ? JSON.parse(fs.readFileSync(MANIFES, 'utf8')) : {};
  const br = browser || await muat('playwright').chromium.launch({ channel: 'chrome' });
  const pg = await br.newPage({ viewport: { width: LEBAR, height: 1400 }, deviceScaleFactor: 2 });
  const hasil = [];
  try {
    for (const g0 of daftar) {
      const g = { ...g0, panel: [] };
      for (let i = 0; i < g0.panel.length; i++) g.panel.push({ ...g0.panel[i], ...(TANPA_ADEGAN(g0, i) ? {} : await adegan(berkasAdegan(g0, g0.panel[i], i))) });
      await pg.setContent(html(g), { timeout: 120000 });
      await pg.evaluate(() => document.fonts.ready);
      const m = await pg.evaluate(() => {
        const f = [...document.querySelectorAll('#k *')].filter((e) => [...e.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()));
        const kotak = document.querySelector('#k').getBoundingClientRect();
        return { min: Math.min(...f.map((e) => parseFloat(getComputedStyle(e).fontSize))), h: kotak.height, luber: f.filter((e) => { const r = e.getBoundingClientRect(); return (!e.closest('svg') && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') || r.right > kotak.right || r.left < kotak.left; }).map((e) => e.textContent.slice(0, 30)) };
      });
      if (m.luber.length) throw new Error(`${g.id}: teks meluber: ${m.luber.join(' | ')}`);
      if (m.min < 28) throw new Error(`${g.id}: huruf ${m.min}px terlalu kecil (minimal 28)`);
      const nama = `${g.id}-${versi}.webp`;
      const buf = await sharp(await pg.screenshot({ clip: { x: 0, y: 0, width: LEBAR, height: Math.ceil(m.h) }, fullPage: true, timeout: 180000 })).webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
      fs.writeFileSync(path.join(OUT, nama), buf.data);
      manifes[nama] = crypto.createHash('sha256').update(buf.data).digest('hex').slice(0, 16);
      hasil.push({ id: g.id, file: nama, w: buf.info.width, h: buf.info.height });
    }
  } finally { await pg.close(); if (!browser) await br.close(); }
  fs.writeFileSync(MANIFES, JSON.stringify(Object.fromEntries(Object.entries(manifes).sort()), null, 1) + '\n');
  return hasil;
}

/** <figure> siap pakai untuk badan artikel. */
function figure(r, alt, caption) {
  return `<figure class="grafis"><img src="/assets/images/artikel/${r.file}" alt="${esc(alt).replace(/"/g, '&quot;')}" width="${r.w}" height="${r.h}" loading="lazy"><figcaption>${caption}<span class="kredit">Ilustrasi: Tim YUKA, digambar dengan bantuan AI.</span></figcaption></figure>`;
}

module.exports = { muat, periksa, render, figure, html, adegan, MANIFES, OUT };
