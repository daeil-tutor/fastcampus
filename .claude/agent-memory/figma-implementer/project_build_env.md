---
name: project-build-env
description: fastcampus 프로젝트의 빌드/의존성 설치 환경 특성 (npm install 충돌, typecheck 스크립트 부재)
metadata:
  type: project
---

fastcampus 프로젝트 빌드/설치 환경 특성.

**사실:**

1. `npm install <pkg>`는 ERESOLVE peer dependency 충돌로 실패함. 원인은 기존 의존성 불일치 — `@storybook/test@8.6.15`(peer: storybook@^8.6.15)와 설치된 `storybook@10.4.0` 충돌. react-router-dom 등 신규 패키지와 무관한 기존 문제. → `npm install <pkg> --legacy-peer-deps`로 설치해야 함.
2. `package.json`에 `typecheck` 스크립트가 **없음**. 타입 체크는 `npm run build`(= `tsc -b && vite build`)로 대신 검증. `npm test` 스크립트도 없음(vitest는 devDep에 있으나 npm script 미정의).

**Why:** 프로젝트 의존성이 legacy-peer-deps 전제로 설치되어 있고, CLAUDE.md가 안내하는 `npm run typecheck`는 실제로는 존재하지 않음.

**How to apply:** 신규 패키지 설치 요청 시 처음부터 `--legacy-peer-deps`를 붙일 것(없으면 무조건 실패). 타입/빌드 검증은 `npm run build`로 수행.
