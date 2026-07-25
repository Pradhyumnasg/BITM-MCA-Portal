'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Menu, X, ChevronDown, AlignRight, LogIn, LogOut, Sparkles } from 'lucide-react'
import { motion, AnimatePresence, animate } from 'framer-motion'
import { TestimonialsCard } from "@/components/ui/testimonials-card"
import { createClient } from '@/lib/supabase/client'
import DataExtractorStudio from '@/components/admin/DataExtractorStudio'
import { facultyRecords } from '@/data/faculty-records'


// --- Image 1 Data: Main Navbar ---
const desktopNav = [
  {
    title: 'Home',
    href: '/',
    items: [
      { title: 'About MCA', href: '/about' },
      { title: 'Vision & Mission', href: '/vision-mission' },
      { title: 'PO & PSO', href: '/po-pso' },
      { title: 'HOD Desk', href: '/hod-desk' },
    ]
  },
  {
    title: 'Curriculum',
    href: '/curriculum',
    items: [
      { title: 'Scheme & Syllabus', href: '/curriculum/syllabus' },
      { title: 'Event Calendar', href: '/curriculum/event-calendar' },
    ]
  },
  {
    title: 'Infrastructure',
    href: '/infrastructure/labs',
    items: [
      { title: 'Lab, Software & Classroom Details', href: '/infrastructure/labs' },
    ]
  },
  {
    title: 'Placement Details',
    href: '/placement',
    items: [
      { title: 'Testimonial', href: '/placement/testimonial' },
      { title: 'Year wise placement', href: '/placement/year-wise' },
    ]
  }
]

// --- Image 2 Data: Hamburger Menu ---
const hamburgerNav = [
  {
    title: 'Research Activity',
    items: [
      { title: 'R&D', href: '/research/rnd', hasYears: true },
      { title: 'Journal', href: '/research/journal', hasYears: true },
      { title: 'Conference', href: '/research/conference', hasYears: true },
      { title: 'Patent', href: '/research/patent', hasYears: true },
      { title: 'Book Publication', href: '/research/books', hasYears: true },
      { title: 'Certificates', href: '/research/certificates', hasYears: true },
      { title: 'FDP/SDP', href: '/research/fdp-sdp', hasYears: true },
    ]
  },
  {
    title: 'Events & Forum',
    items: [
      { title: 'TechKriti', href: '/events/clubs', isParent: true },
      { title: 'Codex', href: '/events/codex', indent: true, hasYears: true },
      { title: 'Pratibimba', href: '/events/pratibimba', indent: true },
      { title: 'Kridaashakti', href: '/events/kridaashakti', indent: true, hasYears: true },
      { title: 'Food Fiesta (Kala vaibhava)', href: '/events/food-fiesta', indent: true, hasYears: true },
      { title: 'Nirvana', href: '/events/nirvana', indent: true, hasYears: true },
      { title: 'Samvid', href: '/events/samvid', indent: true, hasYears: true },
    ]
  },
  {
    title: 'LMS',
    items: [
      { title: 'Students', href: '/lms/students', hasYears: true },
      { title: 'Notes', href: '/lms/notes', hasYears: true },
      { title: 'Time table', href: '/lms/timetable', hasYears: true },
      { title: 'Result', href: '/lms/result', hasYears: true },
    ]
  },
  {
    title: 'Feedback',
    items: [
      { title: 'Subject Feedback', href: '/feedback/subject-feedback', hasYears: true },
    ]
  },
  {
    title: 'Achievements',
    items: [
      { title: 'Internship', href: '/achievements/internship', hasYears: true },
      { title: 'Project', href: '/achievements/project', hasYears: true },
    ]
  },
  {
    title: 'Alumni',
    upcoming: true,
    items: [
      { title: 'Alumni Network', href: '/alumni', hasYears: true },
      { title: 'Talks & Events', href: '/alumni/events', hasYears: true },
    ]
  },
  {
    title: 'Faculty',
    href: '/faculty',
    items: [
      { title: 'Faculty Profiles', href: '/faculty' },
    ]
  }
]

