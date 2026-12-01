export interface TutorRecord {
  id: string;
  user_id: string;
  subject: string;
  hourly_rate: string | number;
  created_at: Date;
}

export type TutorResponse = TutorRecord;
export type CreateTutorInput = Omit<TutorRecord, "id" | "created_at">;
