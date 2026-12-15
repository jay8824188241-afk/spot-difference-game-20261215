// Twin Lanterns: game state, input, timer, scoring and the render loop.
// The pictures themselves live in the scene files; this file owns the hunt.
import { LEVELS } from "./levels.js";
import { chimeFound, fanfare, isMuted, setMuted, sparkleHint, thudWrong, tickLowTime } from "./audio.js";

const $ = (id) => document.getElementById(id);
const panels = [$("panel-a"), $("panel-b")];
const contexts = panels.map((canvas) => canvas.getContext("2d"));

const state = {
  mode: "menu",           // menu | playing | paused | levelDone | timeUp | gameDone
  levelIndex: 0,
  found: new Set(),
  timeLeft: LEVELS[0].seconds,
  score: 0,
  levelStartScore: 0,
  streak: 0,
  lastFindAt: -Infinity,
  mistakes: 0,
  hints: 3,
  hintIndex: -1,
  hintUntil: 0,
  cursor: { panel: 0, x: 300, y: 225 },
  hover: null,
  wrongMarks: [],         // {panel, x, y, until}
  particles: [],          // {panel, x, y, vx, vy, born, hue}
  totalStars: 0,
  frozen: false,          // screenshot poses hold the clock still
  overlayAction: null,
  lastTickSecond: -1,
};

const level = () => LEVELS[state.levelIndex];
const remaining = () => level().differences.length - state.found.size;

function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function toast(words) {
  const el = $("toast");
  el.textContent = words;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 1900);
}

function say(words) { $("message").textContent = words; }

function updateHud() {
  $("level-name").textContent = `Level ${state.levelIndex + 1} of ${LEVELS.length} · ${level().name}`;
  $("left-count").textContent = remaining();
  $("clock").textContent = formatClock(state.timeLeft);
  $("clock").classList.toggle("low", state.timeLeft <= 20 && state.mode === "playing");
  const fill = $("time-fill");
  fill.style.width = `${Math.max(0, state.timeLeft / level().seconds * 100)}%`;
  fill.classList.toggle("low", state.timeLeft <= 20);
  $("score").textContent = state.score.toLocaleString("en-US");
  const streakEl = $("streak");
  streakEl.textContent = state.streak >= 2
    ? `Streak ×${state.streak} — keep it burning`
    : state.found.size ? "Find another within 12s for a streak" : "Find one to start a streak";
  streakEl.classList.toggle("hot", state.streak >= 2);
  $("hints-left").textContent = `×${state.hints}`;
  $("hint-btn").disabled = state.mode !== "playing" || state.hints <= 0;
  $("pause-btn").textContent = state.mode === "paused" ? "Resume" : "Pause";
  const dots = $("progress-dots");
  dots.replaceChildren(...level().differences.map((_, i) => {
    const dot = document.createElement("i");
    if (state.found.has(i)) dot.className = "found";
    return dot;
  }));
}

function showOverlay({ kicker, title, body, stars = "", button, action }) {
  $("overlay-kicker").textContent = kicker;
  $("overlay-title").textContent = title;
  $("overlay-body").textContent = body;
  $("overlay-stars").textContent = stars;
  $("overlay-btn").textContent = button;
  state.overlayAction = action;
  $("overlay").hidden = false;
  $("overlay-btn").focus({ preventScroll: true });
}

function hideOverlay() { $("overlay").hidden = true; state.overlayAction = null; }

function startLevel(index, keepScore) {
  state.levelIndex = index;
  state.found = new Set();
  state.timeLeft = level().seconds;
  state.streak = 0;
  state.lastFindAt = -Infinity;
  state.mistakes = 0;
  state.hints = 3;
  state.hintIndex = -1;
  state.wrongMarks = [];
  state.particles = [];
  if (!keepScore) state.score = 0;
  state.levelStartScore = state.score;
  state.mode = "playing";
  hideOverlay();
  say(level().intro);
  updateHud();
}

function showMenu() {
  state.mode = "menu";
  state.levelIndex = 0;
  state.found = new Set();
  state.timeLeft = LEVELS[0].seconds;
  state.score = 0;
  showOverlay({
    kicker: "A spot-the-difference hunt",
    title: "Twin Lanterns",
    body: "Two pictures, a handful of quiet changes.\nClick each difference on either side before the lanterns burn down — three scenes, rising difficulty.",
    button: "Start hunting",
    action: () => startLevel(0, false),
  });
  updateHud();
}

