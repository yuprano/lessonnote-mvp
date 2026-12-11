export const routes = {
  home: "/home",
  lessons: "/lessons",
  lessonsNew: "/lessons/new",
  lessonsPrepare: "/lessons/prepare",
  practice: "/practice",
  practiceNew: "/practice/new",
  growth: "/growth",
  growthWeekly: "/growth/weekly",
  profile: "/profile",
  decorate: "/decorate",
} as const

export type BottomNavIcon = {
  selectedSrc: string
  defaultSrc: string
  width: number
  height: number
  left: number
  top: number
}

export const bottomNavItems = [
  {
    label: "홈",
    href: routes.home,
    icon: {
      selectedSrc: "/home/nav/icon-home-selected.svg",
      defaultSrc: "/home/nav/icon-home-default.svg",
      width: 19.0802,
      height: 20.89,
      left: 2.46,
      top: 1.5,
    },
  },
  {
    label: "레슨노트",
    href: routes.lessons,
    icon: {
      selectedSrc: "/home/nav/icon-lesson-selected.svg",
      defaultSrc: "/home/nav/icon-lesson-default.svg",
      width: 19.31,
      height: 20.96,
      left: 2.25,
      top: 1.25,
    },
  },
  {
    label: "연습노트",
    href: routes.practice,
    icon: {
      selectedSrc: "/home/nav/icon-practice-selected.svg",
      defaultSrc: "/home/nav/icon-practice-default.svg",
      width: 20.67,
      height: 20.5767,
      left: 2,
      top: 1.42,
    },
  },
  {
    label: "성장 기록",
    href: routes.growth,
    icon: {
      selectedSrc: "/home/nav/icon-growth-selected.svg",
      defaultSrc: "/home/nav/icon-growth-default.svg",
      width: 20.6062,
      height: 22.0446,
      left: 1.93,
      top: 0.87,
    },
  },
] as const satisfies ReadonlyArray<{
  label: string
  href: (typeof routes)[keyof typeof routes]
  icon: BottomNavIcon
}>

export function isBottomNavActive(pathname: string, href: string): boolean {
  if (href === routes.home) {
    return pathname === routes.home
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

export const noticeActionHref: Record<string, string> = {
  lesson: routes.lessonsPrepare,
  weekly: routes.growthWeekly,
}