import { NextRequest, NextResponse } from "next/server";
import * as sessionController from "@/modules/tutor-session/tutor-session.controller";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }): Promise<NextResponse> {
  const { id } = await params;
  return sessionController.handleCreateMeeting(req, id);
}
