import report from "@/review/data/slip-test.json";
import { excludedStudentUsns } from "@/review/lib/excluded-students";

export function slipTestAnalysis() {
  const bands = ["0–9 marks", "10–15 marks", "16–20 marks", "Absent"];
  const upperBounds = [9, 15, 20];
  return {
    bands,
    subjects: report.subjects.map((subject, i) => ({ subject, i })).filter(({ subject }) => subject.code !== "1MRMI109").map(({ subject, i }) => ({
      ...subject,
      sections: report.sections.map(section => {
        const counts = bands.map(() => 0);
        const students = section.students.filter(student => !excludedStudentUsns.has(student.usn)).map(student => ({ name: student.name, usn: student.usn, value: student.marks[i] }));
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

export type SlipTestAnalysis = ReturnType<typeof slipTestAnalysis>;
