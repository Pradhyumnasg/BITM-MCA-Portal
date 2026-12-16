import report from "@/review/data/slip-test.json";
import PageHeader from "@/review/components/common/PageHeader";
import SemesterOneCharts from "@/review/components/SemesterOneCharts";
import { slipTestAnalysis } from "@/review/lib/slip-test-analysis";

const cell = "border-b border-border px-3 py-2";
const analysis = slipTestAnalysis();

function display(value: number | string | null) {
  if (value === null) return "Unreported";
  if (value === "ab") return "Absent";
  return value;
}

export default function SlipTestReport() {
  return <>
    <PageHeader number="05" title="Slip Test Performance & Analysis"
      description="Semester 1 · Academic year 2026–27 · A Sec and B Sec" />
    <div className="space-y-10 px-4 pb-12 md:px-8">
      <SemesterOneCharts metric="marks" analysis={analysis as ReturnType<typeof import("@/review/lib/semester-one-analysis").semesterOneAnalysis>} hideAverage distribution="pie" />
      {report.sections.map(section => <section key={section.name} aria-labelledby={`slip-${section.name}`}>
        <h2 id={`slip-${section.name}`} className="text-2xl font-semibold">{section.name} Sec</h2>
        <p className="mb-4 text-sm text-muted-foreground">{section.students.length} students · {report.subjects.length} subjects</p>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${section.name} Sec slip test records`}>
          <table className="w-full text-sm">
            <caption className="sr-only">{section.name} Sec · Slip Test Marks</caption>
            <thead><tr>
              {['Roll', 'T-USN', 'Student'].map(name => <th key={name} scope="col" className={cell}>{name}</th>)}
              {report.subjects.map(subject => <th key={subject.code} scope="col" className={cell}>{subject.name}<small className="block font-normal">{subject.code}</small></th>)}
            </tr></thead>
            <tbody>{section.students.map(student => <tr key={student.usn}>
              <td className={cell}>{student.roll}</td><td className={`${cell} whitespace-nowrap`}>{student.usn}</td>
              <th scope="row" className={`${cell} text-left font-medium`}>{student.name}</th>
              {student.marks.map((value, i) => <td key={report.subjects[i].code} className={cell}>{display(value)}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
        <details className="mt-4 rounded-lg border p-4">
          <summary className="cursor-pointer font-semibold">Workbook summary · {section.name} Sec</summary>
          <div className="mt-3 overflow-x-auto" role="region" aria-label={`${section.name} Sec slip test workbook summary`} tabIndex={0}>
            <table className="w-full text-sm">
              <thead><tr><th scope="col" className={cell}>Subject</th><th scope="col" className={cell}>Faculty</th>
                {section.marksSummary.map(row => <th scope="col" key={row.label} className={cell}>{row.label}</th>)}</tr></thead>
              <tbody>{report.subjects.map((subject, i) => <tr key={subject.code}>
                <th scope="row" className={`${cell} text-left`}>{subject.name}</th><td className={cell}>{display(section.faculty[i])}</td>
                {section.marksSummary.map(row => <td key={row.label} className={cell}>{display(row.values[i])}</td>)}
              </tr>)}</tbody>
            </table>
          </div>
        </details>
      </section>)}
    </div>
  </>;
}
