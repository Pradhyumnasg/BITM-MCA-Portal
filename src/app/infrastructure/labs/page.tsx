import { Laptop, Cpu, MonitorPlay, AppWindow, Server, Wifi, Presentation, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function ComputerLabsPage() {
  return (
    <div className="min-h-screen bg-[#FFE5B4] flex flex-col font-sans">
      
      {/* Hero Section (No Images) */}
      <section className="bg-[#7c0014] relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_0%,_#ffffff_0%,_transparent_60%)]" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-2xl mb-6 backdrop-blur-sm border border-white/20">
            <Laptop className="h-8 w-8 text-white" />
          </div>
          <h1 className="font-sans text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
            Labs, Software & Classroom Infrastructure
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-white/80 text-base md:text-lg font-medium">
            Department of Master of Computer Applications — Ballari Institute of Technology & Management
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-5xl py-12 md:py-20 space-y-12">

        {/* 1. Classroom Infrastructure Section */}
        <section className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-200/80 space-y-6">
          <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
            <div className="p-3.5 bg-orange-50 text-[#7c0014] rounded-2xl border border-orange-100 shadow-xs">
              <Presentation className="h-7 w-7" />
            </div>
            <div>
              <span className="text-[10px] font-black tracking-widest text-[#7c0014] uppercase mb-1 block">
                Infrastructure Overview
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
                Classroom Infrastructure
              </h2>
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed text-sm md:text-base font-medium">
            The MCA Department provides spacious, well-ventilated classrooms designed to support daily academic lectures, technical presentations, and interactive learning.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 bg-orange-50/60 rounded-2xl border border-orange-100 space-y-2">
              <div className="flex items-center gap-2 text-[#7c0014] font-black text-sm">
                <Presentation className="h-4 w-4" />
                <span>Classroom Projection</span>
              </div>
              <p className="text-xs text-gray-600 font-medium">
                Equipped with ceiling-mounted LCD projector units for academic slide presentations and technical lectures.
              </p>
            </div>

            <div className="p-4 bg-red-50/60 rounded-2xl border border-red-100 space-y-2">
              <div className="flex items-center gap-2 text-[#7c0014] font-black text-sm">
                <ShieldCheck className="h-4 w-4" />
                <span>Spacious Lecture Halls</span>
              </div>
              <p className="text-xs text-gray-600 font-medium">
                Well-lit and ventilated lecture rooms with structured seating arrangement for clear view and comfortable seating.
              </p>
            </div>

            <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-100 space-y-2">
              <div className="flex items-center gap-2 text-[#7c0014] font-black text-sm">
                <CheckCircle2 className="h-4 w-4 text-[#7c0014]" />
                <span>Interactive Teaching Boards</span>
              </div>
              <p className="text-xs text-gray-600 font-medium">
                Equipped with whiteboards and traditional writing boards for step-by-step problem solving and interactive classroom discussions.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Computer Laboratory Equipment Specifications Table */}
        <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200/80">
          <div className="bg-white p-6 md:p-8 border-b border-gray-100 flex items-center gap-4">
            <div className="p-3.5 bg-red-50 text-[#7c0014] rounded-2xl border border-red-100 shadow-xs">
              <Server className="h-7 w-7" />
            </div>
            <div>
              <span className="text-[10px] font-black tracking-widest text-[#7c0014] uppercase mb-1 block">
                Computing Facilities
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
                Computer Laboratory Equipment Specifications
              </h2>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/80 text-gray-500 text-xs font-black uppercase tracking-wider border-b border-gray-100">
                  <th className="py-4 px-6">Item Description</th>
                  <th className="py-4 px-6">Specifications</th>
                  <th className="py-4 px-6 text-center">Quantity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700 bg-white">
                
                {/* Monitors */}
                <tr className="hover:bg-orange-50/40 transition-colors">
                  <td className="py-4 px-6 font-extrabold text-gray-900 align-top" rowSpan={3}>Dell HD Monitors</td>
                  <td className="py-4 px-6 font-semibold">18" Display</td>
                  <td className="py-4 px-6 text-center font-black text-gray-900">1</td>
                </tr>
                <tr className="hover:bg-orange-50/40 transition-colors">
                  <td className="py-2 px-6 font-semibold">20" Display</td>
                  <td className="py-2 px-6 text-center font-black text-gray-900">69</td>
                </tr>
                <tr className="hover:bg-orange-50/40 transition-colors">
                  <td className="py-2 px-6 pb-4 font-semibold">22" Display</td>
                  <td className="py-2 px-6 pb-4 text-center font-black text-gray-900">2</td>
                </tr>

                {/* Input Devices */}
                <tr className="hover:bg-orange-50/40 transition-colors">
                  <td className="py-4 px-6 font-extrabold text-gray-900">Dell Wired Keyboards</td>
                  <td className="py-4 px-6 text-gray-500 italic">Standard Multimedia Keyboard</td>
                  <td className="py-4 px-6 text-center font-black text-gray-900">72</td>
                </tr>
                <tr className="hover:bg-orange-50/40 transition-colors">
                  <td className="py-4 px-6 font-extrabold text-gray-900">Dell Wired Optical Mouse</td>
                  <td className="py-4 px-6 text-gray-500 italic">High Precision Optical Sensor</td>
                  <td className="py-4 px-6 text-center font-black text-gray-900">72</td>
                </tr>

                {/* CPUs */}
                <tr className="hover:bg-orange-50/40 transition-colors bg-red-50/30">
                  <td className="py-5 px-6 font-extrabold text-gray-900">Dell Optiplex 5060 Workstations</td>
                  <td className="py-5 px-6">
                    <ul className="space-y-1 text-sm font-medium">
                      <li><span className="font-extrabold text-gray-900">Processor:</span> Intel Core i7 8700 8th Gen CPU @ 3.20GHz</li>
                      <li><span className="font-extrabold text-gray-900">RAM:</span> 16GB DDR4 High Speed Memory</li>
                      <li><span className="font-extrabold text-gray-900">Storage:</span> 512GB High Speed SSD</li>
                    </ul>
                  </td>
                  <td className="py-5 px-6 text-center font-black align-middle text-2xl text-[#7c0014]">72</td>
                </tr>

                {/* Switches Header */}
                <tr className="bg-gray-100/70">
                  <td colSpan={3} className="py-3 px-6 font-black text-gray-800 uppercase text-xs tracking-wider">
                    Gigabit Network Switches & Connectivity
                  </td>
                </tr>
                <tr className="hover:bg-orange-50/40 transition-colors">
                  <td className="py-4 px-6 font-extrabold text-gray-900">TP-LINK Switch</td>
                  <td className="py-4 px-6 font-semibold">24 Ports Gigabit Ethernet</td>
                  <td className="py-4 px-6 text-center font-black text-gray-900">2</td>
                </tr>
                <tr className="hover:bg-orange-50/40 transition-colors">
                  <td className="py-4 px-6 font-extrabold text-gray-900">CISCO Switch</td>
                  <td className="py-4 px-6 font-semibold">42 Ports Enterprise Switch</td>
                  <td className="py-4 px-6 text-center font-black text-gray-900">1</td>
                </tr>

                {/* Air Conditioning Header */}
                <tr className="bg-gray-100/70">
                  <td colSpan={3} className="py-3 px-6 font-black text-gray-800 uppercase text-xs tracking-wider">
                    Climate Control
                  </td>
                </tr>
                <tr className="hover:bg-orange-50/40 transition-colors">
                  <td className="py-4 px-6 font-extrabold text-gray-900">Blue Star Air Conditioner</td>
                  <td className="py-4 px-6 text-gray-500 italic">Heavy-Duty Air Cooling Unit</td>
                  <td className="py-4 px-6 text-center font-black text-gray-900">3</td>
                </tr>

                {/* Projector Header */}
                <tr className="bg-gray-100/70">
                  <td colSpan={3} className="py-3 px-6 font-black text-gray-800 uppercase text-xs tracking-wider">
                    Presentation Equipment
                  </td>
                </tr>
                <tr className="hover:bg-orange-50/40 transition-colors">
                  <td className="py-4 px-6 font-extrabold text-gray-900">Epson Projector</td>
                  <td className="py-4 px-6 text-gray-500 italic">High Definition LCD Room Projector</td>
                  <td className="py-4 px-6 text-center font-black text-gray-900">1</td>
                </tr>

              </tbody>
            </table>
          </div>
        </section>

        {/* 3. System & Application Software Tools Section */}
        <section className="space-y-8">
          
          {/* System Software */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200/80">
            <div className="bg-white p-6 md:p-8 border-b border-gray-100 flex items-center gap-4">
              <div className="p-3.5 bg-orange-50 text-orange-600 rounded-2xl border border-orange-100 shadow-xs">
                <MonitorPlay className="h-7 w-7" />
              </div>
              <div>
                <span className="text-[10px] font-black tracking-widest text-orange-600 uppercase mb-1 block">
                  Software Infrastructure
                </span>
                <h2 className="text-2xl font-black text-gray-900 tracking-tight">
                  System Operating Systems
                </h2>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/80 text-gray-500 text-xs font-black uppercase tracking-wider border-b border-gray-100">
                    <th className="py-4 px-8">Software Name</th>
                    <th className="py-4 px-8 text-right">License Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700 bg-white">
                  <tr className="hover:bg-orange-50/40 transition-colors">
                    <td className="py-4 px-8 font-extrabold text-gray-900 text-base">Windows 11 Pro</td>
                    <td className="py-4 px-8 text-right">
                      <span className="inline-flex px-3.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-black rounded-full border border-emerald-200/80 tracking-wide uppercase">
                        Licensed
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-orange-50/40 transition-colors">
                    <td className="py-4 px-8 font-extrabold text-gray-900 text-base">Ubuntu 24.02 LTS</td>
                    <td className="py-4 px-8 text-right">
                      <span className="inline-flex px-3.5 py-1 bg-orange-50 text-orange-700 text-xs font-black rounded-full border border-orange-200/80 tracking-wide uppercase">
                        Open-Source
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Application Software */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200/80">
            <div className="bg-white p-6 md:p-8 border-b border-gray-100 flex items-center gap-4">
              <div className="p-3.5 bg-red-50 text-[#7c0014] rounded-2xl border border-red-100 shadow-xs">
                <AppWindow className="h-7 w-7" />
              </div>
              <div>
                <span className="text-[10px] font-black tracking-widest text-[#7c0014] uppercase mb-1 block">
                  Development Tools
                </span>
                <h2 className="text-2xl font-black text-gray-900 tracking-tight">
                  Application & Programming Software
                </h2>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/80 text-gray-500 text-xs font-black uppercase tracking-wider border-b border-gray-100">
                    <th className="py-4 px-8">Software Name</th>
                    <th className="py-4 px-8 text-right">License Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700 bg-white">
                  {[
                    { name: "Python 3.x Environment", type: "Open-Source" },
                    { name: "MySQL Server & SQL Workbench", type: "Open-Source" },
                    { name: "Oracle 19c Database", type: "Licensed Enterprise" },
                    { name: "Turbo C++ Compiler", type: "Open-Source" },
                    { name: "VS Code (Visual Studio Code)", type: "Open-Source" },
                    { name: "Android Studio IDE", type: "Open-Source" },
                    { name: "LibreOffice Suite", type: "Open-Source" }
                  ].map((software) => (
                    <tr 
                      key={software.name} 
                      className="hover:bg-orange-50/40 transition-colors"
                    >
                      <td className="py-4 px-8 font-extrabold text-gray-900 text-base">{software.name}</td>
                      <td className="py-4 px-8 text-right">
                        <span className={`inline-flex px-3.5 py-1 text-xs font-black rounded-full border tracking-wide uppercase ${
                          software.type.includes('Licensed') 
                            ? 'bg-amber-50 text-amber-800 border-amber-200' 
                            : 'bg-orange-50 text-orange-700 border-orange-200/80'
                        }`}>
                          {software.type}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
