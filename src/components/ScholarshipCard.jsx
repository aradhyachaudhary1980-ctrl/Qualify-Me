import React from 'react';

// ES6 Constants for label mapping
const QUALIFICATION_LABELS = {
  below10: 'Below Class 10',
  class10: 'Class 10',
  class12: 'Class 12',
  ug: 'Undergraduate',
  pg: 'Postgraduate',
  diploma: 'Diploma',
  phd: 'PhD'
};

const CATEGORY_LABELS = {
  general: 'General',
  obc: 'OBC',
  sc: 'SC',
  st: 'ST',
  ews: 'EWS',
  any: 'All categories'
};

// ES6 Arrow helper functions
const getQualificationLabel = (qualValue) => {
  return QUALIFICATION_LABELS[qualValue] || qualValue || 'All qualifications';
};

const getCategoryLabel = (catValue) => {
  return CATEGORY_LABELS[catValue] || catValue || 'All categories';
};

// Reusable ScholarshipCard component demonstrating props destructuring, arrow functions, and JSX
const ScholarshipCard = ({ scholarship }) => {
  // ES6 Destructuring from props
  const {
    name,
    description,
    level,
    state,
    qualifications = [],
    categories = [],
    benefits,
    officialUrl
  } = scholarship || {};

  const isState = level === 'state';
  const badgeClass = isState ? 'badge-peach' : 'badge-mint';
  const iconDoodle = isState ? '🏛️' : '🎓';
  const locationLabel = isState ? state : 'All India';

  const firstQualification = qualifications.length > 0 ? qualifications[0] : '';
  const firstCategory = categories.length > 0 ? categories[0] : 'any';

  return (
    <article className="scheme-card">
      <div className="card-tape" aria-hidden="true"></div>
      <div className="scheme-top">
        <span className="scheme-icon">{iconDoodle}</span>
        <span className={`badge ${badgeClass}`}>
          ✓ {isState ? 'State Scheme' : 'Central Scheme'}
        </span>
      </div>
      <h3>{name}</h3>
      <p>{description}</p>
      <div className="scheme-meta">
        <span className="meta meta-blue">🎓 {getQualificationLabel(firstQualification)}</span>
        <span className="meta meta-peach">📍 {locationLabel}</span>
        <span className="meta meta-lavender">🏷️ {getCategoryLabel(firstCategory)}</span>
      </div>
      <div className="scheme-bottom">
        <div className="financial-aid">
          <small className="aid-label">Financial Aid</small>
          <span className="benefit">💰 {benefits}</span>
        </div>
        <a 
          className="btn btn-secondary btn-sm details-link" 
          href={officialUrl} 
          target="_blank" 
          rel="noopener noreferrer"
        >
          View Details ↗
        </a>
      </div>
    </article>
  );
};

export default ScholarshipCard;
