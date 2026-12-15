// Level 2 picture: The Corner Bakery. Variant 1 changes the clock, one
// jam jar, the cake cherries, the cat's collar, the middle lamp, the
// plant's flower, one loaf and a word on the chalk menu.
import { cat, circle, ellipse, glow, line, poly, rect, roundRect, text, windowPane } from "./paint.js";

function loaf(ctx, x, y, s, crust = "#d99a55") {
  ellipse(ctx, x, y, 27 * s, 15 * s, crust);
  ellipse(ctx, x, y - 5 * s, 22 * s, 11 * s, "#eab877");
  for (const dx of [-13, 0, 13]) {
    line(ctx, x + dx * s - 4 * s, y - 12 * s, x + dx * s + 4 * s, y - 5 * s, "#b5763a", 2.4 * s);
  }
}

function jar(ctx, x, y, fill) {
  roundRect(ctx, x - 15, y - 24, 30, 42, 7, "rgba(240,248,255,.55)");
  roundRect(ctx, x - 12, y - 12, 24, 27, 5, fill);
  rect(ctx, x - 16, y - 31, 32, 9, "#8c5a3a");
  ellipse(ctx, x - 6, y - 2, 3.4, 9, "rgba(255,255,255,.5)");
}

function hangingLamp(ctx, x, shade) {
  line(ctx, x, 0, x, 34, "#5c4632", 3);
  glow(ctx, x, 62, 52, "rgba(255,214,140,.5)");
  poly(ctx, [[x - 30, 62], [x - 13, 34], [x + 13, 34], [x + 30, 62]], shade);
  circle(ctx, x, 63, 8, "#ffe9b0");
}

