
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ConferenceDetail from './pages/ConferenceDetail';
import LoginPage from './pages/LoginPage';
import AdminConferences from './pages/AdminConferences';
import AdminUsers from './pages/AdminUsers';
import './App.css';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          {/* Header de navigation */}
          <Header />
          
          {/* Contenu principal avec routage */}
          <main className="main-content">
            <Routes>
              {/* Route d'accueil */}
              <Route path="/" element={<HomePage />} />
              
              {/* Route de détail d'une conférence */}
              <Route path="/conference/:id" element={<ConferenceDetail />} />
              
              {/* Route de connexion */}
              <Route path="/login" element={<LoginPage />} />
              
              {/* Routes d'administration protégées */}
              <Route 
                path="/admin/conferences" 
                element={
                  <ProtectedRoute>
                    <AdminConferences />
                  </ProtectedRoute>
                } 
              />
              
              <Route 
                path="/admin/users" 
                element={
                  <ProtectedRoute>
                    <AdminUsers />
                  </ProtectedRoute>
                } 
              />
              
              {/* Route par défaut - redirection vers l'accueil */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
};

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();


  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #e2e8f0',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          <p style={{ color: '#718096', margin: 0 }}>Vérification des droits...</p>
        </div>
      </div>
    );
  }


  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  
  if (!isAdmin()) {
    return <Navigate to="/" replace />;
  }


  return children;
};

export default App;
