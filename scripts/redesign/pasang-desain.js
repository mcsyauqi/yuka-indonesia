#!/usr/bin/env node
'use strict';
/*
 * Memasang desain "Donasi yang Jelas" (23 Desember 2026) ke halaman HTML. Aman dijalankan berulang.
 *
 *   node scripts/redesign/pasang-desain.js artikel/<slug>.html [...]   artikel tertentu
 *   node scripts/redesign/pasang-desain.js --semua                     semua halaman
 *   node scripts/redesign/pasang-desain.js --cek                       exit 1 kalau ada halaman bergaya lama
 *
 * Yang disentuh HANYA tampilan: <style> per halaman dan atribut style lama dibuang (semua gaya ada di
 * assets/css/style.css), huruf dilayani sendiri, kepala artikel disusun ulang (teks kiri, foto kanan,
 * bilah kuning berisi tanggal). Teks, judul, tautan, alt, meta, dan schema tidak diubah.
 * Dipakai oleh publish-scheduled.yml dan renderArticlePage(), jadi artikel dari generator lama pun
 * keluar dengan desain ini.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const { ensureMedicalDisclosure } = require('../lib/medical-review');

const ROOT = path.resolve(__dirname, '..', '..');
const cssFile = path.join(ROOT, 'assets', 'css', 'style.min.css');
const lf = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n'); // sidik sama di Windows dan Linux
const VER = crypto.createHash('md5').update(lf(cssFile)).digest('hex').slice(0, 8);
const jsVer = crypto.createHash('md5').update(lf(path.join(ROOT, 'assets', 'js', 'main.min.js'))).digest('hex').slice(0, 8);

const GAYA = `<link data-gaya rel="preload" href="/assets/fonts/poppins-700-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link data-gaya rel="preload" href="/assets/fonts/poppins-400-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link data-gaya rel="stylesheet" href="/assets/css/style.min.css?v=${VER}">`;

const KOTAK = /\b(info-box|jawaban-singkat|aeo-answer-box|answer-box|answer-first|answer-summary|definition-box|highlight-box|checklist-box|question-box|steps-box|story-highlight|article-cta|kotak|article-sources|source-box|article-provenance|provenance|update-note|diperbarui|baca-turunan|pakai-grafis|donation-box|account-info|hadith-box|program-card|medical|editorial-note|note-box|note|warning-box|disclaimer|medical-review-status|crisis-box|peringatan|related-reading|related-cluster|box-penting|card-category|share-btn|btn|cite|notice|faq-item)\b/;
const KUNING = /#(fff3cd|fff8e6|fff7df|fff8e1|fff3e0|fff7ed|fffbeb|fffbea|fef9e7|fff9e6|fef3c7)/i;

const kelas = (tag, k) => {
  if (new RegExp(`class="[^"]*\\b${k}\\b`).test(tag)) return tag;
  return /class="/.test(tag) ? tag.replace(/class="/, `class="${k} `) : tag.replace(/^<([a-z0-9]+)/i, `<$1 class="${k}"`);
};

function gayaInline(tag, artikel) {
  const m = tag.match(/\sstyle="([^"]*)"/i);
  if (!m) return tag;
  const st = m[1];
  const nama = tag.match(/^<([a-z0-9]+)/i)[1].toLowerCase();
  const dekl = Object.fromEntries(st.split(';').map((d) => d.split(/:(.*)/s).slice(0, 2).map((x) => (x || '').trim().toLowerCase())).filter((d) => d[0]));
  const simpan = [];
  if (dekl.display === 'none') simpan.push('display:none');
  let out = tag.replace(m[0], '');
  if (/^(table|td|th|tr|col|caption|thead|tbody)$/.test(nama)) {
    if (/^(right|center)$/.test(dekl['text-align'] || '') && nama !== 'caption') simpan.push(`text-align:${dekl['text-align']}`);
    if (nama === 'table' && dekl['min-width']) simpan.push(`min-width:${dekl['min-width']}`);
    if (/%$/.test(dekl.width || '') && nama !== 'table') simpan.push(`width:${dekl.width}`);
    if (nama === 'caption' && dekl['caption-side'] === 'top') out = kelas(out, 'atas');
  } else if (/allocation-fill/.test(tag) && dekl.width) {
    simpan.push(`width:${dekl.width}`);
  } else if (artikel && /^(div|p|aside|section|blockquote)$/.test(nama) && (dekl.background || dekl['background-color'] || dekl['border-left']) && !KOTAK.test((tag.match(/class="([^"]*)"/) || [])[1] || '')) {
    out = kelas(out, KUNING.test(st) ? 'peringatan' : 'kotak');
  } else if (/font-family:[^;]*amiri/i.test(st)) {
    out = kelas(out, 'teks-arab');
  }
  return simpan.length ? out.replace(/(\s*\/?>)$/, ` style="${simpan.join(';')}"$1`) : out;
}

function kepalaArtikel(html) {
  const h = html.match(/<header class="article-header">([\s\S]*?)<\/header>/);
  if (!h || h[1].includes('ah-atas')) return html;
  let isi = h[1].trim().replace(/^<div class="container">([\s\S]*)<\/div>$/, '$1').trim();
  const mt = isi.match(/<(div|p) class="article-meta">[\s\S]*?<\/\1>/);
  let meta = '';
  if (mt) { meta = mt[0]; isi = isi.replace(mt[0], '').trim(); }
  let foto = '';
  const awal = html.indexOf(h[0]) + h[0].length;
  const re = /<div class="container">\s*(<(figure|div) class="article-featured-image"[^>]*>[\s\S]*?<\/\2>)\s*<\/div>\s*/;
  const sisa = html.slice(awal);
  const batas = sisa.search(/<article\b|class="article-body"/);
  const f = sisa.slice(0, batas < 0 ? undefined : batas).match(re);
  let ekor = sisa;
  if (f) { foto = f[1].replace(/\sloading="lazy"/, ''); ekor = sisa.replace(f[0], ''); }
  else {
    // Hero yang ditaruh sebagai elemen pertama di dalam isi artikel
    const d = sisa.match(/(<(?:article|div) class="article-content"[^>]*>\s*(?:<div class="article-body">\s*)?)(<(figure|div) class="article-featured-image"[^>]*>[\s\S]*?<\/\3>)/);
    if (d) { foto = d[2].replace(/\sloading="lazy"/, ''); ekor = sisa.replace(d[0], () => d[1]); }
  }
  const baru = `<header class="article-header">
        <div class="ah-atas${foto ? '' : ' tanpa-foto'}">
            <div class="ah-teks">
            ${isi}
            </div>
            ${foto}
        </div>
        ${meta ? `<div class="ah-bilah"><div class="container">
            ${meta}
        </div></div>` : ''}
    </header>`;
  return html.slice(0, html.indexOf(h[0])) + baru + ekor;
}

