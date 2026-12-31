"use client"

import Image from "next/image"
import { cn } from "cn"
import { HeartOkButton } from "@/components/notes/heart-ok-button"
import { Button } from "@/components/ui/button"

type NoteScreenHeaderProps = {
  variant: "compose" | "detail"
  title: string
  heartMode?: "save" | "edit"
  onBack?: () => void
  onHeartPress?: () => void
  className?: string
}

export function NoteScreenHeader({
  variant,
  title,
  heartMode = variant === "detail" ? "edit" : "save",
  onBack,
  onHeartPress,
  className,
}: NoteScreenHeaderProps) {
  const isCompose = variant === "compose"

  return (
    <header
      className={cn(
        "flex w-full items-center overflow-visible bg-background text-foreground",
        isCompose
          ? "box-border h-[94px] gap-7 pl-5 pr-[15px]"
          : "h-20 gap-7 px-6",
        className
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onBack}
        aria-label="뒤로 가기"
        className="size-6 shrink-0 rounded-none p-0 hover:bg-transparent active:translate-y-0"
      >
        <Image
          src="/notes/icon-chevron-back.svg"
          alt=""
          width={24}
          height={24}
          className="block size-6"
        />
      </Button>
      <h1
        className={cn(
          "min-w-0 text-center text-lg font-bold text-foreground",
          isCompose
            ? "min-w-0 flex-1 truncate leading-[25px]"
            : "flex-1 leading-7"
        )}
      >
        {title}
      </h1>
      <HeartOkButton mode={heartMode} onClick={onHeartPress} />
    </header>
  )
}