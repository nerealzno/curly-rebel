// Script para sincronizar el perfil admin en Firestore
// Ejecutar una sola vez: node scripts/setup-admin.mjs

import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCZAu6OeIgdxxwQqtom-2vzxA6YsDvob0M",
  authDomain: "curly-rebel.firebaseapp.com",
  projectId: "curly-rebel",
  storageBucket: "curly-rebel.firebasestorage.app",
  messagingSenderId: "808613267277",
  appId: "1:808613267277:web:e7e72d6d67783622b31904",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app, 'curly1');

const ADMIN_EMAIL = 'admin@admin.com';
const ADMIN_PASSWORD = 'admin_1234';

async function setup() {
  console.log('🔧 Configurando perfil admin en Firestore...\n');

  try {
    // Login con el usuario existente para obtener su UID
    const result = await signInWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);
    const uid = result.user.uid;
    console.log(`✅ Login OK — UID: ${uid}`);

    // Crear/actualizar el documento de perfil en Firestore
    await setDoc(doc(db, 'users', uid), {
      name: 'Administrador',
      email: ADMIN_EMAIL,
      role: 'admin',
      joinedYear: 2024,
      active: true,
      curlType: '',
      bio: '',
    }, { merge: true });

    console.log('✅ Perfil de admin creado/actualizado en Firestore (users/' + uid + ')');
    console.log('\n🎉 ¡Todo listo! Puedes loguearte con:');
    console.log(`   Email:    ${ADMIN_EMAIL}`);
    console.log(`   Password: ${ADMIN_PASSWORD}`);

  } catch (err) {
    console.error('❌ Error:', err.code, err.message);
  }

  process.exit(0);
}

setup();
