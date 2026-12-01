import { getPool } from "../../db/pool";
import { PlanRecord } from "./plan.dto";

export async function findAllPlans(): Promise<PlanRecord[]> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM plans WHERE active = true ORDER BY price ASC");
  return result.rows;
}

export async function findPlanById(id: string): Promise<PlanRecord | null> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM plans WHERE id = $1", [id]);
  return result.rows[0] || null;
}
