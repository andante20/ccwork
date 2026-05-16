---
name: mermaid-diagram
description: docs/architecture/index.html을 생성합니다 — 프로젝트의 컴포넌트 계층, 상태 흐름, 데이터 플로우를 시각화하는 Mermaid 다이어그램이 담긴 인터랙티브 HTML 페이지입니다. 사용자가 프로젝트 구조 시각화, 아키텍처 다이어그램 생성, 컴포넌트 의존성 파악, 상태 관리 흐름 추적, 코드베이스 문서화를 요청할 때 항상 이 스킬을 사용하세요. 트리거 키워드: "프로젝트 구조 시각화", "아키텍처 다이어그램", "컴포넌트 의존성", "mermaid 다이어그램", "상태 흐름도", "데이터 플로우", "architecture visualization", "component diagram", "dependency graph". 코드 구조의 맥락에서 "시각화" 또는 "다이어그램"이라는 단어가 나올 때도 트리거합니다.
---

## 작업

`src/` 디렉토리를 분석하고 `docs/architecture/index.html`을 생성합니다. 이 파일은 세 개의 인터랙티브 Mermaid 다이어그램으로 프로젝트 아키텍처를 시각화하는 브라우저용 HTML 페이지입니다.

## 1단계: 코드베이스 분석

Glob으로 `src/` 하위 파일 목록을 가져온 뒤 각 파일을 Read하여 다음 정보를 추출합니다:

- **컴포넌트 이름**과 export 방식 (named vs default)
- **import 구문** — 각 모듈이 의존하는 대상
- **Props 인터페이스** — 컴포넌트 간에 전달되는 데이터와 콜백
- **Context 사용** — `useNotes()` 같은 커스텀 훅을 호출하는 컴포넌트
- **로컬 상태** — `useState` 선언과 그 의미적 목적
- **API 호출** — API 레이어를 호출하는 함수와 사용하는 HTTP 메서드

다이어그램 코드 작성 전에 다음 세 가지를 명확히 파악합니다:
1. **컴포넌트 트리** (부모 → 자식 합성 관계)
2. **상태 그래프** (누가 어떤 상태를 소유하고 읽기/쓰기하는지)
3. **데이터 경로** (사용자 액션 → 핸들러 → Context → API → 백엔드 → 반환)

## 2단계: Mermaid 다이어그램 세 개 작성

### 다이어그램 1: 컴포넌트 계층 (`graph TD`)

진입점부터 하위까지 전체 컴포넌트 트리를 표시합니다. 각 엣지에는 전달되는 핵심 props나 콜백을 명시합니다. Context를 소비하는 컴포넌트는 Mermaid의 `:::` 클래스 문법으로 시각적으로 구분합니다.

반드시 담아야 할 내용:
- Provider 래퍼와 노출하는 상태
- "스마트" 컴포넌트(Context 소비) vs "순수 표현형" 컴포넌트 구분
- 슬롯/children 패턴 (예: Layout이 `sidebar`와 `main`을 ReactNode props로 받는 경우)

### 다이어그램 2: 상태 흐름 (`flowchart LR`)

사용자 액션이 시스템을 거쳐 상태 변화를 일으키는 과정을 좌→우 방향으로 표시합니다:

```
사용자 액션 → 핸들러 함수 → Context 메서드 → 상태 변이 → UI 리렌더
```

포함해야 할 내용:
- 구체적인 사용자 제스처 (새 노트 클릭, 아이템 클릭, 폼 입력, 저장 클릭, 삭제 클릭)
- 각 제스처를 처리하는 핸들러 함수
- 호출되는 Context 메서드
- 변경되는 상태 슬라이스 (`notes`, `loading`, `error`, 로컬 폼 상태)
- 결과적으로 리렌더되는 컴포넌트

### 다이어그램 3: 데이터 플로우 (`flowchart TD`)

백엔드에서 렌더된 UI까지 수직 데이터 경로 전체를 표시합니다:

```
백엔드(JSON Server) ↔ API 레이어 ↔ Context/State ↔ 컴포넌트 ↔ 사용자
```

API 엣지에 HTTP 메서드(GET, POST, PATCH, DELETE)와 각 레이어의 함수명을 표기하고, 컴포넌트별로 상태를 읽는지 쓰는지 구분합니다.

## 3단계: HTML 파일 생성

`docs/architecture/` 디렉토리가 없으면 생성한 뒤 `docs/architecture/index.html`을 작성합니다.

HTML 요구사항:
- Mermaid.js 외에 **외부 CSS 의존성 없음**
- CDN에서 Mermaid 로드: `https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js`
- 로컬 서버 없이 현대 브라우저에서 세 다이어그램 모두 정상 렌더

### 다이어그램 크기 및 줌 기능 — 중요

기본 렌더 결과는 너무 작게 보이는 경향이 있으며, 사용자가 크기를 조절할 수 없습니다. 반드시 다음을 모두 적용하세요.

#### 줌 상수

```js
const BASE_MIN_WIDTH = 720;  // 기본 최소 너비 (px)
const DEFAULT_ZOOM   = 1.0;
const ZOOM_STEP      = 0.1;
const ZOOM_MIN       = 0.3;
const ZOOM_MAX       = 2.0;
```

