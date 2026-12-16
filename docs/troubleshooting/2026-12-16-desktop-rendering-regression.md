# PC 렌더링 회귀·휠 UX 트러블슈팅 (2026-12-16)

STEP 09-02 — STEP 09-01 모바일 안정화(`7888480`) 이후 **PC 양면**에서 발생한 렌더링 회귀와, **마우스 휠** 전달 개선을 함께 기록한다.

**상태:** 사용자 직접 검수 **18/18 통과**(PC·실제 아이폰·인터랙션·종료·CTA). STEP 09-02 커밋 승인.

관련 선행 문서: [모바일 페이지 넘김 (STEP 09-01)](./2026-12-16-mobile-page-flip.md)

---

## 1. 문제 발생 배경

- 대상: 랜딩 `/` — `LessonNoteBook` 3D 책 넘김 (`components/landing/lesson-note-book.tsx`).
- STEP 09-01(`7888480`, 커밋 **fix: stabilize mobile page transitions…**)에서 모바일 단면 넘김·WebKit 합성·정원 상태 누수를 수정한 뒤, **동일 빌드에서 PC(production) 검수 시 회귀**가 보고됨.
- STEP 09-01 직전 커밋 **dbecb28** 은 PC 양면 렌더링이 정상이었으나, PC에서 **책 영역 위 마우스 휠**이 내지 세로 스크롤에 가로막혀 페이지 넘김이 되지 않는 UX 이슈가 남아 있었음.

---

## 2. 관찰된 증상

### 2.1 PC (양면, `single === false`)

| 구분 | 증상 |
|------|------|
| 내지 | p.3·5·7 등 **왼쪽 페이지 콘텐츠가 넘김 직후 또는 수 초 뒤 사라짐** |
| folio | p.3·5·7 **페이지 번호(folio)가 어긋나거나 사라짐** |
| 휠 | 책·스테이지 위 **마우스 휠로 스크롤 snap 넘김이 되지 않음**(내지 `overflow-y: auto`가 휠 소비) |
| 스크롤바 | 양면 내지에 **불필요한 세로 스크롤바** 노출 |

**확인된 사실:** 화살표·키보드 `goTo` 는 PC에서 계속 동작함(ScrollTrigger 엔진 자체는 살아 있음).

### 2.2 모바일 (단면, STEP 09-01 이후)

- STEP 09-01 기준 **아이폰 회귀 9항목**은 통과한 상태였으나, PC 회귀와 동일 빌드에서 **초기 p.2 깜빡임** 등이 A 대비 재현되는 항목이 A/B/C 비교 시 구분됨(아래 §5).

### 2.3 UX (dbecb28 대비)

- **dbecb28(A):** PC 렌더 정상, 휠 불편.
- **7888480(B):** 모바일 안정화 유지, **PC 렌더 회귀**.

---

## 3. 초기 원인 가설과 시도했으나 채택하지 않은 수정

### 3.1 PC 휠 — CSS 쪽 가설 (STEP 09-02)

| 가설 | 내용 | 결과 |
|------|------|------|
| 내지 세로 overflow | `.sheetInner` 등이 `overflow-y: auto`라 휠이 창 스크롤까지 전달되지 않음 | **채택:** `.root:not(.single)` 에서 `overflow-y: hidden` + 극저높이(≤520px)만 `auto` 예외 |
| 페이지 루트 flex/`min-height` 일괄 축소 | 잘림 방지를 위해 spread 루트를 줄이면 레이아웃 전체가 깨질 위험 | **미채택** — 주석대로 7888480 leaf 구조 유지, prep만 미디어쿼리로 간격 조정 |
| z-index 전역 상향 | 겹침을 z-index로 덮기 | **금지·미시행** — folio/leaf 스택을 더 어지럽힘 |
| PC ScrollTrigger 제거·통합 | 모바일과 동일 `t` tween | **미채택** — PC 입력 축(창 스크롤) 유지 |

### 3.2 PC 왼쪽 내지 소실 — 렌더링 가설

| 가설 | 내용 | 결과 |
|------|------|------|
| `coverReady` / visibility 분기 | 단면용 게이트가 PC에 영향 | diff 상 PC 경로는 `!single` 이면 기존과 동일 — **단독 원인으로는 불충분** |
| 정원 intro `z-index`·`translateZ(0.2px)` | p.7 folio·왼쪽 가림 | **1차 실험 전 보류** — translateZ 분리로 전 증상 해소되어 **추가 실험 안 함** |
| leaf/base `translateZ(0.1px)` 가 **PC에도 적용** | WebKit용 합성 힌트를 양면 3D에도 인라인 적용(7888480) | **확인된 회귀 트리거(실험으로 검증)** — §6 |

### 3.3 실패·보류한 접근

