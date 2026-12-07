import React, { useState } from "react";
import {
  AlertOctagon,
  Ambulance,
  Cpu,
  Play,
  RotateCcw,
  ShieldAlert,
  Sliders,
  Truck,
} from "lucide-react";
import {
  ControllerHealth,
  Direction,
  JunctionConfig,
  VehicleType,
} from "../types";

interface OperatorControlPanelProps {
  junction: JunctionConfig;
  onManualGreenRequest: (dir: Direction) => void;
  onReturnToAutomatic: () => void;
  onTriggerEmergency: (dir: Direction) => void;
  onControllerSim: (health: ControllerHealth) => void;
  onVehicleSim: (
    type: VehicleType,
    dir: Direction,
    action: "VEHICLE_ARRIVED" | "VEHICLE_CLEARED"
  ) => void;
}

export const OperatorControlPanel: React.FC<OperatorControlPanelProps> = ({
  junction,
  onManualGreenRequest,
  onReturnToAutomatic,
  onTriggerEmergency,
  onControllerSim,
  onVehicleSim,
}) => {
  const [manualDir, setManualDir] = useState<Direction>("EAST");
  const [emgDir, setEmgDir] = useState<Direction>("NORTH");
  const [vehType, setVehType] = useState<VehicleType>("TRUCK");
  const [vehDir, setVehDir] = useState<Direction>("NORTH");
  const [confirmAction, setConfirmAction] = useState<null | {
    title: string;
    message: string;
    onConfirm: () => void;
  }>(null);

  const isTransitioning =
    junction.activePhase === "TRANSITION_YELLOW" ||
    junction.activePhase === "TRANSITION_ALL_RED";

  return (
    <div className="space-y-4">
      {/* Safety Notice */}
      <div className="flex items-center gap-2.5 rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-2.5 text-xs text-[#F8FAFC]">
        <ShieldAlert className="h-4 w-4 text-[#38BDF8] shrink-0" />
        <span>
          Commands submit intents to the interlock engine. Raw signal editing is
          disabled to prevent conflicting green phases.
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Manual Control */}
        <div className="rounded-xl border border-[#334155] bg-[#172033] p-4 space-y-3">
          <div className="flex items-center gap-2 border-b border-[#334155] pb-2.5">
            <Sliders className="h-4 w-4 text-[#38BDF8]" />
            <h3 className="text-sm font-semibold text-[#F8FAFC]">
              Manual Override Control
            </h3>
          </div>
          <div>
            <label className="block text-[11px] uppercase text-[#94A3B8] mb-1">
              Target Direction
            </label>
            <select
              value={manualDir}
              onChange={(e) => setManualDir(e.target.value as Direction)}
              className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2 text-xs text-[#F8FAFC]"
            >
              {(["NORTH", "SOUTH", "EAST", "WEST"] as Direction[]).map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              disabled={isTransitioning}
              onClick={() =>
                setConfirmAction({
                  title: "Confirm Manual Green Request",
                  message: `Request MANUAL_GREEN_REQUEST for ${manualDir} on ${junction.id}? Active phase will transition through YELLOW (5s) -> ALL_RED (2s).`,
                  onConfirm: () => onManualGreenRequest(manualDir),
                })
              }
              className="flex-1 rounded-lg bg-[#38BDF8] px-3 py-2 text-xs font-semibold text-[#0B1120] hover:bg-[#38BDF8]/90 disabled:opacity-40 cursor-pointer"
            >
              MANUAL_GREEN_REQUEST
            </button>
            <button
              onClick={onReturnToAutomatic}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#334155] bg-[#1E293B] px-3 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#22C55E]/50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              RETURN_TO_AUTOMATIC
            </button>
          </div>
        </div>

        {/* Emergency Simulation */}
        <div className="rounded-xl border border-[#EF4444]/40 bg-[#172033] p-4 space-y-3">
          <div className="flex items-center gap-2 border-b border-[#334155] pb-2.5">
            <Ambulance className="h-4 w-4 text-[#EF4444]" />
            <h3 className="text-sm font-semibold text-[#F8FAFC]">
              Emergency Preemption
            </h3>
          </div>
          <div>
            <label className="block text-[11px] uppercase text-[#94A3B8] mb-1">
              Emergency Approach Direction
            </label>
            <select
              value={emgDir}
              onChange={(e) => setEmgDir(e.target.value as Direction)}
              className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2 text-xs text-[#F8FAFC]"
            >
              {(["NORTH", "SOUTH", "EAST", "WEST"] as Direction[]).map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={() =>
              setConfirmAction({
                title: "Trigger Emergency Preemption",
                message: `Dispatch Emergency Vehicle on ${emgDir}? All conflicting lanes will be locked RED after safe clearance.`,
                onConfirm: () => onTriggerEmergency(emgDir),
              })
            }
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#EF4444] px-3 py-2 text-xs font-bold text-white hover:bg-[#DC2626] cursor-pointer"
          >
            <AlertOctagon className="h-4 w-4" />
            Trigger Emergency Vehicle
          </button>
        </div>

        {/* Controller Simulation */}
        <div className="rounded-xl border border-[#334155] bg-[#172033] p-4 space-y-3">
          <div className="flex items-center gap-2 border-b border-[#334155] pb-2.5">
            <Cpu className="h-4 w-4 text-[#38BDF8]" />
            <h3 className="text-sm font-semibold text-[#F8FAFC]">
              PLC Controller Simulation
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onControllerSim("ACKNOWLEDGED")}
              className="rounded-lg border border-[#22C55E]/40 bg-[#22C55E]/15 px-3 py-2 text-xs font-semibold text-[#22C55E] hover:bg-[#22C55E]/25 cursor-pointer"
            >
              ACK
            </button>
            <button
              onClick={() => onControllerSim("NACK")}
              className="rounded-lg border border-[#F97316]/40 bg-[#F97316]/15 px-3 py-2 text-xs font-semibold text-[#F97316] hover:bg-[#F97316]/25 cursor-pointer"
            >
              NACK
            </button>
            <button
              onClick={() => onControllerSim("OFFLINE")}
              className="rounded-lg border border-[#EF4444]/40 bg-[#EF4444]/15 px-3 py-2 text-xs font-semibold text-[#EF4444] hover:bg-[#EF4444]/25 cursor-pointer"
            >
              OFFLINE
            </button>
            <button
              onClick={() => onControllerSim("PENDING_ACK")}
              className="rounded-lg border border-[#FACC15]/40 bg-[#FACC15]/15 px-3 py-2 text-xs font-semibold text-[#FACC15] hover:bg-[#FACC15]/25 cursor-pointer"
            >
              Delayed ACK
            </button>
          </div>
        </div>

        {/* Vehicle Simulation */}
        <div className="rounded-xl border border-[#334155] bg-[#172033] p-4 space-y-3">
          <div className="flex items-center gap-2 border-b border-[#334155] pb-2.5">
            <Truck className="h-4 w-4 text-[#FACC15]" />
            <h3 className="text-sm font-semibold text-[#F8FAFC]">
              Vehicle Loop Simulation
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] uppercase text-[#94A3B8] mb-1">
                Vehicle Type
              </label>
              <select
                value={vehType}
                onChange={(e) => setVehType(e.target.value as VehicleType)}
                className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-2.5 py-2 text-xs text-[#F8FAFC]"
              >
                <option value="TRUCK">TRUCK</option>
                <option value="FORKLIFT">FORKLIFT</option>
                <option value="EMPLOYEE_VEHICLE">EMPLOYEE_VEHICLE</option>
                <option value="EMERGENCY">EMERGENCY</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase text-[#94A3B8] mb-1">
                Direction
              </label>
              <select
                value={vehDir}
                onChange={(e) => setVehDir(e.target.value as Direction)}
                className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-2.5 py-2 text-xs text-[#F8FAFC]"
              >
                {(["NORTH", "SOUTH", "EAST", "WEST"] as Direction[]).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onVehicleSim(vehType, vehDir, "VEHICLE_ARRIVED")}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1E293B] border border-[#334155] px-3 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#38BDF8] cursor-pointer"
            >
              <Play className="h-3 w-3 text-[#38BDF8]" />
              VEHICLE_ARRIVED
            </button>
            <button
              onClick={() => onVehicleSim(vehType, vehDir, "VEHICLE_CLEARED")}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1E293B] border border-[#334155] px-3 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#22C55E] cursor-pointer"
            >
              VEHICLE_CLEARED
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-[#334155] bg-[#172033] p-5 shadow-2xl">
            <h4 className="text-base font-bold text-[#F8FAFC]">
              {confirmAction.title}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
              {confirmAction.message}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setConfirmAction(null)}
                className="rounded-lg border border-[#334155] bg-[#1E293B] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  confirmAction.onConfirm();
                  setConfirmAction(null);
                }}
                className="rounded-lg bg-[#38BDF8] px-3.5 py-2 text-xs font-bold text-[#0B1120] cursor-pointer"
              >
                Confirm Command
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
