import { NextResponse } from "next/server";
import * as studentController from "@/modules/student/student.controller";

export async function GET(): Promise<NextResponse> {
  return studentController.handleGetAllStudents();
}
