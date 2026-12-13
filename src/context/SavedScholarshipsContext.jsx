import { createContext, useContext, useState, useEffect } from 'react';

const SavedScholarshipsContext = createContext();

export function SavedScholarshipsProvider({ children }) {
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('savedScholarships')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('savedScholarships', JSON.stringify(savedIds));
  }, [savedIds]);

  const toggleSaved = (id) => {
    setSavedIds((previousIds) =>
      previousIds.includes(id)
        ? previousIds.filter((savedId) => savedId !== id)
        : [...previousIds, id]
    );
  };

  const isSaved = (id) => savedIds.includes(id);

  return (
    <SavedScholarshipsContext.Provider
      value={{ savedIds, toggleSaved, isSaved }}
    >
      {children}
    </SavedScholarshipsContext.Provider>
  );
}

export function useSavedScholarships() {
  const context = useContext(SavedScholarshipsContext);

  if (!context) {
    throw new Error(
      'useSavedScholarships must be used inside SavedScholarshipsProvider'
    );
  }

  return context;
}
