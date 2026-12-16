"use client"

/**
 * Page-flip book engine adapted from the MIT-licensed
 * biryani-legends-template (Kedhareswer Naidu).
 * See THIRD_PARTY_NOTICES.md at the project root.
 */

import * as React from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import styles from "./book.module.css"
import { ConcernsLeftPage, ConcernsRightPage } from "./spread-concerns"
import { LessonLeftPage, PracticeRightPage } from "./spread-lesson-practice"
import {
  NextLessonLeftPage,
  NextLessonRightPage,
  PREP_QUESTIONS,
} from "./spread-next-lesson"
import {
  GrowthGardenLeftPage,
  GrowthGardenRightPage,
  GROWTH_REVIEW_ITEMS,
} from "./spread-growth-garden"
import { externalLinkTarget, externalLinks } from "@/lib/links"
import { routes } from "@/lib/routes"
import { ClosingPanel } from "./closing-panel"

const COVER_LABEL_SRC = "/landing/lessonnote-cover-sketch.svg"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)
}

const TURN_SCROLL_DURATION = 0.9
const TURN_PENDING_MS = 950

function currentTurn(
  state: React.MutableRefObject<{ t: number }>,
  pending: React.MutableRefObject<{ to: number; at: number }>,
) {
  const pend = pending.current
  return performance.now() - pend.at < TURN_PENDING_MS ? pend.to : Math.round(state.current.t)
}

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n))
}

function touchScrollableAncestor(
  root: HTMLElement,
  target: EventTarget | null,
): HTMLElement | null {
  let node = target instanceof HTMLElement ? target : null
  while (node && node !== root) {
    const oy = getComputedStyle(node).overflowY
    if ((oy === "auto" || oy === "scroll") && node.scrollHeight > node.clientHeight + 2) {
      return node
    }
    node = node.parentElement
  }
  return null
}

type SpreadContent = {
  heading: string
  body: string
  showPreviewLink?: boolean
}

const SPREADS: SpreadContent[] = [
  {
    heading: "잘해가는 과정을 기록해요",
    body: "레슨에서 배운 내용을 혼자 연습할 때도 이어갈 수 있어요. 나만의 레슨노트에 차곡차곡 남겨요.",
  },
  {
    heading: "레슨 · 연습을 한곳에",
    body: "입시·재입시 준비 과정에서 레슨 기록과 연습 노트를 한곳에서 이어가 보는 체험이에요.",
  },
  {
    heading: "다음 레슨 준비",
    body: "연습하면서 모은 질문을 다음 레슨에 전해요.",
  },
  {
    heading: "나의 성장 정원",
    body: "한 주 한 주 쌓인 기록이 꽃이 되어 피어나요.",
  },
]

const N = SPREADS.length

function CoverReplayButton({
  width,
  height,
  className,
  onReplay,
}: {
  width: number
  height: number
  className?: string
  onReplay: () => void
}) {
  return (
    <button
      type="button"
      className={className ?? styles.coverReplayBtn}
      style={width && height ? { width, height } : undefined}
      onClick={onReplay}
      aria-label="책 표지 — 처음부터 다시 보기"
    >
      <div className={`${styles.face} ${styles.coverFace}`}>
        <div className={styles.coverSpine} aria-hidden />
        <div className={`${styles.fx} ${styles.coverGrain}`} aria-hidden />
        <div className={styles.coverInner}>
          {/* eslint-disable-next-line @next/next/no-img-element -- 벡터 표지 */}
          <img src={COVER_LABEL_SRC} alt="" className={styles.coverLabel} decoding="async" />
        </div>
      </div>
    </button>
  )
}

