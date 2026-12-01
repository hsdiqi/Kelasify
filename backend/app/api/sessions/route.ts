import { NextRequest, NextResponse } from "next/server";
import * as sessionController from "@/modules/tutor-session/tutor-session.controller";

export async function POST(req: NextRequest): Promise<NextResponse> {
  return sessionController.handleBookSession(req);
}
