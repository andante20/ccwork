# Typography — The Breathable Interface

## 폰트 페어링

| 역할               | 폰트                  | 특성                            |
| ------------------ | --------------------- | ------------------------------- |
| Display / Headline | **Manrope**           | 넓은 자간, 고급 에디토리얼 느낌 |
| Title / Body       | **Plus Jakarta Sans** | 현대적, 기능적 가독성           |

## 계층별 스펙

| 레벨         | 폰트              | 크기     | 색상                 | 예시 용도             |
| ------------ | ----------------- | -------- | -------------------- | --------------------- |
| `display-lg` | Manrope           | `3.5rem` | `primary`            | "Good morning, Sarah" |
| `title-md`   | Plus Jakarta Sans | —        | `primary`            | 카드 헤딩             |
| `body`       | Plus Jakarta Sans | —        | `on-surface-variant` | 본문 텍스트           |

## 적용 규칙

- **헤드라인 색상:** `on-surface`(어두운 색) 대신 `primary`를 사용 — 강한 대비를 피함
- **본문 색상:** `on-surface-variant` (`#444841`) — 눈 피로 감소
- **크기 계층:** weight 변화로 계층 구분 (크기만으로 계층 구분 금지)
- **절대 금지:** `#000000` 사용. on-surface조차 `#191c18` 소프트 차콜 사용
