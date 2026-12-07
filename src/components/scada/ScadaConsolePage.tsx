import React, { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowLeftRight,
  ArrowUpDown,
  Clock,
  Cpu,
  Server,
  ShieldAlert,
  Truck,
} from "lucide-react";
import {
  INITIAL_AUDIT_RECORDS,
  INITIAL_JUNCTIONS,
  INITIAL_TELEMETRY,
} from "./mockData";
import {
  AuditRecord,
  ControllerHealth,
  Direction,
  JunctionConfig,
  TelemetryEvent,
  VehicleType,
} from "./types";
import { AuditHistoryTable } from "./components/AuditHistoryTable";
import { ConcurrentStressTest } from "./components/ConcurrentStressTest";
import { ControllerStatusCard } from "./components/ControllerStatusCard";
import { DashboardLayout } from "./components/DashboardLayout";
import { IntersectionMap } from "./components/IntersectionMap";
import { JunctionManagementForm } from "./components/JunctionManagementForm";
import { JunctionSelector } from "./components/JunctionSelector";
import { OperatingModeBadge } from "./components/OperatingModeBadge";
import { OperatorControlPanel } from "./components/OperatorControlPanel";
import { ScadaPageId } from "./components/Sidebar";
import { TelemetryStream } from "./components/TelemetryStream";
import { TrafficAnalytics } from "./components/TrafficAnalytics";
import {
  useAcknowledgeControllerMutation,
  useCreateJunctionMutation,
  useEmergencyOverrideMutation,
  useGetAuditRecordsQuery,
  useGetJunctionsQuery,
  useGetTelemetryQuery,
  useIngestTelemetryMutation,
  useRequestManualGreenMutation,
  useReturnToAutomaticMutation,
} from "@/redux/features/scada/scadaApi";

