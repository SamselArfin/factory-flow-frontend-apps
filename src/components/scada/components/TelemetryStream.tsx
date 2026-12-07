import React from "react";
import { Activity, Ambulance, Car, Forklift, Truck } from "lucide-react";
import { TelemetryEvent, VehicleType } from "../types";

interface TelemetryStreamProps {
  events: TelemetryEvent[];
}

const VEHICLE_ICON: Record<VehicleType, { icon: React.ElementType; color: string }> = {
  EMERGENCY: { icon: Ambulance, color: "text-[#EF4444]" },
  TRUCK: { icon: Truck, color: "text-[#FACC15]" },
  FORKLIFT: { icon: Forklift, color: "text-[#38BDF8]" },
  EMPLOYEE_VEHICLE: { icon: Car, color: "text-[#94A3B8]" },
};

export const TelemetryStream: React.FC<TelemetryStreamProps> = ({ events }) => {
  return (
    <div className="rounded-xl border border-[#334155] bg-[#172033] p-4">
      <div className="mb-3 flex items-center justify-between border-b border-[#334155] pb-3">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-[#38BDF8]" />
          <h3 className="text-sm font-semibold text-[#F8FAFC]">
            Live Telemetry Stream
          </h3>
        </div>
        <span className="rounded bg-[#0B1120] px-2 py-0.5 font-mono text-[11px] text-[#94A3B8]">
          {events.length} events
        </span>
      </div>

      <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
        {events.map((ev) => {
          const meta = VEHICLE_ICON[ev.vehicleType];
          const Icon = meta.icon;
          return (
            <div
              key={ev.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2 text-xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon className={`h-4 w-4 shrink-0 ${meta.color}`} />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono">
                    <span className="font-bold text-[#F8FAFC]">{ev.vehicleId}</span>
                    <span className="text-[#94A3B8]">·</span>
                    <span className="text-[#38BDF8]">{ev.direction}</span>
                  </div>
                  <div className="text-[11px] text-[#94A3B8] truncate">
                    {ev.eventType} · SEQ #{ev.sequenceNumber}
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span
                  className={`inline-block rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    ev.status === "PROCESSED"
                      ? "bg-[#22C55E]/15 text-[#22C55E]"
                      : ev.status === "QUEUED"
                      ? "bg-[#FACC15]/15 text-[#FACC15]"
                      : "bg-[#EF4444]/15 text-[#EF4444]"
                  }`}
                >
                  {ev.status}
                </span>
                <div className="mt-0.5 font-mono text-[10px] text-[#94A3B8]">
                  {ev.timestamp}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
