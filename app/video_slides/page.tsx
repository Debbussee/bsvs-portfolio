import React from "react";
import BlueprintShell from "../components/BlueprintShell";
import ExhibitPlate from "../components/ExhibitPlate";

const SLIDES = [
  {
    id: "slide-1",
    number: "01",
    title: "The Premise",
    subtitle: "The End of Digital Glaze",
    visual: '"Humanoid Volume" material fusion collapse.',
    src: "/images/humanoid_volume_metallic_bsvs_202605171026.mp4",
  },
  {
    id: "slide-2",
    number: "02",
    title: "The Solution",
    subtitle: "The Zero Mandate Engine",
    visual: '"Demi Cyborg" extraction.',
    src: "/images/biological_frame_bsvs_202604201330.mp4",
  },
  {
    id: "slide-3",
    number: "03",
    title: "The Mathematical Scaffolding",
    subtitle: "iDNS & Navier-Stokes",
    visual: '"Tensile Failure & Fluid Dynamics" extraction.',
    src: "/images/initialization_kinetic_bsvs_202605182059.mp4",
  },
  {
    id: "slide-4a",
    number: "04a",
    title: "The Hardware Mandate",
    subtitle: "The DGX Spark",
    visual: '"OpenShell Runtime Isolation" — The Red Energy Cage.',
    src: "/images/bsvs_cage_nervous_system_auditor_202605182057.mp4",
  },
  {
    id: "slide-4b",
    number: "04b",
    title: "The Hardware Mandate",
    subtitle: "The DGX Spark",
    visual: '"NemoClaw Actuator" bounding box.',
    src: "/images/bsvs_control_nervous_system%E2%80%A6_202605182055.mp4",
  },
];

export default function VideoSlidesPage() {
  return (
    <BlueprintShell
      drawingNumber="BSVS-006"
      sheetTitle="Protocol Extraction Video Deck"
      activePath="/video_slides"
    >
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="max-w-3xl">
          <h1 className="type-hero">Protocol Extraction Slides</h1>
          <p className="type-body mt-4">
            Five forensic extractions documenting the material-truth rendering
            pipeline from premise to hardware mandate.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {SLIDES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-3.5 py-2 rounded-sm rule-strong bg-[#0D1E45] font-mono-bp type-small font-bold text-[var(--ink-white)] hover:bg-[var(--ink-white)] hover:text-[var(--ink-on-light)] transition-colors duration-150"
              >
                {s.number} · {s.subtitle}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 space-y-10 max-w-4xl">
          {SLIDES.map((slide) => (
            <div key={slide.id} id={slide.id} className="scroll-mt-24">
              <ExhibitPlate
                plateCode={slide.number}
                title={`${slide.title} — ${slide.subtitle}`}
                telemetry="MP4 · Extraction Deck"
                status="VERIFIED"
                footerSlot={
                  <p className="type-small text-[var(--ink-secondary)] pt-1">
                    {slide.visual}
                  </p>
                }
              >
                <video
                  src={slide.src}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  controlsList="nodownload"
                  className="w-full aspect-video block bg-[#081226]"
                />
              </ExhibitPlate>
            </div>
          ))}
        </div>
      </section>
    </BlueprintShell>
  );
}
