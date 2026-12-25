'use strict';
// Tata letak bercerita (acuan Syauqi 25 Des 2026). Tiap fungsi: (g, k) => HTML isi kanvas 800 px di bawah judul.
// p = { h, d, b (balon), bk (balon kecil), a (angka), u (0..1), zona, img, bebas (latar sudah transparan), bg }
const { hati, kakiOrtosis, meter } = require('./gambar-kode');
const N = '#2B3A67', NT = '#1A2544', K = '#FFD700', L = '#E8EAF6', C = '#FFF8E6';
const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tebal = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<i>$1</i>');
const teks = (p, kelas = '') => `<div class="tx ${kelas}"><h2>${esc(p.h)}</h2>${p.d ? `<p>${esc(p.d)}</p>` : ''}</div>`;
const balon = (p, arah = '') => (p.b ? `<div class="bl ${arah}">${tebal(p.b)}${p.bk ? `<small>${esc(p.bk)}</small>` : ''}</div>` : '');
/** Adegan lepas berdiri di atas bulatan warna; adegan berlatar penuh masuk bingkai. */
const tokoh = (p, w, h, bulat) => (p.bebas
  ? `<div class="tk" style="width:${w}px;height:${h}px">${bulat ? `<s style="background:${bulat}"></s>` : ''}<img src="${p.img}"></div>`
  : `<div class="tk bk" style="width:${w}px;height:${h}px"><img src="${p.img}"></div>`);

function jalan(g, k) {
  const t = g.panel.length > 4 ? 232 : 270, H = t * g.panel.length;
  const x = (i) => (i % 2 ? 590 : 210), y = (i) => i * t + t / 2;
  let d = `M${x(0)} ${y(0)}`;
  for (let i = 1; i < g.panel.length; i++) { const m = (y(i - 1) + y(i)) / 2, s = Math.sign(x(i) - x(i - 1)); d += `V${m - 34}Q${x(i - 1)} ${m} ${x(i - 1) + 34 * s} ${m}H${x(i) - 34 * s}Q${x(i)} ${m} ${x(i)} ${m + 34}V${y(i)}`; }
  const aspal = k.nama === 'navy' ? '#46568A' : k.nama === 'krem' ? '#DDE1F3' : '#fff';
  return `<div class="jl" style="height:${H}px"><svg viewBox="0 0 800 ${H}" width="800" height="${H}"><path d="${d}" fill="none" stroke="${aspal}" stroke-width="50" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${k.nama === 'navy' ? K : N}" stroke-width="5" stroke-dasharray="17 15" stroke-linecap="round"/></svg>
${g.panel.map((p, i) => `<section style="top:${i * t}px;height:${t}px" class="${i % 2 ? 'kn' : 'kr'}">${tokoh(p, 262, t - 26, k.bulat[i % 2])}<b class="no">${i + 1}</b>${teks(p)}</section>`).join('')}</div>`;
}

function tangga(g, k) {
  const n = g.panel.length, geser = n > 4 ? 34 : 48;
  const w = ['#fff', k.nama === 'lavender' ? '#C9CFEA' : L, k.nama === 'kuning' ? '#FFF3B0' : K, N, NT].slice(0, n);
  if (n < 4) w[n - 1] = N;
  return `<div class="tg">${g.panel.map((p, i) => { const gelap = [N, NT].includes(w[i]); return `<section class="${gelap ? 'glp' : ''}" style="margin-left:${i * geser}px;background:${w[i]};height:${n > 4 ? 190 : 226}px">${teks(p)}${tokoh(p, n > 4 ? 240 : 270, n > 4 ? 182 : 218, gelap ? K : '')}</section>`; }).join('')}</div>`;
}

function belah(g) {
  const w = [[L, 0], [K, 0]];
  return `<div class="bh">${g.panel.map((p, i) => `<section style="background:${w[i][0]}" class="${i ? 'balik' : ''}">${tokoh(p, 400, 400, i ? '#FFE966' : '#fff')}<div class="sm">${balon(p, i ? 'kn' : 'kr')}${teks(p, 'besar')}</div></section>`).join('')}</div>`;
}

function belah4(g) {
  const dua = (a, w, b) => `<section class="dd" style="background:${w}">${a.map((p) => `<div>${tokoh(p, 330, 260, b)}${teks(p)}</div>`).join('')}</section>`;
  return `<div class="bh">${dua(g.panel.slice(0, 2), '#fff', L)}${dua(g.panel.slice(2), K, '#FFE966')}</div>`;
}

