import {
  findSubscriptionByUserId,
  findSubscriptionById,
  createSubscription,
  updateSubscriptionStatus,
  renewSubscriptionById,
} from "./subscription.repository";
import { findPlanById } from "../plan/plan.repository";
import { SubscriptionRecord } from "./subscription.dto";

export class SubscriptionError extends Error {
  statusCode: number;
  code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

function computeExpiresAt(startedAt: Date, interval: string): Date {
  const date = new Date(startedAt.getTime());
  switch (interval) {
    case "Bulan":
      date.setMonth(date.getMonth() + 1);
      break;
    case "Semester":
      date.setMonth(date.getMonth() + 6);
      break;
    case "Tahun":
      date.setFullYear(date.getFullYear() + 1);
      break;
    default:
      date.setMonth(date.getMonth() + 1);
      break;
  }
  return date;
}

export async function subscribeUser(input: {
  user_id: string;
  plan_id: string;
}): Promise<SubscriptionRecord> {
  const plan = await findPlanById(input.plan_id);
  if (!plan) {
    throw new SubscriptionError(404, "PLAN_NOT_FOUND", "Paket tidak ditemukan");
  }
  if (!plan.active) {
    throw new SubscriptionError(400, "PLAN_INACTIVE", "Paket tidak aktif");
  }

  const now = new Date();
  const expiresAt = computeExpiresAt(now, plan.interval as string);

  return await createSubscription({
    user_id: input.user_id,
    plan_id: input.plan_id,
    status: "active",
    started_at: now,
    expires_at: expiresAt,
  });
}

export async function getActiveSubscription(userId: string): Promise<SubscriptionRecord | null> {
  const subs = await findSubscriptionByUserId(userId);
  const active = subs.find(
    (s) => s.status === "active" && new Date(s.expires_at) > new Date()
  );
  return active || null;
}

export async function cancelSubscription(subscriptionId: string): Promise<SubscriptionRecord> {
  const sub = await findSubscriptionById(subscriptionId);
  if (!sub) {
    throw new SubscriptionError(404, "SUBSCRIPTION_NOT_FOUND", "Langganan tidak ditemukan");
  }
  return await updateSubscriptionStatus(subscriptionId, "cancelled");
}

export async function renewSubscription(subscriptionId: string): Promise<SubscriptionRecord> {
  const sub = await findSubscriptionById(subscriptionId);
  if (!sub) {
    throw new SubscriptionError(404, "SUBSCRIPTION_NOT_FOUND", "Langganan tidak ditemukan");
  }

  const plan = await findPlanById(sub.plan_id);
  if (!plan) {
    throw new SubscriptionError(404, "PLAN_NOT_FOUND", "Paket tidak ditemukan");
  }

  const now = new Date();
  const expiresAt = computeExpiresAt(now, plan.interval as string);

  return await renewSubscriptionById(subscriptionId, expiresAt);
}
