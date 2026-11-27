/* S.I.F.I.R – Secret Intelligence Faiqa's Incredible Race
 * App utama (fasa 1: Ejen Pelatih). Bahasa Melayu.
 */
'use strict';

const API = 'https://script.google.com/macros/s/AKfycbwCcOz_RBGgEWhuRCpkU88jB7XV0lVDQEQv0KHIRrt1lvY5P6q0IQQixJOmQ0Ta6wYsxg/exec';
const VERSI = '1.4.0';
const PELATIH = [1, 2, 5, 10];
const LANGKAH = ['faham', 'irama', 'latih', 'ujian'];
const NAMA_LANGKAH = { faham: 'Faham', irama: 'Hafal', latih: 'Latih', ujian: 'Ujian', lulus: 'Lulus' };

/* ---------- ikon ---------- */
const S = (d, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IKON = {
  kanan: S('<path d="M5 12h14M13 6l6 6-6 6"/>', 2.6),
  buku: S('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6M9 11h6"/>'),
  kiri: S('<path d="M19 12H5M11 6l-6 6 6 6"/>', 2.4),
  tutup: S('<path d="M6 6l12 12M18 6L6 18"/>', 2.4),
  kunci: S('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  bunyi: S('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>'),
  senyap: S('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>'),
  markas: S('<path d="M12 2l8 4.5v11L12 22l-8-4.5v-11z"/>'),
  top: S('<path d="M6 20V10M12 20V4M18 20v-7"/>'),
  orang: S('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
  main: S('<path d="M7 4l13 8-13 8z"/>'),
  betul: S('<path d="M5 12l5 5 9-10"/>', 3),
  awan: S('<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z"/>')
};
const BINTANG = (isi = true) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="${isi ? '#F5C451' : 'none'}" stroke="#F5C451" stroke-width="1.5"/></svg>`;
const OBJEK = '<path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/>';
const TITIK = '<circle cx="12" cy="12" r="9"/>';

const GAJET = [
  { id: 'jam', nama: 'Jam Ejen', svg: S('<rect x="7" y="2" width="10" height="4" rx="1"/><rect x="7" y="18" width="10" height="4" rx="1"/><circle cx="12" cy="12" r="6"/><path d="M12 9v3l2 1.5"/>') },
  { id: 'spek', nama: 'Spek Hologram', svg: S('<circle cx="6.5" cy="13" r="3.5"/><circle cx="17.5" cy="13" r="3.5"/><path d="M10 13h4M3 13l1.5-5H7M21 13l-1.5-5H17"/>') },
  { id: 'gasing', nama: 'Gasing Turbo', svg: S('<path d="M12 2v4M5 9h14l-7 12z"/><path d="M8 12.5h8"/>') },
  { id: 'yoyo', nama: 'Yoyo Laser', svg: S('<circle cx="12" cy="15" r="6"/><circle cx="12" cy="15" r="2"/><path d="M12 9V2"/>') },
  { id: 'papan', nama: 'Papan Luncur Udara', svg: S('<rect x="2" y="8" width="20" height="5" rx="2.5"/><path d="M6 16l-1 3M12 16v4M18 16l1 3"/>') },
  { id: 'dron', nama: 'Dron Mini', svg: S('<rect x="9" y="10" width="6" height="4" rx="1"/><path d="M9 11L6 8M15 11l3-3M9 13l-3 3M15 13l3 3"/><circle cx="5" cy="7" r="2"/><circle cx="19" cy="7" r="2"/><circle cx="5" cy="17" r="2"/><circle cx="19" cy="17" r="2"/>') },
  { id: 'kasut', nama: 'Kasut Roket', svg: S('<path d="M3 16h15a3 3 0 0 0 3-3l-6-1-3-6H6l-3 6z"/><path d="M6 19l-2 3M10 19l-1 3"/>') },
  { id: 'pen', nama: 'Pen Pengimbas', svg: S('<path d="M4 20l3-1 11-11-2-2L5 17z"/><path d="M15 5l4 4"/><path d="M18 14c1.5 1 2.5 2.3 2.5 4"/>') },
  { id: 'beg', nama: 'Beg Jet', svg: S('<rect x="7" y="3" width="10" height="14" rx="3"/><path d="M9 17l-1 4M15 17l1 4M10 8h4"/>') }
];
const AVATAR = [
  { id: 'faiqa', warna: '#A78BFA' }, { id: 'kuning', warna: '#F5C451' }, { id: 'merah', warna: '#FF5C5C' },
  { id: 'hijau', warna: '#3BFF9E' }, { id: 'biru', warna: '#5B8CFF' }, { id: 'oren', warna: '#FFB86B' }
].map(a => Object.assign(a, { badan: `badan-${a.id}.webp` }));
const AVATAR_LAMA = { cyan: 'biru', ungu: 'faiqa', emas: 'kuning' };
const cariAvatar = id => AVATAR.find(x => x.id === (AVATAR_LAMA[id] || id)) || AVATAR[2];

/* ---------- storan ---------- */
const ambil = (k, d) => { try { const v = localStorage.getItem('sifir.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const simpan = (k, v) => { try { localStorage.setItem('sifir.' + k, JSON.stringify(v)); } catch (e) { /* storan penuh */ } };

/* ---------- utiliti ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rawak = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const tunggu = ms => new Promise(r => setTimeout(r, ms));
const hariIni = () => new Date().toLocaleDateString('en-CA');
async function sha(teks) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(teks));
  return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('');
}
function toast(m) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = m;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}

async function api(action, data = {}) {
  const r = await fetch(API, { method: 'POST', body: JSON.stringify(Object.assign({ action }, data)) });
  const j = await r.json();
  if (!j.ok) { const e = new Error(j.ralat || 'Ralat pelayan'); e.pelayan = true; throw e; }
  return j;
}

/* ---------- bunyi & suara ---------- */
Muzik.set(() => ambil('bunyi', true));
function bunyi(jenis) { Muzik.kesan(jenis); }
let suaraBM = null;
function senaraiSuara() {
  if (!('speechSynthesis' in window)) return [];
  return speechSynthesis.getVoices().filter(x => /^(ms|id)/i.test(x.lang));
}
function cariSuara() {
  const v = senaraiSuara(); const t = ambil('suara', {});
  const markah = x => (/^ms/i.test(x.lang) ? 10 : 0) + (/female|wanita|perempuan|siti|amira|yasmin|zira/i.test(x.name) ? 5 : 0) + (/google|natural|neural/i.test(x.name) ? 2 : 0);
  suaraBM = v.find(x => x.voiceURI === t.uri) || v.slice().sort((a, b) => markah(b) - markah(a))[0] || null;
  if (st && st.skrin === 'suara') render();
}
if ('speechSynthesis' in window) { setTimeout(cariSuara, 0); speechSynthesis.onvoiceschanged = cariSuara; }
function cakap(teks, laju = 1) {
  return new Promise(res => {
    if (!ambil('bunyi', true) || !('speechSynthesis' in window)) return res();
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(teks).replace(/×/g, ' darab '));
      u.lang = suaraBM ? suaraBM.lang : 'ms-MY'; if (suaraBM) u.voice = suaraBM;
      const t = ambil('suara', {});
      u.rate = (t.laju || 0.85) * laju; u.pitch = t.nada || 1.15;
      u.onend = res; u.onerror = res; speechSynthesis.speak(u);
      setTimeout(res, Math.min(5000, 900 + String(teks).length * 80));
    } catch (e) { res(); }
  });
}

/* ---------- keadaan ---------- */
const st = { skrin: 'splash', data: {} };
let lepasRender = null;

function peranti() { return ambil('peranti', null); }
function anakAktif() {
  const p = peranti(); const id = ambil('anakAktif', null);
  return p && p.anak ? p.anak.find(a => a.id === id) : null;
}
function tetapan(k, d) { const t = ambil('tetapan', {}); return t[k] !== undefined && t[k] !== '' ? t[k] : d; }

function kemajuan(anak) {
  const k = ambil('kemajuan.' + anak.id, null);
  if (k) return k;
  // peranti baharu: anggap sifir sebelum SifirSemasa sudah lulus
  const baru = { sifir: {}, fakta: {}, xp: 0, minit: {} };
  const semasa = Number(anak.sifirSemasa || 1);
  const idx = PELATIH.indexOf(semasa);
  PELATIH.forEach((n, i) => {
    if ((idx > -1 && i < idx) || (idx === -1 && semasa !== 1 && anak.pangkat !== 'Ejen Pelatih')) baru.sifir[n] = { langkah: 'lulus', bintang: 1 };
  });
  simpan('kemajuan.' + anak.id, baru);
  return baru;
}
function simpanKemajuan(anak, k) { simpan('kemajuan.' + anak.id, k); }
function sifirSemasa(k) { return PELATIH.find(n => !k.sifir[n] || k.sifir[n].langkah !== 'lulus'); }
function langkahSifir(k, n) { return (k.sifir[n] && k.sifir[n].langkah) || 'faham'; }

/* ---------- lagu ikut skrin ---------- */
const SKRIN_SENYAP = ['faham', 'ibuBapa', 'panel', 'laporan', 'suara', 'tambahAnak', 'splash'];
const levelSifir = n => PELATIH.includes(n) ? 'Pelatih' : [3, 4, 8].includes(n) ? 'Lapangan' : 'Elit';
function mainLagu() {
  const s = st.skrin, m = st.misi;
  if (SKRIN_SENYAP.includes(s)) return Muzik.henti();
  if (s === 'keputusan') return; // fanfare dimainkan oleh tamatMisi
  if (s === 'irama' && m) return Muzik.main('hafal', levelSifir(m.n), m.n);
  if (s === 'soalan' && m) {
    if (m.langkah === 'ujian') { const imp = !m.impakDimain; m.impakDimain = true; return Muzik.main('ujian', levelSifir(m.n), m.n, { impak: imp }); }
    if (m.pemulihan || m.langkah === 'degil') return Muzik.main('pemulihan', 'Pelatih', m.n || 0);
    return Muzik.main('latih', levelSifir(m.n), m.n);
  }
  Muzik.main('tema');
}

/* ---------- render ---------- */
function tunjuk(skrin, data = {}) {
  st.skrin = skrin; st.data = data;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  mainLagu();
  render();
  window.scrollTo(0, 0);
}
function render() {
  const fn = SKRIN[st.skrin] || SKRIN.splash;
  document.getElementById('app').innerHTML = fn(st.data);
  if (lepasRender) { const f = lepasRender; lepasRender = null; f(); }
}
function mimi(teks) {
  return `<div class="mimi"><div class="muka hex">M</div><div class="cakap"><small>CIKGU MIMI</small><p>${esc(teks)}</p></div></div>`;
}
function avatarHTML(id, saiz = '') {
  const a = cariAvatar(id);
  return `<div class="avatar ${saiz === true ? 'besar' : saiz}" style="border-color:${a.warna};box-shadow:0 0 16px ${a.warna}66"><img src="av-${a.id}.webp" alt=""></div>`;
}
function figurHTML(id, kelas = '') {
  const a = cariAvatar(id);
  const isi = a.badan ? `<img class="badan" src="${a.badan}" alt="">` : `<div class="potret hex" style="background:${a.warna}"><img src="av-${a.id}.webp" alt=""></div>`;
  return `<div class="figur ${kelas}" aria-hidden="true"><div class="figur-gerak">${isi}</div><div class="pad" style="background:radial-gradient(ellipse,${a.warna}aa 0%,transparent 70%)"></div></div>`;
}
function bintangHTML(n) { return '★'.repeat(n) + '☆'.repeat(3 - n); }
function btnBunyi() {
  const on = ambil('bunyi', true);
  return `<button class="btn-ikon" data-act="bunyi" aria-label="${on ? 'Senyapkan bunyi' : 'Hidupkan bunyi'}">${on ? IKON.bunyi : IKON.senyap}</button>`;
}

const SKRIN = {};

/* ===== 1. Skrin pembuka ===== */
SKRIN.splash = () => `
<div class="skrin splash">
  <img class="hero" src="ejen-pasukan.jpg" alt="Pasukan ejen S.I.F.I.R dengan hologram 7 × 8">
  <div class="scrim"></div><div class="scan"></div>
  <div class="status-pil"><span class="titik${navigator.onLine ? '' : ' merah'}"></span>${navigator.onLine ? 'SISTEM AKTIF · AKSES DISAHKAN' : 'MOD OFFLINE · MISI DIBENARKAN'}</div>
  <div class="isi">
    <div class="label emas">FAIL RAHSIA #07</div>
    <h1 class="logo" style="margin-top:6px">S.I.F.I.R</h1>
    <div style="margin-top:10px;font-size:13px;font-weight:600;color:var(--redup)">Secret Intelligence Faiqa's Incredible Race</div>
    <div style="margin-top:14px;font-size:17px;font-weight:700">Learn Your Mission. <span style="color:var(--cyan)">Master Your Sifir!</span></div>
    <button class="btn" style="margin-top:26px" data-act="mula">MULAKAN MISI ${IKON.kanan}</button>
    <button class="btn-teks" style="margin-top:12px" data-act="keIbuBapa">${IKON.kunci} Log Masuk Ibu Bapa</button>
    <div style="font-size:11px;color:var(--redup2);margin-top:4px">v${VERSI}</div>
  </div>
</div>`;

/* ===== 2. Pilih ejen ===== */
SKRIN.pilihEjen = () => {
  const p = peranti();
  if (!p || !p.anak || !p.anak.length) {
    return `<div class="skrin grid-bg">
      <div class="baris"><button class="btn-ikon" data-act="keSplash" aria-label="Kembali">${IKON.kiri}</button><div class="label">PILIH EJEN</div></div>
      ${mimi(p ? 'Belum ada ejen. Minta ibu bapa tambah nama kamu.' : 'Telefon ini belum didaftar. Minta ibu bapa log masuk dulu.')}
      <button class="btn" data-act="keIbuBapa">LOG MASUK IBU BAPA</button>
    </div>`;
  }
  return `<div class="skrin grid-bg">
    <div class="baris"><button class="btn-ikon" data-act="keSplash" aria-label="Kembali">${IKON.kiri}</button><div class="label">PILIH EJEN</div><div class="ruang"></div>${btnBunyi()}</div>
    ${mimi('Siapa ejen hari ini? Tekan nama kamu.')}
    <div class="senarai-ejen">
      ${p.anak.map(a => `<button class="kad-ejen${p.anak.length === 1 ? ' tunggal' : ''}" data-act="pilihAnak" data-id="${esc(a.id)}">${avatarHTML(a.avatar, 'gergasi')}<span>Ejen ${esc(a.namaEjen)}</span><small>${esc((a.pangkat || 'Ejen Pelatih').toUpperCase())}</small>${a.dikunci ? `<small style="color:var(--oren)">DIKUNCI</small>` : ''}</button>`).join('')}
    </div>
  </div>`;
};

/* ===== 3. Kata laluan gambar ===== */
function gridGajet(pilihan, act, terkini) {
  return `<div class="grid-gajet">${GAJET.map(g => {
    const i = pilihan.indexOf(g.id);
    return `<button class="gajet${i > -1 ? ' pilih' : ''}${g.id === terkini ? ' denyut' : ''}" data-act="${act}" data-id="${g.id}" aria-label="${g.nama}">${i > -1 ? `<span class="no">${i + 1}</span>` : ''}${g.svg}<span>${g.nama}</span></button>`;
  }).join('')}</div>`;
}
function slotGajet(pilihan, terkini) {
  return `<div class="slot-gajet">${[0, 1].map(i => { const g = GAJET.find(x => x.id === pilihan[i]); return `<div class="slot${g ? ' isi' : ''}${g && g.id === terkini ? ' baru' : ''}" data-slot="${i}">${g ? g.svg : `<span class="orb">${i + 1}</span>`}</div>`; }).join('')}</div>`;
}
function letupan(x, y, warna = ['#22E4FF', '#F5C451', '#A78BFA', '#3BFF9E'], n = 18, jarak = 90) {
  for (let i = 0; i < n; i++) {
    const z = document.createElement('i'); z.className = 'zarah';
    const sudut = Math.random() * Math.PI * 2, d = jarak * (0.4 + Math.random() * 0.8);
    z.style.left = x + 'px'; z.style.top = y + 'px'; z.style.background = warna[i % warna.length];
    z.style.setProperty('--dx', Math.cos(sudut) * d + 'px'); z.style.setProperty('--dy', Math.sin(sudut) * d + 'px');
    document.body.appendChild(z); setTimeout(() => z.remove(), 900);
  }
}
SKRIN.kataLaluan = d => {
  const a = anakAktif(); const pil = d.pilih || [];
  return `<div class="skrin grid-bg">
    <div class="baris"><button class="btn-ikon" data-act="keEjen" aria-label="Kembali">${IKON.kiri}</button>
      ${avatarHTML(a.avatar)}<div><div class="label emas">KOD AKSES</div><div class="tajuk">Ejen ${esc(a.namaEjen)}</div></div></div>
    ${mimi(d.mesej || (pil.length === 1 ? 'Bagus! Sekarang gajet kedua.' : 'Pilih 2 gajet rahsia kamu. Ikut turutan.'))}
    ${slotGajet(pil, d.terkini)}
    <div class="${d.goyang ? 'goyang-grid' : ''}">${gridGajet(pil, 'pilihGajetMasuk', d.terkini)}</div>
    ${d.imbas ? `<div class="lapisan imbas-${d.imbas}" role="status"><div class="imbas-kotak">
      <div class="imbas-cincin"></div>
      <div class="label ${d.imbas === 'tolak' ? '' : 'emas'}" style="font-size:12px">${d.imbas === 'imbas' ? 'MENGIMBAS KOD AKSES' : d.imbas === 'akses' ? 'IDENTITI DISAHKAN' : 'KOD TIDAK SEPADAN'}</div>
      <div class="imbas-tajuk orb">${d.imbas === 'imbas' ? 'IMBAS…' : d.imbas === 'akses' ? 'AKSES DIBENARKAN' : 'AKSES DITOLAK'}</div>
      ${d.imbas === 'imbas' ? '<div class="imbas-bar"><div></div></div>' : d.imbas === 'akses' ? `<div class="teks-redup">Selamat datang, Ejen ${esc(a.namaEjen)}!</div>` : '<div class="teks-redup">Cuba sekali lagi.</div>'}
    </div></div>` : ''}
  </div>`;
};

/* ===== 4. Markas ===== */
SKRIN.markas = (d = {}) => {
  const a = anakAktif(); if (!a) return SKRIN.pilihEjen();
  const k = kemajuan(a); const semasa = sifirSemasa(k);
  const lulus = PELATIH.filter(n => k.sifir[n] && k.sifir[n].langkah === 'lulus').length;
  const q = ambil('queue', []).length;
  const pul = sifirPemulihan(k);
  const misi = pul
    ? { tajuk: `Operasi Pemulihan Sifir ${pul.n}`, sub: `${pul.fakta.length} kod degil. Hafal → Latih → Ujian.`, ikon: '!' + pul.n }
    : semasa
    ? { tajuk: `Operasi Sifir ${semasa}`, sub: `Langkah: ${NAMA_LANGKAH[langkahSifir(k, semasa)]}`, ikon: '×' + semasa }
    : { tajuk: 'Operasi Kod Degil', sub: 'Ulang kaji soalan yang kamu selalu salah.', ikon: '!' };
  const xp = k.xp || 0;
  return `<div class="skrin grid-bg">
    <div class="baris">
      ${avatarHTML(a.avatar)}
      <div class="ruang"><div class="label emas">${esc((a.pangkat || 'Ejen Pelatih').toUpperCase())} · ${xp} XP</div>
        <div class="tajuk" style="font-size:18px">EJEN ${esc(String(a.namaEjen).toUpperCase())}</div>
        <div class="bar-xp"><div style="width:${Math.min(100, (xp % 500) / 5)}%"></div></div></div>
      ${btnBunyi()}
    </div>
    <div class="panel potong">
      <div class="baris"><div class="label" style="display:flex;align-items:center;gap:8px"><span class="titik merah"></span>MISI HARI INI</div><div class="ruang"></div><div style="font-size:12px;color:var(--redup)">7–10 minit</div></div>
      <div class="baris" style="margin-top:8px;align-items:flex-end">
        <div class="ruang">
          <div class="hex orb" style="width:60px;height:60px;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,var(--cyan),#7C5CFF);font-weight:900;font-size:22px;color:var(--bg)">${misi.ikon}</div>
          <div class="tajuk" style="font-size:18px;margin-top:10px">${misi.tajuk}</div><div class="teks-redup">${misi.sub}</div>
        </div>
        ${figurHTML(a.avatar, 'sederhana')}
      </div>
      <button class="btn" style="margin-top:14px" data-act="misiHariIni">TERIMA MISI</button>
    </div>
    <div>
      <div class="label redup">PANGKAT EJEN</div>
      <div class="grid3" style="margin-top:10px">
        <div class="pangkat aktif"><span style="color:var(--cyan)">${IKON.markas.replace('<svg', '<svg width="26" height="26"')}</span><b>PELATIH</b><small>Sifir 1, 2, 5, 10</small><em>${lulus}/4 LULUS</em></div>
        <div class="pangkat"><span style="color:var(--ungu)">${IKON.markas.replace('<svg', '<svg width="26" height="26"')}</span><b>LAPANGAN</b><small>Sifir 3, 4, 8</small><em>${lulus === 4 ? 'AKAN DIBUKA' : 'KUNCI'}</em></div>
        <div class="pangkat"><span style="color:var(--emas)">${IKON.markas.replace('<svg', '<svg width="26" height="26"')}</span><b>ELIT</b><small>Sifir 6, 7, 9</small><em>KUNCI</em></div>
      </div>
    </div>
    <div>
      <div class="baris"><div class="label redup">PETA MISI PELATIH</div><div class="ruang"></div><div class="sync">${navigator.onLine ? '' : IKON.awan.replace('<svg', '<svg width="14" height="14"')}${q ? `${q} misi belum dihantar` : 'Semua data disimpan'}</div></div>
      <div class="peta" style="margin-top:10px">
        ${PELATIH.map(n => {
          const s = k.sifir[n]; const isLulus = s && s.langkah === 'lulus'; const isSemasa = n === semasa;
          const kelas = isLulus ? 'lulus' : isSemasa ? 'semasa' : 'kunci';
          return `<button class="nod ${kelas}" data-act="pilihSifir" data-n="${n}" ${!isLulus && !isSemasa ? 'disabled' : ''}><b>${n}</b><small>${isLulus ? `<span class="bintang">${bintangHTML(s.bintang || 1)}</span>` : isSemasa ? NAMA_LANGKAH[langkahSifir(k, n)] : 'Kunci'}</small></button>`;
        }).join('')}
      </div>
    </div>
    ${d.brief && pul ? `<div class="lapisan" role="dialog" aria-label="Laporan perisikan"><div class="lapisan-isi">
      <div class="label emas" style="text-align:center">LAPORAN PERISIKAN</div>
      <div class="baris" style="justify-content:center">${figurHTML(a.avatar, 'sederhana')}</div>
      ${mimi(`Selamat kembali, Ejen ${a.namaEjen}! Sifir ${pul.n} masih ada kod degil: ${pul.fakta.slice(0, 3).map(f => f.replace('x', ' × ')).join(', ')}. Jom pulihkan!`)}
      <button class="btn" data-act="mulaPemulihan" data-n="${pul.n}">MULA OPERASI ${IKON.kanan}</button>
      <button class="btn-teks" style="align-self:center" data-act="keMarkas">Nanti dulu</button></div></div>` : ''}
    <nav class="nav" aria-label="Navigasi">
      <button class="aktif" data-act="keMarkas">${IKON.markas.replace('<svg', '<svg width="22" height="22"')}Markas</button>
      <button data-act="keTop">${IKON.top.replace('<svg', '<svg width="22" height="22"')}Top 5</button>
      <button data-act="tukarEjen">${IKON.orang.replace('<svg', '<svg width="22" height="22"')}Tukar Ejen</button>
    </nav>
  </div>`;
};

/* ===== 5. Misi: bina soalan ===== */
function pilihanJawapan(betul, n) {
  const calon = rawak([betul + n, betul - n, betul + 1, betul - 1, betul + 2, betul + n + 1, betul + 10])
    .filter((x, i, arr) => x > 0 && x !== betul && arr.indexOf(x) === i);
  return rawak([betul, calon[0], calon[1]]);
}
function soalanDarab(k, n) {
  const h = k * n;
  return { teks: `${k} × ${n}`, k, n, betul: h, pilihan: pilihanJawapan(h, n), fakta: `${k}x${n}`, jenis: 'darab' };
}
function soalanCorak(n) {
  const gandaan = rawak([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(x => x * n)).slice(0, 2);
  let bukan; do { bukan = Math.floor(Math.random() * (n * 10)) + 3; } while (bukan % n === 0);
  return { teks: `Yang mana BUKAN jawapan sifir ${n}?`, panjang: true, n, betul: bukan, pilihan: rawak([gandaan[0], gandaan[1], bukan]), fakta: null, jenis: 'corak' };
}
function lemahSifir(k, n) {
  return Object.keys(k.fakta).filter(f => f.endsWith('x' + n) && k.fakta[f].s > 0 && k.fakta[f].t < 3)
    .sort((a, b) => k.fakta[b].s - k.fakta[a].s);
}
/** Sifir paling lemah yang sudah dilatih (dan belum dipulihkan hari ini) */
function sifirPemulihan(k) {
  const hari = (k.pemulihan || {})[hariIni()] || [];
  let pilih = null, maks = 0;
  PELATIH.forEach(n => {
    const s = k.sifir[n]; if (!s || !['latih', 'ujian', 'lulus'].includes(s.langkah) || hari.includes(n)) return;
    const c = lemahSifir(k, n).length; if (c > maks) { maks = c; pilih = n; }
  });
  return pilih ? { n: pilih, fakta: lemahSifir(k, pilih) } : null;
}
function mulaPemulihan(n) {
  st.rantai = { n, langkah: ['irama', 'latih', 'ujian'], i: 0 };
  mulaMisi(n, 'irama', { pemulihan: true });
}
function faktaLemah(k, had) {
  return Object.keys(k.fakta).filter(f => k.fakta[f].s > 0 && k.fakta[f].t < 3)
    .sort((a, b) => k.fakta[b].s - k.fakta[a].s).slice(0, had)
    .map(f => { const [x, y] = f.split('x').map(Number); return soalanDarab(x, y); });
}

function mulaMisi(n, langkah, opsyen = {}) {
  const a = anakAktif(); const k = kemajuan(a);
  if (!opsyen.pemulihan) st.rantai = null;
  const m = { n, langkah, mula: new Date().toISOString(), jawapan: [], idx: 0, betul: 0, cubaSemula: [], masaSoalan: Date.now(), pemulihan: !!opsyen.pemulihan };
  if (langkah === 'faham') {
    m.kad = n === 10 ? [1, 2, 3] : n === 1 ? [2, 3, 5] : [2, 3, 4];
  } else if (langkah === 'latih' && m.pemulihan) {
    // fakta degil sifir ini dahulu (setiap satu 2 kali), selebihnya rawak
    const lemah = lemahSifir(k, n).slice(0, 4).map(f => Number(f.split('x')[0]));
    const lain = rawak([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(x => !lemah.includes(x))).slice(0, Math.max(2, 10 - lemah.length * 2));
    const s = rawak(lemah.concat(lain)).concat(rawak(lemah)).map(x => soalanDarab(x, n));
    m.soalan = s.slice(0, 12);
  } else if (langkah === 'latih') {
    let s = rawak([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 8).map(x => soalanDarab(x, n));
    const lemah = faktaLemah(k, 2).filter(q => q.n !== n);
    s = s.slice(0, 8 - lemah.length).concat(lemah);
    if ([2, 5, 10].includes(n)) s.splice(4, 0, soalanCorak(n));
    while (s.length < 10) s.push(soalanDarab(Math.ceil(Math.random() * 10), n));
    m.soalan = s;
  } else if (langkah === 'ujian') {
    m.soalan = rawak([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).map(x => soalanDarab(x, n));
  } else if (langkah === 'degil') {
    let s = faktaLemah(k, 10);
    if (s.length < 10) s = s.concat(rawak(PELATIH.flatMap(p => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(x => [x, p]))).slice(0, 10 - s.length).map(([x, p]) => soalanDarab(x, p)));
    m.soalan = rawak(s);
  }
  st.misi = m;
  tunjuk(langkah === 'faham' ? 'faham' : langkah === 'irama' ? 'irama' : 'soalan');
}

function hudMisi(tajuk, jumlah, idx, status) {
  return `<div class="hud">
    <button class="btn-ikon" data-act="keluarMisi" aria-label="Keluar misi">${IKON.tutup}</button>
    <div class="ruang"><div class="label" style="display:flex;justify-content:space-between"><span>${tajuk}</span><span>${Math.min(idx + 1, jumlah)}/${jumlah}</span></div>
      <div class="progress">${Array.from({ length: jumlah }, (_, i) => `<i class="${status[i] === true ? 'ok' : status[i] === false ? 'x' : i === idx ? 'now' : ''}"></i>`).join('')}</div></div>
    ${btnBunyi()}
  </div>`;
}

/* ===== 5a. Faham ===== */
function visualKumpulan(k, n, semuaNyala = false) {
  const bentuk = n >= 10 ? TITIK : OBJEK; let idx = 0;
  return `<div class="kumpulan-wrap">${Array.from({ length: k }, (_, g) =>
    `<div class="kumpulan${n >= 10 ? ' kecil' : ''}${semuaNyala ? ' nyala' : ''}" data-g="${g}">${semuaNyala ? `<span class="kira">${(g + 1) * n}</span>` : ''}${Array.from({ length: n }, () =>
      `<svg class="bt${semuaNyala ? ' dikira' : ''}" data-s="${idx++}" data-g="${g}" viewBox="0 0 24 24" aria-hidden="true">${bentuk}</svg>`).join('')}</div>`).join('')}</div>`;
}
SKRIN.faham = () => {
  const m = st.misi; const k = m.kad[m.idx]; const n = m.n;
  const status = m.kad.map((_, i) => i < m.idx ? true : undefined);
  lepasRender = () => jalanFaham();
  return `<div class="skrin grid-bg">${hudMisi(`FAHAM · SIFIR ${n}`, m.kad.length, m.idx, status)}
    <div class="mimi"><div class="muka hex">M</div><div class="cakap"><small>CIKGU MIMI</small><p id="mimiTeks">Sedia, Ejen?</p></div></div>
    <div class="baris" style="align-items:flex-end;gap:6px">${figurHTML(anakAktif().avatar, 'kecil')}<div class="ruang">${visualKumpulan(k, n)}</div></div>
    <div class="kiraan orb" id="kiraan"></div>
    <div class="persamaan sorok" id="persamaan">${k} × ${n} = ${k * n}</div>
    <div id="kawalan" class="sorok" style="display:flex;flex-direction:column;gap:10px;margin-top:auto">
      <button class="btn" data-act="kadSeterusnya">${m.idx < m.kad.length - 1 ? 'SETERUSNYA' : 'SELESAI'} ${IKON.kanan}</button>
      <button class="btn garis" data-act="ulangKad">ULANG SEKALI LAGI</button>
    </div>
  </div>`;
};
async function jalanFaham() {
  const m = st.misi; const token = {}; m.token = token;
  const k = m.kad[m.idx]; const n = m.n; const h = k * n;
  const hidup = () => st.skrin === 'faham' && st.misi === m && m.token === token;
  const $ = q => document.querySelector(q); const $$ = q => Array.from(document.querySelectorAll(q));
  const kata = t => { const el = $('#mimiTeks'); if (el) el.textContent = t; };
  const kelip = el => { el.classList.remove('kelip'); void el.getBoundingClientRect(); el.classList.add('kelip'); };
  const kumpulan = $$('.kumpulan'); const bintang = $$('.bt');
  const laju = n >= 10 ? 90 : 380;
  await tunggu(400); if (!hidup()) return;

  // 1. "Ada k kumpulan." – setiap kotak menyala
  kata(`Ada ${k} kumpulan.`);
  const s1 = cakap(`Ada ${k} kumpulan.`);
  for (const el of kumpulan) { if (!hidup()) return; el.classList.add('nyala'); bunyi('kotak'); await tunggu(600); }
  await s1; await tunggu(250); if (!hidup()) return;
  kumpulan.forEach(el => el.classList.remove('nyala'));

  // 2. "Setiap kumpulan ada n bintang." – bintang berkedip ikut kumpulan
  kata(`Setiap kumpulan ada ${n} bintang.`);
  const s2 = cakap(`Setiap kumpulan ada ${n} bintang.`);
  for (const g of kumpulan) {
    if (!hidup()) return; g.classList.add('nyala');
    for (const b of g.querySelectorAll('.bt')) { if (!hidup()) return; kelip(b); bunyi('ting'); await tunggu(laju); }
    await tunggu(200); g.classList.remove('nyala');
  }
  await s2; await tunggu(250); if (!hidup()) return;

  // 3. Kira satu demi satu
  kata('Jom kira bintang sama-sama!');
  await cakap('Jom kira bintang sama-sama!'); if (!hidup()) return;
  for (let i = 0; i < bintang.length; i++) {
    if (!hidup()) return;
    const b = bintang[i]; const g = kumpulan[Number(b.dataset.g)];
    g.classList.add('nyala'); b.classList.add('dikira'); kelip(b); bunyi('ting');
    const el = $('#kiraan'); if (el) el.textContent = i + 1;
    if (n < 10) await Promise.all([cakap(String(i + 1), 1.1), tunggu(550)]);
    else { await tunggu(140); if ((i + 1) % n === 0) await cakap(String(i + 1), 1.1); }
  }
  if (!hidup()) return;

  // 4. Ayat lengkap
  const p = $('#persamaan'); if (p) p.classList.remove('sorok');
  bunyi('betul');
  const ayat = `${k} darab ${n} sama dengan ${h}. Ada ${k} kumpulan. Setiap kumpulan ada ${n} bintang. Jadi jumlah bintang ada ${h}.`;
  kata(`${k} × ${n} = ${h}. Ada ${k} kumpulan. Setiap kumpulan ada ${n} bintang. Jadi jumlah bintang ada ${h}.`);
  await cakap(ayat); if (!hidup()) return;
  const kw = $('#kawalan'); if (kw) kw.classList.remove('sorok');
}

/* ===== 5b. Hafal (rujukan sifir) ===== */
function jadualSifir(n, lemah = []) {
  return `<div class="jadual">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(x => `<div class="${lemah.includes(`${x}x${n}`) ? 'lemah' : ''}">${x} × ${n} = <b>${x * n}</b>${lemah.includes(`${x}x${n}`) ? '<i>!</i>' : ''}</div>`).join('')}</div>`;
}
SKRIN.irama = () => {
  const m = st.misi; const n = m.n;
  return `<div class="skrin grid-bg">${hudMisi(`HAFAL · SIFIR ${n}`, st.rantai ? 3 : 1, 0, [])}
    ${m.pemulihan ? mimi(`Kod degil ditanda oren. Hafal betul-betul ya. Lepas ini latihan dan ujian.`) : mimi(`Ini sifir ${n}. Sila baca dan hafal. Bila sudah sedia, tekan butang di bawah.`)}
    <div class="label emas" style="text-align:center">${m.pemulihan ? 'OPERASI PEMULIHAN' : 'BUKU KOD RAHSIA'} · SIFIR ${n}</div>
    ${jadualSifir(n, m.pemulihan ? lemahSifir(kemajuan(anakAktif()), n) : [])}
    <div class="teks-redup" style="text-align:center;font-size:13px">Semasa latihan, tekan butang <b>Lihat Sifir</b> kalau terlupa.</div>
    <button class="btn" style="margin-top:auto" data-act="hafalSelesai">SAYA DAH HAFAL ${IKON.kanan}</button>
  </div>`;
};

/* ===== 5c. Soalan (Irama kuiz, Latih, Ujian, Kod Degil) ===== */
const TAJUK_LANGKAH = { latih: 'LATIH', ujian: 'UJIAN', degil: 'KOD DEGIL' };
SKRIN.soalan = () => {
  const m = st.misi; const q = m.soalan[m.idx];
  const status = m.soalan.map((_, i) => m.jawapan[i] ? m.jawapan[i].betul : undefined);
  const dijawab = m.pilih !== undefined;
  const ujian = m.langkah === 'ujian';
  let pesan;
  if (!dijawab) {
    pesan = q.jenis === 'corak' ? `Sifir ${q.n}: cari nombor yang tak sama corak.` :
      ujian ? 'Ujian! Pilih jawapan yang betul.' : 'Pilih jawapan yang betul.';
  } else if (m.pilih === q.betul) {
    pesan = rawak(['Hebat!', 'Betul! Bagus, Ejen!', 'Kod dipecahkan!', 'Tepat sekali!'])[0];
  } else {
    pesan = ujian ? `Jawapannya ${q.betul}. Tak apa, teruskan.` :
      q.jenis === 'corak' ? `Hampir! ${q.betul} bukan dalam sifir ${q.n}.` :
      `Hampir! ${q.k} kumpulan ${q.n}, jadi ${q.betul}.`;
  }
  const papar = q.panjang ? `<div class="soalan-teks">${esc(q.teks)}</div>` :
    `<div class="label">KOD DISULITKAN</div><div class="soalan-besar${q.teks.length > 6 ? ' kecil' : ''}" style="margin-top:6px">${q.teks}</div><div class="orb" style="margin-top:8px;font-weight:700;font-size:22px;color:${dijawab && m.pilih === q.betul ? 'var(--hijau)' : 'var(--emas)'}">= ${dijawab ? q.betul : '?'}</div>`;
  const tunjukVisual = dijawab && m.pilih !== q.betul && !ujian && q.jenis !== 'corak' && q.k <= 6 && q.n <= 10;
  return `<div class="skrin grid-bg">
    ${hudMisi(`${TAJUK_LANGKAH[m.langkah]}${m.langkah !== 'degil' ? ' · SIFIR ' + m.n : ''}`, m.soalan.length, m.idx, status)}
    <div class="baris-holo">${figurHTML(anakAktif().avatar, 'sederhana ' + (m.reaksi || ''))}<div class="holo"><div class="kotak">${papar}</div></div></div>
    <div class="baris" style="align-items:flex-start">${mimi(pesan)}${!ujian && q.n ? `<button class="btn-rujuk" data-act="bukaRujukan" aria-label="Lihat sifir">${IKON.buku}<span>Lihat<br>Sifir</span></button>` : ''}</div>
    ${tunjukVisual ? visualKumpulan(q.k, q.n, true) : ''}
    <div class="pilihan">${q.pilihan.map(p => {
      let kelas = '';
      if (dijawab && p === q.betul) kelas = 'betul';
      else if (dijawab && p === m.pilih) kelas = 'salah';
      return `<button class="${kelas}" data-act="jawab" data-v="${p}" ${dijawab ? 'disabled' : ''}>${p}</button>`;
    }).join('')}</div>
    ${dijawab && m.pilih !== q.betul && !ujian ? `<button class="btn" data-act="soalanSeterusnya">FAHAM ${IKON.kanan}</button>` : ''}
    ${m.rujukan ? `<div class="lapisan" role="dialog" aria-label="Rujukan sifir ${q.n}"><div class="lapisan-isi">
      <div class="label emas" style="text-align:center">BUKU KOD RAHSIA · SIFIR ${q.n}</div>
      ${jadualSifir(q.n)}
      <button class="btn" data-act="tutupRujukan">KEMBALI KE SOALAN</button></div></div>` : ''}
  </div>`;
};
function jawab(v) {
  const m = st.misi; if (m.pilih !== undefined) return;
  const q = m.soalan[m.idx];
  const saat = Math.round((Date.now() - (m.masaSoalan || Date.now())) / 100) / 10;
  m.pilih = v;
  const betul = v === q.betul;
  m.jawapan[m.idx] = { betul, saat };
  if (betul) { m.betul++; bunyi('betul'); } else bunyi('salah');
  m.reaksi = betul ? 'lompat' : 'goyang';
  m.rekod = m.rekod || [];
  m.rekod.push({ masa: new Date().toISOString(), soalan: q.teks, sifir: q.n, fakta: q.fakta, jenis: q.jenis, jawapanBetul: q.betul, jawapanAnak: v, betul, saat });
  // kemajuan tempatan
  if (q.fakta) {
    const a = anakAktif(); const k = kemajuan(a);
    const f = k.fakta[q.fakta] || (k.fakta[q.fakta] = { b: 0, s: 0, t: 0 });
    if (betul) { f.b++; f.t++; } else { f.s++; f.t = 0; }
    if (betul) k.xp = (k.xp || 0) + 10;
    simpanKemajuan(a, k);
  }
  if (!betul && (m.langkah === 'latih' || m.langkah === 'degil') && !m.cubaSemula.includes(q.teks) && q.jenis !== 'corak') {
    m.cubaSemula.push(q.teks);
    m.soalan.push(Object.assign({}, q, { pilihan: rawak(q.pilihan) }));
  }
  render();
  if (betul || m.langkah === 'ujian') setTimeout(() => { if (st.misi === m && m.pilih === v) soalanSeterusnya(); }, betul ? 1000 : 1600);
}
function soalanSeterusnya() {
  const m = st.misi; m.pilih = undefined; m.reaksi = ''; m.idx++;
  if (m.idx >= m.soalan.length) return tamatMisi();
  m.masaSoalan = Date.now(); render();
}

/* ===== 6. Tamat misi & simpan ===== */
function tamatMisi() {
  const m = st.misi; const a = anakAktif(); const k = kemajuan(a);
  const n = m.n; const jumlah = m.rekod ? m.rekod.length : 0;
  const tamat = new Date();
  const minit = (tamat - new Date(m.mula)) / 60000;
  k.minit = k.minit || {}; k.minit[hariIni()] = (k.minit[hariIni()] || 0) + minit;
  let lulus = true, bintang = 0, pangkatBaru = null, sifirSemasaBaru = null;
  const sifirObj = PELATIH.includes(n) ? (k.sifir[n] || (k.sifir[n] = { langkah: 'faham', bintang: 0 })) : { langkah: 'lulus' };
  if (m.langkah === 'ujian') {
    const perlu = Math.ceil(Number(tetapan('PeratusLulus', 0.8)) * m.soalan.length);
    lulus = m.betul >= perlu;
    bintang = !lulus ? 0 : m.betul === m.soalan.length ? 3 : m.betul >= perlu + 1 ? 2 : 1;
    if (lulus) {
      const lama = sifirObj.langkah === 'lulus';
      sifirObj.langkah = 'lulus'; sifirObj.bintang = Math.max(sifirObj.bintang || 0, bintang);
      k.xp = (k.xp || 0) + 50;
      if (!lama) {
        const seterus = sifirSemasa(k);
        sifirSemasaBaru = seterus ? String(seterus) : '3';
        if (!seterus) pangkatBaru = 'Ejen Lapangan';
      }
    }
  } else if (m.langkah !== 'degil' && !m.pemulihan && sifirObj.langkah !== 'lulus') {
    const i = LANGKAH.indexOf(m.langkah);
    if (LANGKAH.indexOf(sifirObj.langkah) <= i) sifirObj.langkah = LANGKAH[i + 1];
  }
  simpanKemajuan(a, k);
  // kemaskini maklumat anak dalam peranti
  if (pangkatBaru || sifirSemasaBaru) {
    const p = peranti();
    const x = p.anak.find(z => z.id === a.id);
    if (x) { if (pangkatBaru) x.pangkat = pangkatBaru; if (sifirSemasaBaru) x.sifirSemasa = sifirSemasaBaru; simpan('peranti', p); }
  }
  // beratur untuk dihantar ke Google Sheet
  const rekod = (m.rekod || []).filter(r => r.jenis !== 'corak');
  const q = ambil('queue', []);
  q.push({
    sesi: { id: 'S-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), anakId: a.id, mula: m.mula, tamat: tamat.toISOString(),
      fasa: m.langkah === 'degil' ? 'Ulang kaji' : 'Pelatih', sifir: m.langkah === 'degil' ? 'campur' : n, langkah: m.langkah,
      jumlah, betul: m.betul, bintang, pangkatBaru, sifirSemasaBaru },
    jawapan: rekod
  });
  simpan('queue', q);
  hantarQueue();
  // rantai pemulihan: Hafal → Latih → Ujian
  let seterusnya = null;
  if (m.pemulihan && st.rantai) {
    st.rantai.i++;
    seterusnya = st.rantai.langkah[st.rantai.i] || null;
    if (!seterusnya) {
      k.pemulihan = k.pemulihan || {}; const h = hariIni();
      k.pemulihan = { [h]: (k.pemulihan[h] || []).concat(n) }; simpanKemajuan(a, k); st.rantai = null;
    }
  }
  Muzik.henti(0.3);
  bunyi(m.langkah === 'ujian' && lulus ? 'fanfare' : 'menang');
  setTimeout(() => { if (st.skrin === 'keputusan') Muzik.main('tema'); }, 2600);
  tunjuk('keputusan', { langkah: m.langkah, n, jumlah, betul: m.betul, lulus, bintang, minit, pangkatBaru, minitHari: k.minit[hariIni()], pemulihan: m.pemulihan, seterusnya });
}

let menghantar = false;
async function hantarQueue() {
  if (menghantar || !navigator.onLine) return;
  const p = peranti(); if (!p) return;
  menghantar = true;
  try {
    let q = ambil('queue', []);
    while (q.length) {
      await api('simpanSesi', Object.assign({ token: p.tokenPeranti }, q[0]));
      q = ambil('queue', []); q.shift(); simpan('queue', q);
    }
  } catch (e) {
    if (e.pelayan && /log masuk/i.test(e.message)) toast('Minta ibu bapa log masuk semula untuk hantar data.');
  } finally {
    menghantar = false;
    if (st.skrin === 'markas') render();
  }
}

SKRIN.keputusan = d => {
  const maks = Number(tetapan('SesiMinitMaks', 10));
  let tajuk, pesan;
  if (d.langkah === 'ujian') {
    tajuk = d.lulus ? 'MISI BERJAYA!' : 'HAMPIR BERJAYA!';
    pesan = d.lulus ? (d.pangkatBaru ? 'Tahniah! Kamu kini Ejen Lapangan!' : `Hebat! Sifir ${d.n} lulus!`) : 'Tak apa. Latih lagi, kemudian cuba semula.';
  } else if (d.langkah === 'faham') { tajuk = 'LANGKAH SELESAI'; pesan = 'Bagus! Sekarang jom hafal sifir.'; }
  else if (d.langkah === 'irama') { tajuk = 'LANGKAH SELESAI'; pesan = 'Pandai! Jom latih sekarang. Kalau lupa, tekan Lihat Sifir.'; }
  if (d.pemulihan && d.langkah === 'ujian') { tajuk = d.lulus ? 'KOD DEGIL DITUMPASKAN!' : 'OPERASI SELESAI'; pesan = d.lulus ? 'Hebat! Sifir ini makin kuat.' : 'Bagus mencuba! Esok kita cuba lagi.'; }
  else if (d.langkah === 'latih') { tajuk = 'LANGKAH SELESAI'; pesan = 'Kamu dah sedia untuk ujian!'; }
  else { tajuk = 'KOD DEGIL DISERANG'; pesan = 'Bagus! Soalan degil makin lemah.'; }
  if (d.minitHari >= maks) pesan += ' Hari ini dah cukup masa. Rehat dulu ya!';
  return `<div class="skrin grid-bg" style="background:radial-gradient(circle at 50% 15%,#0E3A3A 0%,var(--bg) 55%)">
    <div style="text-align:center;margin-top:20px">
      <div class="label">${d.langkah === 'degil' ? 'ULANG KAJI' : 'SIFIR ' + d.n + ' · ' + (NAMA_LANGKAH[d.langkah] || '').toUpperCase()}</div>
      <h1 class="orb" style="font-weight:900;font-size:28px;margin-top:6px;text-shadow:0 0 14px rgba(59,255,158,.7)">${tajuk}</h1>
    </div>
    ${d.langkah === 'ujian' ? `<div class="bintang-besar">${[1, 2, 3].map(i => BINTANG(i <= d.bintang)).join('')}</div>` : ''}
    ${d.jumlah ? `<div class="statistik"><div><b>${d.betul}/${d.jumlah}</b><small>Betul</small></div><div><b>${Math.max(1, Math.round(d.minit))}</b><small>Minit</small></div><div><b style="color:var(--emas)">+${d.betul * 10 + (d.lulus && d.langkah === 'ujian' ? 50 : 0)}</b><small>XP</small></div></div>` : ''}
    ${mimi(pesan)}
    <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">
      ${d.seterusnya ? `<button class="btn" data-act="rantaiSeterusnya">${d.seterusnya === 'latih' ? 'MULA LATIHAN' : 'MULA UJIAN'} ${IKON.kanan}</button>`
        : d.langkah === 'ujian' && !d.lulus && !d.pemulihan ? `<button class="btn" data-act="ulangLatih" data-n="${d.n}">LATIH LAGI</button><button class="btn garis" data-act="ulangUjian" data-n="${d.n}">CUBA UJIAN SEMULA</button>` : `<button class="btn" data-act="misiHariIni">MISI SETERUSNYA ${IKON.kanan}</button>`}
      <button class="btn garis" data-act="keMarkas">KE MARKAS</button>
    </div>
  </div>`;
};

/* ===== 7. Top 5 ===== */
SKRIN.top = d => {
  const a = anakAktif(); const kat = d.kat || 'rajin';
  const lb = d.lb;
  const label = { rajin: ['Paling Rajin', x => x.soalan + ' soalan'], tepat: ['Paling Tepat', x => x.betul + ' betul'], pantas: ['Paling Pantas', x => x.purataMasa + ' saat'] };
  let isi;
  if (d.ralat) isi = mimi(d.ralat);
  else if (!lb) isi = `<div class="teks-redup" style="text-align:center;padding:30px 0">Memuat turun data rahsia…</div>`;
  else {
    const senarai = lb[kat] || [];
    isi = senarai.length ? `<div style="display:flex;flex-direction:column;gap:6px">${senarai.map((x, i) =>
      `<div class="baris-lb${a && x.anakId === a.id ? ' saya' : ''}"><span class="no" style="color:${['#F5C451', '#C9D6EA', '#E0A374', '#8FA3C8', '#8FA3C8'][i]}">${i + 1}</span>${avatarHTML(x.avatar, 'kecil')}<span class="nm">Ejen ${esc(x.namaEjen)}</span><span class="sk">${label[kat][1](x)}</span></div>`).join('')}</div>`
      : mimi(kat === 'pantas' ? `Belum ada ejen layak. Perlu ${lb.minSoalanPantas} soalan minggu ini.` : 'Belum ada misi minggu ini. Jadilah yang pertama!');
  }
  return `<div class="skrin grid-bg">
    <div class="baris"><button class="btn-ikon" data-act="keMarkas" aria-label="Kembali">${IKON.kiri}</button><div><div class="label">TOP 5 EJEN</div><div class="teks-redup" style="font-size:12px">${lb ? 'Minggu ' + esc(lb.minggu) + ' · bermula semula setiap Isnin' : 'Minggu ini'}</div></div></div>
    <div class="tab">${Object.keys(label).map(x => `<button class="${x === kat ? 'aktif' : ''}" data-act="tabTop" data-kat="${x}">${label[x][0]}</button>`).join('')}</div>
    ${isi}
  </div>`;
};
async function bukaTop() {
  tunjuk('top', {});
  if (!navigator.onLine) return tunjuk('top', { ralat: 'Top 5 perlukan internet. Sambung internet dulu ya.' });
  try {
    await hantarQueue();
    const r = await api('leaderboard', { token: peranti().tokenPeranti });
    if (st.skrin === 'top') tunjuk('top', { lb: r.leaderboard, kat: st.data.kat });
  } catch (e) { if (st.skrin === 'top') tunjuk('top', { ralat: 'Tak dapat sambung ke markas. Cuba lagi nanti.' }); }
}

/* ===== 8. Ibu bapa ===== */
SKRIN.ibuBapa = d => {
  const p = peranti();
  if (d.fasa === 'otp') {
    return `<div class="skrin grid-bg">
      <div class="baris"><button class="btn-ikon" data-act="keIbuBapa" aria-label="Kembali">${IKON.kiri}</button><div class="label">AKSES IBU BAPA</div></div>
      <div class="tajuk">Masukkan kod</div>
      <div class="teks-redup">Kod 6 digit dihantar ke <b>${esc(d.emel)}</b> daripada S.I.F.I.R. Semak juga folder Spam.</div>
      <label class="medan">Kod OTP<input class="input otp" id="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6"></label>
      ${d.mesej ? `<div class="mesej">${esc(d.mesej)}</div>` : ''}
      <button class="btn" data-act="sahkanOTP" ${d.sibuk ? 'disabled' : ''}>${d.sibuk ? 'MENYEMAK…' : 'SAHKAN'}</button>
      <button class="btn-teks" data-act="hantarOTP" data-semula="1">Hantar semula kod</button>
    </div>`;
  }
  return `<div class="skrin grid-bg">
    <div class="baris"><button class="btn-ikon" data-act="keSplash" aria-label="Kembali">${IKON.kiri}</button><div class="label">AKSES IBU BAPA</div></div>
    <div class="tajuk">Log masuk ibu bapa</div>
    <div class="teks-redup">Masukkan emel anda. Kami hantar kod OTP untuk sahkan. Emel baharu akan didaftarkan secara automatik.</div>
    <label class="medan">Emel<input class="input" id="emel" type="email" inputmode="email" autocomplete="email" value="${esc(d.emel || (p && p.ibuBapa ? p.ibuBapa.emel : ''))}"></label>
    ${d.mesej ? `<div class="mesej">${esc(d.mesej)}</div>` : ''}
    <button class="btn" data-act="hantarOTP" ${d.sibuk ? 'disabled' : ''}>${d.sibuk ? 'MENGHANTAR…' : 'HANTAR KOD'}</button>
    ${!navigator.onLine ? '<div class="mesej">Log masuk ibu bapa perlukan internet.</div>' : ''}
  </div>`;
};
SKRIN.panel = d => {
  const p = peranti();
  return `<div class="skrin grid-bg">
    <div class="baris"><button class="btn-ikon" data-act="keSplash" aria-label="Kembali">${IKON.kiri}</button><div class="ruang"><div class="label">PANEL IBU BAPA</div><div class="teks-redup" style="font-size:12px">${esc(p.ibuBapa.emel)}</div></div></div>
    ${d.mesej ? `<div class="mesej ${d.ok ? 'ok' : ''}">${esc(d.mesej)}</div>` : ''}
    <div class="label redup">EJEN ANDA</div>
    ${p.anak.length ? p.anak.map(a => `<div class="kad" style="display:flex;flex-direction:column;gap:12px"><div class="baris">${avatarHTML(a.avatar, 'sederhana')}<div class="ruang"><b>Ejen ${esc(a.namaEjen)}</b><div class="teks-redup" style="font-size:12px">${esc(a.pangkat)} · Sifir ${esc(a.sifirSemasa)}${a.dikunci ? ' · <span style="color:var(--oren)">Dikunci</span>' : ''}</div></div></div>
      <div class="baris" style="gap:10px"><button class="btn" style="min-height:46px;font-size:12px" data-act="lihatLaporan" data-id="${esc(a.id)}">LIHAT LAPORAN</button>
      ${a.dikunci ? `<button class="btn emas" style="min-height:46px;font-size:12px" data-act="bukaKunci" data-id="${esc(a.id)}">BUKA KUNCI</button>` : ''}</div></div>`).join('') : '<div class="teks-redup">Belum ada anak didaftarkan.</div>'}
    <button class="btn" data-act="keTambahAnak">+ TAMBAH EJEN</button>
    <button class="btn garis" data-act="keSuara">SUARA CIKGU MIMI</button>
    <button class="btn garis" data-act="mulaDariPanel">MULAKAN MISI ANAK</button>
    <button class="btn-teks" data-act="logKeluar">Log keluar peranti ini</button>
  </div>`;
};
const AYAT_UJI = 'Hai Ejen! Saya Cikgu Mimi. Jom belajar sifir sama-sama. Dua darab tiga sama dengan enam.';
SKRIN.suara = () => {
  const v = senaraiSuara(); const t = ambil('suara', {});
  const laju = t.laju || 0.85, nada = t.nada || 1.15;
  return `<div class="skrin grid-bg">
    <div class="baris"><button class="btn-ikon" data-act="kePanel" aria-label="Kembali">${IKON.kiri}</button><div class="label">SUARA CIKGU MIMI</div></div>
    <div class="teks-redup">Pilih suara yang paling lembut. Tekan untuk dengar. Suara datang daripada telefon ini, jadi setiap telefon berbeza.</div>
    ${v.length ? v.map(x => `<button class="kad baris" style="text-align:left;color:#fff;cursor:pointer;${suaraBM && x.voiceURI === suaraBM.voiceURI ? 'border-color:var(--emas);background:rgba(245,196,81,.1)' : ''}" data-act="pilihSuara" data-uri="${esc(x.voiceURI)}">
        <span style="color:var(--cyan)">${IKON.bunyi.replace('<svg', '<svg width="22" height="22"')}</span><span class="ruang"><b>${esc(x.name)}</b><br><small style="color:var(--redup2)">${esc(x.lang)}${/^id/i.test(x.lang) ? ' · Bahasa Indonesia' : ''}</small></span>${suaraBM && x.voiceURI === suaraBM.voiceURI ? '<small style="color:var(--emas);font-weight:700">DIPILIH</small>' : ''}</button>`).join('')
      : '<div class="mesej">Telefon ini belum ada suara Bahasa Melayu. Ikut langkah di bawah, kemudian buka semula halaman ini.</div>'}
    <label class="medan">Kelajuan: <b id="nilaiLaju">${laju.toFixed(2)}</b><input type="range" id="laju" min="0.6" max="1.1" step="0.05" value="${laju}"></label>
    <label class="medan">Nada (lebih tinggi = lebih ceria): <b id="nilaiNada">${nada.toFixed(2)}</b><input type="range" id="nada" min="0.8" max="1.6" step="0.05" value="${nada}"></label>
    <button class="btn" data-act="ujiSuara">${IKON.main} DENGAR CONTOH</button>
    <div class="kad teks-redup" style="font-size:13px"><b style="color:#fff">Nak suara lebih lembut? (Android)</b><br>
      1. Tetapan telefon › cari <b>Text-to-speech</b> (Teks ke pertuturan).<br>
      2. Enjin pilihan: <b>Speech Services by Google</b>. Tekan ikon ⚙ di sebelahnya.<br>
      3. <b>Install voice data</b> › <b>Malay (Malaysia)</b> › muat turun, kemudian cuba setiap suara (Voice I, II, III…) dan pilih suara perempuan yang paling lembut.<br>
      4. Kembali ke sini dan pilih suara itu.</div>
  </div>`;
};
SKRIN.tambahAnak = d => {
  const pil = d.gambar || [];
  return `<div class="skrin grid-bg">
    <div class="baris"><button class="btn-ikon" data-act="kePanel" aria-label="Kembali">${IKON.kiri}</button><div class="label">TAMBAH EJEN</div></div>
    <label class="medan">Nama panggilan (bukan nama penuh)<input class="input" id="namaEjen" maxlength="20" value="${esc(d.nama || '')}" placeholder="Contoh: Faiqa"></label>
    <div class="medan" style="display:flex;flex-direction:column;gap:8px;font-size:13px;font-weight:600;color:var(--redup)">Pilih avatar
      <div class="pilih-avatar">${AVATAR.map(x => `<button class="${(d.avatar || 'faiqa') === x.id ? 'aktif' : ''}" data-act="pilihAvatar" data-id="${x.id}" aria-label="Avatar ${x.id}">${avatarHTML(x.id, 'sederhana')}</button>`).join('')}</div></div>
    <div style="font-size:13px;font-weight:600;color:var(--redup)">Kata laluan: pilih 2 gajet ikut turutan. Beritahu anak gajet ini.</div>
    ${slotGajet(pil)}
    ${gridGajet(pil, 'pilihGajetBaru')}
    ${d.mesej ? `<div class="mesej">${esc(d.mesej)}</div>` : ''}
    <button class="btn" data-act="simpanAnak" ${d.sibuk ? 'disabled' : ''}>${d.sibuk ? 'MENYIMPAN…' : 'SIMPAN EJEN'}</button>
  </div>`;
};

/* ===== 9. Laporan ibu bapa ===== */
const STATUS_FAKTA = {
  'Mahir': { kelas: 'mahir', ikon: '<svg viewBox="0 0 24 24" width="70%" height="70%" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>', nama: 'Mahir' },
  'Sedang belajar': { kelas: 'belajar', ikon: '•', nama: 'Sedang belajar' },
  'Kerap salah': { kelas: 'salah', ikon: '!', nama: 'Kerap salah' }
};
const formatFakta = f => String(f).replace('x', ' × ');
function teksLaporan(r) {
  const a = r.anak, w = r.mingguIni;
  const mahir = r.peta.filter(k => k.status === 'Mahir').length;
  const lb = r.leaderboard; const kedudukan = kat => { const i = (lb[kat] || []).findIndex(x => x.anakId === a.id); return i > -1 ? `#${i + 1}` : '-'; };
  return [
    `*Laporan S.I.F.I.R · Ejen ${a.namaEjen}*`,
    `Minggu ${w.minggu}`,
    `Pangkat: ${a.pangkat} · Sifir semasa: ${a.sifirSemasa}`,
    '',
    `Soalan dijawab: ${w.soalan}`,
    `Ketepatan: ${w.ketepatan}%`,
    `Sesi: ${w.sesi} · Masa: ${w.minit} minit`,
    `Fakta sifir dikuasai: ${mahir}`,
    '',
    r.kerapSalah.length ? `Perlu latihan: ${r.kerapSalah.map(k => `${formatFakta(k.fakta)} (salah ${k.salah})`).join(', ')}` : 'Tiada fakta yang kerap salah. Syabas!',
    r.sifir.length ? `Purata masa: ${r.sifir.map(s => `Sifir ${s.sifir} ${s.purataMasa}s`).join(', ')}` : '',
    '',
    `Top 5 minggu ini: Rajin ${kedudukan('rajin')} · Tepat ${kedudukan('tepat')} · Pantas ${kedudukan('pantas')}`,
    '',
    'Learn Your Mission. Master Your Sifir!'
  ].filter((x, i, arr) => !(x === '' && arr[i - 1] === '')).join('\n');
}
SKRIN.laporan = d => {
  const p = peranti(); const asas = p.anak.find(x => x.id === d.anakId) || {};
  const atas = `<div class="baris"><button class="btn-ikon" data-act="kePanel" aria-label="Kembali">${IKON.kiri}</button>
    ${avatarHTML(asas.avatar, 'sederhana')}<div class="ruang"><div class="label">LAPORAN PENCAPAIAN</div><div class="tajuk" style="font-size:18px">Ejen ${esc(asas.namaEjen || '')}</div></div></div>`;
  if (d.ralat) return `<div class="skrin grid-bg">${atas}<div class="mesej">${esc(d.ralat)}</div><button class="btn" data-act="lihatLaporan" data-id="${esc(d.anakId)}">CUBA LAGI</button></div>`;
  if (!d.r) return `<div class="skrin grid-bg">${atas}<div class="teks-redup" style="text-align:center;padding:40px 0">Menyusun laporan rahsia…</div></div>`;
  const r = d.r, w = r.mingguIni, a = r.anak;
  const peta = {}; r.peta.forEach(k => { peta[k.fakta] = k; });
  const mahir = r.peta.filter(k => k.status === 'Mahir').length;
  const baris = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const kat = d.kat || 'rajin';
  const lbLabel = { rajin: ['Paling Rajin', x => x.soalan + ' soalan'], tepat: ['Paling Tepat', x => x.betul + ' betul'], pantas: ['Paling Pantas', x => x.purataMasa + ' s'] };
  const lb = (r.leaderboard[kat] || []);
  const maksMasa = Math.max(3, ...r.sifir.map(s => s.purataMasa));
  return `<div class="skrin grid-bg">${atas}
    <div class="teks-redup" style="font-size:13px">${esc(a.pangkat)} · Sifir semasa: ${esc(a.sifirSemasa)} · Minggu ${esc(w.minggu)}${a.dikunci ? ' · <b style="color:var(--oren)">Akaun dikunci</b>' : ''}</div>
    ${d.mesej ? `<div class="mesej ${d.ok ? 'ok' : ''}">${esc(d.mesej)}</div>` : ''}

    <div class="label redup">MINGGU INI</div>
    <div class="grid-stat">
      <div><b>${w.soalan}</b><small>Soalan dijawab</small></div>
      <div><b>${w.ketepatan}%</b><small>Ketepatan</small></div>
      <div><b>${w.sesi}</b><small>Sesi</small></div>
      <div><b>${w.minit}</b><small>Minit</small></div>
    </div>

    <div class="baris"><div class="label redup">PETA SIFIR</div><div class="ruang"></div><div style="font-size:12px;color:var(--cyan)">${mahir} fakta dikuasai</div></div>
    <div class="kad" style="padding:10px">
      <div class="peta-sifir" role="table" aria-label="Peta sifir">
        <div class="ps-sel ps-tajuk" role="columnheader">×</div>${baris.map(k => `<div class="ps-sel ps-tajuk" role="columnheader">${k}</div>`).join('')}
        ${baris.map(n => `<div class="ps-sel ps-tajuk" role="rowheader">${n}</div>${baris.map(k => {
          const f = peta[`${k}x${n}`]; const s = f && STATUS_FAKTA[f.status];
          return `<div class="ps-sel ${s ? s.kelas : 'kosong'}" role="cell" title="${k} × ${n}${f ? ': ' + f.status + ', betul ' + f.betul + ', salah ' + f.salah + ', purata ' + f.purataMasa + ' s' : ': belum cuba'}">${s ? s.ikon : ''}</div>`;
        }).join('')}`).join('')}
      </div>
      <div class="ps-petunjuk"><span><i class="ps-sel mahir">${STATUS_FAKTA.Mahir.ikon}</i>Mahir</span><span><i class="ps-sel belajar">•</i>Sedang belajar</span><span><i class="ps-sel salah">!</i>Kerap salah</span><span><i class="ps-sel kosong"></i>Belum cuba</span></div>
      <div class="teks-redup" style="font-size:12px;margin-top:6px">Baris = sifir, lajur = didarab dengan. Mahir bermaksud betul 3 kali berturut-turut.</div>
    </div>

    <div class="label redup">PERLU LATIHAN (KERAP SALAH)</div>
    ${r.kerapSalah.length ? `<div style="display:flex;flex-direction:column;gap:6px">${r.kerapSalah.map((k, i) => `<div class="baris-lb"><span class="no" style="color:var(--oren)">${i + 1}</span><span class="nm orb">${formatFakta(k.fakta)} = ${k.fakta.split('x').reduce((x, y) => x * y, 1)}</span><span style="font-size:13px;color:var(--redup)">salah ${k.salah} · ${k.purataMasa} s</span></div>`).join('')}</div>`
      : '<div class="kad teks-redup">Tiada fakta yang kerap salah setakat ini.</div>'}

    <div class="label redup">PURATA MASA MENJAWAB</div>
    ${r.sifir.length ? `<div class="kad" style="display:flex;flex-direction:column;gap:10px">${r.sifir.sort((x, y) => Number(x.sifir) - Number(y.sifir)).map(s => `
      <div><div class="baris" style="font-size:13px"><b>Sifir ${esc(s.sifir)}</b><span class="ruang"></span><span style="color:var(--redup)">${s.mahir}/${s.fakta} mahir · <b style="color:#fff">${s.purataMasa} s</b></span></div>
      <div class="bar-masa"><div style="width:${Math.max(4, s.purataMasa / maksMasa * 100)}%;background:${s.purataMasa <= 3 ? 'var(--hijau)' : s.purataMasa <= 6 ? 'var(--cyan)' : 'var(--oren)'}"></div></div></div>`).join('')}
      <div class="teks-redup" style="font-size:12px">Hijau: 3 saat atau kurang (sasaran Elit). Biru: hingga 6 saat. Oren: lebih 6 saat.</div></div>`
      : '<div class="kad teks-redup">Belum ada soalan dijawab.</div>'}

    <div class="label redup">TOP 5 MINGGU INI</div>
    <div class="tab">${Object.keys(lbLabel).map(x => `<button class="${x === kat ? 'aktif' : ''}" data-act="tabLapor" data-kat="${x}">${lbLabel[x][0]}</button>`).join('')}</div>
    ${lb.length ? `<div style="display:flex;flex-direction:column;gap:6px">${lb.map((x, i) => `<div class="baris-lb${x.anakId === a.id ? ' saya' : ''}"><span class="no" style="color:${['#F5C451', '#C9D6EA', '#E0A374', '#8FA3C8', '#8FA3C8'][i]}">${i + 1}</span>${avatarHTML(x.avatar, 'kecil')}<span class="nm">Ejen ${esc(x.namaEjen)}</span><span class="sk">${lbLabel[kat][1](x)}</span></div>`).join('')}</div>`
      : `<div class="kad teks-redup">${kat === 'pantas' ? `Belum ada ejen layak (minimum ${r.leaderboard.minSoalanPantas} soalan seminggu).` : 'Belum ada data minggu ini.'}</div>`}

    <div class="label redup">TINDAKAN</div>
    <button class="btn hijau" data-act="kongsiWA">KONGSI KE WHATSAPP</button>
    <button class="btn garis" data-act="salinLaporan">SALIN LAPORAN</button>
    ${a.dikunci ? `<button class="btn emas" data-act="bukaKunciLapor">BUKA KUNCI AKAUN</button>` : ''}
    <div class="kad"><b>Tukar watak ejen</b><div class="pilih-avatar" style="margin-top:10px">${AVATAR.map(x => `<button class="${cariAvatar(a.avatar).id === x.id ? 'aktif' : ''}" data-act="tukarAvatar" data-id="${x.id}" aria-label="Watak ${x.id}">${avatarHTML(x.id, 'sederhana')}</button>`).join('')}</div></div>
    <button class="btn-teks" style="color:var(--oren);align-self:center" data-act="resetAnak">Set semula kemajuan anak ini</button>
  </div>`;
};
async function lihatLaporan(anakId, tambahan = {}) {
  const p = peranti();
  tunjuk('laporan', { anakId });
  if (!navigator.onLine) return tunjuk('laporan', { anakId, ralat: 'Laporan perlukan internet. Sambung internet dan cuba lagi.' });
  try {
    await hantarQueue();
    const r = await api('laporan', { token: p.tokenLaporan, anakId });
    const q = peranti(); const x = q.anak.find(z => z.id === anakId);
    if (x) { Object.assign(x, { pangkat: r.anak.pangkat, sifirSemasa: r.anak.sifirSemasa, dikunci: r.anak.dikunci, avatar: r.anak.avatar }); simpan('peranti', q); }
    if (st.skrin === 'laporan') tunjuk('laporan', Object.assign({ anakId, r }, tambahan));
  } catch (e) {
    if (semakOTPTamat(e)) return;
    tunjuk('laporan', { anakId, ralat: e.pelayan ? e.message : 'Tak dapat sambung ke markas. Cuba lagi.' });
  }
}
async function salinTeks(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) { /* */ }
    ta.remove(); return ok;
  }
}

