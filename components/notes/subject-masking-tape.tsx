import { cn } from "cn"
import {
  subjectTapeFill,
  type SubjectColor,
} from "@/lib/subject-colors"
import { SubjectTapeShape } from "@/components/notes/subject-tape-shape"

type SubjectMaskingTapeProps = {
  label: string
  color: SubjectColor
  className?: string
}

export function SubjectMaskingTape({
  label,
  color,
  className,
}: SubjectMaskingTapeProps) {
  const fill = subjectTapeFill(color)

  return (
    <span
      className={cn(
        "relative inline-flex h-[29px] w-fit min-w-[63px] max-w-full shrink-0 items-center justify-center px-[9px]",
        className
      )}
    >
      <SubjectTapeShape
        fill={fill}
        className="pointer-events-none absolute inset-0 h-[29px] w-full"
      />
      <span className="relative z-[1] whitespace-nowrap font-logo text-[18px] font-bold leading-none text-foreground">
        {label}
      </span>
    </span>
  )
}