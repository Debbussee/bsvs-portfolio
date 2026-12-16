"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  BP_INK,
  BP_INK_FAINT,
  BP_INK_SOFT,
  BP_PAPER_FILL,
  BP_STAMP_RED,
  drawBlueprintGrid,
  drawDimensionLine,
  resizeCanvasToDisplaySize,
} from "./BlueprintCanvasUtils";
import { playStampThump, triggerSheetBump } from "./BlueprintAudio";

const STAGES = [
  {
    num: "01",
    title: "Spatial choreography",
    body: "Lock camera frustums, object scale, and motion splines in code before rendering frames.",
  },
  {
    num: "02",
    title: "Radiometric lighting and contact",
    body: "Enforce inverse-square light falloff, true load-bearing contact shadows, and physical surface micro-roughness.",
  },
  {
    num: "03",
    title: "Alpha-pass typography separation",
    body: "Composite crisp vector titles and technical labels cleanly over rendered scenes to eliminate generative text artifacts.",
  },
  {
    num: "04",
    title: "Forensic verification gate",
    body: "Audit spatial geometry, contact mechanics, and temporal continuity across frames before studio sign-off.",
  },
];

export default function BlueprintPipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const draggingRef = useRef(false);
  const [splitPct, setSplitPct] = useState(52);
  const [stamped, setStamped] = useState(false);

  const triggerStamp = useCallback(() => {
    setStamped(true);
    playStampThump();
    triggerSheetBump();
  }, []);

  const drawCompare = useCallback(
    (ratio: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dims = resizeCanvasToDisplaySize(canvas);
      const w = dims.w;
      const h = dims.h;
      const splitX = w * ratio;
      const floorY = h * 0.74;

      ctx.save();
      ctx.scale(dims.dpr, dims.dpr);
      ctx.clearRect(0, 0, w, h);

      // Left side: Unverified synthetic draft
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, splitX, h);
      ctx.clip();

      ctx.fillStyle = "#132A5A";
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = BP_INK_SOFT;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.moveTo(0, floorY + 5);
      ctx.lineTo(w, floorY - 3);
      ctx.stroke();

      ctx.strokeStyle = "rgba(231, 240, 249, 0.58)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(w * 0.5 - 48, h * 0.3, 96, floorY - h * 0.36);

      ctx.strokeStyle = BP_STAMP_RED;
      ctx.setLineDash([]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - 48, floorY - 12);
      ctx.lineTo(w * 0.5 - 48, floorY + 2);
      ctx.stroke();
      ctx.font = '700 11px "B612 Mono", monospace';
      ctx.fillStyle = BP_STAMP_RED;
      ctx.fillText("GAP +14.2 MM", w * 0.1, floorY - 10);

      ctx.save();
      ctx.filter = "blur(1.2px)";
      ctx.font = '700 16px "B612", sans-serif';
      ctx.fillStyle = "rgba(231, 240, 249, 0.62)";
      ctx.transform(1, 0.05, -0.1, 1, 0, 0);
      ctx.fillText("Z3R0 M4ND4T3", w * 0.12, h * 0.22);
      ctx.restore();

      ctx.restore();

      // Right side: Zero Mandate locked blueprint
      ctx.save();
      ctx.beginPath();
      ctx.rect(splitX, 0, w - splitX, h);
      ctx.clip();

      ctx.fillStyle = "#183873";
      ctx.fillRect(0, 0, w, h);
      drawBlueprintGrid(ctx, w, h, 26);

      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, floorY);
      ctx.lineTo(w, floorY);
      ctx.stroke();

      ctx.strokeStyle = BP_INK_FAINT;
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 12) {
        ctx.beginPath();
        ctx.moveTo(gx, floorY);
        ctx.lineTo(gx - 8, floorY + 10);
        ctx.stroke();
      }

      ctx.save();
      ctx.fillStyle = BP_PAPER_FILL;
      ctx.fillRect(w * 0.5 - 48, h * 0.34, 96, floorY - h * 0.34);
      ctx.beginPath();
      ctx.rect(w * 0.5 - 48, h * 0.34, 96, floorY - h * 0.34);
      ctx.clip();
      ctx.strokeStyle = "rgba(231, 240, 249, 0.32)";
      ctx.lineWidth = 0.9;
      for (let d = -160; d < 220; d += 9) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - 48 + d, h * 0.34);
        ctx.lineTo(w * 0.5 - 48 + d - 160, floorY);
        ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(w * 0.5 - 48, h * 0.34, 96, floorY - h * 0.34);

      drawDimensionLine(
        ctx,
        w * 0.5 - 48,
        floorY + 24,
        w * 0.5 + 48,
        floorY + 24,
        "CONTACT 0.00 MM",
        0.95
      );

      ctx.font = '700 15px "B612", sans-serif';
      ctx.fillStyle = BP_INK;
      ctx.fillText("ZERO MANDATE LOCKED", w * 0.54, h * 0.21);
      ctx.font = '10px "B612 Mono", monospace';
      ctx.fillStyle = BP_INK_SOFT;
      ctx.fillText("ALPHA LAYER: ISOLATED  /  SCALE 1:10", w * 0.54, h * 0.27);

      ctx.restore();

      // Drafting rule divider
      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(splitX, 0);
      ctx.lineTo(splitX, h);
      ctx.stroke();

      ctx.fillStyle = BP_PAPER_FILL;
      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(splitX, h * 0.5, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = BP_INK;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(splitX - 4, h * 0.5 - 4);
      ctx.lineTo(splitX - 7, h * 0.5);
      ctx.lineTo(splitX - 4, h * 0.5 + 4);
      ctx.moveTo(splitX + 4, h * 0.5 - 4);
      ctx.lineTo(splitX + 7, h * 0.5);
      ctx.lineTo(splitX + 4, h * 0.5 + 4);
      ctx.stroke();

      ctx.restore();
    },
    []
  );

  useEffect(() => {
    drawCompare(splitPct / 100);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => drawCompare(splitPct / 100));
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [drawCompare, splitPct]);

  const updateFromPointer = (clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const ratio = Math.max(
      0.08,
      Math.min(0.92, (clientX - rect.left) / rect.width)
    );
    const pct = Math.round(ratio * 100);
    setSplitPct(pct);
    if (ratio < 0.35 && !stamped) {
      triggerStamp();
    }
  };

  return (
    <section
      id="pipeline"
      className="fold-crease px-5 sm:px-8 lg:px-12 py-16 sm:py-24 bg-[#112650]/45"
    >
      <div className="max-w-2xl">
        <h2 className="type-h2">
          From deterministic blocking to optical sign-off
        </h2>
        <p className="type-body mt-4">
          Every frame passes through four verifiable drafting stages so camera
          geometry, contact shadows, and typography stay locked across shots.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: 4 Verifiable Stages */}
        <ol className="lg:col-span-5 flex flex-col rule-t">
          {STAGES.map((stage) => (
            <li key={stage.num} className="py-5 rule-b flex gap-4">
              <span className="font-mono-bp type-small font-bold px-2.5 py-0.5 h-fit rule-strong rounded-sm bg-[#0D1E45] text-[var(--ink-white)] shrink-0">
                {stage.num}
              </span>
              <div>
                <h3 className="type-h3">{stage.title}</h3>
                <p className="type-small text-[var(--ink-secondary)] mt-1">
                  {stage.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Right Column: Interactive Audit Workbench + Verdict Stamp */}
        <div className="lg:col-span-7 rule-double rounded-sm bg-[#10244E]/80 overflow-hidden">
          <div
            ref={containerRef}
            id="compare-container"
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              updateFromPointer(e.clientX);
            }}
            onPointerMove={(e) => {
              if (draggingRef.current) updateFromPointer(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            className="relative w-full aspect-[16/10] select-none touch-none cursor-ew-resize"
          >
            <canvas
              id="compare-canvas"
              ref={canvasRef}
              className="block w-full h-full"
            />

            <div
              id="audit-stamp"
              className={`rubber-stamp ${
                stamped ? "is-stamped" : "is-pending"
              } absolute top-5 right-5 sm:top-7 sm:right-7 px-3.5 py-1.5 rounded-sm font-mono-bp font-bold text-xs sm:text-sm tracking-widest uppercase select-none`}
              aria-live="polite"
            >
              <div>ZERO MANDATE</div>
              <div className="text-[11px] tracking-wider border-t border-[var(--stamp-red)] mt-0.5 pt-0.5">
                VERIFIED // PASS
              </div>
            </div>

            <input
              id="compare-range"
              type="range"
              min={8}
              max={92}
              value={splitPct}
              onChange={(e) => {
                const v = Number(e.target.value);
                setSplitPct(v);
                if (v < 35 && !stamped) triggerStamp();
              }}
              aria-label="Compare unverified synthetic draft with Zero Mandate locked drawing"
              className="sr-only"
            />
          </div>

          <div className="px-5 py-3.5 rule-t bg-[#0D1E45] flex flex-wrap items-center justify-between gap-3 type-small">
            <span className="text-[var(--ink-secondary)]">
              Unverified synthetic draft
            </span>
            <button
              id="stamp-verdict-btn"
              type="button"
              onClick={() => {
                setSplitPct(16);
                triggerStamp();
              }}
              className="px-4 py-1.5 rounded-sm rule-strong bg-[#132A5A] text-[var(--ink-white)] font-bold hover:bg-[var(--ink-white)] hover:text-[var(--ink-on-light)] transition-colors duration-150 cursor-pointer"
            >
              Stamp verification
            </button>
            <span className="font-bold text-[var(--ink-white)]">
              Zero Mandate locked
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
