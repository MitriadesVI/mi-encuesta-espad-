// seed.js

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import dotenv from 'dotenv';
import { readFileSync } from 'fs';

dotenv.config();

const surveyData = JSON.parse(readFileSync('./src/encuestaEstudiante.json', 'utf-8'));
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// --- FUNCIÓN DE SANEO MEJORADA ---
// Reemplaza caracteres no válidos y asegura que las claves cumplan con las reglas de Firestore
function sanitizeKey(key) {
  if (typeof key !== 'string') return key;
  
  // Firestore no permite claves que empiecen con números o contengan ciertos caracteres
  let sanitized = key
    .replace(/[^a-zA-Z0-9_]/g, '_') // Reemplazar caracteres especiales con underscore
    .replace(/^([0-9])/, '_$1')     // Si empieza con número, agregar underscore al principio
    .replace(/__+/g, '_')           // Eliminar underscores consecutivos
    .replace(/^_+|_+$/g, '');       // Eliminar underscores al inicio y final
  
  // Asegurar que no esté vacío y no sea una palabra reservada
  if (!sanitized || sanitized === '') {
    sanitized = 'field_' + Math.random().toString(36).substr(2, 9);
  }
  
  // Firestore tiene límite de 1500 bytes para nombres de campo
  if (sanitized.length > 100) {
    sanitized = sanitized.substr(0, 100);
  }
  
  return sanitized;
}

// --- FUNCIÓN DE VALIDACIÓN ---
function validateSurveyData(data) {
  const issues = [];
  
  for (const [key, value] of Object.entries(data)) {
    // Validar nombres de campos
    if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(key)) {
      issues.push(`Campo con nombre inválido: "${key}"`);
    }
    
    // Validar tipos de datos
    if (value !== null && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date)) {
      issues.push(`Campo "${key}" contiene un objeto anidado, lo cual no es recomendado`);
    }
    
    // Validar arrays muy grandes
    if (Array.isArray(value) && value.length > 50) {
      issues.push(`Campo "${key}" contiene un array muy grande (${value.length} elementos)`);
    }
  }
  
  return issues;
}

function generateRandomAnswer(question) {
    const rand = (max) => Math.floor(Math.random() * max);
    const randBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    
    if (!question || !question.type) return null;
    
    switch (question.type) {
        case 'singleChoice':
            if (!question.options || question.options.length === 0) return null;
            return question.options[rand(question.options.length)].value;
            
        case 'multiChoice': {
            if (!question.options || question.options.length === 0) return [];
            // Seleccionar entre 1 y 3 opciones máximo para ser más realista
            const maxToSelect = Math.min(3, question.options.length);
            const numToSelect = randBetween(1, maxToSelect);
            return [...question.options]
                .sort(() => 0.5 - Math.random())
                .slice(0, numToSelect)
                .map(opt => opt.value);
        }
        
        case 'numeric': {
            // Generar números más realistas según el contexto de la pregunta
            const questionText = question.text?.toLowerCase() || '';
            
            if (questionText.includes('año') && questionText.includes('nac')) {
                // Año de nacimiento: entre 2005-2009 (estudiantes de 15-19 años)
                return randBetween(2005, 2009);
            } else if (questionText.includes('mes')) {
                // Mes: entre 1-12
                return randBetween(1, 12);
            } else if (questionText.includes('día') && questionText.includes('alcohol')) {
                // Días de consumo de alcohol: 0-7
                return randBetween(0, 7);
            } else if (questionText.includes('vaso') || questionText.includes('tercios') || questionText.includes('chupito')) {
                // Cantidad de bebidas: 0-10
                return randBetween(0, 10);
            } else {
                // Valor genérico
                return randBetween(0, 50);
            }
        }
        
        case 'text': {
            // Generar texto de ejemplo para preguntas abiertas
            const examples = [
                'Respuesta de ejemplo',
                'Sin comentarios adicionales',
                'No aplica',
                'Otros motivos personales',
                'Información adicional del estudiante'
            ];
            return examples[rand(examples.length)];
        }
        
        case 'grid': {
            if (!question.rows || !question.columns || question.columns.length === 0) return {};
            const gridAnswers = {};
            question.rows.forEach(row => {
                gridAnswers[row.id] = question.columns[rand(question.columns.length)].value;
            });
            return gridAnswers;
        }
        
        case 'group': {
            const groupAnswers = {};
            if (question.questions) {
                question.questions.forEach(subQuestion => {
                    const answer = generateRandomAnswer(subQuestion);
                    if (subQuestion.type === 'grid') {
                        Object.assign(groupAnswers, answer);
                    } else {
                        groupAnswers[subQuestion.id] = answer;
                    }
                });
            }
            return groupAnswers;
        }
        
        default: 
            console.warn(`Tipo de pregunta no reconocido: ${question.type}`);
            return null;
    }
}

