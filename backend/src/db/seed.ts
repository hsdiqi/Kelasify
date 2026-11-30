import { Pool } from "pg";
import * as fs from "fs";
import * as path from "path";
import { env } from "../config";

const SEEDS_DIR = path.join(__dirname, "seeds");

async function main() {
  const pool = new Pool({ connectionString: env.databaseUrl });
  
  const seedFiles = fs.readdirSync(SEEDS_DIR).filter((f) => f.endsWith(".sql")).sort();
  
  for (const file of seedFiles) {
    const sql = fs.readFileSync(path.join(SEEDS_DIR, file), "utf-8");
    const client = await pool.connect();
    try {
      await client.query(sql);
      console.log(`Seed applied: ${file}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`Seed failed (may be idempotent conflict): ${file}. Error: ${message}`);
    } finally {
      client.release();
    }
  }
  await pool.end();
  console.log("Seeding complete.");
}
main().catch((err) => { console.error("FATAL SEED ERROR:", err); process.exit(1); });