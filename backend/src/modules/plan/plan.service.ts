import { findAllPlans, findPlanById } from "./plan.repository";
import { PlanResponse } from "./plan.dto";

export class PlanError extends Error {
  statusCode: number;
  code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

export async function getPlans(): Promise<PlanResponse[]> {
  return await findAllPlans();
}

export async function getPlanById(id: string): Promise<PlanResponse> {
  const plan = await findPlanById(id);
  if (!plan) {
    throw new PlanError(404, "PLAN_NOT_FOUND", "Paket tidak ditemukan");
  }
  return plan;
}
