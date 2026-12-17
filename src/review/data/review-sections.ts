export const reviewSections = [
  { name: "Workload Allotment", path: "/review-meeting/workload-allotment", tone: "amber" },
  { name: "Implementation Strategy for Transition", path: "/review-meeting/implementation-strategy-transition", tone: "violet" },
  { name: "Syllabus Coverage", path: "/review-meeting/syllabus-coverage", tone: "teal" },
  { name: "Attendance", path: "/review-meeting/attendance", tone: "blue" },
  { name: "T1 Assessment", path: "/review-meeting/t1-assessment", tone: "amber" },
  { name: "Slip Test Performance & Analysis", path: "/review-meeting/slip-test-performance-analysis", tone: "violet" },
  { name: "Research Contribution", path: "/review-meeting/research-contribution", tone: "teal" },
  { name: "Roadmap", path: "/review-meeting/roadmap", tone: "blue" },
] as const;

export const navLinks = [{ name: "Agenda", path: "/review-meeting/agenda" }, ...reviewSections];
