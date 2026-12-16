const initiatives = [
  {
    title: "Student innovation",
    lead: '“Researchathon” — 48 hours of innovation',
    description: "February 2027. Identify problems, review literature, build and validate prototypes, and develop patent ideas.",
  },
  {
    title: "Faculty research culture",
    description: "Engage every faculty member in Ph.D. research, scholar and student guidance, interdisciplinary collaboration, and turning ideas into publications.",
  },
  {
    title: "Research output",
    description: "Publish at least 10 papers in Scopus-indexed journals or conferences and file at least 5 patent applications.",
  },
  {
    title: "Patent prosecution & grant",
    description: "File examination requests, respond to examination reports, and progress towards grant.",
    label: "Ideas to pursue",
    items: ["Unattended static objects in crowded places", "Interdisciplinary technical collaboration", "Smart beverage recommendation system"],
  },
  {
    title: "Commercialization & startups",
    label: "Priority prototypes",
    items: ["Egg adulteration detection", "Fruit freshness and adulteration assessment", "Smart coffee vending machine"],
  },
  {
    title: "Karnataka Coffee Board — startup proposal",
    description: "Seek sponsorship, technical guidance, and pilot support for an emotionally intelligent smart coffee vending machine with mood-aware suggestions and personalized beverages.",
  },
];

const deliverables = ["48-hour hackathon", "10 Scopus publications", "5 patent filings", "3 prototype pathways"];

export default function Roadmap() {
  return (
    <article className="@container overflow-hidden rounded-2xl border-t-4 border-secondary bg-background text-foreground">
      <div className="p-4 @sm:p-6 @3xl:p-8">
        <header>
          <h1 className="text-2xl font-bold uppercase leading-tight @2xl:text-3xl">MCA Research &amp; Innovation Roadmap 2027</h1>
          <p className="mt-2 text-sm text-muted-foreground">Department of Master of Computer Applications | BITM, Ballari | Proposed roadmap: 2026–2027</p>
        </header>

        <p className="my-6 rounded-xl bg-[var(--brand-indigo)] px-4 py-5 text-center text-base font-bold uppercase text-white">
          From research to patents <span aria-hidden="true">|</span> From patents to products <span aria-hidden="true">|</span> From products to startups
        </p>

        <ol className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-3">
          {initiatives.map(({ title, lead, description, label, items }, index) => (
            <li key={title} className="rounded-xl border border-s-4 border-border bg-card p-5 text-card-foreground odd:border-s-secondary even:border-s-[hsl(var(--tone-blue))]">
              <h2 className="mb-3 flex gap-2 text-base font-bold uppercase leading-snug">
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}.</span>{title}
              </h2>
              {lead && <p className="mb-1 text-sm font-semibold">{lead}</p>}
              {description && <p className="text-sm leading-relaxed">{description}</p>}
              {items && (
                <>
                  <p className="mt-2 text-sm font-semibold">{label}</p>
                  <ul className="mt-1 list-disc space-y-1 ps-5 text-sm">
                    {items.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </>
              )}
            </li>
          ))}
        </ol>

        <footer className="mt-6 border-t border-border pt-5 text-center">
          <h2 className="text-base font-bold">Key deliverables</h2>
          <ul className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm font-medium">
            {deliverables.map(item => <li key={item}>{item}</li>)}
          </ul>
        </footer>
      </div>
    </article>
  );
}
