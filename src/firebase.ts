import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { doc, getDoc, getFirestore, onSnapshot, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import type { ProfileData } from "./Profile";

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};
const app = Object.values(config).every(Boolean) ? initializeApp(config) : null;
const auth = app && getAuth(app);
const db = app && getFirestore(app, "steady");
export const configured = !!app;

export async function accountRequest(
  action: "login" | "register" | "logout" | "google",
  fields?: FormData,
) {
  if (!auth) throw new Error("Firebase setup is pending.");
  try {
    if (action === "logout") return await signOut(auth);
    if (action === "google") {
      await signInWithPopup(auth, new GoogleAuthProvider());
      return;
    }
    const email = String(fields?.get("email") ?? "").trim();
    const password = String(fields?.get("password") ?? "");
    const authenticate =
      action === "register" ? createUserWithEmailAndPassword : signInWithEmailAndPassword;
    await authenticate(auth, email, password);
  } catch (error) {
    const messages: Record<string, string> = {
      "auth/invalid-credential": "Incorrect email or password.",
      "auth/email-already-in-use": "This email is registered. Try logging in.",
      "auth/invalid-email": "Enter a valid email address.",
      "auth/weak-password": "Choose a stronger password.",
      "auth/too-many-requests": "Too many attempts. Try again later.",
      "auth/network-request-failed": "Check your internet connection and try again.",
      "auth/popup-closed-by-user": "The Google sign-in window was closed. You can try again.",
      "auth/popup-blocked": "Allow pop-ups for Steady to continue with Google.",
      "auth/web-storage-unsupported":
        "This browser is blocking storage needed for Google sign-in. Allow site data for Steady or use email and password.",
      "auth/cancelled-popup-request":
        "Another Google sign-in window opened. Try again from this tab.",
      "auth/unauthorized-domain":
        "Google sign-in is unavailable on this address. You can still use email and password.",
      "auth/operation-not-allowed":
        "Google sign-in is unavailable. You can still use email and password.",
      "auth/account-exists-with-different-credential":
        "This email already has an account. Log in with your original sign-in method.",
    };
    const code =
      error && typeof error === "object" && "code" in error && typeof error.code === "string"
        ? error.code
        : "";
    if (messages[code]) throw new Error(messages[code]);
    if (action === "google") {
      const reference = /^auth\/[a-z-]+$/.test(code) ? ` (${code})` : "";
      throw new Error(
        `Google sign-in could not finish${reference}. You can try again or use email and password.`,
      );
    }
    throw new Error("Account service unavailable. Please try again.");
  }
}

function monday() {
  const date = new Date();
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");
}

const sample = { target: 4, walks: 3, habits: [true, false], started: false };
const empty = { target: 4, walks: 0, habits: [false, false], started: false };
export function useWeek() {
  const [user, setUser] = useState(auth?.currentUser ?? null);
  const [authReady, setAuthReady] = useState(!auth);
  const [week, setWeek] = useState(monday);
  const [progress, setProgress] = useState(user ? empty : sample);
  const [ready, setReady] = useState(!auth);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!auth) return;
    const timer = window.setInterval(() => setWeek(monday()), 30000);
    const unsubscribe = onAuthStateChanged(auth, (next) => {
      setReady(!next);
      setUser(next);
      setAuthReady(true);
      setProgress(next ? empty : sample);
      setStatus(next ? "Loading your week…" : "");
    });
    return () => {
      clearInterval(timer);
      unsubscribe();
    };
  }, []);
  useEffect(() => {
    if (!user || !db) return;
    setReady(false);
    setProgress(empty);
    return onSnapshot(
      doc(db, "users", user.uid, "weeks", week),
      { includeMetadataChanges: true },
      (snapshot) => {
        if (snapshot.metadata.fromCache && !snapshot.exists()) {
          setStatus("Waiting for a connection…");
          return;
        }
        setProgress(snapshot.exists() ? (snapshot.data() as typeof sample) : empty);
        setReady(true);
        setStatus(
          snapshot.metadata.hasPendingWrites
            ? "Saving…"
            : snapshot.metadata.fromCache
              ? "Offline"
              : "Synced",
        );
      },
      () => {
        setReady(false);
        setStatus("Unable to load your week. Check your connection and reload.");
      },
    );
  }, [user, week]);
  function update(changes: Partial<typeof sample>) {
    if (!ready) return;
    if (!user) {
      setProgress((current) => ({ ...current, ...changes }));
      return;
    }
    if (!db || auth?.currentUser?.uid !== user.uid) return;
    const data = progress.started ? changes : { ...progress, ...changes };
    setDoc(doc(db, "users", user.uid, "weeks", week), data, { merge: true }).catch(() =>
      setStatus("Could not save changes. Try again."),
    );
  }
  return {
    ...progress,
    update,
    authReady,
    uid: user?.uid ?? null,
    email: user?.email ?? null,
    ready,
    status,
  };
}

export function useProfile(uid: string | null) {
  const [resolved, setResolved] = useState<{
    uid: string;
    profile: ProfileData | null;
    error?: true;
  } | null>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!uid || !db) return;
    let active = true;
    getDoc(doc(db, "users", uid))
      .then((snapshot) => {
        if (active)
          setResolved({
            uid,
            profile: snapshot.exists() ? (snapshot.data() as ProfileData) : null,
          });
      })
      .catch(() => {
        if (active) setResolved({ uid, profile: null, error: true });
      });
    return () => {
      active = false;
    };
  }, [uid, attempt]);

  const current = uid && resolved?.uid === uid ? resolved : null;
  async function save(profile: ProfileData) {
    if (!db || !uid || auth?.currentUser?.uid !== uid) throw new Error("Sign in again.");
    await setDoc(doc(db, "users", uid), profile);
    if (auth.currentUser?.uid === uid) setResolved({ uid, profile });
  }
  function retry() {
    setResolved(null);
    setAttempt((value) => value + 1);
  }
  return {
    profile: current?.profile ?? null,
    loading: !!uid && !current,
    error: !!current?.error,
    save,
    retry,
  };
}
