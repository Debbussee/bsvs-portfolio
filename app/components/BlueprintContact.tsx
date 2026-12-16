import React from "react";
import Link from "next/link";
import { STUDIO_REVISION } from "./BlueprintShell";

export default function BlueprintContact() {
  return (
    <section
      id="contact"
      className="fold-crease px-5 sm:px-8 lg:px-12 py-16 sm:py-24 bg-[#10244E]/60"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Formal Dallas, TX Blueprint Title Block */}
        <div className="lg:col-span-5">
          <h2 className="type-h2">Direct Channel</h2>
          <p className="type-body mt-4">
            Be Still Visual Studio LLC collaborates from Dallas, Texas with
            creative directors, enterprise teams, and production partners on
            deterministic visual systems and original virtual worlds.
          </p>

          <div className="mt-8 rule-double rounded-sm bg-[#0D1E45] overflow-hidden">
            <div className="p-4 rule-b flex items-center justify-between gap-4">
              <div>
                <div className="font-mono-bp type-small text-[var(--ink-secondary)]">
                  STUDIO
                </div>
                <div className="font-bold text-base text-[var(--ink-white)] mt-0.5">
                  Be Still Visual Studio LLC
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono-bp type-small text-[var(--ink-secondary)]">
                  LOCATION
                </div>
                <div className="font-mono-bp type-small font-bold text-[var(--ink-white)] mt-0.5">
                  Dallas, TX
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 rule-b font-mono-bp type-small">
              <div className="p-3 border-r border-[var(--rule-thin)]">
                <div className="text-[var(--ink-secondary)]">DWG NO.</div>
                <div className="mt-1 font-bold text-[var(--ink-white)]">
                  BSVS-001
                </div>
              </div>
              <div className="p-3 border-r border-[var(--rule-thin)]">
                <div className="text-[var(--ink-secondary)]">SCALE</div>
                <div className="mt-1 font-bold text-[var(--ink-white)]">
                  1:10 ORTHO
                </div>
              </div>
              <div className="p-3">
                <div className="text-[var(--ink-secondary)]">REV.</div>
                <div className="mt-1 font-bold text-[var(--ink-white)]">
                  {STUDIO_REVISION}
                </div>
              </div>
            </div>

            <div className="p-4 rule-b flex items-end justify-between gap-4">
              <div>
                <div className="font-mono-bp type-small text-[var(--ink-secondary)]">
                  SIGNED
                </div>
                <div className="type-signature mt-1">
                  Be Still Visual Studio
                </div>
              </div>
              <div className="text-right font-mono-bp type-small">
                <div className="text-[var(--ink-secondary)]">STATUS</div>
                <div className="mt-1 font-bold text-[var(--pass-mint)]">
                  ACTIVE
                </div>
              </div>
            </div>

            <div className="px-4 py-3.5 flex flex-wrap gap-5 type-small">
              <Link
                href="/thezeromandate"
                className="text-[var(--ink-white)] underline underline-offset-4 hover:text-white transition-colors duration-150"
              >
                Developer Hub
              </Link>
              <Link
                href="/transparency"
                className="text-[var(--ink-white)] underline underline-offset-4 hover:text-white transition-colors duration-150"
              >
                Founder &amp; Core Team
              </Link>
              <Link
                href="/manifesto"
                className="text-[var(--ink-white)] underline underline-offset-4 hover:text-white transition-colors duration-150"
              >
                Design Manifesto
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Live bestillvisualstudio.com DIRECT CHANNEL Contact Block */}
        <div className="lg:col-span-7 rule-double rounded-sm bg-[#0D1E45] overflow-hidden">
          <div className="px-6 py-4 rule-b bg-[#0A1630] flex flex-wrap items-center justify-between gap-3 font-mono-bp type-small">
            <span className="font-bold text-[var(--ink-white)] tracking-wider">
              CONTACT BSVS
            </span>
            <span className="font-bold text-[var(--pass-mint)]">
              DIRECT CHANNEL // ACTIVE
            </span>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2 font-mono-bp type-small text-[var(--ink-secondary)]">
              <p className="text-[var(--ink-white)] font-bold">
                Enterprise inquiries, cloud partnerships, or technical audits.
              </p>
              <p>
                Direct studio channels monitored by leadership in Dallas, Texas.
                Deterministic responses only.
              </p>
            </div>

            {/* Direct Channel Plates — full-width rows prevent awkward mid-email wraps on any viewport */}
            <div className="grid grid-cols-1 gap-4">
              <a
                href="mailto:mkd@bestillvisualstudio.com"
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-4 sm:p-5 rounded-sm rule-strong bg-[#0A1630] hover:bg-[#132A5A] hover:border-[var(--ink-white)] transition-colors duration-150"
              >
                <div className="font-mono-bp type-small text-[var(--ink-secondary)]">
                  <span className="font-bold text-[var(--ink-white)] mr-2">
                    01
                  </span>
                  PRIMARY CHANNEL
                </div>
                <div className="font-mono-bp text-[13px] sm:text-base font-bold text-[var(--ink-white)] whitespace-nowrap">
                  mkd@bestillvisualstudio.com
                </div>
              </a>

              <a
                href="mailto:marvin@thezeromandate.com"
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-4 sm:p-5 rounded-sm rule-strong bg-[#0A1630] hover:bg-[#132A5A] hover:border-[var(--ink-white)] transition-colors duration-150"
              >
                <div className="font-mono-bp type-small text-[var(--ink-secondary)]">
                  <span className="font-bold text-[var(--ink-white)] mr-2">
                    02
                  </span>
                  ZERO MANDATE ENGINE DIRECT
                </div>
                <div className="font-mono-bp text-[13px] sm:text-base font-bold text-[var(--ink-white)] whitespace-nowrap">
                  marvin@thezeromandate.com
                </div>
              </a>
            </div>

            {/* SLA Footer Bar */}
            <div className="pt-5 rule-t flex flex-wrap items-center justify-between gap-3 font-mono-bp type-small">
              <span className="text-[var(--ink-secondary)]">
                RESPONSE SLA · DETERMINISTIC REPLY
              </span>
              <span className="font-bold text-[var(--ink-white)]">
                48–72 HOURS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
