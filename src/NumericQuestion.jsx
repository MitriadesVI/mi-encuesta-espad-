// src/NumericQuestion.jsx

import React from 'react';
import { TextField } from '@mui/material';

const NumericQuestion = ({ question, onAnswerChange, currentValue }) => {
  return (
    <TextField
      fullWidth
      type="number"
      label={question.text}
      name={question.id}
      value={currentValue || ''}
      onChange={(e) => onAnswerChange(question.id, e.target.value)}
      variant="outlined"
      placeholder={question.placeholder || ''}
    />
  );
};

// --- CORRECCIÓN ---
// La 'Q' debe ser mayúscula para coincidir con el nombre del componente
export default NumericQuestion;