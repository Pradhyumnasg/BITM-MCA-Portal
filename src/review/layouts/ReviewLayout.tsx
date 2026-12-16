"use client";

import { useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation } from "@/review/router";
import { ArrowUpRight, List } from "lucide-react";
import { reviewSections } from "@/review/data/review-sections";



export default function ReviewLayout() {
  const { pathname } = useLocation();
  const content = useRef<HTMLDivElement>(null);
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      content.current?.focus({ preventScroll: true });
      content.current?.scrollIntoView({ block: "start", behavior: "instant" });
      previousPath.current = pathname;
    }
  }, [pathname]);
  return <div className="review-layout">
    <aside className="review-sidebar">
      <div className="review-purpose"><h2 className="text-3xl leading-tight">Academic review</h2><p className="text-muted-foreground text-sm leading-relaxed mt-3">Current meeting agenda and section materials.</p></div>
      <nav className="agenda-nav" aria-label="Review agenda">
        <Link to="/review-meeting/agenda" className="eyebrow agenda-heading" aria-current={pathname === "/review-meeting/agenda" ? "page" : undefined}>Agenda</Link>
        <div className="agenda-links">{reviewSections.map(section => <NavLink key={section.path} to={section.path} data-tone={section.tone} className={({ isActive }) => `agenda-link${isActive ? " active" : ""}`}><span className="agenda-icon"><List size={17} aria-hidden="true" /></span><span>{section.name}</span><ArrowUpRight size={15} className="shrink-0 ml-auto" /></NavLink> )}</div>
      </nav>
    </aside>
    <div ref={content} tabIndex={-1} className="review-content" data-tone={reviewSections.find(section => section.path === pathname)?.tone || "blue"}><Outlet /></div>
  </div>;
}
