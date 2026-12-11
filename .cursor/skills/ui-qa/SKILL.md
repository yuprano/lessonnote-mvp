---
name: ui-qa
description: >-
  구현 후 디자인·기능·접근성 QA. Figma 대비 브라우저 측정, package.json 검사 명령,
  콘솔·Diff. 미검증 항목 통과 처리 금지. QA 전용 기능 production 비노출 확인.
---

# UI·기능 QA

## When to use
승인 범위 구현 직후, 커밋·리뷰 전, “검수·QA” 요청.

## Design
- Figma: `166:22`(토큰·타입) + 작업 Hi-Fi만 조회. 값 추측·전체 PNG 삽입·에셋 교체 금지(AGENTS.md).
- 브라우저: 스크린샷 + DevTools **computed**로 너비·높이·간격 비교.

## Function·a11y
- 라우팅, 사이드바·하단 탭, `aria-current`·`aria-label`, 포커스.
- **QA 전용:** dev 프리뷰(예: `?notice=1`)는 `NODE_ENV`·빌드 산출물에서 사용자에게 안 보이는지 확인. 없애거나 production 비노출 검증 필수.

## Static checks (`package.json`)
```bash
npm run lint
npx tsc --noEmit
npm run build
```
exit code·로그로만 “통과” 판정. 실행 안 한 항목은 **미검증**.

## Browser console
- **실제 메시지 문구**와 **재현 절차**(URL·뷰포트·조작)로 앱 오류만 이슈화.
- `data-cursor-ref`, DevTools 주입만이면 환경으로 분리. 추정으로 통과 처리 금지.

## Git·scope
`git status` / `git diff`로 승인 파일만 변경. 문제는 승인 없이 수정하지 않음(오류 점검·최소 수정 명시 시 예외).

## Output
10~20줄: 통과, 미검증, 미해결(증상·뷰포트). 반응형 상세는 **responsive-design**, 정책은 **AGENTS.md**.