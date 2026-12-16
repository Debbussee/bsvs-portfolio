import React from "react";
import Link from "next/link";
import BlueprintShell from "../components/BlueprintShell";

const TIMELINE = [
  {
    code: "T-01",
    badge: "Academic Matrix",
    title: "Foundational Engineering & Design Monolith",
    body: "Marvin DeBouse secures an Electronic Engineering Technology degree from the DeVry Institute of Technology, establishing a core competency in hardware architectures and systems logic. He subsequently couples this technical foundation with a degree in Graphic Design from Remington College, merging analytical engineering with visual theory.",
  },
  {
    code: "T-02",
    badge: "17-Year Tenure",
    title: "Industrial Process Engineering & Scaled Fabrication",
    body: "Marvin serves as a Process Engineering Technician for STMicroelectronics. Across nearly two decades within high-yield semiconductor fabrication environments, he masters sub-micron process stability, deterministic equipment calibration, and rigorous micro-architecture protocols—the direct genetic precursor to the Zero Mandate framework.",
  },
  {
    code: "T-03",
    badge: "4-Year Tenure",
    title: "Photonics & Infrastructure Deployment",
    body: "Marvin transitions into telecommunications infrastructure as a Fiber Optic Technician for AT&T, orchestrating physical-layer light transmission, signal integrity, and critical network routing.",
  },
  {
    code: "T-04",
    badge: "Corporate Matrix",
    title: "Strategic Enterprise & Human Capital Operations",
    body: "La Chaunia DeBouse establishes an extensive operational footprint across high-stakes corporate environments. Her background includes driving Human Resource Operations for the Dallas Independent School District, managing complex liability frameworks as a Claims Adjuster for State Farm Mutual Insurance, and steering asset administration as an Associate Manager for the Tivoli Apartment Community.",
  },
  {
    code: "T-05",
    badge: "Academic Matrix",
    title: "Institutional Alignment & Communications Governance",
    body: "La Chaunia completes her Bachelor’s degree in Communications at Dallas Baptist University, cementing an executive skill set tailored for high-authority negotiation, strategic organizational scaling, and institutional partnership structures.",
  },
  {
    code: "T-06",
    badge: "Current Epoch",
    title: "Consolidation: Be Still Visual Studio LLC",
    body: "The lifetimes of engineering rigor, network infrastructure, corporate liability management, and systemic design converge. Marvin DeBouse steps into the role of Founder & Technical Director to engineer the Zero Mandate Engine Core and pilot GPU compute orchestration. La Chaunia DeBouse assumes command of Corporate Governance, Entity Operations, & Strategic Partnership Management, establishing the legal, fiscal, and enterprise runway for the studio's deployments.",
  },
];

