import React from 'react';
import { Link } from 'react-router-dom';
import ScholarshipCard from '../components/ScholarshipCard.jsx';
import LatestUpdates from '../components/LatestUpdates.jsx';
import { useScholarships } from '../context/ScholarshipsContext.jsx';

const Home = () => {
  const { scholarships } = useScholarships();
  const featuredScholarships = scholarships.slice(0, 6);

  return (
    <main>

      {/* SECTION 1: HERO */}
      <section className="hero">
        <div className="hero-copy">

          <svg className="hero-doodle hero-doodle-heart" viewBox="0 0 30 30" width="22" height="22" fill="#F3D6C6" stroke="#2E2E2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 25s-10-6.5-10-13a5.5 5.5 0 0 1 10-3.3 5.5 5.5 0 0 1 10 3.3c0 6.5-10 13-10 13z"/>
          </svg>

          <svg className="hero-doodle hero-doodle-cloud" viewBox="0 0 50 32" width="44" height="26" fill="#FFFFFF" stroke="#2E2E2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 26h26a8 8 0 0 0 2-15.75A11 11 0 0 0 20 8.5 7.5 7.5 0 0 0 12 16a6 6 0 0 0 0 10z"/>
          </svg>

          <svg className="hero-doodle hero-doodle-checklist" viewBox="0 0 32 36" width="28" height="32" fill="#FFFFFF" stroke="#2E2E2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="6" width="24" height="26" rx="4" fill="#EFF9F6"/>
            <path d="M10 4h12v4H10z" fill="#CDEEE6"/>
            <path d="M9 16l2 2 4-4M9 24l2 2 4-4M18 16h6M18 24h6"/>
          </svg>

          <span className="eyebrow">🎒 STUDENT SCHOLARSHIP FINDER · INDIA ✨</span>

          <h1>
            Find what <br />
            <span className="highlight-doodle">
              <em>you qualify for.</em>
            </span>
            <span className="doodle-sparkle">✨</span>
          </h1>

          <p className="hero-text">
            Discover scholarships and government schemes tailored to your
            age, qualification, category, and state. Your friendly student
            planner for financial opportunities.
          </p>

          <div className="hero-actions">
            <Link className="btn btn-primary" to="/eligibility">
              Check My Eligibility ✨
            </Link>

            <Link className="btn btn-secondary" to="/scholarships">
              Explore Scholarships 📚
            </Link>

            <svg className="hero-doodle hero-doodle-arrow" viewBox="0 0 60 30" width="52" height="24" fill="none" stroke="#7C6EE6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 16c14-9 28-7 40 2"/>
              <path d="M40 10l8 8-9 4"/>
            </svg>
          </div>

          <svg className="hero-doodle hero-doodle-pencil" viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="#2E2E2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 28l-2 4 4-2 18-18-2-2L8 28z" fill="#FDECC8"/>
            <path d="M26 10l2 2-2 2-2-2z" fill="#FF7A59"/>
            <path d="M10 26l2 2"/>
          </svg>

        </div>

        {/* HERO ART */}
        <div className="hero-art" aria-hidden="true">

          <svg className="hero-doodle hero-doodle-moon" viewBox="0 0 40 40" width="36" height="36" fill="none" stroke="#2E2E2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 6C13.16 6 6 13.16 6 22s7.16 16 16 16c5.8 0 10.9-3.08 13.68-7.72-1.42.46-2.93.72-4.5.72-8.28 0-15-6.72-15-15 0-3.9 1.48-7.46 3.92-10.14C23.05 6.09 22.53 6 22 6z" fill="#FDECC8"/>
            <path d="M14 20c.5 1 1.5 1 2 0"/>
          </svg>

          <svg className="hero-doodle hero-doodle-plane" viewBox="0 0 44 44" width="38" height="38" fill="none" stroke="#2E2E2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 22l32-14-14 32-4-14-14-4z" fill="#CFE7F5"/>
            <path d="M20 26l18-18"/>
          </svg>

          <svg className="hero-doodle hero-doodle-book" viewBox="0 0 36 30" width="32" height="26" fill="none" stroke="#2E2E2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8c-4-4-12-3-14 0v16c2-3 10-4 14 0 4-4 12-3 14 0V8c-2-3-10-4-14 0z" fill="#C7C4E0"/>
            <path d="M18 8v16"/>
          </svg>

          <svg className="hero-doodle hero-doodle-star1" viewBox="0 0 24 24" width="20" height="20" fill="#FDECC8" stroke="#2E2E2E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>
          </svg>

          <svg className="hero-doodle hero-doodle-star2" viewBox="0 0 24 24" width="18" height="18" fill="#CDEEE6" stroke="#2E2E2E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>
          </svg>

          <div className="orb orb-one"></div>
          <div className="orb orb-two"></div>
          <div className="hero-ring"></div>

          <div className="float-card card-top">
            <div className="card-tape" aria-hidden="true"></div>
            <span className="icon">🎓</span>
            <div>
              <b>Postgraduate Scheme</b>
              <small>Higher Education · Central Support</small>
            </div>
          </div>

          <div className="float-card card-mid">
            <div className="card-tape" aria-hidden="true"></div>
            <span className="icon mint">✓</span>
            <div>
              <b>Likely eligible!</b>
              <small>Based on your student profile</small>
            </div>
          </div>

          <div className="float-card card-bottom">
            <div className="card-tape" aria-hidden="true"></div>
            <span className="icon gold">₹</span>
            <div>
              <b>Central Support</b>
              <small>All India · 2026 Verified</small>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: STATISTICS */}
      <section className="stats-section">
        <div className="stats-grid-spacious">

          <div className="stat-card-spacious mint">
            <div className="card-tape" aria-hidden="true"></div>
            <strong id="schemeCount">{scholarships.length}+</strong>
            <span>Scholarship Schemes</span>
          </div>

          <div className="stat-card-spacious blue">
            <div className="card-tape" aria-hidden="true"></div>
            <strong>28+</strong>
            <span>States Covered</span>
          </div>

          <div className="stat-card-spacious peach">
            <div className="card-tape" aria-hidden="true"></div>
            <strong>100%</strong>
            <span>Free to Use</span>
          </div>

        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS */}
      <section className="section section-white">

        <div className="section-heading">
          <span className="eyebrow">SIMPLE 3-STEP PROCESS ✏️</span>
          <h2>Find your scholarships in 3 simple steps ✨</h2>
        </div>

        <div className="steps-grid">

          <article className="step-card">
            <div className="card-tape" aria-hidden="true"></div>
            <span>01</span>
            <h3>Tell us about yourself</h3>
            <p>Enter your age, qualification, category and state.</p>
          </article>

          <article className="step-card featured">
            <div className="card-tape" aria-hidden="true"></div>
            <span>02</span>
            <h3>We check your eligibility</h3>
            <p>Our matching system compares your profile with scholarship requirements.</p>
          </article>

          <article className="step-card">
            <div className="card-tape" aria-hidden="true"></div>
            <span>03</span>
            <h3>Discover your matches</h3>
            <p>See scholarships that may be suitable for your profile.</p>
          </article>

        </div>

        <div className="center-action">
          <Link className="text-link" to="/how-it-works">
            Learn how the matching system works →
          </Link>
        </div>

      </section>

      {/* SECTION 4: FEATURED SCHOLARSHIPS */}
      <section className="section section-dots">

        <div className="section-heading row-heading">

          <div>
            <span className="eyebrow">HANDPICKED FOR STUDENTS 🌟</span>
            <h2>Explore scholarship opportunities 🎓</h2>
          </div>

          <Link className="text-link" to="/scholarships">
            Explore all {scholarships.length}+ schemes →
          </Link>

        </div>

        <div id="featuredSchemes" className="scheme-grid">

          {featuredScholarships.map((scholarship) => (
            <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
            />
          ))}

        </div>

      </section>

      {/* SECTION 5: WHY QUALIFYME */}
      <section className="section section-white">

        <div className="section-heading">
          <span className="eyebrow">STUDENT-FIRST PLATFORM 💜</span>
          <h2>Why students choose QualifyMe 💜</h2>
        </div>

        <div className="why-grid">

          <article className="why-card">
            <div className="card-tape" aria-hidden="true"></div>
            <div className="why-icon">⚡</div>
            <h3>Easy to Use</h3>
            <p>Simple eligibility questions designed for students.</p>
          </article>

          <article className="why-card">
            <div className="card-tape" aria-hidden="true"></div>
            <div className="why-icon">🎯</div>
            <h3>Personalized Matches</h3>
            <p>Find opportunities based on your profile.</p>
          </article>

          <article className="why-card">
            <div className="card-tape" aria-hidden="true"></div>
            <div className="why-icon">🎓</div>
            <h3>Student Friendly</h3>
            <p>Clear information without complicated terminology.</p>
          </article>

          <article className="why-card">
            <div className="card-tape" aria-hidden="true"></div>
            <div className="why-icon">💛</div>
            <h3>Free to Explore</h3>
            <p>Discover scholarship opportunities without paying.</p>
          </article>

        </div>

      </section>

      {/* SECTION 6: GOVERNMENT SCHOLARSHIP PORTALS */}
      <section className="section section-dots">

        <div className="section-heading">
          <span className="eyebrow">OFFICIAL GOVERNMENT SOURCES 🇮🇳</span>
          <h2>Explore Government Scholarships</h2>
          <p>
            Discover central and state government schemes through
            official government platforms.
          </p>
        </div>

        <div className="steps-grid">

          <article className="step-card">
            <div className="card-tape" aria-hidden="true"></div>
            <span>🎓</span>
            <h3>National Scholarship Portal</h3>
            <p>
              Explore central and state scholarship opportunities
              through the National Scholarship Portal.
            </p>

            <a
              className="text-link"
              href="https://scholarships.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Official Portal →
            </a>
          </article>

          <article className="step-card featured">
            <div className="card-tape" aria-hidden="true"></div>
            <span>🇮🇳</span>
            <h3>myScheme Government Portal</h3>
            <p>
              Discover government schemes based on your
              eligibility and personal profile.
            </p>

            <a
              className="text-link"
              href="https://www.myscheme.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore Government Schemes →
            </a>
          </article>

          <article className="step-card">
            <div className="card-tape" aria-hidden="true"></div>
            <span>📊</span>
            <h3>Government Open Data</h3>
            <p>
              Explore publicly available datasets from
              different government departments.
            </p>

            <a
              className="text-link"
              href="https://data.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore Open Data →
            </a>
          </article>

        </div>

      </section>

      {/* SECTION 7: LATEST SCHOLARSHIP UPDATES */}
      <LatestUpdates />

      {/* SECTION 8: CALL TO ACTION */}
      <section className="cta-section">

        <div className="cta-banner">

          <div className="card-tape" aria-hidden="true"></div>

          <svg className="cta-doodle cta-doodle-plane" viewBox="0 0 44 44" width="40" height="40" fill="none" stroke="#2E2E2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 22l32-14-14 32-4-14-14-4z" fill="#CFE7F5"/>
            <path d="M20 26l18-18"/>
          </svg>

          <svg className="cta-doodle cta-doodle-pencil" viewBox="0 0 36 36" width="32" height="32" fill="none" stroke="#2E2E2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 28l-2 4 4-2 18-18-2-2L8 28z" fill="#FDECC8"/>
            <path d="M26 10l2 2-2 2-2-2z" fill="#FF7A59"/>
            <path d="M10 26l2 2"/>
          </svg>

          <svg className="cta-doodle cta-doodle-star1" viewBox="0 0 24 24" width="22" height="22" fill="#FDECC8" stroke="#2E2E2E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>
          </svg>

          <svg className="cta-doodle cta-doodle-star2" viewBox="0 0 24 24" width="18" height="18" fill="#CDEEE6" stroke="#2E2E2E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>
          </svg>

          <div className="cta-banner-content">

            <span className="eyebrow">START YOUR SEARCH 🚀</span>

            <h2>Ready to find opportunities made for you? ✨</h2>

            <p>
              Tell us a little about yourself and discover
              scholarships that may match your profile.
            </p>

            <Link className="btn btn-primary" to="/eligibility">
              Check My Eligibility →
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Home;