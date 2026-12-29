"use client"

import * as React from "react"
import styles from "./book.module.css"

export type SpreadRevealVariant = "concerns" | "note" | "next"

const VARIANT = {
  concerns: { className: styles.concernsStep, cssVar: "--concern-step" },
  note: { className: styles.noteStep, cssVar: "--note-step" },
  next: { className: styles.nextStep, cssVar: "--next-step" },
} as const satisfies Record<
  SpreadRevealVariant,
  { className: string; cssVar: string }
>

export type SpreadRevealStepProps = {
  variant: SpreadRevealVariant
  step: number
  reduced: boolean
  active: boolean
  className?: string
  children: React.ReactNode
}

export function SpreadRevealStep({
  variant,
  step,
  reduced,
  active,
  className,
  children,
}: SpreadRevealStepProps) {
  const { className: baseClass, cssVar } = VARIANT[variant]
  return (
    <div
      className={`${baseClass}${className ? ` ${className}` : ""}`}
      style={{ [cssVar]: step } as React.CSSProperties}
      data-visible={reduced || active ? "true" : "false"}
    >
      {children}
    </div>
  )
}