/** Daftar isi wajib di semua artikel (Syauqi 2026-12-25): kalau belum ada, susun dari H2 di badan artikel. */
function daftarIsi(badan) {
  badan = badan.replace(/<(nav|div) class="table-of-contents"/g, '<$1 class="toc"');
  const m = badan.match(/<article class="article-content"[^>]*>\s*<div class="article-body">[\s\S]*?<\/article>/);
  if (!m || /class="[^"]*\btoc\b/.test(m[0])) return badan;
  const pakai = new Set([...badan.matchAll(/\sid="([^"]+)"/g)].map((x) => x[1]));
  const butir = [];
  let isi = m[0].replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/g, (x, atr, teks, pos) => {
    const t = teks.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (!t || /^(bacaan terkait|artikel terkait|sumber|referensi)/i.test(t) || /cta|related/i.test(atr) || /class="[^"]*(cta|ajakan|related)[^"]*"[^>]*>(?:(?!<\/div>|<\/section>)[\s\S]){0,250}$/.test(m[0].slice(Math.max(0, pos - 400), pos))) return x;
    let id = (atr.match(/\sid="([^"]+)"/) || [])[1];
    if (!id) {
      const dasar = t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'bagian';
      id = dasar;
      for (let n = 2; pakai.has(id); n++) id = `${dasar}-${n}`;
      pakai.add(id);
      x = `<h2 id="${id}"${atr}>${teks}</h2>`;
    }
    butir.push(`<li><a href="#${id}">${t}</a></li>`);
    return x;
  });
  if (butir.length < 3) return badan;
  // Sesudah pembuka, tepat sebelum bagian pertama (section pembungkusnya ikut)
  const h = isi.search(/<h2\b/);
  const sebelum = isi.slice(0, h).match(/<section\b[^>]*>\s*$/);
  const titik = sebelum ? h - sebelum[0].length : h;
  isi = `${isi.slice(0, titik)}<div class="toc"><h3>Daftar Isi</h3><ol>${butir.join('')}</ol></div>\n${isi.slice(titik)}`;
  return badan.replace(m[0], () => isi);
}

