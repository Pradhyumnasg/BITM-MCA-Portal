import { Eye, Target } from "lucide-react";
import { departmentMissions, departmentVision } from "@/data/department-content";

export default function VisionMission() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="portal-masthead bg-[#4338a0] relative py-16 md:py-24">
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
            <div className="shadow-lg border border-gray-100 rounded-xl bg-background p-8 md:p-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#4338a0]/10">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-gray-900">
                  Vision
                </h3>
              </div>
              <p className="leading-relaxed text-gray-600 text-xl italic pl-2 border-l-4 border-primary/50">
                “{departmentVision}”
              </p>
            </div>

            {/* Mission */}
            <div className="shadow-lg border border-gray-100 rounded-xl bg-background p-8 md:p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-background/80">
                  <Target className="h-8 w-8 text-gray-700" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-gray-900">
                  Mission
                </h3>
              </div>
              <ul className="space-y-6">
                {departmentMissions.map((mission, index) => (
                  <li key={mission} className="flex items-start gap-4">
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">M{index + 1}</span>
                    <span className="text-gray-600 leading-relaxed text-lg">{mission}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
