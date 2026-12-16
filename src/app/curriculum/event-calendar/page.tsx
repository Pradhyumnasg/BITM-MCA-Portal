'use client'

import Image from 'next/image'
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
      semester: "2026–28 batch · MCA Semester 1 · A.Y. 2026–27 (Odd semester)",
      events: [
        { name: "Orientation programme", date: "12–20 Nov 2026", type: "event" },
        { name: "Commencement of classes", date: "23 Nov 2026", type: "academic" },
        { name: "Kanakadasa Jayanthi", date: "27 Nov 2026", type: "holiday" },
        { name: "T1 completion deadline", date: "8 Dec 2026", type: "academic" },
        { name: "First review meeting", date: "12 Dec 2026", type: "event" },
        { name: "T2 completion deadline", date: "23 Dec 2026", type: "academic" },
        { name: "Christmas", date: "25 Dec 2026", type: "holiday" },
        { name: "Second review meeting", date: "29 Dec 2026", type: "event" },
        { name: "First IA test", date: "4–9 Jan 2027", type: "exam" },
        { name: "Makar Sankranti", date: "14 Jan 2027", type: "holiday" },
        { name: "Faculty feedback", date: "15 Jan 2027", type: "academic" },
        { name: "T3 completion deadline", date: "18 Jan 2027", type: "academic" },
        { name: "Third review meeting", date: "22 Jan 2027", type: "event" },
        { name: "Department parents meet", date: "23 Jan 2027", type: "event" },
        { name: "Republic Day", date: "26 Jan 2027", type: "holiday" },
        { name: "T4 completion deadline", date: "2 Feb 2027", type: "academic" },
        { name: "Fourth review meeting", date: "8 Feb 2027", type: "event" },
        { name: "T5 completion deadline", date: "17 Feb 2027", type: "academic" },
        { name: "Second IA test", date: "22–27 Feb 2027", type: "exam" },
        { name: "Compensatory test", date: "1–3 Mar 2027", type: "exam" },
        { name: "Course exit survey", date: "5 Mar 2027", type: "academic" },
        { name: "Maha Shivaratri", date: "6 Mar 2027", type: "holiday" },
      ],
      keyDates: {
        iaTests: [
          { name: "First IA test", date: "4–9 Jan 2027", marks: "15 Jan 2027" },
          { name: "Second IA test", date: "22–27 Feb 2027", marks: "1 Mar 2027" },
        ],
        compensatoryTest: "1–3 Mar 2027",
        parentsMeet: "23 Jan 2027",
        summary: [
          { label: "Term commencement", date: "12 Nov 2026" },
          { label: "Last working day", date: "5 Mar 2027" },
          { label: "Working days", date: "87" },
          { label: "Final practical exams", date: "10–13 Mar 2027" },
          { label: "Final theory exams", date: "15–27 Mar 2027" },
          { label: "Even semester begins", date: "29 Mar 2027" },
        ],
      },
      workingWeeks: [
        ["12–15 Nov", 3], ["16–22 Nov", 5], ["23–29 Nov", 5], ["30 Nov–6 Dec", 5],
        ["7–13 Dec", 6], ["14–20 Dec", 5], ["21–27 Dec", 5], ["28 Dec–3 Jan", 5],
        ["4–10 Jan", 6], ["11–17 Jan", 4], ["18–24 Jan", 6], ["25–31 Jan", 5],
        ["1–7 Feb", 5], ["8–14 Feb", 6], ["15–21 Feb", 5], ["22–28 Feb", 6], ["1–7 Mar", 5],
      ],
    },
    {
      semester: "MCA Semester 3 · A.Y. 2026–27 (Odd semester)",
      image: "/review-files/documents/mca-semester-3-calendar-2026-27.jpg",
      events: [
        { name: "Commencement of classes", date: "27 Aug 2026", type: "academic" },
        { name: "Varasiddi Vinayaka Vrata", date: "14 Sep 2026", type: "holiday" },
        { name: "AAT-1", date: "28–30 Sep 2026", type: "exam" },
        { name: "Gandhi Jayanthi", date: "2 Oct 2026", type: "holiday" },
        { name: "Mahalaya Amavasya", date: "10 Oct 2026", type: "holiday" },
        { name: "First IA test", date: "15–17 Oct 2026", type: "exam" },
        { name: "Mahanavami and Ayudha Pooja", date: "20 Oct 2026", type: "holiday" },
        { name: "Vijayadashami", date: "21 Oct 2026", type: "holiday" },
        { name: "Faculty feedback", date: "24 Oct 2026", type: "academic" },
        { name: "AAT-2", date: "26–28 Oct 2026", type: "exam" },
        { name: "Balipadyami, Deepavali", date: "10 Nov 2026", type: "holiday" },
        { name: "AAT-3", date: "23–25 Nov 2026", type: "exam" },
        { name: "Kanakadasa Jayanthi", date: "27 Nov 2026", type: "holiday" },
        { name: "Second IA test", date: "5–8 Dec 2026", type: "exam" },
        { name: "Course exit survey", date: "11 Dec 2026", type: "academic" },
      ],
      keyDates: {
        iaTests: [
          { name: "First IA test", date: "15–17 Oct 2026", marks: "23 Oct 2026" },
          { name: "Second IA test", date: "5–8 Dec 2026", marks: "9 Dec 2026" },
        ],
        compensatoryTest: "9–10 Dec 2026",
        parentsMeet: "7 Nov 2026",
        summary: [
          { label: "Term commencement", date: "27 Aug 2026" },
          { label: "Last working day", date: "12 Dec 2026" },
          { label: "Working days", date: "82" },
          { label: "Final practical exams", date: "21 Dec 2026" },
          { label: "Final theory exams", date: "28 Dec 2026" },
          { label: "Next semester begins", date: "18 Jan 2027" },
        ],
      },
    },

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
  const [activeYear, setActiveYear] = useState<"2024" | "2025" | "2026">("2026");

  return (
    <div className="min-h-screen bg-background text-gray-900 pt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
            Curriculum <span className="text-primary">Event Calendar</span>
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
                  ? 'bg-[#4338a0] text-white shadow-[0_8px_20px_rgba(67,56,160,0.3)]'
                  : 'bg-white/60 text-gray-700 hover:bg-white hover:text-primary border border-gray-300/50 hover:shadow-md'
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
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {eventsData[activeYear].map((semester, idx) => (
              <div 
                key={idx}
                className="bg-white/90 backdrop-blur-xl border border-gray-200/60 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgb(67,56,160,0.08)] hover:border-primary/20 transition-all duration-500"
              >
                <div className="p-6 border-b border-gray-200/80 bg-gradient-to-r from-[#4338a0]/5 to-transparent">
                  <h3 className="text-xl font-bold text-primary leading-tight">
                    {semester.semester}
                  </h3>
                </div>
                
                {"image" in semester && semester.image && (
                  <a href={semester.image} target="_blank" rel="noreferrer" className="block px-6 pt-6 text-sm font-semibold text-primary">
                    <Image src={semester.image} alt="Signed MCA Semester 3 academic calendar for 2026–27" width={855} height={1280} className="mb-2 h-56 w-full rounded-lg border bg-gray-50 object-contain" />
                    Open full-size calendar
                  </a>
                )}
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
                    <h4 className="text-primary font-extrabold mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
                       <CalendarDays className="w-4 h-4" /> Term Details & Tests
                    </h4>
                    
                    <div className="space-y-4">
                      {"workingWeeks" in semester && semester.workingWeeks && (
                        <details className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-800">
                          <summary className="cursor-pointer font-semibold">Weekly working days</summary>
                          <table className="mt-3 w-full text-left">
                            <thead><tr><th scope="col">Week</th><th scope="col">Dates</th><th scope="col">Days</th></tr></thead>
                            <tbody>{semester.workingWeeks.map(([dates, days], week) => (
                              <tr key={dates}><th scope="row">{week + 1}</th><td>{dates}</td><td>{days}</td></tr>
                            ))}</tbody>
                          </table>
                        </details>
                      )}
                      {semester.keyDates.iaTests && semester.keyDates.iaTests.length > 0 && (
                        <div className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                          <table className="w-full text-left text-sm">
                            <thead className="bg-[#4338a0]/10 text-primary">
                              <tr>
                                <th className="p-3 font-bold border-b border-primary/20">I.A. TESTS</th>
                                <th className="p-3 font-bold border-l border-b border-primary/20 bg-[#4338a0]/15">Marks entry</th>
                              </tr>
                            </thead>
                            <tbody className="text-gray-700 divide-y divide-gray-100">
                               {semester.keyDates.iaTests.map((t: any, tid: number) => (
                                 <tr key={tid} className="hover:bg-gray-50 transition-colors">
                                   <td className="p-3 font-medium border-r border-gray-100">
                                     <span className="text-gray-900 font-bold mr-2">{t.name}</span>
                                     <span className="text-gray-600 text-xs sm:text-sm block sm:inline mt-1 sm:mt-0">{t.date}</span>
                                   </td>
                                   <td className="p-3 text-primary font-semibold">{t.marks}</td>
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
                               <span className="font-extrabold text-primary text-right">{sum.date}</span>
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
          background: rgba(67, 56, 160, 0.2);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(67, 56, 160, 0.4);
        }
      `}</style>
    </div>
  )
}
