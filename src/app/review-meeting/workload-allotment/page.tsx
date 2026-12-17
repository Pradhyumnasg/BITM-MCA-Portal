import PageHeader from "@/review/components/common/PageHeader";

const workload = [
  { faculty: "Dr. Girish Kumar D", subjects: ["RM (A-4)", "RM (B-4)", "OS (A-2, B-2)", "---"], total: 12 },
  { faculty: "Dr. SDN Hayath Ali", subjects: ["SAR (6)", "DSA (A-5)", "DSA (B-5)", "---"], total: 16 },
  { faculty: "Prof. Sharvani V", subjects: ["ML (6)", "DBMS (A-5)", "DBMS (B-5)", "JAVA (A-2, B-2)"], total: 20 },
  { faculty: "Prof. Prakash O S", subjects: ["CV (6)", "OS (A-5, B-5)", "RM (A-2)", "RM (B-2)"], total: 20 },
  { faculty: "Prof. Jennifer S", subjects: ["PROJ (12)", "JAVA (A-5)", "JAVA (B-5)", "---"], total: 22 },
  { faculty: "Prof. Subhashree D C", subjects: ["SMA (7)", "DSA (A-2, B-2)", "DBMS (A-2, B-2)", "WP LAB (A-3, B-3)"], total: 21 },
  { faculty: "Prof. M M Harshitha", subjects: ["DMW (6)", "JAVA (A-4, B-4)", "DSA LAB (B-3)", "DBMS (A-2, B-2)"], total: 21 },
  { faculty: "Prof. Pradhyumn SG", subjects: ["DL / AI (7 / A-2, B-2)", "WP LAB (A-3, B-3)", "RM (A-2, B-2)", "DSA (A-2, B-2)"], total: 25 },
  { faculty: "Prof. Sreelakshmi J", subjects: ["AI (A-5, B-5)", "OS (A-4, B-4)", "DSA LAB (A-3)", "---"], total: 21 },
  { faculty: "Prof. Nida Fatima K", subjects: ["DSA LAB (A-3, B-3)", "JAVA (A-3, B-3)", "OS (A-3, B-3)", "AI (A-1, B-1)"], total: 20 },
] as const;

export default function WorkloadAllotmentPage() {
  return <div>
    <PageHeader number="02" title="Workload Allotment" description="Faculty workload distribution for the review meeting." />
    <div className="container px-4 pb-12 md:px-8">
      <div className="overflow-x-auto rounded-xl border bg-card shadow-sm" tabIndex={0} role="region" aria-label="Faculty workload allotment">
        <table className="w-full min-w-[760px] text-sm">
          <caption className="sr-only">Faculty workload allotment</caption>
          <thead>
            <tr className="border-b bg-muted/50 text-left">
              <th scope="col" className="px-4 py-3">SN</th>
              <th scope="col" className="px-4 py-3">Faculty name</th>
              {[1, 2, 3, 4].map(number => <th scope="col" className="px-4 py-3" key={number}>Workload {number}</th>)}
              <th scope="col" className="px-4 py-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {workload.map((row, index) => <tr className="border-b last:border-0" key={row.faculty}>
              <td className="px-4 py-3 align-top">{index + 1}</td>
              <th scope="row" className="whitespace-nowrap px-4 py-3 text-left align-top font-semibold">{row.faculty}</th>
              {row.subjects.map((subject, subjectIndex) => <td className="px-4 py-3 align-top" key={`${row.faculty}-${subjectIndex}`}>{subject}</td>)}
              <td className="px-4 py-3 align-top font-semibold">{row.total}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </div>
  </div>;
}
