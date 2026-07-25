'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, CalendarDays, BookOpen, Clock, ChevronRight } from 'lucide-react'

const eventsData = {
  "2024": [
    {
      semester: "MCA II Semester. A.Y 2024-25 (EVEN SEMESTER)",
      events: [
        { name: "Training on Python programming", date: "05/05/25 to 06/06/25", type: "event" },
        { name: "Commencement of Classes", date: "09/06/25", type: "academic" },
        { name: "1st I.A", date: "03/07/25 TO 05/07/25", type: "exam" },
        { name: "2nd I.A", date: "28/07/25 TO 30/07/25", type: "exam" },
        { name: "3rd I.A", date: "21/08/25 TO 23/08/25", type: "exam" },
        { name: "AAT-1", date: "26/06/25 TO 02/07/25", type: "exam" },
        { name: "AAT-2", date: "21/07/25 TO 26/07/25", type: "exam" },
        { name: "AAT-3", date: "11/08/25 TO 16/08/25", type: "exam" },
        { name: "Feedback", date: "12/07/25", type: "academic" },
        { name: "BAKRID EID", date: "07/06/25", type: "holiday" },
        { name: "INDEPENDENCE DAY", date: "15/08/25", type: "holiday" },
        { name: "GANESH CHATURTHI", date: "27/08/25", type: "holiday" },
        { name: "COURSE EXIT SURVEY", date: "28/08/25", type: "academic" }
      ],
      keyDates: {
        iaTests: [
          { name: "1st I.A Test", date: "03/07/25 TO 05/07/25", marks: "11/07/2025" },
          { name: "2nd I.A Test", date: "28/07/25 TO 30/07/25", marks: "05/07/2025" },
          { name: "3rd I.A Test", date: "21/08/25 TO 23/08/25", marks: "25/08/2025" }
        ],
        compensatoryTest: "25/8/2025 to 26/8/25",
        parentsMeet: "12/07/2025",
        summary: [
          { label: "Term Commencement", date: "05/05/2025" },
          { label: "Last working Day", date: "28/08/2025" },
          { label: "Final Practical Exams", date: "03/9/25 to 04/9/25" },
          { label: "Final Theory Exams", date: "05/09/25" },
          { label: "Commencement of ODD Semester", date: "22/09/2025" }
        ]
      }
    }
  ],
  "2025": [
    {
      semester: "MCA I Semester. A.Y 2025-26 (ODD SEMESTER)",
      events: [
        { name: "Orientation program", date: "10/11/25 TO 15/11/25", type: "event" },
        { name: "Commencement of Classes", date: "17/11/25", type: "academic" },
        { name: "1st I.A", date: "05/01/26 TO 07/01/26", type: "exam" },
        { name: "2nd I.A", date: "02/03/26 TO 04/03/26", type: "exam" },
        { name: "AAT-1", date: "15/12/25 TO 20/12/25", type: "exam" },
        { name: "AAT-2", date: "19/01/26 TO 24/01/26", type: "exam" },
        { name: "AAT-3", date: "23/02/26 TO 28/02/26", type: "exam" },
        { name: "Faculty Feedback", date: "17/01/26", type: "academic" },
        { name: "CHRISTMAS", date: "25/12/25", type: "holiday" },
        { name: "MAKAR SANKRANTI", date: "14/01/26", type: "holiday" },
        { name: "REPUBLIC DAY", date: "26/01/26", type: "holiday" },
        { name: "COURSE EXIT SURVEY", date: "07/03/26", type: "academic" }
      ],
      keyDates: {
        iaTests: [
          { name: "1st I.A Test", date: "05/01/26 TO 07/01/26", marks: "15/01/2026" },
          { name: "2nd I.A Test", date: "02/03/26 TO 04/03/26", marks: "05/03/2026" }
        ],
        compensatoryTest: "05/03/2026 TO 06/03/2026",
        parentsMeet: "17/01/2026",
        summary: [
          { label: "Term Commencement", date: "10/11/2025" },
          { label: "Last working Day", date: "07/03/2026" },
          { label: "Final Practical Exams", date: "12/03/26 to 13/03/26" },
          { label: "Final Theory Exams", date: "16/03/26 to 28/03/26" },
          { label: "Commencement of EVEN Semester", date: "01/04/2026" }
        ]
      }
    },
    {
      semester: "MCA III Semester. A.Y 2025-26 (ODD SEMESTER)",
      events: [
        { name: "Commencement of Classes", date: "22/09/25", type: "academic" },
        { name: "1st I.A", date: "10/11/25 TO 11/11/25", type: "exam" },
        { name: "2nd I.A", date: "22/12/25 TO 23/12/25", type: "exam" },
        { name: "AAT-1", date: "16/10/25 TO 18/10/25", type: "exam" },
        { name: "AAT-2", date: "05/11/25 TO 07/11/25", type: "exam" },
        { name: "AAT-3", date: "18/12/25 TO 20/12/25", type: "exam" },
        { name: "Feedback", date: "14/11/25", type: "academic" },
        { name: "VIJAYADASHAMI", date: "01/10/25", type: "holiday" },
        { name: "GANDHI JAYANTHI", date: "02/10/25", type: "holiday" },
        { name: "VALMIKI JAYANTHI", date: "07/10/25", type: "holiday" },
        { name: "NARAKA CHATURDASHI", date: "20/10/25", type: "holiday" },
        { name: "BALIPADYAMI, DEEPAVALI", date: "22/10/25", type: "holiday" },
        { name: "KANNADA RAJYOTSAVA", date: "01/11/25", type: "holiday" },
        { name: "KANAKADASA JAYANTHI", date: "08/11/25", type: "holiday" },
        { name: "CHRISTMAS", date: "25/12/25", type: "holiday" },
        { name: "COURSE EXIT SURVEY", date: "27/12/25", type: "academic" }
      ],
      keyDates: {
        iaTests: [
          { name: "1st I.A Test", date: "10/11/25 TO 11/11/25", marks: "14/11/2025" },
          { name: "2nd I.A Test", date: "22/12/25 TO 23/12/25", marks: "24/12/2025" }
        ],
        compensatoryTest: "24/12/2025",
        parentsMeet: "15/11/2025",
        summary: [
          { label: "Term Commencement", date: "22/09/2025" },
          { label: "Last working Day", date: "27/12/2025" },
          { label: "Final Practical Exams", date: "29/12/25 to 02/01/26" },
          { label: "Final Theory Exams", date: "05/01/26 to 30/01/26" },
          { label: "Commencement of ODD Semester", date: "02/02/2026" }
        ]
      }
    },
    {
      semester: "MCA IV Semester. A.Y 2024-25 (EVEN SEMESTER)",
      events: [
        { name: "Commencement of Classes", date: "26/05/25", type: "academic" },
        { name: "1st I.A", date: "30/06/25", type: "exam" },
        { name: "2nd I.A", date: "02/08/25", type: "exam" },
        { name: "3rd I.A", date: "30/08/25", type: "exam" },
        { name: "AAT-1", date: "23/06/25 TO 24/06/25", type: "exam" },
        { name: "AAT-2", date: "25/07/25 TO 26/07/25", type: "exam" },
        { name: "AAT-3", date: "22/08/25 TO 23/08/25", type: "exam" },
        { name: "Feedback", date: "05/07/25", type: "academic" },
        { name: "BAKRID EID", date: "07/06/25", type: "holiday" },
        { name: "INDEPENDENCE DAY", date: "15/08/25", type: "holiday" },
        { name: "GANESH CHATURTHI", date: "27/08/25", type: "holiday" },
        { name: "EID MILAD", date: "05/09/25", type: "holiday" },
        { name: "COURSE EXIT SURVEY", date: "04/09/25", type: "academic" }
      ],
      keyDates: {
        iaTests: [
          { name: "1st I.A Test", date: "30/6/2025", marks: "03/07/2025" },
          { name: "2nd I.A Test", date: "02/8/2025", marks: "06/08/2025" },
          { name: "3rd I.A Test", date: "30/8/2025", marks: "01/09/2025" }
        ],
        compensatoryTest: "02/09/2025",
        parentsMeet: "12/07/2025",
        summary: [
          { label: "Term Commencement", date: "26/05/2025" },
          { label: "Last working Day", date: "06/09/2025" },
          { label: "Final Practical Exams", date: "8/9/25 to 9/9/25" },
          { label: "Final Theory Exams", date: "12/9/25 TO 30/9/25" }
        ]
      }
    }
  ],
  "2026": [
    {
      semester: "MCA II Semester. A.Y 2025-26 (EVEN SEMESTER)",
      events: [
        { name: "Commencement of Classes", date: "01/04/26", type: "academic" },
        { name: "Python Training", date: "06/04/26", type: "event" },
        { name: "I.A Tests", date: "08/06/26 to 22/07/26", type: "exam" },
        { name: "1st I.A", date: "08/06/26 to 13/06/26", type: "exam" },
        { name: "2nd I.A", date: "16/07/26 to 22/07/26", type: "exam" },
        { name: "AATS", date: "25/05/26 to 11/07/26", type: "exam" },
        { name: "AAT-1", date: "25/05/26 to 30/05/26", type: "exam" },
        { name: "AAT-2", date: "22/06/26 to 27/06/26", type: "exam" },
        { name: "AAT-2", date: "06/07/26 to 11/07/26", type: "exam" },
        { name: "Faculty Feedback", date: "20/06/26", type: "academic" },
        { name: "Course Exit Survey", date: "25/07/26", type: "academic" },
        { name: "Freezing", date: "25/07/26", type: "academic" },
        { name: "GOOD FRIDAY", date: "03/04/26", type: "holiday" },
        { name: "DR. B.R. AMBEDKAR JAYANTHI", date: "14/04/26", type: "holiday" },
        { name: "BASAVA JAYANTHI", date: "20/04/26", type: "holiday" },
        { name: "LABOUR DAY", date: "01/05/26", type: "holiday" },
        { name: "BAKRID", date: "28/05/26", type: "holiday" },
        { name: "MOHARAM LAST DAY", date: "26/06/26", type: "holiday" },
      ],
      keyDates: {
        iaTests: [
          { name: "1st I.A Test", date: "08/06/26 to 13/06/26", marks: "19/06/2026" },
          { name: "2nd I.A Test", date: "16/07/26 to 22/07/26", marks: "23/07/2026" }
        ],
        compensatoryTest: "23/07/2026 & 24/07/2026",
        parentsMeet: "27/06/2026",
        summary: [
          { label: "Term Commencement", date: "01/04/2026" },
          { label: "No. of Working Days", date: "94 days" },
          { label: "Course Exit Survey", date: "25/07/2026" },
          { label: "Freezing", date: "25/07/2026" }
        ]
      }
    },
    {
      semester: "MCA IV Semester. A.Y 2025-26 (EVEN SEMESTER)",
      events: [
        { name: "Commencement of Classes", date: "02/02/26", type: "academic" },
        { name: "1st I.A", date: "16/03/26", type: "exam" },
        { name: "2nd I.A", date: "04/05/26", type: "exam" },
        { name: "AAT-1", date: "13/03/26", type: "exam" },
        { name: "AAT-2", date: "10/04/26", type: "exam" },
        { name: "AAT-3", date: "30/04/26", type: "exam" },
        { name: "Faculty Feedback", date: "28/03/26", type: "academic" },
        { name: "UGADI", date: "19/03/2026", type: "holiday" },
        { name: "KUTUB A RAMZAN", date: "21/03/2026", type: "holiday" },
        { name: "MAHAVEER JAYANTHI", date: "31/03/2026", type: "holiday" },
        { name: "GOOD FRIDAY", date: "03/04/2026", type: "holiday" },
        { name: "Dr.B.R.AMBEDKAR JAYANTHI", date: "14/04/2026", type: "holiday" },
        { name: "BASAVA JAYANTHI", date: "20/04/2026", type: "holiday" },
        { name: "LABOUR DAY", date: "01/05/2026", type: "holiday" },
        { name: "COURSE EXIT SURVEY", date: "16/05/26", type: "academic" }
      ],
      keyDates: {
        iaTests: [
          { name: "1st I.A Test", date: "16/03/26", marks: "20/03/2026" },
          { name: "2nd I.A Test", date: "04/05/26", marks: "07/05/2026" }
        ],
        compensatoryTest: "11/05/2026",
        parentsMeet: "11/04/2026",
        summary: [
          { label: "Term Commencement", date: "02/02/2026" },
          { label: "Last working Day", date: "16/05/2026" },
          { label: "Commencement of Exams", date: "25/05/26" }
        ]
      }
    }
  ]
};

