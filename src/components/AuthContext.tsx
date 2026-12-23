import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { ADMIN_EMAIL } from '../lib/catalog';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import { UserProfile } from '../lib/types';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  isAdmin: boolean;
  authError: string | null;
  signIn: () => Promise<User | null>;
  signOut: () => Promise<void>;
  updateProfileLocal: (next: UserProfile) => void;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setProfile(null);
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      const emailMatch =
        nextUser.emailVerified && nextUser.email?.toLowerCase() === ADMIN_EMAIL;

      try {
        let adminDocExists = false;
        if (!emailMatch) {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
            adminDocExists = adminSnap.exists();
          } catch {
            adminDocExists = false;
          }
        }
        setIsAdmin(Boolean(emailMatch || adminDocExists));

        const userRef = doc(db, 'users', nextUser.uid);
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          setProfile(snap.data() as UserProfile);
        } else if (nextUser.emailVerified && nextUser.email) {
          const initialName = (nextUser.displayName || nextUser.email.split('@')[0] || 'Client').slice(0, 120);
          const payload = {
            uid: nextUser.uid,
            displayName: initialName,
            email: nextUser.email.slice(0, 200),
            phone: '',
            company: '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(userRef, payload);
          setProfile({
            uid: nextUser.uid,
            displayName: initialName,
            email: nextUser.email.slice(0, 200),
            phone: '',
            company: '',
          });
        }
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.GET, `users/${nextUser.uid}`);
        } catch (wrapped) {
          console.error(wrapped);
        }
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  const signIn = async (): Promise<User | null> => {
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error) {
      const code = (error as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Connexion annulée.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('La fenêtre de connexion a été bloquée par le navigateur.');
      } else {
        setAuthError('Impossible de vous connecter pour le moment. Réessayez.');
      }
      return null;
    }
  };

  const signOut = async (): Promise<void> => {
    setAuthError(null);
    await firebaseSignOut(auth);
  };

  const updateProfileLocal = (next: UserProfile): void => {
    setProfile(next);
  };

  const clearAuthError = (): void => setAuthError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        isAdmin,
        authError,
        signIn,
        signOut,
        updateProfileLocal,
        clearAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
