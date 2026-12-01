import { NextRequest, NextResponse } from "next/server";
import * as studentController from "@/modules/student/student.controller";

export async function POST(req: NextRequest): Promise<NextResponse> {
  return studentController.handleGetStudentById(req);
}
