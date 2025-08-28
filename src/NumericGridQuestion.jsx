// src/NumericGridQuestion.jsx
import React from 'react';
import { Box, TextField, Typography } from '@mui/material';

const NumericGridQuestion = ({ question, onAnswerChange, answers }) => {
  return (
    <Box>
      <Typography variant="body1" sx={{ mb: 1, fontWeight: 'medium' }}>
        {question.text}
      </Typography>
      <Box sx={{ display: 'flex', gap: 2 }}>
        {question.fields.map((field) => (
          <TextField
            key={field.id}
            type="number"
            label={field.label}
            value={answers[field.id] || ''}
            onChange={(e) => onAnswerChange(field.id, e.target.value)}
            variant="outlined"
          />
        ))}
      </Box>
    </Box>
  );
};

export default NumericGridQuestion;