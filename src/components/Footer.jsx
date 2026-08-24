// Srishti - assigned component
import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link className="brand" to="/">
          <span className="brand-mark">Q</span>
          <span>Qualify<span className="brand-accent">Me</span></span>
        </Link>
        <p>Helping students discover scholarship opportunities.</p>
      </div>
      <div>
        <h4>Quick Links</h4>
        <Link to="/">Home</Link>
        <Link to="/scholarships">Scholarships</Link>
        <Link to="/eligibility">Check Eligibility</Link>
      </div>
      <div>
        <h4>Learn</h4>
        <Link to="/how-it-works">How It Works</Link>
        <Link to="/about">About</Link>
      </div>
      <div>
        <h4>Scholarship Disclaimer</h4>
        <p className="footer-note">📌 Information is illustrative demo data. Always verify current eligibility, deadlines, and requirements on official government portals before applying.</p>
      </div>

      <div className="footer-bottom">
        <span className="footer-copy">© 2026 QualifyMe. All rights reserved.</span>
        <span className="footer-copy">Handcrafted with 💛 for Indian students</span>
      </div>
    </footer>
  );
}
