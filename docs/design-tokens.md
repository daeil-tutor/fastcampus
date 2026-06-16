# 디자인 토큰 매핑 테이블

> Figma 변수명 ↔ CSS custom property 매핑.
> Claude Code가 Figma 디자인 구현 시 이 문서를 참조합니다.
> 토큰 추가/변경 시 이 문서도 업데이트하세요.
>
> **Figma 파일:** 패스트캠퍼스 실습 디자인 시스템
> **파일 키:** `TyHIRM96agsiPYsydx8bUb`
> **마지막 동기화:** 2026-05-21

## 네이밍 규칙

- Figma `/` → CSS `-` 변환. 예: `color/bg/primary` → `--color-bg-primary`
- Primitive 토큰: 원시 값(hex, px, 숫자)을 직접 보유
- Semantic 토큰: Primitive 토큰을 `var(--*)` 형태로 참조

---

## 색상 (colors.css)

### Primitives — Gray

| Figma 변수명 | CSS Property      | 값      |
| ------------ | ----------------- | ------- |
| gray/100     | --color-gray-100  | #ffffff |
| gray/305     | --color-gray-305  | #f1f5f9 |
| gray/300     | --color-gray-300  | #f5f7fa |
| gray/340     | --color-gray-340  | #e2e8f0 |
| gray/360     | --color-gray-360  | #e5e7eb |
| gray/400     | --color-gray-400  | #d1d5db |
| gray/490     | --color-gray-490  | #94a3b8 |
| gray/500     | --color-gray-500  | #9ca3af |
| gray/540     | --color-gray-540  | #7c8484 |
| gray/600     | --color-gray-600  | #6b7280 |
| gray/610     | --color-gray-610  | #64748b |
| gray/700     | --color-gray-700  | #4b5563 |
| gray/800     | --color-gray-800  | #374151 |
| gray/850     | --color-gray-850  | #2c3030 |
| gray/900     | --color-gray-900  | #262626 |
| gray/1000    | --color-gray-1000 | #161c1c |
| gray/1050    | --color-gray-1050 | #0f172a |
| Gray/100     | --color-Gray-100  | #f9fafb |
| Gray/200     | --color-Gray-200  | #f3f4f6 |

### Primitives — Blue

| Figma 변수명 | CSS Property      | 값      |
| ------------ | ----------------- | ------- |
| blue/20      | --color-blue-20   | #f7faff |
| blue/50      | --color-blue-50   | #eff6ff |
| blue/100     | --color-blue-100  | #f1f8fe |
| blue/120     | --color-blue-120  | #dbeafe |
| blue/200     | --color-blue-200  | #b8dcfc |
| blue/280     | --color-blue-280  | #93c5fd |
| blue/300     | --color-blue-300  | #91caff |
| blue/400     | --color-blue-400  | #69b1ff |
| blue/440     | --color-blue-440  | #63a3fb |
| blue/500     | --color-blue-500  | #4096ff |
| blue/540     | --color-blue-540  | #3b82f6 |
| blue/600     | --color-blue-600  | #1289f6 |
| blue/680     | --color-blue-680  | #1d4ed8 |
| blue/700     | --color-blue-700  | #0958d9 |
| blue/800     | --color-blue-800  | #003eb3 |
| blue/900     | --color-blue-900  | #002c8c |
| blue/1000    | --color-blue-1000 | #001d66 |

### Primitives — Red

| Figma 변수명 | CSS Property     | 값      |
| ------------ | ---------------- | ------- |
| red/100      | --color-red-100  | #fffbfc |
| red/200      | --color-red-200  | #fff2f5 |
| red/300      | --color-red-300  | #ffccc7 |
| red/400      | --color-red-400  | #ffa39e |
| red/500      | --color-red-500  | #ff4d4f |
| red/600      | --color-red-600  | #fc2a55 |
| red/700      | --color-red-700  | #cf1322 |
| red/800      | --color-red-800  | #a8071a |
| red/900      | --color-red-900  | #820014 |
| red/1000     | --color-red-1000 | #5c0011 |

### Primitives — Border Radius

