"use client";

/* Shared Web Audio API controller for Blueprint drafting-sheet sound effects.
   Muted by default; only initialized on explicit user interaction. */

const UPPER_LINE = [293.66, 349.23, 440.0, 392.0, 349.23, 329.63, 293.66, 261.63];
const BASS_LINE = [146.83, 146.83, 110.0, 110.0, 116.54, 130.81, 146.83, 110.0];

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let soundActive = false;
let musicTimer: ReturnType<typeof setInterval> | null = null;
let beatStep = 0;

function ensureAudioContext() {
  if (typeof window === "undefined") return;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.6, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function triggerContrapuntalStep() {
  if (!audioCtx || !masterGain || !soundActive) return;
  const now = audioCtx.currentTime;
  const idx = beatStep % UPPER_LINE.length;

  const clickOsc = audioCtx.createOscillator();
  const clickGain = audioCtx.createGain();
  clickOsc.type = "square";
  clickOsc.frequency.setValueAtTime(beatStep % 2 === 0 ? 1560 : 1120, now);
  clickGain.gain.setValueAtTime(0.012, now);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);
  clickOsc.connect(clickGain);
  clickGain.connect(masterGain);
  clickOsc.start(now);
  clickOsc.stop(now + 0.025);

  const harpOsc = audioCtx.createOscillator();
  const harpFilter = audioCtx.createBiquadFilter();
  const harpGain = audioCtx.createGain();
  harpOsc.type = "sawtooth";
  harpOsc.frequency.setValueAtTime(UPPER_LINE[idx], now);
  harpFilter.type = "bandpass";
  harpFilter.frequency.setValueAtTime(1400, now);
  harpFilter.Q.setValueAtTime(1.8, now);
  harpGain.gain.setValueAtTime(0.06, now);
  harpGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.24);
  harpOsc.connect(harpFilter);
  harpFilter.connect(harpGain);
  harpGain.connect(masterGain);
  harpOsc.start(now);
  harpOsc.stop(now + 0.26);

  if (beatStep % 2 === 0) {
    const bassOsc = audioCtx.createOscillator();
    const bassFilter = audioCtx.createBiquadFilter();
    const bassGain = audioCtx.createGain();
    bassOsc.type = "triangle";
    bassOsc.frequency.setValueAtTime(BASS_LINE[idx], now);
    bassFilter.type = "lowpass";
    bassFilter.frequency.setValueAtTime(420, now);
    bassGain.gain.setValueAtTime(0.001, now);
    bassGain.gain.linearRampToValueAtTime(0.08, now + 0.04);
    bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    bassOsc.connect(bassFilter);
    bassFilter.connect(bassGain);
    bassGain.connect(masterGain);
    bassOsc.start(now);
    bassOsc.stop(now + 0.46);
  }

  beatStep += 1;
}

export function toggleBlueprintSound(): boolean {
  if (!soundActive) {
    ensureAudioContext();
    if (!audioCtx || !masterGain) return false;
    soundActive = true;
    beatStep = 0;
    triggerContrapuntalStep();
    musicTimer = setInterval(triggerContrapuntalStep, 260);
    return true;
  } else {
    soundActive = false;
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    return false;
  }
}

export function stopBlueprintSound() {
  soundActive = false;
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
}

export function playStampThump() {
  if (!soundActive || !audioCtx || !masterGain) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(145, now);
  osc.frequency.exponentialRampToValueAtTime(42, now + 0.09);
  g.gain.setValueAtTime(0.28, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
  osc.connect(g);
  g.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.12);
}

export function triggerSheetBump() {
  if (typeof window === "undefined") return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;
  const sheet = document.getElementById("blueprint-sheet");
  if (!sheet) return;
  sheet.classList.remove("sheet-bump");
  void sheet.offsetWidth;
  sheet.classList.add("sheet-bump");
}