function pasang(html) {
  const simpan = [];
  const titip = (re) => { html = html.replace(re, (x) => `\u0001${simpan.push(x) - 1}\u0002`); };
  // Gaya dan huruf lama di seluruh halaman
  titip(/<svg\b[\s\S]*?<\/svg>/gi);
  titip(/<script\b[\s\S]*?<\/script>/gi);
  html = html.replace(/[ \t]*<noscript>\s*<link[^>]*rel="stylesheet"[^>]*>\s*<\/noscript>\n?/gi, '');
  html = html.replace(/[ \t]*<link\b[^>]*(fonts\.googleapis\.com|fonts\.gstatic\.com|assets\/fonts\/|assets\/css\/style|assets\/vendor\/)[^>]*>\n?/gi, '');
  html = html.replace(/[ \t]*<style\b(?![^>]*data-tetap)[\s\S]*?<\/style>\n?/gi, '');
  html = html.replace(/\s*<\/head>/i, `\n    ${GAYA}\n</head>`);
  // Badan halaman
  const b = html.search(/<body\b/i);
  let kepala = html.slice(0, b);
  let badan = html.slice(b);
  const artikel = /class="article-header"/.test(badan);
  badan = badan.replace(/<body\b[^>]*>/i, '<body class="yk">');
  badan = badan.replace(/<section class="section bg-primary"([^>]*)>(\s*<div class="container) text-center">/g, '<section class="section ajakan">$2">');
  badan = badan.replace(/(<section class="section ajakan">\s*<div class="container">[\s\S]*?<\/p>\s*)<div(?: style="[^"]*")?>/g, '$1<div class="cta-buttons">');
  badan = badan.replace(/<[a-z][a-z0-9]*\b[^>]*\sstyle="[^"]*"[^>]*>/gi, (x) => gayaInline(x, artikel));

  badan = badan.replace(/ ?\banimate-on-scroll\b/g, '').replace(/ class=""/g, '').replace(/class=" /g, 'class="').replace(/ data-aos(?:-[a-z]+)?="[^"]*"/g, '');
  badan = badan.replace(/<button[^>]*id="navbarToggle"[^>]*>[\s\S]*?<\/button>/, '<button class="navbar-toggle" id="navbarToggle" type="button">Menu</button>');
  // Kerangka generator lama: isi langsung di <article> tanpa article-body, hero <img class="article-hero">
  if (/<article class="article-content"/.test(badan) && !/class="article-body"/.test(badan)) {
    badan = badan.replace(/(<article class="article-content"[^>]*>)([\s\S]*?)<\/article>/, (x, buka, isi) => {
      let hero = '';
      isi = isi.replace(/<img class="article-hero"[^>]*>/, (g) => { hero = `<div class="container"><figure class="article-featured-image">${g.replace(' class="article-hero"', '')}</figure></div>\n`; return ''; });
      isi = isi.replace(/<h2 id="daftar-isi">[\s\S]*?<\/h2>\s*<ol class="toc">[\s\S]*?<\/ol>/, (g) => `<div class="toc">${g.replace(' class="toc"', '')}</div>`);
      return `${hero}${buka}<div class="article-body">${isi}</div></article>`;
    });
  }
  badan = kepalaArtikel(badan);
  if (artikel) badan = daftarIsi(badan);
  // Foto utama artikel ada di layar pertama, jadi dimuat lebih dulu
  badan = badan.replace(/(class="article-featured-image"[^>]*>(?:\s*<picture>[\s\S]*?)?\s*<img )(?![^>]*fetchpriority)/, '$1fetchpriority="high" ');
  // Tabel yang belum punya pembungkus geser
  badan = badan.replace(/(<(div|figure)\b[^>]*>\s*)?<table\b[\s\S]*?<\/table>/gi, (x, buka) => {
    if (buka && /table-wrap|table-responsive|table-biaya|tbl-wrap|gulir|impact-table/.test(buka)) return x;
    if (buka && /^<div(?:\s+class="kotak")?>/.test(buka)) return x.replace(/^<div[^>]*>/, '<div class="gulir">');
    const i = x.search(/<table\b/i);
    return `${x.slice(0, i)}<div class="gulir">${x.slice(i)}</div>`;
  });
  html = kepala + badan;
  while (/\u0001\d+\u0002/.test(html)) html = html.replace(/\u0001(\d+)\u0002/g, (_, i) => simpan[i]);
  // Keterangan jujur "belum ditinjau dokter" ikut otomatis di artikel kesehatan
  if (artikel) html = ensureMedicalDisclosure(html);
  html = html.replace(/(assets\/js\/main(?:\.min)?\.js)(\?v=[^"]*)?"/g, `assets/js/main.min.js?v=${jsVer}"`);
  return html;
}

/** Penanda gaya lama yang tidak boleh tersisa. */
function sisaLama(html) {
  const s = [];
  if (!html.includes('type="button">Menu</button>')) s.push('tombol Menu');
  if (!html.includes(`style.min.css?v=${VER}`)) s.push('versi style.min.css');
  if (/fonts\.googleapis\.com/.test(html)) s.push('Google Fonts');
  if (/<style\b(?![^>]*data-tetap)/.test(html.replace(/<svg[\s\S]*?<\/svg>|<script[\s\S]*?<\/script>/g, ''))) s.push('<style> per halaman');
  if (/class="article-header"/.test(html) && !/class="ah-atas/.test(html)) s.push('kepala artikel lama');
  if (/<article class="article-content"/.test(html) && (html.match(/<h2\b/g) || []).length > 4 && !/class="[^"]*\btoc\b/.test(html)) s.push('daftar isi');
  if (/animate-on-scroll|data-aos/.test(html)) s.push('animasi lama');
  if (!/<body class="yk"/.test(html)) s.push('kelas yk');
  return s;
}

function semuaBerkas() {
  const daftar = [];
  for (const d of ['.', 'artikel', 'profil']) {
    for (const f of fs.readdirSync(path.join(ROOT, d))) if (f.endsWith('.html')) daftar.push(path.join(ROOT, d, f));
  }
  return daftar;
}

module.exports = { pasang, sisaLama };

if (require.main === module) {
  const arg = process.argv.slice(2);
  if (arg.includes('--cek')) {
    const buruk = semuaBerkas().map((f) => [path.relative(ROOT, f), sisaLama(fs.readFileSync(f, 'utf8'))]).filter((x) => x[1].length);
    buruk.forEach(([f, s]) => console.log(`${f}: ${s.join(', ')}`));
    console.log(buruk.length ? `${buruk.length} halaman bergaya lama` : 'Semua halaman memakai desain baru');
    process.exit(buruk.length ? 1 : 0);
  }
  const berkas = arg.includes('--semua') ? semuaBerkas() : arg.map((f) => path.resolve(f));
  let n = 0;
  for (const f of berkas) {
    const lama = fs.readFileSync(f, 'utf8');
    const baru = pasang(lama);
    if (baru !== lama) { fs.writeFileSync(f, baru); n += 1; }
  }
  console.log(`${n} dari ${berkas.length} halaman diperbarui`);
}
