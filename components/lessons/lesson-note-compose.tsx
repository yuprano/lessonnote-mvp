"use client"

import Image from "next/image"
import { LessonDatePicker } from "@/components/lessons/lesson-date-picker"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react"
import { cn } from "cn"
import { PlainNoteTextarea } from "@/components/lessons/plain-note-textarea"
import { NoteScreenHeader, SubjectMaskingTape } from "@/components/notes"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { isoDateFromLocal } from "@/lib/format-korean-date"
import { lessonComposeHasUserDraft } from "@/lib/lesson-note-draft"
import {
  LESSON_SAVE_DEMO_MESSAGE,
  submitLessonNoteSave,
} from "@/lib/lesson-note-save-flow"
import type { OptionalSectionKey } from "@/lib/lesson-note-types"
import { lessonSubjectTeacherOptions } from "@/lib/lesson-compose-sample"

const optionalSections: {
  key: OptionalSectionKey
  label: string
  placeholder: string
}[] = [
  {
    key: "teacherComment",
    label: "선생님 코멘트",
    placeholder: "선생님 말씀이 있다면 적어 주세요",
  },
  {
    key: "nextPractice",
    label: "다음 연습에 적용할 것",
    placeholder: "다음 연습 때 기억할 점을 적어 보세요",
  },
  {
    key: "reflection",
    label: "오늘의 느낀 점",
    placeholder: "오늘 레슨 후 느낀 점이 있다면 적어 주세요",
  },
]

const LEARNED_BODY_PLACEHOLDER = "오늘 레슨에서 배운 걸 적어 보세요"
const OPTIONAL_NOTE_TEXTAREA_MIN_HEIGHT_PX = 64
const LEARNED_BODY_TEXTAREA_MIN_HEIGHT_PX = 72

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[13px] font-medium leading-[1.4] text-muted-foreground">
      {children}
    </p>
  )
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <Image
      src="/notes/icon-chevron-down.svg"
      alt=""
      width={17}
      height={9}
      className={cn("block h-[8.45px] w-[15.04px] shrink-0", className)}
    />
  )
}

type OptionalNoteCardProps = {
  label: string
  placeholder: string
  open: boolean
  onToggle: () => void
  value: string
  onChange: (value: string) => void
  textareaId: string
}

