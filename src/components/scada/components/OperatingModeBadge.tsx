import React from "react";
import { OperatingMode } from "../types";

interface OperatingModeBadgeProps {
  mode: OperatingMode;
  showDescription?: boolean;
}

const MODE_CONFIG: Record<
  OperatingMode,
  { color: string; bg: string; desc: string }
> = {
  AUTOMATIC: {
    color: "text-[#22C55E]",
    bg: "bg-[#22C55E]/15 border-[#22C55E]/40",
    desc: "PLC autonomous phase cycling based on loop sensor queues.",
  },
  MANUAL: {
    color: "text-[#38BDF8]",
    bg: "bg-[#38BDF8]/15 border-[#38BDF8]/40",
    desc: "Operator-requested phase override with safety interlock active.",
  },
  EMERGENCY: {
    color: "text-[#EF4444]",
    bg: "bg-[#EF4444]/15 border-[#EF4444]/50",
    desc: "Emergency vehicle preemption active. Conflicting lanes locked RED.",
  },
  DEGRADED: {
    color: "text-[#F97316]",
    bg: "bg-[#F97316]/15 border-[#F97316]/50",
    desc: "Controller ACK delayed or sensor mismatch. Safe timing enforced.",
  },
  FAIL_SAFE: {
    color: "text-[#DC2626]",
    bg: "bg-[#DC2626]/20 border-[#DC2626]/60",
    desc: "All-Red lockdown. Manual inspection required before resuming.",
  },
};

export const OperatingModeBadge: React.FC<OperatingModeBadgeProps> = ({
  mode,
  showDescription = false,
}) => {
  const cfg = MODE_CONFIG[mode];
  return (
    <div>
      <span
        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-bold ${cfg.bg} ${cfg.color}`}
      >
        <span className="h-2 w-2 rounded-full bg-current" />
        {mode}
      </span>
      {showDescription && (
        <p className="mt-1.5 text-xs text-[#94A3B8]">{cfg.desc}</p>
      )}
    </div>
  );
};
