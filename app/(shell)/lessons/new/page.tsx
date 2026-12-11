import type { Metadata } from "next"
import { StubPage } from "@/components/placeholders/stub-page"

export const metadata: Metadata = {
  title: "레슨 기록하기 | 레슨노트",
}

export default function LessonNewPage() {
  return <StubPage title="레슨 기록하기" />
}