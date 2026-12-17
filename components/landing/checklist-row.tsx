"use client"

import * as React from "react"
import styles from "./book.module.css"

function stopFlip(e: React.SyntheticEvent) {
  e.stopPropagation()
}

export type ChecklistRowProps = {
  pressed: boolean
  onToggle: () => void
  ariaLabel: string
  text: string
  textClassName: string
  textExtraClassName?: string
}

export function ChecklistRow({
  pressed,
  onToggle,
  ariaLabel,
  text,
  textClassName,
  textExtraClassName,
}: ChecklistRowProps) {
  const mergedTextClass = textExtraClassName
    ? `${textClassName} ${textExtraClassName}`
    : textClassName

  return (
    <button
      type="button"
      className={styles.checklistRowHit}
      aria-pressed={pressed}
      aria-label={ariaLabel}
      onClick={(e) => {
        stopFlip(e)
        onToggle()
      }}
      onPointerDown={stopFlip}
    >
      <span className={styles.concernsCheck} aria-hidden="true" />
      <span className={mergedTextClass}>{text}</span>
    </button>
  )
}