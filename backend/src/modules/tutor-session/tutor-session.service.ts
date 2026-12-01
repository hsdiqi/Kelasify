import { findTutorById } from "../tutor/tutor.repository";
import { findStudentById } from "../student/student.repository";
import { findSubscriptionByUserId, findSubscriptionById } from "../subscription/subscription.repository";
import { SessionRecord } from "./tutor-session.dto";
import { createSession, updateSessionStatus, findActiveSessionsByStudentId, updateSessionMeetingDetails } from "./tutor-session.repository";

export class SessionError extends Error {
  statusCode: number;
  code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

async function validateTutorExists(tutorId: string): Promise<void> {
  const tutor = await findTutorById(tutorId);
  if (!tutor) {
    throw new SessionError(404, "TUTOR_NOT_FOUND", "Tutor tidak ditemukan");
  }
}

async function validateStudentExists(studentId: string): Promise<void> {
  const student = await findStudentById(studentId);
  if (!student) {
    throw new SessionError(404, "STUDENT_NOT_FOUND", "Siswa tidak ditemukan");
  }
}

async function validateSubscriptionActive(subscriptionId: string | null, studentId: string): Promise<void> {
  if (!subscriptionId) {
    const subs = await findSubscriptionByUserId(studentId);
    const active = subs.find((s) => s.status === "active" && new Date(s.expires_at) > new Date());
    if (!active) {
      throw new SessionError(400, "NO_ACTIVE_SUBSCRIPTION", "Siswa tidak memiliki langganan aktif");
    }
  } else {
    const sub = await findSubscriptionById(subscriptionId);
    if (!sub) {
      throw new SessionError(404, "SUBSCRIPTION_NOT_FOUND", "Langganan tidak ditemukan");
    }
    if (sub.status !== "active") {
      throw new SessionError(400, "SUBSCRIPTION_INACTIVE", "Langganan tidak aktif");
    }
    if (new Date(sub.expires_at) <= new Date()) {
      throw new SessionError(400, "SUBSCRIPTION_EXPIRED", "Langganan sudah expired");
    }
  }
}

export async function bookSession(input: {
  tutor_id: string;
  student_id: string;
  subscription_id: string | null;
  subject: string;
  scheduled_at: Date;
  duration_minutes?: number;
  mode: "online" | "offline";
}): Promise<SessionRecord> {
  await validateTutorExists(input.tutor_id);
  await validateStudentExists(input.student_id);
  await validateSubscriptionActive(input.subscription_id, input.student_id);

  const duration = input.duration_minutes ?? 60;
  return await createSession({
    tutor_id: input.tutor_id,
    student_id: input.student_id,
    subscription_id: input.subscription_id,
    subject: input.subject,
    scheduled_at: input.scheduled_at,
    duration_minutes: duration,
    mode: input.mode,
    status: "scheduled",
    meeting_provider: null,
    meeting_id: null,
    meeting_url: null,
  });
}

export async function cancelSession(subscriptionId: string): Promise<SessionRecord> {
  const sub = await findSubscriptionById(subscriptionId);
  if (!sub) {
    throw new SessionError(404, "SUBSCRIPTION_NOT_FOUND", "Langganan tidak ditemukan");
  }
  return await updateSessionStatus(subscriptionId, "cancelled");
}

export async function completeSession(subscriptionId: string): Promise<SessionRecord> {
  const sub = await findSubscriptionById(subscriptionId);
  if (!sub) {
    throw new SessionError(404, "SUBSCRIPTION_NOT_FOUND", "Langganan tidak ditemukan");
  }
  return await updateSessionStatus(subscriptionId, "completed");
}

export async function getActiveSessionsByStudent(studentId: string): Promise<SessionRecord[]> {
  return await findActiveSessionsByStudentId(studentId);
}

export { createSession, updateSessionStatus, findActiveSessionsByStudentId, updateSessionMeetingDetails } from "./tutor-session.repository";

export async function createMeeting(sessionId: string, provider: "google-meet" | "zoom"): Promise<SessionRecord> {
  // Logic to call Google Meet / Zoom API would go here.
  // For now, we simulate by generating a mock meeting ID and URL.
  const meetingId = `mock-${provider}-${Math.random().toString(36).substring(7)}`;
  const meetingUrl = `https://${provider}.example.com/${meetingId}`;

  const session = await updateSessionMeetingDetails(sessionId, provider, meetingId, meetingUrl);
  if (!session) {
    throw new SessionError(404, "SESSION_NOT_FOUND", "Sesi tidak ditemukan");
  }
  return session;
}