function kuadran(g, k) {
  const w = k.nama === 'kuning' ? ['#fff', L, C, N] : k.nama === 'krem' ? [K, '#fff', N, L] : k.nama === 'navy' ? [L, K, '#fff', C] : ['#fff', K, N, C];
  return `<div class="kd">${g.panel.map((p, i) => `<section class="${w[i] === N ? 'glp' : ''}" style="background:${w[i]}">${teks(p)}${tokoh(p, 350, 270, w[i] === N ? K : w[i] === K ? '#FFE966' : w[i] === '#fff' ? L : '#fff')}</section>`).join('')}</div>`;
}

const ombak = (w, t) => `<svg class="om" viewBox="0 0 800 40" width="800" height="40"><path d="M0 22Q50 -2 100 22T200 22T300 22T400 22T500 22T600 22T700 22T800 22V41H0Z" fill="${w}"/>${t ? '' : ''}</svg>`;
function lapis(g, k) {
  const n = g.panel.length;
  const w = { lavender: [C, K, N, '#fff'], krem: [L, '#fff', K, N], kuning: ['#fff', L, N, C], navy: [L, C, K, '#fff'], biru: ['#CDE3F5', '#9CC7EA', '#6FAFE0'] }[k.nama];
  return `<div class="lp">${g.panel.map((p, i) => `<section class="${w[i] === N ? 'glp' : ''} ${i % 2 ? 'balik' : ''}" style="background:${w[i]};min-height:${n > 3 ? 256 : 312}px${k.nama === 'biru' ? ';padding-bottom:46px;padding-top:24px' : ''}">${k.nama === 'biru' ? ombak(w[i]) : ''}${tokoh(p, 350, n > 3 ? 236 : 288, w[i] === N ? K : w[i] === K ? '#FFE966' : w[i] === '#fff' ? L : '#fff')}${teks(p, 'besar')}</section>`).join('')}</div>`;
}
const kolam = lapis;

function papan(g) {
  const r = [-2.4, 1.8, 1.6, -2, -1.6, 2.2, -1], n = g.panel.length;
  return `<div class="pp">${g.panel.map((p, i) => `<figure class="${n % 2 && i === n - 1 ? 'lebar' : ''}" style="transform:rotate(${n % 2 && i === n - 1 ? -1 : r[i]}deg)"><u></u><img src="${p.asli}" style="background:${p.bg}"><figcaption><h2>${esc(p.h)}</h2>${p.d ? `<p>${esc(p.d)}</p>` : ''}</figcaption></figure>`).join('')}</div>`;
}

function rumah(g, k) {
  const [at, dl] = k.nama === 'navy' ? [K, '#FFE966'] : [NT, N];
  const w = [C, L, L, C, C, L];
  return `<div class="rm"><svg viewBox="0 0 800 170" width="800" height="170"><rect x="590" y="26" width="58" height="110" fill="${at}"/><path d="M20 166L400 10L780 166Z" fill="${at}"/><path d="M96 166L400 42L704 166Z" fill="${dl}"/><circle cx="400" cy="112" r="30" fill="${k.nama === 'navy' ? N : K}" stroke="#fff" stroke-width="7"/><path d="M400 82v60M370 112h60" stroke="#fff" stroke-width="6"/></svg>
<div class="rk">${g.panel.map((p, i) => `<section style="background:${w[i]}">${teks(p)}${tokoh(p, 312, 212, '')}</section>`).join('')}</div><div class="tn"></div></div>`;
}

function komik(g) {
  const n = g.panel.length, bagi = [[57, 43], [43, 57], [57, 43]];
  const baris = []; for (let i = 0; i < n; i += 2) baris.push(g.panel.slice(i, i + 2).map((p, j) => [p, i + j]));
  return `<div class="km">${baris.map((b, r) => `<div class="kb">${b.map(([p, i], j) => `<section style="width:${b.length === 1 ? 100 : bagi[r][j]}%;background:${p.bg}">${balon(p)}<img src="${p.asli}" style="${!p.b && b.some(([q]) => q.b) ? 'height:420px;width:100%;object-fit:cover' : `height:${p.b ? 236 : 290}px`}"><div class="cp ${i % 2 ? 'nv' : ''}"><h2>${esc(p.h)}</h2>${p.d ? `<p>${esc(p.d)}</p>` : ''}</div></section>`).join('')}</div>`).join('')}</div>`;
}

function awan(g) {
  return `<div class="aw">${g.panel.map((p, i) => `<section class="a${i}"><div class="gm">${tokoh(p, 240, 190, '')}</div>${teks(p)}</section>`).join('')}</div>`;
}

