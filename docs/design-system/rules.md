# Rules — The Breathable Interface

스타일 작업 완료 후 이 체크리스트를 확인한다.

## ✅ Do

- [ ] 여백 우선 — 화면이 꽉 차 보이면 spacing 스케일을 한 단계 올린다
- [ ] 섹션 구분은 배경색 전환만으로 표현한다
- [ ] 감정적 순간(뱃지, 스트릭)에 `secondary-container` (`#fed7d2`) 사용
- [ ] 모든 인터랙티브 요소에 최소 `radius-md` (0.75rem) 적용
- [ ] 트랜지션 `ease-in-out` 400ms 이상
- [ ] 그림자 색상은 `primary` 색조 6% (`#55624d` at 6%)
- [ ] 깊이는 색상 레이어링으로 표현
- [ ] 비대칭 레이아웃 적극 활용

## ❌ Don't

- [ ] 섹션 구분에 1px 실선 보더 사용 — **즉시 제거**
- [ ] `#000000` 사용 — `#191c18`로 교체
- [ ] `border-radius: 0` 또는 `rounded-none` 사용
- [ ] 400ms 미만 트랜지션 / "Pop" 애니메이션
- [ ] Ghost Border opacity 15% 초과
- [ ] 검정 drop shadow (`box-shadow: ... #000` 등)
- [ ] `surface-container-highest`를 `surface-dim` 이외 레이어 위에 배치
- [ ] 원시 Tailwind 색상 클래스 (`bg-gray-100`, `text-blue-500` 등)
