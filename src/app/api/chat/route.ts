import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import { allStudents } from '@/data/student-records'
import { marks2024_2026 } from '@/data/student-marks'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const marksMap = new Map(marks2024_2026.map(m => [m.usn.toUpperCase(), m]))

function extractSemester(query: string): number | null {
  const match = query.match(/\b([1-6])(st|nd|rd|th)?\s*sem/i)
  return match ? parseInt(match[1]) : null
}

const calculateSemStats = (semObj: Record<string, number | null> | undefined) => {
  if (!semObj) return null
  let obtained = 0
  let totalMax = 0
  let count = 0

  Object.entries(semObj).forEach(([subject, mark]) => {
    if (mark !== null && mark !== undefined) {
      obtained += mark
      const maxMark = subject.toUpperCase().includes('PROJECT') ? 200 : 100
      totalMax += maxMark
      count++
    }
  })

  if (count === 0) return null
  const percentage = Math.round((obtained / totalMax) * 100)
  return { obtained, totalMax, percentage, count }
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()
    const lastMessage = messages[messages.length - 1]
    const rawQuery: string = lastMessage.content
    const q = rawQuery.toLowerCase().trim()

    // 1. Match Student Records
    const matchedStudents = allStudents.filter(s => 
      s.name.toLowerCase().includes(q) ||
      s.usn.toLowerCase().includes(q) ||
      (s.company && s.company.toLowerCase().includes(q)) ||
      (q.includes('placement') && s.company) ||
      (q.includes('offcampus') && !s.company && (s.batch === '2023-2025' || s.batch === '2024-2026')) ||
      (q.includes(s.batch))
    ).slice(0, 12)

    const studentCards = matchedStudents.map(s => {
      const m = marksMap.get(s.usn.toUpperCase())
      const sem1Stats = m ? calculateSemStats(m.sem1) : null
      const sem3Stats = m ? calculateSemStats(m.sem3) : null
      
      return {
        usn: s.usn,
        name: s.name,
        batch: s.batch,
        company: s.company,
        package: s.package,
        primaryStats: sem3Stats || sem1Stats
      }
    })

    // 2. Match LMS Materials
    const semester = extractSemester(rawQuery)
    let dbQuery = supabase.from('lms_content').select('subject_name, material_type, semester, upload_date, file_url')
    if (semester) dbQuery = dbQuery.eq('semester', semester)

    const keyword = rawQuery.replace(/lms|notes|material|upload|resource|find|show|me|all|student|marks|placement/gi, '').trim()
    if (keyword.length > 2) dbQuery = dbQuery.ilike('subject_name', `%${keyword}%`)

    const { data: lmsData } = await dbQuery.limit(8)

    let summaryText = ''
    if (studentCards.length > 0) {
      summaryText = `Found ${studentCards.length} student record${studentCards.length > 1 ? 's' : ''} matching "${rawQuery}":`
    } else if (lmsData && lmsData.length > 0) {
      summaryText = `Found ${lmsData.length} LMS study resource${lmsData.length > 1 ? 's' : ''} matching "${rawQuery}":`
    } else {
      summaryText = `No exact records found matching "${rawQuery}". Try typing a student name (e.g. Pallavi, Nida), USN (3BR24MC001), or company (BITM, Accenture).`
    }

    return NextResponse.json({
      result: summaryText,
      students: studentCards,
      lms: lmsData || []
    })

  } catch (err) {
    console.error('NexaAI Search API error:', err)
    return NextResponse.json({ result: 'Search failed. Please try again.' }, { status: 500 })
  }
}
