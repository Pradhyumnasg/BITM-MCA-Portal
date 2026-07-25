import { Eye, Target } from "lucide-react";

export default function VisionMission() {
  return (
    <div className="min-h-screen bg-[#FFE5B4]">
      {/* Hero Section */}
      <section className="bg-[#7c0014] relative py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Vision & Mission
          </h1>
        </div>
      </section>

      {/* Vision & Mission Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl space-y-12">
            
            {/* Vision */}
            <div className="shadow-lg border border-gray-100 rounded-xl bg-[#FFE5B4] p-8 md:p-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#7c0014]/10">
                  <Eye className="h-8 w-8 text-[#7c0014]" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-gray-900">
                  Vision
                </h3>
              </div>
              <p className="leading-relaxed text-gray-600 text-xl italic pl-2 border-l-4 border-[#7c0014]/50">
                "To prepare students for the challenges of the future, while fostering innovation and advancing technology, through education"
              </p>
            </div>

            {/* Mission */}
            <div className="shadow-lg border border-gray-100 rounded-xl bg-[#FFE5B4] p-8 md:p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#FFE5B4]/80">
                  <Target className="h-8 w-8 text-gray-700" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-gray-900">
                  Mission
                </h3>
              </div>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <span className="mt-2 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[#7c0014]" />
                  <span className="text-gray-600 leading-relaxed text-lg">
                    To impart high-standard, value-based technical education in all aspects of Computer Applications.
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="mt-2 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[#7c0014]" />
                  <span className="text-gray-600 leading-relaxed text-lg">
                    To cultivate ethical, motivated, and skilled postgraduates through a blend of theoretical knowledge and practical applications.
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="mt-2 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[#7c0014]" />
                  <span className="text-gray-600 leading-relaxed text-lg">
                    To nurture proficient professionals among students, empowering them to serve society through research and innovation.
                  </span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
