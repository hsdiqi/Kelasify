import { NextRequest, NextResponse } from "next/server";
import * as paymentService from "./payment.service";

type ErrorResponse = {
  code: string;
  message: string;
};

function normalizeError(err: unknown): ErrorResponse {
  if (err instanceof paymentService.PaymentError) {
    return { code: err.code, message: err.message };
  }
  if (err instanceof Error) {
    return { code: "INTERNAL_ERROR", message: err.message };
  }
  return { code: "INTERNAL_ERROR", message: "Terjadi kesalahan server" };
}

export async function handleCreatePayment(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json();
    if (!body.subscription_id || !body.amount) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "subscription_id dan amount wajib diisi" } },
        { status: 400 }
      );
    }
    const result = await paymentService.createPayment({
      subscription_id: body.subscription_id,
      amount: body.amount,
      currency: body.currency || "IDR",
      provider: body.provider,
      transactionId: body.transactionId,
    });
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const normalized = normalizeError(err);
    return NextResponse.json(
      { success: false, error: normalized },
      { status: (err as { statusCode?: number })?.statusCode ?? 500 }
    );
  }
}

export async function handleGetPayment(req: NextRequest, context: { params: Promise<{ id: string }> }): Promise<NextResponse> {
  const { id } = await context.params;
  try {
    const result = await paymentService.getPaymentById(id);
    return NextResponse.json(result);
  } catch (err) {
    const normalized = normalizeError(err);
    return NextResponse.json(
      { success: false, error: normalized },
      { status: (err as { statusCode?: number })?.statusCode ?? 500 }
    );
  }
}

export async function handleCallback(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json();
    if (!body.transactionId || !body.status) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "transactionId dan status wajib diisi" } },
        { status: 400 }
      );
    }
    const result = await paymentService.handlePaymentCallback({
      transactionId: body.transactionId,
      status: body.status,
      amount: body.amount,
    });
    return NextResponse.json(result);
  } catch (err) {
    const normalized = normalizeError(err);
    return NextResponse.json(
      { success: false, error: normalized },
      { status: (err as { statusCode?: number })?.statusCode ?? 500 }
    );
  }
}
