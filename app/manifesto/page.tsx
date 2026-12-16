import React from "react";
import Link from "next/link";
import BlueprintShell from "../components/BlueprintShell";
import ExhibitPlate from "../components/ExhibitPlate";

const PARAGRAPHS = [
  "Every aircraft that has ever flown did so inside a mathematical framework with a hole in it.",
  "The Navier-Stokes equations describe the motion of viscous fluids. They are the fundamental laws governing everything from weather forecasts to hemodynamics and the air moving over a wing.",
  "The hole is the Clay Mathematics Institute's Millennium Prize problem. A million dollars has been on the table since the year 2000 because, in three dimensions, nobody has proved that smooth, globally-defined solutions exist for all time. It remains one of the seven great unsolved problems in mathematics.",
  "And yet every aircraft still flies.",
  "The engineering world has operated for a century inside an incomplete theory and produced results indistinguishable from reality. Which means completeness was never the prerequisite. The constraint structure was.",
  "The equations encode the right physics. The constraints—conservation of momentum, incompressibility, and viscous dissipation—are load-bearing. The proof of global smoothness is not. We confused mathematical closure with physical truth, and the confusion cost us nothing in practice because the scaffolding was correct.",
  "This is not a story about fluids. It is a story about how working systems actually work. Biological systems, economies, generative models, and creative practices—none of them wait for complete theories before operating. They run on correctly structured constraints inside partial understanding. The scaffolding does the work. Completeness is a mathematical aesthetic, not a precondition for building.",
  "Stop waiting for closed-form understanding before you build.",
];

export default function ManifestoPage() {
  return (
    <BlueprintShell
      drawingNumber="BSVS-004"
      sheetTitle="Design Manifesto — Constraint Structure"
      activePath="/manifesto"
    >
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="max-w-3xl">
          <h1 className="type-hero">Design Manifesto</h1>
          <p className="font-mono-bp type-small text-[var(--ink-secondary)] mt-4">
            Be Still Visual Studio LLC · Dallas, Texas · Constraint Scaffolding
            Statement
          </p>

          <div className="mt-10 space-y-7">
            {PARAGRAPHS.map((text, idx) => {
              const isThesis = idx === 0 || idx === 3 || idx === 7;
              return (
                <React.Fragment key={idx}>
                  <div
                    className={
                      isThesis
                        ? "pl-5 border-l-4 border-[var(--ink-white)]"
                        : "pl-5 border-l border-[var(--rule-strong)]"
                    }
                  >
                    <p
                      className={
                        isThesis
                          ? "text-xl sm:text-2xl font-bold text-[var(--ink-white)] leading-snug"
                          : "type-body"
                      }
                    >
                      {text}
                    </p>
                  </div>

                  {idx === 4 && (
                    <div className="my-8">
                      <ExhibitPlate
                        plateCode="M-01"
                        title="The Zero Mandate Manifesto — Master Cut"
                        telemetry="16:9 · 1920×1080 · 24 fps · 15.0s"
                        status="VERIFIED"
                      >
                        <video
                          src="/video/PL_M01_Manifesto_16x9_Master.mp4"
                          poster="/video/PL_M01_poster.jpg"
                          controls
                          playsInline
                          preload="metadata"
                          controlsList="nodownload"
                          className="w-full aspect-video block bg-[#081226]"
                        />
                      </ExhibitPlate>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Direct Inquiries & Cross-Links */}
          <div className="mt-14 pt-8 rule-t flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="font-mono-bp type-small text-[var(--ink-secondary)]">
                DIRECT STUDIO INQUIRIES
              </div>
              <div className="mt-1.5 flex flex-wrap gap-x-6 gap-y-2 font-mono-bp type-small font-bold">
                <a
                  href="mailto:mkd@bestillvisualstudio.com"
                  className="text-[var(--ink-white)] underline underline-offset-4 hover:text-white"
                >
                  mkd@bestillvisualstudio.com
                </a>
                <a
                  href="mailto:marvin@thezeromandate.com"
                  className="text-[var(--ink-white)] underline underline-offset-4 hover:text-white"
                >
                  marvin@thezeromandate.com
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/#audits"
                className="px-5 py-2.5 rounded-sm bg-[var(--ink-white)] text-[var(--ink-on-light)] font-bold type-small hover:bg-white transition-colors duration-150"
              >
                Inspect Visual Audits
              </Link>
              <Link
                href="/thezeromandate"
                className="px-5 py-2.5 rounded-sm rule-strong bg-[#0D1E45] text-[var(--ink-white)] font-bold type-small hover:bg-[var(--ink-white)] hover:text-[var(--ink-on-light)] transition-colors duration-150"
              >
                Developer Hub
              </Link>
            </div>
          </div>
        </div>
      </section>
    </BlueprintShell>
  );
}
