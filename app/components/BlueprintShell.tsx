"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface BlueprintShellProps {
  drawingNumber: string;
  sheetTitle: string;
  activePath: string;
  showDefaultTitleBlock?: boolean;
  children: React.ReactNode;
}

export const STUDIO_REVISION = "REV. 06";

const NAV_LINKS = [
  { href: "/", label: "Index" },
  { href: "/#audits", label: "Visual audits" },
  { href: "/thezeromandate", label: "Developer hub" },
  { href: "/telemetry_benchmarks", label: "Telemetry" },
  { href: "/transparency", label: "Team" },
  { href: "/manifesto", label: "Manifesto" },
  { href: "/#contact", label: "Contact" },
];

export default function BlueprintShell({
  drawingNumber,
  sheetTitle,
  activePath,
  showDefaultTitleBlock = true,
  children,
}: BlueprintShellProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div id="top" className="w-full px-2 sm:px-5 lg:px-8 py-3 sm:py-6">
      <div
        id="blueprint-sheet"
        className="cyanotype-sheet max-w-[1400px] mx-auto rounded-sm p-2.5 sm:p-4 lg:p-5"
      >
        <div className="sheet-inner-frame rounded-sm overflow-x-clip">
          {/* Sticky Top Blueprint Header Strip — Single-Theme, Zero Theme Toggle */}
          <header
            id="site-header"
            className={`sticky top-0 z-40 ${scrolled ? "is-scrolled" : ""}`}
          >
            <div className="px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
              {/* Left: Orthographic BSVS Mark + Drawing Number */}
              <Link
                href="/"
                className="inline-flex items-center gap-3 text-[var(--ink-white)] hover:text-white transition-colors duration-150 shrink-0"
                aria-label="Be Still Visual Studio LLC home"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    stroke="#F0F6FC"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="5"
                    stroke="#F0F6FC"
                    strokeWidth="1.25"
                  />
                  <line
                    x1="0"
                    y1="12"
                    x2="24"
                    y2="12"
                    stroke="#F0F6FC"
                    strokeWidth="1"
                    strokeDasharray="4 2 1 2"
                  />
                  <line
                    x1="12"
                    y1="0"
                    x2="12"
                    y2="24"
                    stroke="#F0F6FC"
                    strokeWidth="1"
                    strokeDasharray="4 2 1 2"
                  />
                </svg>
                <span className="font-bold tracking-tight text-base text-[var(--ink-white)]">
                  BSVS
                </span>
                <span
                  className="hidden sm:inline font-mono-bp type-small text-[var(--ink-secondary)] pl-3 border-l border-[var(--rule-thin)]"
                >
                  DWG NO. {drawingNumber}
                </span>
              </Link>

              {/* Right: Single-Line Desktop Navigation */}
              <nav
                className="hidden lg:flex items-center gap-6 type-small"
                aria-label="Primary navigation"
              >
                {NAV_LINKS.map((item) => {
                  const isActive = activePath === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`py-1 whitespace-nowrap transition-colors duration-150 ${
                        isActive
                          ? "text-[var(--ink-white)] font-bold border-b-2 border-[var(--ink-white)]"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-white)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              {/* Mobile Menu Toggle */}
              <button
                id="mobile-menu-btn"
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden p-2.5 -mr-1.5 text-[var(--ink-white)] rounded-sm rule-strong hover:bg-[var(--ink-white)]/10 transition-colors duration-150 cursor-pointer"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="5" x2="19" y2="19" />
                    <line x1="19" y1="5" x2="5" y2="19" />
                  </svg>
                ) : (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    aria-hidden="true"
                  >
                    <line x1="3" y1="7" x2="21" y2="7" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="17" x2="21" y2="17" />
                  </svg>
                )}
              </button>
            </div>

            {/* Mobile Drawing Number Strip & Collapsible Drawer */}
            {mobileOpen && (
              <div
                id="mobile-menu"
                className="lg:hidden bg-[#0E2046] rule-t px-4 py-4"
              >
                <div className="font-mono-bp type-small text-[var(--ink-secondary)] pb-3 mb-3 rule-b">
                  DWG NO. {drawingNumber} — {sheetTitle}
                </div>
                <nav
                  className="flex flex-col gap-2 type-small"
                  aria-label="Mobile navigation"
                >
                  {NAV_LINKS.map((item) => {
                    const isActive = activePath === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`py-2 px-2 rounded-sm transition-colors duration-150 ${
                          isActive
                            ? "bg-[var(--ink-white)]/15 text-[var(--ink-white)] font-bold"
                            : "text-[var(--ink-primary)] hover:bg-[var(--ink-white)]/10"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            )}
          </header>

          {/* Main Sheet Content */}
          <main>{children}</main>

          {/* Shared Sub-Page Architectural Title Block Footer */}
          {showDefaultTitleBlock && (
            <section
              aria-label="Drawing title block"
              className="fold-crease px-5 sm:px-8 lg:px-12 py-12 bg-[#10244E]/65"
            >
              <div className="rule-double rounded-sm bg-[#0D1E45]/90 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 p-5 sm:p-6 rule-b lg:border-b-0 lg:border-r lg:border-[var(--rule-thin)] flex flex-col justify-between gap-4">
                    <div>
                      <div className="font-mono-bp type-small text-[var(--ink-secondary)]">
                        STUDIO &amp; SHEET RECORD
                      </div>
                      <div className="font-bold text-lg text-[var(--ink-white)] mt-1">
                        Be Still Visual Studio LLC
                      </div>
                      <p className="type-small text-[var(--ink-secondary)] mt-1">
                        {sheetTitle}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-bp type-small">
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

                  <div className="lg:col-span-4 grid grid-cols-3 rule-b lg:border-b-0 lg:border-r lg:border-[var(--rule-thin)] font-mono-bp type-small">
                    <div className="p-4 border-r border-[var(--rule-thin)]">
                      <div className="text-[var(--ink-secondary)]">DWG NO.</div>
                      <div className="mt-1 font-bold text-[var(--ink-white)]">
                        {drawingNumber}
                      </div>
                    </div>
                    <div className="p-4 border-r border-[var(--rule-thin)]">
                      <div className="text-[var(--ink-secondary)]">LOC.</div>
                      <div className="mt-1 font-bold text-[var(--ink-white)]">
                        Dallas, TX
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="text-[var(--ink-secondary)]">REV.</div>
                      <div className="mt-1 font-bold text-[var(--ink-white)]">
                        {STUDIO_REVISION}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-3 p-5 flex flex-col justify-between gap-3">
                    <div>
                      <div className="font-mono-bp type-small text-[var(--ink-secondary)]">
                        SIGNED
                      </div>
                      <div className="type-signature mt-1">
                        Be Still Visual Studio
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4 type-small">
                      <Link
                        href="/"
                        className="text-[var(--ink-primary)] underline underline-offset-4 hover:text-white"
                      >
                        Index
                      </Link>
                      <Link
                        href="/thezeromandate"
                        className="text-[var(--ink-primary)] underline underline-offset-4 hover:text-white"
                      >
                        Developer Hub
                      </Link>
                      <Link
                        href="/manifesto"
                        className="text-[var(--ink-primary)] underline underline-offset-4 hover:text-white"
                      >
                        Design Manifesto
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Compact Blueprint Sheet Bottom Margin Footer */}
          <footer className="rule-t bg-[#0C1C3E] px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 type-small text-[var(--ink-secondary)]">
            <p>
              Be Still Visual Studio LLC · Dallas, Texas · All dimensions verified.
            </p>
            <nav
              className="flex flex-wrap items-center gap-5"
              aria-label="Footer navigation"
            >
              <a
                href="#top"
                className="text-[var(--ink-primary)] hover:text-white transition-colors duration-150"
              >
                Top
              </a>
              <Link
                href="/"
                className="text-[var(--ink-primary)] hover:text-white transition-colors duration-150"
              >
                Index
              </Link>
              <Link
                href="/thezeromandate"
                className="text-[var(--ink-primary)] hover:text-white transition-colors duration-150"
              >
                Developer hub
              </Link>
              <Link
                href="/transparency"
                className="text-[var(--ink-primary)] hover:text-white transition-colors duration-150"
              >
                Team
              </Link>
              <Link
                href="/manifesto"
                className="text-[var(--ink-primary)] hover:text-white transition-colors duration-150"
              >
                Manifesto
              </Link>
              <Link
                href="/telemetry_benchmarks"
                className="text-[var(--ink-primary)] hover:text-white transition-colors duration-150"
              >
                Telemetry
              </Link>
            </nav>
          </footer>
        </div>
      </div>
    </div>
  );
}
