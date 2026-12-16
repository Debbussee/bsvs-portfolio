"use client";

import React, { useEffect, useState } from "react";
import BlueprintShell from "../components/BlueprintShell";
import ExhibitPlate from "../components/ExhibitPlate";

const TELEMETRY_01 = {
  $schema: "https://bestillvisualstudio.com/schemas/telemetry-audit.v1.json",
  instance_id: "BSVS-URE-01-CALIBRATION",
  timestamp: "2026-06-21T16:30:00Z",
  audit_layer: "sub_dermal_kinematics",
  mesh_configuration: {
    target_nodes: 68,
    tracking_topology: "dense_landmark_grid",
    interpolation_mode: "zero_beautification",
  },
  constraints_enforced: {
    nasolabial_fold_deformation_limit: 0.042,
    mentalis_muscle_strain_max: 0.115,
    orbicularis_oculi_contraction_ratio: 0.085,
    blink_synchronization_interval_ms: 120,
  },
  telemetry_status: {
    mesh_drift_detected: false,
    identity_lock_coherence: 1.0,
    parallel_tensor_core_latency_ms: 1.24,
  },
  validation_gate: "PASSED",
};

const TELEMETRY_02 = {
  $schema: "https://bestillvisualstudio.com/schemas/telemetry-audit.v1.json",
  instance_id: "BSVS-MULTI-SUBJECT-CALIBRATION",
  timestamp: "2026-06-21T16:37:00Z",
  audit_layer: "material_boundary_and_phonetics",
  optical_physics_validation: {
    inverse_square_law_compliance: true,
    subsurface_scattering_bias: 0.0,
    specular_reflectance_ceiling: 0.88,
  },
  textural_boundary_limits: {
    porous_mesh_isolation: "enforced",
    volumetric_fusion_tolerance: 0.0,
    edge_shimmering_damping_factor: 1.0,
  },
  phonetic_alignment_tolerances: {
    bilabial_plosive_viseme_match: 0.994,
    labiodental_fricative_boundary_lock: true,
    dental_geometry_scale_drift: 0.0,
  },
  validation_gate: "PASSED",
};

const TELEMETRY_03 = {
  $schema: "https://bestillvisualstudio.com/schemas/telemetry-audit.v1.json",
  instance_id: "BSVS-COMPOSITE-INTEGRATION-AUDIT",
  timestamp: "2026-06-21T16:37:00Z",
  audit_layer: "composite_pipeline_integration",
  sub_dermal_synthesis: {
    mesh_node_fidelity: 1.0,
    landmark_drift_magnitude: 0.0,
    muscle_group_coherence: 0.997,
  },
  phonetic_synthesis: {
    viseme_sequence_accuracy: 0.996,
    audio_frame_sync_offset_ms: 0.0,
    coarticulation_bleed_factor: 0.003,
  },
  material_synthesis: {
    skin_shader_energy_conservation: true,
    hair_strand_occlusion_solved: true,
    eye_caustic_refraction_index: 1.336,
  },
  pipeline_metrics: {
    total_inference_time_ms: 3.41,
    vram_peak_allocation_mb: 2048,
    tensor_core_utilization_pct: 94.7,
  },
  validation_gate: "PASSED",
};

