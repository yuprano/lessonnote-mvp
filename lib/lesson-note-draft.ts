import type { OptionalSectionKey } from "@/lib/lesson-note-types"

export function lessonComposeHasUserDraft(input: {
  learnedBody: string
  optionalValues: Record<OptionalSectionKey, string>
}): boolean {
  if (input.learnedBody.trim().length > 0) return true
  return Object.values(input.optionalValues).some((value) => value.trim().length > 0)
}