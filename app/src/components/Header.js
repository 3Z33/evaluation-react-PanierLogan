
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo et titre */}
        <div className="header-brand">
          <Link to="/" className="header-logo">
            🎤 Conférences
          </Link>
        </div>

        {/* Navigation principale */}
        <nav className="header-nav">
          <Link to="/" className="nav-link">
            Accueil
          </Link>
          
          {/* Liens d'administration pour les admins */}
          {isAdmin() && (
            <>
              <Link to="/admin/conferences" className="nav-link">
                Gérer Conférences
              </Link>
              <Link to="/admin/users" className="nav-link">
                Gérer Utilisateurs
              </Link>
            </>
          )}
        </nav>

        {/* Section utilisateur */}
        <div className="header-user">
          {user ? (
            <div className="user-info">
              <span className="user-name">
                {user.username} 
                <span className="user-role">
                  ({user.type === 'admin' ? 'Admin' : 'Utilisateur'})
                </span>
              </span>
              <button onClick={handleLogout} className="logout-btn">
                Déconnexion
              </button>
            </div>
          ) : (
            <Link to="/login" className="login-btn">
              Connexion
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
