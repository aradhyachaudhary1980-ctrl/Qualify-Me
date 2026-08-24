// Srishti - assigned page
import React, { useState, useMemo, useCallback } from 'react';
import ScholarshipCard from '../components/ScholarshipCard.jsx';
import { scholarships } from '../data/scholarships.js';

const Scholarships = () => {
  // 1. Controlled State for search keyword and level filter
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');

  // 2. Memoized Event Handlers using useCallback
  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleLevelChange = useCallback((e) => {
    setLevelFilter(e.target.value);
  }, []);

  // 3. Memoized filtering of scholarship dataset based on search and level
  const filteredScholarships = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    return scholarships.filter((scheme) => {
      const searchableContent = `${scheme.name} ${scheme.description} ${scheme.state} ${scheme.benefits}`.toLowerCase();
      const matchesText = searchableContent.includes(term);
      const matchesLevel = levelFilter === 'all' || scheme.level === levelFilter;
      return matchesText && matchesLevel;
    });
  }, [searchTerm, levelFilter]);

  return (
    <main>
      <section className="page-hero compact">
        <span className="eyebrow">OPPORTUNITY LIBRARY 📚</span>
        <h1>
          Explore <span className="highlight-doodle"><em>scholarships.</em></span> <span className="doodle-sparkle">✨</span>
        </h1>
        <p>Browse through our collection of illustrative schemes. Filter by keyword or government level.</p>
      </section>

      <section className="section cream-section">
        {/* Controlled Filter Bar */}
        <div className="browse-bar">
          <div>
            <label htmlFor="schemeSearch">🔍 Search schemes by name or keywords</label>
            <input 
              id="schemeSearch" 
              type="search" 
              placeholder="e.g. Postgraduate, Rajasthan, Merit..." 
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          <div>
            <label htmlFor="levelFilter">🏛️ Scheme Level</label>
            <select 
              id="levelFilter" 
              value={levelFilter}
              onChange={handleLevelChange}
            >
              <option value="all">All Levels</option>
              <option value="central">Central Govt</option>
              <option value="state">State Govt</option>
            </select>
          </div>
        </div>

        {/* 4. Conditional Rendering for matching schemes and empty state */}
        {filteredScholarships.length > 0 ? (
          <div id="allSchemes" className="scheme-grid">
            {filteredScholarships.map((scholarship) => (
              <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
            ))}
          </div>
        ) : (
          <div id="emptyResults" className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No scholarships found</h3>
            <p>Try adjusting your search keywords or level filter to explore more opportunities.</p>
          </div>
        )}
      </section>
    </main>
  );
};

export default Scholarships;
