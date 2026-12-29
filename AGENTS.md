<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## 레슨노트 개발 지침

이 절은 레슨노트(Lesson Note) 작업을 위한 지침이다. 위쪽의 Next.js 자동 생성 구간 세 개는 수정하거나 삭제하지 않는다.

### 서비스

레슨노트는 모바일 중심 반응형 웹서비스다. 핵심 고객은 뮤지컬·연기·성악·보컬 입시 및 재입시생이다.

핵심 가치는 레슨에서 배운 내용을 혼자 연습할 때도 이어가고, 다음 레슨까지 연결하는 것이다. 제품 철학은 잘하는 사람을 위한 기록장이 아니라, 잘해가는 과정을 발견하는 기록장이다.

학생용 무료 MVP이며, 주간 성장 기록에는 AI 분석을 적용하지 않는다.

### 현재 개발 범위

코드잇 IT창업가 과정 PART 3의 23차시 메인페이지 구현과 24차시 결과물 리뷰만 현재 범위다. 이 범위 밖의 화면, 기능, 기술은 사용자가 승인하기 전에는 구현하지 않는다.

### 확인된 기술 환경

프로젝트 파일에서 확인한 버전과 설정을 따른다. 코드를 쓰기 전에 `node_modules/next/dist/docs/`의 해당 안내를 읽고, 폐기 예정 표시를 따른다.

- Cursor에서 개발한다.
- Next.js 16.5.0, React 19.3.1, TypeScript, Tailwind CSS 4.3.3을 사용한다.
- shadcn/ui 설정은 `components.json`의 `base-nova`이며, Base UI와 CSS 변수를 사용한다.
- 공통 UI는 `@/components/ui`, 유틸은 `@/lib/utils`를 기준으로 찾는다.
- Git으로 변경 이력을 관리한다.
- Figma MCP로 스타일 가이드와 Hi-Fi 프레임을 직접 읽은 뒤 구현한다.

버전이 파일과 다르면 파일을 기준으로 사용자에게 알리고, 승인 없이 맞추거나 올리지 않는다.

### 참고 자료

- PRD: https://app.notion.com/p/405c1aff0ffb80a99a09d669ba8b3d8b
- 디자인 시스템: https://app.notion.com/p/40cc1aff0ffb80db87e4c0d8c2807ab0
- Figma 최소 스타일 가이드: https://www.figma.com/design/nxmtVtNtW5QAK7RL6KeHvf/?node-id=166-21
- 스타일 가이드 메인 프레임: `166:22` (`STYLE GUIDE · Lesson Note 최소 스타일 가이드`)
- Figma Hi-Fi: https://www.figma.com/design/nxmtVtNtW5QAK7RL6KeHvf/?node-id=176-24
- 개발 복습노트: https://app.notion.com/p/42cc1aff0ffb814a9958c165719b9834

색상, 서체, 크기 같은 디자인 값은 이 파일에 복사하지 않는다. 구현 시 Figma 프레임에서 확인한 값을 사용한다.

### 참고 자료 적용 기준

1. 서비스 기획과 기능 정책은 Notion PRD와 사용자가 승인한 최신 기획을 기준으로 한다.
2. 공통 컬러, 타이포그래피, 디자인 토큰, 컴포넌트, 아이콘, 반응형 디자인 규칙은 Figma 최소 스타일 가이드 메인 프레임 `166:22`를 우선 기준으로 한다.
3. 실제 화면 구성, 배치, 문구, 이미지 및 UI는 Figma Hi-Fi 프로토타입을 우선 기준으로 한다.
4. Notion 디자인 시스템은 보조 참고 자료로 활용한다.
5. PART 3 개발 복습노트는 개발 기술과 실습 절차의 기준으로 활용한다.
6. 참고 자료의 내용이 서로 다르거나, 최신 기획이 디자인에 반영되지 않았거나, 아직 정해지지 않은 항목이 있으면 임의로 해결하지 않고 사용자에게 확인한다.

### 개발 원칙

