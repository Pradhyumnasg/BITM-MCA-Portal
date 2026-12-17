import report from "@/review/data/semester-one-t1.json";
import PageHeader from "@/review/components/common/PageHeader";

import SemesterOneCharts from "@/review/components/SemesterOneCharts";
import { semesterOneAnalysis, type Metric } from "@/review/lib/semester-one-analysis";
import { excludedStudentUsns } from "@/review/lib/excluded-students";

const cell = "border-b border-border px-3 py-2";
const subjectIndexes = report.subjects.map((subject, index) => ({ subject, index }));
const subjects = subjectIndexes.map(({ subject }) => subject);

function display(value: number | string | null, percent = false) {
  if (value === null) return "Unreported";
  if (value === "ab") return "Absent";
  return percent ? `${value}%` : value;
}

export default function SemesterOneReport({ metric }: { metric: Metric }) {
  const attendance = metric === "attendance";
  const title = attendance ? "Attendance" : "T1 Assessment";
  const sections = report.sections.map(section => ({ ...section, students: section.students.filter(student => !excludedStudentUsns.has(student.usn)) }));
  return <>
      <PageHeader number={attendance ? "05" : "06"} title={title}
      description="Semester 1 · Academic year 2026–27 · A Sec and B Sec" />
    <div className="space-y-10 px-4 pb-12 md:px-8">
      <SemesterOneCharts metric={metric} analysis={semesterOneAnalysis(metric)} />
      {sections.map(section => {
        const label = `${section.name} Sec`;
        const summary = (attendance ? ["0-50% attendance", "51-75% attendance", "76-84% attendance", "above 85 attendance"] : ["NO OF STUDENTS ABSENT", "0-9 IA - MARKS", "10-15 IA - MARKS", ">15 IA - MARKS"]).map((label, band) => ({
          label,
          values: subjectIndexes.map(({ index }) => section.students.filter(student => {
            const value = student[metric][index];
            if (attendance) return typeof value === "number" && (band === 0 ? value <= 50 : band === 1 ? value <= 75 : band === 2 ? value <= 84 : value >= 85);
            return band === 0 ? typeof value !== "number" : typeof value === "number" && (band === 1 ? value <= 9 : band === 2 ? value <= 15 : value > 15);
          }).length),
        }));
        return <section key={label} aria-labelledby={`section-${section.name}`}>
          <h2 id={`section-${section.name}`} className="text-2xl font-semibold">{label}</h2>
          <p className="mb-4 text-sm text-muted-foreground">{section.students.length} students · {subjects.length} subjects</p>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${label} student records`}>
            <table className="w-full text-sm">
              <caption className="sr-only">{label} · {title}</caption>
              <thead><tr>
                {["Roll", "T-USN", "Student"].map(name => <th key={name} scope="col" className={cell}>{name}</th>)}
                {subjects.map(subject => <th key={subject.code} scope="col" className={cell}>{subject.name}<small className="block font-normal">{subject.code}</small></th>)}
              </tr></thead>
              <tbody>{section.students.map(student => <tr key={student.usn}>
                <td className={cell}>{student.roll}</td><td className={`${cell} whitespace-nowrap`}>{student.usn}</td>
                <th scope="row" className={`${cell} text-left font-medium`}>{student.name}</th>
                {subjectIndexes.map(({ subject, index }) => <td key={subject.code} className={cell}>{display(student[metric][index], attendance)}</td>)}
              </tr>)}</tbody>
            </table>
          </div>
          <details className="mt-4 rounded-lg border p-4">
            <summary className="cursor-pointer font-semibold">Workbook summary · {label}</summary>
            <div className="mt-3 overflow-x-auto" role="region" aria-label={`${label} workbook summary`} tabIndex={0}>
              <table className="w-full text-sm">
                <thead><tr><th scope="col" className={cell}>Subject</th><th scope="col" className={cell}>Faculty</th>
                  {summary.map(row => <th scope="col" key={row.label} className={cell}>{row.label}</th>)}</tr></thead>
                <tbody>{subjectIndexes.map(({ subject, index }) => <tr key={subject.code}>
                  <th scope="row" className={`${cell} text-left`}>{subject.name}</th><td className={cell}>{display(section.faculty[index])}</td>
                  {summary.map(row => <td key={row.label} className={cell}>{display(row.values[index])}</td>)}
                </tr>)}</tbody>
              </table>
            </div>
          </details>
        </section>;
      })}
    </div>
  </>;
}
