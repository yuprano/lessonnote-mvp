import type { Metadata } from "next"
import { StubPage } from "@/components/placeholders/stub-page"

export const metadata: Metadata = {
  title: "프로필 | 레슨노트",
}

export default function ProfilePage() {
  return <StubPage title="프로필" />
}