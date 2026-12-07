import React from "react";
import { AlertTriangle } from "lucide-react";
import { Direction, SignalColor } from "../types";

interface SignalStateIndicatorProps {
  direction: Direction;
  desired: SignalColor;
  actual: SignalColor;
}

const badgeColor = (color: SignalColor) => {
  switch (color) {
    case "GREEN":
      return "bg-[#22C55E]/15 text-[#22C55E] border-[#22C55E]/40";
    case "YELLOW":
      return "bg-[#FACC15]/15 text-[#FACC15] border-[#FACC15]/40";
    case "ALL_RED":
      return "bg-[#DC2626]/20 text-[#EF4444] border-[#DC2626]/50";
    default:
      return "bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/40";
  }
};

export const SignalStateIndicator: React.FC<SignalStateIndicatorProps> = ({
  direction,
  desired,
  actual,
}) => {
  const mismatch = desired !== actual;

  return (
    <div
      className={`rounded-lg border px-2.5 py-2 text-xs ${
        mismatch
          ? "border-[#F97316] bg-[#F97316]/10 shadow-[0_0_12px_rgba(249,115,22,0.2)]"
          : "border-[#334155] bg-[#172033]/95"
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="font-bold tracking-wider text-[#F8FAFC]">{direction}</span>
        {mismatch && (
          <span className="inline-flex items-center gap-1 rounded bg-[#F97316]/20 px-1.5 py-0.5 text-[10px] font-bold text-[#F97316]">
            <AlertTriangle className="h-3 w-3" />
            MISMATCH
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-1.5 text-[11px]">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase text-[#94A3B8]">Desired</span>
          <span
            className={`mt-0.5 inline-flex justify-center rounded border px-1.5 py-0.5 font-mono font-semibold ${badgeColor(
              desired
            )}`}
          >
            {desired}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase text-[#94A3B8]">Actual</span>
          <span
            className={`mt-0.5 inline-flex justify-center rounded border px-1.5 py-0.5 font-mono font-semibold ${badgeColor(
              actual
            )}`}
          >
            {actual}
          </span>
        </div>
      </div>
    </div>
  );
};
