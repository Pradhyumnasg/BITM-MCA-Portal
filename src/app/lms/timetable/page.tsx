'use client'

import { usePortalSession } from "@/components/PortalSession"
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, BookOpen, FlaskConical } from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
type Cell = { sub: string; span?: number }
type DayRow = { pre: Cell[]; post: Cell[] }   // pre-lunch (4 slots), post-lunch (3 slots)
type SectionData = { schedule: Record<string, DayRow>; faculty: { code: string; name: string }[] }
type NewSectionData = { schedule: Record<string, string[]>; faculty: { code: string; name: string }[]; room?: string; saturdayNote?: string }

// ─── Constants ────────────────────────────────────────────────────────────────
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const PRE_SLOTS  = ['9:00–9:55', '9:55–10:50', '10:55–11:50', '11:50–12:45']
const POST_SLOTS = ['1:45–2:40', '2:40–3:35', '3:35–4:30']

// ─── Subject colour map ────────────────────────────────────────────────────────
const subjectColor = (sub: string): string => {
  const s = sub.toUpperCase()
  if (s.includes('LAB') || s.includes('WAD') && s.includes('-'))
    return 'bg-indigo-50 text-indigo-700 border-indigo-200'
  if (s.includes('COURSE PROJECT')) return 'bg-purple-50 text-purple-700 border-purple-200'
  if (s.includes('DEPT') || s.includes('ACTIVITY')) return 'bg-gray-100 text-gray-500 border-gray-200'
  if (s.includes('PROCTORING')) return 'bg-amber-50 text-amber-700 border-amber-200'
  const palette: Record<string, string> = {
    PSC:  'bg-red-50 text-red-700 border-red-200',
    DMS:  'bg-orange-50 text-orange-700 border-orange-200',
    DBMS: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    OS:   'bg-teal-50 text-teal-700 border-teal-200',
    WT:   'bg-sky-50 text-sky-700 border-sky-200',
    RM:   'bg-rose-50 text-rose-700 border-rose-200',
    DAP:  'bg-green-50 text-green-700 border-green-200',
    JAVA: 'bg-blue-50 text-blue-700 border-blue-200',
    DSA:  'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
    WEB:  'bg-cyan-50 text-cyan-700 border-cyan-200',
    SE:   'bg-violet-50 text-violet-700 border-violet-200',
    MAD:  'bg-pink-50 text-pink-700 border-pink-200',
  }
  for (const key of Object.keys(palette)) {
    if (s.startsWith(key)) return palette[key]
  }
  return 'bg-gray-50 text-gray-600 border-gray-200'
}

// ─── DATA: Semester I ─────────────────────────────────────────────────────────
const sem1A: SectionData = {
  schedule: {
    Monday:    { pre: [{sub:'PSC',span:2},{sub:'OS'},{sub:'DMS'}],                     post: [{sub:'WT LAB',span:3}] },
    Tuesday:   { pre: [{sub:'PSC',span:2},{sub:'WT',span:2}],                          post: [{sub:'DBMS LAB',span:3}] },
    Wednesday: { pre: [{sub:'WT'},{sub:'OS'},{sub:'PSC',span:2}],                      post: [{sub:'COURSE PROJECT (WT & DBMS)',span:3}] },
    Thursday:  { pre: [{sub:'RM',span:2},{sub:'DBMS'},{sub:'DMS'}],                    post: [{sub:'DBMS'},{sub:'WT'},{sub:'DMS'}] },
    Friday:    { pre: [{sub:'RM'},{sub:'OS'},{sub:'DBMS'},{sub:'WT'}],                  post: [{sub:'OS'},{sub:'DBMS'},{sub:'PROCTORING'}] },
    Saturday:  { pre: [{sub:'OS'},{sub:'DMS'},{sub:'DBMS'},{sub:'RM'}],                post: [{sub:'DMS'},{sub:'DEPT-ACTIVITY',span:2}] },
  },
  faculty: [
    { code: 'PSC – MC101',      name: 'Dr. Girish Kumar D / Ms. Nida Fatima K' },
    { code: 'DMS – MMC102',     name: 'Dr. Pralahad M' },
    { code: 'DBMS – MMC103',    name: 'Mrs. Sharvani V' },
    { code: 'OS – MMC104',      name: 'Mrs. Jennifer Mary. S' },
    { code: 'WT – MMC105',      name: 'Dr. SDN Hayath Ali' },
    { code: 'DBMS LAB – MMCL106',  name: 'Ms. M M Harshitha / Ms. Nida Fatima K' },
    { code: 'WT LAB – MMCL106X',   name: 'Mrs. Subhashree D C / Mr. Pradhyumn S.G' },
    { code: 'RM – MMC107',      name: 'Mr. Prakash O.S' },
  ],
}

