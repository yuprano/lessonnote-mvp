import type { SubjectColor } from "@/lib/subject-colors"

export type LessonSubjectTeacherOption = {
  id: string
  subjectLabel: string
  subjectColor: SubjectColor
  teacherName: string
}

/** STEP 2 데모용 과목·선생님 목록 (DB 미연동) */
export const lessonSubjectTeacherOptions: LessonSubjectTeacherOption[] = [
  {
    id: "musical-kim",
    subjectLabel: "뮤지컬",
    subjectColor: "sage",
    teacherName: "김초록 선생님",
  },
  {
    id: "acting-lee",
    subjectLabel: "연기",
    subjectColor: "peach",
    teacherName: "이무대 선생님",
  },
  {
    id: "vocal-park",
    subjectLabel: "성악",
    subjectColor: "rose",
    teacherName: "박소리 선생님",
  },
]