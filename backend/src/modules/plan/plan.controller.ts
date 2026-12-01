import { NextResponse } from "next/server";
import * as planService from "./plan.service";

export async function getAllPlans() {
  try {
    const plans = await planService.getPlans();
    return NextResponse.json(plans);
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: (error as { code?: string })?.code ?? "INTERNAL_ERROR",
          message: (error as Error)?.message ?? "Terjadi kesalahan server",
        },
      },
      { status: (error as { statusCode?: number })?.statusCode ?? 500 },
    );
  }
}

export async function getPlanById(id: string) {
  try {
    const plan = await planService.getPlanById(id);
    return NextResponse.json(plan);
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: (error as { code?: string })?.code ?? "INTERNAL_ERROR",
          message: (error as Error)?.message ?? "Terjadi kesalahan server",
        },
      },
      { status: (error as { statusCode?: number })?.statusCode ?? 500 },
    );
  }
}
