import { notFound } from "next/navigation"
import {
  HeartOkButton,
  NoteScreenHeader,
  PracticeCheckedItems,
  RuledNoteBlock,
  SubjectMaskingTape,
} from "@/components/notes"
import { subjectColorKeys } from "@/lib/subject-colors"

export default function NoteUiPreviewPage() {
  if (process.env.NODE_ENV === "production") {
    notFound()
  }

  const sampleText =
    "호흡을 일정하게 유지하면서\n프레이즈를 연결하는 연습을 했어요."

  return (
    <div className="mx-auto box-border min-h-dvh w-full min-w-0 max-w-[390px] bg-background px-6 pb-12 pt-4">
      <p className="mb-6 text-xs text-muted-foreground">
        개발 전용 — STEP 1 공통 UI 미리보기 (production 비노출)
      </p>

      <section aria-label="작성 헤더" className="-mx-6 mb-8 overflow-visible">
        <NoteScreenHeader variant="compose" title="새 레슨노트" />
      </section>

      <section aria-label="상세 헤더" className="-mx-6 mb-8">
        <NoteScreenHeader variant="detail" title="레슨노트" />
      </section>

      <section className="mb-8 flex flex-wrap items-center gap-3">
        <HeartOkButton mode="save" />
        <HeartOkButton mode="edit" />
      </section>

      <section className="mb-8 flex w-full min-w-0 flex-col items-start gap-3">
        <SubjectMaskingTape label="뮤지컬" color="sage" />
        <div className="flex flex-wrap gap-2">
          {subjectColorKeys.map((color) => (
            <SubjectMaskingTape key={color} label={color} color={color} />
          ))}
        </div>
      </section>

      <section className="mb-8">
        <RuledNoteBlock>{sampleText}</RuledNoteBlock>
      </section>

      <section>
        <p className="mb-2 text-sm font-bold">오늘 연습한 것</p>
        <PracticeCheckedItems
          items={[
            "하행 프레이즈 반복하기",
            "호흡 압력 유지하기",
          ]}
        />
      </section>
    </div>
  )
}