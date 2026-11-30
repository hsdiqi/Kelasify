import { getPool } from "@/db/pool";

export type UserRecord = {
  id: string;
  email: string;
  passwordHash: string;
  role: string;
  name: string;
};

export async function findUserByEmail(
  email: string,
): Promise<UserRecord | null> {
  const pool = getPool();
  const result = await pool.query<UserRecord>(
    `SELECT id, email, password_hash AS "passwordHash", role, name FROM users WHERE email = $1`,
    [email],
  );
  return result.rows[0] ?? null;
}

export async function findUserById(id: string): Promise<UserRecord | null> {
  const pool = getPool();
  const result = await pool.query<UserRecord>(
    `SELECT id, email, password_hash AS "passwordHash", role, name FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function createUser(input: {
  id: string;
  email: string;
  passwordHash: string;
  role: string;
  name: string;
}): Promise<UserRecord> {
  const pool = getPool();
  const result = await pool.query<UserRecord>(
    `INSERT INTO users (id, email, password_hash, role, name)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, email, password_hash AS "passwordHash", role, name`,
    [input.id, input.email, input.passwordHash, input.role, input.name],
  );
  return result.rows[0];
}
