import { NextRequest, NextResponse } from "next/server";
import {
  register as registerService,
  login as loginService,
  logout as logoutService,
  me as meService,
  AuthError,
} from "@/modules/auth/auth.service";
import type { RegisterInput, LoginInput } from "@/modules/auth/auth.dto";

function toErrorResponse(err: unknown): NextResponse {
  if (err instanceof AuthError) {
    return NextResponse.json(
      { success: false, error: { code: err.code, message: err.message } },
      { status: err.statusCode },
    );
  }
  return NextResponse.json(
    {
      success: false,
      error: { code: "INTERNAL_ERROR", message: "Terjadi kesalahan server" },
    },
    { status: 500 },
  );
}

export async function register(request: NextRequest): Promise<NextResponse> {
  try {
    const body: RegisterInput = (await request
      .json()
      .catch(() => ({}))) as RegisterInput;
    const result = await registerService(body);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    return toErrorResponse(err);
  }
}

export async function login(request: NextRequest): Promise<NextResponse> {
  try {
    const body: LoginInput = (await request
      .json()
      .catch(() => ({}))) as LoginInput;
    const result = await loginService(body);
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    return toErrorResponse(err);
  }
}

export async function logout(): Promise<NextResponse> {
  try {
    await logoutService();
    return NextResponse.json({ message: "Logout berhasil" }, { status: 200 });
  } catch (err) {
    return toErrorResponse(err);
  }
}

export async function me(request: NextRequest): Promise<NextResponse> {
  try {
    const authHeader = request.headers.get("authorization") ?? "";
    const [scheme, token] = authHeader.split(" ");
    if (scheme !== "Bearer" || !token) {
      throw new AuthError(
        401,
        "UNAUTHORIZED",
        "Authorization header wajib Bearer token",
      );
    }
    const user = await meService(token);
    return NextResponse.json(user);
  } catch (err) {
    return toErrorResponse(err);
  }
}
