import { getPool } from "../../db/pool";
import { TutorRecord } from "./tutor.dto";

export async function findAllTutors(): Promise<TutorRecord[]> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM tutors ORDER BY hourly_rate ASC");
  return result.rows;
}

export async function findTutorById(id: string): Promise<TutorRecord | null> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM tutors WHERE id = $1", [id]);
  return result.rows[0] || null;
}

export async function findTutorsBySubject(subject: string): Promise<TutorRecord[]> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM tutors WHERE subject = $1 ORDER BY hourly_rate ASC", [subject]);
  return result.rows;
}
