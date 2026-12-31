"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { ko } from "react-day-picker/locale"
import { cn } from "cn"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import {
  formatKoreanDateLabel,
  isoDateFromLocal,
  parseIsoDateLocal,
} from "@/lib/format-korean-date"

type LessonDatePickerProps = {
  value: string
  onChange: (isoDate: string) => void
  className?: string
}

export function LessonDatePicker({
  value,
  onChange,
  className,
}: LessonDatePickerProps) {
  const [open, setOpen] = useState(false)

  const selectedDate = useMemo(() => parseIsoDateLocal(value), [value])

  const label = value ? formatKoreanDateLabel(value) : "날짜를 선택해 주세요"

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        type="button"
        aria-label="레슨 날짜 선택"
        aria-expanded={open}
        suppressHydrationWarning
        className={cn(
          "relative flex h-[53px] w-full min-w-0 cursor-pointer items-center rounded-[11px] border border-border bg-card px-[15px] text-left font-sans outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
          className
        )}
      >
        <span
          className={cn(
            "min-w-0 flex-1 text-sm leading-[1.4]",
            value ? "text-foreground" : "text-muted-foreground"
          )}
        >
          {label}
        </span>
        <Image
          src="/notes/icon-calendar-days.svg"
          alt=""
          width={24}
          height={24}
          className="pointer-events-none size-6 shrink-0"
        />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={6}
        className={cn(
          "w-[min(100vw-3rem,calc(100vw-48px))] max-w-[20.5rem] border border-border bg-card p-0 font-sans shadow-none ring-0"
        )}
      >
        <Calendar
          mode="single"
          locale={ko}
          selected={selectedDate}
          defaultMonth={selectedDate}
          onSelect={(date) => {
            if (!date) return
            onChange(isoDateFromLocal(date))
            setOpen(false)
          }}
          className="w-full max-w-full p-3 [--cell-size:2.35rem] text-foreground"
          classNames={{
            today: "rounded-full text-foreground",
            outside: "text-muted-foreground opacity-50",
            day_button:
              "data-[selected-single=true]:rounded-full data-[selected-single=true]:bg-[#292720] data-[selected-single=true]:text-white hover:data-[selected-single=true]:bg-[#292720] hover:data-[selected-single=true]:text-white",
          }}
          formatters={{
            formatCaption: (date) =>
              `${date.getFullYear()}년 ${date.getMonth() + 1}월`,
          }}
        />
        <div className="border-t border-border px-3 py-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 w-full text-sm text-muted-foreground"
            onClick={() => {
              onChange(isoDateFromLocal(new Date()))
              setOpen(false)
            }}
          >
            오늘로 이동
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}