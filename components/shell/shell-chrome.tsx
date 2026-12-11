"use client"

import { useLayoutEffect, useState } from "react"
import { SideNav } from "@/components/shell/side-nav"

const DESKTOP_SIDEBAR_QUERY = "(min-width: 1200px)"

type ShellChromeProps = {
  children: React.ReactNode
}

export function ShellChrome({ children }: ShellChromeProps) {
  const [isDesktop, setIsDesktop] = useState(false)
  const [userCollapsedOnDesktop, setUserCollapsedOnDesktop] = useState(false)
  const [manualExpandedOnTablet, setManualExpandedOnTablet] = useState(false)

  useLayoutEffect(() => {
    const media = window.matchMedia(DESKTOP_SIDEBAR_QUERY)
    const syncDesktop = () => setIsDesktop(media.matches)

    syncDesktop()
    media.addEventListener("change", syncDesktop)

    return () => media.removeEventListener("change", syncDesktop)
  }, [])

  const expanded = isDesktop ? !userCollapsedOnDesktop : manualExpandedOnTablet

  return (
    <div className="flex w-full min-w-0 flex-1">
      <SideNav
        expanded={expanded}
        desktopAutoWidth={!userCollapsedOnDesktop}
        onToggleExpanded={() => {
          if (isDesktop) {
            setUserCollapsedOnDesktop((current) => !current)
            return
          }
          setManualExpandedOnTablet((current) => !current)
        }}
      />
      <div className="flex min-h-dvh min-w-0 flex-1 flex-col pb-bottom-nav md:pb-0">
        <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col px-shell-x pt-[35px]">
          {children}
        </div>
      </div>
    </div>
  )
}