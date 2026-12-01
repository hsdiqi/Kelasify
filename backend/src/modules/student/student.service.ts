import { findAllStudents, findStudentById, findStudentByUserId } from "./student.repository";
import { StudentRecord } from "./student.dto";

export class StudentError extends Error {
  statusCode: number;
  code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

export async function getAllStudents(): Promise<StudentRecord[]> {
  return await findAllStudents();
}

export async function getStudentById(id: string): Promise<StudentRecord> {
  const student = await findStudentById(id);
  if (!student) {
    throw new StudentError(404, "STUDENT_NOT_FOUND", "Siswa tidak ditemukan");
  }
  return student;
}

export async function getStudentByUserId(userId: string): Promise<StudentRecord | null> {
  return await findStudentByUserId(userId);
}
