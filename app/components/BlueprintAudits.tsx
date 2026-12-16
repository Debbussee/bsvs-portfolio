"use client";

import React, { useEffect, useState } from "react";
import ExhibitPlate from "./ExhibitPlate";

interface ForensicDetail {
  num: string;
  label: string;
  description: string;
}

interface AuditPlate {
  id: string;
  title: string;
  img: string;
  status: string;
  telemetry: string;
  datum: string;
  details: ForensicDetail[];
}

/* Tab 1: Core Material Audits [01–06] — live Forensic Why copy preserved verbatim */
const CORE_AUDITS: AuditPlate[] = [
  {
    id: "01",
    title: "Kinetic Impact 01",
    img: "/images/kinetic_toolbox_terminal_velocity_decay_bsvs_202603190803.png",
    status: "STABLE",
    telemetry: "ISO 800 · 1/500",
    datum: "Dallas Rig · 32.7767° N, 96.7970° W",
    details: [
      {
        num: "01",
        label: "Surface Porosity & Micro-Oxidation",
        description:
          "Notice the granular irregularity on the wrench’s surface. Through the lens of Forensic Realism, the visual system captures the precise degradation of high-carbon steel. The erratic distribution of rust and micro-pitting suggests a tangible history, avoiding the repetitive patterns that typically betray digital origins.",
      },
      {
        num: "02",
        label: "Kinetic Light Scattering",
        description:
          'The motion blur isn\'t a uniform smear; it reflects a sophisticated understanding of light interaction. As the tool descends toward the concrete, the specularity shifts along the forged edges, creating a "shutter-accurate" representation of velocity that captures the authentic way light breaks across a moving, textured metallic plane.',
      },
    ],
  },
  {
    id: "02",
    title: "Structural Decay 04",
    img: "/images/oxide_flaking_thermal_decay_macro_bsvs_202603190754.png",
    status: "DEGRADING",
    telemetry: "ISO 1600 · 1/250",
    datum: "Macro Oxide · Strata Study",
    details: [
      {
        num: "01",
        label: "Material Stratification",
        description:
          "The brittle, curled edges of the flaking iron oxide exhibit accurate tensile stress and structural degradation. This layering simulates exactly how physical matter fractures and separates under environmental decay.",
      },
      {
        num: "02",
        label: "Specular Granularity",
        description:
          "Directional lighting casts deep, absolute shadows beneath lifted strata while catching micro-specular highlights on unoxidized metallic fragments. This interplay establishes a profound sense of tactile reality.",
      },
    ],
  },
  {
    id: "03",
    title: "Fluid Dynamics 11",
    img: "/images/fluid_dynamics_bsvs_202603291326.png",
    status: "COMPUTING",
    telemetry: "ISO 400 · 1/1000",
    datum: "Capillary Impact · Wet Boundary",
    details: [
      {
        num: "01",
        label: "Capillary Action & Transition",
        description:
          "The visual system accurately simulates moisture wicking upward on the canvas pant leg. The irregular, jagged border between the dry, porous grain of the fabric and the saturated, heavy tonal weight of the wet hem demonstrates a deep understanding of physical material properties.",
      },
      {
        num: "02",
        label: "Kinetic Fluid Dynamics",
        description:
          "The splash is a mathematically precise freeze-frame of chaos. Suspended droplets vary in volume and velocity, each acting as a microscopic optical lens where harsh, directional light refracts to create sharp, specular highlights and distinct micro-shadows.",
      },
      {
        num: "03",
        label: "Differential Weathering",
        description:
          "The leather boot exhibits deep structural creasing and micro-abrasions. The Engineered Visuals calculate exactly how light behaves—becoming highly reflective over the smooth, wet leather while remaining matte and absorptive where the material is scuffed.",
      },
    ],
  },
  {
    id: "04",
    title: "Thermal Shift 09",
    img: "/images/cyborg_thermal_shift_bsvs_202603291346.png",
    status: "STABLE",
    telemetry: "ISO 200 · 1/2000",
    datum: "Subsurface Heat · Armature Study",
    details: [
      {
        num: "01",
        label: "Thermal Material Degradation",
        description:
          'The transition between the organic dermis and the internal armature exhibits advanced material logic. We see asymmetrical carbonization at the tissue\'s edge—irregular, volumetric curling that mimics high-intensity heat exposure—juxtaposed with the metallic "heat-tinting" (oxidation gradients of blue and purple) on the core cylinder.',
      },
      {
        num: "02",
        label: "Subsurface Light Transport",
        description:
          "The luminescence from the wrist cavity isn't a flat overlay. It utilizes precise subsurface scattering, where light bleeds through the translucent layers of the surrounding tissue. This interaction creates a warm, internal glow that obeys the laws of organic physics, correctly calculating shadow falloff across the underside of the digits and sleeve fabric.",
      },
    ],
  },
  {
    id: "05",
    title: "Optical Refraction 02",
    img: "/images/prism_light_optical_refraction_202603291351.png",
    status: "ACTIVE",
    telemetry: "ISO 640 · 1/800",
    datum: "Dispersion Prism · Crown Glass",
    details: [
      {
        num: "01",
        label: "Particulate Density",
        description:
          "The realism is anchored by micro-abrasions, structural chips along the glass edge, and the exact scattering of settled dust on the front plane. This grounds the object in a physical, tangible environment rather than a sterile digital vacuum.",
      },
      {
        num: "02",
        label: "Volumetric Atmospheric",
        description:
          "The incident white light and resulting chromatic dispersion interact dynamically with suspended atmospheric dust. This creates a dense, volumetric presence, allowing the viewer to perceive the exact physical volume the light occupies.",
      },
      {
        num: "03",
        label: "Internal Refraction",
        description:
          "Capturing the chaotic beauty of light hitting microscopic internal fractures. The visual calculates not just the primary exit beam, but the internal structural flaws of the glass medium according to strict optical physics.",
      },
    ],
  },
  {
    id: "06",
    title: "Biological Stress 07",
    img: "/images/human_bio_fatigue_bsvs_202603291319.png",
    status: "LOCKED",
    telemetry: "ISO 3200 · 1/60",
    datum: "Anatomical Load · Workbench",
    details: [
      {
        num: "01",
        label: "Volumetric Particulate Scattering",
        description:
          "The atmosphere is defined by precise light interaction with suspended dust. The light does not merely overlay the subject; it wraps around the anatomy and adheres to physical falloff logic, creating deep environmental authenticity.",
      },
      {
        num: "02",
        label: "Micro-Surface Fidelity",
        description:
          "Interaction of light on the workbench demonstrates advanced material logic. Specular highlights map flawlessly to the greasy, uneven texture of the metal, creating a stark contrast against the matte, grime-layered uniform.",
      },
      {
        num: "03",
        label: "Anatomical Tension",
        description:
          "Visual weight is anchored by the compression of the hands against the surface and the visible tension in the forearm musculature. This physical logic prevents the subject from floating, locking them into the geometry of the space.",
      },
    ],
  },
];

