import { getPool } from "../../db/pool";
import { PaymentRecord } from "./payment.dto";

export async function findPaymentById(id: string): Promise<PaymentRecord | null> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM payments WHERE id = $1", [id]);
  return result.rows[0] || null;
}

export async function findPaymentsBySubscriptionId(subscriptionId: string): Promise<PaymentRecord[]> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM payments WHERE subscription_id = $1 ORDER BY created_at DESC", [subscriptionId]);
  return result.rows;
}

export async function findPaymentByTransactionId(transactionId: string): Promise<PaymentRecord | null> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM payments WHERE transaction_id = $1", [transactionId]);
  return result.rows[0] || null;
}

export async function createPayment(data: Omit<PaymentRecord, "id" | "created_at">): Promise<PaymentRecord> {
  const pool = getPool();
  const result = await pool.query(
    `INSERT INTO payments (id, subscription_id, amount, currency, status, provider, transaction_id, paid_at, created_at)
     VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, NOW())
     RETURNING *`,
    [data.subscription_id, data.amount, data.currency || "IDR", data.status, data.provider, data.transaction_id, data.paid_at]
  );
  return result.rows[0];
}

export async function updatePaymentStatus(id: string, status: string, transactionId: string | null, paidAt: Date | null): Promise<PaymentRecord> {
  const pool = getPool();
  const result = await pool.query(
    "UPDATE payments SET status = $1, transaction_id = $2, paid_at = $3 WHERE id = $4 RETURNING *",
    [status, transactionId, paidAt, id]
  );
  return result.rows[0];
}
