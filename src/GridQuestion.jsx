// src/GridQuestion.jsx

import React from 'react';
import { 
  Paper, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Typography, Radio 
} from '@mui/material';

const GridQuestion = ({ question, onAnswerChange, answers }) => {
  return (
    <TableContainer component={Paper} variant="outlined">
      <Typography variant="body1" sx={{ p: 2, fontWeight: 'bold' }}>
        {question.text}
      </Typography>
      {/* CORRECCIÓN: Eliminamos cualquier espacio entre el contenedor y la tabla */}
      <Table aria-label={question.text} sx={{ tableLayout: 'fixed' }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ width: '30%' }} /> 
            {question.columns.map((col) => (
              <TableCell key={col.value} align="center">
                {col.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {question.rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell component="th" scope="row">
                {row.label}
              </TableCell>
              {question.columns.map((col) => (
                <TableCell key={col.value} align="center">
                  <Radio
                    name={row.id}
                    value={String(col.value)}
                    // Convertimos ambos a número para una comparación segura
                    checked={Number(answers[row.id]) === Number(col.value)}
                    onChange={(e) => onAnswerChange(row.id, e.target.value)}
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default GridQuestion;