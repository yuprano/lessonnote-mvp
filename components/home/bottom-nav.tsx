import Image from "next/image"

const items = [
  {
    label: "홈",
    selected: true,
    icon: {
      src: "/home/icon-home.svg",
      width: 19.0802,
      height: 20.89,
      left: 2.46,
      top: 1.5,
    },
  },
  {
    label: "레슨노트",
    selected: false,
    icon: {
      src: "/home/icon-lesson.svg",
      width: 19.31,
      height: 20.96,
      left: 2.25,
      top: 1.25,
    },
  },
  {
    label: "연습노트",
    selected: false,
    icon: {
      src: "/home/icon-practice.svg",
      width: 20.67,
      height: 20.5767,
      left: 2,
      top: 1.42,
    },
  },
  {
    label: "성장 기록",
    selected: false,
    icon: {
      src: "/home/icon-growth.svg",
      width: 20.6062,
      height: 22.0446,
      left: 1.93,
      top: 0.87,
    },
  },
] as const

export function BottomNav() {
  return (
    <nav
      aria-label="하단 내비게이션"
      className="fixed inset-x-0 bottom-0 z-10 flex h-[90px] items-start border-t border-border bg-background px-3 pt-[11px] pb-[13px]"
    >
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          className={`flex h-[66px] min-w-0 flex-1 flex-col items-center justify-center gap-1.5 border-0 bg-transparent p-0 text-[11px] leading-[1.3] ${
            item.selected
              ? "font-medium text-primary"
              : "font-normal text-muted-foreground"
          }`}
          aria-current={item.selected ? "page" : undefined}
        >
          <span className="relative size-6 shrink-0">
            <Image
              className="absolute block max-w-none"
              src={item.icon.src}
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
          <span className="h-5 w-full text-center">{item.label}</span>
        </button>
      ))}
    </nav>
  )
}
