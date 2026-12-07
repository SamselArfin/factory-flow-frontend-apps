import {
  AuditRecord,
  JunctionConfig,
  TelemetryEvent,
} from "./types";

export const INITIAL_JUNCTIONS: JunctionConfig[] = [
  {
    id: "JCT-A",
    name: "Junction A — Bay 4 Assembly",
    zone: "Sector 1 · Heavy Manufacturing",
    directions: ["NORTH", "SOUTH", "EAST", "WEST"],
    greenDurationSec: 25,
    yellowDurationSec: 5,
    allRedDurationSec: 2,
    status: "OPERATIONAL",
    operatingMode: "AUTOMATIC",
    controllerHealth: "ACKNOWLEDGED",
    lastAckMessage: "PLC-04A: PHASE_NS_GREEN_LOCKED (SEQ #4821)",
    lastSync: "14:58:42.104",
    activePhase: "NS_GREEN",
    transitionCountdownSec: 18,
    signals: {
      NORTH: {
        desired: "GREEN",
        actual: "GREEN",
        queue: [
          { id: "TRK-402", type: "TRUCK", direction: "NORTH", arrivedAt: "14:58:12", waitSeconds: 14 },
          { id: "FLK-118", type: "FORKLIFT", direction: "NORTH", arrivedAt: "14:58:24", waitSeconds: 8 },
        ],
      },
      SOUTH: {
        desired: "GREEN",
        actual: "GREEN",
        queue: [
          { id: "EMP-901", type: "EMPLOYEE_VEHICLE", direction: "SOUTH", arrivedAt: "14:58:19", waitSeconds: 11 },
        ],
      },
      EAST: {
        desired: "RED",
        actual: "RED",
        queue: [
          { id: "TRK-309", type: "TRUCK", direction: "EAST", arrivedAt: "14:57:55", waitSeconds: 28 },
          { id: "FLK-204", type: "FORKLIFT", direction: "EAST", arrivedAt: "14:58:05", waitSeconds: 21 },
          { id: "EMP-512", type: "EMPLOYEE_VEHICLE", direction: "EAST", arrivedAt: "14:58:31", waitSeconds: 5 },
        ],
      },
      WEST: {
        desired: "RED",
        actual: "RED",
        queue: [
          { id: "FLK-089", type: "FORKLIFT", direction: "WEST", arrivedAt: "14:58:01", waitSeconds: 24 },
        ],
      },
    },
  },
  {
    id: "JCT-B",
    name: "Junction B — Logistics Gate",
    zone: "Sector 2 · Inbound/Outbound Freight",
    directions: ["NORTH", "SOUTH", "EAST", "WEST"],
    greenDurationSec: 30,
    yellowDurationSec: 5,
    allRedDurationSec: 2,
    status: "DEGRADED",
    operatingMode: "DEGRADED",
    controllerHealth: "PENDING_ACK",
    lastAckMessage: "PLC-07B: AWAITING_INTERLOCK_VERIFY (SEQ #1904)",
    lastSync: "14:58:39.880",
    activePhase: "EW_GREEN",
    transitionCountdownSec: 4,
    signals: {
      NORTH: {
        desired: "RED",
        actual: "RED",
        queue: [
          { id: "TRK-881", type: "TRUCK", direction: "NORTH", arrivedAt: "14:57:40", waitSeconds: 41 },
        ],
      },
      SOUTH: {
        desired: "RED",
        actual: "RED",
        queue: [],
      },
      EAST: {
        desired: "GREEN",
        actual: "YELLOW",
        queue: [
          { id: "AMB-001", type: "EMERGENCY", direction: "EAST", arrivedAt: "14:58:35", waitSeconds: 3 },
          { id: "TRK-552", type: "TRUCK", direction: "EAST", arrivedAt: "14:58:10", waitSeconds: 19 },
        ],
      },
      WEST: {
        desired: "GREEN",
        actual: "GREEN",
        queue: [
          { id: "FLK-331", type: "FORKLIFT", direction: "WEST", arrivedAt: "14:58:22", waitSeconds: 9 },
        ],
      },
    },
  },
  {
    id: "JCT-C",
    name: "Junction C — Cold Storage Dock",
    zone: "Sector 3 · Automated AGV Corridor",
    directions: ["NORTH", "SOUTH", "EAST", "WEST"],
    greenDurationSec: 20,
    yellowDurationSec: 5,
    allRedDurationSec: 2,
    status: "OPERATIONAL",
    operatingMode: "AUTOMATIC",
    controllerHealth: "ONLINE",
    lastAckMessage: "PLC-12C: HEARTBEAT_OK (SEQ #7732)",
    lastSync: "14:58:43.002",
    activePhase: "NS_GREEN",
    transitionCountdownSec: 12,
    signals: {
      NORTH: {
        desired: "GREEN",
        actual: "GREEN",
        queue: [
          { id: "FLK-710", type: "FORKLIFT", direction: "NORTH", arrivedAt: "14:58:29", waitSeconds: 6 },
        ],
      },
      SOUTH: {
        desired: "GREEN",
        actual: "GREEN",
        queue: [],
      },
      EAST: {
        desired: "RED",
        actual: "RED",
        queue: [
          { id: "TRK-104", type: "TRUCK", direction: "EAST", arrivedAt: "14:58:15", waitSeconds: 17 },
        ],
      },
      WEST: {
        desired: "RED",
        actual: "RED",
        queue: [],
      },
    },
  },
];

