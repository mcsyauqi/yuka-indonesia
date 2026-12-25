'use strict';
/*
 * DIHENTIKAN 2026-12-25 (Syauqi). Modul ini dulu membuat tabel dan kotak teks polos (flow, cards, grid)
 * dengan huruf Arial dan kanvas kosong. Generator artikel lama yang masih memanggilnya sengaja gagal.
 * Pengganti: scripts/grafis/ (baca scripts/grafis/README.md). Data tabel ditulis sebagai <table> HTML.
 */
const mati = (nama) => () => { throw new Error(`diagram-svg.${nama}() sudah dihentikan: buat grafis bergambar lewat scripts/grafis (lihat scripts/grafis/README.md)`); };
module.exports = { flow: mati('flow'), cards: mati('cards'), grid: mati('grid'), wrap: mati('wrap') };
