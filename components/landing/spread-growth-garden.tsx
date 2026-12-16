"use client"

import * as React from "react"
import styles from "./book.module.css"

const GARDEN_BASE = "/landing/garden"

const GRASS_BACKGROUND_SRC = `${GARDEN_BASE}/grass-background.png`
const GRASS_ASPECT_W = 1312
const GRASS_ASPECT_H = 1199

export const GROWTH_REVIEW_ITEMS = [
  "레슨에서 배운 내용을 다시 확인했어요.",
  "혼자 연습한 과정도 기록했어요.",
  "궁금했던 질문을 정리했어요.",
] as const

/** 4×4 그리드 16칸 · fill=셀 대비 % · 행마다 색·종 섞음 */
const GARDEN_GRID_STICKERS = [
  { src: `${GARDEN_BASE}/tulip-red.png`, w: 75, h: 134, col: 1, row: 1, rotate: -7, fillW: 0.74, fillH: 0.88, nx: "2%", ny: "8%", kind: "flower" as const, seq: 6 },
  { src: `${GARDEN_BASE}/flower-blue.png`, w: 59, h: 59, col: 2, row: 1, rotate: 5, fillW: 0.82, fillH: 0.8, nx: "-3%", ny: "4%", kind: "flower" as const, seq: 5 },
  { src: `${GARDEN_BASE}/flower-yellow-outline.png`, w: 72, h: 66, col: 3, row: 1, rotate: 8, fillW: 0.84, fillH: 0.78, nx: "4%", ny: "3%", kind: "flower" as const, seq: 12 },
  { src: `${GARDEN_BASE}/sprig-light.png`, w: 84, h: 126, col: 4, row: 1, rotate: -6, fillW: 0.72, fillH: 0.86, nx: "-5%", ny: "10%", kind: "sprout" as const, seq: 2 },
  { src: `${GARDEN_BASE}/flower-pink.png`, w: 85, h: 83, col: 1, row: 2, rotate: 9, fillW: 0.8, fillH: 0.82, nx: "5%", ny: "-3%", kind: "flower" as const, seq: 10 },
  { src: `${GARDEN_BASE}/flower-orange.png`, w: 62, h: 59, col: 2, row: 2, rotate: 11, fillW: 0.84, fillH: 0.8, nx: "-2%", ny: "5%", kind: "flower" as const, seq: 9 },
  { src: `${GARDEN_BASE}/flower-violet.png`, w: 73, h: 70, col: 3, row: 2, rotate: -9, fillW: 0.82, fillH: 0.82, nx: "3%", ny: "-4%", kind: "flower" as const, seq: 13 },
  { src: `${GARDEN_BASE}/flower-pink-large.png`, w: 115, h: 105, col: 4, row: 2, rotate: 5, fillW: 0.88, fillH: 0.8, nx: "-4%", ny: "-5%", kind: "flower" as const, seq: 8 },
  { src: `${GARDEN_BASE}/sprig-green.png`, w: 75, h: 121, col: 1, row: 3, rotate: 9, fillW: 0.7, fillH: 0.9, nx: "6%", ny: "6%", kind: "sprout" as const, seq: 0 },
  { src: `${GARDEN_BASE}/flower-peach.png`, w: 66, h: 58, col: 2, row: 3, rotate: -5, fillW: 0.86, fillH: 0.78, nx: "-4%", ny: "4%", kind: "flower" as const, seq: 4 },
  { src: `${GARDEN_BASE}/flower-purple-outline.png`, w: 84, h: 76, col: 3, row: 3, rotate: -3, fillW: 0.83, fillH: 0.8, nx: "2%", ny: "-3%", kind: "flower" as const, seq: 14 },
  { src: `${GARDEN_BASE}/flower-yellow.png`, w: 87, h: 80, col: 4, row: 3, rotate: -10, fillW: 0.81, fillH: 0.82, nx: "-3%", ny: "5%", kind: "flower" as const, seq: 11 },
  { src: `${GARDEN_BASE}/leaf-green.png`, w: 45, h: 84, col: 1, row: 4, rotate: -11, fillW: 0.78, fillH: 0.86, nx: "4%", ny: "-5%", kind: "sprout" as const, seq: 1 },
  { src: `${GARDEN_BASE}/flower-pink-outline.png`, w: 81, h: 77, col: 2, row: 4, rotate: 6, fillW: 0.84, fillH: 0.8, nx: "-2%", ny: "3%", kind: "flower" as const, seq: 15 },
  { src: `${GARDEN_BASE}/flower-pink-small.png`, w: 53, h: 49, col: 3, row: 4, rotate: -13, fillW: 0.8, fillH: 0.76, nx: "5%", ny: "-2%", kind: "flower" as const, seq: 7 },
  { src: `${GARDEN_BASE}/sprig-right.png`, w: 76, h: 93, col: 4, row: 4, rotate: 13, fillW: 0.76, fillH: 0.84, nx: "-5%", ny: "-4%", kind: "sprout" as const, seq: 3 },
] as const

