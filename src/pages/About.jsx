// Srishti - assigned component
import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <main>
      <section className="page-hero">
        <span className="eyebrow">ABOUT QUALIFYME 💛</span>
        <h1>
          Making opportunity <br />
          <span className="highlight-doodle"><em>easier to find.</em></span> <span className="doodle-sparkle">✨</span>
        </h1>
        <p>QualifyMe is a student-focused, friendly eligibility finder created to simplify the Indian scholarship search experience.</p>
      </section>

      <section className="section about-grid">
        <article className="about-card large">
          <div className="card-tape" aria-hidden="true"></div>
          <span className="eyebrow">WHY IT EXISTS 💡</span>
          <h2>Too many opportunities. Too many scattered rules.</h2>
          <p>
            Students and parents often spend countless hours sifting through complex PDFs, circulars, and portals just to understand basic eligibility criteria. QualifyMe brings that essential first step into one clean, friendly interface: tell us about your background, and get an instant shortlist of relevant opportunities.
          </p>
        </article>

        <article className="about-card">
          <div className="card-tape" aria-hidden="true"></div>
          <span className="about-icon">✏️</span>
          <h3>Simple</h3>
          <p>No tedious multi-page forms or logins. Just the key details needed for quick matching.</p>
        </article>

        <article className="about-card">
          <div className="card-tape" aria-hidden="true"></div>
          <span className="about-icon">🎯</span>
          <h3>Personalized</h3>
          <p>Your results are filtered dynamically against your qualification, category, and state.</p>
        </article>
      </section>

      <section className="section disclaimer">
        <span className="eyebrow">IMPORTANT REMINDER 📌</span>
        <h2>QualifyMe is a discovery finder, not an issuing authority.</h2>
        <p>
          The scholarship dataset included in this project is for illustrative and educational purposes. Financial amounts, income ceilings, reservation quotas, and deadlines are subject to change by government authorities. Always verify current details on the National Scholarship Portal (scholarships.gov.in) or respective state portals before applying.
        </p>
        <Link className="btn btn-primary" to="/eligibility">
          Check Your Eligibility ✨
        </Link>
      </section>
    </main>
  );
}
