import { NextRequest, NextResponse } from "next/server";
import * as sessionService from "./tutor-session.service";
import { findSessionsByTutorId, findSessionsByStudentId } from "./tutor-session.repository";

export async function handleBookSession(req: NextRequest): Promise<NextResponse> {
  try {
    const {
      tutor_id,
      student_id,
      subscription_id,
      subject,
      scheduled_at,
      duration_minutes,
      mode,
    } = await req.json();

    if (!tutor_id || !student_id || !subject || !scheduled_at) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "Field wajib diisi: tutor_id, student_id, subject, scheduled_at" } },
        { status: 400 }
      );
    }

    const result = await sessionService.bookSession({
      tutor_id,
      student_id,
      subscription_id: subscription_id || null,
      subject,
      scheduled_at: new Date(scheduled_at),
      duration_minutes: duration_minutes ?? 60,
      mode: mode || "online",
    });

    return NextResponse.json({ success: true, data: result }, { status: 201 });
  } catch (err) {
    const code = err instanceof Error ? (err as { code?: string }).code ?? "INTERNAL_ERROR" : "INTERNAL_ERROR";
    const message = err instanceof Error ? err.message : "Terjadi kesalahan server";
    const statusCode = err instanceof Error ? (err as { statusCode?: number }).statusCode ?? 500 : 500;
    return NextResponse.json(
      { success: false, error: { code, message } },
      { status: statusCode }
    );
  }
}

export async function handleCancelSession(req: NextRequest): Promise<NextResponse> {
  try {
    const { subscriptionId } = await req.json();
    if (!subscriptionId) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "subscriptionId wajib diisi" } },
        { status: 400 }
      );
    }
    const result = await sessionService.cancelSession(subscriptionId);
    return NextResponse.json({ success: true, data: result });
  } catch (err) {
    const code = err instanceof Error ? (err as { code?: string }).code ?? "INTERNAL_ERROR" : "INTERNAL_ERROR";
    const message = err instanceof Error ? err.message : "Terjadi kesalahan server";
    const statusCode = err instanceof Error ? (err as { statusCode?: number }).statusCode ?? 500 : 500;
    return NextResponse.json(
      { success: false, error: { code, message } },
      { status: statusCode }
    );
  }
}

export async function handleCompleteSession(req: NextRequest): Promise<NextResponse> {
  try {
    const { subscriptionId } = await req.json();
    if (!subscriptionId) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "subscriptionId wajib diisi" } },
        { status: 400 }
      );
    }
    const result = await sessionService.completeSession(subscriptionId);
    return NextResponse.json({ success: true, data: result });
  } catch (err) {
    const code = err instanceof Error ? (err as { code?: string }).code ?? "INTERNAL_ERROR" : "INTERNAL_ERROR";
    const message = err instanceof Error ? err.message : "Terjadi kesalahan server";
    const statusCode = err instanceof Error ? (err as { statusCode?: number }).statusCode ?? 500 : 500;
    return NextResponse.json(
      { success: false, error: { code, message } },
      { status: statusCode }
    );
  }
}

export async function handleGetActiveSessions(req: NextRequest): Promise<NextResponse> {
  try {
    const { studentId } = await req.json();
    if (!studentId) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "studentId wajib diisi" } },
        { status: 400 }
      );
    }
    const sessions = await sessionService.getActiveSessionsByStudent(studentId);
    return NextResponse.json({ success: true, data: sessions });
  } catch (err) {
    const code = err instanceof Error ? (err as { code?: string }).code ?? "INTERNAL_ERROR" : "INTERNAL_ERROR";
    const message = err instanceof Error ? err.message : "Terjadi kesalahan server";
    const statusCode = err instanceof Error ? (err as { statusCode?: number }).statusCode ?? 500 : 500;
    return NextResponse.json(
      { success: false, error: { code, message } },
      { status: statusCode }
    );
  }
}

export async function handleGetSessionsByTutor(req: NextRequest): Promise<NextResponse> {
  try {
    const { tutorId } = await req.json();
    if (!tutorId) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "tutorId wajib diisi" } },
        { status: 400 }
      );
    }
    const sessions = await findSessionsByTutorId(tutorId);
    return NextResponse.json({ success: true, data: sessions });
  } catch (err) {
    const code = err instanceof Error ? (err as { code?: string }).code ?? "INTERNAL_ERROR" : "INTERNAL_ERROR";
    const message = err instanceof Error ? err.message : "Terjadi kesalahan server";
    const statusCode = err instanceof Error ? (err as { statusCode?: number }).statusCode ?? 500 : 500;
    return NextResponse.json(
      { success: false, error: { code, message } },
      { status: statusCode }
    );
  }
}

export async function handleGetSessionsByStudent(req: NextRequest): Promise<NextResponse> {
  try {
    const { studentId } = await req.json();
    if (!studentId) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "studentId wajib diisi" } },
        { status: 400 }
      );
    }
    const sessions = await findSessionsByStudentId(studentId);
    return NextResponse.json({ success: true, data: sessions });
  } catch (err) {
    const code = err instanceof Error ? (err as { code?: string }).code ?? "INTERNAL_ERROR" : "INTERNAL_ERROR";
    const message = err instanceof Error ? err.message : "Terjadi kesalahan server";
    const statusCode = err instanceof Error ? (err as { statusCode?: number }).statusCode ?? 500 : 500;
    return NextResponse.json(
      { success: false, error: { code, message } },
      { status: statusCode }
    );
  }
}

export async function handleCreateMeeting(req: NextRequest, sessionId: string): Promise<NextResponse> {
  try {
    const { provider } = await req.json();
    if (!sessionId || !provider) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "sessionId dan provider wajib diisi" } },
        { status: 400 }
      );
    }
    const result = await sessionService.createMeeting(sessionId, provider);
    return NextResponse.json({ success: true, data: result });
  } catch (err) {
    const code = err instanceof Error ? (err as { code?: string }).code ?? "INTERNAL_ERROR" : "INTERNAL_ERROR";
    const message = err instanceof Error ? err.message : "Terjadi kesalahan server";
    const statusCode = err instanceof Error ? (err as { statusCode?: number }).statusCode ?? 500 : 500;
    return NextResponse.json(
      { success: false, error: { code, message } },
      { status: statusCode }
    );
  }
}
