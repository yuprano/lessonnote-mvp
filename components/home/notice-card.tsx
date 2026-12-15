import Link from "next/link"
import { noticeActionHref, routes } from "@/lib/routes"

export type HomeNotice = {
  id: string
  title: string
  description: readonly [string, string]
  actionLabel: string
}

type NoticeCardProps = {
  notice: HomeNotice
  onClose: () => void
}

export function NoticeCard({ notice, onClose }: NoticeCardProps) {
  const actionHref = noticeActionHref[notice.id] ?? routes.growth

  return (
    <article className="home-notice-card flex h-[173px] w-full flex-col gap-[14px] rounded-xl border border-border bg-card px-5 pt-4 pb-[17px]">
      <div className="flex h-7 items-center justify-between">
        <h2 className="min-w-0 flex-1 text-base font-bold leading-[normal] text-primary">
          {notice.title}
        </h2>
        <button
          type="button"
          className="flex h-7 w-[22px] shrink-0 items-center justify-center border-0 bg-transparent p-0 text-[25px] leading-none text-muted-foreground"
          aria-label="안내 닫기"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <div className="text-[13px] leading-5 text-foreground">
        <p>{notice.description[0]}</p>
        <p>{notice.description[1]}</p>
      </div>
      <Link
        href={actionHref}
        className="mt-auto flex h-11 w-full items-center justify-center rounded-control border-0 bg-primary text-sm font-bold text-primary-foreground no-underline"
      >
        {notice.actionLabel}
      </Link>
    </article>
  )
}