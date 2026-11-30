import { NextResponse } from "next/server";
import { register } from "@/modules/auth/auth.controller";

export async function POST(): Promise<NextResponse> {
  return register(request);
}