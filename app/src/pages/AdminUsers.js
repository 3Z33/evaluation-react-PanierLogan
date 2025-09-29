/**
 * Page d'administration - Gestion des utilisateurs
 * Permet aux administrateurs de consulter et promouvoir des utilisateurs
 */

import React, { useState, useEffect } from 'react';
import { userService } from '../services/api';
import './AdminUsers.css';

const AdminUsers = () => {
  // État pour stocker les utilisateurs
  const [users, setUsers] = useState([]);
  // État de chargement
  const [loading, setLoading] = useState(true);
  // État d'erreur
  const [error, setError] = useState(null);
  // État pour les actions en cours
  const [processingUser, setProcessingUser] = useState(null);

  /**
   * Charger les utilisateurs au montage du composant
   */
  useEffect(() => {
    loadUsers();
  }, []);

  /**
   * Récupérer tous les utilisateurs depuis l'API
   */
  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await userService.getAll();
      setUsers(data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des utilisateurs');
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Promouvoir un utilisateur en administrateur
   * @param {string} userId - ID de l'utilisateur à promouvoir
   */
  const handlePromoteUser = async (userId) => {
    if (window.confirm('Êtes-vous sûr de vouloir promouvoir cet utilisateur en administrateur ?')) {
      try {
        setProcessingUser(userId);
        await userService.promoteToAdmin(userId);
        
        // Mettre à jour la liste des utilisateurs
        await loadUsers();
      } catch (err) {
        setError('Erreur lors de la promotion de l\'utilisateur');
        console.error('Erreur:', err);
      } finally {
        setProcessingUser(null);
      }
    }
  };

  /**
   * Obtenir le badge de statut pour un utilisateur
   * @param {string} userType - Type d'utilisateur
   * @returns {JSX.Element} - Badge de statut
   */
  const getStatusBadge = (userType) => {
    if (userType === 'admin') {
      return <span className="status-badge admin">👑 Administrateur</span>;
    } else {
      return <span className="status-badge user">👤 Utilisateur</span>;
    }
  };

  /**
   * Afficher le composant de chargement
   */
  if (loading) {
    return (
      <div className="admin-users-page">
        <div className="container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Chargement des utilisateurs...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-users-page">
      <div className="container">
        {/* En-tête */}
        <div className="page-header">
          <h1>👥 Gestion des Utilisateurs</h1>
          <p>Consultez et gérez les utilisateurs de l'application</p>
        </div>

        {/* Message d'erreur */}
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={() => setError(null)} className="close-btn">×</button>
          </div>
        )}

        {/* Statistiques */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{users.length}</div>
            <div className="stat-label">Total utilisateurs</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {users.filter(user => user.type === 'admin').length}
            </div>
            <div className="stat-label">Administrateurs</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {users.filter(user => user.type === 'user').length}
            </div>
            <div className="stat-label">Utilisateurs simples</div>
          </div>
        </div>

        {/* Liste des utilisateurs */}
        <div className="users-section">
          <h2>Liste des utilisateurs</h2>
          
          {users.length === 0 ? (
            <div className="no-users">
              <p>Aucun utilisateur trouvé</p>
            </div>
          ) : (
            <div className="users-grid">
              {users.map((user) => (
                <div key={user.id} className="user-card">
                  <div className="user-avatar">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  
                  <div className="user-info">
                    <h3 className="user-name">{user.username}</h3>
                    {getStatusBadge(user.type)}
                  </div>

                  <div className="user-actions">
                    {user.type === 'user' && (
                      <button
                        onClick={() => handlePromoteUser(user.id)}
                        disabled={processingUser === user.id}
                        className="promote-btn"
                      >
                        {processingUser === user.id ? (
                          <>
                            <div className="btn-spinner"></div>
                            Promotion...
                          </>
                        ) : (
                          '👑 Promouvoir Admin'
                        )}
                      </button>
                    )}
                    
                    {user.type === 'admin' && (
                      <span className="already-admin">
                        Déjà administrateur
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
