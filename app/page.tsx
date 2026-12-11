import { redirect } from "next/navigation"
import { routes } from "@/lib/routes"

/*
  미션5 랜딩 페이지 자리입니다.
  당분간 앱 홈으로 보냅니다.
*/
export default function RootPage() {
  redirect(routes.home)
}