export function drawBakery(ctx, variant) {
  const b = variant === 1;
  // Warm striped wallpaper and tiled floor.
  rect(ctx, 0, 0, 600, 450, "#f6dfba");
  for (let x = 0; x < 600; x += 44) rect(ctx, x, 0, 20, 338, "rgba(232,164,110,.28)");
  for (let i = 0; i < 70; i++) circle(ctx, (i * 83) % 600, (i * 47) % 320 + 12, 2.2, "rgba(190,120,80,.3)");
  rect(ctx, 0, 338, 600, 112, "#b5765a");
  for (let x = 0; x < 600; x += 60) line(ctx, x, 338, x - 26, 450, "rgba(90,50,36,.4)", 3);
  line(ctx, 0, 382, 600, 382, "rgba(90,50,36,.4)", 3);
  // Bunting across the top.
  ctx.strokeStyle = "#8c5a3a"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, 14); ctx.quadraticCurveTo(300, 58, 600, 14); ctx.stroke();
  const flagColors = ["#e4574f", "#ffc857", "#3fbfae", "#7a86d8", "#ff8fab"];
  for (let i = 0; i < 11; i++) {
    const x = 34 + i * 53, y = 22 + Math.sin(i / 10 * Math.PI) * 20;
    poly(ctx, [[x - 13, y], [x + 13, y], [x, y + 26]], flagColors[i % flagColors.length]);
  }
  hangingLamp(ctx, 118, "#e4574f");
  hangingLamp(ctx, 300, b ? "#3fbfae" : "#e4574f"); // middle shade recolours
  hangingLamp(ctx, 482, "#e4574f");
  // Street window with awning and a cat silhouette outside.
  roundRect(ctx, 30, 76, 158, 178, 10, "#6b4230");
  const dusk = ctx.createLinearGradient(0, 84, 0, 246);
  dusk.addColorStop(0, "#4a4478"); dusk.addColorStop(1, "#e88a5c");
  ctx.fillStyle = dusk; ctx.fillRect(40, 86, 138, 158);
  circle(ctx, 146, 112, 15, "#ffedb8");
  poly(ctx, [[40, 244], [40, 196], [82, 172], [122, 196], [122, 244]], "#382c5c");
  poly(ctx, [[112, 244], [112, 206], [146, 188], [178, 206], [178, 244]], "#2c2450");
  windowPane(ctx, 58, 204, 16, 20, true);
  windowPane(ctx, 132, 212, 15, 19, true);
  line(ctx, 109, 86, 109, 244, "#6b4230", 6);
  line(ctx, 40, 164, 178, 164, "#6b4230", 5);
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[26 + i * 28, 76], [54 + i * 28, 76], [48 + i * 28, 98], [32 + i * 28, 98]], i % 2 ? "#fff1d6" : "#e4574f");
  }
  roundRect(ctx, 66, 122, 76, 30, 8, "#2c2450");
  text(ctx, "OPEN", 104, 138, 19, "#ffd97a");
  // Wall clock: four o'clock in A, seven in B.
  circle(ctx, 252, 104, 37, "#6b4230");
  circle(ctx, 252, 104, 31, "#fff7e8");
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    circle(ctx, 252 + Math.sin(a) * 25, 104 - Math.cos(a) * 25, i % 3 ? 1.8 : 3, "#6b4230");
  }
  line(ctx, 252, 104, 252, 84, "#3a2c50", 4);
  const hourAngle = (b ? 7 : 4) / 12 * Math.PI * 2;
  line(ctx, 252, 104, 252 + Math.sin(hourAngle) * 17, 104 - Math.cos(hourAngle) * 17, "#e4574f", 5);
  circle(ctx, 252, 104, 4, "#3a2c50");
  // Chalk menu; its first word changes.
  roundRect(ctx, 212, 150, 122, 98, 8, "#6b4230");
  roundRect(ctx, 220, 158, 106, 82, 5, "#33504a");
  text(ctx, b ? "SWEET" : "FRESH", 273, 175, 19, "#ffe6ae");
  text(ctx, "BUNS", 273, 196, 19, "#fff7e8");
  line(ctx, 240, 210, 306, 210, "rgba(255,247,232,.55)", 2);
  text(ctx, "plum tart · 4", 273, 223, 12.5, "#cfe8dd", "center", 600);
  text(ctx, "rye loaf · 6", 273, 237, 12.5, "#cfe8dd", "center", 600);
  // Shelves of jars and loaves on the right wall.
  rect(ctx, 356, 140, 222, 9, "#8c5a3a");
  rect(ctx, 366, 149, 10, 18, "#6b4230"); rect(ctx, 552, 149, 10, 18, "#6b4230");
  jar(ctx, 388, 122, "#c94f6d");
  jar(ctx, 434, 122, "#e8a13c");
  jar(ctx, 480, 122, b ? "#2fbfae" : "#c94f6d"); // one jam jar changes flavour
  jar(ctx, 526, 122, "#7a4a8c");
  rect(ctx, 356, 222, 222, 9, "#8c5a3a");
  rect(ctx, 366, 231, 10, 18, "#6b4230"); rect(ctx, 552, 231, 10, 18, "#6b4230");
  loaf(ctx, 392, 206, 1);
  loaf(ctx, 452, 206, 1, "#c98548");
  loaf(ctx, 512, 206, 1);
  // A lower bread shelf under the menu gains a loaf in B.
  rect(ctx, 196, 296, 150, 8, "#8c5a3a");
  loaf(ctx, 228, 282, 0.88);
  loaf(ctx, 282, 282, 0.88, "#c98548");
  if (b) loaf(ctx, 330, 282, 0.8);
  // Counter with panelled front.
  rect(ctx, 0, 330, 600, 18, "#8c5a3a");
  rect(ctx, 0, 348, 600, 102, "#a8665c");
  for (let x = 26; x < 600; x += 112) roundRect(ctx, x, 362, 86, 66, 8, "rgba(90,44,40,.35)");
  rect(ctx, 0, 330, 600, 5, "#c98548");
  // Potted plant; its pink flower is gone in B.
  poly(ctx, [[72, 330], [80, 298], [112, 298], [120, 330]], "#c95f4a");
  rect(ctx, 76, 292, 40, 10, "#a84a38");
  for (const [x, y, r] of [[82, 278, -0.7], [96, 266, 0], [110, 278, 0.7], [88, 288, -0.35], [104, 288, 0.35]]) {
    ellipse(ctx, x, y, 8, 17, "#3f8c5a", r);
  }
  if (!b) {
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * Math.PI * 2;
      circle(ctx, 96 + Math.cos(a) * 8, 258 + Math.sin(a) * 8, 6.5, "#ff8fab");
    }
    circle(ctx, 96, 258, 5, "#ffc857");
  }
  // Basket of croissants.
  poly(ctx, [[150, 330], [160, 300], [222, 300], [232, 330]], "#b5763a");
  for (let x = 162; x < 224; x += 15) line(ctx, x, 302, x - 4, 328, "rgba(90,50,26,.5)", 3);
  for (const [x, y] of [[172, 298], [196, 292], [216, 300]]) {
    ellipse(ctx, x, y, 17, 10, "#e0a458", -0.25);
    ellipse(ctx, x, y - 3, 10, 6, "#f0c078", -0.25);
  }
  // Layer cake on a stand; B is missing a cherry.
  line(ctx, 286, 330, 286, 306, "#7a86a8", 6);
  ellipse(ctx, 286, 332, 34, 7, "#7a86a8");
  ellipse(ctx, 286, 306, 52, 10, "#e8ecf8");
  roundRect(ctx, 244, 272, 84, 32, 7, "#ff8fab");
  roundRect(ctx, 254, 246, 64, 28, 7, "#fff1d6");
  for (let x = 252; x <= 320; x += 17) circle(ctx, x, 274, 7, "#fff7e8");
  circle(ctx, 268, 242, 8, "#c92a42"); line(ctx, 268, 236, 274, 226, "#3f8c5a", 2.4);
  circle(ctx, 290, 238, 8, "#c92a42"); line(ctx, 290, 232, 296, 222, "#3f8c5a", 2.4);
  if (!b) { circle(ctx, 310, 244, 8, "#c92a42"); line(ctx, 310, 238, 316, 228, "#3f8c5a", 2.4); }
  // Teapot and cups.
  ellipse(ctx, 398, 306, 34, 25, "#3fbfae");
  poly(ctx, [[366, 300], [344, 286], [362, 282], [374, 294]], "#2f9c8e");
  ctx.strokeStyle = "#2f9c8e"; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(434, 302, 15, -1.2, 1.2); ctx.stroke();
  ellipse(ctx, 398, 283, 15, 7, "#2f9c8e");
  circle(ctx, 398, 275, 6, "#ffc857");
  roundRect(ctx, 448, 312, 30, 18, 5, "#fff7e8");
  rect(ctx, 448, 318, 30, 5, "#e4574f");
  // The bakery cat, collar recoloured in B.
  cat(ctx, 516, 314, 1.05, "#e8935c", b ? "#3fbfae" : "#c92a42");
  circle(ctx, 540, 322, 5, "#ffc857");
}
