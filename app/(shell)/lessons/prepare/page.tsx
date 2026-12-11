import type { Metadata } from "next"
import { StubPage } from "@/components/placeholders/stub-page"

export const metadata: Metadata = {
  title: "다음 레슨 준비하기 | 레슨노트",
}

export default function LessonPreparePage() {
  return <StubPage title="다음 레슨 준비하기" />
}