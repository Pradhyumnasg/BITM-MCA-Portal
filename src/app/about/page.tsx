import { BookOpen, Users, Lightbulb, Award, Target, Eye } from "lucide-react";

export default function AboutMCA() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="portal-masthead bg-[#4338a0] relative py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            About MCA Department
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Excellence in computer applications education since inception
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="bg-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-primary relative after:content-[''] after:absolute after:-bottom-4 after:left-1/2 after:-translate-x-1/2 after:w-16 after:h-1 after:bg-[#4338a0] font-serif text-3xl font-bold mb-12">
              Welcome to MCA
            </h2>
            <div className="mt-8 space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                The Master of Computer Applications (MCA) department is one of
                the premier departments committed to providing world-class
                education in computer science and applications. Established with
                a vision to create industry-ready professionals, our department
                has consistently maintained high academic standards.
              </p>
              <p>
                Our comprehensive curriculum is designed to bridge the gap
                between theoretical knowledge and practical application. We
                offer hands-on experience through state-of-the-art laboratories,
                industry projects, and internship opportunities with leading
                tech companies.
              </p>
              <p>
                The department boasts a team of highly qualified faculty members
                with extensive academic and industry experience. Their guidance
                ensures that students are well-prepared to face the challenges
                of the dynamic IT industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-primary relative after:content-[''] after:absolute after:-bottom-4 after:left-1/2 after:-translate-x-1/2 after:w-16 after:h-1 after:bg-[#4338a0] font-serif text-3xl font-bold mb-16">
            Why Choose Us
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {[
              {
                icon: BookOpen,
                title: "Industry-Aligned Curriculum",
                description: "Curriculum designed in collaboration with industry experts to meet current market demands.",
              },
              {
                icon: Users,
                title: "Expert Faculty",
                description: "Learn from experienced professors and industry practitioners with real-world expertise.",
              },
              {
                icon: Lightbulb,
                title: "Research Opportunities",
                description: "Engage in cutting-edge research in AI, ML, Data Science, and emerging technologies.",
              },
              {
                icon: Award,
                title: "Excellent Placements",
                description: "Strong placement record with top companies recruiting from our campus.",
              },
              {
                icon: Target,
                title: "Modern Infrastructure",
                description: "State-of-the-art labs, library, and computing facilities for hands-on learning.",
              },
              {
                icon: Eye,
                title: "Industry Connect",
                description: "Regular workshops, seminars, and industry visits for practical exposure.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="shadow-md border border-gray-100 rounded-xl bg-background p-6 hover:shadow-lg transition-shadow"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#4338a0]/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
