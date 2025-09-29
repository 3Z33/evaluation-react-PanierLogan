/**
 * Page d'accueil - Liste de toutes les conférences
 * Affiche toutes les conférences disponibles avec un design en grille
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { conferenceService } from '../services/api';
import './HomePage.css';

const HomePage = () => {
  // État pour stocker les conférences
  const [conferences, setConferences] = useState([]);
  // État de chargement
  const [loading, setLoading] = useState(true);
  // État d'erreur
  const [error, setError] = useState(null);

  /**
   * Charger les conférences au montage du composant
   */
  useEffect(() => {
    loadConferences();
  }, []);

  /**
   * Récupérer toutes les conférences depuis l'API
   */
  const loadConferences = async () => {
    try {
      setLoading(true);
      const data = await conferenceService.getAll();
      setConferences(data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des conférences');
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Formater la date pour l'affichage
   * @param {string} dateString - Date au format string
   * @returns {string} - Date formatée
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  /**
   * Afficher le composant de chargement
   */
  if (loading) {
    return (
      <div className="home-page">
        <div className="container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Chargement des conférences...</p>
          </div>
        </div>
      </div>
    );
  }

  /**
   * Afficher le composant d'erreur
   */
  if (error) {
    return (
      <div className="home-page">
        <div className="container">
          <div className="error-message">
            <h2>Erreur</h2>
            <p>{error}</p>
            <button onClick={loadConferences} className="retry-btn">
              Réessayer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <div className="container">
        {/* En-tête de la page */}
        <div className="page-header">
          <h1>🎤 Conférences</h1>
          <p>Découvrez toutes nos conférences passionnantes</p>
        </div>

        {/* Liste des conférences */}
        {conferences.length === 0 ? (
          <div className="no-conferences">
            <h3>Aucune conférence disponible</h3>
            <p>Il n'y a actuellement aucune conférence programmée.</p>
          </div>
        ) : (
          <div className="conferences-grid">
            {conferences.map((conference) => (
              <div 
                key={conference.id} 
                className="conference-card"
                style={{
                  '--main-color': conference.design?.mainColor || '#667eea',
                  '--second-color': conference.design?.secondColor || '#764ba2'
                }}
              >
                {/* Image de la conférence */}
                <div className="conference-image">
                  <img 
                    src={conference.img} 
                    alt={conference.title}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x250/667eea/ffffff?text=Conférence';
                    }}
                  />
                </div>

                {/* Contenu de la carte */}
                <div className="conference-content">
                  <h3 className="conference-title">{conference.title}</h3>
                  
                  <div className="conference-meta">
                    <span className="conference-date">
                      📅 {formatDate(conference.date)}
                    </span>
                    {conference.duration && (
                      <span className="conference-duration">
                        ⏱️ {conference.duration}
                      </span>
                    )}
                  </div>

                  <p className="conference-description">
                    {conference.description.length > 150 
                      ? `${conference.description.substring(0, 150)}...` 
                      : conference.description
                    }
                  </p>

                  {/* Intervenants */}
                  {conference.speakers && conference.speakers.length > 0 && (
                    <div className="conference-speakers">
                      <h4>Intervenants :</h4>
                      <div className="speakers-list">
                        {conference.speakers.map((speaker, index) => (
                          <span key={index} className="speaker">
                            {speaker.firstname} {speaker.lastname}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bouton pour voir les détails */}
                  <Link 
                    to={`/conference/${conference.id}`} 
                    className="conference-link"
                  >
                    Voir les détails
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
