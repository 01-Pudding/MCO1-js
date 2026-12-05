import React, { createContext, useState } from 'react';

// Global state container
export const AppContext = createContext();

export function AppProvider({ children }) {
  const [profile, setProfile] = useState({ name: 'Guest', color: '#4a90e2' });
  const [saving, setSaving] = useState(false); // loading state
  const [error, setError] = useState(null); // error state

  // Simulates saving: shows "Saving..." for 1 second, then applies the update
  const updateProfile = (newProfile) => {
    if (!newProfile.name.trim()) {
      setError('Name cannot be empty.');
      return;
    }

    setError(null);
    setSaving(true);

    setTimeout(() => {
      setProfile({ ...newProfile, name: newProfile.name.trim() });
      setSaving(false);
    }, 1000);
  };

  return (
    <AppContext.Provider value={{ profile, saving, error, updateProfile }}>
      {children}
    </AppContext.Provider>
  );
}