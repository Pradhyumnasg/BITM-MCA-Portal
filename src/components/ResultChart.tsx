"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface ChartDataItem {
  name: string;
  fullName: string;
  marks: number;
  maxMark?: number;
}

export default function ResultChart({
  chartData,
  maxDomain = 100,
}: {
  chartData: ChartDataItem[];
  maxDomain?: number;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Filter out any entries where marks is not a valid number
  const validData = (chartData || []).filter(
    (item) => item && typeof item.marks === "number" && !isNaN(item.marks)
  );

  if (!validData || validData.length === 0) {
    return (
      <div className="w-full h-[280px] flex items-center justify-center bg-gray-50/80 rounded-2xl border border-gray-200/60 p-6 text-center">
        <div className="flex flex-col items-center gap-2">
          <span className="text-3xl">📊</span>
          <span className="text-gray-500 font-extrabold text-sm">No marks announced for this semester yet.</span>
        </div>
      </div>
    );
  }

  // Y-axis grid ticks
  const gridTicks = maxDomain === 200 ? [0, 50, 100, 150, 200] : [0, 25, 50, 75, 100];

  return (
    <div className="w-full bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 flex flex-col justify-between relative select-none">
      {/* Subject Hover Detail Banner */}
      <div className="min-h-[44px] mb-3 px-3.5 py-2 bg-gray-50 rounded-xl border border-gray-200/70 flex items-center justify-between transition-all">
        {hoveredIdx !== null && validData[hoveredIdx] ? (
          <>
            <span className="text-xs font-black text-gray-800 truncate pr-2 uppercase">
              {validData[hoveredIdx].fullName}
            </span>
            <span className="text-xs font-black text-[#7c0014] bg-red-50 border border-red-100 px-2.5 py-0.5 rounded-full shrink-0">
              {validData[hoveredIdx].marks} / {validData[hoveredIdx].maxMark ?? maxDomain} marks
            </span>
          </>
        ) : (
          <span className="text-[11px] font-bold text-gray-400 italic">
            Hover over any bar to view full subject details & exact score
          </span>
        )}
      </div>

      {/* Main Bar Chart Container */}
      <div className="relative w-full h-[230px] flex items-end pt-6 pb-6 px-1 sm:px-3">
        {/* Background Y-Axis Grid Lines */}
        <div className="absolute inset-x-1 sm:inset-x-3 top-6 bottom-6 flex flex-col justify-between pointer-events-none">
          {gridTicks.slice().reverse().map((tick) => (
            <div key={tick} className="w-full flex items-center gap-2">
              <span className="text-[10px] font-black text-gray-300 w-6 text-right shrink-0">{tick}</span>
              <div className="w-full h-[1px] bg-gray-100" />
            </div>
          ))}
        </div>

        {/* Bars Grid */}
        <div className="relative z-10 w-full h-full flex items-end justify-around pl-7 gap-1.5 sm:gap-3">
          {validData.map((item, idx) => {
            const itemMax = item.maxMark ?? maxDomain;
            const heightPct = Math.min(100, Math.max(0, (item.marks / itemMax) * 100));
            const isHovered = hoveredIdx === idx;

            // Performance Color Rules:
            // Green: High marks (>=85%)
            // Orange: Average marks (60-84%)
            // Red: Needs Improvement (<60%)
            const barBg =
              heightPct >= 85
                ? "bg-emerald-500 hover:bg-emerald-600"
                : heightPct >= 60
                ? "bg-orange-500 hover:bg-orange-600"
                : "bg-red-500 hover:bg-red-600";

            const textColor =
              heightPct >= 85
                ? "text-emerald-700"
                : heightPct >= 60
                ? "text-orange-600"
                : "text-red-600";

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative flex-1 flex flex-col items-center h-full justify-end group cursor-pointer"
              >
                {/* Top Score Number Label */}
                <span
                  className={`text-[11px] font-black mb-1 transition-all ${
                    isHovered ? textColor + " scale-110" : "text-gray-700"
                  }`}
                >
                  {item.marks}
                </span>

                {/* Vertical Bar Container */}
                <div className="w-full max-w-[42px] bg-gray-100 rounded-t-xl h-full flex items-end overflow-hidden p-0.5 shadow-inner">
                  <motion.div
                    initial={{ height: "0%" }}
                    animate={{ height: `${heightPct}%` }}
                    transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.04 }}
                    className={`w-full rounded-t-lg ${barBg} transition-all duration-200 ${
                      isHovered ? "shadow-md scale-x-105" : ""
                    }`}
                  />
                </div>

                {/* Subject Acronym Label */}
                <span
                  className={`text-[10px] font-extrabold tracking-wider uppercase mt-2 transition-colors truncate max-w-full px-0.5 ${
                    isHovered ? "text-[#7c0014]" : "text-gray-500"
                  }`}
                >
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend Footer */}
      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-[10px] font-bold text-gray-500 uppercase tracking-wider px-2 flex-wrap gap-2">
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> ≥85% High Marks
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-orange-500" /> 60–84% Average
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-red-500" /> &lt;60% Needs Improvement
          </span>
        </div>
        <span>Max Scale: {maxDomain}</span>
      </div>
    </div>
  );
}
