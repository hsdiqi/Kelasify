import { NextRequest, NextResponse } from "next/server";
import * as tutorService from "./tutor.service";

export async function handleGetAllTutors() {
  try {
    const tutors = await tutorService.getAllTutors();
    return NextResponse.json({ success: true, data: tutors });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "INTERNAL_ERROR", message: "Terjadi kesalahan server" } },
      { status: 500 }
    );
  }
}

export async function handleGetTutorById(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "id wajib diisi" } },
        { status: 400 }
      );
    }
    const tutor = await tutorService.getTutorById(id);
    return NextResponse.json({ success: true, data: tutor });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "INTERNAL_ERROR", message: "Terjadi kesalahan server" } },
      { status: 500 }
    );
  }
}

export async function handleGetTutorsBySubject(req: NextRequest) {
  try {
    const { subject } = await req.json();
    if (!subject) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "subject wajib diisi" } },
        { status: 400 }
      );
    }
    const tutors = await tutorService.getTutorsBySubject(subject);
    return NextResponse.json({ success: true, data: tutors });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "INTERNAL_ERROR", message: "Terjadi kesalahan server" } },
      { status: 500 }
    );
  }
}
