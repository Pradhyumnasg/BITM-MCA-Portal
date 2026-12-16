"use client";

import { ArrowUpRight } from "lucide-react";
import { Link } from "@/review/router";
import PageHeader from "@/review/components/common/PageHeader";
import { reviewSections } from "@/review/data/review-sections";

const Agenda = () => <div>
    <PageHeader number="01" title="Agenda" description="Topics for this review meeting, in discussion order." aside={<span className="eyebrow whitespace-nowrap">Meeting agenda</span>} />
  <div className="container px-4 md:px-8 pb-10">
    {/* Quick Links Grid */}
    {/* Agenda Points */}
    <div className="grid gap-4 sm:grid-cols-2">{reviewSections.map((point, index) => <Link key={point.path} to={point.path} data-tone={point.tone} className="agenda-card group"><span className="section-number">{String(index + 2).padStart(2, "0")}</span><ArrowUpRight className="float-right h-5 w-5" /><h3 className="font-semibold text-lg mt-5 mb-3">{point.name}</h3></Link>)}</div>
  </div>
</div>;
export default Agenda;
