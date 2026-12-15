// Small canvas painting helpers shared by every scene. Each scene file
// composes these primitives into its own picture; variant 0 paints
// Picture A and variant 1 paints Picture B with its changes applied.

export function skyGradient(ctx, stops, height = 450) {
  const g = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 600, height);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(255,220,150,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function stars(ctx, seed, count, maxY, color = "rgba(255,250,220,.9)") {
  let s = seed;
  const next = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  for (let i = 0; i < count; i++) {
    const x = next() * 600, y = next() * maxY, r = 0.8 + next() * 1.7;
    circle(ctx, x, y, r, color);
  }
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 34 * scale, 13 * scale, color);
  ellipse(ctx, x - 24 * scale, y + 4 * scale, 22 * scale, 10 * scale, color);
  ellipse(ctx, x + 26 * scale, y + 4 * scale, 24 * scale, 11 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 9 * scale, 20 * scale, 12 * scale, color);
}

export function lantern(ctx, x, y, body, scale = 1) {
  glow(ctx, x, y, 30 * scale, "rgba(255,196,96,.55)");
  ellipse(ctx, x, y, 11 * scale, 14 * scale, body);
  rect(ctx, x - 6 * scale, y - 17 * scale, 12 * scale, 4 * scale, "#6b3a1e");
  rect(ctx, x - 6 * scale, y + 13 * scale, 12 * scale, 4 * scale, "#6b3a1e");
  line(ctx, x, y - 17 * scale, x, y - 26 * scale, "rgba(40,26,40,.8)", 1.6);
  ellipse(ctx, x - 3 * scale, y - 3 * scale, 3.4 * scale, 6 * scale, "rgba(255,248,214,.85)");
}

export function windowPane(ctx, x, y, w, h, lit, frame = "#4a2f28") {
  roundRect(ctx, x - 3, y - 3, w + 6, h + 6, 4, frame);
  rect(ctx, x, y, w, h, lit ? "#ffd97a" : "#33415e");
  if (lit) glow(ctx, x + w / 2, y + h / 2, w * 1.15, "rgba(255,205,105,.5)");
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2.4);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2.4);
}

export function tree(ctx, x, y, scale, leaf, trunk = "#4b3226") {
  rect(ctx, x - 5 * scale, y - 52 * scale, 10 * scale, 54 * scale, trunk);
  circle(ctx, x, y - 78 * scale, 34 * scale, leaf);
  circle(ctx, x - 27 * scale, y - 56 * scale, 24 * scale, leaf);
  circle(ctx, x + 27 * scale, y - 56 * scale, 24 * scale, leaf);
  circle(ctx, x - 10 * scale, y - 88 * scale, 9 * scale, "rgba(255,255,255,.14)");
}

export function cat(ctx, x, y, scale, fur, collar) {
  ellipse(ctx, x, y, 26 * scale, 15 * scale, fur);                 // body
  circle(ctx, x + 24 * scale, y - 13 * scale, 13 * scale, fur);    // head
  poly(ctx, [[x + 14 * scale, y - 22 * scale], [x + 18 * scale, y - 34 * scale], [x + 24 * scale, y - 23 * scale]], fur);
  poly(ctx, [[x + 26 * scale, y - 24 * scale], [x + 33 * scale, y - 34 * scale], [x + 35 * scale, y - 20 * scale]], fur);
  ctx.strokeStyle = fur; ctx.lineWidth = 6 * scale; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 24 * scale, y - 2 * scale);
  ctx.quadraticCurveTo(x - 42 * scale, y - 16 * scale, x - 36 * scale, y - 30 * scale); ctx.stroke();
  circle(ctx, x + 29 * scale, y - 15 * scale, 1.8 * scale, "#26202e"); // eye
  line(ctx, x + 34 * scale, y - 9 * scale, x + 42 * scale, y - 10 * scale, "rgba(38,32,46,.6)", 1.2);
  if (collar) {
    ctx.strokeStyle = collar; ctx.lineWidth = 4.4 * scale;
    ctx.beginPath(); ctx.arc(x + 20 * scale, y - 6 * scale, 10 * scale, 0.35, 2.5); ctx.stroke();
  }
}

export function text(ctx, value, x, y, size, color, align = "center", weight = 800) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Avenir Next", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(value, x, y);
}
