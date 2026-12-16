"use client";

import { usePortalSession } from "@/components/PortalSession"
import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Award, BarChart3, GraduationCap, ChevronRight, Percent, Star, CheckCircle2, Building2, BarChart2, UserCheck, Users } from "lucide-react";
import { TransitionMarks } from "@/components/TransitionMarks";
import ResultChart from "@/components/ResultChart";
import { marks2023_2025, marks2024_2026, marks2025_2027, type StudentMarks } from "@/data/student-marks";
import { BATCH_CURRICULUM } from "@/data/lms-curriculum";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/review/components/ui/tabs";
import { allStudents, type StudentRecord } from "@/data/student-records";

// Helper to compute stats for a single semester
const calculateSemStats = (semObj: Record<string, number | null> | undefined, isProject200: boolean = false) => {
  if (!semObj || typeof semObj !== "object" || Object.keys(semObj).length === 0) return null;
  let totalObtained = 0;
  let totalMax = 0;
  let count = 0;

  Object.entries(semObj).forEach(([sub, mark]) => {
    if (mark !== null && mark !== undefined && typeof mark === "number") {
      totalObtained += mark;
      const maxMark = isProject200 && sub.toUpperCase().includes("PROJECT") ? 200 : 100;
      totalMax += maxMark;
      count++;
    }
  });

  if (totalMax === 0 || count === 0) return null;
  return {
    obtained: totalObtained,
    totalMax,
    percentage: Math.round((totalObtained / totalMax) * 100),
    count,
  };
};

function ResultPanels({ children, student, staff }: {
  children: React.ReactNode;
  student?: StudentRecord;
  staff: boolean;
}) {
  if (!student) return children;

  return (
    <Tabs defaultValue="marks">
      <TabsList aria-label="Student result views">
        <TabsTrigger value="marks">Marks</TabsTrigger>
        <TabsTrigger value="transitions">Transitions</TabsTrigger>
      </TabsList>
      <TabsContent value="marks">{children}</TabsContent>
      <TabsContent value="transitions" forceMount className="data-[state=inactive]:hidden">
        <TransitionMarks key={student.usn} student={student} staff={staff} />
      </TabsContent>
    </Tabs>
  );
}

