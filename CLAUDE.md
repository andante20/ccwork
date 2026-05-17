# CLAUDE.md

이 파일은 Claude Code(claude.ai/code)가 이 저장소에서 작업할 때 참고하는 가이드입니다.

## 명령어

```bash
npm run dev          # Vite 개발 서버(:5173) + JSON Server(:3001) 동시 실행
npm run build        # TypeScript 검사 + Vite 프로덕션 빌드
npm run lint         # ESLint 자동 수정 포함 실행
npm run format       # Prettier 포맷터 실행
npm test             # Vitest 단일 실행
npm run test:watch   # Vitest 감시 모드
npm run server       # JSON Server만 실행 (목업 API, :3001)
```

단일 테스트 파일 실행: `npx vitest run src/components/NoteList.test.tsx`

## 아키텍처

**기술 스택:** React 19 + TypeScript(strict) + Vite + Tailwind CSS 4 + JSON Server(목업 백엔드)

### 상태 관리

Redux 없이 React Context API만 사용. 전역 상태는 `src/context/NotesContext.tsx`에 위치하며 `useNotes()` 훅으로 접근.

- **Context 제공 값:** `{ notes, loading, error, createNote, updateNote, deleteNote }`
- **Context 초기화:** `NotesProvider` 마운트 시 `useEffect`로 `fetchNotes()` 자동 호출
- **상태 갱신:** 스프레드/map/filter로 불변성 유지 (`notes.map(...)`, `notes.filter(...)`)
- **폼 상태:** `title`, `content`, `saving`은 `NoteEditor` 로컬 상태 — 전역 컨텍스트에 두지 않음

### 컴포넌트 구조

```
App                          ← selectedNoteId, isCreating 로컬 상태 관리
└─ NotesProvider             ← 전역 notes 상태
   └─ Layout                 ← 헤더 + 2단 레이아웃 (sidebar | main)
      ├─ NoteList            ← useNotes()로 notes 목록 렌더링 (loading/error/empty/list 4가지 상태)
      │  └─ NoteItem         ← 단일 노트 카드, 선택/삭제 콜백 수신
      └─ NoteEditor          ← useNotes()로 저장, useEffect로 selectedNoteId 변경 시 폼 동기화
```

**App의 역할:** `selectedNoteId`와 `isCreating`으로 편집/생성 모드를 조율. 두 상태는 상호 배타적(`isCreating=true`이면 `selectedNoteId=null`).

### 데이터 흐름

| 동작      | 흐름                                                                               |
| --------- | ---------------------------------------------------------------------------------- |
| 목록 조회 | `NotesProvider` 마운트 → `fetchNotes()` → `notes` 상태 → `NoteList` 렌더링         |
| 노트 생성 | `createNote(title, content)` → `api.createNote()` → `setNotes([...prev, newNote])` |
| 노트 수정 | `updateNote(id, updates)` → `api.updateNote()` → `setNotes(prev.map(...))`         |
| 노트 삭제 | `deleteNote(id)` → `api.deleteNote()` → `setNotes(prev.filter(...))`               |

### API 레이어

`src/api/notes.ts`가 `http://localhost:3001`에 대한 모든 HTTP 호출 담당.

- 타임스탬프(`createdAt`, `updatedAt`)는 **API 레이어에서만** 설정 — 컴포넌트에서 직접 설정 금지
- `createNote()`: POST 시 두 타임스탬프 모두 추가
- `updateNote()`: PATCH 시 `updatedAt`만 갱신

### 스타일 규칙

스타일·색상·폰트·레이아웃·컴포넌트 작업 시 **`design-system` 스킬을 호출**한다.

Tailwind CSS 커스텀 테마 토큰은 `src/index.css`에 정의. 원시 Tailwind 색상 클래스(`bg-gray-100`) 대신 항상 테마 토큰(`bg-background`, `bg-card`, `text-foreground`, `text-muted`, `border-border`, `bg-destructive`) 사용.

### 디자인 시스템 (The Breathable Interface)

> 상세 스펙: `docs/design-system/` 참고

스타일 작업별 파일:

- 색상·표면 → `colors.md` / 타이포그래피 → `typography.md`
- 그림자·레이어 → `elevation.md` / 컴포넌트 → `components.md`
- 토큰 전체 조회 → `tokens.md` / 규칙 검증 → `rules.md`

**항상 적용 (파일 읽기 없이):**

- 1px 실선 보더 금지 — 섹션은 배경색 전환으로만 구분
- `#000000` 금지 — on-surface는 `#191c18`
- radius 0 금지 — 최소 `md` (0.75rem)
- 트랜지션 `ease-in-out` 400ms 이상

## 구현 패턴

### 컴포넌트 패턴

- **Named export** 사용 (`export function NoteList`) — default export 아님
- **Props 타입 이름:** `{ComponentName}Props` 형식, 컴포넌트 파일 내 동일 위치에 선언
- **조건부 렌더링:** early return으로 loading/error/empty 처리 후 정상 JSX 반환
- **역할 분리:** `NoteItem`, `Layout`은 순수 표현형(context 미사용) / `NoteList`, `NoteEditor`는 `useNotes()` 직접 호출
- **슬롯 패턴:** `Layout`은 `sidebar`, `main`을 `ReactNode`로 받아 조합 — 레이아웃 자체는 내용을 모름

