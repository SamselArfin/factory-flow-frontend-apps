import { baseApi } from "@/redux/hooks/baseApi";
import type {
  AckControllerRequest,
  AuditQueryParams,
  AuditRecord,
  CreateJunctionRequest,
  DirectionCommandRequest,
  IngestTelemetryRequest,
  JunctionConfig,
  StressTestStep,
  TelemetryEvent,
  TelemetryQueryParams,
  UpdateJunctionRequest,
} from "./scada.type";

export const scadaApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getJunctions: builder.query<JunctionConfig[], void>({
      query: () => ({
        url: "/junctions",
        method: "GET",
      }),
      providesTags: ["Junctions"],
    }),

    getJunctionById: builder.query<JunctionConfig, string>({
      query: (id) => ({
        url: `/junctions/${id}`,
        method: "GET",
      }),
      providesTags: ["Junctions"],
    }),

    createJunction: builder.mutation<JunctionConfig, CreateJunctionRequest>({
      query: (body) => ({
        url: "/junctions",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Junctions", "Audit"],
    }),

    updateJunction: builder.mutation<
      JunctionConfig,
      { id: string; body: UpdateJunctionRequest }
    >({
      query: ({ id, body }) => ({
        url: `/junctions/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Junctions", "Audit"],
    }),

    requestManualGreen: builder.mutation<
      JunctionConfig,
      { id: string; body: DirectionCommandRequest }
    >({
      query: ({ id, body }) => ({
        url: `/junctions/${id}/manual-green`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Junctions", "Audit"],
    }),

    returnToAutomatic: builder.mutation<JunctionConfig, string>({
      query: (id) => ({
        url: `/junctions/${id}/return-automatic`,
        method: "POST",
      }),
      invalidatesTags: ["Junctions", "Audit"],
    }),

    emergencyOverride: builder.mutation<
      JunctionConfig,
      { id: string; body: DirectionCommandRequest }
    >({
      query: ({ id, body }) => ({
        url: `/junctions/${id}/emergency-override`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Junctions", "Audit"],
    }),

    acknowledgeController: builder.mutation<
      JunctionConfig,
      { id: string; body: AckControllerRequest }
    >({
      query: ({ id, body }) => ({
        url: `/junctions/${id}/ack`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Junctions", "Audit"],
    }),

    getTelemetry: builder.query<TelemetryEvent[], TelemetryQueryParams | void>({
      query: (params) => ({
        url: "/telemetry",
        method: "GET",
        params: params ?? undefined,
      }),
      providesTags: ["Telemetry"],
    }),

    ingestTelemetry: builder.mutation<TelemetryEvent, IngestTelemetryRequest>({
      query: (body) => ({
        url: "/telemetry",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Telemetry", "Junctions", "Audit"],
    }),

    getAuditRecords: builder.query<AuditRecord[], AuditQueryParams | void>({
      query: (params) => ({
        url: "/audit",
        method: "GET",
        params: params ?? undefined,
      }),
      providesTags: ["Audit"],
    }),

    runStressTest: builder.mutation<StressTestStep[], string>({
      query: (junctionId) => ({
        url: `/stress-test/${junctionId}`,
        method: "POST",
      }),
      invalidatesTags: ["Junctions", "Telemetry", "Audit"],
    }),
  }),
});

export const {
  useGetJunctionsQuery,
  useGetJunctionByIdQuery,
  useCreateJunctionMutation,
  useUpdateJunctionMutation,
  useRequestManualGreenMutation,
  useReturnToAutomaticMutation,
  useEmergencyOverrideMutation,
  useAcknowledgeControllerMutation,
  useGetTelemetryQuery,
  useIngestTelemetryMutation,
  useGetAuditRecordsQuery,
  useRunStressTestMutation,
} = scadaApi;
