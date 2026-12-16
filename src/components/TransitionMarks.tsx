'use client'

import { useEffect, useState } from 'react'
import type { StudentRecord } from '@/data/student-records'
import { createClient } from '@/lib/supabase/client'

const components = [
  { key: 'individual', label: 'Individual', max: 7 },
  { key: 'group_marks', label: 'Group', max: 7 },
  { key: 'viva', label: 'Viva voce', max: 6 },
] as const
const assessmentNumbers = [1, 2, 3, 4, 5]
const subjectCode = '1MRMI109'
type Scores = Record<typeof components[number]['key'], number>
type Assessment = Scores & { assessment: number }
const total = (row: Scores) => row.individual + row.group_marks + row.viva

function TransitionChart({ rows }: { rows: Assessment[] }) {
  return (
    <figure className="space-y-3 border-t border-border pt-4">
      <figcaption className="font-semibold">Assessment totals out of 20</figcaption>
      {rows.length === 0 ? (
        <p className="text-sm text-muted-foreground">T1–T5 are pending. Save an assessment to see its score here.</p>
      ) : <>
      <div aria-hidden="true" className="grid grid-cols-[2rem_minmax(0,1fr)_4rem] gap-3 text-xs tabular-nums text-muted-foreground">
        <div className="col-start-2 flex justify-between border-b border-border pb-1">
          <span>0</span><span>10</span><span>20</span>
        </div>
      </div>
      <ol className="space-y-2 text-sm tabular-nums">
        {assessmentNumbers.map(number => {
          const row = rows.find(item => item.assessment === number)
          const score = row ? total(row) : null
          return (
            <li key={number} className="grid grid-cols-[2rem_minmax(0,1fr)_4rem] items-center gap-3">
              <span>T{number}</span>
              {score === null ? (
                <span aria-hidden="true" className="border-t border-dashed border-border" />
              ) : (
                <span aria-hidden="true" className="h-3 overflow-hidden rounded-sm bg-muted">
                  <span className="block h-full bg-primary" style={{ width: `${score * 5}%` }} />
                </span>
              )}
              <span className={score === null ? "text-right text-muted-foreground" : "text-right font-semibold"}>{score ?? 'Pending'}</span>
            </li>
          )
        })}
      </ol>
      </>}
    </figure>
  )
}

function AssessmentRow({ number, saved, onSave }: {
  number: number
  saved?: Assessment
  onSave: (row: Assessment) => Promise<boolean>
}) {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const formId = 'transition-t' + number
  return (
    <tr className="border-t border-border">
      <th scope="row" className="p-2">T{number}</th>
      {components.map(({ key, label, max }) => (
        <td key={key} className="p-2">
          <input aria-label={`T${number} ${label} out of ${max}`} form={formId} name={key}
            type="number" required min="0" max={max} step="any" defaultValue={saved?.[key]}
            disabled={busy} onChange={() => setMessage('')}
            className="w-16 rounded border border-border bg-background p-2" />
        </td>
      ))}
      <td className="p-2">{saved ? total(saved) : '—'}</td>
      <td className="p-2">
        <form id={formId} onSubmit={async event => {
          event.preventDefault()
          const values = new FormData(event.currentTarget)
          setBusy(true)
          try {
            const ok = await onSave({ assessment: number, individual: Number(values.get('individual')),
              group_marks: Number(values.get('group_marks')), viva: Number(values.get('viva')) })
            setMessage(ok ? 'Saved' : 'Save failed. Retry.')
          } catch {
            setMessage('Save failed. Retry.')
          } finally {
            setBusy(false)
          }
        }}>
          <button disabled={busy} className="rounded-md border border-border px-3 py-2 text-sm font-medium text-primary hover:bg-muted disabled:opacity-60">{busy ? 'Saving…' : 'Save'}</button>
          <span role="status" className="ml-2 text-sm">{message}</span>
        </form>
      </td>
    </tr>
  )
}

function StudentSheet({ batchStart, usn, staff }: { batchStart: number; usn: string; staff: boolean }) {
  const [rows, setRows] = useState<Assessment[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!staff) return
    let current = true
    const load = async () => {
      try {
        const { data, error } = await createClient().from('transition_marks')
          .select('assessment, individual, group_marks, viva')
          .eq('batch_start', batchStart).eq('usn', usn).eq('subject_code', subjectCode)
        if (error) throw error
        if (current) setRows(data)
      } catch {
        if (current) setFailed(true)
      }
    }
    void load()
    return () => { current = false }
  }, [batchStart, usn, staff, attempt])

  const editable = staff && rows !== null && !failed
  const sum = rows?.reduce((acc, row) => acc + total(row), 0)
  async function save(row: Assessment) {
    const { error } = await createClient().from('transition_marks').upsert({
      batch_start: batchStart, usn, subject_code: subjectCode, ...row,
    })
    if (error) return false
    setRows(previous => [...(previous ?? []).filter(item => item.assessment !== row.assessment), row])
    return true
  }

  return <>
    {staff && failed && <p role="alert">Could not load saved marks. <button className="underline" onClick={() => { setFailed(false); setAttempt(attempt + 1) }}>Retry</button></p>}
    {staff && !rows && !failed && <p role="status">Loading marks…</p>}
    <div className="overflow-x-auto">
      <table className="w-full text-left tabular-nums">
        <thead><tr>{['Assessment', ...components.map(c => `${c.label} (/${c.max})`), 'Total (/20)', ...(editable ? ['Action'] : [])].map(label =>
          <th key={label} scope="col" className="p-2">{label}</th>)}</tr></thead>
        <tbody>{assessmentNumbers.map(number =>
          editable ? <AssessmentRow key={number} number={number} saved={rows.find(row => row.assessment === number)} onSave={save} /> :
            <tr key={number} className="border-t border-border">
              <th scope="row" className="p-2">T{number}</th>
              {[...components.map(c => c.key), 'total'].map(column => <td key={column} className="p-2">—</td>)}
            </tr>)}</tbody>
      </table>
    </div>
    {editable && <TransitionChart rows={rows} />}
    <p>{rows?.length === 5 && sum !== undefined ? `Total ${sum} / 100 · Scaled mark ${sum / 4} / 25` : rows ? `${rows.length} of 5 assessments recorded. Final mark pending.` : "Total — / 100 · Scaled mark — / 25"}</p>
  </>
}

export function TransitionMarks({ student, staff }: { student: StudentRecord; staff: boolean }) {
  return (
    <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
      <h3 className="text-xl font-semibold">Transition marks</h3>
      <p>Research Methodology and IPR · {subjectCode}</p>
      <p>Roll {student.rollNo} · Section {student.section} · {student.batch}</p>
      <StudentSheet batchStart={Number(student.batch.slice(0, 4))} usn={student.usn} staff={staff} />
    </section>
  )
}
