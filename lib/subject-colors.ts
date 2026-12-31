export const subjectColorKeys = [
  "rose",
  "peach",
  "mustard",
  "sage",
  "sky",
  "periwinkle",
  "lilac",
] as const

export type SubjectColor = (typeof subjectColorKeys)[number]

/** 마스킹테이프 배경 — 과목 팔레트를 종이색과 mix (Figma 뮤지컬 테이프 #EAF1EB 기준 톤) */
export function subjectTapeFill(color: SubjectColor): string {
  return `color-mix(in srgb, var(--${color}) 28%, var(--background))`
}