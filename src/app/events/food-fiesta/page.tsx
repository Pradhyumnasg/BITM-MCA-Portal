'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Calendar, 
  Users, 
  MapPin, 
  Trophy, 
  CheckCircle2, 
  ChevronRight, 
  Image as ImageIcon,
  ChevronLeft,
  X,
  Target,
  ArrowRight,
  Info,
  Utensils,
  Pizza,
  Soup
} from 'lucide-react'

// --- Data Structure ---
const foodFiestaEvents = [
  {
    id: 'swadothsav-2025',
    title: "Swadothsav",
    summaryTitle: "Kala vaibhava Club Activity Report - 2025",
    club: "Kala vaibhava (Cultural Club)",
    type: "Food Fiesta",
    date: "01-02-2025",
    coordinators: {
      activity: "Prof. Jennifer Mary S",
      forum: "Prof. Sharvani V"
    },
    audience: "MCA 1st & 3rd semester",
    participants: 149,
    judges: "Dr. Yadavalli Basavaraj, Dr. B.S. Khened, Dr. Girish Kumar D.",
    objectives: [
      "To celebrate the rich and diverse culinary heritage of India.",
      "To provide a platform for students to showcase regional and traditional food specialties.",
      "To promote awareness of India's cultural and culinary history.",
      "To encourage creativity in food presentation using traditional utensils and methods.",
      "To foster teamwork and collaboration among participants in organizing and presenting food stalls."
    ],
    summary: "A vibrant food festival celebrating the rich and diverse culinary heritage of India. From the snow-capped peaks of the Himalayas to the sun-kissed coasts of Kerala, we bring together iconic dishes, regional specialties, and street-food favorites under one roof. It was a Journey Across India - One Bite at a Time. Explore food stalls that highlight the many culinary traditions of India — from North Indian sweets and rich Mughlai gravies, to South Indian dosa. Beyond food, the festival is a celebration of India’s culture, where visitors can learn about the history and culinary traditions of different states. The participants were judged based on different parameters like state attire, varieties of food items and their overall presentation.",
    outcomes: [
      "Students gained hands-on experience in preparing and presenting traditional Indian dishes.",
      "Enhanced understanding of India's regional cuisines, cultural significance, and culinary techniques.",
      "Participants developed skills in organizing, planning, and teamwork.",
      "Visitors enjoyed a culturally immersive experience, appreciating India's culinary diversity."
    ],
    images: [
      "/food-fiesta-1.jpg",
      "/food-fiesta-2.jpg",
      "/food-fiesta-3.jpg",
      "/food-fiesta-4.png"
    ]
  },
  {
    id: 'ruchikaranji-2025',
    title: "Ruchikaranji",
    summaryTitle: "Kala Vaibhava Club Activity Report - 2025",
    club: "Kala Vaibhava (Cultural club)",
    type: "Food fiesta",
    date: "22/11/2025",
    coordinators: {
      activity: "Prof. Jennifer Mary S",
      forum: "Prof. Sharvani V"
    },
    audience: "MCA 1st & 3rd semester",
    participants: 170,
    judges: "Dr. Yadavalli Basavaraj, Dr. B.S. Khened, Dr. R N Kulkarni, Dr. Girish Kumar D.",
    objectives: [
      "To celebrate the rich and diverse culinary heritage of Karnataka.",
      "To showcase traditional dishes from the state's six regions: Uttara Karnataka, Kodagu, Dakshina Kannada, Kalyana Karnataka, Udupi, and Old Mysuru.",
      "To promote awareness of Karnataka's cultural and culinary history, especially during Karnataka Rajyotsava.",
      "To provide a platform for students to engage in teamwork, planning, and organizing cultural food displays."
    ],
    summary: "The food fest celebrates the diverse culinary heritage of Karnataka, bringing together dishes from the state’s many regions. It’s not just about food — there’s a strong cultural component. The fest showcases cuisine from six regions of Karnataka: Uttara Karnataka, Kodagu, Dakshina Kannada, Kalyana Karnataka, Udupi, and Old Mysuru. This was themed for Karnataka Rajyotsava, curated by notable spectrum of heritage and traverse of state’s regional food landscape. Popular and iconic dishes included in the spread: Bengaluru Masala Vade, Mangaluru Bonda Soup, Mysore Pak, Ragi Mudde, Pandi Fry, Ragi Roti, Jowar Roti etc. Visitors experience Karnataka on a plate through specialties like Mysore Pak, Ragi Mudde, Neer Dosa, Kundapura Koli Saaru, Jolada Rotti, Pandi Curry, Bisi Bele Bath, and Udupi-style classics. The participants were judged based on different parameters like state attire, varieties of food items and their overall presentation. Presentation styles are used: banana-leaf platters, clay pots, tandoors, brass utensils etc.",
    outcomes: [
      "Students gained hands-on experience in preparing and presenting regional Karnataka dishes.",
      "Enhanced understanding of Karnataka's regional cuisines, traditions, and cultural significance.",
      "Participants developed creativity in presentation using banana-leaf platters, clay pots, tandoors, and brass utensils.",
      "Students improved organizational, planning, and teamwork skills during the event."
    ],
    images: [
      "/ruchikaranji-1.png",
      "/ruchikaranji-2.png",
      "/ruchikaranji-3.png",
      "/ruchikaranji-4.png"
    ]
  }
]