| Figma 변수명  | CSS Property    | 값     |
| ------------- | --------------- | ------ |
| radius/none   | --radius-none   | 0px    |
| radius/xs     | --radius-xs     | 2px    |
| radius/sm     | --radius-sm     | 4px    |
| radius/md     | --radius-md     | 8px    |
| radius/lg     | --radius-lg     | 12px   |
| radius/xl     | --radius-xl     | 16px   |
| radius/2xl    | --radius-2xl    | 24px   |
| radius/3xl    | --radius-3xl    | 32px   |
| radius/circle | --radius-circle | 9999px |

### Semantic — Text

| Figma 변수명   | CSS Property           | 참조 값                | Resolved 값 |
| -------------- | ---------------------- | ---------------------- | ----------- |
| text/primary   | --color-text-primary   | var(--color-gray-1000) | #161c1c     |
| text/secondary | --color-text-secondary | var(--color-gray-600)  | #6b7280     |
| text/tertiary  | --color-text-tertiary  | var(--color-gray-500)  | #9ca3af     |
| text/disabled  | --color-text-disabled  | var(--color-gray-400)  | #d1d5db     |
| text/onbrand   | --color-text-onbrand   | var(--color-gray-100)  | #ffffff     |
| text/Danger    | --color-text-danger    | var(--color-red-600)   | #fc2a55     |

### Semantic — Background

| Figma 변수명            | CSS Property                    | 참조 값               | Resolved 값 |
| ----------------------- | ------------------------------- | --------------------- | ----------- |
| background/default      | --color-background-default      | var(--color-gray-100) | #ffffff     |
| background/Subtle       | --color-background-subtle       | —                     | #fafafa     |
| background/muted        | --color-background-muted        | var(--color-gray-300) | #f5f7fa     |
| background/brand        | --color-background-brand        | var(--color-blue-600) | #1289f6     |
| background/brandsubtle  | --color-background-brandsubtle  | var(--color-blue-100) | #f1f8fe     |
| background/danger       | --color-background-danger       | var(--color-red-200)  | #fff2f5     |
| background/dangersubtle | --color-background-dangersubtle | var(--color-red-100)  | #fffbfc     |

### Semantic — Border

| Figma 변수명   | CSS Property           | 참조 값               | Resolved 값 |
| -------------- | ---------------------- | --------------------- | ----------- |
| border/default | --color-border-default | var(--color-gray-400) | #d1d5db     |
| border/strong  | --color-border-strong  | var(--color-gray-700) | #4b5563     |
| border/brand   | --color-border-brand   | var(--color-blue-600) | #1289f6     |
| border/danger  | --color-border-danger  | var(--color-red-600)  | #fc2a55     |

### Semantic — Interactive

| Figma 변수명                 | CSS Property                         | 참조 값               | Resolved 값 |
| ---------------------------- | ------------------------------------ | --------------------- | ----------- |
| interactive/primary          | --color-interactive-primary          | var(--color-blue-600) | #1289f6     |
| interactive/primaryhover     | --color-interactive-primaryhover     | var(--color-blue-700) | #0958d9     |
| interactive/destructive      | --color-interactive-destructive      | var(--color-red-600)  | #fc2a55     |
| interactive/destructivehover | --color-interactive-destructivehover | var(--color-red-700)  | #cf1322     |

### Semantic — Content

| Figma 변수명    | CSS Property            | 참조 값               | Resolved 값 |
| --------------- | ----------------------- | --------------------- | ----------- |
| content/strong  | --color-content-strong  | var(--color-gray-900) | #262626     |
| content/default | --color-content-default | var(--color-gray-800) | #374151     |
| content/muted   | --color-content-muted   | var(--color-gray-700) | #4b5563     |

---

## 스페이싱 & 타이포그래피 (spacing.css)

### Primitives — Spacing

| Figma 변수명 | CSS Property | 값   |
| ------------ | ------------ | ---- |
| spacing/0    | --spacing-0  | 0px  |
| spacing/2    | --spacing-2  | 2px  |
| spacing/4    | --spacing-4  | 4px  |
| spacing/8    | --spacing-8  | 8px  |
| spacing/12   | --spacing-12 | 12px |
| spacing/16   | --spacing-16 | 16px |
| spacing/24   | --spacing-24 | 24px |
| spacing/32   | --spacing-32 | 32px |
| spacing/40   | --spacing-40 | 40px |
| spacing/48   | --spacing-48 | 48px |
| spacing/64   | --spacing-64 | 64px |

### Primitives — Font Size

