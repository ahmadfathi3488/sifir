/* S.I.F.I.R – enjin muzik & kesan bunyi.
 * Semua lagu dicipta oleh kod ini (Web Audio). Tiada fail lagu, tiada isu hak cipta.
 * Setiap bahagian (tema, hafal, latih, ujian, pemulihan) dan setiap level ada lagu sendiri.
 */
'use strict';
const Muzik = (() => {
  let ctx = null, master = null, reverb = null, bus = null, pemasa = null, trek = null, namaTrek = null, langkah = 0, masa = 0;
  let bunyiOn = () => true;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  /* ---------- konteks & buka kunci ---------- */
  function konteks() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0.7;
      const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4;
      master.connect(comp).connect(ctx.destination);
      reverb = ctx.createConvolver(); reverb.buffer = impuls(2.6);
      const rv = ctx.createGain(); rv.gain.value = 0.32; reverb.connect(rv).connect(master);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function impuls(s) {
    const len = Math.floor(ctx.sampleRate * s), b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    return b;
  }
  let bufBising = null;
  function bising() {
    if (!bufBising) { const len = ctx.sampleRate; bufBising = ctx.createBuffer(1, len, ctx.sampleRate); const d = bufBising.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; }
    const s = ctx.createBufferSource(); s.buffer = bufBising; return s;
  }
  function ke(node, sasaran, basah) {
    node.connect(sasaran || master);
    if (basah) { const g = ctx.createGain(); g.gain.value = basah; node.connect(g).connect(reverb); }
  }
  function env(g, t, a, puncak, d) {
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(puncak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  /* ---------- instrumen ---------- */
  function pad(nota, t, dur, o) {
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(o.potong || 1200, t); f.Q.value = 2;
    if (o.sapuan) f.frequency.linearRampToValueAtTime((o.potong || 1200) * 2.2, t + dur * 0.6);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.vol || 0.03, t + Math.min(0.6, dur * 0.3)); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    f.connect(g); ke(g, bus, 0.5);
    nota.forEach(n => [-7, 7].forEach(dt => {
      const osc = ctx.createOscillator(); osc.type = o.jenis || 'sawtooth'; osc.frequency.value = hz(n); osc.detune.value = dt;
      osc.connect(f); osc.start(t); osc.stop(t + dur + 0.05);
    }));
  }
  function petik(n, t, o) {
    const osc = ctx.createOscillator(); osc.type = o.jenis || 'square'; osc.frequency.value = hz(n);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(o.terang || 3200, t); f.frequency.exponentialRampToValueAtTime(400, t + 0.2);
    const g = ctx.createGain(); env(g, t, 0.005, o.vol || 0.03, o.dur || 0.22);
    osc.connect(f).connect(g); ke(g, bus, 0.25); osc.start(t); osc.stop(t + 0.4);
  }
  function bes(n, t, dur, vol) {
    const osc = ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = hz(n);
    const sub = ctx.createOscillator(); sub.type = 'sine'; sub.frequency.value = hz(n - 12);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(600, t); f.frequency.exponentialRampToValueAtTime(180, t + dur);
    const g = ctx.createGain(); env(g, t, 0.01, vol, dur);
    osc.connect(f); sub.connect(f); f.connect(g); ke(g, bus);
    osc.start(t); sub.start(t); osc.stop(t + dur + 0.1); sub.stop(t + dur + 0.1);
  }
  function lead(n, t, dur, vol) {
    const osc = ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = hz(n);
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5.5; lg.gain.value = 6; lfo.connect(lg).connect(osc.detune);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2400;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.04); g.gain.setValueAtTime(vol, t + dur * 0.7); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    osc.connect(f).connect(g); ke(g, bus, 0.45); osc.start(t); lfo.start(t); osc.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
  }
  function kick(t, vol = 0.5) {
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.frequency.setValueAtTime(150, t); osc.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    env(g, t, 0.003, vol, 0.3); osc.connect(g); ke(g, bus); osc.start(t); osc.stop(t + 0.35);
  }
  function snare(t, vol = 0.18) {
    const s = bising(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.7; env(g, t, 0.002, vol, 0.18);
    s.connect(f).connect(g); ke(g, bus, 0.35); s.start(t, Math.random() * 0.5); s.stop(t + 0.25);
    const osc = ctx.createOscillator(), g2 = ctx.createGain(); osc.frequency.setValueAtTime(220, t); osc.frequency.exponentialRampToValueAtTime(140, t + 0.08);
    env(g2, t, 0.002, vol * 0.6, 0.1); osc.connect(g2); ke(g2, bus); osc.start(t); osc.stop(t + 0.15);
  }
  function hat(t, vol = 0.05, buka = false) {
    const s = bising(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'highpass'; f.frequency.value = 7500; env(g, t, 0.001, vol, buka ? 0.25 : 0.05);
    s.connect(f).connect(g); ke(g, bus); s.start(t, Math.random() * 0.5); s.stop(t + 0.3);
  }
  function tom(t, n, vol = 0.25) {
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.frequency.setValueAtTime(hz(n), t); osc.frequency.exponentialRampToValueAtTime(hz(n) * 0.6, t + 0.3);
    env(g, t, 0.003, vol, 0.4); osc.connect(g); ke(g, bus, 0.4); osc.start(t); osc.stop(t + 0.5);
  }

  /* ---------- kesan sinematik ---------- */
  function impak(t, akar = 38) {
    if (!konteks()) return; t = t || ctx.currentTime + 0.02;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.frequency.setValueAtTime(90, t); osc.frequency.exponentialRampToValueAtTime(28, t + 2.2);
    env(g, t, 0.005, 0.8, 2.6); osc.connect(g); ke(g, master, 0.6); osc.start(t); osc.stop(t + 2.8);
    const s = bising(), f = ctx.createBiquadFilter(), g2 = ctx.createGain();
    f.type = 'lowpass'; f.frequency.setValueAtTime(5000, t); f.frequency.exponentialRampToValueAtTime(120, t + 1.5);
    env(g2, t, 0.003, 0.35, 1.6); s.connect(f).connect(g2); ke(g2, master, 0.8); s.start(t); s.stop(t + 1.8);
    // "braam" – kord rendah yang mengembang
    const f3 = ctx.createBiquadFilter(); f3.type = 'lowpass'; f3.frequency.setValueAtTime(200, t); f3.frequency.exponentialRampToValueAtTime(1600, t + 0.8); f3.frequency.exponentialRampToValueAtTime(300, t + 3.5);
    const g3 = ctx.createGain(); g3.gain.setValueAtTime(0.0001, t); g3.gain.linearRampToValueAtTime(0.12, t + 0.15); g3.gain.linearRampToValueAtTime(0.0001, t + 3.8);
    f3.connect(g3); ke(g3, master, 0.7);
    [akar, akar + 7, akar + 12, akar + 15].forEach(n => [-12, 0, 12].forEach(dt => {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(n); o.detune.value = dt; o.connect(f3); o.start(t); o.stop(t + 4);
    }));
  }
  function penaik(t, dur = 1.6) {
    const s = bising(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(8000, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + dur); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.05);
    s.connect(f).connect(g); ke(g, master, 0.5); s.start(t); s.stop(t + dur + 0.1);
  }

  /* ---------- bank lagu ---------- */
  const KORD = {
    hero: [[0, 3, 7], [8, 12, 15], [3, 7, 10], [10, 14, 17]],       // i VI III VII
    gelap: [[0, 3, 7], [5, 8, 12], [8, 12, 15], [7, 11, 14]],       // i iv VI V
    ceria: [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]],       // I V vi IV
    terbang: [[9, 12, 16], [5, 9, 12], [0, 4, 7], [7, 11, 14]],     // vi IV I V
    misteri: [[0, 3, 7], [10, 14, 17], [8, 12, 15], [10, 14, 17]],  // i VII VI VII
    angkasa: [[0, 4, 7, 11], [5, 9, 12, 16], [2, 5, 9, 12], [7, 11, 14, 17]] // Imaj7 IVmaj7 ii V
  };
  const ARP = [
    [0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 1, 0, 1, 2, 3],
    [0, 2, 1, 3, 0, 2, 1, 3, 0, 2, 1, 3, 0, 2, 3, 1],
    [0, -1, 1, 2, 0, -1, 2, 3, 0, -1, 1, 2, 3, 2, 1, -1],
    [3, 2, 1, 0, 3, 2, 1, 0, 2, 1, 0, 1, 2, 3, 2, 1],
    [0, 0, 2, 0, 1, 0, 3, 0, 0, 0, 2, 0, 1, 2, 3, 2]
  ];
  const GAYA = {
    tema: { kick: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0], snare: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0], hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1], bes: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0], besDur: 8, arpVol: 0.022, padVol: 0.035, tom: true, lead: true },
    tenang: { kick: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], snare: Array(16).fill(0), hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0], bes: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], besDur: 16, arpVol: 0.02, padVol: 0.03, arpLangkau: 2, lead: false },
    gerak: { kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1], bes: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0], besDur: 2, arpVol: 0.022, padVol: 0.022, lead: true },
    tegang: { kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1], snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1], hat: Array(16).fill(1), bes: Array(16).fill(1), besDur: 1, arpVol: 0.02, padVol: 0.02, lead: true, gelap: true }
  };
  function seed(n) { let x = n * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
  function binaLagu(spec, varian = 0) {
    const r = seed(varian * 17 + spec.akar);
    const g = GAYA[spec.gaya];
    const prog = KORD[spec.kord];
    // motif lead: 2 bar, diulang dengan variasi
    const motif = [];
    for (let b = 0; b < 4; b++) {
      const bar = Array(16).fill(null);
      const pola = [[0, 4, 6, 8, 12], [0, 3, 6, 10, 12, 14], [0, 6, 8, 11], [0, 2, 4, 8, 10, 12]][Math.floor(r() * 4)];
      pola.forEach(s => { const nada = prog[b][Math.floor(r() * prog[b].length)]; bar[s] = nada + 12 * (r() > 0.6 ? 1 : 0); });
      motif.push(bar);
    }
    return { bpm: spec.bpm + (varian % 3) * 2, akar: spec.akar + ((varian % 4) - 1) * 2, prog, arp: ARP[(spec.arp + varian) % ARP.length], g, motif, potong: spec.potong || 1400 };
  }
  // Setiap level ada lagu berbeza untuk setiap bahagian
  const BANK = {
    tema: { gaya: 'tema', kord: 'hero', akar: 50, bpm: 92, arp: 1, potong: 1100 },
    pemulihan: { gaya: 'gerak', kord: 'misteri', akar: 52, bpm: 100, arp: 4 },
    Pelatih: {
      hafal: { gaya: 'tenang', kord: 'ceria', akar: 57, bpm: 84, arp: 0 },
      latih: { gaya: 'gerak', kord: 'terbang', akar: 53, bpm: 106, arp: 0 },
      ujian: { gaya: 'tegang', kord: 'hero', akar: 45, bpm: 122, arp: 2 }
    },
    Lapangan: {
      hafal: { gaya: 'tenang', kord: 'angkasa', akar: 55, bpm: 82, arp: 3 },
      latih: { gaya: 'gerak', kord: 'gelap', akar: 50, bpm: 112, arp: 1 },
      ujian: { gaya: 'tegang', kord: 'misteri', akar: 47, bpm: 128, arp: 4 }
    },
    Elit: {
      hafal: { gaya: 'tenang', kord: 'misteri', akar: 52, bpm: 80, arp: 2 },
      latih: { gaya: 'gerak', kord: 'ceria', akar: 55, bpm: 118, arp: 3 },
      ujian: { gaya: 'tegang', kord: 'gelap', akar: 43, bpm: 134, arp: 0 }
    }
  };

  /* ---------- penjadual ---------- */
  function jadual() {
    if (!trek) return;
    const L = trek, sd = 60 / L.bpm / 4;
    while (masa < ctx.currentTime + 0.25) {
      const i = langkah % 128, bar = Math.floor(i / 16) % 4, s = i % 16, bahagian = Math.floor(i / 64), t = masa;
      const kord = L.prog[bar].map(x => x + L.akar);
      const g = L.g;
      if (s === 0) pad(kord.map(x => x + 12), t, sd * 16, { vol: g.padVol, potong: L.potong, sapuan: bahagian === 1, jenis: g.gelap ? 'sawtooth' : 'sawtooth' });
      if (g.kick[s]) kick(t, g === GAYA.tema ? 0.6 : 0.45);
      if (g.snare[s] && (bahagian === 1 || g !== GAYA.tegang || s < 14)) snare(t, g === GAYA.tema ? 0.26 : 0.16);
      if (g.hat[s]) hat(t, s % 4 === 2 ? 0.05 : 0.03, g === GAYA.tema && s === 14);
      if (g.bes[s]) bes(L.akar + L.prog[bar][0] - 12, t, sd * g.besDur * 0.9, g === GAYA.tegang ? 0.07 : 0.09);
      const a = L.arp[s];
      if (a >= 0 && (!g.arpLangkau || s % g.arpLangkau === 0)) petik(kord[a % kord.length] + 24 + (a >= kord.length ? 12 : 0), t, { vol: g.arpVol, jenis: g.gelap ? 'sawtooth' : 'square', dur: g.gelap ? 0.12 : 0.22 });
      if (g.tom && bar === 3 && s >= 12 && s % 2 === 0) tom(t, L.akar + 12 - (s - 12) * 2);
      if (g.lead && bahagian === 1) { const m = L.motif[bar][s]; if (m !== null) lead(L.akar + m + 24, t, sd * 2.5, 0.022); }
      masa += sd; langkah++;
    }
  }
  function mainTrek(nama, spec, varian, mula) {
    if (!bunyiOn() || !konteks()) return;
    if (namaTrek === nama && trek) return;
    henti(0.5);
    bus = ctx.createGain(); bus.gain.setValueAtTime(0.0001, ctx.currentTime); bus.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 1.2); bus.connect(master);
    trek = binaLagu(spec, varian); namaTrek = nama; langkah = 0;
    masa = ctx.currentTime + (mula || 0.08);
    clearInterval(pemasa); pemasa = setInterval(jadual, 60); jadual();
  }
  function henti(fade = 0.6) {
    clearInterval(pemasa); pemasa = null; trek = null; namaTrek = null;
    if (bus && ctx) { const b = bus; try { b.gain.cancelScheduledValues(ctx.currentTime); b.gain.setValueAtTime(b.gain.value, ctx.currentTime); b.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + fade); } catch (e) { /* */ } setTimeout(() => b.disconnect(), fade * 1000 + 200); }
    bus = null;
  }

  /* ---------- kesan bunyi pendek ---------- */
  function kesan(jenis) {
    if (!bunyiOn() || !konteks()) return;
    const t = ctx.currentTime + 0.01;
    const not = (n, dt, dur, vol, j) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = j || 'sine'; o.frequency.value = hz(n); env(g, t + dt, 0.005, vol, dur); o.connect(g); ke(g, master, 0.3); o.start(t + dt); o.stop(t + dt + dur + 0.1); };
    switch (jenis) {
      case 'betul': not(76, 0, 0.18, 0.2); not(83, 0.09, 0.3, 0.2); break;
      case 'salah': not(57, 0, 0.18, 0.16, 'triangle'); not(53, 0.12, 0.3, 0.16, 'triangle'); break;
      case 'klik': not(81, 0, 0.08, 0.12); break;
      case 'ting': not(88, 0, 0.25, 0.12); break;
      case 'kotak': not(69, 0, 0.15, 0.14, 'triangle'); break;
      case 'pilih1': not(72, 0, 0.12, 0.15, 'square'); not(79, 0.06, 0.25, 0.12); break;
      case 'pilih2': not(76, 0, 0.12, 0.15, 'square'); not(84, 0.06, 0.3, 0.12); break;
      case 'imbas': for (let i = 0; i < 8; i++) not(84 + (i % 2) * 7, i * 0.09, 0.06, 0.06, 'square'); break;
      case 'akses': [72, 76, 79, 84, 88].forEach((n, i) => not(n, i * 0.07, 0.5, 0.14, i === 4 ? 'sawtooth' : 'square')); impak(t + 0.35, 48); break;
      case 'tolak': not(45, 0, 0.5, 0.2, 'sawtooth'); not(44, 0.02, 0.5, 0.15, 'square'); break;
      case 'menang': [72, 76, 79, 84].forEach((n, i) => not(n, i * 0.11, 0.35, 0.16, 'square')); not(88, 0.5, 0.9, 0.12, 'sawtooth'); break;
      case 'fanfare': penaik(t, 0.8); [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => not(n, 0.8 + i * 0.07, 0.6, 0.12, 'sawtooth')); impak(t + 1.3, 48); break;
      default: not(72, 0, 0.1, 0.1);
    }
  }

  return {
    set(fnBunyiOn) { bunyiOn = fnBunyiOn; },
    buka() { const c = konteks(); if (c) { const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } },
    /** nama: 'tema' | 'pemulihan' | 'hafal' | 'latih' | 'ujian'; level: 'Pelatih'|'Lapangan'|'Elit'; varian: nombor sifir */
    main(nama, level = 'Pelatih', varian = 0, opsyen = {}) {
      const spec = BANK[nama] || (BANK[level] || BANK.Pelatih)[nama] || BANK.tema;
      const kunci = `${nama}-${level}-${varian}`;
      if (opsyen.impak && konteks() && bunyiOn()) { penaik(ctx.currentTime, 1.2); impak(ctx.currentTime + 1.2); mainTrek(kunci, spec, varian, 2.2); return; }
      mainTrek(kunci, spec, varian);
    },
    henti, kesan,
    impak() { if (bunyiOn() && konteks()) impak(); },
    sedang: () => namaTrek
  };
})();
