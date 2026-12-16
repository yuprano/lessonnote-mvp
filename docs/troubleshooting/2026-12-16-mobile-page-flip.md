# 모바일 페이지 넘김·iOS 렌더링 트러블슈팅 (2026-12-16)

STEP 09-01 — 랜딩 책(`LessonNoteBook`) 모바일 실기 검수 및 회귀 수정 기록.

**상태:** 실제 아이폰 최종 회귀 검수 9개 항목 통과, 구현 승인(커밋 전 문서화).

---

## 1. 문제 발생 배경

- 대상: 랜딩 `/` — GSAP·ScrollTrigger 기반 3D 책 넘김(`components/landing/lesson-note-book.tsx`).
- 맥락: 모바일 스와이프 시 **한 번에 두 장 넘어감**, 속도 불균일, 전환 중 겹침·깨짐, 로딩 지연 등이 보고됨.
- 이후 **실제 아이폰(Safari·Chrome)** 으로 LAN 개발 서버(`http://192.168.219.102:3000/`) 검수 시, **중앙 다이어리 영역이 완전히 비는 치명적 오류**가 추가로 발견됨.
- Playwright **Chromium** 모바일 에뮬레이션에서는 일부 시나리오가 통과해, **자동화만으로는 iOS 이슈를 놓칠 수 있음**이 확인됨.

---

## 2. 실제 아이폰에서 발견된 오류 목록

검수·수정 과정에서 다룬 증상(최종 회귀 9항목 통과 기준으로 해소).

| 구분 | 증상 |
|------|------|
| 넘김 | 스와이프 한 번에 **두 페이지** 이동, 속도 들쭉날쭉 |
| 렌더 | 헤더·`p.1`·화살표는 보이나 **책 본문 영역 빈 화면** |
| 전환 | 페이지 넘기는 동안 **이전/다음 leaf 겹침**, 깜빡임 |
| 스크롤 | 세로 스와이프가 **창 스크롤**과 겹쳐 페이지 인덱스가 어긋남 |
| 정원(p.8) | 비활성 페이지에서 소개·애니 **노출**, `gardenComplete` **상태 누수** |
| 정원 | 재진입 시 **타이머·애니 재시작** |
| iOS | **overscroll**·`scrollTo` 복원과 충돌, 주소창·`visualViewport` 높이 변화 |
| WebKit | 3D leaf **compositing** 이슈(겹침·가림) |

**별도 과제(이번 스코프 외):** 초기 로딩 지연, 로딩 중 레이아웃 깨짐 — 문서화만 하고 미해결로 남김.

---

## 3. 초기 원인 가설과 수정 과정

### 3.1 스와이프 이중 넘김 (확인된 메커니즘)

- **가설:** 가로 스와이프 `touchend`에서 `Math.round(state.t) ± 1`을 쓰는 동안, 손가락 움직임에 딸린 **세로 pan**으로 `window` 스크롤이 먼저 진행되어 `t`가 이미 올라간 뒤 한 장을 더 더함.
- **대응:** `touchstart` 시점의 `touch.base`(pending·`currentTurn` 반영) 기준 ±1, `touchmove`에서 가로/세로 판별·`preventDefault`, `goTo`는 GSAP **고정 duration** + `ScrollToPlugin`(PC).

### 3.2 iOS 빈 화면 (확인된 메커니즘)

- **가설 1:** `size.w === 0` → `.book`에 `visibility: hidden` → 회색 스테이지만 보임.  
  **확인:** Playwright WebKit에서 `book` 인라인 `0px`·`hidden` 재현.
- **가설 2:** 스와이프 수정 중 입력 `useEffect` 의존성에 `ready`, `size.w` 추가 → React 19에서 **의존성 배열 길이 변경** 오류 → 클라이언트 effect·측정 실패.  
  **확인:** 개발 서버 브라우저 콘솔에 `useEffect changed size between renders` 류 메시지, 복구 후 WebKit에서 `size.w` 정상·표지 노출.
- **추정:** iOS 실기에서도 동일한 깨진 클라이언트 번들/캐시가 남으면 같은 빈 화면이 재현될 수 있음(강력 새로고침·최신 빌드로 완화).