export default function FoodFiestaPage() {
  const [selectedEvent, setSelectedEvent] = useState<any>(null)
  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [isFullScreen, setIsFullScreen] = useState(false)
  return (
    <div className="min-h-screen bg-background pb-32">
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_#4338a0_0%,_transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,_#f97316_0%,_transparent_40%)]" />
      </div>

      {/* Header Section */}
      <section className="portal-masthead relative pt-32 pb-24 border-b border-gray-200 overflow-hidden bg-background shadow-sm">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-[#4338a0]/5 backdrop-blur-md rounded-full border border-primary/10 mb-8"
          >
            <Pizza className="h-4 w-4 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-widest italic">Kala Vaibhava Club</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 mb-6 uppercase tracking-tighter"
          >
            FOOD <span className="text-orange-500">FIESTA</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-3xl mx-auto text-base md:text-xl font-medium px-4"
          >
            A Journey Across India - One Bite at a Time. Celebrating the rich flavors, 
            diverse culinary heritage, and cultural vibrancy of our nation.
          </motion.p>
        </div>
      </section>

      {/* Main Events Grid */}
      <section className="container mx-auto px-4 mt-20 relative z-20">
        <div className="flex items-center justify-between mb-12 border-b border-gray-200 pb-6">
          <h2 className="text-2xl font-bold text-gray-800 uppercase tracking-widest border-l-4 border-orange-500 pl-4">
             Festival <span className="text-orange-500">Activities</span>
          </h2>
          <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest mr-2">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></span> {foodFiestaEvents.length} Recent Activity
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 max-w-4xl mx-auto">
          {foodFiestaEvents.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative bg-background rounded-[40px] border border-gray-200 overflow-hidden hover:border-orange-500/50 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-8 md:p-12"
            >
              <div className="flex flex-col gap-8">
                
                <div className="flex flex-col md:flex-row items-start justify-between gap-6">
                   <div className="flex-1">
                     <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-[#4338a0]/5 rounded-lg">
                           <Utensils className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-xs font-bold text-orange-600 uppercase tracking-[0.3em]">{event.club}</span>
                     </div>
                     
                     <h3 className="text-3xl md:text-5xl font-black text-gray-900 mb-2 leading-tight uppercase italic group-hover:text-primary transition-all">
                       {event.title}
                     </h3>
                     <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-6 italic">{event.summaryTitle}</p>
                   </div>
                   
                   <div className="shrink-0">
                      <span className="px-4 py-2 bg-orange-500 text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-full shadow-lg">
                         {event.type} Activity
                      </span>
                   </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-background rounded-3xl border border-gray-100">
                   <div className="flex flex-col gap-1">
                     <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                       <Calendar className="h-3 w-3 text-orange-500" /> Event Date
                     </span>
                     <span className="text-sm font-bold text-gray-700">{event.date}</span>
                   </div>
                   <div className="flex flex-col gap-1">
                     <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                       <Users className="h-3 w-3 text-orange-500" /> Count
                     </span>
                     <span className="text-sm font-bold text-gray-700">{event.participants} Members</span>
                   </div>
                   <div className="flex flex-col gap-1">
                     <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                       <Target className="h-3 w-3 text-orange-500" /> Audience
                     </span>
                     <span className="text-sm font-bold text-gray-700">{event.audience}</span>
                   </div>
                   <div className="flex flex-col gap-1">
                     <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                       <Trophy className="h-3 w-3 text-orange-500" /> Status
                     </span>
                     <span className="text-sm font-bold text-green-600 uppercase italic whitespace-nowrap">Completed</span>
                   </div>
                </div>

                <p className="text-gray-500 text-sm md:text-base leading-relaxed border-l-4 border-gray-100 pl-6 group-hover:border-primary transition-colors">
                   {event.summary.substring(0, 220)}...
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                   <button 
                     onClick={() => {
                        setSelectedEvent(event);
                        setActiveImageIdx(0);
                     }}
                     className="w-full sm:w-auto px-10 py-5 bg-[#4338a0] text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-orange-500 transition-all shadow-xl flex items-center justify-center gap-3 group/btn"
                   >
                      Explore event <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-2 transition-transform" />
                   </button>
                   
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-[10px] font-bold text-orange-600 border border-orange-200 shadow-sm">
                         J.M
                      </div>
                      <div className="flex flex-col">
                         <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">Activity Coordinator</span>
                         <span className="text-xs font-bold text-gray-700">{event.coordinators.activity}</span>
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 overflow-y-auto"
          >
            <div className="absolute inset-0 bg-white/95 backdrop-blur-xl" onClick={() => setSelectedEvent(null)} />
            
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="relative w-full max-w-5xl bg-background border border-gray-200 rounded-[50px] shadow-2xl overflow-hidden flex flex-col md:flex-row h-full max-h-[850px]"
            >
               <button 
                 onClick={() => setSelectedEvent(null)}
                 className="absolute top-6 right-6 z-50 p-3 bg-white/80 backdrop-blur-md hover:bg-red-50 text-gray-500 hover:text-primary rounded-full transition-all border border-gray-200 shadow-lg"
               >
                 <X className="h-6 w-6" />
               </button>

               {/* Left Side: Gallery/Placeholder */}
               <div className="w-full md:w-[45%] bg-background/80 relative group/gallery border-r border-gray-100 h-[300px] md:h-auto overflow-hidden flex items-center justify-center">
                   {selectedEvent.images && selectedEvent.images.length > 0 ? (
                      <>
                        <AnimatePresence mode="wait">
                          <motion.img 
                            key={activeImageIdx}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            src={selectedEvent.images[activeImageIdx]} 
                            alt="Event Documentation"
                            className="w-full h-full object-cover transition-all duration-700 cursor-pointer hover:scale-105"
                            onClick={() => setIsFullScreen(true)}
                          />
                        </AnimatePresence>

                        {selectedEvent.images.length > 1 && (
                          <div className="absolute inset-0 flex items-center justify-between px-4 z-40 pointer-events-none">
                             <button
                               onClick={(e) => {
                                 e.stopPropagation();
                                 setActiveImageIdx((prev) => (prev > 0 ? prev - 1 : selectedEvent.images.length - 1));
                               }}
                               className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all border border-white/20 pointer-events-auto"
                             >
                               <ChevronLeft className="h-6 w-6" />
                             </button>
                             <button
                               onClick={(e) => {
                                 e.stopPropagation();
                                 setActiveImageIdx((prev) => (prev < selectedEvent.images.length - 1 ? prev + 1 : 0));
                               }}
                               className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all border border-white/20 pointer-events-auto"
                             >
                               <ChevronRight className="h-6 w-6" />
                             </button>
                          </div>
                        )}
                      </>
                   ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-background p-12 text-center gap-6">
                         <div className="p-8 bg-background rounded-full shadow-inner border border-gray-100">
                            <Soup className="h-16 w-16 text-gray-200" />
                         </div>
                         <div className="space-y-2">
                           <h4 className="text-lg font-bold text-gray-400 uppercase tracking-widest">Media Gallery</h4>
                           <p className="text-gray-300 text-xs font-medium italic">Culinary highlights are being processed. Visual snippets of Swadothsav will arrive soon.</p>
                         </div>
                      </div>
                   )}
                   
                   <div className="absolute top-8 left-8 z-30 pointer-events-none">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full border border-gray-100 shadow-sm">
                         <ImageIcon className="h-3 w-3 text-orange-500" />
                         <span className="text-[10px] font-black text-gray-900 uppercase tracking-widest italic tracking-tighter">Activity Log</span>
                      </div>
                   </div>
               </div>

               {/* Right Side */}
               <div className="flex-1 p-8 md:p-14 overflow-y-auto custom-scrollbar flex flex-col gap-10">
                  <div>
                    <h4 className="flex items-center gap-3 text-orange-600 font-bold text-[10px] uppercase tracking-[0.4em] mb-4">
                       <Info className="h-4 w-4" /> Comprehensive Summary
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed font-medium">
                       {selectedEvent.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-10">
                    <div>
                        <h4 className="flex items-center gap-3 text-primary font-bold text-[10px] uppercase tracking-[0.4em] mb-6">
                           <Target className="h-4 w-4" /> Strategic Objectives
                        </h4>
                        <ul className="space-y-4">
                           {selectedEvent.objectives.map((obj: string, i: number) => (
                             <li key={i} className="flex gap-4">
                                <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-1" />
                                <p className="text-gray-500 text-xs font-semibold leading-relaxed">
                                   {obj}
                                </p>
                             </li>
                           ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="flex items-center gap-3 text-gray-900 font-bold text-[10px] uppercase tracking-[0.4em] mb-6">
                           <Trophy className="h-4 w-4 text-orange-500" /> Program Outcomes
                        </h4>
                        <div className="grid grid-cols-1 gap-4">
                           {selectedEvent.outcomes.map((out: string, i: number) => (
                             <div key={i} className="p-4 bg-background rounded-2xl border border-gray-100 hover:bg-background transition-colors">
                                <span className="text-[10px] font-black text-orange-500/40 mb-1 block uppercase">Outcome 0{i+1}</span>
                                <p className="text-gray-700 text-xs leading-relaxed font-bold">
                                   {out}
                                </p>
                             </div>
                           ))}
                        </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-gray-100 flex flex-wrap gap-8">
                       <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-[10px] font-black text-orange-600">
                             JM
                          </div>
                          <div className="flex flex-col">
                             <span className="text-[9px] text-gray-400 font-bold uppercase">Activity Coordinator</span>
                             <span className="text-xs font-bold text-gray-700 uppercase tracking-tighter">{selectedEvent.coordinators.activity}</span>
                          </div>
                       </div>
                       <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-[10px] font-black text-primary">
                             SV
                          </div>
                          <div className="flex flex-col">
                             <span className="text-[9px] text-gray-400 font-bold uppercase">Forum Head</span>
                             <span className="text-xs font-bold text-gray-700 uppercase tracking-tighter">{selectedEvent.coordinators.forum}</span>
                          </div>
                       </div>
                  </div>
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Screen Image Viewer */}
      <AnimatePresence>
        {isFullScreen && selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4 md:p-8"
            onClick={() => setIsFullScreen(false)}
          >
            <button 
              className="absolute top-6 right-6 p-2 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all z-[210]"
              onClick={(e) => {
                e.stopPropagation();
                setIsFullScreen(false);
              }}
            >
              <X className="h-6 w-6" />
            </button>

            {/* Left Nav */}
            {selectedEvent.images.length > 1 && (
               <button
                 className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all z-[210] backdrop-blur-md"
                 onClick={(e) => {
                   e.stopPropagation();
                   setActiveImageIdx((prev) => (prev > 0 ? prev - 1 : selectedEvent.images.length - 1));
                 }}
               >
                 <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" />
               </button>
            )}

            {/* Right Nav */}
            {selectedEvent.images.length > 1 && (
               <button
                 className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all z-[210] backdrop-blur-md"
                 onClick={(e) => {
                   e.stopPropagation();
                   setActiveImageIdx((prev) => (prev < selectedEvent.images.length - 1 ? prev + 1 : 0));
                 }}
               >
                 <ChevronRight className="h-6 w-6 md:h-8 md:w-8" />
               </button>
            )}

            <motion.img 
              key={`fs-${activeImageIdx}`}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              src={selectedEvent.images[activeImageIdx]}
              alt="Full Screen View"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
