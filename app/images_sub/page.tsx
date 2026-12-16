import React from "react";
import BlueprintShell from "../components/BlueprintShell";
import ExhibitPlate from "../components/ExhibitPlate";

interface MediaItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  visual: string;
  src: string;
  type: "image" | "video";
}

const SLIDES: MediaItem[] = [
  {
    id: "frame-1",
    number: "01",
    title: "Cinematic Angle",
    subtitle: "SDF Primary Capture",
    visual: "Signed distance field — primary camera extraction.",
    src: "/images_sub/A_cinematic_new_camera_angle_202605300746.jpeg",
    type: "image",
  },
  {
    id: "frame-2",
    number: "02",
    title: "Cinematic Angle",
    subtitle: "SDF Variant I",
    visual: "Camera offset — geometric field shift variant.",
    src: "/images_sub/A_cinematic_new_camera_angle_202605300746%20(1).jpeg",
    type: "image",
  },
  {
    id: "frame-3",
    number: "03",
    title: "Cinematic Angle",
    subtitle: "SDF Variant II",
    visual: "Secondary parallax — distance boundary re-evaluation.",
    src: "/images_sub/A_cinematic_new_camera_angle_202605300746%20(2).jpeg",
    type: "image",
  },
  {
    id: "frame-4",
    number: "04",
    title: "Cinematic Angle",
    subtitle: "SDF Variant III",
    visual: "Tertiary extraction — material-boundary convergence.",
    src: "/images_sub/A_cinematic_new_camera_angle_202605300746%20(3).jpeg",
    type: "image",
  },
  {
    id: "frame-5",
    number: "05",
    title: "Signal Distance Field",
    subtitle: "SDF Motion Capture — 9×16",
    visual: "Vertical signal distance field — kinetic runtime extraction.",
    src: "/images_sub/signal_distance_field_9x16_202605300804.mp4",
    type: "video",
  },
  {
    id: "frame-6",
    number: "06",
    title: "Signed Distance Fields",
    subtitle: "SDF Runtime Sequence",
    visual: "Full signed distance field render — procedural boundary mapping.",
    src: "/images_sub/signed_distance_fields_202605300741.mp4",
    type: "video",
  },
];

export default function ImagesSubPage() {
  return (
    <BlueprintShell
      drawingNumber="BSVS-007"
      sheetTitle="Signed Distance Field Gallery"
      activePath="/images_sub"
    >
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="max-w-3xl">
          <h1 className="type-hero">Signed Distance Field Gallery</h1>
          <p className="type-body mt-4">
            Six forensic captures documenting signed distance field rendering —
            cinematic stills and kinetic motion sequences.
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

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SLIDES.map((item) => (
            <div key={item.id} id={item.id} className="scroll-mt-24">
              <ExhibitPlate
                plateCode={item.number}
                title={`${item.title} — ${item.subtitle}`}
                telemetry={item.type === "video" ? "MP4 · SDF Sequence" : "JPEG · SDF Still"}
                status="VERIFIED"
                footerSlot={
                  <p className="type-small text-[var(--ink-secondary)] pt-1">
                    {item.visual}
                  </p>
                }
              >
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    controlsList="nodownload"
                    className="w-full aspect-video block bg-[#081226]"
                  />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={item.src}
                    alt={item.visual}
                    loading="lazy"
                    className="w-full h-auto block bg-[#081226]"
                  />
                )}
              </ExhibitPlate>
            </div>
          ))}
        </div>
      </section>
    </BlueprintShell>
  );
}
