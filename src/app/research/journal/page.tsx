'use client'
import { withVerifiedFaculty } from '@/data/verified-paper-faculty'
import { researchArchiveGroups, researchPeriod } from '@/data/research-papers'
import { ArchiveFilters } from '@/components/ArchiveFilters'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, ExternalLink, Calendar, Search, Filter, Hash, Globe, CheckCircle2 } from 'lucide-react'

const journalDataByYear: Record<string, any[]> = {
  [researchPeriod]: researchArchiveGroups("Journal"),
  "2025-26": [
    {
      faculty: "Dr. Girish Kumar D",
      papers: [
        {
          type: "Journal",
          title: "Systematic Analysis of Artificial Intelligence-Driven Trust-based Authentication Schemes for Wireless Sensor Networks",
          publisher: "ITM Web of Conferences",
          vol: "79",
          month: "October 2025",
          isbn: "2271-2097",
          link: "https://www.itm-conferences.org/articles/itmconf/abs/2025/10/itmconf_keis2025_01015/itmconf_keis2025_01015.html"
        }
      ]
    },
    {
      faculty: "Mrs. Sharvani V",
      papers: [
        {
          type: "Journal (Q1)",
          title: "Explainable machine learning for predicting the mechanical strength of eco-friendly geopolymer concrete",
          publisher: "Frontiers of Structural and Civil Engineering (Springer)",
          vol: "20",
          month: "March 2026",
          link: "https://doi.org/10.1007/s11709-026-1274-z"
        }
      ]
    },
    {
      faculty: "Mrs. Subhashree D C",
      papers: [
        {
          type: "Journal (Q2)",
          title: "AI-IoT-Enabled Crop Monitoring Through Crop Stage and Leaf Disease Identification Using PECFIS and DGBESCNN",
          publisher: "JOWUA",
          vol: "17",
          issue: "1",
          month: "March 2026",
          isbn: "2093-5382",
          link: "https://jowua.com/article/2026.I1.015/72849/"
        },
        {
          type: "Journal (Q2)",
          title: "Comment on “deep learning in neuroimaging for neurodegenerative diseases: State-of-the-art, challenges, and opportunities”",
          publisher: "Journal of the Neurological Sciences (Elsevier)",
          vol: "488",
          issue: "488",
          month: "May 2026",
          isbn: "0022-510X",
          link: "https://doi.org/10.1016/j.jns.2026.126003"
        }
      ]
    },
    {
      faculty: "Dr. SDN Hayath Ali",
      papers: [
        {
          type: "Journal",
          title: "CULTURAL MEMORY, TECHNOLOGY, AND IDENTITY FORMATION RECONSTRUCTING HERITAGE NARRATIVES IN THE ERA OF GLOBAL DIGITAL SOCIETIES",
          publisher: "Science & Culture Journal",
          vol: "12",
          issue: "4",
          month: "March 2026",
          isbn: "5756-5765",
          link: "https://sci-cult.net/index.php/cult/article/view/4866/2848"
        }
      ]
    }
  ],
  "2024-25": [
    {
      faculty: "Dr. Girish Kumar D",
      papers: [
        {
          type: "Journal",
          title: "ADVANCING AGRO-CULTURE THROUGH DIGITAL INNOVATION: A SMART PLATFORM FOR SUSTAINABLE AGRICULTURAL PRACTICES",
          publisher: "BITM Academic Research Journal",
          month: "June 2025"
        }
      ]
    },
    {
      faculty: "Mr. Prakash OS",
      papers: [
        {
          type: "Journal",
          title: "Monitoring and Mitigating Mode Collapse in GANs using KL Divergence and Jensen-Shannon Divergence-based Diversity Metrics",
          publisher: "BITM Academic Research Journal",
          month: "June 2025"
        }
      ]
    }
  ],
  "2023-24": [
    {
      faculty: "Mrs. Subhashree D C",
      papers: [
        {
          type: "Journal",
          title: "SIGN LANGUAGE RECOGNITION USING CNN AND STORAGE OPTIMIZATION ALGORITHM",
          publisher: "Journal of Advanced Engineering Science",
          vol: "56",
          issue: "1",
          month: "April 2024",
          isbn: "2096-3246",
          link: "https://advancedengineeringscience.com/article/2024/304.html"
        }
      ]
    }
  ]
}

