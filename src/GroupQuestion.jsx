// src/GroupQuestion.jsx
import React from 'react';
import { Box, Typography } from '@mui/material';
import QuestionRenderer from './QuestionRenderer.jsx';

const GroupQuestion = ({ question, onAnswerChange, answers }) => {
  return (
    <Box sx={{ border: '1px solid #ddd', p: 2, borderRadius: 1 }}>
      <Typography variant="body1" sx={{ fontWeight: 'bold', mb: 2 }}>
        {question.text}
      </Typography>
      {question.questions.map((subQuestion) => (
        <Box key={subQuestion.id} sx={{ mb: 2 }}>
          <QuestionRenderer
            question={subQuestion}
            onAnswerChange={onAnswerChange}
            answers={answers}
          />
        </Box>
      ))}
    </Box>
  );
};

export default GroupQuestion;