function Arrow({ dir }: { dir: -1 | 1 }) {
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" aria-hidden>
      <path
        d={dir < 0 ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function setLeafInert(el: HTMLElement | null, inert: boolean) {
  if (!el) return
  if (inert) el.setAttribute("inert", "")
  else el.removeAttribute("inert")
}

function faceCount(leaf: HTMLElement) {
  return leaf.querySelectorAll(`:scope > .${styles.face}`).length
}

function syncLeafFacePointer(leaf: HTMLElement, buried: boolean, showBack: boolean) {
  const faces = leaf.querySelectorAll(`:scope > .${styles.face}`)
  if (faces.length < 2) {
    if (faces[0]) (faces[0] as HTMLElement).style.pointerEvents = buried ? "none" : "auto"
    return
  }
  const front = faces[0] as HTMLElement
  const back = faces[1] as HTMLElement
  if (buried) {
    front.style.pointerEvents = "none"
    back.style.pointerEvents = "none"
    return
  }
  front.style.pointerEvents = showBack ? "none" : "auto"
  back.style.pointerEvents = showBack ? "auto" : "none"
}

export function LessonNoteBook() {
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const scrollerRef = React.useRef<HTMLDivElement | null>(null)
  const stageRef = React.useRef<HTMLElement | null>(null)
  const bookRef = React.useRef<HTMLDivElement | null>(null)
  const leafRefs = React.useRef<(HTMLDivElement | null)[]>([])
  const coverRef = React.useRef<HTMLDivElement | null>(null)
  const baseRef = React.useRef<HTMLDivElement | null>(null)
  const stRef = React.useRef<ScrollTrigger | null>(null)
  const scrollTweenRef = React.useRef<gsap.core.Tween | null>(null)
  const pending = React.useRef({ to: 0, at: -1e9 })
  const state = React.useRef({ t: 0, c: 0, opened: false, idx: -1 })
  /** p.8 정원을 한 번 끝까지 본 뒤 재진입 시 즉시 표시(다른 페이지에는 complete 상태가 새지 않음) */
  const [gardenRevealDone, setGardenRevealDone] = React.useState(false)

  /** 모바일 우선 — SSR·첫 렌더와 단면 turns를 맞춰 하단 네비 하이드레이션 불일치 방지 */
  const [single, setSingle] = React.useState(true)
  const [size, setSize] = React.useState({ w: 0, h: 0, x: 0, y: 0 })
  const [reduced, setReduced] = React.useState(false)
  const [idx, setIdx] = React.useState(0)
  const [ready, setReady] = React.useState(false)
  const [prepSelected, setPrepSelected] = React.useState(() => PREP_QUESTIONS.map(() => false))
  const [prepShareComplete, setPrepShareComplete] = React.useState(false)
  const [gardenComplete, setGardenComplete] = React.useState(false)
  const [growthReviewChecked, setGrowthReviewChecked] = React.useState(() =>
    GROWTH_REVIEW_ITEMS.map(() => false),
  )
  const [showClosing, setShowClosing] = React.useState(false)

  const togglePrepQuestion = React.useCallback((index: number) => {
    setPrepSelected((prev) => {
      const next = [...prev]
      next[index] = !next[index]
      return next
    })
    setPrepShareComplete(false)
  }, [])

  const completePrepShare = React.useCallback(() => {
    setPrepShareComplete(true)
  }, [])

  const completeGardenReveal = React.useCallback(() => {
    setGardenRevealDone(true)
    setGardenComplete(true)
  }, [])

  const toggleGrowthReview = React.useCallback((index: number) => {
    setGrowthReviewChecked((prev) => {
      const next = [...prev]
      next[index] = !next[index]
      return next
    })
  }, [])

  const turns = single ? N * 2 - 1 : N - 1
  const leafCount = turns > 0 ? (single ? N * 2 - 1 : N - 1) : 0
  const spreadOf = (i: number) => (single ? Math.floor(i / 2) : i)
  const gardenRightIdx = single ? turns : -1

  const gardenRightActive = single ? idx === gardenRightIdx : spreadOf(idx) === N - 1
  const gardenCompleteForRight =
    gardenRightActive && (gardenComplete || gardenRevealDone)

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  React.useEffect(() => {
    let done = false
    const fonts = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts
    const wait = Promise.race([fonts ? fonts.ready : Promise.resolve(), new Promise<void>((r) => window.setTimeout(r, 800))])
    wait.then(() => {
      if (!done) setReady(true)
    })
    return () => {
      done = true
    }
  }, [])

  React.useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    let retry = 0
    const measure = () => {
      let W = stage.clientWidth
      let H = stage.clientHeight
      if ((W < 2 || H < 2) && retry < 16) {
        retry += 1
        requestAnimationFrame(measure)
        return
      }
      retry = 0
      const vv = window.visualViewport
      const one = W < 760 || (H > 0 && W / H < 0.95)
      if (one && vv) {
        const nextH = Math.round(vv.height)
        const prevH = Math.round(parseFloat(stage.dataset.vvHeight || "0"))
        if (!prevH || Math.abs(nextH - prevH) >= 12) {
          stage.style.height = `${nextH}px`
          stage.dataset.vvHeight = String(nextH)
        }
        W = stage.clientWidth
        H = stage.clientHeight
      } else if (!one) {
        delete stage.dataset.vvHeight
        stage.style.height = ""
      }
      const top = 56
      const bot = 52
      const availW = W - (one ? 20 : 64)
      const availH = H - top - bot - (one ? 14 : 28)
      let w: number
      let h: number
      if (one) {
        w = Math.max(240, Math.min(availW, availH * 0.7))
        h = Math.max(320, Math.min(availH, w / 0.48))
      } else {
        w = Math.max(300, Math.min(availW, availH * 1.414))
        h = w / 1.414
      }
      setSingle(one)
      setSize({ w, h, x: (W - w) / 2, y: top + (availH - h) / 2 + (one ? 7 : 14) })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(stage)
    const onViewport = () => measure()
    window.visualViewport?.addEventListener("resize", onViewport)
    window.addEventListener("resize", onViewport)
    return () => {
      ro.disconnect()
      window.visualViewport?.removeEventListener("resize", onViewport)
      window.removeEventListener("resize", onViewport)
    }
  }, [])

  const apply = React.useCallback(() => {
    const s = state.current
    const raw = s.opened ? s.t : 0
    const t = reduced ? Math.round(raw) : raw
    const leaves = leafRefs.current
    const pageIdx = single
      ? clamp(Math.round(t), 0, turns)
      : t >= s.idx
        ? Math.floor(t + 0.12)
        : Math.ceil(t - 0.12)
    /** 단면 모드 마지막 쪽(p.6 등)은 base에만 그리므로, 끝에서 leaf hit 영역이 base를 가리지 않게 한다 */
    const singleOnBase = single && turns > 0 && t >= turns - 0.02
    const coverReady = !single || s.c >= 0.995
    const focusLeaf =
      single && leafCount > 0 ? clamp(Math.round(t), 0, leafCount - 1) : -1
    const dualSpreadSettled = !single && Math.abs(t - pageIdx) <= 0.12
    const flipA = Math.floor(t)
    const flipB = Math.min(flipA + 1, Math.max(leafCount - 1, 0))

    for (let i = 0; i < leafCount; i++) {
      const el = leaves[i]
      if (!el) continue
      const p = 0.5 - 0.5 * Math.cos(clamp(t - i, 0, 1) * Math.PI)
      const lift = Math.sin(p * Math.PI)
      const midFlipSingle = single && p > 0.02 && p < 0.98
      const leafTranslateZ = single ? " translateZ(0.1px)" : ""
      el.style.transform = `rotateY(${(-180 * p).toFixed(3)}deg)${leafTranslateZ}`
      el.style.zIndex = String(p > 0 && p < 1 ? 900 : p >= 1 ? 100 + i : 600 - i)
      el.style.willChange = single && midFlipSingle ? "transform" : ""
      const visible = coverReady
        ? !singleOnBase &&
          (single
            ? midFlipSingle && flipA !== flipB
              ? i === flipA || i === flipB
              : i === focusLeaf
            : Math.abs(t - i - 0.5) < 2)
        : false
      el.style.visibility = visible ? "visible" : "hidden"
      /** 양면: folio 기준으로 완전히 넘긴 leaf만 묻음(t>pageIdx일 때 idx 지연으로 클릭 죽는 현상 방지) */
      const buriedDual = !single && p >= 0.999 && pageIdx > i + 1
      const midFlip = single ? midFlipSingle : p > 0.02 && p < 0.98
      const showBack = !single && faceCount(el) >= 2 && p >= 0.5
      const leftOfSpread = !single && pageIdx > 0 && i === pageIdx - 1
      const rightOfSpread = !single && i === pageIdx
      const spreadCarrier = leftOfSpread || rightOfSpread
      const onSpreadFace =
        spreadCarrier && (leftOfSpread ? showBack : rightOfSpread && !showBack)
      const interactive = single
        ? visible && !singleOnBase && i === focusLeaf && !midFlip
        : dualSpreadSettled && spreadCarrier && onSpreadFace
          ? visible && !buriedDual
          : visible && !buriedDual && !midFlip
      setLeafInert(el, !interactive)
      el.style.pointerEvents = interactive ? "auto" : "none"
      syncLeafFacePointer(el, buriedDual || !interactive, showBack)
      el.style.setProperty("--ln-lift", lift.toFixed(3))
      const shades = el.querySelectorAll(`:scope > .${styles.face} > .${styles.shade}`)
      const shadeFront = single && !midFlipSingle ? 0 : p * 0.85
      const shadeBack = single ? 0 : (1 - p) * 0.85
      if (shades[0]) (shades[0] as HTMLElement).style.opacity = shadeFront.toFixed(3)
      if (shades[1]) (shades[1] as HTMLElement).style.opacity = shadeBack.toFixed(3)
    }

    if (baseRef.current) {
      const baseVisible = coverReady
        ? single
          ? t >= turns - 0.02
          : t > leafCount - 2.2
        : false
      const basePointer = single
        ? baseVisible
        : baseVisible && pageIdx >= turns - 0.02
      baseRef.current.style.transform = single ? "translateZ(0.1px)" : ""
      baseRef.current.style.visibility = baseVisible ? "visible" : "hidden"
      setLeafInert(baseRef.current, !basePointer)
      baseRef.current.style.pointerEvents = basePointer ? "auto" : "none"
    }

    const cover = coverRef.current
    if (cover) {
      const c = s.c
      cover.style.transform = `rotateY(${(-180 * c).toFixed(3)}deg)`
      cover.style.zIndex = String(c > 0 && c < 1 ? 950 : c >= 1 ? 50 : 1000)
      cover.style.setProperty("--ln-lift", Math.sin(c * Math.PI).toFixed(3))
      const coverVisible =
        !(single && c >= 1) &&
        (single ? c < 0.995 || !s.opened : t < 1.6 || !s.opened)
      cover.style.visibility = coverVisible ? "visible" : "hidden"
      setLeafInert(cover, !coverVisible)
    }

    const book = bookRef.current
    if (book) {
      const shift = single ? 0 : -25 * (1 - s.c)
      book.style.transform = `translateX(${shift.toFixed(3)}%)`
      book.style.setProperty("--ln-open", String(s.c))
    }

    const st = stageRef.current
    if (st) {
      st.style.setProperty("--ln-prog", String(turns ? clamp(t / turns, 0, 1) : 0))
    }

    if (pageIdx !== s.idx && s.opened) {
      s.idx = pageIdx
      setIdx(pageIdx)
    }
  }, [reduced, single, turns, leafCount])

  React.useLayoutEffect(() => {
    if (showClosing) {
      stRef.current = null
      return
    }
    const scroller = scrollerRef.current
    if (!scroller || !size.w) return
    const s = state.current
    const ctx = gsap.context(() => {
      /** 모바일 단면: 창 스크롤과 페이지 넘김 분리 — goTo·스와이프만 t 제어 */
      if (single) {
        stRef.current = null
        return
      }
      if (reduced) {
        const st = ScrollTrigger.create({
          trigger: scroller,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            s.t = Math.round(self.progress * turns)
            apply()
          },
        })
        stRef.current = st
      } else {
        const st = ScrollTrigger.create({
          trigger: scroller,
          start: "top top",
          end: "bottom bottom",
          snap:
            turns > 0
              ? {
                  snapTo: 1 / turns,
                  duration: { min: TURN_SCROLL_DURATION, max: TURN_SCROLL_DURATION },
                  delay: 0.06,
                  ease: "sine.inOut",
                }
              : undefined,
        })
        stRef.current = st
        gsap.to(s, {
          t: turns,
          ease: "none",
          scrollTrigger: {
            trigger: scroller,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.1,
          },
          onUpdate: apply,
        })
      }
    }, scroller)
    apply()
    if (!single) ScrollTrigger.refresh()
    return () => {
      stRef.current = null
      ctx.revert()
    }
  }, [size.w > 0, turns, apply, reduced, showClosing, single])

  React.useEffect(() => {
    if (!ready || state.current.opened) return
    const s = state.current
    if (reduced) {
      s.c = 1
      s.opened = true
      apply()
      return
    }
    s.opened = true
    const tw = gsap.to(s, {
      c: 1,
      duration: 1.8,
      ease: "power3.inOut",
      delay: 0.15,
      onUpdate: apply,
    })
    apply()
    return () => {
      tw.kill()
    }
  }, [ready, reduced, apply])

  const enterClosing = React.useCallback(() => {
    if (idx < turns) return
    stRef.current?.disable()
    window.scrollTo({ top: 0, behavior: "auto" })
    setShowClosing(true)
  }, [idx, turns])

  const replayFromCover = React.useCallback(() => {
    setShowClosing(false)
    setGardenRevealDone(false)
    setGardenComplete(false)
    const s = state.current
    s.t = 0
    s.idx = -1
    setIdx(0)
    window.scrollTo({ top: 0, behavior: "auto" })
    requestAnimationFrame(() => {
      apply()
      if (!single) ScrollTrigger.refresh()
    })
  }, [apply, single])

  const goTo = React.useCallback(
    (i: number) => {
      if (showClosing) return
      const target = clamp(i, 0, turns)
      if (!turns) return
      const now = performance.now()
      const pend = pending.current
      if (pend.to === target && now - pend.at < 120) return
      pending.current = { to: target, at: now }
      scrollTweenRef.current?.kill()
      if (single) {
        if (reduced) {
          state.current.t = target
          apply()
          return
        }
        scrollTweenRef.current = gsap.to(state.current, {
          t: target,
          duration: TURN_SCROLL_DURATION,
          ease: "sine.inOut",
          overwrite: true,
          onUpdate: apply,
          onComplete: () => {
            scrollTweenRef.current = null
          },
        })
        return
      }
      const st = stRef.current
      if (!st) return
      const y = st.start + ((st.end - st.start) * target) / turns
      if (reduced) {
        state.current.t = target
        apply()
        window.scrollTo({ top: y + 1, behavior: "auto" })
        ScrollTrigger.update()
        apply()
        return
      }
      scrollTweenRef.current = gsap.to(window, {
        scrollTo: y + 1,
        duration: TURN_SCROLL_DURATION,
        ease: "sine.inOut",
        overwrite: true,
        onComplete: () => {
          scrollTweenRef.current = null
        },
      })
    },
    [turns, reduced, apply, showClosing, single],
  )

  React.useEffect(() => {
    if (!single) return
    const html = document.documentElement
    const body = document.body
    if (showClosing) {
      html.style.overscrollBehavior = ""
      body.style.overscrollBehavior = ""
      return () => {
        html.style.overscrollBehavior = ""
        body.style.overscrollBehavior = ""
      }
    }
    html.style.overscrollBehavior = "none"
    body.style.overscrollBehavior = "none"
    return () => {
      html.style.overscrollBehavior = ""
      body.style.overscrollBehavior = ""
    }
  }, [single, showClosing])

  React.useEffect(() => {
    const stage = stageRef.current
    if (!stage || showClosing) return
    const visible = () => {
      const r = stage.getBoundingClientRect()
      return r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || !visible()) return
      const tag = (e.target as HTMLElement | null)?.tagName || ""
      if (/INPUT|TEXTAREA|SELECT/.test(tag) || (e.target as HTMLElement | null)?.isContentEditable) return
      const cur = currentTurn(state, pending)
      let next = -1
      if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && !e.shiftKey)) next = cur + 1
      else if (e.key === "ArrowLeft" || e.key === "PageUp" || (e.key === " " && e.shiftKey)) next = cur - 1
      else if (e.key === "Home") next = 0
      else if (e.key === "End") next = turns
      if (next < 0 || next > turns) return
      e.preventDefault()
      goTo(next)
    }
    const touch = { sx: 0, sy: 0, base: 0, horiz: false, vertBlock: false }
    const onStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return
      touch.sx = e.touches[0].clientX
      touch.sy = e.touches[0].clientY
      touch.horiz = false
      touch.vertBlock = false
      touch.base = currentTurn(state, pending)
    }
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1) return
      const scrollEl = touchScrollableAncestor(stage, e.target)
      const dx = e.touches[0].clientX - touch.sx
      const dy = e.touches[0].clientY - touch.sy
      const vertDom =
        Math.abs(dy) > 6 && (Math.abs(dy) > Math.abs(dx) * 1.08 || touch.vertBlock)
      const horizDom = !touch.vertBlock && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15
      if (single && !scrollEl && (touch.vertBlock || vertDom)) {
        touch.vertBlock = true
        e.preventDefault()
        return
      }
      if (horizDom) {
        touch.horiz = true
        if (!scrollEl) e.preventDefault()
      }
    }
    const onEnd = (e: TouchEvent) => {
      if (!visible() || e.changedTouches.length !== 1) return
      const dx = e.changedTouches[0].clientX - touch.sx
      const dy = e.changedTouches[0].clientY - touch.sy
      if (!touch.horiz || Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.3) return
      const next = touch.base + (dx < 0 ? 1 : -1)
      if (next < 0 || next > turns) return
      goTo(next)
    }
    const onTouchCancel = () => {
      touch.horiz = false
      touch.vertBlock = false
    }
    let raf = 0
    const onMove = (e: PointerEvent) => {
      if (reduced || e.pointerType !== "mouse") return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = stage.getBoundingClientRect()
        stage.style.setProperty("--ln-px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
        stage.style.setProperty("--ln-py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
      })
    }
    window.addEventListener("keydown", onKey)
    stage.addEventListener("touchstart", onStart, { passive: true })
    stage.addEventListener("touchmove", onTouchMove, { passive: false })
    stage.addEventListener("touchend", onEnd, { passive: true })
    stage.addEventListener("touchcancel", onTouchCancel, { passive: true })
    if (!reduced) stage.addEventListener("pointermove", onMove)
    return () => {
      window.removeEventListener("keydown", onKey)
      stage.removeEventListener("touchstart", onStart)
      stage.removeEventListener("touchmove", onTouchMove)
      stage.removeEventListener("touchend", onEnd)
      stage.removeEventListener("touchcancel", onTouchCancel)
      scrollTweenRef.current?.kill()
      stage.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [goTo, turns, reduced, showClosing, single])

  const folio = (sp: number, side: number) => sp * 2 + side + 1

  const spreadActive = (sp: number, side: number) => {
    if (single) return idx === sp * 2 + side
    return spreadOf(idx) === sp
  }

  const renderSpread = (sp: number, side: number) => {
    const content = SPREADS[sp]
    if (!content) return null
    const isLeft = side === 0
    const animate = spreadActive(sp, side)

    if (sp === 0) {
      return (
        <>
          {isLeft ? (
            <ConcernsLeftPage active={animate} reduced={reduced} />
          ) : (
            <ConcernsRightPage active={animate} reduced={reduced} />
          )}
          <span
            className={styles.folioNum}
            style={isLeft ? { left: "6%" } : { right: "6%" }}
          >
            {folio(sp, side)}
          </span>
        </>
      )
    }

    if (sp === 1) {
      return (
        <>
          {isLeft ? (
            <LessonLeftPage active={animate} reduced={reduced} />
          ) : (
            <PracticeRightPage
              active={animate}
              reduced={reduced}
              onNextSpread={() => goTo(idx + 1)}
            />
          )}
          <span
            className={styles.folioNum}
            style={isLeft ? { left: "6%" } : { right: "6%" }}
          >
            {folio(sp, side)}
          </span>
        </>
      )
    }

    if (sp === 2) {
      const spreadBase = {
        active: animate,
        reduced,
        selected: prepSelected,
        onToggleQuestion: togglePrepQuestion,
      }
      return (
        <>
          {isLeft ? (
            <NextLessonLeftPage {...spreadBase} />
          ) : (
            <NextLessonRightPage
              {...spreadBase}
              shareComplete={prepShareComplete}
              onShare={completePrepShare}
            />
          )}
          <span
            className={styles.folioNum}
            style={isLeft ? { left: "6%" } : { right: "6%" }}
          >
            {folio(sp, side)}
          </span>
        </>
      )
    }

    if (sp === 3) {
      const gardenBase = {
        active: animate,
        reduced,
        gardenComplete: isLeft ? gardenComplete : gardenCompleteForRight,
        onGardenComplete: completeGardenReveal,
      }
      return (
        <>
          {isLeft ? (
            <GrowthGardenLeftPage
              active={gardenBase.active}
              reduced={gardenBase.reduced}
              reviewChecked={growthReviewChecked}
              onToggleReview={toggleGrowthReview}
            />
          ) : (
            <GrowthGardenRightPage {...gardenBase} />
          )}
          <span
            className={styles.folioNum}
            style={isLeft ? { left: "6%" } : { right: "6%" }}
          >
            {folio(sp, side)}
          </span>
        </>
      )
    }

    return (
      <>
        {isLeft ? (
          <>
            <h2 className={styles.pageHeading}>{content.heading}</h2>
            <p className={styles.pageMuted}>내지 {sp + 1} / {N}</p>
          </>
        ) : (
          <>
            <p className={styles.pageBody}>{content.body}</p>
            {content.showPreviewLink ? (
              <Link className={styles.inPageLink} href={routes.home}>
                앱 홈 미리보기
              </Link>
            ) : null}
          </>
        )}
        <span
          className={styles.folioNum}
          style={isLeft ? { left: "6%" } : { right: "6%" }}
        >
          {folio(sp, side)}
        </span>
      </>
    )
  }

  const page = (sp: number, side: number, key: string, back = false) => (
    <div className={`${styles.face} ${styles.page}${back ? ` ${styles.faceBack}` : ""}`} key={key}>
      <div className={styles.sheet} style={{ left: side ? "-100%" : 0 }}>
        <div
          className={`${styles.sheetInner}${side ? ` ${styles.sheetInnerRight}` : ""}${
            sp === 0 || sp === 1 || sp === 2 || sp === 3 ? ` ${styles.sheetInnerDiary}` : ""
          }${sp === 1 ? ` ${styles.sheetInnerNote}` : ""}${sp === 2 ? ` ${styles.sheetInnerPrep}` : ""}${
            sp === 3 ? ` ${styles.sheetInnerGarden}${side === 0 ? ` ${styles.sheetInnerGardenLeft}` : ` ${styles.sheetInnerGardenRight}`}` : ""
          }`}
        >
          {renderSpread(sp, side)}
        </div>
      </div>
      <div className={`${styles.fx} ${styles.paperGrain}`} />
      <div className={`${styles.fx} ${side ? styles.gutterR : styles.gutterL}`} />
      <div className={styles.shade} />
    </div>
  )

  const coverFace = (
    <div className={`${styles.face} ${styles.coverFace}`}>
      <div className={styles.coverSpine} aria-hidden />
      <div className={`${styles.fx} ${styles.coverGrain}`} aria-hidden />
      <div className={styles.coverInner}>
        {/* eslint-disable-next-line @next/next/no-img-element -- 벡터 표지, 래스터화 없이 SVG 직접 렌더 */}
        <img src={COVER_LABEL_SRC} alt="Lesson Note" className={styles.coverLabel} decoding="async" />
      </div>
    </div>
  )

  const leaves: { front: React.ReactNode; back: React.ReactNode | null }[] = []
  if (single) {
    for (let p = 0; p < N * 2 - 1; p++) {
      leaves.push({ front: page(Math.floor(p / 2), p % 2, `f${p}`), back: null })
    }
  } else {
    for (let i = 0; i < N - 1; i++) {
      leaves.push({ front: page(i, 1, `f${i}`), back: page(i + 1, 0, `b${i}`, true) })
    }
  }
  const u = single ? ((size.w * 2) / 100) * 1.28 : size.w / 100
  const pageLabel = single ? `p. ${idx + 1}` : `p. ${idx * 2 + 1}–${idx * 2 + 2}`
  const scrollerHeight = showClosing
    ? undefined
    : single
      ? "var(--ln-book-height)"
      : `calc(var(--ln-book-height) * ${(1 + turns * 0.9).toFixed(2)})`
  const coverW = single ? Math.min(size.w, 480) : size.w
  const coverH = size.h

  const closingEpilogue = showClosing ? (
    <div className={single ? styles.mobileEpilogue : styles.desktopEpilogue}>
      <header className={styles.barTop}>
        <div className={styles.mark}>
          <span className={styles.markTitle}>레슨노트</span>
          <span className={styles.markSub}>체험판</span>
        </div>
        <a
          className={styles.previewLink}
          href={externalLinks.betaTestApplication}
          {...externalLinkTarget}
        >
          베타 테스트 신청하기
        </a>
      </header>
      <div className={styles.closingCluster}>
        <div className={styles.closingBookCol}>
          {size.w ? <CoverReplayButton width={coverW} height={coverH} onReplay={replayFromCover} /> : null}
          <p className={styles.closingReplayHint}>책을 눌러 다시 보기</p>
        </div>
        <ClosingPanel id={single ? "landing-closing-mobile" : "landing-closing-desktop"} />
      </div>
    </div>
  ) : null

  return (
    <div
      ref={rootRef}
      className={`${styles.root}${single ? ` ${styles.single}` : ""}${showClosing && single ? ` ${styles.mobileClosed}` : ""}`}
      style={{ "--u": `${u}px` } as React.CSSProperties}
    >
      {closingEpilogue}
      <div
        ref={scrollerRef}
        className={styles.scroller}
        style={{ height: scrollerHeight, display: showClosing ? "none" : undefined }}
        aria-hidden={showClosing ? true : undefined}
      >
        <section
          ref={stageRef}
          className={styles.stage}
          aria-roledescription="book"
          aria-label="레슨노트 소개"
        >
          <header className={styles.barTop}>
            <div className={styles.mark}>
              <span className={styles.markTitle}>레슨노트</span>
              <span className={styles.markSub}>체험판</span>
            </div>
            <a
              className={styles.previewLink}
              href={externalLinks.betaTestApplication}
              {...externalLinkTarget}
            >
              베타 테스트 신청하기
            </a>
          </header>

          <div className={styles.viewport3d}>
            <div
              ref={bookRef}
              className={styles.book}
              style={{
                left: size.x,
                top: size.y,
                width: size.w,
                height: size.h,
                visibility: size.w ? "visible" : "hidden",
              }}
            >
              <div className={styles.boards} />
              <div className={styles.underL} />
              <div className={styles.underR} />
              <div ref={baseRef} className={styles.leaf} style={{ zIndex: 1 }}>
                {page(N - 1, 1, "base")}
              </div>
              {leaves.map((l, i) => (
                <div
                  key={single ? `s${i}` : `d${i}`}
                  ref={(el) => {
                    leafRefs.current[i] = el
                  }}
                  className={styles.leaf}
                >
                  {l.front}
                  {l.back}
                </div>
              ))}
              <div ref={coverRef} className={styles.leaf} style={{ zIndex: 1000 }}>
                {coverFace}
                {!single && page(0, 0, "cover-back", true)}
              </div>
            </div>
          </div>

          <footer className={styles.barBottom}>
            <span className={styles.hint}>스크롤 · 스와이프 · ← → 로 넘기기</span>
            <span className={styles.folio} aria-live="polite">
              {pageLabel}
            </span>
            <SpreadStatus spread={spreadOf(idx)} />
            <div className={styles.nav}>
              <button
                type="button"
                className={styles.navBtn}
                aria-label="이전 페이지"
                disabled={idx <= 0}
                onClick={() => goTo(idx - 1)}
              >
                <Arrow dir={-1} />
              </button>
              <div className={styles.navNextWrap}>
                {idx >= turns && !showClosing ? (
                  <p className={styles.navCoachBubble} aria-hidden>
                    여기를 눌러 보아요!
                  </p>
                ) : null}
                <button
                  type="button"
                  className={styles.navBtn}
                  aria-label={idx >= turns ? "종료 화면 보기" : "다음 페이지"}
                  disabled={showClosing}
                  onClick={() => (idx >= turns ? enterClosing() : goTo(idx + 1))}
                >
                  <Arrow dir={1} />
                </button>
              </div>
            </div>
          </footer>
          <div className={styles.progress} />
        </section>
      </div>
    </div>
  )
}

/** 스크린 리더용 현재 스프레드 (시각적 변화 없음) */
function SpreadStatus({ spread }: { spread: number }) {
  return (
    <span className={styles.visuallyHidden} aria-live="polite">
      {spread + 1}번째 내지
    </span>
  )
}