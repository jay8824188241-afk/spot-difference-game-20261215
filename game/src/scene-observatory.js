// Level 3 picture: Starlight Observatory Garden. Variant 1 makes ten
// smaller changes: a constellation star, the dome window, the telescope
// band, the weather vane, the owl's heart, a firefly, a path lamp, the
// bench book, a pond lily and one tulip.
import { circle, ellipse, glow, lantern, line, poly, rect, roundRect, skyGradient, stars, tree, windowPane } from "./paint.js";

function tulip(ctx, x, y, color) {
  line(ctx, x, y, x, y - 24, "#2f7a4e", 3.4);
  ellipse(ctx, x - 7, y - 8, 4, 11, "#2f7a4e", -0.6);
  poly(ctx, [[x - 8, y - 38], [x - 3, y - 27], [x, y - 40], [x + 3, y - 27], [x + 8, y - 38], [x + 6, y - 22], [x - 6, y - 22]], color);
}

function owl(ctx, x, y, heart) {
  ellipse(ctx, x, y, 21, 27, "#8c6a4a");
  ellipse(ctx, x, y + 8, 14, 18, "#e8d3ae");
  circle(ctx, x - 9, y - 14, 9, "#f6ead2");
  circle(ctx, x + 9, y - 14, 9, "#f6ead2");
  circle(ctx, x - 9, y - 14, 4, "#26202e");
  circle(ctx, x + 9, y - 14, 4, "#26202e");
  poly(ctx, [[x - 4, y - 6], [x + 4, y - 6], [x, y]], "#e8a13c");
  poly(ctx, [[x - 18, y - 24], [x - 12, y - 36], [x - 6, y - 25]], "#8c6a4a");
  poly(ctx, [[x + 18, y - 24], [x + 12, y - 36], [x + 6, y - 25]], "#8c6a4a");
  ellipse(ctx, x - 20, y + 4, 7, 17, "#75563c", 0.25);
  ellipse(ctx, x + 20, y + 4, 7, 17, "#75563c", -0.25);
  if (heart) {
    circle(ctx, x - 5, y + 6, 5.5, "#e4574f");
    circle(ctx, x + 5, y + 6, 5.5, "#e4574f");
    poly(ctx, [[x - 10, y + 8], [x + 10, y + 8], [x, y + 20]], "#e4574f");
  }
}