const SECTIONS = [
  {
    id: "audio2emotion-01",
    index: "01",
    title: "Sub-Dermal Kinematics Tracking",
    subtitle: "Wireframe Landmark Grid Calibration",
    description:
      "Real-time facial wireframe extraction with dense 68-point landmark tracking against incoming audio stream. Zero beautification interpolation enforced across all deformation channels.",
    videos: [
      {
        src: "/images/Lip-Sync_Au2Emo_bsvs_202606211630.mp4",
        poster: "/posters/telemetry_01_poster.jpg",
        label: "BSVS-URE-01 // WIREFRAME_MESH_68N",
      },
    ],
    telemetry: TELEMETRY_01,
    telemetryTitle: "telemetry-audit-sub-dermal.v1.json",
    metrics: [
      { label: "MESH_DENSITY", value: "68_PTS_OPT" },
      { label: "LATENCY", value: "1.24ms" },
      { label: "ID_LOCK", value: "1.000" },
      { label: "DRIFT", value: "NONE", pass: true },
    ],
  },
  {
    id: "audio2emotion-02",
    index: "02",
    title: "Material Boundary & Phonetic Alignment",
    subtitle: "Multi-Subject Phonetic / Textural Calibration",
    description:
      "Optical physics validation with material separation auditing and high-velocity phoneme-to-viseme threshold locking across multiple subjects under inverse-square lighting compliance.",
    videos: [
      {
        src: "/images/Lip-Sync_Au2Emo_bsvs_2.20606201521.mp4",
        poster: "/posters/telemetry_02a_poster.jpg",
        label: "BSVS-MULTI-01 // PHONETIC_CALIBRATION",
      },
      {
        src: "/images/Lip-Sync_Au2Emo_bsvs_202606211629.mp4",
        poster: "/posters/telemetry_02b_poster.jpg",
        label: "BSVS-MULTI-02 // TEXTURAL_BOUNDARY",
      },
    ],
    telemetry: TELEMETRY_02,
    telemetryTitle: "telemetry-audit-material-phonetic.v1.json",
    metrics: [
      { label: "INV_SQ_LAW", value: "ENFORCED", pass: true },
      { label: "SSS_BIAS", value: "0.000" },
      { label: "SPEC_CEIL", value: "0.880" },
      { label: "BILAB_MATCH", value: "0.994" },
    ],
  },
  {
    id: "audio2emotion-03",
    index: "03",
    title: "Composite Pipeline Integration",
    subtitle: "Full-Stack Validation Audit",
    description:
      "End-to-end composite validation synthesizing sub-dermal tracking, phonetic alignment, and material physics into a unified pipeline coherence test. Tensor core utilization and VRAM allocation surfaced.",
    videos: [
      {
        src: "/images/Lip-Sync_Au2Emo_bsvs_202606211637.mp4",
        poster: "/posters/telemetry_03_poster.jpg",
        label: "BSVS-COMPOSITE-01 // INTEGRATION_AUDIT",
      },
    ],
    telemetry: TELEMETRY_03,
    telemetryTitle: "telemetry-audit-composite.v1.json",
    metrics: [
      { label: "MESH_FID", value: "1.000" },
      { label: "VISEME_ACC", value: "0.996" },
      { label: "INFERENCE", value: "3.41ms" },
      { label: "TENSOR_UTIL", value: "94.7%" },
    ],
  },
];

