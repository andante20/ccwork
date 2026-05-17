# The Breathable Interface — Design System

> **Creative North Star: "The Digital Sanctuary"**
> 스크린을 대시보드가 아닌 큐레이션된 공간으로 다룬다. 의도적 비대칭과 여백으로 고요함과 고급스러움을 만든다.

---

## 파일 맵

| 작업 유형             | 참고 파일                        |
| --------------------- | -------------------------------- |
| 토큰 전체 조회        | [`tokens.md`](tokens.md)         |
| 색상·표면·배경        | [`colors.md`](colors.md)         |
| 폰트·텍스트·크기      | [`typography.md`](typography.md) |
| 그림자·레이어·z-index | [`elevation.md`](elevation.md)   |
| 카드·버튼·인풋·네비   | [`components.md`](components.md) |
| 작업 완료 후 검증     | [`rules.md`](rules.md)           |

---

## 항상 적용 (파일 읽기 없이)

- 1px 실선 보더 금지 — 섹션은 배경색 전환으로만 구분
- `#000000` 금지 — on-surface는 `#191c18`
- `radius-0` 금지 — 모든 인터랙티브 요소 최소 `radius-md` (0.75rem)
- 트랜지션 `ease-in-out` 400ms 이상
