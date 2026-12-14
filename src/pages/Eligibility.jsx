import React, { useState, useEffect, useRef } from 'react';
import ScholarshipCard from '../components/ScholarshipCard.jsx';
import { scholarships, states } from '../data/scholarships.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const INITIAL_PROFILE = {
  age: '',
  qualification: '',
  category: '',
  state: ''
};

// Exact matching logic from original script.js
const matchScholarships = (input, list) => {
  const age = Number(input.age);
  return list.filter((scheme) => {
    const ageMatch = age >= Number(scheme.minAge) && age <= Number(scheme.maxAge);
    const qualificationMatch = scheme.qualifications.includes(input.qualification);
    const categoryMatch = scheme.categories.includes('any') || scheme.categories.includes(input.category);
    const stateMatch = scheme.level !== 'state' || scheme.state === input.state;
    return ageMatch && qualificationMatch && categoryMatch && stateMatch;
  });
};

const Eligibility = () => {
  // 1. Custom Hook for localStorage reading and writing
  const [savedProfile, setSavedProfile, removeSavedProfile] = useLocalStorage(
    'qualifymePreferences',
    INITIAL_PROFILE
  );

  // Controlled Form Inputs State
  const [formData, setFormData] = useState(INITIAL_PROFILE);

  // Validation Errors State
  const [errors, setErrors] = useState({
    age: '',
    qualification: '',
    category: '',
    state: ''
  });

  // Results State
  const [hasSearched, setHasSearched] = useState(false);
  const [matchedSchemes, setMatchedSchemes] = useState([]);

  // DOM Refs
  const formRef = useRef(null);
  const resultsRef = useRef(null);
  const ageInputRef = useRef(null);

  // 2. Load saved profile from localStorage when Eligibility component mounts using useEffect
  useEffect(() => {
    if (savedProfile) {
      setFormData({
        age: savedProfile.age || '',
        qualification: savedProfile.qualification || '',
        category: savedProfile.category || '',
        state: savedProfile.state || ''
      });
    }
  }, [savedProfile]);

  // 3. Smooth scroll results section into view when search results appear
  useEffect(() => {
    if (hasSearched && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hasSearched, matchedSchemes]);

  // Controlled Input onChange Handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear field error when user updates input
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validation Logic exactly matching vanilla script.js
  const validateForm = () => {
    const newErrors = { age: '', qualification: '', category: '', state: '' };
    let isValid = true;

    if (!formData.age) {
      newErrors.age = 'Please enter your age.';
      isValid = false;
    } else if (Number(formData.age) < 1 || Number(formData.age) > 100) {
      newErrors.age = 'Enter an age between 1 and 100.';
      isValid = false;
    }

    if (!formData.qualification) {
      newErrors.qualification = 'Please select your qualification.';
      isValid = false;
    }

    if (!formData.category) {
      newErrors.category = 'Please select your category.';
      isValid = false;
    }

    if (!formData.state) {
      newErrors.state = 'Please select your state/UT.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // onSubmit Handler - Saves profile via useLocalStorage and computes matches
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Save profile to localStorage via custom hook
    setSavedProfile(formData);

    // Compute matches using existing scholarship logic
    const matches = matchScholarships(formData, scholarships);
    setMatchedSchemes(matches);
    setHasSearched(true);
  };

  // Clear Form Handler - Clears form state and removes localStorage
  const handleClear = () => {
    setFormData(INITIAL_PROFILE);
    setErrors({ age: '', qualification: '', category: '', state: '' });
    setHasSearched(false);
    setMatchedSchemes([]);
    removeSavedProfile();
  };

  // Modify Search Handler
  const handleModifySearch = () => {
    setHasSearched(false);
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
    ageInputRef.current?.focus();
  };

  return (
    <main>
      <section className="page-hero">
        <span className="eyebrow">PERSONALIZED SHORTLIST 🎯</span>
        <h1>
          Find what <span className="highlight-doodle"><em>you qualify for.</em></span> <span className="doodle-sparkle">✨</span>
        </h1>
        <p>Fill in this quick student worksheet and we'll compare your profile against government criteria.</p>
      </section>

      <section className="finder-wrap">
        <form 
          ref={formRef}
          id="eligibilityForm" 
          className="finder-card" 
          noValidate 
          onSubmit={handleSubmit}
        >
          <div className="card-tape" aria-hidden="true"></div>
          <div className="finder-head">
            <span className="step-label">01 · YOUR STUDENT PROFILE ✏️</span>
            <h2>Eligibility Worksheet</h2>
            <p>Takes less than a minute · No signup required ✨</p>
          </div>

          <div className="form-grid">
            {/* Age Field */}
            <div className="field">
              <label htmlFor="age">🎂 Your Age (Years)</label>
              <input 
                ref={ageInputRef}
                id="age" 
                name="age" 
                type="number" 
                min="1" 
                max="100" 
                placeholder="e.g. 20" 
                value={formData.age}
                onChange={handleChange}
                required 
              />
              <small className="error" id="ageError">{errors.age}</small>
            </div>
            
            {/* Qualification Field */}
            <div className="field">
              <label htmlFor="qualification">🎓 Current Qualification</label>
              <select 
                id="qualification" 
                name="qualification" 
                value={formData.qualification}
                onChange={handleChange}
                required
              >
                <option value="">Select qualification level</option>
                <option value="below10">Below Class 10</option>
                <option value="class10">Class 10</option>
                <option value="class12">Class 12</option>
                <option value="ug">Undergraduate (UG)</option>
                <option value="pg">Postgraduate (PG)</option>
                <option value="diploma">Diploma</option>
                <option value="phd">PhD / Research</option>
              </select>
              <small className="error" id="qualificationError">{errors.qualification}</small>
            </div>

            {/* Social Category Field */}
            <div className="field">
              <label htmlFor="category">🏷️ Social Category</label>
              <select 
                id="category" 
                name="category" 
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select social category</option>
                <option value="general">General</option>
                <option value="obc">OBC</option>
                <option value="sc">SC</option>
                <option value="st">ST</option>
                <option value="ews">EWS</option>
              </select>
              <small className="error" id="categoryError">{errors.category}</small>
            </div>

            {/* State Field */}
            <div className="field">
              <label htmlFor="state">📍 State / Union Territory</label>
              <select 
                id="state" 
                name="state" 
                value={formData.state}
                onChange={handleChange}
                required
              >
                <option value="">Select your home State / UT</option>
                {states.map((stateName) => (
                  <option key={stateName} value={stateName}>
                    {stateName}
                  </option>
                ))}
              </select>
              <small className="error" id="stateError">{errors.state}</small>
            </div>
          </div>

          <div className="form-actions">
            <button className="btn btn-primary" type="submit">
              Find My Scholarships ✨
            </button>
            <button 
              className="btn btn-ghost" 
              id="clearForm" 
              type="button"
              onClick={handleClear}
            >
              Clear Form ↺
            </button>
          </div>
          <p className="form-note">
            🔒 Your search is saved only in this browser for your convenience. We respect your privacy.
          </p>
        </form>
      </section>

      {/* Results Section with useRef Attached */}
      {hasSearched && (
        <section 
          ref={resultsRef} 
          id="resultsSection" 
          className="section results-section"
        >
          <div className="row-heading">
            <div>
              <span className="eyebrow">YOUR MATCHED SHORTLIST ✨</span>
              <h2 id="resultsTitle">
                {matchedSchemes.length > 0 ? 'Your eligible schemes' : 'No exact matches'}
              </h2>
            </div>
            <span id="resultCount" className="result-count">
              {`${matchedSchemes.length} scheme${matchedSchemes.length === 1 ? '' : 's'} found`}
            </span>
          </div>

          {matchedSchemes.length > 0 ? (
            <div id="resultsGrid" className="scheme-grid">
              {matchedSchemes.map((scheme) => (
                <ScholarshipCard key={scheme.id} scholarship={scheme} />
              ))}
            </div>
          ) : (
            <div id="emptyResults" className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No exact matches found</h3>
              <p>Try modifying your qualification, category, or state to explore broader opportunities.</p>
              <button 
                id="modifySearch" 
                className="btn btn-secondary" 
                type="button"
                onClick={handleModifySearch}
              >
                Modify Worksheet ✏️
              </button>
            </div>
          )}
        </section>
      )}
    </main>
  );
};

export default Eligibility;
