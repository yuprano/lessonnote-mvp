import { cn } from "cn"

type RuledNoteBlockProps = {
  children: string
  className?: string
}

/**
 * 28px 줄노트 — 글 바로 아래 연한 가로선, 줄바꿈·높이 자동 확장.
 */
export function RuledNoteBlock({ children, className }: RuledNoteBlockProps) {
  return (
    <div
      className={cn(
        "note-ruled-block w-full rounded-[5px] bg-[var(--note-paper)] text-sm leading-7 text-foreground",
        className
      )}
    >
      {children}
    </div>
  )
}