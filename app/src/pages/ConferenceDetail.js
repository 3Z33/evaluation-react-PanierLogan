/**
 * Page de détail d'une conférence
 * Affiche toutes les informations détaillées d'une conférence avec son thème de couleur
 */

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { conferenceService } from '../services/api';
import './ConferenceDetail.css';

const ConferenceDetail = () => {
  // Récupération de l'ID de la conférence depuis l'URL
  const { id } = useParams();
  
  // État pour stocker les données de la conférence
  const [conference, setConference] = useState(null);
  // État de chargement
  const [loading, setLoading] = useState(true);
  // État d'erreur
  const [error, setError] = useState(null);

  /**
   * Charger les détails de la conférence au montage du composant
   */
  useEffect(() => {
    loadConference();
  }, [id, loadConference]);

  /**
   * Récupérer les détails de la conférence depuis l'API
   */
  const loadConference = async () => {
    try {
      setLoading(true);
      const data = await conferenceService.getById(id);
      setConference(data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement de la conférence');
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
      day: 'numeric',
      weekday: 'long'
    });
  };

  /**
   * Afficher le composant de chargement
   */
  if (loading) {
    return (
      <div className="conference-detail-page">
        <div className="container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Chargement de la conférence...</p>
          </div>
        </div>
      </div>
    );
  }

  /**
   * Afficher le composant d'erreur
   */
  if (error || !conference) {
    return (
      <div className="conference-detail-page">
        <div className="container">
          <div className="error-message">
            <h2>Erreur</h2>
            <p>{error || 'Conférence non trouvée'}</p>
            <Link to="/" className="back-btn">
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="conference-detail-page"
      style={{
        '--main-color': conference.design?.mainColor || '#667eea',
        '--second-color': conference.design?.secondColor || '#764ba2'
      }}
    >
      <div className="container">
        {/* Bouton retour */}
        <div className="back-section">
          <Link to="/" className="back-link">
            ← Retour aux conférences
          </Link>
        </div>

        {/* En-tête de la conférence */}
        <div className="conference-header">
          <div className="conference-image-large">
            <img 
              src={conference.img} 
              alt={conference.title}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/800x400/667eea/ffffff?text=Conférence';
              }}
            />
          </div>
          
          <div className="conference-header-content">
            <h1 className="conference-title">{conference.title}</h1>
            
            <div className="conference-meta-large">
              <div className="meta-item">
                <span className="meta-icon">📅</span>
                <span className="meta-text">{formatDate(conference.date)}</span>
              </div>
              
              {conference.duration && (
                <div className="meta-item">
                  <span className="meta-icon">⏱️</span>
                  <span className="meta-text">{conference.duration}</span>
                </div>
              )}
            </div>

            <p className="conference-description-large">
              {conference.description}
            </p>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="conference-content-main">
          <div className="content-grid">
            {/* Contenu détaillé */}
            <div className="content-section">
              <h2>À propos de cette conférence</h2>
              <div className="content-text">
                {conference.content}
              </div>
            </div>

            {/* Intervenants */}
            {conference.speakers && conference.speakers.length > 0 && (
              <div className="content-section">
                <h2>Intervenants</h2>
                <div className="speakers-grid">
                  {conference.speakers.map((speaker, index) => (
                    <div key={index} className="speaker-card">
                      <div className="speaker-avatar">
                        {speaker.firstname.charAt(0)}{speaker.lastname.charAt(0)}
                      </div>
                      <div className="speaker-info">
                        <h3>{speaker.firstname} {speaker.lastname}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Organisateurs */}
            {conference.stakeholders && conference.stakeholders.length > 0 && (
              <div className="content-section">
                <h2>Organisateurs</h2>
                <div className="stakeholders-grid">
                  {conference.stakeholders.map((stakeholder, index) => (
                    <div key={index} className="stakeholder-card">
                      <div className="stakeholder-avatar">
                        {stakeholder.img ? (
                          <img 
                            src={stakeholder.img} 
                            alt={`${stakeholder.firstname} ${stakeholder.lastname}`}
                            onError={(e) => {
                              e.target.src = `https://via.placeholder.com/60x60/${conference.design?.mainColor?.replace('#', '')}/ffffff?text=${stakeholder.firstname.charAt(0)}${stakeholder.lastname.charAt(0)}`;
                            }}
                          />
                        ) : (
                          <div className="stakeholder-initials">
                            {stakeholder.firstname.charAt(0)}{stakeholder.lastname.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div className="stakeholder-info">
                        <h3>{stakeholder.firstname} {stakeholder.lastname}</h3>
                        {stakeholder.job && <p className="stakeholder-job">{stakeholder.job}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Localisation */}
            {conference.osMap && (
              <div className="content-section">
                <h2>Localisation</h2>
                <div className="location-info">
                  {conference.osMap.addressl1 && (
                    <p>{conference.osMap.addressl1}</p>
                  )}
                  {conference.osMap.addressl2 && (
                    <p>{conference.osMap.addressl2}</p>
                  )}
                  {conference.osMap.postalCode && conference.osMap.city && (
                    <p>{conference.osMap.postalCode} {conference.osMap.city}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConferenceDetail;
