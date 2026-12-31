"use client"

import Image from "next/image"
import { cn } from "cn"
import { Button } from "@/components/ui/button"

type HeartOkButtonProps = {
  mode?: "save" | "edit"
  className?: string
  disabled?: boolean
  onClick?: () => void
  "aria-label"?: string
}

/**
 * Heart glyph 38×38 at (3,3) in 44×44 — Figma `465:770` / detail `507:771`.
 * 라벨은 하트 영역 기준으로 OK·Edit 각각 배치.
 */
export function HeartOkButton({
  mode = "save",
  className,
  disabled,
  onClick,
  "aria-label": ariaLabel,
}: HeartOkButtonProps) {
  const label =
    ariaLabel ?? (mode === "save" ? "저장하기" : "수정하기")

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      disabled={disabled}
      onClick={onClick}
      aria-label={label}
      className={cn(
        "relative flex size-11 shrink-0 items-center justify-center overflow-visible rounded-none p-0 hover:bg-transparent active:translate-y-0",
        className
      )}
    >
      <span className="pointer-events-none relative size-[38px] shrink-0">
        <Image
          src="/notes/heart-ok.svg"
          alt=""
          width={38}
          height={38}
          className="block size-[38px] max-h-none max-w-none"
        />
        {mode === "save" ? (
          <span className="absolute left-[8px] top-[9px] font-logo text-[19px] font-bold leading-none text-white">
            OK
          </span>
        ) : (
          <span className="absolute left-[19px] top-[18px] -translate-x-1/2 -translate-y-1/2 text-center font-logo text-xs font-bold leading-[10px] text-white">
            Edit
          </span>
        )}
      </span>
    </Button>
  )
}