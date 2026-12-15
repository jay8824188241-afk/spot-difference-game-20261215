// Level 1 picture: Lantern Harbor at Dusk. Variant 1 changes the moon,
// the lighthouse beam, one window, one string lantern, the big sail,
// one gull and the mark painted on a dock crate.
import { circle, cloud, ellipse, glow, lantern, line, poly, rect, roundRect, skyGradient, stars, text, windowPane } from "./paint.js";

function gull(ctx, x, y, s) {
  ctx.strokeStyle = "rgba(255,244,224,.92)";
  ctx.lineWidth = 2.6; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y);
  ctx.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
  ctx.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 13 * s, y);
  ctx.stroke();
}

function boat(ctx, x, y, s, sail, hull, flag) {
  line(ctx, x, y - 96 * s, x, y, "#4b3226", 4 * s);
  poly(ctx, [[x + 4 * s, y - 92 * s], [x + 4 * s, y - 14 * s], [x + 52 * s, y - 14 * s]], sail);
  poly(ctx, [[x - 4 * s, y - 84 * s], [x - 4 * s, y - 14 * s], [x - 38 * s, y - 14 * s]], "#fff1d6");
  if (flag) poly(ctx, [[x, y - 96 * s], [x + 24 * s, y - 89 * s], [x, y - 81 * s]], "#ffc857");
  poly(ctx, [[x - 58 * s, y], [x + 62 * s, y], [x + 42 * s, y + 24 * s], [x - 38 * s, y + 24 * s]], hull);
  rect(ctx, x - 58 * s, y - 5 * s, 120 * s, 7 * s, "#6b4230");
  circle(ctx, x - 24 * s, y + 11 * s, 5 * s, "#ffe6ae");
  circle(ctx, x + 2 * s, y + 11 * s, 5 * s, "#ffe6ae");
  circle(ctx, x + 28 * s, y + 11 * s, 5 * s, "#ffe6ae");
}

function house(ctx, x, y, w, wall, roof, litWindows) {
  rect(ctx, x, y, w, 86, wall);
  poly(ctx, [[x - 9, y + 2], [x + w / 2, y - 40], [x + w + 9, y + 2]], roof);
  rect(ctx, x + w - 20, y - 34, 13, 28, "#7a4a3a");
  windowPane(ctx, x + 12, y + 16, 19, 25, litWindows[0]);
  windowPane(ctx, x + w - 31, y + 16, 19, 25, litWindows[1]);
  roundRect(ctx, x + w / 2 - 11, y + 46, 22, 40, 9, "#4a2f28");
  circle(ctx, x + w / 2 + 6, y + 67, 2.6, "#ffc857");
}

