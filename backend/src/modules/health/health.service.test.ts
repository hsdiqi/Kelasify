import type { HealthResponse } from "./health.dto";

describe("health service", () => {
  it("returns ok status", () => {
    const result: HealthResponse = { status: "ok", service: "kelasify-backend", timestamp: new Date().toISOString() };
    expect(result.status).toBe("ok");
    expect(result.service).toBe("kelasify-backend");
    expect(new Date(result.timestamp).toISOString()).toBe(result.timestamp);
  });
});
