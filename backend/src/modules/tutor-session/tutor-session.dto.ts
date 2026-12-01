export interface SessionRecord {
  id: string;
  tutor_id: string;
  student_id: string;
  subscription_id: string | null;
  subject: string;
  scheduled_at: Date;
  duration_minutes: number;
  mode: "online" | "offline";
  status: "scheduled" | "completed" | "cancelled";
  meeting_provider: string | null;
  meeting_id: string | null;
  meeting_url: string | null;
  created_at: Date;
}

export type CreateSessionInput = Omit<SessionRecord, "id" | "created_at" | "status" | "meeting_provider" | "meeting_id" | "meeting_url">;

export type SessionResponse = SessionRecord;