#### mermaid.initialize 설정

`useMaxWidth: false`를 반드시 설정해 Mermaid가 SVG를 뷰포트에 맞춰 축소하지 않도록 합니다:

```js
mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  flowchart: { useMaxWidth: false },
  graph:     { useMaxWidth: false },
});
```

#### 렌더 후 자연 크기 추출 및 줌 적용

CSS transform 대신 SVG의 `width`/`height` 속성을 직접 조작합니다. 이 방법은 레이아웃 박스가 실제 크기에 맞게 변경되어 빈 공간 문제가 없습니다:

```js
const { svg } = await mermaid.render(uid, src);
el.innerHTML = svg;
const svgEl = el.querySelector('svg');

// viewBox에서 자연 크기 추출 (비율 유지)
const vb = svgEl.getAttribute('viewBox'); // "minX minY W H"
const [, , vbW, vbH] = vb.trim().split(/\s+/).map(Number);
const baseW = Math.max(vbW, BASE_MIN_WIDTH);
const baseH = vbH * (baseW / vbW);
naturalDims[id] = { w: baseW, h: baseH };

// 속성 초기화 후 줌 적용
svgEl.removeAttribute('width');
svgEl.removeAttribute('height');
applyZoom(id, zoomState[id]);
```

#### applyZoom 함수

```js
function applyZoom(id, zoom) {
  zoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, Math.round(zoom * 10) / 10));
  zoomState[id] = zoom;

  const dims  = naturalDims[id];
  const svgEl = document.querySelector(`#${id} svg`);
  if (svgEl && dims) {
    svgEl.style.width  = (dims.w * zoom) + 'px';
    svgEl.style.height = (dims.h * zoom) + 'px';
  }

  const label = document.querySelector(`.zoom-pct[data-id="${id}"]`);
  if (label) label.textContent = Math.round(zoom * 100) + '%';
}
```

#### 각 다이어그램에 줌 바 추가

`.diagram-desc` 아래, `.diagram-wrap` 위에 줌 컨트롤을 배치합니다:

```html
<div class="zoom-bar">
  <button class="zoom-btn" data-action="out"   data-id="d1">−</button>
  <span   class="zoom-pct"                     data-id="d1">100%</span>
  <button class="zoom-btn" data-action="in"    data-id="d1">+</button>
  <div class="zoom-sep"></div>
  <button class="zoom-btn" data-action="reset"  data-id="d1" title="초기화">↺</button>
</div>
```

줌 버튼 이벤트:

```js
document.querySelectorAll('.zoom-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.id, action = btn.dataset.action;
    const cur = zoomState[id] || DEFAULT_ZOOM;
    if      (action === 'in')    applyZoom(id, cur + ZOOM_STEP);
    else if (action === 'out')   applyZoom(id, cur - ZOOM_STEP);
    else if (action === 'reset') applyZoom(id, DEFAULT_ZOOM);
  });
});
```

#### CSS

```css
.zoom-bar  { display: flex; align-items: center; gap: 5px; justify-content: flex-end; margin-bottom: 14px; }
.zoom-btn  { width: 30px; height: 30px; border-radius: 7px; cursor: pointer; border: 1px solid var(--border); background: var(--card); }
.zoom-pct  { min-width: 42px; text-align: center; font-size: 0.78rem; font-weight: 600; color: var(--muted); }
.zoom-sep  { width: 1px; height: 18px; background: var(--border); margin: 0 2px; }
.diagram-wrap { overflow: auto; width: 100%; }
.mermaid   { display: inline-block; }
.mermaid svg { display: block; }
```

### 필수 구조

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>[프로젝트명] Architecture</title>
  <script src="https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js"></script>
  <style>
    /* 자급자족 스타일 — 외부 의존성 없음 */
    /* 라이트/다크 테마 전환을 위한 CSS 변수 사용 */
  </style>
</head>
<body>
  <!-- 헤더: 프로젝트명 + 생성 시각 -->
  <!-- 테마 토글 버튼 (라이트 / 다크) -->
  <!-- 탭 네비게이션: 컴포넌트 계층 | 상태 흐름 | 데이터 플로우 -->
  <!-- 탭 패널: 다이어그램당 <div class="mermaid"> 하나씩 -->
  <script>
    mermaid.initialize({ startOnLoad: false, theme: 'default',
                         flowchart: { useMaxWidth: false }, graph: { useMaxWidth: false } });
    // 탭 전환 로직
    // 테마 토글: theme: 'dark' 또는 'default'로 mermaid 재초기화 후 재렌더
    // 렌더 후 반드시 SVG width 처리 (위 크기 지침 참고)
  </script>
</body>
</html>
```

테마 전환 시, Mermaid를 재초기화한 뒤 원본 소스를 복원하고 다이어그램을 재렌더합니다. 재렌더 후에도 SVG 크기 처리를 반드시 다시 적용합니다.

## 4단계: 결과 확인 및 출력

파일 작성 후:
1. 출력 경로 명시: `docs/architecture/index.html`
2. 전체 HTML 소스를 코드 블록으로 출력하여 인라인 검토 가능하게 제공
3. 로컬 서버 없이 브라우저에서 바로 열 수 있음을 안내
