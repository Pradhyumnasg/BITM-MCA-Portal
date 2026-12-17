"use client";

import { Link } from "@/review/router";
const logo = "/review-assets/bitm-logo.png";
const mcaLogo = "/review-assets/mca-logo.png";
import { ThemeToggle } from "@/review/components/ThemeToggle";

const Navbar = () => <header className="site-header">
  <div className="portal-brand container px-4 md:px-8 py-4">
    {/* Logo */}
    <Link to="/" className="brand-row" aria-label="Ballari Institute of Technology & Management home">
      <img src={logo} alt="BITM" className="brand-logo" />
      <div className="brand-copy"><p className="college-name">Ballari Institute of Technology &amp; Management</p><p className="college-affiliation">Autonomous Institute Under VTU, Belagavi</p><p className="department-name">Department of Master of Computer Applications</p></div>
      <span className="brand-logo mca-logo-frame"><img src={mcaLogo} alt="MCA Department" className="mca-logo-zoom" /></span>
    </Link>
    <ThemeToggle />
  </div>
</header>;
export default Navbar;
