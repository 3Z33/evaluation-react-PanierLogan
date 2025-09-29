import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState('');

  /**
   * 
   * @param {Event} e - Événement de changement
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
   
    if (error) {
      setError('');
    }
  };

  /**
   * 
   * @param {Event} e - Événement de soumission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    
    if (!formData.username.trim() || !formData.password.trim()) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      
      await login(formData.username, formData.password);
      
      // Redirection vers la page d'accueil après connexion réussie
      navigate('/');
    } catch (err) {
      setError('Nom d\'utilisateur ou mot de passe incorrect');
      console.error('Erreur de connexion:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Carte de connexion */}
        <div className="login-card">
          {/* En-tête */}
          <div className="login-header">
            <h1>Connexion</h1>
            <p>Connectez-vous pour accéder à votre espace</p>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="login-form">
            {/* Message d'erreur */}
            {error && (
              <div className="error-message">
                <span>⚠️</span>
                <p>{error}</p>
              </div>
            )}

            {/* Champ nom d'utilisateur */}
            <div className="form-group">
              <label htmlFor="username">Nom d'utilisateur</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Entrez votre nom d'utilisateur"
                disabled={loading}
                required
              />
            </div>

            {/* Champ mot de passe */}
            <div className="form-group">
              <label htmlFor="password">Mot de passe</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Entrez votre mot de passe"
                disabled={loading}
                required
              />
            </div>

            {/* Bouton de connexion */}
            <button 
              type="submit" 
              className="login-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="btn-spinner"></div>
                  Connexion en cours...
                </>
              ) : (
                'Se connecter'
              )}
            </button>
          </form>

          {/* Informations supplémentaires */}
          <div className="login-info">
            <p>
              <strong>Comptes de test disponibles :</strong>
            </p>
            <ul>
              <li><strong>Utilisateur simple :</strong> user / password</li>
              <li><strong>Administrateur :</strong> admin / password</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
