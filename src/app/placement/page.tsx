import Link from 'next/link'
import { placementData } from '@/data/placement'

export default function Placement() {
  const batches = Object.entries(placementData)
  const records = batches.flatMap(([, students]) => students)
  const recruiters = new Set(records.map(student => student.company))

  return (
    <article className="portal-index px-4 sm:px-8">
      <header className="mb-8 border-b border-border pb-6">
        <h1 className="text-4xl font-medium">Placement overview</h1>
        <p className="mt-3 text-muted-foreground">{records.length} placement records across {recruiters.size} recruiting organisations</p>
      </header>
      {batches.map(([batch, students]) => {
        const companies = [...new Set(students.map(student => student.company))]
        return (
          <section key={batch} aria-label={batch} className="mb-8">
            <h2 className="mb-3 flex items-baseline gap-3 text-2xl font-medium tabular-nums">
              {batch}<span className="text-sm font-normal text-muted-foreground">{students.length ? `${students.length} records` : 'No placements listed'}</span>
            </h2>
            {companies.length > 0 && <table className="w-full table-fixed text-left text-sm">
              <caption className="sr-only">Reported placements for {batch}</caption>
              <thead><tr><th className="w-2/5 p-3" scope="col">Recruiter</th><th scope="col" className="p-3">Package</th><th scope="col" className="p-3 text-right">Records</th></tr></thead>
              <tbody>{companies.map(company => {
                const offers = students.filter(student => student.company === company)
                return <tr key={company} className="border-b border-border">
                  <th scope="row" className="p-3 font-medium">{company}</th>
                  <td className="p-3">{[...new Set(offers.map(offer => offer.package))].join(', ')}</td>
                  <td className="p-3 text-right">{offers.length}</td>
                </tr>
              })}</tbody>
            </table>}
          </section>
        )
      })}
      <Link className="font-semibold text-primary underline underline-offset-4" href="/placement/year-wise">View year-wise student placements</Link>
    </article>
  )
}
