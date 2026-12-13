import React from 'react';
import { Link } from 'react-router-dom';
import { useScholarships } from '../context/ScholarshipsContext.jsx';
import { useSavedScholarships } from '../context/SavedScholarshipsContext.jsx';
import ScholarshipCard from '../components/ScholarshipCard.jsx';

export default function SavedScholarships() {
  const { scholarships } = useScholarships();
  const { savedIds } = useSavedScholarships();

  const savedScholarships = scholarships.filter((scholarship) =>
    savedIds.includes(scholarship.id)
  );

  return (
    <main className="saved-page">
      <h1>Saved Scholarships 💜</h1>
      <p>Your favourite scholarships, all in one place.</p>

      {savedScholarships.length === 0 ? (
        <div className="empty-saved">
          <h2>No saved scholarships yet!</h2>
          <p>
            Save scholarships from the Scholarships page to see them here.
          </p>
          <Link to="/scholarships">Explore Scholarships →</Link>
        </div>
      ) : (
        <div className="scholarship-grid">
          {savedScholarships.map((scholarship) => (
            <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
            />
          ))}
        </div>
      )}
    </main>
  );
}
