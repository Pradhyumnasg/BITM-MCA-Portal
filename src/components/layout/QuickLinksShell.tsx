'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, ExternalLink, Menu } from 'lucide-react'
import { allNavigation } from '@/data/portal-navigation'
import styles from './QuickLinksShell.module.css'

type ImportedRecord = {
  id: string
  title: string
  summary: string | null
  records: unknown[]
  created_at: string
}

export function QuickLinksShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [imports, setImports] = useState<ImportedRecord[]>([])
  const group = useMemo(
    () => allNavigation.find((candidate) => candidate.prefixes.some((prefix) => pathname.startsWith(prefix))),
    [pathname],
  )

  useEffect(() => {
    setMobileOpen(false)
    if (!group || pathname.startsWith('/review-meeting')) {
      setImports([])
      return
    }
    const controller = new AbortController()
    fetch(`/api/imported-content?path=${encodeURIComponent(pathname)}`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : { items: [] })
      .then((payload) => setImports(payload.items ?? []))
      .catch(() => setImports([]))
    return () => controller.abort()
  }, [group, pathname])

  if (!group || pathname.startsWith('/review-meeting')) return children
  const links = [...group.items]
  if (group.href && !links.some(item => item.href === group.href)) links.unshift({ title: 'Overview', href: group.href })
  const index = links.findIndex(item => item.href === pathname)
  const next = index >= 0 ? links[index + 1] : undefined
  const previous = index > 0 ? links[index - 1] : undefined

  return (
    <div className={group.items.length ? styles.workspace : undefined}>
      {group.items.length > 0 && <>
      <button
        type="button"
        className={styles.mobileToggle}
        onClick={() => setMobileOpen((open) => !open)}
        aria-expanded={mobileOpen}
        aria-controls="workspace-navigation"
      >
        <Menu size={18} /> {group.title} navigation <ChevronDown className={mobileOpen ? 'rotate-180' : ''} size={18} />
      </button>
      <aside id="workspace-navigation" className={`${styles.sidebar} ${mobileOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sectionTitle}><p>In this section</p><h2>{group.title}</h2></div>
        <nav aria-label={`${group.title} section navigation`}>
          {links.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined} className={pathname === item.href ? styles.active : ''}>
              {item.title}
            </Link>
          ))}
        </nav>
      </aside>
      </>}
      <div className={styles.content}>
        {children}
        {imports.length > 0 && (
          <section className={styles.importedPanel} aria-labelledby="imported-content-heading">
            <p className="eyebrow">Published through AI Extractor</p>
            <h2 id="imported-content-heading">Imported updates</h2>
            <div className={styles.importedGrid}>
              {imports.map((item) => (
                <article key={item.id}>
                  <div>
                    <h3>{item.title}</h3>
                    {item.summary && <p>{item.summary}</p>}
                  </div>
                  <span>{item.records.length} record{item.records.length === 1 ? '' : 's'}</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </article>
              ))}
            </div>
          </section>
        )}
        {(previous || next) && <nav className={styles.neighbors} aria-label="Adjacent section pages">
          {previous && <Link href={previous.href}><small>Previous page</small>{previous.title}</Link>}
          {next && <Link href={next.href}><small>Next page</small>{next.title}</Link>}
        </nav>}
      </div>
    </div>
  )
}
