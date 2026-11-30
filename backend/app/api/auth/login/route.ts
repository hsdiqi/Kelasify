import { NextResponse } from "next/server";
import { login } from "@/modules/auth/auth.controller";

export async function POST(): Promise<NextResponse> {
  return login(request);
}