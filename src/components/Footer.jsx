import { SITE } from "../config.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#home" className="nav__logo">
          SHUBH<span>FIT</span><em>{SITE.tagline}</em>
        </a>
        <p>Discipline. Consistency. Results.</p>
        <nav className="footer__links">
          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </nav>
        <p className="footer__copy">
          © {new Date().getFullYear()} {SITE.name} | {SITE.tagline}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
