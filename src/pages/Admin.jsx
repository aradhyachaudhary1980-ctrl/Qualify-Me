
import React, { useState } from 'react';
import { useScholarships } from '../context/ScholarshipsContext.jsx';
import Modal from '../components/Modal.jsx';

const initialForm = {
  name: '',
  description: '',
  level: 'central',
  state: '',
  benefits: '',
  officialUrl: '',
};

export default function Admin() {
  const {
    scholarships,
    addScholarship,
    deleteScholarship,
    updateScholarship,
  } = useScholarships();

  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // Reset form
  const resetForm = () => {
    setFormData({ ...initialForm });
    setEditingId(null);
    setError('');
  };

  // Close modal
  const closeModal = () => {
    setModalOpen(false);
    resetForm();
  };

  // Open Add Scholarship modal
  const openAddModal = () => {
    resetForm();
    setMessage('');
    setError('');
    setModalOpen(true);
  };

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError('');
    setMessage('');
  };

  // Validate and submit form
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setMessage('');

    if (
      !formData.name.trim() ||
      !formData.description.trim() ||
      !formData.benefits.trim() ||
      !formData.officialUrl.trim()
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    if (
      formData.level === 'state' &&
      !formData.state.trim()
    ) {
      setError('Please enter the state name.');
      return;
    }

    // Validate website URL
    try {
      const url = new URL(formData.officialUrl.trim());

      if (!['http:', 'https:'].includes(url.protocol)) {
        throw new Error('Invalid URL');
      }
    } catch {
      setError('Please enter a valid website URL.');
      return;
    }

    const scholarshipData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      level: formData.level,

      state:
        formData.level === 'state'
          ? formData.state.trim()
          : 'any',

      benefits: formData.benefits.trim(),
      officialUrl: formData.officialUrl.trim(),

      minAge: 15,
      maxAge: 40,
      qualifications: ['ug'],
      categories: ['any'],
      deadline: 'Not specified',
      verifiedOn: 'Pending verification',
    };

    try {
      if (editingId !== null) {
        await updateScholarship(editingId, scholarshipData);
        setMessage('Scholarship updated successfully! ✨');
      } else {
        await addScholarship(scholarshipData);
        setMessage('Scholarship added successfully! 🎉');
      }

      closeModal();
    } catch (err) {
      console.error('Scholarship save error:', err);
      setError('Something went wrong. Please try again.');
    }
  };

  // Open Edit Scholarship modal
  const handleEdit = (scholarship) => {
    setFormData({
      name: scholarship.name || '',
      description: scholarship.description || '',
      level: scholarship.level || 'central',

      state:
        scholarship.state === 'any'
          ? ''
          : scholarship.state || '',

      benefits: scholarship.benefits || '',
      officialUrl: scholarship.officialUrl || '',
    });

    setEditingId(scholarship.id);
    setMessage('');
    setError('');
    setModalOpen(true);
  };

  // Delete scholarship
  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${name}"?`
    );

    if (!confirmed) return;

    try {
      await deleteScholarship(id);

      if (editingId === id) {
        closeModal();
      }

      setMessage('Scholarship deleted successfully! 🗑️');
      setError('');
    } catch (err) {
      console.error('Delete error:', err);
      setError('Unable to delete scholarship. Please try again.');
    }
  };

  return (
    <main className="admin-page">

      {/* Admin Header */}
      <section className="page-hero compact">

        <span className="eyebrow">
          ADMIN PANEL ⚙️
        </span>

        <h1>
          Manage{' '}
          <span className="highlight-doodle">
            Scholarships
          </span>
        </h1>

        <p>
          Add, edit and manage scholarship opportunities.
        </p>

        <button
          type="button"
          className="btn btn-primary"
          onClick={openAddModal}
        >
          ➕ Add New Scholarship
        </button>

      </section>

      {/* Success Message */}
      {message && (
        <p
          role="status"
          className="admin-success"
        >
          {message}
        </p>
      )}

      {/* Error Message */}
      {error && !modalOpen && (
        <p
          role="alert"
          className="admin-error"
        >
          {error}
        </p>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={
          editingId !== null
            ? '✏️ Edit Scholarship'
            : '➕ Add New Scholarship'
        }
      >

        <form
          className="admin-form"
          onSubmit={handleSubmit}
        >

          {/* Modal Error */}
          {error && (
            <p
              role="alert"
              className="admin-error"
            >
              {error}
            </p>
          )}

          {/* Scholarship Name */}
          <label htmlFor="name">
            Scholarship Name *
          </label>

          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter scholarship name"
            required
          />

          {/* Description */}
          <label htmlFor="description">
            Description *
          </label>

          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter scholarship description"
            required
          />

          {/* Scholarship Level */}
          <label htmlFor="level">
            Scholarship Level *
          </label>

          <select
            id="level"
            name="level"
            value={formData.level}
            onChange={handleChange}
          >
            <option value="central">
              Central Government
            </option>

            <option value="state">
              State Government
            </option>
          </select>

          {/* State Name */}
          {formData.level === 'state' && (
            <>
              <label htmlFor="state">
                State Name *
              </label>

              <input
                id="state"
                name="state"
                type="text"
                value={formData.state}
                onChange={handleChange}
                placeholder="Example: Punjab"
                required
              />
            </>
          )}

          {/* Benefits */}
          <label htmlFor="benefits">
            Benefits *
          </label>

          <input
            id="benefits"
            name="benefits"
            type="text"
            value={formData.benefits}
            onChange={handleChange}
            placeholder="Example: ₹20,000 per year"
            required
          />

          {/* Official Website */}
          <label htmlFor="officialUrl">
            Official Website *
          </label>

          <input
            id="officialUrl"
            name="officialUrl"
            type="url"
            value={formData.officialUrl}
            onChange={handleChange}
            placeholder="https://example.gov.in"
            required
          />

          {/* Form Buttons */}
          <div className="form-actions">

            <button
              type="submit"
              className="btn btn-primary"
            >
              {editingId !== null
                ? 'Update Scholarship ✨'
                : 'Add Scholarship ✨'}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={closeModal}
            >
              Cancel
            </button>

          </div>

        </form>

      </Modal>

      {/* Scholarship List */}
      <section className="section cream-section">

        <div className="admin-list">

          <h2>
            📚 All Scholarships ({scholarships.length})
          </h2>

          {scholarships.length === 0 ? (

            <p>No scholarships available.</p>

          ) : (

            scholarships.map((scholarship) => (

              <div
                className="admin-scholarship-row"
                key={scholarship.id}
              >

                {/* Scholarship Information */}
                <div>
                  <h3>{scholarship.name}</h3>

                  <p>
                    {scholarship.level} government
                  </p>
                </div>

                {/* Edit and Delete Buttons */}
                <div className="admin-actions">

                  <button
                    type="button"
                    className="admin-edit-btn"
                    onClick={() => handleEdit(scholarship)}
                  >
                    ✏️ Edit
                  </button>

                  <button
                    type="button"
                    className="admin-delete-btn"
                    onClick={() =>
                      handleDelete(
                        scholarship.id,
                        scholarship.name
                      )
                    }
                  >
                    🗑️ Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </section>

    </main>
  );
}