export const ScadaConsolePage: React.FC = () => {
  const [activePage, setActivePage] = useState<ScadaPageId>("overview");
  const [junctions, setJunctions] = useState<JunctionConfig[]>(INITIAL_JUNCTIONS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_JUNCTIONS[0].id);
  const [telemetry, setTelemetry] = useState<TelemetryEvent[]>(INITIAL_TELEMETRY);
  const [auditRecords, setAuditRecords] = useState(INITIAL_AUDIT_RECORDS);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  // Live RTK Query polling (2s) with graceful fallback when backend is offline
  const {
    data: apiJunctions,
    isError: junctionsError,
  } = useGetJunctionsQuery(undefined, { pollingInterval: 2000 });
  const { data: apiTelemetry } = useGetTelemetryQuery(undefined, {
    pollingInterval: 2000,
  });
  const { data: apiAudit } = useGetAuditRecordsQuery(undefined, {
    pollingInterval: 2000,
  });

  const [triggerManualGreenApi] = useRequestManualGreenMutation();
  const [triggerReturnAutoApi] = useReturnToAutomaticMutation();
  const [triggerEmergencyApi] = useEmergencyOverrideMutation();
  const [triggerAckApi] = useAcknowledgeControllerMutation();
  const [triggerIngestTelemetryApi] = useIngestTelemetryMutation();
  useCreateJunctionMutation();

  const isBackendConnected = Boolean(apiJunctions && !junctionsError);

  useEffect(() => {
    if (apiJunctions && apiJunctions.length > 0) {
      setJunctions(apiJunctions);
    }
  }, [apiJunctions]);

  useEffect(() => {
    if (apiTelemetry) {
      setTelemetry(apiTelemetry);
    }
  }, [apiTelemetry]);

  useEffect(() => {
    if (apiAudit) {
      setAuditRecords(apiAudit);
    }
  }, [apiAudit]);

  const appendAudit = (
    eventType: AuditRecord["eventType"],
    direction: Direction | "ALL",
    operatingMode: JunctionConfig["operatingMode"],
    desiredState: string,
    actualState: string,
    result: "ACCEPTED" | "REJECTED" | "SAFE_FALLBACK",
    reason: string
  ) => {
    const nowStr = new Date().toTimeString().slice(0, 8);
    setAuditRecords((prev) => [
      {
        id: `AUD-${Date.now().toString().slice(-5)}`,
        timestamp: nowStr,
        eventType,
        junctionId: selectedJunction.id,
        junctionName: selectedJunction.name,
        direction: direction === "ALL" ? "NORTH" : direction,
        vehicleType: eventType.includes("EMERGENCY") ? "EMERGENCY" : "TRUCK",
        operatingMode,
        desiredState,
        actualState,
        result,
        details: reason,
      },
      ...prev,
    ]);
  };

  const selectedJunction =
    junctions.find((j) => j.id === selectedId) || junctions[0];

  // Live static-dynamic ticker for countdown & automatic phase cycling
  useEffect(() => {
    const timer = setInterval(() => {
      const nowStr = new Date().toTimeString().slice(0, 8);
      setJunctions((prev) =>
        prev.map((j) => {
          if (j.operatingMode !== "AUTOMATIC") {
            return { ...j, lastSync: nowStr };
          }
          if (j.transitionCountdownSec > 1) {
            return {
              ...j,
              transitionCountdownSec: j.transitionCountdownSec - 1,
              lastSync: nowStr,
            };
          }
          // Cycle phase: NS_GREEN -> TRANSITION_YELLOW -> TRANSITION_ALL_RED -> EW_GREEN -> NS_GREEN
          if (j.activePhase === "NS_GREEN") {
            return {
              ...j,
              activePhase: "TRANSITION_YELLOW",
              transitionCountdownSec: j.yellowDurationSec,
              lastSync: nowStr,
              signals: {
                ...j.signals,
                NORTH: { ...j.signals.NORTH, desired: "YELLOW", actual: "YELLOW" },
                SOUTH: { ...j.signals.SOUTH, desired: "YELLOW", actual: "YELLOW" },
              },
            };
          }
          if (j.activePhase === "TRANSITION_YELLOW") {
            return {
              ...j,
              activePhase: "TRANSITION_ALL_RED",
              transitionCountdownSec: j.allRedDurationSec,
              lastSync: nowStr,
              signals: {
                NORTH: { ...j.signals.NORTH, desired: "ALL_RED", actual: "ALL_RED" },
                SOUTH: { ...j.signals.SOUTH, desired: "ALL_RED", actual: "ALL_RED" },
                EAST: { ...j.signals.EAST, desired: "ALL_RED", actual: "ALL_RED" },
                WEST: { ...j.signals.WEST, desired: "ALL_RED", actual: "ALL_RED" },
              },
            };
          }
          if (j.activePhase === "TRANSITION_ALL_RED") {
            return {
              ...j,
              activePhase: "EW_GREEN",
              transitionCountdownSec: j.greenDurationSec,
              lastSync: nowStr,
              signals: {
                NORTH: { ...j.signals.NORTH, desired: "RED", actual: "RED" },
                SOUTH: { ...j.signals.SOUTH, desired: "RED", actual: "RED" },
                EAST: { ...j.signals.EAST, desired: "GREEN", actual: "GREEN" },
                WEST: { ...j.signals.WEST, desired: "GREEN", actual: "GREEN" },
              },
            };
          }
          return {
            ...j,
            activePhase: "NS_GREEN",
            transitionCountdownSec: j.greenDurationSec,
            lastSync: nowStr,
            signals: {
              NORTH: { ...j.signals.NORTH, desired: "GREEN", actual: "GREEN" },
              SOUTH: { ...j.signals.SOUTH, desired: "GREEN", actual: "GREEN" },
              EAST: { ...j.signals.EAST, desired: "RED", actual: "RED" },
              WEST: { ...j.signals.WEST, desired: "RED", actual: "RED" },
            },
          };
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const updateSelectedJunction = (
    updater: (j: JunctionConfig) => JunctionConfig
  ) => {
    setJunctions((prev) =>
      prev.map((j) => (j.id === selectedJunction.id ? updater(j) : j))
    );
  };

  const handleManualGreenRequest = (dir: Direction) => {
    if (
      selectedJunction.operatingMode === "EMERGENCY" ||
      selectedJunction.operatingMode === "FAIL_SAFE"
    ) {
      const msg = `MANUAL_GREEN_REQUEST (${dir}) REJECTED: Cannot override active ${selectedJunction.operatingMode} mode.`;
      setErrorBanner(msg);
      appendAudit(
        "MANUAL_GREEN_REQUEST",
        dir,
        selectedJunction.operatingMode,
        `${dir}:GREEN`,
        `${dir}:${selectedJunction.signals[dir].actual}`,
        "REJECTED",
        msg
      );
      return;
    }
    setErrorBanner(null);
    if (isBackendConnected) {
      triggerManualGreenApi({ id: selectedJunction.id, body: { direction: dir } })
        .unwrap()
        .catch(() => setErrorBanner(`Failed to send MANUAL_GREEN_REQUEST (${dir}) to backend.`));
    }
    const isNS = dir === "NORTH" || dir === "SOUTH";
    updateSelectedJunction((j) => ({
      ...j,
      operatingMode: "MANUAL",
      activePhase: isNS ? "NS_GREEN" : "EW_GREEN",
      lastAckMessage: `PLC: MANUAL_GREEN_REQUEST (${dir}) ACKNOWLEDGED`,
      signals: {
        NORTH: {
          ...j.signals.NORTH,
          desired: isNS ? "GREEN" : "RED",
          actual: isNS ? "GREEN" : "RED",
        },
        SOUTH: {
          ...j.signals.SOUTH,
          desired: isNS ? "GREEN" : "RED",
          actual: isNS ? "GREEN" : "RED",
        },
        EAST: {
          ...j.signals.EAST,
          desired: !isNS ? "GREEN" : "RED",
          actual: !isNS ? "GREEN" : "RED",
        },
        WEST: {
          ...j.signals.WEST,
          desired: !isNS ? "GREEN" : "RED",
          actual: !isNS ? "GREEN" : "RED",
        },
      },
    }));
    appendAudit(
      "MANUAL_GREEN_REQUEST",
      dir,
      "MANUAL",
      isNS ? "NS:GREEN, EW:RED" : "EW:GREEN, NS:RED",
      isNS ? "NS:GREEN, EW:RED" : "EW:GREEN, NS:RED",
      "ACCEPTED",
      `Operator manual green activated for ${dir}`
    );
    showToast(`Manual GREEN phase activated for ${dir} on ${selectedJunction.id}`);
  };

  const handleReturnToAutomatic = () => {
    setErrorBanner(null);
    if (isBackendConnected) {
      triggerReturnAutoApi(selectedJunction.id)
        .unwrap()
        .catch(() => setErrorBanner(`Failed to send RETURN_TO_AUTOMATIC to backend.`));
    }
    updateSelectedJunction((j) => ({
      ...j,
      operatingMode: "AUTOMATIC",
      status: "OPERATIONAL",
      lastAckMessage: `PLC: RETURN_TO_AUTOMATIC_OK`,
    }));
    appendAudit(
      "RETURN_TO_AUTOMATIC",
      "ALL",
      "AUTOMATIC",
      "AUTO_CYCLE",
      "AUTO_CYCLE",
      "ACCEPTED",
      `Returned ${selectedJunction.id} to deterministic automatic scheduling`
    );
    showToast(`${selectedJunction.id} returned to AUTOMATIC mode`);
  };

  const handleTriggerEmergency = (dir: Direction) => {
    setErrorBanner(null);
    if (isBackendConnected) {
      triggerEmergencyApi({ id: selectedJunction.id, body: { direction: dir } })
        .unwrap()
        .catch(() => setErrorBanner(`Failed to trigger EMERGENCY_OVERRIDE (${dir}) on backend.`));
    }
    const isNS = dir === "NORTH" || dir === "SOUTH";
    updateSelectedJunction((j) => ({
      ...j,
      operatingMode: "EMERGENCY",
      activePhase: isNS ? "NS_GREEN" : "EW_GREEN",
      lastAckMessage: `PLC: EMERGENCY_PREEMPTION (${dir}) LOCKED`,
      signals: {
        NORTH: {
          ...j.signals.NORTH,
          desired: isNS ? "GREEN" : "RED",
          actual: isNS ? "GREEN" : "RED",
          queue:
            dir === "NORTH"
              ? [
                  {
                    id: `AMB-${Math.floor(100 + Math.random() * 899)}`,
                    type: "EMERGENCY",
                    direction: dir,
                    arrivedAt: new Date().toTimeString().slice(0, 8),
                    waitSeconds: 0,
                  },
                  ...j.signals.NORTH.queue,
                ]
              : j.signals.NORTH.queue,
        },
        SOUTH: {
          ...j.signals.SOUTH,
          desired: isNS ? "GREEN" : "RED",
          actual: isNS ? "GREEN" : "RED",
          queue:
            dir === "SOUTH"
              ? [
                  {
                    id: `AMB-${Math.floor(100 + Math.random() * 899)}`,
                    type: "EMERGENCY",
                    direction: dir,
                    arrivedAt: new Date().toTimeString().slice(0, 8),
                    waitSeconds: 0,
                  },
                  ...j.signals.SOUTH.queue,
                ]
              : j.signals.SOUTH.queue,
        },
        EAST: {
          ...j.signals.EAST,
          desired: !isNS ? "GREEN" : "RED",
          actual: !isNS ? "GREEN" : "RED",
          queue:
            dir === "EAST"
              ? [
                  {
                    id: `AMB-${Math.floor(100 + Math.random() * 899)}`,
                    type: "EMERGENCY",
                    direction: dir,
                    arrivedAt: new Date().toTimeString().slice(0, 8),
                    waitSeconds: 0,
                  },
                  ...j.signals.EAST.queue,
                ]
              : j.signals.EAST.queue,
        },
        WEST: {
          ...j.signals.WEST,
          desired: !isNS ? "GREEN" : "RED",
          actual: !isNS ? "GREEN" : "RED",
          queue:
            dir === "WEST"
              ? [
                  {
                    id: `AMB-${Math.floor(100 + Math.random() * 899)}`,
                    type: "EMERGENCY",
                    direction: dir,
                    arrivedAt: new Date().toTimeString().slice(0, 8),
                    waitSeconds: 0,
                  },
                  ...j.signals.WEST.queue,
                ]
              : j.signals.WEST.queue,
        },
      },
    }));
    appendAudit(
      "EMERGENCY_OVERRIDE",
      dir,
      "EMERGENCY",
      isNS ? "NS:GREEN, EW:RED" : "EW:GREEN, NS:RED",
      isNS ? "NS:GREEN, EW:RED" : "EW:GREEN, NS:RED",
      "ACCEPTED",
      `Emergency vehicle preemption locked on ${dir}; opposing axis forced RED`
    );
    showToast(`EMERGENCY preemption triggered on ${dir}`);
  };

  const handleControllerSim = (health: ControllerHealth) => {
    const nextMode =
      health === "OFFLINE"
        ? "FAIL_SAFE"
        : health === "NACK" || health === "PENDING_ACK"
        ? "DEGRADED"
        : selectedJunction.operatingMode;

    if (health === "OFFLINE" || health === "NACK") {
      setErrorBanner(
        `Controller on ${selectedJunction.name} reported ${health}. Junction entered ${nextMode} mode.`
      );
    } else {
      setErrorBanner(null);
    }

    if (isBackendConnected && (health === "ACKNOWLEDGED" || health === "NACK")) {
      triggerAckApi({
        id: selectedJunction.id,
        body: { health, message: `SIMULATED PLC RESPONSE: ${health}` },
      })
        .unwrap()
        .catch(() => setErrorBanner(`Failed to send controller ${health} to backend.`));
    }

    updateSelectedJunction((j) => ({
      ...j,
      controllerHealth: health,
      operatingMode: nextMode,
      lastAckMessage: `SIMULATED PLC RESPONSE: ${health}`,
    }));
    appendAudit(
      health === "OFFLINE"
        ? "MODE_CHANGE"
        : health === "NACK"
        ? "CONTROLLER_NACK"
        : "CONTROLLER_ACK",
      "ALL",
      nextMode,
      "SYNC_CHECK",
      health,
      health === "ONLINE" ? "ACCEPTED" : "SAFE_FALLBACK",
      `Simulated PLC controller response: ${health}`
    );
    showToast(`Controller state simulated: ${health}`);
  };

  const handleVehicleSim = (
    type: VehicleType,
    dir: Direction,
    action: "VEHICLE_ARRIVED" | "VEHICLE_CLEARED"
  ) => {
    const prefix =
      type === "EMERGENCY"
        ? "AMB"
        : type === "TRUCK"
        ? "TRK"
        : type === "FORKLIFT"
        ? "FLK"
        : "EMP";
    const vehId = `${prefix}-${Math.floor(100 + Math.random() * 899)}`;

    if (isBackendConnected) {
      triggerIngestTelemetryApi({
        junctionId: selectedJunction.id,
        vehicleId: vehId,
        vehicleType: type,
        direction: dir,
        eventType: action,
      })
        .unwrap()
        .catch(() => setErrorBanner(`Failed to ingest telemetry ${action} to backend.`));
    }

    updateSelectedJunction((j) => {
      const currentQ = j.signals[dir].queue;
      const nextQ =
        action === "VEHICLE_ARRIVED"
          ? [
              ...currentQ,
              {
                id: vehId,
                type,
                direction: dir,
                arrivedAt: new Date().toTimeString().slice(0, 8),
                waitSeconds: 0,
              },
            ]
          : currentQ.slice(1);
      return {
        ...j,
        signals: {
          ...j.signals,
          [dir]: { ...j.signals[dir], queue: nextQ },
        },
      };
    });

    setTelemetry((prev) => [
      {
        id: `EVT-${Math.floor(1000 + Math.random() * 9000)}`,
        vehicleId: vehId,
        vehicleType: type,
        direction: dir,
        eventType: action,
        sequenceNumber: (prev[0]?.sequenceNumber || 4821) + 1,
        timestamp: new Date().toTimeString().slice(0, 8),
        status: "PROCESSED",
      },
      ...prev,
    ]);
    showToast(`${action}: ${vehId} (${dir})`);
  };

  const nsQueue =
    selectedJunction.signals.NORTH.queue.length +
    selectedJunction.signals.SOUTH.queue.length;
  const ewQueue =
    selectedJunction.signals.EAST.queue.length +
    selectedJunction.signals.WEST.queue.length;
  const totalVehicles = nsQueue + ewQueue;
  const emergencyCount = (["NORTH", "SOUTH", "EAST", "WEST"] as const).reduce(
    (acc, d) =>
      acc +
      selectedJunction.signals[d].queue.filter((v) => v.type === "EMERGENCY")
        .length,
    0
  );

  return (
    <DashboardLayout
      activePage={activePage}
      onSelectPage={setActivePage}
      junctions={junctions}
      selectedJunction={selectedJunction}
      onSelectJunction={setSelectedId}
      notificationCount={emergencyCount + (selectedJunction.operatingMode === "DEGRADED" ? 1 : 0)}
    >
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg border border-[#38BDF8]/50 bg-[#172033] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] shadow-xl">
          {toastMsg}
        </div>
      )}

      {/* Error / Safety Interlock Banner */}
      {errorBanner && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-[#EF4444]/60 bg-[#EF4444]/10 px-4 py-3 text-xs text-[#FCA5A5]">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#EF4444]" />
            <span className="font-mono font-semibold">{errorBanner}</span>
          </div>
          <button
            onClick={() => setErrorBanner(null)}
            className="rounded px-2 py-1 text-[11px] font-semibold text-[#FCA5A5] hover:bg-[#EF4444]/20 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* OVERVIEW */}
      {activePage === "overview" && (
        <div className="space-y-5">
          {/* Operational Context & Junction Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#334155] bg-[#172033]/80 px-4 py-3">
            <div className="flex flex-wrap items-center gap-3">
              <JunctionSelector
                junctions={junctions}
                selectedId={selectedJunction.id}
                onSelect={setSelectedId}
              />
              <div className="flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#0B1120] px-2.5 py-1.5 text-xs">
                <Server
                  className={`h-3.5 w-3.5 ${
                    isBackendConnected ? "text-[#38BDF8]" : "text-[#F59E0B]"
                  }`}
                />
                <span className="text-[#94A3B8]">API:</span>
                <span
                  className={`font-semibold ${
                    isBackendConnected ? "text-[#22C55E]" : "text-[#F59E0B]"
                  }`}
                >
                  {isBackendConnected ? "CONNECTED" : "SIMULATION"}
                </span>
              </div>
              <div className="flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#0B1120] px-2.5 py-1.5 text-xs">
                <Cpu
                  className={`h-3.5 w-3.5 ${
                    selectedJunction.controllerHealth !== "OFFLINE"
                      ? "text-[#22C55E]"
                      : "text-[#EF4444]"
                  }`}
                />
                <span className="text-[#94A3B8]">PLC:</span>
                <span
                  className={`font-semibold ${
                    selectedJunction.controllerHealth !== "OFFLINE"
                      ? "text-[#22C55E]"
                      : "text-[#EF4444]"
                  }`}
                >
                  {selectedJunction.controllerHealth}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#0B1120] px-2.5 py-1.5 text-xs text-[#94A3B8]">
              <Clock className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>Last Sync:</span>
              <span className="font-mono text-[#F8FAFC]">
                {selectedJunction.lastSync}
              </span>
            </div>
          </div>

          {/* 6 KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
            <div className="rounded-xl border border-[#334155] bg-[#172033] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span>Total Active Vehicles</span>
                <Truck className="h-4 w-4 text-[#38BDF8]" />
              </div>
              <div className="mt-2 font-mono text-2xl font-bold text-[#F8FAFC]">
                {totalVehicles}
              </div>
              <div className="mt-1 text-[11px] text-[#22C55E]">
                All lanes monitored
              </div>
            </div>

            <div className="rounded-xl border border-[#334155] bg-[#172033] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span>North / South Queue</span>
                <ArrowUpDown className="h-4 w-4 text-[#38BDF8]" />
              </div>
              <div className="mt-2 font-mono text-2xl font-bold text-[#F8FAFC]">
                {nsQueue}
              </div>
              <div className="mt-1 text-[11px] text-[#94A3B8]">
                N: {selectedJunction.signals.NORTH.queue.length} · S:{" "}
                {selectedJunction.signals.SOUTH.queue.length}
              </div>
            </div>

            <div className="rounded-xl border border-[#334155] bg-[#172033] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span>East / West Queue</span>
                <ArrowLeftRight className="h-4 w-4 text-[#FACC15]" />
              </div>
              <div className="mt-2 font-mono text-2xl font-bold text-[#F8FAFC]">
                {ewQueue}
              </div>
              <div className="mt-1 text-[11px] text-[#94A3B8]">
                E: {selectedJunction.signals.EAST.queue.length} · W:{" "}
                {selectedJunction.signals.WEST.queue.length}
              </div>
            </div>

            <div className="rounded-xl border border-[#334155] bg-[#172033] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span>Emergency Events</span>
                <AlertTriangle className="h-4 w-4 text-[#EF4444]" />
              </div>
              <div className="mt-2 font-mono text-2xl font-bold text-[#EF4444]">
                {emergencyCount}
              </div>
              <div className="mt-1 text-[11px] text-[#94A3B8]">
                Priority preemption
              </div>
            </div>

            <div className="rounded-xl border border-[#334155] bg-[#172033] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span>Controller Status</span>
                <Cpu className="h-4 w-4 text-[#22C55E]" />
              </div>
              <div className="mt-2 font-mono text-sm font-bold text-[#F8FAFC]">
                {selectedJunction.controllerHealth}
              </div>
              <div className="mt-1 text-[11px] text-[#94A3B8]">
                Sync: {selectedJunction.lastSync}
              </div>
            </div>

            <div className="rounded-xl border border-[#334155] bg-[#172033] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                <span>Operating Mode</span>
                <ShieldAlert className="h-4 w-4 text-[#38BDF8]" />
              </div>
              <div className="mt-2">
                <OperatingModeBadge mode={selectedJunction.operatingMode} />
              </div>
            </div>
          </div>

          {/* Centerpiece Intersection */}
          <IntersectionMap junction={selectedJunction} />

          {/* Mode + Telemetry */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5">
              <ControllerStatusCard
                mode={selectedJunction.operatingMode}
                health={selectedJunction.controllerHealth}
                lastAckMessage={selectedJunction.lastAckMessage}
                lastSync={selectedJunction.lastSync}
              />
            </div>
            <div className="lg:col-span-7">
              <TelemetryStream events={telemetry} />
            </div>
          </div>
        </div>
      )}

      {/* JUNCTION MONITORING */}
      {activePage === "monitoring" && (
        <div className="space-y-5">
          <IntersectionMap junction={selectedJunction} />
          <ControllerStatusCard
            mode={selectedJunction.operatingMode}
            health={selectedJunction.controllerHealth}
            lastAckMessage={selectedJunction.lastAckMessage}
            lastSync={selectedJunction.lastSync}
          />
        </div>
      )}

      {/* TELEMETRY */}
      {activePage === "telemetry" && <TelemetryStream events={telemetry} />}

      {/* OPERATOR CONTROLS */}
      {activePage === "controls" && (
        <div className="space-y-5">
          <OperatorControlPanel
            junction={selectedJunction}
            onManualGreenRequest={handleManualGreenRequest}
            onReturnToAutomatic={handleReturnToAutomatic}
            onTriggerEmergency={handleTriggerEmergency}
            onControllerSim={handleControllerSim}
            onVehicleSim={handleVehicleSim}
          />
          <ConcurrentStressTest />
        </div>
      )}

      {/* EVENT HISTORY */}
      {activePage === "history" && <AuditHistoryTable records={auditRecords} />}

      {/* ANALYTICS */}
      {activePage === "analytics" && <TrafficAnalytics />}

      {/* JUNCTION MANAGEMENT */}
      {activePage === "junctions" && (
        <JunctionManagementForm
          junctions={junctions}
          selectedId={selectedId}
          onSelectJunction={setSelectedId}
          onCreateJunction={(j) => {
            setJunctions((prev) => [...prev, j]);
            setSelectedId(j.id);
            showToast(`Provisioned ${j.id}`);
          }}
        />
      )}

      {/* SYSTEM SETTINGS */}
      {activePage === "settings" && (
        <div className="rounded-xl border border-[#334155] bg-[#172033] p-5 space-y-3 max-w-2xl">
          <div className="flex items-center gap-2 border-b border-[#334155] pb-3">
            <Activity className="h-4 w-4 text-[#38BDF8]" />
            <h3 className="text-sm font-semibold text-[#F8FAFC]">
              SCADA Interlock & Telemetry Settings
            </h3>
          </div>
          <p className="text-xs text-[#94A3B8]">
            Static UI mode is active. All interlocks, signal transitions, and
            stress tests run locally in the operator console.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div className="rounded-lg border border-[#334155] bg-[#0B1120] p-3">
              <div className="text-[#94A3B8]">Default Yellow Duration</div>
              <div className="mt-1 font-mono text-sm font-bold text-[#FACC15]">
                5 Seconds
              </div>
            </div>
            <div className="rounded-lg border border-[#334155] bg-[#0B1120] p-3">
              <div className="text-[#94A3B8]">Default All-Red Clearance</div>
              <div className="mt-1 font-mono text-sm font-bold text-[#EF4444]">
                2 Seconds
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
