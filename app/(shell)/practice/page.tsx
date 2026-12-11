import type { Metadata } from "next"
import { StubPage } from "@/components/placeholders/stub-page"

export const metadata: Metadata = {
  title: "연습노트 | 레슨노트",
}

export default function PracticePage() {
  return <StubPage title="연습노트" />
}