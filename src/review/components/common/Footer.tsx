"use client";

import { BookOpen, Facebook, GraduationCap, Instagram, MapPin, ShieldCheck } from "lucide-react";
import { Link } from "@/review/router";

import styles from "./Footer.module.css";

const exploreLinks = [
  { name: "About MCA", path: "/about" },
  { name: "Vision & Mission", path: "/vision-mission" },
  { name: "Faculty", path: "/faculty" },
  { name: "Infrastructure", path: "/infrastructure/labs" },
];

const portalLinks = [
  { name: "Review Meeting", path: "/review-meeting" },
  { name: "LMS", path: "/lms/students" },
  { name: "Research", path: "/research" },
  { name: "Placements", path: "/placement" },
];

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.container}>
      <section className={styles.gateway} aria-labelledby="footer-gateway-title">
        <div className={styles.gatewayCopy}>
          <h2 id="footer-gateway-title">MCA academic resources</h2>
          <p>Find semester materials and department review reports.</p>
        </div>
        <div className={styles.gatewayActions}>
          <Link to="/lms/students" className={styles.primaryAction}>Open LMS</Link>
          <Link to="/review-meeting" className={styles.secondaryAction}>Review Meeting</Link>
        </div>
      </section>

      <div className={styles.mainGrid}>
        <section className={styles.brandBlock} aria-label="Department identity">
          <div className={styles.brandMark}>MCA</div>
          <div>
            <p className={styles.institute}>Ballari Institute of Technology &amp; Management</p>
            <h2>Department of Master of Computer Applications</h2>
          </div>
          <p className={styles.brandDescription}>Learning backed by evidence, reflection and steady academic progress.</p>
          <div className={styles.location}><MapPin size={17} aria-hidden="true" /><span>Ballari, Karnataka</span></div>
          <Link className={styles.analyticsLink} to="/social-media-analytics">
            <Instagram size={16} aria-hidden="true" />
            Social Media Analytics
          </Link>
        </section>

        <nav className={styles.linkGroup} aria-label="Explore department">
          <p>Explore</p>
          {exploreLinks.map((link) => <Link key={link.path} to={link.path}>{link.name}</Link>)}
        </nav>

        <nav className={styles.linkGroup} aria-label="Academic portals">
          <p>Academic portals</p>
          {portalLinks.map((link) => <Link key={link.path} to={link.path}>{link.name}</Link>)}
        </nav>

        <section className={styles.highlights} aria-label="Portal highlights">
          <p className={styles.highlightsTitle}>Built around academic work</p>
          <div><BookOpen size={18} aria-hidden="true" /><span><strong>Learning resources</strong><small>Notes, timetable and results</small></span></div>
          <div><GraduationCap size={18} aria-hidden="true" /><span><strong>Student journey</strong><small>Progress across every batch</small></span></div>
          <div><ShieldCheck size={18} aria-hidden="true" /><span><strong>Verified access</strong><small>Role-based portal security</small></span></div>
        </section>
      </div>

      <div className={styles.bottomBar}>
        <p>© {new Date().getFullYear()} BITM MCA Department</p>
        <p>Autonomous Institute under VTU, Belagavi</p>
        <div className={styles.socialLinks} aria-label="Social media links">
          <a
            className={styles.socialLink}
            href="https://www.instagram.com/bitm.mca?bqrl=ZWdwMmMxeHZ3bG1x&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="BITM MCA on Instagram"
          >
            <Instagram size={18} aria-hidden="true" />
            <span>Instagram</span>
          </a>
          <a
            className={styles.socialLink}
            href="https://www.facebook.com/people/MCA-at-BITM-Ballari/61552295120278/#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MCA at BITM Ballari on Facebook"
          >
            <Facebook size={18} aria-hidden="true" />
            <span>Facebook</span>
          </a>
        </div>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top</button>
      </div>

    </div>
  </footer>
);

export default Footer;
