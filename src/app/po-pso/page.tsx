export default function POandPSO() {
  const outcomes = [
    {
      title: "Foundation Knowledge",
      description: "Apply knowledge of mathematics, programming logic and coding fundamentals for solution architecture and problem solving."
    },
    {
      title: "Problem Analysis",
      description: "Identify, review formulate and analyse problems for primarily focusing on customer requirements using critical thinking frameworks."
    },
    {
      title: "Development of Solutions",
      description: "Design, develop and investigate problems with as an innovative approach for solutions incorporating ESG/SDG goals."
    },
    {
      title: "Modern Tool Usage",
      description: "Select, adapt and apply modern computational tools such as development of algorithms with an understanding of the limitations including human biases."
    },
    {
      title: "Individual and Team Work",
      description: "Function and communicate effectively as an individual or a team leader in diverse and multidisciplinary groups. Use methodologies such as agile."
    },
    {
      title: "Project Management and Finance",
      description: "Use the principles of project management such as scheduling, work breakdown structure and be conversant with the principles of Finance for profitable project management."
    },
    {
      title: "Ethics",
      description: "Commit to professional ethics in managing software projects with financial aspects. Learn to use new technologies for cyber security and insulate customers from malware."
    },
    {
      title: "Life-long Learning",
      description: "Change management skills and the ability to learn, keep up with contemporary technologies and ways of working."
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="portal-masthead bg-[#4338a0] relative py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Program Outcomes
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/80 text-lg">
            What our students achieve upon completion of the MCA program
          </p>
        </div>
      </section>

      {/* Program Outcomes Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto mt-8 max-w-4xl">
            <ul className="space-y-6">
              {outcomes.map((outcome, index) => (
                <li
                  key={index}
                  className="flex flex-col sm:flex-row items-start gap-4 rounded-xl bg-background p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#4338a0]/10 text-xl font-black text-primary">
                    {index + 1}
                  </span>
                  <div className="pt-2">
                    <h4 className="font-semibold text-gray-900 text-xl mb-2">{outcome.title}</h4>
                    <p className="text-gray-600 leading-relaxed text-[15px]">{outcome.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
