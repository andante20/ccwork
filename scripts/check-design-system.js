#!/usr/bin/env node
// Design System 준수 검사 스크립트 (PostToolUse hook에서 호출)
// 용도: .css/.tsx/.jsx 파일 편집 후 디자인 시스템 위반 여부 자동 검사

import { readFileSync } from 'fs';
import { resolve } from 'path';

const filePath = process.argv[2];
if (!filePath) process.exit(0);

const abs = resolve(filePath);
let content;
try {
  content = readFileSync(abs, 'utf-8');
} catch {
  process.exit(0);
}

const lines = content.split('\n');
const errors = [];
const warnings = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const loc = `${filePath}:${i + 1}`;

  // ERROR: 순수 검정 금지
  if (/#000000/i.test(line)) {
    errors.push(`${loc} [ERROR] #000000 사용 금지 — #191c18 로 교체`);
  }

  // ERROR: 1px 실선 보더 금지 (CSS 문법 및 JSX 인라인 스타일 모두 감지)
  if (/border\s*:\s*['"]?\s*1px\s+solid/i.test(line)) {
    errors.push(`${loc} [ERROR] 1px solid 보더 금지 — 배경색 전환으로 구분`);
  }

  // ERROR: radius 0 금지
  if (/rounded-none|border-radius\s*:\s*0(?!\.)/i.test(line)) {
    errors.push(`${loc} [ERROR] radius 0 금지 — 최소 radius-md (0.75rem)`);
  }

  // WARN: 트랜지션 400ms 미만
  const durationMatch = line.match(/duration-(\d+)/);
  if (durationMatch && parseInt(durationMatch[1], 10) < 400) {
    warnings.push(`${loc} [WARN] 트랜지션 ${durationMatch[1]}ms — 400ms 이상 권장`);
  }

  // WARN: 원시 Tailwind 색상 클래스
  if (/\b(bg|text|border|ring)-(gray|blue|red|green|yellow|purple|pink|indigo|slate|zinc|neutral|stone|orange|amber|lime|emerald|teal|cyan|sky|violet|fuchsia|rose)-\d+/.test(line)) {
    warnings.push(`${loc} [WARN] 원시 Tailwind 색상 금지 — 디자인 시스템 토큰 사용`);
  }

  // WARN: Ghost Border opacity 초과 (15% = ~0.15)
  if (/outline-variant|ghost.?border/i.test(line)) {
    const opacityMatch = line.match(/opacity[:\s]+([0-9.]+)/);
    if (opacityMatch) {
      const val = parseFloat(opacityMatch[1]);
      if (val > 0.15 && val <= 1) {
        warnings.push(`${loc} [WARN] Ghost Border opacity ${val} — 0.15 이하로 제한`);
      } else if (val > 15 && val <= 100) {
        warnings.push(`${loc} [WARN] Ghost Border opacity ${val}% — 15% 이하로 제한`);
      }
    }
  }
}

if (errors.length === 0 && warnings.length === 0) {
  process.exit(0);
}

console.log('\n🎨 Design System 검사 결과');
console.log('='.repeat(40));

if (errors.length > 0) {
  console.log('\n❌ ERROR (수정 필요):');
  errors.forEach(e => console.log('  ' + e));
}

if (warnings.length > 0) {
  console.log('\n⚠️  WARN (검토 권장):');
  warnings.forEach(w => console.log('  ' + w));
}

console.log('');
process.exit(errors.length > 0 ? 1 : 0);
