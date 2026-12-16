"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, GraduationCap, ChevronRight, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AdmissionPage() {
  return (
    <div className="min-h-screen bg-background pb-20 font-sans">
      {/* Hero Header */}
      <section className="portal-masthead bg-[#4338a0] pt-20 pb-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-4">
              <GraduationCap className="h-4 w-4 text-orange-400" />
              <span className="text-xs font-bold text-white uppercase tracking-widest">MCA Admissions 2025–26</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tight leading-tight">
              Admission <span className="text-orange-400">Enquiries</span>
            </h1>
            <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto font-medium px-4">
              Applications are open for the Master of Computer Applications (MCA) program at BITM. Contact our admission coordinators or visit the campus for complete guidance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Admission Note & Contacts Section */}
      <section className="container mx-auto px-4 max-w-4xl -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 p-6 md:p-10 space-y-8">
          {/* Important Note Banner */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-2xl border border-orange-200 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4338a0] animate-ping" />
              <h3 className="text-xs font-black text-primary uppercase tracking-widest">Admission Guidance Note</h3>
            </div>
            <p className="text-base md:text-lg font-black text-gray-900 leading-snug">
              For admissions, eligibility details, and application submission, please contact our faculty coordinators:
            </p>
            <p className="text-sm font-extrabold text-primary bg-white p-3.5 rounded-xl border border-orange-200">
              Dr. Hayath Ali: 8277595140, Mrs. Sharvani: 9008543330, Mrs. Shubhasree: 8884637522 or visit the campus for details.
            </p>
          </div>

          {/* Coordinators Contact Cards */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-gray-500 uppercase tracking-widest">Department Admission Coordinators</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Dr. Hayath Ali */}
              <div className="bg-gray-50/80 p-5 rounded-2xl border border-gray-200 flex flex-col justify-between gap-4 hover:border-orange-300 transition-colors">
                <div>
                  <h4 className="font-extrabold text-base text-gray-900">Dr. Hayath Ali</h4>
                  <p className="text-xs text-gray-500 font-medium">Faculty Admission Coordinator</p>
                </div>
                <a
                  href="tel:8277595140"
                  className="w-full py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-black flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4" /> Call 8277595140
                </a>
              </div>

              {/* Mrs. Sharvani */}
              <div className="bg-gray-50/80 p-5 rounded-2xl border border-gray-200 flex flex-col justify-between gap-4 hover:border-orange-300 transition-colors">
                <div>
                  <h4 className="font-extrabold text-base text-gray-900">Mrs. Sharvani</h4>
                  <p className="text-xs text-gray-500 font-medium">Faculty Admission Coordinator</p>
                </div>
                <a
                  href="tel:9008543330"
                  className="w-full py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-black flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4" /> Call 9008543330
                </a>
              </div>

              {/* Mrs. Shubhasree */}
              <div className="bg-gray-50/80 p-5 rounded-2xl border border-gray-200 flex flex-col justify-between gap-4 hover:border-orange-300 transition-colors">
                <div>
                  <h4 className="font-extrabold text-base text-gray-900">Mrs. Shubhasree</h4>
                  <p className="text-xs text-gray-500 font-medium">Faculty Admission Coordinator</p>
                </div>
                <a
                  href="tel:8884637522"
                  className="w-full py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-black flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4" /> Call 8884637522
                </a>
              </div>
            </div>
          </div>

          {/* Campus Location Card */}
          <div className="bg-amber-500/10 p-6 rounded-2xl border border-amber-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <h4 className="font-black text-base text-gray-900 uppercase">Campus Visit & Admissions Cell</h4>
                <p className="text-xs text-gray-600 font-medium mt-0.5">
                  Ballari Institute of Technology and Management (BITM), JNEC Campus, Sanjay Gandhi Nagar, Ballari, Karnataka – 583104.
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="px-5 py-3 bg-[#4338a0] text-white text-xs font-black rounded-xl hover:bg-[#202459] transition-colors shrink-0 uppercase tracking-wider text-center"
            >
              Return Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
