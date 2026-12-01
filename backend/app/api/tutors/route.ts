import { NextResponse } from "next/server";
import * as tutorController from "@/modules/tutor/tutor.controller";

export async function GET(): Promise<NextResponse> {
  return tutorController.handleGetAllTutors();
}
