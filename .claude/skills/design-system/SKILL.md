---
name: design-system
description: >
  스타일·UI·디자인 관련 작업이라면 반드시 이 스킬을 사용하라. 사용자가 다음 중 하나라도 언급하면 즉시 트리거한다: 
  색상(color), 배경(background), 스타일(style), 폰트(font), 텍스트 크기(text size), 보더(border), 
  그림자(shadow), 여백(spacing), 패딩(padding), 마진(margin), 레이아웃(layout), 
  컴포넌트(component), 카드(card), 버튼(button), 인풋(input), 네비게이션(navigation), 
  트랜지션(transition), 애니메이션(animation), CSS, Tailwind, radius, rounded, UI, 디자인(design).
  "어떤 색 써야 해?", "스타일 어떻게 하면 돼?", "UI 개선해줘" 같은 질문도 이 스킬을 사용한다.
  Always invoke this skill for any visual styling task — even if the user doesn't say "design system."
---

# Design System — The Breathable Interface

스타일 작업 시 이 스킬을 통해 디자인 시스템 파일을 로드하고 규칙을 적용한다.

## 1. 도메인 판별 & 파일 로드

요청을 분석해 해당 파일을 읽는다.

| 작업 내용                    | 로드할 파일                        |
| ---------------------------- | ---------------------------------- |
| 색상·배경·보더·표면 구분     | `docs/design-system/colors.md`     |
| 폰트·텍스트·크기·weight      | `docs/design-system/typography.md` |
| 그림자·레이어·z-index·depth  | `docs/design-system/elevation.md`  |
| 카드·버튼·인풋·네비·컴포넌트 | `docs/design-system/components.md` |

**모든 작업에서 항상 함께 로드:** `docs/design-system/tokens.md`

여러 도메인이 걸리면 해당 파일 모두 로드한다.

## 2. 작업 수행

로드한 파일에서 토큰과 규칙을 확인한 뒤 작업을 수행한다.

- 색상은 반드시 디자인 시스템 토큰 이름으로 지정 (`primary`, `surface-container-low` 등)
- Tailwind 클래스는 `src/index.css` 테마 토큰 기반으로 선택 (원시 `bg-gray-100` 등 금지)
- 확신이 없는 토큰은 `tokens.md`에서 확인한다

### 디자인 시스템 vs 현재 프로젝트 토큰 충돌 시

**디자인 시스템 사양을 항상 우선한다.** 현재 프로젝트 코드가 달라도 디자인 시스템 기준으로 변경을 제안하고, 차이점을 사용자에게 명확히 알린다.

주요 충돌 패턴:

- **폰트:** `typography.md`는 Display/Headline에 **Manrope**, Body에 **Plus Jakarta Sans** 지정. 현재 프로젝트가 다른 폰트(`Boogaloo` 등)를 써도 Manrope으로 변경 제안.
- **헤드라인 색상:** `typography.md`는 헤드라인에 `primary` 토큰 지정. `text-foreground`나 `text-black` 대신 `text-primary`(또는 해당 CSS 변수)를 사용.
- **보더:** 현재 코드에 `border-*` 클래스가 있어도 No-Line 규칙에 따라 제거를 제안.
- **그림자:** 현재 코드에 `rgba(0,0,0,...)` 그림자가 있으면 `primary` 색조 6%로 교체 제안.

## 3. 완료 후 검증

작업 완료 후 `docs/design-system/rules.md`를 읽고 체크리스트를 확인한다.
위반 항목이 있으면 즉시 수정 후 사용자에게 알린다.