const getFacultyAvatar = (email: string | null): string => {
  if (!email) return ''
  const em = email.toLowerCase()
  if (em.includes('girish')) return '/faculty/girish-kumar.jpg'
  if (em.includes('hayath')) return '/faculty/hayath-ali.jpg'
  if (em.includes('sharvan') || em.includes('sharvani')) return '/faculty/sharvani.jpg'
  if (em.includes('subhashree')) return '/faculty/subhashree.jpg'
  if (em.includes('jennifer')) return '/faculty/jennifer-mary.jpg'
  if (em.includes('prakash')) return '/faculty/prakash.jpg'
  if (em.includes('harshitha')) return '/faculty/mm-harshitha.jpg'
  if (em.includes('sreelakshmi')) return '/faculty/sreelakshmi.jpg'
  if (em.includes('nida')) return '/faculty/nida-fatima.jpg'
  if (em.includes('pradhyumn')) return '/faculty/pradhyumn.jpg'
  return ''
}

const getFacultyGoogleSite = (email: string | null): string => {
  if (!email) return 'https://sites.google.com'
  const em = email.toLowerCase()
  if (em.includes('girish')) return 'https://sites.google.com/view/drgirishkumard'
  if (em.includes('hayath')) return 'https://sites.google.com/view/dr-sdn-hayathali/home'
  if (em.includes('sharvan') || em.includes('sharvani')) return 'https://sites.google.com/view/prof-sharvaniv-bitm'
  if (em.includes('subhashree')) return 'https://sites.google.com/view/prof-subhashree-d-c/about-faculty?authuser=0'
  if (em.includes('jennifer')) return 'https://sites.google.com/view/bitm-jennifermary'
  if (em.includes('prakash')) return 'https://sites.google.com/view/prof-prakash-os-bitm'
  if (em.includes('harshitha')) return 'https://sites.google.com/view/mmharshitha-bitm'
  if (em.includes('sreelakshmi')) return 'https://sites.google.com/view/bitm-sreelakshmijoshi'
  if (em.includes('nida')) return 'https://sites.google.com/view/profnidafatimak'
  if (em.includes('pradhyumn')) return 'https://sites.google.com/view/asst-prof-pradhyumnsg/'
  return 'https://sites.google.com'
}

