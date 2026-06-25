import { initializeApp, getApps } from 'firebase/app';
import { initializeAuth, getAuth, Auth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Firebase config — replace with your own project values if needed
const firebaseConfig = {
  projectId: "ybpro-c4005",
  appId: "1:617508423808:web:ad8fbbe1835a10d96dfe65",
  apiKey: "AIzaSyAr-AFQvm_Lz3vpWDInQQR8BcO_tZIAB8Q",
  authDomain: "ybpro-c4005.firebaseapp.com",
  storageBucket: "ybpro-c4005.firebasestorage.app",
  messagingSenderId: "617508423808",
  measurementId: "",
};

const FIRESTORE_DATABASE_ID = "ai-studio-8fd0ec4a-54a9-467c-9e84-4dd3687aabdc";

// Prevent double-init on hot reload
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// NOTE: getReactNativePersistence was added in firebase@10.3.1 but requires
// the firebase/auth/react-native subpath on some versions.
// We use a try/catch to safely init with AsyncStorage persistence if available,
// falling back to in-memory auth (still functional, just won't persist across restarts).
let _auth: Auth;
try {
  // Dynamic require so bundlers that don't support this path don't break
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { getReactNativePersistence } = require('firebase/auth/react-native') as { getReactNativePersistence: (storage: any) => any };
  _auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (_) {
  // Fallback: standard getAuth (works fine, session won't persist after app restart)
  _auth = getAuth(app);
}

export const auth = _auth;
export const db = getFirestore(app, FIRESTORE_DATABASE_ID);

// ────────────────────────────────────────────────────────────────────────────
// Firestore error helper
// ────────────────────────────────────────────────────────────────────────────

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
    },
    operationType,
    path,
  };
  console.error('Firestore Error Details:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
