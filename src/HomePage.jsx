// src/HomePage.jsx
import React from 'react';
import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <Card sx={{ minWidth: 275, textAlign: 'center' }}>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            Seleccione la encuesta a realizar
          </Typography>
          <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button 
              variant="contained" 
              size="large" 
              onClick={() => navigate('/informe-aula')}
            >
              Informe de Aula (Encuestador)
            </Button>
            <Button 
              variant="outlined" 
              size="large"
              onClick={() => navigate('/encuesta-estudiante')}
            >
              Encuesta para Estudiantes
            </Button>
            <Button 
              variant="outlined" 
              size="large"
              onClick={() => navigate('/dashboard')}
              sx={{ backgroundColor: '#1976d2', color: 'white', '&:hover': { backgroundColor: '#1565c0' } }}
            >
              📊 Dashboard de Resultados
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default HomePage;