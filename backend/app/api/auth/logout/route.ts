import { NextResponse } from "next/server";
import { logout } from "@/modules/auth/auth.controller";

export async function POST(): Promise<NextResponse> {
  return logout();
}