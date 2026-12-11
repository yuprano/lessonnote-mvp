import { BottomNav } from "@/components/shell/bottom-nav"
import { ShellChrome } from "@/components/shell/shell-chrome"

/*
  모바일: 본문 padding + 하단 내비게이션.
  태블릿·PC: 사이드바 + 본문 padding(토큰), 하단 내비는 숨김.
*/
export default function ShellLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <ShellChrome>{children}</ShellChrome>
      <BottomNav />
    </>
  )
}