/* Tab 2: High-Velocity Audits [07–12] */
const HIGH_VELOCITY_AUDITS: AuditPlate[] = [
  {
    id: "07",
    title: "Hemodynamic Coupling",
    img: "/images/sienna_nearmiss_bsvs_202604050905.png",
    status: "ACTIVE",
    telemetry: "1/8000 s · Mach 1.2",
    datum: "Ballistic Transit · Shock Boundary",
    details: [
      {
        num: "01",
        label: "Translational Kinetic Blur",
        description:
          "Supersonic transit exceeds the shutter integration window, stretching metallic specular highlights into a directional gradient along the flight axis and diffusing trailing particulate.",
      },
      {
        num: "02",
        label: "Acoustic Impedance Shockwave",
        description:
          "Rapid atmospheric displacement creates a steep pressure gradient across the epidermal interface, producing transient compressive ripples and localized refractive lensing.",
      },
      {
        num: "03",
        label: "Corneal Specular Irregularity",
        description:
          "The convex ocular surface compresses incident studio illumination into a curved hemispherical reflection, preserving phase continuity across the ambient tear film.",
      },
    ],
  },
  {
    id: "08",
    title: "Volumetric Conservation",
    img: "/images/sienna_event_bsvs_202604050904.png",
    status: "COMPUTING",
    telemetry: "1/6400 s · 4K RAW",
    datum: "Hydrodynamic Shear · Phase Lock",
    details: [
      {
        num: "01",
        label: "Structural Fatigue",
        description:
          "Under peak kinetic loading, high-viscosity fluid holds temporary geometric coherence before fracturing, demonstrating calculated structural continuity rather than random noise.",
      },
      {
        num: "02",
        label: "Substrate Impedance",
        description:
          "Internal cavitation shifts the refractive index profile across the semi-solid medium as molecular bonds yield along the hyper-velocity penetration tract.",
      },
      {
        num: "03",
        label: "Optical Shutter Limit",
        description:
          "Predictable motion blur on high-frequency ejecta anchors the frame in physical camera mechanics where particulate speed outruns mechanical exposure time.",
      },
    ],
  },
  {
    id: "09",
    title: "Energy Transfer Limits",
    img: "/images/sienna_hematoma_bsvs_202604050946.png",
    status: "DEGRADING",
    telemetry: "1/5000 s · IOR 1.38",
    datum: "Cavitation Matrix · Hydrogel Block",
    details: [
      {
        num: "01",
        label: "Viscoelastic Hysteresis",
        description:
          "Radial kinetic dissipation exceeds the hydrogel elastic threshold, leaving a persistent vacuum cavity and secondary stress fractures along the energy tract.",
      },
      {
        num: "02",
        label: "Mie Particulate Scattering",
        description:
          "Dense suspended debris within the cavitation zone increases optical extinction, attenuating transmitted light and breaking refractive continuity.",
      },
      {
        num: "03",
        label: "Specular Dioptric Refraction",
        description:
          "Boundary index shifts between air and the gelatinous block introduce lateral chromatic dispersion and warp background instrumentation geometry.",
      },
    ],
  },
  {
    id: "10",
    title: "Kinetic Deformation",
    img: "/images/sienna_robot_bsvs_202604050951.png",
    status: "LOCKED",
    telemetry: "1/4000 s · Al-7075",
    datum: "Ductile Fracture · Synthetic Chassis",
    details: [
      {
        num: "01",
        label: "Structural Fatigue & Kinetic Deformation",
        description:
          "Radial stress fractures and ductile collapse at the cranial impact site register kinetic energy exceeding material yield strength across the metallic substrate.",
      },
      {
        num: "02",
        label: "Temporal Displacement & Velocity Smearing",
        description:
          "Angular acceleration around the cervical joint smears mechanical striations along the rotational vector, corroborating violent force transfer.",
      },
      {
        num: "03",
        label: "Specular Irregularity",
        description:
          "Anisotropic overhead reflections trace newly deformed surface normals and drop off sharply along jagged fracture edges.",
      },
    ],
  },
  {
    id: "11",
    title: "Biological Thermodynamics",
    img: "/images/extreme_cold_bsvs_202604101950.png",
    status: "COMPUTING",
    telemetry: "-28 °C · ISO 640",
    datum: "Cryogenic Dermis · Thermal Sink",
    details: [
      {
        num: "01",
        label: "Crystalline Deposition",
        description:
          "Hoar frost accumulates along dermal and fibrous micro-surfaces through direct vapor-to-solid phase transition under extreme thermal loss.",
      },
      {
        num: "02",
        label: "Subsurface Scattering",
        description:
          "Photonic penetration through compacted snow and translucent dermis preserves radiance consistency inside a high-albedo environment.",
      },
      {
        num: "03",
        label: "Dermal Cyanosis",
        description:
          "Peripheral vasoconstriction alters subcutaneous hemoglobin absorption, shifting reflected light toward cool blue wavelengths as a forensic thermal indicator.",
      },
    ],
  },
  {
    id: "12",
    title: "Aerodynamic Velocity",
    img: "/images/aerodynamic_velocity_bsvs_202604102032.png",
    status: "ACTIVE",
    telemetry: "1/10000 s · f/2.0",
    datum: "Ejecta Plume · Shear Boundary",
    details: [
      {
        num: "01",
        label: "Particulate Attenuation & Fluid Dynamics",
        description:
          "A high-velocity ejecta plume separates crisp micro-specular highlights on spherical droplets from matte solid debris across fluctuating density bands.",
      },
      {
        num: "02",
        label: "Specular Irregularity",
        description:
          "Environmental weathering and particulate accumulation break cohesive dermal sheen into matte micro-shadowed patches.",
      },
      {
        num: "03",
        label: "Spatial Frequency Decay",
        description:
          "Controlled focal falloff and atmospheric attenuation reduce distal texture frequency, anchoring three-dimensional volume around the foreground plane.",
      },
    ],
  },
];

