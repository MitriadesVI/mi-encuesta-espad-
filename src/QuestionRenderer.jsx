// src/QuestionRenderer.jsx
import React from 'react';
import SingleChoiceQuestion from './SingleChoiceQuestion.jsx';
import MultiChoiceQuestion from './MultiChoiceQuestion.jsx';
import NumericQuestion from './NumericQuestion.jsx';
import TextQuestion from './TextQuestion.jsx';
import TextareaQuestion from './TextareaQuestion.jsx';
import GridQuestion from './GridQuestion.jsx';
import GroupQuestion from './GroupQuestion.jsx'; // <-- Nuevo

const QuestionRenderer = ({ question, onAnswerChange, answers }) => {
  const props = { question, onAnswerChange, answers, currentValue: answers[question.id] };

  switch (question.type) {
    case 'group': // <-- Nuevo caso
      return <GroupQuestion {...props} />;
    case 'singleChoice':
      return <SingleChoiceQuestion {...props} />;
    case 'multiChoice':
      return <MultiChoiceQuestion {...props} />;
    case 'numeric':
      return <NumericQuestion {...props} />;
    case 'text':
      return <TextQuestion {...props} />;
    case 'textarea':
      return <TextareaQuestion {...props} />;
    case 'grid':
      return <GridQuestion {...props} />;
    
    // ... (el resto sin cambios) ...
    case 'numericGrid':
    case 'date':
      return <p>Pregunta de tipo '{question.type}' aún no implementada.</p>
    default:
      return <p>Tipo de pregunta no soportado: {question.type}</p>;
  }
};

export default QuestionRenderer;