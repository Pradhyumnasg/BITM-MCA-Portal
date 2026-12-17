import PageHeader from "@/review/components/common/PageHeader";

const modules = [
  {
    name: "Module 1 – Research Methodology",
    theme: "Become a Research Detective",
    individual: "Research Detective Challenge: Each student studies a real-world problem related to AI, cybersecurity, cloud computing or data science, then identifies the research objectives, research type, approach and process.",
    group: "Research Journey Mapping: Each group selects a research topic and develops a visual research-process map from problem identification to conclusion.",
    viva: "Research Defence: Students justify their selected research approach, method and objectives.",
    output: "Individual research brief (1–2 pages); research workflow infographic; individual oral defence.",
  },
  {
    name: "Module 2 – Defining the Research Problem",
    theme: "Research Problem Discovery and Literature Intelligence",
    individual: "Research Gap Hunter: Each student identifies a research problem, searches at least five relevant research papers and identifies one research gap.",
    group: "Literature Review Battle: Each group selects a common research area, compares papers and develops a literature comparison matrix covering objectives, methodologies, findings and limitations.",
    viva: "Why This Research? Students identify what has been researched, existing limitations, the research gap and the proposed contribution.",
    output: "Research gap identification sheet; literature review matrix and conceptual framework; individual viva.",
  },
  {
    name: "Module 3 – Research Design",
    theme: "Design Your Own Research Experiment",
    individual: "Research Design Blueprint: Each student prepares a research design for a given problem, identifying research type, variables, sample size and sampling technique.",
    group: "Sampling Simulation Challenge: Each group selects an appropriate sampling technique for a hypothetical population, conducts a sampling exercise and explains sampling and non-sampling errors.",
    viva: "Design Justification: Students explain their selected research design, experimental method and sampling technique.",
    output: "Research design document; sampling plan and simulation; individual oral defence.",
  },
  {
    name: "Module 4 – Data Collection, Interpretation and Report Writing",
    theme: "From Data to Research Story",
    individual: "Data Collection Investigator: Each student develops a questionnaire or identifies secondary data for a research topic, classifies the information as primary or secondary data and interprets the findings.",
    group: "Mini Research Conference: Each group conducts a small survey or case study, analyses the collected data and prepares a mini research report.",
    viva: "Data Interpretation Defence: Students explain their data collection method, interpretation, findings, limitations and report structure.",
    output: "Questionnaire, data and interpretation; research report and group presentation; individual viva.",
  },
  {
    name: "Module 5 – Intellectual Property (IP) Acts",
    theme: "Become an Innovation and Patent Investigator",
    individual: "IPR Detective: Each student identifies an existing patent, copyright, trademark or industrial design and explains its purpose, ownership and applicable protection.",
    group: "Innovation to IP Challenge: Each group proposes an innovative software or technology solution, determines suitable protection and examines relevant existing patents.",
    viva: "IPR Courtroom: Students defend conclusions in an IP infringement or ownership scenario using relevant provisions of Indian IP laws.",
    output: "IP analysis sheet; innovation proposal and IP protection strategy; individual case-based viva.",
  },
] as const;

const activities = [
  ["Research Poster Exhibition", "Students prepare research posters and explain research ideas to faculty and students. Suitable for Modules 1 and 2."],
  ["Mock Research Conference", "Each group presents findings while other groups act as reviewers and raise questions. Suitable for Modules 2 and 4."],
  ["Research Survey Competition", "All groups use a common topic and compare questionnaire design, sampling techniques and findings. Suitable for Modules 3 and 4."],
  ["Patent Search Competition", "Students search Google Patents or WIPO and identify an existing patent related to a proposed MCA project. Suitable for Module 5."],
  ["Research Debate", "Students debate topics such as whether AI-generated research papers can be considered original research, using evidence. Suitable for Modules 1, 2 and 5."],
] as const;

export default function ImplementationStrategyTransitionPage() {
  return <div>
    <PageHeader number="03" title="Implementation Strategy for Transition" description="Research Methodology and IPR · Research-Based Experiential Assessment Model" />
    <div className="container space-y-10 px-4 pb-12 md:px-8">
      <section className="rounded-xl border bg-card p-5 shadow-sm">
        <p className="text-sm leading-relaxed text-muted-foreground">Each module uses a 20-mark model with individual assessment worth 7 marks, group assessment worth 7 marks and viva voce worth 6 marks.</p>
      </section>
      <section className="space-y-5" aria-labelledby="transition-modules">
        <h2 id="transition-modules" className="text-2xl font-semibold">Module-wise implementation</h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {modules.map(module => <article className="rounded-xl border bg-card p-5 shadow-sm" key={module.name}>
            <h3 className="text-lg font-semibold">{module.name}</h3>
            <p className="mt-1 text-sm font-medium text-primary">Theme: {module.theme}</p>
            <dl className="mt-4 space-y-3 text-sm leading-relaxed">
              <div><dt className="font-semibold">Individual assessment · 7 marks</dt><dd className="text-muted-foreground">{module.individual}</dd></div>
              <div><dt className="font-semibold">Group assessment · 7 marks</dt><dd className="text-muted-foreground">{module.group}</dd></div>
              <div><dt className="font-semibold">Viva voce · 6 marks</dt><dd className="text-muted-foreground">{module.viva}</dd></div>
              <div><dt className="font-semibold">Expected output</dt><dd className="text-muted-foreground">{module.output}</dd></div>
            </dl>
            <p className="mt-4 border-t pt-3 text-sm font-semibold">Total: 20 marks</p>
          </article>)}
        </div>
      </section>
      <section aria-labelledby="additional-activities">
        <h2 id="additional-activities" className="mb-4 text-2xl font-semibold">Additional activities</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {activities.map(([title, description]) => <article className="rounded-lg border p-4" key={title}><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-muted-foreground">{description}</p></article>)}
        </div>
      </section>
      <section aria-labelledby="assessment-rubric">
        <h2 id="assessment-rubric" className="mb-4 text-2xl font-semibold">Faculty assessment rubric</h2>
        <div className="overflow-x-auto rounded-xl border bg-card" tabIndex={0} role="region" aria-label="Faculty assessment rubric">
          <table className="w-full min-w-[680px] text-sm">
            <thead><tr className="border-b bg-muted/50 text-left"><th className="px-4 py-3">Individual · 7 marks</th><th className="px-4 py-3">Group · 7 marks</th><th className="px-4 py-3">Viva voce · 6 marks</th></tr></thead>
            <tbody><tr><td className="px-4 py-3 align-top">Conceptual understanding · 2<br />Application and analytical ability · 2<br />Quality of output and originality · 2<br />Documentation and references · 1</td><td className="px-4 py-3 align-top">Technical content and relevance · 2<br />Team collaboration and individual contribution · 2<br />Problem-solving and innovation · 2<br />Presentation and communication · 1</td><td className="px-4 py-3 align-top">Conceptual clarity · 2<br />Justification and critical thinking · 2<br />Application-oriented answers · 2</td></tr></tbody>
          </table>
        </div>
        <p className="mt-3 text-sm font-semibold">Final total: 20 marks per module.</p>
      </section>
    </div>
  </div>;
}
