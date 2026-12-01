import { NextRequest, NextResponse } from "next/server";
import * as subscriptionController from "@/modules/subscription/subscription.controller";

export async function POST(req: NextRequest): Promise<NextResponse> {
  return subscriptionController.handleSubscribe(req);
}
