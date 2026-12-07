import React from "react";
import { Direction } from "../types";

interface QueueCounterProps {
  direction: Direction;
  count: number;
  hasEmergency?: boolean;
}

export const QueueCounter: React.FC<QueueCounterProps> = ({
  direction,
  count,
  hasEmergency,
}) => {
  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-mono ${
        hasEmergency
          ? "border-[#EF4444] bg-[#EF4444]/15 text-[#EF4444]"
          : "border-[#334155] bg-[#111827] text-[#F8FAFC]"
      }`}
    >
      <span className="text-[10px] font-sans uppercase text-[#94A3B8]">
        {direction.slice(0, 1)} Queue
      </span>
      <span className="font-bold">{count}</span>
    </div>
  );
};