export default function ResultPage() {
  const [selectedBatch, setSelectedBatch] = useState<string>("2023-2025");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeStudent, setActiveStudent] = useState<StudentMarks | null>(null);
  const [modalStudent, setModalStudent] = useState<StudentMarks | null>(null);
  const [chartSem, setChartSem] = useState<"sem1" | "sem2" | "sem3" | "sem4">("sem1");
  const [isMounted, setIsMounted] = useState(false);
  const { role: userRole } = usePortalSession()
  const [userBatch, setUserBatch] = useState<string | null>(null);

  const batches = [...new Set(allStudents.map(student => student.batch))].sort();
  const transitionBatch = Number(selectedBatch.slice(0, 4)) >= 2026;
  const staff = ["admin", "faculty", "hod"].includes(userRole ?? "");

  const analyticsSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== "undefined") {
      const batch = localStorage.getItem("bitm_user_batch");
      setUserBatch(batch);
      if (userRole === "student") {
        setSelectedBatch(batch || "2025-2027");
      }
    }
  }, [userRole]);

  // Determine active dataset based on batch
  const currentData = useMemo<StudentMarks[]>(() => {
    if (selectedBatch === "2024-2026") return marks2024_2026;
    if (selectedBatch === "2023-2025") return marks2023_2025;
    if (selectedBatch === "2025-2027") return marks2025_2027;
    const subjects = BATCH_CURRICULUM[selectedBatch]?.[1] ?? [];
    return allStudents.filter(student => student.batch === selectedBatch).map(({ name, usn }) => ({
      name, usn, sem1: Object.fromEntries(subjects.map(subject => [subject, null])), total: null,
    }));
  }, [selectedBatch]);

  // Default to the logged-in student or first student whenever batch changes or page mounts
  useEffect(() => {
    const savedUsn = typeof window !== "undefined" ? localStorage.getItem("bitm_user_usn") : null;
    let targetStudent: StudentMarks | undefined;

    if (savedUsn) {
      const upperUsn = savedUsn.toUpperCase();
      targetStudent = currentData.find(s => s.usn.toUpperCase() === upperUsn);
    }

    if (!targetStudent && currentData && currentData.length > 0) {
      targetStudent = currentData[0];
    }

    if (targetStudent) {
      setActiveStudent(targetStudent);
      if (targetStudent.sem4 && typeof targetStudent.sem4 === "object" && Object.values(targetStudent.sem4).some((v) => v !== null && v !== undefined)) {
        setChartSem("sem4");
      } else if (targetStudent.sem3 && typeof targetStudent.sem3 === "object" && Object.values(targetStudent.sem3).some((v) => v !== null && v !== undefined)) {
        setChartSem("sem3");
      } else if (targetStudent.sem2 && typeof targetStudent.sem2 === "object" && Object.values(targetStudent.sem2).some((v) => v !== null && v !== undefined)) {
        setChartSem("sem2");
      } else {
        setChartSem("sem1");
      }
    }
  }, [selectedBatch, currentData]);

  // Filter based on search query
  const filteredData = useMemo(() => {
    if (!searchQuery) return currentData;
    const lowerQuery = searchQuery.toLowerCase().trim();
    return currentData.filter(
      (s) =>
        (s.name && s.name.toLowerCase().includes(lowerQuery)) ||
        (s.usn && s.usn.toLowerCase().includes(lowerQuery))
    );
  }, [currentData, searchQuery]);

  // Lookup placement record for active student
  const activeStudentPlacement = useMemo(() => {
    if (!activeStudent) return null;
    return allStudents.find((s) => s.usn.toUpperCase() === activeStudent.usn.toUpperCase());
  }, [activeStudent]);

  // Lookup placement record for modal student
  const modalStudentPlacement = useMemo(() => {
    if (!modalStudent) return null;
    return allStudents.find((s) => s.usn.toUpperCase() === modalStudent.usn.toUpperCase());
  }, [modalStudent]);

  // Defensive helper: get max marks for a subject
  const getMaxMark = (subject: string | undefined | null, sem: string) => {
    if (selectedBatch === "2023-2025") return 100;
    if ((sem === "sem3" || sem === "sem4") && subject && typeof subject === "string" && subject.toUpperCase().includes("PROJECT")) {
      return 200;
    }
    return 100;
  };

  // Select a student for main view and smooth-scroll to analytics section
  const handleSelectActiveStudent = (student: StudentMarks) => {
    setActiveStudent(student);
    if (student.sem4 && typeof student.sem4 === "object" && Object.values(student.sem4).some((v) => v !== null && v !== undefined)) {
      setChartSem("sem4");
    } else if (student.sem3 && typeof student.sem3 === "object" && Object.values(student.sem3).some((v) => v !== null && v !== undefined)) {
      setChartSem("sem3");
    } else if (student.sem2 && typeof student.sem2 === "object" && Object.values(student.sem2).some((v) => v !== null && v !== undefined)) {
      setChartSem("sem2");
    } else {
      setChartSem("sem1");
    }

    // Auto smooth-scroll to the top analytics section so user immediately sees the bar chart!
    setTimeout(() => {
      analyticsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  // Calculate stats for all semesters for active student
  const sem1Stats = useMemo(() => calculateSemStats(activeStudent?.sem1), [activeStudent]);
  const sem2Stats = useMemo(() => calculateSemStats(activeStudent?.sem2), [activeStudent]);
  const sem3Stats = useMemo(() => calculateSemStats(activeStudent?.sem3, selectedBatch !== "2023-2025"), [activeStudent, selectedBatch]);
  const sem4Stats = useMemo(() => calculateSemStats(activeStudent?.sem4, selectedBatch !== "2023-2025"), [activeStudent, selectedBatch]);

  // Calculate stats for modal student
  const modalSem1Stats = useMemo(() => calculateSemStats(modalStudent?.sem1), [modalStudent]);
  const modalSem2Stats = useMemo(() => calculateSemStats(modalStudent?.sem2), [modalStudent]);
  const modalSem3Stats = useMemo(() => calculateSemStats(modalStudent?.sem3, selectedBatch !== "2023-2025"), [modalStudent, selectedBatch]);
  const modalSem4Stats = useMemo(() => calculateSemStats(modalStudent?.sem4, selectedBatch !== "2023-2025"), [modalStudent, selectedBatch]);

  // Prepare chart data dynamically based on active student and semester view
  const chartData = useMemo(() => {
    if (!activeStudent) return [];
    const semData = activeStudent[chartSem as keyof StudentMarks];
    if (!semData || typeof semData !== "object") return [];

    return Object.entries(semData)
      .filter(([subject, marks]) => subject && typeof subject === "string" && subject.toLowerCase() !== "total" && marks !== null && marks !== undefined && typeof marks === "number")
      .map(([subject, marks]) => ({
        name: subject.split(" ").map((w) => (w[0] || "")).join(""),
        fullName: subject,
        marks: Number(marks),
        maxMark: getMaxMark(subject, chartSem),
      }));
  }, [activeStudent, chartSem, selectedBatch]);

  // Modal chart data
  const modalChartData = useMemo(() => {
    if (!modalStudent) return [];
    const semData = modalStudent[chartSem as keyof StudentMarks];
    if (!semData || typeof semData !== "object") return [];

    return Object.entries(semData)
      .filter(([subject, marks]) => subject && typeof subject === "string" && subject.toLowerCase() !== "total" && marks !== null && marks !== undefined && typeof marks === "number")
      .map(([subject, marks]) => ({
        name: subject.split(" ").map((w) => (w[0] || "")).join(""),
        fullName: subject,
        marks: Number(marks),
        maxMark: getMaxMark(subject, chartSem),
      }));
  }, [modalStudent, chartSem, selectedBatch]);

  // Max domain for Y axis
  const chartMaxDomain = useMemo(() => {
    if (!activeStudent || selectedBatch === "2023-2025") return 100;
    if (chartSem === "sem3" || chartSem === "sem4") {
      const semObj = (activeStudent[chartSem as keyof StudentMarks] || {}) as Record<string, number>;
      if (semObj && typeof semObj === "object") {
        const hasProject = Object.keys(semObj).some(
          (k) => k && typeof k === "string" && k.toUpperCase().includes("PROJECT")
        );
        if (hasProject) return 200;
      }
    }
    return 100;
  }, [activeStudent, chartSem, selectedBatch]);

  return (
    <div className="min-h-screen bg-background pb-20 font-sans">
      {/* Student Profile Detail Modal */}
      <AnimatePresence>
        {modalStudent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={() => setModalStudent(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-200 my-8 flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 md:p-8 bg-[#4338a0] text-white flex justify-between items-start gap-4 relative overflow-hidden shrink-0">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                <div className="relative z-10 flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-14 h-14 bg-white/20 border border-white/30 rounded-2xl flex items-center justify-center font-black text-2xl">
                      {modalStudent.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <span className="bg-orange-500/30 text-orange-200 border border-orange-400/30 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                        {selectedBatch === "2023-2025" ? "MCA Completed (Graduated)" : selectedBatch === "2024-2026" ? "MCA 4th Sem" : "MCA 1st Sem"}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-black uppercase tracking-wide leading-tight mt-1">
                        {modalStudent.name}
                      </h2>
                    </div>
                  </div>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">
                    USN: {modalStudent.usn}
                  </span>
                </div>
                <button
                  onClick={() => setModalStudent(null)}
                  className="bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full transition relative z-10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 space-y-6 bg-gray-50/50 max-h-[78vh] overflow-y-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Batch Cycle</span>
                    <p className="text-sm font-extrabold text-gray-900">MCA {selectedBatch}</p>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Current Standing</span>
                    <span className="text-xs font-extrabold text-primary">
                      {selectedBatch === "2023-2025" ? "MCA Completed (Graduated)" : selectedBatch === "2024-2026" ? "MCA 4th Sem" : "MCA 1st Sem"}
                    </span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs col-span-2 md:col-span-1">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Placement Status</span>
                    {modalStudentPlacement?.company ? (
                      <span className="text-xs font-bold text-green-700 bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
                        Placed ({modalStudentPlacement.company})
                      </span>
                    ) : (selectedBatch === "2023-2025" || selectedBatch === "2024-2026") ? (
                      <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                        OffCampus
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full border border-gray-200">
                        In Progress
                      </span>
                    )}
                  </div>
                </div>

                {modalStudentPlacement?.company && (
                  <div className="bg-gradient-to-r from-orange-500/10 to-amber-500/10 p-5 rounded-2xl border border-orange-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-orange-600" />
                        <span className="text-xs font-black text-orange-900 uppercase">Campus Placement Details</span>
                      </div>
                      <span className="text-sm font-black text-green-700">{modalStudentPlacement.package}</span>
                    </div>
                    <p className="text-lg font-black text-gray-900">{modalStudentPlacement.company}</p>
                  </div>
                )}

                {/* Performance Analytics Chart AT THE TOP OF MODAL BODY */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-orange-500" />
                      <h4 className="text-base font-extrabold text-gray-900">Semester marks</h4>
                    </div>
                    <span className="text-xs font-black text-primary bg-red-50 px-3 py-1 rounded-full border border-red-100">
                      {chartSem.toUpperCase()}
                    </span>
                  </div>
                  <ResultChart chartData={modalChartData} maxDomain={chartMaxDomain} />
                </div>

                {/* Academic Marks Breakdown Section */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart2 className="h-5 w-5 text-primary" />
                      <h4 className="text-base font-extrabold text-gray-900">Academic Marks Breakdown</h4>
                    </div>
                    <span className="text-xs font-black text-primary bg-[#4338a0]/10 px-3 py-1 rounded-full border border-primary/20">
                      Evaluated Records Available
                    </span>
                  </div>

                  <div>
                    <div className="flex border-b border-gray-200 mb-4 gap-2 overflow-x-auto">
                      {(["sem1", "sem2", "sem3", "sem4"] as const).map((semKey) => {
                        const semLabel = semKey === "sem1" ? "SEM I" : semKey === "sem2" ? "SEM II" : semKey === "sem3" ? "SEM III" : "SEM IV";
                        const stats = semKey === "sem1" ? modalSem1Stats : semKey === "sem2" ? modalSem2Stats : semKey === "sem3" ? modalSem3Stats : modalSem4Stats;
                        const hasData = !!stats;

                        return (
                          <button
                            key={semKey}
                            onClick={() => setChartSem(semKey)}
                            className={`py-2 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all flex items-center gap-1.5 shrink-0 ${
                              chartSem === semKey
                                ? "border-primary text-primary bg-red-50/50 rounded-t-lg"
                                : "border-transparent text-gray-400 hover:text-gray-700"
                            }`}
                          >
                            <span>{semLabel}</span>
                            {hasData && (
                              <span className="text-[10px] bg-[#4338a0]/10 text-primary px-1.5 py-0.5 rounded-full font-bold">
                                {stats.percentage}%
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {(() => {
                      const semData = modalStudent[chartSem as keyof StudentMarks];
                      const stats = chartSem === "sem1" ? modalSem1Stats : chartSem === "sem2" ? modalSem2Stats : chartSem === "sem3" ? modalSem3Stats : modalSem4Stats;

                      if (!semData || Object.keys(semData).length === 0 || !stats) {
                        return (
                          <div className="py-8 text-center text-gray-400 text-xs font-semibold bg-gray-50 rounded-xl border border-dashed border-gray-200">
                            Marks for this semester have not been evaluated or uploaded yet.
                          </div>
                        );
                      }

                      return (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between px-2 text-xs font-bold text-gray-500">
                            <span>Subject Name</span>
                            <span>Score / Max</span>
                          </div>

                          <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden bg-gray-50/50">
                            {Object.entries(semData).map(([subject, mark], i) => {
                              const maxMark = getMaxMark(subject, chartSem);
                              const isPassed = mark !== null && mark !== undefined && typeof mark === "number" && (mark / maxMark) >= 0.4;

                              return (
                                <div key={i} className="flex items-center justify-between p-3 text-xs hover:bg-white transition">
                                  <span className="font-bold text-gray-800 flex-1 pr-4 uppercase">{subject}</span>
                                  <div className="flex items-center gap-2">
                                    {mark !== null && mark !== undefined ? (
                                      <>
                                        <span className="font-black text-gray-900 text-sm">{mark}</span>
                                        <span className="text-gray-400 text-[10px]">/ {maxMark}</span>
                                        <span
                                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                                            isPassed ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                                          }`}
                                        >
                                          {isPassed ? "PASS" : "FAIL"}
                                        </span>
                                      </>
                                    ) : (
                                      <span className="text-gray-400 font-bold italic">{transitionBatch ? "Pending" : "N/A"}</span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          <div className="p-3 bg-red-50/80 rounded-xl border border-red-100 flex items-center justify-between text-xs font-bold text-primary">
                            <span>Semester Total Aggregate</span>
                            <span className="font-black text-sm">
                              {stats.obtained} / {stats.totalMax} ({stats.percentage}%)
                            </span>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Header */}
      <section className="portal-masthead bg-[#4338a0] pt-20 pb-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight leading-tight">
              Student results
            </h1>
            <p className="text-base md:text-lg text-white/80 max-w-3xl mx-auto font-medium px-4">
              Select a batch and student to view semester marks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Control Bar */}
      <section className="container mx-auto px-4 max-w-6xl -mt-8 relative z-20 mb-8">
        <div className="bg-white/95 backdrop-blur-xl p-4 sm:p-6 rounded-3xl shadow-xl border border-gray-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Toggles */}
          <div className="flex flex-col gap-2 w-full lg:w-auto">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-2">
              Batch
            </span>
            <div className="flex flex-wrap lg:flex-nowrap bg-gray-100 p-1.5 rounded-2xl shadow-inner border border-gray-200/50 w-full lg:w-fit gap-1">
              {(isMounted && userRole === "student"
                ? [userBatch || "2025-2027"]
                : batches
              ).map((batch) => (
                <button
                  key={batch}
                  onClick={() => setSelectedBatch(batch)}
                  className={`flex-1 lg:flex-none px-4 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 ${
                    selectedBatch === batch
                      ? "bg-[#4338a0] text-white shadow-lg transform scale-[1.02]"
                      : "text-gray-500 hover:text-gray-800 hover:bg-gray-200/50"
                  }`}
                >
                  {batch}
                </button>
              ))}
            </div>
          </div>

          {/* Search Box */}
          <div className="flex flex-col gap-2 w-full lg:w-[400px]">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-2">
              Student search
            </span>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Name or USN"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border-2 border-gray-200 text-gray-900 text-base rounded-2xl block pl-12 p-3 transition-all outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-400/20 shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Page Content: Active Student Bar Chart & Academic Breakdown Display */}
      {activeStudent && currentData.includes(activeStudent) && (
        <section ref={analyticsSectionRef} className="container mx-auto px-4 max-w-6xl mb-12 scroll-mt-6">
          <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xl overflow-hidden p-6 md:p-8 space-y-6">
            {/* Active Student Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#4338a0] text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-md">
                  {activeStudent.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-muted text-muted-foreground border border-border px-2.5 py-0.5 rounded-full">
                      USN: {activeStudent.usn}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-red-50 text-primary border border-red-100 px-2.5 py-0.5 rounded-full">
                      MCA {selectedBatch}
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight uppercase">
                    {activeStudent.name}
                  </h2>
                </div>
              </div>

            </div>

            <ResultPanels student={transitionBatch ? activeStudentPlacement ?? undefined : undefined} staff={staff}>
            {/* Academic Breakdown & Bar Chart Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Performance Analytics Bar Chart FIRST (lg:col-span-2) */}
              <div className="lg:col-span-2 bg-white p-5 sm:p-6 rounded-2xl border border-gray-200/80 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-black text-lg text-gray-900 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-orange-500" /> Semester marks · {chartSem.toUpperCase()}
                  </h3>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    {activeStudent.name}
                  </span>
                </div>
                <ResultChart chartData={chartData} maxDomain={chartMaxDomain} />
              </div>

              {/* Subject Breakdown List (lg:col-span-1) */}
              <div className="lg:col-span-1 bg-gray-50/70 p-5 rounded-2xl border border-gray-200/80 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-gray-200/80 pb-3 mb-4">
                    <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
                      <Award className="w-4 h-4 text-orange-500" /> Subject Scores
                    </h3>
                    {/* Semester Tabs */}
                    <div className="flex gap-1">
                      {(["sem1", "sem2", "sem3", "sem4"] as const).map((semKey) => {
                        const semLabel = semKey.toUpperCase().replace("SEM", "S");
                        return (
                          <button
                            key={semKey}
                            onClick={() => setChartSem(semKey)}
                            className={`px-2 py-1 text-[10px] font-black rounded-md transition-colors ${
                              chartSem === semKey
                                ? "bg-[#4338a0] text-white"
                                : "bg-white text-gray-500 hover:text-gray-900 border border-gray-200"
                            }`}
                          >
                            {semLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2.5 max-h-[300px] overflow-y-auto custom-scrollbar pr-1">
                    {(() => {
                      const semData = activeStudent[chartSem as keyof StudentMarks];
                      if (!semData || typeof semData !== "object" || Object.keys(semData).length === 0) {
                        return (
                          <div className="text-gray-400 text-xs italic p-4 text-center">
                            No evaluated marks for this semester.
                          </div>
                        );
                      }

                      return Object.entries(semData).map(([subject, mark], i) => {
                        const maxMark = getMaxMark(subject, chartSem);
                        const isPassed = mark !== null && mark !== undefined && typeof mark === "number" && (mark / maxMark) >= 0.4;

                        return (
                          <div key={i} className="p-2.5 rounded-xl bg-white border border-gray-200/60 flex items-center justify-between text-xs">
                            <span className="font-bold text-gray-800 truncate pr-2 uppercase">{subject}</span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {mark !== null && mark !== undefined ? (
                                <>
                                  <span className="font-black text-gray-900">{mark}</span>
                                  <span className="text-gray-400 text-[10px]">/{maxMark}</span>
                                  <span
                                    className={`text-[9px] font-black px-1.5 py-0.5 rounded ${
                                      isPassed ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                                    }`}
                                  >
                                    {isPassed ? "P" : "F"}
                                  </span>
                                </>
                              ) : (
                                <span className="text-gray-400 font-bold italic">{transitionBatch ? "Pending" : "N/A"}</span>
                              )}
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                </div>

                {/* Aggregate Summary */}
                {(() => {
                  const stats = chartSem === "sem1" ? sem1Stats : chartSem === "sem2" ? sem2Stats : chartSem === "sem3" ? sem3Stats : sem4Stats;
                  if (!stats) return null;
                  return (
                    <div className="mt-4 p-3 bg-red-50/80 rounded-xl border border-red-100 flex items-center justify-between text-xs font-bold text-primary">
                      <span>{chartSem.toUpperCase()} Aggregate</span>
                      <span className="font-black text-sm">
                        {stats.obtained} / {stats.totalMax} ({stats.percentage}%)
                      </span>
                    </div>
                  );
                })()}
              </div>
            </div>
            </ResultPanels>
          </div>
        </section>
      )}

      {/* Student Roster Directory (Quick Select Cards) */}
      <section className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" /> Student Roster ({filteredData.length})
          </h3>
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            Select a student to view results
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedBatch}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            {filteredData.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredData.map((student) => {
                  const isActive = activeStudent?.usn === student.usn;
                  return (
                    <motion.div
                      key={student.usn}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                      onClick={() => handleSelectActiveStudent(student)}
                      className={`rounded-3xl p-6 border shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between ${
                        isActive
                          ? "bg-white border-primary ring-2 ring-[#4338a0]/20 shadow-md"
                          : "bg-white border-gray-200"
                      }`}
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#4338a0]/5 to-transparent rounded-bl-full pointer-events-none" />

                      <div className="flex flex-col h-full gap-4">
                        <div className="flex items-start justify-between">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl shadow-sm border transition-colors ${
                            isActive ? "bg-[#4338a0] text-white border-primary" : "bg-red-50 text-primary border-red-100/50 group-hover:bg-[#4338a0] group-hover:text-white"
                          }`}>
                            {(student.name || "S").charAt(0).toUpperCase()}
                          </div>
                          <span className="text-[10px] font-black text-orange-500 bg-orange-50 px-2.5 py-1 rounded-full uppercase border border-orange-100 tracking-wider">
                            {student.usn}
                          </span>
                        </div>

                        <div className="flex-1 mt-2">
                          <h3 className={`text-xl font-extrabold transition-colors leading-tight mb-1 ${
                            isActive ? "text-primary" : "text-gray-900 group-hover:text-primary"
                          }`}>
                            {student.name}
                          </h3>
                          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                            MCA {selectedBatch}
                          </p>
                        </div>

                        {/* Mini Stats Footer */}
                        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                          <div className="flex -space-x-1">
                            {(["sem1", "sem2", "sem3", "sem4"] as const).map((s) => {
                              const semObj = student[s];
                              const hasData = semObj && typeof semObj === "object" && Object.values(semObj).some(mark => typeof mark === "number");
                              return (
                                <div
                                  key={s}
                                  className={`w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-black ${
                                    hasData ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-400"
                                  }`}
                                >
                                  S{s.slice(-1)}
                                </div>
                              );
                            })}
                          </div>
                          <div className="flex items-center text-primary font-bold text-sm gap-1 group-hover:translate-x-1 transition-transform">
                            {isActive ? "Active View" : "View Results"} <ChevronRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="py-20 flex flex-col items-center justify-center text-center bg-white/60 backdrop-blur-xl rounded-3xl border border-gray-200/50 shadow-sm mx-auto">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 shadow-inner pointer-events-none">
                  <Search size={28} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-3">No Records Found</h3>
                <p className="text-gray-500 font-medium max-w-sm px-6 leading-relaxed">
                  {searchQuery
                    ? `We couldn't find any student matching "${searchQuery}". Please check the spelling or USN and try again.`
                    : `The academic records for the batch ${selectedBatch} have not been uploaded to the registry yet.`}
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
