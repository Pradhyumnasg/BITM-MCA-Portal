'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, ExternalLink, Calendar, Search, Award, CheckCircle2 } from 'lucide-react'

const OFFICIAL_IPO_STATUS_LINK = "https://iprsearch.ipindia.gov.in/PublicSearch?aspxerrorpath=/PatentSearch/PatentSearch/ViewApplicationStatus"

const patentDataByYear: Record<string, any[]> = {
  "2025-26": [
    {
      faculty: "Dr. Girish Kumar D",
      patents: [
        {
          title: "NON-DESTRUCTIVE APPARATUS FOR AUTOMATED EGG QUALITY, FRESHNESS AND AUTHENTICITY ASSESSMENT USING MULTI-SPECTRAL IMAGING & AI",
          appNo: "202541127928",
          pubDate: "20/02/2026",
          status: "Published",
          link: OFFICIAL_IPO_STATUS_LINK
        },
        {
          title: "MULTI AGENT ARTIFICIAL INTELLIGENCE SYSTEM FOR AUTONOMOUS DETECTION AND MITIGATION OF ADVERSARIAL ATTACKS IN DISTRIBUTED NETWORKS",
          appNo: "202541123873",
          pubDate: "13/02/2026",
          status: "Published",
          link: OFFICIAL_IPO_STATUS_LINK
        }
      ]
    },
    {
      faculty: "Dr. Girish Kumar D, Pradhyumn S G",
      patents: [
        {
          title: "Hybrid Framework for Real-Time Hallucination Detection in Large Language Models via Fact-Checking and Adaptive Retrieval",
          appNo: "202541098619",
          pubDate: "12/12/2025",
          status: "Published",
          link: OFFICIAL_IPO_STATUS_LINK
        }
      ]
    }
  ],
  "2024-25": [
    {
      faculty: "Dr. Girish Kumar D",
      patents: [
        {
          title: "BLOCK CHAIN FOR ENSURING CORRECTNESS OF DATA STORED IN UNTRUSTED CLOUD STORAGE",
          appNo: "202241038775",
          pubDate: "18/07/2024",
          status: "Grant",
          link: OFFICIAL_IPO_STATUS_LINK
        },
        {
          title: "AI-Driven Person Saree Recommendation and Inventory Management System",
          appNo: "202541018533",
          pubDate: "21/03/2025",
          status: "Published",
          link: OFFICIAL_IPO_STATUS_LINK
        },
        {
          title: "AI-Driven Intruder Detection with Thermal Imaging for Real-Time Monitoring",
          appNo: "202441084090",
          pubDate: "15/11/2024",
          status: "Published",
          link: OFFICIAL_IPO_STATUS_LINK
        }
      ]
    },
    {
      faculty: "Dr. SDN Hayath Ali",
      patents: [
        {
          title: "Blockchain Technology in Marketing: Opportunities and Challenges",
          appNo: "202441057257",
          pubDate: "02/08/2024",
          status: "Published",
          link: OFFICIAL_IPO_STATUS_LINK
        }
      ]
    }
  ],
  "2023-24": [
    {
      faculty: "Dr. Girish Kumar D",
      patents: [
        {
          title: "Analysis and Identification of Human Emotion Through Image Processing",
          appNo: "202441045935",
          pubDate: "21/06/2024",
          status: "Published",
          link: OFFICIAL_IPO_STATUS_LINK
        }
      ]
    }
  ]
}

export default function PatentPage() {
  const [selectedYear, setSelectedYear] = useState("2025-26")
  const [searchTerm, setSearchTerm] = useState("")

  const rawList = patentDataByYear[selectedYear] || []

  const filteredData = rawList
    .map((group: any) => ({
      ...group,
      patents: group.patents.filter((p: any) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        group.faculty.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.appNo.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }))
    .filter((group: any) => group.patents.length > 0)

  return (
    <div className="min-h-screen bg-[#FFE5B4] pb-20 font-sans">
      
      {/* Hero Header */}
      <section className="bg-[#7c0014] pt-20 pb-28 relative overflow-hidden text-center">
        <div className="container mx-auto px-4 relative z-10">
          <span className="inline-block px-3 py-1 bg-white/10 text-amber-300 text-xs font-black uppercase tracking-widest rounded-full mb-4 border border-white/20">
            Official IPO Patent Register
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Patents & <span className="text-orange-400">Intellectual Property</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base font-medium">
            Intellectual Property Rights, Patent Grants, and Published Applications filed with Indian Patent Office (IPO)
          </p>
        </div>
      </section>

      {/* Controls Bar */}
      <section className="container mx-auto px-4 max-w-6xl -mt-8 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Year Buttons */}
          <div className="flex bg-gray-100 p-1 rounded-2xl border border-gray-200">
            {["2025-26", "2024-25", "2023-24"].map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`py-2 px-5 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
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
              placeholder="Search patent title, application no, inventor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7c0014]/20 text-xs font-bold text-gray-900"
            />
          </div>

        </div>
      </section>

      {/* Patents List */}
      <section className="container mx-auto px-4 max-w-6xl mt-8">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-xs font-black text-gray-500 uppercase tracking-wider">
                  <th className="px-6 py-4 w-1/3">Inventor / Faculty</th>
                  <th className="px-6 py-4">Patent Application & Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {filteredData.length > 0 ? (
                  filteredData.map((item: any, idx: number) => (
                    <tr key={idx} className="hover:bg-amber-50/20 transition-colors">
                      <td className="px-6 py-6 align-top font-bold text-gray-900">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-amber-500/10 text-amber-700 flex items-center justify-center font-black text-sm">
                            <ShieldCheck className="w-5 h-5 text-amber-700" />
                          </div>
                          <div>
                            <h3 className="font-extrabold text-sm text-gray-900">{item.faculty}</h3>
                            <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold uppercase mt-1 inline-block">
                              {item.patents.length} Patents
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-6 space-y-4">
                        {item.patents.map((patent: any, pIdx: number) => (
                          <div key={pIdx} className="p-4 bg-amber-50/40 rounded-2xl border border-amber-200 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase ${
                                patent.status === 'Grant'
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-amber-600 text-white'
                              }`}>
                                {patent.status === 'Grant' ? '🏅 PATENT GRANT' : '📄 PUBLISHED'}
                              </span>
                              <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-md">
                                App No: {patent.appNo}
                              </span>
                              <span className="text-[10px] font-bold text-gray-500 ml-auto">
                                🗓 {patent.pubDate}
                              </span>
                            </div>

                            <h4 className="text-xs md:text-sm font-black text-gray-900 leading-snug">
                              {patent.title}
                            </h4>

                            <div className="flex items-center justify-between pt-1 border-t border-amber-200/60 text-xs">
                              <span className="font-bold text-amber-800 text-[11px]">
                                Indian Patent Office (IPO) Official Filing
                              </span>
                              <a
                                href={patent.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[10px] font-black text-blue-600 hover:underline flex items-center gap-1"
                              >
                                IPO Status ↗
                              </a>
                            </div>
                          </div>
                        ))}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={2} className="py-16 text-center text-gray-500 text-xs font-bold">
                      No patent entries found for {selectedYear}.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  )
}
