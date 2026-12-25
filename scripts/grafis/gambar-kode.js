'use strict';
// Bentuk yang digambar kode (bukan AI) karena letaknya harus tepat: jantung, penopang kaki, meter skor.
const N = '#2B3A67', NT = '#1A2544', K = '#FFD700', L = '#E8EAF6', KORAL = '#F08A78', BIRU = '#8FA3D9';

/** Skema jantung empat ruang. Kiri gambar = sisi kanan jantung (biru), kanan gambar = sisi kiri (koral). */
function hati(jenis) {
  const tof = jenis === 'tof';
  const lubang = (x, y, r = 30) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${K}" stroke-width="9"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${NT}" stroke-width="2.5"/>`;
  const panah = (x, y, d = -1) => `<path d="M${x} ${y}h${50 * d}m${-14 * d} -12l${14 * d} 12l${-14 * d} 12" fill="none" stroke="${NT}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const pw = tof ? 14 : 34; // lebar pembuluh paru
  let s = '';
  // pembuluh: aorta (koral) dan arteri paru (biru)
  s += `<path d="M${tof ? 196 : 222} 116V62q0-34 34-34h34" fill="none" stroke="${NT}" stroke-width="46"/><path d="M${tof ? 196 : 222} 120V62q0-34 34-34h38" fill="none" stroke="${KORAL}" stroke-width="37"/>`;
  s += `<path d="M160 122V66q0-26-28-26H92" fill="none" stroke="${NT}" stroke-width="${pw + 9}"/><path d="M160 126V66q0-26-28-26H88" fill="none" stroke="${BIRU}" stroke-width="${pw}"/>`;
  // badan jantung
  s += `<path d="M195 106c-44-26-128-16-128 62 0 82 86 132 128 170V106z" fill="${BIRU}"/><path d="M195 106c44-26 128-16 128 62 0 82-86 132-128 170V106z" fill="${KORAL}"/>`;
  s += `<path d="M195 106c-44-26-128-16-128 62 0 82 86 132 128 170 42-38 128-88 128-170 0-78-84-88-128-62z" fill="none" stroke="${NT}" stroke-width="7"/>`;
  if (tof) s += `<path d="M76 200c14 56 74 98 112 130" fill="none" stroke="${NT}" stroke-width="20"/>`;
  // sekat tengah dan katup
  const sekat = { avsd: [[108, 158], [226, 334]], vsd: [[108, 212], [262, 334]], asd: [[108, 128], [170, 334]], pda: [[108, 334]], tof: [[108, 200], [248, 334]] }[jenis];
  sekat.forEach(([a, b]) => { s += `<path d="M195 ${a}V${b}" stroke="${NT}" stroke-width="10"/>`; });
  const katup = jenis === 'avsd' ? [[72, 150], [240, 318]] : [[72, 118], [148, 190], [200, 242], [272, 318]];
  katup.forEach(([a, b]) => { s += `<path d="M${a} 192H${b}" stroke="${NT}" stroke-width="7"/>`; });
  if (jenis === 'avsd') s += lubang(195, 192, 40) + panah(262, 226);
  if (jenis === 'vsd') s += lubang(195, 237) + panah(278, 237);
  if (jenis === 'asd') s += lubang(195, 149, 27) + panah(276, 149);
  if (jenis === 'pda') s += `<path d="M160 70L222 58" stroke="${NT}" stroke-width="26"/><path d="M156 71L226 57" stroke="${K}" stroke-width="17"/>` + lubang(191, 64, 34);
  if (tof) [[160, 78], [196, 100], [195, 224], [104, 262]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="17" fill="${K}" stroke="${NT}" stroke-width="5"/>`; });
  return `<svg viewBox="20 0 350 350">${s}</svg>`;
}
/** Tungkai anak dengan penopang kuning. 0 SMO, 1 AFO kaku, 2 AFO bersendi, 3 KAFO. */
function kakiOrtosis(i) {
  const kulit = '#D9A074', garis = `stroke="${NT}" stroke-width="5" stroke-linejoin="round"`;
  // telapak di bawah, mata kaki y=330, lutut y=170
  const tungkai = `<path d="M46 8H118C120 70 116 120 112 168C122 230 104 280 100 322L150 352Q164 362 162 384H48Q42 350 50 322C38 270 40 220 50 168C44 120 42 70 46 8Z" fill="${kulit}" ${garis}/><path d="M44 8h76l-3 62H47z" fill="${N}" ${garis}/>`;
  const alas = 'L150 352Q164 362 162 384H48Q42 350 50 322';
  const sp = [
    `<path d="M49 304L102 304L100 322${alas}Z" fill="${K}" ${garis}/>`,
    `<path d="M42 196Q38 260 50 322Q42 350 48 384H162Q164 362 150 352L100 334L74 326Q66 262 70 196Z" fill="${K}" ${garis}/><path d="M42 214H113" stroke="${N}" stroke-width="13"/>`,
    `<path d="M42 196Q38 250 46 300H76Q68 250 70 196Z" fill="${K}" ${garis}/><path d="M50 336Q42 352 48 384H162Q164 362 150 352L108 330Z" fill="${K}" ${garis}/><path d="M42 214H113" stroke="${N}" stroke-width="13"/><circle cx="72" cy="320" r="17" fill="#fff" ${garis}/><circle cx="72" cy="320" r="5" fill="${NT}"/>`,
    `<path d="M43 84Q41 120 48 152H78V84Z" fill="${K}" ${garis}/><path d="M46 186Q36 260 50 322Q42 350 48 384H162Q164 362 150 352L100 334L78 326Q70 262 78 186Z" fill="${K}" ${garis}/><path d="M43 100H119M42 214H113" stroke="${N}" stroke-width="13"/><circle cx="64" cy="169" r="19" fill="#fff" ${garis}/><circle cx="64" cy="169" r="5" fill="${NT}"/>`,
  ][i];
  return `<svg viewBox="16 0 172 396">${tungkai}${sp}</svg>`;
}

/** Meter setengah lingkaran 0 sampai 20 (M-CHAT-R): 0-2, 3-7, 8-20. */
function meter() {
  const cx = 300, cy = 286, r = 220;
  const t = (v, rr = r) => { const a = Math.PI * (1 - v / 21); return [cx + rr * Math.cos(a), cy - rr * Math.sin(a)].map((n) => n.toFixed(1)); };
  const busur = (a, b, w) => `<path d="M${t(a)}A${r} ${r} 0 0 1 ${t(b)}" fill="none" stroke="${NT}" stroke-width="86"/><path d="M${t(a + 0.12)}A${r} ${r} 0 0 1 ${t(b - 0.12)}" fill="none" stroke="${w}" stroke-width="74"/>`;
  const ang = (v, s, w) => { const [x, y] = t(v); return `<text x="${x}" y="${+y + 12}" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="${w}">${s}</text>`; };
  const [jx, jy] = t(5.5, 158);
  return `<svg viewBox="0 0 600 320" width="600" height="320">${busur(0, 3, '#fff')}${busur(3, 8, K)}${busur(8, 21, N)}${ang(1.5, '0-2', NT)}${ang(5.5, '3-7', NT)}${ang(14.5, '8-20', '#fff')}<path d="M${cx - 11} ${cy}L${jx} ${jy}L${cx + 11} ${cy}Z" fill="${NT}"/><circle cx="${cx}" cy="${cy}" r="24" fill="${NT}"/><circle cx="${cx}" cy="${cy}" r="9" fill="${K}"/></svg>`;
}

module.exports = { hati, kakiOrtosis, meter };