export function drawObservatory(ctx, variant) {
  const b = variant === 1;
  skyGradient(ctx, [[0, "#0d1233"], [0.55, "#1d2a5e"], [0.8, "#2c4478"]], 360);
  stars(ctx, 97, 130, 250);
  stars(ctx, 123, 40, 160, "rgba(170,220,255,.85)");
  // Ringed planet, same in both pictures.
  glow(ctx, 526, 62, 52, "rgba(255,205,150,.4)");
  circle(ctx, 526, 62, 21, "#e8b07a");
  ellipse(ctx, 526, 56, 17, 6, "rgba(190,120,80,.55)");
  ctx.strokeStyle = "#ffd9a0"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(526, 64, 38, 11, -0.28, 0, Math.PI * 2); ctx.stroke();
  // Constellation; one star is missing in B.
  const constellation = [[356, 118], [388, 84], [424, 104], [452, 66], [486, 96]];
  ctx.strokeStyle = "rgba(170,220,255,.55)"; ctx.lineWidth = 1.8;
  ctx.beginPath();
  constellation.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.stroke();
  constellation.forEach(([x, y], i) => {
    if (b && i === 3) return; // the missing star
    glow(ctx, x, y, 15, "rgba(190,230,255,.65)");
    circle(ctx, x, y, 4.2, "#eaf7ff");
  });
  // Shooting star and far hills.
  line(ctx, 120, 58, 176, 34, "rgba(255,255,255,.85)", 3);
  line(ctx, 128, 64, 168, 46, "rgba(170,220,255,.5)", 2);
  circle(ctx, 118, 59, 3.6, "#ffffff");
  poly(ctx, [[0, 300], [110, 252], [250, 292], [400, 248], [520, 290], [600, 262], [600, 450], [0, 450]], "#1c3a4a");
  poly(ctx, [[0, 344], [160, 306], [340, 340], [600, 312], [600, 450], [0, 450]], "#17352e");
  // Observatory: stone base, copper dome, open slit.
  rect(ctx, 112, 262, 216, 104, "#d8cbb2");
  for (let y = 282; y < 360; y += 22) line(ctx, 112, y, 328, y, "rgba(120,100,80,.35)", 2);
  rect(ctx, 104, 254, 232, 14, "#8c7a5e");
  ctx.fillStyle = "#3f8c8a";
  ctx.beginPath(); ctx.arc(220, 258, 104, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(20,60,64,.5)"; ctx.lineWidth = 3;
  for (const r of [78, 50]) { ctx.beginPath(); ctx.arc(220, 258, r, Math.PI, 0); ctx.stroke(); }
  ellipse(ctx, 176, 196, 34, 16, "rgba(255,255,255,.16)", -0.6);
  poly(ctx, [[238, 160], [268, 168], [252, 258], [224, 258]], "#14224a");
  // Telescope poking through the slit; its band recolours in B.
  ctx.save();
  ctx.translate(252, 208); ctx.rotate(0.62);
  roundRect(ctx, -12, -108, 24, 118, 9, "#e8ecf8");
  rect(ctx, -12, -108, 24, 17, b ? "#e4574f" : "#ffc857");
  rect(ctx, -15, -92, 30, 8, "#7a86a8");
  roundRect(ctx, -8, 4, 16, 26, 5, "#5a6b8c");
  ctx.restore();
  line(ctx, 252, 224, 228, 268, "#3a2c50", 7);
  line(ctx, 252, 224, 278, 268, "#3a2c50", 7);
  // Rocket weather vane on the dome; it points the other way in B.
  line(ctx, 140, 196, 140, 158, "#d8cbb2", 3.4);
  const dir = b ? -1 : 1;
  poly(ctx, [[140, 148], [140 + 26 * dir, 156], [140, 164]], "#e4574f");
  circle(ctx, 140 + 9 * dir, 156, 3.4, "#fff7e8");
  // Door and windows; the round dome window goes dark in B.
  roundRect(ctx, 198, 306, 44, 60, 18, "#5c4632");
  circle(ctx, 232, 338, 4, "#ffc857");
  windowPane(ctx, 132, 292, 26, 34, true, "#8c7a5e");
  windowPane(ctx, 282, 292, 26, 34, true, "#8c7a5e");
  circle(ctx, 176, 232, 17, "#8c7a5e");
  circle(ctx, 176, 232, 13, b ? "#33415e" : "#ffd97a");
  if (!b) glow(ctx, 176, 232, 34, "rgba(255,205,105,.55)");
  line(ctx, 176, 219, 176, 245, "#8c7a5e", 3);
  line(ctx, 163, 232, 189, 232, "#8c7a5e", 3);
  // Trees, bushes and the owl.
  tree(ctx, 52, 366, 1.12, "#1f5a44");
  tree(ctx, 516, 372, 1.28, "#1f5a44");
  line(ctx, 500, 300, 452, 282, "#4b3226", 9);
  owl(ctx, 470, 252, !b); // the heart on its chest vanishes in B
  for (const [x, y, r] of [[92, 372, 30], [352, 366, 34], [430, 380, 26], [566, 384, 32]]) {
    circle(ctx, x, y, r, "#22604a");
    circle(ctx, x - r * 0.5, y + 6, r * 0.7, "#1c5240");
    circle(ctx, x + r * 0.5, y + 6, r * 0.7, "#27755a");
  }
  // Fireflies; B has one extra bright one by the bushes.
  const fireflies = [[96, 300], [150, 332], [330, 300], [402, 282], [448, 322], [548, 300], [64, 262], [382, 344]];
  for (const [x, y] of fireflies) { glow(ctx, x, y, 13, "rgba(255,240,160,.65)"); circle(ctx, x, y, 2.6, "#fff3b0"); }
  if (b) { glow(ctx, 356, 322, 20, "rgba(255,240,160,.85)"); circle(ctx, 356, 322, 4, "#fff3b0"); }
  // Winding path with three lamps; the middle lamp recolours.
  poly(ctx, [[330, 450], [392, 450], [408, 392], [452, 366], [428, 352], [382, 386]], "#c9b48c");
  for (let i = 0; i < 6; i++) ellipse(ctx, 366 + i * 9, 434 - i * 13, 15, 6, "rgba(140,116,84,.55)");
  const lamps = [[356, 398, "#ffb35c"], [420, 356, b ? "#7ae0cf" : "#ffb35c"], [472, 330, "#ffb35c"]];
  for (const [x, y, color] of lamps) {
    line(ctx, x, y + 18, x, y + 52, "#2c2450", 5);
    lantern(ctx, x, y, color, 0.95);
  }
  // Bench with a forgotten book that changes colour.
  rect(ctx, 448, 382, 104, 9, "#8c5a3a");
  rect(ctx, 448, 362, 104, 8, "#8c5a3a");
  rect(ctx, 456, 370, 8, 34, "#5c3a26"); rect(ctx, 536, 370, 8, 34, "#5c3a26");
  roundRect(ctx, 482, 368, 34, 14, 3, b ? "#2fbfae" : "#c92a42");
  rect(ctx, 497, 368, 3, 14, "#fff7e8");
  // Pond with lily pads; the pink lily blooms only in A.
  ellipse(ctx, 158, 408, 138, 36, "#1d4a6e");
  ellipse(ctx, 158, 402, 124, 29, "#25608c");
  for (let i = 0; i < 8; i++) roundRect(ctx, 66 + i * 26, 398 + (i % 3) * 9, 18, 3, 1.5, "rgba(190,230,255,.45)");
  ellipse(ctx, 96, 404, 21, 8, "#2f8c5a");
  ellipse(ctx, 196, 416, 25, 9, "#27754e");
  ellipse(ctx, 238, 398, 16, 7, "#2f8c5a");
  if (!b) {
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * Math.PI * 2 - Math.PI / 2;
      ellipse(ctx, 150 + Math.cos(a) * 9, 404 + Math.sin(a) * 6, 7, 5, "#ff8fab", a);
    }
    circle(ctx, 150, 404, 5, "#ffc857");
  }
  // Foreground tulips; one changes colour.
  const tulips = [[36, "#e4574f"], [64, "#ffc857"], [92, b ? "#7a86d8" : "#ff8fab"], [300, "#ff8fab"], [330, "#e4574f"], [566, "#ffc857"], [588, "#e4574f"]];
  for (const [x, color] of tulips) tulip(ctx, x, 448, color);
  for (let i = 0; i < 46; i++) {
    const x = (i * 53) % 600, y = 420 + (i * 17) % 28;
    line(ctx, x, y + 12, x + 3, y, "rgba(63,180,120,.6)", 2);
  }
}
