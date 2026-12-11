import type { Metadata } from "next"
import { StubPage } from "@/components/placeholders/stub-page"

export const metadata: Metadata = {
  title: "꾸미기 | 레슨노트",
}

export default function DecoratePage() {
  return <StubPage title="꾸미기" />
}