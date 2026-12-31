import { routes } from "@/lib/routes"

/** 모바일 하단 탭을 숨기는 전체 화면 작성·집중 UI */
export function shouldHideBottomNav(pathname: string): boolean {
  return pathname === routes.lessonsNew
}