const sem1B: SectionData = {
  schedule: {
    Monday:    { pre: [{sub:'DMS',span:2},{sub:'PSC',span:2}],                         post: [{sub:'RM'},{sub:'DBMS'},{sub:'OS'}] },
    Tuesday:   { pre: [{sub:'WT'},{sub:'OS'},{sub:'DMS',span:2}],                      post: [{sub:'OS'},{sub:'DBMS'},{sub:'PROCTORING'}] },
    Wednesday: { pre: [{sub:'RM',span:2},{sub:'OS'},{sub:'DMS'}],                      post: [{sub:'DBMS'},{sub:'OS'},{sub:'WT'}] },
    Thursday:  { pre: [{sub:'RM'},{sub:'DBMS'},{sub:'PSC',span:2}],                    post: [{sub:'LAB – WT',span:3}] },
    Friday:    { pre: [{sub:'PSC',span:2},{sub:'WT',span:2}],                          post: [{sub:'DBMS LAB',span:3}] },
    Saturday:  { pre: [{sub:'WT'},{sub:'COURSE PROJECT (WT & DBMS)',span:3}],          post: [{sub:'DBMS'},{sub:'DEPT-ACTIVITY',span:2}] },
  },
  faculty: [
    { code: 'PSC – MC101',      name: 'Dr. SDN Hayath Ali / Ms. Sreelakshmi J' },
    { code: 'DMS – MMC102',     name: 'Mr. Swamy J S T' },
    { code: 'DBMS – MMC103',    name: 'Mrs. Sharvani V' },
    { code: 'OS – MMC104',      name: 'Mrs. Jennifer Mary. S' },
    { code: 'WT – MMC105',      name: 'Ms. Sreelakshmi J' },
    { code: 'DBMS LAB – MMCL106',  name: 'Ms. M M Harshitha / Ms. Nida Fatima K' },
    { code: 'WT LAB – MMCL106X',   name: 'Mrs. Subhashree D C / Mr. Pradhyumn S.G' },
    { code: 'RM – MMC107',      name: 'Dr. Girish Kumar D' },
  ],
}

// ─── DATA: Semester II ────────────────────────────────────────────────────────
const sem2A: SectionData = {
  schedule: {
    Monday:    { pre: [{sub:'DAP',span:2},{sub:'SE'},{sub:'WEB'}],                     post: [{sub:'JAVA LAB',span:3}] },
    Tuesday:   { pre: [{sub:'DAP',span:2},{sub:'JAVA'},{sub:'SE'}],                    post: [{sub:'DSA LAB',span:3}] },
    Wednesday: { pre: [{sub:'DSA',span:2},{sub:'WEB'},{sub:'JAVA'}],                   post: [{sub:'WAD LAB',span:3}] },
    Thursday:  { pre: [{sub:'DAP'},{sub:'SE'},{sub:'MAD',span:2}],                     post: [{sub:'SE'},{sub:'WEB'},{sub:'DSA'}] },
    Friday:    { pre: [{sub:'WEB'},{sub:'DSA'},{sub:'JAVA',span:2}],                   post: [{sub:'WEB'},{sub:'JAVA'},{sub:'DAP'}] },
    Saturday:  { pre: [{sub:'WEB'},{sub:'DSA'},{sub:'MAD',span:2}],                   post: [{sub:'SE'},{sub:'DSA'},{sub:'JAVA'}] },
  },
  faculty: [
    { code: 'DAP – MMC201',     name: 'Dr. SDN Hayath Ali / Mrs. Subhashree D C' },
    { code: 'JAVA – MMC202',    name: 'Mrs. Jennifer S' },
    { code: 'DSA – MMC203',     name: 'Mrs. Sharvani V' },
    { code: 'SE – MMC204',      name: 'Mr. Prakash O.S' },
    { code: 'WAD – MMC205',     name: 'Mr. Pradhyumn S G' },
    { code: 'JAVA LAB – MMCL206', name: 'Mrs. Jennifer S / Ms. Nida Fatima K' },
    { code: 'DSA LAB – MMCL207',  name: 'Ms. Sree Lakshmi Joshi / Ms. Nida Fatima K' },
    { code: 'AEC – MAEC258',    name: 'Ms. M M Harshitha' },
  ],
}

