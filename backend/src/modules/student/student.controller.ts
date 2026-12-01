import { NextRequest, NextResponse } from "next/server";
import * as studentService from "./student.service";

export async function handleGetAllStudents() {
  try {
    const students = await studentService.getAllStudents();
    return NextResponse.json({ success: true, data: students });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "INTERNAL_ERROR", message: "Terjadi kesalahan server" } },
      { status: 500 }
    );
  }
}

export async function handleGetStudentById(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "id wajib diisi" } },
        { status: 400 }
      );
    }
    const student = await studentService.getStudentById(id);
    return NextResponse.json({ success: true, data: student });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "INTERNAL_ERROR", message: "Terjadi kesalahan server" } },
      { status: 500 }
    );
  }
}

export async function handleGetStudentByUserId(req: NextRequest) {
  try {
    const { userId } = await req.json();
    if (!userId) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "userId wajib diisi" } },
        { status: 400 }
      );
    }
    const student = await studentService.getStudentByUserId(userId);
    return NextResponse.json({ success: true, data: student });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "INTERNAL_ERROR", message: "Terjadi kesalahan server" } },
      { status: 500 }
    );
  }
}
