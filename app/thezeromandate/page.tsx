"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import BlueprintShell from "../components/BlueprintShell";

interface TelemetryPoint {
  radial_distance_mm: number;
  applied_stress_mpa: number;
  computed_specular_roughness: number;
  tissue_blanching_factor: number;
}

const FALLBACK_TELEMETRY: TelemetryPoint[] = [
  { radial_distance_mm: 0.0, applied_stress_mpa: 2371.3, computed_specular_roughness: 0.0576, tissue_blanching_factor: 0.9484 },
  { radial_distance_mm: 0.1419, applied_stress_mpa: 2323.39, computed_specular_roughness: 0.0595, tissue_blanching_factor: 0.9452 },
  { radial_distance_mm: 0.2838, applied_stress_mpa: 2173.33, computed_specular_roughness: 0.0658, tissue_blanching_factor: 0.9339 },
  { radial_distance_mm: 0.4257, applied_stress_mpa: 1897.04, computed_specular_roughness: 0.0791, tissue_blanching_factor: 0.9066 },
  { radial_distance_mm: 0.5676, applied_stress_mpa: 1422.78, computed_specular_roughness: 0.1084, tissue_blanching_factor: 0.8311 },
  { radial_distance_mm: 0.7095, applied_stress_mpa: 0.0, computed_specular_roughness: 0.28, tissue_blanching_factor: 0.0 },
];

const FALLBACK_SCHEMAS: Record<"config" | "identities", object> = {
  config: {
    engine_metadata: {
      project_name: "Zero Mandate Engine",
      layer_version: "1.0.0",
      deterministic_mode: true,
    },
    hardware_allocations: {
      target_device: "cuda",
      precision_mode: "float16",
      allow_tf32: true,
    },
    pipeline_constraints: {
      output_resolution: { width: 3840, height: 2160 },
      forensic_physics: {
        inverse_square_law: true,
        hertzian_contact_stress: true,
        sub_mesh_injection: false,
      },
    },
  },
  identities: {
    identity_persistence_version: "1.0.0",
    personas: {
      Chuntae_Core: {
        biological_continuity_constraints: {
          epidermal_melanin_index: 0.64,
          pore_distribution_density_cm2: 1420,
          base_specular_roughness: 0.0576,
          vascular_capillary_depth_mm: 0.185,
        },
        invariant_geometric_anchors: {
          interpupillary_distance_mm: 63.5,
          nasal_bridge_angle_deg: 114.2,
          mandibular_inter_node_count: 512,
        },
      },
    },
  },
};

function highlightJson(obj: object): string {
  const raw = JSON.stringify(obj, null, 2)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return raw.replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
    (match) => {
      let cls = "bp-json-number";
      if (/^"/.test(match)) {
        cls = /:$/.test(match) ? "bp-json-key" : "bp-json-string";
      } else if (/true/.test(match)) {
        cls = "bp-json-boolean";
      } else if (/false/.test(match)) {
        cls = "bp-json-false";
      }
      return `<span class="${cls}">${match}</span>`;
    }
  );
}

const PIPELINE_STAGES = [
  {
    num: "01",
    name: "Geometry Ingestion",
    mandate:
      "Ingests structural polygon and primitive coordinate matrices into active tensor streams.",
    layer: "Localized CUDA Device Tensors",
    artifact: "scene_geometry_mesh.pt",
  },
  {
    num: "02",
    name: "Spatial Transform",
    mandate:
      "Processes deterministic 3D linear transformations, coordinate scaling, and world-space orientation shifts.",
    layer: "High-Throughput Tensor Memory",
    artifact: "transformed_geometry_mesh.pt",
  },
  {
    num: "03",
    name: "Physics Shading",
    mandate:
      "Evaluates real-world environmental constraints, energy drop-offs, and mechanical contact interactions.",
    layer: "Hardware-Accelerated Math Solvers",
    artifact: "unified_engine_telemetry.json",
  },
  {
    num: "04",
    name: "Rasterization",
    mandate:
      "Maps physics matrices and biological markers directly onto a high-fidelity 2D pixel canvas grid.",
    layer: "4K UHD Unified Frame Buffers",
    artifact: "rendered_frame_4k.png",
  },
];

