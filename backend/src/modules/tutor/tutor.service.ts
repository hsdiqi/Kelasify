import { findAllTutors, findTutorById, findTutorsBySubject } from "./tutor.repository";
import { TutorRecord } from "./tutor.dto";

export class TutorError extends Error {
  statusCode: number;
  code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

export async function getAllTutors(): Promise<TutorRecord[]> {
  return await findAllTutors();
}

export async function getTutorById(id: string): Promise<TutorRecord> {
  const tutor = await findTutorById(id);
  if (!tutor) {
    throw new TutorError(404, "TUTOR_NOT_FOUND", "Tutor tidak ditemukan");
  }
  return tutor;
}

export async function getTutorsBySubject(subject: string): Promise<TutorRecord[]> {
  const tutors = await findTutorsBySubject(subject);
  if (tutors.length === 0) {
    throw new TutorError(404, "TUTOR_NOT_FOUND", "Tutor dengan mata pelajaran ini tidak ditemukan");
  }
  return tutors;
}
