import { NextRequest, NextResponse } from "next/server";
import * as subscriptionService from "./subscription.service";

type ErrorResponse = {
  code: string;
  message: string;
};

function normalizeError(err: unknown): ErrorResponse {
  if (err instanceof subscriptionService.SubscriptionError) {
    return { code: err.code, message: err.message };
  }
  if (err instanceof Error) {
    return { code: "INTERNAL_ERROR", message: err.message };
  }
  return { code: "INTERNAL_ERROR", message: "Terjadi kesalahan server" };
}

export async function handleSubscribe(req: NextRequest) {
  try {
    const { user_id, plan_id } = await req.json();
    if (!user_id || !plan_id) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "user_id dan plan_id wajib diisi" } },
        { status: 400 }
      );
    }
    const result = await subscriptionService.subscribeUser({ user_id, plan_id });
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const normalized = normalizeError(err);
    return NextResponse.json(
      { success: false, error: normalized },
      { status: 500 }
    );
  }
}

export async function handleGetActiveSubscription(req: NextRequest) {
  try {
    const userId = req.headers.get("x-user-id") || "user-default";
    const result = await subscriptionService.getActiveSubscription(userId);
    return NextResponse.json(result);
  } catch (err) {
    const normalized = normalizeError(err);
    return NextResponse.json(
      { success: false, error: normalized },
      { status: 500 }
    );
  }
}

export async function handleCancel(req: NextRequest, subscriptionIdFromParam?: string) {
  try {
    let subscriptionId = subscriptionIdFromParam;
    if (!subscriptionId) {
      const body = await req.json();
      subscriptionId = body.subscriptionId as string | undefined;
    }
    if (!subscriptionId) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "subscriptionId required" } },
        { status: 400 }
      );
    }
    const result = await subscriptionService.cancelSubscription(subscriptionId);
    return NextResponse.json(result);
  } catch (err) {
    const normalized = normalizeError(err);
    return NextResponse.json(
      { success: false, error: normalized },
      { status: (err as { statusCode?: number })?.statusCode ?? 500 }
    );
  }
}

export async function handleRenew(req: NextRequest) {
  try {
    const { subscriptionId } = await req.json();
    if (!subscriptionId) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "subscriptionId required" } },
        { status: 400 }
      );
    }
    const result = await subscriptionService.renewSubscription(subscriptionId);
    return NextResponse.json(result);
  } catch (err) {
    const normalized = normalizeError(err);
    return NextResponse.json(
      { success: false, error: normalized },
      { status: 500 }
    );
  }
}
