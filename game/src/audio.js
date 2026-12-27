// The Gloaming Catch — every sound is synthesized with WebAudio.
// No audio files, no network: oscillators and filtered noise only,
// routed through a gentle master compressor so layered effects
// (splash + fanfare + coins) never clip or jump in volume.

let ctx = null;
let master = null;
let muted = false;
let ambienceStarted = false;

export function setMuted(value) {
  muted = value;
  if (master && ctx) master.gain.setTargetAtTime(muted ? 0 : 0.9, ctx.currentTime, 0.03);
}
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.ratio.value = 6;
    comp.attack.value = 0.004; comp.release.value = 0.18;
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.9;
    master.connect(comp).connect(ctx.destination);
    startAmbience();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

// A barely-there lake bed: looped brown-ish noise through a slow-breathing
// lowpass (water lapping the dock) plus an occasional soft cricket chirp.
// Starts on the first user-triggered sound, so autoplay rules are honoured.
function startAmbience() {
  if (ambienceStarted || !ctx) return;
  ambienceStarted = true;
  const len = ctx.sampleRate * 3;
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { // pinkish: integrate white noise, leak back
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = last * 3.2;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer; src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass"; filter.frequency.value = 420;
  const amp = ctx.createGain(); amp.gain.value = 0.035;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.11;
  const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.016;
  lfo.connect(lfoGain).connect(amp.gain);
  src.connect(filter).connect(amp).connect(master);
  src.start(); lfo.start();
  const chirp = () => {
    if (!muted) tone(4200 + Math.random() * 600, 0.07,
      { type: "sine", gain: 0.012, pan: Math.random() * 1.4 - 0.7 });
    setTimeout(chirp, 2600 + Math.random() * 5200);
  };
  setTimeout(chirp, 1800);
}

function out(pan) {
  if (pan && ctx.createStereoPanner) {
    const p = ctx.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, pan));
    p.connect(master);
    return p;
  }
  return master;
}

function tone(freq, dur, { type = "sine", gain = 0.16, slide = 0, delay = 0, pan = 0 } = {}) {
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(out(pan));
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noise(dur, { gain = 0.12, from = 1200, to = 300, delay = 0, pan = 0, type = "bandpass" } = {}) {
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const len = Math.max(1, Math.floor(ac.sampleRate * dur));
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(from, t0);
  filter.frequency.exponentialRampToValueAtTime(Math.max(40, to), t0 + dur);
  const amp = ac.createGain();
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(amp).connect(out(pan));
  src.start(t0);
}

const vary = (f, amt = 0.04) => f * (1 + (Math.random() * 2 - 1) * amt);

export const sfx = {
  cast() { noise(0.45, { gain: 0.1, from: 500, to: 2400 }); tone(300, 0.3, { slide: 420, gain: 0.03 }); },
  plop() {
    tone(vary(320), 0.22, { slide: -210, gain: 0.2 });
    tone(vary(640), 0.12, { slide: -380, gain: 0.06, delay: 0.02 });
    noise(0.18, { gain: 0.06, from: 900, to: 300 });
  },
  nibble() { tone(vary(880, 0.08), 0.09, { type: "triangle", gain: 0.07 }); noise(0.08, { gain: 0.025, from: 1600, to: 700 }); },
  bite() {
    tone(1320, 0.14, { type: "triangle", gain: 0.18 });
    tone(1760, 0.2, { type: "triangle", gain: 0.16, delay: 0.09 });
    noise(0.16, { gain: 0.09, from: 1800, to: 500 });
  },
  hook() { noise(0.2, { gain: 0.14, from: 2000, to: 500 }); tone(520, 0.16, { slide: 260, gain: 0.12 }); },
  reelTick() { tone(vary(2100, 0.09), 0.03, { type: "square", gain: 0.025 }); },
  strain() { tone(vary(140, 0.1), 0.09, { type: "sawtooth", gain: 0.035, slide: -40 }); },
  splash(big = false) {
    noise(big ? 0.55 : 0.35, { gain: big ? 0.18 : 0.13, from: 1400, to: 300 });
    if (big) noise(0.4, { gain: 0.08, from: 700, to: 220, delay: 0.08, type: "lowpass" });
  },
  snap() { noise(0.12, { gain: 0.2, from: 3200, to: 900 }); tone(190, 0.3, { slide: -120, gain: 0.14, delay: 0.05 }); },
  escape() { tone(440, 0.4, { slide: -240, gain: 0.12 }); noise(0.4, { gain: 0.08, from: 800, to: 250 }); },
  coin() {
    tone(1560, 0.1, { type: "triangle", gain: 0.12 });
    tone(2090, 0.22, { type: "triangle", gain: 0.12, delay: 0.07 });
    tone(3130, 0.16, { gain: 0.04, delay: 0.07 });
  },
  buy() { sfx.coin(); tone(1040, 0.18, { type: "triangle", gain: 0.1, delay: 0.14 }); },
  caught(rare) {
    const notes = rare ? [523, 659, 784, 1046, 1318] : [523, 659, 784, 1046];
    notes.forEach((n, i) => {
      tone(n, 0.34, { type: "triangle", gain: 0.15, delay: i * 0.1 });
      tone(n * 2, 0.2, { gain: 0.035, delay: i * 0.1 });
    });
    noise(0.5, { gain: 0.1, from: 1200, to: 300 });
    if (rare) [1568, 2093].forEach((n, i) => tone(n, 0.3, { gain: 0.05, delay: 0.45 + i * 0.12 }));
  },
  dayWin() {
    [392, 523, 659, 784].forEach((n, i) => tone(n, 0.5, { type: "triangle", gain: 0.14, delay: i * 0.14 }));
    tone(784, 0.8, { gain: 0.05, delay: 0.56 });
  },
  dayLose() { [392, 330, 262].forEach((n, i) => tone(n, 0.55, { type: "triangle", gain: 0.12, delay: i * 0.18 })); },
  click() { tone(720, 0.06, { type: "triangle", gain: 0.06 }); },
  hover() { if (!ctx) return; tone(980, 0.035, { type: "triangle", gain: 0.018 }); },
  charge(power) { tone(240 + power * 5.2, 0.07, { type: "triangle", gain: 0.028 }); },
};
