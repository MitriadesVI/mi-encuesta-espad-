// src/SingleChoiceQuestion.jsx

import React from 'react';
import { FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from '@mui/material';

const SingleChoiceQuestion = ({ question, onAnswerChange, currentValue }) => {
  return (
    <FormControl component="fieldset" fullWidth>
      <FormLabel component="legend">{question.text}</FormLabel>
      <RadioGroup
        name={question.id}
        value={currentValue || ''}
        onChange={(e) => onAnswerChange(question.id, String(e.target.value))} // Convertimos a String para consistencia
      >
        {question.options.map((option) => (
          <FormControlLabel 
            key={option.value} 
            value={String(option.value)} 
            control={<Radio />} 
            label={option.label} 
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
};

// --- CORRECCIÓN ---
// La 'Q' debe ser mayúscula
export default SingleChoiceQuestion;