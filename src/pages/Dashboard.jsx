import React from 'react';
import { Link } from 'react-router-dom';
import { scholarships } from '../data/scholarships.js';
import useLocalStorage from '../hooks/useLocalStorage.js';

export default function Dashboard() {
const [preferences] = useLocalStorage('qualifymeStudentProfile', {});
const [savedScholarships] = useLocalStorage('savedScholarships', []);

const hasProfile = Boolean(preferences?.name?.trim());

const savedCount = hasProfile && Array.isArray(savedScholarships)
  ? savedScholarships.length
  : 0;

return (
<main className="dashboard-page">
<section className="dashboard-header">
<div>
<p className="dashboard-eyebrow">STUDENT DASHBOARD</p>
<h1>Welcome to Qualify Me!</h1>
<p>
Explore scholarship opportunities and keep your student
preferences in one place.
</p>
</div>

    <Link to="/eligibility" className="btn btn-primary">
      Check Eligibility
    </Link>
  </section>

  <section className="dashboard-stats">
    <article className="dashboard-stat-card">
      <span>Total Scholarships</span>
      <h2>{scholarships.length}</h2>
      <p>Available in our demo dataset</p>
    </article>

<article className="dashboard-stat-card">
  <span>Saved Scholarships</span>
  <h2>{savedCount}</h2>
  <p>
    {hasProfile
      ? 'Your saved opportunities'
      : 'Create your profile to get started'}
  </p>
</article>

    <article className="dashboard-stat-card">
      <span>Your State</span>
      <h2>{preferences?.state || 'Not added'}</h2>
      <p>Based on your saved preferences</p>
    </article>
  </section>

  <section className="dashboard-section">
    <p className="dashboard-eyebrow">YOUR NEXT STEP</p>
    <h2>Find scholarships for you</h2>
    <p>
      Visit the scholarships page to explore available opportunities,
      or check your eligibility using your preferences.
    </p>

    <div className="dashboard-actions">
      <Link to="/scholarships" className="btn btn-primary">
        Explore Scholarships
      </Link>

      <Link to="/eligibility" className="btn btn-secondary">
        Check Eligibility
      </Link>
    </div>
  </section>

  <section className="dashboard-section">
    <p className="dashboard-eyebrow">YOUR DETAILS</p>
    <h2>Profile Overview</h2>

<div className="dashboard-profile">
  <p>
    <strong>Full Name:</strong>{' '}
    {preferences?.name || 'Not added'}
  </p>

  <p>
    <strong>Email:</strong>{' '}
    {preferences?.email || 'Not added'}
  </p>

  <p>
    <strong>Age:</strong>{' '}
    {preferences?.age || 'Not added'}
  </p>

  <p>
    <strong>State:</strong>{' '}
    {preferences?.state || 'Not added'}
  </p>

  <p>
    <strong>Qualification:</strong>{' '}
    {preferences?.qualification || 'Not added'}
  </p>

  <p>
    <strong>Course:</strong>{' '}
    {preferences?.course || 'Not added'}
  </p>

  <p>
    <strong>Category:</strong>{' '}
    {preferences?.category || 'Not added'}
  </p>

  <p>
    <strong>Annual Family Income:</strong>{' '}
    {preferences?.annualIncome !== '' &&
    preferences?.annualIncome != null
      ? `₹${preferences.annualIncome}`
      : 'Not added'}
  </p>
</div>

    <Link to="/eligibility" className="btn btn-secondary">
      Update Preferences
    </Link>
  </section>
</main>

);
}
