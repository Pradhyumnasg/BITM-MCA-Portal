import Link from "next/link";
export default function LegacyBrand() { return <>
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


</>; }
