import { BottomNav } from "@/components/shell/bottom-nav"

/*
  바깥 줄은 나중에 사이드바를 옆에 두기 위한 자리입니다.
  좌우 24px 여백은 본문에 적용하고, 콘텐츠 너비는 화면에 맞춥니다.
  하단 내비게이션은 화면 너비 전체를 쓰도록 여백 밖에 둡니다.
*/
export default function ShellLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <div className="flex w-full min-w-0 flex-1">
        <div className="flex min-h-dvh min-w-0 flex-1 flex-col pb-bottom-nav">
          <div className="flex w-full min-w-0 flex-1 flex-col px-6 pt-[35px]">
            {children}
          </div>
        </div>
      </div>
      <BottomNav />
    </>
  )
}