export default function JournalPage() {
  const [selectedYear, setSelectedYear] = useState<string>(researchPeriod)
  const [searchTerm, setSearchTerm] = useState("")

  const rawList = withVerifiedFaculty(journalDataByYear[selectedYear] || [])

  const filteredData = rawList
    .map((group: any) => ({
      ...group,
      papers: group.papers.filter((p: any) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        group.faculty.toLowerCase().includes(searchTerm.toLowerCase()) ||
        [p.publisher, p.type, p.source].some(value => value?.toLowerCase().includes(searchTerm.trim().toLowerCase()))
      )
    }))
    .filter((group: any) => group.papers.length > 0)

  return (
    <div className="min-h-screen bg-background pb-20 font-sans">

      {/* Hero Header */}
      <section className="portal-masthead bg-[#4338a0] pt-20 pb-28 relative overflow-hidden text-center">
        <div className="container mx-auto px-4 relative z-10">
          <span className="inline-block px-3 py-1 bg-white/10 text-orange-300 text-xs font-black uppercase tracking-widest rounded-full mb-4 border border-white/20">
            Audit Verified Publications
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Journal <span className="text-orange-400">Publications</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base font-medium">
            Peer-reviewed international and national journal papers published by department faculty members
          </p>
        </div>
      </section>

      {/* Controls Bar */}
      <section className="container mx-auto px-4 max-w-6xl -mt-8 relative z-20">
        <ArchiveFilters periodLabel="Publication period" years={[researchPeriod, "2025-26", "2024-25", "2023-24"]} year={selectedYear} onYearChange={setSelectedYear}
          query={searchTerm} onQueryChange={setSearchTerm} placeholder="Search paper title, faculty, journal..." />
      </section>

      {/* Journal Table List */}
      <section className="container mx-auto px-4 max-w-6xl mt-8">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-muted border-b border-border text-xs font-black text-foreground uppercase tracking-wider">
                  <th className="px-6 py-4 w-1/3">Faculty Author</th>
                  <th className="px-6 py-4">Journal Publication Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {filteredData.length > 0 ? (
                  filteredData.map((item: any, idx: number) => (
                    <tr key={idx} className="hover:bg-orange-50/20 transition-colors">
                      <td className="px-6 py-6 align-top font-bold text-gray-900">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[#4338a0]/10 text-primary flex items-center justify-center font-black text-sm">
                            {item.faculty === 'Faculty not listed' ? '—' : item.faculty.charAt(0)}
                          </div>
                          <div>
                            <h3 className="font-extrabold text-sm text-gray-900">{item.faculty}</h3>
                            <span className="text-[10px] bg-red-100 text-primary px-2 py-0.5 rounded-full font-bold uppercase mt-1 inline-block">
                              {item.papers.length} {item.papers.length === 1 ? 'Paper' : 'Papers'}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-6 space-y-4">
                        {item.papers.map((paper: any, pIdx: number) => (
                          <div key={pIdx} className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="px-2.5 py-0.5 bg-[#4338a0] text-white rounded-md text-[10px] font-black uppercase">
                                {paper.type}
                              </span>
                              {paper.isbn && (
                                <span className="text-[10px] font-bold text-gray-500 bg-gray-200 px-2 py-0.5 rounded-md">
                                  ISSN/ISBN: {paper.isbn}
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
                                🏛 {paper.publisher ?? paper.source} {(paper.vol || paper.issue) && `(Vol. ${paper.vol || ''} ${paper.issue ? 'Issue ' + paper.issue : ''})`}
                              </span>
                              {paper.link && (
                                <a
                                  href={paper.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[10px] font-black text-blue-600 hover:underline flex items-center gap-1"
                                >
                                  View Article ↗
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
                      No journal entries found for {selectedYear}.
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
