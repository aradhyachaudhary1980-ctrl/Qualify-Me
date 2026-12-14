import { createContext, useContext, useState, useEffect } from 'react';

const SavedScholarshipsContext = createContext();

const STORAGE_KEY = 'savedScholarships';

function getSavedScholarships() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function SavedScholarshipsProvider({ children }) {
  const [savedIds, setSavedIds] = useState(getSavedScholarships);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
  }, [savedIds]);

  const toggleSaved = (id) => {
    setSavedIds((previous) =>
      previous.includes(id)
        ? previous.filter((savedId) => savedId !== id)
        : [...previous, id]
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