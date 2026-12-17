"use client";

import { useState } from "react";
import type report from "@/review/data/semester-one-t1.json";
import type { Metric } from "@/review/lib/semester-one-analysis";

type Section = typeof report.sections[number];
const cell = "border-b border-border px-3 py-2";
const control = "block mt-1 h-10 rounded-md border border-border bg-background px-3 text-sm font-normal";

export default function StudentRecords({ section, subjects, metric }: {
  section: Section;
  subjects: typeof report.subjects;
  metric: Metric;
}) {
  const attendance = metric === "attendance";
  const [subject, setSubject] = useState("");
  const defaultMode = "below";
  const [mode, setMode] = useState(defaultMode);
  const [cutoff, setCutoff] = useState(attendance ? 101 : 21);
  const below = mode === "below" && cutoff <= (attendance ? 100 : 20);
  const [minimum, setMinimum] = useState("");
  const [maximum, setMaximum] = useState("");
  const [search, setSearch] = useState("");
  const percent = attendance || mode === "percent";
  const limit = percent ? 100 : 20;
  const low = minimum === "" ? 0 : Number(minimum);
  const high = maximum === "" ? limit : Number(maximum);
  const invalid = low < 0 || high > limit || low > high;
  const query = search.trim().toLowerCase();
  const filtering = below || mode === "absent" || minimum !== "" || maximum !== "";

  function matches(value: number | string | null, index: number) {
    if (subject && subjects[index].code !== subject) return false;
    if (mode === "absent") return value === "ab";
    if (typeof value !== "number") return false;
    if (below) return value < cutoff;
    const score = mode === "percent" ? value * 100 / 20 : value;
    return score >= low && score <= high;
  }

  const rows = section.students.filter(student =>
    `${student.name} ${student.usn}`.toLowerCase().includes(query) &&
    (!filtering || student[metric].some(matches))
  );

  function changeMode(next: string) {
    setMode(next);
    setCutoff(attendance ? 101 : 21);
    setMinimum("");
    setMaximum("");
  }

  return <>
    <fieldset className="my-4 flex flex-wrap items-end gap-3 text-sm font-medium">
      <legend className="sr-only">Section {section.name} student filters</legend>
      <label>Student
        <input type="search" className={control} placeholder="Name or USN" value={search} onChange={e => setSearch(e.target.value)} />
      </label>
      <label>Subject
        <select className={control} value={subject} onChange={e => setSubject(e.target.value)}>
          <option value="">Any subject</option>
          {subjects.map(s => <option key={s.code} value={s.code}>{s.name}</option>)}
        </select>
      </label>
      {attendance && <label>Attendance
        <select className={control} value={mode} onChange={e => changeMode(e.target.value)}>
          <option value="below">Below a percentage</option>
          <option value="range">Custom range</option>
        </select>
      </label>}
      {mode === "below" && <div className="min-w-0 basis-full sm:basis-72 sm:grow">
        <label className="block">
          <span className="font-semibold tabular-nums">{below ? `Below ${cutoff}${attendance ? "%" : " marks"}` : attendance ? "All percentages" : "All marks"}</span>
          <input type="range" min={0} max={attendance ? 101 : 21} step={1} value={cutoff}
            aria-label={`Section ${section.name} ${attendance ? "attendance" : "T1 marks"} cutoff`}
            aria-valuetext={below ? `Below ${cutoff}${attendance ? "%" : " marks"}` : attendance ? "All percentages" : "All marks"}
            className="block h-8 w-full cursor-pointer accent-primary"
            onChange={e => setCutoff(e.target.valueAsNumber)} />
        </label>
        <div className="flex flex-wrap gap-1">
          {(attendance ? [75, 80, 85, 90] : [5, 10, 15, 18]).map(value => <button key={value} type="button"
            aria-pressed={cutoff === value} onClick={() => setCutoff(value)}
            className="rounded-md border px-3 py-1.5 text-xs hover:bg-muted aria-pressed:bg-primary aria-pressed:text-primary-foreground">
            &lt; {value}{attendance ? "%" : " marks"}
          </button>)}
        </div>
      </div>}
      {!attendance && <label>T1 result
        <select className={control} value={mode} onChange={e => changeMode(e.target.value)}>
          <option value="below">Below a mark</option>
          <option value="range">Marks out of 20</option>
          <option value="percent">Percentage</option>
          <option value="absent">Absent</option>
        </select>
      </label>}
      {mode !== "absent" && mode !== "below" && <>
        <label>Min {percent ? "%" : "marks"}
          <input className={`${control} w-24`} type="number" min={0} max={limit} step="any" placeholder="0" value={minimum} onChange={e => setMinimum(e.target.value)} />
        </label>
        <label>Max {percent ? "%" : "marks"}
          <input className={`${control} w-24`} type="number" min={0} max={limit} step="any" placeholder={String(limit)} value={maximum} onChange={e => setMaximum(e.target.value)} />
        </label>
      </>}
      <button type="button" className="h-10 rounded-md border px-4 hover:bg-muted" onClick={() => {
        setSearch("");
        setSubject("");
        changeMode(defaultMode);
      }}>Reset</button>
    </fieldset>
    {invalid ? <p role="alert">Enter a range from 0 to {limit} with minimum no higher than maximum.</p> : <>
      <p role="status" className="mb-3 text-sm text-muted-foreground">
        {rows.length ? `${rows.length} of ${section.students.length} students` : "No matching students"}
        {below && ` · Below ${cutoff}${attendance ? "%" : " marks"} in ${subject ? subjects.find(s => s.code === subject)?.name : "at least one subject"}`}
        {mode !== "absent" && mode !== "below" && " · Both limits included"}
      </p>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`Section ${section.name} student records`}>
        <table className="w-full text-sm">
          <caption className="sr-only">Section {section.name} · {attendance ? "Attendance" : "T1 Assessment"}</caption>
          <thead><tr>
            {["Roll", "T-USN", "Student"].map(name => <th key={name} scope="col" className={cell}>{name}</th>)}
            {subjects.map(s => <th key={s.code} scope="col" className={cell}>{s.name}<small className="block font-normal">{s.code}</small></th>)}
          </tr></thead>
          <tbody>{rows.map(student => <tr key={student.usn}>
            <td className={cell}>{student.roll}</td><td className={`${cell} whitespace-nowrap`}>{student.usn}</td>
            <th scope="row" className={`${cell} text-left font-medium`}>{student.name}</th>
            {subjects.map((s, index) => {
              const value = student[metric][index];
              const highlight = (filtering || subject) && matches(value, index);
              return <td key={s.code} className={`${cell} ${highlight ? "bg-secondary/15 font-bold" : ""}`}>
                {value === "ab" ? "Absent" : typeof value !== "number" ? "Unreported" :
                  percent ? `${attendance ? value : value * 100 / 20}%` : value}
              </td>;
            })}
          </tr>)}</tbody>
        </table>
      </div>
    </>}
  </>;
}
