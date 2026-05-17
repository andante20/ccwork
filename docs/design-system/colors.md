# Colors & Surface — The Breathable Interface

## 팔레트

→ 전체 토큰 값은 `tokens.md` 참고

| 토큰                       | 역할                            |
| -------------------------- | ------------------------------- |
| `surface`                  | 메인 배경                       |
| `surface-container-low`    | 보조 섹션                       |
| `surface-container-lowest` | 인터랙티브 카드                 |
| `primary`                  | 주요 아이콘·헤드라인·버튼       |
| `secondary`                | 보조 액션·따뜻한 강조           |
| `secondary-container`      | 감정적 순간 (뱃지, 스트릭 완료) |
| `on-surface-variant`       | 본문 텍스트                     |
| `on-surface`               | 강조 텍스트 (`#191c18`)         |

## No-Line 규칙

> **섹션 구분에 1px 실선 보더를 절대 사용하지 않는다.**

경계는 배경색 전환만으로 표현한다.
`surface-container-low`가 `surface` 위에 놓이면 눈이 충분히 구분할 수 있다.

## Surface Hierarchy (중첩 레이어)

```
surface                      ← base
└─ surface-container-low     ← 보조 섹션
   └─ surface-container-lowest  ← 인터랙티브 카드 (자연스러운 lift)
```

`surface-container-highest`는 반드시 `surface-dim` 위에만 배치한다.

## Glass & Gradient 규칙

### Glassmorphism (플로팅 요소, 주요 CTA)

```
background: surface @ 70% opacity
backdrop-filter: blur(20px)
```

### Signature Gradient (CTA 버튼, 프로그레스 링)

```
direction: 135deg
from: primary (#55624d)
to:   primary-container (#98a68e)
```
