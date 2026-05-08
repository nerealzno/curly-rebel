import React, { createContext, useContext, useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';

const UsersContext = createContext(null);

// Seed de ejemplo para que el admin no vea la tabla vacía (fallback si Firestore está vacío)
const SEED_USERS = [
  { id: 'seed-1', name: 'Laura García',    email: 'laura@email.com',  role: 'user', joinedYear: 2024, curlType: '3B',   active: true },
  { id: 'seed-2', name: 'María Fernández', email: 'maria@email.com',  role: 'user', joinedYear: 2024, curlType: 'Wavy', active: true },
  { id: 'seed-3', name: 'Ana Pérez',       email: 'ana@email.com',    role: 'user', joinedYear: 2024, curlType: '4C',   active: true },
  { id: 'seed-4', name: 'Sara López',      email: 'sara@email.com',   role: 'user', joinedYear: 2025, curlType: '3A',   active: true },
  { id: 'seed-5', name: 'Claudia Ruiz',    email: 'clau@email.com',   role: 'user', joinedYear: 2025, curlType: '3C',   active: false },
];

export const UsersProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  // Carga la lista desde Firestore
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'users'));
        if (!snapshot.empty) {
          const firestoreUsers = snapshot.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }));
          setUsers(firestoreUsers);
        } else {
          // Firestore vacío: mostrar seed como demo
          setUsers(SEED_USERS);
        }
      } catch (err) {
        console.warn('No se pudo cargar usuarios de Firestore, usando seed:', err);
        setUsers(SEED_USERS);
      }
    };
    fetchUsers();
  }, []);

  /** Añade un usuario al estado local (Firestore se encarga desde AuthContext) */
  const addUser = (user) => {
    setUsers((prev) => {
      if (prev.find((u) => u.email === user.email)) return prev;
      return [...prev, { ...user, active: true }];
    });
  };

  /** Activa/desactiva un usuario */
  const toggleUserActive = async (id) => {
    const target = users.find((u) => u.id === id);
    if (!target) return;
    const newActive = !target.active;
    try {
      await updateDoc(doc(db, 'users', id), { active: newActive });
    } catch (_) {}
    setUsers(users.map((u) => u.id === id ? { ...u, active: newActive } : u));
  };

  /** Elimina un usuario */
  const removeUser = async (id) => {
    try {
      await deleteDoc(doc(db, 'users', id));
    } catch (_) {}
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <UsersContext.Provider value={{ users, addUser, toggleUserActive, removeUser }}>
      {children}
    </UsersContext.Provider>
  );
};

export const useUsers = () => {
  const ctx = useContext(UsersContext);
  if (!ctx) throw new Error('useUsers must be used within a UsersProvider');
  return ctx;
};
