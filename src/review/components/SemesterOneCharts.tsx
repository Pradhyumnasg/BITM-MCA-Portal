"use client";

import { useId, useRef, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import type { Metric, semesterOneAnalysis } from "@/review/lib/semester-one-analysis";

type Student = { name: string; usn: string; value: number | string | null };

function StudentList({ students }: { students: Student[] }) {
  if (!students.length) return <p className="mt-1 text-xs text-muted-foreground">No students</p>;
  return <ul className="mt-2 max-h-48 list-disc space-y-1 overflow-y-auto pl-4 text-xs text-muted-foreground">
    {students.map(student => <li key={student.usn}>{student.name}</li>)}
  </ul>;
}

function Bar({ percent, section, students, label, attendance }: {
  percent: number; section: string; students: Student[]; label: string; attendance: boolean;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = useId();
  const keepOpen = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpen(true); };
  const scheduleClose = () => { closeTimer.current = setTimeout(() => setOpen(false), 250); };
  return <div className="relative" onMouseEnter={keepOpen} onMouseLeave={scheduleClose}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onKeyDown={event => { if (event.key === "Escape") { event.stopPropagation(); setOpen(false); } }}>
    <button type="button" aria-label={label} aria-expanded={open} aria-controls={id}
      onFocus={() => setOpen(true)} onClick={() => setOpen(true)} className="block w-full py-2">
      <span className="block h-2 overflow-hidden rounded-full bg-muted">
        <span className={`block h-full rounded-full ${section === "A" ? "bg-primary" : "bg-secondary"}`} style={{ width: `${percent}%` }} />
      </span>
    </button>
    {open && <div id={id} role="region" aria-label={label} tabIndex={0} onMouseEnter={keepOpen} onMouseLeave={scheduleClose}
      className="absolute right-0 top-full z-[55] w-72 max-w-[70vw] rounded-lg border bg-popover p-3 text-left text-popover-foreground shadow-lg">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-semibold">{label} · {students.length} students</p>
        <button type="button" aria-label="Close student list" onClick={() => setOpen(false)}>×</button>
      </div>
      <StudentList students={students} />
    </div>}
  </div>;
}

type ChartProps = {
  metric: Metric;
  analysis: ReturnType<typeof semesterOneAnalysis>;
  hideAverage?: boolean;
  distribution?: "bar" | "pie";
};

const pieColors = ["#202459", "#2f8f9d", "#6f9f57", "#b5c985", "#94a3b8"];

function PieDistribution({ section, bands }: { section: { name: string; counts: number[]; groups: Student[][]; size: number }; bands: string[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const data = bands.map((name, i) => ({ name, value: section.counts[i], students: section.groups[i] }));
  const activeItem = activeIndex === null ? null : data[activeIndex];
  return <div className="relative rounded-lg border bg-background/60 p-3" onMouseLeave={() => setActiveIndex(null)}>
    <h3 className="text-center font-semibold">{section.name} Sec · {section.size} students</h3>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius="72%" paddingAngle={2} label={({ name, value }) => `${name}: ${value}`} onMouseEnter={(_, index) => setActiveIndex(index)} onClick={(_, index) => setActiveIndex(index)}>
            {data.map((entry, i) => <Cell key={entry.name} fill={pieColors[i % pieColors.length]} />)}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
    {activeItem && <div role="status" className="absolute left-1/2 top-14 z-10 w-64 max-w-[calc(100%-1.5rem)] -translate-x-1/2 rounded-md border bg-popover p-3 text-popover-foreground shadow-lg">
      <p className="font-semibold">{activeItem.name}: {activeItem.value} students</p>
      <StudentList students={activeItem.students} />
    </div>}
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
      {data.map((entry, i) => <span key={entry.name}><i className="mr-1 inline-block h-2 w-2 rounded-full" style={{ backgroundColor: pieColors[i % pieColors.length] }} />{entry.name}: {entry.value}</span>)}
    </div>
  </div>;
}

export default function SemesterOneCharts({ metric, analysis, hideAverage = false, distribution = "bar" }: ChartProps) {
  const [index, setIndex] = useState(0);
  const attendance = metric === "attendance";
  const subject = analysis.subjects[index];
  const scale = attendance ? 100 : 20;
  const columnHeader = <tr><th scope="col" className="text-left"><span className="sr-only">Category</span></th>
    {subject.sections.map(section => <th scope="col" key={section.name} className="text-left">{section.name} Sec</th>)}
  </tr>;
  return <section aria-label="Section analysis" className="space-y-6">
    {!hideAverage && <figure className="rounded-xl border bg-card p-4 md:p-6">
      <figcaption className="text-xl font-semibold">Average {attendance ? "attendance" : "marks"} by subject</figcaption>
      <p className="mb-4 mt-1 text-sm text-muted-foreground">
        {attendance ? "Scale: 0–100%. Unreported attendance is excluded." : "Scale: 0–20 marks. Recorded zeros count towards the mean. Absences are excluded."}
      </p>
      <table className="w-full table-fixed border-separate border-spacing-2 text-sm">
        <thead>{columnHeader}</thead>
        <tbody>{analysis.subjects.map(item => <tr key={item.code}>
          <th scope="row" className="text-left font-medium">{item.name}</th>
          {item.sections.map(section => <td key={section.name} className="align-top">
            {section.mean === null ? <span className="text-muted-foreground">Unreported</span> : <>
              <span className="font-semibold">{section.mean.toFixed(1)}{attendance && "%"}</span>
              <Bar percent={section.mean / scale * 100} section={section.name} students={section.students} label={`${item.name} · ${section.name} Sec · Recorded scores`} attendance={attendance} />
            </>}
            <small className="text-muted-foreground">{section.recorded}/{section.size} recorded</small>
          </td>)}
        </tr>)}</tbody>
      </table>
    </figure>}
    <figure className="rounded-xl border bg-card p-4 md:p-6">
      <figcaption className="text-xl font-semibold">{attendance ? "Attendance" : "Marks"} distribution</figcaption>
      <label className="my-4 flex flex-wrap items-center gap-2 text-sm font-medium">Subject
        <select value={index} onChange={event => setIndex(Number(event.target.value))} className="rounded-md border bg-background px-3 py-2 text-foreground">
          {analysis.subjects.map((item, i) => <option key={item.code} value={i}>{item.name} · {item.code}</option>)}
        </select>
      </label>
      {distribution === "pie" ? <div className="grid gap-4 md:grid-cols-2">
        {subject.sections.map(section => <PieDistribution key={section.name} section={section} bands={analysis.bands} />)}
      </div> : <>
      <p className="text-sm text-muted-foreground">Student count and share of each section’s full roster. Hover, focus or tap a bar to see students.</p>
      <table className="w-full table-fixed border-separate border-spacing-2 text-sm">
        <caption className="sr-only">{subject.name} distribution</caption>
        <thead>{columnHeader}</thead>
        <tbody>{analysis.bands.map((band, i) => <tr key={band}>
          <th scope="row" className="text-left font-medium">{band}</th>
          {subject.sections.map(section => {
            const count = section.counts[i];
            const share = count / section.size * 100;
            return <td key={section.name}><span>{count} ({share.toFixed(1)}%)</span><Bar key={subject.code} percent={share} section={section.name} students={section.groups[i]} label={`${subject.name} · ${section.name} Sec · ${band}`} attendance={attendance} /></td>;
          })}
        </tr>)}</tbody>
      </table></>}
    </figure>
  </section>;
}
