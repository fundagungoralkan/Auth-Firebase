import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import { onAuthStateChanged } from "firebase/auth";
import { store, login, logout } from "./store";
import { getFirebaseAuth } from "./firebase";

export function AppProviders({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const auth = getFirebaseAuth();
    if (!auth) {
      store.dispatch(logout());
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u) {
        store.dispatch(
          login({
            uid: u.uid,
            email: u.email,
            displayName: u.displayName,
            photoURL: u.photoURL,
            emailVerified: u.emailVerified,
          }),
        );
      } else {
        store.dispatch(logout());
      }
    });
    return () => unsub();
  }, []);

  return (
    <Provider store={store}>
      {children}
      {mounted && (
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "oklch(0.185 0.009 60)",
              color: "oklch(0.96 0.012 85)",
              border: "1px solid oklch(0.28 0.01 60 / 0.6)",
              borderRadius: "12px",
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
            },
          }}
        />
      )}
    </Provider>
  );
}
