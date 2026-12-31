"use client"

import { useLayoutEffect, useRef } from "react"
import { cn } from "cn"

type PlainNoteTextareaProps = {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  minHeightPx?: number
  id?: string
  "aria-label"?: string
  className?: string
}

const noteSurfaceClass =
  "w-full resize-none overflow-hidden rounded-[5px] border-0 bg-[var(--note-paper)] text-sm leading-[1.5] text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/50"

export function PlainNoteTextarea({
  value,
  onChange,
  placeholder,
  minHeightPx = 72,
  id,
  "aria-label": ariaLabel,
  className,
}: PlainNoteTextareaProps) {
  const ref = useRef<HTMLTextAreaElement>(null)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    element.style.height = "0px"
    const scrolled = element.scrollHeight
    const nextHeight =
      value.length === 0
        ? minHeightPx
        : Math.max(minHeightPx, scrolled)
    element.style.height = `${nextHeight}px`
  }, [value, minHeightPx])

  return (
    <textarea
      ref={ref}
      id={id}
      rows={1}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      aria-label={ariaLabel}
      className={cn(noteSurfaceClass, className)}
    />
  )
}