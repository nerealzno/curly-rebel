import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile as fbUpdateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';

const AuthContext = createContext(null);

// Cuenta de admin fija
const ADMIN_EMAIL = 'admin@admin.com';
const ADMIN_PASSWORD = 'admin_1234';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ── Listener de sesión Firebase ─────────────────── */
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Buscar perfil en Firestore
        try {
          const profileRef = doc(db, 'users', firebaseUser.uid);
          const profileSnap = await getDoc(profileRef);

          if (profileSnap.exists()) {
            const profileData = profileSnap.data();
            setUser({
              id: firebaseUser.uid,
              email: firebaseUser.email,
              name: profileData.name || firebaseUser.displayName || '',
              role: profileData.role || 'user',
              curlType: profileData.curlType || '',
              bio: profileData.bio || '',
              joinedYear: profileData.joinedYear || new Date().getFullYear(),
            });
          } else {
            // Usuario existe en Auth pero no en Firestore (primer login de admin, etc.)
            setUser({
              id: firebaseUser.uid,
              email: firebaseUser.email,
              name: firebaseUser.displayName || '',
              role: firebaseUser.email === ADMIN_EMAIL ? 'admin' : 'user',
              curlType: '',
              bio: '',
              joinedYear: new Date().getFullYear(),
            });
          }
        } catch (err) {
          // Si Firestore falla, usar datos básicos de Auth
          setUser({
            id: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || '',
            role: firebaseUser.email === ADMIN_EMAIL ? 'admin' : 'user',
            curlType: '',
            bio: '',
            joinedYear: new Date().getFullYear(),
          });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  /* ── Auth actions ────────────────────────────── */

  const login = async ({ email, password }) => {
    const result = await signInWithEmailAndPassword(auth, email, password);
    // El onAuthStateChanged se encargará de setUser
    // Retornar datos básicos para la redirección
    const profileRef = doc(db, 'users', result.user.uid);
    const profileSnap = await getDoc(profileRef);
    const role = profileSnap.exists()
      ? profileSnap.data().role || 'user'
      : email.trim().toLowerCase() === ADMIN_EMAIL ? 'admin' : 'user';
    return { ...result.user, role };
  };

  const register = async ({ email, password, name, role = 'user' }) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);

    // Actualizar displayName en Firebase Auth
    await fbUpdateProfile(result.user, { displayName: name });

    // Crear perfil en Firestore
    const profileRef = doc(db, 'users', result.user.uid);
    await setDoc(profileRef, {
      name,
      email: email.trim().toLowerCase(),
      role,
      curlType: '',
      bio: '',
      joinedYear: new Date().getFullYear(),
      active: true,
    });

    return { id: result.user.uid, email: result.user.email, name, role };
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  const updateProfile = async (updates) => {
    if (!user) return;
    try {
      const profileRef = doc(db, 'users', user.id);
      await updateDoc(profileRef, updates);
      setUser((prev) => ({ ...prev, ...updates }));
    } catch (err) {
      // Fallback: actualizar solo estado local
      setUser((prev) => ({ ...prev, ...updates }));
    }
  };

  return (
    <AuthContext.Provider value={{
      user, loading,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin',
      login, register, logout, updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
