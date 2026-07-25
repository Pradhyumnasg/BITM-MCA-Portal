'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, Users, Calendar, Search, Award, 
  GraduationCap, CheckCircle2, Filter, ChevronDown, ChevronUp, ExternalLink, BookOpen
} from 'lucide-react'

const phdScholars = [
  {
    name: "Mrs. Jennifer Mary S",
    designation: "Asst Professor & Ph.D Scholar",
    department: "Department of MCA",
    researchDomain: "Frauds & Cybercrimes in E-Commerce, Machine Learning & AI Safety",
    email: "jennifermary@bitm.edu.in",
    image: "/faculty/jennifer-mary.jpg",
    website: "https://sites.google.com/view/bitm-jennifermary"
  },
  {
    name: "Mrs. Sharvani V",
    designation: "Asst Professor & Ph.D Scholar",
    department: "Department of MCA",
    researchDomain: "Explainable AI, Geopolymer Concrete ML, Quantum Computing & Business Analytics",
    email: "sharvani@bitm.edu.in",
    image: "/faculty/sharvani.jpg",
    website: "https://sites.google.com/view/prof-sharvaniv-bitm"
  },
  {
    name: "Mr. Prakash Sarangamath",
    designation: "Asst Professor & Ph.D Scholar",
    department: "Department of MCA",
    researchDomain: "Generative Adversarial Networks (GANs), Mode Collapse & Deep Diversity Metrics",
    email: "prakash@bitm.edu.in",
    image: "/faculty/prakash.jpg",
    website: "https://sites.google.com/view/prof-prakash-os-bitm"
  }
]

