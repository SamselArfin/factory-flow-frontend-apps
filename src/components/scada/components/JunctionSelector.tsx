import React from "react";
import { MapPin } from "lucide-react";
import { JunctionConfig } from "../types";

interface JunctionSelectorProps {
  junctions: JunctionConfig[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export const JunctionSelector: React.FC<JunctionSelectorProps> = ({
  junctions,
  selectedId,
  onSelect,
}) => {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-[#334155] bg-[#172033] px-2.5 py-1.5">
      <MapPin className="h-4 w-4 text-[#38BDF8] shrink-0" />
      <select
        value={selectedId}
        onChange={(e) => onSelect(e.target.value)}
        className="bg-transparent text-xs sm:text-sm font-medium text-[#F8FAFC] focus:outline-none cursor-pointer"
        aria-label="Select Junction"
      >
        {junctions.map((j) => (
          <option key={j.id} value={j.id} className="bg-[#111827] text-[#F8FAFC]">
            {j.id} · {j.name.split("—")[1]?.trim() || j.name}
          </option>
        ))}
      </select>
    </div>
  );
};
