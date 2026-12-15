"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  bottomNavItems,
  isBottomNavActive,
  routes,
  type BottomNavIcon,
} from "@/lib/routes"

type SideNavProps = {
  expanded: boolean
  desktopAutoWidth: boolean
  onToggleExpanded: () => void
}

function NavIcon({ icon, selected }: { icon: BottomNavIcon; selected: boolean }) {
  const iconSrc = selected ? icon.selectedSrc : icon.defaultSrc

  return (
    <span className="relative size-6 shrink-0">
      <Image
        className="absolute block max-w-none"
        src={iconSrc}
        alt=""
        width={icon.width}
        height={icon.height}
        style={{
          width: icon.width,
          height: icon.height,
          left: icon.left,
          top: icon.top,
        }}
      />
    </span>
  )
}

export function SideNav({
  expanded,
  desktopAutoWidth,
  onToggleExpanded,
}: SideNavProps) {
  const pathname = usePathname()

  const widthClass = expanded
    ? "w-sidebar-expanded"
    : desktopAutoWidth
      ? "w-sidebar-collapsed min-[1200px]:w-sidebar-expanded"
      : "w-sidebar-collapsed"

  return (
    <aside
      aria-label="사이드 내비게이션"
      className={`sticky top-0 hidden h-dvh shrink-0 flex-col justify-between border-r border-border bg-card px-3 py-6 md:flex ${widthClass}`}
    >
      <div className="flex w-full flex-col gap-3">
        {expanded ? (
          <button
            type="button"
            className="flex h-11 w-full items-center justify-between border-0 bg-transparent p-0"
            aria-expanded="true"
            aria-label="사이드바 접기"
            onClick={onToggleExpanded}
          >
            <span className="font-logo text-[25px] font-bold leading-none text-foreground">
              Lesson Note
            </span>
            <span className="text-2xl font-bold leading-none text-muted-foreground">
              «
            </span>
          </button>
        ) : (
          <button
            type="button"
            className="flex h-11 w-12 items-center justify-center border-0 bg-transparent p-0"
            aria-expanded="false"
            aria-label="사이드바 펼치기"
            onClick={onToggleExpanded}
          >
            <span className="text-2xl font-bold leading-none text-muted-foreground">
              »
            </span>
          </button>
        )}

        <nav className="flex flex-col gap-3" aria-label="주요 메뉴">
          {bottomNavItems.map((item) => {
            const selected = isBottomNavActive(pathname, item.href)
            const itemClass = selected
              ? "bg-accent text-primary"
              : "bg-transparent text-muted-foreground"

            if (expanded) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex h-12 w-full items-center gap-3 rounded-lg pl-3 no-underline ${itemClass} ${
                    selected ? "font-bold" : "font-normal"
                  }`}
                  aria-current={selected ? "page" : undefined}
                >
                  <NavIcon icon={item.icon} selected={selected} />
                  <span className="text-sm leading-none">{item.label}</span>
                </Link>
              )
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex size-12 items-center justify-center rounded-lg no-underline ${itemClass}`}
                aria-current={selected ? "page" : undefined}
                aria-label={item.label}
              >
                <NavIcon icon={item.icon} selected={selected} />
              </Link>
            )
          })}
        </nav>
      </div>

      <div
        className={
          expanded
            ? "flex h-12 w-full items-center gap-2"
            : "flex size-12 items-center justify-center"
        }
      >
        <Link
          href={routes.profile}
          className="flex size-11 shrink-0 items-center justify-center rounded-full border-0 bg-[#ecebe6] p-0"
          aria-label="프로필"
        >
          <svg
            className="block size-11"
            viewBox="0 0 44 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
          >
            <path
              d="M22.2368 13.0016C24.4947 12.9437 25.9421 14.3911 25.9421 16.5911C25.9421 18.7332 24.4947 20.1806 22.2947 20.1806C20.0947 20.1806 18.6474 18.7332 18.6474 16.5911C18.6474 14.449 20.0947 13.0595 22.2368 13.0016ZM15 29.9648C15.1158 25.7385 18.1842 22.7858 22.2368 22.7858C26.2895 22.7858 29.3579 25.7385 29.4737 29.9648C24.6684 30.428 19.8053 30.428 15 29.9648Z"
              stroke="#292720"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
        {expanded ? (
          <span className="text-sm text-foreground">민서님</span>
        ) : null}
      </div>
    </aside>
  )
}