function obrolan(g) {
  return `<div class="ob">${g.panel.map((p, i) => `<section class="${i % 2 ? 'balik' : ''}"><div class="av" style="background:${p.bg}"><img src="${p.asli}"></div><div class="is">${p.h ? `<h2>${esc(p.h)}</h2>` : ''}${p.a ? `<div class="ch">${esc(p.a)}</div>` : ''}${p.d ? `<p>${esc(p.d)}</p>` : ''}</div></section>`).join('')}</div>`;
}

function angka(g) {
  const orang = (u, ikon) => `<div class="or">${Array.from({ length: 100 }, (_, j) => `<svg viewBox="0 0 20 30"><g fill="${j < Math.round(u * 100) ? K : '#fff'}" stroke="${N}" stroke-width="2">${ikon === 'koin' ? '<circle cx="10" cy="15" r="8.6"/><circle cx="10" cy="15" r="4.6" fill="none"/>' : '<circle cx="10" cy="7" r="5"/><path d="M2 28v-6q0-8 8-8t8 8v6z"/>'}</g></svg>`).join('')}</div>`;
  return `<div class="ak">${g.panel.map((p, i) => `<section class="${i % 2 ? 'balik' : ''}"><div class="kiri"><div class="bsr${p.a.length > 5 ? ' kata' : ''}">${esc(p.a)}</div>${teks(p)}</div>${p.u && p.u >= 0.1 || p.u ? orang(p.u, p.ikon) : tokoh(p, 290, 210, '#fff')}</section>`).join('')}</div>`;
}

function skor(g) {
  const w = [L, K, N];
  return `<div class="sk">${meter()}${g.panel.map((p, i) => `<section class="${i === 2 ? 'glp' : ''}" style="background:${w[i]}"><div class="bsr">${esc(p.h)}</div><p>${esc(p.d)}</p>${tokoh(p, 250, 190, i === 0 ? '#fff' : i === 1 ? '#FFE966' : K)}</section>`).join('')}</div>`;
}

function boleh(g) {
  const z = (kl, judul, l) => `<section class="${kl}"><div class="jz">${judul}</div><div class="iz">${l.map((p) => `<div>${tokoh(p, 218, 170, '')}${teks(p)}</div>`).join('')}</div></section>`;
  return `<div class="bo">${z('kmr', 'Di kamar atau kamar mandi, pintu ditutup', g.panel.filter((p) => !p.zona))}${z('luar', 'Boleh juga di luar kamar', g.panel.filter((p) => p.zona))}</div>`;
}

const jantung = (g) => `<div class="jt">${g.panel.map((p) => `<section>${hati(p.jenis)}${teks(p)}</section>`).join('')}</div>`;

function kaki(g) {
  return `<div class="kk4">${g.panel.slice(0, 4).map((p, i) => `<section>${kakiOrtosis(i)}${teks(p)}</section>`).join('')}</div><div class="tgn">${tokoh(g.panel[4], 330, 230, '#fff')}${teks(g.panel[4], 'besar')}</div>`;
}