const fdpDataByYear: Record<string, { workshops: any[], outreach: any[], hackathons: any[], phdCount: number }> = {
  "2025-26": {
    workshops: [
      {
        title: "Exploring Data Science with Python Tools",
        faculty: "Dr. SDN Hayath Ali, Mrs. Subhashree D C, Mrs. Jennifer Mary S",
        duration: "25th to 30th Aug 2025",
        target: "4th Semester MCA Students"
      },
      {
        title: "Project Development Methodologies and Technical Article Writing",
        faculty: "Mrs. Sharvani V, Mr. Prakash O S, Mrs. Subhashree D C",
        duration: "2nd to 4th July 2025",
        target: "4th Semester MCA Students"
      },
      {
        title: "From Concept to Documentation: Modern Project Development & Technical Writing using AI Tools",
        faculty: "Mrs. Sharvani V, Mr. Prakash O S, Mrs. Subhashree D C, Mr. Pradhyumn SG",
        duration: "27th to 31st Oct 2025",
        target: "MCA Students"
      },
      {
        title: "Project Development & Research Writing using AI",
        faculty: "Mrs. Sharvani V, Mr. Prakash O S, Mrs. Subhashree D C, Mr. Pradhyumn SG",
        duration: "15th to 20th Dec 2025",
        target: "4th Semester MCA Students"
      }
    ],
    outreach: [
      { faculty: "Dr. SDN Hayath Ali", institution: "City College - Ballari", topic: "Cyber Security - Threats and Protection", date: "20th Dec 2025" },
      { faculty: "Mrs. Sharvani V", institution: "City College - Ballari", topic: "Cyber Security - Threats and Protection", date: "20th Dec 2025" },
      { faculty: "Mrs. Subhashree D C", institution: "SRMPP Govt First Grade College - Huvinahadagalli", topic: "Career Enhancements with Information Technology", date: "24th Sep 2025" },
      { faculty: "Mrs. Subhashree D C", institution: "JSS Institute of Edu - Huvinahadagalli", topic: "Personal Growth and Tools/Techniques in Technology", date: "25th Sep 2025" }
    ],
    hackathons: [],
    phdCount: 3
  },
  "2024-25": {
    workshops: [
      {
        title: "IOT Tools for Smart Applications",
        faculty: "Dr. Girish Kumar D, Mrs. Sharvani V, Mr. Prakash O S",
        duration: "20th to 25th Jan 2025",
        target: "3rd Semester MCA Students"
      },
      {
        title: "Application Development using Web Technologies",
        faculty: "Dr. SDN Hayath Ali, Mrs. Subhashree D C, Ms. M M Harshitha",
        duration: "3rd to 8th Feb 2025",
        target: "1st Semester MCA Students"
      },
      {
        title: "Innovative Approaches to Mastering Data Analytics with Power BI",
        faculty: "Mrs. Sharvani V, Ms. Nandini G",
        duration: "2nd to 6th May 2024",
        target: "1st Semester MCA Students"
      },
      {
        title: "Advanced Oracle DBA with Disaster Recovery & Cloud Infrastructure",
        faculty: "Mr. Yatish K S (Kyndryl / IBM), Dr. Girish Kumar D",
        duration: "13th to 17th March 2025",
        target: "1st Semester MCA Students"
      }
    ],
    outreach: [
      { faculty: "Dr. Girish Kumar D", institution: "BBC - Ballari", topic: "Python Web Application Development", date: "24th to 27th Mar 2025" },
      { faculty: "Dr. Girish Kumar D", institution: "ARJ BCA - Ilakal", topic: "Artificial Intelligence & Machine Learning", date: "21st Apr 2025" },
      { faculty: "Dr. Girish Kumar D", institution: "Sanjay Gandhi Polytech - Ballari", topic: "Frontiers of Computing: Emerging Technologies", date: "25th June 2025" },
      { faculty: "Mrs. Jennifer Mary S", institution: "BBC - Ballari", topic: "Frauds and Cybercrimes in E-Commerce", date: "9th June 2025" },
      { faculty: "Mr. Prakash O S", institution: "ARJ BCA - Ilakal", topic: "Artificial Intelligence & Machine Learning", date: "21st Apr 2025" },
      { faculty: "Dr. Girish Kumar D", institution: "Kishkindha University - Ballari", topic: "Python Applications Development", date: "4th to 5th Oct 2024" },
      { faculty: "Dr. Girish Kumar D", institution: "Sanjay Gandhi Polytech - Ballari", topic: "Immersive Learning with Augmented Reality (AR) & VR", date: "9th to 14th Dec 2024" }
    ],
    hackathons: [
      { title: "HACKB-24 (24 Hour Hackathon)", coordinator: "Dr. SDN Hayath Ali", duration: "24 Hours" }
    ],
    phdCount: 3
  },
  "2023-24": {
    workshops: [
      {
        title: "Reskilling: Problem Solving using C",
        faculty: "Dr. Girish Kumar D, Dr. SDN Hayath Ali, Mrs. Sharvani V, Mrs. Subhashree D C",
        duration: "19th to 24th Feb 2024",
        target: "1st Semester MCA Students"
      }
    ],
    outreach: [
      { faculty: "Dr. Girish Kumar D", institution: "BBC - Ballari", topic: "Python Programming and Application", date: "18th to 29th June 2024" }
    ],
    hackathons: [],
    phdCount: 3
  }
}

