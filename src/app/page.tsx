"use client";

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion"
import { ArrowRight, ChevronRight, Users, BookOpen, Trophy, Globe, Zap, Code2, Database, Brain, Phone, MapPin, X, Sparkles, Rocket, Utensils } from "lucide-react"
import gsap from "gsap"

const CREAM   = "#FFE5B4"
const CRIMSON = "#7c0014"
const AMBER   = "#f59e0b"

const STATS = [
  { val: "12:1", label: "Student-Faculty Ratio", icon: Users },
  { val: "100+", label: "Live Projects Built",   icon: Code2 },
  { val: "3",    label: "Active Batches",          icon: BookOpen },
  { val: "273",  label: "Students Enrolled",       icon: Globe },
]

const PILLARS = [
  { icon: Brain,    title: "Machine Learning & AI",   desc: "Deep learning, computer vision & intelligent systems.",       accent: "#7c0014" },
  { icon: Database, title: "Data Science & Analytics", desc: "Statistical analysis, data mining & business intelligence.",  accent: "#b45309" },
  { icon: Code2,    title: "Software Engineering",     desc: "Full-stack, cloud computing & agile methodologies.",          accent: "#92400e" },
  { icon: Zap,      title: "Research & Innovation",    desc: "Active publications, patents & industry collaborations.",     accent: "#78350f" },
]

const EVENTS = [
  { name: "TechKriti", desc: "Annual Technical Symposium", icon: Zap, isMenuTrigger: true },
  { name: "Codex", desc: "Coding Championship", icon: Code2, href: "/events/codex" },
  { name: "Pratibimba", desc: "Cultural Extravaganza", icon: Sparkles, href: "/events/pratibimba" },
  { name: "Nirvana", desc: "Innovation Showcase", icon: Rocket, href: "/events/nirvana" },
  { name: "Kridaashakti", desc: "Annual Sports Meet", icon: Trophy, href: "/events/kridaashakti" },
  { name: "Food Fiesta", desc: "Kala vaibhava", icon: Utensils, href: "/events/food-fiesta" },
  { name: "Samvid", desc: "Technical Forum & Workshops", icon: BookOpen, href: "/events/samvid" },
]

/* ─── STATIC particle config (no Math.random at render time → fixes hydration) ─── */
const PARTICLE_CONFIG = [
  { size:2.8, left:5,  top:12, color:"#7c0014", opacity:0.18, dy:-70, dx:-18, dur:8,  delay:0 },
  { size:1.5, left:18, top:35, color:"#f59e0b", opacity:0.22, dy:-55, dx: 12, dur:6,  delay:1.2 },
  { size:3.2, left:28, top:60, color:"#c8102e", opacity:0.15, dy:-90, dx: -8, dur:9,  delay:0.5 },
  { size:1.8, left:40, top:20, color:"#fbbf24", opacity:0.20, dy:-45, dx: 20, dur:7,  delay:2.1 },
  { size:2.5, left:52, top:75, color:"#7c0014", opacity:0.12, dy:-80, dx:-15, dur:10, delay:0.8 },
  { size:1.2, left:63, top:45, color:"#d97706", opacity:0.25, dy:-60, dx: 10, dur:6,  delay:1.8 },
  { size:3.5, left:72, top:10, color:"#c8102e", opacity:0.10, dy:-95, dx: -5, dur:11, delay:0.3 },
  { size:2.0, left:81, top:55, color:"#f59e0b", opacity:0.18, dy:-50, dx: 22, dur:8,  delay:2.5 },
  { size:1.6, left:90, top:30, color:"#7c0014", opacity:0.22, dy:-65, dx:-10, dur:7,  delay:1.0 },
  { size:2.9, left:10, top:80, color:"#fbbf24", opacity:0.14, dy:-40, dx: 16, dur:9,  delay:3.2 },
  { size:1.4, left:23, top:90, color:"#c8102e", opacity:0.20, dy:-72, dx: -20, dur:6, delay:0.7 },
  { size:2.2, left:35, top:5,  color:"#d97706", opacity:0.16, dy:-85, dx:  8, dur:10, delay:1.5 },
  { size:3.0, left:47, top:48, color:"#7c0014", opacity:0.12, dy:-58, dx: -12, dur:8, delay:2.8 },
  { size:1.9, left:58, top:88, color:"#f59e0b", opacity:0.24, dy:-42, dx:  18, dur:7, delay:0.4 },
  { size:2.4, left:69, top:68, color:"#c8102e", opacity:0.15, dy:-76, dx: -6,  dur:9, delay:1.9 },
  { size:1.1, left:78, top:25, color:"#fbbf24", opacity:0.28, dy:-62, dx:  14, dur:6, delay:3.5 },
  { size:2.7, left:88, top:72, color:"#7c0014", opacity:0.13, dy:-88, dx: -16, dur:11,delay:0.9 },
  { size:1.7, left:95, top:42, color:"#d97706", opacity:0.20, dy:-48, dx:  10, dur:7, delay:2.2 },
  { size:3.1, left:14, top:52, color:"#c8102e", opacity:0.11, dy:-92, dx:  -4, dur:10,delay:1.3 },
  { size:2.1, left:44, top:15, color:"#f59e0b", opacity:0.22, dy:-54, dx:  20, dur:8, delay:0.6 },
  { size:1.3, left:56, top:38, color:"#7c0014", opacity:0.19, dy:-67, dx: -14, dur:6, delay:3.0 },
  { size:2.6, left:66, top:82, color:"#fbbf24", opacity:0.16, dy:-43, dx:  12, dur:9, delay:1.6 },
  { size:1.8, left:76, top:18, color:"#d97706", opacity:0.23, dy:-79, dx:  -8, dur:7, delay:2.4 },
  { size:3.3, left:86, top:62, color:"#c8102e", opacity:0.10, dy:-86, dx:  16, dur:12,delay:0.2 },
]