function burst(x, y) {
  for (const panel of [0, 1]) {
    for (let i = 0; i < 22; i++) {
      const angle = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
      const speed = 0.6 + Math.random() * 1.7;
      state.particles.push({
        panel, x, y,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 0.5,
        born: performance.now(),
        hue: [45, 168, 350][i % 3],
      });
    }
  }
}

function markAt(panel, x, y) {
  if (state.mode !== "playing") return;
  const diffs = level().differences;
  let best = -1, bestDist = Infinity;
  diffs.forEach((diff, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best === -1) {
    state.mistakes++;
    state.streak = 0;
    state.score = Math.max(state.levelStartScore, state.score - 25);
    state.timeLeft = Math.max(0, state.timeLeft - 3);
    state.wrongMarks.push({ panel, x, y, until: performance.now() + 650 });
    thudWrong();
    toast("Not there  −25 pts · −3s");
    say("Nothing changed at that spot. Sweep slowly — compare one object at a time.");
    updateHud();
    return;
  }
  const now = performance.now() / 1000;
  state.streak = now - state.lastFindAt <= 12 ? state.streak + 1 : 1;
  state.lastFindAt = now;
  const points = 100 + (state.streak - 1) * 20;
  state.score += points;
  state.found.add(best);
  if (state.hintIndex === best) state.hintIndex = -1;
  burst(diffs[best].x, diffs[best].y);
  chimeFound(state.streak);
  toast(`+${points} · ${diffs[best].label}`);
  say(remaining() ? `${remaining()} still hiding. ${diffs[best].label}.` : "That was the last one!");
  updateHud();
  if (remaining() === 0) finishLevel();
}

function finishLevel() {
  const timeBonus = Math.ceil(state.timeLeft) * 10;
  state.score += timeBonus;
  const slips = state.mistakes + (3 - state.hints);
  const stars = slips <= 1 ? 3 : slips <= 4 ? 2 : 1;
  state.totalStars += stars;
  fanfare();
  const last = state.levelIndex === LEVELS.length - 1;
  state.mode = last ? "gameDone" : "levelDone";
  showOverlay({
    kicker: last ? "Every lantern matched" : `${level().name} — clear`,
    title: last ? "Hunt complete!" : "Scene clear!",
    body: last
      ? `All ${LEVELS.reduce((n, l) => n + l.differences.length, 0)} differences found across three scenes.\nFinal score ${state.score.toLocaleString("en-US")} · ${state.totalStars} of 9 stars · time bonus +${timeBonus}.`
      : `Every difference found with ${formatClock(state.timeLeft)} to spare.\nTime bonus +${timeBonus} · score ${state.score.toLocaleString("en-US")}. Next: ${LEVELS[state.levelIndex + 1].name}.`,
    stars: "★".repeat(stars) + "☆".repeat(3 - stars),
    button: last ? "Hunt again" : "Next scene",
    action: last ? () => { state.totalStars = 0; startLevel(0, false); }
                 : () => startLevel(state.levelIndex + 1, true),
  });
  updateHud();
}

function timeUp() {
  state.mode = "timeUp";
  thudWrong();
  showOverlay({
    kicker: "The lanterns burned down",
    title: "Out of time",
    body: `${remaining()} difference${remaining() === 1 ? "" : "s"} stayed hidden — the coral rings show where.\nRetry the scene; your score rolls back to ${state.levelStartScore.toLocaleString("en-US")}.`,
    button: "Retry scene",
    action: () => { state.score = state.levelStartScore; startLevel(state.levelIndex, true); },
  });
  updateHud();
}

function useHint() {
  if (state.mode !== "playing" || state.hints <= 0 || remaining() === 0) return;
  const unfound = level().differences.map((_, i) => i).filter((i) => !state.found.has(i));
  state.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = performance.now() + 1500;
  state.hints--;
  state.score = Math.max(state.levelStartScore, state.score - 50);
  sparkleHint();
  toast("Hint −50 · watch the pulsing ring");
  updateHud();
}

function togglePause() {
  if (state.mode === "playing") {
    state.mode = "paused";
    showOverlay({
      kicker: "Paused", title: "Lanterns dimmed",
      body: "Take a breath. The pictures will wait — no peeking at the clock.",
      button: "Resume",
      action: togglePause,
    });
  } else if (state.mode === "paused") {
    state.mode = "playing";
    hideOverlay();
  }
  updateHud();
}

// ---- drawing the hunt on top of the pictures ----

function drawMarker(ctx, diff, now, style) {
  const pulse = 1 + Math.sin(now / 260) * 0.05;
  ctx.save();
  if (style === "found") {
    ctx.strokeStyle = "#3fd8c7";
    ctx.lineWidth = 4.5;
    ctx.shadowColor = "rgba(63,216,199,.9)";
    ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r * 0.82 * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#3fd8c7";
    ctx.beginPath(); ctx.arc(diff.x + diff.r * 0.58, diff.y - diff.r * 0.58, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#10312c"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(diff.x + diff.r * 0.58 - 5, diff.y - diff.r * 0.58);
    ctx.lineTo(diff.x + diff.r * 0.58 - 1.5, diff.y - diff.r * 0.58 + 4);
    ctx.lineTo(diff.x + diff.r * 0.58 + 5.5, diff.y - diff.r * 0.58 - 4.5);
    ctx.stroke();
  } else if (style === "hint") {
    const grow = 1 + Math.sin(now / 130) * 0.16;
    ctx.strokeStyle = "#ffc857";
    ctx.lineWidth = 4;
    ctx.setLineDash([9, 7]);
    ctx.shadowColor = "rgba(255,200,87,.95)";
    ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r * grow, 0, Math.PI * 2); ctx.stroke();
  } else { // revealed after time up
    ctx.strokeStyle = "#ff6b6b";
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r * 0.85, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}

function drawPanel(panel, now) {
  const ctx = contexts[panel];
  ctx.clearRect(0, 0, 600, 450);
  level().draw(ctx, panel);
  const diffs = level().differences;
  diffs.forEach((diff, i) => {
    if (state.found.has(i)) drawMarker(ctx, diff, now, "found");
    else if (state.mode === "timeUp") drawMarker(ctx, diff, now, "revealed");
  });
  if (state.hintIndex >= 0 && now < state.hintUntil && !state.found.has(state.hintIndex)) {
    drawMarker(ctx, diffs[state.hintIndex], now, "hint");
  }
  // Wrong-click crosses.
  for (const mark of state.wrongMarks) {
    if (mark.panel !== panel || now > mark.until) continue;
    const fade = (mark.until - now) / 650;
    ctx.strokeStyle = `rgba(255,90,90,${fade})`;
    ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(mark.x - 13, mark.y - 13); ctx.lineTo(mark.x + 13, mark.y + 13);
    ctx.moveTo(mark.x + 13, mark.y - 13); ctx.lineTo(mark.x - 13, mark.y + 13);
    ctx.stroke();
  }
  // Find sparkles.
  for (const p of state.particles) {
    if (p.panel !== panel) continue;
    const age = (now - p.born) / 750;
    if (age > 1) continue;
    ctx.fillStyle = `hsla(${p.hue}, 95%, 68%, ${1 - age})`;
    ctx.beginPath();
    ctx.arc(p.x + p.vx * age * 46, p.y + p.vy * age * 46 + age * age * 26, 3.4 * (1 - age) + 1, 0, Math.PI * 2);
    ctx.fill();
  }
  // Keyboard ring and mouse hover ring.
  if (state.mode === "playing" && state.cursor.panel === panel) {
    ctx.strokeStyle = "rgba(255,247,232,.95)";
    ctx.lineWidth = 2.6;
    ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.arc(state.cursor.x, state.cursor.y, 21, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#fff7e8";
    ctx.beginPath(); ctx.arc(state.cursor.x, state.cursor.y, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  if (state.mode === "playing" && state.hover && state.hover.panel === panel) {
    ctx.strokeStyle = "rgba(255,200,87,.85)";
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(state.hover.x, state.hover.y, 17, 0, Math.PI * 2); ctx.stroke();
  }
}

// ---- input ----

function picturePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * 600,
    y: (event.clientY - rect.top) / rect.height * 450,
  };
}

panels.forEach((canvas, panel) => {
  canvas.addEventListener("pointerdown", (event) => {
    const point = picturePoint(canvas, event);
    state.cursor = { panel, x: point.x, y: point.y };
    markAt(panel, point.x, point.y);
  });
  canvas.addEventListener("pointermove", (event) => {
    const point = picturePoint(canvas, event);
    state.hover = { panel, x: point.x, y: point.y };
  });
  canvas.addEventListener("pointerleave", () => { state.hover = null; });
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 36 : 14;
  const moves = {
    arrowleft: [-step, 0], a: [-step, 0],
    arrowright: [step, 0], d: [step, 0],
    arrowup: [0, -step], w: [0, -step],
    arrowdown: [0, step], s: [0, step],
  };
  if (moves[key] && state.mode === "playing") {
    event.preventDefault();
    state.cursor.x = Math.min(592, Math.max(8, state.cursor.x + moves[key][0]));
    state.cursor.y = Math.min(442, Math.max(8, state.cursor.y + moves[key][1]));
  } else if (key === "tab" && state.mode === "playing") {
    event.preventDefault();
    state.cursor.panel = 1 - state.cursor.panel;
    toast(state.cursor.panel ? "Ring on Picture B" : "Ring on Picture A");
  } else if ((key === "enter" || key === " ") && state.mode === "playing" && document.activeElement.tagName !== "BUTTON") {
    event.preventDefault();
    markAt(state.cursor.panel, state.cursor.x, state.cursor.y);
  } else if (key === "h") useHint();
  else if (key === "p" || key === "escape") togglePause();
  else if (key === "r" && state.mode !== "menu") {
    state.score = state.levelStartScore;
    startLevel(state.levelIndex, true);
  } else if (key === "m") toggleSound();
});

function toggleSound() {
  setMuted(!isMuted());
  $("sound-btn").firstChild.textContent = isMuted() ? "Muted " : "Sound ";
  toast(isMuted() ? "Sound off" : "Sound on");
}

$("hint-btn").addEventListener("click", useHint);
$("pause-btn").addEventListener("click", togglePause);
$("restart-btn").addEventListener("click", () => {
  if (state.mode === "menu") return;
  state.score = state.levelStartScore;
  startLevel(state.levelIndex, true);
});
$("sound-btn").addEventListener("click", toggleSound);
$("overlay-btn").addEventListener("click", () => { if (state.overlayAction) state.overlayAction(); });

// ---- screenshot poses: real game states, clock held still ----

function pose(name) {
  state.frozen = true;
  if (name === "cover" || name === "play") {
    startLevel(0, false);
    state.found = new Set([0, 3, 4]);
    state.score = 360; state.streak = 3; state.timeLeft = 84;
    state.cursor = { panel: 1, x: 196, y: 318 };
    say("3 found, 4 still hiding. The big sail changed colour — what else moved?");
    toast("+140 · The big sail changed colour"); clearTimeout(toast.timer);
  } else if (name === "bakery") {
    startLevel(1, true);
    state.score = 1180; state.levelStartScore = 820;
    state.found = new Set([0, 3, 6]);
    state.streak = 2; state.timeLeft = 67; state.hints = 2;
    state.cursor = { panel: 0, x: 398, y: 300 };
    say("3 found, 5 still hiding. A cherry went missing — the cat is not telling.");
    toast("+120 · A cherry went missing"); clearTimeout(toast.timer);
  } else if (name === "complete" || name === "end") {
    startLevel(2, true);
    state.score = 2410; state.levelStartScore = 1520; state.totalStars = 8;
    state.found = new Set(LEVELS[2].differences.keys());
    state.timeLeft = 41; state.hints = 1; state.streak = 4;
    state.mode = "gameDone";
    showOverlay({
      kicker: "Every lantern matched",
      title: "Hunt complete!",
      body: "All 25 differences found across three scenes.\nFinal score 2,820 · 8 of 9 stars · time bonus +410.",
      stars: "★★★",
      button: "Hunt again",
      action: () => { state.totalStars = 0; startLevel(0, false); },
    });
    state.score = 2820;
  } else if (name === "menu" || name === "start") {
    showMenu();
  }
  updateHud();
}

// ---- main loop ----

let lastFrame = performance.now();
function frame(now) {
  const delta = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.mode === "playing" && !state.frozen) {
    state.timeLeft -= delta;
    const second = Math.ceil(state.timeLeft);
    if (second <= 10 && second > 0 && second !== state.lastTickSecond) {
      state.lastTickSecond = second;
      tickLowTime();
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; timeUp(); }
    updateHud();
  }
  state.wrongMarks = state.wrongMarks.filter((mark) => now < mark.until);
  state.particles = state.particles.filter((p) => now - p.born < 800);
  drawPanel(0, now);
  drawPanel(1, now);
  requestAnimationFrame(frame);
}

const shot = new URLSearchParams(location.search).get("shot");
if (shot) pose(shot); else showMenu();
updateHud();
requestAnimationFrame(frame);