export default function FdpSdpPage() {
  const [selectedYear, setSelectedYear] = useState("2025-26")
  const [categoryTab, setCategoryTab] = useState<'ALL' | 'WORKSHOPS' | 'OUTREACH' | 'HACKATHONS'>('ALL')
  const [searchTerm, setSearchTerm] = useState("")
  const [showPhdDetails, setShowPhdDetails] = useState(false)

  const activeData = fdpDataByYear[selectedYear] || { workshops: [], outreach: [], hackathons: [], phdCount: 0 }

  const filterWorkshop = (w: any) =>
    w.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.faculty.toLowerCase().includes(searchTerm.toLowerCase())

  const filterOutreach = (o: any) =>
    o.faculty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.topic.toLowerCase().includes(searchTerm.toLowerCase())

  const workshopsFiltered = activeData.workshops.filter(filterWorkshop)
  const outreachFiltered = activeData.outreach.filter(filterOutreach)

  const showWorkshops = (categoryTab === 'ALL' || categoryTab === 'WORKSHOPS')
  const showOutreach = (categoryTab === 'ALL' || categoryTab === 'OUTREACH')
  const showHackathons = (categoryTab === 'ALL' || categoryTab === 'HACKATHONS')

  const totalResults =
    (showWorkshops ? workshopsFiltered.length : 0) +
    (showOutreach ? outreachFiltered.length : 0) +
    (showHackathons ? activeData.hackathons.length + activeData.phdCount : 0)

  return (
    <div className="min-h-screen bg-[#FFE5B4] pb-20 font-sans">
      
      {/* Hero Header */}
      <section className="bg-[#7c0014] pt-20 pb-28 relative overflow-hidden text-center">
        <div className="container mx-auto px-4 relative z-10">
          <span className="inline-block px-3 py-1 bg-white/10 text-purple-300 text-xs font-black uppercase tracking-widest rounded-full mb-4 border border-white/20">
            Workshops & External Outreach
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Workshops, SDP & <span className="text-orange-400">Outreach</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base font-medium">
            Department organized workshops, SDPs, faculty outreach programs, hackathons, and Ph.D registrations
          </p>
        </div>
      </section>

      {/* Controls Bar */}
      <section className="container mx-auto px-4 max-w-6xl -mt-8 relative z-20 space-y-4">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Year Buttons */}
          <div className="flex bg-gray-100 p-1 rounded-2xl border border-gray-200 w-full sm:w-auto overflow-x-auto max-w-full gap-1">
            {["2025-26", "2024-25", "2023-24"].map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`py-2 px-3.5 sm:px-5 rounded-xl font-black text-xs uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
                  selectedYear === year 
                    ? "bg-[#7c0014] text-white shadow-md" 
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {year}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-[350px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search workshops, topic, institution..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7c0014]/20 text-xs font-bold text-gray-900"
            />
          </div>

        </div>

        {/* Category Filter Toggle Bar */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-2 flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
          {[
            { id: 'ALL', label: 'All FDP/SDP Events' },
            { id: 'WORKSHOPS', label: 'Workshops & SDPs' },
            { id: 'OUTREACH', label: 'Outreach & Interaction' },
            { id: 'HACKATHONS', label: 'Hackathons & Ph.D' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryTab(cat.id as any)}
              className={`py-2 px-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all ${
                categoryTab === cat.id
                  ? "bg-[#7c0014] text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Content Container */}
      <section className="container mx-auto px-4 max-w-6xl mt-8 space-y-8">
        
        {/* Ph.D Registration Interactive Banner */}
        {showHackathons && (
          <div className="bg-[#7c0014] text-white rounded-3xl shadow-xl overflow-hidden border border-[#9c0018]">
            <button
              onClick={() => setShowPhdDetails(!showPhdDetails)}
              className="w-full p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-left hover:bg-white/5 transition cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-amber-400/20 text-amber-300 rounded-2xl border border-amber-400/30 shrink-0">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-black text-xl text-white">Ph.D Research Scholars Registered</h3>
                  <p className="text-xs font-semibold text-orange-200 mt-0.5">Doctoral Research</p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="px-4 py-2 bg-amber-400 text-[#7c0014] rounded-2xl text-xs font-black tracking-wide shadow-md flex items-center gap-1.5">
                  <span>3 Candidates</span>
                  {showPhdDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </div>
            </button>

            {/* Expandable Ph.D Scholars Profiles */}
            <AnimatePresence>
              {showPhdDetails && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-white/10 bg-[#600010] p-6 space-y-4"
                >
                  <h4 className="text-xs font-black text-amber-300 uppercase tracking-widest">
                    Registered Ph.D Research Scholars & Profiles
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {phdScholars.map((scholar, idx) => (
                      <div key={idx} className="bg-white text-gray-900 rounded-2xl p-4 shadow-lg border border-gray-200 flex flex-col justify-between space-y-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={scholar.image}
                            alt={scholar.name}
                            className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-500 shadow-md shrink-0"
                          />
                          <div>
                            <h5 className="font-black text-sm text-[#7c0014] leading-snug">{scholar.name}</h5>
                            <p className="text-[11px] font-bold text-gray-600">{scholar.designation}</p>
                            <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md inline-block mt-1">
                              Ph.D Scholar
                            </span>
                          </div>
                        </div>

                        <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-1">
                          <span className="text-[10px] font-black text-gray-500 uppercase tracking-wider block">Research Domain</span>
                          <p className="text-xs font-bold text-gray-800 leading-tight">{scholar.researchDomain}</p>
                        </div>

                        <div className="flex items-center justify-between pt-1 text-xs border-t border-gray-100">
                          <span className="text-[10px] font-bold text-gray-500">📧 {scholar.email}</span>
                          <a
                            href={scholar.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] font-black text-[#7c0014] hover:underline flex items-center gap-1"
                          >
                            Profile ↗
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* 1. Workshops & SDPs Organized */}
        {showWorkshops && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="p-3 bg-purple-50 text-purple-700 rounded-2xl border border-purple-200">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black text-purple-700 uppercase tracking-widest block">Department Events</span>
                <h2 className="text-xl font-black text-gray-900">Workshops & SDPs Organized ({selectedYear})</h2>
              </div>
            </div>

            {workshopsFiltered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {workshopsFiltered.map((w: any, idx: number) => (
                  <div key={idx} className="p-4 bg-purple-50/50 rounded-2xl border border-purple-200 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-black uppercase text-purple-700 bg-purple-100 px-2 py-0.5 rounded-md">
                        {w.duration}
                      </span>
                      {w.target && (
                        <span className="text-[10px] font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-md">
                          🎓 {w.target}
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-sm text-gray-900">{w.title}</h3>
                    <p className="text-xs text-gray-600 font-bold">Coordinators: {w.faculty}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-6 text-center text-xs font-bold text-gray-500">No workshop entries recorded for {selectedYear}.</p>
            )}
          </div>
        )}

        {/* 2. Interaction with Outside Institutions / Outreach */}
        {showOutreach && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="p-3 bg-teal-50 text-teal-700 rounded-2xl border border-teal-200">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black text-teal-700 uppercase tracking-widest block">External Resource Persons</span>
                <h2 className="text-xl font-black text-gray-900">Interaction with Outside Institutions ({selectedYear})</h2>
              </div>
            </div>

            {outreachFiltered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {outreachFiltered.map((o: any, idx: number) => (
                  <div key={idx} className="p-4 bg-teal-50/50 rounded-2xl border border-teal-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase text-teal-800 bg-teal-100 px-2 py-0.5 rounded-md">
                        👤 {o.faculty}
                      </span>
                      <span className="text-[10px] font-bold text-gray-400">🗓 {o.date}</span>
                    </div>
                    <h3 className="font-extrabold text-xs text-gray-900">Topic: {o.topic}</h3>
                    <p className="text-xs font-bold text-teal-700">🏛 Host: {o.institution}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-6 text-center text-xs font-bold text-gray-500">No external outreach entries recorded for {selectedYear}.</p>
            )}
          </div>
        )}

        {/* 3. Hackathons if present */}
        {showHackathons && activeData.hackathons.length > 0 && (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="p-3 bg-amber-50 text-amber-700 rounded-2xl border border-amber-200">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black text-amber-700 uppercase tracking-widest block">Competitive Hackathons</span>
                <h2 className="text-xl font-black text-gray-900">Hackathon Events</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeData.hackathons.map((h: any, idx: number) => (
                <div key={idx} className="p-4 bg-amber-50/50 rounded-2xl border border-amber-200 space-y-1">
                  <h3 className="font-extrabold text-sm text-gray-900">{h.title}</h3>
                  <p className="text-xs text-gray-600 font-bold">Coordinator: {h.coordinator} ({h.duration})</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty state for specific category filters if no items exist */}
        {totalResults === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 shadow-md">
            <Filter className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <h3 className="text-sm font-black text-gray-700">No Event Records Found</h3>
            <p className="text-xs text-gray-500 mt-1">Try switching academic years or selecting "All FDP/SDP Events".</p>
          </div>
        )}

      </section>

    </div>
  )
}