const sem2B: SectionData = {
  schedule: {
    Monday:    { pre: [{sub:'SE'},{sub:'WEB'},{sub:'DSA',span:2}],                     post: [{sub:'DAP'},{sub:'WEB'},{sub:'DSA'}] },
    Tuesday:   { pre: [{sub:'JAVA'},{sub:'DSA'},{sub:'MAD',span:2}],                   post: [{sub:'WEB'},{sub:'SE'},{sub:'JAVA'}] },
    Wednesday: { pre: [{sub:'WEB'},{sub:'DAP'},{sub:'MAD',span:2}],                    post: [{sub:'DSA'},{sub:'JAVA'},{sub:'SE'}] },
    Thursday:  { pre: [{sub:'JAVA',span:2},{sub:'DSA'},{sub:'SE'}],                    post: [{sub:'JAVA LAB',span:3}] },
    Friday:    { pre: [{sub:'DAP',span:2},{sub:'WEB'},{sub:'SE'}],                     post: [{sub:'DSA LAB',span:3}] },
    Saturday:  { pre: [{sub:'DAP',span:2},{sub:'WEB'},{sub:'JAVA'}],                   post: [{sub:'WEB LAB',span:3}] },
  },
  faculty: [
    { code: 'DAP – MMC201',     name: 'Dr. SDN Hayath Ali / Mrs. Subhashree D C' },
    { code: 'JAVA – MMC202',    name: 'Mrs. Jennifer S' },
    { code: 'DSA – MMC203',     name: 'Mrs. Sharvani V' },
    { code: 'SE – MMC204',      name: 'Mr. Prakash O.S' },
    { code: 'WAD – MMC205',     name: 'Ms. Sree Lakshmi Joshi' },
    { code: 'JAVA LAB – MMCL206', name: 'Dr. SDN Hayath Ali / Ms. Nida Fatima K' },
    { code: 'DSA LAB – MMCL207',  name: 'Mrs. Sharvani V / Ms. M M Harshitha' },
    { code: 'AEC – MAEC258',    name: 'Ms. M M Harshitha' },
  ],
}

