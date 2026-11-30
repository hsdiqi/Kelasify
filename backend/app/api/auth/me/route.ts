import { NextResponse } from "next/server";
import { me } from "@/modules/auth/auth.controller";

export async function GET(request: Request): Promise<NextResponse> {
  return me(request);
}