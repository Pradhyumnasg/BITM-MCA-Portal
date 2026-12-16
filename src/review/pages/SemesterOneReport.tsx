import report from "@/review/data/semester-one-t1.json";
import PageHeader from "@/review/components/common/PageHeader";

import SemesterOneCharts from "@/review/components/SemesterOneCharts";
import { semesterOneAnalysis, type Metric } from "@/review/lib/semester-one-analysis";

const cell = "border-b border-border px-3 py-2";

function display(value: number | string | null, percent = false) {
  if (value === null) return "Unreported";
  if (value === "ab") return "Absent";
  return percent ? `${value}%` : value;
}

export default function SemesterOneReport({ metric }: { metric: Metric }) {
  const attendance = metric === "attendance";
  const title = attendance ? "Attendance" : "T1 Assessment";
  return <>
    <PageHeader number={attendance ? "03" : "04"} title={title}
      description="Semester 1 · Academic year 2026–27 · A Sec and B Sec" />
    <div className="space-y-10 px-4 pb-12 md:px-8">
      <SemesterOneCharts metric={metric} analysis={semesterOneAnalysis(metric)} />
      {report.sections.map(section => {
        const label = `${section.name} Sec`;
        const summary = attendance ? section.attendanceSummary : section.marksSummary;
        return <section key={label} aria-labelledby={`section-${section.name}`}>
          <h2 id={`section-${section.name}`} className="text-2xl font-semibold">{label}</h2>
          <p className="mb-4 text-sm text-muted-foreground">{section.students.length} students · {report.subjects.length} subjects</p>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${label} student records`}>
            <table className="w-full text-sm">
              <caption className="sr-only">{label} · {title}</caption>
              <thead><tr>
                {["Roll", "T-USN", "Student"].map(name => <th key={name} scope="col" className={cell}>{name}</th>)}
                {report.subjects.map(subject => <th key={subject.code} scope="col" className={cell}>{subject.name}<small className="block font-normal">{subject.code}</small></th>)}
              </tr></thead>
              <tbody>{section.students.map(student => <tr key={student.usn}>
                <td className={cell}>{student.roll}</td><td className={`${cell} whitespace-nowrap`}>{student.usn}</td>
                <th scope="row" className={`${cell} text-left font-medium`}>{student.name}</th>
                {student[metric].map((value, i) => <td key={report.subjects[i].code} className={cell}>{display(value, attendance)}</td>)}
              </tr>)}</tbody>
            </table>
          </div>
          <details className="mt-4 rounded-lg border p-4">
            <summary className="cursor-pointer font-semibold">Workbook summary · {label}</summary>
            <div className="mt-3 overflow-x-auto" role="region" aria-label={`${label} workbook summary`} tabIndex={0}>
              <table className="w-full text-sm">
                <thead><tr><th scope="col" className={cell}>Subject</th><th scope="col" className={cell}>Faculty</th>
                  {summary.map(row => <th scope="col" key={row.label} className={cell}>{row.label}</th>)}</tr></thead>
                <tbody>{report.subjects.map((subject, i) => <tr key={subject.code}>
                  <th scope="row" className={`${cell} text-left`}>{subject.name}</th><td className={cell}>{display(section.faculty[i])}</td>
                  {summary.map(row => <td key={row.label} className={cell}>{display(row.values[i])}</td>)}
                </tr>)}</tbody>
              </table>
            </div>
          </details>
        </section>;
      })}
    </div>
  </>;
}