1. 기존 PRD와 Figma 디자인을 임의로 바꾸지 않는다. 기획과 기능 정책의 기준은 참고 자료 적용 기준을 따른다.
2. 참고 자료가 서로 다르거나, 문서에 후보로만 있거나, 아직 정해지지 않은 항목이 있으면 구현을 멈추고 사용자에게 확인한다.
3. Figma MCP로 스타일 가이드 메인 프레임 `166:22`와 작업 대상 Hi-Fi 프레임을 직접 읽은 뒤 구현한다. 공통 스타일은 스타일 가이드를, 화면 구성과 배치와 문구와 이미지와 UI는 Hi-Fi를 따른다. 실제 디자인 값을 확인하기 전에는 색상, 서체, 크기 등을 추측해서 입력하지 않는다.
4. 기존 Figma 디자인 자산으로 화면을 구현한다. 화면 전체를 하나의 이미지로 넣지 않는다. Figma의 아이콘, 스티커, 일러스트를 임의의 다른 이미지나 아이콘으로 바꾸지 않는다.
5. Figma 스타일 가이드의 디자인 변수를 코드의 공통 디자인 토큰과 연결한다. 확정된 토큰은 공통 스타일 파일에서 한곳으로 관리하고, 같은 색과 스타일을 컴포넌트마다 다시 적지 않는다.
6. Figma의 공통 컴포넌트를 코드의 재사용 컴포넌트와 연결한다. 새 컴포넌트를 만들기 전에 `@/components`와 `@/components/ui`를 확인하고, 재사용할 수 있으면 Props로 확장한다.
7. 모바일, 태블릿, 데스크톱 레이아웃은 Figma 최소 스타일 가이드의 반응형 디자인 규칙을 우선 적용한다. **Mobile First:** 모바일 기준으로 설계·구현·검수한 뒤 태블릿·PC로 확장한다. 스타일은 모바일 기본에서 넓은 구간으로만 확장한다(세부는 Skill `responsive-design`). 주요 기능 완료 시 필요한 **실제 모바일 기기** 검수를 포함한다.
8. 파일을 수정하기 전에 작업 목표, 변경 파일, 작업 순서, 완료 기준을 사용자에게 보여주고 승인을 받는다.
9. 승인받은 범위만 구현한다. 이어서 하면 좋아 보이는 기능이나 기술은 다음 승인으로 미룬다.
10. 구현 후에는 변경 파일, Diff, 실제 화면과 동작, 오류 여부를 확인한다.
11. 디자인 QA에서는 Figma 원본과 브라우저의 실제 화면을 비교한다. 공통 스타일은 스타일 가이드와, 화면 구성은 Hi-Fi와 비교한다.
12. Git 커밋은 검증이 끝난 작업 단위로, 사용자가 승인한 뒤에 진행한다. 자동 생성 구간을 유지하기 위해 `AGENTS.md`가 바뀌었다면, 그 승인된 커밋에 함께 포함한다.
13. 환경 변수, 비밀 키, 개인정보는 Git에 포함하지 않는다.
14. 사용자 승인 없이 패키지 설치, 버전 업그레이드, 외부 피드백 제출, 배포를 하지 않는다. 위쪽 자동 생성 구간의 업그레이드 안내와 피드백 절차보다 이 승인을 우선한다.
15. 작업 목적과 결과는 개발 초보자가 이해할 수 있는 한국어로 설명한다.
16. 아직 승인하지 않은 기능과 기술을 도입하지 않는다. 주간 성장 기록의 AI 분석은 여기에 포함된다.
17. 탐색·검수·보고는 승인 범위와 변경·관련 파일 중심으로 한다. 통과·미검증·미해결 위주로 간결히 보고한다. (8·9·12번 승인 원칙은 그대로.)

### 반응형·레이아웃 확정 기준 (STEP 10)

절차·체크리스트는 프로젝트 Skill `responsive-design`, `ui-qa`를 따른다. 디자인 값은 Figma·`globals.css` 토큰을 따르고 여기에 복사하지 않는다.

**구간 (모바일 우선)**  
모바일 &lt;768px(셸 좌우 24px, 하단 탭·사이드바 숨김) · 태블릿 768–1199px(좌우 32px, 홈 하단 24px, 사이드바 72/토글 240, 하단 탭 숨김) · PC ≥1200px(좌우 48px, 홈 하단 32px, 사이드바 기본 240/접기 72, 하단 탭 숨김).

**홈(`/home`) 전용 — 다른 페이지·미션5 랜딩 등에 강제하지 않음**  
`100dvh` 기준 한 화면 맞춤, 표지 높이 390px·가로 342/480/640px, 부족 시 canvas `scale` 축소, 극단 높이만 홈 영역 스크롤. 비홈은 일반 문서 스크롤 허용.

**최종 QA 게이트**  
기능 단위 완료·PR·배포 준비 시: `package.json`의 `npm run lint`, `npm run build` 통과, TypeScript는 `npx tsc --noEmit`. 진행 중 작업의 검수 깊이는 Skill `ui-qa` 위험도 구분을 따른다. 미검증 항목은 통과로 적지 않는다. QA 전용 동작은 제거하거나 production·`next build`에서 비노출을 확인한다.
