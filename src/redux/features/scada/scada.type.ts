import type {
  AuditRecord,
  Direction,
  EventType,
  JunctionConfig,
  StressTestStep,
  TelemetryEvent,
  VehicleType,
} from "@/components/scada/types";

export interface CreateJunctionRequest {
  id: string;
  name: string;
  zone: string;
  greenDurationSec?: number;
  yellowDurationSec?: number;
  allRedDurationSec?: number;
}

export interface UpdateJunctionRequest {
  name?: string;
  zone?: string;
  greenDurationSec?: number;
  yellowDurationSec?: number;
  allRedDurationSec?: number;
  status?: "OPERATIONAL" | "DEGRADED" | "OFFLINE";
}

export interface DirectionCommandRequest {
  direction: Direction;
}

export interface AckControllerRequest {
  health: "ACKNOWLEDGED" | "NACK";
  message?: string;
}

export interface IngestTelemetryRequest {
  junctionId: string;
  vehicleId: string;
  vehicleType: VehicleType;
  direction: Direction;
  eventType: "VEHICLE_ARRIVED" | "VEHICLE_CLEARED";
}

export interface TelemetryQueryParams {
  vehicleType?: VehicleType;
  direction?: Direction;
  status?: TelemetryEvent["status"];
}

export interface AuditQueryParams {
  junctionId?: string;
  eventType?: EventType;
  result?: AuditRecord["result"];
}

export type {
  AuditRecord,
  JunctionConfig,
  StressTestStep,
  TelemetryEvent,
};
