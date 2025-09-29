/**
 * Page d'administration - Gestion des conférences
 * Permet aux administrateurs de créer, modifier et supprimer des conférences
 */

import React, { useState, useEffect } from 'react';
import { conferenceService } from '../services/api';
import './AdminConferences.css';

const AdminConferences = () => {
  // État pour stocker les conférences
  const [conferences, setConferences] = useState([]);
  // État de chargement
  const [loading, setLoading] = useState(true);
  // État d'erreur
  const [error, setError] = useState(null);
  // État pour le formulaire d'ajout/modification
  const [showForm, setShowForm] = useState(false);
  // État pour la conférence en cours d'édition
  const [editingConference, setEditingConference] = useState(null);
  // État du formulaire
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    description: '',
    img: '',
    content: '',
    duration: '',
    mainColor: '#667eea',
    secondColor: '#764ba2'
  });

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
   * Gérer les changements dans le formulaire
   * @param {Event} e - Événement de changement
   */
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  /**
   * Ouvrir le formulaire pour ajouter une nouvelle conférence
   */
  const handleAddConference = () => {
    setEditingConference(null);
    setFormData({
      title: '',
      date: '',
      description: '',
      img: '',
      content: '',
      duration: '',
      mainColor: '#667eea',
      secondColor: '#764ba2'
    });
    setShowForm(true);
  };

  /**
   * Ouvrir le formulaire pour modifier une conférence
   * @param {Object} conference - Conférence à modifier
   */
  const handleEditConference = (conference) => {
    setEditingConference(conference);
    setFormData({
      title: conference.title,
      date: conference.date,
      description: conference.description,
      img: conference.img,
      content: conference.content,
      duration: conference.duration || '',
      mainColor: conference.design?.mainColor || '#667eea',
      secondColor: conference.design?.secondColor || '#764ba2'
    });
    setShowForm(true);
  };

  /**
   * Fermer le formulaire
   */
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingConference(null);
    setFormData({
      title: '',
      date: '',
      description: '',
      img: '',
      content: '',
      duration: '',
      mainColor: '#667eea',
      secondColor: '#764ba2'
    });
  };

  /**
   * Soumettre le formulaire (création ou modification)
   * @param {Event} e - Événement de soumission
   */
  const handleSubmitForm = async (e) => {
    e.preventDefault();
    
    try {
      const conferenceData = {
        ...formData,
        design: {
          mainColor: formData.mainColor,
          secondColor: formData.secondColor
        }
      };

      if (editingConference) {
        // Modification
        await conferenceService.update(editingConference.id, conferenceData);
      } else {
        // Création
        await conferenceService.create(conferenceData);
      }

      // Recharger les conférences et fermer le formulaire
      await loadConferences();
      handleCloseForm();
    } catch (err) {
      setError('Erreur lors de l\'enregistrement de la conférence');
      console.error('Erreur:', err);
    }
  };

  /**
   * Supprimer une conférence
   * @param {string} id - ID de la conférence à supprimer
   */
  const handleDeleteConference = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette conférence ?')) {
      try {
        await conferenceService.delete(id);
        await loadConferences();
      } catch (err) {
        setError('Erreur lors de la suppression de la conférence');
        console.error('Erreur:', err);
      }
    }
  };

  /**
   * Formater la date pour l'affichage
   * @param {string} dateString - Date au format string
   * @returns {string} - Date formatée
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR');
  };

  /**
   * Afficher le composant de chargement
   */
  if (loading) {
    return (
      <div className="admin-conferences-page">
        <div className="container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Chargement des conférences...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-conferences-page">
      <div className="container">
        {/* En-tête */}
        <div className="page-header">
          <h1>🔧 Gestion des Conférences</h1>
          <button onClick={handleAddConference} className="add-btn">
            + Ajouter une conférence
          </button>
        </div>

        {/* Message d'erreur */}
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={() => setError(null)} className="close-btn">×</button>
          </div>
        )}

        {/* Formulaire d'ajout/modification */}
        {showForm && (
          <div className="form-overlay">
            <div className="form-modal">
              <div className="form-header">
                <h2>{editingConference ? 'Modifier' : 'Ajouter'} une conférence</h2>
                <button onClick={handleCloseForm} className="close-btn">×</button>
              </div>
              
              <form onSubmit={handleSubmitForm} className="conference-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Titre *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Date *</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    required
                    rows="3"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Image URL</label>
                    <input
                      type="url"
                      name="img"
                      value={formData.img}
                      onChange={handleFormChange}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Durée</label>
                    <input
                      type="text"
                      name="duration"
                      value={formData.duration}
                      onChange={handleFormChange}
                      placeholder="ex: 2h30"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Contenu détaillé</label>
                  <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleFormChange}
                    rows="5"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Couleur principale</label>
                    <input
                      type="color"
                      name="mainColor"
                      value={formData.mainColor}
                      onChange={handleFormChange}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Couleur secondaire</label>
                    <input
                      type="color"
                      name="secondColor"
                      value={formData.secondColor}
                      onChange={handleFormChange}
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="button" onClick={handleCloseForm} className="cancel-btn">
                    Annuler
                  </button>
                  <button type="submit" className="save-btn">
                    {editingConference ? 'Modifier' : 'Ajouter'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Liste des conférences */}
        <div className="conferences-table">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Titre</th>
                <th>Date</th>
                <th>Durée</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {conferences.map((conference) => (
                <tr key={conference.id}>
                  <td>
                    <img 
                      src={conference.img} 
                      alt={conference.title}
                      className="conference-thumbnail"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/50x50/667eea/ffffff?text=C';
                      }}
                    />
                  </td>
                  <td>{conference.title}</td>
                  <td>{formatDate(conference.date)}</td>
                  <td>{conference.duration || '-'}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        onClick={() => handleEditConference(conference)}
                        className="edit-btn"
                      >
                        ✏️ Modifier
                      </button>
                      <button 
                        onClick={() => handleDeleteConference(conference.id)}
                        className="delete-btn"
                      >
                        🗑️ Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminConferences;