| 접근 | 이유 |
|------|------|
| STEP 09-01 전체 롤백 | 모바일 안정화·문서화 투자 상실 |
| 무조건적 z-index 증가 | 증상 가림 가능, folio·leaf 순서 회귀 위험 |
| 여러 후보 동시 패치 | 변수 통제 불가 — **한 번에 하나만** 실험하기로 함 |

---

## 4. A / B / C 버전 정의

Git 커밋·워킹트리로 **동시에** 비교 검수함.

| 라벨 | 기준 | PC 렌더 | PC 휠 | 모바일(실기) |
|------|------|---------|--------|----------------|
| **A** | `dbecb28` | 정상 | 오류 | (이번 비교 주목은 PC·C) |
| **B** | `7888480` (STEP 09-01) | **오류** | 오류 | STEP 09-01 회귀 통과 상태 |
| **C** | 메인 워킹트리 — B + STEP 09-02 CSS + `translateZ` 모바일 분리 | **정상**(검수) | **정상**(검수) | **정상**(12/12) |

**배포 방식(로컬):**

- **3001** — 메인 `lessonnote-mvp`, `next build` + `next start` (C)
- **3002** — `git worktree` 로 `7888480` 고정 복제본 (B)

---

## 5. Git Worktree 활용 (비교 검수)

```text
# 예시 (검수 후 worktree 제거됨)
lessonnote-mvp           → master @ 7888480 + STEP 09-02 미커밋 변경
lessonnote-mvp-b-7888480 → detached HEAD @ 7888480
```

**목적:** 동일 머신에서 포트만 바꿔 **빌드·캐시·환경변수 차이 없이** 커밋 단위 비교.

**절차:**

1. B용 worktree 추가 후 `7888480` checkout
2. 각 트리에서 `npm run build` → `next start -p 3001|3002`
3. 사용자 PC·아이폰으로 동일 체크리스트 실행
4. 원인 확정 후 **3002 종료** 후 `git worktree remove <경로>` 로 B만 제거(메인·`git stash` 보존)

**정리 실패·잔여 상태(2026-12-16):**

- `git worktree remove --force` 시도 시 Windows에서 worktree 디렉터리·`.git/worktrees/…` 삭제가 **Permission denied** 로 중단됨.
- **추정 원인(확인된 사실과 구분):** B 경로에서 `next start -p 3002` 가 떠 있을 때 `node_modules\@next\swc-win32-x64-msvc\*.node` 가 잠김 → Git이 worktree 트리 삭제 실패. OneDrive 동기화 잠금 가능성은 **추정**.
- 이후 Git 관점에서는 `git worktree list` 에 **메인만** 남음 — B는 **등록된 working tree 가 아님**. `git worktree remove <B경로>` → `fatal: … is not a working tree`.
- 디스크에는 `lessonnote-mvp-b-7888480\node_modules` 정도만 남을 수 있음. **`Remove-Item -Recurse -Force`·`.git` 수동 삭제는 하지 않음.** 재부팅·node 프로세스 종료 후 탐색기로 `node_modules`만 지우거나 폴더 유지해도 Git 동작에는 영향 없음.

---

## 6. 최종 해결 (STEP 09-02)

### 6.1 PC 휠·스크롤바 (`book.module.css`)

- `.root:not(.single) .sheetInner` / `.sheetInnerPrep` → `overflow-y: hidden`, `overscroll-behavior: auto`
- 일반 PC 높이(`max-height: 820px`, `min-width: 760px`)에서 prep 내지 패딩·갭·일러스트 `max-height`만 조정
- 극저 높이(`max-height: 520px`)에서만 내지 `overflow-y: auto` 예외(접근성)

모바일 `.single` 규칙·STEP 09-01 overscroll 은 **변경하지 않음**.

### 6.2 PC 렌더링 회귀 (`lesson-note-book.tsx`)

7888480 에서 **모바일 WebKit 합성**을 위해 넣었던 인라인 `translateZ(0.1px)` 가 **PC 양면 leaf·base에도** 붙어 있었음.

```ts
// 요지: single 일 때만 translateZ 부착
const leafTranslateZ = single ? " translateZ(0.1px)" : ""
el.style.transform = `rotateY(${…}deg)${leafTranslateZ}`

baseRef.current.style.transform = single ? "translateZ(0.1px)" : ""
```

CSS `.single .sheetInner { translateZ(0.1px) }` 는 원래부터 모바일 전용 — **유지**.

**확인된 사실:** 위 분리만으로 사용자 PC 검수에서 왼쪽 내지·folio·초기 p.2 깜빡임(해당 빌드에서 관찰되던 항목)이 **A 수준으로 복구**됨.

**추정 원인:** 데스크톱 GPU 합성에서 미세 `translateZ` 가 3D `rotateY` leaf 스택과 겹치며, settled 상태의 **왼쪽 face·folio 페인트가 누락·지연**되는 현상. (브라우저·드라이버별 재현 로그는 미수집 — **추정**)

