import { NextRequest, NextResponse } from "next/server";
import * as subscriptionController from "@/modules/subscription/subscription.controller";

export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }): Promise<NextResponse> {
  const { id } = await context.params;
  return subscriptionController.handleCancel(req, id);
}
