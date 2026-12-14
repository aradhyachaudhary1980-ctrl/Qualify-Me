import { createContext, useContext, useState, useEffect } from 'react';
import { scholarships as initialScholarships } from '../data/scholarships.js';
import { scholarshipApi } from '../services/scholarshipApi.js';

const ScholarshipsContext = createContext();
const STORAGE_KEY = 'allScholarships';

function getLocalScholarships() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialScholarships;
  } catch {
    return initialScholarships;
  }
}

export function ScholarshipsProvider({ children }) {
  const [scholarships, setScholarships] = useState(getLocalScholarships);
  const [loading, setLoading] = useState(true);
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    let active = true;
    scholarshipApi.getAll()
      .then((data) => {
        if (!active || !Array.isArray(data)) return;
        setScholarships(data);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setApiConnected(true);
      })
      .catch((error) => {
        console.warn('Scholarship API unavailable; using saved local data.', error);
        if (active) setApiConnected(false);
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const saveLocal = (data) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  const addScholarship = async (newScholarship) => {
    if (apiConnected) {
      try {
        const created = await scholarshipApi.create(newScholarship);
        setScholarships(previous => { const next = [...previous, created]; saveLocal(next); return next; });
        return;
      } catch (error) { console.error('Create API failed; saving locally.', error); }
    }
    setScholarships(previous => { const next = [...previous, { ...newScholarship, id: Date.now() }]; saveLocal(next); return next; });
  };

  const deleteScholarship = async (id) => {
    if (apiConnected) {
      try { await scholarshipApi.remove(id); }
      catch (error) { console.error('Delete API failed; updating local data.', error); }
    }
    setScholarships(previous => { const next = previous.filter(item => item.id !== id); saveLocal(next); return next; });
  };

  const updateScholarship = async (id, updatedData) => {
    let data = updatedData;
    if (apiConnected) {
      try { data = await scholarshipApi.update(id, updatedData); }
      catch (error) { console.error('Update API failed; updating local data.', error); }
    }
    setScholarships(previous => { const next = previous.map(item => item.id === id ? { ...item, ...data } : item); saveLocal(next); return next; });
  };

  return (
    <ScholarshipsContext.Provider value={{ scholarships, loading, apiConnected, addScholarship, deleteScholarship, updateScholarship }}>
      {children}
    </ScholarshipsContext.Provider>
  );
}

export function useScholarships() {
  const context = useContext(ScholarshipsContext);
  if (!context) throw new Error('useScholarships must be used inside ScholarshipsProvider');
  return context;
}