export default function DeveloperHubPage() {
  const [uptime, setUptime] = useState(0);
  const [telemetry, setTelemetry] = useState<TelemetryPoint[]>(FALLBACK_TELEMETRY);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  // Media Lab state
  const [labTab, setLabTab] = useState<"simulations" | "renders">("simulations");
  const [simSource, setSimSource] = useState<"light" | "orbit">("light");
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [videoTime, setVideoTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // 4K Render Pan/Zoom Canvas
  const [renderKey, setRenderKey] = useState<"composed" | "perspective">("composed");
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const zoomCanvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const viewStateRef = useRef({ scale: 1, offsetX: 0, offsetY: 0, dragging: false, startX: 0, startY: 0 });
  const [zoomPct, setZoomPct] = useState(100);

  // Schema Explorer
  const [schemaTab, setSchemaTab] = useState<"config" | "identities">("config");
  const [schemaHtml, setSchemaHtml] = useState<string>(() =>
    highlightJson(FALLBACK_SCHEMAS.config)
  );

  // Session uptime ticker
  useEffect(() => {
    const id = setInterval(() => setUptime((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Fetch real telemetry JSON
  useEffect(() => {
    let active = true;
    fetch("/outputs/tae_dynamic_material_map.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json?.surface_telemetry?.length) {
          setTelemetry(json.surface_telemetry);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Fetch real schema JSON on tab change
  useEffect(() => {
    let active = true;
    const url =
      schemaTab === "config"
        ? "/config/engine_config.json"
        : "/config/character_identities.json";
    fetch(url)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active) return;
        setSchemaHtml(highlightJson(json ?? FALLBACK_SCHEMAS[schemaTab]));
      })
      .catch(() => {
        if (active) setSchemaHtml(highlightJson(FALLBACK_SCHEMAS[schemaTab]));
      });
    return () => {
      active = false;
    };
  }, [schemaTab]);

  // Draw 4K Render Zoom/Pan Canvas
  const drawZoomCanvas = useCallback(() => {
    const canvas = zoomCanvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img || !img.complete || !img.naturalWidth) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { scale, offsetX, offsetY } = viewStateRef.current;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(canvas.width / 2 + offsetX, canvas.height / 2 + offsetY);
    ctx.scale(scale, scale);

    const w = canvas.width;
    const h = canvas.height;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = w / h;
    let rw: number, rh: number;
    if (imgRatio > canvasRatio) {
      rw = w;
      rh = w / imgRatio;
    } else {
      rh = h;
      rw = h * imgRatio;
    }
    ctx.drawImage(img, -rw / 2, -rh / 2, rw, rh);
    ctx.restore();
  }, []);

  useEffect(() => {
    if (labTab !== "renders") return;
    const canvas = zoomCanvasRef.current;
    const wrap = canvasWrapRef.current;
    if (!canvas || !wrap) return;

    const syncSize = () => {
      const rect = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
      drawZoomCanvas();
    };

    const img = new Image();
    img.src =
      renderKey === "composed"
        ? "/outputs/rendered_frame_4k.png"
        : "/outputs/perspective_render_4k.png";
    img.onload = () => {
      imgRef.current = img;
      viewStateRef.current = { scale: 1, offsetX: 0, offsetY: 0, dragging: false, startX: 0, startY: 0 };
      setZoomPct(100);
      syncSize();
    };

    const ro = new ResizeObserver(syncSize);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [labTab, renderKey, drawZoomCanvas]);

  const adjustZoom = (factor: number) => {
    const next = Math.max(0.5, Math.min(8.0, viewStateRef.current.scale * factor));
    viewStateRef.current.scale = next;
    setZoomPct(Math.round(next * 100));
    drawZoomCanvas();
  };

  const resetZoom = () => {
    viewStateRef.current.scale = 1;
    viewStateRef.current.offsetX = 0;
    viewStateRef.current.offsetY = 0;
    setZoomPct(100);
    drawZoomCanvas();
  };

  // Simulation Video controls
  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const changeSpeed = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) videoRef.current.playbackRate = rate;
  };

  const stepFrame = (dir: -1 | 1) => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    setIsPlaying(false);
    const next = Math.max(0, Math.min(v.duration || 10, v.currentTime + dir * 0.0333));
    v.currentTime = next;
    setVideoTime(next);
  };

  const pad = (n: number) => String(n).padStart(2, "0");
  const uptimeFormatted = `${pad(Math.floor(uptime / 3600))}:${pad(
    Math.floor((uptime % 3600) / 60)
  )}:${pad(uptime % 60)}`;

  // SVG Telemetry Chart Geometry
  const svgW = 420;
  const svgH = 220;
  const padL = 50;
  const padR = 16;
  const padT = 20;
  const padB = 28;
  const gW = svgW - padL - padR;
  const gH = svgH - padT - padB;
  const toCoord = (xVal: number, yVal: number) => ({
    x: padL + (xVal / 0.75) * gW,
    y: padT + gH - (yVal / 2500) * gH,
  });

  const pathD = telemetry
    .map((pt, i) => {
      const c = toCoord(pt.radial_distance_mm, pt.applied_stress_mpa);
      return `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <BlueprintShell
      drawingNumber="BSVS-002"
      sheetTitle="Zero Mandate Engine (ZME) — Developer Hub"
      activePath="/thezeromandate"
    >
      {/* Top Diagnostic Telemetry Bar */}
      <div className="px-5 sm:px-8 lg:px-12 py-3.5 rule-b bg-[#0D1E45] flex flex-wrap items-center justify-between gap-4 font-mono-bp type-small">
        <div className="text-[var(--ink-white)] font-bold">
          SYS.OP.NODE // ZME_NODE_01 // UPTIME {uptimeFormatted}
        </div>
        <div className="flex flex-wrap items-center gap-5 text-[var(--ink-secondary)]">
          <span>
            DEVICE: <strong className="text-[var(--ink-white)]">CUDA:0</strong>
          </span>
          <span>
            PRECISION: <strong className="text-[var(--ink-white)]">FLOAT32</strong>
          </span>
          <span>
            MODE: <strong className="text-[var(--ink-white)]">DETERMINISTIC</strong>
          </span>
        </div>
      </div>

      {/* Sheet Header / Hero */}
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="max-w-3xl">
          <h1 className="type-hero">Zero Mandate Engine (ZME)</h1>
          <p className="font-mono-bp text-[15px] font-bold text-[var(--ink-white)] mt-4">
            Core Architecture Documentation — Advanced Forensic Physics
            Simulation &amp; Deterministic Biological Media Generation
          </p>
          <p className="type-body mt-5">
            A proprietary generative systems architecture engineered to replace
            stochastic latent hallucinations with rigid physical causality. By
            enforcing real-world mechanical stress vectors and precise
            tissue-level biometrics, ZME computes visual realities with absolute
            forensic fidelity, outputting native 4K UHD production assets.
          </p>
        </div>

        {/* NVIDIA Inception Callout Box */}
        <div className="mt-10 p-6 rule-double rounded-sm bg-[#0D1E45] max-w-3xl flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="shrink-0 bg-white p-2 rounded-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/nvidia-inception-program-badge.svg"
              alt="NVIDIA Inception Program Member"
              className="h-12 w-auto block"
            />
          </div>
          <p className="type-small text-[var(--ink-secondary)]">
            The Zero Mandate Engine is a proprietary architecture engineered by
            Be Still Visual Studio LLC, an active member of the{" "}
            <strong className="text-[var(--ink-white)]">NVIDIA Inception</strong>{" "}
            Program. Runtime execution, tensor spatial matrix manipulations, and
            multi-layered physics shading loops are accelerated natively via
            dedicated enterprise GPU hardware nodes.
          </p>
        </div>
      </section>

      {/* Section 01: Pipeline Architecture Overview */}
      <section
        id="pipeline-overview"
        className="fold-crease px-5 sm:px-8 lg:px-12 py-14 sm:py-20"
      >
        <div className="max-w-3xl">
          <h2 className="type-h2">Pipeline Architecture Overview</h2>
          <p className="type-body mt-3">
            The Zero Mandate Engine is a proprietary, black-box synthetic data
            and media generation architecture. It enforces strict physical
            causality across a modular 4-stage execution loop, completely
            eliminating latent drift and arbitrary neural network asset
            smoothing.
          </p>
        </div>

        <div className="mt-8 overflow-x-auto rule-double rounded-sm bg-[#0D1E45]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="rule-b bg-[#0A1630] type-small text-[var(--ink-white)]">
                <th scope="col" className="py-3.5 px-5 font-mono-bp font-bold">
                  Stage
                </th>
                <th scope="col" className="py-3.5 px-5 font-bold">
                  Operational mandate
                </th>
                <th scope="col" className="py-3.5 px-5 font-bold">
                  VRAM execution layer
                </th>
                <th scope="col" className="py-3.5 px-5 font-bold">
                  Output artifact
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(231,240,249,0.22)] type-small">
              {PIPELINE_STAGES.map((st) => (
                <tr
                  key={st.num}
                  className="hover:bg-[var(--ink-white)]/6 transition-colors duration-150"
                >
                  <td className="py-4 px-5 font-bold text-[var(--ink-white)] whitespace-nowrap align-top">
                    <span className="font-mono-bp mr-2">{st.num}</span>
                    {st.name}
                  </td>
                  <td className="py-4 px-5 text-[var(--ink-secondary)] align-top">
                    {st.mandate}
                  </td>
                  <td className="py-4 px-5 font-mono-bp text-[var(--ink-primary)] align-top">
                    {st.layer}
                  </td>
                  <td className="py-4 px-5 font-mono-bp font-bold text-[var(--syntax-cyan)] align-top whitespace-nowrap">
                    {st.artifact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 02: Forensic Physics Integration Specifications */}
      <section
        id="physics-integration"
        className="fold-crease px-5 sm:px-8 lg:px-12 py-14 sm:py-20 bg-[#112650]/45"
      >
        <div className="max-w-3xl">
          <h2 className="type-h2">Forensic Physics Integration Specifications</h2>
          <p className="type-body mt-3">
            ZME explicitly strips away automated neural network visual
            optimization. Instead, visual textures, lighting behavior, and
            structural surface boundaries are strictly governed by textbook
            physical laws calculated <em>prior</em> to pixel synthesis.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6 rule-double rounded-sm bg-[#0D1E45] flex flex-col justify-between gap-5">
            <div>
              <div className="font-mono-bp type-small font-bold text-[var(--ink-secondary)]">
                LAW 01 // RADIOMETRY
              </div>
              <h3 className="type-h3 text-lg mt-1">
                Photonic Attenuation (Inverse Square Law)
              </h3>
              <p className="type-body mt-3">
                The engine evaluates distance matrices between virtual light
                sources and transformed surface vertices using the 3D Euclidean
                norm. Real-time light intensity falloff is enforced using a
                deterministic decay loop, ensuring true radiant energy
                distribution across the target environment.
              </p>
            </div>
            <div className="p-4 rule-strong rounded-sm bg-[#0A1630] font-mono-bp flex items-center justify-between gap-4">
              <span className="type-small text-[var(--ink-secondary)]">
                Radiant Intensity Falloff
              </span>
              <span className="text-lg font-bold text-[var(--ink-white)]">
                I = P / (4πd²)
              </span>
            </div>
          </div>

          <div className="p-6 rule-double rounded-sm bg-[#0D1E45] flex flex-col justify-between gap-5">
            <div>
              <div className="font-mono-bp type-small font-bold text-[var(--ink-secondary)]">
                LAW 02 // CONTACT MECHANICS
              </div>
              <h3 className="type-h3 text-lg mt-1">
                Mechanical Deformation (Hertzian Contact Stress)
              </h3>
              <p className="type-body mt-3">
                Structural surface interfaces are subjected to localized
                mechanical force evaluations rather than superficial intersection
                masking. When curved structures impact flat surface planes, the
                engine calculates the exact contact patch radius (<em>a</em>) and
                peak center pressure (<em>p<sub>0</sub></em>) across an elastic
                modulus constraint layer.
              </p>
            </div>
            <div className="space-y-3">
              <div className="p-4 rule-strong rounded-sm bg-[#0A1630] font-mono-bp flex items-center justify-between gap-4">
                <span className="type-small text-[var(--ink-secondary)]">
                  Contact Patch Radius (a)
                </span>
                <span className="text-lg font-bold text-[var(--ink-white)]">
                  a = (3FR / 4E*)^(1/3)
                </span>
              </div>
              <p className="type-small text-[var(--ink-secondary)]">
                The resulting parabolic stress decay vector is piped directly
                into downstream micro-roughness and material albedo channels,
                forcing accurate material pore compression, specular glare
                modulation, and capillary tissue blanching.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lab Demo: Interactive Simulation & Media Lab */}
      <section
        id="media-lab"
        className="fold-crease px-5 sm:px-8 lg:px-12 py-14 sm:py-20"
      >
        <div className="max-w-3xl">
          <h2 className="type-h2">Interactive Simulation &amp; Media Lab</h2>
          <p className="type-body mt-3">
            Interact with the rendering outputs and telemetry data streams
            computed directly by the Zero Mandate Engine. This lab presents the
            mathematical outputs as verifiable high-fidelity assets.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: SVG Telemetry Chart & Reading Log */}
          <div className="lg:col-span-5 rule-double rounded-sm bg-[#0D1E45] overflow-hidden">
            <div className="px-5 py-3.5 rule-b bg-[#0A1630] flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-bp type-small font-bold text-[var(--ink-white)]">
                MATERIAL TELEMETRY (TAE)
              </span>
              <span className="font-mono-bp type-small text-[var(--ink-secondary)]">
                Radius vs Applied Stress
              </span>
            </div>

            <div className="p-4 bg-[#0A1630] rule-b">
              <svg
                id="telemetry-chart"
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full h-auto block"
                role="img"
                aria-label="Hertzian radial distance versus applied stress chart"
              >
                {[500, 1000, 1500, 2000].map((yv) => {
                  const y = toCoord(0, yv).y;
                  return (
                    <g key={yv}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={svgW - padR}
                        y2={y}
                        stroke="rgba(231,240,249,0.18)"
                        strokeDasharray="4 4"
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="#D4E4F7"
                        fontSize="11"
                        fontFamily="B612 Mono, monospace"
                      >
                        {yv}
                      </text>
                    </g>
                  );
                })}
                <line
                  x1={padL}
                  y1={padT}
                  x2={padL}
                  y2={svgH - padB}
                  stroke="#E7F0F9"
                  strokeWidth="1.2"
                />
                <line
                  x1={padL}
                  y1={svgH - padB}
                  x2={svgW - padR}
                  y2={svgH - padB}
                  stroke="#E7F0F9"
                  strokeWidth="1.2"
                />
                {[0, 0.2, 0.4, 0.6, 0.71].map((xv) => (
                  <text
                    key={xv}
                    x={toCoord(xv, 0).x}
                    y={svgH - 8}
                    textAnchor="middle"
                    fill="#D4E4F7"
                    fontSize="11"
                    fontFamily="B612 Mono, monospace"
                  >
                    {xv.toFixed(1)}
                  </text>
                ))}
                <path
                  d={pathD}
                  fill="none"
                  stroke="#F0F6FC"
                  strokeWidth="2.2"
                />
                {telemetry.map((pt, idx) => {
                  const c = toCoord(pt.radial_distance_mm, pt.applied_stress_mpa);
                  const isActive = activeIdx === idx;
                  return (
                    <circle
                      key={idx}
                      cx={c.x}
                      cy={c.y}
                      r={isActive ? 6.5 : 4.5}
                      fill={isActive ? "#FF6B5B" : "#F0F6FC"}
                      stroke="#0A1630"
                      strokeWidth="1.5"
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onMouseLeave={() => setActiveIdx(null)}
                      onClick={() => setActiveIdx(idx)}
                    />
                  );
                })}
              </svg>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse font-mono-bp type-small">
                <thead>
                  <tr className="rule-b bg-[#0A1630] text-[var(--ink-white)]">
                    <th className="py-2.5 px-3">Radius (mm)</th>
                    <th className="py-2.5 px-3">Stress (MPa)</th>
                    <th className="py-2.5 px-3">Roughness</th>
                    <th className="py-2.5 px-3">Blanching</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(231,240,249,0.2)]">
                  {telemetry.map((pt, idx) => (
                    <tr
                      key={idx}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onMouseLeave={() => setActiveIdx(null)}
                      className={`cursor-pointer transition-colors duration-150 ${
                        activeIdx === idx ? "bg-[var(--ink-white)]/15" : ""
                      }`}
                    >
                      <td className="py-2.5 px-3 text-[var(--ink-white)]">
                        {pt.radial_distance_mm.toFixed(4)}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-[var(--syntax-rose)]">
                        {pt.applied_stress_mpa.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-3 text-[var(--ink-secondary)]">
                        {pt.computed_specular_roughness.toFixed(4)}
                      </td>
                      <td className="py-2.5 px-3 text-[var(--syntax-cyan)]">
                        {pt.tissue_blanching_factor.toFixed(4)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Panel: Dual 4K Simulation Controller & 4K Master Render Inspector */}
          <div className="lg:col-span-7 rule-double rounded-sm bg-[#0D1E45] overflow-hidden">
            <div className="flex rule-b bg-[#0A1630]" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={labTab === "simulations"}
                onClick={() => setLabTab("simulations")}
                className={`flex-1 py-3 px-4 font-mono-bp type-small font-bold transition-colors duration-150 cursor-pointer ${
                  labTab === "simulations"
                    ? "bg-[var(--ink-white)] text-[var(--ink-on-light)]"
                    : "text-[var(--ink-primary)] hover:bg-[var(--ink-white)]/10"
                }`}
              >
                Kinetic Simulations
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={labTab === "renders"}
                onClick={() => setLabTab("renders")}
                className={`flex-1 py-3 px-4 font-mono-bp type-small font-bold border-l border-[var(--rule-thin)] transition-colors duration-150 cursor-pointer ${
                  labTab === "renders"
                    ? "bg-[var(--ink-white)] text-[var(--ink-on-light)]"
                    : "text-[var(--ink-primary)] hover:bg-[var(--ink-white)]/10"
                }`}
              >
                Master Render Frames
              </button>
            </div>

            {labTab === "simulations" ? (
              <div className="p-5 space-y-4">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSimSource("light");
                      setIsPlaying(false);
                      setVideoTime(0);
                    }}
                    className={`px-3.5 py-2 rounded-sm font-mono-bp type-small font-bold transition-colors duration-150 cursor-pointer ${
                      simSource === "light"
                        ? "bg-[var(--ink-white)] text-[var(--ink-on-light)]"
                        : "rule-strong bg-[#0A1630] text-[var(--ink-primary)]"
                    }`}
                  >
                    Light Sequence Simulation
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSimSource("orbit");
                      setIsPlaying(false);
                      setVideoTime(0);
                    }}
                    className={`px-3.5 py-2 rounded-sm font-mono-bp type-small font-bold transition-colors duration-150 cursor-pointer ${
                      simSource === "orbit"
                        ? "bg-[var(--ink-white)] text-[var(--ink-on-light)]"
                        : "rule-strong bg-[#0A1630] text-[var(--ink-primary)]"
                    }`}
                  >
                    Orbit Sequence Simulation
                  </button>
                </div>

                <div className="exhibit-well rounded-sm overflow-hidden">
                  <video
                    ref={videoRef}
                    key={simSource}
                    src={
                      simSource === "light"
                        ? "/outputs/light_sequence_simulation_4k.mp4"
                        : "/outputs/orbit_sequence_simulation_4k.mp4"
                    }
                    poster={
                      simSource === "light"
                        ? "/posters/zme_light_sim_poster.jpg"
                        : "/posters/zme_orbit_sim_poster.jpg"
                    }
                    controls
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    controlsList="nodownload"
                    onTimeUpdate={(e) => setVideoTime(e.currentTarget.currentTime)}
                    className="w-full aspect-video block bg-[#081226]"
                  />
                  <div className="px-4 py-2.5 rule-t bg-[#0A1630] flex items-center justify-between font-mono-bp type-small text-[var(--ink-secondary)]">
                    <span>4K UHD · 3840×2160</span>
                    <span className="text-[var(--ink-white)] font-bold">
                      {videoTime.toFixed(2)}s
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="px-4 py-2 rounded-sm bg-[var(--ink-white)] text-[var(--ink-on-light)] font-mono-bp type-small font-bold cursor-pointer"
                  >
                    {isPlaying ? "Pause" : "Play"}
                  </button>

                  <div className="flex items-center gap-2 font-mono-bp type-small">
                    <span className="text-[var(--ink-secondary)]">Speed:</span>
                    {[0.25, 0.5, 1.0].map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => changeSpeed(spd)}
                        className={`px-2.5 py-1.5 rounded-sm cursor-pointer ${
                          playbackRate === spd
                            ? "bg-[var(--ink-white)] text-[var(--ink-on-light)] font-bold"
                            : "rule-all bg-[#0A1630] text-[var(--ink-primary)]"
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 font-mono-bp type-small">
                    <button
                      type="button"
                      onClick={() => stepFrame(-1)}
                      className="px-3 py-1.5 rounded-sm rule-strong bg-[#0A1630] text-[var(--ink-white)] cursor-pointer"
                    >
                      ◄ Step
                    </button>
                    <button
                      type="button"
                      onClick={() => stepFrame(1)}
                      className="px-3 py-1.5 rounded-sm rule-strong bg-[#0A1630] text-[var(--ink-white)] cursor-pointer"
                    >
                      Step ►
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setRenderKey("composed")}
                      className={`px-3.5 py-2 rounded-sm font-mono-bp type-small font-bold cursor-pointer ${
                        renderKey === "composed"
                          ? "bg-[var(--ink-white)] text-[var(--ink-on-light)]"
                          : "rule-strong bg-[#0A1630] text-[var(--ink-primary)]"
                      }`}
                    >
                      Composed Render
                    </button>
                    <button
                      type="button"
                      onClick={() => setRenderKey("perspective")}
                      className={`px-3.5 py-2 rounded-sm font-mono-bp type-small font-bold cursor-pointer ${
                        renderKey === "perspective"
                          ? "bg-[var(--ink-white)] text-[var(--ink-on-light)]"
                          : "rule-strong bg-[#0A1630] text-[var(--ink-primary)]"
                      }`}
                    >
                      Perspective Angle
                    </button>
                  </div>
                  <span className="font-mono-bp type-small text-[var(--ink-secondary)]">
                    Zoom: {zoomPct}%
                  </span>
                </div>

                <div
                  ref={canvasWrapRef}
                  className="exhibit-well rounded-sm w-full aspect-video overflow-hidden relative"
                >
                  <canvas
                    ref={zoomCanvasRef}
                    onWheel={(e) => {
                      e.preventDefault();
                      adjustZoom(e.deltaY < 0 ? 1.15 : 0.87);
                    }}
                    onMouseDown={(e) => {
                      viewStateRef.current.dragging = true;
                      viewStateRef.current.startX = e.clientX - viewStateRef.current.offsetX;
                      viewStateRef.current.startY = e.clientY - viewStateRef.current.offsetY;
                    }}
                    onMouseMove={(e) => {
                      if (!viewStateRef.current.dragging) return;
                      viewStateRef.current.offsetX = e.clientX - viewStateRef.current.startX;
                      viewStateRef.current.offsetY = e.clientY - viewStateRef.current.startY;
                      drawZoomCanvas();
                    }}
                    onMouseUp={() => {
                      viewStateRef.current.dragging = false;
                    }}
                    onMouseLeave={() => {
                      viewStateRef.current.dragging = false;
                    }}
                    className="block w-full h-full cursor-grab active:cursor-grabbing"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono-bp type-small text-[var(--ink-secondary)]">
                    Scroll to zoom · Drag to pan high-res 4K frame
                  </span>
                  <div className="flex items-center gap-2 font-mono-bp type-small">
                    <button
                      type="button"
                      onClick={() => adjustZoom(1.3)}
                      className="px-3 py-1.5 rounded-sm rule-strong bg-[#0A1630] text-[var(--ink-white)] font-bold cursor-pointer"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustZoom(1 / 1.3)}
                      className="px-3 py-1.5 rounded-sm rule-strong bg-[#0A1630] text-[var(--ink-white)] font-bold cursor-pointer"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={resetZoom}
                      className="px-3 py-1.5 rounded-sm rule-strong bg-[#0A1630] text-[var(--ink-white)] cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 03: Deterministic Data Schemas */}
      <section
        id="data-schemas"
        className="fold-crease px-5 sm:px-8 lg:px-12 py-14 sm:py-20 bg-[#112650]/45"
      >
        <div className="max-w-3xl">
          <h2 className="type-h2">Deterministic Data Schemas</h2>
          <p className="type-body mt-3">
            Downstream rendering arrays, automated camera rigs, and high-fidelity
            production pipelines interface with ZME via standardized, immutable
            data schemas. Select a schema file below to inspect its layout.
          </p>
        </div>

        <div className="mt-8 rule-double rounded-sm bg-[#0A1630] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3 rule-b bg-[#0D1E45]">
            <div className="flex flex-wrap gap-2" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={schemaTab === "config"}
                onClick={() => setSchemaTab("config")}
                className={`px-3.5 py-2 rounded-sm font-mono-bp type-small font-bold cursor-pointer ${
                  schemaTab === "config"
                    ? "bg-[var(--ink-white)] text-[var(--ink-on-light)]"
                    : "rule-all bg-[#0A1630] text-[var(--ink-primary)]"
                }`}
              >
                engine_config.json
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={schemaTab === "identities"}
                onClick={() => setSchemaTab("identities")}
                className={`px-3.5 py-2 rounded-sm font-mono-bp type-small font-bold cursor-pointer ${
                  schemaTab === "identities"
                    ? "bg-[var(--ink-white)] text-[var(--ink-on-light)]"
                    : "rule-all bg-[#0A1630] text-[var(--ink-primary)]"
                }`}
              >
                character_identities.json
              </button>
            </div>
            <span className="font-mono-bp type-small text-[var(--syntax-cyan)] [overflow-wrap:anywhere]">
              {schemaTab === "config"
                ? "/config/engine_config.json"
                : "/config/character_identities.json"}
            </span>
          </div>

          <div className="p-5 pr-6 overflow-x-auto">
            <pre className="font-mono-bp type-small leading-relaxed text-[var(--ink-primary)] m-0 whitespace-pre-wrap [overflow-wrap:anywhere]">
              <code
                className="block whitespace-pre-wrap [overflow-wrap:anywhere]"
                dangerouslySetInnerHTML={{ __html: schemaHtml }}
              />
            </pre>
          </div>
        </div>
      </section>

      {/* Section 04: Corporate Governance & Transparency */}
      <section
        id="corporate-governance"
        className="fold-crease px-5 sm:px-8 lg:px-12 py-14 sm:py-20"
      >
        <h2 className="type-h2">Corporate Governance &amp; Transparency</h2>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 p-6 rule-double rounded-sm bg-[#0D1E45] space-y-4">
            <h3 className="type-h3 text-lg">Ownership and Operational Statement</h3>
            <p className="type-body">
              The Zero Mandate Engine is a proprietary technology architecture
              developed, owned, and operated exclusively by{" "}
              <strong className="text-[var(--ink-white)]">
                Be Still Visual Studio LLC
              </strong>
              , a legally registered corporate entity in the State of Texas, USA.
            </p>
            <p className="type-body">
              All intellectual property, core system controller files, and custom
              algorithmic workflows are maintained under stealth commercial
              deployment. Business inquiries regarding enterprise account-based
              licensing, synthetic data consulting, or architectural blueprints
              should be directed through our parent corporate portal.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 font-mono-bp type-small">
              <Link
                href="/"
                className="text-[var(--ink-white)] underline underline-offset-4 hover:text-white"
              >
                Studio Portal (BSVS-001)
              </Link>
              <Link
                href="/thezeromandate/privacy"
                className="text-[var(--ink-primary)] underline underline-offset-4 hover:text-white"
              >
                Privacy Policy
              </Link>
              <Link
                href="/thezeromandate/terms"
                className="text-[var(--ink-primary)] underline underline-offset-4 hover:text-white"
              >
                Terms of Use
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="p-6 rule-double rounded-sm bg-[#0D1E45] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-bold text-lg text-[var(--ink-white)]">
                  Marvin DeBouse
                </div>
                <div className="font-mono-bp type-small text-[var(--ink-secondary)]">
                  Founder &amp; Technical Director
                </div>
              </div>
              <div className="flex flex-wrap gap-4 font-mono-bp type-small">
                <a
                  href="https://www.linkedin.com/in/marvin-debouse-148a673b9/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink-white)] underline underline-offset-4 hover:text-white"
                >
                  LinkedIn Profile
                </a>
                <Link
                  href="/transparency"
                  className="text-[var(--ink-primary)] underline underline-offset-4 hover:text-white"
                >
                  Team Record
                </Link>
              </div>
            </div>

            <div className="p-6 rule-double rounded-sm bg-[#0D1E45] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-bold text-lg text-[var(--ink-white)]">
                  La Chaunia DeBouse
                </div>
                <div className="font-mono-bp type-small text-[var(--ink-secondary)]">
                  Partner &amp; Operations Review
                </div>
              </div>
              <div className="flex flex-wrap gap-4 font-mono-bp type-small">
                <a
                  href="https://www.linkedin.com/in/la-chaunia-debouse-05756a47/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink-white)] underline underline-offset-4 hover:text-white"
                >
                  LinkedIn Profile
                </a>
                <Link
                  href="/transparency"
                  className="text-[var(--ink-primary)] underline underline-offset-4 hover:text-white"
                >
                  Corporate Registry
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </BlueprintShell>
  );
}
