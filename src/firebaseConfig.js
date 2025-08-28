// src/firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Las variables de entorno se cargan desde el archivo .env.local
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Validamos que las claves se cargaron
if (!firebaseConfig.apiKey) {
  console.error("ERROR: No se encontraron las claves de Firebase en .env.local");
}

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// --- LÍNEA MÁS IMPORTANTE Y CAUSA DEL ERROR ---
// Inicializamos Firestore y lo EXPORTAMOS para que otros archivos puedan usarlo.
// La palabra 'export' es la que soluciona el problema.
export const db = getFirestore(app);
// --- FIN DE LA CORRECCIÓN ---