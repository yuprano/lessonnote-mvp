import type { Metadata } from "next"
import { StubPage } from "@/components/placeholders/stub-page"

export const metadata: Metadata = {
  title: "성장 기록 | 레슨노트",
}

export default function GrowthPage() {
  return <StubPage title="성장 기록" />
}