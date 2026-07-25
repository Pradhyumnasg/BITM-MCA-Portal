'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Layers, ExternalLink, Calendar, Search, Globe } from 'lucide-react'

const conferenceDataByYear: Record<string, any[]> = {
  "2024-25": [
    {
      faculty: "Dr. Girish Kumar D",
      papers: [
        {
          type: "Conference",
          title: "Road Senior Perception for Self-Driving Vehicles",
          publisher: "IEEE",
          month: "October 2024",
          isbn: "979-8-3503-8386-7",
          link: "https://ieeexplore.ieee.org/abstract/document/10690668"
        },
        {
          type: "Conference",
          title: "Optimizing AI-Driven Chess Bots: Strategies for Balancing Performance, Accuracy, and Computational Efficiency",
          publisher: "IEEE",
          month: "April 2025",
          isbn: "979-8-3315-3366-3",
          link: "https://ieeexplore.ieee.org/abstract/document/11035271"
        }
      ]
    },
    {
      faculty: "Mrs. Subhashree D C",
      papers: [
        {
          type: "Conference",
          title: "RGCNN: PRECISE FAKE NEWS DETECTION ON SOCIAL MEDIA USING RANDOM GROUP COUPLED NEURAL NETWORKS",
          publisher: "IEEE",
          month: "October 2024",
          isbn: "979-8-3315-4036-4",
          link: "https://ieeexplore.ieee.org/abstract/document/10763003"
        }
      ]
    }
  ],
  "2023-24": [
    {
      faculty: "Dr. SDN Hayath Ali",
      papers: [
        {
          type: "Conference",
          title: "IOT-Based Crop Disease Detection and Management System Using Machine Learning Algorithms",
          publisher: "IEEE",
          month: "April 2024",
          isbn: "979-8-3503-7691-3",
          link: "https://ieeexplore.ieee.org/abstract/document/10561056"
        },
        {
          type: "Conference",
          title: "Fraud Detection in E-Commerce Transactions: A Machine Learning Perspective",
          publisher: "IEEE",
          month: "May 2024",
          isbn: "979-8-3503-8944-9",
          link: "https://ieeexplore.ieee.org/abstract/document/10601813"
        }
      ]
    }
  ]
}

export default function ConferencePage() {
  const [selectedYear, setSelectedYear] = useState("2024-25")
  const [searchTerm, setSearchTerm] = useState("")

  const rawList = conferenceDataByYear[selectedYear] || []

  const filteredData = rawList
    .map((group: any) => ({
      ...group,
      papers: group.papers.filter((p: any) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        group.faculty.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.publisher && p.publisher.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }))
    .filter((group: any) => group.papers.length > 0)

  return (
    <div className="min-h-screen bg-[#FFE5B4] pb-20 font-sans">
      
      {/* Hero Header */}
      <section className="bg-[#7c0014] pt-20 pb-28 relative overflow-hidden text-center">
        <div className="container mx-auto px-4 relative z-10">
          <span className="inline-block px-3 py-1 bg-white/10 text-orange-300 text-xs font-black uppercase tracking-widest rounded-full mb-4 border border-white/20">
            Audit Verified Proceedings
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Conference <span className="text-orange-400">Publications</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base font-medium">
            International and national IEEE conference proceedings presented by department faculty members
          </p>
        </div>
      </section>

      {/* Controls Bar */}
      <section className="container mx-auto px-4 max-w-6xl -mt-8 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Year Buttons */}
          <div className="flex bg-gray-100 p-1 rounded-2xl border border-gray-200">
            {["2024-25", "2023-24"].map((year) => (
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
              placeholder="Search conference paper title or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7c0014]/20 text-xs font-bold text-gray-900"
            />
          </div>

        </div>
      </section>

      {/* Conference Table List */}
      <section className="container mx-auto px-4 max-w-6xl mt-8">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-xs font-black text-gray-500 uppercase tracking-wider">
                  <th className="px-6 py-4 w-1/3">Faculty Author</th>
                  <th className="px-6 py-4">Conference Proceedings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {filteredData.length > 0 ? (
                  filteredData.map((item: any, idx: number) => (
                    <tr key={idx} className="hover:bg-orange-50/20 transition-colors">
                      <td className="px-6 py-6 align-top font-bold text-gray-900">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[#7c0014]/10 text-[#7c0014] flex items-center justify-center font-black text-sm">
                            {item.faculty.charAt(0)}
                          </div>
                          <div>
                            <h3 className="font-extrabold text-sm text-gray-900">{item.faculty}</h3>
                            <span className="text-[10px] bg-orange-100 text-orange-800 px-2 py-0.5 rounded-full font-bold uppercase mt-1 inline-block">
                              {item.papers.length} Papers
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-6 space-y-4">
                        {item.papers.map((paper: any, pIdx: number) => (
                          <div key={pIdx} className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="px-2.5 py-0.5 bg-orange-600 text-white rounded-md text-[10px] font-black uppercase">
                                IEEE Conference
                              </span>
                              {paper.isbn && (
                                <span className="text-[10px] font-bold text-gray-500 bg-gray-200 px-2 py-0.5 rounded-md">
                                  ISBN: {paper.isbn}
                                </span>
                              )}
                              {paper.month && (
                                <span className="text-[10px] font-bold text-gray-400 ml-auto">
                                  🗓 {paper.month}
                                </span>
                              )}
                            </div>

                            <h4 className="text-xs md:text-sm font-black text-gray-900 leading-snug">
                              {paper.title}
                            </h4>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-gray-200/60 text-xs">
                              <span className="font-bold text-orange-700">
                                🏛 Published in IEEE Xplore Digital Library
                              </span>
                              {paper.link && (
                                <a
                                  href={paper.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[10px] font-black text-blue-600 hover:underline flex items-center gap-1"
                                >
                                  IEEE Xplore Paper ↗
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={2} className="py-16 text-center text-gray-500 text-xs font-bold">
                      No conference entries found for {selectedYear}.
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
