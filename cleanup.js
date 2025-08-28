// cleanup.js - Script para limpiar datos de prueba de Firestore

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import dotenv from 'dotenv';

dotenv.config();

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

async function cleanupTestData() {
  console.log('🧹 Iniciando limpieza de datos de prueba...');
  
  try {
    // Buscar todos los documentos marcados como datos de prueba
    const q = query(
      collection(db, 'respuestasEstudiantes'), 
      where('isTestData', '==', true)
    );
    
    const querySnapshot = await getDocs(q);
    console.log(`📊 Encontrados ${querySnapshot.size} documentos de prueba`);
    
    if (querySnapshot.size === 0) {
      console.log('✅ No hay datos de prueba que limpiar');
      return;
    }
    
    // Confirmar antes de eliminar
    console.log('\n⚠️  ¿Estás seguro de que quieres eliminar TODOS los datos de prueba?');
    console.log('   Escribe "CONFIRMAR" para continuar, cualquier otra cosa para cancelar:');
    
    // En un entorno real, aquí usarías readline para la confirmación
    // Por ahora, asumimos confirmación para el ejemplo
    const confirmed = true; // Cambiar según necesites
    
    if (!confirmed) {
      console.log('❌ Operación cancelada');
      return;
    }
    
    // Eliminar documentos en lotes
    const BATCH_SIZE = 10;
    const docs = querySnapshot.docs;
    
    for (let i = 0; i < docs.length; i += BATCH_SIZE) {
      const batch = docs.slice(i, i + BATCH_SIZE);
      const deletePromises = batch.map(docSnap => deleteDoc(doc(db, 'respuestasEstudiantes', docSnap.id)));
      
      await Promise.all(deletePromises);
      console.log(`🗑️  Eliminado lote ${Math.floor(i / BATCH_SIZE) + 1} (${batch.length} documentos)`);
    }
    
    console.log('\n✅ Limpieza completada exitosamente');
    
  } catch (error) {
    console.error('❌ Error durante la limpieza:', error);
  }
}

// Ejecutar limpieza
cleanupTestData()
  .then(() => {
    console.log('🏁 Proceso de limpieza finalizado');
  })
  .catch(console.error);
