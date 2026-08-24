// Srishti - assigned page
import React from 'react';
import { Link } from 'react-router-dom';

export default function HowItWorks() {
  return (
    <main>
      <section className="page-hero">
        <span className="eyebrow">THE QUALIFYME METHOD ✏️</span>
        <h1>
          Simple in. <br />
          <span className="highlight-doodle"><em>Useful out.</em></span> <span className="doodle-sparkle">✨</span>
        </h1>
        <p>QualifyMe turns a few basic student details into a focused, organized shortlist you can explore with confidence.</p>
      </section>

      <section className="section timeline-section">
        <div className="timeline-step">
          <div className="timeline-number">01</div>
          <div>
            <h2>📝 Tell us about yourself</h2>
            <p>Enter your age, current qualification, social category, and state of residence. These are the core criteria that determine government eligibility.</p>
          </div>
        </div>

        <div className="timeline-step">
          <div className="timeline-number">02</div>
          <div>
            <h2>⚙️ We check the criteria</h2>
            <p>Our instant matching logic compares your profile against age limits, academic qualifications, category reservations, and state-level quotas.</p>
          </div>
        </div>

        <div className="timeline-step">
          <div className="timeline-number">03</div>
          <div>
            <h2>📋 Get your shortlist</h2>
            <p>Matching opportunities are displayed as neat study cards with benefits, tags, and verified official portal links.</p>
          </div>
        </div>

        <div className="timeline-step">
          <div className="timeline-number">04</div>
          <div>
            <h2>🚀 Verify and apply</h2>
            <p>QualifyMe is a student discovery tool. Always verify current application windows, income criteria, and document requirements on the official government website.</p>
          </div>
        </div>

        <div className="center-action">
          <Link className="btn btn-primary" to="/eligibility">
            Try the Finder Now ✨
          </Link>
        </div>
      </section>
    </main>
  );
}
