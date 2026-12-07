# Factory Floor Traffic & Bay Interlock System

Industrial IoT SCADA Operator Console for managing multi-junction factory floor traffic, vehicle priority scheduling, emergency preemption, and PLC controller interlocks.

---

## 1. Architecture & Concurrency Strategy

- **Frontend / Operator Console (`src/components/scada/`)**: React + TypeScript + Tailwind CSS SCADA dashboard with real-time state updates, multi-junction switching, operator simulation controls, concurrent stress test runner, and filterable audit history.
- **Domain Separation**:
  - Signal states (`desired` vs `actual`), operating modes (`AUTOMATIC`, `MANUAL`, `EMERGENCY`, `DEGRADED`, `FAIL_SAFE`), and safety invariants are modeled independently from UI components in `src/components/scada/types.ts`.
  - Clients submit intents (`MANUAL_GREEN_REQUEST`, `RETURN_TO_AUTOMATIC`, `EMERGENCY_PREEMPTION`) rather than raw signal writes.
- **Concurrency Strategy**:
  - Per-junction serialized command processing (actor/queue model) ensures events arriving milliseconds apart cannot interleave mid-transition.
  - Conflicting commands (e.g., `MANUAL_GREEN_REQUEST` during active `EMERGENCY` or `FAIL_SAFE`) are deterministically rejected and logged to the immutable audit trail.

---

## 2. Scheduling & State Machine

- **Hard Safety Invariants**:
  1. **No Conflicting Greens**: `NORTH+SOUTH` and `EAST+WEST` are never `GREEN` simultaneously.
  2. **Mandatory Clearance Sequence**: `GREEN -> YELLOW (5s) -> ALL_RED (2s) -> GREEN`. Direct `GREEN -> GREEN` transitions are forbidden.
  3. **Desired vs. Actual Tracking**: Controller `NACK`, `PENDING_ACK`, or `OFFLINE` transitions the junction to `DEGRADED` or `FAIL_SAFE`.
- **Deterministic Phase Scoring Formula**:
  $$\text{Score} = (Q_{\text{size}} \times 10) + P_{\text{vehicle}} + (W_{\text{max\_sec}} \times 0.5) + S_{\text{starvation}}$$
  where vehicle priority weights are `EMERGENCY (1000) > TRUCK (30) > FORKLIFT (20) > EMPLOYEE_VEHICLE (10)`, and starvation protection boosts phases waiting beyond threshold.

---

## 3. Crash Recovery Protocol

- **Persistence**: Junction mode, active phase, vehicle queues, and immutable audit logs are designed to persist in a relational store (PostgreSQL/SQLite).
- **Mid-Transition Recovery**: On restart, any junction found in `TRANSITION_YELLOW` or `TRANSITION_ALL_RED`—or with `desired_state !== actual_state`—immediately enters `ALL_RED` / `FAIL_SAFE` for the full clearance interval before resuming `AUTOMATIC` scheduling.

---

## 4. Assumptions / Questions / Requirement Issues

- **Manual Override Policy**: `MANUAL_GREEN_REQUEST` is rejected while `EMERGENCY` or `FAIL_SAFE` is active; `EMERGENCY` always preempts `MANUAL` mode.
- **Frontend Simulation Mode**: This repository implements the complete Operational Dashboard (`ScadaConsolePage` at `/dashboard`) with simulated PLC/telemetry state so evaluators can test all flows, concurrent stress tests, and error banners standalone.

---

## 5. Implementation Status & Next Steps

- **Completed**:
  - Live Intersection & Telemetry View (`desired` vs `actual` signals, queue counts, operating mode badges, controller health).
  - Operator Control & Simulation Panel (vehicle arrivals/clearances, emergency preemption, manual overrides, PLC ACK/NACK/OFFLINE simulation, 1-click Concurrent Stress Test).
  - Filterable Audit & Event History (filter by event type, direction, and operating mode, with detail drawer).
  - Dynamic Junction Management (switch between Junction A/B and create new junctions via form) + error/interlock banners.
- **Next Steps**:
  - Connect `ScadaConsolePage` to a live Node.js/Go/Python REST + WebSocket backend implementing `/api/telemetry/events`, `/api/junctions/:id/commands`, `/api/controller/ack`, and `/api/junctions/:id/history`.

---

## 6. AI / Tool Usage

- **AI Assistant**: Used for scaffolding SCADA UI components, enforcing TypeScript types, auditing safety invariants, and structuring documentation.