type TabKey = "core" | "velocity";

export default function BlueprintAudits() {
  const [activeTab, setActiveTab] = useState<TabKey>("core");
  const [expandedPlates, setExpandedPlates] = useState<Record<string, boolean>>({});
  const [lightboxPlate, setLightboxPlate] = useState<AuditPlate | null>(null);

  useEffect(() => {
    if (!lightboxPlate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxPlate(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPlate]);

  const toggleDetails = (id: string) => {
    setExpandedPlates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderAuditGrid = (plates: AuditPlate[]) => (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {plates.map((plate) => {
        const isOpen = !!expandedPlates[plate.id];
        return (
          <ExhibitPlate
            key={plate.id}
            plateCode={plate.id}
            title={plate.title}
            telemetry={plate.telemetry}
            status={plate.status}
            footerSlot={
              <div className="pt-2 rule-t flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 font-mono-bp type-small text-[var(--ink-secondary)]">
                  <span>{plate.datum}</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleDetails(plate.id)}
                    aria-expanded={isOpen}
                    className="flex-1 px-3.5 py-2 rounded-sm rule-strong bg-[#132A5A] text-[var(--ink-white)] font-bold type-small hover:bg-[var(--ink-white)] hover:text-[var(--ink-on-light)] transition-colors duration-150 cursor-pointer"
                  >
                    {isOpen ? "Hide Forensic Why" : "Forensic Why"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxPlate(plate)}
                    className="px-3.5 py-2 rounded-sm rule-all bg-[#0A1630] text-[var(--ink-primary)] type-small hover:border-[var(--ink-white)] hover:text-white transition-colors duration-150 cursor-pointer"
                  >
                    Zoom
                  </button>
                </div>

                {isOpen && (
                  <div className="mt-1 p-3.5 rounded-sm rule-all bg-[#0A1630] space-y-3">
                    {plate.details.map((d) => (
                      <div key={d.num}>
                        <div className="font-mono-bp type-small font-bold text-[var(--ink-white)]">
                          {d.num} · {d.label}
                        </div>
                        <p className="type-small text-[var(--ink-secondary)] mt-1">
                          {d.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            }
          >
            <button
              type="button"
              onClick={() => setLightboxPlate(plate)}
              className="block w-full aspect-square overflow-hidden cursor-zoom-in text-left"
              aria-label={`Inspect ${plate.title} full resolution`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={plate.img}
                alt={`${plate.title} — forensic material audit plate ${plate.id}`}
                className="w-full h-full object-cover transition-transform duration-200 hover:scale-[1.03]"
              />
            </button>
          </ExhibitPlate>
        );
      })}
    </div>
  );

  return (
    <section
      id="audits"
      className="fold-crease px-5 sm:px-8 lg:px-12 py-16 sm:py-24"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="type-h2">Visual Audit</h2>
          <p className="type-body mt-3">
            Verified studio material captures and high-velocity kinetic studies
            mounted inside calibrated Blueprint exhibit plates.
          </p>
        </div>

        {/* Connected 2-Tab Blueprint Switcher */}
        <div
          role="tablist"
          aria-label="Visual audit exhibit categories"
          className="flex flex-col sm:inline-flex sm:flex-row rule-strong rounded-sm bg-[#0D1E45] overflow-hidden shrink-0"
        >
          {(
            [
              { key: "core", label: "Core Material Audits [01–06]" },
              { key: "velocity", label: "High-Velocity Audits [07–12]" },
            ] as const
          ).map((tab, idx) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                id={`audit-tab-${tab.key}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="audit-tabpanel"
                onClick={() => setActiveTab(tab.key)}
                className={`w-full sm:w-auto px-4 py-2.5 type-small font-bold transition-colors duration-150 cursor-pointer text-left ${
                  idx > 0
                    ? "border-t border-[var(--rule-thin)] sm:border-t-0 sm:border-l sm:border-[var(--rule-thin)]"
                    : ""
                } ${
                  active
                    ? "bg-[var(--ink-white)] text-[var(--ink-on-light)]"
                    : "text-[var(--ink-primary)] hover:bg-[var(--ink-white)]/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panel Content */}
      <div id="audit-tabpanel" role="tabpanel">
        {activeTab === "core" && renderAuditGrid(CORE_AUDITS)}
        {activeTab === "velocity" && renderAuditGrid(HIGH_VELOCITY_AUDITS)}
      </div>

      {/* Accessible Blueprint Lightbox Modal */}
      {lightboxPlate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxPlate.title} full inspection`}
          className="fixed inset-0 z-50 bg-[#070E1F]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          onClick={() => setLightboxPlate(null)}
        >
          <div
            className="w-full max-w-5xl rule-double rounded-sm bg-[#10244E] overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 rule-b bg-[#0A1630] flex items-center justify-between gap-4">
              <div className="font-mono-bp type-small text-[var(--ink-white)] font-bold">
                PL. {lightboxPlate.id} — {lightboxPlate.title} ({lightboxPlate.telemetry})
              </div>
              <button
                type="button"
                onClick={() => setLightboxPlate(null)}
                className="px-3.5 py-1.5 rounded-sm rule-strong bg-[#132A5A] text-[var(--ink-white)] font-bold type-small hover:bg-[var(--ink-white)] hover:text-[var(--ink-on-light)] transition-colors duration-150 cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-[#081226] flex items-center justify-center p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={lightboxPlate.img}
                  alt={lightboxPlate.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>
              <div className="lg:col-span-5 p-5 sm:p-6 rule-t lg:border-t-0 lg:border-l lg:border-[var(--rule-thin)] bg-[#0D1E45] space-y-4 overflow-y-auto max-h-[70vh]">
                <div className="font-mono-bp type-small text-[var(--ink-secondary)]">
                  {lightboxPlate.datum} · STATUS: {lightboxPlate.status}
                </div>
                {lightboxPlate.details.map((d) => (
                  <div key={d.num} className="pt-3 rule-t">
                    <h3 className="font-mono-bp type-small font-bold text-[var(--ink-white)]">
                      {d.num} · {d.label}
                    </h3>
                    <p className="type-small text-[var(--ink-secondary)] mt-1.5">
                      {d.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
