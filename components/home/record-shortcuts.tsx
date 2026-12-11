"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { NoticeCard, type HomeNotice } from "@/components/home/notice-card"
import { routes } from "@/lib/routes"

/*
  홈은 안내 없이 시작합니다.
  아래 샘플은 Figma 안내 문구이며, 화면 초기 상태에는 넣지 않습니다.
*/
export const sampleNotices: HomeNotice[] = [
  {
    id: "lesson",
    title: "내일은 보컬 레슨이 있어요!",
    description: ["내일 레슨에서 물어볼 질문을", "준비해 볼까요?"],
    actionLabel: "다음 레슨 준비하기",
  },
  {
    id: "weekly",
    title: "지난주 기록을 돌아볼까요?",
    description: ["레슨과 연습을 다시 살펴보고", "한 주의 생각을 남겨보세요."],
    actionLabel: "돌아보기",
  },
]

const shortcuts = [
  {
    label: "레슨 기록하기",
    href: routes.lessonsNew,
    icon: {
      src: "/home/icon-lesson.svg",
      width: 19.31,
      height: 20.96,
      left: 2.25,
      top: 1.25,
    },
  },
  {
    label: "연습 기록하기",
    href: routes.practiceNew,
    icon: {
      src: "/home/icon-practice.svg",
      width: 20.67,
      height: 20.5767,
      left: 2,
      top: 1.42,
    },
  },
] as const

export function RecordShortcuts() {
  const [notices, setNotices] = useState<HomeNotice[]>([])
  const [index, setIndex] = useState(0)
  const activeIndex = Math.min(index, Math.max(notices.length - 1, 0))
  const activeNotice = notices[activeIndex]

  function closeNotice(id: string) {
    const closedIndex = notices.findIndex((notice) => notice.id === id)
    setNotices((current) => current.filter((notice) => notice.id !== id))
    if (closedIndex !== -1 && closedIndex < activeIndex) {
      setIndex((current) => Math.max(current - 1, 0))
    }
  }

  return (
    <div className="relative min-h-[198px]">
      {activeNotice ? (
        <div className="absolute inset-x-0 top-0">
          <NoticeCard
            notice={activeNotice}
            onClose={() => closeNotice(activeNotice.id)}
          />
          {notices.length === 2 ? (
            <div className="mt-[17px] flex justify-center gap-[9px]">
              {notices.map((notice, dotIndex) => (
                <button
                  key={notice.id}
                  type="button"
                  className={`size-2 rounded-full border-0 p-0 ${
                    dotIndex === activeIndex ? "bg-primary" : "bg-border"
                  }`}
                  aria-label={
                    dotIndex === 0 ? "첫 번째 안내" : "두 번째 안내"
                  }
                  aria-current={dotIndex === activeIndex ? "true" : undefined}
                  onClick={() => setIndex(dotIndex)}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <div className="absolute inset-x-0 top-[16.5px] flex flex-col gap-3">
          {shortcuts.map((shortcut) => (
            <Link
              key={shortcut.label}
              href={shortcut.href}
              className="flex h-16 w-full items-center gap-3 rounded-control border border-primary bg-card px-4 no-underline"
            >
              <span className="relative size-6 shrink-0">
                <span
                  className="absolute block bg-primary"
                  style={{
                    width: shortcut.icon.width,
                    height: shortcut.icon.height,
                    left: shortcut.icon.left,
                    top: shortcut.icon.top,
                    maskImage: `url(${shortcut.icon.src})`,
                    WebkitMaskImage: `url(${shortcut.icon.src})`,
                    maskRepeat: "no-repeat",
                    WebkitMaskRepeat: "no-repeat",
                    maskSize: "100% 100%",
                    WebkitMaskSize: "100% 100%",
                    maskMode: "alpha",
                  }}
                />
              </span>
              <span className="min-w-0 flex-1 text-left text-sm font-bold text-primary">
                {shortcut.label}
              </span>
              <Image
                className="block shrink-0"
                src="/home/icon-chevron.svg"
                alt=""
                width={16}
                height={16}
                style={{ width: 16, height: 16 }}
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
