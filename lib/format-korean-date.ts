/** `2026-11-04` → `2026년 11월 4일` */
export function formatKoreanDateLabel(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map((part) => Number(part))
  if (!y || !m || !d) return isoDate
  return `${y}년 ${m}월 ${d}일`
}

export function isoDateFromLocal(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

/** `yyyy-mm-dd` → 로컬 자정 기준 `Date` */
export function parseIsoDateLocal(isoDate: string): Date | undefined {
  const [y, m, d] = isoDate.split("-").map((part) => Number(part))
  if (!y || !m || !d) return undefined
  return new Date(y, m - 1, d)
}