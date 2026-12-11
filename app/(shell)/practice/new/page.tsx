import type { Metadata } from "next"
import { StubPage } from "@/components/placeholders/stub-page"

export const metadata: Metadata = {
  title: "연습 기록하기 | 레슨노트",
}

export default function PracticeNewPage() {
  return <StubPage title="연습 기록하기" />
}