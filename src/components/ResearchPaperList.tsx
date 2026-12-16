'use client'

import ResearchCharts from '@/review/components/ResearchCharts'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { verifiedFaculty } from '@/data/verified-paper-faculty'
import { researchPapers } from '@/data/research-papers'

type Category = 'Journal' | 'Conference'
type Props = { category?: Category; query?: string; showCharts?: boolean }

export function ResearchPaperList({ category, query = '', showCharts = false }: Props) {
  const [selected, setSelected] = useState<Category>('Journal')
  const active = category ?? selected
  const search = query.trim().toLowerCase()
  const papers = researchPapers.filter(paper =>
    paper.category === active &&
    [paper.title, active, 'quartile' in paper ? paper.quartile : ''].join(' ').toLowerCase().includes(search)
  )

  return (
    <section aria-label="2026 research papers" className="mx-auto max-w-5xl rounded-2xl border bg-card px-5 py-6 text-card-foreground sm:px-8 sm:py-8">
      <header className="flex flex-wrap items-end justify-between gap-5 border-b pb-5">
        <div>
          <p className="mb-1 text-sm text-muted-foreground">January–December 2026</p>
          <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
            {active} papers
          </h2>
        </div>
        {!category && (
          <div role="group" aria-label="Paper category" className="inline-flex flex-wrap gap-1 rounded-lg bg-muted p-1">
            {(['Journal', 'Conference'] as const).map(kind => (
              <button type="button" key={kind} aria-pressed={active === kind} onClick={() => setSelected(kind)}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm">
                {kind} <span className="ml-1 tabular-nums">{researchPapers.filter(paper => paper.category === kind).length}</span>
              </button>
            ))}
          </div>
        )}
      </header>
      {showCharts && <ResearchCharts category={active} />}
      {papers.length ? (
        <ul className="divide-y">
          {papers.map(paper => (
            <li key={paper.url}>
              <a href={paper.url} target="_blank" rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 rounded-sm py-4 focus-visible:outline-2 focus-visible:outline-primary">
                <span className="flex min-w-0 items-baseline gap-3">
                  {'quartile' in paper && (
                    <span className="shrink-0 rounded bg-muted px-2 py-1 text-xs font-semibold text-muted-foreground">{paper.quartile}</span>
                  )}
                  <span className="min-w-0 max-w-[72ch]">
                    <span className="block text-base font-medium leading-relaxed group-hover:underline group-focus-visible:underline">{paper.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      <span className="font-semibold">Faculty authors</span>
                      {' · '}{verifiedFaculty(paper.url) ?? ('faculty' in paper ? paper.faculty : 'Unverified')}
                    </span>
                    {'authors' in paper && <span className="mt-1 block text-sm text-muted-foreground">All authors · {paper.authors}</span>}
                  </span>
                </span>
                <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
              </a>
            </li>
          ))}
        </ul>
      ) : <p className="pt-5 text-muted-foreground">No matching papers.</p>}
    </section>
  )
}