/* ---------- tindakan ---------- */
function bacaInput(id) { const el = document.getElementById(id); return el ? el.value.trim() : ''; }
const TINDAKAN = {
  bunyi() {
    simpan('bunyi', !ambil('bunyi', true));
    if (!ambil('bunyi', true)) { if ('speechSynthesis' in window) speechSynthesis.cancel(); Muzik.henti(); }
    else mainLagu();
    render();
  },
  keSplash() { tunjuk('splash'); },
  mula() {
    Muzik.main('tema', 'Pelatih', 0, { impak: true });
    const a = anakAktif(); if (a && ambil('sesiAnak', null) === a.id) return tunjuk('markas', { brief: true });
    tunjuk('pilihEjen'); segarAnak();
  },
  keEjen() { tunjuk('pilihEjen'); },
  tukarEjen() { simpan('sesiAnak', null); tunjuk('pilihEjen'); },
  pilihAnak(d) {
    simpan('anakAktif', d.id); const a = anakAktif();
    if (a && a.dikunci) return tunjuk('kataLaluan', { mesej: 'Akaun dikunci. Minta ibu bapa buka kunci.', sebut: true });
    tunjuk('kataLaluan', {});
  },
  async pilihGajetMasuk(d, el) {
    const s = st.data; if (s.sibuk) return;
    const pil = (s.pilih || []).slice();
    if (pil.includes(d.id)) return;
    pil.push(d.id); bunyi(pil.length === 1 ? 'pilih1' : 'pilih2');
    const r0 = el.getBoundingClientRect(); letupan(r0.left + r0.width / 2, r0.top + r0.height / 2);
    if (pil.length < 2) return tunjuk('kataLaluan', { pilih: pil, terkini: d.id });
    tunjuk('kataLaluan', { pilih: pil, terkini: d.id, sibuk: true });
    await tunggu(450);
    tunjuk('kataLaluan', { pilih: pil, sibuk: true, imbas: 'imbas' }); bunyi('imbas');
    const mulaImbas = Date.now();
    const a = anakAktif(); const p = peranti();
    const hashTempatan = await sha(a.id + ':' + pil.join('-'));
    let betul = false, mesej = '';
    try {
      if (!navigator.onLine) throw new Error('offline');
      const r = await api('sahkanGambar', { token: p.tokenPeranti, anakId: a.id, gambar: pil });
      betul = r.betul;
      if (betul) simpan('kodTempatan.' + a.id, hashTempatan);
      else if (r.dikunci) { a.dikunci = true; simpan('peranti', p); mesej = 'Akaun dikunci. Minta ibu bapa buka kunci.'; }
      else mesej = `Kod salah. Cuba lagi. Baki ${r.baki} cubaan.`;
    } catch (e) {
      if (e.pelayan) mesej = e.message;
      else {
        const simpanan = ambil('kodTempatan.' + a.id, null);
        if (!simpanan) mesej = 'Kali pertama perlukan internet. Sambung internet dulu ya.';
        else { betul = simpanan === hashTempatan; if (!betul) mesej = 'Kod salah. Cuba lagi.'; }
      }
    }
    await tunggu(Math.max(0, 1300 - (Date.now() - mulaImbas)));
    if (betul) {
      tunjuk('kataLaluan', { pilih: pil, sibuk: true, imbas: 'akses' }); bunyi('akses');
      letupan(innerWidth / 2, innerHeight / 2, undefined, 40, 180);
      await tunggu(1700);
      simpan('sesiAnak', a.id); tunjuk('markas', { brief: true }); hantarQueue();
    } else {
      tunjuk('kataLaluan', { pilih: pil, sibuk: true, imbas: 'tolak' }); bunyi('tolak');
      await tunggu(1300);
      tunjuk('kataLaluan', { mesej, goyang: true });
    }
  },
  keMarkas() { tunjuk('markas'); },
  keTop() { bukaTop(); },
  tabTop(d) { tunjuk('top', Object.assign({}, st.data, { kat: d.kat })); },
  mulaPemulihan(d) { mulaPemulihan(Number(d.n)); },
  rantaiSeterusnya() { const r = st.rantai; if (!r) return TINDAKAN.misiHariIni(); mulaMisi(r.n, r.langkah[r.i], { pemulihan: true }); },
  misiHariIni() {
    const a = anakAktif(); const k = kemajuan(a);
    const pul = sifirPemulihan(k); if (pul) return mulaPemulihan(pul.n);
    const n = sifirSemasa(k);
    if (n) return mulaMisi(n, langkahSifir(k, n));
    mulaMisi(0, 'degil');
  },
  pilihSifir(d) {
    const n = Number(d.n); const k = kemajuan(anakAktif());
    const l = langkahSifir(k, n);
    mulaMisi(n, l === 'lulus' ? 'latih' : l);
  },
  ulangLatih(d) { mulaMisi(Number(d.n), 'latih'); },
  ulangUjian(d) { mulaMisi(Number(d.n), 'ujian'); },
  keluarMisi() { if (confirmKeluar()) { st.misi = null; tunjuk('markas'); } },
  ulangKad() { render(); },
  kadSeterusnya() {
    const m = st.misi;
    if (m.idx < m.kad.length - 1) { m.idx++; render(); }
    else tamatMisi();
  },
  hafalSelesai() { tamatMisi(); },
  bukaRujukan() { const m = st.misi; m.rujukan = true; m.mulaRujukan = Date.now(); render(); },
  tutupRujukan() { const m = st.misi; m.rujukan = false; m.masaSoalan += Date.now() - (m.mulaRujukan || Date.now()); render(); },
  jawab(d) { jawab(Number(d.v)); },
  soalanSeterusnya() { soalanSeterusnya(); },
  keIbuBapa() { tunjuk('ibuBapa', {}); },
  async hantarOTP(d) {
    const emel = d.semula ? st.data.emel : bacaInput('emel');
    if (!emel) return tunjuk('ibuBapa', { mesej: 'Sila isi emel.' });
    tunjuk(d.semula ? 'ibuBapa' : 'ibuBapa', { emel, sibuk: true, fasa: d.semula ? 'otp' : undefined });
    try { await api('mintaOTP', { emel }); tunjuk('ibuBapa', { fasa: 'otp', emel }); setTimeout(() => { const o = document.getElementById('otp'); if (o) o.focus(); }, 100); }
    catch (e) { tunjuk('ibuBapa', { emel, mesej: e.pelayan ? e.message : 'Tiada sambungan internet.', fasa: d.semula ? 'otp' : undefined }); }
  },
  async sahkanOTP() {
    const otp = bacaInput('otp'); const emel = st.data.emel;
    if (otp.length !== 6) return tunjuk('ibuBapa', { fasa: 'otp', emel, mesej: 'Kod mesti 6 digit.' });
    tunjuk('ibuBapa', { fasa: 'otp', emel, sibuk: true });
    try {
      const r = await api('sahkanOTP', { emel, otp });
      simpan('peranti', { tokenPeranti: r.tokenPeranti, tokenLaporan: r.tokenLaporan, ibuBapa: r.ibuBapa, anak: r.anak });
      tunjuk('panel', { mesej: 'Log masuk berjaya.', ok: true });
      hantarQueue();
    } catch (e) { tunjuk('ibuBapa', { fasa: 'otp', emel, mesej: e.pelayan ? e.message : 'Tiada sambungan internet.' }); }
  },
  kePanel() { tunjuk('panel', {}); },
  keTambahAnak() { tunjuk('tambahAnak', {}); },
  pilihAvatar(d) { tunjuk('tambahAnak', Object.assign({}, st.data, { avatar: d.id, nama: bacaInput('namaEjen') })); },
  pilihGajetBaru(d) {
    const pil = (st.data.gambar || []).slice();
    const i = pil.indexOf(d.id);
    if (i > -1) pil.splice(i, 1); else if (pil.length < 2) pil.push(d.id); else pil.splice(0, 2, d.id);
    tunjuk('tambahAnak', Object.assign({}, st.data, { gambar: pil, nama: bacaInput('namaEjen') }));
  },
  async simpanAnak() {
    const nama = bacaInput('namaEjen'); const d = Object.assign({}, st.data, { nama });
    if (!nama) return tunjuk('tambahAnak', Object.assign(d, { mesej: 'Sila isi nama panggilan.' }));
    if ((d.gambar || []).length !== 2) return tunjuk('tambahAnak', Object.assign(d, { mesej: 'Pilih 2 gajet untuk kata laluan.' }));
    tunjuk('tambahAnak', Object.assign({}, d, { sibuk: true }));
    const p = peranti(); const lama = p.anak.map(a => a.id);
    try {
      const r = await api('tambahAnak', { token: p.tokenLaporan, namaEjen: nama, avatar: d.avatar || 'faiqa', gambar: d.gambar });
      p.anak = r.anak; simpan('peranti', p);
      const baru = r.anak.find(a => !lama.includes(a.id));
      if (baru) simpan('kodTempatan.' + baru.id, await sha(baru.id + ':' + d.gambar.join('-')));
      tunjuk('panel', { mesej: `Ejen ${nama} ditambah. Kata laluan: ${d.gambar.map(g => GAJET.find(x => x.id === g).nama).join(' → ')}.`, ok: true });
    } catch (e) { semakOTPTamat(e) || tunjuk('tambahAnak', Object.assign(d, { mesej: e.pelayan ? e.message : 'Tiada sambungan internet.' })); }
  },
  async bukaKunci(d) {
    const p = peranti();
    try { const r = await api('bukaKunci', { token: p.tokenLaporan, anakId: d.id }); p.anak = r.anak; simpan('peranti', p); tunjuk('panel', { mesej: 'Kunci dibuka.', ok: true }); }
    catch (e) { semakOTPTamat(e) || tunjuk('panel', { mesej: e.pelayan ? e.message : 'Tiada sambungan internet.' }); }
  },
  mulaDariPanel() { tunjuk('pilihEjen'); },
  lihatLaporan(d) { lihatLaporan(d.id); },
  tabLapor(d) { tunjuk('laporan', Object.assign({}, st.data, { kat: d.kat, mesej: '' })); },
  async salinLaporan() {
    const ok = await salinTeks(teksLaporan(st.data.r));
    tunjuk('laporan', Object.assign({}, st.data, { mesej: ok ? 'Laporan disalin. Tampal di WhatsApp atau emel.' : 'Tak dapat salin. Cuba butang Kongsi ke WhatsApp.', ok }));
  },
  kongsiWA() { window.open('https://wa.me/?text=' + encodeURIComponent(teksLaporan(st.data.r)), '_blank'); },
  async bukaKunciLapor() {
    const id = st.data.anakId; const p = peranti();
    try { const r = await api('bukaKunci', { token: p.tokenLaporan, anakId: id }); p.anak = r.anak; simpan('peranti', p); lihatLaporan(id, { mesej: 'Kunci dibuka.', ok: true }); }
    catch (e) { semakOTPTamat(e) || tunjuk('laporan', Object.assign({}, st.data, { mesej: e.pelayan ? e.message : 'Tiada sambungan internet.' })); }
  },
  async tukarAvatar(d) {
    const id = st.data.anakId; const p = peranti();
    try { const r = await api('kemaskiniAnak', { token: p.tokenLaporan, anakId: id, avatar: d.id }); p.anak = r.anak; simpan('peranti', p); lihatLaporan(id, { mesej: 'Watak ejen ditukar.', ok: true }); }
    catch (e) { semakOTPTamat(e) || tunjuk('laporan', Object.assign({}, st.data, { mesej: e.pelayan ? e.message : 'Tiada sambungan internet.' })); }
  },
  async resetAnak() {
    const id = st.data.anakId; const p = peranti(); const a = p.anak.find(x => x.id === id);
    if (!window.confirm(`Set semula kemajuan Ejen ${a ? a.namaEjen : ''}? Bintang, peta sifir dan pangkat akan bermula semula dari Ejen Pelatih.`)) return;
    if (!window.confirm('Pasti? Tindakan ini tidak boleh dibatalkan. Rekod jawapan lama masih disimpan dalam Google Sheet.')) return;
    try {
      await api('resetKemajuan', { token: p.tokenLaporan, anakId: id });
      try { localStorage.removeItem('sifir.kemajuan.' + id); } catch (x) { /* */ }
      lihatLaporan(id, { mesej: 'Kemajuan telah diset semula. Telefon lain akan dikemas kini bila app dibuka dengan internet.', ok: true });
    } catch (e) { semakOTPTamat(e) || tunjuk('laporan', Object.assign({}, st.data, { mesej: e.pelayan ? e.message : 'Tiada sambungan internet.' })); }
  },
  keSuara() { cariSuara(); tunjuk('suara'); },
  pilihSuara(d) { const t = ambil('suara', {}); t.uri = d.uri; simpan('suara', t); cariSuara(); render(); cakap(AYAT_UJI); },
  ujiSuara() { cakap(AYAT_UJI); },
  logKeluar() {
    if (!window.confirm('Log keluar peranti ini? Misi yang belum dihantar akan kekal disimpan.')) return;
    const p = peranti(); simpan('peranti', null); simpan('sesiAnak', null);
    tunjuk('ibuBapa', { emel: p && p.ibuBapa ? p.ibuBapa.emel : '' });
  }
};
function semakOTPTamat(e) {
  if (e.pelayan && /OTP/i.test(e.message)) { tunjuk('ibuBapa', { emel: peranti().ibuBapa.emel, mesej: 'Sesi ibu bapa tamat. Sila minta kod OTP baharu.' }); return true; }
  return false;
}
function confirmKeluar() { return window.confirm('Keluar dari misi? Kemajuan misi ini tidak disimpan.'); }
async function segarAnak() {
  const p = peranti(); if (!p || !navigator.onLine) return;
  try {
    const r = await api('senaraiAnak', { token: p.tokenPeranti });
    const q = peranti(); q.anak = r.anak; simpan('peranti', q);
    // kemajuan diset semula oleh ibu bapa di telefon lain
    if (!ambil('queue', []).length) r.anak.forEach(x => {
      const k = ambil('kemajuan.' + x.id, null);
      if (k && String(x.sifirSemasa) === '1' && x.pangkat === 'Ejen Pelatih' && Object.values(k.sifir).some(z => z.langkah === 'lulus')) {
        try { localStorage.removeItem('sifir.kemajuan.' + x.id); } catch (e) { /* */ }
      }
    });
    if (st.skrin === 'pilihEjen') render();
  } catch (e) { /* abaikan */ }
}
async function muatTetapan() {
  if (!navigator.onLine) return;
  try { const r = await api('dataApp'); simpan('tetapan', r.tetapan); simpan('soalanCerita', r.soalanCerita); } catch (e) { /* guna simpanan */ }
}