async function createAndSubmitSurvey(index) {
  const allAnswers = {};
  
  // Agregar metadatos de la encuesta
  const now = new Date();
  const startTime = new Date(now.getTime() - Math.random() * 1800000); // Hasta 30 min antes
  
  allAnswers.surveyMetadata = {
    startedAt: startTime.toISOString(),
    completedAt: now.toISOString(),
    duration: Math.floor((now.getTime() - startTime.getTime()) / 1000), // duración en segundos
    surveyVersion: '1.0',
    userAgent: 'TestAgent/1.0',
    deviceType: ['desktop', 'mobile', 'tablet'][Math.floor(Math.random() * 3)]
  };

  // Procesar todas las preguntas
  surveyData.pages.forEach(page => {
    console.log(`  📄 Procesando página: "${page.name}"`);
    
    page.questions.forEach(question => {
      const answer = generateRandomAnswer(question);
      
      if (question.type === 'grid' || question.type === 'group') {
        // Para preguntas grid y group, expandir las respuestas
        for (const key in answer) {
          const sanitized = sanitizeKey(key);
          allAnswers[sanitized] = answer[key];
        }
      } else if (question.id) {
        // Para preguntas individuales
        const sanitized = sanitizeKey(question.id);
        allAnswers[sanitized] = answer;
      }
    });
  });

  // Agregar metadatos adicionales
  allAnswers.completedAt = now.toISOString();
  allAnswers.isTestData = true;
  allAnswers.testBatch = `batch_${new Date().toISOString().split('T')[0]}`;
  allAnswers.responseId = `test_${Date.now()}_${index}`;
  
  // Validar datos antes de enviar
  const validationIssues = validateSurveyData(allAnswers);
  if (validationIssues.length > 0) {
    console.warn(`⚠️  Advertencias de validación para formulario #${index + 1}:`);
    validationIssues.forEach(issue => console.warn(`   - ${issue}`));
  }
  
  try {
    const docRef = await addDoc(collection(db, 'respuestasEstudiantes'), allAnswers);
    console.log(`✅ Formulario de prueba #${index + 1} guardado con ID: ${docRef.id}`);
    
    // Log de estadísticas
    const answersCount = Object.keys(allAnswers).filter(key => 
      !['completedAt', 'isTestData', 'testBatch', 'responseId', 'surveyMetadata'].includes(key)
    ).length;
    console.log(`   📊 Respuestas generadas: ${answersCount}`);
    
  } catch (e) {
    console.error(`❌ Error guardando el formulario #${index + 1}: `, e.message);
    
    // Log más detallado para debugging
    if (e.message.includes('Invalid field name')) {
      console.error('   🔍 Posibles claves problemáticas encontradas:');
      Object.keys(allAnswers).forEach(key => {
        if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(key)) {
          console.error(`     - "${key}"`);
        }
      });
    }
  }
}


// Configuración del seeding
const NUM_SURVEYS_TO_CREATE = 10; // Incrementamos a 10 para tener más datos de prueba
const BATCH_SIZE = 3; // Procesar en lotes para evitar sobrecargar Firebase

console.log(`🚀 Iniciando siembra de ${NUM_SURVEYS_TO_CREATE} formularios de prueba...`);
console.log(`📋 Estructura de la encuesta: ${surveyData.pages.length} páginas`);

// Procesar en lotes para mejor rendimiento
async function seedInBatches() {
  for (let i = 0; i < NUM_SURVEYS_TO_CREATE; i += BATCH_SIZE) {
    const batchEnd = Math.min(i + BATCH_SIZE, NUM_SURVEYS_TO_CREATE);
    console.log(`\n🔄 Procesando lote ${Math.floor(i/BATCH_SIZE) + 1}: formularios ${i + 1}-${batchEnd}`);
    
    const batchPromises = [];
    for (let j = i; j < batchEnd; j++) {
      batchPromises.push(createAndSubmitSurvey(j));
    }
    
    await Promise.all(batchPromises);
    
    // Pequeña pausa entre lotes
    if (batchEnd < NUM_SURVEYS_TO_CREATE) {
      console.log('⏳ Pausa entre lotes...');
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
}

try {
  await seedInBatches();
  console.log('\n🎉 Siembra completada exitosamente!');
  console.log('📊 Revisa tu base de datos de Firestore para ver los datos generados.');
  console.log('🔍 Filtro recomendado: isTestData == true');
} catch (error) {
  console.error('\n❌ Error durante la siembra:', error);
} finally {
  console.log('🏁 Proceso finalizado.');
}