// src/TextareaQuestion.jsx
import React from 'react';
import { TextField } from '@mui/material';

const TextareaQuestion = ({ question, onAnswerChange, currentValue }) => {
  return (
    <TextField
      fullWidth
      multiline // La propiedad clave para hacerlo un área de texto
      rows={4} // Número de filas iniciales
      label={question.text}
      name={question.id}
      value={currentValue || ''}
      onChange={(e) => onAnswerChange(question.id, e.target.value)}
      variant="outlined"
    />
  );
};

export default TextareaQuestion;