/* ---------- mula ---------- */
document.addEventListener('pointerdown', () => Muzik.buka(), { passive: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) Muzik.henti(0.2); else mainLagu(); });
document.addEventListener('click', e => {
  Muzik.buka();
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const f = TINDAKAN[el.dataset.act];
  if (f) f(el.dataset, el);
});
document.addEventListener('input', e => {
  if (e.target.id !== 'laju' && e.target.id !== 'nada') return;
  const t = ambil('suara', {}); t[e.target.id] = Number(e.target.value); simpan('suara', t);
  const l = document.getElementById(e.target.id === 'laju' ? 'nilaiLaju' : 'nilaiNada'); if (l) l.textContent = Number(e.target.value).toFixed(2);
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  if (e.target.id === 'emel') TINDAKAN.hantarOTP({});
  if (e.target.id === 'otp') TINDAKAN.sahkanOTP();
});
window.addEventListener('online', () => { hantarQueue(); if (st.skrin === 'splash' || st.skrin === 'markas') render(); });
window.addEventListener('offline', () => { if (st.skrin === 'splash' || st.skrin === 'markas') render(); });
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) toast('Versi baharu sedia. Tutup dan buka semula app.'); });
    });
  }).catch(() => {});
}
render();
muatTetapan();
hantarQueue();
