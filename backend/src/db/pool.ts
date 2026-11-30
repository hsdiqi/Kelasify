import { Pool } from "pg";
import { env } from "@/config";

let pool: Pool | null = null;

export function getPool(): Pool {
  if (!pool) {
    if (!env.databaseUrl) {
      throw new Error("DATABASE_URL is not set");
    }
    pool = new Pool({ connectionString: env.databaseUrl });
  }
  return pool;
}
