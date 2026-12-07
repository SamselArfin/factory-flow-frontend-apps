import React from "react";
import { SignalColor } from "../types";

interface TrafficSignalProps {
  signal: SignalColor;
  orientation?: "vertical" | "horizontal";
}

export const TrafficSignal: React.FC<TrafficSignalProps> = ({
  signal,
  orientation = "vertical",
}) => {
  const isRed = signal === "RED" || signal === "ALL_RED";
  const isYellow = signal === "YELLOW";
  const isGreen = signal === "GREEN";

  return (
    <div
      className={`inline-flex ${
        orientation === "vertical" ? "flex-col" : "flex-row"
      } items-center gap-1.5 rounded-lg border border-[#334155] bg-[#0B1120] p-1.5 shadow-inner`}
    >
      <span
        className={`h-3 w-3 rounded-full transition-all ${
          isRed
            ? "bg-[#EF4444] shadow-[0_0_10px_#EF4444]"
            : "bg-[#EF4444]/20"
        }`}
        title="RED"
      />
      <span
        className={`h-3 w-3 rounded-full transition-all ${
          isYellow
            ? "bg-[#FACC15] shadow-[0_0_10px_#FACC15]"
            : "bg-[#FACC15]/20"
        }`}
        title="YELLOW"
      />
      <span
        className={`h-3 w-3 rounded-full transition-all ${
          isGreen
            ? "bg-[#22C55E] shadow-[0_0_10px_#22C55E]"
            : "bg-[#22C55E]/20"
        }`}
        title="GREEN"
      />
    </div>
  );
};
