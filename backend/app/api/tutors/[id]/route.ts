import { NextRequest, NextResponse } from "next/server";
import * as tutorController from "@/modules/tutor/tutor.controller";

export async function POST(req: NextRequest): Promise<NextResponse> {
  return tutorController.handleGetTutorById(req);
}
