import { Search } from 'lucide-react'

type ArchiveFiltersProps = {
  periodLabel?: string
  years: string[]
  year: string
  onYearChange: (year: string) => void
  query: string
  onQueryChange: (value: string) => void
  placeholder: string
}

export function ArchiveFilters({ periodLabel = "Academic year", years, year, onYearChange, query, onQueryChange, placeholder }: ArchiveFiltersProps) {
  return (
    <div className="portal-surface grid gap-4 p-4 sm:grid-cols-[minmax(9rem,1fr)_2fr] md:p-5">
      {/* Year Buttons */}
      <label className="grid gap-2 text-sm font-semibold text-foreground">
        {periodLabel}
        <select value={year} onChange={event => onYearChange(event.target.value)}
          className="rounded-lg border bg-background px-3 py-2.5">
          {years.map(option => <option key={option}>{option}</option>)}
        </select>
      </label>
      {/* Search Box */}
      <label className="grid min-w-0 gap-2 text-sm font-semibold text-foreground">
        Search this archive
        <span className="flex items-center gap-2 rounded-lg border bg-background px-3">
          <Search size={16} aria-hidden="true" />
          <input type="search" value={query} onChange={event => onQueryChange(event.target.value)}
            placeholder={placeholder} className="w-full min-w-0 bg-transparent py-2.5 font-normal" />
        </span>
      </label>
    </div>
  )
}
