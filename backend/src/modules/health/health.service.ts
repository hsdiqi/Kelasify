import type { HealthResponse } from "./health.dto";

export function getHealth(): HealthResponse {
  return {
    status: "ok",
    service: "kelasify-backend",
    timestamp: new Date().toISOString()
  };
}
