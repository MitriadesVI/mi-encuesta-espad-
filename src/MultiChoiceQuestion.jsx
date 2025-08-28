// src/MultiChoiceQuestion.jsx
import React from 'react';
import { FormControl, FormGroup, FormControlLabel, FormLabel, Checkbox } from '@mui/material';

const MultiChoiceQuestion = ({ question, onAnswerChange, currentValue }) => {
  const currentAnswers = currentValue || [];

  const handleChange = (event) => {
    const { value, checked } = event.target;
    // --- CORRECCIÓN ---
    // Ya no convertimos a número. Trabajaremos con el valor tal como viene (puede ser string o número).
    const selectedValue = value;

    let newAnswers;
    if (checked) {
      newAnswers = [...currentAnswers, selectedValue];
    } else {
      newAnswers = currentAnswers.filter((answer) => String(answer) !== String(selectedValue));
    }
    onAnswerChange(question.id, newAnswers);
  };

  return (
    <FormControl component="fieldset" fullWidth>
      <FormLabel component="legend">{question.text}</FormLabel>
      <FormGroup>
        {question.options.map((option) => (
          <FormControlLabel
            key={option.value}
            control={
              <Checkbox
                // Comparamos los valores como strings para evitar problemas de tipos.
                checked={currentAnswers.map(String).includes(String(option.value))}
                onChange={handleChange}
                value={option.value} // El valor puede ser letra o número
              />
            }
            label={option.label}
          />
        ))}
      </FormGroup>
    </FormControl>
  );
};

export default MultiChoiceQuestion;