import type { Metadata } from "next"
import { StubPage } from "@/components/placeholders/stub-page"

export const metadata: Metadata = {
  title: "지난주 돌아보기 | 레슨노트",
}

export default function GrowthWeeklyPage() {
  return <StubPage title="지난주 돌아보기" />
}