const CSS = `
.tk{position:relative;display:flex;align-items:flex-end;justify-content:center;flex:none}.tk img{position:relative;max-width:100%;max-height:100%;object-fit:contain;display:block}.tk s{position:absolute;left:50%;bottom:0;height:94%;aspect-ratio:1;border-radius:50%;transform:translateX(-50%)}
.tk.bk{align-items:center}.tk.bk img{width:100%;height:100%;object-fit:cover;border-radius:22px;border:5px solid #2B3A67}
h2{font-size:36px;line-height:1.16;font-weight:700;letter-spacing:-.3px;text-wrap:balance}.tx p,p{font-size:29px;line-height:1.3;margin-top:5px;font-weight:500;text-wrap:pretty}.besar h2{font-size:42px}.besar p{font-size:31px}
.glp{color:#fff}
.bl{background:#fff;border:5px solid #2B3A67;border-radius:26px;padding:12px 24px;font-size:42px;font-weight:700;color:#1A2544;position:relative;display:inline-block;line-height:1.15;text-align:center;z-index:1}.bl i{font-style:normal;background:#FFD700;padding:0 6px;border-radius:6px}.bl small{display:block;line-height:1.25;background:#fff;position:relative;font-size:28px;font-weight:500;margin-top:2px}
.bl:after{content:"";z-index:-1;position:absolute;bottom:-19px;left:50%;width:28px;height:28px;background:#fff;border:solid #2B3A67;border-width:0 5px 5px 0;transform:translateX(-50%) rotate(45deg)}.bl.kr:after,.bl.kn:after{bottom:auto;top:50%;margin-top:-14px}.bl.kr:after{left:-19px;transform:rotate(135deg)}.bl.kn:after{left:auto;right:-19px;transform:rotate(-45deg)}
.jl{position:relative}.jl>svg{position:absolute;inset:0}.jl section{position:absolute;left:0;width:800px;display:flex;align-items:center;gap:26px;padding:0 44px 0 79px}.jl .kn{flex-direction:row-reverse;padding:0 79px 0 44px}.jl .tx{flex:1;margin-bottom:14px}.jl .kn .tx{text-align:right}
.jl .no{position:absolute;left:50px;top:16px;width:62px;height:62px;border-radius:50%;background:#2B3A67;color:#FFD700;font-size:36px;line-height:62px;text-align:center;z-index:2}.navy .jl .no{background:#FFD700;color:#1A2544}.jl .kn .no{left:auto;right:50px}.jl section:last-child .no{background:#FFD700;color:#1A2544;box-shadow:0 0 0 5px #2B3A67}
.tg{padding:0 0 0 0}.tg section{display:flex;align-items:flex-end;justify-content:space-between;padding:0 26px 0 44px;color:#1A2544;border-top:6px solid #2B3A67;border-left:6px solid #2B3A67}.tg .glp{color:#fff}.tg .tx{align-self:center;flex:1;padding-right:10px}
.bh section{display:flex;align-items:center;height:450px;padding:0 44px 0 26px;gap:20px;color:#1A2544}.bh .balik{flex-direction:row-reverse;padding:0 26px 0 44px}.bh .sm{flex:1}.bh .bl{margin-bottom:24px}.bh .bl.kr{margin-left:4px}.bh section.dd{padding:0 30px;height:430px;align-items:flex-end;padding-bottom:26px}.dd>div{flex:1;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px}.dd .tx{min-height:122px}
.kd{display:grid;grid-template-columns:1fr 1fr}.kd section{height:450px;padding:28px 26px 0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;color:#1A2544;text-align:center;overflow:hidden}.kd .glp{color:#fff}
.lp section{display:flex;align-items:center;gap:26px;padding:10px 44px 10px 26px;color:#1A2544;position:relative}.lp .glp{color:#fff}.lp .balik{flex-direction:row-reverse;padding:10px 26px 10px 44px}.lp .tx{flex:1}.om{position:absolute;left:0;top:-38px}
.pp{display:flex;flex-wrap:wrap;gap:34px 30px;justify-content:center;padding:14px 34px 18px}.pp figure{width:351px;background:#fff;padding:14px 14px 16px;color:#1A2544;position:relative;border:3px solid #1A2544}.pp .lebar{width:640px;display:flex;align-items:center;gap:22px}.pp .lebar img{width:300px}.pp img{width:100%;height:226px;object-fit:contain;display:block}.pp h2{font-size:33px;margin-top:12px}.pp u{position:absolute;left:50%;top:-20px;width:120px;height:36px;margin-left:-60px;background:#FFD700;opacity:.92;transform:rotate(-3deg);border:2px solid #1A2544}.kuning .pp u{background:#8FA3D9}
.rm svg{display:block}.rk{margin:0 58px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border:9px solid #1A2544;gap:9px;background:#1A2544}.rk .tk{flex:0 1 auto;min-height:0}.rk section{height:372px;overflow:hidden;padding:18px 10px 0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;text-align:center;color:#1A2544}.rk .bk img{border:0;border-radius:0}.tn{height:20px;background:#1A2544}
.km{padding:0 30px;display:flex;flex-direction:column;gap:14px}.kb{display:flex;gap:14px}.kb section{border:6px solid #1A2544;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;color:#1A2544}.kb .bl{margin:16px 12px 20px}.kb img{max-width:100%;object-fit:contain;object-position:50% 100%;flex:none}.cp{align-self:stretch;background:#FFD700;border-top:6px solid #1A2544;padding:12px 18px 14px;flex:0 0 auto;min-height:104px}.kuning .cp{background:#fff}.cp.nv{background:#2B3A67!important;color:#fff}.cp h2{font-size:33px}
.aw{display:flex;flex-wrap:wrap;justify-content:center;gap:26px 24px;padding:0 24px}.aw section{width:360px;text-align:center}.aw .gm{background:#fff;border-radius:50%/50%;padding:14px 20px 8px;display:flex;justify-content:center;border:0;box-shadow:-54px 34px 0 -44px #fff,58px 30px 0 -40px #fff,-30px -26px 0 -30px #fff}.aw .tx{margin-top:14px}
.ob{padding:0 34px;display:flex;flex-direction:column;gap:20px}.ob section{display:flex;align-items:center;gap:26px}.ob .balik{flex-direction:row-reverse}.av{width:236px;height:236px;border-radius:50%;overflow:hidden;border:6px solid #2B3A67;flex:none;display:flex;align-items:flex-end}.navy .av{border-color:#FFD700}.av img{width:100%;height:92%;object-fit:cover;object-position:50% 100%}.is{flex:1}.ob .balik .is{text-align:right}.ch{display:inline-block;background:#fff;color:#1A2544;border-radius:26px 26px 26px 4px;padding:16px 26px;font-size:36px;font-weight:600;line-height:1.2;margin-top:10px}.ob .balik .ch{border-radius:26px 26px 4px 26px;background:#FFD700}
.rt section{display:flex;align-items:center;gap:30px;padding:12px 40px 12px 30px;color:#1A2544;border-top:5px solid #2B3A67}.rt h2{font-size:34px;margin-bottom:12px}.rt svg{display:block}
.ak section{display:flex;align-items:center;gap:26px;padding:22px 44px;border-top:5px solid #2B3A67;color:#1A2544}.ak section:nth-child(even){background:#fff}.kuning .ak section:nth-child(odd){background:#FFF8E6}.ak .balik{flex-direction:row-reverse}.ak .kiri{flex:1}.bsr{font-size:84px;font-weight:700;line-height:1;letter-spacing:-2px}.bsr.kata{font-size:62px;letter-spacing:-1.5px;margin-bottom:8px;white-space:nowrap}.or{width:380px;display:grid;grid-template-columns:repeat(20,1fr);gap:4px 3px;flex:none}.or svg{width:100%;display:block}
.sk section{display:grid;grid-template-columns:200px 1fr 250px;align-items:center;gap:20px;padding:12px 26px 0 44px;color:#1A2544}.sk .glp{color:#fff}.sk .bsr{font-size:66px}.sk>svg{display:block;margin:0 auto 18px}
.bo section{padding:26px 34px 30px}.jz{font-size:33px;font-weight:700;margin-bottom:16px}.kmr{background:#2B3A67;color:#fff;border:12px solid #1A2544;margin:0 26px;border-radius:26px 26px 0 0}.luar{background:#FFD700;color:#1A2544;margin-top:0}.iz{display:flex;justify-content:space-around;gap:14px}.iz>div{flex:1;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px}.kmr .tk{background:#FFF8E6;border-radius:16px;width:206px!important;height:180px!important;overflow:hidden}.iz h2{font-size:31px}.luar .tk{background:#FFE966;border-radius:16px;width:300px!important;height:200px!important}
.jt{display:flex;flex-wrap:wrap;justify-content:center;gap:16px 24px;padding:0 30px}.jt section{width:340px;text-align:center}.jt svg{height:276px;display:block;margin:0 auto 6px}
.kk4{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:0 24px}.kk4 section{text-align:center}.kk4 svg{width:100%;display:block;margin-bottom:8px}.kk4 h2{font-size:31px}.kk4 p{font-size:28px;line-height:1.22}.tgn{display:flex;align-items:center;gap:26px;padding:22px 44px;margin-top:24px;background:#E8EAF6}
.ht{display:flex;flex-direction:column}.ht section{display:flex;align-items:center;gap:26px;padding:20px 44px;color:#1A2544}.ht svg{width:370px;flex:none}
`;
/** Rentang usia (bulan): panel.r = [dari, sampai], skala 0 sampai 18. */
function rentang(g) {
  const x = (v) => 8 + (v / 18) * 484, t = (v) => String(v.toFixed(1)).replace('.', ',');
  return `<div class="rt">${g.panel.map((p, i) => `<section style="background:${['#fff', L][i % 2]}">${tokoh(p, 200, 158, i % 2 ? '#fff' : '#FFE966')}<div><h2>${esc(p.h)}</h2><svg viewBox="0 0 500 78" width="500" height="78"><path d="M8 20H492" stroke="#C9CEE6" stroke-width="10" stroke-linecap="round"/><rect x="${x(p.r[0])}" y="4" width="${x(p.r[1]) - x(p.r[0])}" height="32" rx="16" fill="${K}" stroke="${N}" stroke-width="4"/><g font-family="Poppins" font-size="28" font-weight="600" fill="#1A2544"><text x="${Math.min(350, (x(p.r[0]) + x(p.r[1])) / 2)}" y="70" text-anchor="middle">${t(p.r[0])} sampai ${t(p.r[1])} bulan</text></g></svg></div></section>`).join('')}</div>`;
}

module.exports = { TATA: { jalan, tangga, belah, belah4, kuadran, lapis, kolam, papan, rumah, komik, awan, obrolan, angka, rentang, skor, boleh, jantung, kaki }, CSS, esc };
