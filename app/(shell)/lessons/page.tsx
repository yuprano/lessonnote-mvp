import type { Metadata } from "next"
import { StubPage } from "@/components/placeholders/stub-page"

export const metadata: Metadata = {
  title: "레슨노트 | 레슨노트",
}

export default function LessonsPage() {
  return <StubPage title="레슨노트" />
}