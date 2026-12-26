'use strict';
/*
 * Shared medical-review helpers (Trello nKumkHS6).
 *
 * Dipasang otomatis ke setiap artikel lewat scripts/redesign/pasang-desain.js.
 *   Berkas lama: node scripts/lib/medical-review.js artikel/<slug>.html [...] atau --semua
 *
 * - isMedicalArticle(): one definition of "artikel kondisi medis/terapi", used by the
 *   publish gate (scripts/check-medical-review.js) and by ensureArticleShell().
 * - ensureMedicalDisclosure(): idempotently adds the honest "Status tinjauan medis"
 *   block (pattern from artikel/autisme-adalah.html, NO reviewer name) to a medical
 *   article that has neither reviewedBy nor a status statement. Never invents a reviewer.
 *   Once a real reviewer is approved, scripts/apply-medical-reviewer.mjs replaces it.
 */

// Slug yang menandakan topik kondisi medis atau terapi.
const MEDICAL_SLUG = /(autis|autisme|adhd|hiperaktif|down-syndrome|cerebral-palsy|disleksia|diskalkulia|disgrafia|disabilitas-intelektual|retardasi|tunagrahita|tuna-?rungu|tuna-?daksa|tuna-?wicara|tunalaras|tunaganda|speech-delay|epilepsi|sensori|terapi-|-terapi|fisioterapi|intervensi-dini|gangguan-|sindrom|syndrome|sensory|-therapy|-disorder|tuna-?netra|disabilitas-fisik|amputasi|apraksia|distrofi|osteogenesis|gagap|cochlear|mutisme|ptsd|prematur|kesehatan-mental|early-start-denver|perawatan-gigi|masa-puber|milestone|babbling|bilingual|berapa-iq|jantung|ortosis|stimming|elopement|m-chat|stres-orang-tua|self-care-untuk|ciri-ciri-abk)/i;

// Slug yang kena pola di atas tetapi isinya bukan soal kesehatan (peringatan, pekerjaan, sekolah, bahasa).
const BUKAN_MEDIS = new Set(['hari-autis-sedunia', 'pekerjaan-yang-cocok-untuk-orang-autis', 'homeschooling-untuk-anak-autis-kurikulum', 'kurikulum-fungsional-untuk-anak-tunagrahita', 'bahasa-isyarat-tuna-rungu', 'media-pembelajaran-braille-untuk-tunanetra']);

function slugFromHtml(html) {
  const canon = (html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i) || [])[1] || '';
  return canon.replace(/[?#].*$/, '').replace(/\/$/, '').split('/').pop().replace(/\.html$/, '');
}

function isMedicalArticle(html, slug) {
  if (/"@type"\s*:\s*"Medical(WebPage|Condition|Therapy)"/.test(html)) return 'schema';
  const s = slug || slugFromHtml(html);
  if (s && MEDICAL_SLUG.test(s) && !BUKAN_MEDIS.has(s)) return 'slug';
  return null;
}

const hasReviewer = (html) => /"reviewedBy"\s*:/.test(html);
const hasDisclosure = (html) => /Status tinjauan(?: medis)?\s*(?::|<\/)/i.test(html);

// Ada daftar sumber yang bisa dibuka: kotak article-sources, atau judul Sumber/Referensi/Rujukan yang diikuti tautan luar.
const TAUTAN_LUAR = /href="https?:\/\/(?![^"\/]*(?:yukaindonesia|facebook|wa\.me|whatsapp|twitter|t\.me|linkedin|instagram|youtube|goo\.gl|creativism))(?!x\.com)/i;
function hasSourceList(html) {
  const badan = html.replace(/<footer[\s\S]*$/i, '');
  const kotak = badan.indexOf('class="article-sources"');
  if (kotak >= 0 && TAUTAN_LUAR.test(badan.slice(kotak))) return true;
  return [...badan.matchAll(/<(h[2-4])[^>]*>[^<]*(?:sumber|referensi|rujukan)[^<]*<\/\1>([\s\S]*?)(?=<h[1-4]\b|$)/gi)].some((m) => TAUTAN_LUAR.test(m[2]));
}

// Kalimat disetujui 26 Desember 2026. Frasa sumber hanya dipakai kalau halamannya memang punya daftar sumber.
const medicalDisclosure = (html) => `
<!-- MEDICAL_REVIEW_STATUS:START -->
<div class="medical-review-status"><p><strong>Status tinjauan medis:</strong> artikel ini ${hasSourceList(html) ? 'disusun dari sumber yang disebut di halaman ini dan ' : ''}<strong>belum ditinjau oleh dokter berlisensi</strong>. Isinya bukan pengganti pemeriksaan. Untuk keputusan diagnosis atau terapi, rujuklah pada tenaga profesional yang menangani anak. Alur tinjauan dan koreksi dijelaskan di <a href="/kebijakan-editorial">Kebijakan Editorial YUKA</a>.</p></div>
<!-- MEDICAL_REVIEW_STATUS:END -->
`;

/** Adds the honest status block to a medical article lacking reviewer and status. Idempotent. */
function ensureMedicalDisclosure(html, slug) {
  if (!isMedicalArticle(html, slug) || hasReviewer(html) || hasDisclosure(html)) return html;
  // Anchor order: before the YMYL sources block, else end of <article>, else before <footer>.
  const anchors = [/<!-- YMYL Source Footer/i, /<div class="article-sources"/i, /<\/article>/i, /<div class="article-tags"/i, /<\/main>/i, /<footer/i];
  for (const re of anchors) {
    if (re.test(html)) return html.replace(re, (m) => medicalDisclosure(html) + m);
  }
  throw new Error('no anchor (</article> or <footer>) for the medical review status block');
}

module.exports = { MEDICAL_SLUG, medicalDisclosure, hasSourceList, isMedicalArticle, hasReviewer, hasDisclosure, ensureMedicalDisclosure, slugFromHtml };

if (require.main === module) {
  const fs = require('fs');
  const path = require('path');
  const dir = path.resolve(__dirname, '..', '..', 'artikel');
  const arg = process.argv.slice(2);
  const berkas = arg.includes('--semua') ? fs.readdirSync(dir).filter((f) => f.endsWith('.html')).map((f) => path.join(dir, f)) : arg;
  for (const f of berkas) {
    const lama = fs.readFileSync(f, 'utf8');
    const baru = ensureMedicalDisclosure(lama, path.basename(f, '.html'));
    if (baru !== lama) { fs.writeFileSync(f, baru); console.log(path.basename(f, '.html')); }
  }
}
