import React from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ShieldCheck,
  Timer,
} from "lucide-react";
import { JunctionConfig } from "../types";
import { QueueCounter } from "./QueueCounter";
import { SignalStateIndicator } from "./SignalStateIndicator";
import { TrafficSignal } from "./TrafficSignal";
import { VehicleQueue } from "./VehicleQueue";

interface IntersectionMapProps {
  junction: JunctionConfig;
}

export const IntersectionMap: React.FC<IntersectionMapProps> = ({
  junction,
}) => {
  const { signals, activePhase, transitionCountdownSec } = junction;

  const hasMismatch = (["NORTH", "SOUTH", "EAST", "WEST"] as const).some(
    (d) => signals[d].desired !== signals[d].actual
  );

  const transitionStep =
    activePhase === "TRANSITION_YELLOW"
      ? 1
      : activePhase === "TRANSITION_ALL_RED"
      ? 2
      : 0;

  return (
    <div className="rounded-xl border border-[#334155] bg-[#172033] p-4 shadow-lg">
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#334155] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-[#F8FAFC]">
              2D Interlock & Signal Matrix — {junction.id}
            </h2>
            {hasMismatch ? (
              <span className="rounded border border-[#F97316]/50 bg-[#F97316]/15 px-2 py-0.5 text-[11px] font-bold text-[#F97316]">
                STATE MISMATCH DETECTED
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded border border-[#22C55E]/40 bg-[#22C55E]/15 px-2 py-0.5 text-[11px] font-semibold text-[#22C55E]">
                <ShieldCheck className="h-3.5 w-3.5" />
                INTERLOCK SYNCED
              </span>
            )}
          </div>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            {junction.name} · {junction.zone}
          </p>
        </div>

        {/* Transition Sequence & Countdown */}
        <div className="flex items-center gap-3 rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2">
          <div className="flex items-center gap-1.5 text-xs">
            <span
              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                transitionStep === 0
                  ? "bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/40"
                  : "text-[#94A3B8]"
              }`}
            >
              GREEN
            </span>
            <span className="text-[#94A3B8]">→</span>
            <span
              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                transitionStep === 1
                  ? "bg-[#FACC15]/20 text-[#FACC15] border border-[#FACC15]/40"
                  : "text-[#94A3B8]"
              }`}
            >
              YELLOW ({junction.yellowDurationSec}s)
            </span>
            <span className="text-[#94A3B8]">→</span>
            <span
              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                transitionStep === 2
                  ? "bg-[#DC2626]/25 text-[#EF4444] border border-[#DC2626]/50"
                  : "text-[#94A3B8]"
              }`}
            >
              ALL_RED ({junction.allRedDurationSec}s)
            </span>
          </div>
          <div className="h-4 w-px bg-[#334155]" />
          <div className="flex items-center gap-1 font-mono text-xs font-bold text-[#38BDF8]">
            <Timer className="h-3.5 w-3.5" />
            <span>{transitionCountdownSec}s</span>
          </div>
        </div>
      </div>

      {/* Main 2D Intersection Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-center">
        {/* 2D Top-Down Intersection Canvas */}
        <div className="xl:col-span-8 relative mx-auto w-full max-w-[640px] aspect-square rounded-xl border border-[#334155] bg-[#0B1120] overflow-hidden p-3">
          {/* Quadrant Grid */}
          <div className="grid h-full w-full grid-cols-3 grid-rows-3">
            {/* Top-Left Corner (Industrial Zone) */}
            <div className="border-r-2 border-b-2 border-[#334155] bg-[#111827]/70 p-2 flex flex-col justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]">
                BAY 4A
              </span>
              <QueueCounter
                direction="NORTH"
                count={signals.NORTH.queue.length}
                hasEmergency={signals.NORTH.queue.some(
                  (v) => v.type === "EMERGENCY"
                )}
              />
            </div>

            {/* NORTH ROAD */}
            <div className="relative flex flex-col items-center justify-between bg-[#1E293B] border-x border-[#334155] py-2 px-1">
              <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-[#94A3B8]">
                <span>NORTH</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#38BDF8]" />
              </div>
              {/* Lane divider */}
              <div className="absolute inset-y-8 left-1/2 w-0.5 -translate-x-1/2 border-l-2 border-dashed border-[#FACC15]/40" />
              <div className="relative z-10 my-auto">
                <VehicleQueue
                  vehicles={signals.NORTH.queue}
                  orientation="vertical"
                />
              </div>
              <div className="relative z-10">
                <TrafficSignal
                  signal={signals.NORTH.actual}
                  orientation="horizontal"
                />
              </div>
            </div>

            {/* Top-Right Corner */}
            <div className="border-l-2 border-b-2 border-[#334155] bg-[#111827]/70 p-2 flex flex-col items-end justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]">
                BAY 4B
              </span>
              <QueueCounter
                direction="EAST"
                count={signals.EAST.queue.length}
                hasEmergency={signals.EAST.queue.some(
                  (v) => v.type === "EMERGENCY"
                )}
              />
            </div>

            {/* WEST ROAD */}
            <div className="relative flex items-center justify-between bg-[#1E293B] border-y border-[#334155] px-2 py-1">
              <div className="flex flex-col items-center gap-1 text-[11px] font-bold tracking-widest text-[#94A3B8]">
                <span>WEST</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8]" />
              </div>
              {/* Lane divider */}
              <div className="absolute inset-x-8 top-1/2 h-0.5 -translate-y-1/2 border-t-2 border-dashed border-[#FACC15]/40" />
              <div className="relative z-10 mx-auto">
                <VehicleQueue
                  vehicles={signals.WEST.queue}
                  orientation="horizontal"
                />
              </div>
              <div className="relative z-10">
                <TrafficSignal
                  signal={signals.WEST.actual}
                  orientation="vertical"
                />
              </div>
            </div>

            {/* CENTRAL INTERLOCK BOX */}
            <div className="relative flex flex-col items-center justify-center bg-[#172033] border-2 border-[#38BDF8]/40 p-2">
              <div className="absolute inset-2 rounded border border-dashed border-[#38BDF8]/30" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#94A3B8]">
                INTERLOCK
              </span>
              <span className="mt-1 font-mono text-xs font-bold text-[#38BDF8]">
                {activePhase.replace("_", " ")}
              </span>
              <span className="mt-1 text-[10px] font-mono text-[#22C55E]">
                {junction.operatingMode}
              </span>
            </div>

            {/* EAST ROAD */}
            <div className="relative flex items-center justify-between bg-[#1E293B] border-y border-[#334155] px-2 py-1">
              <div className="relative z-10">
                <TrafficSignal
                  signal={signals.EAST.actual}
                  orientation="vertical"
                />
              </div>
              {/* Lane divider */}
              <div className="absolute inset-x-8 top-1/2 h-0.5 -translate-y-1/2 border-t-2 border-dashed border-[#FACC15]/40" />
              <div className="relative z-10 mx-auto">
                <VehicleQueue
                  vehicles={signals.EAST.queue}
                  orientation="horizontal"
                />
              </div>
              <div className="flex flex-col items-center gap-1 text-[11px] font-bold tracking-widest text-[#94A3B8]">
                <span>EAST</span>
                <ArrowLeft className="h-3.5 w-3.5 text-[#38BDF8]" />
              </div>
            </div>

            {/* Bottom-Left Corner */}
            <div className="border-r-2 border-t-2 border-[#334155] bg-[#111827]/70 p-2 flex flex-col justify-between">
              <QueueCounter
                direction="WEST"
                count={signals.WEST.queue.length}
                hasEmergency={signals.WEST.queue.some(
                  (v) => v.type === "EMERGENCY"
                )}
              />
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]">
                DOCK 1
              </span>
            </div>

            {/* SOUTH ROAD */}
            <div className="relative flex flex-col items-center justify-between bg-[#1E293B] border-x border-[#334155] py-2 px-1">
              <div className="relative z-10">
                <TrafficSignal
                  signal={signals.SOUTH.actual}
                  orientation="horizontal"
                />
              </div>
              {/* Lane divider */}
              <div className="absolute inset-y-8 left-1/2 w-0.5 -translate-x-1/2 border-l-2 border-dashed border-[#FACC15]/40" />
              <div className="relative z-10 my-auto">
                <VehicleQueue
                  vehicles={signals.SOUTH.queue}
                  orientation="vertical"
                />
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-[#94A3B8]">
                <ArrowUp className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>SOUTH</span>
              </div>
            </div>

            {/* Bottom-Right Corner */}
            <div className="border-l-2 border-t-2 border-[#334155] bg-[#111827]/70 p-2 flex flex-col items-end justify-between">
              <QueueCounter
                direction="SOUTH"
                count={signals.SOUTH.queue.length}
                hasEmergency={signals.SOUTH.queue.some(
                  (v) => v.type === "EMERGENCY"
                )}
              />
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]">
                DOCK 2
              </span>
            </div>
          </div>
        </div>

        {/* Desired vs Actual Signal Matrix */}
        <div className="xl:col-span-4 space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            Desired vs Actual Signal State
          </div>
          {(["NORTH", "SOUTH", "EAST", "WEST"] as const).map((dir) => (
            <SignalStateIndicator
              key={dir}
              direction={dir}
              desired={signals[dir].desired}
              actual={signals[dir].actual}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