export function drawHarbor(ctx, variant) {
  const b = variant === 1;
  skyGradient(ctx, [[0, "#2c2560"], [0.42, "#7a4470"], [0.68, "#e8765c"], [0.78, "#ffb36b"]], 330);
  stars(ctx, 41, 46, 130);
  // Moon: full in A, crescent in B.
  glow(ctx, 508, 64, 62, "rgba(255,238,190,.55)");
  circle(ctx, 508, 64, 27, "#ffedb8");
  circle(ctx, 498, 56, 5, "rgba(214,180,120,.55)");
  circle(ctx, 517, 76, 4, "rgba(214,180,120,.5)");
  if (b) circle(ctx, 523, 55, 24, "#46356e");
  cloud(ctx, 150, 66, 1.05, "rgba(88,62,110,.82)");
  cloud(ctx, 352, 44, 0.8, "rgba(96,66,116,.78)");
  cloud(ctx, 452, 128, 0.72, "rgba(214,120,104,.55)");
  gull(ctx, 238, 96, 1);
  gull(ctx, 292, 122, 0.78);
  gull(ctx, 196, 140, 0.66);
  if (b) gull(ctx, 428, 104, 0.95); // the extra gull
  // Far hills.
  poly(ctx, [[0, 252], [90, 196], [190, 238], [300, 188], [420, 240], [520, 202], [600, 246], [600, 330], [0, 330]], "#46356e");
  poly(ctx, [[0, 286], [140, 240], [300, 282], [460, 242], [600, 284], [600, 330], [0, 330]], "#382c5c");
  // Lighthouse on its rock; the beam burns only in A.
  poly(ctx, [[18, 330], [52, 296], [112, 296], [140, 330]], "#2c2450");
  if (!b) {
    const beam = ctx.createLinearGradient(86, 128, 330, 92);
    beam.addColorStop(0, "rgba(255,232,160,.75)");
    beam.addColorStop(1, "rgba(255,232,160,0)");
    ctx.fillStyle = beam;
    poly(ctx, [[86, 118], [336, 78], [336, 128], [86, 140]], beam);
  }
  poly(ctx, [[58, 300], [66, 150], [94, 150], [102, 300]], "#fff3df");
  poly(ctx, [[62, 252], [98, 252], [100, 282], [60, 282]], "#e4574f");
  poly(ctx, [[64, 196], [96, 196], [97, 224], [63, 224]], "#e4574f");
  windowPane(ctx, 73, 232, 14, 18, true);
  rect(ctx, 60, 140, 40, 12, "#3a2c50");
  roundRect(ctx, 66, 112, 28, 30, 5, b ? "#5a6b8c" : "#ffe08a");
  if (!b) glow(ctx, 80, 127, 44, "rgba(255,224,138,.8)");
  poly(ctx, [[58, 114], [80, 94], [102, 114]], "#3a2c50");
  // Harbor houses; the middle house's right window goes dark in B.
  house(ctx, 168, 238, 82, "#8c5a6e", "#4a3560", [true, true]);
  house(ctx, 262, 226, 88, "#a8665c", "#54386a", [true, !b]);
  house(ctx, 362, 240, 80, "#7a5a86", "#46305c", [false, true]);
  house(ctx, 452, 232, 84, "#96686a", "#4f3560", [true, false]);
  // String of lanterns from the lighthouse to a harbor pole.
  line(ctx, 546, 176, 546, 326, "#3a2c50", 6);
  ctx.strokeStyle = "rgba(30,22,48,.85)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(96, 132);
  ctx.quadraticCurveTo(320, 212, 546, 182); ctx.stroke();
  const stringLanterns = [
    [140, 152, "#ffb35c"], [198, 168, "#ff8a7a"], [258, 180, "#ffd97a"],
    [318, 186, "#7ae0cf"], [378, 186, "#ffb35c"], [438, 182, "#ff8a7a"], [494, 180, "#ffd97a"],
  ];
  for (const [x, y, color] of stringLanterns) {
    const shown = b && x === 378 ? "#7ae0cf" : color; // one lantern changes colour
    lantern(ctx, x, y + 16, shown, 0.92);
  }
  // Water with lantern reflections.
  const water = ctx.createLinearGradient(0, 324, 0, 450);
  water.addColorStop(0, "#31597e"); water.addColorStop(0.35, "#24456e"); water.addColorStop(1, "#16294e");
  ctx.fillStyle = water; ctx.fillRect(0, 324, 600, 126);
  const streaks = [[80, "#ffd97a"], [180, "#ffab7a"], [280, "#ffd97a"], [380, "#7ae0cf"], [480, "#ffab7a"], [540, "#ffd97a"]];
  for (const [x, color] of streaks) {
    for (let i = 0; i < 5; i++) {
      const w = 34 - i * 5, y = 336 + i * 15;
      roundRect(ctx, x - w / 2 + (i % 2 ? 7 : -5), y, w, 4, 2, color + "88");
    }
  }
  for (let i = 0; i < 26; i++) {
    const x = (i * 67) % 590 + 5, y = 334 + ((i * 29) % 96);
    roundRect(ctx, x, y, 16 + (i % 3) * 8, 2.6, 1.3, "rgba(190,225,255,.35)");
  }
  boat(ctx, 152, 372, 0.72, "#fff1d6", "#7a4a3a", false);
  boat(ctx, 322, 378, 1.0, b ? "#2fbfae" : "#e4574f", "#5c3a52", true); // big sail recolours
  boat(ctx, 492, 386, 0.8, "#ffd97a", "#3f5a72", false);
  // Foreground dock, crates and barrels.
  rect(ctx, 0, 416, 600, 34, "#4b3226");
  for (let x = 6; x < 600; x += 46) line(ctx, x, 416, x - 8, 450, "rgba(0,0,0,.28)", 3);
  rect(ctx, 0, 412, 600, 7, "#6b4230");
  roundRect(ctx, 52, 372, 52, 44, 4, "#9a6a42");
  line(ctx, 52, 372, 104, 416, "#6b4230", 4); line(ctx, 104, 372, 52, 416, "#6b4230", 4);
  // Painted mark on the crate: a star in A, a ring in B.
  if (b) {
    ctx.strokeStyle = "#ffe6ae"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(78, 394, 11, 0, Math.PI * 2); ctx.stroke();
  } else {
    text(ctx, "★", 78, 395, 27, "#ffe6ae");
  }
  roundRect(ctx, 112, 388, 38, 30, 4, "#7d5535");
  ellipse(ctx, 548, 396, 19, 24, "#8c5a3a");
  rect(ctx, 529, 384, 38, 5, "#5c3a26"); rect(ctx, 529, 402, 38, 5, "#5c3a26");
  lantern(ctx, 566, 356, "#ffb35c", 1.05);
  line(ctx, 566, 330, 566, 416, "#3a2c50", 5);
}
