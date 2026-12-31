export type OptionalSectionKey = "teacherComment" | "nextPractice" | "reflection"

export type LessonNoteComposePayload = {
  lessonDate: string
  subjectTeacherId: string
  learnedBody: string
  optionalValues: Record<OptionalSectionKey, string>
}