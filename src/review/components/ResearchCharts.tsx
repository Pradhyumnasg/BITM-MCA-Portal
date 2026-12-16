import { researchPapers } from "@/data/research-papers";

export default function ResearchCharts({ category }: { category: "Journal" | "Conference" }) {
  const total = researchPapers.length;
  const journals = researchPapers.filter(paper => paper.category === "Journal");
  const journalShare = journals.length / total * 100;
  const papers = researchPapers.filter(paper => paper.category === category);
  const counts = new Map<string, number>();
  for (const paper of papers) {
    const label = paper.category === "Journal" ? paper.quartile : `${paper.authors.split(",").length} authors`;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }

  return <div className="mx-auto my-5 grid max-w-5xl gap-4 md:grid-cols-2">
    <figure className="agenda-card" data-tone="teal">
      <figcaption className="mb-5 text-lg font-semibold">Papers by publication type</figcaption>
      <div className="flex flex-wrap items-center gap-6">
        <div aria-hidden="true" className="grid size-28 shrink-0 place-items-center rounded-full"
          style={{ background: `conic-gradient(hsl(var(--tone-teal)) ${journalShare}%, hsl(var(--tone-blue)) 0)` }}>
          <div className="grid size-[84px] content-center justify-items-center rounded-full bg-card">
            <strong className="text-3xl leading-none">{total}</strong><span className="text-xs text-muted-foreground">papers</span>
          </div>
        </div>
        <dl className="min-w-32 flex-1 space-y-3 text-sm">
          {[
            { label: "Journal", count: journals.length, tone: "teal" },
            { label: "Conference", count: total - journals.length, tone: "blue" },
          ].map(({ label, count, tone }) => <div key={label} className="flex justify-between gap-3">
            <dt className="flex items-center gap-2"><span aria-hidden="true" className="size-2.5 rounded-full"
              style={{ backgroundColor: `hsl(var(--tone-${tone}))` }} />{label}</dt>
            <dd className="font-semibold tabular-nums">{count}</dd>
          </div>)}
        </dl>
      </div>
    </figure>
    <figure className="agenda-card" data-tone="teal">
      <figcaption className="mb-5 text-lg font-semibold">{category === "Journal" ? "Journal papers by quartile" : "Conference papers by author count"}</figcaption>
      <dl className="space-y-4">
        {Array.from(counts).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })).map(([label, count]) =>
          <div key={label} className="grid grid-cols-2 gap-y-2 text-sm">
            <dt className="font-medium">{label}</dt>
            <dd className="text-right tabular-nums">{count} of {papers.length}</dd>
            <dd aria-hidden="true" className="metric-track col-span-2">
              <div className="metric-fill" style={{ width: `${count / papers.length * 100}%` }} />
            </dd>
          </div>)}
      </dl>
    </figure>
  </div>;
}