const SPRIG_COUNT = GARDEN_GRID_STICKERS.filter((s) => s.kind === "sprout").length
const STICKER_COUNT = GARDEN_GRID_STICKERS.length
const GARDEN_DURATION_MS = 4500
/** 잔디밭 페이드인 후 스티커 시퀀스 시작 */
const GRASS_REVEAL_MS = 520
const GARDEN_POST_IT_DELAY_MS = GARDEN_DURATION_MS - 300

function stickerDelay(seq: number) {
  if (seq < SPRIG_COUNT) {
    return GRASS_REVEAL_MS + 100 + seq * 125
  }
  const flowerIndex = seq - SPRIG_COUNT
  const flowerCount = STICKER_COUNT - SPRIG_COUNT
  const flowerSpan = GARDEN_DURATION_MS - GRASS_REVEAL_MS - 1100
  const step = flowerSpan / Math.max(flowerCount - 1, 1)
  return GRASS_REVEAL_MS + 720 + flowerIndex * step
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
  const reveal = reduced || active
  const settled = reduced || (active && gardenComplete)
  const playing = active && !reduced && !settled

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

  const stickerInView = active && (playing || settled)

  return (
    <div
      className={`${styles.growthPage} ${styles.growthRight}`}
      data-reveal={reveal ? "true" : "false"}
      data-garden-complete={settled ? "true" : "false"}
      data-garden-playing={playing ? "true" : "false"}
      style={{ "--garden-postit-delay": `${GARDEN_POST_IT_DELAY_MS}ms` } as React.CSSProperties}
    >
      <header
        className={`${styles.noteIntro} ${styles.growthRightIntro}${active ? ` ${styles.growthRightIntroLive}` : ""}`}
      >
        <p className={styles.noteBrand} lang="en">
          MY GROWTH GARDEN
        </p>
        <h2 className={styles.noteTitle}>어느새 나만의 정원이 피어나요.</h2>
        <p className={styles.noteLead}>한 주 한 주 쌓인 기록이 꽃이 되어.</p>
      </header>

      <div className={styles.growthGardenStage}>
        <div
          className={styles.growthGardenMeadow}
          aria-hidden
          style={{ aspectRatio: `${GRASS_ASPECT_W} / ${GRASS_ASPECT_H}` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- 정원 잔디밭 PNG 배경 */}
          <img
            src={GRASS_BACKGROUND_SRC}
            alt=""
            width={GRASS_ASPECT_W}
            height={GRASS_ASPECT_H}
            decoding="async"
            className={styles.growthGardenGrass}
            data-visible={stickerInView ? "true" : "false"}
          />
          <div className={styles.growthGardenPlot}>
          {GARDEN_GRID_STICKERS.map((sticker) => (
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
                  gridColumn: sticker.col,
                  gridRow: sticker.row,
                  "--g-rot": `${sticker.rotate}deg`,
                  "--g-fill-w": sticker.fillW,
                  "--g-fill-h": sticker.fillH,
                  "--g-nx": sticker.nx,
                  "--g-ny": sticker.ny,
                  "--g-delay": `${stickerDelay(sticker.seq)}ms`,
                } as React.CSSProperties
              }
            />
          ))}
          </div>
        </div>
      </div>

      <div className={styles.growthMemoStep}>
        <aside
          className={`${styles.concernsMemo} ${styles.growthRightMemo}`}
          data-visible={active && (settled || playing) ? "true" : "false"}
          data-garden-playing={playing ? "true" : "false"}
          onPointerDown={stopFlip}
        >
          <span
            className={`${styles.concernsMemoText}${settled ? ` ${styles.concernsMemoTextInstant}` : ""}`}
          >
            <span className={styles.growthPostItLine}>꾸준히 쌓아온 연습의 시간,</span>
            <span className={styles.growthPostItLine}>나만의 정원으로 피어나다.</span>
          </span>
        </aside>
      </div>
    </div>
  )
}