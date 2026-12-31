"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { bottomNavItems, isBottomNavActive } from "@/lib/routes"
import { shouldHideBottomNav } from "@/lib/shell-chrome"

export function BottomNav() {
  const pathname = usePathname()

  if (shouldHideBottomNav(pathname)) {
    return null
  }

  return (
    <nav
      aria-label="하단 내비게이션"
      className="fixed inset-x-0 bottom-0 z-10 flex h-bottom-nav items-start border-t border-border bg-background px-3 pt-[11px] pb-[13px] md:hidden"
    >
      {bottomNavItems.map((item) => {
        const selected = isBottomNavActive(pathname, item.href)
        const toneClass = selected ? "text-primary" : "text-muted-foreground"
        const iconSrc = selected ? item.icon.selectedSrc : item.icon.defaultSrc

        return (
          <Link
            key={item.label}
            href={item.href}
            className={`flex h-[66px] min-w-0 flex-1 flex-col items-center justify-center gap-1.5 border-0 bg-transparent p-0 text-[11px] leading-[1.3] no-underline ${toneClass} ${
              selected ? "font-medium" : "font-normal"
            }`}
            aria-current={selected ? "page" : undefined}
          >
            <span className="relative size-6 shrink-0">
              <Image
                className="absolute block max-w-none"
                src={iconSrc}
                alt=""
                width={item.icon.width}
                height={item.icon.height}
                style={{
                  width: item.icon.width,
                  height: item.icon.height,
                  left: item.icon.left,
                  top: item.icon.top,
                }}
              />
            </span>
            <span className={`h-5 w-full text-center ${toneClass}`}>
              {item.label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}