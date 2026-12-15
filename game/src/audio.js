// Tiny WebAudio chimes, synthesized on the spot: no sound files, no
// network. The context is created on the first user gesture.

let context = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(freq, at, length, type = "sine", gain = 0.12) {
  const osc = context.createOscillator();
  const amp = context.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, context.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.001, context.currentTime + at + length);
  osc.connect(amp).connect(context.destination);
  osc.start(context.currentTime + at);
  osc.stop(context.currentTime + at + length + 0.02);
}

function ensure() {
  if (muted) return false;
  if (!context) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    context = new AC();
  }
  if (context.state === "suspended") context.resume();
  return true;
}

export function chimeFound(streak) {
  if (!ensure()) return;
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.22, "sine", 0.14);
  tone(base * 1.5, 0.07, 0.3, "sine", 0.12);
}

export function thudWrong() {
  if (!ensure()) return;
  tone(150, 0, 0.2, "triangle", 0.14);
  tone(112, 0.05, 0.26, "triangle", 0.12);
}

export function sparkleHint() {
  if (!ensure()) return;
  tone(1180, 0, 0.16, "sine", 0.08);
  tone(1560, 0.09, 0.22, "sine", 0.08);
}

export function fanfare() {
  if (!ensure()) return;
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.13, 0.42, "triangle", 0.13));
}

export function tickLowTime() {
  if (!ensure()) return;
  tone(980, 0, 0.07, "square", 0.035);
}
