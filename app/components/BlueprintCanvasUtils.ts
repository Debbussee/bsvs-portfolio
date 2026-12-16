"use client";

export const BP_INK = "#F0F6FC";
export const BP_INK_SOFT = "rgba(231, 240, 249, 0.82)";
export const BP_INK_FAINT = "rgba(231, 240, 249, 0.34)";
export const BP_INK_GRID = "rgba(231, 240, 249, 0.09)";
export const BP_PAPER_FILL = "#16336B";
export const BP_WELL_FILL = "#0B1B3E";
export const BP_STAMP_RED = "#FF6B5B";

export function resizeCanvasToDisplaySize(canvas: HTMLCanvasElement) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.floor(rect.width * dpr));
  const h = Math.max(1, Math.floor(rect.height * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  return { w: rect.width, h: rect.height, dpr };
}

export function drawBlueprintGrid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  step: number
) {
  ctx.save();
  ctx.strokeStyle = BP_INK_GRID;
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawDraftingNib(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  alpha: number
) {
  if (alpha <= 0.02) return;
  ctx.save();
  const grad = ctx.createRadialGradient(x, y, 0.5, x, y, 10);
  grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
  grad.addColorStop(0.4, `rgba(231, 240, 249, ${alpha * 0.55})`);
  grad.addColorStop(1, "rgba(231, 240, 249, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(x, y, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawLineProgress(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  p: number,
  showNib: boolean
) {
  if (p <= 0) return;
  const clamped = Math.min(1, p);
  const ex = x1 + (x2 - x1) * clamped;
  const ey = y1 + (y2 - y1) * clamped;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(ex, ey);
  ctx.stroke();
  if (showNib && clamped > 0.01 && clamped < 0.99) {
    drawDraftingNib(ctx, ex, ey, 0.95);
  }
}

export function drawEllipseProgress(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  rot: number,
  p: number,
  showNib: boolean
) {
  if (p <= 0) return;
  const clamped = Math.min(1, p);
  const endAngle = clamped * Math.PI * 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, rot, 0, endAngle);
  ctx.stroke();
  if (showNib && clamped > 0.01 && clamped < 0.99) {
    const lx = Math.cos(endAngle) * rx;
    const ly = Math.sin(endAngle) * ry;
    const cosR = Math.cos(rot);
    const sinR = Math.sin(rot);
    const nx = cx + lx * cosR - ly * sinR;
    const ny = cy + lx * sinR + ly * cosR;
    drawDraftingNib(ctx, nx, ny, 0.95);
  }
}

export function drawDimensionLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  label: string,
  alpha: number
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = BP_INK;
  ctx.fillStyle = BP_INK;
  ctx.lineWidth = 1.25;

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  const angle = Math.atan2(y2 - y1, x2 - x1);
  const perp = angle + Math.PI / 2;
  const tick = 5.5;
  [
    [x1, y1],
    [x2, y2],
  ].forEach((pt) => {
    ctx.beginPath();
    ctx.moveTo(pt[0] - Math.cos(perp) * tick, pt[1] - Math.sin(perp) * tick);
    ctx.lineTo(pt[0] + Math.cos(perp) * tick, pt[1] + Math.sin(perp) * tick);
    ctx.stroke();
  });

  const mx = (x1 + x2) * 0.5;
  const my = (y1 + y2) * 0.5;
  ctx.font = '700 11.5px "B612 Mono", monospace';
  const tw = ctx.measureText(label).width + 14;
  ctx.fillStyle = BP_WELL_FILL;
  ctx.fillRect(mx - tw / 2, my - 10, tw, 20);
  ctx.strokeStyle = "rgba(231, 240, 249, 0.42)";
  ctx.lineWidth = 0.85;
  ctx.strokeRect(mx - tw / 2, my - 10, tw, 20);
  ctx.fillStyle = BP_INK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, mx, my);
  ctx.restore();
}

export function drawBalloon(
  ctx: CanvasRenderingContext2D,
  targetX: number,
  targetY: number,
  bx: number,
  by: number,
  num: string,
  caption: string,
  alpha: number
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = BP_INK;
  ctx.fillStyle = BP_INK;
  ctx.lineWidth = 1.35;

  ctx.beginPath();
  ctx.arc(targetX, targetY, 3, 0, Math.PI * 2);
  ctx.fill();

  const elbowX = bx + (targetX < bx ? -18 : 18);
  ctx.beginPath();
  ctx.moveTo(targetX, targetY);
  ctx.lineTo(elbowX, by);
  ctx.lineTo(bx, by);
  ctx.stroke();

  ctx.fillStyle = BP_WELL_FILL;
  ctx.beginPath();
  ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = BP_INK;
  ctx.font = '700 10.5px "B612 Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(num, bx, by + 0.5);

  if (caption) {
    ctx.font = '13px "Architects Daughter", cursive';
    const padX = 7;
    const textW = ctx.measureText(caption).width;
    const isRight = targetX < bx;
    const textX = bx + (isRight ? 18 : -18);
    const boxX = isRight ? textX - 4 : textX - textW - padX + 3;
    ctx.fillStyle = "rgba(11, 27, 62, 0.90)";
    ctx.fillRect(boxX, by - 10, textW + padX + 2, 20);
    ctx.fillStyle = BP_INK;
    ctx.textAlign = isRight ? "left" : "right";
    ctx.fillText(caption, textX, by + 1);
  }
  ctx.restore();
}
