Documentación del Proyecto: Encuesta Digital ESPAD 2024
1. Resumen del Proyecto
Este proyecto es una aplicación web diseñada para digitalizar, administrar y recopilar los datos de las encuestas del Proyecto ESPAD 2024 (Encuesta Europea en Estudiantes sobre Alcohol y otras Drogas). La aplicación reemplaza el proceso manual de rellenar cuestionarios en papel, agilizando la recolección y centralizando los datos para un análisis posterior eficiente.
El sistema cuenta con dos flujos principales:
Informe de Aula: Un formulario corto destinado a ser completado por el encuestador para registrar metadatos de la sesión (asistencia, incidencias, etc.).
Encuesta para Estudiantes: El cuestionario completo y anónimo que debe ser respondido por cada estudiante participante.
Además, incluye un panel de control (Dashboard) para el monitoreo en tiempo real de las respuestas recibidas y la visualización de análisis preliminares.
2. Arquitectura y Tecnologías Utilizadas
La aplicación sigue una arquitectura moderna basada en JavaScript, comúnmente conocida como stack JAMstack (JavaScript, APIs, and Markup).
Frontend (Interfaz de Usuario):
Framework: React 18 (utilizando Vite.js para el entorno de desarrollo y empaquetado). React nos permite construir una interfaz de usuario interactiva y eficiente a base de componentes reutilizables.
Librería de Componentes: Material-UI (MUI) 5. Proporciona componentes de alta calidad (botones, tarjetas, tablas, grids) que aceleran el desarrollo y aseguran una experiencia de usuario consistente y profesional.
Enrutamiento: React Router 6. Gestiona la navegación entre las diferentes páginas de la aplicación (inicio, encuestas, dashboard) de manera fluida en una Single Page Application (SPA).
Visualización de Datos: Chart.js con react-chartjs-2. Librerías utilizadas en el dashboard para renderizar gráficos de barras interactivos y visualmente atractivos.
Backend (Servicios y Base de Datos):
Plataforma: Google Firebase. Se utiliza como un Backend-as-a-Service (BaaS), lo que nos provee de una infraestructura robusta sin necesidad de gestionar servidores.
Base de Datos: Firestore. Una base de datos NoSQL, flexible y en tiempo real, donde se almacenan todas las respuestas de las encuestas. Los datos se organizan en colecciones (respuestasEstudiantes, informesAula).
Configuración Segura: Las claves de conexión a Firebase se gestionan de forma segura a través de variables de entorno (archivo .env.local) y no se exponen directamente en el código.
Entorno de Desarrollo:
Gestor de Paquetes: npm.
Servidor de Desarrollo: Vite.js.
Lenguaje: JavaScript (ES6+) con sintaxis JSX.
3. Estructura y Componentes Clave
La estructura del código fuente (src/) está organizada por funcionalidad para facilitar su mantenimiento.
Archivos de Configuración y Datos:
firebaseConfig.js: Inicializa y exporta la conexión a la base de datos de Firestore.
informeAula.json: Contiene la estructura completa (preguntas, tipos, opciones) de la encuesta para el encuestador. La lógica de la encuesta reside aquí, no en el código.
encuestaEstudiante.json: Contiene la estructura completa y paginada de la encuesta para estudiantes.
Componentes Principales (Páginas):
App.jsx: El componente raíz que configura el enrutamiento de la aplicación.
HomePage.jsx: La página de inicio que permite al usuario seleccionar qué encuesta desea realizar.
SurveyPage.jsx: El motor de la aplicación. Un componente altamente reutilizable que recibe un archivo JSON de encuesta y lo renderiza dinámicamente, gestionando el estado de las respuestas, la paginación y el envío final a Firestore.
dashboard/DashboardPage.jsx: El panel de administración que se conecta a Firestore para leer los datos en tiempo real y mostrarlos en forma de resúmenes y gráficos.
Componentes de Pregunta Reutilizables:
Son componentes "tontos" cuya única misión es renderizar un tipo de pregunta específico. Todos reciben un objeto question y funciones callback.
QuestionRenderer.jsx: Un componente "inteligente" que actúa como un director de orquesta. Recibe una pregunta del JSON y, basándose en su type, decide qué componente específico debe renderizar.
SingleChoiceQuestion.jsx: Renderiza una pregunta con opciones de radio button.
MultiChoiceQuestion.jsx: Renderiza una pregunta con opciones de checkbox.
GridQuestion.jsx: Renderiza complejas preguntas de cuadrícula en una tabla.
NumericQuestion.jsx: Renderiza un campo para introducir números.
TextQuestion.jsx: Renderiza un campo de texto simple.
TextareaQuestion.jsx: Renderiza un área de texto de múltiples líneas.
GroupQuestion.jsx: Renderiza un conjunto de sub-preguntas dentro de un contenedor visual.
DateQuestion.jsx y NumericGridQuestion.jsx: Componentes específicos para el "Informe de Aula".
4. Flujo de Datos y Funcionamiento
Carga Inicial: App.jsx define las rutas. El usuario llega a HomePage.jsx.
Selección de Encuesta: Al hacer clic en un botón, React Router carga el componente SurveyPage.jsx, pasándole como prop el JSON correspondiente (ej: surveyData={encuestaEstudianteData}).
Renderizado Dinámico: SurveyPage.jsx lee la primera página del JSON (surveyData.pages[0]). Itera sobre el array questions de esa página.
Delegación: Por cada pregunta, SurveyPage.jsx invoca a QuestionRenderer.jsx.
Selección de Componente: QuestionRenderer.jsx usa un switch para leer la propiedad type de la pregunta y renderizar el componente adecuado (ej: <GridQuestion />).
Gestión de Estado: Cada vez que el usuario responde a una pregunta, el componente específico (ej: <GridQuestion />) llama a la función handleAnswerChange (pasada como prop desde SurveyPage). Esta función actualiza el objeto answers en el estado de SurveyPage.
Navegación: Al hacer clic en "Siguiente", SurveyPage actualiza su estado currentPageIndex, lo que provoca que React vuelva a renderizar el componente con las preguntas de la nueva página.
Envío a Firebase: En la última página, el botón "Finalizar y Enviar" llama a la función handleNext. Esta función:
a. "Sanea" el objeto de respuestas answers para asegurar la compatibilidad con Firestore.
b. Añade una marca de tiempo (completedAt).
c. Usa la función addDoc del SDK de Firebase para guardar el objeto completo como un nuevo documento en la colección correspondiente.
d. Redirige al usuario a la página de inicio.
5. Cómo Extender o Modificar el Proyecto
Para cambiar el texto de una pregunta: Simplemente edita el campo "text" en el archivo .json correspondiente. No necesitas tocar ningún archivo de código .jsx.
Para añadir una nueva pregunta: Añade un nuevo objeto al array questions en la página deseada del .json, asegurándote de que el type corresponda a un componente existente.
Para añadir un nuevo tipo de pregunta:
Crea un nuevo componente React (ej: SliderQuestion.jsx).
Añade un nuevo case en el switch de QuestionRenderer.jsx para que sepa cuándo usar tu nuevo componente.
Ya puedes usar "type": "slider" en tus archivos .json.
Para añadir un nuevo gráfico al dashboard:
Edita dashboard/DashboardPage.jsx.
Añade un nuevo React.useMemo para calcular los datos del nuevo gráfico a partir de surveyData.
Añade un nuevo Grid item en el JSX para renderizar el nuevo componente de gráfico.