// src/SurveyPage.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Card, CardContent, Typography, CircularProgress } from '@mui/material';
import QuestionRenderer from './QuestionRenderer.jsx';
import { db } from './firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';

const SurveyPage = ({ surveyData, collectionName }) => {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleAnswerChange = (questionId, value) => {
    setAnswers(prevAnswers => ({
      ...prevAnswers,
      [questionId]: value,
    }));
  };

  const currentPage = surveyData.pages[currentPageIndex];
  const isLastPage = currentPageIndex === surveyData.pages.length - 1;

  const handleNext = async () => {
    if (isLastPage) {
      setIsSubmitting(true);
      try {
        const processedAnswers = { ...answers };
        for (const key in processedAnswers) {
          const value = processedAnswers[key];
          // Solo convierte a número si es una cadena que contiene exclusivamente dígitos
          if (typeof value === 'string' && /^\d+$/.test(value)) {
            processedAnswers[key] = Number(value);
          }
        }

        await addDoc(collection(db, collectionName), {
          ...processedAnswers,
          completedAt: new Date().toISOString(),
        });
        // Idealmente, aquí crearíamos una página de "Gracias", pero por ahora volvemos al inicio.
        navigate('/');
      } catch (error) {
        console.error("Error al guardar las respuestas: ", error);
        alert("Hubo un error al enviar la encuesta. Por favor, inténtalo de nuevo.");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setCurrentPageIndex(currentPageIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex(currentPageIndex - 1);
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" component="h2" gutterBottom>{surveyData.title}</Typography>
        <Typography variant="subtitle1" gutterBottom>{currentPage.name}</Typography>
        
        {currentPage.questions.map((question) => (
          <React.Fragment key={question.id}>
            <Box sx={{ mb: 3 }}>
              <QuestionRenderer 
                question={question}
                onAnswerChange={handleAnswerChange}
                answers={answers}
              />
            </Box>

            {question.followUp && Number(answers[question.id]) === question.followUp.onValue && (
              <Box sx={{ mb: 3, ml: 4, borderLeft: '2px solid #eee', pl: 2 }}>
                <QuestionRenderer
                  question={question.followUp.question}
                  onAnswerChange={handleAnswerChange}
                  answers={answers}
                />
              </Box>
            )}
          </React.Fragment>
        ))}

        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between' }}>
          <Button variant="outlined" onClick={handlePrev} disabled={currentPageIndex === 0}>
            Anterior
          </Button>
          <Button variant="contained" onClick={handleNext} disabled={isSubmitting}>
            {isSubmitting ? <CircularProgress size={24} /> : (isLastPage ? 'Finalizar y Enviar' : 'Siguiente')}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default SurveyPage;