export const INITIAL_TELEMETRY: TelemetryEvent[] = [
  {
    id: "EVT-9841",
    vehicleId: "TRK-402",
    vehicleType: "TRUCK",
    direction: "NORTH",
    eventType: "VEHICLE_ARRIVED",
    sequenceNumber: 4821,
    timestamp: "14:58:41.210",
    status: "PROCESSED",
  },
  {
    id: "EVT-9840",
    vehicleId: "FLK-118",
    vehicleType: "FORKLIFT",
    direction: "NORTH",
    eventType: "VEHICLE_ARRIVED",
    sequenceNumber: 4820,
    timestamp: "14:58:38.904",
    status: "PROCESSED",
  },
  {
    id: "EVT-9839",
    vehicleId: "EMP-512",
    vehicleType: "EMPLOYEE_VEHICLE",
    direction: "EAST",
    eventType: "VEHICLE_ARRIVED",
    sequenceNumber: 4819,
    timestamp: "14:58:31.445",
    status: "QUEUED",
  },
  {
    id: "EVT-9838",
    vehicleId: "TRK-299",
    vehicleType: "TRUCK",
    direction: "SOUTH",
    eventType: "VEHICLE_CLEARED",
    sequenceNumber: 4818,
    timestamp: "14:58:25.112",
    status: "PROCESSED",
  },
  {
    id: "EVT-9837",
    vehicleId: "AMB-001",
    vehicleType: "EMERGENCY",
    direction: "EAST",
    eventType: "VEHICLE_ARRIVED",
    sequenceNumber: 4817,
    timestamp: "14:58:19.008",
    status: "PROCESSED",
  },
];

