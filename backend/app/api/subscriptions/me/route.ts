import { NextRequest, NextResponse } from "next/server";
import { handleGetActiveSubscription } from "@/modules/subscription/subscription.controller";

export async function GET(req: NextRequest): Promise<NextResponse> {
  return handleGetActiveSubscription(req);
}
