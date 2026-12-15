"use client"

import * as React from "react"
import styles from "./book.module.css"

const GARDEN_BASE = "/landing/garden"

const P7_SPRIG_SRC = `${GARDEN_BASE}/sprig-green.png`

export const GROWTH_REVIEW_ITEMS = [
  "레슨에서 배운 내용을 다시 확인했어요.",
  "혼자 연습한 과정도 기록했어요.",
  "궁금했던 질문을 정리했어요.",
] as const

/** 고정 상대 좌표(%) · 가용 영역에 분산 배치 */
const GARDEN_STICKERS = [
  { src: `${GARDEN_BASE}/leaf-green.png`, w: 45, h: 84, left: 20, top: 70, rotate: -12, u: 4, kind: "sprout" as const },
  { src: `${GARDEN_BASE}/sprig-green.png`, w: 75, h: 121, left: 16, top: 50, rotate: 10, u: 5.4, kind: "sprout" as const },
  { src: `${GARDEN_BASE}/sprig-light.png`, w: 84, h: 126, left: 80, top: 56, rotate: -7, u: 5.4, kind: "sprout" as const },
  { src: `${GARDEN_BASE}/sprig-right.png`, w: 76, h: 93, left: 84, top: 74, rotate: 14, u: 5, kind: "sprout" as const },
  { src: `${GARDEN_BASE}/tulip-red.png`, w: 75, h: 134, left: 26, top: 30, rotate: -8, u: 6.2, kind: "flower" as const },
  { src: `${GARDEN_BASE}/flower-pink-large.png`, w: 115, h: 105, left: 48, top: 50, rotate: 4, u: 7, kind: "flower" as const },
  { src: `${GARDEN_BASE}/flower-yellow.png`, w: 87, h: 80, left: 68, top: 46, rotate: -11, u: 6.2, kind: "flower" as const },
  { src: `${GARDEN_BASE}/flower-pink.png`, w: 85, h: 83, left: 14, top: 54, rotate: 9, u: 6, kind: "flower" as const },
  { src: `${GARDEN_BASE}/flower-peach.png`, w: 66, h: 58, left: 58, top: 66, rotate: -4, u: 5.2, kind: "flower" as const },
  { src: `${GARDEN_BASE}/flower-orange.png`, w: 62, h: 59, left: 38, top: 60, rotate: 12, u: 5, kind: "flower" as const },
  { src: `${GARDEN_BASE}/flower-violet.png`, w: 73, h: 70, left: 86, top: 66, rotate: -10, u: 5.4, kind: "flower" as const },
  { src: `${GARDEN_BASE}/flower-blue.png`, w: 59, h: 59, left: 22, top: 78, rotate: 5, u: 4.8, kind: "flower" as const },
  { src: `${GARDEN_BASE}/flower-pink-small.png`, w: 53, h: 49, left: 60, top: 38, rotate: -14, u: 4.4, kind: "flower" as const },
  { src: `${GARDEN_BASE}/flower-pink-outline.png`, w: 81, h: 77, left: 44, top: 76, rotate: 6, u: 5.6, kind: "flower" as const },
  { src: `${GARDEN_BASE}/flower-purple-outline.png`, w: 84, h: 76, left: 72, top: 42, rotate: -2, u: 5.5, kind: "flower" as const },
  { src: `${GARDEN_BASE}/flower-orange-outline.png`, w: 66, h: 64, left: 32, top: 72, rotate: -9, u: 5.2, kind: "flower" as const },
  { src: `${GARDEN_BASE}/flower-yellow-outline.png`, w: 72, h: 66, left: 52, top: 36, rotate: 7, u: 5.2, kind: "flower" as const },
] as const

const SPRIG_COUNT = GARDEN_STICKERS.filter((s) => s.kind === "sprout").length
const GARDEN_DURATION_MS = 4000

function stickerDelay(index: number) {
  if (index < SPRIG_COUNT) {
    return 120 + index * 130
  }
  const flowerIndex = index - SPRIG_COUNT
  const flowerCount = GARDEN_STICKERS.length - SPRIG_COUNT
  const flowerSpan = GARDEN_DURATION_MS - 900
  const step = flowerSpan / Math.max(flowerCount - 1, 1)
  return 680 + flowerIndex * step
}

export type GrowthGardenSpreadProps = {
  active: boolean
  reduced: boolean
  gardenComplete: boolean
  onGardenComplete: () => void
}

export type GrowthGardenLeftProps = {
  active: boolean
  reduced: boolean
  reviewChecked: boolean[]
  onToggleReview: (index: number) => void
}

function stopFlip(e: React.SyntheticEvent) {
  e.stopPropagation()
}

