
import React, {
  useState,
  useMemo,
  useCallback,
  useEffect,
} from 'react';

import ScholarshipCard from '../components/ScholarshipCard.jsx';
import { useScholarships } from '../context/ScholarshipsContext.jsx';

const ITEMS_PER_PAGE = 4;

// Debounced Search Hook
function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

const Scholarships = () => {
  const { scholarships } = useScholarships();

  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);

  // Wait 400ms after the user stops typing
  const debouncedSearch = useDebounce(searchTerm, 400);

  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleLevelChange = useCallback((e) => {
    setLevelFilter(e.target.value);
  }, []);

  // Filter and sort scholarships
  const filteredScholarships = useMemo(() => {
    const term = debouncedSearch.toLowerCase().trim();

    const result = scholarships.filter((scheme) => {
      const searchableContent = `
        ${scheme.name}
        ${scheme.description}
        ${scheme.state}
        ${scheme.benefits}
      `.toLowerCase();

      const matchesText = searchableContent.includes(term);

      const matchesLevel =
        levelFilter === 'all' || scheme.level === levelFilter;

      return matchesText && matchesLevel;
    });

    if (sortOrder === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOrder === 'name-desc') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [debouncedSearch, levelFilter, sortOrder, scholarships]);

  // Reset page when search, filter or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, levelFilter, sortOrder]);

  // Calculate total pages
  const totalPages = Math.ceil(
    filteredScholarships.length / ITEMS_PER_PAGE
  );

  // Get scholarships for current page
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentScholarships = filteredScholarships.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  // Reset all filters
  const handleReset = () => {
    setSearchTerm('');
    setLevelFilter('all');
    setSortOrder('default');
    setCurrentPage(1);
  };

  return (
    <main>
      <section className="page-hero compact">
        <span className="eyebrow">OPPORTUNITY LIBRARY 📚</span>

        <h1>
          Explore{' '}
          <span className="highlight-doodle">
            <em>scholarships.</em>
          </span>{' '}
          <span className="doodle-sparkle">✨</span>
        </h1>

        <p>
          Search, filter and sort scholarships to find suitable opportunities.
        </p>
      </section>

      <section className="section cream-section">
        <div className="browse-bar">
          <div>
            <label htmlFor="schemeSearch">
              🔍 Search Scholarships
            </label>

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

          <div>
            <label htmlFor="sortOrder">↕️ Sort By</label>

            <select
              id="sortOrder"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="default">Default Order</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>

          <div>
            <label>&nbsp;</label>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleReset}
            >
              Reset Filters
            </button>
          </div>
        </div>

        <p className="results-count">
          Showing{' '}
          <strong>
            {filteredScholarships.length === 0
              ? 0
              : startIndex + 1}
            {'–'}
            {Math.min(
              startIndex + ITEMS_PER_PAGE,
              filteredScholarships.length
            )}
          </strong>{' '}
          of <strong>{filteredScholarships.length}</strong> matching scholarships
        </p>

        {currentScholarships.length > 0 ? (
          <>
            <div id="allSchemes" className="scheme-grid">
              {currentScholarships.map((scholarship) => (
                <ScholarshipCard
                  key={scholarship.id}
                  scholarship={scholarship}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((page) => Math.max(1, page - 1))
                  }
                  disabled={currentPage === 1}
                >
                  ← Previous
                </button>

                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    type="button"
                    key={index + 1}
                    className={
                      currentPage === index + 1 ? 'active-page' : ''
                    }
                    aria-current={
                      currentPage === index + 1 ? 'page' : undefined
                    }
                    onClick={() => setCurrentPage(index + 1)}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((page) =>
                      Math.min(totalPages, page + 1)
                    )
                  }
                  disabled={currentPage === totalPages}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        ) : (
          <div id="emptyResults" className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No scholarships found</h3>
            <p>Try different keywords or change the filters.</p>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleReset}
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
};

export default Scholarships;
