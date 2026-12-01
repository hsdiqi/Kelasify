import { NextRequest, NextResponse } from "next/server";
import { me } from "@/modules/auth/auth.controller";

export async function GET(req: NextRequest): Promise<NextResponse> {
  return me(req);
}