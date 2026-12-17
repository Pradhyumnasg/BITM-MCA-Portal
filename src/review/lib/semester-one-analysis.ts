import report from "@/review/data/semester-one-t1.json";
import { excludedStudentUsns } from "@/review/lib/excluded-students";

export type Metric = "marks" | "attendance";

export function semesterOneAnalysis(metric: Metric) {
  const attendance = metric === "attendance";
  const upperBounds = attendance ? [50, 75, 84, 100] : [9, 14, 19, 20];
  const bands = attendance
    ? ["0–50%", "51–75%", "76–84%", "85–100%"]
    : ["0–9 marks", "10–14 marks", "15–19 marks", "20 marks"];
  bands.push(attendance ? "Unreported" : "Absent");
  return {
    bands,
    subjects: report.subjects.map((subject, i) => ({
      ...subject,
      sections: report.sections.map(section => {
        const counts = bands.map(() => 0);
        const students = section.students.filter(student => !excludedStudentUsns.has(student.usn)).map(student => ({ name: student.name, usn: student.usn, value: student[metric][i] }));
        const groups: typeof students[] = bands.map(() => []);
        let total = 0;
        let recorded = 0;
        for (const student of students) {
          const value = student.value;
          if (typeof value === "number") {
            const band = upperBounds.findIndex(limit => value <= limit);
            counts[band]++;
            groups[band].push(student);
            total += value;
            recorded++;
          } else {
            counts[counts.length - 1]++;
            groups[groups.length - 1].push(student);
          }
        }
        return { name: section.name, size: students.length, counts, groups, students: students.filter(student => typeof student.value === "number"), recorded, mean: recorded ? total / recorded : null };
      }),
    })),
  };
}
