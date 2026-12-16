"use client";

import Image from "next/image";
import styles from "./Campus.module.css";
import { Link } from "@/review/router";
import { ArrowRight, BookOpen, Download, Lightbulb, Users, FlaskConical, BriefcaseBusiness } from "lucide-react";
import { departmentMissions, departmentVision } from "@/data/department-content";
const campus = "/review-assets/college-building.webp";

const Index = () => <div className="home-page">
  {/* Hero Section */}
  <section className="container px-4 md:px-8 pt-6 pb-10">
    <div className={styles.cover}>
      <Image src={campus} alt="BITM campus in Ballari" fill sizes="100vw" priority className={styles.photo} />
      <div className={styles.copy}>
        <p className={styles.location}>BITM <span>/</span> Ballari</p>
        <h1>Computer<br /><span>Applications</span></h1>
        <p className={styles.intro}>Explore the MCA programme, meet your faculty and find materials for your semester.</p>
        <div className="hero-actions">
          <Link to="/student-portal" className="hero-cta">Open student portal</Link>
          <Link to="/about-mca" className={styles.secondary}>Meet the department</Link>
        </div>
      </div>
    </div>
  </section>
  <section className="container px-4 md:px-8 pb-10" aria-labelledby="portal-heading">
    <div className={styles.sectionHeading}><div><h2 id="portal-heading">Department directory</h2></div><Link to="/department-overview" className={styles.headingLink}>Department overview <ArrowRight size={16} aria-hidden="true" /></Link></div>
    <div className={styles.directory}>{[
      { icon: BookOpen, title: "Student & LMS", description: "Study materials, timetables and semester results.", path: "/student-portal" },
      { icon: FlaskConical, title: "Research", description: "Publications, patents and faculty contributions.", path: "/research" },
      { icon: BriefcaseBusiness, title: "Placements", description: "Recruiters, reported packages and year-wise records.", path: "/placement" },
    ].map(item => <Link key={item.path} to={item.path} className={styles.tile}><div className={styles.tileTop}><item.icon size={20} strokeWidth={1.5} aria-hidden="true" /></div><h3>{item.title}</h3><p>{item.description}</p><ArrowRight className={styles.tileArrow} size={18} aria-hidden="true" /></Link>)}</div>
  </section>
  {/* Stats Section */}
  <section className="container px-4 md:px-8"><div className="home-stats">{[["250+", "Students"], ["10+", "Faculty members"], ["10+", "Events yearly"]].map(([value, label]) => <div key={label}><p>{value}</p><span>{label}</span></div>)}</div></section>
  {/* Department Information */}
  <section className="container px-4 md:px-8 py-14 md:py-20" aria-labelledby="department-heading">
    <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
      <div><p className="eyebrow">Our department</p><h2 id="department-heading" className="text-4xl md:text-5xl mt-5">Master of Computer Applications</h2><p className="mt-6 text-muted-foreground leading-relaxed">The MCA department at BITM combines computer science foundations with practical application. Students build their skills through laboratory work, industry projects, and internship opportunities.</p><p className="mt-4 text-muted-foreground leading-relaxed">Faculty guide students in programming, problem solving, and research in AI, machine learning, and data science.</p><Link to="/about-mca" className="btn-primary inline-flex gap-3 mt-7">Explore the department<ArrowRight size={17} /></Link></div>
      <div className="space-y-5">
        <article className="agenda-card" data-tone="teal"><p className="eyebrow mb-3">Our vision</p><p className="text-muted-foreground leading-relaxed">{departmentVision}</p></article>
        <article className="agenda-card" data-tone="violet"><p className="eyebrow mb-3">Our mission</p><ul className="space-y-4 text-muted-foreground leading-relaxed">{departmentMissions.map((mission, index) => <li key={mission}><strong className="text-foreground">M{index + 1}:</strong> {mission}</li>)}</ul></article>
        <a href="/review-files/documents/mca-vision-and-mission.docx" download className="inline-flex items-center gap-2 text-sm font-semibold text-primary"><Download size={16} aria-hidden="true" />Download vision and mission document</a>
      </div>
    </div>
    <div className="grid gap-5 md:grid-cols-3 mt-10">{[
      { icon: BookOpen, title: "Applied learning", description: "Connect classroom concepts with hands-on laboratory work and industry projects.", tone: "blue" },
      { icon: Users, title: "Faculty guidance", description: "Learn with faculty who bring academic and industry experience to the classroom.", tone: "amber" },
      { icon: Lightbulb, title: "Research and innovation", description: "Explore AI, machine learning, data science, and emerging technologies.", tone: "teal" },
    ].map(item => <article key={item.title} data-tone={item.tone} className="agenda-card"><item.icon className="h-6 w-6 mb-4 text-[hsl(var(--section-tone))]" /><h3 className="font-semibold text-lg mb-2">{item.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p></article>)}</div>
  </section>
  {/* About Preview */}
  <section className="container px-4 md:px-8 pb-16" aria-labelledby="about-bitm-heading">
    <div className="grid gap-5 border-t pt-8 md:grid-cols-[1fr_2fr]">
      <h2 id="about-bitm-heading" className="text-3xl md:text-4xl">About BITM</h2>
      <p className="max-w-prose leading-relaxed text-muted-foreground">
        Ballari Institute of Technology &amp; Management is an autonomous institution in Ballari, Karnataka.
        It offers undergraduate engineering degrees and postgraduate programmes in management and computer applications.
        Students can also pursue doctoral research through its research centres.
      </p>
    </div>
  </section>
</div>;
export default Index;
