"use client"

import * as React from "react"
import styles from "./book.module.css"

const WRITING_DOG_SRC = "/landing/lessonnote-writing-dog.png"

export const PREP_QUESTIONS = [
  "고음에서 자꾸 목에 힘이 들어가요.",
  "호흡이 풀릴 땐 어떻게 하나요?",
  "혼자 연습할 때 잘하고 있는지 모르겠어요.",
] as const

export type NextLessonSpreadProps = {
  active: boolean
  reduced: boolean
  selected: boolean[]
  shareComplete: boolean
  onToggleQuestion: (index: number) => void
  onShare: () => void
}

type StepProps = {
  step: number
  reduced: boolean
  active: boolean
  className?: string
  children: React.ReactNode
}

function PrepStep({ step, reduced, active, className, children }: StepProps) {
  return (
    <div
      className={`${styles.nextStep}${className ? ` ${className}` : ""}`}
      style={{ "--next-step": step } as React.CSSProperties}
      data-visible={reduced || active ? "true" : "false"}
    >
      {children}
    </div>
  )
}

function stopFlip(e: React.SyntheticEvent) {
  e.stopPropagation()
}

export function NextLessonLeftPage({
  active,
  reduced,
  selected,
  onToggleQuestion,
}: Omit<NextLessonSpreadProps, "shareComplete" | "onShare">) {
  const reveal = reduced || active

  return (
    <div
      className={`${styles.nextPage} ${styles.nextLeft} ${reveal ? styles.nextLive : ""}`}
      data-reveal={reveal ? "true" : "false"}
    >
      <PrepStep step={0} reduced={reduced} active={active}>
        <header className={styles.noteIntro}>
          <p className={styles.noteBrand} lang="en">
            WHILE PRACTICING
          </p>
          <h2 className={styles.noteTitle}>혼자 연습하다 보면</h2>
          <p className={styles.noteLead}>선생님에게 물어보고 싶은 것들이 생겨.</p>
        </header>
      </PrepStep>

      <PrepStep step={1} reduced={reduced} active={active} className={styles.nextLeftFlow}>
        <section className={styles.nextQuestionCard} aria-labelledby="prep-card-title">
          <h3 id="prep-card-title" className={styles.nextPostItTitle}>
            오늘의 궁금증
          </h3>
          <ul className={styles.nextQuestionList} onPointerDown={stopFlip}>
            {PREP_QUESTIONS.map((text, i) => (
              <li key={text} className={styles.nextQuestionItem}>
                <button
                  type="button"
                  className={styles.concernsCheck}
                  aria-pressed={selected[i]}
                  aria-label={`${text} 선택`}
                  onClick={(e) => {
                    stopFlip(e)
                    onToggleQuestion(i)
                  }}
                  onPointerDown={stopFlip}
                />
                <span className={styles.nextQuestionText}>{text}</span>
              </li>
            ))}
          </ul>
        </section>
        {/* eslint-disable-next-line @next/next/no-img-element -- 랜딩 일러스트 PNG, 투명 배경 */}
        <img
          src={WRITING_DOG_SRC}
          alt=""
          className={styles.nextWritingDog}
          width={280}
          height={200}
          decoding="async"
        />
      </PrepStep>

      <PrepStep step={2} reduced={reduced} active={active} className={styles.nextMemoStep}>
        <aside className={styles.concernsMemo} onPointerDown={stopFlip}>
          <span className={styles.concernsMemoText}>물어보고 싶은 질문을 골라 봐!</span>
        </aside>
      </PrepStep>
    </div>
  )
}

export function NextLessonRightPage({
  active,
  reduced,
  selected,
  shareComplete,
  onShare,
}: NextLessonSpreadProps) {
  const reveal = reduced || active
  const picked = PREP_QUESTIONS.map((text, i) => ({ text, i })).filter((item) => selected[item.i])
  const canShare = picked.length > 0 && !shareComplete

  return (
    <div
      className={`${styles.nextPage} ${styles.nextRight} ${reveal ? styles.nextLive : ""}`}
      data-reveal={reveal ? "true" : "false"}
    >
      <PrepStep step={0} reduced={reduced} active={active}>
        <header className={styles.noteIntro}>
          <p className={styles.noteBrand} lang="en">
            NEXT LESSON
          </p>
          <h2 className={styles.noteTitle}>다음 레슨을 준비해.</h2>
          <p className={styles.noteLead}>연습하면서 기록한 질문을 한곳에 모아.</p>
        </header>
      </PrepStep>

      <PrepStep step={1} reduced={reduced} active={active} className={styles.nextRightFlow}>
        <article className={styles.nextCard} onPointerDown={stopFlip}>
          <p className={styles.nextCardBrand} lang="en">
            LESSON NOTE
          </p>
          <h3 className={styles.nextCardHeading}>다음 레슨에서 물어볼 질문</h3>
          <div className={styles.nextCardMeta}>
            <span className={styles.nextSubjectTape}>뮤지컬</span>
            <span className={styles.nextCardTag}>다음 레슨</span>
          </div>
          <hr className={styles.nextCardRule} />

          <div className={styles.nextCardBody}>
            {picked.length === 0 ? (
              <p className={styles.nextCardEmpty}>앞 페이지에서 선택한 질문이 여기에 모여요.</p>
            ) : (
              <ol className={styles.nextCardList}>
                {picked.map((item, order) => (
                  <li key={item.text} className={styles.nextCardListItem}>
                    <span className={styles.nextCardNum}>{String(order + 1).padStart(2, "0")}</span>
                    <span className={styles.nextCardQ}>{item.text}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className={styles.nextCardActions}>
            {shareComplete ? (
              <div className={styles.nextShareDone} role="status" aria-live="polite">
                <p className={styles.nextShareDoneTitle}>질문 준비 완료!</p>
                <p className={styles.nextShareDoneHint}>체험 완료! 실제로 질문이 전송되지는 않아요.</p>
              </div>
            ) : (
              <button
                type="button"
                className={styles.nextShareBtn}
                disabled={!canShare}
                onClick={(e) => {
                  stopFlip(e)
                  if (picked.length > 0) onShare()
                }}
                onPointerDown={stopFlip}
              >
                질문 공유하기
              </button>
            )}
          </div>
        </article>

        <p className={styles.nextPrivacy}>공유 이미지에는 학생 이름이 표시되지 않아요.</p>

        <aside className={`${styles.concernsMemo} ${styles.nextRightMemo}`} onPointerDown={stopFlip}>
          <span className={styles.concernsMemoText}>혼자 고민하지 않아도 괜찮아.</span>
        </aside>
      </PrepStep>
    </div>
  )
}