/* ─── Particle Field ─────────────────────────────────────────── */
function ParticleField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
      {PARTICLE_CONFIG.map((p, i) => (
        <motion.div key={i} className="absolute rounded-full"
          style={{
            width:   p.size,
            height:  p.size,
            left:    `${p.left}%`,
            top:     `${p.top}%`,
            background: p.color,
            opacity: p.opacity,
          }}
          animate={{
            y:       [0, p.dy, 0],
            x:       [0, p.dx, 0],
            opacity: [p.opacity * 0.3, p.opacity * 1.5, p.opacity * 0.3],
          }}
          transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
        />
      ))}
    </div>
  )
}

/* ─── CountUp ────────────────────────────────────────────────── */
function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref  = useRef<HTMLDivElement>(null)
  const done = useRef(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true
        let start = 0
        const step = (ts: number) => {
          if (!start) start = ts
          const p = Math.min((ts - start) / 1800, 1)
          setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target))
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])
  return <div ref={ref}>{count}{suffix}</div>
}

/* ═══════════════════════════════════════════════════════════════ */
export default function Home() {
  const containerRef = useRef<HTMLElement | null>(null)
  const textRef      = useRef<HTMLHeadingElement | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [mounted, setMounted]   = useState(false)
  const [showAdmissionModal, setShowAdmissionModal] = useState(false)

  const { scrollYProgress } = useScroll()
  const smooth      = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  const heroY       = useTransform(smooth, [0, 0.3], ["0%", "22%"])
  const heroOpacity = useTransform(smooth, [0, 0.28], [1, 0])

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    const h = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY })
    window.addEventListener("mousemove", h)
    return () => window.removeEventListener("mousemove", h)
  }, [])

  useEffect(() => {
    if (!textRef.current) return
    const words = textRef.current.querySelectorAll(".gsap-word")
    gsap.fromTo(words,
      { y: 110, opacity: 0, filter: "blur(14px)", scale: 0.88 },
      { y: 0, opacity: 1, filter: "blur(0px)", scale: 1,
        duration: 1.3, stagger: 0.09, ease: "power4.out", delay: 0.25 }
    )
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: CREAM, color: "#1a0008" }}>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] z-[100] origin-left"
        style={{ scaleX: smooth, background: `linear-gradient(90deg,${CRIMSON},${AMBER},${CRIMSON})` }}
      />

      {/* Cursor glow — only after mount to avoid SSR mismatch */}
      {mounted && (
        <motion.div
          className="fixed pointer-events-none z-[99] w-[400px] h-[400px] rounded-full hidden md:block"
          style={{
            background: `radial-gradient(circle, rgba(124,0,20,0.07) 0%, transparent 65%)`,
            x: mousePos.x - 200, y: mousePos.y - 200,
          }}
          transition={{ type: "spring", stiffness: 180, damping: 28 }}
        />
      )}

      {/* ═══ HERO ════════════════════════════════════════ */}
      <section
        ref={containerRef}
        className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
        style={{
          background: `radial-gradient(ellipse 130% 80% at 50% -10%, #fff6dc 0%, ${CREAM} 55%, #ffd06a 100%)`,
        }}
      >
        <ParticleField />

        {/* Warm radial glows */}
        <div className="absolute -top-[15%] -left-[10%] w-[60vw] h-[60vw] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, rgba(124,0,20,0.09) 0%, transparent 65%)`, filter: "blur(90px)" }} />
        <div className="absolute -bottom-[10%] -right-[10%] w-[55vw] h-[55vw] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, rgba(245,158,11,0.17) 0%, transparent 65%)`, filter: "blur(110px)" }} />
        <div className="absolute top-[35%] right-[12%] w-[30vw] h-[30vw] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, rgba(200,16,46,0.06) 0%, transparent 70%)`, filter: "blur(60px)" }} />

        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(124,0,20,0.35) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(124,0,20,0.35) 1px, transparent 1px)`,
            backgroundSize: "70px 70px",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 72%)",
            maskImage: "radial-gradient(ellipse at center, black 20%, transparent 72%)",
          }}
        />

        {/* Cinematic diagonal light rays */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden style={{ opacity: 0.22 }}>
          {[
            { left: "28%", w: "3px",   color: "rgba(124,0,20,0.7)",  blur: 35, rot: -24 },
            { left: "55%", w: "1.5px", color: "rgba(245,158,11,0.5)", blur: 22, rot: -24 },
            { left: "72%", w: "1px",   color: "rgba(124,0,20,0.35)",  blur: 18, rot: -24 },
          ].map((r, i) => (
            <div key={i} style={{
              position: "absolute", top: "-25%", left: r.left,
              width: r.w, height: "150%",
              background: `linear-gradient(to bottom, transparent, ${r.color}, transparent)`,
              transform: `rotate(${r.rot}deg) translateX(-50%)`,
              filter: `blur(${r.blur}px)`,
            }} />
          ))}
        </div>

        {/* Floating warm orbs */}
        <motion.div className="absolute rounded-full pointer-events-none"
          style={{ top: "14%", left: "7%", width: 160, height: 160,
            background: `radial-gradient(circle, rgba(124,0,20,0.06) 0%, transparent 70%)`, filter: "blur(45px)" }}
          animate={{ y: [0, -28, 0], x: [0, 14, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div className="absolute rounded-full pointer-events-none"
          style={{ top: "62%", left: "79%", width: 220, height: 220,
            background: `radial-gradient(circle, rgba(245,158,11,0.09) 0%, transparent 70%)`, filter: "blur(50px)" }}
          animate={{ y: [0, -22, 0], x: [0, -14, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Hero content */}
        <motion.div
          className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-32 sm:py-40 md:py-48 flex flex-col items-center text-center"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16,1,0.3,1], delay: 0.1 }}
            className="mb-8 md:mb-10"
          >
            <span className="inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-2 sm:py-2.5 text-[10px] sm:text-[11px] font-black tracking-[0.2em] sm:tracking-[0.25em] uppercase rounded-full"
              style={{ color: CRIMSON, border: `1px solid rgba(124,0,20,0.2)`, background: "rgba(124,0,20,0.06)" }}>
              <motion.span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full flex-shrink-0" style={{ background: CRIMSON }}
                animate={{ opacity: [1, 0.3, 1], scale: [1, 1.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="hidden sm:inline">BITM · MCA Department · Est. 1997</span>
              <span className="sm:hidden">BITM MCA · Est. 1997</span>
            </span>
          </motion.div>

          {/* GSAP headline */}
          <h1 ref={textRef} className="flex flex-wrap justify-center items-center gap-x-3 sm:gap-x-4 md:gap-x-5 mb-6 md:mb-8 overflow-visible w-full max-w-6xl mx-auto">
            {[
              { word: "Where",      gradient: false },
              { word: "Innovation", gradient: true },
              { word: "Meets",      gradient: false },
              { word: "Excellence", gradient: false },
            ].map((item, wi) => (
              <span key={wi} className="inline-block overflow-hidden pb-1 sm:pb-2">
                <span
                  className="gsap-word inline-block font-black tracking-[-0.03em] leading-tight"
                  style={{
                    fontSize:  "clamp(1.75rem, 6.2vw, 5.8rem)",
                    color:     item.gradient ? "transparent" : "#1a0008",
                    background: item.gradient
                      ? `linear-gradient(135deg, ${CRIMSON} 0%, #c8102e 45%, ${AMBER} 100%)`
                      : undefined,
                    WebkitBackgroundClip: item.gradient ? "text" : undefined,
                    WebkitTextFillColor:  item.gradient ? "transparent" : undefined,
                  }}
                >
                  {item.word}
                </span>
              </span>
            ))}
          </h1>

          {/* Sub text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16,1,0.3,1], delay: 0.5 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl mb-10 md:mb-14 max-w-xs sm:max-w-xl md:max-w-2xl mx-auto font-medium leading-[1.75]"
            style={{ color: "rgba(26,0,8,0.55)" }}
          >
            Join the Department of Master of Computer Applications at BITM, Ballari —
            driven by research, industry collaboration, and experiential learning.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16,1,0.3,1], delay: 0.65 }}
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto"
          >
            <Link href="/about"
              className="group relative w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base text-white overflow-hidden flex items-center justify-center gap-2 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.97]"
              style={{
                background: `linear-gradient(135deg, ${CRIMSON} 0%, #c8102e 100%)`,
                boxShadow: `0 0 40px rgba(124,0,20,0.3), 0 6px 24px rgba(124,0,20,0.22), inset 0 1px 0 rgba(255,255,255,0.15)`,
              }}
            >
              <span className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-700 skew-x-[-20deg]" />
              <span className="relative">Explore Department</span>
              <ArrowRight className="relative h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Tags */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
            className="flex flex-wrap justify-center gap-2.5 mt-10 md:mt-14"
          >
            {["AI/ML", "Data Science", "Cloud Computing", "Full-Stack Dev", "Research"].map(tag => (
              <span key={tag}
                className="text-xs sm:text-sm font-black tracking-wider rounded-full px-3.5 sm:px-4.5 py-1.5 cursor-default shadow-xs"
                style={{ color: CRIMSON, border: "1px solid rgba(124,0,20,0.22)", background: "rgba(124,0,20,0.06)" }}
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
          className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none"
        >
          <span className="text-[9px] sm:text-[10px] font-black tracking-[0.3em] uppercase" style={{ color: CRIMSON }}>Scroll</span>
          <div className="w-[1px] h-10 sm:h-14 relative overflow-hidden" style={{ background: "linear-gradient(to bottom, rgba(124,0,20,0.4), transparent)" }}>
            <motion.div className="absolute top-0 w-full rounded-full"
              style={{ height: "40%", background: CRIMSON }}
              animate={{ y: ["0%", "150%", "0%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </section>

      {/* ═══ TICKER ══════════════════════════════════════ */}
      <section className="relative py-4 sm:py-5 overflow-hidden border-y"
        style={{ background: `rgba(124,0,20,0.06)`, borderColor: "rgba(124,0,20,0.15)" }}>
        <motion.div className="flex gap-10 sm:gap-14 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
          {[...Array(2)].map((_, o) => (
            <div key={o} className="flex gap-10 sm:gap-14 items-center shrink-0">
              {["BITM MCA","·","Est. 1997","·","Ballari, Karnataka","·","VTU Affiliated","·","NAAC Accredited","·","NBA Accredited","·"].map((item, i) => (
                <span key={i} className="text-xs sm:text-sm font-black tracking-[0.2em] uppercase"
                  style={{ color: item === "·" ? AMBER : CRIMSON }}>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </section>

      {/* ═══ STATS ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-20 md:py-28" style={{ background: `linear-gradient(to bottom, ${CREAM}, #fff8e8)` }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {STATS.map((stat, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative group rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 overflow-hidden border transition-all duration-500"
                style={{ background: "rgba(255,255,255,0.6)", borderColor: "rgba(124,0,20,0.08)",
                  boxShadow: "0 4px 20px rgba(124,0,20,0.04)", backdropFilter: "blur(10px)" }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at 50% 0%, rgba(124,0,20,0.06) 0%, transparent 70%)` }} />
                <stat.icon className="h-4 w-4 sm:h-5 sm:w-5 mb-3 sm:mb-4" style={{ color: CRIMSON, opacity: 0.7 }} />
                <div className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-1.5 sm:mb-2" style={{ color: CRIMSON }}>
                  {stat.val.includes("%") ? <CountUp target={parseInt(stat.val)} suffix="%" />
                    : stat.val.includes(":") ? stat.val
                    : <CountUp target={parseInt(stat.val)} />}
                </div>
                <div className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.12em]" style={{ color: "rgba(26,0,8,0.4)" }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SPECIALIZATIONS ═════════════════════════════ */}
      <section className="py-16 sm:py-20 md:py-28" style={{ background: "#fff8e8" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 sm:mb-12 md:mb-16">
            <span className="text-[10px] sm:text-[11px] font-black tracking-[0.25em] uppercase block mb-3 sm:mb-4" style={{ color: CRIMSON }}>What We Teach</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight" style={{ color: "#1a0008" }}>
              Specializations built<br /><span style={{ color: "rgba(26,0,8,0.28)" }}>for tomorrow.</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {PILLARS.map((p, i) => (
              <Link key={i} href="/curriculum/syllabus" className="block group/card">
                <motion.div
                  initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group relative rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 overflow-hidden border transition-all duration-500 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
                  style={{ background: "rgba(255,255,255,0.65)", borderColor: "rgba(124,0,20,0.08)",
                    boxShadow: "0 4px 20px rgba(124,0,20,0.04)", backdropFilter: "blur(12px)" }}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ background: `radial-gradient(circle at 0% 50%, rgba(124,0,20,0.05) 0%, transparent 70%)` }} />
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center mb-4 sm:mb-6 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: "rgba(124,0,20,0.08)", border: "1px solid rgba(124,0,20,0.12)" }}>
                    <p.icon className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: p.accent }} />
                  </div>
                  <h3 className="text-base sm:text-lg font-black mb-2 sm:mb-3 group-hover/card:text-[#7c0014] transition-colors" style={{ color: "#1a0008" }}>{p.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "rgba(26,0,8,0.5)" }}>{p.desc}</p>
                  <div className="mt-4 sm:mt-6 flex items-center gap-1 text-[10px] sm:text-[11px] font-black group-hover/card:translate-x-1.5 transition-transform" style={{ color: CRIMSON }}>
                    EXPLORE <ChevronRight className="h-3 w-3" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MARQUEE DIVIDER ═════════════════════════════ */}
      <div className="py-7 sm:py-9 overflow-hidden border-y"
        style={{ background: `rgba(124,0,20,0.06)`, borderColor: "rgba(124,0,20,0.15)" }}>
        <motion.div className="flex gap-10 sm:gap-14 whitespace-nowrap"
          animate={{ x: ["-50%", "0%"] }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }}>
          {[...Array(2)].map((_, j) => (
            <div key={j} className="flex items-center gap-10 sm:gap-14 shrink-0">
              {["Machine Learning","·","Cloud Computing","·","Data Science","·","Deep Learning","·","Mobile Apps","·","Cybersecurity","·"].map((t, k) => (
                <span key={k} className="text-lg sm:text-2xl md:text-3xl font-black uppercase tracking-wider"
                  style={{ color: t === "·" ? AMBER : CRIMSON }}>
                  {t}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* ═══ EVENTS ══════════════════════════════════════ */}
      <section className="py-16 sm:py-20 md:py-28" style={{ background: `linear-gradient(to bottom, #fff8e8, ${CREAM})` }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
            <div>
              <span className="text-[10px] sm:text-[11px] font-black tracking-[0.25em] uppercase block mb-3 sm:mb-4" style={{ color: CRIMSON }}>Campus Life</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight" style={{ color: "#1a0008" }}>Events & Forums</h2>
            </div>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-events-menu'))}
              className="flex items-center gap-2 text-xs sm:text-sm font-bold self-start sm:self-auto hover:text-[#7c0014] transition-colors group"
              style={{ color: "rgba(124,0,20,0.65)" }}
            >
              View All <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {EVENTS.map((ev, i) => {
              const cardContent = (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="group relative rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-7 border overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-1 cursor-pointer h-full flex flex-col justify-between"
                  style={{
                    background: "rgba(255,255,255,0.65)",
                    borderColor: "rgba(124,0,20,0.08)",
                    boxShadow: "0 4px 20px rgba(124,0,20,0.04)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: "radial-gradient(circle at 50% 100%, rgba(124,0,20,0.08) 0%, transparent 70%)",
                    }}
                  />
                  <div>
                    <div
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                      style={{ background: "rgba(124,0,20,0.08)", border: "1px solid rgba(124,0,20,0.14)" }}
                    >
                      <ev.icon className="h-5 w-5" style={{ color: CRIMSON }} />
                    </div>
                    <h3 className="font-black text-sm sm:text-base md:text-lg mb-1 group-hover:text-[#7c0014] transition-colors" style={{ color: "#1a0008" }}>
                      {ev.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs md:text-sm" style={{ color: "rgba(26,0,8,0.5)" }}>
                      {ev.desc}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-[10px] sm:text-[11px] font-black group-hover:translate-x-1 transition-transform" style={{ color: CRIMSON }}>
                    EXPLORE <ChevronRight className="h-3 w-3" />
                  </div>
                </motion.div>
              );

              if (ev.isMenuTrigger) {
                return (
                  <button
                    key={i}
                    onClick={() => window.dispatchEvent(new CustomEvent('open-events-menu'))}
                    className="text-left w-full h-full block"
                  >
                    {cardContent}
                  </button>
                );
              }

              return (
                <Link key={i} href={ev.href || "#"} className="block h-full">
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ FINAL CTA ════════════════════════════════════ */}
      <section className="py-24 sm:py-28 md:py-36 relative overflow-hidden" style={{ background: CREAM }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 80% 60% at 50% 50%, rgba(124,0,20,0.10) 0%, transparent 70%)` }} />
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden style={{ opacity: 0.22 }}>
          {[20, 50, 75].map((left, i) => (
            <div key={i} style={{
              position: "absolute", top: "-30%", left: `${left}%`,
              width: i === 1 ? "3px" : "1.5px", height: "160%",
              background: `linear-gradient(to bottom, transparent, rgba(124,0,20,${i===1?0.45:0.22}), transparent)`,
              transform: "rotate(-20deg) translateX(-50%)", filter: "blur(26px)",
            }} />
          ))}
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <span className="text-[10px] sm:text-[11px] font-black tracking-[0.25em] uppercase block mb-6 sm:mb-8" style={{ color: CRIMSON }}>Join Us</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-5 sm:mb-6 leading-tight" style={{ color: "#1a0008" }}>
              Ready to shape<br />
              <span style={{ background: `linear-gradient(135deg, ${CRIMSON} 0%, #c8102e 50%, ${AMBER} 100%)`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>the future?</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg mb-10 sm:mb-12 font-medium max-w-xs sm:max-w-xl mx-auto" style={{ color: "rgba(26,0,8,0.45)" }}>
              Applications are open. Be part of a program that transforms careers and fuels innovation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/curriculum/admission"
                onClick={() => setShowAdmissionModal(true)}
                className="group relative w-full sm:w-auto px-8 sm:px-12 py-3.5 sm:py-4 rounded-full font-black text-sm sm:text-base text-white overflow-hidden flex items-center justify-center gap-2 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.97]"
                style={{ background: `linear-gradient(135deg, ${CRIMSON} 0%, #c8102e 100%)`,
                  boxShadow: `0 0 50px rgba(124,0,20,0.28), 0 8px 28px rgba(124,0,20,0.20), inset 0 1px 0 rgba(255,255,255,0.15)` }}
              >
                <span className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-700 skew-x-[-20deg]" />
                <span className="relative">Apply for Admission</span>
                <ArrowRight className="relative h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/about"
                className="w-full sm:w-auto px-8 sm:px-12 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base text-center transition-all duration-300"
                style={{ color: CRIMSON, border: `2px solid rgba(124,0,20,0.2)`, background: "rgba(124,0,20,0.04)" }}
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Admission Enquiry & Contact Note Modal */}
      <AnimatePresence>
        {showAdmissionModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setShowAdmissionModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-200 flex flex-col my-auto"
            >
              {/* Header */}
              <div className="p-6 bg-[#7c0014] text-white flex justify-between items-start gap-4 relative overflow-hidden shrink-0">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                <div className="relative z-10">
                  <span className="bg-orange-500/30 text-orange-200 border border-orange-400/30 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                    MCA ADMISSIONS 2025–26
                  </span>
                  <h2 className="text-2xl font-black uppercase tracking-tight leading-tight mt-2">
                    Admission Enquiries
                  </h2>
                  <p className="text-xs text-white/80 font-medium mt-1">
                    Contact our faculty coordinators or visit the campus admissions desk.
                  </p>
                </div>
                <button
                  onClick={() => setShowAdmissionModal(false)}
                  className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition relative z-10 shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4 bg-gray-50/50">
                {/* Note Banner */}
                <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-2xl border border-orange-200 text-xs font-bold text-gray-900 space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#7c0014] block">Admission Guidance Note</span>
                  <p className="text-sm font-black text-[#7c0014]">
                    Contact them: Dr. Hayath Ali: 8277595140, Mrs. Sharvani: 9008543330, Mrs. Shubhasree: 8884637522 or visit the campus for details.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {/* Dr. Hayath Ali */}
                  <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs flex items-center justify-between gap-3">
                    <div>
                      <h4 className="font-extrabold text-sm text-gray-900">Dr. Hayath Ali</h4>
                      <p className="text-xs text-gray-500 font-medium">Faculty Admission Coordinator</p>
                    </div>
                    <a
                      href="tel:8277595140"
                      className="px-3.5 py-2 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-black flex items-center gap-1.5 hover:bg-emerald-100 transition-colors shrink-0"
                    >
                      <Phone className="w-3.5 h-3.5" /> 8277595140
                    </a>
                  </div>

                  {/* Mrs. Sharvani */}
                  <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs flex items-center justify-between gap-3">
                    <div>
                      <h4 className="font-extrabold text-sm text-gray-900">Mrs. Sharvani</h4>
                      <p className="text-xs text-gray-500 font-medium">Faculty Admission Coordinator</p>
                    </div>
                    <a
                      href="tel:9008543330"
                      className="px-3.5 py-2 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-black flex items-center gap-1.5 hover:bg-emerald-100 transition-colors shrink-0"
                    >
                      <Phone className="w-3.5 h-3.5" /> 9008543330
                    </a>
                  </div>

                  {/* Mrs. Shubhasree */}
                  <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs flex items-center justify-between gap-3">
                    <div>
                      <h4 className="font-extrabold text-sm text-gray-900">Mrs. Shubhasree</h4>
                      <p className="text-xs text-gray-500 font-medium">Faculty Admission Coordinator</p>
                    </div>
                    <a
                      href="tel:8884637522"
                      className="px-3.5 py-2 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-black flex items-center gap-1.5 hover:bg-emerald-100 transition-colors shrink-0"
                    >
                      <Phone className="w-3.5 h-3.5" /> 8884637522
                    </a>
                  </div>
                </div>

                {/* Campus Visit Note */}
                <div className="bg-orange-50/80 p-4 rounded-2xl border border-orange-200/80 text-xs font-bold text-orange-950 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="uppercase font-black text-[10px] tracking-wider text-orange-800 block mb-0.5">Campus Visit</span>
                    Or visit the BITM Campus Admissions Cell in Ballari for detailed course counseling & document verification.
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer strip */}
      <div className="py-5 sm:py-6 border-t text-center" style={{ background: CREAM, borderColor: "rgba(124,0,20,0.08)" }}>
        <span className="text-[9px] sm:text-[11px] font-bold tracking-[0.18em] uppercase" style={{ color: "rgba(124,0,20,0.3)" }}>
          © 2025 BITM · Dept. of MCA · Ballari, Karnataka
        </span>
      </div>
    </div>
  )
}
