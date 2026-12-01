import { NextRequest, NextResponse } from "next/server";
import { login } from "@/modules/auth/auth.controller";

export async function POST(req: NextRequest): Promise<NextResponse> {
  return login(req);
}