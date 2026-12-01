import {
  findPaymentById,
  findPaymentsBySubscriptionId,
  findPaymentByTransactionId,
  createPayment as createPaymentRecord,
  updatePaymentStatus,
} from "./payment.repository";
import { findSubscriptionById, updateSubscriptionStatus } from "../subscription/subscription.repository";
import { PaymentRecord, CreatePaymentInput } from "./payment.dto";

export class PaymentError extends Error {
  statusCode: number;
  code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

export async function createPayment(input: CreatePaymentInput & { provider?: string; transactionId?: string }): Promise<PaymentRecord> {
  const subscription = await findSubscriptionById(input.subscription_id);
  if (!subscription) {
    throw new PaymentError(404, "SUBSCRIPTION_NOT_FOUND", "Langganan tidak ditemukan");
  }

  const transactionId = input.transactionId || `txn-${Date.now()}`;

  const existing = await findPaymentByTransactionId(transactionId);
  if (existing) {
    // Idempotent
    return existing;
  }

  return await createPaymentRecord({
    subscription_id: input.subscription_id,
    amount: input.amount,
    currency: input.currency || "IDR",
    status: "pending",
    provider: input.provider || null,
    transaction_id: transactionId,
    paid_at: null,
  });
}

export async function getPaymentById(id: string): Promise<PaymentRecord> {
  const payment = await findPaymentById(id);
  if (!payment) {
    throw new PaymentError(404, "PAYMENT_NOT_FOUND", "Pembayaran tidak ditemukan");
  }
  return payment;
}

export async function getPaymentsBySubscription(subscriptionId: string): Promise<PaymentRecord[]> {
  return await findPaymentsBySubscriptionId(subscriptionId);
}

export async function handlePaymentCallback(payload: {
  transactionId: string;
  status: "success" | "failed";
  amount?: number;
}): Promise<PaymentRecord> {
  const payment = await findPaymentByTransactionId(payload.transactionId);
  if (!payment) {
    throw new PaymentError(404, "PAYMENT_NOT_FOUND", "Pembayaran tidak ditemukan");
  }

  const newStatus = payload.status === "success" ? "success" : "failed";
  const updated = await updatePaymentStatus(payment.id, newStatus, payment.transaction_id, newStatus === "success" ? new Date() : null);

  // If success, update subscription to active
  if (newStatus === "success") {
    const subscription = await findSubscriptionById(payment.subscription_id);
    if (subscription) {
      await updateSubscriptionStatus(payment.subscription_id, "active");
    }
  }

  return updated;
}
