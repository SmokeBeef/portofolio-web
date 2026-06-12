let on = true;
let actx: AudioContext | undefined;

export function isSoundOn() {
  return on;
}

export function toggleSound() {
  on = !on;
  if (on) beep(660, 0.08);
  return on;
}

export function beep(freq = 440, dur = 0.06, type: OscillatorType = "square", vol = 0.04) {
  if (!on || typeof window === "undefined") return;
  try {
    actx = actx || new AudioContext();
    const o = actx.createOscillator();
    const g = actx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + dur);
    o.connect(g).connect(actx.destination);
    o.start();
    o.stop(actx.currentTime + dur);
  } catch {
    /* audio unavailable */
  }
}