export default function TransparencyPage() {
  return (
    <BlueprintShell
      drawingNumber="BSVS-003"
      sheetTitle="Founder & Core Team — Transparency Audit"
      activePath="/transparency"
    >
      {/* Opening Sheet Header */}
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="max-w-3xl">
          <h1 className="type-hero">
            Executive Leadership &amp; Origin History
          </h1>
          <p className="type-body mt-5 pl-5 border-l-4 border-[var(--ink-white)]">
            Be Still Visual Studio LLC operates on a foundational paradigm where
            raw physical science intersects with high-fidelity digital systems.
            Founded by Marvin DeBouse and partnered with La Chaunia DeBouse, the
            studio’s corporate and technical architecture is forged from over
            two decades of deep industrial process engineering, telecom
            infrastructure, and enterprise operations.
          </p>
        </div>

        {/* Leadership Profile Plates */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Marvin DeBouse */}
          <article className="rule-double rounded-sm bg-[#0D1E45] flex flex-col justify-between overflow-hidden">
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 pb-5 rule-b">
                <div>
                  <h2 className="type-h2">Marvin DeBouse</h2>
                  <p className="font-mono-bp type-small font-bold text-[var(--ink-secondary)] mt-1">
                    Founder &amp; Technical Director
                  </p>
                </div>
                <a
                  href="https://www.linkedin.com/in/marvin-debouse-148a673b9/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-sm rule-strong bg-[#0A1630] font-mono-bp type-small font-bold text-[var(--ink-white)] hover:bg-[var(--ink-white)] hover:text-[var(--ink-on-light)] transition-colors duration-150 shrink-0"
                >
                  LinkedIn
                </a>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="font-mono-bp type-small font-bold text-[var(--ink-white)]">
                    Core Mandate
                  </div>
                  <p className="type-body mt-1">
                    Systems architecture, Zero Mandate Engine Core development,
                    and forensic AI pipeline design.
                  </p>
                </div>
                <div>
                  <div className="font-mono-bp type-small font-bold text-[var(--ink-white)]">
                    Specialization
                  </div>
                  <p className="type-body mt-1">
                    High-scale GPU compute orchestration, hardware-level
                    simulation logic, and the eradication of subjective
                    generative drift through deterministic physical laws.
                  </p>
                </div>
              </div>
            </div>
            <div className="px-6 sm:px-8 py-3.5 rule-t bg-[#0A1630] font-mono-bp type-small text-[var(--ink-secondary)]">
              NODE: ZME_CORE_ARCHITECT
            </div>
          </article>

          {/* La Chaunia DeBouse */}
          <article className="rule-double rounded-sm bg-[#0D1E45] flex flex-col justify-between overflow-hidden">
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 pb-5 rule-b">
                <div>
                  <h2 className="type-h2">La Chaunia DeBouse</h2>
                  <p className="font-mono-bp type-small font-bold text-[var(--ink-secondary)] mt-1">
                    Partner &amp; Operations Review
                  </p>
                </div>
                <a
                  href="https://www.linkedin.com/in/la-chaunia-debouse-05756a47/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-sm rule-strong bg-[#0A1630] font-mono-bp type-small font-bold text-[var(--ink-white)] hover:bg-[var(--ink-white)] hover:text-[var(--ink-on-light)] transition-colors duration-150 shrink-0"
                >
                  LinkedIn
                </a>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="font-mono-bp type-small font-bold text-[var(--ink-white)]">
                    Core Mandate
                  </div>
                  <p className="type-body mt-1">
                    Managing the studio&apos;s corporate legal infrastructure,
                    fiscal compliance, and enterprise market deployment.
                  </p>
                </div>
                <div>
                  <div className="font-mono-bp type-small font-bold text-[var(--ink-white)]">
                    Specialization
                  </div>
                  <p className="type-body mt-1">
                    Structuring institutional joint ventures, risk mitigation,
                    human capital optimization, and operational scalability.
                  </p>
                </div>
              </div>
            </div>
            <div className="px-6 sm:px-8 py-3.5 rule-t bg-[#0A1630] font-mono-bp type-small text-[var(--ink-secondary)]">
              NODE: GOV_CORP_OFFICER
            </div>
          </article>
        </div>
      </section>

      {/* Technical & Corporate Timeline */}
      <section className="fold-crease px-5 sm:px-8 lg:px-12 py-14 sm:py-20 bg-[#112650]/45">
        <div className="max-w-3xl">
          <h2 className="type-h2">Technical &amp; Corporate Timeline</h2>
          <p className="type-body mt-3">
            The cross-disciplinary expertise that defines the studio&apos;s
            operational framework spans technical precision, engineering
            discipline, and corporate governance:
          </p>
        </div>

        <ol className="mt-10 space-y-5">
          {TIMELINE.map((item) => (
            <li
              key={item.code}
              className="rule-double rounded-sm bg-[#0D1E45] p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
            >
              <div className="lg:col-span-3 font-mono-bp type-small">
                <div className="font-bold text-[var(--ink-white)]">
                  {item.code}
                </div>
                <div className="text-[var(--ink-secondary)] mt-1">
                  {item.badge}
                </div>
              </div>
              <div className="lg:col-span-9">
                <h3 className="type-h3 text-lg">{item.title}</h3>
                <p className="type-body mt-2">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* Corporate Governance Node */}
        <div className="mt-12 p-6 sm:p-8 rule-double rounded-sm bg-[#0A1630] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="font-mono-bp type-small font-bold text-[var(--ink-white)]">
              GOVERNANCE_NODE // ZME_ENTITY_REGISTRY
            </div>
            <p className="type-body mt-2">
              Corporate Governance Node: Be Still Visual Studio LLC is a legally
              registered corporate entity in the State of Texas, USA. Technical
              operations, bare-metal container orchestration pipelines, and
              deterministic asset validation schemas are maintained under active
              Texas LLC filing matrices.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/thezeromandate"
              className="px-5 py-2.5 rounded-sm bg-[var(--ink-white)] text-[var(--ink-on-light)] font-bold type-small hover:bg-white transition-colors duration-150"
            >
              Developer Hub
            </Link>
            <Link
              href="/"
              className="px-5 py-2.5 rounded-sm rule-strong bg-[#0D1E45] text-[var(--ink-white)] font-bold type-small hover:bg-[var(--ink-white)] hover:text-[var(--ink-on-light)] transition-colors duration-150"
            >
              Return to Index
            </Link>
          </div>
        </div>
      </section>
    </BlueprintShell>
  );
}
