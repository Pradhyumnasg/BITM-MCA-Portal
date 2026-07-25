"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { motion } from "framer-motion"

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <div className="w-14 h-7 rounded-full bg-white/10 border border-white/20" />
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative w-14 h-7 rounded-full transition-all duration-500 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 border border-white/20"
      style={{
        background: isDark
          ? "linear-gradient(135deg, #1e1b4b, #312e81)"
          : "linear-gradient(135deg, #fef3c7, #fde68a)",
      }}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {/* Sliding circle */}
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-[2px] w-[22px] h-[22px] rounded-full shadow-md flex items-center justify-center"
        style={{
          left: isDark ? "calc(100% - 24px)" : "2px",
          background: isDark ? "#1e1b4b" : "#f59e0b",
          boxShadow: isDark
            ? "0 0 12px rgba(129, 140, 248, 0.5)"
            : "0 0 12px rgba(245, 158, 11, 0.5)",
        }}
      >
        {isDark ? (
          <Moon className="h-3 w-3 text-indigo-300" />
        ) : (
          <Sun className="h-3 w-3 text-amber-100" />
        )}
      </motion.div>
    </button>
  )
}
