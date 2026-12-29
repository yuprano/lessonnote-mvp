---
name: responsive-design
description: >-
  반응형 UI 구현·검증. 문서·내부 컨테이너의 가로·세로 overflow, 중앙 정렬, 연속
  리사이즈, 터치·가독성. 레슨노트·랜딩 등 모바일 우선 페이지. 홈 전용 맞춤/scale은
  /home에만 적용.
---

# 반응형 구현·검증

## When to use
새 화면·셸·고정 크롬 작업 전후, overflow·`100dvh`·flex 스크롤 이슈, STEP 반응형 검수.

## Implement
1. **AGENTS.md** 구간·토큰(`app/globals.css`) 확인. Figma는 스타일 `166:22`·대상 Hi-Fi만 필요 시 조회.
2. 모바일 먼저 → `min-width` 확장. `matchMedia`는 render 금지, `useLayoutEffect` 등으로 SSR과 첫 HTML 일치.
3. 가로 넘침: `min-w-0`·토큰 `max-width` 우선. **canvas scale·`home-viewport`는 `/home` 전용** — 랜딩·스텁에 복사하지 않음.
4. 랜딩·일반 페이지: 의도한 스크롤 컨테이너만; 이중 스크롤·탭 가림 방지.

## Verify (미실시 = 미통과)

**순서:** 모바일 대표 뷰포트에서 먼저 확인한 뒤 태블릿·PC 구간을 검수한다. 하지 않은 구간·항목은 **미검증**으로 남긴다. 주요 기능 완료 시 **실제 모바일 기기**에서 터치·가독성·뷰포트(주소창 등)를 추가 확인한다. 미실시는 **미검증**.

| 대상 | 방법 |
|------|------|
| 문서 가로 | `documentElement.scrollWidth ≤ innerWidth` |
| 문서 세로 | 의도와 다르면 기록(홈은 한 화면 정책, 비홈은 허용 스크롤) |
| 내부 컨테이너 | `.home-viewport` 등 **의도한 래퍼**의 `scrollHeight` vs `clientHeight` |
| 중앙 정렬 | computed·스크린샷 |
| 연속 리사이즈 | 360↔834↔1280 등 왕복 후 깨짐 없음 |
| 터치 | 인터랙 최소 **44×44px** hit area |
| 가독성 | 극소 높이 예외만 스크롤 허용 시 내용·dots·CTA 접근 |

**레슨노트 참고 뷰포트:** 360×640, 375×667, 390×844, 430×932, 834×1194, 1280×720, 1440×900, 373×546. 타 프로젝트는 대표 3~8개 자율 선정.

## Output
통과·**미검증·미해결**을 구분해 짧게 보고. 정적 검사는 **ui-qa**.