export function Navbar() {
  const pathname = usePathname()
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null)
  const [isHamburgerOpen, setIsHamburgerOpen] = React.useState(false)
  const [openMobileCategory, setOpenMobileCategory] = React.useState<string | null>(null)
  const [openSubCategory, setOpenSubCategory] = React.useState<string | null>(null)
  const [scrolled, setScrolled] = React.useState(false)
  const [showFacultyAiModal, setShowFacultyAiModal] = React.useState(false)
  const [showFacultyHubModal, setShowFacultyHubModal] = React.useState(false)
  const [hubTab, setHubTab] = React.useState<'overview' | 'journals' | 'patents' | 'fdps'>('overview')

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  React.useEffect(() => {
    const handleOpenEventsMenu = () => {
      setIsHamburgerOpen(true)
      setOpenMobileCategory('Events & Forum')
    }
    window.addEventListener('open-events-menu', handleOpenEventsMenu)
    return () => window.removeEventListener('open-events-menu', handleOpenEventsMenu)
  }, [])

  const [userRole, setUserRole] = React.useState<string | null>(null)
  const [userEmail, setUserEmail] = React.useState<string | null>(null)

  const activeFacultyRecord = React.useMemo(() => {
    if (!userEmail) return facultyRecords[0]
    const em = userEmail.toLowerCase()
    const found = facultyRecords.find(f => {
      const fEm = f.email.toLowerCase()
      return fEm.includes(em.split('@')[0]) || em.includes(fEm.split('@')[0])
    })
    return found || facultyRecords[0]
  }, [userEmail])

  React.useEffect(() => {
    let mounted = true

    const savedRole = typeof window !== 'undefined' ? localStorage.getItem('bitm_user_role') : null
    const savedEmail = typeof window !== 'undefined' ? localStorage.getItem('bitm_user_email') : null
    if (savedRole && mounted) {
      setUserRole(savedRole)
    }
    if (savedEmail && mounted) {
      setUserEmail(savedEmail)
    }

    // Defer Supabase auth check so it doesn't block first paint
    const timer = setTimeout(() => {
      const supabase = createClient()

      const loadRole = async (userId: string) => {
        try {
          const { data } = await supabase.from('users').select('role').eq('id', userId).single()
          if (mounted && !localStorage.getItem('bitm_user_role')) {
            setUserRole(data?.role ?? 'student')
          }
        } catch (err) {
          console.error('Navbar loadRole fetch error:', err);
        }
      }

      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user && mounted && !localStorage.getItem('bitm_user_role')) {
          loadRole(session.user.id)
          setUserEmail(session.user.email ?? null)
        } else if (mounted && localStorage.getItem('bitm_user_role')) {
          setUserRole(localStorage.getItem('bitm_user_role'))
          setUserEmail(localStorage.getItem('bitm_user_email'))
        } else if (mounted) {
          setUserRole(null)
          setUserEmail(null)
        }
      }).catch(err => console.error('Navbar getSession error:', err))

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user && !localStorage.getItem('bitm_user_role')) {
          loadRole(session.user.id)
          setUserEmail(session.user.email ?? null)
        } else if (mounted && localStorage.getItem('bitm_user_role')) {
          setUserRole(localStorage.getItem('bitm_user_role'))
          setUserEmail(localStorage.getItem('bitm_user_email'))
        } else if (mounted) {
          setUserRole(null)
          setUserEmail(null)
        }
      })

      return () => subscription.unsubscribe()
    }, 100)

    return () => { mounted = false; clearTimeout(timer) }
  }, [])

  const filteredHamburgerNav = React.useMemo(() => hamburgerNav.filter(nav => {
    if (nav.title === 'LMS') return userRole !== null          // students + admin only
    if (nav.title === 'Feedback') return userRole === 'admin'  // admin only
    return true
  }), [userRole])

  const filteredDesktopNav = desktopNav;

  // Spotlight Animation Logic
  const navRef = React.useRef<HTMLElement>(null);
  const [hoverX, setHoverX] = React.useState<number | null>(null);
  const spotlightX = React.useRef(0);
  const ambienceX = React.useRef(0);

  const activeIndex = filteredDesktopNav.findIndex(navItem => 
    navItem.href === '/' ? pathname === '/' : pathname.startsWith(navItem.href)
  )
  const safeActiveIndex = activeIndex === -1 ? 0 : activeIndex;

  React.useEffect(() => {
    if (!navRef.current) return;
    const nav = navRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = nav.getBoundingClientRect();
      const x = e.clientX - rect.left;
      setHoverX(x);
      spotlightX.current = x;
      nav.style.setProperty("--spotlight-x", `${x}px`);
    };

    const handleMouseLeave = () => {
      setHoverX(null);
      const activeItem = nav.querySelector(`[data-index="${safeActiveIndex}"]`);
      if (activeItem) {
        const navRect = nav.getBoundingClientRect();
        const itemRect = activeItem.getBoundingClientRect();
        const targetX = itemRect.left - navRect.left + itemRect.width / 2;
        
        animate(spotlightX.current, targetX, {
          type: "spring",
          stiffness: 200,
          damping: 20,
          onUpdate: (v) => {
            spotlightX.current = v;
            nav.style.setProperty("--spotlight-x", `${v}px`);
          }
        });
      }
    };

    nav.addEventListener("mousemove", handleMouseMove);
    nav.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      nav.removeEventListener("mousemove", handleMouseMove);
      nav.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [safeActiveIndex]);

  React.useEffect(() => {
    if (!navRef.current) return;
    const nav = navRef.current;
    const activeItem = nav.querySelector(`[data-index="${safeActiveIndex}"]`);

    if (activeItem) {
      const navRect = nav.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();
      const targetX = itemRect.left - navRect.left + itemRect.width / 2;

      animate(ambienceX.current, targetX, {
        type: "spring",
        stiffness: 200,
        damping: 20,
        onUpdate: (v) => {
          ambienceX.current = v;
          nav.style.setProperty("--ambience-x", `${v}px`);
        },
      });
    }
  }, [safeActiveIndex]);


  // Block scrolling when hamburger is open
  React.useEffect(() => {
    if (isHamburgerOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isHamburgerOpen])

  return (
    <>
      <header className={`sticky top-0 z-50 w-full text-white flex flex-col transition-all duration-300 ${scrolled ? 'bg-[#7c0014] shadow-[0_4px_30px_rgba(124,0,20,0.5)] backdrop-blur-md' : 'bg-[#7c0014]'}`}>
        
        {/* Top Row: College Name & Logo */}
        <div className="container mx-auto px-3 md:px-6 py-2 md:py-3 flex items-center justify-between border-b border-white/10">
          
          {/* Left: Branding */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-4 md:gap-6 lg:gap-8 shrink-0 group min-w-0 py-1">
            
            {/* Logo — Oval shape */}
            <div
              className="flex items-center justify-center w-12 h-9 sm:w-20 sm:h-14 md:w-32 md:h-20 lg:w-40 lg:h-24 rounded-full bg-white flex-shrink-0 transition-transform duration-300 group-hover:scale-105 overflow-hidden"
              style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.4), 0 4px 12px rgba(0,0,0,0.25), inset 0 -3px 6px rgba(0,0,0,0.15)' }}
            >
              <img
                src="/mca-logo.png"
                alt="BITM MCA Logo"
                className="w-full h-full object-cover rounded-full p-0.5 sm:p-1 transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            {/* College name — significantly larger with distinct spacing */}
            <div className="flex flex-col justify-center min-w-0 space-y-0.5 sm:space-y-1.5">
              <span className="font-black text-xs sm:text-xl md:text-3xl lg:text-4xl text-white tracking-wider uppercase leading-tight drop-shadow-md truncate sm:whitespace-normal">
                Ballari Institute Of Technology and Management
              </span>
              <span className="text-[10px] sm:text-xs md:text-base text-white/90 font-bold tracking-wider sm:tracking-widest uppercase truncate sm:whitespace-normal">
                Department of Master of Computer Applications
              </span>
            </div>
          </Link>

        </div>

        {/* Bottom Row: Navigation Menu */}
        <div className="container mx-auto flex h-11 md:h-13 items-center px-3 md:px-6 justify-between md:justify-start">
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center justify-center flex-1 px-2 lg:px-6">
            <nav 
              ref={navRef}
              className="relative flex w-full h-10 lg:h-11"
            >

              {/* Navigation Items */}
              <ul className="relative z-[10] flex items-center w-full h-full px-2 gap-0 justify-evenly">
                {filteredDesktopNav.map((navItem, idx) => {
                  const isActive = idx === safeActiveIndex;
                  return (
                    <li
                      key={navItem.title}
                      data-index={idx}
                      className="relative h-full flex-1 flex items-center justify-center group"
                      onMouseEnter={() => setActiveDropdown(navItem.title)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <div className={cn(
                        "relative w-full h-full flex items-center justify-center cursor-pointer text-xs lg:text-sm font-semibold transition-all duration-200 rounded-full gap-1 px-1",
                        isActive ? "text-white font-bold" : "text-white/65 hover:text-white"
                      )}>
                        <span className="relative whitespace-nowrap">
                          {navItem.title}
                          {/* Active orange underline */}
                          {isActive && (
                            <motion.span
                              layoutId="nav-underline"
                              className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
                              style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.4), #f97316, rgba(255,255,255,0.4))' }}
                              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            />
                          )}
                        </span>
                        {(navItem as any).upcoming && (
                          <span className="text-[8px] font-black uppercase bg-orange-400 text-white px-1 py-0.5 rounded-full leading-none">
                            Soon
                          </span>
                        )}
                        <ChevronDown className="h-3 w-3 opacity-40 group-hover:rotate-180 transition-transform duration-200 flex-shrink-0" />
                      </div>

                      {/* Dropdown Content */}
                      <AnimatePresence>
                        {activeDropdown === navItem.title && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            transition={{ duration: 0.15 }}
                            className="absolute top-[calc(100%+8px)] left-0 mt-0 w-64 bg-[#FFE5B4]/95 backdrop-blur-xl border border-[#7c0014]/10 rounded-xl shadow-lg overflow-hidden"
                          >
                            <div className="p-2 flex flex-col pt-3">
                              {(navItem as any).upcoming ? (
                                <div className="px-3 py-3 text-center">
                                  <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest bg-orange-100 text-orange-600 border border-orange-200 px-3 py-1.5 rounded-full">
                                    🚀 Coming Soon
                                  </span>
                                  <p className="text-[11px] text-gray-400 mt-2 font-medium">This section is under development.</p>
                                </div>
                              ) : (
                                navItem.items.map((subItem) => (
                                  <Link
                                    key={subItem.title}
                                    href={subItem.href}
                                    className="px-3 py-2 text-sm text-gray-700 hover:text-[#7c0014] hover:bg-red-50 dark:hover:bg-[#7c0014]/10 rounded-md transition-colors"
                                  >
                                    {subItem.title}
                                  </Link>
                                ))
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>

            {/* Right side: role badges + menu */}
          <div className="flex items-center gap-1.5 md:gap-2 shrink-0 ml-auto md:ml-0">
            {/* Login — hidden on mobile (available in hamburger) */}
            {userRole === null && (
              <Link href="/login" className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white/80 hover:text-white hover:bg-white/10 border border-white/20 rounded-lg transition-all">
                <LogIn className="h-3 w-3" /> Login
              </Link>
            )}
            {userRole !== null && (
              <div className="hidden md:flex items-center gap-2">
                {(userRole === 'admin' || userRole === 'hod' || userRole === 'faculty') && (
                  <Link href="/admin" className="px-2.5 py-1 text-[11px] font-bold text-orange-300 border border-orange-400/30 rounded-lg hover:bg-orange-400/10 transition-colors">
                    ⚙ Admin
                  </Link>
                )}
                {userRole === 'student' && (
                  <Link href="/student-portal" className="px-2.5 py-1 text-[11px] font-bold text-orange-300 border border-orange-400/30 rounded-lg hover:bg-orange-400/10 transition-colors">
                    🎓 Portal
                  </Link>
                )}
                {(userRole === 'faculty' || userRole === 'admin' || userRole === 'hod') && (
                  <button 
                    onClick={() => setShowFacultyHubModal(true)}
                    title="Click to open Faculty Profile & Portfolio Hub"
                    className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold text-orange-300 border border-orange-400/30 rounded-lg hover:bg-orange-400/10 transition-colors cursor-pointer"
                  >
                    {getFacultyAvatar(userEmail) ? (
                      <img 
                        src={getFacultyAvatar(userEmail)} 
                        alt="Faculty Profile" 
                        className="w-5 h-5 rounded-full object-cover border border-orange-400/40"
                      />
                    ) : (
                      <span>📚</span>
                    )}
                    <span>Hub</span>
                  </button>
                )}
                {(userRole === 'faculty' || userRole === 'admin' || userRole === 'hod') ? (
                  <button
                    onClick={() => setShowFacultyAiModal(true)}
                    title="Click to open AI Data Extraction & Content Ingestion Studio"
                    className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-orange-500/20 to-[#7c0014]/40 hover:from-orange-500/30 hover:to-[#7c0014]/60 border border-orange-400/40 hover:border-orange-400 rounded-full text-[11px] font-black uppercase tracking-wider text-orange-300 transition-all shadow-sm cursor-pointer group"
                  >
                    <Sparkles className="w-3 h-3 text-amber-300 animate-pulse group-hover:scale-125 transition-transform" />
                    <span>AI Extractor ({userRole})</span>
                  </button>
                ) : (
                  <span className="px-2.5 py-1 bg-white/10 rounded-full text-[11px] font-black uppercase tracking-wider text-orange-300">
                    {userRole}
                  </span>
                )}
              </div>
            )}

            {/* Menu Button — always visible, works on mobile + desktop */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full font-bold text-xs md:text-sm text-white overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.08) 100%)',
                border: '1px solid rgba(255,255,255,0.22)',
                boxShadow: '0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.18)'
              }}
              onClick={() => setIsHamburgerOpen(true)}
            >
              <span className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-[200%] hover:translate-x-[200%] transition-transform duration-700 skew-x-[-20deg] pointer-events-none" />
              <AlignRight className="h-3.5 w-3.5 md:h-4 md:w-4 flex-shrink-0" />
              <span className="hidden xs:block sm:block">Menu</span>
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0"
                animate={{ opacity: [1, 0.3, 1], scale: [1, 1.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Hamburger Sidebar Overlay */}
      <AnimatePresence>
        {isHamburgerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsHamburgerOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            
            {/* Sidebar */}
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 35 }}
              className="fixed top-0 right-0 h-full w-[300px] sm:w-[380px] backdrop-blur-2xl border-l border-white/10 z-[70] shadow-2xl flex flex-col"
              style={{ background: 'linear-gradient(135deg, rgba(10,10,10,0.97) 0%, rgba(30,0,8,0.97) 100%)' }}
            >
              <div className="flex items-center justify-between p-6 border-b border-white/[0.06]" style={{ background: 'rgba(124,0,20,0.15)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden shadow-lg shrink-0">
                    <img src="/mca-logo.png" alt="BITM" className="w-full h-full object-contain scale-125" />
                  </div>
                  <span className="font-black text-base text-white tracking-tight">Department <span className="text-orange-400">Hub</span></span>
                </div>
                <motion.button
                  whileHover={{ rotate: 90, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsHamburgerOpen(false)}
                  className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
                
                {/* Mobile version of Desktop Nav (only visible on small screens) */}
                <div className="xl:hidden space-y-2 pb-6 border-b border-white/10">
                   <h3 className="text-xs font-bold uppercase tracking-wider text-orange-500 mb-4 px-2">Main Menu</h3>
                   {desktopNav.map(nav => (
                      <div key={nav.title} className="space-y-1">
                         <button 
                           onClick={() => setOpenMobileCategory(openMobileCategory === nav.title ? null : nav.title)}
                           className="w-full flex items-center justify-between font-semibold text-white py-2 px-2 hover:bg-white/10 rounded-lg transition-colors"
                         >
                           {nav.title}
                           <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", openMobileCategory === nav.title ? "rotate-180 text-orange-500" : "opacity-70 text-gray-400")} />
                         </button>
                         <AnimatePresence>
                           {openMobileCategory === nav.title && (
                             <motion.div 
                               initial={{ height: 0, opacity: 0 }}
                               animate={{ height: "auto", opacity: 1 }}
                               exit={{ height: 0, opacity: 0 }}
                               className="overflow-hidden"
                             >
                               <div className="flex flex-col pl-6 border-l w-[calc(100%-1rem)] ml-4 border-orange-500/30 space-y-1 py-2">
                                 {nav.items.map(subItem => (
                                    <Link 
                                      key={subItem.title} 
                                      href={subItem.href}
                                      onClick={() => setIsHamburgerOpen(false)}
                                      className="text-sm py-1.5 text-gray-300 hover:text-orange-400 transition-colors"
                                    >
                                      {subItem.title}
                                    </Link>
                                 ))}
                               </div>
                             </motion.div>
                           )}
                         </AnimatePresence>
                      </div>
                   ))}
                </div>

                {/* Primary Hamburger Content (Image 2) */}
                <div className="space-y-4 pt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-4 px-2">Quick Links</h3>
                  {filteredHamburgerNav.map(category => (
                    <div key={category.title} className="space-y-1">
                      <button 
                        onClick={() => setOpenMobileCategory(openMobileCategory === category.title ? null : category.title)}
                        className="w-full flex items-center justify-between font-semibold text-white py-2 px-2 group hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <div className="flex items-center gap-2 group-hover:text-orange-400 transition-colors">
                          <span className="h-1.5 w-1.5 rounded-full bg-orange-500 mr-3"></span>
                          {category.title}
                          {(category as any).upcoming && (
                            <span className="text-[9px] font-black uppercase tracking-widest bg-orange-400 text-white px-1.5 py-0.5 rounded-full leading-none">Soon</span>
                          )}
                        </div>
                        <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", openMobileCategory === category.title ? "rotate-180 text-orange-400" : "opacity-70 text-gray-400")} />
                      </button>
                      <AnimatePresence>
                        {openMobileCategory === category.title && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col pl-4 border-l-2 w-[calc(100%-1.25rem)] ml-[1.25rem] border-white/10 space-y-1 py-2 mt-1">
                              {(category as any).upcoming ? (
                                <div className="py-2 px-1">
                                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-orange-400/20 text-orange-400 border border-orange-400/30 px-2.5 py-1 rounded-full">🚀 Coming Soon</span>
                                  <p className="text-[11px] text-gray-400 mt-1.5 font-medium">This section is under development.</p>
                                </div>
                              ) : category.items.map((item: any) => (
                                <div key={item.title}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setIsHamburgerOpen(false)}
                                    className={cn(
                                      "w-full text-left text-sm transition-colors py-1.5 flex justify-between items-center group",
                                      item.indent ? "pl-4 text-gray-400 hover:text-orange-400 relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:w-2 before:h-[1px] before:bg-gray-500" : "text-gray-300 hover:text-white",
                                      item.isParent ? "font-medium text-gray-100 pointer-events-none" : ""
                                    )}
                                  >
                                    <span>{item.title}</span>
                                  </Link>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                  {/* Auth block at the bottom of hamburger */}
                  <div className="pt-4 border-t border-white/10 mt-4">
                    {userRole === null ? (
                      <Link
                        href="/login"
                        onClick={() => setIsHamburgerOpen(false)}
                        className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#7c0014] hover:bg-[#9c0018] text-white font-semibold text-sm rounded-xl transition-colors"
                      >
                        <LogIn className="h-4 w-4" /> Login to Portal
                      </Link>
                    ) : (
                      <div className="flex flex-col gap-2">
                        {(userRole === 'faculty' || userRole === 'admin' || userRole === 'hod') ? (
                          <button
                            onClick={() => {
                              setIsHamburgerOpen(false)
                              setShowFacultyAiModal(true)
                            }}
                            className="w-full py-2 px-3 bg-gradient-to-r from-[#7c0014] to-orange-600 border border-orange-400/40 rounded-xl text-xs font-black uppercase tracking-widest text-white flex items-center justify-center gap-2 shadow-md mb-1 cursor-pointer"
                          >
                            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                            <span>AI Notes Extractor ({userRole})</span>
                          </button>
                        ) : (
                          <div className="text-center py-1.5 text-xs font-bold uppercase tracking-widest text-orange-400">
                            Logged in as {userRole}
                          </div>
                        )}
                        <button
                          onClick={async () => {
                            const supabase = createClient()
                            await supabase.auth.signOut().catch(() => {})
                            localStorage.removeItem('bitm_user_role')
                            localStorage.removeItem('bitm_user_email')
                            localStorage.removeItem('bitm_user_name')
                            localStorage.removeItem('bitm_student_usn')
                            document.cookie = 'bitm_user_role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
                            setUserRole(null)
                            setIsHamburgerOpen(false)
                            setShowFacultyHubModal(false)
                            setShowFacultyAiModal(false)
                            window.location.href = '/login'
                          }}
                          className="flex items-center justify-center gap-2 w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm rounded-xl transition-colors cursor-pointer"
                        >
                          <LogOut className="h-4 w-4" /> Logout
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 🌟 FACULTY PERSONAL HUB & PORTFOLIO MODAL */}
      <AnimatePresence>
        {showFacultyHubModal && activeFacultyRecord && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden my-auto max-h-[90vh] flex flex-col font-sans"
            >
              {/* Top Banner Header */}
              <div className="relative bg-gradient-to-r from-[#7c0014] via-[#9c0018] to-orange-700 p-6 text-white shrink-0">
                <button
                  onClick={() => setShowFacultyHubModal(false)}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-black/20 hover:bg-white/20 text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                  <img
                    src={activeFacultyRecord.image}
                    alt={activeFacultyRecord.name}
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-orange-400 shadow-xl"
                  />
                  <div className="text-center sm:text-left space-y-1">
                    <span className="text-[10px] font-black tracking-widest uppercase bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2.5 py-0.5 rounded-full inline-block">
                      Faculty Personal Hub
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black">{activeFacultyRecord.name}</h2>
                    <p className="text-xs text-orange-200 font-bold">{activeFacultyRecord.designation} — MCA Department</p>
                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 pt-1 text-xs text-white/80 font-medium">
                      <span>📧 {activeFacultyRecord.email}</span>
                      <span>💼 {activeFacultyRecord.teachingExp} Exp</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex border-b border-gray-200 bg-gray-50 px-4 pt-2 gap-1 overflow-x-auto shrink-0">
                {[
                  { id: 'overview', label: '👤 Profile' },
                  { id: 'journals', label: `📄 Research (${(activeFacultyRecord.journals?.length || 0) + (activeFacultyRecord.conferences?.length || 0)})` },
                  { id: 'patents', label: `💡 Patents (${activeFacultyRecord.patents?.length || 0})` },
                  { id: 'fdps', label: `🏅 FDPs (${activeFacultyRecord.fdps?.length || 0})` }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setHubTab(tab.id as any)}
                    className={`px-4 py-2.5 text-xs font-black rounded-t-xl transition-all ${
                      hubTab === tab.id
                        ? 'bg-white text-[#7c0014] border-t-2 border-[#7c0014] shadow-xs'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Body Content */}
              <div className="p-6 overflow-y-auto space-y-4 flex-1">
                {hubTab === 'overview' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="p-3 bg-red-50 rounded-2xl border border-red-100 text-center">
                        <span className="text-xl font-black text-[#7c0014]">{activeFacultyRecord.journals?.length || 0}</span>
                        <p className="text-[10px] font-bold text-gray-600 uppercase mt-0.5">Journals</p>
                      </div>
                      <div className="p-3 bg-orange-50 rounded-2xl border border-orange-100 text-center">
                        <span className="text-xl font-black text-orange-700">{activeFacultyRecord.conferences?.length || 0}</span>
                        <p className="text-[10px] font-bold text-gray-600 uppercase mt-0.5">Conferences</p>
                      </div>
                      <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100 text-center">
                        <span className="text-xl font-black text-amber-700">{activeFacultyRecord.patents?.length || 0}</span>
                        <p className="text-[10px] font-bold text-gray-600 uppercase mt-0.5">Patents</p>
                      </div>
                      <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-100 text-center">
                        <span className="text-xl font-black text-indigo-700">{activeFacultyRecord.fdps?.length || 0}</span>
                        <p className="text-[10px] font-bold text-gray-600 uppercase mt-0.5">FDPs</p>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2">
                      <h4 className="text-xs font-black text-gray-900 uppercase tracking-wider">Quick Actions & Links</h4>
                      <div className="flex flex-wrap gap-2">
                        <Link
                          href="/lms/notes"
                          onClick={() => setShowFacultyHubModal(false)}
                          className="px-4 py-2 bg-[#7c0014] text-white rounded-xl text-xs font-bold hover:bg-[#9c0018] transition"
                        >
                          📚 Open LMS Notes & Materials
                        </Link>
                        {getFacultyGoogleSite(userEmail) && (
                          <a
                            href={getFacultyGoogleSite(userEmail)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                          >
                            <span>🌐 External Google Site ↗</span>
                          </a>
                        )}
                        <button
                          onClick={async () => {
                            const supabase = createClient()
                            await supabase.auth.signOut().catch(() => {})
                            localStorage.removeItem('bitm_user_role')
                            localStorage.removeItem('bitm_user_email')
                            localStorage.removeItem('bitm_user_name')
                            localStorage.removeItem('bitm_student_usn')
                            document.cookie = 'bitm_user_role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
                            setUserRole(null)
                            setShowFacultyHubModal(false)
                            window.location.href = '/login'
                          }}
                          className="px-4 py-2 bg-red-100 hover:bg-red-200 text-[#7c0014] rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ml-auto"
                        >
                          <LogOut className="w-3.5 h-3.5" /> Logout
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {hubTab === 'journals' && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-[#7c0014] uppercase tracking-wider">Research Publications & Papers</h4>
                    {[...(activeFacultyRecord.journals || []), ...(activeFacultyRecord.conferences || [])].length === 0 ? (
                      <p className="text-xs text-gray-500 py-4 text-center">No research paper records published yet.</p>
                    ) : (
                      [...(activeFacultyRecord.journals || []), ...(activeFacultyRecord.conferences || [])].map((paper, idx) => (
                        <div key={idx} className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-[#7c0014]/10 text-[#7c0014] rounded-md text-[10px] font-black uppercase">
                              {paper.type}
                            </span>
                            {paper.publisher && (
                              <span className="text-[10px] font-bold text-gray-500">{paper.publisher}</span>
                            )}
                            {paper.month && <span className="text-[10px] font-bold text-gray-400 ml-auto">{paper.month}</span>}
                          </div>
                          <h5 className="text-xs font-black text-gray-900">{paper.title}</h5>
                          {paper.link && (
                            <a href={paper.link} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-blue-600 hover:underline block pt-1">
                              View Publication ↗
                            </a>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}

                {hubTab === 'patents' && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-[#7c0014] uppercase tracking-wider">Patents & Intellectual Property</h4>
                    {(activeFacultyRecord.patents || []).length === 0 ? (
                      <p className="text-xs text-gray-500 py-4 text-center">No patent records filed yet.</p>
                    ) : (
                      (activeFacultyRecord.patents || []).map((patent, idx) => (
                        <div key={idx} className="p-3.5 bg-amber-50/60 rounded-2xl border border-amber-200 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded-md">
                              App No: {patent.appNo}
                            </span>
                            <span className="text-[10px] font-bold text-gray-500">{patent.date}</span>
                          </div>
                          <h5 className="text-xs font-black text-gray-900">{patent.title}</h5>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {hubTab === 'fdps' && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-[#7c0014] uppercase tracking-wider">FDPs, Workshops & Certifications</h4>
                    {(activeFacultyRecord.fdps || []).length === 0 && (activeFacultyRecord.certificates || []).length === 0 ? (
                      <p className="text-xs text-gray-500 py-4 text-center">No FDP or certification records logged yet.</p>
                    ) : (
                      <>
                        {(activeFacultyRecord.fdps || []).map((fdp, idx) => (
                          <div key={idx} className="p-3 bg-indigo-50/60 rounded-xl border border-indigo-100 flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-900">{fdp.title}</span>
                            <span className="text-[10px] font-extrabold text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded-full shrink-0 ml-2">{fdp.duration}</span>
                          </div>
                        ))}
                        {(activeFacultyRecord.certificates || []).map((cert, idx) => (
                          <div key={'c-' + idx} className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-900">📜 {cert.title}</span>
                            <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full shrink-0 ml-2">{cert.issuedBy || 'Certified'}</span>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ⚡ FACULTY AI DATA EXTRACTION & CONTENT UPDATER MODAL */}
      <AnimatePresence>
        {showFacultyAiModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden my-auto max-h-[90vh] flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-[#7c0014] text-white shrink-0">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
                  <h3 className="text-base font-black tracking-tight">Faculty AI Data Extraction & Content Updater</h3>
                </div>
                <button
                  onClick={() => setShowFacultyAiModal(false)}
                  className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 overflow-y-auto">
                <DataExtractorStudio currentUserRole="faculty" />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
