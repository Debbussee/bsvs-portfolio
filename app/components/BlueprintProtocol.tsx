"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BP_INK,
  BP_INK_FAINT,
  BP_INK_SOFT,
  BP_PAPER_FILL,
  drawBalloon,
  drawBlueprintGrid,
  drawDimensionLine,
  resizeCanvasToDisplaySize,
} from "./BlueprintCanvasUtils";

type PlateKey = "causality" | "blocking" | "isolation";

interface PlateConfig {
  key: PlateKey;
  fig: string;
  title: string;
  body: string;
  sliderLabel: string;
  min: number;
  max: number;
  defaultVal: number;
  unit: string;
  toggleLabel: string;
  note: string;
}

const PILLARS: PlateConfig[] = [
  {
    key: "causality",
    fig: "FIG. 3A",
    title: "Protocol of Material Truth",
    body: "We do not generate images; we enforce physical constraints. The Zero Mandate strips away subjective aesthetic bloat, relying entirely on raw analog realism and absolute forensic truth. If the math fails, the render is rejected.",
    sliderLabel: "Key light azimuth",
    min: 15,
    max: 165,
    defaultVal: 38,
    unit: " deg",
    toggleLabel: "Toggle distance arcs",
    note: "Note 01: Contact plane tolerance locked to 0.00 mm. Shadow penumbra follows strict inverse-square distance law.",
  },
  {
    key: "blocking",
    fig: "FIG. 3B",
    title: "Precision is the Ultimate Luxury",
    body: "Our Visual Systems represent a commitment to deterministic output and absolute creative control. By utilizing Forensic Realism, we ensure that every texture, shadow, and material interaction aligns with a singular architectural intent. Engineered Visuals. Defined by precision.",
    sliderLabel: "Keyframe spline scrub",
    min: 0,
    max: 100,
    defaultVal: 42,
    unit: "%",
    toggleLabel: "Toggle alpha pass plane",
    note: "Note 02: Camera frustum tracks monolith center along cubic spline. Typography stays isolated on a clean vector layer.",
  },
  {
    key: "isolation",
    fig: "FIG. 3C",
    title: "Architectural Isolation",
    body: "The environment exists solely to anchor the subject. By utilizing absolute voids and a narrow depth of field, we strip away peripheral noise. This forces every bit of visual detail to concentrate on the physical mass and kinetic state of the subject, ensuring the viewer's focus remains entirely on the raw tactility of the geometry.",
    sliderLabel: "Camera yaw angle",
    min: -45,
    max: 45,
    defaultVal: 14,
    unit: " deg",
    toggleLabel: "Toggle proportion guides",
    note: "Note 03: Subject geometry remains locked across front, three-quarter, and profile orthographic elevations.",
  },
];

