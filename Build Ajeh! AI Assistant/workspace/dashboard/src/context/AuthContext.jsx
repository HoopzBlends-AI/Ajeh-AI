import React, { createContext, useState, useEffect, useContext } from 'react';
import PropTypes from 'prop-types';

// Create context
export const AuthContext = createContext(null);

// Hook for using auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is logged in (from localStorage for now)
  useEffect(() => {
    const checkAuthStatus = () => {
      try {
        const user = JSON.parse(localStorage.getItem('ajeh_user'));
        const token = localStorage.getItem('ajeh_token');
        
        if (user && token) {
          setCurrentUser(user);
          setIsAuthenticated(true);
        } else {
          setCurrentUser(null);
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error('Error checking authentication status:', err);
        setError('Error checking authentication. Please try again.');
      } finally {
        // Simulate loading delay for better UX
        setTimeout(() => {
          setIsLoading(false);
        }, 800);
      }
    };

    checkAuthStatus();
  }, []);

  // Login function (uses localStorage for now)
  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // For demo purposes, simulate login with a fake user
      // In production, you would call an actual API
      if (email && password) {
        // Simple validation for demo
        const mockUser = {
          id: 'user-123',
          name: email.split('@')[0], // Use part of email as name for demo
          email: email,
          avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=0D8ABC&color=fff`
        };
        
        const mockToken = 'fake-jwt-token-' + Math.random().toString(36).substring(2);
        
        // Store in localStorage
        localStorage.setItem('ajeh_user', JSON.stringify(mockUser));
        localStorage.setItem('ajeh_token', mockToken);
        
        setCurrentUser(mockUser);
        setIsAuthenticated(true);
        
        return { success: true };
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Register function
  const register = async (name, email, password) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // For demo purposes, create a mock user
      if (name && email && password) {
        const mockUser = {
          id: 'user-' + Math.random().toString(36).substring(2),
          name: name,
          email: email,
          avatar: `https://ui-avatars.com/api/?name=${name}&background=0D8ABC&color=fff`
        };
        
        const mockToken = 'fake-jwt-token-' + Math.random().toString(36).substring(2);
        
        // Store in localStorage
        localStorage.setItem('ajeh_user', JSON.stringify(mockUser));
        localStorage.setItem('ajeh_token', mockToken);
        
        setCurrentUser(mockUser);
        setIsAuthenticated(true);
        
        return { success: true };
      } else {
        throw new Error('All fields are required');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('ajeh_user');
    localStorage.removeItem('ajeh_token');
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  // Update user profile
  const updateProfile = async (userData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (currentUser && userData) {
        const updatedUser = { ...currentUser, ...userData };
        localStorage.setItem('ajeh_user', JSON.stringify(updatedUser));
        setCurrentUser(updatedUser);
        return { success: true };
      } else {
        throw new Error('User not found');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    currentUser,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired
};