### 3.3 모바일·PC 구조 통합 한계 (설계 결론)

- PC: **창 스크롤 + ScrollTrigger scrub/snap**이 `t`의 단일 소스.
- 모바일 단면: 창 스크롤과 스와이프가 **같은 축을 공유**하면 충돌이 반복됨.
- **결론:** `single`일 때 ScrollTrigger 기반 넘김을 끊고, **`goTo`가 `state.t`만 GSAP tween** — 모바일과 PC **넘김 구조 분리**.

### 3.4 WebKit 3D·정원 (확인 + CSS/상태 정리)

- 단면 leaf 가시성: 넘김 중 **flipA/flipB 두 leaf만** 노출, 표지 열림 전 leaf 숨김.
- `translateZ(0.1px)`, `will-change`는 **넘김 중에만** — 상시 compositing 부담 완화.
- 정원: `active`·`gardenRevealDone`·`gardenCompleteForRight`로 **비활성 spread 애니·complete 누수** 차단; `data-garden-playing`일 때만 `will-change`.

---

## 4. 실패했던 접근 및 이유

| 접근 | 실패 이유 |
|------|-----------|
| 스와이프만 손보고 **창 스크롤 기반 `t` 유지**(모바일) | 세로 드리프트와 `touchend`가 계속 겹침 |
| `useEffect` deps에 `ready`, `size.w` 추가 + early return | React 19 **deps 길이 불변** 위반 → hydration/effect 중단 → `size.w` 영구 0 |
| 렌더 중 `ref.current` 갱신 | eslint `react-hooks/refs` — 렌더 중 ref 쓰기 금지 |
| Chromium만으로 “iOS 통과” 판정 | WebKit blank·scroll 동작 차이; **합성 터치 이벤트**는 실제 스와이프와 다름 |
| PC와 동일하게 모바일에서 `window.scrollTo(smooth)` + snap | 속도 불일치·snap 이중 개입 |
| 정원 `gardenComplete`만 전역 사용 | 다른 페이지에 **완료 UI/타이머 상태 누수** |

---

## 5. 최종 해결 방법 (요약)

1. **모바일(`single`):** ScrollTrigger로 `t` 구동 중단 → `gsap.to(state, { t, onUpdate: apply })`; scroller 높이 `100dvh` 고정.
2. **PC:** 기존 스크롤 + `ScrollToPlugin`으로 `goTo`, snap duration `TURN_SCROLL_DURATION`(0.9s) 통일.
3. **스와이프:** `touch.base` 기준 1장, `touchmove` 가로/세로 분기, 내부 `overflow-y: auto` 영역은 `touchScrollableAncestor`로 세로 허용.
4. **측정:** `clientWidth/Height` 0일 때 rAF 재시도, `visualViewport`로 단면 `stage` 높이 보정.
5. **iOS overscroll:** 단면 시 `html`/`body`·`.scroller` `overscroll-behavior: none`.
6. **leaf/WebKit:** 단면 visibility·표지 `coverReady` 게이트, `translateZ`·조건부 `will-change`.
7. **정원:** `active` 기반 `reveal`/`playing`/`settled`, `gardenRevealDone`으로 p.8 재진입 시 타이머 재생 방지(완료 후).
8. **입력 effect deps:** `[goTo, turns, reduced, showClosing, single]`만 유지 — **`ready`/`size.w`를 deps에 넣지 않음**.

---

## 6. 주요 변경 파일·기술 사항

| 파일 | 변경 요약 |
|------|-----------|
| `components/landing/lesson-note-book.tsx` | `ScrollToPlugin`, `currentTurn`, 모바일 `goTo(t tween)` vs PC `scrollTo`; 스와이프·overscroll; measure·`visualViewport`; `apply` 단면 visibility; `gardenRevealDone` |
| `components/landing/book.module.css` | `.single` overscroll·touch-action; sheet/정원 z-index·`translateZ`·조건부 `will-change` |
| `components/landing/spread-growth-garden.tsx` | `reveal`/`playing`/`settled`를 `active`에 묶음, 비활성 memo·스티커 숨김 |

**의도적으로 하지 않은 것(승인 범위):** 전환 속도 0.5~0.6s 실험, PC 스크롤 UX 추가 개선, 초기 로딩 최적화, AGENTS.md·Skills 수정.

