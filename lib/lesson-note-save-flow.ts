import type { LessonNoteComposePayload } from "@/lib/lesson-note-types"

export type LessonNoteSaveOutcome =
  | { type: "validation_error"; message: string }
  | { type: "demo" }
  | { type: "saved"; lessonId: string }

export function validateLessonNotePayload(
  payload: LessonNoteComposePayload
): string | null {
  if (!payload.learnedBody.trim()) {
    return "오늘 배운 내용을 입력해 주세요."
  }
  return null
}

/** STEP 3+ — Supabase insert 후 lessonId 반환 */
export async function persistLessonNote(
  payload: LessonNoteComposePayload
): Promise<{ lessonId: string }> {
  void payload
  throw new Error("Lesson note persistence is not connected yet.")
}

/**
 * Heart OK 저장 흐름 (검증 → 저장 → 성공 안내 → 상세 이동).
 * `mode: "demo"`일 때는 검증만 수행하고 데모 안내를 반환합니다.
 */
export async function submitLessonNoteSave(
  payload: LessonNoteComposePayload,
  options: { mode: "demo" | "live" }
): Promise<LessonNoteSaveOutcome> {
  const validationError = validateLessonNotePayload(payload)
  if (validationError) {
    return { type: "validation_error", message: validationError }
  }

  if (options.mode === "demo") {
    return { type: "demo" }
  }

  const { lessonId } = await persistLessonNote(payload)

  // live 연결 시:
  // 1. "저장되었습니다." 토스트/안내
  // 2. router.push(`/lessons/${lessonId}`) 등 상세 화면 이동

  return { type: "saved", lessonId }
}

export const LESSON_SAVE_DEMO_MESSAGE =
  "저장 기능은 다음 단계에서 연결됩니다."