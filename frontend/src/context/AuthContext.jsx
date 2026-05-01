import React, { createContext, useState, useEffect } from 'react';
import authService from '../services/auth.service';

export const AuthContext = createContext();

/**
 * Authentication Context Provider
 * 
 * Manages the global security state of the application.
 * - Synchronizes the authenticated user state with LocalStorage.
 * - Provides login, logout, and registration methods to all child components.
 * - Ensures that protected routes only render when the user identity is confirmed.
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const data = await authService.login(email, password);
    setUser(data);
  };

  const register = async (nom, prenom, email, password) => {
    const response = await authService.register(nom, prenom, email, password);
    setUser(response.data);
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
