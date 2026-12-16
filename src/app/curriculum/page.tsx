'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Calendar, Award } from 'lucide-react'

export default function Curriculum() {
  return (
    <div className="portal-index min-h-screen px-4 sm:px-6 lg:px-8 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-900/20 via-black to-black">
      <div className="max-w-7xl mx-auto space-y-12">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            MCA <span className="text-orange-400">Curriculum</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A 2-year masters program designed to bridge the gap between academic theory and industry demands.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-background p-8 rounded-2xl border border-gray-200 hover:border-orange-500/50 transition-all duration-300 shadow-sm"
          >
            <BookOpen className="h-10 w-10 text-orange-400 mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Core Subjects</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span>Advanced Data Structures (Java)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span>Operating Systems Theory</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span>Database Management Systems</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span>Mathematics for Computer Science</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-background p-8 rounded-2xl border border-gray-200 hover:border-purple-500/50 transition-all duration-300 shadow-sm"
          >
            <Award className="h-10 w-10 text-purple-400 mb-6" />
            <h3 className="text-2xl font-bold text-white mb-4">Electives</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                <span>Cloud Computing (AWS)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                <span>Applied Machine Learning</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                <span>Full-Stack Web Development</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                <span>Network Security</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-background p-8 rounded-2xl border border-gray-200 hover:border-orange-500/50 transition-all duration-300 shadow-sm"
          >
            <Calendar className="h-10 w-10 text-orange-400 mb-6" />
            <h3 className="text-2xl font-bold text-white mb-4">Program Structure</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span>Semester 1: Foundation & Core</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span>Semester 2: Advanced Core & Labs</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span>Semester 3: Electives & Mini Project</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span>Semester 4: Major Industry Internship</span>
              </li>
            </ul>
          </motion.div>

          <a href="/curriculum/event-calendar" className="block">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-background p-8 rounded-2xl border border-gray-200 hover:border-green-500/50 transition-all duration-300 shadow-sm h-full"
            >
              <Calendar className="h-10 w-10 text-green-500 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Event Calendar</h3>
              <p className="text-gray-700">
                View the detailed academic calendar and important event dates for the 2024, 2025, and 2026 academic years.
              </p>
            </motion.div>
          </a>

        </div>
      </div>
    </div>
  )
}
