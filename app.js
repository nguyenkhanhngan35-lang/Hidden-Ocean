// =============================================================
//  HIDDEN OCEAN — fonctions partagées (bulles, son, carnet)
// =============================================================

// ---- Carnet de plongée : nombre de fois où chaque animal a été collecté
//      Stocké sur le téléphone : { "clownfish": 3, "anglerfish": 1 }
const Logbook = {
  key: "hidden-ocean-logbook",
  counts() {
    try {
      const v = JSON.parse(localStorage.getItem(this.key));
      // ancien format (liste d'animaux) : chaque animal compte 1 fois
      if (Array.isArray(v)) return Object.fromEntries(v.map(id => [id, 1]));
      return v && typeof v === "object" ? v : {};
    } catch (e) { return {}; }
  },
  get() { return Object.keys(this.counts()); },            // animaux découverts
  count(id) { return this.counts()[id] || 0; },             // nombre de collectes d'un animal
  total() { return Object.values(this.counts()).reduce((s, n) => s + n, 0); }, // total des scans
  add(id) {                                                 // +1, renvoie le nouveau total
    const c = this.counts();
    c[id] = (c[id] || 0) + 1;
    try { localStorage.setItem(this.key, JSON.stringify(c)); } catch (e) {}
    return c[id];
  }
};

// ---- Bulles (surface) ou neige marine (profondeur)
function makeParticles(container, zone) {
  const deep = zone !== "sunlight" && zone !== "twilight";
  if (deep) container.classList.add("snow");
  const n = deep ? 40 : 22;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    const size = deep ? 2 + Math.random() * 3 : 6 + Math.random() * 16;
    s.style.width = s.style.height = size + "px";
    s.style.left = Math.random() * 100 + "%";
    s.style.setProperty("--drift", (Math.random() * 60 - 30) + "px");
    s.style.animationDuration = (deep ? 10 + Math.random() * 10 : 5 + Math.random() * 6) + "s";
    s.style.animationDelay = (-Math.random() * 12) + "s";
    container.appendChild(s);
  }
}

// ---- Ambiance sonore sous-marine générée (aucun fichier audio nécessaire)
//      Les navigateurs exigent un clic avant de jouer un son.
const Ocean = {
  ctx: null, master: null, timer: null, on: false,
  start(depthFactor = 0.5) {
    const ctx = this.ctx || (this.ctx = new (window.AudioContext || window.webkitAudioContext)());
    ctx.resume();
    this.master = ctx.createGain(); this.master.gain.value = 0; this.master.connect(ctx.destination);
    this.master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 1.5);

    // Grondement : bruit brun filtré (plus grave quand on est profond)
    const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    const noise = ctx.createBufferSource(); noise.buffer = buf; noise.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 500 - depthFactor * 350;
    const swell = ctx.createGain(); swell.gain.value = 0.6;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.12;
    const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.35;
    lfo.connect(lfoGain).connect(swell.gain);
    noise.connect(lp).connect(swell).connect(this.master);
    noise.start(); lfo.start();
    this.nodes = [noise, lfo];

    // Petites bulles de temps en temps
    const bubble = () => {
      const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(300 + Math.random() * 400, t);
      o.frequency.exponentialRampToValueAtTime(900 + Math.random() * 900, t + 0.08);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.15);
      this.timer = setTimeout(bubble, 400 + Math.random() * (1500 + depthFactor * 4000));
    };
    bubble();
    this.on = true;
  },
  stop() {
    if (!this.ctx) return;
    clearTimeout(this.timer);
    const m = this.master, ctx = this.ctx;
    m.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
    setTimeout(() => { (this.nodes || []).forEach(n => { try { n.stop(); } catch (e) {} }); m.disconnect(); }, 700);
    this.on = false;
  }
};

function bindSoundButton(btn, depthFactor) {
  btn.addEventListener("click", () => {
    if (Ocean.on) { Ocean.stop(); btn.setAttribute("aria-pressed", "false"); btn.textContent = "🔈"; }
    else { Ocean.start(depthFactor); btn.setAttribute("aria-pressed", "true"); btn.textContent = "🔊"; }
  });
}

function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 3600);
}
