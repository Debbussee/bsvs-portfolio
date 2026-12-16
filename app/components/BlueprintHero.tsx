"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BP_INK,
  BP_INK_FAINT,
  BP_INK_SOFT,
  BP_PAPER_FILL,
  BP_WELL_FILL,
  drawBalloon,
  drawBlueprintGrid,
  drawDimensionLine,
  drawEllipseProgress,
  drawLineProgress,
  resizeCanvasToDisplaySize,
} from "./BlueprintCanvasUtils";
import { stopBlueprintSound, toggleBlueprintSound } from "./BlueprintAudio";

function easeOutCubic(t: number) {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export default function BlueprintHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const draftTimeRef = useRef(0);
  const isExplodedRef = useRef(false);
  const [isExploded, setIsExploded] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    draftTimeRef.current = prefersReducedMotion ? 5.0 : 0;

    let heroInView = true;
    let animId: number | null = null;
    let lastTime: number | null = null;
    let explodeFactor = 0;
    let escapementAngle = 0;
    let escapementTimer = 0;

    const layerProg = (time: number, start: number, duration: number) => {
      if (prefersReducedMotion) return 1;
      return easeOutCubic((time - start) / duration);
    };

    const drawDashedProjection = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      alpha: number
    ) => {
      if (alpha <= 0.02) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 1.05;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      // Endpoint target ticks
      ctx.setLineDash([]);
      ctx.fillStyle = BP_INK;
      ctx.beginPath();
      ctx.arc(x2, y2, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const draw = (now: number) => {
      if (!heroInView) return;
      animId = requestAnimationFrame(draw);

      const dt =
        lastTime === null
          ? 0
          : Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;

      if (!prefersReducedMotion) {
        draftTimeRef.current = Math.min(6.0, draftTimeRef.current + dt);
        const targetExplode = isExplodedRef.current ? 1 : 0;
        explodeFactor +=
          (targetExplode - explodeFactor) * Math.min(1, dt * 6.0);

        escapementTimer += dt;
        if (escapementTimer >= 0.35) {
          escapementTimer -= 0.35;
          escapementAngle += (Math.PI * 2) / 48;
        }
      } else {
        explodeFactor = isExplodedRef.current ? 1 : 0;
      }

      const dims = resizeCanvasToDisplaySize(canvas);
      const w = dims.w;
      const h = dims.h;
      const draftTime = draftTimeRef.current;
      const ef = explodeFactor;

      ctx.save();
      ctx.scale(dims.dpr, dims.dpr);
      ctx.clearRect(0, 0, w, h);

      drawBlueprintGrid(ctx, w, h, 36);

      // Column grid indices along top border
      ctx.font = '700 10.5px "B612 Mono", monospace';
      ctx.fillStyle = "rgba(231, 240, 249, 0.65)";
      const cols = ["A", "B", "C", "D", "E", "F"];
      for (let i = 0; i < cols.length; i++) {
        ctx.fillText(cols[i], ((i + 0.5) / cols.length) * w, 18);
      }

      const isDesktop = w >= 900;

      // Scaled up ~40% vs prior 136px desktop / 82px mobile, while maintaining clean headline & FIG plate clearance
      const cx = isDesktop ? w * 0.72 : w * 0.5;
      const cy = isDesktop ? h * 0.515 : h - 275;
      const assembledR = isDesktop
        ? Math.min(w * 0.145, h * 0.255, 178)
        : Math.min(w * 0.245, 88);

      // Gentle radial compensation during ~2.4x multi-axis explosion keeps all exploded parts clear of text & FIG plate
      const ringScale = 1 - (isDesktop ? 0.14 : 0.16) * ef;
      const baseR = assembledR * (1 - 0.08 * ef);

      // Multi-axis engineering explosion offsets (~2.4x axial span relative to prior 48mm single-axis shift)
      const backOrbitDx = ef * assembledR * (isDesktop ? 0.48 : 0.38);
      const backOrbitDy = ef * -assembledR * (isDesktop ? 0.28 : 0.24);

      const escDx = ef * -assembledR * (isDesktop ? 0.44 : 0.36);
      const escDy = ef * assembledR * (isDesktop ? 0.24 : 0.22);

      const meridianDx = ef * -assembledR * (isDesktop ? 0.28 : 0.22);
      const meridianDy = ef * -assembledR * (isDesktop ? 0.20 : 0.18);

      const wedgeDx = ef * assembledR * (isDesktop ? 0.36 : 0.3);
      const wedgeDy = ef * -assembledR * (isDesktop ? 0.32 : 0.26);

      const frontOrbitDx = ef * assembledR * (isDesktop ? 0.5 : 0.38);
      const frontOrbitDy = ef * assembledR * (isDesktop ? 0.32 : 0.26);

      const rRing1X = baseR * 1.48 * ringScale;
      const rRing1Y = baseR * 0.58 * ringScale;
      const rRing2X = baseR * 1.68 * ringScale;
      const rRing2Y = baseR * 0.72 * ringScale;

      // --- LAYER 1: DATUM CENTRE LINES & MULTI-AXIS PROJECTION AXES ---
      const pCenter = layerProg(draftTime, 0.0, 0.55);
      ctx.save();
      ctx.strokeStyle = BP_INK_SOFT;
      ctx.lineWidth = 1.05;
      ctx.setLineDash([20, 6, 4, 6]);
      drawLineProgress(
        ctx,
        cx - assembledR * (isDesktop ? 1.8 : 1.55),
        cy,
        cx + assembledR * (isDesktop ? 1.75 : 1.55),
        cy,
        pCenter,
        true
      );
      drawLineProgress(
        ctx,
        cx,
        cy - assembledR * (isDesktop ? 1.5 : 1.35),
        cx,
        cy + assembledR * (isDesktop ? 1.5 : 1.35),
        pCenter,
        false
      );

      // Multi-axis oblique projection guidelines when exploded
      if (ef > 0.02) {
        ctx.strokeStyle = "rgba(231, 240, 249, 0.55)";
        ctx.lineWidth = 1.0;
        ctx.setLineDash([12, 5, 3, 5]);
        // Primary 30-deg oblique axis
        ctx.beginPath();
        ctx.moveTo(cx - assembledR * 1.25, cy + assembledR * 0.72);
        ctx.lineTo(cx + assembledR * 1.35, cy - assembledR * 0.78);
        // Cross axial axis
        ctx.moveTo(cx - assembledR * 1.05, cy - assembledR * 0.68);
        ctx.lineTo(cx + assembledR * 1.25, cy + assembledR * 0.8);
        ctx.stroke();
      }
      ctx.restore();

      // Dashed projection lines connecting exploded sub-assemblies back to datum (cx, cy)
      if (ef > 0.02) {
        const projAlpha = Math.min(0.9, ef * 1.15);
        drawDashedProjection(cx, cy, cx + backOrbitDx, cy + backOrbitDy, projAlpha);
        drawDashedProjection(cx, cy, cx + escDx, cy + escDy, projAlpha);
        drawDashedProjection(cx, cy, cx + meridianDx, cy + meridianDy, projAlpha);
        drawDashedProjection(cx, cy, cx + frontOrbitDx, cy + frontOrbitDy, projAlpha);
      }

      // --- LAYER 2: OUTER ORBITAL TRACK & ESCAPEMENT RING ---
      const pRings = layerProg(draftTime, 0.45, 0.8);

      // Back tilted orbital track (shifts upper-right along oblique axis)
      ctx.save();
      ctx.strokeStyle = BP_INK_SOFT;
      ctx.lineWidth = 1.45;
      drawEllipseProgress(
        ctx,
        cx + backOrbitDx,
        cy + backOrbitDy,
        rRing2X,
        rRing2Y,
        -0.34,
        pRings,
        false
      );
      ctx.restore();

      // Escapement 48-tick calibration ring (shifts lower-left along opposing oblique axis)
      if (pRings > 0.35) {
        const tickAlpha = Math.min(1, (pRings - 0.35) / 0.65);
        ctx.save();
        ctx.globalAlpha = tickAlpha;
        ctx.strokeStyle = BP_INK_SOFT;
        ctx.lineWidth = 1.1;
        const gearR = baseR * 1.18 * ringScale;
        const gx = cx + escDx;
        const gy = cy + escDy;

        if (ef > 0.05) {
          ctx.beginPath();
          ctx.strokeStyle = BP_INK_FAINT;
          ctx.arc(gx, gy, gearR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = BP_INK_SOFT;
        }

        for (let i = 0; i < 48; i++) {
          const a = (i / 48) * Math.PI * 2 + escapementAngle;
          const len = i % 6 === 0 ? 12 : 5.5;
          ctx.beginPath();
          ctx.moveTo(gx + Math.cos(a) * gearR, gy + Math.sin(a) * gearR);
          ctx.lineTo(
            gx + Math.cos(a) * (gearR + len),
            gy + Math.sin(a) * (gearR + len)
          );
          ctx.stroke();
        }
        ctx.restore();
      }

      // --- LAYER 3: PLANETARY CORE OUTLINE + PAINTER'S ORDER FILL ---
      const pCore = layerProg(draftTime, 0.85, 0.7);
      if (pCore > 0) {
        if (pCore > 0.65) {
          ctx.save();
          ctx.fillStyle = BP_PAPER_FILL;
          ctx.beginPath();
          ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.save();
        ctx.strokeStyle = BP_INK;
        ctx.lineWidth = 2.8;
        drawEllipseProgress(ctx, cx, cy, baseR, baseR, 0, pCore, true);
        ctx.restore();

        // Datum reticle at core center when exploded
        if (ef > 0.05) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, ef * 1.3);
          ctx.strokeStyle = BP_INK;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(cx, cy, 8, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = BP_INK;
          ctx.beginPath();
          ctx.arc(cx, cy, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // --- LAYER 4: MERIDIAN RINGS (SEPARABLE) + PULL-OUT CUTAWAY SECTION WEDGE ---
      const pDetail = layerProg(draftTime, 1.35, 0.7);
      if (pDetail > 0) {
        // Hidden interior core bore anchored at datum
        ctx.save();
        ctx.strokeStyle = BP_INK_SOFT;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([5, 4]);
        drawEllipseProgress(
          ctx,
          cx,
          cy,
          baseR * 0.42,
          baseR * 0.42,
          0,
          pDetail,
          false
        );
        ctx.restore();

        // Separable meridian & latitude wireframe rings (translate upper-left on explode)
        const mx = cx + meridianDx;
        const my = cy + meridianDy;
        ctx.save();
        ctx.strokeStyle = ef > 0.1 ? BP_INK : BP_INK_SOFT;
        ctx.lineWidth = 1.3;
        drawEllipseProgress(ctx, mx, my, baseR * 0.46, baseR, 0, pDetail, false);
        drawEllipseProgress(ctx, mx, my, baseR, baseR * 0.34, 0, pDetail, false);
        ctx.restore();

        // Cutaway hatched quadrant wedge (pulls out radially upper-right when exploded!)
        const wx = cx + wedgeDx;
        const wy = cy + wedgeDy;
        if (ef > 0.03) {
          drawDashedProjection(cx, cy - baseR, wx, wy - baseR, ef * 0.85);
          drawDashedProjection(cx + baseR, cy, wx + baseR, wy, ef * 0.85);
          drawDashedProjection(cx, cy, wx, wy, ef * 0.85);
        }

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.arc(wx, wy, baseR * 0.96, -Math.PI * 0.5, 0);
        ctx.closePath();
        if (ef > 0.02) {
          ctx.fillStyle = "rgba(18, 40, 85, 0.92)";
          ctx.fill();
        }
        ctx.save();
        ctx.clip();
        ctx.strokeStyle = "rgba(240, 246, 252, 0.48)";
        ctx.lineWidth = 1.0;
        const maxSpan = baseR * 2.2 * pDetail;
        for (let d = -baseR; d < maxSpan; d += 9) {
          ctx.beginPath();
          ctx.moveTo(wx + d, wy - baseR);
          ctx.lineTo(wx + d - baseR, wy);
          ctx.stroke();
        }
        ctx.restore();

        // Crisp section outline on cutaway wedge
        ctx.strokeStyle = BP_INK;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx, wy - baseR * 0.96);
        ctx.arc(wx, wy, baseR * 0.96, -Math.PI * 0.5, 0);
        ctx.lineTo(wx, wy);
        ctx.stroke();
        ctx.restore();
      }

      // --- FOREGROUND PRIMARY ORBIT TRACK + CARRIAGE NODE ---
      if (pRings > 0) {
        const fx = cx + frontOrbitDx;
        const fy = cy + frontOrbitDy;
        ctx.save();
        ctx.strokeStyle = BP_INK;
        ctx.lineWidth = 2.1;
        drawEllipseProgress(ctx, fx, fy, rRing1X, rRing1Y, 0.24, pRings, true);

        const nodeA = escapementAngle * 1.5 + 0.55;
        const lx = Math.cos(nodeA) * rRing1X;
        const ly = Math.sin(nodeA) * rRing1Y;
        const cosR = Math.cos(0.24);
        const sinR = Math.sin(0.24);
        const nx = fx + lx * cosR - ly * sinR;
        const ny = fy + lx * sinR + ly * cosR;

        ctx.fillStyle = BP_WELL_FILL;
        ctx.strokeStyle = BP_INK;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(nx, ny, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = BP_INK;
        ctx.beginPath();
        ctx.arc(nx, ny, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // --- LAYER 5: LIVE-UPDATING DIMENSION READOUTS ---
      const pDim = layerProg(draftTime, 1.9, 0.55);
      if (pDim > 0) {
        const dimSpanL = cx - baseR - ef * assembledR * (isDesktop ? 0.36 : 0.26);
        const dimSpanR = cx + baseR + ef * assembledR * (isDesktop ? 0.42 : 0.26);
        const dimY = isDesktop ? cy + assembledR + 48 : cy + assembledR + 42;

        ctx.save();
        ctx.globalAlpha = pDim * 0.85;
        ctx.strokeStyle = BP_INK;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(dimSpanL, cy + 16);
        ctx.lineTo(dimSpanL, dimY + 8);
        ctx.moveTo(dimSpanR, cy + 16);
        ctx.lineTo(dimSpanR, dimY + 8);
        ctx.stroke();
        ctx.restore();

        const diamVal = (296.0 + ef * 114.4).toFixed(1);
        drawDimensionLine(
          ctx,
          dimSpanL,
          dimY,
          dimSpanR,
          dimY,
          `Ø ${diamVal} MM`,
          pDim
        );

        if (isDesktop) {
          const sepMm = (ef * 115.2).toFixed(1);
          const sepLabel =
            ef > 0.05
              ? `AXIAL SEP. ${sepMm} MM (2.4x)`
              : "DATUM LOCK 0.00 MM";
          drawDimensionLine(
            ctx,
            cx - assembledR * 1.48,
            cy - assembledR * 1.14,
            cx - assembledR * 0.08,
            cy - assembledR * 1.14,
            sepLabel,
            pDim
          );
        }
      }

      // --- LAYER 6: HIGH-CONTRAST BALLOONS & CALLOUT LEADERS (DESKTOP) ---
      const pBall = layerProg(draftTime, 2.25, 0.6);
      if (pBall > 0 && isDesktop) {
        drawBalloon(
          ctx,
          cx + wedgeDx + baseR * 0.45,
          cy + wedgeDy - baseR * 0.48,
          Math.min(w - 155, cx + assembledR * 1.18),
          Math.max(106, cy - assembledR * 1.02),
          "01",
          "Sectioned core",
          pBall
        );
        drawBalloon(
          ctx,
          cx + frontOrbitDx + rRing1X * 0.72,
          cy + frontOrbitDy + rRing1Y * 0.42,
          Math.min(w - 190, cx + assembledR * 1.08),
          Math.min(h - 92, cy + assembledR * 1.04),
          "02",
          "Orbital track",
          pBall
        );
        drawBalloon(
          ctx,
          cx + escDx - baseR * 0.82,
          cy + escDy + baseR * 0.18,
          Math.max(w * 0.54, cx - assembledR * 1.38),
          Math.min(h - 102, cy + assembledR * 0.82),
          "03",
          "Escapement ring",
          pBall
        );
      }

      // --- TOP-RIGHT HIGH-CONTRAST FIGURE DESIGNATION PLATE ---
      if (isDesktop) {
        ctx.save();
        ctx.globalAlpha = Math.max(0.88, pDim);
        const figLabel =
          ef > 0.35
            ? "FIG. 1B  /  THM_10 EXPLODED OBLIQUE (2.4x)"
            : "FIG. 1A  /  THM_10 ORBITAL ASSEMBLY";
        const subLabel = "All tolerances verified before render pass";

        ctx.font = '700 12px "B612 Mono", monospace';
        const w1 = ctx.measureText(figLabel).width;
        ctx.font = '13px "Architects Daughter", cursive';
        const w2 = ctx.measureText(subLabel).width;
        const boxW = Math.max(w1, w2) + 28;
        const boxH = 52;
        const boxX = w - 24 - boxW;
        const boxY = 24;

        ctx.fillStyle = "rgba(10, 22, 48, 0.88)";
        ctx.fillRect(boxX, boxY, boxW, boxH);
        ctx.strokeStyle = "rgba(231, 240, 249, 0.56)";
        ctx.lineWidth = 1.1;
        ctx.strokeRect(boxX, boxY, boxW, boxH);

        ctx.font = '700 12px "B612 Mono", monospace';
        ctx.fillStyle = BP_INK;
        ctx.textAlign = "right";
        ctx.textBaseline = "top";
        ctx.fillText(figLabel, w - 38, boxY + 10);

        ctx.font = '13px "Architects Daughter", cursive';
        ctx.fillStyle = "#E7F0F9";
        ctx.fillText(subLabel, w - 38, boxY + 29);
        ctx.restore();
      } else {
        // Compact mobile designation bar cleanly positioned between CTAs and orbital assembly
        ctx.save();
        ctx.globalAlpha = Math.max(0.9, pDim);
        const mobFig =
          ef > 0.35
            ? "FIG. 1B / EXPLODED OBLIQUE (2.4x)"
            : "FIG. 1A / THM_10 ORBITAL ASSEMBLY";
        ctx.font = '700 11px "B612 Mono", monospace';
        const tw = ctx.measureText(mobFig).width + 20;
        const bx = (w - tw) / 2;
        const by = cy - assembledR - 58;
        ctx.fillStyle = "rgba(10, 22, 48, 0.88)";
        ctx.fillRect(bx, by, tw, 24);
        ctx.strokeStyle = "rgba(231, 240, 249, 0.5)";
        ctx.lineWidth = 1;
        ctx.strokeRect(bx, by, tw, 24);
        ctx.fillStyle = BP_INK;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(mobFig, w / 2, by + 12);
        ctx.restore();
      }

      ctx.restore();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          heroInView = entry.isIntersecting;
          if (heroInView) {
            lastTime = null;
            if (!animId) {
              animId = requestAnimationFrame(draw);
            }
          } else if (animId) {
            cancelAnimationFrame(animId);
            animId = null;
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
    animId = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      if (animId) cancelAnimationFrame(animId);
      stopBlueprintSound();
    };
  }, []);

  const handleReplay = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    draftTimeRef.current = prefersReduced ? 5.0 : 0;
  };

  const handleExplodeToggle = () => {
    isExplodedRef.current = !isExplodedRef.current;
    setIsExploded(isExplodedRef.current);
  };

  const handleSoundToggle = () => {
    const active = toggleBlueprintSound();
    setSoundOn(active);
  };

  const handleScrollInspect = () => {
    const target = document.getElementById("audits");
    if (!target) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full min-h-[880px] lg:min-h-[720px] flex flex-col justify-between overflow-hidden"
    >
      {/* Full-Bleed 2D Blueprint Drafting Canvas */}
      <div className="absolute inset-0 w-full h-full z-0" aria-hidden="true">
        <canvas
          id="hero-blueprint-canvas"
          ref={canvasRef}
          className="block w-full h-full"
        />
      </div>

      {/* High-contrast Prussian-blue readability wash constrained strictly behind foreground copy so orbital assembly & callout 03 render at 100% luminance */}
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(17,38,80,0.95)_0%,rgba(19,43,92,0.82)_36%,rgba(19,43,92,0)_48%)] lg:bg-[linear-gradient(90deg,rgba(17,38,80,0.94)_0%,rgba(19,43,92,0.72)_30%,rgba(19,43,92,0)_43%)]"
        aria-hidden="true"
      />

      {/* Foreground Content — constrained to max-w-lg on desktop so exploded orbital rings never collide */}
      <div className="relative z-20 w-full px-5 sm:px-8 lg:px-12 pt-10 pb-[410px] lg:py-20 lg:my-auto">
        <div className="max-w-lg">
          <h1 className="type-hero">The Zero Mandate Engine</h1>
          <p className="font-mono-bp text-[15px] font-bold text-[var(--ink-white)] mt-4">
            Light as evidence. Shadow as structure.
          </p>
          <p className="type-body mt-4">
            Deterministic light transport, real contact geometry, and
            code-driven blocking engineered for cinema and interactive web.
          </p>
          <p className="font-mono-bp type-small text-[var(--ink-secondary)] mt-4">
            Dallas, TX · 32.7767° N, 96.7970° W · Studio Datum
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#audits"
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm bg-[var(--ink-white)] text-[var(--ink-on-light)] font-bold type-small hover:bg-white transition-colors duration-150"
            >
              Inspect Visual Audits
            </a>
            <Link
              href="/thezeromandate"
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm rule-strong bg-[#0E2046]/85 text-[var(--ink-white)] font-bold type-small hover:bg-[var(--ink-white)] hover:text-[var(--ink-on-light)] transition-colors duration-150"
            >
              Developer Hub
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Sheet Instrument Control Bar */}
      <div className="relative z-20 w-full rule-t bg-[#0D1E45]/92 backdrop-blur-sm">
        <div className="px-5 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-4 type-small">
          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            <button
              id="replay-draft-btn"
              type="button"
              onClick={handleReplay}
              className="text-[var(--ink-primary)] hover:text-white underline-offset-4 hover:underline transition-colors duration-150 py-1 cursor-pointer"
            >
              Replay draft
            </button>
            <button
              id="explode-view-btn"
              type="button"
              onClick={handleExplodeToggle}
              aria-pressed={isExploded}
              className="text-[var(--ink-primary)] hover:text-white underline-offset-4 hover:underline transition-colors duration-150 py-1 cursor-pointer"
            >
              {isExploded ? "Explode view: on" : "Explode view: off"}
            </button>
            <button
              id="sound-toggle-btn"
              type="button"
              onClick={handleSoundToggle}
              aria-pressed={soundOn}
              className="text-[var(--ink-primary)] hover:text-white underline-offset-4 hover:underline transition-colors duration-150 py-1 cursor-pointer"
            >
              {soundOn ? "Sound: on" : "Sound: off"}
            </button>
          </div>

          <button
            id="scroll-inspect-btn"
            type="button"
            onClick={handleScrollInspect}
            className="inline-flex items-center gap-2 text-[var(--ink-primary)] hover:text-white transition-colors duration-150 py-1 cursor-pointer"
          >
            <span>Scroll to inspect</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              aria-hidden="true"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <polyline points="19 12 12 19 5 12" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
