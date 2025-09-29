

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext();

/**
 *
 * @returns {Object} - Contexte d'authentification
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};

/**
 * 
 * @param {Object} children
 * @returns {JSX.Element}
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

  /**
   * Connecter un utilisateur
   * @param {string} username - Nom d'utilisateur
   * @param {string} password - Mot de passe
   * @returns {Promise} - Promesse de connexion
   */
  const login = async (username, password) => {
    try {
      const response = await authService.login(username, password);
      
      
      localStorage.setItem('user', JSON.stringify(response.user));
      localStorage.setItem('token', response.token);
      
      
      setUser(response.user);
      
      return response;
    } catch (error) {
      throw error;
    }
  };

  
  const logout = () => {
    authService.logout();
    setUser(null);
  };

  /**
   * Vérifier si l'utilisateur est administrateur
   * @returns {boolean} - True si l'utilisateur est admin
   */
  const isAdmin = () => {
    return user && user.type === 'admin';
  };

  /**
   * Vérifier si l'utilisateur est connecté
   * @returns {boolean} - True si l'utilisateur est connecté
   */
  const isAuthenticated = () => {
    return user !== null;
  };

 
  const value = {
    user,
    loading,
    login,
    logout,
    isAdmin,
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