const timetable2026: Record<string, NewSectionData> = {
  'Section A': {
    schedule: {
      Monday: ['RM', 'RM', 'BREAK', 'MATHS', 'OS(T)', 'LUNCH', 'DBMS', 'DSA LAB', 'BREAK', 'DSA LAB', 'DSA LAB'],
      Tuesday: ['DSA', 'AI', 'BREAK', 'JAVA', 'JAVA', 'LUNCH', 'AI(T)', 'WP LAB', 'WP LAB', 'WP LAB'],
      Wednesday: ['DSA', 'DSA', 'BREAK', 'OS', 'OS', 'LUNCH', 'MATHS', 'AI(T)', 'BREAK', 'DBMS', 'OS(T)'],
      Thursday: ['RM(T)', 'MATHS/JAVA', 'BREAK', 'AI', 'DSA(T)', 'LUNCH', 'RM(T)', 'JAVA(T)', 'BREAK', 'MATHS', 'DBMS'],
      Friday: ['DBMS', 'DBMS', 'BREAK', 'AI', 'OS', 'LUNCH', 'JAVA', 'DSA(T)', 'BREAK', 'MATHS(T)', 'JAVA(T)'],
    },
    faculty: [
      { code: 'MATHS – 1MMC101', name: 'Lead: Dr. Pralahad M · Asst. Faculty: Prof. Likitha' },
      { code: 'DBMS – 1MMC102', name: 'Lead: Prof. V Sharvani · Asst. Faculty: Prof. Subhashree D C, Prof. M M Harshitha' },
      { code: 'AI – 1MMC103', name: 'Lead: Prof. Sreelakshmi Joshi · Asst. Faculty: Dr. Girish Kumar D, Prof. Nida Fatima K' },
      { code: 'DSA – 1MMC104', name: 'Lead: Dr. Hayath Ali · Asst. Faculty: Prof. Subhashree D C, Prof. Pradhyumn S G' },
      { code: 'OS & SS – 1MMC105', name: 'Lead: Prof. Prakash O S · Asst. Faculty: Prof. Sreelakshmi J, Dr. Girish Kumar, Prof. Nida Fatima K' },
      { code: 'JAVA – 1MMC106', name: 'Lead: Prof. Jennifer Mary S · Asst. Faculty: Prof. M M Harshitha, Prof. V Sharvani, Prof. Nida Fatima K' },
      { code: 'DSA LAB – 1MMCL107', name: 'Lead: Prof. Nida Fatima K · Asst. Faculty: Prof. Sreelakshmi Joshi' },
      { code: 'WP LAB – 1MMCL108', name: 'Lead: Prof. Pradhyumn S G · Asst. Faculty: Prof. Subhashree D C' },
      { code: 'RM & IPR – 1MRMI109', name: 'Lead: Dr. Girish Kumar D · Asst. Faculty: Prof. Pradhyumn S G, Prof. Prakash O S' },
    ],
  },
  'Section B': {
    schedule: {
      Monday: ['DSA', 'AI', 'BREAK', 'JAVA', 'JAVA', 'LUNCH', 'RM(T)', 'OS(T)', 'BREAK', 'MATHS', 'DBMS(T)'],
      Tuesday: ['RM', 'RM', 'BREAK', 'DSA(T)', 'AI', 'LUNCH', 'OS(T)', 'DBMS(T)', 'BREAK', 'MATHS', 'JAVA(T)'],
      Wednesday: ['RM(T)', 'DBMS', 'BREAK', 'MATHS/OS', 'AI', 'LUNCH', 'DSA', 'DSA', 'BREAK', 'JAVA(T)', 'AI(T)'],
      Thursday: ['OS & SS', 'OS & SS', 'BREAK', 'DBMS', 'DBMS', 'LUNCH', 'MATHS(T)', 'WP LAB', 'BREAK', 'WP LAB', 'WP LAB'],
      Friday: ['OS', 'DSA(T)', 'BREAK', 'JAVA', 'MATHS', 'LUNCH', 'AI(T)', 'DSA LAB', 'DSA LAB', 'DSA LAB'],
    },
    faculty: [
      { code: 'MATHS – 1MMC101', name: 'Lead: Dr. Manjunatha M · Asst. Faculty: Prof. Swamy J S T' },
      { code: 'DBMS – 1MMC102', name: 'Lead: Prof. V Sharvani · Asst. Faculty: Prof. Subhashree D C, Prof. M M Harshitha' },
      { code: 'AI – 1MMC103', name: 'Lead: Prof. Sreelakshmi Joshi · Asst. Faculty: Dr. Girish Kumar D, Prof. Nida Fatima K' },
      { code: 'DSA – 1MMC104', name: 'Lead: Dr. Hayath Ali · Asst. Faculty: Prof. Subhashree D C, Prof. Pradhyumn S G' },
      { code: 'OS & SS – 1MMC105', name: 'Lead: Prof. Prakash O S · Asst. Faculty: Prof. Sreelakshmi J, Dr. Girish Kumar, Prof. Nida Fatima K' },
      { code: 'JAVA – 1MMC106', name: 'Lead: Prof. Jennifer Mary S · Asst. Faculty: Prof. M M Harshitha, Prof. V Sharvani, Prof. Nida Fatima K' },
      { code: 'DSA LAB – 1MMCL107', name: 'Lead: Prof. Nida Fatima K · Asst. Faculty: Prof. M M Harshitha' },
      { code: 'WP LAB – 1MMCL108', name: 'Lead: Prof. Subhashree D C · Asst. Faculty: Prof. Pradhyumn S G' },
      { code: 'RM & IPR – 1MRMI109', name: 'Lead: Dr. Girish Kumar D · Asst. Faculty: Prof. Pradhyumn S G, Prof. Prakash O S' },
    ],
  },
}

