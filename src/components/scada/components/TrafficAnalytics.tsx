import React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CONTROLLER_STATS_DATA,
  QUEUE_BY_DIRECTION_DATA,
  TRAFFIC_VOLUME_DATA,
  VEHICLE_DISTRIBUTION_DATA,
} from "../mockData";

export const TrafficAnalytics: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Traffic Volume Over Time */}
      <div className="rounded-xl border border-[#334155] bg-[#172033] p-4">
        <h3 className="mb-3 text-sm font-semibold text-[#F8FAFC]">
          Vehicle Traffic Volume Over Time
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={TRAFFIC_VOLUME_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} />
              <YAxis stroke="#94A3B8" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B1120",
                  borderColor: "#334155",
                  color: "#F8FAFC",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Area
                type="monotone"
                dataKey="forklifts"
                stroke="#38BDF8"
                fill="#38BDF8"
                fillOpacity={0.2}
              />
              <Area
                type="monotone"
                dataKey="trucks"
                stroke="#FACC15"
                fill="#FACC15"
                fillOpacity={0.2}
              />
              <Area
                type="monotone"
                dataKey="employees"
                stroke="#22C55E"
                fill="#22C55E"
                fillOpacity={0.15}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Vehicle Distribution */}
      <div className="rounded-xl border border-[#334155] bg-[#172033] p-4">
        <h3 className="mb-3 text-sm font-semibold text-[#F8FAFC]">
          Vehicle Distribution by Type
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={VEHICLE_DISTRIBUTION_DATA}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
              >
                {VEHICLE_DISTRIBUTION_DATA.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B1120",
                  borderColor: "#334155",
                  color: "#F8FAFC",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Queue Length by Direction */}
      <div className="rounded-xl border border-[#334155] bg-[#172033] p-4">
        <h3 className="mb-3 text-sm font-semibold text-[#F8FAFC]">
          Average Queue & Max Wait Time by Direction
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={QUEUE_BY_DIRECTION_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="direction" stroke="#94A3B8" fontSize={11} />
              <YAxis stroke="#94A3B8" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B1120",
                  borderColor: "#334155",
                  color: "#F8FAFC",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Bar dataKey="avgQueue" name="Avg Queue" fill="#38BDF8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="maxWaitSec" name="Max Wait (s)" fill="#F97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Controller Failure Statistics */}
      <div className="rounded-xl border border-[#334155] bg-[#172033] p-4">
        <h3 className="mb-3 text-sm font-semibold text-[#F8FAFC]">
          PLC Controller ACK / NACK / Timeout (%)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={CONTROLLER_STATS_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" stroke="#94A3B8" fontSize={11} />
              <YAxis stroke="#94A3B8" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B1120",
                  borderColor: "#334155",
                  color: "#F8FAFC",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Bar dataKey="ack" name="ACK %" fill="#22C55E" radius={[4, 4, 0, 0]} />
              <Bar dataKey="nack" name="NACK %" fill="#F97316" radius={[4, 4, 0, 0]} />
              <Bar dataKey="timeout" name="Timeout %" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