export const INITIAL_AUDIT_RECORDS: AuditRecord[] = [
  {
    id: "AUD-5012",
    timestamp: "2026-12-06 14:58:41",
    eventType: "VEHICLE_ARRIVED",
    junctionId: "JCT-A",
    junctionName: "Junction A — Bay 4 Assembly",
    direction: "NORTH",
    vehicleType: "TRUCK",
    operatingMode: "AUTOMATIC",
    desiredState: "NS: GREEN / EW: RED",
    actualState: "NS: GREEN / EW: RED",
    result: "ACCEPTED",
    details: "Loop sensor N-02 triggered. Vehicle TRK-402 queued in Northbound lane.",
  },
  {
    id: "AUD-5011",
    timestamp: "2026-12-06 14:56:12",
    eventType: "EMERGENCY_OVERRIDE",
    junctionId: "JCT-B",
    junctionName: "Junction B — Logistics Gate",
    direction: "EAST",
    vehicleType: "EMERGENCY",
    operatingMode: "EMERGENCY",
    desiredState: "EW: GREEN / NS: RED",
    actualState: "EW: YELLOW / NS: RED",
    result: "SAFE_FALLBACK",
    details: "Emergency preemption requested for AMB-001. Enforcing 5s YELLOW + 2s ALL_RED interlock before Eastbound GREEN.",
  },
  {
    id: "AUD-5010",
    timestamp: "2026-12-06 14:51:04",
    eventType: "MANUAL_GREEN_REQUEST",
    junctionId: "JCT-A",
    junctionName: "Junction A — Bay 4 Assembly",
    direction: "EAST",
    vehicleType: "SYSTEM",
    operatingMode: "MANUAL",
    desiredState: "EW: GREEN / NS: RED",
    actualState: "NS: GREEN / EW: RED",
    result: "REJECTED",
    details: "Rejected: Conflicting Northbound phase active. Transition sequence required.",
  },
  {
    id: "AUD-5009",
    timestamp: "2026-12-06 14:45:33",
    eventType: "CONTROLLER_ACK",
    junctionId: "JCT-A",
    junctionName: "Junction A — Bay 4 Assembly",
    direction: "ALL",
    vehicleType: "SYSTEM",
    operatingMode: "AUTOMATIC",
    desiredState: "NS: GREEN / EW: RED",
    actualState: "NS: GREEN / EW: RED",
    result: "ACCEPTED",
    details: "PLC-04A acknowledged phase lock within 42ms.",
  },
  {
    id: "AUD-5008",
    timestamp: "2026-12-06 14:38:19",
    eventType: "VEHICLE_CLEARED",
    junctionId: "JCT-C",
    junctionName: "Junction C — Cold Storage Dock",
    direction: "SOUTH",
    vehicleType: "FORKLIFT",
    operatingMode: "AUTOMATIC",
    desiredState: "NS: GREEN / EW: RED",
    actualState: "NS: GREEN / EW: RED",
    result: "ACCEPTED",
    details: "Forklift FLK-704 cleared Southbound optical gate.",
  },
];

export const TRAFFIC_VOLUME_DATA = [
  { time: "08:00", trucks: 14, forklifts: 28, employees: 42, emergency: 0 },
  { time: "09:00", trucks: 22, forklifts: 35, employees: 18, emergency: 1 },
  { time: "10:00", trucks: 19, forklifts: 41, employees: 12, emergency: 0 },
  { time: "11:00", trucks: 26, forklifts: 38, employees: 15, emergency: 0 },
  { time: "12:00", trucks: 18, forklifts: 24, employees: 36, emergency: 1 },
  { time: "13:00", trucks: 29, forklifts: 44, employees: 20, emergency: 0 },
  { time: "14:00", trucks: 31, forklifts: 47, employees: 14, emergency: 2 },
];

export const VEHICLE_DISTRIBUTION_DATA = [
  { name: "Forklifts", value: 257, color: "#38BDF8" },
  { name: "Trucks", value: 159, color: "#FACC15" },
  { name: "Employee Vehicles", value: 157, color: "#22C55E" },
  { name: "Emergency", value: 4, color: "#EF4444" },
];

export const QUEUE_BY_DIRECTION_DATA = [
  { direction: "NORTH", avgQueue: 3.4, maxWaitSec: 28 },
  { direction: "SOUTH", avgQueue: 2.1, maxWaitSec: 19 },
  { direction: "EAST", avgQueue: 4.8, maxWaitSec: 41 },
  { direction: "WEST", avgQueue: 1.9, maxWaitSec: 16 },
];

export const CONTROLLER_STATS_DATA = [
  { day: "Mon", ack: 99.2, nack: 0.5, timeout: 0.3 },
  { day: "Tue", ack: 98.7, nack: 0.9, timeout: 0.4 },
  { day: "Wed", ack: 99.8, nack: 0.2, timeout: 0.0 },
  { day: "Thu", ack: 97.4, nack: 1.8, timeout: 0.8 },
  { day: "Fri", ack: 99.1, nack: 0.6, timeout: 0.3 },
];
