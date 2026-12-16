export default function HODDesk() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <section className="portal-masthead bg-gradient-to-r from-[#4338a0] to-red-900 relative py-20 px-4 mt-16 shadow-lg">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto relative z-10 text-center">
          <h1 className="font-serif text-4xl font-bold text-white md:text-6xl tracking-tight">
            HOD's Desk – MCA Department
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-white/90 font-medium">
            Excellence in teaching, learning, and research
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 md:py-24 px-4 flex-grow bg-[url('https://www.transparenttextures.com/patterns/dust.png')]">
        <div className="container mx-auto max-w-4xl bg-background rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden border border-gray-100">
          <div className="p-8 md:p-14">
            
            <h2 className="text-2xl font-bold text-primary mb-8 font-serif border-b pb-4 border-gray-200">
              Welcome
            </h2>
            
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed font-sans">
              <p>
                The Department is committed to achieving excellence in teaching, learning, and research in the domain of computer applications. Our academic framework is designed in alignment with outcome-based education (OBE), focusing on the attainment of Programme Outcomes (POs), Programme Specific Outcomes (PSOs), and Course Outcomes (COs).
              </p>
              
              <p>
                We emphasize a balanced approach towards theoretical knowledge and practical application through well-structured curriculum delivery, continuous assessment, project-based learning, and industry-oriented activities. The department actively promotes participation in workshops, seminars, internships, and research initiatives to enhance students’ technical competencies and professional skills.
              </p>
              
              <p>
                Our dedicated faculty members adopt innovative pedagogical practices and modern tools to ensure effective knowledge transfer and continuous improvement in academic performance. Regular feedback mechanisms and quality assurance processes are implemented to meet the standards of accreditation bodies such as NAAC and NBA.
              </p>
              
              <p>
                The Department strives to develop competent professionals with strong ethical values, leadership qualities, and a commitment to lifelong learning, thereby contributing effectively to the needs of the industry and society.
              </p>
            </div>

            {/* Signature Area */}
            <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-100 shadow-md shrink-0">
                <img 
                  src="/faculty/girish-kumar.jpg" 
                  alt="Dr. Girish Kumar D" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold text-gray-900 font-serif">Dr. Girish Kumar D</h3>
                <p className="text-primary font-medium mt-1">BE, MTech, PhD</p>
                <p className="text-gray-500 text-sm mt-1 uppercase tracking-wide font-semibold">Head of the Department – MCA</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
