import type { Metadata } from "next"
import { LessonNoteCompose } from "@/components/lessons/lesson-note-compose"

export const metadata: Metadata = {
  title: "레슨 기록하기 | 레슨노트",
}

export default function LessonNewPage() {
  return <LessonNoteCompose />
}