function OptionalNoteCard({
  label,
  placeholder,
  open,
  onToggle,
  value,
  onChange,
  textareaId,
}: OptionalNoteCardProps) {
  return (
    <div
      className={cn(
        "w-full min-w-0 rounded-[12px] border border-border bg-card",
        !open && "h-[51px]"
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={textareaId}
        className={cn(
          "flex w-full min-w-0 items-center justify-between gap-3 pl-[15px] pr-[19px] text-left",
          open ? "min-h-[51px] pb-2 pt-3" : "h-[51px]"
        )}
      >
        <span className="min-w-0 flex-1 text-sm font-medium leading-[1.4] text-foreground">
          {label}
        </span>
        <ChevronDownIcon
          className={cn(
            "shrink-0 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      {open ? (
        <div className="border-t border-border px-4 pb-4 pt-1">
          <PlainNoteTextarea
            id={textareaId}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            minHeightPx={OPTIONAL_NOTE_TEXTAREA_MIN_HEIGHT_PX}
            className="min-h-[64px]"
            aria-label={label}
          />
        </div>
      ) : null}
    </div>
  )
}

export function LessonNoteCompose() {
  const router = useRouter()
  const formId = useId()
  const allowExitRef = useRef(false)
  const historyTrapActiveRef = useRef(false)
  const leaveSourceRef = useRef<"header" | "history" | null>(null)

  const [lessonDate, setLessonDate] = useState("")
  const [subjectTeacherId, setSubjectTeacherId] = useState(
    lessonSubjectTeacherOptions[0]?.id ?? ""
  )
  const [learnedBody, setLearnedBody] = useState("")
  const [optionalOpen, setOptionalOpen] = useState<
    Record<OptionalSectionKey, boolean>
  >({
    teacherComment: false,
    nextPractice: false,
    reflection: false,
  })
  const [optionalValues, setOptionalValues] = useState<
    Record<OptionalSectionKey, string>
  >({
    teacherComment: "",
    nextPractice: "",
    reflection: "",
  })
  const [statusMessage, setStatusMessage] = useState<{
    tone: "error" | "demo"
    text: string
  } | null>(null)
  const [leaveDialogOpen, setLeaveDialogOpen] = useState(false)

  useEffect(() => {
    // 클라이언트 마운트 후 오늘 날짜 — prerender·하이드레이션과 분리
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Date cannot run during prerender
    setLessonDate(isoDateFromLocal(new Date()))
  }, [])

  const selectedPair = useMemo(
    () =>
      lessonSubjectTeacherOptions.find((opt) => opt.id === subjectTeacherId) ??
      lessonSubjectTeacherOptions[0],
    [subjectTeacherId]
  )

  const hasUserDraft = lessonComposeHasUserDraft({
    learnedBody,
    optionalValues,
  })

  const openLeaveDialog = useCallback((source: "header" | "history") => {
    leaveSourceRef.current = source
    setLeaveDialogOpen(true)
  }, [])

  const confirmLeave = useCallback(() => {
    allowExitRef.current = true
    setLeaveDialogOpen(false)
    if (leaveSourceRef.current === "history") {
      window.history.go(-2)
      return
    }
    if (historyTrapActiveRef.current) {
      window.history.go(-1)
    }
    router.back()
  }, [router])

  const requestLeave = useCallback(() => {
    if (!hasUserDraft) {
      router.back()
      return
    }
    openLeaveDialog("header")
  }, [hasUserDraft, openLeaveDialog, router])

  useEffect(() => {
    if (!hasUserDraft) return

    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = ""
    }

    window.addEventListener("beforeunload", onBeforeUnload)
    return () => window.removeEventListener("beforeunload", onBeforeUnload)
  }, [hasUserDraft])

  useEffect(() => {
    if (!hasUserDraft || allowExitRef.current) {
      historyTrapActiveRef.current = false
      return
    }

    window.history.pushState({ lessonComposeDraft: 1 }, "")
    historyTrapActiveRef.current = true

    const onPopState = () => {
      if (allowExitRef.current) return
      window.history.pushState({ lessonComposeDraft: 1 }, "")
      openLeaveDialog("history")
    }

    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [hasUserDraft, openLeaveDialog])

  const toggleOptional = useCallback((key: OptionalSectionKey) => {
    setOptionalOpen((prev) => ({ ...prev, [key]: !prev[key] }))
  }, [])

  const setOptionalValue = useCallback(
    (key: OptionalSectionKey, value: string) => {
      setOptionalValues((prev) => ({ ...prev, [key]: value }))
    },
    []
  )

  const handleSave = useCallback(async () => {
    const outcome = await submitLessonNoteSave(
      {
        lessonDate,
        subjectTeacherId,
        learnedBody,
        optionalValues,
      },
      { mode: "demo" }
    )

    if (outcome.type === "validation_error") {
      setStatusMessage({ tone: "error", text: outcome.message })
      return
    }

    if (outcome.type === "demo") {
      setStatusMessage({ tone: "demo", text: LESSON_SAVE_DEMO_MESSAGE })
    }
  }, [learnedBody, lessonDate, optionalValues, subjectTeacherId])

  return (
    <>
      <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-visible pb-[max(2rem,env(safe-area-inset-bottom))]">
        <div className="relative z-10 shrink-0 overflow-visible border-b border-border bg-background max-md:-mx-shell-x max-md:-mt-[35px] md:mx-0 md:mt-0">
          <NoteScreenHeader
            variant="compose"
            title="새 레슨노트"
            onBack={requestLeave}
            onHeartPress={() => {
              void handleSave()
            }}
          />
        </div>

        {statusMessage ? (
          <p
            role="status"
            aria-live="polite"
            className={cn(
              "mt-4 text-sm leading-[1.4]",
              statusMessage.tone === "error"
                ? "text-destructive"
                : "text-muted-foreground"
            )}
          >
            {statusMessage.text}
          </p>
        ) : null}

        <form
          id={formId}
          className={cn(
            "flex w-full min-w-0 flex-col gap-6 overflow-x-clip",
            statusMessage ? "mt-4" : "mt-6"
          )}
          onSubmit={(event) => {
            event.preventDefault()
            void handleSave()
          }}
        >
          <div className="flex w-full min-w-0 flex-col gap-2">
            <FieldLabel>레슨 날짜</FieldLabel>
            <LessonDatePicker
              value={lessonDate}
              onChange={setLessonDate}
            />
          </div>

          <div className="flex w-full min-w-0 flex-col gap-2">
            <FieldLabel>과목 · 선생님</FieldLabel>
            <div className="relative flex h-[53px] w-full min-w-0 items-center gap-4 rounded-[11px] border border-border bg-card py-3 pl-[15px] pr-[19px]">
              {selectedPair ? (
                <>
                  <SubjectMaskingTape
                    label={selectedPair.subjectLabel}
                    color={selectedPair.subjectColor}
                    className="shrink-0"
                  />
                  <span className="min-w-0 flex-1 truncate text-sm leading-[1.4] text-foreground">
                    {selectedPair.teacherName}
                  </span>
                </>
              ) : null}
              <ChevronDownIcon className="pointer-events-none" />
              <select
                value={subjectTeacherId}
                onChange={(event) => setSubjectTeacherId(event.target.value)}
                className="absolute inset-0 cursor-pointer opacity-0"
                aria-label="과목과 선생님 선택"
              >
                {lessonSubjectTeacherOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.subjectLabel} · {option.teacherName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-2">
            <div className="flex items-start px-1">
              <span className="text-sm font-bold leading-[1.4] text-foreground">
                오늘 배운 내용
              </span>
              <Image
                src="/notes/icon-required-dot.svg"
                alt="필수"
                width={24}
                height={24}
                className="size-6 shrink-0"
              />
            </div>
            <div className="rounded-[13px] border border-border bg-card p-5">
              <PlainNoteTextarea
                value={learnedBody}
                onChange={(value) => {
                  setLearnedBody(value)
                  if (statusMessage?.tone === "error") setStatusMessage(null)
                }}
                placeholder={LEARNED_BODY_PLACEHOLDER}
                minHeightPx={LEARNED_BODY_TEXTAREA_MIN_HEIGHT_PX}
                aria-label="오늘 배운 내용"
              />
            </div>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-2.5">
            {optionalSections.map((section) => {
              const controlId = `${formId}-${section.key}`
              return (
                <OptionalNoteCard
                  key={section.key}
                  label={section.label}
                  placeholder={section.placeholder}
                  open={optionalOpen[section.key]}
                  onToggle={() => toggleOptional(section.key)}
                  value={optionalValues[section.key]}
                  onChange={(value) => setOptionalValue(section.key, value)}
                  textareaId={controlId}
                />
              )
            })}
          </div>
        </form>
      </div>

      <AlertDialog open={leaveDialogOpen} onOpenChange={setLeaveDialogOpen}>
        <AlertDialogContent className="max-w-[min(100vw-3rem,22rem)]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-base leading-snug font-medium">
              작성 중인 내용이 사라져요. 나가시겠어요?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col gap-2 sm:flex-col">
            <AlertDialogCancel className="w-full">계속 작성하기</AlertDialogCancel>
            <AlertDialogAction
              className="w-full"
              onClick={() => {
                confirmLeave()
              }}
            >
              나가기
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}