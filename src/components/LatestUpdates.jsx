import React, { useState, useEffect } from 'react';

/**
 * LatestUpdates Component
 * Demonstrates Fetch API, async/await, Promise resolution, response.json(), useState, useEffect, and .map()
 */
const LatestUpdates = () => {
  // 1. Store results and status in useState
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. Load data on mount using useEffect and async/await
  useEffect(() => {
    const fetchUpdates = async () => {
      try {
        setLoading(true);
        // Using fetch() to retrieve updates.json
        const response = await fetch('/updates.json');
        
        if (!response.ok) {
          throw new Error(`Failed to fetch updates (status: ${response.status})`);
        }
        
        // Convert response using response.json()
        const data = await response.json();
        setUpdates(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching scholarship updates:', err);
        setError('Unable to load updates at this time.');
      } finally {
        setLoading(false);
      }
    };

    // Execute the async Promise
    fetchUpdates();
  }, []);

  return (
    <section className="section section-white">
      <div className="section-heading">
        <span className="eyebrow">BULLETIN BOARD 📢</span>
        <h2>Latest Scholarship Updates ✨</h2>
      </div>

      {loading && (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '15px' }}>
          Loading updates...
        </p>
      )}

      {error && (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '15px' }}>
          {error}
        </p>
      )}

      {!loading && !error && updates.length > 0 && (
        <div className="steps-grid">
          {/* Render updates using .map() */}
          {updates.map((item, index) => {
            const badgeClasses = ['badge-lavender', 'badge-mint', 'badge-peach'];
            const badgeClass = badgeClasses[index % badgeClasses.length];

            return (
              <article 
                key={item.id} 
                className={`step-card ${index === 1 ? 'featured' : ''}`}
              >
                <div className="card-tape" aria-hidden="true"></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span className={`badge ${badgeClass}`}>📌 {item.category}</span>
                  <small style={{ fontWeight: 600, color: 'var(--text-muted)' }}>{item.date}</small>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default LatestUpdates;
