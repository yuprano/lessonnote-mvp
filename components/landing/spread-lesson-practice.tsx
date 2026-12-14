"use client"

import * as React from "react"
import styles from "./book.module.css"

const LESSON_SRC = "/landing/lessonnote-lesson-preview.png"
const PRACTICE_SRC = "/landing/lessonnote-practice-preview.png"
const PENCIL_ARROW_SRC = "/landing/lessonnote-pencil-arrow.png"

type NotePageProps = {
  active: boolean
  reduced: boolean
  onNextSpread?: () => void
}

function NoteStep({
  step,
  reduced,
  active,
  className,
  children,
}: {
  step: number
  reduced: boolean
  active: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={`${styles.noteStep}${className ? ` ${className}` : ""}`}
      style={{ "--note-step": step } as React.CSSProperties}
      data-visible={reduced || active ? "true" : "false"}
    >
      {children}
    </div>
  )
}

function SparkleDoodle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" width={18} height={18} aria-hidden fill="none">
      <path
        d="M16 5v22M6 16h20M10 10l12 12M22 10L10 22"
        stroke="currentColor"
        strokeWidth={2.6}
        strokeLinecap="round"
      />
    </svg>
  )
}

function PencilArrow({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Figma 추출 장식 PNG
    <img
      src={PENCIL_ARROW_SRC}
      alt=""
      className={className}
      width={90}
      height={155}
      decoding="async"
    />
  )
}

export function LessonLeftPage({ active, reduced }: NotePageProps) {
  const reveal = reduced || active
  return (
    <div
      className={`${styles.notePage} ${styles.noteLeft} ${reveal ? styles.noteLive : ""}`}
      data-reveal={reveal ? "true" : "false"}
    >
      <div className={styles.noteIntro}>
        <p className={styles.noteBrand} lang="en">
          LESSON NOTE
        </p>
        <h2 className={styles.noteTitle}>오늘의 배움을 기록해.</h2>
        <p className={styles.noteLead}>선생님의 피드백부터 다음 연습할 것까지.</p>
      </div>

      <div className={styles.noteVisual}>
        <div className={styles.notePhotoFrame}>
          <NoteStep step={1} reduced={reduced} active={active} className={styles.notePhotoStep}>
            <figure className={`${styles.notePolaroid} ${styles.notePolaroidTiltL}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- Figma Hi-Fi PNG */}
              <img
                src={LESSON_SRC}
                alt=""
                className={styles.notePhoto}
                width={390}
                height={844}
                decoding="async"
              />
            </figure>
          </NoteStep>

          <NoteStep step={2} reduced={reduced} active={active} className={styles.noteTapeOnPhoto}>
            <span className={styles.noteMaskTape} aria-hidden />
          </NoteStep>

          <NoteStep step={3} reduced={reduced} active={active} className={styles.noteArrowLesson}>
            <PencilArrow className={styles.notePencilArrow} />
          </NoteStep>

          <NoteStep step={4} reduced={reduced} active={active} className={styles.noteMemoLesson}>
            <p className={styles.noteHandMemo}>잊어버리기 전에 기록!</p>
          </NoteStep>

          <NoteStep step={5} reduced={reduced} active={active} className={styles.noteSparkleWrap}>
            <SparkleDoodle className={styles.noteSparkle} />
          </NoteStep>
        </div>
      </div>
    </div>
  )
}

export function PracticeRightPage({ active, reduced, onNextSpread }: NotePageProps) {
  const reveal = reduced || active
  const stopFlip = (e: React.SyntheticEvent) => {
    e.stopPropagation()
  }

  return (
    <div
      className={`${styles.notePage} ${styles.noteRight} ${reveal ? styles.noteLive : ""}`}
      data-reveal={reveal ? "true" : "false"}
    >
      <div className={styles.noteIntro}>
        <p className={styles.noteBrand} lang="en">
          PRACTICE NOTE
        </p>
        <h2 className={styles.noteTitle}>배운 것을 나의 것으로.</h2>
        <p className={styles.noteLead}>레슨노트를 펼쳐보고 오늘의 연습을 시작해.</p>
      </div>

      <div className={styles.noteVisual}>
        <div className={styles.notePhotoFrame}>
          <NoteStep step={1} reduced={reduced} active={active} className={styles.notePhotoStep}>
            <figure className={`${styles.notePolaroid} ${styles.notePolaroidTiltR}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- Figma Hi-Fi PNG */}
              <img
                src={PRACTICE_SRC}
                alt=""
                className={styles.notePhoto}
                width={390}
                height={844}
                decoding="async"
              />
            </figure>
          </NoteStep>

          <NoteStep step={2} reduced={reduced} active={active} className={styles.noteTapeOnPhoto}>
            <span className={styles.noteMaskTape} aria-hidden />
          </NoteStep>

          <NoteStep step={3} reduced={reduced} active={active} className={styles.noteArrowPractice}>
            <PencilArrow className={styles.notePencilArrow} />
          </NoteStep>

          <NoteStep step={5} reduced={reduced} active={active} className={styles.notePostItStep}>
            <aside className={styles.notePostIt}>
              <p className={styles.notePostItText}>
                <span className={styles.notePostItLine}>다음 레슨 때</span>
                <span className={styles.notePostItLine}>물어봐야지!</span>
              </p>
            </aside>
          </NoteStep>
        </div>
      </div>

      <NoteStep step={5} reduced={reduced} active={active} className={styles.noteNextStep}>
        <button
          type="button"
          className={styles.noteNextBtn}
          onClick={(e) => {
            stopFlip(e)
            onNextSpread?.()
          }}
          onPointerDown={stopFlip}
        >
          다음 레슨으로 →
        </button>
      </NoteStep>
    </div>
  )
}