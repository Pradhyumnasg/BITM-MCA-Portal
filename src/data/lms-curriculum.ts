// --- Batch Curriculum Directory Structure ---
const subjects: Record<number, string[]> = {
  1: [
    'PROBLEM SOLVING USING C',
    'DISCRETE MATHEMATICS, GRAPH THEORY, PROBABILITY AND STATISTICS',
    'DATABASE MANAGEMENT SYSTEMS',
    'OPERATING SYSTEM',
    'WEB TECHNOLOGIES',
    'DBMS AND WEB TECHNOLOGIES LABORATORY',
    'RESEARCH METHODOLOGY AND IPR'
  ],
  2: [
    'DATA ANALYTICS USING PYTHON',
    'DATA STRUCTURE AND ALGORITHMS',
    'DATA STRUCTURE AND ALGORITHMS LABORATORY',
    'OBJECT ORIENTED PROGRAMMING USING JAVA',
    'OBJECT ORIENTED PROGRAMMING USING JAVA LABORATORY',
    'SOFTWARE ENGINEERING',
    'WEB APPLICATION DEVELOPMENT'
  ],
  3: [
    'MACHINE LEARNING',
    'DEEP LEARNING',
    'COMPUTER VISION',
    'DATA MINING AND WAREHOUSING',
    'STATISTICAL ANALYSIS USING R',
    'SOCIAL MEDIA ANALYTICS',
    'PROJECT WORK'
  ],
  4: [
    'AGENTIC AI',
    'DATA ENGINEERING',
    'TECHNICAL SEMINAR',
    'INTERNSHIP',
    'PROJECT WORK PHASE-2'
  ]
}

export const BATCH_CURRICULUM: Record<string, Record<number, string[]>> = {
  '2025-2027': subjects,
  '2026-2028': subjects,
}

export const semesters = ['Semester I', 'Semester II', 'Semester III', 'Semester IV']

export function semesterNumber(value: unknown) {
  const index = semesters.indexOf(String(value))
  if (index >= 0) return index + 1
  return /^[1-4]$/.test(String(value)) ? Number(value) : null
}
