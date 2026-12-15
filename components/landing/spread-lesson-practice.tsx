"use client"

import * as React from "react"
import styles from "./book.module.css"

const LESSON_SRC = "/landing/lessonnote-lesson-preview.png"
const PRACTICE_SRC = "/landing/lessonnote-practice-preview.png"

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

function NotePolaroid({
  src,
  tiltClass,
}: {
  src: string
  tiltClass: string
}) {
  return (
    <figure className={`${styles.notePolaroid} ${tiltClass}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- Figma Hi-Fi PNG */}
      <img
        src={src}
        alt=""
        className={styles.notePhoto}
        width={390}
        height={844}
        decoding="async"
      />
    </figure>
  )
}

function PhotoBlock({
  src,
  tiltClass,
  reduced,
  active,
  adornment,
}: {
  src: string
  tiltClass: string
  reduced: boolean
  active: boolean
  adornment?: React.ReactNode
}) {
  return (
    <div className={styles.notePolaroidWrap}>
      <NoteStep step={1} reduced={reduced} active={active} className={styles.notePhotoStage}>
        <NotePolaroid src={src} tiltClass={tiltClass} />
      </NoteStep>
      <NoteStep step={2} reduced={reduced} active={active} className={styles.noteTapeOnPhoto}>
        <span className={styles.noteMaskTape} aria-hidden />
      </NoteStep>
      {adornment}
    </div>
  )
}

export function LessonLeftPage({ active, reduced }: NotePageProps) {
  const reveal = reduced || active
  return (
    <div
      className={`${styles.notePage} ${styles.noteLeft} ${reveal ? styles.noteLive : ""}`}
      data-reveal={reveal ? "true" : "false"}
    >
      <header className={styles.noteIntro}>
        <p className={styles.noteBrand} lang="en">
          LESSON NOTE
        </p>
        <h2 className={styles.noteTitle}>오늘의 배움을 기록해.</h2>
        <p className={styles.noteLead}>선생님의 피드백부터 다음 연습할 것까지.</p>
      </header>

      <div className={`${styles.notePhotoZone} ${styles.notePhotoZoneLesson}`}>
        <PhotoBlock
          src={LESSON_SRC}
          tiltClass={styles.notePolaroidTiltL}
          reduced={reduced}
          active={active}
        />
        <NoteStep step={3} reduced={reduced} active={active} className={styles.noteMemoBelow}>
          <p className={styles.noteHandMemo}>잊어버리기 전에 기록!</p>
        </NoteStep>
      </div>

      <div className={styles.noteBottomStack} aria-hidden>
        <div className={styles.noteCtaRow}>
          <div className={styles.noteCtaSpacer} />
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
      <header className={styles.noteIntro}>
        <p className={styles.noteBrand} lang="en">
          PRACTICE NOTE
        </p>
        <h2 className={styles.noteTitle}>배운 것을 나의 것으로.</h2>
        <p className={styles.noteLead}>레슨노트를 펼쳐보고 오늘의 연습을 시작해.</p>
      </header>

      <div className={`${styles.notePhotoZone} ${styles.notePhotoZonePractice}`}>
        <PhotoBlock
          src={PRACTICE_SRC}
          tiltClass={styles.notePolaroidTiltR}
          reduced={reduced}
          active={active}
          adornment={
            <NoteStep step={3} reduced={reduced} active={active} className={styles.notePostItOverlap}>
              <aside className={styles.notePostIt}>
                <p className={styles.notePostItText}>
                  <span className={styles.notePostItLine}>다음 레슨 때</span>
                  <span className={styles.notePostItLine}>물어봐야지!</span>
                </p>
              </aside>
            </NoteStep>
          }
        />
        <div className={styles.noteCaptionSpacer} aria-hidden />
      </div>

      <div className={styles.noteBottomStack}>
        <div className={styles.noteCtaRow}>
          <NoteStep step={4} reduced={reduced} active={active} className={styles.noteNextStep}>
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
      </div>
    </div>
  )
}