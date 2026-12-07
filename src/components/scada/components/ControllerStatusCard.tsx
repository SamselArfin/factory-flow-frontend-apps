import React from "react";
import { Cpu, Terminal } from "lucide-react";
import { ControllerHealth, OperatingMode } from "../types";
import { OperatingModeBadge } from "./OperatingModeBadge";

interface ControllerStatusCardProps {
  mode: OperatingMode;
  health: ControllerHealth;
  lastAckMessage: string;
  lastSync: string;
}

const HEALTH_STYLE: Record<ControllerHealth, string> = {
  ONLINE: "text-[#22C55E] bg-[#22C55E]/15 border-[#22C55E]/40",
  ACKNOWLEDGED: "text-[#22C55E] bg-[#22C55E]/15 border-[#22C55E]/40",
  PENDING_ACK: "text-[#FACC15] bg-[#FACC15]/15 border-[#FACC15]/40",
  NACK: "text-[#F97316] bg-[#F97316]/15 border-[#F97316]/40",
  OFFLINE: "text-[#EF4444] bg-[#EF4444]/15 border-[#EF4444]/40",
};

export const ControllerStatusCard: React.FC<ControllerStatusCardProps> = ({
  mode,
  health,
  lastAckMessage,
  lastSync,
}) => {
  return (
    <div className="rounded-xl border border-[#334155] bg-[#172033] p-4 space-y-4">
      <div className="flex items-center justify-between border-b border-[#334155] pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-[#38BDF8]" />
          <h3 className="text-sm font-semibold text-[#F8FAFC]">
            Operating Mode & PLC Health
          </h3>
        </div>
        <span
          className={`rounded border px-2 py-0.5 font-mono text-[11px] font-bold ${HEALTH_STYLE[health]}`}
        >
          {health}
        </span>
      </div>

      <OperatingModeBadge mode={mode} showDescription />

      <div className="rounded-lg border border-[#334155] bg-[#0B1120] p-3">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
          <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" />
          Latest Controller Response
        </div>
        <div className="mt-1.5 font-mono text-xs text-[#F8FAFC] break-all">
          {lastAckMessage}
        </div>
        <div className="mt-1 text-[10px] font-mono text-[#94A3B8]">
          Last Sync: {lastSync}
        </div>
      </div>
    </div>
  );
};