export default function BlueprintProtocol() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeKey, setActiveKey] = useState<PlateKey>("causality");
  const [param, setParam] = useState<number>(38);
  const [showOverlay, setShowOverlay] = useState<boolean>(true);
  const draggingRef = useRef(false);

  const activeConfig =
    PILLARS.find((p) => p.key === activeKey) ?? PILLARS[0];

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dims = resizeCanvasToDisplaySize(canvas);
    const w = dims.w;
    const h = dims.h;

    ctx.save();
    ctx.scale(dims.dpr, dims.dpr);
    ctx.clearRect(0, 0, w, h);

    drawBlueprintGrid(ctx, w, h, 28);

    if (activeKey === "causality") {
      const floorY = h * 0.76;
      const cx = w * 0.5;
      const monoW = Math.min(108, w * 0.2);
      const monoH = Math.min(136, h * 0.38);

      const rad = (param * Math.PI) / 180;
      const radius = Math.min(w, h) * 0.44;
      const lx = cx - Math.cos(rad) * radius;
      const ly = floorY - Math.sin(rad) * radius * 1.1 - 16;

      if (showOverlay) {
        ctx.save();
        ctx.strokeStyle = BP_INK_FAINT;
        ctx.setLineDash([4, 4]);
        [65, 130, 195, 260].forEach((r) => {
          ctx.beginPath();
          ctx.arc(lx, ly, r, 0, Math.PI * 2);
          ctx.stroke();
        });
        ctx.restore();
      }

      ctx.save();
      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w * 0.08, floorY);
      ctx.lineTo(w * 0.92, floorY);
      ctx.stroke();

      ctx.strokeStyle = BP_INK_FAINT;
      ctx.lineWidth = 1;
      for (let gx = w * 0.08; gx < w * 0.92; gx += 12) {
        ctx.beginPath();
        ctx.moveTo(gx, floorY);
        ctx.lineTo(gx - 8, floorY + 10);
        ctx.stroke();
      }
      ctx.restore();

      const shadowDir = Math.cos(rad);
      const shadowLen = shadowDir * monoH * 1.25;
      const shadowEnd =
        cx + (shadowDir >= 0 ? monoW * 0.5 + shadowLen : -monoW * 0.5 + shadowLen);
      const sLeft = Math.min(cx - monoW * 0.5, shadowEnd);
      const sRight = Math.max(cx + monoW * 0.5, shadowEnd);

      ctx.save();
      ctx.fillStyle = "rgba(8, 18, 38, 0.7)";
      ctx.fillRect(sLeft, floorY - 4, sRight - sLeft, 4);
      ctx.restore();

      ctx.save();
      ctx.fillStyle = BP_PAPER_FILL;
      ctx.fillRect(cx - monoW / 2, floorY - monoH, monoW, monoH);
      ctx.beginPath();
      ctx.rect(cx - monoW / 2, floorY - monoH, monoW, monoH);
      ctx.clip();
      ctx.strokeStyle = "rgba(231, 240, 249, 0.28)";
      ctx.lineWidth = 0.9;
      for (let d = -monoH; d < monoW + monoH; d += 10) {
        ctx.beginPath();
        ctx.moveTo(cx - monoW / 2 + d, floorY - monoH);
        ctx.lineTo(cx - monoW / 2 + d - monoH, floorY);
        ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(cx - monoW / 2, floorY - monoH, monoW, monoH);

      const litX = lx < cx ? cx - monoW / 2 : cx + monoW / 2;
      ctx.save();
      ctx.strokeStyle = BP_INK_SOFT;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([8, 4]);
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(litX, floorY - monoH);
      ctx.lineTo(shadowEnd, floorY);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.fillStyle = BP_PAPER_FILL;
      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(lx, ly, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = BP_INK;
      ctx.beginPath();
      ctx.arc(lx, ly, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawDimensionLine(
        ctx,
        sLeft,
        floorY + 26,
        sRight,
        floorY + 26,
        `PENUMBRA ${Math.round(Math.abs(sRight - sLeft))} MM`,
        0.95
      );
      drawBalloon(
        ctx,
        cx,
        floorY,
        cx - monoW * 1.15,
        floorY - 34,
        "01",
        "0.00 mm contact",
        0.95
      );

      ctx.font = '11px "B612 Mono", monospace';
      ctx.fillStyle = BP_INK;
      ctx.fillText(
        `FIG. 3A  /  AZIMUTH ${param} DEG  /  INVERSE-SQUARE LAW`,
        16,
        24
      );
    } else if (activeKey === "blocking") {
      const t = param / 100;
      const padX = w * 0.12;
      const cy = h * 0.56;
      const p0x = padX,
        p0y = cy + 45;
      const p1x = w * 0.34,
        p1y = cy - 82;
      const p2x = w * 0.66,
        p2y = cy + 72;
      const p3x = w - padX,
        p3y = cy - 35;

      ctx.save();
      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([14, 5, 3, 5]);
      ctx.beginPath();
      ctx.moveTo(p0x, p0y);
      ctx.bezierCurveTo(p1x, p1y, p2x, p2y, p3x, p3y);
      ctx.stroke();
      ctx.restore();

      const u = 1 - t;
      const camX =
        u * u * u * p0x +
        3 * u * u * t * p1x +
        3 * u * t * t * p2x +
        t * t * t * p3x;
      const camY =
        u * u * u * p0y +
        3 * u * u * t * p1y +
        3 * u * t * t * p2y +
        t * t * t * p3y;

      const tx = w * 0.64;
      const ty = h * 0.48;
      ctx.fillStyle = BP_PAPER_FILL;
      ctx.fillRect(tx - 28, ty - 34, 56, 68);
      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 2;
      ctx.strokeRect(tx - 28, ty - 34, 56, 68);
      ctx.beginPath();
      ctx.moveTo(tx - 28, ty - 34);
      ctx.lineTo(tx + 28, ty + 34);
      ctx.moveTo(tx + 28, ty - 34);
      ctx.lineTo(tx - 28, ty + 34);
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = BP_INK_SOFT;
      ctx.stroke();

      const ang = Math.atan2(ty - camY, tx - camX);
      const fLen = 130;
      const spread = 0.28;
      ctx.save();
      ctx.fillStyle = "rgba(231, 240, 249, 0.12)";
      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(camX, camY);
      ctx.lineTo(
        camX + Math.cos(ang - spread) * fLen,
        camY + Math.sin(ang - spread) * fLen
      );
      ctx.lineTo(
        camX + Math.cos(ang + spread) * fLen,
        camY + Math.sin(ang + spread) * fLen
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = BP_PAPER_FILL;
      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(camX, camY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (showOverlay) {
        const bx = w * 0.12;
        const by = h * 0.16;
        ctx.save();
        ctx.fillStyle = "rgba(13, 29, 66, 0.9)";
        ctx.fillRect(bx, by, 215, 54);
        ctx.strokeStyle = BP_INK;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(bx, by, 215, 54);
        ctx.fillStyle = BP_INK;
        ctx.font = '700 12px "B612", sans-serif';
        ctx.fillText("ALPHA PASS: VECTOR TITLE", bx + 12, by + 24);
        ctx.font = '10px "B612 Mono", monospace';
        ctx.fillStyle = BP_INK_SOFT;
        ctx.fillText("ISOLATED COMPOSITE LAYER", bx + 12, by + 40);
        ctx.restore();
      }

      ctx.font = '11px "B612 Mono", monospace';
      ctx.fillStyle = BP_INK;
      ctx.fillText(
        `FIG. 3B  /  SPLINE T: ${t.toFixed(2)}  /  ALPHA PASS: ${showOverlay ? "ON" : "OFF"}`,
        16,
        24
      );
    } else {
      const cx = w * 0.5;
      const cy = h * 0.52;
      const rot = (param * Math.PI) / 180;
      const shiftX = Math.sin(rot) * 18;

      ctx.strokeStyle = BP_INK_SOFT;
      ctx.lineWidth = 1;
      ctx.strokeRect(w * 0.18, h * 0.14, w * 0.64, h * 0.72);

      if (showOverlay) {
        ctx.save();
        ctx.strokeStyle = BP_INK_FAINT;
        ctx.setLineDash([6, 4]);
        [0.24, 0.38, 0.5, 0.64, 0.76].forEach((gy) => {
          ctx.beginPath();
          ctx.moveTo(w * 0.18, h * gy);
          ctx.lineTo(w * 0.82, h * gy);
          ctx.stroke();
        });
        ctx.restore();
      }

      ctx.save();
      ctx.fillStyle = BP_PAPER_FILL;
      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - 78, h * 0.86);
      ctx.quadraticCurveTo(cx - 64, h * 0.64, cx - 22, h * 0.6);
      ctx.lineTo(cx + 22, h * 0.6);
      ctx.quadraticCurveTo(cx + 64, h * 0.64, cx + 78, h * 0.86);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, cy - 28, 34, 46, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 1.25;
      ctx.setLineDash([10, 4, 3, 4]);
      ctx.beginPath();
      ctx.moveTo(cx + shiftX, cy - 76);
      ctx.lineTo(cx + shiftX, cy + 20);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(cx - 34, cy - 30);
      ctx.lineTo(cx + 34, cy - 30);
      ctx.stroke();
      ctx.restore();

      drawBalloon(
        ctx,
        cx + 34,
        cy - 30,
        cx + 112,
        cy - 52,
        "01",
        "Eye-line lock",
        0.95
      );
      drawDimensionLine(
        ctx,
        cx - 34,
        h * 0.18,
        cx + 34,
        h * 0.18,
        `YAW ${param} DEG`,
        0.95
      );

      ctx.font = '11px "B612 Mono", monospace';
      ctx.fillStyle = BP_INK;
      ctx.fillText(
        "FIG. 3C  /  ARCHITECTURAL ISOLATION  /  IDENTITY LOCKED",
        16,
        24
      );
    }

    ctx.restore();
  }, [activeKey, param, showOverlay]);

  useEffect(() => {
    drawCanvas();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => drawCanvas());
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [drawCanvas]);

  const handleSelectPillar = (pillar: PlateConfig) => {
    setActiveKey(pillar.key);
    setParam(pillar.defaultVal);
    setShowOverlay(true);
  };

  const updateFromPointer = (clientX: number) => {
    if (activeKey !== "causality") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setParam(Math.round(15 + ratio * 150));
  };

  return (
    <section
      id="mandate"
      className="fold-crease px-5 sm:px-8 lg:px-12 py-16 sm:py-24"
    >
      <div className="max-w-3xl">
        <h2 className="type-h2">The Zero Mandate Protocol</h2>
        <p className="type-body mt-4">
          Operational Status: The Zero Mandate Engine is a proprietary
          architecture engineered, owned, and operated by Be Still Visual Studio
          LLC. For repository schemas, telemetry logs, and complete system
          specifications, inspect our Developer Hub.
        </p>

        {/* Pull-Quote */}
        <blockquote className="mt-8 pl-5 border-l-4 border-[var(--ink-white)]">
          <p className="text-xl sm:text-2xl font-bold text-[var(--ink-white)] leading-snug">
            “Atmosphere cannot be faked; it must be calculated.”
          </p>
          <p className="type-body mt-2">
            By treating light behavior, material friction, and environmental
            particulate as interconnected data points, we move beyond
            approximation into Forensic Realism.
          </p>
        </blockquote>
      </div>

      {/* Asymmetric 12-Column Interactive Blueprint Explorer */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: 3 Live Zero Mandate Pillars */}
        <div
          className="lg:col-span-5 flex flex-col rule-t"
          role="tablist"
          aria-label="Zero Mandate Protocol pillars"
        >
          {PILLARS.map((pillar) => {
            const selected = activeKey === pillar.key;
            return (
              <button
                key={pillar.key}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="plate-viewport-panel"
                onClick={() => handleSelectPillar(pillar)}
                className="plate-row text-left py-6 px-5 rule-b hover:bg-[var(--ink-white)]/8 cursor-pointer"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="type-h3">{pillar.title}</h3>
                  <span className="font-mono-bp type-small text-[var(--ink-secondary)] shrink-0">
                    {pillar.fig}
                  </span>
                </div>
                <p className="type-small text-[var(--ink-secondary)] mt-2">
                  {pillar.body}
                </p>
              </button>
            );
          })}

          <div className="mt-6 p-4 rule-double bg-[#0D1E45]/80 rounded-sm">
            <p className="type-note">{activeConfig.note}</p>
          </div>
        </div>

        {/* Right Column: Live Interactive 2D Orthographic Canvas */}
        <div
          id="plate-viewport-panel"
          role="tabpanel"
          className="lg:col-span-7 rule-double rounded-sm bg-[#10244E]/80 overflow-hidden"
        >
          <div className="relative w-full aspect-[16/10]">
            <canvas
              id="plate-canvas"
              ref={canvasRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                updateFromPointer(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) updateFromPointer(e.clientX);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerLeave={() => {
                draggingRef.current = false;
              }}
              className="block w-full h-full cursor-crosshair"
            />
          </div>

          <div className="p-5 rule-t bg-[#0D1E45] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex-1 max-w-sm">
              <div className="flex items-center justify-between type-small mb-2">
                <label
                  htmlFor="plate-slider"
                  className="font-bold text-[var(--ink-white)]"
                >
                  {activeConfig.sliderLabel}
                </label>
                <span className="font-mono-bp text-[var(--ink-primary)]">
                  {param}
                  {activeConfig.unit}
                </span>
              </div>
              <input
                id="plate-slider"
                type="range"
                min={activeConfig.min}
                max={activeConfig.max}
                value={param}
                onChange={(e) => setParam(Number(e.target.value))}
                className="bp-slider"
              />
            </div>

            <div>
              <button
                id="plate-toggle-btn"
                type="button"
                onClick={() => setShowOverlay((v) => !v)}
                className="px-4 py-2 rounded-sm rule-strong bg-[#132A5A] text-[var(--ink-white)] font-bold hover:bg-[var(--ink-white)] hover:text-[var(--ink-on-light)] transition-colors duration-150 type-small cursor-pointer"
              >
                {activeConfig.toggleLabel}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Studio Cross-Links Strip */}
      <div className="mt-12 pt-8 rule-t flex flex-wrap items-center justify-between gap-4">
        <p className="type-small text-[var(--ink-secondary)]">
          Inspect studio leadership credentials or dive into the full engine
          architecture schemas.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/transparency"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm rule-strong bg-[#0D1E45] text-[var(--ink-white)] font-bold type-small hover:bg-[var(--ink-white)] hover:text-[var(--ink-on-light)] transition-colors duration-150"
          >
            Founder &amp; Core Team
          </Link>
          <Link
            href="/thezeromandate"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-[var(--ink-white)] text-[var(--ink-on-light)] font-bold type-small hover:bg-white transition-colors duration-150"
          >
            Developer Hub
          </Link>
        </div>
      </div>
    </section>
  );
}
