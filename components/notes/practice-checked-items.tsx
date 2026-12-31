import { cn } from "cn"
import { RuledNoteBlock } from "@/components/notes/ruled-note-block"

type PracticeCheckedItemsProps = {
  items: readonly string[]
  className?: string
}

/**
 * 연습노트 상세 「오늘 연습한 것」— Figma 504:927 줄노트 + ✓ 텍스트 (읽기 전용).
 */
export function PracticeCheckedItems({
  items,
  className,
}: PracticeCheckedItemsProps) {
  if (items.length === 0) {
    return null
  }

  const body = items.map((item) => `✓ ${item}`).join("\n")

  return <RuledNoteBlock className={cn(className)}>{body}</RuledNoteBlock>
}