### 상태 관리 패턴

- **함수형 업데이트 필수:** `setNotes((prev) => [...prev, newNote])` — prev 없이 직접 참조 금지
- **파생 상태:** `notes.find()`로 즉시 계산 (`selectedNote = notes.find(...)`) — 별도 state에 저장 금지
- **비동기 로딩 플래그:** `setSaving(true)` → try/await → finally `setSaving(false)` 패턴 일관 사용
- **Context null 가드:** `createContext<Type | null>(null)` + 훅 내부에서 null 체크 후 throw

### API 호출 패턴

- **Context에서 import:** `import * as api from '../api/notes'` (namespace import) — 개별 import 금지
- **응답 검사:** `if (!res.ok) throw new Error('...')` 패턴으로 모든 fetch 결과 검사
- **POST/PATCH 헤더:** `{ 'Content-Type': 'application/json' }` 항상 포함, body는 `JSON.stringify()`

### 네이밍 패턴

| 대상               | 패턴             | 예시                                     |
| ------------------ | ---------------- | ---------------------------------------- |
| 이벤트 핸들러 함수 | `handle{Action}` | `handleSave`, `handleNewNote`            |
| 이벤트 콜백 props  | `on{Action}`     | `onSelect`, `onDelete`, `onDone`         |
| Context 메서드     | `{verb}Note`     | `createNote`, `updateNote`, `deleteNote` |
| API 함수           | `{verb}Note`     | `createNote`, `updateNote`, `deleteNote` |
| boolean 상태       | `is` 접두사 권장 | `isCreating`, `isSelected`               |

## 일관성 없는 패턴 (주의)

아래 패턴들은 현재 코드베이스 내에서 불일치가 존재합니다.

1. **boolean 상태 명명 불일치:** `isCreating`, `isSelected`는 `is` 접두사를 쓰지만 `loading`, `saving`은 그렇지 않음 — 새 boolean state 추가 시 `is` 접두사로 통일 권장
2. **export 방식 불일치:** 모든 컴포넌트는 named export이나 `App.tsx`만 `export default` 사용
3. **inline style 사용:** `Layout.tsx`에서 `fontFamily`와 `height: calc(100vh - 65px)`를 inline style로 작성 — Tailwind 토큰 원칙의 예외

## 커밋 컨벤션

Conventional Commits 형식을 강제합니다. `git commit` 시 pre-commit(lint-staged)과 commit-msg(commitlint) 훅이 자동 실행됩니다.

### 형식

```
<type>: <제목>

<본문 첫째 줄>
<본문 둘째 줄>
```

- **제목 필수** — 비어있으면 커밋 차단
- **본문 최소 2줄 필수** — 미충족 시 커밋 차단
- **대소문자 검사 없음** — 한국어 제목 사용 가능

### 허용 type

| type       | 용도                       |
| ---------- | -------------------------- |
| `feat`     | 새 기능                    |
| `fix`      | 버그 수정                  |
| `docs`     | 문서 변경                  |
| `style`    | 포맷/공백 (코드 변경 없음) |
| `refactor` | 리팩토링                   |
| `test`     | 테스트 추가/수정           |
| `chore`    | 빌드/설정 변경             |

## 테스트

**환경:** Vitest + jsdom + @testing-library/react. `globals: true`이므로 `describe`/`test`/`expect` import 불필요.

### API 모킹

테스트에서 실제 HTTP 요청 대신 반드시 API 모듈을 mock해야 함.

```ts
vi.mock('../api/notes', () => ({
  fetchNotes: vi.fn(),
  createNote: vi.fn(),
  updateNote: vi.fn(),
  deleteNote: vi.fn(),
}));
```

### 컴포넌트 렌더링

`useNotes()`를 사용하는 컴포넌트는 반드시 `NotesProvider`로 감싸야 함. 컨텍스트 상태 제어가 필요하면 커스텀 래퍼를 사용.

```ts
// NotesProvider가 필요한 컴포넌트 테스트
render(<NotesProvider><NoteList onSelect={vi.fn()} selectedNoteId={null} /></NotesProvider>);

// 비동기 상태 대기
await waitFor(() => expect(screen.getByText('제목')).toBeInTheDocument());
```

### 테스트 작성 기준

- **단위 테스트 대상:** 컴포넌트의 4가지 UI 상태(loading/error/empty/list), 사용자 이벤트(클릭, 입력), 폼 유효성 검사
- **통합 테스트 대상:** Context 메서드 호출 후 UI 반영, `NoteEditor` ↔ Context 연동
- **모킹 필수:** `src/api/notes.ts` 전체 — 테스트가 JSON Server 실행 여부에 의존하면 안 됨
- `NoteItem` 삭제 버튼은 `stopPropagation` 사용 — 클릭 시 선택 이벤트 미발생 검증 필요
- `NoteEditor`의 `useEffect`는 `selectedNoteId` 변경 시 폼을 초기화 — 전환 시나리오 테스트 필요
