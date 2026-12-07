import React, { useState } from "react";
import { Cpu, Plus } from "lucide-react";
import { JunctionConfig } from "../types";

interface JunctionManagementFormProps {
  junctions: JunctionConfig[];
  selectedId: string;
  onSelectJunction: (id: string) => void;
  onCreateJunction: (j: JunctionConfig) => void;
}

export const JunctionManagementForm: React.FC<JunctionManagementFormProps> = ({
  junctions,
  selectedId,
  onSelectJunction,
  onCreateJunction,
}) => {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [zone, setZone] = useState("");
  const [yellowSec, setYellowSec] = useState(5);
  const [allRedSec, setAllRedSec] = useState(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!id.trim() || !name.trim()) return;
    const newJct: JunctionConfig = {
      id: id.trim().toUpperCase(),
      name: name.trim(),
      zone: zone.trim() || "Sector 4 · Expansion",
      directions: ["NORTH", "SOUTH", "EAST", "WEST"],
      greenDurationSec: 25,
      yellowDurationSec: yellowSec,
      allRedDurationSec: allRedSec,
      status: "OPERATIONAL",
      operatingMode: "AUTOMATIC",
      controllerHealth: "ONLINE",
      lastAckMessage: `${id.trim().toUpperCase()}: INITIALIZED_OK`,
      lastSync: new Date().toTimeString().slice(0, 8),
      activePhase: "NS_GREEN",
      transitionCountdownSec: 20,
      signals: {
        NORTH: { desired: "GREEN", actual: "GREEN", queue: [] },
        SOUTH: { desired: "GREEN", actual: "GREEN", queue: [] },
        EAST: { desired: "RED", actual: "RED", queue: [] },
        WEST: { desired: "RED", actual: "RED", queue: [] },
      },
    };
    onCreateJunction(newJct);
    setId("");
    setName("");
    setZone("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Junction List */}
      <div className="lg:col-span-7 rounded-xl border border-[#334155] bg-[#172033] p-4 space-y-3">
        <div className="flex items-center gap-2 border-b border-[#334155] pb-3">
          <Cpu className="h-4 w-4 text-[#38BDF8]" />
          <h3 className="text-sm font-semibold text-[#F8FAFC]">
            Configured Factory Junctions ({junctions.length})
          </h3>
        </div>
        <div className="space-y-2.5">
          {junctions.map((j) => (
            <div
              key={j.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3 ${
                j.id === selectedId
                  ? "border-[#38BDF8] bg-[#38BDF8]/10"
                  : "border-[#334155] bg-[#0B1120]"
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#38BDF8]">
                    {j.id}
                  </span>
                  <span className="text-sm font-semibold text-[#F8FAFC]">
                    {j.name}
                  </span>
                </div>
                <div className="text-xs text-[#94A3B8] mt-0.5">
                  {j.zone} · Yellow {j.yellowDurationSec}s · All-Red{" "}
                  {j.allRedDurationSec}s
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                    j.status === "OPERATIONAL"
                      ? "bg-[#22C55E]/15 text-[#22C55E]"
                      : "bg-[#F97316]/15 text-[#F97316]"
                  }`}
                >
                  {j.status}
                </span>
                <button
                  onClick={() => onSelectJunction(j.id)}
                  className="rounded-lg border border-[#334155] bg-[#1E293B] px-2.5 py-1 text-xs font-semibold text-[#F8FAFC] hover:border-[#38BDF8] cursor-pointer"
                >
                  {j.id === selectedId ? "Active" : "Switch"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Junction Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-xl border border-[#334155] bg-[#172033] p-4 space-y-3"
      >
        <div className="flex items-center gap-2 border-b border-[#334155] pb-3">
          <Plus className="h-4 w-4 text-[#38BDF8]" />
          <h3 className="text-sm font-semibold text-[#F8FAFC]">
            Provision New Junction
          </h3>
        </div>
        <div>
          <label className="block text-[11px] uppercase text-[#94A3B8] mb-1">
            Junction ID
          </label>
          <input
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="e.g. JCT-D"
            className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2 text-xs text-[#F8FAFC]"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase text-[#94A3B8] mb-1">
            Junction Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Junction D — Paint Shop"
            className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2 text-xs text-[#F8FAFC]"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase text-[#94A3B8] mb-1">
            Zone / Sector
          </label>
          <input
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            placeholder="e.g. Sector 4 · Robotics"
            className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2 text-xs text-[#F8FAFC]"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[11px] uppercase text-[#94A3B8] mb-1">
              Yellow (sec)
            </label>
            <input
              type="number"
              min={3}
              max={10}
              value={yellowSec}
              onChange={(e) => setYellowSec(Number(e.target.value))}
              className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2 text-xs text-[#F8FAFC]"
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase text-[#94A3B8] mb-1">
              All-Red (sec)
            </label>
            <input
              type="number"
              min={1}
              max={5}
              value={allRedSec}
              onChange={(e) => setAllRedSec(Number(e.target.value))}
              className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2 text-xs text-[#F8FAFC]"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-bold text-[#0B1120] hover:bg-[#38BDF8]/90 cursor-pointer"
        >
          Create Junction
        </button>
      </form>
    </div>
  );
};
