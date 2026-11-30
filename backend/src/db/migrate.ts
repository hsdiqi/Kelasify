import { Pool } from "pg";
import * as fs from "fs";
import * as path from "path";
import { env } from "../config";

const MIGRATIONS_DIR = path.join(__dirname, "migrations");
const SCHEMA_MIGRATIONS_TABLE = "schema_migrations";

async function main() {
  const pool = new Pool({ connectionString: env.databaseUrl });
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ${SCHEMA_MIGRATIONS_TABLE} (
      id SERIAL PRIMARY KEY,
      filename TEXT UNIQUE NOT NULL,
      applied_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  
  const files = fs.readdirSync(MIGRATIONS_DIR).sort().filter((f) => f.endsWith(".sql"));
  const { rows } = await pool.query(`SELECT filename FROM ${SCHEMA_MIGRATIONS_TABLE}`);
  const applied = new Set(rows.map((r) => r.filename));
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    for (const file of files) {
      if (applied.has(file)) continue;
      const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, file), "utf-8");
      await client.query(sql);
      await client.query(`INSERT INTO ${SCHEMA_MIGRATIONS_TABLE} (filename) VALUES ($1)`, [file]);
    }
    await client.query("COMMIT");
    console.log(`Applied ${files.filter((f) => !applied.has(f)).length} migration(s).`);
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Migration failed and rolled back.", err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}
main().catch((err) => { console.error("FATAL ERROR:", err); process.exit(1); });