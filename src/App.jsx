// src/App.jsx

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Verificamos que las rutas apunten a los archivos en la misma carpeta 'src'
// y que incluyan la extensión .jsx
import HomePage from './HomePage.jsx'; 
import SurveyPage from './SurveyPage.jsx';
import DashboardPage from './dashboard/DashboardPage.jsx';

import { Container, Typography } from '@mui/material';

// Importamos los datos de las encuestas
import informeAulaData from './informeAula.json';
import encuestaEstudianteData from './encuestaEstudiante.json';

function App() {
  return (
    <BrowserRouter>
      <Container>
        <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mt: 4, mb: 2 }}>
          Proyecto ESPAD
        </Typography>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route 
            path="/informe-aula" 
            element={<SurveyPage surveyData={informeAulaData} collectionName="informesAula" />} 
          />
          <Route 
            path="/encuesta-estudiante" 
            element={<SurveyPage surveyData={encuestaEstudianteData} collectionName="respuestasEstudiantes" />} 
          />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;