**추가 후보 실험:** 정원 `growthRightIntro` 레이어 등 — **사용자 지시로 진행하지 않음**(최종 18/18 통과).

---

## 7. 검증 결과

### 7.1 사용자 직접 검수 — **18/18 통과** (production @ 3001, 2026-12-16)

#### 핵심 12항목 (렌더·넘김·정원)

| 항목 | 결과 |
|------|------|
| PC 초기 p.2 깜빡임 | 통과 |
| p.3 / p.5 / p.7 왼쪽 콘텐츠·folio 유지 | 통과 |
| PC 책 위·바깥 휠 | 통과 |
| 정·역방향 화살표 | 통과 |
| 내부 스크롤바 제거·잘림·겹침 없음 | 통과 |
| 아이폰 가로 스와이프 | 통과 |
| 세로 스와이프 흔들림 없음 | 통과 |
| 페이지 넘김 깜빡임·겹침 없음 | 통과 |
| 성장 정원 | 통과 |

#### 추가 6항목 (체크리스트·종료·CTA)

| 항목 | 결과 |
|------|------|
| 고민 공감 체크리스트 | 통과 |
| 다음 레슨 준비 체크리스트 및 공유 | 통과 |
| 성장 정원 체크리스트 | 통과 |
| 종료 화면 및 다시 보기 | 통과 |
| 베타 테스트 신청 링크 | 통과 |
| 서비스 미리보기 링크 | 통과 |

**미검증(별도 STEP):** 추가 PC 해상도별 시각 검수 — **STEP 09-07** 예정.

### 7.2 자동·에이전트 검증

| 항목 | 결과 |
|------|------|
| `npm run lint` | 통과 (error 0, 기존 `.playwright-cli` 경고만) |
| `npx tsc --noEmit` | 통과 |
| `npm run build` | 통과 |
| 체크리스트·종료·CTA | 사용자 직접 검수로 **확인** (§7.1 추가 6항목) |
| 추가 PC 해상도(예: 1024×768, 1440×900) 시각 검수 | **미검증** — STEP 09-07 |

### 7.3 회귀 테스트 권장 (커밋 후)

1. PC 1280×800: p.1→8 화살표·휠, p.3·5·7 왼쪽·folio 3초 대기
2. PC 저높이(≤520px): prep 내지 스크롤 예외
3. 모바일 실기: 스와이프 1장·정원·종료 화면
4. `npm run lint` / `tsc` / `build`

---

## 8. 변경 파일 요약

| 파일 | 변경 |
|------|------|
| `components/landing/lesson-note-book.tsx` | leaf/base `translateZ` → `single` 조건 |
| `components/landing/book.module.css` | STEP 09-02 PC 양면 overflow·prep 미디어쿼리 |
| `docs/troubleshooting/2026-12-16-desktop-rendering-regression.md` | 본 문서 |

**의도적으로 하지 않은 것:** AGENTS.md·Skills 수정, 초기 표지 인터랙션 재설계(STEP 09-04), 커밋·push·재배포(사용자 최종 승인 전).

---

## 9. 교훈

1. **플랫폼별 코드 분리:** STEP 09-01에서 이미 모바일·PC **넘김 구동**을 나눴듯, **렌더링 합성 힌트(`translateZ`, `will-change`)도 적용 대상을 `single` 등으로 명시**해야 한다.
2. **회귀 범위 가정:** “WebKit용” 패치가 **인라인 스타일로 모든 leaf에 적용**되면 데스크톱 3D 스택에도 그대로 전파된다.
3. **변수 통제:** A/B/C + worktree로 **한 번에 한 가지 실험** — 동시 다발 수정은 원인 규명을 막는다.
4. **확인 vs 추정:** 휠·overflow는 동작으로 확인; 왼쪽 내지 소실의 GPU 메커니즘은 **추정**이며, 해결은 `translateZ` 분리 **상관관계로 검증**됨.
5. **자동화 한계:** [모바일 문서](./2026-12-16-mobile-page-flip.md)와 동일하게, **실기 PC·아이폰이 최종 게이트**다.

---

## 10. 타임라인 (요약)

| 시점 | 내용 |
|------|------|
| dbecb28 | PC 렌더 정상, PC 휠 UX 이슈 잔존 |
| 7888480 | 모바일 안정화, PC 렌더 회귀·휠 이슈 지속 |
| STEP 09-02 CSS | PC 휠·스크롤바 개선(C) |
| translateZ 모바일 분리 | PC 렌더 회귀 해소 |
| STEP 09-02 최종 검수 | 사용자 직접 **18/18** (체크리스트·종료·CTA 포함), 커밋 승인 |
| 검수 후 | 3002 종료, Git worktree 등록 해제(메인만 유지), 3001 유지; B 경로 잔여 폴더는 수동 정리 선택 |