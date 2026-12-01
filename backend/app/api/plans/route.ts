import { NextResponse } from "next/server";
import { getAllPlans } from "@/modules/plan/plan.controller";

export async function GET(): Promise<NextResponse> {
  return getAllPlans();
}
