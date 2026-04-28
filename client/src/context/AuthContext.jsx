import { createContext, useContext, useState, useEffect } from 'react';
import API from '../api/axios';

const AuthContext = createContext(null);

/**
 * AuthProvider — manages admin authentication state.
 * Stores JWT token and user info in localStorage for persistence.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore auth state from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('animaldex_token');
    const savedUser = localStorage.getItem('animaldex_user');

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Login function — calls API and stores token
  const login = async (email, password) => {
    const response = await API.post('/auth/login', { email, password });
    const { token: newToken, user: userData } = response.data.data;

    setToken(newToken);
    setUser(userData);
    localStorage.setItem('animaldex_token', newToken);
    localStorage.setItem('animaldex_user', JSON.stringify(userData));

    return response.data;
  };

  // Logout function — clears everything
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('animaldex_token');
    localStorage.removeItem('animaldex_user');
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!token,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