const sem3AI: NewSectionData = {
  room: 'SJB2GF010-LH17', saturdayNote: '2nd Saturday — Monday classes · 4th Saturday — Tuesday classes.',
  schedule: {
    Monday: ['DL', 'ML', 'BREAK', 'CV', 'DL', 'LUNCH', 'PROJECT', 'PROJECT', 'BREAK', 'PROJECT', 'PROJECT'],
    Tuesday: ['ML', 'CV', 'BREAK', 'DL', 'ML', 'LUNCH', 'PROJECT', 'PROJECT', 'BREAK', 'PROJECT', 'PROJECT'],
    Wednesday: ['CV', 'DL', 'BREAK', 'ML', 'CV', 'LUNCH', 'PROJECT', 'PROJECT', 'BREAK', 'PROJECT', 'PROJECT'],
    Thursday: ['ML', 'DL', 'BREAK', 'CV', 'DL', 'LUNCH', 'PROJECT', 'PROJECT', 'BREAK', 'PROJECT', 'PROJECT'],
    Friday: ['DL', 'CV', 'BREAK', 'ML', 'PROCTORING', 'LUNCH', 'PROJECT', 'PROJECT', 'BREAK', '---', 'DEPARTMENT ACTIVITY'],
  },
  faculty: [
    { code: 'MMCA311A · ML', name: 'Mrs. Sharvani V' },
    { code: 'MMCA311C · DL', name: 'Mr. Pradhyumn S.G' },
    { code: 'MMCA311D · CV', name: 'Mr. Prakash O.S' },
    { code: 'MPRJ384 · PROJECT', name: 'Mrs. Jennifer Mary S' },
  ],
}

const sem3DataScience: NewSectionData = {
  room: 'SJB2GF010-LH18', saturdayNote: '2nd Saturday — Monday classes · 4th Saturday — Tuesday classes.',
  schedule: {
    Monday: ['SAR', 'SMA', 'BREAK', 'DMW', 'SAR', 'LUNCH', 'PROJECT', 'PROJECT', 'BREAK', 'PROJECT', 'PROJECT'],
    Tuesday: ['SMA', 'DMW', 'BREAK', 'SAR', 'SMA', 'LUNCH', 'PROJECT', 'PROJECT', 'BREAK', 'PROJECT', 'PROJECT'],
    Wednesday: ['DMW', 'SAR', 'BREAK', 'SMA', 'DMW', 'LUNCH', 'PROJECT', 'PROJECT', 'BREAK', 'PROJECT', 'PROJECT'],
    Thursday: ['SMA', 'DMW', 'BREAK', 'SAR', 'SMA', 'LUNCH', 'PROJECT', 'PROJECT', 'BREAK', 'PROJECT', 'PROJECT'],
    Friday: ['SAR', 'SMA', 'BREAK', 'DMW', 'PROCTORING', 'LUNCH', 'PROJECT', 'PROJECT', 'BREAK', '---', 'DEPARTMENT ACTIVITY'],
  },
  faculty: [
    { code: 'MMCB311A · DMW', name: 'Ms. M M Harshitha' },
    { code: 'MMCB311C · SMA', name: 'Mrs. Subhashree D C' },
    { code: 'MMCB311D · SAR', name: 'Dr. SDN Hayath Ali' },
    { code: 'MPRJ384 · PROJECT', name: 'Mrs. Jennifer Mary S' },
  ],
}

// ─── Semester config ──────────────────────────────────────────────────────────
const semesters: Record<string, { label: string; info: string; sections?: Record<string, SectionData>; modernSections?: Record<string, NewSectionData> }> = {
  'I Sem': {
    label: 'Semester I',
    info: 'Year 2025–2026 · Odd Semester · W.E.F 17/11/2025',
    sections: { 'Section A': sem1A, 'Section B': sem1B },
  },
  'II Sem': {
    label: 'Semester II',
    info: 'Year 2025–2026 · Even Semester · W.E.F 01/04/2026',
    sections: { 'Section A': sem2A, 'Section B': sem2B },
  },
  'III Sem': { label: 'Semester III', info: 'Academic Year 2026–2027 · Odd Semester · W.E.F 27/08/2026', modernSections: { 'AI & ML': sem3AI, 'Data Science': sem3DataScience } },
  'IV Sem':  { label: 'Semester IV',  info: 'Coming Soon', sections: undefined },
}

const batches = ['2023-2025', '2024-2026', '2025-2027', '2026-2028'] as const
const semTabs  = ['I Sem', 'II Sem', 'III Sem', 'IV Sem'] as const

