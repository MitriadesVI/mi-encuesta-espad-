// src/TextQuestion.jsx

import React from 'react';
import { TextField } from '@mui/material';

const TextQuestion = ({ question, onAnswerChange, currentValue }) => {
  return (
    <TextField
      fullWidth
      type="text"
      label={question.text}
      name={question.id}
      value={currentValue || ''}
      onChange={(e) => onAnswerChange(question.id, e.target.value)}
      variant="outlined"
    />
  );
};

// --- CORRECCIÓN ---
// La 'Q' debe ser mayúscula para coincidir con el nombre del componente
export default TextQuestion;