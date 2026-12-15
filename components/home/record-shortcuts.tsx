"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { NoticeCard, type HomeNotice } from "@/components/home/notice-card"
import { routes } from "@/lib/routes"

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

function ShortcutIcon({
  icon,
}: {
  icon: (typeof shortcuts)[number]["icon"]
}) {
  return (
    <span className="relative size-6 shrink-0">
      <span
        className="absolute block bg-foreground"
        style={{
          width: icon.width,
          height: icon.height,
          left: icon.left,
          top: icon.top,
          maskImage: `url(${icon.src})`,
          WebkitMaskImage: `url(${icon.src})`,
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
          maskMode: "alpha",
        }}
      />
    </span>
  )
}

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
    <div
      className={`home-actions w-full pt-[var(--home-actions-padding)] md:pt-0 ${
        activeNotice ? "home-actions--notice" : "home-actions--shortcuts"
      }`}
    >
      {activeNotice ? (
        <div className="home-notice-stack">
          <NoticeCard
            notice={activeNotice}
            onClose={() => closeNotice(activeNotice.id)}
          />
          {notices.length === 2 ? (
            <div className="mt-[17px] flex h-2 justify-center gap-[9px]">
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
        <div className="flex flex-col gap-[var(--home-shortcut-gap)] md:flex-row md:justify-center md:gap-4 desktop:gap-6">
          {shortcuts.map((shortcut) => (
            <Link
              key={shortcut.label}
              href={shortcut.href}
              className="flex h-[var(--home-shortcut-height)] min-h-[44px] w-full items-center gap-3 rounded-control border border-border bg-card px-4 no-underline md:h-[var(--home-shortcut-wide-height)] md:min-h-[44px] md:w-[180px] md:shrink-0 md:flex-col md:justify-center md:gap-2 md:px-4"
            >
              <ShortcutIcon icon={shortcut.icon} />
              <span className="min-w-0 flex-1 text-left text-sm font-bold text-foreground md:flex-none md:text-center">
                {shortcut.label}
              </span>
              <Image
                className="block shrink-0 md:hidden"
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