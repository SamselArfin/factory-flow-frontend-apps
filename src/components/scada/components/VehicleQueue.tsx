import React from "react";
import { Ambulance, Car, Forklift, Truck } from "lucide-react";
import { VehicleItem, VehicleType } from "../types";

interface VehicleQueueProps {
  vehicles: VehicleItem[];
  orientation: "vertical" | "horizontal";
}

const VEHICLE_META: Record<
  VehicleType,
  { icon: React.ElementType; color: string; bg: string; label: string }
> = {
  EMERGENCY: {
    icon: Ambulance,
    color: "text-[#EF4444]",
    bg: "bg-[#EF4444]/20 border-[#EF4444]/60 shadow-[0_0_8px_rgba(239,68,68,0.4)]",
    label: "EMG",
  },
  TRUCK: {
    icon: Truck,
    color: "text-[#FACC15]",
    bg: "bg-[#FACC15]/15 border-[#FACC15]/50",
    label: "TRK",
  },
  FORKLIFT: {
    icon: Forklift,
    color: "text-[#38BDF8]",
    bg: "bg-[#38BDF8]/15 border-[#38BDF8]/50",
    label: "FLK",
  },
  EMPLOYEE_VEHICLE: {
    icon: Car,
    color: "text-[#94A3B8]",
    bg: "bg-[#1E293B] border-[#334155]",
    label: "EMP",
  },
};

export const VehicleQueue: React.FC<VehicleQueueProps> = ({
  vehicles,
  orientation,
}) => {
  if (vehicles.length === 0) {
    return (
      <span className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]/60">
        CLEAR
      </span>
    );
  }

  return (
    <div
      className={`flex ${
        orientation === "vertical" ? "flex-col" : "flex-row"
      } items-center gap-1.5`}
    >
      {vehicles.slice(0, 4).map((v) => {
        const meta = VEHICLE_META[v.type];
        const Icon = meta.icon;
        return (
          <div
            key={v.id}
            title={`${v.id} (${v.type}) - Waiting ${v.waitSeconds}s`}
            className={`flex items-center gap-1 rounded border px-1.5 py-1 text-[10px] font-mono ${meta.bg} ${meta.color}`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">{v.id}</span>
          </div>
        );
      })}
      {vehicles.length > 4 && (
        <span className="rounded bg-[#1E293B] px-1.5 py-0.5 text-[10px] font-mono text-[#94A3B8]">
          +{vehicles.length - 4}
        </span>
      )}
    </div>
  );
};