---

## 7. Chromium 자동화 vs 실제 아이폰

| 항목 | Chromium (Playwright) | 실제 아이폰 |
|------|----------------------|------------|
| 표지·책 렌더 | 수정 전후 대부분 통과 | **빈 화면**으로 치명 이슈 발견 |
| WebKit 재현 | 수정 전 blank **재현됨**; 수정 후 `373×537`·visible **확인됨** | 최종 회귀 **9/9 통과(사용자 확인)** |
| 스와이프 QA | `dispatchEvent` / 일부 세션에서 **0장 이동** | 실터치로 정상(회귀 통과) |
| HMR WebSocket | LAN IP 시 오류 로그 다수(**dev 한정**) | 캐시·구번들 시 빈 화면 가능 → **강력 새로고침** 필요 |
| 내부 세로 스크롤 | 특정 뷰포트에서 overflow 영역 **미발견**(미검증) | 회귀 항목에서 **실기 확인** |

**미검증(자동화):** WebKit에서 가로 스와이프 전 패턴 전부를 실터치 수준으로 재현하지 못함. mid-flip 겹침의 프레임 단위 캡처는 제한적.

**확인된 사실:** production 빌드(`next build` + `next start`) WebKit에서 렌더·화살표 `p.1→p.2` 동작 확인(로컬 3001).

---

## 8. 최종 회귀 검수 결과

- **STEP 09-01 실제 아이폰** — 회귀 체크리스트 **9개 항목 전부 통과**(사용자 승인, 2026-12-16).
- 포함 범위(대화·diff 기준): 모바일 넘김 1장, 빈 화면 복구, 겹침·정원·overscroll·재진입, 체크리스트·종료 화면 등.
- 정적 검증(수정 완료 시점): `npm run lint`·`npx tsc --noEmit`·`npm run build` 통과.

---

## 9. 향후 유사 이슈 시 참고

1. **Mobile First:** 복잡한 인터랙션은 초기부터 실기 1~2종(iOS Safari 필수)으로 기능 단위 검수.
2. **구조 분리:** 모바일·PC가 입력 축이 다르면 **상태 구동 경로를 나누는 편이 낫다**(단일 ScrollTrigger에 억지로 맞추지 않기).
3. **React 19 effects:** deps **길이·순서 고정**; `ready`/`size`는 ref+이벤트 시점 읽기 또는 deps 없이 마운트 1회 등 패턴 검토.
4. **측정:** `size.w===0`이면 책 전체 hidden — iOS는 `visualViewport`·rAF 재시도 필수.
5. **3D/WebKit:** 겹침 시 leaf 수 줄이기, `translateZ`, 조건부 `will-change`; 정원은 `active`·`data-*`로 비활성 시 애니 끊기.
6. **스와이프 vs 스크롤:** `touch.base`, `preventDefault`는 **내부 스크롤 가능 영역 예외** 처리.
7. **검증:** Chromium 통과 ≠ iOS 통과; **production 서버 재시작·최신 빌드** 후 LAN 실기 재확인.
8. **회귀:** 오류 수정마다 PC·모바일·정원·종료 화면 최소 시나리오 재실행.
9. **Skills:** 동일 패턴이 반복될 때만 Skill화(이번 작업에서는 Skill 추가·AGENTS 수정 없음).

---

## 이번 작업에서 얻은 교훈

- **Mobile First**와 **실기 조기 검수**가 Chromium-only QA보다 비용 대비 효과가 크다.
- 복잡한 충돌(스크롤·스와이프·3D)은 **기능 구조 단순화**(모바일 `t` tween 분리)로 풀 수 있다.
- 자동화는 회귀 **보조**이며, 릴리스 전 **실기+iOS WebKit**이 최종 게이트다.
- 문서에는 **확인된 사실**과 **추정**을 구분하고, 실행하지 못한 자동화는 **미검증**으로 남긴다.

---

## 관련 참고

- 엔진 원본: `biryani-legends-template` (MIT) — `THIRD_PARTY_NOTICES.md`
- 랜딩 라우트: `app/page.tsx` → `LessonNoteBook`