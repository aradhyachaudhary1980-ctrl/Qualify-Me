import React, { useState } from 'react';
import { states } from '../data/scholarships.js';
import useLocalStorage from '../hooks/useLocalStorage.js';
import Toast from '../components/Toast.jsx';

const INITIAL_PROFILE = {
name: '',
email: '',
age: '',
state: '',
qualification: '',
course: '',
annualIncome: '',
category: ''
};

const StudentProfile = () => {
const [savedProfile, setSavedProfile, removeSavedProfile] =
useLocalStorage('qualifymeStudentProfile', INITIAL_PROFILE);

const [formData, setFormData] = useState(() => ({
...INITIAL_PROFILE,
...(savedProfile || {})
}));

const [activeTab, setActiveTab] = useState('personal');
const [errors, setErrors] = useState({});
const [successMessage, setSuccessMessage] = useState('');
const [toastMessage, setToastMessage] = useState('');

const handleChange = (e) => {
const { name, value } = e.target;

setFormData((prev) => ({
  ...prev,
  [name]: value
}));

setErrors((prev) => ({
  ...prev,
  [name]: ''
}));

setSuccessMessage('');

};

const validateForm = () => {
const newErrors = {};

Object.entries(formData).forEach(([field, value]) => {
  if (!String(value).trim()) {
    newErrors[field] = 'This field is required.';
  }
});

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (
  formData.email.trim() &&
  !emailPattern.test(formData.email.trim())
) {
  newErrors.email = 'Please enter a valid email address.';
}

const age = Number(formData.age);

if (
  formData.age &&
  (!Number.isInteger(age) || age < 1 || age > 100)
) {
  newErrors.age = 'Please enter an age between 1 and 100.';
}

const income = Number(formData.annualIncome);

if (
  formData.annualIncome !== '' &&
  (!Number.isFinite(income) || income < 0)
) {
  newErrors.annualIncome = 'Please enter a valid annual income.';
}

setErrors(newErrors);

if (Object.keys(newErrors).length > 0) {
  if (
    ['name', 'email', 'age', 'state'].some(
      (field) => newErrors[field]
    )
  ) {
    setActiveTab('personal');
  } else {
    setActiveTab('academic');
  }

  return false;
}

return true;

};

const handleSubmit = (e) => {
e.preventDefault();

if (!validateForm()) {
  setSuccessMessage('');
  setToastMessage('');
  return;
}

const profileToSave = {
  ...formData,
  age: Number(formData.age),
  annualIncome: Number(formData.annualIncome)
};

setSavedProfile(profileToSave);
setFormData(profileToSave);
setSuccessMessage('Profile saved successfully!');
setToastMessage('Profile saved successfully!');

};

const handleReset = () => {
setFormData({ ...INITIAL_PROFILE });
setErrors({});
setSuccessMessage('');
setToastMessage('');
removeSavedProfile();
setActiveTab('personal');
};

const renderField = (label, name, type = 'text', options = null) => (
<div className="field" key={name}>
<label htmlFor={name}>{label}</label>

  {options ? (
    <select
      id={name}
      name={name}
      value={formData[name] ?? ''}
      onChange={handleChange}
      required
      aria-invalid={Boolean(errors[name])}
      aria-describedby={errors[name] ? `${name}-error` : undefined}
    >
      <option value="">Select {label.toLowerCase()}</option>

      {options.map((option) => (
        <option
          key={option.value ?? option}
          value={option.value ?? option}
        >
          {option.label ?? option}
        </option>
      ))}
    </select>
  ) : (
    <input
      id={name}
      name={name}
      type={type}
      value={formData[name] ?? ''}
      onChange={handleChange}
      required
      min={
        name === 'age'
          ? 1
          : name === 'annualIncome'
            ? 0
            : undefined
      }
      max={name === 'age' ? 100 : undefined}
      placeholder={
        name === 'name'
          ? 'Enter your full name'
          : name === 'email'
            ? 'student@example.com'
            : name === 'age'
              ? 'Enter your age'
              : name === 'course'
                ? 'e.g. B.Tech CSE AI & ML'
                : name === 'annualIncome'
                  ? 'Enter annual family income'
                  : ''
      }
      aria-invalid={Boolean(errors[name])}
      aria-describedby={errors[name] ? `${name}-error` : undefined}
    />
  )}

  {errors[name] && (
    <small id={`${name}-error`} className="error" role="alert">
      {errors[name]}
    </small>
  )}
</div>

);

return (
<main>
<Toast
message={toastMessage}
type="success"
onClose={() => setToastMessage('')}
/>

  <section className="page-hero">
    <span className="eyebrow">STUDENT PROFILE ✏️</span>

    <h1>
      Your details,{' '}
      <span className="highlight-doodle">
        <em>your future.</em>
      </span>
    </h1>

    <p>
      Create your student profile to keep your personal and academic
      information together.
    </p>
  </section>

  <section className="finder-wrap">
    <form
      className="finder-card"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="card-tape" aria-hidden="true"></div>

      <div className="finder-head">
        <span className="step-label">YOUR STUDENT DETAILS</span>
        <h2>Student Registration</h2>
        <p>Complete both sections and save your profile.</p>
      </div>

      <div
        className="profile-tabs"
        role="tablist"
        aria-label="Profile sections"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'personal'}
          className={`profile-tab ${
            activeTab === 'personal' ? 'active' : ''
          }`}
          onClick={() => setActiveTab('personal')}
        >
          Personal Details
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'academic'}
          className={`profile-tab ${
            activeTab === 'academic' ? 'active' : ''
          }`}
          onClick={() => setActiveTab('academic')}
        >
          Academic Details
        </button>
      </div>

      {activeTab === 'personal' ? (
        <div className="form-grid" role="tabpanel">
          {renderField('Full Name', 'name')}
          {renderField('Email', 'email', 'email')}
          {renderField('Age', 'age', 'number')}
          {renderField(
            'State / Union Territory',
            'state',
            'text',
            states
          )}
        </div>
      ) : (
        <div className="form-grid" role="tabpanel">
          {renderField('Qualification', 'qualification', 'text', [
            { value: 'below10', label: 'Below Class 10' },
            { value: 'class10', label: 'Class 10' },
            { value: 'class12', label: 'Class 12' },
            { value: 'ug', label: 'Undergraduate (UG)' },
            { value: 'pg', label: 'Postgraduate (PG)' },
            { value: 'diploma', label: 'Diploma' },
            { value: 'phd', label: 'PhD / Research' }
          ])}

          {renderField('Course', 'course')}

          {renderField(
            'Annual Family Income (₹)',
            'annualIncome',
            'number'
          )}

          {renderField('Category', 'category', 'text', [
            { value: 'general', label: 'General' },
            { value: 'obc', label: 'OBC' },
            { value: 'sc', label: 'SC' },
            { value: 'st', label: 'ST' },
            { value: 'ews', label: 'EWS' }
          ])}
        </div>
      )}

      <div className="form-actions">
        {activeTab === 'personal' ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setActiveTab('academic')}
          >
            Next: Academic Details →
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setActiveTab('personal')}
          >
            ← Personal Details
          </button>
        )}

        <button type="submit" className="btn btn-primary">
          Save Profile
        </button>

        <button
          type="button"
          className="btn btn-ghost"
          onClick={handleReset}
        >
          Clear Form ↺
        </button>
      </div>

      {successMessage && (
        <p className="profile-success" role="status">
          ✓ {successMessage}
        </p>
      )}

      <p className="form-note">
        Your profile is stored in this browser using localStorage.
      </p>
    </form>
  </section>
</main>

);
};

export default StudentProfile;