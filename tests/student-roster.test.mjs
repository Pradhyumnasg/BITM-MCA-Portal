import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../src/data/student-records.ts', import.meta.url), 'utf8')
const rosterSource = source.match(/export const students2026_28[\s\S]*?\n\]/)?.[0] ?? ''
const students2026_28 = [...rosterSource.matchAll(/\{ rollNo: (\d+), usn: '([^']+)', name: '([^']+)', batch: '2026-2028', section: '([AB])' \}/g)]
  .map((match) => ({ rollNo: Number(match[1]), usn: match[2], name: match[3], section: match[4] }))

test('2026-2028 roster preserves both 46-student sections', () => {
  assert.equal(students2026_28.length, 92)
  assert.equal(students2026_28.filter((student) => student.section === 'A').length, 46)
  assert.equal(students2026_28.filter((student) => student.section === 'B').length, 46)
  assert.equal(new Set(students2026_28.map((student) => student.usn)).size, 92)
  assert.deepEqual(students2026_28.map((student) => student.rollNo), Array.from({ length: 92 }, (_, index) => index + 1))
})

test('temporary identifiers retain source gaps and section boundary', () => {
  assert.equal(students2026_28[45].usn, '22BI26MCA048-T')
  assert.equal(students2026_28[46].usn, '22BI26MCA049-T')
  assert.equal(students2026_28.some((student) => student.usn === '22BI26MCA025-T'), false)
  assert.equal(students2026_28.some((student) => student.usn === '22BI26MCA037-T'), false)
  assert.equal(students2026_28.at(-1)?.usn, '22BI26MCA094-T')
})
