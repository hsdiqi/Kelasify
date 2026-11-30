import { healthController } from "@/modules/health/health.controller";

export async function GET(): Promise<Response> {
  return healthController();
}