export function GrowthGardenLeftPage({ active, reduced, reviewChecked, onToggleReview }: GrowthGardenLeftProps) {
  const visible = reduced || active
  const checkedCount = reviewChecked.filter(Boolean).length
  const total = GROWTH_REVIEW_ITEMS.length

  return (
    <div
      className={`${styles.growthPage} ${styles.growthLeft}`}
      data-reveal={visible ? "true" : "false"}
    >
      <header className={styles.noteIntro}>
        <p className={styles.noteBrand} lang="en">
          MY LITTLE STEPS
        </p>
        <h2 className={styles.noteTitle}>하루하루 기록을 쌓다 보면</h2>
        <p className={styles.noteLead}>보이지 않던 나의 변화가 보여요.</p>
      </header>

      <div className={styles.growthLeftFlow}>
        <article
          className={styles.growthWeeklyCard}
          aria-labelledby="growth-weekly-title"
          onPointerDown={stopFlip}
        >
          <h3 id="growth-weekly-title" className={styles.growthWeeklyTitle}>
            이번 주 나의 성장 기록
          </h3>
          <div className={styles.growthStatCols} aria-label="체험용 기록 횟수">
            <div className={styles.growthStatCol}>
              <span className={styles.growthStatLabel}>레슨 기록</span>
              <p className={styles.growthStatValue}>
                <strong className={styles.growthStatNum}>1</strong>
                <span className={styles.growthStatUnit}>회</span>
              </p>
            </div>
            <div className={styles.growthStatCol}>
              <span className={styles.growthStatLabel}>연습 기록</span>
              <p className={styles.growthStatValue}>
                <strong className={styles.growthStatNum}>3</strong>
                <span className={styles.growthStatUnit}>회</span>
              </p>
            </div>
          </div>
          <div className={styles.growthWeeklySubheadRow}>
            <h4 className={styles.growthWeeklySubhead}>이번 주 돌아보기</h4>
            <span className={styles.growthReviewCount} aria-live="polite">
              {checkedCount}/{total}
            </span>
          </div>
          <ul className={styles.growthReviewList}>
            {GROWTH_REVIEW_ITEMS.map((line, i) => (
              <li key={line} className={styles.growthReviewItem}>
                <button
                  type="button"
                  className={styles.concernsCheck}
                  aria-pressed={reviewChecked[i]}
                  aria-label={`${line} 체크`}
                  onClick={(e) => {
                    stopFlip(e)
                    onToggleReview(i)
                  }}
                  onPointerDown={stopFlip}
                />
                <span className={styles.growthReviewText}>{line}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* eslint-disable-next-line @next/next/no-img-element -- 랜딩 정원 PNG 스티커 */}
        <img
          src={P7_SPRIG_SRC}
          alt=""
          className={styles.growthSproutDecor}
          width={75}
          height={121}
          decoding="async"
        />
      </div>
    </div>
  )
}

export function GrowthGardenRightPage({
  active,
  reduced,
  gardenComplete,
  onGardenComplete,
}: GrowthGardenSpreadProps) {
  const reveal = reduced || active || gardenComplete
  const settled = reduced || gardenComplete
  const playing = active && !settled

  React.useEffect(() => {
    if (reduced && active && !gardenComplete) {
      onGardenComplete()
    }
  }, [reduced, active, gardenComplete, onGardenComplete])

  React.useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => {
      onGardenComplete()
    }, GARDEN_DURATION_MS)
    return () => window.clearTimeout(id)
  }, [playing, onGardenComplete])

  const stickerInView = settled || playing

  return (
    <div
      className={`${styles.growthPage} ${styles.growthRight}`}
      data-reveal={reveal ? "true" : "false"}
      data-garden-complete={settled ? "true" : "false"}
      data-garden-playing={playing ? "true" : "false"}
    >
      <header className={`${styles.noteIntro} ${styles.growthRightIntro}`}>
        <p className={styles.noteBrand} lang="en">
          MY GROWTH GARDEN
        </p>
        <h2 className={styles.noteTitle}>어느새 나만의 정원이 피어나요.</h2>
        <p className={styles.noteLead}>한 주 한 주 쌓인 기록이 꽃이 되어.</p>
      </header>

      <div className={styles.growthGardenStage}>
        <div className={styles.growthGardenPlot} aria-hidden>
          {GARDEN_STICKERS.map((sticker, index) => (
            // eslint-disable-next-line @next/next/no-img-element -- Figma 정원 컬러 PNG 에셋
            <img
              key={sticker.src}
              src={sticker.src}
              alt=""
              width={sticker.w}
              height={sticker.h}
              decoding="async"
              className={styles.growthSticker}
              data-visible={stickerInView ? "true" : "false"}
              data-kind={sticker.kind}
              style={
                {
                  "--g-left": `${sticker.left}%`,
                  "--g-top": `${sticker.top}%`,
                  "--g-rot": `${sticker.rotate}deg`,
                  "--g-u": sticker.u,
                  "--g-delay": `${stickerDelay(index)}ms`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      </div>

      <div className={styles.growthMemoStep}>
        <aside
          className={`${styles.concernsMemo} ${styles.growthRightMemo}`}
          data-visible={settled || playing ? "true" : "false"}
          data-garden-playing={playing ? "true" : "false"}
          onPointerDown={stopFlip}
        >
          <span
            className={`${styles.concernsMemoText}${settled ? ` ${styles.concernsMemoTextInstant}` : ""}`}
          >
            <span className={styles.growthPostItLine}>한 주의 성장 기록,</span>
            <span className={styles.growthPostItLine}>꽃 한 송이.</span>
          </span>
        </aside>
      </div>
    </div>
  )
}