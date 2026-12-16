import React from "react";

const SCOPE_ROWS = [
  {
    item: "A-01",
    system: "Zero Mandate Engine",
    fn: "Deterministic validation, lighting falloff, and contact geometry enforcement",
    format: "Headless render pipeline and audit specs",
  },
  {
    item: "A-02",
    system: "Hybrid Web and Cinema",
    fn: "Code-driven spatial scenes paired with photorealistic compositing passes",
    format: "Interactive browser builds and master video",
  },
  {
    item: "A-03",
    system: "Original Virtual Talent",
    fn: "Proprietary studio-created character identities with cross-shot consistency",
    format: "Controlled character sheets and motion assets",
  },
  {
    item: "A-04",
    system: "Cutline Assembly Workflow",
    fn: "Structured timeline sifting, audio pacing, and budgeted transition discipline",
    format: "Frame-accurate editorial timelines",
  },
];

export default function BlueprintScope() {
  return (
    <section
      id="scope"
      className="fold-crease px-5 sm:px-8 lg:px-12 py-16 sm:py-24"
    >
      <div className="max-w-2xl">
        <h2 className="type-h2">Studio architecture and production scope</h2>
        <p className="type-body mt-4">
          Modular systems built for repeatable studio delivery across
          interactive web builds and master cinema timelines.
        </p>
      </div>

      {/* Blueprint Schedule Table (A-01 to A-04) */}
      <div className="mt-10 overflow-x-auto rule-double rounded-sm bg-[#0D1E45]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="rule-b type-small text-[var(--ink-white)] bg-[#0A1630]">
              <th scope="col" className="py-3.5 px-5 font-mono-bp font-bold">
                Item
              </th>
              <th scope="col" className="py-3.5 px-5 font-bold">
                System
              </th>
              <th scope="col" className="py-3.5 px-5 font-bold">
                Primary function
              </th>
              <th scope="col" className="py-3.5 px-5 font-bold">
                Delivery format
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(231,240,249,0.22)] type-small">
            {SCOPE_ROWS.map((row) => (
              <tr
                key={row.item}
                className="hover:bg-[var(--ink-white)]/6 transition-colors duration-150"
              >
                <td className="py-4 px-5 font-mono-bp font-bold text-[var(--ink-white)] align-top whitespace-nowrap">
                  {row.item}
                </td>
                <td className="py-4 px-5 font-bold text-[var(--ink-white)] align-top whitespace-nowrap">
                  {row.system}
                </td>
                <td className="py-4 px-5 text-[var(--ink-secondary)] align-top">
                  {row.fn}
                </td>
                <td className="py-4 px-5 text-[var(--ink-primary)] align-top">
                  {row.format}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* General Drafting Note (Zero internal debug readouts) */}
      <div className="mt-8 p-5 rule-strong rounded-sm blueprint-hatch bg-[#0D1E45]/75">
        <p className="type-note">
          General note: All projections drawn in orthographic or oblique
          convention. Contact geometry, radiometric falloff, and typography
          isolation are verified prior to optical sign-off.
        </p>
      </div>
    </section>
  );
}