| Figma 변수명       | CSS Property   | 값   |
| ------------------ | -------------- | ---- |
| typography/size/12 | --font-size-12 | 12px |
| typography/size/13 | --font-size-13 | 13px |
| typography/size/14 | --font-size-14 | 14px |
| typography/size/16 | --font-size-16 | 16px |
| typography/size/18 | --font-size-18 | 18px |
| typography/size/20 | --font-size-20 | 20px |
| typography/size/24 | --font-size-24 | 24px |
| typography/size/32 | --font-size-32 | 32px |

### Primitives — Line Height

| Figma 변수명              | CSS Property     | 값   |
| ------------------------- | ---------------- | ---- |
| typography/line height/18 | --line-height-18 | 18px |
| typography/line height/20 | --line-height-20 | 20px |
| typography/line height/21 | --line-height-21 | 21px |
| typography/line height/24 | --line-height-24 | 24px |
| typography/line height/27 | --line-height-27 | 27px |
| typography/line height/30 | --line-height-30 | 30px |
| typography/line height/36 | --line-height-36 | 36px |
| typography/line height/48 | --line-height-48 | 48px |

### Primitives — Font Weight

| Figma 변수명                   | CSS Property          | 값  |
| ------------------------------ | --------------------- | --- |
| typography/font weight/regular | --font-weight-regular | 400 |
| typography/font weight/medium  | --font-weight-medium  | 500 |
| typography/font weight/bold    | --font-weight-bold    | 700 |

### Primitives — Font Family

| Figma 변수명                       | CSS Property       | 값                       |
| ---------------------------------- | ------------------ | ------------------------ |
| typography/font family/font family | --font-family-base | "Pretendard", sans-serif |

### Semantic — Typography Composite

> Figma의 복합 폰트 변수(Font 타입)를 개별 CSS 변수로 분해했습니다.
> 사용 패턴: `font-size: var(--text-body-lg-size); font-weight: var(--text-body-lg-weight-regular); line-height: var(--text-body-lg-line-height);`

| Figma 변수명       | CSS Variables prefix | size | line-height | weight |
| ------------------ | -------------------- | ---- | ----------- | ------ |
| display/lg/bold    | --text-display-lg-\* | 32px | 48px        | 700    |
| display/lg/regular | --text-display-lg-\* | 32px | 48px        | 400    |
| display/sm/bold    | --text-display-sm-\* | 24px | 36px        | 700    |
| display/sm/regular | --text-display-sm-\* | 24px | 36px        | 400    |
| title/lg/bold      | --text-title-lg-\*   | 20px | 30px        | 700    |
| title/lg/regular   | --text-title-lg-\*   | 20px | 30px        | 400    |
| title/sm/bold      | --text-title-sm-\*   | 18px | 27px        | 700    |
| title/sm/regular   | --text-title-sm-\*   | 18px | 27px        | 400    |
| body/lg/bold       | --text-body-lg-\*    | 16px | 24px        | 700    |
| body/lg/regular    | --text-body-lg-\*    | 16px | 24px        | 400    |
| body/sm/bold       | --text-body-sm-\*    | 14px | 21px        | 700    |
| body/sm/regular    | --text-body-sm-\*    | 14px | 21px        | 400    |
| caption/lg/bold    | --text-caption-lg-\* | 13px | 20px        | 700    |
| caption/lg/medium  | --text-caption-lg-\* | 13px | 20px        | 500    |
| caption/lg/regular | --text-caption-lg-\* | 13px | 20px        | 400    |
| caption/sm/bold    | --text-caption-sm-\* | 12px | 18px        | 700    |
| caption/sm/medium  | --text-caption-sm-\* | 12px | 18px        | 500    |
| caption/sm/regular | --text-caption-sm-\* | 12px | 18px        | 400    |

---

## Claude용 규칙

1. Figma MCP가 hex 색상 반환 → 이 테이블에서 찾아서 `var(--color-*)` 사용
2. Figma가 스페이싱 숫자 반환 → `var(--spacing-*)` 매핑 (예: 16 → `var(--spacing-16)`)
3. 테이블에 없는 값 → 새 변수 만들지 말고 `/* ⚠️ 누락된 토큰 */` 플래그
4. 색상 하드코딩(hex, rgb) 절대 금지 — 반드시 `var(--color-*)` 사용
5. Semantic 토큰을 우선 사용. Primitive는 Semantic이 없을 때만 직접 참조
