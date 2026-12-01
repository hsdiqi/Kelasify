import { NextRequest, NextResponse } from "next/server";
import { register } from "@/modules/auth/auth.controller";

export async function POST(req: NextRequest): Promise<NextResponse> {
  return register(req);
}