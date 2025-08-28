# Script de Seeding para Encuesta ESPAD

Este archivo documenta cómo usar los scripts de generación y limpieza de datos de prueba.

## Configuración Inicial

1. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env
   # Editar .env con tus credenciales reales de Firebase
   ```

2. **Verificar dependencias:**
   ```bash
   npm install
   ```

## Uso del Script de Seeding

### Generar datos de prueba
```bash
npm run seed
```

Este comando:
- Genera 10 formularios de respuesta simulados
- Crea respuestas realistas basadas en el tipo de pregunta
- Añade metadatos útiles para tracking
- Procesa en lotes para evitar sobrecargar Firebase

### Características de los datos generados:

- **Respuestas numéricas realistas:** Años de nacimiento, cantidades de bebidas, etc.
- **Selecciones aleatorias:** Para preguntas de opción única y múltiple
- **Metadatos incluidos:**
  - `isTestData: true` (para filtrar fácilmente)
  - `testBatch: "batch_YYYY-MM-DD"`
  - `responseId: "test_timestamp_index"`
  - `surveyMetadata`: duración, tipo de dispositivo, etc.

### Limpiar datos de prueba
```bash
npm run cleanup
```

**⚠️ PRECAUCIÓN:** Esto elimina TODOS los documentos marcados con `isTestData: true`

## Estructura de Datos Generados

Los documentos en Firestore tendrán esta estructura:
```json
{
  "C01": 1,
  "C02a": 2006,
  "C02b": 8,
  "C03a": 3,
  "isTestData": true,
  "testBatch": "batch_2025-08-20",
  "responseId": "test_1692547200000_0",
  "completedAt": "2025-08-20T20:00:00.000Z",
  "surveyMetadata": {
    "startedAt": "2025-08-20T19:45:00.000Z",
    "completedAt": "2025-08-20T20:00:00.000Z",
    "duration": 900,
    "surveyVersion": "1.0",
    "deviceType": "desktop"
  }
}
```

## Consejos para el Desarrollo

1. **Filtrar datos de prueba en consultas:**
   ```javascript
   // Datos reales únicamente
   query(collection(db, 'respuestasEstudiantes'), where('isTestData', '!=', true))
   
   // Solo datos de prueba
   query(collection(db, 'respuestasEstudiantes'), where('isTestData', '==', true))
   ```

2. **Verificar en Firestore Console:**
   - Usa el filtro `isTestData == true` para ver solo datos de prueba
   - Los datos tienen prefijos como `test_` en responseId

3. **Debugging:**
   - El script muestra advertencias de validación
   - Logs detallados de cada paso del proceso
   - Información de campos problemáticos en caso de error

## Personalización

Para ajustar la generación de datos:

1. **Cambiar cantidad:** Modifica `NUM_SURVEYS_TO_CREATE` en `seed.js`
2. **Ajustar respuestas:** Modifica la función `generateRandomAnswer()`
3. **Metadatos adicionales:** Añade campos en `createAndSubmitSurvey()`

## Troubleshooting

- **Error "process is not defined":** Asegúrate de ejecutar con Node.js, no en el navegador
- **Error de Firebase:** Verifica las credenciales en `.env`
- **Campos inválidos:** El script sanitiza automáticamente las claves problemáticas