// ─── Timetable Grid Component ─────────────────────────────────────────────────
function TimetableGrid({ data }: { data: SectionData }) {
  return (
    <div className="space-y-6">
      {/* Grid */}
      <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white">
        <table className="w-full min-w-[760px] border-collapse text-xs">
          <thead>
            <tr className="bg-[#4338a0] text-white">
              <th className="py-3 px-4 text-left font-black uppercase tracking-wider w-24">Day</th>
              {PRE_SLOTS.map(s => (
                <th key={s} className="py-3 px-2 text-center font-bold text-[10px] tracking-wide border-l border-white/20">{s}</th>
              ))}
              <th className="py-3 px-2 text-center font-bold text-[10px] tracking-wide border-l border-white/10 bg-[#202459] text-orange-300 w-16">
                LUNCH
              </th>
              {POST_SLOTS.map(s => (
                <th key={s} className="py-3 px-2 text-center font-bold text-[10px] tracking-wide border-l border-white/20">{s}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAYS.map((day, di) => {
              const row = data.schedule[day]
              return (
                <tr key={day} className={di % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'}>
                  {/* Day label */}
                  <td className="py-2.5 px-4 font-extrabold text-primary text-[11px] uppercase tracking-wide border-t border-gray-100 whitespace-nowrap">
                    {day}
                  </td>

                  {/* Pre-lunch cells */}
                  {row.pre.map((cell, ci) => (
                    <td
                      key={ci}
                      colSpan={cell.span ?? 1}
                      className={`py-2 px-1 text-center border-t border-l border-gray-100 font-bold text-[11px] ${subjectColor(cell.sub)}`}
                    >
                      <span className={`inline-block px-2 py-1 rounded-lg border text-[10px] font-black ${subjectColor(cell.sub)}`}>
                        {cell.sub}
                      </span>
                    </td>
                  ))}

                  {/* Lunch */}
                  <td className="py-2 px-1 text-center border-t border-l border-gray-100 bg-orange-50/60">
                    <span className="text-[8px] font-black text-orange-400 uppercase tracking-widest writing-vertical">
                      L<br/>U<br/>N<br/>C<br/>H
                    </span>
                  </td>

                  {/* Post-lunch cells */}
                  {row.post.map((cell, ci) => (
                    <td
                      key={ci}
                      colSpan={cell.span ?? 1}
                      className={`py-2 px-1 text-center border-t border-l border-gray-100`}
                    >
                      <span className={`inline-block px-2 py-1 rounded-lg border text-[10px] font-black ${subjectColor(cell.sub)}`}>
                        {cell.sub}
                      </span>
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Faculty Legend */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" />
          <span className="text-xs font-black text-gray-700 uppercase tracking-widest">Subject & Faculty</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          {[data.faculty.slice(0, Math.ceil(data.faculty.length / 2)), data.faculty.slice(Math.ceil(data.faculty.length / 2))].map((col, ci) => (
            <div key={ci} className="divide-y divide-gray-50">
              {col.map(f => (
                <div key={f.code} className="flex items-start gap-3 px-5 py-2.5 hover:bg-gray-50/70 transition-colors">
                  <span className="text-[10px] font-black text-orange-600 bg-orange-50 border border-orange-100 px-2 py-0.5 rounded-full whitespace-nowrap shrink-0">
                    {f.code}
                  </span>
                  <span className="text-xs text-gray-700 font-medium leading-snug">{f.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const NEW_TIME_SLOTS = ['9:00–9:50', '9:50–10:40', '10:40–10:45', '10:45–11:35', '11:35–12:25', '12:25–1:15', '1:15–2:05', '2:05–2:55', '2:55–3:00', '3:00–3:50', '3:50–4:40'];

function TimetableGrid2026({ data }: { data: NewSectionData }) {
  return <div className="space-y-6">
    <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full min-w-[1100px] border-collapse text-xs">
        <thead><tr className="bg-[#4338a0] text-white"><th className="w-28 px-4 py-3 text-left font-black uppercase tracking-wider">Day</th>{NEW_TIME_SLOTS.map(slot => <th key={slot} className="border-l border-white/20 px-2 py-3 text-center text-[10px] font-bold">{slot}</th>)}</tr></thead>
        <tbody>{Object.entries(data.schedule).map(([day, slots], dayIndex) => <tr key={day} className={dayIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'}>
          <th scope="row" className="whitespace-nowrap border-t border-gray-100 px-4 py-3 text-left text-[11px] font-extrabold uppercase tracking-wide text-primary">{day}</th>
          {slots.map((slot, index) => {
            const special = slot === 'BREAK' || slot === 'LUNCH';
            return <td key={`${day}-${index}`} className={`border-l border-t border-gray-100 px-1 py-2 text-center font-bold ${slot === 'LUNCH' ? 'bg-orange-50 text-orange-600' : slot === 'BREAK' ? 'bg-slate-100 text-slate-500' : subjectColor(slot)}`}>
              <span className={`inline-block rounded-lg border px-2 py-1 text-[10px] font-black ${special ? 'border-transparent bg-transparent' : subjectColor(slot)}`}>{slot}</span>
            </td>;
          })}
        </tr>)}</tbody>
      </table>
    </div>
    {data.saturdayNote && <p className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-600 shadow-sm">{data.saturdayNote}</p>}
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-5 py-3"><BookOpen className="h-4 w-4 text-primary" /><span className="text-xs font-black uppercase tracking-widest text-gray-700">Subject & Faculty</span></div>
      <div className="grid grid-cols-1 divide-y divide-gray-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0">{[data.faculty.slice(0, Math.ceil(data.faculty.length / 2)), data.faculty.slice(Math.ceil(data.faculty.length / 2))].map((column, columnIndex) => <div className="divide-y divide-gray-50" key={columnIndex}>{column.map(item => <div className="flex items-start gap-3 px-5 py-2.5" key={item.code}><span className="shrink-0 whitespace-nowrap rounded-full border border-orange-100 bg-orange-50 px-2 py-0.5 text-[10px] font-black text-orange-600">{item.code}</span><span className="text-xs font-medium leading-snug text-gray-700">{item.name}</span></div>)}</div>)}</div>
    </div>
  </div>;
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function TimetablePage() {
  const [activeBatch, setActiveBatch] = useState<string>('2025-2027')
  const [activeSem,   setActiveSem]   = useState<typeof semTabs[number]>('I Sem')
  const [activeSection, setActiveSection] = useState('Section A')
  const [isMounted, setIsMounted] = useState(false)
  const { role: userRole } = usePortalSession()
  const [userBatch, setUserBatch] = useState<string | null>(null)

  React.useEffect(() => {
    setIsMounted(true)
    if (typeof window !== 'undefined') {
      const batch = localStorage.getItem('bitm_user_batch')
      setUserBatch(batch)
      if (userRole === 'student' && batch) {
        setActiveBatch(batch)
      }
    }
  }, [userRole])

  const semData = semesters[activeSem]
  const sectionData = semData.sections?.[activeSection]
  const modernSectionData = semData.modernSections?.[activeSection]

  return (
    <div className="min-h-screen bg-background pb-20 font-sans">

      {/* Hero */}
      <section className="portal-masthead bg-[#4338a0] pt-24 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6"
          >
            <Clock className="h-4 w-4 text-orange-400" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">LMS Portal</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight"
          >
            Class <span className="text-orange-400">Time Table</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto text-sm md:text-base font-medium"
          >
            MCA Department — Ballari Institute of Technology & Management
          </motion.p>
        </div>
      </section>

      {/* Batch Controls */}
      <section className="container mx-auto px-4 max-w-5xl -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-5 md:p-6 flex flex-col gap-5">

          {/* Batch Row */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-2">Select Batch</span>
            <div className="flex bg-gray-100 p-1.5 rounded-2xl shadow-inner border border-gray-200/50 gap-1">
              {(isMounted && userRole === 'student'
                ? [userBatch || '2025-2027']
                : batches
              ).map(b => (
                <button
                  key={b}
                  onClick={() => { setActiveBatch(b); setActiveSection('Section A') }}
                  className={`flex-1 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 ${
                    activeBatch === b
                      ? 'bg-[#4338a0] text-white shadow-lg scale-[1.02]'
                      : 'text-gray-500 hover:text-gray-800 hover:bg-gray-200/50'
                  }`}
                >
                  {b === '2026-2028' ? '2026-28' : b}
                </button>
              ))}
            </div>
          </div>

          {/* Sem Row — only for 2025-27 */}
          {activeBatch === '2025-2027' && (
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-2">Select Semester</span>
              <div className="flex flex-wrap bg-gray-100 p-1.5 rounded-2xl shadow-inner border border-gray-200/50 gap-1">
                {semTabs.map(s => (
                  <button
                    key={s}
                    onClick={() => { setActiveSem(s); setActiveSection(Object.keys(semesters[s].sections ?? semesters[s].modernSections ?? {})[0] ?? 'Section A') }}
                    className={`flex-1 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 ${
                      activeSem === s
                        ? 'bg-orange-500 text-white shadow-lg scale-[1.02]'
                        : 'text-gray-500 hover:text-gray-800 hover:bg-gray-200/50'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 max-w-5xl mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBatch + activeSem + activeSection}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >

            {/* 2026-28 timetable */}
            {activeBatch === '2026-2028' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><div className="h-2 w-2 rounded-full bg-orange-500" /><span className="text-sm font-bold uppercase tracking-widest text-gray-500">Academic Year 2026–2027</span><span className="rounded-full border border-orange-100 bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-600">W.E.F 23/11/2026</span></div><div className="flex gap-1 rounded-xl border border-gray-200/50 bg-gray-100 p-1 shadow-inner">{(['Section A', 'Section B'] as const).map(sec => <button key={sec} onClick={() => setActiveSection(sec)} className={`rounded-lg px-5 py-1.5 text-xs font-bold transition-all ${activeSection === sec ? 'bg-[#4338a0] text-white shadow' : 'text-gray-500 hover:text-gray-800'}`}>{sec}</button>)}</div></div>
                <p className="rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3 text-sm text-blue-800">Room: {activeSection === 'Section A' ? 'LH 15' : 'LH 16'} · First year timetable</p>
                <TimetableGrid2026 data={timetable2026[activeSection]} />
              </div>
            )}

            {/* Other non-2025-27 batches */}
            {activeBatch !== '2025-2027' && activeBatch !== '2026-2028' && (
              <div className="py-24 flex flex-col items-center justify-center text-center bg-white/60 backdrop-blur-xl rounded-3xl border border-gray-200/50 shadow-sm">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-5 shadow-inner">
                  <FlaskConical className="w-9 h-9 text-gray-300" />
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-2">Coming Soon</h3>
                <p className="text-gray-500 font-medium max-w-xs px-6 leading-relaxed">
                  Time table for the {activeBatch} batch will be published here shortly.
                </p>
              </div>
            )}

            {/* 2025-27 — sem has no data yet */}
            {activeBatch === '2025-2027' && !semData.sections && !semData.modernSections && (
              <div className="py-24 flex flex-col items-center justify-center text-center bg-white/60 backdrop-blur-xl rounded-3xl border border-gray-200/50 shadow-sm">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-5 shadow-inner">
                  <Clock className="w-9 h-9 text-gray-300" />
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-2">Coming Soon</h3>
                <p className="text-gray-500 font-medium max-w-xs px-6 leading-relaxed">
                  {semData.label} time table will be added here shortly.
                </p>
              </div>
            )}

            {activeBatch === '2025-2027' && semData.modernSections && modernSectionData && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><div className="h-2 w-2 rounded-full bg-orange-500" /><span className="text-sm font-bold uppercase tracking-widest text-gray-500">{semData.label}</span><span className="rounded-full border border-orange-100 bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-600">{semData.info}</span></div><div className="flex gap-1 rounded-xl border border-gray-200/50 bg-gray-100 p-1 shadow-inner">{Object.keys(semData.modernSections).map(section => <button key={section} onClick={() => setActiveSection(section)} className={`rounded-lg px-5 py-1.5 text-xs font-bold transition-all ${activeSection === section ? 'bg-[#4338a0] text-white shadow' : 'text-gray-500 hover:text-gray-800'}`}>{section}</button>)}</div></div>
                <p className="rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3 text-sm text-blue-800">Room: {modernSectionData.room}</p>
                <TimetableGrid2026 data={modernSectionData} />
              </div>
            )}

            {/* 2025-27 — sem has data */}
            {activeBatch === '2025-2027' && semData.sections && (
              <div className="space-y-6">
                {/* Info bar */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-orange-500" />
                    <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">
                      {semData.label}
                    </span>
                    <span className="px-3 py-1 bg-orange-50 text-orange-600 text-xs font-extrabold rounded-full border border-orange-100">
                      {semData.info}
                    </span>
                  </div>

                  {/* Section toggle */}
                  <div className="flex bg-gray-100 p-1 rounded-xl shadow-inner border border-gray-200/50 gap-0.5">
                    {(['Section A', 'Section B'] as const).map(sec => (
                      <button
                        key={sec}
                        onClick={() => setActiveSection(sec)}
                        className={`px-5 py-1.5 rounded-lg font-bold text-xs transition-all duration-200 ${
                          activeSection === sec
                            ? 'bg-[#4338a0] text-white shadow'
                            : 'text-gray-500 hover:text-gray-800'
                        }`}
                      >
                        {sec}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Timetable */}
                {sectionData && <TimetableGrid data={sectionData} />}
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </section>

    </div>
  )
}
