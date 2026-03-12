import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Importação das Páginas
import LoginPage from './pages/LoginPage';
import RegisterRequestPage from './pages/RegisterRequestPage';
import AlbumPage from './pages/AlbumPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Rota padrão redireciona para o login por enquanto */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Telas de Autenticação */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/solicitar-acesso" element={<RegisterRequestPage />} />
        
        {/* Tela Principal do Sistema */}
        <Route path="/album" element={<AlbumPage />} />
      </Routes>
    </Router>
  );
}

export default App;