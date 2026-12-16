"use client";

import React from "react";

interface ExhibitPlateProps {
  plateCode: string;
  title: string;
  telemetry: string;
  status?: string;
  children: React.ReactNode;
  footerSlot?: React.ReactNode;
}

export default function ExhibitPlate({
  plateCode,
  title,
  telemetry,
  status,
  children,
  footerSlot,
}: ExhibitPlateProps) {
  return (
    <article className="exhibit-well rounded-sm flex flex-col overflow-hidden">
      {/* Top Plate Telemetry Bar */}
      <div className="px-4 py-2.5 rule-b bg-[#0D1E45] flex items-center justify-between gap-3 font-mono-bp type-small">
        <span className="font-bold text-[var(--ink-white)]">
          PL. {plateCode}
        </span>
        {status && (
          <span className="text-[var(--ink-secondary)]">{status}</span>
        )}
      </div>

      {/* Dark-Well Media Stage */}
      <div className="relative bg-[#081226] w-full overflow-hidden">
        {children}
      </div>

      {/* Bottom Plate Specification Footer */}
      <div className="px-4 py-3.5 rule-t bg-[#0D1E45] flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="type-h3 text-[var(--ink-white)]">{title}</h3>
          <span className="font-mono-bp type-small text-[var(--ink-secondary)]">
            {telemetry}
          </span>
        </div>
        {footerSlot}
      </div>
    </article>
  );
}
