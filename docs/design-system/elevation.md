# Elevation & Depth — The Breathable Interface

## 핵심 원칙: Ambient Softness

전통적 drop shadow 대신 **색상 레이어링**으로 깊이를 표현한다.
검정 그림자 사용 금지.

## 레이어링 규칙

| 규칙             | 내용                                                         |
| ---------------- | ------------------------------------------------------------ |
| 레이어 순서 엄수 | `surface-container-highest`는 항상 `surface-dim` 위에만 배치 |
| 그림자 사용 조건 | 카드가 실제로 떠 있어야 할 때만 (명상 플레이어 등)           |

## Ambient Shadow (float 카드 전용)

```
box-shadow: 0 0 40px 0 rgba(85, 98, 77, 0.06)
                          ↑ primary 색조, 검정 절대 금지
```

→ 토큰 상세 값은 `tokens.md` 참고

## Ghost Border (접근성 폴백)

보더가 반드시 필요한 경우에만 허용:

```css
border: 1px solid rgba(197, 200, 190, 0.15) ↑ outline-variant ↑ 15% 이하;
```

**15% 초과 금지** — "Sanctuary" 미감 훼손.
