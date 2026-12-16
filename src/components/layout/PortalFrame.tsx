'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronRight, Compass, Search, X } from 'lucide-react'
import { allNavigation } from '@/data/portal-navigation'
import styles from './PortalFrame.module.css'

const pages = allNavigation.filter(group => !group.upcoming).flatMap(group => [
  ...(group.href ? [{ title: group.title, href: group.href }] : []),
  ...group.items,
].map(page => ({ ...page, section: group.title })))

const directory = Array.from(new Map([
  ...pages,
  ...[
    ['about-mca', 'MCA programme'], ['department-overview', 'Department overview'],
    ['login', 'Sign in'], ['student-portal', 'Student portal'],
  ].map(([slug, title]) => ({ href: '/' + slug, title, section: 'Portal' })),
].map(page => [page.href, page])).values())

export function PortalFrame({ children }: { children: ReactNode }) {
  const path = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const current = directory.find(page => page.href === path)
  const group = allNavigation.find(item => item.prefixes.some(prefix => path === prefix || path.startsWith(prefix + '/')))
  const title = current?.title ?? path.split('/').pop()?.replaceAll('-', ' ')
  const terms = query.toLowerCase().trim().split(/\s+/)
  const matches = directory.filter(page => terms.every(term => (page.title + ' ' + page.section).toLowerCase().includes(term)))
  const openSearch = () => {
    setQuery('')
    dialog.current?.showModal()
    search.current?.focus()
  }

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        openSearch()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])

  return <div className={styles.frame} data-area={path.split('/')[1] || 'home'} data-path={path}>
    <div className={styles.bar}>
      <nav aria-label="Breadcrumb" className={styles.trail}>
        <Link href="/"><Compass size={17} aria-hidden="true" /> Portal</Link>
        {group?.href && group.href !== path && group.href !== '/' && <>
          <ChevronRight size={14} aria-hidden="true" /><Link href={group.href}>{group.title}</Link>
        </>}
        <ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{title || 'Home'}</span>
      </nav>
      <button className={styles.find} onClick={openSearch}><Search size={16} /> Find a page</button>
    </div>
    {children}
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="page-search-heading">
      <header><h2 id="page-search-heading">Find a portal page</h2>
        <button aria-label="Close search" onClick={() => dialog.current?.close()}><X size={20} /></button></header>
      <label className={styles.input}><Search size={18} />
        <input ref={search} type="search" aria-label="Search portal pages" value={query}
          placeholder="Search notes, faculty, journals…" onChange={event => setQuery(event.target.value)} />
      </label>
      <div className={styles.results}>
        {matches.map(page => <Link href={page.href} key={page.href} onClick={() => dialog.current?.close()}>
          <span>{page.title}</span><small>{page.section}</small>
        </Link>)}
        {!matches.length && <p role="status">No pages match “{query}”. Try a section or subject area.</p>}
      </div>
    </dialog>
  </div>
}
