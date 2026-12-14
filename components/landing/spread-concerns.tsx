"use client"

import * as React from "react"
import styles from "./book.module.css"

const DOG_SRC = "/landing/lessonnote-thinking-dog.png"

const WORRIES = [
  "선생님이 뭐라고 하셨더라…?",
  "레슨 때는 알겠는데, 혼자 하려니 막막해.",
  "다음 레슨 때 물어보려고 했는데 또 잊어버렸어!",
  "열심히 하고 있는데… 나, 잘하고 있는 걸까?",
] as const

const MEMO_SOLO = "열심히 하고 있는데도 혼자 연습하는 건 참 어렵다."
const MEMO_SHARED = "이런 고민, 나만 하는 건 아니었구나."

type ConcernsPageProps = {
  active: boolean
  reduced: boolean
}

function Step({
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
      className={`${styles.concernsStep}${className ? ` ${className}` : ""}`}
      style={{ "--concern-step": step } as React.CSSProperties}
      data-visible={reduced || active ? "true" : "false"}
    >
      {children}
    </div>
  )
}

export function ConcernsLeftPage({ active, reduced }: ConcernsPageProps) {
  const reveal = reduced || active
  return (
    <div
      className={`${styles.concernsPage} ${styles.concernsLeft} ${reveal ? styles.concernsLive : ""}`}
      data-reveal={reveal ? "true" : "false"}
    >
      <Step step={0} reduced={reduced} active={active} className={styles.concernsBrand}>
        MY LESSON NOTE
      </Step>
      <Step step={1} reduced={reduced} active={active}>
        <h2 className={styles.concernsTitle}>혹시, 너도 이런 고민이 있니?</h2>
      </Step>
      <Step step={2} reduced={reduced} active={active}>
        <p className={styles.concernsLead}>레슨과 연습 사이에서 마주하는 순간들.</p>
      </Step>
      <Step step={3} reduced={reduced} active={active} className={styles.concernsVisualBlock}>
        <div className={styles.concernsVisualGroup}>
          {/* eslint-disable-next-line @next/next/no-img-element -- 랜딩 일러스트 PNG */}
          <img
            src={DOG_SRC}
            alt=""
            className={styles.concernsDog}
            width={280}
            height={280}
            decoding="async"
          />
          <p className={styles.concernsTape} lang="en">
            Am I doing well?
          </p>
        </div>
      </Step>
    </div>
  )
}

export function ConcernsRightPage({ active, reduced }: ConcernsPageProps) {
  const reveal = reduced || active
  const [checked, setChecked] = React.useState(() => WORRIES.map(() => false))
  const memoMessage = checked.some(Boolean) ? MEMO_SHARED : MEMO_SOLO

  const stopFlip = (e: React.SyntheticEvent) => {
    e.stopPropagation()
  }

  const toggleCheck = (index: number) => {
    setChecked((prev) => {
      const next = [...prev]
      next[index] = !next[index]
      return next
    })
  }

  return (
    <div
      className={`${styles.concernsPage} ${styles.concernsRight} ${reveal ? styles.concernsLive : ""}`}
      data-reveal={reveal ? "true" : "false"}
    >
      <Step step={0} reduced={reduced} active={active}>
        <h2 className={styles.concernsRecordTitle}>나의 고민 기록</h2>
      </Step>
      <ul className={styles.concernsList} aria-label="고민 목록">
        {WORRIES.map((text, i) => (
          <li key={text} className={styles.concernsListItem}>
            <Step step={i + 1} reduced={reduced} active={active} className={styles.concernsListRow}>
              <button
                type="button"
                className={styles.concernsCheck}
                aria-pressed={checked[i]}
                aria-label={`${text} 공감하기`}
                onClick={(e) => {
                  stopFlip(e)
                  toggleCheck(i)
                }}
                onPointerDown={stopFlip}
              />
              <span className={`${styles.concernsListText}${i === 3 ? ` ${styles.concernsUnderline}` : ""}`}>
                {text}
              </span>
            </Step>
          </li>
        ))}
      </ul>
      <Step step={5} reduced={reduced} active={active} className={styles.concernsMemoStep}>
        <aside className={styles.concernsMemo} aria-live="polite" onPointerDown={stopFlip}>
          <span
            key={memoMessage}
            className={styles.concernsMemoText}
          >
            {memoMessage}
          </span>
        </aside>
      </Step>
    </div>
  )
}