const getEventColor = (type: string) => {
  switch (type) {
    case 'exam': return 'bg-orange-50 border-orange-200 text-orange-800';
    case 'holiday': return 'bg-purple-50 border-purple-200 text-purple-800';
    case 'academic': return 'bg-blue-50 border-blue-200 text-blue-800';
    case 'event': return 'bg-green-50 border-green-200 text-green-800';
    default: return 'bg-gray-50 border-gray-200 text-gray-800';
  }
};

const getEventIcon = (type: string) => {
  switch (type) {
    case 'exam': return <BookOpen className="w-4 h-4 text-orange-600" />;
    case 'holiday': return <Calendar className="w-4 h-4 text-purple-600" />;
    case 'academic': return <CalendarDays className="w-4 h-4 text-blue-600" />;
    case 'event': return <Clock className="w-4 h-4 text-green-600" />;
    default: return <ChevronRight className="w-4 h-4 text-gray-600" />;
  }
};

export default function CurriculumEvents() {
  const [activeYear, setActiveYear] = useState<"2024" | "2025" | "2026">("2025");

  return (
    <div className="min-h-screen bg-[#FFE5B4] text-gray-900 pt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
            Curriculum <span className="text-[#7c0014]">Event Calendar</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
            Academic Calendar & Important Dates
          </p>
        </motion.div>

        {/* Year Tabs */}
        <div className="flex justify-center space-x-4 mb-8">
          {(["2024", "2025", "2026"] as const).map((year) => (
            <button
              key={year}
              onClick={() => setActiveYear(year)}
              className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${
                activeYear === year
                  ? 'bg-[#7c0014] text-white shadow-[0_8px_20px_rgba(124,0,20,0.3)]'
                  : 'bg-white/60 text-gray-700 hover:bg-white hover:text-[#7c0014] border border-gray-300/50 hover:shadow-md'
              }`}
            >
              {year}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeYear}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {eventsData[activeYear].map((semester, idx) => (
              <div 
                key={idx}
                className="bg-white/90 backdrop-blur-xl border border-gray-200/60 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgb(124,0,20,0.08)] hover:border-[#7c0014]/20 transition-all duration-500"
              >
                <div className="p-6 border-b border-gray-200/80 bg-gradient-to-r from-[#7c0014]/5 to-transparent">
                  <h3 className="text-xl font-bold text-[#7c0014] leading-tight">
                    {semester.semester}
                  </h3>
                </div>
                
                <div className="p-6 space-y-4 max-h-[500px] overflow-y-auto custom-scrollbar">
                  {semester.events.map((event, eIdx) => (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.15 }}
                      key={eIdx}
                      className={`flex flex-col p-4 rounded-xl border ${getEventColor(event.type)} transition-all hover:scale-[1.02]`}
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="p-2 rounded-lg bg-white/60 shadow-sm">
                          {getEventIcon(event.type)}
                        </div>
                        <span className="font-bold flex-1">{event.name}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm font-medium opacity-90 ml-11">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{event.date}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Key Dates Table Section */}
                {semester.keyDates && (
                  <div className="bg-gray-50 p-6 border-t border-gray-200">
                    <h4 className="text-[#7c0014] font-extrabold mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
                       <CalendarDays className="w-4 h-4" /> Term Details & Tests
                    </h4>
                    
                    <div className="space-y-4">
                      {semester.keyDates.iaTests && semester.keyDates.iaTests.length > 0 && (
                        <div className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                          <table className="w-full text-left text-sm">
                            <thead className="bg-[#7c0014]/10 text-[#7c0014]">
                              <tr>
                                <th className="p-3 font-bold border-b border-[#7c0014]/20">I.A. TESTS</th>
                                <th className="p-3 font-bold border-l border-b border-[#7c0014]/20 bg-[#7c0014]/15">Marks entry</th>
                              </tr>
                            </thead>
                            <tbody className="text-gray-700 divide-y divide-gray-100">
                               {semester.keyDates.iaTests.map((t: any, tid: number) => (
                                 <tr key={tid} className="hover:bg-gray-50 transition-colors">
                                   <td className="p-3 font-medium border-r border-gray-100">
                                     <span className="text-gray-900 font-bold mr-2">{t.name}</span>
                                     <span className="text-gray-600 text-xs sm:text-sm block sm:inline mt-1 sm:mt-0">{t.date}</span>
                                   </td>
                                   <td className="p-3 text-[#7c0014] font-semibold">{t.marks}</td>
                                 </tr>
                               ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-blue-50/80 border border-blue-200/60 p-4 rounded-xl flex flex-col justify-center">
                           <div className="text-xs text-blue-700 font-bold uppercase mb-1">Compensatory Test</div>
                           <div className="text-sm font-bold text-gray-900">{semester.keyDates.compensatoryTest}</div>
                        </div>
                        <div className="bg-yellow-50/80 border border-yellow-200/60 p-4 rounded-xl flex flex-col justify-center">
                           <div className="text-xs text-yellow-700 font-bold uppercase mb-1">Dept. Parents Meet</div>
                           <div className="text-sm font-bold text-gray-900">{semester.keyDates.parentsMeet}</div>
                        </div>
                      </div>

                      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mt-4 shadow-sm">
                         <div className="bg-gray-100/80 p-3 border-b border-gray-200 text-gray-800 font-bold text-sm">
                           Term Deadlines & Summary
                         </div>
                         <div className="p-4 space-y-3">
                           {semester.keyDates.summary.map((sum: any, sid: number) => (
                             <div key={sid} className="flex justify-between items-center text-sm border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                               <span className="text-gray-600 font-semibold">{sum.label}</span>
                               <span className="font-extrabold text-[#7c0014] text-right">{sum.date}</span>
                             </div>
                           ))}
                         </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Legend */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4 mt-12 bg-white/80 p-4 rounded-2xl border border-gray-200/60 shadow-sm w-fit mx-auto backdrop-blur-md"
        >
          <div className="flex items-center space-x-2"><span className="w-3 h-3 rounded-full bg-orange-400"></span><span className="font-bold text-sm text-gray-700">Exams/Tests</span></div>
          <div className="flex items-center space-x-2"><span className="w-3 h-3 rounded-full bg-purple-400"></span><span className="font-bold text-sm text-gray-700">Holidays</span></div>
          <div className="flex items-center space-x-2"><span className="w-3 h-3 rounded-full bg-blue-400"></span><span className="font-bold text-sm text-gray-700">Academic</span></div>
          <div className="flex items-center space-x-2"><span className="w-3 h-3 rounded-full bg-green-400"></span><span className="font-bold text-sm text-gray-700">Events</span></div>
        </motion.div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.03);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(124, 0, 20, 0.2);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(124, 0, 20, 0.4);
        }
      `}</style>
    </div>
  )
}
