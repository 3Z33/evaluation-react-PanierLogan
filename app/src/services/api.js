
// Configuration de base de l'API
const API_BASE_URL = 'http://localhost:4555';

/**
 * Fonction utilitaire pour faire des requêtes HTTP
 * @param {string} url - URL de la requête
 * @param {Object} options - Options de la requête
 * @returns {Promise} - Promesse avec les données
 */
const makeRequest = async (url, options = {}) => {
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  };

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    throw new Error(`Erreur de requête: ${error.message}`);
  }
};

/**
 * Service pour l'authentification
 */
export const authService = {
  /**
   * Authentifier un utilisateur
   * @param {string} username - Nom d'utilisateur
   * @param {string} password - Mot de passe
   * @returns {Promise} - Promesse avec les données de l'utilisateur
   */
  login: async (username, password) => {
    try {
      console.log('Tentative de connexion avec:', { id: username, password });
      const response = await makeRequest('/login', {
        method: 'POST',
        body: JSON.stringify({ id: username, password })
      });
      console.log('Réponse de l\'API:', response);
      return response;
    } catch (error) {
      console.error('Erreur de connexion:', error);
      throw new Error('Erreur de connexion');
    }
  },

  /**
   * Déconnecter l'utilisateur
   */
  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  },

  /**
   * Vérifier si l'utilisateur est connecté
   * @returns {boolean} - True si connecté
   */
  isAuthenticated: () => {
    return localStorage.getItem('token') !== null;
  },

  /**
   * Obtenir les informations de l'utilisateur connecté
   * @returns {Object|null} - Données utilisateur ou null
   */
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
};

/**
 * Service pour les conférences
 */
export const conferenceService = {
  /**
   * Récupérer toutes les conférences
   * @returns {Promise} - Promesse avec la liste des conférences
   */
  getAll: async () => {
    try {
      return await makeRequest('/conferences');
    } catch (error) {
      throw new Error('Erreur lors de la récupération des conférences');
    }
  },

  /**
   * Récupérer une conférence par son ID
   * @param {string} id - ID de la conférence
   * @returns {Promise} - Promesse avec les données de la conférence
   */
  getById: async (id) => {
    try {
      return await makeRequest(`/conferences/${id}`);
    } catch (error) {
      throw new Error('Erreur lors de la récupération de la conférence');
    }
  },

  /**
   * Créer une nouvelle conférence (admin seulement)
   * @param {Object} conferenceData - Données de la conférence
   * @returns {Promise} - Promesse avec la conférence créée
   */
  create: async (conferenceData) => {
    try {
      const token = localStorage.getItem('token');
      return await makeRequest('/conferences', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(conferenceData)
      });
    } catch (error) {
      throw new Error('Erreur lors de la création de la conférence');
    }
  },

  /**
   * Mettre à jour une conférence (admin seulement)
   * @param {string} id - ID de la conférence
   * @param {Object} conferenceData - Nouvelles données
   * @returns {Promise} - Promesse avec la conférence mise à jour
   */
  update: async (id, conferenceData) => {
    try {
      const token = localStorage.getItem('token');
      return await makeRequest(`/conferences/${id}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(conferenceData)
      });
    } catch (error) {
      throw new Error('Erreur lors de la mise à jour de la conférence');
    }
  },

  /**
   * Supprimer une conférence (admin seulement)
   * @param {string} id - ID de la conférence
   * @returns {Promise} - Promesse de suppression
   */
  delete: async (id) => {
    try {
      const token = localStorage.getItem('token');
      await makeRequest(`/conferences/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    } catch (error) {
      throw new Error('Erreur lors de la suppression de la conférence');
    }
  }
};

/**
 * Service pour les utilisateurs (admin seulement)
 */
export const userService = {
  /**
   * Récupérer tous les utilisateurs (admin seulement)
   * @returns {Promise} - Promesse avec la liste des utilisateurs
   */
  getAll: async () => {
    try {
      const token = localStorage.getItem('token');
      return await makeRequest('/users', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    } catch (error) {
      throw new Error('Erreur lors de la récupération des utilisateurs');
    }
  },

  /**
   * Promouvoir un utilisateur en administrateur (admin seulement)
   * @param {string} userId - ID de l'utilisateur
   * @returns {Promise} - Promesse avec l'utilisateur mis à jour
   */
  promoteToAdmin: async (userId) => {
    try {
      const token = localStorage.getItem('token');
      return await makeRequest(`/users/${userId}/promote`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({})
      });
    } catch (error) {
      throw new Error('Erreur lors de la promotion de l\'utilisateur');
    }
  }
};
