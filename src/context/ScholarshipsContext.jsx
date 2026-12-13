import { createContext, useContext, useState, useEffect } from 'react';
import { scholarships as initialScholarships } from '../data/scholarships.js';

const ScholarshipsContext = createContext();

export function ScholarshipsProvider({ children }) {
  const [scholarships, setScholarships] = useState(() => {
    try {
      const stored = localStorage.getItem('allScholarships');

      return stored ? JSON.parse(stored) : initialScholarships;
    } catch {
      return initialScholarships;
    }
  });

  useEffect(() => {
    localStorage.setItem('allScholarships', JSON.stringify(scholarships));
  }, [scholarships]);

  const addScholarship = (newScholarship) => {
    setScholarships((previous) => [
      ...previous,
      { ...newScholarship, id: Date.now() }
    ]);
  };

  const deleteScholarship = (id) => {
    setScholarships((previous) =>
      previous.filter((scholarship) => scholarship.id !== id)
    );
  };

  const updateScholarship = (id, updatedData) => {
    setScholarships((previous) =>
      previous.map((scholarship) =>
        scholarship.id === id
          ? { ...scholarship, ...updatedData }
          : scholarship
      )
    );
  };

  return (
    <ScholarshipsContext.Provider
      value={{
        scholarships,
        addScholarship,
        deleteScholarship,
        updateScholarship
      }}
    >
      {children}
    </ScholarshipsContext.Provider>
  );
}

export function useScholarships() {
  const context = useContext(ScholarshipsContext);

  if (!context) {
    throw new Error(
      'useScholarships must be used inside ScholarshipsProvider'
    );
  }

  return context;
}