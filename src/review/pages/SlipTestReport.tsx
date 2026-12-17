import report from "@/review/data/slip-test.json";
import PageHeader from "@/review/components/common/PageHeader";
import SemesterOneCharts from "@/review/components/SemesterOneCharts";
import { slipTestAnalysis } from "@/review/lib/slip-test-analysis";
import { excludedStudentUsns } from "@/review/lib/excluded-students";
import SlipStudentRecords from "@/review/components/SlipStudentRecords";

const cell = "border-b border-border px-3 py-2";
const excludedSubjectCode = "1MRMI109";
const subjectIndexes = report.subjects.map((subject, index) => ({ subject, index })).filter(({ subject }) => subject.code !== excludedSubjectCode);
const subjects = subjectIndexes.map(({ subject }) => subject);
const analysis = slipTestAnalysis();
const sections = report.sections.map(section => ({ ...section, students: section.students.filter(student => !excludedStudentUsns.has(student.usn)) }));

function display(value: number | string | null) {
  if (value === null) return "Unreported";
  if (value === "ab") return "Absent";
  return value;
}

export default function SlipTestReport() {
  return <>
    <PageHeader number="07" title="Slip Test Performance & Analysis"
      description="Semester 1 · Academic year 2026–27 · A Sec and B Sec" />
    <div className="space-y-10 px-4 pb-12 md:px-8">
      <SemesterOneCharts metric="marks" analysis={analysis as ReturnType<typeof import("@/review/lib/semester-one-analysis").semesterOneAnalysis>} hideAverage distribution="pie" />
      {sections.map(section => {
        const summary = ["NO OF STUDENTS ABSENT", "0-9 IA - MARKS", "10-15 IA - MARKS", ">15 IA - MARKS"].map((label, band) => ({
          label,
          values: subjectIndexes.map(({ index }) => section.students.filter(student => {
            const value = student.marks[index];
            return band === 0 ? typeof value !== "number" : typeof value === "number" && (band === 1 ? value <= 9 : band === 2 ? value <= 15 : value > 15);
          }).length),
        }));
        return <section key={section.name} aria-labelledby={`slip-${section.name}`}>
        <h2 id={`slip-${section.name}`} className="text-2xl font-semibold">{section.name} Sec</h2>
        <p className="mb-4 text-sm text-muted-foreground">{section.students.length} students · {subjects.length} subjects</p>
        <SlipStudentRecords section={section} subjects={subjects} />
        <details className="mt-4 rounded-lg border p-4">
          <summary className="cursor-pointer font-semibold">Workbook summary · {section.name} Sec</summary>
          <div className="mt-3 overflow-x-auto" role="region" aria-label={`${section.name} Sec slip test workbook summary`} tabIndex={0}>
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
