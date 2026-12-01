import { getPool } from "../../db/pool";
import { SubscriptionRecord } from "./subscription.dto";

export async function findSubscriptionByUserId(userId: string): Promise<SubscriptionRecord[]> {
  const pool = getPool();
  const result = await pool.query(
    "SELECT * FROM subscriptions WHERE user_id = $1 ORDER BY created_at DESC",
    [userId]
  );
  return result.rows;
}

export async function findSubscriptionById(id: string): Promise<SubscriptionRecord | null> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM subscriptions WHERE id = $1", [id]);
  return result.rows[0] || null;
}

export async function createSubscription(data: Omit<SubscriptionRecord, "id" | "created_at">): Promise<SubscriptionRecord> {
  const pool = getPool();
  const result = await pool.query(
    `INSERT INTO subscriptions (id, user_id, plan_id, status, started_at, expires_at)
     VALUES (gen_random_uuid(), $1, $2, $3, $4, $5)
     RETURNING *`,
    [data.user_id, data.plan_id, data.status, data.started_at, data.expires_at]
  );
  return result.rows[0];
}

export async function updateSubscriptionStatus(id: string, status: string): Promise<SubscriptionRecord> {
  const pool = getPool();
  const result = await pool.query(
    "UPDATE subscriptions SET status = $1 WHERE id = $2 RETURNING *",
    [status, id]
  );
  return result.rows[0];
}

export async function renewSubscriptionById(
  id: string,
  expiresAt: Date
): Promise<SubscriptionRecord> {
  const pool = getPool();
  const result = await pool.query(
    "UPDATE subscriptions SET status = $1, expires_at = $2 WHERE id = $3 RETURNING *",
    ["active", expiresAt, id]
  );
  return result.rows[0];
}
