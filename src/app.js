/* Still — player logic
   voice track + three ambient layers, each in its own <audio> so the
   mix sliders are independent. Sleep timer fades everything to silence. */

const $ = (sel) => document.querySelector(sel);

const els = {
  playerCard: $("#playerCard"),
  playBtn: $("#playBtn"),
  iconPlay: $("#iconPlay"),
  iconPause: $("#iconPause"),
  backBtn: $("#backBtn"),
  fwdBtn: $("#fwdBtn"),
  seek: $("#seek"),
  seekFill: $("#seekFill"),
  seekKnob: $("#seekKnob"),
  tElapsed: $("#tElapsed"),
  tTotal: $("#tTotal"),
  elapsedBig: $("#elapsedBig"),
  totalSmall: $("#totalSmall"),
  title: $("#trackTitle"),
  sub: $("#trackSub"),
  voiceVol: $("#voiceVol"),
  ambBadge: $("#ambBadge"),
  sleepTimerBtn: $("#sleepTimerBtn"),
  sleepTimerLabel: $("#sleepTimerLabel"),
  days: [...document.querySelectorAll(".day[data-amb]")],
  playerDay: document.querySelector('.day[aria-pressed="true"]'),
};

/* ---------- audio ---------- */
const voice = new Audio("./audio/meadow-sleep.wav");
voice.preload = "metadata";
voice.volume = 0.8;

const ambient = {
  rain: makeLoop("./audio/amb-rain.wav", 0.0),
  waves: makeLoop("./audio/amb-waves.wav", 0.0),
  wind: makeLoop("./audio/amb-wind.wav", 0.0),
};

function makeLoop(src, vol) {
  const a = new Audio(src);
  a.loop = true;
  a.preload = "auto";
  a.volume = vol;
  return a;
}

let playing = false;
let sleepMinutes = 0;
let sleepDeadline = 0;

