# Tokens — The Breathable Interface

모든 스타일 작업에서 이 토큰을 사용한다. 원시 값 직접 사용 금지.

## 색상

| 토큰                        | 값        | 용도                                |
| --------------------------- | --------- | ----------------------------------- |
| `surface`                   | `#f8faf3` | 메인 배경                           |
| `surface-bright`            | `#ffffff` | 가장 밝은 표면                      |
| `surface-container-low`     | `#f2f4ed` | 보조 섹션 / 콘텐츠 그룹             |
| `surface-container-lowest`  | `#ffffff` | 인터랙티브 카드 (중첩)              |
| `surface-container-highest` | —         | 링 차트 트랙 배경, 가장 어두운 표면 |
| `surface-dim`               | —         | 떠 있는 요소 하단 레이어            |
| `primary`                   | `#55624d` | 주요 아이콘, 헤드라인, 버튼         |
| `primary-container`         | `#98a68e` | Signature Gradient 끝값             |
| `primary-fixed`             | `#d9e7cd` | 포커스 인풋 배경                    |
| `secondary`                 | `#755754` | 보조 액션 / 따뜻한 강조             |
| `secondary-container`       | `#fed7d2` | 감정적 보상 (뱃지, 스트릭)          |
| `on-surface-variant`        | `#444841` | 본문 텍스트                         |
| `on-surface`                | `#191c18` | 강조 텍스트 (검정 대용)             |
| `outline-variant`           | `#c5c8be` | Ghost Border (15% opacity 이하만)   |

## 반경 (Border Radius)

| 토큰          | 값        | 용도                             |
| ------------- | --------- | -------------------------------- |
| `radius-md`   | `0.75rem` | 최소 반경 — 모든 인터랙티브 요소 |
| `radius-lg`   | `1rem`    | 표준 카드·인풋                   |
| `radius-xl`   | `1.5rem`  | Hero 컨테이너                    |
| `radius-full` | `9999px`  | Floating Nav pill                |

## 그림자 (Float 시에만 사용)

| 속성    | 값                                                |
| ------- | ------------------------------------------------- |
| blur    | `40px`                                            |
| spread  | `0px`                                             |
| opacity | `6%`                                              |
| color   | `primary` 색조 (`#55624d` at 6%) — 검정 절대 금지 |

## 트랜지션

| 속성     | 값            |
| -------- | ------------- |
| easing   | `ease-in-out` |
| duration | `400ms` 이상  |
