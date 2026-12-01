import { getPool } from "../../db/pool";
import { StudentRecord } from "./student.dto";

export async function findAllStudents(): Promise<StudentRecord[]> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM students ORDER BY grade ASC");
  return result.rows;
}

export async function findStudentById(id: string): Promise<StudentRecord | null> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM students WHERE id = $1", [id]);
  return result.rows[0] || null;
}

export async function findStudentByUserId(userId: string): Promise<StudentRecord | null> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM students WHERE user_id = $1", [userId]);
  return result.rows[0] || null;
}