const fmt = (s) => {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, "0")}`;
};

/* ---------- transport ---------- */
function setPlayIcon() {
  els.iconPlay.classList.toggle("hidden", playing);
  els.iconPause.classList.toggle("hidden", !playing);
  els.playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
}

async function play() {
  try {
    await voice.play();
  } catch (err) {
    console.warn("voice playback blocked:", err);
  }
  for (const [name, a] of Object.entries(ambient)) {
    const v = layerVolume[name];
    if (v > 0) {
      a.volume = v;
      a.play().catch(() => {});
    }
  }
  playing = true;
  setPlayIcon();
}

function pause() {
  voice.pause();
  for (const a of Object.values(ambient)) a.pause();
  playing = false;
  setPlayIcon();
}

els.playBtn.addEventListener("click", () => (playing ? pause() : play()));

els.backBtn.addEventListener("click", () => {
  voice.currentTime = Math.max(0, voice.currentTime - 15);
});
els.fwdBtn.addEventListener("click", () => {
  voice.currentTime = Math.min(voice.duration || 0, voice.currentTime + 15);
});

/* ---------- progress ---------- */
function paintProgress() {
  const d = voice.duration || 0;
  const pct = d ? (voice.currentTime / d) * 100 : 0;
  els.seekFill.style.width = pct + "%";
  els.seekKnob.style.left = pct + "%";
  els.tElapsed.textContent = fmt(voice.currentTime);
  els.elapsedBig.textContent = fmt(voice.currentTime);
  if (d) els.totalSmall.textContent = fmt(d);
}

voice.addEventListener("timeupdate", paintProgress);
voice.addEventListener("loadedmetadata", () => {
  els.tTotal.textContent = fmt(voice.duration);
  els.totalSmall.textContent = fmt(voice.duration);
  paintProgress();
});
voice.addEventListener("ended", () => {
  playing = false;
  setPlayIcon();
  // let the ambience keep breathing after the voice ends
});

/* scrub */
function seekFromEvent(e) {
  const rect = els.seek.getBoundingClientRect();
  const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
  const pct = Math.min(1, Math.max(0, x / rect.width));
  if (voice.duration) {
    voice.currentTime = pct * voice.duration;
    paintProgress();
  }
}

let scrubbing = false;
els.seek.addEventListener("pointerdown", (e) => {
  scrubbing = true;
  els.seek.setPointerCapture(e.pointerId);
  seekFromEvent(e);
});
els.seek.addEventListener("pointermove", (e) => scrubbing && seekFromEvent(e));
els.seek.addEventListener("pointerup", () => (scrubbing = false));

/* ---------- ambient mix ---------- */
const layerVolume = { rain: 0, waves: 0, wind: 0 };
// sync from markup (all start at 0 = silence)
document.querySelectorAll('input[data-layer]').forEach((i) => {
  layerVolume[i.dataset.layer] = Number(i.value) / 100 * 0.55;
});

document.querySelectorAll('input[data-layer]').forEach((input) => {
  const name = input.dataset.layer;
  input.addEventListener("input", () => {
    const v = Number(input.value) / 100;
    layerVolume[name] = v * 0.55; // ambience sits under the voice
    const a = ambient[name];
    a.volume = layerVolume[name];
    if (v > 0 && playing) a.play().catch(() => {});
    const btn = els.days.find((b) => b.dataset.amb === name);
    if (btn) btn.setAttribute("aria-pressed", v > 0 ? "true" : "false");
    updateBadge();
  });
});

function updateBadge() {
  const on = Object.values(layerVolume).filter((v) => v > 0).length;
  els.ambBadge.textContent = on === 0 ? "off" : on === 1 ? "1 layer" : `${on} layers`;
}

els.days.forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.amb;
    const input = document.querySelector(`input[data-layer="${name}"]`);
    const isOn = Number(input.value) > 0;
    input.value = isOn ? 0 : 45;
    input.dispatchEvent(new Event("input"));
  });
});

els.voiceVol.addEventListener("input", () => {
  voice.volume = Number(els.voiceVol.value) / 100;
});

/* ---------- sleep timer ---------- */
const TIMER_STEPS = [0, 15, 30, 45, 60];
let timerStep = 0;

els.sleepTimerBtn.addEventListener("click", () => {
  timerStep = (timerStep + 1) % TIMER_STEPS.length;
  sleepMinutes = TIMER_STEPS[timerStep];
  sleepDeadline = sleepMinutes ? Date.now() + sleepMinutes * 60_000 : 0;
  els.sleepTimerLabel.textContent = sleepMinutes ? `${sleepMinutes} min` : "Sleep timer";
  document.body.classList.toggle("fading", sleepMinutes > 0 && sleepMinutes <= 30);
});

setInterval(() => {
  if (!sleepDeadline) return;
  const left = sleepDeadline - Date.now();
  if (left <= 0) {
    fadeOutAll(20);
    sleepDeadline = 0;
    timerStep = 0;
    els.sleepTimerLabel.textContent = "Sleep timer";
    return;
  }
  const mins = Math.ceil(left / 60_000);
  els.sleepTimerLabel.textContent = `fading ${mins} min`;
}, 1000);

let fadeRaf = 0;
function fadeOutAll(seconds) {
  cancelAnimationFrame(fadeRaf);
  const startVoice = voice.volume;
  const startAmb = { ...layerVolume };
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / (seconds * 1000));
    const g = 1 - k;
    voice.volume = startVoice * g;
    for (const [name, a] of Object.entries(ambient)) {
      a.volume = startAmb[name] * g;
    }
    if (k < 1) fadeRaf = requestAnimationFrame(step);
    else pause();
  };
  fadeRaf = requestAnimationFrame(step);
}

/* ---------- library (placeholder behaviour until real tracks exist) ---------- */
document.querySelectorAll(".lib li").forEach((li) => {
  li.addEventListener("click", () => {
    document.querySelectorAll(".lib li").forEach((x) => x.classList.remove("on"));
    li.classList.add("on");
    const title = li.querySelector("b").textContent;
    els.title.textContent = title;
  });
});

/* ---------- keyboard ---------- */
addEventListener("keydown", (e) => {
  if (e.code === "Space" && !e.target.closest("input,button")) {
    e.preventDefault();
    playing ? pause() : play();
  }
  if (e.code === "ArrowLeft") voice.currentTime = Math.max(0, voice.currentTime - 15);
  if (e.code === "ArrowRight")
    voice.currentTime = Math.min(voice.duration || 0, voice.currentTime + 15);
});

setPlayIcon();
paintProgress();
updateBadge();
