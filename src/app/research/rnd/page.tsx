'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import {
  FileText, Award, BookOpen, Layers, ShieldCheck,
  Sparkles, ExternalLink, GraduationCap, Users, Calendar, ArrowRight
} from 'lucide-react'
import Link from 'next/link'

export default function RndPage() {
  const [activeYear, setActiveYear] = React.useState<'ALL' | '2025-26' | '2024-25' | '2023-24'>('ALL')

  const countsByYear = {
    patents: { '2025-26': 3, '2024-25': 4, '2023-24': 1 },
    journals: { '2025-26': 5, '2024-25': 2, '2023-24': 1 },
    conferences: { '2025-26': 0, '2024-25': 3, '2023-24': 2 },
    books: { '2025-26': 2, '2024-25': 1, '2023-24': 1 },
    globalCertifications: { '2025-26': 6, '2024-25': 0, '2023-24': 0 },
    nptel: { '2025-26': 9, '2024-25': 0, '2023-24': 0 },
    workshops: { '2025-26': 4, '2024-25': 4, '2023-24': 1 },
    outreach: { '2025-26': 4, '2024-25': 7, '2023-24': 1 },
  } as const
  const countFor = (values: Record<'2025-26' | '2024-25' | '2023-24', number>) =>
    activeYear === 'ALL' ? Object.values(values).reduce((total, value) => total + value, 0) : values[activeYear]
  const auditSummary = [
    { label: "Patents (Granted & Published)", count: countFor(countsByYear.patents), icon: ShieldCheck, color: "text-amber-700 bg-amber-50 border-amber-200", link: "/research/patent" },
    { label: "Journal Publications", count: countFor(countsByYear.journals), icon: FileText, color: "text-red-700 bg-red-50 border-red-200", link: "/research/journal" },
    { label: "Conference Publications", count: countFor(countsByYear.conferences), icon: Layers, color: "text-orange-700 bg-orange-50 border-orange-200", link: "/research/conference" },
    { label: "Book Publications", count: countFor(countsByYear.books), icon: BookOpen, color: "text-indigo-700 bg-indigo-50 border-indigo-200", link: "/research/books" },
    { label: "Global Certifications & Proctored", count: countFor(countsByYear.globalCertifications), icon: Award, color: "text-emerald-700 bg-emerald-50 border-emerald-200", link: "/research/certificates" },
    { label: "NPTEL Certifications", count: countFor(countsByYear.nptel), icon: GraduationCap, color: "text-blue-700 bg-blue-50 border-blue-200", link: "/research/certificates" },
    { label: "Workshops & SDPs Organized", count: countFor(countsByYear.workshops), icon: Sparkles, color: "text-purple-700 bg-purple-50 border-purple-200", link: "/research/fdp-sdp" },
    { label: "Outreach & External Interaction", count: countFor(countsByYear.outreach), icon: Users, color: "text-teal-700 bg-teal-50 border-teal-200", link: "/research/fdp-sdp" },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans pb-20">
      {/* Hero Header */}
      <section className="portal-masthead bg-[#4338a0] relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_0%,_#ffffff_0%,_transparent_60%)]" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <span className="inline-block px-3 py-1 bg-white/10 text-amber-300 text-xs font-black uppercase tracking-widest rounded-full mb-4 border border-white/20">
            Audit Verified R&D Dashboard
          </span>
          <h1 className="font-sans text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
            Research & Development <span className="text-orange-400">Audit Overview</span>
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-white/80 text-base md:text-lg font-medium">
            Official department research activity report covering Patents, International Publications, Books, Certifications & Academic Outreach
          </p>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="container mx-auto px-4 max-w-6xl -mt-8 relative z-20 space-y-10">

        {/* Year Filter Controls */}
        <div className="bg-white p-4 rounded-3xl shadow-xl border border-gray-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            <span className="text-xs font-black text-gray-900 uppercase tracking-wider">Academic Year Scope:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'ALL', label: 'All Years (2023-2026)' },
              { id: '2025-26', label: '2025 - 2026' },
              { id: '2024-25', label: '2024 - 2025' },
              { id: '2023-24', label: '2023 - 2024' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveYear(tab.id as any)}
                className={`px-4 py-2 text-xs font-black rounded-xl transition-all ${
                  activeYear === tab.id
                    ? 'bg-[#4338a0] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {auditSummary.map((item, idx) => {
            const Icon = item.icon
            return (
              <Link
                key={idx}
                href={item.link}
                className="p-5 bg-white rounded-3xl border border-gray-200 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-3 rounded-2xl border ${item.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-2xl md:text-3xl font-black text-gray-900">{item.count}</span>
                </div>
                <div>
                  <h3 className="text-xs font-extrabold text-gray-800 group-hover:text-primary transition-colors leading-snug">
                    {item.label}
                  </h3>
                  <span className="text-[10px] font-bold text-orange-600 inline-flex items-center gap-1 mt-2">
                    View Details <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Highlighted Research Milestones */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-200 space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <span className="text-[10px] font-black tracking-widest text-primary uppercase block">
                Official R&D Record
              </span>
              <h2 className="text-xl md:text-2xl font-black text-gray-900">Research Excellence Highlights</h2>
            </div>
            <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-black rounded-full border border-emerald-200">
              Verified Audit Data
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Patents Card */}
            <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-200 space-y-3">
              <div className="flex items-center gap-2 text-amber-900 font-black text-sm">
                <ShieldCheck className="w-5 h-5 text-amber-700" />
                <span>Patents & Intellectual Property</span>
              </div>
              <p className="text-xs text-gray-600 font-medium leading-relaxed">
                Total of 8 Patents filed & published, including 1 Patent Grant for Cloud Data Integrity (App No: 202241038775) and cutting-edge innovations in AI Saree Recommendation, LLM Hallucination Detection, Multi-Agent AI Defense, and Thermal Intruder Detection.
              </p>
              <Link href="/research/patent" className="inline-flex items-center gap-1 text-xs font-black text-amber-800 hover:underline">
                Explore Patents Catalog ↗
              </Link>
            </div>

            {/* Q1 & Q2 High Impact Journals */}
            <div className="p-5 bg-red-50/50 rounded-2xl border border-red-200 space-y-3">
              <div className="flex items-center gap-2 text-primary font-black text-sm">
                <FileText className="w-5 h-5 text-primary" />
                <span>Q1 & Q2 Indexed Journal Publications</span>
              </div>
              <p className="text-xs text-gray-600 font-medium leading-relaxed">
                High-impact journal papers published in Springer (Q1 - Geopolymer Machine Learning), Elsevier (Q2 - Neuroimaging Deep Learning), JOWUA (Q2 - AI-IoT Crop Monitoring), ITM Web of Conferences, and Science & Culture.
              </p>
              <Link href="/research/journal" className="inline-flex items-center gap-1 text-xs font-black text-primary hover:underline">
                Explore Journal Publications ↗
              </Link>
            </div>

            {/* Book Publications */}
            <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-200 space-y-3">
              <div className="flex items-center gap-2 text-indigo-900 font-black text-sm">
                <BookOpen className="w-5 h-5 text-indigo-700" />
                <span>Authored Textbooks & Book Chapters</span>
              </div>
              <p className="text-xs text-gray-600 font-medium leading-relaxed">
                4 Published Books including "Python Programming" (Amazon Kindle/Paperback), "Mastering Machine Learning with Python", "AI Strategies for Business Leaders", and "The Future of Business Administration: AI & Data Science".
              </p>
              <Link href="/research/books" className="inline-flex items-center gap-1 text-xs font-black text-indigo-800 hover:underline">
                Explore Book Publications ↗
              </Link>
            </div>

            {/* Outreach & SDP */}
            <div className="p-5 bg-teal-50/50 rounded-2xl border border-teal-200 space-y-3">
              <div className="flex items-center gap-2 text-teal-900 font-black text-sm">
                <Users className="w-5 h-5 text-teal-700" />
                <span>Outreach & Academic Collaborations</span>
              </div>
              <p className="text-xs text-gray-600 font-medium leading-relaxed">
                13 Resource Person interactions across external institutions (City College Ballari, BBC Ballari, ARJ-BCA Ilakal, Sanjay Gandhi Polytech, Kishkindha University) alongside 5 Department Workshops & SDPs.
              </p>
              <Link href="/research/fdp-sdp" className="inline-flex items-center gap-1 text-xs font-black text-teal-800 hover:underline">
                Explore Outreach & SDPs ↗
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}
