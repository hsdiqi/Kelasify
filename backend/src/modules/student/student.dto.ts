export interface StudentRecord {
  id: string;
  user_id: string;
  school: string;
  grade: string;
  created_at: Date;
}

export type StudentResponse = StudentRecord;
export type CreateStudentInput = Omit<StudentRecord, "id" | "created_at">;
