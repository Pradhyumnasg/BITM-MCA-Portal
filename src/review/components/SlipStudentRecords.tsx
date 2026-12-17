"use client";

import { useState } from "react";
import type report from "@/review/data/slip-test.json";

type Section = typeof report.sections[number];
type Subject = typeof report.subjects[number];
const cell = "border-b border-border px-3 py-2";
const control = "block mt-1 h-10 rounded-md border border-border bg-background px-3 text-sm font-normal";

export default function SlipStudentRecords({ section, subjects }: { section: Section; subjects: Subject[] }) {
  const [subject, setSubject] = useState("");
  const [mode, setMode] = useState("below");
  const [cutoff, setCutoff] = useState(21);
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const below = mode === "below" && cutoff <= 20;
  const filtering = below || mode === "absent";
  const matches = (value: number | string | null, index: number) => {
    if (subject && subjects[index]?.code !== subject) return false;
    if (mode === "absent") return value === "ab";
    return typeof value === "number" && below && value < cutoff;
  };
  const rows = section.students.filter(student =>
    `${student.name} ${student.usn}`.toLowerCase().includes(query) &&
    (!filtering || student.marks.some(matches))
  );
  return <>
    <fieldset className="my-4 flex flex-wrap items-end gap-3 text-sm font-medium">
      <legend className="sr-only">Section {section.name} slip test filters</legend>
      <label>Student<input type="search" className={control} placeholder="Name or USN" value={search} onChange={e => setSearch(e.target.value)} /></label>
      <label>Subject<select className={control} value={subject} onChange={e => setSubject(e.target.value)}><option value="">Any subject</option>{subjects.map(s => <option key={s.code} value={s.code}>{s.name}</option>)}</select></label>
      <label>Result<select className={control} value={mode} onChange={e => { setMode(e.target.value); setCutoff(21) }}><option value="below">Below a mark</option><option value="absent">Absent</option></select></label>
      {mode === "below" && <div className="min-w-0 basis-full sm:basis-72 sm:grow"><label className="block"><span className="font-semibold tabular-nums">{below ? `Below ${cutoff} marks` : "All marks"}</span><input type="range" min={0} max={21} step={1} value={cutoff} aria-label={`Section ${section.name} slip test cutoff`} className="block h-8 w-full cursor-pointer accent-primary" onChange={e => setCutoff(e.target.valueAsNumber)} /></label><div className="flex flex-wrap gap-1">{[5, 10, 15, 18].map(value => <button key={value} type="button" aria-pressed={cutoff === value} onClick={() => setCutoff(value)} className="rounded-md border px-3 py-1.5 text-xs hover:bg-muted aria-pressed:bg-primary aria-pressed:text-primary-foreground">&lt; {value}</button>)}</div></div>}
      <button type="button" className="h-10 rounded-md border px-4 hover:bg-muted" onClick={() => { setSubject(""); setMode("below"); setCutoff(21); setSearch("") }}>Reset</button>
    </fieldset>
    <p role="status" className="mb-3 text-sm text-muted-foreground">{rows.length ? `${rows.length} of ${section.students.length} students` : "No matching students"}{below && ` · Below ${cutoff} marks`}</p>
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${section.name} Sec filtered slip test records`}>
      <table className="w-full text-sm"><caption className="sr-only">Section {section.name} filtered slip test records</caption><thead><tr>{["Roll", "T-USN", "Student"].map(name => <th key={name} scope="col" className={cell}>{name}</th>)}{subjects.map(s => <th key={s.code} scope="col" className={cell}>{s.name}<small className="block font-normal">{s.code}</small></th>)}</tr></thead><tbody>{rows.map(student => <tr key={student.usn}><td className={cell}>{student.roll}</td><td className={`${cell} whitespace-nowrap`}>{student.usn}</td><th scope="row" className={`${cell} text-left font-medium`}>{student.name}</th>{subjects.map((s, index) => { const value = student.marks[index]; return <td key={s.code} className={`${cell} ${(filtering || subject) && matches(value, index) ? "bg-secondary/15 font-bold" : ""}`}>{value === "ab" ? "Absent" : value === null ? "Unreported" : value}</td> })}</tr>)}</tbody></table>
    </div>
  </>;
}
