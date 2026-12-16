'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, X, Send, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

type Msg = { 
  id: string
  role: 'user' | 'assistant'
  content: string
  students?: Array<{
    usn: string
    name: string
    batch: string
    company?: string
    package?: string
    primaryStats?: { obtained: number; totalMax: number; percentage: number } | null
  }>
  lms?: Array<{
    subject_name: string
    material_type: string
    semester: number
    upload_date: string
    file_url?: string
  }>
}

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [isAdmin, setIsAdmin] = React.useState(false)
  const [authChecked, setAuthChecked] = React.useState(false)
  const messagesEndRef = React.useRef<HTMLDivElement>(null)

  // Check if the current user is an admin
  React.useEffect(() => {
    const supabase = createClient()
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      try {
        if (session?.user) {
          const { data } = await supabase
            .from('users')
            .select('role')
            .eq('id', session.user.id)
            .single()
          setIsAdmin(data?.role === 'admin')
        }
      } catch (err) {
        console.error('Chatbot loadRole fetch error:', err);
      } finally {
        setAuthChecked(true)
      }
    }).catch(err => {
      console.error('Chatbot getSession error:', err);
      setAuthChecked(true)
    })
  }, [])

  const [isExpanded, setIsExpanded] = React.useState(false)

  const [messages, setMessages] = React.useState<Msg[]>([
    { id: 'welcome', role: 'assistant', content: "👋 Hi Admin! I'm NexaAI. I can search the entire MCA database — including Student USNs, Placements, Academic Marks, and LMS Study Content. What are you looking for?" }
  ])
  const [input, setInput] = React.useState('')
  const [isLoading, setIsLoading] = React.useState(false)

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return
    const userMsg: Msg = { id: Date.now().toString(), role: 'user', content: text }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setInput('')
    setIsLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      })
      const json = await res.json()
      setMessages(prev => [...prev, { 
        id: Date.now().toString() + '_r', 
        role: 'assistant', 
        content: json.result ?? 'No data found.',
        students: json.students,
        lms: json.lms
      }])
    } catch {
      setMessages(prev => [...prev, { id: Date.now().toString() + '_err', role: 'assistant', content: 'Search failed. Please try again.' }])
    }
    setIsLoading(false)
  }

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); sendMessage(input) }

  React.useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  // Only render for admins, and only after auth check is complete
  if (!authChecked || !isAdmin) return null

  const getCurrentSemesterStanding = (batch: string) => {
    if (batch === '2025-2027') return 'Semester I'
    return 'MCA Completed (Graduated)'
  }

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-[calc(var(--credits-height)+0.75rem)] right-6 z-50 h-14 w-14 rounded-full bg-[#4338a0] text-white shadow-[0_0_20px_rgba(67,56,160,0.5)] flex items-center justify-center transition-all",
          isOpen ? "opacity-0 pointer-events-none scale-0" : "opacity-100"
        )}
        title="NexaAI - Global Intelligence Assistant"
      >
        <Bot className="h-6 w-6" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={cn(
              "fixed z-50 flex flex-col rounded-3xl border border-primary/40 shadow-2xl overflow-hidden bg-[#0a0a0a]/98 backdrop-blur-xl transition-all duration-300",
              isExpanded 
                ? "inset-4 md:inset-8 w-auto h-auto max-h-none"
                : "bottom-[calc(var(--credits-height)+0.75rem)] right-6 w-[94vw] max-w-[720px] md:w-[680px] lg:w-[720px] h-[660px] max-h-[calc(100dvh-var(--credits-height)-1.5rem)]"
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#4338a0]/25">
              <div className="flex items-center space-x-3">
                <div className="bg-[#4338a0] p-2.5 rounded-2xl border border-white/20 shadow-sm">
                  <Bot className="h-5 w-5 text-orange-400" />
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-base">NexaAI - Department Intelligence</h3>
                  <div className="flex items-center text-xs text-green-400 font-medium">
                    <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse mr-1.5" />
                    Student Roster, Placements, Marks & LMS Search Active
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-gray-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10 text-xs font-bold"
                  title={isExpanded ? "Collapse view" : "Expand full view"}
                >
                  {isExpanded ? "↙ Collapse" : "⤢ Expand"}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Quick search chips */}
            <div className="flex gap-2 px-4 py-2.5 border-b border-white/5 overflow-x-auto scrollbar-thin">
              {[
                { label: '🔍 Search Pallavi', query: 'Pallavi' },
                { label: '💼 BITM Placements', query: 'BITM' },
                { label: '💼 Accenture Jobs', query: 'Accenture' },
                { label: '🎓 2024-2026 Batch', query: '2024-2026' },
                { label: '🎓 2025-2027 Batch', query: '2025-2027' },
                { label: '🌐 OffCampus Students', query: 'OffCampus' },
                { label: '📚 LMS Notes', query: 'Notes' }
              ].map(chip => (
                <button
                  key={chip.label}
                  onClick={() => sendMessage(chip.query)}
                  className="shrink-0 text-xs font-bold px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-gray-200 hover:bg-[#4338a0]/40 hover:border-primary/60 hover:text-orange-300 transition-colors"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m: Msg) => (
                <div
                  key={m.id}
                  className={cn(
                    "flex flex-col w-full max-w-[95%]",
                    m.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div className={cn(
                    "flex items-center space-x-2 mb-1",
                    m.role === 'user' ? "flex-row-reverse space-x-reverse" : "flex-row"
                  )}>
                    <div className={cn(
                      "p-1.5 rounded-full",
                      m.role === 'user' ? "bg-white/10" : "bg-[#4338a0]/30"
                    )}>
                      {m.role === 'user'
                        ? <User className="h-3 w-3 text-gray-300" />
                        : <Bot className="h-3 w-3 text-orange-400" />
                      }
                    </div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                      {m.role === 'user' ? 'You' : 'NexaAI'}
                    </span>
                  </div>

                  <div className={cn(
                    "px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm w-full space-y-3",
                    m.role === 'user'
                      ? "bg-[#4338a0] text-white rounded-tr-none max-w-fit"
                      : "bg-[#141414] border border-white/10 text-gray-200 rounded-tl-none"
                  )}>
                    <p className="font-medium">{m.content}</p>

                    {/* Rich Student Cards Grid */}
                    {m.students && m.students.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {m.students.map((student) => {
                          const currentSem = getCurrentSemesterStanding(student.batch)
                          const isCompleted = student.batch === '2023-2025' || student.batch === '2024-2026'

                          return (
                            <div
                              key={student.usn}
                              className="bg-white/5 hover:bg-white/10 p-4 rounded-2xl border border-white/10 shadow-sm transition-all text-left flex flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-center justify-between mb-1.5">
                                  <span className="text-[10px] font-black text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-md border border-orange-500/20 uppercase">
                                    {student.usn}
                                  </span>
                                  <span className="text-[10px] font-black text-red-300 bg-[#4338a0]/50 border border-red-500/30 px-2 py-0.5 rounded-md uppercase">
                                    {currentSem}
                                  </span>
                                </div>
                                <h4 className="text-sm font-extrabold text-white mb-1">
                                  {student.name}
                                </h4>
                              </div>

                              <div className="mt-2 pt-2 border-t border-white/10 space-y-1">
                                {student.primaryStats ? (
                                  <div className="flex items-center justify-between text-xs font-bold text-gray-300 bg-white/5 p-1.5 rounded-lg">
                                    <span className="text-[10px] text-gray-400 uppercase font-black">Score</span>
                                    <span className="text-orange-400 font-black">
                                      {student.primaryStats.obtained} / {student.primaryStats.totalMax} ({student.primaryStats.percentage}%)
                                    </span>
                                  </div>
                                ) : (
                                  <div className="text-[10px] font-bold text-gray-400">
                                    MCA {student.batch} Roster
                                  </div>
                                )}

                                {student.company ? (
                                  <div className="text-xs font-black text-green-400 bg-green-500/10 border border-green-500/20 p-1.5 rounded-lg flex items-center justify-between">
                                    <span className="truncate">💼 {student.company}</span>
                                    <span className="shrink-0">{student.package}</span>
                                  </div>
                                ) : isCompleted ? (
                                  <div className="text-xs font-black text-blue-400 bg-blue-500/10 border border-blue-500/20 p-1.5 rounded-lg flex items-center justify-between">
                                    <span>🌐 OffCampus</span>
                                    <span className="text-[10px] uppercase font-bold text-blue-300">Graduated</span>
                                  </div>
                                ) : (
                                  <div className="text-[10px] font-bold text-gray-400 p-0.5">
                                    Placement In Progress
                                  </div>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )}

                    {/* Rich LMS Materials List */}
                    {m.lms && m.lms.length > 0 && (
                      <div className="space-y-2 pt-2">
                        {m.lms.map((item, idx) => (
                          <div key={idx} className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-center justify-between text-xs">
                            <div>
                              <p className="font-bold text-white">{item.subject_name}</p>
                              <span className="text-gray-400 text-[10px]">{item.material_type} • Sem {item.semester}</span>
                            </div>
                            <span className="text-orange-400 font-extrabold text-[10px] bg-orange-500/10 px-2 py-1 rounded-md border border-orange-500/20">
                              Uploaded {item.upload_date?.split('T')[0]}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <div className="mr-auto items-start flex flex-col max-w-[85%]">
                  <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 rounded-tl-none flex space-x-1.5 items-center h-[38px]">
                    <motion.div className="w-1.5 h-1.5 bg-orange-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                    <motion.div className="w-1.5 h-1.5 bg-orange-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.15 }} />
                    <motion.div className="w-1.5 h-1.5 bg-orange-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.3 }} />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-white/10 bg-white/[0.02]">
              <form onSubmit={handleSubmit} className="flex space-x-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Search LMS notes, assignments, syllabus..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-orange-500/50 transition-colors"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="rounded-full bg-[#4338a0] hover:bg-[#202459] disabled:opacity-40 text-white h-10 w-10 p-0 shrink-0 flex items-center justify-center transition-colors"
                >
                  <Send className="h-4 w-4 ml-0.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
