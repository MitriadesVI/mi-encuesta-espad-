// src/DateQuestion.jsx
import React from 'react';
import { Box, TextField, Typography } from '@mui/material';

const DateQuestion = ({ question, onAnswerChange, answers }) => {
  // Las respuestas se guardan en el ID principal de la pregunta, ej: "CR01"
  const dayValue = answers[`${question.id}a`] || '';
  const monthValue = answers[`${question.id}b`] || '';

  return (
    <Box>
      <Typography variant="body1" sx={{ mb: 1, fontWeight: 'medium' }}>
        {question.text}
      </Typography>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <TextField
          type="number"
          label="Día"
          value={dayValue}
          onChange={(e) => onAnswerChange(`${question.id}a`, e.target.value)}
          variant="outlined"
          sx={{ width: '100px' }}
        />
        <TextField
          type="number"
          label="Mes"
          value={monthValue}
          onChange={(e) => onAnswerChange(`${question.id}b`, e.target.value)}
          variant="outlined"
          sx={{ width: '100px' }}
        />
      </Box>
    </Box>
  );
};

export default DateQuestion;