function syntaxHighlight(json: string): string {
  const escaped = json
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return escaped.replace(
    /("(\\u[\da-fA-F]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
    (match) => {
      let cls = "bp-json-number";
      if (/^"/.test(match)) {
        if (/:$/.test(match)) {
          cls = "bp-json-key";
        } else if (match.includes("PASSED")) {
          cls = "bp-json-pass";
        } else {
          cls = "bp-json-string";
        }
      } else if (/true/.test(match)) {
        cls = "bp-json-pass";
      } else if (/false/.test(match)) {
        cls = "bp-json-false";
      }
      const content =
        cls === "bp-json-string" && match.includes("/")
          ? match.replace(/\//g, "/<wbr />")
          : match;
      return `<span class="${cls}">${content}</span>`;
    }
  );
}

function TerminalPanel({ title, data }: { title: string; data: object }) {
  const jsonStr = JSON.stringify(data, null, 2);
  const highlighted = syntaxHighlight(jsonStr).split("\n");

  return (
    <div className="exhibit-well rounded-sm overflow-hidden flex flex-col h-full">
      <div className="px-4 py-3 rule-b bg-[#0D1E45] flex items-center justify-between gap-3 font-mono-bp type-small">
        <span className="font-bold text-[var(--ink-white)] min-w-0 [overflow-wrap:anywhere]">
          {title}
        </span>
        <span className="text-[var(--ink-secondary)] shrink-0">
          {highlighted.length} LINES
        </span>
      </div>

      <div className="flex-1 overflow-x-auto p-4 pr-5 bg-[#081226]">
        <pre className="font-mono-bp text-[13px] leading-relaxed text-[var(--ink-primary)] m-0 whitespace-pre-wrap [overflow-wrap:anywhere]">
          {highlighted.map((line, i) => (
            <div key={i} className="flex items-start">
              <span className="w-7 shrink-0 text-right mr-3.5 text-[var(--ink-secondary)] select-none">
                {i + 1}
              </span>
              <span
                className="min-w-0 flex-1 whitespace-pre-wrap [overflow-wrap:anywhere]"
                dangerouslySetInnerHTML={{ __html: line }}
              />
            </div>
          ))}
        </pre>
      </div>

      <div className="px-4 py-2.5 rule-t bg-[#0D1E45] flex items-center justify-between font-mono-bp type-small">
        <span className="font-bold text-[var(--pass-mint)]">
          VALIDATION_GATE: PASSED
        </span>
        <span className="text-[var(--ink-secondary)]">SCHEMA V1.0</span>
      </div>
    </div>
  );
}

export default function TelemetryBenchmarksPage() {
  const [uptime, setUptime] = useState(0);
  const [utcTime, setUtcTime] = useState("—");

  useEffect(() => {
    const updateClock = () => {
      setUtcTime(new Date().toISOString().replace("T", " ").split(".")[0] + "Z");
    };
    updateClock();
    const id = setInterval(() => {
      setUptime((u) => u + 1);
      updateClock();
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");
  const uptimeStr = `${pad(Math.floor(uptime / 3600))}:${pad(
    Math.floor((uptime % 3600) / 60)
  )}:${pad(uptime % 60)}`;

  return (
    <BlueprintShell
      drawingNumber="BSVS-005"
      sheetTitle="Audio-to-Emotion Telemetry Benchmarks"
      activePath="/telemetry_benchmarks"
    >
      {/* Diagnostic Session Bar */}
      <div className="px-5 sm:px-8 lg:px-12 py-3.5 rule-b bg-[#0D1E45] flex flex-wrap items-center justify-between gap-4 font-mono-bp type-small">
        <div className="flex flex-wrap items-center gap-5">
          <span className="font-bold text-[var(--ink-white)]">
            DIAGNOSTIC SESSION · UPTIME {uptimeStr}
          </span>
          <span className="text-[var(--ink-secondary)]">UTC {utcTime}</span>
        </div>
        <span className="font-bold text-[var(--pass-mint)]">
          3/3 GATES PASSED
        </span>
      </div>

      {/* Page Header */}
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="max-w-3xl">
          <h1 className="type-hero">Audio-to-Emotion Validation Endpoint</h1>
          <p className="type-body mt-5 pl-5 border-l-4 border-[var(--ink-white)]">
            Diagnostic telemetry payloads for sub-dermal mesh tracking,
            phonetic-to-viseme alignment, and material boundary auditing. These
            endpoints surface measurable, deterministic physical constraints
            without exposing the underlying algorithmic architecture or core
            ingestion code of the Zero Mandate Engine.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-4 py-2 rounded-sm rule-strong bg-[#0D1E45] font-mono-bp type-small font-bold text-[var(--ink-white)] hover:bg-[var(--ink-white)] hover:text-[var(--ink-on-light)] transition-colors duration-150"
              >
                {s.index} · {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Benchmark Sections */}
      {SECTIONS.map((section, idx) => (
        <section
          key={section.id}
          id={section.id}
          className={`fold-crease px-5 sm:px-8 lg:px-12 py-14 sm:py-20 ${
            idx % 2 === 1 ? "bg-[#112650]/45" : ""
          }`}
        >
          <div className="max-w-3xl">
            <div className="font-mono-bp type-small font-bold text-[var(--ink-secondary)]">
              BENCHMARK {section.index} · {section.subtitle}
            </div>
            <h2 className="type-h2 mt-1">{section.title}</h2>
            <p className="type-body mt-3">{section.description}</p>
          </div>

          {/* Constraint Readout Strip */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {section.metrics.map((m) => (
              <div
                key={m.label}
                className="p-3.5 rule-strong rounded-sm bg-[#0D1E45] font-mono-bp type-small"
              >
                <div className="text-[var(--ink-secondary)]">{m.label}</div>
                <div
                  className={`font-bold mt-1 ${
                    "pass" in m && m.pass
                      ? "text-[var(--pass-mint)]"
                      : "text-[var(--ink-white)]"
                  }`}
                >
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* Split Layout: Video Exhibits | Telemetry JSON */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              {section.videos.map((v, vi) => (
                <ExhibitPlate
                  key={v.src}
                  plateCode={`${section.index}${vi > 0 ? "B" : "A"}`}
                  title={v.label}
                  telemetry="MP4 · Diagnostic Capture"
                  status="ACTIVE"
                >
                  <video
                    src={v.src}
                    poster={v.poster}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    controlsList="nodownload"
                    className="w-full aspect-video block bg-[#081226]"
                  />
                </ExhibitPlate>
              ))}
            </div>

            <div className="lg:col-span-5">
              <TerminalPanel
                title={section.telemetryTitle}
                data={section.telemetry}
              />
            </div>
          </div>
        </section>
      ))}

      {/* Classification Node */}
      <section className="fold-crease px-5 sm:px-8 lg:px-12 py-12 bg-[#0D1E45]/75">
        <div className="p-6 rule-double rounded-sm bg-[#0A1630] max-w-4xl">
          <div className="font-mono-bp type-small font-bold text-[var(--ink-white)]">
            CLASSIFICATION_NODE // PUBLIC_TELEMETRY_PAYLOAD
          </div>
          <p className="type-body mt-2">
            These diagnostic schemas are architected as public telemetry
            payloads. They surface high-level physical boundary audits without
            exposing the underlying algorithmic architecture, proprietary
            training methodologies, or core ingestion pipelines of the Zero
            Mandate Engine. All outputs are formatted as deterministic data
            streams, not creative interpretations.
          </p>
        </div>
      </section>
    </BlueprintShell>
  );
}
