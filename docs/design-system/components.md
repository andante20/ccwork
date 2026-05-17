# Components — The Breathable Interface

## Cards & Layout

| 속성             | 값                    | 비고                      |
| ---------------- | --------------------- | ------------------------- |
| 구분자           | 사용 금지             | 간격으로만 구분           |
| 콘텐츠 블록 간격 | `spacing-8` (2.75rem) | 여백 부족 시 한 단계 올림 |
| 모서리 (Hero)    | `radius-xl` (1.5rem)  |                           |
| 모서리 (표준)    | `radius-lg` (1rem)    |                           |

## Floating Bottom Navigation

| 속성            | 값                                     |
| --------------- | -------------------------------------- |
| 컨테이너        | 박스 없음 — Glassmorphism pill         |
| 모서리          | `radius-full` (9999px)                 |
| 아이콘 스트로크 | 1pt thin-stroke 라인아트               |
| 활성 상태       | `primary` color glow — solid fill 금지 |

→ Glassmorphism 스펙: `colors.md` Glass & Gradient 규칙 참고

## Ring Charts (웰니스 프로그레스)

| 속성       | 값                                                   |
| ---------- | ---------------------------------------------------- |
| 선 두께    | 12pt                                                 |
| 끝 처리    | `round`                                              |
| 트랙 배경  | `surface-container-highest`                          |
| 프로그레스 | Signature Gradient (`primary` → `primary-container`) |

## Input Fields

| 상태   | 스타일                                                       |
| ------ | ------------------------------------------------------------ |
| 기본   | `surface-container-low` 배경 + `radius-xl`, 하단 보더 없음   |
| 포커스 | 배경 → `primary-fixed` (`#d9e7cd`) 전환. 강한 보더 추가 금지 |

## 공통 규칙

- 모든 인터랙티브 요소 최소 `radius-md` (0.75rem) 적용
- 트랜지션 `ease-in-out` 400ms 이상 (`tokens.md` 참고)
- 비대칭 레이아웃 권장 (헤더 좌정렬 + 서브레이블 우측 오프셋 등)
