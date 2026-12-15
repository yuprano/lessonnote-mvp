"use client"

import Link from "next/link"
import { routes } from "@/lib/routes"
import styles from "./book.module.css"

type ClosingPanelProps = {
  id?: string
}

export function ClosingPanel({ id }: ClosingPanelProps) {
  return (
    <aside className={styles.closingPanel} id={id} aria-labelledby={id ? `${id}-title` : undefined}>
      <p className={styles.closingEyebrow} lang="en">
        MY LESSON NOTE
      </p>
      <h2 className={styles.closingTitle} id={id ? `${id}-title` : undefined}>
        보이지 않던 나의 성장을 발견하고,
        <br />
        다음 연습의 방향을 찾다.
      </h2>
      <p className={styles.closingPhilosophy}>
        잘하는 사람을 위한 기록장이 아니라,
        <br />
        잘해가는 과정을 발견하는 기록장.
      </p>
      <p className={styles.closingLead}>오늘의 배움을 레슨노트에 담아보세요.</p>
      <div className={styles.closingActions}>
        <Link className={styles.closingCtaPrimary} href={routes.home}>
          레슨노트 미리보기
        </Link>
      </div>
    </aside>
  )
}