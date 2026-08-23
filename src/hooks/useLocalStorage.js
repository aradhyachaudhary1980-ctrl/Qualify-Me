import { useState, useEffect } from 'react';

/**
 * Custom hook to manage reading and writing JSON data to localStorage.
 * 
 * @param {string} key - localStorage key name
 * @param {any} initialValue - Default fallback value if key doesn't exist
 * @returns {[any, Function, Function]} [storedValue, setStoredValue, removeStoredValue]
 */
export const useLocalStorage = (key, initialValue) => {
  // 1. Read and parse from localStorage on initialization
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // 2. Persist to localStorage whenever storedValue changes using useEffect and JSON.stringify
  useEffect(() => {
    try {
      if (storedValue === undefined || storedValue === null) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, JSON.stringify(storedValue));
      }
    } catch (error) {
      console.warn(`Error writing to localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  // 3. Clear/remove from localStorage
  const removeStoredValue = () => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.warn(`Error clearing localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setStoredValue, removeStoredValue];
};

export default useLocalStorage;
