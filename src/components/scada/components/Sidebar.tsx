import React from "react";
import {
  Activity,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Cpu,
  History,
  LayoutDashboard,
  Network,
  Settings,
  ShieldAlert,
  Sliders,
} from "lucide-react";

export type ScadaPageId =
  | "overview"
  | "monitoring"
  | "telemetry"
  | "controls"
  | "history"
  | "analytics"
  | "junctions"
  | "settings";

interface SidebarProps {
  activePage: ScadaPageId;
  onSelectPage: (page: ScadaPageId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: ScadaPageId; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "monitoring", label: "Junction Monitoring", icon: Network },
  { id: "telemetry", label: "Traffic & Telemetry", icon: Activity },
  { id: "controls", label: "Operator Controls", icon: Sliders },
  { id: "history", label: "Event History", icon: History },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "junctions", label: "Junction Management", icon: Cpu },
  { id: "settings", label: "System Settings", icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onSelectPage,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-[#334155] bg-[#111827] text-[#F8FAFC] transition-all duration-200 lg:static ${
          collapsed ? "lg:w-16" : "lg:w-64"
        } ${mobileOpen ? "translate-x-0 w-64" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#334155] px-4">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[#38BDF8]">
              <ShieldAlert className="h-5 w-5" />
            </div>
            {!collapsed && (
              <div className="leading-tight">
                <div className="text-sm font-bold tracking-wider text-[#F8FAFC]">
                  FACTORY CONTROL
                </div>
                <div className="text-[10px] font-medium uppercase tracking-widest text-[#94A3B8]">
                  SCADA Interlock v2.4
                </div>
              </div>
            )}
          </div>
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex h-7 w-7 items-center justify-center rounded border border-[#334155] bg-[#172033] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#38BDF8]/50"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-2.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectPage(item.id);
                  onCloseMobile();
                }}
                title={collapsed ? item.label : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#38BDF8]/15 text-[#38BDF8] border border-[#38BDF8]/40 shadow-[0_0_12px_rgba(56,189,248,0.12)]"
                    : "text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC] border border-transparent"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* System Status Footer */}
        {!collapsed && (
          <div className="border-t border-[#334155] p-3">
            <div className="rounded-lg border border-[#334155] bg-[#172033] p-2.5 text-xs">
              <div className="flex items-center justify-between text-[#94A3B8]">
                <span>SAFETY INTERLOCK</span>
                <span className="flex items-center gap-1.5 font-semibold text-[#22C55E]">
                  <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-pulse" />
                  ARMED
                </span>
              </div>
              <div className="mt-1 text-[11px] text-[#94A3B8]">
                Static Simulation Mode
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
