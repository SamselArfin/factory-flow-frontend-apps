import React, { useState } from "react";
import { JunctionConfig } from "../types";
import { ScadaPageId, Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

interface DashboardLayoutProps {
  activePage: ScadaPageId;
  onSelectPage: (page: ScadaPageId) => void;
  junctions: JunctionConfig[];
  selectedJunction: JunctionConfig;
  onSelectJunction: (id: string) => void;
  notificationCount: number;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  activePage,
  onSelectPage,
  junctions,
  selectedJunction,
  onSelectJunction,
  notificationCount,
  children,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#0B1120] text-[#F8FAFC]">
      <Sidebar
        activePage={activePage}
        onSelectPage={onSelectPage}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="flex flex-1 flex-col min-w-0">
        <Topbar
          activePage={activePage}
          junctions={junctions}
          selectedJunction={selectedJunction}
          onSelectJunction={onSelectJunction}
          onOpenMobileSidebar={() => setMobileOpen(true)}
          notificationCount={notificationCount}
        />
        <main className="flex-1 overflow-y-auto p-4 sm:p-5 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};
