'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Users, Building, Laptop } from 'lucide-react'

export default function Placement() {
  const stats = [
    { label: "Highest Package", value: "24 LPA", icon: <TrendingUp className="h-6 w-6 text-green-400" /> },
    { label: "Average Package", value: "8.5 LPA", icon: <Laptop className="h-6 w-6 text-orange-400" /> },
    { label: "Placement Rate", value: "95%", icon: <Users className="h-6 w-6 text-purple-400" /> },
    { label: "Recruiting Partners", value: "50+", icon: <Building className="h-6 w-6 text-amber-400" /> },
  ]

  const records = [
    { name: "Rahul Deshmukh", company: "Amazon", role: "SDE-1", package: "24 LPA" },
    { name: "Sneha Patil", company: "Microsoft", role: "Software Engineer", package: "22 LPA" },
    { name: "Vikram Singh", company: "Google", role: "Cloud Engineer", package: "20 LPA" },
    { name: "Ananya Rao", company: "Atlassian", role: "Backend Developer", package: "18 LPA" },
    { name: "Karan Johar", company: "TCS Digital", role: "System Analyst", package: "10 LPA" },
    { name: "Priya Sharma", company: "Infosys", role: "Specialist Programmer", package: "9.5 LPA" },
  ]

  return (
    <div className="min-h-screen bg-black pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Placement <span className="text-green-400">Records</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Our students consistently secure top-tier opportunities at top global technology firms.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="bg-[#FFE5B4] border border-gray-200 p-6 rounded-2xl text-center shadow-sm"
            >
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-[#FFE5B4] rounded-full">{stat.icon}</div>
              </div>
              <h4 className="text-3xl font-extrabold text-white mb-1">{stat.value}</h4>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Top Placements Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-[#FFE5B4] rounded-2xl overflow-hidden border border-gray-200 pb-10 shadow-sm"
        >
          <div className="px-6 py-5 border-b border-gray-200 bg-[#FFE5B4]">
            <h3 className="text-xl font-bold text-gray-900">Recent Top Placements</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-700">
              <thead className="text-xs uppercase bg-[#FFE5B4] text-gray-500">
                <tr>
                  <th scope="col" className="px-6 py-4">Student Name</th>
                  <th scope="col" className="px-6 py-4">Company</th>
                  <th scope="col" className="px-6 py-4">Role</th>
                  <th scope="col" className="px-6 py-4 text-right">Package</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-[#FFE5B4]/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{record.name}</td>
                    <td className="px-6 py-4 text-orange-400">{record.company}</td>
                    <td className="px-6 py-4">{record.role}</td>
                    <td className="px-6 py-4 text-right font-medium text-green-400">{record.package}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

      </div>
    </div>
  )
}
