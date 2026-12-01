import { NextResponse } from "next/server";
import * as planController from "@/modules/plan/plan.controller";

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }): Promise<NextResponse> {
  const { id } = await context.params;
  return planController.getPlanById(id);
}
