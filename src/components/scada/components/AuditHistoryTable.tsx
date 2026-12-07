import React, { useMemo, useState } from "react";
import { FileText, Filter, X } from "lucide-react";
import { AuditRecord } from "../types";

interface AuditHistoryTableProps {
  records: AuditRecord[];
}

export const AuditHistoryTable: React.FC<AuditHistoryTableProps> = ({
  records,
}) => {
  const [eventTypeFilter, setEventTypeFilter] = useState<string>("ALL");
  const [directionFilter, setDirectionFilter] = useState<string>("ALL");
  const [modeFilter, setModeFilter] = useState<string>("ALL");
  const [selectedRecord, setSelectedRecord] = useState<AuditRecord | null>(null);

  const eventTypes = useMemo(
    () => Array.from(new Set(records.map((r) => r.eventType))),
    [records]
  );

  const filtered = useMemo(() => {
    return records.filter((r) => {
      if (eventTypeFilter !== "ALL" && r.eventType !== eventTypeFilter) {
        return false;
      }
      if (directionFilter !== "ALL" && r.direction !== directionFilter) {
        return false;
      }
      if (modeFilter !== "ALL" && r.operatingMode !== modeFilter) {
        return false;
      }
      return true;
    });
  }, [records, eventTypeFilter, directionFilter, modeFilter]);

  return (
    <div className="rounded-xl border border-[#334155] bg-[#172033] p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#334155] pb-3">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-[#38BDF8]" />
          <h3 className="text-sm font-semibold text-[#F8FAFC]">
            Immutable Audit & Event History
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-[#94A3B8]" />
          <select
            value={eventTypeFilter}
            onChange={(e) => setEventTypeFilter(e.target.value)}
            className="rounded-lg border border-[#334155] bg-[#0B1120] px-2.5 py-1.5 text-xs text-[#F8FAFC]"
          >
            <option value="ALL">All Events</option>
            {eventTypes.map((et) => (
              <option key={et} value={et}>
                {et}
              </option>
            ))}
          </select>
          <select
            value={directionFilter}
            onChange={(e) => setDirectionFilter(e.target.value)}
            className="rounded-lg border border-[#334155] bg-[#0B1120] px-2.5 py-1.5 text-xs text-[#F8FAFC]"
          >
            <option value="ALL">All Directions</option>
            <option value="NORTH">NORTH</option>
            <option value="SOUTH">SOUTH</option>
            <option value="EAST">EAST</option>
            <option value="WEST">WEST</option>
          </select>
          <select
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value)}
            className="rounded-lg border border-[#334155] bg-[#0B1120] px-2.5 py-1.5 text-xs text-[#F8FAFC]"
          >
            <option value="ALL">All Modes</option>
            <option value="AUTOMATIC">AUTOMATIC</option>
            <option value="MANUAL">MANUAL</option>
            <option value="EMERGENCY">EMERGENCY</option>
            <option value="DEGRADED">DEGRADED</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#334155] text-[11px] uppercase tracking-wider text-[#94A3B8]">
              <th className="py-2.5 px-3">Timestamp</th>
              <th className="py-2.5 px-3">Event Type</th>
              <th className="py-2.5 px-3">Junction</th>
              <th className="py-2.5 px-3">Direction</th>
              <th className="py-2.5 px-3">Mode</th>
              <th className="py-2.5 px-3">Desired → Actual</th>
              <th className="py-2.5 px-3">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#334155]/60">
            {filtered.map((rec) => (
              <tr
                key={rec.id}
                onClick={() => setSelectedRecord(rec)}
                className="hover:bg-[#1E293B] cursor-pointer transition-colors"
              >
                <td className="py-2.5 px-3 font-mono text-[#94A3B8]">
                  {rec.timestamp}
                </td>
                <td className="py-2.5 px-3 font-mono font-semibold text-[#F8FAFC]">
                  {rec.eventType}
                </td>
                <td className="py-2.5 px-3 text-[#F8FAFC]">{rec.junctionId}</td>
                <td className="py-2.5 px-3 font-mono text-[#38BDF8]">
                  {rec.direction}
                </td>
                <td className="py-2.5 px-3 font-mono text-[#94A3B8]">
                  {rec.operatingMode}
                </td>
                <td className="py-2.5 px-3 font-mono text-[11px] text-[#94A3B8]">
                  {rec.desiredState} | {rec.actualState}
                </td>
                <td className="py-2.5 px-3">
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                      rec.result === "ACCEPTED"
                        ? "bg-[#22C55E]/15 text-[#22C55E]"
                        : rec.result === "REJECTED"
                        ? "bg-[#EF4444]/15 text-[#EF4444]"
                        : "bg-[#F97316]/15 text-[#F97316]"
                    }`}
                  >
                    {rec.result}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail Drawer */}
      {selectedRecord && (
        <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md border-l border-[#334155] bg-[#111827] p-5 shadow-2xl overflow-y-auto">
          <div className="flex items-center justify-between border-b border-[#334155] pb-3">
            <h4 className="text-sm font-bold text-[#F8FAFC]">
              Audit Record · {selectedRecord.id}
            </h4>
            <button
              onClick={() => setSelectedRecord(null)}
              className="rounded p-1 text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 space-y-3 text-xs">
            <div>
              <span className="text-[#94A3B8]">Timestamp:</span>{" "}
              <span className="font-mono text-[#F8FAFC]">
                {selectedRecord.timestamp}
              </span>
            </div>
            <div>
              <span className="text-[#94A3B8]">Junction:</span>{" "}
              <span className="text-[#F8FAFC]">
                {selectedRecord.junctionName}
              </span>
            </div>
            <div>
              <span className="text-[#94A3B8]">Desired State:</span>{" "}
              <span className="font-mono text-[#38BDF8]">
                {selectedRecord.desiredState}
              </span>
            </div>
            <div>
              <span className="text-[#94A3B8]">Actual State:</span>{" "}
              <span className="font-mono text-[#22C55E]">
                {selectedRecord.actualState}
              </span>
            </div>
            <div className="rounded-lg border border-[#334155] bg-[#0B1120] p-3 text-[#F8FAFC]">
              {selectedRecord.details}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
