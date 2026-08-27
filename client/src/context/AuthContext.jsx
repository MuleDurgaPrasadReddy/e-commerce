import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    const checkLoggedIn = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const userData = await api.getProfile();
          setUser(userData);
        } catch (error) {
          console.error('Failed to load profile:', error);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    checkLoggedIn();
  }, []);

  const login = async (email, password) => {
    try {
      const data = await api.login({ email, password });
      localStorage.setItem('token', data.token);
      setUser(data);
      addToast(`Welcome back, ${data.name}! 👋`, 'success');
      setAuthModalOpen(false);
      return data;
    } catch (error) {
      addToast(error.message, 'error');
      throw error;
    }
  };

  const register = async (name, email, password, role = 'user') => {
    try {
      const data = await api.register({ name, email, password, role });
      localStorage.setItem('token', data.token);
      setUser(data);
      addToast(`Account created successfully! Welcome ${data.name} 🎉`, 'success');
      setAuthModalOpen(false);
      return data;
    } catch (error) {
      addToast(error.message, 'error');
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    addToast('Logged out successfully', 'info');
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin,
        login,
        register,
        logout,
        authModalOpen,
        setAuthModalOpen,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
