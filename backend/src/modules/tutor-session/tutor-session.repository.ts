import { getPool } from "../../db/pool";
import { SessionRecord } from "./tutor-session.dto";

export async function findSessionById(id: string): Promise<SessionRecord | null> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM sessions WHERE id = $1", [id]);
  return result.rows[0] || null;
}

export async function findSessionsByTutorId(tutorId: string): Promise<SessionRecord[]> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM sessions WHERE tutor_id = $1 ORDER BY scheduled_at DESC", [tutorId]);
  return result.rows;
}

export async function findSessionsByStudentId(studentId: string): Promise<SessionRecord[]> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM sessions WHERE student_id = $1 ORDER BY scheduled_at DESC", [studentId]);
  return result.rows;
}

export async function findSessionsBySubscriptionId(subscriptionId: string): Promise<SessionRecord[]> {
  const pool = getPool();
  const result = await pool.query("SELECT * FROM sessions WHERE subscription_id = $1 ORDER BY scheduled_at DESC", [subscriptionId]);
  return result.rows;
}

export async function findActiveSessionsByStudentId(studentId: string): Promise<SessionRecord[]> {
  const pool = getPool();
  const result = await pool.query(
    "SELECT * FROM sessions WHERE student_id = $1 AND status = 'scheduled' AND scheduled_at > NOW() ORDER BY scheduled_at ASC",
    [studentId]
  );
  return result.rows;
}

export async function createSession(data: Omit<SessionRecord, "id" | "created_at">): Promise<SessionRecord> {
  const pool = getPool();
  const result = await pool.query(
    `INSERT INTO sessions (id, tutor_id, student_id, subscription_id, subject, scheduled_at, duration_minutes, mode, status, meeting_provider, meeting_id, meeting_url, created_at)
     VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW())
     RETURNING *`,
    [data.tutor_id, data.student_id, data.subscription_id, data.subject, data.scheduled_at, data.duration_minutes, data.mode, data.status, data.meeting_provider, data.meeting_id, data.meeting_url]
  );
  return result.rows[0];
}

export async function updateSessionStatus(id: string, status: string): Promise<SessionRecord> {
  const pool = getPool();
  const result = await pool.query(
    "UPDATE sessions SET status = $1 WHERE id = $2 RETURNING *",
    [status, id]
  );
  return result.rows[0];
}

export async function updateSessionMeetingDetails(id: string, provider: string, meetingId: string, meetingUrl: string): Promise<SessionRecord> {
  const pool = getPool();
  const result = await pool.query(
    "UPDATE sessions SET meeting_provider = $1, meeting_id = $2, meeting_url = $3 WHERE id = $4 RETURNING *",
    [provider, meetingId, meetingUrl, id]
  );
  return result.rows[0];
}
