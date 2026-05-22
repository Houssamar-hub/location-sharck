import React, { createContext, useState, useEffect } from 'react';
import API from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('sharck_token') || null);
  const [loading, setLoading] = useState(true);

  // Validate token and fetch user on load
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const response = await API.get('/auth/me');
          if (response.data.success) {
            setUser(response.data.user);
          } else {
            // Failed verification, clear session
            handleLogout();
          }
        } catch (error) {
          console.error('Session loading failed:', error.message);
          handleLogout();
        }
      }
      setLoading(false);
    };
    loadUser();
  }, [token]);

  // Login handler
  const handleLogin = async (email, password) => {
    try {
      const response = await API.post('/auth/login', { email, password });
      if (response.data.success) {
        const { token: userToken, user: userData } = response.data;
        localStorage.setItem('sharck_token', userToken);
        setToken(userToken);
        setUser(userData);
        return { success: true };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please check credentials.';
      return { success: false, message };
    }
  };

  // Signup/Register handler
  const handleRegister = async (name, email, password) => {
    try {
      const response = await API.post('/auth/register', { name, email, password });
      if (response.data.success) {
        const { token: userToken, user: userData } = response.data;
        localStorage.setItem('sharck_token', userToken);
        setToken(userToken);
        setUser(userData);
        return { success: true };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed. Email might already exist.';
      return { success: false, message };
    }
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem('sharck_token');
    setToken(null);
    setUser(null);
  };

  // Update profile details
  const handleUpdateProfile = async (name, email, password) => {
    try {
      const payload = { name, email };
      if (password) payload.password = password;

      const response = await API.put('/auth/profile', payload);
      if (response.data.success) {
        const { token: userToken, user: userData } = response.data;
        localStorage.setItem('sharck_token', userToken);
        setToken(userToken);
        setUser(userData);
        return { success: true };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update profile details.';
      return { success: false, message };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        token,
        loading,
        login: handleLogin,
        register: handleRegister,
        logout: handleLogout,
        updateProfile: handleUpdateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
