"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function TestimonialsCard({
  items,
  onExplore,
}: {
  items: {
    id: number;
    title: string;
    description: string;
    image?: string;
    href?: string;
  }[];
  onExplore?: (item: any) => void;
}) {
  const [active, setActive] = useState(0);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + items.length) % items.length);
  };

  const isActive = (index: number) => index === active;

  return (
    <div className="relative w-full max-w-sm mx-auto h-64 font-sans px-4">
      <div className="relative h-full w-full">
        <AnimatePresence>
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{
                opacity: 0,
                scale: 0.9,
                z: -100,
                rotate: 0,
                y: 0,
              }}
              animate={{
                opacity: isActive(index) ? 1 : 0.4,
                scale: isActive(index) ? 1 : 0.9 - Math.abs(index - active) * 0.05,
                z: isActive(index) ? 0 : -100,
                rotate: isActive(index) ? 0 : (index % 2 === 0 ? 3 : -3),
                y: isActive(index) ? 0 : (index - active) * 10,
                zIndex: isActive(index) ? 50 : 40 - Math.abs(index - active),
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                z: -100,
                rotate: 0,
              }}
              transition={{
                duration: 0.4,
                ease: "easeInOut",
              }}
              className="absolute inset-0 origin-bottom flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#7c0014] to-red-950 p-6 shadow-2xl border border-white/10"
              style={{
                pointerEvents: isActive(index) ? "auto" : "none",
              }}
            >
              <div className="flex gap-4 items-start">
                {item.image && (
                  <div className="h-16 w-16 shrink-0 rounded-2xl overflow-hidden border-2 border-white/20 shadow-inner">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                )}
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/80 leading-relaxed font-medium line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>
              
              <div className="mt-4 flex justify-between items-center w-full">
                <button 
                  onClick={() => onExplore ? onExplore(item) : (item.href && (window.location.href = item.href))}
                  className="px-4 py-1.5 bg-orange-600 hover:bg-orange-500 text-white rounded-full text-xs font-bold tracking-wider transition-colors shadow-lg shadow-orange-600/20"
                >
                  Explore
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={handlePrev}
                    className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white backdrop-blur-sm transition-all border border-white/5"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white backdrop-blur-sm transition-all border border-white/5"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
