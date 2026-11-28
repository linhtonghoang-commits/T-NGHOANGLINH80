import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';

export interface StudentSession {
  fullName: string;
  className: string;
}

const STUDENT_STORAGE_KEY = 'bai4_student_session';

interface AuthContextValue {
  user: User | null;
  studentSession: StudentSession | null;
  authReady: boolean;
  authLoading: boolean;
  authError: string | null;
  loginWithStudentInfo: (fullName: string, className: string) => void;
  updateStudentInfo: (fullName: string, className: string) => Promise<void>;
  signInWithGoogle: (overrideFullName?: string, overrideClassName?: string) => Promise<boolean>;
  signInTeacherWithGoogle: () => Promise<boolean>;
  logout: () => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [studentSession, setStudentSession] = useState<StudentSession | null>(() => {
    try {
      const saved = localStorage.getItem(STUDENT_STORAGE_KEY);
      if (!saved) return null;
      const parsed = JSON.parse(saved) as Partial<StudentSession>;
      if (parsed.fullName && parsed.className) {
        return {
          fullName: parsed.fullName.trim().slice(0, 120),
          className: parsed.className.trim().slice(0, 32),
        };
      }
      return null;
    } catch {
      return null;
    }
  });
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const persistLocalSession = (session: StudentSession | null) => {
    setStudentSession(session);
    try {
      if (session) {
        localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(session));
      } else {
        localStorage.removeItem(STUDENT_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  };

  const syncProfileToFirestore = async (
    firebaseUser: User,
    fullNameOverride?: string,
    classNameOverride?: string
  ) => {
    if (!firebaseUser.emailVerified || !firebaseUser.email) return;

    const profilePath = `users/${firebaseUser.uid}/private/profile`;
    const profileRef = doc(db, 'users', firebaseUser.uid, 'private', 'profile');

    try {
      const snap = await getDoc(profileRef);
      const existingData = snap.exists() ? snap.data() : null;

      const resolvedName = (
        fullNameOverride ||
        (typeof existingData?.displayName === 'string' && existingData.displayName) ||
        firebaseUser.displayName ||
        'Học sinh Ngữ văn 6'
      )
        .trim()
        .slice(0, 120);

      const resolvedClass = (
        classNameOverride !== undefined
          ? classNameOverride
          : typeof existingData?.className === 'string'
            ? existingData.className
            : ''
      )
        .trim()
        .slice(0, 32);

      const safeEmail = firebaseUser.email.slice(0, 254);

      if (!snap.exists()) {
        await setDoc(profileRef, {
          uid: firebaseUser.uid,
          displayName: resolvedName,
          className: resolvedClass,
          email: safeEmail,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(profileRef, {
          displayName: resolvedName,
          className: resolvedClass,
          email: safeEmail,
          updatedAt: serverTimestamp(),
        });
      }

      if (resolvedName && resolvedClass) {
        persistLocalSession({ fullName: resolvedName, className: resolvedClass });
      }
    } catch (err) {
      console.error('Không thể đồng bộ hồ sơ người dùng:', err);
      try {
        handleFirestoreError(err, OperationType.WRITE, profilePath);
      } catch {
        // logged by handleFirestoreError
      }
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);

      if (firebaseUser && firebaseUser.emailVerified && firebaseUser.email) {
        const currentSaved = (() => {
          try {
            const raw = localStorage.getItem(STUDENT_STORAGE_KEY);
            return raw ? (JSON.parse(raw) as Partial<StudentSession>) : null;
          } catch {
            return null;
          }
        })();
        await syncProfileToFirestore(
          firebaseUser,
          currentSaved?.fullName,
          currentSaved?.className
        );
      }
    });

    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loginWithStudentInfo = (fullName: string, className: string) => {
    const cleanName = fullName.trim().slice(0, 120);
    const cleanClass = className.trim().slice(0, 32);
    if (!cleanName || !cleanClass) return;
    persistLocalSession({ fullName: cleanName, className: cleanClass });
  };

  const updateStudentInfo = async (fullName: string, className: string) => {
    const cleanName = fullName.trim().slice(0, 120);
    const cleanClass = className.trim().slice(0, 32);
    if (!cleanName || !cleanClass) return;
    persistLocalSession({ fullName: cleanName, className: cleanClass });

    if (user && user.emailVerified && user.email) {
      await syncProfileToFirestore(user, cleanName, cleanClass);
    }
  };

  const signInWithGoogle = async (
    overrideFullName?: string,
    overrideClassName?: string
  ): Promise<boolean> => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const chosenName =
        overrideFullName?.trim() ||
        studentSession?.fullName ||
        cred.user.displayName ||
        'Học sinh Ngữ văn 6';
      const chosenClass =
        overrideClassName?.trim() || studentSession?.className || 'Lớp 6';

      persistLocalSession({
        fullName: chosenName.slice(0, 120),
        className: chosenClass.slice(0, 32),
      });

      await syncProfileToFirestore(cred.user, chosenName, chosenClass);
      return true;
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Bạn đã đóng cửa sổ đăng nhập trước khi hoàn tất.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Trình duyệt đang chặn cửa sổ bật lên. Vui lòng cho phép cửa sổ bật lên để đăng nhập Google.');
      } else {
        setAuthError('Không thể đăng nhập bằng Google lúc này. Vui lòng thử lại.');
      }
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  const signInTeacherWithGoogle = async (): Promise<boolean> => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      await syncProfileToFirestore(
        cred.user,
        studentSession?.fullName,
        studentSession?.className ?? ''
      );
      return true;
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Bạn đã đóng cửa sổ đăng nhập trước khi hoàn tất.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Trình duyệt đang chặn cửa sổ bật lên. Vui lòng cho phép cửa sổ bật lên để đăng nhập Google.');
      } else {
        setAuthError('Không thể đăng nhập bằng Google lúc này. Vui lòng thử lại.');
      }
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      if (user) {
        await signOut(auth);
      }
      persistLocalSession(null);
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        studentSession,
        authReady,
        authLoading,
        authError,
        loginWithStudentInfo,
        updateStudentInfo,
        signInWithGoogle,
        signInTeacherWithGoogle,
        logout,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
