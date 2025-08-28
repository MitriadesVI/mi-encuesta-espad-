// src/dashboard/DashboardPage.jsx

import React, { useState, useEffect } from 'react';
import { 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Paper, 
  Box, 
  CircularProgress, 
  Alert,
  Container
} from '@mui/material';
import { 
  collection, 
  getDocs, 
  query
  // where // Uncomment when filtering is needed
} from 'firebase/firestore';
import { db } from '../firebaseConfig';

// Chart.js imports
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const DashboardPage = () => {
  const [surveyData, setSurveyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch survey data from Firestore
  useEffect(() => {
    const fetchSurveyData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Query to get all documents from respuestasEstudiantes collection
        // You can filter out test data by uncommenting the where clause below
        const q = query(
          collection(db, 'respuestasEstudiantes')
          // where('isTestData', '!=', true) // Uncomment to exclude test data
        );

        const querySnapshot = await getDocs(q);
        const data = [];
        
        querySnapshot.forEach((doc) => {
          data.push({
            id: doc.id,
            ...doc.data()
          });
        });

        setSurveyData(data);
        console.log(`📊 Cargados ${data.length} formularios de encuesta`);
        
      } catch (err) {
        console.error('Error fetching survey data:', err);
        setError('Error al cargar los datos de la encuesta: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSurveyData();
  }, []);

  // Chart data calculations using React.useMemo for performance
  const genderChartData = React.useMemo(() => {
    const genderCounts = { hombres: 0, mujeres: 0, noResponde: 0 };
    
    surveyData.forEach(response => {
      const gender = response.C01;
      if (gender === 1) {
        genderCounts.hombres++;
      } else if (gender === 2) {
        genderCounts.mujeres++;
      } else {
        genderCounts.noResponde++;
      }
    });

    return {
      labels: ['Hombres', 'Mujeres', 'Sin Respuesta'],
      datasets: [
        {
          label: 'Número de Estudiantes',
          data: [genderCounts.hombres, genderCounts.mujeres, genderCounts.noResponde],
          backgroundColor: [
            'rgba(54, 162, 235, 0.8)',
            'rgba(255, 99, 132, 0.8)',
            'rgba(201, 203, 207, 0.8)',
          ],
          borderColor: [
            'rgba(54, 162, 235, 1)',
            'rgba(255, 99, 132, 1)',
            'rgba(201, 203, 207, 1)',
          ],
          borderWidth: 1,
        },
      ],
    };
  }, [surveyData]);

  const smokingChartData = React.useMemo(() => {
    const smokingCounts = {
      ultimos30Dias: 0,
      ultimos12Meses: 0,
      hace12Meses: 0,
      nunca: 0,
      noResponde: 0
    };

    surveyData.forEach(response => {
      const smoking = response.C06;
      switch (smoking) {
        case 1:
          smokingCounts.ultimos30Dias++;
          break;
        case 2:
          smokingCounts.ultimos12Meses++;
          break;
        case 3:
          smokingCounts.hace12Meses++;
          break;
        case 4:
          smokingCounts.nunca++;
          break;
        default:
          smokingCounts.noResponde++;
      }
    });

    return {
      labels: [
        'Últimos 30 días',
        'Últimos 12 meses',
        'Hace más de 12 meses',
        'Nunca',
        'Sin Respuesta'
      ],
      datasets: [
        {
          label: 'Número de Estudiantes',
          data: [
            smokingCounts.ultimos30Dias,
            smokingCounts.ultimos12Meses,
            smokingCounts.hace12Meses,
            smokingCounts.nunca,
            smokingCounts.noResponde
          ],
          backgroundColor: [
            'rgba(255, 99, 132, 0.8)',
            'rgba(255, 159, 64, 0.8)',
            'rgba(255, 205, 86, 0.8)',
            'rgba(75, 192, 192, 0.8)',
            'rgba(201, 203, 207, 0.8)',
          ],
          borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(255, 159, 64, 1)',
            'rgba(255, 205, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(201, 203, 207, 1)',
          ],
          borderWidth: 1,
        },
      ],
    };
  }, [surveyData]);

  // Chart options
  const genderChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Distribución por Género',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  const smokingChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Prevalencia de Tabaquismo',
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  // Calculate alcohol consumption stats
  const calculateAlcoholStats = () => {
    const stats = {
      sinConsumo: 0,
      consumoBajo: 0,
      consumoMedio: 0,
      consumoAlto: 0,
      noResponde: 0
    };

    surveyData.forEach(response => {
      const alcohol = response.C17a; // Veces que has tomado alcohol en tu vida
      switch (alcohol) {
        case 1: // 0 veces
          stats.sinConsumo++;
          break;
        case 2: // 1-2 veces
        case 3: // 3-5 veces
          stats.consumoBajo++;
          break;
        case 4: // 6-9 veces
        case 5: // 10-19 veces
          stats.consumoMedio++;
          break;
        case 6: // 20-39 veces
        case 7: // 40 o más veces
          stats.consumoAlto++;
          break;
        default:
          stats.noResponde++;
      }
    });

    return stats;
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress size={60} />
          <Typography variant="h6" sx={{ ml: 2 }}>
            Cargando datos de la encuesta...
          </Typography>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  const alcoholStats = calculateAlcoholStats();

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 4 }}>
        Dashboard ESPAD 2024 - Análisis de Datos
      </Typography>

      <Grid container spacing={3}>
        {/* Summary Statistics */}
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 140,
              backgroundColor: '#1976d2',
              color: 'white'
            }}
          >
            <Typography component="h2" variant="h6" gutterBottom>
              Total de Encuestas
            </Typography>
            <Typography component="p" variant="h4">
              {surveyData.length}
            </Typography>
            <Typography color="inherit" sx={{ flex: 1, fontSize: '0.875rem' }}>
              Formularios completados
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 140,
              backgroundColor: '#388e3c',
              color: 'white'
            }}
          >
            <Typography component="h2" variant="h6" gutterBottom>
              Datos de Prueba
            </Typography>
            <Typography component="p" variant="h4">
              {surveyData.filter(item => item.isTestData).length}
            </Typography>
            <Typography color="inherit" sx={{ flex: 1, fontSize: '0.875rem' }}>
              Formularios de testing
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 140,
              backgroundColor: '#f57c00',
              color: 'white'
            }}
          >
            <Typography component="h2" variant="h6" gutterBottom>
              Datos Reales
            </Typography>
            <Typography component="p" variant="h4">
              {surveyData.filter(item => !item.isTestData).length}
            </Typography>
            <Typography color="inherit" sx={{ flex: 1, fontSize: '0.875rem' }}>
              Respuestas de estudiantes
            </Typography>
          </Paper>
        </Grid>

        {/* Gender Distribution Chart */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: 400 }}>
            <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Distribución por Género (C01)
              </Typography>
              <Box sx={{ flexGrow: 1, height: '300px' }}>
                {surveyData.length > 0 ? (
                  <Bar 
                    options={genderChartOptions} 
                    data={genderChartData} 
                  />
                ) : (
                  <Box display="flex" justifyContent="center" alignItems="center" height="100%">
                    <Typography variant="body2" color="text.secondary">
                      No hay datos disponibles
                    </Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Smoking Prevalence Chart */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: 400 }}>
            <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Prevalencia de Tabaquismo (C06)
              </Typography>
              <Box sx={{ flexGrow: 1, height: '300px' }}>
                {surveyData.length > 0 ? (
                  <Bar 
                    options={smokingChartOptions} 
                    data={smokingChartData} 
                  />
                ) : (
                  <Box display="flex" justifyContent="center" alignItems="center" height="100%">
                    <Typography variant="body2" color="text.secondary">
                      No hay datos disponibles
                    </Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Alcohol Consumption Chart */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" component="h2" gutterBottom>
                Consumo de Alcohol en la Vida (C17a)
              </Typography>
              <Box sx={{ mt: 2, p: 2, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  📊 Placeholder para Gráfico de Barras Horizontal
                </Typography>
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#e8f5e8' }}>
                      <Typography variant="h6">{alcoholStats.sinConsumo}</Typography>
                      <Typography variant="caption">Sin Consumo</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fff3e0' }}>
                      <Typography variant="h6">{alcoholStats.consumoBajo}</Typography>
                      <Typography variant="caption">Consumo Bajo (1-5 veces)</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#fce4ec' }}>
                      <Typography variant="h6">{alcoholStats.consumoMedio}</Typography>
                      <Typography variant="caption">Consumo Medio (6-19 veces)</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', backgroundColor: '#ffebee' }}>
                      <Typography variant="h6">{alcoholStats.consumoAlto}</Typography>
                      <Typography variant="caption">Consumo Alto (20+ veces)</Typography>
                    </Paper>
                  </Grid>
                </Grid>
                <Typography variant="caption" display="block" sx={{ mt: 2, fontStyle: 'italic' }}>
                  Próximamente: Gráfico interactivo con Chart.js
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Data Quality Info */}
        <Grid item xs={12}>
          <Alert severity="success" sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              📊 Dashboard ESPAD 2024 - Análisis en Tiempo Real
            </Typography>
            <Typography variant="body2">
              • Los gráficos muestran datos dinámicos actualizados en tiempo real basados en las respuestas de la encuesta ESPAD 2024
            </Typography>
            <Typography variant="body2">
              • Gráficos interactivos implementados con Chart.js y react-chartjs-2
            </Typography>
            <Typography variant="body2">
              • Datos procesados: {surveyData.length} formularios ({surveyData.filter(item => item.isTestData).length} de prueba, {surveyData.filter(item => !item.isTestData).length} reales)
            </Typography>
          </Alert>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DashboardPage;
