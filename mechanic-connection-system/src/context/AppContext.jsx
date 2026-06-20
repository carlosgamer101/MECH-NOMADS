// src/context/AppContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firebaseConfig';
import { 
  onAuthStateChanged, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut 
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc,
  updateDoc, 
  addDoc, 
  onSnapshot, 
  query, 
  where 
} from 'firebase/firestore';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeIncident, setActiveIncident] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. Monitor active session status changes
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Pull full profile details from the firestore collection
        const userDocRef = doc(db, 'users', user.uid);
        const userDocSnap = await getDoc(userDocRef);
        
        if (userDocSnap.exists()) {
          setCurrentUser({ uid: user.uid, ...userDocSnap.data() });
        } else {
          setCurrentUser({ uid: user.uid, email: user.email });
        }
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribeAuth();
  }, []);

  // 2. Continuous real-time stream listener for emergency broadcasts
  useEffect(() => {
    const incidentsQuery = query(
      collection(db, 'incidents'), 
      where('status', 'in', ['pending', 'accepted'])
    );

    const unsubscribeIncidents = onSnapshot(incidentsQuery, (snapshot) => {
      const docs = [];
      snapshot.forEach(doc => {
        docs.push({ id: doc.id, ...doc.data() });
      });
      if (docs.length > 0) {
        setActiveIncident(docs[0]);
      } else {
        setActiveIncident(null);
      }
    });

    return () => unsubscribeIncidents();
  }, []);

  // 3. User Authentication Core Functions
  const registerWithEmail = async (email, password, roleProfile) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Seed baseline user document profiles into the database
      const initialProfile = {
        email: user.email,
        role: roleProfile, // 'motorist' or 'mechanic'
        name: roleProfile === 'mechanic' ? 'John Kamau' : 'Alex Maina',
        garage: roleProfile === 'mechanic' ? 'Kamau Jua Kali Auto Hub' : '',
        specialty: roleProfile === 'mechanic' ? 'hybrid' : '',
        experience: roleProfile === 'mechanic' ? '8' : ''
      };

      await setDoc(doc(db, 'users', user.uid), initialProfile);
      setCurrentUser({ uid: user.uid, ...initialProfile });
      return { success: true };
    } catch (err) {
      console.error("Registration error encountered:", err);
      return { success: false, error: err.message };
    }
  };

  const loginWithEmail = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { success: true };
    } catch (err) {
      console.error("Login failure event triggered:", err);
      return { success: false, error: err.message };
    }
  };

  const logout = () => signOut(auth);

  // 4. Incident Operational Pipelines
  const createIncidentPayload = async (payload) => {
    try {
      await addDoc(collection(db, 'incidents'), {
        ...payload,
        status: 'pending',
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      console.error("Error creating incident record:", err);
    }
  };

  const updateIncidentStatus = async (statusValue) => {
    if (!activeIncident?.id) return;
    try {
      const docRef = doc(db, 'incidents', activeIncident.id);
      await updateDoc(docRef, { status: statusValue });
    } catch (err) {
      console.error("Error updating incident row:", err);
    }
  };

  const clearIncident = async () => {
    if (!activeIncident?.id) return;
    try {
      const docRef = doc(db, 'incidents', activeIncident.id);
      await updateDoc(docRef, { status: 'recalled' });
      setActiveIncident(null);
    } catch (err) {
      console.error("Error clearing active stream:", err);
    }
  };

  const saveMechanicProfile = async (uid, profileData) => {
    try {
      const userDocRef = doc(db, 'users', uid);
      await setDoc(userDocRef, profileData, { merge: true });
      setCurrentUser(prev => ({ ...prev, ...profileData }));
      return { success: true };
    } catch (err) {
      console.error("Error writing profile configuration:", err);
      return { success: false, error: err.message };
    }
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      activeIncident,
      registerWithEmail,
      loginWithEmail,
      logout,
      createIncidentPayload,
      updateIncidentStatus,
      clearIncident,
      saveMechanicProfile
    }}>
      {!loading && children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);