import React from "react";
import {
  Bell,
  Clock,
  Cpu,
  Menu,
  Server,
  UserCheck,
} from "lucide-react";
import { JunctionConfig } from "../types";
import { JunctionSelector } from "./JunctionSelector";
import { ScadaPageId } from "./Sidebar";

interface TopbarProps {
  activePage: ScadaPageId;
  junctions: JunctionConfig[];
  selectedJunction: JunctionConfig;
  onSelectJunction: (id: string) => void;
  onOpenMobileSidebar: () => void;
  notificationCount: number;
}

const PAGE_TITLES: Record<ScadaPageId, string> = {
  overview: "Operations Overview",
  monitoring: "Junction Monitoring",
  telemetry: "Traffic & Telemetry",
  controls: "Operator Controls",
  history: "Audit & Event History",
  analytics: "Traffic Analytics",
  junctions: "Junction Management",
  settings: "System Settings",
};

export const Topbar: React.FC<TopbarProps> = ({
  activePage,
  junctions,
  selectedJunction,
  onSelectJunction,
  onOpenMobileSidebar,
  notificationCount,
}) => {
  const controllerOnline = selectedJunction.controllerHealth !== "OFFLINE";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#334155] bg-[#111827]/95 px-4 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileSidebar}
          className="rounded-lg border border-[#334155] bg-[#172033] p-2 text-[#94A3B8] hover:text-[#F8FAFC] lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#94A3B8]">
            <span>Factory Control</span>
            <span>/</span>
            <span className="text-[#38BDF8]">{selectedJunction.id}</span>
          </div>
          <h1 className="text-sm sm:text-base font-semibold text-[#F8FAFC]">
            {PAGE_TITLES[activePage]}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <JunctionSelector
          junctions={junctions}
          selectedId={selectedJunction.id}
          onSelect={onSelectJunction}
        />

        {/* Backend Connection */}
        <div className="hidden md:flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#172033] px-2.5 py-1.5 text-xs">
          <Server className="h-3.5 w-3.5 text-[#38BDF8]" />
          <span className="text-[#94A3B8]">API:</span>
          <span className="font-semibold text-[#22C55E]">CONNECTED</span>
        </div>

        {/* Controller Status */}
        <div className="hidden xl:flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#172033] px-2.5 py-1.5 text-xs">
          <Cpu
            className={`h-3.5 w-3.5 ${
              controllerOnline ? "text-[#22C55E]" : "text-[#EF4444]"
            }`}
          />
          <span className="text-[#94A3B8]">PLC:</span>
          <span
            className={`font-semibold ${
              controllerOnline ? "text-[#22C55E]" : "text-[#EF4444]"
            }`}
          >
            {selectedJunction.controllerHealth}
          </span>
        </div>

        {/* Last Sync */}
        <div className="hidden xl:flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#172033] px-2.5 py-1.5 text-xs text-[#94A3B8]">
          <Clock className="h-3.5 w-3.5 text-[#38BDF8]" />
          <span className="font-mono text-[#F8FAFC]">
            {selectedJunction.lastSync}
          </span>
        </div>

        {/* Notifications */}
        <button
          className="relative rounded-lg border border-[#334155] bg-[#172033] p-2 text-[#94A3B8] hover:text-[#F8FAFC]"
          title="System Notifications"
        >
          <Bell className="h-4 w-4" />
          {notificationCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#EF4444] text-[10px] font-bold text-white">
              {notificationCount}
            </span>
          )}
        </button>

        {/* Operator Profile */}
        <div className="hidden sm:flex items-center gap-2 rounded-lg border border-[#334155] bg-[#172033] px-2.5 py-1.5">
          <UserCheck className="h-4 w-4 text-[#38BDF8]" />
          <div className="leading-none">
            <div className="text-xs font-semibold text-[#F8FAFC]">OP-104</div>
            <div className="text-[10px] text-[#94A3B8]">Shift Lead</div>
          </div>
        </div>
      </div>
    </header>
  );
};
